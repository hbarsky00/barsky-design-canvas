# Growth metrics — what is measurable here, and what is not

Established 2026-11-28, first run under the dual-mandate prompt (Version 2.0).
Every line below was verified in this repo or against the live site on that
date. Nothing here is estimated.

## Instrumentation: present and working

GA4 property **`G-VYKW0Y9K0T`**, wired correctly:

- `index.html:113` loads `https://www.googletagmanager.com/gtag/js?id=G-VYKW0Y9K0T`
  (`async`), and `index.html:117` defers `/js/gtag-init.js`, which runs the
  `gtag('config', …)`.
- The enforced CSP in `netlify.toml` allows it. `script-src` names
  `https://www.googletagmanager.com` and `https://www.google-analytics.com`;
  `connect-src` names `google-analytics.com`, `*.google-analytics.com`,
  `*.analytics.google.com` and `*.googletagmanager.com`. There is no
  `'unsafe-inline'` and no nonce, which is exactly why the config had to move
  out of `index.html` into a same-origin file in the first place.
- Google Search Console is verified: `index.html:5` carries
  `google-site-verification` content `qtRvrh4E-…`.
- `src/lib/analytics.ts` is the event layer.

There is **one** GA property and **one** loader. A dead second copy of the
bootstrap (`public/js/analytics-bootstrap.js`, unreferenced, byte-identical to
`gtag-init.js` minus a comment) was deleted on 2026-11-28 before it could ever
fire a duplicate `config`.

## The blocker is GONE — corrected 2026-12-04 (evening)

**Everything the previous version of this section said is false now, and the
previous version is why it needs saying twice.** It read:

> Data is being collected. **This loop cannot read it.** There are no GA4 Data
> API or Search Console API credentials available to a scheduled run on this
> machine … Every finding in the growth log is a deterministic check against
> the repo or the live HTML … **There is no before-and-after measurement of
> anything.**

Search Console (`GW`, account `sc-domain:barskydesign.pro`) and GA4 (`GAWA`,
property `486168940`) are both readable from a scheduled run through the
Supermetrics connector. Backlog item 7 was closed on that basis on
2026-12-04, and this file was not updated with it — so a run reading this
section would still have concluded it had no numbers and skipped measurement it
can actually do. Re-confirmed live this evening with a 28-day query pull before
this paragraph was written.

What has *not* changed: **never represent missing data as zero**, and never
write that a change improved a metric. A 28-day window on this site carries 3
clicks, all of them anonymised. Nothing here has the traffic to attribute a
change to a cause — see `docs/growth-backlog.md` items 49, 59 and 59b for the
three ways this window has already misled a run. Access means a run can
*describe* the search surface honestly; it does not mean it can prove a lift.

Two measurement traps that access introduces, both already paid for:

- **GA4 `landingPage` and `pagePath` differ by 10x and both read as
  "engagement".** Record the dimension and the exact field list beside every
  figure; `sessions` changes value when the metric list changes. Canonical
  per-page set: `pagePath, sessions, screenPageViews, userEngagementDuration,
  avgUserEngagementDuration, engagementRate`.
- **This loop's own verification reloads are in the numbers** — ~5–6% of
  session starts, concentrated on the pages a run then reads. Cache-bust with a
  `#fragment`, never a query string (item 59).

## Search surface, measured 2026-12-04 (GSC, last 28 days)

| | |
|---|---|
| Total impressions | 428 |
| Total clicks | **3** — all on `(unknown)`, i.e. anonymised |
| Named queries | 34, carrying 204 impressions and **0 clicks** |
| Named queries containing "ai" | **29 of 34** (176 of 204 impressions) |
| Named queries at avg position ≤ 10 | 3 |
| Named queries at avg position > 30 | 24 of 34 |
| Named queries with hiring intent | **0** |

"Hiring intent" was tested mechanically, not by eye: any query containing
*hire*, *freelance*, *agency*, *consultant*, *cost*, *price*, *near me*, *nyc*,
*new jersey*, *mvp* or *saas*. Zero matches across 34 queries. The single
commercial-shaped query is "prompt design services" — 1 impression, position
13. This is the same conclusion as backlog item 62 on a different window, so it
is now confirmed twice over different date ranges rather than observed once.

The three page-1 queries are worth naming because they are all **questions**:

| query | avg position | impressions |
|---|---|---|
| has design become more uniform since ai tools and templates took over? | 7.50 | 6 |
| ai first designer | 9.43 | 7 |
| gpt vs claude vs gemini | 10.00 | 1 |

Everything shaped like a head term sits at 35–89. Filed as item 64.

## Baseline that *is* measurable, 2026-11-28

Counted from the built output (`dist/`) and `src/data/seoData.ts`:

| | |
|---|---|
| Routes in sitemap | 67 |
| Blog post routes | 49 |
| Commercial routes (`/services*`) | 9 (hub + 8) |
| Case-study routes | 12 published |
| Routes with a metadata length problem | **13** (was 15 before this run) |
| Routes sharing one OG card (`site.png`) | 12 |
| Blog posts linking to a `/services` page from inside `<main>` | **1 of 49** (before this run) |
| Blog posts linking to `/contact` from inside `<main>` | **0 of 49** (before this run) |
| Blog posts with a `/contact` link anywhere on the page | 49 of 49 (header/footer) |
| Posts with no link to any case study | 39 of 49 |

Method, so a later run can reproduce it exactly: parse `dist/blog/*/index.html`,
take the `<main>` element, and count `href="/services…"`, `href="/contact"` and
`href="/project/…"` inside it. The header and footer sit outside `<main>`, which
is why the whole-page contact count is 49 and the in-article count is 0 — the
journey is not broken, the step is missing.

## Metrics this loop must never report

Conversion rate, revenue, client acquisition, traffic change, ranking position,
or any AI-search "ranking". The first five need the access described above. The
last does not exist: AI search results are variable observations, so
`docs/aeo-log.md` records them as dated sightings, never as positions.
