// The last seven places of Lullwood, deeper in the dream: noon over a night, antlers with blossoms, light without fire, doors without houses, flowers with faces, seeds that carry furniture, and hills that breathe.
import { HANG, both } from './ground.js';
import { strip, mirror, soft, wave, fans, cracked, pillars, doormats, scales, gingham, quilt, drift, over, strewn } from './lands.js';
import { P, SIDES, N, few, at, dot, petal, ring, daisy, clock, stalk, crown, toadstool, door, lamp, flutter, asleep, cloud, bed, minnow, aim, MOSS, BARK, PALE, STEM, POPPY, MILK, INK } from './kit.js';
const { sin, cos, abs, max, sqrt } = Math;
/** Half of a deer's antlers: a beam that swings out and up, with its points. e: which side. Ends in small clouds of blossom. */
function antler(b, G, g, e, k, tint, leaf) {
  const c = 0xe4d0b0, B = [[.32, 1.1, -.6], [.95, 2.1, -1], [1.9, 3.1, -.9], [2.45, 4.5, -.35], [2.2, 6.1, .3]].map(([u, v, w]) => g(u * e * k, v * k, w * k)); b.limb(c, B, [.24 * k, .21 * k, .17 * k, .12 * k, .04 * k], { n: few(12, 20), seg: few(6, 9), m: 'bark' });
  const ends = [B[4]]; for (const [i, u, v, w] of [[1, .8, 3.3, .3], [2, 1.7, 5, -1.3], [2, 3.3, 3.9, -1.2], [3, 3.6, 5.6, -.6]]) { const q = g(u * e * k, v * k, w * k), m = B[i].map((n, j) => (n + q[j]) / 2 + (j === 1 ? -.12 * k : 0)); b.limb(c, [B[i], m, q], [.13 * k, .1 * k, .03 * k], { n: few(5, 8), seg: few(5, 7), m: 'bark' }); ends.push(q); }
  ends.forEach((p, i) => { crown(b, G, p, k * .62, leaf, tint, { n: 1 }); for (let j = 0; j < few(4, 9); j++) { const a = j * 2.4 + i, h = (j / few(4, 9)) * 1.4 - .4, w = sqrt(max(.1, 1 - h * h)); G.card('flower', [p[0] + cos(a) * w * k * .6, p[1] + h * k * .5, p[2] + sin(a) * w * k * .6], k * .36, [-h, P / 2 - a, j], tint, 1.1); } });
}
/** A deer as big as a hill, asleep under its own wood. */
function deer(b, G, p, a, k, tint, leaf) {
  const g = at(p, a), c = 0xb88a5e, K = v => v * k; b.limb(c, [g(0, K(.7), K(-2.6)), g(0, K(1.05), K(-1.5)), g(0, K(.95), K(-.5)), g(0, K(.62), K(.5)), g(0, K(.42), K(1.25)), g(0, K(.38), K(1.5))], [K(.95), K(.85), K(.72), K(.5), K(.34), K(.12)], { n: few(16, 26), seg: few(10, 16), m: 'hair' }); dot(b, INK, g(0, K(.5), K(1.52)), [K(.17), K(.13), K(.1)], [0, a, 0], { m: 'glaze' }); dot(b, MOSS, g(0, K(.9), K(-4.4)), [K(1.9), K(1.75), K(2.7)], [0, a, 0], { m: 'felt' }); dot(b, MILK, g(0, K(.3), K(.9)), [K(.36), K(.2), K(.5)], [0, a, 0], { m: 'hair' });
  for (const e of SIDES) { b.limb(INK, [g(e * K(.55), K(1.03), K(-.02)), g(e * K(.56), K(.9), K(.16)), g(e * K(.46), K(.93), K(.36))], [K(.022), K(.035), K(.022)], { n: 6, seg: 4, m: 'felt' }); b.add(petal(.24, .5, .5, .6, .7), c, g(e * K(.55), K(1.3), K(-.9)), [0, e > 0 ? a - .2 : a + P + .2, 0], K(1.15), { m: 'hair' }); antler(b, G, g, e, k, tint, leaf); }
  for (let i = 0; i < few(5, 10); i++) { const u = sin(i * 2.4) * 1.5, w = -4.4 + cos(i * 1.7) * 2, y = .9 + 1.7 * sqrt(max(0, 1 - (u / 1.9) ** 2 - ((w + 4.4) / 2.7) ** 2)), q = g(K(u), K(y), K(w)); G.tuft('twigs', q[0], q[2], K(.5), K(.6), 0xffffff, q[1] - .05, few(1, 2)); }
}
/** A toadstool that is its own lamp. */
const glowcap = (b, x, y, z, k, c) => { b.limb(0xc8f0e0, [[x, y - .05, z], [x + k * .05, y + k * .4, z], [x, y + k * .8, z]], [k * .12, k * .08, k * .07], { n: 5, seg: few(6, 9), m: 'felt' }).lathe(c, [[.001, k * .32], [k * .3, k * .24], [k * .5, k * .02], [k * .47, -k * .04], [.001, k * .03]], [x, y + k * .74, z], N, 1, { seg: few(10, 16), glow: 1, boost: .8 }); };
/** A fox made of light, sitting. */
function spirit(b, p, a, k, c) { const g = at(p, a), o = { m: 'cloud', jitter: .05 }, K = v => v * k; b.limb(c, [g(0, K(.15), K(-.25)), g(0, K(.45), K(-.18)), g(0, K(.85), K(.05)), g(0, K(1.1), K(.12))], [K(.34), K(.36), K(.24), K(.17)], { n: 12, seg: few(8, 12), ...o }).limb(c, [g(0, K(1.28), K(.02)), g(0, K(1.25), K(.2)), g(0, K(1.17), K(.42)), g(0, K(1.13), K(.55))], [K(.2), K(.23), K(.1), K(.04)], { n: 9, seg: few(8, 12), ...o }).limb(0xeafff4, [g(K(.1), K(.12), K(-.5)), g(K(.55), K(.2), K(-.45)), g(K(.85), K(.55), K(-.3)), g(K(.8), K(1), K(-.2))], [K(.12), K(.24), K(.24), K(.03)], { n: 14, seg: few(8, 12), ...o }); for (const e of SIDES) { b.limb(c, [g(K(e * .15), K(.75), K(.15)), g(K(e * .15), K(.35), K(.24)), g(K(e * .15), 0, K(.28))], [K(.09), K(.07), K(.08)], { n: 5, seg: 6, ...o }).cone(c, g(K(e * .13), K(1.52), K(.02)), K(.09), K(.32), [0, a, -e * .2], { seg: 5, ...o }); dot(b, INK, g(K(e * .12), K(1.28), K(.35)), K(.035)); } dot(b, INK, g(0, K(1.14), K(.58)), K(.045)); }
/** An orchid with somebody looking out of it. a: which way it looks, s: one petal. */
export function visage(b, p, a, s, c, c2, fur = 0xc87a4a) {
  const g = at(p, a), d = [sin(a), .12, cos(a)], t = (n, w, l, off, col) => ring(b, petal(w, .28, .5, .2, .55), col, p, d, n, l, {}, off); t(3, .44, s * 1.05, P / 6, c); t(2, .5, s * .92, -.1, c2); dot(b, fur, g(0, -s * .02, s * .2), [s * .3, s * .3, s * .22], [0, a, 0], { m: 'hair' }); dot(b, MILK, g(0, -s * .09, s * .34), [s * .19, s * .15, s * .1], [0, a, 0], { m: 'hair' }); dot(b, INK, g(0, -s * .04, s * .45), [s * .04, s * .03, s * .03], N, { m: 'glaze' });
  for (const e of SIDES) { dot(b, INK, g(e * s * .1, s * .08, s * .39), [s * .045, s * .055, s * .03], N, { m: 'glaze' }); dot(b, fur, g(e * s * .26, s * .12, s * .16), s * .1, N, { m: 'hair' }); b.add(petal(.3, .2, .6, .3, .6), c2, g(e * s * .1, -s * .28, s * .2), aim([e * .5, -1, .7]), s * .5, { m: 'felt' }); } b.limb(INK, [g(-s * .07, -s * .12, s * .43), g(0, -s * .16, s * .445), g(s * .07, -s * .12, s * .43)], [s * .008, s * .013, s * .008], { n: 4, seg: 3 });
}
/** One seed of a dandelion, big enough to carry something. Returns where its lower end is. */
function seed(b, p, k) { b.tube(0xe8e4d8, [[p[0], p[1], p[2]], [p[0] + k * .03, p[1] - k * .5, p[2]], [p[0], p[1] - k, p[2]]], k * .012, { n: 5, seg: 4, m: 'cloth' }); const n = few(9, 18); for (let i = 0; i < n; i++) { const a = i * 2 * P / n, q = [p[0] + cos(a) * k * .55, p[1] + k * .26, p[2] + sin(a) * k * .55]; b.tube(MILK, [p, [p[0] + cos(a) * k * .3, p[1] + k * .2, p[2] + sin(a) * k * .3], q], k * .01, { n: 3, seg: 3, m: 'cloth' }); for (let j = 0; j < 3; j++) { const e = a + (j - 1) * .5; b.tube(0xffffff, [q, [q[0] + cos(e) * k * .16, q[1] + k * (.05 + j % 2 * .05), q[2] + sin(e) * k * .16]], k * .007, { n: 1, seg: 3, m: 'cloud' }); } } return [p[0], p[1] - k, p[2]]; }
/** A hill that is somebody asleep. who: 0 a bear, 1 a fox, 2 a rabbit, 3 an elephant. a: where the face looks. */
function sleeper(b, G, p, a, k, who, o = {}) {
  const g = at(p, a), K = v => v * k, R = [0, a, 0], c = o.c ?? [0x8aa452, 0xd08a58, 0xb4b088, 0x90a0a4][who], F = { m: 'felt', dirt: .35 }, d = (u, v, w, x, y, z, col = c, r = R) => b.sph(col, g(K(u), K(v), K(w)), [K(x), K(y), K(z)], r, F);
  d(0, 1.1, -2.6, 2.3, 2.1, 2.9); d(0, 1.6, -4, 1.8, 1.6, 1.7); d(0, 1.05, .6, 1.25, 1.08, 1.15); for (const e of SIDES) { d(e * 1.25, .25, .7, .5, .36, .95); d(e * 1.9, .55, -3.6, .75, .75, 1.3); }
  if (who === 0) { d(0, .8, 1.6, .55, .42, .5, 0xc4c890); for (const e of SIDES) { d(e * .92, 1.95, .35, .38, .4, .22); d(e * .92, 1.95, .5, .22, .24, .14, 0xc4c890); } }
  else if (who === 1) { b.limb(0xf0e0c4, [g(0, K(.85), K(1.2)), g(0, K(.62), K(1.9)), g(0, K(.52), K(2.5))], [K(.6), K(.34), K(.12)], { n: 8, seg: few(8, 12), m: 'felt' }); for (const e of SIDES) b.cone(c, g(K(e * .72), K(2.25), K(.4)), K(.36), K(1.05), [0, a, -e * .22], { seg: 7, m: 'felt' }); b.limb(c, [g(K(1.2), K(.8), K(-5)), g(K(2.7), K(.75), K(-3.6)), g(K(3), K(.65), K(-1.4)), g(K(2.3), K(.5), K(.3)), g(K(1.7), K(.4), K(.9))], [K(.3), K(.85), K(.9), K(.6), K(.08)], { n: 18, seg: few(9, 14), m: 'felt', paint: (x, y, z) => { const w = (x - p[0]) * sin(a) + (z - p[2]) * cos(a); return w > K(-.6) ? 0xf4e8d0 : null; } }); }
  else if (who === 2) { d(0, .82, 1.55, .45, .36, .4, 0xe8e4c8); for (const e of SIDES) b.limb(c, [g(K(e * .4), K(1.8), K(.2)), g(K(e * .6), K(2.75), K(-.5)), g(K(e * .75), K(2.95), K(-1.7)), g(K(e * .8), K(2.7), K(-2.5))], [K(.22), K(.36), K(.36), K(.1)], { n: 10, seg: few(8, 11), m: 'felt' }); d(0, 1.6, -5.6, .8, .75, .75, 0xf4f0e0); }
  else { b.limb(c, [g(0, K(1.05), K(1.4)), g(0, K(.6), K(2.2)), g(K(.35), K(.3), K(2.9)), g(K(1), K(.24), K(3.2)), g(K(1.4), K(.45), K(3))], [K(.5), K(.36), K(.27), K(.2), K(.15)], { n: 14, seg: few(8, 12), m: 'felt' }); for (const e of SIDES) { d(e * 1.55, 1.25, .1, .85, 1.05, .16, c, [0, a - e * .5, 0]); d(e * 1.55, 1.25, .16, .6, .78, .14, 0xd8a8a0, [0, a - e * .5, 0]); } }
  const E = [1.62, 1.55, 1.6, 1.68][who], f = o.eye ?? .55; for (const e of SIDES) b.limb(0x3a3428, [g(K(e * (f + .27)), K(1.42), K(E - .26)), g(K(e * f), K(1.24), K(E - .08)), g(K(e * (f - .27)), K(1.36), K(E + .02))], [K(.035), K(.06), K(.035)], { n: 7, seg: 4, m: 'felt' }); if (who !== 3) dot(b, INK, who === 1 ? g(0, K(.56), K(2.56)) : g(0, K(who ? .95 : 1), K(who ? 1.93 : 2.06)), [K(.2), K(.14), K(.1)], R, { m: 'glaze' });
  // the wood on his back
  for (let i = 0; i < few(4, 7); i++) { const u = sin(i * 2.4) * 1.25, w = -2.9 + cos(i * 2) * 1.5, y = 1.1 + 2.1 * sqrt(max(.05, 1 - (u / 2.3) ** 2 - ((w + 2.6) / 2.9) ** 2)), q = g(K(u), K(y) - .2, K(w)), h = K(.75 + (i % 3) * .28); b.cyl(BARK, [q[0], q[1] + h * .3, q[2]], h * .05, h * .08, h * .8, N, { seg: 5, m: 'bark' }); crown(b, G, [q[0], q[1] + h * .85, q[2]], h * .42, o.leaf ?? 0x7aa85a, o.tint ?? 0xf0d8b0, { n: few(1, 2), cards: few(4, 7) }); }
  for (let i = 0; i < few(6, 14); i++) { const u = sin(i * 1.9 + 1) * 1.7, w = -2.4 + cos(i * 2.7) * 1.9, y = 1.1 + 2.1 * sqrt(max(.02, 1 - (u / 2.3) ** 2 - ((w + 2.6) / 2.9) ** 2)), q = g(K(u), K(y) - .06, K(w)); G.tuft('twigs', q[0], q[2], .8, .9, 0xffffff, q[1], few(1, 2)); }
}

