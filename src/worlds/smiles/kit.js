// The box of parts for Land of Smiles: shophouses, neon, stilt houses, spirit houses, carts, jars, banana clumps and tangled cables. Everything else in this world is made from these.
// Real life in Thailand is the model, but no shop, brand or temple here is a real one, and there are no Buddha images, monks or royal signs anywhere.
import * as THREE from 'three';
import { PHONE } from '../../builder.js';
import { star5 } from '../../garden.js';
import { P, SIDES, V3, rnd, pick } from '../../parts.js';
import { LETTERS } from './letters.js';
export { P, SIDES, V3, rnd, pick, star5 };
export const TEAK = 0x8a5230, DARKWOOD = 0x5a3624, RED = 0xd2352c, GOLD = 0xffb81f, JADE = 0x2a9a6a, MARIGOLD = 0xffa01a, PINK = 0xff5a9c, AQUA = 0x2ab8c0, CREAM = 0xf8ecd2, TIN = 0x8c9ca4, CLAY = 0xb8623a, LEAF = 0x4a8a44, BAMBOO = 0xc8a85a, INK = 0x241c28, WALL = 0xe0cfae, SODA = 0xe01c30, STEEL = 0xc4ccd2;
/** Signs that shine in the night, and the small bulbs of a fair. */
export const NEON = [0xff3a6a, 0x2ae0ff, 0xffd23a, 0x5aff8a, 0xff7a2a, 0xc86aff], BULBS = [0xffe08a, 0xff6a5a, 0x6affb0, 0x6ac8ff], WARM = 0xffc070;
export const few = (a, b) => PHONE ? a : b, N = [0, 0, 0];
/** Places measured from p, turned by ry: across, up, towards the viewer. */
export const frame = (p, ry = 0) => { const c = Math.cos(ry), s = Math.sin(ry); return (u, v, e = 0) => [p[0] + u * c + e * s, p[1] + v, p[2] - u * s + e * c]; };

let BEAD, FLAT;
/** A small ball and a plain box for whatever there are hundreds of. On a computer the usual ones are round and bevelled, which nobody can see on a marigold. */
export const bead = (b, c, p, s, r = N, o = {}) => PHONE ? b.sph(c, p, s, r, { ...o, lo: 1 }) : b.add(BEAD ||= new THREE.SphereGeometry(1, 7, 5), c, p, r, s, o);
export const slab = (b, c, p, s, r = N, o = {}) => PHONE ? b.box(c, p, s, r, o) : b.add(FLAT ||= new THREE.BoxGeometry(1, 1, 1), c, p, r, s, o);

