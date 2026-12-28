// For everything that builds or opens the game: which worlds there are, and how one of them gets into a page.
import { resolve } from 'node:path'; import { WORLDS } from '../src/worlds/list.js';
export { WORLDS };
/** The shared code imports the Christmas files; this puts the ones of another world in their place. */
export const swap = id => ({ name: 'world', setup(b) { b.onResolve({ filter: /^\.\/christmas\// }, a => id !== 'christmas' && /src[\\/]worlds$/.test(a.resolveDir) ? { path: resolve(a.resolveDir, a.path.replace('christmas', id)) } : undefined); } });
/** The built page of a world. The picture tools take the world from WORLD, such as WORLD=magic. */
export const page = (id = process.env.WORLD || 'christmas') => { const w = WORLDS.find(w => w.id === id); if (!w) { console.error(`There is no world called ${id}`); process.exit(2); } return w.file; };
