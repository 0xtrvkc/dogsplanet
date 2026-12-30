// Everything anybody says in Land of Smiles. C is the dog who runs (written as Choky, his name is filled in), S the star, H Uncle Krahang, P the tuk-tuks, N somebody he meets, mostly ghosts.
// These lines are for every dog, so they never say he or she. What belongs to one dog only is in ONLY at the end.
export const WHO = { C: ['Choky', '#ffc36a'], S: ['The star', '#fff0a8'], N: ['Somebody', '#b8ffd8'], H: ['Uncle Krahang', '#ffd8a0'], P: ['The tuk-tuks', '#ff9ac0'] };
export const INTRO = ['Tap a dog to choose who runs.', 'On this side of the planet it is always warm, somebody is always frying something, and even the ghosts wave.', 'One grilled pork skewer is missing from the tuk-tuks’ breakfast. Everybody knows who has it.', 'Ghosts here are neighbours. Say hello, leave a red soda, and they carry your shopping.', 'A little star flies ahead and shows the safe way. Choky does the rest.', 'Run, jump, slide, bark. And mai pen rai, whatever happens.'];
export const OPENING = [['P', 'Hey! That was MY moo ping!'], ['P', 'Stop that dog! Beep! BEEP!'], ['P', 'Special price for you: bring it BACK!'], ['P', 'Pork thief! No meter today!']];
export const GULP = [['C', 'Mmm! Aroi mak! Let’s GO!'], ['C', 'Sorry! Not sorry! Extra crispy!'], ['S', 'This way, Choky! Follow me!'], ['C', 'I ate the stick too. Was that wrong?']];
export const IDLE = [['C', 'Woof! Everybody smiled at me! Woof!'], ['C', 'I smell grilled pork. That way! And that way!'], ['S', 'Have you eaten yet? That’s how we say hello here.'], ['C', 'Is that a treat? That’s a treat!'], ['C', 'It’s so hot that my tongue is running by itself.'], ['S', 'Slow down? No? Mai pen rai.'], ['C', 'Not spicy, they said. It was a LIE.'], ['S', 'If a dog howls at night, it’s only saying hi to somebody you can’t see.'], ['C', 'I heard a gecko say its name seven times. We’re rich!'], ['S', 'Don’t point at a rainbow. Paws count too.']];
/** When the dog looks round at you. */
export const LOOKTALK = [['C', 'Hi! It’s you!'], ['C', 'Are you watching? Watch this!'], ['C', 'Still there? Good.'], ['C', 'Sawasdee WOOF!'], ['C', 'You’re my favourite.'], ['C', 'Come on! Run with me!']];
export const PLACETALK = {
  giants: [['S', 'The green one and the white one. They’ve been on duty for two hundred years.'], ['C', 'I barked at the giant and he did NOTHING. We’re friends now!'], ['S', 'They say two giants once fought here over money. The whole neighbourhood went flat.'], ['C', 'The sign says no running! …I’m walking VERY fast!'], ['S', 'Those flowers on the tower are broken cups. The ships carried them here to stay upright.'], ['C', 'So many shoes and nobody’s chewing them!']],
  library: [['S', 'They built it in the pond so the ants couldn’t eat the books.'], ['C', 'Do ants READ?'], ['C', 'I walked past the fish and forty mouths opened!'], ['S', 'Whisper. Somebody has been reading the same page since breakfast.'], ['C', 'The turtle overtook me while I was napping!'], ['S', 'A lotus starts in the mud and comes up clean. You start clean, and then there’s you.']],
  bells: [['S', 'Ring them all, from the first to the last. The luck is in the walking.'], ['C', 'Ding! Dong! DING! I did that one with my nose!'], ['S', 'A white elephant walked up here, turned round three times and lay down. So they built it here.'], ['C', 'Three hundred stairs! I counted to four!'], ['S', 'You carry sand away under your shoes. Once a year, everybody brings some back.'], ['C', 'All the lights down there are people having dinner!']],
  yaowarat: [['C', 'So many lights! So many WOKS!'], ['S', 'The queue is the menu. The longest one is the best one.'], ['C', 'That fire was taller than me! And it was making noodles!'], ['S', 'They say this road is shaped like a dragon. Mind the tail.'], ['C', 'I sat on a red stool. Now I’m a customer.']],
  banphi: [['C', 'Everybody here floats! Good evening, everybody!'], ['S', 'That’s Auntie Krasue. She left her body at home to rest its feet.'], ['C', 'The tall one can’t say much. His mouth is so small. He whistled at me!'], ['S', 'Lady Tani lives in the banana trees. She likes you, because you didn’t pee there.'], ['C', 'Her arm came all the way DOWN the house. For a LIME!']],
  zebra: [['C', 'Horses in pyjamas! HUNDREDS!'], ['S', 'Somebody made a wish here, and it came true. So they brought a zebra.'], ['C', 'Why zebras? …Nobody knows? NOBODY?'], ['S', 'Some say it’s because this is the safest crossing in the country.'], ['C', 'I wished for a sausage. Do I have to bring TWO zebras?']],
  fair: [['C', 'Everything here is on a stick! I LOVE sticks!'], ['S', 'The ghost house is run by real ghosts. They’re very professional.'], ['C', 'A film on a bedsheet! The dog in it looks like me!'], ['S', 'Turn the speakers up. The next village can’t hear it yet.'], ['C', 'That candyfloss LOOKED at me.']],
  splash: [['C', 'Somebody threw water at me and said happy new year!'], ['S', 'It washes off last year’s bad luck. The bucket on the roof is for luck you haven’t had yet.'], ['C', 'I’m wet. You’re wet. Everybody’s wet! WOOF!'], ['S', 'White powder on the nose means you’ve been blessed.'], ['C', 'I shook myself dry and got SIX people!']],
  rail: [['S', 'When the bell rings, the whole market folds up. Then it unfolds and nobody has dropped a tomato.'], ['C', 'A train goes THROUGH the shop?!'], ['C', 'I smell fish, mango, fish, flowers and fish.'], ['S', 'The train is never late. It’s only sometimes tomorrow.'], ['C', 'I’m on the rails! Choo choo! That’s ME!']],
  floating: [['C', 'The shops are boats! The boats are SHOPS!'], ['S', 'Order one bowl of boat noodles and you’ll still be hungry. Order fifteen.'], ['C', 'Auntie paddles, cooks and gives change. All at once!'], ['S', 'Don’t lean over. The lizard is looking for a friend.'], ['C', 'The water smells of coconut pancakes.']],
  naga: [['S', 'Once a year fire bubbles come up out of the river, and nobody lights them.'], ['C', 'The river HICCUPPED!'], ['S', 'The naga is only saying good night.'], ['C', 'That boat is made of candles! That one’s a dog!'], ['S', 'Put your worries in a banana leaf and let them float away.']],
  mask: [['S', 'Long ago a party was so loud that even the ghosts came. They never stopped coming.'], ['C', 'They have a rice steamer on their head! Is there RICE in it?'], ['S', 'Bells on the hips, so you hear them before you jump.'], ['C', 'Hello, ghost! Hello, ghost! Hello, other ghost!'], ['S', 'Nobody knows who’s behind the mask. Often it’s the headmaster.']],
  mist: [['C', 'We’re higher than the clouds! I could EAT one!'], ['S', 'The coffee tastes better up here. It’s the getting up at four.'], ['C', 'That cabbage is bigger than my head!'], ['S', 'Whisper. The hills are still asleep.'], ['C', 'Woof… woof… Did you hear that? The other dog answered!']],
  bay: [['C', 'Sand! SAND! Digging later! Running now!'], ['S', 'The ribbons on the boat are for the lady who lives in it. She keeps it from sinking.'], ['C', 'A monkey took my sunglasses. I don’t have sunglasses. He took them anyway.'], ['S', 'Those rocks were a mountain once. The sea has been licking them.'], ['C', 'The sea is salty. I checked twice.']],
  ring: [['S', 'First you dance, then you fight. Politeness comes first.'], ['C', 'I’ve got FOUR gloves! Where are my gloves?'], ['C', 'The whole crowd goes OI! every time I jump!'], ['S', 'The gecko in the blue corner hasn’t lost since the rainy season.'], ['C', 'I’m not fighting anybody. I’m just very, very fast.']],
  durian: [['S', 'Never sleep under a durian tree. It never apologises.'], ['C', 'It smells like heaven! And like feet! HEAVEN FEET!'], ['S', 'Hotels have a sign with a durian on it and a red line. This place has the opposite.'], ['C', 'Tiptoe. Tiptoe. Look up. Tiptoe.'], ['S', 'One durian and one mangosteen. The king and the queen. Then you balance.']] };
