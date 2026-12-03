// Captures the rendered <div id="root"> for every indexable route and writes it
// to prerendered-bodies/. inject-seo-html.ts then bakes those snapshots into the
// per-route HTML at build time.
//
// Why this exists
// ---------------
// src/main.tsx calls hydrateRoot() in production, but nothing was ever filling
// #root — scripts/build-with-prerender.js shells out to react-snap, which isn't
// installed and isn't wired into any npm script. So production React was
// hydrating an empty container on every page load: React error #418 (hydration
// mismatch) followed by #423 (error while hydrating, discard and client-render).
// The page still appeared, because #423 recovers, but every visit paid for a
// throwaway hydration pass and every non-JS crawler saw an empty shell.
//
// Why a committed snapshot instead of prerendering in CI
// ------------------------------------------------------
// Netlify's build image has no browser we can rely on, and a prerender step that
// silently degrades to empty output is worse than none. Capture runs on a real
// machine, the output is committed, and the build is a pure file copy.
//
// Usage: npm run capture-bodies   (after npm run build)
//
// This is a LOCAL step. Re-run it whenever visible page copy changes, or the
// committed snapshots go stale and crawlers keep seeing the old text.

import { spawn, spawnSync } from "child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync, rmSync, readdirSync, renameSync } from "fs";
import { resolve } from "path";

const PORT = 4199;
const ORIGIN = `http://localhost:${PORT}`;
const OUT_DIR = resolve("prerendered-bodies");
const DIST = resolve("dist");

const CHROME =
  process.env.CHROME_PATH ||
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

