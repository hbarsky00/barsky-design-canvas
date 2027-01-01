/**
 * Walks the concierge in a real browser against dist/ and the real function.
 *
 *   npm run build && npm run test:concierge
 *
 * Nothing leaves the machine: every other host is blocked, and the two contact
 * endpoints are answered here, so a run can never send Hiram a fake enquiry.
 * Pass a folder to save screenshots: node scripts/test-concierge.mjs <dir>
 */
import { createServer } from "node:http";
import { existsSync, mkdtempSync, readFileSync, readdirSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { extname, join } from "node:path";
import { pathToFileURL } from "node:url";
import { createRequire } from "node:module";
import { build } from "esbuild";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const shots = process.argv[2];

// --- The function, bundled the way Netlify bundles it, with no variables set.
const out = join(mkdtempSync(join(tmpdir(), "concierge-")), "index.mjs");
await build({
  entryPoints: ["netlify/functions/concierge/index.mts"],
  outfile: out,
  bundle: true,
  platform: "node",
  format: "esm",
  logLevel: "error",
  banner: { js: 'import{createRequire}from"module";const require=createRequire(import.meta.url);' },
});
globalThis.Netlify = { env: { get: () => undefined } };
const quiet = console.log;
const { default: concierge } = await import(pathToFileURL(out).href);

const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".svg": "image/svg+xml", ".png": "image/png", ".woff2": "font/woff2", ".json": "application/json" };
let caller = 0;
const server = createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  if (url.pathname === "/api/concierge") {
    const body = [];
    for await (const chunk of req) body.push(chunk);
    console.log = () => {};
    const reply = await concierge(
      new Request(url, { method: req.method, headers: req.headers, body: body.length ? Buffer.concat(body) : undefined }),
      { ip: `10.0.0.${++caller}` },
    );
    console.log = quiet;
    res.writeHead(reply.status, Object.fromEntries(reply.headers));
    return res.end(await reply.text());
  }
  let file = join("dist", decodeURIComponent(url.pathname));
  if (!existsSync(file) || statSync(file).isDirectory()) file = join(file, "index.html");
  if (req.method !== "GET" || !existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, { "Content-Type": TYPES[extname(file)] ?? "application/octet-stream" });
  res.end(readFileSync(file));
});
await new Promise((done) => server.listen(0, "127.0.0.1", done));
const base = `http://127.0.0.1:${server.address().port}`;

const failures = [];
let passed = 0;
const check = (name, ok, detail = "") => {
  if (ok) passed++;
  else failures.push(`${name}${detail ? `: ${detail}` : ""}`);
};

// --- Nothing private may be in the files a browser downloads.
const bundle = readdirSync("dist/assets").filter((f) => f.endsWith(".js"));
const bundled = bundle.map((f) => readFileSync(join("dist/assets", f), "utf8")).join("\n");
for (const text of ["APPROVED_KNOWLEDGE", "CONCIERGE_PROMPT", "ANTHROPIC_API_KEY", "doesn't publish prices"]) {
  check(`bundle does not contain ${text}`, !bundled.includes(text));
}
const homepage = readFileSync("dist/index.html", "utf8");
check("launcher is not baked into the prerendered page", !homepage.includes("data-concierge-launcher"));

const browser = await chromium.launch(
  existsSync("/opt/pw-browsers/chromium") ? { executablePath: "/opt/pw-browsers/chromium" } : {},
);

const PANEL = "[data-concierge-panel]";
const LAUNCHER = "[data-concierge-launcher]";
const button = (name) => `${PANEL} button:text-is("${name}")`;

