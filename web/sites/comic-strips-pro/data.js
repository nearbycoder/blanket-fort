// Sunday Funnies Press — Layouts, 24 Characters, 18 Scenic Backdrops, Bubbles & Comic Sound Stamps

export const LAYOUTS = [
  {
    id: '3-strip', name: '3-Panel Strip', count: 3,
    rects: [
      { x: 0, y: 0, w: 1 / 3, h: 1 },
      { x: 1 / 3, y: 0, w: 1 / 3, h: 1 },
      { x: 2 / 3, y: 0, w: 1 / 3, h: 1 },
    ],
  },
  {
    id: '4-grid', name: '4-Panel Grid', count: 4,
    rects: [
      { x: 0, y: 0, w: .5, h: .5 },
      { x: .5, y: 0, w: .5, h: .5 },
      { x: 0, y: .5, w: .5, h: .5 },
      { x: .5, y: .5, w: .5, h: .5 },
    ],
  },
  {
    id: '4-hero', name: '4-Panel Feature', count: 4,
    rects: [
      { x: 0, y: 0, w: 1, h: .46 },
      { x: 0, y: .46, w: 1 / 3, h: .54 },
      { x: 1 / 3, y: .46, w: 1 / 3, h: .54 },
      { x: 2 / 3, y: .46, w: 1 / 3, h: .54 },
    ],
  },
  {
    id: '6-sunday', name: '6-Panel Sunday', count: 6,
    rects: [
      { x: 0, y: 0, w: 1 / 3, h: .5 },
      { x: 1 / 3, y: 0, w: 1 / 3, h: .5 },
      { x: 2 / 3, y: 0, w: 1 / 3, h: .5 },
      { x: 0, y: .5, w: 1 / 3, h: .5 },
      { x: 1 / 3, y: .5, w: 1 / 3, h: .5 },
      { x: 2 / 3, y: .5, w: 1 / 3, h: .5 },
    ],
  },
];
export const LAYOUT_MAP = Object.fromEntries(LAYOUTS.map((l) => [l.id, l]));

export const CHARACTERS = [
  { id: 'leo', name: 'Leo Explorer', kind: 'kid', color: '#f3c399', outfit: '#3f9fdc', hair: '#59331e', badge: '🧢' },
  { id: 'maya', name: 'Maya Maker', kind: 'kid', color: '#c4865a', outfit: '#e85d75', hair: '#231b26', badge: '🔧' },
  { id: 'sam', name: 'Sam Skater', kind: 'kid', color: '#f7d5b5', outfit: '#2fb98a', hair: '#d9822b', badge: '🛹' },
  { id: 'pip', name: 'Pip Astro', kind: 'kid', color: '#8f5a3c', outfit: '#f4a236', hair: '#1d1924', badge: '🚀' },
  { id: 'bear', name: 'Barnaby Bear', kind: 'bear', color: '#a87043', outfit: '#d94e4e', hair: '#6e4526', badge: '🐻' },
  { id: 'fox', name: 'Rusty Fox', kind: 'fox', color: '#ee7a2e', outfit: '#2a9d8f', hair: '#fff5e6', badge: '🦊' },
  { id: 'cat', name: 'Whiskers Cat', kind: 'cat', color: '#6b75a6', outfit: '#f28bb2', hair: '#dfe4f7', badge: '🐱' },
  { id: 'pup', name: 'Biscuit Pup', kind: 'pup', color: '#e6b87d', outfit: '#3f88c5', hair: '#9c6835', badge: '🐶' },
  { id: 'owl', name: 'Hooty Owl', kind: 'owl', color: '#8c6142', outfit: '#f4c95d', hair: '#f5e6cc', badge: '🦉' },
  { id: 'frog', name: 'Hopper Frog', kind: 'frog', color: '#59b34d', outfit: '#ffd354', hair: '#b8f2a6', badge: '🐸' },
  { id: 'penguin', name: 'Splash Peng', kind: 'penguin', color: '#2b334f', outfit: '#e85d5d', hair: '#ffffff', badge: '🐧' },
  { id: 'bunny', name: 'Peaches Bun', kind: 'bunny', color: '#f5ccd9', outfit: '#7b68ee', hair: '#ffffff', badge: '🐰' },
  { id: 'dino', name: 'Chomp Dino', kind: 'dino', color: '#45a86b', outfit: '#f4a236', hair: '#b5e878', badge: '🦖' },
  { id: 'robot', name: 'Sparky Bot', kind: 'robot', color: '#a8b5cf', outfit: '#3f9fdc', hair: '#ff5c5c', badge: '🤖' },
  { id: 'duck', name: 'Capt. Duck', kind: 'duck', color: '#ffd94a', outfit: '#2858a8', hair: '#f28c28', badge: '🦆' },
  { id: 'octo', name: 'Ollie Octo', kind: 'octo', color: '#9a6cf0', outfit: '#ffd369', hair: '#d2b8ff', badge: '🐙' },
  { id: 'lion', name: 'Sunny Lion', kind: 'lion', color: '#f2b138', outfit: '#3f9fdc', hair: '#c95e1a', badge: '🦁' },
  { id: 'zebra', name: 'Ziggy Zebra', kind: 'zebra', color: '#f7f7f7', outfit: '#ef476f', hair: '#24222c', badge: '🦓' },
  { id: 'turtle', name: 'Tilly Turtle', kind: 'turtle', color: '#6dbf73', outfit: '#3b7a4a', hair: '#ffd369', badge: '🐢' },
  { id: 'hippo', name: 'Puddles Hippo', kind: 'hippo', color: '#9c8cb8', outfit: '#4ecdc4', hair: '#c9bddb', badge: '🦛' },
  { id: 'monkey', name: 'Gizmo Monk', kind: 'monkey', color: '#8f5a38', outfit: '#ffd166', hair: '#f0cfa6', badge: '🐵' },
  { id: 'alien', name: 'Cosmo Alien', kind: 'alien', color: '#7ee081', outfit: '#7c5cbf', hair: '#ffe066', badge: '👽' },
  { id: 'mouse', name: 'Knight Mouse', kind: 'mouse', color: '#b5b8c7', outfit: '#d94e4e', hair: '#f7b2c4', badge: '🐭' },
  { id: 'dragon', name: 'Sir Dragon', kind: 'dragon', color: '#3aa88b', outfit: '#f4c95d', hair: '#ff6b4a', badge: '🐲' },
];
export const CHAR_MAP = Object.fromEntries(CHARACTERS.map((c) => [c.id, c]));

