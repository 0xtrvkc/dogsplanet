# Themes, places, obstacles and presents

A world is one theme. Christmas is the first, and many more will come. Each world is a folder in `src/worlds/`, and `index.js` in it puts it together.

## A new theme changes everything

**Rule number one comes before all of this: it has to stay fast.** No theme may be heavier than Christmas, and the fiftieth theme may not slow down the start for somebody who plays the first. [performance.md](performance.md) has the limits, the reasons and one command that checks them. Read it before building the first place.

**The rule for the theme itself: when somebody plays a new world, nothing on the screen, in the words or in the sound may come from another theme.** A beach with one Santa hat is not finished. The dogs stay themselves, and the rules of the game stay the same.

| Stays the same in every world | Changes with the theme |
|---|---|
| the dogs, their bodies, characters and voices | everything around them, and what they say about it |
| clothes that are part of a dog, such as Choky's giraffe vest and Cony's piggy vest | clothes from the season: the red hat, Tco's gingerbread bandana |
| lanes, speed, hit rules, hearts, points | what the obstacles are and look like |
| how long a power-up lasts and what it does | what it is, how it looks and its name |
| what an ability clears and for how long | what it is made of, when that comes from the theme |
| rainbow light is good, red light means dodge | the colours of everything else |

This keeps the balance and the scores fair without measuring everything again. If a theme needs a new rule, measure as in [difficulty.md](difficulty.md).

### "Add a new theme" means the same variety as Christmas

Whoever says only "add a new theme" gets all of this, without having to ask for it. The mixing is in the shared code and works by itself, but **only with what the theme brings**. A theme with three places repeats after three places.

| A theme brings | Christmas has | What the game then does by itself |
|---|---|---|
| **16 places** | 16 | deals them like a shuffled pack of cards, remembered between runs. None comes back until all have been |
| **A melody of its own for every place** | 16 melodies, none used twice on the road | changes the music with the place, so songs come in as mixed an order as the places. Two places with the same `tune` would repeat a song |
| **Obstacles for every place** in `USE` | in each place 3 or 4 `low`, 2 or 3 `high`, 3 or 4 `tall` and 2 `movers`, out of 48 kinds | deals them for each place and kind, never the same one twice running |
| **Several shapes of every obstacle** | 94 shapes for those 48 kinds, most often two each | deals the shapes in the same way |