const visit = async (path, viewport, options = {}) => {
  const context = await browser.newContext({ viewport, deviceScaleFactor: shots ? 2 : 1, ...options });
  const page = await context.newPage();
  const seen = { briefs: [], emails: [], asks: 0, errors: [], next: 200 };
  await page.route(/.*/, async (route) => {
    const req = route.request();
    const url = new URL(req.url());
    if (url.origin !== base) return route.abort();
    if (url.pathname === "/api/concierge" && req.method() === "POST") {
      seen.asks++;
      if (seen.break) return route.fulfill({ status: seen.break, body: "{}" });
      if (seen.hold) await seen.hold;
      return route.continue().catch(() => {});
    }
    if (url.pathname === "/.netlify/functions/notify-contact") {
      seen.emails.push(req.postDataJSON());
      return route.fulfill({ status: 200, body: "{}" });
    }
    if (req.method() === "POST") {
      seen.briefs.push(Object.fromEntries(new URLSearchParams(req.postData())));
      await new Promise((r) => setTimeout(r, 150));
      return seen.next ? route.fulfill({ status: seen.next, body: "" }) : route.abort();
    }
    return route.continue();
  });
  page.on("pageerror", (e) => seen.errors.push(e.message));
  await page.goto(base + path);
  await page.waitForSelector(LAUNCHER, { state: "attached" });
  await page.waitForTimeout(300);
  return { page, seen, context };
};
const open = async (page) => {
  await page.click(LAUNCHER);
  await page.waitForSelector(PANEL);
  await page.waitForTimeout(250);
};
const ask = async (page, question) => {
  const before = await page.locator(`${PANEL} ol > li`).count();
  await page.fill("#concierge-question", question);
  await page.keyboard.press("Enter");
  await page.waitForFunction(
    ([panel, n]) => {
      const items = document.querySelectorAll(`${panel} ol > li`);
      return items.length > n && !/Finding an answer/.test(items[items.length - 1].textContent);
    },
    [PANEL, before],
  );
  return page.locator(`${PANEL} ol > li`).last().innerText();
};
const focused = (page, selector) =>
  page.evaluate((s) => !!document.activeElement?.matches(s), selector);

