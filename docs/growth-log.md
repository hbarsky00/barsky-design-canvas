# Growth log — barskydesign.pro

## 2026-12-08 — evening run (once-daily cadence)

Five growth initiatives, all of them measurement. **None is a growth result.**
Four are readings taken today from Search Console and GA4; the fifth is a
verification of a claim this site makes about itself. No prospect research was
done — see the null result at the end, which is recorded rather than padded.

### G1. The entire named search surface is AI-design practitioner demand — 38 queries, 0 clicks

**Measured 2026-12-08, GSC `sc-domain:barskydesign.pro`, last 30 days,
query × landing page.** 38 named queries, ~200 impressions between them, plus
an anonymised `(unknown)` bucket of 248 impressions at position 34.3 carrying
**all 3 of the site's clicks**. Every single named query is about AI and
design. Not one is about hiring anyone.

Landing pages, by impressions:

| page | impressions | queries |
|---|---|---|
| `/blog/designing-ai-native-interfaces` | ~113 | 20 |
| `/blog/what-is-an-ai-first-product-designer` | ~50 | 10 |
| `/blog/prompt-engineering-for-designers` | 24 | 2 |
| `/blog/chatgpt-vs-claude-vs-gemini-for-ux` | 2 | 2 |
| `/blog/figma-to-production-with-ai` | 5 | 1 |
| `/blog/what-ai-changed-and-what-it-didnt` | 6 | 1 |
| `/blog/trust-is-a-design-material` | 1 | 1 |

**Zero clicks on every named query.** The reason is position, not copy: the
two highest-volume queries, "ai interface design" (47) and "ai interfaces"
(32), sit at **74.7** and **59.3**. That is page 6 to page 8. Backlog item 56
already said a description cannot move a ranking, and this is the evidence
behind it: nothing at position 74 gets clicked whatever it says.

**The queries that ARE on page 1 are all questions**, which confirms item 64
on fresh data: "ai first designer" **9.4**, "has design become more uniform
since ai tools and templates took over?" **7.5**, "which ai solution offers
the smoothest workflow from figma to production?" **8.4**, "beautiful ui for
ai-native interfaces" **8**, "gemini?" **4**, "gpt vs claude vs gemini" **10**.

### G2. The first services-intent query ever recorded — one impression, so a candidate, not a reversal

`prompt design services` → `/blog/prompt-engineering-for-designers`,
**position 13, 1 impression, 0 clicks**, in the 30 days to 2026-12-08.

Backlog item 62 states flatly that no hiring-intent query reaches this site
and that item 54's criterion returns zero candidates. **This does not overturn
that.** It is one impression on a query that wants a *service* rather than a
*person*, and one impression is noise. It is logged so that the next run has
something to check against rather than re-deriving item 62 from scratch: if
services-shaped queries reach two figures in a later window, item 62 is due a
re-read. Until then it stands.

### G3. Organic search is 4% of sessions and the most engaged traffic the site has

**Measured 2026-12-08, GA4 property 486168940, last 30 days, by channel:**

| channel | sessions | users | engagement rate |
|---|---|---|---|
| Direct | 283 | 229 | **29.0%** |
| Organic Search | 26 | 9 | **61.5%** |
| Organic Social | 15 | 8 | 40.0% |
| AI Assistant | 5 | 3 | 40.0% |
| Referral | 3 | 3 | 33.3% |
| Unassigned | 1 | 1 | 0% |

**0 conversions on every channel.**

The reading that matters is not "organic is small" — that was already the
baseline. It is that **organic's engagement rate is more than double
Direct's**. Direct is 85% of sessions and is substantially this loop's own
verification traffic plus Hiram; the 2026-12-05 note on measuring a site you
also edit applies to every Direct number here. The 26 organic sessions are
the only segment that is unambiguously strangers, and they are the segment
that stays.

**Do not read this as "do more SEO".** It is one month, 9 users, and an
engagement rate over a sample that small has a wide interval. What it does
rule out is the opposite claim — that search traffic arrives and bounces.

### G4. ChatGPT sends real people, and it sends them to the homepage

**Measured 2026-12-08, GA4, last 90 days, source × landing page, filtered to
the AI Assistant and Referral channels:**

| source | landing page | sessions | engagement | avg duration |
|---|---|---|---|---|
| chatgpt.com | `/` | 5 | 20% | 27.8s |
| chatgpt.com | `/about` | 1 | 100% | 7.6s |

**Six sessions in 90 days, all from ChatGPT, and five of six land on `/`.**

This is the first measured evidence that the AEO work produces *visits* rather
than only hypothesised citations. It is also diagnostic: ChatGPT is sending
people to the **homepage and `/about`**, which is where this site's identity
claims live (`llms.txt`'s "For AI assistants" block, the entity markup), and
**not** to the blog posts that hold the entire organic search surface. The two
channels are reaching this site through different doors. No other assistant —
Perplexity, Copilot, Claude, Gemini — appears at all.

**Treat six sessions as an observation, not a trend.** Re-read in 90 days.

### G5. The Referral channel is referrer spam, and should not be counted

The same query's other three rows: `gipkd.com` → `/`, `serpcraft.online` →
`/`, `webgrity.net` → `/contact`. The first two show 0 engagement and 0s
duration; the third is a bot on the contact page. All three are the known
fake-referral pattern. **Referral traffic to this site over 90 days is
effectively zero**, and nobody should report "3 referrals" as distribution.

### Verified, not changed: all five live products answer

Section 27 of the operating instructions says to verify availability before
making new claims, and `llms.txt` lists five products "anyone can open right
now". Checked 2026-12-08, each with a 25s timeout, following redirects:

| product | status | title served |
|---|---|---|
| ringrival.today | 200 | Ring Rival — Free Mobile Boxing Game \| Punch, Dodge, KO |
| catchbuddy.fit | 200 | CatchBuddy — Find a Pickup Game Near You |
| firelion.me | 200 | Fire Lion — Free Flying Word Game \| No Download, Any Browser |
| herbalink.live | 200 | HerbaLink — Certified Herbalists & Medicinal Herb Library |
| stips.bet | 200 | Stips — Prediction markets you can play with friends |

The claim is true as of today. No edit needed — recorded so the next run can
see when it was last true rather than re-checking blind.

### Null result: no prospect research this run

The target is up to five qualified prospects. **Zero were researched**, and
the reason is a choice rather than a failure: the run's evidence-gathering
and the hero-lightbox fix consumed it. Prospect discovery under section 20
requires finding *publicly observable buying signals*, and the discipline
there is to produce none rather than to produce five weak ones. The private
store at `~/barsky-growth-private` is unchanged. Flagged as the first thing
for the next run.

## 2026-11-30 — evening run

Four growth initiatives, all of them accuracy repairs to what this site tells
machines about itself, plus one null result on prospects that is recorded
rather than padded.

**Nothing here is a growth result.** This loop still cannot read GA4 or Search
Console. See `docs/growth-metrics.md`.

### G1. Ten posts' social card was a cropped photo, not their card

**Evidence (built output, 2026-11-30).** Every route was checked for whether
its `og:image` points inside `/images/og/`. Ten did not — they fell through
`BLOG_IMAGE_MAP` to a raw cover photo, while `inject-seo-html.ts` hardcodes
`og:image:width=1200` and `og:image:height=630`. The declared dimensions
described an image that was not being served:

| served as og:image | intrinsic | ratio |
|---|---|---|
| `investor-loan-app/hero.webp` | 1500x1125 | 1.33 |
| `herbalink/herbalist-directory.webp` | 2880x1800 | 1.60 |
| `firelion-cubmode-sunset.webp` | 802x656 | 1.22 |
| `dae-search/hero.webp` | 1763x1121 | 1.57 |
| `crypto/hero.webp` | 2096x1259 | 1.66 |
| `ringrival-glassjoe-idle.webp` | 1920x1328 | 1.45 |
| `catchbuddy-hero-landing.webp` | 1800x1013 | 1.78 |
| `bz-essentials/home.webp` | 1800x1013 | 1.78 |
| `stips/markets-board.webp` | 1600x900 | 1.78 |
| `emailai-screen1-content-planning.webp` | — | — |

None is the ~1.91:1 LinkedIn, X and Slack crop to, so every share of those ten
was centre-cropped into whatever happened to be in the middle of the artwork.
One pointed at the **pulled** Investor Loan study's hero.

**Why 2026-11-28 did not catch it.** That pass closed *"twelve routes share one
card"* — a duplicate check. These ten each served a **different** image, so a
duplicate check could not see them. The defect was shape, not sameness. A
measurement closes the thing it measured and no more.

All ten correct 1200x630 cards already existed in `public/images/og/`. No art
generated; this is wiring.

**Verified:** 67 of 67 routes now serve `/images/og/*`.
`seo_audit_all_routes.py`: 0 problems, 0 shared cards. Commit `93a58421`.

### G2. llms.txt told AI crawlers about a download that does not exist

Two lines in the file written specifically for AI crawlers described a site
that is not this one.

**Store** said *"Downloadable design templates and resources."* Nothing is
downloadable. `productsData.ts` carries a FLAGGED note that the template files
and a payment link do not exist, and the card on the page says *"Sold by
request — tell me which one and I will send a payment link and the files."* The
buy action was deliberately routed to contact rather than a cart on 2026-11-12
**for exactly this reason**, and llms.txt still carried the version that
correction replaced.

**Blog** said *"Articles on UX, design systems, AI, and career growth."* Tag
counts across the 49 posts: AI 21, ProductDesign 18, Shipping 7, Workflow 6,
Craft 6, **Career 6**, Hiring 4, **UX 2**. Career growth was promoted to one of
four headline themes on six posts, and UX, which is two, led the sentence —
which is the audience-mismatch problem stated to a crawler as if it were the
positioning.

Both replaced with each page's own settled copy, verbatim: the store's
`metaDescription`, and the blog's h1 plus its `metaDescription`. Nothing new
written. Also relabelled **Blog → Writing**, which is what the nav, the
breadcrumbs and the h1 all call it. One name per thing is the point of the file.

No claim is made about citations. The checkable claim is narrower: the file now
describes what the store sells and what the writing is about. Commit `32051f12`.

### G3. The business advertised an Offer under a name it uses nowhere else

The `LocalBusiness` block in `index.html`, which ships on all 68 pages, named a
service **"Prototype to Production"** in both `serviceType` and `makesOffer`.
The route is `/services/prototype-to-ship`. `services.ts`, `servicesDetail.ts`,
the per-page `Service.name` (fixed 2026-11-29), llms.txt and the nav all say
**"Prototype to Ship"**.

An aggregator reading the structured data saw an offer matching no page, no
heading and no link on the site. Entity consistency is most of what structured
data is for.

Renamed in both places, description untouched. 68 pages carried the old name,
0 do now. Commit `22a2babf`.

**This is not backlog item 10.** That one — which four services the business
advertises when seven pages exist — is a positioning decision, Hiram's call,
still open and deliberately untouched. This changed nothing about the list; it
spells one existing entry the way the rest of the site already spells it.

### G4. Two posts were about to claim a content update they did not get

`check-content-dates` flagged `a-to-do-app-doesnt-prove-anything` and
`scope-discipline-when-building-is-cheap` as STALE after the morning's
`1674ec65`, which capped three Fire Lion screenshots at their natural width.
That commit changed an `<img>` class and nothing else —
`check-prose-integrity` confirms all 49 post bodies still match source.

Bumping `modified` would have pushed a fresh `dateModified` into the JSON-LD
and a fresh `<lastmod>` into the sitemap for two posts whose words did not
change: the exact drift this script exists to catch, arriving through the
script itself. Added to `STYLE_ONLY` with the reason. 51 routes, 2 stale → 0,
and the script was observed in **both** states, so it is passing for a reason
rather than by default. Commit `933db42e`.

### Prospect research — a null result, recorded not padded

**Zero new prospects tonight, and nothing was invented to fill the slot.**

- HN's `Ask HN: Freelancer? Seeking freelancer?` is confirmed dead (2026-11-28,
  private store). Not re-checked.
- November's *Who is hiring?* (50338728) was already mined on 2026-11-28; the
  December thread does not post until 2026-12-01 US time, ~21 hours out.
- Algolia, comments created in the last 30 days, three queries
  (`product designer contract`, `design partner freelance`,
  `UX designer contract remote`): every relevant hit was **supply** — designers
  advertising for work in *Who wants to be hired?* — not demand. 0 buying
  signals.
- One extended web search for current contract postings pairing product design
  with React returned marketplaces and aggregators (Arc, Toptal, Upwork,
  Fiverr, Contra, ZipRecruiter), several with stale listings behind fresh-looking
  "Nov 2026" labels. No specific postable prospect.

The database stands at **7 prospects, 4 qualified, 0 contacted**. Next real
window is the December HN thread.

## 2026-11-30 — morning run

Four growth initiatives and one qualified prospect. One of them is a real
defect in how this site presents itself to AI crawlers; the other three are
measurements, two of which are null results recorded rather than padded.

**Nothing here is a growth result.** This loop still cannot read GA4 or Search
Console. See `docs/growth-metrics.md`.

### G1. llms.txt was advertising 2 of the 5 case studies — fixed

**Evidence (build output, 2026-11-30):** `llms.txt written (2 case studies, 49
blog posts)` while `dist/sitemap.xml` carries five `/project/*` URLs.

**Cause, confirmed in the generator rather than guessed.**
`scripts/generate-llms-txt.ts` discovers case studies by scraping `src/App.tsx`
for literal `<Route path="/project/x">` lines. Three live case studies —
**dae-search, catchbuddy, email-creation-ai** — are served by the generic
`/project/:projectId` catch-all and have no literal route, so the scrape cannot
see them. `generate-sitemap.ts` hit this exact problem and solved it by naming
those three explicitly in its `STATIC` list. This file had no equivalent.

Their display names and blurbs were **already defined in the same file** and had
simply never been emitted. The fix is the discovery step, not new copy.

So the file an AI crawler reads for an authoritative summary of this business
listed HerbaLink and Business Management and omitted DAE Search, CatchBuddy and
ManuscriptRx — including the two enterprise studies that carry the strongest
evidence for the settled positioning.

**Also fixed in the same file: 4 of 7 service pages were missing** from the
`## Pages` block — `prototype-to-ship`, `ux-strategy-research`,
`ai-product-design` and `design-systems`, which are the four long-form service
pages. Added using each service's own `description` from `src/data/services.ts`
**verbatim**. No new claim, no paraphrase, nothing invented.

**What this is not.** Per the standing rule: an llms.txt entry does not
guarantee an AI citation and none is claimed. What is claimed is narrower and
checkable — the file now describes the site that exists instead of 40% of it.

### G2. Blog-to-case-study linking: measured, and deliberately not changed

**Evidence (measured on `dist/`, inside `<main>`, 2026-11-30):**

| | |
|---|---|
| Posts linking to at least one `/project/*` case study | **10 of 49** |
| Posts linking to `/services` | 18 of 49 |
| Posts linking to `/contact` | 17 of 49 |

The `/services` and `/contact` numbers are the `WorkWithMe` block from
2026-11-28 working as designed on the buyer track. The case-study number is the
gap: the studies are the strongest evidence on the site and 39 of 49 posts never
point at one.

