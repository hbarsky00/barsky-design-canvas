// Reports where git is newer than the hand-maintained `modified` dates in
// src/data/seoData.ts. Those dates feed Article/BlogPosting.dateModified and
// the sitemap's <lastmod>, and they drift: on 2026-09-13 all thirteen case
// studies still declared 2026-08-29 after being rewritten on 09-12.
//
// Read-only. It cannot tell a copy rewrite from a class tweak on its own, so a
// flagged route means "look at the commit", not "bump the date". Commits that
// touched markup but no visible copy go in STYLE_ONLY once judged.
//   node scripts/check-content-dates.mjs
import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";

const STYLE_ONLY = new Set([
  "c3937c91", // 2026-09-07 photo-credit span: opacity-70 → text-xs, on 12 posts
  "62ad56ba", // 2026-09-14 four inline Investor Loan links unlinked; the words stayed
  "c15f7d2f", // 2026-09-25 dead /project/* links unwrapped across 7 posts; every word identical
  "850d2417", // 2026-09-25 the CatchBuddy links put back; again only the <a>, not the copy
  "5658d87a", // 2026-11-29 two photo-credit links gained rel=nofollow; no visible word changed
  "1674ec65", // 2026-11-30 three Fire Lion <img> capped at their natural width; class only,
              //            and check-prose-integrity confirms all 49 bodies still match source
  // 2026-12-03 712fe607 expanded three posts (+2,967 words) AND converted 17
  // double em-dash wraps to parens/commas across the rest. It is a copy change
  // for the three and punctuation for the other ten, so it is scoped per route
  // rather than skipped wholesale. The three expanded posts
  // (prompt-engineering-for-designers, designing-ai-native-interfaces,
  // chatgpt-vs-claude-vs-gemini-for-ux) are deliberately absent here and carry
  // modified: 2026-12-03.
  //
  // Verified per post, not taken from the commit message: each object was
  // compared across 712fe607^..712fe607 with all non-alphanumeric characters
  // stripped. Nine came back with an identical word sequence. The tenth,
  // figma-to-production-with-ai, gained exactly four connectives ("where a",
  // "and a") because unwrapping "handoff - designer ships X, dev rebuilds it -
  // is" leaves a sentence that needs them. Same meaning, so same date.
  // 2026-12-05: two more judged per route by comparing the post object's word
  // sequence across <hash>^..<hash> with tags stripped and non-alphanumerics
  // collapsed, which is the method the 712fe607 block above established.
  //
  // cbb342e9 changed one <img alt> on the-work-is-deleting-not-generating:
  // "Ring-Rival sprite sheet" -> "Ring Rival sprite sheet", the canonical-name
  // sweep. No visible word moved and the image is the same file.
  //
  // 746ef412:one-person-or-a-team is not a content change at all -- it is this
  // script's own line-range method misreporting. That commit INSERTED a new
  // post object (id 25, a-passing-check-is-a-claim) above it, so every line of
  // the older post shifted and `git log -L<from>,<to>` attributed the insertion
  // to the range. Worth remembering before trusting any single -L blame here:
  // an insertion anywhere earlier in blogData.ts looks like an edit to
  // everything below it.
  "cbb342e9:the-work-is-deleting-not-generating",
  "746ef412:one-person-or-a-team",
  "712fe607:what-is-an-ai-first-product-designer",
  "712fe607:portfolio-proof-not-pictures",
  "712fe607:designers-shipping-ai-code",
  "712fe607:designing-ai-first-products-that-ship",
  "712fe607:trust-is-a-design-material",
  "712fe607:the-business-case-for-design",
  "712fe607:learning-ai-design-with-claude",
  "712fe607:figma-to-production-with-ai",
  "712fe607:built-product-without-real-data", // excerpt em-dashes -> commas; word sequence identical
  "712fe607:design-systems-that-get-used",
  "712fe607:wireframes-to-wow-visual-hierarchy",
  //
  // 2026-12-17 53435c67 corrected a fused contraction in the excerpt and the
  // meta description: "feel fine about it's the entire product" ->
  // "...about it is the entire product". The old form does not parse -- "it's"
  // collapses the subject and the verb of "[Getting them to feel fine about it]
  // is [the entire product]". structuredCaseStudies.ts:1652 already wrote the
  // sentence correctly, so the fix restored agreement inside the repo rather
  // than introducing a wording.
  //
  // Scoped and dated as style-only on the rule this set already runs on:
  // "Same meaning, so same date." A one-character grammar repair carries no new
  // claim, and bumping dateModified for it would publish a freshness signal to
  // the sitemap and BlogPosting that nothing in the post earns. The nearest
  // precedent is the entry two lines up -- 712fe607 on
  // built-product-without-real-data, also an excerpt-only punctuation change.
  //
  // Note this is a WORD-level change, not markup, unlike most of this set. It
  // belongs here anyway for the reason figma-to-production-with-ai does: the
  // meaning is untouched. If a later edit changes what that sentence CLAIMS,
  // that one earns a date.
  "53435c67:when-trust-is-the-product",
]);

