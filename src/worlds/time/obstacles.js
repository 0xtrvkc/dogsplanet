// What stands in the way in Time Travel. low: jump. high: slide. tall: go round. Each fills one lane (about 2.1 m), most come in two shapes.
// Its height says what to do: low ends below 1.15 m, high and tall reach at least 2.5 m, and nothing ends in between. heights() in test/bot.js checks it.
// bark: a good loud woof clears it. burst: it flies apart, and there are treats inside. smash: it falls over. run: it leaves by itself.
import { LONG_AGO } from './blocks-past.js';
import { LONG_AGO2 } from './blocks-past-more.js';
import { FAR_AHEAD } from './blocks-future.js';
import { FAR_AHEAD2 } from './blocks-future-more.js';
export const OBSTACLES = { ...LONG_AGO, ...LONG_AGO2, ...FAR_AHEAD, ...FAR_AHEAD2 };
/** What stands in the way in which age. */
export const USE = {
  dino: { low: ['ammonite', 'bones', 'log'], high: ['ribgate', 'vinebridge'], tall: ['skull', 'cycad', 'geode'], movers: ['boulder', 'trilobite', 'dodo'] },
  pyramid: { low: ['bricks', 'papyrus', 'urns', 'cats'], high: ['sunsail', 'lintel'], tall: ['obelisk', 'mummycase', 'dogstatue'], movers: ['stonewheel', 'mummy', 'boulder'] },
  circus: { low: ['laurels', 'bricks', 'urns'], high: ['laurel', 'sunsail'], tall: ['column', 'bust', 'dogstatue'], movers: ['amphora', 'stonewheel'] },
  fjord: { low: ['barrels', 'seachest', 'log'], high: ['fishline', 'hide'], tall: ['dragonprow', 'runestone', 'menhir'], movers: ['boulder', 'dodo'] },
  iceage: { low: ['icefloe', 'bones', 'firepit'], high: ['tusks', 'hide'], tall: ['icepillar', 'geode', 'menhir'], movers: ['mammoth', 'boulder'] },
  cave: { low: ['firepit', 'bones', 'drums'], high: ['hide', 'ribgate'], tall: ['skull', 'geode', 'icepillar'], movers: ['boulder', 'mammoth', 'trilobite'] },
  stones: { low: ['stonering', 'log', 'drums'], high: ['lintel', 'vinebridge'], tall: ['menhir', 'runestone', 'column'], movers: ['stonewheel', 'boulder'] },
  maya: { low: ['maize', 'drums', 'papyrus'], high: ['ballring', 'vinebridge'], tall: ['stele', 'skull', 'cycad'], movers: ['boulder', 'dodo', 'amphora'] },
  neon: { low: ['hoverboards', 'cells', 'minibots'], high: ['holosign', 'laserbar'], tall: ['vending', 'holodog', 'charger', 'pod'], movers: ['rover', 'saucer', 'orb'] },
  sky: { low: ['crates', 'hoverboards', 'solar'], high: ['ticker', 'pipe'], tall: ['bubbletree', 'antenna', 'pod'], movers: ['saucer', 'orb'] },
  mars: { low: ['sprouts', 'solar', 'crates'], high: ['pipe', 'airlock'], tall: ['greenhouse', 'gnome', 'bubbletree'], movers: ['rover', 'meteor'] },
  wild: { low: ['tyres', 'sprouts', 'log'], high: ['vinebridge', 'pipe'], tall: ['traffic', 'cycad', 'charger'], movers: ['rover', 'dodo', 'orb'] },
  sea: { low: ['coral', 'seachest', 'cells'], high: ['pipe', 'fishline'], tall: ['buoy', 'airplant', 'pod'], movers: ['trilobite', 'orb'] },
  moon: { low: ['moonrocks', 'solar', 'cells'], high: ['airlock', 'ticker'], tall: ['bubbletree', 'antenna', 'airplant'], movers: ['meteor', 'rover', 'saucer'] },
  station: { low: ['crates', 'minibots', 'sprouts'], high: ['airlock', 'laserbar', 'holosign'], tall: ['airplant', 'vending', 'holodog'], movers: ['orb', 'rover'] },
  end: { low: ['gears', 'weekdays', 'moonrocks'], high: ['pendulum', 'laserbar'], tall: ['hourglass', 'cuckootower', 'obelisk'], movers: ['cogwheel', 'meteor', 'mummy'] },
};
