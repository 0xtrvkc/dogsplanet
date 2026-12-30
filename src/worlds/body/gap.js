// Where a lane is missing: this part of you has fallen asleep. Below it is soft and in layers, like a cake, and it tickles with pins and needles.
import { pit, edge, PIT } from '../../props.js';
const N = [0, 0, 0], STITCH = 0xf4e4c8;
export function gapShape(b, G, L) {
  const { deep: H } = PIT; pit(b, L, [0xd8a084, 0xe8b8a8, 0xc87088, 0x8a4878, 0x4a2c60, 0x241840], 0x241840, { m: 'candy', metal: 0, rough: .5, floor: { m: 'glaze' } });
  edge(b, L, 1.1, (x, z, i, e) => { b.sph(i % 2 ? 0xc08468 : 0xb0745c, [x + e * .06, -.05, z], [.2, .13, .66], N, { m: 'skin', lo: 1 }); if (i % 2) for (const q of [-1, 1]) b.box(STITCH, [x + e * .2, .05, z + q * .16], [.34, .05, .06], [0, q * .5, 0], { m: 'cloth' }); });
  for (let z = -1.8, i = 0; z > -L + .8; z -= 2.1, i++) { const e = i % 2 ? -1 : 1, x = e * (.35 + (i % 3) * .2), y = -2.1 - (i * .7 % 1.3), c = [0x8ad0ff, 0xffd890, 0xf0a0e0][i % 3]; b.cyl(0xd8dce8, [x, y, z], .022, .008, .9, [.3 * e, 0, .4 * e], { seg: 5, m: 'steel' }).sph(c, [x - .17 * e, y + .42, z + .06 * e], .1, N, { m: 'candy', lo: 1 }); b.bulb(c, [-x * .8, -H + .9 + (i % 2) * .7, z - .8], .035, 1.8); }
}
