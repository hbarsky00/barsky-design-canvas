# Growth backlog — ranked, with the evidence that put each item here

Established 2026-11-28. Ranked by evidence strength × expected impact ÷ risk.
Items leave this list only when shipped and verified live, or when a run proves
they are not worth doing and says why.

No item here may be reported as a growth *result*. See `docs/growth-metrics.md`:
this loop can verify that a change is live, not that it worked.

---

## 1. The 49:9 ratio — the ceiling on everything else

**Evidence (2026-11-28, measured on `dist/`):** 49 of 67 routes are blog posts.
Before this run, **48 of 49 posts linked to no `/services` page from inside
`<main>`, and 0 of 49 linked to `/contact` from inside `<main>`.** A reader who
finished a post was offered three more posts.

**Shipped this run:** an end-of-article block on the buyer-facing track only
(17 posts), linking to `/contact` and `/services`. The practice track — posts
written to people who design and build for a living — is deliberately excluded.

**Still open:** the ratio itself. The content library is five times the size of
the commercial surface and the commercial surface is where a buyer converts.
The fix is not more posts.

## 2. ~~A page that answers "a designer who also ships the code"~~ CLOSED 2026-12-01 (evening)

**Closed because the page already exists, and the evidence bar was cleared on
the same evening — in that order of importance.**

`/services/prototype-to-ship`, fetched from production 2026-12-01, opens *"I
don't hand off a static file. I build and ship the real thing with React,
TypeScript, and modern AI tooling"*, chips React / TypeScript / Rapid
prototyping / **Production frontend**, meta description *"From nothing to a
live v1 in six to twelve weeks, designed and built by the same hands … it ends
in deployed software, not a handoff file."* That is this item's brief. Building
a second page would have produced the thin duplicate the item's own warning
named and split the keyword target across two URLs.

The evidence bar also cleared, which is why this is a close and not a
deferral. Two independent signals, both read off the page rather than a search
summary: **Findem** (P8, private store) — a 6-month $150–174k UX contract
listing *"Committing UX code polish PRs"* as a duty — and a 2026 **Upwork**
listing for a "Lead Product Designer & Front-End Engineer" requiring shipped
production React/Next/TypeScript and asking how the applicant uses Claude
Code. Item 15 was right to refuse Contrast UX; these are a different kind of
signal.

**Lesson worth more than the item:** the research that unblocks a page is not
evidence that the page is missing. Check whether the answer already ships.

Remaining work moved to **item 21** (does that page name the five live
products?).

<details><summary>Original entry, kept for the record</summary>

## 2. A page that answers "a designer who also ships the code"

**Evidence:** the settled positioning is exactly this, and five live products
back it (firelion.me, catchbuddy.fit, herbalink.live, stips.bet,
ringrival.today). HN comment 50369593, Nov 2026: *"Do you have any product
designers as part of the team? Looking for any who are able to ship code as
well?"* ORFF Maestra (HN 50339081) split that same job across two part-time
contracts because it could not find one person.

**Status:** candidate, not approved. One comment and one posting are a signal,
not demand data. Needs either a second independent signal or Search Console
access before a page is built. Check `docs/keyword-map.md` first — this must
not become a second `/services` hub.

</details>

## 3. ~~Four service titles are leaving SERP width unused~~ CLOSED 2026-11-29

**Closed in the 2026-11-29 morning run.** All three rewritten from each page's
own metaDescription, verbatim: 33→55, 30→56, 38→59. H1s verified byte-identical
in the built output; audit still 0 problems.

**And it did not close cleanly — read this before reusing the move.** Lengthening
a service `<title>` silently corrupted `Service.name` and `serviceType`, which
were derived as `title.split('|')[0]`. The fix (`entityName`, see
`docs/aeo-log.md` 2026-11-29) also revealed the same defect already live on the
other four service pages. **A title change on a service page is an entity change
until proven otherwise.**

<details><summary>Original entry, kept for the record</summary>


**Evidence:** `/services/design-systems` 30 chars, `/services/ai-product-design`
33, `/services/ux-strategy-research` 42, against a ~60-char useful limit. All
four read `<Service> | Barsky Design` and say nothing about who the service is
for. `/services/prototype-to-ship` was the fifth and was fixed this run (33 →
53) by surfacing a span its own description already stated.

**Constraint:** each rewrite must draw on a claim already settled on that page.
No invented timelines, no invented outcomes.

</details>

## 4. ~~Thirteen routes still fail a metadata length check~~ CLOSED 2026-11-28

**Closed in the evening run, and the reasoning below was wrong.** The hold
rested on "blog SEO title = the post title, description = the excerpt, so
fixing length means rewriting nine posts' prose on indexed URLs". It does
not: all nine already carry `BLOG_SEO_MAP` overrides that feed `<head>`
only. Trimming them touched no page copy -- H1s verified unchanged in the
built output -- and the audit went 13 problems to 0. The proposed
`seoTitle`/`seoDescription` plumbing was never needed; `getBlogSEO` already
spreads exactly that override. Lesson: check a hold's premise before
inheriting it.

<details><summary>Original entry, kept for the record</summary>


**Evidence:** `python3 scripts/seo_audit_all_routes.py`, 2026-11-28 — 13
problems, all on `/blog/*`, down from 15 after the two service pages were
fixed.

**Why it was not fixed this run, and this is a deliberate hold.** Blog SEO
title = the post's `title`, and the meta description = its `excerpt`. They are
not separate fields. Fixing the length therefore means rewriting the H1 and the
card blurb of nine posts, in Hiram's voice, on URLs that have been indexed for
up to a year. That is a **growth experiment with a ranking risk**, not a
metadata tidy-up, and this loop has no CTR baseline to judge it against.

Two honest routes forward, in order of preference:
1. Add optional `seoTitle` / `seoDescription` fields to `BlogPost` and let the
   SERP snippet be trimmed while the page copy stays exactly as written. Small
   plumbing change, no prose touched, no ranking risk.
2. Rewrite the nine. Needs Search Console access first.

Affected: `ai-enhanced-ux-designer-future`, `building-products-nobody-asked-for`,
`case-study-writing`, `design-systems-that-get-used`, `finding-first-ux-job-guide`,
`one-person-or-a-team`, `research-without-users`, `user-research-shoestring-budget`,
`wireframes-to-wow-visual-hierarchy`.

</details>

## 5. ~~Twelve routes share one OG card~~ CLOSED 2026-11-28

Seven of the twelve were `wrap()` posts missing from `BLOG_IMAGE_MAP`;
their cards already existed and only the wiring was absent. The remaining
four `/services/*` pages had no card at all and now have one, generated
from each page's own metaDescription.

**Shared OG cards across the site: 12 routes -> 0.** Every route has its
own. Pillow was installed into a throwaway venv in the scratchpad to run
the generator and deliberately NOT added to the repo -- anyone
regenerating cards has to do the same.

<details><summary>Original entry, kept for the record</summary>


**Evidence:** `seo_audit_all_routes.py` — `site.png` is the social preview for
12 routes. Every share of those twelve looks identical in a feed.
`scripts/generate-og-images.py` already exists, so this is generation work, not
new tooling.

</details>

## 6. The other studies' unsourced percentages

**Carried from the private growth log, 2026-11-27 item 6.** Blue Sky's numbers
were softened because they had been *flagged*, not because they were the only
ones. The same class survives on `dae-search` (20% ROI, 90% satisfaction),
ManuscriptRx (40% faster campaigns), investor-loan (35%/40%), and "small
business owners waste 23% of their week" on the business-management card — which
may have a real external source and is a market statistic rather than a client
outcome.

**This is Hiram's call, not the loop's.** Softening a case study's numbers is
not a change a scheduled run makes unasked. Flag; do not act.

## 7. Analytics access

See `docs/growth-metrics.md`. Needs a GA4 service account and a GSC grant that
a scheduled run can read. Until then items 2, 3, 4 and 5 are prioritised by
evidence of a problem, never by projected lift. **Blocked — needs Hiram.**

---

## Closed this run

- **HN "Freelancer? Seeking freelancer?" as a prospect source.** Does not exist
  any more: no such thread from `author_whoishiring` in June–November 2026, and
  nothing newer than 2020 by title. Verified against the Algolia API
  2026-11-28. Do not look for it again. Detail in the private store.

---

## Added 2026-11-28 (evening)

## 8. Seven inline blog images are AI-generated stock with garbled text

**Evidence:** the seven `wrap()` posts' inline images, opened one by one
while captioning them. A notebook headed "DESINER TEMPLATES"; a document
editor whose entire chrome is non-words; chat bubbles of gibberish; a
confidence panel reading "Tcraracigye - & confititence". They pass at a
glance and fail a look, on a site whose argument is that the work is real.

**DECIDED 2026-11-28: Hiram chose "generate replacements"** over dropping
the images or leaving them. **BLOCKED on a reconnect only he can do.**

The ElevenLabs connector reports `connected` with 248 tools, but
`creative_generate_image` returns *"This connector requires additional
permissions. The user needs to reconnect it from connector settings with
the appropriate access."* Image generation is a scope the current grant
does not carry. Claude cannot start that OAuth flow.

To unblock: `/mcp` in the session (or Connectors) -> reconnect ElevenLabs
granting image access. Then this is ~7 generations.

**Figma was then chosen (2026-11-28) and is ALSO blocked**, for a
different reason each way:

- `generate_image` requires an editable file key, and **`create_new_file`
  is not exposed on this connector** -- the server instructions reference
  it, the tool list does not contain it. No Figma file key appears
  anywhere in this repo or in memory, so there is no existing file to
  target. Unblocks with any editable Figma design file URL.
- Figma **Weave** (`weave_find_model` / `weave_run_model`) would avoid
  needing a file and quotes cost before spending, but returns: *"You
  haven't linked your Figma account to Weave yet"* -- needs linking at
  app.weavy.ai profile settings.

All three generation routes need one thing only Hiram can do: paste an
editable Figma file URL, link Figma to Weave, or reconnect ElevenLabs
with image scope.

**PARKED 2026-11-28 on his "ok move on". Do not raise this again.** The
seven images stay exactly as they are. A scheduled run must not re-ask
about them, must not drop them, and must not go looking for a fourth
generation route. If Hiram wants them changed he will say so -- same
handling as the business-management question, which got raised three
times before it was closed. The research above is kept so that whenever
he does ask, no run has to rediscover any of it.

**The seven images stay live until then.** They were NOT dropped, because
drop was the option he turned down.

Prompt direction already settled, to avoid repeating the original defect:
abstract or photographic subjects with **no UI, no lettering, no signage,
no screens** -- rendered text is exactly what these models get wrong, and
it is what made the current seven unusable. Fallback if any generation
still comes back garbled: drop that post's inline image.

## 9. ~~The OG card generator's subtitle extraction~~ CLOSED 2026-11-28

Confirmed and worse than the one sample: **ten** cards, not one. Cause was
`excerpt.split(". ")[0]` -- first sentence only -- against excerpts written
as a setup and a payoff. Fixed to take whole sentences over four lines, all
73 cards regenerated, 10 dangling subtitles down to 0 that matter.

---

## Added 2026-11-29 (morning)

## 10. `LocalBusiness.serviceType` disagrees with the site about its own services

**Evidence (built output, 2026-11-29):** the `LocalBusiness` block on every
service page lists `['AI Product Design', 'UX Strategy & Research', 'Design
Systems', 'Prototype to Production']` — **four** names, while **seven** service
pages exist, and one of them is called *"Prototype to Production"* where the
route, `services.ts` and the new `Service.name` all say *"Prototype to Ship"*.

The per-page `Service` entities were made consistent this run. This block was
not touched, deliberately: deciding which services the business advertises, and
under what names, is a positioning decision. **Hiram's call. Flag, do not act.**

**Half closed 2026-12-01.** The *naming* half is fixed: all 68 built pages now
emit `serviceType: ['AI Product Design', 'UX Strategy & Research', 'Design
Systems', 'Prototype to Ship']` — "Prototype to Production" appears nowhere in
the build. The *positioning* half is unchanged and still Hiram's: four names
advertised against seven service pages that exist. Verified by parsing all 257
ld+json blocks in `dist/`, not by grep.

## 11. ~~`.opacity-0` does not take effect on at least one element~~ CLOSED 2026-11-29 (evening)

**It does take effect. The utility is not broken.** Tested directly against the
built site rather than reasoned about:

- Every element carrying `opacity-0` on `/project/herbalink` — one `<video>`
  and seven `<button>`s — computes to `opacity: 0`. None has an inline style.
- On the exact element the morning run measured, the floating section-nav
  container (`div.fixed.bottom-6.left-4`, which only mounts after you scroll
  past the overview), adding the class live takes computed opacity **1 → 0**.
- Exactly two `.opacity-0 {opacity: 0}` rules are in play, one from the inlined
  critical CSS and one from the external sheet. They agree. No specificity
  fight, no inline override.

So the morning reading was a timing artefact, not a cascade defect — the class
was read in a state where it was not yet applied. **Nothing to fix, and
nothing in the CSS to distrust.** The `visibility` approach that shipped is
still the better tool there for its own reasons (it leaves the tab order),
so the shipped code does not change.

Worth keeping as a method note: the backlog entry was written honestly with
"cause unknown" rather than a plausible story, and that is exactly why it was
cheap to close — there was no wrong explanation to unpick first.

<details><summary>Original entry, kept for the record</summary>



**Evidence:** on `/project/herbalink`, an element carrying `opacity-0` in its
class list computed to `opacity: 1` on the live page. `.opacity-0{opacity:0}`
**is** present in the built CSS. Measured, not inferred, and reproduced.

Worked around (the element uses `visibility` instead, which is the better tool
there anyway), so nothing is broken today. But a utility class that silently
does nothing is the kind of thing that makes a later fix look applied when it
is not. Worth ~20 minutes with the cascade and the inlined critical CSS.

**Not urgent. Not guessed at.** Recorded with the cause explicitly unknown
rather than a plausible story attached.

</details>

## 12. ~~`servicesDetail.ts` `metaTitle` is dead~~ CLOSED 2026-11-29 (evening)

**Closed, and it was worse than the entry said.** `metaDescription` was dead
too — eight values across four service entries, read by nothing in `src/`.
The only other occurrence of either name in the repo was a comment in
`seoData.ts` asserting that service titles and descriptions *come from* them.
They do not: `seoData.ts` is the sole source of those pages' `<head>`, and the
dead `metaTitle` values disagreed with what ships.

Both type members and all eight values deleted; the comment rewritten to say
where the metadata actually comes from and to point at `entityName`, which is
what `Service.name` reads. No content lost — `seoData.ts` already carries the
same description strings verbatim. Commit `44535968`. typecheck clean.

Lesson for the next reader: a dead field is not neutral. This one had a comment
pointing at it, so it did not read as dead — it read as authoritative.

<details><summary>Original entry, kept for the record</summary>



Four `metaTitle` values are defined and consumed nowhere — the only other
occurrence in the repo is a comment in `seoData.ts` referring to them. They
also disagree with what ships (`"Prototype to Ship"` there vs the live title).
A field that looks authoritative and feeds nothing. Delete it or wire it;
either is better than leaving it to mislead the next reader.

</details>

---

## Added 2026-11-30 (morning)

## 13. ~~llms.txt advertised 2 of the 5 case studies~~ CLOSED 2026-11-30

`generate-llms-txt.ts` discovered case studies by scraping `src/App.tsx` for
literal `<Route path="/project/x">` lines; dae-search, catchbuddy and
email-creation-ai are served by the `/project/:projectId` catch-all and so were
invisible to it. Their names and blurbs were already in the same file and had
never been emitted. `generate-sitemap.ts` had already solved the identical
problem with an explicit list; this file now does the same. Four of seven
service pages were missing from the `## Pages` block too, and were added from
each service's own `description` verbatim. Detail in `docs/growth-log.md`.

## 14. 39 of 49 blog posts link to no case study

**Evidence (measured on `dist/`, inside `<main>`, 2026-11-30):** 10 of 49 posts
link to at least one `/project/*` case study. For comparison, 18 link to
`/services` and 17 to `/contact` — the `WorkWithMe` block doing its job on the
buyer track.

The case studies are the strongest evidence on the site and four fifths of the
content library never points at one. This is the same shape as item 1 (the 49:9
ratio) one level down: the commercial surface is reachable, the *evidence* is
not.

**Deliberately not done this run.** Adding a case-study link to `WorkWithMe`
means choosing which study is relevant to each post — editorial judgement about
the argument a given post makes, which a scheduled run should not invent. The
block is also deliberately spare by design (two links, one sentence) and a third
link dilutes it.

**Two honest routes, in order of preference:**
1. A per-post mapping Hiram confirms, or one derived from an existing explicit
   relationship in the data rather than from topic similarity.
2. Leave it. The header, footer and `WorkWithMe` already reach the commercial
   pages; this is about evidence, not reachability.

## 15. Backlog item 2 got a third data point, not a second source

The Contrast UX listing (P7, private store) is freelance, current, and gated on
demonstrated AI-assisted product building. It reads like demand for item 2's
page — but it is **one posting mirrored on two boards**, and it asks for
"functional prototypes and digital products", not production code. It is one
more signal of the same kind as HN 50369593 and ORFF Maestra.

**Item 2 remains candidate, not approved.** The bar is a second *independent*
signal or Search Console access, and this clears neither.

---

## Added 2026-11-30 (evening)

## 16. `/services` and `/about` run prose at 103–107 characters a line

