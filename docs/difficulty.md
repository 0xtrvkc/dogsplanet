# How hard a run is

There is one difficulty for everybody. It should be easy to enjoy, not end quickly, and still not go on forever. All its numbers are in `src/pace.js`.

## Why the first version never ended

- Speed and spacing stopped changing after about 3,000 metres, so the game asked for nothing new after that.
- The star always showed a lane that needed no move at all.
- 70 treats filled the ring, and a full ring cancels a hit, every time.
- A dinner gave back all hearts, often.

A game whose chance of failing stays the same can go on for any length of time. Isaksen and others show this for Flappy Bird: scores only stay in bounds when the chance of failing grows as you go ([paper](http://www.nealen.net/papers/08030128.pdf)). The same paper predicts difficulty with a simulated player who makes human mistakes, which is how these numbers were tuned.

## What the research says

- Runners should be easy to learn and short to play, usually [under three to five minutes](http://jerrymomoda.com/analysis-endless-runners/), and the same article warns that early, steep difficulty makes casual players leave.
- Subway Surfers keeps its obstacles the same and lets [speed ask for better moves](https://www.orcunnisli.com/post/2015/11/22/endless-runners-procedural-map-generation-and-difficulty-curves). The levers are [speed, spacing and how much is in the way](https://gamedev.stackexchange.com/questions/80553/mathematics-of-difficulty-acceleration-in-endless-runners).
- Difficulty works better in [waves with rests](https://abagames.github.io/joys-of-small-game-development-en/difficulty/curve.html) than in a straight line. [Contrast is what makes the busy parts exciting](https://www.gamedeveloper.com/design/gameplay-fundamentals-revisited-harnessed-pacing-intensity).
- People need [longer to choose between more options](https://en.wikipedia.org/wiki/Hick%27s_law), roughly a third to half a second for four choices. So two rows are never planned closer than half a second, and apart from the first lessons there are never two rows running where every lane is blocked.
- Players who struggle [stay longer when the game eases off](https://business.columbia.edu/research-brief/digital-future/easier-games-more-revenue), but [hidden help costs trust](https://www.preprints.org/manuscript/202511.2251). So the kindness here is the same for everybody, and the game says so in How to play.

## What the game does

| | Start | Far out |
|---|---|---|
| Speed | 14.5 m/s | 30 at 3.3 km, 38 at 6.9 km |
| Time between rows | 1 s | .5 s from 5.2 km |
| The safe lane changes | sometimes | nearly every row |
| Safe lane needs a jump or slide | 13% of rows | 38% |
| Treats that fill the ring | 70 | more each time, up to 450 |

And the kindness, for everybody:

- The last 110 metres of every 700 are wider apart, for breathing.
- After a bump the next three rows are wider apart, and none blocks every lane.
- A lost heart grows back after 40 seconds without a bump, then 75, then 110, and so on. Early on that forgives a lot. Late in a run it can't keep up.

## Measured

`window.player({ slip, max })` in `test/bot.js` plays like a person: the less time between two rows, the likelier a mistake. `slip` is how clumsy the player is. It is a model, so use it to compare two versions, not as a promise. This is from before every dog had his own ability; see below for now. 96 runs each on 27 December 2026, in the middle:

| Player | Run | Distance | Score | Run before |
|---|---|---|---|---|
| Beginner (.17) | 3½ minutes | 5.2 km | 40,000 | 4¼ minutes |
| Average (.13) | 4 minutes | 6.2 km | 51,000 | 5 minutes |
| Good (.10) | 5¼ minutes | 9 km | 77,000 | 8¼ minutes |

"Before" is the setting that was a little too long: somebody who scored about 100,000 with it asked for runs 30% harder. Most of the difference is late in a run, so beginners lose the least.

Runs differ a lot, so a dozen of them say little. With 96, the middle is good to about 5%.

## Every dog's ability

A full ring starts the ability of the dog who runs. They all need the same number of treats and all last six seconds (`ABLE`). So what evens them out is the points for everything they clear, `points` in `ABILITY` in `src/pace.js`: Choky and Cony clear the most and get 40 each time, Tco clears less and gets 90. Jinny clears nothing: he goes round it, collects every treat on the way, and gets 5 for each thing he passes and 8 instead of 10 for a treat. Jasmine gets 55 for each thing he runs under or frightens away. The aim is that nobody has to pick a dog for the score.

Average scores of 128 runs each on 28 December 2026. The player starts the ability by himself half of the time and otherwise keeps the ring for the next bump:

| | Beginner | Average | Good | All three |
|---|---|---|---|---|
| Choky | 36,600 | 51,600 | 74,100 | 54,100 |
| Cony | 39,600 | 53,200 | 70,900 | 54,600 |
| Brown | 38,200 | 52,000 | 72,000 | 54,100 |
| Esper | 38,800 | 51,900 | 72,800 | 54,500 |
| Tco | 37,000 | 54,400 | 76,500 | 56,000 |
| Jinny | 40,800 | 51,700 | 76,100 | 56,200 |
| Jasmine | 39,000 | 52,800 | 73,000 | 54,900 |

Together they are within 5% of each other (Jinny and Jasmine came later, on the same day, with 128 runs too). For beginners alone the best is 11% above the last one, and the average of 128 runs is itself only good to a few percent. Runs last as long with one dog as with another, in the middle about 3½, 4 and 5 minutes, the same as when the abilities were shorter.

### Gluta Story

The ten dogs of Gluta Story were compared in another way, which needs fewer runs. How long a run lasts depends on the player and not on the dog, so each score was divided by what the first seven dogs score in a run of the same length. 1.00 is the same as them. 16 or 17 runs for each dog on 28 December 2026, a third with each player, good to about .03 or .04:

| Dog | Score for the same time |
|---|---|
| Gluta | .99 |
| Gollum | 1.08 |
| Jumbo | 1.04 |
| Nuan | .95 |
| Lukchin | 1.04 |
| Garden | 1.02 |
| Sanim | 1.05 |
| Merle | 1.03 |
| Beta | .99 |
| Nom Klong | .93 |

Murphy, Penny and Sunny were compared the same way on 30 December 2026, 13, 15 and 23 runs in the Christmas world against 15 runs of Choky, Cony, Esper and Jasmine: 1.02, 1.06 and 1.08, good to about .03 to .05.

Nuan and Nom Klong got a few more points for each thing they clear after that (110 to 125, and 120 to 150). That last step wasn't measured. Gluta, Jumbo, Lukchin and Sanim were measured again after their abilities were redrawn, in 12 to 15 runs each against Choky, Cony, Esper and Jasmine; Jumbo gets 75 points for each thing now instead of 50. Gollum was measured again as a gas cylinder, which clears all three lanes instead of one: 15 points for each thing gave 1.08, so it is 5 now (not measured after that). Sanim was measured again too, running both ways across the road. Nom Klong was measured again as a toy thief (29 December 2026, only 9 runs against 9 each of Choky, Esper and Cony): 48 points for each thing gave 1.06, good to about .05, so it is 42 now (not measured after that). Garden was measured again when she got her happy tears (29 December 2026, only 7 runs of 200 seconds against 22 of Choky, Cony and Esper): 42 points for each thing gave .99, good to about .06.

To check it, run `player({ slip, dog: 'tco' })` at least a hundred times for each dog. 32 runs were not enough to tell.

### Where the road splits

There are no rows for about 2.4 seconds before a corner, nobody takes it faster than 24 metres a second, and the first row behind it is an easy one. Strings of treats before and behind the corner make up for the missing rows. An average player with Choky (slip .13, 30 December 2026): 14 runs with corners gave 241 seconds and 49,400 points, 16 runs without them 236 seconds and 51,300. The difference is smaller than the chance in so few runs, and other dogs and players were not compared.

### Where lanes are missing

`PACE.gaps` in `src/pace.js`. The first broken stretch comes after about 420 metres. The further he runs, the shorter the whole road between two of them (330 metres, later 130), the more holes in one stretch (1, later about 3), the more often only one lane is left (never before 1300 metres, later 6 times in 10), and the more often something stands in a lane that is left. The star's lane is always there, and the next one is never more than one lane away. None begin right before or behind a corner, or while Santa, wind, ice or a blizzard are about.

An average player with Choky (slip .13, 30 December 2026): 18 runs with holes gave 239 seconds and 52,000 points, and 7 of them ended in a hole. 16 runs without holes gave 238 seconds and 48,200. So runs are as long as before and more of them end suddenly. A beginner (slip .2) had 199 seconds in 7 runs, 2 of them ended in a hole. The model follows the star nearly always; real people may fall more often.

## Changing it

To make runs longer, raise the last number of `gap` or lower `mend`. To make them shorter, do the opposite. Then run the simulation again, and `fairness(300)` with it.
