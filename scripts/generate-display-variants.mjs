// Makes the narrower copies the card grids and the homepage actually need.
//
// Every image on / doubles as a full-width hero or lightbox source on its case
// study, so the originals are 1213-1882px wide. Measured on barskydesign.pro on
// 2026-12-03, the widest any of them is ever PAINTED on the homepage is 1011
// device px (desktop, 2x DPR) and 682 (375px phone, 2x DPR):
//
//   /images/catchbuddy/phones-three-up.webp      1536 -> 1011 desktop,  654 phone
//   /images/herbalink/high-fidelity-prototype    1536 ->  915 desktop,  654 phone
//   /images/business-management/v2/hifi-...      1536 ->  968 desktop,  654 phone
//   /images/email-creation-ai/hifi-flow          1882 ->  968 desktop,  654 phone
//   /images/dae-search/hero-dashboard            1213 -> 1011 desktop,  654 phone
//   /images/herbalink/hero-desktop               1600 ->  696 desktop,  429 phone
//   /images/shipped/*.webp                       1440 ->  583 desktop,  682 phone
//
// So two variants per image — 700 and 1100 — cover both ends, and srcset picks.
// The original stays in the set as the widest candidate, which is what keeps
// the case-study pages and the lightbox correct: nothing here shrinks a source.
//
// Blog covers are in the same list. They used to have their own generator,
// scripts/generate-card-images.mjs, writing a single `-thumb.webp` at 678px —
// "2x the 339px card". That was right for a phone and wrong for everything
// between 480 and 768, where the grid is one column and the card is 91vw: at a
// 573px viewport the card is 526px, needs 1052 device px, and 678 is 0.64 of
// that. Measured 2026-12-04 on the built page; visibly soft. One width cannot
// serve a card that is 23vw on a desktop and 92vw on a tablet, which is what
// srcset exists for. Covers now get the same 700/1100 pair as everything else
// and `-thumb` is retired.
//
// The list is DERIVED, not hand-written: homeCaseStudies.ts primaries, one
// /images/shipped/<slug>.webp per shipped product, the two constants
// EditorialHero.tsx declares, and every quoted coverImage in blogData.ts. A new
// case study or post therefore gets variants by re-running this; forgetting to
// run it is survivable, because srcSetFor() checks the manifest and omits any
// width that is not on disk, leaving a correct full-size image.
//
// LOCAL ONLY. Needs dwebp/cwebp (brew install webp); Netlify does not have them.
import { readFileSync, existsSync, statSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join, dirname, basename, extname } from "node:path";
import { tmpdir } from "node:os";

const WIDTHS = [700, 1100];

const read = (p) => readFileSync(p, "utf8");
const homeSrc = read("src/data/homeCaseStudies.ts");
const shippedSrc = read("src/data/shippedProducts.ts");
const heroSrc = read("src/components/hero/EditorialHero.tsx");
const blogSrc = read("src/data/blogData.ts");
const studySrc = read("src/data/structuredCaseStudies.ts") + read("src/data/caseStudyHeroes.ts");

const targets = new Set([
  ...[...homeSrc.matchAll(/primary:\s*"([^"]+\.(?:webp|jpg|jpeg|png))"/g)].map((m) => m[1]),
  // The `screens` entries of a card, which the layered compositions paint at
  // much the same sizes as a primary. Only primaries were collected here, so
  // business-management's overlay shipped its 2300px original into a panel the
  // homepage paints at ~300px.
  ...[...homeSrc.matchAll(/^\s*src:\s*"(\/images\/[^"]+\.(?:webp|jpg|jpeg|png))"/gm)].map((m) => m[1]),
  ...[...shippedSrc.matchAll(/^\s*slug:\s*"([a-z0-9-]+)"/gm)].map((m) => `/images/shipped/${m[1]}.webp`),
  ...[...heroSrc.matchAll(/^const [A-Z_]+ = "(\/images\/[^"]+\.(?:webp|jpg|jpeg|png))";/gm)].map((m) => m[1]),
  // Thirteen posts set `coverImage: someImport` rather than a path. Those are
  // bundled by Vite under /assets/ with a content hash, so there is no stable
  // path to write a variant beside; they fall through to the full image.
  ...[...blogSrc.matchAll(/coverImage:\s*"([^"]+\.(?:webp|jpg|jpeg|png))"/g)].map((m) => m[1]),
  // Blog BODY images: hand-written <img> tags inside the `content` template
  // strings. Harvesting only `coverImage:` missed these, and they are the
  // bigger problem — the prose column measures 279px on a phone and never
  // exceeds 509px on any screen, while these ship 1400-1600px originals into
  // it. Caught because /blog/if-you-make-people-do-math still served
  // order-ticket.jpg at 1600px after the covers were wired: that post's other
  // body image happened to also be its cover, so it looked handled and was
  // not. An image that is only ever a body image had no variant to pick.
  ...[...blogSrc.matchAll(/<img[^>]+src="(\/[^"]+\.(?:webp|jpg|jpeg|png))"/g)].map((m) => m[1]),
  // Case-study figures. Measured on a 375px phone on 2026-12-04,
  // /project/herbalink delivered 1,737 KB of images, every one of them the
  // 1536px original, eight of them at 2.3-2.75x what the slot paints. These
  // are the pages that sell the work. The lightbox is unaffected: it opens
  // the `src` prop, not the candidate the browser picked.
  ...[...studySrc.matchAll(/"(\/images\/[^"]+\.(?:webp|jpg|jpeg|png))"/g)].map((m) => m[1]),
]);

let made = 0, skipped = 0, tooSmall = 0, missing = 0, savedBytes = 0;
for (const rel of [...targets].sort()) {
  const abs = join("public", rel);
  if (!existsSync(abs)) { console.log(`  MISSING  ${rel}`); missing++; continue; }
  for (const w of WIDTHS) {
    const out = join("public", dirname(rel), `${basename(rel, extname(rel))}-${w}.webp`);
    if (existsSync(out)) { skipped++; continue; }
    const tmp = join(tmpdir(), `disp-${process.pid}-${w}.png`);
    let input = abs;
    try { execFileSync("dwebp", [abs, "-o", tmp], { stdio: "ignore" }); input = tmp; }
    catch { /* not a webp — cwebp reads png/jpeg directly */ }
    // cwebp -resize upscales when asked to. Never do that: a widened copy is
    // bigger AND softer than the original it replaces.
    const [natW] = sizeOf(input);
    if (natW <= w) { tooSmall++; continue; }
    execFileSync("cwebp", ["-quiet", "-resize", String(w), "0", "-q", "82", input, "-o", out]);
    savedBytes += statSync(abs).size - statSync(out).size;
    made++;
    console.log(`  ${String(statSync(out).size / 1024 | 0).padStart(5)} KB  ${out}`);
  }
}

function sizeOf(file) {
  // `webpinfo`/`identify` are not guaranteed; dwebp -h prints nothing useful.
  // sips ships with macOS and reads png and webp alike.
  const out = execFileSync("sips", ["-g", "pixelWidth", "-g", "pixelHeight", file], { encoding: "utf8" });
  const w = +(out.match(/pixelWidth:\s*(\d+)/)?.[1] ?? 0);
  const h = +(out.match(/pixelHeight:\s*(\d+)/)?.[1] ?? 0);
  return [w, h];
}

console.log(
  `\n  ${targets.size} source images, ${made} variants written, ${skipped} already present, ` +
  `${tooSmall} skipped as already narrow enough, ${missing} missing.`
);
