# Google Business Profile — Barsky Design

> ## THE PROFILE ALREADY EXISTS. DO NOT CREATE A SECOND ONE.
>
> Read 2026-12-03 straight off the Google Business Profile API through the
> Supermetrics MCP. One location, live since **2021**:
>
> | | |
> |---|---|
> | Location ID | `105505217455756174539_3688600392669799219` |
> | Account group | Hiram Barsky |
> | Maps listing | https://maps.google.com/maps?cid=2899520852231886467 |
> | Status | Open |
>
> This document was written as a setup script on 2026-11-19, on the strength of
> a memory note that listed the profile as never created. That note was wrong,
> and so was what I told Hiram. **It is now a correction checklist.** Creating a
> duplicate listing for a service-area business is a suspension risk, so the
> create flow below is struck out, not followed.
>
> ~~Create it at: https://business.google.com/create~~

## The only field that is actually wrong

The profile's Website field reads:

```
http://barsky.design/
```

It should read:

```
https://barskydesign.pro/
```

Two faults in one field, and they compound. `barsky.design` is the **retired**
domain — it does nothing now but 301 to `barskydesign.pro`. And the scheme is
`http`, which adds an HTTPS upgrade hop in front of that. So every person who
clicks through from the Maps listing walks an `http://barsky.design/` →
`https://barsky.design/` → `https://barskydesign.pro/` chain to reach a site
that has been the live one since 2026-11-12.

This was asked for on 2026-11-11 and never done. It is the single highest-value
click available on this project, and only Hiram can make it: Google will not
accept a Website change through any API available here.

## What the profile already gets right

Verified against the API on 2026-12-03 — do not "fix" these, they match:

| Field | Live value | Verdict |
|---|---|---|
| Name | `Barsky Design` | correct, no keyword stuffing |
| Primary category | `Website designer` | correct |
| Additional category | `Graphic designer` | correct |
| Business type | Service only in the surrounding area | correct for an SAB |
| Primary phone | `(201) 668-4754` | matches site schema + footer |
| Address locality | *(hidden)* | correct for an SAB |
| Opening year | 2021 | — |
| Description | 740 chars, already written | correct |
| Hours | Mon–Fri 09:00–17:00, Sat 12:00–17:00 | **real, not a placeholder** |
| Attributes | LGBTQ-friendly, LinkedIn URL, appointments not required | set |

The hours finding retired an open question. Section 6 of this document used to
label its hours a PLACEHOLDER and memory carried a to-do to mirror them into
schema "once real hours are set". They were already set. They are now mirrored
into the `LocalBusiness` block in `index.html` as `openingHours`, verbatim —
**if they change in GBP, change them there too.**

That same commit added `hasMap` pointing at the Maps CID above. The website and
the Maps listing had been two unrelated entities in Google's eyes; that is the
edge between them.

## What is missing, in order of value

1. **Zero photos.** `media_total_count` is null. A listing with no imagery gets
   passed over, and two files are already in the repo and sized for it:
   `public/logo.png` and `public/images/hiram-barsky-headshot.webp`. See §9.
2. **Zero reviews.** `total_review_count` is null. Reviews are the strongest
   ranking factor in the map pack that is still unused here.

## What the numbers say about the profile today

Last 90 days, from the GBP Performance API:

| Metric | Value |
|---|---|
| Total views | 154 (83 Maps, 71 Search) |
| **Total actions** | **1** |
| Website clicks | 1 |
| Phone calls | 0 |
| Bookings | 0 |

154 people saw the listing in a quarter and one of them did anything. With no
photos, no reviews, and a Website field pointing at a dead domain, that is the
expected result rather than a surprise — which is why the three items above are
worth more than any further on-site work.

---

**What only you can do:** the Website field correction, the photo uploads, and
asking past clients for reviews. Everything else below is reference for fields
that are already correct.

---

## Why this is worth the twenty minutes

The site's head terms are unwinnable — that was settled earlier. Local intent
is the opposite situation: "product designer near me", "UX designer New
Jersey", "web designer Clifton NJ" are low-competition queries with buyers
behind them, and a Business Profile is the only way to appear in the map pack
or the knowledge panel at all. The site has published a NJ/NYC-metro service
area in its structured data for months with no profile for Google to attach it
to.

---

## 1. Business name

```
Barsky Design
```

Exactly that. No suffix, no "| AI Product Designer NYC", no city. Keyword
stuffing the name is the single most common cause of a suspension, and the name
must match what the site says — the site says "Barsky Design" in both the
static and runtime structured data.

---

## 2. Business type

Choose **Service area business** — "I deliver goods and services to my
customers" with no storefront customers visit.

Google will still ask for a street address to verify you. Mark it **hidden**;
it is used for verification only and is not shown publicly. Service-area
businesses are not required to display an address.

---

## 3. Categories

Google's category list is theirs and it changes, so type each phrase into the
category field and pick the closest thing that autocompletes rather than
trusting a list from me.

**Primary category — try in this order, take the first that appears:**

1. `Web designer`
2. `Website designer`
3. `Graphic designer`

Primary category does most of the ranking work. Pick the one that best matches
what someone would search, not the most impressive-sounding one.

**Additional categories (up to 9) — add whichever of these exist:**

- `Software company`
- `Design agency`
- `Computer consultant`
- `Graphic designer`
- `Marketing consultant`

Do not add categories for work you do not do. Irrelevant categories dilute the
primary one.

---

## 4. Service areas

