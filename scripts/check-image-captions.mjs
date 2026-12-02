#!/usr/bin/env node
/**
 * House rule, enforced: every image in a case study or a blog post carries a
 * caption that says something the picture alone doesn't.
 *
 * Why this exists as a build step rather than a note in a doc:
 *
 *  - `npm run build` is `vite build`, which does NOT typecheck. Making
 *    `caption` a required field on SimpleCaseStudyImage / BlogPost stops it in
 *    the editor, but nothing would have stopped it reaching production.
 *  - Blog bodies are HTML strings. TypeScript can't see inside them at all,
 *    so an `<img>` pasted into a post is invisible to the compiler.
 *
 * The rule has teeth in three directions:
 *   1. Every case-study image object has a non-empty `caption`.
 *   2. Every blog `<img>` sits inside a `<figure>` with a non-empty
 *      `<figcaption>`, and every post has a `coverCaption`.
 *   3. A caption is never just the alt text repeated. Alt is what a screen
 *      reader says INSTEAD of the image; a caption is what a sighted reader
 *      reads UNDERNEATH it. They are different jobs, and the old
 *      `caption ?? alt` fallback quietly made half the site print one as the
 *      other.
 *
 * Navigational thumbnails (post cards, project cards, related-post strips)
 * are out of scope — their link title is the label. This is about images
 * inside the body of a piece of writing.
 */
import fs from 'fs';
import path from 'path';

const ROOT = process.cwd();
const failures = [];
const fail = (file, msg) => failures.push(`${file}: ${msg}`);

/* ── shared: strip comments and strings so brace matching is honest ──────── */
/** An apostrophe inside a `//` comment used to open a phantom string literal
 *  and swallow the rest of the file. Mask comments before scanning. */
const maskComments = (s) => {
  let out = '', i = 0;
  while (i < s.length) {
    const c = s[i];
    if (c === '"' || c === "'" || c === '`') {
      const q = c; out += c; i++;
      while (i < s.length) {
        if (s[i] === '\\') { out += s[i] + (s[i + 1] ?? ''); i += 2; continue; }
        out += s[i];
        if (s[i] === q) { i++; break; }
        i++;
      }
      continue;
    }
    if (c === '/' && s[i + 1] === '/') {
      while (i < s.length && s[i] !== '\n') { out += ' '; i++; }
      continue;
    }
    if (c === '/' && s[i + 1] === '*') {
      while (i < s.length && !(s[i] === '*' && s[i + 1] === '/')) { out += s[i] === '\n' ? '\n' : ' '; i++; }
      out += '  '; i += 2;
      continue;
    }
    out += c; i++;
  }
  return out;
};

/** Innermost `{ ... }` literals that look like an image: they have src + alt. */
const imageObjects = (src) => {
  const s = maskComments(src);
  const objs = [];
  for (let i = 0; i < s.length; i++) {
    if (s[i] !== '{') continue;
    let depth = 0, j = i, inStr = null, esc = false;
    for (; j < s.length; j++) {
      const c = s[j];
      if (esc) { esc = false; continue; }
      if (inStr) { if (c === '\\') esc = true; else if (c === inStr) inStr = null; continue; }
      if (c === '"' || c === "'" || c === '`') { inStr = c; continue; }
      if (c === '{') depth++;
      else if (c === '}') { depth--; if (depth === 0) break; }
    }
    if (depth !== 0) continue;
    const body = s.slice(i, j + 1);
    if (!/\bsrc\s*:/.test(body) || !/\balt\s*:/.test(body)) continue;
    objs.push({ i, j, body, line: s.slice(0, i).split('\n').length });
  }
  return objs.filter((o) => !objs.some((p) => p !== o && p.i > o.i && p.j <= o.j));
};

const strProp = (body, name) => {
  const m = body.match(new RegExp(`\\b${name}\\s*:\\s*(["'])((?:\\\\.|(?!\\1)[^\\\\])*)\\1`));
  return m ? m[2] : null;
};

