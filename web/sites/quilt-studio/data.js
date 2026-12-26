// Patchwork Studio — 30 cosy fabrics & 12 classic geometric quilt block layouts.

export const FABRIC_GROUPS = [
  ['all', 'All (30)'],
  ['gingham', 'Gingham'],
  ['dots', 'Polka'],
  ['stripes', 'Stripes & Plaid'],
  ['stars', 'Stars & Florals'],
  ['solids', 'Cosy Solids'],
];

export const FABRICS = [
  // Gingham (5)
  { id: 'gingham-rose', name: 'Strawberry Gingham', g: 'gingham', bg: '#fff4f5', a: '#e56880', b: '#c43e5a', kind: 'gingham' },
  { id: 'gingham-sky', name: 'Bluebell Gingham', g: 'gingham', bg: '#f2f9ff', a: '#6cb6ea', b: '#3d8bc8', kind: 'gingham' },
  { id: 'gingham-butter', name: 'Buttercup Gingham', g: 'gingham', bg: '#fffcf0', a: '#f4c855', b: '#d99e26', kind: 'gingham' },
  { id: 'gingham-mint', name: 'Meadow Gingham', g: 'gingham', bg: '#f2fcf6', a: '#6bc79e', b: '#3b9b74', kind: 'gingham' },
  { id: 'gingham-lilac', name: 'Lavender Gingham', g: 'gingham', bg: '#f8f3ff', a: '#ab8ae6', b: '#7c5bc4', kind: 'gingham' },

  // Polka Dots (5)
  { id: 'dot-berry', name: 'Raspberry Dots', g: 'dots', bg: '#d94c6a', a: '#fff6e8', b: '#ffd2df', kind: 'dots' },
  { id: 'dot-navy', name: 'Midnight Dots', g: 'dots', bg: '#2c3d73', a: '#ffd86e', b: '#94c5ff', kind: 'dots' },
  { id: 'dot-peach', name: 'Apricot Dots', g: 'dots', bg: '#f7a46e', a: '#fff8ec', b: '#ffe3c4', kind: 'dots' },
  { id: 'dot-teal', name: 'Robin Egg Dots', g: 'dots', bg: '#389b9a', a: '#fff9e6', b: '#aeece6', kind: 'dots' },
  { id: 'dot-cream', name: 'Confetti Cream', g: 'dots', bg: '#fff5e2', a: '#e86a7c', b: '#48a4d8', kind: 'confetti' },

  // Stripes & Flannel Plaid (6)
  { id: 'stripe-candy', name: 'Peppermint Stripe', g: 'stripes', bg: '#fff5f0', a: '#e0535a', b: '#f7a5a8', kind: 'stripe' },
  { id: 'stripe-ticking', name: 'Sailor Ticking', g: 'stripes', bg: '#f6f5ee', a: '#426b9e', b: '#8fb2d9', kind: 'stripe' },
  { id: 'stripe-sun', name: 'Honeybee Stripe', g: 'stripes', bg: '#fff8dd', a: '#eb9d2a', b: '#f8cf6a', kind: 'diag' },
  { id: 'plaid-lumber', name: 'Campfire Flannel', g: 'stripes', bg: '#c9433d', a: '#2a2230', b: '#f4c04e', kind: 'plaid' },
  { id: 'plaid-pine', name: 'Pinecone Plaid', g: 'stripes', bg: '#266d56', a: '#1b3e3b', b: '#e7b54a', kind: 'plaid' },
  { id: 'plaid-berry', name: 'Plum Flannel', g: 'stripes', bg: '#73488f', a: '#46265c', b: '#f49bb4', kind: 'plaid' },

  // Stars & Florals (8)
  { id: 'star-night', name: 'Starlight Blanket', g: 'stars', bg: '#26336b', a: '#ffe074', b: '#9dc4ff', kind: 'stars' },
  { id: 'star-plum', name: 'Twilight Sparkle', g: 'stars', bg: '#5a3a82', a: '#ffd670', b: '#ffb5d2', kind: 'stars' },
  { id: 'star-gold', name: 'Sunbeam Stars', g: 'stars', bg: '#f5be41', a: '#fff9e0', b: '#e08924', kind: 'stars' },
  { id: 'floral-daisy', name: 'Daisy Meadow', g: 'stars', bg: '#4ea373', a: '#fffdf5', b: '#ffd24c', kind: 'floral' },
  { id: 'floral-rose', name: 'Cottage Roses', g: 'stars', bg: '#f8d5dd', a: '#d4486c', b: '#4b9b6a', kind: 'floral' },
  { id: 'floral-sky', name: 'Forget-Me-Nots', g: 'stars', bg: '#d7eeff', a: '#3d82cc', b: '#ffd65c', kind: 'floral' },
  { id: 'heart-cosy', name: 'Sweetheart Cotton', g: 'stars', bg: '#fce4ec', a: '#de4d72', b: '#ff96b0', kind: 'hearts' },
  { id: 'leaf-fern', name: 'Woodland Leaves', g: 'stars', bg: '#e8f4df', a: '#3b8c5a', b: '#78b86a', kind: 'leaves' },

  // Warm Cosy Solids (6)
  { id: 'solid-cream', name: 'Oatmeal Linen', g: 'solids', bg: '#faf0dc', a: '#ebd8b8', b: '#ffffff', kind: 'linen' },
  { id: 'solid-coral', name: 'Warm Coral', g: 'solids', bg: '#e66c5c', a: '#d45848', b: '#f48a7b', kind: 'linen' },
  { id: 'solid-mustard', name: 'Marigold Felt', g: 'solids', bg: '#e8a82e', a: '#d4931d', b: '#f7c55c', kind: 'linen' },
  { id: 'solid-sage', name: 'Eucalyptus Sage', g: 'solids', bg: '#5ea183', a: '#4d8e70', b: '#79b89b', kind: 'linen' },
  { id: 'solid-denim', name: 'Soft Denim', g: 'solids', bg: '#4e79a7', a: '#3f6792', b: '#6c95bf', kind: 'linen' },
  { id: 'solid-plum', name: 'Mulberry Velvet', g: 'solids', bg: '#7f4f8e', a: '#6c3e7a', b: '#9b6ba8', kind: 'linen' },
];

