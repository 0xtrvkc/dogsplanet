// What every place in Lullwood starts from: pictures for the path and the forest floor, the edge of the path, and the trees far away.
import { land } from '../../land.js';
import { blot, fill, HANG } from '../../parts.js';
import { SIDES, rnd, few, dot, fern, meadow, copse, boulder, toadstool, MOSS, ROCK } from './kit.js';
const { sin, cos } = Math;
export { land, blot, fill, HANG };
/** Once for each side: s is -1 or 1, k is 0 or 1. */
export const both = f => SIDES.forEach((s, k) => f(s, k));
export const over = (...f) => c => f.forEach(g => g(c));
/** The forest floor: one colour with soft spots of others. */
export const floor = (a, cols, n = 80) => c => { fill(c, 512, 512, a); blot(c, 512, 512, cols, n, 18, 96, .75); };
/** A path that is walked in dreams only: soft in the middle, moss coming in from both sides. */
export const path = (a, cols, moss) => c => { floor(a, cols, 70)(c); for (let i = 0; i < 74; i++) { const s = i % 2, x = s ? 512 - Math.random() ** 2 * 84 : Math.random() ** 2 * 84, y = Math.random() * 512, r = 12 + Math.random() * 34; for (const d of [-512, 0, 512]) { const g = c.createRadialGradient(x, y + d, 0, x, y + d, r); g.addColorStop(0, moss); g.addColorStop(.6, moss + 'b0'); g.addColorStop(1, moss + '00'); c.fillStyle = g; c.fillRect(x - r, y + d - r, r * 2, r * 2); } } };
/** Petals, leaves or scales that lie about. They go on over the edge. */
export const strewn = (cols, n, s, k = .55) => c => { for (let i = 0; i < n; i++) { const x = Math.random() * 512, y = Math.random() * 512, a = Math.random() * 6.3, r = s * (.6 + Math.random() * .7); c.fillStyle = cols[i % cols.length]; for (const dx of [-512, 0, 512]) for (const dy of [-512, 0, 512]) { if (x + dx < -r || x + dx > 512 + r || y + dy < -r || y + dy > 512 + r) continue; c.beginPath(); c.ellipse(x + dx, y + dy, r, r * k, a, 0, 7); c.fill(); } } };
/** Two rows of flat stones between the lanes, sunk into the path, so that the three lanes can be seen. */
export const steps = (col, dark) => c => { for (const x of [174, 338]) for (let i = 0; i < 6; i++) { const y = 42 + i * 85.33, r = 15 + (i * 7 + x) % 5; c.fillStyle = dark; c.beginPath(); c.ellipse(x + 2, y + 3, r + 2, r * .8 + 2, i, 0, 7); c.fill(); c.fillStyle = col; c.beginPath(); c.ellipse(x, y, r, r * .8, i, 0, 7); c.fill(); } };
/** The edge of the path: mossy stones, ferns, grass and wild flowers. o.stone, o.moss, o.fern, o.grass: colours; o.caps: toadstools of these colours. */
export function edge(b, G, o = {}) {
  const n = few(12, 20), F = o.fern ?? 0x9ad07a, W = o.grass ?? 0xb4d488; both((s, k) => {
    for (let i = 0; i < n; i++) { const z = -15 + (i + b.r()) * 30 / n, r = .22 + b.r() * .2; dot(b, i % 3 ? o.moss ?? MOSS : o.stone ?? ROCK, [s * (4.15 + b.r() * .25), .02, z], [r * 1.2, r * .75, r * 1.35], [0, i, 0], { m: i % 3 ? 'felt' : 'rock' }); }
    for (let i = 0; i < few(5, 9); i++) { const z = -14 + (i + b.r() * .7) * 29 / few(5, 9), x = s * rnd(b, 4.9, 6.3); if (F && i % 2) fern(G, x, z, .8 + b.r() * .5, land(x, z), F); else meadow(b, G, x, z, land(x, z), few(2, 4), .5, W); }
    if (o.caps) for (let i = 0; i < few(2, 4); i++) { const z = -12 + i * 25 / few(2, 4) + k * 3, x = s * (4.75 + b.r() * .5); toadstool(b, x, land(x, z), z, .3 + b.r() * .3, o.caps[(i + k) % o.caps.length]); toadstool(b, x + .34 * s, land(x, z), z + .3, .22 + b.r() * .12, o.caps[(i + k) % o.caps.length]); }
    // the undergrowth between the path and the woods: bushes, stones, big ferns, and flowers in drifts
    if (o.wild !== 0) for (let i = 0; i < few(9, 18); i++) { const z = -14.5 + (i + b.r() * .8) * 29 / few(9, 18), x = s * rnd(b, 6.6, o.deep ?? 19), y = land(x, z), q = i % 5; if (q === 0) bush(b, G, x, y, z, .7 + b.r() * .8, o.bush ?? o.moss ?? MOSS, W); else if (q === 2) boulder(b, x, y, z, .5 + b.r() * .9, o.stone ?? ROCK, o.moss ?? MOSS); else if (q === 3 && F) fern(G, x, z, 1.5 + b.r() * .9, y, F); else meadow(b, G, x, z, y, few(3, 6), 1.3, W); }
  });
}
/** A bush: two or three clumps of leaves, with a few blossoms if there is a colour for them. */
export function bush(b, G, x, y, z, r, c, tint, bloom) { for (let i = 0; i < few(2, 3); i++) { const a = i * 2.4 + x, s = r * (1 - i * .2), m = [x + cos(a) * r * .5 * i, y + s * .45, z + sin(a) * r * .5 * i]; dot(b, c, m, [s, s * .8, s], [0, a, 0], { dirt: .5 }); for (let j = 0; j < few(4, 7); j++) { const e = j * 2.4, h = (j + .5) / few(4, 7); G.card('holly', [m[0] + cos(e) * s * .8, m[1] + h * s * .8, m[2] + sin(e) * s * .8], s * 1.15, [-h * .9, Math.PI / 2 - e, j], tint, .8 + h * .3); if (bloom) G.card('flower', [m[0] + cos(e + 1) * s * .92, m[1] + h * s * .8, m[2] + sin(e + 1) * s * .92], s * .34, [-h * .9, Math.PI / 2 - e - 1, j], bloom, 1.1); } } }
/** The trees behind everything. leaf and tint may be lists. */
export function woods(b, G, x0, x1, n, h, leaf, tint, o = {}) { const L = [].concat(leaf), I = [].concat(tint); both(s => { for (let i = 0; i < n; i++) { const x = s * rnd(b, x0, x1), z = -15 + (i + b.r()) * 30 / n; copse(b, G, x, z, h * (.75 + b.r() * .5), L[i % L.length], I[i % I.length], { y: land(x, z, o.hills ?? 1) - .3, ...o }); } }); }
export { boulder };