const seo = readFileSync("src/data/seoData.ts", "utf8");
const app = readFileSync("src/App.tsx", "utf8");

// `key` is the route's own key, so an entry can be scoped to one route as
// `<hash>:<key>`. A bare `<hash>` still skips the commit everywhere. The scoped
// form exists because a single commit can be a copy rewrite for one post and
// punctuation for another, and a bare hash would have to lie about one of them.
const git = (args, key) =>
  execSync(`git log --no-patch --format='%h %cs' ${args}`, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] })
    .split("\n")
    .map((l) => l.trim().split(" "))
    .find(([hash]) => hash && !STYLE_ONLY.has(hash) && !STYLE_ONLY.has(`${hash}:${key}`))?.[1] ?? "(none)";

const declared = (map, key) => {
  const block = seo.slice(seo.indexOf(`export const ${map}`));
  const m = new RegExp(`"${key}": \\{[^}]*?modified: "(\\d{4}-\\d\\d-\\d\\d)`).exec(block);
  return m?.[1] ?? "(none)";
};

const rows = [];

// Case studies: <Route path="/project/x" element={<Comp />} /> → its import file.
for (const line of app.split("\n")) {
  const m = /<Route\s+path="\/project\/([a-z0-9-]+)"\s+element=\{<(\w+)/.exec(line);
  // `{/* ... HIDDEN */}` lines still match the regex, which is how the
  // deliberately retired Investor Loan study kept appearing in this report —
  // read off a commented-out route, not a live one. A report that lists a
  // pulled case study is how a pulled case study gets put back.
  if (!m || line.includes("Navigate") || /^\s*(\{\s*)?\/[/*]/.test(line)) continue;
  const file = new RegExp(`${m[2]} = React\\.lazy\\(\\(\\) => import\\("@/(.+?)"\\)`).exec(app)?.[1];
  if (!file) continue;
  rows.push([`/project/${m[1]}`, declared("PROJECT_SEO_MAP", m[1]), git(`-- src/${file}.tsx`, m[1])]);
}

// Blog posts: one file, so ask git about each post's own object.
//
// The range used to be /slug: "x"/,/^  },\?$/ — slug line to closing brace.
// But `slug` sits BELOW title, excerpt, author, date, readTime, coverImage and
// tags in every object, so that range saw only the body. 712fe607 changed two
// `excerpt` fields and three `readTime` fields and the report stayed silent:
// excerpt feeds og:description, title feeds the SEO title, and a rewrite of
// either is exactly the content change dateModified exists to describe.
//
// So resolve each object's real line span by brace matching and ask git about
// that. `git log -L<start>,<end>:<file>` follows the range back through
// history, so the line numbers only have to be right for the current file.
const blogPath = "src/data/blogData.ts";
const blog = readFileSync(blogPath, "utf8");

const objectSpan = (src, at) => {
  let i = at, depth = 0;
  while (i > 0) {
    if (src[i] === "}") depth++;
    else if (src[i] === "{") { if (depth === 0) break; depth--; }
    i--;
  }
  let j = i, d = 0;
  while (j < src.length) {
    if (src[j] === "{") d++;
    else if (src[j] === "}") { d--; if (d === 0) break; }
    j++;
  }
  const line = (idx) => src.slice(0, idx).split("\n").length;
  return [line(i), line(j)];
};

for (const m of blog.matchAll(/slug: "([a-z0-9-]+)"/g)) {
  const slug = m[1];
  const [from, to] = objectSpan(blog, m.index);
  rows.push([`/blog/${slug}`, declared("BLOG_SEO_MAP", slug), git(`-L${from},${to}:${blogPath}`, slug)]);
}

let stale = 0;
for (const [route, dec, gitDate] of rows) {
  const flag = gitDate > dec ? "STALE" : "";
  if (flag) stale++;
  console.log(`${route.padEnd(52)} declared ${dec.padEnd(10)} git ${gitDate}  ${flag}`);
}
console.log(`\n${rows.length} routes, ${stale} where git is newer than declared`);
