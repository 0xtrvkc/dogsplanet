// Does a world use models from another one? In a new theme every model is made new (docs/worlds.md). node tools/dev/reuse.mjs <world> [pairs]
// It looks at four things and ends with an error if the first three find something:
//   1. files taken from another world's folder, and plants still drawn with the pictures of Christmas
//   2. shapes: obstacles, presents, treats and the living ones, part by part, in whatever colour, size or name
//   3. code: drawing code with the same numbers as in another world
//   4. the same idea twice, by name (a gong here and a gong there). A person has to look at those: zoo(0, ['gong']) in /?bot
// It can't see a model that was rebuilt with other numbers but looks the same. Only pictures side by side show that.
import { build } from 'esbuild'; import { pathToFileURL } from 'node:url'; import { mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs'; import { join } from 'node:path'; import { tmpdir } from 'node:os'; import { gzipSync } from 'node:zlib';
import { WORLDS, swap } from '../worlds.mjs';
const [id, all] = process.argv.slice(2), ids = WORLDS.map(w => w.id); if (!ids.includes(id)) { console.error(`Which world? ${ids.join(', ')}`); process.exit(2); }
const older = ids.slice(0, ids.indexOf(id)); if (!older.length) { console.log(`${id} was the first world, so there is nothing it could have taken.`); process.exit(0); }
let found = 0; const say = (bad, ...l) => { if (bad) found++; console.log(bad ? 'REUSED' : 'look  ', ...l); };
globalThis.self = globalThis; globalThis.PHONE = false; const dir = mkdtempSync(join(tmpdir(), 'reuse'));

// ---------- shapes ----------
const gz = { name: 'gz', setup(b) { b.onLoad({ filter: /\.bin$/ }, a => ({ contents: gzipSync(readFileSync(a.path)), loader: 'base64' })); } }; // sculpted bodies, packed as build.mjs packs them
/** Builds everything a world has and writes down every part of every model as a box: where it is and how large. */
async function models(world) {
  const out = join(dir, world + '.mjs'); globalThis.WORLD_ID = world;
  await build({ stdin: { contents: `export { PLACES, mapData } from './src/place.js'; export { SHAPES, obstacleData } from './src/thing.js'; export { WORLD } from './src/worlds/index.js'; export { cast } from './src/worlds/cast.js'; export { leaves } from './src/worlds/leaves.js'; export { Builder } from './src/builder.js'; export { Garden } from './src/garden.js';`, resolveDir: process.cwd() }, bundle: true, format: 'esm', outfile: out, logLevel: 'error', plugins: [swap(world), gz], loader: { '.webp': 'dataurl' } });
  const { PLACES, mapData, SHAPES, obstacleData, WORLD, cast, leaves, Builder, Garden } = await import(pathToFileURL(out)), list = {}, pics = {}, skipped = []; let now = null, where = '';
  const { add } = Builder.prototype, { strip, pine, holly } = Garden.prototype;
  Builder.prototype.add = function (...a) { const n = this.parts.length, m = this.glow.length; add.apply(this, a); const g = this.parts[n] || this.glow[m]; if (now && g) { g.computeBoundingBox(); const { min: p, max: q } = g.boundingBox; now.push([p.x, p.y, p.z, q.x, q.y, q.z]); } return this; };
  const use = k => { (pics[k] ||= new Set()).add(where); }; Garden.prototype.strip = function (pic, ...a) { use(pic); return strip.call(this, pic, ...a); };
  Garden.prototype.pine = function (...a) { use('the whole Christmas tree'); return pine.apply(this, a); }; Garden.prototype.holly = function (...a) { use('the whole holly bush'); return holly.apply(this, a); };
  const record = (name, f) => { now = []; where = name; try { f(); } catch (e) { skipped.push(`${name} (${e.message})`); now = null; return; } if (now.length > 2) list[name] = normal(now); now = null; };
  for (const k in SHAPES) for (let v = 0; v < SHAPES[k]; v++) record(`${k}:${v}`, () => obstacleData(k, v));
  for (const k in WORLD.powers) record('present ' + k, () => WORLD.powerShape(k, new Builder(1)));
  for (const k in WORLD.giants) record('giant ' + k, () => WORLD.giants[k](new Builder(3)));
  record('treat', () => WORLD.treatShape(new Builder(2), 0)); for (const k of ['snowball', 'present', 'cloud']) record('ending ' + k, () => { const b = new Builder(7); WORLD.endShape(k, b, new Garden(b)); });
  for (const k in cast) if (/^make/.test(k) && k !== 'makePlanet') record(k, () => cast[k]('Choky')); for (const [k, [make]] of Object.entries(cast.animals || {})) record('living ' + k, () => make());
  for (const M of PLACES) for (let v = 0; v < 3; v++) { where = M.id; mapData(M, v); }
  return { list, pics, skipped, drawn: Object.keys(leaves), names: new Set(Object.keys(WORLD.obstacles)) };
}
/** Any size and any spot on the road: the middle at 0, the floor at 0, the largest side 1. */
function normal(l) { const lo = [0, 1, 2].map(k => Math.min(...l.map(b => b[k]))), hi = [3, 4, 5].map(k => Math.max(...l.map(b => b[k]))), s = Math.max(...hi.map((v, k) => v - lo[k])) || 1, mid = [(lo[0] + hi[0]) / 2, lo[1], (lo[2] + hi[2]) / 2]; return l.map(b => b.map((v, k) => (v - mid[k % 3]) / s)); }
/** How much of the smaller model stands in the other one, 0 to 1. */
function same(A, B) { if (A.length > B.length) [A, B] = [B, A]; const left = B.slice(); let n = 0; for (const a of A) { const i = left.findIndex(b => a.every((v, k) => Math.abs(v - b[k]) < .025)); if (i >= 0) { left.splice(i, 1); n++; } } return n / B.length; }

// ---------- code ----------
const NOT = /^(words|gluta|songs|page|letters|index)\.js$/, RUN = 14, NUMBERS = 9;
/** Words and numbers of a file. Colours are all the same here, so painting something differently doesn't hide it. */
function tokens(s) { const l = []; let line = 1; for (const m of s.matchAll(/\n|\/\/[^\n]*|\/\*[\s\S]*?\*\/|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|0x[\da-f]+|\d*\.?\d+|[A-Za-z_$][\w$]*|[^\s\w]/gi)) { const t = m[0]; if (t === '\n') line++; else if (!/^\/[/*]/.test(t)) l.push([/^0x/i.test(t) || /^[A-Z]{2,}$/.test(t) ? 'COLOUR' : t, line]); if (t !== '\n') line += t.split('\n').length - 1; } return l; }
const files = w => readdirSync(`src/worlds/${w}`).filter(f => f.endsWith('.js') && !NOT.test(f)).map(f => { const s = readFileSync(`src/worlds/${w}/${f}`, 'utf8'); return { f: `${w}/${f}`, s, t: tokens(s) }; }), key = (t, i) => t.slice(i, i + RUN).map(x => x[0]).join(' ');
/** What a line belongs to: the last function or obstacle that began before it. */
const owner = (s, line) => { let name = '?'; s.split('\n').slice(0, line).forEach(l => { const m = l.match(/^(?:export )?(?:const|function) (\w+)/) || l.match(/^\s*(\w+)(?:: \{ (?:name|kind|sky)|\(c,)/); if (m) name = m[1]; }); return name; };

try {
  const mine = await models(id);
  for (const { f, s } of files(id)) for (const m of s.matchAll(/from '(\.\.\/\w+\/[^']+)'/g)) if (ids.some(w => m[1].startsWith(`../${w}/`))) say(true, `${f} takes ${m[1]}`);
  for (const [k, at] of Object.entries(mine.pics)) if (!mine.drawn.includes(k)) say(true, `plant "${k}" is still the Christmas picture, in`, [...at].join(', '));
  if (mine.skipped.length) console.log('Could not be built here, look at them yourself:', mine.skipped.join(', '));
  for (const w of older) {
    const theirs = await models(w);
    for (const [k, A] of Object.entries(mine.list)) for (const [q, B] of Object.entries(theirs.list)) { const n = same(A, B); if (n >= .6 || all && n > .3) say(n >= .6, `${k} has ${Math.round(n * 100)}% of its parts in common with ${w} ${q}`); }
    const book = new Map(), old = files(w); for (const o of old) for (let i = 0; i + RUN <= o.t.length; i++) book.set(key(o.t, i), [o, i]);
    for (const { f, s, t } of files(id)) for (let i = 0; i + RUN <= t.length; i++) { const hit = book.get(key(t, i)); if (!hit) continue; const [o, j] = hit; let n = RUN; while (t[i + n] && t[i + n][0] === o.t[j + n]?.[0]) n++; const nums = t.slice(i, i + n).filter(x => /^\d*\.\d+$/.test(x[0])).length; if (nums >= NUMBERS) say(true, `src/worlds/${f}:${t[i + (n >> 1)][1]} ${owner(s, t[i + (n >> 1)][1])} is drawn like src/worlds/${o.f}:${o.t[j + (n >> 1)][1]} ${owner(o.s, o.t[j + (n >> 1)][1])} (${nums} numbers in a row)`); i += n - 1; }
    for (const k of mine.names) if (theirs.names.has(k)) say(false, `"${k}" is an obstacle in ${w} too. Do they look alike?`);
  }
} finally { rmSync(dir, { recursive: true, force: true }); }
console.log(found ? `${found} found. Make them new.` : `${id} has no model of an older world, as far as numbers can tell.`); process.exit(found ? 1 : 0);
