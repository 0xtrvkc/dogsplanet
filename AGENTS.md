# Working on Dog's Planet

For anybody who changes this game, with or without AI. Read this first, then the guide for what you are changing.

The game is an endless runner in one page: three.js, no framework, no pictures or sounds loaded from elsewhere. Everything on screen is built by code, and every sound is made by code. It has to run smoothly on an iPhone 15 and look its best on a computer.

## Guides

| You want to | Read |
|---|---|
| add a dog, change how one looks, or keep only your own dogs | [docs/dogs.md](docs/dogs.md) |
| make or change what a dog does when the ring is full | [docs/abilities.md](docs/abilities.md) |
| change how hard a run is, or balance the dogs | [docs/difficulty.md](docs/difficulty.md) |
| **add a theme (a world)**: everything has to follow it | [docs/worlds.md, "A new theme changes everything"](docs/worlds.md#a-new-theme-changes-everything) |
| add a place, an obstacle or a present | [docs/worlds.md](docs/worlds.md) |
| change lines, the opening story, endings, music or sounds | [docs/words.md](docs/words.md) |
| switch on the shared scores | [docs/leaderboard.md](docs/leaderboard.md) |
| **keep it fast**: read this before adding anything that is drawn | [docs/performance.md](docs/performance.md) |
| know what GitHub checks by itself, and what a red mark means | [docs/checks.md](docs/checks.md) |
| know why something is the way it is | [docs/decisions.md](docs/decisions.md) |

## Map

| File | What it is |
|---|---|
| `DogsPlanet.html`, `MagicWorld.html`, `LandOfSmiles.html`, `Lullwood.html`, `Underfoot.html`, `TimeTravel.html`, `HeadToToe.html`, `SaltyPaws.html` | the whole game in one file, one for each world, written by the build. They are not in the repository: GitHub publishes them as [downloads](docs/checks.md#the-downloads) |
| `src/main.js` | the run, the camera, the menu |
| `src/choky.js` | `DOGS`: every dog, the fur, the eyes, all poses. `PACKS`: the sections of the picker |
| `src/fork.js` | the corner where the road splits: turns the world round the dog |
| `src/gaps.js` | holes: where a lane is missing. What they look like is in each world's `gap.js` |
| `src/giant.js` | something enormous on the horizon of every place. The shapes are in each world's `giants.js` |
| `src/pace.js` | speed, spacing, hearts, and `ABILITY`: numbers for each dog |
| `src/gluta.js` | abilities that live in one place each (`SHOWS`) |
| `src/friends.js` | the abilities of Murphy, Penny and Sunny, in the same form |
| `src/ends.js` | the ten endings |
| `src/audio.js`, `src/tunes.js` | sounds and melodies |
| `src/tale.html`, `src/tale.js`, `src/story/` | the opening story of Christmas, the script that plays every world's story, and its pictures. Land of Smiles, Lullwood, Underfoot, Time Travel, Head to Toe and Salty Paws have their own `tale.html` and `story/` in their folders |
| `src/worlds/list.js` | which worlds there are |
| `src/worlds/christmas/`, `src/worlds/magic/`, `src/worlds/smiles/`, `src/worlds/lullwood/`, `src/worlds/underfoot/`, `src/worlds/time/`, `src/worlds/body/`, `src/worlds/salty/` | a folder for each theme: places, obstacles, presents, cast, clothes, songs, words |
| `src/pack/`, `src/gluta/` | sculpted bodies, written by `tools/choky.mjs` |
| `tools/` | sculpting (`choky.mjs`, `gluta.mjs`, and `friends.mjs` for Murphy, Penny and Sunny), story pictures, icons. `tools/dev/`: pictures and measurements |
| `test/bot.js` | players and cameras for testing, loaded at `/?bot` |
| `test/abilities.mjs` | does every dog's ability do its job? |
| `test/touch.mjs` | real taps and swipes, and a phone that loses the picture |
| `test/plays.mjs` | menu, a run, a free lane and honest heights, in one go |
| `api/scores.js` | the leaderboard, on Vercel |

## Commands

```
npm ci
npm run build                          # writes DogsPlanet.html, MagicWorld.html, LandOfSmiles.html, Lullwood.html, Underfoot.html, TimeTravel.html, HeadToToe.html and SaltyPaws.html
npm run names                          # does the code use a name that doesn't exist?
npm run dev                            # http://localhost:5187, add /?bot for the test helpers
node build.mjs --site                  # writes public/, what Vercel serves
node tools/dev/budget.mjs phone magic  # is this world light enough? (build first)
node tools/dev/reuse.mjs magic         # does this world use models of an older one?
node tools/dev/looks.mjs magic         # calm, different, half at night? Makes a sheet of all places
node tools/choky.mjs mochi             # sculpts one dog
node tools/story.mjs --cast mochi      # his pictures for the menu and the story (build before and after)
node tools/dev/photos.mjs mochi out.png   # eight portraits (build first)
node test/touch.mjs magic phone         # do taps and swipes work, and does a lost picture come back? (build first)
node test/abilities.mjs magic choky    # does his ability do its job? Without a name: every dog (build first)
node test/plays.mjs magic              # menu, run, fairness and heights (build first)
WORLD=magic node tools/dev/play.mjs    # the picture tools show Christmas unless WORLD names another world
```

The tools that take pictures need Playwright and a Chromium. If they aren't there: `npm install --no-save playwright && npx playwright install chromium`.

## Rules

1. **Performance comes first, before every picture, effect and theme.** It must not get slower. Nothing is made during a run: what a dog needs is prepared while he is chosen in the menu. An ability may not draw slower than plain running. A new theme stays within the limits in [docs/performance.md](docs/performance.md), and nobody raises a limit to make something fit.
2. **Never commit photos of dogs or people, tokens or passwords.** This repository is public.
3. **Never commit the built pages** (`DogsPlanet.html` and the others). Build them to test, and leave them out: `.gitignore` does that. After a change on `main`, GitHub publishes them by itself. If a merge says that one of them was deleted on one side and changed on the other, delete it: `git rm DogsPlanet.html`.
4. **What looks jumpable must be jumpable**, and the star's lane must always be safe.
5. **A present must never look like an obstacle.** Rainbow light is always good, red light always means dodge.
6. **One difficulty for everybody.** Every dog should score about the same.
7. **Look at it.** Take pictures of the menu and of a run after every change, not only of the part you changed. A change to the dogs once broke the menu while the run was fine.
8. The Gluta Story dogs are real and belong to other people. Read [their part of docs/dogs.md](docs/dogs.md#the-gluta-story-section) first. Leave them out of anything new you publish.
9. **A theme covers everything**: places, obstacles, power-ups, events, the giants on the horizon, what happens in the sky at round scores, the start of a run, the opening story, endings, clothes, abilities, words and sound. **Never use an old model in a new theme**, also not in another colour, size or name: `node tools/dev/reuse.mjs <world>` finds them. Go through [the checklist](docs/worlds.md#checklist-for-a-new-theme).
10. **The sixteen places of a new theme are calm to look at, all different, and eight of them are at night and eight by day.** `node tools/dev/looks.mjs <world>` checks it: [the three rules](docs/worlds.md#calm-to-look-at-all-different-half-night-and-half-day).
11. Anything new that belongs to a theme goes into the world folder, not into the shared code.
12. Say `he` or `she` the way the owner does.

## Before you say it is done

- `npm run build` and `node build.mjs --site` both work
- `npm run names` finds nothing
- the menu opens and the changed dog can be chosen, with no error in the console
- in `/?bot`: `bot({ max: 200 })` runs through, and `fairness(300)` finds no blocked safe lane, and after changing obstacles `heights()` lists nothing. `node test/plays.mjs <world>` does all three
- after changing a dog or an ability: `node test/abilities.mjs` finds nothing `BAD`
- after changing the controls, the pause or the start of the game: `node test/touch.mjs` finds nothing `BAD`
- if points, speed or obstacles changed: the comparison in [docs/difficulty.md](docs/difficulty.md)
- after changing anything that is drawn: `node tools/dev/budget.mjs phone` and `desk` find nothing over the limit
- pictures of what changed, looked at by you
- say plainly what you did not check. Simulated players and a computer's Chromium are not a real iPhone
