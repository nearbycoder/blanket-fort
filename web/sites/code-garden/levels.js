// 24 progressive block-coding garden puzzles + command compiler for Code Garden.
// Grid legend:
// '.' = grass/path, 'W' = thirsty sprout (needs Water), 'S' = rich soil (needs Plant + Water),
// '#' = stone/hedge wall, '~' = pond (blocked)
// Direction: 0=East, 1=South, 2=West, 3=North

export const CHAPTERS = [
  { id: 'steps', title: 'First Steps', icon: '🐝', range: [0, 6] },
  { id: 'plant', title: 'Plant & Bloom', icon: '🌱', range: [6, 12] },
  { id: 'loops', title: 'Repeat Magic', icon: '🔁', range: [12, 18] },
  { id: 'smart', title: 'Clever Sensors', icon: '🌼', range: [18, 24] },
];

export const DIRS = [
  { dx: 1, dy: 0 },  // 0 East
  { dx: 0, dy: 1 },  // 1 South
  { dx: -1, dy: 0 }, // 2 West
  { dx: 0, dy: -1 }, // 3 North
];

export const BLOCK_DEFS = {
  fwd:       { label: '⬆️ Forward',      cat: 'move', container: false },
  left:      { label: '↩️ Turn Left',    cat: 'move', container: false },
  right:     { label: '↪️ Turn Right',   cat: 'move', container: false },
  water:     { label: '💧 Water',        cat: 'act',  container: false },
  plant:     { label: '🌱 Plant Seed',   cat: 'act',  container: false },
  repeat:    { label: '🔁 Repeat',       cat: 'loop', container: true },
  ifSprout:  { label: '🌿 If Sprout',    cat: 'cond', container: true },
  ifSoil:    { label: '🟫 If Soil',      cat: 'cond', container: true },
  ifBlocked: { label: '🪨 If Blocked',   cat: 'cond', container: true },
};

export const FLOWER_COLORS = [
  { name: 'Sun Gold', petal: '#facc15', center: '#b45309' },
  { name: 'Tulip Pink', petal: '#fb7185', center: '#fde047' },
  { name: 'Sky Blue', petal: '#38bdf8', center: '#fef08a' },
  { name: 'Lavender', petal: '#c084fc', center: '#fde047' },
  { name: 'Coral Red', petal: '#f97316', center: '#fef08a' },
];

export function countBlocks(list) {
  let n = 0;
  for (const b of list) {
    n += 1;
    if (b.children?.length) n += countBlocks(b.children);
  }
  return n;
}

// Parse level grid string array into mutable cell matrix
export function makeGrid(rows) {
  return rows.map((row, y) => [...row].map((ch, x) => ({
    x, y,
    kind: ch === '#' ? 'stone' : ch === '~' ? 'pond' : ch === 'S' ? 'soil' : ch === 'W' ? 'sprout' : 'grass',
    bloomed: false,
    colorIdx: (x + y) % FLOWER_COLORS.length,
  })));
}

