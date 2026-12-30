// What stands in the way in Head to Toe. low: jump. high: slide. tall: go round. Each fills one lane (about 2.1 m).
// Its height says what to do: low ends below 1.15 m, high and tall reach at least 2.5 m, and nothing ends in between. heights() in test/bot.js checks it.
// bark: a good loud woof clears it. burst: it flies apart, and there are giggles inside. smash: it falls over. run: it leaves by itself.
import { ON_SKIN } from './blocks-skin.js';
import { IN_MOUTH } from './blocks-mouth.js';
import { IN_CHEST } from './blocks-chest.js';
export const OBSTACLES = { ...ON_SKIN, ...IN_MOUTH, ...IN_CHEST };
/** What stands in the way in which place. */
export const USE = {
  hand: { low: ['rings', 'polish', 'mitten'], high: ['cradle', 'measure'], tall: ['thumb', 'glove', 'puppet'], movers: ['bangle', 'goose'] },
  mouth: { low: ['gumwad', 'mints', 'paste'], high: ['floss', 'brushbar'], tall: ['molar', 'pastetube', 'mouthwash'], movers: ['gumball', 'chatter', 'frog'] },
  heart: { low: ['letters', 'cushions', 'chocbox'], high: ['heartstrings', 'drape'], tall: ['jukebox', 'valentine', 'pump'], movers: ['redcell', 'butterfly'] },
};
