// Stained Glass Window data: 30 textured jewel glasses & 18 lead-line templates.

export const GLASS_GROUPS = [
  { id: 'all', name: 'All (30)' },
  { id: 'cathedral', name: 'Cathedral' },
  { id: 'rippled', name: 'Rippled' },
  { id: 'starry', name: 'Starry' },
  { id: 'frosted', name: 'Frosted' },
];

export const GLASSES = [
  // 10 Cathedral Jewel Glasses
  { id: 'ruby', name: 'Ruby Cathedral', group: 'cathedral', c1: '#f03e5a', c2: '#b31232', hi: '#ff96a8' },
  { id: 'sapphire', name: 'Sapphire Blue', group: 'cathedral', c1: '#2d72e8', c2: '#123691', hi: '#91c2ff' },
  { id: 'emerald', name: 'Emerald Leaf', group: 'cathedral', c1: '#23b574', c2: '#0d6e43', hi: '#8ef5c2' },
  { id: 'amber', name: 'Amber Gold', group: 'cathedral', c1: '#f7b731', c2: '#c26b0a', hi: '#fff09c' },
  { id: 'amethyst', name: 'Royal Amethyst', group: 'cathedral', c1: '#9558e8', c2: '#4d1f9c', hi: '#dbb5ff' },
  { id: 'turquoise', name: 'Turquoise Sea', group: 'cathedral', c1: '#22c2cf', c2: '#0d6f80', hi: '#9ef6ff' },
  { id: 'rose', name: 'Rose Quartz', group: 'cathedral', c1: '#f26ea9', c2: '#a82a67', hi: '#ffc2df' },
  { id: 'tangerine', name: 'Tangerine Flame', group: 'cathedral', c1: '#f57636', c2: '#b5370b', hi: '#ffc69c' },
  { id: 'cobalt', name: 'Deep Cobalt', group: 'cathedral', c1: '#3d4fd4', c2: '#192173', hi: '#9eaaff' },
  { id: 'citrine', name: 'Citrine Glow', group: 'cathedral', c1: '#e6e035', c2: '#9c9008', hi: '#ffffa8' },

  // 8 Rippled Textured Glasses
  { id: 'rip-ocean', name: 'Rippled Ocean', group: 'rippled', c1: '#2c93d9', c2: '#10538c', hi: '#9be0ff' },
  { id: 'rip-mint', name: 'Rippled Mint', group: 'rippled', c1: '#4fd9a7', c2: '#1b8562', hi: '#b8ffdf' },
  { id: 'rip-sunset', name: 'Rippled Sunset', group: 'rippled', c1: '#ff7b54', c2: '#c7362e', hi: '#ffd0a8' },
  { id: 'rip-violet', name: 'Rippled Violet', group: 'rippled', c1: '#7d63e6', c2: '#402694', hi: '#cbbdff' },
  { id: 'rip-honey', name: 'Rippled Honey', group: 'rippled', c1: '#f2c14e', c2: '#b57b18', hi: '#fff1b3' },
  { id: 'rip-berry', name: 'Rippled Berry', group: 'rippled', c1: '#d94378', c2: '#7d1741', hi: '#ffa3c4' },
  { id: 'rip-aqua', name: 'Rippled Aqua', group: 'rippled', c1: '#53d6e8', c2: '#18859c', hi: '#c2f8ff' },
  { id: 'rip-moss', name: 'Rippled Forest', group: 'rippled', c1: '#53b856', c2: '#1f6e27', hi: '#b0f5b0' },

  // 6 Starry Iridescent Glasses
  { id: 'star-midnight', name: 'Starry Midnight', group: 'starry', c1: '#2a3480', c2: '#101545', hi: '#ffe985' },
  { id: 'star-teal', name: 'Starry Teal', group: 'starry', c1: '#1c8c9c', c2: '#094352', hi: '#fff3a1' },
  { id: 'star-plum', name: 'Starry Plum', group: 'starry', c1: '#7c349e', c2: '#391054', hi: '#ffd4fc' },
  { id: 'star-ruby', name: 'Starry Ruby', group: 'starry', c1: '#c92a54', c2: '#6b0c29', hi: '#ffe3a8' },
  { id: 'star-sky', name: 'Starry Azure', group: 'starry', c1: '#3b82e6', c2: '#18428c', hi: '#e3f4ff' },
  { id: 'star-emerald', name: 'Starry Emerald', group: 'starry', c1: '#239e74', c2: '#0b4f39', hi: '#e0ffbd' },

  // 6 Frosted / Opal Glasses
  { id: 'frost-moon', name: 'Frosted Moonbeam', group: 'frosted', c1: '#d9e7ff', c2: '#9fb7e0', hi: '#ffffff' },
  { id: 'frost-peach', name: 'Frosted Peach', group: 'frosted', c1: '#ffd0ba', c2: '#e09679', hi: '#fff4ed' },
  { id: 'frost-sky', name: 'Frosted Sky', group: 'frosted', c1: '#b5e3ff', c2: '#75b5e6', hi: '#f2fbff' },
  { id: 'frost-lav', name: 'Frosted Lavender', group: 'frosted', c1: '#dec9ff', c2: '#a687db', hi: '#faf5ff' },
  { id: 'frost-cream', name: 'Frosted Cream', group: 'frosted', c1: '#fff3d1', c2: '#dec58c', hi: '#ffffff' },
  { id: 'frost-clear', name: 'Clear Glass', group: 'frosted', c1: '#e6f0fa', c2: '#bdd0e3', hi: '#ffffff' },
];
export const GLASS_MAP = Object.fromEntries(GLASSES.map((g) => [g.id, g]));

