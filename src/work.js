// Starts the background worker, which shapes the obstacles once and every place when it is asked for. Where a page may not have one, the same work is done here in small turns.
import code from 'worker:./worker.js';
import { PHONE } from './builder.js';
import { PLACES, prepMap } from './place.js';
import { SHAPES, prepObstacle } from './thing.js';
import { WORLD } from './worlds/index.js';
/** Every obstacle is there. */
let all; export const built = new Promise(r => all = r);
const asked = {}, queue = []; let rush = true, idle = true, w = null, said = false; const pause = ms => new Promise(r => setTimeout(r, ms));
/** One stretch of a place has arrived. If nobody waits for that place any more it is let go. */
function arrived(k, v, d) { const a = asked[k]; if (!a) return; prepMap(PLACES[k], v, d); if (!--a.left) { rush = false; a.done(); } }
async function unload() { if (!idle) return; idle = false; while (queue.length) { const { kind, id, v, d } = queue.shift(); if (kind === 'map') arrived(id, v, d); else if (kind === 'thing') prepObstacle(id, v, d); else if (kind === 'done') all(); if (!rush) await pause(12); } idle = true; }
async function stretches(k) { for (let v = 0; v < 3; v++) { arrived(k, v); await pause(40); } }
/** Has place k shaped. The promise ends when all of it is here. */
export function askPlace(k) { if (asked[k]) return asked[k].p; const a = asked[k] = { left: 3 }; a.p = new Promise(r => a.done = r); if (w) w.postMessage(k); else if (said) stretches(k); return a.p; }
export const forgetPlace = k => { delete asked[k]; };
const plain = async () => { if (said) return; said = true; w?.terminate(); w = null; for (const k in asked) { asked[k].left = 3; await stretches(+k); } for (const id in SHAPES) for (let v = 0; v < SHAPES[id]; v++) { prepObstacle(id, v); await pause(20); } all(); };
// A plain worker, not a module: inside a sandboxed frame, such as a claude.ai page, the browser refuses to start a module from a blob, and then every new place would stall the game.
try {
  w = new Worker(URL.createObjectURL(new Blob([`self.PHONE=${PHONE};self.WORLD_ID=${JSON.stringify(WORLD.id)};`, code], { type: 'text/javascript' })));
  w.onmessage = e => { if (e.data.kind === 'hello') { said = true; return; } queue.push(e.data); unload(); };
  w.onerror = e => { e.preventDefault?.(); plain(); }; setTimeout(plain, 6000);
} catch { w = null; setTimeout(plain); }
