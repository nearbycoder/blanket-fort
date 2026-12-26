// The tree, 8 seasonal sky themes, 6 grove settings, and everything that lives in it.
const E = (c, x, y, r, q = r, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(.2, r), Math.max(.2, q), a, 0, 7); c.fill(); };

export const SEASONS = ['spring', 'summer', 'autumn', 'winter', 'blossom', 'sunset', 'aurora', 'rainbow'];
export const SEASON_NAMES = {
  spring: 'Spring', summer: 'Summer', autumn: 'Autumn', winter: 'Winter',
  blossom: 'Cherry Blossom', sunset: 'Golden Sunset', aurora: 'Northern Lights', rainbow: 'After Rain',
};
export const GROVES = {
  meadow: 'Woodland Hills',
  beach: 'Seaside Cove',
  mountains: 'Snowy Peaks',
  cottage: 'Cosy Cottage',
  starlight: 'Enchanted Glade',
  park: 'Sunny Park',
};

export const LOOK = {
  spring: { sky: ['#8fd4f5', '#f9e6f0'], far: '#a5d6a0', mid: '#86c67a', grass: '#6cb85e', leaf: ['#ff9fc4', '#ffc4dc', '#ffe3ee', '#9fd67a'], bit: '#ffc4dc' },
  summer: { sky: ['#58b8f0', '#d9f4e4'], far: '#7dc48a', mid: '#5cb060', grass: '#4a9e4a', leaf: ['#3f9a48', '#5cb452', '#7cca5c', '#2f8440'], bit: '#fff6c0' },
  autumn: { sky: ['#7ab4dc', '#ffe0b0'], far: '#d9a860', mid: '#c98a44', grass: '#a89a48', leaf: ['#e4722e', '#f0a02e', '#c8442e', '#f6c84a'], bit: '#e88a34' },
  winter: { sky: ['#8aa8d8', '#e8eef8'], far: '#c4d4ea', mid: '#dbe6f4', grass: '#f2f7fd', leaf: ['#f4f9ff', '#dfeaf8', '#c8dcf0', '#ffffff'], bit: '#ffffff' },
  blossom: { sky: ['#a8dcff', '#ffe2ee'], far: '#c8b8e0', mid: '#98c88a', grass: '#7ac46a', leaf: ['#ff8fb8', '#ffb8d4', '#ffdce8', '#ff6b9d'], bit: '#ffb8d4' },
  sunset: { sky: ['#5a3fa0', '#ff9a68'], far: '#a85a7a', mid: '#8a4a5a', grass: '#5a7a42', leaf: ['#e87a3c', '#f4a842', '#d45a48', '#ffd26a'], bit: '#ffd88a' },
  aurora: { sky: ['#0f1c48', '#24586a'], far: '#1f425a', mid: '#265a52', grass: '#2a6a52', leaf: ['#48c898', '#6ae8c8', '#5aa8e8', '#a88aff'], bit: '#a8ffe0' },
  rainbow: { sky: ['#58b0f0', '#dff6ff'], far: '#78c89a', mid: '#58b86a', grass: '#48a852', leaf: ['#48b85a', '#78d868', '#38a878', '#a8e878'], bit: '#fff6b0' },
};
const NIGHT = ['#141a48', '#4a4a8a'];
export const grounded = (p) => p.y > -150;