Variety costs memory, because every obstacle shape is prepared at the start and kept. It has to fit under the limits in [performance.md](performance.md#the-limits). If it doesn't, make shapes lighter before leaving any out.

### What copying the folder gives you, and what it doesn't

Copy `christmas/`, change it, and add it to `WORLDS` in `src/worlds/index.js`. The card on the "Choose a world" screen appears by itself. **That alone is not a new theme yet.** Only one world was ever made, so a lot of Christmas is still written into the shared code. The first new world has to move those parts into the world folders, with the Christmas version staying exactly as it is. Before that, the website has to learn to load only the chosen theme: [why, and in which order](performance.md#change-this-before-the-second-theme).

| Part | Where it is now | Comes with the folder? |
|---|---|---|
| Places, road, sky, light, scenery | `places.js`, `places2.js`, `kit.js` | yes |
| Obstacles | `obstacles.js`, `obstacles2.js`, `USE` in `index.js` | yes, but the living and rolling ones use `ANIMALS` and `MOVE` in `src/main.js`: only reindeer and penguins exist |
| Snow on top of scenery and obstacles | the builder adds it unless told otherwise | set `snow: 0` on each place and obstacle in a world without snow |
| How presents and treats look, and their names | `powers.js` | yes |
| What presents do on the screen: antlers in flight, sleigh and reindeer, snow globe | `src/main.js`, `src/props.js`, `src/choky.js` | **no** |
| Lines, names of abilities, "How to play" for each | `words.js`, `gluta.js` | yes, for all dogs |
| Events: Santa flies over, snowstorm, wind, black ice | `src/main.js`, words in `EVENTS` | **only the words** |
| The start of a run: out of the snowy house with a stolen biscuit, chased by penguins | `burstOut` in `src/main.js`, `makeDogHouse` in `src/props.js` | **no** |
| The ten endings: Santa, sleigh, reindeer, penguins, snowball | `src/ends.js` | **only three shapes and the words** |
| The opening story and its pictures | `src/tale.html`, `src/story/`, `tools/story.mjs` | **no**, there is one for the whole game |
| The little planet on the menu | `makePlanet` in `src/props.js` | **no** |
| The red hat on every dog, Tco's bandana | `src/choky.js`, `tools/choky.mjs` | **no** |
| Puffs of snow at every step, jump and crash | `SNOWY` in `src/main.js` | **no** |
| Melodies | `src/tunes.js`, chosen by `tune` | yes, after adding the melodies there |
| Sleigh bells in the rhythm, Santa's bells, soft steps in snow | `src/audio.js` | **no** |
| Picture on the world card | `.w-<id>>i` in `src/style.css`, taken by `tools/story.mjs` | **no** |
| "Always Christmas" and Santa in the description and "How to play" | `src/index.html` | **no** |
| Its own leaderboard | `WORLDS` in `api/scores.js` | **no**, add the id |

### Abilities, dog by dog

Read from the code on 28 December 2026.

| Dog | What a new theme has to change |
|---|---|
| **Jasmine** | **The most.** He dives under the snow, a heap of snow moves along and small heaps stay behind (`heap`, `heaps` and `hideStep` in `src/main.js`), and the words say snow. Every world needs its own hiding place: sand on a beach, leaves in an autumn wood, a pile of blankets at home. How deep he is, when he leaps and what he clears stay the same |
| Brown | the joke about yellow snow, in his words |
| Gluta | "flowers open in the snow", in her words, and the ground they grow from |
| Jinny | nothing of his own. His blue copies and streaks fit everywhere; only look at them against the new ground |
| all the others | only the snow-coloured puffs when things are cleared away (`SNOWY`), which every dog has |

Add a line here for every new ability. An ability that needs something from the theme asks the world for it and never assumes snow.

### Checklist for a new theme

- [ ] **First: performance.** Read the limits in [performance.md](performance.md#the-limits), and run `node tools/dev/budget.mjs phone <id>` after every place, not only at the end

Then decide, in a few lines: what the place is, what the dogs love about it, who gives presents, who chases them at the start, what falls from the sky, and what replaces the red hat.

- [ ] Places: 16, every one new, none a repainted Christmas place
- [ ] Obstacles: as many kinds and shapes as Christmas, low, high, tall and moving ones for every place, and `heights()` and `fairness(300)` find nothing
- [ ] Power-ups: all seven, as a thing and at work, and none made of something that is also an obstacle
- [ ] Treats
- [ ] Events: all four, with their own look, words and sound
- [ ] The start of a run: where he comes out, what he took and who runs after him
- [ ] All ten endings
- [ ] The opening story, and the picture on the world card
- [ ] The little planet on the menu
- [ ] What the dogs wear for the season
- [ ] Jasmine's hiding place, and the other abilities in the table above
- [ ] Puffs, steps, trails and what lies on the ground
- [ ] Words: every list in `words.js` and `gluta.js`, for every dog
- [ ] Music nobody owns, a different melody for each of the 16 places, the instruments, and the sound of steps
- [ ] `src/index.html`: description and "How to play"
- [ ] Leaderboard id in `api/scores.js`
- [ ] Search the new folder for `snow`, `santa`, `christmas`, `penguin`, `reindeer`, `sleigh`. What is left must be there on purpose
- [ ] Look at it with every dog: menu, start, all places, all power-ups, all events, all endings. Then play Christmas once, which must look the same as before
- [ ] **Last: performance again**, now that everything is in. All six checks in [performance.md](performance.md#how-to-check-a-theme), one of them on a real phone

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

`node tools/dev/weigh.mjs phone` lists how heavy each place is. A new one should not be the heaviest. `node tools/dev/budget.mjs phone` says whether everything is within the limits.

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
