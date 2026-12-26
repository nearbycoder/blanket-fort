// Mosaic Tile Studio — 24 glossy ceramic & glass colours, 4 tile shapes, 4 grouts, 14 guided templates + Free Grid

export const GRID = 16;

export const COLOURS = [
  { id: 'cobalt', name: 'Cobalt Blue', hex: '#1d4ed8', hi: '#6ea1ff', lo: '#102b7d' },
  { id: 'aegean', name: 'Aegean Sea', hex: '#2884b8', hi: '#7ed1ff', lo: '#154b6e' },
  { id: 'turquoise', name: 'Turquoise', hex: '#1eb8b0', hi: '#82f5ed', lo: '#0e6964' },
  { id: 'sky', name: 'Sky Glass', hex: '#7cc9f5', hi: '#c9ecff', lo: '#3d82ad' },
  { id: 'indigo', name: 'Deep Indigo', hex: '#34307d', hi: '#7973cc', lo: '#1a1745' },
  { id: 'emerald', name: 'Emerald', hex: '#1f9968', hi: '#6ee6b2', lo: '#0f5438' },
  { id: 'olive', name: 'Olive Leaf', hex: '#6f9c3b', hi: '#b4de7c', lo: '#3c591b' },
  { id: 'mint', name: 'Sea Mint', hex: '#79d9b4', hi: '#c4fae4', lo: '#388a6b' },
  { id: 'lemon', name: 'Lemon Glaze', hex: '#f7d840', hi: '#fff4a3', lo: '#b59212' },
  { id: 'gold', name: 'Gold Leaf', hex: '#e8a825', hi: '#ffe082', lo: '#966109' },
  { id: 'ochre', name: 'Warm Ochre', hex: '#d47c2a', hi: '#ffb86e', lo: '#80410c' },
  { id: 'sunset', name: 'Sunset Orange', hex: '#f0632c', hi: '#ffaa82', lo: '#992d0a' },
  { id: 'terracotta', name: 'Terracotta', hex: '#c7593c', hi: '#f2997e', lo: '#782b18' },
  { id: 'coral', name: 'Coral Reef', hex: '#f2727d', hi: '#ffb8bf', lo: '#9c343e' },
  { id: 'ruby', name: 'Ruby Tile', hex: '#cc2b40', hi: '#ff7d8e', lo: '#730f1d' },
  { id: 'rose', name: 'Rose Quartz', hex: '#e88eb8', hi: '#ffd1e6', lo: '#944369' },
  { id: 'lavender', name: 'Lavender', hex: '#987ae0', hi: '#d6c4ff', lo: '#523a94' },
  { id: 'plum', name: 'Plum Glaze', hex: '#73317a', hi: '#bc75c4', lo: '#3d1342' },
  { id: 'pearl', name: 'Pearl White', hex: '#f7f4eb', hi: '#ffffff', lo: '#c7c1b2' },
  { id: 'sand', name: 'Warm Sand', hex: '#e3c89d', hi: '#faebd2', lo: '#9e8155' },
  { id: 'amber', name: 'Honey Amber', hex: '#b56724', hi: '#e89d58', lo: '#66340c' },
  { id: 'sage', name: 'Sage Clay', hex: '#789e8c', hi: '#b6d9c8', lo: '#3f5c4e' },
  { id: 'slate', name: 'Harbour Slate', hex: '#54687d', hi: '#94abc2', lo: '#2b3947' },
  { id: 'charcoal', name: 'Charcoal', hex: '#2a303b', hi: '#616c80', lo: '#12151a' },
];

export const COLOUR_MAP = Object.fromEntries(COLOURS.map((c) => [c.id, c]));

export const SHAPES = [
  { id: 'square', name: 'Square', icon: '■' },
  { id: 'triangle', name: 'Triangle', icon: '◢' },
  { id: 'diamond', name: 'Diamond', icon: '◆' },
  { id: 'pebble', name: 'Pebble', icon: '●' },
];

export const GROUTS = [
  { id: 'sand', name: 'Warm Sand', hex: '#e4d6be', edge: '#cbb99d' },
  { id: 'white', name: 'Bright White', hex: '#f4f2ec', edge: '#d9d5cb' },
  { id: 'clay', name: 'Terracotta', hex: '#b8765c', edge: '#8f523a' },
  { id: 'charcoal', name: 'Charcoal', hex: '#343942', edge: '#1f2329' },
];

export const GROUT_MAP = Object.fromEntries(GROUTS.map((g) => [g.id, g]));

