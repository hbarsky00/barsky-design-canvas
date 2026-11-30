# Weekly executive review — week ending Sunday 2026-11-29

First weekly review under the dual-mandate prompt (v2.0), which began
2026-11-28. Written at the end of the 2026-11-29 evening run.

**Rolling-period comparison is not available and is not estimated.** The
28-day and 90-day comparisons this review is supposed to carry need traffic
and search data. There is none a scheduled run can read — see *Blocker* below.
Everything here is therefore repository evidence and live-site verification:
what changed, what was proven live. No traffic, ranking, CTR or conversion
number appears anywhere in this document, and nothing missing is reported as
zero.

---

## Design performance

**112 commits in the seven days to 2026-11-29**, across six run-days
(2 / 2 / 36 / 27 / 31 / 14). The jump on 11-26 is the cadence change: Hiram
moved the loop to twice daily with ten improvements per run.

Resolved this week, by class:

| Class | What landed |
|---|---|
| Accessibility | Two real AA contrast failures on case-study heroes (4.13:1 → 6.57:1); a floating nav overlapping footer text at 1.80:1; desktop nav links brought to the house 44px rule; blog breadcrumb tap targets |
| Coverage | Contrast gate widened 7 → 13 routes, which immediately found the two AA failures; contrast measured at 768px for the first time; keyboard focus measured for the first time |
| Entity / honesty | Three retired-positioning identity claims removed (homepage heading, /about H1, /about body); `Service.name` decoupled from `<title>` after a title change silently corrupted four entities |
| SERP surface | Three service titles rewritten to use available width; 13 metadata-length problems → 0; 12 shared OG cards → 0; ten OG card subtitles fixed |
| Dead code / honesty of the record | `metaTitle`/`metaDescription` deleted with the comment that vouched for them; a transition that never ran, removed rather than left looking load-bearing |

**Technical regressions introduced: none found.** Every run this week ended
with typecheck clean, build clean, and the postbuild gates (internal links,
prose integrity, visible content) passing.

**Outstanding experience problems**, all recorded with evidence and none
guessed at: the seven garbled AI-generated stock images in `wrap()` posts
(parked at Hiram's instruction — do not re-raise); unsourced percentages on
four case studies (his call, flagged not acted on); `LocalBusiness.serviceType`
naming four services where seven pages exist (a positioning decision, flagged).

## Growth performance

**Not measurable this week.** Stated plainly rather than filled in.

What *is* established: the commercial surface is coherent — one page per buyer
intent, no cannibalisation pair open, every route carrying its own OG card and
its own title within SERP width, and as of this run one consistent answer to
"who is this" across visible copy and structured data. Those are preconditions
for discovery, not evidence of it.

The content:commercial ratio remains the structural ceiling: **49 of 67 routes
are blog posts.** The end-of-article block shipped on the 17 buyer-facing posts
this week; the ratio itself is unchanged, and the fix is not more posts.

## Business development

| | This week |
|---|---|
| Prospects discovered | 6 recorded (P1–P6) |
| Qualified (≥70) | 4 — ORFF Maestra 94, Antithesis 88, Vuetech 83, Sundream 70 |
| Outreach drafts prepared | yes, in the private queue |
| **Outreach actually sent** | **0** |
| Responses / discovery calls / proposals / clients | 0 |

**Nothing has been sent, and no status has been advanced past Qualified.** The
Antithesis draft was marked approved-as-text on 2026-11-29 and explicitly is
*not* a send — that prospect stays Qualified until Hiram writes to them
himself. A discovered prospect is not a lead and a draft is not a message.

This evening's prospect pass returned **0 new qualified prospects** and is
recorded as a null result. Two runs over the November HN hiring thread have
yielded one qualified prospect; that source is a headcount board and Hiram
sells engagements. The mismatch is structural.

## Strategic decisions

**What is working.** Widening a gate rather than trusting it. Every genuine
defect this week came from asking what a check was *not* looking at — 7 of 67
routes, 375 and 1440 only, raw HTML instead of rendered text. Three separate
findings, same move.

**What is not working.** Prospect sourcing. Four qualified names and zero
contact is not a pipeline, and the bottleneck is not research — it is that
sending requires Hiram.

**What remains inconclusive.** Everything about whether any of this changed
behaviour. That is not modesty; there is no instrument a run can read.

**Expand:** coverage-widening as the default first move of a run.
**Stop:** mining the HN hiring thread as the primary prospect source.

**The actual bottleneck, named.** It is not traffic and not conversion — it is
that neither can be observed. Six weeks of unmeasured improvement is how a
loop ends up optimising something it cannot see.

### Priority for next week

1. **Unblock analytics** — a GA4 Data API service account and a Search Console
   grant a scheduled run can read. Only Hiram can do this. It has been open
   since 2026-11-28 and it gates items 2, 3, 4 and 5 of the growth backlog.
2. Decide whether any of the four qualified prospects gets contacted.
3. Continue coverage-widening; the remaining unmeasured surfaces are screen
   reader output and real-device touch.
