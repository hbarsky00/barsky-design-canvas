/**
 * Route sweep: touch targets, reflow, heading order, accessible names, alt text.
 *
 * NOTE on reflow (fixed 2026-12-11): the reflow check reads element geometry,
 * not documentElement.scrollWidth. html/body both carry overflow-x:hidden, which
 * clamps scrollWidth, so the old scrollWidth comparison was a no-op and its
 * "0 overflow" results proved nothing. See the block itself for the exemptions.
 *
 * Run it AFTER the last edit of a run, never before. The sweep is evidence
 * about the build it ran against, and on 2026-12-09 a run reported "81 sweeps,
 * zero defects" from a sweep taken before its own change — which shipped an
 * 84x18px link to 48 live posts. See docs/auto-improve-loop.md, 2026-12-10.
 *
 *   node scripts/_srv.mjs &                  # serves dist/ on :4197
 *   node scripts/sweep-a11y.mjs              # 375px, 44px floor, every route
 *   node scripts/sweep-a11y.mjs 768          # 768px, 44px floor  (npm run check:sweep:768)
 *   node scripts/sweep-a11y.mjs 1440         # 1440px, 24px floor (npm run check:sweep:1440)
 *   node scripts/sweep-a11y.mjs 375 blog     # only routes containing "blog"
 *
 * ALL THREE VIEWPORTS ARE THE SET, and 768 is the one that kept being skipped.
 * Until 2026-12-17 it had only ever covered 13 of 68 routes (auto-improve-loop.md,
 * "81 route/viewport sweeps … 13 routes at 768"), while 375 and 1440 were swept
 * whole. 768 is a TOUCH width, so exemption 6 puts it on the 44px floor, not the
 * 24px one — the same standard that caught the 40px menu links at 375. A gap at
 * the only unswept touch width is exactly where a defect survives. First full
 * pass: 69 routes, 0 findings. The npm aliases exist so the set is visible in
 * package.json rather than remembered, because a gate not in package.json is a
 * gate that does not run.
 *
 * Exit 1 on any finding, so it can gate. It prints the floor it is enforcing
 * in its first line (see exemption 6), so a result is never read against the
 * wrong standard. Takes ~15 min for 68 routes — the reveal dwell in exemption
 * 5 is the cost, and it is why this is NOT wired into prebuild/postbuild.
 *
 * ---------------------------------------------------------------------------
 * THE SIX EXEMPTIONS, and why each one is here
 *
 * Every one of these was measured as a "defect" on 2026-12-10 by a sweep
 * without them, on a build that had none. They are encoded so no later run
 * re-derives them, and so a real finding is not buried under two dozen that
 * are the instrument's.
 *
 * 1. aria-hidden / tabindex="-1" subtrees. The homepage blog cover link
 *    (BlogPreview.tsx:108) is a deliberately redundant link to the same post
 *    as the "Read More" beside it, so it carries aria-hidden="true"
 *    tabIndex={-1} and has no accessible name on purpose. Counting it as a
 *    nameless link is counting the fix as the bug.
 *
 * 2. .sr-only. The skip link measures 1x1 until it takes focus. That is what
 *    visually-hidden means.
 *
 * 3. Inline links in a sentence. WCAG 2.5.8 exempts a target whose size is
 *    "constrained by the line-height of non-target text" — the Unsplash photo
 *    credits ("Photo by X on Unsplash", 50x15 in a text-xs span), the
 *    InternalLinkEnhancer links inside <p>, the links inside <figcaption>, and
 *    the ones the same linker puts inside an <h2> ("The Demo", 113x32, where
 *    the 32px is two wrapped lines of heading, not a control). The old
 *    predicate exempted only <p> and <li>, so the span, figcaption and heading
 *    cases read as 27 findings across 14 posts of settled content.
 *
 * 4. Pseudo-element hit areas. A rect is not a hit area, and two live patterns
 *    on this site prove it:
 *      - the blog card title link is 245x25 and carries
 *        `after:absolute after:inset-0`, so it is clickable across the whole
 *        card (the same false finding was recorded on 2026-12-07);
 *      - the case-study floating nav chip is 81x34 and carries
 *        `before:absolute before:h-11 before:top-1/2 before:-translate-y-1/2`,
 *        a deliberate 44px band added on 2026-12-07.
 *    Both are measured through getComputedStyle(el, '::before' | '::after'):
 *    an absolutely-positioned pseudo-element contributes either its own
 *    computed height or, when it is inset to 0, the height of the positioned
 *    ancestor it stretches to. elementFromPoint was tried first and is wrong
 *    for this — it only answers for coordinates inside the viewport, so every
 *    card below the fold read as having no overlay at all.
 *
 * 5. Scroll reveals at opacity 0. Half the homepage starts at opacity 0 and
 *    animates in over ~800ms when it enters the viewport. Measured at load, a
 *    section reads as invisible and its <h2> drops out of the heading
 *    sequence — which is how "h1 -> h3 on /" was reported for a page whose
 *    real order is h1 -> h2 -> h3. The sweep reveals the page first (scroll
 *    through, dwell, return) and treats opacity only as a hit-testing input.
 *
 * 6. The 44px floor is a TOUCH-target standard, so it applies at touch widths.
 *    The footer's mailto: and tel: links carry `min-h-11 lg:min-h-6` — 44px up
 *    to `lg`, deliberately 24px above it, which is an authored responsive
 *    decision and not an oversight. A flat 44px floor reported them as 136
 *    findings at 1440px (two links x 68 routes) while the same sweep at 375px
 *    and 768px measured them at exactly 44. Above `lg` (1024px) the floor is
 *    therefore WCAG 2.5.8's 24px, which still catches anything genuinely
 *    small; below it, 44.
 *
 * Width is only checked below 24px either way, because a short label on a tall
 * control is not a miss.
 */
