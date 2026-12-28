// The world being played. Each page holds one world only, so a new one costs nobody anything until they choose it: build.mjs makes a page for each entry of list.js and swaps these imports.
import theme from './christmas/index.js';
export { WORLDS, SOON } from './list.js';
export const WORLD = theme;
