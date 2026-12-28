# Design log — barskydesign.pro

# 2026-12-08 — evening run (once-daily cadence)

**Two UI/UX improvements shipped, against a target of ten, and the eight that
are missing were not found rather than skipped.** The run opened by re-running
every existing gate — internal links, contrast at 375 and 1440 across ten
routes, captions, content dates, prose integrity — and every one came back
clean. A fresh hydrated sweep of six routes for heading hierarchy, duplicate
ids, unnamed interactive elements, ambiguous link names, missing image
dimensions, horizontal overflow and per-route metadata produced **three
candidates and zero defects**; all three died on re-measurement and are
recorded below rather than converted into work.

What survived was found by looking at one journey end to end, not by a sweep:
a visitor on a phone opening a case study and trying to read its evidence.

## 1. The case-study hero was the one image on the page that would not open

`src/components/case-study/structured/CaseStudyHero.tsx` — skill lens:
ux-review, then craft.

**Problem.** Every figure in a case-study body is a real control:
`role="button"`, `tabIndex={0}`, `aria-label="View … full size"`, opening a
modal with `aria-modal="true"`, focus moved to Close, Escape to dismiss and
prev/next across the set. Measured on `/project/dae-search`, six figures do
this. The hero — first on the page, largest, and the piece of evidence a
visitor actually came for — did none of it. `cursor: auto`, no role, no tab
stop, nothing on click. The same held on all five studies.

**Before.** `/project/dae-search` hero: a 1213px-wide enterprise dashboard,
painted at **335px** on a 375px phone and **634px** at 1440.
`/project/catchbuddy`: a phone screenshot capped at **216px** on a phone.
Tapping either did nothing while tapping the research board one scroll below
opened full screen — the inconsistency a thumb finds in about four seconds.

**After.** The hero calls the same `useImageMaximizer()` context the figures
use, so there is one lightbox implementation on the site, not two. Measured on
the built output: `/project/dae-search` at 1440 goes **634px → 1176px**
(1.85x, against a 1213px source); `/project/catchbuddy` at 375 goes
**216px → 331px** plus the caption. Enter opens it, focus lands on "Close full
screen image", Escape closes it, and all four affected studies carry the
attributes in their **prerendered** bodies, not only after hydration.

**Which image opens** mirrors the `<source media="(min-width: 768px)">`
exactly — the desktop board at 768 and up, the phone asset below — so the
viewer is never handed an image they are not looking at.

**Deliberately not applied to the `wideScroll` hero.** ManuscriptRx's 3:1
board already answers "show me this bigger" with a swipe rail, and a click
target laid over a horizontal scroller turns every swipe into a possible tap.
`prerendered-bodies/project__email-creation-ai.html` is unmodified in this
commit, which is the check that the exclusion held.

**A dead utility caught before it shipped.** The first version carried
`cursor-zoom-in`. On the built page it measured `cursor: pointer`:
`[role="button"] { cursor: pointer }` is emitted **three times** in
`index.css` after the Tailwind utilities and wins at equal specificity by
source order. Removed rather than fought — pointer is also what the figures
below already show, so the two now match. This is the fourth dead-utility
finding on this site and the first caught in the same run that wrote it.

Commit `29bbb6e6`. Verified on the built site at 375 and 1440.

## 2. Every lightbox open printed three lines to the visitor's console

`src/context/ImageMaximizerContext.tsx` — skill lens: craft.

`maximizeImage()` logged the image path, its caption and the gallery length on
every call. In production, for every visitor who tapped a case-study figure.
Debug residue, not instrumentation: nothing reads it, and what this site does
measure goes through GA4. Removed. Commit `3bf346d0`.

## Three candidates that were not defects — the eleventh, twelfth and
## thirteenth entries in the "check the checker" family

1. **Three "unnamed links" on `/`.** The sweep counted an anchor as unnamed
   when it had no text, no `aria-label` and no `title`. All three were the
   `<a aria-hidden="true" tabindex="-1">` image wrapper of a blog card, paired
   with a properly named `Read More: <post title>` link in the same card.
   Deliberate and correct. **An accessible-name check must skip
   `aria-hidden` and `tabindex="-1"` before it reports anything.**

2. **Two full viewports of blank page on `/services/` at 375.** Screenshotted
   immediately after a ten-tick wheel scroll; the page was still
   smooth-scrolling. Re-measured 2.5s later at the same position: 49 elements
   in view, one at `opacity: 0`, and that one is the avatar video, which is
   meant to be. The settle rule from 2026-12-06 again, in a new place — **a
   screenshot taken during a scroll animation is a photograph of the
   animation, not of the page.**

3. **"The mobile menu does not trap focus."** `.focus()` moved focus to a link
   2152px down the page while the menu was open and scroll was locked, which
   reads as a WCAG failure. It is not: the trap was shipped on 2026-11-30 and
   is implemented as a **Tab-key handler**, which `.focus()` walks straight
   past. Nine real `Tab` presses through the open menu never left the panel —
   the ninth landed on "Services", in the viewport. **A focus trap is
   invisible to programmatic focus. Test one with key events or not at all.**
   The menu also moves focus to Close on open, returns it to the toggle on
   Escape, and locks scroll on `documentElement` (verified: scrollY 2956
   before and after a 400px `scrollBy`). Nothing to fix.

## One thing measured and left alone

The hero's focus ring renders as Chrome's adaptive default
(`3px rgb(17,19,23)`), not the site's 2px blue — exactly backlog item **65**,
which is open with the root cause undetermined and an explicit instruction not
to fix it by raising specificity. The new tab stop joins the 39% that fall
back; it does not change the item.

# 2026-11-30 — evening run

Five UI/UX improvements, and the honest count is five, not ten. The run opened
by re-running every gate and then sweeping four defect classes no gate on this
site has ever covered. Three of the four came back completely clean, and those
null results are written down below rather than converted into work. What was
left was found by looking: three false affordances and one measure.

**Also recorded: one finding that was wrong, caught before it was fixed.**

## Coverage first: four sweeps, three clean

### 320px reflow (WCAG 1.4.10) — clean, and had never been measured

Every sweep this site has ever run started at 375. 1.4.10 is written at **320**,
which is where a 1280px page sits at 400% zoom. All 67 routes at 320 and at 640
(1280 at 200%): **zero horizontal overflow**, `document.scrollWidth` within 1px
of the viewport on 134 route-widths.

### Keyboard focus indicators (2.4.7 / 2.4.11) — clean

Tabbed through ten representative routes, up to 60 stops each, reading the
*real* computed style of `document.activeElement` at every stop rather than
asserting a selector matches. **Zero stops with neither an outline nor a
box-shadow.**

### Duplicate ids, alt text, external-link hygiene — clean

67 routes: 0 duplicate `id`s, 0 images without an `alt` attribute, 0 `alt` that
is its own filename, 0 `target="_blank"` without `rel="noopener"`.

### prefers-reduced-motion — honoured

Loaded `/services` under `reducedMotion: reduce` and read the computed
transition on every section: `all 1e-05s` against `all 0s` at the default,
and the scroll reveals still resolve to opacity 1. The preference reaches the
sections, which is what matters; nothing to fix.

## The near-miss: the mobile menu does NOT leak scroll

Probed the open mobile menu with `window.scrollTo(0, 600)` and the page moved
to y=588 behind a `position: fixed` panel. That reads as a missing scroll lock
— the classic one — and `body` really does compute to `overflow: hidden auto`,
with only `html` locked.

Re-tested with a **real wheel event and a real touch**, over the area below the
open panel: `scrollY` stayed at **0**, through six wheel ticks. `overflow:
hidden` on the scroll container stops user input and does not stop
`scrollTo()`. The lock is fine.

Writing this down because the wrong version was one commit away and would have
shipped a plausible comment about a defect that does not exist — the same shape
as the floating-nav near-miss on 2026-11-29, in the opposite direction.
**Programmatic scrolling is not a test of a scroll lock.**

## 1. Every case study offered three blue hashtags that do nothing

The "More Work" block prints the next study's topics as
`<span class="text-eyebrow text-primary">#Healthcare</span>`, three in a row.
`text-primary` is `rgb(49,79,246)` — the exact blue this site paints its links.
Measured on the built page: `SPAN`, no `href`, `cursor: auto`.

Hash-prefixed words in link blue are the universal shape of a tag link. This is
the same defect the morning run fixed on the hero (`c149912e`), one component
over, on the page a founder is most likely to land on cold.

Scoped to `SingleCaseStudyPreview.tsx`. `ProblemCallout` also uses
`text-eyebrow text-primary`, and stays — it prints **one** section eyebrow,
which the house rule allows. A row is what reads as a control.

`text-primary` → `text-muted-foreground`: rgb(49,79,246) → rgb(63,69,80),
verified on catchbuddy and herbalink in `dist/`. `check:contrast` still passes
on both at 375 and 1440. Commit `e18dbe78`.

## 2. A 44px tap target on the one thing in that header you cannot tap

`ResearchSectionTwoCol`'s "RESEARCH" eyebrow carried `min-touch` — the 44px
min-width/min-height utility. It is a static `<div>`.

It was also **the only `min-touch` in all of `src/`**, so the sole consumer of
this site's touch-target utility was a label. Rendered effect: a filled,
rounded, 44px-tall pill, chip-shaped and chip-sized, inert.

Dropped the class; the pill stays (single eyebrow, allowed). 44px → 29px tall,
`min-height: 0px`, width unchanged at 109px, on two case studies. Commit
`91b9343b`. Note for later: `.min-touch` in `index.css` now has zero consumers.

## 3. The store's filter could not filter

`productsData.ts`: two products, both `category: "templates"`. The page offered
**"All Products"** and **"Templates"** — two buttons, each filled, each with a
funnel icon — returning the identical two cards either way.

The row now renders only when filtering can change the result, derived from the
products rather than the category list:

```
const canFilter = new Set(products.map((p) => p.category)).size > 1;
```

Gating rather than deleting means it returns by itself the day a product lands
in a second category. `aria-pressed` added in the same edit: which filter was
active had been carried by fill colour alone. Verified in `dist/`: `/store`
renders no buttons in `<main>` and still lists both products. Commit `41e25ab4`.

## 4. On a phone the homepage had no nav for the first 1.7 screens

The homepage holds its header back until `#intro` ends. That rule was written
against the desktop number, where those are the same thing. Measured tonight,
`#intro`'s bottom as a multiple of the viewport height:

| viewport | intro bottom | screens |
|---|---|---|
| 1440x900 | 900px | **1.00** |
| 768x1024 | 1385px | 1.35 |
| 390x844 | 1380px | 1.64 |
| 375x812 | 1361px | **1.68** |

So on a phone, the one route a founder is most likely to land on had no logo,
no nav and no menu button for 1361px of scrolling — and it is the only route
that behaves this way; every other path calls `setIsScrolledPastHero(true)`
immediately. Reaching "Case Studies" meant scrolling past the whole intro or
scrolling back up to the hero's own button.

Capped at `heroHeight`, which was already being computed on the line above and
read by nothing:

```
scrollPosition >= Math.min(introBottom - 10, heroHeight)
```

A full viewport still passes before the header arrives, so the hero is as
uncovered as it was. Header opacity by scroll position in `dist/`:

```
375x812    0:0  760:0  800:0  820:1     (was 1361)
1440x900   0:0  800:0  820:0  900:1     (unchanged)
```

Commit `f7a8df7d`. **Method note:** a wheel-driven probe put the threshold
between 1200 and 1600 and looked like a failure. Wheel events coalesce; the
`scrollTo` + settle probe put it at 820 exactly. Drive the state directly when
measuring a threshold.

## 5. Two case studies ran their prose at 118 characters a line

Worst paragraph per route at 1440, characters per line computed from rendered
width against the element's own font:

| route | cpl | width |
|---|---|---|
| /project/dae-search | **118** | 1120px |
| /project/business-management | **118** | 1120px |
| /blog/* | 87 | 736px |
| /project/herbalink | 83 | 701px |
| /project/catchbuddy | 81 | 768px |

Cause found in the component, not guessed. When a Sprint Zero row's image is a
wide board, `rowCols` gives it `md:col-span-full` so the board is legible
instead of squeezed into half the rail — right, and the comment there says so.
The row's **text** column used the same helper, so the paragraph took the full
rail too. Only the two studies with a wide board in Sprint Zero were affected,
which is why it looked like a per-study quirk.

Split the helper: `rowCols` for the board, `rowText` for the copy, adding
`max-w-[46rem]` in the stacked case only. The board is untouched. All five case
studies now read **81–83 cpl** — one measure for one page type. No change below
`md`. Commit `a8ef2c3f`.

## Measured, deliberately not changed

- **`/services` 107 cpl and `/about` 103 cpl** at 1440. Over measure, but they
  are different page types with their own layout decisions, and sweeping them
  into a case-study fix is how a scoped change becomes a restyle. Backlog.
- **5,237px of `/services` sits at `opacity: 0` until scrolled into view** at
  375 — two `<section>`s with `translateY(20px)`. It reveals correctly on a
  real scroll and honours reduced motion, so there is nothing to fix. Worth
  knowing: `check-visible-content.mjs` reports "nothing shipped at opacity 0"
  while this is true of the live DOM, because it reads the prerendered HTML.
  The gate is not wrong, but its sentence is broader than its evidence.

# 2026-11-30 — morning run

Seven improvements. The run opened by re-running every existing gate — all seven
came back clean — and then went looking in the one viewport class and the one
defect category that no gate on this site has ever covered.

## Coverage first: 768 had never been swept for geometry

`contrast-walk.mjs` was extended to 768 on 2026-11-29 and found it clean. The
*geometry* sweep built on 2026-11-29 (overflow, touch targets, alt, h1, heading
order) ran at **375 and 1440 only**. Tablet had therefore never been measured
for layout at all. It is now, across all 67 routes, and it is where improvement
3 came from.

Clean at 768 across 67 routes: **zero horizontal overflow, zero missing
landmarks, a skip link everywhere, zero unnamed buttons or icon links, zero
vague link text** ("read more" / "click here" / "learn more": none on the site).
`aria-current` is present on every nav link that matches the current path.

Also clean, from a second sweep: **0 images missing width/height** (so no CLS
from that), and **0 stale time claims**. The date-pattern sweep returned 39
hits and every one was either employment history on `/` and `/about` — dated
ranges, which is biography — or authored prose in a post. Nothing to fix, and
worth recording so a later run does not re-flag the employment dates.

### 1. Five links on the homepage all said "View case study"

The homepage renders five case-study sections, each with a standalone
`View case study` link, and two of them add `View live`. The headings are not
inside those links — `Actions` and `Copy` are separate components — so a reader
navigating by link, which is how a screen-reader user skims, got **"view case
study" five times, pointing at five different projects**, and "view live"
twice. Measured, not assumed: a per-page sweep for identical link text
resolving to different hrefs flagged `/` and only `/`.

Fixed with an `sr-only` span carrying `project.title` verbatim, so the visible
text and the layout are untouched and the accessible name becomes
"View case study: CatchBuddy: Trust Is the Product, Not a Settings Page".
`View live` gets the same treatment, before its existing "(opens in a new tab)".

Title used verbatim rather than split at the colon on purpose: deriving a short
name with `title.split(":")[0]` is exactly the move that corrupted `Service.name`
on 2026-11-29. A longer accessible name is a cheaper problem than a derived one.

### 2. Three Fire Lion screenshots were being blown up ~1.5x

`/blog/a-to-do-app-doesnt-prove-anything` (two) and
`/blog/scope-discipline-when-building-is-cheap` (one) carry portrait phone
screenshots at 490x688, 488x680 and 500x692, each with `class="w-full"` inside
a prose column that caps at 736px. Measured rendered-vs-intrinsic width:

| image | natural | rendered @1440 | ratio |
|---|---|---|---|
| firelion-lionwars-combat.webp | 488 | 736 | 1.51 |
| firelion-gameplay-lavagod.webp | 490 | 736 | 1.50 |
| firelion-spelling-combo.webp | 500 | 736 | 1.47 |

On a 2x display that is ~3x their real pixels. They are the evidence that the
game is real, rendered soft. Capped at their own natural width and centred
(`mx-auto w-full max-w-[490px]`), which also stops a phone screenshot drawing
736px wide — the correct size for the artefact as well as the sharp one.
`CaseStudyHero` already does exactly this for hero art ("Cap at the source's
own pixel width so nothing is ever blown up past native"); this brings blog
figures in line with it.

Site-wide there are now **0 images rendered above their intrinsic width** at
either 768 or 1440.

**And the check on this nearly reported the opposite.** The first verification
grepped `dist/assets/*.css` for `max-w-[490px]` and got **0**, which read as
"Tailwind never scanned `src/data/blogData.ts`, the fix is a no-op". The grep
was wrong, not the fix: CSS escapes the brackets, so the rule ships as
`.max-w-\[490px\]{max-width:490px}`. Re-grepped with the escaping, all three
are present — and a negative control (`max-w-[777px]`, a class nothing uses)
returns 0, which is what proves the check can actually fail. The lesson already
in this file cuts both ways: verify the checker before believing either answer.

### 3. The footer dropped to 24px targets on tablets

Nine footer links — the six nav links plus the email address and phone number —
are `min-h-11` (44px) and then `md:min-h-6`, so from **768px up they measure
exactly 24px tall**. 768 is a tablet: a touch device, getting 24px targets.

They pass WCAG 2.5.8 AA — 24px tall on a 36px pitch, so the 24px circles never
overlap — and they are **not** being called a failure. They are 20px under this
site's own 44px house rule, the same rule that took the desktop nav from 40px
to 44px on 2026-11-29.

Changed `md:` to `lg:` rather than removing the tightening. The justification is
the site's own breakpoint: `Navigation.tsx` is `hidden lg:flex`, so this site
already treats everything below 1024px as its mobile layout. The footer's
touch-target rule now agrees with the nav's. Desktop is byte-identical; 768-1023
keeps the 44px targets it already had below 768.

### 4. The homepage hero offered a thumb four rows that do nothing

The four capability rows (`Product Design`, `Full-Stack`, `AI Product Work`,
`15+ Years`) each carried a `ChevronRight`, `sm:hidden` — so it appeared **on
phones only**. Measured: all four are plain `<li>`, `cursor: auto`, with no
anchor, button or `role` ancestor. A right chevron at the end of a full-width
row is the strongest "tap to drill in" affordance a phone has, and the first
thing the homepage offered a thumb was four rows that go nowhere.

Removed rather than linked. Three of the four have a plausible destination and
the fourth, "15+ Years Experience", has none, so linking them would have been an
invented information architecture as well as an inconsistent one.

**Swept the whole site for the same defect** rather than fixing only the page it
was spotted on: every non-interactive chevron/arrow glyph, 67 routes x 2 widths.
151 hits, 6 groups — 147 of them are breadcrumb separators, which are correctly
non-interactive and `aria-hidden`. The hero rows were the only real instance, so
this fix closes the category.

### 5. The same duplicate-link defect on every case-study page

Re-running the duplicate-link sweep after fix 1 took the site from 7 instances
to 2 — and the 2 that survived were a different component. On
`/project/catchbuddy` and `/project/herbalink` the page's own `View live` CTA
and the related-study preview's `View live` are two links with the same name
pointing at two different products.

Fixed in `SingleCaseStudyPreview` the same way, with `relatedStudy.title`, and
on its `View Case Study` link too — which had the same problem and simply had no
second instance on the page to collide with. The sweep is now **0** at both 768
and 1440.

Its `ArrowRight` was also the one decorative icon in these CTAs without
`aria-hidden`, unlike the matching icons in `CaseStudyFeature` and
`ProjectActionsCompact`. Added, so the glyph is not announced as content.

**This is why the sweep got re-run instead of the fix being called done.** Fix 1
was verified by looking at the homepage, which was where the defect was found;
the same defect in a second component would have survived untouched.

### 6. One above-the-fold image was still lazy

The hero inset on `/project/business-management` sits 352px down the page and
was `loading="lazy"`. It is the only above-the-fold lazy image left on the site
(swept, all 67 routes at 1440).

`HeroImage` has exactly two call sites and both are inside the hero, so neither
is ever below the fold. `priority` now controls only `fetchPriority` — which of
the two outranks the other as the LCP candidate — and `loading` is always
`eager`. The inset no longer competes at `high`, it just stops being deferred.

### 7. llms.txt was advertising 2 of 5 case studies

See the growth log — generator fix, same run.

## Looked at, measured, and deliberately not changed

- **The four "What this includes" links on `/services`.** They *look* like four
  identical links in a screenshot. They are not: the whole card is one `<Link>`
  and the `<h3>` service title is inside it, so each accessible name already
  begins with the service name. The duplicate-link-text sweep agreed — it
  flagged `/` and never `/services`. **The sweep was right and the eyeball was
  wrong.** Noted because the visual read was convincing enough to nearly ship a
  change that would have made the names worse.
- **Eight "0x0" interactive elements** across `/` at 768 and 1440. All are
  correctly hidden: the desktop nav links below `lg`, and the mobile menu
  trigger above it. `getComputedStyle` on a child of a `display: none` parent
  reports the child's own `display`, which is what made them look live.
- **The contact form inputs on the case-study pages**, reported at 44px by a
  `>= 44` test. Sub-pixel rounding, and the form is settled either way.
- **17 empty-alt images on `/blog`, blog card title links at 292x23, sr-only
  headings reported as clipped, 15px photo-credit links.** All four were already
  on this list from 2026-11-29 and all four came back again. Still correct code.

## A capture note

`npm run capture-bodies` takes roughly 30 seconds per route — about 35 minutes
for 67. Budget for it; it is not hung.

## Open, and not this loop's call

`/about`'s employment history and the case studies still carry unsourced
percentages (backlog item 6). Untouched, as before.

---

Companion to `docs/aeo-log.md`. The auto-improve loop splits effort ~50/50
between SEO/AEO and design; this log is the design half's memory. One
substantial improvement per run, measured before and after.

Improve **within** the established visual language — the remapped radius scale
in `tailwind.config.ts` (`rounded-xs` 4px, `rounded-sm` 8px, `rounded-md` 12px,
`rounded-lg` 16px), the existing brand tokens, **Fraunces display / IBM Plex
Sans body** (this line said "Space Grotesk / Inter" until 2026-08-31, which was
wrong and would have had a future run "restore" fonts the site does not use —
check `tailwind.config.ts`, not this file, for families). Fix what is measurably
broken. Do not redesign what works.

## Runs

### 2026-11-16 — CRAFT — the FAQ was hidden on mobile to hide a layout problem

Invoked `bencium-innovative-ux-designer` as critique-then-fix, inside the
established language. No palette or type changes: Fraunces / IBM Plex Sans and
the `md-sys-*` tokens are settled, and the brief is explicitly not a redesign.

**Measured first, before touching anything.** Alpha-composited every text layer
in the hero over its real background and ran WCAG 2.1 on the result, per
`feedback_verify_contrast_by_measuring` — hand-picked accents have failed here
before while looking fine:

| layer | ratio | needs | verdict |
|---|---|---|---|
| eyebrow, `text-white/50` on `slate-950` | 5.33 | 4.5 | pass |
| subhead, `text-white/70` | 9.75 | 4.5 | pass |
| availability line, `text-white/60` | 7.29 | 4.5 | pass |
| product tag caption, `text-white/60` on `slate-900/85` | 6.99 | 4.5 | pass |
| availability dot, `emerald-400` (non-text) | 10.49 | 3.0 | pass |
| HerbaLink badge, `emerald-300` on `emerald-950/85` | 9.94 | 4.5 | pass |

Nothing failing. Worth recording as a pass rather than silence, and worth noting
the scale: `text-white/40` on this background would land near 4.2 and fail, so
50% is close to the floor — do not dim hero type any further.

**The actual defect: the homepage FAQ was wrapped in `hidden md:block`**, so it
did not exist on the mobile page, which is the version Google indexes first.
That had been logged as open for a while and read like a content decision. It
was not — it was hiding a layout problem.

`SeoFaqSection` rendered **every answer expanded at once**: eight cards, each a
full multi-paragraph answer, each trailed by a row of blue keyword chips. On a
phone that is several screens of unbroken text. Hiding it was treating the
symptom.

Fixed the cause with **native `<details>`/`<summary>`** rather than a JS
accordion, which matters for more than bundle size: a Radix-style accordion
unmounts its collapsed panel, so the answers would have left the DOM and stopped
being readable by crawlers and answer engines. `<details>` keeps all eight
answers in the markup whether open or closed, is keyboard-correct and
screen-reader-correct with no ARIA wiring, and needs no JavaScript. Closed by
default it is a scannable list of eight questions — so `hidden md:block` could
come off, and the FAQ now exists on mobile for the first time.

Three pieces of cruft went with it:

- **Keyword chips removed from display.** SEO residue with nothing in them for a
  reader, and eight cards of blue pills competed with the questions they sat
  under. The `keywords` field stays on the data.
- **`min-h-screen flex flex-col justify-center` removed.** With eight expanded
  answers the section was always far past one viewport, so the constraint only
  ever applied to a collapsed state the component was never written for.
- **Stagger capped at six steps.** At `index * 0.1` the eighth question began
  fading in 0.8s after the first, which reads as lag, not sequence. Now
  `Math.min(index, 6) * 0.05`. Chevron rotation is `motion-reduce:transition-none`.

### Positioning strings the first sweep missed, because that grep was case-sensitive

The honesty sweep earlier the same day searched for `AI-enhanced` and so walked
straight past `AI-Enhanced`. Re-run case-insensitively, five **identity**
statements were still live. Fixed:

| where | was |
|---|---|
| `Footer.tsx` — every one of 66 pages | "Product Designer & Gen AI Developer creating intelligent, user-centered digital experiences." |
| `PersonalStory.tsx` — the About intro | "Product Designer & Gen AI Developer focused on building AI-powered digital experiences" |
| `WorkingWithMe.tsx` | a card titled "AI-Enhanced Solutions" / "Leverage cutting-edge AI…" |
| `ScrollEngagement.tsx` | "Interested in boosting your conversions?" / "Let's discuss how AI-powered UX can transform your business." |
| `SeoFaqSection.tsx` | "Common questions about AI-Enhanced UX Design and Frontend Gen AI Development" |

The "AI-Enhanced Solutions" card was replaced with the thing that is actually
differentiating and actually true: *"Design and build, one person — the person
who decides how it should work is the person who writes the code, so nothing is
lost in handoff."*

**Deliberately left alone:** service pages that describe AI product design as one
of several offerings, and `seoData` entries for blog posts whose titles really
are about AI-first design. The settled-positioning rule governs how the site
describes *him*, not whether the word AI may appear. Also left: the DAE Search
case study's "Create AI-powered search with natural language processing" — that
is case-study content and a project goal, flagged rather than rewritten.

**Lesson worth keeping: a case-sensitive grep is not a sweep.** The first pass
reported clean and was not.


- **2026-08-22 — mobile tap targets, sitewide.** First design run of the loop
  (the AEO half had two runs, this had none, so design was the stale half).

  **Diagnosed** against the live site at 375×812 in the browser, scripted over
  `a, button, [role=button], input, select, textarea, summary`, excluding
  zero-size, `display:none`/`visibility:hidden` and `sr-only` elements:

  | page | interactive | < 24px (WCAG 2.2 AA SC 2.5.8 fail) | < 44px |
  |---|---|---|---|
  | `/` | 60 | 11 | 25 |
  | `/services` | 21 | 7 | 11 |

  The seven WCAG failures on `/services` were **all** footer navigation links —
  bare inline `<Link>`s with no padding, 20px tall. The footer renders on every
  page, so that was a sitewide SC 2.5.8 failure, not a one-page nit. The
  homepage added four more: the `View Live` links in the case-study cards, also
  20px.

  **Changed** (padding and hit-area only — no type, colour or layout redesign):
  - `Footer.tsx` — the seven nav links went from bare inline to
    `inline-block py-3 px-2 -mx-2`, which makes each 44px tall and 16px wider
    than its text while leaving the text itself at exactly the same x/y (the
    negative margin cancels the padding). `inline-block` rather than
    `inline-flex` so `hover:underline` keeps working. Both `<ul>`s went
    `space-y-3` → `space-y-0` because the 44px boxes now supply the rhythm;
    without that the footer would have grown ~84px per column instead of ~50px.
  - `Footer.tsx` — the email and phone links got `py-3` only, no `px-2 -mx-2`.
    They sit in `flex items-center gap-2` rows next to an "Email:" / "Phone:"
    label, so a `-ml-2` would have cancelled the 8px gap and jammed the value
    against its label. They were already well over 44px wide; only height was
    short.
  - `Footer.tsx` — LinkedIn/GitHub icons `p-2` → `p-2.5` (24px icon + 20px
    padding = 44px, was 40px).
  - `hero/CleanHero.tsx` — the three hero social icons `p-2.5` → `p-3` (20px
    icon + 24px padding = 44px, was 40px).
  - `home/VideoCaseStudiesSection.tsx` — `View Live` got
    `min-h-[44px] px-2 -mx-2`, which also aligns it vertically with the
    `View Case Study` button beside it.

  **Also, same file, one line:** the footer tagline read "Product Designer &
  Gen AI Developer creating intelligent, user-centered digital experiences."
  That is the retired positioning the loop's hard rules forbid, and it was
  sitting on every page. Replaced with the settled sentence: "I design and
  develop SaaS, web apps, mobile apps and internal tools." No invented facts.

  **Result** — same script, same viewport, against the deployed site:
  `/` 11 → 0 WCAG failures, 25 → 10 under 44px. `/services` 7 → 0 and 11 → 4.
  Remaining sub-44px elements are all ≥ 24px and pass SC 2.5.8.

  **Left open:**
  - Case-study title links in the homepage cards are 31px tall. They pass
    SC 2.5.8 (≥24px) but miss the 44px comfort target. Growing them means
    touching heading line-height, which is a type decision, not a padding one —
    deliberately not done unilaterally.
  - `About.tsx` still carries "15+ years of experience in UX/UI design,
    combined with modern AI development skills" — the same retired positioning
    as the footer tagline, in a longer paragraph that needs a real rewrite
    rather than a swap. Flagged for the next content-oriented run.

- **2026-08-27 — blog reading measure, all 22 post routes.** Design was the
  staler half (design last ran 2026-08-22, AEO 2026-08-23), and 22 blog routes
  plus a new case study had shipped on 08-25 with no design pass over them.

  **Diagnosed first, and the SEO half came back clean**, which is why this run
  went to design: `seo_audit_all_routes.py` reported `PROBLEMS: 0` across all 41
  routes (title, description, OG image, canonical, 0 shared OG cards), the
  sitemap carried all 41 URLs, and schema was healthy — `BlogPosting` +
  `BreadcrumbList` on posts, `Article` on projects, `FAQPage` on `/`.

  **Measured line length** (`characters ÷ rendered lines`, paragraphs over 200
  chars, on `/blog/taste-is-the-whole-job`):

  | viewport | column | font | chars/line | target |
  |---|---|---|---|---|
  | 375px | 277px | 18px/32 | **31** | 35–45 mobile |
  | 1440px | 734px | 18px/32 | **72–84** | 45–75 |

  Wrong at *both* ends from one cause: a fixed `max-w-4xl` shell, `prose-lg`
  pinned at 18px regardless of viewport, and `p-8 lg:p-12` with no mobile
  step-down — 96px of horizontal padding on a 375px screen, 26% of the viewport.

  **Changed** — no new visual language; the case-study layout
  (`StructuredCaseStudySection.tsx`) already ships `p-3 sm:p-8 lg:p-12`, so the
  blog just never got the responsive step the rest of the site has:
  - `pages/BlogPost.tsx` — `p-8 lg:p-12` → `p-5 sm:p-8 lg:p-12`.
  - `pages/BlogPost.tsx` — `max-w-4xl` → `max-w-3xl` on the article shell. This
    is what fixes the desktop end; nothing else was over-wide.
  - `pages/BlogPost.tsx` — both `prose prose-lg` → `prose sm:prose-lg`, and the
    lead paragraph `text-xl` → `text-lg sm:text-xl`. 16px/28 on phones, 18px/32
    from `sm:` up.
  - `blog/InternalLinkEnhancer.tsx` — a **third** `prose prose-lg` wrapper lives
    here and renders the actual article body. Missing it left the body at 18px
    while the two outer wrappers had already stepped down; found by walking the
    computed-style chain, not by reading the JSX. Now `prose sm:prose-lg`.
  - `blog/InternalLinkEnhancer.tsx` — related-posts grid
    `md:grid-cols-2 lg:grid-cols-3` → `sm:grid-cols-2`. Narrowing the shell had
    squeezed those cards to 186px; this is a fix for a regression this run
    introduced, not a second improvement.

  **Result**, same method, against the rebuilt site, confirmed on two posts:

  | viewport | column | font | chars/line |
  |---|---|---|---|
  | 375px | 301px | 16px/28 | **35–40** |
  | 1440px | 606px | 18px/32 | **57–71** |

  No horizontal overflow at either width. Related-post cards 186px → 291px.
  `npx tsc --noEmit` clean, `npm run build` clean at 41/41 prerendered.
  Recaptured all 41 routes (0 failures — `/projects` stayed resolved) and
  re-verified in the **built** HTML, not the source: all 22 `dist/blog/*` carry
  `prose sm:prose-lg`, `grid sm:grid-cols-2`, `p-5 sm:p-8 lg:p-12` and
  `max-w-3xl`, with 0 stale occurrences of the old classes.

  **Checked and deliberately not acted on: dark mode.** A forced `.dark` class
  shows real failures on blog posts — `text-gray-900` on the dark surface at
  **1.02:1**, in-body links at 2.97:1, 14 hardcoded `gray-*` classes with no
  `dark:` variant. None of it is user-reachable: `ThemeToggle.tsx` is a no-op
  ("theme is forced to light via ThemeProvider") and the one
  `prefers-color-scheme: dark` block in `index.css` only restyles two decorative
  gradients. Measured in the theme users actually get, blog posts have **zero**
  contrast failures — the tag pills composite to 4.95:1. Recording this so a
  future run does not spend itself fixing a dead code path.

  **FLAGGED — a second session was writing this repo throughout this run**, the
  same collision as 2026-08-23, and it happened again anyway because nothing
  enforces the rule. It ran `capture-prerendered-bodies` concurrently with mine,
  modified `.gitignore`, and swept my in-progress edits into two commits of its
  own: `BlogPost.tsx` into `7e4bc3e2 "Fix button labels vanishing on hover"`
  (already pushed), and `InternalLinkEnhancer.tsx` into `e3bfca30 "Make the blog
  prerenders agree with the component that generates them"` — whose message
  reasons about my half-finished edits as though they were pre-existing repo
  state, because it could not know another agent was mid-change. The work is
  correct and verified, but **none of this run's rationale is in its own commit**;
  this log entry is the only record. Also cost real time: a `prepareOutDir` build
  failure and a snapshot set that dropped to "7 prerendered, 34 head-only"
  mid-run were both that session's capture racing mine over `dist/` and
  `vite preview --strictPort 4199`.

  **Left open:**
  - `prose prose-lg` is still fixed-size in ~25 other places (project sections,
    case-study sections, `About`, `ServicePage`, `SeoFaqSection`). Those sit in
    different containers with different widths, so they need measuring on their
    own terms rather than a find-and-replace. The blog was the acute case.
  - `components/blog/BlogPostPage.tsx` is a dead duplicate of
    `pages/BlogPost.tsx` — same component name, imported by nothing
    (`/blog/:slug` routes to `pages/BlogPost.tsx`). It still carries the old
    `p-8 lg:p-12` and `prose prose-lg`. Left alone: deleting is out of scope for
    a design run, but it will keep showing up in greps and inviting edits to a
    file that never renders.
  - **FLAGGED, content not design:** `/blog/what-one-person-can-ship-now` says
    "I have four products live that I built by myself" twice. The loop's hard
    rules enumerate five live products (firelion.me, catchbuddy.fit,
    herbalink.live, stips.bet, ringrival.today). Either the post is stale or the
    count is deliberately a subset — that is Hiram's call, not a silent edit.
  - Breadcrumbs on posts wrap "UX Design Blog" onto two lines at 375px while the
    truncated title sits beside it. Cosmetic, pre-existing, not touched.

- **2026-08-31 — axe-core contrast sweep, sitewide.** Design was the staler
  half by log (last entry 08-27; the AEO lever ran 08-30), and the 08-30 design
  commit ended by explicitly deferring contrast: its hand-rolled walker returned
  `fg == bg` for elements whose colours it had already verified as different, so
  it recorded no contrast findings and said the job needed axe-core. This run
  ran axe-core 4.10.2 (WCAG 2.0/2.1/2.2 A + AA) against the built site, served
  from `dist/` on 4199, at 375px and 1440px.

  **Method note, because the previous walker was wrong in a specific way.** It
  read `backgroundColor` off the element itself, which is `transparent` for
  almost everything, so it compared a colour against itself. The correct walk
  composites each ancestor's background *with its alpha* until an opaque one is
  reached. axe does this natively; the hand checks in this run do it explicitly.

  **Finding 1 — one cause, 70+ nodes.** `text-primary` on `bg-primary/10`, the
  site's badge/pill, at 16 call sites across 17 files. Primary was
  `hsl(14 68% 44%)` = `#bc4824`; over its own 10% tint it composited to
  **4.17–4.29:1** on every page background, under the 4.5:1 AA wants for the
  12px and 14px text these pills use. Homepage 41 nodes, `/about` 21,
  `/contact` 7, each case study 1.

  Fixed at the token, not the 16 call sites — patching class strings leaves the
  17th pill to fail when someone adds it, and `text-primary` appears 81 times,
  so the sites axe happened to render are not the whole set. `--md-sys-color-primary`
  44% → **41%** lightness, hue and saturation untouched: `#bc4824` → `#b04321`.

  Chosen by computing the ratio against the tint *as it recomposites* —
  darkening primary darkens the background it sits on too, so a naive sweep
  overstates the gain. 42% reaches only 4.47 that way and still fails; 41% puts
  the worst case at 4.64:1. It also lifts white-on-primary buttons 5.13 → 5.75.

  **Finding 2 — `aria-required-children`, critical, one node per page.** The
  footer's social links were `<div role="list">` with `<a>` children directly
  inside; `role="list"` requires `listitem` children. The two real lists in that
  same file are `<ul>`/`<li>`, so the role was the outlier, not the markup.
  Dropped it — two labelled links need no list semantics.

  **Result**, axe against the rebuilt site:

  | route | viewport | before | after |
  |---|---|---|---|
  | `/` | 375 | 42 | **0** |
  | `/` | 1440 | — | **0** |
  | `/about` | 375 | 22 | **0** |
  | `/contact` | 375 | 8 | **0** |
  | `/project/recast` | 375 | 2 | **0** |
  | `/blog` | 1440 | — | **0** |
  | `/blog/a-filter-nobody-opens` | 1440 | — | **0** |

  **Finding 3 — what axe structurally cannot see.** Verifying the above on the
  live site, a hand contrast pass flagged the hero's "See my work" CTA. That
  first looked like the same false positive the 08-30 walker hit, so it was
  checked directly: the button is
  `bg-gradient-to-r from-primary via-primary to-[hsl(32_78%_46%)]` carrying
  white text, and white on the amber end `#d17b1a` measures **3.20:1**.

  It is real, it is pre-existing, and this run's primary change did not cause it
  (that change *improved* the other two stops, 5.13 → 5.72). It survived every
  previous automated pass because **axe marks any element with a
  `background-image` as "incomplete" rather than failing it** — it cannot know
  which pixel the text sits over. On the homepage that is 106 incomplete nodes.
  A gradient button can never be an axe violation regardless of how unreadable
  it is. Worth remembering: "axe reports 0" is not the same as "this page has no
  contrast failures."

  Three variants share that stop — `filled`, `brand`, and the `case-study` hover
  — covering the hero CTA and every "View Case Study" button, which is the
  primary conversion path. 46% → **37%** lightness: `#d17b1a` → `#a86315`,
  **4.70:1**. 38% was tried first and reaches only 4.49. 37% stays ~36 units of
  RGB distance from the primary end, so the gradient still reads as a warm shift
  rather than a flat fill.

  Deliberately not changed: the two `hsl(32 78% 46%)` washes in `index.css`.
  They render at 7–8% alpha as hero-canvas decoration with no text on them, so
  they are not a contrast surface.

  **Verified on barskydesign.pro**, not a local build, after both deploys:

  | check | value |
  |---|---|
  | `--primary` served | `14 68% 41%` |
  | pill elements on `/` | 49, worst **4.55:1** |
  | gradient buttons on `/` | 12, worst **4.71:1** (was 3.20) |
  | footer `div.space-x-4[role="list"]` | **0** |

  `tsc --noEmit` 0, `eslint` 0, build 44/44 prerendered with 0 head-only, both
  times. `capture-bodies` 44/44, 0 failures, twice — the first diff was exactly
  44 files x 1 line (the removed role attribute, nothing else); the second
  because Tailwind arbitrary values live in the class attribute, so 18 snapshots
  carried the old `32_78%_46%` string. Media 395 files in `public`, 395 in
  `dist`, no `.capture-media-stash` left behind. No concurrent writer: a stale
  `vite preview --strictPort 4199` from 08-30 11:57 was killed before starting,
  and no other session touched the repo during the run.

  **Left open:**
  - **The 106 axe "incomplete" contrast nodes on `/` alone.** Every one is an
    element over a background-image or gradient. Only the buttons were resolved
    here. The rest — cards over gradient washes, text over the hero canvas —
    have never been measured by anything, and no future axe run will flag them.
    They need the hand walk, and it should probably become a script in
    `scripts/` rather than being re-derived each run.
  - **axe was run on 7 routes, not all 44.** Homepage, about, contact, one case
    study, blog index and one post. Both fixes are token-level and so apply
    everywhere, but the *other* page types were never scanned for defects of
    their own — `/services`, `/design-services`, `/store` in particular.
  - `--md-sys-color-on-primary-container` is `231 100% 8%` and
    `--md-sys-color-primary-container` is `231 100% 96%` — hue 231 is blue,
    left over from a palette this site no longer uses, sitting in a hue-14
    system. Nothing visibly reads them today, which is why it has gone
    unnoticed, but they are wrong and will render blue the moment something does.
  - `<meta name="theme-color" content="#3B82F6">` in `index.html` is that same
    dead blue. It is what mobile browsers tint their chrome with, so unlike the
    tokens above it *is* user-visible, on Android Chrome. Not touched here —
    it is a one-line change but it is a brand decision, not a contrast fix.
  - The stale comment above the primary token claimed "Deep Blue with
    Sophisticated Purple Undertones". Corrected to describe the actual colour,
    with the 4.5:1 reasoning written in so a future run does not raise it back.

- **2026-09-03 — pixel-truth contrast measurement, and the CTA it caught.**
  Design was the staler half (design log last 08-31; the AEO lever ran 09-01, so
  lever 5 stays next). The 08-31 run ended by naming its own top open item:
  **106 axe "incomplete" contrast nodes on `/` alone** — every one an element
  over a background-image or gradient, "never measured by anything, and no
  future axe run will flag them… they need the hand walk, and it should
  probably become a script in `scripts/`." This run wrote that script and fixed
  what it found.

  **Why axe cannot do this.** axe marks any element with a `background-image` —
  gradient included — as *incomplete* rather than failing it, because a static
  analyser cannot know which pixel the glyphs land on. A gradient button can
  therefore never be an axe violation no matter how unreadable it is. That is
  how the hero CTA sat at 3.20:1 until 08-31 through every automated pass the
  site had ever run.

  **Method** (`scripts/contrast-walk.mjs`, `npm run check:contrast`). Read each
  text element's colour and type scale from the DOM, force every glyph
  transparent, screenshot the viewport. That frame *is* the composited
  background under each line of text — gradients, photos, video posters, blend
  modes — so each line box is sampled pixel by pixel against its own colour. No
  CSS-gradient parsing and no compositing maths that can drift from what Chrome
  actually painted. Cross-check: the finding below measured **4.25:1** by pixel
  sampling against **4.33 / 4.21** computed from first principles across the
  gradient — agreement to 0.04.

  **Four guards, each added because a finding turned out to be fiction.** Worth
  recording, because every one of them produced a confident wrong answer first:
  1. *Frame and coordinates must share a layout.* `captureBeyondViewport`
     resizes the viewport to full content height before painting, re-running
     layout and moving everything sized in `vh` — this site's hero. The same
     route then measured differently run to run. Fixed by scrolling in
     viewport-sized steps and capturing the viewport.
  2. *The page must have stopped moving.* Case-study routes reflow as each
     `<video preload="metadata">` resolves its `object-contain` box, so rects
     read before a capture described a layout the frame did not show. Rects are
     now re-read after each capture and any box that moved is dropped.
  3. *Occlusion is not a contrast failure.* Text scrolled under the opaque
     sticky header still has a rect, and sampling it scores the text against the
     header — that reported a footer heading as white-on-white 1.00:1 and the
     case-study hover pill as 1.00:1 on three routes. Both were fiction. The
     occlusion test walks the real paint stack and deliberately does **not**
     count a transparent overlay as an occluder, because text over a gradient
     overlay is the entire point of the script.
  4. *Disabled controls are exempt* (WCAG 1.4.3, "inactive user interface
     components"). The blog's "Post comment" button is disabled on every post —
     no Turnstile site key in the build — and measures 2.33:1 on 45
     route/viewport combos. Real, and not a violation.

  Also validated in the other direction, which matters more than a clean run:
  the 46% amber gradient stop was temporarily restored and the script reported
  the known failure at **3.81:1** across 10 buttons; then it went back. A
  checker that cannot fail is indistinguishable from a passing site.

  **The one real finding: `/about`'s "Book a Free Consultation" at 4.25:1**,
  100% of its sampled background failing, at both 375px and 1440px. Cause is a
  variant-level assumption, not a one-off. `Button`'s `on-dark` variant is
  `bg-white/10` + white text, which is safe only over a genuinely dark ground —
  and **both** of its call sites are mid-tone brand panels:

  | call site | ground | white/10 composites to | white text |
  |---|---|---|---|
  | `/about` CTA | `from-blue-600 to-purple-600`, both remapped to the warm ramp | `#c35a3a` → `#ae6c2a` | **4.33 / 4.21:1** |
  | `/store` CTA | `bg-primary` | `#b85637` | 4.76:1 |

  A 10% *white* wash lightens those grounds instead of darkening them, so one
  call site failed AA outright and the other passed by 0.26. Fixed at the
  variant: **`bg-black/30`** (+ `border-white/30`, `hover:bg-black/40`), which
  puts the worst case at **8.56:1** and stays legible on a truly dark ground
  too, so the assumption baked into the variant's name no longer has to hold.
  Rendered and checked at 375px and 1440px: solid white primary button beside a
  darker glass secondary reads as clearer hierarchy on the rust→amber panel than
  the washed-out original.

  **Result**, full site, 44 routes × 375/1440 = 88 combos:

  Both columns measured with the *final* version of the script, so they are
  comparable — the earlier numbers in this entry came from versions that were
  still wrong in the four ways above and are not carried into this table.

  | | before | after |
  |---|---|---|
  | combos with no AA failure | 62 | **64** |
  | true AA violations | 1 cause, 2 combos | **0** |
  | `/about` CTA, worst sampled ratio | **4.25:1** | passes (no finding) |
  | remaining findings | 25 boxes | **24 boxes**, all the one decorative separator |

  The two combos that moved are `/about` at 375 and at 1440. Composited from
  first principles, the CTA went 4.33/4.21:1 → **8.56:1** and `/store`'s
  equivalent 4.76:1 → 10.91:1; the script confirms both now clear AA, and only
  reports a worst ratio for boxes that fail, so there is no post-fix number to
  quote for them.

  **Verified on barskydesign.pro**, not on the local build. The script grew an
  `--origin` flag for this, so the same measurement runs against production:
  `--origin=https://barskydesign.pro` reports `/about` and `/store` clean at
  both 375 and 1440. Sanity-checked in the other direction as well — a live
  case study still reports its known 1.37:1 separators, which is how you know
  the "ok" above is a rendered page and not a blank one. The live HTML carries
  `bg-black/30 … border-white/30` on both pages, `bg-white/10` is gone from
  both, and the deployed stylesheet (`/assets/index-BC9cyw1O.css`) defines
  `.bg-black\/30{background-color:#0000004d}`.

  `tsc --noEmit` 0, `eslint` 0, build 44/44 prerendered with 0 head-only.
  `capture-bodies` 44/44 with 0 failures — exactly two snapshots changed
  (`about.html`, `store.html`, the only two pages using the variant) and the
  diff is precisely the class swap, nothing else. No stale
  `.capture-media-stash`. No concurrent writer: no `vite preview` was running at
  start, and the script serves `dist/` on 4211 rather than fighting
  `capture-prerendered-bodies` for 4199.

  **Left open:**
  - **The tag separator on case studies — 68 boxes across 12 routes at 1.37:1**,
    the only finding left in the site. `SimpleCaseStudyPage.tsx:243` renders
    `<span aria-hidden="true" className="text-border">·</span>` between tags.
    It is `aria-hidden` pure decoration, so WCAG exempts it — but at 1.37:1 it
    is invisible, which means the separator the design asks for is not actually
    being drawn and the tags read as a plain gap. Measured candidates on the
    cream ground: `gray.400` 2.27:1, `muted-foreground/70` 2.67:1, and the tag
    text itself (`muted-foreground`) 4.59:1; something near 3:1 would read as a
    separator without competing with the tags. **Deliberately not changed** —
    it is a visual-design call on 12 case-study pages, not a defect fix, and
    case studies are the pages to touch least casually. Next design run's job.
  - **The blog comment form ships permanently disabled.** Not a contrast issue
    (see guard 4), but on every one of the 22 posts the form renders "Comments
    aren't switched on yet" beside a greyed-out "Post comment" button, because
    no Turnstile site key is present in the build. Worth deciding whether to
    ship the form at all in that state.
  - `/about`'s CTA panel still asks for `from-blue-600 to-purple-600`. Those
    resolve to the warm ramp via the `tailwind.config.ts` remap, so it renders
    correctly, but the class names describe a palette this site does not use and
    they are 3% lighter than `--primary` — which is precisely why this call site
    failed and `/store` did not. Cosmetic-in-source, left alone.
  - **The script measures light mode only, because that is all the site has.**
    `.dark` is defined in `index.css` but nothing sets the class and no
    `prefers-color-scheme` rule applies it, so dark mode is unreachable in
    production. The 08-31 note about hue-231 blues sitting in that dead block
    still stands.
  - Sampling is capped at 24×8 points per line box and reports an element only
    when ≥10% of its samples fail, so a single antialiased pixel or a 1px rule
    crossing a line box cannot raise a finding. A defect confined to under a
    tenth of one line box would be missed.

- **2026-09-07 — the Unsplash photo credits failed AA on 12 blog posts.** Design
  was the staler half (design log last 09-03; the SEO half ran 09-06 on the
  soft-404 fix). This run took the top open item from **2026-08-31**: *"axe was
  run on 7 routes, not all 44 — `/services`, `/design-services`, `/store` in
  particular were never scanned."*

  **Ran axe-core 4.10.2 over all 44 routes at 375 and 1440 — 88 combos.** The
  08-31 run scanned 7 routes and got 0 violations, which is why this went
  unnoticed for a month. Widening the sweep produced **72 colour-contrast nodes
  across 24 combos**, and every one of them was the same three elements on the
  same 12 blog posts:

  ```
  <span class="opacity-70">Photo by <a class="underline">…</a> on <a class="underline">…</a></span>
  ```

  the Unsplash attribution inside each post's closing `<figcaption>`, in
  `src/data/blogData.ts`.

  **The defect was `opacity-70` itself, and it is worse than one bad value.**
  `--muted-foreground` on the cream ground measures **9.32:1**; `opacity-70`
  drags the credit to **4.08:1**, under AA. But the span wraps text of *two*
  colours — the muted caption text and the links, which take `--primary`. So
  one opacity multiplier was governing two colours with very different
  headroom:

  | opacity | muted text | link (`--primary`) | worst |
  |---|---|---|---|
  | 0.70 (shipped) | 4.08 | **3.18** | fail |
  | 0.80 | 5.30 | **3.83** | fail |
  | 0.85 | 6.09 | **4.21** | fail |
  | 0.90 | 7.01 | **4.62** | pass by 0.12 |
  | 1.00 | 9.32 | **5.53** | pass |

  `--primary` has only **1.03** of headroom over AA to begin with, so *no*
  opacity below 0.90 is legal and 0.90 passes by a margin the next palette
  tweak would erase — and the 08-31 entry is a record of `--primary` being
  retuned twice for exactly this reason. Raising the number would have been a
  fix with a fuse on it.

  **Changed: `opacity-70` → `text-xs`**, in all 12 credits. WCAG applies the
  same 4.5:1 to 12px as to 14px (the large-text discount starts at 18.66px
  bold / 24px), so shrinking costs nothing in compliance while delivering the
  subordination the opacity was faking. Both colours go back to full strength —
  muted **9.32:1**, links **5.53:1** — and the credit no longer couples its
  legibility to the link colour. One class, no compositing, fewer moving parts
  than what it replaced. An intermediate `opacity-80` was built and measured
  first; axe still reported 48 nodes, which is what surfaced the two-colour
  problem above.

  **Measured**, axe-core over all 44 routes × 375/1440:

  | | before | after |
  |---|---|---|
  | combos with no violation | 60 / 88 | **84 / 88** |
  | `color-contrast` nodes | **72** | **0** |
  | worst measured ratio | 3.79:1 | — (none fail) |
  | `heading-order` nodes | 4 | 4 (unchanged, see below) |

  Cross-checked three ways rather than trusting one tool: axe reported
  **4.07:1**, first-principles compositing gives **4.08:1**, and
  `check:contrast` — with the patch described below — measured **4.06:1** off
  the rendered pixels. Rendered and inspected at 375px and 1440px: the credit
  reads as clearly subordinate to the caption and neither crowds nor clips.

  `tsc --noEmit` 0, `eslint` 0, build 44/44 prerendered with 0 head-only.
  `capture-bodies` 44/44, 0 failures — **exactly 12 snapshots changed, one line
  each**, matching the 12 posts axe flagged, and the diff is precisely the class
  swap. No stale `.capture-media-stash`.

  **`npm run check:contrast` cannot see this class of defect, and the obvious
  fix for that is wrong.** This is the mirror image of the gap that made
  `contrast-walk.mjs` necessary in the first place: axe cannot judge text on a
  gradient, and `contrast-walk` cannot judge text under `opacity`. It computes
  `effectiveOpacity()` at line 288 but uses it **only as a visibility gate**
  (`if (!effectiveOpacity(el)) continue`) — it never folds that opacity into the
  colour it scores, so it measured these credits at 9.32:1 while readers saw
  4.08:1. It reported the whole site clean on 09-03 with this shipping.

  The one-line fix — multiplying `fgAlpha` by the effective opacity — was
  written, and it **works**: with the defect temporarily restored at source and
  rebuilt, the patched script reported the credits at **4.06:1** and their links
  at **3.16:1**, on a route it had called clean minutes earlier. That is the
  both-directions validation the script's own header demands, and it passed.

  **It was still reverted, because it also produced 48 false positives.**
  `PREPARE` reads opacity **once, at page load**, before reveal-on-scroll
  animations have fired. Everything below the fold is therefore captured
  mid-reveal, and folding that transient opacity into the colour scored FAQ
  answers and pill badges on `/` and `/about` at **1.10–1.38:1** — text that is
  perfectly legible to a reader. `--force-prefers-reduced-motion` does not help:
  these reveals are Motion (JS) animations, not CSS transitions.

  So the correct fix is **not** the one-liner. Opacity has to be re-read at
  *sample* time — in the `BOXES` block, which already runs per scroll position
  with the element in view and already re-reads rects for guard 2 — and it needs
  its own proof that reveals have settled before the read, or it will simply
  move the fiction rather than remove it. `effectiveOpacity` is a local inside
  `PREPARE`'s IIFE, so it needs redefining in `BOXES` too. That is a real change
  to a delicate script and it deserves its own run with its own both-directions
  validation; shipping it half-done would have handed the next run a checker
  that cries wolf 48 times. **Next design run's job**, and it is fully
  diagnosed above.

  Verified with the reverted script that this run introduced no regression:
  `check:contrast --all` reports **64 ok / 24 FAIL, 68 boxes, all `text-border`**
  — byte-identical to the 09-03 baseline.

  **Verified on barskydesign.pro**, not on the local build. Live 45s after the
  push: all **12/12** posts serve `class="text-xs">Photo by` and **0** serve the
  old `opacity-70` span. axe re-run with an `--origin` flag against production —
  the four worst-hit posts plus `/` and `/about`, at 375 and 1440 — reports
  **0 violations across all 12 combos**; four of those six routes were failing in
  the pre-deploy sweep, so the run is a rendered site and not a blank one.

  This push also carried **`670b42e3`**, an unpushed docs-only commit
  (`docs/aeo-log.md`) left behind by the 09-06 SEO run. Noted for the record —
  it changes no site output. No concurrent writer during this run: a stale
  `vite preview --strictPort 4199` from **Sep 4 09:08** was killed before
  starting, and the working tree was clean throughout.

  **Left open:**
  - **The `contrast-walk` opacity blind spot**, above. Top item.
  - **`heading-order`, 4 nodes, unchanged** — `/blog` and `/store` at both
    widths. Card titles are `<h3>` under an `<h1>` with no `<h2>` between:
    `ProductCard.tsx:37` and the blog index card. This is an axe
    *best-practice* rule, not a WCAG success criterion, and fixing it means
    changing the document outline on two index pages — a separate change, not a
    rider on a contrast fix.
  - **The tag separator on case studies — 68 boxes across 12 routes at 1.37:1.**
    Still the only finding `check:contrast` reports, still deferred from 09-03,
    still a visual-design call on the pages to touch least casually.
  - `public/sitemap.xml` stamps `lastmod` from `new Date().toISOString()`, which
    is UTC. A build run after 20:00 EDT dates every URL **tomorrow** — this run
    wrote `2026-09-08` on 09-07. Harmless-looking, but a sitemap advertising
    future modification dates is a thing crawlers can distrust. Not touched:
    it is a one-line change in `generate-sitemap.ts` and it is unrelated to
    this run.

- **2026-09-11 — every blog post ended on a comment form that could not be
  used.** Design was the staler half (design log last 09-07; the AEO half ran
  09-09 on case-study breadcrumbs). The 09-03 entry left this open: *"on every
  one of the 22 posts the form renders 'Comments aren't switched on yet' beside
  a greyed-out 'Post comment' button, because no Turnstile site key is present
  in the build. Worth deciding whether to ship the form at all in that state."*
  `BlogPost.tsx` itself carries a comment calling that ending out — a reader
  reaching the bottom of a post met "a comment box that says commenting is not
  switched on". The playbook names "a section that reads as filler" as exactly
  the class of thing this half exists for.

  **Confirmed on production before touching anything, not just locally.** The
  live `BlogPost-C2DJ7ReM.js` chunk has the `<p>Comments aren't switched on
  yet.</p>` compiled in **unconditionally** — Vite inlined
  `VITE_TURNSTILE_SITE_KEY` as `undefined` at build time, so the ternary that
  should choose between the Turnstile widget and the apology was folded away
  and the button's `disabled` is permanent. So the Netlify build has no key
  either; this is not a local-env artefact. `comments_public` queried through
  the anon key returns **`[]`** — zero approved comments exist on any post.
  Net: 23 posts × one Name field, one Email field, one Comment textarea, one
  disabled button and one apology, for a form that `post-comment.js` would
  refuse with 503 even if the button were enabled (it fails closed without
  `TURNSTILE_SECRET_KEY`, by design).

  **Changed — `src/components/blog/Comments.tsx`, one place.** With no site key
  and no approved comments the component renders **nothing**; with no site key
  but approved comments present it renders the heading and the list, no form.
  With a key it behaves exactly as before. Nothing was deleted: the form, the
  honeypot, the Turnstile mount and the moderation copy are all intact, and the
  moment `VITE_TURNSTILE_SITE_KEY` is set in Netlify's build environment (and
  `TURNSTILE_SECRET_KEY` for the function) the form comes back on every post
  with no code change. The "switched on yet" string survives only in the submit
  error map, where the function's `not-configured` 503 still needs a message.

  **Measured.** `tsc --noEmit` 0, `eslint` 0, build **44/44 prerendered, 0
  head-only**. `capture-bodies` **44/44, 0 failures** — **exactly 23 snapshots
  changed**, and a script diffing each old snapshot with the comments
  `<section>` regex-stripped against the new one reports **23/23 byte-identical
  otherwise**. Built output: `"switched on yet"` in **0 / 23** `dist/blog/*/index.html`
  (was 23), `"Post comment"` in 0 / 23. Rendered at **375** (mobile emulation,
  `scrollWidth` 375 = `innerWidth`, CTA card 29→346px, no overflow) and
  **1440**: the post now ends CTA card → Related articles → footer, with no
  orphaned border-top where the section used to be. Dark mode still
  unreachable (08-31 note), so light only.

  **Verified on barskydesign.pro, not on the local build.** Live ~90s after
  the push (`d774b1ff`): all **23 / 23** post URLs re-fetched — **0** serve
  "switched on yet", **0** serve "Post comment", and the control string
  "Related UX Design Articles" is still present. The served chunk is now
  `BlogPost-Z9qje8pS.js` (was `BlogPost-C2DJ7ReM.js`); it still contains
  `comments_public` (the read survives) and **no** form strings at all — with
  the key inlined as `undefined`, `!SITE_KEY ? null : …` constant-folds and
  the whole form is dead-code-eliminated, which is the mirror image of the
  before-state where the apology was compiled in unconditionally. Live and
  local chunk are byte-for-byte the same size (33,844).

  The push also carried five commits the client-acquisition loop had left
  waiting on main (`2ea3b247`…`ace8b080`, 09-09/09-10: service-page linking
  and case-study copy rhythm). That is that loop's documented posture —
  "commit, do not push; it rides along on the next auto-improve push" — not a
  catch-all-stage accident, and the working tree was clean before and after
  this run. No concurrent writer: no `vite preview` was running at start.

  **Left open:**
  - **Switching comments on is Hiram's call**, and it is two env vars, not
    code: a Cloudflare Turnstile widget for barskydesign.pro gives a site key
    (`VITE_TURNSTILE_SITE_KEY`, build-time) and a secret
    (`TURNSTILE_SECRET_KEY`, function runtime). Nothing on the site now hints
    that comments exist, which is honest for a feature that does not yet.
  - `Comments.tsx` still fires one Supabase read per post view to learn there
    are no comments. Cheap, and it is what lets approved comments surface with
    no key, so left alone — but it is a Supabase dependency on a site Hiram
    wants off Supabase (memory: prefer Netlify DB going forward).
  - Unchanged from 09-07: the `contrast-walk` opacity blind spot (top item,
    fully diagnosed there), `heading-order` on `/blog` and `/store`, the
    case-study tag separator at 1.37:1, `sitemap.xml` `lastmod` in UTC.
  - **Headless screenshots at 375 lie.** Desktop Chrome clamps `--window-size`
    below ~500px and then crops, so the 375 capture showed text running off the
    right edge that the real mobile-emulated viewport does not have. Use the
    browser pane's mobile preset for the measurement and headless only for the
    picture, or the next run will "fix" an overflow that is not there.

- **2026-09-15 — the FAQ cards disappeared when a reader scrolled back to
  them.** Design was the staler half (design log last 09-11; the AEO half
  ran 09-13 on content dates, closing cycle 1 of the six-lever rotation).

  **Diagnosed first, across the whole site, before picking anything.** Two
  stale `vite preview` processes were killed at start (one from this
  morning on 4173, one orphaned since 09-13 on 4199); no concurrent writer
  — the tree was clean and the last commit was nine hours old, though the
  09-14/09-15 history shows another session rewrote every case study's copy
  and re-shot most heroes yesterday, so the case studies got looked at
  hardest. Measured on the built site, headless Chrome over CDP:
  - **Layout shift, 21 non-blog routes × 375/1440 = 42 combos: CLS 0.0000
    on 37, 0.0006 on 5** (one 1px shift each, all at 1440). Every image
    and every `<video>` that affects layout carries dimensions. The
    observer was validated first by injecting a 300px block and reading
    back 0.369 — a checker that cannot fail proves nothing.
  - `check:contrast --all`: unchanged from the 09-07 baseline.
  - `seo_audit_all_routes.py` PROBLEMS: 0. `check-content-dates.mjs`:
    **16 stale**, see below.
  - Viewport-by-viewport frames of `/` and six case studies at both widths,
    reviewed as contact sheets (full-page capture was abandoned: setting the
    viewport to page height blew every `min-h-screen` section up to 15,000px,
    the exact trap `contrast-walk`'s header documents). Nothing clipped,
    nothing overflowed (`scrollWidth` 375 = `innerWidth` on `/` and
    `/project/ring-rival`), 0 images without dimensions, 0 tap targets
    under 24px on either.

  What the frames did show was the FAQ at the bottom of `/`: whole answers
  rendered blank mid-scroll while their neighbours were visible. Chased
  down rather than assumed — it was not capture timing.

  **The defect.** `SeoFaqSection.tsx` was the only `whileInView` on the
  site without `viewport={{ once: true }}` — 52 other call sites have it.
  Without `once`, framer-motion animates a card back to its `initial`
  (opacity 0, y 20) when it leaves the viewport, and then replays the
  `delay: index * 0.1` stagger on re-entry. A stagger is for cards that
  appear together; on this section one card fills a phone viewport
  (heights 485–624px at 375), so the delay just holds a lone card blank.

  Measured on the built site, reading pace (300px every 250ms) to the end of
  the FAQ, then back up one answer — what someone re-reading does:

  | | 375 | 1440 |
  |---|---|---|
  | answer's opacity on return, before | **0 for ~800ms**, then 0.6s fade | **0 for ~700ms**, then 0.6s fade |
  | time to legible, before | **~1.4s** | **~1.3s** |
  | min opacity while in view, after | **1.00** | **1.00** |

  A cruder first probe (jump to the last card, jump away, jump back) caught
  the mechanism outright: on return the card faded **1 → 0** over 0.6s
  (the delayed exit landing after re-entry), sat at 0 until 1.7s, and was
  back at 1 at 2.4s. Text a reader had already seen once, vanishing in
  front of them.

  **Changed — `src/components/seo/SeoFaqSection.tsx`, two props.**
  `viewport={{ once: true }}` on the heading wrapper and on each card, with
  a comment carrying the measurement so nobody removes it for "livelier"
  motion. Duration, stagger, easing, markup, copy: untouched. First
  appearance fades in exactly as before and exactly as every other section.

  **Rider, from the mandated date check — `src/data/seoData.ts`,
  `scripts/check-content-dates.mjs`.** 12 case studies declared
  `modified: 2026-09-13`; git says 09-14 (the "replace every line of copy
  with Hiram's own rewrite" commits) and 09-15 for six of them (new heroes
  with new alts: e.g. Recast `card-product.webp` → `card-footage.webp`,
  1600×1000 → 1004×628). Bumped to git's dates by the playbook's rule. The
  four blog posts the check flagged were touched only by `62ad56ba`, which
  unlinked four Investor Loan sentences without changing a word — added to
  `STYLE_ONLY` rather than bumping four `dateModified`s for nothing.
  `check-content-dates.mjs` now reports **35 routes, 0 stale** (35, not 36:
  Investor Loan is off the site since 09-14). `public/sitemap.xml`
  regenerated by prebuild, 12 `<lastmod>` lines changed, committed with it.

  **Measured.** `tsc --noEmit` 0, `eslint` 0 on the three files, build
  **44 / 44 prerendered, 0 head-only**. No `capture-bodies`: a Motion prop
  and head dates, no visible copy. Built `dist/project/recast/index.html`
  carries `dateModified: 2026-09-15` and the sitemap agrees. Staged by
  explicit path; the tree was clean before and after.

  **Verified on barskydesign.pro, not on the local build.** Live ~90s after
  the push (`5da5ca1f`): the served chunk is `index-DPn0Oi07.js`, the same
  hash as `dist/`, and the compiled FAQ section carries `once:!0`. The
  re-read measurement re-run against production: **min opacity while in
  view 1.00 at 375 and 1440**, 30 samples each, no dip. `sitemap.xml` live
  serves 6 × `2026-09-14` and 6 × `2026-09-15`; `/project/recast` serves
  `dateModified: 2026-09-15` and `/project/ring-rival` `2026-09-14`,
  matching git and matching the sitemap.

  **Left open:**
  - **"Hover to watch it run"** — the label on every case-study hero with a
    walkthrough clip (12 pages, `CaseStudyHeroMedia`) names an interaction
    phones do not have. Tapping does work (`onClick` toggles), so it is the
    copy that is wrong, not the control; a `[@media(hover:none)]` variant
    swapping in "Tap to watch it run" is the fix. Not a rider on a motion
    fix — it is copy on the pages to touch least casually, and it would
    have meant a `capture-bodies` run on 12 routes.
  - The homepage contact section is `min-h-screen flex justify-center` at
    1440×900, so ~220px of empty band sits above and below a ~450px form.
    Reads as airy rather than broken, and Hiram likes full-viewport
    sections; noted, not changed.
  - In headless Chrome every FAQ card reports opacity 1 before any
    scrolling, which means `whileInView` fired for all of them at mount.
    Not reproduced in a real viewport and not caused by this change (the
    pre-fix probe showed the same), but a future run measuring first-
    appearance timing should know the headless number is not the reader's.
  - Unchanged from 09-11: the `contrast-walk` opacity blind spot (fully
    diagnosed 09-07), `heading-order` on `/blog` and `/store`, the
    case-study tag separator at 1.37:1, comments still off (two env vars,
    Hiram's call), `<meta name="theme-color">` still the dead blue
    `#3B82F6`.
  - The AEO rotation's cycle 1 is complete (all six levers ticked); the
    next SEO/AEO run opens cycle 2 in `docs/aeo-log.md`.

- **2026-09-20 — "Hover to watch it run" told phones to hover; and the
  capture pipeline was eating multi-byte characters.** Design was the staler
  half (design 09-15, AEO 09-17). Chose the item the 09-15 run left open with
  its fix already named, because it is the only copy on the site that gives
  an instruction the reader's device cannot follow.

  **Measured first**, on the built `dist/` in headless Chrome with touch
  emulation and `(hover: none)`, 375×812, `/project/ring-rival`: the hero
  label read **"Hover to watch it run"** at `opacity 1` under a thumb. The
  09-15 claim that tapping works was re-checked rather than trusted: three
  taps via `Input.dispatchTouchEvent` toggled the walkthrough
  playing → paused → playing (`video.paused` false/true/false, video opacity
  1/0/1, label opacity 0/1/0). The control was right, the word was wrong.
  Checked before touching: dark mode is still unreachable (`darkMode:
  ["class"]`, nothing sets the class — the 08-31 and 09-03 notes stand), so
  "light and dark" is light. The header badge already reads "Designer and
  Developer" — the 08-29 "Product Designer + AI" leftover is gone.

  **Changed — `src/components/case-study/CaseStudyFigure.tsx`, the label
  only.** Two spans inside the existing pill: `[@media(hover:none)]:hidden`
  on "Hover to watch it run", `hidden [@media(hover:none)]:inline` on "Tap
  to watch it run". A media query, not a JS `matchMedia`, so the served HTML
  already carries the right word and nothing flashes on hydrate. The
  `aria-label` on the button ("Play the … walkthrough") was already
  device-neutral and is untouched. Pill position, size, motion, the
  hover/click handlers: untouched.

  **Rider, found by the mandated `capture-bodies` run —
  `scripts/capture-prerendered-bodies.ts`, one line.** The recapture changed
  `prerendered-bodies/blog.html`, a route this change does not touch: the em
  dash in one blog card's alt ("Design for the Gates — Not the AI") arrived as
  **three U+FFFD** (`ef bf bd` ×3 where git had `e2 80 94`). Cause:
  `dumpDom` did `out += d.toString()` per stdout chunk, so a multi-byte
  sequence straddling a pipe-chunk boundary decoded as one replacement
  character per byte. Nondeterministic — it depends on where the pipe splits
  — and silent. `git log -S` on the replacement character shows it has
  entered `prerendered-bodies/` in at least **eight** past commits
  (`59f3aeeb`, `ef2ddb89`, `52b7a027`, `85f1486c`, `b24f0cc0`, `d6cc6801`,
  `3315aade`, `e434eeb2`) and been silently repaired by later recaptures.
  Fix: `child.stdout.setEncoding("utf8")` — Node's string decoder carries
  the partial sequence across chunks. Recaptured `/blog` after the fix:
  byte-identical to the committed snapshot. Ten live routes checked for
  U+FFFD before deploy: **0** on all ten, so nothing corrupt is in
  production right now; the fix is so it stays that way.

  **Second rider, from `check-content-dates.mjs` — `src/data/seoData.ts`.**
  `/project/catchbuddy` declared `modified: 2026-09-15`; git had `c8f03d87`
  (09-17), the client-acquisition loop's one-sentence Quick Start correction.
  Copy change, so bumped to 09-17 per the playbook. That commit was sitting
  **unpushed** on `main` (that loop commits and never pushes), so it deploys
  with this push. Reviewed here: one sentence in
  `StructuredCatchBuddyCaseStudy.tsx` plus its snapshot and log entry. Not
  added to `STYLE_ONLY`; the sitemap `<lastmod>` follows.

  **Measured.** `tsc --noEmit` 0, eslint 0 on the component, build
  **44 / 44 prerendered, 0 head-only**. `capture-bodies` **44 / 44, 0
  failures** (11 case-study snapshots changed with the new spans; one blog
  snapshot changed with the corruption, reverted, recaptured clean after
  the fix). Built output: **11 / 11** case-study pages with a walkthrough
  carry both spans; 0 U+FFFD in `dist/blog/index.html`. Re-rendered the
  built site:

  | | 375, `(hover: none)` | 1440, `(hover: hover)` |
  |---|---|---|
  | label before | "Hover to watch it run" | "Hover to watch it run" |
  | label after | **"Tap to watch it run"** | "Hover to watch it run" |
  | tap toggles playback | yes (before and after) | — |

  **Verified on barskydesign.pro, not on the local build.** Live ~60s after
  the push (`7a5a63ea`): served chunk `index-CP-8fdJh.js` = `dist/`.
  **11 / 11** case-study pages serve both spans; the `@media (hover:none)`
  rule is in the served CSS; `/project/catchbuddy` serves `dateModified:
  2026-09-17` and the sitemap agrees. Rendered production at 375 with
  `(hover: none)`: label **"Tap to watch it run"**; at 1440: "Hover to watch
  it run". `/`, `/blog`, `/project/ring-rival`, `/project/catchbuddy` all
  200 with 0 U+FFFD.

  **Left open:**
  - iOS Safari was not in the loop — Chrome's touch emulation is what was
    measured. If a real iPhone ever shows the first tap not starting the clip
    (a synthetic `mouseenter` firing `start()` before `click` fires `stop()`),
    the fix is `onPointerEnter` gated on `pointerType === "mouse"`, not more
    copy.
  - `contrast-walk` has not been re-run on the pill; the text and background
    are unchanged, only the word.
  - Unchanged from 09-15: the homepage contact section's empty band at
    1440×900, `heading-order` on `/blog` and `/store`, the case-study tag
    separator at 1.37:1, comments still off, `<meta name="theme-color">`
    still `#3B82F6`.
  - AEO's next lever is still **2 extractable Q&A** (cycle 2).

---

## 2026-11-12 — CRAFT + FLOW — three pages rebuilt, not audited

**Asked for, directly:** `/services` looks bad, `/store` images aren't real,
`/blog` is full of posts dated 2025. Rebuild, don't audit.

### /services — the chrome contradicted the copy

The long-form copy on this page is genuinely good — "One person, end to end",
"What it costs, and how scoping works", "What I don't do". It was wrapped in a
brochure that said the opposite kind of thing: a "Gen-AI First Approach" pill,
a heading reading "What I Offer" over "Comprehensive design and development
services powered by AI-enhanced workflows", two cards whose feature lists were
"UI/UX Design" and "Machine Learning Models", and a four-step process ending in
"Creating intuitive experiences". Every competitor's page says those words.

Meanwhile the four real service pages ported from barsky.design on 11-11 —
`ai-product-design`, `design-systems`, `ux-strategy-research`,
`prototype-to-ship`, each carrying a definition, an engagement shape and an
honest "not for" — were reachable only by typing the URL. **The index now
indexes them.** Grid is the four engagements in their own words. Removed the
filler process, both AI-slop subheads and the duplicate "Explore specialized
services" pill row. Kept every word of `SERVICES_OVERVIEW` and the citable
answer passage.

### /store — the images were the least of it

Named problem: the two covers were marketing banners containing grey skeleton
bars arranged to look like template content. They previewed a file that does
not exist in this repo.

Found while fixing it, and worse: **the buy button was fake.** `Add to Cart`
fired a toast reading "Added to your cart!" — there is no cart in this
codebase, no checkout, no Stripe, no Gumroad, no payment provider of any kind
(`grep -rliE 'stripe|checkout|gumroad|lemonsqueezy|paypal' src netlify` → two
unrelated prose hits). `/store/success` is a live route promising "you should
receive an email with your download links shortly" for a purchase that cannot
happen. Also removed: a `Best Seller` badge on a product with no sales record,
and "helped me land high-paying clients" in the product copy.

The buy action now routes to `/contact` and says so plainly: "Sold by request
— tell me which one and I will send a payment link and the files." That is
true today. The cart was not.

**FLAGGED for Hiram — only you can close these:**
1. The actual template files. There is no deliverable in this repo.
2. A payment link. Until there is one, "request" is the honest verb.

### /blog — ten posts rewritten in place

Ten posts carried 2025 dates. **Rewritten on their existing slugs rather than
deleted** — every one was already indexed and internally linked, so deleting
them would have 404'd ten live pages in order to publish ten new ones. Same
writing, no redirect debt, no lost link equity. `check-internal-links` reports
66 pages, no dead links.

New posts are AI / jobs / tech, each checked against the existing 38 so none
cannibalises one already live:
take-home tests · design systems as model-readable context · case studies as a
record of decisions · an hour-by-hour inventory of what AI is actually used for
· no-budget research · why generated layouts are flat · AI cold-start ·
five products nobody asked for · why the interface isn't the conversion
problem · synthetic users agree with you.

Four of the ten were hotlinking **images.unsplash.com** for their covers — a
forest, a night sky, unrelated to any of it — and one pointed at a
`/uploads/<uuid>.png` Lovable relic. Replaced with four local typographic
covers rendered at 1400×788 via Playwright through system Chrome, in Fraunces
and IBM Plex to match the site. No external image dependencies remain in
`blogData.ts`.

`BLOG_SEO_MAP` updated for all ten with new titles, descriptions and
published/modified dates. Removed "from reviewing hundreds of UX portfolios"
from the case-study description — an invented number.

**Verified:** `tsc --noEmit` clean · build clean · 66/66 routes recaptured ·
"Gen-AI First Approach" 0 occurrences in `dist/services/index.html` · "Add to
Cart" and "Best Seller" 0 in `dist/store/index.html` · `/blog` renders 48 cards
with zero occurrences of "2025" in the rendered text.

**Left open:**
- `/store/success` still promises download links. It is unreachable in
  practice, but it is a live route making a false promise — worth deleting or
  rewriting once the payment question is settled.
- Two service taxonomies still coexist: `/services/*` (four, long-form) and
  `/design-services/*` (three). Both are linked from the index now, under
  different headings, which is honest but not ideal. Consolidating is a
  routing decision, not a design one.
- `src/assets/blog/` holds a full set of iCloud conflict copies ("name 2.jpg").
  None are imported. They bloat the repo and are a `git add -A` accident
  waiting to happen.

## 2026-11-16 — FLOW — every `/#section` link landed at the top of the page

Lens rotation: FINDABILITY ran twice on 2026-11-14, so FLOW, CRAFT and RESEARCH
were tied at 2026-11-12. Took FLOW.

This did not come off the `relationship-design-playbook.md` candidate list. The
playbook's priority 1 is R1, a cold-landing audit of one case study — and that
audit is where this was found, so the run started where the playbook said and
then stopped to fix what the audit turned up. **R1 itself is still unfinished**:
this is one defect found on the way in, not the audit.

### What was broken

`<Link to="/#case-studies">` did nothing but change the URL. React Router does
not act on a URL fragment, and `ScrollToTop` only ever looked at `pathname` and
`state` — never `hash` — so a fragment navigation fell through to
`window.scrollTo(0, 0)`.

Measured on the built site in a real browser (Chromium, `vite preview`), landing
cold on `/project/herbalink` and clicking the footer's "Projects" link:

| | scrollY | `#case-studies` top, relative to viewport | in viewport |
|---|---|---|---|
| 1440×900 before | 0 | **+908px** | no |
| 1440×900 after | 795 | +113px | yes |
| 375×812 before | 0 | **+1321px** | no |
| 375×812 after | 1216 | +105px | yes |

So a founder who finished a case study and clicked through to see the rest of
the work got the top of the homepage — hero, no case studies — and had to find
them again by scrolling. On a phone the section they asked for sat 1321px below
the fold. That is the end of a case study, which the playbook calls "the
highest-trust moment on the whole site", handing off to a dead click.

Affected every fragment link on the site: `Footer.tsx` (site-wide),
`ServicesCallToAction.tsx`, `ServicePageLayout.tsx`,
`StructuredBusinessManagementCaseStudy.tsx`, and the two `<Navigate
to="/#case-studies">` fallbacks in `SimplifiedProjectDetail.tsx`.

**Not broken, and worth recording so a later run does not "fix" it:** a direct
full-page load of `/#case-studies` always worked (scrollY 795 / 1216, before and
after, identical). The browser's native fragment scroll handles that case. Only
client-side navigation was affected.

Second, smaller defect: `App.tsx` routed `/projects` to `/#projects`, and
**there is no `id="projects"` anywhere in `src/`** — a dead anchor. `id="case-studies"`
exists exactly once, in `HomepageLayout.tsx`. `public/_redirects:153` already
sent `/projects` → `/#case-studies`, so the server and client redirects
disagreed and the client one pointed at nothing.

### What changed

Three files.

- `src/components/ScrollToTop.tsx` — reads `hash` and scrolls to it. Priority
  order is explicit now: `state.scrollTo` (the header nav's own smooth scroll)
  wins and returns early, then a fragment, then a plain page change scrolls to
  top. Uses `element.scrollIntoView()` rather than re-deriving header offsets,
  because `html` already carries `scroll-padding-top: var(--header-height)` and
  the target carries `.scroll-offset` (`scroll-margin-top: 1rem`) — the exact
  pair that `src/index.css:928` records as having been tuned once already after
  a double-header offset put "See My Work" 193px off. Honouring that CSS instead
  of duplicating the maths is why the two paths now agree: the header nav lands
  at 791, this lands at 795.
- Retries up to 10×100ms if the target has not mounted yet, matching what
  `useHeaderNavigation`'s `attemptScroll` already does for lazy sections.
- `prefers-reduced-motion: reduce` gets `behavior: 'auto'`. A first render also
  gets `'auto'` — smooth-scrolling a page the visitor has not seen yet reads as
  a glitch, not as motion.
- `src/App.tsx` — `/projects` → `/#case-studies`, agreeing with `_redirects`.
- `src/utils/sitemapGeneration.ts` — the comment on the same redirect, which
  named the dead anchor.

### Verified

`npm run typecheck` clean (the real gate, not bare `tsc`) · `npm run build`
EXIT:0, 66/66 routes prerendered, no dead internal links. **No recapture** —
`ScrollToTop` renders `null` and nothing inside `<div id="root">` changed.

In Chromium against the built output, at 1440×900 and 375×812:

- case study → footer "Projects" → section in viewport ✓
- `/services` → `/#case-studies` (a different call site) → in viewport ✓
- client-side `/projects` → in viewport ✓
- direct load of `/#case-studies` → unchanged, in viewport ✓
- header nav from `/about` (the `state.scrollTo` path) → still works, 791 ✓
- `prefers-reduced-motion: reduce` → lands correctly, no animation ✓
- unknown fragment `/#no-such-section` → no page errors, stays at top ✓
- **regression:** plain `/` → `/about` still lands at scrollY 0 ✓

### Left open

- **R1, the actual priority-1 item, is still not done.** The cold-landing audit
  of `/project/herbalink` — who is this, what does he do, what do I do next —
  stopped as soon as the broken link turned up. It is still the top of the FLOW
  queue and should be the next FLOW run.
- **No analytics, so the impact is a hypothesis.** The 908px and 1321px are
  measured; "this cost bookings" is not. `docs/research-log.md` has named
  GA4/Search Console exports as this lens's highest-value unlock for two runs
  now. Contact-form referrer would have told us how many people hit this.
- `ScrollEngagement`'s permanent `engagement-shown` flag (playbook M4) is
  untouched and still the smallest real item on the list.

### Verified live (`46f8a4e7`)

Re-ran the same browser checks against `https://barskydesign.pro` after the
Netlify build published. Numbers identical to the local build, which is the
point — the deployed bundle behaves as measured:

- 1440×900: case study → footer "Projects" → scrollY 795, section at +113px, in
  viewport ✓ · `/projects` → same ✓ · `/` → `/about` still scrollY 0 ✓
- 375×812: scrollY 1216, section at +105px, in viewport ✓ · `/projects` → same ✓
  · regression ✓

### Note for future cloud runs

This run executed in a cloud session, not on Hiram's machine, so
`~/dev/barsky-design-canvas` and the skill paths the playbook names were
not present — the repo was cloned fresh and the lens rotation read off the logs
instead. Two things that cost time and will cost it again:

- `barskydesign.pro` was not in the session environment's network allowlist, so
  step 7's live verification failed with a proxy 403 until the host was added.
  It is on the Default environment's allowlist now.
- The repo has to be attached to the session with push access before
  `git push origin main` works; a plain clone of a public repo gets a read-only
  credential and the push 403s after the work is already committed.

---

## 2026-11-17 (CRAFT) — five things Hiram caught on a phone

All five came from him opening the site on a phone and screenshotting it. None
of them would have surfaced from reading the code.

### 1. The DAE hero was showing a different product

`hero-explorer.webp` was two halves that contradicted each other. The left was
a marketing panel whose filter chips read **Property / Commercial Auto / Claims
/ Underwriting**. The right was the real product, searching "Diabetes" against
SNOMED condition codes over Truven Early View, Optum EHR and a diabetes
prevalence study.

DAE is pharma and life-sciences data discovery — the older `hero.webp` settles
it: Non-Small Cell Lung Cancer, Therapeutic Area, Oncology, Pembrolizumab,
Bioassays. The insurance lines were never part of this product. Cropped to the
dashboard half as `hero-dashboard.webp`, downscale-only, and repointed the
hero, the homepage card and the OG image at it.

### 2. The same crop fixed the phone

The composite was 2168×725 — a 2.99 ratio. `CaseStudyHero` switches to a
native-size swipe rail above 2.2, so a 2168px board rendered at full size on a
375px screen: about 18% of it visible. The crop is 1.67, under the threshold,
so it fits the column. One change, both complaints.

### 3. QuickFlow lost its dashboard on mobile

`mobileMedia` falls back to the inset (`find(role === "mobile") ?? inset`), so
a phone got the 780×1688 portrait screenshot at 216px wide — and the dashboard
carrying the "one system instead of six" claim never appeared on a phone at
all. Gave it an explicit `role: "mobile"`.

### 4. Two headlines, neither winning

Selected Work's heading was 2rem/2.5rem/3rem; the case-study title directly
beneath it is 2xl/3xl/2.5rem. Same weight, same typeface, same rail, one short
paragraph apart. 3rem over 2.5rem is not a hierarchy — his words were "one
header on top of another, that shit is whack". The file's own comment said "a
chapter heading, not a second hero"; it had become the second hero. Now xl/2xl.

### 5. A 96px band of nothing

Every section on a case study is gated on its data **except** the Overview
band, which rendered unconditionally — and its component returns null for any
id with no entry. So it painted `py-12` around a single `sr-only` heading. Two
studies carried a 96px empty stripe under the hero.

Gated it and its nav item, then filled it for the five live studies:
`dae-search`'s copy existed under the key `daesearchproject` while the study's
id is `dae-search`, so it had never once rendered; `catchbuddy` and
`email-creation-ai` had no entry and were assembled from each study's own copy.
`duration` is now optional and omitted where the repo records none.

### What I got wrong, and nearly shipped

Auditing mobile spacing afterwards, I measured a **702px gap** between Research
and Problem and had a screenshot that showed blank page. Both were wrong. That
space is the Emerging themes content — Discovery Barriers, Permission
Complexity, Context Loss — and it read as empty because the scroll-triggered
fade had not fired when the screenshot was taken.

**That is the third time in one day `whileInView` has made a screenshot lie.**
The first two produced a blank FAQ and a blank blog list. This one would have
had me delete real layout as "excess padding". The rule: after an instant
scroll, wait and re-capture, and check computed opacity before concluding a
region is empty. A measurement that disagrees with the markup is the
measurement's problem until proven otherwise.

### What the audit did legitimately find

Five duplicate element ids — `research`, `problem`, `key-insights`,
`more-work`, `contact-section` — each appearing twice, because the layout wraps
each component in a `<section id>` and the component carried the same id again.
Invalid HTML, and `getElementById` had been silently resolving to the outer
one. All five components are used only inside that layout, so the inner id came
out. Zero duplicates now, all seven anchors still resolve.

## 2026-11-20 — FLOW — the HerbaLink hero was 1536px wide on a 375px phone

Lens rotation: FINDABILITY and CRAFT both last ran 2026-11-17, RESEARCH 11-19,
FLOW 11-16. Took FLOW. Started where
`docs/relationship-design-playbook.md` says to start — **R1, the cold-landing
audit of one case study**, deferred by the last two FLOW runs — and this time
finished it. HerbaLink, no referrer, phone first, because that is how most
visits to a `/project/*` route actually begin.

### What the audit found, before any opinion about the copy

The page never got as far as a credibility question. At 375×812 the hero's
**grid column computed to 1536px** inside a 335px grid.

| | measured on production, 375×812 |
|---|---|
| `documentElement.scrollWidth` | 375 — looks fine |
| `body.scrollWidth` | **1576** |
| `grid-template-columns` | **1536px** (one column) |
| `<h1>` width | 1536px, right edge at 1536 |
| `maxScrollX` | **0** |

`html` carries `overflow-x: hidden`, so the 1200px hanging off the right was
not scrollable — it was gone. A founder landing cold on the flagship case study
saw `HerbaLink: Designing Creden`, a pitch line cut at `"trust me, bro`, and a
CTA row running off the screen, with no gesture that could recover any of it.
The other four live studies measured clean (`body.scrollWidth` 375, h1 not
clipped), so this was HerbaLink alone.

### Root cause — two things, one of them structural

1. **The grid item had no `min-w-0`.** A grid item defaults to
   `min-width: auto`, so its min-content width is a floor the column cannot go
   below. The hero media is `w-auto max-w-none` on small screens, so its
   min-content is the asset's own 1536px, and the single mobile column inherited
   that floor. The copy column, sharing the column, went with it. The `lg` track
   is `minmax(0,45fr)_minmax(0,55fr)` — the explicit `0` is why desktop was
   never affected and why this survived every desktop review.
2. **`scrollOnMobile: true` was on the wrong asset.** The flag exists for 3:1
   boards that stop being readable when squeezed into a phone column; it routes
   the image onto the `w-auto max-w-none` path inside a horizontal scroller.
   HerbaLink's primary is 1536×1024 — **3:2** — which reads fine at full column
   width, like DAE's and business-management's.

Worth recording: **the scroller never scrolled.** It measured 1576px wide with
1576px of content. The affordance meant to make a wide board legible on a phone
had been inert on this layout the whole time, and the blowout was what happened
instead.

### What changed

Two files, two edits.

- `CaseStudyHero.tsx` — `min-w-0` on the hero media grid item, with the reason
  in a comment. This is the structural fix: any future `scrollOnMobile` study
  now scrolls its board instead of dragging the headline off the page.
- `caseStudyHeroes.ts` — dropped `scrollOnMobile: true` from HerbaLink's
  primary media, so a 3:2 asset takes the same full-width path as every other
  3:2 hero on the site. No image, copy or section was removed.

### Measured after, on the built output at three widths

| viewport | `body.scrollWidth` | grid columns | h1 clipped | hero image |
|---|---|---|---|---|
| 375×812 | **375** | 335px | no | 335×223, fills column |
| 768×1024 | 761 (8px scrollbar) | 705px | no | 705×470 |
| 1440×900 | 1433 | 518px + 634px | no | 634×422 |

Headline, pitch line and all three CTAs are fully on screen at 375px. Desktop is
byte-for-byte the same layout it was — the `minmax(0,…)` track already did what
`min-w-0` now does below `lg`.

**Verified live** on https://barskydesign.pro/project/herbalink after deploy
(`071947f2`), fetched and measured on production at 375x812, not on the local
build: `body.scrollWidth` 375, `grid-template-columns` 335px, h1 right edge 355
and not clipped, hero image 335x223, `maxScrollX` 0 with nothing hanging off it.
The served HTML carries `relative min-w-0` once and zero `max-w-none sm:h-72`.

Checked the hero image's effective opacity (1.000, chain of 1s) before trusting
any screenshot, because `whileInView` has made a screenshot lie three times in
this log already.

### Left open

- **R1 is now done as a layout audit, not as a credibility audit.** The
  cold-landing *content* questions the playbook asks — does a stranger learn who
  this is, what he does, and what to do next — were never reachable while the
  headline was cut in half. They are still unanswered and should be the next
  FLOW run, on the same route, now that the page renders.
- **A dead Tailwind utility is still in `CaseStudyHero.tsx`.** The image class
  is `block h-auto ${sizing}` where the `wideScroll` sizing starts `h-60`.
  `.h-auto` is emitted after `.h-60` in the stylesheet, so `h-auto` wins and the
  mobile height cap that the code comment describes has never applied. Left
  alone deliberately: the only remaining consumer is ManuscriptRx's hero, which
  measures **0×0 on mobile** for a reason this run did not establish. That is
  its own run, and it is a real finding — a hero image rendering at zero size.
- **`More Work` is still "the next one along, wrapping"** — sequential, not
  relevant (playbook P1). On HerbaLink, a trust-and-booking marketplace, it
  hands off to DAE Search, enterprise data discovery. Unchanged this run.
- Still no analytics, so "this cost bookings" remains a hypothesis. The 1536px
  and the `maxScrollX: 0` are measured; the lost founders are not.

### The recapture tried to ship 96 hidden words, and the gate waved it through

Not part of the fix, but it happened during it and the next run needs it.

`npm run capture-bodies` is required whenever markup changes, and this run's
capture came back with content at `opacity: 0` that the committed snapshot did
not have:

| body | opacity-0 before | after capture | what |
|---|---|---|---|
| `index.html` | 0 | **77** | 76 heading/body words — "Five products you can open right now", "Recent adventures" |
| `contact.html` | 0 | **20** | the "If you're building something" heading |
| `project__dae-search.html` | 0 | 2 | a `<section>` at `transform: none` |
| `project__catchbuddy.html` | 0 | 1 | a sticky div at `transform: scale(0.987)` |

**`npm run build` passed anyway — "👁 visible content: 68 pages, nothing shipped
at opacity 0."** The gate in `scripts/check-visible-content.mjs` matches
`opacity: 0` only when the same inline style also carries a **`translate`**:

```js
/…\bopacity:\s*0\s*;[^"]*\btransform:\s*[^";]*translate[^"]*"…/gi
```

`settleViewportAnimations` in the capture script filters identically —
`el.style.opacity === "0" && /translate/i.test(el.style.transform)`. So both the
settler and the gate are blind to the same three things: `transform: scale(...)`,
`transform: none`, and a bare `opacity: 0` with no transform at all. The word
spans are the third kind, which is why 96 of them sailed through a gate written
precisely to stop content shipping invisible.

Re-running the capture for just those four routes (the script takes route args)
cleared dae-search but reproduced `index` and `contact` **identically** — 77 and
20 again. That is the important part: **these are deterministic in the current
build, not a capture race.** Some recent change gave the homepage and contact
headings a word-reveal animation whose initial state is a bare `opacity: 0`.

**Nothing was shipped.** `index.html`, `contact.html` and
`project__catchbuddy.html` were reverted to HEAD, so this commit carries only
the four case-study bodies that captured clean. The live homepage and contact
page keep the good snapshot they already have.

**This is the top of the queue for the next run, ahead of any lens rotation.**
The trap is live: the next person to run `capture-bodies` for any reason gets
these 96 words, and the build will tell them it is fine. The fix is to widen
both predicates from "opacity 0 AND translate" to "opacity 0 AND not
aria-hidden", in the settler and the gate together — the settler so captures
stop producing it, the gate so it cannot pass again. Check the honest false-
positive cost first: a deliberately-invisible decorative element with no
`aria-hidden` would start failing the build, and `index.html` also holds one
`<div style="opacity: 0; transform: scale(0.8)">` that needs classifying before
the net is widened.

**CLOSED 2026-11-21 (FINDABILITY).** Both predicates were widened to "inline
`opacity: 0`, any transform or none, `aria-hidden` the only opt-out", in the
settler and the gate together, and the gate gained a 13-case `selfTest()` so it
can no longer stop being able to fail unnoticed. The false-positive cost asked
for above was measured first: over all 67 freshly captured bodies the wide
predicate matched **0** elements the narrow one did not. The
`transform: scale(0.8)` div needing classification turned out to be a
**stylesheet** rule (`.hero-loading`, `index.html:32`), never an inline style,
so it matched neither predicate before or after. The 96 words **did not
reproduce** on this build — the blind spot was proved directly instead, by
injecting seven stuck typewriter spans and watching the old gate ship them with
exit 0 and the new one fail with exit 1. Full write-up in `docs/aeo-log.md`
under 2026-11-21. **Not a lens item any more; next run resumes normal rotation**
(CRAFT is now the longest-waiting, last run 2026-11-17).

## 2026-11-24 — CRAFT — the About section centred 27 lines of body copy

Lens rotation: FINDABILITY ran 2026-11-21, FLOW 2026-11-20, RESEARCH
2026-11-19, CRAFT 2026-11-17. CRAFT was the longest-waiting, as the previous
entry predicted.

### What was wrong

`BioSection.tsx` — the "About Me" card on the homepage, sitting between the
work and the contact CTA — set **every** paragraph it contains to
`text-center`. Measured in the browser at 375px before the change:

| paragraph | words | lines | width |
|---|---|---|---|
| "One person does all of it…" | 32 | 6 | 279px |
| "How a project starts" body | 32 | 6 | 279px |
| "How it ends" body | 33 | 6 | 279px |
| "Where AI fits" body | 51 | 9 | 231px |

**27 consecutive lines of centred body text on a phone**, in the one section
whose job is to convince a founder there is a real person here. Centring is
fine for a caption; past about three lines it removes the fixed left edge the
eye uses to find the start of the next line, and every line start lands
somewhere different.

### It was an outlier, not the house style

This mattered because it meant the fix was "rejoin the site", not "impose a
preference". Across the whole of `src/` there were **7** centred `<p>`
elements. **Four were in this one file.** The other three are
`ImageErrorFallback` (`text-sm`), a `KeyInsightsRow` caption (`text-sm`) and
`ProductCard` micro-copy (`text-xs`) — all short, all small type, all the
legitimate use. Nothing else on the site centres a body paragraph.

### What changed

Removed `text-center` from the four paragraphs and the three wrapper divs. The
`SectionHeader` (the "ABOUT ME" eyebrow and the "Product Designer & AI
Developer" title) **stays centred** — that is deliberate, and it is the same
centred-header-over-left-body pattern the "Explore More" section further down
this page already uses. Each `h3` now sits left above its own paragraph rather
than centred over left-aligned text.

A comment in the file records the measurement and says not to re-centre them.

### Measured after

Re-measured in the browser on the rebuilt bundle at 375px: all four paragraphs
`text-align: start`, all three `h3` `start`, the `h2` still `center`, **total
centred body lines 0** (was 27). At 1440px the two columns now share a left
edge, so "How a project starts" and "How it ends" read as the comparable pair
they were written to be.

### Ship gate

- `npm run typecheck` → EXIT 0 (both projects, not a bare `tsc`)
- `npm run build` → EXIT 0; internal links 67 pages no dead links, prose
  integrity 49 bodies match, visible content 68 pages nothing at opacity 0
  (13 self-checks passed)
- Visible markup changed, so `npm run capture-bodies` → **67/67 routes
  captured**, no failures, then `npm run build` again → EXIT 0
- Verified the recaptured `prerendered-bodies/index.html` carries it: zero
  `class="text-center"` in the bio markup, bare `<div>` and `<p>`
- Verified live at https://barskydesign.pro/ after the Netlify build

### The screenshot lied again — fourth time

A programmatic `scrollIntoView()` to `#bio-section` produced a **completely
blank screenshot**. The section's `whileInView` reveal had not fired, and
computed style confirmed it: `opacity: 0; transform: translateY(30px)`. The
JS measurement taken at the same moment reported correct line boxes, so the
markup was never in doubt.

This is the fourth time a `whileInView` fade has made a screenshot of this site
lie (blank FAQ, blank blog list, the phantom 702px gap on 2026-11-17, now
this). The working method: **scroll with real wheel events, not
`scrollIntoView`**, wait ~3s, and when a region looks empty read computed
opacity before believing it. A measurement that disagrees with the markup is
the measurement's problem until proven otherwise.

### Left open

- **`prerendered-bodies/project__catchbuddy.html` is non-deterministic across
  captures.** This run's recapture changed it without any source change: the
  section-nav's active item moved from "Hero" to "The Result" and a floating
  nav widget appeared, purely because the capture ended at a different scroll
  position. Reverted it rather than commit unrelated churn, so only
  `index.html` and `BioSection.tsx` are in the commit. Worth deciding whether
  the capture should park the scroll position before snapshotting — otherwise
  every run risks a spurious diff on this file.
- **Measure (line length) is still long in this section at desktop.** The lead
  paragraph runs ~95 characters per line at 1440px, against the 45-75 that
  reads comfortably. Left-aligning does not fix that; a `max-w-prose` on the
  text column would. Deliberately not done this run — one change per run, and
  centring was the defect that actually hurt.
- `/services` still says "we" twice under "designed and built by one person"
  (flagged by the 2026-11-19 RESEARCH run, still unfixed, copy is settled).
- The homepage FAQ is still `hidden md:block` — absent from the mobile layout.
  Still wants its own FINDABILITY run.

## 2026-11-26 — FLOW — the header's "Case Studies" link pointed at the page you were already on

Lens rotation: CRAFT ran 2026-11-24, RESEARCH 11-25, FINDABILITY 11-21, FLOW
11-20. Took FLOW. Picked up the item the 11-20 run left at the top of the queue:
**R1 as a credibility read** of a cold landing on `/project/herbalink`, now that
the hero actually renders. No referrer, phone first, because that is how most
visits to a `/project/*` route begin.

### The credibility questions, answered

Contrary to the worry in `docs/relationship-design-playbook.md`, a cold landing
does answer the basics:

| Question | What a stranger gets | Verdict |
|---|---|---|
| Who is this? | Header: 48px avatar, "Hiram Barsky", badge "Designer & Developer" | answered |
| What does he do? | The badge; plus `ROLE — Lead Product Designer` on the project | thin but answered |
| What do I do next? | Page ends Outcome → More Work (1 card) → inline contact form | answered |

So the relationship does not restart from zero on a case study. What is missing
is the playbook's **stage-2** question — "I believe you can think, but can you do
MY thing?" The affordance for that is the header's "Case Studies" link. It was
inert.

### The defect, measured on production before the fix

`NAV_LINKS` stores it as a bare `"#case-studies"`, meaning "that section of the
homepage". But `<Link to="#case-studies">` resolves a fragment against the
**current pathname**, so on every route but `/` it rendered
`href="/project/herbalink#case-studies"` — a self-link to an anchor that route
has no element for.

| measured on production, `/project/herbalink` | before |
|---|---|
| rendered nav href | `/project/herbalink#case-studies` |
| `getElementById('case-studies')` on that page | **null** |
| following the href | same HerbaLink page, **scrollY 0** |
| pages shipping the dead href | **66** (every route except `/`) |

**Why it survived every review:** left-click always worked. The `onClick`
preventDefaults and calls `navigate('/', { state: { scrollTo } })` itself, so the
handler masked the href. The people who hit the dead link were the ones who
cmd-clicked to keep the case study open while comparing work — precisely the
founder this link exists for — plus anyone copying the link, and every crawler.

### What changed

Three components, one script, no restyling.

- `useHeaderNavigation.tsx` — new `navHrefToUrl()`: a bare `#id` becomes `/#id`.
  `link.href` stays the bare `#id` everywhere else, because `handleLinkClick` and
  `isLinkActive` both key off that convention. Fixing the render site rather than
  the data is why the active-state and section-detection logic is untouched.
- `Navigation.tsx` and `MobileMenu.tsx` — both render `to={navHrefToUrl(link.href)}`.
- `scripts/check-internal-links.mjs` — **this is why nothing caught it.** The gate
  did `href.split("#")[0]` and validated only the path, so any href whose anchor
  does not exist on the target page passed as long as the page itself existed. It
  now indexes `id=`/`name=` per built page and checks the fragment too, including
  bare same-page ones.

### Proved the checker can fail before trusting it

Run against the **pre-fix** `dist/`: exits 1 and reports all 66, every one
`#case-studies`, no other dead anchor anywhere on the site — so the fix had no
collateral to clean up and the gate has no false positives to work around.
After the fix: `internal links: 67 pages, no dead links, no dead anchors.`

Gate: `npm run typecheck` clean. `npm run capture-bodies` → **67/67 routes, zero
failures**. `npm run build` EXIT:0, all five postbuild checks passing.

**Verified live** on commit `4fcdc38c`, 40s after push, fetched from production
rather than read off the local build: the rendered href is `/#case-studies` on
`/`, `/about`, `/services`, `/blog`, `/contact`, `/store`, `/project/herbalink`,
`/project/dae-search` and `/design-services/ux-ui-design`, and
`id="case-studies"` exists on the homepage.

### Left open — and the top item for the next FLOW run

**`/#case-studies` lands at the top of the homepage, then jumps 561px roughly
3.6 seconds later.** Measured on production right after this deploy, sampling
`window.scrollY` every 400ms on a cold load of `https://barskydesign.pro/#case-studies`:
`scrollY` is 0 through t=3200ms and is 561 at t=3600ms, with the target element
present in the DOM from t=0 (it is prerendered). The sequence appears to be:
the browser scrolls to the fragment natively on load, React hydration replaces
the tree and the position resets to 0, and `ScrollToTop`'s effect then fires
seconds later and scrolls. A visitor starts reading the hero and the page yanks
itself down mid-sentence, which is arguably worse than not scrolling at all.

This is **pre-existing, not caused by this change** — the footer's "Projects"
link has used `/#case-studies` all along, and this run only made the header
reach the same URL instead of a dead one. It was not fixed here because it is a
hydration/prerender interaction, not a link bug, and bolting it onto this commit
would have made both unreviewable. It is the completion of this journey and
should be the next FLOW run.

Also still open, unchanged:
- **`More Work` is still sequential, not relevant** (playbook P1). HerbaLink, a
  trust-and-booking marketplace, still hands off to DAE Search, enterprise data
  discovery.
- **ManuscriptRx's hero measures 0×0 on mobile** — carried over from 11-20, still
  its own run.
- **`id="false"` appears 4× in the built HTML** of a case study, from a boolean
  reaching an `id` prop. Harmless today, cosmetic, noted so it is not re-found.
- Still no analytics, so "this cost bookings" remains a hypothesis.

### Note on this run

A second agent committed to this repo (`ccbb03fb`, docs only) ten minutes into
this run. It did not touch these files, but it is the second time in four days —
the concurrency rule in the playbook is not hypothetical. Also: a stale
`vite preview --strictPort 4199` from the 11-25 run was still alive after 29
hours; `capture-bodies` reused it rather than failing, because the script probes
the port with curl before giving up, and it was serving the fresh `dist/`.
Killing it was refused by the permission classifier, so it is still running.

## 2026-11-26 (second run of the day) — TEN UI/UX IMPROVEMENTS — first run under the new terms

First run under the cadence Hiram set on 2026-11-26: twice daily, ten UI/UX
improvements per run, one push a day. Run on request rather than on the 21:00
trigger, so this is the day's push; the 21:00 run will find origin/main already
ahead and should treat its own ten as the next batch.

Lenses used: `bencium-innovative-ux-designer` (craft), `relationship-design`
(trust across a visit), `ux-writing` (interface copy), `ux-researcher`. Found by
measurement, not opinion: `contrast-walk.mjs`, `check:captions`,
`check-content-dates.mjs`, `check-internal-links.mjs`, and a scripted DOM sweep
at 375 / 768 / 1440 for zero-size images, overflow, tap targets, alt text and
partial opacity.

**Every line below was measured before and after on the built output, and
verified on production after the push (commits `ef0ccfc3`..`555adbef`).**

| # | Improvement | File(s) | Lens | Measured before → after | Live |
|---|---|---|---|---|---|
| 1 | Header "Designer & Developer" pill was below AA on every page | `shared/IdentityBadge.tsx` | craft | 4.47:1 → 5.80:1 (needs 4.5) | yes |
| 2 | Store "Sold by request…" note below AA | `store/ProductCard.tsx` | craft | 4.44:1 → passes | yes |
| 3 | ManuscriptRx hero image rendered at zero size on phones | `structured/CaseStudyHero.tsx` | craft | 0×0 → 720×240, scroller scrollWidth 740 vs client 375 | yes |
| 4 | Header hamburger under the touch minimum | `header/MobileMenu.tsx` | craft | 32×32 → 44×44 | yes |
| 5 | "Send message" submit button under the touch minimum | `contact/ContactForm.tsx` | craft | 40px → 44px tall | yes |
| 6 | Nine footer nav links below even WCAG 2.5.8's 24px floor | `Footer.tsx` | craft | 20px → 44px touch / 24px desktop | yes |
| 7 | Validation errors were visible but never announced | `ui/form.tsx` | ux-writing | 0 → 4 `role="alert"` nodes on empty submit | yes |
| 8 | Name and email could not be autofilled (WCAG 1.3.5) | `contact/ContactForm.tsx` | ux-writing | none → `autocomplete="name"` / `"email"` | yes |
| 9 | The site's only memory of a person never expired | `bounce-reduction/ScrollEngagement.tsx` | relationship-design | permanent flag → 30-day TTL, legacy values migrated | shipped, see caveat |
| 10 | "More Work" handed readers the next study in array order | `case-study/SingleCaseStudyPreview.tsx` | relationship-design | HerbaLink → DAE Search → HerbaLink → CatchBuddy | yes |

Contrast overall: **16 failing samples across 6 routes and 2 widths → 0.**
`check:contrast` now prints "No text box fails AA against its real painted
background."

Gate: `npm run typecheck` clean. `npm run capture-bodies` 67/67 routes, zero
failures. `npm run build` EXIT:0 with all five postbuild checks passing.

### Two findings discarded as false positives rather than shipped

Recording these because both looked like real bugs and a less careful run would
have "fixed" them:

- **The skip link is fine.** It measured 1×1 with `clip: rect(0,0,0,0)` even
  while focused, which reads as a WCAG 2.4.7 failure. It was a test artifact:
  `document.activeElement` was the link but `sk.matches(':focus')` was false
  because the browser pane did not hold document focus. With real focus it
  becomes 155×20, fixed, `clip: auto` — exactly as intended.
- **There are no `id="false"` attributes.** A grep for `id="false"` reported 28
  across the site. It was matching inside `aria-invalid="false"`.

### Flagged, not fixed

- **The scroll engagement prompt does not fire at all on the homepage**, so
  improvement 9 is a correct change to currently dormant code and its effect is
  not observable live. With the key cleared entirely, a full-height scroll of
  `/` never writes `engagement-shown`. One cause is visible in the source:
  the suppression branch calls `getElementById("hero")` and the homepage's
  first section is `id="intro"`, so that branch has never run. Deliberately not
  resurrected — making a popup start appearing is a visible behaviour change
  nobody asked for. Needs Hiram, or its own run with his say-so.
- **Nine blog posts have no `coverCaption`** and `check:captions` exits 1 on
  them. Looked at the images rather than writing to the filenames: they are
  decorative stock photography — a close-up of syntax-highlighted SVG, an
  abstract building facade, a person typing at a laptop. The checker asks for a
  caption that "says something the picture alone does not", and for a stock
  photo that is filler by definition. The real fix is better images, which is
  Hiram's media call. Not padded into this run's ten.
- **Six routes declare a `modified` date older than their last content commit**
  (five at 2026-09-13, one at 2026-09-21, all touched 2026-11-25). It feeds
  `dateModified` and sitemap `lastmod` but renders nowhere, so it is content
  integrity rather than UI/UX and was left for a findability run.
- **`/#case-studies` still lands at the top of the homepage and jumps 561px
  ~3.6s later** — logged in full in this run's earlier FLOW entry. Unchanged.

## 2026-11-26 (follow-up) — FLOW — the engagement prompt has never once appeared

Hiram asked for the dormant prompt flagged earlier today to be fixed.

### Why it never fired

The `#hero` lookup found earlier was real but **downstream of the actual
cause**: `LazyScrollEngagement` was imported into `HomepageLayout` and never
placed in the tree. The component never mounted, so none of its logic — the
prompt, the scroll maths, the localStorage memory — has ever run on this site.
The `#hero` bug would have bitten the moment it did: the homepage's first
section is `#intro`, and `#hero` exists only on case-study pages.

Worth recording separately: **`FloatingConsultationBubble` has the same dead
`#hero` lookup**, and it *is* rendered. Its `setIsVisible` sits inside
`if (heroSection && contactSection)`, so it has never been called and the
bubble has never shown either. Left dark on purpose — switching on a second
floating CTA is a product decision, not a bug fix. Flagged for Hiram.

### What changed

- **Rendered it.** One line in `HomepageLayout`.
- **Replaced the copied geometry with a DOM query.** The prompt now asks
  whether `[data-consultation-bubble]` is on screen instead of re-deriving the
  bubble's rule from `#hero`. A query against what is rendered cannot drift the
  way a duplicated rule did, and it starts coordinating automatically if the
  bubble is ever enabled.
- **Trigger window.** Past 60% scroll, which on this page is the bio section at
  roughly 60–67% — after the work, before the contact form at 71%. Measured
  section positions at 375px: intro 0%, case-studies 8%, current-projects 32%,
  adventures 51%, bio 64%, **contact 71%**, blog 77%, faq 87%. It does not fire
  while contact is in view and steps aside when the reader reaches it.
- **Position.** Was `bottom-4`, directly beneath the scroll-to-top button
  (`fixed bottom-6 right-6 z-50`), which would have punched through the card at
  a higher z-index. Now `bottom-20` plus a safe-area inset; measured clear.
- **Accessibility and copy.** `<aside>` with an accessible name rather than an
  anonymous div; Escape dismisses; a 44×44 close button alongside "Not now";
  reduced motion honoured on both the entrance and the scroll-to-contact.
  "Get Started" / "Maybe Later" → "Tell me about it" / "Not now", matching the
  card's own sentence.
- **Left out:** the always-on scroll progress bar this component also renders.
  It has never been visible and nobody asked for a second piece of chrome.

### The part that would have hurt: it was baked into the static HTML

`capture-prerendered-bodies` walks every page to the bottom and back, which is
exactly the gesture that triggers this card. The first capture after rendering
it wrote the prompt into `prerendered-bodies/index.html` — **every visitor
would have been served that card in the static HTML on load**, before any
scrolling and regardless of the 30-day suppression that is the entire point of
it. Caught by grepping the snapshot, not by any gate.

Transient overlays now mark themselves `data-transient` and are stripped before
the snapshot is written. Declarative on purpose: the next scroll-triggered
overlay anyone adds is covered without touching the script. Capture now reports
`stripped 1 transient overlay(s)`, and the prompt appears in **zero** of 67
prerendered bodies and zero built pages.

### Verified, at 375×812 on production (commit `1cf1e38f`)

| case | result |
|---|---|
| fresh load, no scroll | not shown |
| contact section in view | not shown |
| 63% scroll | **shown**, 343×158, opacity 1, clear of the scroll-to-top button |
| scrolled on to 75%, contact in view | hides itself |
| Escape | dismisses, does not return that visit |
| flag 5 days old | stays quiet |
| flag 31 days old | shown again, clock restarts |
| 1440×900 | bottom-right, 320px wide, no overlap |
| live static HTML | 0 occurrences |

Gate: `npm run typecheck` clean, `capture-bodies` 67/67 with zero failures,
`npm run build` EXIT:0 with all five postbuild checks passing. Bundle hash on
production matches the local build.

This also closes the caveat on improvement 9 from the run above: the 30-day TTL
is now verified end to end on production, not just as code.

### Still open

- **The consultation bubble is still dark** for the `#hero` reason above. One
  line to fix; needs Hiram's word, because it makes a second floating CTA
  appear.
- The nine missing blog cover captions, the six stale `modified` dates, and the
  `/#case-studies` 3.6s scroll jump are all unchanged from the entries above.

## 2026-11-26 (run 2 of 2, evening) — TWELVE UI/UX IMPROVEMENTS — pushed and verified live

Second run of the day under the 2026-11-26 terms, so this is the run that
pushes. The day's first run had already pushed its own ten
(`ef0ccfc3`..`555adbef`) plus the engagement-prompt follow-up, so
`git log origin/main..HEAD` was empty at the start — nothing was left waiting
and nothing needed rescuing. Twelve shipped here, in `0b3495d5`..`fd60c2f6`.

**No dead runs to report.** `list_task_runs` shows the last four runs all
succeeded with real summaries and matching commits in the repo.

Lenses: `bencium-innovative-ux-designer` (craft, critique-then-fix),
`ux-review` (heuristics, WCAG, interaction states), `ux-writing` (interface
copy), `relationship-design` (what a cold arrival gets). Found by measurement:
a scripted DOM sweep over 12 routes at 375 / 768 / 1440 for overflow, tap
targets, zero-size images, upscaling, heading order, unnamed controls and
clipped text; a keyboard walk of the contact page and the mobile menu; a
reduced-motion pass; `check:contrast`, `check-content-dates.mjs`,
`check-internal-links.mjs`.

| # | Improvement | File(s) | Lens | Measured before → after | Live |
|---|---|---|---|---|---|
| 1 | The hidden homepage header was invisible but still clickable at ≥768px | `Header.tsx` | ux-review | `elementFromPoint` at top-centre returned a nav-link (1440) and "Open navigation menu" (768), 2 header hit-targets → header off-screen at `top:-97`, **0** hit-targets, 0 tab stops | yes |
| 2 | Escape did nothing to the open mobile menu | `header/MobileMenu.tsx` | ux-review | Escape left `aria-expanded="true"`, panel on screen → closes, focus back on the toggle | yes |
| 3 | Keyboard focus walked out of the open menu into the page it covers | `header/MobileMenu.tsx` | ux-review | 12 Tabs reached "See My Work", "Book a Call", a case-study link, all behind the panel → cycles Close → 6 links → Close, 0 escapes | yes |
| 4 | The page scrolled behind the open menu | `header/MobileMenu.tsx` | craft | document `overflow-y: auto` while open, 600px wheel moved the page → locked at scrollY 3000, restored on close | yes |
| 5 | The panel claimed `role="menu"` over plain links | `header/MobileMenu.tsx` | ux-review | `role="menu"` with zero `menuitem` children and no arrow-key support → role dropped, `<nav aria-label="Site navigation">` | yes |
| 6 | Dead URLs silently teleported you to the homepage | `pages/NotFound.tsx` (new), `App.tsx` | relationship-design | `<Navigate to="/" replace />` — homepage, no explanation, back button stuck on the dead URL → own page, URL kept, 4 exits at 90–110px | yes |
| 7 | Three "Read More" links under the touch minimum | `blog/BlogPreview.tsx` | craft | 96×**20** (WCAG 2.5.8 floor is 24, this site's own standard is 44) → 96×**44** at 375px, 106×44 at 1440px, text unmoved | yes |
| 8 | "View All Posts" was a `<button>` inside an `<a>` | `blog/BlogPreview.tsx` | ux-review | both tabbable: **2 tab stops for one action**, announced "link, button" → 1 anchor, 343×48 at 375px, no nested button | yes |
| 9 | Four labels for "open the live product" | `project/ProjectActionsCompact.tsx`, `case-study/SingleCaseStudyPreview.tsx` | ux-writing | "View live" / "Visit Live Site" / "Visit Site" / "View Live Project", two of them on one page → "View live" everywhere | yes |
| 10 | Live-product links opened a new tab without saying so | `ProjectActionsCompact.tsx`, `SingleCaseStudyPreview.tsx`, `home/CaseStudyFeature.tsx` | ux-writing | 3 `target="_blank"` links, 0 notices, while `ShippedProductsSection` already had the pattern → all 3 carry the same sr-only " (opens in a new tab)" | yes |
| 11 | The HerbaLink link was plain `http://` | `data/structuredCaseStudies.ts` | craft | `http://herbalink.live` → 301 → `https://herbalink.live/`; the site's only `http://` product link → `https://` direct, 0 extra hops | yes |
| 12 | The 404 page wore the homepage's title | `pages/NotFound.tsx` | ux-writing | production returned 404 with `<title>Hiram Barsky — Product Designer & Front-End Developer</title>` → "Page not found — Barsky Design" | yes |

### Verified on production, not just built

Bundle `index-BmZpKm_X.js` confirmed live before testing. At 375×812 and
1440×900 against https://barskydesign.pro:

| check | result |
|---|---|
| header hit-targets at top of `/` (768, 1440) | 0, header at `top:-97` |
| mobile menu: scroll lock | held at 3000 through a 600px wheel |
| mobile menu: 9 Tabs | 0 escapes, cycles back to Close |
| mobile menu: Escape | `aria-expanded="false"`, panel removed, focus on the toggle |
| `/a-stale-link-from-2024` | HTTP **404**, URL kept, title "Page not found — Barsky Design", one `noindex, follow`, h1 "That page isn't here", exits `/#case-studies` `/services` `/blog` `/contact` |
| "Read More" heights | 44, 44, 44 |
| "View All Posts" | 48px, no nested button |
| homepage "View live" links | 2, both carry the new-tab notice |
| `/project/herbalink` outbound | `https://herbalink.live` and `https://catchbuddy.fit`, both "View live (opens in a new tab)"; no "Visit Live Site", no `http://herbalink` |

Gate: `npm run typecheck` EXIT 0 (both projects). `npm run capture-bodies`
**67/67**, zero failures. `npm run build` EXIT 0, all five postbuild checks
passing. `check:contrast` still clean on all 7 routes × 2 widths.

The snapshot diff was checked by token rather than by eye: 71 lines across 67
files, and the only strings that left `prerendered-bodies/` were
`md:translate-y-0`, `Visit`, `sm:inline`, `sm:hidden` and
`http://herbalink.live`. No prose moved — `check-prose-integrity` confirms 49
post bodies still match source. Nothing transient was baked in.

A first pass at 12 added `<meta name="robots" content="noindex, follow">`
alongside the title and shipped **two identical robots metas** — the shell
injects one for every path that reaches this page. Harmless as directives,
but `inject-seo-html.ts` carries a comment about the last time two robots
tags coexisted here and the permissive one won, so the redundant one came
straight back out rather than being left to be rediscovered.

### Three findings discarded rather than shipped

All three looked real on the measurement and would have padded the run:

- **`/project/splittime` has a zero-height hero image (`Dashboard1st.png` at
  295×0, 552×0) and two buttons with no accessible name.** The route still
  builds locally but **301s on production** and is absent from the sitemap, so
  nobody can reach it. Fixing it would have been three log lines of nothing.
- **Dozens of "clipped text" hits** — `scrollHeight` over `clientHeight` with
  `overflow: hidden`. Every one checked was a deliberate `line-clamp` on a blog
  excerpt (72/144 is three lines of six) or an `sr-only` span measuring 1px.
- **A homepage `h1 → h3` heading skip**, reported at all three widths. The h2
  between them ("Designing complex products into simpler experiences.") exists;
  the sweep's visibility filter rejected it mid scroll-reveal, when its opacity
  was under 0.05. A heading walk with the animation settled shows a clean
  H1 → H2 → H3.

### Measured and found better than the log claimed

- **`/#case-studies` no longer jumps 561px after 3.6s.** That entry has been
  carried in this log since 2026-11-16. Measured now at 375px: lands at
  scrollY 1171, settles at 1256 by ~840ms, and holds for the next five
  seconds. An 85px correction inside one second, ending with the section 105px
  from the top against an 89px header. Not worth a change; the open item is
  closed.
- **Reduced motion is clean.** Under `prefers-reduced-motion: reduce` the
  homepage has zero elements with a running animation over 0.1s.
- **Focus rings are clean.** 29 Tab stops through `/contact`, every one with a
  visible outline or box-shadow.

### Still open

- **The consultation bubble is still dark** (`FloatingConsultationBubble`'s
  `#hero` lookup). Unchanged from this morning — it needs Hiram, because
  fixing it makes a second floating CTA appear.
- **Nine blog posts have no `coverCaption`** and `check:captions` exits 1.
  Unchanged: the images are decorative stock, and the real fix is better
  images, which is Hiram's media call.
- **Six routes declare a `modified` date older than their last content
  commit.** Unchanged — it renders nowhere, so it is a findability item.
- **FLAGGED, needs Hiram** — the not-found page is a good place for the
  "what I don't do" line from `docs/relationship-design-playbook.md`, and the
  slot is now designed and empty. Not written here, because the content is one
  of the three facts a run must never invent.

## 2026-11-26 (run 3 of 2, off-schedule) — SHIPPED NOTHING — collision stand-down

**No dead runs to report.** The day's two scheduled runs both shipped and both
left summaries and matching commits: ten in `ef0ccfc3`..`555adbef` plus the
engagement-prompt follow-up, then twelve in `0b3495d5`..`fd60c2f6`. 22
improvements, all pushed, `HEAD` == `origin/main` == `59612aba`.

**This run shipped nothing on purpose.** It stood down under the
no-concurrent-agent rule, which is the one rule in the task file with two
prior incidents behind it. All three signals were live at 22:38 EST:

| Signal | Evidence |
|---|---|
| Session | `local_b6723708`, `isRunning: true`, same `scheduledTaskId`, started 14:46 EST, last activity 22:42:35 EST |
| Process | PID 60008, `npm run capture-bodies`, started 22:34:35, finished ~22:40 |
| Tree | 72 insertions uncommitted across two files, not this run's |

Shipping ten on top of that would have raced a live agent's edits in files
this run would likely have touched, and would have put the day at 32 changes
against terms of 20.

### Why there was a third run at all

The cron is `0 9,21 * * *` and the 21:00 run finished at 21:50 EST; this one
fired at 22:38. Only one task targets this repo, so the cadence config is
fine — **the sessions are the problem: they do not terminate.** `b6723708`
had been running eight hours; the run before it, `ae8d732a`, ran **29 hours**
(2026-11-25 09:11 → 2026-11-26 14:57). The scheduler keeps firing into
sessions that never ended, which is how two agents end up in this repo at
once. Hiram approved stopping it, so `b6723708`'s turn was stopped and its
orphaned `vite preview --strictPort 4199` (up 1h11m) was killed — that
preview would otherwise have blocked the next run's `capture-bodies`.

### Left in the tree on purpose — read this before working here

`FloatingConsultationBubble.tsx` and `ScrollEngagement.tsx` are **still
modified and uncommitted.** This is `b6723708`'s work and it was NOT reverted.
A copy is at
`/private/tmp/claude-501/-Users-hirambarsky-Documents/09bfdc3d-304b-4d7f-b42b-a498d116ad7c/scratchpad/orphaned-work-2026-11-26-2242.patch`
(182 lines; the scratchpad is cleared on reboot, so the working tree is the
real copy).

It is the fix for the item the run above left under "Still open" as needing
Hiram: the bubble looked up `#hero`, an id this homepage does not have, so it
was never visible. The patch points it at `#intro`, adds `useReducedMotion`,
and adds an `engagement-prompt` event so the bubble yields to
`ScrollEngagement`'s prompt — which is what made this "needs Hiram" in the
first place, because fixing the lookup alone puts two floating CTAs on screen.

**It never passed the ship gate** — no `typecheck`, no build, never verified.
Do not assume it is good. The next run should either finish it through the
gate or discard it deliberately, not sweep it into an unrelated commit.

## 2026-11-26 (run 3, continued) — THE ORPHANED BUBBLE PATCH, FINISHED THROUGH THE GATE

Hiram said finish it. The stand-down above left `b6723708`'s work uncommitted;
this took it through the ship gate it never reached, and the diagnosis in it
held up under checking.

**Verified the premise first, rather than trusting the patch's own comment.**
`id="intro"` is `HomepageLayout.tsx:41` and `id="contact"` is line 80;
`id="hero"` exists **only** in `case-study/structured/CaseStudyHero.tsx`, a
different route. So the original `getElementById("hero")` could never resolve
on `/`, the `introSection && contactSection` guard never passed, `setIsVisible`
was never called, and the homepage's standing CTA was dark. Confirmed.

| # | Improvement | File(s) | Lens | Measured before → after | Live |
|---|---|---|---|---|---|
| 1 | The consultation bubble was dark on every visit, and turning it on needed the prompt handoff to exist first | `FloatingConsultationBubble.tsx`, `bounce-reduction/ScrollEngagement.tsx` | craft + relationship-design | `#hero` never resolved → **0** sightings at any scroll position; now 222×44 at 375px / 254×44 at 1440px once past `#intro`, hidden at top, hidden while `#contact` is in view, and it stands down while the one-time prompt is up | **yes** |
| 2 | The admin CTA inventory still named the old title-case label | `export/extractors/global.ts` | ux-writing | `"Book A Free Consultation"` in the export's cta list vs `"Book a free consultation"` on the button → both sentence case, 0 title-case left in `src/` | n/a (admin route, not prerendered) |

### Gate

`npm run typecheck` exit 0 (both projects). `npm run build` exit 0 three times
— 67 routes, no dead links, no dead anchors, 49 post bodies match source,
nothing shipped at opacity 0. `npm run capture-bodies` 67/67, exit 0.

**`capture-bodies` printed "stripped 1 transient overlay(s)".** That one line is
double proof: the bubble now *renders* (it never did before, so nothing was
there to strip), and `data-transient` keeps it out of the snapshot —
`capture-prerendered-bodies.ts:189` removes `[data-transient]`.
`prerendered-bodies/` came back **byte-identical**, and
`grep -c 'Book a free consultation' dist/index.html` is **0**. A scroll-only
overlay is not in the HTML every visitor receives.

### Measured in a real browser, not reasoned about

Chrome via `chromium.launch({ channel: 'chrome' })` against
`node scripts/_srv.mjs` on 4197 — the incantation `59612aba` recorded, which
saved this run the three failed launches that one spent.

- **Full designed cycle** (1440×900, reduced motion): hidden at top → visible
  15–45% → prompt fires at 60–65% with the bubble correctly **hidden** →
  `#contact` in view 70–80%, bubble hidden → bubble returns 90–100%.
- **Handoff contract, both viewports**: past `#intro` the bubble is up;
  `engagement-prompt{detail:true}` hides it; `{detail:false}` brings it back.
  Tested by dispatching the event directly, because the prompt's own 60%/TTL
  conditions do not reproduce reliably in a scripted scroll.
- **Touch target**: 222×44 and 254×44 settled — over the 44px floor. First pass
  reported 25px and 4px; those were reads taken **mid-spring**, which the
  reduced-motion column disproved. Re-measured after polling for a stable box.
- **No fixed-overlay collision** at 375 / 768 / 1440. The one overlap the sweep
  flagged is Sonner's empty toast `<ol>` at `z-[100]`, which carries
  `pointer-events: none` — `elementFromPoint` at top-centre returns the page,
  not the list. Not a finding.

### Two of this run's own assertions were wrong, and the code was right

Worth writing down, because both would have read as regressions:
- *"bubble still visible at the bottom"* — `#contact` is **6th of 8** sections;
  `#blog` and `#faq` follow it. Visible at 100% scroll is the designed rule.
- *"bubble and prompt both visible"* — the boxes were `1x0` and `21x4`: an exit
  transition caught in flight, not a steady state. Gone under reduced motion.

A test that fails teaches nothing until you check whether the test is the thing
that is wrong. See [[feedback_verify_the_checker_not_just_the_code]].

### Still open

- Unchanged from the run above: nine blog posts with no `coverCaption`
  (`check:captions` exits 1, Hiram's media call), six routes whose `modified`
  date predates their last content commit, and the FLAGGED "what I don't do"
  slot on the not-found page.
- `StructuredCaseStudyLayout.tsx:54` offers a `#hero` anchor and
  `CaseStudyHero.tsx:238` declares `id="hero"` — those two do match. Noted only
  because this run was in the neighbourhood; not inspected further.

### Verified on production

Live bundle `index-HOSNYtV_.js`, byte-identical in name to the local build, up
60s after the push. `grep -c 'Book a free consultation'` is **0** against
`https://barskydesign.pro/` (the static HTML) and **1** against the bundle —
the CTA ships as behaviour, not as markup.

Chrome against `https://barskydesign.pro`, 1440x900 with
`prefers-reduced-motion: reduce`:

| scroll | bubble | prompt | #contact in view |
|---|---|---|---|
| 0% | no | no | false |
| 15 / 30 / 45% | **254x44** | no | false |
| 60% | no | **YES** | false |
| 70 / 80% | no | no | **true** |
| 90 / 100% | **254x44** | no | false |

Handoff re-checked live at 375x812 and 1440x900: bubble up past `#intro`,
hidden on `engagement-prompt{detail:true}`, back on `{detail:false}`.
Screenshots at both widths show it legible in the bottom-left with the
scroll-to-top button clear in the bottom-right -- no collision.

---

## 2026-11-26, late run — one service taxonomy (Hiram's call, live)

Fifth firing of `barskydesign-auto-improve` on a two-slot day. Mandate A was
already done by sibling session `09bfdc3d` (it owned the repo and pushed
through `243ee232`), so this run did growth diagnostics instead, found the
problem below, and Hiram chose **consolidate** when asked.

### Problem (measured, not assumed)

Two parallel service hierarchies with nothing separating them:

| taxonomy | pages | renderer | data |
|---|---|---|---|
| `/services/*` | ai-product-design, design-systems, ux-strategy-research, prototype-to-ship | `ServiceLongform` | `servicesDetail.ts` |
| `/design-services/*` | ux-ui-design, mobile-app-design, web-development | `ServiceDetail` | `serviceContent.ts` |

`web-development` sat under design-services while `prototype-to-ship`, which
also ships a React front end, sat under services. All canonicals were
self-referential, so search engines saw seven independent pages carrying two
duplicate-intent pairs:

- `/services` vs `/design-services/ux-ui-design` — both "research to a working
  front end from one person"
- `/services/prototype-to-ship` vs `/design-services/web-development` — both
  "React built by the person who designed it"

That splits relevance across a commercial surface only 18 pages wide, against
49 blog posts.

### Why moved, not merged

All three `/design-services/*` pages measured **769-930 words over six
sections** — none was thin content standing in for a duplicate. Redirecting
them into the hub would have unpublished roughly 2,500 words of Hiram's prose.
Slugs were left identical and only the prefix changed, so each old URL maps
one-to-one and the diff is a single variable.

Residual and deliberately untouched: `prototype-to-ship` and `web-development`
still make a similar promise. They are siblings in one taxonomy now rather than
rival hierarchies; differentiating settled prose is an editorial call.

### Ship gate

`npm run typecheck` exit 0. `npm run build` exit 0. First build caught what I
had missed — three internal links still pointing at the old paths inside the
`/services` snapshot, and the three moved pages shipping **head-only** with no
captured body. `npm run capture-bodies` → 67/67; rebuild → 67 with bodies, 0
head-only, no dead links, no links pointing at a redirect, 49 post bodies
matching source, nothing at opacity 0. `check:contrast` exit 0.
`check:captions` still exits 1 — all failures cite `src/data/blogData.ts`,
untouched here, Hiram's standing media call.

### Verified on production

Deployed ~45s after push (`4f2ea65a`).

| check | result |
|---|---|
| `/services/{ux-ui-design,mobile-app-design,web-development}` | 200, self-referential canonical, 2216 / 2048 / 2054 words |
| titles | unchanged from the old URLs |
| `/design-services/*` (3) | **single-hop 301** to the matching `/services/*` |
| legacy `/ux-ui-design`, `/mobile-app-design`, `/web-development` | **single-hop 301** straight to `/services/*` — retargeted so they don't chain through a second hop |
| live sitemap | 67 URLs, **all 200**, 8 service URLs all under `/services/*`, zero `design-services` |
| live `llms.txt` | zero `design-services` refs |

Redirect statuses read without `curl -L`, so these are first-hop responses.

### Still open

- `/project/business-management` is 200, `index, follow` and in the sitemap
  while the guardrails call it retired. Not touched — needs Hiram's answer on
  whether "retired" meant the product or the page.
- The 49:18 post-to-commercial ratio is unchanged and remains the ceiling.

---

## 2026-11-27, same session — differentiating the two sibling service pages

Follow-on to the consolidation above. Hiram's call: **differentiate** rather
than leave `/services/prototype-to-ship` and `/services/web-development`
competing. Shipped and verified live.

### The overlap, precisely

After consolidation both pages led on the same claim — React and TypeScript
built by the person who designed it — so both answered "who builds my React
front end". The sharpest single collision was one sentence in
web-development's "who this suits":

> "...founders who need one person to take a product from a design to something
> running on a domain."

That is a verbatim description of prototype-to-ship.

### The split, taken from what was already on the pages

Not a new offering — the distinction was latent in the bodies and this re-aims
the copy onto it:

| page | buyer situation | keeps |
|---|---|---|
| `prototype-to-ship` | nothing exists yet, wants a live v1 | the no-handoff hook, now framed as time-boxed and hard-scoped |
| `web-development` | finished design, shipped product, or inherited codebase | thin backend, deploy pipeline, tested access rules, prerendering, security headers |

Six strings changed across `seoData.ts`, `servicesDetail.ts` and
`serviceContent.ts`. The six-to-twelve-week window in prototype-to-ship's new
`metaDescription` and `definition` was already in its own `shape` field, so no
new claim was introduced. Each page now sends the wrong-fit reader to the other.

Cross-references are prose, not links: `ServiceDetail` renders section bodies as
plain paragraphs, and adding a link slot to the type for two sentences is more
machinery than the gain justifies.

### Ship gate

`npm run typecheck` exit 0. `npm run build` exit 0. Visible copy changed, so
`npm run capture-bodies` → 67/67, then rebuild → 67 with bodies, 0 head-only,
no dead links, no dead anchors, 49 post bodies matching source, nothing at
opacity 0. `check:contrast` exit 0. `check:captions` still exit 1 — every
failure cites `src/data/blogData.ts`, untouched, Hiram's standing media call.

Killed an orphaned `vite preview --strictPort 4199` left over from the earlier
capture before running this one, rather than letting it serve a stale build.

### Verified on production (`b17af640`)

| check | result |
|---|---|
| meta descriptions | share no phrasing; different buyer situations |
| web-dev → prototype-to-ship pointer | present |
| prototype-to-ship → web-dev pointer | present |
| old overlapping lead on web-development | **gone** (0 occurrences of both phrases) |
| both pages | 200, self-referential canonicals |

### Flagged, not fixed

**Voice split.** `prototype-to-ship` says "we" and "the studio"; every
neighbouring service page says "I". On a one-person site, inside one taxonomy,
that reads as two different businesses. It is a real inconsistency and a wider
editorial call than this change — worth a decision.

Still open from the previous entry: `/project/business-management` indexed
while the guardrails call it retired, and the 49:18 post-to-commercial ratio.

---

## 2026-11-27, same session — one voice across the service pages

Hiram's call on the flag raised in the previous entry. Shipped and verified live
(`c827a544`).

### Scope was wider than the flag

I raised this against `prototype-to-ship`. Checking before editing, **all four**
`/services/:slug` longform pages said "we", "us" and "the studio" — 26
word-bounded hits across ai-product-design, design-systems,
ux-strategy-research and prototype-to-ship — while the three ServiceDetail
pages beside them say "I" throughout. The split was `servicesDetail.ts` vs
`serviceContent.ts`, not one page. Fixing only the page that got noticed would
have relocated the inconsistency instead of removing it, so all 18 self-
referring passages were rewritten.

### The five FAQ questions are deliberately still plural

> "Do we get code we can maintain, or a throwaway prototype?"
> "What if we already have engineers?"
> "Do we need a design system yet?"
> "Can you work with what we already have?"
> "Do you need our model to be finished first?"

These are in the **buyer's** voice. Rewriting them to "I" would make the
prospect sound like a sole trader and break the conceit the FAQ format rests
on. Six word-bounded plural pronouns remain in the file and all six sit inside
those five questions — verified by count, not by eye.

### Two passages needed more than a pronoun swap

| was | now |
|---|---|
| "which is the point of the studio" | "which is the whole point" |
| "the check worth making on any studio claiming this" | "...on anyone claiming this" |

No claim, scope, timeline or price changed. Voice only.

### Ship gate

`npm run typecheck` exit 0, `npm run build` exit 0. Visible copy changed, so
`capture-bodies` → 67/67, rebuild → 67 with bodies, 0 head-only, no dead links,
49 post bodies matching source, nothing at opacity 0. `check:contrast` exit 0.
`check:captions` exit 1, all failures in `src/data/blogData.ts`, untouched.

The services **hub** body also changed and was missed in the first bodies
commit — it renders each service's blurb, and prototype-to-ship's blurb carried
the rewritten line. Caught by `git status`, committed in `c827a544`.

### Verified on production — all 7 service pages

| page | sentences containing "we" | of those, buyer questions | "studio" |
|---|---|---|---|
| ai-product-design | 0 | 0 | 0 |
| design-systems | 1 | 1 | 0 |
| ux-strategy-research | 1 | 1 | 0 |
| prototype-to-ship | 2 | 2 | 0 |
| ux-ui-design / mobile-app-design / web-development | 0 | 0 | 0 |

Every remaining instance is a buyer-voice question. Hub blurb live as "I don't
hand off a static file". All 8 service URLs return 200.

### Still open

- `/project/business-management` is 200, `index, follow` and in the sitemap
  while the guardrails call it retired. Needs Hiram's answer.
- The 49:18 post-to-commercial ratio, unchanged, and the ceiling on everything
  else.

## 2026-11-27, morning run — the links that never rendered, and the promises finished

**Step 0 — no dead run to report.** `list_task_runs` shows three runs completed
overnight (`ae3745e6` 03:54–05:35Z, `141113e8` 03:38–04:05Z, and `42c303d1`
which correctly stood down on a collision and shipped nothing by design). All
three left commits and log entries. One older run of this task id shows
"Stopped mid-step" (`b6723708`, 2026-11-26 19:46Z → 11-27 03:44Z, eight hours
under the task's previous "every 2 days" title) — that is the
never-terminating-run failure mode, not a permission-blocked no-op, and the work
it was doing was finished by the runs after it.

This is the **morning** slot (started 14:11Z = 09:11 ET). Committed locally,
**not pushed**, per the run schedule. Tree was clean at start, `pgrep -f 'vite
preview'` empty, `lsof -ti:4199` clear, no concurrent agent in the repo.

### 1–6. The six flagged closing promises are finished

Authorised by Hiram 2026-11-26; brief is open item 2 under `2026-11-25` in
`docs/research-log.md`. Six posts ended by naming a case study that 301s away.

- **Recast → linked.** `recastvid.com` returned **200 on 2026-11-27**. It never
  needed guessing: it was already linked from another post in `blogData.ts` and
  listed in `public/llms.txt` line 91. Same markup convention as the other six.
- **BZ Essentials ×2, Gold2Crypto, ManuscriptRx → reworded.** Promise dropped,
  every claim the sentence already made kept. Nothing cut.
- **Investor Loan → reworded only.** No link, no route, nothing re-added to any
  list. The 2026-09-14 decision is untouched; verified in the rendered DOM that
  the page carries **0** links matching `investor-loan`.

### 7. The defect that was hiding behind those six

Chasing the closings surfaced something larger. **Ten links across nine
paragraphs were written in markdown — `[text](/path)` — inside content injected
with `dangerouslySetInnerHTML` and never passed through a markdown parser.** So
eight live posts printed the raw brackets as body text.

**Confirmed on production before touching anything**, not just locally:

```
/blog/ai-ate-the-junior-job        ](/case-studies/nudgeme)
/blog/designers-shipping-ai-code   ](/case-studies/nudgeme) ](/case-studies/ring-rival)
/blog/trust-is-a-design-material   ](/case-studies/dae-search)
```

**Why both existing gates were blind to it.** `check-internal-links` could not
see them because they were never `<a>` elements. `check-prose-integrity` could
not either, and this is the interesting part: source and snapshot *agreed*. Both
were wrong in the same way, so a gate that compares them to each other has
nothing to report. A third of the destinations did not exist either.

Fixed per destination, each verified 200 on 2026-11-27 — never by pattern:

| was | now |
|---|---|
| `/case-studies/fire-lion` ×2 | `https://firelion.me` |
| `/case-studies/ring-rival` ×1 | `https://ringrival.today` |
| `/case-studies/dae-search` ×1 | `/project/dae-search` (200) |
| `/services` ×1 | `/services` |
| `/case-studies/nudgeme` ×4 | **unwrapped to plain text** — 301s to `/`, no public URL |
| `/services#roi-calculator` ×1 | **unwrapped to plain text** — see below |

The unwraps keep every word, which is the treatment commit `c15f7d2f` already
established here for dead `/project/*` links.

**The anchor gate earned its keep.** `/services#roi-calculator` passed the
dead-link check and failed the dead-*anchor* check: `/services` has no such id,
and there is no ROI calculator anywhere in this repo. So the post's claim "I
eventually built a little calculator for it" points at nothing. Unwrapped, words
intact — whether the claim itself is still true is Hiram's to say, not this
loop's to rewrite. Flagged.

### 8. Fire Lion's blurb — and a correction to this log

The 2026-11-25 entry queued this as "wrong on controls — tap/release, not hold".
**That was wrong and I did not ship it.** `FireLionGame.tsx:4711` draws
`'HOLD TO FLY UP'` / `'Press and hold anywhere on the screen'`, so "Hold to fly"
was correct and stays. Read from the game's own source today, per
`feedback_known_bug_is_not_fixed_bug` — a note is not evidence, including a note
this log wrote.

The real defect was the undersell: the blurb headlined localStorage persistence
("score that survives a refresh"), the weakest thing the game has, and omitted
the word-spelling evolution that is its hook (`FireLionShareCard.tsx` renders
`WORDS SPELLED`, `BEST SPELL`, `I evolved to ${stageName}`). Now:
"Canvas arcade game. Hold to fly, spell words mid-flight to evolve, procedural
obstacles."

### 9. Twenty stale `dateModified` values (technical SEO)

`check-content-dates` flagged six routes where git was newer than the declared
date. Its own header says a flagged route means "look at the commit", not "bump
the date" — so I looked. All six are posts whose closing paragraph was rewritten
on **2026-11-25**: visible copy, so they do not belong in `STYLE_ONLY` beside
the unwrap-only commits. They had been telling Google the content had not moved
since September.

Bumped those six to 2026-11-25 and the fourteen changed today to 2026-11-27.
These feed `BlogPosting.dateModified` and the sitemap `<lastmod>`, so
`public/sitemap.xml` moved with them. Checker now reports **51 routes, 0 stale**.

### 10. A confidentiality exposure, flagged not fixed

Auditing `public/llms.txt` for the AEO surface (all 8 URLs in it return 200, no
retired `/case-studies/*` paths) turned up line 97:

```
- BZ Essentials — [client prototype host — redacted 2026-11-28] — enterprise knowledge portal prototype
```

That host returns 200 and carries the client's initials. The site writes their
name **nowhere else** — grep for it across `src/` and `public/` returns nothing
— so this single line on a public AI-crawler surface is the only thing tying the
anonymised study to the client.

**Not changed.** Client anonymity and public positioning copy are Hiram's call.
But the danger is immediate and specific: a future run told that BZ Essentials
has "no public destination" would read llms.txt, find a 200, and link it from a
post. So the real reason is now written into the `blogData.ts` header comment
(`1077ec8d`) rather than left as "no URL exists". Raised for decision.

### Measured

- `npm run typecheck` **EXIT:0** (uses `tsconfig.app.json` explicitly, not bare
  `tsc`).
- First `npm run build` **EXIT:1** — `check-prose-integrity` named all 14
  changed posts while `prerendered-bodies/` still held the old text. The gate
  working.
- **A procedural trap worth recording:** `capture-bodies` reads the built
  `dist/`, so it must run *after* a build. Running it first silently recaptured
  stale output, and the anchor gate kept failing on a link I had already
  removed. Two wasted build cycles. Order is build → capture → build.
- `npm run capture-bodies` **67/67 routes, no failures.** 15 bodies changed: 14
  posts + `index.html` (the Fire Lion blurb is on the homepage).
- Final `npm run build` **EXIT:0**, all four postbuild gates clean — SEO HTML 67
  routes (67 prerendered, 0 head-only), internal links "67 pages, no dead links,
  no dead anchors", prose integrity "49 post bodies match their source text",
  visible content "68 pages, nothing shipped at opacity 0".
- `check-content-dates` **51 routes, 0 stale** (was 6).
- **Rendered-DOM verification**, not screenshots, per `feedback_verify_what_user_sees`:
  across the changed pages, literal `](/`occurrences are **0** (was 8 pages);
  the Ring Rival anchor computes to `href="https://ringrival.today"`,
  `target="_blank"`, `rel="noopener noreferrer"`, containing paragraph
  `opacity: 1`; "a reminder app" is present as text and is **not** an anchor;
  `/project/dae-search` is internal with no `target`; the Investor Loan page
  carries 0 investor-loan links; the new Fire Lion blurb renders at **375px**
  and the old string is gone. `find` returned "No matches" for plain unwrapped
  text while the DOM had it — the accessibility tree lagging below the fold
  again, sixth instance. Computed style settled it.
- Whole-`dist` sweep: **0** pages with literal markdown syntax (was 8).

### Still open

- **Decision needed:** `public/llms.txt` line 97, above. New, highest priority.
- **Decision needed:** `/project/business-management` is 200, `index, follow`
  and in the sitemap while the guardrails call it retired. Fourth session.
- **Flagged claim:** "I eventually built a little calculator for it" in
  `the-business-case-for-design` — no calculator exists in this repo.
- **Flagged claim:** `llms.txt` line 19 gives Business Management a hard metric
  ("reduced manual work 60%") on a surface AI crawlers read. Unverifiable from
  here; not invented by this loop, not changed by it either.
- 9 blog cover images still have no `coverCaption` (`check:captions` warns, does
  not fail). Writing them needs the images actually looked at, not guessed.
- The 49:18 post-to-commercial ratio, unchanged.

---

## 2026-11-27 — EVENING RUN (ten-fix cadence, v2.0 dual mandate)

Second run of the day. Morning left seven commits unpushed by design; this run
added six and pushed the whole batch of thirteen. All diagnosis was measured in
a real Chrome (`chromium.launch({ channel: 'chrome' })`) against the built site
on `scripts/_srv.mjs`, at 375 / 768 / 1440.

**What the sweep found clean**, so no work was invented against it: zero
horizontal overflow on any route, zero heading-level skips, zero cover images
without dimensions, zero contrast failures, zero dead links or anchors, and
focus indicators present on every interactive element on `/contact`.

### 1. Six fabricated alt strings (a11y) — `9c929533`

Eight posts insert the same body photo **twice**, and each insertion carried a
*different* alt string. I opened all eight files. In six, the first string
described a photograph that does not exist:

| file | claimed | actually shows |
|---|---|---|
| `ai-ate-the-junior-job-body` | "An empty open-plan office" | two colleagues at one screen |
| `what-is-an-ai-first-product-designer-body` | "A glowing AI chip on a green circuit board" | hand-drawn wireframes on paper |
| `portfolio-proof-not-pictures-body` | "A laptop open on a desk in a dim room" | a person at a laptop by a window |
| `designing-ai-first-products-that-ship-body` | "Colorful sticky notes pinned to a board" | a hand holding a phone dashboard |
| `trust-is-a-design-material-body` | "An angular gray architectural structure" | a person at a laptop in blue light |
| `the-business-case-for-design-body` | "People meeting in a glass-walled conference room" | a hand holding a printed chart |

A screen-reader user was told about a picture that is not on the page. Each of
the eight images now carries **one** description, written from the file.

**Still open — not this loop's call.** The duplication itself remains: those
eight posts each show the same photo twice. Removing one is deleting content,
so it is flagged rather than done.

### 2. Sixteen body images with no reserved space (CLS) — `25400e6c`

Every *cover* image declares width/height; the in-body photos on those same
eight posts declared none, so each reflowed the article on decode. Measured
rendering at 279x186 on a 375px phone with no box held. Dimensions read with
`sips`, not guessed.

### 3. Seven controls under the 44px floor — `1b3826a2`

`button.tsx` carries `min-h-[44px]` on every size variant, so anything
hand-rolled opts out of the rule silently. Measured at 375px, then re-measured
**on production** after deploy:

| control | was | now (live) |
|---|---|---|
| Read More, end of every post | 88x17 | 88x44 |
| Schedule a free consultation | 259x40 | 259x44 |
| Email hbarsky01@gmail.com | 293x36 | 293x44 |
| Phone (201) 668-4754 | 293x36 | 293x44 |
| LinkedIn / GitHub, footer | 40x40 | 44x44 |
| LinkedIn / GitHub, contact | 40x40 | 44x44 |

The Read More one is a **sibling miss**: `BlogPreview.tsx` already had
`min-h-[44px]` on its identical link; `InternalLinkEnhancer.tsx` never got it,
and it is the only tappable thing in a related-post card — the sole onward path
from the end of an article.

**Two false positives, caught by re-measuring rather than trusting the sweep:**
- Scroll-to-top read 35x35 while its entry animation was mid-`transform`. It is
  44x44 once settled. Not a defect; not touched.
- Footer nav links read 24px at 768/1440. They are `min-h-11 md:min-h-6` — 44px
  on mobile by deliberate design. Left alone. *Minor open item:* 768px is a
  touch tablet and `md:` treats width as a proxy for input type, so an iPad in
  portrait gets 24px rows. Real but narrow; not worth churning working code
  unattended.

### 4. prefers-reduced-motion had three class lists and no catch-all — `cbd5ebed`

`index.css` carried three `prefers-reduced-motion` blocks, each naming specific
classes. Everything animated since went unguarded. Measured with
`reducedMotion:'reduce'`:

```
/                   6 elements still transitioning at 500ms
/contact            1  (the fixed header's transition-all duration-500)
/project/herbalink  2  (header + a case-study button at duration-500)
```

After the catch-all: **clean on all three**. The probe was run before and after,
so this is a check that was demonstrated able to fail — per
`feedback_verify_the_checker_not_just_the_code`.

`0.01ms` rather than `0` so `transitionend` / `animationend` still fire.

### 5. The nine missing coverCaptions — deliberately NOT written

`check:captions` has warned about nine for several runs. I opened all nine.
**Four are typographic title cards** that render the post's own headline
(`built-product-without-real-data`, `building-products-nobody-asked-for`,
`beautiful-interface-doesnt-convert`, `research-without-users`). **Five are
generic stock photographs** (a code screen, sticky notes, an office, a laptop,
a meeting room).

The checker asks for "a caption that says something the picture alone does not."
For a title card that repeats the title, and for stock photography that
illustrates nothing specific, there is no such sentence that is also true. The
existing good captions on this site all describe *real* artefacts — "The
portal's front door", "Glass Joe, the first fighter through the rig". Writing
nine to clear a warning would be exactly the filler the operating rules forbid.

**Raised for decision instead:** the real question is whether generic stock
photography belongs on these nine posts at all. That is a media call, reserved
to Hiram under `feedback_barskydesign_media_rules`.

### Measured

- `npm run typecheck` **EXIT:0** — and it **failed twice first**, correctly, on
  the `kind` union. Caught a second union in `seoBuilder.ts` and a third in
  `UnifiedSEO.tsx` that the build would have shipped: `npm run build` returned
  **EXIT:0 while typecheck was failing**. Exactly the trap this log recorded.
- `npm run build` **EXIT:0**, four postbuild gates clean.
- `npm run capture-bodies` **67/67, no failures.** All 67 bodies changed —
  Footer and the related-post link are on every page. Diff audited line by line
  before committing: only `width`/`height`, the eight alt strings, `min-h-[44px]`
  and `min-h-11 min-w-11`. **No prose changed.**
- `check-content-dates` 51 routes, 0 stale. `check:contrast` no AA failures.
  `check-internal-links` 67 pages, no dead links or anchors.
- **Production, after deploy** (~60s): tap targets re-measured at 375px, all
  PASS; 0 of the six fabricated alt strings still served across the six posts.

---

## 2026-11-27 — business-management: resolved, stays published

Hiram's answer to the question raised across three sessions: **"retired" meant
the product, not the page.** `/project/business-management` stays published.
No site change was needed — it was already 200, `index, follow`, canonical
self-referential, in the sitemap. The work here is closing the loop so it stops
being re-flagged, plus a verification pass now that it is officially staying.

### The repo bullet was never wrong, only misreadable

`docs/auto-improve-loop.md` says "business-management is retired" — but it sits
in a bullet about **not over-claiming the live product count** (five:
firelion, catchbuddy, herbalink, stips, ringrival). It was about the product all
along. Clarified in place, with the three retirements spelled out so the next
run cannot read it as a delist instruction:

| route | meaning | live |
|---|---|---|
| `/project/investor-loan` | page pulled | 404, out of sitemap |
| `/project/splittime` | page hidden | 301, out of sitemap |
| `/project/business-management` | **product** retired, page kept | **200, indexed, in sitemap** |

### Verification pass on the page now that it stays

Measured live 2026-11-27. Healthy: 200, `index, follow`, self-referential
canonical, ~850 words of visible copy, client anonymised in the title
("Enterprise Operations Platform | B2B UX Case Study"), **no outbound link to
the retired product** and **no present-tense liveness claim** — so nothing on
the page asserts a dead product is running. That was the risk worth checking.

**What it does still publish: unsourced client-outcome percentages.**

- "68% fewer errors" — three times (validation section, result list, stat row)
- "35% faster processing" and "35% less time spent on manual tasks"
- "90% satisfaction" / "90% user satisfaction"

These are the **Blue Sky numbers** on the standing FLAGGED list, beside the
hourly rate and the WCAG credential. `docs/aeo-log.md` recorded on 2026-09-06
that the source data disagrees with itself — 45% vs 35% faster processing in
different files, and a "12 errors/week to 4 errors/month" detail that is a 92%
reduction rather than the 68% claimed. **That contradicting detail is not
rendered on this page**, so a reader sees unsourced numbers, not a visible
contradiction. Worth stating precisely rather than overstating.

**Not touched.** Stripping or recalculating them is deleting case-study
content, which needs Hiram — the same call earlier runs made, and still the
right one. Deciding the keep-published question does not decide this one; if
anything it raises the stakes, since the page is now confirmed as one of only
six case studies on an 18-page commercial surface.

### Method note for future audits

Strip `<style>` and `<script>` before counting percentages on this site. The
pages inline ~25 KB of critical CSS, and a naive tag-strip reports
`width: 100%` and `hsl(14 68% 41%)` as outcome claims. A first pass here
surfaced twelve "metrics" that were all CSS; the real count is four. The same
false positive is already recorded once in `docs/client-acquisition-log.md`.

No build run: this entry and the clarified bullet are documentation only,
nothing in `docs/` is compiled.

---

## 2026-11-27 — Blue Sky numbers softened to qualitative

Hiram's call, lifting a hold several earlier runs correctly refused to lift on
their own. Live and verified (`5928a929`).

Direction kept, magnitude removed — magnitude was the part
`docs/aeo-log.md` recorded as unsupportable (45% vs 35% in different files, and
a 12-errors-a-week to 4-a-month detail that is a 92% reduction, not 68%).

| was | now |
|---|---|
| 68% fewer errors (×3) | "fewer operation errors" |
| 35% faster processing | "faster processing" |
| 35% less time on manual tasks | "less time spent on manual tasks" |
| 90% satisfaction | "positive user testing feedback" |
| "5 min daily setup time" | dropped with its row |
| 60% in the meta description | "cut manual work by centralizing…" |

### Six figures, not the four I reported last entry

Two surfaced only on a second pass: the **60%** in `seoData.ts`
PROJECT_SEO_MAP, which contradicted the 35% rendered on the page, and a
**`seoData.results` array feeding SEO schema** still carrying all three
percentages.

**I missed the array because my own check was broken.** `\b68%\b` can never
match — `%` is a non-word character, so there is no word boundary after it. The
scan printed CLEAN while the array sat four lines inside the block it was
scanning. Replaced with `\d+\s*%` plus a self-test that fails if the pattern
stops matching `"68% Fewer Operation Errors"`. Same failure class as the
`tsc --noEmit` no-op: a gate that cannot fail is not a gate.

### Nothing deleted, and no invented tiles

Two metric rows ship as `metrics: []` — the documented path in
`caseStudyHeroes.ts` ("a project with no validated number simply has an empty
array and the component drops the whole row"), the way CatchBuddy already
ships. The homepage `impact` is now a sentence with no leading figure, which
`splitImpact` already renders without a display number. Both renderers were
read before the copy was written; neither needed changing. Every section, row
and list kept its items — the numbers inside them became words.

The title carried the metric in four places (structuredCaseStudies `title` and
`projectName`, homeCaseStudies `title`, caseStudyHeroes `accentPhrase`). The
accentPhrase must remain a verbatim substring of the title or the H1 drifts, so
both moved together and the invariant was asserted after the edit.

### Scope discipline

A blind "90%" replace would have hit **dae-search**, which has its own
`90% User Satisfaction`. Every line was mapped to its owning study first. Left
untouched: dae-search (20% ROI, 90%), ManuscriptRx (40%), investor-loan
(35%/40%), and **"small business owners waste 23% of their week"** on the
business-management card — a market statistic rather than a client outcome,
possibly with a real external source, and outside what was authorised.

### Ship gate

typecheck 0, build 0, `capture-bodies` 67/67, rebuild → 67 with bodies, 0
head-only, no dead links, 49 post bodies matching source, nothing at opacity 0.
`project__dae-search.html` changed too, legitimately — its "More Work" section
carries the business-management card and its title.

### Verified on production

All six old figures gone from the live page and the homepage card; the
qualitative copy present; meta description softened; page still 200 and in the
sitemap. The only percentage left in the study's visible text is `40%`, which
belongs to the ManuscriptRx card in "More Work".

### Concurrency note

A sibling run was editing this repo during this work — `generate-llms-txt.ts`
at 22:56:39 against my 22:57:33, in disjoint files, and it committed `4f057e12`
mid-flight. Only my own paths were staged. `public/llms.txt` is generator
output and carries both changes; that is named in `fd9fec60` so the client-URL
removal is not mistaken for mine.

---

## 2026-11-28 — morning run (v2.0, dual mandate)

Morning run: commits locally, does not push. Growth half of this run is in
`docs/growth-log.md`.

**Five UI/UX improvements against a target of ten.** The honest reason is below,
under "Why five".

### Diagnosis first

Built, served `dist` on 4197, and swept ten routes × 375 / 768 / 1440 in Chrome
(`playwright` with `channel: 'chrome'`, per the note in the loop doc).

What came back **clean**, and is worth recording because it is the result of
earlier runs: zero horizontal overflow, zero elements wider than the viewport,
zero missing `alt` attributes, exactly one `h1` per route with no skipped
heading levels, no duplicate ids, no `target="_blank"` without `rel=noopener`,
no generic "read more"/"click here" link text, and every one of the first 22
focusable elements on `/`, `/services`, `/contact` and `/blog` draws a visible
focus ring. `npm run check:contrast` passes on all 14 route/width pairs;
`check-content-dates` reports 51 routes with none stale.

### 1. Blog cards: the card is the tap target, not 23px of title

At 375 the only clickable thing on a post card was the title link — measured
292×23 and 234×23 on the two single-line titles. The image, the excerpt and the
meta row all sit inside something that looks tappable and was not. Only two
surfaced in the sweep because every other title wraps to two lines and clears
44px by accident.

Stretched link: the anchor's `::after` over the now-`relative` card. The focus
ring moved to `focus-within` on the card so the outline follows the new hit
area rather than the text. The cover takes `alt=""` — it duplicated the title
the link already announces, and with one link per card it is decorative.

### 2. Eager-load the first *row* of covers, not the first card

`priority={index === 0}` on a grid that is `lg:grid-cols-3`. At 1440 cards 1
and 2 are above the fold and were still `loading="lazy"` — the sweep named
`why-enterprise-tools-lose-to-excel-cover.jpg` and `hero.webp` in the first
viewport. `index < 3` covers the first row at every breakpoint the grid uses.

### 3. `aria-current="page"` in both navs

No element in the header carried `aria-current` on any of the ten routes swept.
The active page was marked by colour alone, which leaves out screen-reader
users and anyone who cannot separate the active blue from the rest.
`isLinkActive` already computes the boolean for the class; this is the same
boolean spoken out loud, in `Navigation.tsx` and `MobileMenu.tsx`.

### 4. "Read my full story" raised to the 44px floor

160×24 at 375 and 768 on `/` and `/projects` — the last standalone control
below the floor this site holds everywhere else. Padding plus a negative margin
so the text keeps its optical position. The `#bio` target was checked and
exists (`HomepageLayout.tsx:73`).

### 5. The end of a buyer-facing post now offers a next step

Measured across all 49 built post pages: **48 of 49 linked to no `/services`
page from inside `<main>`, and 0 of 49 linked to `/contact` from inside
`<main>`.** Contact is in the header and footer on every one, so the journey
was never broken — the step was missing. A post ended with three more posts.

`WorkWithMe.tsx`, rendered on the buyer-facing track only. `builderPosts`
already draws that line for the /blog index, so `isBuilderPost()` cost one
line and the practice-track posts — written to people who design and build for
a living — get nothing. No popup, no urgency, no invented proof: a heading, the
settled positioning sentence, and two links at the 44px floor.

### Also: one dead file deleted

`public/js/analytics-bootstrap.js` is byte-identical to the live
`gtag-init.js` minus its comment and referenced by nothing in the repo,
`index.html`, `netlify.toml` or `dist`. Left behind by `3315aade`. Harmless
only while nobody loads it; loaded, it would fire a second
`gtag('config', 'G-VYKW0Y9K0T')` and double every pageview.

### Why five and not ten

Four runs a day have been working this site since 2026-11-26 and it shows. The
sweep above found almost nothing left in the classes that are mechanically
detectable. Of the two batches that *are* still open, neither could be shipped
honestly this morning:

- **Nine blog covers have no `coverCaption`** (`npm run check:captions`). A
  caption has to say something true about the image it sits under. Writing nine
  without opening the nine images is the exact fabrication this loop forbids —
  and the 2026-11-27 entry is a reminder of what happens when a check is
  trusted over the thing it checks. Carried to the evening run, images first.
- **Thirteen `/blog/*` routes fail a metadata length check.** Blog SEO title
  *is* the post `title` and the description *is* the `excerpt`; there are no
  separate fields, so this is a nine-post prose rewrite on URLs indexed for up
  to a year, not a metadata tidy-up. `docs/growth-backlog.md` item 4 has the
  low-risk alternative.

One more observation, written down rather than acted on: the tag pills on post
cards and post headers (`bg-blue-100 text-blue-700 rounded-full`) are `<span>`s
styled exactly like interactive filter chips, and nothing happens when you
press one. That is a false affordance. Fixing it means either making tags real
(a new filtered view) or restyling them to stop reading as controls — a
judgement call with a visible footprint, not a defect to quietly patch.

---

## 2026-11-28 — evening run

Five improvements. The thread running through all of them is one finding:
**`check-image-captions.mjs` was not wired into the build.** `docs/` and the
project memory both state it runs in `prebuild` and fails the build. It does
not — `package.json` carried it only as a standalone `npm run check:captions`.
So the gate had been silently not running, and 23 violations had accumulated
behind it. Everything below is what was sitting there.

### 1. Eight posts printed the same photograph twice

`ai-ate-the-junior-job`, `what-is-an-ai-first-product-designer`,
`portfolio-proof-not-pictures`, `designers-shipping-ai-code`,
`designing-ai-first-products-that-ship`, `trust-is-a-design-material`,
`solo-building-with-ai`, `the-business-case-for-design`.

Each had its one body image rendered in two separate `<figure>` blocks a few
paragraphs apart — byte-identical `src` and `alt`, the first multi-line, the
second collapsed onto one line. Hiram's standing media rule is *"never show the
same screen twice on a page"*; this is the blog-side instance of it. Second
copy removed in all eight.

This was only visible because the morning run's `tail -30` of the checker cut
the list off at six. The real count was eight. Read the whole output.

### 2. Twelve posts had no `coverCaption`

The item the morning run carried forward, explicitly "images first". Every one
of the twelve images was opened before its caption was written. Four of the
twelve turned out to be generated typographic title cards rather than
photographs, which is why none of the captions describe the picture — the house
pattern in this file is a thesis sentence the title does not already say, and
that is what a title card needs. None repeats its alt text.

### 3. The `wrap()` helper rendered a figure with no caption at all

Seven posts build their entire body through `wrap()` in `blogData.ts`, and the
helper emitted `<figure><img></figure>` with no `<figcaption>` slot. It now
takes a `caption` argument and each of the seven supplies one.

Worth recording and **not** acted on: all seven of those inline images are
AI-generated stock with garbled text baked in — a notebook captioned "DESINER
TEMPLATES", document-editor chrome made of non-words, chat bubbles of nonsense.
They read as real screenshots at a glance and do not survive a look. Replacing
them is a media decision for Hiram, not an unattended one.

### 4. `coverCaption` was rendered by nothing

The field is on the `BlogPost` type, populated on 36 posts, and enforced by a
build gate — and no component in `src/` read it. Every one of those captions was
dead data: written, committed, checked, never shown. **Twenty-four of them
predate this run.** The cover image in `BlogPost.tsx` is now a `<figure>` with
the caption under it, in the same muted style the body figcaptions use. Checked
at 375 and 1440 in the local build; 36 built pages carry it.

### 5. The gate now runs, and it was proved it can fail

Added to `prebuild`. Then, before trusting it: removed one `coverCaption`, ran
`npm run build`, got exit 1 naming the line; restored it, exit 0. A gate nobody
has watched fail is a gate nobody knows is running — which is exactly how this
one got here.

### Why five and not ten

Same answer as the morning, with a correction to it. The mechanically detectable
classes really are close to empty on this site. But the morning run concluded
that from a truncated checker output, and the untruncated one had eight
duplicated images and a helper emitting uncaptioned figures in it. The limit
this run hit was not a shortage of defects; it was that one unwired gate
accounted for all of them, and fixing it properly was worth more than finding
five unrelated small things.

Still open and deliberately untouched: the tag pills that look like filter chips
and do nothing (raised by the morning run, still a judgement call with a visible
footprint), and the seven garbled AI stock images above.

---

## 2026-11-28 — evening run, part two (Hiram: "act upon everything and set that in stone")

Everything flagged in part one that could be acted on without spending his
money, plus the rules written into the playbook so the next run inherits them.

### 6. Tags stopped pretending to be filter chips

Four components rendered post tags as a row of filled blue pills
(`bg-blue-100 text-blue-700 rounded-full`): `BlogLanding`, `BlogPreview`,
`InternalLinkEnhancer`, `BlogPost`. They are plain `<span>`s, and there is no
tag route, tag filter or tag state anywhere in `src/` — confirmed by grep, not
assumed.

The morning run called this a judgement call, correctly: the two honest fixes
are *build real tag filtering* or *stop drawing a control*. Nobody asked for
tag filtering, so the fill and the pill radius come off and the tags use the
kicker treatment the brand already uses on its own OG cards — uppercase,
tracked, muted — with the gap widened so two adjacent tags read as two things.
Contrast measured: no text box fails AA against its real painted background.
A single section eyebrow still reads as a label, so the case-study eyebrows
are untouched.

### 7. Ten social cards argued against the post they linked to

Part one flagged one bad card subtitle as a hypothesis. Audited all 49 and it
was **ten**, with a single mechanical cause: the generator took
`excerpt.split(". ")[0]` — the first sentence and nothing after it. Most of
these excerpts are a setup and a payoff, so the half carrying the meaning was
dropped every time:

| card | shipped | actually means |
|---|---|---|
| `designing-trust-into-ai` | "Users do not lose trust when AI is wrong." | …they lose it when it is wrong **and pretends to be sure** |
| `trust-is-a-design-material` | "Products don't fail because they're wrong." | …they fail because nobody can **defend acting on them** |
| `ai-ate-the-junior-job` | "AI didn't kill junior designers and developers." | …it killed **the tasks that taught them the job** |
| `solo-building-with-ai` | "Not a course." | …**ship one small thing end to end** |

There was room for the rest the whole time — the description block drew three
lines and one sentence rarely filled two. It now takes whole sentences while
they fit, over four lines. The geometry was checked rather than guessed: a
3-line title ends at y=372, four description lines end at y=520, the footer
rule is at y=538.

All 73 cards regenerated. Dangling subtitles: **10 → 0 that matter**. (Two
posts still show only their first sentence; both are complete thoughts that
happen to contain the word "not".)

### 8. The four service pages that had no card at all

`/services/ai-product-design`, `/services/design-systems`,
`/services/ux-strategy-research`, `/services/prototype-to-ship` had no `image`
in `STATIC_PAGE_SEO` and fell through to `site.png`. Cards generated from each
page's **own `metaDescription`, verbatim** — nothing written for the card — and
art picked to avoid the pulled (`investor-loan`) and hidden (`splittime`)
studies.

**Shared OG cards across the whole site: 12 routes → 0.** Every route now has
its own.

Pillow was the blocker in part one and is still not a repo dependency: it was
installed into a throwaway venv in the scratchpad, used, and left out of
`package.json` and `requirements`. Anyone regenerating cards needs to do the
same.

### Set in stone

`docs/auto-improve-loop.md` gained a **"Checking a check"** section — the four
ways this run was nearly fooled, written as mandatory steps — and two new hard
rules: never show the same image twice on a page, and a row of filled pills is
a control.

### Still not done, and still Hiram's call

The seven garbled AI-generated stock images in the `wrap()` posts. Replacing
them means generating new images, which spends his credits, so it was not done
unasked. Everything else on the flagged list is now shipped.

---

# 2026-11-29 — evening run

Five improvements. The run opened by widening two gates that had never looked
at a whole viewport class, found both clean, and then found the real defect
somewhere no automated gate could see it: **the site was calling Hiram three
different things on two pages, and every previous grep for it had returned
zero.**

## Coverage first: two gates that were never looking

Both of these came back clean. Recording a pass is the point — a gate that has
never run on a viewport is indistinguishable from a gate that passes on it.

- **Contrast at 768px, across all 13 walked routes: no failures.**
  `contrast-walk.mjs` defaults to `--widths=375,1440`. Tablet had therefore
  never been measured anywhere on this site. It is now measured and clean.
- **Focus visibility, real Tab walk, 6 routes × 45 stops: zero elements
  without a visible indicator.** Never measured here before.

The focus result took two attempts, and the first one was wrong in a way worth
writing down. A sweep using `el.focus()` flagged *every* interactive element on
the site as having no focus ring. That is a measurement artefact:
**programmatic `.focus()` does not set `:focus-visible`**, so Tailwind's
`focus-visible:outline-*` rules never apply and the checker sees a bare
element. Driving real `keyboard.press('Tab')` gives the honest answer. A
checker that flags 100% of a category is reporting on itself, not the site.

## And a `tail` that hid the finding

That first focus sweep was read through `tail -60`. The findings were sorted
most-routes-first, so the biggest group was cut off the top and the run briefly
concluded "zero focus problems" from output whose first half it had not seen.
This is the trap already written down twice in `auto-improve-loop.md`, made
again. It is now made three times. **Redirect to a file; read the whole thing.**

## 1. A comment pointing at two fields that fed nothing

`servicesDetail.ts` carried `metaTitle` and `metaDescription` on all four
long-form service entries. Nothing in `src/` read either. The only other
mention in the repo was a comment in `seoData.ts` claiming service titles and
descriptions come from them — so the dead fields did not read as dead, they
read as authoritative, and their `metaTitle` values disagreed with what ships.

Deleted both members and all eight values; rewrote the comment to name the real
source and point at `entityName`. Closes backlog item 12. `44535968`

## 2–4. The site said three different things about who he is

This is the run's real finding, and it survived four months and at least one
deliberate sweep because of how the markup is built.

| where | said | |
|---|---|---|
| Person schema, every page | Product Designer & Front-End Developer | the settled one |
| homepage hero eyebrow | Independent Product Designer & Developer | consistent |
| **homepage About heading** | **Product Designer & AI Developer** | retired positioning |
| **/about H1** | **UX/UI Designer & AI Developer** | retired positioning |
| **/about "My Story" body** | "my passion now is for integrating generative AI", "harness AI to boost engagement", "AI isn't just hype — it's a game-changer" | retired positioning |

The 2026-11-16 honesty sweep retired exactly this "AI Developer" identity claim
from `Footer.tsx`, `PersonalStory.tsx`'s intro paragraph, `WorkingWithMe`,
`ScrollEngagement` and `SeoFaqSection`. It missed the H1 in the same file it
edited, the homepage heading, and the body prose underneath the paragraph it
rewrote.

**Why every grep missed the homepage one.** `SectionHeader` splits its title
into one `<span>` per word to animate the reveal. So:

    grep -c "AI Developer" dist/index.html   ->   0

while the page plainly renders "Product Designer & AI Developer". It is only
visible after stripping tags from the prerendered body. This is the same
markup-between-words trap already recorded for `Recentadventures` — it has now
cost two separate findings, which makes it a method rule rather than an
anecdote: **a positioning or copy sweep runs against tag-stripped text, never
against raw HTML.**

Re-run that way across all 68 built pages, the sweep is now clean for every
retired term. It also correctly left five `Lead Product Designer` hits alone —
that is his actual Verisk job title in the employment history, which is
biography, not positioning. Separating those two is the whole job here.

- `863cab9a` — /about H1, now byte-identical to the schema `jobTitle`
- `a04d9d71` — homepage About heading, same string
- `1932d4b8` — the My Story body, rewritten

On that last one: it is a prose change on an indexed page, so it is its own
commit and reverts alone. It asserts nothing new — "one person, end to end"
and the discipline list are the claim the homepage already makes, and the live
products referred to are the ones this site links. No metric, client,
testimonial, timeline, rate or availability was introduced; all of those stay
on the FLAGGED list. It was done rather than flagged because fixing the H1
above it made the page contradict itself inside one screen, and half-fixed was
worse than either end.

**APPROVED BY HIRAM 2026-11-29, after the fact and after being shown exactly
what changed: "Keep it."** The rewrite was offered for reversion in the run
report and he chose to keep it. So the `/about` My Story copy is now settled
prose, on the same footing as the case-study text: **a later run must not
rewrite it again, must not revert it to the generative-AI version, and must
not re-raise the question.** Same handling as the business-management page and
the seven `wrap()` images — asked once, answered, closed.

## 5. Two of 24 photo credits were passing link equity to Unsplash

22 of 24 outbound Unsplash attribution links in blog figcaptions carried
`rel="noopener noreferrer nofollow"`; two carried `rel="noopener noreferrer"`.
Same component, same caption shape — drift, not a decision. Normalised.

Deliberately left followed: the eleven remaining no-`nofollow` anchors in that
file, every one pointing at Hiram's own live products (ringrival.today,
firelion.me, stips.bet, recastvid.com). The rule in that data is now coherent
instead of accidental: third-party credits are `nofollow`, his own work is not.
`5658d87a`

## Looked at, measured, and deliberately not changed

Four findings from the sweeps that turned out to be correct code. Each is here
so a later run does not "fix" them:

- **17 `<img>` with empty `alt` on `/blog`.** Deliberate and correct — they are
  decorative covers sitting next to the post title link, and `alt=""` is the
  right call there, not a gap.
- **Blog card title links measure 292×23.** The card uses a stretched link
  (`after:absolute after:inset-0`), so the hit area is the whole card. The
  anchor's own box is not the target.
- **`H2 "… Section"` reported as clipped at `clientWidth: 1`.** That is the
  `sr-only` pattern. The "clipped" category of that sweep is dominated by
  sr-only false positives.
- **Photo-credit links at 15px.** Inline links inside a caption sentence —
  exempt under WCAG 2.5.8, and enlarging them would look wrong.

Also retested: the scroll-reveal pattern. Everything below the fold sits at
`opacity: 0` until it scrolls into view, which is the intended behaviour, and
it reveals correctly under **both** `prefers-reduced-motion: no-preference`
and `reduce` — 0 text elements stranded at opacity 0 after a full scroll on
`/` and `/services`. That failure mode is real on sites that use this pattern;
it is not present here.

## Open, and not this loop's call

`/about`'s employment history and the case studies still carry unsourced
percentages (backlog item 6). Untouched, as before.

---

# 2026-11-29 — morning run

Five improvements, all from measurement rather than opinion. The run began by
building a sweep that audits **every route at 375 and 1440** for horizontal
overflow, sub-44px targets, missing `alt`, `h1` count and heading-level jumps
(CDP against the built `dist/`, the same way `contrast-walk.mjs` drives Chrome;
the throwaway script stayed in the scratchpad and is not in the repo).

**Result across 66 routes × 2 widths: zero overflow, zero missing alt, zero
heading-order problems, exactly one `h1` everywhere.** The only category that
came back populated was touch-target size, and most of that was legitimate —
inline links inside prose are exempt under WCAG 2.5.8. Separating the exempt
from the real is what produced items 1 and 2.

### 1. The desktop nav was 4px under this site's own rule

Every link in the desktop nav measured **40px** tall on all 66 routes at 1440,
against the established **44px** touch-target preference. `py-2` → `py-2.5`.

The header is 97px around a 40px nav, so there was 57px of slack and the links
grew inside it: **header height unchanged at 97px**, all six links now 44px.

### 2. The third breadcrumb said "When…"

On a 375px blog post the current-post crumb rendered as a single clipped word —
**109px of a 279px trail**, line-clamped to nothing useful, sitting directly
above an `<h1>` that states the whole title. Hidden below `sm`, returns in full
at 768px. The `BreadcrumbList` JSON-LD is untouched at three levels, so this
costs search engines nothing — the same visible/structured split the case
studies already use.

The two surviving links were **20px and 17px** tall. `min-h-[44px]` with `-my-3`
grows the tap area to 44px while the negative margin cancels it in flow, so the
trail still draws at its original 20px.

**What was measured and deliberately not "fixed":** the breadcrumb links pass
WCAG 2.5.8 AA already, via the spacing exception — 85.1px between target
centres, far more than the 24px circles need. They were enlarged because they
are below the *house* 44px rule and fiddly on a thumb, **not** because they
failed AA. Writing that down so no later run repeats the claim as a failure.

### 3–5. What extending the contrast gate found

`contrast-walk.mjs` walked **7 of 67 routes**. Outside the walk: the four
long-form service pages, all 49 blog posts, and all five case studies — the
pages a buyer actually lands on. Thirteen routes now, one per layout, including
one light and one dark case study because `CaseStudyHero` picks different
colours per theme.

The first run with that list found **two real AA failures**, both on case
studies at 375px:

- **The hero eyebrow and every metric label, 4.13:1.** `text-slate-500` at
  10.88px on the light hero tint, under the 4.5 AA needs. It hit four of the
  five case studies. `slate-600` takes it to **6.57:1**. Confirmed twice — by
  the walk against the composited background, and by reading the computed
  colour off the live page and scoring it directly. On plain white slate-500 is
  only 4.76:1, so this was always one tinted hero away from failing.
- **The floating section nav parked on the footer, 1.80:1.** `fixed bottom-6
  left-4` with nothing to tell it when to stop, so at the end of every case
  study the "Sections" pill covered the middle of "Engineered with precision
  and passion". It now stands down once the footer intersects; an open drawer
  stays open; `visibility: hidden` so the trigger also leaves the tab order.

### The near-miss worth recording

The footer finding was **nearly dismissed as a measurement artefact**. The
reasoning was plausible: identical numbers on two different pages, a background
colour the footer cannot produce (`bg-neutral-900` is 13:1 against its own
text), and a known hazard in this very script about media-heavy routes
reflowing. A guard against layout drift was written and the commit message was
half-composed.

Then `CONTRAST_DEBUG_DIR` was used — the facility this script has precisely for
this — and the frame showed the pill sitting on the words. **The gate was right
and the diagnosis was wrong.** The drift guard was reverted; shipping it would
have meant a plausible comment blaming a cause that did not exist.

The script's own header already says it: *every wrong answer this script has
given was a frame that did not show what the coordinates said it showed, and
that is only visible by looking.* It is equally true in the other direction.
Look at the frame before deciding a finding is fiction.

### Also removed: a transition that never ran

The floating-nav fix was first written as `transition-opacity` +
`opacity-0`/`opacity-100`. Measured on the live page, computed opacity stayed
**1** while `opacity-0` was in the class list — the fade never ran and only
`invisible` was doing the work. Deleted rather than left in looking
load-bearing. Why `.opacity-0` loses in the cascade here is **not understood**
and is not claimed to be; it is written up in the backlog instead.

---

## 2026-12-01 — morning run

**Nine improvements, all measured. The run was dominated by one finding.**

### 1. No webfont had loaded on any page since 21 September

The site self-hosts Fraunces and IBM Plex Sans — twelve woff2 files in
`public/fonts/`, a `fonts.css` that declares them, all of it deployed and
returning 200 in production. Nothing requested any of it.

Two independent faults, and the second is why the first stayed invisible:

1. `index.html` had no `<link>` to `/fonts/fonts.css`. `e23dae7b` added it when
   the fonts were self-hosted; `9723d03d` ("Restore the site to May 18 2026",
   21 Sep) reverted the whole file and took the link with it. A later commit
   removed the Google Fonts tags that restore had re-introduced, and left a
   comment saying the typefaces "are self-hosted from /fonts" — true, and the
   link was still missing.
2. `tailwind.config.ts` still named `Inter` and `Space Grotesk`, the two
   families the self-hosting migration had *removed*. So `font-sans`,
   `font-body` and `font-display` all pointed at absent families.

Measured with CDP `CSS.getPlatformFontsForNode`, which reports the font the
renderer **used**, not the one the stylesheet asked for:

| | declared | used |
|---|---|---|
| `/ h1` before | "Space Grotesk" | **.SF NS** |
| `/ p` before | Inter | **Inter (locally installed)** |
| `/ h1` after | Fraunces | **Fraunces** |
| `/ p` after | "IBM Plex Sans" | **IBM Plex Sans** |

`webfonts loaded` went from **NONE** to Fraunces 600, Fraunces 700, IBM Plex
Sans.

**Why this survived 71 days and a lot of looking.** The fallback on this Mac is
a real locally-installed Inter, so every screenshot taken here looked
deliberate. Everyone without Inter — most visitors — got the OS system sans.
The site's typography was a function of the visitor's font folder.

**Lesson, and it is the familiar one in a new costume.** `grep "Inter"
tailwind.config.ts` would have shown the stack and told you nothing, because
the question is not what the page *declares*. It is what the renderer *used*,
and only the platform-fonts API answers that. A declared font stack is a
request, not a result — the same distinction as a gate on disk versus a gate in
`package.json`.

Verified against production before fixing, not just locally: barskydesign.pro
served no font stylesheet link while `/fonts/fonts.css` and
`/fonts/IBMPlexSans-400-latin.woff2` both returned 200.

CSP was a red herring the old comment invited: `style-src 'self' 'unsafe-inline'`
permits a same-origin stylesheet. Only the cross-origin Google one was blocked.

Swapping the display face changes heading metrics, so all 67 routes were
re-swept at 768 and 1440 afterwards — zero horizontal overflow, zero missing
`alt`, zero heading-order breaks, one `h1` per page, contrast walk clean,
CLS 0 locally.

### 2–9. One measure, applied to the whole site

With the real font rendering, line length was measured properly and was far
over everywhere. Every page type except the case studies had never been capped.

**How it was measured, after two false starts that are the point of this
entry:**

- **First attempt — canvas `measureText` against the computed font string.**
  Inflated by 8-15%, because canvas could not resolve the webfont and silently
  fell back to a narrower face. It flagged **125 of 132** route-width pairs.
  A checker that condemns 95% of a category is reporting on itself.
- **Second attempt — text length ÷ line-box count.** Counts a half-empty last
  line as a full one, so it reads high, and worst-paragraph selection picks
  exactly the short paragraphs where the error is largest. It put `/about` at
  121 against a true 118.
- **What was used — binary-search the exact number of characters that fit on
  line one**, using the browser's own line breaking. No font guessing, no
  division by a count that includes a partial line.

| page type | before (worst/median) | after |
|---|---|---|
| blog posts (49) | 113 / 102 | 77 / 68 |
| `/about` | 118 / 108 | 67 / 65 |
| `/services` | 116 / 106 | 74 / 64 |
| service detail (6) | 106-111 / 103-108 | 69-75 / 67 |
| `/store` | 109 / 104 | 71 / 67 |
| `/` (FAQ) | 118 / 109 | 69 / 61 |
| case studies (5) | 84-94 / 82-88 | 63-71 |

The cap is a token — `max-w-measure` = **53ch**, not a pixel value. 53 and not
Tailwind Typography's 65ch because `ch` is the width of the "0" glyph, and IBM
Plex Sans's "0" is **1.47x** its own average rendered character (9.6px against
6.51px at 16px). 65ch renders about 95 characters a line in this face. In `ch`
the cap holds at any font size.

**The case studies were re-measured, not re-fixed.** Last night's run capped
two of them and reported all five at 81-83 "inside 45-80". The cap was right;
the number came from the ÷-line-count method and from a page rendering in a
fallback face. Actual was 84-94. Now 63-71.

**After: all 60 measurable routes at or under 80 characters at both 1440 and
768.** Worst on the site is 78.

### The blog had a second, worse problem

Every body paragraph on all 49 posts computed to `margin: 0`. Paragraphs ran
together and separated only by line-height — a wall of text with line breaks in
it. Fixed to 1.5em, scoped to `.article-body p:not([class])` so captions keep
their own spacing.

**Cause of that and of `prose-lg` leaving the body at 16px:**
`@tailwindcss/typography` is in `package.json` and was **never added to
`plugins`**. Every `prose`, `prose-lg` and `prose-*` class on this site
generates nothing. Deliberately not fixed by registering it — that restyles 49
posts in one unreviewed change. Backlog item 19, Hiram's call.

### Two traps that cost a measurement each

- **`.article-body > p` matched nothing and reported clean.** The body
  paragraphs are *grandchildren*: `InternalLinkEnhancer` wraps them in a div of
  its own. A child combinator here fails silently and looks like a pass.
- **zsh does not word-split unquoted expansions.** `node sweep.mjs 1440
  $ROUTES` passed all 67 routes as **one** argument. The server 404'd to the
  SPA shell, the shell has no long paragraphs, the sweep printed its header and
  exited 0. "Zero routes above 80" and "zero routes measured" are the same
  output. Count the rows. Use `${=ROUTES}`.

### Measured and deliberately left alone

- **Five images render at 1:1 against their CSS box** rather than the 2x this
  site targets (`hifi-create-and-community.webp` 1024px, `ideation.webp` 508px,
  three FireLion captures). Not upscaled — just not retina. Recapturing is the
  fix, not stretching; no change made.
- **`/project/dae-search` never reaches `networkidle`.** Two requests for
  `advanced-search.mp4` stay pending forever. The file exists, is 562 kB and
  deploys fine. The cause is the local static server in `scripts/_srv.mjs`,
  which answers with the whole body and ignores `Range`, so the video element
  waits. **A test-harness artefact, not a site defect** — Netlify serves ranges.
  Worth knowing before someone "fixes" the page.

## 2026-12-01 (evening) — CRAFT + FLOW — four reader-facing fixes and three dead gates

Seven improvements, one commit each. Morning's six commits are in the same push.

**The run's shape, and why it is seven rather than ten.** A 15-route sweep at
375/768/1440 (overflow, target size, upscaled images, clipped text, heading
order, h1 count) produced **45 measured rows and zero real visual defects** —
every hit triaged to a checker artefact, listed below. Contrast at 375 and
1440 across 13 routes: clean. Ambiguous link text across all 67 pages: clean.
Images missing width/height across all 67 pages: zero. After ~40 runs of this
loop the cheap visual defects are gone, so the honest count is seven, and
padding it would have meant churning stable components. Per the playbook: ship
what is real, say why the rest was not worth it.

### 1. The skip link skipped nothing (`e282947c`)

The first Tab stop on every page of this site did not work. Pressing Enter set
`location.hash` to `#main-content` and left `document.activeElement` on
`<body>`, because a fragment jump only moves focus to an element that **can
take focus** and a `<main>` cannot. The next Tab therefore went straight back
into the header nav — four of the ~7 links the skip link exists to bypass were
still in the way. WCAG 2.4.1 in letter, not in practice.

| route | before Enter | after Enter (before) | after Enter (now) |
|---|---|---|---|
| `/` | A "Skip to main content" | `BODY` | `MAIN#main-content` |
| `/project/herbalink` | same | `BODY` | `MAIN#main-content` |
| `/blog/taste-is-the-whole-job` | same | `BODY` | `MAIN#main-content` |

Tab 2 now lands inside the content on all three ("See My Work", "View the live
site", "Home" breadcrumb). Fixed in the link, not by adding `tabIndex={-1}` to
all **thirteen** `#main-content` landmarks — one handler covers every page and
every page added later.

### 2. 86 animations never asked whether the reader wanted motion (`bd1d6449`)

`prefers-reduced-motion` was honoured in **eleven** components through
`useReducedMotion()` and ignored by the other **86** `initial={{ … }}`
animations, because Framer Motion does not consult the setting unless asked.

Measured with Chrome emulating `reduce`: whole `<section>`s on `/` and
`/services` mounted at `opacity: 0, translateY(20px)` and animated in; the
header arrived from `translateY(-97px)`.

**The CSS blocks could never have caught this.** `index.css` has three
`@media (prefers-reduced-motion: reduce)` rules and they are irrelevant here —
Motion writes transforms as *inline style*, so there is no transition whose
duration a stylesheet can shorten. This is the "declared is not rendered"
family again, from the other side: the site declared it respected the setting
in CSS and did not.

`MotionConfig reducedMotion="user"` is the one-line form of the per-component
check. Transforms dropped for readers who asked; **opacity kept**, which is the
point — content still fades in rather than sticking at the `opacity: 0` it was
authored to start from.

| route, `reduce` on | in-flight animations before | after |
|---|---|---|
| `/services` | 4 | 1 |
| `/blog` | 2 | 1 |
| `/` | 3 | 3 |

The single remainder on `/services` and `/blog` is a statically muted
paragraph at `opacity: 0.70` with `transform: none` — not an animation.
**`/` is unchanged and that is correct**: its two residual entries are the
header in its by-design hidden state over the hero, and a `whileInView`
section that has not been scrolled to yet. Neither is a transform animation
Motion can skip, and the second is the same reveal behaviour
`check-visible-content` now documents.

### 3. Half the ManuscriptRx hero was unreachable without a pointer (`da4a3578`)

The 3:1 product board renders **720px wide inside a 375px window** and scrolls
sideways. Keeping it legible rather than shrinking it is the right call and is
not what changed. Two things were missing from it.

- **No keyboard route.** A scroll container is only keyboard-scrollable if it
  can take focus. It could not, so arrow keys did nothing and 345px of the hero
  had no keyboard access at all (WCAG 2.1.1). `tabIndex={0}` with
  `role="group"` and a name from the image's own alt: measured `scrollLeft`
  **0 → 240** on six ArrowRight presses.
- **Nothing said it scrolled.** A touch device hides the scrollbar until the
  gesture starts, so a cropped board reads as a rendering fault rather than an
  invitation. A right-edge fade is the cue — `pointer-events-none` so it cannot
  eat the swipe, `md:hidden` so it can never veil a board that fits. Verified
  `display: none` at 1440, where `scrollWidth === clientWidth` (1216 = 1216).

Known cost, recorded rather than hidden: a tab stop on desktop that does not
scroll. Cheaper than 345px of unreachable hero.

### 4. Footer links asked the screen's width whether the reader had a mouse (`3ca59560`)

`min-h-11 lg:min-h-6` — 44px up to 1024px, 24px above. `lg:` is a **width**
query standing in for "has a pointer", and a 1024px touch tablet in landscape
or any touchscreen laptop got 24px rows. One `@media (pointer: coarse)` rule
asks the actual question; mouse users keep the compact footer.

Carried as a known-open item since 2026-11-27 and deferred twice as "real but
narrow". It was one rule.

**Stated separately, because the playbook insists on it:** 24px rows with
`space-y-3` **pass** WCAG 2.5.8 via the spacing exception — 36px between target
centres against a 24px requirement. This is the site's own 44px preference, not
a compliance failure. Those are different sentences.

### 5–7. Three gates, and what they were actually measuring

- **`check-image-captions` had two dead filters and printed a tick for both**
  (`95f64145`). Its case-study half selected `src/pages/*CaseStudy.tsx`
  containing the string `SimpleCaseStudyPage` — **deleted by `9723d03d`**
  ("Restore the site to May 18 2026"). Zero files matched, so it reported
  "0 case-study images … all captioned" on every build. Its cover half matched
  `coverImage:` followed by a **quote**, and thirteen posts assign an imported
  module, so it counted 36 covers on a library of 49 and the missing thirteen
  looked like posts without a cover.
- **`check-visible-content` claimed the site and measured the snapshot**
  (`01c0fa6b`). Wording only; backlog item 18.

Full reasoning for both is in `docs/growth-log.md` under this date, since the
caption rewrite is where the interesting measurement lives.

### Triaged to artefact — six findings that were not findings

Each cost a probe, and each is a trap worth not re-walking:

1. **"Skip to main content" measured 1×1 and flagged as a sub-44px target on
   every route.** It is `sr-only` until focused. Measuring it unfocused
   measures a state no user is in — the `.focus()`-versus-`Tab` lesson in a new
   costume.
2. **"Scroll to top" measured 39×39 at 1440.** It is **44×44**; the sweep
   caught it mid-`transition-all` as it scaled in. Measure a control after it
   settles.
3. **A `/blog` card's only link measured 245×25.** The card already carries a
   stretched `::after` covering the whole card, so the real hit area is the
   card. **`getBoundingClientRect()` does not include a pseudo-element** — a
   bounding rect cannot see a stretched link, so this class of fix always looks
   un-done to a sweep.
4. **`<h2>`s at 1×1 with their text clipped on the case studies.** They are
   `sr-only` landmark headings ("Overview Section", "Research Section"). The
   probe truncated the class list at 70 characters and cut `sr-only` off the
   end. Print the whole class attribute.
5. **17 images "with no `alt` attribute at all" on `/blog`.** They carry bare
   `alt`, with no `=` — which HTML parses as `alt=""`, the correct value for a
   decorative card image. `'alt=' not in tag` is the wrong test; the serializer
   writes empty attributes without the equals sign.
6. **`line-clamp` paragraphs and `sr-only` spans reported as "clipped text".**
   Deliberate truncation and a 1px live region. `overflow: hidden` with
   `scrollHeight > clientHeight` describes both a bug and two normal patterns.

### Measured clean, and recorded as a result

- 15 routes × 3 viewports: no horizontal overflow, no upscaled images, one
  `h1` per page, no heading-order breaks. The one overflow hit
  (`hifi-screens-row.webp` at 740px on a 375px viewport) is improvement 3's
  deliberate scroller, not a layout bug.
- Contrast: clean at 375 and 1440 across 13 routes, before and after the fade
  was added.
- Ambiguous or duplicated link text across all 67 built pages: **zero**. No
  "learn more", no "click here", and no case of one link text pointing at two
  destinations.
- Images missing `width`/`height` across all 67 pages: **zero**.

---

# 2026-12-02 — morning run

**Seven UI/UX improvements in six commits, held locally. No push (morning).**

Reconciliation first: the last five scheduled runs are accounted for. No dead
runs. One `skipped` row remains at 2026-11-26T02:10Z with reason
`not_recorded`, unchanged and still benign. Working tree was clean at start,
nothing unpushed, and a stale `vite preview` on 4199 was left running by last
night's run — killed before anything was captured, since a reused preview
serving a stale build is one of this playbook's own traps.

The deterministic surface was already clean before this run touched anything:
metadata 0 problems across 67 routes, 0 shared OG cards, 0 routes where git is
newer than the declared date, contrast clean at 375 and 1440. So every
improvement below came out of inspection, not out of a checker.

### 1–2. The main menu had no name, and told voice users the wrong one (`37088773`)

Two defects in the header, both measured across all 67 built routes.

**The primary desktop `<nav>` was the site's only unnamed landmark.** Four of
the five name themselves — "Footer navigation", "Site navigation" (the mobile
twin of this same menu), "Breadcrumb navigation", "Case study sections". A
screen-reader user listing landmarks heard one bare "navigation" among the two
or three on every page. It takes the mobile menu's name because it is the same
menu, and only one of the two is ever in the accessibility tree.

**`aria-label={... ? 'Contact' : link.name}` on the nav links.** For every link
but one it restated the visible text verbatim; for "Contact Me" it shortened it
to "Contact" — **WCAG 2.5.3 Label in Name, Level A, on all 67 routes.** The
concrete cost is a voice-control user reading the screen, saying "click Contact
Me", and not matching. Deleted rather than corrected in both menus, which
shared the expression: the link text was already a correct name.

Verified with Chrome's own accessibility tree rather than inferred from markup.
The footer's "Contact" link is unchanged and correct — its visible text *is*
"Contact".

### 3. "Opens in a new tab" was written, shipped, and never announced (`f6ca5053`)

`aria-label="View the live site"` on the case studies' outbound button. An
aria-label replaces the element's entire contents as its accessible name, so it
was doing two kinds of damage at once:

- The visible "View live" was absent from the name — 2.5.3 again. A previous
  run had deliberately settled on "View live" as the site's one wording for
  this action; the attribute contradicted that decision silently.
- The `<span class="sr-only"> (opens in a new tab)</span>` directly beneath it
  was **unreachable**. Someone added that warning on purpose and no screen
  reader had ever read it.

**Same family as `coverCaption`:** a thing populated, enforced, and consumed by
nothing. The general lesson, worth more than the fix: *after you set an
accessible name, check what it replaced.* Deleting the attribute restores both
— Chrome now computes "View live (opens in a new tab)".

Site-wide sweep of all 67 routes for this class: **2 violations before, 0
after**, and **1 aria-label swallowing an sr-only child before, 0 after**.

### 4. Five case studies told the header nothing about where the reader was (`285944f0`)

Every other nav item marks its whole section — `/blog` matches `/blog/*`,
`/services` matches `/services/*`, `/store` matches `/store/*`. Case Studies
could not, because it is the only item whose section pages live under a
different prefix (`/project/*`) while the nav item is the homepage anchor
`#case-studies`, and on any route but `/` the scroll effect sets
`activeSection` to `""`.

Measured: all five of `/project/{herbalink,dae-search,catchbuddy,
email-creation-ai,business-management}` returned **zero** `aria-current` links
in the header, while `/blog/<post>` and `/services/<page>` both correctly
marked their section. The case studies are the strongest evidence on the site
and were the one page type giving no sense of place.

`isProjectPage` was already computed one scope up and used by nothing but the
header visibility rule. Both menus share `isLinkActive`, so one change fixed
desktop and mobile.

Recorded honestly: `'page'` is not strictly the right token for a link that is
not this exact page — `'true'` is. But `/blog/<post>` has emitted `'page'` for
`/blog` for as long as it has worked, and introducing a second token for the
sixth route is worse than matching the five.

### 5. The header and the footer called the same destination two things (`61242925`)

`/#case-studies` is "Case Studies" in the header and was "Projects" in the
footer — on all 67 pages, in the two pieces of furniture present on every one.
The anchor is `#case-studies` and the section it lands on is the case studies;
the footer was the only thing on the site using that word.

Found by collecting every link text per href across all 67 routes. **The same
sweep is the reason this fix is one word and not twelve:** it also surfaced
"Get in touch", "Start a conversation", "Tell me about the project" and six
more for `/contact`. Those are deliberate in-prose voice and were left alone.
Flattening them would have been the wrong reading of the finding. The defect is
the *permanent chrome* disagreeing with itself, where a reader is entitled to
assume one name means one place.

### 6–7. Proof that the reader can actually open (`a4eb9cff`)

Logged in full in `docs/growth-log.md` — it closes backlog item 21 and the
interesting measurement is commercial. In UI terms: the proof cards on three
service pages went 1 → 3, 1 → 2 and 1 → 2, external ones carry a visible
"Live" badge, `rel="noopener noreferrer"`, and an sr-only new-tab warning with
**deliberately no aria-label**, applying improvement 3's lesson in the same
run.

One self-inflicted defect, caught and fixed before commit: with no text node
between the title and the badge, the computed name came out `"StipsLIVE"`. The
separating space is load-bearing. Measured, not assumed.

### Measured clean, and recorded as a result

- **Reflow at 320px across 13 routes: zero horizontal overflow.** (WCAG 1.4.10)
- Heading order: no skipped levels, no empty headings, exactly one `<main>`, `lang="en"` everywhere.
- Duplicate `id`s across the sweep: zero. Focusable elements inside `aria-hidden`: zero.
- Iframes without a `title`: zero. Autoplay videos anywhere on the site: **zero** — so WCAG 2.2.2 does not arise, and the `EditableVideo` autoplay branch is dead code rather than a defect.
- `div`/`span` carrying a click handler with no role and no tab stop: zero.
- Focus indicators: no interactive element lost its indicator across 30 focusables per route at both widths.

### Triaged to artefact — seven findings that were not findings

Each cost a probe. Each is a trap worth not re-walking.

1. **`/project/dae-search` never reached `networkidle`, both viewports**, with
   a 550 KB mp4 requested twice and unfinished after 12 s. Not a site defect:
   **`scripts/_srv.mjs` does not implement HTTP Range.** It answers a
   `Range:` request with `200` and the full `Content-Length`; production
   answers `206` with `accept-ranges: bytes`. Chrome stalls on the local
   server only. **Any page with a `<video>` will hang `networkidle` under
   `_srv.mjs` — use `waitUntil: 'load'`.** This is now the second tooling
   artifact in this log to masquerade as a page bug.
2. **39 elements "still invisible after a full scroll" on the homepage**,
   including the whole live-products section. The probe scrolled 500px every
   120 ms and outran the IntersectionObserver reveal. At a reader's pace
   (400px every 650 ms) the count is **0 at both `prefers-reduced-motion`
   settings**. "Measure a control after it settles" now has a scroll-speed
   corollary.
3. **Eight links "with no accessible name" on `/`.** They wrap an `<img>` and
   take their name from its `alt`. A name probe that ignores `img alt` invents
   this finding every time. Re-measured counting alt: **zero**.
4. **"Read More" as ambiguous link text on the blog cards.** It is a
   decorative `<div>` inside a card whose stretched link carries the title —
   not a link at all. The previous run's "zero ambiguous link text" stands.
5. **`textarea[message]` missing `autocomplete`.** There is no valid
   autocomplete token for a free-text message field; 1.3.5 covers fields about
   the *user*. The contact form is settled and was not otherwise touched.
6. **The amber "Not for:" callout narrower than its siblings at 1440** (509px
   against 720px). That is the `max-w-measure` prose cap from the 2026-12-01
   run doing its job. A prose block being narrower than a card is the design.
7. **"The H1 is missing from `/services/prototype-to-ship`."** It is present,
   48px, opacity 1, at y=208 clear of a 97px fixed header. A `fullPage`
   screenshot composites `position: fixed` elements at the scroll offset, so
   the header painted over the hero. **Do not read layout off a full-page
   screenshot of a page with a fixed header.**

---

# 2026-12-02 — evening run

**No dead runs.** `list_task_runs` for `barskydesign-auto-improve`: 44 total,
the morning run at 2026-12-02T14:11Z `succeeded` with 7 commits held locally
exactly as the morning schedule requires, and the two before it succeeded and
pushed. Working tree clean at start, 7 unpushed commits reconciled and
confirmed as the morning's, `main`, no other agent in this repo
(`pgrep -f 'vite preview'` empty at start).

Nine UI/UX improvements against a target of ten. The tenth is not padded in:
the deterministic surface was already clean before this run touched anything —
metadata 0 problems across 67 routes, 0 shared OG cards, 0 dead links or
anchors, contrast AA clean, 0 stale declared dates, prose integrity clean — so
every finding below came out of inspection, and nine is what inspection
justified.

## 1. The only route home from the header was mouse-only (`7aa30110`)

**The run's most serious finding.** `ProfileAvatar` rendered
`<div className="relative" onClick={scrollToHomeTop}>` wrapping an
`IdentityBadge` given `ariaLabel="Go to homepage"`. Three things followed, all
measured with Chrome's own accessibility tree on `/services` and
`/blog/design-systems-that-get-used` at 1440 and 375:

- **`aria-label` on a plain `<div>` is ignored.** A bare `div` computes to
  `role="generic"`, where `aria-label` is unsupported. The string appeared in
  **no node of the tree**. The only nodes naming the badge were
  `image: "Hiram Barsky profile photo"` and `text: "Hiram Barsky"`.
- **Not a tab stop at either width.** Tab went skip link → nav links at 1440,
  skip link → "Open navigation menu" at 375. At 375 the header's *only* tab
  stop was the menu button.
- **`navLinks` has no "Home" item** — Case Studies, Services, Store, Blog,
  About, Contact Me. So the avatar was the header's only way back to the
  homepage, on all 67 pages, available to a mouse and to nothing else. **WCAG
  2.1.1 Keyboard, Level A.**

`IdentityBadge` has always done `const Wrapper = to ? Link : "div"` and
ProfileAvatar simply never passed `to`. The capability was built, typed, and
used by nothing — the `coverCaption` family, a third time. The fix is `to="/"`.

The wrapper keeps its `onClick` so the "already on `/`, scroll to top" behaviour
survives: a click on the Link, including the synthetic click Enter fires,
bubbles to it. The global `:focus-visible` rule (added 2026-12-01) covers the
new link, so no indicator had to be written.

**After:** second tab stop on every route at both widths, and the tree reports
`link: "Go to homepage"`.

**The general lesson, worth more than the fix:** an `aria-label` is only as good
as the role underneath it. Setting one on a `div` is indistinguishable, in the
source, from setting one that works.

## 2. A whole auto-hide-on-scroll feature that no component rendered (`bbdc0958`)

`headerHidden` in `useHeaderNavigation`: state, a scroll-direction check against
`lastYRef`, a menu-open reset effect, and an entry in the hook's return value.
Grepped across all of `src/`: the only occurrences were its own declaration, its
two setters and the return key. `Header.tsx` destructures eight fields from this
hook and that is not one of them.

Two costs, not one. A reader of that file believes this site hides its header on
scroll — it does not, on any route. And `setHeaderHidden` ran on every scroll
event past 120px and flipped on every change of direction, so each flip
re-rendered `Header`, `Navigation` and `MobileMenu` to produce no change on
screen. `lastYRef` and `isMenuOpenRef` went with it; nothing else read either.

## 3. A media query feeding nothing, and a constant contradicting its comment (`e4dd5b49`)

`const isMobile = useIsMobile()` in `Header.tsx`, read by no JSX in the file.
`useIsMobile` subscribes to a width media query and sets state on each crossing
— a resize listener and a re-render per crossing for a value nobody consulted.
Same shape as the footer defect of 2026-12-01: asking the screen's width a
question the layout answers in CSS.

`const shouldShowLogo = true` sat under a comment describing a condition — "not
on homepage (immediate) OR on homepage after scrolling past hero" — that the
value had stopped expressing. A permanently-true constant guarding JSX, under a
comment saying otherwise, is how the next reader comes to believe a behaviour
the site has not got.

## 4. Every case-study section announced itself twice (`6105dbff`)

Ten sr-only `"<X> Section"` labels per case study were `<h2>` elements, each
sitting immediately before a **visible** `h2` saying the same thing. From the
accessibility tree on `/project/herbalink`:

```
h2 "Overview Section"            h2 "Overview"
h2 "Research Section"            h2 "Gathering insights"
h2 "Problem Section"             h2 "Problem to Solve"
h2 "Key Insights Section"        h2 "Key insights"
h2 "My Thought Process Section"  h2 "My Thought Process"
h2 "Ideation Section"            h2 "Multiple iterations"
h2 "What Didn't Work Section"    h2 "Lessons Learned"
h2 "Outcome Section"             h2 "Outcome"
h2 "More Work Section"           h2 "More Work"
h2 "Contact Section"             h2 "Get in Touch"
```

A user walking the page by heading heard every section twice — ten extra stops
per case study, on five case studies. **herbalink's outline went 41 headings to
31.**

`aria-labelledby` references *any* element, so a `<span class="sr-only">` names
the region exactly as well while staying out of the outline. `" Section"` was
dropped at the same time: the `<section>` already announces as "region", so
"Overview Section, region" said it twice.

**Four labels deliberately not converted** — `user-testing`, `final-product`,
`post-launch`, `technical`. Their sections have no visible `h2`, only an `h3` or
nothing, so the sr-only `h2` is what keeps the outline from skipping a level.
That is a measurement, not a guess: **verified after the change on all five case
studies — skipped heading levels 0, and every one of the 11–16
`aria-labelledby` regions per page still resolves to a named element.**

## 5. Each blog card was two links to one post, with two names (`10071256`)

`BlogPreview`'s thumbnail `<Link>` took `alt={post.title}`, so its accessible
name was the bare title — while the "Read More" link in the same card is named
"Read More: `<title>`". The same destination appeared as two adjacent links with
two different names, and the title was announced three times per card (image
link, heading, Read More). Three cards on the homepage, three on `/contact`.

`BlogLanding`'s identical card had already decided this the other way: `alt=""`,
thumbnail decorative, one link on the title. **Two components rendering the same
card disagreed on the same question** — the same class as the header/footer
calling one destination two names, found this morning.

Resolved the W3C way for a redundant link beside a text link to the same
resource: out of the accessibility tree and out of the tab order, so it stays a
mouse affordance and stops being a second announcement. `aria-hidden` and
`tabIndex={-1}` go together — `aria-hidden` alone on something focusable is its
own defect, and improvement 4 is the mirror image of that mistake in the same
run.

**After, both pages: zero `/blog/*` hrefs with more than one exposed link.**

## 6. The homepage's two widest paragraphs had no measure at all (`d1bc2179`)

Measured at 1440 against each element's own rendered character width:

| paragraph | before | lines |
|---|---|---|
| `BioSection` lead | 101 cpl / 800px | 2 |
| `BioSection` "Where AI fits" | 95 cpl / 752px | 3 |

They were the two widest body paragraphs on the site. The cause is growth
backlog item 19: the wrapper's `max-w-none` overrides a 65ch cap that `prose`
never applies, because `@tailwindcss/typography` is installed and not
registered. So these two runs had **no cap** — their width was whatever the card
gave them.

`max-w-measure` (53ch) is this site's one body measure, already on 20+
components. **After: 101 → 80 cpl and 95 → 64 cpl.** 80 is the top of the 45–80
band rather than the middle of it, which is the honest number: the lead is 20px
type, and 53ch at 20px is wider than 53ch at 16px.

The two-column grid between them is untouched — its paragraphs already sit near
48 cpl, and capping the grid would be a layout change rather than a measure fix.
The wrapper keeps `max-w-none`; deleting the dead `prose` classes is item 19's
option 2 and Hiram's call.

## 7. The one sentence explaining how to buy was set as fine print (`016530a4`)

"Sold by request — tell me which one and I will send a payment link and the
files." On `/store`: **12px** against the product description's 14px and the
long-form sections' 16px — the smallest body text on the page — and the only
centred multi-line run on it, two lines at 375px where every other paragraph is
left-aligned.

It is also the sentence that answers what pressing "Request this" does: no
cart, no checkout, a payment link by reply. A buyer's single uncertainty was
styled as a disclaimer. Matched to the description directly above it — 14px,
left-aligned.

## 8. An external-link icon on an internal link (`dba63120`)

Three findings, one cause: `/store`'s custom-work block was written to a
different standard than the page around it.

- **The icon was `ExternalLink` on a `<Link to="/contact">`** — internal route,
  same tab. The one thing that icon communicates is "this leaves the site", and
  it was saying it falsely. `ArrowRight` is what every other internal next-step
  control here uses. Swept the rest: the site's two other `ExternalLink` uses
  are both on `target="_blank"` links carrying an sr-only new-tab warning, so
  this was the only one.
- **Title Case against the page's own sentence case.** "Need Something Custom?"
  and "Request Custom Work" against "Case study templates", "Why these exist",
  "Who they suit", "Read this first — it's free" and the cards' "Request this".
  One heading in five broke the page's convention. **After: all six h2s
  sentence case.**
- **Agency boilerplate** — "Can't find what you're looking for? Let's create a
  custom solution for your specific needs" — on a page that otherwise says
  "Most portfolio case studies fail the same way".

## 9. The 404 page described this work better than the homepage did (`8690d14f`)

The homepage's related-links section carried "Comprehensive design solutions for
modern businesses", "Insights on design, technology, and business growth" and
"Real projects with measurable results" — for the three destinations
`src/pages/NotFound.tsx` already describes as "Design through React front end,
database and launch", "Notes on shipping software that holds up", "How the work
actually went, decisions included".

**Taken from there rather than written fresh**, so this is settled copy reused,
not new claims. "Real projects with measurable results" went for a second
reason: an unsourced measurable-results claim is the shape of thing the
flagged-facts list exists to keep off the page.

Titles aligned to the header and footer, which a previous run harmonised to one
name per destination; "Latest Blog Posts" and "UX Design Services" were two more
names for `/blog` and `/services`. The heading "Explore More Resources" used
the word "Resources", which appears nowhere else in this site's interface —
grepped across `src/`, the only other occurrence is a `<title>` for `/store`.
Now "Where to go next".

## Measured and recorded as a result, not a change

- **Reflow and overflow at 375 and 768 across 12 routes: zero horizontal
  overflow, zero elements clipped outside the viewport.**
- **No image on any inspected route is missing intrinsic dimensions** — the
  `width`/`height` or `aspect-ratio` sweep returned nothing at either width, so
  there is no CLS source of that kind to fix.
- **Navigation handoff at the `lg` breakpoint is clean.** Probed 1000, 1024,
  1100, 1200, 1279, 1280, 1300: the mobile menu button at 1000, six nav links
  from 1024 up, never both and never neither. The suspected 1024–1279 dead band
  does not exist.
- **Sub-12px type is 10 elements on 6 routes**, all 10.88px (`text-[0.68rem]`)
  eyebrows and "Live" badges. Small, but confined to labels — not a body-copy
  problem.

## Triaged — findings that were not findings

Each cost a probe. Each is a trap worth not re-walking.

1. **"The header is hidden at every viewport width on the homepage, at every
   scroll position."** It is not. `shouldShowHeader = !isHomePage ||
   isScrolledPastHero`, and the homepage threshold is
   `min(introBottom - 10, innerHeight)`. The probe used a viewport height of
   812 and scrolled to **800** — eight pixels short — then scrolled back up and
   concluded the header never returns. **Scroll past `innerHeight`, not past a
   round number.** This nearly became the headline finding of the run.
2. **"17 content images on `/blog` have `alt=""`."** They are card thumbnails
   whose stretched link carries the title. `alt=""` is the correct choice and
   `BlogLanding`'s comment says so. (The *inconsistency* with `BlogPreview` is
   improvement 5; the empty alt itself is right.)
3. **"Inline prose links are 15–20px tall touch targets at 375px."** WCAG 2.5.8
   Target Size (Minimum) explicitly exempts targets "in a sentence or whose
   size is constrained by the line-height of non-target text". Every one of
   these is an inline link in running prose. Not a violation.
4. **"The skip link is a 1×1px target."** That is the `sr-only` pattern; it
   becomes a full target on focus. Measured as the first tab stop on every
   route.
5. **"Case-study `<h2>`s carry visible typography classes while clipped to
   1px."** True — `HeadingHierarchy` merges `getHeadingStyles()` with the
   caller's `className`, so `sr-only` wins the layout and the type classes are
   dead. Harmless styling noise on the four headings that remain sr-only;
   recorded, not committed, because no visitor sees a difference.
6. **"`/services` runs prose at 107 cpl"** — backlog item 16's headline. It is
   **85** now, fixed by an earlier run. Item 16's table is stale; see the
   correction filed against it in the backlog.
7. **Line length needs a line count beside it.** Item 16 listed `/` at 97,
   `/about` at 103 and `/services` at 107 and read as a site-wide measure
   problem. Measuring **lines** as well as characters: every one of those wide
   paragraphs is a 1–3 line lede. A 2-line lede at 97 cpl is not a
   line-tracking defect; a 3-line body paragraph at 95 is, which is why
   improvement 6 is two paragraphs and not twelve. **cpl without a line count
   overstates the problem.**

## Production verification — 2026-12-02 evening batch

Pushed `28117911..3aa4d988` (21 commits: this run's 14 plus the morning's 7).
Polled `https://barskydesign.pro/llms.txt` on a 30s interval until the new
build answered, then checked the live site rather than the local one.

| change | checked on | result |
|---|---|---|
| header home link | `/services`, `/about`, `/project/herbalink` | `aria-label="Go to homepage"` present once per route, on an `<a href="/">` |
| case-study region labels | `/project/herbalink` | 10 `<span id="*-heading" class="sr-only">` labels; the 3 remaining `<h2>…Section</h2>` are the load-bearing ones that page renders |
| footer Dribbble link | `/`, `/store`, `/blog` | present on all three |
| store copy | `/store` | "Need something custom?" 1, "Need Something Custom?" **0**, "Request custom work" 1, fine print now `text-sm` |
| homepage section | `/` | `<h2>Where to go next</h2>`, "Explore More Resources" 0, "Comprehensive design solutions" **0**, "Notes on shipping software that holds up" present |
| entity consistency | 5 routes, every live `ld+json` block | org `url`: **one** value, `https://barskydesign.pro/`; `address`: **one** distinct PostalAddress incl. Clifton; `sameAs`: LinkedIn, GitHub and Dribbble on every node |
| `llms.txt` | live | line 99 "Ring Rival"; line 59 still "Ring-Rival" (generated blog excerpt — correct) |

**One measurement artefact worth recording.** A plain-string grep for "Where to
go next" on the live homepage returned **0** while the heading was in fact
present. `SectionHeader` renders each word in its own element, so the rendered
text is `Where | to | go | next` in the markup. The `<h2>` extracted with a tag
regex reads "Where to go next" correctly. **Do not verify `SectionHeader` copy
with a substring grep** — strip the tags first, as the second check did.

---

# 2026-12-03 — morning run

Eleven UI/UX improvements, twelve commits, **held locally — not pushed**, per
the morning half of the twice-daily contract. Production verification of this
batch therefore belongs to the evening run.

Every gate green before and after: typecheck 0, build EXIT 0, internal links
67 pages / no dead links or anchors, prose integrity 49/49, visible content
68 bodies, captions 29 + 58 (13 covers still the open decision),
`check-content-dates` 51 routes / 0 stale, contrast "no text box fails AA",
`seo_audit_all_routes.py` 67 routes / 0 problems.

## What the run went looking for, and with what

A fresh sweep rather than the backlog: a Playwright walk of seven routes at
375 and 1440 checking duplicate ids, heading order, nameless controls,
`target="_blank"` without `rel`, ambiguous link text, unlabelled landmarks,
duplicate region names, images without dimensions, sub-24px targets,
horizontal overflow and unlabelled fields; then a second pass for
focusable-but-invisible controls, duplicate accessible names, nested regions
and missing `aria-current`; then a literal Tab walk; then a byte-weight
measurement at 375px against **production**, not the local build.

The byte measurement is what found the largest thing in this log for weeks.

## 1. The header's hover greeting was 9MB of a phone's page load (`af7132c2`)

**Measured on live barskydesign.pro at 375px:**

| route | page total | of which hiram-barsky-wave.mp4 |
|---|---|---|
| `/` | 4.48MB | **1,810KB** |
| `/project/catchbuddy` | 15.75MB | **9,183KB** |

A 1.84MB file transferring 9.2MB is Chrome hunting the `moov` atom in a clip
that is not faststart. Seven requests, logged: `bytes=0-`, then the tail at
`bytes=1835008-`, then `32768-`, `196608-`, `294912-`, `819200-`,
`1048576-` — each an open-ended range Netlify answers to EOF.

`ProfileAvatar` passes `autoPlay={false}`; the clip is a hover greeting, and
its own comment says so. `IdentityBadge` still asked for `preload="metadata"`.
The header renders on all 67 routes, so every page paid it, and **on a touch
device there is no hover at all** — every one of those bytes bought an effect
that can never fire there.

`preload="none"`. The still avatar is what shows until `handleMouseEnter`
calls `play()` either way.

Local re-measure after the fix: `/` 5.48MB → **3.72MB**, `/project/catchbuddy`
14.65MB → **12.89MB**. (Local figures are inflated because `scripts/_srv.mjs`
ignores Range; the production figures above are the honest ones, and
production cannot be re-measured until the evening push.)

## 2. The avatar clip kept its index at the end of the file (`4e12d3e7`)

`mdat` before `moov`. Remuxed `-c copy -movflags +faststart`: same
1,844,232 bytes, same h264 1080x1080 / 5.08s / 122 frames, video stream MD5
`b762e26eedce3b97ee31e984fa40e58c` **identical before and after**. Nothing
re-encoded. Matters even under `preload="none"`: a hover now starts on the
first request instead of after a walk.

## 3. Every case-study image had a second tab stop you could not see (`21deaaaa`)

Tab walk, `/project/herbalink`, before:

```
12. IMG    "Click to view User research board: 1"   op=1
13. BUTTON "View full size"                        op=0
14. IMG    "Click to view Affinity map of interv"   op=1
15. BUTTON "View full size"                        op=0
```

`MaximizableImage` already makes the `<img>` the control — `role="button"`,
`tabIndex={0}`, `onClick`, `onKeyDown`, a name carrying the alt. The stretched
`ImageOverlay` button was a second control over the same pixels, at
`opacity-0` until hover: focus landed on something invisible (WCAG 2.4.7) and
a screen-reader user heard "View full size" four times on herbalink, seven on
the longer studies, with nothing to tell them apart.

Now `aria-hidden` + `pointer-events-none`, so the click falls through to the
image. `onMaximize` removed from the props rather than left unused.

## 4. The name on every case-study image told the reader which device to use (`6a9f3534`)

`aria-label={`Click to view ${alt} in full screen`}`, on all 29 case-study
figure images. "Click" is the one input this control does not need, and it is
the literal string a voice-control user has to say. "In full screen" was also
untrue — `maximizeImage` opens `ImageMaximizer`, an in-page lightbox.
Now `View {alt} full size`.

## 5–6. A region called "Problem" inside a region called "Problem" (`c3661f63`, `6a7282d1`)

Resolving every `main section[aria-labelledby]` on a case study:

```
Problem        inside  Problem
Key insights   inside  Key insights
```

`StructuredCaseStudyLayout` wraps both components in a `<section>` labelled by
an sr-only span, and both components declared a second region of the same
name — `ProblemCallout` by its eyebrow, `KeyInsightsRow` by its visible `<h2>`.
2026-11-17 removed the duplicate **ids** here and left the duplicate **names**.
Both are `<div>` now; the visible `<h2>` stays, the orphaned label ids do not.

## 7–8. Seven cards of prose per study were keyboard stops that did nothing (`3978be28`, `2f1c3155`)

```
16. DIV "1 Trust signals first credentials an" op=0 352x198
17. DIV "2 Personalization wins condition-spe" op=0 352x198
18. DIV "3 Continuity matters booking + notes" op=0 352x198
```

`tabIndex={0}` on cards holding a number, a heading and a paragraph — nothing
to activate, and at stop 16 still at `opacity 0` waiting for its scroll
reveal. Three in Key insights, four in Multiple iterations, on each of the
five studies. The Multiple iterations cards were worse: no role and no name,
so focus landed on an anonymous block of text.

The `focus-within:` rings went with them — every child of those cards is a
`span`, an `h3`, a `p` or a Badge (which renders a `<div>`), so nothing inside
could take focus and the ring could never match.

## 9. A Loom embed eight screens below the fold loaded for every visitor (`44da0979`)

Live `/project/dae-search` at 375px: **107 requests, 68 of them third-party.**

```
630KB  33 req  cdn.loom.com
  1KB  10 req  www.loom.com
  0KB   7 req  luna.loom.com
 71KB   2 req  ds-cdn.prod-east.frontend.public.atl-paas.net
     + api.atlassian.com, xp.atlassian.com, as.atlassian.com,
       api-private.atlassian.com, bad-builds.loom.com, o398470.ingest.sentry.io
```

The iframe sits at **top=6866px** on an 812px-tall viewport — about eight and
a half screens down — with no `loading` attribute. A reader who opened the
study and left after the hero still downloaded 700KB of embed and still
appeared in Loom's and Atlassian's telemetry for a video they never reached.
`loading="lazy"` on all three embed sites.

## 10. The one header link that never said "you are already here" (`093113de`)

`Navigation.tsx` and `MobileMenu.tsx` both set `aria-current="page"`. The
profile badge became a real `<Link to="/">` on 2026-12-02 and was left out, and
it is the header's only route to the homepage — `navLinks` has no "Home" item.
`ariaCurrent` is a typed prop, so the only value it accepts is the one Link
expects. After: the homepage's `navNoCurrent` is `/#case-studies` alone, which
is a fragment and wants none.

## 11. The related-work card was a 528x352 link announced as "link" (`bdca4e19`)

Found **verifying this run's own work.** With the image stops cleaned up, the
Tab walk read:

```
19. A ""                                    op=1 528x352
20. A "View Case Study : CatchBuddy: Trust " op=1 160x44
```

`SingleCaseStudyPreview.renderMedia`'s video branch wraps a `<video>` in a
`<Link>`, and a `<video>` has no alt — so a half-screen target had no
accessible name by any route. This is `10071256`'s blog card again: two links
to one destination, one nameless. `aria-hidden` + `tabIndex={-1}` on both
branches; the named "View Case Study" link beneath is the control.

**Tab walk after all eleven:** 20 stops on a case study, every one visible and
distinctly named. Before: 22+ including seven invisible or nameless.

## Measured and recorded as a result, not a change

- **All six live products answer 200 with a real title** (2026-12-03):
  firelion.me, catchbuddy.fit, herbalink.live, stips.bet, ringrival.today,
  recastvid.com. The playbook requires this before citing a count; backlog
  items 23 and 24 stay Hiram's call.
- **28MB of unreferenced video ships in every deploy.** The five
  `public/uploads/lovable-uploads/*-hero.mp4` files (fire-lion 10.8MB,
  dae-search 5.1MB, catchbuddy 5.2MB, ring-rival 4.0MB, email-creation-ai
  2.9MB) are referenced by nothing in `src/` or anywhere else in the repo — the
  only hits are old Lighthouse reports under `barskydesign.pro-audit/`, which
  is evidence they *were* once rendered. All five also have `mdat` before
  `moov`. **Not deleted:** removing case-study media without asking is the one
  rule this loop will not bend. Filed as backlog item 29.
- **`ProjectVideo` renders `<video>` with no `poster` and no `preload`.**
  Recorded, not changed: Chrome's own default is the conservative one, and
  picking a poster frame for each clip is a visual decision.
- **`MaximizableImage` puts `title={alt}` on the image** as well as the
  aria-label. A tooltip repeating the alt over an image that already carries a
  visible caption. Real but minor; some screen readers append it as a
  description, producing a stutter after the name. Left alone this run.

## Triaged — findings that were not findings

1. **"Three homepage links to blog posts have no accessible name."** They carry
   `aria-hidden="true" tabindex="-1"` — the cover-image half of the blog card
   that `10071256` fixed yesterday. **A nameless-control sweep must exclude
   `aria-hidden` and `tabindex="-1"` or it re-reports yesterday's fix as a
   bug.** The second sweep did; the first did not.
2. **"An unnamed INPUT is focusable while invisible on every route."** It is
   `<input type="hidden" name="form-name">` at `display:none`, which is not
   focusable, plus the Netlify honeypot which already has `tabindex="-1"`. The
   contact form's real fields each have a `<label>`. The form is settled and
   was not touched.
3. **"The skip link is a 1x1 target."** The `sr-only` pattern. Measured as the
   first tab stop on every route, as in previous runs.
4. **`catchbuddy-walkthrough.mp4` appeared twice in the local byte count** —
   9.8MB for a 4.8MB file. Production fetches it **once**, 4,902KB. The double
   is `scripts/_srv.mjs` having no Range support. **Do not report a local
   double-fetch as a production defect.**

## A gate order that silently captures nothing

`npm run capture-bodies` reads the **hydrated** app served out of `dist/`, so
it has to run after a build that already contains the new source. Running
capture first and build second recaptured the *previous* build: a zero-line
diff on `prerendered-bodies/`, which reads as "nothing changed" and is in fact
"nothing was captured". Caught by grepping the captured herbalink body for
`problem-label` and finding it still there.

**Order is build → capture → build** — which the playbook has said since
2026-11-27, in its "Checking a check" section. This run walked into it anyway
because step 6 of the gate, the step you actually follow, said only
"`capture-bodies`, then `npm run build` again". Step 6 now carries the order
and the diagnostic: **a markup change that produces a zero-line diff on
`prerendered-bodies/` means the capture missed, not that nothing moved.**

---

# 2026-12-03 (evening run)

## One improvement shipped, and why only one

**`ServiceLongform.tsx` ran two left edges down the same page.** The header was
in `max-w-4xl`, every section beneath it in `max-w-3xl`. Both `mx-auto`, so from
1280px up the eyebrow, the H1, the subtitle, the chips and the primary CTA all
sat **64.0px left** of the rest of the page, on all four `/services/*` detail
pages. The reader's left rag steps right once, permanently, immediately after
the call to action.

| | before | after |
|---|---|---|
| h1 left @1440 | 296px | 360px |
| h2 left @1440 | 360px | 360px |
| **Δ @1440** | **64.0px** | **0.0px** |
| **Δ @1280** | **64.0px** | **0.0px** |
| Δ @768 | 0.0px | 0.0px |

Measured on production with Playwright before the change and again after the
deploy. **Narrowed the header rather than widening the body** — widening the
body would have pushed prose past the 53ch measure the site standardised on in
backlog item 16. Commit `63f06f74`, live and re-measured at 1440, 1280 and 768.

**Why it survived every previous pass:** at ≤768 both containers clamp to the
viewport and Δ is 0. The drift exists only on desktop, and the mobile passes
are the ones this loop runs most.

## The run's larger finding: the automated surface is clean, and one checker lied

A full Playwright sweep of **all 67 routes at 1440 and 375** — headings, h1
count, level skips, nameless interactive controls, missing `alt`, duplicate
ids, positive `tabindex`, unlabelled form fields, `target="_blank"` without
`rel`, horizontal overflow — returned **zero findings at both widths**. That is
the result of the last three weeks of runs, and it is why this run shipped one
measured improvement instead of ten invented ones.

**The one apparent finding was my own checker being wrong, and it is worth
writing down.** A naive touch-target check reported **46 of 67 routes** failing
a 44px minimum. Re-run excluding inline links in prose — which WCAG 2.5.8
exempts — it fell to **4 routes**, all of them inline links 25–32px tall inside
a heading or a div rather than a `<p>`. Against the actual 2.5.8 AA floor of
24px: **0 routes**. 46 → 4 → 0.

Had the first number been reported, this run would have "fixed" 46 routes of
non-defects and changed the site's link styling for nothing. **A checker's
first number is a hypothesis.** Same class as the `tsc --noEmit` no-op and the
caption gate that was never in `package.json`: prove the checker before
trusting what it says about the code.

---

# 2026-12-03, second evening firing — the fix that was reported closed

The 21:00 ET slot ran 20:51–21:31 and pushed. The scheduler fired again at
21:32, one minute after that run finished — the overlap failure mode, not a new
slot. **No second batch of ten was invented for it.** It was spent re-checking
the thing the previous run had just declared closed, which turned out to be the
right use of an accidental run.

## The nude cover was never actually taken down

`932dff18` replaced `src/assets/blog-case-study-writing.jpg` and regenerated
the OG card, and backlog item 34's urgent half was closed on that. The same
image also existed as `public/blog-case-study-writing.jpg`. `public/` is copied
to the deploy root verbatim, and that copy was never touched:

```
GET https://barskydesign.pro/blog-case-study-writing.jpg
200, 54593 bytes, 1024x576, md5 5ee1756f5d14ee680bd6761b917c385b
```

byte-identical to `git show 932dff18^:src/assets/blog-case-study-writing.jpg`.
It served for the rest of the day, at a public URL, after being reported gone.

**Found by measuring, not by reading the note.** The entry point was a single
uncommitted line in the working tree — `imageDimensions.json`, one key,
`[1024,576] → [1400,788]`. Asking why a dimension table still described a
retired file is what led to the retired file still being on disk.

## The fix was the class, not the file

Eight `public/blog-*.jpg` covers are Lovable-era leftovers. `blogData.ts`
imports covers from `@/assets`, so none of the eight has a root-path reference
in `src/`, `public/`, `index.html` or `prerendered-bodies/`. **Four of the five
that shared a basename with `src/assets` had already diverged from it** — the
nude was the one that mattered, not the only one that had gone stale. All eight
deleted: 552K out of every deploy and no second copy left to go stale behind a
future replacement.

**The `/blog-*.jpg` strings in `dist/` are not references.** They are
`"@asset/blog-….jpg"` keys inside the bundled `imageDimensions` table, and a
regex for `/blog-x.jpg` matches them as substrings. Six apparent callers, zero
real ones. Match the whole key, not a suffix of it.

## A stale dimension is not only a layout shift

`MaximizableImage` resolves width from `imgDims` and applies it as a ceiling:

```
src/components/project/MaximizableImage.tsx:213
...(resolvedWidth ? { maxWidth: resolvedWidth, marginInline: 'auto' } : {})
```

So a table that *understates* a source holds the figure below the rail it was
sized for — the mirror image of the never-upscale rule, and a second reason the
table has to track the file.

## The recapture that was not needed, and how that was established

`prerendered-bodies/blog__case-study-writing.html` (captured 21:10) already
carried `width="1400" height="788"`, identical to the fresh build. The capture
runs against the regenerated on-disk table, so the markup had been right since
the replacement; only the committed source disagreed. **Checked the artifact
instead of running `capture-bodies` on the assumption it was stale.**

## Gate added, and proven to fail first

`scripts/check-duplicate-assets.mjs`, in `prebuild` — a source condition, so it
fails before the duplicate is copied into `dist`. Proven both directions before
wiring:

- restored `public/blog-case-study-writing.jpg` from `8de00688^` → **exit 1**,
  names the pair
- removed it → **exit 0**, `41 bundled assets, no public/ duplicate`

Enforceable at zero: a recursive sweep of `public/` (644 files) against
`src/assets` (41) finds no remaining pair, so it starts green.

## The lesson, in one line

Today's loop doc already said *a cached description of a thing is not the
thing*. This run says the narrower version: **a commit that replaces a file is
not proof the old file is gone.** `curl` the URL.

## The 13 stale dates, judged — and two of my own errors on the way

Asked to work through item 38. The useful part is not the eight bumps, it is
that **the instrument was wrong twice and the first report was wrong once.**

**All 13 traced to one commit, not the one I had named.** The previous report
said the caption work caused them. `git log -L` on each post's block names
`712fe607` for all thirteen — the em-dash-and-thin-posts commit. The earlier
claim came from picking the plausible same-day commit instead of asking.

**That commit cannot be classified as a whole**, which is the interesting part.
It expanded three posts by 2,967 words *and* converted 17 em-dash asides to
parens elsewhere. `STYLE_ONLY` was per-hash, so either way round it would have
lied: skip it and three real rewrites stop being recorded; keep it and eleven
punctuation edits claim a content update. Scoped it per route instead.

**My first verification was contaminated and nearly produced a wrong verdict.**
Splitting `blogData.ts` on `slug:` looked right and is not: `slug` sits below
`title`, `excerpt`, `readTime` and `coverImage`, so every "post" was one body
plus the next post's header. It reported a word change in
`learning-ai-design-with-claude` that was really a `readTime` field belonging
to another object. Brace matching fixed it; the post is punctuation-only.

**The same off-by-one-object error was in the checker itself, and it had been
hiding live defects.** Its range started at the `slug` line, so it had never
been able to see a `title` or `excerpt` rewrite. Widening it to the whole
object **surfaced 5 routes immediately, 4 of which genuinely needed a bump** —
including `case-study-writing`, which got a new cover and a caption today.

### What the judgements came out as

| | |
|---|---|
| Bumped, real content change | **8** — 3 expansions, 1 new cover + caption, 4 `coverCaption` additions |
| Scoped, punctuation only | **11** — identical word sequence after stripping non-alphanumerics |
| Stale after | **0 of 51** |

The four `2026-11-28` bumps are `8ec7f000`; the other four posts in that same
commit already declared `2026-11-28`, so those four were simply missed — the
corpus agreeing with itself, not a date being invented. Nothing was bumped on
a judgement call about whether punctuation "counts": the test was whether the
word sequence changed.

**The one genuinely ambiguous case, written down because it will recur.**
`figma-to-production-with-ai` gained exactly four words — "where a", "and a" —
because unwrapping `handoff - designer ships X, dev rebuilds it - is` leaves a
sentence that needs connectives. Four new words, identical meaning. Treated as
punctuation. A word-count diff alone would have called it a content change.

### The lesson

Today opened with a fix that was reported closed and was still live, and closes
with a checker that reported zero because it was measuring two-thirds of the
record. Same shape both times: **the thing reporting success was never pointed
at the whole object.** Verified the fixed checker can still fail — rolled one
date back to `2026-01-01`, got `1 stale`, restored.

---

# 2026-12-04 — morning run

## What the run went looking for, and with what

Backlog item 36, filed the previous evening, said rule-based sweeps had
stopped paying: 67 routes at two widths returned zero findings across heading
hierarchy, h1 count, nameless controls, missing `alt`, duplicate ids, positive
`tabindex`, unlabelled fields, `target="_blank"` without `rel` and horizontal
overflow. It named three candidate instruments instead — per-page geometry,
hydrated-DOM states the prerender never sees, and real mobile behaviour.

This run used the second. Four improvements came out of it, and every one was
found by measuring a hydrated page under a condition the build's own checkers
say they do not measure. `check-visible-content.mjs` prints the invitation
itself: *"Does not measure the hydrated DOM, where scroll reveals start at
opacity 0."*

Three measurement artifacts came out of it too, and they are recorded below at
the same length as the findings, because two of them would have been headline
findings had they not been probed.

## 1. A 29-second demo video with no keyboard route to play it (`c19213cb`)

Measured on the built `/project/dae-search`, desktop and touch contexts:

    controls: false   focusable: false   tabIndex: 0   duration: 29
    muted: true   loop: true   playsInline: false   poster: null

`hoverToPlay` with `showControls={false}` makes mouseenter the only way in,
and the element cannot take focus, so there was no keyboard route at all —
under a figcaption reading *"Demonstration of the advanced search
functionality"*. This is the only native-mp4 user-testing video on the site;
the other three studies use Loom, which renders an iframe with `controls=1`
and was never affected.

`showControls` restored, and `playsInline` added to `ProjectVideo`'s native
branch — every other `<video>` in the codebase already carried it
(`IdentityBadge`, `SingleCaseStudyPreview`, both branches of `EditableVideo`),
so this was the one without. That half reached two studies, CatchBuddy
included.

**Two things checked and not claimed.** The file is `preload="metadata"`, so
it was never pulling 562KB on page load. And a synthetic click in a touch
context still dispatches mouse events, so the probe proves nothing about real
touch either way — the keyboard failure is what was measured.

## 2. Section subtitles took 1.4s to finish assembling (`2a9fd199`)

`typewriter` is `SectionHeader`'s default for title and subtitle, and its
per-word delay is `i * 0.09` with no ceiling. Cold on the homepage, ms from
`scrollIntoView` to last word at opacity > 0.95 minus the same for the first
word — how long the sentence takes to assemble:

| words | before | after | | words | before | after |
|---|---|---|---|---|---|---|
| 2 | 109ms | 88ms | | 7 | 548ms | 547ms |
| 3 | 173ms | 195ms | | 13 | 1092ms | 565ms |
| 4 | 263ms | 277ms | | 14 | 1176ms | 587ms |
| 6 | 461ms | 449ms | | 16 | **1362ms** | **573ms** |

At ~90ms a word, unbounded. On a 3-word heading that is a deliberate typed
effect; on the three long runs it is a sentence still arriving 1.1–1.4s after
its section scrolls in, and in each one the last word to land carries the
meaning — *"…is in the archive."*, *"…leading tech companies"*, *"Short
messages are fine."*

Every variant in `CharacterAnimationVariants` uses `custom` purely as a delay
multiplier, so scaling what the component passes as `custom` compresses a run
without touching its order. Budget 6.5 index-steps, ~0.59s at 0.09s. Runs of
seven words or fewer sit under it and are unchanged, which the after column
confirms.

## 3. Seven invisible Tab stops before the homepage's first visible link (`f5da6d09`)

The homepage header hides until you scroll past the hero. The comment on that
class list, from 2026-11-26, says moving it off-screen removed both the
hit-testability and the *"tab stops before any content"*. It removed the first
and not the second: a transform moves an element visually, it does not take it
out of the tab order. Tab pressed from scrollY 0 on the built homepage:

| | stop | element | effective opacity | on screen |
|---|---|---|---|---|
| 1440 | 1 | Skip to main content | 1 | yes |
| | **2–8** | **Go to homepage, Case Studies, Services, Store, Blog, About, Contact Me** | **0** | **no** |
| | 9 | See My Work | 1 | yes |
| 390 | 2–3 | Go to homepage, Open navigation menu | 0 | no |

`position: fixed`, so the browser cannot scroll those stops into view either —
seven presses with the focus ring nowhere on screen. WCAG 2.4.7. Reproduced
identically on production before fixing.

Homepage-only, which is why no route-wide sweep caught it: `/services`,
`/blog` and the case studies all show the header from scrollY 0. It needed a
tab walk at one scroll position on one route.

Fixed with `inert` — one native attribute, tab order and hit-testing together
— set imperatively on the ref that was already there, because React 18 does
not type it as a JSX attribute. Verified in both directions after rebuild:

    /          at top     inert=true   op=0   no header stop in 12 Tabs
    /          scrolled   inert=false  op=1   Tab stop 2, on screen, clickable
    /services  at top     inert=false  op=1   never inert

## 4. prefers-reduced-motion did not reach the word stagger (`0e783bc7`)

`MotionConfig reducedMotion="user"` neutralises transforms and transition
durations. A `delay` is neither. The 16-word subtitle, ms from
`scrollIntoView`, first word / last word:

    no-preference   1295 / 1864   spread 569ms
    reduce           254 /  822   spread 568ms   <- transition skipped, stagger intact

The transition is skipped, which is why the first word arrives a second
sooner, and the sentence still assembles word by word over the same half
second. A reader who asked the platform for less motion is the reader least
served by text that arrives in pieces. `useReducedMotion()` was already the
pattern here (`FloatingConsultationBubble`, `VideoCaseStudiesSection`), so
scale 0 under `reduce`. After: `258 / 258`, spread **0ms**; default unchanged
at 573ms.

## Measured and recorded as a result, not a change

- **The homepage header's hidden state is deliberate, and now pinned down.**
  `atTop op=0 top=-89` on `/` only; `op=1 top=0` on `/services`, `/blog` and
  `/project/herbalink`; reveals past ~900px and hides again on the way back.
  Identical local and on production, four routes × two widths. The loop doc
  lists *"the header is hidden at every viewport"* as a known measurement
  artifact — this is what it actually is, recorded so the next run stops
  rediscovering it.

- **Overlay dismissal is clean.** Mobile menu on `/services` at 390: opener
  focusable, `aria-expanded` false → true on open, Escape closes it,
  `aria-expanded` back to false, focus returns to the opener, `overflow`
  restored. Nothing to fix.

- **Reduced motion elsewhere is slow but not broken.** Under `reduce`, across
  six routes, every `opacity: 0` block scrolled in and polled: median 0ms,
  worst case 499ms on a `/blog` card, nothing that never appears. 55 `delay:`
  call sites exist and this is the magnitude of what they cost — whole-block
  fades under half a second, where the transform suppression already handles
  the vestibular concern. **Not worth a 55-site diff**; the one case where it
  read as broken rather than late was a sentence arriving word by word, and
  that is improvement 4.

- **All six shipped products are live**, checked because `ServiceLongform`'s
  own comment asks for it before trusting `liveProof` to point somewhere real:
  firelion.me, catchbuddy.fit, herbalink.live, stips.bet, ringrival.today and
  recastvid.com, all 200 with a real title. Ring Rival's own `<title>` is
  *Ring Rival*, spaced — more evidence for backlog item 24.

- **Focus indicators: zero failures.** Ten routes × two widths × 18 Tabs with
  a settle: no stop without an outline or box-shadow, and no zero-size stop.
  The only `no-focus-indicator` hits were 13 consecutive `IFRAME` stops on
  `/project/dae-search`, which is Tab moving through Loom's own player
  controls inside the embed — their focus styling is Loom's, not ours.

## Triaged — findings that were not findings

Three, all the same shape, and the shape is worth naming once: **a probe that
does not settle reports an animation in flight as a defect.**

- **"Whole sections invisible on mobile."** The first hydrated sweep at 390
  reported entire `<section>`s and case-study cards at opacity 0 on `/`,
  `/services`, `/blog` and four case studies after a full scroll — eight
  routes. Each candidate was then scrolled deliberately into view and waited
  on for three seconds: **every one revealed, six of seven within 150ms**, the
  slowest at 650ms. The sweep's 70ms-per-step scroll was outrunning the
  IntersectionObserver.

- **"134 invisible tab stops."** The first tab walk across ten routes at two
  widths flagged 134 stops as invisible-and-off-screen. Re-walked with a 900ms
  settle after each Tab: **all 134 gone.** They were scroll-reveal cards the
  browser had just scrolled to, measured mid-fade.

- **"Three homepage words stuck at opacity 0."** What started this run. They
  were the tails of the three longest typewriter runs, caught mid-stagger:
  77 word spans hidden when scrolling stopped, 19 at 1000ms, 4 at 1500ms,
  **0 by 2500ms**. Nothing was stuck. The improvement that came out of it is
  about the measured *spread*, which stands independently.

This is the third and fourth time this class has been filed here — see item 30
and the 2026-12-02 entries. The rule now has a number attached: **a sweep over
animated content must settle at least 900ms after the action that could have
triggered a reveal**, and a candidate must be re-probed individually before it
is called a defect.

## Technical quality

    typecheck (app + node)   pass
    build                    EXIT 0
    capture-bodies           68/68 routes
    internal links           68 pages, no dead links, no dead anchors
    prose integrity          50 post bodies match source
    visible content          69 bodies, nothing at opacity 0
    case-study prose         116 sentences match
    blog SEO overrides       50 slugs, no undefined
    responsive images        258 <img>, 164 using a smaller copy, none ignoring one
    contrast                 no text box fails AA against its painted background
    content dates            52 routes, 2 same-day git-newer, none stale
    console                  clean on /, /services, /blog; one pre-existing
                             Loom `allow`/`allowfullscreen` notice on dae-search

Six commits, all local. Morning run — not pushed.

**Still open: 12 of 50 blog covers have no `coverCaption`.** Unchanged, still
Hiram's decision.

---

# 2026-12-04 — afternoon, "fix them all"

Hiram cleared the open-decision list in one line and asked for a push. Seven
backlog items closed, one half-closed with the other half named, nine covers
replaced and the last twelve captioned. Fourteen commits.

## The visible work

| | change | evidence |
|---|---|---|
| Covers | 9 replaced, garbled AI text baked in | read off the images, listed in `1edb278e` |
| Captions | 12 written, `check:captions` now 50/50 | the build's standing warning is gone |
| Item 22 | one ring over five case studies | every start reaches 5/5 |
| Item 19 | 8 inert class usages deleted | 0 occurrences in built CSS, each counted first |
| Item 23 | `llms.txt` says five products | was the only surface saying six |
| Item 24 | canonical "Ring Rival" | the product's own `<title>` |
| Item 43 | 2 dead `proof` slugs | rendered nothing, read as live |

## Three things that went wrong on the way, and were caught

- **The rationale shipped into the public file.** The item-23 comment went
  inside the template literal, so it came out as an HTML comment in
  `public/llms.txt`. Moved to a source comment. **Read the generated file,
  not the generator** — and this is the second time this session that reading
  the artefact rather than the input caught something.

- **The build failed, correctly, and that was the gate working.** Replacing
  the covers changed their dimensions, so Vite emitted new asset hashes while
  the committed bodies still pointed at the old ones. `check-responsive-images`
  stopped it: *9 image path(s) in shipped pages resolve to no file.*
  `npm run rebuild` is the documented path and cleared it. Without that gate
  this would have shipped nine broken cover images with every other check
  green — the exact failure mode `feedback_commit_the_prerendered_bodies` was
  written about.

- **The inventory was wrong again.** The note on the twelve covers said nine
  garbled including one already fixed, so eight were expected. Opening all
  twelve found **nine**: `ai-prototype-weekend-cover.jpg` was filed as "clean
  but generic — the hooded-figure-at-a-laptop trope" and the code on its
  screen is gibberish too. That note had itself been written to correct an
  earlier wrong note. **A description of an image is not the image**, twice
  over now.

## What was deliberately not done

Scope discipline on an instruction as broad as "fix them all" is the part
worth writing down, because the instruction would justify more than was right.

- **Item 19's other half.** Registering @tailwindcss/typography restyles
  headings, links, lists, quotes and rhythm across 50 posts at once and
  collides with the `.prose h2.text-section-title` overrides. A design review,
  not a fix.
- **Item 8, the seven garbled inline blog images.** Parked by an explicit "ok
  move on" and a standing instruction not to raise it again. A general "fix
  them all" does not reopen an item closed by a specific instruction, and the
  covers were a different list.
- **The three clean covers.** claude-starter, user-research-budget and
  finding-ux-job have no garbled text and no false badge. Generic is taste;
  gibberish is a defect. Only the defect was fixed.
- **Post-body prose.** ~10 "Ring-Rival" mentions stay. Gated, settled, and
  automated substitution inside post bodies is forbidden here.

## Technical quality

    typecheck (app + node)   pass
    build                    EXIT 0 (after one correct failure, see above)
    capture-bodies           68/68
    image captions           50 of 50 covers — the standing warning is gone
    internal links           68 pages, no dead links, no dead anchors
    prose integrity          50 post bodies match source
    case-study prose         116 sentences match
    responsive images        258 <img>, 164 using a smaller copy, 740 paths resolve
    blog SEO overrides       50 slugs, no undefined

---

## 2026-12-04 (early afternoon, interactive) — two fixes the analytics pointed at

Both of these were invisible to every instrument this loop has used, because
both needed a number from outside the repo to even become visible.

### 1. GA4's image-fallback transport was blocked by our own CSP

`netlify.toml`'s `img-src` listed `https://www.google-analytics.com` and not
`https://www.googletagmanager.com`, while `script-src` and `connect-src` both
allowed googletagmanager. **GA4 no longer posts to google-analytics.com** — it
sends measurement hits to `https://www.googletagmanager.com/a?id=G-...`, and it
has three transports for them: `sendBeacon` and `fetch`, governed by
`connect-src` and allowed here, and an `<img>` fallback, governed by `img-src`
and blocked.

**Observed, not inferred.** A real load of
`/blog/designing-ai-native-interfaces` logged five GA4 hits taking the image
path and being refused — `gtm.init`, `gtm.dom`, `gtm.js`, `gtag.config` and
`gtm.historyChange-v2`, the last being the SPA route-change event. Then
reproduced deterministically, because a console buffer is not proof: a
`securitypolicyviolation` listener plus one probe image to that endpoint
returns `effectiveDirective: "img-src"`, blocked.

**Stated honestly: this is not "analytics was off."** The `connect-src` path
carries most hits, which is why there is data at all. It is a silent partial
loss on whatever falls back to the image — notably unload-time hits where
`sendBeacon` is unavailable.

Fixed by adding googletagmanager to `img-src`, plus
`https://*.google-analytics.com` to close the class rather than the instance:
`connect-src` already trusts that wildcard and GA4 routes some accounts through
regional collectors that the single `www.` entry would block in exactly the
same way. Only the googletagmanager block was *observed*; the regional one is
the same shape, not a sighting, and the comment in the file says so.

**Three things worth keeping.**

The note directly above this one in `netlify.toml` says enforcement was
*"verified clean in a real browser across the homepage, /contact and a case
study: zero violations."* That was true, carefully done, and still missed
this — **a violation on a fallback path does not appear on a load where the
primary path works.** A clean console on three routes cannot rule one out. The
only reliable test is to provoke the fallback.

The `report-uri` has been posting these to Netlify's function logs since
August. `netlify/functions/csp-report.js` says in its own header that it exists
"to answer one question once — what breaks?". The answer was logged for three
months and nobody read it. **A reporting endpoint nobody reads is not
monitoring.**

And twice in this investigation my *tooling* produced the finding rather than
the site: a `<title>` regex without an attribute wildcard reported every page's
title "MISSING", and a zsh loop over the real titles died on their em dashes
([[reference_no_timeout_on_this_mac]] territory — same class). Both false
alarms were caught by comparing against a page I knew was fine. **Check the
checker before filing the bug.**

### 2. The internal link graph pointed away from the only page with demand

`src/components/blog/InternalLinkEnhancer.tsx`. Search Console says
`/blog/designing-ai-native-interfaces` is 46% of the site's search footprint
across twelve queries, and `what-is-an-ai-first-product-designer` owns the
hiring end of the same cluster. Measured inside `<main>` across all 68
prerendered bodies, **each had exactly one inbound internal link**, while nine
posts with no measurable impressions had thirteen to fifteen.

Three rules added, pointing at those two pages and at
`chatgpt-vs-claude-vs-gemini-for-ux` (position 9.2, already page one). They sit
in the buyer-facing block because that is what they are: somebody searching
"ai product designer" is hiring one.

**Nothing was displaced to make room, and that was checked rather than
assumed.** `maxLinksPerPost` is 3, and the nine existing rules were using **26
of 150 slots** — 24 of 50 posts received zero links and not one post was at the
cap, because the phrases are deliberately narrow (see the 2026-11-17 note in
that file about the linker that rewrote Hiram's sentences). The new rules fill
empty slots. The deliberately-last practitioner rule stays last.

### 3. And the hard-coded tooltips had already drifted — four of twelve

Each rule carried its own `title` string for the link's tooltip. Checked
against `blogPosts` while adding mine: **four of the twelve disagreed with the
post they point at.** `design-for-the-approval-gates` was missing the second
half of its title ("— Not the AI"), `built-product-without-real-data` had the
wrong case, and two were mine, invented from the slug a minute earlier and
caught before they shipped.

Nothing had changed the posts. The copies here were simply never re-read after
the titles were edited, and **no gate can see this**, because a stale string
beside live data is valid TypeScript forever.

So there is no copy any more. `blogPosts` was already imported in this file for
`RelatedPosts`, which is the entire fix: `tooltipFor(slug)` asks the data.
Quotes are escaped, because the value now comes from authored content instead
of a curated literal and one double quote in a post title would close the
attribute early.

**This is the covers-and-captions lesson one layer over.** On 2026-12-03,
replacing twelve blog covers made three freshly-written captions false while
`check:captions` stayed green, because that checker counts captions and cannot
read one. Same shape here: a hard-coded title beside the data it describes goes
stale silently, and the fix is the same both times — **stop keeping a second
copy of something that already exists.**

### 4. The actual reason the demand page had no inbound links: one wrong tag

The phrase rules in fix 2 above took `/blog/designing-ai-native-interfaces`
from 1 inbound link to 3, and then stopped — because I measured the corpus and
it cannot support more. "AI feature" appears in **3** post bodies, "AI-native"
in 1, "chatbox" in 1, "AI interface" in 1. The vocabulary Hiram actually
writes is "a model" (21 posts) and "the model" (18), and the 2026-11-17 note in
that file forbids single generic phrases as anchors — correctly, because
twenty-one links reading "the model" are worse for a reader than two that mean
something.

**And my first measurement of that said 18 posts, not 3.** I had counted
`AI feature` across all of `<main>`, which includes the `RelatedPosts`
excerpts and the blog nav — so I was counting other posts' titles as if they
were this post's body. Re-measured inside the `div.prose` the linker actually
transforms: 3. **Exactly the confounded-sample error from 2026-12-04's
morning** ([[feedback_pick_an_unconfounded_sample]]), in a new costume, four
hours later.

So the phrase linker was the wrong mechanism to lean on. **It is not what
produces most inbound links** — `RelatedPosts` is. That component sorts every
other post by shared-tag count and takes the top three, which is where the 13
to 15 inbound links on some posts come from, against 26 of 150 slots used by
the phrase rules.

**The root cause, measured:** the site's two dominant tags are `AI` (21 posts)
and `Product Design` (18). `designing-ai-native-interfaces` was tagged
`["AI UX", "Interface Design", "Patterns"]` — rarity 1, 2, 1. **It did not
carry the `AI` tag**, so it shared zero tags with any of the 21 AI posts and
could never surface in their Related Posts. `what-is-an-ai-first-product-designer`
had a single tag, `["Craft"]`, which loses the shared-count sort almost always.

One tag appended to each of three posts — `AI`, which is simply true of all
three. Appended rather than prepended on purpose: `BlogLanding` and
`BlogPreview` render `post.tags.slice(0, 2)`, so tag **order is user-visible**
and the chips on the index are unchanged.

**Simulated before building — and the simulation was WRONG, which only showed
up when the built output disagreed with it.** The numbers I recorded first
(6 / 12 / 8 inbound) came from a model that ordered posts by their position in
`blogData.ts`. `blogPosts` is exported as
`[...postsInFileOrder].sort((a, b) => published(b) - published(a))` — **date
descending** — and `Array.prototype.sort` is stable, so ties in
`RelatedPosts`' shared-tag count break toward the **newest** post, not the one
earliest in the file.

Re-modelled with date order, the simulation reproduces the built output
exactly, and the real numbers are:

| page | inbound before | after | via RelatedPosts |
|---|---|---|---|
| designing-ai-native-interfaces | 1 | **3** | 0 |
| what-is-an-ai-first-product-designer | 1 | **5** | 2 |
| chatgpt-vs-claude-vs-gemini-for-ux | 2 | **2** | 1 |

So the tag change did far less than I claimed, and the first attempt's
"over-concentration at 24" that I congratulated myself for avoiding **was never
going to happen** — that figure was an artifact of the wrong sort order.

**The real constraint, measured: `RelatedPosts` is governed by recency, not
relevance.** Nine of the ten most-linked posts sit at array positions #0–#14 —
the fifteen newest. `designing-ai-native-interfaces` is **#42 of 50** (May 28,
2026) and `chatgpt-vs-claude-vs-gemini-for-ux` is **#43**. Links to the 15
newest posts total 100; to the 15 oldest, 18. Most tag overlaps are ties at one
or two shared tags, so recency decides almost every slot, and **no accurate
tagging will put an older post into that block at scale.**

I tried the obvious alternative and **did not ship it**: weighting shared tags
by rarity (IDF-style, so "AI UX" held by one post counts for more than "AI"
held by twenty-two). Simulated, it moves the three targets from 0/2/1 to
1/1/1 — it makes one *worse* — and only shifts newest-15 inbound from 100 to
91. It cannot help, because the rare tags on these pages are **unique to
them**: "AI UX" and "Patterns" are held by one post each, which is the post
itself. A rarity bonus needs someone to share the rare tag.

Changing the tie-break itself would restyle the related block on all 50 posts
and is a design decision, not a loop fix. Flagged in the backlog with the
numbers.

### 5. One post's "Related Articles" shared nothing with it at all

Found while measuring the above, and the only reader-facing defect in it:
`/blog/designing-trust-into-ai` was tagged `["AI Trust", "UX Patterns",
"Hallucinations"]` — **all three held by no other post** — so its three
"Related UX Design Articles" shared zero tags with it and were simply the three
newest posts on the site. One of 50, verified by reading the rendered sections
out of all 50 built bodies rather than from the data.

The cause is visible in the taxonomy: five posts are about trust and they use
**three different tags for it** — `AI Trust` (1 post), `Trust & Safety` (2),
`Trust` (2).

Appended `AI`, `Trust & Safety` and `Product Design` — each plainly true of a
post called "Designing trust into AI". Its related set becomes
`built-product-without-real-data`, `the-work-is-deleting-not-generating` and
`when-trust-is-the-product`, sharing two tags each, one of them a trust post.
Posts receiving zero related-links goes **8 → 7**, so this also undoes the
small regression the earlier tag edit caused.

**Not done: consolidating the taxonomy.** 34 of 59 tags are used exactly once.
Merging them is an editorial judgement over 50 posts of settled content and it
belongs to Hiram, not to this pass. Filed with the numbers.

**The generalisable bit.** Two mechanisms produced inbound links here and I
spent the first hour on the one that produces fewer, because it was the one
with a file named after it. The question "what actually produces this effect
today" is measurable in about ten lines, and worth asking before editing the
thing whose name matches the problem.

## 2026-12-04, early afternoon — the CSP fix verified live, and three readings that were wrong before they were right

### 1. The GA4 image-fallback block is fixed, and the check can fail

`netlify.toml`'s new `img-src` is live (deploy reached the CDN ~90s after the
push). Re-ran the probe that proved the defect, against
`https://barskydesign.pro/blog/designing-ai-native-interfaces`:

```
probe https://www.googletagmanager.com/a?id=G-VYKW0Y9K0T&e=ccd_probe
  -> violations: 0        (was {"d":"img-src","u":".../googletagmanager.com/a"})
```

Then the part that makes that zero worth anything — a negative control, because
a listener that never fires and a policy that never blocks look identical:

```
probe https://example.com/ccd-negative-control.png
  -> violations: 1  {"d":"img-src","u":"https://example.com/ccd-negative-control.png"}
```

The listener fires. The zero is real. And a clean load plus one in-app
navigation recorded **0 violations** with GA4 hits landing.

One correction to the comment I left in `netlify.toml`: it reads as though
`googletagmanager.com/a` *is* the GA4 collector. It is one of two. On tonight's
loads the same property posted to `https://www.google-analytics.com/g/collect`
instead — a host `img-src` has always allowed. So the endpoint gtag picks varies
between loads, which is exactly why this was a silent *partial* loss and not an
outage, and why it survived months of correct-looking checks.

### 2. I nearly re-introduced a bug the 2026-12-03 run had removed

Measuring whether SPA route changes send a `page_view`, I clicked a real
react-router link from `/blog` to `/blog/designing-ai-native-interfaces`, waited
5s, and read the collect hits: **one**, with `dp=.../blog`. No second page_view.

That reading says the claim `src/lib/analytics.ts` used to justify deleting
`trackPageView` — "GA4 enhanced measurement already sends page_view on the
initial load AND on SPA history changes" — is false, and that the fix is to
restore it.

It is not false. Reading again a few seconds later:

```
page_view dl=https://barskydesign.pro/blog
page_view dl=https://barskydesign.pro/blog/designing-ai-native-interfaces
```

The route-change hit arrives, just later than a 5-second window. Had I acted on
the first reading I would have restored a manual `page_view` on top of a working
automatic one and double-counted every navigation on the site — the precise
error that run measured its way out of. **A zero that should be a one is a
timing claim before it is a defect claim.** Wait longer, read twice.

### 3. The third confounded-container error today, and the container I thought was safe

Looking for a phrase to anchor a link to `/project/business-management` — the
#2 case study by landing-session duration at 490.8s on n=7 — on the page itself
it is the lowest of the five at 11.4s average engagement across 42 sessions,
corrected in growth-log G17 — with **zero** inbound links from the 50 posts, I
counted candidate phrases inside `div.prose`, the container the linker actually
transforms. "internal tools" came back in **18 posts**, which looks like a
strong anchor.

All 18 are the same sentence: `WorkWithMe`'s CTA block, "I design and develop
SaaS, web apps, mobile apps and internal tools". Real editorial occurrences:
**zero**. Linking it would have put an `<a>` to a case study inside the
conversion CTA on 18 posts, competing with "Tell me about the project".

`div.prose` is not the clean container I had assumed. `WorkWithMe` renders
`<aside class="not-prose ...">` *inside* it, so `not-prose` strips the typography
but not the containment, and any corpus count over `div.prose` is contaminated
by one boilerplate paragraph multiplied by however many posts carry it.

Checked the live consequence while I was there: linker-injected links landing
inside the CTA block — **0**. No defect, and the existing 12 rules' phrases all
miss that paragraph by luck rather than by design.

Dropped the business-management link. The only honest anchors are in
`why-enterprise-tools-lose-to-excel` ("internal tool", "small businesses",
"invoicing") — one post, one link. Not worth teaching `LinkRule` to carry
non-blog hrefs for a single product.

### 4. What the CTA audit found instead

32 of 50 posts render no `WorkWithMe` block, which reads like a gap until you
read the gate: `isBuilderPost(slug) && <WorkWithMe />`, where `BUILDER_SLUGS`
is the **buyer-facing** track and `practicePosts` is its complement. The 32 are
posts written to people who design for a living, and withholding a hire-me
block from them is deliberate and documented in the component's own header.
Adding it to all 50 would have been the dead-field mistake again.

But the gate exposed a real one. **Both pages Google has actually elected are
on the practice track**, so neither offers a way to hire him:

| page | GSC | on buyer track? |
|---|---|---|
| `designing-ai-native-interfaces` | 462 impressions, 46% of the site, pos 51.7 | no |
| `what-is-an-ai-first-product-designer` | pos **9.4** for "ai product designer" | no |

`what-is-an-ai-first-product-designer` is now on it. Its queries are hiring
queries, and its closing section is literally titled "Do you actually need
one?", ending "you need someone who designs the AI part" — addressed to a buyer
and offering nothing to click. Appended at position 19, so `/blog` gains a card
and the homepage, which uses its own hand-picked three, does not move.

`designing-ai-native-interfaces` stays out despite being four times the traffic.
Its queries — "ai interface design", "ai-native ui", "beautiful ui for ai native
interfaces" — are asked by someone building an interface, not buying one. Volume
is not the test for that list; who is asking is.

### 5. Then I moved it again, because the reason I appended it was not a reason

I put `what-is-an-ai-first-product-designer` at the end of `BUILDER_SLUGS` and
wrote a comment justifying "appended, not inserted" on the grounds that it
leaves the homepage untouched. Then I checked `BlogPreview` properly: it uses
its own hand-picked `HOMEPAGE_PICKS` and only tops up from `builderPosts` when
one of those picks has gone missing. **Position inside the list reaches `/blog`
and nothing else.** Inserting would have left the homepage untouched too. The
justification was true and irrelevant — caution dressed up as a reason.

With no side effect to weigh, the ordering question is just the list's own
stated rule: strongest buyer-recognition first. And this is the only entry on
it with *measured* buyer recognition — position 9.4 for "ai product designer" —
rather than an editorial read.

Measured the live grid before moving it, at 1440 and at 573:

```
1440: cols 341/341/341, rows [3,3,3,3,3,3,1], last card 341px, left-aligned
 573: single column, 19 cards, 31 craft items
```

So 19 cards is six full rows plus one trailing card either way; the geometry is
not the question, only which post trails. It was the page Google ranks, dead
last, alone, seven rows down.

Now at **position 3**, not 1. `one-person-or-a-team` keeps the top: it has the
deepest measured engagement of any post on the site (344.9s). Position 3 also
fixes something `BlogPreview`'s own header complains about for the homepage and
which applied just as much to `/blog`'s first visible row — "that track opens
with both Excel pieces", so two of the three cards above the fold were about the
same competitor. The companion Excel piece moves to 4, and
`a-passing-check-is-a-claim` becomes the trailing card.

---

## 2026-12-04 (evening) — CRAFT/FLOW: eight-axis sweep, zero defects. The run's output is the measurement.

Twenty UI/UX changes were the target and **two were shipped, neither of them
visual**, because the axes this run could measure deterministically came back
clean and the prompt is explicit that targets are not permission to manufacture
work. What follows is what was measured, so the next run does not re-measure
it, and so a quiet run stays distinguishable from a dead one.

Method: `npm run build` (exit 0, all nine postbuild gates green), served out of
`dist/` by `scripts/_srv.mjs` on 4197, driven by Playwright through the Chrome
already on this machine (`chromium.launch({ channel: 'chrome' })` — the bundled
browsers are still not installed). 13 routes × 3 viewports (375 / 768 / 1440),
plus targeted probes below.

Routes: `/`, `/about`, `/contact`, `/services`,
`/services/ai-product-design`, `/services/web-development`, `/store`, `/blog`,
`/project/herbalink`, `/project/catchbuddy`, `/project/dae-search`,
`/blog/designing-ai-native-interfaces`, `/blog/one-person-or-a-team`.

| axis | result |
|---|---|
| horizontal overflow (`scrollWidth > innerWidth`) | **0** across 39 route/width pairs |
| heading hierarchy (skipped levels, `h1` count ≠ 1) | **0** |
| real text clipping (`overflow:hidden` + `scrollWidth > clientWidth`) | **0** |
| touch targets under 44px | **0** outside the documented exceptions |
| above-the-fold content invisible at load, `prefers-reduced-motion: reduce` | **0** across 7 routes × 3 viewports |
| contact-form field accessible names (Chrome a11y tree) | all 4 named |
| LCP / CLS | 80–920 ms / ≤ 0.0001 |
| 404 route, mobile menu keyboard behaviour | both correct, detail below |

### The false positive, written down because it cost a probe

The target sweep reported **78 `SMALLTARGET` and 78 `NONAME` findings**, which
read as a substantial a11y backlog for about ten minutes. Both collapsed:

- 13 of the 26 per-viewport small targets are the **skip link** at 1×1 —
  `sr-only` until focused, which is the whole design. Nine more are the contact
  fields at 258×**44** and three are "Send message" at 155×**44**: `h-11` is
  exactly 44px, so they pass and my `< 44` comparison caught the boundary.
  One real sub-44 item remains and is not a defect: a card-title link at
  245×25 inside a fully clickable card.
- The `NONAME` hits were **my checker's fault, not the site's.** It looked for
  `aria-label`, `title`, text content and nested `img[alt]` — and not for
  `<label for>`. Chrome's own accessibility tree, asked directly via
  `page.accessibility.snapshot()`, returns four textboxes named `NAME`,
  `EMAIL`, `SUBJECT`, `MESSAGE`, associated through `label[for=":r0:-form-item"]`
  and friends. The form is correctly labelled. This is the fourth entry in this
  log in the "check the checker" family: **a heuristic that reimplements an
  accessible-name calculation will get it wrong — ask the browser.**

### Reduced motion: scroll-gated, and that is not the defect it looked like

With `reducedMotion: 'reduce'` the homepage reports 9 sections at `opacity: 0`
at load and `/services` reports 6, identical to the `no-preference` run — so
the reveal system does not consult the media query. That looked like a finding
until the second half of the probe: after a scripted scroll to the bottom,
**zero elements remain hidden on any route**, and the first-viewport probe finds
**nothing invisible above the fold** at any of the three widths. So no visitor
is ever shown an empty screen; the reveals sit below the fold where they
belong. Not a conformance failure at AA, and not worth touching a working
reveal system to satisfy a media query no user is losing content to.

The homepage header reporting `opacity: 0` at load is also correct behaviour,
already hardened: it is `inert` while hidden (2026-12-04 afternoon), so the
seven off-screen tab stops that used to precede any content are gone.

### Two interaction probes, both clean

**Mobile menu, 390px.** Opens on a 44×44 "Open navigation menu" button.
`aria-expanded` flips to `true`. Twelve Tab presses while open: **0 off-screen
stops**, first four land on Case Studies / Services / Store / Blog. `Escape`
closes it and **returns focus to the toggle** — measured, not assumed. It is a
disclosure rather than a `role="dialog"`, so there is no focus trap and none is
required; the one thing it does not do is lock body scroll (`overflow` reads
`hidden auto`, so vertical scroll passes through to the page behind). Noted,
not filed: the panel is full-height and the menu closes on selection.

**404.** `/this-route-does-not-exist-xyz` serves `<title>Page not found —
Barsky Design</title>`, `<h1>That page isn't here</h1>`,
`robots: noindex, follow`, and four escape links — `/#case-studies`,
`/services`, `/blog`, `/contact`. Nothing to fix.

### What shipped instead

Both are documentation that had drifted from the code, which is the defect
class this log has paid for most often:

1. **`FUNCTIONAL_SPEC.md` documented a store checkout that has never existed** —
   a `/store/success` route backed by `StoreSuccess.tsx`, and a flow of
   "product selection → checkout → /store/success confirmation". `src/App.tsx`
   registers `/store` and nothing under it; `find src -iname '*StoreSuccess*'`
   is empty; both `/store/success` and `/store/product/*` answer 404. There is
   no cart and no payment provider — `ProductCard.tsx` says so in its own
   header, where an earlier run deleted an "Added to your cart!" message for
   confirming nothing. The code knew and the spec did not.
2. **`growth-metrics.md` and `keyword-map.md` both still said this loop has no
   analytics access**, four days after backlog item 7 closed that. Corrected
   with a live GSC pull. Detail in `docs/growth-log.md`; the search-surface
   findings are backlog items 63 and 64.

### Where the next CRAFT run should look, since these axes are exhausted

Not at another width sweep. The remaining untested surfaces are the ones a
headless probe cannot judge: typographic rhythm on the long case studies at
768px, the `/store` page's total absence of imagery (0 `<img>` in `<main>`,
unique on the site), and whether five case studies that each open cold from
search establish credibility in the same order. The first two are opinions and
need the `bencium-innovative-ux-designer` lens; the third is the
relationship-design playbook's top candidate and is still unstarted.

### BLOCKED 2026-12-04 (evening) — `git push` refused: no approval available in an unattended run

The evening run's five commits are verified and **sitting unpushed on local
main**. `git push origin main` was refused by the permission layer with "needs
a person's approval, and nobody has opened this scheduled run."

This is a **different failure from the November dead runs** and must not be
confused with them. Those runs started in `default` permission mode and shipped
nothing while reporting success. This run did all of its work, passed the whole
ship gate, and was stopped at the last hop only. Nothing is lost and nothing is
half-applied.

The commits, oldest first:

```
1cf4fa19  Record what the server actually does with trailing slashes
e2f98d73  Delete the store checkout from the spec: it was never built
cb837b4e  The no-analytics blocker is gone, and two docs still said otherwise
f89c13b4  File two findings: the store's place in the nav, and what search sees
d10d30cb  Log the evening run: eight axes measured clean, two stale docs fixed
```

Gate status at the point of the block: `npm run typecheck` exit 0,
`npm run build` exit 0 with all nine postbuild gates green, `_redirects` rule
count unchanged at 129 with the `/*` catch-all still last. `capture-bodies`
deliberately **not** run and not needed — the batch touches `docs/*.md`,
`netlify.toml` comments and `_redirects` comments only. `git diff --name-only`
against the pre-batch commit returns nothing under `src/`, so no rendered
markup, copy or route changed and there is no prerendered body to refresh.

**Working-tree risk is zero but the batch is not inert.** `public/_redirects`
and `netlify.toml` are deployed config. Both changes are comment-only and were
checked that way (rule count identical before and after), so whoever pushes
this is publishing documentation, not behaviour.

**What the next run must do first:** reconcile these five before adding to
them, exactly as section 4 of the prompt requires. They are a full day old by
the next morning run, so they belong to the *previous* day's batch and the push
that carries them is not that run's own push. Do not re-derive the work; it is
done and logged.

**Not retried.** The refusal is a decision, not a transient error, and hammering
it is how a loop burns a run. No alternative route to publishing was attempted
and none should be: there is no version of "work around the approval" that is
not the loop deploying without authorisation.

## 2026-12-05 (morning) — three verified fixes, all found by distrusting a check

Morning run, so nothing is pushed. **Reconciled first, as section 4 requires:**
the previous evening's five commits are still unpushed and were not re-derived.
This run adds three more, so **nine commits now sit on local main** and the
day's push carries two days' work. Detail of the block is in the
BLOCKED 2026-12-04 entry above; it is still the top blocker and is still a
decision, not an error.

Where the previous run pointed this one — typographic rhythm at 768px, `/store`
imagery, and whether the five case studies establish credibility in the same
order — the third was the relationship-design playbook's top candidate and is
what got walked. It produced the first fix. The other two are still open.

### 1. `442ce452` — the duplicate-heading fix was two-thirds done

Walking the five case studies' heading outlines for credibility order turned up
something else: **nine adjacent heading pairs where one name contains the
other**, so a screen-reader user heard the same section announced twice in a
row. `6105dbff` (2026-12-02) had fixed ten of these and documented four as
load-bearing because their visible heading was an `h3`.

That read the constraint backwards. **The `h3` was the defect.** Both visible
headings already carried `text-section-title` in `className` over the `h3`
default `text-subsection-title` — so they rendered at section size while
announcing as subsections, and which size won was decided by stylesheet source
order, not intent. `font-medium` where their nine siblings are `font-semibold`.
Promoted to `h2`, labels converted to `<span>`.

A third source sat in a different file, which is why that commit missed it:
`IterationsSection.tsx` carried its own `sr-only` `h2` "Design Iterations
Section" immediately after the visible `h2` "Multiple iterations".

| | before | after |
|---|---|---|
| redundant adjacent heading pairs, five case studies | **9** | **1** |
| headings ending in " Section", all 68 built routes | 7 | **0** |
| skipped heading levels | 0 | 0 |
| `aria-labelledby` references resolving | all | all (11–17 per page) |

The one left is not this bug: herbalink's visible `h2` "Gathering insights"
followed by a visible `h3` "Gathering insights from users and practitioners".
Settled case-study prose, so **flagged, not rewritten**.

Still `<h2>` deliberately: `post-launch` and `technical`. No `caseStudyData`
supplies either, so neither renders anywhere.

### 2. `afe4fe55` — 15 drifted `dateModified` dates, and the map they live in

`check-content-dates` reported 15 of 52 routes stale. The blame clustered into
five commits, each judged by comparing the post object's **word sequence**
across `<hash>^..<hash>` with tags stripped — the method the `712fe607` block
in that script established — not by reading the commit message. Twelve bumped
(coverCaptions added, captions rewritten, new in-body anchor words); two scoped
`STYLE_ONLY`.

**One of those two was the script lying about itself.** `746ef412` never
touched `one-person-or-a-team`. It *inserted a new post object above it*, so
`git log -L<from>,<to>` attributed the insertion to the shifted range. Written
into the script: an insertion anywhere earlier in `blogData.ts` looks like an
edit to everything below it.

15 stale → 1, and the last was a different gap: `a-passing-check-is-a-claim`
had no `BLOG_SEO_MAP` entry at all, so its `dateModified` tracked the publish
date with nothing able to move it. **Checked what it actually served before
calling it a bug** — title, description and `BlogPosting` schema were all
correct, because `getBlogSEO` omits absent keys since the 2026-12-03 fix. So it
needed dates alone, which the type forbade; `title`/`description` are now
optional, matching what that function has contracted all along.

Two orphan keys found in the same pass and **kept, documented in place** so
this is not re-derived a third time: both unreachable, since `getBlogSEO` is
only ever called with a slug read out of `blogData`.
`portfolio-red-flags-no-interviews` 301s (`public/_redirects:5`);
`ai-in-design` 404s and its title still says "2025" — dead data, not a stale
live claim.

Verified in `dist`: `dateModified` **and** sitemap `<lastmod>` both read
2026-12-04 for the bumped posts. No prerendered body changed, so no re-capture
was owed — confirmed by an empty `git status` on `prerendered-bodies/`.

### 3. `c9991272` — the contrast gate was measuring sections mid-fade

`check:contrast` failed the build: **1.00:1, white on white**, the homepage's
"Tell me about it" button at 375px. The button is fine. Measured in Chrome
against the real painted element: `linear-gradient(to right, rgb(49,79,246),
rgb(147,51,234))` under white text — **5.87:1** at the blue end, **5.38:1** at
the purple.

`SNAP()` waited for `window.scrollY` to stop and then two rAFs, about 32ms,
against a 350ms entry animation on a `position:fixed` card that fires past 60%
scroll. Measured at the exact sample point:

| at the 2-rAF sample point | |
|---|---|
| card opacity | **0.103953** |
| button background | the correct gradient, already applied |
| finite animations running | **36** |

**And it was non-deterministic** — one failure, then three clean runs on the
same build. That is worse than a wrong answer: a gate that disagrees with
itself teaches the next reader to ignore it, which this repo has paid for
twice. The wait is now on `getAnimations()` rather than on a delay, infinite
animations skipped, bounded at 600ms per step. Re-measured after: opacity 1,
0 running.

Not only that card: **the homepage fades in nine sections on scroll**, so any
of them could be sampled part-faded — which invents failures like this one and
can also wash a background out until real low-contrast text passes.

Proved it can still fail, in the card that was previously unmeasurable: set
that card's supporting line to `text-gray-100` on `bg-white`, rebuilt, gate
reported **1.10:1 (needs 4.5)** naming the exact sentence, deterministically.
Restored, rebuilt, clean.

### Gate status

`npm run typecheck` 0 · `npm run build` 0, nine postbuild gates green ·
`capture-bodies` run for fix 1 only (68/68, diff confined to the five case
studies), correctly not run for 2 and 3 · `check:contrast` clean ·
`check-content-dates` 1 of 52 · `check-internal-links` no dead links.

### Confirmed live, pre-fix

`https://barskydesign.pro/project/herbalink/` returns 200 and still serves
**3** headings ending in " Section". The fix is local only. Nothing in this run
has reached a visitor.

### Where the next run should look

Both remaining CRAFT candidates are untouched and both need the
`bencium-innovative-ux-designer` lens rather than a probe: **typographic rhythm
on the long case studies at 768px**, and **`/store`'s total absence of imagery**
(0 `<img>` in `<main>`, unique on the site — and note backlog 63 is still open
on whether that page should keep its nav slot at all, so imagery there may be
work on a page that moves).

## 2026-12-05 (evening) — a wide sweep that found one finding and no defects

**No dead runs to report.** `list_task_runs` returns five runs, all
`succeeded`. The November failure mode (default permission mode, shipped
nothing, reported success) has not recurred. The standing blocker is one hop
later and unchanged: `git push` was refused on 2026-12-04 evening, so **eleven
commits from three runs sit unpushed** and nothing from any of them has reached
a visitor.

### What was measured

A deliberately objective sweep, written to find defects rather than to confirm
the site is fine: 12 routes × 3 viewports (375/768/1440) = **36 page-viewport
combinations**, driven through Playwright against the built `dist/`. Per page:
horizontal overflow, touch targets under 44px, `<img>` with no `alt`
attribute, interactive elements with no accessible name, heading-level skips,
`<h1>` count, unlabeled form controls. Then a second pass on focus: every
focusable element on 8 routes, and real `Tab` traversal on the homepage.

**Result: zero confirmed UI/UX defects.** The target was ten fixes. Three are
not being shipped as fixes because the evidence did not support them, and
**the shortfall is reported rather than padded** — per the prompt's own
instruction not to manufacture work.

### Four candidates that did not survive their own evidence

Recorded in full, because each cost real time and the next run should not
re-spend it:

1. **"Typographic rhythm on the long case studies at 768px"** — the candidate
   the morning run left. Measured line length per paragraph on `/project/herbalink/`
   by rendering the computed font into a canvas: **32–75 characters per line,
   none over 75**, which is inside the conventional 45–75 band. Section gaps
   measured from rendered rects are a consistent **48px** wherever two sections
   adjoin; the 148px, 514px and 834px gaps in the first pass are non-`<section>`
   blocks sitting between them, not spacing drift. **No defect. Candidate closed.**

2. **The homepage header is `inert`** — and it is supposed to be. At scrollY 0
   the header is hidden, `header.inert === true`, and 90 `Tab` presses never
   enter it. That is the documented 2026-12-04 fix (`Header.tsx:76`), not a
   regression. **The question worth asking was whether it lifts**, since a
   stale dependency there would leave the nav permanently unreachable. It
   lifts: scrolled past the hero, `inert === false` at both 1440px and 375px,
   and the nav is reachable at tab stops 2–8. **Verified working, not broken.**

3. **Nine focus rings "failing" contrast at ~1.03:1** — a false positive of my
   own checker, which resolved each element's background by walking ancestors
   for the first opaque `background-color`. Every ancestor was
   `rgba(0,0,0,0)`, so it walked to the page background and compared a white
   ring against near-white — while the element actually sits on a **purple
   gradient**. This is the exact failure `scripts/contrast-walk.mjs` was
   written to avoid, reinvented in an afternoon. Captured at 2x: white ring,
   purple gradient, plainly visible.

4. **A second sampler, reading real painted pixels, was also wrong** — it
   reported ring colour identical to background colour at 1.00:1 on ~25
   elements, which means it sampled the same pixel twice rather than finding
   two failures. **Not used for any conclusion.**

Two of these four are checker errors, which puts this run's tally in the
"check the checker" family at **seven**. The lesson is not new and it held
again: a measurement that disagrees with a screenshot loses to the screenshot.

### The one thing that is real: backlog 65

**39% of focusable elements (95 of 243 across six routes) never receive the
site's own focus-ring rule**, despite that rule being unlayered and
`!important`. Full evidence, the per-route table and four ruled-out hypotheses
are in `docs/growth-backlog.md` item 65.

Filed, deliberately not fixed. In Chrome the fallback is the browser's
contrast-adaptive ring and **no element measured ends up without a visible
indicator** — so the user-visible impact here is nil, and a "fix" that moved
the Chrome number would prove nothing about Safari, which is the browser the
finding is actually about and which this machine cannot test.

### Gate status

`npm run typecheck` 0 · `npm run build` 0, nine postbuild gates green ·
`check:contrast` clean, no text box fails AA against its real painted
background · `check-content-dates` **0 of 52 stale**, down from 1 ·
`check-internal-links` 68 pages, no dead links · `capture-bodies` **not run and
not owed** — this run changed no file under `src/`, only `docs/`.

### Where the next run should look

Not at the CRAFT candidates: one is closed above and `/store`'s imagery is
still gated behind backlog 63, which is Hiram's call. Backlog 65 is the open
design question with the most behind it, and it needs a browser this machine
does not have.

### Push refused a second time — the batch is now 14 commits across four runs

`git push origin main` was refused with the same message as 2026-12-04:
*"needs a person's approval, and nobody has opened this scheduled run."*

**Not retried, and no alternative publishing route attempted.** The refusal is
a decision by the permission layer, not a transient error, and the earlier
entry already settled that a scheduled run does not work around it.

What that leaves:

| | 2026-12-04 evening | 2026-12-05 evening |
|---|---|---|
| commits held | 5 | **14** |
| runs whose work is unshipped | 2 | **4** |
| live site | pre-fix markup | **unchanged, still pre-fix** |

This is the single blocking item for this loop and it is **not** a
November-style dead run — the distinction matters because the symptom at a
glance is identical. Those started in default permission mode and shipped
nothing while reporting success. These four runs did the work, passed the full
gate, and were stopped at the last hop with everything committed and nothing
lost.

Gate at the point of this block: `typecheck` 0 · `build` 0 with all nine
postbuild gates green · `capture-bodies` not owed, since `git diff HEAD --
src/ public/` is empty for this batch's own changes and no rendered markup
moved.

**What is actually held.** The 14 include the three content fixes from the
2026-12-05 morning run that a visitor would see — the duplicate-heading fix
across five case studies, 15 reconciled `dateModified` dates and the sitemap
they regenerate, and the contrast gate's non-determinism fix — plus the
trailing-slash revert and the `/about` CTA fix from 2026-12-04. Everything
else is documentation.

**For Hiram, one sentence:** the work is committed and verified on `main`
locally at `/Users/hirambarsky/dev/barsky-design-canvas`; `git push origin main`
from an interactive session publishes all 14, and nothing else is needed.

## 2026-12-06 (evening) — one fix, two instruments caught lying, and the morning run never happened

Run shape: **evening only.** The 09:10 ET morning run shows `not_recorded` in
the task history, so this is the day's single run. Per the operating prompt, an
evening run still executes and deploys when the morning one did not.

### Reconciliation first: the 14-commit block is gone

The four push-blocked runs from 2026-12-04/05 held 14 commits. **Those are
shipped.** `git fetch` puts `origin/main` level with `HEAD` at `43415d2b`,
pushed 2026-12-05 21:36 — by Hiram, interactively, which is exactly the
resolution the last entry asked for.

Verified on production rather than assumed, because a push is not a deploy:

| route | headings ending " Section" |
|---|---|
| `/project/herbalink` | 0 |
| `/project/catchbuddy` | 0 |
| `/project/dae-search` | 0 |
| `/project/email-creation-ai` | 0 |
| `/project/business-management` | 0 |

Live sitemap `lastmod` runs to 2026-12-04, matching the regenerated file in that
batch. The block is closed; nothing is held.

### The fix: footer nav targets were 32px wide

`1ab4f48d`. The 2026-12-01 fix got the height right and never measured the
width. At 375px on a coarse pointer, after a 900ms settle: Blog **32x44**, Store
38x44, Home and About 43x44 — inside a 327px column, because each link is
`inline-flex` and therefore only as wide as its own word.

One rule inside the `@media (pointer: coarse)` block that already owns the
height. Verified both ways on the built output: coarse pointer 375px, all seven
**327x44**; fine pointer 1009px, all seven **unchanged** at `inline-flex` and
24px tall. The text range stays 32–93px, so `hover:underline` still underlines
the word and not the row. The other five footer links were measured and left
alone — social icons are already 44x44, email and phone are 165x44 and 117x44.

Separating the two sentences, as this repo insists: 32x44 **passes** WCAG 2.5.8,
whose bar is 24x24. This was the house 44px preference.

### Two instruments lied, and only one of them was mine

**`img.naturalWidth` invented an entire defect class.** A sweep reported ten
upscaled homepage images — `-700.webp` files apparently carrying 232–348 real
pixels into boxes needing 429–686. All ten were false. The files are genuinely
700px, confirmed twice: parsing the RIFF/VP8 header off disk (`700 x 394`), and
`new Image()` + `decode()` on the identical `currentSrc` (returned 700). On a
lazy image mid-load, `naturalWidth` came back **equal to the element's own CSS
width** — 341 for a 341px box, 327 for a 327px box — and `complete` was `false`
with `liveNatural` at 0 on several rows.

This is the eighth "check the checker" entry and the second where the instrument
manufactured a defect class from nothing. The file on disk beat the DOM reading,
same as a screenshot beats a measurement. **There is no upscaling on this site.**
Rule recorded in the loop doc.

**And the loop broke its own item 59, twenty times.** See the growth log: 6.3%
of the 28-day session count is this loop's own query-string cache-busting.

### Measured clean, so it is not re-swept blind

| axis | result |
|---|---|
| Horizontal overflow at 375px | **0** on `/`, `/contact`, `/services` |
| Touch targets, all routes | nothing below WCAG 2.5.8's 24x24 |
| `/services` heading structure | 1 h1, **0** skipped levels |
| `/services` CTAs | 4, all resolving to `/contact` |
| Non-descriptive link text | **0** ("here", "read more", "click here") |
| `/contact` form inputs | 4 of 4 labelled, each with `aria-describedby` |

The contact form was seen only as a side effect of a route-wide sweep. It is
settled; it was not audited and nothing in it was touched.

### Gate status

`npm run typecheck` **0** · `npm run build` **0** twice, nine postbuild gates
green both times · `check:captions` 29 + 58 + 50 all present ·
`check-content-dates` **0 of 52** stale · `check-internal-links` 68 pages, no
dead links or anchors · `check-prose-integrity` 50 bodies match ·
`check-responsive-images` 259 `<img>`, none ignoring a smaller copy, 744 paths
resolve · `capture-bodies` **not run and not owed** — the only `src/` change is
a CSS rule, so no rendered markup or copy moved.

One gate warning, left alone deliberately: `check-blog-seo-overrides` reports
2 orphan keys. Both are **documented in `seoData.ts` itself** —
`portfolio-red-flags-no-interviews` is retired with a 301 at `_redirects:5`, and
`ai-in-design` was removed long ago and 404s, with a comment saying so. Verified
live (301 and 404 respectively). An unrendered field may be deliberate; these
are, and the comment is the right place for them.

### Where the next run should look

Not at design quality. Six axes came back clean tonight on top of three
clean sweeps earlier this week, and the one open design question (item 65,
focus rings) needs Safari. The honest next move is commercial surface, gated on
a real query — see `docs/weekly-review-2026-12-06.md`.

### Push refused a third time — two commits held, not fourteen

`git push origin main` was refused with the same message as 2026-12-04 and
2026-12-05: *"needs a person's approval, and nobody has opened this scheduled
run."*

**Not retried, and no alternative publishing route attempted.** The refusal is a
decision by the permission layer, not a transient error, and that was settled
two entries ago.

What is different this time, and it matters: the backlog did **not** rebuild.

| | 2026-12-04 | 2026-12-05 | 2026-12-06 |
|---|---|---|---|
| commits held | 5 | 14 | **2** |
| runs unshipped | 2 | 4 | **1** |
| live site | pre-fix | pre-fix | **current except tonight** |

The 14 were pushed by Hiram on 2026-12-05 and verified live at the top of this
entry. So the held set is just tonight's two: `1ab4f48d` (footer touch targets)
and `67b6360d` (logs, rules and the weekly review). One is a CSS rule; the other
is documentation. **Nothing a visitor sees is waiting except the footer tap
area**, which is a usability improvement, not a defect fix.

This is not a November-style dead run. The work is done, the gate is green, and
everything is committed.

Gate at the point of the block: `typecheck` **0** · `build` **0** with all nine
postbuild gates green, run *after* the CSS change · `capture-bodies` not owed,
since no rendered markup or copy moved.

**For Hiram, one sentence:** two commits are on `main` locally at
`/Users/hirambarsky/dev/barsky-design-canvas`; `git push origin main` from an
interactive session publishes both, and nothing else is needed.

A standing note for whoever reads this third identical entry: the loop cannot
fix this from inside a scheduled run, and three entries saying so is enough.
Either the scheduled task needs a permission mode that allows the push, or the
evening deploy is a human step by design — that is Hiram's call, not the loop's,
and it should be decided rather than rediscovered nightly.


---

# 2026-12-07 (morning) — two fixes, and 62 routes swept for the first time

Run: morning. Commits: `2b8e5fe5`, `a691c55a`. **Not pushed** — morning runs
commit locally by design; tonight's run ships the day's batch.

## Reconciliation first

| | |
|---|---|
| 2026-12-06 09:10 ET morning run | **SKIPPED**, `not_recorded` — machine asleep or app closed. Shipped nothing. Not a dead run: it never started. |
| 2026-12-06 evening run | ran **22:42 ET**, ~1h40 late; succeeded |
| Push backlog | **cleared** 2026-12-06 22:33 (through `43415d2b`) |
| Commits held entering today | 3 (`1ab4f48d`, `67b6360d`, `89c06900`) |
| A session still in `needs_input` | yes — the 2026-12-05 evening run, parked on the push prompt since 03:37Z |

So the "third push refusal" entry below this one is accurate about its own two
commits, and the 14-commit backlog it tabulates is genuinely gone.

## Where this run looked, and why

The previous entry's closing line said it: *"Not at design quality."* Six axes
came back clean on 2026-12-05, on top of three clean sweeps earlier that week.
Re-sweeping them to reach a count is the thing `docs/weekly-review-2026-12-06.md`
put under **Stop doing**.

What had *not* been swept is most of the site. Every sweep in this log covers
the same six hub routes — `/`, `/blog/`, `/services/`, `/store/`, `/contact/`,
`/about/`. That is 6 of 68. The 5 case studies, 49 posts, 7 service sub-pages
and the rest had never been measured at 375px at all.

### 62 routes at 375px, first time measured

375x812, touch, 2x, 900ms settle after scrolling the full height so lazy images
and fade-ins finish (the mid-fade trap from 2026-12-05 and the `naturalWidth`
trap both came from measuring too early).

| axis | result across 62 routes |
|---|---|
| Horizontal overflow | **0** |
| `h1` not exactly one | **0** |
| Skipped heading levels | **0** |
| `<img>` with no `alt` attribute | **0** |
| Page errors | **0** |

**Touch targets: 0 real defects, and the instrument is why that needs saying.**
The raw sweep flagged elements on all 62 routes. Every one falls in a class
WCAG 2.5.8 exempts explicitly:

- **inline prose links** (~20px tall, inside a sentence) — exempt under the
  *Inline* exception: the target's size is constrained by the line-height of
  the non-target text around it.
- **the skip link at 1x1** — `sr-only focus:not-sr-only`, not visible until
  focused, and 44px-tall once it is.

A run that "fixes" those widens tap areas inside paragraphs and breaks the
prose. Recorded so the next sweep does not re-flag them as 62 routes of
failures.

## Fix 1 — auto-injected prose links were the wrong blue (`2b8e5fe5`)

Found by *reading the class names* the sweep printed, not by looking for it.

`InternalLinkEnhancer` injected every link with `text-blue-600
hover:text-blue-700`. The 42 hand-authored prose links in `blogData.ts` all use
the token, `text-primary ... hover:text-primary/80`. Both can appear in one
paragraph. Measured on the built site, 1440px, same 16px prose, same white
background:

| | colour | contrast |
|---|---|---|
| hand-authored (42) | `rgb(49, 79, 246)` | **5.87:1** |
| auto-injected (34) | `rgb(37, 99, 235)` | **5.17:1** |

Both pass AA, so this was never an accessibility failure — a consistency
defect, and the token happens to be the better-contrast of the two. One line,
at the one place that produces these links. 34 links across 26 posts.

`check-prose-integrity`: 50 post bodies still match their source text. The
linker still only wraps the author's own words.

**Left alone deliberately:** the `Read More` card links in `RelatedPosts`
(`text-blue-600`, 14px, 4.95:1 on `rgb(249,250,251)` — passes AA). Those are
card CTAs, not prose, and `BlogPreview`'s sibling link matches them. Changing
them is a visual decision about cards, not this defect.

## Fix 2 — a 219-character meta description, and a gate for the class (`a691c55a`)

`/blog/a-passing-check-is-a-claim` shipped 2026-12-03 with only `published` and
`modified` in `BLOG_SEO_MAP`. With no `description` the field falls back to the
post's blogData excerpt, which is written for the listing and is not length-
constrained: **219 characters, live for four days**, roughly 60 of them
truncated in results. The only one of 50 posts without an override.

The gate is the more useful half, and it is the ninth "check the checker" entry.
`seo_audit_all_routes.py` **had already flagged it** — `description LONG`, in
its `PROBLEMS` list — and nothing acted on it, because that script prints
`PROBLEMS: n` and **exits 0**. It reports; it does not gate. Exactly the "gate
on disk is not a gate in the build" failure this doc names.

Rather than wire a reporting script (and a `python3` dependency) into Netlify's
build, the check went into `check-blog-seo-overrides.ts`, which `postbuild`
already runs and which already imports `getBlogSEO`. Thresholds copied from the
python script exactly (>160, <70) so two instruments cannot disagree.

**Proved it can fail before trusting it**, per this doc's mandatory step:

| injected fault | result |
|---|---|
| description removed | exit **1**, names the slug and "no description" |
| padded to 170 chars | exit **1**, "170 chars, over 160" |
| cut to 10 chars | exit **1**, "10 chars, under 70" |
| restored | exit **0** |

All 50 posts measure 85–157, so the invariant held when it was turned on. The
build line now reads `all descriptions 70-160 chars`, so a passing run is
visible rather than silent. `seo_audit_all_routes.py`: **PROBLEMS 1 -> 0.**

## An instrument lesson, because I walked into a documented trap

My own ad-hoc audit script reported **title, description and canonical MISSING
on all 7 `/services/*` pages**. All three were present. The regex was
`<meta name="description"`, and react-helmet emits `<meta data-rh="true"
name="description"` — attribute order.

`scripts/seo_audit_all_routes.py` already handles this, and carries a comment
saying it reported MISS on all 66 routes for exactly this reason until
2026-11-12. **The repo's instrument was right; mine was the naive one.**

New rule, and the generalisation of all nine of these entries: *a script
written during a run is itself an unverified instrument.* Check an ad-hoc
checker against a route already known good before believing a wall of findings
from it. Three false positive classes in one run, all from one regex.

## Gate status

`npm run typecheck` **0** · `npm run build` **0** twice, nine postbuild gates
green both times · `capture-bodies` **68/68**, owed and run (the link class is
rendered body markup; order was build -> capture -> build, and the 26 changed
bodies are committed because Netlify never runs the capture) ·
`check-prose-integrity` 50 bodies match · `check-internal-links` 68 pages, no
dead links, 19 conversion blocks clean · `check:contrast` no AA failure ·
`check-content-dates` **0 of 52** stale · `check:captions` 29 + 58 + 50 ·
`check-responsive-images` 259 `<img>`, 744 paths resolve ·
`seo_audit_all_routes.py` **0 problems** (was 1).

Still 2 orphan `BLOG_SEO_MAP` keys, still deliberate, still documented in
`seoData.ts` itself.

## Where the next run should look

Not at these axes again — 62 routes plus the six hubs is now the whole site,
and it is clean. The one open design question (item 65, focus rings) still
needs Safari, which this machine does not have, and the backlog says plainly
not to move the Chrome number instead.

The live question is in `docs/growth-log.md`: **the case studies are a bigger
entry point than `/services` and they end with no ask.** Filed as item 66, not
shipped, because new copy on a case study is Hiram's call.

## 2026-12-07 — evening run

**One defect found and fixed, three instrument artifacts caught before filing.**
Full detail of the artifacts in `docs/auto-improve-loop.md`, "Set in stone
2026-12-07 (evening)".

### Fixed

**`FloatingCaseStudyNavigation` — the drawer trigger had no accessible name.**
Commit `e0117676`. Files: `src/components/case-study/FloatingCaseStudyNavigation.tsx`.
Lens: accessibility / ux-review.

- *Problem.* The 46x46 circular trigger that opens the Sections drawer on every
  case study carried no `aria-label`, no text, and only two unlabelled SVGs
  (the progress ring and a lucide `Menu` glyph). A screen reader announced
  "button".
- *Evidence.* Measured in the hydrated DOM at 375px on `/project/herbalink`,
  scrolled to where the FAB is actually painted: `aria-label: null`,
  `textContent: "(empty)"`, `visibility: visible`, `focusable: true`,
  `hitTestable: true`. Every other interactive element on that page measured
  44x44 with a real accessible name — including the "Sections" chip beside it,
  which opens the same drawer and has carried `aria-label="Open sections"` all
  along. A miss, not a decision.
- *Before.* trigger name `(none)`; ring `<svg>` with no `aria-hidden` and no
  `role`; `Menu` glyph likewise exposed; chip tap target 81x34.
- *After.* trigger reads `Open sections (3 of 13)` — the label also carries the
  reading position the ring draws, which nothing else exposed. Ring and glyph
  `aria-hidden="true"`. Chip visual size unchanged at 81x34, tap height 44 via
  a `::before` overlay. Drawer verified still opening, with "Research"
  highlighted, matching "3 of 13".
- *Scope.* Renders on all five case studies through `CaseStudyNavigation`.
- *Prerender.* Not required: the FAB is client-only and appears on scroll;
  `grep -l "bottom-6 left-4" prerendered-bodies/*.html` returns 0 of 69.
- *Verification.* typecheck exit 0, build exit 0, all nine postbuild gates
  green, re-measured in the hydrated DOM.

### Checked and clean

- `check-internal-links`, `check-prose-integrity`, `check-visible-content`,
  `check-image-captions`, `check-case-study-prose`, `check-blog-seo-overrides`,
  `check-responsive-images`, `check-duplicate-assets` — all green.
- `check-content-dates`: 52 routes, 0 where git is newer than declared.
- `check:contrast`: 28 route/viewport pairs, no text box fails AA against its
  real painted background.
- Hydrated sweep, 375px: `/`, `/services`, `/about`, `/contact`, `/blog`,
  `/store`, `/project/herbalink`, `/blog/if-you-make-people-do-math`.
  Zero horizontal overflow, zero heading-level skips, zero images without
  width/height, zero missing `alt`.
- Hydrated sweep, 1440px: `/`, `/services`, `/blog`, `/about`. Same, clean.
- FAB chip contrast measured rather than eyeballed: `rgb(63,69,80)` on a
  composited `rgb(241,243,248)`, **8.69:1** at 14px/500 — passes AA (needs 4.5).
- Footer nav links read 24px tall at 1440 and are **deliberate**:
  `min-h-11 lg:min-h-6`, the 2026-12-06 commit that widened them on touch.
  24x24 is exactly WCAG 2.5.8 AA. Not a defect; do not refile.

### Not advanced

- **Item 65** (39% of focusable elements miss the site's `!important` focus
  ring) left open and untouched. Its own filing says every available fix is a
  guess at a cascade nobody has explained, and that the finding is about Safari
  and Firefox, neither of which exists on this machine. Raising specificity
  until Chrome's number moves would prove nothing. Nothing new to add this run.

### Target

Ten UI/UX improvements were targeted; **one** was justified. The sweep that
produced it also produced three findings that did not survive re-measurement,
and the deterministic gates found nothing at all. Manufacturing nine more would
have meant restyling stable components to make a number. The honest reading of
this run is that the site is clean and the instruments need more scepticism
than the site does.

## 2026-12-08 (morning run)

### Diagnosed, and clean

The eight `/services*` routes had never been swept in the hydrated DOM. They
were this run's target because they are also the commercial priority — the
growth half measured them at 0.6% of the search surface — so one sweep served
both mandates.

Swept at **375px**: `/services`, `/services/ai-product-design`,
`/services/design-systems`, `/services/mobile-app-design`,
`/services/prototype-to-ship`, `/services/ux-strategy-research`,
`/services/ux-ui-design`, `/services/web-development`.
Swept again at **1024px**: `/services`, `/services/ai-product-design`,
`/store`.

Every route returned zero on all eight checks: horizontal overflow, heading
level skips, multiple or missing `h1`, `img` without `alt`, `img` without
`width`/`height`, duplicate `id`, control with no accessible name, and tap
target under 24px. **No defect found.**

The sweep carried the corrections the last three runs paid for: a 500ms settle
before measuring, label-aware naming (`aria-label`, `aria-labelledby`, `title`,
text, `img[alt]`, `label[for]`, ancestor `<label>`, placeholder) before calling
a control unnamed, and `elementFromPoint` hit-testing over the element centre
before calling a target small. It produced **zero artifacts this run** — the
first instrument in this family to do that, and the reason is that the
corrections are now in it rather than discovered after it reports.

### Instrument limitation, recorded

**The 1024 pass was meant to be 1440 and was not.** `resize_window` with
`width: 1440` answered "Viewport emulation cleared; the tab is back to the
pane's responsive size" and the audit then reported `vw: 1024` — the pane's
own width, which is narrower than the requested viewport and so silently wins.
The numbers above are honest about this: they say 1024, not 1440. Anything
that only breaks between 1024 and 1440 was **not** covered this run. To get a
real 1440 either widen the pane first or read `innerWidth` back and refuse to
record the pass if it does not match the request.

### Deterministic gates

`typecheck` exit 0. `build` exit 0, all nine postbuild gates green.
`check:contrast` — 28 route/viewport pairs including all eight services
routes, no text box fails AA. `check-content-dates` — 52 routes, 0 drifted.
`check:duplicate-assets` — 41 bundled assets, no `public/` duplicate.

### Checked and deliberate — do not refile

- **Two orphan `seoData.ts` override keys.** The blog-SEO gate names
  `portfolio-red-flags-no-interviews` and `ai-in-design` as "orphan keys
  (unreachable)" on every build. Both are documented in `seoData.ts` itself:
  the first is retired and 301s from `public/_redirects:5`, the second was
  removed long ago with no redirect and 404s. The gate is reporting them
  correctly; they are not a defect and the entries are not to be deleted.
- **No `FAQPage` schema on any services route.** Deliberate, now documented
  with the 2026 source — see `docs/aeo-log.md`.
- **Item 65** (39% of focusable elements miss the site's `!important` focus
  ring) untouched again. Nothing new; its filing already explains why a fix
  from this machine would be a guess.

### Target

Ten UI/UX improvements were targeted; **zero** were justified, because zero
defects were found. One code change shipped this run and it is a comment
correction, not an improvement to the interface — logged in `aeo-log.md`
because its content is an SEO decision. Manufacturing nine restyles of stable
components to reach a number would be the thing this log exists to prevent.

## 2026-12-09 (evening run — the only run; cadence is once daily)

### Diagnosed, and clean — 81 route/viewport sweeps, zero defects

The sweep this run covered the surface the last three runs had not: **every
blog post**, which is also where 100% of the search surface lands.

| pass | routes | findings |
|---|---|---|
| 375px — all 50 blog posts | 50 | 0 |
| 375px — `/blog` + the 6 search-landing posts | 7 | 0 |
| 1440px — every non-blog route in the sitemap | 18 | 0 |
| 768px — key routes across all three page types | 13 | 0 |

Eight predicates per route: horizontal overflow, heading-level skips, multiple
or missing `h1`, `img` without `alt`, `img` without `width`/`height`,
duplicate `id`, control with no accessible name, tap target under 24px.

**The 1440 pass was a real 1440 this time.** The 2026-12-08 run recorded that
`resize_window` silently gave it 1024 — the browser pane's own width winning
over the request. This sweep drives Chrome through Playwright with an explicit
viewport and **reads `innerWidth` back, refusing to record a route whose
viewport does not match the request**. That refusal never fired, so the number
above is the width it claims to be.

### Beyond the predicates — four things checked by hand, all correct

- **Skip link works.** First tab stop on a blog post is "Skip to main content"
  → `#main-content`, then the six nav items in source order.
- **Reduced motion is respected.** Under `prefers-reduced-motion: reduce`,
  **zero** elements on `/` still carry an animation or a transition over 0.3s.
- **Every scroll reveal fires.** 45 text blocks on `/` start at opacity 0 —
  the state `check-visible-content` says it cannot measure. After scrolling the
  full page, **0 remain at opacity 0, in both motion modes.** The reveals are
  not a trap for a reader who scrolls, and the prerendered body ships them
  visible, so they are not a trap for a crawler either.
- **Fonts are preloaded correctly.** Six woff2 files, 289KB, and exactly the
  two that paint first — `Fraunces-700` and `IBMPlexSans-400` — carry
  `rel="preload"`. The other four are left to `fonts.css`. Nothing to fix.

### Instrument correction: `aria-hidden` is not an unnamed control

The 1440 pass first reported **six findings** — three unnamed links on `/` and
three on `/contact`, all `a.aspect-video`. They are the blog cards, and the
component already resolved this on purpose:

```
<Link to={`/blog/${post.slug}`} aria-hidden="true" tabIndex={-1} …>
```

A redundant image link beside a named text link to the same post, taken out of
the accessibility tree and out of the tab order — with a comment in
`BlogPreview.tsx` recording exactly that reasoning. An element removed from the
accessibility tree needs no accessible name, and one removed from the tab order
is not a keyboard stop. **The defect was in the instrument.** It now skips any
element inside `[aria-hidden="true"]`, and does not call a `tabindex="-1"`
element unnamed. Re-run: 0 findings.

Six of the seven findings this run produced were fiction, and all six failed in
the direction of "there is a bug here". That is the third run in a row where
the instrument needed more scepticism than the site did.

### Shipped: the blog byline now links to `/about` (1 file, 50 posts)

`src/pages/BlogPost.tsx` — the one justified interface change this run, and it
came out of the growth half.

**The measurement.** Every search-landing post already *states* who wrote it:
`By Hiram Barsky • <date> • <n> min read`. And the page's own structured data
already resolves that author — the `Person` node at
`https://barskydesign.pro/#hiram-barsky` carries
`"url": "https://barskydesign.pro/about"`, and `BlogPosting.author` is an
`@id` reference to it. Verified by parsing the `ld+json` graph on production,
not the built output.

**The gap.** Inside `<main>`, on the practice-track posts that hold 72% of the
search surface, there are **0 links to `/about`, 0 to `/contact`, 0 to
`/services`**. The two `/about` links on the page are header and footer chrome.
So a machine can follow the author to his about page and a reader cannot.

The change makes the rendered page agree with what the page already declares:
the name in the byline becomes a link to `/about`, underlined at
`underline-offset-2`, moving to `text-primary` on hover and `focus-visible`.
Colour is unchanged, so the contrast gate's reading of the byline still holds,
and the underline means the affordance does not rely on colour alone.

**Why this is not the thing item 67 forbids.** Item 67 rules out putting a
hire-me block on the practice track, because that demand is practitioner
demand and a conversion block is aimed at the wrong reader. This is
attribution, not an ask — "who is this" is a question a practitioner has as
much reason to ask as a buyer, and the answer is a page about his background,
not a form.

**Guarded.** `metadata` comes from a remote hook, so the link renders only when
the author is `Hiram Barsky` — all 50 posts in `blogData.ts` are, and a future
guest byline falls back to plain text rather than being pointed at his about
page.

## 2026-12-10 — item 68's narrow version, and the defect yesterday's byline shipped

Hiram was at the keyboard and asked for two things: the drafts, and item 68
narrowed to the inline figures. Both done. **The push is still held** — he did
not ask for it, so the queue grew rather than draining.

### First, the defect the re-sweep found in yesterday's own change

Re-running the 375px sweep over all 50 posts — the same sweep that returned
zero findings yesterday — returned **48 findings, every one of them the byline
link shipped in `b0f25a21`**:

```
tap target 84x18: <a> "Hiram Barsky"
```

**18px tall, on 48 of 50 posts, against this site's established 44px
touch-target standard.** It was committed, it is in the unpushed queue, and
yesterday's verification missed it completely: the link was checked for the
markup landing on all 50 pages, for the colour being unchanged, for keyboard
focus and for the body diffs touching no prose — and never for its size. Four
correct checks and the one that mattered on a phone was not among them.

48 and not 50 because the sweep skips controls whose centre is outside the
viewport; two posts' bylines sat below the fold at that height. The defect was
on all 50.

**Fixed with the pattern already on the page.** `BlogBreadcrumbs` renders two
elements above the byline using
`inline-flex items-center min-h-[44px] -my-3`; the byline link now uses the
same thing. The negative margin absorbs the added height, so nothing moves:

| | 375px | 1440px |
|---|---|---|
| link box | **84x44** | **84x44** |
| link text midline vs the date beside it | 858 / 858 | 773 / 773 |
| gap below `h1` (expected 16px from `mb-4`) | 16 | 16 |

Re-sweep after the fix: **50 routes at 375px, 0 findings. 16 routes at 1440px,
0 findings.**

**The lesson is not "measure tap targets".** It is that yesterday's run shipped
a change and then re-ran the sweep *before* the change rather than after it —
the clean 81-sweep result was taken on the build that predated the byline link.
A sweep is evidence about the build it ran against. Re-run it after the last
edit, not before.

### Item 68, narrowed exactly as the item specified

Backlog item 68 described a narrow version and left it as Hiram's call: "zoom
only the *inline body* figures (`figure.my-8`), never the covers… the component
is already built and already accessible, so the work is wiring, not design."
That is what shipped, in **one file** —
`src/components/blog/InternalLinkEnhancer.tsx`.

**Scoping does the excluding, so there is no cover predicate to get wrong.**
The cover is rendered in `BlogPost.tsx`, outside the container this component
owns, so a listener bound to that container cannot reach it. A future layout
change cannot quietly pull the cover into scope without moving it inside this
component.

Attributes are attached in an effect rather than written into `blogData.ts`,
for the reason already recorded at the top of that file: an automated edit
inside 50 published post bodies is the move that produced the linker bug. This
one touches no body copy — it sets attributes on `<img>` elements and binds two
listeners.

**One delegated `click` and one delegated `keydown` on the container**, not 58
pairs. `Space` is `preventDefault`ed so it opens the figure instead of
scrolling the article.

**`src`, not `currentSrc`, is handed to the lightbox** — deliberately. By the
time this runs, `withResponsiveImages` has added a `srcset`, so `currentSrc`
is whichever *smaller* copy the browser picked for a 509px column. `src` is
still the full-size original. Opening the lightbox on the small copy is the bug
that would have made the whole change pointless.

### Verified in a real browser, not in the markup

`/blog/designing-ai-native-interfaces` at 1440px:

| check | result |
|---|---|
| **Cover** has no `role`, no `tabindex`, no `aria-label`, no `zoom-in` cursor | ✔ all null |
| **Clicking the cover opens nothing** | ✔ 0 dialogs |
| Body figure carries `role="button"`, `tabindex="0"` | ✔ |
| …and an accessible name | ✔ "View Inline AI suggestions inside a document editor interface full size" |
| Body figure is keyboard focusable | ✔ `document.activeElement === img` |
| `Enter` opens the modal | ✔ `role="dialog"`, `aria-modal="true"` |
| Focus moves into it | ✔ lands on "Close full screen image" |
| `Escape` closes it | ✔ |
| Mouse click opens it | ✔ |
| **Full-size image served** | on screen **509px** → in the lightbox **1200px**, `naturalWidth` **1280** — the original, not the 700px copy |
| Console output across the whole run | **none** |

### Gates

`typecheck` exit 0. `build` exit 0 with all nine postbuild gates green —
including `prose integrity: 50 post bodies match their source text`, which is
the gate that would catch this change if it had touched a word of body copy,
and `image captions: 58 blog body images — all captioned`, which is why every
one of the 58 has a `figcaption` for the lightbox to use as its title.

### The figures browse as a set, and the index is right

Not asked for and not an accident — the lightbox already takes a list and a
starting index, so passing them was one line. Tested because an off-by-one
here is the kind of thing that looks fine on a post with one figure and is
wrong on every post with more.

`/blog/when-trust-is-the-product` has three inline figures. **Clicking the
second one opens at "2 / 3"**, not 1 / 3, with the controls labelled
"Previous image (1 of 3)" and "Next image (3 of 3)", and `ArrowRight` advances
to the third. So the three CatchBuddy screens on that post — find players,
the minor signup gate, choose a park — now read as the sequence they are,
which is how the case-study figures already behave.

Posts with more than one inline figure: `when-trust-is-the-product` (3),
`i-just-wanted-to-send-someone-a-video` (3), `finding-the-data-is-half-the-job`
(3), `you-dont-replace-excel-by-being-better` (2),
`why-enterprise-tools-lose-to-excel` (2).

### Open question, recorded rather than guessed: 58 source figures render as 64

Found while reconciling the change and **not resolved.** Written down with the
exact numbers so a later run can settle it instead of re-deriving it.

- `src/data/blogData.ts` contains **58** `<figure` tags, **58** `<figcaption>`
  and **58** `<img>` — counted with a tolerant `<figure\b` regex, and it is
  the only file in `src/` containing `figure class="my-8"`.
- The built pages render **64** inline figures across **38** posts, 1–3 per
  post, every count plausible and none anomalous.
- 62 distinct image sources; two appear on two posts each
  (`markets-board.webp`, `herbalist-directory.webp`), which accounts for 2 of
  the 6 and not the rest.
- Every one of the 64 traces back to a string in `blogData.ts`. The one that
  first appeared not to — `ai-claude-starter-inline` — was my hash-stripping
  regex failing on a Vite hash containing a hyphen (`BRK-U_lr`), not a missing
  image. `grep -c` finds it in `blogData.ts`.
- `blogData.ts` also holds **51** slugs and 51 `content` fields against **50**
  routed posts, which is consistent with the two orphan keys the blog-SEO gate
  reports on every build and is probably unrelated.

**It does not block anything, and here is why it is safe to ship without the
answer:** the property this change depends on is not the count. It is that
every figure the browser renders inside the article body is captioned
evidence, and that is gate-enforced — `check-image-captions` fails the build
if any `<figure>` containing an `<img>` lacks a non-empty `<figcaption>`, and
it passes. All 64 rendered figures got `role="button"` and `tabindex="0"`; 0 of
the 50 covers did. Whatever produces the extra 6, they are captioned body
figures in post bodies, which is exactly item 68's narrow set.

The guess worth *not* making is that the linker or `withResponsiveImages`
creates figures. Neither emits a `<figure>` — the linker only wraps text in
`<a>`, and `withResponsiveImages` only inserts two attributes inside an `<img>`
start tag. Both are documented as such in the file they live in. So the
explanation is somewhere else, and nobody has found it yet.

---

# 2026-12-10 (evening) — the sweep is now a committed gate, and it can fail

**Zero site defects shipped. One instrument shipped.** Every diagnostic this
run ran came back clean, and the only thing worth fixing was the thing doing
the measuring.

## What was measured, and what it found

| instrument | scope | result |
|---|---|---|
| `npm run build` | 68 routes | exit 0, all nine postbuild gates green |
| `npm run typecheck` | both tsconfigs | exit 0 |
| `npm run check:contrast` | 18 route/width pairs | "No text box fails AA against its real painted background" |
| `npm run check:content-dates` | 52 routes | 0 where git is newer than declared |
| WCAG 1.4.10 reflow @320px | **68 routes** | **0 overflow.** Not previously measured at this width; 320px is the reflow floor (1280px at 400% zoom) |
| `prefers-reduced-motion: reduce` | 5 routes, full scroll | 0 blocks left invisible |
| mobile nav, 375px | open / tab / Escape | `aria-expanded` flips, panel renders, `Escape` closes |
| forms on `/contact` + 5 case studies | every field | all four labelled via `label[for]`; nothing relying on a placeholder |
| header reveal | 3 widths x 6 scroll positions | behaves exactly as `Header.tsx` documents |
| a11y sweep @375 | 68 routes | 127 findings → **0 real**, after five instrument faults were removed |
| a11y sweep @1440 | 68 routes | 136 findings → **0 real**; a sixth fault, and the one that made the floor width-aware |

## The six instrument faults, because they are the run's actual finding

A sweep without them reported **127 findings at 375px and 136 at 1440px, on a
build that had none**. Each
was traced to a specific element and each is now a named, documented exemption
in `scripts/sweep-a11y.mjs`. They are written out in that file's header; in
short:

1. **`aria-hidden` / `tabindex="-1"`.** `BlogPreview.tsx:108` — the homepage
   blog cover link is a *deliberately* redundant link to the post its "Read
   More" neighbour already names, so it carries `aria-hidden="true"
   tabIndex={-1}` and has no accessible name on purpose. Three "nameless
   links" on `/` and `/contact` were that fix, counted as the bug.
2. **`.sr-only`.** The skip link is 1x1 until it takes focus. 13 findings.
3. **Inline links in a sentence.** WCAG 2.5.8 exempts a target constrained by
   the line-height of surrounding text. 27 findings across 14 posts: the
   Unsplash photo credits (`50x15` inside `span.text-xs`), the
   InternalLinkEnhancer links inside `<p>`, inside `<figcaption>`, and inside
   `<h2>` — the last of those read as `113x32` because it is two wrapped lines
   of a heading, not a 32px control.
4. **Pseudo-element hit areas.** Two live patterns, both flagged, both correct:
   the blog card title link (`245x25` with `after:absolute after:inset-0`,
   clickable across the whole card) and the case-study floating-nav chip
   (`81x34` with `before:absolute before:h-11 before:top-1/2`, the 44px band
   added on 2026-12-07). **This one nearly produced a real edit** — the chip
   sits in the same `div.fixed.bottom-6` as the button that was fixed on
   2026-12-07, so "sibling control, same component, missed last time" was a
   very plausible story. It was wrong. The band is already there.
5. **Scroll reveals at opacity 0.** Half the homepage starts at `opacity: 0`
   and animates in over ~800ms on entering the viewport. Measured at load, the
   `<h2>` "Designing complex products into simpler experiences" is invisible
   and drops out of the heading sequence — which is how **"h1 → h3 on `/`"**
   was reported for a page whose real order is h1 → h2 → h3. The sweep now
   scrolls the page through, dwells, and returns before measuring.

6. **The 44px floor is a *touch* standard, and 1440px is not a touch width.**
   Found last, by running the finished sweep at 1440 — where it returned
   **136 findings**: the footer's `mailto:` and `tel:` links at `165x24` and
   `117x24`, on all 68 routes. They measure **exactly 44** at 375 and 768. The
   class is `min-h-11 items-center lg:min-h-6`: 44px up to `lg`, deliberately
   24px above it. That is an authored responsive decision — a touch target
   where touch is plausible, a tight text link where it is not — and it passes
   WCAG 2.5.8's 24x24 minimum exactly. So the floor is now width-aware: **44px
   below 1024px, 24px at or above it.** Both are enforced; neither is waived.

Fault 4's first implementation used `document.elementFromPoint` and was wrong
in a way worth recording: **it only answers for coordinates inside the
viewport**, so after scrolling back to the top every card below the fold read
as having no overlay. It is replaced by `getComputedStyle(el, '::before')` /
`'::after'`, which answers anywhere on the page.

## Proving the gate can fail — both directions

A gate that cannot fail is a no-op, and this repo has shipped two of those.
Three probe controls were injected into the running page and swept:

| probe | width | expected | result |
|---|---|---|---|
| `button` 112x30, no pseudo-element | 375 | **caught** | caught — exit **1** |
| `button` 30px with a 44px absolute `::before` band | 375 | exempt | exempt |
| `a` 25px with `::after` inset to 0 in a 120px positioned card | 375 | exempt | exempt |
| `button` 83x30 | 375 (44px floor) | **caught** | caught |
| `button` 83x30 | 1440 (24px floor) | exempt | exempt |
| `button` 83x20 | 375 **and** 1440 | **caught at both** | caught at both |

Two-sided on purpose, and on both floors. A one-sided test would have passed an
exemption that swallowed everything, and testing only the 44px floor would have
left the 1440px pass unable to fail at all — which is how this repo has shipped
a no-op gate twice before.

**Incidental finding from building that test, worth keeping:** editing
`dist/<route>/index.html` directly has **no effect on what the sweep sees** —
React replaces the prerendered body on hydration, so the injected markup was
gone before the first measurement. The probe had to be a `<script>` that runs
after hydration. The inverse of the lesson in
`feedback_served_html_is_not_the_rendered_page`: the served HTML is not the
rendered page, in both directions.

## Runtime, stated so nobody wires it into the build

**~15 minutes for 68 routes** at one width. The cost is the reveal-scroll in
fault 5 — ~450ms of dwell per viewport-height of page — and it is not
optional, because without it the instrument invents heading-order findings.

`npm run check:sweep` is therefore **not** in `prebuild` or `postbuild`. It
takes an optional width and route filter:

```
node scripts/_srv.mjs &
npm run check:sweep              # 375px, 44px floor, every route
npm run check:sweep 1440         # 1440px, 24px floor
npm run check:sweep 375 blog     # 51 routes, ~11 min
```

It prints the floor it is enforcing in its own first line, so a result can
never be read against the wrong standard.

## The rule it exists to enforce

From 2026-12-10's reconciliation: **the sweep is evidence about the build it
ran against.** On 2026-12-09 a run reported "81 sweeps, zero defects" from a
sweep taken *before* its own change, and shipped an 84x18px link to 48 live
posts. That rule is now the first paragraph of the script's own header, where
the next run will read it before it runs anything.

---

# 2026-12-11 (evening) — the reflow gate could not fail, and llms.txt was citing two pages that do not exist

**Reconciliation first: no dead runs.** `list_task_runs` returned five; the
2026-12-11 run succeeded and pushed (its own summary, confirmed against
`git log`: ten commits live). The 2026-12-10 run sits at `needs_input` —
it stopped to ask rather than dying, and shipped its work first. One unpushed
commit was waiting from yesterday (`94d33ff8`, the deploy record) and is
included in today's batch.

## The finding: a third no-op gate

`scripts/sweep-a11y.mjs:169` tested WCAG 1.4.10 reflow as:

```js
if (document.documentElement.scrollWidth > innerWidth + 1) { … }
```

`src/index.css` sets **`html { overflow-x: hidden }` and
`body { overflow-x: hidden }`** — both present in `dist/assets/*.css`, verified
by grep. Those clamp `scrollWidth` to the viewport, so on this site that
condition can never be true. The gate reported **"68 routes, 0 overflow at
320px"** on 2026-12-10 and could not have reported anything else.

That is the **third** gate in this repo found incapable of failing, after
`tsc --noEmit` (months) and `check-image-captions` (never wired into
`package.json`). The class is now unmistakable: *a gate's green is worth
nothing until the gate has been shown to go red.*

**How it was found:** not by reading the code. A new sweep was written with six
classes and a probe mode, and the probe injected a 3000px-wide div that the
overflow check did not catch. The instrument failing its own probe is what
pointed at the CSS.

### The fix, and why it is geometry and not a flag

Clipping is **paint-time, not layout-time**: `getBoundingClientRect()` still
returns true geometry through an `overflow:hidden` ancestor. So the reflow check
now reads element right edges instead of `scrollWidth`, with two exemptions that
are authored rather than accidental — `position: fixed`, and any element inside
an ancestor whose computed `overflow-x` is `auto|scroll` (a deliberate
horizontal scroller; `index.css:532` is one). Only the outermost offender is
reported, so one wide container does not emit a finding per descendant.

A first attempt tried to lift the clip at runtime with
`overflow-x: visible !important`. **It does not work, and the reason is worth
keeping:** when one axis is not `visible`, `visible` computes to `auto`. `body`
carries `overflow-y: auto`, so the override produced a *new scroll container*
rather than an unclipped page, and `scrollWidth` stayed clamped. Geometry
sidesteps the whole question.

### Proved two-sided, on the gate itself

`REFLOW_PROBE=<px>` is now a permanent hook in `sweep-a11y.mjs`: it injects one
in-flow box overflowing the viewport by that much, after hydration.

| probe | expected | result |
|---|---|---|
| `REFLOW_PROBE=300`, `/contact` @320 | **caught** | `div.__reflow_probe overflows by 300px past 320` — exit **1** |
| no probe, `/contact` @320 | clean | 0 findings — exit 0 |

**And then the real measurement, which the old gate never took:**

| sweep | scope | result |
|---|---|---|
| `sweep-a11y` @320 (fixed reflow) | 68 routes | **0 findings** |
| `sweep-a11y` @375 (final build) | 68 routes | **0 findings** |

So the site genuinely has no reflow overflow at the 320px floor. The old answer
was right by accident; this one is measured.

## The new instrument: `scripts/sweep-dom.mjs`

Six classes no existing checker in this repo covers. Each exists because it
fails silently and no gate would catch it:

1. **duplicate `id`** — breaks `label[for]`, every `aria-labelledby` reference
   and in-page anchors; the browser resolves the first match only
2. **`<img>` with no reserved box** — no `width`+`height`, no CSS
   `aspect-ratio`, in flow ⇒ layout shift on decode
3. **positive `tabindex`** — jumps ahead of the whole document order
4. **horizontal overflow**, by geometry (the class above)
5. **`target="_blank"` without `rel=noopener`**
6. **`alt` identical to its `<figcaption>`** — the same sentence read twice

Proved two-sided before being trusted: `PROBE=1` injects one synthetic violation
of each class after hydration and **all six were caught**; the same route without
the probe returned clean.

| sweep | scope | result |
|---|---|---|
| `sweep-dom` @320 | 68 routes | **0 findings, all six classes** |
| `sweep-dom` @768 (never measured at any width before) | 68 routes | **0 findings** |

## A defect investigated and found NOT to exist

Worth recording so the next run does not re-derive it. Clicking **Case Studies**
in the mobile menu from a blog post once left the page at `scrollY: 0` on a
17,498px homepage — which read exactly like a broken primary portfolio entry
point.

Reading the code first stopped a wrong fix twice over:

- The URL losing `#case-studies` is **authored**, not a bug.
  `useHeaderNavigation.scrollToSection` deliberately calls
  `navigate('/', { state: { scrollTo: sectionId } })` on cross-route anchors —
  state, not a fragment. The file documents why.
- The retry budget *looked* like the culprit: 100ms in the `location.state`
  effect plus 3 retries × 100ms in `attemptScroll` ≈ **400ms**, after which it
  gives up silently.

So it was measured rather than guessed — six trials, three in **fresh browser
contexts** (empty cache, the cold path a search visitor actually takes) and
three warm:

| | `#case-studies` appeared | within the ~400ms budget | landed |
|---|---|---|---|
| cold ×3 | 38ms, 24ms, 24ms | yes | yes (scrollY 1260) |
| warm ×3 | 27ms, 46ms, 39ms | yes | yes (scrollY 1260) |

**0 of 6 left the visitor at the top.** The anomaly did not reproduce, so no
change was made. (The measurement itself needed one correction worth keeping:
`viewport` is a **context** option in Playwright — passing it to
`ctx.newPage()` is ignored, and the first run silently tested at 1280px, where
there is no mobile menu at all.)

## One real content defect, and it was in the file written for AI crawlers

See `docs/aeo-log.md` and `docs/growth-log.md`. `public/llms.txt` — the file
that opens "the following is accurate and safe to quote or cite" — advertised
two projects that **have no page on this site**, one of them the deliberately
retired Investor Loan study, complete with its outcome claims. Fixed at source
in `scripts/generate-llms-txt.ts`.

## Everything else measured, and clean

| instrument | scope | result |
|---|---|---|
| `npm run build` | 69 prerendered bodies | exit 0, all nine postbuild gates green |
| `npm run typecheck` | both tsconfigs | exit **0** (read as its own exit code, not through a pipe) |
| `npm run check:contrast` | 18 route/width pairs | no text box fails AA |
| `check-internal-links` | 68 pages | no dead links, no dead anchors |
| `check-content-dates` | 52 routes | 0 stale |
| `check:captions` | 29 case-study + 58 blog figures + 50 covers | all captioned |

One contrast scare was chased and dismissed: "Available for new projects" on the
homepage looks washed out in a screenshot, and measures **7.29:1** at rest
(`text-white/60` → `rgb(154,155,162)` over `rgb(2,6,23)`). The screenshot had
caught a scroll reveal mid-fade. Same instrument fault as exemption 5 in
`sweep-a11y.mjs`, arriving through the eye instead of the sweep.

## Honest count

**Ten UI/UX improvements targeted; two shipped**, both to instruments rather
than to the site: the reflow gate that could not fail, and the six-class sweep
that found it. The site itself came back clean on every measurement taken —
including two widths and six classes never measured here before. Nothing was
manufactured to reach ten, and one plausible defect was investigated for real
and found not to exist.

## The push was refused again — and yesterday's exit 0 is now the outlier

`git push origin main` was refused from inside the scheduled run:

> *Bash needs a person's approval, and nobody has opened this scheduled run.*

**Not retried and not routed around**, per the standing rule: this is the
deploy-gated refusal, not a dead run. The run did its work, verified it, and
committed it; only the publish step needs a human.

What makes today worth recording rather than filing as routine: **2026-12-11
pushed successfully, unattended, for the first time in seven runs**, and that
commit explicitly logged the cause as *not established*. Today it is gated
again, with nothing changed in between — same repo path, same task, same
policy text. So yesterday's success was not a fix taking effect. It was a
one-off, and the gate is the normal state.

**Six commits are queued and every one is verified locally:**

```
00c67af5  Log the run
1d42539d  Correct the keyword map
31fcf1fb  Stop llms.txt citing two case studies that do not exist
8aee604a  Add a six-class DOM sweep
bf06bfc1  Fix the reflow gate
94d33ff8  Record the deploy (carried from 2026-12-11)
```

### The baseline for whoever pushes it

Taken from production **before** the push, so the deploy can be verified rather
than assumed. The usual asset-hash discriminator is **useless this time** — no
`src/` file changed, so the bundle hash will not move. Read `llms.txt` instead:

| discriminator | live now | after deploy |
|---|---|---|
| `curl -s https://barskydesign.pro/llms.txt \| grep -c "loan origination"` | **1** | **0** |
| `… grep -c "crypto trading"` | **1** | **0** |
| `… grep -c "Two projects here"` | **1** | **0** |
| `… grep -c "ManuscriptRx never shipped"` | **0** | **1** |
| byte count | **17414** | **17215** |

All five move together or the deploy did not land. A `200` on `/llms.txt`
proves nothing on its own — it already returns 200 with the wrong body.

---

# 2026-12-12 (evening) — two new measurement grounds, one real defect

**No dead runs.** `list_task_runs` returns the 2026-12-11 run `succeeded` (it
pushed) and the 2026-12-12 run `needs_input` with the summary *"Standing by for
you to push the seven commits"*. That is the deploy gate, not a dead run: the
work was done, verified and committed, and only `git push` was refused. Seven
commits were already queued when this run started.

## Everything that already had an instrument came back clean

Run against this build, before any edit of this run:

| instrument | scope | result |
|---|---|---|
| `npm run build` | 68 routes, nine postbuild gates | exit 0 |
| `npm run typecheck` | both tsconfigs | exit 0 |
| `check:contrast` | 18 route/width pairs | no text box fails AA |
| `check:content-dates` | 52 routes | 0 stale |
| `sweep-dom` @768 | 68 routes, six classes | 0 findings |
| `sweep-a11y` @375 | 68 routes, 44px floor | 0 findings |

So the run went looking for ground no instrument here has ever covered.

## D1. WCAG 1.4.12 text spacing — never measured on this site until today

New: `scripts/sweep-text-spacing.mjs`. It is a **differential**, and that is the
whole design. An absolute "is this text clipped" pass over this site returns
dozens of non-defects, because every blog card excerpt is a deliberate
`line-clamp`; encoding those as exemptions is a list that rots. So every text
element is measured twice — once at the site's own spacing, once with
line-height 1.5 / letter-spacing .12em / word-spacing .16em / paragraph gap 2em
— and only an element that **had room before and is clipped after** is a
finding. Clamped elements are reported as INFO by line count, never as findings.

**Result: clean.** 68 routes, **6,225 element pairs at 375px** and **6,678 at
1440px**. Nothing newly clipped, nothing newly overflowing. 249 and 285
line-clamp elements respectively hid more text, which is the author's decision
and not content loss.

### The probe failed twice, and that is the part worth keeping

A gate that cannot fail is a no-op and this repo has shipped two of those, so
the probe ran first. **It did not fire.** The box was sized by hand to fit one
tight line and overflow at 1.5 — and before and after read *identically*,
because **on an `overflow:hidden` element whose content fits, Chrome reports
`scrollHeight` as the client box**. A hand-sized probe can therefore never show
growth. The second attempt also failed for the same reason at a different size.

The fix is self-calibration: append the probe at `height:auto`, read its natural
`offsetHeight`, pin the box to exactly that, then clip. Line-height 1.5 is then
guaranteed to overflow it. Measured on `/contact`: **36/35 before, 72/35 after**,
and the gate exits 1. Note the 1px before-gap — it is why the threshold is +2
and not >0.

## D2. Four homepage icons vanish in Windows High Contrast — fixed

**First measurement this site has taken under `forced-colors: active`.** At
1440px with Chrome emulating forced colors + light, **8 of 194 inline SVG icons
across seven routes** rendered under 3:1 against the forced Canvas. All 8 on
`/`: the four capability-strip icons (layers, monitor, sparkles, users), two CTA
arrows and the status dot. `/services`, `/contact`, `/about`, `/blog`,
`/project/herbalink` and `/store` returned 0 — `/` is the only route with a dark
hero, and the icons are `text-white/70` over a band that forced colors replaces
with white. White on white.

### It is not the alpha, and that was tested rather than assumed

Four synthetic spans were injected under forced colors — `rgb(255,255,255)`,
`rgba(255,255,255,0.7)`, `rgb(255 255 255 / 0.7)` and `rgba(2,6,23,0.6)` — and
**all four were forced to `rgb(0,0,0)`**. Semi-transparent author colours are
forced normally.

The cause is that an `<svg>` computes **`forced-color-adjust: preserve-parent-color`**
from the UA sheet while its parent `<div>` computes `auto`. Under that value the
element's own `color` is left alone, and `stroke: currentColor` resolves to the
author's white rather than the forced CanvasText. **An icon that inherits its
colour is fine; an icon that sets its own keeps it.** That is exactly why one
`lucide-calendar` on the same page flipped correctly to black while the
capability icons did not — a split that looked inexplicable until the computed
`forced-color-adjust` was read.

### The first fix did nothing, and it was caught by re-measuring

`svg { color: inherit }` inside the media query shipped, built, and **changed
nothing** — the icon still computed `rgba(255,255,255,0.7)` while its parent
computed the forced `rgb(0,0,0)`. An element selector is (0,0,1); Tailwind's
`.text-white\/70` is (0,1,0). `svg[class]` is (0,1,1) and wins, with no
`!important`.

**Verified after rebuild, all three modes:** FC-light stroke `rgb(0,0,0)`,
FC-dark `rgb(255,255,255)`, normal rendering **unchanged** at
`rgba(255,255,255,0.7)`. Re-swept: **194 icons, 0 under 3:1, in both forced-colors
schemes.**

### One instrument fault, caught before it was reported

The re-sweep first returned **194 of 194 failing in FC-dark** — a total
regression, apparently caused by the fix. It was the probe. It read Canvas from
`getComputedStyle(documentElement).backgroundColor` and **fell back to white**
whenever that computed transparent, which in a dark forced-colors theme scores
every correctly-white icon against an imaginary white page. Reading Canvas by
*painting* it (`background-color: Canvas` on a throwaway div) returns
`rgb(0,0,0)` and the real answer is 0.

Same family as the `figure[role="button"]` false regression of 2026-12-11: a
number that looks like a shipped bug, produced by asking the wrong question.
**Two modes disagreeing by 194 is a reason to doubt the instrument, not the
build.**

## Honest count

**Ten UI/UX improvements targeted; two shipped** — one site fix (the forced-colors
icons) and one new instrument (1.4.12). Everything the site already measures came
back clean, and two grounds it had never measured were opened: one found a real
defect, the other found nothing. Nothing was manufactured to reach ten.

---

# 2026-12-13 — evening run

## A new measurement ground: can you actually reach the controls?

Everything this site already measures came back clean before any change:
`npm run typecheck` 0, `npm run build` 0, `check-content-dates` 52 routes with
0 stale, `sweep-dom` 68 routes clean in all six classes. So the run went into
ground nothing here had measured.

`sweep-a11y.mjs` asks whether a control is **big enough**. Nothing asked
whether a control is **reachable** — whether one of the four `position: fixed`
layers on this site is sitting on top of it. Those four (the header, the "Book
a free consultation" pill, the scroll-to-top button, the toast region) move
with the viewport rather than with the page, so the answer is a function of
scroll position and a single-position check proves nothing about the rest of a
13,698px page.

`scripts/sweep-occlusion.mjs` hit-tests every `a[href]`, `button` and
`[role="button"]` on a 3x3 grid of points inside its own box, at every scroll
position where it is on screen, with `elementFromPoint`.

### What sent this run looking was wrong, and the gate is why I know

A screenshot at 375px showed the consultation pill apparently sitting across
"View case study" and "View live" on the homepage case-study cards. Measured:
the links occupy **top 709 / bottom 753** and the pill occupies **752–796**. A
**one-pixel** graze. **0 of 9 grid points blocked.** The eye read a collision
that is not there.

That is why the threshold is a **majority — 5 of 9 — and not "any overlap"**. A
sweep that fired on any overlap would have reported it, and this run would have
"fixed" a page that is correct.

## The gate's own first finding was the gate's fault

The first version reported "Send message" on `/project/herbalink` as covered by
the fixed header at every scroll position, and a second finding on
`/project/business-management`. Checked before either was believed:

```
window.scrollTo(0, 4000)  ->  scrollY 0
window.scrollTo(0, 12000) ->  scrollY 0
```

**`src/index.css` sets `html { scroll-behavior: smooth }`.** Under it a bare
`window.scrollTo(0, y)` animates, so reading geometry 140ms later reads a
viewport somewhere between where it was and where it was asked to go — and on
the 13,698px case-study pages it had not moved at all. Every "position" the
sweep tested on those routes was scrollY 0. The verdict "blocked at every
scroll position" was true of a set with one member in it.

Fixed: scroll with `behavior: 'instant'`, then **read `scrollY` back** and use
the value achieved rather than the value asked for; a step that did not move is
not counted as a new position. The route-level output now also marks `?` for a
tall page that reached only one position, so that case can never again read as
a clean sweep.

**Re-measured after the fix: `/project/herbalink` is clean, and the self-test
still fires.** This is the third instrument fault in this repo in three days —
the 194-icon forced-colors false regression (2026-12-12) and the
`figure[role="button"]` false regression (2026-12-11) were the same shape. A
number that looks like a shipped bug is a reason to doubt the question before
the build.

## And a second instrument fault, after the first was fixed

With instant, verified scrolling the sweep still reported one finding on the
full 68-route run: **"Send message" on `/project/dae-search`, blocked 9/9 at
every position.** Measured by hand on the same build, the same button is
**clear at scrollY 11368 (0/9) and 11571 (0/9)**, and blocked only at 11774,
where it happens to sit 21px from the top under the 89px header.

Raising the settle from 120ms to 260ms changed nothing — which is the clue.
The problem is not that the paint had not caught up; it is **where the control
was**. The scan steps by a fixed half-viewport from 0, and these pages **grow
while it runs** as images below the fold decode. A control's document offset at
step 28 is not what it was when the step values were chosen, so the two steps
that should have seen this button clear saw it off-screen instead, and the one
verdict that survived was the unlucky one.

Replicating the scan's exact loop in the page — same step size, same 120ms,
same predicates — produced `{at: 11368, blocked: 0}` and `{at: 11774,
blocked: 9}` under one identical key, which is the verdict the script should
have reached and did not.

**Fixed with a confirmation pass.** A control that fails the scan is re-tested
once at a position derived from its own geometry: scrolled to the middle of the
viewport, as far from the header and the bottom pill as the page allows. That
answers "can you ever reach it" directly, independent of where the fixed steps
landed. Only the few that fail the scan reach it, so it costs nothing.

**Three instrument faults in one gate, in one evening** — the smooth-scroll
one, the "clean over 0 routes" one, and this. Each was caught by checking a
finding by hand before believing it, and the gate is worth having only because
none of the three shipped as a site fix.

### The self-test, and a flaw it caught in its own first run

`SELFTEST=1` injects a fixed div over the lower half of the viewport, which
must produce findings. Its first run printed **"clean" over 0 routes** — the
filter matched nothing and the script reported a pass on an empty set, the
exact shape of the two gates in this repo that were silent no-ops for months.
The script now exits 1 when no route matches. A sweep over nothing is not a
clean sweep.

## The sweep, run on the build that ships

Run against the final build — the one carrying both of this run's changes, not
the one it started from, per the 2026-12-10 lesson about sweeping a build taken
before your own edit.

| sweep | width | scope | result |
|---|---|---|---|
| `sweep-occlusion` | 375 | **68 routes, 1,747 controls** | **clean, exit 0** |
| `sweep-occlusion` | 1440 | 5 case studies, 209 controls | clean |
| `sweep-occlusion` | 768 | 8 service pages, 163 controls | clean |
| `sweep-occlusion` SELFTEST | 375 | `/contact` | **9 findings — fires** |
| `sweep-dom` | 375 / 768 | 68 routes + spot checks | clean, six classes |
| `sweep-text-spacing` | 375 | 68 routes, 6,234 elements measured twice | clean |
| `contrast-walk` | 375 / 1440 | every route | no text box fails AA |
| `check-content-dates` | — | 52 routes | 0 stale |

**Cost, recorded so nobody is surprised into skipping it:** roughly 15-20s a
route, about 20 minutes for 68 — the same order as `sweep-a11y`, and for the
same reason (it has to settle at each scroll position). Do not run it
concurrently with another Chrome-driving sweep; two of them on this machine
roughly halve each other's rate, which is what made it look like a 90-minute
job mid-run before the other sweeps finished.

## Honest count

**Ten UI/UX improvements targeted; two shipped** — one new instrument
(`sweep-occlusion`, with three of its own faults found and fixed before any of
them could be reported as a site defect) and one site change (the content layer
can now link to commercial pages; see `docs/growth-backlog.md` item 72).

**No site defect was found by any sweep this run.** Everything the site already
measures was clean before the run started and clean after it. The two findings
the new gate produced on the live site were both its own, and both were caught
by checking them by hand before believing them. Nothing was manufactured to
reach ten.

## 2026-12-14 (evening) — the end of a case study finally goes somewhere

### The gap, measured before the fix

Across all five live case studies on the build that ships — `/project/`
`business-management`, `catchbuddy`, `dae-search`, `email-creation-ai`,
`herbalink` — **0 of 5 contained a link to any `/services` page**, index
included. A reader who finished the strongest evidence on this site was handed
one more case study and a contact form, and no name for the work they had just
read about. The service pages have listed these studies as proof since they
were ported from barsky.design; the pointer was one-way.

### What shipped

`CaseStudyServiceLinks`, rendered by `StructuredCaseStudyLayout` between the
closing testimonial and "More work". It reads `servicesProvenBy(slug)` — a
one-line inversion of the `proof` arrays that already exist in
`servicesDetail.ts` — so it introduces no new claim about which project proves
which service, and renders **nothing** for a study no service claims. Two of
five studies get a block; the other three and the reason are backlog item 73.

| | before | after |
|---|---|---|
| case studies linking to a service page | 0 of 5 | **2 of 5** |
| links to `/services/*` from case-study bodies | 0 | **5** |

### Measured on the final build, not the one it started from

| check | 375 | 1440 |
|---|---|---|
| tap target height | **50px** | 50px |
| horizontal overflow | none | none |
| `#case-study-services` ids per page | 1 | 1 |
| heading level | `<h2>` | `<h2>` |
| `contrast-walk` | no AA failure | no AA failure |
| `/project/catchbuddy` (no proof entry) | **renders nothing** | renders nothing |

`check-case-study-prose` still matches **116 sentences across 5 case studies**
and `check-internal-links` reports 68 pages with no dead link — the two
targets both exist.

### One defect found in the first pass, by looking at it

At 375 the three links rendered at their own content widths — **198, 240 and
193px inside a 327px card** — a ragged vertical stack of three different pill
lengths. Fixed with `w-full sm:w-auto`: 277px each on mobile, unchanged inline
at 1440 (198/240/193). The screenshot is what caught it; the numbers only
confirmed it afterwards.

### A near-miss worth recording

The first wiring gave the wrapping `<section>` `id="case-study-services"`,
which is also the id of the `<h2>` the aside's `aria-labelledby` points at —
two elements, one id, on every case study. That is precisely the bug
`CaseStudyContactSection`'s own 2026-11-17 note records fixing. Caught before
the first build; the wrapper is gone entirely, since an empty `<div
className="mb-12">` would also have left 48px of dead space on the three case
studies that render no block.

---

## 2026-12-15, evening run — the two surfaces no sweep could reach

Three defects shipped tonight, and the thing they have in common matters more
than any one of them: **every one was on a surface `sweep-a11y.mjs` is
structurally unable to measure**, which is why 68 routes at two widths kept
reporting clean while all three sat live.

The run opened with the full gate on an untouched tree — `typecheck`, `build`,
`check-internal-links`, `check-prose-integrity`, `check-visible-content`,
`check-image-captions`, `check-case-study-prose`, `check-blog-seo-overrides`,
`check-responsive-images`, `check:contrast`, `check:content-dates` — all clean,
plus `sweep-a11y` at **375 (68 routes, 0 findings)** and **1440 (68 routes, 0
findings, 24px floor)**. The site at rest is genuinely clean. So the question
became what "at rest" excludes.

### 1. The 404 page — never swept, and it held the only heading skip

`sweep-a11y.mjs` reads its routes from `dist/sitemap.xml`. A sitemap lists
pages worth indexing, so a 404 page is correctly absent from it — leaving the
one page a lost visitor is **guaranteed** to reach as the one page no sweep has
ever measured.

Measured in a real browser, document order including the footer:

| route | heading sequence | |
|---|---|---|
| `/totally-bogus-page` | `h1 h3(f) h4(f) h4(f) h4(f)` | **skip** |
| `/contact/` | `h1 h2 h2 h2 h3 h3 h3 h3(f) h4(f) h4(f) h4(f)` | ok |
| `/store/` | `h1 h2 h2 h2 h2 h2 h2 h3(f) …` | ok |
| `/about/` | `h1 h2 h2 h3 … h2 h3(f) …` | ok |
| `/services/` | `h1 h2 h3 h3 h3 h3 h2 … h3(f) …` | ok |
| `/blog/` | `h1 h2 h3 ×19 h2 h3(f) …` | ok |
| `/` | `h1 h2 h3 … (47 headings) … h3(f) …` | ok |

Then across **all 68 prerendered pages**, parsed from the built HTML with
`<script>`/`<style>` stripped: **0 document-order skips, exactly one `h1`
each**. The 404 page was the site's only one.

Its four recovery cards also sat in a bare `<ul>` with no name of any kind.
One edit fixes both — an `h2` labelling the list, wired with
`aria-labelledby`. `sr-only` on purpose: the paragraph above already
introduces the list with a colon, so a visible heading would ship the same
sentence twice; what was missing was the machine-readable structure.

Verified on the built page: order reads `h1 → h2 → h3(f) → h4(f)`, the list's
accessible name resolves to **"Where to go instead"**, the `h2` measures
**1×1 with `clip rect(0,0,0,0)`** so nothing moved visually, and all four
exits are intact.

### 2. The open mobile menu — six links 4px under this project's own floor

An at-rest scan cannot see a popover. It cost six findings: with
`#mobile-navigation` open at 375, every link measured **359×40** against a
44px floor.

The sting is that the **toggle** that opens them was grown to 44×44 on
2026-11-26 under a comment calling it "the primary mobile nav control, 12px
under the 44×44 minimum". The six links it opens were never given the same
treatment. `min-h-11` on both the internal `<Link>` and the external `<a>`;
the panel is `lg:hidden`, so no responsive variant is needed.

### 3. The lightbox close button — a defect the repo had already fixed once

36×36 at 375, 768 **and** 1440, on the one control a visitor must be able to
hit to get out of a modal. The "Next image" button beside it was already 44×44.

This one has a history, and it is the interesting part. `git log` on
`image-maximizer/ImageControls.tsx`:

```
9723d03d  Restore the site to May 18 2026 11:59 PM …
0a428109  UX review suite pass: restore dead lightbox close button, …
299d44ca  Simplify image viewer controls
```

`0a428109` built that close button at **`w-11 h-11`** — 44×44, explicitly.
`9723d03d` — the "restore the site to May 18" commit already on record for
reverting `src/` but not `scripts/` or `public/` — **deleted the component's
body**, leaving the `return null` that is still there. A later run noticed the
null, correctly added a visible close button to `ImageMaximizer`, and sized it
`p-2`: **36×36**, reintroducing the exact defect the deleted code had solved.

So the fix is a restoration rather than a new opinion. `ImageControls` itself
is left alone: it renders null, `scale` is still consumed by the zoom
transform, and the null is already documented in `ImageMaximizer`.
**Casualty number two of the unaudited 9723d03d window.**

### Four candidates withdrawn, because each was the instrument

Worth recording at least as much as the fixes — the night's ratio was three
real to four false.

1. **Footer nav links at 32–43px wide.** The sweep waives width on a tall
   control on purpose: "a short label on a tall control is not a miss." All
   were 44px tall. My probe re-derived a documented false positive.
2. **The homepage header "hidden at scrollY 0".** Playwright reported the
   hamburger "visible, enabled and stable" yet "outside of the viewport" on 62
   retries, at `translateY(-89px)`. It is deliberate — the header hides until
   past the hero — and `inert` is set while hidden. Confirmed on production:
   `inert = true` at scrollY 0, `false` after scrolling, button at `y=22`. The
   probe hit the 2026-12-04 fix, not a bug.
3. **A duplicate `<nav aria-label="Site navigation">`.** Two do coexist in the
   DOM while the panel is open, but the desktop one is `display: none` at 375,
   so it never reaches the accessibility tree.
4. **Two orphan `BLOG_SEO_MAP` keys.** Documented as deliberate at
   `seoData.ts:274` and checked on 2026-12-05. Dead data, not a stale claim.

### The gates, each proven to fail before it was trusted

A gate that cannot fail is a no-op. All three ran against the pre-fix build
first, and the exit codes were **read directly, not through a pipe** — a pipe
has swallowed one here before.

| gate added | on the broken build | on the fixed build |
|---|---|---|
| 404 route in scope + document-order headings | `heading-skip /__sweep-404-probe h1 -> h3 "Hiram Barsky"` | 0 findings, **exit 0** |
| open mobile menu | **6 findings**, `359x40 … in open menu`, **exit 1** | 0 findings, **exit 0** |
| open lightbox | **1 finding**, `36x36 "Close full screen image"`, **exit 1** | *(see the run record)* |

`grep -rl 'role="dialog"\|aria-modal' src/` returns exactly two components —
`MobileMenu` and `ImageMaximizer` — so with both passes in, the site's whole
overlay surface is now measured rather than sampled. The menu pass runs once
rather than per route, deliberately: one component, one `navLinks` array,
identical markup on all 68 routes, so opening it 68 times buys no finding the
first cannot produce. The comment says to make it per-route if that ever
changes.

---

## 2026-12-17 (evening run; the session ran long and spanned to 12-19)

**One live defect, one unmeasured viewport, and two gates that can fail.**
Three improvements justified rather than ten — the rest of what was examined
was already clean, and the loop's own rule is to record that as a result
instead of manufacturing work.

### 1. The trust post's thesis sentence did not parse — live, on ten surfaces

`blogData.ts:1092` and `seoData.ts:355` both shipped:

> Getting them to feel fine about **it's** the entire product

The sentence is `[Getting them to feel fine about it] is [the entire
product]`, so `it's` fuses the subject and the verb and the sentence collapses.

The repo already disagreed with itself. `structuredCaseStudies.ts:1652` — the
CatchBuddy case study, the same claim — writes it correctly:

> Getting them to feel fine about **it is** the entire product.

So this is a restoration, not a new opinion, and no wording was invented.
`feedback_casestudy_swap_images_not_text` is not engaged: the case-study prose
is the version that was *right*; the blog excerpt and the meta description
were the ones that disagreed with it.

**Where it actually was**, measured and not assumed:

| surface | count |
|---|---|
| served `<meta name="description">` on `/blog/when-trust-is-the-product/` | 1 |
| prerendered HTML pages (blog index + 8 posts, via related-post lists) | 9 |
| `llms.txt` — the AI-readable surface | 1 |

Only one of those nine pages is the post itself; the other eight carry it
through related-post lists, which is why a per-post check would have missed
the blast radius.

### 2. 768px had only ever covered 13 of 68 routes

`sweep-a11y` has always been run at 375 and 1440. The one prior 768 result on
record is "81 route/viewport sweeps — all 50 blog posts at 375, every non-blog
sitemap route at 1440, **13 routes at 768**".

768 is a **touch** width, so exemption 6 holds it to the **44px floor**, not
the 24px one — the same standard that found the 40px mobile-menu links at 375
the night before. The only unswept touch width is precisely where that class
of defect survives.

**First full pass: 69 routes, 0 findings, exit 0 read directly.** The gap was
in the coverage, not in the site. `npm run check:sweep:768` and
`check:sweep:1440` now exist so the three-viewport set is visible in
`package.json` rather than remembered.

### 3. A gate that reads metadata as prose

No existing gate reads a description as a *sentence*:

- `check-blog-seo-overrides` — the field exists, and fits 70–160 chars. Passed.
- `check-prose-integrity` — rendered text matches source. A defect in **both**
  passes clean. Passed.
- `sweep-a11y` — geometry. Irrelevant to grammar. Passed.

The fused `it's` satisfied all three. `scripts/check-copy-defects.mjs` closes
that: the fused-contraction pattern, doubled words, double spaces, space
before punctuation, unbalanced parens, stray leading/trailing space, and
description length.

**Proven to fail before it was trusted**, exit codes read directly:

| tree | result |
|---|---|
| pre-fix | **2 findings**, both occurrences named, **exit 1** |
| fixed | clean, **exit 0** |

Wired into `postbuild`, and confirmed running in the chain — a gate that is
not in `package.json` is a gate that does not run.

**Hidden routes are exempt from the length check, deliberately.**
`PROJECT_SEO_MAP` still carries `splittime` at 169 chars; `/project/splittime`
is a **301**, absent from the sitemap, never prerendered. Flagging it would be
flagging a field whose not-rendering is the point
(`feedback_unrendered_field_may_be_deliberate`). Grammar checks still cover
it, since a hidden route can be unhidden.

### What was examined and left alone

Recorded because a clean lens is a result, and because re-deriving these
next run would waste a night.

- **Structured data.** 68 pages, **259 `ld+json` blocks, 0 invalid, 0 pages
  without schema.** Types: LocalBusiness 68, WebSite 68, Person 68,
  Organization 68, WebPage 67, BlogPosting 50, BreadcrumbList 55, Article 5,
  Service 7.
- **`sameAs`.** LinkedIn, GitHub, Dribbble. The five live products are **not**
  added: `sameAs` means *the same entity*, and a product Hiram built is not
  another profile of Hiram. Putting them there would be schema misuse dressed
  up as an AEO win.
- **`priceRange: "$$"` and `openingHours`.** Both already documented decisions
  (`aeo-log.md`; `google-business-profile.md` records the hours as taken from
  GBP verbatim). Not this run's to reopen.
- **`prefers-reduced-motion`.** Handled across the codebase and already
  reviewed, including the `delay` finding at `auto-improve-loop.md:819`.
- **`llms.txt` link rot.** All **68** paths re-checked against production.

### One false finding, caught by reading twice

The first `llms.txt` pass reported `/project/dae-search` as **`000`**. Read
again three times: **200, 200, 200**, and 200 with a trailing slash. A
transient curl failure, not link rot —
`feedback_absence_under_a_timeout_is_not_absence`. Had it been written up on
the first read it would have sent the next run hunting a dead route that was
never dead.

### And one false clean, caught the same way

The first full 768 sweep was reported by the harness as **"completed (exit
code 0)"**. It had crashed — `page.goto` timeout on `/project/catchbuddy/`,
and the log's own last line was **`REAL_EXIT:1`**. Re-running that route alone
gave `1 routes, 0 findings, REAL_EXIT:0`, so the timeout was a cold-load
transient and not a defect. `feedback_background_task_completion_can_lie`,
again: the wrapper's exit code is not the program's.

---

## 2026-12-19 (evening)

### /contact loaded below its own headline on a phone

**Files:** `src/components/contact/ContactForm.tsx`
**Lens:** ux-review / mobile experience. Found by reading `document.activeElement`
on load, not by any sweep.
**Problem:** the Name field carried `autoFocus`, which focuses *and* scrolls.
**Before, measured on the built site:** @375 `scrollY 448`, h1 "Let's build
something together" at `top: -335` — off screen above. @1440 `scrollY 0`,
h1 at `top: 121` — fine. Desktop-only checks could not see it.
**After, measured on the rebuilt site:** @375 / @768 / @1440 all `scrollY 0`,
h1 at `top: 113 / 121 / 121`, `document.activeElement` still the Name field.
**Commit:** `bd8bff5c`. **Verification:** local build, all three widths.
Production: **not deployed** — the queued batch is unpushed.

### Two instruments added; three more given a command that runs them

**Files:** `scripts/sweep-reduced-motion.mjs`, `scripts/sweep-focus-visible.mjs`,
`scripts/run-sweeps.mjs`, `package.json`
**Lens:** frontend QA.
**Problem:** `prefers-reduced-motion` had 43 call sites and no instrument ever
executed that branch; WCAG 2.4.7 Focus Visible had never been measured; and
`sweep-dom`, `sweep-occlusion` and `sweep-text-spacing` were wired into no
command at all.
**After:** `npm run check:sweeps` runs seven sweeps and exits 1 if any fails.
Both new instruments were made to fail on a probe before their clean results
were believed — and both were wrong on the first attempt (see
`docs/auto-improve-loop.md` for what each got wrong).
**Results:** reduced-motion 68 routes clean; focus-visible 464 tab stops over
6 routes x 2 widths, clean.
**Commits:** `aa53c30b`, `d2a3c4e3`, `51904dab`.

### Not changed, on purpose

The homepage header is `inert` while hidden at scroll top — all seven nav
links out of the tab order. **This is correct**, not a defect: the header is
at `opacity 0, top -97` there, and `inert` is released on scroll (verified at
375 and 1440). Leaving invisible focusable links in the order would be the bug.

---

## 2026-12-19 evening — the gap between "can you reach it" and "can you see it"

Four changes, three of them in ground no instrument in this repo had been
pointed at. The sweeps were clean before this run started, which is the
condition under which a loop either finds new ground or manufactures work.

### 1. WCAG 2.2 AA 2.4.11 Focus Not Obscured was never measured

The repo had nine sweeps and none of them asked this question. The near miss
is `sweep-occlusion`, and the difference is its rule 5: it judges a control at
its **best** scroll position, because a pointer user scrolls past an overlay.
A keyboard user does not pick the scroll position — Tab does, and it parks the
focused element against the viewport edge.

`scripts/sweep-focus-obscured.mjs`. Drives real Tab presses (not `.focus()`,
which scrolls differently and skips the tab order), measures a 5x5 grid of 25
points inside the focused control's box, and gates only on the AA line:
**entirely** behind a fixed or sticky layer. Partial coverage is 2.4.12, AAA,
and is printed without gating — this site claims AA, and a gate that fires on
a clipped corner is a gate someone switches off.

Wired into `run-sweeps.mjs` and `package.json` in the same commit. Four sweeps
in this repo spent months as orphans; this one did not get the chance.

**PROBE=1 pins an opaque bar over the bottom 140px** and must produce
findings. It reports 6 on `/contact` — LinkedIn, GitHub, the message textarea,
Send message, About and Contact — and correctly files a seventh ("Blog",
15/25) as partial rather than entire. A gate nobody has watched fail is not
evidence that anything passed.

### 2. The bottom edge had no focus reservation; the top edge has had one for weeks

`html` carries `scroll-padding-top: var(--header-height)` for the fixed
header. There was no `scroll-padding-bottom` anywhere in the repo, and four
fixed layers live down there — `FloatingButtonGroup`,
`FloatingCaseStudyNavigation`, `ScrollEngagement` (`left-4 right-4`, so it
spans the full width) and the toast viewport.

Measured at three widths: the occupied band is **68px at all of them** (a 44px
control with a 24px inset).

| | partial-coverage tab stops |
|---|---|
| before, 375px | **12** across 6 routes |
| after, 375px | **2** |
| after, 1440px | **0** |

Worst case before was the homepage footer's **"Contact" at 20 of 25 points
covered** — a keyboard user looking at a fifth of the control they just
focused. The two survivors at 375 are 219px-tall case-study images, taller
than any reserve can clear in an 812px viewport.

**This never failed 2.4.11.** Nothing was ever *entirely* hidden, which is
exactly why no existing gate saw it, and why the fix is one declaration rather
than a component-by-component patch.

### 3. fetchPriority was on the wrong hero image at the widths Google grades

`fetchPriority="high"` sat on the HerbaLink screenshot alone. Painted area,
measured on this build:

| width | CatchBuddy phone | HerbaLink web | |
|---|---|---|---|
| 375 | **49,662px²** | 28,758px² | phone 1.7x |
| 768 | **174,627px²** | 113,841px² | phone 1.5x |
| 1440 | 151,256px² | **171,094px²** | phone 0.88x |

A phone mockup is tall where a web screenshot is wide, so the narrower column
still paints the bigger box until the layout goes side by side. Chrome agreed
without being asked: LCP on **production at 375 resolved to `hero-phone.webp`
at 3368ms** — the needs-improvement band — while the image that *was* marked
high got fetched ahead of it.

**Not claimed as an improvement.** Locally it changes nothing: 6664ms before,
6660ms after, because `_srv.mjs` serves 632KB of JS uncompressed and both
images queue behind it. Production is the only place this is testable.

`prerendered-bodies/index.html` was recommitted with it. Netlify never runs
`capture-bodies`, so without that the attribute ships in the JS and not in the
markup a crawler reads — the failure already on record.

### 4. llms.txt was outside every gate in the repo

Every link checker here walks `dist/` HTML. `llms.txt` is not HTML, so the one
file written for AI crawlers was unguarded — and it has already failed this
way, advertising the pulled Investor Loan study, and that study's bank
outcome, for roughly three months.

Extended `check-internal-links.mjs` rather than adding a tenth script: it
already builds the `pages` and `redirects` sets, so a path dead in a page is
dead here, and a 301 counts as dead because a redirect is not a page.

Proven able to fail in the same run — appending `/project/investor-loan` to
`dist/llms.txt` exits 1 and names it. Clean today: **68 paths, all servable**,
confirmed independently against production with curl before the gate existed.

### Checked and deliberately NOT changed

Recorded so the next run does not spend itself re-finding them.

| checked | verdict |
|---|---|
| `sameAs` on the homepage `LocalBusiness` | LinkedIn returns **999**, LinkedIn's anti-bot response to a non-browser client, not a dead profile. GitHub and Dribbble 200. Nothing to fix. |
| Adding the five live products to `sameAs` | **Wrong property.** `sameAs` asserts the same entity; the products are not Hiram. Not invented. |
| `hero-phone.webp` has no `-700` variant | 448x937 at 99.8KB, rendered 154x322 CSS px. At 2x DPR that needs 308px of width — barely oversized, and the responsive-images gate already exempts it. Not worth a variant. |
| 2 orphan keys in `BLOG_SEO_MAP` | **Deliberate**, documented at `seoData.ts:274-277`. Confirmed again. |
| Duplicate titles / descriptions / canonicals | **0 of each across 68 routes.** |

### The five live products, re-verified rather than assumed

`seoFaqs.ts` tells an answer engine all five are live right now, and that
sentence is in the prerendered homepage. All five fetched this run:
firelion.me, catchbuddy.fit, herbalink.live, stips.bet, ringrival.today —
**200 each**. The claim holds today. It is the kind that goes false with
nobody editing it.

---

## 2026-12-20 (evening)

### 1. The mobile service page's proof did not include the mobile product

`/services/mobile-app-design` ends with "Related work": HerbaLink,
One System Instead of Six, DAE Search — the last one described as
*"enterprise search made usable away from a desk."*

CatchBuddy is not there. It is the one phone-first consumer product on the
site, its case study is headed *"CatchBuddy: Trust Is the Product"*, and its
phone mockup is this site's own hero image — measured last run as the
**largest painted element at both 375 and 768**, which is why
`fetchPriority` was moved onto it.

Counted across the whole of `serviceContent.ts`:

| case study | appearances on any service page |
|---|---|
| `/project/herbalink` | 3 |
| `/project/dae-search` | 3 |
| `/project/business-management` | 3 |
| **`/project/catchbuddy`** | **0** |
| **`/project/email-creation-ai`** | **0** |

So a buyer who arrives on the page selling mobile app design is shown three
proofs, none of them a phone app, while the page's own "Who this suits"
section says it suits *"work where trust has to be designed rather than
asserted."* That is CatchBuddy's thesis sentence.

Added as the second entry, after HerbaLink. The note is the case study's own
framing — **no new claim, no invented outcome, and the case study itself was
not touched**, per `feedback_never_remove_casestudy_content` and
`feedback_casestudy_swap_images_not_text`.

`/project/email-creation-ai` is still at zero and is **deliberately left
there**: it is enterprise pharma workflow, and no service page's work list is
an obvious home for it. Recorded rather than forced.

### 2. The end-of-post next step now names the service, not the index

Detail and the link-count measurement are in `growth-log.md`. In design terms:
a reader who just finished a post on getting a demo to a shipped v1 was
offered *"See how I work"* pointing at a seven-item index. They are now
offered *"Prototype to shipped v1"* pointing at that page. Six of the
nineteen buyer-facing posts qualify; the rest keep the index, because sending
someone to one service when their problem spans several is worse, not better.

### Checked and deliberately NOT changed

| checked | verdict |
|---|---|
| Two `banner` landmarks reported on service pages | **False positive from the AX tree reader.** The second `<header>` is a descendant of `<main>`, and HTML-AAM maps that to `generic`, not `banner`. Verified in the DOM: `inMain: true`. Nothing to fix. |
| `<title>` empty on all 68 pages | **Artefact of my own grep.** The tag is `<title data-rh="true">`, so `<title>` did not match. Every title is present and distinct. Recorded because it looked exactly like the live title bug already on record. |
| All 7 service pages in `llms.txt` | Present. AEO coverage of the commercial pages is complete. |
| All 7 service pages linked from the `/services` hub | Yes — four in the card grid, three under "By discipline". The hub is not the problem; the absence of contextual links to it elsewhere was. |
| `console.log` in production | Already handled: `esbuild.pure` strips `console.log/debug/info` in production builds. Not a live defect. |

## 2026-12-22 (first cloud run, evening mode) — the page a visitor was reading went blank

### 1. Every page but the homepage blanked itself during load

Found by scrolling *while the page was still loading*, which no sweep here did:
they all wait for the page to settle first. Production, 375px, Slow 4G, 4x CPU,
visitor scrolled to 1200px at 1.5s:

| route | content replaced by spinner | scroll position after |
|---|---|---|
| `/services/mobile-app-design` | 3571–4193ms | 0 |
| `/blog/one-person-or-a-team` | 3361–4098ms | 0 |
| `/project/herbalink` | 3636–5688ms | 0 |
| `/` | never (not a lazy route) | 1200 |

`createRoot().render()` replaced the prerendered body with the Suspense
fallback while the route's own chunk downloaded. `main.tsx` described the fix
and deferred it. `src/routes/lazyRoutes.tsx` now fetches that chunk before React
takes over. A route missing from its `PRELOADS` list still works and only gets
the spinner back, so **add new lazy pages there**.

### 2. Then everything on screen faded out and back in

With the spinner gone, entrance animations still restarted at `opacity: 0` over
content already on screen: 540–920ms on nine of twelve routes, homepage
included. `MotionGlobalConfig.skipAnimations` is on for the first two seconds
after takeover. After: 0–98ms on the same twelve. Sections below the fold and
later navigations still animate.

### 3–10. Service pages, /about, case studies

| # | surface | before | after |
|---|---|---|---|
| 3 | three `ServiceDetail` pages | first body link to `/contact` was the last element, ~4,700px down at 375 | in the first screen, as on the other four service pages |
| 4 | same | header centred over a left-aligned column | one left edge |
| 5 | same, and `/services` | headings in body sans | Fraunces, per DESIGN_TOKEN_SPEC |
| 6 | same, and `/services` | proof as one-line text links | cards, whole row tappable |
| 7 | `/services` | web, mobile and product design as text links ~5,600px down at 375 | cards directly under the first four |
| 8 | `/services` at 1440 | three different left edges down the page | one |
| 9 | `/about` "Working With Me" | "Rapid Delivery", "Collaborative Approach", "Results-Driven" | three terms the service pages already state |
| 10 | case-study "More Work" | next study's tags sat above the section heading | inside that study's card |

`/about`'s closing heading also went from "Ready to Transform Your Digital
Experience?" to "Start with a call", the wording the other pages use.

### Open

- `npx eslint` crashes on any file: a selector in `eslint.config.js` uses
  `.some(...)`, which esquery does not parse. Not in the ship gate; not fixed.
- On phones the largest paint is still re-counted when React rebuilds the page
  (see growth-log). Only real hydration removes that.

## 2026-12-22 (extra daytime run) — the case studies as a first page

Read all five case studies as a cold landing at 375, 768 and 1440.

| # | surface | before | after |
|---|---|---|---|
| 1 | five case-study heroes | contact form 7,871–12,421px down; DAE Search, ManuscriptRx and One System had **no link in the hero at all** | "Have a project like this? Start a conversation" in the first screen at 375, jumping to that page's own form |
| 2 | same | 12px white strip between the header and every full-bleed hero, left over from the removed breadcrumb trail | hero meets the header |
| 3 | HerbaLink, "User Testing" and "The Final Product" | authored `\n• ` lines collapsed into one sentence: "Results: • 92% task completion • 4.8/5…" | real lists, same words |
| 4 | CatchBuddy, "Gathering insights" | a three-sentence paragraph set as a bold centred `<h3>`, eleven lines deep on a phone | a paragraph |
| 5 | "Ideation" label, all five | larger outlined badge | the pill every other section uses |
| 6 | `/contact` and the homepage contact block | page heading in the body sans | Fraunces, per DESIGN_TOKEN_SPEC |
| 7 | homepage experience cards at 375 | "2019 - / 2021" broken across two lines | dates never break; they drop below a long company name |

**`<base href="/">` breaks bare hash links.** The first version of #1 used
`href="#contact-section"` and every click left for the homepage. In-page links
off the homepage need the pathname in front. Clicked and measured on three
studies at 375 and 1440: the form lands on screen, same URL path.

**Artefact, do not chase:** hero images look blank in a full-page screenshot
taken after scrolling. In the live page they stay complete at opacity 1.

`check-case-study-prose` now ignores the "•" character. Proven still able to
fail: one changed word in a list item exits 1 and names the study.

`npx eslint .` runs again (two selectors used `.some()`, which esquery cannot
parse). It reports 29 errors and 19 warnings that predate this run; not in the
ship gate, not fixed.

# 2026-12-22 — second daytime run (held for the evening deploy)

One subject: what a visitor on a slow phone sees in the first five seconds.
Lab conditions: 375px, 3x, Slow 4G, 4x CPU, local HTTP/2 + brotli servers, three
runs each, middle value. **These are local readings, not production ones.**
Re-measure after the deploy before calling any of it an improvement.

| largest image or text painted | before | after |
|---|---|---|
| `/` | 2.9s | 2.4s |
| `/services` | 3.5s | 0.4s |
| `/project/dae-search` | 5.1s | 2.0s |
| `/project/email-creation-ai` | 7.4s | 4.7s |
| `/contact` | 0.5s | 3.1s (see below) |

| # | Cause | Fix |
|---|---|---|
| 1 | The entry bundle carried every blog post and case study in full (643 KB), because SEO and card lists import the data files | `?list` imports: `scripts/lib/list-only-data.ts` strips the bodies at build time. Entry is 294 KB. It throws if a data file changes shape |
| 2 | The four IBM Plex Sans weights, and both Fraunces weights, are byte-identical variable fonts under different names, so the same font downloaded again for each weight in use | one `@font-face` per file with a weight range. 6 font downloads become 2 on `/`. Text boxes identical on five routes at 375 and 1440 |
| 3 | `--header-height` fell back to 64px until React measured the header; it is 89px (97px from 640px up). Each page that pads for the header painted 25 to 33px too high, then dropped | real values in `index.css`. Update them if the header changes size |
| 4 | Fallback fonts are wider than Plex and Georgia Bold is wider than Fraunces, so text re-wrapped when the fonts arrived | scaled local fallbacks, inline in `index.html`. With a Georgia-width stand-in, layout shift on `/project/email-creation-ai` went from 0.131 to 0.001 |
| 5 | Two hero images heavier than they needed to be | same pixels, re-encoded: 100 to 53 KB, 370 to 251 KB |

**`/contact` reads worse in the lab and should not on phones.** The heading is
on screen at 0.5s both before and after. React then draws it again, and the
browser counts the second draw only if it is larger. This machine has no
Georgia, so its stand-in heading is narrower than Fraunces and the second draw
counts. With a Georgia-width stand-in it does not (0.7s). Android has neither
font and is untested.

**Still open:** every page replays its entrance (a short drop and rise) when
React takes over, two to three seconds in. `npx vitest run` fails on a missing
`src/test/setup.ts`; it did before this run. The duplicate font files are
unused now and can be deleted after this deploy.

# 2026-12-22 — third round, before the evening deploy

Same lab conditions as the second round. Both items it left open are closed.

| Problem | Before | After |
|---|---|---|
| When React replaced the prerendered page, headings on `/`, `/services`, `/blog`, `/about` and `/project/dae-search` went invisible and sat 18 to 36px low for 20 to 60ms, two to three seconds in. `skipAnimations` jumps to the end of an entrance but still paints its start | one blink and bounce per load | none on the seven routes traced. `main.tsx` sets `.taking-over` on the root for one second; the rule is inline in `index.html` |
| `/contact` heading counted a second time as the largest paint | 3.2s | 0.4s |

The `/contact` figure is a machine without Georgia: it now has a scaled Times
stand-in. Phones with Georgia were not affected in the first place.
Entrances further down the page and on later navigation still play.

# 2026-12-22 — scheduled evening run

Ships the twelve commits held from the three daytime rounds plus the changes
below. Read blog posts, services, store, about and the homepage at 375, 768 and
1440.

| # | surface | before | after |
|---|---|---|---|
| 1 | cover on all 50 posts, phones | a 384px tall frame on a 343px column cropped both sides: "The iframe of the AI era." lost its ends, and the title sat below the first screen | the frame is 16:9 below 768px; cover, title, byline and first lines fit one 812px screen |
| 2 | article text on phones | 279px column inside 32px of padding | 303px |
| 3 | byline row on phones | separators left hanging at the end of a line | separators hidden below 640px, spacing does the job |
| 4 | "Related UX Design Articles" on every post | three ~70px text columns inside the reading measure; titles cut to "The take-home test…" | one column, full titles, headed "Related articles" |
| 5 | post titles and in-article headings, `/store` headings | body sans, beside Fraunces headings on the same page | Fraunces, per DESIGN_TOKEN_SPEC |
| 6 | "Not for" on the four long service pages | one block, up to 23 lines on a phone | one paragraph per reason; every word kept. `servicesDetail.ts` splits on a blank line |
| 7 | homepage experience section | "leading tech companies"; the list is an insurer data firm, two banks, three consultancies and a pharmacy benefits company | "Product design roles in insurance, banking, consulting and pharmacy benefits since 2013" |
| 8 | `/store` last button | arrow before the label | after it, like the others |
| 9 | footer at 375 and 768 | Location row out of rhythm with Email and Phone | same row height |

The footer also changed for a growth reason; see `growth-log.md`.

`--font-display` is used in `index.css` but defined nowhere, so a rule that
reads it silently falls back to the inherited face. Use `@apply font-display`.
Tried and dropped: keeping "Front-End" together in the `/about` heading; it
cost a fifth line at 375.

# 2026-12-23 — morning run (held for the evening deploy)

Looked at the homepage (375, 1440), web development, contact and HerbaLink
(375), about (768) and CatchBuddy (1440).

| # | surface | before | after |
|---|---|---|---|
| 1 | HerbaLink "Lessons Learned" and "Outcome", One System "Gathering insights" | authored line breaks collapsed, so a quote ran straight into the next thought: "…help me." – Leah, 28, general wellness Fix: Guided discovery…" | one paragraph per authored break; every word kept |
| 2 | CatchBuddy, testimonial band and the new service card | the card touched the band, 0px apart | 48px, the same as the space below the card |

Both measured at 375, 768 and 1440. Every other `/project`, `/services`,
`/store`, `/about`, `/contact` and homepage text node was scanned for the same
collapsed breaks: none left.

**Artefact, do not chase:** the DAE Search image on the homepage is missing in a
full-page screenshot. In the live page it loads and sits at opacity 1.

**For the concierge's owner, not changed here:** at 1440x900 the "Ask Barsky
Design" pill covers part of the fourth fact in the homepage hero, "15+ Years
Experience". It clears on the first scroll.

# 2026-12-23 — noon run (held for the evening deploy)

Looked at `/services`, `/services/ux-ui-design`, One System, DAE Search and
ManuscriptRx at 375 and 1440, HerbaLink at 1440.

| # | surface | before | after |
|---|---|---|---|
| 1 | every image caption on the five case studies | in the page, never visible. The `<figure>` carried the picture's aspect ratio and `overflow-hidden`, so the caption sat 49 to 108px below its edge and was cut off, at every width | the ratio belongs to a box around the picture; 0 captions clipped at 375, 768 and 1440 |
| 2 | captions nobody wrote | three ManuscriptRx boards and the DAE style guide carried "Application dashboard interface.", a canned fallback, for screen readers | only authored captions render. Three short ones written for ManuscriptRx from what the boards show; the style guide uses its own |
| 3 | low-fidelity boards, ManuscriptRx and HerbaLink | cropped by up to 17%: first and last screens cut on phones, top and bottom on desktop | whole board shown |
| 4 | DAE style guide from 768 up | the height cap showed the middle, opening halfway through a row of illustrations | shows the top, starting at its title. Tap still opens all of it |
| 5 | ManuscriptRx hero on phones | the swipe cue was a white bar 20px in from the edge of a dark board | fades into the hero's own colour at the page edge |
| 6 | "Key insights" cards | headings up to 26px out of line across a row | one line |

`check-image-captions.mjs` passed throughout: it reads the HTML, and the text
was there. It cannot tell that nobody can see it. The canned fallback also hid
the three missing captions from it.

**Build order when it fails on dist:** that check also runs in `prebuild`
against the old `dist`, so a fix cannot build its way out. Run `npx vite build`,
capture the routes, then `npm run build`.

**For Hiram, not changed:** two HerbaLink boards give different counts of
practitioners interviewed, 8 on one and 6 on the other. The counts are inside
the pictures.

# 2026-12-23 — scheduled evening run

Published with this run: the morning and noon batches above, the service page
links (PR 2) and the removal of the consultation buttons (PR 3).

Looked at `/blog`, `/store`, `/about`, `/services/ai-product-design` and two
articles at 375 and 1440.

| # | surface | before | after |
|---|---|---|---|
| 1 | `/blog` cards, 768 and up | five excerpts at 1440, two at 768, ended in an ellipsis and then showed a fourth line under it. The clamped paragraph also carried `flex-1`, so it grew past its own three lines | the stretch is on a wrapper; 0 cards at 375, 768 and 1440 |
| 2 | "Working on something like this?", 19 buyer-facing articles, 640 and up | both links broke mid-label, "Tell me about the / project", inside the 508px article column | each label stays on one line and the second link drops below when it does not fit |
| 3 | `.hero-title-mobile`, `.hero-subtitle-mobile` | used by nothing, and the first read `--font-display`, which is not defined | removed. That closes the undefined-variable item |

**Closed, no change needed:** the duplicate font files. `fonts.css` names four
files and only those are downloaded; the other eight are byte-identical copies
that nothing requests.

**Still open:** the ManuscriptRx hero on a 3x phone is the full 251 KB file. A
smaller candidate means a softer picture of small interface text, so it needs a
decision on quality, not just a `sizes` edit.

**Method note:** `vite build` alone empties `dist` and leaves no page files, and
`_srv.mjs` then exits on the first request. Run the whole `npm run build` before
measuring anything.

# 2026-12-24 — morning run (held for the evening deploy)

Looked at the homepage and contact page (375, 1440) and all five case studies
(375, 1440; measured at 768 too).

| # | surface | before | after |
|---|---|---|---|
| 1 | contact form, five case studies | a bordered card inside a bordered card, and the inner one tilted with the scroll, which blurred its text | one card, the same as the form on `/contact`; each field 258 → 277px wide at 375 |
| 2 | "Gathering insights", CatchBuddy, One System, ManuscriptRx | paragraphs centred, up to ten lines deep on a phone | set from the left when the intro runs past 160 characters. HerbaLink and DAE Search are two short lines and stay centred |
| 3 | the same section, desktop | intro and "Emerging themes" started on different edges (330 and about 450px at 1440) | one edge |
| 4 | ManuscriptRx | "Emerging themes" with nothing under it | the heading shows only when there are themes |
| 5 | testimonial, CatchBuddy | name and title set from the left under a centred quote, against the edge on a phone | centred under it. With a photo it still sits beside it |

No visible words changed other than the empty heading.

# 2026-12-24 — noon run (held for the evening deploy)

Looked at `/services`, web development, mobile app design and prototype to ship,
and two articles (375 and 1440). Measured every article that holds a list.

| # | surface | before | after |
|---|---|---|---|
| 1 | bulleted and numbered lists, seven articles | multi-line items ran together with 0px between them, and the next paragraph sat 16px below against 24px everywhere else | 8px between items, 24px after |
| 2 | "Where this shows up in the work", prototype to ship | Stips and Ring Rival open in a new tab but carried the arrow used for pages on this site | the outward arrow, as on "Open the live product" |
| 3 | "Questions", four service pages, desktop | answers ran 720px wide, past the measure the rest of the page keeps | the same measure as the other paragraphs |

No visible words changed.

**Found, not changed (belongs to the concierge):** the "Ask Barsky Design"
button is last in the tab order, after the footer links, and hides itself when
the footer reaches it. Tabbing forward therefore scrolls the footer in, the
button goes invisible, and focus drops to the page. Reproduced on `/about`,
which this batch does not touch. It shows up as one `focus-visible @1440`
finding on `/services/prototype-to-ship`, depending on scroll timing.

# 2026-12-24 — 4:40 PM, asked for by Hiram (held for the evening deploy)

- **Concierge button:** reachable by keyboard at the footer. This closes the
  finding in the noon entry above. See `docs/concierge-playbook.md`.
- **HerbaLink:** two research boards gave different counts of herbalists
  interviewed, 8 and 6. Which is right is not recorded anywhere. The count row
  is painted out of `interviews-and-early-concepts.webp`; the first board, its
  alt text and its caption still say 12 and 8. The original is in git.

# 2026-12-24 — evening run

Looked at all seven service pages, `/about`, `/store`, `/blog` and the homepage
(375, 768 and 1440 measured; service pages, about, store and home by eye).

| # | surface | before | after |
|---|---|---|---|
| 1 | first button, four long service pages | a flat blue pill, while `/services` and the other three service pages use the gradient button | the same `brand` button on all of them, per `BUTTON_SPEC.md` |
| 2 | closing button, the same four | hand-coloured white pill | the `elevated` variant |
| 3 | definition block, the same four | thin pale rule that touched the header band and sat closer to the next heading than any other section | the rule used on the other service pages, with room above and below |
| 4 | end of product design, mobile app and web development pages | the last button sat 32px above the footer | 64px on a phone, 80px from 768 up |
| 5 | headings, whole site | wrapped headings could end on one stray word ("Where this shows up in the / work") | `text-wrap: balance` on h1 to h3; wrapped lines come out even |

No visible words changed. This closes "service pages use two different opening
button styles".

**Not a defect:** the DAE Search picture on the homepage looks missing in a
full-page capture. It loads when scrolled to.

**Contrast check corrected:** it listed the page's text once, at the top, so it
scored the concierge button at the footer, where the button is now at opacity 0
(1.04:1 on all 19 routes at 1440, for text nobody can see). It now skips text at
opacity 0 in the frame being scored. All 19 routes pass at both widths.

**Known, older:** `__tests__/seoBuilder.test.ts` compares against a retired site
name and fails. The site's own output is right.

**Focus sweep corrected:** it photographed the concierge button while the page
was still gliding to the footer, and reported a missing focus ring in some runs.
At rest the ring shows and Enter opens the panel, on `/about` and
`/services/prototype-to-ship`. The sweep now turns smooth scrolling off
and waits for a ring that fades in. It also needs 40 clearly changed pixels:
the global rule rounds corners by 2px, and that alone used to count as a
visible change. With `PROBE=1` it reports a planted control that has no ring.

That stricter sweep found a real fault, now fixed: the eight questions on the
homepage took keyboard focus with no ring, because their cards clip anything
drawn outside them. The ring is now drawn inside the card and follows its
corners. Related-work cards on the service pages had the same clipping at the
corners and get the same ring.

# 2026-12-25 — morning run (held for the evening deploy)

Looked at `/contact` and eight articles (375 and 1440). Measured all 50
articles at 375, 768 and 1440.

| # | surface | before | after |
|---|---|---|---|
| 1 | all 50 articles, desktop | cover caption, trail, title, byline and tags started 114px left of the text they introduce, so the page read down two edges | one left edge from caption to last paragraph; 150 of 150 page and width pairs within 1px. Phones do not change |
| 2 | `/contact`, desktop | the page title was 36px and the article strip below it 48px, so the lesser heading led | 48px, the size of the other page titles |
| 3 | `/contact`, end of page | a 48px grey band between the white strip and the footer | the strip meets the footer |

No visible words changed. One article title now takes three lines at 1440
instead of two; the rest take one or two.

# 2026-12-25 — noon run (held for the evening deploy)

Looked at the five case studies' tablet layouts (three by eye), `/store`,
`/about`, `/blog`, the homepage and the 404 page, mostly at 768.

| # | surface | before | after |
|---|---|---|---|
| 1 | images inside the case studies, keyboard | the focus outline was drawn outside a box that clips, so 22 images took focus with nothing to show for it (375 and 1440, four studies) | a blue ring with a white line inside the picture's edge; 0 findings |
| 2 | HerbaLink, "Decision Point", 768 up | no picture sits beside it, but the text still wrapped into half the row (288px at 768) | the same width as the paragraph above |
| 3 | "Key insights", four studies, 768 to 1023 | two cards and a third alone beside a gap | the third fills its row |
| 4 | `/store`, 768 | the two dark covers ended 7px apart, because one name takes two lines | same height |
| 5 | 404 page title | the body face | Fraunces, as on every other page title |

No visible words changed.

**Focus sweep corrected:** a filter that matched no route printed "clean" over
0 routes and exited 0. It now fails. Its standing list has no case study in it,
which is how #1 went unseen; this run used a temporary list.

**Left alone:** the last of three article cards sits alone at 768 on the
homepage. Filling the row would blow its cover up to twice the size.

# 2026-12-25 — evening run

Looked at the homepage, `/services`, `/about`, `/blog`, `/contact`
and the five case studies, at 375, 768 or 1440.

| # | surface | before | after |
|---|---|---|---|
| 1 | all five case studies, from 768 up, "My Thought Process", "What I Cut", testing and final product | text sat in the left of its column, 60px off the centred title above it at 1440 | centred under the title (434 to 1006px, title at 720) |
| 2 | all five, "Outcome" | text and result cards pinned to the page's left edge, 314px off their own title at 1440 | same centre as the title |
| 3 | DAE Search, HerbaLink, "Outcome" | two result cards in three columns, so a gap where a third would be | two columns, full row |
| 4 | DAE Search, HerbaLink, business-management, "Exploration" and "Decision Point" | text at the left under a centred title and board | centred under the board |
| 5 | `/about`, phones | the page title broke inside "Front-End" | "Front-End" stays whole |
| 6 | `/about`, phones | two job titles started a line with a dash ("- Bank of America") | the dash stays with the job title |
| 7 | `/about`, desktop | the introduction ended on one stray word | no stray word |

No visible words changed.

**Focus sweeps:** two case studies joined the standing route list, so the gap
the noon run found by hand is now watched.

**Not a defect:** the empty video boxes in two case studies here. The recordings
are on Loom, which the test machine cannot reach.

# 2026-12-26 — morning run (held for the evening deploy)

Looked at `/store` on a phone and at five of the seven service pages, at 375
or 1440.

| # | surface | before | after |
|---|---|---|---|
| 1 | four long service pages, desktop | the "Not for" box was 509px wide under a column of 720px cards, so it stopped short of every box above and below it | 720px, the same as the other cards |
| 2 | same four, from 768 up | section titles were 24px; the other three service pages use 30px | 30px on all seven |
| 3 | same four, phones | page title 32px against 36px on the other three | 36px on all seven; "UX Strategy & Research" now takes two lines |

No visible words changed.

# 2026-12-26 — evening run

No new site change. Publishes the two held batches: "Start a conversation"
opens the concierge in place of the contact form, and the four long service
pages match the other three (morning entry above).

Looked at `/blog/chatgpt-vs-claude-vs-gemini-for-ux` and
`/services/prototype-to-ship` whole, and opened the concierge from its link on
`/project/dae-search` at 375 and on `/services/prototype-to-ship` at 1440. The
page stays where it was and the chat opens. Nothing else needed fixing.

# 2026-12-27 — noon run

`/project/business-management`: the sign-in screenshot was captured with a
saved login filled in. Both fields are now empty, in all three sizes. The rest
of the picture is unchanged.

Looked at the screenshots added in PR 4 on the homepage, `/project/dae-search`
and `/project/business-management` at 375 and 1440. All load, none overflow.

# 2026-12-27 — evening run

No new site change. Publishes the noon fix above.

Looked at `/`, `/services`, `/project/herbalink` and
`/project/business-management` whole at 375 and 1440. Nothing broken. In a
full-page capture the first homepage picture came out blank; in a normal visit it
loads at both sizes, so do not chase it.
