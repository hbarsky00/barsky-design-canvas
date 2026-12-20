/**
 * Run every route sweep in this repo against dist/, on a server this script
 * owns, and report one table.
 *
 *   npm run check:sweeps            # the standing set
 *   npm run check:sweeps -- dom     # one sweep by name
 *
 * WHY THIS FILE EXISTS
 *
 * Four of the six sweeps below -- dom, occlusion, text-spacing and
 * reduced-motion -- were written as one-off instruments, run once by the run
 * that wrote them, and then wired into nothing. A checker that no command
 * invokes is not a gate: it is a file that agrees with whatever the code did
 * last. `package.json` knew about `sweep-a11y` and no other.
 *
 * It also owns the server. Every sweep assumes something is already answering
 * on :4197, which meant each run either started one by hand or inherited a
 * stray one from a previous run -- and an inherited server is a server nobody
 * has checked is serving THIS build. `_srv.mjs` reads from disk per request,
 * so a server rooted in this repo is always fresh; one rooted somewhere else
 * is not, and nothing checked which it was. Here the server is started, probed
 * against the hash in dist/index.html, and killed at the end.
 *
 * Exit 1 if any sweep exits non-zero, so one command can gate the set.
 */
import { spawn } from 'child_process';
import { readFileSync, existsSync } from 'fs';

const PORT = 4197;
const BASE = `http://127.0.0.1:${PORT}`;

const SWEEPS = [
  ['a11y @375', 'sweep-a11y.mjs', ['375']],
  ['a11y @768', 'sweep-a11y.mjs', ['768']],
  ['a11y @1440', 'sweep-a11y.mjs', ['1440']],
  ['dom @768', 'sweep-dom.mjs', ['768']],
  ['occlusion @375', 'sweep-occlusion.mjs', ['375']],
  ['text-spacing @375', 'sweep-text-spacing.mjs', ['375']],
  ['reduced-motion @375', 'sweep-reduced-motion.mjs', ['375']],
  ['focus-visible @1440', 'sweep-focus-visible.mjs', ['1440']],
  ['focus-visible @375', 'sweep-focus-visible.mjs', ['375']],
  ['focus-obscured @375', 'sweep-focus-obscured.mjs', ['375']],
  ['focus-obscured @1440', 'sweep-focus-obscured.mjs', ['1440']],
];

const only = process.argv[2];
const set = only ? SWEEPS.filter(([name]) => name.includes(only)) : SWEEPS;
if (!set.length) {
  console.error(`✗ no sweep matches "${only}". Names: ${SWEEPS.map((s) => s[0]).join(', ')}`);
  process.exit(1);
}

if (!existsSync('dist/index.html')) {
  console.error('✗ sweeps: dist/index.html missing — run npm run build first.');
  process.exit(1);
}

const srv = spawn('node', ['scripts/_srv.mjs'], { stdio: 'ignore' });
const stop = () => { try { srv.kill(); } catch { /* already gone */ } };
process.on('exit', stop);
process.on('SIGINT', () => { stop(); process.exit(130); });

// Wait for whichever server answers -- ours, or a stray one that already held
// the port -- then prove it is serving the build sitting in dist right now.
let served = '';
const wanted = (readFileSync('dist/index.html', 'utf8').match(/index-[A-Za-z0-9_-]+\.js/) || [''])[0];
for (let i = 0; i < 40; i++) {
  try {
    served = ((await (await fetch(BASE + '/')).text()).match(/index-[A-Za-z0-9_-]+\.js/) || [''])[0];
    if (served) break;
  } catch { /* not up yet */ }
  await new Promise((r) => setTimeout(r, 250));
}
if (!served) { console.error(`✗ sweeps: nothing answered on ${BASE}`); stop(); process.exit(1); }
if (served !== wanted) {
  console.error(`✗ sweeps: ${BASE} is serving ${served}, dist/index.html has ${wanted}.`);
  console.error('  A stale server already holds the port. Kill it (lsof -ti:4197) and re-run.');
  stop();
  process.exit(1);
}
console.log(`server on ${PORT} serving ${served}\n`);

const results = [];
for (const [name, file, args] of set) {
  const code = await new Promise((resolve) => {
    const p = spawn('node', [`scripts/${file}`, ...args], { stdio: ['ignore', 'pipe', 'inherit'] });
    let tail = '';
    p.stdout.on('data', (d) => { tail = (tail + d).split('\n').slice(-6).join('\n'); });
    p.on('close', (c) => { results.push([name, c, tail.trim().split('\n').pop() || '']); resolve(c); });
  });
  console.log(`${code === 0 ? '✓' : '✗'} ${name}`);
}

stop();
console.log('\n── sweeps ──');
for (const [name, code, last] of results) {
  console.log(`${code === 0 ? '✓' : '✗'} ${name.padEnd(22)} ${last}`);
}
const failed = results.filter(([, c]) => c !== 0);
console.log(failed.length ? `\n✗ ${failed.length} sweep(s) failed` : '\n✓ all sweeps clean');
process.exit(failed.length ? 1 : 0);
