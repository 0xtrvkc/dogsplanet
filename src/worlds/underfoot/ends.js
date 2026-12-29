// The shapes that only the endings use (src/ends.js). Each stands on the ground; the ball is round its own middle and one metre in radius.
import { P, N, few, lump, wire, cut, TOMATO, MUSTARD, TEAL, LEAFY, GRAPE, PINKISH, CREAM } from './kit.js';
const { sin, cos } = Math;
export function endShape(id, b) {
  if (id === 'cloud') { // foam from the washing-up that decided to go home
    const n = few(26, 44); for (let i = 0; i < n; i++) { const a = i * 2.4, r = Math.sqrt(i / n), h = 1 - r * r; lump(b, [0xe8f4fa, 0xf6eef8, 0xd8eef4][i % 3], [cos(a) * r * 1.35, .3 + h * .34, sin(a) * r * 1.0], .3 + (i * 7 % 5) * .05, [i, a, 0], { m: 'cloud' }); }
    for (let i = 0; i < 7; i++) lump(b, 0xb8e4f0, [cos(i * 2.1) * 1.3, .5 + sin(i * 3) * .3, sin(i * 2.1) * .9], .08 + (i % 3) * .05, N, { m: 'ice' }); for (const e of [-1, 1]) wire(b, 0x4a6a8a, [[e * .34 - .1, .5, 1.24], [e * .34, .45, 1.27], [e * .34 + .1, .5, 1.24]], .022, { n: 6 }); wire(b, 0x4a6a8a, [[-.08, .34, 1.28], [0, .3, 1.29], [.08, .34, 1.28]], .02, { n: 5 });
  } else if (id === 'snowball') { // every rubber band from the drawer in the kitchen
    lump(b, 0x8a4a3a, N, .9, N, { m: 'candy' }); const C = [TOMATO, MUSTARD, TEAL, LEAFY, 0x3f78b0, PINKISH, GRAPE]; for (let i = 0; i < few(24, 40); i++) b.tor(C[i % 7], N, .92 + (i % 3) * .012, .05, [i * 1.3, i * 2.1, i * .7], { seg: few(20, 30), m: 'candy', jitter: .03 });
  } else { cut(b, CREAM, 'endcard', [[-.7, 0], [.7, 0], [.7, 1.2], [-.7, 1.2]], .1, N, N, 1, { sharp: 1 }); } // a card, not used by any ending of this world: the box trick is Christmas's
}
