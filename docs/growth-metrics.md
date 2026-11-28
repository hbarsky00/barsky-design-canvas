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

## The blocker: collection is not the same as access

Data is being collected. **This loop cannot read it.** There are no GA4 Data
API or Search Console API credentials available to a scheduled run on this
machine, so every number a run would want — sessions, organic clicks,
impressions, query-level CTR, landing-page performance, contact completions —
is unavailable to it.

The consequence, and it governs the whole growth mandate:

> Every finding in the growth log is a deterministic check against the repo or
> the live HTML, or desk research with a source URL. **There is no
> before-and-after measurement of anything.** A change shipped by this loop can
> be verified as *live*. It cannot be verified as *working*.

Five consecutive runs recorded "still no analytics" in `docs/research-log.md`
before this one. That phrasing was wrong and is corrected here: the site has
analytics; the loop has no key. **Never represent missing data as zero**, and
never write that a change improved a metric this loop has never seen.

Unblocking it is Hiram's call, not the loop's: it needs a service account with
GA4 read access and a GSC property-level grant, plus credentials readable by a
scheduled run. Until then, growth work is prioritised by the strength of the
evidence for the problem, not by projected lift.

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
