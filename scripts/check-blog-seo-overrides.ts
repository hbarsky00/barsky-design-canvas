/**
 * Fail the build if getBlogSEO() would blank a field it does not set.
 *
 * Why this exists (2026-12-03):
 *
 * UnifiedSEO builds a blog post's SEO from blogData, then spreads the
 * getBlogSEO() override on top:
 *
 *   seoInput = { title: `${post.title} — ${BRAND}`, ..., ...blogSeoOverride }
 *
 * A spread of `{ title: undefined }` OVERWRITES. `{a:1, ...{a:undefined}}` is
 * `{a: undefined}`. getBlogSEO returned `title: seoData?.title` unconditionally,
 * so any slug in BLOG_IMAGE_MAP but not BLOG_SEO_MAP wiped out the title the
 * caller had just built, and the page fell back to the site default.
 *
 * It shipped. /blog/a-passing-check-is-a-claim served the correct <title> and
 * then hydration replaced it with the homepage's, live, for about two hours.
 * Adding the post's og-card mapping is what triggered it: before that, the
 * function returned null for the slug and the spread never ran. Every other
 * post happened to have a BLOG_SEO_MAP entry, so one post was enough to find a
 * bug that had been latent since the override was written.
 *
 * The served HTML was correct throughout, so no existing gate could see this:
 * inject-seo-html, check-visible-content and check-prose-integrity all read
 * prerendered output. This gate reads the builder instead.
 */
import { readFileSync } from "node:fs";
import { getBlogSEO, BLOG_SEO_MAP } from "../src/data/seoData";

/* Slugs are read out of blogData.ts as text rather than imported: the module
   imports .jpg assets, which tsx cannot load outside Vite. The regex matches
   the same `slug: "..."` literals the sitemap generator reads. */
const source = readFileSync("src/data/blogData.ts", "utf8");
const slugs = [
  ...new Set([...source.matchAll(/^\s*slug:\s*"([a-z0-9-]+)"/gm)].map((m) => m[1])),
];
if (slugs.length < 40) {
  console.error(`✗ only ${slugs.length} slugs parsed out of blogData.ts — the regex has drifted.`);
  process.exit(1);
}
const offenders: string[] = [];

for (const slug of slugs) {
  const override = getBlogSEO(slug);
  if (!override) continue;
  for (const [key, value] of Object.entries(override)) {
    if (value === undefined) offenders.push(`${slug} → ${key}`);
  }
}

if (offenders.length) {
  console.error(
    `\n✗ getBlogSEO returns ${offenders.length} field(s) set to undefined. A spread\n` +
      `  of an undefined value overwrites, so each of these blanks whatever\n` +
      `  UnifiedSEO built from blogData and drops the page to the site default:\n` +
      offenders.map((o) => `     ${o}`).join("\n") +
      `\n\n  Fix getBlogSEO to omit the key rather than return undefined.\n`
  );
  process.exit(1);
}

/* Every post must carry its own meta description, 70-160 characters.
   Added 2026-12-07, after /blog/a-passing-check-is-a-claim shipped on
   2026-12-03 with only `published`/`modified` in BLOG_SEO_MAP and no
   `description`. With no override the field falls back to the post's
   blogData excerpt, which is written for the blog listing and is not length-
   constrained: that post served a 219-character description for four days,
   roughly 60 characters of it truncated in results.

   `scripts/seo_audit_all_routes.py` already flagged it as `description LONG`
   and nothing acted on that, because the script prints `PROBLEMS: n` and
   exits 0 -- it reports, it does not gate. That is the "gate on disk is not a
   gate in the build" failure in docs/auto-improve-loop.md, so the check lives
   here instead, inside a gate postbuild already runs.

   Thresholds match that script exactly (>160 LONG, <70 THIN) so the two
   instruments cannot disagree. All 50 posts measured 85-157 at the time this
   was added, so the invariant held when it was turned on. */
const BAD_DESC: string[] = [];
for (const slug of slugs) {
  const d = (getBlogSEO(slug) as { description?: string } | null)?.description;
  if (!d) BAD_DESC.push(`${slug} -> no description (falls back to the blogData excerpt)`);
  else if (d.length > 160) BAD_DESC.push(`${slug} -> ${d.length} chars, over 160`);
  else if (d.length < 70) BAD_DESC.push(`${slug} -> ${d.length} chars, under 70`);
}
if (BAD_DESC.length) {
  console.error(
    `\n\u2717 ${BAD_DESC.length} post(s) have a meta description outside 70-160 characters:\n` +
      BAD_DESC.map((o) => `     ${o}`).join("\n") +
      `\n\n  Add or shorten \`description\` for the slug in BLOG_SEO_MAP (src/data/seoData.ts).\n` +
      `  Without one the excerpt is used verbatim and search results truncate it.\n`
  );
  process.exit(1);
}

/* Slug-set drift between BLOG_SEO_MAP and blogData, reported rather than
   failed. Both directions are survivable by design -- getBlogSEO omits absent
   keys, and it is only ever called with a blogData slug, so an orphan key is
   unreachable -- but both have cost a run to re-derive, so the count is on the
   build line now. Raise either to a hard failure only with a case where it
   actually breaks something. */
const mapped = new Set(Object.keys(BLOG_SEO_MAP));
const orphans = [...mapped].filter((s) => !slugs.includes(s));
const unmapped = slugs.filter((s) => !mapped.has(s));

console.log(
  `🏷  blog SEO overrides: ${slugs.length} slugs, no field returned as undefined, all descriptions 70-160 chars` +
    `; map/blogData drift: ${orphans.length} orphan key(s), ${unmapped.length} post(s) with no entry.`
);
if (orphans.length) console.log(`     orphan keys (unreachable): ${orphans.join(", ")}`);
if (unmapped.length) console.log(`     posts with no entry (title derived from blogData): ${unmapped.join(", ")}`);
