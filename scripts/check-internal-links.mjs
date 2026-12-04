/**
 * Fail the build when the built HTML links somewhere that isn't a real page.
 *
 * Two defects shipped to production and sat there because nothing checked:
 *   - /blog/portfolio-red-flags-no-interviews 404'd while 8 blog posts linked it.
 *   - 9 retired /project/* slugs 301'd to the homepage, absorbing 35 links.
 * Both are trivially detectable from dist/ plus public/_redirects.
 *
 * It also checks FRAGMENTS, added 2026-11-26. Until then line 65 did
 * `href.split("#")[0]` and validated only the path, so an href whose anchor
 * does not exist on the target page passed as long as the page itself existed.
 * That blind spot shipped the header's "Case Studies" link: `<Link to="#case-studies">`
 * resolves against the current pathname, so on all 60-odd non-home routes it
 * rendered a self-link to an anchor that route has no element for.
 */
import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";

const DIST = "dist";
if (!existsSync(DIST)) {
  console.error("check-internal-links: dist/ not found — run the build first.");
  process.exit(1);
}

/** Every path dist/ can actually serve as a page. */
const pages = new Set();
const walkDist = (dir, base = "") => {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) { walkDist(p, `${base}/${e.name}`); continue; }
    if (e.name === "index.html") pages.add(base === "" ? "/" : base);
  }
};
walkDist(DIST);

/** Redirect sources, so a link to a redirect is reported separately from a 404. */
const redirects = new Map();
const rdPath = "public/_redirects";
if (existsSync(rdPath)) {
  for (const line of readFileSync(rdPath, "utf8").split("\n")) {
    const t = line.trim();
    if (!t || t.startsWith("#")) continue;
    const [from, to, code] = t.split(/\s+/);
    if (from?.startsWith("/")) redirects.set(from.replace(/\/$/, "") || "/", { to, code });
  }
}

const matchesRedirect = (href) => {
  if (redirects.has(href)) return redirects.get(href);
  for (const [from, v] of redirects) {
    if (from.endsWith("/*") && href.startsWith(from.slice(0, -1))) return v;
  }
  return null;
};

/**
 * Every live page must 301 its trailing-slash form onto its slashless one.
 *
 * public/_redirects is maintained by hand. On 2026-08-21 it got a rule per page
 * and netlify.toml got a comment saying those rules "consolidate [trailing
 * slashes] onto the slashless canonical, so there is exactly one URL per page".
 * Neither half was true. The rules served the trailing-slash form its own
 * index.html with a 200 — a second URL for the same body — and the 22 pages
 * added after that date never got a rule at all. GSC was indexing both forms of
 * four blog posts separately, one of them at two different positions (4.0 and
 * 9.0) for the same post.
 *
 * Fixed 2026-12-04, and gated here because the only reason it survived fifteen
 * weeks is that a comment claimed the outcome and nothing checked it.
 *
 * The `!` is load-bearing: Netlify ignores a redirect when a file exists at the
 * request path, and dist/<slug>/index.html is exactly such a file, so an
 * unforced 301 here is silently a no-op. That is also why the 200 rewrites in
 * that file never did anything.
 */
const slashRules = new Set();
const shadowRules = new Set();
if (existsSync(rdPath)) {
  for (const line of readFileSync(rdPath, "utf8").split("\n")) {
    const t = line.trim();
    if (!t || t.startsWith("#")) continue;
    const [from, to, code] = t.split(/\s+/);
    if (code === "301!" && from?.endsWith("/") && from !== "/" && to === from.slice(0, -1)) {
      slashRules.add(to);
    }
    // A slashless 200 rewrite to a page's own index.html. Harmless-looking and
    // entirely redundant — Netlify serves that file for that path anyway — but
    // it MATCHES THE TRAILING-SLASH REQUEST TOO, because Netlify normalises the
    // trailing slash when matching a rule source. Sitting above the 301! it
    // swallows /<page>/ and answers 200, so the redirect below it never runs.
    //
    // Measured on the deploy of 51ee623c: of the 67 forced 301s, the 22 whose
    // page had no such line redirected correctly and the 45 that sat under one
    // all still answered 200. Same rule, same file, opposite outcome.
    if (code === "200" && from && from !== "/" && to === `${from}/index.html`) {
      shadowRules.add(from);
    }
  }
}

