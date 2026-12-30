// Magic World: its places, what stands in the way, its presents, its songs and everything anybody says.
import { PLACES } from './places.js';
import { OBSTACLES, USE } from './obstacles.js';
import { POWERS, powerShape, treatShape, BEANS, BEAN_ICON } from './powers.js';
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
  /** Puffs at every step, jump and crash: glowing seeds. */
  puff: [0xfff0c0, 0xc8ffe4, 0xe6d4ff],
  /** The splashes that Jasmine leaves behind as a potion (potion.js), and their glow. */
  heap: [0x36c23e, 0x1c8a2a],
  /** How fast it falls from the sky, on a calm day and in a storm. */
  fall: [.45, 2.6],
  /** How much falls where a place doesn't say, and the colour of the air in a storm. */
  flakes: .35, storm: 0xc8d8a8,
  /** The colours that fly when the trunk of the ending opens. */
  wrap: [0x7a3f5a, 0xffc84a, 0xa892dc],
};
/** The light round the planet on the menu. */
const menu = { sky: [0x0e1640, 0x3f3a86, 0xb878a8], disc: [0xfff2d0, [.42, .3, -.86], .08], night: 1, aurora: .25, clouds: .3, fog: 0x6a5a98, near: 14, far: 90, sun: [0xffe6c4, 3, [5, 8, 7]], hemi: [0xc0b8ff, 0x6a6a90, 1.5], rim: [0xc8c0ff, 1.4], amb: [0xffe6a8, 1] };
/** A hand drum and a wooden block keep the beat. The Moon Hare is a ladder of little bells. */
const sound = {
  beat({ tone, noise, music, now }, v, at) { if (v > .05) { tone('sine', 176, v * 2.6, .13, at, music, 92); noise(v * .7, .05, 520, 'bandpass', now + at, music); } else tone('triangle', 1180, v * .9, .045, at, music, 860); },
  visitor({ box }) { [0, 3, 7, 10, 14, 17, 22].forEach((s, i) => box(70 + s, .15, 1.1, i * .11)); [22, 17, 14].forEach((s, i) => box(70 + s, .08, .9, 1 + i * .16)); },
};
/** Whizbeans: jelly beans in every colour. rock: they rock instead of turning round, so that you always see the bean. loose: the ones that fly off when he bumps into something. */
const treat = { name: 'beans', rock: true, hues: BEANS, bright: 1.15, loose: BEANS, glow: [0xffffff, .03], icon: BEAN_ICON };
/** How fast things come towards him, on top of his own speed. */
const move = { roll: 7, hop: 4.5, comet: 10, teapot: 4, stump: 5, frog: 4.5, whelp: 4.5 };
export default { id: 'magic', air, menu, sound, songs: SONGS, move, /** What stands in all three lanes when only a bark helps. */ barkRow: 'gourds', tune: 'candles', places: PLACES, obstacles: OBSTACLES, powers: POWERS, powerShape, treatShape, treat, endShape, wayShape, gapShape, giants: GIANTS, skyShow, words };
