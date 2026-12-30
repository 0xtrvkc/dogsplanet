// The places of Head to Toe that lie outside, on the skin and between hair and clothes. Each builds three stretches of road (v = 0, 1, 2), z from -15 to 15. The table with what makes each of them different is in docs/worlds.md.
import * as THREE from 'three';
import { palm, plain } from './ground.js';
import { O, P, SIDES, few, twice, spot, orb, ball, half, pole, cord, thrown, flesh, along, beam, plate, sheet, write, heart, finger, hand, here, pipes, cell, swag, TAN, HONEY, COCOA, UMBER, PEACH, SKINS, ROSY, ENAMEL, MINT, SKY, ARTERY, VEIN, GOLD, CREAM, BUTTER, TEAL, MUSTARD, DENIM, INKY } from './kit.js';
const { sin, cos, abs, max, min, PI } = Math; export const glide = (a, b, v) => { const t = min(1, max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
export const DAY = { snow: 0, stars: 0, night: 0, aurora: 0, spark: 0, vwet: 0, vspark: 0, wet: 0, flakes: .15 };

// ---------- the hand ----------
const NAILS = [0xd8486a, 0x3fa8a0, 0xe8b04a, 0x7a62c0, 0xf0a0b4, 0x4a7ac8], SLEEVE = [0x3f7a8c, 0xc85a4a, 0xd8a840, 0x6a5a9a, 0x5a8a5a, 0xe0d0b0];
/** A palm tree. The trunk is an arm in a sleeve, and at the top there is a hand. i: which one. h: how high. */
function palmtree(b, x, z, h, i, a = 0) {
  const c = SKINS[i % 6], s = SLEEVE[(i * 5 + 1) % 6], k = 1.02 + (i % 3) * .12, lean = -Math.sign(x) * .5, y0 = h * .34, C = { m: 'knit', jitter: .03 };
  thrown(b, s, [x, -.4, z], 1, [[1.15 * k, 0], [1.02 * k, y0 * .5], [.9 * k, y0], [.98 * k, y0 + .1], [.98 * k, y0 + .55], [.7 * k, y0 + .58]], { ...C, seg: few(10, 16) }); for (let j = 0; j < 2; j++) b.tor(i % 2 ? CREAM : BUTTER, [x, y0 * (.35 + j * .3) - .4, z], (1.1 - j * .08) * k, .1, [P / 2, 0, 0], { seg: few(12, 18), m: 'knit' }); if (i % 2) for (let j = 0; j < 2; j++) b.cyl(GOLD, [x + (j - .5) * .5, y0 - .06, z + .97 * k], .13, .13, .08, [P / 2, 0, 0], { seg: 9, m: 'gold' });
  flesh(b, c, [[x, y0 - .2, z], [x + lean * .4, h * .72, z], [x + lean, h, z]], [.62 * k, .5 * k, .5 * k], { n: 7, seg: few(9, 14), m: 'skin', jitter: .02 }); if (i % 3 === 0) { b.tor(GOLD, [x + lean * .75, h * .87, z], .56 * k, .09, [P / 2, 0, lean * -.1], { seg: few(14, 20), m: 'gold' }); }
  hand(b, c, [x + lean, h, z], a, 1.2 * k, { spread: .95, curl: .32, side: i % 2 ? 1 : -1, nail: NAILS[i % 6] });
}
/** Two hands that make a heart over the road. */
function heartgate(b, z) {
  for (const e of SIDES) { const c = e > 0 ? COCOA : PEACH, s = e > 0 ? 0xd8a840 : 0x3f7a8c, q = (x, y, d = 0) => [e * x, y, z + d]; flesh(b, s, [q(10.6, -.6), q(11.2, 4), q(9.8, 8.4)], [1.9, 1.75, 1.6], { n: 9, seg: few(11, 17), m: 'knit' }); b.tor(CREAM, q(9.7, 8.6), 1.55, .3, [P / 2, 0, e * .38], { seg: few(14, 22), m: 'knit' });
    flesh(b, c, [q(9.9, 8.2), q(8.7, 10.8), q(7.6, 12.9)], [1.15, 1.2, 1.5], { n: 7, seg: few(10, 15), m: 'skin', jitter: .02 });
    for (let i = 0; i < 4; i++) { const d = .95 - i * .62, l = 1 - abs(i - 1.2) * .07; finger(b, c, [q(7.4, 13.3, d), q(5.6, 15.9 * l + .6, d), q(2.6, 16.3 * l + .2, d), q(.32, 14.2, d * .8)], .52 - i * .03, [0, .6, .5], e > 0 ? 0xd8486a : 0x3fa8a0); } finger(b, c, [q(7.6, 12.2, .9), q(5.4, 10.9, 1.1), q(2.8, 10, 1), q(.36, 9.5, .7)], .56, [0, -.2, .9], e > 0 ? 0xd8486a : 0x3fa8a0); } b.lights.push([0, 12.6, z, 0xffd0a0, 6, .3]);
}
/** A ring with a stone, large enough to jump through. */
const ring = (b, x, y, z, r, a, gem) => { b.tor(GOLD, [x, y, z], r, r * .13, [0, a, 0], { seg: few(24, 40), m: 'gold' }); b.cyl(GOLD, [x, y + r * 1.12, z], r * .3, r * .18, r * .24, [0, a, 0], { seg: 8, m: 'gold' }); b.add(new THREE.OctahedronGeometry(1, 0), gem, [x, y + r * 1.42, z], [0, a + .4, 0], [r * .42, r * .36, r * .42], { m: 'ice', flat: 1 }); };
/** A bottle of nail varnish. */
const varnish = (b, x, y, z, k, c) => { thrown(b, c, [x, y, z], k, [[0, 0], [.62, .02], [.7, .2], [.66, .9], [.3, 1.16], [.28, 1.24]], { m: 'candy', seg: few(10, 16) }); thrown(b, INKY, [x, y + 1.24 * k, z], k, [[.34, 0], [.3, .7], [.22, 1.24], [0, 1.28]], { m: 'glaze', seg: few(9, 14) }); };

export const OUTSIDE = {
  hand: { ...DAY, id: 'hand', name: 'Palm Springs', sub: 'Population: five fingers. Everybody waves', tune: 'hand',
    sky: [0x3f86b8, 0x86b8c4, 0xf0d0a4], disc: [0xfff0cc, [-.34, .34, -.86], .06], clouds: .45, fog: 0xd8bca0, near: 32, far: 128, sun: [0xffeccc, 3, [-7, 13, 5]], hemi: [0xdce8f0, 0x9a7058, 1.6], lamp: [0xffffff, 0], rim: [0xfff0d8, 1.1], amb: [0xffeedc, 1], ground: 0xb48468, bed: [14, .3], vbed: [14, .16], weave: .06,
    land: (x, z) => { const a = abs(x); return a < 3.9 ? -.05 : -.05 + .5 * glide(4, 6, a) + (1.9 + .8 * sin(z / 15 * PI + x * .1)) * glide(9, 24, a) + 5 * glide(28, 70, a); }, road: palm('#886855', ['#906f5c', '#7e5f4e', '#8d6657'], '#634436', '#a3816d'), verge: palm('#916d58', ['#9b7661', '#856350'], '#715141', '#aa8774'),
    build(b, G, v) {
      const T = v === 0 ? [[-9.4, -2, 9.4], [-13.6, 8, 11.4], [-15, -11, 12.6], [10.2, -6, 10.4], [15.4, 3, 12.8]] : v === 1 ? [[-9.2, 9.4, 9], [9.4, 10.4, 10], [-15.6, -7, 12], [16, -8, 11.4]] : [[-9.6, 4, 10.6], [-14, -7, 12.4], [9.2, 8, 9.2], [10.4, -10.5, 11], [16, -1, 12.6]]; T.forEach(([x, z, h], i) => palmtree(b, x, z, h, i + v * 2, -Math.sign(x) * .3));
      if (v === 0) { here(b, 6.3, .4, 7, 'hand', 'YOUR HAND'); ring(b, 7.6, 1.9, -1, 1.5, -.5, 0x5ac8d8); cell(b, [-6.6, .4, 5.4], .55, 1.1, { job: 'broom' }); cell(b, [-7.4, .4, 3.2], 1.1, .9, { job: 'bucket', cap: ARTERY }); }
      else if (v === 1) { heartgate(b, -1); varnish(b, 7, .4, 5.4, .95, 0xc83c60); varnish(b, 8.4, .4, 6.8, .8, 0x2f8a8a); cell(b, [6.3, .4, 7.2], -.7, 1, { cap: MUSTARD, job: 'flag' }); }
      else { // finger puppets, and a handshake that has been going on for a while
        const S = [[-7.2, -2.4, 0xd86a4a], [-8.2, -.6, 0x4a8a9a]]; for (const [x, z, c] of S) { flesh(b, HONEY, [[x, 0, z], [x, 1.7, z], [x, 2.7, z]], [.62, .58, .5], { n: 6, seg: few(8, 12), m: 'skin' }); thrown(b, c, [x, .3, z], 1, [[.86, 0], [.74, .7], [.64, 1.5]], { m: 'felt', seg: few(9, 14) }); smile(b, x, 2.35, z); b.cone(c, [x, 3.5, z], .5, .9, [0, 0, .1], { seg: 9, m: 'felt' }); orb(b, CREAM, [x - .05, 3.98, z], .16, O, { m: 'knit' }); }
        ring(b, 7.4, 1.5, 1, 1.15, -.7, 0xe07aa0); ring(b, 8.8, 1.2, -1.4, .9, .3, 0x8ad07a); cell(b, [6.4, .4, -3.6], -.6, 1.05, { job: 'broom', cap: TEAL }); }
      twice((s, k) => { pipes(b, s, 4.9, .3); for (let i = 0; i < few(4, 7); i++) { const z = -13 + i * 27 / few(4, 7) + k * 2, x = s * (6 + (i * 1.7 + v + k) % 2.4); flesh(b, 0xb0826a, [[x, .2, z - 1.4], [x + s * .7, .62, z], [x + s * .3, .2, z + 1.5]], [.12, .5, .12], { n: 6, seg: few(7, 10), m: 'skin' }); G.tuft('grass', x + s * .9, z, .95, 1.2, 0x9a705a, .35, 2); } });
    } },
};
function smile(b, x, y, z) { for (const e of SIDES) orb(b, INKY, [x + e * .18, y + .1, z + .5], [.07, .1, .04], O, { m: 'glaze' }); b.limb(INKY, [[x - .16, y - .12, z + .53], [x, y - .24, z + .55], [x + .16, y - .12, z + .53]], [.02, .04, .02], { n: 5, seg: 4 }); }
