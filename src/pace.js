// How hard a run is. There is one difficulty for everybody; docs/difficulty.md says why the numbers are what they are.
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), mix = (a, b, k) => a + (b - a) * k, ramp = (d, a, b) => clamp((d - a) / (b - a), 0, 1);
/** d: metres so far. */
export const PACE = {
  speed: d => d < 3255 ? 14.5 + d / 210 : Math.min(38, 30 + (d - 3255) / 450), // metres a second
  gap: d => mix(mix(1, .78, ramp(d, 0, 1800)), .5, ramp(d, 1500, 5200)) * (d > 1200 && d % 700 > 590 ? 1.4 : 1), // seconds between two rows; the last stretch of every 700 metres is for breathing
  fill: d => .62 + .3 * ramp(d, 0, 1800), // how much of a row is blocked
  mover: d => .16 + .14 * ramp(d, 0, 1800), // how often something comes towards him
  turn: d => .8 * ramp(d, 1000, 4500), // how often the safe lane has to change
  act: d => .13 + .25 * ramp(d, 1000, 5000), // how often even the safe lane needs a jump or a slide
  // Lanes that are missing (holes): nothing before metre `first`. d: how far he is.
  gaps: { first: 420, rest: d => mix(330, 130, ramp(d, 500, 5000)), // metres of whole road between two broken stretches
    parts: d => 1 + 2.4 * ramp(d, 500, 4500), // about how many holes one after the other
    two: d => .6 * ramp(d, 1300, 5000), // how often only one lane is left
    middle: d => .3 * ramp(d, 300, 1500), // how often the missing lane is the middle one, so that he can't change his mind
    things: d => .15 + .6 * ramp(d, 900, 4500), // how often something stands in a lane that is left
    breath: d => mix(1.1, .5, ramp(d, 500, 5000)) }, // seconds of whole road between two holes
  presents: d => 7 + 6 * ramp(d, 1200, 5000), // rows between two presents
  dinner: d => .35 - .15 * ramp(d, 1200, 5000), rest: n => 500 + 500 * n, // how likely a present is dinner when a heart is missing, and metres before the next one can be
  ring: n => Math.min(450, 70 + 40 * n + 5 * n * n), // treats for the n-th Zoomies of a run
  // Kindness, the same for everybody: after a bump the next rows are further apart, and a lost heart grows back after running well for a while, each time a while longer.
  calm: 1.35, calmRows: 3, mend: n => 40 + 35 * n,
};
/** What each dog can do when the ring is full. All of them last as long: ABLE seconds. speed: times his usual one. ahead: how many metres in front of him things are cleared. points: for each of them. Points and speed are tuned so that every dog scores about the same; docs/difficulty.md has the measurements. */
export const ABLE = 6;
export const ABILITY = {
  choky: { speed: 1.1, ahead: 6, points: 40 }, // swings his doll: all three lanes, close by
  cony: { speed: 1.1, ahead: 9, points: 40 }, // bounces from lane to lane: over everything, and each landing clears all three lanes
  brown: { speed: 1, ahead: 13, points: 80 }, // lifts a leg: a yellow jet that sweeps over all three lanes
  esper: { speed: 1, ahead: 24, points: 85 }, // as long as the road: his whole lane, and whatever he sweeps across
  tco: { speed: 1.3, ahead: 4, points: 90 }, // never stops drifting from one side to the other: very fast
  jinny: { speed: 1.6, ahead: 0, points: 5, treat: 8 }, // the fastest: steers himself round everything and draws in every treat. He gets so many treats that the things he passes hardly count, and a treat is 8 points instead of 10 while he does it
  jasmine: { speed: 1.15, ahead: 12, points: 55 }, // plays hide and seek: under the snow nothing can touch him, and every time he leaps out, everything close by in all three lanes gets a fright
  murphy: { speed: 1.1, ahead: 22, points: 45 }, // barks at a thundercloud, and it answers: lightning clears all three lanes
  penny: { speed: 1.05, ahead: 12, points: 60 }, // stays at home and rolls along in it: the own lane, wider with every meal, and all three lanes at every new day
  sunny: { speed: 1.15, ahead: 18, points: 45 }, // goes undercover as a mouse
  // the dogs of Gluta Story; src/gluta.js has what they do
  gluta: { speed: 1.1, ahead: 17, points: 45 }, // smiles, and all three lanes step aside
  gollum: { speed: 1.1, ahead: 3.5, points: 5 }, // slides on the tummy: a wide lane, and treats come along
  jumbo: { speed: 1.05, ahead: 14, points: 75 }, // sleeps: every snore clears all three lanes
  nuan: { speed: 1.05, ahead: 25, points: 125 }, // glides on a red carpet: her whole lane, far ahead
  lukchin: { speed: 1.1, ahead: 26, points: 72 }, // bowls meatballs down all three lanes
  garden: { speed: 1.15, ahead: 9, points: 42 }, // cries for joy: everything in all three lanes turns into a heart that flies to her
  sanim: { speed: 1.05, ahead: 24, points: 40 }, // mangoes fall on what is ahead and leave treats
  merle: { speed: 1.15, ahead: 8, points: 45 }, // cats clear all three lanes
  beta: { speed: 1.2, ahead: 4, points: 45 }, // surfs a wave as wide as the road
  nomklong: { speed: 1.15, ahead: 9, points: 42 }, // steals everything in all three lanes from his little bed, with Beta and Sanim after him
};
