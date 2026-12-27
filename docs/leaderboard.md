# The leaderboard

`DogsPlanet.html` on its own keeps the best runs of this device. The website version also has one shared board for everybody: this week, and all time.

## Switch it on in Vercel

1. In Vercel choose **Add New, Project** and import the `dogsplanet` repository. `vercel.json` has the build settings. Deploy.
2. Open the project, then **Storage**, and add **Upstash for Redis** from the Marketplace. It has a free plan. Connect it to the project.
3. That adds `KV_REST_API_URL` and `KV_REST_API_TOKEN` to the project by itself. Deploy once more so the site can see them.

Before step 3 the game works, and says that the shared board isn't switched on yet.

## How it works

- `api/scores.js` runs on Vercel. `src/board.js` is the game's side. `node build.mjs --site` tells the page where the board is.
- A run gets a ticket when it starts. The score is only taken with a ticket that is unused and old enough for the distance, and only if score, distance and treats fit together. This stops simple cheating. Somebody determined can still fake a score, because the game runs on their own device.
- Only a player's best score stays on each board. Weeks begin on Monday, 00:00 UTC.
- Stored: nickname, dog, score, distance and a scrambled player id. The address of the sender is scrambled too, and only kept for minutes to stop floods. No email, no account.
- Nicknames are cut to 14 characters, and rude ones are refused.

## Take a score off

In the Upstash console open the data browser. The boards are `dogs:christmas:all` and `dogs:christmas:w<number>`. Remove the member there, and the same field in the key that ends in `:who`.

## A new world

Add its id to `WORLDS` in `api/scores.js`. It then has boards of its own.

## Try it here

```
node build.mjs --site
node tools/dev/site.mjs      # http://localhost:5188, with a pretend database
node test/scores.mjs         # checks the rules, while the line above is running
```