export const SIGHT = {
  bonsai: [['S', 'Somebody has cut that tree for sixty years. Don’t cut it in one second.']], shoes: [['C', 'Shoes! A whole SHELF of shoes! …No. Good dog. Jump.']], lions: [['C', 'Little stone dogs! Hello! They say they’re lions!']],
  scaffold: [['S', 'It’s being repaired. It has been being repaired since you were born.']], eavebells: [['C', 'Tinkle tinkle! Tummy down!']], hatrack: [['C', 'Crowns! For dancing! They’re as tall as ME!']],
  bigdrum: [['C', 'Can I bark at it? I’ll bark at it. BOOM!']], ballast: [['S', 'He came from far away, at the bottom of a ship. He’s still a bit cross about it.']], rooftiles: [['S', 'New tiles. You can write your name on one. After.']],
  bowlroll: [['C', 'The biggest noodle bowl in the world, and it’s EMPTY!']], club: [['N', 'Sorry! My hands were tired!'], ['C', 'The giant dropped his STICK! Do I bring it back?']],
  turtles: [['C', 'A turtle on a turtle on a turtle! Woof?'], ['S', 'They’ll move. Next week.']], fishfood: [['C', 'Fish food! It’s crunchy. Don’t ask.']], lotusjars: [['S', 'Everybody has one by the door. Hop!']],
  lotusleaf: [['C', 'An umbrella that GREW!']], fishmobile: [['S', 'Woven fish, for good dreams. Every baby here has slept under one.']], books: [['S', 'Those books are written on palm leaves. Slide, and don’t drool.']],
  cabinet: [['S', 'Gold on black. The door is worth more than the house. Go round!']], fishtrap: [['C', 'A basket with no lid and no fish! What’s it FOR?']], lotusbuds: [['C', 'They’re closed! Excuse me! It’s morning!']],
  catfish: [['C', 'The fish wants my bread! I don’t HAVE bread!']], lotuspod: [['C', 'It’s full of eyes! No, seeds! No, EYES!']],
  candles: [['S', 'Make a wish, and lift your tail.']], bellrow: [['C', 'Three bells, taking a nap!']], fans: [['S', 'Turn, turn, for good luck. Jump!']],
  bellbeam: [['C', 'If I bark, they ALL ring! Shall I? I SHALL!']], flagline: [['S', 'The longer the flag, the easier the climb. Slide!']], starlamps: [['C', 'Stars with stripes! And tails! Tummy down!']],
  greatbell: [['C', 'Don’t bark INSIDE it. I did that once. My ears were on a Tuesday.']], skylamp: [['S', 'Wait until it’s warm, then let go. Don’t hold it with your teeth.']], waxcandle: [['S', 'One candle, a whole village and three weeks of carving. Go round!']],
  rolllamp: [['C', 'A lamp got away! Somebody’s in the dark!']], fortune: [['S', 'Shake it until one stick falls out. That’s your fortune.'], ['C', 'It’s shaking ITSELF! Number nine! Is nine good?']],
  stools: [['C', 'Little red chairs! Hop!']], iceboxes: [['C', 'Cold box! Something good in there! Woof!']], dimsum: [['C', 'Dim sum! Each one is a present!']], crabs: [['S', 'They’re dinner. They don’t know yet. Jump!']],
  neonsign: [['C', 'Bright! Bright! Tummy down!']], sausages: [['C', 'A curtain made of SAUSAGE! I’ll cry!']], lanterns: [['S', 'Lucky red. Slide under it.']],
  steamer: [['C', 'A tower of buns! I live there now!']], noodles: [['N', 'Sit, sit! One bowl?'], ['C', 'After the run! Save me a stool!']], roaster: [['S', 'Hot chestnuts, hot sand. Go round!']], durians: [['C', 'It smells like socks and custard. I LOVE it.'], ['S', 'Spiky, though. Go round!']],
  tuktuk: [['P', 'Where you go? Where you GO?'], ['C', 'Away! Away from YOU!']], salapao: [['C', 'The bun is rolling! The biggest bun is ROLLING!']],
  ghostpots: [['N', 'Psst. Don’t open. We’re sleeping.'], ['C', 'The pot whispered! Woof!']], bananalog: [['S', 'Over it. And say sorry to the tree.']], mortar: [['C', 'Bok bok bok! Who’s pounding? There’s nobody!']], slippers: [['C', 'So many shoes and no house!'], ['S', 'Oh, there is a house.']],
  leafarch: [['S', 'Mind the leaves. Somebody’s asleep up there.']], silks: [['C', 'The dresses are dancing with nobody!']], naksarm: [['N', 'Excuse me, dear. I dropped my lime.'], ['C', 'That’s a LONG arm!']],
  bananatree: [['N', 'Good evening, little one.'], ['C', 'The tree smells of flowers. Hello, Lady!']], termites: [['S', 'Somebody lives in there. That’s why it wears a scarf.']], waterjars: [['C', 'Two eyes in the jar! Two eyes!']], pretlegs: [['C', 'Those are LEGS! Where’s the rest?'], ['S', 'Up. And up. And up.']],
  krasue: [['N', 'Have you eaten yet, darling?'], ['C', 'Auntie! Your body! You forgot it!']], coconut: [['S', 'Loose coconut! Go round!']],
  sodas: [['C', 'Red soda with a straw! Who’s it for?'], ['S', 'For the neighbours you can’t see.']], barrier: [['S', 'It’s only there to be jumped.']], marigolds: [['C', 'Flowers! Fluffy orange ones! Woof!']], roosters: [['C', 'Three chickens and none of them blinked.']],
  wires: [['S', 'Nobody knows which one is the internet. Slide!'], ['N', 'Tuk-kae! Tuk-kae!']], wishes: [['C', 'All the ribbons are wishes! It tickles!']], bendsign: [['C', 'It says zebras. I SEE the zebras.']],
  zebras: [['C', 'You’re very still. Are you winning?']], luckystall: [['N', 'What did you dream last night, doggy?'], ['C', 'Sausages!'], ['N', 'Ooh. That’s number eleven.']], bigsoda: [['S', 'That was a very big wish. Go round!']], milestone: [['C', 'It says 555!'], ['S', 'That’s how Thai people laugh. Ha ha ha!']],
  livezebra: [['C', 'That one’s REAL! It’s REAL!'], ['S', 'Woof hello. It only wanted to stretch.']], tyre: [['S', 'Somebody lost a lucky tyre. Go round!']],
  goldfish: [['C', 'Little fishies! I’m only LOOKING!']],
  tincans: [['C', 'Three throws for ten baht! I’ll use my whole body!']],
  candyfloss: [['C', 'Pink clouds in a row! Tummy down, tongue out!']],
  balloons: [['S', 'Darts and balloons. Go round, or it goes pop.']],
  loudspeaker: [['C', 'I can feel the song in my TEETH!']],
  bumper: [['S', 'It has no brakes. Neither does the driver.'], ['C', 'There IS no driver!']],
  buckets: [['C', 'Water! Flowers! Water with FLOWERS!']],
  pistols: [['S', 'Loaded with ice water. Jump!']],
  shower: [['C', 'A shower! Outside! For EVERYBODY!']],
  barrels: [['S', 'Two hundred litres, and all of it is for you. Go round!']],
  bigpistol: [['C', 'That’s not a water pistol. That’s a water PALACE.']],
  rubberduck: [['C', 'The duck is HUGE and it’s HAPPY!']],
  
  laundry: [['C', 'Clean shirts! I could fix that!']],
  birdcages: [['S', 'They sing in competitions. Slide quietly.']],
  vending: [['C', 'It gave me ice. I barked and it gave me ICE!']],
  catbike: [['N', 'Delivery! Somebody ordered fish?'], ['C', 'Me! It was ME!']],
  vegetables: [['C', 'Vegetables. Hm. There’s a tomato. HELLO, tomato!']],
  mackerel: [['C', 'Three little fish with their chins down! Shy fish!']],
  awning: [['S', 'Fold your ears in. Slide!']],
  parasols: [['S', 'They’ve put them away. The train must be close.']],
  mtrain: [['C', 'TRAIN! There’s a TRAIN in the MARKET!'], ['S', 'It rang the bell. Eight times a day.']],
  fruitboat: [['C', 'A boat full of breakfast! In the middle of the road!']],
  hats: [['C', 'Hats! They’d all fit me! One on each ear!']],
  bowltower: [['S', 'Forty-one bowls. She was only a little hungry.']],
  monitor: [['S', 'Don’t say its name. It’s also a swear word.'], ['C', 'Hello, long dog!']],
  krathong: [['S', 'Somebody’s wish is on its way to the river. Hop over it gently.']],
  nagacoil: [['C', 'The road has a bump. The bump is BREATHING.']],
  nagaarch: [['S', 'Two nagas, one pearl. Bow your head.']],
  nagaguard: [['C', 'Nice snake. Nice, nice, gold snake.']],
  fireball: [['C', 'It’s smiling at me! It’s FIRE and it’s SMILING!'], ['S', 'Friendly, but hot. Go round!']],
  
  scarecrow: [['C', 'He’s waving with both arms! Hello, straw man!']],
  
  talai: [['S', 'A spinning rocket! It goes everywhere except up.']],
  cowbells: [['C', 'Clonk! Clonk! Where are the cows?'], ['S', 'There are no cows. Only cousins.']],
  maskline: [['S', 'Fresh paint. Slide under the noses.']],
  bigmask: [['C', 'What a big nose you have! WOOF!']],
  drums: [['C', 'Boom, chap, chap! My tail knows this one!']],
  dancer: [['C', 'That ghost has better hips than me!'], ['S', 'He practised all year.']],
  cabbages: [['C', 'Three green heads and nobody at home!']],
  strawberries: [['C', 'Tiny red ones! For me? For ME!']],
  flowerarch: [['C', 'Flowers tickle! Flowers TICKLE!']],
  bigberry: [['S', 'Every hill has one of these for taking pictures. Go round!']],
  kettle: [['S', 'Tea for the whole mountain. Hot!']],
  rollcabbage: [['C', 'The salad is attacking!']],
  calf: [['S', 'She’s two years old and hasn’t found the brakes.'], ['C', 'Big nose! Friend!']],
  coconuts: [['C', 'They have little faces! Hello! Hello! Hello!']],
  sandcastle: [['S', 'Somebody worked on that all morning. Jump high.']],
  hammock: [['C', 'Shh. Dog asleep. Slide under.']],
  surfboards: [['C', 'Three big tongues in the sand!']],
  prow: [['S', 'Ribbons mean somebody lives there. Go round, politely.']],
  beachball: [['C', 'BALL! BALL! …BIG ball!']],
  hermit: [['C', 'That coconut has LEGS!'], ['S', 'It’s renting.']],
  flossbags: [['C', 'Candy wool! You roll it in a pancake! WHY isn’t everything like this?']],
  
  
  gloves: [['C', 'Four of those and I’m champion!']],
  corner: [['S', 'Thirty seconds of rest. For somebody else.']],
  ringropes: [['S', 'Under the ropes. That’s how champions come in.']],
  bag: [['C', 'It’s bigger than me and it did NOTHING wrong.']],
  gong: [['C', 'GONNNNNG! My ears are still going!']],
  jab: [['S', 'A glove without a boxer. Go round!']],
  boxer: [['N', 'Tuk-kae! Tuk-kae! Round one!'], ['C', 'I’m only here for the snacks!']],
  mangosteens: [['C', 'The queen of fruits! Purple hat, white tummy!']],
  rambutans: [['C', 'They’re hairy! Fruit with HAIR!']],
  durianbranch: [['S', 'Under the durians, quickly. And don’t sneeze.']],
  ladder: [['S', 'Lucky people walk round ladders. So do clever dogs.']],
  rolldurian: [['C', 'It ROLLS? Who thought that was a good idea?!']] };
