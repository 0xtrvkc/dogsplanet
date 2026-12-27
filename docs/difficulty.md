# How hard a run is

There is one difficulty for everybody. It should be easy to enjoy, not end quickly, and still not go on forever. All its numbers are in `src/pace.js`.

## Why the first version never ended

- Speed and spacing stopped changing after about 3,000 metres, so the game asked for nothing new after that.
- The star always showed a lane that needed no move at all.
- 70 treats filled the Zoomies ring, and a full ring cancels a hit, every time.
- A dinner gave back all hearts, often.

A game whose chance of failing stays the same can go on for any length of time. Isaksen and others show this for Flappy Bird: scores only stay in bounds when the chance of failing grows as you go ([paper](http://www.nealen.net/papers/08030128.pdf)). The same paper predicts difficulty with a simulated player who makes human mistakes, which is how these numbers were tuned.

## What the research says

- Runners should be easy to learn and short to play, usually [under three to five minutes](http://jerrymomoda.com/analysis-endless-runners/), and the same article warns that early, steep difficulty makes casual players leave.
- Subway Surfers keeps its obstacles the same and lets [speed ask for better moves](https://www.orcunnisli.com/post/2015/11/22/endless-runners-procedural-map-generation-and-difficulty-curves). The levers are [speed, spacing and how much is in the way](https://gamedev.stackexchange.com/questions/80553/mathematics-of-difficulty-acceleration-in-endless-runners).
- Difficulty works better in [waves with rests](https://abagames.github.io/joys-of-small-game-development-en/difficulty/curve.html) than in a straight line. [Contrast is what makes the busy parts exciting](https://www.gamedeveloper.com/design/gameplay-fundamentals-revisited-harnessed-pacing-intensity).
- People need [longer to choose between more options](https://en.wikipedia.org/wiki/Hick%27s_law), roughly a third to half a second for four choices. So two rows are never planned closer than .54 seconds, and apart from the first lessons there are never two rows running where every lane is blocked.
- Players who struggle [stay longer when the game eases off](https://business.columbia.edu/research-brief/digital-future/easier-games-more-revenue), but [hidden help costs trust](https://www.preprints.org/manuscript/202511.2251). So the kindness here is the same for everybody, and the game says so in How to play.

## What the game does

| | Start | Far out |
|---|---|---|
| Speed | 14.5 m/s | 30 at 3.3 km, 38 at 6.9 km |
| Time between rows | 1 s | .54 s from 6.5 km |
| The safe lane changes | sometimes | nearly every row |
| Safe lane needs a jump or slide | 13% of rows | 33% |
| Zoomies ring | 70 treats | more each time, up to 450 |

And the kindness, for everybody:

- The last 110 metres of every 700 are wider apart, for breathing.
- After a bump the next three rows are wider apart, and none blocks every lane.
- A lost heart grows back after 35 seconds without a bump, then 60, then 85, and so on. Early on that forgives a lot. Late in a run it can't keep up.

## Measured

`window.player({ slip, max })` in `test/bot.js` plays like a person: the less time between two rows, the likelier a mistake. `slip` is how clumsy the player is. It is a model, so use it to compare two versions, not as a promise. A few runs each on 27 December 2026, in the middle:

| Player | Run | Distance |
|---|---|---|
| Beginner (.17) | about 4 minutes | 6 km |
| Average (.13) | about 6 minutes | 11 km |
| Good (.10) | about 9.5 minutes | 19 km |

In the old version the average and the good player were still running when the test stopped at 12 minutes.

To make runs longer, raise the last number of `gap` or lower `mend`. To make them shorter, do the opposite. Then run the simulation again, and `fairness(300)` with it.