export const MOODS = [
  { id: 'happy', name: 'Happy' },
  { id: 'surprised', name: 'Whoa!' },
  { id: 'silly', name: 'Silly' },
  { id: 'heroic', name: 'Hero' },
  { id: 'sleepy', name: 'Sleepy' },
  { id: 'grumpy', name: 'Grumpy' },
];

export const POSES = [
  { id: 'stand', name: 'Stand' },
  { id: 'wave', name: 'Wave' },
  { id: 'jump', name: 'Jump!' },
  { id: 'run', name: 'Dash' },
];

export const BACKDROPS = [
  { id: 'park', name: 'Sunny Park', sky1: '#7fd0f5', sky2: '#d8f3ff', ground: '#6fc267', kind: 'park' },
  { id: 'city', name: 'City Roof', sky1: '#f5b26b', sky2: '#ffe7b3', ground: '#6a6f82', kind: 'city' },
  { id: 'space', name: 'Outer Space', sky1: '#141938', sky2: '#2e2a66', ground: '#6f7396', kind: 'space' },
  { id: 'beach', name: 'Sandy Beach', sky1: '#68c3f2', sky2: '#c9f0ff', ground: '#f5d487', kind: 'beach' },
  { id: 'kitchen', name: 'Cozy Kitchen', sky1: '#ffe6b8', sky2: '#fff4dc', ground: '#d98a5b', kind: 'kitchen' },
  { id: 'school', name: 'Classroom', sky1: '#d9ebd5', sky2: '#eef7ec', ground: '#c9a473', kind: 'school' },
  { id: 'castle', name: 'Castle Gate', sky1: '#6e5c9e', sky2: '#b39cd9', ground: '#788078', kind: 'castle' },
  { id: 'snow', name: 'Snowy Peaks', sky1: '#6ca0d9', sky2: '#d9eeff', ground: '#f2f9ff', kind: 'snow' },
  { id: 'forest', name: 'Magic Woods', sky1: '#569c84', sky2: '#b5e3c7', ground: '#4a854c', kind: 'forest' },
  { id: 'circus', name: 'Circus Tent', sky1: '#f26a6a', sky2: '#fff4d4', ground: '#e8b658', kind: 'circus' },
  { id: 'pirate', name: 'Pirate Deck', sky1: '#5db4e3', sky2: '#cceeff', ground: '#9c6638', kind: 'pirate' },
  { id: 'reef', name: 'Coral Reef', sky1: '#1d78a6', sky2: '#54c5d9', ground: '#e6c585', kind: 'reef' },
  { id: 'burst-red', name: 'Action Red', sky1: '#ef473a', sky2: '#ff9a52', ground: null, kind: 'burst' },
  { id: 'burst-gold', name: 'Zap Yellow', sky1: '#ffd23f', sky2: '#fff3a3', ground: null, kind: 'burst' },
  { id: 'burst-blue', name: 'Zoom Blue', sky1: '#2e86de', sky2: '#7bd4ff', ground: null, kind: 'burst' },
  { id: 'night', name: 'Starry Yard', sky1: '#1c244f', sky2: '#3f4b8c', ground: '#375e48', kind: 'night' },
  { id: 'rain', name: 'Rainy Street', sky1: '#637a94', sky2: '#a6bacf', ground: '#5c6673', kind: 'rain' },
  { id: 'paper', name: 'Newsprint', sky1: '#fbf3de', sky2: '#f3e7c8', ground: null, kind: 'paper' },
];
export const BACKDROP_MAP = Object.fromEntries(BACKDROPS.map((b) => [b.id, b]));

export const STAMPS = [
  { id: 'pow', text: 'POW!', bg: '#ff5247', fg: '#ffe95c' },
  { id: 'boing', text: 'BOING!', bg: '#3f9fdc', fg: '#ffffff' },
  { id: 'splat', text: 'SPLAT!', bg: '#73d64b', fg: '#1c2b12' },
  { id: 'zzz', text: 'ZZZ...', bg: '#7f6ae0', fg: '#fff5b8' },
  { id: 'zap', text: 'ZAP!', bg: '#ffd23f', fg: '#1f1b24' },
  { id: 'whoosh', text: 'WHOOSH!', bg: '#32c7c2', fg: '#ffffff' },
  { id: 'bam', text: 'BAM!', bg: '#ff8a3d', fg: '#fff7d6' },
  { id: 'haha', text: 'HA HA!', bg: '#f272a8', fg: '#ffffff' },
  { id: 'bonk', text: 'BONK!', bg: '#f4c95d', fg: '#781d1d' },
  { id: 'tada', text: 'TA-DA!', bg: '#9b5de5', fg: '#ffe95c' },
];
export const STAMP_MAP = Object.fromEntries(STAMPS.map((s) => [s.id, s]));

export const BUBBLE_KINDS = [
  { id: 'speech', name: 'Speech' },
  { id: 'thought', name: 'Thought' },
  { id: 'shout', name: 'Shout!' },
  { id: 'caption', name: 'Caption' },
];