export const THREADS = [
  { id: 'cream', name: 'Cream', color: '#fff6e0' },
  { id: 'gold', name: 'Gold', color: '#ffd24c' },
  { id: 'rose', name: 'Rose', color: '#ff8da8' },
  { id: 'sky', name: 'Sky', color: '#8ad4ff' },
  { id: 'navy', name: 'Navy', color: '#2b325c' },
];

const tileCache = new Map();
export function fabricTile(id) {
  if (tileCache.has(id)) return tileCache.get(id);
  const f = FABRICS.find((x) => x.id === id) ?? FABRICS[0];
  const S = 48;
  const cv = document.createElement('canvas');
  cv.width = S; cv.height = S;
  const c = cv.getContext('2d');
  c.fillStyle = f.bg;
  c.fillRect(0, 0, S, S);

  if (f.kind === 'gingham') {
    c.fillStyle = f.a + '99';
    c.fillRect(0, 0, S / 2, S);
    c.fillRect(0, 0, S, S / 2);
    c.fillStyle = f.b + 'aa';
    c.fillRect(0, 0, S / 2, S / 2);
  } else if (f.kind === 'dots') {
    c.fillStyle = f.a;
    for (const [x, y] of [[12, 12], [36, 36]]) {
      c.beginPath(); c.arc(x, y, 5.2, 0, 7); c.fill();
    }
    c.fillStyle = f.b;
    for (const [x, y] of [[36, 12], [12, 36]]) {
      c.beginPath(); c.arc(x, y, 2.6, 0, 7); c.fill();
    }
  } else if (f.kind === 'confetti') {
    const cols = [f.a, f.b, '#f3ae22', '#2fb98a', '#9a6cf0'];
    const pts = [[9, 10], [27, 8], [41, 16], [16, 28], [34, 30], [8, 42], [25, 42], [43, 40]];
    pts.forEach(([x, y], i) => {
      c.fillStyle = cols[i % cols.length];
      c.beginPath(); c.arc(x, y, 3.6, 0, 7); c.fill();
    });
  } else if (f.kind === 'stripe') {
    c.fillStyle = f.a;
    c.fillRect(4, 0, 8, S);
    c.fillRect(28, 0, 8, S);
    c.fillStyle = f.b;
    c.fillRect(15, 0, 3, S);
    c.fillRect(39, 0, 3, S);
  } else if (f.kind === 'diag') {
    c.strokeStyle = f.a; c.lineWidth = 7;
    for (let x = -S; x <= S * 2; x += 24) {
      c.beginPath(); c.moveTo(x, 0); c.lineTo(x + S, S); c.stroke();
    }
    c.strokeStyle = f.b; c.lineWidth = 3;
    for (let x = -S + 12; x <= S * 2; x += 24) {
      c.beginPath(); c.moveTo(x, 0); c.lineTo(x + S, S); c.stroke();
    }
  } else if (f.kind === 'plaid') {
    c.fillStyle = f.a + '88';
    c.fillRect(0, 6, S, 12);
    c.fillRect(6, 0, 12, S);
    c.fillStyle = f.a + 'cc';
    c.fillRect(6, 6, 12, 12);
    c.fillStyle = f.b;
    c.fillRect(0, 34, S, 3);
    c.fillRect(34, 0, 3, S);
  } else if (f.kind === 'stars') {
    const drawStar = (cx, cy, r, col) => {
      c.fillStyle = col;
      c.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = (i * Math.PI) / 5 - Math.PI / 2;
        const rr = i % 2 ? r * 0.45 : r;
        c.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr);
      }
      c.closePath(); c.fill();
    };
    drawStar(12, 13, 6.2, f.a);
    drawStar(36, 36, 5.4, f.a);
    c.fillStyle = f.b;
    for (const [x, y] of [[36, 12], [13, 37], [24, 24]]) {
      c.beginPath(); c.arc(x, y, 1.9, 0, 7); c.fill();
    }
  } else if (f.kind === 'floral') {
    const flower = (cx, cy, r) => {
      c.fillStyle = f.a;
      for (let i = 0; i < 5; i++) {
        const a = (i * Math.PI * 2) / 5;
        c.beginPath(); c.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, r * 0.72, 0, 7); c.fill();
      }
      c.fillStyle = f.b;
      c.beginPath(); c.arc(cx, cy, r * 0.65, 0, 7); c.fill();
    };
    flower(13, 14, 4.4);
    flower(37, 37, 4.2);
    c.fillStyle = f.b + 'aa';
    c.beginPath(); c.ellipse(36, 13, 5, 2.5, 0.5, 0, 7); c.fill();
    c.beginPath(); c.ellipse(12, 37, 5, 2.5, -0.5, 0, 7); c.fill();
  } else if (f.kind === 'hearts') {
    const heart = (x, y, s, col) => {
      c.fillStyle = col;
      c.beginPath();
      c.moveTo(x, y + s * 0.7);
      c.bezierCurveTo(x - s * 1.1, y, x - s * 0.9, y - s * 0.9, x, y - s * 0.3);
      c.bezierCurveTo(x + s * 0.9, y - s * 0.9, x + s * 1.1, y, x, y + s * 0.7);
      c.fill();
    };
    heart(14, 14, 6.2, f.a);
    heart(38, 37, 5.5, f.b);
    heart(38, 13, 3.6, f.b);
    heart(14, 38, 3.8, f.a);
  } else if (f.kind === 'leaves') {
    const leaf = (x, y, rot, col) => {
      c.save(); c.translate(x, y); c.rotate(rot);
      c.fillStyle = col;
      c.beginPath(); c.ellipse(0, 0, 7, 3.6, 0, 0, 7); c.fill();
      c.strokeStyle = '#ffffff88'; c.lineWidth = 1;
      c.beginPath(); c.moveTo(-5, 0); c.lineTo(5, 0); c.stroke();
      c.restore();
    };
    leaf(14, 14, -0.6, f.a);
    leaf(36, 15, 0.6, f.b);
    leaf(15, 37, 0.7, f.b);
    leaf(36, 36, -0.5, f.a);
  }

  // Subtle woven cotton grain on every fabric
  c.fillStyle = '#ffffff16';
  for (let i = 0; i < S; i += 4) c.fillRect(i, 0, 1, S);
  c.fillStyle = '#0000000e';
  for (let j = 0; j < S; j += 4) c.fillRect(0, j, S, 1);

  tileCache.set(id, cv);
  return cv;
}

