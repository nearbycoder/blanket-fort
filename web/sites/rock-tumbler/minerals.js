// Rock & Gem Lab — 24 Real Geodes & Minerals with Accurate Geology Data

export const TUMBLER_STAGES = [
  { id: 1, name: 'Coarse Grit', desc: 'Silicon carbide grit rounds off sharp jagged edges.', duration: 2.2 },
  { id: 2, name: 'Fine Grit', desc: 'Finer grit smooths away deep scratches and pits.', duration: 2.2 },
  { id: 3, name: 'Pre-Polish', desc: 'Silky powder gives the stone a soft satin glow.', duration: 2.2 },
  { id: 4, name: 'Mirror Shine', desc: 'Ultra-fine polish makes the gem sparkle like glass!', duration: 2.4 },
];

export const MOHS_TOOLS = [
  { id: 'nail', name: 'Fingernail', mohs: 2.5, icon: '👆', note: 'Mohs 2.5 — scratches very soft minerals like Selenite.' },
  { id: 'copper', name: 'Copper Penny', mohs: 3.5, icon: '🪙', note: 'Mohs 3.5 — scratches soft stones like Calcite.' },
  { id: 'steel', name: 'Steel Nail', mohs: 5.5, icon: '🔩', note: 'Mohs 5.5 — scratches medium stones like Fluorite & Obsidian.' },
  { id: 'quartz', name: 'Quartz Point', mohs: 7.0, icon: '💎', note: 'Mohs 7.0 — scratches feldspar, Pyrite, and Hematite!' },
];