/* ── 1. case studies, measured on the rendered pages ─────────────────────── */
/* This half scanned `src/pages/*CaseStudy.tsx` for files containing the string
   `SimpleCaseStudyPage` and required a `caption` on every `{ src, alt }` object
   it found there.
 *
 * `SimpleCaseStudyPage` was deleted from this codebase by `9723d03d` ("Restore
 * the site to May 18 2026"). The filter has matched **zero files** ever since,
 * so `caseImages` was 0 and this gate printed
 * "✓ 0 case-study images ... all captioned" on every build — a green line for a
 * check that was looking at nothing. Found 2026-12-01 (evening) by asking the
 * question this file keeps having to be asked: which files does this not look at?
 *
 * Rewritten to read the built pages rather than the source, for two reasons.
 * The data moved to `src/data/structuredCaseStudies.ts` and renders through
 * `StructuredCaseStudyLayout`, and a source scan there gives the wrong answer:
 * ten objects under `images`/`researchImages` carry no caption, but four of
 * them (email-creation-ai) are not rendered as figures at all and one
 * (`hifi-screens-row.webp`) is that study's hero. A gate that flags a hero for
 * missing a figcaption is the "enforced field, no consumer" trap running
 * backwards. The house rule is about what a reader sees, so measure that: every
 * `<figure>` that contains an `<img>` must contain a non-empty `<figcaption>`.
 *
 * It needs `dist/`, so it runs in `postbuild` as well as `prebuild`. When
 * `dist/` is absent it says it skipped. A skipped check must never read as a
 * passed one — that is the whole reason this comment exists. */
const DIST = path.join(ROOT, 'dist');
const htmlFiles = (dir) =>
  fs.existsSync(dir)
    ? fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
        e.isDirectory()
          ? htmlFiles(path.join(dir, e.name))
          : e.name === 'index.html' ? [path.join(dir, e.name)] : []
      )
    : [];

const built = htmlFiles(DIST);
let caseImages = 0;
let renderedPages = 0;

for (const file of built) {
  const html = fs.readFileSync(file, 'utf8');
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/);
  if (!main) continue;
  const route = file.replace(DIST, '').replace(/\/index\.html$/, '') || '/';
  /* Case studies only. This half of the gate has always been about them, and
     widening it further in the same change would mix an enforced rule with an
     open question: blog cover figures are handled in section 3, and the
     homepage hero is not "an image inside the body of a piece of writing" at
     all — scoping by route is what keeps the failure list meaningful. */
  if (!route.startsWith('/project/')) continue;
  renderedPages++;
  for (const fig of main[1].match(/<figure\b[\s\S]*?<\/figure>/g) ?? []) {
    if (!/<img\b/.test(fig)) continue;
    caseImages++;
    const src = (fig.match(/<img\b[^>]*\ssrc="([^"]*)"/) ?? [, '(unknown src)'])[1];
    const cap = fig.match(/<figcaption\b[^>]*>([\s\S]*?)<\/figcaption>/);
    const text = cap ? cap[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() : '';
    if (!cap) fail(route, `${src.split('/').pop()} is in a <figure> with no <figcaption>`);
    else if (!text) fail(route, `${src.split('/').pop()} has an empty <figcaption>`);
  }
}

/* ── 2. blog bodies ──────────────────────────────────────────────────────── */
const blogPath = 'src/data/blogData.ts';
const blog = fs.readFileSync(path.join(ROOT, blogPath), 'utf8');
const blogLines = blog.split('\n');