// Helper to create rectangle polygon
const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

// Clip a polygon to [0,1]x[0,1] using Sutherland-Hodgman
function clipUnit(pts) {
  const edges = [
    [(p) => p[0] >= 0, (a, b) => { const t = -a[0] / (b[0] - a[0]); return [0, a[1] + t * (b[1] - a[1])]; }],
    [(p) => p[0] <= 1, (a, b) => { const t = (1 - a[0]) / (b[0] - a[0]); return [1, a[1] + t * (b[1] - a[1])]; }],
    [(p) => p[1] >= 0, (a, b) => { const t = -a[1] / (b[1] - a[1]); return [a[0] + t * (b[0] - a[0]), 0]; }],
    [(p) => p[1] <= 1, (a, b) => { const t = (1 - a[1]) / (b[1] - a[1]); return [a[0] + t * (b[0] - a[0]), 1]; }],
  ];
  let out = pts;
  for (const [inside, intersect] of edges) {
    const next = [];
    for (let i = 0; i < out.length; i++) {
      const a = out[i], b = out[(i + 1) % out.length];
      const ia = inside(a), ib = inside(b);
      if (ia && ib) next.push(b);
      else if (ia && !ib) next.push(intersect(a, b));
      else if (!ia && ib) { next.push(intersect(a, b)); next.push(b); }
    }
    out = next;
    if (!out.length) break;
  }
  return out;
}