import { chromium } from 'playwright';
import { readFileSync, existsSync } from 'fs';

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const BASE = process.env.SWEEP_BASE || 'http://127.0.0.1:4197';
const WIDTH = Number(process.argv[2] || 375);
const FILTER = process.argv[3] || '';
// exemption 6: a touch standard at touch widths, WCAG 2.5.8's floor above `lg`
const LG = 1024;
const MIN_TARGET = WIDTH >= LG ? 24 : 44;

if (!existsSync(CHROME)) {
  console.error(`✗ sweep: no Chrome at ${CHROME}. The bundled Chromium is not installed in this repo.`);
  process.exit(1);
}
if (!existsSync('dist/sitemap.xml')) {
  console.error('✗ sweep: dist/sitemap.xml missing — run npm run build first.');
  process.exit(1);
}

// A sitemap lists pages worth indexing, so the 404 page is correctly absent
// from it -- which left the one page a lost visitor is guaranteed to reach as
// the one page no sweep ever measured. It shipped the site's only
// heading-level skip (h1 -> footer h3, with no h2 in main) and nothing here
// could see it. Appended explicitly; EXPECT_404 stops its status reading as a
// finding, and the path is deliberately one no real route will ever match.
// Verified 2026-12-15 that `scripts/_srv.mjs` answers an unmatched path with
// 404 and the real NotFound shell, the same as production -- so this measures
// the page a visitor gets, not an SPA fallback standing in for it.
const NOT_FOUND_PROBE = '/__sweep-404-probe';
const EXPECT_404 = new Set([NOT_FOUND_PROBE]);

