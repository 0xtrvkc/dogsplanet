// Where the road splits: a gingerbread signpost on candy canes, with a wreath in the middle.
import { arrow } from '../../props.js';
import { SIDES, RED, WHITE, GREEN, COOKIE, FAIRY, WARMS, candy, cane, wreath, mound, gift, icicles } from './kit.js';
export function wayShape(b, G) {
  for (const e of SIDES) {
    cane(b, e * .75, 0, 4.3, .17, e > 0 ? 0 : Math.PI); candy(b, [[e * 3.5, -.1, 0], [e * 3.5, 1.6, 0], [e * 3.5, 3.3, 0]], .13, 8, [GREEN, WHITE]);
    b.box(COOKIE, [e * 2.1, 2.45, .05], [3.1, 1.35, .22], [0, 0, e * -.05], { m: 'cookie', snow: .5 }); arrow(b, 0xffe2a0, [e * 2.12, 2.43, .18], 2.6, e, { glow: 1, boost: 1.45 });
    for (let i = 0; i < 9; i++) for (const y of [-.58, .58]) b.sph(FAIRY[i % 5], [e * (.75 + i * .34), 2.45 + y - (i * .34 - 1.35) * .05, .2], .06, [0, 0, 0], { glow: 1, boost: 1.3, lo: 1 });
    icicles(b, [e * .7, 1.78, .05], [e * 3.5, 1.68, .05], 9, .34); b.bulb(WARMS[1], [e * 2.1, 2.45, .4], 0, 3.2); mound(b, e * 3.4, .1, .9, .4, .7); gift(b, e * 1.75, 0, .2, .8, .65, .7, e > 0 ? 0 : 1, e * .3);
  }
  wreath(b, G, [0, 3.1, .1], .62, 0, RED); mound(b, 0, 0, 1.3, .5, .8);
}