function polyArea(pts) {
  let a = 0;
  for (let i = 0; i < pts.length; i++) {
    const [x1, y1] = pts[i], [x2, y2] = pts[(i + 1) % pts.length];
    a += x1 * y2 - x2 * y1;
  }
  return Math.abs(a) / 2;
}

// Build each of the 12 classic quilt blocks: { id, name, blurb, patches: [{ pts, def }] }
// `def` is a fabric id for its cozy default look!

function buildNinePatch() {
  const patches = [];
  const p = ['gingham-rose', 'solid-cream', 'star-night', 'solid-cream', 'dot-berry', 'solid-cream', 'star-night', 'solid-cream', 'gingham-rose'];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      patches.push({ pts: rect(c / 3, r / 3, 1 / 3, 1 / 3), def: p[r * 3 + c] });
    }
  }
  return patches;
}

function buildPinwheel() {
  const patches = [];
  // 4 quadrants swirling clockwise
  const q = [
    // TL
    { pts: [[0, 0], [0.5, 0], [0.5, 0.5]], def: 'solid-cream' },
    { pts: [[0, 0], [0.5, 0.5], [0, 0.5]], def: 'gingham-sky' },
    // TR
    { pts: [[0.5, 0], [1, 0], [0.5, 0.5]], def: 'dot-berry' },
    { pts: [[1, 0], [1, 0.5], [0.5, 0.5]], def: 'solid-cream' },
    // BR
    { pts: [[0.5, 0.5], [1, 0.5], [1, 1]], def: 'gingham-butter' },
    { pts: [[0.5, 0.5], [1, 1], [0.5, 1]], def: 'solid-cream' },
    // BL
    { pts: [[0.5, 0.5], [0.5, 1], [0, 1]], def: 'floral-daisy' },
    { pts: [[0, 0.5], [0.5, 0.5], [0, 1]], def: 'solid-cream' },
  ];
  patches.push(...q);
  return patches;
}

function buildSawtoothStar() {
  const p = [];
  const bg = 'solid-cream', pt1 = 'star-night', pt2 = 'dot-berry', mid = 'star-gold', cor = 'gingham-sky';
  // Center square
  p.push({ pts: rect(0.25, 0.25, 0.5, 0.5), def: mid });
  // 4 corner squares
  p.push({ pts: rect(0, 0, 0.25, 0.25), def: cor });
  p.push({ pts: rect(0.75, 0, 0.25, 0.25), def: cor });
  p.push({ pts: rect(0, 0.75, 0.25, 0.25), def: cor });
  p.push({ pts: rect(0.75, 0.75, 0.25, 0.25), def: cor });
  // Top two points
  p.push({ pts: [[0.25, 0.25], [0.375, 0], [0.5, 0.25]], def: pt1 });
  p.push({ pts: [[0.5, 0.25], [0.625, 0], [0.75, 0.25]], def: pt2 });
  p.push({ pts: [[0.25, 0], [0.375, 0], [0.25, 0.25]], def: bg });
  p.push({ pts: [[0.375, 0], [0.625, 0], [0.5, 0.25]], def: bg });
  p.push({ pts: [[0.625, 0], [0.75, 0], [0.75, 0.25]], def: bg });
  // Bottom two points
  p.push({ pts: [[0.25, 0.75], [0.5, 0.75], [0.375, 1]], def: pt2 });
  p.push({ pts: [[0.5, 0.75], [0.75, 0.75], [0.625, 1]], def: pt1 });
  p.push({ pts: [[0.25, 0.75], [0.375, 1], [0.25, 1]], def: bg });
  p.push({ pts: [[0.5, 0.75], [0.625, 1], [0.375, 1]], def: bg });
  p.push({ pts: [[0.75, 0.75], [0.75, 1], [0.625, 1]], def: bg });
  // Left two points
  p.push({ pts: [[0.25, 0.25], [0.25, 0.5], [0, 0.375]], def: pt2 });
  p.push({ pts: [[0.25, 0.5], [0.25, 0.75], [0, 0.625]], def: pt1 });
  p.push({ pts: [[0, 0.25], [0.25, 0.25], [0, 0.375]], def: bg });
  p.push({ pts: [[0, 0.375], [0.25, 0.5], [0, 0.625]], def: bg });
  p.push({ pts: [[0, 0.625], [0.25, 0.75], [0, 0.75]], def: bg });
  // Right two points
  p.push({ pts: [[0.75, 0.25], [1, 0.375], [0.75, 0.5]], def: pt1 });
  p.push({ pts: [[0.75, 0.5], [1, 0.625], [0.75, 0.75]], def: pt2 });
  p.push({ pts: [[0.75, 0.25], [1, 0.25], [1, 0.375]], def: bg });
  p.push({ pts: [[0.75, 0.5], [1, 0.375], [1, 0.625]], def: bg });
  p.push({ pts: [[0.75, 0.75], [1, 0.625], [1, 0.75]], def: bg });
  return p;
}

