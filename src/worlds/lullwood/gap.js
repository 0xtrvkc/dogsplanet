// Where a lane is missing: the moss has slipped away, and roots hang into a hollow where small lights sleep.
import { pit, edge, PIT } from '../../props.js';
import { MOSS, BARK, GLOW, LILAC, ROSE, N, few, dot, toadstool } from './kit.js';
export function gapShape(b, G, L) {
  pit(b, L, [0x7a6a4a, 0x5a4a3c, 0x3c3a4e, 0x2c3a5a, 0x2a5a6a], 0x2f6a72, { m: 'earth', floor: { m: 'felt' } });
  edge(b, L, 1.5, (x, z, i, e) => { dot(b, MOSS, [x + e * .15, -.04, z], [.36 + b.r() * .2, .15 + b.r() * .05, .85], [0, b.r(), 0], { m: 'felt' }); if (i % 2) { const h = 1 + b.r() * 1.5; b.limb(BARK, [[x, -.1, z], [x - e * .25, -.3 - h * .3, z + .1], [x - e * (.1 + b.r() * .3), -.3 - h, z + b.r() * .5]], [.09, .06, .02], { n: few(4, 7), seg: 5, m: 'bark' }); } });
  for (let z = -2.5, i = 0; z > -L + 1; z -= 3.8, i++) { const e = i % 2 ? -1 : 1; toadstool(b, e * .55, -PIT.deep, z, 1.3, i % 3 ? LILAC : ROSE, { lean: e * -.15 }); b.bulb(i % 2 ? GLOW : 0xffe27a, [e * -.3, -PIT.deep + 1.2, z - 1.2], .05, 2); dot(b, 0xbfd8ff, [e * -.6, -PIT.deep + .1, z - 1], [.3, .24, .3], N, { m: 'felt' }); }
}
