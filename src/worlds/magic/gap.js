// Where a lane is missing: the paving has dropped out of the world, and the magic that held it glows underneath.
import { pit, edge, PIT } from '../../props.js';
import { STONE, WILD, SLATE } from './kit.js';
export function gapShape(b, G, L) {
  pit(b, L, [0x8a7ea0, 0x5a4a86, 0x4a2a9a, 0x7a3ad8, 0xb070ff], null, { m: 'rock' }); b.box(0x9a5aff, [0, -PIT.deep, -L / 2], [PIT.wide, .04, L], [0, 0, 0], { glow: 1, boost: .7 });
  edge(b, L, 1.3, (x, z, i, e) => { b.box(i % 3 ? STONE : SLATE, [x + e * .1, -.03, z], [.35 + b.r() * .5, .16, .9 + b.r() * .35], [(b.r() - .5) * .12, (b.r() - .5) * .4, e * -b.r() * .16], { m: 'stone' }); });
  for (let z = -2, i = 0; z > -L + 1; z -= 3.6, i++) { const e = i % 2 ? -1 : 1, y = -1.5 - b.r() * 1.2; b.box(STONE, [e * .4, y, z], [.8, .3, .7], [b.r() - .5, b.r() * 3, b.r() - .5], { m: 'stone' }); b.cone(WILD[i % 3], [e * -.7, -PIT.deep + .8, z], .22, 1.6, [0, 0, e * .25], { seg: 5, glow: 1, boost: .9 }); b.bulb(WILD[i % 3], [e * -.6, -PIT.deep + 1.5, z], .04, 2.4); }
}
