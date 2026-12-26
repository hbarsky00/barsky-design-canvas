/**
 * WCAG 2.2 AA — 2.4.7 Focus Visible. Never measured on this site before 2026-12-19.
 *
 * Walks the real tab order with real Tab presses and, at every stop, asks one
 * question by looking rather than by reading CSS: do the pixels inside and
 * just around this control CHANGE when it holds focus?
 *
 *   node scripts/_srv.mjs &                       # serves dist/ on :4197
 *   node scripts/sweep-focus-visible.mjs          # 1440px, the journey set
 *   node scripts/sweep-focus-visible.mjs 375
 *   PROBE=1 node scripts/sweep-focus-visible.mjs 1440 /contact   # prove it fails
 *
 * Exit 1 on any finding, so it can gate.
 *
 * WHY PIXELS AND NOT COMPUTED STYLE
 *
 * The obvious check -- read `outline-width` under focus -- passes on a control
 * whose ring is drawn by a `box-shadow`, by a `ring-*` utility, by a border
 * colour change, or by an ::after pseudo-element, and it passes on a ring that
 * is painted in a colour indistinguishable from the background. It also passes
 * on a ring the parent clips to nothing with `overflow: hidden`. A reader does
 * not get the computed style; they get the pixels. So the clip region around
 * each control is captured focused and unfocused and compared. Identical bytes
 * mean nothing visibly happened, whatever the stylesheet claims.
 *
 * The region is the control's box plus a 6px margin, because the common ring
 * on this site is drawn OUTSIDE the border box and a tight clip would miss it.
 *
 * WHY TAB AND NOT .focus()
 *
 * `:focus-visible` is the selector nearly every ring here hangs off, and
 * whether it matches depends on how focus arrived. Driving with Tab measures
 * the keyboard user's actual experience, and it measures the tab ORDER too:
 * a control that no number of Tabs ever reaches is reported, which is the
 * defect behind every "I can see it but I cannot get to it" report.
 *
 * SCOPE. Six routes, one per journey surface, not all 68: this costs two
 * screenshots per tab stop and the classes it finds are component-level, so a
 * defect on the header's nav links shows up on the first route and does not
 * become six findings. Case study and blog are each represented once.
 *
 * PROVING IT CAN FAIL: PROBE=1 inserts one synthetic control at the top of
 * <main> -- a bare button with no classes, so no Tailwind focus utility
 * reaches it, and `outline:none !important`, so the UA ring does not either.
 * That is a control which genuinely has no focus indicator, and it must be
 * reported on every route. A clean PROBE run means this file is measuring
 * nothing.
 *
 * The first version of this probe forced `outline:none;box-shadow:none` on
 * every control site-wide and came back CLEAN -- which looked like proof the
 * ring survives and was nothing of the kind. Most of the contact page's tab
 * stops are text inputs, and a focused text input paints a blinking CARET
 * whose pixels differ whatever the ring does. Overriding two properties never
 * produced a control that looked unfocused, so it never tested the comparison.
 */
import { chromium } from 'playwright';
import { existsSync } from 'fs';

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const BASE = process.env.SWEEP_BASE || 'http://127.0.0.1:4197';
const WIDTH = Number(process.argv[2] || 1440);
const FILTER = process.argv[3] || '';
const PROBE = process.env.PROBE === '1';
const MAX_STOPS = 60;

const ROUTES = [
  '/',
  '/services',
  '/services/prototype-to-ship',
  '/contact',
  '/projects',
  '/project/dae-search',
  '/project/herbalink',
  '/blog/trust-is-a-design-material',
].filter((r) => r.includes(FILTER));

// A filter that matches nothing used to print "clean" over 0 routes and exit 0.
if (!ROUTES.length) {
  console.error(`✗ sweep-focus-visible: no route matched "${FILTER}" — nothing was measured.`);
  process.exit(1);
}

if (!existsSync(CHROME)) {
  console.error(`✗ sweep: no Chrome at ${CHROME}. The bundled Chromium is not installed in this repo.`);
  process.exit(1);
}
if (!existsSync('dist/index.html')) {
  console.error('✗ sweep: dist/index.html missing — run npm run build first.');
  process.exit(1);
}

/**
 * Is there a change a person could see? A byte comparison is too kind: the
 * global :focus-visible rule rounds every corner by 2px, so a control with no
 * ring at all still "changed" by a few near-white corner pixels.
 */
const differs = (a, b) =>
  judge.evaluate(async (shots) => {
    const [x, y] = await Promise.all(
      shots.map(async (b64) => {
        const img = new Image();
        img.src = `data:image/png;base64,${b64}`;
        await img.decode();
        const c = document.createElement('canvas');
        c.width = img.naturalWidth;
        c.height = img.naturalHeight;
        const g = c.getContext('2d');
        g.drawImage(img, 0, 0);
        return g.getImageData(0, 0, c.width, c.height).data;
      })
    );
    let changed = 0;
    for (let i = 0; i < x.length; i += 4) {
      if ([0, 1, 2].some((k) => Math.abs(x[i + k] - y[i + k]) > 24)) changed++;
    }
    return changed >= 40;
  }, [a, b].map((png) => png.toString('base64')));

