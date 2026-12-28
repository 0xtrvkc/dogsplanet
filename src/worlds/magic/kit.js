// The box of parts for Magic World: crooked towers, lit windows, mushrooms, old trees, teapot houses. Everything else in this world is made from these.
// Magic World is our own. Its castle, houses, creatures and words were made up for this game or come from old folklore; nothing in it is taken from anybody's book or film.
import * as THREE from 'three';
import { PHONE } from '../../builder.js';
import { star5 } from '../../garden.js';
import { P, SIDES, V3, rnd, pick, GLYPH } from '../../parts.js';
export { P, SIDES, V3, rnd, pick, star5 };
export const STONE = 0xb8aebc, PALE = 0xc6bccb, SLATE = 0x3f4a6e, COPPER = 0xb8683a, TEAL = 0x2a8a88, LILAC = 0xa892dc, CREAM = 0xf6ead2, ORANGE = 0xe07a30, NIGHT = 0x26305e, ROSE = 0xe08aa4, MINT = 0x93dcc0, GOLD = 0xffb81f, MOSS = 0x587a44, BARK = 0x8a7480, TIMBER = 0x74523c, GLOW = 0xffc874, MOON = 0xcfe0ff;
/** The four founders' houses of Moonhollow, two colours each: Truffle the nose, Echo the ears, Boulder the paws, Comet the tail. */
export const HOUSES = [[COPPER, TEAL], [LILAC, CREAM], [ORANGE, NIGHT], [ROSE, MINT]];
export const SEEDS = [0xffe6a0, 0xa8ffd8, 0xe0c4ff], WARMS = [0xffc060, 0xffd890, 0xffb040], WILD = [0x6affd0, 0x8ab4ff, 0xd89aff];
const few = (a, b) => PHONE ? a : b;

