// Where a lane is missing: a floorboard has been taken out. Down between the beams lies everything that ever rolled under the sofa.
import { pit, edge, PIT } from '../../props.js';
const N = [0, 0, 0], P = Math.PI;
export function gapShape(b, G, L) {
  const { wide: W, deep: H } = PIT; pit(b, L, [0xd8a868, 0xa87444, 0x6a4630, 0x3a2a24, 0x2a2224], 0x4a3e3a, { m: 'wood', floor: { m: 'cloth' } });
  edge(b, L, 2.2, (x, z, i, e) => { const w = .1 + b.r() * .2; b.cone(0xe2b878, [x - e * w * .5, -.06, z - 1], .13, .5 + w * 2, [0, (b.r() - .5) * .4, e * P / 2], { seg: 4, m: 'wood', flat: 1 }); b.box(0xc89858, [x + e * .06, -.03, z], [.18, .14, 2.1], N, { m: 'wood' }); });
  for (let z = -4, i = 0; z > -L + 2; z -= 5.5, i++) { b.box(0x7a5438, [0, -H + 1.1, z], [W, .8, .5], N, { m: 'wood' }); const e = i % 2 ? -1 : 1, y = -H + .1;
    b.cyl(0xffc040, [e * .4, y + .1, z - 1.5], .5, .5, .09, [.25, 0, e * .2], { seg: 18, m: 'gold' }); b.sph([0x3a9ae0, 0xe05a7a, 0x4ac07a][i % 3], [e * -.55, y + .36, z - 2.2], .38, N, { m: 'glaze' }); b.cyl([0xe0452f, 0x2f8f94][i % 2], [e * -.4, y + .1, z - 3.5], .42, .42, .12, [.15, 0, 0], { seg: 14, m: 'paint' }); b.sph(0xb8aea8, [e * .6, y + .2, z - 3.2], [.5, .3, .45], N, { m: 'cloth', lo: 1 }); b.bulb(0xffd090, [0, y + 1.2, z - 2], 0, 2.2); }
}
