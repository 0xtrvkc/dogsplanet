// Six more places of Lullwood: pines that bow, a lake that hangs in the sky, dunes full of umbrellas, trees with butterflies for leaves, moons that ripen on branches, and bark that somebody painted.
import * as THREE from 'three';
import { HANG, both } from './ground.js';
import { strip, soft, wave, logs, seabed, canopies, wing, dust, marbled, drift, over, strewn } from './lands.js';
import { P, SIDES, N, few, rnd, at, dot, petal, ring, lily, tree, lamp, flutter, asleep, cloud, brolly, dew, minnow, minnows, PALE, MILK } from './kit.js';
const { sin, cos, abs, max } = Math;
/** A pine that grows a little to the side before it remembers to grow up, so that it seems to bow. s: to which side. */
function pine(b, G, x, z, h, s, o = {}) {
  const y = (o.y ?? 0) - .3, c = o.c ?? 0x8a6248, w = o.bow ?? 1.9, r = h * .032, g = (u, v, t = 0) => [x + u * s * w, y + v, z + t], up = o.lean ?? .3, pts = [g(0, 0), g(.55, .45), g(1.05, 1.15), g(1.12, 2.3), g(1.02, h * .4), g(1.02 + up * .4, h * .7), g(1 + up, h)];
  b.limb(c, pts, [r * 1.3, r * 1.25, r * 1.15, r, r * .85, r * .55, r * .12], { n: few(12, 22), seg: few(6, 9), m: 'bark' }); const m = few(16, 30);
  for (let i = 0; i < m; i++) { const t = i / m, l = h * (.3 - t * .23) * (.85 + (i % 3) * .12), v = h * (.42 + t * .57), u = 1.02 + up * Math.max(0, (v / h - .4) / .6) ** 1.4; G.frond('bough', g(u, v), i * 2.4 + x, l, l * .62, .28, .75, [o.leaf ?? 0x8ab85a, o.leaf2 ?? 0xa8cc6a, 0x7aa858][i % 3], [.55, 1]); } return g;
}
/** A full moon that has ripened on a branch. */
const moon = (b, p, r, c = 0xfff4d0) => { b.sph(c, p, r, N, { glow: 1, boost: 1.25, lo: r < .6 }); for (let i = 0; i < 5; i++) { const a = i * 1.3 + .4, d = [cos(a) * .75, sin(a) * .6, .55]; dot(b, 0xe8d8a8, d.map((k, j) => p[j] + k * r * .93), [r * (.2 - i * .02), r * (.2 - i * .02), r * .1], [0, a > 1.6 && a < 4.7 ? -.9 : .9, 0], { glow: 1, boost: .8 }); } b.tube(PALE, [[p[0], p[1] + r * .95, p[2]], [p[0] + r * .06, p[1] + r * 1.3, p[2]], [p[0], p[1] + r * 1.7, p[2]]], r * .045, { n: 4, seg: 4, m: 'bark' }); b.add(petal(.3, .5, .9, .2), 0x9ac8a0, [p[0], p[1] + r * 1.12, p[2]], [0, p[0], 0], r * .75, { m: 'leaf' }); };
/** A tree whose leaves are butterflies. They all sit with their wings open, and a few are just leaving. */
function winged(b, G, x, z, h, tint, o = {}) { const y = o.y ?? 0, tips = tree(b, G, x, z, h, { y, r: h * .036, twist: .5, arms: 6, reach: h * .32, c: o.c ?? 0x9a8474, crowns: false, bend: o.bend ?? N }); tips.forEach((p, i) => { const n = few(17, 34), r = h * (i ? .15 : .19); for (let j = 0; j < n; j++) { const e = j * 2.39996 + i, v = 1 - (j + .5) * 2 / n, q = Math.sqrt(1 - v * v), k = .55 + (j * .618 % 1) * .6; G.card('fir', [p[0] + cos(e) * q * r * k * 1.3, p[1] + v * r * k + r * .25, p[2] + sin(e) * q * r * k * 1.3], h * .062 * (.8 + (j % 3) * .18), [-.6 + sin(j * 3) * .7, P / 2 - e, sin(j) * 1.2], tint[(i + j) % tint.length], .8 + v * .25); } }); return tips; }
/** Bark that somebody painted from top to bottom: long strips of every colour. */
const stripes = (cols, x0, z0) => (x, y, z) => { const a = Math.atan2(z - z0, x - x0), k = Math.floor((a + P) * 1.6 + sin(y * .55 + x0) * 1.1 + sin(y * 1.7 + a * 3) * .5); return cols[(k % cols.length + cols.length) % cols.length]; };
const PAINT = [0x5ab88a, 0xf08a4a, 0x7a6ad0, 0xe85a7a, 0x4a9ad0, 0xb8d85a, 0xf4c84a, 0xc87ab8];
/** A paint brush as tall as a tree, standing on its handle with its head in the leaves. */
function brush(b, p, h, c, t = .1) { const g = (u, v) => [p[0] + u + t * v, p[1] + v, p[2]]; b.limb(0xe8b060, [g(0, -.2), g(0, h * .2), g(0, h * .5), g(0, h * .68)], [h * .012, h * .03, h * .026, h * .02], { n: 9, seg: few(7, 10), m: 'wood' }).limb(0xc8ccd4, [g(0, h * .67), g(0, h * .73), g(0, h * .8)], [h * .024, h * .03, h * .036], { n: 4, seg: few(8, 12), m: 'iron' }).limb(0x6a4a38, [g(0, h * .79), g(0, h * .86)], [h * .036, h * .048], { n: 3, seg: few(8, 12), m: 'hair' }).limb(c, [g(0, h * .85), g(0, h * .91), g(h * .006, h * .97), g(h * .02, h * 1.02)], [h * .05, h * .052, h * .03, h * .004], { n: 7, seg: few(8, 12), m: 'glaze' }); for (let i = 0; i < 3; i++) dot(b, c, g(h * (.03 - i * .03), h * (.8 - i * .05)), [h * .01, h * .024, h * .01], N, { m: 'glaze' }); }

