// Four more islands where it is night: a bay that shouts at a dragon, a town of lighthouses, a reef that glows and somebody's supper. Each builds three stretches of road (v = 0, 1, 2), z from -15 to 15.
import { moonway, setts, polyps, plates, plain, waves } from './ground.js';
import { NIGHT } from './nights.js';
import { glide } from './isles.js';
import { O, P, SIDES, few, twice, spot, orb, ball, half, pole, cord, thrown, limb, along, beam, sheet, chain, word, bottle, crab, swag, TIDE, DEEP, TEAK, TAR, SAIL, ROPE, CORAL, BRINE, SHELL, BRASS, INK, PLUM, AMBER, KELP } from './kit.js';
const { sin, cos, abs } = Math;

// ---------- the bay of pots and pans ----------
const TIN = [0xb0b8c4, 0xc89058, 0x8a98a8, 0xd0a868];
/** A pan on a hook, or a pot with a spoon through its handle. */
const pan = (b, p, k, i) => { const c = TIN[i % 4]; if (i % 2) { b.cyl(c, [p[0], p[1] - .7 * k, p[2]], .42 * k, .4 * k, .12 * k, [P / 2, 0, 0], { seg: few(9, 14), m: 'steel' }); b.box(c, [p[0], p[1] - .14 * k, p[2]], [.09 * k, .5 * k, .05 * k], O, { m: 'steel' }); } else { b.cyl(c, [p[0], p[1] - .5 * k, p[2]], .36 * k, .32 * k, .5 * k, O, { seg: few(9, 14), m: 'steel' }); b.tor(TAR, [p[0], p[1] - .24 * k, p[2]], .3 * k, .035 * k, O, { seg: 10, arc: P, m: 'iron' }); } };
/** A house on legs, with every pan it owns on the wall that looks at the moon. */
function stilts(b, x, z, k, c, i) {
  const s = -Math.sign(x), F = 2.4 + i % 2 * .5; for (const u of [-1.5, 1.5]) for (const w of [-1.6, 0, 1.6]) pole(b, 0x4a3a40, [x + u * k, -1.6, z + w * k], [x + u * k, F, z + w * k], .13); b.box(0x5a4640, [x, F, z], [4.4 * k, .2, 4.8 * k], O, { m: 'wood' }); b.box(c, [x - s * .2, F + 1.3 * k, z], [2.9 * k, 2.5 * k, 3.7 * k], O, { m: 'wood' });
  for (const e of SIDES) { sheet(b, 0x8a7664, [[x - 2.3 * k, F + 2.4 * k, z + e * 2.5 * k], [x + 2.3 * k, F + 2.4 * k, z + e * 2.5 * k], [x + 1.5 * k, F + 4.4 * k, z], [x - 1.5 * k, F + 4.4 * k, z]], { m: 'thatch' }); b.box(0xffc870, [x + s * 1.28 * k, F + 1.4 * k, z + e * .9 * k], [.1, .9 * k, .7 * k], O, { glow: 1, boost: .7 }); pan(b, [x + s * 1.62 * k, F + 2.5 * k, z + e * 1.6 * k], .9 * k, i + (e > 0)); pan(b, [x + s * 1.62 * k, F + 2.5 * k, z + e * .3 * k], .8 * k, i + 2 + (e > 0)); } b.lights.push([x + s * 1.7 * k, F + 1.4 * k, z, 0xffc070, 4 * k, .2]);
}

