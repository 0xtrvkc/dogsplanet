// Is a world light enough? Weighs all its shapes, then plays through all its places without drawing every frame, and compares everything with the limits in docs/performance.md. Ends with an error if something is over.
// npm run build && node tools/dev/budget.mjs [phone|desk] [world] [shapes|run]     shapes only weighs, without a browser. run only plays. SEED=1 plays the same shuffle every time.
// It counts work and memory, which are the same on every machine. It can't say how fast a real phone is: for that, play five minutes on one and read the pause screen.
import { page, swap } from '../worlds.mjs';
import { build } from 'esbuild'; import { pathToFileURL } from 'node:url'; import { mkdtempSync, readFileSync, rmSync } from 'node:fs'; import { join } from 'node:path'; import { tmpdir } from 'node:os';
import { seeded } from './seed.mjs';
const [kind = 'phone', id = 'christmas', half] = process.argv.slice(2), phone = kind === 'phone', ids = [];
// A little above the heaviest that Christmas has, so that no theme gets heavier than the first one. MB are millions of bytes.
const MAX = phone ? { placeMB: 9.5, averageMB: 4.5, stretch: 56e3, obstacle: 7e3, obstaclesMB: 14, calls: 145, triangles: 650e3, shaders: 52, picturesMB: 105, shapesMB: 45 }
  : { placeMB: 21, averageMB: 8.5, stretch: 135e3, obstacle: 9.5e3, obstaclesMB: 15, calls: 190, triangles: 1.6e6, shaders: 62, picturesMB: 160, shapesMB: 80 };
let over = 0; const say = (what, is, max, unit = '', where = '') => { const bad = is > max; over += bad; console.log(bad ? 'OVER' : 'ok  ', what.padEnd(34), String(+is.toFixed(1)).padStart(9), 'of', String(max).padEnd(8), unit, where); };
const top = l => l.reduce((a, b) => b[1] > a[1] ? b : a);

// ---------- the shapes ----------
const dir = mkdtempSync(join(tmpdir(), 'budget')), out = join(dir, 'w.mjs'); globalThis.self = globalThis; globalThis.PHONE = phone; globalThis.WORLD_ID = id;
try {
  await build({ stdin: { contents: `export { PLACES, mapData } from './src/place.js'; export { SHAPES, obstacleData } from './src/thing.js'; export { WORLD } from './src/worlds/index.js';`, resolveDir: process.cwd() }, bundle: true, format: 'esm', outfile: out, logLevel: 'error', plugins: [swap(id)], loader: { '.webp': 'dataurl', '.bin': 'binary' } });
  const { PLACES, mapData, SHAPES, obstacleData, WORLD } = await import(pathToFileURL(out)); if (WORLD.id !== id) { console.error(`There is no world called ${id}`); process.exit(2); } ids.push(...PLACES.map(p => p.id));
  if (half !== 'run') {
  const weigh = d => { let bytes = 0, tris = 0; const go = o => { if (ArrayBuffer.isView(o)) bytes += o.byteLength; else if (o && typeof o === 'object') { if (o.ix) tris += o.ix.length / 3; Object.values(o).forEach(go); } }; go(d); return [bytes / 1e6, tris]; };
  const places = PLACES.map(M => [M.id, [0, 1, 2].map(v => weigh(mapData(M, v)))]), things = Object.keys(SHAPES).flatMap(k => Array.from({ length: SHAPES[k] }, (_, v) => [`${k}:${v}`, ...weigh(obstacleData(k, v))]));
  const mb = places.map(([k, l]) => [k, l.reduce((a, x) => a + x[0], 0)]), long = places.flatMap(([k, l]) => l.map((x, v) => [`${k} ${v}`, x[1]])), big = things.map(([k, , t]) => [k, t]);
  let t = top(mb); say('heaviest place', t[1], MAX.placeMB, 'MB', t[0]); say('average place', mb.reduce((a, x) => a + x[1], 0) / mb.length, MAX.averageMB, 'MB');
  t = top(long); say('most triangles in one stretch', t[1], MAX.stretch, '', t[0]); t = top(big); say('most triangles in one obstacle', t[1], MAX.obstacle, '', t[0]); say('all obstacles together', things.reduce((a, x) => a + x[1], 0), MAX.obstaclesMB, 'MB');
  }
} finally { rmSync(dir, { recursive: true, force: true }); }

