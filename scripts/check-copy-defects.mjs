/**
 * Copy defects in the strings that ship as metadata.
 *
 * WHY THIS EXISTS (2026-12-17): the CatchBuddy post's own thesis sentence shipped
 * as "Getting them to feel fine about it's the entire product" — "it's" collapsing
 * the subject and the verb, so the sentence does not parse. It was live in the
 * served <meta name="description">, in nine prerendered HTML pages via the blog
 * index and related-post lists, and in llms.txt. The SAME sentence is written
 * correctly in structuredCaseStudies.ts ("about it is the entire product"), so the
 * repo already disagreed with itself; nothing here invented a wording.
 *
 * These strings are the ones a search snippet and an AI assistant read, and no
 * existing gate reads them AS PROSE: check-blog-seo-overrides checks that fields
 * exist and fit a length band, check-prose-integrity compares rendered text to
 * source (so a defect present in BOTH passes), and the a11y sweep measures
 * geometry. A sentence can satisfy every one of them and still not parse.
 *
 * HIDDEN ROUTES ARE EXEMPT FROM THE LENGTH CHECK, deliberately. PROJECT_SEO_MAP
 * still carries "splittime" at 169 chars; /project/splittime is a 301, absent from
 * the sitemap and never prerendered, so that string reaches no reader. Flagging it
 * would be flagging a field whose not-rendering is the point. Grammar checks still
 * apply to every key, because a hidden route can be unhidden.
 *
 *   node scripts/check-copy-defects.mjs      # exit 1 on any finding
 */
import { readFileSync, existsSync } from 'fs';

const FILES = ['src/data/blogData.ts', 'src/data/seoData.ts'];
const SITEMAP = 'dist/sitemap.xml';
const sitemap = existsSync(SITEMAP) ? readFileSync(SITEMAP, 'utf8') : '';
if (!sitemap) console.log('   note: no dist/sitemap.xml — length checks run on every key.');

// the key a string sits under, so a hidden route can be recognised
function keyAbove(lines, i) {
  for (let j = i; j >= 0 && j > i - 12; j--) {
    const m = lines[j].match(/^\s*"([a-z0-9-]+)":\s*\{/);
    if (m) return m[1];
  }
  return null;
}
const hidden = (key) => key && sitemap && !sitemap.includes(`/${key}`);

const findings = [];
for (const f of FILES) {
  const lines = readFileSync(f, 'utf8').split('\n');
  lines.forEach((line, i) => {
    const m = line.match(/(excerpt|description):\s*"((?:[^"\\]|\\.)*)"/);
    if (!m) return;
    const [, field, raw] = m;
    const text = raw
      .replace(/\\u2014/g, '—').replace(/\\u2019/g, '’')
      .replace(/\\u2026/g, '…').replace(/\\"/g, '"').replace(/\\'/g, "'");
    const at = `${f}:${i + 1} [${field}]`;
    const key = keyAbove(lines, i);

    // 1. the defect this gate was built for: a preposition + "it's" + "the",
    //    which reads as "about it is the entire product" — subject and verb fused.
    const fused = text.match(/\b(?:about|with|for|to|on|in|of)\s+it's\s+the\b/i);
    if (fused) findings.push(`${at} "it's" collapses subject and verb: "…${fused[0]}…"`);

    // 2. mechanical defects, each objectively wrong in a sentence
    const dup = text.match(/\b(\w+)\s+\1\b/i);
    if (dup) findings.push(`${at} doubled word: "${dup[0]}"`);
    if (/\s{2,}/.test(text)) findings.push(`${at} double space`);
    if (/\s+[,.;:!?]/.test(text)) findings.push(`${at} space before punctuation`);
    if (/\s$/.test(text) || /^\s/.test(text)) findings.push(`${at} leading/trailing space`);
    const open = (text.match(/\(/g) || []).length, close = (text.match(/\)/g) || []).length;
    if (open !== close) findings.push(`${at} unbalanced parentheses`);

    // 3. length, only where the string actually reaches a reader
    if (field === 'description' && !hidden(key)) {
      if (text.length > 160) findings.push(`${at} ${text.length} chars (>160) key="${key}"`);
      if (text.length < 70) findings.push(`${at} ${text.length} chars (<70) key="${key}"`);
    }
  });
}

if (!findings.length) {
  console.log('📝 copy defects: metadata prose clean (hidden routes exempt from length).');
  process.exit(0);
}
console.log(`📝 copy defects: ${findings.length} finding(s)`);
findings.forEach((f) => console.log(`   ${f}`));
process.exit(1);
