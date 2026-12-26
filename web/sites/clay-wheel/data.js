// Pottery Wheel data: clays, 12 silhouette challenges, 24 glazes/speckles/patterns.

export const SLICES = 28; // bottom (0) to rim (27)

export const CLAYS = [
  {
    id: 'terracotta', name: 'Terracotta', note: 'Warm earthy red-orange clay',
    raw: ['#e38c61', '#c7663c', '#8c3c1d'],
    bisque: ['#efb08c', '#d8825a', '#9c4c2a'],
    rim: '#f5b895', inside: '#6b2c15', speckle: null,
  },
  {
    id: 'porcelain', name: 'Cream Porcelain', note: 'Silky pale ivory clay',
    raw: ['#f7f0e6', '#e0d3c2', '#b3a18d'],
    bisque: ['#fffdf8', '#f0e7d8', '#c8bba8'],
    rim: '#fffaf0', inside: '#a69480', speckle: null,
  },
  {
    id: 'stoneware', name: 'Speckled Stoneware', note: 'Toasty tan clay with tiny iron flecks',
    raw: ['#d9be9e', '#b89470', '#7d5b3e'],
    bisque: ['#ead4b7', '#cca883', '#8c694a'],
    rim: '#f0dec4', inside: '#664a32', speckle: '#4f3522',
  },
  {
    id: 'midnight', name: 'Midnight Clay', note: 'Velvety slate-charcoal clay',
    raw: ['#6f758a', '#4c5166', '#2a2d3d'],
    bisque: ['#858ba3', '#5c627a', '#35384a'],
    rim: '#9ca2ba', inside: '#1f2230', speckle: '#b8c3e0',
  },
];
export const CLAY_MAP = Object.fromEntries(CLAYS.map((c) => [c.id, c]));

// Helper to sample a smooth profile from [t, radius] control knots (t: 0 bottom -> 1 top)
export function profileFromKnots(knots) {
  const out = [];
  for (let i = 0; i < SLICES; i++) {
    const t = i / (SLICES - 1);
    let a = knots[0], b = knots[knots.length - 1];
    for (let k = 0; k < knots.length - 1; k++) {
      if (t >= knots[k][0] && t <= knots[k + 1][0]) {
        a = knots[k];
        b = knots[k + 1];
        break;
      }
    }
    const u = b[0] === a[0] ? 0 : (t - a[0]) / (b[0] - a[0]);
    const s = u * u * (3 - 2 * u); // smoothstep
    out.push(+(a[1] + (b[1] - a[1]) * s).toFixed(3));
  }
  return out;
}

export const DEFAULT_PROFILE = profileFromKnots([
  [0, 0.42], [0.15, 0.56], [0.45, 0.64], [0.75, 0.48], [0.92, 0.42], [1, 0.46],
]);

