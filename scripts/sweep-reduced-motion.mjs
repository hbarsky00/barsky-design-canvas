/**
 * Does `prefers-reduced-motion: reduce` leave any content INVISIBLE?
 *
 * Never measured on this site before 2026-12-19. Every other instrument here
 * loads the page with the default motion preference, so the whole
 * reduced-motion branch of 43 call sites across 20 files has only ever been
 * read as source, never executed.
 *
 *   node scripts/_srv.mjs &                        # serves dist/ on :4197
 *   node scripts/sweep-reduced-motion.mjs          # 375px, every route
 *   node scripts/sweep-reduced-motion.mjs 1440 blog
 *   PROBE=1 node scripts/sweep-reduced-motion.mjs 375 contact   # prove it fails
 *
 * Exit 1 on any finding, so it can gate.
 *
 * THE DEFECT CLASS, and why nothing else here can see it
 *
 * A reveal animation is two halves: a resting state of `opacity: 0` and a
 * transition that raises it to 1 when the element scrolls into view. The usual
 * way to honour reduced motion is to drop the transition. Drop ONLY the
 * transition and the resting state survives: the element never animates and
 * never appears. The text is in the DOM, so every served-HTML check passes;
 * axe scores an invisible-but-rendered element the same as a visible one; the
 * occlusion sweep asks what is on top, not what is transparent. A reader with
 * the OS setting on -- which ships ON by default with iOS Reduce Motion and
 * Windows "Show animations: off" -- sees a blank column.
 *
 * It is a differential, not an absolute, for the same reason the text-spacing
 * sweep is: plenty of elements are legitimately transparent at rest in BOTH
 * modes (a hover layer, a closed menu). Only an element that is opaque with
 * motion allowed and transparent with motion reduced has lost something.
 *
 * WHAT IS MEASURED
 *
 * Leaf elements inside <main> carrying >= 12 characters of text, keyed by that
 * text. Effective opacity is the product of the element's own opacity and
 * every ancestor's, because `opacity` composites down the tree -- reading the
 * element's own value alone would miss the common case, which is a wrapper
 * section holding the 0. Elements the page itself hides (display:none,
 * visibility:hidden, zero box) are out: those are closed, not invisible.
 *
 * Both passes reveal the page first -- scroll through, dwell, return -- for the
 * reason sweep-a11y does it: on this site half the homepage starts at opacity
 * 0 by design, and measuring before the reveal would report every route.
 *
 * PROVING IT CAN FAIL: PROBE=1 injects a reduce-only `opacity: 0` on the first
 * text-bearing leaf of each route. The probe must report >= 1 finding per
 * route; a clean PROBE run means this file is measuring nothing.
 */
import { chromium } from 'playwright';
import { readFileSync, existsSync } from 'fs';

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const BASE = process.env.SWEEP_BASE || 'http://127.0.0.1:4197';
const WIDTH = Number(process.argv[2] || 375);
const FILTER = process.argv[3] || '';
const PROBE = process.env.PROBE === '1';

if (!existsSync(CHROME)) {
  console.error(`✗ sweep: no Chrome at ${CHROME}. The bundled Chromium is not installed in this repo.`);
  process.exit(1);
}
if (!existsSync('dist/sitemap.xml')) {
  console.error('✗ sweep: dist/sitemap.xml missing — run npm run build first.');
  process.exit(1);
}

const routes = [...readFileSync('dist/sitemap.xml', 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((m) => m[1].replace(/^https:\/\/barskydesign\.pro/, '') || '/')
  .filter((r) => r.includes(FILTER));

const browser = await chromium.launch({ executablePath: CHROME });

async function measure(route, reduce) {
  const ctx = await browser.newContext({
    viewport: { width: WIDTH, height: 812 },
    reducedMotion: reduce ? 'reduce' : 'no-preference',
  });
  const page = await ctx.newPage();
  await page.goto(BASE + route, { waitUntil: 'networkidle' });
  if (PROBE && reduce) {
    // After goto, not before: a stylesheet added to about:blank does not
    // survive the navigation, and a probe that silently vanishes reports a
    // clean run on an instrument that is measuring nothing.
    await page.addStyleTag({
      content: '@media (prefers-reduced-motion: reduce){[data-rm-probe]{opacity:0 !important}}',
    });
  }
  await page.evaluate(async (probe) => {
    if (probe) {
      for (const el of document.querySelectorAll('main *')) {
        if (!el.querySelector('*') && (el.textContent || '').trim().length >= 12) {
          el.setAttribute('data-rm-probe', '');
          break;
        }
      }
    }
    const h = document.body.scrollHeight;
    for (let y = 0; y < h; y += window.innerHeight / 2) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo(0, 0);
  }, PROBE && reduce);
  await page.waitForTimeout(1200);
  const rows = await page.evaluate(() => {
    const out = [];
    for (const el of document.querySelectorAll('main *')) {
      if (el.querySelector('*')) continue;
      const text = (el.textContent || '').trim();
      if (text.length < 12) continue;
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden') continue;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      let o = 1;
      for (let n = el; n && n !== document.documentElement; n = n.parentElement) {
        o *= parseFloat(getComputedStyle(n).opacity);
      }
      out.push([text.slice(0, 70), Number(o.toFixed(3))]);
    }
    return out;
  });
  await ctx.close();
  return new Map(rows);
}

let findings = 0;
for (const route of routes) {
  const normal = await measure(route, false);
  const reduced = await measure(route, true);
  let hit = 0;
  for (const [text, opaque] of normal) {
    const dimmed = reduced.get(text);
    if (dimmed === undefined) continue;
    if (opaque > 0.9 && dimmed < 0.1) {
      console.log(`  ✗ ${route}  opacity ${opaque} → ${dimmed}  "${text}"`);
      findings++;
      hit++;
    }
  }
  console.log(`${hit ? '✗' : '.'} ${route} (${normal.size} text leaves)`);
}

console.log(
  `\nsweep-reduced-motion @${WIDTH}px — ${routes.length} routes` +
    (findings
      ? `\n  ${findings} finding(s): content visible with motion allowed, invisible with motion reduced`
      : '\n  clean — nothing visible at rest goes invisible under prefers-reduced-motion')
);

await browser.close();
process.exit(findings ? 1 : 0);
