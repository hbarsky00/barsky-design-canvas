/**
 * Sweep for defect classes NO existing instrument in this repo covers.
 * Deliberately NOT the a11y sweep's classes (touch targets, headings, names,
 * alt presence, reflow@320) — those are measured and clean.
 *
 *   node scripts/_srv.mjs &
 *   node <this> 768
 *
 * Six classes, each with a stated reason it matters and a stated exemption set:
 *
 * 1. DUPLICATE ID. Two elements sharing an id breaks label[for], every
 *    aria-labelledby/describedby reference, and in-page #anchor links — the
 *    browser resolves the FIRST match only. Not covered anywhere.
 * 2. IMG WITHOUT INTRINSIC SIZE. No width+height attributes AND no CSS
 *    aspect-ratio AND not absolutely positioned => the box has no reserved
 *    height before decode => layout shift. Exempt: display:none, position
 *    absolute/fixed (out of flow), and any img whose computed aspect-ratio is
 *    not 'auto' (Tailwind aspect-* or an inline style already reserves it).
 * 3. POSITIVE TABINDEX. Any tabindex > 0 jumps that element ahead of the whole
 *    document order. There is no legitimate use on this site.
 * 4. HORIZONTAL OVERFLOW. documentElement.scrollWidth > innerWidth + 1. The
 *    a11y sweep measures 320 and 375; 768 (tablet) has never been measured.
 * 5. target=_blank WITHOUT rel=noopener/noreferrer. Reverse-tabnabbing; also
 *    flagged because every such link on this site is external and the user is
 *    given no warning that focus leaves the site.
 * 6. ALT == FIGCAPTION. A screen reader then hears the same sentence twice,
 *    once as the image and once as its caption. Exempt: alt="" (decorative,
 *    correct when a caption carries the meaning).
 *
 * PROVING IT CAN FAIL: run with PROBE=1 to inject one synthetic violation of
 * each class after hydration. A gate that cannot fail is a no-op and this repo
 * has shipped two of those.
 */
import { chromium } from 'playwright';
import { readFileSync, existsSync } from 'fs';

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const BASE = process.env.SWEEP_BASE || 'http://127.0.0.1:4197';
const WIDTH = Number(process.argv[2] || 768);
const FILTER = process.argv[3] || '';
const PROBE = process.env.PROBE === '1';

if (!existsSync(CHROME)) { console.error('✗ no Chrome'); process.exit(1); }
if (!existsSync('dist/sitemap.xml')) { console.error('✗ run npm run build first'); process.exit(1); }

const routes = [...readFileSync('dist/sitemap.xml', 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((m) => m[1].replace(/^https:\/\/barskydesign\.pro/, '') || '/')
  .filter((r) => r.includes(FILTER));

const probeFn = () => {
  const f = [];
  const cs = (el) => getComputedStyle(el);

  // 1. duplicate ids
  const seen = new Map();
  for (const el of document.querySelectorAll('[id]')) {
    const id = el.id;
    if (!id) continue;
    if (seen.has(id)) f.push({ k: 'dup-id', d: `id="${id}" on <${seen.get(id)}> and <${el.tagName.toLowerCase()}>` });
    else seen.set(id, el.tagName.toLowerCase());
  }

  // 2. img without intrinsic size
  for (const img of document.querySelectorAll('img')) {
    const s = cs(img);
    if (s.display === 'none') continue;
    if (s.position === 'absolute' || s.position === 'fixed') continue;
    if (s.aspectRatio && s.aspectRatio !== 'auto') continue;
    const hasAttrs = img.hasAttribute('width') && img.hasAttribute('height');
    if (hasAttrs) continue;
    const r = img.getBoundingClientRect();
    f.push({ k: 'img-no-size', d: `${img.getAttribute('src') || '?'} (${Math.round(r.width)}x${Math.round(r.height)}) ar=${s.aspectRatio}` });
  }

  // 3. positive tabindex
  for (const el of document.querySelectorAll('[tabindex]')) {
    const t = Number(el.getAttribute('tabindex'));
    if (t > 0) f.push({ k: 'positive-tabindex', d: `<${el.tagName.toLowerCase()}> tabindex=${t}` });
  }

  // 4. HORIZONTAL OVERFLOW — measured by element geometry, not scrollWidth.
  //    html{overflow-x:hidden} and body{overflow-x:hidden} CLAMP
  //    documentElement.scrollWidth, so scrollWidth>innerWidth can never fire on
  //    this site. (That is what sweep-a11y.mjs:169 does, which is why its
  //    "0 overflow at 320px" result proved nothing.) Clipping is paint-time;
  //    getBoundingClientRect still reports true layout geometry, so the right
  //    edge of an in-flow box is the measurement that survives the clip.
  //    Reported, not judged: a decorative bleed is authored, a clipped control
  //    is a defect, and only a human reading the element can tell them apart.
  {
    const vw = window.innerWidth;
    const inScroller = (el) => {
      for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
        const ox = cs(p).overflowX;
        if (ox === 'auto' || ox === 'scroll') return true;   // authored scroller
      }
      return false;
    };
    const worst = new Map();
    for (const el of document.querySelectorAll('body *')) {
      const s2 = cs(el);
      if (s2.display === 'none' || s2.visibility === 'hidden') continue;
      if (s2.position === 'fixed') continue;
      const r = el.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) continue;
      const over = Math.round(r.right - vw);
      if (over <= 1) continue;
      if (inScroller(el)) continue;
      // report the outermost offender only: skip if an ancestor already overflows
      let covered = false;
      for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
        const pr = p.getBoundingClientRect();
        if (pr.right - vw > 1) { covered = true; break; }
      }
      if (covered) continue;
      const key = `<${el.tagName.toLowerCase()}${typeof el.className === 'string' && el.className ? '.' + el.className.split(/\s+/).slice(0, 3).join('.') : ''}>`;
      const prev = worst.get(key) || 0;
      if (over > prev) worst.set(key, over);
    }
    for (const [key, over] of worst) f.push({ k: 'overflow-x', d: `${key} +${over}px past ${vw}` });
  }

  // 5. target=_blank without rel
  for (const a of document.querySelectorAll('a[target="_blank"]')) {
    const rel = (a.getAttribute('rel') || '').toLowerCase();
    if (!rel.includes('noopener') && !rel.includes('noreferrer')) {
      f.push({ k: 'blank-no-rel', d: `${a.getAttribute('href')} rel="${rel}"` });
    }
  }

  // 6. alt duplicating figcaption
  for (const fig of document.querySelectorAll('figure')) {
    const img = fig.querySelector('img');
    const cap = fig.querySelector('figcaption');
    if (!img || !cap) continue;
    const alt = (img.getAttribute('alt') || '').trim();
    if (!alt) continue;
    const capText = cap.textContent.trim();
    if (alt && capText && alt.toLowerCase() === capText.toLowerCase()) {
      f.push({ k: 'alt-eq-caption', d: `"${alt.slice(0, 70)}"` });
    }
  }

  return f;
};