// ---------- a run through every place ----------
/** Keeps count of what lies on the graphics card. */
function countMemory() {
  const G = WebGL2RenderingContext.prototype, live = new Map(), at = {}; let unit = 0; const SIZE = { 0x8229: 1, 0x822b: 2, 0x881a: 8, 0x8814: 16 }, dot = f => SIZE[f] || 4, cube = t => t >= 0x8515 && t <= 0x851a ? 0x8513 : t;
  const after = (f, g) => { const was = G[f]; G[f] = function (...a) { const r = was.apply(this, a); g(a); return r; }; };
  after('bindBuffer', a => at['b' + a[0]] = a[1]); after('activeTexture', a => unit = a[0]); after('bindTexture', a => at['t' + unit + a[0]] = a[1]);
  after('bufferData', a => { const o = at['b' + a[0]]; if (o) live.set(o, ['shapes', typeof a[1] === 'number' ? a[1] : a[4] ? a[4] * a[1].BYTES_PER_ELEMENT : a[1]?.byteLength || 0]); });
  after('texStorage2D', ([t, levels, f, w, h]) => { let n = 0; for (let i = 0; i < levels; i++) n += Math.max(1, w >> i) * Math.max(1, h >> i) * dot(f); live.set(at['t' + unit + t], ['pictures', n * (t === 0x8513 ? 6 : 1)]); });
  after('texStorage3D', a => live.set(at['t' + unit + a[0]], ['pictures', a[3] * a[4] * a[5] * dot(a[2])]));
  after('texImage2D', a => { if (a.length < 9) return; const o = at['t' + unit + cube(a[0])], more = a[1] || a[0] !== cube(a[0]); live.set(o, ['pictures', (more ? live.get(o)?.[1] || 0 : 0) + a[3] * a[4] * dot(a[2])]); });
  for (const f of ['deleteBuffer', 'deleteTexture']) after(f, a => live.delete(a[0]));
  window.held = () => { const n = { shapes: 0, pictures: 0 }; for (const [k, v] of live.values()) n[k] += v / 1e6; return n; };
}
/** Runs to the next place and draws now and then. The background worker needs real time, so it waits a moment between steps. */
async function nextPlace(begin) {
  const A = __choky, I = A.renderer.info; if (begin) { window.__manual = true; A.start(); } const from = A.S.legs.at(-1).from, seen = {}; I.autoReset = false; const wait = ms => new Promise(r => setTimeout(r, ms));
  for (let k = 0; k < 5000 && A.S.legs.at(-1).from === from; k++) {
    const S = A.S; Object.assign(S, { hearts: 3, inv: 1, v: 32, nextEvent: 1e9 }); const row = S.rows.find(r => r.d > S.D + .8); if (row) S.lane = row.safe; A.advance(1 / 30); while (A.chores.length) A.chores.shift()(); if (k % 6 === 0) await wait(4);
    if (k % 50 === 0) { I.reset(); A.render(); const at = seen[[...S.legs].reverse().find(l => l.from <= S.D)?.M.id] ||= [0, 0]; at[0] = Math.max(at[0], I.render.calls); at[1] = Math.max(at[1], I.render.triangles); }
  }
  await wait(600); A.render(); I.autoReset = true; return { seen, ...held(), shaders: I.programs.length };
}
const end = () => { console.log(over ? `${over} over the limit.` : `${id} is within every limit for a ${phone ? 'phone' : 'computer'}${half ? ` (only ${half})` : ''}.`); process.exit(over ? 1 : 0); };
if (half === 'shapes') end();
const { chromium } = await import('./chrome.mjs'); // only here, so that weighing works without Playwright
const b = await chromium.launch(), p = await (await b.newContext(phone ? { viewport: { width: 393, height: 852 }, hasTouch: true, isMobile: true } : { viewport: { width: 1280, height: 720 } })).newPage(), errors = []; p.on('pageerror', e => errors.push(e.message));
try {
  await p.route('**/*', r => r.request().url().startsWith('http://x.test') ? r.fulfill({ contentType: 'text/html', body: readFileSync(page(id), 'utf8') + `<script>${readFileSync('test/bot.js', 'utf8')}</script>` }) : r.abort());
  await seeded(p); await p.addInitScript(countMemory); await p.addInitScript(w => localStorage.setItem('choky.world', JSON.stringify(w)), id);
  await p.goto('http://x.test/?bot'); await p.waitForFunction(() => document.getElementById('run').textContent === 'Run!' && window.__choky, null, { timeout: 90000 });
  const legs = []; for (let i = 0; i < ids.length + 2; i++) legs.push(await p.evaluate(nextPlace, !i)); const all = {}; for (const l of legs) for (const [k, [c, t]] of Object.entries(l.seen)) { const a = all[k] ||= [0, 0]; a[0] = Math.max(a[0], c); a[1] = Math.max(a[1], t); }
  const most = i => top(Object.entries(all).map(([k, v]) => [k, v[i]])), peak = k => Math.max(...legs.map(l => l[k])); let t = most(0); say('most drawings in one frame', t[1], MAX.calls, '', t[0]); t = most(1); say('most triangles in one frame', t[1], MAX.triangles, '', t[0]);
  say('kinds of material (shaders)', peak('shaders'), MAX.shaders); say('pictures on the graphics card', peak('pictures'), MAX.picturesMB, 'MB'); say('shapes on the graphics card', peak('shapes'), MAX.shapesMB, 'MB');
  // Memory has to stay level, however many places go by.
  const mid = legs.slice(3, 8), end = legs.slice(-5), mean = (l, k) => l.reduce((a, x) => a + x[k], 0) / l.length; say('pictures that stay behind', mean(end, 'pictures') - mean(mid, 'pictures'), 3, 'MB'); say('shapes that stay behind', mean(end, 'shapes') - mean(mid, 'shapes'), 10, 'MB');
  const missed = ids.filter(k => !all[k]); if (missed.length) console.log('Not seen in this run:', missed.join(', ')); if (errors.length) { over++; console.log('Errors:', [...new Set(errors)].join('\n')); }
} finally { await b.close(); }
end();
