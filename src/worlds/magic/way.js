// Where the road splits: two brooms that can't agree, tied to an old stone, with runes that glow.
import { arrow } from '../../props.js';
import { P, SIDES, STONE, SLATE, TIMBER, LILAC, WARMS, MOSS, lantern, hatRoof, shroom } from './kit.js';
export function wayShape(b) {
  b.limb(STONE, [[0, -.2, 0], [.08, 1.4, 0], [-.05, 2.7, 0], [0, 3.7, 0]], [.72, .6, .5, .42], { n: 10, seg: 9, m: 'rock', flat: 1 }); hatRoof(b, 0, 3.6, 0, .75, 1.5, LILAC); b.sph(MOSS, [0, .1, .2], [1.1, .35, .8], [0, 0, 0], { m: 'felt' });
  for (const e of SIDES) {
    // the broom: its handle points the way, its twigs are at the stone
    b.limb(TIMBER, [[e * .2, 3.25, .45], [e * 2, 3.32, .5], [e * 3.9, 3.5, .45]], [.075, .07, .055], { n: 10, seg: 7, m: 'wood' }); for (let i = 0; i < 9; i++) b.limb(0xc89a50, [[e * .7, 3.27, .46], [e * .2, 3.25 + Math.cos(i * 2.4) * .16, .5 + Math.sin(i * 2.4) * .14], [e * -.35, 3.25 + Math.cos(i * 2.4) * .26, .52 + Math.sin(i * 2.4) * .2]], [.05, .07, .02], { n: 4, seg: 5, m: 'thatch' }); b.tor(WARMS[2], [e * .66, 3.27, .46], .1, .035, [0, P / 2, 0], { m: 'brass', seg: 10 });
    // and what hangs from it
    for (const x of [1.0, 3.2]) b.cyl(0x3a3044, [e * x, 3.05, .5], .018, .018, .6, [0, 0, 0], { seg: 4, m: 'cloth' }); b.box(SLATE, [e * 2.1, 2.2, .5], [2.9, 1.2, .14], [0, 0, 0], { m: 'stone', snow: 0 }).box(TIMBER, [e * 2.1, 2.2, .46], [3.1, 1.4, .1], [0, 0, 0], { m: 'plank', snow: 0 }); arrow(b, 0x9affd8, [e * 2.1, 2.2, .58], 2.5, e, { glow: 1, boost: 1.4 });
    b.bulb(0x8affd0, [e * 2.1, 2.2, .8], 0, 3); lantern(b, [e * 3.75, 3.4, .45], .2); shroom(b, e * 1.6, .1, .7, .45, LILAC, 1); shroom(b, e * 2.5, -.1, .5, .32, WARMS[0], 1);
  }
}