/** A mountain on the left, nothing on the right, and a valley far below. */
const ledge = (x, z) => x < -4 ? -.06 + 13 * soft(-4.4, -13, x) + 9 * soft(-13, -50, x) : x < 4 ? -.06 : -.06 - 15 * soft(4.2, 8, x) + 7 * soft(16, 60, x) * (1 + .5 * wave(z, 1, x * .1));
const basin = (x, z) => { const a = abs(x); return a < 4.2 ? -.06 : -.06 + .5 * soft(4.2, 6, a) + 5.5 * soft(9, 30, a) * (1 + .3 * wave(z, 1, x * .3)); };
const dunes = (x, z) => { const a = abs(x); return a < 4.2 ? -.06 : -.06 + .5 * soft(4.2, 7, a) + soft(6, 18, a) * (2.6 + 2.2 * wave(z, 1, x * .16 + (x > 0 ? 2 : 0))) + soft(20, 60, a) * (7 + 3 * wave(z, 1, x * .07)); };
const plain = (x, z) => abs(x) < 4.2 ? -.06 : -.06 + .12 * soft(4.2, 6, abs(x)) + soft(18, 60, abs(x)) * 1.5;
const lunar = (x, z) => { const a = abs(x); return a < 4.2 ? -.06 : -.06 + soft(4.2, 8, a) * (.35 + .3 * wave(z, 2, x)) + soft(14, 40, a) * (3.4 + 2.4 * wave(z, 1, x * .17)); };
const waves = (x, z) => { const a = abs(x); return a < 4.2 ? -.06 : -.06 + soft(5, 16, a) * (1 + .8 * wave(z, 1, x * .24)) + soft(16, 50, a) * (3 + 2 * wave(z, 1, x * .1)); };
/** A crater: a rim, and a floor lower than what is round it. */
const crater = (b, x, y, z, r, c) => b.lathe(c, [[r * 1.5, -.05], [r * 1.22, r * .1], [r * 1.02, r * .3], [r * .9, r * .27], [r * .74, r * .08], [r * .4, r * .02], [.001, r * .03]], [x, y, z], [0, x, 0], 1, { seg: few(12, 20), m: 'mud', jitter: .06 });