// 12 Silhouette Challenges
export const CHALLENGES = [
  {
    id: 'mug', name: 'Cosy Mug', stars: 1, hint: 'Straight warm sides with a sturdy foot.',
    handle: 'right', spout: false,
    profile: profileFromKnots([[0, 0.50], [0.1, 0.54], [0.5, 0.55], [0.9, 0.54], [1, 0.56]]),
  },
  {
    id: 'bowl', name: 'Soup Bowl', stars: 1, hint: 'Narrow base opening wide and round at the rim.',
    handle: 'none', spout: false,
    profile: profileFromKnots([[0, 0.34], [0.15, 0.56], [0.45, 0.78], [0.8, 0.88], [1, 0.90]]),
  },
  {
    id: 'vase', name: 'Classic Vase', stars: 1, hint: 'Round belly, slim neck, and gentle flared lip.',
    handle: 'none', spout: false,
    profile: profileFromKnots([[0, 0.38], [0.22, 0.64], [0.48, 0.72], [0.76, 0.34], [0.9, 0.32], [1, 0.46]]),
  },
  {
    id: 'honeypot', name: 'Honey Pot', stars: 1, hint: 'Chubby little round jar with a cute collar.',
    handle: 'none', spout: false,
    profile: profileFromKnots([[0, 0.44], [0.22, 0.74], [0.52, 0.78], [0.8, 0.52], [0.9, 0.46], [1, 0.54]]),
  },
  {
    id: 'pitcher', name: 'Milk Pitcher', stars: 2, hint: 'Plump lower belly rising into a pouring neck.',
    handle: 'right', spout: true,
    profile: profileFromKnots([[0, 0.44], [0.22, 0.68], [0.46, 0.66], [0.74, 0.44], [0.9, 0.44], [1, 0.52]]),
  },
  {
    id: 'teapot', name: 'Cosy Teapot', stars: 2, hint: 'Wide round belly tucked in neatly at the top.',
    handle: 'right', spout: true,
    profile: profileFromKnots([[0, 0.46], [0.2, 0.76], [0.48, 0.84], [0.76, 0.62], [0.9, 0.44], [1, 0.46]]),
  },
  {
    id: 'goblet', name: 'Royal Goblet', stars: 2, hint: 'Sturdy foot, slender stem, and wide cup on top!',
    handle: 'none', spout: false,
    profile: profileFromKnots([[0, 0.50], [0.1, 0.44], [0.22, 0.22], [0.44, 0.20], [0.64, 0.52], [0.85, 0.64], [1, 0.68]]),
  },
  {
    id: 'budvase', name: 'Bud Vase', stars: 2, hint: 'Teardrop bottom with a super slim tall flower neck.',
    handle: 'none', spout: false,
    profile: profileFromKnots([[0, 0.36], [0.22, 0.64], [0.42, 0.56], [0.62, 0.24], [0.88, 0.22], [1, 0.30]]),
  },
  {
    id: 'amphora', name: 'Greek Amphora', stars: 3, hint: 'Graceful tapered base, broad shoulders, tall neck.',
    handle: 'both', spout: false,
    profile: profileFromKnots([[0, 0.28], [0.14, 0.34], [0.42, 0.66], [0.64, 0.70], [0.78, 0.34], [0.93, 0.34], [1, 0.48]]),
  },
  {
    id: 'candle', name: 'Candle Holder', stars: 2, hint: 'Wide saucer base with a cosy pinch in the middle.',
    handle: 'right', spout: false,
    profile: profileFromKnots([[0, 0.74], [0.14, 0.80], [0.28, 0.40], [0.52, 0.32], [0.76, 0.44], [0.9, 0.38], [1, 0.50]]),
  },
  {
    id: 'lantern', name: 'Garden Lantern', stars: 3, hint: 'Two stacked cosy curves like a glowing pagoda!',
    handle: 'none', spout: false,
    profile: profileFromKnots([[0, 0.44], [0.22, 0.72], [0.45, 0.40], [0.68, 0.72], [0.88, 0.42], [1, 0.52]]),
  },
  {
    id: 'berryjar', name: 'Tall Berry Crock', stars: 2, hint: 'Tall proud jar with a tucked waist and rolled lip.',
    handle: 'both', spout: false,
    profile: profileFromKnots([[0, 0.52], [0.22, 0.62], [0.48, 0.50], [0.74, 0.64], [0.9, 0.52], [1, 0.60]]),
  },
];
export const CHALLENGE_MAP = Object.fromEntries(CHALLENGES.map((c) => [c.id, c]));