export const POWERTALK = { scarf: ['C', 'Sniiiiff! WOW! I can smell next week!'], dinner: ['C', 'Mango! And sticky! And RICE!'], flight: ['C', 'Three, two, one, RAIN PLEASE!'], sack: ['C', 'I’ve got the winning number! It’s all of them!'], sleigh: ['C', 'A racing buffalo! Go, go, GO!'], magnet: ['C', 'Two little birds, and now everybody loves me!'], globe: ['S', 'Sabai, sabai. No rush.'] };
export const HURTTALK = [['C', 'Oof! Mai pen rai! I’m okay!'], ['C', 'I meant to do that.'], ['S', 'Shake it off, brave one.'], ['C', 'Bonk. Again! Again!']];
export const NEARTALK = [['C', 'Whoosh! Did you see?'], ['S', 'That was close, silly.'], ['C', 'Like a motorbike in Bangkok!']];
export const BARKTALK = [['C', 'Woof! That means sawasdee!'], ['C', 'Hong hong! That’s woof in Thai.'], ['S', 'Good bark! Very good bark!']];
export const COUNTS = [[50, 'C', 'Fifty! That’s one very long skewer!'], [100, 'S', 'A hundred! Somebody will write that number down.'], [200, 'C', 'My tummy says khop khun!'], [350, 'S', 'The whole street is clapping.'], [500, 'S', 'Five hundred. Best dog. Best dog ever.'], [555, 'C', 'Five five five! HA HA HA!'], [750, 'C', 'I found all of them! There are more?!'], [1000, 'S', 'A thousand treats, and still that same smile.'], [1500, 'C', 'I could do this forever!'], [2000, 'S', 'Forever sounds about right.']];
/** The names of the events are the game's own; what they are here: the monsoon, water week, Uncle Krahang and an order that was much too spicy. */
export const EVENTS = { blizzard: { name: 'Monsoon!', gloss: 'Follow the star’s light.', talk: ['S', 'Five minutes of rain. All of the rain.'], end: 'And it’s sunny again.' }, ice: { name: 'Songkran!', gloss: 'Water everywhere. Paws slide, turn a little early.', talk: ['C', 'They SPLASHED me! Again! Again!'], end: 'Dry already.' }, santa: { name: 'Uncle Krahang!', gloss: 'Treats are falling!', talk: ['H', 'Mind your heads! Dinner is coming down!'], end: 'Bye-bye, Uncle!' }, wind: { name: 'Twenty chillies!', gloss: 'Pet mak! Everything runs faster.', talk: ['C', 'HOT! HOT HOT HOT HOT!'], end: 'Milk. Ahhh.' } };
export const HITS = [['Bonk!', 'Two hearts left.'], ['Oopsie!', 'One heart left. Careful now.']];
/** The ten endings: what is said at which second, and what the result says. The kites (balloons) take theirs from FLIGHTS and CLOSERS below. */
export const ENDS = {
  balloons: { say: [[2.8, ['H', 'You look tired, little one. Hold these.']], [5.3, ['C', 'For me? I’m going UP!']], [7.6, ['S', 'Come on, Choky. I know the way.']]] },
  mookata: { say: [[2, ['N', 'Sit down, dear. We ordered for five.']], [4.4, ['C', 'Pork! Soup! Pork IN the soup!']], [6.3, ['N', 'Eat, eat! You’re all bones. So am I.']]], title: 'Mookata with the neighbours', text: 'Two aunties, one lady from the banana trees and a very hot grill. Choky ate for all of them.' },
  penguins: { say: [[1.5, ['P', 'Got you! …You look tired. Hop on.']], [4.6, ['C', 'Tuk-tuk taxi! Faster!']]], title: 'Tuk-tuk taxi', text: 'They came for their pork and stayed for the cuddles. Special price for good dogs: nothing.' },
  star: { say: [[1.7, ['S', 'You ran so well. Want to see something?']], [4.4, ['C', 'It’s so sparkly up here!']]], title: 'Up with the star', text: 'From up there, the night market looks like a second sky. It smells better, too.' },
  naga: { say: [[1.6, ['C', 'The road is WET! The road has a FACE!']], [2.9, ['S', 'That’s the naga of the great river. Say hello nicely.']], [5.2, ['C', 'I’m riding a RIVER!']]], title: 'Naga rider', text: 'The guardian of the river heard good paws up there and wanted to see them.' },
  snowball: { say: [[1, ['C', 'Whoa, whoa, WHOA!']], [5.5, ['C', 'Again! I’ve still got some behind my ear!']]], title: 'Sticky dog', text: 'Choky rolled up all the sticky rice in Isan, and will be finding it until Thursday.' },
  house: { say: [[2.1, ['S', 'Look, Choky. Home came to you.']], [5, ['C', 'My house! My bowl! My everything!']]], title: 'Home sweet home', text: 'Shoes off, all four of them. The rice is warm and the floor is cool.' },
  party: { say: [[1.4, ['P', 'Fine. We’ll share the skewer.']], [4.2, ['C', 'Best! Party! Ever!']]], title: 'Moo ping party', text: 'One skewer, four friends, three pieces. Somebody ate the stick.' },
  aircon: { say: [[1.8, ['C', 'What’s that? It’s COLD in there!']], [3, ['S', 'Ding-dong! Good evening, and welcome!']], [5.8, ['C', 'I’m not in the way. Step over me.']]], title: 'The best spot in Thailand', text: 'Right in front of the doors, where the cold comes out. Nobody will ever move that dog.' },
  cloud: { say: [[1.4, ['S', 'Your cloud is here, Choky.']], [4.6, ['C', 'It’s made of SUGAR! I licked it!']]], title: 'Sugar cloud', text: 'Pink, soft and sweet, straight from the temple fair. It was a bit smaller when it landed.' } };
