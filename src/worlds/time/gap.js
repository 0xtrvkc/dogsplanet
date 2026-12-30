// Where a lane is missing: this piece of the road hasn't happened yet. Below it the works of time go on turning, with stars between them.
import { pit, edge, PIT } from '../../props.js';
const N = [0, 0, 0], P = Math.PI, BRASS = 0xc89038, COPPER = 0xb8683a;
export function gapShape(b, G, L) {
  const { deep: H } = PIT; pit(b, L, [0xc8a870, 0x4a6a78, 0x1e3a5c, 0x141c44, 0x0c1030], 0x0c1434, { m: 'steel', metal: .2, rough: .6, floor: { m: 'glaze' } });
  edge(b, L, 1.45, (x, z, i, e) => { b.box(i % 2 ? BRASS : 0x8a6a48, [x + e * .06, -.03, z], [.26 + (i % 3) * .12, .15, 1.2], N, { m: i % 2 ? 'brass' : 'wood' }); if (i % 3 === 1) b.sph(0xfff0c0, [x - e * .3, -1.6 - b.r() * 1.8, z], .05, N, { glow: 1, boost: 2, lo: 1 }); });
  for (let z = -3, i = 0; z > -L + 1; z -= 4.2, i++) { const e = i % 2 ? -1 : 1, r = .72, c = i % 2 ? COPPER : BRASS, y = -2.7 - (i % 3) * .35, x = e * .4; b.cyl(c, [x, y, z], r, r, .16, N, { seg: 18, m: 'brass' }).cyl(0x1a2440, [x, y + .09, z], r * .5, r * .5, .03, N, { seg: 14, m: 'paint' }); for (let k = 0; k < 8; k++) { const a = k * P / 4; b.box(c, [x + Math.cos(a) * r, y, z + Math.sin(a) * r], [.26, .16, .2], [0, -a, 0], { m: 'brass' }); } b.bulb(i % 2 ? 0x8ac8ff : 0xffd890, [-x, -H + .7, z - 1], .04, 2.6); }
}