const routes = [...readFileSync('dist/sitemap.xml', 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((m) => m[1].replace(/^https:\/\/barskydesign\.pro/, '') || '/')
  .concat(NOT_FOUND_PROBE)
  .filter((r) => r.includes(FILTER));

const probe = (MIN_TARGET) => {
  const findings = [];
  const cs = (el) => getComputedStyle(el);

  // exemption 1 + 2
  const outOfTabOrder = (el) =>
    !!el.closest('[aria-hidden="true"]') ||
    el.getAttribute('tabindex') === '-1' ||
    /\bsr-only\b/.test(String(el.className)) ||
    !!el.closest('.sr-only');

  // exemption 5: opacity is a hit-testing input, not a visibility test
  const laidOut = (el) => {
    const s = cs(el);
    if (s.display === 'none' || s.visibility === 'hidden') return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };

  // exemption 3
  const inlineInSentence = (el) => {
    if (el.tagName !== 'A') return false;
    if (!cs(el).display.startsWith('inline')) return false;
    return !!el.closest('p, li, span, figcaption, blockquote, td, dd, h1, h2, h3, h4, h5, h6');
  };

  // exemption 4: the tallest hit area this control actually has, in px.
  // Asks the document for the pseudo-elements; never reads the class list.
  const hitHeight = (el) => {
    let h = el.getBoundingClientRect().height;
    for (const pseudo of ['::before', '::after']) {
      const ps = getComputedStyle(el, pseudo);
      if (ps.content === 'none' || ps.position !== 'absolute') continue;
      const own = parseFloat(ps.height);
      if (Number.isFinite(own)) h = Math.max(h, own);
      // inset to 0 on every side: it stretches to the positioned ancestor
      if ([ps.top, ps.bottom].every((v) => parseFloat(v) === 0)) {
        let anc = el.parentElement;
        while (anc && getComputedStyle(anc).position === 'static') anc = anc.parentElement;
        if (anc) h = Math.max(h, anc.getBoundingClientRect().height);
      }
    }
    return h;
  };

  const label = (el) =>
    (el.getAttribute('aria-label') || el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 44);
  const add = (kind, detail) => findings.push({ kind, detail });

  // --- touch targets ---
  document
    .querySelectorAll('a[href], button:not([disabled]), [role="button"], input:not([type="hidden"]), select, textarea')
    .forEach((el) => {
      if (!laidOut(el) || outOfTabOrder(el) || inlineInSentence(el)) return;
      const r = el.getBoundingClientRect();
      const h = hitHeight(el);
      // 0.5px of slack: a 43.8px control is a rounding artefact, not a miss
      if (h < MIN_TARGET - 0.5 || r.width < 24)
        add(
          'touch',
          `${el.tagName.toLowerCase()} "${label(el)}" ${Math.round(r.width)}x${Math.round(r.height)}` +
            (h > r.height ? ` (hit area ${Math.round(h)}px)` : ''),
        );
    });

  // --- WCAG 1.4.10 reflow ---
  // Measured by element geometry, NOT by documentElement.scrollWidth.
  //
  // This check used to read `documentElement.scrollWidth > innerWidth`, and on
  // THIS site that condition can never be true: src/index.css sets
  // `html { overflow-x: hidden }` AND `body { overflow-x: hidden }`, which clamp
  // scrollWidth to the viewport. The gate reported "68 routes, 0 overflow at
  // 320px" on 2026-12-10 and could not have reported anything else. Third no-op
  // gate found in this repo, after `tsc --noEmit` and check-image-captions.
  //
  // Clipping is paint-time, not layout-time: getBoundingClientRect still returns
  // true geometry through an overflow:hidden ancestor, so the right edge of an
  // in-flow box is the measurement that survives the clip.
  //
  // Two exemptions, both authored rather than accidental:
  //   - position:fixed, which is positioned against the viewport by design;
  //   - anything inside an ancestor whose computed overflow-x is auto|scroll,
  //     i.e. a deliberate horizontal scroller (index.css:532 is one).
  // Only the OUTERMOST offender is reported, so one wide container does not
  // produce a finding for each of its descendants.
  {
    const inAuthoredScroller = (el) => {
      for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
        const ox = getComputedStyle(p).overflowX;
        if (ox === 'auto' || ox === 'scroll') return true;
      }
      return false;
    };
    const overflowing = (el) => el.getBoundingClientRect().right - innerWidth > 1;
    const worst = new Map();
    document.querySelectorAll('body *').forEach((el) => {
      if (!laidOut(el)) return;
      if (getComputedStyle(el).position === 'fixed') return;
      if (!overflowing(el)) return;
      if (inAuthoredScroller(el)) return;
      for (let p = el.parentElement; p && p !== document.body; p = p.parentElement)
        if (overflowing(p)) return; // an ancestor already carries this finding
      const key = `${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]}`;
      const over = Math.round(el.getBoundingClientRect().right - innerWidth);
      if (over > (worst.get(key) || 0)) worst.set(key, over);
    });
    for (const [key, over] of worst) add('reflow', `${key} overflows by ${over}px past ${innerWidth}`);
  }

  // --- heading order ---
  // Document order, not `main`-scoped. Scoping to main was the reason the 404
  // page's h1 -> h3 went unseen even once the route was swept: its only h2-less
  // main held a single h1, and the next heading on the page was the footer's
  // h3, outside the selector. axe-core's own heading-order rule reads the whole
  // document, and so does a screen reader walking headings with `H`.
  // Measured before widening it: all 68 prerendered pages have zero
  // document-order skips and exactly one h1, so this adds no false positive to
  // any existing route -- it only reaches the one page that was never covered.
  const hs = [...document.querySelectorAll('h1, h2, h3, h4, h5, h6')].filter(laidOut);
  let prev = 0;
  hs.forEach((h) => {
    const lv = Number(h.tagName[1]);
    if (prev && lv > prev + 1) add('heading-skip', `h${prev} -> h${lv} "${label(h)}"`);
    prev = lv;
  });
  const h1s = [...document.querySelectorAll('h1')].filter(laidOut).length;
  if (h1s !== 1) add('h1-count', String(h1s));

  // --- accessible names ---
  document.querySelectorAll('a[href], button:not([disabled])').forEach((el) => {
    if (!laidOut(el) || outOfTabOrder(el)) return;
    const named =
      (el.getAttribute('aria-label') || el.textContent || el.getAttribute('title') || '').trim() ||
      el.querySelector('img[alt]:not([alt=""])') ||
      el.querySelector('svg title');
    if (!named) add('no-name', `${el.tagName.toLowerCase()} ${(el.getAttribute('href') || '').slice(0, 44)}`);
  });

  // --- alt text ---
  document.querySelectorAll('img:not([alt])').forEach((el) => {
    if (laidOut(el)) add('img-no-alt', String(el.currentSrc || el.src).slice(-52));
  });

  return findings;
};

const browser = await chromium.launch({ executablePath: CHROME });
const page = await browser.newPage({ viewport: { width: WIDTH, height: 900 } });
const all = [];

for (const route of routes) {
  const url = BASE + (route === '/' ? '/' : route.replace(/\/?$/, '/'));
  const resp = await page.goto(url, { waitUntil: 'load' });
  const want = EXPECT_404.has(route) ? 404 : 200;
  if (!resp || resp.status() !== want) {
    all.push({ route, kind: 'status', detail: `${resp && resp.status()} (wanted ${want})` });
    continue;
  }
  // exemption 5: let every scroll reveal fire before measuring
  await page.evaluate(async () => {
    const step = Math.round(innerHeight * 0.75);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 450));
    }
    scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 600));
  });
  // REFLOW_PROBE=<px> injects one in-flow box that overflows the viewport by
  // that much, after hydration, so the reflow gate can be shown to fail. A gate
  // that cannot fail is a no-op, and the reflow gate was one until 2026-12-11.
  if (process.env.REFLOW_PROBE) {
    await page.evaluate((px) => {
      const d = document.createElement('div');
      d.style.cssText = `width:${window.innerWidth + Number(px)}px;height:8px;background:red`;
      d.className = '__reflow_probe';
      document.body.appendChild(d);
    }, process.env.REFLOW_PROBE);
  }
  (await page.evaluate(probe, MIN_TARGET)).forEach((f) => all.push({ route, ...f }));
}

