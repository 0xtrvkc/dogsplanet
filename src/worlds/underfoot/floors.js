// The floors of Underfoot, painted dot by dot: 512 dots are 7.9 metres across, and the picture repeats every 7.5 metres along the road. Calm on purpose: he runs on them for a long time.
import { blot, fill } from '../../parts.js';
const S = 512, { random, floor, sin, PI } = Math;
/** Draws f three times, so that nothing breaks where the picture starts again. */
const loop = (c, f) => { for (const d of [-S, 0, S]) { c.save(); c.translate(0, d); f(); c.restore(); } };
const line = (c, col, w, ...q) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); q.forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](x, y)); c.stroke(); };
/** Fine threads, both ways. */
const threads = (c, a, b) => { for (let i = 0; i < S; i += 4) { c.fillStyle = a; c.fillRect(i, 0, 1.5, S); c.fillStyle = b; c.fillRect(0, i + 1, S, 1.5); } };
/** A plain floor with soft clouds in it. */
export const plain = (base, spots, n = 40, a = .5) => c => { fill(c, S, S, base); blot(c, S, S, spots, n, 30, 130, a); };
/** Boards along the road. */
export const boards = (cols, gap, n = 4, grain = 'rgba(30,18,10,.16)') => c => { const w = S / n; for (let i = 0; i < n; i++) { c.fillStyle = cols[i % cols.length]; c.fillRect(i * w, 0, w, S); for (let k = 0; k < 11; k++) { const x = i * w + 7 + random() * (w - 14), q = (random() - .5) * 9; c.strokeStyle = grain; c.lineWidth = 1 + random() * 2; c.beginPath(); for (let y = 0; y <= S; y += 32) c[y ? 'lineTo' : 'moveTo'](x + q * sin(y / S * 2 * PI), y); c.stroke(); } } for (let i = 0; i < n; i++) { line(c, gap, 5, [i * w, 0], [i * w, S]); line(c, gap, 4, [i * w, (i * 211) % S], [i * w + w, (i * 211) % S]); } };
/** A woven runner with a border: he runs down the middle of the table. */
export const runner = (base, spots, band, hem) => c => { plain(base, spots, 30, .4)(c); threads(c, 'rgba(255,255,255,.055)', 'rgba(20,20,40,.07)'); for (const x of [0, S]) { const e = x ? -1 : 1; c.fillStyle = hem; c.fillRect(x ? S - 20 : 0, 0, 20, S); c.fillStyle = band; c.fillRect(x + e * 34 - 5, 0, 10, S); loop(c, () => { for (let i = 0; i < 8; i++) { c.save(); c.translate(x + e * 62, i * 64 + 32); c.rotate(PI / 4); c.fillRect(-9, -9, 18, 18); c.restore(); } }); } };
/** Cut stone with small chips of other stones. */
export const chips = (base, spots, cols) => c => { plain(base, spots, 26, .35)(c); loop(c, () => { for (let i = 0; i < 190; i++) { const x = (i * 197.3) % S, y = (i * 91.7) % S, r = 3 + (i * 7) % 8; c.fillStyle = cols[i % cols.length]; c.globalAlpha = .55; c.beginPath(); for (let k = 0; k < 5; k++) { const a = k * 1.257 + i, q = r * (.7 + ((i * k) % 5) * .12); c[k ? 'lineTo' : 'moveTo'](x + Math.cos(a) * q, y + sin(a) * q * .8); } c.fill(); } c.globalAlpha = 1; }); };
/** Large slabs, each a little different. */
export const slabs = (cols, joint, spots) => c => { const h = S / 2; for (let j = 0; j < 2; j++) for (let i = -1; i < 3; i++) { c.fillStyle = cols[(i + j * 2 + 4) % cols.length]; c.fillRect(i * 204 + j * 102, j * h, 204, h); } blot(c, S, S, spots, 40, 14, 80, .4); for (let j = 0; j < 2; j++) { line(c, joint, 6, [0, j * h + 3], [S, j * h + 3]); for (let i = 0; i < 4; i++) line(c, joint, 6, [i * 204 + j * 102, j * h], [i * 204 + j * 102, j * h + h]); } };
/** Small square stones in a few shades of one colour. */
export const mosaic = (cols, joint, n = 8) => c => { fill(c, S, S, joint); const w = S / n; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { c.fillStyle = cols[(i * 5 + j * 3 + i * j) % cols.length]; c.fillRect(i * w + 2.5, j * w + 2.5, w - 5, w - 5); } };
/** The big soft checks of a picnic blanket. */
export const checks = (base, stripe, n = 3) => c => { fill(c, S, S, base); const w = S / n / 2; c.fillStyle = stripe; c.globalAlpha = .34; for (let i = 0; i < n; i++) { c.fillRect(i * w * 2 + w / 2, 0, w, S); c.fillRect(0, i * w * 2, S, w); } c.globalAlpha = 1; threads(c, 'rgba(255,255,255,.07)', 'rgba(10,20,40,.08)'); };
/** A tape measure. The numbers stand along the edges. */
export const measure = (base, ink, spots) => c => { plain(base, spots, 20, .3)(c); c.fillStyle = ink; loop(c, () => { for (let i = 0; i < 20; i++) { const y = i * S / 20, w = i % 10 === 0 ? 84 : i % 5 === 0 ? 58 : 30; c.fillRect(0, y, w, 5); c.fillRect(S - w, y, w, 5); } c.font = '700 58px Grandstander, sans-serif'; c.textAlign = 'center'; for (const [t, y] of [['7', 128], ['8', 384]]) for (const x of [112, S - 112]) { c.save(); c.translate(x, y); c.fillText(t, 0, 20); c.restore(); } }); };
/** Rubber that rolls: ribs across, worn along the lanes. */
export const belt = (base, rib, worn) => c => { fill(c, S, S, base); for (let i = 0; i < 16; i++) { c.fillStyle = rib; c.fillRect(0, i * 32, S, 5); } blot(c, S, S, [worn], 34, 24, 90, .35); };
/** Rough paper with old washes of paint on it. */
export const washes = (base, cols) => c => { fill(c, S, S, base); loop(c, () => { for (let i = 0; i < 11; i++) { const x = (i * 173) % S, y = (i * 277) % S, r = 60 + (i * 37) % 70; c.fillStyle = c.strokeStyle = cols[i % cols.length]; c.globalAlpha = .26; c.beginPath(); for (let k = 0; k <= 24; k++) { const a = k / 24 * 2 * PI, q = r * (1 + .12 * sin(a * 3 + i) + .06 * sin(a * 7 + i * 2)); c[k ? 'lineTo' : 'moveTo'](x + Math.cos(a) * q, y + sin(a) * q); } c.fill(); c.globalAlpha = .4; c.lineWidth = 4; c.stroke(); } c.globalAlpha = 1; }); };
/** Old concrete with oil on it and one painted line. */
export const oily = (base, spots, oil, paint) => c => { plain(base, spots, 60, .5)(c); blot(c, S, S, [oil], 9, 26, 70, .9); if (paint) { c.globalAlpha = .55; c.fillStyle = paint; c.fillRect(20, 0, 15, S); c.fillRect(S - 35, 0, 15, S); c.globalAlpha = 1; blot(c, S, S, [base], 16, 8, 26, .7); } };
/** The white keys of a piano, side by side along the road. */
export const ivory = (base, edge, spots) => c => { plain(base, spots, 24, .35)(c); for (const y of [0, S / 2]) { c.fillStyle = edge; c.fillRect(0, y, S, 7); c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(0, y + 7, S, 6); } };
/** Steel full of round holes. */
export const holes = (base, spots, hole) => c => { plain(base, spots, 30, .4)(c); for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { const x = i * 64 + (j % 2 ? 48 : 16), y = j * 64 + 32; c.fillStyle = 'rgba(255,255,255,.14)'; c.beginPath(); c.arc(x, y + 2, 12, 0, 7); c.fill(); c.fillStyle = hole; c.beginPath(); c.arc(x, y, 10.5, 0, 7); c.fill(); } };
/** The table of a pinball machine: arrows and rings that light up. */
export const playfield = (base, spots, a, d) => c => { plain(base, spots, 26, .6)(c); loop(c, () => { for (const [x, y] of [[104, 120], [256, 376], [408, 120]]) { c.fillStyle = a; c.beginPath(); c.moveTo(x, y - 52); c.lineTo(x + 34, y + 6); c.lineTo(x + 13, y + 6); c.lineTo(x + 13, y + 46); c.lineTo(x - 13, y + 46); c.lineTo(x - 13, y + 6); c.lineTo(x - 34, y + 6); c.fill(); } c.strokeStyle = d; c.lineWidth = 6; for (const [x, y] of [[104, 376], [408, 376], [256, 120]]) { c.beginPath(); c.arc(x, y, 34, 0, 7); c.stroke(); } }); c.fillStyle = d; c.fillRect(0, 0, 9, S); c.fillRect(S - 9, 0, 9, S); };
/** Thick carpet, seen from far too close. */
export const carpet = (base, cols, n = 1500) => c => { fill(c, S, S, base); blot(c, S, S, cols, 24, 40, 120, .5); loop(c, () => { c.lineCap = 'round'; for (let i = 0; i < n; i++) { const x = (i * 131.7) % S, y = (i * 57.3 + i * i * .013) % S, a = sin(i * 12.9) * 3; line(c, cols[i % cols.length], 3, [x, y], [x + Math.cos(a) * 11, y + sin(a) * 11]); } }); };
/** A desk mat with a stitched edge and a thin grid. */
export const mat = (base, spots, grid, hem) => c => { plain(base, spots, 26, .5)(c); for (let i = 1; i < 6; i++) { c.fillStyle = grid; c.fillRect(i * S / 6 - 1, 0, 2, S); c.fillRect(0, i * S / 6 - 1, S, 2); } c.fillStyle = hem; for (let i = 0; i < 16; i++) { c.fillRect(12, i * 32 + 6, 5, 20); c.fillRect(S - 17, i * 32 + 6, 5, 20); } };
