import { COLOURS } from '/shared/paint.js';

// Five crayon boxes, 15 crayons each (75 crayons in all).
export const PALETTES = [
  {
    id: 'classic',
    name: 'Classic',
    swatches: ['#e2332b', '#ffc926', '#2f7fe0'],
    colours: [...COLOURS],
    names: [
      'Tomato red', 'Tangerine', 'Marigold', 'Apple green', 'Pine green',
      'Aqua', 'Sky blue', 'Cobalt', 'Grape', 'Bubblegum',
      'Peach', 'Chestnut', 'Midnight', 'Pebble grey', 'Snow white',
    ],
  },
  {
    id: 'pastel',
    name: 'Pastel',
    swatches: ['#ff9aa2', '#fff0a8', '#a2d2ff'],
    colours: [
      '#ff9aa2', '#ffb7b2', '#ffdac1', '#fff0a8', '#e2f0cb',
      '#b5ead7', '#9ee6dc', '#a2d2ff', '#bdb2ff', '#d8b4fe',
      '#ffc6ff', '#f4b6c2', '#d7b899', '#7d7a8c', '#fffdf7',
    ],
    names: [
      'Strawberry milk', 'Blush pink', 'Apricot cream', 'Buttercup', 'Pistachio',
      'Mint frost', 'Seafoam', 'Baby sky', 'Periwinkle', 'Lavender',
      'Cotton candy', 'Rosebud', 'Oatmilk', 'Soft slate', 'Vanilla',
    ],
  },
  {
    id: 'berry',
    name: 'Berry',
    swatches: ['#d62839', '#ffa630', '#9b5de5'],
    colours: [
      '#9e1946', '#d62839', '#ef476f', '#ff6b6b', '#ff8c61',
      '#ffa630', '#ffd166', '#ffe8a3', '#ff99c8', '#d972ff',
      '#9b5de5', '#6a1b9a', '#4a1942', '#c08497', '#fff5eb',
    ],
    names: [
      'Mulberry', 'Cherry', 'Raspberry', 'Coral', 'Sunset orange',
      'Mango', 'Honey gold', 'Lemonade', 'Peony', 'Orchid',
      'Amethyst', 'Plum', 'Blackberry', 'Dusty rose', 'Cream',
    ],
  },
  {
    id: 'ocean',
    name: 'Ocean',
    swatches: ['#00a896', '#56cfe1', '#52b788'],
    colours: [
      '#0b3954', '#087e8b', '#00a896', '#02c39a', '#56cfe1',
      '#72efdd', '#90e0ef', '#1b4332', '#2d6a4f', '#52b788',
      '#95d5b2', '#d9ed92', '#e9c46a', '#a98467', '#f0f7f4',
    ],
    names: [
      'Deep sea', 'Lagoon', 'Teal wave', 'Mermaid mint', 'Turquoise',
      'Surf sparkle', 'Glacier', 'Evergreen', 'Fern', 'Moss',
      'Sage leaf', 'Lime sprout', 'Beach sand', 'Driftwood', 'Sea shell',
    ],
  },
  {
    id: 'neon',
    name: 'Space',
    swatches: ['#ff006e', '#ccff00', '#00bbf9'],
    colours: [
      '#ff006e', '#ff2a85', '#ff5400', '#ffbe0b', '#ccff00',
      '#38ff62', '#00f5d4', '#00bbf9', '#3a86ff', '#8338ec',
      '#c77dff', '#f15bb5', '#5c6080', '#141526', '#f8f9fa',
    ],
    names: [
      'Laser pink', 'Hot magenta', 'Comet orange', 'Solar flare', 'Alien lime',
      'Radioactive green', 'Cyber mint', 'Electric cyan', 'Hyper blue', 'Nebula violet',
      'Starlight lilac', 'Supernova', 'Moon rock', 'Outer space', 'Star white',
    ],
  },
];
