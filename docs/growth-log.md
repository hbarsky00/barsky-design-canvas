# Growth log — barskydesign.pro

Public half of the growth record. Prospects, contact details and outreach
drafts live in `~/barsky-growth-private/` and never reach this repo
(`prospects.md`, `growth-log.md` there).

Every entry states what was *researched*, *implemented*, *committed*,
*deployed*, *verified* or *blocked* — and never calls an implementation a
result. This loop can prove a change is live. It cannot prove it worked; see
`docs/growth-metrics.md` for why.

---

## 2026-11-28 — morning run · first run under the dual-mandate prompt (v2.0)

Morning run: commits locally, does not push. The day's batch goes out on the
21:00 run.

### Reconciliation — no dead runs, but two that would not stop

`list_task_runs` for `barskydesign-auto-improve`, last five. None dead; all
five left commits and a report. Two ran far past their work, though, and that
is worth recording as its own failure mode:

| started (UTC) | ET | ended | wall clock |
|---|---|---|---|
| 2026-11-27 03:54 | Nov 26, 22:54 (evening) | 2026-11-28 04:11 | **~24 h** |
| 2026-11-27 14:11 | Nov 27, 09:11 (morning) | 2026-11-28 04:00 | **~14 h** |
| 2026-11-28 02:11 | Nov 27, 21:11 (evening) | 2026-11-28 02:44 | 33 min ✓ |

Three runs were live in one repo at once. The 33-minute evening run pushed the
day's batch correctly; the two long ones then kept committing *and pushing*
afterwards, which is how the day ended with more than one push against a
one-push-a-day rule. The 2026-11-27 design-log entry records the collision from
the other side ("a sibling run was editing this repo during this work").

Not a dead run and not silent — the opposite failure. Flagged, not fixed:
terminating a sibling session is not this run's call.

State at start: working tree clean, nothing unpushed, no `vite preview` alive,
no sibling agent in the repo.

### G1 — Analytics baseline established · Confirmed · no action needed

Five runs of `docs/research-log.md` say "still no analytics". **That was
wrong.** GA4 `G-VYKW0Y9K0T` is loaded from `index.html:113`, configured by the
deferred same-origin `/js/gtag-init.js`, and the enforced CSP in
`netlify.toml` explicitly allows `googletagmanager.com` and
`google-analytics.com` in both `script-src` and `connect-src`. Search Console
is verified via the meta tag at `index.html:5`.

The site collects. **This loop has no key** — no GA4 Data API or Search
Console credentials reachable from a scheduled run. Recorded in
`docs/growth-metrics.md` with the exact file and line references, and
`research-log.md` corrected. Missing data is never reported as zero.
**Blocked — needs Hiram.**

### G2 — The content library was a dead end · Implemented, committed

Measured across all 49 built post pages: **48 of 49 linked to no `/services`
page from inside `<main>`, and 0 of 49 linked to `/contact` from inside
`<main>`.** Contact is reachable in the header and footer on all 49, so this
was never a broken journey — it was a missing step. The end of a post offered
three more posts.

49 of 67 routes are blog posts. The site's largest content block pointed only
at itself.

Shipped: `src/components/blog/WorkWithMe.tsx`, rendered after the article body
on the **buyer-facing track only**. `builderPosts` already draws that line for
the /blog index, so a new `isBuilderPost()` export cost one line and the
practice-track posts — written to people who do this for a living — get
nothing. No popup, no urgency, no social proof: a heading, the settled
positioning sentence, and two links.

Expected impact: a next step where there was none, and internal links from 17
posts into the commercial surface. **Measurement: none available.** Do not
later claim this converted anything.

### G3 — Two commercial descriptions were being truncated · Implemented, committed

`seo_audit_all_routes.py` flags >160 chars. `/services/prototype-to-ship` ran
177 and `/services/web-development` 184, so Google was cutting both snippets
*inside the clause carrying the offer* — "instead of a handoff file" and "or a
codebase you inherited". Now 154 and 159 with the close intact.

The prototype-to-ship title was also 33 characters of unused SERP width. It now
reads "Prototype to Shipped v1 in 6–12 Weeks | Barsky Design" (53). The span is
not a new claim — its own description already says six to twelve weeks.

Site-wide metadata problems **15 → 13**, verified by re-running the audit.

### G4 — Prospect research · 3 recorded, 1 qualified at 94/100

The private log's open item 7 said to pull HN threads by item id. Done, and it
closed a source: **`Ask HN: Freelancer? Seeking freelancer?` no longer runs** —
absent from every `author_whoishiring` story June–November 2026, nothing newer
than 2020 by title. Verified against the Algolia API. That was the thread with
real contract signals; do not spend another run looking for it.

From *Who is hiring?* (November 2026, item 50338728): 15 comments mention a
design role, 3 recorded. One qualifies at **94** — a remote US part-time
contract that split "turn a written spec into working software" across two
postings because it could not find one person, which is this site's positioning
verbatim, with directly relevant regulated-workflow case studies behind it.