const injectProbes = () => {
  const d = document.createElement('div');
  d.innerHTML = `
    <span id="__probe_dup"></span><span id="__probe_dup"></span>
    <img src="/favicon.ico" alt="probe" style="width:120px">
    <button tabindex="5">probe</button>
    <a href="https://example.com" target="_blank">probe</a>
    <figure><img src="/favicon.ico" alt="Probe caption text"><figcaption>Probe caption text</figcaption></figure>
    <div style="width:3000px;height:4px"></div>`;
  document.body.appendChild(d);
};

const browser = await chromium.launch({ executablePath: CHROME });
const page = await browser.newPage({ viewport: { width: WIDTH, height: 900 } });
const all = [];
for (const r of routes) {
  await page.goto(BASE + r, { waitUntil: 'networkidle' });
  // reveals: scroll through so lazy images attach and animated blocks settle
  await page.evaluate(async () => {
    const step = window.innerHeight;
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((res) => setTimeout(res, 120));
    }
    window.scrollTo(0, 0);
    await new Promise((res) => setTimeout(res, 150));
  });
  if (process.env.UNCLIP === '1') {
    // html{overflow-x:hidden} + body{overflow-x:hidden} CLAMP scrollWidth, so any
    // check of scrollWidth>innerWidth against this site is a no-op. Lift the clip
    // to measure what actually overflows.
    await page.evaluate(() => {
      document.documentElement.style.setProperty('overflow-x', 'visible', 'important');
      document.body.style.setProperty('overflow-x', 'visible', 'important');
    });
    await page.waitForTimeout(150);
  }
  if (PROBE) await page.evaluate(injectProbes);
  const found = await page.evaluate(probeFn);
  for (const x of found) all.push({ route: r, ...x });
  process.stderr.write(found.length ? `! ${r} (${found.length})\n` : `. ${r}\n`);
}
await browser.close();

const byKind = {};
for (const x of all) (byKind[x.k] ||= []).push(x);
console.log(`\nsweep-dom @${WIDTH}px — ${routes.length} routes${PROBE ? ' [PROBE MODE]' : ''}`);
for (const k of Object.keys(byKind).sort()) {
  console.log(`\n### ${k} — ${byKind[k].length}`);
  const uniq = new Map();
  for (const x of byKind[k]) {
    if (!uniq.has(x.d)) uniq.set(x.d, []);
    uniq.get(x.d).push(x.route);
  }
  for (const [d, rs] of uniq) console.log(`  ${d}\n     ${rs.length} route(s): ${rs.slice(0, 4).join(', ')}${rs.length > 4 ? ` +${rs.length - 4}` : ''}`);
}
if (!all.length) console.log('  clean — 0 findings in all six classes');
process.exit(all.length ? 1 : 0);