let blogImages = 0;
blogLines.forEach((line, idx) => {
  if (!/<img\s/.test(line)) return;
  blogImages++;
  const n = idx + 1;
  const imgSrc = (line.match(/src="([^"]+)"/) || [])[1] ?? '(unknown src)';
  const alt = (line.match(/alt="([^"]+)"/) || [])[1] ?? '';
  const before = blogLines.slice(Math.max(0, idx - 4), idx).join('\n');
  const after = blogLines.slice(idx + 1, idx + 6).join('\n');
  if (!/<figure[\s>]/.test(before)) {
    fail(blogPath, `line ${n}: ${imgSrc} is not wrapped in a <figure>`);
    return;
  }
  const cap = after.match(/<figcaption[^>]*>([\s\S]*?)<\/figcaption>/);
  const text = cap ? cap[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim() : '';
  if (!cap) fail(blogPath, `line ${n}: ${imgSrc} has no <figcaption>`);
  else if (!text) fail(blogPath, `line ${n}: ${imgSrc} has an empty <figcaption>`);
  else if (alt && text === alt.trim()) fail(blogPath, `line ${n}: ${imgSrc} repeats its alt text as the caption`);
  // A bare photo credit is an attribution, not a caption.
  else if (/^photo by /i.test(text)) fail(blogPath, `line ${n}: ${imgSrc} has only a photo credit, not a caption`);
});

/* ── 3. blog cover images ────────────────────────────────────────────────── */
/* The regex here was `coverImage:\s*["'`]` — a QUOTED path only. Thirteen posts
 * set `coverImage: blogCaseStudyWriting` — an imported module, not a string —
 * so they did not match, were never counted, and were never checked. The gate
 * reported "36 covers — all captioned" on a library of 49 posts and the missing
 * 13 looked like posts without a cover rather than posts nobody had looked at.
 * Found 2026-12-01 (evening), the second dead filter in this one file: the
 * other was `SimpleCaseStudyPage` in section 1. Both printed a tick.
 *
 * Why the 13 are reported and not failed. Whether those covers should carry a
 * caption is an open decision reserved to Hiram — see "Known-open items" 1 in
 * `docs/auto-improve-loop.md`: four are typographic cards repeating the
 * headline and the rest are stock, and no caption that "says something the
 * picture does not" can be written truthfully for either. Failing the build
 * would block every deploy on a question an unattended run must not answer.
 * It is a counted, listed warning instead, which is the thing the build was
 * missing — not a silent pass, and not a decision taken for him. */
let covers = 0;
const coversWithoutCaption = [];
blogLines.forEach((line, idx) => {
  const m = line.match(/^\s*coverImage:\s*(?:["'`]([^"'`]+)["'`]|([A-Za-z_$][\w$]*))\s*,?\s*$/);
  if (!m) return;
  covers++;
  const label = m[1] ?? m[2];
  /* Widened from two lines to six: the field order is not fixed, and a
     two-line window is how a real caption three lines down would read as
     missing. */
  const next = blogLines.slice(idx + 1, idx + 7).join('\n');
  const capM = next.match(/coverCaption:\s*(["'`])((?:\\.|(?!\1)[^\\])*)\1/);
  if (!capM || !capM[2].trim()) coversWithoutCaption.push(`line ${idx + 1}: ${label}`);
});

/* ── report ──────────────────────────────────────────────────────────────── */
if (failures.length) {
  console.error(`\n✗ image captions: ${failures.length} problem(s)\n`);
  failures.forEach((f) => console.error(`  ${f}`));
  console.error(
    '\n  Every image in a case study or blog post needs a caption that says\n' +
    '  something the picture alone does not. Alt text describes the image for\n' +
    '  someone who cannot see it; a caption tells a reader why it is on the page.\n' +
    '  Do not reuse one as the other.\n'
  );
  process.exit(1);
}

if (coversWithoutCaption.length) {
  console.warn(
    `\n!  ${coversWithoutCaption.length} of ${covers} blog covers have no coverCaption ` +
    `— OPEN DECISION, see docs/auto-improve-loop.md "Known-open items" 1:`
  );
  coversWithoutCaption.forEach((c) => console.warn(`     ${c}`));
  console.warn('');
}

/* The summary says exactly what was enforced and names what was not, because a
   line reading "all captioned" above a warning that thirteen are not is the
   same defect as any other gate that claims more than it measured. */
const enforced = `${caseImages} case-study figure images across ${renderedPages} case ` +
  `${renderedPages === 1 ? 'study' : 'studies'}, ${blogImages} blog body images`;
const coverNote = coversWithoutCaption.length
  ? `${covers - coversWithoutCaption.length} of ${covers} covers captioned ` +
    `(${coversWithoutCaption.length} open, listed above)`
  : `${covers} covers captioned`;
console.log(
  built.length
    ? `✓ image captions: ${enforced} — all captioned. ${coverNote}.`
    : `✓ image captions: ${blogImages} blog body images captioned. ${coverNote}. ` +
      `SKIPPED the rendered case-study figure check: no dist/ yet (runs again in postbuild).`
);
