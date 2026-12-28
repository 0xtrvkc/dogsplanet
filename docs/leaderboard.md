# The leaderboard

`DogsPlanet.html` on its own keeps the best runs of this device. The website version also has one shared board for everybody: this week, and all time.

The scores are a file in this repository: [`scores.json` on the branch `scores`](https://github.com/0xtrvkc/dogsplanet/blob/scores/scores.json). There is no database.

## Switch it on in Vercel

1. On GitHub open **Settings, Developer settings, Personal access tokens, Fine-grained tokens** and make a new token. Repository access: **only `dogsplanet`**. Permissions: **Contents, Read and write**. Nothing else.
2. In Vercel open the project, then **Settings, Environment Variables**, and add it as `SCORES_TOKEN`.
3. Deploy once more, so the site can see it.

Without the token the game works, and says that the shared board isn't switched on yet. When the token runs out, saving stops until a new one is put in its place. Never put the token in a file of this repository.

## For a copy of the game

A fork needs two more things, because the scores of a new game belong in its own repository. This comes from reading the code and hasn't been tried in a fork yet.

1. On GitHub make a branch called `scores` from `main`: open the list of branches, type `scores` and choose **Create branch**. The first score writes the file. Without the branch nothing can be saved.
2. In Vercel add a second environment variable: `SCORES_REPO`, with your own `name/repository`. Without it the function looks at `0xtrvkc/dogsplanet`, where your token can't write.

Make the token for your own repository, not for `dogsplanet`. If the fork came with a `scores` branch, delete `scores.json` in it to start with an empty board.

## How it works

- `api/scores.js` runs on Vercel and is the only one that has the token. `src/board.js` is the game's side. `node build.mjs --site` tells the page where the board is.
- Every save is a commit on the `scores` branch. `vercel.json` tells Vercel not to build that branch, and there is a copy of it on the branch itself.
- Scores that arrive together are saved together. GitHub refuses a save that isn't made from the newest file, and then the function reads the new one and tries again, so no score is lost.
- GitHub takes about 500 saves an hour from one token. That is plenty for friends. A game with thousands of players would need a real database.
- A typed nickname is saved by every button on the end screen, not only by **Save score**, and a small note says what became of it when the player has already gone on. A run keeps its own ticket, so the next run can start while the last one is still being saved. A score that didn't get through is sent again with the next one, until the page is closed.
- A run gets a ticket when it starts. The score is only taken with a ticket that is unused and old enough for the distance, and only if score, distance and treats fit together. This stops simple cheating. Somebody determined can still fake a score, because the game runs on their own device.
- Only a player's best score stays, and each board keeps the best 200. Weeks begin on Monday, 00:00 UTC, and old ones are cleared away.

## What everybody can see

This repository is public, so the file is too: nickname, dog, score, distance and a scrambled player id. No email, no account and no address is written down. Nicknames are cut to 14 characters, and rude ones are refused. Git keeps old versions, so a name that is taken off can still be found in the history of the branch.

## Take a score off

Open `scores.json` on the `scores` branch on GitHub and press the pencil. Every player is one line. Delete the line, on the board of the week too, and mind that the last line of a board has no comma. Commit.

## A new world

Add its id to `WORLDS` in `api/scores.js`. It then has boards of its own.

## Try it here

```
node build.mjs --site
HUB=5189 node tools/dev/site.mjs                                      # http://localhost:5188, with a pretend GitHub
node test/scores.mjs http://localhost:5188 http://localhost:5189      # checks the rules, while the line above is running
```
