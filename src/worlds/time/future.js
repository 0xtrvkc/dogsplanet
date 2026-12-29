// The places of Time Travel that lie far ahead. Each builds three stretches of road (v = 0, 1, 2), z from -15 to 15. The table with what makes each of them different is in docs/worlds.md.
import * as THREE from 'three';
import { lit, earth } from './ground.js';
import { O, P, SIDES, HANG, few, twice, spot, aim, orb, ball, half, pole, cord, thrown, flesh, along, beam, plate, sheet, write, ring, year, litter, cog, panel, glee, tubelight, block, rock, eye, rnd, BRASS, CHALK, SOOT, HULL, PLATE, CYAN, ROSE, LIME, AMBER, VIOLET, TURQ, SLATEY } from './kit.js';
const { sin, cos, abs, max, min, PI } = Math;
const NIGHT = { snow: 0, stars: 0, night: .8, aurora: 0, spark: 0, vspark: 0, clouds: 0 };

// ---------- the city that never sleeps ----------
const GLOW = { glow: 1, boost: .95 };
/** A tower with rows of lit windows. face: how far its front is from the middle of the road. */
function tower(b, s, face, z, w, h, d, c, l, i) {
  const x = s * (face + d / 2); b.box(c, [x, h / 2 - .3, z], [d, h, w], O, { m: 'foil', jitter: .02 }); const n = Math.floor(h / 3.4), f = s * (face - .03);
  for (let k = 1; k < n; k++) { const y = k * 3.4, len = w * (.3 + ((k * 7 + i * 3) % 5) * .12), off = (((k * 5 + i) % 5) / 4 - .5) * (w - len) * .8; if ((k + i) % 4) b.box((k * 3 + i) % 5 ? l : 0xffdf9a, [f, y, z + off], [.08, .75, len], O, { ...GLOW, boost: (k * 3 + i) % 5 ? .55 : .7 }); } for (const e of SIDES) tubelight(b, l, [f, 1.6, z + e * w * .5], [f, h - .6, z + e * w * .5], .07, .9); b.box(0x20223a, [x, h, z], [d * .7, 1.4, w * .7], O, { m: 'foil' });
}
/** A flying car. */
export function flyer(b, x, y, z, a, k, c, l = CYAN) { const g0 = spot([x, y, z], a), g = (u, v, w) => g0(u * k, v * k, w * k); flesh(b, c, [g(0, .1, -1.6), g(0, .3, -.6), g(0, .3, .5), g(0, .05, 1.6)], [.35, .72, .7, .2].map(v => v * k), { n: 7, seg: few(7, 11), m: 'foil' }); half(b, 0xa8e6f0, g(0, .72, .1), [.48 * k, .5 * k, .85 * k], [0, a, 0], { m: 'glaze' }); for (const e of SIDES) { b.box(c, g(e * .85, .1, -.7), [.7 * k, .1 * k, .9 * k], [0, a, e * .2], { m: 'foil' }); orb(b, l, g(e * .7, -.1, -1.2), [.2 * k, .12 * k, .3 * k], [0, a, 0], GLOW); orb(b, 0xfff0c0, g(e * .28, .12, 1.5), .11 * k, O, GLOW); } b.lights.push([...g(0, -.3, -1), l, 2.2 * k, .5]); }
/** A dog made of light, as tall as a house: it advertises nothing, it only says hello. */
function bigghost(b, x, y, z, a, k, c = ROSE) { const g0 = spot([x, y, z], a), g = (u, v, w = 0) => g0(u * k, v * k, w * k), L = (r, ...p) => b.tube(c, p.map(q => g(...q)), r * k, { n: few(14, 26), seg: 4, glow: 1, boost: 1.05 }); L(.07, [-1.2, 1.6], [-1.5, .4], [-.9, -.9], [0, -1.3], [.9, -.9], [1.5, .4], [1.2, 1.6]); for (const e of SIDES) { L(.07, [e * 1.2, 1.6], [e * 1.5, 3.1], [e * .75, 2.2], [0, 1.95]); L(.1, [e * .75, .75], [e * .58, 1.0], [e * .4, .75]); L(.06, [0, -.25], [e * .3, -.55], [e * .62, -.3]); } orb(b, c, g(0, -.02, .05), [.24 * k, .17 * k, .08 * k], [0, a, 0], GLOW); b.lights.push([...g(0, 0, .5), c, 5 * k, .3]); }