export const DREAMS = [
  // a ledge in the mountains: a cliff on one side, a valley on the other
  { id: 'crooked', name: 'The Bowing Pines', sub: 'After you. No, after you.', tune: 'crooked', snow: 0,
    sky: [0x2a4a6a, 0x6a8ea4, 0xd0c8b8], disc: [0xfff4e0, [.5, .3, -.8], .05], stars: 0, night: 0, aurora: 0, clouds: .9, fog: 0x8a9eac, near: 16, far: 105, sun: [0xffeccc, 2.9, [8, 10, 3]], hemi: [0xc8dcec, 0x5a6458, 1.4], lamp: [0xffe0a0, .3], rim: [0xfff0d0, 1.3], amb: [0xe8f0f4, 1], flakes: .15, ground: 0x5a6a68, bed: [8, .4], wet: 0, spark: 0, vbed: [17, .25], vwet: .1, vspark: 0, land: ledge,
    road: logs(['#72695f', '#827567', '#69615b', '#7c6d5b'], '#322e2c', '#b0a080'), verge: over(drift('#3f5648', ['#4e6a54', '#34483e', '#5c7258'], 1.3)),
    build(b, G, v) {
      const cliff = [[-5.4, 17], [-7.4, 12.6], [-6.2, 10.4], [-7.2, 7.4], [-5.6, 5.4], [-6.1, 3], [-4.7, 1.3], [-4.5, .2], [-3.9, -.1]]; strip(b, 0x7c7a78, cliff, { flat: 1, n: few(12, 20), wob: (i, z) => i > 7 ? [0, 0] : [.55 * wave(z, 2, i * 2) + .3 * wave(z, 5, i * 3), .4 * wave(z, 3, i)], paint: (x, y, z) => [null, 0x6e6c70, 0x8a8480][Math.floor(abs(sin(x * 3.1 + y * 1.7 + z * .9)) * 2.99)] });
      strip(b, 0x5a5450, [[3.85, -.02], [4.35, -.12], [4.5, -1.2], [5.2, -3.4], [5, -7]], { flat: 1, wob: (i, z) => i ? [.18 * wave(z, 4, i), 0] : [0, 0] });
      for (let i = 0; i < few(8, 15); i++) { const z = -14 + i * 28 / few(8, 15), y = [1.35, 5.5, 10.5][i % 3]; dot(b, [0x5a7a48, 0x6a8a50][i % 2], [-5.3 - (i % 3) * .5, y, z], [.8, .22, 1.1], N, { m: 'felt' }); G.frond('bough', [-4.9 - (i % 3) * .5, y, z], .2 + sin(i) * .5, 1.3, .6, .3, 1.5, 0x9ac880, [.5, 1]); }
      // pines grow out of the wall and bow over him
      for (let i = 0; i < few(3, 5); i++) { const z = -13 + i * 27 / few(3, 5) + v, y = 6 + (i % 2) * 2.4, h = 8.4, g = (u, w, t = 0) => [-6.4 + u, y + w, z + t]; b.limb(0x6a5046, [g(-.6, -.6), g(1, -.1), g(2.6, 1.2), g(4.2, 3.6), g(6.2, 5.6), g(9.2, 6.3)], [.5, .44, .36, .28, .18, .04], { n: few(12, 20), seg: few(6, 9), m: 'bark' }); for (let j = 0; j < few(12, 24); j++) { const t = j / few(12, 24), q = g(3.4 + t * 5.8, 2.6 + 3.8 * sin(t * 1.5) + .1); G.frond('bough', q, j * 2.4, 2.6 - t * 1.5, 1.6 - t * .7, .1, .9, [0x4a8058, 0x5c9464, 0x3c6c50][j % 3], [.5, 1]); } }
      // the fence, and the tops of the pines that stand down there
      for (let i = 0; i < 6; i++) { const z = -12.5 + i * 5; b.limb(0x8a7460, [[4.15, -.4, z], [4.2, .6, z], [4.15, 1.25, z]], [.1, .085, .08], { n: 4, seg: 6, m: 'bark' }); for (const y of [.62, 1.1]) b.tube(0xb8a480, [[4.18, y, z], [4.2, y - .16, z + 2.5], [4.18, y, z + 5]], .035, { n: 5, seg: 4, m: 'cloth' }); }
      for (let i = 0; i < few(6, 11); i++) { const x = 8.5 + (i * 5.3) % 24, z = -14 + i * 28 / few(6, 11); pine(b, G, x, z, 13 + (i * 3) % 6, i % 2 ? 1 : -1, { y: -14 - (i % 3), c: 0x5a4a44, leaf: 0x3c6a54, leaf2: 0x4e7e60, lean: .5, bow: 1.4 }); }
      if (v === 0) { strip(b, 0xa8c4d0, [[-6.4, 18], [-6.6, 12], [-5.6, 8], [-5.4, 4], [-4.9, .4]], { m: 'glaze', from: 3, to: 5.6, n: 3, wob: (i, z) => [.3 * sin(z * 5 + i), 0] }); for (let i = 0; i < few(4, 7); i++) dot(b, 0xd0e0e4, [-4.7 + b.r() * .5, .15, 3 + b.r() * 2.6], [.4, .24, .4], N, { m: 'cloud' }); }
      else if (v === 1) { const g = at([-4.6, .2, 2], .9); b.limb(0x7a5c4a, [g(0, -.4), g(0, 1.8), g(.1, 3.4), g(-.5, 5), g(-1.6, 5.7), g(-2.7, 5.1)], [.7, .54, .5, .4, .32, .16], { n: few(16, 28), seg: few(8, 12), m: 'bark' }); asleep(b, (u, w, t = 0) => g(u, 2.1 + w, .53 + t), 1, 0x2a1a14); dot(b, 0x8a6650, g(0, 1.85, .56), [.16, .22, .2], N, { m: 'bark' }); for (let i = 0; i < few(10, 18); i++) { const t = i / few(10, 18); G.frond('bough', g(-.4 - t * 2.3, 5 + sin(t * 3) * .7), i * 2.4, 2 - t * .5, 1.1, .3, 1.1, [0x5a9464, 0x6ca870][i % 2], [.6, 1]); } }
      else { lamp(b, -4.6, 0, 5, 3.8, { glow: 0xffd888 }); lamp(b, -4.6, 0, -8, 3.8, { glow: 0xffd888 }); }
    } },

  // on the bottom of a lake: sand below, water for a ceiling
  { id: 'drowned', name: 'The Lake Above', sub: 'Please don’t pull the plug', tune: 'drowned', snow: 0,
    sky: [0x02303c, 0x0a5a64, 0x3f9c94], disc: [0xd8fff0, [.12, .58, -.8], .02], stars: 0, night: .2, aurora: 0, clouds: 0, fog: 0x14646c, near: 9, far: 74, sun: [0xc8fff0, 2.2, [3, 13, -2]], hemi: [0x7ae0dc, 0x2a5a60, 1.6], lamp: [0xb0fff0, .9], rim: [0xb0fff0, 1.5], amb: [0xc8fff8, 1], flakes: .6, ground: 0x2a6a70, bed: [17, .3], wet: 0, spark: 0, vbed: [17, .25], vwet: 0, vspark: 0, land: basin,
    road: seabed('#4c7676', '#2c5458', '#8cb8ac'), verge: over(drift('#2f5a5e', ['#3f7072', '#234a50', '#4a8078'], 1.6)),
    build(b, G, v) {
      strip(b, 0x2f9c9c, [[46, 13.4], [24, 13.2], [12, 13], [6, 12.8], [0, 12.7], [-6, 12.8], [-12, 13], [-24, 13.2], [-46, 13.4]], { glow: 1, boost: .42, n: few(14, 24), wob: (i, z) => [0, .35 * wave(z, 3, i * 2.2) + .2 * wave(z, 5, i)], paint: (x, y, z) => [0x3cb0a8, 0x268a90, 0x6ed0c0, 0x2f9c9c][Math.floor(abs(sin(x * .37 + z * .6) + cos(z * .42 - x * .8)) * 1.99)] });
      const pad = (x, z, r, c) => { b.lathe(c, [[.001, -.1], [r * .5, -.08], [r * .95, -.02], [r, .1]], [x, 12.5, z], [0, x, 0], 1, { seg: few(10, 16), m: 'leaf', jitter: .04 }); for (let i = 0; i < few(4, 7); i++) { const a = i * 2 * P / few(4, 7); b.tube(0x9a6a7a, [[x, 12.36, z], [x + cos(a) * r * .5, 12.4, z + sin(a) * r * .5], [x + cos(a) * r * .9, 12.46, z + sin(a) * r * .9]], r * .03, { n: 2, seg: 3, m: 'leaf' }); } };
      both((s, k) => {
        // stems go all the way up, like the pillars of a church
        for (let i = 0; i < 3; i++) { const z = -11 + i * 10 + k * 5 - 2.5, x = s * (5.6 + (i % 2) * 2.6), y = basin(x, z); b.limb(0x3f7a5c, [[x, y - .3, z], [x + s * .5, 3.4, z + .3], [x - s * .3, 8, z - .2], [x, 12.5, z]], [.42, .27, .24, .2], { n: few(10, 18), seg: few(6, 9), m: 'leaf' }); pad(x, z, 2.7 + (i % 2) * .7, [0x3f8a5a, 0x57a068][(i + k) % 2]); if (i % 2 === 0) ring(b, petal(.26, .9, 1.5, .3, .7), [0xf0a8c0, 0xf4d8dc], [x, y + .1, z], [0, 1, 0], 7, 1.2, { m: 'felt' }); }
        for (let i = 0; i < few(3, 6); i++) pad(s * (11 + (i * 4.1) % 14), -13 + i * 27 / few(3, 6), 2 + (i % 3) * .8, [0x3f8a5a, 0x2f7458][i % 2]);
        // weed that sways
        for (let i = 0; i < few(12, 24); i++) { const x = s * (4.7 + (i * .618 % 1) * 8), z = -15 + i * 30 / few(12, 24), y = basin(x, z); for (let j = 0; j < 2; j++) G.frond('tip', [x, y, z], i * 2.4 + j * 2, 3 + (i % 4) * .9, .8, 1.5, .5, [0x3fa088, 0x6ac090, 0xb07a90][i % 3], [.5, 1]); }
        minnows(b, [s * 6.4, 4.4 + k, -6 + k * 9], s * .7, few(6, 12), [0xf0905a, 0xf0c860][k]); for (let i = 0; i < few(5, 9); i++) dew(b, [s * rnd(b, 4.6, 8), 1 + (i * 2.3) % 9, rnd(b, -14, 14)], .08 + (i % 3) * .06);
        if (v !== k) lily(b, [s * 2.4, 11.2, -7 + k * 9], [.1, -1, .2], 1.4, [0xf0a8c0, 0xf4e8e0][k]);
      });
      // what fell in: a rowing boat, a street lamp that still works, a snail as big as a house
      if (v === 0) { const g = at([-7, .9, 3], .7); b.limb(0x8a5a4a, [g(.3, .5, -2.4), g(.1, 0, -1.3), g(0, -.1, 0), g(-.1, 0, 1.3), g(-.3, .4, 2.5)], [.06, .6, .78, .6, .06], { n: 16, seg: 10, m: 'plank' }); minnow(b, [4.8, 7.6, -5], .4, 3.2, 0xe87040, 0xf0c0a0); }
      else if (v === 1) { lamp(b, 5, .1, 2, 5, { glow: 0xffe0a0 }); minnow(b, [-5.4, 8, -4], -.5, 3, 0xf0b84a, MILK); minnow(b, [-7.6, 6.6, 0], -.3, 2.2, MILK, 0xf09a7a); }
      else { const g = at([6.8, .9, -2], -.6), q = []; for (let i = 0; i < 16; i++) { const a = i * .62, r = 1.9 * .87 ** i; q.push(g(cos(a) * r, 1.3 + sin(a) * r, i * .07)); } b.limb(0xd8a890, q, q.map((_, i) => .95 * .87 ** i), { n: few(30, 50), seg: few(8, 12), m: 'glaze' }); dot(b, 0x24383c, g(1.95, .55, 0), [.5, .7, .62], N, { m: 'felt' }); }
    } },

  // red dunes, and one lane of umbrellas for each paw print
  { id: 'umbrella', name: 'Umbrella Grove', sub: 'Ninety-nine trees and one umbrella', tune: 'umbrella', snow: 0,
    sky: [0x3a2850, 0xb05a44, 0xe8b070], disc: [0xffd890, [.24, .1, -.96], .13], stars: .25, night: .12, aurora: 0, clouds: .3, fog: 0xc07a58, near: 34, far: 165, sun: [0xffb878, 3.1, [8, 5, -4]], hemi: [0xf0b8a0, 0x7a4a40, 1.2], lamp: [0xffc070, .5], rim: [0xffc890, 1.5], amb: [0xffd0a0, 1], flakes: .1, ground: 0x9a5a40, bed: [17, .35], wet: 0, spark: 0, vbed: [17, .2], vwet: 0, vspark: 0, land: dunes,
    road: canopies('#5a4a50', [['#4f7276', '#81958e'], ['#745a72', '#988792'], ['#877b58', '#a19a80'], ['#566482', '#848f9e']]), verge: over(drift('#93553a', ['#a8684a', '#7e4532', '#b47a54'], 4)),
    build(b, G, v) {
      const dragon = (x, z, h, w, c) => { const y = dunes(x, z), n = few(6, 10); b.limb(0x9a7466, [[x, y - .3, z], [x + .12, y + h * .3, z], [x, y + h * .55, z]], [h * .1, h * .06, h * .065], { n: 8, seg: few(7, 11), m: 'bark' }); for (let i = 0; i < n; i++) { const a = i * 2 * P / n + x, q = w * (.5 + (i % 2) * .32); b.limb(0x9a7466, [[x, y + h * .53, z], [x + cos(a) * q * .38, y + h * .7, z + sin(a) * q * .38], [x + cos(a) * q, y + h * .86, z + sin(a) * q]], [h * .042, h * .028, h * .012], { n: few(4, 6), seg: 5, m: 'bark' }); } b.lathe(c, [[.001, h * .16], [w * .45, h * .13], [w * .85, h * .055], [w * 1.02, -h * .02], [w * .9, -h * .055], [.001, -h * .02]], [x, y + h * .9, z], N, 1, { seg: few(14, 24), m: 'felt', jitter: .05 }); };
      const C = [0x2f7a84, 0xd84a3c, 0xe8b04a, 0x8a5a9a, 0xf0e0c8];
      // umbrellas as big as circus tents
      both((s, k) => { const z = -6 + k * 11 + v * 2, x = s * (8.6 + (v + k) % 2 * 1.6), t = [.12, 0, -s * .16]; brolly(b, [x, dunes(x, z) + 6.6, z], v, 6.2, C[(v * 2 + k) % 5], t); if (v !== 1) brolly(b, [s * 24, dunes(s * 24, -z) + 5, -z], v, 7, C[(v + k * 2 + 1) % 5], [.2, 0, s * .3]);
        for (let i = 0; i < few(4, 7); i++) { const x = s * (4.9 + (i * 1.7) % 3), z = -14 + i * 29 / few(4, 7), c = C[(i * 2 + k + v) % 5]; if (i % 3 === 0) brolly(b, [x, dunes(x, z) + .5, z], i, .95, c, [1.1, i, .3]); else { b.limb(c, [[x, dunes(x, z) - .1, z], [x + .06, dunes(x, z) + .8, z], [x + .1, dunes(x, z) + 1.7, z]], [.03, .15, .05], { n: 7, seg: 7, m: 'cloth' }).tube(0x4a342c, [[x + .1, dunes(x, z) + 1.6, z], [x + .12, dunes(x, z) + 2, z], [x + .26, dunes(x, z) + 2.08, z], [x + .32, dunes(x, z) + 1.94, z]], .03, { n: 7, seg: 5, m: 'wood' }); } } });
      if (v === 1) { dragon(-19, 4, 9, 5.4, 0x7a7a44); dragon(21, -7, 8, 5, 0x6a7a48); for (let i = 0; i < few(4, 7); i++) brolly(b, [-7 - (i * 2.7) % 9, 9 + i * 1.6, 7 - i * 3.4], i, 1.2 + (i % 2) * .5, C[i % 5], [.25, 0, .3 * (i % 2 ? 1 : -1)]); }
      else if (v === 0) { cloud(b, [6.4, 6.6, 9], 1.5, 0xe0c4c8, few(4, 8)); for (let i = 0; i < few(8, 16); i++) dew(b, [6.4 + sin(i * 2.4) * 1.1, 1.5 + (i * .37) % 4.2, 9 + cos(i * 2.4) * .8], .05); }
      else lamp(b, -5, 0, -3, 4.6, { glow: 0xffd080 });
    } },

  // white birches in a sea of orange, and a road like a blue wing
  { id: 'monarch', name: 'Butterfly Autumn', sub: 'The leaves fall up here', tune: 'monarch', snow: 0,
    sky: [0x5a8aa8, 0xa8c0c0, 0xe8d0a0], disc: [0xfffaf0, [.3, .42, -.85], .05], stars: 0, night: 0, aurora: 0, clouds: .4, fog: 0xccaa78, near: 14, far: 84, sun: [0xffeccc, 3, [6, 11, 4]], hemi: [0xf4e4d0, 0xa0603a, 1.35], lamp: [0xffd090, .4], rim: [0xffe0b0, 1.3], amb: [0xff8a2a, 1], flakes: .8, ground: 0xa8602c, bed: [17, .35], wet: .2, spark: 0, vbed: [17, .3], vwet: 0, vspark: 0, land: plain,
    road: wing('#252a3d', ['#4a7c9f', '#558caf', '#436e92', '#5f9bb3'], '#dbe3e7'), verge: over(drift('#8a4a1e', ['#a85e24', '#6e3818', '#b8782c'], 1.4), strewn(['#c8742a', '#d8943c', '#a84e1e', '#e0ac4c'], 420, 9, .62)),
    build(b, G, v) {
      const T = [0xff8a2a, 0xffa83a, 0xf46a1e, 0xffc85a];
      both((s, k) => {
        const n = few(15, 26); for (let i = 0; i < n; i++) { const x = s * (4.9 + (i * .618 % 1) * (i % 3 ? 15 : 3)), z = -15 + (i + b.r() * .7) * 30 / n, r = .15 + b.r() * .13, d = rnd(b, -.7, .7), q = i * 1.7; b.limb(0xdcd4c8, [[x, -.3, z], [x + d * .3, 5, z], [x + d * .7, 10.5, z + d * .4], [x + d, 17, z]], [r * 1.3, r, r * .85, r * .5], { n: few(16, 26), seg: few(6, 8), m: 'plaster', paint: (X, Y, Z) => sin(Y * 3.1 + q) + sin(Y * 7.7 + q * 2) + .7 * sin(Math.atan2(Z - z, X - x) * 2 + q) > 1.55 ? 0x3a3230 : Y < .6 ? 0x6a5a50 : null });
          if (i % 3 === 0) for (let j = 0; j < few(12, 26); j++) { const a = j * 2.4, h = 8 + (j * .37 % 1) * 5, w = .5 + (j * .618 % 1) * 1.9; G.card('fir', [x + d * .7 + cos(a) * w, h, z + sin(a) * w], .62 + (j % 3) * .12, [-.6 + sin(j * 3) * .7, P / 2 - a, sin(j) * 1.2], i % 9 === 3 ? 0x7ab4f4 : T[(i + j) % 4], .8 + (j % 3) * .12); } }
        for (let i = 0; i < few(12, 26); i++) { const a = i * 1.7; G.card('fir', [s * (4.6 + (i * 1.9) % 7), .3 + (i % 3 ? .1 : (i * 1.37) % 7), -15 + (i * 4.7) % 30], .55 + (i % 3) * .14, i % 3 ? [-1.4, a, 0] : [-.5 + sin(a) * .6, a, cos(a) * .5], T[i % 4], 1.05); }
      });
      for (let i = 0; i < few(7, 14); i++) G.card('fir', [-4 + (i * 2.3) % 8, HANG + (i * .9) % 4, -14 + i * 28 / few(7, 14)], .8, [-.3 + sin(i) * .4, i, sin(i * 2) * .5], T[i % 4], 1.1);
      if (v === 0) { flutter(b, [-5.6, 5.6, 1], .5, 2.8, 0xf47a22, 0xffb84a, .55); flutter(b, [5.4, 2.8, 8], -.5, 1.5, 0x5a9af0, 0xb8dcff, .9); }
      else if (v === 1) { const x = 5.6, z = 0, y = 0; b.box(0xa87a50, [x, y + 1.65, z], [1.5, 1.1, 1.1], [0, -.4, 0], { m: 'plank' }).cone(0x3a6a84, [x, y + 2.6, z], 1.25, .9, [0, .4, 0], { seg: 4, m: 'thatch' }).cyl(0xdcd4c8, [x, y + .5, z], .1, .12, 1.3, N, { seg: 6, m: 'bark' }); for (let i = 0; i < 4; i++) { const g = at([x, y + 1.55, z], -.4); dot(b, 0x4a2c1c, g(-.45 + (i % 2) * .5, i > 1 ? .28 : -.12, .56), [.13, .13, .05]); } flutter(b, [x - .4, y + 3.4, z + .4], .3, .9, 0xffa83a, 0xffe08a, .7); }
      else { const x = -5.4, z = -3, y = 0; b.limb(0xb8a888, [[x, y + 3.6, z], [x, y + 2.8, z], [x + .05, y + 2, z], [x, y + 1.3, z]], [.05, .4, .46, .06], { n: 10, seg: few(8, 12), m: 'felt' }).limb(0xdcd4c8, [[x - 1.6, y - .2, z], [x - 1.5, y + 2.6, z], [x - .6, y + 3.9, z], [x + .6, y + 3.7, z]], [.2, .14, .1, .04], { n: 9, seg: 6, m: 'bark' }); asleep(b, (u, w, t = 0) => [x + .03 + u, y + 2.4 + w, z + .46 + t], .44); flutter(b, [5.6, 6.6, 5], -.8, 2.4, 0xf47a22, 0xffd06a, .4); }
    } },

  // the moon itself: grey dust, craters, no leaf anywhere
  { id: 'moths', name: 'Moth Moon', sub: 'Pick only the ripe ones', tune: 'moths', snow: 0,
    sky: [0x020208, 0x07081a, 0x20243c], disc: [0x5a8ad8, [-.2, .3, -.93], .2], stars: 1, night: 1, aurora: 0, clouds: 0, fog: 0x1c1e2e, near: 26, far: 150, sun: [0xf4f0e8, 2.7, [-8, 8, 5]], hemi: [0x8a94b8, 0x3a3a44, .85], lamp: [0xfff0c0, 1], rim: [0xc8d4ff, 1.6], amb: [0xf4f0ff, 1], flakes: .1, ground: 0x55565c, bed: [12, .3], wet: 0, spark: .25, vbed: [12, .2], vwet: 0, vspark: .2, land: lunar,
    road: dust('#6c6c72', '#48484f', '#9a9a9e'), verge: over(drift('#65656c', ['#7c7c82', '#4c4c54', '#88868a'], 1)),
    build(b, G, v) {
      both((s, k) => {
        for (let i = 0; i < few(5, 8); i++) { const r = .5 + ((i * 5 + v) % 4) * .55, x = s * (5 + r + (i * 3.7) % 15), z = -12.5 + i * 25 / few(5, 8) + k * 2; crater(b, x, lunar(x, z), z, r, [0x74747a, 0x62626a][i % 2]); }
        for (let i = 0; i < few(8, 15); i++) { const x = s * (4.6 + (i * 2.3) % 12), z = rnd(b, -14, 14), r = .16 + (i % 4) * .16; b.add(ROCK_ ||= new THREE.IcosahedronGeometry(1, 0), [0x66666e, 0x80808a][i % 2], [x, lunar(x, z) + r * .3, z], [i, i * 2, 0], [r * 1.2, r * .8, r], { m: 'rock' }); }
        // the orchard: silver trees without a leaf, and moons in every size
        for (let i = 0; i < 2; i++) { const z = -8 + i * 15 + k * 5 - 3, x = s * (6.2 + (i % 2) * 5.6), y = lunar(x, z), tips = tree(b, G, x, z, 8.4 + (i % 2) * 2.4, { y, r: .26, c: 0xb4b8cc, twist: .7, arms: 6, reach: 3, crowns: false, bend: [-s * .6, 0] }); tips.forEach((p, j) => j && moon(b, [p[0], p[1] - 1.1 - (j % 2) * .4, p[2]], [.42, .8, .56, .34, .95, .5][(i + j + v) % 6], [0xf4dca0, 0xf0c878, 0xe4e0f0][j % 3])); b.lights.push([x, 5, z, 0xffe8b0, 6, b.r()]); }
        for (let i = 0; i < few(3, 5); i++) G.card('fir', [s * (4.8 + (i * 1.3) % 5), 2.6 + (i * 1.7) % 6, -13 + i * 26 / few(3, 5)], .6, [-.5, i, sin(i)], 0xe8ecff, 1.3);
      });
      if (v === 0) flutter(b, [5.8, 4.4, 2], -.4, 2.3, 0xc8c0e8, 0xf0e0c0, .5);
      else if (v === 1) { const x = -5.5, z = 3, y = .1, q = [x + .4, y, z + 1.5]; for (const e of SIDES) b.limb(PALE, [[x + e * .5, y - .1, z + .4], [x + e * .32, y + 3.9, z - .3]], [.06, .05], { n: 3, seg: 6, m: 'wood' }); for (let i = 1; i < 7; i++) b.cyl(PALE, [x, y + i * .55, z + .4 - i * .1], .035, .035, .98 - i * .05, [0, 0, P / 2], { seg: 6, m: 'wood' }); b.lathe(0xa87a5a, [[.001, 0], [.5, 0], [.68, .55], [.62, .55], [.46, .08], [.001, .06]], q, N, 1, { seg: 14, m: 'thatch' }); for (let i = 0; i < 5; i++) b.sph(0xf4dca0, [q[0] + cos(i * 1.4) * .3, q[1] + .52 + (i === 4 ? .22 : 0), q[2] + sin(i * 1.4) * .3], .26, N, { glow: 1, boost: .9, lo: 1 }); }
      else { moon(b, [7.6, 2.2, -2], 2.3); crater(b, 7.6, .1, -2, 2.6, 0x74747a); flutter(b, [-5.6, 3.6, -5], .6, 1.8, 0xd8e0c8, 0xb8c8e8, .8); }
    } },

  // a painting that isn't finished: paper, wet paint, trees with only their outlines
  { id: 'painted', name: 'Painted Bark', sub: 'Still wet. Don’t lean on anything.', tune: 'painted', snow: 0,
    sky: [0xa89a80, 0xb8aa90, 0xd4c6aa], disc: [0xe06a4a, [-.24, .2, -.95], .1], stars: 0, night: 0, aurora: 0, clouds: 0, fog: 0xb4a68c, near: 24, far: 100, sun: [0xfff0dc, 2, [-5, 13, 5]], hemi: [0xf4ecdc, 0x8a8070, 1.25], lamp: [0xffe8d0, .3], rim: [0xffffff, 1.2], amb: [0xf0a0c0, 1], flakes: .1, ground: 0x9a8e78, bed: [17, .3], wet: .5, spark: 0, vbed: [19, .12], vwet: 0, vspark: 0, land: waves,
    road: marbled(['#434f67', '#537781', '#8b6571', '#948965', '#636185', '#718b83']), verge: over(drift('#94876f', ['#a0927a', '#8a7e68'], 1.2), c => { c.strokeStyle = 'rgba(60,54,48,.34)'; c.lineWidth = 1.6; for (let i = 0; i < 130; i++) { const x = (i * 97) % 512, y = (i * 61) % 512; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 26, y - 15); c.stroke(); } }),
    build(b, G, v) {
      const INKY = 0x3a3634, PAPER = 0xb8ac94;
      both((s, k) => {
        // the finished ones, painted from top to bottom, with trunks like towers
        for (let i = 0; i < 2; i++) { const z = -8 + i * 15 + k * 6 - 3 + v, x = s * (6.8 + (i % 2) * 2.2), y = waves(x, z), r = 1.15 + (i % 2) * .3, d = -s * 1; b.limb(0xe8e4d8, [[x, y - .4, z], [x + d * .1, y + 4, z], [x + d * .5, y + 9, z], [x + d, y + 15, z]], [r * 1.45, r, r * .9, r * .75], { n: few(22, 36), seg: few(12, 18), m: 'glaze', paint: stripes(PAINT.slice((i + k) % 3), x, z) }); for (let j = 0; j < 5; j++) { const a = j * 1.3 + i, c = PAINT[(j * 2 + i + k) % 8]; b.limb(c, [[x + cos(a) * r * .8, y + 1.6, z + sin(a) * r * .8], [x + cos(a) * r * 1.6, y + .3, z + sin(a) * r * 1.6], [x + cos(a) * r * 2.4, y + .02, z + sin(a) * r * 2.4]], [.2, .24, .05], { n: 6, seg: 6, m: 'glaze' }); dot(b, c, [x + cos(a) * r * 2.4, waves(x + cos(a) * r * 2.4, z + sin(a) * r * 2.4) + .03, z + sin(a) * r * 2.4], [.7 + j * .08, .05, .55], [0, j, 0], { m: 'glaze' }); } }
        // the others are only drawn
        for (let i = 0; i < few(5, 9); i++) { const x = s * (12 + (i * 5.3) % 22), z = -14 + i * 28 / few(5, 9), y = waves(x, z), h = 6 + (i * 1.7) % 4; for (const e of SIDES) b.tube(INKY, [[x + e * .5, y - .2, z], [x + e * .22, y + h * .4, z], [x + e * .3, y + h * .62, z]], .055, { n: 5, seg: 4, m: 'felt' }); b.tor(INKY, [x, y + h * .95, z], h * .34, .06, [0, 0, 0], { seg: few(14, 24), m: 'felt' }); b.cyl(PAPER, [x, y + h * .95, z - .06], h * .34, h * .34, .05, [P / 2, 0, 0], { seg: few(14, 24), m: 'plaster' }); for (let j = 0; j < 4; j++) b.tube(INKY, [[x - h * .2 + j * h * .1, y + h * .8, z + .03], [x - h * .1 + j * h * .1, y + h * 1.02, z + .03]], .03, { n: 1, seg: 3, m: 'felt' }); }
      });
      // who has been at it: brushes as tall as trees, pots, and a frame somebody will need
      if (v === 0) { brush(b, [-5.2, 0, 5], 8.5, 0xd84a5a, -.08); brush(b, [5.4, 0, -9], 7, 0x3a7ab0, .08); }
      else if (v === 1) { const x = 5.3, z = 3; for (let i = 0; i < 4; i++) { const p = [x + (i % 2) * 1.5, 0, z + (i >> 1) * 1.6 - (i % 2) * .4], c = PAINT[i * 2 + 1]; b.cyl(0xa8a8a4, [p[0], p[1] + .6, p[2]], .65, .6, 1.2, N, { seg: few(10, 16), m: 'iron' }).cyl(c, [p[0], p[1] + 1.2, p[2]], .6, .6, .05, N, { seg: few(10, 16), m: 'glaze' }); for (let j = 0; j < 3; j++) dot(b, c, [p[0] - .62 + j * .14, p[1] + 1 - j * .14, p[2] + .3 + j * .1], [.08, .24 + j * .06, .08], N, { m: 'glaze' }); } brush(b, [-5.3, 0, 7], 7.4, 0xe0b03a, .05); }
      else { const F = 0xa07a48; for (const e of SIDES) b.box(F, [e * 5.1, 5.6, 0], [.6, 12.4, .5], N, { m: 'plank' }); b.box(F, [0, 12.1, 0], [10.8, .7, .5], N, { m: 'plank' }); brush(b, [5.6, 0, 9], 7, 0x6a5ab8, -.08); }
    } },
];
let ROCK_;
