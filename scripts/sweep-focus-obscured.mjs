/**
 * WCAG 2.2 AA — 2.4.11 Focus Not Obscured (Minimum). Never measured on this
 * site before 2026-12-19.
 *
 * Different question from every sweep already here:
 *
 *   sweep-a11y        is this control big enough?
 *   sweep-occlusion   can you REACH this control with a pointer, at some scroll position?
 *   sweep-focus-visible  when this control holds focus, do pixels change?
 *   THIS FILE         when this control TAKES focus, can you still SEE it?
 *
 * Those are not the same measurement, and the difference is where this site
 * is exposed. `sweep-occlusion` judges a control at its BEST scroll position
 * (its rule 5) — a link the bottom pill covers at one offset and that is
 * clear 200px later passes, correctly, because a pointer user scrolls. A
 * keyboard user does not choose the scroll position. Tab does, and the
 * browser scrolls the focused element only just into view: forward tabbing
 * parks it against the BOTTOM edge of the viewport, backward tabbing against
 * the top. If a fixed layer sits on that edge, the control you just focused
 * is the one thing you cannot see.
 *
 *   node scripts/_srv.mjs &                            # serves dist/ on :4197
 *   node scripts/sweep-focus-obscured.mjs              # 375px, the journey set
 *   node scripts/sweep-focus-obscured.mjs 1440
 *   PROBE=1 node scripts/sweep-focus-obscured.mjs 375  # prove it can fail
 *
 * Exit 1 on any finding, so it can gate.
 *
 * ---------------------------------------------------------------------------
 * WHAT THE SITE HAS ON THE TWO EDGES, and why the two edges differ
 *
 * TOP is handled, and it is worth saying why so nobody "fixes" it twice.
 * `src/index.css:951` sets `html { scroll-padding-top: var(--header-height) }`.
 * Sequential focus navigation honours scroll-padding, so the fixed header has
 * a reserved strip and focus lands below it.
 *
 * BOTTOM has no such reservation — there is no `scroll-padding-bottom`
 * anywhere in this repo — and the site puts four layers down there:
 *
 *   FloatingButtonGroup            fixed bottom-6 right-6   z-50
 *   FloatingCaseStudyNavigation    fixed bottom-6 left-4    z-50
 *   ScrollEngagement               fixed bottom-20 left-4 right-4  z-40
 *   toast viewport                 fixed, bottom-right on sm+
 *
 * ScrollEngagement is the one to watch: `left-4 right-4` spans the whole
 * viewport width, so it is not a corner a control can sit beside.
 *
 * ---------------------------------------------------------------------------
 * WHAT COUNTS AS A FAILURE — the AA line, not a stricter one
 *
 * 2.4.11 Minimum (AA) fails only when the focused control is **entirely**
 * hidden. 2.4.12 Enhanced (AAA) is the one that fails on any part hidden.
 * Only the AA line gates here. Partial coverage is printed as a note and
 * returns 0, because this site's public claim is AA and a gate that fails on
 * a clipped corner is a gate someone turns off.
 *
 * ENTIRELY hidden is measured on a 5x5 grid of 25 points inside the control's
 * own box: every on-screen point must hit something that is neither the
 * element, nor inside it, nor an ancestor of it. The 3x3 grid the occlusion
 * sweep uses is too coarse for "entirely" — a control can show a visible
 * sliver that misses all nine.
 *
 * THE BLOCKER MUST TRAVEL WITH THE VIEWPORT (fixed/sticky, itself or an
 * ancestor), same as rule 2 of sweep-occlusion. A control covered by ordinary
 * in-flow content is a layout bug, not this criterion, and 2.4.11 explicitly
 * scopes itself to author-created overlays.
 *
 * SCROLLED OFF-SCREEN IS NOT OBSCURED. A control whose box is wholly outside
 * the viewport is skipped, not reported — otherwise every tab stop the
 * browser declined to scroll to would read as a failure.
 *
 * ---------------------------------------------------------------------------
 * WHY REAL Tab PRESSES AND NOT .focus()
 *
 * `el.focus()` scrolls differently from sequential focus navigation and skips
 * the tab order entirely, so it cannot reproduce the defect: the defect IS
 * where Tab chooses to park the page. The same reason sweep-focus-visible
 * drives Tab, plus its hard-won `body.tabIndex = -1` first — without it Tab
 * resumes from wherever focus already sits, which on /contact is the
 * auto-focused Name field three quarters down the order, and the whole header
 * goes unmeasured.
 *
 * PROVING IT CAN FAIL: PROBE=1 pins an opaque bar across the bottom 140px of
 * the viewport — the ScrollEngagement shape, at full opacity. Controls that
 * forward-tabbing parks against the bottom edge must then be reported on
 * every route. A clean PROBE run means this file is measuring nothing, which
 * is the state four sweeps in this repo were in until 2026-12-19.
 */
