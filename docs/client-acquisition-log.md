# Client-acquisition rotation log

Playbook: `docs/client-acquisition-loop.md`. One lever per run, every 4 days.
Append `- [x] <lever> — <date> — <what changed>` plus notes. Record where the
case-study rotation (lever 1) stands so the next run knows which study is next.

## SETTLED — the contact form is fine (2026-09-06, from Hiram)

**Hiram, in his own words: "THE CONTACT FORM IS FINE."** Do not audit it, do not
re-verify it, do not offer it as a theory for why the phone is quiet. Lever 3 is
closed in the playbook and skipped in the rotation.

It was checked twice and passed twice: the Netlify form `contact` is registered
and storing submissions (5 stored, most recent 2026-09-04), the homepage form is
a single wrapper around the one real component, and "Book a call" resolves to a
live Calendly. That is the end of it.

Re-open only if Hiram says enquiries stopped arriving, or if a run finds a second
form implementation. Anything else about getting clients belongs upstream, at
entry-point coverage and off-site acquisition.

## Cycle 1 — started 2026-09-06

- [x] **Lever 1 — one case study, buyer-lens pass** — 2026-09-06 — Pulled three
  facts to the top of `investor-loan-app`. Rotation now sits at **dae-search**
  (next run's study).

  **What the pass found.** Read against the four questions a founder skimming
  for 40 seconds asks, this study answers three of them well: the problem is
  concrete ("a bank was running its loan operations in Excel… no audit trail,
  no validation"), the decisions are stated *with* what was rejected (the "What
  I Got Wrong First" block admits the first version replicated Excel's
  structure and had to be thrown out), and the outcome is honest rather than
  padded. Per the playbook, a study that already reads well does not get
  restructured.

  The one real gap: the outcome is the **last line of the page**. "Where It
  Landed" is a single sentence — "They adopted it. Three teams tried before me
  and none of them got there." — sitting below six blocks and eleven images.
  For an Excel-replacement project that sentence is the whole proof, and a
  skimmer never reaches it.

  **The change.** Three `stats` on the opening block, so those facts land in
  the first screenful. Every one traces to a sentence already on the page — no
  new claim, no number that did not exist:
  - `3` / "Teams tried to replace the spreadsheet before this one"
  - `8 figures` / "The deal values it was tracking, with no validation behind them"
  - `Adopted` / "Where this attempt landed, and the three before it didn't"

  No new component: `stats` is already declared on `SimpleCaseStudyBlock` and
  fully rendered at `SimpleCaseStudyPage.tsx:375` as a bordered `<dl>` band.
  **It was used by zero case studies.** A styled, working slot for exactly the
  "give the skimmer three facts" job had been sitting unused across all twelve.
  The other eleven studies are candidates for the same treatment on their own
  lever-1 runs.

  **Correction — a wrong turn worth recording, because it will catch the next run too.**
  This pass first added the equivalent band to `investor-loan-app` in
  `src/data/structuredCaseStudies.ts`, typechecked it, built it, and it had
  **no effect on the page**. Verified reachability afterwards:

  - All twelve case-study routes are explicit in `App.tsx` (lines 157–174) and
    every one of them renders `SimpleCaseStudyPage` with **inline props**.
  - `structuredCaseStudies.ts` → `SimplifiedProjectDetail` →
    `StructuredCaseStudyLayout` is reachable only through the generic
    `/project/:projectId` at `App.tsx:175`, which the explicit routes above it
    shadow. App.tsx says so in a comment on line 157: "these override the
    generic ProjectDetail routing".
  - So the body content in `structuredCaseStudies.ts` renders on no live case
    study. The file is **not dead** — `UnifiedSEO.tsx` still reads it for
    per-page schema, and so do the export helpers — but editing prose there
    changes SEO metadata, not the page.

  This also **retracts a conclusion** drawn earlier in this same run. A length
  and section-coverage audit of `structuredCaseStudies.ts` appeared to show the
  client/enterprise studies running at half the depth of the self-built product
  studies — a real-sounding finding about the work a buyer most wants to see.
  It was measured on the file that does not render. It may still be true of the
  live pages; it has not been measured there. **Lever 5 should measure the
  `src/pages/Structured*CaseStudy.tsx` files instead.**

  **Also verified, not a defect.** `caseStudyIndex.ts` (9 entries, pager order)
  and `structuredCaseStudies.ts` (10 entries) only partly overlap. Both
  omissions are deliberate: bz-essentials, recast and stips have their own page
  components, and the index's header comment holds crypto and ManuscriptRx out
  of the pager because neither shipped. Recorded so a future run does not
  "fix" it.

  Gates: `npx tsc --noEmit` clean, `npm run build` clean, `capture-bodies`
  44/44. Confirmed present in the built HTML at
  `dist/project/investor-loan-app/index.html`, not just in source. Committed,
  not pushed.

  **Note for whoever runs the build next:** `npm run build` failed once
  mid-run with a rimraf `ENOTEMPTY` while emptying `dist/` — the iCloud sync
  hazard this directory has. It left a stale `dist` that silently looked like a
  successful build. Re-running cleared it. Check the timestamp on the file you
  are verifying, not just the build's exit line.

### Verified out of band — 2026-09-06

**Hiram confirms contact-form submissions are arriving.** The conversion path
is working end to end from his side, not just from a deploy that looked right.
Lever 3 should re-verify it rather than re-diagnose it, and should not treat a
dead form as the standing answer to "why no calls" any more — the path is open,
so the question moves upstream to whether anyone is reaching a page with a CTA
on it in the first place. That is levers 4 and 6.

The homepage form was a second copy that stayed broken after /contact was
fixed; it is now a thin wrapper around the real one. If a future run finds two
form implementations again, that is the regression.

- [x] **Lever 2 — proof audit** — 2026-09-06 — Audited **dae-search** and found
  the study's evidence does not show what its captions say it shows. Rewrote
  every caption and alt on the study's four images to describe the artefact
  actually in the frame, and named the real domain once.

  **Method.** Opened each image and compared it against the caption sitting
  under it, rather than auditing the prose against itself. Three of the four
  captions failed.

  **What the images actually show.**
  - `what-i-built.webp` was captioned *"Lineage on the result itself: where a
    table came from, when it last refreshed, what depends on it."* It is a
    **process-flow diagram** — "DAE Search Process Flow", nine numbered boxes
    from Login to View Related Content. No result row, no lineage, no
    freshness. This is the study's central claim, and the only picture offered
    as proof of it showed something else entirely. The same false caption was
    also on the blog post, and the homepage card called the same diagram
    "the result view an analyst actually works from".
  - `the-problem.webp` was captioned *"Forty results and no way to tell which
    table is current."* It is an **empty search state** — "Begin your search by
    typing in a keyword" — with one filter chip and "15 Data Assets found".
    There are no forty results in it.
  - `decisions-1.webp` was captioned as the pass *"when I was still designing
    consumer search with an enterprise skin on it."* The sketches show
    multi-term advanced search, entity selection, meta tags and Export All —
    the dense enterprise direction, not the consumer one.
  - `decisions-2.png` was the one that held up: a genuinely dense result table.
    Caption now names what is in the row (asset name, therapeutic area,
    geography, data availability) and points at the query — `Diabtes`, typed
    with a typo — which is direct evidence for the study's own claim that this
    audience types fragments.

  **The domain mismatch, which is the bigger finding.** The prose is a finance
  story: an analyst searching "revenue", a table called `arr_monthly`, a VP on
  Thursday. Every screenshot is a **life-sciences catalogue** — Therapeutic
  Area, Oncology, Pembrolizumab, Non-Small Cell Lung Cancer, diabetes
  registries, claims and trial sets. A buyer who looks at the pictures while
  reading the words sees two different projects. Added one sentence naming the
  actual domain and keeping the finance example as the illustration it is. Did
  not rewrite the narrative into life-sciences terms — that would have meant
  inventing an analyst workflow I have no source for.

  **Changed:** `src/pages/StructuredDaeSearchCaseStudy.tsx` (4 captions, 4 alts,
  1 new sentence), `src/data/blogData.ts` (the same three figures on
  `finding-the-data-is-half-the-job`), `src/components/home/VideoCaseStudiesSection.tsx`
  (the homepage card's alt). Nothing deleted — no image, section or paragraph
  removed. The old alt text on two of these images was unrelated boilerplate
  ("Learning from design iterations that didn't meet enterprise needs" on the
  empty-state screenshot), so this is an accessibility fix as much as a proof
  one.

  **Flagged for Hiram — three claims I could not trace, none of them touched:**
  1. **"40 results down to about 4."** The study's only quantified outcome. It
     predates every rewrite in git — it is his own original text, not something
     a loop generated — but nothing states how it was measured. The counts
     visible on screen are 15 and 127 assets. Confirm it or let it be softened.
  2. **Freshness and lineage on the row.** Section 3 says the row carries where
     a table came from, when it last refreshed and what depends on it. The
     shipped table in `decisions-2.png` carries geography and data
     availability. Either a later screen exists and is not on the page, or the
     claim overshoots what shipped. A screenshot of that row would be the
     single most valuable asset this study could gain.
  3. **What happened to it.** Neither the study nor the blog post says whether
     DAE Search shipped, was adopted, or was measured. The word "shipped"
     appears once and refers to the style guide. Compare `investor-loan-app`,
     which now ends on "Adopted." An enterprise study with no outcome reads to
     a founder as a concept exercise.

  **Also noticed, not fixed (out of lever scope).** `structuredCaseStudies.ts`
  still points six dae-search image URLs at `ctqttomppgkjbjkckise.supabase.co`,
  the dead host. Harmless today — dae-search has a `PROJECT_SEO_MAP` override
  that supplies the OG image, and that file's body does not render — but any
  study without such an override would serve a dead social image. Worth a
  sweep on a technical run, not this one. Two live code paths still call that
  host: `src/hooks/useOpenAiCaptions.ts` and `src/pages/SeoCheckRunner.tsx`.
  Neither is on the conversion path.

  Gates: `npx tsc --noEmit` clean, `npm run build` clean, `capture-bodies`
  44/44, rebuilt after. Verified in the built HTML and in a browser against
  the served `dist`, not just in source. Committed, not pushed.

  Rotation for lever 1 still sits at **dae-search** — this run audited its
  proof, it did not do the buyer-lens pass. Next lever: **3, conversion path**
  (re-verify, do not re-diagnose — see the out-of-band note above).

- [x] **Lever 3 — conversion path** — 2026-09-06 — Walked the buyer's route to
  contact end to end and proved every hop against live evidence. **No defect
  found, so no code changed.** The path is open; the shortage is upstream.

  **Hop by hop, with what proves it rather than what looks right.**

  1. **CTAs exist where a buyer lands.** Homepage carries two "Book a call"
     buttons; `/project/dae-search`, a deep page someone arrives on from
     search, carries a booking CTA in its end-of-study block plus two
     `/contact` links. Read out of the live HTML, not the source.
  2. **The booking CTA points somewhere real.** Both go to
     `https://calendly.com/barskyuxdesignservices/30min` — 200, titled
     "30 Minute Intro Meeting - Hiram Barsky". This hop had never been checked
     in this log before; a dead Calendly would have killed the shorter of the
     two routes silently.
  3. **The pages respond.** `/`, `/contact` and `/project/dae-search` all 200.
  4. **Netlify has actually registered the form.** The deployed HTML contains
     **zero** `data-netlify` attributes and **two** `form-name` inputs — that
     rewrite is Netlify's own deploy-time form processing, so registration is
     confirmed from the served bytes rather than from the source markup. Site
     metadata agrees: `extraFeatures.forms: "enabled"`.
  5. **Submissions arrive.** The Netlify form `contact`
     (`6a88c13833352e00088b01c0`, created 2026-08-21) reports
     **`submission_count: 5`, `last_submission_at: 2026-09-04T11:58:32Z`**,
     honeypot on, and its five stored fields — name, email, subject, message,
     bot-field — match exactly what the client posts. Real stored submissions
     with a recent timestamp is stronger evidence than a test of my own would
     have been.
  6. **The notification cannot lose a message.** `notify-contact.js` is called
     *after* the Netlify POST has already stored the submission, so a failed
     email is a missing notification, never a lost enquiry. The form's own
     error path hands over `hbarsky01@gmail.com` and deliberately does not
     reset the fields.
  7. **No regression on the duplicate-form fault.** `src/components/home/ContactForm.tsx`
     is still a 38-line wrapper around the real component. One implementation,
     as required.

  **What I could not do, stated plainly.** I intended to POST a clearly-labelled
  test submission to the live form. The auto-mode classifier blocked the
  external write and I did not work around it. It would have been redundant
  anyway — and it would have failed regardless, because `notify-contact`
  gates on `Origin`/`Referer` being `barskydesign.pro`, so any future live
  test has to be driven from a browser on the real origin, not from curl.

  **The number that matters, and it is not a defect.** Five submissions in the
  roughly fifteen days since the form was rebuilt, the last on 2026-09-04. The
  conversion path is working and is no longer a candidate answer to "why no
  calls". The bottleneck has moved upstream: whether enough of the right people
  reach a page carrying one of these CTAs at all. That is **lever 4**
  (entry-point coverage) and **lever 6** (off-site acquisition), and both are
  now the highest-value remaining work in this cycle.

  Nothing to gate — no source changed. Log-only commit.

  Next lever: **4, entry-point coverage.** Lever 1's rotation still sits at
  **dae-search**.

- [x] **Lever 4 — entry-point coverage** — 2026-09-06 — **Blog posts had no way
  to hire him.** Added the existing closing CTA to all 23 of them.

  **The audit.** Took the two page types search and AI answers actually drop
  people on — a case study and a blog post — and read each standing alone, with
  no prior context, against the three questions: who is this, what does he do,
  how do I hire him.

  - `/project/dae-search` **passes.** Header names him and says "Designer and
    Developer"; the study states the role; and it closes with the
    `WorkCallToAction` block — "Want something like this built?" plus Book a
    call and See more work. A cold visitor can act.
  - `/blog/finding-the-data-is-half-the-job` **failed on the third question,
    completely.** After the last paragraph the page offered: related posts, and
    a comment box whose own text reads *"Comments aren't switched on yet."*
    Then the footer. **No CTA anywhere on the page** — no Book a call, no
    invitation, nothing. The single highest-intent moment on the site, the
    instant someone finishes reading his thinking, was being handed a disabled
    form. That is worse than an empty space: it is an interactive dead end.

  This is the gap lever 4 exists to find. Blog posts are the likeliest landing
  page for both search and AI citations, they carry the strongest evidence of
  how he thinks, and they were the one page type with no way to convert.

  **The change.** `WorkCallToAction` already existed and was already used by the
  homepage and every case study — it was extracted for exactly this reason.
  Rendered it on `BlogPost.tsx` immediately after the article body and **before**
  related posts and comments, so it sits at the moment of intent rather than
  below two other blocks. Gave it optional `heading`/`blurb` props, defaulting to
  the existing case-study wording, because a blog reader has just finished an
  argument rather than seen a project — "want something like this built" would
  be asking about a thing they never saw. Blog wording:

  > **Is this the kind of problem you're sitting on?**
  > I design and develop SaaS, web apps, mobile apps and internal tools — the
  > thinking above is how I work. Tell me what you're building, or grab a time
  > and we'll talk it through.

  That repeats the settled positioning verbatim, which is the point: for a
  reader who landed here from a search about enterprise search UX, this may be
  the only sentence on the page that says what he actually sells.

  No new component, no new dependency, one reused block and two optional props.
  Wrapped in `not-prose` — the surrounding wrapper is `prose`, which would
  otherwise restyle the heading.

  **What proves it.** `npx tsc --noEmit` clean, `npm run build` clean,
  `capture-bodies` 44/44, rebuilt after. **23/23** built blog pages contain the
  CTA. Character offsets in the built HTML confirm the order: CTA (79540) →
  Book a call (80918) → related posts (82987) → comments (86129). Rendered in a
  browser against the served `dist`: the card measures 606×378, both buttons
  resolve correctly (`Book a call` → the live Calendly, `See more work` →
  `/#case-studies`), and computed styles match the case-study block exactly
  (bg `rgb(246,243,239)`, 1px border, 16px radius, 64px padding, 30px centred
  semibold heading). Blurb contrast measured at **8.65:1** on the card
  background — well past AA, not eyeballed.

  **Note:** could not take a scrolled screenshot — the browser pane was hidden,
  and a hidden pane does not render, so scroll actions time out. Verified
  through computed geometry and styles instead, which is stronger for this
  particular change than a picture would have been.

  **Flagged for Hiram.** The comment box on every blog post announces
  *"Comments aren't switched on yet."* Either switch them on or take the block
  out — an inert form with a Post button is a broken promise on the page where
  people decide whether he is worth contacting. Not touched here: it is a
  product decision, not a proof one.

  Next lever: **5, positioning vs evidence** — and per lever 1's note, measure
  it on `src/pages/Structured*CaseStudy.tsx`, not on `structuredCaseStudies.ts`.
  Lever 1's rotation still sits at **dae-search**. Lever 3 stays closed.

- [x] **Lever 5 — positioning vs evidence** — 2026-09-06 — **The offer was upside
  down.** `/services` led with an AI-consulting pitch the case studies do not
  support, and ranked the thing twelve studies prove third, as a supporting act.
  Rewrote the three "What I do" cards against the evidence.

  **Measured on the live pages**, per lever 1's correction — the twelve
  `src/pages/Structured*CaseStudy.tsx` files, not `structuredCaseStudies.ts`.

  **What the copy claimed.**
  1. *AI-First Product Design* — "AI Workflow & Interaction Design", "Prompt UX
     & Conversational Interfaces", "Human-AI Collaboration Patterns".
  2. *Gen AI Integration* — "ChatGPT / Claude API Integration".
  3. *Core Product Design* — described as "the craft that makes AI products
     actually usable", i.e. in service of the first two.

  **What the evidence carries.** Seven studies tagged **Solo Build**. Five
  products live and reachable (firelion.me, catchbuddy.fit, herbalink.live,
  stips.bet, ringrival.today). Four enterprise tools that replace a spreadsheet
  or a catalogue (Investor Loan, DAE Search, BZ Essentials, QuickFlow).
  **Not one study shows a conversational interface or prompt UX.** The only
  study tagged "Gen AI" is ManuscriptRx, which `caseStudyIndex.ts` holds out of
  the pager because **it never shipped**. Six studies carry "AI-Assisted
  Product", which means AI helped him *build* it — a claim about his delivery
  speed, not about an AI product.

  So the least-evidenced offer was the headline, and the best-evidenced one was
  ranked third. The playbook says the evidence wins.

  **The three cards now:**
  - **Design and build, same person** — end to end through the shipped front
    end, database and auth included, five products live, decisions tested in
    working software. Every line traces to a study.
  - **Internal tools people use all day** — workflow design, replacing
    spreadsheets as the system of record, search and catalogues, permissions
    and approval gates. Traces to Investor Loan, DAE, BZ Essentials, QuickFlow.
  - **AI where it earns its place** — narrowed to what actually shipped:
    semantic search over metadata (DAE), scheduled generation pipelines with
    validated output (Stips), AI-assisted delivery, and a stated line on where
    a model does not belong. The AI claim is kept, because it is real; what went
    is the part that was not.

  Positioning itself untouched, as required: "I design and develop SaaS, web
  apps, mobile apps and internal tools."

  **Also fixed, same root cause.** `SERVICES_HERO` still read "AI-First Product
  Design / Hiram Barsky · AI-First Designer" and `SERVICES_CTA` "Ready to Build
  Something Smarter?". The live hero on `/services` had already been rewritten
  to the honest version; these two were the stale copy left behind, and they
  feed `ContentExport` — so the old positioning was staged to be pasted
  somewhere else later. Brought both in line.

  **FLAGGED — Hiram's call, not mine, and it is the loudest remaining
  contradiction on the site.** The packages directly contradict the hero. The
  hero says he ships end to end; the packages sell **design deliverables and a
  handoff** — MVP Validation, $8,500, "3 weeks to launch-ready design",
  wireframes and a prototype; AI-First Redesign, $18,500, 12 weeks, "dev
  collaboration & handoff". A founder who reads the hero, believes it, then
  reads the packages learns that the build is not actually included. Three
  things only he can settle: whether those prices still stand, whether the
  packages should include the build he is now selling, and whether
  "AI-First Redesign" should still be the name of one of them. I changed no
  price and no scope.

  Gates: `npx tsc --noEmit` clean, `npm run build` clean, `capture-bodies`
  44/44, rebuilt after. Verified in the built `dist/services/index.html`: new
  cards present, zero occurrences of "AI-First" or "Prompt UX" anywhere in the
  built services page.

  Next lever: **6, off-site acquisition** — written list only, no code.

- [x] **Lever 6 — off-site acquisition** — 2026-09-06 — Written list only, as the
  playbook requires. No code, no accounts created, nothing posted anywhere.

  **The framing this cycle earned.** Lever 3 proved the contact path works and
  Hiram confirmed it. Lever 4 found blog posts had no CTA at all, and lever 5
  found the offer was selling the wrong thing. Those are now fixed. What is left
  is the part no on-site change can reach: **almost nothing points at this
  site.** Five form submissions in fifteen days is a reach number, not a
  conversion one. Everything below is ranked by effort against likely reply.

  **Tier 1 — cheapest, and two of them are near-free**

  1. **`sameAs` + `Person` schema. THE LOOP CAN DO THIS — and it is the single
     cheapest real win available.** Verified today: the built site contains
     **zero `sameAs` properties and no `Person` or `ProfilePage` schema on any
     page**, homepage and `/about` included. LinkedIn and GitHub sit in the
     footer as plain links. Nothing tells Google or an AI answer engine that the
     Hiram Barsky on barskydesign.pro is the same entity as
     `linkedin.com/in/hiram-barsky` and `github.com/hbarsky00`. Entity
     resolution is most of what decides whether an AI recommends a named
     person. Half a day of work, no permission needed. **Do this first.**
  2. **Google Business Profile — Hiram only.** Still not done; it has been
     "pending" since the findability work. The footer already declares
     "Remote worldwide · New Jersey, US" and a phone number, so the NAP data
     exists and is consistent. A GBP is the strongest local entity anchor a solo
     consultant can hold, it feeds Maps and "product designer near me", and it
     is a high-authority `sameAs` target for item 1. Needs his identity and a
     verification step, so it cannot be automated. **~30 minutes plus
     verification.**
  3. **Decide which domain is canonical — Hiram only, and it is a decision, not
     a task.** `barsky.design` and `barskydesign.pro` are both live portfolio
     sites for the same person, each with its own automated loop. Two domains
     competing on one person's name split the authority and actively confuse
     entity resolution — which is the same mechanism item 1 is trying to fix.
     Pick one, 301 the other or make it plainly subordinate. Everything else in
     this list is worth less while both exist.

  **Tier 2 — real effort, real return**

  4. **The five live products are unused backlink assets.** firelion.me,
     catchbuddy.fit, herbalink.live, stips.bet, ringrival.today. He owns all
     five. A "designed and built by Hiram Barsky" footer link on each is five
     permanent, genuine, non-spammy links from real shipped products — exactly
     the kind of link that is hard to buy and easy for him to place. Small code
     change, but in five other repos, each with its own loop and its own deploy
     approval, so it is not this loop's to make unilaterally.
  5. **LinkedIn as distribution for the blog — Hiram only, posting is his.**
     Twenty-three posts exist and nothing distributes them. He already has the
     profile. Post the argument itself rather than a bare link. This is the
     highest-yield recurring action on the list and the loop must never do it
     for him.
  6. **Marketplaces where founders search for design *and* build.** Contra,
     Toptal, Wellfound and similar. The differentiator is specific and rare:
     one person who designs and ships, with five live products to prove it —
     which is now exactly what `/services` says. All require account creation,
     so Hiram only.

  **Tier 3 — slower, higher conversion**

  7. **Communities where founders ask this question out loud** — Indie Hackers,
     r/SaaS, founder Slacks and Discords. He has twenty-three posts of genuine
     thinking to answer with; answering beats pitching. Hiram only.
  8. **Referrals, the channel nobody has asked for.** No case study names a
     client, and nothing on the site or off it asks anyone for an introduction.
     Past colleagues and the bank client behind the Investor Loan work are the
     highest-conversion source on this list and the least worked. Hiram only.

  **Summary of who does what.** The loop can do exactly one item — the schema
  and `sameAs` work (1), and it should be the next code this loop writes.
  Items 4 belongs to five other repos. Everything else (2, 3, 5, 6, 7, 8)
  requires an account, a post, an identity check, or a business decision, and is
  Hiram's alone. That is the honest shape of it: the site is now in good enough
  order that the remaining work is mostly not on the site.

  No files changed beyond this log.

### Cycle 1 complete — 2026-09-06

All six levers logged. Lever 3 is closed permanently (see the settled note at
the top of this file) and will be skipped from here.

**Cycle 2 starts at lever 1**, with the case-study rotation at **dae-search** —
it has had a proof audit but not a buyer-lens pass. Before that, the strongest
piece of work available is lever 6's item 1: `Person` schema and `sameAs`, which
no lever owns and which this loop can write without asking anyone.

### CORRECTION to lever 6, item 1 — 2026-09-06, same day

**I was wrong, and the retracted claim is the one I ranked first. There is
nothing to build here.**

Lever 6 asserted that the built site carries "zero `sameAs` properties and no
`Person` or `ProfilePage` schema on any page". That is false. Verified against
the live site today:

- `index.html` carries a hand-written `@graph` with three nodes —
  `#business` (Organization), **`#hiram` (Person)** and `#website` (WebSite).
- The **Person node has `sameAs` to both** `linkedin.com/in/hiram-barsky/` and
  `github.com/hbarsky00`, plus `jobTitle`, `image`, `description` matching the
  settled positioning, and `worksFor` pointing at `#business`. The Organization
  node repeats the same `sameAs` pair.
- The graph is **served on every route type** — checked live on `/`,
  `/project/dae-search`, `/blog/finding-the-data-is-half-the-job` and `/about`;
  the `#hiram` node appears on all four.
- `#business` is fully populated for local search already: `telephone`
  `+1-201-668-4754`, `email`, `PostalAddress` (Clifton, NJ, US), `geo`,
  `areaServed`, `openingHoursSpecification`, `contactPoint`, `knowsAbout`.
  The phone matches the footer exactly.
- `structuredDataUtils.ts` deliberately re-uses these by `@id` — every
  BlogPosting and Article sets `author: {"@id": ".../#hiram"}` — and its own
  comment warns that re-declaring an Organization here recreates a
  duplicate-entity defect removed on 2026-09-01.

**Why I got it wrong, recorded so the next run does not repeat it.** I grepped
for `"@type":"[A-Za-z]+"` — **no space after the colon**. That pattern matches
the minified JSON-LD that `inject-seo-html` writes, and silently misses the
hand-written, pretty-printed graph in `index.html`, which uses `"@type": "..."`.
Two greps returned "no Person, no sameAs" and I believed them instead of
believing the comment in `structuredDataUtils.ts` that said the entity graph
lives in `index.html` and is served on every route. The code told me the truth
and I trusted my own bad regex over it.

**Always match schema with flexible whitespace** — `'"@type"\s*:\s*"Person"'` —
and check `index.html` as well as the injected blocks. They are written by
different hands in different formats.

**What this changes about lever 6.** Item 1 is struck. The honest consequence:
**this loop has no off-site work it can do on its own.** Item 4 (the five live
products as backlink sources) belongs to five other repos with their own deploy
approvals. Everything else — Google Business Profile, the barsky.design vs
barskydesign.pro canonical decision, LinkedIn distribution, marketplaces,
communities, referrals — needs an account, a post, an identity check or a
business decision, and is Hiram's alone.

That is the real finding of lever 6, and it is more useful than the one it
replaces: the entity and schema groundwork is already done and done well. The
gap is not technical. Nothing points at the site yet, and closing that is
Hiram's move, not the loop's.

## Cycle 2 — started 2026-09-06

- [x] **Lever 1 — one case study, buyer-lens pass** — 2026-09-06 — Gave
  **dae-search** the disposition block it was the only client study missing.
  Rotation moves to **bz-essentials**.

  **The cycle-1 retraction is now fully closed, and the retracted claim was not
  just badly measured — it was false.** Cycle 1 claimed the client/enterprise
  studies ran at half the depth of the self-built product studies, measured on
  `structuredCaseStudies.ts`, which renders nothing. Re-measured against the
  twelve `src/pages/Structured*CaseStudy.tsx` files that do render:

  | | shortest | longest |
  |---|---|---|
  | | ManuscriptRx 5.8k, Crypto 6.9k | BusinessManagement 11.1k, RingRival 10.1k |

  The enterprise studies sit at the **top** of the range — investor-loan 9.3k,
  dae-search 9.3k, business-management 11.1k. The two shortest are the two
  explicit concept projects. There is no thin-client-work problem. Stop looking
  for one.

  **The real portfolio pattern, which is a house convention nobody wrote down.**
  Ten of the twelve studies end on a disposition block — "Where It Landed",
  "Where It Actually Is", "Where It Is Now", "Where It Is". Two did not:
  - **dae-search** ended on "Trust Beat Relevance", a thesis. Fixed this run.
  - **ring-rival** ends on "Every Opponent Has Their Own Rhythm", a craft
    observation. Left alone — it is a game, and the live link answers "what
    happened to it" in a way an enterprise study cannot. Noted, not queued.

  So the one client study a buyer would weigh most was also the one that never
  said what became of the work. That is question 4 of the buyer-lens pass, and
  it matches lever 2's flag #3 from cycle 1 exactly.

  **The change.** A closing "Where It Landed" block built only from what the
  page already asserts: it shipped with its own style guide (stated in the
  design-system block — "the swatches here are read straight off it"), and the
  autocomplete went through a security review that changed the design before
  release. Second paragraph says plainly that there are no adoption or
  time-saved numbers, rather than leaving a silence a reader fills with "concept
  project". That follows ManuscriptRx's existing honesty pattern ("The Part I
  Didn't Solve") rather than inventing a house voice for it.

  **What this run deliberately did NOT do.** It did not give dae-search the
  `stats` band that worked on investor-loan. Investor-loan's three facts were
  measurements. Dae-search's numbers — "40 results", "twenty minutes" — are
  narrative illustration, and its one quantified claim ("40 down to about 4")
  is already flagged as untraceable by cycle 1's lever 2. Setting illustration
  in 3xl bold type is how an unsourced number becomes a statistic. If Hiram
  confirms the 40→4 figure, that band becomes the obvious next change to this
  study.

  **Still flagged, unchanged from cycle 1 and now the study's only real gap:**
  the 40→4 claim, whether the shipped row carried freshness and lineage, and
  whether DAE Search was adopted. The new closing block is honest about the
  third; it does not answer it.

  Gates: `npx tsc --noEmit` clean, `npm run build` clean, `capture-bodies`
  44/44, rebuilt after, confirmed in `dist/project/dae-search/index.html`.
  Committed, not pushed.

- [x] **Lever 2 — proof audit** — 2026-09-06 — Audited **ring-rival**, the only
  study in the portfolio carrying real measurements. **Its central claim is
  contradicted by the shipped game.** Nothing changed on the site this run —
  the fix depends on a fact only Hiram has. Flagged below.

  **Why ring-rival.** A sweep for quantified claims across all twelve live page
  components returned almost nothing — the 2026-07-15 honesty pass did its job.
  Only three numbers exist site-wide, and all three are in ring-rival's "What I
  Deleted" block:
  - "It used to take 22 seconds to throw your first punch. Now it takes 6."
  - "Audio was failing in about 40% of sessions… Moving that behind the first
    tap took it under 2%."
  - Webcam hand-tracking built, working, and cut anyway.

  That block is the strongest thing on the site for a buyer. Measured
  before/after, achieved by deleting rather than building, plus killing his own
  impressive work because it was wrong for someone on a couch. That is exactly
  what a founder is trying to find out about a designer.

  **The problem.** Ring-rival is a study with a `liveUrl`, so the claim is
  checkable by anyone who reads it. Checked it against `~/ring-rival`
  (read-only — that repo is another agent's lane):

  - The study says *"What's left of the tutorial is one card, and you make it go
    away with a tap."* The shipped `OnboardingTutorial.tsx` has **five cards** —
    ATTACK, GO HIGH & LOW, DODGE & BLOCK, READ THE WIND-UP, CLIMB THE RANKS —
    with a stepper, per-card animated demos and a SKIP button. Its call site in
    `MobileBoxingGame.tsx` is commented "First-fight onboarding — progressive,
    animated".
  - More broadly, the study's thesis is a list of screens deleted — splash,
    mode select, fighter select, tutorial. The shipped game now carries
    `CareerScreen`, `DuelLobby`, `Leaderboard`, `FightIntro`,
    `FightLoadingScreen`, `BonusRound`, `DailyChallengesModal`,
    `AchievementsModal`, `AuthModal`, `SettingsScreen` and `HowToPlay`.

  **This is probably not a false claim — it is a stale one.** The study almost
  certainly described the game accurately when it was written, and the game has
  since re-accumulated the surface the study is about having removed. But a
  buyer does not know that. They read "I deleted the tutorial", tap the live
  link, and get a five-card tutorial. The study's credibility rests on a state
  the product no longer has.

  **Not fixed, deliberately, and this is the flag.** Three reasons: the game is
  another agent's repo and off-limits to edit; the study is Hiram's own account
  of his own product; and the correct fix depends on which of these he means:

  1. **The study is a snapshot of the redesign.** Then it needs one clause
     saying so — "as it stood after the cut" — and the claim becomes true again
     with no other change. Cheapest fix, and probably the right one.
  2. **The study should describe the game as it is now.** Then "What I Deleted"
     needs rewriting, and the honest version is more interesting than the
     current one: things got cut, the game grew them back, and that is what
     shipping actually looks like.
  3. **The game drifted and he wants it back.** Then it is a ring-rival task,
     not a portfolio one, and belongs to that repo's own agent.

  I am not choosing between those on his behalf. Option 1 is a fifteen-word
  edit; say the word and it is done.

  **Also verified this run — no link rot.** All seven `liveUrl` targets across
  the studies return 200: catchbuddy.fit, firelion.me, herbalink.live,
  ringrival.today, stips.bet, recastvid.com, [client prototype host — redacted 2026-11-28]. Worth
  re-running each cycle; a dead link on a case study is the one credibility
  failure that costs nothing to prevent.

  **One thing to check, not acted on.** `[client prototype host — redacted 2026-11-28]` is linked
  from the bz-essentials study as a live product. It resolves, but it is a
  prototype rather than a shipped product. Whether it should sit alongside
  catchbuddy.fit and stips.bet under the same affordance is a positioning call
  for lever 5, not a proof one.

- [x] **Lever 2 follow-up — ring-rival fixed** — 2026-09-06 — Hiram said figure
  it out and fix it, so option 2: the study now describes the game as it is,
  and says so on the page rather than in this log.

  **First, a correction to the run above.** The previous entry listed
  `DuelLobby`, `Leaderboard`, `BonusRound` and daily challenges as surface the
  game had "grown back". That overstates it. `MobileBoxingGame.tsx` gates PVP
  duel and gauntlet behind a `SHOW_EXTRA_MODES` flag that is off, with a comment
  saying career mode is the focus and the code stays parked until someone flips
  it. A player never sees them. I read the component list and inferred a
  player-facing state from it, which is the same class of error as cycle 1's
  schema grep — trusting a file listing over what the code actually does.

  **What is actually true, verified in `~/ring-rival` read-only:**
  - The tutorial is **five cards** (ATTACK, GO HIGH & LOW, DODGE & BLOCK, READ
    THE WIND-UP, CLIMB THE RANKS), not one. This is the genuinely false claim.
  - It renders only when `gamePhase === 'playing'`, so it overlays a fight
    already in progress rather than gating entry to one, and a SKIP button
    dismisses all five in one tap. That is a meaningfully better design than
    a pre-game tutorial, and the study got no credit for it.
  - The title screen's single primary action is START/CONTINUE CAREER. Career
    mode is a fighter select by another name, so that deletion did not hold.
  - `22 seconds → 6` is left standing but re-tensed to "after the cut". It
    describes the redesign, and nothing available contradicts it for that
    moment. It is not presented as the current number any more.

  **The change.** Two edits to `StructuredRingRivalCaseStudy.tsx`. The opening
  sentence loses "Now it takes 6" for "After the cut it took 6", and loses the
  false one-card sentence. A new closing paragraph tells the reader the game has
  moved, names what came back, and gives the tutorial its due for sitting on
  top of a live fight instead of in front of one. It ends on the point the block
  was always making: deleting is not a thing you finish.

  **This is better for a buyer than the version that was true.** The old block
  said "I deleted things and the number went down". The new one says that, then
  admits the surface came back, and treats that as the normal condition of a
  product rather than a failure. A founder reading it learns more about how he
  works, and can now tap the live link without catching the page out.

  **What I asserted on Hiram's behalf, so he can veto it:** that career mode is
  "a fighter select wearing a different hat", and the closing line about
  deleting being a practice rather than a milestone. Both are readings of his
  own product, not facts he gave me. Everything else on the page is verified.

  Gates: `npx tsc --noEmit` clean, `npm run build` clean, `capture-bodies`
  44/44, rebuilt. Confirmed in `dist/project/ring-rival/index.html`: the new
  paragraph present, the old one-card claim gone. Committed, not pushed. The
  game repo was read but never written.

- [x] **Lever 5 — positioning vs evidence** — 2026-09-06 — **The services page
  argued against itself.** Fixed the half cycle 1 missed.

  Cycle 1's lever 5 rewrote `SERVICES_DATA` from evidence and left a comment
  explaining the reasoning. It did not touch `SERVICE_PACKAGES`, which sits
  directly below it on the same page and still carried the old
  Lead-UX-Designer-era copy. The result was a page making both arguments at
  once, about forty lines apart:

  | The value props said | The package below said |
  |---|---|
  | "Why there is no handoff: I take a product from the first sketch to the thing running in production." | **"Dev collaboration & handoff"** |
  | "Decisions tested in working software, not in mockups" | deliverables ending at "Interactive prototype" |
  | "Five products live and reachable right now" | "User persona development" |

  A founder on the page where they decide whether to hire him read the claim and
  then, one scroll later, read the offer contradicting it. That is worse than
  either position on its own — it reads as copy nobody has looked at.

  **The change.** Both feature lists rewritten to describe what the twelve case
  studies actually demonstrate. "Dev collaboration & handoff" becomes "The front
  end built by me — there is no handoff", which is the settled positioning
  restated where it was being undercut. Agency-speak with no backing in any
  study — "AI-powered competitive analysis", "User persona development", "Full
  UX research with AI insight synthesis" — becomes the thing the studies do
  show: reading the incumbent you have to beat, time with the people who use it,
  research that changes the build.

  **Prices, titles and timelines untouched — $8,500 and $18,500 stand as
  written.** Those are business decisions. This run only stopped the deliverables
  from contradicting the positioning, which is enforcement of a settled rule,
  not a new commercial claim.

  **Flagged for Hiram, and it is the real question underneath this.** Both
  packages are still design engagements that stop at a prototype, while the whole
  site — and five live products — argue that the differentiator is design *and*
  build. There is no package for the thing he is best at and no price on it. A
  founder who believes the pitch has nothing to buy. Adding that package is a
  pricing decision only he can make, but it is the largest single gap between
  what this site proves and what it sells.

  Gates: `npx tsc --noEmit` clean, `npm run build` clean, `capture-bodies`
  44/44, rebuilt. Verified in `dist/services/index.html`: both sections present,
  "Dev collaboration" gone. Committed, not pushed.

- [x] **Lever 4 — entry-point coverage** — 2026-09-06 — **Seven real
  testimonials existed and only the homepage showed them.** Put one on every
  case study and blog post with a single component change.

  **Checked first, found solid, left alone.** Two entry-point paths cycle 1
  built are working and did not need touching: every deep page carries the name
  Hiram Barsky and a Book-a-call CTA (verified in the built HTML for
  `/project/dae-search`, `/project/ring-rival` and a blog post), and 23 of the
  24 entries in `blogData.ts` already link to a case study, so a search reader
  can reach the proof. Recorded so a future run does not re-audit them.

  **The gap.** `testimonials.ts` holds seven named quotes — Alex Pantaler (SVP
  UX/UI, Citi), Attila Bodi (Cloudera), Daanish (TCS), Jon Hoberman, two from
  KPMG — all from real LinkedIn recommendations, per the file's own rule that
  nothing goes in it that a real person did not write. They rendered in exactly
  one place: `WordOfMouthSection`, on the homepage.

  Search does not land on the homepage. It lands on one of 12 case studies or
  23 blog posts. Someone arriving there saw the work, saw a CTA, and saw
  nothing from another human saying he is worth the call — while the strongest
  trust asset on the site sat on a page they never visited.

  **The change.** One quote in `WorkCallToAction`, which is the block that ends
  every case study and every blog post — so this is ~35 pages from a single
  edit rather than 35 edits. Suppressed on the homepage, where
  `WordOfMouthSection` already carries all seven and it would be a duplicate;
  the existing `secondary` prop already distinguishes the two cases, so no new
  prop was needed.

  Two decisions worth recording:
  - **Fixed, not random.** The prerendered bodies are baked at build time. A
    quote that varied per render would mismatch on hydration — this repo has
    been bitten by hydration mismatches before.
  - **Selected by name, not index**, so reordering `testimonials.ts` cannot
    silently swap it. Daanish's — "unmatched in his ability to translate the
    often vague ideas from clients into beautiful, simple-to-use products" —
    because it is the most client-shaped of the seven. Vague idea to shipped
    product is the thing a founder is actually buying.

  Nothing invented: the quote, name and title are exactly as they already sat
  in the repo.

  Gates: `npx tsc --noEmit` clean, `npm run build` clean, `capture-bodies`
  44/44, rebuilt. Verified in the built HTML — present once on a case study,
  once on a blog post, and still exactly once on the homepage. Committed, not
  pushed.

  Build note: `npm run build` again failed once on the iCloud `dist` rimraf
  race and succeeded on a rerun. Second time today.

## Cycle 3 — started 2026-09-06

- [x] **Lever 1 — one case study, buyer-lens pass** — 2026-09-06 — Gave
  **ring-rival** a closing disposition, making it twelve of twelve. Rotation
  moves to **bz-essentials**.

  Read every study's final block end to end. Eleven of twelve close on where the
  work landed, and they are good — CatchBuddy lists what shipped, Crypto says
  outright that nothing did, Herbalink says "on hiatus, and I'll say why
  plainly", BzEssentials calls itself a prototype and names its edges. That is a
  strong, honest house pattern and it needed nothing.

  Ring-rival was the last exception, ending on "Every Opponent Has Their Own
  Rhythm" — sprite rigs. The previous run left it alone on the reasoning that a
  live link answers "what happened to it". That reasoning got weaker this run,
  because the same run added a paragraph mid-page telling the reader the game
  has moved on. The page now had current-state honesty buried in the middle and
  sprite rigging at the end.

  **The change.** A closing "Where It Landed": it is live at ringrival.today,
  no install and no account, which was the entire question the study opens with
  — whether a browser could feel like a console boxing game. Then the honest
  half: it is not finished, and that is why the newest work sits at the top of
  the page rather than the bottom. That last line also explains a structural
  choice the page never justified.

  No new facts. Live status verified by the 200 check two runs ago; "not
  finished" is the study's own first block, which says the star punch "is the
  newest thing on this page and it is not finished".

  Gates: tsc clean, build clean, capture 44/44, rebuilt, verified in
  `dist/project/ring-rival/index.html`. Committed, not pushed.

- [x] **Lever 5 follow-up — the build package exists now** — 2026-09-06 —
  Hiram said do it, so `SERVICE_PACKAGES` has a third entry: **Design and
  Build**.

  This closes the gap the previous lever-5 run flagged. The site argued end to
  end that the differentiator is design *and* build — five live products, seven
  studies tagged Solo Build, a value prop literally headed "Design and build,
  same person" — while the only two things anyone could buy stopped at a
  prototype. A founder who believed the pitch had nothing to purchase.

  Features are drawn from what the studies demonstrate, not from a template:
  design through to the shipped front end, database and auth work, deployed
  rather than handed over as files, decisions tested in working software, and a
  weekly line to the person building it.

  **The price is "Scoped on a call", and that is deliberate, not a placeholder.**
  What Hiram charges is his to set. This exact file already had one invented
  rate removed — the "$150-250/hour" that went into an FAQ with nothing behind
  it — and a made-up build price would be the same mistake with a bigger number
  on it. The pattern is also the normal one for an open-scope tier. **Give me a
  figure and it goes in; nothing else about the card needs to change.**

  The section blurb above the grid said "Fixed scope, fixed price", which stopped
  being true the moment a scoped-on-a-call tier appeared. It now says the first
  two are fixed and the build engagement is scoped, because that number depends
  on what the thing is.

  **Layout, measured rather than eyeballed.** Two cards became three, so the
  grid needed checking at every breakpoint. First attempt used
  `md:grid-cols-2 lg:grid-cols-3`, which measured at 820px as two cards on row
  one and **Design and Build orphaned alone on row two at half width** — the
  most important card in the weakest position. Changed to `md:grid-cols-3`.
  Verified by reading the laid-out geometry of all three cards, not by
  screenshot:

  | viewport | result |
  |---|---|
  | 1440 | 3 across, 240px each, evenly spaced |
  | 820 | 3 across, 236px each, same row |
  | 768 | 3 across, 219px each, same row |
  | 375 | stacked, 343px, no horizontal overflow |

  The Browser pane was hidden, so nothing rendered and screenshots and wheel
  scrolling both failed. `getBoundingClientRect` through `javascript_tool` works
  regardless and is stronger evidence than a picture — it gives actual positions
  and catches an orphaned card that a screenshot at one width would have missed.
  Worth remembering for future runs.

  Gates: tsc clean, build clean, capture 44/44, rebuilt, verified in
  `dist/services/index.html`. Committed, not pushed.

- [x] **Lever 2 — proof audit** — 2026-09-09 — Audited **link and asset
  integrity across every study**, then **herbalink** for claim/product drift.
  Removed two dead project links. The bigger finding is structural: the file
  this playbook called the single source of truth renders nothing, and has been
  quietly rotting.

  **The mandated 200 check, run against every outbound product link.** Three
  pass and one was already handled; two were dead:

  | link | result |
  |---|---|
  | ringrival.today, catchbuddy.fit, firelion.me, stips.bet | 200 |
  | herbalink.live | 200, but the study linked it over **`http://`** |
  | splittime.pro | **dead** — TLS handshake failure on https, Cloudflare 1001 on http |
  | in-situ-quickbooks-flow.lovable.app (Blue Sky / QuickFlow) | **404 "Project not found"** |

  Both dead hosts are Lovable projects that no longer exist. `splittime.pro`
  resolves to a Lovable edge IP (`lovable-app-cd-1-4.p.l5e.io`) that Cloudflare
  can no longer reach.

  **The change.** Dropped both `projectLink` values, leaving a comment at each
  saying why and "do not re-add without a URL that returns 200", so a future run
  does not helpfully restore them. Dropped splittime's `liveUrl` from the
  related-work rail data. Changed herbalink's link to `https://`. No copy, no
  images, no sections touched.

  **Honest scope of that fix: neither dead link was reaching a visitor.**
  Verified rather than assumed, and the checking is the useful part:
  - SplitTime was already hidden on 2026-08-22 — `_redirects` 301s
    `/project/splittime` to `/#case-studies`, and the page is not prerendered.
  - Blue Sky's page renders through `SimpleCaseStudyPage`, which is never passed
    a `liveUrl`, so no button ever appeared. Confirmed zero `lovable` strings in
    the production HTML.
  - The related-work rail that would have shown SplitTime's "View Live Project"
    button does not render at all. Confirmed on the live ring-rival page: the
    only external links present are ringrival.today, Calendly, LinkedIn, GitHub.

  So this was dead data one hop from the surface, not a live failure — and one
  hop matters, because `structuredCaseStudy.ts:45` builds a "View Live Project"
  CTA out of `projectLink` for the content export.

  **The structural finding, which is the real output of this run.** All eleven
  case-study pages render through `SimpleCaseStudyPage` with their copy passed
  as props. **Not one renders from `structuredCaseStudies.ts`.** That file now
  feeds only `UnifiedSEO` (schema/meta) and the content export;
  `StructuredCaseStudyLayout`, `UnifiedCaseStudyHero` and
  `SingleCaseStudyPreview` are unmounted. Because nothing renders it, nobody
  notices what rots in it. It currently holds:
  - the two dead project links (now removed),
  - **27 image URLs on `barskyux.com`, a domain that no longer resolves at all**
    — 11 splittime, 9 herbalink, 6 crypto, 1 catchbuddy,
  - the Blue Sky **68% fewer errors** claim, in the title, the description and
    twice in the metrics — one of the three permanently flagged facts.

  None of it is user-facing today. Checked directly rather than inferred: the
  live herbalink page loads 8 images with 0 broken and no `barskyux` sources,
  crypto 7 with 0 broken, and no live page — including its JSON-LD — contains
  the string `barskyux.com` or the 68% claim. Previous runs already migrated the
  rendered images; the comments they left in
  `SingleCaseStudyPreview`, `VideoCaseStudiesSection` and
  `StructuredHerbalinkCaseStudy` say so.

  I did **not** strip the 27 dead image URLs or the 68% claim. Removing them is
  deleting case-study content, which needs Hiram, and the 68% is a flagged fact.
  Flagged below.

  **Playbook corrected in the same commit.** `docs/client-acquisition-loop.md`
  told future runs that case-study bodies live in `structuredCaseStudies.ts` and
  are read via `src/utils/simpleCaseStudyAdapter.ts`. **That adapter does not
  exist** — no file, no references. A run following that map would have spent
  itself writing buyer-lens copy into a file no visitor ever sees. The map now
  points at `src/pages/Structured*CaseStudy.tsx` and says plainly what the data
  file still feeds.

  **Two things I nearly got wrong, recorded because the checking is the method.**
  A comment in the herbalink data said barskyux.com no longer resolves, which
  looked like broken images across four studies — until the browser showed every
  image loading. And "68%" appeared in the production HTML for Blue Sky, which
  looked like the flagged metric shipping — it was `hsl(14 68% 41%)` in the
  inlined CSS. Both would have been confident, wrong findings.

  Gates: `npx tsc --noEmit` clean, `npm run build` clean, `capture-bodies`
  44/44, rebuilt. Committed, not pushed.

  **Flagged for Hiram:**
  1. **SplitTime is gone.** splittime.pro no longer resolves and the study has
     been hidden behind a 301 since 2026-08-22. It is still a written, illustrated
     study sitting in the repo. Should it come back with the live link dropped, or
     stay hidden? Only you can say whether it is worth showing without a live URL.
  2. **The Blue Sky / QuickFlow prototype link is dead.** Memory has QuickFlow
     running on Netlify as a real app. If that deployment is public, give me the
     URL and it goes back on the study; I will not point a case study at a
     different deployment on my own guess.
  3. **27 dead `barskyux.com` image URLs** sit in `structuredCaseStudies.ts`
     (splittime 11, herbalink 9, crypto 6, catchbuddy 1). Not rendered, so
     harmless today. Say the word and I will clear them — I will not delete
     case-study images without you.
  4. **The 68% still stands** in that file's Blue Sky title, description and
     metrics. Still flagged, still not filled in, still not rendered.

- [x] **Lever 4 — entry-point coverage** — 2026-09-09 — **The three
  `/design-services/*` pages were orphaned from the site and severed from the
  offer.** Linked them both ways. This lever has run twice before and both
  times audited only case studies and blog posts; these three pages had never
  been read by this loop, and they carry the highest commercial intent on the
  site.

  **Checked first, found solid, left alone** — recorded so a future run does
  not re-audit them:
  - `/project/dae-search` and `/blog/finding-the-data-is-half-the-job`, read
    cold from the live site, both pass all three questions. Name and "Designer
    and Developer" in the header, full nav, `WorkCallToAction` with Daanish's
    testimonial, Book a call resolving to Calendly, footer with email, phone
    and location. Cycle 1 and 2's lever-4 work is holding.
  - The header nav renders real `<Link>` anchors (not onClick buttons), so
    Services and Contact are crawlable and cmd-clickable from every deep page.
  - The 404 route offers Go Back, Back to Home, "Browse the case studies" and
    "get in touch" — a mistyped or hallucinated URL is not a dead end.
  - Heads on all three service pages are clean: unique titles and
    descriptions, self-canonical, `index, follow`, and the `#hiram` entity
    graph present.
  - The mobile page's Ring-Rival metrics — 22 seconds to 6, ~40% audio failure
    to under 2% — **trace exactly** to `StructuredRingRivalCaseStudy.tsx:119-120`.
    Nothing invented.

  **The gap, in two directions.**

  *Nothing on the site linked to them.* Grepped every reference to
  `design-services` across `src/`, `scripts/` and `public/`: routes, sitemap,
  `llms.txt`, `seoData`, `_redirects`, the prerender list, the export page
  list — and **not one rendered inbound link**. Not the nav, not the footer,
  not `/services`, not a case study. They are prerendered, indexable and
  advertised to AI crawlers, so search can land on them while a visitor on
  `/services` could not reach them at all. The "What I do" cards on `/services`
  are grouped by evidence ("Design and build, same person", "Internal tools
  people use all day", "AI where it earns its place"), which is right, but it
  means someone who arrived thinking "I need a mobile app designed" never sees
  those words anywhere on the page.

  *They had no path to the offer.* Every route off those three pages was Book a
  call, Send a Message, or See the Work. **Nothing said an engagement has a
  published price** — while `/services` has carried $8,500 and $18,500 since
  the lever-5 follow-up on 2026-09-06. That is the worse half: a cold visitor
  from a commercial search is being asked for a 30-minute call with a stranger
  when the site could just show them the number one page away. The card that
  run added exists precisely so a believer has something to buy, and the three
  pages most likely to produce a believer never mentioned it.

  **The change.** Two links, no new component, no new dependency.
  - `DesignServicePage.tsx` (shared by all three pages, so one edit covers
    them) — a line under the closing buttons: "Want the numbers first? →
    See the packages and what they cost". Below the buttons deliberately:
    primary action first, lower-commitment alternative for whoever is not
    ready.
  - `ServicePageLayout.tsx` — one line after "What I do": "In more detail:
    UX/UI design, mobile app design, or design and build."

  **What proves it.** `npx tsc --noEmit` clean, `npm run build` clean,
  `capture-bodies` 44/44, rebuilt. Both directions verified in the built HTML,
  not in source: `dist/services/index.html` now carries all three
  `/design-services/*` hrefs, and each of the three built pages carries
  `/services` with the text "See the packages and what they cost".

  Measured rather than eyeballed, per the standing rule:

  | check | result |
  |---|---|
  | link contrast on page background | **15.83:1** (`rgb(35,30,26)` on `rgb(251,250,248)`) |
  | surrounding text contrast | **9.24:1** |
  | affordance | `text-decoration: underline` — not colour-only |
  | font size | 16px, no sub-16px text |
  | 1280 | single 24px line, centred, 24px below the button row, no overflow |
  | 375 | wraps to two lines, 343px wide, **zero horizontal overflow** |

  The Browser pane was hidden again, which reports `innerWidth: 0` and makes
  every geometry read degenerate — the first pass showed a fake 31px overflow
  and a fake 182px gap. `resize_window` forces a real viewport and fixes it.
  Worth knowing: last time this bit a run it was diagnosed as "screenshots
  don't work"; the deeper problem is that measurements lie too until you set a
  viewport.

  Committed, not pushed.

  **Flagged for Hiram:**
  1. **"from first sketch to the store listing"** is the meta description on
     `/design-services/mobile-app-design`, and AI answers quote meta
     descriptions. There is no App Store or Play Store listing behind it — all
     five live products are web, and the page's own copy says Ring-Rival's
     whole point was console feel "with no install". Do you have a store
     listing I don't know about? If not this should narrow to what is true. Not
     changed here: softening a claim is lever 2's job and this run had already
     spent its change.
  2. **`/design-services/web-development` shows only one shipped project**
     (Email Creation AI) while the other two pages show three and two. This is
     the Design + Build page — the differentiator the whole site rests on, and
     the thinnest proof block of the three, with five live products available
     to put there. Which ones do you want on it?

  Next lever: **6, off-site acquisition** — written list only, no code. Lever 1's
  rotation still sits at **bz-essentials**. Lever 3 stays closed.

- [x] **Lever 6 — off-site acquisition** — 2026-09-09 — Written list only, as the
  playbook requires. No code, no accounts created, nothing posted anywhere. The
  only file changed is this log.

  **What this run adds.** Cycle 1's lever 6 was a list of assertions, and its
  top item turned out to be false the same day. So this run measured instead of
  asserting: I fetched all five live products and `barsky.design` and read their
  rendered DOM and schema. Two of cycle 1's items now have hard evidence behind
  them, and one of them is worse than it was described.

  **Method note, because the raw HTML lies here.** `curl` + grep on
  catchbuddy.fit (5 kB), herbalink.live (2.5 kB) and ringrival.today said "no
  backlink" — but all three are SPA shells whose footers render client-side, so
  a grep on the served bytes is not evidence either way. Every finding below is
  from the **rendered** DOM. The reverse also bit: firelion.me's raw HTML
  contains "Hiram Barsky" three times, which looks like a backlink and is not
  one — it is a `<meta name="author">` and two JSON-LD strings, with no `<a>`
  anywhere.

  ### 1. The two-domain split — Hiram only, and it is now the top item

  Cycle 1 listed this third and called it a decision. It is worse than that: it
  is actively corrupting the only off-site asset that is working.

  | check | result |
  |---|---|
  | `barsky.design` live? | 200, `index, follow`, self-canonical `https://barsky.design` |
  | its title | "Barsky Design — Product & AI Design Studio \| Clifton, NJ" |
  | does it reference barskydesign.pro? | **zero occurrences**, HTML or schema |
  | does barskydesign.pro reference barsky.design? | **zero** — `sameAs` is LinkedIn and GitHub only |

  Two indexable sites for one person, same city, same offer, no canonical
  relationship and no link in either direction. And the damage is visible in his
  own products: **stips.bet's JSON-LD names `https://barsky.design` as the
  founder's `url`**, with barskydesign.pro demoted to second place in `sameAs`.
  His own shipped software is telling Google the canonical Hiram Barsky lives on
  the other domain — which is exactly the entity-resolution mechanism that
  decides whether an AI answer recommends him by name.

  **This is his call and nothing else on this list is worth much until it is
  made.** But note what changes once it is: unlike cycle 1's struck item 1,
  **this one has a half the loop can actually do** — once he picks a winner,
  adding the cross-domain `sameAs` (or the 301) on this repo is ordinary work
  this loop can write without asking anyone.

  ### 2. The five live products — 2 of 5 link back, and both are flawed

  Cycle 1 called these "unused backlink assets". Two are in use. Measured today:

  | product | link to a Barsky domain | problem |
  |---|---|---|
  | ringrival.today | "Created by Barsky Design" → `http://barskydesign.pro` | **`http://`** — a 301 hop to https on every visit |
  | stips.bet | "Created by Barsky Design" → `http://barsky.design` | **wrong domain**, and also `http://` |
  | firelion.me | none | names him `<meta name="author">` and in JSON-LD, but **links nowhere** |
  | catchbuddy.fit | none | nothing at all |
  | herbalink.live | none | nothing at all |

  So the pattern already exists — the footer credit line is written and shipped
  on two of them, with clean brand anchor text. The work left is small and
  specific rather than a new idea:

  - ringrival: change one `http://` to `https://`.
  - stips: repoint the footer link and the JSON-LD `founder.url` to whichever
    domain wins item 1.
  - firelion: half done already — it declares him as author, so add the `url`
    and a footer link to match.
  - catchbuddy, herbalink: add the same line the other two already have.

  **Not this loop's to make.** Five other repos, each with its own agent lane
  and its own deploy approval, and the standing rule is one agent per app. This
  is a list for whoever works those repos next, or for Hiram to hand over.

  ### 3. Everything else is unchanged from cycle 1, because it is all his

  Ranked by effort against likely reply, and none of it moved since 2026-09-06:

  - **Google Business Profile** (~30 min plus verification). Still the strongest
    local entity anchor a solo consultant can hold, still pending, still needs
    his identity. The NAP data on the site is consistent and ready for it. I
    cannot verify from here whether one now exists — only he can say.
  - **LinkedIn as distribution for the blog.** Twenty-three posts, nothing
    distributing them. Highest recurring yield on the list, and the loop must
    never post for him.
  - **Marketplaces** — Contra, Toptal, Wellfound. The differentiator is now
    sharper than when cycle 1 wrote this: `/services` sells design *and* build,
    and as of this cycle the three discipline pages are reachable and carry the
    proof.
  - **Communities** — Indie Hackers, r/SaaS, founder Slacks. Answering beats
    pitching, and he has twenty-three posts of real thinking to answer with.
  - **Referrals.** Still the least-worked and highest-converting channel. No
    case study names a client and nothing anywhere asks for an introduction.

  **Honest limit of this audit.** I measured the sites Hiram owns. I have no
  backlink API here, so I cannot say what else on the web points at
  barskydesign.pro — only that of the six properties he controls, one links to
  it correctly, one links to the wrong domain, and four do not link at all.

  **Cycle 3 complete.** Levers 1, 2, 4 and 6 logged; lever 5 was covered by the
  follow-up that shipped the build package; lever 3 stays closed permanently.
  **Cycle 4 starts at lever 1**, with the case-study rotation at
  **bz-essentials**.

## Cycle 4 — started 2026-09-13

- [x] **Lever 1 — one case study, buyer-lens pass** — 2026-09-13 — Put two
  facts in **bz-essentials**' header rail. Rotation moves to **farmflow**.

  **This run stopped once before it changed anything.** `git status` was clean
  at the start, but partway through reading the study, six `Structured*` pages
  changed on disk under me — another session removing the second diagram from
  each and clearing em dashes site-wide. Per the anti-collision rule I staged
  nothing and wrote nothing, not even this log. Hiram asked for a status on the
  push and to keep moving; by then that session had pushed four commits
  (`078e467d`..`ef2ddb89`) and the tree was clean and level with origin, so the
  run resumed on the current file. Recorded because the rule worked exactly as
  written and the cost was one pause, not a swept-up commit.

  **What the pass found.** Read against the four questions: Q2 is the
  strongest on the site. Every decision is stated with the thing it beat
  (region as a lens over a filter nobody opens, browse-first over the faster
  search-first build, the metadata panel over the download) and the
  how-I-worked diagram literally greys out the steps that were built and taken
  out. Q3 holds: `[client prototype host — redacted 2026-11-28]` returns 200 and all eleven assets
  the page references exist in `public/`. Q1's concrete harm (follow a link,
  land on a guideline that does not apply to your market) is real but sits in
  block 2. Q4 is honest about being a prototype and silent about the client.

  The gap a founder feels: the top of the page says "built from a client PRD"
  and the button says "Visit". It does not say, until block 1 paragraph 3 and
  again at the bottom, that the thing behind the button is a prototype with
  sample content under an invented brand. Whoever clicks through discovers the
  footer disclaimer for themselves. And the one fact that makes this study the
  most relevant on the site to a founder holding a spec, that it *started* as
  a spec, is a subordinate clause in the description.

  **The change.** Two `meta` entries beside Role, following the convention
  FarmFlow already uses (`Status: Clickable build, backend next`) and QuickFlow
  (`Industry`): `Started from: A client's written PRD` and
  `Status: Live prototype, sample content`. Both trace to sentences already on
  the page. No new claim, no number.

  **Rejected.** A `stats` band, for the same reason as dae-search: the numbers
  here (three domains, four categories, eight components) are structure, not
  outcomes, and 3xl type would turn an inventory into a result. Also rejected:
  reordering block 1 so the "falls apart the moment it's clickable" line
  leads. The study reads well; the playbook says leave those alone.

  Gates: `npx tsc --noEmit` clean, `npm run build` clean, `capture-bodies`
  45/45, rebuilt, both `<dd>` values confirmed in
  `dist/project/bz-essentials/index.html`. Committed, not pushed.

  **Flagged for Hiram:**
  1. **Was BZ Essentials a paid engagement, and what did the client do with
     it?** The page says "client PRD" and then "not an official system for
     anyone". A founder cannot tell whether a client received this or whether
     it is a portfolio exercise built from a spec that crossed your desk. One
     sentence in "Where It Landed" closes Q4; I will not write it without you.
  2. **Elapsed time from PRD to clickable.** The repo's first commit and first
     live deploy share a date (2026-07-23), but the 14 HTML mockups came
     first, so "spec to live in a day" would be misleading. If you have the
     real figure it belongs in the header rail next to the two facts added
     today.

  Next lever: **2, proof audit.** Lever 1's rotation sits at **farmflow**.
  Lever 3 stays closed.

- [x] **Lever 1 follow-up — flag 1 answered** — 2026-09-14 — Hiram: the PRD
  was AstraZeneca's. He chose to keep the client anonymous on the page and to
  put no timeline on it (flag 2 closed, nothing added).

  **The change.** One sentence in "Where It Landed", between "plain about the
  edges" and the list of what the prototype lacks: the PRD came from a real
  client, a pharmaceutical company, and the brand on the public build is one
  he made up in its place. That answers the half of Q4 a founder could not
  resolve (real engagement, not a portfolio exercise) without naming anyone.
  What the client did with it afterwards is still not on the page because he
  did not say; it is not flagged again, it is simply not claimed.

  Order that works for the copy gate, recorded because it bit this run:
  `build` then `capture-bodies` then `build`. Capturing first serves the old
  dist and reports 45/45 anyway, and the new sentence never reaches
  `prerendered-bodies/`. Gates: tsc clean, both builds clean, sentence
  confirmed in `dist/project/bz-essentials/index.html`. Committed, not pushed.

- [x] **Lever 2 — proof audit** — 2026-09-17 — Audited **catchbuddy**, the
  study most exposed to product drift after ring-rival: it links a live app,
  it makes safety claims a founder would test by clicking through, and it had
  never had a proof pass. One sentence fixed. Three claims do not match the
  shipped product and are flagged, not rewritten.

  **The mandated 200 check.** `https://catchbuddy.fit` returns 200. All 14
  assets the page references exist in `public/` (hero card + hover video,
  the who-can-do-what SVG, m1–m8, the design-system board, the walkthrough
  video and its poster). Checked in *this* repo's `public/` — the first pass
  ran the loop from the wrong directory and reported 14 missing; recorded
  because a confident wrong finding is the failure mode this lever exists to
  catch.

  **Claims that trace.** Read the CatchBuddy repo (`~/Documents/catchbuddy`,
  read-only, another agent's lane) and the live bundles at catchbuddy.fit:
  - "Matches" → "Browse": commit `32959b3` (2026-07-15), and both navs read
    Browse today. "Players" is loose — the screen is titled "Find People" —
    but the study's own screenshot says so; left alone.
  - Quick Start wizard built then removed: commit `f12ec6e` "remove Quick
    Start" deletes 60 lines from `CreateCatchRequest.tsx`.
  - Apple/Outlook/ICS calendars built then removed: commit `10b89c9`
    "Simplify calendar to Google … drop Outlook/Apple options".
    `AddToCalendarButton` is Google-only today.
  - Stripe (`create-checkout`, `customer-portal` edge functions), Google
    OAuth (`signInWithOAuth` in `Auth.tsx`), realtime (`postgres_changes`
    subscriptions in three components), six sports (`SportSelector.tsx`),
    Pro monthly/annual (both strings in the live `Upgrade` chunk), phone
    verification and emergency contacts (both mounted in `MyProfile.tsx`,
    both present in the live `MyProfile` chunk).
  - The recursive RLS policy: migration `20251103213025` carries a
    SECURITY DEFINER role check with the comment "avoids RLS recursion".
    Defensible as written.

  **The change.** "What I Cut", paragraph 2 read: *"I created a Quick Start
  wizard which was not wanted, saw testers skip it each time, and eventually
  stopped having them skip it."* The last clause says the opposite of what
  the commit shows and reads as a garble from an earlier copy pass. Now:
  *"I built a Quick Start wizard nobody had asked for, watched testers skip it
  every time, and removed it."* Same claim, now matching `f12ec6e`. No
  content removed.

  **Three claims that do NOT match the product — flagged, not rewritten**,
  per the playbook rule that whether a study tracks the product or stays a
  snapshot is Hiram's call:

  1. **There is no panic button in the shipped app.** `PanicButton.tsx` exists
     in the repo with a `// TODO: Trigger edge function to notify emergency
     contacts` and has **never been rendered in any commit** — it is imported
     into `MatchDetails.tsx` and never placed in JSX (`git log -G"<PanicButton"`
     across all history returns nothing). Vite tree-shakes it: the string
     "panic" appears **zero** times across the live `index`, `MatchDetails`,
     `MyProfile`, `SafetyGuidelines`, `GameDetails` and `CreateCatchRequest`
     chunks. The study says it "can be accessed from any screen" (block 2),
     the figure caption calls it one of "the two things which every game has
     no matter what", and — the part that reaches a searcher before they
     click — the **meta description, og:description, twitter:description and
     JSON-LD** in `src/data/seoData.ts:176` all promise "a panic button".
     `structuredCaseStudies.ts` repeats it four times (not rendered) and the
     blog post at `blogData.ts:713` once. What the app *does* ship: emergency
     contacts on the profile, phone verification, a post-game safety check-in
     with "Did you feel safe?", and a Safety Guidelines page. Tellingly,
     "Where It Landed" lists what shipped and does not include the panic
     button.
  2. **Minors are not gated on posting; they are gated on joining.** The study
     heading is "A Parent Verifies Before a Kid Can Post" and the figure says
     "an unverified minor can browse but not post". In the app, sign-up
     requires a parent email for under-18s (`Auth.tsx`), and a minor
     *joining* a game creates a match with `parental_approval_status:
     "pending"` plus a `game_approvals` row for the guardian
     (`GameDetails.tsx:85-130`). `CreateCatchRequest.tsx` has no
     minor/parent/account_type check at all, and no RLS on `catch_requests`
     enforces one. The product's own Safety Guidelines say "Parent/guardian
     approval required for all games", which is the accurate version.
  3. **Users can add their own meeting spots, since 2026-05-28.** The study
     says meeting points come "from a list that I have selected, so no one
     can drop a pin on an address of their own choosing" and "I still won't
     do so." Migration `20260528013322` added a policy "Authenticated users
     can suggest parks"; `ParkSelector` falls through to Google Places
     (filtered to park/stadium/sports_complex/tennis_court) and to an "Add a
     park" dialog that takes a typed name + address + city and geocodes it
     (`created_via: 'user_manual'`). Both land as `status: 'pending_review'`
     — but `onSelectPark(inserted.id)` selects the new park immediately, and
     nothing in the post flow or the DB requires an approved park, so a game
     can be posted at a user-supplied address before anyone reviews it.
     Browse only lists approved parks (`useParks.ts`), so the *default* is
     still curated; the flat "no one can" and "I still won't" are what no
     longer hold. Literally, nobody drops a pin on a map — but an address is
     an address.

  **What I would change if told to.** Block 2 and the figure to say what
  ships: parent email at sign-up, parent approval to *join* a game, emergency
  contacts and phone verification on the profile, curated parks by default
  with user suggestions held for review. And `seoData.ts:176` to drop "a panic
  button" for "emergency contacts" — that one is the first thing a searcher
  reads, and the only one of the three a founder would check in thirty
  seconds. Not done without you: it is your account of your own product, and
  the panic button may be on your roadmap rather than a mistake.

  **One thing I nearly committed.** `capture-bodies` rewrote
  `prerendered-bodies/blog.html` with a single em dash mangled to `���` in a
  post thumbnail's alt text. Not my change and not an improvement, so
  reverted before staging; the catchbuddy snapshot has zero replacement
  characters. If the next run sees the same, the capture script's encoding
  is worth a look, not the content.

  Gates: `npx tsc --noEmit` clean, `npm run build` clean, `capture-bodies`
  44/44, rebuilt, new sentence confirmed in `dist/project/catchbuddy/index.html`
  and the old one gone. Committed, not pushed.

  **Flagged for Hiram:**
  1. **Panic button** — never shipped, promised in the study body, the figure,
     and the search snippet. Roadmap item, or copy to correct? Say which and
     the loop will do the copy (study + `seoData.ts` + the blog line).
  2. **"Before a kid can post"** — the gate is on joining, not posting. Keep
     the heading as intent, or change it to what the app does?
  3. **User-added parks** — the study says you refused this; the app has
     allowed it (held for review) since 2026-05-28. Snapshot of the earlier
     decision, or update? If update, the honest line is "curated by default,
     suggestions held for review" — and worth knowing that a pending park can
     host a game before review, which may be a product bug rather than a copy
     one. That is your repo, not this loop's; noting, not fixing.

  Next lever: **4, entry-point coverage.** Lever 1's rotation sits at
  **farmflow**. Lever 3 stays closed.
