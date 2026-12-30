// Islands that are ships. Each builds three stretches of road (v = 0, 1, 2), z from -15 to 15.
import * as THREE from 'three';
import { deck, waves } from './ground.js';
import { O, P, SIDES, few, twice, spot, orb, ball, pole, cord, thrown, limb, along, beam, sheet, chain, word, bottle, crab, swag, TIDE, DEEP, TEAK, TAR, SAIL, ROPE, CORAL, BRASS, BRINE, INK, AMBER } from './kit.js';
const { sin, cos, abs, PI } = Math;
export const DAY = { snow: 0, stars: 0, night: 0, aurora: 0, spark: 0, vspark: 0, wet: 0, flakes: .1 };
/** A sail full of wind between four corners (upper left, upper right, lower right, lower left). belly: how far it swells. bars: bamboo across it. */
export function sail(b, c, q, belly, o = {}) {
  const n = few(5, 8), m = o.bars ? o.bars * 2 : few(4, 7), at = [], ix = []; for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) { const u = i / n, v = j / m, p = [0, 1, 2].map(k => (q[0][k] * (1 - u) + q[1][k] * u) * (1 - v) + (q[3][k] * (1 - u) + q[2][k] * u) * v), w = belly * sin(u * P) * (o.bars ? .55 + .45 * abs(sin(v * o.bars * P)) : sin((.12 + v * .8) * P)); at.push(p[0], p[1], p[2] + w); }
  const S = at.length / 3; at.push(...at); for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i, d = a + n + 1; ix.push(a, d, a + 1, d, d + 1, a + 1, S + a, S + a + 1, S + d, S + d, S + a + 1, S + d + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3)); g.setIndex(ix); g.computeVertexNormals(); b.add(g, c, O, O, 1, { m: 'cloth', jitter: 0 });
  if (o.bars) for (let j = 0; j <= o.bars; j++) { const v = j / o.bars, e = k => [0, 1, 2].map(i => q[k][i] * (1 - v) + q[3 - k][i] * v), l = e(0), r = e(1); b.limb(o.wood ?? 0xb89058, [l, l.map((x, i) => (x + r[i]) / 2 + (i === 2 ? belly * .55 : 0)), r], [.07, .08, .07], { n: 6, seg: 5, m: 'wood' }); }
}
/** Another ship of the fleet, beside the road. x, z: its middle. k: size. It points along the road. */
function ship(b, x, z, k, c, stripe, flag, bars) {
  const n = few(8, 12), ring = [[0, -1.6], [.7, -1.4], [1, -.3], [1.12, .9], [1.0, .95], [.9, .5]], at = [], ix = []; for (const s of SIDES) { const o = at.length / 3; for (let j = 0; j <= n; j++) { const t = j / n * 2 - 1, w = Math.sqrt(Math.max(0, 1 - Math.pow(abs(t), 2.6))) * 1.9 + .05, up = .9 * t * t + (t > .5 ? (t - .5) * 1.4 : 0); for (const [u, v] of ring) at.push(x + s * u * w * k, (v + up) * k, z + t * 6.2 * k); } for (let j = 0; j < n; j++) for (let i = 0; i < ring.length - 1; i++) { const a = o + j * ring.length + i, d = a + ring.length; s > 0 ? ix.push(a, d, a + 1, d, d + 1, a + 1) : ix.push(a, a + 1, d, d, a + 1, d + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3)); g.setIndex(ix); g.computeVertexNormals(); b.add(g, c, O, O, 1, { m: 'wood', paint: (X, Y) => Y > .1 * k && Y < .75 * k ? stripe : null }); b.box(TEAK, [x, .55 * k, z], [3.1 * k, .14 * k, 8.4 * k], O, { m: 'wood' }); b.box(c, [x, 1.5 * k, z + 4.6 * k], [2.4 * k, 1.8 * k, 2.2 * k], O, { m: 'wood' }); for (const e of SIDES) b.box(0xffd890, [x + e * .6 * k, 1.7 * k, z + 5.72 * k], [.5 * k, .5 * k, .06], O, { glow: 1, boost: .7 });
  for (const [d, h] of [[-2.6, 7.4], [1.4, 8.8]]) { pole(b, TAR, [x, .5 * k, z + d * k], [x, h * k, z + d * k], .17 * k, { end: .1 * k }); const W = 2.5 * k, T = (h - .7) * k; sail(b, flag, [[x - W * .8, T, z + d * k], [x + W, T + .5 * k, z + d * k], [x + W, 2.4 * k, z + d * k], [x - W, 2.2 * k, z + d * k]], -.9 * k, { bars }); sheet(b, stripe, [[x, h * k, z + d * k], [x + 1.5 * k, (h - .3) * k, z + d * k + .3], [x, (h - .7) * k, z + d * k]]); }
}
/** A net of ropes that goes up from the rail to a mast. */
function shroud(b, s, z, x0, x1, h) { const N = few(4, 6); for (let i = 0; i <= N; i++) pole(b, 0x6a5040, [s * x0, .9, z - 1.7 + i * 3.4 / N], [s * x1, h, z - .1 + i * .2 / N], .05, { m: 'cloth', seg: 4 }); for (let j = 1; j < few(6, 10); j++) { const t = j / few(6, 10), w = 1.7 * (1 - t) + .1 * t; pole(b, 0x6a5040, [s * (x0 + (x1 - x0) * t), .9 + (h - .9) * t, z - w], [s * (x0 + (x1 - x0) * t), .9 + (h - .9) * t, z + w], .04, { m: 'cloth', seg: 4 }); } }
/** A mast beside the road with a yard and a great sail that hangs over it. */
function mast(b, s, z, c, trim, low = 9.4) { const x = s * 6.1; pole(b, 0x6e4a36, [x, -2, z], [x, 21, z], .5, { end: .3, seg: few(9, 14) }); for (const y of [2.6, 5.4, 8.8, 14]) b.tor(TAR, [x, y, z], .47, .07, [P / 2, 0, 0], { seg: 14, m: 'iron' }); pole(b, 0x7a5540, [x + s * 3, 17.6, z], [x - s * 14.6, 19, z], .26, { end: .15 }); sail(b, c, [[-x - s * 1.4, 18.6, z], [x + s * 1.8, 17.4, z], [x + s * 1.2, low + .5, z], [-x - s * .6, low, z]].sort((a, q) => q[1] - a[1] || 0), -2.2, { bars: 4 }); shroud(b, s, z, 5.4, 6, 13); orb(b, trim, [x, 21.2, z], .5, O, { m: 'gold' }); }

export const SHIPS = {
  deck: { ...DAY, id: 'deck', name: 'Nine Ships Long', sub: 'Nine crews, one vote each, and no gaps to speak of', tune: 'deck',
    sky: [0x2a6a9a, 0x6aa8c0, 0xe8dcc0], disc: [0xfff2d0, [.36, .36, -.86], .055], clouds: .6, fog: 0xb8ccc8, near: 34, far: 130, sun: [0xfff0d4, 3, [6, 13, 6]], hemi: [0xd4e8f0, 0x7a6a58, 1.6], lamp: [0xffffff, 0], rim: [0xfff0d8, 1.1], amb: [0xf4f0e8, 1], ground: 0x3a7a8a, bed: [7, .3], vbed: [14, .1], vwet: .6, weave: .05,
    land: x => abs(x) < 5.4 ? -.05 : -2.3, road: deck(['#846a56', '#7c624e', '#8a705c', '#785e4a', '#806754'], '#3e2e2a', '#c0a67e'), verge: waves('#357686', ['#3f8494', '#2c6878', '#468e98'], '#a8d4d4'),
    build(b, G, v) {
      const S = [[0xc8604c, SAIL], [0xd8a850, TIDE], [0x4f8a80, CORAL]][v]; twice((s, k) => {
        // the side of the ship: a rail on turned posts, and the wall below it down to the water
        b.add(new THREE.BoxGeometry(.4, 2.6, 30, 1, 1, few(6, 9)), 0x74503c, [s * 5.3, -1.1, 0], O, 1, { m: 'wood' }); beam(b, 0xa07450, s * 5.25, 1.12, .34, .16, { m: 'wood' }); beam(b, S[0], s * 5.32, .2, .3, .22, { m: 'paint' }); const n = few(12, 22); for (let i = 0; i < n; i++) thrown(b, 0xb08860, [s * 5.25, .28, -14.4 + i * 28.8 / (n - 1)], 1, [[.1, 0], [.06, .14], [.12, .4], [.06, .68], [.1, .8]], { m: 'wood', seg: few(5, 8) });
      });
      chain(b, 4.65, 0, .5); const side = v % 2 ? 1 : -1;
      ship(b, -13.6 - v, [-3, 5, 0][v], 1.1, [0x8a4a3c, 0x54685c, 0x7a5a3c][v], [SAIL, 0xd8a050, 0xc8604c][v], [0xd8b070, 0xc05a4a, 0xe0d4b4][v], 5); ship(b, 14.4, [6, -4, 2][v], 1.0, [0x3f6474, 0x7a4438, 0x5a4a60][v], [0xe0b060, SAIL, BRINE][v], [0x5f9a90, 0xe4d8bc, 0xd8964c][v], 5);
      mast(b, side, [-5, 4, -3][v], S[0], BRASS); swag(b, 0x5a4438, [-6, 13.6, 10], [6, 14.4, 7], 2.4, .05, few(9, 13), (p, i) => sheet(b, [CORAL, SAIL, TIDE, AMBER][i % 4], [[p[0] - .42, p[1], p[2]], [p[0] + .42, p[1], p[2]], [p[0], p[1] - 1.05, p[2] + .1]]));
      if (v === 0) { word(b, 6.7, -.1, 8.6, 'deck'); b.box(TEAK, [6.9, -.2, 8.6], [3.4, .3, 2], O, { m: 'wood' }); crab(b, [-4.8, 1.2, 4], .7, .72, { job: 'flag', cap: CORAL }); }
      else if (v === 1) { // where two ships are tied together: a strip of brass, knots, and a gang that is glad to help
        for (const e of SIDES) { for (let i = 0; i < 4; i++) b.tor(ROPE, [e * 5.3, .3 + i * .24, -7], .34, .13, [P / 2, 0, 0], { seg: few(12, 18), m: 'knit' }); thrown(b, 0x5a3e34, [e * 5.3, 0, -7], 1, [[.3, 0], [.24, 1.3], [.42, 1.5], [.36, 1.72], [0, 1.8]], { m: 'wood', seg: 10 }); cord(b, ROPE, [[e * 5.4, .8, -7], [e * 8.4, -.4, -6], [e * 11.4, .8, -4]], .11); } bottle(b, [-6.8, -1.2, 3.4], 1.35, .3); crab(b, [4.9, 1.2, -1], -.7, .72, { job: 'mop' }); }
      else { // the high end of the last ship, with its lanterns
        for (const e of SIDES) { limb(b, BRASS, [[e * 5.4, 1, 6], [e * 5.8, 2.7, 6], [e * 5.3, 3.4, 6]], [.09, .08, .06], { n: 7, seg: 6, m: 'brass' }); b.cyl(0xffdf9a, [e * 5.2, 2.76, 6], .3, .24, .62, O, { seg: 6, glow: 1, boost: .7 }); b.cone(BRASS, [e * 5.2, 3.24, 6], .42, .36, O, { seg: 6, m: 'brass' }); b.cyl(BRASS, [e * 5.2, 2.42, 6], .28, .2, .1, O, { seg: 6, m: 'brass' }); } crab(b, [-4.85, 1.2, 0], .7, .72, { job: 'lamp', cap: AMBER }); crab(b, [4.85, 1.2, -5], -.8, .66, { job: 'flag' }); bottle(b, [6.9, -1.2, -.6], 1.3, -.3); }
    } },
};