function buildLogCabin() {
  const p = [];
  // Center hearth: [0.36..0.64] (size 0.28), 3 spiral rings of width 0.12 (0.28 + 6*0.12 = 1.00)
  const w = 0.12;
  let x0 = 0.36, y0 = 0.36, x1 = 0.64, y1 = 0.64;
  p.push({ pts: rect(x0, y0, x1 - x0, y1 - y0), def: 'solid-coral' });
  const lights = ['solid-cream', 'gingham-butter', 'stripe-sun', 'floral-rose', 'gingham-rose', 'dot-cream'];
  const darks = ['plaid-pine', 'star-night', 'plaid-lumber', 'dot-navy', 'solid-denim', 'plaid-berry'];
  for (let ring = 0; ring < 3; ring++) {
    // Top log (light)
    p.push({ pts: rect(x0, y0 - w, x1 - x0, w), def: lights[ring * 2] });
    y0 -= w;
    // Right log (light)
    p.push({ pts: rect(x1, y0, w, y1 - y0), def: lights[ring * 2 + 1] });
    x1 += w;
    // Bottom log (dark)
    p.push({ pts: rect(x0, y1, x1 - x0, w), def: darks[ring * 2] });
    y1 += w;
    // Left log (dark)
    p.push({ pts: rect(x0 - w, y0, w, y1 - y0), def: darks[ring * 2 + 1] });
    x0 -= w;
  }
  return p;
}

function buildFlyingGeese() {
  const p = [];
  const geese = ['dot-berry', 'gingham-butter', 'dot-teal', 'star-plum', 'solid-coral', 'floral-daisy'];
  let gi = 0;
  for (let col = 0; col < 2; col++) {
    const x0 = col * 0.5, xm = x0 + 0.25, x1 = x0 + 0.5;
    for (let row = 0; row < 3; row++) {
      const y0 = row / 3, y1 = (row + 1) / 3;
      const up = col === 0;
      if (up) {
        p.push({ pts: [[x0, y1], [xm, y0], [x1, y1]], def: geese[gi % geese.length] });
        p.push({ pts: [[x0, y0], [xm, y0], [x0, y1]], def: 'solid-cream' });
        p.push({ pts: [[xm, y0], [x1, y0], [x1, y1]], def: 'solid-cream' });
      } else {
        p.push({ pts: [[x0, y0], [x1, y0], [xm, y1]], def: geese[gi % geese.length] });
        p.push({ pts: [[x0, y0], [xm, y1], [x0, y1]], def: 'solid-cream' });
        p.push({ pts: [[x1, y0], [x1, y1], [xm, y1]], def: 'solid-cream' });
      }
      gi++;
    }
  }
  return p;
}

function buildChurnDash() {
  const p = [];
  const t = 1 / 3;
  const dash = 'dot-teal', bg = 'solid-cream', mid = 'star-gold';
  // Center
  p.push({ pts: rect(t, t, t, t), def: mid });
  // 4 corners split diagonally toward center
  p.push({ pts: [[0, 0], [t, 0], [0, t]], def: bg });
  p.push({ pts: [[t, 0], [t, t], [0, t]], def: dash });
  p.push({ pts: [[2 * t, 0], [1, 0], [1, t]], def: bg });
  p.push({ pts: [[2 * t, 0], [1, t], [2 * t, t]], def: dash });
  p.push({ pts: [[0, 2 * t], [t, 2 * t], [t, 1]], def: dash });
  p.push({ pts: [[0, 2 * t], [t, 1], [0, 1]], def: bg });
  p.push({ pts: [[2 * t, 2 * t], [1, 2 * t], [2 * t, 1]], def: dash });
  p.push({ pts: [[1, 2 * t], [1, 1], [2 * t, 1]], def: bg });
  // 4 side rails (outer bar = dash, inner bar = bg)
  p.push({ pts: rect(t, 0, t, t / 2), def: dash });
  p.push({ pts: rect(t, t / 2, t, t / 2), def: bg });
  p.push({ pts: rect(t, 2 * t, t, t / 2), def: bg });
  p.push({ pts: rect(t, 2.5 * t, t, t / 2), def: dash });
  p.push({ pts: rect(0, t, t / 2, t), def: dash });
  p.push({ pts: rect(t / 2, t, t / 2, t), def: bg });
  p.push({ pts: rect(2 * t, t, t / 2, t), def: bg });
  p.push({ pts: rect(2.5 * t, t, t / 2, t), def: dash });
  return p;
}