// Procedural 16x16 guided mosaic blueprints: returns array of {r, c, color, shape, rot}
function buildFromFn(fn) {
  const out = [];
  for (let r = 0; r < GRID; r++) {
    for (let c = 0; c < GRID; c++) {
      const res = fn(r, c);
      if (res) {
        out.push(typeof res === 'string'
          ? { r, c, color: res, shape: 'square', rot: 0 }
          : { r, c, shape: 'square', rot: 0, ...res });
      }
    }
  }
  return out;
}

export const TEMPLATES = [
  {
    id: 'sunburst', name: 'Sunburst',
    cells: buildFromFn((r, c) => {
      const dx = c - 7.5, dy = r - 7.5, d = Math.hypot(dx, dy);
      if (d < 2.6) return { color: 'lemon', shape: 'pebble' };
      if (d < 4.2) return { color: 'gold', shape: 'diamond' };
      const ang = (Math.atan2(dy, dx) + Math.PI * 2) % (Math.PI * 2);
      const ray = Math.floor(ang / (Math.PI / 6));
      if (d < 6.8) return { color: ray % 2 === 0 ? 'sunset' : 'ochre', shape: ray % 2 === 0 ? 'square' : 'diamond' };
      return { color: (r + c) % 2 === 0 ? 'cobalt' : 'aegean', shape: 'square' };
    }),
  },
  {
    id: 'dolphin', name: 'Dolphin',
    cells: buildFromFn((r, c) => {
      const dx = (c - 7.6) / 5.4, dy = (r - 7.8) / 4.2;
      const arch = Math.abs(dy + 0.35 - Math.cos(dx * 1.45) * 0.72);
      if (r === 6 && c === 11) return { color: 'charcoal', shape: 'pebble' };
      if (c >= 3 && c <= 13 && arch < 0.42 && r < 11) return { color: r < 7 ? 'aegean' : 'sky', shape: 'square' };
      if (r >= 9 && r <= 11 && c >= 2 && c <= 4) return { color: 'cobalt', shape: 'diamond' };
      if (r >= 4 && r <= 5 && c >= 7 && c <= 8) return { color: 'cobalt', shape: 'triangle', rot: 0 };
      if (r >= 12) return { color: (r + c) % 2 ? 'turquoise' : 'cobalt', shape: 'pebble' };
      return { color: r < 5 ? 'pearl' : 'mint', shape: 'square' };
    }),
  },
  {
    id: 'owl', name: 'Roman Owl',
    cells: buildFromFn((r, c) => {
      const dx = Math.abs(c - 7.5);
      if (r >= 2 && r <= 13 && dx <= 4.6) {
        if (r === 2 && dx < 2.2) return 'indigo';
        if (r === 5 && (c === 5 || c === 10)) return { color: 'charcoal', shape: 'pebble' };
        if (r >= 4 && r <= 6 && ((c >= 4 && c <= 6) || (c >= 9 && c <= 11))) return { color: 'lemon', shape: 'pebble' };
        if (r === 7 && dx < 1.2) return { color: 'sunset', shape: 'diamond' };
        if (r >= 8 && r <= 12 && dx < 2.6) return { color: (r + c) % 2 ? 'sand' : 'pearl', shape: 'diamond' };
        if (r === 13 && (c === 5 || c === 6 || c === 9 || c === 10)) return { color: 'gold', shape: 'square' };
        return { color: (r + c) % 2 ? 'amber' : 'terracotta', shape: 'square' };
      }
      if (r === 14) return { color: 'olive', shape: 'square' };
      return { color: (r + c) % 3 === 0 ? 'cobalt' : 'indigo', shape: 'square' };
    }),
  },
  {
    id: 'butterfly', name: 'Butterfly',
    cells: buildFromFn((r, c) => {
      const dx = Math.abs(c - 7.5), dy = r - 7.5;
      if (dx < 0.8 && r >= 3 && r <= 12) return { color: 'charcoal', shape: 'pebble' };
      if (dx >= 1 && dx <= 6.2 && r >= 2 && r <= 8 && (dx + Math.abs(dy + 2.5)) < 8.4) {
        if (dx > 2.2 && dx < 4.5 && r >= 4 && r <= 6) return { color: 'lemon', shape: 'pebble' };
        return { color: dx > 4.5 ? 'plum' : 'coral', shape: 'diamond' };
      }
      if (dx >= 1 && dx <= 5.2 && r >= 9 && r <= 13 && (dx + Math.abs(dy - 3)) < 7.2) {
        return { color: dx > 3 ? 'lavender' : 'rose', shape: 'diamond' };
      }
      return { color: (r + c) % 2 ? 'mint' : 'pearl', shape: 'square' };
    }),
  },
  {
    id: 'lighthouse', name: 'Lighthouse',
    cells: buildFromFn((r, c) => {
      if (r >= 13) return { color: (r + c) % 2 ? 'cobalt' : 'aegean', shape: 'pebble' };
      if (r === 12 && c >= 4 && c <= 11) return { color: 'slate', shape: 'square' };
      const halfW = r >= 5 ? 1.2 + (r - 5) * 0.18 : 1.5;
      if (r >= 4 && r <= 11 && Math.abs(c - 7.5) <= halfW) {
        if (r === 4) return { color: 'lemon', shape: 'diamond' };
        return { color: r % 2 === 0 ? 'ruby' : 'pearl', shape: 'square' };
      }
      if (r === 3 && Math.abs(c - 7.5) <= 1.6) return { color: 'charcoal', shape: 'square' };
      if (r === 4 && Math.abs(c - 7.5) > 2 && Math.abs(c - 7.5) < 7) return { color: 'lemon', shape: 'diamond' };
      return { color: r < 6 ? 'indigo' : 'sky', shape: 'square' };
    }),
  },
  {
    id: 'tree', name: 'Tree of Life',
    cells: buildFromFn((r, c) => {
      const dx = c - 7.5, dy = r - 5.5, d = Math.hypot(dx, dy);
      if (r >= 13) return { color: (r + c) % 2 ? 'olive' : 'emerald', shape: 'square' };
      if (r >= 8 && r <= 12 && Math.abs(dx) <= (r > 10 ? 1.6 : 1.0)) return { color: 'amber', shape: 'square' };
      if (d < 4.9) {
        if ((r * 3 + c * 5) % 7 === 0) return { color: 'coral', shape: 'pebble' };
        if ((r * 2 + c) % 5 === 0) return { color: 'lemon', shape: 'pebble' };
        return { color: (r + c) % 2 ? 'emerald' : 'olive', shape: 'diamond' };
      }
      return { color: 'sand', shape: 'square' };
    }),
  },
  {
    id: 'compass', name: 'Compass Rose',
    cells: buildFromFn((r, c) => {
      const dx = c - 7.5, dy = r - 7.5, ax = Math.abs(dx), ay = Math.abs(dy), d = Math.hypot(dx, dy);
      if (d < 1.6) return { color: 'gold', shape: 'pebble' };
      if ((ax < 1.3 && ay < 6.8) || (ay < 1.3 && ax < 6.8)) return { color: (dx + dy) > 0 ? 'ruby' : 'cobalt', shape: 'diamond' };
      if (Math.abs(ax - ay) < 1.1 && d < 6.2) return { color: 'gold', shape: 'diamond' };
      if (d > 6.2 && d < 7.4) return { color: (r + c) % 2 ? 'aegean' : 'pearl', shape: 'square' };
      return { color: 'sand', shape: 'square' };
    }),
  },
  {
    id: 'koi', name: 'Koi Fish',
    cells: buildFromFn((r, c) => {
      const d1 = Math.hypot((c - 5.2) / 2.2, (r - 6.8) / 4.2);
      const d2 = Math.hypot((c - 10.6) / 2.2, (r - 9.2) / 4.2);
      if (d1 < 1) return { color: (r + c) % 3 === 0 ? 'pearl' : 'sunset', shape: 'pebble' };
      if (d2 < 1) return { color: (r + c) % 3 === 0 ? 'gold' : 'pearl', shape: 'pebble' };
      if ((r === 11 && c >= 4 && c <= 6) || (r === 4 && c >= 10 && c <= 12)) return { color: 'coral', shape: 'diamond' };
      return { color: (r + c) % 2 ? 'turquoise' : 'aegean', shape: 'square' };
    }),
  },
  {
    id: 'sailboat', name: 'Sailboat',
    cells: buildFromFn((r, c) => {
      if (r >= 12) return { color: (r + c) % 2 ? 'cobalt' : 'turquoise', shape: 'pebble' };
      if (r >= 10 && r <= 11 && c >= 3 + (r - 10) && c <= 12 - (r - 10)) return { color: 'terracotta', shape: 'square' };
      if (c === 7 && r >= 2 && r <= 9) return { color: 'amber', shape: 'square' };
      if (r >= 3 && r <= 9 && c >= 8 && c <= 8 + (r - 3) * 0.7) return { color: 'pearl', shape: 'square' };
      if (r >= 4 && r <= 9 && c <= 6 && c >= 6 - (r - 4) * 0.65) return { color: 'lemon', shape: 'square' };
      if (Math.hypot(c - 13, r - 2.5) < 1.8) return { color: 'gold', shape: 'pebble' };
      return { color: 'sky', shape: 'square' };
    }),
  },
  {
    id: 'turtle', name: 'Sea Turtle',
    cells: buildFromFn((r, c) => {
      const dx = c - 7.5, dy = r - 7.8;
      if (Math.hypot(dx / 3.4, dy / 4.2) < 1) {
        return { color: Math.hypot(dx, dy) < 2.1 ? 'olive' : 'emerald', shape: 'diamond' };
      }
      if (r >= 2 && r <= 3 && Math.abs(dx) < 1.5) return { color: 'sage', shape: 'pebble' };
      if ((r >= 5 && r <= 7 && Math.abs(dx) >= 3.5 && Math.abs(dx) <= 5.8) ||
          (r >= 11 && r <= 12 && Math.abs(dx) >= 2.2 && Math.abs(dx) <= 4.4)) {
        return { color: 'sage', shape: 'pebble' };
      }
      return { color: (r + c) % 2 ? 'sky' : 'turquoise', shape: 'square' };
    }),
  },
  {
    id: 'flower', name: 'Seville Tile',
    cells: buildFromFn((r, c) => {
      const dx = c - 7.5, dy = r - 7.5, d = Math.hypot(dx, dy);
      if (r === 0 || r === 15 || c === 0 || c === 15) return { color: 'cobalt', shape: 'square' };
      if (d < 1.9) return { color: 'gold', shape: 'pebble' };
      const pet = Math.cos(Math.atan2(dy, dx) * 4);
      if (d < 4.5 + pet * 1.9) return { color: d < 3.6 ? 'coral' : 'ruby', shape: 'diamond' };
      if (Math.abs(Math.abs(dx) - Math.abs(dy)) < 1.2 && d > 4.2) return { color: 'emerald', shape: 'diamond' };
      return { color: 'pearl', shape: 'square' };
    }),
  },
  {
    id: 'castle', name: 'Hilltop Castle',
    cells: buildFromFn((r, c) => {
      if (r >= 13) return { color: (r + c) % 2 ? 'emerald' : 'olive', shape: 'square' };
      if (r >= 10 && r <= 12 && Math.abs(c - 7.5) <= 1.2) return { color: 'amber', shape: 'square' };
      if (r >= 7 && r <= 12 && c >= 3 && c <= 12) return { color: (r + c) % 2 ? 'sand' : 'pearl', shape: 'square' };
      if (r >= 4 && r <= 6 && (c === 3 || c === 4 || c === 7 || c === 8 || c === 11 || c === 12)) return { color: 'sand', shape: 'square' };
      if (r === 3 && (c === 3 || c === 4 || c === 7 || c === 8 || c === 11 || c === 12)) return { color: 'ruby', shape: 'diamond' };
      return { color: r < 5 ? 'cobalt' : 'sky', shape: 'square' };
    }),
  },
  {
    id: 'peacock', name: 'Peacock Plume',
    cells: buildFromFn((r, c) => {
      const dx = c - 7.5, dy = r - 6.5, d = Math.hypot(dx, dy * .85);
      if (r >= 11 && Math.abs(dx) < 0.8) return { color: 'gold', shape: 'square' };
      if (d < 1.8) return { color: 'indigo', shape: 'pebble' };
      if (d < 3.3) return { color: 'turquoise', shape: 'pebble' };
      if (d < 4.9) return { color: 'gold', shape: 'diamond' };
      if (d < 6.4) return { color: (r + c) % 2 ? 'emerald' : 'aegean', shape: 'diamond' };
      return { color: 'pearl', shape: 'square' };
    }),
  },
  {
    id: 'heart', name: 'Mosaic Heart',
    cells: buildFromFn((r, c) => {
      const x = (c - 7.5) / 5.2, y = -(r - 8.2) / 5.2;
      const eq = Math.pow(x * x + y * y - 1, 3) - x * x * y * y * y;
      if (eq < 0) return { color: (r + c) % 3 === 0 ? 'coral' : (r + c) % 2 === 0 ? 'ruby' : 'rose', shape: 'diamond' };
      if (r === 0 || r === 15 || c === 0 || c === 15) return { color: 'gold', shape: 'square' };
      return { color: 'pearl', shape: 'square' };
    }),
  },
  {
    id: 'free', name: 'Free Grid',
    cells: [],
  },
];

export const TEMPLATE_MAP = Object.fromEntries(TEMPLATES.map((t) => [t.id, t]));
