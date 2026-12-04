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
