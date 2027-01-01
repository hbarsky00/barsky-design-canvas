# Visitor concierge

"Ask Barsky Design", the assistant in the bottom right corner. Over the homepage
hero its button sits in the header bar instead, so it covers no text there. Hiram authorized it
on 2026-12-22 as the one exception to the no-chatbot rule. It answers questions
from published facts, points people to relevant work, and helps them write to Hiram.

## How it answers

| Mode | When | Where answers come from |
|---|---|---|
| Guided | Default | Written answers in `knowledge.ts`, chosen by pattern |
| AI | Only when all four AI settings below exist | A model limited to the same facts and links |

In AI mode every answer is checked by `guard.ts` before anyone sees it. If it names
a price, a duration, a percentage, a date Hiram is free, a guarantee, or claims
something was sent or booked, the visitor gets the written answer instead. The same
happens on a refusal, a timeout or an outage.

The check does not catch every possible false sentence. Try real questions on a
preview before turning AI mode on.

## Rules

- It opens from its button, or a "Start a conversation" or "Start with a call" link, never by itself, and it always says it is not Hiram.
- It never quotes prices, how projects are billed, project lengths or availability.
  The service pages print typical project lengths. The concierge does not repeat them
  until Hiram approves that.
- Every fact in `knowledge.ts` names the public page it comes from. Change the page,
  then change the fact.
- Retired and hidden projects stay out. ManuscriptRx is always called a concept.
- Nothing goes to Hiram until the visitor has seen the exact text and pressed Send.
- Questions are not stored or logged. Analytics record that something happened and a
  category, never what was typed.
- The AI prompt is private. It lives in a Netlify variable, not in this public repo.

## Files

- `src/components/concierge/`: the button, the panel, the brief form
- `netlify/functions/concierge/`: the `/api/concierge` function
  - `knowledge.ts` facts and written answers, `links.ts` every place it may link to
  - `guided.ts` choosing an answer, `guard.ts` checking the model, `model.ts` calling it

A brief uses the same two steps as the contact form: Netlify Forms, then
`notify-contact`. If you change the contact form's fields, change `brief.ts` too.

## Settings (Netlify environment variables)

| Name | Effect |
|---|---|
| `CONCIERGE_AI_ENABLED` | `true` allows AI mode |
| `ANTHROPIC_API_KEY` | The provider key. Netlify's AI Gateway can supply it on some plans |
| `CONCIERGE_MODEL` | The model id. There is no default, because it sets the cost |
| `CONCIERGE_PROMPT` | The private prompt |
| `CONCIERGE_DAILY_AI_LIMIT` | AI answers a day for each server instance, 200 if unset |
| `CONCIERGE_DISABLED` | `true` stops answering. Visitors are shown how to write to Hiram |
| `VITE_CONCIERGE` | `off` at build time removes the button |

The daily limit resets when Netlify starts a new instance, so also set a spend limit
with the provider.

## Links that open it

Since 2026-12-26 "Start a conversation" links open the concierge, at Hiram's request: the case
study heroes, the four long service pages and the homepage product list. Each uses
`openConcierge` and keeps its contact form address for new tabs, for pages whose
script has not loaded, and for when the concierge is off. Links with other words
("Contact Me", "Get in touch") still go to the form.

Since 2027-01-01 the "Start with a call" button at the top of `/services` and its
three short service pages opens it too, because only the concierge offers a call.
Do not give a link either label unless it opens the concierge.

## Booking

Since 2026-12-23 the concierge is the only place on the site that offers the
Calendly link, at Hiram's request. The "Book a free consultation" and "Schedule a
free consultation" buttons were removed. Turning the concierge off removes online
booking, so put a booking link back on `/contact` if you do.

## At the footer

The button is the last stop in the tab order, so the footer is on screen by the
time a keyboard user reaches it. There it is see-through and not clickable, and
focus brings it back. Do not hide it with `visibility` or `display`: until
2026-12-24 that dropped focus and left the concierge out of keyboard reach.

## Checks

```
npx vitest run __tests__/concierge     # answers, refusals, limits, the AI check
npm run build && npm run test:concierge   # the full journey in a browser
```

The browser test never contacts the live site and cannot send Hiram a message.

## Previews

Netlify's deploy preview runs the function, so the concierge answers there. The
Cloudflare Pages preview does not. Netlify Forms may store a brief sent from a
preview, but `notify-contact` refuses to email it.