import { chromium } from 'playwright';
import { existsSync } from 'fs';

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const BASE = process.env.SWEEP_BASE || 'http://127.0.0.1:4197';
const WIDTH = Number(process.argv[2] || 375);
const FILTER = process.argv[3] || '';
const PROBE = process.env.PROBE === '1';
const HEIGHT = 812;
const MAX_STOPS = 60;

const ROUTES = [
  '/',
  '/services',
  '/services/prototype-to-ship',
  '/contact',
  '/project/herbalink',
  '/blog/trust-is-a-design-material',
].filter((r) => r.includes(FILTER));

if (!existsSync(CHROME)) {
  console.error(`✗ sweep-focus-obscured: no Chrome at ${CHROME}. The bundled Chromium is not installed in this repo.`);
  process.exit(1);
}
if (!existsSync('dist/index.html')) {
  console.error('✗ sweep-focus-obscured: dist/index.html missing — run npm run build first.');
  process.exit(1);
}
// A sweep over nothing is not a clean sweep.
if (!ROUTES.length) {
  console.error(`✗ sweep-focus-obscured: no route matched "${FILTER}" — nothing was measured.`);
  process.exit(1);
}

/** Runs in the page: how much of the FOCUSED element is behind a viewport layer? */
const measureFocused = () => {
  const el = document.activeElement;
  if (!el || el === document.body || el === document.documentElement) return null;

  const r = el.getBoundingClientRect();
  const label = (el.getAttribute('aria-label') || el.textContent || el.getAttribute('name') || '')
    .trim()
    .replace(/\s+/g, ' ')
    .slice(0, 48);
  const out = {
    key: `${el.tagName}|${label}|${Math.round(r.x)},${Math.round(r.y)}`,
    tag: el.tagName.toLowerCase(),
    label,
    w: Math.round(r.width),
    h: Math.round(r.height),
    top: Math.round(r.top),
    bottom: Math.round(r.bottom),
    blocked: 0,
    counted: 0,
    by: null,
    layered: false,
    offscreen: r.bottom <= 0 || r.top >= innerHeight || r.right <= 0 || r.left >= innerWidth,
  };
  if (out.w < 1 || out.h < 1 || out.offscreen) return out;

  const viewportLayer = (node) => {
    for (let n = node; n && n !== document.documentElement; n = n.parentElement) {
      const p = getComputedStyle(n).position;
      if (p === 'fixed' || p === 'sticky') return n;
    }
    return null;
  };

  // 5x5 = 25 points strictly inside the box. "Entirely hidden" needs a fine
  // grid: a 3x3 can miss a visible sliver and call a half-covered control hidden.
  for (let i = 1; i <= 5; i++) {
    for (let j = 1; j <= 5; j++) {
      const x = Math.round(r.left + (r.width * i) / 6);
      const y = Math.round(r.top + (r.height * j) / 6);
      if (x < 0 || y < 0 || x >= innerWidth || y >= innerHeight) continue;
      out.counted++;
      const hit = document.elementFromPoint(x, y);
      if (!hit || hit === el || el.contains(hit) || hit.contains(el)) continue;
      out.blocked++;
      if (!out.by) {
        const layer = viewportLayer(hit);
        out.by = `${hit.tagName}${hit.id ? '#' + hit.id : ''}.${String(hit.className).slice(0, 44)}`;
        out.layered = !!layer;
        out.layerClass = layer ? String(layer.className).slice(0, 44) : null;
      }
    }
  }
  return out;
};

const browser = await chromium.launch({ executablePath: CHROME });
const ctx = await browser.newContext({ viewport: { width: WIDTH, height: HEIGHT } });
const page = await ctx.newPage();