// 24 Painterly Glazes, Speckles & Band Patterns
export const GLAZES = [
  // 12 Classic Glossy Glazes
  { id: 'cobalt', name: 'Cobalt Blue', group: 'glaze', base: '#2e5eb8', hi: '#7fb0ff', dark: '#17316b', pat: 'solid' },
  { id: 'celadon', name: 'Celadon Jade', group: 'glaze', base: '#79b89c', hi: '#c2ecd7', dark: '#3f735d', pat: 'solid' },
  { id: 'honey', name: 'Honey Amber', group: 'glaze', base: '#e69d2e', hi: '#ffe08a', dark: '#94570b', pat: 'solid' },
  { id: 'berry', name: 'Berry Rose', group: 'glaze', base: '#cf4c73', hi: '#ffa1bc', dark: '#7c1e3c', pat: 'solid' },
  { id: 'sage', name: 'Meadow Sage', group: 'glaze', base: '#6e9a59', hi: '#b5db9e', dark: '#395a2b', pat: 'solid' },
  { id: 'sun', name: 'Buttercup Sun', group: 'glaze', base: '#f3cb3e', hi: '#fff1a6', dark: '#a67b0d', pat: 'solid' },
  { id: 'midnight', name: 'Midnight Indigo', group: 'glaze', base: '#2c2f6e', hi: '#6d73c4', dark: '#15173d', pat: 'solid' },
  { id: 'lavender', name: 'Lavender Mist', group: 'glaze', base: '#9e7fd4', hi: '#decaff', dark: '#563c87', pat: 'solid' },
  { id: 'coral', name: 'Coral Sunset', group: 'glaze', base: '#ea6c52', hi: '#ffb5a3', dark: '#993320', pat: 'solid' },
  { id: 'teal', name: 'Seafoam Teal', group: 'glaze', base: '#2aa6a1', hi: '#8beae4', dark: '#115d5a', pat: 'solid' },
  { id: 'copper', name: 'Copper Penny', group: 'glaze', base: '#b8623b', hi: '#f2a982', dark: '#662d14', pat: 'solid' },
  { id: 'pearl', name: 'Cream Pearl', group: 'glaze', base: '#f5ebd6', hi: '#ffffff', dark: '#b8a88c', pat: 'solid' },

  // 6 Speckled / Reactive Glazes
  { id: 'robin', name: "Robin's Egg", group: 'speckle', base: '#6dc9d4', hi: '#c7f6fa', dark: '#2d7b85', pat: 'speckle', accent: '#61412b' },
  { id: 'starry', name: 'Starry Night', group: 'speckle', base: '#243063', hi: '#6778bd', dark: '#111738', pat: 'stars-tiny', accent: '#ffe57f' },
  { id: 'moss', name: 'Mossy Stone', group: 'speckle', base: '#7e9968', hi: '#bfd6a9', dark: '#435733', pat: 'speckle', accent: '#364526' },
  { id: 'peach', name: 'Peach Crackle', group: 'speckle', base: '#f4ae8c', hi: '#ffe0cf', dark: '#b06443', pat: 'speckle', accent: '#fff4e6' },
  { id: 'foam', name: 'Ocean Foam', group: 'speckle', base: '#3d8bc2', hi: '#9cd4fa', dark: '#1a4c73', pat: 'drip', accent: '#e8f9ff' },
  { id: 'caramel', name: 'Caramel Drip', group: 'speckle', base: '#c77d3e', hi: '#f5be84', dark: '#733d12', pat: 'drip', accent: '#fff1d1' },

  // 6 Decorative Band Patterns
  { id: 'pat-dots', name: 'Polka Band', group: 'pattern', base: '#e85d75', hi: '#ffadc0', dark: '#91243a', pat: 'dots', accent: '#fff6d6' },
  { id: 'pat-waves', name: 'Sea Waves', group: 'pattern', base: '#2f8cc4', hi: '#8cd3ff', dark: '#154e75', pat: 'waves', accent: '#e8fbff' },
  { id: 'pat-zig', name: 'Sunny Zigzag', group: 'pattern', base: '#f0a629', hi: '#ffe08a', dark: '#995c08', pat: 'zigzag', accent: '#4e2715' },
  { id: 'pat-stars', name: 'Gold Stars', group: 'pattern', base: '#5a4499', hi: '#a38ce6', dark: '#2b1d57', pat: 'stars', accent: '#ffd859' },
  { id: 'pat-petals', name: 'Folk Petals', group: 'pattern', base: '#3d9970', hi: '#8ce0b8', dark: '#1c5c40', pat: 'petals', accent: '#ffccd8' },
  { id: 'pat-stripes', name: 'Candy Stripes', group: 'pattern', base: '#f5ebd6', hi: '#ffffff', dark: '#b3a388', pat: 'stripes', accent: '#d94c4c' },
];
export const GLAZE_MAP = Object.fromEntries(GLAZES.map((g) => [g.id, g]));

export const GLAZE_GROUPS = [
  { id: 'all', name: 'All (24)' },
  { id: 'glaze', name: 'Glossy (12)' },
  { id: 'speckle', name: 'Speckled (6)' },
  { id: 'pattern', name: 'Patterns (6)' },
];

export function matchPercent(a, b) {
  let err = 0;
  for (let i = 0; i < SLICES; i++) err += Math.abs(a[i] - b[i]);
  const avg = err / SLICES;
  return Math.max(0, Math.min(100, Math.round(100 - avg * 240)));
}