const cuts = {};
const cut = l => new THREE.ShapeGeometry(l.map(([outer, ...holes]) => { const line = a => a.reduce((r, v, i) => (i % 2 ? r[r.length - 1].y = v : r.push(new THREE.Vector2(v, 0)), r), []), s = new THREE.Shape(line(outer)); s.holes = holes.map(h => new THREE.Path(line(h))); return s; }), 1);
/** A word on a sign: a Thai word from letters.js, or letters A to Z. p: its middle, w: how wide it may be, o.h: how high. It looks towards ry. */
export function word(b, p, text, w, c, ry = 0, o = {}) {
  const whole = LETTERS[text], list = whole ? [text] : [...text.toUpperCase()].filter(k => LETTERS[k] || k === ' '), W = list.reduce((n, k) => n + (LETTERS[k]?.[0] ?? 30), 0), k = Math.min(w / W, (o.h ?? 9) / 78), at = frame(p, ry); let x = -W / 2;
  for (const q of list) { if (LETTERS[q]) b.add(cuts[q] ||= cut(LETTERS[q][1]), c, at(x * k, (whole ? -30 : -35) * k), [0, ry, 0], [k, k, 1], o.dull ? { m: 'paint', jitter: 0 } : { glow: 1, boost: o.boost ?? 1.5, jitter: 0 }); x += LETTERS[q]?.[0] ?? 30; }
}
/** A sign in a frame of light. text: one word, or several signs under each other. */
export function neon(b, p, w, h, text, i, ry = 0, o = {}) {
  const at = frame(p, ry), R = [0, ry, 0], c = NEON[i % 6], d = NEON[(i + 1 + (i % 3)) % 6], t = Math.min(.09, w * .05), l = [].concat(text); b.box(o.back ?? [0x2a1430, 0x101c38, 0x3a1018][i % 3], at(0, 0, 0), [w, h, .16], R, { m: 'paint' });
  for (const e of SIDES) { b.box(c, at(e * (w / 2 - t), 0, .1), [t, h - t, .05], R, { glow: 1, boost: 1.5 }).box(c, at(0, e * (h / 2 - t), .1), [w - t, t, .05], R, { glow: 1, boost: 1.5 }); }
  l.forEach((q, k) => word(b, at(0, h * (.5 - (k + .5) / l.length) * .92, .1), q, w * .8, o.ink ?? d, ry, { h: h / l.length * (l.length > 1 ? .92 : .8) })); if (o.halo !== 0) b.lights.push([...at(0, 0, .3), c, Math.max(w, h) * 1.5, b.r()]);
}
/** A painted board with a word on it. */
export function board(b, p, w, h, text, c, ink, ry = 0, m = 'paint') { const at = frame(p, ry); b.box(c, p, [w, h, .1], [0, ry, 0], { m }); word(b, at(0, 0, .056), text, w * .86, ink, ry, { h: h * .8, dull: 1 }); }
/** A round paper lantern, hanging from p. */
export function paper(b, p, r = .3, c = 0xff3a2a) { const [x, y, z] = p; bead(b, c, [x, y - r * 1.1, z], [r * 1.12, r * .9, r * 1.12], N, { glow: 1, boost: .72 }); if (r > .32) for (let i = 0; i < 3; i++) b.tor(0x9a1a18, [x, y - r * 1.1, z], r * 1.02, r * .035, [0, i * P / 3, 0], { seg: 10, m: 'cloth' }); for (const e of [-.86, .86]) b.cyl(GOLD, [x, y - r * 1.1 + e * r, z], r * .5, r * .5, r * .16, N, { seg: 8, m: 'gold' }); b.cyl(MARIGOLD, [x, y - r * 2.5, z], r * .06, r * .13, r * .75, N, { seg: 5, m: 'cloth' }); b.lights.push([x, y - r * 1.1, z, c, r * 5, b.r()]); }
const hang = (a, e, sag) => t => a.map((v, k) => v + (e[k] - v) * t - (k === 1 ? sag * 4 * t * (1 - t) : 0));
/** A row of lanterns or bulbs on a line from a to e. */
export function string(b, a, e, sag, n, r = .28, cols = [0xff3a2a, 0xff5a2a]) { const at = hang(a, e, sag); b.tube(INK, Array.from({ length: 7 }, (_, i) => at(i / 6)), .02, { n: 10, seg: 4, m: 'cloth' }); for (let i = 0; i < n; i++) { const q = at((i + .5) / n); r > .1 ? paper(b, q, r, cols[i % cols.length]) : b.bulb(cols[i % cols.length], q, r, .7); } }
/** Small flags cut from paper, as at every temple fair. */
export function flags(b, a, e, sag, n, cols = [RED, 0xffd23a, 0x3a8ad8, 0x4ab85a, PINK]) { const at = hang(a, e, sag), ry = -Math.atan2(e[2] - a[2], e[0] - a[0]); b.tube(CREAM, Array.from({ length: 7 }, (_, i) => at(i / 6)), .015, { n: 10, seg: 4, m: 'cloth' }); for (let i = 0; i < n; i++) { const q = at((i + .5) / n); b.box(cols[i % cols.length], [q[0], q[1] - .24, q[2]], [.34, .4, .02], [0, ry, 0], { m: 'cloth', jitter: 0 }); } }
/** A garland of marigolds along any line. */
export function garland(b, pts, r = .09, n = 14, cols = [MARIGOLD, 0xffc02a]) { const cu = new THREE.CatmullRomCurve3(pts.map(a => V3(a))); for (let i = 0; i < n; i++) { const q = cu.getPointAt(i / (n - 1)); bead(b, cols[i % cols.length], [q.x, q.y, q.z], [r, r * .85, r], [i, i, 0], { m: 'felt', jitter: .1 }); } }
/** Strips of cloth in three colours, tied round something that has a spirit in it. */
export function sash(b, x, y, z, r, cols = [PINK, 0xffd23a, 0x4ac87a]) { cols.forEach((c, i) => b.tor(c, [x, y - i * r * .32, z], r * 1.04, r * .14, [P / 2, 0, 0], { seg: few(10, 16), m: 'cloth' })); for (const e of SIDES) b.limb(cols[e > 0 ? 0 : 1], [[x + e * r * .2, y, z + r], [x + e * r * .4, y - r * .5, z + r * 1.25], [x + e * r * .35, y - r * 1.5, z + r * 1.1]], [r * .1, r * .16, r * .09], { n: 5, seg: 5, m: 'cloth' }); }

