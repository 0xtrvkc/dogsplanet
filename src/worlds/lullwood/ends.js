// The shapes that only the endings use (src/ends.js). Each stands on the ground; the ball is round its own middle and one metre in radius.
import { P, N, few, dot, petal, ring, cloud, asleep, MOSS, ROSE, MILK, BUTTER, HONEY, LILAC } from './kit.js';
export function endShape(id, b, G) {
  if (id === 'cloud') { cloud(b, [0, .5, 0], 1.75, 0xffe4ec, 11, { lo: 0 }); cloud(b, [.2, .3, .1], 1.3, 0xf0e4ff, 6, { lo: 0 }); asleep(b, (u, v, w = 0) => [u, .62 + v, 1.28 - Math.abs(u) * .3 + w], .5); } // half awake, but willing
  else if (id === 'snowball') { // every petal in the forest
    dot(b, 0xf4a8c0, N, .86, N, { m: 'felt' }); const n = few(70, 150); for (let i = 0; i < n; i++) { const y = 1 - (i + .5) * 2 / n, r = Math.sqrt(1 - y * y), a = i * 2.39996, d = [Math.cos(a) * r, y, Math.sin(a) * r]; b.add(petal(.44, .5, .7, .3), [ROSE, MILK, 0xffc8d8, LILAC, BUTTER][i % 5], d.map(v => v * .8), [i, a, i * .7], .34, { m: 'felt' }); }
  } else { b.lathe(0xf0a0b8, [[.001, 0], [.6, .1], [.85, .7], [.5, 1.4], [.001, 1.6]], N, N, 1, { seg: 12, m: 'felt' }); dot(b, HONEY, [0, 1.6, 0], .1); } // a bud, not used by any ending of this world: the box trick is Christmas's
}
