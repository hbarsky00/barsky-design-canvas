/**
 * Shared text normalisation for the prose gates.
 *
 * Extracted from check-prose-integrity.mjs 2026-12-03, when a second gate
 * (check-case-study-prose.ts) needed the identical rules. A copy in each file
 * would be this repo's signature bug: a duplicated implementation where one
 * copy gets fixed and the twin does not. If the normalisation is ever wrong,
 * it must be wrong in exactly one place.
 */

/** Visible text, normalised: tags dropped, entities decoded, spaces collapsed. */
export function visibleText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Whitespace-free form, used for the actual comparison.
 *
 * Wrapping a phrase in an anchor puts a tag boundary mid-sentence, and
 * stripping tags there leaves a space: `approval chain</a>,` becomes
 * "approval chain ," while the source says "approval chain,". That is correct
 * markup and identical prose, so comparing on spacing produced six false
 * positives the first time the blog gate ran.
 *
 * Dropping whitespace entirely removes that whole class of artifact and still
 * catches what these gates are for: a changed, added or dropped WORD moves the
 * character sequence no matter how it is spaced. A pure spacing change is the
 * one thing it will not flag, which is the right trade.
 */
export const compact = (s) => s.replace(/\s+/g, '');
