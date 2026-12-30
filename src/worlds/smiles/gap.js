// Where a lane is missing: the road has caved in, down to the khlong that runs under every street, with lotus on it. Somebody has put up red lamps along the edge.
import { pit, edge, PIT } from '../../props.js';
import { P, N, LEAF, PINK, STEEL, CLAY } from './kit.js';
export function gapShape(b, G, L) {
  pit(b, L, [0xb0a496, 0x9a6a4a, 0x7a4a34, 0x3a4a34, 0x1c4a3e], 0x1f6a56, { m: 'earth', floor: { m: 'glaze' } });
  edge(b, L, 1.5, (x, z, i, e) => { b.box(i % 2 ? 0xb8b0a4 : 0x8c867e, [x + e * .08, -.04, z], [.4 + b.r() * .4, .2, 1 + b.r() * .4], [0, (b.r() - .5) * .5, e * -.08 - b.r() * .1], { m: 'stone' }); if (i % 4 === 1) b.cyl(STEEL, [x - e * .35, -.35 - b.r() * .3, z], .04, .04, 1, [0, 0, P / 2 + e * .3], { seg: 5, m: 'rust' }); });
  for (let z = -3, i = 0; z > -L + 1; z -= 4, i++) { const e = i % 2 ? -1 : 1, y = -PIT.deep + .08; for (const [u, w, r] of [[.35, 0, .5], [-.4, 1.3, .38]]) b.cyl(LEAF, [e * u, y, z + w], r, r, .05, N, { seg: 10, m: 'leaf' }); for (let k = 0; k < 6; k++) b.cone(PINK, [e * .35 + Math.cos(k) * .14, y + .22, z + Math.sin(k) * .14], .1, .42, [Math.sin(k) * .5, 0, -Math.cos(k) * .5], { seg: 5, m: 'leaf' }); if (i % 2) b.cyl(CLAY, [e * 1.0, -1.9, z], .42, .42, .5, [0, 0, P / 2], { seg: 12, m: 'stone' }).cyl(0x14201c, [e * .74, -1.9, z], .33, .33, .02, [0, 0, P / 2], { seg: 12 }); b.bulb(0xffc070, [0, y + .6, z - 1], 0, 2.2); }
}