export function grow(people) {
  const up = people.filter((p) => !grounded(p)).sort((a, b) => Math.hypot(a.x, a.y + 250) - Math.hypot(b.x, b.y + 250));
  const nodes = [{ x: 0, y: -190, b: null, i: 0, dx: 0, dy: -1 }, { x: 4, y: -240, b: null, i: 0, dx: 0, dy: -1 }, { x: 0, y: -290, b: null, i: 0, dx: 0, dy: -1 }], out = [];
  for (const p of up) {
    let best = nodes[0], s = 1e9;
    for (const n of nodes) {
      const d = Math.hypot(n.x - p.x, n.y - p.y) + Math.max(0, p.y - n.y + 10) * 1.5 + (n.b ? 26 : 0);
      if (d < s) { s = d; best = n; }
    }
    const L = Math.hypot(p.x - best.x, p.y - best.y), b = { id: p.id, from: best, parent: best.b, w: 1, pts: [] };
    const c1 = [best.x + best.dx * L * .42, best.y + best.dy * L * .42], c2 = [p.x - Math.sign(p.x - best.x) * L * .12, p.y + L * .3];
    const N = Math.max(5, Math.round(L / 26));
    for (let i = 0; i <= N; i++) {
      const t = i / N, u = 1 - t;
      b.pts.push([u * u * u * best.x + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * p.x, u * u * u * best.y + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * p.y]);
    }
    for (let i = 1; i < N; i++) {
      const [x, y] = b.pts[i], [X, Y] = b.pts[i + 1], D = Math.hypot(X - x, Y - y) || 1;
      nodes.push({ x, y, b, i, dx: (X - x) / D, dy: (Y - y) / D - .25 });
    }
    out.push(b);
  }
  for (const b of [...out].reverse()) if (b.parent) b.parent.w += b.w;
  return out;
}

const clumps = {};
export function clump(season, i) {
  const K = LOOK[season] ?? LOOK.summer, key = season + i;
  if (clumps[key]) return clumps[key];
  const s = document.createElement('canvas');
  s.width = s.height = 180;
  const c = s.getContext('2d'), L = K.leaf;
  c.translate(90, 90);
  let r = 7 + i * 31;
  const R = () => (r = (r * 16807) % 2147483647) / 2147483647;
  if (season === 'winter') {
    c.lineCap = 'round';
    for (let n = 0; n < 7; n++) {
      const a = n * .9 + R() * .5, l = 46 + R() * 34, X = Math.cos(a) * l, Y = Math.sin(a) * l, mx = X * .5 + R() * 12 - 6, my = Y * .5 + R() * 12 - 6;
      for (const [col, w, o] of [['#7a5640', 5, 0], ['#ffffff', 3.4, -3]]) {
        c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(0, o); c.quadraticCurveTo(mx, my + o, X, Y + o);
        c.moveTo(mx, my + o); c.lineTo(mx + Math.cos(a + .8) * 24, my + Math.sin(a + .8) * 24 + o);
        c.moveTo(mx, my + o); c.lineTo(mx + Math.cos(a - .8) * 22, my + Math.sin(a - .8) * 22 + o); c.stroke();
      }
      if (n % 2) { c.fillStyle = '#e4443c'; E(c, X, Y, 4); }
    }
    return clumps[key] = s;
  }
  const floral = season === 'spring' || season === 'blossom';
  for (let n = 0; n < 44; n++) {
    const a = R() * 6.283, d = Math.sqrt(R()) * 64, x = Math.cos(a) * d, y = Math.sin(a) * d * .82;
    c.save(); c.translate(x, y); c.rotate(a + R() * 2);
    c.fillStyle = L[Math.floor(n / 44 * 3 + R() * 1.3) % 4];
    if (floral && (season === 'blossom' || n % 3)) {
      for (let k = 0; k < 5; k++) E(c, Math.cos(k * 1.257) * 6, Math.sin(k * 1.257) * 6, 5.5);
      c.fillStyle = '#ffd86a'; E(c, 0, 0, 2.5);
    } else {
      c.beginPath(); c.moveTo(-15, 0); c.quadraticCurveTo(0, -14, 16, 0); c.quadraticCurveTo(0, 13, -15, 0); c.fill();
      c.strokeStyle = '#0000001c'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(-12, 0); c.lineTo(12, 0); c.stroke();
    }
    c.restore();
  }
  if ((season === 'summer' || season === 'rainbow') && i % 2) for (const [x, y] of [[-20, 14], [28, -8]]) { c.fillStyle = '#e8443c'; E(c, x, y, 9); c.fillStyle = '#fff8'; E(c, x - 3, y - 3, 2.6); }
  return clumps[key] = s;
}

