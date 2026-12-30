// Where the road splits: two pencils stuck through a reel of thread, and a sticky note on each.
import * as THREE from 'three';
import { arrow } from '../../props.js';
const N = [0, 0, 0], P = Math.PI, SIDES = [-1, 1];
export function wayShape(b) {
  for (const [y, c] of [[.65, 0x2f8f94], [1.95, 0xe0452f]]) { for (const q of [-.58, .58]) b.cyl(0xe2bd86, [0, y + q, 0], .82, .82, .14, N, { seg: 18, m: 'wood' }); b.cyl(c, [0, y, 0], .6, .6, 1.02, N, { seg: 18, m: 'cloth' }); for (let i = 0; i < 7; i++) b.tor(c, [0, y - .42 + i * .14, 0], .6, .055, [P / 2, 0, .04], { seg: 18, m: 'cloth' }); }
  b.cyl(0x3c6fae, [0, 3.0, 0], .42, .5, .9, N, { seg: 14, m: 'paint' }).sph(0xe84a4a, [0, 3.65, 0], [.5, .4, .5], N, { m: 'paint' }); // a drawing pin on top
  for (const e of SIDES) {
    const y = 3.35, R = [0, 0, -e * P / 2]; b.add(new THREE.CylinderGeometry(.16, .16, 2.9, 6), e < 0 ? 0xf2b824 : 0x4aa86a, [e * 1.75, y, .5], R, 1, { m: 'paint', flat: 1 }).cone(0xe8c79a, [e * 3.42, y, .5], .16, .46, R, { seg: 6, m: 'wood' }).cone(0x2a2a30, [e * 3.59, y, .5], .055, .16, R, { seg: 6, m: 'paint' }).cyl(0xc8ccd2, [e * .24, y, .5], .165, .165, .16, R, { seg: 10, m: 'steel' }).cyl(0xf08a98, [e * .08, y, .5], .15, .15, .2, R, { seg: 10, m: 'felt' });
    b.box(e < 0 ? 0x2c5f86 : 0x8a3a5c, [e * 2.1, 2.42, .58], [2.8, 1.5, .05], [-.06, 0, e * .03], { m: 'cloth' }); arrow(b, 0xfff0b8, [e * 2.1, 2.36, .64], 2.4, e, { glow: 1, boost: 1.25 }); b.bulb(0xfff0c0, [e * 2.1, 2.4, .9], 0, 2.6);
    b.cyl(0xe8d8b8, [e * 1.7, .16, .3], .5, .5, .3, N, { seg: 16, m: 'paint' }); for (const [u, v] of [[-.14, -.14], [.14, -.14], [-.14, .14], [.14, .14]]) b.cyl(0x4a3a30, [e * 1.7 + u, .32, .3 + v], .06, .06, .02, N, { seg: 8 }); // a button
  }
}
