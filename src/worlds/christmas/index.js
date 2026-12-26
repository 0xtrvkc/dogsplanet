// The Christmas world: its places, what stands in the way, its presents and everything anybody says.
import { PLACES } from './places.js';
import { OBSTACLES } from './obstacles.js';
import { POWERS, powerShape, treatShape } from './powers.js';
import * as words from './words.js';
const USE = { village: { low: ['gifts', 'drift', 'fence', 'sled'], high: ['garland', 'stockings', 'arch'], tall: ['snowman', 'tree', 'bell'], movers: ['snowball', 'reindeer'] },
  forest: { low: ['log', 'drift', 'gifts', 'sled'], high: ['bough', 'garland', 'icicles'], tall: ['tree', 'snowman', 'bauble'], movers: ['reindeer', 'snowball'] },
  lake: { low: ['ice', 'drift', 'sled'], high: ['icicles', 'garland', 'ribbon'], tall: ['crystal', 'snowman', 'bauble'], movers: ['penguin', 'snowball'] },
  workshop: { low: ['blocks', 'gifts', 'fence'], high: ['ribbon', 'stockings', 'garland'], tall: ['nutcracker', 'tower', 'bell'], movers: ['train', 'reindeer'] },
  ginger: { low: ['cookies', 'fence', 'gifts'], high: ['arch', 'ribbon', 'stockings'], tall: ['ginger', 'bauble', 'nutcracker'], movers: ['gingerman', 'train'] },
  rainbow: { low: ['gifts', 'cookies', 'blocks'], high: ['ribbon', 'arch'], tall: ['bell', 'bauble', 'tower'], movers: ['comet', 'penguin'] } };
for (const p of PLACES) Object.assign(p, USE[p.id]);
export default { id: 'christmas', name: 'Christmas', sub: 'Six snowy places, and it never ends', places: PLACES, obstacles: OBSTACLES, powers: POWERS, powerShape, treatShape, words };