export function backdrop(w, h, season, night, base, z, grove = 'meadow') {
  const q = document.createElement('canvas');
  q.width = Math.max(2, w);
  q.height = Math.max(2, h);
  const c = q.getContext('2d'), K = LOOK[season] ?? LOOK.summer, sky = night ? NIGHT : K.sky;
  const g = c.createLinearGradient(0, 0, 0, base);
  g.addColorStop(0, sky[0]); g.addColorStop(1, sky[1]);
  c.fillStyle = g; c.fillRect(0, 0, w, h);

  if (night || season === 'aurora' || grove === 'starlight') {
    c.fillStyle = '#fff';
    for (let i = 0; i < 110; i++) { c.globalAlpha = .3 + i % 5 * .14; E(c, i * 137 % w, i * 89 % (base * .85), 1 + i % 3 * .5); }
    c.globalAlpha = 1;
  }
  if (season === 'aurora') {
    for (let b = 0; b < 3; b++) {
      const ag = c.createLinearGradient(0, base * .08, 0, base * .65);
      ag.addColorStop(0, ['#48f0a800', '#60e8ff00', '#b878ff00'][b]);
      ag.addColorStop(.5, ['#48f0a866', '#60e8ff55', '#b878ff55'][b]);
      ag.addColorStop(1, '#00000000');
      c.fillStyle = ag;
      c.beginPath(); c.moveTo(0, base * .65);
      for (let x = 0; x <= w; x += 24) c.lineTo(x, base * (.2 + b * .09) + Math.sin(x * .009 + b * 2) * 32);
      c.lineTo(w, base * .65); c.fill();
    }
  }
  if (season === 'rainbow') {
    const cols = ['#ff5a5a66', '#ffad3a66', '#ffe04a66', '#5fd07066', '#4aa8ff66', '#a86bff66'];
    cols.forEach((col, i) => { c.strokeStyle = col; c.lineWidth = 14; c.beginPath(); c.arc(w * .5, base + 40, Math.min(w, h) * .62 - i * 13, Math.PI, 0); c.stroke(); });
  }

  const hill = (col, y, a, f, p) => {
    c.fillStyle = col; c.beginPath(); c.moveTo(0, h);
    for (let x = 0; x <= w + 20; x += 20) c.lineTo(x, y + Math.sin(x * f + p) * a);
    c.lineTo(w, h); c.fill();
    return (x) => y + Math.sin(x * f + p) * a;
  };
  const tint = (col) => { c.fillStyle = col; };
  const wood = (Y, n, s, col) => {
    for (let i = 0; i < n; i++) {
      const x = (i + .5) * w / n + Math.sin(i * 7) * 14, y = Y(x) + 6, k = s * (.8 + i * 37 % 10 / 22);
      tint('#6a4a3a'); c.fillRect(x - 3 * k, y - 34 * k, 6 * k, 36 * k); tint(col);
      if (i % 3 === 0) { for (let j = 0; j < 3; j++) { c.beginPath(); c.moveTo(x, y - (92 - j * 18) * k); c.lineTo(x + (15 + j * 7) * k, y - (58 - j * 18) * k); c.lineTo(x - (15 + j * 7) * k, y - (58 - j * 18) * k); c.fill(); } }
      else { E(c, x, y - 56 * k, 22 * k, 26 * k); E(c, x - 13 * k, y - 42 * k, 15 * k); E(c, x + 13 * k, y - 42 * k, 15 * k); }
    }
  };

  if (grove === 'beach') {
    c.fillStyle = night ? '#1b4a7a' : '#2f98d8'; c.fillRect(0, base - 76, w, 90);
    c.strokeStyle = '#ffffff88'; c.lineWidth = 3;
    for (let wy = base - 58; wy < base; wy += 18) { c.beginPath(); for (let x = 0; x <= w; x += 36) { c.moveTo(x, wy); c.quadraticCurveTo(x + 12, wy - 5, x + 24, wy); } c.stroke(); }
    // Lighthouse on left
    const lx = w * .15, ly = base - 42;
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(lx - 14, ly); c.lineTo(lx - 9, ly - 58); c.lineTo(lx + 9, ly - 58); c.lineTo(lx + 14, ly); c.fill();
    c.fillStyle = '#dc3f38'; c.fillRect(lx - 12, ly - 24, 24, 10); c.fillRect(lx - 10, ly - 48, 20, 10);
    c.fillStyle = '#ffe88a'; c.fillRect(lx - 8, ly - 68, 16, 10);
    hill(season === 'winter' ? '#eef4ff' : '#f4dfa4', base - 4, 10, .005, 0);
  } else if (grove === 'mountains') {
    for (let i = 0; i < 6; i++) {
      const mx = w * (i / 5), mh = 130 + (i % 3) * 45;
      c.fillStyle = night ? '#384672' : '#7a8cb8';
      c.beginPath(); c.moveTo(mx - 150, base); c.lineTo(mx, base - mh); c.lineTo(mx + 150, base); c.fill();
      c.fillStyle = '#fff';
      c.beginPath(); c.moveTo(mx - 42, base - mh + 38); c.lineTo(mx, base - mh); c.lineTo(mx + 42, base - mh + 38); c.lineTo(mx + 16, base - mh + 28); c.lineTo(mx, base - mh + 42); c.lineTo(mx - 18, base - mh + 28); c.fill();
    }
    const b = hill(K.mid, base - 36, 16, .008, 3); wood(b, Math.ceil(w / 95), 1.1, K.leaf[0] + 'dd');
    hill(K.grass, base - 4, 9, .005, 0);
  } else if (grove === 'cottage') {
    const a = hill(K.far, base - 82, 24, .006, 1); wood(a, Math.ceil(w / 70), .8, K.leaf[1] + '99');
    hill(K.mid, base - 40, 14, .008, 2);
    // Cosy cottage on left
    const cx = w * .17, cy = base - 16;
    c.fillStyle = '#fff3d6'; c.fillRect(cx - 46, cy - 54, 92, 58);
    c.fillStyle = '#c8503c'; c.beginPath(); c.moveTo(cx - 58, cy - 52); c.lineTo(cx, cy - 96); c.lineTo(cx + 58, cy - 52); c.fill();
    c.fillStyle = '#7a4a28'; c.fillRect(cx - 10, cy - 28, 20, 32);
    c.fillStyle = night ? '#ffe27a' : '#bfeaff'; c.fillRect(cx - 34, cy - 38, 18, 18); c.fillRect(cx + 16, cy - 38, 18, 18);
    hill(K.grass, base - 4, 8, .005, 0);
  } else if (grove === 'starlight') {
    hill('#322668', base - 82, 24, .006, 1);
    hill('#423482', base - 38, 16, .008, 3);
    hill(night ? '#283668' : '#3a6a6e', base - 4, 9, .005, 0);
    // Glowing toadstools along the glade
    for (const mx of [w * .14, w * .21, w * .82, w * .88]) {
      c.fillStyle = '#fff3d6'; c.fillRect(mx - 4, base + 4, 8, 16);
      c.fillStyle = '#b878ff'; c.beginPath(); c.arc(mx, base + 6, 14, Math.PI, 0); c.fill();
      c.fillStyle = '#fff6b0'; E(c, mx - 5, base, 2.5); E(c, mx + 4, base - 2, 2);
    }
  } else if (grove === 'park') {
    // Distant cheerful skyline + park bushes
    c.fillStyle = night ? '#2c346a' : '#a8b8d8';
    for (let i = 0; i < 14; i++) c.fillRect(i * (w / 13), base - 60 - (i * 37 % 65), w / 16, 80);
    hill(K.mid, base - 38, 14, .009, 2);
    hill(K.grass, base - 4, 8, .005, 0);
    // Park bench
    const bx = w * .18, by = base + 8;
    c.fillStyle = '#8a5a34'; c.fillRect(bx - 30, by - 14, 60, 6); c.fillRect(bx - 30, by - 4, 60, 5);
    c.fillStyle = '#3a3a52'; c.fillRect(bx - 24, by - 14, 4, 20); c.fillRect(bx + 20, by - 14, 4, 20);
  } else {
    const a = hill(K.far, base - 90, 26, .006, 1); wood(a, Math.ceil(w / 60), .8, K.leaf[1] + '99');
    const b = hill(K.mid, base - 44, 18, .008, 3); wood(b, Math.ceil(w / 105), 1.25, K.leaf[0] + 'dd');
    hill(K.grass, base - 4, 9, .005, 0);
  }

  for (let i = 0; i < w / 7; i++) {
    const x = (i * 73 + i * i % 89 * 7) % w, y = base + 12 + i * 41 % Math.max(20, h - base), k = .7 + (y - base) / 130;
    c.strokeStyle = season === 'winter' ? '#cddcf0' : '#00000018'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(x, y); c.lineTo(x - 3 * k, y - 9 * k); c.moveTo(x, y); c.lineTo(x + 3 * k, y - 10 * k); c.stroke();
    if (i % 4 === 0 && season !== 'winter' && grove !== 'beach') {
      tint(['#fff', '#ffd23f', '#ff9ac4', '#b8a0ff'][i % 16 / 4 | 0]);
      if (season === 'autumn') { tint(K.leaf[i % 4]); E(c, x, y, 6 * k, 3 * k, i); }
      else { for (let n = 0; n < 5; n++) E(c, x + Math.cos(n * 1.257) * 3.4 * k, y - 11 * k + Math.sin(n * 1.257) * 3.4 * k, 2.7 * k); tint('#f0a02e'); E(c, x, y - 11 * k, 2 * k); }
    }
  }
  if (night) { c.fillStyle = '#161a5066'; c.fillRect(0, 0, w, h); }
  return q;
}

