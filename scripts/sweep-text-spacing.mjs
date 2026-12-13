/**
 * WCAG 2.2 AA — 1.4.12 Text Spacing. Never measured on this site before 2026-12-12.
 *
 * The criterion: no loss of content or function when the user forces
 *   line-height    >= 1.5  x font-size
 *   paragraph gap  >= 2.0  x font-size
 *   letter-spacing >= 0.12 x font-size
 *   word-spacing   >= 0.16 x font-size
 *
 *   node scripts/_srv.mjs &        # serves dist/ on :4197
 *   node scripts/sweep-text-spacing.mjs 375
 *   node scripts/sweep-text-spacing.mjs 1440 blog
 *   PROBE=1 node scripts/sweep-text-spacing.mjs 375 contact
 *
 * WHY THIS IS A DIFFERENTIAL AND NOT AN ABSOLUTE MEASUREMENT
 *
 * An absolute "is this text clipped" sweep over this site returns dozens of
 * findings that are not defects: every blog card excerpt is a deliberate
 * `line-clamp`, and every `truncate` is an author decision. Encoding those as
 * exemptions is a list that rots. So each element is measured TWICE — once at
 * the site's own spacing and once with the 1.4.12 overrides — and only an
 * element that was NOT clipped before and IS clipped after is reported.
 * A card that clamped at 3 lines before and clamps at 3 lines after has lost
 * nothing the author had not already decided to hide.
 *
 * WHAT COUNTS AS A FINDING
 *
 *  1. NEWLY CLIPPED. scrollHeight > clientHeight + 2 (or scrollWidth >
 *     clientWidth + 2) under a computed overflow of hidden/clip, where the same
 *     element had room before. This is content loss: the sentence is there and
 *     the reader cannot see it.
 *  2. NEW HORIZONTAL OVERFLOW of the document. Measured per element geometry
 *     (right edge beyond the viewport), NOT documentElement.scrollWidth —
 *     html/body carry overflow-x:hidden here, which clamps scrollWidth and made
 *     an earlier gate in this repo a no-op. See sweep-a11y.mjs.
 *
 * Line-clamp elements are not exempted; they are measured by line COUNT instead
 * of pixels, because their box height is fixed by the clamp and pixel clipping
 * says nothing. A clamp that showed 3 lines of a 4-line excerpt before and 3 of
 * a 6-line one after has hidden more text, but it has not newly broken: the
 * author chose to truncate. Reported as INFO, never as a finding.
 *
 * PROVING IT CAN FAIL: PROBE=1 injects, after the before-pass, one element that
 * fits at the site's spacing and cannot fit at 1.4.12 spacing. A gate that
 * cannot fail is a no-op, and this repo has shipped two of those.
 */
import { chromium } from 'playwright';
import { readFileSync } from 'fs';

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const BASE = process.env.SWEEP_BASE || 'http://127.0.0.1:4197';
const WIDTH = Number(process.argv[2] || 375);
const FILTER = process.argv[3] || '';
const PROBE = process.env.PROBE === '1';

const routes = readFileSync('dist/sitemap.xml', 'utf8')
  .match(/<loc>([^<]+)<\/loc>/g)
  .map(m => m.replace(/<\/?loc>/g, '').replace(/^https?:\/\/[^/]+/, '') || '/')
  .filter(r => !FILTER || r.includes(FILTER));

// Collect, for every text-bearing element, the numbers both passes need.
const COLLECT = () => {
  const out = [];
  const all = document.querySelectorAll('body *');
  for (let i = 0; i < all.length; i++) {
    const el = all[i];
    const text = (el.textContent || '').trim();
    if (!text) continue;
    // Only elements that own text directly — a wrapper's scrollHeight is its
    // children's and would double-report every finding up the tree.
    let own = '';
    for (const n of el.childNodes) if (n.nodeType === 3) own += n.nodeValue;
    if (!own.trim()) continue;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') continue;
    const r = el.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) continue;
    const clamp = cs.webkitLineClamp && cs.webkitLineClamp !== 'none';
    const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.2;
    out.push({
      key: i + '|' + el.tagName + '|' + own.trim().slice(0, 40),
      tag: el.tagName.toLowerCase(),
      cls: (el.className && el.className.baseVal !== undefined
              ? el.className.baseVal : el.className || '').toString().slice(0, 90),
      snippet: own.trim().replace(/\s+/g, ' ').slice(0, 70),
      overflowY: cs.overflowY, overflowX: cs.overflowX,
      clipsY: cs.overflowY === 'hidden' || cs.overflowY === 'clip',
      clipsX: cs.overflowX === 'hidden' || cs.overflowX === 'clip',
      sh: el.scrollHeight, ch: el.clientHeight,
      sw: el.scrollWidth,  cw: el.clientWidth,
      right: Math.round(r.right), left: Math.round(r.left),
      clamp: clamp ? Number(cs.webkitLineClamp) : 0,
      lines: lh ? Math.round(el.scrollHeight / lh) : 0,
    });
  }
  return out;
};

const SPACING_CSS = `
*, *::before, *::after {
  line-height: 1.5 !important;
  letter-spacing: 0.12em !important;
  word-spacing: 0.16em !important;
}
p, li, blockquote, figcaption, dd { margin-bottom: 2em !important; }
`;