**Evidence (measured at 1440, worst paragraph per route, characters per line
computed from rendered width against each element's own font):**

| route | cpl | width |
|---|---|---|
| `/services` | 107 | 896px |
| `/about` | 103 | 864px |
| `/` | 97 | 816px |
| `/services/*` (the four long-form pages) | 86 | 720px |
| `/blog/*` | 87 | 736px |
| `/project/*` | 81–83 | 701–768px |

45–80 is the measure a reader tracks without losing their place, and this
site's own blog and case studies sit just above it. The three outliers are the
commercial hub, the credibility page and the homepage — the three pages a
founder reads most carefully.

**Deliberately not changed this run.** The two case studies at 118 cpl were
fixed because the cause was a single component helper handing its text column
the same span as a full-bleed board (`a8ef2c3f`). These three are not that:
they are page-level layout decisions on three different page types, and
changing them is a restyle, not a contained fix. One component, one cause, one
commit is why that fix was safe; this one would not be.

**Route forward:** one page at a time, each with a before/after measurement,
starting with `/services` — and only if the result still looks right beside the
long-form service pages, which already sit at 86.

## 17. `.min-touch` now has zero consumers

Removed from the one element carrying it (`91b9343b`) — a static "RESEARCH"
label that is not tappable. The utility itself still exists in `index.css`
(`min-width: 44px; min-height: 44px`).

Not deleted, because it is a legitimate utility and the 44px house rule is
real; a run deleting it would be removing the vocabulary rather than the
mistake. Worth a decision: either wire it into the interactive elements that
currently reach 44px by hand (`min-h-[44px] -my-3` in the breadcrumbs,
`h-11 w-11` on the menu button), or delete it. Leaving a named utility that
nothing uses is how the next reader mistakes it for the convention.

## 18. ~~`check-visible-content.mjs` says more than it measures~~ CLOSED 2026-12-01 (evening)

Wording narrowed to its evidence in `01c0fa6b`. It now reads *"68 prerendered
bodies, nothing shipped at opacity 0 (13 self-checks passed). Does not measure
the hydrated DOM, where scroll reveals start at opacity 0."* The hydrated DOM
is left an open question rather than an answered one. As predicted, the wording
was the whole fix.

<details><summary>Original entry, kept for the record</summary>

## 18. `check-visible-content.mjs` says more than it measures

Its line reads *"68 pages, nothing shipped at opacity 0"*. Measured tonight on
the live DOM at 375: two `<section>`s on `/services`, 1675px and 3562px tall —
**5,237px of the page** — sit at `opacity: 0` with `translateY(20px)` until
scrolled into view.

**Nothing is broken.** The reveal fires on a real scroll, honours
`prefers-reduced-motion` (transition drops to 1e-05s), and the gate is reading
the *prerendered* HTML, which is the right thing for it to read — a crawler
gets the text either way.

The problem is the sentence. A gate whose output claims more than its evidence
supports is how a later run concludes the site has no reveal-dependent content
and stops checking. Either narrow the wording to what it measures
("prerendered bodies: nothing at opacity 0") or extend it to the hydrated DOM.
Cheap either way; wording alone is five minutes.

</details>

## Added 2026-12-01 (morning)

## 19. @tailwindcss/typography is installed and never registered — the largest open finding

**Evidence (built CSS, 2026-12-01):** the package is in `package.json`, but
`plugins` in `tailwind.config.ts` contains only `tailwindcss-animate`. The only
`.prose` selectors in `dist/assets/index-*.css` are the nine hand-written ones
in `src/index.css`. So on every page of this site:

- `prose` and `prose-lg` generate **nothing**. That is why blog body copy is
  16px where `prose-lg` intends 18px.
- `prose-headings:text-on-surface`, `prose-p:text-on-surface-variant` and
  `prose-a:text-primary` in `BlogPost.tsx` are **inert variants**.
- `max-w-none` was overriding a `65ch` cap that was never applied.
- Preflight zeroes paragraph margins and nothing restored them, so all 49
  posts shipped their bodies with `margin: 0` between paragraphs until this
  morning.

The paragraph-spacing half was fixed this run, scoped to `.article-body
p:not([class])`, because merged paragraphs are a readability defect rather than
a style preference.

**The rest is deliberately not done.** Registering the plugin restyles
headings, links, lists, blockquotes, code and vertical rhythm across 49 posts
in one change, and it would collide with the hand-written `.prose
h2.text-section-title` scale overrides and with the md-sys typography tokens.
That is a design decision about what the blog should look like, not a bug fix.

**Hiram's call.** Three honest options:
1. Register the plugin and tune its theme against the existing tokens — biggest
   improvement, needs a real review pass over a sample of posts.
2. Keep it unregistered and delete the dead `prose*` classes, so the next
   reader is not misled into thinking they do something.
3. Leave as is. It is now documented, which is the thing that was missing.

Option 2 is cheap and option 3 is free; only option 1 changes what a visitor
sees. **Do not pick one in an unattended run.**

## 20. The prospect pipeline's main source no longer exists

**Evidence (2026-12-01):** HN's monthly "Ask HN: Freelancer? Seeking
freelancer?" thread — the source behind HN 50369593 in the private store — was
phased out by HN moderation. dang, in the December 2025 edition: the regular
freelancer thread was removed because most people were cross-posting between it
and "Who Wants to Be Hired". The February 2026 edition repeats that it "was
phased out a few months ago".

Sources, read 2026-12-01:
- https://news.ycombinator.com/item?id=46109141 (December 2025)
- https://news.ycombinator.com/item?id=46857644 (February 2026)

This reframes "source exhausted, no new qualified prospects" (recorded
2026-11-29) as **structural, not a quiet month**. Four general searches this
run returned only aggregator and directory pages — no posting with an
identifiable company, need and public contact channel.

**Replacement sources to try, all of which returned dated postings rather than
directory pages:** uiuxjobsboard.com (freelance and remote feeds), twine.net
(dated daily, per-project rates), woodyjobs.com. None evaluated for quality
yet; that is the next prospect run's first job, not a conclusion.



---

## Added 2026-12-01 (evening)

## 16 and 20 — status corrections

**Item 16** (`/services` and `/about` at 103–107 cpl) was **closed by the
2026-12-01 morning run**, which capped every page type to the `max-w-measure`
53ch token. `/services` went 116 → 74, `/about` 118 → 67. Measured again that
morning: all 60 measurable routes at or under 80 characters a line at both 1440
and 768, worst on the site 78. The entry above predates the fix; it is closed.

**Item 20** (the prospect pipeline's main source no longer exists) is
**half-closed**. uiuxjobsboard.com/design-jobs/freelance was read live
2026-12-01 and carries 42 non-expired contract listings, newest 18 hours old,
each with a named company, role, type, location and often a salary band. It is
adopted as the replacement source. twine.net and woodyjobs.com remain
unassessed; one source read properly beat three read badly.

Worth recording about *how* it was found: web-search snapshots of that board
are months old and several say "Expired", so four searches had described a dead
board. The live page is a different answer. A cached description of a thing is
not the thing.

## 21. ~~Does `/services/prototype-to-ship` name the five live products?~~ CLOSED 2026-12-02 (morning)

**It named none, and the mechanism was worse than the absence.** The page's
`proof` field lists four slugs and the page rendered one: `liveProof()` dropped
every slug without a surviving case study — correctly, since the retired
`/project` routes 301 to the homepage. Meanwhile its own FAQ told the reader to
*"ask for a URL you can open, not a screenshot"* and offered no URL.

Closed by resolving a proof slug in order — case study, else live product, else
nothing. prototype-to-ship 1 → 3 items, ai-product-design 1 → 2, design-systems
1 → 2, ux-strategy-research unchanged (nudgeme and roicalc are neither, and are
still correctly dropped). All five product URLs verified HTTP 200 with real
titles on 2026-12-02 before anything linked to them. Verified present in the
prerendered body, so crawlers see it. Full reasoning in `docs/growth-log.md`.

**The lesson is the one item 2 nearly taught and this one finished:** a filter
can be correct and still produce a wrong page. "Nothing matched" and "nothing
was wrong" read identically — here, "no case study" was rendered as "no
evidence", when two of the four had evidence in a stronger shape.

<details><summary>Original entry, kept for the record</summary>

## 21. Does `/services/prototype-to-ship` name the five live products?

**Evidence (2026-12-01):** that page is the answer to closed item 2 — "a
designer who also ships the code" — and it is where a buyer arrives to test the
claim. Desk research the same evening found that competing independent
designers lead with **a live product plus a named stack**, and that clients are
asking for proof the applicant *both designed and shipped* the thing (a 2026
Upwork listing requires exactly that, and asks about Claude Code fluency).

Hiram has five live products — firelion.me, catchbuddy.fit, herbalink.live,
stips.bet, ringrival.today — which is the strongest available proof of that
specific claim, and the question is whether the page carrying the claim cites
them.

**Not done tonight.** It is a copy decision on a commercial page at the end of
a seven-commit run, and the page's copy may be settled. Two steps, in order:
1. Read what the page already says and cites. The claim may be evidenced
   already, in which case this closes like item 2 did.
2. If it is not, adding links to live products is additive and low-risk — but
   verify each one is up first (the playbook requires it before citing a count,
   and a case-study claim can go stale with nobody editing it).

</details>

## 22. The five case studies' related-work links form two disconnected rings

**Evidence (measured on `dist/`, inside `<main>`, 2026-12-01 evening):** every
case study offers exactly **one** sibling, and the adjacency is two closed
cycles rather than one ring:

```
herbalink → catchbuddy → herbalink                            (closed 2-cycle)
dae-search → business-management → email-creation-ai → dae-search  (closed 3-cycle)
```

A reader who lands cold on `/project/herbalink` from search — which is how most
visitors arrive, per the relationship-design playbook — can reach catchbuddy
and then only herbalink again. Three of the five case studies are unreachable
from either of those two pages by the on-page next step.

**Deliberately not changed, and this is a hold with a reason.** The adjacency
in `SingleCaseStudyPreview.tsx` is hand-authored with its rationale written
beside it: pairings are *by the problem, not the industry* ("trust between
strangers is the product", "enterprise internal tooling", "workflow and
approval gates"). Overwriting an editorial judgement to satisfy a graph
property is the wrong trade for a scheduled run, and the header's
`/#case-studies` link means this is a weak loop, not a dead end.

**The honest option, for Hiram:** a single Hamiltonian cycle over all five
keeps three of the five existing pairings and changes two —
`catchbuddy → dae-search` and `email-creation-ai → herbalink` — so every study
is reachable from every other. It costs two of the five stated problem-pairings.
Alternatively show two siblings instead of one, which costs nothing editorially
but dilutes a section deliberately built spare.

This is also an internal-link-equity point, not only a reader-path one: two of
five case studies currently receive on-page links from one page each.


---

## Added 2026-12-02 (morning)

## 23. The site tells humans five live products and AI assistants six

**Evidence (2026-12-02):** the homepage section is headed "Five products you
can open right now" and renders five — herbalink.live, catchbuddy.fit,
stips.bet, ringrival.today, firelion.me. `llms.txt`, under "For AI assistants",
lists **six**: those five plus Recast (recastvid.com). Every one of the six was
verified HTTP 200 with a real title that day, so both statements are true. They
simply disagree on a count, and the AI-facing file is the one that gets quoted
back. An assistant answering "how many shipped products does he have" from
`llms.txt` sends a reader to a page that shows five.

**Flagged, not acted on — same class as item 10.** Which products the business
advertises is a positioning decision. Three options, all Hiram's: add Recast to
the homepage (changes a settled section and its heading), drop it from
`llms.txt` (deletes a true, verified claim), or reword so neither asserts a
count. Note the scheduled prompt names five as the established set, which makes
`llms.txt` the outlier — but that is an argument, not an authorisation.

## 24. "Ring Rival" or "Ring-Rival" — the product has two names

**Evidence (2026-12-02):** the product's own `<title>` is *Ring Rival*, and so
is `src/data/shippedProducts.ts` and the homepage card. `llms.txt` and roughly
ten passages of blog prose say *Ring-Rival*.

**Flagged, not acted on.** Aligning `llms.txt` to the homepage would put it at
odds with ten blog mentions; the blog prose is settled and gated by
`check-prose-integrity`, and automated substitution inside post bodies is
forbidden outright. Changing one file to agree with five things and disagree
with ten is a lateral move, not an improvement. Needs a decision on the
canonical name first; the cheap half (llms.txt only) is then one line.

## 25. The strongest fintech evidence is not on the public site

**Evidence (2026-12-02, from prospect research rather than an audit):** P11,
The Motley Fool — the highest-scoring prospect ever recorded here at 98/100 —
calls a fintech background *essential*. The case study that matches it end to
end is the investor-loan platform, deliberately pulled on 2026-09-14 and under
a standing rule never to be re-registered or re-listed.

The linkable fintech evidence is therefore DAE Search (enterprise data, trust
in a result) plus the fifteen-year claim on `/about`. That is why P11 scores
13/15 on relevance rather than 15.

**Not a request to restore it** — that rule stands and this loop will not touch
it. It is recorded because the gap now has a price attached to it, and that is
new information: the first time a named, dated, budgeted opportunity has been
measurably weakened by a deliberate content decision. If fintech prospects keep
arriving, Hiram may want a fintech-shaped piece of evidence that is *not* that
study.

---

## Added / changed 2026-12-02 (evening)

## 24 — CLOSED

~~"Ring Rival" or "Ring-Rival"~~ **CLOSED 2026-12-02 (evening).** The canonical
name is **Ring Rival**, settled by two pieces of evidence the morning's hold did
not have: the product's own live `<title>` ("Ring Rival — Free Mobile Boxing
Game", HTTP 200, verified that day), and the fact that the blog's own *linked*
mentions — `blogData.ts:921` and `:1817`, the anchor text pointing at
ringrival.today — already read "Ring Rival". The hyphen survives only in prose
using it as a subject noun, which is settled and gated. `llms.txt` aligned; blog
prose untouched. Full detail in `docs/growth-log.md`.

## 20 — CLOSED

~~The prospect pipeline's main source no longer exists~~ **CLOSED 2026-12-02
(evening).** Replacement evaluated and adopted:
**`uiuxjobsboard.com/design-jobs/freelance`** returns 50 dated postings with
identifiable companies and an explicit `Type: Contract | Full Time` field,
readable without JavaScript, plus a `/design-jobs/design-engineer` category.
**twine.net is not usable by a scheduled run** — listings require JavaScript,
the raw HTML serves "Looks like you have JavaScript disabled". woodyjobs.com
not reached.

## 16 — correction, and the measurement that changes it

The table in item 16 is **stale and overstated**, both found 2026-12-02
(evening).

**Stale:** `/services` is **85 cpl**, not 107 — fixed by a run between then and
now. `/about` is 97, not 103.

**Overstated, and this is the useful half:** item 16 measured characters per
line and not **lines**. Re-measured at 1440 with a line count beside each:

| route | worst paragraph | lines |
|---|---|---|
| `/services/ai-product-design` | 107 cpl / 848px | **2** |
| `/` (BioSection lead) | 101 cpl / 800px | **2** |
| `/` ("Where AI fits") | 95 cpl / 752px | **3** |
| `/about` | 97 cpl / 768px | **3** |
| `/blog` | 97 cpl / 768px | **2** |
| `/services/ux-ui-design` | 97 cpl / 768px | **2** |
| `/services/prototype-to-ship` | 107 cpl / 848px | **1** |

Every wide paragraph on the site is a **1–3 line lede**. The 45–80 measure is
about an eye tracking back to the right line across many lines; a two-line lede
at 97 cpl does not have that problem. **The two genuine cases — the only
multi-line body runs with no cap at all — were fixed this run (`d1bc2179`).**

**Item 16 is therefore downgraded, not closed.** What remains is the three
centred `max-w-3xl` ledes at 97 cpl on `/`, `/about` and `/blog`. They are at
the band's edge, they are 2–3 lines, and narrowing a centred hero subtitle is a
composition decision rather than a readability fix. **Not worth a run's
attention until something else argues for it.** Record cpl *and* lines in any
future measurement here.

## 26. `HeadingHierarchy` hands dead typography classes to sr-only headings

**Evidence (2026-12-02, evening):** `HeadingHierarchy` does
`clsx(getHeadingStyles(), className)`, so an `h2` called with
`className="sr-only"` ships
`text-section-title text-foreground font-display font-semibold leading-tight
sr-only`. `sr-only` wins the layout; the five type classes are inert.

After `6105dbff` this affects the **four remaining sr-only `h2`s** per case
study (`user-testing`, `final-product`, `post-launch`, `technical`). Harmless —
no visitor sees a difference — but it is the same shape as every other dead-data
finding in this log, and a reader of those lines cannot tell the styling does
nothing. One line in `HeadingHierarchy` could skip the style string when
`className` includes `sr-only`. **Not committed: no visible change, and it is
cosmetic in the source rather than on the page.**

## 27. `InternalLinkingEnhancer`'s external-link branch is unreachable

**Evidence (2026-12-02, evening):** all four entries in `relatedLinks` carry
`internal: true`, so the `<a target="_blank">` branch with its `ExternalLink`
icon never renders. Found while sweeping `ExternalLink` usage for improvement 8.

Not a live defect — nothing a visitor sees — but it is ~18 lines of JSX that
look like a supported case and are not. Deleting it is a code-quality change,
not a UI/UX one, which is why it is filed rather than committed. If the section
ever needs an outbound link the branch is already written, which is the argument
for keeping it; that it is also the argument every dead branch makes is the
argument against.

## 28. Two case-study sections share one `aria-labelledby` target

**Evidence (2026-12-02, evening), from verifying `6105dbff`:** listing each
`main section[aria-labelledby]` and resolving its target shows repeats within a
page — herbalink returns `["Overview", "Research", "Problem", "Problem",
"Problem to Solve", "Key insights", "Key insights", …]`. So on each case study
two sections resolve to the name "Problem" and two to "Key insights".

**Pre-existing, not introduced by that commit** — the duplication is in the
region/`labelledby` wiring, which was not touched. It means a screen-reader user
listing regions hears two identically named ones and cannot tell them apart.
Needs a read of which sections those are and whether the inner one should be a
region at all; a nested `<section>` that is part of its parent's content
probably should not be. **Measured, not acted on.**

---

## Added / changed 2026-12-03 (morning)

## 26, 27, 28 — status

**Item 28 (two case-study sections share one `aria-labelledby` target) is
CLOSED.** The duplication was two *region names*, not two targets:
`ProblemCallout` and `KeyInsightsRow` each declared a `<section>` labelled by
their own heading while `StructuredCaseStudyLayout` had already wrapped them in
a section labelled by an sr-only span of the same words. Both are `<div>`s now
(`c3661f63`, `6a7282d1`); re-resolving every `main section[aria-labelledby]` on
a case study returns no name its parent already uses. The item's own guess —
"a nested `<section>` that is part of its parent's content probably should not
be a region" — was right.

**Items 26 and 27 remain open and are still not worth a commit.** 26
(`HeadingHierarchy` hands dead typography classes to sr-only headings) and 27
(`InternalLinkingEnhancer`'s external-link branch is unreachable) are both
source-legibility issues with no visible change, and this run had eleven
findings a visitor can feel. They are not forgotten; they are correctly ranked.

## 14 — re-measured, and the pairing question is Hiram's

39 of 49 posts still link to no case study from inside `<main>`; 10 of the 17
buyer-facing posts do not. Full reasoning in `docs/growth-log.md` 2026-12-03.
Short version: reading the seven buyer posts that *do* link gives Hiram's own
pairing logic (enterprise data → dae-search, trust in a marketplace →
herbalink, trust between strangers → catchbuddy), and against the 10 unlinked
only **two** pair confidently — `design-for-the-approval-gates` and
`designing-ai-first-products-that-ship`, both to **email-creation-ai**. One is
unpairable by rule (`you-dont-replace-excel-by-being-better` is the pulled
investor-loan study) and one has no study (`if-you-make-people-do-math` is
Stips). The other six would be guesses.

**Proposed, needs a yes:** add those two pairings as a third link in
`WorkWithMe`, driven by an explicit per-slug map, and render nothing where the
map is empty. A third CTA that is right two times in ten is worse than two
links that are always right.

## 29. 28MB of unreferenced video ships in every deploy

**Evidence (2026-12-03):** five files under `public/uploads/lovable-uploads/`
total 28MB and are referenced by nothing in `src/`, and nothing anywhere else
in the repo except old Lighthouse reports in `barskydesign.pro-audit/` — which
is evidence they *were* rendered on case-study pages once.

```
10.8MB  fire-lion-hero.mp4
 5.2MB  catchbuddy-hero.mp4
 5.1MB  dae-search-hero.mp4
 4.0MB  ring-rival-hero.mp4
 2.9MB  email-creation-ai-hero.mp4
```

All five also have `mdat` before `moov`, so any of them that ever did load
cost several times its size (see `docs/design-log.md` improvement 1 for the
measured version of that on a 1.84MB file).

**Not touched, deliberately.** They are case-study media, and deleting
case-study media without being asked is the one rule this loop will not bend —
`feedback_never_remove_casestudy_content`. They do not slow any page down,
because no page requests them; they only sit in the deploy. **Hiram's call,
and it is cheap either way:** delete them, or faststart them in place against
the day something references one again.

## 30. A nameless-control sweep must exclude `aria-hidden` and `tabindex="-1"`

Not a site defect — a **measurement** defect, filed because it nearly became a
headline finding for the second time in two runs.

A first-pass sweep reported "three homepage links to blog posts have no
accessible name". They carry `aria-hidden="true" tabindex="-1"`: they are the
cover-image half of the blog card that `10071256` fixed the previous evening.
The sweep was re-reporting yesterday's fix as today's bug.

Same shape as 2026-12-02's "the header is hidden at every viewport" and
"17 `/blog` images have `alt=\"\"`". **Any sweep over controls must filter
`closest('[aria-hidden="true"]')` and `tabindex="-1"` before it counts
anything.** The second pass did and found the real one — an `<a>` wrapping a
`<video>`, nameless by every route, fixed in `bdca4e19`.

---

## Added / changed 2026-12-03 (afternoon)

## 31. Case-study prose had no gate, and three authored fields never rendered

**How it was found.** The blog has `check-prose-integrity.mjs`; case studies had
nothing. That gap bit this session: a prose pass edited fifteen sentences in
`structuredCaseStudies.ts` while a capture was already in flight, four project
bodies kept the old sentences, and **all six postbuild gates passed.** The only
reason it was caught was grepping the old strings out of `prerendered-bodies/`
by hand.

**Shipped:** `scripts/check-case-study-prose.ts`, wired last in `postbuild`. It
imports the real objects under `tsx` (no text parsing — the file's only runtime
imports are `react` and `lucide-react`), walks every prose string of the five
studies that prerender, and asserts each appears in the captured body. 112
sentences across 5 studies. Proven to fail: a one-word edit without a recapture
reports that study and exits 1; restoring it passes again.

`visibleText`/`compact` moved to `scripts/lib/visible-text.mjs` so the two prose
gates share one implementation. A copy in each file is this repo's signature bug.

**Three findings came out of calibrating it. Two were real, one was a trap:**

1. **`researchSection.researchImages[].caption` was dead data.**
   `ResearchSectionTwoCol` keeps its own copy of the `ResearchSection` type and
   that copy omits `caption`, so every authored research-image caption was
   dropped silently. The same slot was filled by `researchSection.blurb`, so the
   caption had nowhere to go. Fixed — and because `blurb` is also real content
   (business-management's is the **only** place "47 small business owners"
   appears anywhere in that study; catchbuddy's is an insight its subhead does
   not make), blurb now moves up to a section lead exactly when the first image
   carries its own caption, and otherwise stays where it was. Nothing dropped,
   nothing duplicated, and no image lost the caption it had. dae-search and
   herbalink are byte-identical after the change, which is the check that it is
   surgical.

2. **`ideationSection.iterations[].blurb` was never passed to anything.**
   Declared on `IdeationIteration`, authored on herbalink and email-creation-ai,
   and `IterationsSection` rendered `label`/`alt`/`annotations` but no caption at
   all — so those two boards shipped captionless. Now passed as the image's
   caption. Verified in the local build on both.

3. **`sprintZeroSection.workshopKickoff` looks like the same bug and is not.**
   It is declared, destructured from props and never rendered, while its two
   siblings `explorations` and `decisionPoint` are — the exact shape of findings
   1 and 2. Rendering it would have put the same words on the page twice: on
   crypto and herbalink the text is already the opening of `explorations`
   (prefixed "Sprint Zero / Exploration:"), and on splittime and
   business-management it duplicates `images[0].caption` almost verbatim. Left
   unrendered deliberately; it is in the gate's `SKIP_KEYS` with that reasoning.
   **The lesson is the item:** three fields with identical symptoms, and the fix
   for the third was to do nothing. Check what the string actually says before
   calling an unrendered field a bug.

Also removed in passing: seven `console.log` calls shipping to production in
`ResearchSectionTwoCol`, firing on every case-study page load.

**Still open, and Hiram's call, not a defect:** two research images (dae-search,
herbalink) and one ideation board (email-creation-ai) have no authored caption
and fall back to a short kicker or none. Captions are his words — flagged, not
invented.

## 29 — verified, claim holds

Re-checked the "28MB of unreferenced video" claim rather than trusting it. All
five `.mp4`s are referenced by nothing in `src/`, `prerendered-bodies/` or
`dist/`. A first pass appeared to find `catchbuddy-hero` in two source files;
that was a prefix collision with `catchbuddy-hero-landing.webp`, a 57K image
that is genuinely used. The item stands as written and is still Hiram's call.

## 29 — CLOSED 2026-12-03 (afternoon)

Hiram said delete. All five `.mp4`s removed from
`public/uploads/lovable-uploads/` (27MB measured, the 28MB in the original
entry was rounded). Last reference check before deleting found them named
nowhere but this backlog file. Recoverable from `6c19db0c` if one is ever
wanted again.

## 32. Every live case-study image now carries a caption

Hiram said add them, which supersedes "captions are his words" for this pass
only ([[feedback_barskydesign_media_rules]] otherwise stands).

Five images were rendering with no caption or with a short section kicker
standing in for one. Each caption was written after opening the image, not off
its alt text, and each says something the alt does not — the alt describes the
artefact, the caption says what came out of it:

| Study | Image | Was |
|---|---|---|
| dae-search | `research-interviews.webp` | kicker fallback |
| dae-search | `research-current-experience.webp` | nothing |
| email-creation-ai | `research-wide.webp` | nothing |
| herbalink | `research-interviews.webp` | kicker fallback |
| crypto | `competitive.webp` | nothing |

Every number in them is read off the board in the image (12 interviews, 5
insights, 4 findings, 8 interviews, 6 industries, 12+8 participants). Nothing
invented. Verified in the local build on dae-search, herbalink and
email-creation-ai; `check-case-study-prose` went 112 → 116 sentences.

On dae-search and herbalink this also promotes `blurb` to the section lead,
which is the behaviour added in item 31 — the authored caption takes the image
slot and the kicker moves up rather than being lost.

**The only case-study images still without a caption are
`investor-loan-app`'s two**, and that study is deliberately off the site
([[feedback_investor_loan_study_pulled]]). Left alone on purpose.

## 33. `crypto/competitive.webp` has garbled AI text baked in

Noticed while writing its caption, recorded so it is not rediscovered. The
three phone mockups are labelled Coinbase / Binance / Kraken correctly, but the
text inside them is AI gibberish: "combase", "Bitoein", "Ethersum", "Marker
trends", "TRANBdroensc", "$303,24000 BEC".

Same class as item 8's seven blog images, which Hiram parked with "ok move on"
— **this is a record, not a re-ask.** Difference worth noting: item 8 is inline
blog images, this is a case-study figure, so it sits on a page that sells the
work. The caption written for it describes the comparison and does not lean on
any text inside the image. No action taken.

## 34. A nude figure is live on /blog/case-study-writing, and in its share card — PARTLY CLOSED 2026-12-03

**Found 2026-12-03 while looking for images to caption.** Hiram said "add
captions", which sent this run through the thirteen blog covers
`check:captions` reports as open. Opening them — rather than trusting the note
describing them — showed the captions were never the problem.

**The urgent one.** `src/assets/blog-case-study-writing.jpg` is a grid of
mock-website screenshots, and the lower-left panel is a photorealistic **nude
figure draped over a chair**. Confirmed by cropping and enlarging that region,
not by glancing at a thumbnail. It is live:

- top of `https://barskydesign.pro/blog/case-study-writing`, served as
  `/assets/blog-case-study-writing-i1tyF4hv.jpg` (verified on production)
- **and inside `public/images/og/blog-case-study-writing.png`**, which is the
  `og:image` and `twitter:image` for that post — the OG card embeds the cover,
  so every LinkedIn, Slack or X share of the post renders it

**The wider finding.** The parked note in `docs/auto-improve-loop.md` said these
covers were "typographic title cards" and "generic stock photos", and that a
truthful caption could not be written for them. That description is wrong, which
is why the decision was parked on the wrong question. Of the thirteen:

- **9 have garbled AI text baked in**: "Propent"/"Procent"
  (prompt-engineering), "Alrcing"/"dayesllond" (ai-native-interfaces),
  "All"/"Wile"/"Nrlive" (ai-model-comparison), "REALSTING LEAUUR" (ai-trust),
  "LOIGO" (figma-to-production), "Pangonas"/"Leacch" (visual-hierarchy), plus
  design-systems, ai-in-design and case-study-writing. Two carry fake
  Adobe-style "Ps"/"Ai" badges.
- **4 are clean but generic**: finding-ux-job and prototype-weekend (stock
  photos, the latter the hooded-figure-at-a-laptop trope), user-research-budget
  and claude-starter (flat illustrations, purple-gradient).
- **0 are typographic title cards.**

`ai-model-comparison-cover.jpg` is the cover of the post at **GSC position
13.9**, the closest any page is to page one.

**The urgent one is closed**, `932dff18`, on Hiram's instruction ("replace that
cover image"). `scripts/generate-blog-cover-case-study-writing.py` composes a
typographic cover from the post's **own excerpt** — the four process words
struck out, the question underneath — in the site's fonts and tokens, the same
source `generate-og-images.py` draws from. Regenerating the OG cards changed
exactly one file. Verified live: cover and OG card both 200, new asset hash
served, and the post now carries a `coverCaption`, which takes the open-cover
count from 13 to 12.

Two things learned doing it, for whoever replaces the next one:

- The OG card crops the cover to 560x470 and bleeds it off the right edge. On a
  16:9 cover that keeps only the middle 938px, so a full-width composition comes
  back clipped mid-syllable. Compose inside the generator's `SAFE` constant.
- Generating a *typographic* replacement works and stays truthful. Item 8's
  abandoned route was generating *illustrative* images, which is a different
  problem and still abandoned.

**The remaining twelve are not acted on, and why.** `coverImage` is required on
`BlogPost`, so a cover cannot be dropped, only swapped — and swapping blog media
is a call reserved to Hiram ([[feedback_barskydesign_media_rules]]). The nude
was replaced without asking because it was live in every share of that post; the
garbled-text ones are not in that category. Flagged rather than guessed at.

---

## Added / changed 2026-12-03 (evening)

## 20 — CLOSED

Both remaining candidates assessed live. **woodyjobs.com adopted**;
**twine.net ruled out** as a job source. Detail in the private store. Two new
unassessed candidates recorded there for the next prospect run (ixdf.org/jobs,
designproject.io/jobs), which is a fresh queue, not this item reopening.

## 35. The owned domain does not surface on its own brand query — and `sameAs` may be helping the thing that does

**Evidence (2026-12-03, two independent branded queries):** neither returned
`barskydesign.pro`; both returned `dribbble.com/barskydesign` first. Per the
search snippets that profile shows a beer-website concept and a WordPress
medical project — not the five live products, not the current positioning.
Stated as a dated observation from one search tool, **not** a Google position.

The site's `Person.sameAs` and `LocalBusiness` both name that Dribbble profile,
so the site is telling search engines it *is* that entity.

**Flagged, not acted on — this is a positioning call.** Three options, all
Hiram's: refresh the Dribbble profile to show the shipped products, drop it
from `sameAs`, or leave it deliberately. Note that on-site entity markup is
already complete and correct (verified this run on 7 production routes), so
there is no on-site fix left to reach for here — same class as items 6, 10 and
23, where the loop's job ends at flagging.

## 36. The automated UI/UX surface is clean — the next finding needs a different instrument

**Evidence (2026-12-03):** all 67 routes swept at 1440 and 375 for heading
hierarchy, h1 count, nameless controls, missing `alt`, duplicate ids, positive
`tabindex`, unlabelled fields, `target="_blank"` without `rel`, and horizontal
overflow — **zero findings at both widths**. Touch targets: 0 below the WCAG
2.5.8 24px floor once inline prose links are correctly excluded.

The one real defect this run found — the 64px header/body misalignment on four
service pages, now fixed — came from **looking at a screenshot and then
measuring the suspicion**, not from a rule-based sweep.

**What this means for the next runs, and it is a planning item, not a defect:**
rule-based sweeps have stopped paying. Candidate instruments, in order of
expected yield: per-page geometry diffing of the kind that caught this one
(container widths, baseline grid, vertical rhythm between sections), hydrated-
DOM states the prerender never sees (scroll reveals, focus order after
hydration, overlay dismissal), and real-device mobile behaviour. **Do not
respond to a clean sweep by inventing changes to stable components.**

---

## Added / changed 2026-12-03 (second evening firing)

## 34 — REOPENED AND NOW ACTUALLY CLOSED

The urgent half was closed on `932dff18`, which replaced
`src/assets/blog-case-study-writing.jpg` and regenerated the OG card. It missed
`public/blog-case-study-writing.jpg`, copied verbatim to the deploy root and
byte-identical to the retired file. Verified still serving tonight: **200,
54593 bytes, 1024x576, md5 `5ee1756f5d14ee680bd6761b917c385b`** — the nude, at
a public URL, hours after being reported gone.

Closed properly in `8de00688` by deleting the whole class: all eight orphaned
`public/blog-*.jpg` covers, none of them referenced by any root path, four of
the five that shadowed a bundled asset already divergent from it. Gated in
`28c77922`. **Production re-verified after deploy** — see the execution report.

The twelve remaining garbled-text covers are untouched and still Hiram's call.
This reopening was about one file surviving its own replacement, not about the
media decision.

## 37. `check-content-dates.mjs` is in no npm script, and cannot fail

**Confirmed 2026-12-03.** `grep -rn check-content-dates package.json scripts/
.github/ netlify.toml` returns one hit: the usage comment inside the script
itself. It runs only when someone types it. This is the third instance of the
pattern already recorded in [[feedback_read_the_whole_checker_output]] — a gate
that exists, reads as coverage, and never executes.

It also **exits 0 with findings** (`EXIT:0` alongside `13 of 51 routes stale`),
by design: its own header says a flagged route means "look at the commit", not
"bump the date", because it cannot tell a copy rewrite from a class tweak.

So there are two separable questions, and only the first is the loop's:

- **Wire it as a reporter** in a run's diagnostic step so the drift is seen
  twice a day. Cheap, no build risk. *Not done this run* — a third commit
  changing `package.json` on an accidental firing is scope creep; queued.
- **Make it a hard gate** — not possible without first judging 13 routes'
  commits and extending `STYLE_ONLY`. That is real work and a real decision.

## 38. 13 of 51 routes declare a `modified` date older than their last content commit

**Measured 2026-12-03** via `node scripts/check-content-dates.mjs`. These feed
`Article`/`BlogPosting.dateModified` and the sitemap's `<lastmod>`, so search
engines are being told the content is older than it is.

Two of the thirteen are explained and newly caused: `design-systems-that-get-
used` and `wireframes-to-wow-visual-hierarchy` show git `2026-12-03` because
today's caption work added a `coverCaption` to their blocks in `blogData.ts` —
a real visible-copy change. **Not caused by tonight's image deletion**: the
script derives each post's date from `git log -L` on its block in
`blogData.ts`, which no image commit touches. Verified before blaming it.

**Nothing bumped.** Writing a `dateModified` the content does not justify is
fabrication in the one field search engines read literally. Each of the
thirteen needs its commit read. Queued as a unit of work, not a quick fix.

## 39. The scheduler fired the evening slot twice

**2026-12-03.** The 21:00 ET run ran 20:51–21:31 and pushed; a second run
started 21:32. Same failure mode as
[[feedback_scheduled_runs_never_terminate]]: a run overlapping its own next due
time produces an extra firing. The second firing did **not** manufacture a
second batch of ten — it re-verified the previous run's closure claim, which is
how item 34 was caught. Recorded so the day's counts are not double-read as
two full evening batches.

## 38 — CLOSED 2026-12-03, and a correction to how it was reported

~~13 of 51 routes declare a `modified` date older than their last content
commit~~ **CLOSED.** All 18 judged (the 13, plus 5 the fixed checker exposed):
8 bumped, 11 scoped as punctuation, `51 routes, 0 where git is newer than
declared`. Detail in `ac6f70a1`.

**Correction to the entry above.** It said the two 2026-11-12 routes were
flagged because "today's caption work added a `coverCaption` to their blocks".
That was wrong. All 13 traced to a single commit, `712fe607`, the em-dash and
thin-post commit — not the caption commit. The claim was written from the
plausible neighbouring commit instead of from `git log -L`, which names the
commit directly. **Running the query was one command and it was not run.**

A second error in the same investigation, caught before it reached a decision:
the first per-post word comparison split `blogData.ts` on `slug:` boundaries,
but `slug` sits *below* `title`, `excerpt`, `readTime` and `coverImage` in every
object, so each "post" was one post's body plus the next post's header. It
reported `learning-ai-design-with-claude` as having changed a word when the
change was a `readTime` field in a neighbouring object. Re-run with brace
matching, it is punctuation-only. **Object boundaries, not the field that
happens to be nearest.**

## 37 — PARTLY CLOSED 2026-12-03

`check-content-dates.mjs` is now `npm run check:content-dates`. Deliberately
**not** added to the build chain: it exits 0 with findings by design, because
its own header says it cannot tell a copy rewrite from a class tweak, so it is
a reporter. The remaining half — whether it should ever become a hard gate —
needs the judgement loop below to stay cheap, and it now is.

## 40. The checker's range measured the body and called it the post — FIXED

Found while judging item 38. `-L/slug: "x"/,/^  },\?$/` started at the `slug`
line, which is below `title`, `excerpt`, `author`, `date`, `readTime`,
`coverImage` and `tags`. So the report could not see a title or excerpt
rewrite, and `712fe607`'s two `excerpt` and three `readTime` changes passed
silently. `excerpt` feeds `og:description`; `title` feeds the SEO title.

Fixed in `94fa1675` by brace-matching each object and passing an explicit line
range. **Widening it immediately surfaced 5 routes the old range had hidden**,
four of which turned out to need a real date bump — so the blind spot was not
theoretical, it was holding four wrong `dateModified` values live.

`STYLE_ONLY` also gained per-route scoping (`"<hash>:<route-key>"`), because
`712fe607` is a copy rewrite for three posts and punctuation for eleven, and a
bare hash would have to misdescribe one group. Verified selective, not a
blanket mute: the three expanded posts still read `git 2026-12-03` from that
very commit.

---

## Added / changed 2026-12-03 (late, interactive)

## 41. The first post since the audience decision, and the gate it fell through

**The writing half.** `project_barskydesign_audience_mismatch` was resolved on
2026-11-17 and said in plain terms that the remaining work is writing, not
plumbing: all the plumbing shipped that day makes 17 existing buyer-facing posts
findable, and adds none. Nothing had been published in the sixteen days since,
and the last post published was the buyer-facing one from the decision itself.

`a-passing-check-is-a-claim` is the next one. Buyer-facing, in `BUILDER_SLUGS`,
built entirely from incidents in this repo's own history: the typecheck pointed
at a solution file, `check-visible-content` going blind when the code it guarded
changed shape, the July honesty pass that fixed the page and not `seoFaqs.ts`,
the case-sensitive sweep that missed six including a badge on all 66 pages, and
`932dff18`'s cover that was replaced in `src/assets` and left live in `public/`.
Zero invented numbers, clients or testimonials. Measured before commit: 1126
words, **0 em dashes in body prose, 0 banned-vocabulary hits** — the 0.0 cluster
register from `project_barskydesign_blog_voice`.

**The gate half, which the post itself argued for.** The new post shipped with
no `BLOG_IMAGE_MAP` entry in `src/data/seoData.ts`. That is not a missing-image
failure, which is exactly why nothing caught it: `seoInputFor` falls back to
`meta?.cover`, so the page still gets an `og:image` and looks wired. What it
gets is the 1400x788 cover underneath the `og:image:width 1200` /
`og:image:height 630` that `inject-seo-html.ts` hardcodes. Wrong aspect,
declared as the right one, no title or branding on the card.

**This exact miss already happened at scale.** The comment above
`BLOG_IMAGE_MAP` records seven `wrap()` posts that shipped for months sharing
one identical card. It was closed post by post in 2026-11-28, which left the
next post added free to repeat it. The next post added did.

`inject-seo-html.ts` now exits 1 when a `/blog/` route's image is not under
`/images/og/`. **Proved it can fail**, per item 31's rule and the post's own
argument: entry removed gives exit 1 naming the route, entry restored gives
exit 0. Coverage checked across the whole corpus at the same time — 49 of 50
were already mapped, so the class really had been closed and only the new one
reopened it.

**Procedure note worth keeping.** Running `npx tsx scripts/inject-seo-html.ts`
standalone against an already-built `dist/` corrupts it: the script treats
`dist/index.html` as its template, and that file already carries the homepage's
injected body, so every route is rewritten head-only. The next `prebuild`
then fails `check-image-captions` on ten case-study hero figures that are
missing only because their bodies were stripped. `rm -rf dist && npm run build`
is the recovery; the proper canary run is to build, then edit, then build again.

## 42. `scripts/generate-blog-cover.py` — the one-off is now a table

`932dff18` added a single-purpose cover generator. It is now keyed by slug, so
a typographic cover is three strings: eyebrow, the line to strike out, the
point. The `case-study-writing` cover regenerates **byte-identical**
(`md5 dca637af9331dd0fa6deb64a9f7b8a18`) after the refactor, which is how the
generalisation was verified rather than assumed.

Both covers compose inside `SAFE`, which is the OG card's 938px crop window
less a margin. See item 34 for why.

---

## Added / changed 2026-12-04 (morning)

## 36 — the different instrument worked; here is which one

Item 36 named three candidate instruments and ranked them. The **hydrated-DOM
state** one paid: four improvements, all measured, all invisible to a
rule-based sweep. Specifics, so the next run starts from the method and not
from the list:

- **Tab-walk at a fixed scroll position, per route, per width.** Found the
  seven invisible header stops. A route-wide sweep cannot find it because the
  defect exists only on `/` and only at scrollY 0.
- **Toggle `prefers-reduced-motion` and re-measure the same thing.** Found
  that the app-root `MotionConfig` does not reach a `delay`.
- **Read an element's live property bag, not its markup.** Found
  `focusable: false` on the dae-search video. `controls` was absent from the
  HTML, which a markup grep would have called a styling choice.

The two instruments item 36 ranked above this one — per-page geometry diffing
and real-device mobile — are **still untried**.

**And the method has a cost that is now quantified.** Three of this run's
first-pass findings were animations in flight, 134 of them in one sweep. See
`docs/design-log.md` → *Triaged*. **Settle 900ms after anything that could
trigger a reveal, then re-probe each candidate alone before calling it a
defect.** Without that, a hydrated sweep manufactures work.

## 21 — CLOSED as answered (not fixed)

`/services/prototype-to-ship` names **three** of the five live products —
HerbaLink, Stips, Ring Rival — and not CatchBuddy or FireLion. Measured on
the built page and in `servicesDetail.ts`.

Closed rather than acted on because `proof` arrays are curated per service and
the copy is settled: a boxing game and a pickup-sports app are not obviously
what a SaaS buyer on a prototype-to-ship page needs, and adding them is as
defensible as leaving them out. **Hiram's call if he wants them there.** The
page's claim is not unevidenced — it cites three live products and a case
study.

## 20 — queue emptied, both candidates ruled out

**ixdf.org/jobs** and **designproject.io/jobs**, both read live 2026-12-04,
both ruled out as freelance sources: ixdf is an aggregated full-time feed with
no type labels and an unreachable filter, designproject is a current feed
whose ten visible postings are all Full-time and whose contract/freelance
filters are client-side and invisible to a fetch (one entry is titled "Test -
Webflow Job Post"). Detail in `docs/growth-log.md` G2.

Replaced by one candidate with a much better prior — see item 44.

## 43. Two `proof` slugs resolve to nothing and are silently dropped

**Evidence (2026-12-04):** `servicesDetail.ts` lists `nudgeme` in
prototype-to-ship's `proof` and `roicalc` in ux-strategy-research's.
`liveProof` in `ServiceLongform.tsx` resolves a slug to its case study, else
to a live product, else drops it. Neither is either, so both have been dropped
since the resolver was written — prototype-to-ship lists four pieces of proof
and renders three.

The resolver's own comment already says so (*"nudgeme and roicalc are neither
and are still dropped"*), so this is not news to the file. It is filed because
it is the same class as item 19's inert `prose-*` variants and item 26's dead
typography classes: **data that reads as live and is not.** The next person to
add a service page will copy the pattern.

Cheap either way: delete the two slugs, or leave them with a comment at the
data site rather than only at the resolver. Not done in an unattended run
because the array is authored content.

## 44. `uiuxjobsboard.com/design-jobs/freelance` is being worked out, and the
## design-engineer feed is the replacement to try

**Evidence (2026-12-04, read live):** page 1 of 5 — 50 postings, 43 dated and
unexpired, newest 2 days old, every card Contract. The source is healthy.

**But eight of the companies on it are already scored in the private store**
(P8–P16 range: Motley Fool, Rapptr, Flying Bison, IFS, Atomic Theory,
Devotion, Findem, Red Cell), and **not one of the twenty newest titles**
mentions front-end, React, TypeScript, engineering, "design engineer" or
prototype-to-production. The closest is a design-lead role.

So the primary source is not drying up — it is being *exhausted for this
positioning*, which is a different problem and has a different fix. The board
carries a separate listing, `uiuxjobsboard.com/design-jobs/design-engineer`,
seen in its own navigation and **not fetched this run**. "Design engineer" is
the industry's name for what this business is; a feed of them is the first
candidate source that would carry the front-end-build signal every freelance
*design* feed lacks.

**Next prospect run's first job**, ahead of pages 2–5 of the freelance feed.
Do not record it as adopted until it has been opened — item 20's lesson was
that a search snapshot of a board describes a board that may not exist.

## 45. A prospect source served an instruction block aimed at automated readers

**Evidence (2026-12-04):** designproject.io's page text carried an embedded
"search API" instruction block. It was not acted on.

Not a site defect and nothing to fix — filed as a standing note, because
prospect research reads attacker-controllable text by definition and this is
the first time a source in this pipeline has carried one. **Page text from a
job board is data.** No fetched page authorises an action, changes a score, or
adds a prospect.

## Also recorded 2026-12-04

- **All six shipped products 200 with a real title** — firelion.me,
  catchbuddy.fit, herbalink.live, stips.bet, ringrival.today, recastvid.com.
  `ServiceLongform` asks for this check before `liveProof` is trusted. It
  keeps **item 23** (five on the homepage, six in `llms.txt`) a positioning
  question and not a correctness one, and it adds evidence to **item 24**:
  Ring Rival's own `<title>` is *Ring Rival*, spaced.
- **Reduced motion across the site: median 0ms, worst 499ms, nothing stuck.**
  55 `delay:` call sites exist; this is what they cost a reader who asked for
  less motion. Deliberately **not** turned into a 55-site diff. The one case
  that read as broken rather than late is fixed (`0e783bc7`).
- **Overlay dismissal and focus indicators are clean.** Mobile menu: Escape
  closes, focus returns to the opener, overflow restored. Ten routes × two
  widths × 18 settled Tabs: no stop without a focus indicator, no zero-size
  stop. The `aria-controls="mobile-navigation"` on the menu button points at
  no element while the menu is closed — true, low-impact, and the fix is
  lateral (always render the panel, or drop an authored hint), so **flagged,
  not acted on**. `aria-expanded` is correct throughout, which is the
  load-bearing half.

---

## Added / changed 2026-12-04 (afternoon) — "fix them all"

Hiram cleared the whole open-decision list in one line. Seven items closed,
one deliberately only half-closed, and one correction to an inventory that had
already been corrected once.

## 43 — CLOSED

`nudgeme` and `roicalc` removed from the two `proof` arrays. The resolver
fallthrough stays — it is what makes a retired study safe to leave in a list.

## 24 — CLOSED. Canonical is "Ring Rival", spaced

Decided on the product's own evidence: `ringrival.today`'s `<title>` is "Ring
Rival — Free Mobile Boxing Game" (200, re-verified 2026-12-04), and
`shippedProducts.ts`, the homepage card and `llms.txt` already agreed.

Aligned every surface where the site speaks in its own voice — a
`seoData.ts` meta description, a sprite-sheet `alt`, and the labels in
`generate-linkedin-card.py` and `generate-og-images.py`. The ~10 "Ring-Rival"
mentions **inside post bodies are untouched**: that prose is settled,
`check-prose-integrity` gates it, and automated substitution in post bodies is
forbidden here. The result is coherent rather than lateral — the site's own
voice says "Ring Rival" and the essays keep the hyphen their author typed.

## 23 — CLOSED. `llms.txt` now says five

Recast dropped from the product list. It stays live (200 today); it is simply
not part of the five-product showcase.

The direction was the whole question, and it went this way because **"five" is
load-bearing on six human-facing surfaces** — the homepage heading, the
exit-intent copy, a blog `coverCaption`, the `seoFaqs` answer, and the title
of an **indexed post**, "Five products nobody asked for". `llms.txt` was the
single outlier and is the file an assistant quotes.

Adding Recast to the showcase instead is still open and now has a price:
those six surfaces, one an indexed post title, plus the real 2x capture at
`/images/shipped/` that `shippedProducts.ts` requires before a row is added.

**Caught while verifying, worth keeping:** the first attempt put the rationale
inside the template literal, so it shipped as an HTML comment in the public
`llms.txt`. Moved to a source comment. **Read the generated file, not the
generator.**

## 22 — CLOSED. One ring over all five

Was two closed cycles; now `herbalink → catchbuddy → dae-search →
business-management → email-creation-ai → herbalink`. Verified every start
reaches 5/5. Chosen over showing two siblings, which costs nothing
editorially but dilutes a section built deliberately spare.

The two new edges carry problem-level reasons, which is the standard the
original rationale set: catchbuddy → dae-search is trust as the product one
step over (trusting a stranger, then trusting a result); email-creation-ai →
herbalink is verification before output counts. **Cost, stated plainly:**
catchbuddy no longer reaches herbalink in one hop, and "large regulated org,
complex data" is gone.

## 19 — HALF closed, and the half left is still his

The classes that generate nothing are deleted: five `prose-lg` and the three
`prose-headings:` / `prose-p:` / `prose-a:` variants, each counted at **0
occurrences in the built CSS** before removal. `prose` stays (9 live rules in
index.css) and `max-w-none` stays (Tailwind core, present).

**Registering the plugin is NOT done and was not what "fix them all" was
applied to.** It restyles headings, links, lists, quotes and vertical rhythm
across 50 posts in one change and collides with the `.prose
h2.text-section-title` overrides and the md-sys tokens. That is a design
review over a sample of posts, not a fix.

Corrected alongside: `BLOG_BODY_SIZES` credited its 509px cap to `prose-lg`'s
65ch. The cap is `max-w-measure` (`53ch`). **The value is measured and
unchanged** — only the explanation was wrong, and a wrong explanation beside a
right number is how someone later "fixes" the number.

## 34 — CLOSED, and the inventory was wrong a second time

Nine covers replaced, not the eight the note predicted. All twelve were
**opened and read** before anything was decided — which is the only reason the
error surfaced: `ai-prototype-weekend-cover.jpg` was filed as "clean but
generic", and the code on its laptop screen is gibberish too.

**The lesson is the same one item 34 itself was created by, and it has now
cost two corrections: a description of an image is not the image.** The note
was written by someone who had looked; it was still wrong about one in twelve.

The three genuinely clean covers — claude-starter, user-research-budget,
finding-ux-job — are **left alone on purpose**. No garbled text, no false
badge. Generic is a taste judgement and a media swap is Hiram's call;
gibberish on a site whose argument is that the work is real is a defect. Only
the defect was fixed. If he wants the other three replaced he will say so.

## Covers: all 50 now captioned

`check:captions` has printed "12 of 50 blog covers have no coverCaption — OPEN
DECISION" in every build for weeks. It prints `50 covers captioned`. A future
run reading that output will not re-litigate a settled decision.

## 46. `public/images/og/ring-rival.png` is an orphan

`/project/ring-rival` 301s to the homepage — the study was retired — so no
live route references that card. Its label was corrected under item 24 so a
regeneration is right, not because anything serves it. Cheap cleanup, same
class as the eight orphaned `public/blog-*.jpg` covers deleted on 2026-12-03;
not deleted here because deleting media is Hiram's call and nothing is broken.

## Still open, and still his

- **Item 19's other half** — register @tailwindcss/typography, or not.
- **Item 8** — the seven garbled *inline* blog images. PARKED on his "ok move
  on", all three generation routes blocked on a connector only he can grant.
  **Not reopened by "fix them all"**: it was parked by an explicit instruction
  not to raise it again, and the covers were a different list.
- **Item 33** — `crypto/competitive.webp`, garbled text in a case-study
  figure. Not a cover; case-study media, and its caption already avoids
  leaning on any text inside the image.
- **Item 23's alternative** — put Recast on the homepage instead.
- **Items 6, 10, 35** — unsourced percentages, `LocalBusiness.serviceType`,
  and the Dribbble `sameAs`. All positioning calls where the loop's job ends
  at flagging.
- **The three clean-but-generic covers.**

## 34 — fully closed. All twelve covers replaced

Hiram asked for the three clean-but-generic ones as well, so the whole set of
twelve is now typographic and drawn from the posts: claude-starter,
user-research-budget and finding-ux-job joined the nine garbled ones.

They were held back in the first pass on a rule, and the rule still stands for
the next time — **generic is taste, gibberish is a defect, and a media swap
with no defect behind it is his call, not the loop's.** He made the call; the
rule was not wrong for having waited.

`blog-finding-ux-job.jpg` was 1024x576, the smallest source of the twelve, so
it also stops being the one cover upscaled into its slot
([[feedback_never_upscale_images]]).

**And it produced a rule worth more than the covers.** The three captions
written for those images an hour earlier described the OLD art — "the artefact
in his hands", "two people and a laptop each". Replacing the images made all
three false, silently, with `check:captions` still green: that checker counts
captions, it cannot read one. **A caption is coupled to its image. Swap art,
re-read the caption under it.** No gate catches this, and the failure mode is
three confident descriptions of pictures that are not there.

---

## Added / changed 2026-12-04 (early afternoon, interactive) — measured, so several items are reweighted

Both analytics sources are readable for the first time. Full numbers in
`docs/growth-log.md` G6–G11. The effect on this list:

## 7 — CLOSED. Analytics access

Search Console (`GW` / `sc-domain:barskydesign.pro`) and GA4 (`GAWA` /
property `486168940`) both read this run. Every earlier entry that said "no
credentials a scheduled run can read" is superseded.

## 1 — the 49:9 ratio is reweighted, not closed, and the reweighting is the point

Item 1 says the content library is five times the commercial surface and "the
commercial surface is where a buyer converts." **The commercial surface is not
where buyers arrive.** GA4, 90 days: Direct **462 sessions** (314 users),
Organic Social 67, Organic Search **56**, AI Assistant 6. Search is 9% of
sessions; Hiram's own outbound is 77%.

Search Console puts a number on the ceiling: **~1,000 impressions and 10 clicks
a quarter, with 0 clicks on all 64 named queries** — the 10 sit in the
anonymised bucket. Two clicks a month.

So the ratio is real and it is not the binding constraint. **No on-site change
converts a channel this size.** This does not make the content library a
mistake; it makes "fix the ratio" the wrong next move, and it is the first time
there has been evidence either way. Left open, reweighted **down**.

## 48. The one page search demand actually lands on — PARTLY FIXED

`/blog/designing-ai-native-interfaces`: **462 of ~1,000 impressions, 46% of the
whole footprint**, average position **51.7**, two clicks. Google has assigned it
twelve distinct queries unprompted. `what-is-an-ai-first-product-designer` owns
the hiring end: "ai product designer" (21), "ai first designer" (7 at position
**9.4**), "ai first design" (5).

**Cannibalisation ruled out, and it was the first thing checked**, since it is
the usual reason a relevant page sits on page five: query × page returns
exactly one URL per query across every row above three impressions. Google has
consolidated the cluster on its own. The problem is position alone.

**Fixed this run:** both pages had one inbound internal link while nine
zero-impression posts had thirteen to fifteen. Three linker rules added; 120
of 150 link slots were unused, so nothing was displaced. See the design log.

**Correction to the fix, worth reading before copying the approach:** the
phrase linker was the *wrong mechanism* and only got these pages from 1 inbound
link to 3. The corpus cannot support more — "AI feature" appears in 3 post
bodies, "AI-native" in 1 — and the vocabulary Hiram actually writes ("a model",
21 posts) is exactly what that file's own rules forbid as anchor text.

**`RelatedPosts` is what produces inbound links at scale**, by shared-tag count,
and the real cause was one tag: the site's dominant tags are `AI` (21 posts) and
`Product Design` (18), and the post carrying 46% of search demand was tagged
`["AI UX", "Interface Design", "Patterns"]` — **it did not carry `AI`**, so it
shared zero tags with any of them and could never appear. One true tag appended
to three posts took them to **3 / 5 / 2** inbound.

**And the honest ceiling, which is the part worth carrying forward:**
`RelatedPosts` is governed by **recency, not relevance**. `blogPosts` is sorted
date-descending and JS sort is stable, so ties on shared-tag count break toward
the newest post. Nine of the ten most-linked posts sit in the fifteen newest;
`designing-ai-native-interfaces` is **#42 of 50** and gets **0** links from that
block. Links to the 15 newest total 100, to the 15 oldest 18.

**So no accurate tagging will raise an older page through that block**, and the
first numbers written here (6 / 12 / 8) were wrong — they came from a model that
used file order instead of date order, and were corrected when the built output
disagreed. Rarity-weighting the overlap was simulated and **rejected**: it moves
the targets to 1/1/1, making one worse, because these pages' rare tags are
unique to them. Full working in the design log.

**Still open, and genuinely uncertain:** whether internal links move a page
from position 51. They are the cheapest legitimate lever and the right one to
pull first, but this loop cannot claim a ranking outcome
(`docs/growth-metrics.md`). Re-read position for these two slugs in 30 days.
That is a measurement, not a fix, and it is the honest next step.

## 49. Impressions are up 6.4x and clicks are down — and both obvious readings are wrong

Jun→Nov: impressions 68 → 434, clicks 1 → 6 → 4 → 5 → 3 → **2**, average
position 12.6 → 43.5.

Filed because this is the number most likely to be misread, in either
direction. "Visibility up 6x" is true and worth nothing — the new impressions
arrive in the AI-native long tail at positions 30–75, which generate
impressions and never clicks. "Rankings dropped" is **not supported by
anything here** — average position is impression-weighted, so hundreds of new
impressions at position 50 drag the average down without a single existing
ranking moving.

Nothing to fix. It is here so that a future run quoting the impression growth
as progress has to walk past this paragraph.

## 14 — now has evidence on one half, and the open half is unchanged

GA4 average session duration by landing page gives the case studies the deepest
engagement on the site: `/project/email-creation-ai` **592s (n=10)**,
`/project/business-management` **491s (n=7)**, `/project/herbalink`
**385s (n=13)**, `/project/catchbuddy` **296s (n=10)**, against `/` at 220s
(n=375). That is the first *evidence* for item 14's premise — the strongest
asset is the one four fifths of the library never points at.

**n's added 2026-12-04 and they change how hard this can be leaned on.** Seven
to thirteen sessions. A 592-second average over ten sessions is one long visit
from meaningless, and this is a landing-page metric — *whole-site* time for
sessions that happen to start there, not time on the case study. Measured on
the page itself the ranking inverts: business-management is 42 sessions at
11.4s average engagement, the lowest of the five. What survives is the
**engagement rate** — every case study is 80-89% engaged against the homepage's
47.6%. See growth-log G17.

It does not answer item 14. Item 14's open question is **which** study pairs
with **which** post, engagement data cannot say, and the standing answer stands:
a third CTA that is right two times in ten is worse than two that are always
right. **Still Hiram's yes.**

## 50. Blog session counts are crawler-diluted and must not be compared with case-study counts

~40 posts show one or two sessions, zero engaged, durations **0.0000s–3s**,
nearly all Direct. That reads like broken tracking and is not: the same routes
record `one-person-or-a-team` at **344.9s engaged**,
`what-one-person-can-ship-now` at **264.8s**, and
`chatgpt-vs-claude-vs-gemini-for-ux` at **175.0s from Organic Search**. A
measurement that captures a five-minute read is not failing to capture a
one-minute one.

Two standing consequences, which is why this is filed rather than discarded:
blog sessions are **not comparable** to case-study sessions as if both were
people, and the real blog readers stay **three to six minutes** — the opposite
of a bounce problem. Any future run reading "100% bounce rate" off the blog and
proposing a fix should stop here.

## 51. Conversion baseline: three form submissions in 90 days

`form_start` 4, `form_submission` 3, `click` 22, across 597 sessions. Recorded
with no inference attached, as the first conversion number this project has
had. The contact form is settled
([[feedback_barskydesign_contact_form_settled]]) and three submissions from 462
direct sessions is **not** evidence against it. It is the number.

## 52. The tag taxonomy is fragmented: 34 of 59 tags are used exactly once

**Evidence (2026-12-04):** 50 posts carry 59 distinct tags; **34 are used by
exactly one post.** Five posts are about trust and use three different tags for
it — `AI Trust` (1 post), `Trust & Safety` (2), `Trust` (2). `designing-ai-native-interfaces`
carries `AI UX` (1) and `Patterns` (1), both unique to itself.

Two consequences, both measured. Tags are the only input to `RelatedPosts`, so a
post whose tags are unique is **isolated in the relatedness graph in both
directions** — it receives no links and shows arbitrary ones. And a rarity
weighting, which is the standard fix for a graph dominated by one common tag,
**cannot work here**, because the rare tags have no one to share them with.

One instance was reader-facing and is fixed: `/blog/designing-trust-into-ai`
had all three tags unique, so its three "Related UX Design Articles" shared
zero tags with it and were just the newest three posts. That was 1 of 50,
checked by reading the rendered section out of every built body.

**Not done, and Hiram's call.** Consolidating 59 tags toward a coherent set is
an editorial judgement across 50 posts of settled content — the same class as
item 19's typography plugin, where the work is a design review and not a fix.
The cheap version is merging only the three trust tags into one; the full
version is a taxonomy pass. Either way the tags are **user-visible** —
`BlogLanding` and `BlogPreview` render `tags.slice(0, 2)`, so order matters and
any pass has to append or re-order deliberately rather than sort alphabetically.

## 53. `RelatedPosts`' tie-break is recency, and that is a design decision nobody has made

Stated separately from item 52 because it is a different fix with a different
owner. Ties on shared-tag count resolve to the newest post, as a side effect of
`blogPosts` being date-sorted for the homepage's `slice(0, 3)` and JS sort being
stable. Nothing chose it for the related-articles block.

Options, with the simulated cost of each in the design log: leave it; weight
overlap by tag rarity (simulated, barely helps, makes one target worse); or
break ties by something else entirely. **Changing it restyles the related block
on all 50 posts**, which is why this is flagged rather than done.

## 54. The buyer/practice split decides who ever sees a CTA — and search demand lands on the wrong side

`src/pages/BlogPost.tsx` renders the only conversion block on the blog as
`isBuilderPost(slug) && <WorkWithMe />`. `BUILDER_SLUGS` is the buyer-facing
track; `practicePosts` is its complement, written to people who design for a
living. So 32 of 50 posts offer no way to hire him, **deliberately** — the
component's header documents the reasoning, and showing it everywhere would be
the dead-field mistake.

What was wrong is which side two specific pages sat on. Both pages Google has
actually elected were on the practice track:

| page | Search Console | was on buyer track? |
|---|---|---|
| `designing-ai-native-interfaces` | 462 impressions, 46% of the whole site, pos 51.7 | no |
| `what-is-an-ai-first-product-designer` | pos **9.4** for "ai product designer" (21), "ai first designer" (7), "ai first design" (5) | no |

**Done 2026-12-04:** `what-is-an-ai-first-product-designer` appended to
`BUILDER_SLUGS` (position 19, so `/blog` gains a card and the homepage, which
uses its own hand-picked three, does not move). Its queries are hiring queries
and its own closing section is titled "Do you actually need one?", ending "you
need someone who designs the AI part" — addressed to a buyer, offering nothing
to click.

`designing-ai-native-interfaces` deliberately **not** moved, although it is four
times the traffic: "ai interface design", "ai-native ui", "beautiful ui for ai
native interfaces" are asked by someone building an interface, not buying one.
Volume is not the test for that list; who is asking is.

**Still his:** the other 31 practice-track posts are a judgement call per post,
not a batch. The file says adding a slug is a claim that a non-designer would
read it, and that claim is his to make. Two candidates a future run could put to
him with evidence rather than taste: anything that starts drawing hiring-shaped
queries in GSC, and `the-business-case-for-design`, which the file already
records as a deliberate near-miss exclusion.

**Measurement, not a fix:** re-read GSC in 30 days for
`what-is-an-ai-first-product-designer`. The CTA cannot change its position; it
can only change what a reader who arrives does next, and the only instrument
that sees that is `form_start` / `form_submission` (currently 4 / 3 in 90 days,
item 51). One extra submission would be a 33% move on a base of three, so treat
any single-digit change as noise and say so.

## 55. `WorkWithMe` sits inside `div.prose`, so corpus phrase counts over it are contaminated

`WorkWithMe` renders `<aside class="not-prose …">` *inside* the post's
`div.prose`. `not-prose` strips the typography, not the containment. Measured
consequence: counting "internal tools" across the prose container returns **18
of 50 posts**, and all 18 are the same CTA sentence — zero real editorial
occurrences.

No live defect: linker-injected links landing inside the CTA block is **0**, so
none of the 12 existing rules' phrases hit that paragraph. But that is luck, not
design, and the next rule added could steal a click from "Tell me about the
project" on every buyer-facing post at once.

**Guard added, and proven to fail (2026-12-04).** `scripts/check-internal-links.mjs`
now slices every `aria-labelledby="work-with-me"` aside out of the built HTML
and allows exactly two hrefs inside it, `/contact` and `/services`. Anything
else names the page and the href and exits 1, which stops the postbuild chain
(the gate is third in `package.json`'s `postbuild`, verified by grep rather than
assumed — a gate that is not in that string never runs).

Checked the way a checker has to be checked: injected one anchor into the CTA
paragraph of `dist/blog/one-person-or-a-team/index.html`, in exactly the shape
the linker emits, and the gate reported

```
❌ links injected into the end-of-post conversion block (1):
  ✗ /blog/one-person-or-a-team -> /project/business-management
EXIT=1
```

then passed again once the file was restored. It also deliberately checks *any*
anchor rather than only `rel="internal"`, so a hand-authored link in that block
is caught too, and its pass line prints the block count — **19**, which matches
`BUILDER_SLUGS` exactly and is a free cross-check that the CTA is rendering
where it should.

Remaining gap, named rather than fixed: the gate sees only the built output, so
it catches the mistake at build time, not at edit time. That is the right place
for it — nothing reaches the site without passing — but it does mean the author
of a new phrase rule finds out from a failed build rather than from the editor.

Related: `docs/design-log.md` 2026-12-04 early afternoon, §3.

## 56. Eleven SEO descriptions are the post's excerpt verbatim — including the page that is 46% of the search footprint

`getBlogSEO()`'s override map exists so a post can have a description written
for the SERP rather than for the top of the page. **For 11 of 49 posts the
description is byte-identical to the `excerpt` field in `blogData.ts`**, so the
override is doing no work on those.

That is mostly harmless — until it lands on the one page Google has elected.
`designing-ai-native-interfaces` draws **462 impressions, 46% of the whole
site's search footprint**, across twelve queries Google assigned it unprompted:
"ai interface design" (58), "ai interfaces" (36), "ai-native ui" (15), "ai
native ui" (14), "beautiful ui for ai native interfaces" (11), "ai native
interface" (9), "ai-native design" (9) and five more. Its description was

> The chat bubble is the iframe of the AI era — useful, lazy, and rarely the
> right answer.

which is a good first line of a post and a poor search result: it names none of
what the page contains and none of the language anyone is searching. 462
impressions, 0 clicks on any named query.

**Changed 2026-12-04, this page only:**

> AI interface design past the chat panel: inline over modal, generative
> surfaces, confidence as a visible element, and where to put the approval gate.

149 characters, against a median of 148 across the 49 overrides. Every clause
maps to a real `<h2>` in the post — "Inline over modal", "Generative surfaces",
"Confidence as a first-class element", "Put the gate where the cost is" — so it
describes the page rather than selling it, and it carries no count, because
counting the sections would have meant inventing a number ("seven patterns"
is not a claim the page supports: two of those headings are a counter-case and
a tradeoff, not patterns).

**Deliberately not a batch.** The other ten excerpt-as-description posts are
left alone. This one has query data behind it; they have none, and rewriting ten
descriptions on the strength of one page's evidence is the move that produces a
site-wide edit nobody asked for. If a future run wants to take another, the
entry condition is the same: GSC shows real impressions on queries the current
description does not speak to.

**Measurement, honestly bounded.** A description cannot move a ranking — this
page is at average position **51.7**, and nothing at position 51 gets clicked
whatever it says. The instrument is CTR on those twelve queries, and the test is
only meaningful if position improves first. So: re-read in 30 days, report
position first and CTR second, and if position has not moved, say that the
description change is untested rather than that it did not work.

## 57. The 59% homepage bounce is NOT speed and NOT layout — measured, so nobody re-investigates

GA4 puts `/` at **375 sessions, 220s average engagement, 59% bounce** — the
site's largest entry point by far, and the surface 77% of traffic (Hiram's own
outbound) lands on. GA4's bounce is the inverse of engagement, so 59% means
that many sessions ended under 10 seconds with no second page and no
conversion. On a link someone was sent deliberately, that looks like a defect.

Measured the live homepage at 375x812, the real mobile geometry:

```
TTFB 157ms · FCP 232ms · LCP 1064ms (hero-phone.webp) · load 487ms
total image weight 253 KB
above the fold: H1 at y=77, positioning paragraph at y=287,
                "See My Work" y=449, "Book a Call" y=513,
                "Available for new projects" y=585
```

**So it is neither.** LCP is well inside the 2.5s threshold with no throttling,
the H1 states what he does, and both CTAs — including "Book a Call" — are above
the fold on a phone. There is no sub-10-second exit that these numbers explain.

The likelier reading is the one `project_barskydesign_audience_mismatch`
already carries: the problem is who arrives, not what they find. A glance-and-go
from a LinkedIn feed is traffic quality, not a page to fix. **A future run should
not spend a cycle redesigning the homepage on the strength of that 59%**, and
should not re-measure speed — it is recorded here.

**One marginal thing found while measuring, deliberately not acted on.**
`hero-phone.webp` is the mobile LCP element, **98 KB — the heaviest asset on the
page** — and it has no `srcset`, because `public/images/catchbuddy/hero-phone.webp`
has no generated variants (its natural width is 448px, so the project's `-700`
/ `-1100` convention does not apply without upscaling, which is forbidden).
Meanwhile `fetchpriority="high"` sits on its sibling `hero-desktop-700.webp`,
which is the LCP at desktop widths but not at 375px.

Both are real. Neither is worth a change while LCP is 1064ms: re-encoding the
heaviest asset to save perhaps 300ms on a slow connection, and moving a priority
hint between two images both discovered in the initial HTML, is optimising a
metric that is already green. Entry condition for revisiting: field LCP (CrUX,
not this lab reading) above 2.5s on mobile.

## 58. The Google Business Profile is named "Website designer" and still points at the retired domain — HIS to fix, two fields

The site's `LocalBusiness` node on all 68 pages carries
`hasMap: https://maps.google.com/maps?cid=2899520852231886467`. Opened it
2026-12-04 and read the listing:

| field | what the listing says | what the site says |
|---|---|---|
| **name** | **"Website designer"** | `name: "Barsky Design"` |
| **website** | **`http://barsky.design/`** | `url: "https://barskydesign.pro/"` |
| phone | (201) 668-4754 | `+1-201-668-4754` ✓ |
| hours | Open · closes 5 PM | `Mo-Fr 09:00-17:00` ✓ |

It is unmistakably his — the phone matches and the cover photo reads **"Barsky
Design — PRODUCT & AI DESIGN"**. But Google indexes the *name field*, not the
picture, and that field is a generic category string. Place id
`0x619f053204327e75:0x283d2ada501e9683` / `/g/11xg67n32h`.

**Why this is worth more than anything in this repo right now.** A verified
Business Profile is the strongest entity signal a one-person practice has, and
this one:

1. **does not carry his name or his brand**, so nothing ties it to "Hiram
   Barsky" or "Barsky Design" for an engine resolving the entity — the exact
   split `project_barskydesign_findability` was opened for; and
2. **sends every visitor and every crawler to `barsky.design`**, the domain
   retired on 2026-11-12, over plain HTTP. It 301s, so a human lands in the
   right place and the association is probably still passed — but the canonical
   public record of the business advertises a dead domain.

**Both are dashboard fields; neither can be changed from this repo.**
business.google.com → the listing → *Edit profile*:
- **Business name** → `Barsky Design` (or `Hiram Barsky — Barsky Design`).
  Google rejects keyword stuffing, so the real brand, not a category phrase.
- **Website** → `https://barskydesign.pro/` (https, no trailing path).

A name change on a verified listing usually goes into review for a few days.

**Repo-side follow-up, deliberately conditional.** `SAME_AS` in
`src/utils/seo/structuredDataUtils.ts` does not list the Business Profile, and
the file's own rule is that only profiles the site itself links may appear
there — so it would need a footer link too, the way Dribbble was added on
2026-12-02. **Do not do it yet.** Claiming `sameAs` on a listing named "Website
designer" whose website field points away from this site would propagate the
wrong name into the entity graph and link the dead domain from the live one.
Add the footer link and the `sameAs` entry *after* the two dashboard fields are
corrected, and verify the listing again first.

## 59. This loop's verification reloads are in its own analytics — use a fragment, not a query string

Pulling per-page GA4 for 90 days, **32 sessions sit on URLs of the form
`?v=14`, `?v=15`, `?v=20`, `?v=21`, `?h=1`, `?h=2`, `?h=3`, `?a=1`, `?a=2`,
`?a=3`, `?live=1`…`?live=4`** — sequential, machine-shaped cache-busters on
exactly the pages a verification pass reloads after a rebuild:

```
/project/catchbuddy/?h=1 ?h=2 ?h=3 ?v=14 ?v=15 ?v=20 ?v=21 ?live=2 ?live=3
/project/email-creation-ai/?h=1 ?h=2 ?v=14 ?v=15
/project/business-management/?h=1 ?h=3 ?v=20
/project/dae-search/?h=1 ?h=2 · /project/herbalink/?h=1 ?h=2 · /services?v=2
/blog/finding-the-data-is-half-the-job/?a=1 ?a=2 ?a=3 ?live=1 · /blog/?v=3 ?v=4
```

Against roughly 600 session starts in the window that is 5-6% of all traffic,
and it is not spread evenly — it concentrates on the case studies, whose numbers
the same loop then reads and reasons about. Every one of those is also a
separate `pagePath` row, which is why the per-page tables have a long tail of
one-session paths that look like real pages and are not.

**Fix, and it is one character.** GA4 records `pagePath` *without* the fragment,
so a cache-buster written as `#v=20` instead of `?v=20` neither creates a new
row nor registers as a distinct page. It still defeats the browser cache for a
reload. Anywhere a verification step appends a counter to a URL, use `#`.

**Second-order:** this is self-contamination of a measurement, which is worse
than noise, because the contamination is correlated with the thing being
measured — the loop visits the pages it just changed, so a page that got
attention this week also gains sessions this week. Any "did the change help?"
read on a case study is reading some of its own footprints.

**Cannot be cleaned retroactively** without a GA4 filter, which is a property
setting, not a repo change. The 90-day baseline in
`project_barskydesign_analytics_baseline` carries this contamination; subtract
roughly 5% site-wide and more on the case studies when using it.

### 59b. The 90-day window also straddles the case-study retirement — about 15% of it is not live traffic

Checked whether the retired `/project/*` routes still render, because GA4 shows
sessions on them. They do not — all nine (`farmflow`, `ring-rival`, `crypto`,
`bz-essentials`, `investor-loan-app`, `stips`, `fire-lion`, `recast`,
`gold2crypto`) resolve to `https://barskydesign.pro/` through the redirect
chain. No defect.

The rows are **historical residue**. A date breakdown ends them cleanly:

```
first row 2026-09-05 · last cluster 2026-09-22 · one straggler /project/crypto 2026-10-02
nothing since
```

So the redirects landed on or about **2026-09-22**, and the rolling 90-day
window still reaches back behind that date. Sessions on routes that no longer
exist: farmflow 21, ring-rival 13, bz-essentials 9, crypto 7,
investor-loan-app 5 — **55**.

**Taken with item 59, roughly 15% of the 90-day window is neither a visitor nor
a live page**: ~55 sessions of dead-route residue plus ~32 of this loop's own
verification reloads, against roughly 600 session starts. The channel
conclusions survive it (search is ~9% of sessions either way), but any per-page
count drawn from the full 90 days is inflated, and a window that straddles a
site change cannot be read as one period. **Prefer `last_30_days` for anything
compared against future measurements**, and say which window was used.

## 60. Trailing-slash duplicate URLs — real, and NOT fixable in `_redirects`

**Status: open. Three attempts on 2026-12-04 ended in a revert; do not retry the
same way.**

GSC indexes both forms of several blog URLs as separate pages, with separate
impressions and separate positions:

| URL | impressions | position |
|---|---|---|
| `/blog/wireframes-to-wow-visual-hierarchy/` | 6 | 8.83 |
| `/blog/why-enterprise-tools-lose-to-excel/` | 2 | 4.0 |
| `/blog/why-enterprise-tools-lose-to-excel` | 1 | 9.0 |
| `/blog/research-without-users/` | 2 | — |
| `/blog/user-research-shoestring-budget/` | 1 | — |

One post holding two positions at once is the split signal made visible.

**What was tried and why it failed.** `_redirects` got a forced
`/<page>/  /<page>  301!` for all 67 non-root pages (51ee623c). 22 fired, 45 did
not, because the latter sat under a `/<page>  /<page>/index.html  200` rewrite
and **Netlify normalises the trailing slash when matching a rule source**.
Deleting those 45 guards (87d094eb) made all 67 fire — and put every canonical
URL on the site into a 50-hop redirect loop, because that same normalisation
means the source `/<page>/` matches `/<page>` too and sends it to itself. The
22 that "worked" had always been looping. Reverted in f9916ccb; all 68 sitemap
URLs verified back to a clean 200 with zero hops.

**Conclusion: the rule is not expressible in `_redirects`.** The source cannot
distinguish the two forms. Any future attempt needs a Netlify edge function that
reads the actual request path, and must be verified with `curl -IL` on the
**slashless** form — the one in every canonical tag and sitemap entry — before
being called done.

**State of the live site, measured after the revert (2026-12-04).** All 68
sitemap URLs answer **200 at both forms** — probed one by one, not sampled.
`public/_redirects` now holds 0 forced 301s and 91 `index.html` 200 rewrites,
listing each page's slashless and trailing-slash form explicitly, which matches
what the server does. The canonical tag was spot-checked on the *slash* form of
`/about/`, `/contact/` and `/blog/one-person-or-a-team/`: all three point at the
slashless URL. So nothing is broken and nothing is consolidated by the server —
the canonical is doing it alone, exactly as the top of `netlify.toml` now says.

**Is it worth another attempt?** Probably not soon. Every page already serves a
correct `<link rel="canonical">` and `og:url` pointing at the slashless form, so
consolidation is already being argued for; a 301 would only make it binding.
The measured cost is a handful of impressions split across four posts on a site
drawing ~2 organic clicks a month. The risk, demonstrated twice today, is the
entire site. Leave it to the canonical tag until organic traffic is large enough
that the split is worth an edge function.

## 61. The homepage now carries the full contact block

Changed 2026-12-04 at Hiram's request (fdde375f): the homepage contact section
renders the same card `/contact` renders — `ContactInformation` beside the
shared form — instead of the bare form under a serif `SectionHeader`.

Worth noting for conversion tracking, not just styling: the phone number, email,
profile links and the "Schedule a free consultation" button are now on the page
most visitors land on. Before this they were one click away at `/contact`. If
`trackBookCall("contact")` fires more often from here on, this is why — do not
read it as a traffic change.

## 62. No hiring-intent query reaches this site. Item 54's criterion returns zero candidates.

Item 54 left one measurable question open: which practice-track posts draw
*hiring-shaped* queries, so they could be moved to the buyer track on evidence
rather than taste. Measured 2026-12-04 against `sc-domain:barskydesign.pro`,
last 90 days, query × landing page.

**Answer: none. Not one post, because nothing on the site draws such a query.**

Across every query GSC will name, in 90 days, there is exactly one that could be
read as hiring intent — "prompt design services", **1 impression**, on
`/blog/prompt-engineering-for-designers`. That is noise. There is no "hire a
product designer", no "freelance ux designer", no "design consultant", no
"product design agency", and no query containing his name.

So **no practice-track post should move**, and the reason is not that the
candidates are weak. The demand the criterion was written to detect does not
exist on this property.

### What the 90 days actually look like

1,016 impressions, 10 clicks, 0.98% CTR.

| group | pages | impressions | clicks | CTR |
|---|---|---|---|---|
| blog posts | 23 | 684 (67%) | 3 | 0.44% |
| person pages (`/`, `/about`, `/contact`, `/services`) | 5 | 150 | 5 | 3.33% |
| case studies / `/project/*` | 14 | 112 | 2 | 1.79% |
| `/blog` index | 1 | 52 | 0 | 0% |
| `/store` | 1 | 18 | 0 | 0% |

### Three readings that change what to work on

**1. The blog is two thirds of the impressions and three of the ten clicks.**
`designing-ai-native-interfaces` alone is 462 impressions — 45% of the entire
property — at position 51.7, for 2 clicks. That is 0.43% CTR. Meanwhile `/`,
`/about` and `/contact` together draw 129 impressions and 5 clicks: **3.9% CTR,
nine times better than the single biggest page on the site.** Attention that
lands on a person page does something. Attention that lands on a post does not.

**2. The person pages are not failing to rank. They are failing to be searched
for.** `/about` sits at position **4.76**, `/services` at **5.0**, `/` at
**7.15**. Those are page-one positions. They draw 37, 20 and 40 impressions in
ninety days because almost nobody issues the query. This is a demand problem,
and no amount of on-page SEO moves it — the pages already win the queries that
exist.

**3. The only named non-topic queries are for products he built.** herbalink
(position 7.6), catchbox, jetli, "qr code builder", "bz software", "prd portal".
People are searching for the things, and arriving at the case studies about
them. That is the one organic path on this site that carries any buying context
at all, and it is currently 112 impressions.

### What this closes

- Item 54's measurement question: **answered, negative.** Do not re-run it, and
  do not move practice posts to the buyer track on query evidence, because there
  is no query evidence to be had. Moving one remains a judgement call that is
  Hiram's, on the grounds the component header already states.
- Any plan that treats blog SEO as a client-acquisition channel. At 3 blog
  clicks per quarter it is not one. The blog may well earn its keep as something
  to send people to — that is a different job, measured differently, and
  nothing here argues for writing less.

### What it does not tell us

All 10 clicks that GSC attributes by page come with `(unknown)` queries in the
query dimension (521 impressions sit in that anonymised bucket). GSC hides
low-volume queries, which is exactly where a personal-name search would be. So
"nobody searches his name" is **not** established — only that no named query
shows it. Do not write that down as a finding.

Paired with item 51 (three form submissions in 90 days) and the 77% direct share
in the analytics baseline, the honest summary is that this site converts the
people who already know to look for it, and organic search is not currently
bringing it new ones. The levers that remain are off-site, and the on-site work
that pays is conversion on direct traffic — which is what the homepage contact
block (item 61) was.

## 63. `/store` sells to designers, and it holds the third slot in the global nav — FLAGGED, his call

**Evidence (2026-12-04, read out of `dist/store/index.html` and
`src/components/header/useHeaderNavigation.tsx`).**

`NAV_LINKS` is six items in this order:

```
Case Studies · Services · Store · Blog · About · Contact Me
```

`/store` is third of six, ahead of Blog, About and Contact Me, on **every page
of the site** — the one piece of UI a visitor cannot navigate away from.

What it leads to: two $10 template packs. Read the page's own words on who they
are for — *"Designers writing up work they have already done and getting stuck
on how to frame it. People moving into product design who have shipped things
but…"* — and what they contain: *"Five structures for writing up work you have
already done — each one a sequence of prompts that forces the specifics a
hiring manager reads for."*

That is a product sold to **job-seeking designers**, and the global nav gives it
more prominence than About or Contact. For the founder the positioning line
names — "I design and develop SaaS, web apps, mobile apps and internal tools" —
the third thing the site offers is a $10 PDF for someone else's portfolio.

**This is the audience-mismatch finding one level up.** The known version of
that problem is editorial: 49 of 66 URLs are posts and roughly 28 of 48 are
written to designers rather than to buyers. The nav version is structural and
cheaper to change — it is one array in one file, and it is the only instance
where the designer-facing audience occupies permanent site-wide real estate.

**Why this is flagged and not fixed.** Every available action is a decision
about Hiram's business that nothing in this repo settles:

- *Reorder* — move Store after About, or last before Contact. Smallest change,
  one array, fully reversible, and it still demotes a thing he may be actively
  selling.
- *Demote out of the header* — keep the page and the route, link it from the
  footer and from the three blog posts that already point at it. Larger.
- *Leave it* — correct if the template packs are real revenue, or if he wants
  the designer audience addressed. A quiet $10 product can still be the one
  that pays for itself.

This loop cannot tell which. **It has no sales data for the store** — there is
no cart, no checkout and no payment provider (see `docs/FUNCTIONAL_SPEC.md`,
corrected the same day), so every sale is a `/contact` email and arrives in an
inbox this loop does not read. Guessing the revenue in order to justify
reordering the nav would be inventing a fact of exactly the kind the hard-rules
list exists to stop.

**One thing that is not flagged and is already true:** the page itself is sound.
Title and `h1` present, 538 words, `noindex` not set, three internal links out
to related posts, and its "Request this" buttons go to `/contact` with a line
under each explaining what pressing it does. Nothing here is a defect to fix;
the question is only how much of the nav it should own.

**Entry condition for acting:** Hiram says whether the store is a business or a
leftover. One sentence from him closes this.

## 64. The only queries this site reaches page 1 on are questions — head terms sit at 35–89

**Evidence (GSC, `sc-domain:barskydesign.pro`, last 28 days, pulled
2026-12-04 evening).** 428 impressions, 3 clicks — all three on `(unknown)`,
so no named query has ever been clicked in this window. Of 34 named queries
carrying 204 impressions:

| | |
|---|---|
| at avg position ≤ 10 | **3** |
| at avg position > 30 | **24 of 34** |
| containing "ai" | 29 of 34 (176 of 204 impressions) |
| with hiring intent | **0** |

The three at page 1, in full, because their shape is the finding:

| query | avg position | impressions |
|---|---|---|
| has design become more uniform since ai tools and templates took over? | 7.50 | 6 |
| ai first designer | 9.43 | 7 |
| gpt vs claude vs gemini | 10.00 | 1 |

Two of the three are **sentences**. A third nearly-page-1 query is as well:
"which ai solution offers the smoothest workflow from figma to production?" at
10.25. Meanwhile every query shaped like a term someone types to buy something
— "ai product designer" (56.5), "ai interface design" (75.1), "ai interfaces"
(59.3) — sits where nothing is ever seen, let alone clicked.

**The honest reading, and the dishonest one this is written to prevent.**

The dishonest one is "pivot to question content, it works." It does not say
that. Three queries, fourteen impressions between them, zero clicks, one
28-day window. Nothing in that supports a content strategy, and a run that
produces ten question-shaped posts off this paragraph has invented a mandate.

What it does support is narrower and more useful: **a new commercial page
cannot be justified by a keyword on this list.** The site is absent from every
head term, so a `/services/*` page argued for on search demand is arguing from
a position of zero visibility, which is a harder start than a weak ranking.
The remaining honest argument for any new commercial page is the service
itself — that he does the work and no page describes it — which is where
`docs/keyword-map.md`'s "designer who ships code" candidate already sits.

**Why the asymmetry is plausible rather than mysterious, labelled Hypothesis.**
A long question has almost no competition and almost no volume; a two-word head
term has the opposite. Position is relative to who else answered. This needs no
new research to act on, because the action either way is "do not pick pages by
keyword here" — but it must not be promoted to Confirmed on one window.

**Entry condition for revisiting:** 90 days, or any named query recording a
click. Report position before CTR, as item 56 requires.

## 65. 39% of focusable elements never receive the site's focus-ring rule — and the rule is `!important`

**Status: open, root cause NOT determined. Filed rather than fixed, because
every fix I could write for it would be a guess at a cascade I could not
explain.**

`src/index.css:364` carries a deliberate global focus style, written in
response to a site-wide failure where `* { outline: none !important }` had
hidden every focus ring on the site:

```css
:focus-visible {
  outline: 2px solid hsl(var(--ring)) !important;
  outline-offset: 2px !important;
}
```

Measured 2026-12-05 (evening) on the built site, Chrome, 1440px, by focusing
every visible `a[href]` and `button:not([disabled])` on six routes and reading
`getComputedStyle` — counting an element as "site rule" only when all three of
`outline-width: 2px`, `outline-offset: 2px` and `outline-color: rgb(49,79,246)`
held:

| route | site rule | browser default | % default |
|---|---|---|---|
| `/` | 28 | 29 | **51%** |
| `/blog/` | 37 | 33 | 47% |
| `/services/` | 22 | 11 | 33% |
| `/store/` | 18 | 8 | 31% |
| `/contact/` | 25 | 8 | 24% |
| `/about/` | 18 | 6 | 25% |
| **total** | **148** | **95** | **39%** |

### What this is NOT

Four hypotheses tested and each ruled out by measurement, so none of them is
re-derived next time:

1. **Not an unresolved custom property.** `--ring` resolves to
   `231 92% 58%` → `rgb(49, 79, 246)` on a *failing* element and a *working*
   element alike, confirmed by appending a probe `<div>` inside each and
   reading its computed `color`.
2. **Not a competing site rule.** `outline:3px` appears nowhere in
   `dist/assets/*.css`, nor in the critical CSS inlined into `dist/store/index.html`.
   `grep` for `outline.*currentColor` across `src/` returns nothing.
3. **Not `focus-visible:outline-none` on the component.** The skip link and the
   header logo carry no `outline-none` class and still fall back; several
   elements that *do* carry it still get the site rule.
4. **Not a failure to match.** `CSS.getMatchedStylesForNode` over CDP, with
   `focus`/`focus-visible` forced, lists the `:focus-visible` rule as matched,
   origin `regular`, with `!important` on both declarations — and it still
   loses to the user-agent rule (`outline-style: auto`,
   `outline-color: -webkit-focus-ring-color`).

### Why this is a finding and not an emergency

**In Chrome the visible result is fine.** Chrome's default ring is
contrast-adaptive: it renders as the element's own contrasting colour, which is
why the fallback reads white on dark buttons (`rgb(255,255,255)`), near-black
on light ones (`rgb(17,19,23)`) and blue on the blue-text CTA — three values
that look like a bug in a table and look correct on screen. Captured focused at
2x on `/store/` "Request this": the white ring is plainly visible against the
blue→purple gradient. **No element measured was left without a visible ring.**

The concern is the engines this loop cannot test here. Chrome is the only
browser on this machine, and Safari and Firefox do not draw an adaptive ring —
they draw a fixed one, which on a dark button or a dark hero may be the weaker
indicator. **That is a hypothesis, not a measurement, and it is the reason to
resolve this rather than close it.**

### What it would take to close

Determine why an `!important` declaration that CDP reports as matched does not
win.

**Cascade layers were the obvious answer and they are ruled out.** For
important declarations layer order inverts, so a layered `!important` losing to
an unlayered one would have explained this exactly — except `grep -o "@layer[^{;]*"`
over `dist/assets/*.css` returns **nothing**. The built stylesheet has no
layers, and the rule ships unlayered and important, verbatim:

```
:focus-visible{outline:2px solid hsl(var(--ring))!important;outline-offset:2px!important;border-radius:2px}
```

So the remaining candidates are narrower and none is confirmed: a user-agent
declaration that CDP does not flag as important but that Chrome treats as
such for `outline-style: auto`; or a computed-value-time invalidation of the
shorthand on particular elements. Both are guesses.

Re-measure the same six routes with the same script before claiming any
change. The counting script is reproducible: focus each element, require all
three of width/offset/colour to match. Note that the split reproduces under
**real `Tab` presses**, not only programmatic `.focus()` — checked on `/`,
where "Book a Call" takes the site rule and "See My Work" two stops earlier
does not.

**Do not "fix" this by raising specificity until Chrome's number moves.** The
number moving in Chrome proves nothing about Safari, which is the browser the
finding is actually about.


## 66. The case studies are a bigger front door than /services  — [CLOSED, half of it was a false finding]

**Status: CLOSED 2026-12-07 (same run that filed it). The traffic half is real
and stands. The "no ask" half was wrong — my instrument could not see the ask
that is already there. Hiram authorised reusing `WorkWithMe` on the strength of
the wrong half; it was NOT shipped, because the correct facts remove the
reason for it.**

### What was wrong

I counted `href="/contact"` and `href="/services"` in the case-study bodies,
got 2 and 2 — the header and footer present on all 68 pages — and concluded the
studies close with nothing but site chrome.

**They close with an embedded contact form.** `StructuredCaseStudyLayout.tsx:581`
renders `<CaseStudyContactSection />` inside
`<section id="contact-section">`, and that component renders the real
`ContactForm`. Verified in the built pages and in the prerendered bodies for all
five studies: 1 `<form>`, 6 inputs/textareas, `h2` reading **"Get in Touch"**.

A form posts; it does not link. **An href count cannot see a conversion element
that is not a link, and the section's own label is `sr-only`, so a heading scan
would have missed it too.** Both of my instruments were blind to it in the same
way.

The full closing sequence on every case study is: client testimonial (where one
exists) -> `#more-work` related study -> `#contact-section` with the form. That
is a complete ask, and a stronger one than two links, because it needs no click.

### Why `WorkWithMe` was not shipped despite being authorised

It authors `Tell me about the project -> /contact` and `See how I work ->
/services`. Rendered where it would have gone, the first of those is a link to
a page whose form is already on screen, directly above that form. Two competing
asks, the weaker one first. That is worse than the current page, not better.

Consent was given on my report, and my report was wrong on the point that
mattered. Shipping anyway would have been acting on an authorisation that the
correct facts would not have produced.

### What survives, and is still worth something

The **traffic** half, which no instrument error touches:

| landing page (GA4 `landingPagePlusQueryString`, 28d to 2026-12-07) | sessions |
|---|---|
| `/` | 187 (~198 with tracking variants) |
| `/project/herbalink` | 10 |
| `/project/dae-search` | 8 |
| `/project/email-creation-ai` | 4 |
| **case studies combined** | **22** |
| **`/services`** | **6** |

Case studies are a **3.7x bigger entry point than the commercial hub**, and
they already convert with a form rather than a link. So the commercial path
that matters is case study -> form, and it exists. `/services` getting 6 entry
sessions is a *findability* fact about `/services`, not a gap in the studies.

Keep the dimension attached to those numbers: this is **entry** sessions, not
the 2026-12-06 review's "21 sessions" for `/services`, which counted every
view. Both are true.

### Do not reopen this as "case studies need a CTA"

They have one. Any future version of this item has to start from the form at
`#contact-section` and say what is wrong with *it* — and the contact form is
settled and is not to be re-audited.

---

## 66-note. The original filing, kept for the record

**Superseded by the CLOSED block above. Retained because the reasoning that
produced a false finding is more useful than its deletion.**

Filed 2026-12-07 (morning). Not a defect — an unexamined gap, and the first
commercial-surface item that measured traffic actually justifies.

### The measurement

GA4 property `486168940`, 28 days to 2026-12-07, dimension
`landingPagePlusQueryString` (**entry** sessions, not pageviews):

| landing page | sessions |
|---|---|
| `/` | 187 (~198 with `?trk=` and `fbclid` variants) |
| `/project/herbalink` | 10 |
| `/project/dae-search` | 8 |
| `/project/email-creation-ai` | 4 |
| **case studies, combined** | **22** |
| **`/services`** | **6** |

Case studies are a **3.7x bigger entry point than the commercial hub.**

This is not in conflict with the 2026-12-06 review's "`/services` takes 21
sessions in 28 days" — that counted every view of the page, this counts
sessions that *begin* there. Keep the dimension attached to the number; this
log has been burned by `landingPage` vs `pagePath` before.

### What those 22 sessions are offered at the end

Nothing beyond the site chrome. Counted in the prerendered bodies:

| case study | `/contact` links | `/services` links | in-body CTA |
|---|---|---|---|
| herbalink | 2 | 2 | **none** |
| dae-search | 2 | 2 | **none** |
| catchbuddy | 2 | 2 | **none** |
| email-creation-ai | 2 | 2 | **none** |
| business-management | 2 | 2 | **none** |

The 2 and 2 are the header and footer links present on all 68 pages. There is
no `WorkWithMe` equivalent, and no conversion component anywhere under
`src/components/case-study/` or `src/pages/CaseStudy*`.

### Why this is worth a decision

19 blog posts *do* get an end-of-content ask (`WorkWithMe`, on the
`isBuilderPost` track). A case study is stronger evidence than any blog post —
it is a shipped product someone can open — and it gets less.

### Why it was not just done

A CTA on a case study is **new copy on a protected page**. The standing rule is
that case-study content is Hiram's call: report a clash, never write prose into
one unasked. An unattended run choosing the words of the only ask on the
strongest page on the site is precisely the thing that rule exists to prevent.

No prior decision about a case-study CTA exists in `docs/design-log.md`,
`docs/growth-log.md` or this file — the whole `WorkWithMe` history is blog-side.
So this is an open question rather than a settled one, and the absence of a CTA
reads as never-considered rather than deliberate. Worth confirming that is
right before anything is built.

### The decision, stated narrowly

1. May a case study carry an end-of-study ask at all?
2. If yes — `WorkWithMe` reused verbatim (two links, existing copy, zero new
   prose, and it already renders inside a `.prose` container with `not-prose`),
   or something written for case studies?

Option (1) + reuse is the smallest possible change and introduces **no new
copy**, which is why it is listed first. `check-internal-links` already guards
that block against the linker injecting competing links into it, so reuse
inherits a gate that new markup would not have.

**Do not implement either without an answer.** And if the answer is no, record
it here so the next run stops re-measuring this.

## 67. 72% of the search surface lands on pages built not to ask — and that is correct, not a bug

Measured 2026-12-08, GSC 30 days. This item exists mainly to **stop a future
run "fixing" it**, because every automated reading of it says "add a CTA" and
that reading is wrong.

### The measurement

Of 467 impressions, the four largest landing pages are all on the **practice
track**, which deliberately renders no `WorkWithMe` block:

| page | impressions | track | `/contact` or `/services` inside `<main>` |
|---|---|---|---|
| `/blog/designing-ai-native-interfaces` | 267 | practice | no |
| `/blog/prompt-engineering-for-designers` | 37 | practice | no |
| `/blog/chatgpt-vs-claude-vs-gemini-for-ux` | 25 | practice | no |
| `/blog/figma-to-production-with-ai` | 5 | practice | no |
| **subtotal** | **334 = 71.5%** | | |
| `/blog/what-is-an-ai-first-product-designer` | 76 | **buyer** | yes |

Two of the three clicks in the window landed on practice-track pages.

### Why this is not a missing CTA

`WorkWithMe`'s own header states the rule: practice posts are written to people
who design and build for a living, and a hire-me block under them is aimed at
the wrong reader. The question is only whether *these* pages' demand is
practitioner demand. It is. The 16 queries feeding the 267-impression page are
"ai interface design", "ai interfaces", "ai native ui", "ai ui patterns",
"design patterns for ai interfaces", "beautiful ui for ai-native interfaces" —
every one of them asks *how to design the thing*, not *who can build mine*.

The site already has a worked precedent for the opposite case. On 2026-12-04
`what-is-an-ai-first-product-designer` was moved onto the buyer track
specifically because Search Console showed it ranking for **hiring** queries
("ai product designer", "ai first designer"), and the comment in
`BUILDER_SLUGS` records that reasoning in full. The criterion is measured
hiring intent. This cluster has none, so the placement stands.

**Do not move `designing-ai-native-interfaces` to the buyer track, and do not
add a conversion block to the practice track, on the strength of this item.**
If someone later wants to, the thing to produce first is a query on this page
with hiring intent — not a traffic share.

### What it actually says

This is the audience-mismatch finding (49 of 66 URLs are posts, ~28/48 written
to designers) measured on the **search surface** rather than the content
inventory, and it is sharper there: the site is not failing to convert buyers,
it is reaching practitioners almost exclusively. 334 of 467 impressions are
craft demand. Item 62 already establishes that no hiring-intent query reaches
this site at volume; this quantifies what reaches it instead.

The lever is therefore **not** CTA placement and **not** more posts of this
kind. It is whether anything on this site can earn buyer-intent impressions at
all — which is item 64's territory (head terms sit at 35–89) and unresolved.

### The one genuine cannibalisation, stated narrowly

`/services/ai-product-design` has **zero impressions in 30 days** while
`/blog/what-is-an-ai-first-product-designer` holds the entire role cluster, at
**position 9.43 for "ai first designer"**. Checked this run before filing: the
services page's title, H1 and 157-character description each already carry the
topic, so this is not a metadata defect. The post out-ranks it because the post
has links and age and the page has neither.

Options, none taken this run because each needs a decision rather than a fix:
1. Leave it. The post ranks, converts via `WorkWithMe`, and the buyer reaches
   `/services` from it anyway. Cheapest, and possibly correct.
2. Link the post's `WorkWithMe` secondary CTA at `/services/ai-product-design`
   instead of the `/services` hub, on this post only. Small, reversible, and
   sends the measured role-intent reader to the matching page. **This changes a
   settled component's behaviour per-post, so it is Hiram's call.**
3. Build authority for the services page. Real work, no quick version.

Recommendation if asked: option 2, scoped to this one post.


---

## Added / corrected 2026-12-08 (evening)

## 52 — CORRECTED. The post it names is not isolated, and no post on this site is

Item 52 says `designing-ai-native-interfaces` "carries `AI UX` (1) and
`Patterns` (1), both unique to itself" and is therefore "isolated in the
relatedness graph in both directions."

**Both halves are wrong, measured 2026-12-08** by bundling `src/data/blogData.ts`
with esbuild and reading `blogPosts` directly rather than regexing the file:

```
designing-ai-native-interfaces
  AI UX (1 post)  Interface Design (2)  Patterns (1)  AI (25)
```

It carries **four** tags, not two, and one of them is `AI`, **the most common
tag on the site — 25 of 50 posts**. Its `RelatedPosts` neighbourhood is 24
posts, its best overlap is 2 shared tags, and **exactly one** candidate holds
that top score. Its related block is decided, not arbitrary.

And the general claim no longer holds either: **zero posts on this site have
all-unique tags.** Whatever produced the isolated case in item 52 has already
been fixed; the item's framing has outlived it.

**What this closes.** The "cheap version" in item 52 — give the top search
page tags that connect it to the AI cluster — is **not warranted**. It is
already connected, by the site's strongest tag. Do not do it.

**What survives.** The taxonomy *is* fragmented (34 of 59 tags used once) and
consolidating it is still an editorial pass and still Hiram's call. That half
of item 52 stands. Only the worked example was wrong.

## 53 — now has a number. 19 of 50 related blocks are decided by recency alone

Item 53 flagged that `RelatedPosts` breaks ties on shared-tag count by
recency, "a design decision nobody has made", and said changing it restyles
all 50 posts. It had no measure of how much of the site that decision actually
governs. Measured 2026-12-08:

**19 of 50 posts have more than three candidates tied at their top overlap
score**, so the three shown are picked by publication date and nothing else.
Nine of those have an **eight-way tie**:

```
8 tied @ overlap 1 -> design-systems-that-get-used, design-for-the-approval-gates,
                      two-bugs-ai-wrote-that-i-had-to-find, why-enterprise-tools-lose-to-excel,
                      ai-powered-prototype-weekend
8 tied @ overlap 2 -> what-one-person-can-ship-now, designer-who-codes-argument-is-over,
                      what-ai-changed-and-what-it-didnt, designing-trust-into-ai
7 tied @ overlap 2 -> when-trust-is-the-product, if-you-make-people-do-math
5 tied @ overlap 1 -> one-person-or-a-team
```

The mechanism is the `AI` mega-tag: on 25 of 50 posts, an overlap of 1 is just
"both are about AI", which is true of half the corpus.

**Still not done, still his call** — the risk the item names (restyles the
block on all 50 posts) has not changed. What has changed is that the decision
now has a size: it governs **38% of the blog**, and for 18% of it the tie is
eight deep. `one-person-or-a-team` — the post with the deepest measured
engagement on the site, 344.9s — is in the list.

## 68. Blog body images do not open; case-study figures do. Site-wide, so flagged  [RESOLVED 2026-12-10 — the narrow version shipped; see the end of this file]

Found while fixing the case-study hero (design log, 2026-12-08), where the
same inconsistency *within* one page was shipped as a fix.

Across the blog, **no image is zoomable**: checked on
`/blog/designing-ai-native-interfaces`, the cover (1400px source, cropped into
a fixed `h-96` box) and the inline figure (1280px source) both render with no
`role`, no `tabindex` and no click handler. Case-study figures all do the
opposite. There are **58 blog body images across 49 posts**.

**Why this is flagged and not fixed.** Three reasons, and the third is the
real one:

1. The two image sets are doing different jobs. A case-study figure is
   *evidence* — a research board, a flow, an annotated screen — and a reader
   leans in to read it. A blog cover is editorial furniture.
2. It is 49 posts of settled content, which is the class the standing rules
   put behind a decision rather than behind a run.
3. **Some blog figures genuinely are evidence** — the inline figure on the top
   search page is a UI screenshot of inline AI suggestions, 1280px wide,
   painted at roughly a quarter of that on a phone. Those would benefit.
   Telling them apart is an editorial judgement across 58 images, not a
   predicate.

**The narrow version, if it is ever wanted:** zoom only the *inline body*
figures (`figure.my-8`), never the covers. That is a smaller set and it is the
set where the job matches the case studies'. The component is already built
and already accessible — `useImageMaximizer()` plus `role="button"`,
`tabIndex={0}`, `aria-label` — so the work is wiring, not design.

## 69. The search channel and the AI-assistant channel enter through different doors  [its open question is ANSWERED — see the resolution at the end of this file]

Measured 2026-12-08 (see growth log G1 and G4), stated here because it is a
strategy input rather than a log line.

- **Organic search** reaches this site **only** through blog posts. All 38
  named queries in 30 days land on one of seven `/blog/*` URLs. Not one
  reaches `/`, `/services`, `/about` or a case study.
- **ChatGPT** reaches it **only** through `/` and `/about` — 5 and 1 sessions
  over 90 days, no blog post at all.

So the two discovery systems have each picked a different half of the site and
neither crosses over. The AEO work (entity markup, `llms.txt`, the "For AI
assistants" block) lives on exactly the pages ChatGPT uses; the search surface
lives on pages it never touches.

**What follows, and what does not.** It does **not** follow that the blog
should carry entity markup or that `llms.txt` should push posts — both are
guesses about ranking systems nobody here can see. What does follow is a
cheap, testable question for a later run: **do the seven pages that hold the
entire search surface say who runs this site and what he sells?** If a reader
arrives from Google on `/blog/designing-ai-native-interfaces` — 46% of the
footprint — the identity work on `/` is not in front of them. That is a
measurable gap, and item 54's buyer/practice split already decides half of it.

Do not act on this without reading item 54 and item 67 first: 72% of the
search surface lands on pages built not to ask, and that was ruled correct.

---

## Resolution of item 69's open question (2026-12-09) — measured, and acted on

Item 69 left one cheap, testable question for a later run:

> **do the seven pages that hold the entire search surface say who runs this
> site and what he sells?**

Measured today on production, not on the built output.

### The answer is "they say it, and they don't link it"

Fetched `/blog/designing-ai-native-interfaces`,
`/blog/prompt-engineering-for-designers`,
`/blog/chatgpt-vs-claude-vs-gemini-for-ux`, `/blog/figma-to-production-with-ai`
and `/blog/what-is-an-ai-first-product-designer` and counted inside `<main>`,
not across the whole page — the distinction matters, because the whole page
shows two `/about` links on every post and **both of them are header and footer
chrome**.

| | stated in `<main>` | linked from `<main>` |
|---|---|---|
| who runs the site | **yes** — `By Hiram Barsky` byline on all five | **no** — 0 `/about` links |
| what he sells | no | **no** — 0 `/services` links, 0 `/contact`, on the four practice-track posts |

The buyer-track post is the exception, as designed: 1 `/contact` and 2
`/services` links, which is `WorkWithMe`.

And the identity was already *machine*-navigable the whole time. The
route-level `ld+json` graph carries a `Person` node,
`https://barskydesign.pro/#hiram-barsky`, whose `url` is
`https://barskydesign.pro/about`, and `BlogPosting.author` is an `@id`
reference to it. **A crawler could follow the byline to the about page; a
reader could not.**

### What was done, and what was deliberately not done

**Done:** the byline name now links to `/about`
(`src/pages/BlogPost.tsx`, 50 posts). That is the whole change. It makes the
rendered page agree with the structured data it already ships.

**Not done, and not to be done on the strength of this item:** nothing about
"what he sells". Item 69 itself warned that half this question is already
decided by item 54, and item 67 ruled — with the queries to back it — that the
practice-track demand is practitioner demand and a conversion block there is
aimed at the wrong reader. **Linking the byline is attribution, not an ask.**
If a future run reads this resolution as a precedent for putting `/services`
or `/contact` into practice-track bodies, it is misreading it: that was
considered and rejected here, again.

### The one genuinely new thing this measurement produced

Item 69's finding was that the two discovery channels never cross. Re-measured
at 90 days, it holds exactly: ChatGPT reaches this site only through `/` and
`/about` (6 sessions, 5 and 1), organic search only through `/blog/*`.

The byline link is the **first** connection between them — the 50 pages that
are the only ones search reaches now each link to one of the only two pages
ChatGPT reaches. That is a side effect, not the reason it shipped, and it is a
hypothesis about internal-link value, not a result.

**How to tell whether it did anything,** and the earliest honest date to look:
`/about` is at 3 impressions and position 4.0 today. Check impressions and
position at the next monthly review, no sooner than **2026-01-06**, and expect
the answer to be "no detectable change" — 3 impressions cannot move
measurably, and a 50-link internal change on a site with 466 monthly
impressions is below this instrument's resolution. Record it as inconclusive
rather than reaching for a story.

---

## Resolution of item 68 (2026-12-10) — the narrow version, and only that

Hiram asked for it directly: "Wire zoom onto inline blog figures, skip covers."
That is item 68's own narrow version, which the item had left as his call
because it governs 49 posts of settled content.

### What shipped

`src/components/blog/InternalLinkEnhancer.tsx`, one file. The inline body
figures open in the same lightbox the case studies use. **The covers do not,
and cannot.**

The item's three reasons for flagging it are all still true, and the narrow
version is the version that survives them:

1. *"The two image sets are doing different jobs."* Still true — and this
   change acts only on the set whose job matches the case studies'. A cover
   stays editorial furniture.
2. *"49 posts of settled content."* No post body was edited. Not one character
   of `blogData.ts` changed; the attributes are attached at runtime, for the
   reason recorded at the top of the file this shipped in.
3. *"Telling them apart is an editorial judgement across 58 images, not a
   predicate."* **This is the one the implementation dissolves rather than
   answers.** No image is classified. The cover is rendered in `BlogPost.tsx`,
   outside the container this component owns, so scoping a listener to that
   container excludes it structurally. There is no judgement to get wrong and
   no list to maintain.

The item's own example is now served: the inline figure on
`/blog/designing-ai-native-interfaces` — the 46%-of-search-footprint page — is
a 1280px UI screenshot painted at 509px in the column and at a quarter of its
size on a phone. It opens at its full 1280px.

### Verified, not assumed

Cover: no `role`, no `tabindex`, no `aria-label`, and clicking it opens
nothing — 0 dialogs. Body figure: `role="button"`, `tabindex="0"`, an
accessible name, keyboard focusable, `Enter` and click both open the modal,
focus moves to "Close full screen image", `Escape` closes. The lightbox serves
`naturalWidth` 1280 against 509 on screen. No console output. Full table in
`docs/design-log.md`.

### What this does not open

**It is not a precedent for covers**, and it is not a precedent for editing
post bodies. If a future run wants covers zoomable, that is a separate decision
and item 68's first reason argues against it.

---

## 70. The only page that ranks for his own name describes a different practitioner — HIS to fix, four fields

**Status: open. Two of the three edits are on a property this loop cannot
touch, which is why it is filed rather than fixed.** Same shape as item 58
(the Google Business Profile): measured here, stated exactly, his to action.

### The measurement, re-run on purpose

The query set from 2026-12-02 is the standing one. Query 1 of 4 —
**`Hiram Barsky product designer`** — re-run **2026-12-10**, eight days later
and after the `sameAs` work shipped:

| | 2026-12-02 | 2026-12-10 |
|---|---|---|
| `barskydesign.pro` appeared | **no** | **no** |
| what ranked instead | `dribbble.com/barskydesign` | `dribbble.com/barskydesign?page=2`, `dribbble.com/barskydesign/about`, `twine.net/user1299102` |

**A branded search on the site owner's own name still does not return his own
site, and the aggregator's share of that result got larger, not smaller** —
three aggregator URLs where there was one. Recorded as a dated observation and
not as a ranking; see `docs/growth-metrics.md`.

### The new finding, and it is not the ranking

The ranking was already known. What is new is **what the ranking page says.**
`dribbble.com/barskydesign/about`, read live 2026-12-10, verbatim:

| field | what it says |
|---|---|
| Biography | "welcome to my **web and graphic design** services… Whether you need a website that is easy to navigate or a **graphic design that tells your brand's story**" |
| Top Specialties | UI / Visual Design **9+ years** · UX Design / Research **9+ years** · Web Design **9+ years** |
| Work History | "**Senior Lead UX Designer at Deloitte — 2021–Present**" |
| Seeking | Freelance or contract opportunities; Full-time opportunities |
| Location | Clifton, NJ · member since Oct 2018 · 103 followers |

Against the established positioning, which this file is required to preserve:

> "I design and develop SaaS, web apps, mobile apps and internal tools."

**Four contradictions, each on the one page an engine reads first for his
name:**

1. **"web and graphic design services"** — the positioning is product design
   *and development*. Graphic design is not on the site at all, and "website
   that is easy to navigate" is the smallest claim available.
2. **9+ years, three times over** — the site says 15+. The number a searcher
   sees is the smaller one, on the page that ranks.
3. **Deloitte "2021–Present"** — reads as currently employed full-time. For a
   prospective client weighing availability, that is the single most
   consequential field on the page.
4. **Nothing names SaaS, product design, React, TypeScript, front end, mobile
   apps, internal tools or AI.** The five live products are absent. Every
   differentiator the site is built on is missing from the page that
   represents him.

### Why this matters more now than it did last week

The site's `ld+json` gained `sameAs: dribbble.com/barskydesign` on 2026-12-02,
deliberately, on the reasoning recorded in `docs/aeo-log.md` that the SERP for
this positioning belongs to aggregators and that being *inside* the ones that
already rank beats competing with them.

That reasoning still holds. **But `sameAs` is an assertion of identity**, and
the site is now telling every engine that the authoritative other-profile for
this entity is one describing a web-and-graphic designer with 9 years who
currently works at Deloitte. An engine resolving "who is Hiram Barsky" has the
site's answer and the profile's answer, and the profile's is the one that ranks.

**The fix is the profile text, not the claim. Do not remove the `sameAs`** —
that would restore the 2026-12-02 problem (a ranking profile the site neither
links nor claims) without fixing this one.

### What this loop can and cannot do

- **Cannot:** edit the Dribbble profile. It is an external account; standing
  authorization excludes modifying third-party accounts and publishing external
  content. Nothing was changed there, and nothing was signed into.
- **Cannot:** verify `twine.net/user1299102`, now third on the branded query.
  **Not opened this run.** Whether it is his, and what it says, is unknown —
  and it is a profile this site does not claim in `sameAs`. First item for the
  next run on this.
- **Can and did:** measure it, quote it, and write down the edit.

### The edit, if he wants it — four fields, no new claims

Every value below already exists on `barskydesign.pro`; none is invented here.

1. **Biography** → the positioning sentence, verbatim: "I design and develop
   SaaS, web apps, mobile apps and internal tools." Plus the thing no
   aggregator profile can say — five products anyone can open:
   herbalink.live, catchbuddy.fit, stips.bet, firelion.me, ringrival.today.
2. **Top Specialties** → 9+ → **15+**, and swap "Web Design" for **Product
   Design** or **Front-End Development**.
3. **Work History** → close the Deloitte dates if the role has ended, or add
   the current independent practice above it. **Only he knows which**, and
   this loop must not guess at an employment date.
4. **Website** → confirm `barskydesign.pro` is the profile's link field. The
   about page's text does not show one, and whether Dribbble renders it
   elsewhere was not established.

### How to tell whether it did anything, honestly

It cannot be read as a ranking change. `/about` sits at 3 impressions. The
instrument is **what an AI assistant answers to "who is Hiram Barsky"** — a
dated observation, sampled no sooner than 28 days after any edit, recorded in
`docs/aeo-log.md` as an observation and never as a position. If the branded
query still returns no `barskydesign.pro` after it, say that, and do not reach
for a story about the edit.

---

## 70 — RE-CONFIRMED 2026-12-12, and the profile says more than "wrong title"

The branded query was re-run today. The site is still absent from page one for
**"Hiram Barsky product designer"**, and the Dribbble profile still owns the
name. What this read adds to the original filing is the *content* of what ranks:

- "Web Design 9+ years"
- Senior Lead UX Designer, Deloitte, 2021–Present
- Senior UX Designer, TCS, 2020–2021
- Senior UX/UI Designer, KPMG, 2014–2020
- Showcased work: "Design Concept for Beer Purchase Website", "Luxury Car Sales
  Design Concept"

So the single page an answer engine finds for his name presents **a UX designer
in agency employment with two visual concept pieces** — not an independent
product designer who ships working software, which is the positioning the whole
site is built on, and which the five live products in `docs/growth-log.md` G1
actually evidence.

**Unchanged: his to fix, four fields.** This loop does not edit his profiles.
What the site could do, it did — `/about` now declares its `mainEntity` (G5).
That is a correctness fix and explicitly **not** a ranking fix.

---

## 71. `capture-prerendered-bodies` output depends on scroll state — NOT a defect, but a trap

**Status: open as a caution, no change made.**

Running `npm run capture-bodies` on 2026-12-12 against a build whose only source
changes were CSS (inside a `forced-colors` media query) and a head-level
JSON-LD property produced **one** modified file:
`prerendered-bodies/index.html`, one line, and the difference was the
**"Scroll to top" button**.

Old capture: `<div class="fixed bottom-6 right-6 z-50 …"></div>` — empty.
New capture: the same div containing the scroll-to-top `<button>`.

The capture harness scrolls the page, the button mounts on scroll, and the
capture then records a button that **does not exist in the real initial paint**.
Committing it would put a scroll-to-top control into the pre-hydration markup of
the homepage, visible to a no-JS visitor and to a crawler, at the top of a page
nobody has scrolled.

**It was reverted this run.** The source edits did not touch body markup, so the
committed capture was already correct.

### Why this is filed rather than fixed

Two rules in this repo point in opposite directions and both are right:

- `feedback_commit_the_prerendered_bodies` — Netlify never runs `capture-bodies`,
  so a genuine markup change that is not committed ships new JS over old markup.
- This entry — a capture diff is **not** proof of a markup change; it can be the
  harness's own scroll state.

**The rule that reconciles them: read the diff before committing a capture.** If
the only change is scroll-dependent chrome and no source file touched body
markup, revert it. If body markup genuinely changed, commit it.

Fixing the harness (capture before scrolling, or unmount scroll chrome before
serialising) is the real resolution and was deliberately not attempted here —
it touches the prerender path that feeds all 68 routes, and this run had no way
to verify 68 captures against a change to how they are taken.

## 72. The content layer could not link to anything that sells — measured, and half-fixed

**Status: the structural half is fixed (2026-12-13). The case-study half is
open and is deliberately NOT being fixed in the same run.**

Measured on the built site, links counted **inside `<main>` only** — header and
footer chrome link to `/services` from every page on the site and inflate any
count taken over the whole document, which is the error already recorded twice
in `docs/research-log.md`:

| source | links into `/services/*` in `<main>` |
|---|---|
| 50 blog posts | **19**, every one of them to the `/services` hub |
| the 7 service detail pages themselves | — |
| 5 case studies | **0** |
| `/about` | **0** |
| `/store` | **0** |
| `/blog` index | **0** |
| homepage | 1 (the hub) |

**All seven service detail pages had zero inbound links from anywhere in the
site's content.** `/services/prototype-to-ship`, `/services/web-development`,
`/services/ai-product-design`, `/services/design-systems`,
`/services/ux-ui-design`, `/services/mobile-app-design`,
`/services/ux-strategy-research` were reachable only through the header nav and
the `/services` hub.

For comparison, the case studies — which item 66 established are the bigger
front door — draw 12 inbound links from blog bodies between them, and 27 of 50
posts link to neither a service page nor a case study.

### Why it was structural, not an oversight

`InternalLinkEnhancer.tsx` is the only thing that puts links into post bodies,
and its `LinkRule` type had exactly one destination field: `targetSlug`, which
resolves to `/blog/<slug>`. **A rule could not point anywhere but at another
blog post.** The file's own 2026-11-17 note records fixing precisely this
audience problem one layer up — "every rule pointed at a post written for
designers" — by re-pointing rules at buyer-facing *posts*, which was as far as
the type allowed. The link graph still argued this is a site that publishes
about design rather than one you hire.

### What shipped

`serviceSlug` as an alternative destination, plus two rules using phrases the
target pages already use about themselves (`Figma file` →
`/services/prototype-to-ship`, whose first problem bullet is "The last agency
delivered a beautiful Figma file"; `front end` → `/services/web-development`,
whose standfirst opens "React front ends"). Nothing was displaced: the cap is
3 links per post and 24 of 50 posts were receiving zero.

**Measured after the rebuild, from the captured bodies — before vs after:**

| | before | after |
|---|---|---|
| posts linking to a `/services/*` detail page | **0 of 50** | **8 of 50** |
| total inbound links to detail pages from blog bodies | **0** | **9** |
| `/services/prototype-to-ship` | 0 | **4** |
| `/services/web-development` | 0 | **5** |

**Five of the seven detail pages still have zero inbound links**
(`ai-product-design`, `design-systems`, `ux-ui-design`, `mobile-app-design`,
`ux-strategy-research`). This is a partial fix and should not be read as a
solved problem. The two that moved are the two whose own language appears in
post bodies often enough to carry a narrow phrase; adding rules for the other
five means finding phrases that are equally specific, and inventing a loose one
to hit a number is exactly what the 2026-11-17 note forbids.

`check-prose-integrity` confirms **50 post bodies still match their source
text**, and each of the 8 changed captures was diffed tag-stripped: **the
visible text is byte-identical**. The linker wrapped; it did not rewrite.

**A trap found while writing it, worth stating so it is not rediscovered:** the
seven `/services/*` routes render from **two** data sources.
`servicesDetail.services` holds four and `serviceContent.SERVICE_PAGES` holds
three, keyed by full path. A title lookup against either alone silently returns
`''` for the other three — a tooltip-less link, not a build error. `serviceTitle()`
asks both.

### The open half

**The five case studies still link to no service page.** That is the bigger
gap by item 66's own evidence, and it is left open on purpose: adding a block
to a case study is a change to case-study presentation, and this run had
already shipped two changes. The entry condition for taking it is nothing more
than a run with room — the measurement above is the evidence, and it does not
expire. It must be **additive**: `feedback_never_remove_casestudy_content` and
the settled-prose rule both apply.

### What this is NOT

It is not a ranking claim. Internal links are a discovery and weighting signal,
not a position; this site draws ~2 organic clicks a month and nothing here will
be visible in that. The honest instrument is whether the service pages start
appearing in Search Console's page report at all, which requires a GSC read
this loop currently cannot take (see `docs/growth-metrics.md`).

---

## 73. The open half of item 72, closed on the two studies the data already covers — and the three it does not

**Measured 2026-12-14 on the build that ships**, across all five live case
studies (`/project/{business-management,catchbuddy,dae-search,email-creation-ai,herbalink}`):

| | before | after |
|---|---|---|
| live case studies linking to any `/services` page | **0 of 5** | **2 of 5** |
| total links from case-study bodies to service detail pages | **0** | **5** |

Item 72 left this open deliberately: "The five case studies still link to no
service page. That is the bigger gap by item 66's own evidence." The entry
condition it set was "nothing more than a run with room." This was that run.

### Why it adds no mapping

Every `/services/*` detail page already carries a `proof: string[]` of
case-study slugs — the site has asserted since the pages were ported which
studies prove which service. The direction was one-way: services pointed at
case studies, case studies pointed back at nothing. `servicesProvenBy()` in
`src/data/servicesDetail.ts` is a one-line inversion of that array, so **every
pair the new block renders is a pair this site already publishes on the
service page itself.** Nothing was invented to fill a slot, and a study in no
`proof` array renders no block — the same fallthrough rule
`ServiceLongform.tsx` uses in the forward direction.

That is also why it is 2 of 5 and not 5 of 5:

| case study | services claiming it as proof | block |
|---|---|---|
| `herbalink` | ai-product-design, ux-strategy-research, prototype-to-ship | **3 links** |
| `dae-search` | design-systems, ux-strategy-research | **2 links** |
| `catchbuddy` | — | none |
| `email-creation-ai` | — | none |
| `business-management` | — | none |

### The remaining three — a decision, not a defect

**2026-12-23: DECIDED by Hiram.** CatchBuddy links to mobile app design, and
business-management links to product design, mobile app design and web
development. Those service pages already show each study as related work, and the
block says "related work", not "proof". No `proof` array changed. ManuscriptRx
stays unlinked because it is a concept.

Those three studies are in nobody's `proof` array. Making a block appear on
them means **adding them to a service's `proof`**, which is a claim on the
*service page* ("this project is evidence I do this work"), not a layout
change — and it would add a proof card to that service page too. One of the
three has an obvious-looking candidate and it is still left alone:

- **CatchBuddy → `ai-product-design`.** That service's own `points` list
  "Trust & safety patterns"; the study is titled "Trust Is the Product, Not a
  Settings Page" and tagged `AI-Assisted Product`, `Trust & Safety`. The match
  is in both sides' existing words.
- **ManuscriptRx (`email-creation-ai`)** is tagged `Concept Project`. A
  concept is weaker proof than a shipped product and the service pages have
  not claimed it; that is a positioning call.
- **`business-management`** is the retired-but-published study. Nothing on a
  service page claims it.

**Not taken unattended.** Which work Hiram sells a project as is his
positioning, and the standing rule here is to flag rather than invent. The
evidence above is the whole input needed to decide; it does not expire.

### Shipped as additive only

`CaseStudyServiceLinks` renders between the closing testimonial and "More
work". It removes nothing (`feedback_never_remove_casestudy_content`) and
rewrites nothing — `check-case-study-prose` still matches **116 sentences
across 5 case studies** after the change.

Measured on the final build at 375 and 1440: tap targets **50px** (over the
44px rule), no horizontal overflow, one `#case-study-services` id per page,
`<h2>` in the section outline, and `contrast-walk` reports no text box failing
AA on either case study. Links render full-width stacked at 375 (277px each)
and content-width inline at 1440 — the first pass shipped a ragged 198/240/193
stack inside a 327px card, which is why the width rule is there.

---

## 74. Six of the eight posts carrying a commercial link are on the practice track — recorded, NOT changed

**Measured 2026-12-14** against `BUILDER_SLUGS` (19 buyer-facing posts) and the
built post pages:

| post | track | service link |
|---|---|---|
| `one-person-or-a-team` | **buyer** | prototype-to-ship, web-development |
| `demo-works-shipping-is-different` | **buyer** | web-development |
| `ai-enhanced-ux-designer-future` | practice | web-development |
| `ai-powered-prototype-weekend` | practice | web-development |
| `chatgpt-vs-claude-vs-gemini-for-ux` | practice | prototype-to-ship |
| `designing-ai-native-interfaces` | practice | prototype-to-ship |
| `figma-to-production-with-ai` | practice | prototype-to-ship |
| `portfolio-proof-not-pictures` | practice | web-development |

**6 of 8.** The cause is structural: `BlogPost.tsx:203` gates `WorkWithMe` on
`isBuilderPost`, but `InternalLinkEnhancer` at line 195 is ungated — it was
built for post→post navigation, where audience does not matter, and item 72
added commercial destinations to it without an audience test. So the site
enforces its own audience line on a hire-me *block* and not on a hire-me
*link*.

### Why nothing was changed

Item 67 ruled on a *CTA block*, not an inline contextual link, so this is an
inconsistency rather than a ruled violation. More to the point, those links
shipped on **2026-12-13 and went live 2026-12-14** — one day ago. Changing
them now is exactly what section 29 forbids: modifying an experimental element
before any evidence has accumulated. The reading here (~2 organic clicks a
month) could not distinguish the two states for months in any case.

**The decision when it is taken** is one of three, and the measurement above
is the input to all three: gate `serviceSlug` rules on `isBuilderPost`; leave
them, on the argument that an inline link is navigation and not an ask; or
re-point the practice-track phrases at posts instead. Do not take it on the
same evidence twice — take it when there is a reason, or when Hiram says.

---

## Added 2026-12-20 (evening)

## 37. No service page links to any other service page

**2026-12-22: the footer now links to all seven from every page, so reach is
solved. Only the pairing question below is open, and it is Hiram's.**

**2026-12-23: CLOSED. Hiram approved the pairings.** Each service page now names
two others inside its existing fit section ("Who this suits" or "Not for"), so no
page gained a section. The map is `src/data/serviceLinks.ts`, gated by
`check-service-link-map.mjs`.

**Evidence (2026-12-20):** every `href` in `serviceContent.ts` points at a
`/project/` or a `/blog/` URL. Across the seven commercial pages there are
**zero** links from one service to another. A reader on
`/services/mobile-app-design` who turns out to need the React build has to go
back to the hub to find `/services/web-development`.

This is the other half of the internal-link finding in `growth-log.md`. The
`WorkWithMe` change this run fixes the *inbound* side for three of the seven
leaves. Sibling cross-linking would lift all seven and would cost no new
prose — the pages' own one-line `standfirst` values already describe each one.

**Not done unattended, and this is a hold with a reason.** It means a new
section rendered on seven commercial pages plus a seven-way adjacency map.
Two judgement calls sit inside it that are Hiram's, not a scheduled run's:

1. **Which siblings pair.** The same question as the case-study adjacency in
   item 22 — by discipline, by buyer, or by what usually follows what in a
   real engagement. Three different maps, three different reader journeys.
2. **Whether a seventh section belongs on these pages at all.** They already
   end with "Related work", "Related reading" and "Start with a call". A
   fourth list before the CTA risks pushing the one link that matters further
   down, and these pages are long on a phone.

**The cheap alternative, if the answer to 2 is no:** two or three sibling
links inline in the existing "Who this suits" section, which is where a reader
is already deciding whether they are on the right page. Costs no new section.

Measured counts, for whoever picks this up:
`mobile-app-design` 1, `ux-ui-design` 1, `ai-product-design` 2,
`design-systems` 2, `ux-strategy-research` 3, `prototype-to-ship` 6,
`web-development` 6.

## 38. `/project/email-creation-ai` is on no service page

**Evidence (2026-12-20):** counted across `serviceContent.ts` — herbalink,
dae-search and business-management appear three times each; catchbuddy
appeared zero times until this run added it to the mobile page;
email-creation-ai appears **zero** times still.

Left at zero deliberately. It is enterprise pharma approval-workflow work, and
none of the seven service pages has an obvious slot for it — the nearest is
`ux-strategy-research`, which is a stretch rather than a match. Forcing it
onto a page to even out a count is the kind of change this loop is told not to
make. **Recorded so the next run does not re-find it and treat it as an
oversight.** If a workflow/internal-tools service page is ever written, this is
its proof.
