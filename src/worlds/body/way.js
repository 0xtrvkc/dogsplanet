// Where the road splits: two very large gloves that point. The left one points left, and the right one is right as well.
import { arrow } from '../../props.js';
import { O, P, SIDES, few, flesh, orb, pole, heart, smile, CREAM, INKY, GOLD } from './kit.js';
export function wayShape(b) {
  const W = 0xe8e4da, M = { m: 'cloth', jitter: .01 }; for (const e of SIDES) {
    const g = (x, y, z = 0) => [e * x, y, z], c = e < 0 ? 0x3f7a9c : 0xc8586a; flesh(b, c, [g(.75, 0), g(.72, 1.0), g(.95, 1.9)], [.52, .46, .44], { n: 7, seg: few(11, 16), m: 'knit' }); b.tor(CREAM, g(.98, 1.98), .46, .13, [P / 2, 0, e * -.35], { seg: 20, m: 'knit' });
    flesh(b, W, [g(.95, 1.95), g(1.2, 2.6), g(1.85, 2.8)], [.42, .68, .56], { n: 8, seg: few(11, 16), ...M }); flesh(b, W, [g(1.7, 3.0, .1), g(2.6, 3.08, .1), g(3.55, 3.05, .1)], [.3, .27, .24], { n: 8, seg: few(9, 14), ...M }); flesh(b, W, [g(1.3, 3.0, .1), g(1.42, 3.6, .1), g(1.62, 4.0, .1)], [.28, .25, .22], { n: 6, seg: few(9, 13), ...M });
    for (let i = 0; i < 3; i++) flesh(b, W, [g(1.9, 2.66 - i * .3, .2), g(2.34 - i * .06, 2.62 - i * .3, .34), g(1.9, 2.56 - i * .3, .62)], [.22, .23, .19], { n: 6, seg: few(8, 12), ...M }); for (let i = 0; i < 3; i++) pole(b, 0xb8b2a6, g(1.06 + i * .24, 2.5 + i * .02, .66 - i * .04), g(1.2 + i * .24, 2.86, .64 - i * .05), .025, M);
    b.box(INKY, g(2.7, 1.32, .3), [2.7, .86, .12], O, { m: 'paint' }).box(GOLD, g(2.7, 1.32, .26), [2.86, 1.0, .1], O, { m: 'gold' }); arrow(b, 0xffdc8a, g(2.7, 1.32, .4), 2.1, e, { glow: 1, boost: 1.4 }); pole(b, GOLD, g(3.6, 0, .2), g(3.6, .9, .2), .09, { m: 'brass' }); pole(b, GOLD, g(1.8, 0, .2), g(1.8, .9, .2), .09, { m: 'brass' }); b.bulb(0xffd890, g(2.7, 1.32, .8), 0, 3);
  } heart(b, 0xe06a88, [0, 2.7, .2], .5); smile(b, (u, v, w) => [u, 2.76 + v, .44 + w], 0, .55, INKY, { cheek: 0xf4a0b0 }); pole(b, GOLD, [0, 0, 0], [0, 2.3, 0], .12, { m: 'brass' });
}