// ---------- houses ----------
/** One steep roof with curved ends and a finial like a bird that looks up. along: the ridge runs along z when it is 1, else along x. */
export function thaiRoof(b, x, y, z, w, d, h, c, o = {}) {
  const { rim = GOLD, along = 1, m = 'pavers', tiers = 1 } = o, turn = along ? 0 : P / 2, at = frame([x, y, z], turn);
  for (let t = 0; t < tiers; t++) { const W = w * (1 - t * .26), D = d * (1 - t * .2), Y = t * h * .3, H = h * (1 - t * .12), a = Math.atan2(H, W / 2), l = Math.hypot(H, W / 2);
    for (const e of SIDES) { const q = at(e * W * .25, Y + H * .5, 0); b.add(new THREE.BoxGeometry(l * 1.06, .12, D), t % 2 ? o.c2 ?? c : c, q, along ? [0, 0, -e * a] : [0, turn, -e * a], 1, { m }); for (const f of SIDES) { b.limb(rim, [at(e * (W / 2 + .22), Y - .02, f * (D / 2 + .04)), at(e * W * .27, Y + H * .4, f * (D / 2 + .04)), at(0, Y + H * 1.06, f * (D / 2 + .04))], [.05, .085, .07], { n: 6, seg: 5, m: 'wood' }).limb(rim, [at(e * (W / 2 + .1), Y, f * (D / 2 + .04)), at(e * (W / 2 + .42), Y + .1, f * (D / 2 + .04)), at(e * (W / 2 + .46), Y + .42, f * (D / 2 + .04))], [.07, .06, .01], { n: 5, seg: 5, m: 'wood' }); } }
    for (const f of SIDES) b.limb(rim, [at(0, Y + H * .98, f * D / 2), at(0, Y + H * 1.12, f * (D / 2 + .16)), at(0, Y + H * 1.12 + h * .28, f * (D / 2 + .02)), at(0, Y + H * 1.12 + h * .4, f * (D / 2 + .16))], [.09, .08, .05, .01], { n: 7, seg: 5, m: 'wood' }).add(new THREE.CylinderGeometry(.001, W * .46, H * .9, 3, 1).scale(1, 1, .02), o.face ?? CREAM, at(0, Y + H * .46, f * (D / 2 - .1)), [0, turn, 0], 1, { m: 'plank', flat: 1 }); }
}
/** A lit window with two shutters. */
export function shutters(b, p, w, h, ry, c = JADE, lit = WARM) { const at = frame(p, ry), R = [0, ry, 0]; b.box(lit, at(0, 0, 0), [w, h, .06], R, lit === INK ? { m: 'paint' } : { glow: 1, boost: 1 }); for (const e of SIDES) slab(b, c, at(e * w * .74, 0, .08), [w * .5, h * 1.04, .06], [0, ry + e * -.4, 0], { m: 'plank' }); slab(b, c, at(0, 0, .04), [.05, h, .05], R, { m: 'wood' }); slab(b, CREAM, at(0, -h / 2 - .05, .08), [w * 1.2, .1, .2], R, { m: 'wood' }); }
/** A teak house on stilts. s: the side of the road it stands on; it looks at the road. */
export function stiltHouse(b, G, x, z, s, k = 1, o = {}) {
  const f = -s, w = 5 * k, d = 5.4 * k, H = 2.2 * k, h = 2.3 * k, c = o.c ?? TEAK, lit = o.lit ?? WARM, y = o.y ?? 0;
  for (const u of [-1, 0, 1]) for (const v of [-1, 1]) b.cyl(DARKWOOD, [x + v * w * .4, y + H / 2, z + u * d * .42], .13 * k, .16 * k, H + .5, N, { seg: 7, m: 'wood' });
  b.box(DARKWOOD, [x + f * .5 * k, y + H, z], [w + 1.2 * k, .2, d + .3], N, { m: 'plank' }).box(c, [x - f * .3 * k, y + H + h / 2, z], [w * .86, h, d * .94], N, { m: 'plank' }); const F = x - f * .3 * k + f * w * .43, ry = f * P / 2;
  for (const u of [-.3, .3]) shutters(b, [F + f * .03, y + H + h * .56, z + u * d], .75 * k, .95 * k, ry, o.trim ?? JADE, lit); b.box(o.trim ?? JADE, [F + f * .04, y + H + h * .42, z], [.08, h * .8, .95 * k], N, { m: 'plank' });
  for (let i = 0; i < few(6, 11); i++) b.cyl(DARKWOOD, [x + f * (w * .5 + .95 * k), y + H + .4 * k, z + (i / few(5, 10) - .5) * d], .035, .035, .8 * k, N, { seg: 5, m: 'wood' }); b.box(DARKWOOD, [x + f * (w * .5 + .95 * k), y + H + .82 * k, z], [.1, .08, d + .1], N, { m: 'wood' });
  for (let i = 0; i < 6; i++) b.box(c, [x + f * (w * .5 + 1.15 * k + i * .24 * k), y + H * (1 - (i + .6) / 6), z + d * .28], [.34 * k, .08, 1 * k], N, { m: 'plank' }); // the way up
  thaiRoof(b, x - f * .3 * k, y + H + h, z, w * 1.12, d * 1.12, 2.3 * k, o.roof ?? 0x9a4a30, { along: 1, rim: o.rim ?? c, face: c }); b.bulb(lit, [F + f * .5, y + H + h * .92, z - .4], .08, 1.6);
}
/** A narrow city house over a shop: s is the side of the road, n its floors. */
export function shopHouse(b, x, z, s, n, c, i, o = {}) {
  const f = -s, w = o.w ?? 4.6, d = 5, H = 3.4, h = 2.7, F = x + f * d / 2, ry = f * P / 2, top = H + n * h, lit = o.lit ?? .5; slab(b, c, [x, top / 2, z], [d, top, w], N, { m: 'stucco' }); slab(b, CREAM, [x, top + .1, z], [d + .3, .3, w + .1], N, { m: 'stone' }); slab(b, CREAM, [F, H - .1, z], [.5, .26, w], N, { m: 'stone' });
  // the shop: open and bright, with a roller door half up
  b.box(o.glow ?? 0xffd89a, [F + f * .02, 1.35, z], [.08, 2.5, w - .8], N, { glow: 1, boost: .7 }); wares(b, F, z, f, w - .9, i); slab(b, TIN, [F + f * .08, 2.75, z], [.14, .5, w - .6], N, { m: 'steel' }); for (const e of SIDES) slab(b, c, [F + f * .12, 1.5, z + e * (w / 2 - .18)], [.3, 3, .34], N, { m: 'stucco' });
  for (let r = 0; r < n; r++) for (const e of few([0], [-1, 1])) { const Y = H + (r + .52) * h, on = (i * 7 + r * 3 + e + 1) % 5 / 5 < lit; shutters(b, [F + f * .03, Y, z + e * w * .24], few(1.4, .85), 1.3, ry, [JADE, 0x3a6a9a, 0xb0563a, 0x7a5a8a][i % 4], on ? WARM : INK); }
  slab(b, TIN, [F + f * .75, H - .35, z], [1.6, .06, w - .2], [0, 0, f * -.2], { m: 'steel' }); if (i % 2) { b.box(0xd8dce0, [F + f * .35, H + h * 1.1, z + w * .02], [.5, .5, .8], N, { m: 'paint' }).cyl(INK, [F + f * .61, H + h * 1.1, z], .18, .18, .03, [0, 0, P / 2], { seg: 9, m: 'iron' }); }
  if (n > 2 && i % 3 === 0) { b.cyl(STEEL, [x, top + 1, z], .55, .55, 1.4, N, { seg: 10, m: 'steel' }); } return { F, top, ry };
}
/** What a shop in the city shows: gold chains on red, roast ducks over a counter, fruit in heaps, or jars of tea. F: its front, f: towards the road. */
function wares(b, F, z, f, w, i) {
  const m = few(3, 4), at = (e, u, v) => [F + f * (e + .5), v, z + u * w]; slab(b, [0x8a1a20, STEEL, TEAK, 0x2a5a4a][i % 4], at(-.05, 0, .42), [.7, .84, w], N, { m: ['paint', 'steel', 'plank', 'paint'][i % 4] });
  if (i % 4 === 0) { b.box(0xb01c28, at(-.42, 0, 1.6), [.06, 1.5, w], N, { m: 'felt' }); for (let k = 0; k < m; k++) { const u = (k + .5) / m - .5; b.tor(GOLD, at(-.36, u, 1.98), .17, .026, [0, P / 2, 0], { seg: 7, m: 'gold' }).tor(GOLD, at(-.36, u, 1.42), .12, .03, [0, P / 2, 0], { seg: 7, m: 'gold' }); bead(b, GOLD, at(.0, u, .9), [.12, .05, .12], N, { m: 'gold' }); } }
  else if (i % 4 === 1) { b.cyl(STEEL, at(-.05, 0, 2.2), .025, .025, w, [P / 2, 0, 0], { seg: 5, m: 'steel' }); for (let k = 0; k < m; k++) { const u = (k + .5) / m - .5; b.limb([0xb4501c, 0xc86a2a, 0x9a3a18][k % 3], [at(-.05, u, 2.18), at(-.02, u, 1.95), at(0, u, 1.66), at(-.05, u, 1.44)], [.03, .05, .16, .09], { n: few(5, 6), seg: few(5, 7), m: 'glaze' }); if (!(k % few(2, 1))) bowl(b, F + f * .6, .86, z + u * w, .16, k); } }
  else if (i % 4 === 2) for (let k = 0; k < m; k++) { const u = (k + .5) / m - .5, c = [0xffa01a, 0xd23a4a, 0x8ac84a, 0xffd23a, 0x9a3a7a][k % 5]; for (let q = 0; q < few(3, 5); q++) bead(b, c, at(.02 - (q % 2) * .2, u + (q % 3 - 1) * .045, .92 + (q >> 2) * .16 + (q % 2) * .03), .13, N, { m: 'glaze' }); bead(b, c, at(-.36, u, 1.7), [.12, .26, .12], N, { m: 'glaze' }); }
  else for (let r = 0; r < 2; r++) { b.box(TEAK, at(-.3, 0, 1.2 + r * .62), [.34, .06, w], N, { m: 'wood' }); for (let k = 0; k < m; k++) b.cyl([0xd8b050, 0x3a7a5a, 0xb8403a, CREAM][(k + r) % 4], at(-.28, (k + .5) / m - .5, 1.43 + r * .62), .13, .15, .36, N, { seg: few(6, 8), m: 'glaze' }); }
}
/** A small house for the spirits of the place, on a post, with everything they like. It only ever stands beside the road. */
export function spiritHouse(b, x, z, s, k = 1, c = CREAM) {
  const f = -s, Y = 1.35 * k; b.box(0xe8e0d0, [x, .08, z], [1.5 * k, .16, 1.5 * k], N, { m: 'marble' }).lathe(c, [[.34, 0], [.2, .2], [.15, .5], [.18, 1], [.4, 1.28], [.6, 1.35], [.001, 1.36]].map(p => p.map(v => v * k)), [x, 0, z], N, 1, { seg: 10, m: 'stone' }).box(c, [x, Y + .04, z], [1.4 * k, .1, 1.4 * k], N, { m: 'stone' }).box(GOLD, [x, Y + .38 * k, z], [.62 * k, .6 * k, .62 * k], N, { m: 'gold' }).box(INK, [x + f * .31 * k, Y + .34 * k, z], [.03, .4 * k, .3 * k], N, { m: 'wood' });
  for (const u of SIDES) for (const v of SIDES) b.cyl(GOLD, [x + u * .42 * k, Y + .38 * k, z + v * .42 * k], .035 * k, .045 * k, .64 * k, N, { seg: 6, m: 'gold' }); thaiRoof(b, x, Y + .7 * k, z, 1.15 * k, 1.1 * k, .5 * k, 0xc8402c, { tiers: 2, c2: JADE, along: 0, face: GOLD }); b.cone(GOLD, [x, Y + 1.75 * k, z], .09 * k, .8 * k, N, { seg: 7, m: 'gold' });
  garland(b, [[x + f * .62 * k, Y + .34 * k, z - .5 * k], [x + f * .72 * k, Y + .02 * k, z], [x + f * .62 * k, Y + .34 * k, z + .5 * k]], .06 * k, few(7, 11)); for (const e of SIDES) soda(b, x + f * .5 * k, Y + .09, z + e * .3 * k, .3 * k); b.lights.push([x + f * .5 * k, Y + .4 * k, z, 0xffd08a, 1.6 * k, .3]);
}

