// The Christmas world: its places, what stands in the way, its presents and everything anybody says.
import { PLACES as SIX } from './places.js';
import { MORE_PLACES } from './places2.js';
import { OBSTACLES } from './obstacles.js';
import { MORE } from './obstacles2.js';
import { POWERS, powerShape, treatShape } from './powers.js';
import { endShape } from './ends.js';
import { SONGS } from './songs.js';
import { wayShape } from './way.js';
import { gapShape } from './gap.js';
import { GIANTS } from './giants.js';
import { skyShow } from './sky.js';
import * as words from './words.js';
import { GLUTA } from './gluta.js';
import { FRIENDS } from './friends.js';
const PLACES = [...SIX, ...MORE_PLACES];
const USE = { village: { low: ['gifts', 'drift', 'fence', 'sled'], high: ['garland', 'stockings', 'arch'], tall: ['snowman', 'tree', 'bell', 'postbox'], movers: ['snowball', 'reindeer'] },
  station: { low: ['luggage', 'gifts', 'drift', 'fishbox'], high: ['gate', 'lanterns', 'garland'], tall: ['clock', 'postbox', 'snowman'], movers: ['train', 'reindeer'] },
  market: { low: ['crackers', 'gifts', 'cookies', 'fishbox'], high: ['lanterns', 'ribbon', 'paperchain'], tall: ['mug', 'postbox', 'candle', 'tree'], movers: ['pudding', 'reindeer'] },
  toys: { low: ['drum', 'blocks', 'crackers'], high: ['paperchain', 'ribbon', 'arch'], tall: ['jackbox', 'teddy', 'tower', 'nutcracker'], movers: ['train', 'gingerman'] },
  bay: { low: ['fishbox', 'ice', 'sled', 'drift'], high: ['icicles', 'skis', 'lanterns'], tall: ['crystal', 'snowman', 'bauble'], movers: ['penguin', 'snowball'] },
  cocoa: { low: ['mallow', 'cookies', 'sled'], high: ['spoon', 'arch', 'garland'], tall: ['mug', 'ginger', 'bauble'], movers: ['gingerman', 'pudding'] },
  pass: { low: ['log', 'drift', 'ice', 'sled'], high: ['skis', 'icicles', 'bough'], tall: ['snowman', 'crystal', 'tree'], movers: ['snowball', 'comet'] },
  fireside: { low: ['yarn', 'crackers', 'gifts', 'blocks'], high: ['paperchain', 'stockings', 'ribbon'], tall: ['teddy', 'clock', 'candle', 'jackbox'], movers: ['pudding', 'train'] },
  farm: { low: ['hay', 'log', 'fence', 'drift'], high: ['bough', 'gate', 'garland'], tall: ['snowman', 'postbox', 'tree'], movers: ['reindeer', 'snowball'] },
  roofs: { low: ['chimney', 'gifts', 'drift'], high: ['icicles', 'gate', 'stockings'], tall: ['clock', 'snowman', 'bell'], movers: ['comet', 'reindeer'] },
  garden: { low: ['yarn', 'crackers', 'fence'], high: ['garland', 'lanterns', 'arch'], tall: ['bauble', 'candle', 'bell', 'teddy'], movers: ['pudding', 'penguin'] },
  forest: { low: ['log', 'drift', 'gifts', 'sled'], high: ['bough', 'garland', 'icicles'], tall: ['tree', 'snowman', 'bauble'], movers: ['reindeer', 'snowball'] },
  lake: { low: ['ice', 'drift', 'sled'], high: ['icicles', 'garland', 'ribbon'], tall: ['crystal', 'snowman', 'bauble'], movers: ['penguin', 'snowball'] },
  workshop: { low: ['blocks', 'gifts', 'fence'], high: ['ribbon', 'stockings', 'garland'], tall: ['nutcracker', 'tower', 'bell'], movers: ['train', 'reindeer'] },
  ginger: { low: ['cookies', 'fence', 'gifts'], high: ['arch', 'ribbon', 'stockings'], tall: ['ginger', 'bauble', 'nutcracker'], movers: ['gingerman', 'train'] },
  rainbow: { low: ['gifts', 'cookies', 'blocks'], high: ['ribbon', 'arch'], tall: ['bell', 'bauble', 'tower'], movers: ['comet', 'penguin'] } };
for (const p of PLACES) Object.assign(p, USE[p.id]);
/** Colours and numbers that the shared code asks for. */
const air = {
  /** Puffs at every step, jump and crash. */
  puff: [0xffffff, 0xeaf2ff, 0xd6e4fa],
  /** What Jasmine hides under: its colour and its glow. */
  heap: [0xf1f6ff, 0x9db8e8],
  /** How fast it falls from the sky, on a calm day and in a storm. */
  fall: [1.1, 4],
  /** How much falls where a place doesn't say, and the colour of the air in a storm. */
  flakes: .62, storm: 0xdfe8f6,
  /** The colours that fly when the present of the ending opens. */
  wrap: [0xc4161f, 0xffd24a, 0xffffff],
};
/** The light round the planet on the menu. */
const menu = { sky: [0x0a1a4c, 0x24489a, 0x7a86d0], disc: [0xf4f2ff, [.42, .3, -.86], .07], night: 1, aurora: .7, clouds: .25, fog: 0x5a72b8, near: 14, far: 90, sun: [0xffeedd, 3, [5, 8, 7]], hemi: [0xb4c4ff, 0x6070b0, 1.5], rim: [0xb8d0ff, 1.4], amb: [0xffffff, 1] };
/** Sleigh bells keep the beat, and Santa says ho, ho, ho. */
const sound = { beat({ noise, music, now }, v, at) { noise(v, .11, 7600, 'highpass', now + at, music); noise(v * .5, .06, 5200, 'bandpass', now + at + .02, music); },
  visitor({ jingle, tone, voiceBox }) { for (let i = 0; i < 14; i++) jingle(.16, i * .16); [0, .32, .64].forEach((d, i) => tone('sawtooth', 135 - i * 9, .4, .26, .5 + d, voiceBox(), 105 - i * 6)); } };
/** How fast things come towards him, on top of his own speed. */
const move = { reindeer: 8, penguin: 3, roll: 7, train: 9, hop: 5, comet: 12 };
export default { id: 'christmas', air, menu, sound, songs: SONGS, move, /** What stands in all three lanes when only a bark helps. */ barkRow: 'drift', tune: 'hearth', places: PLACES, obstacles: { ...OBSTACLES, ...MORE }, powers: POWERS, powerShape, treatShape, endShape, wayShape, gapShape, giants: GIANTS, skyShow, words: { ...words, ONLY: { ...words.ONLY, ...FRIENDS, ...GLUTA } } };
