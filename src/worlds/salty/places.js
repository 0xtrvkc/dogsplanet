// The islands of Salty Paws: sixteen, eight by day and eight at night, and he runs through them in shuffled order. The table with what makes each of them different is in docs/worlds.md.
import { SHIPS } from './ships.js';
import { ISLES } from './isles.js';
import { NIGHTS } from './nights.js';
import { SHORES } from './shores.js';
import { WONDERS } from './wonders.js';
import { MORENIGHTS } from './nights-more.js';
import { FARNIGHTS } from './nights-far.js';
const ALL = { ...SHIPS, ...ISLES, ...NIGHTS, ...SHORES, ...WONDERS, ...MORENIGHTS, ...FARNIGHTS };
export const PLACES = ['deck', 'ink', 'turtle', 'moon', 'harbour', 'fog', 'flute', 'reef', 'plug', 'ladle', 'kites', 'elmo', 'cork', 'wreck', 'salt', 'drop'].map(id => ALL[id]);