// ---------- the lighthouses ----------
/** A lighthouse. Nobody can be seen from two of them, so each has a coat of its own. style: 0 rings, 1 one half and one half, 2 dots, 3 plain with a scarf */
function tower(b, x, y, z, h, c, style, i) {
  const r = h * .13, n = 6, seg = few(11, 17); for (let j = 0; j < n; j++) { const a = r * (1 - j * .075), q = r * (1 - (j + 1) * .075); b.cyl(style === 0 && j % 2 ? c : style === 3 ? c : style === 1 && j > 2 ? c : 0xc8c4c0, [x, y + h * (j + .5) / n, z], q, a, h / n * 1.01, O, { seg, m: 'stucco' }); } if (style === 2) for (let j = 0; j < 14; j++) { const a = j * 2.4, t = (j + .7) / 15; orb(b, c, [x + cos(a) * r * (1 - t * .45), y + h * t, z + sin(a) * r * (1 - t * .45)], r * .24, O, { m: 'paint' }); }
  const T = y + h, s = -Math.sign(x); b.cyl(TAR, [x, T + .06 * r, z], r * .86, r * .78, .2 * r, O, { seg, m: 'iron' }); b.cyl(0xffe6a8, [x, T + r * .55, z], r * .4, r * .4, r * .8, O, { seg: 10, glow: 1, boost: 1 }); for (let j = 0; j < 6; j++) { const a = j * P / 3; pole(b, TAR, [x + cos(a) * r * .5, T, z + sin(a) * r * .5], [x + cos(a) * r * .5, T + r, z + sin(a) * r * .5], .05 * r, { m: 'iron', seg: 4 }); } b.cone(style === 3 ? AMBER : c, [x, T + r * 1.32, z], r * .72, r * .74, O, { seg, m: 'glaze' }); orb(b, BRASS, [x, T + r * 1.74, z], r * .1, O, { m: 'brass' });
  b.lights.push([x + s * r, T + r * .55, z, 0xffe0a0, 3.4 * r + 2, i * .13]); b.box(0x5a4640, [x + s * r * .98, y + h * .08, z], [r * .2, h * .15, r * .5], O, { m: 'wood' }); for (const t of [.42, .68]) b.box(0xffd080, [x + s * r * (1.02 - t * .45), y + h * t, z], [r * .12, r * .36, r * .26], O, { glow: 1, boost: .7 }); if (style === 3) { b.tor(CORAL, [x, y + h * .86, z], r * .68, r * .15, [P / 2, 0, 0], { seg: few(14, 20), m: 'knit' }); limb(b, CORAL, [[x + s * r * .6, y + h * .86, z + r * .3], [x + s * r * .86, y + h * .7, z + r * .4]], [r * .14, r * .16], { n: 4, seg: 6, m: 'knit' }); }
}
const skerry = (b, x, z, r, h, i) => { for (let j = 0; j < 4; j++) { const a = j * 1.9 + i; orb(b, [0x4c5464, 0x586070, 0x424a5a][(i + j) % 3], [x + cos(a) * r * .5, h * .3 - j * .14, z + sin(a) * r * .5], [r * .72, h * .7, r * .66], [j * .3, a, 0], { m: 'rock' }); } };

// ---------- the reef ----------
const GLOW = [0x68e0c8, 0xe88ad0, 0x88b0ff, 0xf0c878, 0xb098f8];
/** A coral like a fan of lace. */
function lace(b, x, z, h, a, c, i) { const g = spot([x, -.2, z], a), go = (u, v, t, l, d) => { const p = g(u, v), U = u + sin(t) * l, V = v + cos(t) * l, q = g(U, V, sin(d * 2 + i) * .1); limb(b, d > 2 ? GLOW[c % 5] : [0x6a4a88, 0x4a5a90, 0x7a4a78][i % 3], [p, q], [.17 - d * .034, .14 - d * .034], { n: 2, seg: d > 1 ? 4 : 6, m: 'candy', ...(d > 2 ? { glow: 1, boost: .55 } : {}) }); if (d < 3) for (const e of d ? SIDES : [-1, 0, 1]) go(U, V, t + e * (d ? .36 : .6), l * .78, d + 1); }; go(0, 0, 0, h * .34, 0); }
/** Pipes that a sponge has built, with a light at the bottom of each. */
const spongepipes = (b, x, z, h, i) => { for (let j = 0; j < 5; j++) { const a = j * 1.257 + i, u = x + cos(a) * .66, w = z + sin(a) * .66, H = h * (.55 + (j * 3 + i) % 4 * .15), c = [0x5a5aa0, 0x7a4a8a, 0x3f7a88][(i + j) % 3]; thrown(b, c, [u, -.2, w], 1, [[.36, 0], [.42, H * .5], [.5, H], [.38, H + .04], [.3, H - .4]], { m: 'candy', seg: few(8, 12) }); b.cyl(GLOW[(i + j) % 5], [u, H - .4, w], .33, .33, .08, O, { seg: 9, glow: 1, boost: .9 }); } b.lights.push([x, h, z, GLOW[i % 5], 3.4, .3]); };
/** A coral as large as a cloud, that folds like a thought. */
const folds = (b, x, z, r, i) => { ball(b, [0x4a6a88, 0x6a5090, 0x3f7478][i % 3], [x, r * .2, z], [r, r * .86, r], O, { m: 'clay' }); for (let j = 0; j < few(5, 9); j++) { const t = (j + .5) / few(5, 9) * P, pts = Array.from({ length: 7 }, (_, k) => { const f = .3 + k / 6 * (P - .6), w = t + .22 * sin(k * 2.4 + j); return [x + r * 1.0 * cos(f), r * .2 + r * .87 * sin(f) * sin(w), z + r * 1.0 * sin(f) * cos(w)]; }); limb(b, GLOW[(i + (j % 2)) % 5], pts, [.05, .1, .05], { n: few(9, 16), seg: 5, m: 'candy' }); } };

