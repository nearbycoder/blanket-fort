// Ponds to cross, and the friends who wait on the other side.
// water: three colours, top to bottom. pad: [edge, top, kind]. air: what floats about. reeds: two stalk colours and a top, or nothing.
export const PONDS = [
  { name: 'Moonlit pond', water: ['#0b2a5e', '#0f5a7a', '#073a4a'], orb: '#fff3c4', reeds: ['#1f7a4a', '#2f9a52', '#8a5a2c'], pad: ['#1c6b45', '#5cc46a', 'lily'], air: 'fireflies', hops: 0 },
  { name: 'Sunny pond', water: ['#8fdcff', '#3fb4d8', '#1a7fa8'], orb: '#ffe25a', reeds: ['#3f9a3a', '#62bd4a', '#a8682c'], pad: ['#2a7a3a', '#7fd65a', 'lily'], air: 'butterflies', hops: 0 },
  { name: 'Snowy pond', water: ['#c9d8f5', '#7fa8d8', '#3f6aa8'], orb: '#ffffff', reeds: ['#8fb0c8', '#b8d0e0', '#ffffff'], pad: ['#6f9ac8', '#f2f9ff', 'ice'], air: 'snow', hops: 0 },
  { name: 'Jungle pool', water: ['#1f6a4a', '#138a7a', '#0a4a4a'], orb: '#c8f07a', reeds: ['#0f6a2f', '#2a9a3a', '#e0487a'], pad: ['#0f5a3a', '#a8d84a', 'lily'], air: 'butterflies', hops: 10 },
  { name: 'Sunset pond', water: ['#ff8a5a', '#d8487a', '#5a2a7a'], orb: '#ffd23a', reeds: ['#4a1f4a', '#6a2a5a', '#2a0f3a'], pad: ['#7a1f4a', '#ff9ab8', 'lily'], air: 'fireflies', hops: 25 },
  { name: 'Rainy puddle', water: ['#6a7f9a', '#4a6a8a', '#2a4460'], orb: null, reeds: ['#3a6a4a', '#4f8a5a', '#7a5a3a'], pad: ['#2a5a4a', '#6ab88a', 'lily'], air: 'rain', hops: 45 },
  { name: 'Biscuit bay', water: ['#ffe0ea', '#f7a8c8', '#c85a98'], orb: '#ff7ab0', reeds: ['#ff6a8a', '#ffffff', '#7a3a1f'], pad: ['#9a5a22', '#e8b05a', 'biscuit'], air: 'sprinkles', hops: 70 },
  { name: 'Puddle in space', water: ['#0a0624', '#2a1258', '#120a3a'], orb: '#b8a0ff', reeds: null, pad: ['#4a3f78', '#a79ad8', 'rock'], air: 'stars', hops: 100 },
];
// skin, belly, and something to wear.
export const FRIENDS = [
  ['Bubbles', '#6fd0e8', '#e6fbff', 'bow', 'Can burp the alphabet as far as J.'], ['Sir Hopsalot', '#8b7ad8', '#ece6ff', 'crown', 'King of one log.'], ['Pickle', '#a8c83a', '#f6fbc8', 'cap', 'Smells a bit of vinegar. Nobody minds.'], ['Granny Croak', '#c89a6a', '#fff0dc', 'specs', 'Remembers when this was all puddle.'],
  ['Marmalade', '#ff9a3a', '#fff0c8', 'flower', 'Sticky, but in a nice way.'], ['Professor Plop', '#5a9ad8', '#e0f0ff', 'specs', 'Has counted every fly in the world. Twice.'], ['Rosie', '#ff8ab0', '#ffe8f0', 'bow', 'Blushes when she lands.'], ['Moss', '#4a8a4a', '#d0e8b0', 'leaf', 'Sat still so long that somebody watered him.'],
  ['Captain Splosh', '#3fb8a0', '#dcfff4', 'pirate', 'Lost his ship. It was a leaf.'], ['Twinkle', '#d8b03a', '#fffbd0', 'crown', 'Glows in the dark, or says she does.'], ['Wellington', '#7a8a9a', '#eef2f6', 'cap', 'Owns four boots.'], ['Tiny', '#e0584a', '#ffe0d8', 'party', 'The biggest frog here.'],
  ['Doctor Ribbit', '#ffffff', '#dff0ff', 'specs', 'Says you should eat more flies.'], ['Pippin', '#8ad84a', '#f4ffd8', 'flower', 'Can jump over a daisy. Just.'], ['Midnight', '#3a3f78', '#b8c0f0', 'party', 'Only awake for snacks.'], ['Bernard', '#b88ad0', '#f6e8ff', 'pirate', 'Is actually a toad. Shh.'],
];
