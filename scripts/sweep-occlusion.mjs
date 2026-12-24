/**
 * Route sweep: is anything interactive COVERED by a fixed/sticky overlay?
 *
 * The ground nothing here measured. `sweep-a11y.mjs` asks whether a control is
 * big enough; this asks whether you can reach it at all. Those are different
 * questions, and this site has four `position: fixed` layers that move with the
 * viewport rather than with the page — the header, the "Ask Barsky Design"
 * concierge button, the scroll-to-top button and the toast region — so
 * whether any of them lands on a link is a function of SCROLL POSITION, and a
 * single-position check proves nothing about the other 3,800px of the page.
 *
 *   node scripts/_srv.mjs &                 # serves dist/ on :4197
 *   node scripts/sweep-occlusion.mjs        # 375px, every route
 *   node scripts/sweep-occlusion.mjs 1440   # desktop widths
 *   node scripts/sweep-occlusion.mjs 375 blog
 *   SELFTEST=1 node scripts/sweep-occlusion.mjs 375 /     # prove it can fail
 *
 * Exit 1 on any finding, so it can gate.
 *
 * ---------------------------------------------------------------------------
 * HOW IT DECIDES, and why each rule is here
 *
 * The page is revealed first (scroll through, dwell, return) for the same
 * reason sweep-a11y does it: half the homepage starts at opacity 0, and a
 * control that has not animated in yet is not hit-testable — which would read
 * as total occlusion on a page with none.
 *
 * It then steps the scroll in half-viewport increments and, at each step,
 * hit-tests every interactive element then on screen on a 3x3 grid of points
 * inside its own box. A point counts as blocked when `elementFromPoint`
 * returns a node that is neither the element, nor inside it, nor an ancestor.
 *
 * 1. MAJORITY, NOT ANY — 5 of 9 points. Measured 2026-12-13: the homepage
 *    case-study cards put "View case study" at top 709 / bottom 753 while the
 *    consultation pill occupies 752-796. That ONE-PIXEL graze reads as a
 *    collision in a screenshot — it is what sent this run looking — and it
 *    blocks 0 of 9 points. A sweep that fired on any overlap would have
 *    reported it, and a run would have "fixed" a page that is correct.
 *
 * 2. THE BLOCKER MUST TRAVEL WITH THE VIEWPORT (fixed/sticky, itself or an
 *    ancestor). A control covered by ordinary in-flow content is a layout
 *    question and belongs to the reflow check. Those are printed separately
 *    and do not gate.
 *
 * 3. OFF-SCREEN POINTS ARE NOT COUNTED, and a control with fewer than 5 of its
 *    9 points inside the viewport is skipped at that step. `elementFromPoint`
 *    answers only for viewport coordinates — the same limitation that made it
 *    the wrong tool for pseudo-element hit areas in sweep-a11y.
 *
 * 4. DELIBERATELY-UNREACHABLE CONTROLS ARE SKIPPED: `aria-hidden` subtrees,
 *    `tabindex="-1"`, `.sr-only`. The homepage blog cover link is a redundant
 *    link carrying `aria-hidden="true"` on purpose; counting it is counting
 *    the fix as the bug.
 *
 * 5. A CONTROL IS JUDGED AT ITS BEST SCROLL POSITION. The same control is
 *    tested at every step where it is on screen and reported only if it is
 *    blocked at EVERY one of them. A link the pill covers at one offset and
 *    that is clear 200px later is reachable — you scroll. A link covered
 *    wherever you stand is not.
 *
 * SELFTEST=1 injects a fixed div over the lower half of the viewport, which
 * must produce findings. A gate nobody has seen fail is not evidence that
 * anything passed: two gates in this repo were silent no-ops for months.
 *
 * ---------------------------------------------------------------------------
 * SCROLLING MUST BE INSTANT, AND MUST BE VERIFIED
 *
 * `src/index.css` sets `html { scroll-behavior: smooth }`. Under it a bare
 * `window.scrollTo(0, y)` ANIMATES, so a step that reads geometry 140ms later
 * is reading a viewport somewhere between where it was and where it was asked
 * to go — and on the 13,698px case-study pages it may not have moved at all.
 *
 * The first version of this script did exactly that, and reported "Send
 * message" on /project/herbalink as covered by the header at every scroll
 * position. It is not: every "position" it tested was scrollY 0, because the
 * smooth animation never kept up with the loop. One finding, two routes, and
 * it was the instrument — the same shape as the 194-icon false regression of
 * 2026-12-12 and the figure[role="button"] one of 2026-12-11.
 *
 * So: scroll with `behavior: 'instant'`, then READ BACK `scrollY` and use the
 * value that was achieved, not the value that was asked for. A step that did
 * not move is not a second position and must not be counted as one.
 *
 * ---------------------------------------------------------------------------
 * LAYOUT SHIFT MAKES FIXED STEPS LIE — hence the confirmation pass
 *
 * Even with instant, verified scrolling the step scan produced one more false
 * finding: "Send message" on /project/dae-search, reported blocked at every
 * position. Measured by hand on the same build, the same button is **clear at
 * scrollY 11368 (0/9) and 11571 (0/9)** and blocked only at 11774, where it
 * happens to sit 21px from the top, under the 89px header.
 *
 * The scan steps by a fixed half-viewport from 0, but these pages GROW while
 * it runs as images below the fold decode. A control's document offset at
 * step 28 is not what it was when the step values were chosen, so the two
 * steps that should have seen it clear saw it off-screen instead, and the one
 * verdict that survived was the unlucky one.
 *
 * Raising the settle to 260ms did NOT fix it, which is the clue: the problem
 * is where the control is, not whether the paint has caught up.
 *
 * So a control that fails the scan is re-tested ONCE at a position derived
 * from its own geometry — scrolled to the middle of the viewport, as far from
 * the header and the bottom pill as the page allows. That is a direct answer
 * to "can you ever reach it", independent of where the fixed steps happened to
 * land. Only the few that failed the scan reach it, so it costs almost
 * nothing.
 */