// ---------- supper ----------
const WHITE = [0xa8b0bc, 0x9ca6b8, 0xb4b4bc], BLUE = 0x3f5a98;
const bowl = (b, x, y, z, r, i, a = 0) => { thrown(b, WHITE[i % 3], [x, y, z], r, [[.42, 0], [.44, .12], [.7, .26], [.94, .56], [1, .8], [.93, .8], [.86, .58], [0, .3]], { m: 'glaze', seg: few(14, 22), r: [a, 0, 0] }); b.tor(BLUE, [x, y + r * .72, z], r * .975, r * .035, [P / 2 + a, 0, 0], { seg: few(16, 24), m: 'glaze' }); for (let j = 0; j < 8; j++) { const t = j * P / 4 + i; orb(b, BLUE, [x + cos(t) * r * .86, y + r * .42, z + sin(t) * r * .86], [r * .09, r * .12, r * .09], O, { m: 'glaze' }); } };
/** A tower of the good bowls. Somebody lives in between them and has put the light on. */
const stackup = (b, x, z, r, n, i) => { for (let j = 0; j < n; j++) { const R = r * (1 - j * .07); bowl(b, x + sin(j * 2.3 + i) * .16 * r, j * r * .62, z + cos(j * 1.9) * .12 * r, R, i + j, sin(j * 3 + i) * .05); if (j) { const s = -Math.sign(x); b.box(0xffc060, [x + s * R * .56, j * r * .62 + .1 * r, z], [.3 * r, .2 * r, .5 * r], O, { glow: 1, boost: .8 }); } } b.lights.push([x - Math.sign(x) * r, r * .8, z, 0xffb850, 3 * r, .3]); };
/** A ladle that stands like a palm tree. */
const ladle = (b, x, z, h, s, c) => { limb(b, c, [[x, -.3, z], [x + s * .1, h * .5, z], [x - s * .1, h * .9, z], [x - s * .9, h * 1.02, z]], [.24, .18, .16, .16], { n: few(9, 14), seg: few(6, 9), m: 'brass' }); half(b, c, [x - s * 2.2, h * 1.02 + .1, z], [1.45, -1.25, 1.45], O, { m: 'brass' }); b.tor(c, [x - s * 2.2, h * 1.02 + .1, z], 1.42, .1, [P / 2, 0, 0], { seg: few(16, 24), m: 'brass' }); };

