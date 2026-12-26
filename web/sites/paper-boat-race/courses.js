// Boat folding designs, 8 rain-gutter & garden-stream courses, and canvas boat art.

export const HULLS = [
  { id: 'classic', name: 'Classic Fold', speed: 1.0, turn: 1.0, sail: 1.0 },
  { id: 'skiff', name: 'Twin-Prow Skiff', speed: 1.06, turn: 0.96, sail: 1.02 },
  { id: 'clipper', name: 'Wide Clipper', speed: 0.98, turn: 1.08, sail: 1.06 },
  { id: 'swan', name: 'Origami Swan', speed: 1.02, turn: 1.06, sail: 1.0 },
  { id: 'junk', name: 'Map-Paper Junk', speed: 1.04, turn: 1.0, sail: 1.08 },
];

export const PAPERS = [
  { id: 'news', name: 'Newspaper', hull: '#f3efe2', sail: '#fffdf7', trim: '#5f687a', pattern: 'lines' },
  { id: 'graph', name: 'Sky Graph', hull: '#d9f0ff', sail: '#f2faff', trim: '#3a8ad9', pattern: 'grid' },
  { id: 'sunny', name: 'Sunny Dot', hull: '#ffe173', sail: '#fff7d1', trim: '#d97a16', pattern: 'dots' },
  { id: 'mint', name: 'Mint Stripe', hull: '#9df0d2', sail: '#e6fff6', trim: '#1a8a67', pattern: 'stripes' },
  { id: 'berry', name: 'Berry Polka', hull: '#ffb3d1', sail: '#ffeaf3', trim: '#c73873', pattern: 'dots' },
  { id: 'indigo', name: 'Starry Map', hull: '#89a5f5', sail: '#dce6ff', trim: '#293e8a', pattern: 'grid' },
  { id: 'kraft', name: 'Kraft Gold', hull: '#e6be8a', sail: '#faecd4', trim: '#8a5824', pattern: 'lines' },
  { id: 'coral', name: 'Coral Fold', hull: '#ff9c80', sail: '#ffe8e0', trim: '#c74322', pattern: 'stripes' },
];

export const EMBLEMS = [
  { id: 'star', name: '⭐ Star', colour: '#f3ae22' },
  { id: 'anchor', name: '⚓ Anchor', colour: '#22447a' },
  { id: 'sun', name: '☀️ Sun', colour: '#f27c38' },
  { id: 'duck', name: '🐤 Duck', colour: '#e6a800' },
  { id: 'heart', name: '❤️ Heart', colour: '#e04868' },
  { id: 'bolt', name: '⚡ Bolt', colour: '#3f9fdc' },
  { id: 'pine', name: '🌲 Pine', colour: '#1f8a5b' },
  { id: 'crown', name: '👑 Crown', colour: '#d98a16' },
];

export function defaultBoat() {
  return { hull: 0, paper: 1, emblem: 0 };
}

export const RIVALS = [
  { name: 'SS Newsprint', boat: { hull: 0, paper: 0, emblem: 1 }, skill: 0.94 },
  { name: 'Captain Mint', boat: { hull: 2, paper: 3, emblem: 6 }, skill: 1.0 },
  { name: 'Origami Fox', boat: { hull: 1, paper: 7, emblem: 2 }, skill: 1.05 },
];

