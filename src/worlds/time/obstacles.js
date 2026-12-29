// What stands in the way in Time Travel. low: jump. high: slide. tall: go round. Each fills one lane (about 2.1 m), most come in two shapes.
// Its height says what to do: low ends below 1.15 m, high and tall reach at least 2.5 m, and nothing ends in between. heights() in test/bot.js checks it.
// bark: a good loud woof clears it. burst: it flies apart, and there are treats inside. smash: it falls over. run: it leaves by itself.
import { LONG_AGO } from './blocks-past.js';
import { FAR_AHEAD } from './blocks-future.js';
export const OBSTACLES = { ...LONG_AGO, ...FAR_AHEAD };
/** What stands in the way in which age. */
export const USE = {
  dino: { low: ['ammonite', 'bones', 'log'], high: ['ribgate', 'vinebridge'], tall: ['skull', 'cycad', 'geode'], movers: ['boulder', 'trilobite', 'dodo'] },
  pyramid: { low: ['bricks', 'papyrus', 'urns', 'cats'], high: ['sunsail', 'lintel'], tall: ['obelisk', 'mummycase', 'dogstatue'], movers: ['stonewheel', 'mummy', 'boulder'] },
  neon: { low: ['hoverboards', 'cells', 'minibots'], high: ['holosign', 'laserbar'], tall: ['vending', 'holodog', 'charger', 'pod'], movers: ['rover', 'saucer', 'orb'] },
};