export const LEVELS = [
  // ---- Chapter 1: First Steps (0..5)
  {
    id: 'g01', chapter: 'steps', title: '1. Morning Sip', par: 3,
    tools: ['fwd', 'water'],
    mission: 'Move Pip forward 2 squares and water the thirsty sprout!',
    hint: 'Snap Forward, Forward, then Water — then press Run!',
    fact: 'A sequence of steps in exact order is called an algorithm!',
    start: { x: 1, y: 2, dir: 0 },
    grid: [
      '......',
      '......',
      '...W..',
      '......',
      '......',
    ],
  },
  {
    id: 'g02', chapter: 'steps', title: '2. Turn the Corner', par: 6,
    tools: ['fwd', 'left', 'right', 'water'],
    mission: 'Buzz around the stone to water the sprout waiting below.',
    hint: 'Go Forward 2, Turn Right, Forward 2, and Water!',
    fact: 'Robots follow turns from their own point of view — imagine sitting on Pip’s back!',
    start: { x: 1, y: 1, dir: 0 },
    grid: [
      '......',
      '......',
      '.##...',
      '...W..',
      '......',
    ],
  },
  {
    id: 'g03', chapter: 'steps', title: '3. Twin Sprouts', par: 5,
    tools: ['fwd', 'left', 'right', 'water'],
    mission: 'Water BOTH thirsty sprouts along the sunny path!',
    hint: 'Forward, Water, Forward, Forward, Water!',
    fact: 'When your bee stops on a sprout and waters it, it stays bloomed while you keep going.',
    start: { x: 1, y: 2, dir: 0 },
    grid: [
      '......',
      '..~~..',
      '..W.W.',
      '..~~..',
      '......',
    ],
  },
  {
    id: 'g04', chapter: 'steps', title: '4. Pond Bridge', par: 8,
    tools: ['fwd', 'left', 'right', 'water'],
    mission: 'Step carefully around the lily pond to reach both sprouts.',
    hint: 'Forward, Water, Turn Right, Forward, Forward, Turn Left, Forward, Water!',
    fact: 'Testing one step at a time with the Step button helps you spot tiny bugs right away!',
    start: { x: 1, y: 1, dir: 0 },
    grid: [
      '......',
      '..W~..',
      '...~..',
      '..~W..',
      '......',
    ],
  },
  {
    id: 'g05', chapter: 'steps', title: '5. Zigzag Path', par: 9,
    tools: ['fwd', 'left', 'right', 'water'],
    mission: 'Weave between the mossy stones to wake up two blooms.',
    hint: 'Forward, Turn Right, Forward, Water, Turn Left, Forward, Turn Left, Forward, Water.',
    fact: 'Computer programmers call fixing a mistake in their blocks “debugging”!',
    start: { x: 1, y: 1, dir: 0 },
    grid: [
      '######',
      '.#.W.#',
      '..W#.#',
      '.###.#',
      '######',
    ],
  },
  {
    id: 'g06', chapter: 'steps', title: '6. Three-Corner Bed', par: 10,
    tools: ['fwd', 'left', 'right', 'water'],
    mission: 'Visit all three corners around the garden rock.',
    hint: 'Walk clockwise around the middle stone, watering each sprout along the way!',
    fact: 'Notice how similar each side of the square is? Soon you will learn a shortcut called a Loop!',
    start: { x: 1, y: 1, dir: 0 },
    grid: [
      '......',
      '...W..',
      '..#...',
      '.W.W..',
      '......',
    ],
  },

  // ---- Chapter 2: Plant & Bloom (6..11)
  {
    id: 'g07', chapter: 'plant', title: '7. Sow a Seed', par: 4,
    tools: ['fwd', 'plant', 'water'],
    mission: 'Rich brown soil needs a seed FIRST, then water! Plant and water it.',
    hint: 'Move onto the brown square, snap Plant Seed, then snap Water!',
    fact: 'Order matters in coding AND gardening: watering bare soil before planting will not grow a flower!',
    start: { x: 1, y: 2, dir: 0 },
    grid: [
      '......',
      '......',
      '...S..',
      '......',
      '......',
    ],
  },
  {
    id: 'g08', chapter: 'plant', title: '8. Seed & Sprout', par: 6,
    tools: ['fwd', 'plant', 'water'],
    mission: 'First tile is bare soil (Plant + Water), second tile is already a sprout (Water)!',
    hint: 'Forward, Plant, Water, Forward, Forward, Water.',
    fact: 'Every tile in the garden has a state: grass, empty soil, thirsty sprout, or blooming flower.',
    start: { x: 1, y: 2, dir: 0 },
    grid: [
      '......',
      '..S.W.',
      '......',
      '......',
      '......',
    ].reverse(), // wait let's put it cleanly on row 2!
  },
  {
    id: 'g09', chapter: 'plant', title: '9. L-Shaped Flowerbed', par: 9,
    tools: ['fwd', 'left', 'right', 'plant', 'water'],
    mission: 'Plant and bloom both brown soil patches around the hedge.',
    hint: 'Forward 2, Plant, Water, Turn Right, Forward 2, Plant, Water!',
    fact: 'Breaking a big task into small repeated chunks is called decomposition.',
    start: { x: 1, y: 1, dir: 0 },
    grid: [
      '......',
      '...S..',
      '.##...',
      '...S..',
      '......',
    ],
  },
  {
    id: 'g10', chapter: 'plant', title: '10. Twin Rows', par: 11,
    tools: ['fwd', 'left', 'right', 'plant', 'water'],
    mission: 'Tend the soil patch on the top row, then turn around for the sprout below!',
    hint: 'Forward 2, Plant, Water, Turn Right, Forward 2, Turn Right, Forward 2, Water.',
    fact: 'Two Right turns (or two Left turns) always turn Pip completely around (180 degrees)!',
    start: { x: 1, y: 1, dir: 0 },
    grid: [
      '......',
      '...S..',
      '..~~..',
      '.W....',
      '......',
    ],
  },
  {
    id: 'g11', chapter: 'plant', title: '11. Garden Arch', par: 11,
    tools: ['fwd', 'left', 'right', 'plant', 'water'],
    mission: 'Step over the stepping-stone arch to bloom the sprout and two soil squares.',
    hint: 'Go right, up, right, down around the pond — Plant+Water on soil, Water on sprout!',
    fact: 'Real robotic farm rovers use grid maps just like this to plant seeds with zero wasted water.',
    start: { x: 1, y: 3, dir: 3 },
    grid: [
      '......',
      '..S...',
      '.W~S..',
      '..~...',
      '......',
    ],
  },
  {
    id: 'g12', chapter: 'plant', title: '12. Diagonal Steps', par: 12,
    tools: ['fwd', 'left', 'right', 'plant', 'water'],
    mission: 'Climb the garden staircase and bloom all three patches!',
    hint: 'Forward, Plant, Water, Turn Right, Forward, Turn Left — repeat that stair pattern!',
    fact: 'Spotting a repeating pattern is the secret superpower that prepares you for Loops!',
    start: { x: 1, y: 1, dir: 0 },
    grid: [
      '......',
      '..S...',
      '...W..',
      '....S.',
      '......',
    ],
  },

  // ---- Chapter 3: Repeat Magic (12..17)
  {
    id: 'g13', chapter: 'loops', title: '13. Five in a Row', par: 3,
    tools: ['fwd', 'water', 'repeat'],
    mission: 'Water all 5 sprouts in a row using ONE Repeat ×5 loop!',
    hint: 'Add Repeat ×5, click “Inside” on it, then snap Forward and Water inside!',
    fact: 'A Repeat loop lets 3 blocks do the exact same work as 10 blocks — clean, fast, and easy to read!',
    start: { x: 0, y: 2, dir: 0 },
    grid: [
      '......',
      '......',
      '.WWWWW',
      '......',
      '......',
    ],
  },
  {
    id: 'g14', chapter: 'loops', title: '14. Sow the Meadow', par: 4,
    tools: ['fwd', 'plant', 'water', 'repeat'],
    mission: 'Plant AND water all 4 rich soil patches using a Repeat ×4 loop!',
    hint: 'Repeat ×4 → inside: Forward, Plant Seed, Water!',
    fact: 'Loops shine whenever every step does the exact same combo of actions.',
    start: { x: 0, y: 2, dir: 0 },
    grid: [
      '......',
      '......',
      '.SSSS.',
      '......',
      '......',
    ],
  },
  {
    id: 'g15', chapter: 'loops', title: '15. Square Flowerbed', par: 5,
    tools: ['fwd', 'right', 'water', 'repeat'],
    mission: 'Buzz around all 4 sides of the stone fountain using a Repeat ×4 loop!',
    hint: 'Repeat ×4 → inside: Forward, Forward, Water, Turn Right!',
    fact: 'Four equal sides with four 90° right turns always traces a perfect square back to the start!',
    start: { x: 1, y: 1, dir: 0 },
    grid: [
      '......',
      '...W..',
      '..~...',
      '.W.W..',
      '......',
    ],
  },
  {
    id: 'g16', chapter: 'loops', title: '16. Staircase Loop', par: 6,
    tools: ['fwd', 'left', 'right', 'water', 'repeat'],
    mission: 'Water the diagonal staircase with a single Repeat ×3 loop!',
    hint: 'Repeat ×3 → Forward, Turn Right, Forward, Water, Turn Left!',
    fact: 'A staircase is just one tiny L-step repeated over and over!',
    start: { x: 1, y: 1, dir: 0 },
    grid: [
      '......',
      '......',
      '..W...',
      '...W..',
      '....W.',
    ],
  },
  {
    id: 'g17', chapter: 'loops', title: '17. Skip & Bloom', par: 5,
    tools: ['fwd', 'plant', 'water', 'repeat'],
    mission: 'Soil patches sit every TWO steps! Use Repeat ×3 with two Forwards inside.',
    hint: 'Repeat ×3 → Forward, Forward, Plant Seed, Water!',
    fact: 'Changing how many Forward blocks sit inside a loop changes the spacing of your flower pattern!',
    start: { x: 0, y: 2, dir: 0 },
    grid: [
      '.......',
      '.......',
      '..S.S.S',
      '.......',
      '.......',
    ],
  },
  {
    id: 'g18', chapter: 'loops', title: '18. Nested Loops!', par: 6,
    tools: ['fwd', 'right', 'water', 'repeat'],
    mission: 'Water all 8 sprouts around the big square border using a Loop INSIDE a Loop!',
    hint: 'Repeat ×4 → inside: (Repeat ×2 → Forward, Water), then Turn Right!',
    fact: 'A loop inside another loop is called a Nested Loop — outer loop does 4 sides, inner loop does 2 steps!',
    start: { x: 1, y: 1, dir: 0 },
    grid: [
      '......',
      '..WW..',
      '.W~W..',
      '.WWW..',
      '......',
    ],
  },

  // ---- Chapter 4: Clever Sensors (18..23)
  {
    id: 'g19', chapter: 'smart', title: '19. Spot the Sprout', par: 4,
    tools: ['fwd', 'water', 'repeat', 'ifSprout'],
    mission: 'Some tiles are grass and some are sprouts! Use Repeat ×5 + If Sprout → Water.',
    hint: 'Repeat ×5 → inside: Forward, then If Sprout → inside: Water!',
    fact: 'An “If” block is a conditional sensor — Pip checks the ground and only waters when it sees a sprout!',
    start: { x: 0, y: 2, dir: 0 },
    grid: [
      '......',
      '......',
      '.W.WW.',
      '......',
      '......',
    ],
  },
  {
    id: 'g20', chapter: 'smart', title: '20. Mixed Row', par: 6,
    tools: ['fwd', 'plant', 'water', 'repeat', 'ifSprout', 'ifSoil'],
    mission: 'This row mixes soil, sprouts, and grass! Tend everything in ONE Repeat ×5 loop!',
    hint: 'Repeat ×5 → Forward, (If Soil → Plant, Water), (If Sprout → Water)!',
    fact: 'Putting two “If” sensors inside one loop makes Pip smart enough to handle ANY random garden row!',
    start: { x: 0, y: 2, dir: 0 },
    grid: [
      '......',
      '......',
      '.SW.SW',
      '......',
      '......',
    ],
  },
  {
    id: 'g21', chapter: 'smart', title: '21. Wall Bouncer', par: 6,
    tools: ['fwd', 'right', 'water', 'repeat', 'ifBlocked', 'ifSprout'],
    mission: 'Hedge walls mark the corners! Use If Blocked → Turn Right inside a big Repeat!',
    hint: 'Repeat ×10 → (If Blocked → Turn Right), Forward, (If Sprout → Water)!',
    fact: 'Self-driving robots use “If Blocked → Turn” sensors to follow hallways without bumping walls!',
    start: { x: 1, y: 1, dir: 0 },
    grid: [
      '######',
      '#..W.#',
      '#.##.#',
      '#W..W#',
      '######',
    ],
  },
  {
    id: 'g22', chapter: 'smart', title: '22. Smart Border', par: 8,
    tools: ['fwd', 'right', 'plant', 'water', 'repeat', 'ifBlocked', 'ifSoil', 'ifSprout'],
    mission: 'Patrol the fenced courtyard and bloom both soil AND sprouts automatically!',
    hint: 'Repeat ×12 → (If Blocked → Turn Right), Forward, (If Soil → Plant, Water), (If Sprout → Water)!',
    fact: 'One tiny smart program can tend a huge courtyard — that is the magic of loops + sensors together!',
    start: { x: 1, y: 1, dir: 0 },
    grid: [
      '######',
      '#.S.W#',
      '#.##S#',
      '#W.S.#',
      '######',
    ],
  },
  {
    id: 'g23', chapter: 'smart', title: '23. Spiral Garden', par: 7,
    tools: ['fwd', 'right', 'water', 'repeat', 'ifBlocked', 'ifSprout'],
    mission: 'Follow the hedge spiral inward to water every hidden sprout!',
    hint: 'Repeat ×16 → (If Blocked → Turn Right), Forward, (If Sprout → Water)!',
    fact: 'Notice how the exact same 6-block robot brain solves a spiral maze too!',
    start: { x: 1, y: 1, dir: 0 },
    grid: [
      '#######',
      '#..W.W#',
      '#.###.#',
      '#.#W#.#',
      '#W...W#',
      '#######',
    ],
  },
  {
    id: 'g24', chapter: 'smart', title: '24. Master Gardener', par: 9,
    tools: ['fwd', 'right', 'left', 'plant', 'water', 'repeat', 'ifBlocked', 'ifSoil', 'ifSprout'],
    mission: 'The grand botanical maze! Combine loops and sensors to make the whole garden bloom!',
    hint: 'Repeat ×18 → (If Blocked → Turn Right), Forward, (If Soil → Plant, Water), (If Sprout → Water)!',
    fact: 'You are officially a Code Gardener! You mastered sequences, loops, nested loops, and conditional sensors!',
    start: { x: 1, y: 1, dir: 0 },
    grid: [
      '#######',
      '#.S.W.#',
      '#.###S#',
      '#W#S#.#',
      '#.S.W.#',
      '#######',
    ],
  },
];

// Fix g08 grid cleanly without reverse trick
LEVELS[7].grid = [
  '......',
  '......',
  '..S.W.',
  '......',
  '......',
];
