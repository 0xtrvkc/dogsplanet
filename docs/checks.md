# The checks GitHub runs

Every pull request and every change on `main` is checked by GitHub's computers. **They only report. Nothing is blocked** until the owner decides so, and no player's phone does any of this work.

## On every change: `.github/workflows/check.yml`

| Check | What red means | Try it yourself |
|---|---|---|
| Every name in the code exists | The code uses something that isn't there. This broke the menu once | `npm run names` |
| Nobody has added a finished page | A built page came back into the repository. Take it out with `git rm --cached DogsPlanet.html` | `git ls-files '*.html'` |
| Every world has a whole page to download | The build leaves out a world, or cuts it off | `node tools/release.mjs` |
| The website builds | Vercel would fail too | `node build.mjs --site` |
| The leaderboard works | `api/scores.js` is broken | see the top of `test/scores.mjs` |
| No world is too heavy | A place or an obstacle is over the limits in [performance.md](performance.md#the-limits) | `node tools/dev/budget.mjs phone magic shapes` |
| The menu opens and a run works | An error in the menu or in a run, a blocked star's lane, or an obstacle whose height misleads | `node test/plays.mjs magic` |
| Taps and swipes work | The controls, the pause or a lost picture | `node test/touch.mjs magic phone` |
| Every dog's ability works | An ability doesn't start, ends too soon, no longer clears what it promises, or lets things run into him. While one runs, bumps cost no heart, so nobody would notice in a run | `node test/abilities.mjs magic choky` |
| Light enough for a phone | Too much is drawn in one frame, or memory grows | `node tools/dev/budget.mjs phone magic run` |

**All good** is the answer for all of them together. A rule that protects `main` should ask for that one only.

The list of worlds comes from `src/worlds/list.js`, so a new world is checked without changing anything here.

## The downloads

After a change on `main` has passed everything, GitHub publishes the finished pages as [a release](https://github.com/0xtrvkc/dogsplanet/releases), one page for each world (`tools/release.mjs`). If the pages are the same as before, nothing happens. The links always lead to the newest: `https://github.com/0xtrvkc/dogsplanet/releases/latest/download/DogsPlanet.html`.

- **A bad one got out?** Open an older release on GitHub, press the pencil and tick "Set as the latest release". Then mend `main`.
- **Something has to disappear for good**, such as a dog whose owner objects? Delete the older releases as well, because their pages stay downloadable.
- **Red on `main`?** Then nothing was published, and people still get the version before.

## Every night: `.github/workflows/nightly.yml`

The same for a computer's limits, and with **a new shuffle every night**. Its number is at the top of the log.

## The shuffle

A run is shuffled, so an unchanged world gives other numbers each time. With `SEED=1` in front of a command the shuffle is always the same, and a red mark comes from the change and not from bad luck. A fixed shuffle can hide a problem, which is why the night uses a new one. To play the shuffle of a bad night again: `SEED=<its number> node tools/dev/budget.mjs phone magic run`.

Without `SEED` everything is random, as it is for every player.

## What green doesn't say

- **Not that it is smooth on an iPhone.** Work is counted, not time. Play five minutes on a real one: [performance.md](performance.md#how-to-check-a-theme).
- Not that it looks right. Look at the menu and at a run.
- The load is only looked at now and then during the run, so a short peak can be missed.
- Not checked at all: Safari, sound, endings, and most dogs.