/** A window with a round top and a warm light in it. ry: where it looks, 0 is towards +z. */
export function pane(b, p, w, h, ry = 0, frame = PALE, glow = GLOW) {
  const c = Math.cos(ry), s = Math.sin(ry), at = (u, v, e) => [p[0] + u * c + e * s, p[1] + v, p[2] - u * s + e * c], R = [0, ry, 0];
  b.box(glow, at(0, 0, 0), [w, h, .06], R, { glow: 1, boost: 1.2 }).cyl(glow, at(0, h / 2, 0), w / 2, w / 2, .06, [P / 2, 0, -ry], { seg: 12, glow: 1, boost: 1.2 });
  b.tor(frame, at(0, h / 2, .03), w / 2 + .03, .05, [0, ry, 0], { seg: 10, arc: P, m: 'stone' }); for (const e of SIDES) b.box(frame, at(e * (w / 2 + .03), 0, .03), [.09, h, .1], R, { m: 'stone' }); b.box(frame, at(0, -h / 2, .06), [w + .24, .1, .2], R, { m: 'stone' }).box(frame, at(0, .05, .04), [.04, h + w * .8, .04], R, { m: 'wood' });
}
/** A pointed roof whose tip leans over, as if it were listening. */
export function hatRoof(b, x, y, z, r, h, c = SLATE, lean = .3) { const a = b.r() * 6.3, k = lean * r, L = [Math.cos(a) * k, Math.sin(a) * k]; b.limb(c, [[x, y, z], [x + L[0] * .1, y + h * .35, z + L[1] * .1], [x + L[0] * .5, y + h * .72, z + L[1] * .5], [x + L[0] * 1.5, y + h, z + L[1] * 1.5]], [r, r * .62, r * .24, r * .04], { n: few(7, 11), seg: few(8, 12), m: 'thatch', flat: 1 }); b.cyl(c, [x, y - .04, z], r * 1.02, r * .9, .14, [0, 0, 0], { seg: few(8, 14), m: 'wood' }).sph(GOLD, [x + L[0] * 1.5, y + h, z + L[1] * 1.5], r * .09 + .03, [0, 0, 0], { lo: 1 }); }
/** A round tower. o.top: 'hat' or 'wall'. o.s: the side of the road it stands on, so that its windows look at the road. */
export function tower(b, x, z, r, h, o = {}) {
  const { c = STONE, roof = SLATE, s = Math.sign(x) || 1, top = 'hat', y = 0, win = 2 } = o, seg = few(9, 14);
  b.cyl(c, [x, y + h / 2, z], r * .92, r, h, [0, 0, 0], { seg, m: 'brick' }).cyl(PALE, [x, y + .25, z], r * 1.08, r * 1.16, .5, [0, 0, 0], { seg, m: 'stone' }).cyl(PALE, [x, y + h - .1, z], r * 1.16, r * .95, .5, [0, 0, 0], { seg, m: 'stone' });
  if (top === 'hat') hatRoof(b, x, y + h + .15, z, r * 1.3, r * 2.7, roof); else for (let i = 0; i < 7; i++) { const a = i / 7 * 2 * P; b.box(PALE, [x + Math.cos(a) * r, y + h + .35, z + Math.sin(a) * r], [r * .42, .6, r * .42], [0, -a, 0], { m: 'stone' }); }
  for (let i = 0; i < win; i++) { const a = -s * P / 2 + (i % 2 ? .5 : -.35), Y = y + h * (.42 + i * .5 / win); pane(b, [x + Math.sin(a) * r * .97, Y, z + Math.cos(a) * r * .97], r * .34, r * .6, a); }
}
/** A long cloth in the colours of a house, with its sign: a nose, an ear, a paw or a tail with a star. */
export function banner(b, p, w, h, i, ry = 0) {
  const [c, d] = HOUSES[i % 4], cs = Math.cos(ry), sn = Math.sin(ry), at = (u, v, e) => [p[0] + u * cs + e * sn, p[1] + v, p[2] - u * sn + e * cs], R = [0, ry, 0], o = { m: 'felt', jitter: 0 };
  b.box(c, at(0, -h * .42, 0), [w, h * .84, .05], R, o); for (const e of SIDES) b.box(c, at(e * w * .25, -h * .88, 0), [w * .36, w * .36, .045], [0, ry, P / 4], o); for (const v of [-.06, -.8]) b.box(d, at(0, v * h, 0), [w * 1.01, h * .055, .065], R, o); b.cyl(TIMBER, at(0, .02, 0), .045, .045, w + .3, [0, ry, P / 2], { seg: 6, m: 'wood' });
  const S = (u, v, r) => b.sph(d, at(u * w, -h * .43 + v * w, .03), [r[0] * w, r[1] * w, .05], [0, ry, r[2] || 0], { ...o, lo: 1 });
  if (i % 4 === 0) { S(0, .04, [.26, .19]); S(0, -.16, [.05, .14]); } else if (i % 4 === 1) for (const e of SIDES) S(e * .15, 0, [.1, .28, e * -.35]); else if (i % 4 === 2) { S(0, -.08, [.2, .17]); for (const e of [-1.5, -.5, .5, 1.5]) S(e * .13, .17 - Math.abs(e) * .035, [.06, .085]); } else { star5(b, at(0, .12 * w - h * .43, .03), w * .2, .04, d, R, o); S(-.1, -.2, [.05, .18, -.5]); S(.08, -.2, [.04, .14, .4]); }
}
/** A lantern of paper and brass, hanging from p. */
export function lantern(b, p, r = .2, c = 0xffd08a, o = {}) { const [x, y, z] = p; b.sph(c, [x, y - r * 1.3, z], [r, r * 1.15, r], [0, 0, 0], { glow: 1, boost: 1.15, lo: 1 }).cyl(COPPER, [x, y - r * .2, z], r * .4, r * .55, r * .3, [0, 0, 0], { seg: 7, m: 'brass' }).cyl(COPPER, [x, y - r * 2.45, z], r * .5, r * .32, r * .22, [0, 0, 0], { seg: 7, m: 'brass' }); if (o.halo !== 0) b.lights.push([x, y - r * 1.3, z, c, r * (o.halo ?? 7), b.r()]); }
/** A row of lanterns on a rope from a to e. */
export function rope(b, a, e, sag, n = 5, r = .17, cols = WARMS) { const at = t => a.map((v, k) => v + (e[k] - v) * t - (k === 1 ? sag * 4 * t * (1 - t) : 0)); b.tube(0x3a3044, Array.from({ length: 7 }, (_, i) => at(i / 6)), .022, { n: 12, seg: 4, m: 'cloth' }); for (let i = 0; i < n; i++) lantern(b, at((i + .5) / n), r, cols[i % cols.length]); }
/** A crooked street lamp: a bent iron stem with a lantern on the end. s: towards the road. */
export function lamp(b, x, z, s, h = 3.3, c = 0xffd08a) { b.limb(0x2f3348, [[x, 0, z], [x + s * .1, h * .5, z], [x + s * .02, h * .9, z], [x - s * .35, h * 1.02, z], [x - s * .6, h * .92, z]], [.09, .06, .05, .045, .035], { n: 12, seg: 7, m: 'iron' }).cyl(0x2f3348, [x, .12, z], .13, .22, .26, [0, 0, 0], { seg: 8, m: 'iron' }); lantern(b, [x - s * .6, h * .92, z], .2, c, { halo: 9 }); }
/** A mushroom. spot: the colour of light it gives, or 0 for none. */
export function shroom(b, x, z, h, r, c, spot = 0, y = 0, lean = 0) {
  const X = x + lean, N = PHONE ? 8 : 14; b.limb(CREAM, [[x, y - .1, z], [x + lean * .3, y + h * .5, z], [X, y + h, z]], [r * .3, r * .19, r * .22], { n: 6, seg: few(6, 9), m: 'skin' });
  b.lathe(c, [[.94, -.09], [1, 0], [.94, .17], [.78, .34], [.42, .55], [.001, .62]].map(p => p.map(v => v * r)), [X, y + h, z], [0, 0, 0], 1, { seg: N, m: 'glaze', rough: .45 }).lathe(spot || 0xe8d4c0, [[.001, .06], [.2, .05], [.8, -.05], [.94, -.09]].map(p => p.map(v => v * r)), [X, y + h, z], [0, 0, 0], 1, spot ? { seg: N, glow: 1, boost: .55 } : { seg: N, m: 'skin' }); if (h > .5) b.tor(CREAM, [x + lean * .6, y + h * .74, z], r * .26, r * .055, [P / 2, 0, 0], { seg: N, m: 'skin' });
  for (let i = 0; i < few(5, 8); i++) { const a = i * 2.4, q = .3 + (i % 3) * .22, k = r * (.09 + (i % 2) * .04), Y = r * .6 * Math.sqrt(Math.max(0, 1 - q * q)); b.sph(spot || CREAM, [X + Math.cos(a) * q * r, y + h + Y, z + Math.sin(a) * q * r], [k, k * .6, k], [0, 0, 0], spot ? { glow: 1, lo: 1, boost: 1.3 } : { lo: 1, m: 'icing' }); } if (spot) b.lights.push([X, y + h, z, spot, r * 2.6, b.r()]);
}
/** Clumps of leaves all around a crown, so that it looks grown and not blown up. p: its middle, r: its three radii. */
export function leafy(b, G, p, r, n, tint, k = 1) { for (let i = 0; i < n; i++) { const u = 1 - 1.75 * (i + .5) / n, q = Math.sqrt(1 - u * u), a = i * 2.4 + b.r() * .5; G.card('holly', [p[0] + Math.cos(a) * q * r[0] * .94, p[1] + u * r[1] * .94, p[2] + Math.sin(a) * q * r[2] * .94], (r[0] + r[1]) * .52 * k * (.8 + b.r() * .5), [-u * 1.1, P / 2 - a, b.r() * 6], tint, .72 + u * .28); } }
/** A very old tree: roots like toes, a twisted trunk and dark leaves high above. H: how high the leaves begin. */
export function oldTree(b, x, z, r, H, o = {}) {
  const { c = BARK, leaf = 0x3f8074, tint = 0x5fae96, G, crown = 1, face = 0 } = o, s = Math.sign(x) || 1, bend = (b.r() - .5) * r * 1.6; b.limb(c, [[x, -.2, z], [x + bend * .4, H * .3, z + bend * .3], [x - bend * .3, H * .65, z], [x + bend * .2, H * 1.05, z - bend * .2]], [r * 1.25, r * .8, r * .68, r * .5], { n: few(8, 13), seg: few(8, 12), m: 'bark' });
  for (let i = 0; i < few(4, 6); i++) { const a = i / few(4, 6) * 6.28 + b.r() * .5, l = r * (1.9 + b.r()); b.limb(c, [[x + Math.cos(a) * r * .5, r * .95, z + Math.sin(a) * r * .5], [x + Math.cos(a) * r * 1.35, r * .4, z + Math.sin(a) * r * 1.35], [x + Math.cos(a) * l, -.12, z + Math.sin(a) * l]], [r * .5, r * .32, r * .1], { n: 5, seg: 6, m: 'bark' }); }
  for (const e of SIDES) b.limb(c, [[x, H * .72, z], [x + e * r * 1.6, H * .92, z + e * r], [x + e * r * 3, H * 1.08, z + e * r * .4]], [r * .36, r * .22, r * .08], { n: 6, seg: 6, m: 'bark' });
  if (crown) for (let i = 0; i < few(4, 6); i++) { const a = i * 2.4, q = i ? r * 2.6 : 0; const p = [x + Math.cos(a) * q, H * 1.14 + (i % 3) * r * .7, z + Math.sin(a) * q], w = [r * (2.3 + b.r() * .9), r * (1.4 + b.r() * .5), r * (2.3 + b.r() * .9)]; b.sph(leaf, p, w, [0, 0, 0], { m: 'leaf', jitter: .3, lo: 1 }); if (G) leafy(b, G, p, w, few(9, 26), tint); }
  if (face) { const f = x - s * r * .93, Y = H * .25; for (const e of SIDES) { b.sph(0x1a1420, [f, Y, z + e * r * .36], [r * .16, r * .17, r * .17], [0, 0, 0], { lo: 1, m: 'wood' }).sph(face, [f - s * r * .1, Y, z + e * r * .36], r * .075, [0, 0, 0], { glow: 1, lo: 1, boost: 1.5 }); } b.limb(0x1a1420, [[f, Y - r * .55, z - r * .4], [f - s * r * .1, Y - r * .72, z], [f, Y - r * .55, z + r * .4]], [r * .05, r * .09, r * .05], { n: 6, seg: 6, m: 'wood' }); }
}
/** The pot itself, for houses, for the ones that run and for the ones you go round. The spout points to dir 1 or -1 along x. ry turns all of it. */
export function pot(b, x, y, z, s, c, o = {}) {
  const { band = GOLD, dir = 1, ry = 0, lid = 1, m = 'glaze' } = o, cs = Math.cos(ry), sn = Math.sin(ry), at = (u, v, e) => [x + (u * cs + e * sn) * s, y + v * s, z + (-u * sn + e * cs) * s], G = few(12, 18), M = { m, jitter: 0 };
  b.lathe(c, [[.001, 0], [.3, .01], [.36, .07], [.5, .3], [.52, .48], [.42, .7], [.27, .8], [.24, .82], [.001, .82]].map(p => p.map(v => v * s)), [x, y, z], [0, 0, 0], 1, { seg: G, ...M }); b.tor(band, at(0, .47, 0), .52 * s, .022 * s, [P / 2, 0, 0], { seg: G, m: 'gold' }).tor(band, at(0, .08, 0), .37 * s, .02 * s, [P / 2, 0, 0], { seg: G, m: 'gold' });
  b.limb(c, [at(dir * .42, .3, 0), at(dir * .68, .42, 0), at(dir * .76, .66, 0), at(dir * .92, .82, 0)], [.15 * s, .11 * s, .075 * s, .065 * s], { n: few(6, 10), seg: few(7, 10), ...M }).limb(c, [at(-dir * .4, .68, 0), at(-dir * .72, .74, 0), at(-dir * .8, .46, 0), at(-dir * .47, .26, 0)], [.05 * s, .058 * s, .058 * s, .045 * s], { n: few(8, 12), seg: 7, ...M });
  if (lid) b.lathe(c, [[.29, -.03], [.31, 0], [.24, .08], [.1, .19], [.001, .22]].map(p => p.map(v => v * s)), at(0, .83, 0), [0, 0, 0], 1, { seg: G, ...M }).sph(band, at(0, 1.09, 0), .07 * s, [0, 0, 0], { lo: 1 }); return at;
}
/** Somebody lives in this teapot. s: the side of the road it stands on. */
export function potHouse(b, x, z, s, k, c, o = {}) {
  const at = pot(b, x, 0, z, k, c, { dir: o.dir ?? 1, ry: P / 2, band: o.band }), f = -s; b.cyl(STONE, [x, .08, z], k * .56, k * .62, .3, [0, 0, 0], { seg: few(10, 16), m: 'pavers' });
  const r = k * .5, D = x + f * r * .97; b.box(o.door ?? TEAL, [D, k * .2, z], [.16, k * .32, k * .2], [0, 0, f * -.22], { m: 'plank' }).cyl(o.door ?? TEAL, [D + f * .03, k * .36, z], k * .1, k * .1, .16, [0, 0, P / 2], { seg: 12, m: 'plank' }).sph(GOLD, [D + f * .12, k * .2, z + k * .06], .06, [0, 0, 0], { lo: 1 }).tor(CREAM, [D + f * .04, k * .36, z], k * .115, .06, [0, P / 2, 0], { seg: 12, arc: P, m: 'stone' }); b.box(PALE, [D + f * .4, .12, z], [.9, .24, k * .32], [0, 0, 0], { m: 'stone' });
  for (const e of SIDES) { const a = f * P / 2 + e * .82; pane(b, [x + Math.sin(a) * r * 1.02, k * .44, z + Math.cos(a) * r * 1.02], k * .11, k * .13, a, CREAM); } pane(b, [x + f * k * .4, k * .69, z], k * .1, k * .1, f * P / 2, CREAM); lantern(b, [D + f * .5, k * .52, z + k * .16], .15, 0xffd08a);
  const t = at((o.dir ?? 1) * .95, .86, 0); for (let i = 0; i < 3; i++) b.sph(0xf6eefc, [t[0], t[1] + i * k * .11, t[2] + (i % 2) * .12], k * (.05 + i * .022), [0, 0, 0], { m: 'cloud', lo: 1, jitter: 0 });
}
/** A big old book. */
export function book(b, x, y, z, w, h, d, c, ry = 0) { const cs = Math.cos(ry), sn = Math.sin(ry), at = (u, v, e) => [x + u * cs + e * sn, y + v, z - u * sn + e * cs], R = [0, ry, 0]; b.box(CREAM, at(0, h / 2, .01), [w * .94, h * .8, d * .93], R, { m: 'thatch', fine: 2 }); for (const v of [.06, .94]) b.box(c, at(0, h * v, 0), [w, h * .13, d], R, { m: 'leather' }); b.box(c, at(0, h / 2, -d * .49), [w, h, d * .07], R, { m: 'leather' }); for (const e of SIDES) b.box(GOLD, at(e * w * .32, h / 2, -d * .5), [w * .06, h * 1.02, d * .08], R, { m: 'gold' }); for (const e of SIDES) b.box(GOLD, at(e * w * .44, h * .5, d * .44), [w * .1, h * 1.04, d * .1], R, { m: 'gold' }); }
/** A stone with a paw print in it that glows a little. */
export function runestone(b, x, z, h, s, glow = 0x8affdc) { b.limb(0x767086, [[x, -.2, z], [x, h * .5, z + .05], [x + s * .08, h, z]], [h * .34, h * .3, h * .16], { n: 5, seg: 7, m: 'rock', flat: 1 }); const f = x - s * h * .29; b.sph(glow, [f, h * .46, z], [.05, h * .085, h * .1], [0, 0, 0], { glow: 1, lo: 1 }); for (const [v, e] of [[.6, -.12], [.67, -.04], [.67, .04], [.6, .12]]) b.sph(glow, [f, h * v, z + e * h], [.05, h * .042, h * .034], [0, 0, 0], { glow: 1, lo: 1 }); b.lights.push([f, h * .5, z, glow, h * .8, b.r()]); }
/** A bell. */
export function bell(b, p, s, c = GOLD) { b.lathe(c, [[.001, .12], [.55, .02], [.62, 0], [.46, .2], [.36, .5], [.3, .84], [.16, 1], [.001, 1.02]].map(([a, h]) => [a * s, h * s]), p, [0, 0, 0], 1, { seg: few(12, 20), m: 'brass' }).sph(0x8a5a2c, [p[0], p[1] - s * .04, p[2]], s * .13, [0, 0, 0], { m: 'brass', lo: 1 }).tor(c, [p[0], p[1] + s * 1.1, p[2]], s * .13, s * .04, [0, 0, 0], { seg: 10, m: 'brass' }); }
/** A sitting dog of stone, looking at ry: one of the four founders. i: which one. */
export function founder(b, x, y, z, s, i = 0, ry = 0, c = PALE) {
  const cs = Math.cos(ry), sn = Math.sin(ry), at = (u, v, e) => [x + (u * cs + e * sn) * s, y + v * s, z + (-u * sn + e * cs) * s], S = (p, r, t = [0, ry, 0]) => b.sph(c, at(...p), r.map(v => v * s), t, { m: 'stone', jitter: .04, lo: PHONE }), L = (l, r, n = 6) => b.limb(c, l.map(p => at(...p)), r.map(v => v * s), { n, seg: few(7, 10), m: 'stone', jitter: .04 });
  L([[0, .16, -.25], [0, .55, -.12], [0, .95, .1], [0, 1.2, .18]], [.36, .37, .27, .2], 9); S([0, 1.38, .27], [.27, .25, .27]); S([0, 1.31, .53], [.13, .11, .16]); b.sph(0x4a4458, at(0, 1.36, .68), [.06 * s, .045 * s, .04 * s], [0, 0, 0], { m: 'glaze', lo: 1 });
  for (const e of SIDES) { L([[e * .17, .85, .2], [e * .18, .45, .33], [e * .18, .08, .36]], [.13, .1, .1]); S([e * .18, .07, .45], [.12, .08, .17]); S([e * .3, .22, -.05], [.17, .25, .3]); if (i === 1) L([[e * .14, 1.55, .2], [e * .2, 1.8, .17], [e * .24, 2.02, .2]], [.1, .09, .02], 5); else L([[e * .2, 1.55, .2], [e * .33, 1.5, .2], [e * .36, 1.24, .24]], [.08, .1, .05], 5); b.sph(0x3a3448, at(e * .1, 1.44, .49), .034 * s, [0, 0, 0], { m: 'glaze', lo: 1 }); }
  L([[0, .15, -.5], [.25, .12, -.7], [.42, .2, -.5], [.45, .35, -.3]], [.09, .09, .1, .05]); b.tor(HOUSES[i % 4][0], at(0, 1.08, .14), .25 * s, .045 * s, [P / 2 - .35, 0, 0], { seg: 14, m: 'felt' }); star5(b, at(0, .97, .4), .1 * s, .03 * s, HOUSES[i % 4][1], [0, ry, 0], { m: 'gold' });
}
/** Letters on a board, read from ry. w: how wide the whole word may be. */
export function word(b, p, text, w, c = GOLD, ry = 0) { const cs = Math.cos(ry), sn = Math.sin(ry), n = text.length, s = Math.min(.36, w / n * .92), o = { m: 'gold', jitter: 0 }; [...text.toUpperCase()].forEach((ch, i) => (GLYPH[ch] || []).forEach((row, j) => [...row].forEach((k, q) => { if (k !== '#') return; const u = (i - (n - 1) / 2) * s * 1.05 + (q - (row.length - 1) / 2) * s * .8 / row.length, v = (2 - j) * s * .19; b.box(c, [p[0] + u * cs, p[1] + v, p[2] - u * sn], [s * .8 / row.length, s * .19, .05], [0, ry, 0], o); }))); }
/** Jars, baskets and bread for a shop. */
export function wares(b, x, y, z, i) { const c = [0xe85a4a, 0x7ac86a, 0xf0b040, 0x8a7ae0, 0xe88ac0][i % 5]; if (i % 3 === 0) b.cyl(c, [x, y + .17, z], .13, .13, .32, [0, 0, 0], { seg: 9, m: 'glaze' }).cyl(CREAM, [x, y + .36, z], .15, .15, .06, [0, 0, 0], { seg: 9, m: 'cloth' }); else if (i % 3 === 1) { b.cyl(0xa87a44, [x, y + .1, z], .2, .15, .2, [0, 0, 0], { seg: 9, m: 'thatch' }); for (let k = 0; k < 4; k++) b.sph(c, [x + Math.cos(k * 1.6) * .09, y + .23, z + Math.sin(k * 1.6) * .09], .085, [0, 0, 0], { lo: 1, m: 'glaze' }); } else for (const e of [0, 1]) b.sph(0xc8843c, [x + e * .06, y + .08 + e * .12, z], [.17, .09, .1], [0, i, 0], { m: 'cookie', lo: 1 }); }
/** Ferns that bend outwards. */
export function fern(b, G, x, z, s, tint = 0x9ad8a0, y = 0) { const n = few(4, 7), a = b.r() * 6; for (let i = 0; i < n; i++) G.frond('fir', [x, y + .05, z], a + i * 6.283 / n, s, s * .42, .95, 1.5, tint, [.5, 1]); }
/** Ivy on a wall that looks towards the road: a few strands that hang down. */
export function ivy(b, G, x, y, z, s, w, h) { const n = few(9, 20); for (let i = 0; i < n; i++) { const k = i % 4, t = (i + b.r() * .5) / n, u = (k - 1.5) * w * .24 + (b.r() - .5) * .3; G.card('holly', [x - s * (.05 + b.r() * .08), y - t * h * (1 - Math.abs(k - 1.5) * .22), z + u], (1.05 - t * .45) * (.85 + b.r() * .3), [0, -s * P / 2, b.r() * 6], [0x7fb060, 0x92bc68, 0x6aa05c][i % 3], .9); } }
/** Little round flowers on the ground. */
export function bloom(b, x, z, n, w, cols) { for (let i = 0; i < n; i++) { const X = x + (b.r() - .5) * w, Z = z + (b.r() - .5) * w * 1.6, h = .22 + b.r() * .22, c = cols[i % cols.length]; b.cyl(MOSS, [X, h / 2, Z], .014, .02, h, [0, 0, 0], { seg: 4, m: 'leaf' }).sph(c, [X, h, Z], [.1, .06, .1], [0, 0, 0], { lo: 1, m: 'leaf', jitter: .1 }).sph(0xffe08a, [X, h + .045, Z], .035, [0, 0, 0], { lo: 1 }); } }
/** Small flags on a string. */
export function bunting(b, a, e, sag, n, cols) { const at = t => a.map((v, k) => v + (e[k] - v) * t - (k === 1 ? sag * 4 * t * (1 - t) : 0)); b.tube(CREAM, Array.from({ length: 7 }, (_, i) => at(i / 6)), .016, { n: 10, seg: 4, m: 'cloth' }); for (let i = 0; i < n; i++) { const p = at((i + .5) / n); b.add(new THREE.ConeGeometry(.2, .46, 3).scale(1, 1, .15), cols[i % cols.length], [p[0], p[1] - .24, p[2]], [P, 0, 0], 1, { m: 'cloth', jitter: 0 }); } }
/** A crooked garden fence along the road. */
export function pickets(b, x, z0, z1, c) { const n = Math.round((z1 - z0) / few(.62, .4)); for (let i = 0; i <= n; i++) b.box(c, [x, .42 + (i % 3) * .05, z0 + (z1 - z0) * i / n], [.06, .84 + (i % 3) * .1, .17], [(b.r() - .5) * .16, 0, 0], { m: 'wood' }); for (const y of [.3, .64]) b.box(c, [x, y, (z0 + z1) / 2], [.07, .07, z1 - z0], [0, 0, 0], { m: 'wood' }); }
