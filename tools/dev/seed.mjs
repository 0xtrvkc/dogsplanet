// Dice that always fall the same way, so that two test runs of the same game can be compared: SEED=1 node tools/dev/budget.mjs phone magic
// Only the shuffle of the run uses them (rnd in src/main.js). Seeding all of Math.random doesn't work: the painted pictures use it too, and when those are made depends on the background worker.
/** Gives the page the dice before the game starts. Without SEED everything stays random, as for a player. */
export async function seeded(page, seed = process.env.SEED) {
  if (!seed) return; console.log('shuffle', seed);
  await page.addInitScript(n => { let a = n >>> 0; window.__rnd = () => { a = a + 0x6d2b79f5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }, +seed);
}
