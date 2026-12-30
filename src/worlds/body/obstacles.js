// What stands in the way in Head to Toe. low: jump. high: slide. tall: go round. Each fills one lane (about 2.1 m).
// Its height says what to do: low ends below 1.15 m, high and tall reach at least 2.5 m, and nothing ends in between. heights() in test/bot.js checks it.
// bark: a good loud woof clears it. burst: it flies apart, and there are giggles inside. smash: it falls over. run: it leaves by itself.
import { ON_SKIN } from './blocks-skin.js';
import { IN_MOUTH } from './blocks-mouth.js';
import { IN_CHEST } from './blocks-chest.js';
import { TO_WEAR } from './blocks-wear.js';
import { DEEP } from './blocks-deep.js';
import { IN_HALL } from './blocks-hall.js';
export const OBSTACLES = { ...ON_SKIN, ...IN_MOUTH, ...IN_CHEST, ...TO_WEAR, ...DEEP, ...IN_HALL };
/** What stands in the way in which place. */
export const USE = {
  hand: { low: ['rings', 'polish', 'mitten'], high: ['cradle', 'measure'], tall: ['thumb', 'glove', 'puppet'], movers: ['bangle', 'goose'] },
  mouth: { low: ['gumwad', 'mints', 'paste'], high: ['floss', 'brushbar'], tall: ['molar', 'pastetube', 'mouthwash'], movers: ['gumball', 'chatter', 'frog'] },
  heart: { low: ['letters', 'cushions', 'chocbox'], high: ['heartstrings', 'drape'], tall: ['jukebox', 'valentine', 'pump'], movers: ['redcell', 'butterfly'] },
  hair: { low: ['clips', 'curlers', 'bobbles'], high: ['hairband', 'comb'], tall: ['brush', 'shampoo', 'bun'], movers: ['hairroll', 'butterfly'] },
  nose: { low: ['tissues', 'specscase', 'cottonbuds'], high: ['moustache', 'specs'], tall: ['spray', 'tissuebox', 'thumb'], movers: ['sneeze', 'germ'] },
  ear: { low: ['earbuds', 'cottonbuds', 'letters'], high: ['earring', 'headphones'], tall: ['trumpet', 'speaker', 'puppet'], movers: ['pearl', 'goose'] },
  belly: { low: ['belt', 'zip', 'sockballs'], high: ['waistband', 'measure'], tall: ['scales', 'pear', 'lotion'], movers: ['bubble', 'butterfly'] },
  sock: { low: ['sockballs', 'toes', 'mitten'], high: ['laundry', 'waistband'], tall: ['peg', 'foot', 'glove'], movers: ['germ', 'gumball'] },
  lungs: { low: ['puffs', 'kazoos', 'mints'], high: ['windsock', 'heartstrings'], tall: ['balloonlung', 'fan', 'trumpet'], movers: ['bubble', 'germ'] },
  arm: { low: ['bracelets', 'rings', 'polish'], high: ['watchstrap', 'cradle'], tall: ['lotion', 'plasterarm', 'thumb'], movers: ['goose', 'bangle'] },
  stomach: { low: ['peas', 'toast', 'noodles'], high: ['spaghetti', 'drape'], tall: ['broccoli', 'pepper', 'fizz'], movers: ['pea', 'butterfly', 'frog'] },
  gut: { low: ['loorolls', 'plums', 'peas'], high: ['fold', 'vesselgate'], tall: ['cork', 'yoghurt', 'broccoli'], movers: ['bubble', 'germ'] },
  brain: { low: ['bulbs', 'knots', 'drawers'], high: ['wires', 'heartstrings'], tall: ['cabinet', 'idea', 'maze'], movers: ['spark', 'butterfly'] },
  bones: { low: ['funnybone', 'casts', 'carrots'], high: ['armbones', 'xraysign'], tall: ['skeleton', 'vertebrae', 'crutch'], movers: ['bonehand', 'kneecap'] },
  blood: { low: ['cellstack', 'rafts', 'puffs'], high: ['vesselgate', 'drape'], tall: ['vitamins', 'syrup', 'platelet'], movers: ['redcell', 'germ'] },
  eye: { low: ['filmcans', 'carrots', 'specscase'], high: ['lashes', 'specs'], tall: ['dropper', 'chart', 'projector'], movers: ['glasseye', 'spark'] },
};