function buildBearPaw() {
  const p = [];
  // Central sashing width 0.16 (0.42..0.58), 4 quadrants of 0.42x0.42
  const s0 = 0.42, s1 = 0.58, q = 0.42, c = 0.14;
  p.push({ pts: rect(s0, s0, s1 - s0, s1 - s0), def: 'solid-coral' });
  p.push({ pts: rect(s0, 0, s1 - s0, s0), def: 'solid-cream' });
  p.push({ pts: rect(s0, s1, s1 - s0, 1 - s1), def: 'solid-cream' });
  p.push({ pts: rect(0, s0, s0, s1 - s0), def: 'solid-cream' });
  p.push({ pts: rect(s1, s0, 1 - s1, s1 - s0), def: 'solid-cream' });

  const pawDefs = ['plaid-pine', 'plaid-lumber', 'plaid-berry', 'star-night'];
  // Helper builds one quadrant mirrored by (mx, my)
  const addQuad = (ox, oy, fx, fy, paw) => {
    const pt = (u, v) => [ox + (fx ? q - u : u), oy + (fy ? q - v : v)];
    const r = (u, v, du, dv) => [pt(u, v), pt(u + du, v), pt(u + du, v + dv), pt(u, v + dv)];
    // Big inner paw pad (u: c..q, v: c..q)
    p.push({ pts: r(c, c, q - c, q - c), def: paw });
    // Tiny outer corner square (0..c, 0..c)
    p.push({ pts: r(0, 0, c, c), def: 'gingham-butter' });
    // Two claws along top (u: c..c+c, c+c..q, v: 0..c)
    for (let k = 0; k < 2; k++) {
      const u0 = c + k * c;
      p.push({ pts: [pt(u0, 0), pt(u0 + c, c), pt(u0, c)], def: paw });
      p.push({ pts: [pt(u0, 0), pt(u0 + c, 0), pt(u0 + c, c)], def: 'solid-cream' });
    }
    // Two claws along left (u: 0..c, v: c..c+c, c+c..q)
    for (let k = 0; k < 2; k++) {
      const v0 = c + k * c;
      p.push({ pts: [pt(0, v0), pt(c, v0), pt(c, v0 + c)], def: paw });
      p.push({ pts: [pt(0, v0), pt(c, v0 + c), pt(0, v0 + c)], def: 'solid-cream' });
    }
  };
  addQuad(0, 0, false, false, pawDefs[0]);
  addQuad(s1, 0, true, false, pawDefs[1]);
  addQuad(0, s1, false, true, pawDefs[2]);
  addQuad(s1, s1, true, true, pawDefs[3]);
  return p;
}

function buildBowTie() {
  const p = [];
  const bows = ['gingham-rose', 'dot-teal', 'gingham-lilac', 'stripe-sun'];
  const knots = ['solid-coral', 'star-night', 'solid-plum', 'solid-mustard'];
  let idx = 0;
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 2; c++) {
      const x0 = c * 0.5, y0 = r * 0.5, xm = x0 + 0.25, ym = y0 + 0.25, k = 0.085;
      const bow = bows[idx], knot = knots[idx];
      // Central knot square
      p.push({ pts: rect(xm - k, ym - k, k * 2, k * 2), def: knot });
      // TL wing (notched around knot)
      p.push({ pts: [[x0, y0], [xm, y0], [xm, ym - k], [xm - k, ym - k], [xm - k, ym], [x0, ym]], def: bow });
      // BR wing
      p.push({ pts: [[xm + k, ym], [x0 + 0.5, ym], [x0 + 0.5, y0 + 0.5], [xm, y0 + 0.5], [xm, ym + k], [xm + k, ym + k]], def: bow });
      // TR bg
      p.push({ pts: [[xm, y0], [x0 + 0.5, y0], [x0 + 0.5, ym], [xm + k, ym], [xm + k, ym - k], [xm, ym - k]], def: 'solid-cream' });
      // BL bg
      p.push({ pts: [[x0, ym], [xm - k, ym], [xm - k, ym + k], [xm, ym + k], [xm, y0 + 0.5], [x0, y0 + 0.5]], def: 'solid-cream' });
      idx++;
    }
  }
  return p;
}

