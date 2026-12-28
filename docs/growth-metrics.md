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

## Second window, measured 2026-12-06 (evening) — the shape held

The 2026-12-04 read below is now confirmed against a fresh pull two days later.
Both are GSC `sc-domain:barskydesign.pro`, last 28 days, fields
`query, impressions, clicks, position`.

| | 2026-12-04 | 2026-12-06 |
|---|---|---|
| Total impressions | 428 | **433** |
| Total clicks | 3 | **3** — still all on `(unknown)` |
| Named queries | 34 | **36** |
| Impressions on named queries | 204 | **201** |
| Clicks on named queries | 0 | **0** |
| Named queries containing "ai" | 29 of 34 | **31 of 36** |
| Named queries with hiring intent | 0 | **0** |

Hiring intent re-tested with the same mechanical list (*hire, freelance, agency,
consultant, cost, price, near me, nyc, new jersey, mvp, saas*). Zero matches, a
**third** time, now across three windows. The nearest commercial shape is still
`prompt design services` — 1 impression, position 13. Treat item 62 as settled
fact, not an observation.

Flat is the finding. A 28-day window that moves 428 → 433 while the loop ships
fixes is not evidence the fixes failed; it is evidence this window cannot see
them. Do not read it either way.

### Last 7 days against the 7 before, same source

| | prev 7d | last 7d |
|---|---|---|
| Impressions | 84 | 75 |
| Clicks | 0 | **1** |
| CTR | 0% | 1.33% |
| Average position | 43.23 | **37.45** |

One click. Position improved 5.8 places. **Neither number means anything on its
own** — one click is one click, and average position moves when the *set* of
queries that surfaced changes, which at 75 impressions it does. Recorded because
a baseline needs entries, not because something happened.

## GA4, last 28 days, measured 2026-12-06

Property `486168940`. Totals, no dimension: **317 sessions, 244 users, 673
pageviews, 31.2% engagement rate.**

Per-page figures from the canonical set (`pagePath, sessions, screenPageViews,
userEngagementDuration, avgUserEngagementDuration, engagementRate`), top rows:

| page | sessions | avg engagement |
|---|---|---|
| `/` | 202 | 5.6s |
| `/project/dae-search` | 23 | 11.3s |
| `/services` | 21 | 16.6s |
| `/blog` | 19 | 15.8s |
| `/contact` | 19 | 11.7s |
| `/project/herbalink` | 15 | 2.3s |
| `/about` | 13 | 13.3s |
| `/project/business-management` | 12 | 16.4s |
| `/store` | 8 | 6.0s |

Two things in that table are worth naming. `/` takes **64% of all sessions** and
holds attention for 5.6 seconds. And `/services`, the commercial hub, draws 21
sessions in 28 days — which is the real size of the commercial funnel here,
against 49 blog routes.

### 6.3% of those sessions are this loop's own

20 of the 317 sit on synthetic query-string URLs the loop generated while
verifying its own work, in direct violation of item 59. Quantified, named and
ruled out as an SEO problem in `docs/auto-improve-loop.md` under
"Set in stone 2026-12-06 (evening)". **Subtract them before quoting a session
count, and never cache-bust with a query string again.**

Real referral traffic in the same window, for contrast: `/?trk=public_profile__posts-text`
carries 6 sessions (LinkedIn profile) and six distinct `fbclid` rows carry 6
more. Those are visitors, not artifacts.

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

## Measured search surface, 2026-12-08 (GSC 30 days, `sc-domain:barskydesign.pro`)

Pulled through the Supermetrics connector, report type `STANDARD`, fields
`query,pagepath,clicks,impressions,position`, `date_range_type=last_30_days`.
Account string is exactly `sc-domain:barskydesign.pro` — there are 15 Search
Console properties on this login and several are near-duplicates, so never
select one by name.

| | |
|---|---|
| Impressions, all pages | **467** |
| Clicks | **3** |
| Site CTR | 0.64% |
| Named queries returned | 38 (one is the `(unknown)` anonymised bucket) |
| Queries with at least one click | **0 named** — all 3 clicks sit in `(unknown)` |

The three clicks, by landing page: `/blog/chatgpt-vs-claude-vs-gemini-for-ux`,
`/blog/designing-ai-native-interfaces`, `/project/email-creation-ai` — one
each.