export function trunk(c, k, season) {
  const w = 24 + k * 30, H = 190 + k * 100;
  c.fillStyle = '#00000022'; E(c, 0, 6, w * 3.4, 17);
  const g = c.createLinearGradient(-w, 0, w, 0);
  g.addColorStop(0, '#5e3d28'); g.addColorStop(.45, '#946444'); g.addColorStop(1, '#6a4630');
  c.fillStyle = g;
  c.beginPath(); c.moveTo(-w * 2.5, 9); c.quadraticCurveTo(-w * 1.1, -8, -w * .95, -60); c.bezierCurveTo(-w * .7, -H * .5, -w * .5, -H * .8, -13, -H); c.lineTo(13, -H); c.bezierCurveTo(w * .5, -H * .8, w * .75, -H * .5, w * .95, -60); c.quadraticCurveTo(w * 1.2, -8, w * 2.6, 9); c.quadraticCurveTo(w * 1.2, 1, w * .7, 12); c.quadraticCurveTo(0, -2, -w * .7, 12); c.quadraticCurveTo(-w * 1.3, 0, -w * 2.5, 9); c.fill();
  c.strokeStyle = '#4a2e1e66'; c.lineWidth = 3; c.lineCap = 'round';
  for (const [x, y, l] of [[-.45, -40, 60], [.3, -70, 70], [-.1, -130, 50], [.5, -20, 34]]) { c.beginPath(); c.moveTo(x * w, y); c.quadraticCurveTo(x * w * .7, y - l / 2, x * w * .6, y - l); c.stroke(); }
  c.fillStyle = '#4a2e1e'; E(c, 2, -98, w * .34, w * .46);
  c.fillStyle = '#2a1812'; E(c, 3, -96, w * .25, w * .37);
  if (season === 'winter') { c.fillStyle = '#fff'; E(c, -w * 1.5, 4, w * .9, 7); E(c, w * 1.6, 5, w * .9, 7); }
}