export const FUTURE = {
  // a canyon of towers with the traffic overhead
  neon: { ...NIGHT, id: 'neon', name: 'Neon Avenue', sub: 'Everything flies here, except the dog', tune: 'neon',
    sky: [0x0d0d2a, 0x231a4e, 0x6a3a86], disc: [0xffb0e0, [.3, .3, -.9], .03], fog: 0x2e2358, near: 24, far: 112, sun: [0xd8d0ff, 1.7, [5, 13, 4]], hemi: [0x9a94e4, 0x4a3a66, 1.5], lamp: [0x8ad8ff, .7], rim: [0xb0e8ff, 1.6], amb: [0xd0c8ff, 1], flakes: .1, ground: 0x24223e, bed: [0, .3], wet: .5, vbed: [0, .3], vwet: .6, weave: .1, land: x => abs(x) < 3.9 ? -.05 : -.02, road: lit('#72758c', ['#7b7d94', '#696c84', '#777089'], '#4e5068', '#7fb0c0'), verge: earth('#2c2a48', ['#34325a', '#26243e']),
    build(b, G, v) {
      const T = [0x4a5080, 0x5a4880, 0x3e5c7c, 0x544672], L = [CYAN, ROSE, 0x7a8cff, 0x58f0c0]; twice((s, k) => { beam(b, 0x3c3e62, s * 4.5, .08, .9, .3, { m: 'foil' }); beam(b, s > 0 ? ROSE : CYAN, s * 4.08, .2, .06, .1, { glow: 1, boost: .8 }); for (let i = 0; i < 3; i++) { const q = (i * 2 + v * 3 + k * 5) % 7; if (v === 1 && s < 0 && i === 1) continue; tower(b, s, 10 + (q % 3) * 1.6, -10 + i * 10, 8.4, 24 + q * 4.2, 7, T[(q + i) % 4], L[(q + k) % 4], q + i); } });
      // a glass bridge from house to house, and the cars above it
      const y = [16.5, 19, 15][v], z = [3, -9, 9][v]; b.cyl(0x4a5a8a, [0, y, z], 1.7, 1.7, 24, [0, 0, P / 2], { seg: few(10, 16), m: 'glaze' }); for (const q of [-.7, .7]) tubelight(b, 0xffe0a0, [-11, y + q * .3, z + 1.72], [11, y + q * .3, z + 1.72], .09, .9); for (let i = -2; i < 3; i++) b.tor(PLATE, [i * 4.2, y, z], 1.74, .16, [0, P / 2, 0], { seg: few(12, 20), m: 'steel' });
      for (let i = 0; i < few(4, 6); i++) flyer(b, [-4.6, 4.4, -2, 6.5, 0, -7][i], 23.5 + (i * 3 % 5) * 1.6, -13 + (i * 11 + v * 7) % 27, i % 2 ? 0 : P, .95, [0xd84a6a, 0xe8b83c, 0x4a9ad8, 0xe6e4ee][(i + v) % 4], i % 2 ? CYAN : AMBER);
      if (v === 0) { ring(b, -12, ROSE, 9.6, 2); year(b, 5.9, .1, 9, '3026', 'NEXT STOP: LATER', 0x3a2c5a); bigghost(b, -9.6, 9.6, 1, P / 2 - .55, 2.1); }
      else if (v === 1) { // a noodle bar for robots, in the gap between two houses
        b.box(0x5a3458, [-10.4, 2, 0], [3.6, 4, 7], O, { m: 'foil' }).box(0xffd890, [-8.56, 2.3, 0], [.1, 1.9, 6], O, { glow: 1, boost: .8 }).box(0x8a4a6a, [-8.1, 1.05, 0], [1.1, .16, 6.6], O, { m: 'foil' }); for (let i = 0; i < 6; i++) sheet(b, i % 2 ? CHALK : 0xd84a6a, [[-8.6, 3.9, -3.3 + i * 1.1], [-8.6, 3.9, -2.2 + i * 1.1], [-6.9, 3.2, -2.2 + i * 1.1], [-6.9, 3.2, -3.3 + i * 1.1]]); write(b, 'BONES 24H', [-8.5, 4.9, 0], 1, P / 2, 0xffe08a, { glow: 1, boost: 1, wide: 6.6 }); for (const q of [-1.7, 1.2]) { b.cyl(PLATE, [-6.8, .45, q], .12, .3, .9, O, { seg: 9, m: 'steel' }); ball(b, q > 0 ? 0xe8b83c : 0x7ac8d8, [-6.8, 1.3, q], [.5, .55, .5], O, { m: 'foil' }); ball(b, HULL, [-6.8, 2.1, q], [.42, .36, .42], O, { m: 'foil' }); pole(b, PLATE, [-6.8, 2.4, q], [-6.8, 2.8, q], .03, { m: 'steel' }); orb(b, ROSE, [-6.8, 2.84, q], .09, O, GLOW); }
        // and the oldest umbrella in the world is still looking for its owner
        const u = [7.1, 0, 6]; pole(b, 0x5a3a2a, [u[0], .1, u[2]], [u[0] + .3, 3.2, u[2]], .06); thrown(b, 0xc03a3a, [u[0] + .3, 2.4, u[2]], 1, [[1.7, 0], [1.2, .55], [.5, .85], [0, .95]], { m: 'cloth', seg: 8, flat: 1 }); }
      else { write(b, 'WOOF', [9.7, 12, -10], 2.4, -P / 2, LIME, { glow: 1, boost: 1, wide: 8 }); bigghost(b, 10.6, 8, 1, -P / 2 + .5, 1.5, CYAN); }
      twice((s, k) => { for (let i = 0; i < few(3, 4); i++) { const z = -11 + i * 28 / few(3, 4) + k * 3, x = s * 5.7; if (v === 1 && s < 0 && abs(z) < 5 || v === 0 && s > 0 && z > 5) continue; pole(b, PLATE, [x, 0, z], [x, 5.6, z], .09, { m: 'steel' }); b.tor(L[(i + v + k) % 4], [x - s * .75, 5.6, z], .72, .07, [0, 0, 0], { seg: few(14, 22), glow: 1, boost: 1.1 }); b.lights.push([x - s * .75, 5.6, z, L[(i + v + k) % 4], 3, .2 * i]); thrown(b, 0x565a86, [x + s * 1.5, 0, z + 2], 1, [[.5, 0], [.66, .7], [.52, .72], [0, .6]], { m: 'foil', seg: few(8, 14) }); for (let q = 0; q < 3; q++) G.tuft('holly', x + s * 1.5, z + 2, 1.5, 1.6, [0x70e0c0, 0xb890ff, 0x60d0e8][(i + v) % 3], .6, 1); } }); litter(b, v % 2 ? 1 : -1, .1, 2 + v * 3);
    } },
};