/** What the result says, by what the dog ran into last. */
export const FLIGHTS = { bigdrum: ['Boom', 'They heard that three temples away.'], club: ['Lost property', 'The giant says thank you. And sorry.'], bowlroll: ['Bowled over', 'A very small dog in a very big bowl.'], cabinet: ['Closed book', 'The library asks for a little more quiet.'], catfish: ['Fish out of water', 'It wanted bread. It got a corgi hug.'], turtles: ['Overtaken', 'By three turtles. At once.'], greatbell: ['Ding dong', 'It rang for eleven minutes. So did Choky.'], fortune: ['Number nine', 'It says: today, look where you’re going.'], skylamp: ['Light headed', 'Off with the lanterns, straight for the moon.'],
  default: ['Up, up and away', 'Uncle Krahang brought kites, and up they went.'], stools: ['Take a seat', 'The stool was very small. The bump was not.'], sausages: ['Wurst luck', 'If it has to be something, let it be sausages.'], steamer: ['Bun appétit', 'Seven baskets fell. Not one bun was wasted.'], noodles: ['One bowl, to go', 'There are still noodles on both ears.'], durians: ['King of fruits', 'Pointy outside, custard inside. A bit like Cony.'], tuktuk: ['Special price', 'They forgave the pork. They kept the stick.'], salapao: ['Bun in the sun', 'Hit by a pillow made of dinner.'], ghostpots: ['Somebody’s home', 'The pot said ouch first.'], bananatree: ['Good evening, Lady', 'She caught you with a leaf, and it smelled of flowers.'], pretlegs: ['Big shoes to fill', 'He was so sorry that he whistled for an hour.'], krasue: ['Heads up', 'Auntie is fine. Auntie says you should eat more.'], naksarm: ['When life gives you limes', 'She patted your head on the way back up.'], waterjars: ['Splash zone', 'Somebody in the jar gave it a nine.'], zebras: ['Zebra crossing', 'Look left, look right, look at the stripes.'], livezebra: ['Zebra crossing', 'It was crossing. So were you.'], luckystall: ['Lucky you', 'Ticket number: the place where it hurts.'], milestone: ['Ha ha ha', 'The stone thought it was funny.'], bigsoda: ['Fizzy feeling', 'Hic. Hic. Up you go.'], wires: ['Good connection', 'The gecko called it: seven times lucky.'],
  candyfloss: ['Sweet dreams', 'Sticky on the outside, happy on the inside.'],
  balloons: ['Pop star', 'Twenty-four balloons and one nose.'],
  bumper: ['No brakes', 'That’s what bumper cars are for.'],
  rubberduck: ['Quack attack', 'Hit by the happiest thing in the street.'],
  bigpistol: ['Water you doing', 'Dry for eleven minutes. A Songkran record.'],
  catbike: ['Signed for', 'One dog, delivered. The cat wants five stars.'],
  vending: ['Out of order', 'It took the coin and kept the dog.'],
  mtrain: ['Mind the gap', 'The market folded up. Somebody didn’t.'],
  monitor: ['Tongue tied', 'It licked you once and lost interest.'],
  bowltower: ['Boat noodles, extra dog', 'Forty-one bowls. Now forty-one hundred pieces.'],
  fireball: ['Warm welcome', 'It said sorry in bubbles.'],
  nagaguard: ['Snake it easy', 'Four hundred years on guard, and now this.'],
  talai: ['Round and round', 'It went everywhere, and you were there.'],
  bigmask: ['Nose to nose', 'His was longer.'],
  dancer: ['Hip check', 'He was only on the second verse.'],
  bigberry: ['Berry sorry', 'It’s made of plaster. The bite marks prove it.'],
  kettle: ['Tea time', 'One lump or two? One. On the forehead.'],
  calf: ['Heavy hug', 'She thought you were a very small elephant.'],
  rollcabbage: ['Eat your greens', 'This time the greens started it.'],
  beachball: ['Having a ball', 'Usually you chase it. Usually.'],
  hermit: ['Pinched', 'It’s a small crab with a big opinion.'],
  
  bag: ['The bag won', 'On points, in the first round.'],
  jab: ['Knock knock', 'Who’s there? Glove.'],
  boxer: ['Technical knockout', 'He helped you up and gave you a towel.'],
  gong: ['Saved by the gong', 'Well, stopped by it.'],
  ladder: ['Bad luck', 'You’re supposed to go round. Everybody knows that.'],
  rolldurian: ['King of the road', 'It didn’t even slow down.'],
  durianbranch: ['Heads up!', 'The farmer said mai pen rai. The durian said nothing.'] };
