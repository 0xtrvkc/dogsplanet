// The islands of Salty Paws. Sixteen in the end, eight by day and eight at night; he runs through them in shuffled order. The table with what makes each of them different is in docs/worlds.md.
import { SHIPS } from './ships.js';
import { ISLES } from './isles.js';
import { NIGHTS } from './nights.js';
const ALL = { ...SHIPS, ...ISLES, ...NIGHTS };
export const PLACES = ['deck', 'ink', 'turtle'].map(id => ALL[id]);
