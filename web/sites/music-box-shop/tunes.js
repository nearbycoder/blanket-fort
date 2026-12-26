// The Music Box Shop — 15-note scale, 6 wood finishes, 6 dancing figurines, and 24 classic & original tunes.

// 15 sparkling music-box notes from C5 (idx 0) to C7 (idx 14)
export const NOTES = [
  { name: 'C5', freq: 523.25, pent: true },
  { name: 'D5', freq: 587.33, pent: true },
  { name: 'E5', freq: 659.25, pent: true },
  { name: 'F5', freq: 698.46, pent: false },
  { name: 'G5', freq: 783.99, pent: true },
  { name: 'A5', freq: 880.00, pent: true },
  { name: 'B5', freq: 987.77, pent: false },
  { name: 'C6', freq: 1046.50, pent: true },
  { name: 'D6', freq: 1174.66, pent: true },
  { name: 'E6', freq: 1318.51, pent: true },
  { name: 'F6', freq: 1396.91, pent: false },
  { name: 'G6', freq: 1567.98, pent: true },
  { name: 'A6', freq: 1760.00, pent: true },
  { name: 'B6', freq: 1975.53, pent: false },
  { name: 'C7', freq: 2093.00, pent: true },
];

export const FINISHES = [
  { id: 'walnut', name: 'Warm Walnut', body: '#6e3f22', lid: '#522c15', rim: '#a86b3e', velvet: '#7c2038', grain: '#482410' },
  { id: 'maple', name: 'Honey Maple', body: '#c48642', lid: '#a36829', rim: '#e8b672', velvet: '#215950', grain: '#965d24' },
  { id: 'cherry', name: 'Cherry Wood', body: '#8f332c', lid: '#6c221d', rim: '#c45b4f', velvet: '#3a224d', grain: '#581915' },
  { id: 'night', name: 'Night Sky Blue', body: '#2c4178', lid: '#1e2e5a', rim: '#5f7dc4', velvet: '#1a2042', grain: '#1a284f' },
  { id: 'sage', name: 'Cottage Sage', body: '#4a7c66', lid: '#355c4b', rim: '#7ab096', velvet: '#824658', grain: '#2e5243' },
  { id: 'rose', name: 'Velvet Rose', body: '#9e4766', lid: '#7a314b', rim: '#d17896', velvet: '#38244a', grain: '#66243b' },
];

export const FIGURINES = [
  { id: 'bunny', name: 'Ballerina Bunny' },
  { id: 'planet', name: 'Spinning Planet' },
  { id: 'boat', name: 'Tiny Boat' },
  { id: 'owl', name: 'Clockwork Owl' },
  { id: 'frog', name: 'Jumping Frog' },
  { id: 'horse', name: 'Carousel Horse' },
];

// Compact helper to turn space-separated "step:note" or melody sequences into [step, noteIdx] pairs
const parse = (arr) => arr;

