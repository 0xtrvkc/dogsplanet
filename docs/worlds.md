# Places, obstacles and presents

A world is a folder in `src/worlds/`. There is one, `christmas`, and `index.js` there puts it together. To make another, copy the folder, change it, and add it to `WORLDS` in `src/worlds/index.js`. It then appears on the "Choose a world" screen. Its picture there comes from `.w-<id>>i` in `src/style.css`, and its scores need its id in `WORLDS` in `api/scores.js`.

## How the road works

- The dog stands still at z = 0 and the world comes towards him. Ahead is negative z.
- Three lanes, −1, 0 and 1, each 2.35 m apart.
- A place lasts 420 metres. Only the place he is in and the next one are kept in memory, so more places don't make the game heavier.
- The order is shuffled. No place comes back until he has been in all of them, even over several runs.

| Number | Christmas place |
|---|---|
| 0 to 5 | village, forest, lake, workshop, ginger, rainbow |
| 6 to 10 | station, market, toys, bay, cocoa |
| 11 to 15 | pass, fireside, farm, roofs, garden |

Use these numbers with `look(8)` in `/?bot` to jump there.

## A place

An entry in `places.js` or `places2.js`:

- `id`, `name`, `sub`: the name and the line under it. `tune`: a melody from `src/tunes.js`
- `sky`, `disc`, `stars`, `night`, `aurora`, `fog`, `near`, `far`: the air
- `sun`, `hemi`, `lamp`, `rim`, `amb`: the light
- `road`, `ground`, `bed`, `vbed`, `wet`, `spark`: what he runs on and what lies beside it
- `build(b, G, v)`: the scenery, for three stretches of 30 metres (`v` is 0, 1 or 2), z from −15 to 15. `kit.js` has houses, trees, lamps, fences and sweets to build with

Then tell `USE` in `index.js` what stands on the road there: some `low`, some `high`, some `tall` and some `movers`. And give it three or more lines in `PLACETALK` in `words.js`.

What makes a place good:

- You know where you are within a second. One big idea, repeated in different sizes.
- One main colour of light, different from its neighbours. Compare it with `node tools/dev/play.mjs` pictures of others.
- Something high, something in the middle and something low on both sides, and an open view in the middle.
- The road stays quieter than the sides. Obstacles, treats and light on the ground must stand out against it.
- Things that hang over the road are at least 8.4 m high (`HANG`), or they hit the camera on a tall phone.

`node tools/dev/weigh.mjs phone` lists how heavy each place is. A new one should not be the heaviest.

## An obstacle

An entry in `obstacles.js` or `obstacles2.js`, with several `shapes` so that it doesn't look the same every time.

| `kind` | How to get past | How it must look |
|---|---|---|
| `low` | jump | lower than about 1.15 m, and clearly something to hop over |
| `high` | slide | hangs, with an open gap under it that you can see from far away |
| `tall` | go round | at least 2.5 m high, wide, no gap below |

**People judge by the height they see.** Something 1.8 m high that can't be jumped feels like a bug, and players said so. Check a new shape from the running camera, not from the side.

- `bark`: what a bark does. `'burst'` leaves treats, `'smash'` breaks it, `'run'` is for animals, which leave by themselves. Things that can be barked at show WOOF!
- `shards`: the colours of the pieces
- `mover`: it comes towards him, and this names the way: `reindeer`, `penguin`, `roll`, `train`, `hop` or `comet`. How fast each goes is in `src/main.js`
- `animal`: it steps aside and is never broken. Nothing in this game hurts an animal

An obstacle fills one lane, about 2.1 m. After adding one, run two checks in `/?bot`: `heights()` lists every shape whose height misleads, and `fairness(300)` finds rows where the star's lane is blocked. Both should find nothing. `zoo(0, ['gifts', 'snowman:1'])` lines obstacles up to look at them; `:1` picks the shape.

## Presents

`powers.js` has the seven presents: scarf (the next bump doesn't count), dinner (all hearts), flight (7 s), sack (treats count double, 12 s), sleigh (through everything, 6 s), magnet (11 s) and globe (slower world, 7 s).

They stand in rainbow light, float and turn. **A present may not be made of anything that is also an obstacle**, because a player who hesitates runs into the next thing. That is why the sleigh is a golden ticket on the road and not a sled.

## Between the obstacles

- **Events**: Santa flies over and drops treats, a snowstorm, wind, black ice. Getting through one gives 250 points.
- **Near miss**: passing close to something gives 25 points times the multiplier.
- **Multiplier**: grows by one for every 25 treats in a row without a bump, up to 5.