const findings = [];
const partial = [];
const inFlow = [];
let stopsTotal = 0;

for (const route of ROUTES) {
  await page.goto(BASE + route, { waitUntil: 'networkidle' }).catch(() => {});
  await page.waitForTimeout(250);

  if (PROBE) {
    await page.evaluate(() => {
      const d = document.createElement('div');
      d.id = '__focus_obscured_probe__';
      d.setAttribute(
        'style',
        'position:fixed;left:0;right:0;bottom:0;height:140px;z-index:2147483647;background:#111'
      );
      document.body.appendChild(d);
    });
  }

  // Reveal: half this site starts at opacity 0 and an element that has not
  // animated in is not focusable, which reads as a short tab order.
  await page.evaluate(async () => {
    const h = document.body.scrollHeight;
    for (let y = 0; y < h; y += window.innerHeight / 2) {
      window.scrollTo({ top: y, left: 0, behavior: 'instant' });
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  });
  await page.waitForTimeout(700);

  // Start at the TOP of the tab order. body is not focusable by default, so
  // body.focus() alone is a no-op and Tab resumes mid-page.
  await page.evaluate(() => {
    document.body.tabIndex = -1;
    document.body.focus();
  });

  const seen = new Set();
  let stops = 0;
  let hit = 0;

  for (let i = 0; i < MAX_STOPS; i++) {
    await page.keyboard.press('Tab');
    // The scroll the browser performs to bring the focused element into view
    // is animated here (html{scroll-behavior:smooth}), so geometry read
    // immediately after Tab is geometry mid-flight. Settle before measuring —
    // this is the same trap that produced a whole false finding set in
    // sweep-occlusion.
    await page.waitForTimeout(260);

    const info = await page.evaluate(measureFocused);
    if (!info) break;
    if (seen.has(info.key)) break; // wrapped round to the start
    seen.add(info.key);
    if (info.w < 1 || info.h < 1) continue; // skip-link style, zero box
    if (info.offscreen) continue; // not scrolled to ≠ obscured
    if (info.counted < 5) continue; // mostly past the viewport edge; nothing to judge
    stops++;

    const entirely = info.blocked === info.counted;
    if (entirely && info.layered) {
      findings.push({ route, ...info });
      hit++;
    } else if (entirely && !info.layered) {
      inFlow.push({ route, ...info });
    } else if (info.blocked > 0 && info.layered) {
      partial.push({ route, ...info });
    }
  }

  stopsTotal += stops;
  process.stdout.write(`${hit ? '✗' : '.'} ${route} (${stops} tab stops)\n`);
}

await browser.close();

console.log(
  `\nsweep-focus-obscured @${WIDTH}px — ${ROUTES.length} routes, ${stopsTotal} tab stops${PROBE ? ' [PROBE]' : ''}`
);
console.log('  WCAG 2.2 AA 2.4.11: gates only when a focused control is ENTIRELY behind a fixed/sticky layer');

if (inFlow.length) {
  console.log(`\n  ${inFlow.length} entirely covered by IN-FLOW content, not a viewport layer (not 2.4.11, not gating):`);
  for (const n of inFlow.slice(0, 10)) console.log(`    ${n.route}  <${n.tag}> "${n.label}" by ${n.by}`);
}

if (partial.length) {
  console.log(`\n  ${partial.length} PARTIALLY behind a viewport layer — 2.4.12 (AAA) territory, not gating:`);
  for (const n of partial.slice(0, 12)) {
    console.log(`    ${n.route}  <${n.tag}> "${n.label}"  ${n.blocked}/${n.counted} pts, top ${n.top} bottom ${n.bottom}, by ${n.by}`);
  }
}

if (!findings.length) {
  console.log('\n  clean — no tab stop lands entirely behind a fixed or sticky layer');
  process.exit(0);
}

console.log(`\n  ✗ ${findings.length} finding(s) — focus lands where it cannot be seen:`);
for (const f of findings) {
  console.log(
    `    ${f.route}  <${f.tag}> "${f.label || '(no name)'}"  ${f.blocked}/${f.counted} pts, top ${f.top} bottom ${f.bottom}`
  );
  console.log(`        covered by ${f.by}${f.layerClass ? `  (layer: .${f.layerClass})` : ''}`);
}
process.exit(1);