export function branch(c, b, g, light) {
  const N = b.pts.length - 1, W = 9 + Math.sqrt(b.w) * 8, e = g * N;
  c.lineCap = 'round';
  for (const [col, o, k] of [['#6a4630', 0, 1], [light ? '#ffffff' : '#8f6244', -.2, .5]]) {
    c.strokeStyle = col;
    for (let i = 0; i < Math.min(N, e); i++) {
      const [x, y] = b.pts[i], [X, Y] = b.pts[i + 1], f = Math.min(1, e - i), w = (W * (1 - i / N * .55)) * k;
      c.lineWidth = w; c.beginPath(); c.moveTo(x, y + w * o * 2); c.lineTo(x + (X - x) * f, y + (Y - y) * f + w * o * 2); c.stroke();
    }
  }
}

export function bird(c, x, y, s, hue, t, fly, look) {
  c.save(); c.translate(x, y); c.scale(s * look, s); if (fly) c.rotate(-.12);
  c.fillStyle = `hsl(${hue} 70% 52%)`; c.beginPath(); c.moveTo(-12, -2); c.lineTo(-29, -9); c.lineTo(-27, 2); c.fill();
  E(c, 0, 0, 16, 12, -.15); E(c, 11, -9, 9);
  c.fillStyle = `hsl(${hue} 80% 82%)`; E(c, 4, 4, 10, 7);
  c.fillStyle = '#f0a02e'; c.beginPath(); c.moveTo(18, -11); c.lineTo(27, -7); c.lineTo(18, -5); c.fill();
  c.fillStyle = '#1c1830'; E(c, 13, -11, 2.2);
  c.fillStyle = `hsl(${hue} 65% 40%)`;
  if (fly) { const f = Math.sin(t * 22); c.beginPath(); c.moveTo(-8, -3); c.quadraticCurveTo(-6, -26 * f - 6, 4 - 12, -30 * f); c.quadraticCurveTo(8, -10 * f, 7, -2); c.fill(); }
  else { E(c, -3, 0, 10, 6, .3); c.strokeStyle = '#8a5a34'; c.lineWidth = 2; c.beginPath(); c.moveTo(-1, 11); c.lineTo(-1, 16); c.moveTo(5, 11); c.lineTo(5, 16); c.stroke(); }
  c.restore();
}