export const COURSES = [
  {
    id: 'roof-gutter', name: 'Roof Gutter Dash', setting: 'Rainy Porch',
    length: 2300, bankCol: '#7b8a99', grassCol: '#59a652', waterCol: '#38a6c7',
    width: 320, bendAmp: 75, bendFreq: 0.0022, seed: 11, currents: 9, lilies: 7, ducks: 3, twigs: 4,
  },
  {
    id: 'daisy-brook', name: 'Daisy Brook', setting: 'Sunny Meadow',
    length: 2600, bankCol: '#a68b5b', grassCol: '#60b557', waterCol: '#3cb3d6',
    width: 315, bendAmp: 105, bendFreq: 0.0025, seed: 22, currents: 10, lilies: 9, ducks: 4, twigs: 5,
  },
  {
    id: 'stepping-bend', name: 'Stepping Stone Bend', setting: 'Cottage Path',
    length: 2800, bankCol: '#8e8a80', grassCol: '#4fa359', waterCol: '#2e9ec2',
    width: 305, bendAmp: 120, bendFreq: 0.0028, seed: 33, currents: 11, lilies: 10, ducks: 4, twigs: 6,
  },
  {
    id: 'frog-shallows', name: 'Frog Pond Shallows', setting: 'Lily Lagoon',
    length: 3000, bankCol: '#7d6e4c', grassCol: '#459652', waterCol: '#2d99a6',
    width: 310, bendAmp: 115, bendFreq: 0.0026, seed: 44, currents: 11, lilies: 14, ducks: 5, twigs: 5,
  },
  {
    id: 'cobble-sprint', name: 'Cobble Drain Sprint', setting: 'Village Lane',
    length: 3200, bankCol: '#858d99', grassCol: '#6aa65a', waterCol: '#369dc9',
    width: 295, bendAmp: 135, bendFreq: 0.0030, seed: 55, currents: 12, lilies: 10, ducks: 5, twigs: 8,
  },
  {
    id: 'willow-rapids', name: 'Willow Rapids', setting: 'Weeping Grove',
    length: 3450, bankCol: '#7d6447', grassCol: '#3e8c54', waterCol: '#278fb5',
    width: 295, bendAmp: 145, bendFreq: 0.0031, seed: 66, currents: 14, lilies: 12, ducks: 5, twigs: 9,
  },
  {
    id: 'koi-scurve', name: 'Koi Garden S-Curve', setting: 'Lantern Garden',
    length: 3650, bankCol: '#998b78', grassCol: '#4c9e5c', waterCol: '#2597b8',
    width: 290, bendAmp: 155, bendFreq: 0.0033, seed: 77, currents: 15, lilies: 14, ducks: 6, twigs: 9,
  },
  {
    id: 'courtyard-canal', name: 'Grand Courtyard Canal', setting: 'Regatta Cup',
    length: 3950, bankCol: '#a89f8d', grassCol: '#56ab5e', waterCol: '#289ec9',
    width: 285, bendAmp: 165, bendFreq: 0.0034, seed: 88, currents: 16, lilies: 15, ducks: 7, twigs: 11,
  },
];