/** Route list — mirrors scripts/inject-seo-html.ts exactly. */
// A commented-out <Route> is not a route. Without this, the `{/* ... HIDDEN */}`
// line above /project/investor-loan-app's <Navigate> got scraped as a live route
// and prerendered — shipping the homepage body under a case-study title/canonical.
const COMMENTED = /^\s*(\{\/\*|\/\/|\/\*|\*)/;

function getRoutes(): string[] {
  const staticPaths = [
    "/",
    "/services",
    "/project/dae-search",
    "/project/catchbuddy",
    "/project/email-creation-ai",
    "/services/ai-product-design",
    "/services/design-systems",
    "/services/ux-strategy-research",
    "/services/prototype-to-ship",
        "/services/ux-ui-design",
    "/services/mobile-app-design",
    "/services/web-development",
    "/about",
    "/contact",
    "/store",
    "/blog",
    // No "/projects" — it 301s to /#case-studies now. It was a client-side
    // <Navigate>, so it rendered nothing and failed capture on every single
    // run; the "1 head-only" route in the build output was always this.
  ];

  const appSrc = readFileSync(resolve("src/App.tsx"), "utf8");
  const projects = new Set<string>();
  for (const line of appSrc.split("\n")) {
    const m = /<Route\s+path="(\/(?:project|case-studies)\/[a-z0-9-]+)"/i.exec(line);
    if (m && !line.includes("Navigate") && !COMMENTED.test(line)) projects.add(m[1]);
  }

  const blogSrc = readFileSync(resolve("src/data/blogData.ts"), "utf8");
  const slugs = Array.from(
    new Set(
      Array.from(blogSrc.matchAll(/slug:\s*["'`]([a-z0-9-]+)["'`]/gi)).map((m) => m[1])
    )
  ).sort();

  return [
    ...staticPaths,
    ...Array.from(projects).sort(),
    ...slugs.map((s) => `/blog/${s}`),
  ];
}

/** prerendered-bodies/<file>.html — "/" becomes index. */
export function routeToFile(route: string): string {
  const slug = route === "/" ? "index" : route.replace(/^\//, "").replace(/\//g, "__");
  return `${slug}.html`;
}

/**
 * Strip state that only exists because JavaScript ran. React's first client
 * render won't produce any of it, so leaving it in the snapshot guarantees the
 * hydration mismatch this script exists to fix.
 */
function sanitize(html: string): string {
  return (
    html
      // Scroll-reveal classes are added by useReveal after mount.
      .replace(/\s*\bcs-reveal\b/g, "")
      .replace(/\s*\bis-visible\b/g, "")
      // Lazily-loaded images that had already swapped in.
      .replace(/\s*data-loaded="[^"]*"/g, "")
      // Radix portals mount outside #root, but stray aria state can leak in.
      .replace(/\s*data-radix-popper-content-wrapper="[^"]*"/g, "")
      .trim()
  );
}

let launchSeq = 0;

// Playwright driving the installed Chrome, not `chrome --dump-dom`. The June 29
// homepage hero is a WebGL parallax scene with a requestAnimationFrame loop, and
// the dump-dom path's virtual-time budget never settled on it: the capture hung
// past its wall timeout on every run (2026-09-21). A real page with a
// network-idle wait finishes in a few seconds and hands back the same DOM.
async function dumpDom(url: string, timeoutMs = 120000): Promise<string> {
  const { chromium } = await import("playwright");
  const browser = await chromium.launch({
    channel: "chrome",
    headless: true,
    // SwiftShader so the WebGL hero renders without a GPU.
    args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
  });
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(url, { waitUntil: "networkidle", timeout: timeoutMs }).catch(() => {});
    await page.waitForTimeout(1500);
    await revealLazySections(page);
    return await page.content();
  } finally {
    await browser.close();
  }
}

/**
 * Scroll the whole page so every LazySection hydrates before we capture.
 *
 * LazySection renders `<div class="h-32 animate-pulse">` until an
 * IntersectionObserver fires. Capturing without scrolling froze that placeholder
 * into the shipped HTML: the homepage's blog preview, adventures and contact
 * sections were all voids, and the homepage served zero links to any post —
 * which is what crawlers and AI agents read. Scrolling to the bottom and back
 * trips every observer, so the prerendered body carries the real content.
 */
async function revealLazySections(page: import("playwright").Page) {
  // scrollHeight has to be re-read each step. Measuring it once was wrong: the
  // placeholders are 128px tall and the real sections are far taller, so the page
  // grows as it hydrates. A single up-front measurement stopped scrolling at the
  // bio section and left the blog preview, contact and FAQ as voids — the exact
  // bug this function exists to fix.
  let y = 0;
  for (let step = 0; step < 200; step++) {
    const height = await page.evaluate(() => document.body.scrollHeight);
    if (y > height) break;
    await page.evaluate((top) => window.scrollTo({ top, behavior: "auto" }), y);
    await page.waitForTimeout(140);
    y += 500;
  }
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "auto" }));
  // Let the last batch of sections finish mounting and their images resolve.
  await page.waitForTimeout(1500);
  await page.waitForLoadState("networkidle").catch(() => {});
  await settleViewportAnimations(page);
  await stripTransientOverlays(page);
}

/**
 * Drop floating UI that only exists because this crawl scrolled the page.
 *
 * The capture walks to the bottom and back, which is exactly the gesture that
 * triggers scroll-driven overlays. On 2026-11-26 the engagement prompt was
 * rendered for the first time and the very next capture baked it into
 * prerendered-bodies/index.html — so every visitor would have been served that
 * card in the static HTML on load, before any scrolling, and regardless of the
 * 30-day suppression that is the whole point of it.
 *
 * Anything that appears in response to the visitor's own behaviour marks itself
 * `data-transient` and is removed here. Declarative on purpose: the next
 * scroll-triggered overlay someone adds is covered without touching this file.
 */
async function stripTransientOverlays(page: import("playwright").Page) {
  const removed = await page.evaluate(() => {
    const nodes = Array.from(document.querySelectorAll("[data-transient]"));
    for (const n of nodes) n.remove();
    return nodes.length;
  });
  if (removed) console.log(`   stripped ${removed} transient overlay(s)`);
}

/**
 * Freeze every whileInView element in its FINISHED state, not its initial one.
 *
 * Scrolling trips the IntersectionObservers, but not reliably: the page is still
 * growing as lazy sections hydrate, so a 500px step can jump clean past an
 * element whose observer then never fires. Whatever it skipped gets serialised
 * carrying framer-motion's `initial` — `style="opacity: 0; transform:
 * translateY(20px)"` — straight into the shipped HTML.
 *
 * A real visitor never notices, because React hydrates and plays the animation.
 * A crawler reading the served HTML sees invisible content, and Google discounts
 * what it finds at opacity 0. At the time this was written that was nine
 * elements across two case studies: the "Validation & Testing", "Outcome &
 * Impact" and "Lessons Learned" headings, and all three of DAE's result metrics
 * (5 min retrieval, +85% accuracy, 90% found lineage valuable).
 *
 * It is also nondeterministic — which elements lose the race changes run to run,
 * so the committed bodies churned without anyone touching the source.
 *
 * whileInView is not the only source. `SectionHeader` renders every title and
 * subtitle on the site through `AnimatedText type="word" animation="typewriter"`,
 * whose hidden state is `{ opacity: 0 }` with no transform at all, one span per
 * word. Those words are not racing a scroll step: `revealLazySections` scrolls
 * to the bottom and back to the top, so anything that mounts late ends up below
 * the fold with the page already at scrollTop 0, and its observer has no reason
 * to fire again. This used to match only `opacity: 0` AND an inline `translate`,
 * so it walked straight past them — on 2026-11-20 a capture wrote 96 such words
 * across the homepage and contact page, and check-visible-content.mjs, which
 * matched identically, passed them.
 *
 * So the predicate is now opacity 0 regardless of transform, which also covers
 * `transform: scale(...)` and `transform: none`. Elements meant to be invisible
 * (the SectionTransition wipe overlay animating opacity 0.22 -> 0) opt out with
 * aria-hidden, so nothing decorative is forced on. Measured when this widened,
 * over all 67 captured bodies: zero elements newly matched, i.e. the narrow
 * version was not protecting anything.
 */
async function settleViewportAnimations(page: import("playwright").Page) {
  const settled = await page.evaluate(() => {
    const stuck = Array.from(
      document.querySelectorAll<HTMLElement>('[style*="opacity"]')
    ).filter(
      (el) =>
        // closest() tests the element itself first, so this covers both an
        // element tagged aria-hidden and one sitting inside a hidden subtree.
        // check-visible-content.mjs can only see the tag's own attribute, so if
        // it ever flags something nested inside a hidden wrapper, the fix is to
        // put aria-hidden on that element too, not to widen either predicate.
        el.style.opacity === "0" && !el.closest("[aria-hidden='true']")
    );
    for (const el of stuck) {
      el.style.opacity = "1";
      // Only clear a transform that is actually there. A typewriter word span
      // carries no transform, and writing `none` onto it would put a property
      // in the shipped markup that the source never had.
      if (el.style.transform) el.style.transform = "none";
    }
    return stuck.length;
  });
  if (settled) console.log(`   settled ${settled} unfired reveal animation(s)`);
}

/** Pull the inner HTML of <div id="root"> out of a full DOM dump. */
export function extractRoot(dom: string): string | null {
  const open = dom.indexOf('<div id="root"');
  if (open === -1) return null;
  const contentStart = dom.indexOf(">", open) + 1;
  if (contentStart === 0) return null;

  // Walk divs to find the matching close, since the body is full of them.
  let depth = 1;
  let i = contentStart;
  const tag = /<(\/?)div\b/gi;
  tag.lastIndex = contentStart;
  let m: RegExpExecArray | null;
  while ((m = tag.exec(dom))) {
    depth += m[1] === "/" ? -1 : 1;
    if (depth === 0) {
      i = m.index;
      return dom.slice(contentStart, i);
    }
  }
  return null;
}

/**
 * Move every video out of dist/ for the duration of the capture.
 *
 * Chrome's virtual clock is paused while network fetches are outstanding, and
 * a <video preload="metadata"> range request that never settles pauses it
 * indefinitely — which is why 22 of 32 routes burned the full wall timeout
 * rather than hitting their budget, and why the ten that succeeded were all
 * blog posts (the only pages here with no video on them).
 *
 * A missing file 404s instantly, the <video> element still renders in the DOM
 * exactly as authored, and the DOM is the entire output of this step.
 */
function stashMedia(): Array<[string, string]> {
  const stash = resolve(".capture-media-stash");
  // A run killed mid-flight (Ctrl-C, a harness timeout) never reaches its
  // finally block, leaving media in the stash and dist/ short of it. Clear any
  // leftovers first so the next run starts from a known state rather than
  // stashing an already-gutted tree.
  rmSync(stash, { recursive: true, force: true });
  mkdirSync(stash, { recursive: true });
  const moved: Array<[string, string]> = [];
  const walk = (dir: string) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = resolve(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/\.(mp4|webm|mov)$/i.test(entry.name)) {
        const to = resolve(stash, entry.name);
        renameSync(full, to);
        moved.push([to, full]);
      }
    }
  };
  walk(resolve("dist"));
  return moved;
}

