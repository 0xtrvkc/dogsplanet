// The shapes that only the endings use (src/ends.js). Each stands on the ground; the ball is round its own middle and one metre in radius.
import { O, P, SIDES, few, orb, ball, cord, heart, flesh, CREAM, LINT, ARTERY, VEIN, BUTTER, MINT } from './kit.js';
const { sin, cos, sqrt } = Math;
export function endShape(id, b) {
  if (id === 'cloud') { // a pillow, as deep as a sigh, that somebody has plumped up for him
    const M = { m: 'cloth', jitter: .02 }, c = 0xe8ecf4; for (const e of SIDES) flesh(b, c, [[-1.35, .42, e * .42], [-.5, .5, e * .4], [.5, .5, e * .4], [1.35, .42, e * .42]], [.26, .46, .46, .26], { n: few(12, 20), seg: few(10, 16), ...M }); orb(b, c, [0, .42, 0], [1.3, .34, .8], O, M); for (const x of SIDES) for (const z of SIDES) flesh(b, c, [[x * 1.2, .42, z * .62], [x * 1.56, .4, z * .9]], [.2, .04], { n: 3, seg: 8, ...M }); for (const z of [-.78, .78]) cord(b, 0x8ab0dc, [[-1.4, .42, z], [0, .46, z * 1.12], [1.4, .42, z]], .035, { n: 12 }); for (let i = 0; i < 5; i++) heart(b, 0x9ab8e0, [-.9 + i * .45, .86 - (i % 2) * .02, sin(i * 2) * .3], .1, [-P / 2, 0, i], { fat: .3, m: 'cloth' });
  } else if (id === 'snowball') { // everything a pocket and a tummy button ever collected, rolled into one
    const n = few(34, 60); orb(b, LINT, O, .9, O, { m: 'felt' }); for (let i = 0; i < n; i++) { const y = 1 - (i + .5) * 2 / n, r = sqrt(1 - y * y), a = i * 2.4; b.sph([LINT, 0x93a4c0, 0x6d80a4, 0xa8a0b8][i % 4], [cos(a) * r * .84, y * .84, sin(a) * r * .84], .24 + (i % 3) * .04, O, { m: 'felt', jitter: .08 }); } for (let i = 0; i < 9; i++) { const y = .8 - i * .2, r = sqrt(1 - y * y), a = i * 2.1; cord(b, [ARTERY, BUTTER, MINT][i % 3], [0, 1, 2, 3].map(k => { const q = a + k * .28; return [cos(q) * r * 1.03, y + sin(k * 2) * .1, sin(q) * r * 1.03]; }), .028, { n: 7 }); }
  } else heart(b, 0xe06a88, [0, .9, 0], .8); // not used by any ending of this world
}
