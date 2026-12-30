// Where the road splits: a neon sign like the ones over a street full of noodle shops. It says “mind the bend” on one side and “good luck” on the other.
import { arrow } from '../../props.js';
import { P, SIDES, INK, STEEL, MARIGOLD, PINK, few, word, garland, paper, flags, jar, sash } from './kit.js';
export function wayShape(b) {
  for (const x of [-3.7, 0, 3.7]) { b.cyl(STEEL, [x, 2.1, 0], .09, .11, 4.2, [0, 0, 0], { seg: 8, m: 'steel' }); jar(b, x + (x ? -Math.sign(x) * .1 : 0), .35, x ? .9 : 1.1); }
  for (const y of [1.55, 3.95]) b.cyl(STEEL, [0, y, -.05], .06, .06, 7.6, [0, 0, P / 2], { seg: 6, m: 'steel' });
  for (const e of SIDES) {
    const c = e < 0 ? 0x2ae0ff : 0xffd23a; b.box(INK, [e * 1.9, 2.75, .05], [3.3, 2.1, .16], [0, 0, 0], { m: 'paint' }); arrow(b, c, [e * 1.9, 2.4, .15], 2.7, e, { glow: 1, boost: 1.5 }); word(b, [e * 1.9, 3.35, .16], e < 0 ? 'ระวังโค้ง' : 'โชคดี', 2, 0xffb0d0, 0, { h: .6 });
    for (let i = 0; i < few(8, 14); i++) for (const y of [1.75, 3.75]) b.sph(PINK, [e * (.38 + 3.04 * i / (few(8, 14) - 1)), y, .16], .05, [0, 0, 0], { glow: 1, boost: 1.6, lo: 1 }); b.bulb(c, [e * 1.9, 2.4, .4], 0, 3.2); paper(b, [e * 3.7, 4.0, .3], .34); garland(b, [[e * .3, 1.5, .2], [e * 1.8, 1.05, .25], [e * 3.5, 1.5, .2]], .1, few(10, 18));
  }
  sash(b, 0, 2.5, 0, .14); garland(b, [[-.2, 4.1, .1], [0, 3.6, .3], [.2, 4.1, .1]], .09, 8, [MARIGOLD, 0xffffff]); flags(b, [-3.7, 4.3, 0], [3.7, 4.3, 0], .3, few(8, 14));
}