### One post is now 57% of the whole surface

| page | impressions | share | avg position |
|---|---|---|---|
| `/blog/designing-ai-native-interfaces` | **267** | 57.2% | 55.6 |
| `/blog/what-is-an-ai-first-product-designer` | 76 | 16.3% | 33.5 |
| `/blog/prompt-engineering-for-designers` | 37 | 7.9% | 31.7 |
| `/blog/chatgpt-vs-claude-vs-gemini-for-ux` | 25 | 5.4% | 10.5 |
| `/contact` | 12 | 2.6% | 15.1 |
| `/blog/what-ai-changed-and-what-it-didnt` | 10 | 2.1% | 7.6 |
| everything else (18 rows) | 40 | 8.6% | — |

The concentration has **moved**. The previously recorded figure was ~46% on
`what-is-an-ai-first-product-designer`; that post is now 16.3% and
`designing-ai-native-interfaces` has taken the top slot with a surface 3.5x
larger. Do not carry the old number forward.

### The commercial surface is 0.6% of impressions

All eight `/services*` routes together: **3 of 467 impressions**.

| route | impressions | position |
|---|---|---|
| `/services/mobile-app-design` | 2 | 7.5 |
| `/services/web-development` | 1 | 66.0 |
| the other six, including `/services` | **0** | — |

`/services/ai-product-design` collects **zero** impressions while
`/blog/what-is-an-ai-first-product-designer` absorbs every role-intent query:
"ai product designer" (24 impressions, position 56.4), "ai first designer" (7,
**position 9.43**), "ai product designers" (3), "product designer ai" (3).
Filed as item 67 in `docs/growth-backlog.md`.

### Correction to the 2026-11-28 baseline above

The rows "Blog posts linking to a `/services` page from inside `<main>`: 1 of
49" and "linking to `/contact` from inside `<main>`: 0 of 49" **are now stale
and must not be re-measured as current state.** `WorkWithMe` shipped after
that count and renders on the 19 buyer-track posts, each carrying `/contact`
and `/services` inside `<main>`; `check-internal-links` reports "19 conversion
blocks carry only their own two links" on every build. The missing step the
baseline describes was closed for the buyer track. It is still open on the
practice track, and that is a deliberate decision, not a gap — see item 67.

## Re-read 2026-12-09 — the window is stable, and two rows above are now stale

Same measurement, same 30-day rolling window, one day later. **466 impressions
and 3 clicks against 467 and 3.** The surface did not move.

### Numbers to carry forward instead of the ones above

| metric | 2026-12-08 | **2026-12-09** |
|---|---|---|
| impressions (30d) | 467 | **466** |
| clicks (30d) | 3 | **3** |
| CTR | 0.64% | **0.64%** |
| landing pages with ≥1 impression | — | **24** |
| `(unknown)` share of impressions | — | **251 / 466 = 54%** |
| top page share | — | **257 / 466 = 55%** |
| top page average position | — | **55.7** |
| commercial (`/services*`) share | 0.6% | **3 / 466 = 0.6%** |

### Two rows above are superseded — do not quote them

1. **"ai product designer (24 impressions, position 56.4)"** → now **25
   impressions, position 54.6**. Immaterial movement, corrected only so the
   next run doesn't read a 1-impression difference as a change.
2. **"no hiring-intent query reaches this site" (item 62)** → **out of date.**
   Role/hiring-shaped queries total **39 impressions, 8.4% of the surface**:
   `ai product designer` 25 @54.6, `ai first designer` 7 **@9.4**,
   `ai product designers` 3 @60.3, `product designer ai` 3 @47.0,
   `ai native designer` 1 @44.0. They already land on
   `/blog/what-is-an-ai-first-product-designer`, which is already on the buyer
   track, so this changes no decision — see growth log G3.

### New rows, first measured this run

- **`/contact`: 12 impressions, average position 15.1.** More impressions than
  all eight `/services*` routes combined, and more than `/` (6 @19.0). The
  queries behind it are inside the 54% `(unknown)` bucket, so there is no way
  from here to say what they were.
- **`/about`: 3 impressions, average position 4.0** — the best average
  position on the site, on almost no volume.
