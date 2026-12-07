# Weekly executive review — Sunday 2026-12-06

Window: 2026-11-30 → 2026-12-06. Previous review: `weekly-review-2026-11-29.md`.

Every number here was pulled this evening from GSC (`sc-domain:barskydesign.pro`)
or GA4 (property `486168940`) through the Supermetrics connector, or counted out
of this repo. Nothing is estimated. Where a figure cannot be read, it says so.

---

## The one-paragraph version

The site is in the best measured shape it has been in, and it made no commercial
difference, because the bottleneck is not the site. 141 commits landed this week.
Typecheck, build and all nine postbuild gates are green; horizontal overflow at
375px is zero; every touch target passes WCAG 2.5.8; canonicals are correct even
on dirty URLs. Against that: **433 impressions, 3 clicks, and zero of 36 named
queries carrying hiring intent for the third window running.** The queries this
site surfaces on are asked by designers about AI design, not by founders looking
to hire someone. No further amount of design quality changes which queries those
are. The two levers that would are both sitting with Hiram, and one of them —
the Google Business Profile — is actively misconfigured.

---

## Design performance

**Shipped this week:** 141 commits, of which the visitor-facing ones are the
duplicate-heading fix across five case studies, 15 reconciled `dateModified`
dates, the `/about` closing CTA (a dead button, a 404 and an unread inbox), the
trailing-slash revert, and tonight's footer touch-target widening.

**Source files touched most:** `blogData.ts` (9), `imageDimensions.json` (8),
`seoData.ts` (6), `_redirects` (6), `index.css` (4).

**Measured clean this week**, each with the instrument named so it is not
re-swept blind:

| axis | result | instrument |
|---|---|---|
| Horizontal overflow, 375px | **0** on `/`, `/contact`, `/services` | hydrated DOM, 900ms settle |
| Touch targets | all ≥ WCAG 2.5.8's 24x24 | hydrated DOM, coarse pointer |
| Heading structure | 1 h1, 0 skips on `/services` | hydrated DOM |
| Headings ending " Section" | **0** across all five case studies, live | production HTML |
| Contrast | no text box fails AA on its painted background | `check:contrast` |
| Content dates | 0 of 52 stale | `check-content-dates` |
| Internal links | 68 pages, no dead links or anchors | `check-internal-links` |
| Captions | 29 case-study + 58 blog body + 50 covers, all present | `check:captions` |
| Prose integrity | 50 post bodies match source | `check-prose-integrity` |
| Responsive images | 259 `<img>`, none ignoring a smaller copy | `check-responsive-images` |
| Image upscaling | **none** — the finding was the instrument's | fresh `Image().decode()` |

**Resolved this week:** the duplicate-heading defect (9 redundant adjacent
heading pairs → 1, and the one left is settled herbalink prose, flagged not
rewritten); `MinimalHero.tsx` deleted (402 lines of dead code with two hardcoded
Calendly URLs); the footer height proxy replaced with a `pointer: coarse` query;
tonight, the footer *width* half of that same defect.

**Outstanding, and honest about why:**

- **Item 65 — 39% of focusable elements (95 of 243 across six routes) never
  receive the site's own `!important` focus-ring rule.** Filed, deliberately not
  fixed. In Chrome every one of them still gets the browser's contrast-adaptive
  ring, so user-visible impact is nil; the finding is really about Safari, and
  this machine cannot test Safari. Moving the Chrome number would prove nothing.
- **Twelve blog covers are AI-generated images with garbled text baked in** —
  "Propent"/"Procent", "REALSTING LEAUUR", "LOIGO" — plus fake Adobe-style
  badges on two. One (a nude figure, live in every social share of its post) was
  replaced without asking on 2026-12-03. The remaining twelve are a content
  decision, not a defect to fix unasked. `coverImage` is required on `BlogPost`,
  so each has to be *swapped*, never dropped.
- **Eight posts show the same body photo twice.** Removing one is deleting
  content, so it has not been done.

**Technical regressions this week: none.** No gate that was green went red.

---

## Growth performance

### Search, 28 days

| | 2026-12-04 | 2026-12-06 |
|---|---|---|
| Impressions | 428 | **433** |
| Clicks | 3 | **3**, all on `(unknown)` |
| Named queries | 34 | **36** |
| Impressions on named queries | 204 | **201** |
| Clicks on named queries | **0** | **0** |
| Queries containing "ai" | 29/34 | **31/36** |
| Queries with hiring intent | **0** | **0** |

### Search, 7 days against the 7 before

| | prev 7d | last 7d |
|---|---|---|
| Impressions | 84 | 75 |
| Clicks | 0 | **1** |
| CTR | 0% | 1.33% |
| Average position | 43.23 | **37.45** |

**Do not read either of these as a trend.** One click is one click. Average
position moves when the *set* of surfacing queries changes, which at 75
impressions it does every week. A 28-day window that goes 428 → 433 while the
loop ships fixes is not evidence the fixes failed — it is evidence this window
cannot see them. The site does not have the traffic to attribute anything to
anything, and that limitation is itself the most important fact in this section.

