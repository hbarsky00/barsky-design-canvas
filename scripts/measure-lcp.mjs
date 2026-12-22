// Production LCP measurement. Method fixed in docs/growth-log.md:
// Slow-4G (150ms RTT, 1.6Mbps) + 4x CPU, cache-busting fragment,
// largest-contentful-paint from a buffered PerformanceObserver.
// Lab data, not field data. Never point this at a local server: _srv.mjs sends
// no compression, so its numbers are not production numbers.
//
//   node scripts/measure-lcp.mjs https://barskydesign.pro / /services
import { chromium } from 'playwright';

const ROUTES = process.argv.slice(3);
const ORIGIN = process.argv[2];
const RUNS = 3;
if (!/^https:/.test(ORIGIN || '') || !ROUTES.length) {
  console.error('Usage: node scripts/measure-lcp.mjs https://barskydesign.pro /route [...]');
  process.exit(1);
}

async function once(browser, url, width) {
  const ctx = await browser.newContext({
    viewport: { width, height: width < 500 ? 812 : 900 },
    deviceScaleFactor: width < 500 ? 3 : 1,
    isMobile: width < 500,
    hasTouch: width < 500,
  });
  const page = await ctx.newPage();
  const cdp = await ctx.newCDPSession(page);
  await cdp.send('Network.emulateNetworkConditions', {
    offline: false, latency: 150,
    downloadThroughput: (1.6 * 1024 * 1024) / 8,
    uploadThroughput: (750 * 1024) / 8,
  });
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  await page.addInitScript(() => {
    window.__lcp = null;
    new PerformanceObserver((l) => {
      for (const e of l.getEntries()) {
        window.__lcp = { t: e.startTime, url: e.url || null, tag: e.element ? e.element.tagName : null };
      }
    }).observe({ type: 'largest-contentful-paint', buffered: true });
    window.__cls = 0;
    new PerformanceObserver((l) => {
      for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value;
    }).observe({ type: 'layout-shift', buffered: true });
  });
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForTimeout(4000);
  const out = await page.evaluate(() => ({
    lcp: window.__lcp, cls: window.__cls,
    fcp: (performance.getEntriesByName('first-contentful-paint')[0] || {}).startTime ?? null,
  }));
  await ctx.close();
  return out;
}

// Same system Chrome the a11y sweeps use; the bundled Playwright build is not installed.
const browser = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
for (const route of ROUTES) {
  for (const width of [375, 1440]) {
    const takes = [];
    for (let i = 0; i < RUNS; i++) {
      const url = `${ORIGIN}${route}#lcp-${Date.now()}-${i}`;
      takes.push(await once(browser, url, width));
    }
    const lcps = takes.map((t) => t.lcp && t.lcp.t).filter((n) => typeof n === 'number').sort((a, b) => a - b);
    const median = lcps[Math.floor(lcps.length / 2)];
    const el = takes.find((t) => t.lcp)?.lcp;
    console.log(
      `${route} @${width}  LCP median ${median ? Math.round(median) : '?'}ms  ` +
      `(takes ${lcps.map((n) => Math.round(n)).join('/')})  ` +
      `CLS ${Math.max(...takes.map((t) => t.cls)).toFixed(3)}  ` +
      `FCP ${Math.round(Math.min(...takes.map((t) => t.fcp ?? Infinity)))}ms  ` +
      `el ${el?.url ? el.url.replace(/^https?:\/\/[^/]+/, '') : el?.tag ?? '?'}`
    );
  }
}
await browser.close();