import { chromium } from 'playwright';
import { readFileSync, existsSync } from 'fs';

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const BASE = process.env.SWEEP_BASE || 'http://127.0.0.1:4197';
const WIDTH = Number(process.argv[2] || 375);
const FILTER = process.argv[3] || '';
const SELFTEST = process.env.SELFTEST === '1';
const MIN_BLOCKED = 5;

if (!existsSync(CHROME)) {
  console.error(`✗ sweep-occlusion: no Chrome at ${CHROME}. The bundled Chromium is not installed in this repo.`);
  process.exit(1);
}
if (!existsSync('dist/sitemap.xml')) {
  console.error('✗ sweep-occlusion: dist/sitemap.xml missing — run npm run build first.');
  process.exit(1);
}

const routes = [...readFileSync('dist/sitemap.xml', 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((m) => m[1].replace(/^https:\/\/barskydesign\.pro/, '') || '/')
  .filter((r) => r.includes(FILTER));

// A sweep over nothing is not a clean sweep. The first self-test run of this
// script printed "clean" over 0 routes because the filter matched none — the
// same shape as the two gates in this repo that passed for months while
// measuring nothing. Refuse to report on an empty set.
if (!routes.length) {
  console.error(`✗ sweep-occlusion: no routes matched filter "${FILTER}" — nothing was measured.`);
  process.exit(1);
}

/** Runs inside the page. Returns this route's verdicts. */
const sweepRoute = async ([MIN_BLOCKED, selftest]) => {
  if (selftest && !document.getElementById('__occlusion_selftest__')) {
    const d = document.createElement('div');
    d.id = '__occlusion_selftest__';
    d.style.cssText =
      'position:fixed;left:0;right:0;bottom:0;height:50vh;z-index:2147483647;background:rgba(255,0,0,.01)';
    document.body.appendChild(d);
  }

  const cs = (el) => getComputedStyle(el);

  // rule 4
  const outOfTabOrder = (el) =>
    !!el.closest('[aria-hidden="true"]') ||
    el.getAttribute('tabindex') === '-1' ||
    /\bsr-only\b/.test(String(el.className)) ||
    !!el.closest('.sr-only');

  const laidOut = (el) => {
    const s = cs(el);
    if (s.display === 'none' || s.visibility === 'hidden') return false;
    const r = el.getBoundingClientRect();
    return r.width > 1 && r.height > 1;
  };

  // rule 2: the blocker, or something it sits inside, travels with the viewport
  const viewportLayer = (el) => {
    for (let n = el; n && n !== document.documentElement; n = n.parentElement) {
      const p = cs(n).position;
      if (p === 'fixed' || p === 'sticky') return n;
    }
    return null;
  };

  const label = (el) =>
    (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 56) ||
    el.getAttribute('aria-label') ||
    `<${el.tagName.toLowerCase()}>`;

  const key = (el) => {
    const r = el.getBoundingClientRect();
    return `${el.tagName}|${label(el)}|${Math.round(r.width)}x${Math.round(r.height)}`;
  };

  // rules 1 + 3
  const blockedPoints = (el) => {
    const r = el.getBoundingClientRect();
    let blocked = 0;
    let counted = 0;
    let by = null;
    for (let i = 1; i <= 3; i++) {
      for (let j = 1; j <= 3; j++) {
        const x = Math.round(r.left + (r.width * i) / 4);
        const y = Math.round(r.top + (r.height * j) / 4);
        if (x < 0 || y < 0 || x > innerWidth || y > innerHeight) continue;
        counted++;
        const hit = document.elementFromPoint(x, y);
        if (!hit || hit === el || el.contains(hit) || hit.contains(el)) continue;
        blocked++;
        if (!by) by = hit;
      }
    }
    return { blocked, counted, by };
  };

  // rule 5: one verdict per control, folded across every scroll step
  const verdicts = new Map();
  const step = Math.round(innerHeight / 2);
  const reached = new Set();

  for (let y = 0; y <= document.body.scrollHeight; y += step) {
    // instant, never smooth — see the header note
    window.scrollTo({ top: y, left: 0, behavior: 'instant' });
    await new Promise((r) => setTimeout(r, 120));

    // ...and trust only where it actually landed
    const at = Math.round(window.scrollY);
    if (reached.has(at)) continue; // the step did not move: not a new position
    reached.add(at);

    for (const el of document.querySelectorAll('a[href], button:not([disabled]), [role="button"]')) {
      if (outOfTabOrder(el) || !laidOut(el)) continue;
      const r = el.getBoundingClientRect();
      if (r.bottom <= 0 || r.top >= innerHeight) continue;

      const { blocked, counted, by } = blockedPoints(el);
      if (counted < 5) continue; // rule 3

      const k = key(el);
      const v = verdicts.get(k) || { label: label(el), clearSomewhere: false, worst: null };
      if (blocked < MIN_BLOCKED) {
        v.clearSomewhere = true;
      } else if (!v.worst || blocked > v.worst.blocked) {
        const layer = by ? viewportLayer(by) : null;
        v.worst = {
          blocked,
          counted,
          scrollY: at,
          by: by ? `${by.tagName}${by.id ? '#' + by.id : ''}.${String(by.className).slice(0, 48)}` : '?',
          layered: !!layer,
          layerClass: layer ? String(layer.className).slice(0, 48) : null,
        };
      }
      verdicts.set(k, v);
      if (!v.el) v.el = el;
    }
  }

  /* CONFIRMATION PASS — see "layout shift" in the header note.
     A control that looks blocked at every FIXED step is re-tested at a
     position chosen from its own current geometry: scrolled to the middle of
     the viewport, as far from the header and the bottom pill as the page
     allows. Only the handful that failed the scan get here, so it is cheap. */
  for (const v of verdicts.values()) {
    if (v.clearSomewhere || !v.worst || !v.el) continue;
    const docTop = v.el.getBoundingClientRect().top + window.scrollY;
    const target = Math.max(0, Math.round(docTop - innerHeight / 2));
    window.scrollTo({ top: target, left: 0, behavior: 'instant' });
    await new Promise((r) => setTimeout(r, 260));
    const rr = v.el.getBoundingClientRect();
    if (rr.bottom <= 0 || rr.top >= innerHeight) continue; // could not be placed on screen
    const { blocked, counted } = blockedPoints(v.el);
    if (counted >= 5 && blocked < MIN_BLOCKED) {
      v.clearSomewhere = true;
      v.clearedByConfirmation = Math.round(window.scrollY);
    }
  }

  for (const v of verdicts.values()) delete v.el;

  return {
    total: verdicts.size,
    positions: reached.size,
    occluded: [...verdicts.values()].filter((v) => !v.clearSomewhere && v.worst),
  };
};

const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: WIDTH, height: 812 } });

