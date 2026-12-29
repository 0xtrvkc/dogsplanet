// Do the sixteen places of a world look good next to each other? Photographs every place on a phone screen, without dog and obstacles, and checks the rules in docs/worlds.md: calm road and sky, half night and half day, and no two places alike.
// npm run build && node tools/dev/looks.mjs <world> [sheet.jpg]
// The sheet shows all places in colour and, below, in grey. Look at it: numbers find what is too bright or too much alike, but not what is beautiful or whether it still looks like the theme.
import { readFileSync, writeFileSync } from 'node:fs'; import { chromium } from './chrome.mjs'; import { page } from '../worlds.mjs';
const [id = 'christmas', sheet = `looks-${id}.jpg`] = process.argv.slice(2), file = page(id);
// Brightness is L*, the way eyes see it: 0 is black, 100 is white. The limits lie round Lullwood of 29 December 2026, which was calm enough after its first version had been too bright.
const MAX = { dayRoad: [40, 65], nightRoad: [28, 50], daySky: 78, nightSky: 50, white: 4, alike: .3, pair: .78 };
let over = 0; const say = (bad, ...l) => { over += bad ? 1 : 0; console.log(bad ? 'CHANGE' : 'ok    ', ...l); };

/** In the page: one place as a picture and as numbers. The game shows its picture only for a moment, so it is read right after drawing. */
async function shoot(i) {
  const A = window.__choky, wait = ms => new Promise(r => setTimeout(r, ms)), clear = () => { for (const e of A.ents) (e.o.root || e.o).visible = false; A.treats.length = 0; A.hero.root.visible = false; };
  look(i, 4, { nextRow: 1e9, nextPower: 1e9, pawD: 1e9 }); for (let k = 0; k < 8; k++) { while (A.chores.length) A.chores.shift()(); await wait(50); } A.advance(1 / 600); clear(); A.render();
  const W = 196, H = 426, c = Object.assign(document.createElement('canvas'), { width: W, height: H }), x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(A.renderer.domElement, 0, 0, W, H); const d = x.getImageData(0, 0, W, H).data;
  const at = (X, z) => { const v = A.cam.position.clone().set(X, 0, z).project(A.cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; }, road = new Path2D(); [[-3, -2], [3, -2], [3, -24], [-3, -24]].forEach((p, k) => road[k ? 'lineTo' : 'moveTo'](...at(...p)));
  const lin = v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4, n = { road: [0, 0], sky: [0, 0] }, small = new Float64Array(20 * 43), many = new Float64Array(20 * 43); let white = 0;
  for (let y = 0; y < H; y++) for (let X = 0; X < W; X++) { const k = (y * W + X) * 4, Y = .2126 * lin(d[k]) + .7152 * lin(d[k + 1]) + .0722 * lin(d[k + 2]), L = Y > .008856 ? 116 * Math.cbrt(Y) - 16 : 903.3 * Y; if (L > 95) white++; if (y < H / 5) { n.sky[0] += L; n.sky[1]++; } if (x.isPointInPath(road, X, y)) { n.road[0] += L; n.road[1]++; } const q = Math.floor(y / 10) * 20 + Math.floor(X / 9.8); if (q < small.length) { small[q] += L; many[q]++; } }
  return { id: A.PLACES[i].id, night: A.PLACES[i].night >= .5, road: n.road[0] / n.road[1], sky: n.sky[0] / n.sky[1], white: white / W / H * 100, grey: [...small].map((v, k) => v / many[k]), pic: c.toDataURL('image/jpeg', .85) };
}

const b = await chromium.launch(), l = [];
try {
  const html = readFileSync(file, 'utf8') + `<script>${readFileSync('test/bot.js', 'utf8')}</script>`;
  // Three at a time, each with its share of the places.
  const some = async part => { const p = await (await b.newContext({ viewport: { width: 393, height: 852 }, hasTouch: true, isMobile: true })).newPage(); p.on('pageerror', e => { over++; console.log('ERROR', e.message); }); await p.route('**/*', r => r.request().url().startsWith('http://x.test') ? r.fulfill({ contentType: 'text/html', body: html }) : r.abort()); await p.goto('http://x.test/?bot'); await p.waitForFunction(() => document.getElementById('run').textContent === 'Run!' && window.__choky, null, { timeout: 120000 }); const n = await p.evaluate(() => __choky.PLACES.length); for (let i = part; i < n; i += 3) l[i] = await p.evaluate(shoot, i); await p.close(); };
  await Promise.all([0, 1, 2].map(some));

  // ---------- calm ----------
  for (const p of l) {
    const [lo, hi] = p.night ? MAX.nightRoad : MAX.dayRoad, sky = p.night ? MAX.nightSky : MAX.daySky, bad = []; if (p.road < lo) bad.push(`road darker than ${lo}`); if (p.road > hi) bad.push(`road brighter than ${hi}`); if (p.sky > sky) bad.push(p.night ? `sky brighter than ${sky}, so it doesn't look like night` : `sky brighter than ${sky}`); if (p.white > MAX.white) bad.push(`more than ${MAX.white}% nearly white`);
    say(bad.length, p.id.padEnd(12), p.night ? 'night' : 'day  ', 'road', p.road.toFixed(0).padStart(3), ' sky', p.sky.toFixed(0).padStart(3), ' white', p.white.toFixed(1).padStart(4) + '%', bad.length ? '  ' + bad.join(', ') : '');
  }
  // ---------- half night, half day ----------
  const nights = l.filter(p => p.night).length; say(nights * 2 !== l.length, `${nights} places at night and ${l.length - nights} by day`);
  // ---------- different ----------
  // Two grey pictures are compared dot by dot, whatever their brightness. 1 is the same picture, 0 has nothing in common.
  const flat = p => { const m = p.grey.reduce((a, v) => a + v) / p.grey.length, s = Math.sqrt(p.grey.reduce((a, v) => a + (v - m) ** 2, 0)); return p.grey.map(v => (v - m) / s); }, g = l.map(flat), pairs = []; for (let i = 0; i < g.length; i++) for (let j = 0; j < i; j++) pairs.push([g[i].reduce((a, v, k) => a + v * g[j][k], 0), l[j].id, l[i].id]);
  const mean = pairs.reduce((a, p) => a + p[0], 0) / pairs.length; say(mean > MAX.alike, `alike on average: ${mean.toFixed(2)}, may be ${MAX.alike}`); for (const [v, a, z] of pairs.sort((a, b) => b[0] - a[0])) if (v > MAX.pair) say(true, `${a} and ${z} have nearly the same picture (${v.toFixed(2)})`);
  console.log('Most alike, look at them in the sheet:', pairs.slice(0, 5).map(([v, a, z]) => `${a} + ${z} ${v.toFixed(2)}`).join(', '));

  const s = await b.newPage({ viewport: { width: 8 * 150, height: Math.ceil(l.length / 8) * 2 * 346 + 20 } }), row = grey => `<div style="display:grid;grid-template-columns:repeat(8,150px);${grey ? 'filter:grayscale(1);margin-top:20px' : ''}">${l.map(p => `<figure style="margin:0;font:13px sans-serif;height:346px"><img src="${p.pic}" width="146"><br>${p.id}, ${p.night ? 'night' : 'day'}</figure>`).join('')}</div>`; await s.setContent(`<body style="margin:0;background:#fff">${row()}${row(1)}`); writeFileSync(sheet, await s.screenshot({ type: 'jpeg', quality: 85 }));
} finally { await b.close(); }
console.log(over ? `${over} to change. Look at ${sheet}.` : `${id} keeps the rules. Now look at ${sheet}.`); process.exit(over ? 1 : 0);
