// The last three islands of the night: above the clouds, in the ice, and the place where the sea began. Each builds three stretches of road (v = 0, 1, 2), z from -15 to 15.
import * as THREE from 'three';
import { canvas, floe, pearl, plain, waves } from './ground.js';
import { NIGHT } from './nights.js';
import { glide } from './isles.js';
import { O, P, SIDES, few, twice, spot, orb, ball, half, pole, cord, thrown, limb, along, sheet, chain, word, bottle, crab, swag, TIDE, DEEP, TEAK, TAR, SAIL, ROPE, CORAL, BRINE, SHELL, BRASS, INK, PLUM, AMBER } from './kit.js';
const { sin, cos, abs, sqrt } = Math;

// ---------- up among the masts ----------
const FIRE = [0x90a8ff, 0xb898ff, 0x80d8ff];
/** The cold blue fire that sits on masts before a storm. It burns nothing, and sailors were always glad to see it. */
const elm = (b, p, k, i) => { const c = FIRE[i % 3]; for (let j = 0; j < 5; j++) { const a = j * 1.257 + i, l = (j ? 1.1 : 1.7) * k; limb(b, j ? c : 0xe0e8ff, [p, [p[0] + cos(a) * (j ? .3 : 0) * k, p[1] + l * .5, p[2] + sin(a) * .3 * k], [p[0] + cos(a + .5) * (j ? .44 : 0) * k, p[1] + l, p[2] + sin(a + .5) * .44 * k]], [.16 * k, .14 * k, .02 * k], { n: 4, seg: 5, glow: 1, boost: .8 }); } b.lights.push([p[0], p[1] + .6 * k, p[2], c, 4.6 * k, i * .17]); };
/** The top of a mast that has come up through the clouds. */
function topmast(b, x, z, h, i, sails) { pole(b, 0x5a4648, [x, -11, z], [x, h, z], .42, { end: .2, seg: few(8, 12) }); elm(b, [x, h, z], 1.1, i); for (const [y, w] of [[h * .42, 4], [h * .76, 2.8]]) { pole(b, 0x6a5450, [x - w, y, z], [x + w, y, z], .17, { end: .12 }); for (const e of SIDES) elm(b, [x + e * w, y + .1, z], .6, i + 1 + (e > 0)); if (sails) for (let j = 0; j < few(4, 7); j++) { const u = x - w * .86 + j * w * 1.72 / few(4, 7), l = w * 1.72 / few(4, 7); limb(b, [0x8a86a0, 0x7c7a98][j % 2], [[u, y - .26, z + .1], [u + l, y - .26, z + .1]], [.26, .3, .26], { n: 4, seg: 7, m: 'cloth' }); } } b.cyl(0x6a5048, [x, h * .56, z], .95, .7, .9, O, { seg: few(9, 14), m: 'wood' }); b.tor(TAR, [x, h * .56 + .4, z], .95, .07, [P / 2, 0, 0], { seg: 14, m: 'iron' }); }
const bank = (b, x, y, z, k, i) => { for (let j = 0; j < 4; j++) { const a = j * 1.7 + i; orb(b, [0x5c645e, 0x6c7268, 0x4c5456][(i + j) % 3], [x + cos(a) * 2.2 * k, y + (j % 2) * .7 * k, z + sin(a) * 1.8 * k], [2.4 * k, 1.35 * k, 2.1 * k], O, { m: 'cloud' }); } };