export const MORENIGHTS = {
  moon: { ...NIGHT, id: 'moon', name: 'Moonswallow Bay', sub: 'Bring a pan. Any pan. LOUD', tune: 'moon',
    sky: [0x0c1a34, 0x24405c, 0x5a7888], stars: 1, disc: [0xffffff, [0, -.6, -.8], .01], clouds: .2, fog: 0x34505f, near: 30, far: 116, sun: [0xd8e8ff, 2, [3, 13, -4]], hemi: [0x98b4d8, 0x2c3440, 1.5], lamp: [0xffc070, .5], rim: [0xd0e8ff, 1.5], amb: [0xdce8f8, 1], ground: 0x24404e, bed: [12, .3], vbed: [14, .12], vwet: .8, wet: .5, weave: .05,
    land: x => -.05 - 1.5 * glide(4.7, 7, abs(x)), road: moonway('#565c68', ['#4c525e', '#606672', '#505866'], '#d8e4ec'), verge: waves('#264858', ['#2e5464', '#1f3e4e', '#345c6a'], '#a8c8d4'),
    build(b, G, v) {
      twice((s, k) => { for (let i = 0; i < 3; i++) { const q = v * 3 + i + k * 2; stilts(b, s * (8.6 + q % 2 * 1.4), -10.6 + i * 9.6 + k * 2.4, 1 + q % 3 * .1, [0x9a7c74, 0x6a8a98, 0xa88860, 0x80709c][q % 4], q); } stilts(b, s * 15, [-6, 5, 0][v] * s, 1.3, 0x6a6a80, v + k); });
      for (const [z, h] of [[-7, 13.2], [6, 14]]) swag(b, ROPE, [-8, h, z], [8, h - .6, z + 2], 2.6, .05, few(7, 11), (p, i) => pan(b, p, 1.15, i + v));
      chain(b, 4.5, .02, .5);
      if (v === 0) { word(b, -5.8, -.4, 5, 'moon'); crab(b, [5.4, -.3, 6.8], -.8, 1.1, { cap: PLUM }); pan(b, [6.4, 2.2, 7.4], 1.3, 1); pole(b, TEAK, [5, .8, 7.4], [6.1, 1.6, 7.6], .06); }
      else if (v === 1) { for (let i = 0; i < 3; i++) { limb(b, [0x8a5c44, 0x4f7078, 0x7a5a6c][i], [[-7.4 - i * .2, -1, -4.8 + i * 3], [-6 - i * .2, -1.1, -4.8 + i * 3], [-4.9, -.6, -4.4 + i * 3]], [.2, .5, .14], { n: 7, seg: 8, m: 'wood' }); } bottle(b, [5.6, -.6, -2.4], 1.2, -.4); crab(b, [5.5, -.4, .6], -.8, 1, { job: 'lamp' }); }
      else { crab(b, [-5.5, -.4, 3.6], .8, 1.1, { job: 'flag', cap: AMBER }); crab(b, [5.5, -.4, -4], -.8, 1, { job: 'lamp', cap: CORAL }); }
    } },
  fog: { ...NIGHT, id: 'fog', name: 'Hundred Lamps', sub: 'You are here. You are here. You are here', tune: 'fog',
    sky: [0x242e44, 0x465468, 0x76828a], disc: [0xffffff, [0, -.6, -.8], .01], stars: 0, fog: 0x5a6874, near: 12, far: 78, sun: [0xe0e8f4, 1.6, [4, 12, 5]], hemi: [0xb0bccc, 0x3c4048, 1.5], lamp: [0xffd890, .9], rim: [0xfff0d0, 1.3], amb: [0xe8ecf4, 1], ground: 0x4c5868, bed: [20, .25], vbed: [20, .16], vwet: .3, wet: .5, weave: .08,
    land: x => { const a = abs(x); return -.05 - 1.4 * glide(5, 8, a) - 6 * glide(11, 20, a); }, road: setts(['#5e6470', '#68707c', '#565c68', '#6a6a72'], '#3a3e4a', '#d8c894'), verge: plain('#465060', ['#505c6a', '#3e4856', '#566270'], 40, .5),
    build(b, G, v) {
      const C = [0xb86850, 0x4a7a88, 0x8a6a98, 0xb89048, 0x5a8a68]; twice((s, k) => { [[7.6, -10, 8], [11.6, -4, 13], [7, 1.6, 5.4], [12.6, 7, 15], [7.8, 12, 7]].forEach(([x, z, h], i) => { const q = v * 3 + i + k * 2, Z = z + k * 1.6 - .8; skerry(b, s * x, Z, h * .27, 1.7, q); tower(b, s * x, .2, Z, h + q % 2, C[q % 5], q % 4, q); }); });
      for (let i = 0; i < 2; i++) { const z = -8 + i * 14; swag(b, TAR, [-9.6, 13.4, z], [9.4, 13, z + 3], 2, .05, few(5, 8), (p, j) => { b.cyl(TAR, [p[0], p[1] - .2, p[2]], .06, .3, .16, O, { seg: 7, m: 'iron' }); orb(b, [0xffd890, 0xa8e0e0][j % 2], [p[0], p[1] - .46, p[2]], .2, O, { glow: 1, boost: .8 }); b.lights.push([p[0], p[1] - .5, p[2], 0xffd890, 1.8, .1 * j]); }); }
      chain(b, -4.6, .02, .5); if (v === 0) { word(b, 6, -.2, 6.4, 'fog'); crab(b, [-5.6, -.1, -4.4], .8, 1, { job: 'lamp' }); }
      else if (v === 1) { // the smallest one is shy. Somebody holds its hand
        tower(b, -5.7, 0, 5.4, 2.7, 0xd8a0a8, 3, 5); crab(b, [-5.6, -.1, 7.6], .8, 1.05, { cap: AMBER }); crab(b, [5.6, -.1, -3], -.8, .95, { job: 'book' }); }
      else { bottle(b, [5.7, -.2, 5.4], 1.2, -.5); crab(b, [5.6, -.1, 2.6], -.8, 1, { job: 'lamp', cap: CORAL }); crab(b, [-5.6, -.1, -3], .8, .9, { job: 'mop' }); }
    } },
  reef: { ...NIGHT, id: 'reef', name: 'Lanternreef', sub: 'The fish left the lights on for you', tune: 'reef',
    sky: [0x0c1238, 0x1c2c64, 0x3a4a90], stars: .1, disc: [0xffffff, [0, -.6, -.8], .01], fog: 0x26346c, near: 22, far: 96, sun: [0xc0d0ff, 1.5, [3, 13, 5]], hemi: [0x90a8ec, 0x3c3058, 1.5], lamp: [0x90f0e0, .7], rim: [0xb0f0ff, 1.5], amb: [0xd8e0ff, 1], ground: 0x343c68, bed: [19, .3], vbed: [19, .25], vwet: .3, weave: .1, flakes: .3,
    land: (x, z) => { const a = abs(x); return -.05 + (.7 + .3 * sin(z / 15 * P)) * glide(5, 9, a) + 3.4 * glide(12, 20, a); }, road: polyps('#5c5a7c', ['#666488', '#525070', '#706890'], '#8a88b0', '#a8f0e0'), verge: polyps('#3c4070', ['#464a7c', '#343864', '#504a80'], '#5c60a0', '#3c4070'),
    build(b, G, v) {
      twice((s, k) => { const q = v * 3 + k * 2; lace(b, s * 6.9, -10.6 + k, 5.6, -s * .9, q, q); lace(b, s * 9.6, 3.4 - k, 7.4, -s * 1.1, q + 1, q + 1); spongepipes(b, s * 6.8, -3.6 + k * 2, 3.4, q); spongepipes(b, s * 8.4, 10.6, 4.6, q + 2); folds(b, s * (11.6 + k), -5.4, 3.2, q); folds(b, s * 7.4, 6.6 + k * .6, 1.5, q + 1); folds(b, s * 14, 9, 3.8, q + 2); for (let i = 0; i < few(5, 9); i++) { const x = s * (5.4 + i * 1.7 % 2), z = -14 + i * 28 / few(5, 9), h = .5 + i % 3 * .3; limb(b, 0x4a4a80, [[x, -.1, z], [x + .1, h, z]], [.07, .05], { n: 2, seg: 4 }); orb(b, GLOW[(i + q) % 5], [x + .1, h + .1, z], .13, O, { glow: 1, boost: .8 }); } });
      // table corals grow out over the road like umbrellas
      const s = v % 2 ? 1 : -1; [[s, -3, 9.6, 4.2], [-s, 8, 11.4, 3.6]].forEach(([e, z, y, r], i) => { limb(b, 0x4a4888, [[e * 8, -.4, z], [e * 7.2, y * .5, z], [e * 5, y - .4, z]], [.7, .42, .8], { n: few(8, 13), seg: few(7, 10), m: 'clay' }); thrown(b, 0x5c5498, [e * 4.2, y - .2, z], r, [[0, 0], [.6, .03], [1, .14], [1.02, .2], [.6, .16], [0, .14]], { m: 'clay', seg: few(16, 26) }); for (let j = 0; j < few(10, 16); j++) { const a = j / few(10, 16) * 2 * P; orb(b, GLOW[(i + v) % 5], [e * 4.2 + cos(a) * r * .98, y + r * .1, z + sin(a) * r * .98], .15, O, { glow: 1, boost: .8 }); } b.lights.push([e * 4, y - .4, z, GLOW[(i + v) % 5], 5, .3]); });
      for (let i = 0; i < few(6, 11); i++) { const x = -3.4 + i * .9 % 7, y = 9.4 + i * 1.3 % 3, z = -11 + i * 1.7; orb(b, GLOW[(i + v) % 2 * 3], [x, y, z], [.16, .2, .4], [0, .5, 0], { glow: 1, boost: .6 }); sheet(b, GLOW[(i + v) % 2 * 3], [[x - .16, y, z - .32], [x - .4, y + .22, z - .66], [x - .4, y - .22, z - .66]], { glow: 1, boost: .5 }); }
      chain(b, 4.65, .02, .5); if (v === 0) { word(b, -6, .1, 7.6, 'reef'); crab(b, [5.7, .1, 3.4], -.8, 1, { job: 'lamp' }); } else if (v === 1) { crab(b, [-5.7, .1, 5.6], .8, 1.05, { job: 'mop', cap: CORAL }); bottle(b, [5.8, .1, 4.4], 1.15, -.4); } else crab(b, [5.7, .1, 1.6], -.8, 1.05, { job: 'book', cap: PLUM });
    } },
  ladle: { ...NIGHT, id: 'ladle', name: 'Supper Bay', sub: 'Somebody very large is very polite about seconds', tune: 'ladle',
    sky: [0x2a1630, 0x5e3040, 0xb06a40], stars: .4, disc: [0xffffff, [0, -.6, -.8], .01], fog: 0x6a4040, near: 22, far: 96, sun: [0xffd0a0, 1.7, [5, 12, 5]], hemi: [0xd8a8a8, 0x4a3030, 1.5], lamp: [0xffb050, .9], rim: [0xffd0a0, 1.5], amb: [0xfce8dc, 1], ground: 0x5a3a3c, bed: [0, .2], vbed: [7, .2], vwet: .1, wet: .2, weave: .08, night: .7,
    land: x => { const a = abs(x); return -.05 + .3 * glide(4.6, 6, a) + 4 * glide(13, 24, a) ** 2; }, road: plates('#3e4468', ['#464c72', '#363c5e'], ['#8a90a0', '#828a9c', '#949498'], '#465c94'), verge: plain('#60423e', ['#6c4c44', '#543a38', '#745246'], 34, .5),
    build(b, G, v) {
      twice((s, k) => { const q = v * 3 + k * 2; stackup(b, s * 8, -9.6 + k, 1.9, 4 + q % 2, q); stackup(b, s * 11.6, .6, 2.8, 5, q + 1); stackup(b, s * 7.4, 8.4 + k, 1.5, 3 + q % 3, q + 2); ladle(b, s * 6.5, -2.6 + k * 2.4, 10.4 + q % 2, s, [0xc89050, 0xa8a8b0][q % 2]); ladle(b, s * 10, 12.4, 9.4, s, 0xb0803c); for (let i = 0; i < few(5, 8); i++) { const z = -14 + i * 28 / few(5, 8); orb(b, i % 2 ? 0x4a3436 : 0x5a3c38, [s * 5.5, .2, z], [.5, .36, .6], [0, i, 0], { m: 'rock' }); orb(b, 0xffa840, [s * 5.4, .12, z + 1.2], [.3, .2, .4], O, { glow: 1, boost: .6 }); } });
      // chopsticks, crossed over the way as a gate; and noodles hung up to dry
      const z = [2, -6, 5][v]; for (const e of SIDES) pole(b, [0x8a4a40, 0x9a5a48][(e + 1) / 2], [e * 6.2, -.3, z + e * .4], [-e * 3, 15.4, z + e * .4], .34, { end: .2, seg: few(7, 11), m: 'glaze' }); const y = 12.4; pole(b, TEAK, [-7, y, z - 7], [7, y + .4, z - 7], .2); for (let i = 0; i < few(11, 18); i++) { const x = -5 + i * 10 / few(11, 18), l = 1.8 + (i * 7 % 5) * .3; limb(b, 0xe0c088, [[x, y - l, z - 6.75], [x, y - .1, z - 6.75], [x + .05, y + .28, z - 7], [x, y - .1, z - 7.25], [x + .05, y - l * .8, z - 7.25]], [.09, .09], { n: few(9, 13), seg: 5, m: 'cookie' }); } twice(s => pole(b, TEAK, [s * 6.8, -.3, z - 7], [s * 6.8, y + .3, z - 7], .22));
      chain(b, -4.6, .02, .5); if (v === 0) { word(b, 6, .1, 5.4, 'ladle'); crab(b, [-5.9, .1, 4.6], .8, 1.05, { job: 'mop' }); } else if (v === 1) { crab(b, [5.9, .1, 4.4], -.8, 1.1, { job: 'book', cap: AMBER }); bottle(b, [-5.9, .1, 4.6], 1.15, .4); } else { bowl(b, -6, .1, -4.6, .8, 1); crab(b, [-6, .74, -4.6], .8, .75, { cap: 0xe8e0d0 }); crab(b, [5.8, .1, 1], -.8, 1, { job: 'lamp' }); }
    } },
};
