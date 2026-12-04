import DIMS from "@/data/imageDimensions.json";

/**
 * Derived paths for the narrower copies of an image.
 *
 * HISTORY. A `cardImage()` helper and a `-thumb.webp` convention lived here
 * from 2026-09-03, were deleted on 2026-09-21 by 9723d03d (a "restore the site
 * to May 18" commit that rolled the tree back past them while leaving their
 * generator and its committed thumbnails behind), were re-landed on 2026-12-03,
 * and were retired the next day in favour of the srcset below.
 *
 * The reason `-thumb` could not stay: it was ONE width, 678px, chosen as "2x
 * the 339px card". The card is 339px on a desktop and 526px at a 573px
 * viewport, where the grid is a single 91vw column — 678 is 0.64 of what that
 * needs, and it was visibly soft. A fixed-width copy cannot serve a box that
 * ranges from 23vw to 92vw. srcset can, so there is now one convention
 * (`-700` / `-1100`), one generator (scripts/generate-display-variants.mjs)
 * and one helper, instead of two of each.
 */
const TABLE = DIMS as unknown as Record<string, [number, number]>;

/**
 * A `srcset` for an image that has `-<width>.webp` copies beside it.
 *
 * The homepage paints its case-study images at 1011 device px at most, and 682
 * on a 2x phone, while the files themselves are 1213-1882px wide because the
 * same paths are the hero and the lightbox source on the case study. Measured
 * 2026-12-03, that was 1,125 KB of over-delivery on one page.
 *
 * `scripts/generate-display-variants.mjs` writes 700px and 1100px copies. This
 * builds the candidate list from whichever of them exist, always including the
 * original as the widest candidate — so the browser can still pick the full
 * file on a wide screen, and nothing here caps quality.
 *
 * Returns undefined when no variant is on disk, so `srcSet={srcSetFor(src)}`
 * degrades to a plain `src` rather than to a 404. That is the same manifest
 * check cardImage uses, and it is why forgetting to run the generator after
 * adding a case study costs bytes rather than breaking the page.
 *
 * Needs a `sizes` attribute on the same <img> to be worth anything: without
 * one the browser assumes 100vw and picks the widest candidate every time.
 */
export const srcSetFor = (
  src?: string,
  suffixes: string[] = ["700", "1100"]
): string | undefined => {
  if (!src) return undefined;
  const stem = src.replace(/\.(webp|jpg|jpeg|png)$/i, "");
  if (stem === src) return undefined;

  /* The `w` descriptor is read from the manifest, never inferred from the
     suffix. For "700" the two agree; for "thumb" there is no number to infer,
     and a descriptor that lies about a file's width is worse than no srcset at
     all — the browser would pick on bad data and either blur or over-fetch. */
  const parts: string[] = [];
  for (const suffix of suffixes) {
    const candidate = `${stem}-${suffix}.webp`;
    const dims = TABLE[candidate];
    if (dims) parts.push(`${candidate} ${dims[0]}w`);
  }
  if (!parts.length) return undefined;

  const original = TABLE[src];
  if (original) parts.push(`${src} ${original[0]}w`);
  return parts.join(", ");
};

/**
 * The measured width of a blog post's prose column, as a `sizes` value.
 *
 * Measured on the live site at 375 / 768 / 1440: 279, 509, 509. The cap is
 * `max-w-measure` (`max-width: 53ch` in the built CSS), NOT `prose-lg` as this
 * comment used to say — @tailwindcss/typography was never registered, so
 * `prose-lg` and its 65ch cap generate nothing and never bound anything
 * (corrected 2026-12-04, item 19). The measured numbers are the authority
 * here and are unchanged; only the explanation was wrong. So a body image
 * never gets wider than 509 no matter how wide the window is. Above
 * a ~670px viewport the cap binds; below it the box is about 74vw. 76vw and
 * 520px each sit just above the measured box, because a `sizes` that
 * understates picks a candidate too small and ships a blurry image.
 *
 * Note this is NARROWER than the post's featured image (343 / 705 / 832),
 * which is full-bleed in the card while the prose carries px-8 lg:px-12.
 */
export const BLOG_BODY_SIZES = "(max-width: 767px) 76vw, 520px";

/**
 * Adds `srcset` and `sizes` to every <img> in a blog body that has smaller
 * copies on disk and isn't already wired.
 *
 * The 58 body images across the 50 posts are hand-written <img> tags inside
 * the `content` template strings in blogData.ts, every one of them serving a
 * 1400-1600px original into a 279px column on a phone. The obvious fix — a
 * regex pass over blogData.ts adding the attributes to all 58 tags — is the
 * one thing this project has explicitly banned: an automated edit inside 50
 * published post bodies is how an SEO linker came to rewrite Hiram's
 * sentences on 30 of 48 live posts. Automation may wrap text, never replace
 * it.
 *
 * So nothing is written to the source. The attributes are added at render
 * time, which also means the next post written gets them for free without
 * anyone remembering to.
 *
 * Only ever adds attributes inside an <img> start tag. It cannot touch a
 * character of body copy: every replacement is anchored to `<img` and bounded
 * by the first `>`, and the only thing inserted is two attributes. An <img>
 * that already carries a srcset is returned untouched, so a hand-tuned one
 * wins over this.
 *
 * `srcset`/`sizes` are both in the sanitizer's ALLOWED_ATTR, so they survive
 * DOMPurify — worth stating, because `width`, `height` and `loading` were
 * silently stripped from every blog image for months for exactly that reason.
 */
export const withResponsiveImages = (html: string): string => {
  if (!html) return html;
  return html.replace(/<img\b[^>]*>/gi, (tag) => {
    if (/\ssrcset\s*=/i.test(tag)) return tag;
    const src = tag.match(/\ssrc\s*=\s*["']([^"']+)["']/i)?.[1];
    if (!src) return tag;
    const srcSet = srcSetFor(src);
    if (!srcSet) return tag;
    return tag.replace(
      /^<img\b/i,
      `<img srcset="${srcSet}" sizes="${BLOG_BODY_SIZES}"`
    );
  });
};
