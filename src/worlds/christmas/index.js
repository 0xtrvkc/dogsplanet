// The Christmas world: its places, what stands in the way, its presents and everything anybody says.
import { PLACES as SIX } from './places.js';
import { MORE_PLACES } from './places2.js';
import { OBSTACLES } from './obstacles.js';
import { MORE } from './obstacles2.js';
import { POWERS, powerShape, treatShape } from './powers.js';
import { endShape } from './ends.js';
import * as words from './words.js';
import { GLUTA } from './gluta.js';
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
};
/** How fast things come towards him, on top of his own speed. */
const move = { reindeer: 8, penguin: 3, roll: 7, train: 9, hop: 5, comet: 12 };
export default { id: 'christmas', air, move, tune: 'hearth', places: PLACES, obstacles: { ...OBSTACLES, ...MORE }, powers: POWERS, powerShape, treatShape, endShape, words: { ...words, ONLY: { ...words.ONLY, ...GLUTA } } };