const street = () => -.06;
const moor = (x, z) => { const a = abs(x); return a < 4.2 ? -.06 : a < 4.2 ? 0 : -.06 + soft(4.2, 5.4, a) * .75 + soft(8, 40, a) * (5 + 2.4 * wave(z, 1, x * .1)) + soft(5, 9, a) * .3 * wave(z, 2, x); };
const cave = (x, z) => { const a = abs(x); return a < 4.2 ? -.06 : -.06 + .3 * soft(4.2, 5, a) + 1.4 * soft(6, 13, a) + .15 * soft(4.4, 6, a) * wave(z, 3, x); };
const mirrorsea = x => abs(x) < 3.95 ? -.06 : -.34;
const court = (x, z) => { const a = abs(x); return a < 4.2 ? -.06 : -.06 + .3 * soft(4.2, 4.6, a) + 11 * soft(4.8, 26, a) + soft(8, 20, a) * .7 * wave(z, 1, x * .2); };
const ridge = (x, z) => { const a = abs(x); return a < 4.2 ? -.06 : -.06 - 7 * soft(4.2, 24, a) + 9 * soft(26, 90, a) * (1 + .4 * wave(z, 1, x * .06)); };
const covers = (x, z) => { const a = abs(x); return a < 4.2 ? -.06 : -.06 + .55 * soft(4.2, 5.2, a) + 1.7 * soft(6, 11, a) * (1 + .35 * wave(z, 1, x * .5)) + 9 * soft(14, 44, a) * (1 + .25 * wave(z, 1, x * .12)); };
/** A thorn of stone. d: 1 it stands, -1 it hangs. */
const thorn = (b, x, y, z, r, h, d, c) => b.cone(c, [x, y + d * h / 2, z], r, h, [d > 0 ? 0 : P, x, 0], { seg: few(5, 8), m: 'rock' });