// Procedural glass tile cache (for canvas patterns and swatch previews)
const tileCache = new Map();
export function glassTile(glassId) {
  if (tileCache.has(glassId)) return tileCache.get(glassId);
  const gl = GLASS_MAP[glassId] ?? GLASSES[0];
  const sz = 64;
  const c = document.createElement('canvas');
  c.width = sz; c.height = sz;
  const g = c.getContext('2d');

  const grad = g.createLinearGradient(0, 0, sz, sz);
  grad.addColorStop(0, gl.c1);
  grad.addColorStop(0.55, gl.c2);
  grad.addColorStop(1, gl.c1);
  g.fillStyle = grad;
  g.fillRect(0, 0, sz, sz);

  if (gl.group === 'cathedral') {
    // Organic cathedral glass mottling
    for (let i = 0; i < 10; i++) {
      const px = ((i * 29 + 7) % 64);
      const py = ((i * 43 + 13) % 64);
      const r = 10 + (i % 4) * 5;
      const rg = g.createRadialGradient(px, py, 1, px, py, r);
      rg.addColorStop(0, gl.hi + '44');
      rg.addColorStop(1, gl.c2 + '00');
      g.fillStyle = rg;
      g.beginPath(); g.arc(px, py, r, 0, Math.PI * 2); g.fill();
    }
  } else if (gl.group === 'rippled') {
    // Wavy water-glass ripples
    g.strokeStyle = gl.hi + '66';
    g.lineWidth = 3;
    for (let y = 6; y < sz; y += 10) {
      g.beginPath();
      for (let x = 0; x <= sz; x += 4) {
        const wy = y + Math.sin((x / sz) * Math.PI * 2 + y * 0.2) * 3;
        if (x === 0) g.moveTo(x, wy); else g.lineTo(x, wy);
      }
      g.stroke();
    }
  } else if (gl.group === 'starry') {
    // Twinkling glass stars & flecks
    g.fillStyle = gl.hi;
    const stars = [[12, 14, 4], [44, 18, 3], [28, 36, 4.5], [52, 48, 3.2], [14, 52, 2.8], [38, 8, 2.2]];
    for (const [sx, sy, sr] of stars) {
      g.beginPath();
      g.moveTo(sx, sy - sr); g.lineTo(sx + sr * 0.3, sy - sr * 0.3);
      g.lineTo(sx + sr, sy); g.lineTo(sx + sr * 0.3, sy + sr * 0.3);
      g.lineTo(sx, sy + sr); g.lineTo(sx - sr * 0.3, sy + sr * 0.3);
      g.lineTo(sx - sr, sy); g.lineTo(sx - sr * 0.3, sy - sr * 0.3);
      g.closePath();
      g.fill();
    }
  } else if (gl.group === 'frosted') {
    // Soft opalescent crystal frost
    g.fillStyle = 'rgba(255,255,255,0.22)';
    for (let i = 0; i < 36; i++) {
      const px = (i * 19 + 5) % sz;
      const py = (i * 31 + 11) % sz;
      g.fillRect(px, py, 3, 3);
    }
  }

  // Diagonal luminous glint
  g.fillStyle = 'rgba(255,255,255,0.16)';
  g.beginPath();
  g.moveTo(0, 0); g.lineTo(sz * 0.55, 0); g.lineTo(0, sz * 0.55);
  g.closePath();
  g.fill();

  tileCache.set(glassId, c);
  return c;
}