Company names, evidence, scores, the caveats that cost it six points, and the
suggested approach are in `~/barsky-growth-private/prospects.md`. **Nothing was
contacted. No message was drafted or sent.** A discovered prospect is not a
lead.

### G5 — Growth documentation established

`docs/growth-metrics.md`, `docs/growth-backlog.md`, `docs/keyword-map.md` and
this file. Four, not the nine the prompt lists: a file with nothing verified in
it is worse than no file. The rest get created when a run has something true to
put in them.

### Not done, and why

- **The 13 remaining metadata problems.** All `/blog/*`. Blog SEO title *is*
  the post `title` and the description *is* the `excerpt` — there are no
  separate fields — so fixing lengths means rewriting nine H1s and card blurbs
  in Hiram's voice on URLs indexed for up to a year. That is an experiment with
  ranking risk and no CTR baseline to judge it against. Backlog item 4 names
  the low-risk alternative: add optional `seoTitle`/`seoDescription` fields.
- **Nine blog covers with no `coverCaption`** (`npm run check:captions`).
  Deliberately not written this run. A caption has to say something true about
  the image, and writing nine without looking at the nine images is the exact
  fabrication this loop forbids. Carried to the evening run with the images
  opened first.
- **The twelve routes sharing `site.png`** as their OG card. Backlog item 5.

---

## 2026-11-28 — evening run

Three initiatives. No growth *result* is claimed in any of them: this loop can
verify a change is live, not that it worked. See `docs/growth-metrics.md`.

### G1. Nine blog snippets trimmed to the width Google shows

**Evidence:** `python3 scripts/seo_audit_all_routes.py` — 13 problems, all
`/blog/*`. Four titles at 62–67 against a 60 limit, all nine descriptions at
168–203 against 160. Google was truncating every one mid-sentence. **Now 0.**

**This reverses the hold in `docs/growth-backlog.md` item 4, which was based on
a wrong premise.** That item said blog SEO title = the post `title` and
description = the `excerpt`, making any fix a nine-post prose rewrite on indexed
URLs — a ranking risk the loop had no baseline to judge. Checked it instead of
inheriting it: all nine posts already have `BLOG_SEO_MAP` overrides, which
`getBlogSEO` spreads over the post fields and which feed `<head>` only. The H1
and the card blurb are untouched, and that was verified in the built HTML rather
than assumed.

Item 4 also proposed adding `seoTitle`/`seoDescription` fields to `BlogPost` as
the low-risk route. That plumbing already exists and did not need building.

**Measurement:** none available. No CTR baseline, no Search Console. The claim
here is "no longer truncated", which is measurable in the built output, not
"more clicks", which is not.

### G2. Seven posts stopped sharing one social card

**Evidence:** same audit — `site.png` was the `og:image` for 12 routes. Seven
are the `wrap()` posts, added after `BLOG_IMAGE_MAP` was written and never given
entries. Shared into any feed, seven different posts looked like the same link.

Their own 1200x630 cards already existed in `public/images/og/` with the right
title on each. Only the map entry was missing. Verified in built HTML; the seven
files ship in `dist/`. **Shared cards: 12 routes → 5.**

**Still open:** the remaining five are the homepage, which correctly uses the
site card, and four `/services/*` pages that have no card at all. Generating
those needs Pillow, which is not installed on this machine. Not installed
unattended — carried to the backlog.

One quality note on the cards that were wired: `blog-designing-trust-into-ai.png`
reads *"Users do not lose trust when AI is wrong."* The post argues close to the
opposite — that trust turns on how the system handles being wrong. The card is
better than a generic one either way, so it was wired, but the generator's
subtitle extraction is worth a look.

### G3. Fifteen stale `modified` dates corrected

**Evidence:** `node scripts/check-content-dates.mjs` went 0 → 15 stale during
this run, and all fifteen are exactly the posts that gained a caption. A caption
is visible copy a reader did not have before, so these are content changes and
the date moves — not `STYLE_ONLY`.

Verified it reaches both consumers rather than stopping at the source: 15
`<lastmod>` entries in `dist/sitemap.xml` and `"dateModified":"2026-11-28"` in
the page JSON-LD. Back to 0 stale.

### Not done this run, and not faked

**Prospect research.** The mandate asks for up to five qualified prospects per
run. This run found none, because it did not look — the whole budget went to the
carried-forward caption batch and the two top backlog items, and the unwired
gate behind them turned out to be worth finishing properly. Zero prospects
researched is the honest number; it is not zero prospects *available*, and it
should not be read as one.

**Analytics review.** Still blocked, unchanged: no GA4 service account, no
Search Console grant a scheduled run can read (`docs/growth-backlog.md` item 7).
Every item above is prioritised by evidence of a defect, never by projected lift.
