// Where the road splits: a signpost with a ship's bell in the middle, and two swordfish who disagree.
import { arrow } from '../../props.js';
import { O, P, SIDES, few, limb, orb, ball, pole, sheet, thrown, cord, TIDE, CORAL, TEAK, BRASS, SAIL, INK, ROPE, DEEP } from './kit.js';
export function wayShape(b) {
  const M = { m: 'candy', jitter: .02 }; pole(b, TEAK, O, [0, 4.4, 0], .19, { end: .15 }); thrown(b, BRASS, [0, 3.0, .32], 1, [[.46, 0], [.38, .14], [.3, .5], [.18, .68], [0, .72]], { m: 'brass', seg: few(14, 22) }); orb(b, INK, [0, 2.98, .32], .1, O, { m: 'iron' }); orb(b, BRASS, [0, 4.5, 0], .24, O, { m: 'brass' });
  for (const e of SIDES) {
    const g = (x, y, z = 0) => [e * x, y, z], c = e < 0 ? 0x4a7a98 : CORAL; limb(b, c, [g(.35, 2.9), g(1.0, 2.86), g(1.8, 2.84), g(2.5, 2.8)], [.16, .5, .46, .2], { n: few(9, 14), seg: few(10, 15), ...M }); limb(b, SAIL, [g(.8, 2.66, .16), g(1.6, 2.62, .2), g(2.3, 2.7, .1)], [.2, .32, .12], { n: 6, seg: 8, ...M }); limb(b, 0xe0d4b8, [g(2.5, 2.84), g(3.1, 2.84), g(3.75, 2.84)], [.12, .07, .02], { n: 5, seg: 7, m: 'glaze' });
    sheet(b, c, [g(.9, 3.2), g(1.0, 4.0), g(1.4, 3.8), g(1.7, 3.2)]); for (const q of SIDES) sheet(b, c, [g(.45, 2.9), g(.1, 2.9 + q * .8, .02), g(-.02, 2.9 + q * .5, .02)]); ball(b, 0xfff8ec, g(2.1, 2.98, .24), .14, O, { m: 'glaze' }); orb(b, INK, g(2.14, 2.98, .36), .07, O, { m: 'glaze' }); b.limb(INK, [g(2.44, 2.72, .2), g(2.2, 2.62, .28), g(2.0, 2.66, .34)], [.018, .03, .018], { n: 5, seg: 4 });
    b.box(TEAK, g(2.2, 1.4, .16), [2.9, 1.04, .12], [0, 0, e * -.04], { m: 'wood' }).box(DEEP, g(2.2, 1.4, .22), [2.66, .82, .1], [0, 0, e * -.04], { m: 'paint' }); arrow(b, 0xffdc8a, g(2.2, 1.4, .34), 2.1, e, { glow: 1, boost: 1.4 }); for (const x of [1.1, 3.3]) { pole(b, TEAK, g(x, 0, .1), g(x, 1.96, .1), .11); b.tor(ROPE, g(x, 1.0, .1), .13, .05, [P / 2, 0, 0], { seg: 10, m: 'knit' }); } b.bulb(0xffd890, g(2.2, 1.4, .8), 0, 3);
  }
}