const findings = [];
const inFlowNotes = [];
const scrollStuck = [];
let controlsSeen = 0;

for (const route of routes) {
  await page.goto(`${BASE}${route}`, { waitUntil: 'networkidle' }).catch(() => {});
  await page.waitForTimeout(250);

  // reveal first — scroll-in animations must have run before anything is hit-tested
  await page.evaluate(async () => {
    const step = Math.round(innerHeight * 0.6);
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo({ top: y, left: 0, behavior: 'instant' });
      await new Promise((r) => setTimeout(r, 90));
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    await new Promise((r) => setTimeout(r, 450));
  });

  const result = await page.evaluate(sweepRoute, [MIN_BLOCKED, SELFTEST]);
  controlsSeen += result.total;
  for (const f of result.occluded) {
    (f.worst.layered ? findings : inFlowNotes).push({ route, positions: result.positions, ...f });
  }

  // A tall page that only ever reached one scroll position makes rule 5
  // vacuous — every verdict on it came from the same viewport. Say so rather
  // than let it read as a clean route.
  const stuck = result.positions < 2 && (await page.evaluate(() => document.body.scrollHeight > innerHeight * 1.5));
  if (stuck) scrollStuck.push(route);

  process.stdout.write(`${result.occluded.length ? '!' : stuck ? '?' : '.'} ${route}\n`);
}

