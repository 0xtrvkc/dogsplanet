// The three shapes that only the endings use (src/ends.js). Each stands on the ground; the ball is round its own middle and one metre in radius.
import { P, SIDES, NIGHT, GOLD, COPPER, LILAC, SEEDS, star5 } from './kit.js';
const N = [0, 0, 0];
export function endShape(id, b) {
  if (id === 'present') { // a travelling trunk for a very long journey
    b.box(0x7a3f5a, [0, .72, 0], [2.1, 1.4, 1.7], N, { m: 'leather' }).cyl(0x8a4a68, [0, 1.42, 0], .85, .85, 2.12, [0, 0, P / 2], { seg: 18, m: 'leather' }); for (const x of [-.72, .72]) b.tor(COPPER, [x, 1.42, 0], .86, .06, [0, P / 2, 0], { seg: 20, arc: P, m: 'brass' }).box(COPPER, [x, .7, 0], [.14, 1.4, 1.76], N, { m: 'brass' }); for (const x of SIDES) for (const z of SIDES) b.box(GOLD, [x * 1.0, .1, z * .8], [.2, .22, .2], N, { m: 'gold' }); for (const z of SIDES) { b.box(GOLD, [0, 1.35, z * .88], [.34, .42, .08], N, { m: 'gold' }); star5(b, [0, .7, z * .87], .26, .06, 0xffe08a, N, { m: 'gold' }); }
  } else if (id === 'cloud') { // a sleepy little cloud
    for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28; b.sph(0xe6dcfa, [Math.cos(a) * 1.08, .3 + (i % 2) * .08, Math.sin(a) * .88], [1, .68, .92], [0, a, 0], { m: 'cloud', jitter: .03 }); } b.sph(0xf4ecff, [0, .65, 0], [1.05, .74, .98], N, { m: 'cloud', jitter: .02 }); for (let i = 0; i < 7; i++) b.bulb(SEEDS[i % 3], [Math.cos(i * .9) * 1.6, .1 + (i % 3) * .2, Math.sin(i * .9) * 1.4], .04, .6);
  } else { // all the leaves of Whisperwood, rolled up
    b.sph(0x5a4a34, N, .92, N, { m: 'thatch', jitter: 0 }); for (let i = 0; i < 46; i++) { const y = 1 - (i + .5) / 23, r = Math.sqrt(1 - y * y), a = i * 2.4; b.sph([0xd89a3c, 0x6aa060, 0xb85a4a, 0xc8b050][i % 4], [Math.cos(a) * r * .92, y * .92, Math.sin(a) * r * .92], [.25, .25, .1], [Math.asin(-y), P / 2 - a, 0], { m: 'leaf', lo: 1 }); }
  }
}