// Helper drawing primitives in normalized (0..1, 0..1) window coordinates
function line(ctx, w, h, x1, y1, x2, y2) {
  ctx.beginPath(); ctx.moveTo(x1 * w, y1 * h); ctx.lineTo(x2 * w, y2 * h); ctx.stroke();
}
function poly(ctx, w, h, pts, close = true) {
  ctx.beginPath();
  pts.forEach(([x, y], i) => { if (i === 0) ctx.moveTo(x * w, y * h); else ctx.lineTo(x * w, y * h); });
  if (close) ctx.closePath();
  ctx.stroke();
}
function circ(ctx, w, h, cx, cy, r) {
  ctx.beginPath(); ctx.arc(cx * w, cy * h, r * Math.min(w, h), 0, Math.PI * 2); ctx.stroke();
}
function ell(ctx, w, h, cx, cy, rx, ry) {
  ctx.beginPath(); ctx.ellipse(cx * w, cy * h, rx * w, ry * h, 0, 0, Math.PI * 2); ctx.stroke();
}

// 18 Intricate Lead-Line Templates + Blank Custom Window
export const TEMPLATES = [
  {
    id: 'rose', name: 'Rose Window', frame: 'arch',
    palette: ['ruby', 'amber', 'sapphire', 'amethyst', 'emerald', 'turquoise'],
    draw(ctx, w, h) {
      const cx = 0.5, cy = 0.42;
      circ(ctx, w, h, cx, cy, 0.38);
      circ(ctx, w, h, cx, cy, 0.25);
      circ(ctx, w, h, cx, cy, 0.12);
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const rIn = i % 2 === 0 ? 0.12 : 0.25;
        ctx.beginPath();
        ctx.moveTo(cx * w + Math.cos(a) * rIn * w, cy * h + Math.sin(a) * rIn * w);
        ctx.lineTo(cx * w + Math.cos(a) * 0.38 * w, cy * h + Math.sin(a) * 0.38 * w);
        ctx.stroke();
      }
      // Lower lancet mullions
      line(ctx, w, h, 0, 0.78, 1, 0.78);
      line(ctx, w, h, 0.33, 0.78, 0.33, 1);
      line(ctx, w, h, 0.67, 0.78, 0.67, 1);
      line(ctx, w, h, 0.5, 0.78, 0.5, 1);
      // Corner spandrels
      line(ctx, w, h, 0, 0.42, 0.12, 0.42);
      line(ctx, w, h, 0.88, 0.42, 1, 0.42);
    },
  },
  {
    id: 'castle', name: 'Castle', frame: 'arch',
    palette: ['star-midnight', 'amber', 'sapphire', 'ruby', 'emerald', 'frost-cream'],
    draw(ctx, w, h) {
      // Hills & sky band
      line(ctx, w, h, 0, 0.76, 1, 0.76);
      line(ctx, w, h, 0, 0.88, 1, 0.88);
      // Central keep
      poly(ctx, w, h, [[0.32, 0.76], [0.32, 0.40], [0.68, 0.40], [0.68, 0.76]]);
      // Central spire
      poly(ctx, w, h, [[0.41, 0.40], [0.50, 0.16], [0.59, 0.40]]);
      // Left & right towers
      poly(ctx, w, h, [[0.14, 0.76], [0.14, 0.46], [0.32, 0.46], [0.32, 0.76]]);
      poly(ctx, w, h, [[0.12, 0.46], [0.23, 0.28], [0.34, 0.46]]);
      poly(ctx, w, h, [[0.68, 0.76], [0.68, 0.46], [0.86, 0.46], [0.86, 0.76]]);
      poly(ctx, w, h, [[0.66, 0.46], [0.77, 0.28], [0.88, 0.46]]);
      // Gate & windows
      poly(ctx, w, h, [[0.43, 0.76], [0.43, 0.60], [0.50, 0.54], [0.57, 0.60], [0.57, 0.76]]);
      line(ctx, w, h, 0.50, 0.54, 0.50, 0.76);
      poly(ctx, w, h, [[0.45, 0.49], [0.55, 0.49], [0.55, 0.43], [0.45, 0.43]]);
      circ(ctx, w, h, 0.23, 0.58, 0.05);
      circ(ctx, w, h, 0.77, 0.58, 0.05);
      // Moon & sun rays
      circ(ctx, w, h, 0.74, 0.19, 0.07);
      line(ctx, w, h, 0, 0.34, 0.16, 0.34);
      line(ctx, w, h, 0.84, 0.34, 1, 0.34);
    },
  },
  {
    id: 'dragon', name: 'Dragon', frame: 'arch',
    palette: ['emerald', 'tangerine', 'amber', 'ruby', 'star-midnight', 'rip-moss'],
    draw(ctx, w, h) {
      // Sky diagonals
      line(ctx, w, h, 0, 0.28, 1, 0.28);
      line(ctx, w, h, 0, 0.76, 1, 0.76);
      // Dragon body & curled tail
      poly(ctx, w, h, [[0.24, 0.76], [0.22, 0.56], [0.36, 0.44], [0.54, 0.46], [0.64, 0.60], [0.54, 0.76]]);
      // Belly scales
      line(ctx, w, h, 0.34, 0.54, 0.56, 0.56);
      line(ctx, w, h, 0.30, 0.65, 0.58, 0.66);
      // Tail
      poly(ctx, w, h, [[0.64, 0.62], [0.84, 0.68], [0.90, 0.56], [0.76, 0.56]]);
      // Neck & head
      poly(ctx, w, h, [[0.34, 0.44], [0.30, 0.24], [0.44, 0.20], [0.52, 0.30], [0.44, 0.45]]);
      // Snout & fire breath
      poly(ctx, w, h, [[0.30, 0.26], [0.14, 0.24], [0.18, 0.34], [0.32, 0.34]]);
      poly(ctx, w, h, [[0.14, 0.27], [0.02, 0.20], [0.08, 0.31], [0.02, 0.39], [0.16, 0.33]]);
      // Big bat wings
      poly(ctx, w, h, [[0.48, 0.46], [0.76, 0.22], [0.92, 0.38], [0.76, 0.48], [0.60, 0.52]]);
      line(ctx, w, h, 0.54, 0.46, 0.84, 0.32);
      line(ctx, w, h, 0.56, 0.48, 0.80, 0.43);
      // Horn & eye
      poly(ctx, w, h, [[0.40, 0.21], [0.48, 0.10], [0.48, 0.24]]);
      circ(ctx, w, h, 0.36, 0.27, 0.032);
    },
  },
  {
    id: 'whale', name: 'Whale', frame: 'arch',
    palette: ['rip-ocean', 'sapphire', 'turquoise', 'rip-aqua', 'frost-sky', 'amber'],
    draw(ctx, w, h) {
      // Water horizon & waves
      line(ctx, w, h, 0, 0.34, 1, 0.34);
      line(ctx, w, h, 0, 0.78, 1, 0.78);
      line(ctx, w, h, 0, 0.89, 1, 0.89);
      // Whale body
      poly(ctx, w, h, [[0.12, 0.58], [0.16, 0.40], [0.40, 0.35], [0.64, 0.46], [0.78, 0.54], [0.62, 0.68], [0.28, 0.70]]);
      // Belly stripe
      line(ctx, w, h, 0.14, 0.58, 0.62, 0.62);
      line(ctx, w, h, 0.32, 0.59, 0.30, 0.70);
      line(ctx, w, h, 0.46, 0.60, 0.44, 0.69);
      // Tail flukes
      poly(ctx, w, h, [[0.76, 0.54], [0.92, 0.38], [0.88, 0.54], [0.94, 0.68], [0.76, 0.58]]);
      // Spout fountain
      poly(ctx, w, h, [[0.34, 0.36], [0.24, 0.16], [0.36, 0.22], [0.46, 0.14], [0.39, 0.36]]);
      // Eye & sun
      circ(ctx, w, h, 0.24, 0.49, 0.036);
      circ(ctx, w, h, 0.76, 0.19, 0.08);
    },
  },
  {
    id: 'owl', name: 'Owl', frame: 'arch',
    palette: ['amber', 'tangerine', 'star-midnight', 'emerald', 'frost-cream', 'amethyst'],
    draw(ctx, w, h) {
      // Branch
      poly(ctx, w, h, [[0, 0.79], [1, 0.75], [1, 0.83], [0, 0.87]]);
      // Body oval
      ell(ctx, w, h, 0.5, 0.54, 0.28, 0.26);
      // Head
      circ(ctx, w, h, 0.5, 0.31, 0.19);
      // Ear tufts
      poly(ctx, w, h, [[0.32, 0.22], [0.26, 0.10], [0.41, 0.16]]);
      poly(ctx, w, h, [[0.68, 0.22], [0.74, 0.10], [0.59, 0.16]]);
      // Big eyes & beak
      circ(ctx, w, h, 0.41, 0.31, 0.075);
      circ(ctx, w, h, 0.59, 0.31, 0.075);
      poly(ctx, w, h, [[0.46, 0.35], [0.54, 0.35], [0.50, 0.43]]);
      // Wings & belly diamond
      poly(ctx, w, h, [[0.24, 0.44], [0.16, 0.64], [0.30, 0.74], [0.34, 0.54]]);
      poly(ctx, w, h, [[0.76, 0.44], [0.84, 0.64], [0.70, 0.74], [0.66, 0.54]]);
      poly(ctx, w, h, [[0.50, 0.47], [0.62, 0.60], [0.50, 0.74], [0.38, 0.60]]);
      // Night background dividers
      line(ctx, w, h, 0, 0.36, 0.30, 0.36);
      line(ctx, w, h, 0.70, 0.36, 1, 0.36);
    },
  },
  {
    id: 'lighthouse', name: 'Lighthouse', frame: 'arch',
    palette: ['ruby', 'frost-cream', 'amber', 'rip-ocean', 'sapphire', 'citrine'],
    draw(ctx, w, h) {
      // Sea & rocky cliff
      line(ctx, w, h, 0, 0.68, 1, 0.68);
      line(ctx, w, h, 0, 0.84, 1, 0.84);
      poly(ctx, w, h, [[0.20, 0.99], [0.30, 0.74], [0.70, 0.74], [0.82, 0.99]]);
      // Tower with red/white stripes
      poly(ctx, w, h, [[0.38, 0.74], [0.43, 0.30], [0.57, 0.30], [0.62, 0.74]]);
      line(ctx, w, h, 0.415, 0.41, 0.585, 0.41);
      line(ctx, w, h, 0.405, 0.52, 0.595, 0.52);
      line(ctx, w, h, 0.39, 0.63, 0.61, 0.63);
      // Lantern room & cap
      poly(ctx, w, h, [[0.42, 0.30], [0.42, 0.21], [0.58, 0.21], [0.58, 0.30]]);
      poly(ctx, w, h, [[0.40, 0.21], [0.50, 0.12], [0.60, 0.21]]);
      // Light beams radiating out!
      line(ctx, w, h, 0.42, 0.23, 0, 0.14);
      line(ctx, w, h, 0.42, 0.28, 0, 0.39);
      line(ctx, w, h, 0.58, 0.23, 1, 0.14);
      line(ctx, w, h, 0.58, 0.28, 1, 0.39);
    },
  },
  {
    id: 'butterfly', name: 'Butterfly', frame: 'arch',
    palette: ['amethyst', 'rose', 'turquoise', 'amber', 'sapphire', 'frost-sky'],
    draw(ctx, w, h) {
      // Center body
      ell(ctx, w, h, 0.5, 0.52, 0.055, 0.24);
      circ(ctx, w, h, 0.5, 0.25, 0.055);
      // Upper wings
      poly(ctx, w, h, [[0.45, 0.44], [0.14, 0.20], [0.10, 0.44], [0.24, 0.55], [0.45, 0.52]]);
      poly(ctx, w, h, [[0.55, 0.44], [0.86, 0.20], [0.90, 0.44], [0.76, 0.55], [0.55, 0.52]]);
      // Lower wings
      poly(ctx, w, h, [[0.45, 0.54], [0.18, 0.58], [0.22, 0.80], [0.42, 0.74], [0.46, 0.62]]);
      poly(ctx, w, h, [[0.55, 0.54], [0.82, 0.58], [0.78, 0.80], [0.58, 0.74], [0.54, 0.62]]);
      // Wing jewels
      circ(ctx, w, h, 0.27, 0.39, 0.075);
      circ(ctx, w, h, 0.73, 0.39, 0.075);
      circ(ctx, w, h, 0.31, 0.68, 0.055);
      circ(ctx, w, h, 0.69, 0.68, 0.055);
      // Background mosaic rays
      line(ctx, w, h, 0.5, 0, 0.5, 0.20);
      line(ctx, w, h, 0.5, 0.76, 0.5, 1);
      line(ctx, w, h, 0, 0.55, 0.20, 0.55);
      line(ctx, w, h, 0.80, 0.55, 1, 0.55);
    },
  },
  {
    id: 'rocket', name: 'Rocket', frame: 'arch',
    palette: ['star-midnight', 'ruby', 'frost-cream', 'amber', 'tangerine', 'turquoise'],
    draw(ctx, w, h) {
      // Rocket nose & body
      poly(ctx, w, h, [[0.50, 0.12], [0.64, 0.34], [0.64, 0.68], [0.36, 0.68], [0.36, 0.34]]);
      line(ctx, w, h, 0.36, 0.34, 0.64, 0.34);
      line(ctx, w, h, 0.36, 0.58, 0.64, 0.58);
      // Porthole
      circ(ctx, w, h, 0.50, 0.46, 0.078);
      // Fins
      poly(ctx, w, h, [[0.36, 0.54], [0.20, 0.74], [0.36, 0.68]]);
      poly(ctx, w, h, [[0.64, 0.54], [0.80, 0.74], [0.64, 0.68]]);
      // Flame plume
      poly(ctx, w, h, [[0.40, 0.68], [0.50, 0.94], [0.60, 0.68]]);
      poly(ctx, w, h, [[0.45, 0.68], [0.50, 0.83], [0.55, 0.68]]);
      // Space planets & orbits
      circ(ctx, w, h, 0.20, 0.26, 0.07);
      circ(ctx, w, h, 0.80, 0.34, 0.06);
      line(ctx, w, h, 0, 0.46, 0.36, 0.46);
      line(ctx, w, h, 0.64, 0.46, 1, 0.46);
      line(ctx, w, h, 0, 0.82, 0.44, 0.82);
      line(ctx, w, h, 0.56, 0.82, 1, 0.82);
    },
  },
  {
    id: 'tree', name: 'Rainbow Tree', frame: 'arch',
    palette: ['emerald', 'rip-moss', 'amber', 'tangerine', 'rose', 'frost-sky'],
    draw(ctx, w, h) {
      // Meadow hills
      line(ctx, w, h, 0, 0.80, 1, 0.80);
      // Trunk & roots
      poly(ctx, w, h, [[0.42, 0.99], [0.44, 0.56], [0.56, 0.56], [0.58, 0.99]]);
      // Layered canopy puffs
      circ(ctx, w, h, 0.50, 0.36, 0.26);
      circ(ctx, w, h, 0.30, 0.44, 0.16);
      circ(ctx, w, h, 0.70, 0.44, 0.16);
      circ(ctx, w, h, 0.50, 0.24, 0.15);
      // Canopy mosaic lines
      line(ctx, w, h, 0.50, 0.10, 0.50, 0.56);
      line(ctx, w, h, 0.18, 0.42, 0.82, 0.42);
      // Sky sunbeams
      line(ctx, w, h, 0, 0.62, 0.44, 0.62);
      line(ctx, w, h, 0.56, 0.62, 1, 0.62);
    },
  },
  {
    id: 'sailboat', name: 'Sailboat', frame: 'arch',
    palette: ['rip-ocean', 'frost-cream', 'ruby', 'amber', 'turquoise', 'rip-sunset'],
    draw(ctx, w, h) {
      // Horizon & waves
      line(ctx, w, h, 0, 0.66, 1, 0.66);
      line(ctx, w, h, 0, 0.80, 1, 0.80);
      line(ctx, w, h, 0, 0.91, 1, 0.91);
      // Boat hull
      poly(ctx, w, h, [[0.18, 0.66], [0.82, 0.66], [0.72, 0.80], [0.28, 0.80]]);
      line(ctx, w, h, 0.50, 0.66, 0.50, 0.80);
      // Mast & sails
      poly(ctx, w, h, [[0.50, 0.18], [0.50, 0.62], [0.80, 0.62]]);
      poly(ctx, w, h, [[0.46, 0.24], [0.46, 0.62], [0.20, 0.62]]);
      // Sail stripes
      line(ctx, w, h, 0.50, 0.42, 0.66, 0.42);
      line(ctx, w, h, 0.34, 0.44, 0.46, 0.44);
      // Sun & sky rays
      circ(ctx, w, h, 0.24, 0.22, 0.085);
      line(ctx, w, h, 0, 0.40, 0.34, 0.40);
      line(ctx, w, h, 0.66, 0.40, 1, 0.40);
    },
  },
  {
    id: 'sunmoon', name: 'Sun & Moon', frame: 'circle',
    palette: ['amber', 'citrine', 'tangerine', 'star-midnight', 'sapphire', 'frost-moon'],
    draw(ctx, w, h) {
      // Dividing S-curve down the middle
      ctx.beginPath();
      ctx.moveTo(0.5 * w, 0);
      ctx.bezierCurveTo(0.68 * w, 0.3 * h, 0.32 * w, 0.7 * h, 0.5 * w, h);
      ctx.stroke();
      // Center medallion
      circ(ctx, w, h, 0.5, 0.5, 0.22);
      // Left sun rays
      for (let i = 0; i < 6; i++) {
        const a = Math.PI * 0.58 + (i / 5) * Math.PI * 0.84;
        ctx.beginPath();
        ctx.moveTo(0.5 * w + Math.cos(a) * 0.22 * w, 0.5 * h + Math.sin(a) * 0.22 * w);
        ctx.lineTo(0.5 * w + Math.cos(a) * 0.49 * w, 0.5 * h + Math.sin(a) * 0.49 * w);
        ctx.stroke();
      }
      // Right starry moon bands
      circ(ctx, w, h, 0.68, 0.32, 0.07);
      circ(ctx, w, h, 0.72, 0.68, 0.055);
      line(ctx, w, h, 0.5, 0.5, 1, 0.5);
      line(ctx, w, h, 0.66, 0.38, 0.98, 0.22);
      line(ctx, w, h, 0.66, 0.62, 0.98, 0.78);
    },
  },
  {
    id: 'fox', name: 'Woodland Fox', frame: 'arch',
    palette: ['tangerine', 'frost-cream', 'emerald', 'rip-moss', 'amber', 'sapphire'],
    draw(ctx, w, h) {
      // Forest backdrop
      line(ctx, w, h, 0, 0.74, 1, 0.74);
      line(ctx, w, h, 0.16, 0, 0.16, 0.74);
      line(ctx, w, h, 0.84, 0, 0.84, 0.74);
      // Fox head diamond
      poly(ctx, w, h, [[0.24, 0.32], [0.50, 0.26], [0.76, 0.32], [0.50, 0.58]]);
      // Ears
      poly(ctx, w, h, [[0.24, 0.32], [0.28, 0.12], [0.42, 0.28]]);
      poly(ctx, w, h, [[0.76, 0.32], [0.72, 0.12], [0.58, 0.28]]);
      // White cheeks
      line(ctx, w, h, 0.24, 0.32, 0.50, 0.44);
      line(ctx, w, h, 0.76, 0.32, 0.50, 0.44);
      line(ctx, w, h, 0.50, 0.26, 0.50, 0.58);
      // Seated body & fluffy tail
      poly(ctx, w, h, [[0.34, 0.54], [0.66, 0.54], [0.74, 0.88], [0.26, 0.88]]);
      poly(ctx, w, h, [[0.42, 0.54], [0.58, 0.54], [0.50, 0.84]]);
      poly(ctx, w, h, [[0.70, 0.84], [0.92, 0.72], [0.88, 0.58], [0.68, 0.68]]);
    },
  },
  {
    id: 'quiltstar', name: 'Quilt Star', frame: 'square',
    palette: ['ruby', 'amber', 'turquoise', 'sapphire', 'amethyst', 'frost-cream'],
    draw(ctx, w, h) {
      // 8-point geometric stained glass star
      poly(ctx, w, h, [[0.5, 0.08], [0.60, 0.38], [0.92, 0.5], [0.60, 0.62], [0.5, 0.92], [0.40, 0.62], [0.08, 0.5], [0.40, 0.38]]);
      poly(ctx, w, h, [[0.20, 0.20], [0.5, 0.36], [0.80, 0.20], [0.64, 0.5], [0.80, 0.80], [0.5, 0.64], [0.20, 0.80], [0.36, 0.5]]);
      line(ctx, w, h, 0.5, 0, 0.5, 1);
      line(ctx, w, h, 0, 0.5, 1, 0.5);
      line(ctx, w, h, 0, 0, 1, 1);
      line(ctx, w, h, 1, 0, 0, 1);
      circ(ctx, w, h, 0.5, 0.5, 0.12);
    },
  },
  {
    id: 'snowflake', name: 'Snowflake', frame: 'circle',
    palette: ['frost-sky', 'frost-moon', 'rip-aqua', 'sapphire', 'star-sky', 'frost-lav'],
    draw(ctx, w, h) {
      const cx = 0.5, cy = 0.5;
      circ(ctx, w, h, cx, cy, 0.14);
      circ(ctx, w, h, cx, cy, 0.33);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const x1 = cx + Math.cos(a) * 0.49;
        const y1 = cy + Math.sin(a) * 0.49;
        line(ctx, w, h, cx, cy, x1, y1);
        // Crystal diamond branches
        const aL = a - 0.34, aR = a + 0.34;
        const mx = cx + Math.cos(a) * 0.26, my = cy + Math.sin(a) * 0.26;
        line(ctx, w, h, mx, my, cx + Math.cos(aL) * 0.42, cy + Math.sin(aL) * 0.42);
        line(ctx, w, h, mx, my, cx + Math.cos(aR) * 0.42, cy + Math.sin(aR) * 0.42);
      }
    },
  },
  {
    id: 'cat', name: 'Cosy Cat', frame: 'arch',
    palette: ['amethyst', 'frost-lav', 'amber', 'star-plum', 'rose', 'frost-cream'],
    draw(ctx, w, h) {
      // Window sill
      line(ctx, w, h, 0, 0.84, 1, 0.84);
      // Cat silhouette seated looking at moon
      circ(ctx, w, h, 0.46, 0.38, 0.14);
      poly(ctx, w, h, [[0.34, 0.30], [0.33, 0.16], [0.44, 0.25]]);
      poly(ctx, w, h, [[0.58, 0.30], [0.59, 0.16], [0.48, 0.25]]);
      ell(ctx, w, h, 0.46, 0.66, 0.21, 0.19);
      // Curled tail
      poly(ctx, w, h, [[0.65, 0.78], [0.85, 0.72], [0.88, 0.56], [0.76, 0.56], [0.76, 0.68], [0.64, 0.70]]);
      // Eyes & collar
      circ(ctx, w, h, 0.41, 0.37, 0.032);
      circ(ctx, w, h, 0.51, 0.37, 0.032);
      line(ctx, w, h, 0.35, 0.50, 0.57, 0.50);
      // Crescent moon & panes
      circ(ctx, w, h, 0.78, 0.24, 0.09);
      line(ctx, w, h, 0, 0.48, 0.30, 0.48);
      line(ctx, w, h, 0.64, 0.48, 1, 0.48);
    },
  },
  {
    id: 'balloon', name: 'Hot Air Balloon', frame: 'arch',
    palette: ['ruby', 'amber', 'turquoise', 'amethyst', 'frost-sky', 'emerald'],
    draw(ctx, w, h) {
      // Balloon envelope
      circ(ctx, w, h, 0.50, 0.36, 0.27);
      // Vertical stripes on balloon
      ell(ctx, w, h, 0.50, 0.36, 0.14, 0.27);
      line(ctx, w, h, 0.50, 0.09, 0.50, 0.63);
      line(ctx, w, h, 0.23, 0.36, 0.77, 0.36);
      // Ropes & wicker basket
      line(ctx, w, h, 0.40, 0.60, 0.43, 0.72);
      line(ctx, w, h, 0.60, 0.60, 0.57, 0.72);
      poly(ctx, w, h, [[0.41, 0.72], [0.59, 0.72], [0.57, 0.84], [0.43, 0.84]]);
      // Fluffy clouds & sky bands
      line(ctx, w, h, 0, 0.66, 0.42, 0.66);
      line(ctx, w, h, 0.58, 0.66, 1, 0.66);
      line(ctx, w, h, 0, 0.84, 1, 0.84);
      circ(ctx, w, h, 0.18, 0.58, 0.09);
      circ(ctx, w, h, 0.82, 0.56, 0.09);
    },
  },
  {
    id: 'mushroom', name: 'Mushroom', frame: 'arch',
    palette: ['ruby', 'frost-cream', 'emerald', 'rip-moss', 'amber', 'frost-sky'],
    draw(ctx, w, h) {
      // Forest floor
      line(ctx, w, h, 0, 0.82, 1, 0.82);
      // Mushroom stem
      poly(ctx, w, h, [[0.40, 0.82], [0.43, 0.48], [0.57, 0.48], [0.60, 0.82]]);
      // Big dome cap
      ctx.beginPath();
      ctx.arc(0.50 * w, 0.48 * h, 0.34 * w, Math.PI, 0);
      ctx.closePath();
      ctx.stroke();
      // Polka dots on cap
      circ(ctx, w, h, 0.34, 0.38, 0.06);
      circ(ctx, w, h, 0.52, 0.28, 0.07);
      circ(ctx, w, h, 0.66, 0.39, 0.055);
      // Little baby mushroom & rays
      poly(ctx, w, h, [[0.73, 0.82], [0.75, 0.68], [0.83, 0.68], [0.85, 0.82]]);
      ctx.beginPath();
      ctx.arc(0.79 * w, 0.68 * h, 0.11 * w, Math.PI, 0);
      ctx.closePath();
      ctx.stroke();
      line(ctx, w, h, 0, 0.58, 0.42, 0.58);
      line(ctx, w, h, 0.58, 0.58, 1, 0.58);
    },
  },
  {
    id: 'crown', name: 'Royal Crown', frame: 'arch',
    palette: ['amber', 'ruby', 'sapphire', 'amethyst', 'emerald', 'citrine'],
    draw(ctx, w, h) {
      // Crown band & 5 peaks
      poly(ctx, w, h, [
        [0.16, 0.68], [0.12, 0.34], [0.30, 0.48], [0.50, 0.22],
        [0.70, 0.48], [0.88, 0.34], [0.84, 0.68],
      ]);
      line(ctx, w, h, 0.16, 0.56, 0.84, 0.56);
      // Crown jewels
      circ(ctx, w, h, 0.32, 0.62, 0.04);
      circ(ctx, w, h, 0.50, 0.62, 0.048);
      circ(ctx, w, h, 0.68, 0.62, 0.04);
      circ(ctx, w, h, 0.50, 0.18, 0.045);
      circ(ctx, w, h, 0.12, 0.30, 0.038);
      circ(ctx, w, h, 0.88, 0.30, 0.038);
      // Royal tapestry diamonds behind crown
      line(ctx, w, h, 0, 0.78, 1, 0.78);
      line(ctx, w, h, 0.50, 0.68, 0.50, 1);
      line(ctx, w, h, 0.25, 0.78, 0.25, 1);
      line(ctx, w, h, 0.75, 0.78, 0.75, 1);
      line(ctx, w, h, 0, 0.45, 0.13, 0.45);
      line(ctx, w, h, 0.87, 0.45, 1, 0.45);
    },
  },
  {
    id: 'blank', name: 'Blank (Draw Lead!)', frame: 'arch',
    palette: ['frost-clear', 'frost-sky', 'amber', 'ruby', 'emerald', 'amethyst'],
    draw() {
      // Empty frame ready for custom lead lines!
    },
  },
];
export const TEMPLATE_MAP = Object.fromEntries(TEMPLATES.map((t) => [t.id, t]));
