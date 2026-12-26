// Metadata and science facts for all 12 Kitchen Chemistry experiments.

export const PH_LIQUIDS = [
  { id: 'lemon', name: 'Lemon Juice', ph: 2, color: '#ff2b6b', kind: 'Strong Acid' },
  { id: 'vinegar', name: 'Vinegar', ph: 3, color: '#ff478a', kind: 'Acid' },
  { id: 'orange', name: 'Orange Juice', ph: 4, color: '#e65cb8', kind: 'Acid' },
  { id: 'soda', name: 'Soda Water', ph: 5, color: '#b96be0', kind: 'Mild Acid' },
  { id: 'milk', name: 'Milk', ph: 6.5, color: '#8f6ee8', kind: 'Nearly Neutral' },
  { id: 'water', name: 'Tap Water', ph: 7, color: '#785ee0', kind: 'Neutral' },
  { id: 'eggwhite', name: 'Egg White', ph: 8, color: '#4d7ee6', kind: 'Mild Base' },
  { id: 'bakingsoda', name: 'Baking Soda', ph: 9, color: '#279ed9', kind: 'Base' },
  { id: 'toothpaste', name: 'Toothpaste', ph: 9.5, color: '#1bb8b8', kind: 'Base' },
  { id: 'dishsoap', name: 'Dish Soap', ph: 10, color: '#25c48c', kind: 'Base' },
  { id: 'handsoap', name: 'Hand Soap', ph: 10.5, color: '#61cc56', kind: 'Stronger Base' },
  { id: 'washingsoda', name: 'Washing Soda', ph: 12, color: '#d6d938', kind: 'Strong Base' },
];

export const DENSITY_LIQUIDS = [
  { id: 'honey', name: 'Honey', density: 1.42, color: '#d98a16' },
  { id: 'syrup', name: 'Maple Syrup', density: 1.33, color: '#8f4418' },
  { id: 'soap', name: 'Dish Soap', density: 1.06, color: '#25b58a' },
  { id: 'water', name: 'Coloured Water', density: 1.00, color: '#3b9be8' },
  { id: 'oil', name: 'Cooking Oil', density: 0.91, color: '#f2d349' },
  { id: 'alcohol', name: 'Rubbing Alcohol', density: 0.79, color: '#e067a8' },
];

export const DENSITY_OBJECTS = [
  { id: 'coin', name: 'Coin', density: 7.8, color: '#d9b54a' },
  { id: 'grape', name: 'Grape', density: 1.08, color: '#7c38a8' },
  { id: 'bead', name: 'Plastic Bead', density: 0.94, color: '#ff5d73' },
  { id: 'cork', name: 'Bottle Cork', density: 0.24, color: '#c49464' },
];

export const CHROMA_MARKERS = [
  { id: 'black', name: 'Black', dot: '#23242b', bands: ['#2d5be3', '#e04f8a', '#f2cf3d', '#24b8a8'] },
  { id: 'green', name: 'Green', dot: '#1f8f4d', bands: ['#1f96e0', '#f5d93d'] },
  { id: 'purple', name: 'Purple', dot: '#7334b8', bands: ['#e64997', '#356ce0'] },
  { id: 'brown', name: 'Brown', dot: '#784826', bands: ['#e64545', '#f5c736', '#2b82d4'] },
  { id: 'orange', name: 'Orange', dot: '#f07124', bands: ['#f03c4e', '#ffe047'] },
];