function buildHourglass() {
  const p = [];
  const colors = ['gingham-rose', 'gingham-sky', 'gingham-mint', 'gingham-butter'];
  let i = 0;
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 2; c++) {
      const x0 = c * 0.5, y0 = r * 0.5, x1 = x0 + 0.5, y1 = y0 + 0.5, xm = x0 + 0.25, ym = y0 + 0.25;
      const col = colors[i++];
      p.push({ pts: [[x0, y0], [x1, y0], [xm, ym]], def: col });
      p.push({ pts: [[x1, y0], [x1, y1], [xm, ym]], def: 'solid-cream' });
      p.push({ pts: [[x0, y1], [xm, ym], [x1, y1]], def: col });
      p.push({ pts: [[x0, y0], [xm, ym], [x0, y1]], def: 'solid-cream' });
    }
  }
  return p;
}

function buildChevron() {
  const p = [];
  const rows = 3, cols = 4;
  const band = ['dot-berry', 'gingham-butter', 'dot-teal', 'star-plum'];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x0 = c / cols, x1 = (c + 1) / cols, y0 = r / rows, y1 = (r + 1) / rows;
      const slash = c % 2 === 0;
      const topCol = band[r % band.length];
      const botCol = r % 2 === 0 ? 'solid-cream' : band[(r + 1) % band.length];
      if (slash) {
        p.push({ pts: [[x0, y0], [x1, y0], [x0, y1]], def: topCol });
        p.push({ pts: [[x1, y0], [x1, y1], [x0, y1]], def: botCol });
      } else {
        p.push({ pts: [[x0, y0], [x1, y0], [x1, y1]], def: topCol });
        p.push({ pts: [[x0, y0], [x1, y1], [x0, y1]], def: botCol });
      }
    }
  }
  return p;
}

function buildTumblingBlocks() {
  const p = [];
  const s = 0.24;
  const dx = s * Math.cos(Math.PI / 6);
  const dy = s * 0.5;
  const topCols = ['gingham-butter', 'solid-cream', 'floral-sky'];
  const leftCols = ['gingham-sky', 'dot-teal', 'solid-sage'];
  const rightCols = ['star-night', 'plaid-berry', 'solid-plum'];
  let ci = 0;
  for (let row = -1; row <= 4; row++) {
    for (let col = -1; col <= 4; col++) {
      const cx = col * (2 * dx) + (row % 2 ? dx : 0) + 0.08;
      const cy = row * (s + dy) + 0.08;
      const faces = [
        { pts: [[cx, cy], [cx - dx, cy - dy], [cx, cy - s], [cx + dx, cy - dy]], def: topCols[ci % topCols.length] },
        { pts: [[cx, cy], [cx - dx, cy - dy], [cx - dx, cy + dy], [cx, cy + s]], def: leftCols[ci % leftCols.length] },
        { pts: [[cx, cy], [cx + dx, cy - dy], [cx + dx, cy + dy], [cx, cy + s]], def: rightCols[ci % rightCols.length] },
      ];
      for (const f of faces) {
        const cl = clipUnit(f.pts);
        if (cl.length >= 3 && polyArea(cl) > 0.004) p.push({ pts: cl, def: f.def });
      }
      ci++;
    }
  }
  return p;
}

