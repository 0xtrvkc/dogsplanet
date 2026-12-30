// Head to Toe: its places, what stands in the way, its presents, its songs and everything anybody says.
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
  /** Puffs at every step, jump and crash: talcum. */
  puff: [0xf4e8dc, 0xe8ccb8, 0xffffff],
  /** What Jasmine leaves behind: fluff. */
  heap: [0x8a9cbc, 0x4a5878],
  /** Fluff floats. In a sneeze it doesn't. */
  fall: [.14, 3.8],
  /** How much floats where a place doesn't say, and the colour of the air in a sneeze. */
  flakes: .14, /** How far behind him shadows are drawn: under a roof the edge would show. */ shade: 21, storm: 0xc4d4dc,
  /** The colours that fly when something opens. */
  wrap: [0xe8788c, 0x5fb0a8, 0xf0c860],
};
/** The light round the planet on the menu: a warm evening, just after the bath. */
const menu = { sky: [0x8a5a86, 0xe09a90, 0xffd8b0], disc: [0xfff0d0, [.42, .24, -.87], .1], night: .1, aurora: 0, clouds: .3, fog: 0xe0a898, near: 14, far: 90, sun: [0xffecd4, 3, [5, 8, 7]], hemi: [0xf4e0e4, 0x8a5a54, 1.5], rim: [0xffd8c0, 1.4], amb: [0xffe4d0, 1] };
/** A heart: lub on the strong beat, dub just after it, and a brush in between. Uncle Floss comes with a flutter and four bright teeth. */
const sound = {
  beat({ tone, noise, music, now }, v, at) { if (v > .05) { tone('sine', 78, v * 3.4, .16, at, music, 44); tone('sine', 66, v * 2.4, .14, at + .17, music, 40); noise(v * .16, .03, 260, 'lowpass', now + at, music); } else { noise(v * .26, .05, 5200, 'bandpass', now + at, music); tone('sine', 72, v * 1.5, .1, at, music, 46); } },
  visitor({ box, noise }) { for (let i = 0; i < 9; i++) noise(.035, .05, 900 + (i % 2) * 500, 'bandpass'); [72, 76, 79, 88].forEach((n, i) => box(n, .15, 1.3, .2 + i * .13)); },
};
/** Giggles: small golden laughs that got away. */
const treat = { name: 'giggles', rock: true, loose: 0xffd45a, glow: [0xffd870, .24], icon: `<path fill-rule="evenodd" d="${[[15, 14, 10], [36, 12, 9]].map(([x, y, r]) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z` + [-1, 1].map(e => `M${x + e * r * .36 - 1.4} ${y - r * .22}a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0Z`).join('') + `M${x - r * .52} ${y + r * .2}a${r * .52} ${r * .52} 0 0 0 ${r * 1.04} 0Z`).join('')}"/>` };
/** How fast things come towards him, on top of his own speed. */
const move = { roll: 7, comet: 8, hop: 5, goose: 5.5, chatter: 4.5, frog: 4, butterfly: 5, germ: 5, bonehand: 4.5 };
export default { id: 'body', air, menu, sound, songs: SONGS, treat, move, /** What stands in all three lanes when only a bark helps. */ barkRow: 'cushions', tune: 'toes', places: PLACES, obstacles: OBSTACLES, powers: POWERS, powerShape, treatShape, endShape, wayShape, gapShape, giants: GIANTS, skyShow, words };
