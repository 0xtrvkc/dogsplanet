// Where the road splits: a stem with two great leaves, and every firefly of the wood has sat down on them in the shape of an arrow.
import { arrow } from '../../props.js';
import { SIDES, STEM, FERN, MOSS, LILAC, ROSE, GLOW, few, petal, ring, tulip, toadstool, boulder, dot } from './kit.js';
export function wayShape(b) {
  b.limb(STEM, [[0, -.2, 0], [.14, 1.2, .05], [-.08, 2.4, 0], [0, 3.6, 0]], [.3, .22, .18, .13], { n: few(9, 15), seg: few(7, 11), m: 'leaf' }); tulip(b, [0, 3.5, 0], [0, 1, .25], 1.15, LILAC, .3); boulder(b, .5, 0, .3, .5); boulder(b, -.6, 0, .2, .38); ring(b, petal(.22, .7, .7, .3, .7), MOSS, [0, 0, 0], [0, 1, 0], few(5, 9), 1.1, { m: 'leaf' });
  for (const e of SIDES) {
    b.limb(STEM, [[0, 1.9, 0], [e * .5, 2.35, .05], [e * 1.1, 2.4, .1]], [.13, .1, .07], { n: 6, seg: 6, m: 'leaf' });
    // the leaf: a broad blade with a vein, and its tip points the way
    dot(b, FERN, [e * 2.1, 2.42, .02], [1.75, .74, .1]); b.cone(FERN, [e * 3.75, 2.42, .02], .42, 1.0, [0, 0, -e * Math.PI / 2], { seg: 8, m: 'leaf' }); arrow(b, GLOW, [e * 2.2, 2.42, .14], 2.5, e, { glow: 1, boost: 1.35 });
    for (let i = 0; i < few(4, 8); i++) b.bulb(0xffe27a, [e * (.8 + (i * .77) % 3), 1.5 + (i * 1.13) % 2.1, .35 + (i % 3) * .1], .035, .5); b.bulb(GLOW, [e * 2.2, 2.42, .4], 0, 2.8);
    toadstool(b, e * 1.9, 0, .1, 1.0, ROSE); toadstool(b, e * 2.7, 0, -.1, .7, LILAC, { lean: e * .1 });
  }
}