// Off-site or asset hrefs. A bare `#frag` is NOT ignored any more: it points at
// the current page and its target is just as checkable as a cross-page one.
const IGNORE = /^(mailto:|tel:|https?:|\/\/|\/assets\/|\/images\/|\/blog\/.*\.(jpg|png|webp)$)/;

const missing = new Map();
const viaRedirect = new Map();
const badFragment = new Map();

/**
 * Nothing may be linked from inside the end-of-post conversion block.
 *
 * `WorkWithMe` authors exactly two links — "Tell me about the project"
 * (/contact) and "See how I work" (/services) — and it renders
 * `<aside class="not-prose ...">` INSIDE the post's `div.prose`. `not-prose`
 * strips the typography, not the containment, so the CTA paragraph is part of
 * the string `InternalLinkEnhancer` runs its phrase rules over.
 *
 * Measured 2026-12-04: zero linker links land in there today, but that is
 * luck, not design. The CTA says "I design and develop SaaS, web apps, mobile
 * apps and internal tools" — one rule whose phrase happens to be "internal
 * tools" or "design system" or "mobile apps" would put a competing link beside
 * the only ask on the page, on every buyer-facing post at once, and no
 * existing gate would see it. This is the same shape as the linker bug that
 * rewrote 30 live posts' sentences before anything checked.
 *
 * If the block legitimately gains a third link, add its href here.
 */
const CTA_ALLOWED_HREFS = new Set(["/contact", "/services"]);
const ctaIntruders = new Map();
let ctaBlocksSeen = 0;

const checkCtaBlock = (html, from) => {
  let at = html.indexOf('aria-labelledby="work-with-me"');
  while (at !== -1) {
    const open = html.lastIndexOf("<aside", at);
    const close = html.indexOf("</aside>", at);
    if (open !== -1 && close !== -1) {
      ctaBlocksSeen++;
      const block = html.slice(open, close);
      for (const m of block.matchAll(/<a\b[^>]*href="([^"]+)"/g)) {
        const href = m[1].split("#")[0].split("?")[0];
        if (CTA_ALLOWED_HREFS.has(href.replace(/\/$/, "") || "/")) continue;
        const key = `${from || "/"} -> ${m[1]}`;
        if (!ctaIntruders.has(key)) ctaIntruders.set(key, 0);
        ctaIntruders.set(key, ctaIntruders.get(key) + 1);
      }
    }
    at = html.indexOf('aria-labelledby="work-with-me"', at + 1);
  }
};

/** id="..." / name="..." present in a built page, indexed on first need. */
const idCache = new Map();
const idsOf = (pagePath) => {
  if (idCache.has(pagePath)) return idCache.get(pagePath);
  const file = join(DIST, pagePath === "/" ? "" : pagePath, "index.html");
  const ids = new Set();
  if (existsSync(file)) {
    const html = readFileSync(file, "utf8");
    for (const m of html.matchAll(/\sid="([^"]+)"/g)) ids.add(m[1]);
    for (const m of html.matchAll(/<a\b[^>]*\sname="([^"]+)"/g)) ids.add(m[1]);
  }
  idCache.set(pagePath, ids);
  return ids;
};

const walkPages = (dir) => {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) { walkPages(p); continue; }
    if (e.name !== "index.html") continue;
    const html = readFileSync(p, "utf8");
    const from = "/" + p.replace(/^dist\/?/, "").replace(/index\.html$/, "").replace(/\/$/, "");
    checkCtaBlock(html, from);
    for (const m of html.matchAll(/<a\b[^>]*href="([^"]+)"/g)) {
      let href = m[1];
      if (IGNORE.test(href)) continue;
      const hashAt = href.indexOf("#");
      const frag = hashAt === -1 ? "" : href.slice(hashAt + 1);
      href = href.split("#")[0].split("?")[0];
      // A bare `#frag` targets the page it sits on.
      if (href === "" && frag) {
        if (!idsOf(from || "/").has(decodeURIComponent(frag))) {
          const key = `${from || "/"}#${frag}`;
          if (!badFragment.has(key)) badFragment.set(key, { pages: new Set() });
          badFragment.get(key).pages.add(from || "/");
        }
        continue;
      }
      if (!href.startsWith("/")) continue;
      const norm = href.length > 1 ? href.replace(/\/$/, "") : "/";
      if (pages.has(norm)) {
        // The page exists; does the anchor the href names exist on it?
        if (frag && !idsOf(norm).has(decodeURIComponent(frag))) {
          const key = `${norm}#${frag}`;
          if (!badFragment.has(key)) badFragment.set(key, { pages: new Set() });
          badFragment.get(key).pages.add(from || "/");
        }
        continue;
      }
      // A 200-serving static file (sitemap.xml, llms.txt) is fine.
      if (existsSync(join(DIST, norm)) && statSync(join(DIST, norm)).isFile()) continue;
      const r = matchesRedirect(norm);
      const bucket = r ? viaRedirect : missing;
      if (!bucket.has(norm)) bucket.set(norm, { pages: new Set(), to: r?.to });
      bucket.get(norm).pages.add(from || "/");
    }
  }
};
walkPages(DIST);

