// The sixteen ages of Time Travel, eight by day and eight at night, eight long ago and eight far ahead. He runs through them in shuffled order.
import { PAST } from './past.js';
import { FUTURE } from './future.js';
export const PLACES = [...Object.values(PAST).flatMap((p, i) => [p, Object.values(FUTURE)[i]]), ...Object.values(FUTURE).slice(Object.keys(PAST).length)].filter(Boolean);
