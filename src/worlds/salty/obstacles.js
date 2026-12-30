// What stands in the way in Salty Paws. low: jump. high: slide. tall: go round. Each fills one lane (about 2.1 m).
// Its height says what to do: low ends below 1.15 m, high and tall reach at least 2.5 m, and nothing ends in between. heights() in test/bot.js checks it.
// bark: a good loud woof clears it. burst: it flies apart, and there are doubloons inside. smash: it falls over. run: it leaves by itself.
import { ON_DECK } from './blocks-deck.js';
import { ON_LAND } from './blocks-land.js';
import { IN_INK } from './blocks-ink.js';
export const OBSTACLES = { ...ON_DECK, ...ON_LAND, ...IN_INK };
/** What stands in the way in which place. */
export const USE = {
  deck: { low: ['ropecoil', 'buckets', 'fishcrate'], high: ['signals', 'rolledsail'], tall: ['helm', 'lookout', 'figurehead'], movers: ['cannonball', 'gull'] },
  turtle: { low: ['clams', 'eggs', 'mosslog'], high: ['kelprack', 'hammock'], tall: ['chimney', 'anemone', 'parasol'], movers: ['coconut', 'hermit'] },
  ink: { low: ['inkpots', 'scrolls', 'paperfleet'], high: ['helparm', 'hangmap'], tall: ['divesuit', 'quillpot', 'catalogue'], movers: ['blotter', 'clerk'] },
};