// ---------- the fleet in the ice ----------
/** A ship that the ice has lifted and laid on its side. There is still light in it, and by the look of it somebody is playing cards. */
function held(b, x, z, k, tilt, c, i) {
  const g0 = spot([x, 0, z], .16 * (i % 3 - 1)), g = (u, v, w = 0) => g0((u * cos(tilt) - v * sin(tilt)) * k, (u * sin(tilt) + v * cos(tilt)) * k + .5, w * k), H = { n: few(9, 14), seg: few(9, 13), m: 'wood' }; limb(b, c, [g(0, 1.6, -7), g(0, .7, -4), g(0, .5, 0), g(0, .8, 4), g(0, 2.4, 7.4)], [.7, 1.7, 1.9, 1.6, .2], H); for (const e of SIDES) limb(b, 0x8a7a70, [g(e * .7, 2.5, -7), g(e * 1.8, 2.1, -3), g(e * 1.8, 2.1, 2), g(e * .3, 3, 7)], [.12, .14, .14, .1], { ...H, seg: 5 }); b.box(c, g(0, 2.9, -5), [2.6 * k, 2.2 * k, 3 * k], [0, .16 * (i % 3 - 1), tilt], { m: 'wood' }); for (const e of SIDES) for (const w of [-5.8, -4.3]) b.box(0xffc870, g(e * 1.33, 3.1, w), [.1 * k, .7 * k, .7 * k], [0, .16 * (i % 3 - 1), tilt], { glow: 1, boost: .8 }); b.lights.push([...g(-Math.sign(x) * 1.6, 3.1, -5), 0xffc070, 4 * k, .3]);
  for (const [w, h] of [[-1.6, 9], [2.8, 7.6]]) { pole(b, 0x5a4c50, g(0, 1, w), g(0, h, w), .16 * k, { end: .08 * k }); for (const y of [h * .5, h * .78]) { pole(b, 0x5a4c50, g(-2.1, y, w), g(2.1, y, w), .08 * k); for (let j = 0; j < few(4, 7); j++) { const q = g(-1.9 + j * 3.8 / (few(4, 7) - 1), y, w), l = (.6 + (j * 5 + i) % 4 * .25) * k; b.cone(0xa8c8d8, [q[0], q[1] - l / 2, q[2]], .11 * k, l, [P, 0, 0], { seg: 5, m: 'ice' }); } } }
}
const shard = (b, x, z, h, i) => { for (let j = 0; j < 4; j++) { const a = j * 1.8 + i, l = h * (1 - j * .2), t = .18 + j * .1; b.cone([0x88b0c8, 0x7aa0c0, 0x9cc0cc][(i + j) % 3], [x + cos(a) * .7, l * .42 - .4, z + sin(a) * .7], l * .2, l, [sin(a) * t, a, -cos(a) * t], { seg: 5, m: 'ice' }); } };

// ---------- where it began ----------
const SEAS = [0x58c8c0, 0x7090f0, 0xe0a8d8, 0xf0c878, 0x80d090, 0xa090f0];
/** Somebody's own little sea, from the time when everybody had one. */
const keepsake = (b, p, k, i) => { const c = SEAS[i % 6]; b.cyl(c, [p[0], p[1] + .42 * k, p[2]], .33 * k, .33 * k, .5 * k, O, { seg: few(7, 11), glow: 1, boost: .5 }); thrown(b, 0x8098b0, p, k, [[.38, 0], [.4, .1], [.4, .16]], { m: 'ice', seg: few(7, 11) }); thrown(b, 0x8098b0, [p[0], p[1] + .68 * k, p[2]], k, [[.38, 0], [.3, .24], [.14, .4], [.13, .66], [.18, .7]], { m: 'ice', seg: few(7, 11) }); b.cyl(0xb88a58, [p[0], p[1] + 1.42 * k, p[2]], .13 * k, .11 * k, .2 * k, O, { seg: 7, m: 'bark' }); };
/** A pillar of rings with a bottle on each. */
const shelf = (b, x, z, n, i) => { pole(b, 0x4a4a70, [x, -.2, z], [x, n * 2.1 + 1, z], .3, { end: .2, m: 'glaze' }); for (let j = 0; j < n; j++) { const r = 1.5 - j * .12, y = .3 + j * 2.1; b.cyl(0x5c5c88, [x, y, z], r, r * .9, .16, O, { seg: few(12, 18), m: 'glaze' }); const m = 5 - (j > 2); for (let q = 0; q < m; q++) { const a = q / m * 2 * P + j + i; keepsake(b, [x + cos(a) * r * .72, y + .08, z + sin(a) * r * .72], .8 + (q * 3 + j) % 3 * .12, q + j + i); } } b.lights.push([x - Math.sign(x) * 1.4, 2.6, z, SEAS[i % 6], 4.4, .2]); };
const tear = (b, p, k, c) => { thrown(b, c, p, k, [[0, -1], [.5, -.86], [.8, -.4], [.78, 0], [.5, .6], [.18, 1.3], [0, 1.8]], { m: 'candy', seg: few(8, 13) }); orb(b, 0xffffff, [p[0] - .3 * k, p[1] - .1 * k, p[2] + .66 * k], [.12 * k, .2 * k, .06 * k], O, { glow: 1, boost: .8 }); };