export const CLOSERS = ['That tail wagged all the way up.', 'Good dogs always get another go. Mai pen rai!', 'If you see a kite in the sky, that’s Choky saying hello.', 'Everybody on the street looked up and smiled.', 'One “kin khao?” and Choky floats right back down.'];
/** Where the road splits and the player picks a side. */
export const WAYTALK = [['S', 'Left or right? Both have food.'], ['C', 'I follow the smell of moo ping!'], ['S', 'The sign is sure. Are you?']];
/** Where a lane is missing: what it says before the first one of a run, what the result says after a fall, and what they call. */
export const GAPS = { warn: ['The road has caved in!', 'Stay on the lanes that are left.'], fell: ['Into the khlong', 'The lotus was lovely. The water was warm.'], talk: [['S', 'The khlong is down there! Stay up here!'], ['C', 'Somebody will fix it. After lunch.']] };
export const TEACH = { tall: ['← →', 'Too tall to jump. Follow the star!', 'Swipe'], low: ['↑', 'Jump over it', 'Swipe up'], high: ['↓', 'Slide under on your tummy', 'Swipe down'], bark: ['Space', 'It says WOOF! Bark it out of the way!', 'Tap'] };

/** One dog: name and colour, the line under his name, how a run ends, the ability, and lines of his own. Lines are written one after the other with | between them; S: is the star. */
const say = s => s.split('|').map(t => t.startsWith('S: ') ? ['S', t.slice(3)] : ['C', t]);
const dog = (name, colour, about, end, ability, how, talk, idle, look) => ({ ABOUT: about, HOWEND: end, ABILITY: { name: ability, how, talk: say(talk) }, WHO: { ...WHO, C: [name, colour] }, IDLE: [...say(idle), ...IDLE.slice(1)], LOOKTALK: [...say(look), ...LOOKTALK.slice(3)] });
const UP = 'and he flies away.', RIDE = 'and takes him for a ride.', HOME = 'and a ride home.';
export const ONLY = {
  choky: dog('Choky', '#ffc36a', 'White eyebrows, giraffe vest, the widest smile', UP, 'No Walk?!', 'No walk today? Choky grabs his doll and swings it round and round. Nothing close to him stays standing, in any lane.', 'No walk?! Then the teddy gets it!|S: Oh dear. Somebody said “later”.|Grrrr! Round and round!|I’m not angry. The TEDDY is angry.', 'My legs are small. My heart is big.|Look at my vest. It has giraffes. The zebras are jealous.', 'Hi! It’s you!|I see you!'),
  cony: dog('Cony', '#a8f0c0', 'Tiny paws, piggy vest, sees everything', RIDE, 'Boing Boing!', 'Too excited to run! Cony bounces from lane to lane, over everything, and every landing pops what is near and pulls in treats.', 'I’M SO HAPPY I CAN’T STAY DOWN!|Up! Down! Up! UP!|S: All four paws, Cony. On the ground. Please.|Boing! That’s a word! BOING!', 'I am the biggest elephant here.|I saw that ghost first. It was scared of ME.|I barked at a chilli. I won.', 'Hmm. It’s you.|I see you. I see everything.'),
  brown: dog('Brown', '#e8b98a', 'A lion’s mane, dark folded ears, always on duty', RIDE, 'Pee Force!', 'Brown has held it all day. He lifts a leg and hoses the whole road from left to right, looking you straight in the eye. Don’t sniff the yellow flowers.', 'This is mine now. And this. And this.|S: Brown. BROWN. Not on the banana tree!|I’ve been holding it since Songkran.|S: Nobody sniff the yellow flowers!', 'All quiet in the soi. I’ll keep checking.|It’s not fluff. It’s a mane. In this heat.|S: The whole street sleeps well when you’re on watch.', 'You’re still there. Good.|I’ve got this. I’ve got you.'),
  tco: dog('Tco', '#ffb066', 'Two tan eyebrows, a bandana, dressed for the party', RIDE, 'Beep Beep!', 'Tco jumps into his jeep, the fastest thing on the planet. It never stops drifting, from lane to lane, and bumps everything out of the way.', 'Beep beep! Bangkok style!|Finally! My own car!|S: Who gave him the keys?|Window down. There is no window. Perfect!', 'My bandana is checked now, like Grandpa’s! It’s a towel too!|Are we there yet? I love not being there yet.|S: You’re the best-dressed dog on the street.', 'Did you get my good side? Both are.|Hi! It’s me! And it’s you!'),
  jinny: dog('Jinny', '#ffe2a8', 'Very short legs, very fast, a smile up to his ears', RIDE, 'Zoom King!', 'Jinny’s short legs go so fast that you can’t see them. He zigzags all over the road by himself, dodges everything and brings in every treat. You just watch.', 'You blink, I win!|Hands off! I’m driving my legs!|S: Was that… was that Jinny?|Short legs? FAST legs!', 'Is this fast? I can do faster.|My legs are short so they get there sooner.|S: Even the motorbikes let you through.', 'You’re still here! You’re quick too!|Hi! Bye! Hi again!'),
  jasmine: dog('Jasmine', '#ffc98a', 'Big ears, black mask, world champion of hide and seek', RIDE, 'Peek-a-Boo!', 'Jasmine dives into the costume of a Phi Ta Khon ghost, and only his ears stick out of the hat. Everybody thinks the ghost is real and flies out of the way. Then he jumps out, everything close by gets a fright, and he brings the treats he found.', 'I’m a ghost! WooOOOoof!|There’s no dog in here. Only a ghost. With ears.|S: Where did he go? …Oh. I see two ears.|Ready or not, here I BOO!', 'That jar would be a good hiding place. Somebody’s in it already.|If I close my eyes, I’m invisible.|S: The ghosts want you on their team.', 'Found you!|I can see you! Your turn to hide!'),
  esper: dog('Esper', '#ffd987', 'Long back, silky ears, sunshine on short legs', RIDE, 'Looooong Dog!', 'Esper’s front runs far ahead while the back stays here. Everything in his lane goes. Change lane and all of him sweeps across.', 'My front is going! Back, are you coming?|I can see Chiang Mai from here!|S: How much of you IS there?|Loooooooooong!', 'My ears are flying! Are yours?|Is my tail still coming? Good!|S: You’re as long as a longtail boat.', 'It’s YOU! Hi! Hi!|Did you see that? I did that!'),
  murphy: dog('Murphy', '#b9c6de', 'A hundred percent extrovert, talks to thunder', HOME, 'Hush, Thunder!', 'Murphy jumps at a thundercloud to bite it, left and right, and the cloud answers back. Every answer is lightning, and it hits whatever stands in all three lanes. After a while Murphy goes indoors and cries, because the thunder still won’t stop. It doesn’t stop clearing the road either.', 'YOU! Up there! Say that AGAIN!|S: Murphy, it’s the rainy season.|I can do this for an HOUR!|I told it to stop! It didn’t STOP!', 'I know everybody in this soi. And their aunties.|It rains every day here? EVERY day? I’ll need water for my voice.|S: The whole market says hello, Murphy.', 'HI! It’s YOU! Have you eaten?|What’s your name? What’s your nickname?'),
  penny: dog('Penny', '#ff9cc4', 'A thousand percent introvert, best friends with a cushion', HOME, 'Do Not Disturb!', 'Penny doesn’t go out, so the room comes along. Asleep on a cushion, and eating at the same time, Penny lets the days go by. Every third day there’s a bit more Penny, and the thump clears all three lanes. In between, the room pushes its own lane empty, and treats come in by themselves.', 'The door is shut. That’s a message.|S: Asleep AND eating?|Day three. Everything is fine.|Mmf. Zzz. Mmf.', 'There’s a scooter that brings food to your DOOR. Why am I running?|I had plans today. They were a fan and a cushion.|S: You could say hello to the neighbours.', 'Oh. Somebody’s there.|You can stay if you’re quiet. Did you bring sticky rice?'),
  sunny: dog('Sunny', '#ffd89a', 'Talks to close friends only, and passes for a mouse', HOME, 'Totally a Mouse!', 'Sunny doesn’t talk to strangers, so Sunny goes undercover: two round ears, a long tail, and a whole herd of mice in front that hasn’t noticed a thing. Everybody in all three lanes shrieks and jumps out of the way.', 'Squeak. Squeak, squeak. Woof. …Squeak.|S: Every auntie is up on her stool!|I’m a mouse. Ask anybody. No, don’t ask anybody.|EEK! …That’s what mice say, isn’t it?', 'Forty degrees, no umbrella, and look. Still this colour.|I’d say hello, but I don’t know them. I’ll smile. That counts here.|S: Everybody wants to know which cream you use.', '…|Oh. It’s you. Then I can talk.'),
  gluta: dog('Gluta', '#ffe3c2', 'The smile that started it all', HOME, 'Big Smile!', 'Gluta turns round and smiles, with a slice of watermelon on her head, and the whole world smiles back. The sun comes up with a face like hers, a rainbow stands over the road, and flowers open on the tar. Everybody in front of her steps aside, in all three lanes.', 'Good evening! May I come through?|S: Look! The sun is smiling too!|There are flowers. On the road!|S: Don’t drop the melon!|Smile, and the road smiles back.', 'Land of Smiles? I think they mean me.|I had a bad day once. Then I had a good one.|S: You’re the politest dog I know.', 'Hello, you.|I’m smiling at you. Can you tell?'),
  gollum: dog('Gollum', '#d9a98c', 'Round, lazy, and awake for dinner', HOME, 'Gas Tank!', 'Gollum turns into a giant ถังแก๊ส, a Thai cooking gas cylinder as wide as the road, and bounces forward on it. Everything in all three lanes goes flying, and treats come along by themselves.', 'I’m not fat. I’m a gas tank.|S: That’s for the wok, Gollum.|Exactly. Dinner.|Boing. Boing. No legs needed.', 'Are we there yet?|This street is all restaurants. Why are we running PAST them?|S: You’re doing very well.|I know. When’s dinner?', 'What.|Do you have food? No? Then why are you looking?'),
  jumbo: dog('Jumbo', '#f0b27a', 'Big, gentle, and nearly always asleep', HOME, 'Power Nap!', 'Jumbo lies down on a mattress and looks at you with very heavy eyes, and the mattress keeps going. Every snore rolls over all three lanes and blows away whatever is in front.', 'I’ll just close my eyes for a moment.|I’m still looking at you. Zzz. Still looking.|S: Asleep. And still winning!|Zzzzz… woof… zzzzz…|Five more minutes.', 'Yaaawn.|I run best with my eyes closed.|S: Big paws, big heart.|It’s too hot to be awake.', 'Oh, it’s you. That’s nice.|Come and sit with me.'),
  nuan: dog('Nuan', '#ffeccb', 'Madam Kara, who only sits on cushions', HOME, 'Red Carpet!', 'Madam doesn’t walk. A red carpet rolls out ahead, and Nuan glides along it on her cushion. Whatever stands on the carpet had better not.', 'Madam Kara will be seated now.|S: Your cushion, Madam.|Clear the carpet. Thank you. Bye-bye.|One does not run. One arrives.', 'Chin up. Always.|A plastic stool? For ME?|S: You’re very graceful.|I know, darling.', 'Yes, it’s me.|No autographs. Fine, one.'),
  lukchin: dog('Lukchin', '#e8e4ee', 'Cute face, small paws, boss of the street', HOME, 'Meatball Strike!', 'Her name, ลูกชิ้น, is what Thai people call their meatballs. Lukchin bowls giant ones down all three lanes: fish, pork, beef, shrimp, fried ones and fish tofu, and now and then a whole skewer in chilli sauce, as wide as the road.', 'Fish! Pork! Beef! Shrimp! NEXT!|S: That’s a whole street stall!|Who wants a meatball? Everybody? GOOD.|S: Such a cute little face. RUN!|STRIKE! Next!', 'What are YOU looking at?|I’m not small. I’m concentrated.|This is MY soi now.', 'You’re with me. Nobody touches you.|What? Is it my hair?'),
  garden: dog('Garden', '#e8c08c', 'Three long legs, one tiny paw, no limits', HOME, 'Happy Tears!', 'Garden cries when somebody tells her that she is loved, because she is so happy. Everything in all three lanes turns into a heart that says รักนะ, “love you”, and flies to her, and the treats come too. The more hearts, the higher the tears.', 'You love me? ME?|S: รักนะ, Garden!|I’m not sad! I’m just SO HAPPY!|รักนะ? Waaah! I love you too!', 'One, two, three. One, two, three. It’s a waltz!|S: You run like a song.|A tuk-tuk has three wheels. It’s the best number.', 'Oh! You’re still there. Good.|My little paw says hi.'),
  sanim: dog('Sanim', '#f0a860', 'A thousand funny faces, and all for mango', HOME, 'Mango Chase!', 'The biggest mango in the world rolls across the road, left to right and back again, with Sanim after it. It flattens everything in all three lanes, and where that was, there are treats. In the end she gets it.', 'MANGO! COME BACK!|S: Is that… fruit?|HAHAHA! Look at it ROLL!|Mango season! ALL YEAR!', 'Hehehehe.|I pulled a face and a ghost fell over!|S: You have something in your teeth.|My TEETH are in my teeth! Look!', 'Take the picture! NOW!|Eeeeeeee!'),
  merle: dog('Merle', '#b8c4d8', 'The cleverest dog, and the cats’ favourite pillow', HOME, 'Cat Army!', 'Merle belongs to the cats. When Merle calls, they come: they run ahead in all three lanes and scratch the way clear, and one of them rides on top.', 'My masters are here!|S: So many cats!|I’m not in charge. I just carry them.|Meow! That means please.', 'Is my cat still on straight?|The cats know every fish stall in this street.|S: You think of everything.|I also think of dinner.', 'I knew you’d look now.|Is there a parcel for you? I’ll carry it.'),
  beta: dog('Beta', '#ffcf7a', 'Golden, unstoppable, eyes always half closed', HOME, 'Splash!', 'Beta loves water so much that the water comes to him. He surfs a wave as wide as the road, and nobody stays dry or standing.', 'SONGKRAN! SONGKRAN SONGKRAN!|S: Where does all that water come from?!|SURF’S UP!|I’m already wet! Come IN!', 'Faster! Can we go faster? I can go faster!|My eyes ARE open!|S: Don’t you get tired?|What’s tired?', 'HI! Hi! Hi! Hi!|I’m looking at you! These are my looking eyes!'),
  nomklong: dog('Nom Klong', '#cfe4ff', 'Milk carton by name, toy thief at heart', HOME, 'Toy Thief!', 'He never had a toy of his own, so Nom Klong takes everybody’s. He rides down the road on his little bed and steals whatever stands in all three lanes, and it lands on the bed as soft toys. Beta and Sanim jump up, bite into their ball and their mango and pull, but he always gets them back. In the end all three lie on top of the pile.', 'What toys?|S: Isn’t that Beta’s ball?|It followed me home.|S: And Sanim’s mango?|Finders, sleepers.', 'I counted my toys. All there. And two of Beta’s.|I used to run alone. This is better.|S: You don’t have to look back so often.|I know. I just like seeing you all there.', 'You again. Good.|Have you got a toy? Just asking.'),
};
