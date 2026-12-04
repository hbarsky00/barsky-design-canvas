// Fails when a file in public/ shares a basename with one in src/assets/.
//
// Why this is a build-breaking condition and not a style preference:
// src/assets files are imported, so Vite bundles them under a content hash and
// a replacement is picked up everywhere automatically. public/ files are copied
// to the deploy root verbatim, where nothing imports them and nothing notices
// them going stale. Keep both and you have two copies of one image, one of
// which no longer changes when the image is replaced.
//
// On 2026-12-03 that cost: src/assets/blog-case-study-writing.jpg was replaced
// because the old composition contained a nude figure, and
// public/blog-case-study-writing.jpg — byte-identical to the retired file —
// kept serving it at https://barskydesign.pro/blog-case-study-writing.jpg with
// a 200 for the rest of the day, after the problem was reported closed. Four
// of the five pairs that existed had already diverged.
//
//   node scripts/check-duplicate-assets.mjs
import { readdirSync, statSync } from "node:fs";
import { join, basename } from "node:path";

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

const bundled = new Map();
for (const p of walk("src/assets")) bundled.set(basename(p), p);

const clashes = walk("public")
  .filter((p) => bundled.has(basename(p)))
  .map((p) => [p, bundled.get(basename(p))]);

if (clashes.length === 0) {
  console.log(`check-duplicate-assets: ${bundled.size} bundled assets, no public/ duplicate`);
  process.exit(0);
}

console.error(
  `check-duplicate-assets: ${clashes.length} file(s) in public/ duplicate a bundled asset.\n` +
    `The bundled copy is the one imported; the public/ copy is served at a root\n` +
    `URL and will go stale silently behind any replacement. Delete the public/ one,\n` +
    `or rename it if both are genuinely wanted.\n`,
);
for (const [pub, src] of clashes) console.error(`  ${pub}\n    duplicates ${src}`);
process.exit(1);
