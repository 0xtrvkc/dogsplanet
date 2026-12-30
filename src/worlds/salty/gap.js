// Where a lane is missing: the sea hasn't run out here yet. Below the boards it is still deep and blue, with somebody looking up.
import { pit, edge, PIT } from '../../props.js';
const N = [0, 0, 0];
export function gapShape(b, G, L) {
  const { deep: H } = PIT; pit(b, L, [0x8a6a50, 0x5a9a9c, 0x3a7a90, 0x285a80, 0x1c3c62, 0x142646], 0x142646, { m: 'glaze', metal: 0, rough: .35, floor: { m: 'glaze' } });
  edge(b, L, .9, (x, z, i, e) => { b.box(i % 2 ? 0x7a5a44 : 0x92705a, [x + e * (.04 + (i * 7 % 3) * .05), .01, z], [.36, .1, .8], [0, (i % 3 - 1) * .07, 0], { m: 'wood' }); if (i % 3 === 0) b.sph(0xc8a878, [x + e * .22, .07, z], [.09, .05, .09], N, { m: 'knit', lo: 1 }); });
  for (let z = -1.6, i = 0; z > -L + .8; z -= 2.2, i++) { const e = i % 2 ? -1 : 1, x = e * (.3 + (i % 3) * .22), y = -1.9 - (i * .9 % 1.5), c = [0xf0a860, 0x9ad8d0, 0xe8c8f0][i % 3]; b.sph(c, [x, y, z], [.13, .16, .3], [0, e * .6, 0], { m: 'candy', lo: 1 }).cone(c, [x + e * .16, y, z + .3], .14, .22, [-P2, e * .6, 0], { seg: 4, m: 'candy' }); b.sph(0x202438, [x - .1 * e, y + .09, z - .16], .035, N, { lo: 1, m: 'glaze' }); b.bulb(0xc8f4f0, [-x, -H + 1 + (i % 3) * .6, z - .9], .05, .7); b.sph(0xe0f8f4, [-x * .8, -1.1 - (i % 2) * .5, z - .5], .07, N, { m: 'ice', lo: 1 }); }
}
const P2 = Math.PI / 2;
