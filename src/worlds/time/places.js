// The sixteen ages of Time Travel, eight by day and eight at night, eight long ago and eight far ahead. He runs through them in shuffled order.
import { PAST } from './past.js';
import { PAST2 } from './past-more.js';
import { FUTURE } from './future.js';
import { FUTURE2 } from './future-more.js';
const past = [...Object.values(PAST), ...Object.values(PAST2)], ahead = [FUTURE.neon, FUTURE2.moon, FUTURE2.wild, FUTURE2.station, FUTURE2.sky, FUTURE2.sea, FUTURE2.mars, FUTURE2.end];
export const PLACES = past.flatMap((p, i) => [p, ahead[i]]).filter(Boolean);