const browser = await chromium.launch({ executablePath: CHROME });
const ctx = await browser.newContext({ viewport: { width: WIDTH, height: 900 } });
const page = await ctx.newPage();

let findings = 0, infos = 0, measured = 0;
const rows = [];

for (const route of routes) {
  await page.goto(BASE + route, { waitUntil: 'networkidle' });
  // Scroll the page so reveal animations have run; otherwise half the
  // document is still opacity:0 and measures as "no text".
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y); await new Promise(r => setTimeout(r, 40));
    }
    window.scrollTo(0, 0); await new Promise(r => setTimeout(r, 250));
  });

  const before = await page.evaluate(COLLECT);

  if (PROBE && route === routes[0]) {
    await page.evaluate(() => {
      const d = document.createElement('div');
      d.id = '__probe_ts__';
      d.style.cssText = 'width:140px;font-size:16px;line-height:1.1;' +
        'letter-spacing:0;word-spacing:0;position:relative;z-index:0';
      d.textContent = 'Three short lines of probe text here';
      document.body.appendChild(d);
      // SELF-CALIBRATING, and it has to be. The first version of this probe
      // picked a height by hand and NEVER FIRED: on an overflow:hidden box
      // whose content fits, Chrome reports scrollHeight as the client box, so a
      // hand-sized box reads identically before and after and the differential
      // sees nothing. Measure the natural height at the site's own spacing, pin
      // the box to exactly that, and line-height 1.5 is then guaranteed to
      // overflow it. Measured on /contact: 36/35 before, 72/35 after.
      d.style.height = d.offsetHeight + 'px';
      d.style.overflow = 'hidden';
      window.__readProbe = () => {
        const el = document.getElementById('__probe_ts__');
        if (!el) return [];
        const cs = getComputedStyle(el);
        return [{ key: 'PROBE|DIV|probe', tag: 'div', cls: '__probe_ts__',
          snippet: 'synthetic probe — proves this gate can fail',
          overflowY: cs.overflowY, overflowX: cs.overflowX,
          clipsY: true, clipsX: false,
          sh: el.scrollHeight, ch: el.clientHeight,
          sw: el.scrollWidth, cw: el.clientWidth,
          right: Math.round(el.getBoundingClientRect().right), left: 0,
          clamp: 0, lines: 0 }];
      };
    });
    // The probe must appear in `before` as UNCLIPPED for the differential to
    // see it change, so the before pass is re-read with it present.
    before.push(...(await page.evaluate(() => window.__readProbe())));
  }

  await page.addStyleTag({ content: SPACING_CSS });
  await page.waitForTimeout(200);

  const after = await page.evaluate(COLLECT);
  if (PROBE && route === routes[0]) {
    after.push(...(await page.evaluate(() => window.__readProbe())));
  }

  const beforeBy = new Map(before.map(b => [b.key, b]));
  const hits = [];
  for (const a of after) {
    const b = beforeBy.get(a.key);
    if (!b) continue;
    measured++;

    if (a.clamp) {
      if (a.lines > b.lines) { infos++; }
      continue;                       // clamp: author's decision, never a finding
    }

    const clippedYBefore = b.clipsY && b.sh > b.ch + 2;
    const clippedYAfter  = a.clipsY && a.sh > a.ch + 2;
    if (clippedYAfter && !clippedYBefore) {
      hits.push(`NEWLY CLIPPED (v) ${a.tag}.${a.cls}  ${b.sh}/${b.ch} -> ${a.sh}/${a.ch}  "${a.snippet}"`);
      continue;
    }
    const clippedXBefore = b.clipsX && b.sw > b.cw + 2;
    const clippedXAfter  = a.clipsX && a.sw > a.cw + 2;
    if (clippedXAfter && !clippedXBefore) {
      hits.push(`NEWLY CLIPPED (h) ${a.tag}.${a.cls}  ${b.sw}/${b.cw} -> ${a.sw}/${a.cw}  "${a.snippet}"`);
      continue;
    }
    if (a.right > WIDTH + 1 && b.right <= WIDTH + 1) {
      hits.push(`NEW OVERFLOW      ${a.tag}.${a.cls}  right ${b.right} -> ${a.right} (vw ${WIDTH})  "${a.snippet}"`);
    }
  }

  if (hits.length) {
    findings += hits.length;
    rows.push(`\n${route}`);
    hits.forEach(h => rows.push('   ' + h));
  } else {
    rows.push(`. ${route}`);
  }
}

await browser.close();
console.log(rows.join('\n'));
console.log(`\nsweep-text-spacing @${WIDTH}px — ${routes.length} routes, ${measured} text elements measured twice`);
console.log(`  WCAG 1.4.12: line-height 1.5, letter-spacing .12em, word-spacing .16em, paragraph gap 2em`);
console.log(infos ? `  ${infos} line-clamp elements hid more text (INFO, not a finding)` : '  no line-clamp changes');
console.log(findings ? `  ${findings} FINDING(S)` : '  clean — nothing newly clipped, nothing newly overflowing');
process.exit(findings ? 1 : 0);