function mulberry(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function streamCenterX(course, y) {
  return Math.sin(y * course.bendFreq) * course.bendAmp + Math.sin(y * course.bendFreq * 2.1 + 1.3) * (course.bendAmp * 0.34);
}

export function buildCourseItems(course) {
  const rng = mulberry(course.seed);
  const items = [];
  const half = course.width * 0.44;

  // Fast current ribbons
  for (let i = 0; i < course.currents; i++) {
    const y = 200 + (i + 0.35 + rng() * 0.3) * ((course.length - 360) / course.currents);
    const ox = (rng() - 0.5) * half * 1.45;
    items.push({ kind: 'current', y, ox, len: 130 + rng() * 60, w: 38 });
  }
  // Lily pads
  for (let i = 0; i < course.lilies; i++) {
    const y = 240 + (i + 0.4 + rng() * 0.35) * ((course.length - 420) / course.lilies);
    const ox = (rng() - 0.5) * half * 1.6;
    items.push({ kind: 'lily', y, ox, r: 22 + rng() * 8, rot: rng() * Math.PI * 2, flower: rng() < 0.45 });
  }
  // Bobbing ducks
  for (let i = 0; i < course.ducks; i++) {
    const y = 320 + (i + 0.5 + rng() * 0.3) * ((course.length - 560) / course.ducks);
    const ox = (rng() - 0.5) * half * 1.2;
    items.push({ kind: 'duck', y, ox, baseOx: ox, phase: rng() * 6.28, amp: 28 + rng() * 34, r: 17 });
  }
  // Floating twigs
  for (let i = 0; i < course.twigs; i++) {
    const y = 280 + (i + 0.3 + rng() * 0.4) * ((course.length - 480) / course.twigs);
    const ox = (rng() - 0.5) * half * 1.5;
    items.push({ kind: 'twig', y, ox, rot: (rng() - 0.5) * 0.9, r: 20 });
  }
  return items;
}

function drawEmblem(ctx, id, x, y, r, col) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = col;
  ctx.strokeStyle = col;
  if (id === 'star') {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI) / 5;
      const rr = i % 2 ? r * 0.45 : r;
      ctx.lineTo(Math.sin(a) * rr, -Math.cos(a) * rr);
    }
    ctx.closePath();
    ctx.fill();
  } else if (id === 'heart') {
    ctx.beginPath();
    ctx.moveTo(0, r * 0.8);
    ctx.bezierCurveTo(-r * 1.4, -r * 0.2, -r * 0.6, -r * 1.1, 0, -r * 0.35);
    ctx.bezierCurveTo(r * 0.6, -r * 1.1, r * 1.4, -r * 0.2, 0, r * 0.8);
    ctx.fill();
  } else if (id === 'sun') {
    ctx.beginPath(); ctx.arc(0, 0, r * 0.6, 0, Math.PI * 2); ctx.fill();
    ctx.lineWidth = 2;
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx.beginPath(); ctx.moveTo(Math.cos(a) * r * 0.75, Math.sin(a) * r * 0.75); ctx.lineTo(Math.cos(a) * r * 1.1, Math.sin(a) * r * 1.1); ctx.stroke();
    }
  } else if (id === 'bolt') {
    ctx.beginPath();
    ctx.moveTo(2, -r); ctx.lineTo(-r * 0.6, 1); ctx.lineTo(0, 1); ctx.lineTo(-2, r); ctx.lineTo(r * 0.6, -1); ctx.lineTo(0, -1);
    ctx.closePath(); ctx.fill();
  } else if (id === 'pine') {
    ctx.beginPath();
    ctx.moveTo(0, -r); ctx.lineTo(-r * 0.75, r * 0.5); ctx.lineTo(r * 0.75, r * 0.5); ctx.closePath(); ctx.fill();
    ctx.fillRect(-r * 0.2, r * 0.5, r * 0.4, r * 0.4);
  } else if (id === 'crown') {
    ctx.beginPath();
    ctx.moveTo(-r * 0.8, r * 0.5); ctx.lineTo(-r * 0.8, -r * 0.4); ctx.lineTo(-r * 0.25, 0); ctx.lineTo(0, -r * 0.7); ctx.lineTo(r * 0.25, 0); ctx.lineTo(r * 0.8, -r * 0.4); ctx.lineTo(r * 0.8, r * 0.5);
    ctx.closePath(); ctx.fill();
  } else if (id === 'duck') {
    ctx.beginPath(); ctx.ellipse(-1, 2, r * 0.65, r * 0.45, 0, 0, Math.PI * 2); ctx.arc(r * 0.35, -r * 0.35, r * 0.38, 0, Math.PI * 2); ctx.fill();
  } else {
    // Anchor
    ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(0, -r * 0.8); ctx.lineTo(0, r * 0.7); ctx.moveTo(-r * 0.5, -r * 0.3); ctx.lineTo(r * 0.5, -r * 0.3); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, r * 0.2, r * 0.6, 0.2, Math.PI - 0.2); ctx.stroke();
  }
  ctx.restore();
}

