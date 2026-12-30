// One question only: does the code use a name that doesn't exist? The build doesn't notice that, and once it broke the menu (22d387e). Not a style check, and it should stay that way.
import globals from 'globals';
// Short names that every browser page happens to have. Left out, so that a forgotten variable called name or event is still found.
const VAGUE = ['close', 'closed', 'event', 'external', 'find', 'focus', 'frames', 'length', 'name', 'open', 'opener', 'origin', 'parent', 'print', 'scroll', 'status', 'stop', 'top'];
const browser = Object.fromEntries(Object.entries(globals.browser).filter(([k]) => !VAGUE.includes(k)));
const rules = { 'no-undef': 'error' }, linterOptions = { reportUnusedDisableDirectives: 'off' };
export default [
  { ignores: ['public/', 'node_modules/', /* these make names of their own inside the page */ 'tools/dev/hitch.mjs', 'tools/dev/sound.mjs'] },
  { files: ['src/**/*.js'], languageOptions: { globals: browser }, linterOptions, rules },
  // the tools and tests run in Node and also hold pieces that run in the page, with the game's own helpers
  { files: ['*.{js,mjs}', 'api/**/*.js', 'tools/**/*.{js,mjs}', 'test/**/*.{js,mjs}'], languageOptions: { globals: { ...browser, ...globals.node, __choky: 'readonly', __st: 'readonly', bot: 'readonly', fairness: 'readonly', heights: 'readonly', look: 'readonly', corner: 'readonly', photo: 'readonly', player: 'readonly', held: 'readonly', card: 'readonly' } }, linterOptions, rules },
];