function restoreMedia(moved: Array<[string, string]>) {
  for (const [from, to] of moved) {
    if (existsSync(from)) renameSync(from, to);
  }
  rmSync(resolve(".capture-media-stash"), { recursive: true, force: true });
}

async function main() {
  if (!existsSync(resolve(DIST, "index.html"))) {
    console.error("dist/index.html not found — run `npm run build` first.");
    process.exit(1);
  }
  if (!existsSync(CHROME)) {
    console.error(`Chrome not found at ${CHROME}. Set CHROME_PATH.`);
    process.exit(1);
  }

  // Pass routes as args to re-capture just those — heavy pages sometimes time
  // out on a cold Chrome start, and re-running all 32 to fix three is wasteful.
  const argRoutes = process.argv.slice(2).filter((a) => a.startsWith("/"));
  const routes = argRoutes.length ? argRoutes : getRoutes();
  mkdirSync(OUT_DIR, { recursive: true });

  // A leftover `vite preview` on this port serves a STALE dist/. Every route
  // then captures cleanly from the wrong build and every gate passes, so the
  // only safe move is to refuse rather than to reuse it.
  const squatter = spawnSync("curl", ["-s", "-o", "/dev/null", "-w", "%{http_code}", ORIGIN]);
  if (squatter.stdout?.toString().trim() === "200") {
    console.error(
      `Something is already serving ${ORIGIN}. It would serve a stale dist/ and ` +
        `every route would capture from the wrong build.\n` +
        `Kill it first:  lsof -ti:${PORT} | xargs kill -9`,
    );
    process.exit(1);
  }

  // detached:true puts npx and the vite process it forks in their own process
  // group. Killing `preview` alone only reaps the npx wrapper and leaves vite
  // reparented to PID 1, still holding the port — the stale-capture trap above.
  const preview = spawn("npx", ["vite", "preview", "--port", String(PORT), "--strictPort"], {
    stdio: "ignore",
    detached: true,
  });

  const killPreview = () => {
    try {
      if (preview.pid) process.kill(-preview.pid, "SIGKILL");
    } catch {
      // Group already gone — nothing to reap.
    }
  };
  // Ctrl-C and a harness timeout never reach the finally block below.
  process.on("SIGINT", () => { killPreview(); process.exit(130); });
  process.on("SIGTERM", () => { killPreview(); process.exit(143); });

  // Wait for the server rather than guessing at a sleep duration.
  let up = false;
  for (let i = 0; i < 40; i++) {
    const probe = spawnSync("curl", ["-s", "-o", "/dev/null", "-w", "%{http_code}", ORIGIN]);
    if (probe.stdout?.toString().trim() === "200") {
      up = true;
      break;
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  if (!up) {
    killPreview();
    console.error(`vite preview never came up on ${ORIGIN}`);
    process.exit(1);
  }

  const stashed = stashMedia();
  console.log(`Stashed ${stashed.length} media files for the run.`);

  const failures: string[] = [];
  let written = 0;

  try {
    for (const route of routes) {
      let body: string | null = null;

      for (let attempt = 1; attempt <= 2 && !body; attempt++) {
        try {
          const dom = await dumpDom(ORIGIN + route);
          const root = extractRoot(dom);
          // A shell that rendered nothing is the exact failure this guards
          // against — treat it as an error, never write it.
          if (root && root.trim().length > 500) body = sanitize(root);
        } catch (e) {
          if (attempt === 2) console.warn(`  ${route}: ${(e as Error).message}`);
        }
      }

      if (!body) {
        failures.push(route);
        console.warn(`✗ ${route}`);
        continue;
      }

      writeFileSync(resolve(OUT_DIR, routeToFile(route)), body);
      written++;
      console.log(`✓ ${route} (${(body.length / 1024).toFixed(1)} kB)`);
    }
  } finally {
    killPreview();
    // Always put the videos back, including on a crash — leaving dist/ short of
    // its media would ship a build with every video 404ing.
    restoreMedia(stashed);
  }

  console.log(`\nCaptured ${written}/${routes.length} routes.`);
  if (failures.length) {
    console.error(`Failed: ${failures.join(", ")}`);
    process.exit(1);
  }
}

main();
