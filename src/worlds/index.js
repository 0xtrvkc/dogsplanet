// Every world the player can choose. To add one: make a folder like christmas/, and put it in this list.
import christmas from './christmas/index.js';
export const WORLDS = [christmas];
/** Shown on the choosing screen, not playable yet. */
export const SOON = { name: 'More worlds', sub: 'Coming later' };
let id = null; try { id = typeof document === 'undefined' ? self.WORLD_ID : JSON.parse(localStorage.getItem('choky.world')); } catch { /* private mode */ }
/** The world being played now. */
export const WORLD = WORLDS.find(w => w.id === id) || WORLDS[0];