await browser.close();

console.log(
  `\nsweep-occlusion @${WIDTH}px — ${routes.length} routes, ${controlsSeen} controls${SELFTEST ? ' [SELFTEST]' : ''}`
);
console.log(`  threshold: ${MIN_BLOCKED}/9 grid points blocked at EVERY scroll position the control is on screen`);

if (scrollStuck.length) {
  console.log(
    `\n  ⚠ ${scrollStuck.length} tall route(s) reached only ONE scroll position — their verdicts are single-viewport, not "every position":`
  );
  for (const r of scrollStuck.slice(0, 10)) console.log(`    ${r}`);
}

if (inFlowNotes.length) {
  console.log(`\n  ${inFlowNotes.length} covered by in-flow content, not a viewport layer (not gating):`);
  for (const n of inFlowNotes.slice(0, 15)) {
    console.log(`    ${n.route}  "${n.label}"  ${n.worst.blocked}/${n.worst.counted} by ${n.worst.by}`);
  }
}

if (!findings.length) {
  console.log('  clean — no control is covered by a fixed/sticky layer at every scroll position');
  process.exit(0);
}

console.log(`\n  ${findings.length} UNREACHABLE — covered by a viewport layer wherever you stand:`);
for (const f of findings) {
  console.log(
    `    ${f.route}\n      "${f.label}"  ${f.worst.blocked}/${f.worst.counted} blocked at scrollY ${f.worst.scrollY}` +
      `\n      covered by ${f.worst.by}\n      layer: ${f.worst.layerClass}`
  );
}
process.exit(1);
