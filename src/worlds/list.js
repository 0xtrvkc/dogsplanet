// Every world the player can choose, as the cards show them. To add one: make a folder with the same files as christmas/ and put it here.
// file: its page when the game is played from the computer. path: its page on the website.
export const WORLDS = [
  { id: 'christmas', name: 'Christmas', sub: 'Sixteen snowy places, and it never ends', file: 'DogsPlanet.html', path: '/' },
  { id: 'magic', name: 'Magic World', sub: 'Sixteen places and a castle on a tortoise', file: 'MagicWorld.html', path: '/magic/' },
  { id: 'smiles', name: 'Land of Smiles', sub: 'Sixteen places, and ghosts who wave', file: 'LandOfSmiles.html', path: '/smiles/' },
  { id: 'lullwood', name: 'Lullwood', sub: 'Sixteen dreams of a sleeping forest', file: 'Lullwood.html', path: '/lullwood/' },
  { id: 'underfoot', name: 'Underfoot', sub: 'Sixteen places for a very small dog', file: 'Underfoot.html', path: '/underfoot/' },
  { id: 'time', name: 'Time Travel', sub: 'Sixteen times, and none of them is now', file: 'TimeTravel.html', path: '/time/' },
  { id: 'body', name: 'Head to Toe', sub: 'Sixteen places, and all of them are you', file: 'HeadToToe.html', path: '/body/' },
  { id: 'salty', name: 'Salty Paws', sub: 'Sixteen islands, and somebody let the sea out', file: 'SaltyPaws.html', path: '/salty/' },
];
/** Shown on the choosing screen, not playable yet. */
export const SOON = { name: 'More worlds', sub: 'Coming later' };