const journey = async (label, viewport) => {
  const phone = viewport.width < 640;
  const { page, seen, context } = await visit("/services", viewport, phone ? { hasTouch: true } : {});
  const shot = async (name) => shots && (await page.screenshot({ path: join(shots, `${label}-${name}.png`) }));
  const is = (name, ok, detail) => check(`${label}: ${name}`, ok, detail);

  is("closed until asked", (await page.locator(PANEL).count()) === 0 && seen.asks === 0);
  const box = await page.locator(LAUNCHER).boundingBox();
  is("launcher is a full touch target", box.width >= 44 && box.height >= 44);
  await shot("1-closed");
  await open(page);
  is("says it is not Hiram", /not Hiram/.test(await page.innerText("#concierge-disclosure")));
  is(
    phone ? "phone keyboard stays down on open" : "focus starts in the question field",
    (await focused(page, "#concierge-question")) === !phone,
  );
  await shot("2-open");

  await page.click(button("Show me relevant work"));
  await page.waitForSelector(`${PANEL} a[href="/project/dae-search"]`);
  await page.waitForTimeout(250);
  is("focus stays in the panel after a suggestion", await page.evaluate((s) => !!document.activeElement?.closest(s), PANEL));
  await shot("3-work");

  await ask(page, "I have an idea for a SaaS product for dog walkers");
  const price = await ask(page, "How much would it cost and how long would it take?");
  is("gives no price or date", !/[$€£]\s?\d|\b(week|month)s?\b/.test(price), price);
  const layout = await page.evaluate((s) => {
    const panel = document.querySelector(s);
    const field = document.querySelector("#concierge-question").getBoundingClientRect();
    const box = panel.getBoundingClientRect();
    return {
      still: panel.scrollTop === 0,
      inside: field.bottom <= box.bottom && box.bottom <= innerHeight + 1,
      wide: document.documentElement.scrollWidth > innerWidth || panel.scrollWidth > panel.clientWidth,
      small: [...panel.querySelectorAll("a,button")].filter((b) => b.getBoundingClientRect().height < 44).length,
      font: parseFloat(getComputedStyle(document.querySelector("#concierge-question")).fontSize),
    };
  }, PANEL);
  is("question field stays at the bottom", layout.still && layout.inside);
  is("nothing scrolls sideways", !layout.wide);
  is("every control is at least 44px tall", layout.small === 0, `${layout.small} are not`);
  is("field text is 16px, so iOS does not zoom", layout.font >= 16);

  // Closing and coming back
  await page.locator("#concierge-question").focus();
  await page.keyboard.press("Escape");
  await page.waitForSelector(PANEL, { state: "detached" });
  // Radix hands focus back in a timer after the panel leaves the DOM, so reading
  // it at once is a race. Wait for it, but not for long: it must still arrive.
  is(
    "Escape closes and focus returns",
    await page
      .waitForFunction((s) => !!document.activeElement?.matches(s), LAUNCHER, { timeout: 1000 })
      .then(() => true, () => false),
  );
  await open(page);
  is("conversation is still there", (await page.locator(`${PANEL} ol > li`).count()) === 3);

  // The brief
  await page.locator(button("Write Hiram a brief")).last().click();
  is("brief starts with the visitor's own words", /dog walkers/.test(await page.inputValue("#brief-project")));
  await page.click(button("Cancel"));
  is("cancel sends nothing", seen.briefs.length === 0 && seen.emails.length === 0);
  await page.locator(button("Write Hiram a brief")).last().click();
  await page.click(button("Review"));
  is("missing details stop it at the first field", (await focused(page, "#brief-name")) && (await page.locator('[aria-invalid="true"]').count()) === 2);
  await page.fill("#brief-name", "Test Visitor");
  await page.fill("#brief-email", "visitor@example.com");
  await page.fill("#brief-budget", "Not sure yet");
  await shot("4-brief");
  await page.click(button("Review"));
  await page.waitForSelector("[data-brief-message]");
  is("review sends nothing", seen.briefs.length === 0);
  const promised = await page.textContent("[data-brief-message]");
  await shot("5-review");

  seen.next = 500;
  await page.click(button("Send to Hiram"));
  await page.waitForSelector(button("Send again"));
  is("a failed send says so", /didn't send/.test(await page.innerText(`${PANEL} [role=alert]`)) && seen.emails.length === 0);
  seen.next = 200;
  await page.locator(button("Send again")).dblclick();
  await page.waitForSelector("text=Your brief is with Hiram");
  await page.waitForTimeout(100);
  is("a double click sends once", seen.briefs.length === 2 && seen.emails.length === 1);
  is("what arrives is what was reviewed", seen.briefs[1].message === promised && seen.emails[0].message === promised);
  is("the retry keeps its reference", seen.briefs[0].subject === seen.briefs[1].subject);
  is("the chat is not included", !/How much would it cost/.test(promised.replace(/^[\s\S]*?\n\n/, "")) && !/publish prices|first call/.test(promised));
  await shot("6-sent");

  const events = JSON.stringify(await page.evaluate(() => window.dataLayer.map((a) => Array.from(a))));
  is("analytics hold no visitor text", !/dog walkers|Test Visitor|example\.com|Not sure|BD-/.test(events), events.slice(0, 200));
  for (const e of ["open", "question_submitted", "grounded_answer", "handoff_started", "handoff_consented", "handoff_confirmed", "handoff_failed"]) {
    is(`records ${e}`, events.includes(`concierge_${e}`));
  }
  is("no page errors", seen.errors.length === 0, seen.errors.join("; "));
  await context.close();
};

const trouble = async () => {
  const { page, seen, context } = await visit("/about", { width: 1440, height: 900 });
  await open(page);
  seen.break = 503;
  check("outage: offers a way through", /write to Hiram directly/.test(await ask(page, "Who is Hiram?")));
  seen.break = 429;
  check("rate limit: says to wait", /Wait a minute/.test(await ask(page, "And now?")));
  seen.break = 0;
  await page.locator(button("Try again")).first().click();
  await page.waitForSelector("text=product designer and front-end developer with");
  check("retry answers the same question in place", (await page.locator(`${PANEL} ol > li`).count()) === 2);

  let release;
  seen.hold = new Promise((r) => (release = r));
  await page.fill("#concierge-question", "What do you do?");
  await page.keyboard.press("Enter");
  await page.click(`${PANEL} button[aria-label="Stop"]`);
  await page.waitForSelector("text=Stopped.");
  release();
  seen.hold = undefined;
  check("stop leaves the field ready", await focused(page, "#concierge-question"));

  await page.fill("#concierge-question", "<img src=x onerror=alert(1)>");
  await page.keyboard.press("Enter");
  await page.waitForTimeout(400);
  check("markup is shown as text", (await page.locator(`${PANEL} img[src="x"]`).count()) === 0);

  // The page behind stays usable, and the panel follows the visitor across pages.
  await ask(page, "What services do you offer?");
  await page.locator(`${PANEL} a[href="/services"]`).last().click();
  await page.waitForURL("**/services");
  check("panel stays open across pages on desktop", (await page.locator(PANEL).count()) === 1);
  await page.click(`${PANEL} button[aria-label="Start over"]`);
  check("start over clears it", (await page.locator(button("Talk to Hiram")).count()) === 1);
  check("trouble: no page errors", seen.errors.length === 0, seen.errors.join("; "));
  await context.close();
};

const homepageFit = async (viewport) => {
  const { page, context } = await visit("/", viewport, { reducedMotion: "reduce" });
  const overlaps = async () =>
    page.evaluate((s) => {
      const a = document.querySelector(s);
      if (getComputedStyle(a).visibility === "hidden") return [];
      const r = a.getBoundingClientRect();
      return [...document.querySelectorAll("button, a")]
        .filter((b) => b !== a && getComputedStyle(b.closest(".fixed") ?? b).position === "fixed")
        .filter((b) => {
          const q = b.getBoundingClientRect();
          return q.width && q.left < r.right && q.right > r.left && q.top < r.bottom && q.bottom > r.top;
        })
        .map((b) => b.getAttribute("aria-label") || b.textContent);
    }, LAUNCHER);
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  const hits = new Set();
  for (const at of [0, 0.15, 0.3, 0.5, 0.7]) {
    await page.evaluate((y) => window.scrollTo(0, y), height * at);
    await page.waitForTimeout(400);
    for (const hit of await overlaps()) hits.add(hit);
  }
  check(`homepage @${viewport.width}: covers no other floating button`, hits.size === 0, [...hits].join(", "));
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(400);
  check(
    `homepage @${viewport.width}: steps aside for the footer`,
    await page.locator(LAUNCHER).evaluate((e) => {
      const { opacity, pointerEvents } = getComputedStyle(e);
      return opacity === "0" && pointerEvents === "none";
    }),
  );
  await context.close();
};

// --- It comes after the footer links, so the footer is on screen by the time a
// keyboard user reaches it. Hiding it there with `visibility` dropped focus.
const keyboardOnly = async (viewport) => {
  const { page, context } = await visit("/about", viewport);
  const focused = () => page.evaluate((sel) => !!document.activeElement?.matches(sel), LAUNCHER);
  let reached = false;
  for (let i = 0; i < 80 && !reached; i++) {
    await page.keyboard.press("Tab");
    reached = await focused();
  }
  await page.waitForTimeout(1500); // the footer finishes scrolling in
  check(`keyboard @${viewport.width}: Tab reaches the launcher and stays`, reached && (await focused()));
  check(
    `keyboard @${viewport.width}: the launcher shows while focused at the footer`,
    (await page.locator(LAUNCHER).evaluate((e) => getComputedStyle(e).opacity)) === "1",
  );
  await page.keyboard.press("Enter");
  check(
    `keyboard @${viewport.width}: Enter opens it`,
    await page.locator(PANEL).waitFor({ timeout: 5000 }).then(() => true, () => false),
  );
  await context.close();
};

// --- These labels open it, and are still contact links without it.
const links = async (path, viewport, label) => {
  const name = `link on ${path} @${viewport.width}`;
  const { page, seen, context } = await visit(path, viewport);
  const link = page.locator(`a:has-text("${label}")`).first();
  await link.scrollIntoViewIfNeeded();
  await link.click();
  const opened = await page.locator(PANEL).waitFor({ timeout: 5000 }).then(() => true, () => false);
  check(`${name}: opens the concierge`, opened);
  check(`${name}: stays on the page`, new URL(page.url()).pathname === path && !new URL(page.url()).hash);
  await page.locator(`${PANEL} button[aria-label="Close"]`).click();
  await page.waitForSelector(PANEL, { state: "detached" });
  const back = await page
    .waitForFunction((text) => (document.activeElement?.textContent ?? "").includes(text), label, { timeout: 1000 })
    .then(() => true, () => false);
  check(`${name}: focus returns to the link`, back);
  check(`${name}: still a contact address`, /\/contact$|#contact-section$/.test(await link.getAttribute("href")));
  check(`${name}: no page errors`, seen.errors.length === 0, seen.errors.join("; "));
  await context.close();
};
const LINK_PAGES = [
  ...["/", "/project/dae-search", "/services/prototype-to-ship"].map((path) => [path, "Start a conversation"]),
  ...["/services", "/services/ux-ui-design"].map((path) => [path, "Start with a call"]),
];

const runs = [
  ...LINK_PAGES.flatMap(([path, label]) =>
    [375, 1440].map((width) => [`link ${path} ${width}`, () => links(path, { width, height: 850 }, label)]),
  ),
  ["keyboard 375", () => keyboardOnly({ width: 375, height: 812 })],
  ["keyboard 1440", () => keyboardOnly({ width: 1440, height: 900 })],
  ["phone", () => journey("phone", { width: 375, height: 812 })],
  ["tablet", () => journey("tablet", { width: 768, height: 1024 })],
  ["desktop", () => journey("desktop", { width: 1440, height: 900 })],
  ["trouble", trouble],
  ["homepage 375", () => homepageFit({ width: 375, height: 812 })],
  ["homepage 1440", () => homepageFit({ width: 1440, height: 900 })],
];
await Promise.all(
  runs.map(([name, run]) => run().catch((e) => failures.push(`${name} stopped: ${e.message.split("\n").slice(0, 3).join(" ")}`))),
);
// --- The concierge is the only place on the site that offers a booking link.
const booking = async (question) => {
  const { page, seen, context } = await visit("/contact", { width: 375, height: 812 }, { hasTouch: true });
  await open(page);
  await ask(page, question);
  const link = page.locator(`${PANEL} a[href^="https://calendly.com/"]`);
  check(`"${question}" offers the booking link`, (await link.count()) === 1);
  // GA4 takes a parameter called `source` as the visit's traffic source.
  await page.evaluate(() => document.addEventListener("click", (e) => e.preventDefault(), true));
  await link.click();
  const sent = await page.evaluate(() => window.dataLayer.map((a) => Array.from(a)).filter((a) => a[1] === "book_call_click"));
  check(
    `"${question}" booking click keeps the traffic source`,
    sent.length === 1 && sent[0][2].placement === "concierge" && !("source" in sent[0][2]),
    JSON.stringify(sent),
  );
  check(`"${question}" causes no script errors`, seen.errors.length === 0, seen.errors.join("; "));
  await context.close();
};
await Promise.all(["Can I book a consultation?", "I want to schedule a call", "Can we set up a meeting?"].map(booking));

await browser.close();
server.close();

for (const f of failures) console.error(`✗ ${f}`);
console.log(`concierge: ${passed} checks passed, ${failures.length} failed`);
process.exit(failures.length ? 1 : 0);