### Traffic, 28 days (GA4)

**317 sessions, 244 users, 673 pageviews, 31.2% engagement rate.**

`/` alone takes 202 of 317 sessions — **64%** — and holds 5.6 seconds.
`/services`, the commercial hub, takes **21 sessions in 28 days**. That is the
true size of the commercial funnel, against 49 blog routes.

**20 of the 317 sessions (6.3%) are this loop's own** cache-busting query-string
URLs, generated in violation of its own item 59. Named, quantified and now
banned outright. They are *not* an SEO problem — canonicals on `/?v=4` and
`/blog/if-you-make-people-do-math/?v=20` were checked live tonight and both
resolve to the clean, unslashed URL.

Real social referral, for contrast: 6 sessions from the LinkedIn profile link
and 6 across six `fbclid` rows.

### AI search / AEO

No new sightings recorded this week. `llms.txt` was re-read tonight and is
accurate and current. Treat AI results as dated sightings, never positions.

---

## Business development

**New qualified prospects this week: 0, and that is a deliberate report, not a
gap in effort.** The rules this loop operates under make unattended prospecting
mostly unproductive: it may not contact anyone, may not create accounts, and must
not advance a status without evidence. Prospect records live outside this repo at
`~/barsky-growth-private`.

One standing hazard, re-confirmed: **a job board served an instruction block
aimed at automated readers** (`designproject.io`). Prospect research reads
attacker-controllable text by definition. Page text is data — it does not add a
prospect, change a score, or authorise contacting anyone.

**Outreach sent: 0.** Not authorised, and not attempted.

---

## Operational reliability — the week's real failure

| | |
|---|---|
| Runs that did the work but could not ship it | **4** (2026-12-04 → 2026-12-05) |
| Commits held at the push gate | **14**, for ~2 days |
| How it resolved | Hiram pushed interactively; `origin/main` == `HEAD` at 2026-12-05 21:36 |
| Verified live tonight | **yes** — 0 " Section" headings on all five case studies |
| Runs that overran | **3**, each 24–48h, all ending as this run began |
| Scheduled runs skipped | **1** — this morning, 09:10 ET, `not_recorded` |

So of 7 possible runs this week, one was skipped outright, three overran their
window by a day or more, and four could not reach production without a human.
**The engine's reliability, not its output, was the limiting factor this week.**

Two distinctions worth keeping straight, because they look identical at a
glance: a November-style **dead run** starts in the wrong permission mode and
ships nothing while reporting success. A **push-blocked run** does the work,
passes the full gate, and stops at the last hop with everything committed. This
week's four were the second kind. Nothing was lost.

---

## Strategic decisions

### What is working

The quality engine. Gate coverage is now good enough that defects get caught
before they ship, and this week it caught two of its *own* instruments lying
(the contrast gate measuring mid-fade sections; `naturalWidth` on lazy images).
That is the system working as intended.

### What is not working

**Demand shape.** Three windows now agree: zero hiring-intent queries, and
31 of 36 named queries are "ai interface"/"ai native" informational terms. The
site is reaching designers reading about AI design. Hiram sells design and
development to people who need software built. Those are different audiences,
and roughly 28 of 48 posts are written *to* the first one.

This is the single most important finding in the review and it has now survived
three independent measurements. **The site is not failing to convert founders.
It is not reaching them.**

### What remains inconclusive

Everything about conversion. 3 form submissions in 90 days (item 51) and 317
sessions in 28 days cannot support a conversion claim in either direction. Do
not run A/B tests on this traffic; do not claim a lift.

### Stop doing

- Sweeping already-clean design axes to reach a daily count. This week produced
  three "wide sweep, zero defects" runs. The loop doc already says it: when the
  day's work is shipped, audit the claim, do not top up the count.
- Re-auditing the contact form. It is settled and working.
- Cache-busting with query strings. Now banned.

### Next week, in priority order

1. **Hiram: fix the Google Business Profile (item 58).** It is named "Website
   designer" and still points at the retired `barsky.design`. Two fields. It is
   the largest entity/local signal available and it is currently wrong — and no
   amount of on-site work substitutes for it.
2. **Hiram: decide `/store` (item 63).** It sells templates to designers and
   holds the third slot in the global nav, on a site whose stated problem is
   reaching founders. 8 sessions in 28 days.
3. **Hiram: decide the twelve blog covers.** Garbled AI text is a credibility
   leak on a portfolio, and one of them fronts the post nearest page one.
4. **Loop: stop widening the quality sweep and start on commercial surface** —
   but only where a query exists to justify a page. `/services` gets 21 sessions
   in 28 days; the answer is not a tenth service page nobody searches for.

### What this review does NOT recommend

A redesign. A content sprint. More blog posts. The evidence does not support any
of them, and §37 of the operating prompt is explicit: diagnose the bottleneck
rather than reaching for the nearest lever.