// 24 ready-made classic & original tunes!
export const TUNES = [
  // --- 9 Classics ---
  {
    id: 'twinkle', name: 'Twinkle Twinkle', tag: 'Classic', steps: 32, bpm: 112,
    holes: parse([
      [0,0],[2,0],[4,4],[6,4],[8,5],[10,5],[12,4],
      [16,3],[18,3],[20,2],[22,2],[24,1],[26,1],[28,0],
      [0,7],[12,7],[16,5],[28,7],
    ]),
  },
  {
    id: 'brahms', name: 'Brahms Lullaby', tag: 'Classic', steps: 32, bpm: 92,
    holes: parse([
      [0,2],[1,2],[2,4],[5,2],[6,2],[8,4],
      [12,2],[13,4],[14,7],[16,6],[18,5],[20,5],[22,4],
      [25,1],[26,2],[28,3],[30,1],
      [2,0],[8,0],[14,2],[22,0],
    ]),
  },
  {
    id: 'frere', name: 'Frère Jacques', tag: 'Classic', steps: 32, bpm: 116,
    holes: parse([
      [0,0],[2,1],[4,2],[6,0],[8,0],[10,1],[12,2],[14,0],
      [16,2],[18,3],[20,4],[24,2],[26,3],[28,4],
      [8,7],[16,0],[24,0],
    ]),
  },
  {
    id: 'mary', name: "Mary's Little Lamb", tag: 'Classic', steps: 32, bpm: 118,
    holes: parse([
      [0,2],[2,1],[4,0],[6,1],[8,2],[10,2],[12,2],
      [16,1],[18,1],[20,1],[24,2],[26,4],[28,4],
      [0,7],[8,7],[16,4],[24,7],
    ]),
  },
  {
    id: 'row-boat', name: 'Row Your Boat', tag: 'Classic', steps: 24, bpm: 108,
    holes: parse([
      [0,0],[2,0],[4,0],[5,1],[6,2],
      [8,2],[9,1],[10,2],[11,3],[12,4],
      [14,7],[15,7],[16,4],[17,4],[18,2],[19,2],[20,0],[21,0],
      [22,4],[23,2],
    ]),
  },
  {
    id: 'ode-joy', name: 'Ode to Joy', tag: 'Classic', steps: 32, bpm: 116,
    holes: parse([
      [0,2],[2,2],[4,3],[6,4],[8,4],[10,3],[12,2],[14,1],
      [16,0],[18,0],[20,1],[22,2],[24,2],[27,1],[28,1],
      [0,0],[8,2],[16,4],[24,0],
    ]),
  },
  {
    id: 'london', name: 'London Bridge', tag: 'Classic', steps: 32, bpm: 118,
    holes: parse([
      [0,4],[3,5],[4,4],[6,3],[8,2],[10,3],[12,4],
      [16,1],[18,2],[20,3],[24,2],[26,3],[28,4],
      [0,0],[12,2],[24,0],
    ]),
  },
  {
    id: 'macdonald', name: 'Old MacDonald', tag: 'Classic', steps: 32, bpm: 120,
    holes: parse([
      [0,7],[2,7],[4,7],[6,4],[8,5],[10,5],[12,4],
      [16,9],[18,9],[20,8],[22,8],[24,7],
      [0,0],[12,0],[24,0],[28,4],
    ]),
  },
  {
    id: 'greensleeves', name: 'Evening Bell Air', tag: 'Classic', steps: 24, bpm: 96,
    holes: parse([
      [0,5],[2,7],[4,8],[6,9],[7,10],[8,9],[10,8],[12,6],[14,4],[15,5],[16,6],[18,7],[20,5],[22,5],
      [2,0],[8,2],[14,0],[20,2],
    ]),
  },

  // --- 15 Original Music-Box Tunes ---
  {
    id: 'raindrop', name: 'Raindrop Waltz', tag: 'Original', steps: 24, bpm: 102,
    holes: parse([
      [0,7],[0,0],[2,9],[4,11],[6,12],[6,2],[8,11],[10,9],
      [12,8],[12,1],[14,11],[16,9],[18,7],[18,0],[20,4],[22,7],
    ]),
  },
  {
    id: 'carousel', name: 'Starlight Carousel', tag: 'Original', steps: 24, bpm: 114,
    holes: parse([
      [0,0],[0,7],[2,4],[4,9],[6,2],[6,11],[8,4],[10,12],
      [12,5],[12,14],[14,9],[16,11],[18,4],[18,9],[20,7],[22,4],
    ]),
  },
  {
    id: 'sleepy-owl', name: "Sleepy Owl's Song", tag: 'Original', steps: 24, bpm: 86,
    holes: parse([
      [0,4],[2,7],[4,9],[8,7],[10,5],[12,4],
      [14,2],[16,4],[18,7],[20,9],[22,7],
      [0,0],[12,0],[18,2],
    ]),
  },
  {
    id: 'fireflies', name: 'Fireflies in a Jar', tag: 'Original', steps: 32, bpm: 106,
    holes: parse([
      [0,7],[1,9],[2,11],[4,14],[6,11],[8,9],[10,11],[12,12],
      [16,9],[17,11],[18,12],[20,14],[22,12],[24,11],[26,9],[28,7],
      [0,0],[8,2],[16,4],[24,2],[28,0],
    ]),
  },
  {
    id: 'bunny-hop', name: 'Clockwork Bunny Hop', tag: 'Original', steps: 24, bpm: 126,
    holes: parse([
      [0,0],[1,2],[2,4],[4,7],[6,4],[7,5],[8,7],[10,9],
      [12,11],[14,9],[15,8],[16,7],[18,4],[20,2],[22,0],[22,7],
    ]),
  },
  {
    id: 'moonbeam', name: 'Moonbeam Boat', tag: 'Original', steps: 24, bpm: 90,
    holes: parse([
      [0,2],[0,7],[3,4],[6,9],[9,7],[12,5],[12,12],[15,9],[18,7],[21,4],
      [6,2],[18,0],
    ]),
  },
  {
    id: 'teacup', name: 'Cosy Teacup Minuet', tag: 'Original', steps: 24, bpm: 108,
    holes: parse([
      [0,7],[2,4],[4,2],[6,4],[8,7],[10,9],[12,11],[14,9],[16,7],[18,5],[20,4],[22,2],
      [0,0],[6,0],[12,4],[18,2],
    ]),
  },
  {
    id: 'lantern', name: 'Paper Lantern Dance', tag: 'Original', steps: 32, bpm: 112,
    holes: parse([
      [0,4],[2,5],[4,7],[6,9],[8,11],[10,9],[12,7],[14,5],
      [16,4],[18,2],[20,4],[22,7],[24,9],[26,7],[28,4],[30,0],
      [0,0],[8,4],[16,0],[24,2],
    ]),
  },
  {
    id: 'windmill', name: 'Windmill in the Clouds', tag: 'Original', steps: 24, bpm: 110,
    holes: parse([
      [0,0],[1,4],[2,7],[3,11],[4,14],[5,11],[6,7],[7,4],
      [8,1],[9,5],[10,8],[11,12],[12,14],[13,12],[14,8],[15,5],
      [16,2],[17,4],[18,7],[19,9],[20,11],[21,9],[22,7],[23,4],
    ]),
  },
  {
    id: 'tin-soldier', name: 'Little Tin Soldier', tag: 'Original', steps: 24, bpm: 120,
    holes: parse([
      [0,0],[2,0],[4,4],[6,4],[8,7],[9,7],[10,7],[12,9],
      [14,7],[16,4],[18,2],[20,1],[22,0],
      [4,0],[12,4],[22,7],
    ]),
  },
  {
    id: 'dewdrops', name: 'Morning Dewdrops', tag: 'Original', steps: 24, bpm: 100,
    holes: parse([
      [0,14],[2,11],[4,9],[6,7],[8,9],[10,11],[12,12],[14,11],[16,9],[18,7],[20,4],[22,7],
      [0,7],[12,5],[20,0],
    ]),
  },
  {
    id: 'secret-box', name: 'Secret Music Box', tag: 'Original', steps: 32, bpm: 98,
    holes: parse([
      [0,5],[2,7],[4,9],[6,12],[8,11],[10,9],[12,7],[14,5],
      [16,2],[18,5],[20,7],[22,9],[24,12],[26,9],[28,7],[30,5],
      [0,0],[8,4],[16,2],[24,5],
    ]),
  },
  {
    id: 'snowfall', name: 'Snowfall Chimes', tag: 'Original', steps: 24, bpm: 92,
    holes: parse([
      [0,14],[1,12],[2,11],[4,9],[6,11],[8,14],[10,12],[12,9],
      [14,11],[16,7],[18,9],[20,7],[22,4],
      [0,7],[8,7],[16,0],[22,0],
    ]),
  },
  {
    id: 'fort-goodnight', name: 'Blanket Fort Goodnight', tag: 'Original', steps: 32, bpm: 84,
    holes: parse([
      [0,0],[2,2],[4,4],[6,7],[8,9],[12,7],[14,4],
      [16,5],[18,7],[20,9],[22,11],[24,9],[28,7],[30,4],
      [0,7],[8,4],[16,2],[24,0],[28,0],
    ]),
  },
  {
    id: 'meadow-butterfly', name: 'Meadow Butterfly', tag: 'Original', steps: 24, bpm: 118,
    holes: parse([
      [0,4],[1,7],[2,9],[3,7],[4,11],[5,9],[6,14],[8,12],[9,11],[10,9],[11,7],
      [12,5],[13,7],[14,9],[15,7],[16,11],[17,9],[18,7],[20,4],[22,7],
      [0,0],[12,2],[20,0],
    ]),
  },
];
