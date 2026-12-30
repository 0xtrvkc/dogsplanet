// Underfoot: its places, what stands in the way, its presents, its songs and everything anybody says.
import { PLACES } from './places.js';
import { OBSTACLES, USE } from './obstacles.js';
import { POWERS, powerShape, treatShape } from './powers.js';
import { endShape } from './ends.js';
import { SONGS } from './songs.js';
import { wayShape } from './way.js';
import { gapShape } from './gap.js';
import { GIANTS } from './giants.js';
import { skyShow } from './sky.js';
import * as words from './words.js';
for (const p of PLACES) Object.assign(p, USE[p.id]);
for (const o of Object.values(OBSTACLES)) o.snow = 0;
/** Colours and numbers that the shared code asks for. */
const air = {
  /** Puffs at every step, jump and crash: crumbs and dust. */
  puff: [0xf4dfae, 0xe9c07c, 0xffffff],
  /** What Jasmine leaves behind: scraps of the paper bag. */
  heap: [0xc79a62, 0x2a1a0c],
  /** Dust floats. When somebody dusts, it doesn't. */
  fall: [.12, 3.2],
  /** How much falls where a place doesn't say, and the colour of the air when somebody dusts. */
  flakes: .2, storm: 0xd2c4b2,
  /** The colours that fly when something opens. */
  wrap: [0xe0452f, 0xeab02c, 0x2f8f94],
};
/** The light round the planet on the menu: late afternoon, when the sun reaches under the sofa. */
const menu = { sky: [0x2f5a7a, 0xc49a7a, 0xffd89a], disc: [0xfff0c4, [.42, .24, -.87], .1], night: .3, aurora: 0, clouds: .3, fog: 0xc8a078, near: 14, far: 90, sun: [0xffe8c0, 3.1, [5, 8, 7]], hemi: [0xf0e4e0, 0x8a6a4a, 1.5], rim: [0xffe0b0, 1.4], amb: [0xffe8b0, 1] };
/** A ruler twanged at the edge of a table, a spoon on a glass. The Hand comes with a rustle and a doorbell. */
const sound = {
  beat({ tone, noise, music, now }, v, at) { if (v > .05) { tone('triangle', 131, v * 2.6, .11, at, music, 88); noise(v * .5, .025, 1500, 'bandpass', now + at, music); } else { tone('sine', 2090, v * .55, .11, at, music, 2080); tone('triangle', 520, v * .5, .03, at, music, 390); } },
  visitor({ box, noise }) { noise(.09, .3, 3200, 'bandpass'); noise(.07, .25, 2400, 'bandpass'); [16, 12, 16, 12, 19].forEach((s, i) => box(64 + s, .15, 1.1, .3 + i * .19)); },
};
/** Popcorn instead of dog treats. */
const treat = { name: 'popcorn', rock: true, loose: 0xfff1c4, glow: [0xffdc80, .22], icon: '<path d="M10 12.6a4.6 4.6 0 0 1 6.4-5.2a4.6 4.6 0 0 1 7.9.4a4.2 4.2 0 0 1 3 7.4a4.6 4.6 0 0 1-6 5.4a4.4 4.4 0 0 1-7.4-.6a4.4 4.4 0 0 1-3.9-7.4zM30 11a3.4 3.4 0 0 1 5-3a3.4 3.4 0 0 1 5.2 1.6a3.3 3.3 0 0 1 .8 5.6a3.4 3.4 0 0 1-5 2.8a3.4 3.4 0 0 1-5.6-1.6a3.3 3.3 0 0 1-.4-5.4z"/>' };
/** How fast things come towards him, on top of his own speed. */
const move = { roll: 7, hop: 5, robot: 3, spider: 6, woodlouse: 3.5, vacuum: 4, clicker: 6, racer: 9 };
export default { id: 'underfoot', air, menu, sound, songs: SONGS, treat, move, /** What stands in all three lanes when only a bark helps. */ barkRow: 'bunnies', tune: 'small', places: PLACES, obstacles: OBSTACLES, powers: POWERS, powerShape, treatShape, endShape, wayShape, gapShape, giants: GIANTS, skyShow, words };