export function squirrel(c, x, y, s, t, up) {
  c.save(); c.translate(x, y); c.scale(s, s); c.rotate(up ? -1.4 : 0);
  c.fillStyle = '#c8683a'; const q = Math.sin(t * 8) * .1;
  c.save(); c.translate(-13, 2); c.rotate(-.3 + q); c.beginPath(); c.moveTo(0, 4); c.bezierCurveTo(-34, 6, -32, -40, -8, -36); c.bezierCurveTo(4, -34, -6, -18, 2, -8); c.fill(); c.restore();
  E(c, 0, 0, 15, 11, -.2); E(c, 14, -9, 9, 8); c.beginPath(); c.moveTo(9, -14); c.lineTo(10, -23); c.lineTo(15, -16); c.fill();
  c.fillStyle = '#ffe3c4'; E(c, 4, 4, 9, 6); c.fillStyle = '#1c1830'; E(c, 17, -10, 2); E(c, 23, -7, 1.8);
  c.restore();
}

export function owl(c, x, y, s, t) {
  c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#7a5a8a'; E(c, 0, 0, 20, 25);
  c.beginPath(); c.moveTo(-17, -16); c.lineTo(-15, -32); c.lineTo(-4, -22); c.moveTo(17, -16); c.lineTo(15, -32); c.lineTo(4, -22); c.fill();
  c.fillStyle = '#d8c0e0'; E(c, 0, 8, 12, 14);
  for (const q of [-8, 8]) { c.fillStyle = '#ffe27a'; E(c, q, -8, 8); if (t % 5 > .2) { c.fillStyle = '#1c1830'; E(c, q + Math.sin(t * .5) * 2, -8, 4); } }
  c.fillStyle = '#f0a02e'; c.beginPath(); c.moveTo(-3, -3); c.lineTo(3, -3); c.lineTo(0, 4); c.fill();
  c.restore();
}
