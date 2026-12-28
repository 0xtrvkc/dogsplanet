# Dog's Planet

An endless runner in the browser, starring Choky: a little red and white dog with white eyebrows, a red giraffe vest and the widest smile. Or play as Cony: a tiny white dog with very big eyes, a green piggy vest and a lot of opinions. Or Brown: a calm brown Chihuahua with folded ears and a lion's ruff. Or Esper: a long, low, golden dachshund with a sunny heart. Or Tco: black and tan, two tan eyebrows, a Christmas bandana, always dressed for a party. Or Jinny: cream, with tan ears that stick out sideways, the shortest legs and the fastest ones. Or Jasmine: a young shepherd with a black mask, big ears and a love of hide and seek. They run with joy, forever, on a planet made for dogs where it is always Christmas.

The dog picker has a second section, **Gluta Story**, with the ten dogs of the Thai page of that name: Gluta, Gollum, Jumbo, Nuan, Lukchin, Garden, Sanim, Merle, Beta and Nom Klong. **They were made with love by a fan of Gluta Story and their wonderful dogs. This is not an official game: Gluta Story didn't make or approve it.** It is free and just for fun, and uses none of their photos, logos or recordings. The name Gluta Story and its dogs belong to Gluta Story, so nothing here gives anybody the right to use them. If they object, the section comes out.

Made with love, for Choky, Cony, Brown, Esper, Tco, Jinny and Jasmine.

## Play

Open `DogsPlanet.html` with a double-click. Everything is inside that one file, so it also works offline.

| | Phone | Computer |
|---|---|---|
| Change lane | swipe sideways | ← → |
| Jump | swipe up | ↑ |
| Slide | swipe down | ↓ |
| Bark | tap | Space |
| His own ability, when the ring is full | tap the paw | E |
| Pause, sound | the buttons | P, M |

Every dog has his own ability. Choky swings his teddy and knocks everything around him away. Cony bounces from lane to lane, over everything. Brown lifts a leg and hoses the whole road. Esper gets as long as the road and clears his whole lane. Tco drives a turquoise jeep that never stops drifting from lane to lane. Jinny runs so fast that he steers himself: he zigzags all over the road, leaves glowing blue copies of himself behind, dodges everything and collects every treat. Jasmine hides under the snow, where nothing can touch him, and leaps out with a BOO! that clears all three lanes. The dogs of Gluta Story have ten more: Gluta smiles until the sun, a rainbow and a road full of flowers smile back, and everything steps aside, Gollum bounces along as a Thai cooking gas cylinder as wide as the road, Jumbo lies on a mattress, looks at you with heavy eyes and snores the road clear, Nuan arrives on a red carpet, Lukchin bowls giant Thai meatballs, Garden hops from cloud to cloud, Sanim chases a giant mango back and forth across the screen, Merle brings an army of cats, Beta surfs a wave as wide as the road and Nom Klong flies along in a milk carton. Each one lasts six seconds. If something hits him while the ring is full, the ability starts by itself and that hit doesn't count. The star flies over the lane that is always safe. Things that say WOOF! can be barked away, red light means dodge, and rainbow light is always a power-up. He has three hearts, and a lost one grows back after running well for a while. When all are gone, one of ten endings plays: balloons from Santa, a golden sleigh, a penguin taxi, his star, a reindeer ride, a giant snowball, his own house, a biscuit party, a big present or a cloud. All ten turn up before any comes twice. There are sixteen places, and they come in shuffled order: none comes back until he has been in all of them, even over several runs. He has five ways to jump and five ways to get down low, picked at random; they look different but work the same. On the menu the chosen dog runs, and every dog has a picture in a row below, one row for each section: tap one, swipe, or use the arrow keys to choose. When Choky flies up he flies on; the others go for a ride and come back down.

There is one difficulty for everybody. It starts gently and gets faster and trickier the further he runs: [docs/difficulty.md](docs/difficulty.md).

## Build

```
npm install
npm run build     # writes DogsPlanet.html
npm run dev       # http://localhost:5187, rebuilt on every reload. /?bot adds the test helpers in test/bot.js
```

`node build.mjs --site` writes a `public/` folder for a web host. `vercel.json` already asks for that. On Vercel the game also has a leaderboard that all players share, kept in the `scores` branch of this repository. [docs/leaderboard.md](docs/leaderboard.md) says how to switch it on.

## Add a world

A world is a folder of data in `src/worlds/`. Copy `src/worlds/christmas/`, change it, and add it to the list in `src/worlds/index.js`. It then appears on the "Choose a world" screen by itself.

- `places.js`, `places2.js`: the places he runs through, with sky, light, road, scenery and which carol plays
- `obstacles.js`, `obstacles2.js`: what is in the way, whether it is jumped, slid under or dodged, and whether a bark clears it
- `powers.js`: the presents and the treat he collects
- `words.js`: everything anybody says
- `ends.js`: three shapes for the endings
- `index.js`: puts them together

Only the place he is in and the next one are kept in memory (`bring` and `letGo` in `src/main.js`), so more places don't make the game heavier. `node tools/dev/weigh.mjs phone` lists how heavy each place and obstacle is.

The card on the world screen gets its picture from `.w-<id>>i` in `src/style.css`.

## Add a dog

[docs/dogs.md](docs/dogs.md) explains it step by step: what to measure in photos, how to sculpt him, how the fur and eyes work, and how to keep the game fast.

## How it is made

- `src/main.js`: the run, the camera, the menu
- `src/pace.js`: how hard it is. `src/ends.js`: the ten endings. `src/board.js` and `api/scores.js`: the leaderboard
- `src/builder.js`, `src/garden.js`: shapes, surfaces and greenery
- `src/choky.js`: the dogs, their fur and the way they move (`DOGS` lists what is different about each). `tools/choky.mjs` sculpts them and the other animals. What only one dog says is in `ONLY` in `words.js`
- `src/gluta.js`: what the dogs of Gluta Story do when the ring is full. `src/gluta/`: their bodies and small pictures. `tools/gluta.mjs` sculpts them, and `src/worlds/christmas/gluta.js` is what they say
- `src/audio.js`, `src/tunes.js`: every sound is made by code. The melodies are old public-domain carols, and the menu has a song of its own (`hearth`). A world picks its menu song with `tune`
- `src/tale.html`: the opening story. `tools/story.mjs` takes its pictures from the game

## Borrowed

- Surface scans: [Poly Haven](https://polyhaven.com) and [ambientCG](https://ambientcg.com), both CC0
- Lettering: [Grandstander](https://fonts.google.com/specimen/Grandstander), SIL Open Font License 1.1
- 3D engine: [three.js](https://threejs.org), MIT
