// Shapes that only the opening story shows (WORLD=salty node tools/story.mjs --things).
import { O, P, SIDES, few, orb, thrown, limb, write, BRASS, SAIL, INK } from './kit.js';
export const THINGS = {
  /** The plug of the sea on its chain, with a note on it that nobody could read. */
  plug(b) { thrown(b, 0x8a7f86, [0, 0, 0], 1, [[0, 0], [.62, 0], [.78, .2], [.94, .7], [1.02, .74], [1.0, .92], [.36, .96], [.28, 1.1], [0, 1.14]], { m: 'leather', seg: 30 }); b.tor(BRASS, [0, 1.3, 0], .24, .07, O, { seg: 22, m: 'brass' }); for (let i = 0; i < 9; i++) b.tor(i % 2 ? 0x9a7a48 : BRASS, [0, 1.66 + i * .3, 0], .19, .055, [0, i % 2 ? P / 2 : 0, 0], { seg: 18, m: 'brass' }); limb(b, SAIL, [[-.2, 1.2, .2], [-.3, 1.0, .5], [-.32, .84, .78]], [.02, .02, .02], { n: 6, seg: 5, m: 'cloth' }); b.box(SAIL, [-.1, .5, 1.0], [1.0, .56, .05], [-.18, 0, .06], { m: 'paint' }); write(b, 'PLEASE', [-.1, .62, 1.02], .17, 0, INK, { wide: .8 }); write(b, 'DON’T'.replace('’', ''), [-.1, .38, 1.07], .17, 0, INK, { wide: .8 }); },
};