// Side preview of folded paper boat
export function drawBoatSide(ctx, boat, x, y, scale = 1, t = 0) {
  const hull = HULLS[boat.hull] ?? HULLS[0];
  const paper = PAPERS[boat.paper] ?? PAPERS[0];
  const emb = EMBLEMS[boat.emblem] ?? EMBLEMS[0];

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.rotate(Math.sin(t * 3.2) * 0.04);

  ctx.strokeStyle = '#1d2350';
  ctx.lineWidth = 2.6;
  ctx.lineJoin = 'round';

  // Sail peak
  ctx.fillStyle = paper.sail;
  ctx.beginPath();
  if (hull.id === 'junk') {
    ctx.moveTo(-18, 4); ctx.lineTo(-14, -40); ctx.lineTo(22, -32); ctx.lineTo(20, 4);
  } else if (hull.id === 'swan') {
    ctx.moveTo(-6, 4); ctx.lineTo(-22, -30); ctx.lineTo(10, -14); ctx.lineTo(30, -34); ctx.lineTo(22, 4);
  } else {
    ctx.moveTo(-24, 4); ctx.lineTo(0, -44); ctx.lineTo(24, 4);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Center origami crease
  ctx.strokeStyle = paper.trim + '66';
  ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(0, -42); ctx.lineTo(0, 4); ctx.stroke();

  // Sail emblem
  drawEmblem(ctx, emb.id, hull.id === 'junk' ? 4 : 0, -14, 10, emb.colour);

  // Hull folded flap
  ctx.fillStyle = paper.hull;
  ctx.strokeStyle = '#1d2350';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  if (hull.id === 'skiff') {
    ctx.moveTo(-54, -4); ctx.lineTo(54, -4); ctx.lineTo(34, 18); ctx.lineTo(-34, 18);
  } else if (hull.id === 'clipper') {
    ctx.moveTo(-48, 2); ctx.lineTo(48, 2); ctx.lineTo(40, 20); ctx.lineTo(-40, 20);
  } else {
    ctx.moveTo(-46, 2); ctx.lineTo(46, 2); ctx.lineTo(30, 18); ctx.lineTo(-30, 18);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Subtle paper pattern accents on hull
  ctx.fillStyle = paper.trim + '55';
  if (paper.pattern === 'dots') {
    for (const dx of [-24, -8, 8, 24]) { ctx.beginPath(); ctx.arc(dx, 10, 2.5, 0, Math.PI * 2); ctx.fill(); }
  } else if (paper.pattern === 'stripes') {
    for (const dx of [-26, -10, 6, 22]) ctx.fillRect(dx, 4, 4, 12);
  } else {
    ctx.strokeStyle = paper.trim + '55';
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(-30, 10); ctx.lineTo(30, 10); ctx.stroke();
  }

  ctx.restore();
}

// Top-down boat sprite for overhead stream racing
export function drawBoatTop(ctx, boat, x, y, rot, puffing = false, isPlayer = false) {
  const hull = HULLS[boat.hull] ?? HULLS[0];
  const paper = PAPERS[boat.paper] ?? PAPERS[0];
  const emb = EMBLEMS[boat.emblem] ?? EMBLEMS[0];

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);

  // V-wake ripples behind boat
  ctx.strokeStyle = '#ffffff88';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-10, 20); ctx.lineTo(-22, 42);
  ctx.moveTo(10, 20); ctx.lineTo(22, 42);
  ctx.stroke();

  // Player highlight ring
  if (isPlayer) {
    ctx.strokeStyle = '#ffd23a88';
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.ellipse(0, 0, 22, 30, 0, 0, Math.PI * 2); ctx.stroke();
  }

  // Hull diamond
  const hw = hull.id === 'clipper' ? 18 : 15;
  const hl = hull.id === 'skiff' ? 28 : 25;
  ctx.fillStyle = paper.hull;
  ctx.strokeStyle = '#1d2350';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(0, -hl);
  ctx.lineTo(hw, 2);
  ctx.lineTo(hw * 0.65, hl * 0.85);
  ctx.lineTo(-hw * 0.65, hl * 0.85);
  ctx.lineTo(-hw, 2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Inner deck recess
  ctx.fillStyle = paper.trim + '33';
  ctx.beginPath();
  ctx.moveTo(0, -hl * 0.65);
  ctx.lineTo(hw * 0.58, 2);
  ctx.lineTo(0, hl * 0.55);
  ctx.lineTo(-hw * 0.58, 2);
  ctx.closePath();
  ctx.fill();

  // Billowing paper sail (puffs forward when blown!)
  const billow = puffing ? -8 : -2;
  ctx.fillStyle = paper.sail;
  ctx.strokeStyle = '#1d2350';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-hw * 0.82, 4);
  ctx.quadraticCurveTo(0, -14 + billow, hw * 0.82, 4);
  ctx.quadraticCurveTo(0, 9 + billow * 0.4, -hw * 0.82, 4);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  drawEmblem(ctx, emb.id, 0, -2 + billow * 0.35, 6.5, emb.colour);

  ctx.restore();
}

export function makeBoatThumb(boat) {
  const cv = document.createElement('canvas');
  cv.width = 320;
  cv.height = 200;
  const ctx = cv.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 200);
  g.addColorStop(0, '#c2efff');
  g.addColorStop(0.62, '#e8f9ff');
  g.addColorStop(0.62, '#3cb5d9');
  g.addColorStop(1, '#2382a3');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 320, 200);
  drawBoatSide(ctx, boat, 160, 122, 1.85, 0);
  // Water ripples
  ctx.strokeStyle = '#ffffffaa';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(70, 152); ctx.quadraticCurveTo(160, 160, 250, 152);
  ctx.stroke();
  return cv.toDataURL('image/png');
}
