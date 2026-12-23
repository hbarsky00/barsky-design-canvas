/**
 * Guard the post -> service mapping in WorkWithMe.
 *
 * WHY THIS FILE EXISTS
 *
 * `SERVICE_BY_SLUG` in src/components/blog/WorkWithMe.tsx is keyed by blog
 * slug and valued by a /services/ route. Both sides can rot silently:
 *
 *  - Rename a post and its key here stops matching. The block still renders,
 *    still looks right, and quietly falls back to the /services hub. Nothing
 *    errors, no test fails, and the contextual link the mapping exists to
 *    create is gone. That is the same shape as the two orphan keys in
 *    BLOG_SEO_MAP and the dead fields already on record in this repo.
 *  - Key a post that is not on the buyer track and the entry is dead on
 *    arrival: BlogPost only renders WorkWithMe when isBuilderPost(slug) is
 *    true, so a practice-track slug here never runs.
 *  - Point `to` at a /services/ route that does not exist and the reader gets
 *    a 404 from a commercial call to action.
 *
 * Source-level only, deliberately. A rendered-markup assertion would have to
 * read dist/, and `rebuild` builds once before capture-bodies has run, so the
 * first build of every rebuild would fail on a stale body. This runs in
 * postbuild, where it is ordering-independent.
 *
 * Exit 1 on any dead key or dead route.
 */
import { readFileSync } from 'fs';

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

const workWithMe = read('src/components/blog/WorkWithMe.tsx');
const blogData = read('src/data/blogData.ts');
const serviceContent = read('src/data/serviceContent.ts');
const servicesDetail = read('src/data/servicesDetail.ts');
const serviceLinks = read('src/data/serviceLinks.ts');

// The mapping object, keys and `to:` values.
const mapBlock = workWithMe.match(/const SERVICE_BY_SLUG[^=]*=\s*\{([\s\S]*?)\n\};/);
if (!mapBlock) {
  console.error('✗ service link map: SERVICE_BY_SLUG not found in WorkWithMe.tsx');
  process.exit(1);
}
const entries = [...mapBlock[1].matchAll(/'([a-z0-9-]+)':\s*\{\s*to:\s*'([^']+)'/g)]
  .map(([, slug, to]) => ({ slug, to }));

// The buyer track, which is the only place WorkWithMe renders.
const builderBlock = blogData.match(/export const BUILDER_SLUGS = \[([\s\S]*?)\] as const;/);
if (!builderBlock) {
  console.error('✗ service link map: BUILDER_SLUGS not found in blogData.ts');
  process.exit(1);
}
const builders = new Set([...builderBlock[1].matchAll(/"([a-z0-9-]+)"/g)].map((m) => m[1]));

/* Routes that actually have a service page behind them. There are SEVEN and
   they come from TWO files, which is the trap this checker fell into first:
   serviceContent.ts holds three (ux-ui-design, mobile-app-design,
   web-development, each an explicit <Route> in App.tsx) and servicesDetail.ts
   holds four more (ai-product-design, design-systems, ux-strategy-research,
   prototype-to-ship, rendered by ServiceLongform). Reading either file alone
   makes four real pages look like 404s. */
const routes = new Set([
  ...[...serviceContent.matchAll(/"(\/services\/[a-z-]+)":/g)].map((m) => m[1]),
  ...[...servicesDetail.matchAll(/slug:\s*"([a-z-]+)"/g)].map((m) => `/services/${m[1]}`),
]);
if (routes.size !== 7) {
  console.error(`✗ service link map: expected 7 service routes, found ${routes.size} — a service page was added or removed, so update this checker deliberately rather than loosening it.`);
  console.error(`    ${[...routes].sort().join('\n    ')}`);
  process.exit(1);
}

const problems = [];
for (const { slug, to } of entries) {
  if (!builders.has(slug)) problems.push(`"${slug}" is not in BUILDER_SLUGS — WorkWithMe never renders on it, so this entry is dead`);
  if (!routes.has(to)) problems.push(`"${slug}" points at ${to}, which is not a service route in serviceContent.ts or servicesDetail.ts`);
}

/* Service → service referrals, and case study → service. Every page needs its
   two referrals, none may point at itself, and a case study may only name a
   service whose own page already links to that study: the block's copy says so. */
const block = (name) => {
  const m = serviceLinks.match(new RegExp(`export const ${name}[^=]*=\\s*\\{([\\s\\S]*?)\\n\\};`));
  if (!m) {
    console.error(`✗ service link map: ${name} not found in serviceLinks.ts`);
    process.exit(1);
  }
  return m[1];
};
const lists = (name) =>
  [...block(name).matchAll(/"([^"]+)":\s*\[([\s\S]*?)\]/g)].map(([, from, body]) => ({
    from,
    to: [...body.matchAll(/"(\/services\/[a-z-]+)"/g)].map((m) => m[1]),
  }));

const referrals = lists('SERVICE_REFERRALS');
for (const route of routes) {
  if (!referrals.some((r) => r.from === route && r.to.length === 2)) problems.push(`${route} does not have two entries in SERVICE_REFERRALS`);
}
for (const { from, to } of referrals) {
  for (const t of to) {
    if (!routes.has(t)) problems.push(`${from} refers to ${t}, which is not a service route`);
    if (t === from) problems.push(`${from} refers to itself`);
  }
}

const constFor = Object.fromEntries(
  [...serviceContent.matchAll(/"(\/services\/[a-z-]+)":\s*([A-Z_]+)/g)].map(([, route, name]) => [route, name]),
);
const studies = lists('RELATED_SERVICES_BY_STUDY');
if (studies.length === 0) problems.push('RELATED_SERVICES_BY_STUDY is empty');
for (const { from, to } of studies) {
  for (const t of to) {
    const page = constFor[t] && serviceContent.split(`export const ${constFor[t]}:`)[1]?.split('\nexport const ')[0];
    if (!page?.includes(`href: "/project/${from}"`)) problems.push(`case study "${from}" names ${t}, but that page does not show it as related work`);
  }
}

if (entries.length === 0) problems.push('SERVICE_BY_SLUG is empty — every buyer post falls back to the /services hub');

if (problems.length) {
  console.error(`✗ service link map: ${problems.length} problem(s)`);
  for (const p of problems) console.error(`    ${p}`);
  process.exit(1);
}

const leaves = new Set(entries.map((e) => e.to));
console.log(`🔗 service link map: ${entries.length} post→service links across ${leaves.size} service pages, ${referrals.length * 2} service→service and ${studies.flatMap((s) => s.to).length} case study→service links, all live.`);
