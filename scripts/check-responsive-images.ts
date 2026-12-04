/**
 * Fails the build when a shipped <img> ignores a smaller copy that already
 * exists on disk.
 *
 * Why this gate and not a lint rule: the srcset work of 2026-12-04 cut the
 * homepage from 2,035 KB of images to 351 KB and /project/herbalink from
 * 1,737 KB to 720 KB, all of it by adding `srcSet` + a measured `sizes` at
 * nine call sites. Nothing stopped a tenth call site from being added without
 * them, and nothing would have told us — the page would still look right, it
 * would just send a phone four times the pixels it paints. That is exactly
 * the failure that went unnoticed for months before it was measured.
 *
 * What it checks: every <img> in the prerendered bodies whose src has a
 * generated `-700.webp` or `-1100.webp` sibling in the image manifest must
 * carry a `srcset`. If the variant exists, something deliberately made it,
 * and shipping the original anyway is a mistake, not a choice.
 *
 * Why the prerendered bodies and not src/: these are the hydrated DOM as a
 * browser actually renders it, so the check sees what every visitor and every
 * crawler is served, including images that reach the page through three
 * layers of data files and a component that picks between two of them. A
 * regex over JSX would see neither. This is the same reason the og-card and
 * blog-SEO gates read what they read: a gate that reads the wrong artifact
 * passes while the site is broken.
 *
 * It cannot measure the painted box — a static file has no layout — so it
 * cannot catch a `sizes` that understates. That still needs measuring in a
 * browser at several viewports. This gate catches the cheaper, more common
 * mistake: no srcset at all.
 */
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const BODIES = join(process.cwd(), "prerendered-bodies");
const MANIFEST = join(process.cwd(), "src/data/imageDimensions.json");

/* Images that are deliberately served at full size. Each needs a reason, not
   just a path, or this list becomes the place violations go to be forgotten. */
const EXEMPT: Array<{ match: RegExp; why: string }> = [
  {
    match: /\/images\/og\//,
    why: "og cards are read by crawlers at a fixed 1200x630, never painted in a layout",
  },
];

if (!existsSync(BODIES)) {
  console.log("🖼  responsive images: no prerendered-bodies/, nothing to check.");
  process.exit(0);
}

/**
 * The one legitimate reason to skip: the FIRST build of
 * `build → capture-bodies → build`.
 *
 * This gate reads the prerendered bodies, and only `capture-bodies` refreshes
 * them. So on the first build of the chain the bodies still describe the
 * previous commit, and a src change that correctly adds a srcset reads here
 * as a violation — the gate fails before the capture that would have fixed it
 * can run. Found the honest way, by wiring the gate in and watching the chain
 * abort 90 seconds in.
 *
 * `npm run rebuild` sets this for the first build only; the second build runs
 * the gate for real, and Netlify runs plain `npm run build`, so the deploy
 * path is always gated. The skip prints loudly on purpose: a quiet escape
 * hatch is how a gate ends up switched off for months.
 */
if (process.env.SKIP_RESPONSIVE_IMAGE_GATE === "1") {
  console.log(
    "🖼  responsive images: SKIPPED (SKIP_RESPONSIVE_IMAGE_GATE=1 — first pass of `npm run rebuild`, bodies not captured yet). It runs for real on the second build."
  );
  process.exit(0);
}

const manifest: Record<string, [number, number]> = JSON.parse(
  readFileSync(MANIFEST, "utf8")
);

/** A path has a smaller copy if the manifest knows a -700 or -1100 sibling. */
const hasSmallerCopy = (src: string): string[] => {
  const stem = src.replace(/\.(webp|jpg|jpeg|png)$/i, "");
  if (stem === src) return [];
  return ["700", "1100"].filter((w) => manifest[`${stem}-${w}.webp`]);
};

type Violation = { file: string; src: string; variants: string[] };
const violations: Violation[] = [];
/** Second assertion: a path in a shipped page that resolves to no file. */
const dead = new Map<string, Set<string>>();
let imgCount = 0;
let wiredCount = 0;
let refCount = 0;

/** A site-absolute path is servable if it exists under public/ or dist/. */
const resolves = (src: string): boolean =>
  existsSync(join(process.cwd(), "public", src.slice(1))) ||
  existsSync(join(process.cwd(), "dist", src.slice(1)));

