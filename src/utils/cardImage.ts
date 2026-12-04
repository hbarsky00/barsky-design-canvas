import DIMS from "@/data/imageDimensions.json";

/**
 * The small copy of a cover image, for the card grids.
 *
 * Covers double as case-study heroes, so they are 1400-2880px wide, while the
 * cards on / and /blog draw them at about 292-339px. Asking for the hero there
 * had 22 of the 24 images on /blog oversized by 2.5x or more — the worst a
 * 2880px file rendered at 339px.
 *
 * The suffix is `-thumb`, not `-card`: `-card` already means the 900px images
 * the homepage case-study cards use, at a different slot size.
 *
 * `scripts/generate-card-images.mjs` writes a `<stem>-thumb.webp` at 678px next
 * to every cover. Run it after adding a post.
 *
 * HISTORY: this file and its two callers were added on 2026-09-03, then deleted
 * on 2026-09-21 by 9723d03d, a "restore the site to May 18" commit that rolled
 * the tree back past them. The generator script and its 13 committed thumbs
 * survived that restore, so for ten weeks the repo held small copies that
 * nothing asked for, and every card went back to loading the full hero. The
 * manifest check below is why it cannot happen quietly again: a thumb that is
 * not on disk is not in imageDimensions.json either, so this returns the
 * original instead of a 404.
 */
const TABLE = DIMS as unknown as Record<string, [number, number]>;

export const cardImage = (src: string): string => {
  const thumb = src.replace(/\.(webp|jpg|jpeg|png)$/i, "-thumb.webp");
  return thumb !== src && thumb in TABLE ? thumb : src;
};