const browser = await chromium.launch({ executablePath: CHROME });
const ctx = await browser.newContext({ viewport: { width: WIDTH, height: 900 } });
const page = await ctx.newPage();
const judge = await browser.newPage();   // blank page that compares the frames

let findings = 0;
let stopsTotal = 0;

for (const route of ROUTES) {
  await page.goto(BASE + route, { waitUntil: 'networkidle' });
  // Jump instead of gliding. Tab scrolls the page to the next control, and a
  // frame taken mid-glide shows a fixed control off its box: the concierge
  // button's ring was reported missing when it is plainly there at rest.
  await page.addStyleTag({ content: '*{scroll-behavior:auto!important}' });
  if (PROBE) {
    await page.evaluate(() => {
      const b = document.createElement('button');
      b.textContent = 'probe';
      b.setAttribute(
        'style',
        'outline:none !important;box-shadow:none !important;border:0;background:#fff;color:#fff;font:12px sans-serif;padding:8px'
      );
      document.querySelector('main')?.prepend(b);
    });
  }
  // Reveal the page: half of it starts at opacity 0 and an element that has
  // not animated in is not focusable, which would read as a short tab order.
  await page.evaluate(async () => {
    const h = document.body.scrollHeight;
    for (let y = 0; y < h; y += window.innerHeight / 2) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 50));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(800);
  // Reset to the TOP of the tab order, not just "somewhere unfocused".
  // document.body is not focusable by default, so `body.focus()` alone is a
  // no-op and Tab resumes from wherever focus already was -- which on
  // /contact is the auto-focused Name field, three quarters of the way down
  // the order. The first version of this file did exactly that and measured
  // only the tail of every page, silently skipping the header on all six
  // routes. tabIndex = -1 makes body a legitimate focus target, so the next
  // Tab lands on the first focusable element in document order.
  await page.evaluate(() => {
    document.body.tabIndex = -1;
    document.body.focus();
  });

  const seen = new Set();
  let hit = 0;
  let stops = 0;

  for (let i = 0; i < MAX_STOPS; i++) {
    await page.keyboard.press('Tab');
    const info = await page.evaluate(() => {
      const el = document.activeElement;
      if (!el || el === document.body || el === document.documentElement) return null;
      const r = el.getBoundingClientRect();
      const label = (el.getAttribute('aria-label') || el.textContent || el.getAttribute('name') || '')
        .trim().replace(/\s+/g, ' ').slice(0, 48);
      return {
        key: `${el.tagName}|${label}|${Math.round(r.x)},${Math.round(r.y)}`,
        tag: el.tagName.toLowerCase(),
        label,
        x: r.x, y: r.y, w: r.width, h: r.height,
      };
    });
    if (!info) break;
    if (seen.has(info.key)) break;      // wrapped round to the start
    seen.add(info.key);
    if (info.w === 0 || info.h === 0) continue;   // skip-link style, off-box
    stops++;

    const M = 6;
    const clip = {
      x: Math.max(0, info.x - M),
      y: Math.max(0, info.y - M),
      width: Math.min(WIDTH - Math.max(0, info.x - M), info.w + M * 2),
      height: Math.min(900 - Math.max(0, info.y - M), info.h + M * 2),
    };
    if (clip.width <= 0 || clip.height <= 0) continue;

    // A ring that fades in is not there in the first frame. Wait for it.
    await page.evaluate(async () => {
      for (let t = 0; t < 20; t++) {
        const busy = document.getAnimations().some(
          (x) => x.playState === 'running' && x.effect?.getTiming().iterations !== Infinity
        );
        if (!busy) break;
        await new Promise((r) => setTimeout(r, 25));
      }
    });
    const focused = await page.screenshot({ clip });
    await page.evaluate(() => document.activeElement?.blur?.());
    await page.waitForTimeout(90);     // let any transition on the ring settle
    const blurred = await page.screenshot({ clip });
    // restore focus so the next Tab continues the order instead of restarting
    await page.evaluate((k) => {
      const [tag] = k.split('|');
      for (const el of document.querySelectorAll(tag)) {
        const r = el.getBoundingClientRect();
        const label = (el.getAttribute('aria-label') || el.textContent || el.getAttribute('name') || '')
          .trim().replace(/\s+/g, ' ').slice(0, 48);
        if (`${el.tagName}|${label}|${Math.round(r.x)},${Math.round(r.y)}` === k) { el.focus(); return; }
      }
    }, info.key);

    if (!(await differs(focused, blurred))) {
      console.log(`  ✗ ${route}  <${info.tag}> "${info.label || '(no name)'}" — no pixel changes when focused`);
      findings++;
      hit++;
    }
  }

  stopsTotal += stops;
  console.log(`${hit ? '✗' : '.'} ${route} (${stops} tab stops)`);
}

await browser.close();

console.log(
  `\nsweep-focus-visible @${WIDTH}px — ${ROUTES.length} routes, ${stopsTotal} tab stops` +
    (findings
      ? `\n  ${findings} finding(s): a control takes keyboard focus with no visible change`
      : '\n  clean — every tab stop changes visibly when it holds focus')
);
process.exit(findings ? 1 : 0);
