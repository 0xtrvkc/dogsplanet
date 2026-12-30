// What stands in the way in Salty Paws. low: jump. high: slide. tall: go round. Each fills one lane (about 2.1 m).
// Its height says what to do: low ends below 1.15 m, high and tall reach at least 2.5 m, and nothing ends in between. heights() in test/bot.js checks it.
// bark: a good loud woof clears it. burst: it flies apart, and there are doubloons inside. smash: it falls over. run: it leaves by itself.
import { ON_DECK } from './blocks-deck.js';
import { ON_LAND } from './blocks-land.js';
import { IN_INK } from './blocks-ink.js';
import { ON_SHORE } from './blocks-shore.js';
import { ON_WONDER } from './blocks-wonder.js';
import { ON_NIGHT } from './blocks-night.js';
export const OBSTACLES = { ...ON_DECK, ...ON_LAND, ...IN_INK, ...ON_SHORE, ...ON_WONDER, ...ON_NIGHT };
/** What stands in the way in which place. */
export const USE = {
  deck: { low: ['ropecoil', 'buckets', 'fishcrate'], high: ['signals', 'rolledsail'], tall: ['helm', 'lookout', 'figurehead'], movers: ['cannonball', 'gull'] },
  turtle: { low: ['clams', 'eggs', 'mosslog'], high: ['kelprack', 'hammock'], tall: ['chimney', 'anemone', 'parasol'], movers: ['coconut', 'hermit'] },
  ink: { low: ['inkpots', 'scrolls', 'paperfleet'], high: ['helparm', 'hangmap'], tall: ['divesuit', 'quillpot', 'catalogue'], movers: ['blotter', 'clerk'] },
  harbour: { low: ['bobbins', 'oars', 'ropecoil'], high: ['thankgate', 'signals'], tall: ['stem', 'netloft'], movers: ['netfloat', 'gull'] },
  kites: { low: ['reels', 'hatbox'], high: ['lowkite', 'hammock'], tall: ['nosedive', 'whirler', 'lookout'], movers: ['hatwheel', 'gull'] },
  cork: { low: ['corks', 'sixpack', 'buckets'], high: ['pressbar', 'hangmap'], tall: ['hogshead', 'salesign'], movers: ['runcork', 'clerk'] },
  salt: { low: ['rakes', 'saltsacks', 'eggs'], high: ['floodgate', 'kelprack'], tall: ['saltdog', 'shaker', 'parasol'], movers: ['saltpan', 'hermit'] },
  flute: { low: ['reedpipes', 'splinters', 'scrolls'], high: ['windharp'], tall: ['conch', 'quartet'], movers: ['humball', 'seahorse'] },
  plug: { low: ['starpile', 'clams'], high: ['ribs', 'kelprack'], tall: ['lostboot', 'periscope', 'divesuit'], movers: ['netfloat', 'seahorse'] },
  moon: { low: ['drumpots', 'spoons', 'fishcrate'], high: ['panrack', 'hammock'], tall: ['bigpan', 'pottower'], movers: ['rollinglid', 'gull'] },
  fog: { low: ['wicks', 'mosslog', 'ropecoil'], high: ['foghorns', 'signals'], tall: ['weelight', 'tidebell'], movers: ['cannonball', 'gull'] },
  reef: { low: ['thinkers', 'clams'], high: ['lacegate', 'helparm'], tall: ['organsponge', 'anemone', 'chimney'], movers: ['bigpearl', 'seahorse'] },
  ladle: { low: ['dumpling', 'soyboats', 'spoons'], high: ['curtainrod'], tall: ['bowlstack', 'peppermill'], movers: ['lotuswheel', 'hermit'] },
  elmo: { low: ['pulleys', 'buckets'], high: ['stormyard', 'rolledsail'], tall: ['capstan', 'grumble', 'helm'], movers: ['ballfire', 'gull'] },
  wreck: { low: ['icedfish', 'cardbarrel'], high: ['icebeard', 'rolledsail'], tall: ['cowlvent', 'icedbell', 'figurehead'], movers: ['rumbarrel', 'clerk'] },
  drop: { low: ['bottlerow', 'paperfleet', 'starpile'], high: ['dropgate'], tall: ['tearjar', 'pearlpile', 'quillpot'], movers: ['bigpearl', 'seahorse'] },
};
