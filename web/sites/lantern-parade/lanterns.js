// Lantern Parade — 12 custom paper lantern shapes, patterns, tassels, and 4 twilight parade tunes.

export const SHAPES = [
  { id: 'round', name: 'Round' },
  { id: 'star', name: 'Star' },
  { id: 'fish', name: 'Fish' },
  { id: 'dragon', name: 'Dragon' },
  { id: 'moon', name: 'Moon' },
  { id: 'lotus', name: 'Lotus' },
  { id: 'owl', name: 'Owl' },
  { id: 'castle', name: 'Castle' },
  { id: 'rocket', name: 'Rocket' },
  { id: 'butterfly', name: 'Butterfly' },
  { id: 'cat', name: 'Cat' },
  { id: 'pagoda', name: 'Pagoda' },
];

export const COLORS = [
  { id: 'amber', hex: '#ff9642', glow: '#ffe08a', name: 'Warm Amber' },
  { id: 'coral', hex: '#ff645a', glow: '#ffb8a0', name: 'Coral Red' },
  { id: 'gold', hex: '#ffd242', glow: '#fff4a8', name: 'Festival Gold' },
  { id: 'rose', hex: '#ff7fb8', glow: '#ffd0e8', name: 'Petal Rose' },
  { id: 'violet', hex: '#a67aff', glow: '#dfc8ff', name: 'Twilight Violet' },
  { id: 'sky', hex: '#5cbfff', glow: '#c2e8ff', name: 'Lantern Sky' },
  { id: 'jade', hex: '#4fd19b', glow: '#b8f7dc', name: 'Jade Glow' },
  { id: 'mint', hex: '#88e882', glow: '#d8ffd4', name: 'Firefly Mint' },
  { id: 'crimson', hex: '#e03e52', glow: '#ff9ba6', name: 'Ruby Red' },
  { id: 'peach', hex: '#ffad78', glow: '#ffe1c4', name: 'Apricot' },
  { id: 'indigo', hex: '#5f76e6', glow: '#c4d0ff', name: 'Indigo' },
  { id: 'cream', hex: '#fff2cf', glow: '#ffffff', name: 'Moon Cream' },
];

export const PATTERNS = [
  { id: 'stars', name: 'Star Cut-outs' },
  { id: 'waves', name: 'Ocean Waves' },
  { id: 'dots', name: 'Polka Glow' },
  { id: 'stripes', name: 'Ribbed Lines' },
  { id: 'blossoms', name: 'Blossoms' },
  { id: 'lattice', name: 'Diamonds' },
  { id: 'swirls', name: 'Cloud Swirls' },
  { id: 'moons', name: 'Tiny Moons' },
];

export const TASSELS = [
  { id: 'silk', name: 'Silk Tassel' },
  { id: 'fringe', name: 'Gold Fringe' },
  { id: 'bell', name: 'Chime Bell' },
  { id: 'ribbons', name: 'Ribbons' },
  { id: 'pompoms', name: 'Pom-Poms' },
  { id: 'stardrops', name: 'Star Drops' },
];

export const PARADE_SONGS = [
  {
    id: 'stroll', name: 'Twilight Stroll', bpm: 92,
    notes: [0, 2, 4, 2, 0, 2, 5, 4, 2, 4, 5, 4, 2, 1, 0, 2, 4, 5, 4, 2, 0, 2, 4, 0],
    beats: [0, 1, 2, 3, 4, 5, 6, 7.5, 9, 10, 11, 12, 13, 14, 15, 16.5, 18, 19, 20, 21, 22, 23, 24, 25],
  },
  {
    id: 'waltz', name: 'Firefly Waltz', bpm: 100,
    notes: [0, 3, 4, 5, 4, 3, 2, 4, 3, 1, 2, 0, 0, 2, 4, 5, 3, 2, 4, 5, 4, 2, 1, 0],
    beats: [0, 1.5, 3, 4.5, 6, 7.5, 9, 10.5, 12, 13.5, 15, 16.5, 18, 19.5, 21, 22.5, 24, 25.5, 27, 28.5, 30, 31.5, 33, 34.5],
  },
  {
    id: 'march', name: 'Moonbeam March', bpm: 108,
    notes: [0, 0, 2, 4, 5, 4, 2, 0, 2, 2, 4, 5, 4, 2, 1, 0, 4, 5, 4, 2, 3, 2, 1, 0],
    beats: [0, 1, 2, 3, 4, 5, 6, 7, 8.5, 9.5, 10.5, 11.5, 12.5, 13.5, 14.5, 15.5, 17, 18, 19, 20, 21, 22, 23, 24],
  },
  {
    id: 'dragon', name: 'Dragon Dance', bpm: 118,
    notes: [0, 2, 3, 5, 4, 3, 2, 0, 3, 5, 4, 2, 3, 5, 5, 4, 2, 3, 4, 5, 4, 2, 1, 0, 2, 4, 5, 0],
    beats: [0, 1, 2, 2.5, 3.5, 4.5, 5.5, 6.5, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27.5],
  },
];