/* --- the open mobile menu -------------------------------------------------
   Everything above measures a page AT REST, so an overlay that only exists
   once something is clicked is invisible to it -- the standing lesson that an
   at-rest scan cannot see a popover. It cost six findings: the mobile nav
   links shipped at 359x40, 4px under this very floor, while the toggle that
   opens them had been grown to 44x44 in 2026-11-26 for exactly that reason.

   Measured ONCE rather than per route, and deliberately so: `MobileMenu` is
   one component rendered from one `navLinks` array in `Header`, so all 68
   routes produce byte-identical panel markup. Opening it 68 times would cost
   68x the time for no finding the first one cannot produce. If the panel ever
   becomes route-dependent, this has to become per-route.

   Touch widths only: the panel is `lg:hidden`, so above `lg` there is nothing
   to open. */
if (WIDTH < LG) {
  const page2 = await browser.newPage({ viewport: { width: WIDTH, height: 812 } });
  // A route whose header shows from scrollY 0. NOT the homepage: there the
  // header is deliberately off-screen until past the hero and `inert` with it,
  // so the toggle is correctly unclickable and this would measure the fix.
  const OVERLAY_ROUTE = '/services/';
  const r2 = await page2.goto(BASE + OVERLAY_ROUTE, { waitUntil: 'load' });
  if (!r2 || r2.status() !== 200) {
    all.push({ route: OVERLAY_ROUTE, kind: 'status', detail: `overlay probe got ${r2 && r2.status()}` });
  } else {
    await page2.waitForTimeout(700);
    const toggle = page2.locator('button[aria-controls="mobile-navigation"]');
    if (!(await toggle.count())) {
      all.push({ route: OVERLAY_ROUTE, kind: 'no-name', detail: 'no mobile menu toggle found to open' });
    } else {
      await toggle.click();
      await page2.waitForTimeout(600);
      const found = await page2.evaluate((MIN) => {
        const out = [];
        const panel = document.getElementById('mobile-navigation');
        if (!panel) return [{ kind: 'no-name', detail: 'toggle opened nothing with id mobile-navigation' }];
        panel.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])').forEach((el) => {
          if (el.closest('[aria-hidden="true"]') || el.classList.contains('sr-only')) return;
          const b = el.getBoundingClientRect();
          if (!b.width && !b.height) return;
          const name = (el.getAttribute('aria-label') || el.textContent || '').trim();
          if (!name) out.push({ kind: 'no-name', detail: el.outerHTML.slice(0, 70) });
          // exemption 4 still applies inside the panel: a pseudo-element can be
          // the real hit area, so credit it before calling a height short.
          const pseudo = ['::before', '::after'].map((q) => {
            const s = getComputedStyle(el, q);
            if (!s || s.content === 'none') return 0;
            if (s.position === 'absolute' && s.top === '0px' && s.bottom === '0px') return b.height;
            return parseFloat(s.height) || 0;
          });
          const effective = Math.max(b.height, ...pseudo);
          if (effective < MIN) out.push({ kind: 'touch', detail: `${Math.round(b.width)}x${Math.round(b.height)} "${name.slice(0, 34)}" in open menu` });
        });
        return out;
      }, MIN_TARGET);
      found.forEach((f) => all.push({ route: `${OVERLAY_ROUTE} [menu open]`, ...f }));
    }
  }
  await page2.close();

  /* The lightbox, for the same reason and found the same way. `grep -rl
     'role="dialog"\|aria-modal' src/` returns exactly two components --
     `MobileMenu` and `ImageMaximizer` -- so with this second pass the site's
     whole overlay surface is measured rather than sampled. Its close button
     shipped at 36x36 on the control that closes a modal. */
  const LIGHTBOX_ROUTE = '/project/herbalink/';
  const page3 = await browser.newPage({ viewport: { width: WIDTH, height: 812 } });
  const r3 = await page3.goto(BASE + LIGHTBOX_ROUTE, { waitUntil: 'load' });
  if (!r3 || r3.status() !== 200) {
    all.push({ route: LIGHTBOX_ROUTE, kind: 'status', detail: `lightbox probe got ${r3 && r3.status()}` });
  } else {
    // the figures are below the fold and behind scroll reveals
    await page3.evaluate(async () => {
      const step = Math.round(innerHeight * 0.75);
      for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
        scrollTo(0, y); await new Promise((r) => setTimeout(r, 200));
      }
      scrollTo(0, 0); await new Promise((r) => setTimeout(r, 400));
    });
    const fig = page3.locator('figure [role="button"], figure button').first();
    if (!(await fig.count())) {
      all.push({ route: LIGHTBOX_ROUTE, kind: 'no-name', detail: 'no figure opener found to open the lightbox' });
    } else {
      await fig.scrollIntoViewIfNeeded();
      await fig.click();
      await page3.waitForTimeout(700);
      const found3 = await page3.evaluate((MIN) => {
        const out = [];
        const dlg = document.querySelector('[role="dialog"],[aria-modal="true"]');
        if (!dlg) return [{ kind: 'no-name', detail: 'figure click opened no dialog' }];
        if (!(dlg.getAttribute('aria-label') || dlg.getAttribute('aria-labelledby'))) {
          out.push({ kind: 'no-name', detail: 'lightbox dialog has no accessible name' });
        }
        dlg.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])').forEach((el) => {
          if (el.closest('[aria-hidden="true"]') || el.classList.contains('sr-only')) return;
          const b = el.getBoundingClientRect();
          if (!b.width && !b.height) return;
          const name = (el.getAttribute('aria-label') || el.textContent || '').trim();
          if (!name) out.push({ kind: 'no-name', detail: el.outerHTML.slice(0, 70) });
          const pseudo = ['::before', '::after'].map((q) => {
            const s = getComputedStyle(el, q);
            if (!s || s.content === 'none') return 0;
            if (s.position === 'absolute' && s.top === '0px' && s.bottom === '0px') return b.height;
            return parseFloat(s.height) || 0;
          });
          if (Math.max(b.height, ...pseudo) < MIN || Math.max(b.width, ...pseudo) < MIN) {
            out.push({ kind: 'touch', detail: `${Math.round(b.width)}x${Math.round(b.height)} "${name.slice(0, 34)}" in open lightbox` });
          }
        });
        return out;
      }, MIN_TARGET);
      found3.forEach((f) => all.push({ route: `${LIGHTBOX_ROUTE} [lightbox open]`, ...f }));
    }
  }
  await page3.close();
}

await browser.close();

const byKind = {};
all.forEach((f) => (byKind[f.kind] ||= []).push(f));
const order = ['status', 'no-name', 'img-no-alt', 'reflow', 'h1-count', 'heading-skip', 'touch'];
const kinds = Object.keys(byKind).sort((a, b) => order.indexOf(a) - order.indexOf(b));

if (!all.length) {
  console.log(`♿ sweep @${WIDTH}px (${MIN_TARGET}px floor): ${routes.length} routes, 0 findings.`);
  process.exit(0);
}
console.log(`♿ sweep @${WIDTH}px (${MIN_TARGET}px floor): ${routes.length} routes, ${all.length} finding(s).`);
for (const k of kinds) {
  console.log(`\n  ${k} (${byKind[k].length})`);
  byKind[k].forEach((f) => console.log(`    ${f.route}  ${f.detail}`));
}
process.exit(1);
