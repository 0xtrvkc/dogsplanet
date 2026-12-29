// The sixteen places of Underfoot, eight by day and eight at night. He runs through them in shuffled order. Each builds three stretches of road (v = 0, 1, 2), z from -15 to 15.
import { DAYS } from './places-day.js';
import { NIGHTS } from './places-night.js';
export const PLACES = DAYS.flatMap((p, i) => [p, NIGHTS[i]]);