export const DEPTHS = [
  // a street at night, under a sky at noon
  { id: 'twolight', name: 'Noon at Midnight', sub: 'The sky forgot to tell the forest', tune: 'twolight', snow: 0,
    sky: [0x0264b8, 0x4c95cc, 0xbdced7], disc: [0xffffff, [.2, .62, -.76], .02], stars: 0, night: .6, aurora: 0, clouds: 1, fog: 0x1c3048, near: 26, far: 150, sun: [0xa8c0f0, .75, [4, 12, 2]], hemi: [0x8ab0e8, 0x3a4458, .85], lamp: [0xffc868, 2.4], rim: [0xffdc98, 1.3], amb: [0xfff0c0, 1], flakes: 0, ground: 0x2a3440, bed: [18, .3], wet: .5, spark: 0, vbed: [18, .3], vwet: .2, vspark: 0, land: street,
    road: fans('#545660', ['#9696a2', '#868897', '#a6a3b0', '#928f99']), verge: over(drift('#30343e', ['#3c414c', '#282b34'], 1), strewn(['#474c58'], 90, 9, .8)),
    build(b, G, v) {
      const y = 0; const house = (x, z, a, w, h, roof) => { const y = 0, g = at([x, y, z], a), R = [0, a, 0]; b.box(0xb8a894, g(0, h / 2, 0), [w, h, w * .8], R, { m: 'plaster' }).cone(roof, g(0, h + w * .28, 0), w * .82, w * .6, [0, a + P / 4, 0], { seg: 4, m: 'thatch' }).box(0x7a5a48, g(w * .26, h + w * .4, 0), [w * .13, w * .5, w * .13], R, { m: 'brick' }); for (let i = 0; i < 2; i++) for (let j = 0; j < (h > 4 ? 2 : 1); j++) b.box(0xffd47a, g((i - .5) * w * .5, h * .34 + j * h * .42, w * .405), [w * .19, w * .25, .06], R, { glow: 1, boost: 1.15 }).box(0x4a4038, g((i - .5) * w * .5, h * .34 + j * h * .42, w * .42), [.06, w * .25, .06], R, { m: 'wood' }).box(0x6a8a94, g((i - .5) * w * .5 - w * .145, h * .34 + j * h * .42, w * .41), [w * .08, w * .27, .05], R, { m: 'plank' }); door(b, g(0, 0, w * .4), a, h * .36, 0x4a7a8a, 0, 0); b.lights.push([...g(0, h * .4, w * .6), 0xffd080, 7, b.r()]); };
      // two rows of houses, wall to wall, with ivy for coats
      both((s, k) => {
        for (let i = 0; i < 4; i++) { const z = -11.25 + i * 7.5, q = (i + k * 2 + v) % 5, h = 5.6 + [0, 2.2, .8, 3, 1.4][q], x = s * (9.6 + (q % 2) * .4); house(x, z, -s * P / 2, 7 / .8 * .84, h, [0x3a3a4c, 0x54303c, 0x2c4450, 0x463850, 0x3c4238][q]); if (q % 2 === 0) for (let j = 0; j < few(3, 7); j++) { const u = -3 + j * 6 / few(3, 7); G.card('holly', [s * 6.75, 1 + (j * 1.9) % h, z + u], 1.5, [0, -s * P / 2, j], 0x4a7a64, 1); } }
        for (let i = 0; i < 2; i++) { const z = -7.5 + i * 15 + k * 7.5 - 3.75; lamp(b, s * 4.75, 0, z, 4.6, { glow: 0xffd070, boost: 1.5 }); }
        for (let i = 0; i < few(3, 5); i++) { const z = -13 + i * 28 / few(3, 5) + k * 3; b.cyl(0x7a4a3c, [s * 5.4, .3, z], .36, .26, .6, N, { seg: few(8, 12), m: 'plaster' }); dot(b, 0x2c5444, [s * 5.4, 1.1, z], [.55, .62, .55], N, { m: 'felt' }); dot(b, 0x35604c, [s * 5.4, 1.9, z], [.36, .4, .36], N, { m: 'felt' }); }
      });
      // washing, or whatever people hang out at noon at midnight
      if (v !== 1) for (let i = 0; i < 2; i++) { const z = -5 + i * 11, y = 10.4 + i; b.tube(0x24282e, [[-7, y + 1, z], [0, y, z], [7, y + 1, z]], .025, { n: 8, seg: 3, m: 'cloth' }); for (let j = 0; j < 5; j++) { const u = -3.6 + j * 1.8, h = y + u * u * .02; if (i) b.sph(0xffdc90, [u, h - .22, z], [.17, .22, .17], N, { glow: 1, boost: 1.2, lo: 1 }); else cloud(b, [u, h - .45, z], .42, [0xf0f4ff, 0xc8d8f0][j % 2], 4); } }
      if (v === 1) { const g = at([-5.7, y, 4], P / 2); b.box(0x6a4a34, g(0, .62, 0), [1.9, .1, .6], [0, P / 2, 0], { m: 'plank' }).box(0x6a4a34, g(0, 1.12, -.3), [1.9, .5, .08], [0, P / 2, 0], { m: 'plank' }); for (const e of SIDES) b.limb(0x2a3430, [g(e * .75, 0, .2), g(e * .75, .6, .1), g(e * .75, 1.3, -.34)], [.04, .05, .04], { n: 6, seg: 5, m: 'iron' }); b.lathe(0x20243a, [[.001, .36], [.2, .34], [.26, .06], [.42, .05], [.4, 0], [.001, .02]], g(.5, .68, .05), N, 1, { seg: 14, m: 'felt' }); cloud(b, [5.4, 1.5, 6], .8, 0xd8e4f4, few(5, 8)); }
      else if (v === 2) cloud(b, [-5.6, 1, 3], .9, 0xe4ecf8, few(5, 8));
    } },

  // a dry river between banks of heather, and antlers for a roof
  { id: 'antler', name: 'The Antler Wood', sub: 'Nobody here has moved since spring', tune: 'antler', snow: 0,
    sky: [0x6a6a78, 0xa89c94, 0xd8c8a8], disc: [0xfff8e4, [-.32, .2, -.92], .11], stars: 0, night: 0, aurora: 0, clouds: .8, fog: 0xb0a090, near: 12, far: 76, sun: [0xffe4b8, 2.7, [-8, 8, 3]], hemi: [0xf0e4dc, 0x7a6a78, 1.36], lamp: [0xffd8a0, .5], rim: [0xffe8c0, 1.5], amb: [0xfff0c8, 1], flakes: .3, ground: 0x7a6078, bed: [21, .3], wet: 0, spark: 0, vbed: [17, .3], vwet: 0, vspark: 0, land: moor,
    road: cracked('#453d37', ['#857a6b', '#7c7163', '#8e8374', '#746b5d']), verge: over(drift('#6a4e6c', ['#7c5a7c', '#58425c', '#84705c'], 1.4), strewn(['#9a78a0', '#b494b0', '#66704e'], 420, 4, .9)),
    build(b, G, v) {
      const c = 0xd8c4a4;
      both((s, k) => {
        strip(b, 0x8a7c68, s > 0 ? [[3.95, -.1], [4.3, .3], [4.9, .74]] : mirror([[3.95, -.1], [4.3, .3], [4.9, .74]]), { m: 'mud', wob: (i, z) => i === 1 ? [.1 * wave(z, 5, s), .08 * wave(z, 4)] : [0, 0] });
        // antlers as big as the ribs of a ship
        for (let i = 0; i < 2; i++) { const z = -11 + i * 15 + k * 7.5 + (v - 1), A = [[6.2, .2], [6.9, 3.4], [6.1, 7], [3.9, 10], [.9, 11.6]].map(([x, y], j) => [s * x, y, z + sin(j * 1.4) * .7]); b.limb(c, A, [.52, .46, .36, .26, .06], { n: few(14, 24), seg: few(7, 11), m: 'bark' }); for (const [j, x, y, d] of [[1, 5, 5.9, 2.3], [2, 7.9, 10.4, -1.6], [2, 5.3, 9.2, 2.7], [3, 4.9, 13, 1]]) { const e = [s * x, y, z + d], m = A[j].map((n, q) => (n + e[q]) / 2 + (q === 1 ? -.35 : 0)); b.limb(c, [A[j], m, e], [.27, .2, .04], { n: few(6, 9), seg: few(5, 8), m: 'bark' }); } for (let j = 0; j < few(2, 4); j++) dot(b, 0x8a9468, [A[1][0], 2 + j * 1.6, z + .2], [.5, .34, .46], [0, j, 0], { m: 'felt' }); }
        // heather
        for (let i = 0; i < few(11, 22); i++) { const x = s * (5.4 + (i * .618 % 1) * 9), z = -15 + (i + b.r()) * 30 / few(11, 22), r = .5 + b.r() * .6; dot(b, [0x9a6a9c, 0x84587e, 0xb088a8, 0x74704e][i % 4], [x, moor(x, z) + r * .2, z], [r * 1.3, r * .7, r * 1.2], [0, i, 0], { m: 'felt' }); if (i % 3 === 0) G.tuft('grass', x + .8 * s, z, 1.3, 1.1, 0xe0cca0, moor(x + .8 * s, z), 2); }
      });
      const T = [[0xffc8d4, 0xe8a0a8], [0xfff0d8, 0xb8b878], [0xf4c0f0, 0xb890b8]], s = v % 2 ? 1 : -1, x = s * 10.6, z = [0, 3, -4][v]; deer(b, G, [x, moor(x, z) - .25, z], -s * .7, 1.7, ...T[v]);
      if (v === 0) { flutter(b, [6.4, 4.4, -7], -.5, 1, 0xfff0d0, 0xffc8a0, .7); deer(b, G, [12, moor(12, 6), 6], -.9, .8, ...T[1]); } else if (v === 1) { const x = -5.8, z = -4, y = moor(x, z); dot(b, 0xc89a68, [x, y + .34, z], [.42, .32, .6], [0, .5, 0], { m: 'hair' }); dot(b, 0xc89a68, [x + .3, y + .5, z + .52], [.2, .18, .24], [0, .5, 0], { m: 'hair' }); for (const e of SIDES) b.add(petal(.3, .7, .4, .4), 0xc89a68, [x + .3 + e * .13, y + .64, z + .45], [0, e > 0 ? 0 : P, 0], .3, { m: 'hair' }); for (let i = 0; i < 6; i++) dot(b, MILK, [x - .2 + (i % 3) * .16, y + .6 - (i >> 1) * .05, z - .3 + i * .1], .04); }
      else for (let i = 0; i < few(3, 6); i++) { const x = 5.4 + (i % 2) * .7, z = 6 - i * .7; toadstool(b, x, moor(x, z), z, .5 + (i % 3) * .2, 0xe8a070); }
    } },

  // under the ground: a roof of stone, black pillars, and light without fire
  { id: 'foxfire', name: 'Foxfire Hollow', sub: 'Everything that sleeps here glows a little', tune: 'foxfire', snow: 0,
    sky: [0x020a10, 0x04161c, 0x0e5450], disc: [0xc8fff0, [0, .02, -1], .06], stars: 0, night: .95, aurora: 0, clouds: 0, fog: 0x062026, near: 12, far: 78, sun: [0x90e8e0, .9, [3, 12, 4]], hemi: [0x8ad8d4, 0x3a6a66, 1.6], lamp: [0x8affd8, 1.8], rim: [0x8affe0, 1.8], amb: [0xa8ffd8, 1], flakes: .4, ground: 0x142c30, bed: [20, .25], wet: .5, spark: 0, vbed: [20, .3], vwet: .3, vspark: 0, land: cave,
    road: pillars(['#62737d', '#5a6773', '#6d7e87', '#53606c'], '#4eaf9c'), verge: over(drift('#26393e', ['#304a4e', '#1c2c32'], 1), strewn(['#3a5a5a'], 60, 8, .8)),
    build(b, G, v) {
      const C = [0x4affc0, 0x5ae0ff, 0x9affb0, 0xb89aff], W = 0x34484e;
      strip(b, W, [[-3, 13.4], [-7.5, 10.6], [-10.4, 7], [-11.6, 3.4], [-10.6, 1], [-8.4, .1]], { flat: 1, n: few(10, 18), wob: (i, z) => [1.3 * wave(z, 2, i * 1.7) + .5 * wave(z, 5, i), .7 * wave(z, 3, i * 2.1)] }); strip(b, W, [[8.4, .1], [10.6, 1], [11.6, 3.4], [10.4, 7], [7.5, 10.6], [3, 13.4]], { flat: 1, n: few(10, 18), wob: (i, z) => [1.3 * wave(z, 2, i * 2.3 + 1) + .5 * wave(z, 4, i), .7 * wave(z, 3, i * 1.1)] });
      strip(b, 0x2a3c42, [[8.4, 11.6], [4, 12.8], [0, 13.6], [-4, 12.8], [-8.4, 11.6]], { flat: 1, n: few(10, 18), wob: (i, z) => [0, .8 * wave(z, 3, i * 2.9) + .4 * wave(z, 5, i)] });
      both((s, k) => {
        for (let i = 0; i < few(8, 16); i++) { const x = s * (.8 + (i * .618 % 1) * 7), z = -15 + (i + b.r()) * 30 / few(8, 16), h = x * s < 3.6 ? 1.6 + b.r() * 1.6 : 2.4 + b.r() * 4; thorn(b, x, 13.3 - abs(x) * .12, z, .28 + h * .1, h, -1, [0x3a525a, 0x466068][i % 2]); }
        // stones with six sides, like the pipes of an organ
        for (let i = 0; i < few(12, 22); i++) { const x = s * (4.75 + (i % 3) * .95 + (i % 2) * .3), z = -15 + (i + .4) * 30 / few(12, 22), h = .5 + (i % 3) * .75 + ((i * 7) % 5) * .22; b.cyl([0x3c4c56, 0x485c66, 0x34424c][i % 3], [x, h / 2 - .1, z], .56, .58, h, [0, i, 0], { seg: 6, m: 'rock' }); if (i % 4 === k) glowcap(b, x, h - .1, z, .7 + (i % 5) * .2, C[(i + k + v) % 4]); }
        for (let i = 0; i < 2; i++) { const z = -8 + i * 15 + k * 5 - 2, x = s * 8.6; glowcap(b, x, .3, z, 5.4 + i * 1.4, C[(i * 2 + k + v) % 4]); b.lights.push([x - s, 3.4, z, C[(i * 2 + k + v) % 4], 9, b.r()]); }
        for (let i = 0; i < few(4, 8); i++) { const x = s * (2.4 + (i * 1.3) % 6), z = -14 + i * 29 / few(4, 8); G.frond('tip', [x, 12.2, z], i, 1.8 + (i % 3) * .8, .5, -1.45, .1, C[i % 3], [.8, 1]); }
      });
      // foxes
      const F = [[[-5.9, 1.0, 1], .8, 1.5, 0x5affc8], [[6.3, 1.2, 4], -.9, 1.3, 0x9affb0], [[-6.2, 1, 6], .7, 1.4, 0xb8a8ff]][v]; dot(b, 0x3c4c56, [F[0][0], .5, F[0][2]], [1.2, .62, 1.2], N, { m: 'rock' }); spirit(b, ...F); if (v !== 1) spirit(b, [-F[0][0] + .3, .9, F[0][2] - 8], -F[1], .9, 0x8ae8ff);
      if (v === 1) { b.limb(W, [[-9.6, -.5, -2], [-7.6, 5.5, -1.5], [-3.6, 9.9, -.5], [2.5, 10.4, 0], [7, 6, 1], [9.2, -.5, 1.8]], [1.7, 1.1, .9, .9, 1.1, 1.8], { n: few(14, 24), seg: few(7, 11), m: 'rock' }); glowcap(b, 1.2, 11.1, 0, 1.5, 0x5ae0ff); glowcap(b, -1.4, 11, -.3, 1, 0x9affb0); }
      for (let i = 0; i < few(8, 18); i++) b.sph(C[i % 3], [(i % 2 ? 1 : -1) * (4.6 + (i * 1.7) % 4), .8 + (i * 1.3) % 7, -14 + i * 28 / few(8, 18)], .05, N, { glow: 1, boost: 1.6, lo: 1 });
    } },

  // a sea as flat as a table, and doors
  { id: 'doors', name: 'Doors Without Houses', sub: 'Every one of them opens on another day', tune: 'doors', snow: 0,
    sky: [0x3a4a88, 0x9a86a4, 0xe8a88c], disc: [0xfff0d0, [.3, .13, -.94], .1], stars: .1, night: 0, aurora: 0, clouds: .7, fog: 0xb4909c, near: 34, far: 165, sun: [0xffdcc0, 2.6, [7, 8, -2]], hemi: [0xe8d8f0, 0x7a7a94, 1.3], lamp: [0xffd090, .8], rim: [0xffd8b8, 1.4], amb: [0xffd0c0, 1], flakes: 0, ground: 0x7a86a4, bed: [7, .3], wet: .15, spark: 0, vbed: [0, .05], vwet: 1, vspark: .1, land: mirrorsea,
    road: doormats('#3c4454', ['#51808a', '#7c5b7e', '#9d8c5b', '#68799c', '#8d5d5d', '#65826b'], '#ecd39d'), verge: drift('#5c7090', ['#8c8cac', '#b8949c', '#4a6084', '#9aa4bc'], 4),
    build(b, G, v) {
      for (const s of SIDES) b.box(0x4a5468, [s * 3.95, -.16, 0], [.16, .24, 30], N, { m: 'plank' });
      const E = -.36, on = (x, y, z, a, h, c, sky, ajar, o) => { door(b, [x, y, z], a, h, c, sky, ajar, o); if (y < 0) b.box(0xc0b8b4, [x, y + .04, z], [h * .7, .2, h * .4], [0, a, 0], { m: 'plaster' }); return at([x, y, z], a); };
      const A = [[0x3a7a94, 0xc8f0a0], [0xf4c04a, 0x6ad0e8], [0xf0ece0, 0x20285a], [0x8a4a8a, 0xffe0b0], [0x3a8a5a, 0xffd0e0], [0xd85a4a, 0x141c48]];
      both((s, k) => {
        const [c, sky] = A[(v * 2 + k) % 6], z = k ? 5 : -5, g = on(s * 6.6, E, z, -s * .75, 4.6, c, sky, -1.9, { frame: [0xf4ece0, 0xe4c8a0][k] });
        // the other day comes out over the doorstep
        if ((v + k) % 3 === 0) { dot(b, 0x7ab05a, g(0, .02, 1.6), [1.6, .3, 1.9], N, { m: 'felt' }); for (let i = 0; i < few(6, 12); i++) { const q = g(sin(i * 2.4) * 1.1, .2, .6 + (i * .37) % 2.3); if (i % 2) G.tuft('twigs', q[0], q[2], .8, .9, 0xffffff, q[1], 2); else daisy(b, [q[0], q[1] + .35, q[2]], [.1, 1, .3], .24); } } else if ((v + k) % 3 === 1) { cloud(b, g(0, .6, 1.1), .9, 0xffffff, few(4, 7)); cloud(b, g(.5, 2, .9), .5, 0xffffff, 4); } else for (let i = 0; i < few(9, 18); i++) b.sph(0xfff4c0, g(sin(i * 2.4) * (.3 + i * .06), .4 + (i * .53) % 2.8, .3 + (i * .29) % 2.2), .05 + (i % 3) * .02, N, { glow: 1, boost: 1.4, lo: 1 });
        // more and more of them, as far as he can see
        for (let i = 0; i < few(3, 6); i++) { const x = s * (11 + (i * 7.3 + v * 3) % 30), z = -14 + i * 29 / few(3, 6) + k * 2, [c, sky] = A[(i + v + k * 3) % 6]; on(x, E, z, -s * (.3 + (i % 3) * .3), 3.6 + (i % 3) * 1.6, c, sky, i % 2 ? .8 : 0); }
        if (v !== 1) on(s * (3.6 + k), 9.8 + k * 1.6, -3 + k * 8, -s * .4, 2.7, A[(v + k * 2) % 6][0], 0xfff0c0, .9);
        for (let i = 0; i < few(3, 6); i++) b.lathe([0x5a8a6a, 0x6a9a74][i % 2], [[.75, .05], [.7, 0], [.001, .01]], [s * (4.9 + (i * 1.9) % 6), E + .03, -13 + i * 27 / few(3, 6)], [0, i, 0], .6 + (i % 3) * .3, { seg: few(8, 12), m: 'leaf' });
      });
      if (v === 0) for (let i = 0; i < 5; i++) door(b, [14 + sin(i) * .7, E + i * 3.1, -8], -.5 + sin(i * 2) * .4, 2.7, A[i][0], A[i][1], i % 2 ? .8 : 0);
      else if (v === 1) { for (let i = 0; i < 9; i++) b.box(0xe4dcd4, [-8.4 + i * .1, .1 + i * .72, 4 - i * .75], [1.7, .16, .62], [0, -.13, 0], { m: 'plank' }); door(b, [-7.4, 6.1, -3.4], .5, 3.2, POPPY, 0xfff0a8, .8); }
      else for (let i = 0; i < 3; i++) door(b, [5 + i * .9, E, 9 - i * 1.1], -.6, 2.4 - i * .6, A[i][0], A[i][1], .8);
    } },

  // a theatre: steep rows of faces on both sides, and he is on the stage
  { id: 'orchids', name: 'The Orchid Court', sub: 'They were talking about you. Nicely.', tune: 'orchids', snow: 0,
    sky: [0x180c30, 0x4a2058, 0xb05a7c], disc: [0xffd8d8, [-.2, .2, -.96], .07], stars: .5, night: .35, aurora: 0, clouds: .2, fog: 0x4c2850, near: 16, far: 84, sun: [0xffd8d0, 2.4, [-5, 11, 5]], hemi: [0xe8a8e0, 0x4a5a44, 1.3], lamp: [0xffc0e0, .9], rim: [0xffb8e8, 1.6], amb: [0xffd0f4, 1], flakes: .2, ground: 0x3a3a3c, bed: [14, .3], wet: .3, spark: 0, vbed: [17, .3], vwet: .2, vspark: 0, land: court,
    road: scales('#42283c', ['#8f5b7b', '#804f70', '#9b6986', '#734a6d'], '#e2b1c4'), verge: over(drift('#2a4034', ['#36523e', '#203028', '#4a3a50'], 1.2)),
    build(b, G, v) {
      const big = petal(.26, 1.15, 1.5, .5, .75, 1), L = [[0xf4a0d8, 0xd850a8, 0xa86a4a], [0xfff0d8, 0xf0b84a, 0x7a5a4a], [0xc8a0f8, 0x8a4ad0, 0xc88a5a], [0xffb890, 0xf0604a, 0x5a4a44], [0xd8f0a0, 0x9ac84a, 0xb87a5a]];
      both((s, k) => {
        // four rows of seats, each a step higher, and everybody has come
        for (let r = 0; r < 4; r++) { const x0 = 5.5 + r * 2.5, h = .5 + r * 2.1, q = [[x0 - .8, h - 1.9], [x0 - .7, h - .1], [x0 + 1.9, h + .1]]; strip(b, [0x5a4660, 0x4e4058][r % 2], s > 0 ? q : mirror(q), { m: 'plaster', n: few(10, 14) }); const n = few(3, 4) + (r === 0 ? few(1, 1) : 0); for (let i = 0; i < n; i++) { const z = -15 + (i + .3 + (r % 2) * .4) * 30 / n, x = s * (x0 + .3), [c, d, f] = L[(i * 2 + r + k + v) % 5], S = 1.2 + r * .16; visage(b, [x, h + S * 1.05, z], -s * (.85 - r * .1), S, c, d, f); b.limb(STEM, [[x + s * .2, h - .1, z - .2], [x + s * .35, h + S * .5, z - .2], [x, h + S, z - .05]], [.09, .07, .06], { n: 4, seg: 5, m: 'leaf' }); if (r < 2) for (let j = 0; j < 2; j++) b.add(big, [0x4a8a54, 0x3a7848][j], [x, h, z], aim([-s * .2, 1, 0], j * P + .6), 1.9, { m: 'leaf' }); } }
        // the curtain
        for (let i = 0; i < few(7, 13); i++) { const z = -15 + i * 30 / few(7, 13); G.frond('tip', [s * (5 + (i % 3) * 1.6), 13.5, z], i, 4.6 + (i % 4), 1.4, -1.45, .1, [0xc86aa8, 0x7aa868, 0xa060b0][i % 3], [.7, 1]); }
        for (let i = 0; i < 2; i++) { const z = -10 + i * 15 + k * 5; b.cyl(0x6a4a5a, [s * 4.45, .22, z], .22, .28, .5, N, { seg: 8, m: 'gold' }).sph(0xffe0b0, [s * 4.45, .62, z], .24, N, { glow: 1, boost: 1.3, lo: 1 }); b.lights.push([s * 4.4, 1, z, 0xffd0c0, 5, b.r()]); }
      });
      for (let i = 0; i < 2; i++) { const z = -8 + i * 15 + v * 2, y = HANG + 3.4 + i; b.tube(0x5a8a4a, [[-10, y + 3, z], [-5, y + .8, z + .5], [0, y, z], [5, y + .9, z - .5], [10, y + 3, z]], .1, { n: few(10, 18), seg: 5, m: 'leaf' }); visage(b, [i ? 1.8 : -1.8, y - .35, z + .2], i ? -.2 : .2, .9, ...L[(i + v) % 5]); }
      if (v === 0) flutter(b, [6.6, 8.8, 2], -.5, 1.8, 0x4a7af0, 0x9ad8ff, .5); else if (v === 2) flutter(b, [-6.2, 8.6, -4], .5, 1.5, 0xffd04a, 0xfff0b0, .7);
    } },

  // the top of a hill, a blanket, and nothing but sky
  { id: 'dandelion', name: 'The Wish Meadow', sub: 'Breathe out, but gently', tune: 'dandelion', snow: 0,
    sky: [0x065da7, 0x5b9ac0, 0xe4dcc0], disc: [0xffffff, [.26, .34, -.9], .06], stars: 0, night: 0, aurora: 0, clouds: .9, fog: 0x9ab4c4, near: 36, far: 165, sun: [0xfff4e0, 2.79, [6, 11, 4]], hemi: [0xdcecff, 0x90a070, 1.41], lamp: [0xffe8c0, .4], rim: [0xffffff, 1.3], amb: [0xffffff, 1], flakes: .7, ground: 0x7a9a50, bed: [8, .3], wet: 0, spark: 0, vbed: [17, .3], vwet: 0, vspark: 0, land: ridge,
    road: gingham('#2e5072', '#8a8a82', '#ac9557'), verge: over(drift('#55762a', ['#668a34', '#456424', '#7a9440'], 1.6), strewn(['#b89c28', '#b0b0a4'], 60, 4, 1)),
    build(b, G, v) {
      both((s, k) => {
        // the hem of the blanket, over the grass
        const q = [[3.9, .0], [4.25, .03], [4.5, -.12]]; strip(b, 0xc8b070, s > 0 ? q : mirror(q), { m: 'cloth', wob: (i, z) => i ? [.12 * wave(z, 5, s), .05 * wave(z, 7)] : [0, 0], n: few(12, 24) });
        // clocks as tall as towers, few of them, so that there is room for the sky
        for (let i = 0; i < 2; i++) { const z = -8 + i * 15 + k * 6 - 3 + v, x = s * (7 + (i % 2) * 6), y = ridge(x, z), h = 7.5 + ((i + v + k) % 3) * 2.6, p = [x - s * .9, y + h, z]; stalk(b, x, y, z, p, .15, { lean: s * .5, leaves: 0 }); if ((i + v + k) % 4 === 3) { const d = [-s * .3, .5, .7]; for (let j = 0; j < 3; j++) ring(b, petal(.1, .25 + j * .4, .4, .2), 0xf0c428, p, d, few(11, 18), 2.5 - j * .5, {}, j * .2); } else clock(b, p, 2.3 + (i % 2) * .5, 0xf4f4f0); }
        for (let i = 0; i < few(9, 18); i++) { const x = s * (4.7 + (i * .618 % 1) * 7), z = -15 + (i + b.r()) * 30 / few(9, 18); G.tuft('grass', x, z, 1.4, 1, 0xc8dc88, ridge(x, z) - .05, 2); }
        for (let i = 0; i < few(3, 6); i++) seed(b, [s * (5 + (i * 2.3) % 9), 4 + (i * 1.9) % 8, -13 + i * 26 / few(3, 6)], 1 + (i % 3) * .4);
        // what one brings to a picnic
        const z = -4 + k * 8, x = s * 5, y = ridge(x, z); if ((v + k) % 2) { b.box(0xa87a48, [x, y + .42, z], [1.1, .7, .8], [0, s * .4, 0], { m: 'thatch' }).tor(0xa87a48, [x, y + .8, z], .42, .05, [0, s * .4, 0], { seg: few(12, 18), m: 'thatch' }); dot(b, 0xc84a3a, [x + .2, y + .82, z + .1], .2, N, { m: 'glaze' }); } else { b.lathe(0xe8e0d0, [[.001, 0], [.3, 0], [.5, .3], [.44, .62], [.2, .72], [.001, .74]], [x, y + .05, z], N, 1, { seg: few(10, 16), m: 'glaze' }).limb(0xe8e0d0, [[x + .4, y + .3, z], [x + .72, y + .42, z], [x + .8, y + .72, z]], [.1, .07, .05], { n: 6, seg: 6, m: 'glaze' }); }
      });
      if (v === 0) { const p = seed(b, [6.4, 9.6, 1], 3.4); bed(b, [p[0], p[1] - 2.3, p[2]], -.8, 1.15, 0x8ac0f0, 1); for (const e of SIDES) for (const f of SIDES) b.tube(PALE, [p, [p[0] + e * .6 + f * .5, p[1] - 1.4, p[2] + f * .7 - e * .3]], .018, { n: 1, seg: 3, m: 'cloth' }); }
      else if (v === 1) { const p = seed(b, [-6.8, 8.6, -2], 3), g = at([p[0], p[1] - 1.9, p[2]], .7); b.box(0xc8603a, g(0, .5, 0), [.9, .1, .9], [0, .7, 0], { m: 'plank' }).box(0xc8603a, g(0, 1.1, -.42), [.9, 1.2, .09], [0, .7, 0], { m: 'plank' }); for (const e of SIDES) for (const f of SIDES) b.cyl(0xc8603a, g(e * .38, 0, f * .38), .05, .05, 1, N, { seg: 5, m: 'wood' }); dot(b, 0xf0ece4, g(0, .72, .05), [.34, .2, .28], [0, .7, 0], { m: 'hair' }); dot(b, 0xf0ece4, g(.24, .84, .2), [.17, .15, .16], N, { m: 'hair' }); for (const e of SIDES) { b.cone(0xf0ece4, g(.24 + e * .09, 1.0, .2), .05, .12, N, { seg: 4, m: 'hair' }); b.tube(PALE, [p, g(e * .4, 1.7, -.42)], .018, { n: 1, seg: 3, m: 'cloth' }); } }
      else { const p = seed(b, [7, 8.8, 5], 3), g = at([p[0], p[1] - 2.4, p[2]], -.7); b.box(0xf4e4c8, g(0, .8, 0), [1.7, 1.3, 1.4], [0, -.7, 0], { m: 'plaster' }).cone(0xd8604a, g(0, 1.95, 0), 1.45, 1.05, [0, -.7 + P / 4, 0], { seg: 4, m: 'thatch' }).box(0xffe08a, g(.42, .95, .71), [.4, .4, .05], [0, -.7, 0], { glow: 1, boost: 1 }).box(0x4a8a94, g(-.35, .6, .71), [.42, .85, .06], [0, -.7, 0], { m: 'plank' }); dot(b, 0x9ac46a, g(0, .1, 0), [1.4, .3, 1.2], [0, -.7, 0], { m: 'felt' }); const q = seed(b, [-7.2, 6.4, -6], 2); minnow(b, [q[0], q[1] - .3, q[2]], .9, 1.2, 0xffa04a); }
    } },

  // a bed as big as a country
  { id: 'sleeper', name: 'The Sleeping Hills', sub: 'Tiptoe. That one just turned over.', tune: 'sleeper', snow: 0,
    sky: [0x1c2050, 0x545088, 0xb890a4], disc: [0xf4e8d0, [.24, .3, -.92], .09], stars: .7, night: .3, aurora: 0, clouds: .5, fog: 0x7c6c94, near: 26, far: 130, sun: [0xe8dcf8, 2.2, [6, 9, 3]], hemi: [0xc8c0f0, 0x7a6a80, 1.35], lamp: [0xffd8a0, 1.3], rim: [0xffe0c8, 1.4], amb: [0xffe8d8, 1], flakes: .1, ground: 0x7c7490, bed: [8, .3], wet: 0, spark: 0, vbed: [8, .3], vwet: 0, vspark: 0, land: covers, weave: .06667,
    road: quilt(['#5a5a88', '#8a5a6a', '#8f7c5a', '#4c7078', '#76688f', '#64785c'], '#d8ccc0', 6), verge: quilt(['#6a6490', '#84708c', '#5c6a88', '#8c7884'], '#c0b4c4', 8),
    build(b, G, v) {
      both((s, k) => {
        const w = (v * 2 + k) % 4, z = k ? 6 : -4, x = s * 10.6; sleeper(b, G, [x, covers(x, z) - .5, z], -s * .5, 1.65, w); const x2 = s * 27, z2 = k ? -9 : 9; if (v !== 1) sleeper(b, G, [x2, covers(x2, z2) - 1, z2], -s * .3, 3.2, (w + 2) % 4);
        // the sheet, turned back, and pillows
        const q = [[3.9, -.04], [4.2, .3], [4.75, .5], [5.4, .5], [5.8, .2]]; strip(b, 0xb4acc0, s > 0 ? q : mirror(q), { m: 'cloth', n: few(14, 28), wob: (i, z) => i && i < 4 ? [.12 * wave(z, 4, i + s), .1 * wave(z, 5, i)] : [0, 0] });
        for (let i = 0; i < few(2, 3); i++) { const z = -11 + i * 11 + k * 5, x = s * (6.7 + (i % 2) * .8); b.sph([0xc8bcc8, 0xa8a0c4, 0xc4a8a4][(i + k) % 3], [x, covers(x, z) + .4, z], [1.3, .55, .95], [0, i + s, s * .25], { m: 'cloth' }); }
      });
      // the bedstead goes over him
      if (v !== 2) { const W = 0x7a5668, z = v ? 4 : -4; for (const e of SIDES) { b.cyl(W, [e * 5.2, 5.4, z], .3, .36, 11.6, N, { seg: few(8, 14), m: 'wood' }); b.sph(0xd8b070, [e * 5.2, 11.6, z], .55, N, { m: 'gold' }); for (const y of [2, 5, 8]) b.tor(0xd8b070, [e * 5.2, y, z], .36, .08, [P / 2, 0, 0], { seg: few(10, 16), m: 'gold' }); } b.limb(W, [[-5.2, 9.6, z], [-2.6, 11.2, z], [0, 11.8, z], [2.6, 11.2, z], [5.2, 9.6, z]], [.24, .28, .34, .28, .24], { n: few(10, 18), seg: few(6, 9), m: 'wood' }); for (let i = 0; i < 5; i++) { const x = -3 + i * 1.5; b.tube(0xb0a0b8, [[x, 11, z], [x, 9.4 - (i % 2) * .5, z]], .015, { n: 1, seg: 3, m: 'cloth' }); b.sph(0xffe8b0, [x, 9.1 - (i % 2) * .5, z], .2, N, { glow: 1, boost: 1.1, lo: 1 }); } }
      for (let i = 0; i < few(3, 4); i++) { const s = i % 2 ? 1 : -1; cloud(b, [s * (6.5 + i * .5), 6.6 + i * 1.6, -2 + i * 2.5], .45 + i * .22, 0xe8e0f4, few(4, 6)); }
      if (v === 0) flutter(b, [-6.6, 4.9, .5], .4, .7, 0xffb04a, 0xffe08a, .7); else if (v === 1) lamp(b, 5.3, .3, -6, 4.4, { glow: 0xffd8a0 }); else { const x = -5.8, z = 3, y = covers(x, z); b.lathe(0xc87a5a, [[.001, 0], [.5, 0], [.6, .1], [.6, 1.05], [.52, 1.05], [.5, .2], [.001, .15]], [x, y, z], N, 1, { seg: few(12, 20), m: 'glaze' }).tor(0xc87a5a, [x - .6, y + .55, z], .3, .08, N, { seg: few(10, 14), m: 'glaze' }); cloud(b, [x, y + 1.9, z], .4, 0xe8e4f4, 4); }
    } },
];