export const EXPERIMENTS = [
  {
    id: 'rocket',
    name: 'Fizz Rocket',
    short: 'Baking soda + vinegar CO₂ blastoff',
    goal: 'Scoop baking soda, pour vinegar, then launch the fizz rocket!',
    why: 'Baking soda (a base) and vinegar (an acid) react to make carbon dioxide (CO₂) gas! Inside a corked bottle, millions of bubbles build pressure until POP—the cork shoots down and the rocket zooms up.',
    home: 'Try it outdoors in a film canister or small bottle with a grown-up, standing well back!',
  },
  {
    id: 'cabbage',
    name: 'Cabbage pH Rainbow',
    short: 'Test 12 everyday liquids in purple cabbage juice',
    goal: 'Pour different kitchen liquids into red cabbage juice to paint a pH rainbow!',
    why: 'Red cabbage contains a natural pigment called anthocyanin. It acts like a colour-changing detective: acids turn it pink or red, neutral water keeps it purple, and bases turn it blue, green, or yellow!',
    home: 'Simmer chopped red cabbage in water with a grown-up, strain the purple juice, and test lemon and baking soda!',
  },
  {
    id: 'oobleck',
    name: 'Oobleck Bowl',
    short: 'Poke hard = solid! Press gently = liquid!',
    goal: 'Tap fast on the bowl to bounce off a solid, or drag slowly to sink into goo!',
    why: 'Oobleck (cornstarch + water) is a non-Newtonian fluid. When you hit it fast, the tiny starch grains jam together like a crowd rushing a door and lock solid. Move slowly and they glide past each other like liquid!',
    home: 'Mix 2 cups of cornstarch with 1 cup of water in a bowl—never pour it down the sink; bin it when dry!',
  },
  {
    id: 'raisins',
    name: 'Dancing Raisins',
    short: 'Watch fizzy bubbles lift raisins up and down',
    goal: 'Drop raisins into fizzy soda vs flat water and watch them dance!',
    why: 'Raisins are denser than water, so they sink at first. Their bumpy, wrinkled skins are great spots for dissolved CO₂ bubbles to cling—acting like tiny life-jackets that lift each raisin up until the bubbles pop at the top!',
    home: 'Drop 5 raisins into a clear glass of fresh sparkling water or lemon-lime soda.',
  },
  {
    id: 'milk',
    name: 'Magic Milk Burst',
    short: 'Dish soap chases fat molecules into colour fireworks',
    goal: 'Drop bright food dye into the milk, then tap with the soapy cotton swab!',
    why: 'Milk has tiny droplets of fat floating in water. Dish soap molecules have one end that loves water and another that chases fat! As soap zooms across the surface to grab fat, it breaks surface tension and blasts the food colouring into swirls.',
    home: 'Pour whole milk into a shallow plate, add 4 drops of food colouring, and touch the centre with a drop of dish soap!',
  },
  {
    id: 'crystals',
    name: 'Crystal Grower',
    short: 'Grow cubic salt crystals vs glassy sugar rock candy',
    goal: 'Pick Salt or Sugar, stir until saturated, and fast-forward 7 days!',
    why: 'Warm water holds lots of dissolved salt or sugar. As water slowly evaporates, the invisible particles stack back together in strict geometric patterns—salt stacks into neat cubes, while sugar forms angled prisms!',
    home: 'Dissolve lots of sugar in hot water with a grown-up, hang a clean cotton string inside, and wait a week.',
  },
  {
    id: 'density',
    name: 'Density Tower',
    short: 'Stack 6 liquids & float objects in the middle',
    goal: 'Pour liquids in ANY order to watch them stack by density, then drop objects in!',
    why: 'Density is how tightly packed a liquid’s molecules are. Heavy honey packs lots of mass into a small space so it sinks to the bottom, while lighter oil and rubbing alcohol float right on top. Objects stop where their density matches!',
    home: 'Slowly pour honey, dish soap, water, and cooking oil down the inside wall of a tall jar.',
  },
  {
    id: 'ink',
    name: 'Invisible Lemon Ink',
    short: 'Write secret notes and reveal them with warm light',
    goal: 'Pick or draw a secret note in lemon juice, then sweep the warm lamp over it!',
    why: 'Lemon juice is full of carbon compounds that look almost clear when dry. Gentle heat weakens the paper fibres and oxidises the lemon juice faster than plain paper, turning your hidden drawing warm golden-brown!',
    home: 'Paint with a cotton swab dipped in lemon juice; ask a grown-up to warm the dried paper near a warm bulb.',
  },
  {
    id: 'yeast',
    name: 'Yeast Balloon',
    short: 'Wake up living yeast to blow up a balloon',
    goal: 'Choose water temperature, add yeast & sugar, and watch the balloon inflate!',
    why: 'Baker’s yeast is alive—millions of tiny single-celled fungi! Warm water wakes them up, and when they eat sugar they burp out carbon dioxide gas (fermentation), which rises into the balloon and blows it up!',
    home: 'Mix 1 packet of dry yeast, 2 spoons of sugar, and warm water in a bottle, then stretch a balloon over the neck.',
  },
  {
    id: 'ice',
    name: 'Ice & Salt Supercool',
    short: 'Melt ice below 0 °C and lift a cube with a string',
    goal: 'Sprinkle salt on the ice cube with the string on top, wait a moment, then lift!',
    why: 'Salt lowers water’s freezing point below 0 °C, so it melts a thin puddle right under the string. Moments later, the icy cube chills that slightly diluted puddle back into solid ice—trapping the string inside!',
    home: 'Float an ice cube in water, lay a damp cotton string across it, sprinkle a pinch of salt, wait 30 seconds, and lift!',
  },
  {
    id: 'egg',
    name: 'Floating Egg Lab',
    short: 'Stir in salt spoons until a sunk egg floats',
    goal: 'Add spoons of salt and watch the egg rise as saltwater grows denser!',
    why: 'A raw egg is slightly denser than plain tap water, so it sinks. Stirring in salt adds extra mass to the water without making it much bigger—soon the salty water becomes denser than the egg and buoys it right to the surface!',
    home: 'Try floating an egg in a tall glass of water by stirring in salt one tablespoon at a time (usually 5–6 spoons!).',
  },
  {
    id: 'chroma',
    name: 'Marker Chromatography',
    short: 'Split marker ink into hidden rainbow bands',
    goal: 'Pick a marker, dot the coffee filter, and dip it in water to split the colours!',
    why: 'Dark markers like black or brown are secretly recipes of several bright dyes! As water creeps up the paper by capillary action, lighter dyes travel faster and farther while heavier dyes lag behind, revealing the hidden rainbow.',
    home: 'Draw a thick washable-marker dot near the bottom of a coffee filter strip and dip just the tip in water.',
  },
];
