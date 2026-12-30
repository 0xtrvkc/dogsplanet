// Land of Smiles: its places, what stands in the way, its presents, its songs and everything anybody says.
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
  /** Puffs at every step, jump and crash: petals of the golden shower tree. */
  puff: [0xffd23a, 0xffe98a, 0xffb8d0],
  /** What Jasmine leaves behind: rags of the ghost costume. */
  heap: [0xc8404a, 0x2a0a10],
  /** How fast it falls from the sky, on a calm day and in the monsoon. */
  fall: [.6, 13],
  /** How much falls where a place doesn't say, and the colour of the air in the monsoon. */
  flakes: .2, storm: 0x8aa8b0,
  /** The colours that fly when a box opens. */
  wrap: [0xd2352c, 0xffc83a, 0x2a9a6a],
};
/** The light round the planet on the menu: an evening after a hot day. */
const menu = { sky: [0x3a1a5a, 0xc8487a, 0xffb86a], disc: [0xfff0c0, [.42, .22, -.86], .1], night: .55, aurora: 0, clouds: .5, fog: 0xd87a7a, near: 14, far: 90, sun: [0xffe0b0, 3, [5, 8, 7]], hemi: [0xffd0d8, 0x9a6a5a, 1.5], rim: [0xffc0a0, 1.4], amb: [0xffe6a8, 1] };
/** Small finger cymbals say ching and chap, a two-headed drum answers. Uncle Krahang comes with a bicycle bell and a few notes on a bamboo xylophone. */
const sound = {
  beat({ tone, noise, music, now }, v, at) { if (v > .05) { tone('sine', 150, v * 2.5, .14, at, music, 104); noise(v * .5, .04, 700, 'bandpass', now + at, music); tone('triangle', 2350, v * .5, .32, at, music, 2330); } else tone('triangle', 2350, v * .8, .035, at, music, 2280); },
  visitor({ box }) { [0, 2, 4, 7, 9, 12, 14, 16].forEach((s, i) => box(69 + s, .15, .7, i * .1)); [16, 14, 12, 9].forEach((s, i) => box(69 + s, .08, .7, .95 + i * .14)); },
};
/** How fast things come towards him, on top of his own speed. */
const move = { roll: 7, hop: 4, train: 9, comet: 9, tuktuk: 6, krasue: 4, livezebra: 5, catbike: 7, monitor: 4, dancer: 3, calf: 4, hermit: 3, boxer: 4 };
export default { id: 'smiles', air, menu, sound, songs: SONGS, move, /** What stands in all three lanes when only a bark helps. */ barkRow: 'stools', tune: 'sabai', places: PLACES, obstacles: OBSTACLES, powers: POWERS, powerShape, treatShape, endShape, wayShape, gapShape, giants: GIANTS, skyShow, words };
