// Time Travel: its places, what stands in the way, its presents, its songs and everything anybody says.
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
  /** Puffs at every step, jump and crash: dust of all ages. */
  puff: [0xe8d4a8, 0xc8b088, 0xfff4dc],
  /** What Jasmine leaves behind: bits of the egg. */
  heap: [0xe4d8b0, 0x2a3a34],
  /** Seconds float. In a time storm they don't. */
  fall: [.16, 3.4],
  /** How much falls where a place doesn't say, and the colour of the air in a time storm. */
  flakes: .2, storm: 0xb8b4c8,
  /** The colours that fly when something opens. */
  wrap: [0xe0a848, 0x3f8fa0, 0xd86a4a],
};
/** The light round the planet on the menu: the hour between yesterday and tomorrow. */
const menu = { sky: [0x1f4a66, 0x7a8a9a, 0xf0c48a], disc: [0xffe8b8, [.42, .24, -.87], .1], night: .3, aurora: 0, clouds: .3, fog: 0xa89a90, near: 14, far: 90, sun: [0xffe6bc, 3, [5, 8, 7]], hemi: [0xdce4ec, 0x6a5a4a, 1.5], rim: [0xffe0b0, 1.4], amb: [0xffe8b0, 1] };
/** Tick on the strong beat, tock on the weak ones. Aunt Tock comes with a whirr and strikes four. */
const sound = {
  beat({ tone, noise, music, now }, v, at) { if (v > .05) { tone('square', 1180, v * .32, .03, at, music, 900); tone('triangle', 98, v * 2.4, .12, at, music, 70); noise(v * .35, .02, 3400, 'bandpass', now + at, music); } else { tone('square', 820, v * .3, .03, at, music, 640); noise(v * .3, .018, 2300, 'bandpass', now + at, music); } },
  visitor({ box, noise }) { for (let i = 0; i < 6; i++) noise(.05, .04, 2600 + i * 200, 'bandpass'); [64, 60, 62, 55].forEach((n, i) => box(n + 12, .16, 1.6, .25 + i * .26)); },
};
/** Cookies shaped like cogs, from the tin of the great clock. */
const treat = { name: 'cog cookies', rock: true, loose: 0xdf9c48, glow: [0xffd070, .22], icon: `<path fill-rule="evenodd" d="${[[16, 13, 9.4], [35, 13, 9.4]].map(([x, y, r]) => 'M' + Array.from({ length: 32 }, (_, i) => { const a = (Math.floor(i / 4) + [-.27, -.17, .17, .27][i % 4]) / 8 * 2 * Math.PI, q = i % 4 % 3 ? r : r * .78; return (x + Math.cos(a) * q).toFixed(1) + ' ' + (y + Math.sin(a) * q).toFixed(1); }).join('L') + `ZM${x - 2.6} ${y}a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0Z`).join('')}"/>` };
/** How fast things come towards him, on top of his own speed. */
const move = { roll: 7, comet: 8, mammoth: 5, trilobite: 4, dodo: 5, mummy: 3, rover: 4.5, saucer: 6 };
export default { id: 'time', air, menu, sound, songs: SONGS, treat, move, /** What stands in all three lanes when only a bark helps. */ barkRow: 'cats', tune: 'tock', places: PLACES, obstacles: OBSTACLES, powers: POWERS, powerShape, treatShape, endShape, wayShape, gapShape, giants: GIANTS, skyShow, words };
