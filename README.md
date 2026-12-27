# Dog's Planet

An endless runner in the browser, starring Choky: a little red and white dog with white eyebrows, a red giraffe vest and the widest smile. Or play as Cony: a tiny white dog with very big eyes, a green piggy vest and a lot of opinions. They run with joy, forever, on a planet made for dogs where it is always Christmas.

Made with love, for Choky and Cony.

## Play

Open `DogsPlanet.html` with a double-click. Everything is inside that one file, so it also works offline.

| | Phone | Computer |
|---|---|---|
| Change lane | swipe sideways | ← → |
| Jump | swipe up | ↑ |
| Slide | swipe down | ↓ |
| Bark | tap | Space |
| Zoomies, when the ring is full | tap the paw | E |
| Pause, sound | the buttons | P, M |

If something hits him while the Zoomies ring is full, they start by themselves and that hit doesn't count. The star flies over the lane that is always safe. Things that say WOOF! can be barked away, red light means dodge, and rainbow light is always a power-up. Choky has three hearts, and when they are gone Santa lands, gives him balloons and he flies away. There are sixteen places, and they come in shuffled order: none comes back until he has been in all of them, even over several runs. He has five ways to jump and five ways to get down low, picked at random; they look different but work the same. On the menu both dogs run side by side: tap one to choose him. Cony goes for a balloon ride and comes back down.

## Build

```
npm install
npm run build     # writes DogsPlanet.html
npm run dev       # http://localhost:5187, rebuilt on every reload. /?bot adds the test helpers in test/bot.js
```

`node build.mjs --site` writes a `public/` folder for a web host. `vercel.json` already asks for that.

## Add a world

A world is a folder of data in `src/worlds/`. Copy `src/worlds/christmas/`, change it, and add it to the list in `src/worlds/index.js`. It then appears on the "Choose a world" screen by itself.

- `places.js`, `places2.js`: the places he runs through, with sky, light, road, scenery and which carol plays
- `obstacles.js`, `obstacles2.js`: what is in the way, whether it is jumped, slid under or dodged, and whether a bark clears it
- `powers.js`: the presents and the treat he collects
- `words.js`: everything anybody says
- `index.js`: puts them together

Only the place he is in and the next one are kept in memory (`bring` and `letGo` in `src/main.js`), so more places don't make the game heavier. `node tools/dev/weigh.mjs phone` lists how heavy each place and obstacle is.

The card on the world screen gets its picture from `.w-<id>>i` in `src/style.css`.

## Add a dog

[docs/dogs.md](docs/dogs.md) explains it step by step: what to measure in photos, how to sculpt him, how the fur and eyes work, and how to keep the game fast.

## How it is made

- `src/main.js`: the run, the camera, the menu
- `src/builder.js`, `src/garden.js`: shapes, surfaces and greenery
- `src/choky.js`: Choky and Cony, their fur and the way they move (`DOGS` lists what is different about each). `tools/choky.mjs` sculpts them and the other animals. What only one dog says is in `ONLY` in `words.js`
- `src/audio.js`, `src/tunes.js`: every sound is made by code. The melodies are old public-domain carols
- `src/tale.html`: the opening story. `tools/story.mjs` takes its pictures from the game

## Borrowed

- Surface scans: [Poly Haven](https://polyhaven.com) and [ambientCG](https://ambientcg.com), both CC0
- Lettering: [Grandstander](https://fonts.google.com/specimen/Grandstander), SIL Open Font License 1.1
- 3D engine: [three.js](https://threejs.org), MIT