// ---------- what stands about ----------
/** An open bottle of red soda with a straw: every spirit's favourite drink. h: how high. */
export function soda(b, x, y, z, h) { b.lathe(SODA, [[.001, 0], [.15, 0], [.16, .08], [.14, .3], [.16, .5], [.12, .64], [.06, .78], [.055, .94], [.001, .94]].map(p => p.map(v => v * h)), [x, y, z], N, 1, { seg: few(7, 10), m: 'glaze', jitter: 0 }).cyl(CREAM, [x + h * .03, y + h * 1.02, z], h * .018, h * .018, h * .34, [0, 0, -.16], { seg: 5, m: 'paint' }); }
export function stool(b, x, z, c, y = 0, k = 1) { b.cyl(c, [x, y + .44 * k, z], .2 * k, .23 * k, .07 * k, N, { seg: 10, m: 'paint' }); for (let i = 0; i < 4; i++) { const a = i * P / 2 + .785; b.cyl(c, [x + Math.cos(a) * .19 * k, y + .21 * k, z + Math.sin(a) * .19 * k], .035 * k, .045 * k, .42 * k, [Math.sin(a) * .16, 0, -Math.cos(a) * .16], { seg: 5, m: 'paint' }); } }
/** A folding table with bowls on it and stools round it. */
export function table(b, x, z, k = 1, c = 0x4aa8d8) { b.cyl(STEEL, [x, .72 * k, z], .58 * k, .58 * k, .05, N, { seg: 14, m: 'steel' }).cyl(STEEL, [x, .36 * k, z], .05, .07, .7 * k, N, { seg: 6, m: 'steel' }); for (let i = 0; i < 3; i++) bowl(b, x + Math.cos(i * 2.1) * .3 * k, .75 * k, z + Math.sin(i * 2.1) * .3 * k, .16 * k, i); for (let i = 0; i < 4; i++) { const a = i * P / 2 + .5; stool(b, x + Math.cos(a) * .95 * k, z + Math.sin(a) * .95 * k, c); } }
/** A bowl of noodles, with something red on top. */
export function bowl(b, x, y, z, r, i = 0) { b.lathe([CREAM, 0x3a7ac8, 0xf0b0a0][i % 3], [[.001, .05], [.5, .05], [.9, .5], [1, .8], [.92, .8], [.001, .6]].map(p => p.map(v => v * r)), [x, y, z], N, 1, { seg: 10, m: 'glaze' }).cyl([0xc86a2a, 0xf0d890, 0xb84020][i % 3], [x, y + r * .68, z], r * .86, r * .86, r * .06, N, { seg: 10, m: 'wet' }); }
/** A water jar as tall as a child, brown and shiny. */
export function jar(b, x, z, s, c = 0x7a4228, y = 0, lid = 1) { b.lathe(c, [[.001, 0], [.26, 0], [.44, .28], [.5, .56], [.42, .82], [.3, .94], [.33, 1], [.28, 1], [.001, .92]].map(p => p.map(v => v * s)), [x, y, z], N, 1, { seg: few(10, 15), m: 'glaze' }).tor(0xc88a3a, [x, y + .62 * s, z], .485 * s, .022 * s, [P / 2, 0, 0], { seg: few(10, 16), m: 'clay' }); if (lid) b.cyl(TIN, [x, y + 1.03 * s, z], .36 * s, .36 * s, .05 * s, N, { seg: 10, m: 'steel' }).sph(TIN, [x, y + 1.08 * s, z], .06 * s, N, { lo: 1, m: 'steel' }); }
/** A pot with a ghost in it: red cloth over the mouth and tied, so please leave it closed. */
export function ghostPot(b, x, y, z, s, c = CLAY, face = 1) {
  b.lathe(c, [[.001, 0], [.3, .02], [.5, .26], [.52, .44], [.38, .68], [.3, .74], [.001, .74]].map(p => p.map(v => v * s)), [x, y, z], N, 1, { seg: few(9, 14), m: 'clay' }).cyl(CREAM, [x, y + .7 * s, z], .35 * s, .35 * s, .06 * s, N, { seg: few(9, 12), m: 'cloth' }); bead(b, 0xe04a3a, [x, y + .76 * s, z], [.37 * s, .13 * s, .37 * s], N, { m: 'cloth' });
  for (let i = 0; i < 7; i++) { const a = i * .9; bead(b, 0xe04a3a, [x + Math.cos(a) * .36 * s, y + .62 * s, z + Math.sin(a) * .36 * s], [.1 * s, .09 * s, .1 * s], [0, a, 0], { m: 'cloth' }); }
  if (face) { for (const e of SIDES) b.sph(0x8affd8, [x + e * .17 * s, y + .42 * s, z + .47 * s], [.06 * s, .085 * s, .05 * s], N, { glow: 1, lo: 1, boost: 1.6 }); b.limb(0x8affd8, [[x - .1 * s, y + .27 * s, z + .47 * s], [x, y + .22 * s, z + .5 * s], [x + .1 * s, y + .27 * s, z + .47 * s]], [.012 * s, .02 * s, .012 * s], { n: 5, seg: 5, glow: 1, boost: 1.4 }); b.lights.push([x, y + .4 * s, z + .5 * s, 0x6affd0, 1.3 * s, b.r()]); }
}
/** A cart with a glass box, a steaming pot, a small roof and a lamp. s turns its open side. h: how high the roof is. */
export function cart(b, x, z, ry, c, i = 0, k = 1) {
  const at = frame([x, 0, z], ry), R = [0, ry, 0]; b.box(STEEL, at(0, .75 * k, 0), [1.9 * k, .5 * k, .95 * k], R, { m: 'steel' }).box(c, at(0, .5 * k, .02 * k), [1.86 * k, .34 * k, .97 * k], R, { m: 'paint' }); for (const e of SIDES) { b.tor(INK, at(e * .55 * k, .28 * k, .52 * k), .24 * k, .05 * k, R, { seg: 14, m: 'leather' }).cyl(STEEL, at(e * .88 * k, 1.6 * k, .4 * k), .03, .03, 1.5 * k, N, { seg: 5, m: 'steel' }).cyl(STEEL, at(e * .88 * k, 1.6 * k, -.4 * k), .03, .03, 1.5 * k, N, { seg: 5, m: 'steel' }); }
  b.cyl(STEEL, at(-.5 * k, 1.18 * k, 0), .34 * k, .32 * k, .5 * k, N, { seg: 14, m: 'steel' }).cyl(0xc87a30, at(-.5 * k, 1.42 * k, 0), .3 * k, .3 * k, .04, N, { seg: 12, m: 'wet' }); for (let j = 0; j < 3; j++) b.sph(0xf4f0f4, at(-.5 * k + j * .06, (1.62 + j * .2) * k, 0), (.1 + j * .05) * k, N, { m: 'cloud', lo: 1, jitter: 0 });
  b.box(0xffe0a0, at(.42 * k, 1.28 * k, 0), [.86 * k, .5 * k, .5 * k], R, { glow: 1, boost: .75 }); for (let j = 0; j < 5; j++) b.sph([0xe0702a, 0xf0c060, 0xc84a2a][(i + j) % 3], at((.12 + j * .15) * k, 1.3 * k, .27 * k), [.07 * k, .15 * k, .05 * k], N, { m: 'skin', lo: 1 });
  for (let j = 0; j < 6; j++) b.box(j % 2 ? CREAM : c, at((j - 2.5) * .35 * k, 2.4 * k, .1 * k), [.35 * k, .06, 1.35 * k], [.16, ry, 0], { m: 'cloth', jitter: 0 }); b.bulb(0xfff0c0, at(0, 2.2 * k, .3 * k), .07, 1.7);
}
/** A big umbrella over a stall. */
export function umbrella(b, x, z, r, h, c, d = CREAM, y = 0) { b.cyl(STEEL, [x, y + h / 2, z], .035, .045, h, N, { seg: 6, m: 'steel' }); for (let i = 0; i < 8; i++) { const g = new THREE.ConeGeometry(r, r * .42, few(1, 2), 1, true, i * P / 4, P / 4); b.add(g, i % 2 ? d : c, [x, y + h, z], N, 1, { m: 'cloth', jitter: 0 }).add(g, i % 2 ? d : c, [x, y + h - .02, z], N, [-.99, .97, .99], { m: 'cloth', jitter: 0 }); } }
/** The pole every street has, with more cables than anybody can count. */
export function pole(b, x, z, h = 7.4) { b.box(0xa8a29a, [x, h / 2, z], [.24, h, .24], N, { m: 'stone' }).box(0xa8a29a, [x, h - .3, z], [1.5, .16, .16], N, { m: 'stone' }); for (let i = 0; i < 4; i++) b.cyl(0x6a4030, [x - .6 + i * .4, h - .12, z], .05, .07, .22, N, { seg: 6, m: 'glaze' }); b.box(0x4a5258, [x + .1, h * .66, z + .25], [.5, .7, .32], N, { m: 'iron' }); for (let i = 0; i < few(2, 4); i++) b.tor(INK, [x, h * .78 + i * .12, z + .16], .36 + (i % 2) * .1, .025, [.2 * i, .2, i], { seg: 12, m: 'leather' }); }
/** Black cables along one side of a stretch, from edge to edge, so that they go on for ever. */
export function cables(b, x, h, n = few(4, 8)) { for (let i = 0; i < n; i++) { const y = h - .2 - i * .17, sag = .35 + (i * 7 % 5) * .16, dx = (i % 3 - 1) * .18; for (const z of [-15, 0]) b.tube(INK, [0, .25, .5, .75, 1].map(t => [x + dx, y - sag * 4 * t * (1 - t), z + t * 15]), .022 + (i % 3) * .008, { n: 6, seg: 3, m: 'leather' }); } }