- **Page-1 positions, all four of them:** `ai first designer` (9.4), "has
  design become more uniform since ai tools and templates took over?" (7.5),
  "which ai solution offers the smoothest workflow from figma to production?"
  (8.4), `beautiful ui for ai-native interfaces` (8.0). Three of the four are
  questions. Item 64's reading is unchanged.

### GA4 channel mix, 30 days (property 486168940)

| channel | sessions | users | engagement |
|---|---|---|---|
| Direct | 292 | 236 | 29.8% |
| Organic Search | 24 | 9 | 62.5% |
| Organic Social | 15 | 8 | 40.0% |
| AI Assistant | 5 | 3 | 40.0% |
| Referral | 3 | 3 | 33.3% |
| Unassigned | 1 | 1 | 0% |

**Neither of the top two rows is clean enough to build on**, and both reasons
are already on record. Direct is 86% of sessions and **includes this loop's own
verification reloads** (item 59) — it is not a count of visitors. Organic
Search shows **24 sessions against Search Console's 3 clicks**, an 8x gap that
is some mix of non-Google engines and the `landingPage`-vs-`pagePath`
divergence. Use GSC for search, not this row.

The AI Assistant row is the only one that looks like it moved: 6 sessions over
**90** days, 5 of them inside the last 30. All `chatgpt.com`, landing on `/`
(×5) and `/about` (×1). Six sessions cannot carry a rate claim — recorded as an
observation, per the standing rule on AI search results.

## 2026-12-23 (evening) — Search Console, 2026-12-10 onward

Partial window: the free allowance returns nothing older. Not comparable with
the 28-day baseline.

- 0 clicks, 215 impressions. 179 of them are anonymised, average position 8.8.
- 36 impressions carry a query, across 16 queries. All of them land on three AI
  articles. No named query reaches a service page.
- Largest: "ai interfaces" 9 at 61.6, "ai interface design" 5 at 77.4,
  "ai product designer" 4 at 30.0.
- "claude vs chatgpt vs gemini for website design" showed once at position 1.
  One impression; not a trend.

## 2026-12-24 (evening) — Search Console, 2026-12-11 onward

Partial window again; it overlaps yesterday's, so the two are not a trend.

- 0 clicks, 211 impressions. 182 are anonymised, average position 7.7.
- 29 impressions carry a query, across 14 queries, on three AI articles. No
  named query reaches a service page.
- Largest: "ai interfaces" 8 at 59.4, "ai interface design" 4 at 71.3,
  "ai product designer" 3 at 24.3.

## 2026-12-25 (evening) — Search Console by page, 2026-12-12 onward

Partial window; read by page this time, so it is not comparable with the query
readings above.

- 0 clicks, 222 impressions on 19 pages.
- `/blog/chatgpt-vs-claude-vs-gemini-for-ux` 128 at 5.4;
  `/blog/what-is-an-ai-first-product-designer` 47 at 10.1;
  `/blog/designing-ai-native-interfaces` 18 at 49.9.
- Service pages: 2 impressions between them. `/contact` 3, `/` 5, `/about` 7.

## 2026-12-26 (evening) — Search Console by page, 2026-12-13 onward

Partial window; it overlaps last night's, so the two are not a trend.

- 1 click, 220 impressions on 18 pages. The click went to `/project/dae-search`.
- `/blog/chatgpt-vs-claude-vs-gemini-for-ux` 135 at 5.6, still 0 clicks; its
  new title has been live one day, so this says nothing about it yet.
  `/blog/what-is-an-ai-first-product-designer` 43 at 9.5;
  `/blog/designing-ai-native-interfaces` 13 at 39.2.
- Service pages: 1 impression between them. `/contact` 3, `/` 5, `/about` 7.

## 2026-12-27 (evening) — Search Console, 2026-12-14 onward; GA4, last 7 days

Partial Search Console window; it overlaps the earlier readings.

- 1 click, 219 impressions. 203 are anonymised, average position 6.3. 15 named
  queries, 16 impressions, all on three AI articles.
- GA4: 77 sessions, 19 engaged. Homepage 27, organic search 3, all engaged.
  35 articles got one or two direct visits each, none engaged, which looks like
  a crawler.