function buildKaleidoscope() {
  const p = [];
  const cx = 0.5, cy = 0.5, r1 = 0.22;
  const oct = [];
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4 + Math.PI / 8;
    oct.push([cx + Math.cos(a) * r1, cy + Math.sin(a) * r1]);
  }
  p.push({ pts: oct, def: 'star-gold' });
  // Outer ring vertices on square boundary at 8 compass + 8 midpoint directions
  const ring = [
    [0.75, 0], [1, 0], [1, 0.25],
    [1, 0.75], [1, 1], [0.75, 1],
    [0.25, 1], [0, 1], [0, 0.75],
    [0, 0.25], [0, 0], [0.25, 0],
  ];
  // Simpler exact 8-fold radial: rays from octagon vertices to square border
  const rayToEdge = (a) => {
    const dx = Math.cos(a), dy = Math.sin(a);
    const tx = dx > 0 ? 0.5 / dx : dx < 0 ? -0.5 / dx : 99;
    const ty = dy > 0 ? 0.5 / dy : dy < 0 ? -0.5 / dy : 99;
    const t = Math.min(tx, ty);
    return [cx + dx * t, cy + dy * t];
  };
  const outer = [];
  for (let i = 0; i < 8; i++) outer.push(rayToEdge((i * Math.PI) / 4 + Math.PI / 8));
  const corners = [[1, 1], [0, 1], [0, 0], [1, 0]]; // between rays 0-1, 2-3, 4-5, 6-7
  const petals = ['dot-berry', 'gingham-sky', 'floral-daisy', 'gingham-lilac', 'dot-berry', 'gingham-sky', 'floral-daisy', 'gingham-lilac'];
  const cornersDef = ['star-night', 'solid-teal' in FABRICS ? 'dot-teal' : 'dot-teal', 'star-night', 'dot-teal'];
  for (let i = 0; i < 8; i++) {
    const a = oct[i], b = oct[(i + 1) % 8];
    const oa = outer[i], ob = outer[(i + 1) % 8];
    if (i % 2 === 0) {
      // Corner sector: split into kite + corner triangle
      const midA = ((i + 0.5) * Math.PI) / 4 + Math.PI / 8;
      const tip = [cx + Math.cos(midA) * 0.48, cy + Math.sin(midA) * 0.48];
      const cr = corners[i / 2];
      p.push({ pts: [a, tip, b], def: petals[i] });
      p.push({ pts: [a, oa, cr, tip], def: 'solid-cream' });
      p.push({ pts: [b, tip, cr, ob], def: cornersDef[(i / 2) % 4] });
    } else {
      // Flat side sector
      p.push({ pts: [a, oa, ob, b], def: petals[i] });
    }
  }
  return p;
}

export const BLOCKS = [
  { id: 'nine-patch', name: 'Nine-Patch', blurb: 'Nine snuggly squares — the first quilt block ever taught!', patches: buildNinePatch() },
  { id: 'pinwheel', name: 'Pinwheel', blurb: 'Eight whirling triangles spinning in a cosy breeze.', patches: buildPinwheel() },
  { id: 'sawtooth-star', name: 'Sawtooth Star', blurb: 'An eight-pointed patchwork star shining right in the centre.', patches: buildSawtoothStar() },
  { id: 'log-cabin', name: 'Log Cabin', blurb: 'A warm hearth square wrapped round with snug fabric logs.', patches: buildLogCabin() },
  { id: 'flying-geese', name: 'Flying Geese', blurb: 'Flocks of bright triangles gliding up and down the quilt.', patches: buildFlyingGeese() },
  { id: 'churn-dash', name: 'Churn Dash', blurb: 'A classic farmhouse block with bold rails and corner triangles.', patches: buildChurnDash() },
  { id: 'bear-paw', name: 'Bear Paw', blurb: 'Four friendly woodland bear paws meeting at a crossroad.', patches: buildBearPaw() },
  { id: 'bow-tie', name: 'Bow Tie', blurb: 'Four dapper stitched bow ties knotted at the middle.', patches: buildBowTie() },
  { id: 'hourglass', name: 'Hourglass', blurb: 'Crisp quarter-square triangles meeting point to point.', patches: buildHourglass() },
  { id: 'chevron', name: 'Chevron', blurb: 'Zesty zig-zag stripes made from half-square triangles.', patches: buildChevron() },
  { id: 'tumbling-blocks', name: 'Tumbling Blocks', blurb: 'Clever diamond shapes that pop out like 3D toy cubes!', patches: buildTumblingBlocks() },
  { id: 'kaleidoscope', name: 'Kaleidoscope', blurb: 'A sparkling eight-sided octagon bursting with star petals.', patches: buildKaleidoscope() },
];

export const BLOCK_MAP = Object.fromEntries(BLOCKS.map((b) => [b.id, b]));
export const FABRIC_MAP = Object.fromEntries(FABRICS.map((f) => [f.id, f]));

export function pointInPoly(x, y, pts) {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const xi = pts[i][0], yi = pts[i][1], xj = pts[j][0], yj = pts[j][1];
    if (((yi > y) !== (yj > y)) && (x < ((xj - xi) * (y - yi)) / (yj - yi + 1e-12) + xi)) inside = !inside;
  }
  return inside;
}

export function polyCentroid(pts) {
  let x = 0, y = 0;
  for (const [px, py] of pts) { x += px; y += py; }
  return [x / pts.length, y / pts.length];
}