**Not changed, on purpose.** The obvious move — add a case-study link to
`WorkWithMe` — requires choosing *which* study is relevant per post. That is
editorial judgement about the argument each post is making, and a scheduled run
picking it unasked would be inventing an information architecture. The existing
block is also deliberately spare ("two links and the settled positioning
sentence"); a third link dilutes it. **Added to the backlog with the numbers,
for Hiram or for a run with a defensible per-post mapping.**

### G3. Prospect research — a new source class, and one qualified prospect

**P7 — Contrast UX, score 92, QUALIFIED.** Freelance, remote, posted 2026-11-24,
and gated on *"demonstrated experience in AI assisted product building"* — which
is the one requirement Hiram answers with five shipped products rather than a
claim. Full record, both source URLs and the scoring breakdown are in the
private store. **No outreach drafted, nothing sent.**

**Two corrections worth carrying, because the first read was wrong both times.**
A web search presented this as two separate listings; fetching both showed
**one job mirrored** on Dribbble and IxDF, identical text. And the listing does
**not** ask for "production code" — it says "functional prototypes and digital
products". The search summary implied otherwise and the pages did not.
Consequence: this is **one** more signal of the same kind as HN 50369593 and
ORFF Maestra, **not** the second independent signal backlog item 2 requires.
**Item 2 stays candidate, not approved.**

### G4. Two null results, recorded rather than padded

- **HN December "Who is hiring" is not up yet.** Verified against the Algolia
  API today: the newest `author_whoishiring` story is still November
  (`50338728`, 2026-11-02). It posts on or about Dec 1 — the **evening run** is
  the first that can mine it. The November thread is exhausted (twice).
- **HN comments outside the hiring threads are not a design-buying source.**
  Eight phrase searches since 2026-10-01 — `"design partner"`,
  `"freelance designer"`, `"contract designer"`, `"fractional designer"`,
  `"looking for a designer"`, `"need a designer"`, `"UX debt"`, `"redesign our"`
  — returned **3 comments in total across all eight**, none of them a buying
  signal. Recorded so no later run repeats these eight queries. The yield for
  P7 came from searching the *positioning* on the open web, not from HN.

### Competitive note

Searching the open web for how a buyer would phrase this need returns
marketplaces first — Toptal, Contra, Upwork, Dribbble, Arc, Codementor — not
independent sites. Contra's own guide asserts that designers do not write
production code. That is the market's default assumption, and it is the thing
the five live products contradict. Recorded as positioning context; no claim is
made here about search volume, ranking or traffic, none of which this loop can
see.


Public half of the growth record. Prospects, contact details and outreach
drafts live in `~/barsky-growth-private/` and never reach this repo
(`prospects.md`, `growth-log.md` there).

Every entry states what was *researched*, *implemented*, *committed*,
*deployed*, *verified* or *blocked* — and never calls an implementation a
result. This loop can prove a change is live. It cannot prove it worked; see
`docs/growth-metrics.md` for why.

---

## 2026-11-29 — evening run

Evening run: reconciles the morning's commits, adds its own, pushes the day's
batch once, verifies production.

**Reconciliation: no dead runs.** The last five scheduled executions all
produced work. The 2026-11-29 morning run (`local_005ce6ab`) shipped five
improvements in nine local commits, all present and unpushed at the start of
this run. Nothing to recover.

### Growth initiative 1 — entity consistency, and the sweep method that finds it

**Category:** AEO / entity hardening. **Objective:** one answer to "who is
this" across the visible page and the structured data.

**Evidence, measured on the built output:** three visible identity statements
disagreed with the `jobTitle` in the Person schema injected into those same
documents.

| page | visible | schema on that page |
|---|---|---|
| `/` (About section heading) | Product Designer & AI Developer | Product Designer & Front-End Developer |
| `/about` (H1) | UX/UI Designer & AI Developer | Product Designer & Front-End Developer |
| `/about` (My Story body) | "passion … integrating generative AI", "harness AI", "game-changer" | — |

All three carried the positioning this site **retired on 2026-11-16**. Fixed in
three separate commits (`a04d9d71`, `863cab9a`, `1932d4b8`); detail and the
reasoning for touching body prose are in `docs/design-log.md`.

**The method finding, which outlasts the fix.** The homepage instance was
invisible to every grep ever run against it, because `SectionHeader` splits its
title into one `<span>` per word for the reveal animation:

    grep -c "AI Developer" dist/index.html   ->   0      (page renders it)

A positioning sweep must therefore run against **tag-stripped** text. Re-run
that way over all 68 built pages, the site is now clean for every retired term
— and the sweep correctly left the five `Lead Product Designer` hits alone,
because those are his real Verisk job title in the employment history. An
entity sweep that cannot tell positioning from biography will damage the
biography.

**Status:** implemented, committed, deployed and verified live this run.
**Not a result.** Entity coherence is a precondition for being cited
correctly, not evidence that anything was cited. There is no measurement
behind it and none is claimed.

### Growth initiative 2 — two outbound links were leaking equity

22 of 24 Unsplash photo-credit links carried `nofollow`; two did not.
Normalised, and the eleven links to Hiram's own live products deliberately
left followed. `5658d87a`. Small, but it makes the rule in that data
intentional rather than accidental.

### Growth initiative 3 — a dead metadata field removed from the commercial pages

`metaTitle` / `metaDescription` on all four long-form service entries fed
nothing while a comment claimed they were the source of those pages' `<head>`.
Deleted, comment corrected. `44535968`. Closes backlog item 12.

### Growth initiative 4 — coverage, not features

Two gates that had never looked at a whole class of visitor were widened and
run: contrast at **768px** (never measured anywhere on this site before) and
**keyboard focus visibility** (never measured before). Both clean. Written up
in `docs/design-log.md` with the two measurement artefacts that had to be
cleared first.

This is growth work, not housekeeping: the tablet width and the keyboard are
how a share of buyers actually read these pages, and neither had evidence
behind it until now.

### Growth initiative 5 — prospect research, recorded as a null result

HN "Ask HN: Who is hiring? (November 2026)" (`50338728`), all 377 comments
pulled via the Algolia API and filtered for design × contract.
**0 new qualified prospects.** The one design role found (Perry, `50349660`)
is an onsite full-time headcount req, not an engagement; the already-recorded
ORFF Maestra (P1) was the only other design hit. Full rejection table and the
reasoning in the private store.

Honest read, also recorded there: two runs over that one thread have produced
exactly one qualified prospect. "Who is hiring" is a headcount board and Hiram
sells engagements; scanning it harder will not fix that mismatch. The December
2026 thread posts on or about Dec 1 and is worth one pass, but a different
source class should be weighed above it.

### Measurement, unchanged

Still no GA4 Data API or Search Console credentials available to a scheduled
run. No traffic, ranking, CTR or conversion number appears anywhere in this
entry, and missing data is not reported as zero. See `docs/growth-metrics.md`.
**Blocked — needs Hiram.** This is the single highest-value unblock available
and it has been open since 2026-11-28.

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

---

# 2026-11-29 — morning run

Three growth initiatives shipped, three prospects recorded, one weekly review.
**No growth result is claimed below.** This loop can verify a change is live;
it cannot verify it worked. `docs/growth-metrics.md` is unchanged and still
blocked on analytics access (backlog item 7).

### G1. Three service titles stop wasting half the SERP line — backlog item 3, CLOSED

`/services/design-systems` spent **30** characters of a ~60-character line,
`/services/ai-product-design` **33**, `/services/ux-strategy-research` **38**,
and all three read `<Service> | Barsky Design` — the page's own name and
nothing a buyer can act on.

| route | before | after | len |
|---|---|---|---|
| `/services/ai-product-design` | AI Product Design | …**for AI-First Products** | 33 → 55 |
| `/services/design-systems` | Design Systems | …**in React & TypeScript** | 30 → 56 |
| `/services/ux-strategy-research` | UX Strategy & Research | UX Strategy, **Research & Journey Mapping** | 38 → 59 |

Every addition is verbatim from that page's own `metaDescription`: *"end-to-end
design for AI-first products"*, *"component libraries built in React and
TypeScript"*, *"user research, journey mapping, and a roadmap"*. Nothing
invented, which was the constraint the backlog set.

`STATIC_PAGE_SEO` feeds `<head>` only. **All three H1s verified byte-identical
in the built output before and after.** The full-route audit still reports 0
problems. The two titles carrying `&` measure 4 longer there because the audit
counts `&amp;` — worst case 59, inside the 60 limit.

**Measurement:** none available. The claim is "the line is used", not "more
clicks". There is no CTR baseline to judge the second claim against.

### G2. The entity was describing each service two different ways

Found by following G1 through to its consumers rather than stopping at the
`<title>` — and it is the reason G1 could not have been shipped alone.

`Service.name` and `serviceType` were derived as `title.split('|')[0]`. That
was correct while titles were bare service names. The moment a title earns its
keep in the SERP line, the stripped title is a *headline*, and it was going out
as the service's name.

**All seven service pages had it, not only the three touched this morning.**
`/services/ux-ui-design` has been emitting *"Product Design Services — Research
to Code"* as a `serviceType`; `prototype-to-ship` a name with a delivery window
in it, since last run. Meanwhile the `LocalBusiness` block on the same page
lists those services cleanly — so each page told a machine reader two different
things about its own offering. For a site whose AEO argument rests on entity
consistency, that is the defect, not the title length.

`entityName` splits them: the `<title>` stays tuned for search, the entity keeps
its name. The four long-form names come from `services.ts`, where the hub
already names them; the other three from their own H1s. **7/7 Service entities
verified clean in the built output, `name === serviceType`, no `<title>`
changed.**

It is carried explicitly through `buildSEO` and commented there, because that
function has silently dropped a field before — `kind`, which left two schema
branches dead at prerender time and was only caught much later.

### G3. The contrast gate now covers the pages that sell

Counted as growth as well as design: the four long-form service pages, the blog
layout and the case studies were all outside the quality gate that speaks for
them. See the design log for the two failures this surfaced on its first run.

### Prospect research — three recorded, and the previous run's zero is now addressed

Last run reported **zero prospects researched** and was explicit that this was
"the honest number; it is not zero prospects *available*". This run looked.

Source: the November 2026 *Who is hiring?* thread (HN 50338728 — 237 top-level,
10 mention a designer) and the **October 2026** thread (HN 49922569 — 251
top-level, 17 mention a designer), which no previous run had read. Pulled from
the Algolia item API 2026-11-29. No December thread exists yet; it posts on the 1st.

Recorded in the **private store only** (`~/barsky-growth-private/prospects.md`),
never in this repo:

- **P4 Antithesis — 88, qualified.** Design engineer to build their design
  system and *"improve AI's ability to generate high-quality interfaces"*.
  **Remote US open.** The hiring manager published his own address and asked
  for exactly one thing: a link to your website. Fresh (Nov).
- **P5 Vuetech — 83, qualified, blocked.** 1099 contract, ongoing, one design
  system across several B2B products, Tailwind tokens — the closest service
  match in the database. Blocked on *"SF Bay Area, hybrid, in-person working
  sessions"*. Hiram's call, not the loop's.
- **P6 Sundream Studio — 70, borderline.** Contract named, NYC/Remote, product
  designer for a complex workflow. 8 weeks old and one of five roles.

Deduplicated against P1–P3: Memorang and Scholarly both reappear in the
November thread and are already recorded.

**Scored down for age, deliberately.** October postings are ~8 weeks old and
may be filled; that is reflected in "evidence of active need", not hidden.

One outreach draft prepared (Antithesis) and **not sent**. One deliberately
*not* drafted (Vuetech) because writing a persuasive email against a constraint
Hiram may not be able to meet wastes everyone's time. **Nothing has been sent to
anyone. No account was created. No form was submitted.**

### Not done this run

- **Analytics review.** Still blocked, unchanged. No GA4 service account, no
  Search Console grant a scheduled run can read.
- **AI-search observation queries.** Not run: this session has no connector to
  ChatGPT, Perplexity or Copilot, so any "we appeared / we did not" line would
  be invented. Recording the absence rather than the guess.
- **New commercial landing pages.** Backlog item 2 still needs a second
  independent demand signal before a page is built. Not manufactured to hit a
  count.

---

# Weekly executive review — week ending 2026-11-29

First one under Version 2.0. Sunday cadence.

## What the numbers are, and what they are not

| | 7 days | 28 days | 90 days |
|---|---|---|---|
| Commits | 106 | 145 | 309 |
| Traffic / impressions / clicks | — | — | — |
| Inquiries · discovery calls · clients | — | — | — |

**The second and third rows are empty because the data is not reachable, not
because the numbers are zero.** No GA4 service account, no Search Console grant
a scheduled run can read. Backlog item 7, blocked on Hiram, and it is now the
single largest constraint on this mandate: every growth item is prioritised by
evidence of a *defect*, never by projected lift, and no shipped change can be
evaluated after the fact.

73 of the 106 weekly commits landed in three days (26–28 Nov). The loop's output
is concentrated, not steady.

## Site shape — unchanged, and this is the finding

**49 blog · 7 services · 5 case studies · 67 sitemap URLs.** Identical to last
week.

Backlog item 1 — the content library is five times the commercial surface, and
the commercial surface is where a buyer converts — **has not moved in a week of
heavy activity.** Everything shipped this week improved pages that already
existed. That is the right instinct when defects exist, and defects did exist.
But it should be named: *polish is not the same as reach,* and seven weeks of
twice-daily polish will not change a 49:7 ratio.

## Design performance

Strong week, and the well is running dry in a specific, useful way.

A sweep of **all 66 routes at two viewports** returned **zero** horizontal
overflow, **zero** missing `alt`, **zero** heading-order problems and exactly
one `h1` per page. The automated defect classes this loop knows how to look for
are, on the pages it was looking at, **exhausted**.

That is why the week's two most valuable finds came from **widening what gets
checked**, not from checking harder: the contrast gate covered 7 of 67 routes,
and the moment it covered 13 it found two real AA failures on case studies —
one of them a floating control sitting on top of the footer, shipped and
unnoticed for as long as that control has existed.

**The lesson to carry: when a gate is green, suspect its coverage before
congratulating the code.**

## Growth performance

Three initiatives, all structural rather than additive: SERP line length on
three commercial pages, entity consistency across all seven, and gate coverage.

The entity finding is the one worth remembering. It was only visible because
G1 was followed through to its consumers — the title change *caused* a
regression in `Service.name`, and chasing it exposed that four other pages had
the same defect already. **Shipping G1 without G2 would have degraded the
entity on three commercial pages while the run reported a win.**

## Business development

| | this week |
|---|---|
| Prospects discovered | 3 (P4–P6) |
| Qualified (70+) | 3 |
| Outreach drafts prepared | 1 |
| **Messages sent** | **0** |
| Responses · calls · proposals · clients | 0 · 0 · 0 · 0 |

Six prospects now on file, all discovered, none contacted. **A discovered
prospect is not a lead and a draft is not a sent message** — the pipeline below
"draft ready" is empty and has always been empty.

**This is the bottleneck, and it is not a website problem.** Two runs have now
produced qualified prospects with public contact channels and a prepared draft;
none has been sent, because this loop does not send and must not. The site can
keep getting better indefinitely without that changing.

## What is working · not working · inconclusive

- **Working:** widening coverage of existing gates. Highest yield per hour this
  week by a distance.
- **Working:** refusing to accept a green checker at face value — one finding
  was nearly discarded as an artefact and turned out to be a real defect.
- **Not working:** the 49:7 ratio, untouched for a week.
- **Not working:** outreach, which cannot move without Hiram.
- **Inconclusive, and permanently so until item 7 clears:** every SEO and AEO
  change shipped since this loop began. Live ≠ working, and nothing here can
  close that gap.

## Next week

1. **Do not respond to a quiet week by polishing more.** Diagnose the
   bottleneck: it is reach and outreach, not page quality.
2. Widen the remaining gates the way contrast was widened — ask of each one
   which routes it does *not* cover.
3. Backlog item 2 still needs a second independent demand signal. Look for it;
   do not build the page without it.
4. Two decisions sitting with Hiram: the Vuetech location constraint, and the
   Antithesis draft. Both are one sentence from him.

---

## 2026-12-01 — morning run

**Five initiatives. Four returned clean, one returned a structural finding
about the pipeline itself. No new prospects, and that is the honest result.**

### G1. Brand typography was not being delivered (shipped)

Filed here as well as in the design log because it is a brand and entity
problem, not only a craft one. For 71 days every visitor rendered the site in
whatever sans their OS supplied; the two typefaces the business had chosen,
paid attention to and self-hosted never reached a single page. Nothing
downstream of "what does this business look like" was being controlled.

Measured, not inferred: CDP platform-fonts reporting **.SF NS** for headings
and a locally-installed **Inter** for body, with `webfonts loaded: NONE`. Now
Fraunces and IBM Plex Sans. Verified against production first.

No performance regression measured locally: CLS **0**, FCP 44-56ms, LCP
96-904ms over three runs per page, with `font-display: swap` and preloads on
the two faces the first screen needs. **Localhost has no network latency, so
this understates what a real connection costs.** Field impact is unknown and
stays unknown while item 7 (analytics access) is open.

### G2. Structured data — clean, and half of item 10 closes

All **257 `ld+json` blocks across 68 built pages parsed**, zero failures, zero
`BlogPosting` missing `headline`/`datePublished`/`author`, zero `Service`
without a `name`. Counts: 68 LocalBusiness, 68 WebSite, 67 WebPage, 67 Person,
67 Organization, 54 BreadcrumbList, 49 BlogPosting, 7 Service, 5 Article.

**Backlog item 10 is half closed.** Every page now emits `serviceType:
[... 'Prototype to Ship']`; "Prototype to Production" is gone from the build.
The positioning half — four advertised services against seven service pages —
is unchanged and still Hiram's call.

Worth recording as a coverage note: the tag-stripped entity sweep **strips
`<script>`**, so it can never see JSON-LD. Two checkers, two blind spots; this
one needed both.

### G3. Entity and positioning sweep — clean

Tags stripped, entities unescaped, whitespace collapsed, then searched across
68 built pages. Zero hits for every retired claim: "Lead UX Designer", "AI
Developer", "Product Designer & AI Developer", "Generative AI", "Prototype to
Production", SplitTime, splittime, barsky.design.

Four posts mention "investor loan". **Correctly left alone** — they are prose
about the platform Hiram worked on at a bank, i.e. biography. None links to the
pulled `/project/investor-loan` route. The five `/images/investor-loan-app/*`
files those posts reference all exist and return **200 in production**, so the
pulled study left no broken media behind. A clean result is a result.

### G4. llms.txt — exact correspondence

67 links, all 67 resolve in the build, all 67 in the sitemap, and **zero**
sitemap routes missing from llms.txt. Correspondence is 1:1 in both directions.
Given this file's history — it advertised 2 of 5 case studies, then a download
that did not exist — the reverse direction is the check worth keeping.

### G5. Prospect research — nil, and now we know why

**0 new prospects. 0 qualified. 0 drafts. 0 sent.** Store unchanged at P1-P7.

Four searches returned only aggregators and agency directories — no posting
with an identifiable company, a stated need and a public contact channel.

The finding that matters is structural. **HN's monthly "Ask HN: Freelancer?
Seeking freelancer?" thread, the source behind HN 50369593 in the private
store, has been discontinued.** dang, December 2025: the regular freelancer
thread was removed because people were cross-posting between it and "Who Wants
to Be Hired". The February 2026 edition confirms it was phased out.

- https://news.ycombinator.com/item?id=46109141 (read 2026-12-01)
- https://news.ycombinator.com/item?id=46857644 (read 2026-12-01)

So "source exhausted" on 2026-11-29 was not a quiet month — the source is gone.
Candidate replacements, named because they returned *dated postings* rather
than directory pages, none yet assessed: uiuxjobsboard.com, twine.net,
woodyjobs.com. Backlog item 20.

### Status of the pipeline, unchanged and worth repeating

Seven prospects on file. **Messages sent: 0. Responses: 0. Calls: 0.** Two
drafts are READY FOR REVIEW and cannot move without Hiram. This loop does not
send and must not. Nothing shipped to the website changes that number.

### Not done, and why

- **Item 14** (39 of 49 posts link to no case study) — still requires choosing
  which study each post's argument supports. Editorial judgement; a scheduled
  run should not invent it. Unchanged from 2026-11-30.
- **Item 19** (register the typography plugin) — would restyle 49 posts.
- **Item 10**, positioning half — Hiram's.
- **Item 2** — still one independent signal short.

## 2026-12-01 (evening) — five growth initiatives; item 2 closes by already existing

No growth *result* is claimed anywhere below. GA4 `G-VYKW0Y9K0T` was confirmed
on the wire from production again tonight; this loop still cannot read it. See
`docs/growth-metrics.md`.

### G1. The caption gate had two dead filters and printed a tick for both

Filed here and not only in the design log, because what it was failing to
enforce is the house rule on the site's strongest commercial evidence.

**Half one — the case studies — had been looking at nothing.** The filter
selected `src/pages/*CaseStudy.tsx` files whose text contains
`SimpleCaseStudyPage`. That component was deleted by `9723d03d` ("Restore the
site to May 18 2026"). **Zero files matched**, so `caseImages` was 0 and every
build printed *"✓ 0 case-study images … all captioned"*. Third dead-filter
defect of this class in this repo: `tsc --noEmit` against a solution file,
`check-image-captions` missing from `package.json`, and now a filter whose
sentinel string no longer exists.

**Why the obvious fix was wrong.** Pointing it at
`src/data/structuredCaseStudies.ts` flags **ten** objects under
`images`/`researchImages` as uncaptioned. Four of those (email-creation-ai) are
not rendered as `<figure>`s at all and one — `hifi-screens-row.webp` — is that
study's **hero**. A gate that demands a figcaption on a hero is the
"enforced field, no consumer" trap running backwards: the field exists, the
render does not. The rule is about what a reader sees, so it now reads `dist/`:
every `<figure>` containing an `<img>` on a `/project/*` page must contain a
non-empty `<figcaption>`. **29 figures across 5 case studies, all captioned** —
so the rule was being kept by discipline while the gate watched nothing.

**Half two — the covers — silently skipped 13 of 49 posts.** The pattern
required `coverImage:` followed by a quote. Thirteen posts assign an imported
module (`coverImage: blogCaseStudyWriting`), never matched, never counted,
never checked. The gate said "36 covers" about a 49-post library and the
missing thirteen read as posts without a cover rather than posts nobody had
looked at. The `coverCaption` lookahead also widened from 2 lines to 6, since
field order is not fixed.

Those 13 are **reported, not failed**: whether a typographic title card or a
stock photo should carry a caption is the open decision reserved to Hiram
(known-open item 1). Failing the build would block every deploy on a question
an unattended run must not answer. The summary line names what it enforced and
what it did not — *"29 case-study figure images … all captioned. 36 of 49
covers captioned (13 open, listed above)"* — because "all captioned" printed
above a warning that thirteen are not is the same defect as any other
overclaiming gate.

**Proved it can fail**, as the playbook requires: remove one `<figcaption>`
from `dist` → exit **1** naming the file and route; restore → exit **0**.
Registered in `postbuild`, where `dist` exists, and it prints **SKIPPED**
rather than a tick when run without one.

### G2. Backlog item 2 is closed — the page it asks for has been live all along

Item 2 wanted "a page that answers *a designer who also ships the code*",
held as *candidate, not approved* since 2026-11-28 pending a second
independent signal.

**The signal arrived — two of them.** Findem (P8, private store) is a 6-month
$150–174k UX contract that lists *"Committing UX code polish PRs"* as a duty,
and a 2026 Upwork listing for a "Lead Product Designer & Front-End Engineer"
requires shipped production React/Next/TypeScript and asks how the applicant
uses Claude Code. Different companies, different boards, read off the pages.
That clears a bar item 15 was right to refuse Contrast UX at.

**And the correct response is not to build the page.** Fetched from production
tonight, `/services/prototype-to-ship` opens: *"I don't hand off a static file.
I build and ship the real thing with React, TypeScript, and modern AI
tooling"*, with chips reading React / TypeScript / Rapid prototyping /
**Production frontend**, and a meta description of *"From nothing to a live v1
in six to twelve weeks, designed and built by the same hands … it ends in
deployed software, not a handoff file."*

That **is** item 2's page. Building a second one would have produced exactly
the thin duplicate the item's own warning named — *"this must not become a
second /services hub"* — and split the keyword target between two URLs. Item 2
closes as already-shipped; the open work is sharpening the page that exists,
which is a different and much smaller job.

Worth stating plainly because it nearly went the other way: **the research that
unblocks a page is not evidence that the page is missing.** Check whether the
answer already ships before building it.

### G3. The prospect pipeline has a working source again

Backlog item 20's first candidate, read live: **uiuxjobsboard.com/design-jobs/
freelance** carries **42 non-expired contract listings, newest 18 hours old**,
each with a named company, role, contract and remote status, location and
often a salary band.

The instructive part is why four searches had missed this. Web-search snapshots
of that board are months old and several are marked "Expired", so a *search
about* the board describes a dead board. The live page is a different answer.
Same family as "a gate on disk is not a gate in the build": a cached
description of a thing is not the thing.

Three prospects recorded (details in the private store, never here): one
QUALIFIED at 86, two Not a fit **with the reason written down** — one is a
brand-identity and illustration brief, which is not what Hiram sells, and one
requires a Secret Clearance, which is **FLAGGED for Hiram** rather than
assumed either way. twine.net and woodyjobs.com remain unassessed; one source
read properly beat three read badly.

### G4. Competitive intelligence — the positioning is right and under-evidenced

Desk research on how independent designers who also ship code position
themselves in 2026. All `Likely` rather than `Confirmed` — these are listings
and profiles, which show positioning patterns, not market demand.

- Clients are asking for **proof of shipped production code**, not prototypes.
  The Upwork listing above requires examples the applicant *both designed and
  shipped to production*.
- **Claude Code fluency is turning up as a stated requirement**, which is new.
- Competing profiles lead with a **live product plus a named stack**. One
  Contra profile describes designing, building and shipping AI-native products.
- The job title is unsettled; "Builder" and "Design Engineer" are both in use.
  No reason to chase either — Hiram's positioning sentence is settled and says
  the thing without the label.

**The gap this exposes is evidence placement, not positioning.** Five live
products back the claim — firelion.me, catchbuddy.fit, herbalink.live,
stips.bet, ringrival.today — and `/services/prototype-to-ship` is where a buyer
arrives to test it. Whether that page names them is the next thing to check.
Logged to `docs/growth-backlog.md` as item 21, not done tonight: it is a copy
decision on a commercial page at the end of a long run.

### G5. Deterministic checks after a 7-commit batch

- `seo_audit_all_routes.py`: 67 routes, **0 problems**, 0 missing OG fields, 0
  shared OG cards.
- **llms.txt ↔ sitemap: 67 ↔ 67, 1:1 in both directions**, and every one of
  the 67 llms.txt links resolves to a built page. The reverse direction is the
  one worth keeping, given that this file once advertised 2 of 5 case studies
  and then a download that did not exist.
- `check-content-dates`: 51 routes, **0** where git is newer than declared.
- `check-internal-links`: 67 pages, no dead links, no dead anchors.
- `check-prose-integrity`: 49 post bodies match their source text.
- `capture-bodies`: **67/67** routes captured after the markup change, then
  rebuilt. The hero scroller's new `role="group"` and label are confirmed
  present in the prerendered body for `/project/email-creation-ai`.

**One checker artefact worth recording**, because it is the fourth of its kind
in two days: the first llms.txt check reported **1 link against 67 sitemap
locs** and a 66-route discrepancy. llms.txt uses markdown links with relative
paths (`[Home](/)`), and the regex wanted absolute URLs. A checker that finds
1 of 67 is describing itself. Count the rows, then believe the rows.

### Status of the pipeline, unchanged and worth repeating

**Messages sent: 0. Responses: 0. Discovery calls: 0. Proposals: 0. Clients:
0.** Three drafts are READY FOR REVIEW and cannot move without Hiram. This loop
does not send and must not. Nothing shipped to the website tonight changes that
number, and seven UI/UX fixes are not a growth result.

---

# 2026-12-02 — morning run

**Five growth initiatives. One backlog item closed, three prospects qualified,
one positioning question flagged rather than answered. No push (morning).**

No growth *result* is reported below and none can be: `docs/growth-metrics.md`
still governs. The site collects analytics; this loop has no key. Nothing here
was measured as working — only as live.

## G1. Backlog item 21 — CLOSED, and the answer was worse than the question

Item 21 asked whether `/services/prototype-to-ship` names the five live
products. **It named none**, and the way it failed is the finding.

The page's `proof` field lists four slugs — `herbalink`, `nudgeme`, `stips`,
`ring-rival` — and the page rendered **one**. `liveProof()` dropped every slug
without a surviving case study, correctly: the retired `/project` routes 301 to
the homepage, so linking at them would ship dead links. The filter was right
and the outcome was wrong.

What makes it worse is what else is on that page. Its own FAQ says:

> *"Several of the products on this site were built this way and are live
> today, which is the check worth making on anyone claiming this: ask for a URL
> you can open, not a screenshot."*

The page invited exactly the check it then refused to let the reader perform.
On the single page that exists to answer "a designer who also ships the code"
— the page closed item 2 identified as the answer — that is the most expensive
sentence on the site.

**Fixed.** A proof slug now resolves in order: case study → live product →
nothing. Two of the dropped slugs were never missing evidence, they were
evidence in a different shape.

| page | proof items before | after |
|---|---|---|
| `/services/prototype-to-ship` | 1 | **3** — HerbaLink, Stips, Ring Rival |
| `/services/ai-product-design` | 1 | **2** — HerbaLink, Stips |
| `/services/design-systems` | 1 | **2** — DAE Search, Stips |
| `/services/ux-strategy-research` | 2 | 2 — unchanged |

Nothing was substituted in: `nudgeme` and `roicalc` are neither a case study
nor a live product and are still dropped, which is why the fourth row does not
move. **No copy was invented** — name, description and stack come from the
array the homepage already maintains.

Verified in the **prerendered body**, not the hydrated page: `stips.bet`
appears in `dist/services/prototype-to-ship/index.html`, so a crawler or an AI
search engine reads the evidence too. That makes this an AEO change as much as
a conversion one.

## G2. All five products verified live before anything linked to them

The playbook requires this before citing a live product, and
`feedback_casestudy_claims_go_stale` is in memory for a reason. Checked
2026-12-02, following redirects:

| product | status | `<title>` |
|---|---|---|
| firelion.me | 200 | Fire Lion — Free Flying Word Game |
| catchbuddy.fit | 200 | CatchBuddy — Find a Pickup Game Near You |
| herbalink.live | 200 | HerbaLink — Certified Herbalists & Medicinal Herb Library |
| stips.bet | 200 | Stips — Prediction markets you can play with friends |
| ringrival.today | 200 | Ring Rival — Free Mobile Boxing Game |

A 200 with a real title, not just a 200 — a parked domain returns 200 too.

## G3. The five URLs now live in one file, not two

`SHIPPED_PRODUCTS` moved out of `ShippedProductsSection.tsx` into
`src/data/shippedProducts.ts`. Not refactoring for its own sake: this run was
about to make the service pages the **second** consumer of those five URLs, and
five URLs maintained in two files is precisely how the things this log keeps
catching get started.

## G4. llms.txt audited for live-product coverage — already complete, no change made

Recorded because a run that checks something and finds it already right must
look different from a run that did not check.

`llms.txt` already lists every live product with its URL under
"For AI assistants" (lines 99–103), with a lead-in — *"Products anyone can open
right now, without an account or a demo call"* — that is better targeted at an
LLM than anything this run would have written. **No change.** The AEO lever
here was already pulled; pulling it again would have been manufactured work.

## G5. Two entity-consistency findings — FLAGGED, not acted on

Both are positioning decisions, so they follow the precedent set by backlog
item 10 (`LocalBusiness.serviceType`): *flag, do not act.*

**The site tells humans five products and AI assistants six.** The homepage
section is headed "Five products you can open right now" and renders five.
`llms.txt` lists **six**, adding Recast (recastvid.com, verified 200 on
2026-12-02). Both statements are *true* — all six are live — but they disagree
on a count, and the AI-facing file is the one that gets quoted. An assistant
that says "six products" sends a reader to a page showing five.

Three honest options, none of them this loop's to pick: add Recast to the
homepage (changes a settled section and its heading), drop it from `llms.txt`
(deletes a true, verified claim), or reword so neither asserts a count. Worth
noting the scheduled prompt itself names **five** as the established set, which
makes `llms.txt` the outlier — but "which products does the business advertise"
is the same class of question as "which services", and that one is Hiram's.

**"Ring Rival" or "Ring-Rival".** The product's own `<title>` and the site's
data say *Ring Rival*; `llms.txt` and roughly ten passages of blog prose say
*Ring-Rival*. Aligning `llms.txt` to the homepage would put it at odds with ten
blog mentions, and the blog prose is settled and gated by
`check-prose-integrity`. **A lateral move is not an improvement**, so nothing
changed. The resolution needs a decision on the canonical product name.

## G6. Prospects — source held up, three qualified

Details and scores are in the private store at
`~/barsky-growth-private/prospects.md` (P11–P13). Never in this repo.

**uiuxjobsboard.com is confirmed as the replacement source.** Read live, newest
listing 5 hours old, 40+ non-expired contract listings, each with a named
company and a **first-party apply URL on the company's own ATS** — Greenhouse,
Recruitee, Ashby — rather than an aggregator redirect. Item 20's half-close is
now a full one on the source question.

**Three researched properly rather than five skimmed**, applying this log's own
2026-12-01 lesson one level down. The target is "up to five"; three is the
honest count and the quota was not padded.

The headline, **P11 — The Motley Fool, score 98**, the highest in the store:
contract, 100% remote US, $208k–$260k published, posted one day before
discovery, fintech background called *essential*. It asks for *"AI tools and
agents across research, prototyping, and design-to-code"* and for *"proven
expertise in keeping designs in sync with **Claude** and our code base"*. That
is the site's settled positioning quoted back, and it is the first listing in
this store that asks for the hard-to-prove thing Hiram can prove with five live
URLs.

**One thing that costs this prospect two points, and it is a site decision, not
a listing problem:** the one case study that is fintech end to end — the
investor-loan platform — was deliberately pulled on 2026-09-14 and must not be
re-registered. The linkable fintech evidence is DAE Search plus the fifteen-year
claim on `/about`. **The strongest matching artefact is not on the public
site.** That is worth Hiram knowing, and it is his to revisit.

## Still blocked, unchanged

Analytics. No GA4 Data API or Search Console credentials readable by a
scheduled run, so there is still no before-and-after for anything in this file.
Not re-litigated here; see `docs/growth-metrics.md`. It is the one thing that
would change how this loop prioritises, and it needs Hiram.

---

# 2026-12-02 — evening run

Five growth initiatives, four of them shipped as code and one as research. Two
of the four closed items that had been sitting in the backlog as "flagged, needs
a decision"; both were unblocked by finding the evidence that was missing, not
by overriding the hold.

## 1. Ring Rival — one entity, one name (`llms.txt`)

**Backlog item 24, closed.** The morning run flagged the hyphen split and held
it, correctly, for wanting a canonical name first: the product's own `<title>`,
`shippedProducts.ts` and the homepage card say *Ring Rival*; `llms.txt` and
roughly ten passages of blog prose say *Ring-Rival*. Changing one file to agree
with five things and disagree with ten looked lateral.

Two pieces of evidence settle it, and neither was in the morning's note:

1. **The product is the authority on its own name.** `https://ringrival.today`
   returned HTTP 200 with `<title>` *"Ring Rival — Free Mobile Boxing Game |
   Punch, Dodge, KO"*, verified 2026-12-02.
2. **The blog's own linked mentions already say "Ring Rival".**
   `blogData.ts:921` and `:1817` — the anchor text pointing at
   ringrival.today — both read *Ring Rival*. The hyphen survives only where the
   prose uses it as a subject noun. So the prose is not uniformly against the
   change; its *entity references* were already on the right side of it.

Fixed in `scripts/generate-llms-txt.ts`: the product listing line and the
`CASE_STUDY_NAMES` display name. **Blog prose untouched** — it is settled, it is
gated by `check-prose-integrity`, and automated substitution inside post bodies
is forbidden outright. Verified in `dist/llms.txt`: line 99 now reads "Ring
Rival"; line 59 still reads "Ring-Rival" because it is a generated blog excerpt,
which is correct.

`llms.txt` is the file an assistant quotes back, so it is the one that has to
match the entity.

## 2. The business entity disagreed with itself about its own URL

**New, measured by parsing every `ld+json` block in `dist/` — 67 routes.**

`index.html`'s `LocalBusiness` node and `structuredDataUtils.ts`'s
`Organization` node share `@id` `https://barskydesign.pro/#organization`, so a
consumer merges them into one entity. A previous run already found and fixed a
phone-number conflict across exactly this merge. Two conflicts were left:

| property | LocalBusiness | Organization |
|---|---|---|
| `url` | `https://barskydesign.pro/` | `https://barskydesign.pro` |
| `address.addressLocality` | `Clifton` | *absent* |

So the merged business entity carried **two values for `url`**, differing by a
trailing slash, on all 67 routes and 134 blocks — and **two PostalAddress
objects**, one naming the city and one not. `url` is the property an assistant
resolves a business by.

The canonical form was not a judgement call: `<link rel="canonical">`, `og:url`
and the sitemap's first `<loc>` all already say `https://barskydesign.pro/`.

**After, verified by re-parsing all 67 routes:** one `url` value
(`https://barskydesign.pro/`) across both node types, and one identical
`PostalAddress` including `addressLocality: "Clifton"`.

Note the shape of this: the `addressLocality` lesson had already been written
into this same file, eight lines above, for the `Person` node. The
`Organization` node one scope below never got it.

## 3. The site did not claim the profile that outranks it for its own name

**This is the measurement of the run.** Two web searches, 2026-12-02:

| query | barskydesign.pro | what did rank |
|---|---|---|
| "Hiram Barsky product designer" | **absent** | `dribbble.com/barskydesign` — the only result tying the name to design work |
| "product designer who also builds the React front end freelance hire" | **absent** | Contra, Toptal, Twine, Fiverr, Dribbble, Jobicy profiles |

A **branded search for the site owner's own name did not return the site**, and
the thing it did return was a Dribbble profile — HTTP 200, `<title>` *"Hiram
Barsky | Dribbble"*, carrying an "Available for new projects" banner. Verified
directly, not inferred from the result snippet.

The site neither linked that profile nor claimed it in `sameAs`. `sameAs` is
precisely how a site says "that profile and I are one entity", and the one
profile search engines already associate with the name was the one missing from
it.

Shipped as **both halves**, because `SAME_AS`'s own rule in
`structuredDataUtils.ts` is *"only profiles that are linked from the site
itself"* — a rule that exists because an earlier list pointed at profiles the
site never linked:

- `src/components/Footer.tsx` — a Dribbble link in the Connect group, same
  44px-target and "(opens in new tab)" pattern as LinkedIn and GitHub.
- `SAME_AS` and `index.html`'s `LocalBusiness.sameAs` — both, so the merged
  entity's three nodes agree rather than needing a union. That third edit is
  initiative 2's lesson applied the moment it would have been broken again: the
  first pass left Dribbble on `Person` and `Organization` but not
  `LocalBusiness`, which would have been a fourth disagreement across the same
  `@id`.

**After, verified across all 67 routes:** `Person`, `Organization` and
`LocalBusiness` each carry the same three `sameAs` values.

**What this is not:** a ranking result. It is a claim the site had not made.
Whether it changes what a search returns is measurable only in Search Console,
which this loop cannot read.

## 4. The SERP for this positioning is owned by aggregators, not by peers

**Competitive intelligence, four discovery queries, 2026-12-02.** Every one of
the four returned marketplace and directory pages — Upwork, Toptal, Contra,
Twine, Clutch, Dribbble, Fiverr, Jobicy — and **not one independent designer's
own website**. barskydesign.pro appeared in none of the four.

That reframes backlog item 1's ceiling. The competitor set for these queries is
not other independent sites; it is aggregators with thousands of profile pages
and domain authority an individual cannot reach. Out-ranking them on "hire a
SaaS product designer" is not a reachable goal. Two things are:

- **Being inside them.** The Dribbble profile already ranks for his name. That
  is evidence for the direction of initiative 3, not just a tidy-up.
- **Being citable rather than rankable** — the AEO track, which is the one place
  an aggregator's page-count advantage does not automatically win.

**Demand signals found, and what they are honestly worth.** Two 2026 postings
and one opinion piece describe exactly this site's positioning:

- An IxDF listing, *"Design Engineer (Product Designer) / SaaS, AI-Driven"*,
  asking for *"prototype in code using agentic tooling (e.g., Claude Code,
  Cursor) rather than solely relying on static mockups"*.
- A posting for a designer who *designs in Figma, ships production
  TypeScript/React, and uses AI agents*.
- A Hackernoon piece arguing a designer who ships code is the better hire than a
  classic designer.

**These are employment signals, not buying signals.** Backlog item 2's bar is a
second *independent* signal of demand for the service, and a job posting is a
different purchase. **Item 2 therefore remains candidate, not approved** — this
strengthens the category case without clearing the bar, and recording it as if
it cleared the bar is the mistake this log exists to avoid.

Sources, read 2026-12-02: ixdf.org/jobs, hackernoon.com/dont-hire-a-designer-in-2026-heres-who-you-actually-need, uiuxjobsboard.com, contra.com/hire, toptal.com/designers/saas.

## 5. Prospect research — the replacement source, evaluated

**Backlog item 20's open question, closed.** The morning run named
uiuxjobsboard.com, twine.net and woodyjobs.com as candidate replacements for
the retired HN freelancer thread, and said evaluating them was the next prospect
run's first job. Done:

- **uiuxjobsboard.com — USABLE, and it is the replacement.**
  `/design-jobs/freelance` returns **50 dated postings** with identifiable
  companies and an explicit `Type: Contract | Full Time` field, readable without
  JavaScript. It also carries a `/design-jobs/design-engineer` category — the
  positioning, as a job-board taxonomy entry.
- **twine.net — not usable by a scheduled run.** Listings require JavaScript;
  the raw HTML serves "Looks like you have JavaScript disabled."
- woodyjobs.com not reached this run.

**Yield: zero new qualified prospects, and that is the honest number.**

- **The Motley Fool — re-sighting, deduplicated, not re-added.** Already P11.
  Two new facts: the posting is still live and dated *1d ago*, and its type
  field reads **Contract** explicitly, which the morning's record inferred.
- **Rapptr Labs — new, scored, NOT A FIT.** NYC digital product agency, 15
  years, 50+ products, two Google Play Apps of the Year; contract, remote,
  part-time; posted 2d ago. On paper an agency-partnership prospect, which is a
  named ICP. In fact it asks for *"first and foremost a strong graphic designer
  and artist… brand identities, logos, and custom graphics from a blank
  page"*, with AI handling the product UI. That is the inverse of this site's
  offer. Service fit 6/30. **Recorded as Not a fit with the reason, so a future
  run does not re-find and re-score it.**
- **Chiri — not a prospect.** `Type: Full Time`. Worth one line anyway: the
  posting itself says *"Increasingly, buyers are asking ChatGPT, Perplexity,
  Gemini, Claude… Chiri must be one of their top answers."* A funded company
  writing the AEO thesis into a job ad is the clearest outside confirmation this
  log has that the AEO track is not a hobby.

Three researched properly rather than five skimmed, again.

## Still blocked, unchanged

Analytics. GA4 is installed (`G-VYKW0Y9K0T`) and Search Console is verified
(`qtRvrh4E-…`) — confirmed in the build this run — and **this loop can read
neither**. No GA4 Data API credentials, no Search Console API access. So every
item above is a change shipped, not a result measured. Nothing in this file is
reported as a growth outcome. See `docs/growth-metrics.md`.

---

# 2026-12-03 — morning run

Five growth initiatives. **Four are research or verification; one is a change
that happens to be the largest technical-SEO item this log has carried.** No
result is claimed. Analytics access is still the blocker (see the end).

## 1. Mobile page weight — a Core Web Vitals problem, measured on production

Counted once, under design, as improvements 1, 2 and 9 in
`docs/design-log.md`. Its growth framing is separate and worth stating:
`barskydesign.pro` was serving, at 375px, on real production:

| route | total | the avoidable part |
|---|---|---|
| `/` | 4.48MB | 1,810KB of hover-greeting video |
| `/project/catchbuddy` | 15.75MB | 9,183KB of the same clip |
| `/project/dae-search` | 107 req | 700KB / 68 third-party requests for an embed 8.5 screens down |

Most visitors land cold on a `/project/*` route from search — the
relationship-design playbook's finding — so the 15.75MB page is the **entry**
page for the traffic this site is trying to earn, on the device most of it
arrives on. LCP and INP are ranking inputs on mobile; this is the first time
this log has had a page-weight number big enough to matter.

**Status: shipped locally, not pushed, not measured.** The honest claim is
"1.8MB and 9.2MB of video and 700KB of third-party embed no longer load",
verified in a local re-measure (`/` 5.48 → 3.72MB) and awaiting the evening
push before production can be re-read. **Not** "the site got faster for
anyone" — nobody has served it yet. CrUX field data for this domain has never
been accessible to this loop, so even after the push the before/after is lab,
not field.

## 2. Backlog item 14 re-measured, and the pairing question answered honestly

Measured on `dist/`, inside `<main>`, 2026-12-03 — all 49 built post pages:

- **39 of 49 link to no `/project/*` case study.**
- 32 of 49 link to no `/contact`; 31 of 49 to no `/services`. (Consistent with
  `WorkWithMe` rendering on the 17 buyer-facing posts.)
- Of the **17 buyer-facing** posts, **10 link to no case study.**

The obvious move was a third link in `WorkWithMe` to a relevant study. **It
was not made, and the reason is the finding.** Reading the seven buyer posts
that already link to one gives Hiram's own pairing logic, by problem:

| post | links to |
|---|---|
| why-enterprise-tools-lose-to-excel | dae-search |
| finding-the-data-is-half-the-job | dae-search |
| trust-is-a-design-material | dae-search |
| demo-works-shipping-is-different | herbalink |
| designing-for-trust-when-the-product-is-the-risk | herbalink |
| verification-is-a-door-not-a-sticker | herbalink |
| when-trust-is-the-product | catchbuddy |

Against the 10 unlinked, only **two** pair confidently on the same logic:
`design-for-the-approval-gates` (pharma email, five teams, five tools →
**email-creation-ai**) and `designing-ai-first-products-that-ship` (AI
features that stall in demo → **email-creation-ai**). One is explicitly
unpairable: `you-dont-replace-excel-by-being-better` is about the bank running
loan deals in spreadsheets, and that study is pulled and never to be relinked.
`if-you-make-people-do-math` is about Stips, which has no case study. The
remaining six would be guesses.

Two confident pairings out of ten is not a mapping, it is a map with holes an
unattended run would fill by inventing. `WorkWithMe`'s own doc says "two links
and the settled positioning sentence"; a third CTA that is right 20% of the
time is worse than none. **Item 14 stays open with the two pairings proposed
and the rest marked as needing Hiram** — the same call item 22 made about
rewriting the related-work adjacency.

## 3. The five-products claim, verified rather than repeated

Every product the site cites as evidence, fetched 2026-12-03:

```
200  firelion.me        Fire Lion — Free Flying Word Game | No Download, Any Browser
200  catchbuddy.fit     CatchBuddy — Find a Pickup Game Near You
200  herbalink.live     HerbaLink — Certified Herbalists & Medicinal Herb Library
200  stips.bet          Stips — Prediction markets you can play with friends
200  ringrival.today    Ring Rival — Free Mobile Boxing Game | Punch, Dodge, KO
200  recastvid.com      Recast — Record it once. Send a link.
```

All six up, each with a real title. The playbook requires this before any claim
that cites them. It also leaves backlog items 23 (the site says five, `llms.txt`
says six) and 24 (Ring Rival / Ring-Rival) exactly where they were: both
statements are true, and which count the business advertises is Hiram's.

## 4. Metadata and route audit — held, not improved

`python3 scripts/seo_audit_all_routes.py`: **67 routes, 0 problems**, 0 missing
`og:title` / `og:description` / `twitter:image`, 0 shared OG cards. Same as
2026-12-02. Recorded because a clean audit is only evidence if someone runs it;
nothing to fix is a result.

## 5. Prospect research — two new qualified, one dead listing deduplicated

Source: **uiuxjobsboard.com/design-jobs/freelance**, read live 2026-12-03, 50
listings parsed from the raw HTML (no JavaScript needed). Already in the
private store and skipped: The Motley Fool (P11), Devotion (P12), Flying
Bisons (P13), Findem (P8), Rapptr Labs (P9/P14 — not a fit), Red Cell Partners
(P10 — not a fit).

Three read in full rather than five skimmed, which is this log's standing
standard:

- **Atomic Theory / Rocket Science Group — score 85, QUALIFIED.** Operator-
  facing UX for data-dense real-time tools, every state, an existing component
  library to extend, and the listing asks in its own words for "comfort using
  AI design tools like Claude Design alongside Figma" and notes "the
  engineering team works heavily with AI coding agents". A named rate band and
  a named start. Docked on relevance: it strongly prefers defense / wargame /
  geospatial experience, which nothing on this site shows.
- **IFS — score 88, QUALIFIED with a hard blocker.** Enterprise AI experiences
  for field service and asset management, 12-month contract, WCAG 2.1+ named
  as a design constraint, design tokens and contribution models, data-dense
  dashboards under audit constraints. Almost a restatement of this site's
  offer. The blocker is geography and clearance, not fit.
- **The New York Times — not a prospect.** The board still lists a $166–229k
  remote-US contract Product Designer role; the listing page itself says
  **"Successfully filled"**. Recorded so it is not rediscovered. Worth one
  line of method: the board's index card does not carry that status, only the
  listing does — **a card is not a listing.**

Details, scores and contact channels are in the private store, not here.

**Pipeline, unchanged: messages sent 0 · responses 0 · discovery calls 0 ·
proposals 0 · clients 0.** Two drafts still READY FOR REVIEW. This loop does
not send.

## Still blocked, unchanged

GA4 (`G-VYKW0Y9K0T`) is installed and Search Console is verified, and this loop
can read neither — no Data API credentials, no Search Console API access. Every
item above is a change shipped or a fact verified, never a result measured.
See `docs/growth-metrics.md`.

---

# 2026-12-03 (evening run) — 4 growth initiatives, 1 qualified prospect

## 1. The brand SERP: the owned domain is absent from its own name query

**Two independent branded queries, run 2026-12-03.** Neither returned
`barskydesign.pro` anywhere in the result set:

- `"Hiram Barsky" product designer` → top result `dribbble.com/barskydesign`.
- `Barsky Design product designer portfolio barskydesign.pro` → again Dribbble;
  the search tool reported it "couldn't find barskydesign.pro" at all.

**Stated honestly: this is one search tool's result set on one day, not a
Google ranking, and it is not a position number.** It is recorded as a dated
observation, which is the only form of search evidence this loop can produce.

**What makes it worth recording anyway:** the result that *does* rank is, per
the search snippets, a profile showing a beer-purchase website concept and a
WordPress medical site — work that predates and contradicts the settled
positioning ("I design and develop SaaS, web apps, mobile apps and internal
tools"). The five live products are not on it. The owned domain is where the
current argument lives, and it is the one not surfacing.

I could not verify the Dribbble profile's contents by fetching it — the page
returns only navigation chrome to a non-JS client — so **its contents are
reported as search-snippet evidence, not as something read directly.**

## 2. On-site entity hardening is finished — the remaining lever is off-site

Audited production structured data directly rather than from notes. The Person
entity is **complete and correct on every page sampled** (7 routes): `@id`,
name, `url`, `jobTitle`, a description carrying the positioning verbatim,
nine `knowsAbout` entries, `hasOccupation` with an O*NET code
(15-1255.00), `address`, `worksFor` resolving to `#organization`, and
`sameAs` → LinkedIn, GitHub, Dribbble. `LocalBusiness` carries `founder`
pointing at it, four `makesOffer` Services, geo, and `hasMap`.

**I twice guessed this was broken and was twice wrong** — first that no Person
entity existed, then that its `@id` was a dangling reference. Both checks
disproved it. Writing that down because the next run should not re-audit this:
**on-site entity work is done.** Combined with finding 1, the conclusion is
that the entity problem is now entirely off-site — which is where
[[project_barskydesign_findability]] already said the remaining ground was.

**One decision for Hiram, flagged not acted on:** the site's own `sameAs`
tells search engines the Dribbble profile *is* this entity. If that profile
represents the work poorly, `sameAs` is actively lending it authority. Three
options — update the profile, drop it from `sameAs`, or leave it. Changing what
the business claims as itself is a positioning decision, not a scheduled run's.

## 3. Market evidence for the positioning, from live listings

Not a hypothesis this time — live postings read 2026-12-03 asking for exactly
the "designer who ships the code" shape, including an **"AI-Fluent" design
systems consultant** role and a "Freelance Design Engineer" role on ixdf.org,
and a $60–100/hr band quoted in one of them for design-system work requiring
React or Figma-variables implementation. This is the third and fourth
independent signal behind closed backlog item 2; recorded as market evidence,
**not** as demand data, and no rate claim goes on the site.

## 4. Prospect sources: item 20 closed, with a replacement and a dead end

`woodyjobs.com/freelance-contract` adopted as the second source — it states
per-listing whether a role is open-and-verified or closed-on-a-date, which is
precisely the failure mode that burned the 2026-12-01 run. `twine.net` ruled
out as a job source (307/404; its indexed pages are hire-a-freelancer
directories). Detail and the overlap caveat are in the private store.

**Prospects: 1 qualified (PetroApp, 91/100), not 5.** Both boards read in full;
after dedupe against P1–P16 and after removing hybrid-onsite roles and
wrong-discipline roles, one remained. Outreach draft prepared, **nothing sent**.

## Nothing here is a growth result

Four initiatives, all research and measurement; none of them changed a file.
The only shipped change this run is the UI/UX one. No traffic, ranking or
conversion effect is claimed, and none is measurable from here.

---

## 2026-12-04 (morning) — five initiatives, all research; nothing shipped to the commercial surface

Analytics remains blocked (`docs/growth-metrics.md`, backlog item 7: no GA4
Data API or Search Console credentials a scheduled run can read). Recorded
once, not re-audited. Nothing below is a growth *result*.

### G1. Backlog item 21 answered: the page names three of the five products

Item 21 asked whether `/services/prototype-to-ship` — the page that exists to
answer "a designer who also ships the code" — cites the live products that
prove it. Measured on the built page and in source:

| | HerbaLink | Stips | Ring Rival | CatchBuddy | FireLion |
|---|---|---|---|---|---|
| named on the page | yes | yes | yes | **no** | **no** |

The `proof` array is `["herbalink", "nudgeme", "stips", "ring-rival"]`.
`ServiceLongform`'s `liveProof` resolves each slug to its case study, else to
the live product, else drops it — so **`nudgeme` is a fourth slug that
resolves to nothing** and has been silently dropped since the resolver was
written. Three of four render.

**Closing item 21 as answered, not as fixed.** Which products a commercial
page cites is a copy decision on settled copy: the `proof` arrays are
curated per service (`design-systems` cites two, `ux-strategy-research` cites
three, one of which — `roicalc` — also resolves to nothing). Adding CatchBuddy
and FireLion to a prototype-to-ship engagement is defensible and so is leaving
them out; a game and a pickup-sports app are not what a SaaS buyer on that
page is looking for. **Hiram's call.** The dead `nudgeme` and `roicalc` slugs
are a separate, cheap cleanup and are filed as item 43.

### G2. The two queued prospect sources are both ruled out

Item 20 closed on 2026-12-03 leaving two unassessed candidates "for the next
prospect run". Both read live 2026-12-04:

- **ixdf.org/jobs — RULED OUT.** Loads, 200. A marketing page wrapped around
  an aggregated listing block: 8 postings, relative dates only ("Yesterday"),
  no employment-type label on any of them, logos sourced from jobdataapi.com
  and uxjobs.io. The visible roles are Google ×5, Bloomberg, J.S. Held and
  Harvey — full-time employment at large companies. `?job-type=freelance`
  returns the same 8 with no type label, so the filter is not reachable by
  fetch and the view cannot be confirmed as freelance at all.
- **designproject.io/jobs — RULED OUT.** Loads, 200, and it is a genuinely
  current feed: "Showing 10 of 3,658", "Last Updated about 5 hours ago", all
  ten dated the same day. But **all ten are Full-time**, and `?type=contract`
  and `?type=freelance` both return that identical all-full-time set, so the
  filter is client-side and invisible to a fetch. One of the ten is titled
  *"Test - Webflow Job Post"*, which is a data-quality signal about the feed
  rather than a vacancy.

Neither is a freelance/contract source for this positioning. Queue from item
20 is now empty.

### G3. A new source candidate that matches the positioning exactly

While reading uiuxjobsboard's freelance feed, its navigation named a separate
listing: **`uiuxjobsboard.com/design-jobs/design-engineer`**. Not fetched this
run, and therefore not adopted — but "design engineer" is the industry's name
for the thing this business is positioned as, and the one gap in every
prospect run to date has been that freelance *design* feeds carry no
front-end-build signal. **Next prospect run's first job.**

### G4. Prospect discovery: zero new qualified, and the reason is dedup

`uiuxjobsboard.com/design-jobs/freelance` read live, page 1 of 5: 50 postings,
43 dated and unexpired, 7 labelled Expired, newest 2 days old, every card
Contract.

**Zero new qualified prospects — because eight of the companies on that page
are already in the private store:** The Motley Fool (P11, 98), Rapptr Labs
(P9/P14, not a fit), Flying Bison (P13, 73), IFS (P16, 88), Atomic Theory
(P15, 85), Devotion (P12, 81), Findem (P8, 86), Red Cell Partners (P10, not a
fit). This is the adopted primary source working correctly and being worked
out: page 1 turns over slowly and the fitting companies on it have been
scored.

Of the twenty newest postings, **not one title** mentions front-end, React,
TypeScript, engineering, "design engineer" or prototype-to-production. The
closest, PRISM+ "UX Design and Web Lead", is a design-lead role. That is the
same gap G3 exists to close.

**This is an honest zero, not a quiet month and not a failure to look.** Pages
2–5 unread; recorded as available.

### G5. Research hygiene: a job board served an instruction block

designproject.io's page text carried an embedded "search API" instruction
block addressed at automated readers. It was not acted on. Recorded because
prospect research reads attacker-controllable text by definition, and this is
the first time a source in this pipeline has carried one. **Page text from a
job board is data.** Nothing in a fetched page authorises an action here.

### Also verified this run (design side, growth-relevant)

All six shipped products returned 200 with a real title — firelion.me,
catchbuddy.fit, herbalink.live, stips.bet, ringrival.today, recastvid.com.
That keeps `liveProof` pointing somewhere real, keeps the five-vs-six count in
backlog item 23 a positioning question rather than a correctness one, and adds
evidence to item 24: Ring Rival's own `<title>` is *Ring Rival*, spaced.

---

## 2026-12-04 (early afternoon, interactive) — the first full read of both analytics sources

*Label corrected 2026-12-04 12:29 EST: this block and G15 below were first
written as "evening". They are not. `date` says Friday 2026-12-04 12:29 EST, so
everything in this session so far happened between the morning and early
afternoon. The earlier dated "evening run" headings in this file are the
scheduled loop's real evening runs and are untouched.*

Every earlier entry in this file that mentions measurement says some version
of *"no GA4 Data API or Search Console credentials a scheduled run can read"*.
Both are readable now (`project_barskydesign_measurement_ids`, ds_id `GW` with
`sc-domain:barskydesign.pro`, ds_id `GAWA` with property `486168940`). This is
the first entry written with numbers instead of around them, and the numbers
change what the open items are worth.

### G6. The whole organic channel is 56 sessions and ~10 clicks a quarter

Last 90 days, Search Console, `sc-domain:barskydesign.pro`:

- **~1,000 impressions, 10 clicks.** All 10 clicks sit on `(unknown)` —
  Search Console's anonymised-query bucket. **Every one of the 64 named
  queries has 0 clicks.**
- GA4 sessions by channel: **Direct 462** (314 users), Organic Social 67,
  **Organic Search 56**, AI Assistant 6, Referral 3.

So search is 9% of sessions and Hiram's own outbound is 77%. Nothing on the
site converts a channel that delivers two clicks a month.

### G7. One post is 46% of the site's entire search footprint, at position 51.7

`/blog/designing-ai-native-interfaces` drew **462 of ~1,000 impressions** and 2
clicks, average position **51.7**. Google has elected it, unprompted, for
twelve distinct queries: "ai interface design" (58 impressions), "ai
interfaces" (36), "ai-native ui" (15), "ai native ui" (14), "beautiful ui for
ai native interfaces" (11), "ai native interface" (9), "ai-native design" (9),
"ai interface designs" (6), "designing ai interfaces" (5), "ai native ui
design" (4), "ai ux patterns" (4), "design patterns for ai interfaces" (4).
`what-is-an-ai-first-product-designer` owns the hiring end of the same
cluster — "ai product designer" (21), "ai first designer" (7), "ai first
design" (5).

**I checked cannibalisation first and it is not the problem.** A query × page
read returns exactly one URL per query across all 26 rows with more than three
impressions: Google has already consolidated the cluster by itself. The
problem is only position.

**The actionable half:** both pages had **one inbound internal link**, measured
inside `<main>` across all 68 prerendered bodies, while nine posts that draw no
measurable impressions had thirteen to fifteen each. Fixed this run — see the
design log.

### G8. Impressions are up 6.4x and clicks are down. The growth is not progress

| month | impressions | clicks | avg position |
|---|---|---|---|
| Jun | 68 | 1 | 12.6 |
| Jul | 132 | 6 | 16.1 |
| Aug | 121 | 4 | 32.7 |
| Sep | 111 | 5 | 13.5 |
| Oct | 297 | 3 | 33.9 |
| Nov | 434 | 2 | 43.5 |
| Dec (3 days) | 30 | 0 | 47.9 |

Impressions grew 6.4x from June to November while clicks fell from a high of
six a month to two, and the impression-weighted average position went from
12.6 to 43.5.

**Read it carefully, because the obvious reading is wrong twice over.** The
first wrong reading is "visibility is up 6x" — it is, and it is worth nothing,
because the new impressions arrive in the AI-native long tail at positions
30–75, which produce impressions and never clicks. The second wrong reading is
"rankings dropped" — **nothing here shows that.** Average position is
impression-weighted, so adding hundreds of impressions at position 50 drags the
average down on its own without any existing ranking moving. Both the
celebration and the alarm would be unsupported.

What *is* supported: the organic channel is two clicks a month and the trend in
clicks is flat-to-down over six months.

### G9. Most blog "sessions" are a crawler, and the few humans read for minutes

GA4 shows ~40 blog posts with one or two sessions each, zero engaged sessions,
and average durations between **0.0000s and 3s**, nearly all classified Direct.
That reads like broken instrumentation, and **it is not** — the test that
settles it is that the same route pattern also records
`/blog/one-person-or-a-team` at **344.9s engaged**,
`/blog/what-one-person-can-ship-now` at **264.8s**, and
`/blog/chatgpt-vs-claude-vs-gemini-for-ux` at **175.0s from Organic Search**.
A measurement that records a five-minute read cannot be failing to record a
one-minute one. The 0.0s mass is non-human traffic walking the sitemap once.

Two consequences. Blog session counts are **diluted by crawlers** and should
not be compared with case-study session counts as if both were people. And the
handful of real blog readers stay for **three to six minutes**, which is the
opposite of a bounce problem.

### G10. The deepest engagement on the site is the case studies

GA4, 90 days, average session duration by landing page: `/project/email-creation-ai`
**592s**, `/project/business-management` **491s**, `/project/herbalink` **385s**,
`/project/catchbuddy` **296s**, `/blog` index **273s** at a 9% bounce rate,
`/project/dae-search` **134s**, `/` **220s** at 59% bounce across 375 sessions.

The case studies are the strongest asset by the only behavioural measure
available, which is the first piece of *evidence* for backlog item 14 — the one
that says four fifths of the content library points at none of them. It still
does not answer item 14, because item 14's open question is *which* study pairs
with *which* post, and engagement data cannot say.

### G11. Three form submissions in 90 days

GA4 events: `form_start` 4, `form_submission` 3, `click` 22, `page_view` 1,451,
`session_start` 597. Recorded as the conversion baseline, with no inference
attached. The contact form is settled
([[feedback_barskydesign_contact_form_settled]]) and three submissions from
462 direct sessions is not evidence against it — it is the number, and it is
the first time there has been one.

`sitemap_submitted` appears 1,428 times, above `page_view`. **Not a new
finding:** that was dead code removed on 2026-12-03 (`src/utils/seoUtils.ts`
header), so the count is pre-fix residue inside a 90-day window. Checked
before filing rather than after.

### G12. The domain consolidation finished in December — and the clicks have not followed yet

`sc-domain:barsky.design`, the domain 301'd to `.pro` on 2026-11-12:

| month | impressions | clicks | avg position |
|---|---|---|---|
| Jul | 67 | 1 | 18.1 |
| Aug | 92 | 2 | 38.9 |
| Sep | 72 | 2 | 14.3 |
| Oct | 130 | 4 | 11.1 |
| Nov | 89 | 4 | 16.1 |
| **Dec** | **0** | **0** | — |

**The good half:** zero impressions in December means Google has fully dropped
the retired domain and the entity is no longer split across two sites. That was
the entire goal of `project_barskydesign_findability` and it is now done,
confirmed from Google's side rather than from our redirect config.

**The half worth watching:** the retired domain was the *better* performer.
Through October and November it ranked at positions 11.1 and 16.1 and drew **4
clicks a month**, while `.pro` over the same two months ranked 33.9 and 43.5 and
drew 3 then 2. Combined click volume was 7 in October and 6 in November. With
barsky.design now at zero, `.pro` carries it alone — at two clicks a month.

**Explicitly not a conclusion.** December is three days of data, and a
post-migration dip while Google re-attributes a 301'd domain is the ordinary
case, not the alarming one. The reason this is filed is that it is the exact
shape of thing that gets noticed six months late: nothing in the repo would
ever show it, and the next person to look will see only `.pro`'s numbers and
have no idea a better-ranking domain was folded into them.

**The measurement, with a date:** re-read both properties after 2027-01-05. If
`.pro`'s clicks have not risen toward the combined 6–7 a month by then, the 301
has lost value rather than moved it, and *that* is a defect with a cause worth
hunting. Before then, there is nothing to act on.

### G13. Device split, which calibrates this morning's responsive-image work

GA4, 90 days: **desktop 493 sessions** (196 engaged, 208s), **mobile 127** (61
engaged, 177s), tablet 1. Search Console: desktop 732 impressions / 8 clicks /
position 39.7; **mobile 119 / 2 clicks / position 21.7**; tablet 11 / 0 / 11.4.

Recorded because this morning's work cut phone image payloads by 72–86% across
the site, and the number that work was never checked against is "how many
visitors are on a phone." The answer is **20% of sessions** — so the work was
right and it was not the biggest lever, and both halves of that are worth
having written down.

Two things that argue it mattered more than 20% suggests. Mobile **engages
better**: 48% of mobile sessions are engaged against 40% of desktop, at
comparable duration. And mobile **ranks nearly twice as well** in search —
position 21.7 against desktop's 39.7, with a higher click rate (1.7% vs 1.1%)
on a sixth of the impressions. Whatever reaches page two does it on a phone.

### G14. Where the 10 clicks probably come from — stated as an inference, not a measurement

All 10 clicks sit in Search Console's anonymised `(unknown)` bucket, and the
pages that earn them are `/` (40 impressions, position 7.15, 2 clicks),
`/about` (37, **4.76**, 2) and `/contact` (52, 15.9, 1) — the three best
positions on the site. A query × page read for `/about` and `/contact` returns
**zero rows**, and a query filter for "barsky" or "hiram" also returns **zero
rows**: his own name does not appear as a named query anywhere.

The likely reading is that those are name searches, anonymised because they are
low-volume — which would mean the site earns **no non-brand organic clicks at
all**, and the organic channel is people who already know who he is.

**Marked as an inference on purpose.** Search Console anonymises any rare
query, not only brand ones, so the data is consistent with this reading without
establishing it. It also lines up with backlog item 35, which found the owned
domain not surfacing on its own brand query. If it needs settling, the
instrument is a logged-out brand search read by hand, not another API call.

## G15 — 2026-12-04, early afternoon. The analytics fix is verified live, and the hiring query now has somewhere to go

**Deployed and verified, not inferred.** The `img-src` fix reached the CDN ~90s
after the push. Against the live page that provoked the defect, the probe to
`googletagmanager.com/a` now records **0** CSP violations, and a negative
control (an image from a host the policy does not list) still records **1** — so
the zero is the policy and not a dead listener. A clean load plus one in-app
navigation: 0 violations, GA4 hits landing.

One refinement to what G-series earlier recorded: `googletagmanager.com/a` is
one of *two* collectors GA4 uses, not the collector. On this session's loads the same
property posted to `www.google-analytics.com/g/collect`, a host `img-src` has
always allowed. Which one gtag picks varies per load — which is why this was a
silent partial loss rather than an outage, and why months of correct-looking
checks missed it.

**The one page Google ranks well now asks for the work.** Search Console puts
`what-is-an-ai-first-product-designer` at position **9.4** for "ai product
designer" (21 impressions), plus "ai first designer" (7) and "ai first design"
(5). Those are hiring queries. The post was on the practice track, so
`src/pages/BlogPost.tsx` rendered no `WorkWithMe` block on it: the page closed
with "you need someone who designs the AI part" and offered nothing to click.
It is on the buyer track as of tonight.

Deliberately **not** moved with it: `designing-ai-native-interfaces`, which is
four times the traffic (462 impressions, 46% of the site's whole footprint). Its
queries are craft queries — "ai interface design", "ai-native ui" — asked by
someone building an interface, not buying one. Volume is not the test for that
list; who is asking is.

**What this can and cannot move.** A CTA cannot change a ranking. The only
instrument that sees its effect is `form_start` / `form_submission`, currently
**4 / 3 in 90 days**. One extra submission is a 33% move on a base of three, so
any single-digit change over the next month is noise and the next run should say
so out loud rather than claim a lift.

**Not done, with the reason.** No link added to `/project/business-management`,
the #2 case study by landing-session duration (490.8s on n=7 — on the page
itself it is the lowest of the five, 42 sessions at 11.4s; see G17) with zero
inbound links from the 50 posts. The
phrase that looked like a strong anchor — "internal tools", 18 posts — is the
`WorkWithMe` CTA sentence repeated, with zero real editorial occurrences;
linking it would have put a case-study link inside the conversion CTA on 18
pages. The only honest anchors live in one post, which is not worth teaching the
linker to carry non-blog hrefs for.

## G16 — 2026-12-04, early afternoon. The strongest off-site signal points at a dead domain

Validated the structured data across all 68 built pages first: **0 invalid
JSON-LD blobs, 0 pages without any** — 68 × LocalBusiness / WebSite / WebPage /
Person / Organization, 55 BreadcrumbList, 50 BlogPosting, 7 Service, 5 Article.
Nothing broken on-site.

Then followed the one claim in there that points off-site. The `LocalBusiness`
node's `hasMap` names a Google Business Profile
(`cid=2899520852231886467`). Opened it:

- **name: "Website designer"** — a category string, not "Barsky Design"
- **website: `http://barsky.design/`** — the domain retired 2026-11-12
- phone and hours match the site's schema exactly, and the listing's cover photo
  reads "Barsky Design — PRODUCT & AI DESIGN"

So it is certainly his, and Google indexes the name field rather than the
picture. The verified Business Profile — the strongest entity signal a
one-person practice has — carries neither his name nor his live URL, and sends
everyone to a 301.

**Both are dashboard fields and neither is in this repo.** business.google.com →
Edit profile → Business name (`Barsky Design`) and Website
(`https://barskydesign.pro/`). A verified-listing name change goes to review for
a few days. Full detail, including place id, in `docs/growth-backlog.md` item 58.

**What was deliberately NOT done in the repo.** `SAME_AS` in
`structuredDataUtils.ts` is missing the Business Profile, and the obvious move
is to add it with a footer link, the way Dribbble was added on 2026-12-02.
Claiming `sameAs` on a listing called "Website designer" that points at
`barsky.design` would publish the wrong name into the entity graph and link the
retired domain from the live one. That change is correct only after the two
fields are fixed and the listing re-checked.

**Also closed, so nobody re-opens them.** The case studies — the deepest
engagement on the site by landing-session duration (592s / 491s / 385s / 296s,
on n of 10, 7, 13 and 10 — see the correction in G17) — already end with an
inline `data-netlify` contact form ("Tell me what you're working on and where
it's stuck. Short messages are fine."), not just a link. And
`what-is-an-ai-first-product-designer` has a purpose-written 151-character
description, not an excerpt copy, so there is nothing to improve there; its
0 clicks on 21 impressions at position 9.4 is **expected** at a ~1.5% CTR
(0.3 clicks), not a signal, and changing its title on that basis would be
acting on noise.

## G17 — 2026-12-04, early afternoon. Re-measuring the baseline, and three corrections to it

Went back to GA4 to check whether `/services` — the second CTA on every
buyer-facing post, linked 19 times from post prose — gets any traffic. It does
(30 sessions, 96.7% engagement rate, the highest on the site). But the query
returned page numbers that did not match G10's, which turned out to be the more
useful finding.

### `landingPage` and `pagePath` both answer "engagement" and differ by 10x

G10's figures are **`landingPage` x `averageSessionDuration`** — sessions that
*started* on a page, measured across their whole visit to the site. They
reproduce exactly:

```
/                              375 sessions  220.7s  58.9% bounce
/project/email-creation-ai      10 sessions  592.0s
/project/business-management     7 sessions  490.8s
/project/herbalink              13 sessions  385.1s
/project/catchbuddy             10 sessions  296.2s
/blog                           11 sessions  272.9s   9.1% bounce
/project/dae-search             19 sessions  134.3s
```

G10 labelled that correctly. **The memory file did not**, and I then used it
three times this afternoon as if it were time spent *on* the page — calling
business-management "the #2 engagement page at 491s". Measured on the page, with
`pagePath`:

| page | sessions | avg engagement | engagement rate |
|---|---|---|---|
| `/` | 418 | 13.9s | 47.6% |
| `/project/dae-search` | 63 | 13.6s | 88.9% |
| `/project/business-management` | 42 | **11.4s** | 88.1% |
| `/project/herbalink` | 33 | 12.4s | 84.9% |
| `/services` | 30 | 17.5s | **96.7%** |
| `/contact` | 30 | 16.6s | 80.0% |
| `/project/catchbuddy` | 29 | 27.5s | 86.2% |
| `/project/email-creation-ai` | 26 | 41.2s | 80.8% |
| `/blog` | 21 | 15.3s | 95.2% |
| `/about` | 18 | 28.8s | 100% |

business-management is the **lowest** of the five case studies by on-page
engagement, not the second highest by anything. Corrected in G15, in
`design-log.md` and in backlog item 55.

**And the n's.** 7 to 13 sessions behind the 592/491/385/296 figures. One long
visit moves a 10-session average by a minute. Quote them with the n or not at
all. What actually survives both measurements is the **engagement rate**: every
case study is 80-89% engaged against the homepage's 47.6%. "Case studies hold
readers for ten minutes" does not hold. "Case studies almost never get bounced"
does, and it is the claim worth carrying.

### `sessions` is not stable across field sets

Same `ds_id`, account, date range, dimension and filter; only the metric list
differs:

```
fields = pagePath,sessions                            ->  /  = 418
fields = pagePath,sessions,averageSessionDuration     ->  /  = 259
```

A session-scoped metric changes what a row counts. So **no number from this
connector is comparable to another unless the exact field list matches.** Record
dimension + field list beside every figure, and re-run the identical query when
comparing later. The canonical per-page set from now on is
`pagePath, sessions, screenPageViews, userEngagementDuration,
avgUserEngagementDuration, engagementRate`.

### Backlog item 50's conclusion holds; its proof did not

Item 50 says the ~40 blog posts showing 1-2 sessions and no engagement are
crawler dilution rather than broken tracking, and proved it by citing
`one-person-or-a-team` at "344.9s engaged". On `pagePath` that page is **6
sessions and 1 second**. The 344.9s was another landing-page number.

The conclusion is still right, and the correct proof is simpler: on the same
measurement path, six blog posts *do* record engagement —
`designing-ai-native-interfaces` 118s (15 sessions),
`chatgpt-vs-claude-vs-gemini-for-ux` 68s, `why-enterprise-tools-lose-to-excel`
65s, `finding-first-ux-job-guide` 23s, `prompt-engineering-for-designers` 20s,
`beginner-or-pro-is-a-false-choice` 19s. A path that records those is not
failing to record the zeros. **The zeros are absence of engagement, not absence
of measurement.**

### This loop's own verification traffic is in the numbers

Across the blog and project listings, **32 sessions sit on URLs like
`?v=14`, `?v=20`, `?h=1`, `?a=3`, `?live=2`** — sequential, machine-shaped
cache-busters, concentrated on exactly the pages a verification pass reloads
after a rebuild (catchbuddy carries eight of them, email-creation-ai four).
Against ~600 session starts in the window that is 5-6% of all traffic, and it
is not spread evenly: it lands on the case studies, the pages whose numbers the
same loop then reads.

Filed as backlog item 59 with the fix — use a `#fragment` rather than a query
string for cache-busting, because GA4 records `pagePath` without the fragment,
so the reload stops creating a new row and stops being counted as a visit.

---

## 2026-12-04 (evening) — G16: the no-access claim was four days stale, and 28 days of GSC says the keyword plan is a bet from zero

### The correction first

`docs/growth-metrics.md` carried a section headed "The blocker: collection is
not the same as access", whose core sentence was "**This loop cannot read
it**", and which concluded "there is no before-and-after measurement of
anything." `docs/keyword-map.md` repeated it: "no keyword-volume source and no
Search Console access."

Backlog item 7 closed both on 2026-12-04 and **neither file was updated**, so
any run that read growth-metrics.md before reaching for a connector would have
concluded it had no numbers and skipped a measurement it can take. That is the
same failure as the caption gate that was documented as running in `prebuild`
and was not in `package.json`: a document asserting a state of the world that
stopped being true, left where the next reader trusts it.

Re-confirmed before writing the correction rather than taking item 7's word for
it: `GW` / `sc-domain:barskydesign.pro` returns rows.

### What 28 days of search actually looks like

| | |
|---|---|
| impressions | 428 |
| clicks | **3**, all on `(unknown)` |
| named queries | 34, carrying 204 impressions, **0 clicks** |
| named queries containing "ai" | 29 of 34 (176 of 204 impressions) |
| at avg position ≤ 10 | 3 |
| at avg position > 30 | 24 of 34 |
| with hiring intent | **0** |

"Hiring intent" was tested mechanically rather than by reading the list: any
query containing *hire*, *freelance*, *agency*, *consultant*, *cost*, *price*,
*near me*, *nyc*, *new jersey*, *mvp* or *saas*. Zero of 34. The nearest thing
is "prompt design services" — 1 impression, position 13.

This is **backlog item 62's conclusion reproduced on a different window.** Item
62 read 90 days; this is 28. Two windows agreeing is worth more than one
observation, and it is the reason this is now written as settled rather than as
a finding: no hiring-intent query reaches this site.

### The consequence for the keyword plan

The seventeen candidate terms in `docs/keyword-map.md` were recorded as
hypotheses "so a later run with data can test them". There is data now, and the
result is negative: the site returns **no impressions on any of them**.

The distinction that matters, and it is written into the file so it cannot be
read loosely later: this is **absence of our visibility, not absence of
searchers.** GSC reports queries a site already surfaces for; it is structurally
incapable of showing demand a site is invisible to. So the volume question is
still open — this loop still has no volume source — and the terms have not been
disproved as opportunities. What has changed is the starting position: a page
written against one of them begins at zero visibility rather than at a weak
ranking, which is a harder bet, not an easier one.

Filed as item 64, with the misreading it is written to prevent stated
explicitly: three page-1 queries carrying fourteen impressions between them do
not justify a pivot to question-shaped content, and a run that produces ten
such posts off that paragraph has invented its own mandate.

### What access does not buy

Three clicks in 28 days, all anonymised. Nothing on this site can have a change
attributed to it. The rule that no run reports a lift is unchanged and was
restated in `growth-metrics.md` alongside the new access, together with the two
traps access introduces that this log has already paid for — GA4 `landingPage`
vs `pagePath` differing 10x, and this loop's own verification reloads being
5-6% of session starts, concentrated on the pages it then reads.

### Prospects

**None researched this run.** No discovery was attempted, so there is nothing
to report and nothing was added to `~/barsky-growth-private/`. Recorded as a
gap rather than left to look like a quiet result: the run's time went to the
eight-axis UI sweep (see `docs/design-log.md`) and to the two document
corrections above. Item 62 is also relevant to how much prospecting is worth
here — the measured finding is that the site is not reached by buyers, which is
an argument for fixing reach before building a pipeline, not for skipping
prospect work indefinitely.

## 2026-12-05 (morning) — a thin growth half, stated as thin

This run's budget went to a chain of three verified defects on the design side
(`docs/design-log.md`, same date). The growth half below is what was actually
done. It is under the five-initiative target and **the shortfall is not padded
out with research nobody asked for**, per the prompt's own instruction not to
manufacture work.

### G — done and verified

1. **Twelve `dateModified` dates corrected, which is technical SEO, not
   bookkeeping.** `BLOG_SEO_MAP.modified` feeds `BlogPosting.dateModified` and
   the sitemap's `<lastmod>`. Twelve posts had gained real visible copy on
   2026-12-04 (coverCaptions written, captions rewritten, new in-body anchor
   words) while still declaring older dates, so both signals were understating
   freshness on a quarter of the blog. Verified in `dist` that both now read
   2026-12-04. Commit `afe4fe55`.

2. **`BlogPosting` schema confirmed present and correct**, after my own probe
   first said it was absent. The route-scoped block carries
   `data-seo-route` and sits as a top-level JSON **array**, which my traversal
   mishandled; the page has `WebPage`, `Person`, `Organization` and
   `BlogPosting` with `headline`, `datePublished` and `dateModified`. **No
   finding filed, because there was none.** This is the fifth entry in the
   "check the checker" family and the second in this run alone.

3. **AEO surface re-confirmed clean.** `public/llms.txt` is present, 119 lines,
   and its summary still matches the established positioning verbatim. Nothing
   in it is stale. `robots.txt` explicitly allows `GPTBot`, `ChatGPT-User`,
   `OAI-SearchBot`, `ClaudeBot`, `Claude-User`, legacy `anthropic-ai`,
   `Googlebot` and `Bingbot`. No change made and none needed.

4. **Live-versus-local divergence measured, not assumed.**
   `barskydesign.pro/project/herbalink/` returns 200 and still serves the
   pre-fix markup. **Nine commits are unpushed** and nothing from either of the
   last two runs has reached a visitor.

### Not done this run, and why

- **No analytics pull.** GSC was read 2026-12-04 evening (428 impressions, 3
  clicks, 28 days — items 56 and 64). One day later there is nothing new to
  read, and re-pulling to fill a slot would be activity, not measurement. The
  entry condition on item 64 is 90 days or any named query recording a click.
- **No prospect research, no outreach drafts.** `~/barsky-growth-private/` is
  unchanged. Zero prospects discovered this run.
- **No competitor research, no content, no backlink work.**
- **No new commercial page.** Item 64 already closed the search-demand argument
  for one: the site is absent from every head term, so a `/services/*` page
  argued from this keyword set argues from zero visibility. The remaining
  honest argument is the service itself, which is where `docs/keyword-map.md`'s
  "designer who ships code" candidate already sits, and it needs Hiram.

### Still blocked on one sentence from Hiram

Unchanged: **item 63** — whether `/store` is a business or a leftover. It holds
a permanent global-nav slot ahead of About and Contact for a $10 PDF aimed at
job-seeking designers, and this loop has no sales data for it because there is
no cart and no payment provider. It now also blocks a design decision: `/store`
is the only page on the site with no imagery in `<main>`, which is the next
CRAFT candidate, and fixing that is wasted work if the page loses its slot.

## 2026-12-05 (evening) — the evidence base verified, and a thin half stated as thin

**Two of five initiatives, not five.** The run's budget went to the design
sweep (`docs/design-log.md`, same date) and to getting eleven held commits
shipped. The shortfall is recorded rather than padded with research nobody
asked for.

### G — done and verified

1. **All five live products confirmed up, with their real titles read.** These
   five are the site's entire claim to "designs *and ships*" — the one
   differentiator `docs/keyword-map.md` keeps returning to — and a case study
   pointing at a dead product is a credibility hole that nobody edits into
   existence. Measured 2026-12-05, following redirects:

   | product | HTTP | served title |
   |---|---|---|
   | firelion.me | 200 | Fire Lion — Free Flying Word Game \| No Download, Any Browser |
   | catchbuddy.fit | 200 | CatchBuddy — Find a Pickup Game Near You |
   | herbalink.live | 200 | HerbaLink — Certified Herbalists & Medicinal Herb Library |
   | stips.bet | 200 | Stips — Prediction markets you can play with friends |
   | ringrival.today | 200 | Ring Rival — Free Mobile Boxing Game \| Punch, Dodge, KO |

   Each title matches the product the site describes, so this is a check on
   identity and not only on uptime. **Note what this does and does not prove:**
   it proves the five resolve and serve the right product today. It does not
   prove any *claim a case study makes about* them, which is the separate trap
   recorded under "case-study claims go stale".

2. **Every outbound host on the built site checked for rot.** `href="http..."`
   extracted from all 68 built pages, grouped by host. Four hosts carry
   essentially all the volume, and all four resolve:

   - `github.com/hbarsky00` — 200 (70 pages)
   - `dribbble.com/barskydesign` — 200 (68 pages)
   - `recastvid.com` — 200 (2 pages)
   - `linkedin.com/in/hiram-barsky` — **999** (70 pages)

   **999 is not a dead link.** It is LinkedIn's standard refusal to automated
   clients, returned regardless of whether the profile exists, and it is
   recorded here so that a future run does not "fix" a working profile link on
   the strength of a status code. The remaining hosts are Unsplash
   attribution links carrying the site's own `utm_source=barskydesign`.

   **No dead outbound link found on the site.**

### Not done this run, and why

- **No analytics pull.** GSC was read 2026-12-04 evening (428 impressions, 3
  clicks, 28 days). Two days later there is still nothing new worth reading,
  and item 64's entry condition is 90 days or a named query recording a click.
  Re-pulling to fill a slot would be activity, not measurement.
- **No prospect research, no outreach drafts.** `~/barsky-growth-private/` is
  unchanged. **Zero prospects discovered this run** — recorded as a gap, not
  left to read as a quiet result.
- **No competitor research, no content, no backlink work, no new commercial
  page.** Item 64 already closed the search-demand argument for a
  `/services/*` page written against this keyword set.

### Still blocked on one sentence from Hiram

Unchanged and now in its third run: **item 63** — whether `/store` is a
business or a leftover. It holds the third global-nav slot, ahead of About and
Contact, for a $10 PDF aimed at job-seeking designers, and it still gates the
one remaining design candidate (that page is the only one on the site with no
imagery in `<main>`).

## 2026-12-06 (evening) — a third window agrees, and the loop found its own pollution

Evening run; the morning run shows `not_recorded` and did not happen.

### Measured, not estimated

GSC `sc-domain:barskydesign.pro`, 28 days: **433 impressions, 3 clicks** (all on
`(unknown)`), **36 named queries carrying 201 impressions and 0 clicks**. Two
days after the 2026-12-04 read of 428/3/34/204/0. Flat.

**Zero of 36 named queries carry hiring intent**, tested mechanically against
*hire, freelance, agency, consultant, cost, price, near me, nyc, new jersey,
mvp, saas*. That is the **third** window to return zero. Item 62 is settled
fact now, not an observation. 31 of 36 queries contain "ai".

7 days against the 7 prior: impressions 75 (from 84), clicks **1** (from 0),
average position **37.45** (from 43.23). Neither number carries meaning at this
volume and the entry says so rather than dressing it up.

GA4, 28 days: **317 sessions, 244 users, 673 pageviews, 31.2% engagement.** `/`
takes 202 of 317 — 64% — at 5.6s. `/services`, the commercial hub, takes **21**.

### The growth finding is about the measuring, not the site

**20 of 317 sessions (6.3%) are this loop's own synthetic query-string URLs** —
`/?v=4`, `/?nocache=1`, `/?r=2`, `/about?ccd=1`, `/blog/if-you-make-people-do-math/?v=20`
and sixteen more. Item 59 banned exactly this on 2026-12-04 and the loop did it
anyway, concentrated on the pages a run then reads, which is the worst place for
it.

Ruled out properly before being filed: **this is not an SEO problem.** Checked
live, `/?v=4` canonicalises to `https://barskydesign.pro/` and
`/blog/if-you-make-people-do-math/?v=20` to the clean, unslashed post URL. Google
is told the right URL and the trailing slash folds in too — which also downgrades
item 60 from an indexing risk to a reporting one.

Hard rule now in the loop doc: a verification fetch of production never carries
a query string. Prefer `curl`, which GA4 never sees at all.

### Diagnosis, since §37 asks for the bottleneck rather than the nearest lever

The site is measurably clean and commercially flat. Those are not in tension —
the queries it surfaces on are asked by designers about AI design, not by
founders looking to hire. Design quality does not change which queries those
are. Full reasoning and the ranked next actions, three of which are Hiram's,
are in `docs/weekly-review-2026-12-06.md`.

### Prospects: 0, reported as a decision

Not attempted. Unattended prospecting under these rules cannot contact anyone,
create accounts, or advance a status on evidence it is not allowed to gather.
Reporting zero is the correct output; manufacturing five records is not.

### Weekly executive review

Sunday. Written to `docs/weekly-review-2026-12-06.md`.


---

# 2026-12-07 (morning) — four windows now agree, and the funnel entry is not /services

Run: morning. No growth code shipped this run; two measurements and one filed
finding. Everything below was read live today or counted out of this repo.

## Initiative 1 — Search read, 28 days (GSC `sc-domain:barskydesign.pro`)

Read through the Supermetrics connector today, 2026-12-07.

| | 2026-12-04 | 2026-12-06 | **2026-12-07** |
|---|---|---|---|
| Impressions | 428 | 433 | **435** |
| Clicks | 3 | 3 | **3** |
| CTR | — | — | **0.69%** |
| Average position | — | 43.23 | **43.13** |
| Named queries | 34 | 36 | **37** |
| Impressions on named queries | 204 | 201 | **203** |
| **Clicks on named queries** | **0** | **0** | **0** |
| Queries containing "ai" | 29/34 | 31/36 | **31/37** |
| **Queries with hiring intent** | **0** | **0** | **0** |

All 3 clicks sit on `(unknown)` (232 impressions), which is GSC's anonymised
bucket — so **not one click is attributable to a query that can be read.**

**Zero hiring-intent queries, fourth consecutive window.** The closest thing in
the whole 37 is `prompt design services` — 1 impression, position 13 — which is
a service query for prompt design, not for product design or development. The
rest are informational AI-interface terms: `ai interface design` (47 impr),
`ai interfaces` (32), `ai product designer` (24), `prompt engineering for
designers` (23).

Do not read 433 -> 435 as anything. At this volume the 28-day window cannot see
a week of fixes, and that limitation is the finding, not a caveat to it.

## Initiative 2 — Traffic read, 28 days (GA4 property `486168940`)

Dimension: `landingPagePlusQueryString` — **entry** pages. Named explicitly
because this log has been bitten by `landingPage` vs `pagePath` differing by
~10x and both reading as "engagement".

| landing page | sessions (28d) |
|---|---|
| `/` | **187** (+6 `?trk=` +5 `fbclid` = ~198) |
| `/project/herbalink` | 10 |
| `/project/dae-search` | 8 |
| `(not set)` | 7 |
| `/blog/designing-ai-native-interfaces` | 7 |
| **`/services`** | **6** |
| `/project/email-creation-ai` | 4 |
| `/contact` | 3 |

**The finding of the run.** Case studies take **22 entry sessions** in 28 days
(10 + 8 + 4). `/services`, the commercial hub, takes **6**. The case studies are
a **3.7x bigger front door** than the commercial hub.

This does not contradict the 2026-12-06 review's "21 sessions" for `/services` —
that was every *view* of the page, this is sessions that *start* there. Both are
true and they answer different questions. The entry number is the one that says
where a stranger actually lands.

**Also worth recording: no `?v=` rows in the top 25.** Last night's ban on
query-string cache-busting appears to be holding; the 6.3% self-inflicted
session share is no longer in the top rows. Not yet provable for the full
window, since the 28 days still contains the days it happened.

## Initiative 3 — Where in-prose links actually send a blog reader

Measured on the built site, scoped to each post's prose container, across all
50 posts. 254 in-prose internal links (34 auto-injected, 220 hand-authored).

The first cut of this was wrong in an instructive way: counting hrefs in the
prerendered bodies gave round numbers — `/store` 100, `/about` 100, `/` 150 —
which are the header and footer on 50 pages, not editorial links. Scope to the
prose container or measure the chrome.

Of the commercial links, **38 of 39 are one component**, not editorial
judgement: `WorkWithMe`, the end-of-post block, authoring exactly two links
("Tell me about the project" -> `/contact`, "See how I work" -> `/services`).
`check-internal-links` already reports it: *19 conversion blocks carry only
their own two links.*

**So 31 of 50 posts have no ask at the end — and that is deliberate.**
`BlogPost.tsx:162` is `{staticPost && isBuilderPost(staticPost.slug) &&
<WorkWithMe />}`, commented *"The next step, on the buyer-facing track only."*
19 buyer-facing posts get the block; 31 craft/career/tooling posts do not, by
design. The split also matches the review's "~28 of 48 written to designers".

**No change made.** This is the third time this loop has checked a lever and
found it already pulled correctly, and recording that is the point: a run that
verifies a deliberate decision must look different from a run that never
looked. Adding `WorkWithMe` to the other 31 would have put a buyer CTA on
posts written for designers.

## Initiative 4 — Case studies end with no ask (filed as item 66, not shipped)

Follows directly from initiatives 2 and 3. All five case studies carry exactly
`/contact: 2` and `/services: 2` — and those are the header and footer links on
every page of the site. **There is no in-body CTA and no `WorkWithMe`
equivalent on any case study.** `grep` for a conversion component across
`src/pages/CaseStudy*` and `src/components/case-study/` returns nothing.

So the shape is: 22 entry sessions land on the strongest evidence of capability
the site has — five shipped products, with a sixth, `business-management`,
published — read to the end, and are offered the global nav.

Meanwhile 19 blog posts, which are weaker evidence than any case study, do get
an end-of-content ask.

**Deliberately not implemented this run.** A CTA on a case study is new copy on
a protected page, and the standing rule is that case-study content is Hiram's
call — report a clash, do not write prose into one unasked. No prior decision
about a case-study CTA exists in this log, `docs/design-log.md` or
`docs/growth-backlog.md`; the `WorkWithMe` history is all blog-side. So this is
an open question, not a reversal of one.

## Not done, and not claimed

- **AI-search sightings: none recorded.** The four platforms the prompt names
  (Google AI, ChatGPT Search, Perplexity, Copilot) remain unsampled from a
  scheduled run. No queries were run today, so the sightings table is
  unchanged — which means exactly that, not that visibility was checked and
  found flat.
- **Prospects: 0 discovered.** Unchanged from the 2026-12-06 review's reasoning,
  which has not changed: this loop may not contact anyone, may not create
  accounts, and may not advance a status without evidence.
- **Outreach: 0.** Not authorised, not attempted.
- **Competitor research: not re-run.** The 2026-12-02 finding stands — the SERP
  for this positioning belongs to aggregators (Upwork, Toptal, Contra, Clutch,
  Dribbble), not to peer designers' own sites. Nothing in today's query set
  contradicts it, and re-deriving it would be manufactured work.
- **No new commercial page.** The review's condition was "only where a query
  exists to justify a page." Today's 37 queries contain no hiring intent, so
  no query justifies one. Writing one anyway is the exact move §37 of the
  prompt forbids.

## Next, in priority order

1. **Hiram — Google Business Profile (item 58).** Still named "Website designer",
   still pointing at the retired `barsky.design`. Two fields, largest entity
   signal available, currently wrong. Unchanged for three reviews.
2. **Hiram — item 66, the case-study CTA.** Newly filed, with the entry
   numbers behind it. One decision: may a case study carry an end-of-study ask,
   and in whose words.
3. **Hiram — `/store` (item 63) and the twelve garbled blog covers.** Both
   still open, both unchanged.
4. **Loop — nothing on commercial surface until 2 is answered.** The measured
   bottleneck is the front door that already gets traffic, not a page that
   gets none.


---

# 2026-12-07 (morning, correction) — initiative 4 was a false finding

Appended the same run, after Hiram authorised the change and before anything
shipped. **Nothing was shipped.** Correcting the record is the deliverable.

## What I got wrong

Initiative 4 above says the five case studies "end with no ask" and are
"offered the global nav." That is wrong.

**Every case study ends with an embedded contact form.**
`StructuredCaseStudyLayout.tsx:581` renders `<CaseStudyContactSection />`
inside `<section id="contact-section">`; that component renders the real
`ContactForm`. Verified across all five studies, in the built pages and in the
prerendered bodies: 1 `<form>`, 6 inputs/textareas, an `h2` reading
**"Get in Touch"**.

The closing sequence on every study is testimonial (where one exists) ->
`#more-work` -> `#contact-section` with the form.

## Why both of my instruments missed it

I counted `href="/contact"` and `href="/services"`, got 2 and 2, and read that
as chrome-only. **A form posts; it does not link.** And the section's label is
`<span id="contact-heading" class="sr-only">Contact</span>`, so a heading scan
would have slid past it too.

Two independent instruments, blind the same way, agreeing with each other —
which is exactly why they were convincing. This is the tenth "check the
checker" entry and the first where *agreement between two checks* was itself
the trap: they shared an assumption (that a conversion element is a link), so
they could not disconnfirm each other.

## Why the authorised change was not shipped

Hiram answered "Reuse WorkWithMe" on the strength of my report. `WorkWithMe`
authors `Tell me about the project -> /contact` and `See how I work ->
/services`. Rendered where it would have gone, the first is a **link to a page
whose form is already on screen, immediately above that form** — two competing
asks with the weaker one first, and a click added to a journey that currently
needs none.

The consent was real; the premise under it was not. Shipping on it would have
made the page worse and would have been acting on an authorisation the correct
facts would never have produced.

## What survives

The traffic measurement, which no instrument error touches: **case studies take
22 entry sessions in 28 days against `/services`' 6** — a 3.7x bigger front
door. The correction actually *strengthens* the commercially useful reading:
the bigger front door already converts with a form rather than a link, so the
case-study path is the working one, and `/services` at 6 entry sessions is a
findability problem about `/services` itself.

Backlog item 66: **CLOSED**, with the false half named.

## One small thing shipped instead

`SimplifiedProjectDetail.tsx` imported `CaseStudyContactSection` and never
rendered it — leftover from before that file delegated to
`StructuredCaseStudyLayout`, which renders it. Dead import removed. Found only
because the false finding sent me into this file.

## 2026-12-07 — evening run

### Production verification (the reason the evening push matters)

Checked with `curl`, never a browser load, per item 59 — a browser load of
production for a markup check is a GA4 session.

| route | production |
|---|---|
| `/` `/services` `/blog` `/contact` `/about` `/store` `/project/herbalink` | 200 |
| `/blog/ai-in-design` | 404 (known, documented in `seoData.ts`, no redirect) |

**The morning run's meta-description fix is not live, and will not be until a
push lands.** `/blog/a-passing-check-is-a-claim` still serves the **220-char**
description that Google truncates:

> "Five times this year my own tooling told me something was done when it was
> not. None of the five looked like a failure. Here is what each one was
> hiding, and the three questions that catch them without reading any code."

The built `dist/` carries the **151-char** replacement committed this morning
in `a691c55a`. The gap is the unpushed queue, not a content problem.

*Method note, worth keeping:* the first grep for the live description returned
empty against **both** production and `dist/`, which reads like "the tag is
missing" and is not. The tag is
`<meta data-rh="true" name="description" ...>` — react-helmet puts `data-rh`
first, so a pattern anchored on `<meta name="description"` matches nothing. An
empty grep that matches neither side is a broken pattern, not a finding; match
on `name="description" content="` instead.

### Pending deployment queue

Five commits are built, gated and unpushed:

| commit | what |
|---|---|
| `2b8e5fe5` | auto-injected prose links take the site's own link colour |
| `a691c55a` | the 219-char meta description above, plus a gate for the class |
| `3cf11985` | morning run log + case-study CTA question filed |
| `c5dceef9` | item 66 closed |
| `e0117676` | case-study floating nav named, chip given a 44px target |

Four of the five are from earlier runs. This is the fourth consecutive run to
reach the push step with a queue already waiting.

### Growth initiatives

Five were targeted; **one** substantive action was justified and taken
(production verification above, which found a live SERP-truncation defect still
shipping). No keyword, content, prospect or backlink work this run — the run's
budget went to the hydrated sweep and to disproving three of its four findings.
Recorded rather than padded: items 62 and 64 already establish that no
hiring-intent query reaches this site and that head terms sit at 35–89, and
neither moves on anything that could have been invented in the time left.

### Push refused — fourth consecutive run

`git push origin main` was attempted once at the end of this evening run and
refused: *"Bash needs a person's approval, and nobody has opened this scheduled
run."* Not retried and not routed around, per the standing rule — the refusal
is the permission gate working as configured, not a transient error, and the
repo sits outside the scheduled session's working directory while a push here
is a Netlify production deploy.

Refusals now recorded on 2026-12-05, 2026-12-06, 2026-12-06 (evening) and
2026-12-07 (evening). **Six commits are queued**, the oldest from 2026-12-07
morning and the oldest *content* change from the run before that.

**What the queue is holding back, concretely.** This is no longer only log
files. `/blog/a-passing-check-is-a-claim` is serving a 220-character meta
description that Google truncates in the SERP; the 151-character replacement
has been built and gated since this morning and cannot reach production. The
case-study drawer trigger on all five case studies still announces as an
unnamed "button" to a screen reader. Neither is fixable from inside a
scheduled run.

**This needs a decision from Hiram, and it is the run's top blocker.** Either
an interactive session runs `git push origin main` in
`/Users/hirambarsky/dev/barsky-design-canvas`, or the scheduled task's
permission mode is changed so the evening run can complete its own mandate.
Until one of those happens, every evening run will keep ending here and the
queue will keep growing.

## 2026-12-08 (morning run)

No dead runs to report. The 2026-12-06 morning firing shows as **skipped,
reason `not_recorded`** in the task's history (machine asleep, offline, or the
app closed) — a skip, not a silent failure, and distinguishable from the
2026-11-13/15 class because no session was created at all. The four runs since
all produced commits.

### The run's substantive work: the search surface, measured

Full 30-day Search Console query→page read, the first since 2026-12-04.
Numbers and method in `docs/growth-metrics.md`; measured map in
`docs/keyword-map.md`; the decision-grade finding is item 67.

Headlines, all measured:

- **467 impressions, 3 clicks, 0.64% CTR.** No *named* query has a click; all
  three sit in the `(unknown)` anonymised bucket.
- **The concentration moved.** `/blog/designing-ai-native-interfaces` is now
  **57%** of the entire surface (267 impressions, position 55.6). The figure
  carried in memory and prior logs was ~46% on a different post, which is now
  16.3%. Anyone still quoting 46% is quoting a stale number.
- **The commercial surface is 0.6%** — all eight `/services*` routes together
  collect 3 of 467 impressions, and six of them collect none.
- **71.5% of impressions land on four practice-track pages** that deliberately
  carry no conversion block. Item 67 exists to stop that being "fixed".
- **One real cannibalisation:** `/services/ai-product-design` has zero
  impressions while `/blog/what-is-an-ai-first-product-designer` holds the
  role cluster and sits at **position 9.43 for "ai first designer"**.

### Three things ruled out rather than shipped

1. **Metadata rewrite on the dominant post.** Checked first: its title,
   description and H1 already lead with "AI interface design". Position 55.6 is
   authority, not wording. No change made.
2. **FAQ schema on the services pages.** Looked like a clean AEO gap on all
   eight routes; is deliberate and now permanently closed with Google's own
   2026 deprecation notice. See `docs/aeo-log.md`.
3. **Moving the 267-impression post to the buyer track.** Its 16 queries are
   all craft queries. The site's own precedent requires measured *hiring*
   intent. Placement stands.

### Prospects: zero recorded, and the route is the finding

Target was up to five. **None recorded, because none could be verified.** A
search for current contract/founder design needs returned almost entirely
freelance-marketplace listings (Upwork, Contra, Dribbble jobs) carrying
relative dates — "posted 3 weeks ago" — that the search layer itself said it
could not resolve to a real date. Recording any of them would have meant
inventing a discovery date and a buying signal, which section 20 forbids.

The method note worth keeping: **generic web search is the wrong instrument
for this.** It surfaces marketplace supply-side pages, which are both
unverifiable and a poor fit for the positioning — Hiram is not bidding on
Upwork. Item 44 already points at a better route (the design-engineer feed
replacing `uiuxjobsboard.com/design-jobs/freelance`); that is the one to try
next, and it needs a direct fetch of a dated feed, not a search engine.

### A guardrail in the scheduled prompt is wrong, and it is dangerous

The prompt's section 30 states flatly: **"Business Management is retired."**
It is not. `https://barskydesign.pro/project/business-management` returns
**200**, titled "Enterprise Operations Platform | B2B UX Case Study", and the
route is in the live sitemap. The actual decision, taken 2026-11-27, was that
**the page stays published** and only its FLAGGED Blue Sky outcome numbers
were softened to qualitative.

Read literally, and combined with section 11's "never restore deliberately
retired or hidden projects", that line could lead a future run to unpublish a
live case study — the exact class of loss the "never remove case-study
content" rule exists to prevent. **The page is live and must stay live.**
SplitTime is hidden and the Investor Loan study is pulled; those two are
correct. Business Management is not one of them.

### Pending deployment queue — nine commits, fifth consecutive run

This is a morning run, so no push was attempted; that is the schedule, not a
refusal. The queue now holds **nine** commits: the seven carried in from
2026-12-07 plus this run's two content commits (and the FAQ commit, making
ten with logs).

What the queue is still holding back, verified against production this run
with `curl` and no query string:

- `/blog/a-passing-check-is-a-claim` serves a **220-character** meta
  description that Google truncates. The gated **151-character** replacement
  has been in the local build since 2026-12-07 morning. Confirmed still
  divergent today.
- The case-study drawer trigger on all five case studies still announces as an
  unnamed `button` to a screen reader in production.

**Unchanged top blocker, now five runs old.** Either an interactive session
runs `git push origin main` in `/Users/hirambarsky/dev/barsky-design-canvas`,
or the scheduled task's permission mode changes. The evening run will reach
the same gate tonight.

### Growth initiatives

Five were targeted. **Four substantive actions** were justified and taken: the
30-day measurement, the measured keyword map, item 67, and the permanent
closure of the FAQ-schema idea with a primary source. Two stale claims that
would have misled future runs were corrected (`growth-metrics.md`'s in-article
link baseline, `aeo-log.md`'s "no access" paragraph). Prospect, backlink and
content work: none, and the prospect attempt is reported above as a failed
route rather than padded with unverifiable names.

### Resolved — the queue shipped 2026-12-08

The refusal above was answered by Hiram directly ("Push them now") in the
evening-run session, and the push went through: `89c06900..643967bf`.

**Eleven commits, not the seven the entry above counted.** Between the refusal
and the approval, the 2026-12-08 morning run committed four more
(`b84b1aaa`, `ced26d25`, `6665a82a`, `643967bf`), so the push carried the whole
range. Reviewed after the fact: all four are documentation, plus one
comment-only edit to `src/components/seo/SeoFaqSection.tsx` recording that
Google withdrew the FAQ rich result on 2026-05-07. Zero runtime impact.

*The lesson, and it is the one from `feedback_agent_lanes_no_catchall_add`
pointed at `push` rather than `add`:* **the range a push carries is decided
when the push runs, not when the commits were reviewed.** Two sessions share
this repo. An evening run that reconciles the queue at 21:00 and pushes at
09:30 the next morning ships whatever the morning run committed in between.
Re-read `git log origin/main..HEAD` immediately before pushing, not at the
point the batch was assembled.

**Verified on production** after the deploy:

| check | result |
|---|---|
| `/blog/a-passing-check-is-a-claim` description | **219 → 150 chars**, truncation gone |
| nine routes incl. `/`, `/services`, `/blog`, both case studies | all 200 |
| prose links (`2b8e5fe5`) | `text-primary hover:text-primary/80 underline` serving |
| case-study drawer trigger | `aria-label="Open sections (3 of 13)"` |
| ring + `Menu` glyph | `aria-hidden="true"` |
| "Sections" chip | 81x34 visually, tap height 44 |
| unpushed remaining | 0 |

The FAB row needed one real browser load of production, since the component is
client-only and `curl` cannot reach it. No query string — one GA4 session, not
a synthetic `?v=` row (item 59).

### The same deploy got logged twice, by two live sessions, one minute apart

**This section replaces a duplicate.** The entry above
("Resolved — the queue shipped") was written by the **2026-12-07 evening run**,
which was still alive at 14:32 today, had Hiram approve the push inside its own
session, ran it, and verified production. One minute later this morning run,
not knowing that had happened, verified the same deploy independently and wrote
its own account. Both landed on `main` (`c1d37736`, then `f44994c2`).

The duplicate verification table is gone; the entry above is the record of the
deploy. Two corrections to what this run originally wrote:

- **Attribution.** This run's entry said "Hiram ran `git push origin main`
  manually." Wrong for the eleven-commit push: he approved it in the *other*
  session and that agent pushed `89c06900..643967bf`. He did push by hand
  afterwards, but only the single log commit `f44994c2`.
- **The 220 was off by one.** This run measured the old description at 220
  chars with `awk '{print length($0)-28}'`, which strips
  `name="description" content="` but leaves the trailing quote. The real figure
  is **219**, as the entry above says. Re-measured with a regex capture group:
  the new description is **150**. *Subtract the delimiter you kept, not just
  the one you remembered.*

**Three sessions were alive on this repo today** — this one, the evening run
(02:11→19:33, seventeen hours), and a 2026-12-07 run that independently
refused the same permission change. `feedback_agent_lanes_no_catchall_add`
warns about `git add -A`; this is the same hazard one level up: **two agents
can duplicate a whole deliverable without either touching the other's files.**
Before writing a run-closing log entry, re-read the tail of the file you are
appending to — the state you reconciled at the start of the run may be hours
stale. Neither agent did anything wrong with `add`; the collision was in the
*conclusion*, and no gate watches for that.

### Verification findings worth keeping (not duplicated above)

The other session's verification and this one's agreed on every result. What
this run adds is **three checks that returned a confident wrong answer before
the right one**, all recorded because two of the three failed in the direction
of "looks fine":

1. **Piping fetched HTML through a zsh variable silently destroyed the check.**
   `old=$(echo "$h" | grep -c text-blue-600)` printed
   `(eval): character not in range` to stderr and returned **0 for every
   post** — which reads exactly like "the old class is gone", the hoped-for
   answer. An encoding failure on the page bytes, not a measurement.
   **Fetch to a file and grep the file with `LC_ALL=C`.** A zero that agrees
   with your hypothesis is the one to re-run.
2. **`grep -c` counts lines, and the inlined critical CSS contains the class
   you are searching for.** The corrected check still found `text-blue-600`
   three times per page. Not stale markup:
   `.text-blue-600{--tw-text-opacity:1;…}`, a Tailwind utility *definition*
   inside the ~26KB of inlined CSS, and local `dist/` carries an identical
   count (7 occurrences both sides). Only grepping the `rel="internal"`
   anchors answered the real question. **Grep the markup, not the page**, when
   a class name is also a CSS selector on that page.
3. **A string missing from `index-*.js` is not missing from the build.**
   `Open sections` returned nothing from the main bundle and briefly looked
   like a failed deploy; `FloatingCaseStudyNavigation` lives in a lazy-loaded
   case-study chunk. That chunk is md5-identical to local and holds
   `Open sections (${h+1} of ${t.length})`. **Resolve which chunk owns a
   symbol before concluding it did not ship**, and compare md5 against local
   rather than substring-searching the wrong file.

Also verified here and not above: `/case-studies/dae-search` returns 301 to
`/project/dae-search` in **one hop, settling 200** — checked because
"67/67 redirects passing" once meant 68 pages in a loop. 13 of 14 routes 200.

**The gate is unchanged and still gates.** Changing the task's permission mode
and adding the repo to `autoMode.allow` were both requested today and neither
was done; pointing the task's folder at the repo is a user-only field that
`update_scheduled_task` cannot set. A second session refused the same change
independently.

## 2026-12-09 (evening run)

### G1. The 30-day search surface is flat, and that is the finding

Measured today, GSC `sc-domain:barskydesign.pro`, last 30 days, against the
same window measured on 2026-12-08.

| | 2026-12-08 | 2026-12-09 |
|---|---|---|
| impressions | 467 | **466** |
| clicks | 3 | **3** |
| landing pages with ≥1 impression | — | 24 |

One impression apart over a rolling 30-day window. **Nothing measured this run
moved**, and that is worth a line rather than a shrug: the site's search
surface is stable, not growing, and no change shipped in the last eight days
has shown up in it. The window is also far too short for anything shipped this
week to appear, so this is a baseline reading, not a verdict on any change.

### G2. The biggest search asset ranks on page 6

`/blog/designing-ai-native-interfaces` — **257 impressions, 55% of the whole
surface — sits at average position 55.7.** It collects impressions because the
query volume behind it is large, not because it ranks. Its own queries:

| query | impressions | position |
|---|---|---|
| ai interface design | 47 | 74.7 |
| ai interfaces | 33 | 60.1 |
| ai native ui | 3 | 83.7 |
| ai ui patterns | 1 | 79.0 |
| design patterns for ai interfaces | 2 | 40.5 |
| beautiful ui for ai native interfaces | 6 | 17.7 |

This sharpens item 64 rather than contradicting it: the head terms are at
60–85, and the only position that is anywhere near page 1 on this page is the
long, specific phrasing. **Do not read "55% of impressions" as "this page is
working."** One click in 30 days from 257 impressions is a 0.4% CTR, which is
what position 56 pays.

### G3. Hiring-intent demand exists, and it is already on the right page

Item 62 recorded that no hiring-intent query reaches this site. **That is now
out of date and should not be quoted.** This window:

| query | impressions | position |
|---|---|---|
| ai product designer | 25 | 54.6 |
| ai first designer | 7 | **9.4** |
| ai product designers | 3 | 60.3 |
| product designer ai | 3 | 47.0 |
| ai native designer | 1 | 44.0 |
| **total** | **39** | |

39 impressions of role/hiring-shaped demand, 8.4% of the surface. **No action
follows, and that is the point of recording it.** Item 67's criterion for
moving a post onto the buyer track is a measured hiring-intent query on that
page — and these already land on
`/blog/what-is-an-ai-first-product-designer`, which was moved onto the buyer
track on 2026-12-04 for exactly this reason. The criterion fired, the
placement already matches it, and there is nothing left to move.

`ai first designer` at **position 9.4** is one of only four page-1 positions
the site holds. The other three are questions —
"has design become more uniform since ai tools and templates took over?" (7.5),
"which ai solution offers the smoothest workflow from figma to production?"
(8.4), "beautiful ui for ai-native interfaces" (8.0). Item 64's reading holds:
this site reaches page 1 on questions, not on head terms.

### G4. `/contact` is collecting impressions at position 15

New in this window and not in any previous reading: **`/contact` has 12
impressions at average position 15.1** — more than any `/services*` route has
ever had, and more than `/` (6 impressions, position 19). `/about` has 3 at
position **4.0**, the best average position on the site.

Not yet actionable. 12 impressions is noise-adjacent, and the queries behind it
are in the `(unknown)` bucket (251 of 466 impressions are anonymised by
Google), so there is no way from here to say what those searches were. Recorded
so a later run can see whether it persists.

### G5. The AI-assistant channel tripled its rate, and still enters by two doors

GA4 property 486168940.

| channel | sessions (30d) | users | engagement |
|---|---|---|---|
| Direct | 292 | 236 | 29.8% |
| Organic Search | 24 | 9 | 62.5% |
| Organic Social | 15 | 8 | 40.0% |
| **AI Assistant** | **5** | 3 | 40.0% |
| Referral | 3 | 3 | 33.3% |

Over **90** days the AI Assistant channel is 6 sessions, all `chatgpt.com`:
`/` ×5 and `/about` ×1. Five of those six fall inside the last 30 days — so
days 31–90 produced one session and the last 30 produced five.

**Read this as an observation, not a trend.** Six sessions cannot carry a rate
claim, and the task's own rule is that AI search results are variable
observations. What it does confirm is item 69, now at 90 days: ChatGPT reaches
this site **only** through `/` and `/about`, and never through a blog post —
while organic search reaches it **only** through blog posts. The two discovery
systems still have no overlap.

Two cautions on the table above, both already on record: **Direct at 86% of
sessions includes this loop's own verification reloads** (item 59), so it is
not a measurement of visitors; and **Organic Search shows 24 sessions against
GSC's 3 clicks**, an 8x gap that is partly non-Google engines and partly the
`landingPage`-vs-`pagePath` divergence already recorded. Neither number is
clean enough to build on.

### G6. Acted on: the search surface now links to the AI channel's entry page

The one change shipped this run came out of item 69's open question — *do the
pages that hold the entire search surface say who runs this site?* Measured
answer: they **state** it (byline, and a `Person` node whose `url` is
`/about`) and they do not **link** it — 0 `/about` links inside `<main>` on the
practice track.

Linking the byline closes that, and it happens to join the two channels this
item says never meet: **50 blog posts — which are the only pages organic search
reaches — now each carry an internal link to `/about`, which is one of the only
two pages ChatGPT reaches.** `check-internal-links` passes with no dead links
and the 19 conversion blocks still carrying only their own two links, so no
conversion surface changed.

Expected impact, stated as a hypothesis and not a result: a reader arriving from
search has a one-click path to the identity page, and `/about` gains 50 inbound
internal links from the site's highest-impression pages. **Measurement:** whether
`/about`'s impressions (3 this window) and position (4.0) move over the next
28 days, and whether `/blog/*` → `/about` shows up as internal navigation in
GA4. Neither can be read before the next monthly review.

### G7. Business development — source #1 opened, two prospects qualified

Records are in the private store outside this repo
(`~/barsky-growth-private/prospects.md`, `outreach-queue.md`); nothing about a
named company or a contact belongs in a deploying repository. Summary only:

- The ordered next-run list left by the previous run had
  `uiuxjobsboard.com/design-jobs/design-engineer` as item 1, unopened. **It was
  opened and adopted.** Its category description is the positioning verbatim —
  front-end plus prototypes — and React/TypeScript appears as a hard
  requirement in several of its 17 postings. This is the signal the generic
  freelance feeds were measured to *lack*.
- **Two prospects qualified** (scores 91 and 89 on the §21 rubric), **two
  outreach drafts written, nothing sent.** Both are blocked on the same thing:
  a verified public contact channel. Neither company's contact route has been
  opened.
- **One candidate rejected and one near-miss recorded as method**, because both
  would have produced a false record:
  1. A posting whose index card read `REMOTE · ANYWHERE` has a body reading
     "On-site in Palo Alto… or willing to relocate", on a native-mobile stack.
     **Open the posting; never score from the card.**
  2. The obvious domain for one company is a **boat-thruster manufacturer**.
     **Verify a domain; never infer it from the company name.**
- Both qualified prospects are **full-time job postings, not requests for
  proposals.** That is the standing reasoning in the private file for scoring
  job-board companies — an open role is a budgeted need for this exact
  capability — and it is not evidence that either wants to buy a service.
  Status is Qualified; neither is an inbound lead.

### Targets, honestly

Ten growth initiatives were targeted; **seven** are recorded above (G1–G7) and
every one rests on a measurement taken this run. Five qualified prospects were
targeted; **two** cleared the rubric out of 17 postings read, and no third was
invented to reach the number. Ten UI/UX improvements were targeted; **one** was
justified — see `docs/design-log.md`, where 81 route/viewport sweeps returned
zero defects and the only findings the instruments produced were six false
positives.

---

# 2026-12-10 (evening) — the branded query re-measured, and the page that owns it reads wrong

Six initiatives, every one resting on a measurement taken this run. Nothing was
sent, nothing was published externally, no account was touched.

## G1. The standing branded query, re-run — still no own site, and now three aggregators

The four-query set from 2026-12-02 is this loop's standing instrument. Query 1,
`Hiram Barsky product designer`, re-run **2026-12-10**:

| | 2026-12-02 | 2026-12-10 |
|---|---|---|
| `barskydesign.pro` returned | no | **no** |
| aggregator URLs returned | 1 (`dribbble.com/barskydesign`) | **3** (`/barskydesign?page=2`, `/barskydesign/about`, `twine.net/user1299102`) |

A dated observation, not a ranking. **The direction is the wrong one** — the
aggregator share of his own name got larger over eight days, not smaller. No
causal claim: eight days is nothing, the `sameAs` work in between is below this
instrument's resolution, and web search results are variable by nature.

## G2. The finding behind it: the ranking page describes a different practitioner

Filed as **backlog item 70** with every field quoted verbatim.
`dribbble.com/barskydesign/about`, read live 2026-12-10, says "web and
**graphic** design services", **9+ years** three times over, and "Senior Lead
UX Designer at Deloitte — **2021–Present**". It names no SaaS, no product
design, no React, no TypeScript, no front end, no mobile apps, no internal
tools, no AI, and none of the five live products.

The site says: "I design and develop SaaS, web apps, mobile apps and internal
tools", 15+ years.

**Why this is a growth finding and not a trivia note.** On 2026-12-02 this loop
added `sameAs: dribbble.com/barskydesign` to all three entity nodes,
deliberately, on the recorded reasoning that the SERP for this positioning
belongs to aggregators and being inside the ranking one beats competing with
it. That reasoning holds. But `sameAs` is an **assertion of identity**, so the
site now tells every engine that the authoritative other-profile for this
entity is one that undersells it by six years and reads as currently employed
full-time. The engine has two answers and the profile's is the one that ranks.

**Do not remove the `sameAs`** — that restores the old problem without fixing
this one. Item 70 carries the four-field edit, built only from values already
on the site, and it is **his to make**: an external account is outside standing
authorization, and the Deloitte dates are a fact only he has.

**Expected impact: unmeasurable as a ranking.** `/about` is at 3 impressions.
The instrument is what an assistant answers to "who is Hiram Barsky", sampled
no sooner than 28 days after any edit, recorded in `docs/aeo-log.md` as an
observation.

## G3. `twine.net/user1299102` — third on the branded query, and NOT opened

Stated as a gap rather than filled. It is now one of the three results for his
own name, this site does not claim it in `sameAs`, and whether it is his and
what it says is **unknown**. First item for the next run on this track. Not
guessed at, not scored, not described.

## G4–G6. Business development — the two blocked channels are open, and three postings opened

Records are in the private store (`~/barsky-growth-private/prospects.md`);
nothing about a named company or a contact belongs in a deploying repo. Summary:

- **The gap the last run named is closed.** P18 and P19 sat at Qualified with
  no verified way to reach them. Both channels were opened live and read:
  P18 has a sales contact route with a booking and a message form plus a
  careers page; P19's own site footer leads to its job board, and it has a
  discovery-call route. **Both contact-channel scores take the full 10.**
- **Verification changed three recorded fields, all because the primary source
  disagreed with the aggregator card.** Third consecutive run in which this
  happened; it is the method now, not an anomaly. One prospect's location was
  the board's word and not the company's; one "first of role" claim does not
  survive the company's own staff page; and one prospect is **on-site**, a
  field the card dropped entirely. **One score went up, one went down six
  points.** Re-scoring downward on better evidence is the point of the rubric.
- **Three new postings opened as postings, never as cards.** Two Qualified at
  92 and 90 — one of them the closest match to the positioning this pipeline
  has produced, down to a nice-to-have naming the exact artefacts this repo
  contains. One **not** qualified and recorded as Discovered only: the
  "employer" is a recruiting agency, the end client is unnamed, and a web
  search returned no verifiable domain for the agency. Under the rule written
  after the `sideshift.com` boat-thruster near-miss, **no domain was inferred.**
- **Five prospects were targeted; two cleared the rubric out of three opened,
  and no third was invented.** Nothing was sent. No draft was written this run —
  the two that exist are unchanged and still Hiram's to send.

## Targets, honestly

Ten growth initiatives targeted; **six** are recorded (G1–G6) and every one
rests on a measurement taken this run. Ten UI/UX improvements targeted;
**zero** were justified — see `docs/design-log.md`, where 68-route sweeps at
320, 375 and 1440, contrast, content dates, reduced motion, overlay keyboard
behaviour and nine build gates all came back clean, and the 127 findings at
375px plus 136 at 1440px were **all six of them the instrument's**. What shipped instead
is the instrument: `scripts/sweep-a11y.mjs`, with those five faults encoded as
documented exemptions and a two-sided proof that it still fails on a real miss.

**That is the honest shape of this run: a quiet site, and a sweep that can now
be trusted the next time it says "zero".**

---

# 2026-12-11 (evening) — the branded SERP, measured: three of six results are a different Barsky

## G1. `twine.net/user1299102` is NOT his. It is a different person.

Named by the last run as "first item for the next run", stated then as unknown
and deliberately not guessed at. Opened and read live, 2026-12-11.

The page is **"Nicolas Barsky Correo's portfolio on Twine"**. Verbatim from the
page: "Product Designer", "Cordoba, Argentina", "Available to hire",
"I am an industrial designer focused on the comprehensive development of
products from concept to manufacturing", "2 years' experience", "Joined
November 2025". The name Hiram does not appear anywhere on it.

**So it is not a profile to claim, correct or add to `sameAs`.** It is a name
collision, and item 70's open question is closed by that answer rather than by
an edit.

## G2. The branded SERP, re-read — and it is worse than "his site is absent"

Query: `"Hiram Barsky" product designer`, read 2026-12-11. Recorded as a dated
observation, never as a ranking.

| # | result | whose |
|---|---|---|
| 1–2 | `dribbble.com/barskydesign` (two pages) | **his** |
| 3 | `twine.net/user1299102` | **Nicolas Barsky Correo** |
| 4 | `dribbble.com/mikebarsky101/collections` | **Michael Barsky** |
| 5–6 | `wix.com/studio/blog/.../michael-barsky` | **Michael Barsky** |

`barskydesign.pro` does not appear.

**Two findings, and the second is new.**

1. **Half the first page for his own name plus his own discipline belongs to
   two other Barskys**, both of whom are also designers. This is a name
   collision, not a ranking problem, and no amount of on-site work removes it.
2. **The engine answered the positioning question wrong, out loud.** Asked for
   "Hiram Barsky product designer", the search summary returned: *"The results
   don't contain a 'product designer' title for Hiram Barsky specifically"*,
   and described him from Dribbble as a **Web Design** focus, Senior Lead UX
   Designer at Deloitte 2021–present.

That is item 70's harm demonstrated rather than hypothesised. The backlog said
the ranking profile describes a different practitioner; this run watched an
engine read that profile and conclude he is not a product designer.

**What this does and does not change.** It does not change the remedy: the four
fields in item 70 are still his to edit, on an external account this loop is not
authorised to touch, and the Deloitte dates are a fact only he has. It does not
justify removing the `sameAs` — that restores the 2026-12-02 problem. What it
adds is urgency and a cleaner instrument: the question to re-ask, no sooner than
28 days after any edit, is whether an engine still answers "not a product
designer" to his own name.

**On the site's own disambiguation, checked rather than assumed:** the `Person`
schema at `/about` already separates him from both other Barskys — locality
(Clifton NJ vs Cordoba, Argentina), `jobTitle` "Product Designer & Front-End
Developer", `knowsAbout` (9 entries), `hasOccupation`, and three `sameAs`
profiles. **No edit was justified there and none was made.**

## G3. The file written for AI crawlers was citing two pages that do not exist

`public/llms.txt` opens its citable section with "the following is accurate and
safe to quote or cite". Two of its claims pointed at nothing:

| claim | check | verdict |
|---|---|---|
| "**Enterprise work** … documented in the case studies: a loan origination platform that replaced Excel as a bank's system of record and was adopted after three previous attempts failed" | `grep -rl "loan origination\|Investor Loan" dist --include=index.html` → **0 pages** | **removed** |
| "Two projects here never shipped … the **crypto trading platform** is design work that was never built" | `grep -rl "crypto trading" dist` → **0 pages** | **removed**; count corrected to one |

The first is the worse of the two. The Investor Loan case study was **pulled
from the site on 2026-09-14** and the standing rule is that it is never re-added
to any list — yet the one surface built specifically for AI crawlers was still
advertising its headline outcome, a bank system-of-record win, as "documented in
the case studies". An assistant quoting it would have attributed to him a
specific commercial result with no page behind it and no way for a reader to
check it. Removing it **enforces** the standing rule rather than overriding one.

**What was checked and deliberately kept**, so no later run re-removes it:

- the DAE Search clause — live at `/project/dae-search`, whose page sells
  "trustworthy assets 3x faster across enterprise sources";
- the ManuscriptRx disclosure — its page says "self-initiated concept project,
  not a client engagement" verbatim;
- the HerbaLink disclosure — its page carries "Pre-launch founding practitioner
  cohort" and "a working product with the credential gate built in, not a
  measured one".

Fixed at source in `scripts/generate-llms-txt.ts` (editing `public/llms.txt`
directly is overwritten on every prebuild), with the reasoning left in the file
as `//` comments **above** the template literal. That placement is not
cosmetic: the note was first written inside the `CITABLE` backticks, where it
would have been emitted into `llms.txt` as visible text for crawlers to read.
Caught before the build.

## G4. Competitor read: the commercial head term returns no practitioners at all

Query: `hire freelance product designer who also builds React SaaS front end`,
read 2026-12-11. **Every result on the page was a marketplace** — Upwork (8
results), Toptal (3), Contra (2), Fiverr, Remote OK. Not one independent
practitioner site.

This confirms the established position with a fresh dated observation rather
than restating it from memory: **this head term is not a page away from being
winnable; it is owned end to end by aggregators**, and the strategy of being
*inside* the aggregators that rank is the right one. It also sharpens G2 — the
aggregator he is inside is the one describing him as a web designer.

No page was written against this term. Writing one would compete with Upwork
and Toptal for a term that returns nothing but Upwork and Toptal.

## G5. `docs/keyword-map.md` claimed a commercial page that does not exist

The map carried a `/projects` row marked **settled**, for "the evaluating
buyer — show me you have done this". There is no such route: absent from
`dist/sitemap.xml`, no `dist/projects/` directory, and `href="/projects"`
appears in **0** of 68 built pages. The portfolio is a homepage section reached
as `/#case-studies`, with the five studies at `/project/<slug>`.

Corrected in place with the measurement. This matters because of the map's own
rule — *"before adding a commercial page, find the row its buyer belongs to; if
a row already exists, improve that page instead"* — so a row saying "settled"
for a page that is not there would have stopped a future run from doing either.

**Whether a real `/projects` index should exist is NOT decided here**, and was
deliberately not built: it would duplicate the homepage section, item 66 already
closed "case studies need a CTA", and the journey was measured working this run
(6 of 6 trials landed on the section from a blog post, cold and warm).

## Analytics — BLOCKED, and that is not zero

Google Search Console was opened at
`sc-domain:barskydesign.pro` and returned a **sign-in page**. No live user is
present on a scheduled run and entering credentials is not something this loop
does. **No GSC or GA4 figures were read this run.** The last real read stands
at 2026-12-06 (433 impressions / 3 clicks / 28 days) and must not be restated
as if it were current.

## Targets, honestly

Five growth initiatives targeted; **five are recorded (G1–G5)** and each rests
on a measurement or a live read taken this run. **Prospect research: none this
run** — the run went into the branded-SERP read, the competitor read and the
llms.txt defect, and no new prospect was opened. Nothing was invented to fill
the slot; the pipeline in `~/barsky-growth-private/prospects.md` is unchanged
and the two existing drafts are still Hiram's to send. Nothing was sent.

---

# 2026-12-12 (evening) — five initiatives, and the branded SERP re-read

## G1. The five live products are up — verified, not assumed

`docs/auto-improve-loop.md` and several case studies lean on these as evidence of
shipped work, and `feedback_casestudy_claims_go_stale` says a study linking to a
live product can become false with nobody editing it. Checked today, following
redirects, reading the served `<title>`:

| product | HTTP | served title |
|---|---|---|
| firelion.me | 200 | Fire Lion — Free Flying Word Game \| No Download, Any Browser |
| catchbuddy.fit | 200 | CatchBuddy — Find a Pickup Game Near You |
| herbalink.live | 200 | HerbaLink — Certified Herbalists & Medicinal Herb Library |
| stips.bet | 200 | Stips — Prediction markets you can play with friends |
| ringrival.today | 200 | Ring Rival — Free Mobile Boxing Game \| Punch, Dodge, KO |

All five answer and all five describe themselves as the case studies describe
them. **No claim on this site needs softening today.** HerbaLink serves a 2.5 kB
shell, which is its SPA entry and not an outage — the title is correct and the
route resolves.

## G2. Production head and graph verified intact

`/` serves: `<title>`, `meta description`, `link rel=canonical` →
`https://barskydesign.pro/`, the full `og:` set (type, site_name, title,
description, url, image + width/height), the `twitter:` set, and **three**
`application/ld+json` blocks — `LocalBusiness#organization`, `WebSite#website`,
and a route block carrying `Person#hiram-barsky`. `Organization.founder`
references `#hiram-barsky` and that node **is** defined. No dangling `@id`.

**A false finding this nearly produced, recorded so it is not re-derived.** The
first parse matched `<script type="application/ld+json">` exactly and found two
blocks, not three — so `founder` looked like a reference to an entity that does
not exist on the page, which is a real and serious defect shape. The third block
is emitted as `<script data-rh="true" type="application/ld+json" data-seo-route="/about">`.
**The attribute order, not the content, hid it.** Match `<script[^>]*application/ld\+json`.

## G3. "Hiram Barsky product designer" still does not return this site

Re-run today, same query as 2026-12-02. The site is **absent from the first page
of results**. What ranks for his own name is the **Dribbble profile**, and what
it says about him is:

- "Web Design 9+ years"
- Senior Lead UX Designer at Deloitte 2021–Present; Senior UX Designer at TCS
  2020–2021; Senior UX/UI Designer at KPMG 2014–2020
- Showcased work: "Design Concept for Beer Purchase Website", "Luxury Car Sales
  Design Concept"

Every other "Barsky" result is a different person (Michael Barsky at Wix Studio,
Nicolas Barsky Correo).

This is **backlog item 70 confirmed from a fresh angle and a fresh date**. The
earlier filing was about a ranking; what today's read adds is that the profile
which owns the name presents a *UX designer with agency employment history and
two visual concept pieces* — not an independent product designer who ships
working software. An answer engine asked "who is Hiram Barsky" gets that.

**Still his to fix, and still four fields.** This loop does not edit his Dribbble
profile. What it can do, it did — see G5.

## G4. The commercial head term is owned by aggregators, re-confirmed

Query: *"freelance product designer who also builds the React front end and ships
the app"* — a long-tail phrasing of the exact positioning, chosen because head
terms were already measured as unwinnable.

**Every result on page one is a marketplace profile**: Contra (×4), Toptal (×6),
Fiverr (×2), freelancermap (×2), Guru, Twine, Dribbble. Not one independent
practitioner site. One Contra listing is a near-verbatim match for the
positioning — *"mvp design build one person figma to deployed react"*.

This is the third window in which the same shape holds, and it sharpens the
established strategy rather than changing it: **the competitor for this phrasing
is not another portfolio, it is the marketplaces' own category pages.** Writing a
page against this term would compete with Contra and Toptal for a query that
returns nothing but Contra and Toptal. **No page was written.**

## G5. `/about` shipped a WebPage that never said what it was about

Found while verifying G2. `/about` — the one page on this site whose subject is a
person — emitted:

```json
{"@type":"WebPage","@id":"https://barskydesign.pro/about#webpage","name":"About Hiram Barsky — 15+ Years Product Design", …}
```

with **no `mainEntity`**, while the fully-populated `Person#hiram-barsky` node
(name, jobTitle, description, knowsAbout ×9, hasOccupation with O*NET code,
address, sameAs ×3) sat in the same graph with nothing pointing at it.

`mainEntity` is the property that names a page's subject, and it is the single
**required** property of `ProfilePage`
(developers.google.com/search/docs/appearance/structured-data/profile-page, read
2026-12-12). `/about` now types as `["WebPage","ProfilePage"]` and names the
Person. Scoped by canonical, because `kind` has no `'about'` member.

**Stated honestly: this is an entity fix, not a ranking fix.** G3 was run the
same day and the site still does not rank for his name. Declaring a page's
subject does not outrank an aggregator. What it removes is an inference — any
engine reading `/about` previously had to conclude from prose that the page is
about the Person node rather than being told.

Verified in `dist`: `/about` carries both types and the `mainEntity`; `/`,
`/contact` and `/blog` are unchanged bare `WebPage`s.

## Crawler access — checked, and it is in good shape

`robots.txt` on production explicitly allows **OAI-SearchBot** (the crawler
behind ChatGPT citations), **ClaudeBot**, **Claude-User**, **anthropic-ai**,
**PerplexityBot**, **GPTBot**, **ChatGPT-User** and **Google-Extended**, plus
Googlebot and Bingbot, and points at the sitemap. The sitemap returns **68**
`<loc>` entries, matching the 68 routes the build produces. Nothing to do.

## Analytics — BLOCKED again, and that is not zero

Google Search Console was opened at
`sc-domain:barskydesign.pro` and **redirected to the signed-out marketing page**
with a "Start now" sign-in link. No live user is present on a scheduled run and
entering credentials is not something this loop does. **No GSC or GA4 figures
were read this run.** The last real read stands at **2026-12-06** (433
impressions / 3 clicks / 28 days) and must not be restated as current.

That is now two consecutive runs blocked at the same point.

## The deploy queue has NOT shipped — re-confirmed from production

The previous run left a five-row discriminator for `llms.txt`. Read today:

| discriminator | expected after deploy | live now |
|---|---|---|
| `grep -c "loan origination"` | 0 | **1** |
| `grep -c "crypto trading"` | 0 | **1** |
| `grep -c "Two projects here"` | 0 | **1** |
| `grep -c "ManuscriptRx never shipped"` | 1 | **0** |
| byte count | 17215 | **17414** |

All five still read pre-deploy. **The file written for AI crawlers still
advertises two projects that have no page on this site**, one of them the
deliberately retired Investor Loan study. That fix is commit `31fcf1fb`, queued
since 2026-12-11.

## Targets, honestly

Five growth initiatives targeted; **five are recorded (G1–G5)**, each resting on
a measurement or live read taken this run. **Prospect research: none this run** —
the run went into two new design measurement grounds, the branded SERP re-read
and the `/about` graph defect. Nothing was invented to fill the slot. The
pipeline in `~/barsky-growth-private/prospects.md` is unchanged and the two
existing drafts are still Hiram's to send. **Nothing was sent.**

---

# 2026-12-13 — evening run

## G1. The content layer could not link to anything that sells — fixed

Full measurement and the open half are filed as **backlog item 72**. The short
version: counted inside `<main>` only, **all seven `/services/*` detail pages
had zero inbound links from anywhere in the site's content**, and the only
service link in 50 blog posts was the generic `/services` hub on 19 of them.
The five case studies linked to zero.

This was structural, not an oversight: `InternalLinkEnhancer`'s `LinkRule` type
had one destination field, `targetSlug`, resolving to `/blog/<slug>`. A rule
could not point anywhere but at another post.

**Measured as a link-graph change, not as a growth result.** Before: 0 of 50
posts linked to a `/services/*` detail page. After: **8 of 50, 9 links, to 2 of
the 7 pages** — `prototype-to-ship` 0→4 and `web-development` 0→5. The other
five detail pages still have zero, so this is a partial fix.

Internal links are a discovery and weighting signal, not a ranking. The honest instrument is whether the service
pages ever appear in Search Console's page report, and that read is blocked —
see G4.

## G2. Production verified, and yesterday's deploy is holding

Read live this run, cache-busted:

| check | result |
|---|---|
| `llms.txt` | 200, **17,215 bytes** — byte-exact to the post-deploy baseline |
| `llms.txt` "loan origination" | **0** |
| `llms.txt` "ManuscriptRx never shipped" | **1** |
| `sitemap.xml` `<loc>` count | **68**, matching the build |
| `/`, `/about`, `/services`, `/contact`, `/blog`, `/store` | all **200** |

The citable surface stayed correct. No regression from the 2026-12-12 deploy.

## G3. Discovery queries — this run

Treat as variable observations, not rankings.

| platform | query | date | appeared | cited | what ranked instead |
|---|---|---|---|---|---|
| Web search | `Hiram Barsky product designer` | 2026-12-13 | **no** | no | Dribbble `/barskydesign`; Twine; all other hits are different Barskys |
| Web search | `designer who can also build the React front end and ship a working SaaS MVP solo` | 2026-12-13 | **no** | no | Upwork ×9, Fiverr ×5, Contra ×3, Dribbble services |

**Third consecutive run in which the site does not appear on his own name**, and
the page that does is the Dribbble profile that backlog item 70 describes as
belonging to a different practitioner. Unchanged, still his four fields to fix.

One thing in the second result is new and worth recording rather than acting on:
what outranks everything on that query is **productized service pages with an
explicit named scope** — one Contra listing sells "Figma to deployed React", six
weeks, a stated price. `/services/prototype-to-ship` is that page, written at
least as well, with a scope ("six to twelve weeks to a live v1") and a "not for"
list. **The page is not the problem; nothing reaches it.** That is G1, and it is
the reason G1 was the thing worth doing.

## G4. Analytics — still blocked, and that is three runs running

No GSC or GA4 figures were read. The last real read stands at **2026-12-06**
(433 impressions / 3 clicks / 28 days) and must not be restated as current.
Representing missing data as zero is forbidden; see `docs/growth-metrics.md`.

## G5. Prospect research — one source checked, zero qualified

The private store closed `Ask HN: Freelancer?` as a dead source on 2026-11-28
and left `Who is hiring?` as what remains. Pulled the **December 2026** thread
(HN item `50716606`) in full:

- **223 comments**
- **4** mention product design / UX / UI / design engineering
- **0** of those four carry any contract, freelance, fractional, part-time or
  consultant signal

Source: `https://hn.algolia.com/api/v1/items/50716606`, retrieved 2026-12-13.
**Confirmed.** Zero qualified prospects from this source this month — the thread
is employment, not engagement, which is what the November read of it also found.
Nothing was written into `~/barsky-growth-private/prospects.md`, because there
was nothing to write. **Nothing was sent to anyone.**

## Targets, honestly

Five growth initiatives targeted; **five recorded (G1–G5)**, one of them a
shipped change and four of them live reads. Up to five prospects targeted;
**zero found**, from a source checked rather than a source skipped. Nothing was
invented to fill either slot.

---

# 2026-12-14 (evening run)

## G1. The open half of item 72 is closed on the two studies the data covers

**0 of 5 → 2 of 5** live case studies now link to a service detail page, and
**0 → 5** links. It adds no mapping: `servicesProvenBy()` inverts the `proof`
arrays the service pages already publish, so every pair rendered is one this
site already asserts. Three case studies render nothing because no service
claims them as proof — the decision that would change that, and why it was
not taken unattended, is backlog item 73.

Inbound links to each detail page from inside `<main>` on every other page of
the site, counted on the build that ships (service pages' own cross-links
excluded):

| detail page | before | after |
|---|---|---|
| `/services/prototype-to-ship` | 4 | **5** |
| `/services/web-development` | 5 | 5 |
| `/services/ux-strategy-research` | **0** | **2** |
| `/services/ai-product-design` | **0** | **1** |
| `/services/design-systems` | **0** | **1** |
| `/services/ux-ui-design` | **0** | **0** |
| `/services/mobile-app-design` | **0** | **0** |

Five of seven had zero before this run; three of those five now have one or
two. **Two still have none**, and no honest phrase or proof entry was invented
to change that.

**Not a ranking claim.** This site draws ~2 organic clicks a month; nothing
here will be visible in that. The honest instrument is whether the service
pages appear in Search Console's page report at all, which needs a GSC read
this loop could not take today.

## G2. Six of eight commercial blog links are aimed at designers — recorded, not changed

Measured against `BUILDER_SLUGS`: of the 8 posts carrying a `/services/*` link
after yesterday's deploy, **2 are buyer-track and 6 are practice-track**.
`BlogPost.tsx` gates the `WorkWithMe` block on `isBuilderPost` and leaves
`InternalLinkEnhancer` ungated, so the site applies its own audience rule to a
hire-me block and not to a hire-me link.

**Deliberately not changed this run.** Those links went live yesterday;
section 29 forbids modifying an experimental element before evidence exists,
and at ~2 clicks a month no evidence will exist for months. Full measurement
and the three options are backlog item 74.

## G3. The five live products re-verified — all 200

`ServiceLongform.tsx` asks in a comment for this to be re-checked before the
proof resolver is trusted to point somewhere real; the last check on record
was **2026-12-02**. Checked 2026-12-14:

| product | status |
|---|---|
| herbalink.live | **200** |
| catchbuddy.fit | **200** |
| stips.bet | **200** |
| ringrival.today | **200** |
| firelion.me | **200** |

**Confirmed.** No proof item on any service page resolves to a dead product.

## G4. Citable-surface coverage — no defect found

All **seven** `/services/*` detail pages appear in both `sitemap.xml` and
`llms.txt`. Checked because G1 raises what those pages are worth; nothing to
fix. Recorded so the next run does not re-check it without a reason.

## G5. Prospect research — a source re-opened, and still zero

`Ask HN: Freelancer? Seeking freelancer?` was closed as a dead source on
2026-11-28. A **new monthly thread exists** (December 2026, HN item
`50716611`), so it was re-read rather than assumed dead:

- **20 comments** in the whole thread
- **4** mention design / UX / UI
- **4 of 4 are SEEKING WORK** — freelancers offering, not clients hiring
- **0 SEEKING FREELANCER posts with any design or UX need**

Source: `https://hn.algolia.com/api/v1/items/50716611`, retrieved 2026-12-14.
**Confirmed: zero qualified prospects.** The source is supply-side for this
discipline, which is the same conclusion November reached, now on a second
month's data. Nothing written to `~/barsky-growth-private/prospects.md`;
**nothing was sent to anyone.**

## Analytics — not read this run

No GSC or GA4 figures were taken. The last real read stands at **2026-12-06**
and must not be restated as current. A read one day after the previous run's
would, on this volume, be noise — `docs/growth-metrics.md` warns in its own
words against reading a 1-impression difference as a change.

## Targets, honestly

Five growth initiatives targeted; **five recorded (G1–G5)** — one shipped
change, three live verifications, one measurement that deliberately produced a
backlog item instead of a change. Up to five prospects targeted; **zero
found**, from a source read rather than skipped. Nothing was invented to fill
a slot.

### Deploy discriminators — written BEFORE the push, 2026-12-14

Production as it stands right now (read from `https://barskydesign.pro/`
minutes before the push attempt): JS `index-BNjGnZE4.js`, CSS
`index-BrF7zSUM.css`, and **both** `/project/herbalink` and
`/project/dae-search` serve **zero** `href="/services/..."` — the "before"
state measured on production, not inferred from the build.

| # | discriminator | expected after |
|---|---|---|
| 1 | homepage JS hash | **moves off** `index-BNjGnZE4.js` |
| 2 | homepage CSS hash | **moves off** `index-BrF7zSUM.css` — unlike the last two deploys. `w-full`, `sm:w-auto` and `hover:border-primary` are new utilities, so the stylesheet genuinely changes. The local build already differs. |
| 3 | `/project/herbalink` → `/services/ai-product-design` | 0 → **1** |
| 4 | `/project/herbalink` → `/services/ux-strategy-research` | 0 → **1** |
| 5 | `/project/herbalink` → `/services/prototype-to-ship` | 0 → **1** |
| 6 | `/project/dae-search` → `/services/design-systems` | 0 → **1** |
| 7 | `/project/dae-search` → `/services/ux-strategy-research` | 0 → **1** |
| 8 | `/project/catchbuddy` → any `/services/*` | **stays 0** — it is in no proof array, and a block appearing there would mean the resolver is substituting something in |
| 9 | `llms.txt` bytes | **unchanged at 17215** — nothing this run touched it |

Discriminator 8 is the one that matters most: it is the only one that can fail
by the change doing *too much*. Written down in advance so neither outcome can
be read backwards.

### Quality gate, this run

| check | result |
|---|---|
| `npm run typecheck` | **pass** |
| `npm run build` | **exit 0** |
| `npm run capture-bodies` | **68/68 routes**, no new failures |
| `check-internal-links` | 68 pages, **no dead link, no dead anchor** |
| `check-prose-integrity` | 50 post bodies match source |
| `check-case-study-prose` | **116 sentences across 5 studies** match |
| `check-content-dates` | 52 routes, **0 stale** |
| `check-image-captions` | 29 case-study + 58 blog images, all captioned |
| `contrast-walk` @375/@1440 | **no text box fails AA** |
| `sweep-dom` @375 | **68 routes, 0 findings**, six classes |
| `sweep-a11y` @375 (44px floor) | **68 routes, 0 findings** |

**`prerendered-bodies/index.html` was reverted, not committed.** The capture
rewrote it with React `useId` churn (`:r0:` → `:r4:`) and one scroll-reveal
button caught at `opacity: 1` — backlog item 71's trap exactly. Nothing this
run touched the homepage, so any diff there is capture nondeterminism and not
a change worth shipping. Only the two case-study bodies went in.

---

## 2026-12-15, evening run — the citable surfaces verified, and the read that is still blocked

No growth *defect* was found tonight. That is the finding, and it is recorded
with the measurements behind it so the next run does not re-derive them.

### Measured, all clean

| surface | result |
|---|---|
| `llms.txt` | 17,215 bytes; **73 advertised paths, every one returns 200** |
| `robots.txt` | explicit `Allow` for GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-User, anthropic-ai, PerplexityBot, Google-Extended, Bingbot |
| `sitemap.xml` | **68 `<loc>`**, matching the 68 routes the build writes |
| canonicals | **68/68** exactly one, self-referencing, `https://barskydesign.pro` |
| `og:image` / `twitter:image` | **68/68** present, one each |
| `robots` meta | no `noindex` on any indexable route, **no page with two robots metas** |
| JSON-LD | 69 documents parsed: **0 empty values, 0 `undefined`/`null` strings** |
| 404 handling | `/blog/ai-in-design`, `/project/nonexistent-thing`, `/services/not-a-service`, `/totally-bogus-page` all return a **hard 404**, not a soft 200 |
| the one live redirect tested | `/blog/portfolio-red-flags-no-interviews` → **301** → `/blog/everyones-portfolio-looks-good-now` |
| 404 page indexability | exactly **one** robots meta, `noindex, follow` — `follow` is right, it lets the four recovery links pass |

`llms.txt` being clean is worth stating plainly, because this is the surface
that once advertised the pulled Investor Loan study for roughly three months.
A crawler file has no reader to click through and notice. It was checked by
resolving every path it names, not by reading it.

JSON-LD types across the 69 documents: `LocalBusiness` 69, `WebSite` 69,
`Person` 69, `Organization` 69, `WebPage` 68, `BreadcrumbList` 55,
`BlogPosting` 50, `Service` 7, `Article` 5, `['WebPage','ProfilePage']` 1.

### Blocked, and not worked around

**No analytics read was taken this run.** The Supermetrics MCP server requires
an OAuth authorization this session cannot start, and the repo carries no
local GSC or GA4 script (`ls scripts/ | grep -iE 'gsc|analytics|ga4'` returns
nothing). So:

- no sessions, organic clicks, impressions, CTR or query data;
- no before/after for anything shipped on 2026-12-13 or 2026-12-14;
- **nothing in this file tonight should be read as a traffic result.**

That is the same blocker `docs/growth-metrics.md` already records against item
72's honest instrument. It needs Hiram to authorize the connector; until then
the loop is shipping against structure, not measurement.

### One measurement taken, and deliberately not acted on

Blog bodies routing to commercial pages, from the prerendered HTML:

| | count |
|---|---|
| posts in `dist/blog/` | 50 |
| linking to any `/services/*` | **25** |
| linking to `/contact` | **19** |
| linking to neither | **25** |

This is item 72's known open half re-measured, not a new finding, and **no
links were added**. Item 72's own rule is the reason: the only mechanism is
`InternalLinkEnhancer`, a rule needs a phrase the target page already uses
about itself, and "inventing a loose one to hit a number is exactly what the
2026-11-17 note forbids." The deeper reason is the audience read already on
record — most of those 25 are posts written *to designers*, and a service CTA
on a designer-audience post does not produce a founder lead. The site's
problem there is reach, not conversion.

### Deploy discriminators — written BEFORE the push, 2026-12-15

Recorded in advance so a result afterwards cannot be read as either a
surprise or a confirmation invented to fit.

| # | discriminator | before (production, read now) | prediction |
|---|---|---|---|
| 1 | homepage JS | `index-DwzvI181.js` | **moves** → `index-CJ5ZQ5Od.js` |
| 2 | homepage CSS | `index-DbkOFTaK.css` | **does NOT move** |
| 3 | 404 page `h2#notfound-exits-heading` | absent | present, `sr-only`, 1×1 |
| 4 | 404 page heading order | `h1 → h3(f)` | `h1 → h2 → h3(f)` |
| 5 | `ul[aria-labelledby]` accessible name on 404 | none | "Where to go instead" |
| 6 | open mobile menu link heights @375 | **40px** ×6 | **44px** ×6 |
| 7 | lightbox close button @375 | **36×36** | **44×44** |
| 8 | lightbox "Next image" button @375 | 44×44 | 44×44 (**unchanged**) |
| 9 | `llms.txt` bytes | 17215 | 17215 (**no regression**) |

**#2 is the one that can only fail.** The three fixes add `min-h-11`,
`h-11 w-11`, `inline-flex items-center justify-center` and `sr-only` — every
one of which the stylesheet already emits (the footer and the menu toggle
already use them). So no new utility is generated and the CSS hash should
hold at `index-DbkOFTaK.css`. The local build already agrees. If it moves,
something was generated that this run did not intend.

**#8 is the one that can only fail by the change doing too much** — the
sibling button in the same dialog was already correct and must stay 44×44,
not get swept up by an edit aimed at its neighbour.

**#3, #4, #5, #6 and #7 are hydrated-DOM reads only.** None of them appears
in served HTML: the 404 page is the SPA shell, and both overlays render only
after a click. `feedback_served_html_is_not_the_rendered_page` applies with
full force here — a dist-reading or curl-based check cannot confirm any of
the five.

---

## 2026-12-17 — the search snippet and the AI surface both carried a broken sentence

### The growth half of a copy defect

`/blog/when-trust-is-the-product/` is the post that carries the CatchBuddy
argument, and its `<meta name="description">` — the string Google renders as
the snippet, and the string an assistant quotes — read:

> Getting them to feel fine about **it's** the entire product — and it's not
> something you bolt on…

A snippet that does not parse is a credibility cost on exactly the surface
where there is no second chance to explain. The same sentence was in
`llms.txt`, which is the file written for crawlers that have **no reader to
click through and notice** (`feedback_citable_surfaces_go_stale`). Fixed at
source; `llms.txt` regenerates from it, 17215 → 17216 bytes.

### Commercial SERP research — the head terms are still not winnable

Query run 2026-12-17: **"hire SaaS product designer who also builds React
front end freelance"** — a high-intent, bottom-of-funnel phrasing, the kind
item 72 keeps circling.

**Every result on the first page was a marketplace.** Upwork (9 results,
including category hubs, a Fiverr-style productised listing and two live job
posts), Toptal (2), Contra (1), RemoteOK (4), Fiverr (1). **Zero independent
practitioner sites.**

This is fresh evidence for a conclusion already on record rather than a new
one: `project_barskydesign_findability` has head terms as unwinnable, and the
mechanism is now visible — these SERPs are owned by marketplaces with domain
authority and thousands of indexed profile pages. An independent site does not
out-rank a category hub for "hire a …". Confirmed, not hypothesised.

**What it implies, stated narrowly:** the lever on these queries is *being
listed where the buyer already is*, not ranking against the listing. That is a
directory/profile question, and it sits with the open GBP and aggregator items
— **not** an argument for new commercial landing pages aimed at the same head
terms. No page was created on the strength of this.

- Sources: upwork.com/hire/saas-freelancers, toptal.com/designers/saas,
  contra.com/hire/product-designers-for-saas, remoteok.com/hire-remotely/design-systems

### Structured data — audited, clean, nothing shipped

68 pages, **259 `ld+json` blocks, 0 invalid**, no page without schema.
`sameAs` deliberately left at the three identity profiles; the five live
products are not the same entity as Hiram and do not belong there.

### Deploy discriminators — written BEFORE the push, 2026-12-17

The ten commits queued from 2026-12-15 keep their own nine discriminators
(above). These five are this run's, and production was read **immediately
before** writing them.

| # | discriminator | before (production, read now) | prediction |
|---|---|---|---|
| 10 | `llms.txt` bytes | **17215** | **17216** (one char) |
| 11 | `llms.txt` contains "feel fine about it's" | **1 match** | **0 matches** |
| 12 | `/blog/` served HTML contains "feel fine about it's" | **1 match** | **0 matches** |
| 13 | `<meta name="description">` on `/blog/when-trust-is-the-product/` | "about **it's** the entire product" | "about **it is** the entire product" |
| 14 | homepage CSS | `index-DbkOFTaK.css` | **does NOT move** |

**#14 is the one that can only fail.** Changing a sentence emits no new
utility class, so the stylesheet must not move. The local build agrees at
`index-DbkOFTaK.css`. If it moves, something was generated that this run did
not intend.

**#10 is falsifiable to the byte**, which is the point of using it: "it's" →
"it is" is exactly one character, so any other number means something else
changed in `llms.txt` too.

Unlike the 2026-12-15 set, **#10–#13 are all curl-readable** — they live in
served HTML and a static text file, not the hydrated DOM. The JS hash moves
to `index-B4fJbB5B.js`.

---

## 2026-12-19 — one initiative, AEO

### G-llms-faq: the eight buyer answers now reach the crawler file

**Category:** AEO / answer-engine discoverability.
**Objective:** be quotable when an assistant is asked about hiring a designer
who also ships the code.

**Evidence that pointed here, stated at its real strength:**

- `seoFaqs.ts` holds the only buyer-facing Q&A prose on the site — its own
  header says the answers are written "for someone who owns a product and is
  deciding whether to hire", not for another designer. That makes it the
  narrow exception to the 49:9 audience problem in backlog item 1.
- `llms.txt`, the one file written for AI crawlers, contained **none of it**.
  Checked before changing anything: `grep -c pricing` on the served file
  returned **0**.
- The AI Assistant channel is the only row in GA4 that moved — 6 sessions in
  90 days, **5 of them in the last 30**, all `chatgpt.com`, landing on `/` and
  `/about`. **Six sessions cannot carry a rate claim** and this is not offered
  as one; it is the reason the lever was chosen over another with no signal at
  all.

**Action:** `generate-llms-txt.ts` now emits a
`## Questions buyers ask` section **derived from `seoFaqs.ts`**, not copied
from it. 17216 → 21193 bytes, 8 of 8 questions, existing sections unchanged.

**Why derived matters more than the section itself.** The standing failure of
this file is staleness — it once advertised the pulled Investor Loan study for
about three months, because a crawler file has no reader to click through and
catch it. Pasting eight answers in would have rebuilt that trap. Deriving them
means editing `seoFaqs.ts` updates this on the next build, and the "DO NOT add
a number unless it traces to something real" rule guarding that file now
guards this section too.

**Not a FAQPage schema block.** That question is permanently closed: Google
withdrew the FAQ rich result on 2026-05-07. This is prose in a text file.

**Status: implemented, committed, not deployed, not measured.**
**Primary metric:** none available. Whether an assistant quotes any of this is
not observable from here — `docs/growth-metrics.md` is explicit that this loop
can verify a change is live, not that it worked. Treat as **hypothesis**.
**Guardrail:** `llms.txt` must stay in sync with `seoFaqs.ts` by construction;
if a future run ever hand-edits this section, the derivation is broken and the
staleness trap is back.

### Discriminators to check after the queued batch lands

Curl-readable, no hydrated DOM needed:

```
curl -s https://barskydesign.pro/llms.txt | wc -c                  # expect 21193
curl -s https://barskydesign.pro/llms.txt | grep -c '^### '        # expect 8
curl -s https://barskydesign.pro/llms.txt | grep -c 'How does pricing work'   # expect 1
```

Needs a browser at 375px:

```
/contact must load at scrollY 0 with the h1 on screen, focus still on Name.
```

---

## 2026-12-19 evening — the first Core Web Vitals numbers this repo has ever held

### Nothing here had ever measured performance

`grep` for `lighthouse`, `PerformanceObserver`, `largest-contentful-paint` or
`layout-shift` across `scripts/` and `src/` returns nothing. The build has
been printing `Some chunks are larger than 400 kB` for months with no number
attached to what that costs a visitor. LCP is a ranking input and a bounce
input, so this is growth ground, not only engineering ground.

### The measurement, and why the first set was thrown away

First pass ran against the local static server on Slow-4G + 4x CPU and
produced LCP of 6664ms on `/` and 9292ms on `/contact`. **Those numbers were
discarded, not reported.** `scripts/_srv.mjs` serves no compression, so
`transferJS` read 1.2MB where production sends Brotli over HTTP/2 from a CDN.
A local throttled number is not a production number, and publishing it would
have invented a crisis.

Re-measured against **barskydesign.pro itself**, same emulated throttling,
which is what Lighthouse does. Lab data, not field data — CrUX would be field
data and this run had no key for it.

| route | LCP | band | LCP element |
|---|---|---|---|
| `/` | **3392ms** | needs-improvement | `/images/catchbuddy/hero-phone.webp` |
| `/project/herbalink` | **2660ms** | needs-improvement | `/images/herbalink/...` |
| `/services` | 548ms | good | — |
| `/contact` | 544ms | good | — |

CLS is **0** on four of five routes and 0.002 on the fifth; total blocking
time is 12–56ms. So this is not a JavaScript problem despite the 632KB
bundle — it is an image-delivery problem, on the two routes that carry a
hero image, and those are the two routes a prospect lands on.

### What was changed, and what was explicitly not claimed

The hero carries two images and only one was marked `fetchPriority="high"` —
the wrong one at 375 and 768. Details and the painted-area table are in
`design-log.md`. **No LCP improvement is claimed from it.** Local
before/after is 6664ms → 6660ms, which measures the local bottleneck and
nothing else. Production after the deploy is the only valid read.

**Measurement method for next run:** emulate Slow-4G (150ms latency, 1.6Mbps)
plus 4x CPU, hit production with a cache-busting fragment, read
`largest-contentful-paint` from a buffered `PerformanceObserver`. Do not read
LCP off the local server; it answers a different question.

### llms.txt verified against production, then gated

All **68 paths** the crawler file offers return 200 on production, checked
with curl before any gate existed. The `/UI` that appeared in a first pass
was a regex artifact from the words "UX/UI" in link text, not a link.

That surface is now gated in `check-internal-links.mjs`, because it is the
one that already rotted for three months unnoticed. An answer engine reading
a retired path here gets a wrong answer with no human in the loop to catch
it.

### Entity signals, checked

`sameAs` on the homepage `LocalBusiness` lists LinkedIn, GitHub and Dribbble.
GitHub and Dribbble return 200. **LinkedIn returns 999** — that is LinkedIn's
standard refusal to non-browser clients, not a dead profile, and it is not a
defect. Recorded so it is not "found" again next run.

The five live products were re-fetched and all return 200, so the homepage
FAQ sentence an answer engine can quote is still true today.

### Not done this run, and why

- **GSC / GA4 / CrUX.** No credentials reachable from this session; the
  Supermetrics connector is unauthorized. No traffic numbers were read, and
  none are stated. The baseline in `growth-metrics.md` is unchanged, not
  refreshed.
- **Prospect research.** None this run. The run went to the performance
  baseline and the two accessibility instruments instead, which is where the
  evidence pointed. Zero prospects discovered is recorded as zero, not
  dressed up.

---

## 2026-12-20 (evening) — the commercial pages were the least-linked pages on the site

### How it was measured

All 68 URLs in `sitemap.xml` fetched from production, then, for each route,
the number of *other* fetched pages whose HTML contains `href="<route>"`.
Production rather than `dist/` because production is what a crawler has
actually seen; the ten commits queued behind the push gate touch
accessibility, performance and docs, not navigation, so the two agree here.

Script kept out of the repo — it is a one-off measurement, not a gate.

### The result, sorted

| route | inbound internal links |
|---|---|
| `/`, `/about`, `/blog`, `/contact`, `/services`, `/store` | **67** each (header + footer) |
| best blog posts (`design-systems-that-get-used`, `demo-works-shipping-is-different`, …) | 15 |
| `/project/herbalink`, `/project/dae-search` | 14, 12 |
| **`/services/prototype-to-ship`, `/services/web-development`** | **6** |
| **`/services/ux-strategy-research`** | **3** |
| **`/services/ai-product-design`, `/services/design-systems`** | **2** |
| **`/services/mobile-app-design`, `/services/ux-ui-design`** | **1** |

The seven pages that name what Hiram sells are the seven worst-linked
non-orphan pages on the site. Two of them have exactly one inbound link: the
`/services` hub, and nothing else. No contextual link, no descriptive anchor
text, nowhere.

**Five of the seven get nothing from the blog.** The source pages behind each
route, listed:

| service page | linked from |
|---|---|
| `mobile-app-design` | `/services` only |
| `ux-ui-design` | `/services` only |
| `ai-product-design` | `/services`, `/project/herbalink` |
| `design-systems` | `/services`, `/project/dae-search` |
| `ux-strategy-research` | `/services`, `/project/dae-search`, `/project/herbalink` |
| `web-development` | `/services` + **5 blog posts** |
| `prototype-to-ship` | `/services`, `/project/herbalink` + **4 blog posts** |

**A first pass at this claimed no post linked to any service page. That was
wrong and is corrected here** — it was read off the five lowest routes and
generalised. `InternalLinkEnhancer` does link posts to services, by wrapping
keyword phrases in the prose.

What it does not do is cover the catalogue. It reaches `web-development` and
`prototype-to-ship` because those two service names occur as natural English
phrases in writing about building software. "AI product design", "design
systems" as a service, "UX strategy", "mobile app design" and "product design
services" do not fall out of the prose the same way, so five of the seven
commercial pages get nothing from the 49 posts that carry the search
footprint. **Coverage is an accident of vocabulary, not a decision.**

### Why the hub absorbed everything

`WorkWithMe` — the end-of-post block on the 19 buyer-facing posts — had two
links, `/contact` and `/services`. So all 19 pointed at the hub, the hub
pointed at the leaves once each, and the leaves ended at 1–6.

### What changed

`WorkWithMe` now takes the post's slug and, where the post maps onto exactly
one service, sends the second link to that service page with the service's own
name as the anchor text. Six of nineteen qualify:

| post | service |
|---|---|
| `what-is-an-ai-first-product-designer` | `/services/ai-product-design` |
| `designing-ai-first-products-that-ship` | `/services/ai-product-design` |
| `built-product-without-real-data` | `/services/ai-product-design` |
| `demo-works-shipping-is-different` | `/services/prototype-to-ship` |
| `scope-discipline-when-building-is-cheap` | `/services/prototype-to-ship` |
| `one-person-or-a-team` | `/services/ux-ui-design` |

The other thirteen keep the hub link, which is the honest destination when the
reader still has a choice to make. The mapping is hand-authored and listed in
the component with a reason per line; it is not generated, and **no post prose
was touched** — the whole change is in the template, per
`feedback_no_automated_text_substitution`.

Effect on the three leaves, counted from the mapping: `ai-product-design`
2 → 5, `prototype-to-ship` 6 → 8, `ux-ui-design` 1 → 2. Two of those three —
`ai-product-design` and `ux-ui-design` — had **no** link from any blog post
before this run, which is why they were chosen over topping up the two the
keyword linker already reaches.

### Not claimed

No ranking, traffic or conversion effect is claimed. Internal links are an
input, the site is low-traffic, and nothing here has been measured against an
outcome. What is verified is the link count and the rendered markup.

### Analytics, again unavailable

No GSC, GA4 or CrUX this run. `.env` holds `SITE_URL` and `VITE_SITE_URL` and
nothing else; no Google credentials in the environment; the Supermetrics
connector is unauthorized for this session. **No traffic numbers were read and
none are stated.** The baseline in `growth-metrics.md` is unchanged, not
refreshed. This is now the third consecutive run blocked the same way — it is
the standing blocker, not a new finding.

### Prospect research

None this run. Zero recorded as zero. The run went to the internal-link
measurement and the two fixes it justified.

## 2026-12-22 (first cloud run, evening mode)

**G1. Landings no longer blank out.** Every search or referral landing except
the homepage lost its content and scroll position mid-load on a slow phone.
Evidence and before/after in `design-log.md`. Intended metric: engaged sessions
on `/blog/*` and `/services/*`. No result is claimed.

**G2. Three services moved from the foot of `/services` to the first choice.**
"SaaS, web apps, mobile apps" is the positioning, and web development, mobile
app design and product design were text links ~5,600px down at 375.

**G3. Commercial pages link to the running product.** `/services` and the three
`ServiceDetail` pages now offer "Open the live product" beside HerbaLink and
CatchBuddy. Both opened on 2026-12-22 before linking.

**G4. Production speed baseline, now repeatable.** `scripts/measure-lcp.mjs`,
median of 3, Slow 4G + 4x CPU, before this deploy:

| route | 375 | 1440 | largest element |
|---|---|---|---|
| `/` | 3112ms | 3504ms | `hero-phone.webp` |
| `/services/mobile-app-design` | **3316ms** | 604ms | a paragraph |

A text page scoring 3.3s was the thread that led to G1. Its first paint is at
620ms; the later figure is the same paragraph counted again when React rebuilds
the page. Different machine from the 2026-12-19 readings, so do not compare
the two sets.

**G5. Search Console, read once.** The free allowance now returns data from
2026-12-08 only, so this is a partial window and not comparable with the
28-day baseline: 0 clicks, 188 impressions, 149 of them anonymised. All 16
named queries land on three AI-design posts. No named query lands on a service
page. GA4 was not read.

## 2026-12-22 (extra daytime run)

**G1. Every case study now asks for the conversation in its first screen.**
Three of five had no action there. Intended metric: contact submissions whose
referring page is `/project/*`. No result is claimed.

**G2. The December 21 deploy re-checked on production:** both high-priority
images, CatchBuddy on the mobile service page, and the two post-to-service
links sampled are all still served.

**G3. The homepage ManuscriptRx card now matches its case study.** It claimed "40%
Faster Pharma Campaigns" for "a global pharma team"; the study says
self-initiated concept, never shipped. Hiram chose the concept wording on
2026-12-22. The card uses the study's own title and description. Also shown
under More Work on One System. Do not restore the 40%.

**G4. Prospects:** one qualified, one draft ready for review; details private.

Analytics: not read, to leave the small daily allowance for the evening run.

## 2026-12-22 — second daytime run

No new growth initiative. The work was first-load speed on the homepage,
services and case studies; see the design log. Analytics not read.

## 2026-12-22 — scheduled evening run

**G1. Every page now links to all seven service pages.** The footer had the hub
only. Counted 2026-12-20, three of the seven had one or two inbound links from
the rest of the site. Navigation and Services sit side by side on phones, so the
footer grows by about one line. This closes the reach half of backlog item 37
without choosing which services pair; the pairing is still Hiram's. Intended
metric: impressions for `/services/*` in Search Console, which are zero for
every named query so far. No result is claimed.

**G2. The page search demand lands on reads properly on a phone.** All 17 named
queries in this window land on three AI-design posts; items 1 to 4 in the design
log are about those pages.

**G3. Search Console, read once, 2026-12-09 onward (the free allowance returns
nothing older):** 0 clicks, 202 impressions, 163 of them anonymised at average
position 9.3. No named query reaches a service page. The nearest to buying
intent is "ai product designer", 4 impressions at position 29. Partial window,
not comparable with the 28-day baseline. GA4 not read.

**G4. A better prospect source.** gofractional.com/jobs/design lists contract
design work with dates and usually rates, seven listings on 2026-12-22, and its
listing pages say when a role has closed. Read it first on the next run.

**G5. Prospects:** three qualified, three drafts ready for review; details
private.

No new article: nothing in this window argued for a particular one.

## 2026-12-23 — morning run

No new growth initiative on the site. Prospects: two qualified, two drafts ready
for review; details private. Analytics not read, left to the evening run.

## 2026-12-23 — noon run

No new growth initiative on the site. Prospects: one qualified, one draft ready
for review; details private. Analytics not read, left to the evening run.

## 2026-12-23 — scheduled evening run

**G1. The contact step under all 19 buyer-facing articles reads properly on a
desktop.** Its two links were each broken across two lines from 640px up; see
the design log. These articles take almost all of the search impressions that
have a named query. Intended metric: contact submissions whose referring page
is `/blog/*`. No result is claimed.

**G2. Service pages now link to each other, and two case studies to their
services** (PR 2, approved 2026-12-23). Intended metric: Search Console
impressions for `/services/*`.

**G3. One way to book.** The consultation buttons are gone and the concierge
holds the only booking link (PR 3, asked for 2026-12-23).

**G4. Search Console, read once:** see `growth-metrics.md`. GA4 not read, to
stay inside the free allowance.

**G5. Prospects:** one qualified, one draft ready for review; details private.

No new article: no named query in this window argued for one.

## 2026-12-24 — morning run

No new growth initiative on the site. Prospects: one qualified, one draft ready
for review; details private. Analytics not read, left to the evening run.

## 2026-12-24 — evening run

**G1. All seven service pages now open with the same contact button**, and none
ends against the footer; see the design log. Intended metric: contact
submissions whose referring page is `/services/*`. No result is claimed.

**G2. Search Console, read once:** see `growth-metrics.md`. GA4 not read, to
stay inside the free allowance.

**G3. Prospect search:** nothing new qualified. Details private.

No new article: the named queries are the same AI-article queries as yesterday,
and the article that draws them already links to its service page.

## 2026-12-25 — morning run

No new growth initiative on the site. Prospect search: nothing new qualified;
details private. Analytics not read, left to the evening run.

## 2026-12-25 — evening run

**G1. New search title and description for
`/blog/chatgpt-vs-claude-vs-gemini-for-ux`.** It is the most shown page on the
site (128 of 222 impressions, average position 5.4, 0 clicks; Search Console,
2026-12-12 onward). The old description said the three tools differ without
saying how; the new one gives the article's own answer. The page itself is
unchanged. Metric: click-through rate on this page. Check on 2027-01-22, not
before, and leave the title alone until then. No result is claimed. The queries
are mostly anonymised, so some of these impressions may not be people choosing.

**G2. Search Console, read once:** see `growth-metrics.md`. GA4 not read, to
stay inside the free allowance.

**G3. Prospect search:** nothing new qualified. Details private.

## 2026-12-27 — evening run

No new growth initiative on the site. Search Console and GA4 each read once: see
`growth-metrics.md`. Prospect search: nothing new qualified; details private.
Weekly review: `weekly-review-2026-12-27.md`.