const report = (label, map) => {
  for (const [href, info] of [...map].sort((a, b) => b[1].pages.size - a[1].pages.size)) {
    const to = info.to ? ` -> ${info.to}` : "";
    console.log(`  ${label} ${href}${to}  (linked from ${info.pages.size} page${info.pages.size === 1 ? "" : "s"})`);
  }
};

if (viaRedirect.size) {
  console.log(`🔗 internal links pointing at a redirect (${viaRedirect.size}):`);
  report("↪", viaRedirect);
}

if (badFragment.size) {
  console.error(`\n\u274c internal links to an anchor the target page has no element for (${badFragment.size}):`);
  report("\u2717", badFragment);
  console.error("\nEither add the id to the target page, or point the href at one that exists.");
}

if (ctaIntruders.size) {
  console.error(
    `\n❌ links injected into the end-of-post conversion block (${ctaIntruders.size}):`
  );
  for (const [key] of ctaIntruders) console.error(`  ✗ ${key}`);
  console.error(
    "\nThat aside is the only ask on a buyer-facing post. Either stop the\n" +
    "phrase rule in src/components/blog/InternalLinkEnhancer.tsx from matching\n" +
    "the CTA's own words, or — if the block really did gain a link — add its\n" +
    "href to CTA_ALLOWED_HREFS in this file."
  );
}

if (shadowRules.size) {
  console.error(
    `\n❌ redirect rules shadowed by a redundant 200 rewrite (${shadowRules.size}):`
  );
  for (const r of [...shadowRules].sort()) {
    console.error(`  ✗ ${r.padEnd(50)} ${r}/index.html  200   <- delete this line`);
  }
  console.error(
    "\nNetlify ignores the trailing slash when matching a rule source, so this\n" +
    "line also matches <page>/ and answers 200 before the 301! below it can\n" +
    "run. It is redundant either way: Netlify serves <page>/index.html for\n" +
    "<page> with no rule at all."
  );
}

const unconsolidated = [...pages].filter((p) => p !== "/" && !slashRules.has(p)).sort();
if (unconsolidated.length) {
  console.error(
    `\n❌ live pages whose trailing-slash URL is a duplicate, not a redirect (${unconsolidated.length}):`
  );
  console.error("\nAdd these to public/_redirects, in the prerendered-routes block:\n");
  for (const p of unconsolidated) {
    console.error(`${`${p}/`.padEnd(53)}${p.padEnd(53)}301!`);
  }
  console.error(
    "\nWithout the rule Netlify serves <page>/ and <page> as two 200s with the\n" +
    "same body, and Google indexes both. The `!` is required — an unforced 301\n" +
    "loses to the index.html sitting at that path."
  );
}

if (missing.size) {
  console.error(`\n❌ internal links to pages that do not exist (${missing.size}):`);
  report("✗", missing);
  console.error("\nEither create the page, add a redirect, or unlink it.");
  process.exit(1);
}

if (badFragment.size || ctaIntruders.size || unconsolidated.length || shadowRules.size) process.exit(1);

console.log(
  `\u{1f517} internal links: ${pages.size} pages, no dead links, no dead anchors; ` +
  `${ctaBlocksSeen} conversion blocks carry only their own two links; ` +
  `${slashRules.size} trailing-slash URLs 301 onto their canonical.`
);