for (const file of readdirSync(BODIES).filter((f) => f.endsWith(".html"))) {
  const html = readFileSync(join(BODIES, file), "utf8");

  /* Each <img ...> start tag, attributes and all. Bodies are serialized by
     the browser, so tags are well-formed and single-quoted attributes do not
     appear — but the character class allows both rather than assuming. */
  for (const m of html.matchAll(/<img\b[^>]*>/gi)) {
    const tag = m[0];
    const srcMatch = tag.match(/\ssrc=["']([^"']+)["']/i);
    if (!srcMatch) continue;

    /* Strip the origin the capture ran against so paths match the manifest,
       which is keyed by site-absolute path. */
    const src = srcMatch[1].replace(/^https?:\/\/[^/]+/, "");
    if (!src.startsWith("/")) continue;
    imgCount++;

    /* Every path the page can fetch — the src and each srcset candidate —
       must resolve to a file. This catches a documented failure that every
       other gate passes: changing an image under src/assets/ changes its Vite
       content hash, so a prerendered body captured before the change keeps
       referencing the old hashed path and the live page serves a dead image.
       Also catches a srcset candidate named for a variant that was never
       generated, which would silently hand the browser a 404 to choose. */
    const refs = [src];
    const ssAttr = tag.match(/\ssrcset=["']([^"']+)["']/i);
    if (ssAttr) {
      for (const part of ssAttr[1].split(",")) {
        const p = part.trim().split(/\s+/)[0];
        if (p?.startsWith("/")) refs.push(p);
      }
    }
    for (const ref of refs) {
      refCount++;
      if (!resolves(ref)) {
        const e = dead.get(ref) ?? new Set<string>();
        e.add(file.replace(/\.html$/, ""));
        dead.set(ref, e);
      }
    }

    if (EXEMPT.some((e) => e.match.test(src))) continue;

    const variants = hasSmallerCopy(src);
    if (!variants.length) continue;

    if (/\ssrcset=/i.test(tag)) {
      wiredCount++;
      continue;
    }
    violations.push({ file, src, variants });
  }
}

/* A gate that silently checks nothing is worse than no gate, because it
   reports success. The site has well over a hundred images across 69 bodies;
   if this sees almost none, the matcher broke, not the site. */
if (imgCount < 50) {
  console.error(
    `✗ responsive images: only ${imgCount} <img> tags found across the prerendered bodies. ` +
      `The tag matcher or the capture is broken — this gate is not checking anything.`
  );
  process.exit(1);
}

if (dead.size) {
  console.error(
    `\n✗ responsive images: ${dead.size} image path(s) in shipped pages resolve to no file.\n`
  );
  for (const [ref, pages] of [...dead].sort()) {
    console.error(`  ${ref}`);
    console.error(
      `    on ${pages.size} page(s): ${[...pages].slice(0, 4).join(", ")}${pages.size > 4 ? ` +${pages.size - 4}` : ""}`
    );
  }
  console.error(
    `\n  If the file was renamed or rehashed (anything imported from src/assets/ gets a\n` +
      `  content hash), re-run \`npm run rebuild\` so the prerendered bodies are recaptured\n` +
      `  against the new path. A body captured before the change keeps the old path and the\n` +
      `  live page serves a dead image while every other gate passes.\n`
  );
  process.exit(1);
}

if (violations.length) {
  console.error(
    `\n✗ responsive images: ${violations.length} <img> shipped the full-size file while a smaller copy exists.\n`
  );
  /* Group by src: one image on six pages is one mistake, not six. */
  const bySrc = new Map<string, { files: string[]; variants: string[] }>();
  for (const v of violations) {
    const e = bySrc.get(v.src) ?? { files: [], variants: v.variants };
    e.files.push(v.file.replace(/\.html$/, ""));
    bySrc.set(v.src, e);
  }
  for (const [src, e] of [...bySrc].sort((a, b) => b[1].files.length - a[1].files.length)) {
    console.error(`  ${src}`);
    console.error(
      `    has ${e.variants.map((w) => `-${w}`).join(" and ")} on disk, no srcset on ${e.files.length} page(s): ${e.files.slice(0, 4).join(", ")}${e.files.length > 4 ? ` +${e.files.length - 4}` : ""}`
    );
  }
  console.error(
    `\n  Add srcSet={srcSetFor(src)} and a \`sizes\` you have MEASURED at 375 / 768 / 1024 / 1440.\n` +
      `  A \`sizes\` below the real box ships a blurry image, which is worse than shipping the original.\n` +
      `  If an image genuinely must be full-size, add it to EXEMPT in this file with the reason.\n`
  );
  process.exit(1);
}

console.log(
  `🖼  responsive images: ${imgCount} <img> across the prerendered bodies, ` +
    `${wiredCount} using a generated smaller copy, none ignoring one; ` +
    `${refCount} image paths all resolve to a file.`
);