export const SKY_WISHES = [
  'Sweet dreams!', 'Shine bright!', 'Be kind today!', 'Adventure awaits!',
  'Follow the stars!', 'Stay cosy!', 'Make a wish!', 'Happy festival!',
];

export function getColor(id) {
  return COLORS.find((c) => c.id === id) ?? COLORS[0];
}

function shapePath(c, shape, r) {
  c.beginPath();
  if (shape === 'round') {
    c.ellipse(0, 0, r * 0.92, r * 1.0, 0, 0, 7);
  } else if (shape === 'star') {
    for (let i = 0; i < 10; i++) {
      const a = i * Math.PI / 5 - Math.PI / 2, rad = i % 2 ? r * 0.52 : r * 1.08;
      if (i === 0) c.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
      else c.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
    }
    c.closePath();
  } else if (shape === 'fish') {
    c.moveTo(r * 0.95, 0);
    c.quadraticCurveTo(r * 0.2, -r * 0.9, -r * 0.55, -r * 0.25);
    c.lineTo(-r * 1.1, -r * 0.68); c.lineTo(-r * 0.85, 0);
    c.lineTo(-r * 1.1, r * 0.68); c.lineTo(-r * 0.55, r * 0.25);
    c.quadraticCurveTo(r * 0.2, r * 0.9, r * 0.95, 0);
    c.closePath();
  } else if (shape === 'dragon') {
    c.moveTo(r * 0.95, -r * 0.25);
    c.lineTo(r * 0.6, -r * 0.85); c.lineTo(r * 0.2, -r * 0.52);
    c.lineTo(-r * 0.25, -r * 0.85); c.lineTo(-r * 0.6, -r * 0.45);
    c.lineTo(-r * 1.0, -r * 0.65); c.lineTo(-r * 0.85, r * 0.35);
    c.quadraticCurveTo(0, r * 0.95, r * 0.9, r * 0.38);
    c.closePath();
  } else if (shape === 'moon') {
    c.arc(r * 0.1, 0, r * 0.98, 0.55, Math.PI * 2 - 0.55);
    c.quadraticCurveTo(-r * 0.1, 0, r * 0.1 + Math.cos(0.55) * r * 0.98, Math.sin(0.55) * r * 0.98);
    c.closePath();
  } else if (shape === 'lotus') {
    c.moveTo(0, -r * 1.05);
    c.quadraticCurveTo(r * 0.55, -r * 0.45, r * 0.45, r * 0.25);
    c.quadraticCurveTo(r * 1.05, -r * 0.2, r * 0.88, r * 0.55);
    c.quadraticCurveTo(0, r * 1.05, -r * 0.88, r * 0.55);
    c.quadraticCurveTo(-r * 1.05, -r * 0.2, -r * 0.45, r * 0.25);
    c.quadraticCurveTo(-r * 0.55, -r * 0.45, 0, -r * 1.05);
    c.closePath();
  } else if (shape === 'owl') {
    c.moveTo(-r * 0.72, -r * 0.92); c.lineTo(-r * 0.28, -r * 0.68);
    c.lineTo(r * 0.28, -r * 0.68); c.lineTo(r * 0.72, -r * 0.92);
    c.quadraticCurveTo(r * 0.98, 0, r * 0.65, r * 0.85);
    c.quadraticCurveTo(0, r * 1.08, -r * 0.65, r * 0.85);
    c.quadraticCurveTo(-r * 0.98, 0, -r * 0.72, -r * 0.92);
    c.closePath();
  } else if (shape === 'castle') {
    c.moveTo(-r * 0.85, r * 0.85); c.lineTo(-r * 0.85, -r * 0.45);
    c.lineTo(-r * 0.55, -r * 0.92); c.lineTo(-r * 0.28, -r * 0.45);
    c.lineTo(0, -r * 1.02); c.lineTo(r * 0.28, -r * 0.45);
    c.lineTo(r * 0.55, -r * 0.92); c.lineTo(r * 0.85, -r * 0.45);
    c.lineTo(r * 0.85, r * 0.85); c.closePath();
  } else if (shape === 'rocket') {
    c.moveTo(0, -r * 1.12);
    c.quadraticCurveTo(r * 0.62, -r * 0.42, r * 0.55, r * 0.45);
    c.lineTo(r * 0.92, r * 0.9); c.lineTo(r * 0.42, r * 0.78);
    c.lineTo(-r * 0.42, r * 0.78); c.lineTo(-r * 0.92, r * 0.9);
    c.lineTo(-r * 0.55, r * 0.45);
    c.quadraticCurveTo(-r * 0.62, -r * 0.42, 0, -r * 1.12);
    c.closePath();
  } else if (shape === 'butterfly') {
    c.moveTo(0, -r * 0.35);
    c.bezierCurveTo(r * 0.85, -r * 1.2, r * 1.25, -r * 0.1, r * 0.3, r * 0.12);
    c.bezierCurveTo(r * 1.1, r * 0.3, r * 0.8, r * 1.15, 0, r * 0.58);
    c.bezierCurveTo(-r * 0.8, r * 1.15, -r * 1.1, r * 0.3, -r * 0.3, r * 0.12);
    c.bezierCurveTo(-r * 1.25, -r * 0.1, -r * 0.85, -r * 1.2, 0, -r * 0.35);
    c.closePath();
  } else if (shape === 'cat') {
    c.moveTo(-r * 0.75, -r * 0.95); c.lineTo(-r * 0.25, -r * 0.58);
    c.lineTo(r * 0.25, -r * 0.58); c.lineTo(r * 0.75, -r * 0.95);
    c.lineTo(r * 0.88, -r * 0.15);
    c.quadraticCurveTo(r * 0.92, r * 0.95, 0, r * 0.95);
    c.quadraticCurveTo(-r * 0.92, r * 0.95, -r * 0.88, -r * 0.15);
    c.closePath();
  } else { // pagoda
    c.moveTo(0, -r * 1.08);
    c.lineTo(r * 0.72, -r * 0.42); c.lineTo(r * 0.48, -r * 0.38);
    c.lineTo(r * 0.95, r * 0.12); c.lineTo(r * 0.62, r * 0.18);
    c.lineTo(r * 1.02, r * 0.78); c.lineTo(-r * 1.02, r * 0.78);
    c.lineTo(-r * 0.62, r * 0.18); c.lineTo(-r * 0.95, r * 0.12);
    c.lineTo(-r * 0.48, -r * 0.38); c.lineTo(-r * 0.72, -r * 0.42);
    c.closePath();
  }
}

