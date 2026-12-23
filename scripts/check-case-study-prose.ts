/**
 * Fail the build if a case study's prerendered body does not contain the prose
 * that structuredCaseStudies.ts says it should.
 *
 * Why this exists (2026-12-03):
 *
 * `check-prose-integrity.mjs` gates blog posts. Nothing gated case studies, and
 * the gap was found the hard way: a prose pass edited fifteen sentences in
 * src/data/structuredCaseStudies.ts while a capture run was already in flight,
 * so four project bodies kept the OLD sentences. All six postbuild gates passed.
 * The only reason it was caught is that the old strings were grepped out of
 * prerendered-bodies/ by hand.
 *
 * That is the same silent-stale-content failure the blog gate was built for,
 * and it was unguarded on the pages that sell the work.
 *
 * This is deliberately a weaker test than the blog gate. Blog content is one
 * HTML literal per post, so that gate can demand a contiguous match. A case
 * study is a tree of fields rendered by a dozen components, so this one asserts
 * CONTAINMENT of each prose string: every sentence long enough to be prose must
 * appear somewhere in the captured body. That catches an edited or stale
 * sentence, which is the failure that actually happened. It does not catch
 * reordering, and it does not notice prose the body adds.
 *
 * To prove it can fail (checked this way on 2026-12-03, and it must be checked
 * again if this is ever rewritten): change one word inside any prose string in
 * src/data/structuredCaseStudies.ts for a study listed in GATED below, without
 * re-running `npm run capture-bodies`, then run this script. It must report
 * that study. A gate nobody has watched fail is not known to work.
 */

import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { visibleText, compact } from './lib/visible-text.mjs';
import { structuredCaseStudies } from '../src/data/structuredCaseStudies';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const BODIES = join(ROOT, 'prerendered-bodies');

/**
 * Only these studies prerender a body. `splittime` and `crypto` render purely
 * client-side through the dynamic /project/:projectId route, and
 * `investor-loan-app` is deliberately off the site entirely
 * (feedback_investor_loan_study_pulled) — none of the three has a file to
 * check, and inventing one would re-register a pulled route.
 */
const GATED = [
  'business-management',
  'catchbuddy',
  'dae-search',
  'email-creation-ai',
  'herbalink'
] as const;

/**
 * Field names whose strings never reach the body as visible prose. Each one is
 * here because it was observed missing during calibration, not guessed:
 *
 *  - alt, caption-less image metadata: `alt` lives in an attribute.
 *  - seoData: title/description go in <head>, which the capture does not keep.
 *  - projectLink, src, path, poster, image, heroImage, heroVideo: URLs.
 *  - gradientClasses, techStack, technologies, tags: class strings and chips,
 *    which render as fragments rather than sentences.
 */
const SKIP_KEYS = new Set([
  'alt', 'seoData', 'projectLink', 'src', 'path', 'poster',
  'image', 'heroImage', 'heroVideo', 'gradientClasses',
  'techStack', 'technologies', 'tags', 'id', 'icon',

  // `video` holds src/poster/title. The title is an attribute, never body text.
  'video',

  // `workshopKickoff` is NOT missing content — it is superseded content, and
  // rendering it would put the same words on the page twice. Checked on all six
  // studies that have a sprintZeroSection: on crypto and herbalink the text is
  // already the opening of `explorations` (prefixed "Sprint Zero / Exploration:"),
  // and on splittime and business-management it duplicates `images[0].caption`
  // almost verbatim. SprintZeroSection declares it, destructures it and never
  // renders it, which reads like a bug and is the correct behaviour. Left
  // unrendered deliberately; see docs/growth-backlog.md item 31.
  'workshopKickoff'
]);

/** A string worth gating: long enough to be a sentence, not a path or a class list. */
function isProse(s: string): boolean {
  if (s.length < 40) return false;          // chips, labels, numbers
  if (!s.includes(' ')) return false;
  if (/^(https?:|\/|\.\/)/.test(s)) return false;
  if (/\.(webp|png|jpe?g|mp4|svg|gif)(\?|$)/i.test(s)) return false;
  if (/^[a-z0-9-]+( [a-z0-9:\[\]/-]+){3,}$/.test(s) && !/[.,!?]/.test(s)) return false; // tailwind class soup
  return true;
}

function collectProse(node: unknown, out: string[], key?: string): void {
  if (key && SKIP_KEYS.has(key)) return;
  if (typeof node === 'string') {
    if (isProse(node)) out.push(node);
    return;
  }
  if (Array.isArray(node)) {
    for (const v of node) collectProse(v, out);
    return;
  }
  if (node && typeof node === 'object') {
    // React elements carry their own props tree and render no source prose.
    if ('$$typeof' in (node as Record<string, unknown>)) return;
    for (const [k, v] of Object.entries(node as Record<string, unknown>)) {
      collectProse(v, out, k);
    }
  }
}

/**
 * CaseStudyProse turns "\n• item" lines into real list items, so the bullet
 * character is in the source and not in the body. Dropped from both sides; the
 * words are still compared.
 */
const comparable = (s: string) => compact(visibleText(s)).replace(/•/g, '');

const failures: { id: string; missing: string[] }[] = [];
const skipped: string[] = [];
let checkedStudies = 0;
let checkedStrings = 0;

if (!existsSync(BODIES)) {
  console.log('… case-study prose: no prerendered-bodies/ yet, skipping.');
  process.exit(0);
}

for (const id of GATED) {
  const study = structuredCaseStudies[id];
  if (!study) {
    // A renamed or removed key must fail loudly: a gate that silently stops
    // covering a study is worse than no gate.
    console.error(`✗ case-study prose: "${id}" is in GATED but not in structuredCaseStudies.`);
    process.exitCode = 1;
    continue;
  }

  const file = join(BODIES, `project__${id}.html`);
  if (!existsSync(file)) { skipped.push(id); continue; }

  const body = comparable(readFileSync(file, 'utf8'));
  const strings: string[] = [];
  collectProse(study, strings);

  const missing = strings.filter((s) => !body.includes(comparable(s)));
  checkedStudies += 1;
  checkedStrings += strings.length;
  if (missing.length > 0) failures.push({ id, missing });
}

if (skipped.length > 0) {
  console.warn(`… case-study prose: no captured body for ${skipped.join(', ')} — run \`npm run capture-bodies -- ${skipped.map((s) => '/project/' + s).join(' ')}\`.`);
}

if (failures.length > 0) {
  const total = failures.reduce((n, f) => n + f.missing.length, 0);
  console.error(`\n✗ case-study prose: ${total} source sentence(s) across ${failures.length} study/studies are not in the captured body.\n`);
  for (const f of failures) {
    console.error(`  /project/${f.id}`);
    for (const m of f.missing) {
      console.error(`    missing: ${m.length > 130 ? m.slice(0, 130) + '…' : m}`);
    }
    console.error('');
  }
  console.error('  Almost always a stale capture: the source was edited and the body was not re-captured.');
  console.error(`  Fix:  npm run capture-bodies -- ${failures.map((f) => '/project/' + f.id).join(' ')}`);
  console.error('  Then rebuild. If a sentence genuinely does not render, add its field to SKIP_KEYS');
  console.error('  in this script with a note saying why, rather than widening isProse().\n');
  process.exit(1);
}

console.log(`📄 case-study prose: ${checkedStrings} sentences across ${checkedStudies} case studies match their captured bodies.`);
