// Lullwood: its places, what stands in the way, its presents, its songs and everything anybody says.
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
  /** Puffs at every step, jump and crash: pollen and petals. */
  puff: [0xfff0b8, 0xffc8dc, 0xd8ffd0],
  /** What Jasmine leaves behind: petals of the tulip. */
  heap: [0xff8aa8, 0x4a1020],
  /** How fast it falls from the sky, on a calm day and in a petal storm. */
  fall: [.35, 4.5],
  /** How much falls where a place doesn't say, and the colour of the air in a petal storm. */
  flakes: .3, storm: 0xe8c4d4,
  /** How far towards the camera there are shadows: under a roof of leaves everybody sees where they stop. */
  shade: 21,
  /** The colours that fly when something opens. */
  wrap: [0xf48aa8, 0xffdc7a, 0x6aa25a],
};
/** The light round the planet on the menu: the hour when a forest closes its eyes. */
const menu = { sky: [0x27306a, 0x7a6ab8, 0xffc4a8], disc: [0xfff4d8, [.42, .26, -.87], .09], night: .6, aurora: 0, clouds: .5, fog: 0xb08ab0, near: 14, far: 90, sun: [0xffe8c8, 3, [5, 8, 7]], hemi: [0xd0ccff, 0x7a8a6a, 1.5], rim: [0xffd8c8, 1.4], amb: [0xffe6a8, 1] };
/** A drop of water that falls into a hollow tree, and a twig. Mr. Heron comes with a splash and a few notes on a harp. */
const sound = {
  beat({ tone, noise, music, now }, v, at) { if (v > .05) { tone('sine', 196, v * 2.3, .16, at, music, 118); tone('sine', 1320, v * .35, .09, at + .02, music, 1980); } else { noise(v * .8, .03, 2600, 'bandpass', now + at, music); tone('triangle', 880, v * .5, .05, at, music, 1100); } },
  visitor({ box, noise }) { noise(.05, .4, 500, 'bandpass'); [0, 4, 7, 11, 14, 19].forEach((s, i) => box(65 + s, .14, 1.4, .15 + i * .13)); [14, 11, 7].forEach((s, i) => box(65 + s, .07, 1.2, 1.1 + i * .2)); },
};
/** Honeycomb instead of dog treats. rock: it rocks instead of turning round, so that you always see the six corners. */
const treat = { name: 'honeycomb', rock: true, loose: 0xffb428, glow: [0xffb040, .2], icon: '<path d="M12.5 8.4L18.2 11.7L18.2 18.3L12.5 21.6L6.8 18.3L6.8 11.7zM24.0 8.4L29.7 11.7L29.7 18.3L24.0 21.6L18.3 18.3L18.3 11.7zM35.5 8.4L41.2 11.7L41.2 18.3L35.5 21.6L29.8 18.3L29.8 11.7z"/>' };
/** How fast things come towards him, on top of his own speed. */
const move = { roll: 7, tortoise: 2, koi: 5, ladybug: 4, caterpillar: 2.5, stilthare: 5.5, walktree: 3, lightfox: 7, bigmoth: 4 };
export default { id: 'lullwood', air, menu, sound, songs: SONGS, treat, move, /** What stands in all three lanes when only a bark helps. */ barkRow: 'toadstools', tune: 'lull', places: PLACES, obstacles: OBSTACLES, powers: POWERS, powerShape, treatShape, endShape, wayShape, gapShape, giants: GIANTS, skyShow, words };
