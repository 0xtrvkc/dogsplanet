// Where a lane is missing: a crack in the ice, with dark water far down.
import { pit, edge, PIT } from '../../props.js';
import { ICE, SNOW, COLD } from './kit.js';
export function gapShape(b, G, L) {
  pit(b, L, [0xeaf6ff, 0x9fd4f4, 0x3f8fd0, 0x123a78, 0x081c44], 0x0a2a5c, { m: 'ice', floor: { m: 'ice' } });
  edge(b, L, 1.7, (x, z, i, e) => { const r = .3 + b.r() * .3; b.sph(SNOW, [x + e * .12, -.05, z], [r * .7, .13 + b.r() * .07, r * 1.6], [0, b.r(), 0], { m: 'snow', lo: 1 }); const h = .5 + b.r() * 1.1; b.cone(ICE, [x - e * .12, -.15 - h / 2, z + b.r()], .13, h, [Math.PI, 0, 0], { seg: 5, m: 'ice', flat: 1 }); });
  for (let z = -2; z > -L + 1; z -= 4.5) { const e = b.r() < .5 ? -1 : 1, h = 1.2 + b.r() * 1.2; b.cone(0xbfe8ff, [e * .55, -PIT.deep + h / 2, z], .4, h, [b.r() * .3, 0, e * -.2], { seg: 5, m: 'ice', flat: 1 }); b.bulb(COLD[2], [e * .3, -PIT.deep + .7, z - 1], 0, 2.6); }
}
