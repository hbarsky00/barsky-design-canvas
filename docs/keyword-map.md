# Keyword map — one page per intent

Established 2026-11-28. Purpose: stop two pages competing for one buyer need.
Two cannibalisation pairs were found and resolved on 2026-11-26/27 (the
`/services/*` vs `/design-services/*` split); this file exists so the next one
is caught before it ships rather than after.

**Rule:** before adding a commercial page, find the row its buyer belongs to.
If a row already exists, improve that page instead of adding one.

## The commercial surface, 2026-11-28

| Route | Buyer | The need, in their words | Status |
|---|---|---|---|
| `/` | anyone arriving on the name | "who is this and can he build my thing" | settled |
| `/services` | a buyer who does not yet know what to ask for | "I need design and development" | hub — routes onward |
| `/services/prototype-to-ship` | founder with an idea or a prototype | "turn this into a real product" | title now carries the 6–12 week span |
| `/services/ux-ui-design` | product owner with a product that exists | "research through to working interface" | settled |
| `/services/web-development` | someone with a build or an inherited codebase | "React front end and the thin backend" | description trimmed to 159 |
| `/services/mobile-app-design` | iOS/Android product need | "design the app" | settled |
| `/services/ai-product-design` | team shipping a model-backed feature | "design how the AI behaves" | title 33 chars — **unused SERP width** |
| `/services/design-systems` | growing product team | "tokens and components that hold" | title 30 chars — **unused SERP width** |
| `/services/ux-strategy-research` | team that cannot decide | "research that ends in a decision" | title 42 chars |
| `/projects` | evaluating buyer | "show me you have done this" | settled |
| `/about` | evaluating buyer | "who am I hiring" | settled |
| `/contact` | decided buyer | "start" | settled, do not touch |

## Hypotheses, not verified keyword opportunities

The task prompt lists seventeen candidate search terms. **None has been
validated** — this loop has no keyword-volume source and no Search Console
access (see `docs/growth-metrics.md`). They are written down as hypotheses so a
later run with data can test them, and so nobody mistakes them for research:

- *hire a SaaS product designer* · *SaaS UX design services* ·
  *SaaS redesign consultant* · *MVP design and development* ·
  *custom web application design* · *dashboard UX design* ·
  *enterprise UX consulting* · *internal tools design* ·
  *design system consulting* · *freelance product designer* ·
  *UX audit services* · *Figma to working application* ·
  *New Jersey / NYC product design*

Of these, the one with existing supporting evidence on the site is **"designer
who ships code" / "design engineer"** — it is the settled positioning, it has
five live products behind it, and HN comment 50369593 (Nov 2026) is one buyer
asking for exactly that phrase. No page on this site answers that question
directly. That is the strongest candidate for a new commercial page and it is
in `docs/growth-backlog.md` rather than built here, because a new page should
follow evidence of demand, not one comment.

## Do not create

- A second hub for "product design services". `/services` is it.
- A page per keyword variant of a need already in the table.
- Any page making a claim — rate, timeline, availability, guarantee — that is
  on the FLAGGED list in `docs/auto-improve-loop.md`.