// ---------- what grows ----------
/** A clump of banana plants: soft trunks and leaves as long as a boat. */
export function banana(b, G, x, z, h, o = {}) {
  const n = o.n ?? few(2, 3); for (let i = 0; i < n; i++) { const a = i * 2.4 + b.r(), q = i ? .55 * h * .28 : 0, X = x + Math.cos(a) * q, Z = z + Math.sin(a) * q, H = h * (1 - i * .16), y = o.y ?? 0; b.limb(0x9aa860, [[X, y - .1, Z], [X + .04, y + H * .3, Z], [X, y + H * .62, Z]], [H * .055, H * .045, H * .03], { n: 5, seg: 8, m: 'leaf' });
    for (let k = 0, m = few(6, 9); k < m; k++) G.frond('bough', [X, y + H * .6, Z], a + k * 6.283 / m + b.r() * .3, H * (.52 + b.r() * .12), H * .2, 1.15 - (k % 3) * .28, 1.9, o.tint ?? [0x8ac860, 0x74b458, 0xa0d470][k % 3], [.55, 1], few(3, 5));
    if (!i && o.fruit !== 0) { b.limb(0x7a9a48, [[X, y + H * .62, Z], [X + H * .1, y + H * .6, Z + H * .06], [X + H * .13, y + H * .42, Z + H * .08]], [.05, .045, .04], { n: 6, seg: 5, m: 'leaf' }); for (let k = 0; k < few(8, 14); k++) { const t = k * 2.4; b.limb(0xf0cc3a, [[X + H * .13, y + H * (.55 - (k >> 2) * .035), Z + H * .08], [X + H * .13 + Math.cos(t) * .2, y + H * (.54 - (k >> 2) * .035), Z + H * .08 + Math.sin(t) * .2], [X + H * .13 + Math.cos(t) * .26, y + H * (.6 - (k >> 2) * .035), Z + H * .08 + Math.sin(t) * .26]], [.045, .06, .025], { n: 4, seg: 5, m: 'leaf' }); } b.sph(0x8a2a4a, [X + H * .13, y + H * .37, Z + H * .08], [.11, .2, .11], N, { m: 'leaf', lo: 1 }); } }
}
/** A coconut palm that leans towards the light. */
export function palm(b, G, x, z, h, o = {}) { const l = o.lean ?? (b.r() - .5) * h * .3, y = o.y ?? 0, X = x + l; b.limb(0xa08a70, [[x, y - .2, z], [x + l * .25, y + h * .4, z], [X, y + h, z]], [h * .032 + .05, h * .024, h * .018], { n: few(6, 11), seg: few(6, 8), m: 'palm' }); for (let k = 0, m = few(8, 12); k < m; k++) G.frond('fir', [X, y + h * .99, z], k * 6.283 / m + b.r() * .3, h * .36 + .9, h * .13 + .5, [.75, .3, 1][k % 3], 1.75, o.tint ?? [0x9ad060, 0x7ab850, 0xb0dc78][k % 3], [.6, 1], few(3, 5)); for (let i = 0; i < 5; i++) bead(b, i % 2 ? 0x7a9a3a : 0x8a6a3a, [X + Math.cos(i * 1.26) * .24, y + h * .95, z + Math.sin(i * 1.26) * .24], [.17, .2, .17], N, { m: 'glaze' }); }
/** Clumps of leaves all round a crown, so that it looks grown and not blown up. */
export function leafy(b, G, p, r, n, tint, k = 1) { for (let i = 0; i < n; i++) { const u = 1 - 1.75 * (i + .5) / n, q = Math.sqrt(1 - u * u), a = i * 2.4 + b.r() * .5; G.card('holly', [p[0] + Math.cos(a) * q * r[0] * .94, p[1] + u * r[1] * .94, p[2] + Math.sin(a) * q * r[2] * .94], (r[0] + r[1]) * .52 * k * (.8 + b.r() * .5), [-u * 1.1, P / 2 - a, b.r() * 6], tint, .72 + u * .28); } }
/** A great old tree with roots like walls and a wide flat crown. Somebody lives in it, so it wears cloth. r: its trunk, H: where the leaves begin. */
export function bodhiLike(b, G, x, z, r, H, o = {}) {
  const { c = 0x8a7260, leaf = 0x3f7a40, tint = 0x8ac870, cloth = 1 } = o; b.limb(c, [[x, -.3, z], [x + r * .2, H * .4, z], [x - r * .1, H, z]], [r * 1.35, r * .85, r * .7], { n: few(7, 11), seg: few(9, 13), m: 'bark' }); for (let i = 0; i < few(5, 8); i++) { const a = i / few(5, 8) * 6.283, l = r * (2 + b.r()); b.limb(c, [[x + Math.cos(a) * r * .6, r * 1.3, z + Math.sin(a) * r * .6], [x + Math.cos(a) * r * 1.4, r * .45, z + Math.sin(a) * r * 1.4], [x + Math.cos(a) * l, -.15, z + Math.sin(a) * l]], [r * .4, r * .3, r * .1], { n: 5, seg: 6, m: 'bark' }); }
  if (cloth) sash(b, x, H * .5, z, r * .95); const n = few(4, 7); for (let i = 0; i < n; i++) { const a = i * 2.4, q = i ? r * 3 : 0, p = [x + Math.cos(a) * q, H + r * (1.3 + (i % 3) * .5), z + Math.sin(a) * q], w = [r * (2.6 + b.r()), r * (1.2 + b.r() * .4), r * (2.6 + b.r())]; if (i) b.limb(c, [[x, H * .8, z], [x + Math.cos(a) * q * .6, H + r * .4, z + Math.sin(a) * q * .6], p], [r * .35, r * .24, r * .12], { n: 5, seg: 6, m: 'bark' }); b.sph(leaf, p, w, N, { m: 'leaf', jitter: .3, lo: 1 }); leafy(b, G, p, w, few(12, 28), tint); }
}
/** A tree without spirits: round and green, for the distance and for gardens. */
export function bushTree(b, G, x, z, h, o = {}) { const y = o.y ?? 0, r = h * .34, p = [x, y + h * .7, z]; b.limb(0x7a6250, [[x, y - .2, z], [x + .1, y + h * .3, z], [x, y + h * .6, z]], [h * .05, h * .035, h * .025], { n: 5, seg: 6, m: 'bark' }); const n = o.n ?? few(9, 24); for (const [u, v, w, k] of [[0, .1, 0, .82], [.55, -.18, .25, .58], [-.5, -.12, -.3, .62], [.05, -.2, -.6, .5]].slice(0, few(3, 4))) { const q = [p[0] + u * r, p[1] + v * r, p[2] + w * r], e = [r * k, r * k * .82, r * k]; bead(b, o.leaf ?? 0x3f7238, q, e.map(a => a * .9), N, { m: 'leaf', jitter: .2 }); leafy(b, G, q, e, Math.ceil(n * k * .6), o.tint ?? 0x86bc62, 1.05); } }
/** Flowers in a row or a bed. */
export function bloom(b, x, z, n, w, cols = [MARIGOLD, 0xffc82a, 0xff7a3a], y = 0, k = 1) { for (let i = 0; i < n; i++) { const X = x + (b.r() - .5) * w, Z = z + (b.r() - .5) * w * 1.4, h = (.22 + b.r() * .25) * k; b.cyl(LEAF, [X, y + h / 2, Z], .014, .018, h, N, { seg: 4, m: 'leaf' }); bead(b, cols[i % cols.length], [X, y + h, Z], [.1 * k, .075 * k, .1 * k], [b.r(), b.r(), 0], { m: 'felt' }); } }