export function drawLantern(c, cfg, x, y, r = 34, t = 0, lit = true) {
  const col = getColor(cfg.color);
  c.save();
  c.translate(x, y);

  // Soft outer candlelight halo
  if (lit) {
    const pulse = 1 + Math.sin(t * 4 + x * 0.05) * 0.06;
    const halo = c.createRadialGradient(0, 0, r * 0.2, 0, 0, r * 1.85 * pulse);
    halo.addColorStop(0, col.glow + 'aa');
    halo.addColorStop(0.55, col.hex + '44');
    halo.addColorStop(1, col.hex + '00');
    c.fillStyle = halo;
    c.beginPath(); c.arc(0, 0, r * 1.85 * pulse, 0, 7); c.fill();
  }

  // Top hanging ring & cord
  c.strokeStyle = '#ffd26a'; c.lineWidth = Math.max(1.5, r * 0.07);
  c.beginPath(); c.moveTo(0, -r * 1.35); c.lineTo(0, -r * 0.92); c.stroke();

  // Body clipped for pattern & inner glow
  c.save();
  shapePath(c, cfg.shape, r);
  const bodyGrad = c.createRadialGradient(0, -r * 0.08, r * 0.1, 0, 0, r * 1.1);
  if (lit) {
    bodyGrad.addColorStop(0, '#fffbe0');
    bodyGrad.addColorStop(0.45, col.glow);
    bodyGrad.addColorStop(1, col.hex);
  } else {
    bodyGrad.addColorStop(0, '#6a5b8f');
    bodyGrad.addColorStop(1, '#3b3161');
  }
  c.fillStyle = bodyGrad;
  c.fill();
  c.clip();

  // Cut-out pattern overlay
  const pat = cfg.pattern ?? 'stars';
  c.fillStyle = lit ? '#fff8ccaa' : '#ffffff24';
  c.strokeStyle = lit ? '#7a2c1444' : '#ffffff24';
  c.lineWidth = Math.max(1.4, r * 0.06);

  if (pat === 'stripes') {
    for (let k = -0.6; k <= 0.61; k += 0.3) {
      c.beginPath(); c.ellipse(0, 0, Math.abs(k) * r + r * 0.12, r * 1.05, 0, 0, 7); c.stroke();
    }
  } else if (pat === 'dots') {
    for (let gx = -0.65; gx <= 0.65; gx += 0.42)
      for (let gy = -0.6; gy <= 0.6; gy += 0.42) {
        c.beginPath(); c.arc(gx * r, gy * r, r * 0.11, 0, 7); c.fill();
      }
  } else if (pat === 'stars') {
    for (const [sx, sy, sr] of [[-0.36, -0.22, 0.17], [0.36, -0.2, 0.16], [0, 0.25, 0.2]]) {
      c.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = i * Math.PI / 5, rad = (i % 2 ? 0.45 : 1) * sr * r;
        const px = sx * r + Math.cos(a) * rad, py = sy * r + Math.sin(a) * rad;
        if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
      }
      c.fill();
    }
  } else if (pat === 'waves') {
    for (let gy = -0.45; gy <= 0.5; gy += 0.32) {
      c.beginPath();
      for (let gx = -1; gx <= 1; gx += 0.2) {
        const px = gx * r, py = gy * r + Math.sin(gx * 6) * r * 0.1;
        if (gx === -1) c.moveTo(px, py); else c.lineTo(px, py);
      }
      c.stroke();
    }
  } else if (pat === 'blossoms') {
    for (const [bx, by] of [[-0.35, -0.15], [0.35, 0.1], [0, -0.35]]) {
      for (let k = 0; k < 5; k++) {
        const a = k * Math.PI * 2 / 5;
        c.beginPath(); c.arc(bx * r + Math.cos(a) * r * 0.12, by * r + Math.sin(a) * r * 0.12, r * 0.08, 0, 7); c.fill();
      }
    }
  } else if (pat === 'lattice') {
    for (let k = -1.2; k <= 1.2; k += 0.4) {
      c.beginPath(); c.moveTo(k * r, -r); c.lineTo((k + 1) * r, r); c.stroke();
      c.beginPath(); c.moveTo(k * r, r); c.lineTo((k + 1) * r, -r); c.stroke();
    }
  } else if (pat === 'swirls') {
    for (const [sx, sy] of [[-0.32, 0], [0.32, 0.1], [0, -0.32]]) {
      c.beginPath(); c.arc(sx * r, sy * r, r * 0.18, 0, Math.PI * 1.6); c.stroke();
    }
  } else if (pat === 'moons') {
    for (const [mx, my] of [[-0.35, -0.12], [0.35, -0.12], [0, 0.28]]) {
      c.beginPath(); c.arc(mx * r, my * r, r * 0.15, 0.4, Math.PI * 1.8); c.fill();
    }
  }

  // Cute face details for animal lanterns
  if (cfg.shape === 'cat' || cfg.shape === 'owl' || cfg.shape === 'fish' || cfg.shape === 'dragon') {
    c.fillStyle = '#2d1c38';
    const ex = cfg.shape === 'fish' ? 0.38 : 0.25;
    if (cfg.shape === 'fish') {
      c.beginPath(); c.arc(ex * r, -r * 0.12, r * 0.08, 0, 7); c.fill();
    } else {
      c.beginPath(); c.arc(-ex * r, -r * 0.08, r * 0.08, 0, 7); c.arc(ex * r, -r * 0.08, r * 0.08, 0, 7); c.fill();
    }
  }
  c.restore();

  // Crisp frame outline & brass caps
  shapePath(c, cfg.shape, r);
  c.strokeStyle = '#5c2618'; c.lineWidth = Math.max(1.8, r * 0.065); c.stroke();

  c.fillStyle = '#7c2b1e';
  c.beginPath(); c.roundRect(-r * 0.34, -r * 1.06, r * 0.68, r * 0.16, 3); c.fill();
  c.beginPath(); c.roundRect(-r * 0.32, r * 0.9, r * 0.64, r * 0.15, 3); c.fill();

  // Tassel & trim below
  const tas = cfg.tassel ?? 'silk';
  const sway = Math.sin(t * 3 + x * 0.04) * r * 0.08;
  c.strokeStyle = '#ffd25a'; c.fillStyle = '#ff6b57'; c.lineWidth = Math.max(1.5, r * 0.06);
  if (tas === 'silk') {
    c.beginPath();
    c.moveTo(-r * 0.1, r * 1.04); c.lineTo(-r * 0.16 + sway, r * 1.5);
    c.moveTo(0, r * 1.04); c.lineTo(sway, r * 1.56);
    c.moveTo(r * 0.1, r * 1.04); c.lineTo(r * 0.16 + sway, r * 1.5);
    c.stroke();
  } else if (tas === 'fringe') {
    for (let k = -0.26; k <= 0.27; k += 0.13) {
      c.beginPath(); c.moveTo(k * r, r * 1.04); c.lineTo(k * r + sway, r * 1.42); c.stroke();
    }
  } else if (tas === 'bell') {
    c.beginPath(); c.moveTo(0, r * 1.04); c.lineTo(sway, r * 1.25); c.stroke();
    c.fillStyle = '#ffd242'; c.beginPath(); c.arc(sway, r * 1.36, r * 0.16, 0, 7); c.fill();
  } else if (tas === 'ribbons') {
    c.strokeStyle = col.glow; c.lineWidth = Math.max(2, r * 0.08);
    c.beginPath();
    c.moveTo(-r * 0.12, r * 1.04); c.quadraticCurveTo(-r * 0.32, r * 1.35, -r * 0.1 + sway, r * 1.62);
    c.moveTo(r * 0.12, r * 1.04); c.quadraticCurveTo(r * 0.32, r * 1.35, r * 0.1 + sway, r * 1.62);
    c.stroke();
  } else if (tas === 'pompoms') {
    for (const [px, py, pc] of [[-0.2, 1.24, '#ff7fb8'], [0, 1.38, '#ffd242'], [0.2, 1.24, '#5cbfff']]) {
      c.fillStyle = pc; c.beginPath(); c.arc(px * r + sway, py * r, r * 0.11, 0, 7); c.fill();
    }
  } else if (tas === 'stardrops') {
    c.beginPath(); c.moveTo(0, r * 1.04); c.lineTo(sway, r * 1.35); c.stroke();
    c.fillStyle = '#ffe56b';
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = i * Math.PI / 5, rad = (i % 2 ? 0.09 : 0.2) * r;
      const px = sway + Math.cos(a) * rad, py = r * 1.42 + Math.sin(a) * rad;
      if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
    }
    c.fill();
  }
  c.restore();
}
