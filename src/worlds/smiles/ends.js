// The shapes that only the endings use (src/ends.js). Each stands on the ground; the ball is round its own middle and one metre in radius.
import { P, SIDES, N, few, BAMBOO, LEAF, PINK, RED, GOLD, garland } from './kit.js';
export function endShape(id, b, G) {
  if (id === 'cloud') { // a cloud of spun sugar, which fairs sell by the bag
    for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28; b.sph(i % 2 ? 0xffc0dc : 0xffd8c8, [Math.cos(a) * 1.08, .3 + (i % 2) * .08, Math.sin(a) * .88], [1, .68, .92], [0, a, 0], { m: 'cloud', jitter: .03 }); } b.sph(0xffd0e4, [0, .65, 0], [1.05, .74, .98], N, { m: 'cloud', jitter: .02 }); for (let i = 0; i < 9; i++) b.sph([0xfff0a0, 0xb8f0d0, 0xffffff][i % 3], [Math.cos(i * 2.4) * 1.5, .4 + (i % 3) * .2, Math.sin(i * 2.4) * 1.3], .06, N, { m: 'glaze', lo: 1 });
  } else if (id === 'snowball') { // all the sticky rice in Isan
    b.sph(0xfff8ea, N, .95, N, { m: 'icing', jitter: 0 }); const n = few(80, 170); for (let i = 0; i < n; i++) { const y = 1 - (i + .5) * 2 / n, r = Math.sqrt(1 - y * y), a = i * 2.4; b.sph(i % 7 ? 0xffffff : 0xf4e4c0, [Math.cos(a) * r * .95, y * .95, Math.sin(a) * r * .95], [.12, .055, .055], [i, a, i * .7], { m: 'glaze', lo: 1 }); } for (let i = 0; i < 6; i++) b.sph([0x9a5a2a, LEAF, 0xff7a3a][i % 3], [Math.cos(i * 2) * .8, Math.sin(i * 1.3) * .75, Math.sin(i * 2) * .72], [.12, .1, .12], N, { m: 'glaze', lo: 1 });
  } else { // a basket for sticky rice, not used by any ending of this world: the box trick is Christmas's
    b.lathe(BAMBOO, [[.001, 0], [.7, 0], [.95, .6], [.8, 1.3], [.001, 1.32]], N, N, 1, { seg: 14, m: 'thatch' });
  }
}
