// Salty Paws: its islands, what stands in the way, its presents, its songs and everything anybody says.
import { PLACES } from './places.js';
import { OBSTACLES, USE } from './obstacles.js';
import { POWERS, powerShape, treatShape } from './powers.js';
import { endShape } from './ends.js';
import { SONGS } from './songs.js';
import { wayShape } from './way.js';
import { gapShape } from './gap.js';
import { GIANTS } from './giants.js';
import { skyShow } from './sky.js';
import { THINGS } from './things.js';
import * as words from './words.js';
for (const p of PLACES) Object.assign(p, USE[p.id]);
for (const o of Object.values(OBSTACLES)) o.snow = 0;
/** Colours and numbers that the shared code asks for. */
const air = {
  /** Puffs at every step, jump and crash: spray. */
  puff: [0xe8f4f0, 0xb8dcdc, 0xffffff],
  /** What Jasmine leaves behind: sand. */
  heap: [0xd8b47c, 0x9a7a50],
  /** Spray falls slowly, and in a squall it comes from the side. */
  fall: [.3, 5.2],
  /** How much floats where a place doesn't say, and the colour of the air in a squall. */
  flakes: .12, /** How far behind him shadows are drawn. */ shade: 24, storm: 0x8aa4ac,
  /** The colours that fly when something opens. */
  wrap: [0xe88a5a, 0x4fa8a4, 0xf0d070],
};
/** The light round the planet on the menu: early morning, and the tide is with us. */
const menu = { sky: [0x2f7290, 0x8ac0bc, 0xfae0b0], disc: [0xfff2cc, [.42, .22, -.88], .09], night: 0, aurora: 0, clouds: .45, fog: 0xb8d0c0, near: 14, far: 90, sun: [0xfff0d8, 3, [5, 8, 7]], hemi: [0xd8f0f0, 0x6a6048, 1.5], rim: [0xffeccc, 1.4], amb: [0xf0f4ec, 1] };
/** Heave on the strong beat with a boot on the boards, ho in between with a hand on a barrel. Auntie Pouch rings the ship's bell twice. */
const sound = {
  beat({ tone, noise, music, now }, v, at) { if (v > .05) { tone('triangle', 96, v * 2.6, .14, at, music, 52); noise(v * .3, .05, 380, 'lowpass', now + at, music); } else { tone('triangle', 210, v * 1.1, .06, at, music, 140); noise(v * .22, .09, 2600, 'bandpass', now + at, music); } },
  visitor({ box, noise }) { noise(.05, .5, 700, 'bandpass'); [[86, 0], [86, .16], [81, .5], [86, .66]].forEach(([n, t]) => box(n, .15, 1.5, .1 + t)); },
};
/** Doubloons, struck with a paw. */
const treat = { name: 'doubloons', rock: true, glow: [0xffb830, .2], icon: `<path fill-rule="evenodd" d="${[[14, 14, 11], [37, 13, 9]].map(([x, y, r]) => { const dot = (u, v, s) => `M${(x + u * r - s * r).toFixed(1)} ${(y + v * r).toFixed(1)}a${(s * r).toFixed(1)} ${(s * r).toFixed(1)} 0 1 0 ${(2 * s * r).toFixed(1)} 0a${(s * r).toFixed(1)} ${(s * r).toFixed(1)} 0 1 0 ${(-2 * s * r).toFixed(1)} 0Z`; return dot(0, 0, 1) + dot(0, .24, .3) + dot(-.5, -.1, .14) + dot(-.2, -.42, .15) + dot(.2, -.42, .15) + dot(.5, -.1, .14); }).join('')}"/>` };
/** How fast things come towards him, on top of his own speed. */
const move = { roll: 7, gull: 5, hermit: 4, clerk: 4.5, seahorse: 4.5 };
export default { id: 'salty', air, menu, sound, songs: SONGS, treat, move, /** What stands in all three lanes when only a bark helps. */ barkRow: 'ropecoil', tune: 'plug', places: PLACES, obstacles: OBSTACLES, powers: POWERS, powerShape, treatShape, endShape, wayShape, gapShape, giants: GIANTS, skyShow, words, /** Only for the pictures of the opening story. */ things: THINGS };
