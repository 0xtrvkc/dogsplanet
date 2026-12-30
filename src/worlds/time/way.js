// Where the road splits: a clock that says a quarter to three. Its hands are the arrows.
import { arrow } from '../../props.js';
const N = [0, 0, 0], P = Math.PI, SIDES = [-1, 1], BRASS = 0xc89038, DARK = 0x2c4a52, IVORY = 0xf4e8cc;
export function wayShape(b) {
  b.box(0x8a5a3a, [0, .45, 0], [2.2, .9, 1], N, { m: 'wood' }).box(0x8a5a3a, [0, 1.0, 0], [1.7, .25, .8], N, { m: 'wood' }).cyl(BRASS, [0, 1.3, 0], .2, .3, .5, N, { seg: 12, m: 'brass' });
  b.cyl(DARK, [0, 2.75, 0], 1.3, 1.3, .4, [P / 2, 0, 0], { seg: 32, m: 'paint' }).tor(BRASS, [0, 2.75, .2], 1.3, .12, N, { seg: 32, m: 'brass' }).cyl(IVORY, [0, 2.75, .2], 1.18, 1.18, .06, [P / 2, 0, 0], { seg: 32, m: 'glaze' });
  for (let i = 0; i < 12; i++) if (i % 6 !== 3) { const a = i * P / 6; b.box(DARK, [Math.sin(a) * .98, 2.75 + Math.cos(a) * .98, .25], [.08, i % 3 ? .16 : .28, .04], [0, 0, -a], { m: 'paint' }); }
  for (const e of SIDES) {
    b.box(DARK, [e * 2.15, 2.75, .3], [3.1, .5, .1], N, { m: 'paint' }).cyl(DARK, [e * 2.9, 2.75, .3], .82, .82, .1, [P / 2, e > 0 ? P / 6 : -P / 6, 0], { seg: 3, m: 'paint' }); arrow(b, 0xffdc8a, [e * 2.15, 2.75, .37], 2.9, e, { glow: 1, boost: 1.4 }); b.bulb(0xffd890, [e * 2.2, 2.75, .7], 0, 3);
    b.sph(BRASS, [e * .62, 4.15, 0], [.42, .34, .42], [0, 0, -e * .4], { m: 'brass' }); b.cyl(BRASS, [e * .8, 1.2, 0], .07, .1, 1.1, [0, 0, e * .5], { seg: 8, m: 'brass' });
    for (let i = 0; i < 2; i++) { const r = .55 - i * .18, x = e * (1.75 + i * .85); b.tor(BRASS, [x, r + .02, .1], r * .72, r * .2, N, { seg: 18, m: 'brass' }); for (let k = 0; k < 8; k++) { const a = k * P / 4; b.box(BRASS, [x + Math.cos(a) * r * .95, r + .02 + Math.sin(a) * r * .95, .1], [r * .28, r * .26, r * .3], [0, 0, a], { m: 'brass' }); } }
  }
  b.sph(BRASS, [0, 2.75, .4], .16, N, { m: 'brass' }).tor(BRASS, [0, 4.5, 0], .28, .06, N, { seg: 14, m: 'brass' });
}