export const FARNIGHTS = {
  elmo: { ...NIGHT, id: 'elmo', name: 'Topmast Road', sub: 'A road of sails, sewn by people who missed each other', tune: 'elmo',
    sky: [0x141c20, 0x34483c, 0x8a9058], stars: .5, disc: [0xffffff, [0, -.6, -.8], .01], clouds: .8, fog: 0x4c5a48, near: 24, far: 104, sun: [0xf0f0c8, 1.7, [5, 13, 4]], hemi: [0xb4c4a8, 0x3c3c50, 1.5], lamp: [0xb0a8ff, .7], rim: [0xd0d8c0, 1.5], amb: [0xeef4e4, 1], ground: 0x4c5250, bed: [8, .4], vbed: [19, .1], vwet: 0, weave: .06,
    land: (x, z) => -.05 - (8 + .8 * sin(z / 15 * P)) * glide(4.3, 7, abs(x)), road: canvas(['#807868', '#88806e', '#767060', '#847a68'], '#c0b8a8', ['#5c6a84', '#845e5e', '#6a7a68']), verge: plain('#545a5a', ['#646a64', '#464c50', '#707464'], 40, .6),
    build(b, G, v) {
      twice((s, k) => { const q = v * 3 + k * 2; topmast(b, s * 7.6, -9 + k * 5, 9.5 + q % 3, q, 1); topmast(b, s * 9.6, 5 + k * 5, 12, q + 1, q % 2); topmast(b, s * 16, -3 + q % 3 * 4, 8, q + 2, 1); for (let i = 0; i < 4; i++) bank(b, s * (9 + i % 2 * 6), -6.4 - i % 2, -12 + i * 8, 1.1 + i % 2 * .5, q + i);
        for (let i = 0; i < few(6, 9); i++) { const z = -15 + (i + .5) * 30 / few(6, 9); limb(b, ROPE, [[s * 4.5, -.2, z], [s * 4.7, .7, z], [s * 4.6, 1.3, z]], [.06, .06], { n: 4, seg: 4, m: 'knit' }); } for (const y of [.65, 1.25]) along(b, 0xa89070, [[s * 4.62, y + .07], [s * 4.7, y], [s * 4.62, y - .07], [s * 4.55, y], [s * 4.62, y + .07]].slice(0, 5), { m: 'knit', n: few(5, 8) }); });
      for (const [p, q] of [[[-7.6, 9.6, -9], [7.6, 11, -4]], [[7.6, 9.8, -4], [-9.6, 12, 5]], [[-9.6, 11.4, 5], [9.6, 12, 10]]]) { cord(b, 0x8a7a6c, [p, p.map((x, i) => (x + q[i]) / 2 - (i === 1 ? .9 : 0)), q], .07); const m = p.map((x, i) => (x + q[i]) / 2 - (i === 1 ? .9 : 0)); b.box(0x7a5a48, [m[0], m[1] - .4, m[2]], [.3, .6, .4], O, { m: 'wood' }); elm(b, [m[0], m[1] + .05, m[2]], .5, v); }
      chain(b, 4.2, .03, .45); const plat = (x, z) => { b.box(0x6a5048, [x, -.25, z], [2.4, .24, 2.4], O, { m: 'wood' }); pole(b, 0x5a4648, [x, -10, z], [x, -.3, z], .3); };
      if (v === 0) { plat(-6, 6); word(b, -6, -.1, 6, 'elmo'); plat(6, 6); crab(b, [6, -.1, 6], -.8, 1, { job: 'lamp' }); } else if (v === 1) { plat(6, -5); crab(b, [6, -.1, -5], -.8, 1.05, { job: 'mop', cap: CORAL }); plat(-6, 0); bottle(b, [-6, -.1, 0], 1.15, .4); } else { plat(-6, -3); crab(b, [-6.2, -.1, -3.4], .8, 1, { job: 'flag', cap: AMBER }); crab(b, [-5.5, -.1, -2.3], 1, .7, { job: 'book' }); }
    } },
  wreck: { ...NIGHT, id: 'wreck', name: 'The Fleet That Waited', sub: 'Stuck since the winter before last winter. Nobody’s bored', tune: 'wreck',
    sky: [0x081628, 0x16364a, 0x44747c], stars: .9, aurora: .45, disc: [0xffffff, [0, -.6, -.8], .01], fog: 0x3c6470, near: 28, far: 112, sun: [0xd0f0ff, 1.8, [4, 13, 4]], hemi: [0xa0d0dc, 0x34485c, 1.5], lamp: [0xffc880, .6], rim: [0xc8fff0, 1.5], amb: [0xe0f4f8, 1], ground: 0x54788a, bed: [10, .13], vbed: [19, .2], vwet: .2, wet: .5, weave: .06, flakes: .5,
    land: (x, z) => { const a = abs(x); return -.05 + .5 * glide(4.6, 7, a) + (.5 + .4 * sin(z / 15 * P * 2)) * glide(8, 12, a); }, road: floe('#506e7e', ['#587888', '#486474', '#5e8090'], '#2f4c60', '#c4dce4'), verge: plain('#54788a', ['#608698', '#4a6c7e', '#6a90a0'], 40, .5),
    build(b, G, v) {
      held(b, -11, [-4, 6, -8][v], 1.25, .34, [0x6a4a48, 0x4a5a70, 0x70584a][v], v); held(b, 12, [7, -6, 3][v], 1.35, -.4, [0x4c6068, 0x6c5058, 0x505a70][v], v + 1); twice((s, k) => { for (let i = 0; i < 4; i++) shard(b, s * (6.6 + (i + v) % 3 * .9), -13 + i * 8.2 + k * 3, 2 + (i * 3 + v + k) % 4 * .8, i + v * 2); shard(b, s * 15.4, -12 + v * 8, 8, v + k); shard(b, s * 9.4, [12, 11, -13][v], 5.6, v + k + 3); });
      // a wave that was just going to break when the cold came
      const s = v % 2 ? 1 : -1, z = [9, 0, -4][v]; for (let i = 0; i < few(6, 10); i++) { const q = z - 4 + i * 8 / few(6, 10), l = 1 + .1 * sin(i * 2.2); limb(b, [0x6a9cb8, 0x7cacc0, 0x5c90b0][i % 3], [[s * 9.4, -.6, q], [s * 9, 5, q], [s * 7.4, 9.8 * l, q], [s * 3.4, 12.4 * l, q], [-s * .4, 11.8 * l, q + .2], [-s * 1.6, 10.2 * l, q + .3]], [1.3, .9, .72, .6, .44, .1], { n: few(12, 18), seg: few(6, 9), m: 'ice' }); }
      swag(b, 0x4a4048, [-6, 11.6, z > 0 ? -9 : 11], [6, 12, z > 0 ? -7 : 9], 1.6, .05, few(6, 9), (p, i) => { orb(b, [0xffd080, 0xa8f0d8, 0xf0b0d0][i % 3], [p[0], p[1] - .24, p[2]], .2, O, { glow: 1, boost: .8 }); b.lights.push([p[0], p[1] - .24, p[2], 0xffd890, 1.6, i * .1]); }); twice(e => pole(b, 0x5a4c50, [e * 6.1, -.2, z > 0 ? -8 + e : 10 - e], [e * 6.1, 12, z > 0 ? -8 + e : 10 - e], .16));
      chain(b, -4.6, .03, .5); if (v === 0) { word(b, 6, .2, 3.4, 'wreck'); crab(b, [5.8, .2, -4], -.8, 1.05, { job: 'lamp', cap: CORAL }); }
      else if (v === 1) { // they play cards on a barrel. It is the longest game there has ever been
        b.cyl(0x8a6048, [-6.4, .8, -3], .6, .54, 1.2, O, { seg: 12, m: 'wood' }); for (let i = 0; i < 5; i++) b.box(SAIL, [-6.4 + cos(i * 1.26) * .32, 1.43, -3 + sin(i * 1.26) * .32], [.2, .03, .3], [0, i * 1.3, 0], { m: 'paint' }); crab(b, [-6.2, .2, -1.4], 2.6, .95, { cap: AMBER }); crab(b, [-6.4, .2, -4.8], .3, .95, { cap: PLUM }); bottle(b, [5.8, .2, 6.6], 1.1, -.4); }
      else { crab(b, [5.8, .2, -1.6], -.8, 1.05, { job: 'mop' }); for (const [y, r] of [[.6, .8], [1.8, .56], [2.6, .36]]) orb(b, 0xb0c8d4, [-6.3, y, 5], r, O, { m: 'snow' }); half(b, TIDE, [-6.3, 2.84, 5], [.32, .24, .32], O, { m: 'cloth' }); for (const e of SIDES) { orb(b, 0xb0c8d4, [-6.3 + e * .95, 1.9, 5.2], [.24, .3, .16], O, { m: 'snow' }); orb(b, INK, [-6.1 + e * .12, 2.7, 5.33], .05, O, { m: 'glaze' }); } }
    } },
  drop: { ...NIGHT, id: 'drop', name: 'The First Drop', sub: 'Everybody brought theirs. This one was yours', tune: 'drop',
    sky: [0x100e30, 0x32285c, 0x8a6a80], stars: 1, disc: [0xffffff, [0, -.6, -.8], .01], fog: 0x4a3c68, near: 30, far: 120, sun: [0xffe8c8, 1.8, [0, 13, -5]], hemi: [0xb8a8e8, 0x4a3c50, 1.5], lamp: [0xffd8a0, .8], rim: [0xffe8c0, 1.6], amb: [0xf4e8f8, 1], ground: 0x2c2c58, bed: [14, .2], vbed: [14, .1], vwet: .9, wet: .3, weave: .05, night: .9, flakes: .3,
    land: () => -.05, road: pearl(['#6c6480', '#767090', '#706878', '#7c7088', '#646c88'], '#a89cb8', '#f0dcb0'), verge: waves('#2a2c58', ['#32346a', '#24264c', '#3a3870'], '#9088c8'),
    build(b, G, v) {
      twice((s, k) => { const q = v * 3 + k * 2; shelf(b, s * 6.9, -9.4 + k * 2, 3 + q % 2, q); shelf(b, s * 8.6, .6 - k, 4, q + 1); shelf(b, s * 6.9, 9.6 - k, 3, q + 2); shelf(b, s * 13.5, -4.6 + q % 3 * 4, 5, q + 3); });
      // drops that fall upwards, home into the light
      const n = few(13, 22), z = [-6, 6, 0][v]; for (let i = 0; i <= n; i++) { const a = i / n * P, x = cos(a) * 6.2, y = sin(a) * 12 + .4; tear(b, [x, y, z], .24 + .26 * sin(a), SEAS[(i + v) % 6]); } for (let i = 0; i < 5; i++) tear(b, [[-3.4, 2.6, -1, 4, .6][i], 9.8 + i * 1.3 % 4, z + 4 + i * 2.6], .4 + i % 2 * .2, [0xf0d8a0, 0xa8c8f0][i % 2]); b.lights.push([0, 12.4, z, 0xffe0b0, 6, .3]);
      chain(b, 4.6, .02, .5); if (v === 0) { word(b, -5.9, 0, 4.8, 'drop'); crab(b, [5.6, 0, 4.6], -.8, 1.05, { job: 'lamp' }); } else if (v === 1) { crab(b, [-5.7, 0, 4], .8, 1.1, { cap: AMBER }); keepsake(b, [-5.1, .1, 4.9], 1, 0); crab(b, [5.7, 0, -4], -.8, .8, { cap: CORAL }); keepsake(b, [5.1, .1, -3.2], .7, 2); }
      else { // the last bottle has no price on it any more
        thrown(b, 0x5fa8a8, [5.8, 0, 4.4], 1.2, [[.5, 0], [.56, .1], [.56, 1.0], [.4, 1.3], [.19, 1.5], [.18, 1.86], [.24, 1.9]], { m: 'ice', seg: 12 }); b.box(SAIL, [5.5, .74, 5.02], [.86, .6, .07], [0, -.4, 0], { m: 'paint' }); limb(b, CORAL, [[5.3, .8, 5.06], [5.46, .62, 5.12], [5.66, .92, 5.1]], [.04, .04, .04], { n: 4, seg: 4, m: 'paint' }); crab(b, [-5.7, 0, -2], .8, 1.05, { job: 'flag' }); }
    } },
};