export const MINERALS = [
  {
    id: 'amethyst', name: 'Amethyst', mohs: 7.0, streak: 'White', streakHex: '#f8fafc',
    color: '#9333ea', accent: '#e9d5ff', shell: '#78695e', shape: 'points', family: 'Quartz Crystal',
    fact: 'Amethyst is purple quartz! Tiny traces of iron and natural radiation deep underground give its crystals their royal violet glow.',
  },
  {
    id: 'tigers-eye', name: "Tiger's Eye", mohs: 6.8, streak: 'White', streakHex: '#f8fafc',
    color: '#b45309', accent: '#fbbf24', shell: '#6b5344', shape: 'banded', family: 'Chatoyant Quartz',
    fact: "Tiger's Eye shows a silky shimmer called chatoyancy — a glowing golden stripe that seems to blink like a cat's eye when you tilt it!",
  },
  {
    id: 'malachite', name: 'Malachite', mohs: 3.8, streak: 'Pale Green', streakHex: '#86efac',
    color: '#15803d', accent: '#4ade80', shell: '#57534e', shape: 'banded', family: 'Copper Carbonate',
    fact: 'Malachite grows in swirling forest-green bullseye bands wherever copper-rich water drips through limestone caves!',
  },
  {
    id: 'fire-opal', name: 'Fire Opal', mohs: 6.0, streak: 'White', streakHex: '#f8fafc',
    color: '#f97316', accent: '#38bdf8', shell: '#78716c', shape: 'speckled', family: 'Hydrated Silica',
    fact: 'Opal is made of millions of microscopic silica spheres stacked together — they split sunlight into dancing flashes of rainbow fire!',
  },
  {
    id: 'pyrite', name: 'Pyrite', mohs: 6.5, streak: 'Greenish-Black', streakHex: '#27302a',
    color: '#d4af37', accent: '#fef08a', shell: '#52525b', shape: 'cubes', family: 'Iron Sulfide',
    fact: "Known as Fool's Gold! Real gold leaves a bright yellow streak, but Pyrite reveals its secret by leaving a dark greenish-black streak on porcelain!",
  },
  {
    id: 'lapis', name: 'Lapis Lazuli', mohs: 5.5, streak: 'Light Blue', streakHex: '#93c5fd',
    color: '#1d4ed8', accent: '#facc15', shell: '#475569', shape: 'speckled', family: 'Metamorphic Rock',
    fact: 'Ancient painters ground Lapis Lazuli into ultramarine blue paint! Look closely and you can spot tiny golden pyrite stars inside it.',
  },
  {
    id: 'rose-quartz', name: 'Rose Quartz', mohs: 7.0, streak: 'White', streakHex: '#f8fafc',
    color: '#f472b6', accent: '#fce7f3', shell: '#82736d', shape: 'rounded', family: 'Quartz Crystal',
    fact: 'Rose Quartz gets its rosy pink blush from microscopic mineral fibres of titanium and manganese woven inside clear quartz.',
  },
  {
    id: 'fluorite', name: 'Fluorite', mohs: 4.0, streak: 'White', streakHex: '#f8fafc',
    color: '#06b6d4', accent: '#a855f7', shell: '#64748b', shape: 'cubes', family: 'Halide Mineral',
    fact: 'Fluorite grows in neat geometric cubes and octahedrons — and many pieces glow neon blue-purple under ultraviolet light (fluorescence)!',
  },
  {
    id: 'labradorite', name: 'Labradorite', mohs: 6.2, streak: 'White', streakHex: '#f8fafc',
    color: '#334155', accent: '#22d3ee', shell: '#4b5563', shape: 'banded', family: 'Feldspar',
    fact: 'First found in Labrador, Canada! It looks stormy grey until light hits its microscopic layers and flashes electric aurora blue and gold!',
  },
  {
    id: 'emerald', name: 'Emerald', mohs: 7.8, streak: 'White', streakHex: '#f8fafc',
    color: '#059669', accent: '#a7f3d0', shell: '#57534e', shape: 'hex', family: 'Beryl Crystal',
    fact: 'Emerald is a six-sided hexagonal crystal of the mineral beryl, coloured vibrant green by tiny traces of chromium!',
  },
  {
    id: 'turquoise', name: 'Turquoise', mohs: 5.5, streak: 'Pale Blue-White', streakHex: '#e0f2fe',
    color: '#0ea5e9', accent: '#5eead4', shell: '#7c6a58', shape: 'speckled', family: 'Copper Phosphate',
    fact: 'Turquoise forms in dry desert rocks where rainwater carries copper and aluminium into tiny rock seams, creating sky-blue veins.',
  },
  {
    id: 'obsidian', name: 'Obsidian', mohs: 5.2, streak: 'White', streakHex: '#f8fafc',
    color: '#1e1b2e', accent: '#818cf8', shell: '#3f3f46', shape: 'rounded', family: 'Volcanic Glass',
    fact: 'Obsidian forms when volcanic lava cools so fast that crystals do not even have time to grow — turning straight into shiny black glass!',
  },
  {
    id: 'citrine', name: 'Citrine', mohs: 7.0, streak: 'White', streakHex: '#f8fafc',
    color: '#eab308', accent: '#fef9c3', shell: '#7c6b53', shape: 'points', family: 'Quartz Crystal',
    fact: 'Named after the French word for lemon, Citrine is sunny yellow quartz heated gently by Earth’s underground warmth!',
  },
  {
    id: 'garnet', name: 'Garnet', mohs: 7.2, streak: 'White', streakHex: '#f8fafc',
    color: '#9f1239', accent: '#fb7185', shell: '#574c4f', shape: 'hex', family: 'Silicate Mineral',
    fact: 'Garnets naturally grow into 12-sided soccer-ball shapes (dodecahedrons) that look like shiny pomegranate seeds!',
  },
  {
    id: 'aquamarine', name: 'Aquamarine', mohs: 7.8, streak: 'White', streakHex: '#f8fafc',
    color: '#38bdf8', accent: '#e0f2fe', shell: '#64748b', shape: 'hex', family: 'Beryl Crystal',
    fact: 'Aquamarine means "seawater" in Latin! It belongs to the same beryl crystal family as Emerald, just coloured ocean-blue by iron.',
  },
  {
    id: 'jade', name: 'Nephrite Jade', mohs: 6.5, streak: 'White', streakHex: '#f8fafc',
    color: '#16a34a', accent: '#bbf7d0', shell: '#5c665a', shape: 'rounded', family: 'Silicate Rock',
    fact: 'Jade is one of the toughest stones on Earth because its crystals interlock like tightly woven felt fibres!',
  },
  {
    id: 'azurite', name: 'Azurite', mohs: 3.7, streak: 'Sky Blue', streakHex: '#38bdf8',
    color: '#2563eb', accent: '#60a5fa', shell: '#57534e', shape: 'points', family: 'Copper Carbonate',
    fact: 'Azurite is deep midnight-sky blue and often grows right next to bright green Malachite in copper-rich rocks.',
  },
  {
    id: 'hematite', name: 'Hematite', mohs: 6.0, streak: 'Cherry Red', streakHex: '#b91c1c',
    color: '#475569', accent: '#cbd5e1', shell: '#334155', shape: 'rounded', family: 'Iron Oxide',
    fact: 'Big geology surprise! Hematite looks silver-black on the outside, yet always leaves a bold cherry-red streak — it is made of iron rust!',
  },
  {
    id: 'calcite', name: 'Honey Calcite', mohs: 3.0, streak: 'White', streakHex: '#f8fafc',
    color: '#f59e0b', accent: '#fde68a', shell: '#78716c', shape: 'cubes', family: 'Carbonate Mineral',
    fact: 'Clear calcite crystals have double refraction — look through one at printed words and you will see TWO copies of every letter!',
  },
  {
    id: 'selenite', name: 'Selenite', mohs: 2.0, streak: 'White', streakHex: '#f8fafc',
    color: '#e2e8f0', accent: '#ffffff', shell: '#94a3b8', shape: 'points', family: 'Gypsum Crystal',
    fact: 'Selenite is named after Selene, Greek goddess of the Moon. It is so soft (Mohs 2) that your fingernail can scratch it!',
  },
  {
    id: 'blue-agate', name: 'Blue Lace Agate', mohs: 6.8, streak: 'White', streakHex: '#f8fafc',
    color: '#60a5fa', accent: '#f1f5f9', shell: '#706863', shape: 'banded', family: 'Chalcedony Geode',
    fact: 'Agate geodes form inside ancient gas bubbles in cooled lava, filling layer by layer with lacy ribbons of silica over millions of years!',
  },
  {
    id: 'rhodochrosite', name: 'Rhodochrosite', mohs: 3.8, streak: 'White', streakHex: '#f8fafc',
    color: '#ec4899', accent: '#fbcfe8', shell: '#6b5b62', shape: 'banded', family: 'Manganese Carbonate',
    fact: 'Rhodochrosite forms raspberry-pink and cream wavy bands that look like rose petals painted inside cave stalactites.',
  },
  {
    id: 'peridot', name: 'Peridot', mohs: 6.8, streak: 'White', streakHex: '#f8fafc',
    color: '#84cc16', accent: '#ecfccb', shell: '#52524c', shape: 'hex', family: 'Olivine Crystal',
    fact: 'Peridot forms deep inside Earth’s hot mantle and rides volcanoes to the surface — scientists have even found Peridot inside meteorites from space!',
  },
  {
    id: 'topaz', name: 'Imperial Topaz', mohs: 8.0, streak: 'White', streakHex: '#f8fafc',
    color: '#ea580c', accent: '#fed7aa', shell: '#786254', shape: 'hex', family: 'Fluorosilicates',
    fact: 'At Mohs 8, Topaz is harder than quartz and steel! It takes a dazzling diamond-like shine when tumbled and polished.',
  },
];

export function testScratch(mineral, tool) {
  const scratched = tool.mohs > mineral.mohs;
  return {
    scratched,
    message: scratched
      ? `${tool.name} (${tool.mohs}) SCRATCHED ${mineral.name}! So ${mineral.name} is softer than ${tool.mohs}.`
      : `${tool.name} (${tool.mohs}) slid right off! ${mineral.name} is at least as hard as ${tool.mohs}!`,
  };
}