// ---------- who sits about ----------
/** A street dog asleep on its side. Nobody owns it and everybody feeds it. */
export function napper(b, x, z, ry, c = 0xc89a60, k = 1, y = 0) { const at = frame([x, y, z], ry), o = { m: 'hair', jitter: .05 }; b.limb(c, [at(-.5 * k, .16 * k, 0), at(0, .2 * k, 0), at(.42 * k, .17 * k, 0)], [.17 * k, .21 * k, .16 * k], { n: 7, seg: 9, ...o }).sph(c, at(.62 * k, .14 * k, .06 * k), [.17 * k, .13 * k, .14 * k], [0, ry, 0], o).sph(c, at(.78 * k, .1 * k, .1 * k), [.1 * k, .065 * k, .075 * k], [0, ry, 0], { ...o, lo: 1 }).sph(INK, at(.87 * k, .11 * k, .11 * k), .028 * k, N, { m: 'glaze', lo: 1 }).sph(c, at(.56 * k, .25 * k, -.02), [.05 * k, .1 * k, .06 * k], [0, ry, .5], { ...o, lo: 1 }); for (const u of [-.4, -.22, .22, .38]) b.limb(c, [at(u * k, .1 * k, .1 * k), at((u + .05) * k, .06 * k, .34 * k), at((u + .1) * k, .05 * k, .52 * k)], [.07 * k, .045 * k, .04 * k], { n: 4, seg: 6, ...o }); b.limb(c, [at(-.62 * k, .16 * k, 0), at(-.86 * k, .06 * k, .1 * k), at(-.92 * k, .05 * k, .32 * k)], [.06 * k, .04 * k, .015 * k], { n: 5, seg: 6, ...o }); }
/** A zebra statue, the present that wishes are paid with. Why zebras? Nobody agrees. h: how high its ears are. o.body 0: only legs; o.legs: which pairs of them, 1, 2 or 3 for both. */
export function zebra(b, x, z, ry, h, o = {}) {
  const k = h / 2.05, at0 = frame([x, o.y ?? 0, z], ry), at = (u, v, e) => at0(e * k, v * k, u * k), w = o.c ?? 0xf8f4ec, d = o.d ?? 0x1c1a20, S = few(8, 9); // u: towards its nose
  const stripe = (f, q) => (X, Y, Z) => Math.sin(f(X, Y, Z) * q) > .1 ? d : w, along = (X, Y, Z) => ((X - x) * Math.sin(ry) + (Z - z) * Math.cos(ry)) / k, up = (X, Y) => (Y - (o.y ?? 0)) / k, M = { m: 'glaze', jitter: 0 };
  if (o.body !== 0) b.limb(w, [at(-.62, 1.08, 0), at(-.3, 1.1, 0), at(.1, 1.06, 0), at(.5, 1.14, 0)], [.24, .29, .27, .25], { n: few(17, 22), seg: S, paint: stripe(along, 24), ...M }).limb(w, [at(.46, 1.2, 0), at(.68, 1.5, 0), at(.8, 1.78, 0)], [.22, .16, .13], { n: few(8, 12), seg: S, paint: stripe(up, 27), ...M }).limb(w, [at(.76, 1.8, 0), at(.98, 1.72, 0), at(1.18, 1.58, 0)], [.14, .13, .09], { n: few(7, 8), seg: S, paint: stripe(along, 34), ...M }); if (o.body !== 0) bead(b, d, at(1.2, 1.56, 0), [.085 * k, .08 * k, .085 * k], N, M);
  for (const e of SIDES) { for (const u of [-.52, .42]) if ((o.legs ?? 3) & (u * e > 0 ? 1 : 2)) b.limb(w, [at(u, 1.0, e * .15), at(u + .02, .55, e * .17), at(u, .06, e * .17)], [.12, .06, .055], { n: few(8, 9), seg: few(6, 7), paint: stripe(up, 30), ...M }).cyl(d, at(u, .06, e * .17), .06 * k, .075 * k, .12 * k, N, { seg: few(5, 7), ...M }); if (o.body !== 0) { bead(b, w, at(.76, 2.0, e * .09), [.045 * k, .11 * k, .045 * k], [0, ry, -e * .2], M); bead(b, d, at(.96, 1.8, e * .11), .03 * k, N, M); } }
  if (o.body === 0) return; for (let i = 0; i < 7; i++) slab(b, i % 2 ? w : d, at(.44 + i * .055, 1.44 + i * .085, 0), [.05 * k, .16 * k, .09 * k], [-.6, ry, 0], M); b.limb(d, [at(-.84, 1.1, 0), at(-.98, .9, 0), at(-.96, .62, 0)], [.04 * k, .035 * k, .06 * k], { n: 6, seg: 6, ...M });
  if (o.wreath !== 0) garland(b, [at(.62, 1.62, .2), at(.8, 1.34, .16), at(.86, 1.2, 0), at(.8, 1.34, -.16), at(.62, 1.62, -.2)], .07 * k, few(8, 10), o.w2 ?? [MARIGOLD, 0xffc02a]);
}
/** A rooster statue: the present for a wish that needed courage. */
export function rooster(b, x, y, z, ry, s, c = 0xc8481c) { const at = frame([x, y, z], ry), p = (u, v, e = 0) => at(e * s, v * s, u * s), M = { m: 'glaze', jitter: 0 }; b.box(0xe8dcc0, p(0, .05), [.4 * s, .1 * s, .5 * s], [0, ry, 0], { m: 'stone' }).limb(c, [p(-.18, .46), p(0, .4), p(.16, .5), p(.2, .74)], [.1 * s, .17 * s, .13 * s, .08 * s], { n: few(7, 8), seg: 7, ...M }).sph(0xf0b040, p(.2, .72), [.09 * s, .12 * s, .1 * s], N, { ...M, lo: 1 }).sph(c, p(.23, .84), .075 * s, N, { ...M, lo: 1 }).cone(GOLD, p(.33, .83), .03 * s, .1 * s, [P / 2, ry, 0], { seg: 5, ...M }); for (let i = 0; i < 3; i++) b.sph(RED, p(.18 + i * .05, .94 - i * .015), [.03 * s, .05 * s, .035 * s], N, { ...M, lo: 1 }); for (let i = 0; i < 5; i++) b.limb([INK, JADE, 0x2a5a9a][i % 3], [p(-.18, .5, (i - 2) * .02), p(-.34, .74 + (i % 2) * .08, (i - 2) * .05), p(-.5, .58 + (i % 3) * .05, (i - 2) * .08)], [.03 * s, .05 * s, .01 * s], { n: 5, seg: 5, ...M }); for (const e of SIDES) b.cyl(GOLD, p(0, .18, e * .07), .018 * s, .018 * s, .2 * s, N, { seg: 5, ...M }).sph(0x8a2a18, p(-.04, .44, e * .14), [.05 * s, .1 * s, .16 * s], [0, ry, 0], { ...M, lo: 1 }); }