Up to 20 allowed. These are exactly the areas the site's structured data
already claims, so the profile and the site will agree:

```
New York, NY
Brooklyn, NY
Jersey City, NJ
Newark, NJ
Hoboken, NJ
Clifton, NJ
Montclair, NJ
Paterson, NJ
Passaic, NJ
```

Plus, as broader entries if Google offers them:

```
New Jersey
New York City Metropolitan Area
```

Do not set the radius to the whole country. A service area that covers
everywhere reads as covering nowhere and weakens the local signal.

---

## 5. Contact details

| Field | Value |
|---|---|
| Phone | `(201) 668-4754` |
| Website | `https://barskydesign.pro` |
| Appointment link | `https://calendly.com/barskyuxdesignservices/30min` |

The phone matches the footer, the contact page and — as of this change — the
structured data. All four now agree.

---

## 6. Hours — ALREADY SET, NOTHING TO DO

Read off the profile 2026-12-03. These are the live values:

```
Monday    9:00 AM – 5:00 PM
Tuesday   9:00 AM – 5:00 PM
Wednesday 9:00 AM – 5:00 PM
Thursday  9:00 AM – 5:00 PM
Friday    9:00 AM – 5:00 PM
Saturday  12:00 PM – 5:00 PM
Sunday    Closed
```

This section previously held a **guessed** placeholder of 9–6 Mon–Fri with
Saturday closed, under a note saying "once you set them, I can add matching
`openingHours` to the schema." They were already set, and the guess was wrong on
both the weekday close and Saturday. Worth remembering as a pattern: the
document asked Hiram for something the API could have answered.

They are now mirrored verbatim into the `LocalBusiness` block in `index.html`:

```json
"openingHours": ["Mo-Fr 09:00-17:00", "Sa 12:00-17:00"]
```

**These two must move together.** If you change your hours in GBP, say so and I
will update the schema, otherwise Google reads two different answers for the
same business.

---

## 7. Business description

746 characters; the limit is 750. Paste as-is.

```
Barsky Design is the practice of Hiram Barsky, a product designer and front-end developer based in Clifton, New Jersey, serving the New York City metro area and clients remotely across the US.

I design and develop SaaS, web apps, mobile apps and internal tools - one person, from product design through React front end, database and launch. Fifteen years across fintech, healthcare and pharma, where approval gates, audit trails and compliance review shape the interface rather than decorate it.

Projects usually start one of four ways: AI product design, design systems, UX strategy and research, or prototype to ship. Each one begins with a call and a written scope naming the deliverables, the sequence and the number before any work starts.
```

No phone number, URL or promotional language in the description — Google
strips descriptions that contain them.

---

## 8. Services

Add these four under **Services**. Names and descriptions are the ones already
on `/services`, so the profile echoes the page. Each is inside GBP's 300-char
description limit.

**AI Product Design**
```
End-to-end design for AI-first products - from the model's behavior to the interface people actually touch. Covers concept through shipped UI, prompt and interaction design, and the trust and safety patterns that decide whether people believe what the product tells them.
```

**Design Systems**
```
Scalable component libraries and tokens that keep a growing product consistent and fast to build. Token architecture, the component library itself, and the governance and documentation that stop it drifting the moment more than one person touches it.
```

**UX Strategy & Research**
```
Turn ambiguity into a plan - user research, journey mapping, and a roadmap tied to measurable outcomes rather than a list of screens. The output is a sequence you can act on and the reasoning behind it.
```

**Prototype to Ship**
```
Not a handoff file. The real thing, built and shipped with React, TypeScript and modern AI tooling - rapid prototyping through production front end, by the same person who designed it.
```

---

## 9. Photos

Profiles with photos get materially more engagement, and the first upload sets
the tone. Use what the site already has rather than shooting anything new:

| Slot | File |
|---|---|
| Logo | `public/logo.png` |
| Profile / cover | `public/images/hiram-barsky-headshot.webp` — the headshot the LocalBusiness schema already points at |
| Additional (5–10) | Case-study hero images from `public/images/` |

Do not upload stock photography or anything with text overlaid — Google
sometimes rejects those, and they read as filler.

---

## 10. Attributes

Turn on whichever of these Google offers:

- Online appointments
- Online estimates
- Identifies as veteran-owned / other identity attributes — **only if true**

---

## 11. After it is verified

In order of value:

1. **Add the profile URL to the site's `sameAs`.** Once the profile has a
   public URL, it belongs in `SAME_AS` in
   `src/utils/seo/structuredDataUtils.ts` alongside LinkedIn and GitHub. That
   is the link that ties the listing to the website as one entity — tell me and
   I will add it.
2. **Set real hours**, then I will mirror them into the schema.
3. **Ask the last three clients for a review.** Reviews are the strongest
   single ranking factor in the map pack, and the profile starts at zero. Three
   real reviews beats everything else on this page.
4. **Post once a month.** Profile posts are low effort and keep the listing
   active; a case-study link is enough.

---

## Nothing left open

Every field above is confirmed. The booking URL is
`https://calendly.com/barskyuxdesignservices/30min` — read from
`CALENDLY_BASE` in `src/lib/analytics.ts` and checked live (200).

No address or verification step is outstanding either — the profile has been
verified and Open since 2021.

Three things are still yours, in value order:

1. **Website field → `https://barskydesign.pro/`** (see the box at the top)
2. **Upload photos** — zero today; two files are ready in `public/`
3. **Ask past clients for reviews** — zero today
