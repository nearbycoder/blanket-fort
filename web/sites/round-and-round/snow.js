// Paper snowflakes. A flake is { n: points, paper, cuts: [{ p: [x, y...] } | { k: punch, x, y, s, a }] }, cut from one folded wedge with its tip at 0,0 pointing up.
export const PAPERS = [
  ['Snow white', '#ffffff', '#cfe0ff'],
  ['Ice blue', '#c9f2ff', '#7fc4ee'],
  ['Gold foil', '#ffe79a', '#e0a73a', 'foil'],
  ['Rose', '#ffd0e4', '#ee8fbb'],
  ['Mint', '#d2ffe6', '#7ed6ab'],
  ['Lilac', '#e6d6ff', '#a98be6'],
  ['Silver frost', '#eef4ff', '#9cb2d4', 'foil'],
  ['Midnight star', '#3d4c9c', '#181e54', 'stars'],
  ['Aurora green', '#b6ffe0', '#58b8e8', 'foil'],
  ['Peach glow', '#ffe2cc', '#f2a486'],
  ['Sky shimmer', '#d8f4ff', '#80b4f8', 'foil'],
  ['Berry foil', '#ffbad8', '#d25ca4', 'foil'],
  ['Lavender mist', '#efe4ff', '#b2a0f2'],
  ['Copper foil', '#ffd8b2', '#cc7a4c', 'foil'],
  ['Arctic teal', '#b8fff6', '#46b0c4'],
  ['Buttercream', '#fff8d4', '#f0d284'],
  ['Starry indigo', '#5258b8', '#222268', 'stars'],
  ['Opal pearl', '#fff0fa', '#c2e8ff', 'foil'],
];

export const half = (n) => Math.PI / n / 2; // half the angle of the wedge
const EDGE = 985, TAU = Math.PI * 2;
export function wedgePath(n) { const a = half(n), p = new Path2D(), x = Math.tan(a) * EDGE; p.moveTo(0, 0); p.lineTo(-x, -EDGE); p.lineTo(x, -EDGE); p.closePath(); return p; }

export const cutPath = (q) => {
  const p = new Path2D();
  if (q.p) {
    p.moveTo(q.p[0], q.p[1]);
    for (let i = 2; i < q.p.length; i += 2) p.lineTo(q.p[i], q.p[i + 1]);
    p.closePath();
  } else {
    const m = new DOMMatrix().translate(q.x, q.y).rotate(q.a ?? 0);
    const s = new Path2D(), r = q.s;
    if (q.k === 'dot') s.arc(0, 0, r, 0, TAU);
    else if (q.k === 'diamond') { s.moveTo(0, -r * 1.3); s.lineTo(r * .8, 0); s.lineTo(0, r * 1.3); s.lineTo(-r * .8, 0); s.closePath(); }
    else if (q.k === 'star') { for (let i = 0; i < 10; i++) { const a = i * .6283, k = i % 2 ? r * .48 : r * 1.15; s[i ? 'lineTo' : 'moveTo'](Math.sin(a) * k, -Math.cos(a) * k); } s.closePath(); }
    else if (q.k === 'heart') { s.moveTo(0, r); s.bezierCurveTo(-r * 1.9, -r * .3, -r * .8, -r * 1.3, 0, -r * .45); s.bezierCurveTo(r * .8, -r * 1.3, r * 1.9, -r * .3, 0, r); }
    else if (q.k === 'tri') { s.moveTo(0, -r * 1.2); s.lineTo(r * 1.05, r * .85); s.lineTo(-r * 1.05, r * .85); s.closePath(); }
    else if (q.k === 'moon') { s.arc(0, 0, r * 1.05, .5, TAU - .5); s.arc(r * .45, 0, r * .82, TAU - .7, .7, true); s.closePath(); }
    else if (q.k === 'drop') { s.moveTo(0, -r * 1.3); s.bezierCurveTo(r * .95, -r * .1, r * .95, r * 1.05, 0, r * 1.05); s.bezierCurveTo(-r * .95, r * 1.05, -r * .95, -r * .1, 0, -r * 1.3); }
    else if (q.k === 'petal') { s.moveTo(0, -r * 1.25); s.quadraticCurveTo(r * 1.05, 0, 0, r * 1.25); s.quadraticCurveTo(-r * 1.05, 0, 0, -r * 1.25); }
    else if (q.k === 'hex') { for (let i = 0; i < 6; i++) { const a = i * TAU / 6; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } s.closePath(); }
    else if (q.k === 'cross') { const t = r * .36; s.moveTo(-t, -r); s.lineTo(t, -r); s.lineTo(t, -t); s.lineTo(r, -t); s.lineTo(r, t); s.lineTo(t, t); s.lineTo(t, r); s.lineTo(-t, r); s.lineTo(-t, t); s.lineTo(-r, t); s.lineTo(-r, -t); s.lineTo(-t, -t); s.closePath(); }
    else if (q.k === 'bell') { s.moveTo(0, -r * 1.15); s.bezierCurveTo(r * .85, -r * 1.1, r * .95, r * .3, r * 1.15, r * .75); s.lineTo(-r * 1.15, r * .75); s.bezierCurveTo(-r * .95, r * .3, -r * .85, -r * 1.1, 0, -r * 1.15); s.arc(0, r * .88, r * .28, 0, TAU); }
    else if (q.k === 'tree') { s.moveTo(0, -r * 1.25); s.lineTo(r * .75, -r * .25); s.lineTo(r * .38, -r * .25); s.lineTo(r * 1.05, r * .65); s.lineTo(r * .24, r * .65); s.lineTo(r * .24, r * 1.15); s.lineTo(-r * .24, r * 1.15); s.lineTo(-r * .24, r * .65); s.lineTo(-r * 1.05, r * .65); s.lineTo(-r * .38, -r * .25); s.lineTo(-r * .75, -r * .25); s.closePath(); }
    else if (q.k === 'clover') { for (let i = 0; i < 4; i++) { const a = i * TAU / 4; s.moveTo(Math.cos(a) * r * .48 + r * .52, Math.sin(a) * r * .48); s.arc(Math.cos(a) * r * .48, Math.sin(a) * r * .48, r * .52, 0, TAU); } }
    else if (q.k === 'bolt') { s.moveTo(r * .2, -r * 1.3); s.lineTo(-r * .8, r * .1); s.lineTo(-r * .08, r * .05); s.lineTo(-r * .32, r * 1.3); s.lineTo(r * .8, -r * .15); s.lineTo(r * .08, -r * .1); s.closePath(); }
    p.addPath(s, m);
  }
  return p;
};

export const PUNCHES = {
  snip: 'Scissors', dot: 'Hole', diamond: 'Diamond', star: 'Star', heart: 'Heart',
  tri: 'Triangle', moon: 'Moon', drop: 'Teardrop', petal: 'Petal', hex: 'Hexagon',
  cross: 'Cross', bell: 'Bell', tree: 'Pine', clover: 'Clover', bolt: 'Spark',
};

// One wedge with its holes: a square canvas 700 high with the tip in the middle of the bottom edge.
export function wedge(f, size = 700) {
  const cv = document.createElement('canvas'), w = Math.ceil(Math.tan(half(f.n)) * size * 2) + 4; cv.width = w; cv.height = size; const c = cv.getContext('2d'), k = size / 1000; c.setTransform(k, 0, 0, k, w / 2, size);
  const [, a, b, fx] = PAPERS[f.paper] ?? PAPERS[0], g = c.createLinearGradient(-200, -1000, 200, 0); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fill(wedgePath(f.n));
  if (fx === 'foil' || fx === 'stars') {
    c.save(); c.globalCompositeOperation = 'source-atop'; c.globalAlpha = fx === 'stars' ? .75 : .48; c.fillStyle = fx === 'stars' ? '#fff4b8' : '#fff';
    for (let i = 0; i < (fx === 'stars' ? 65 : 90); i++) {
      c.beginPath(); c.arc(((i * 137.5) % 560) - 280, -((i * 91.7) % 980), 2 + i % 4, 0, TAU); c.fill();
    }
    c.restore();
  }
  c.globalCompositeOperation = 'destination-out'; for (const q of f.cuts) c.fill(cutPath(q)); return cv;
}

// How a flake unfolds: supports 4, 6, 8, 10 and 12 points!
export const folds = (n) => n === 4 ? [1, 2, 4, 8] : n === 6 ? [1, 2, 4, 6, 12] : n === 8 ? [1, 2, 4, 8, 16] : n === 10 ? [1, 2, 4, 5, 10, 20] : [1, 2, 3, 6, 12, 24];

export function drawFlake(c, w, n, R, open = 99) {
  const F = folds(n), A = half(n) * 2, st = Math.min(F.length - 1, Math.floor(open)), done = F[st], more = st < F.length - 1 ? F[st + 1] - done : 0, u = open - st, k = R / w.height, one = (i) => { c.save(); c.rotate(A * i); if (i % 2) c.scale(-1, 1); c.drawImage(w, -w.width / 2 * k, -R, w.width * k, R); c.restore(); };
  for (let i = 0; i < done; i++) one(i);
  if (more && u > 0) { const over = A * (done - .5), e = u * u * (3 - 2 * u), flat = -Math.cos(e * Math.PI); c.save(); c.rotate(over); c.scale(flat, 1); c.rotate(-over); for (let i = done; i < done + more; i++) one(i); c.restore(); }
}

export const flakeImage = (f, size = 900) => { const cv = document.createElement('canvas'); cv.width = cv.height = size; const c = cv.getContext('2d'); c.translate(size / 2, size / 2); const w = wedge(f, 620); drawFlake(c, w, f.n, size / 2 - 4); c.globalCompositeOperation = 'source-atop'; const A = half(f.n) * 2; for (let i = 0; i < f.n * 2; i++) { c.save(); c.rotate(A * (i - .5)); const g = c.createLinearGradient(0, 0, 26, 0); g.addColorStop(0, i % 2 ? '#16306022' : '#ffffff66'); g.addColorStop(1, '#ffffff00'); c.fillStyle = g; c.fillRect(0, -size / 2, 26, size / 2); c.restore(); } return cv; };

// ---------- 12 Snowflake Fold Templates
function notch(n, side, y, h, depth = .72) {
  const X = (yy) => Math.tan(half(n)) * yy;
  return { p: [side * (X(y) + 42), -y, side * X(y + h * .5) * (1 - depth), -(y + h * .5), side * (X(y + h) + 42), -(y + h)].map(Math.round) };
}
function crownTip(n, mid = 985, sideY = 820) {
  const x = Math.tan(half(n)) * 1000 + 60;
  return { p: [-x, -1010, -x, -sideY, 0, -mid, x, -sideY, x, -1010].map(Math.round) };
}
function vTip(n, drop = 840) {
  const x = Math.tan(half(n)) * 1000 + 60;
  return { p: [-x, -1010, -x * .55, -1010, 0, -drop, x * .55, -1010, x, -1010, x, -1100, -x, -1100].map(Math.round) };
}

export const TEMPLATES = [
  ['Classic Star', () => ({ n: 6, paper: 0, cuts: [notch(6, -1, 180, 120, .85), notch(6, 1, 240, 120, .85), notch(6, -1, 430, 150, .82), notch(6, 1, 500, 140, .8), { k: 'star', x: 0, y: -360, s: 44, a: 0 }, { k: 'diamond', x: 0, y: -690, s: 56, a: 0 }, crownTip(6, 985, 810)] })],
  ['Lace Fern', () => ({ n: 6, paper: 1, cuts: [notch(6, -1, 160, 90, .8), notch(6, 1, 160, 90, .8), notch(6, -1, 320, 100, .9), notch(6, 1, 320, 100, .9), notch(6, -1, 490, 110, .88), notch(6, 1, 490, 110, .88), notch(6, -1, 670, 110, .85), notch(6, 1, 670, 110, .85), { k: 'drop', x: 0, y: -760, s: 46, a: 0 }, crownTip(6, 985, 840)] })],
  ['Hearts Ring', () => ({ n: 6, paper: 3, cuts: [notch(6, -1, 210, 110, .72), notch(6, 1, 210, 110, .72), { k: 'heart', x: 0, y: -420, s: 54, a: 0 }, { k: 'heart', x: 0, y: -660, s: 66, a: 0 }, notch(6, -1, 560, 120, .78), notch(6, 1, 560, 120, .78), vTip(6, 850)] })],
  ['Pine Forest', () => ({ n: 6, paper: 4, cuts: [notch(6, -1, 180, 120, .82), notch(6, 1, 220, 120, .82), { k: 'tree', x: 0, y: -480, s: 62, a: 0 }, { k: 'star', x: 0, y: -710, s: 48, a: 0 }, notch(6, -1, 620, 130, .75), notch(6, 1, 620, 130, .75), crownTip(6, 985, 800)] })],
  ['Royal Crown', () => ({ n: 8, paper: 2, cuts: [notch(8, -1, 180, 110, .8), notch(8, 1, 310, 110, .8), { k: 'diamond', x: 0, y: -440, s: 48, a: 0 }, { k: 'cross', x: 0, y: -650, s: 52, a: 0 }, notch(8, -1, 560, 120, .75), notch(8, 1, 690, 110, .78), crownTip(8, 985, 830)] })],
  ['Crystal Lace', () => ({ n: 6, paper: 6, cuts: [{ k: 'hex', x: 0, y: -320, s: 42, a: 0 }, notch(6, -1, 260, 110, .78), notch(6, 1, 260, 110, .78), { k: 'hex', x: 0, y: -560, s: 60, a: 0 }, notch(6, -1, 500, 120, .82), notch(6, 1, 500, 120, .82), { k: 'diamond', x: 0, y: -780, s: 48, a: 0 }, crownTip(6, 985, 820)] })],
  ['Frost Petals', () => ({ n: 8, paper: 8, cuts: [{ k: 'petal', x: 0, y: -340, s: 46, a: 0 }, notch(8, -1, 280, 120, .76), notch(8, 1, 280, 120, .76), { k: 'petal', x: 0, y: -600, s: 58, a: 0 }, notch(8, -1, 580, 130, .76), notch(8, 1, 580, 130, .76), vTip(8, 860)] })],
  ['Moonlit Flake', () => ({ n: 6, paper: 7, cuts: [{ k: 'moon', x: 0, y: -400, s: 54, a: 0 }, { k: 'star', x: 0, y: -640, s: 58, a: 0 }, notch(6, -1, 220, 110, .8), notch(6, 1, 460, 130, .8), notch(6, -1, 680, 120, .78), crownTip(6, 985, 820)] })],
  ['Diamond Web', () => ({ n: 8, paper: 10, cuts: [notch(8, -1, 200, 100, .85), notch(8, 1, 200, 100, .85), { k: 'diamond', x: 0, y: -380, s: 42, a: 0 }, notch(8, -1, 420, 110, .85), notch(8, 1, 420, 110, .85), { k: 'diamond', x: 0, y: -620, s: 52, a: 0 }, notch(8, -1, 660, 110, .8), notch(8, 1, 660, 110, .8), crownTip(8, 985, 820)] })],
  ['Four-Leaf Clover', () => ({ n: 4, paper: 14, cuts: [{ k: 'clover', x: 0, y: -360, s: 56, a: 0 }, notch(4, -1, 240, 130, .75), notch(4, 1, 240, 130, .75), { k: 'heart', x: 0, y: -600, s: 66, a: 0 }, notch(4, -1, 540, 140, .75), notch(4, 1, 540, 140, .75), { k: 'dot', x: 0, y: -790, s: 44, a: 0 }, vTip(4, 830)] })],
  ['Ten-Point Star', () => ({ n: 10, paper: 16, cuts: [notch(10, -1, 220, 110, .78), notch(10, 1, 340, 110, .78), { k: 'star', x: 0, y: -520, s: 44, a: 0 }, notch(10, -1, 520, 120, .8), notch(10, 1, 660, 110, .8), { k: 'dot', x: 0, y: -740, s: 36, a: 0 }, crownTip(10, 985, 820)] })],
  ['Twelve-Point Lace', () => ({ n: 12, paper: 17, cuts: [notch(12, -1, 240, 100, .76), notch(12, 1, 350, 100, .76), notch(12, -1, 480, 110, .78), notch(12, 1, 600, 110, .78), { k: 'diamond', x: 0, y: -690, s: 34, a: 0 }, { k: 'bell', x: 0, y: -480, s: 32, a: 0 }, crownTip(12, 985, 840)] })],
];

const ALL_PUNCHES = Object.keys(PUNCHES).filter((k) => k !== 'snip');
export function surpriseFlake(rnd, pick) {
  if (Math.random() < .35) {
    const f = pick(TEMPLATES)[1]();
    f.paper = Math.floor(rnd(0, PAPERS.length));
    return f;
  }
  const n = pick([4, 6, 6, 6, 8, 8, 10, 12]), a = half(n), cuts = [], X = (y) => Math.tan(a) * y; let y = rnd(120, 200);
  while (y < 900) {
    const h = rnd(70, 150), side = pick([-1, 1, 0]);
    if (side) {
      const x = X(y), d = rnd(.7, 1.5);
      cuts.push({ p: pick([[side * (x + 40), -y, side * x * (1 - d), -(y + h * rnd(.3, .8)), side * (X(y + h) + 40), -(y + h)], [side * (x + 40), -y, side * x * (1 - d * .6), -(y + h * .1), side * x * (1 - d), -(y + h * .5), side * x * (1 - d * .6), -(y + h * .9), side * (X(y + h) + 40), -(y + h)]]).map(Math.round) });
      if (Math.random() < .6) cuts.push({ p: [-side * (X(y + 20) + 40), -(y + 20), -side * X(y + h * .5) * .45, -(y + h * .5), -side * (X(y + h * .8) + 40), -(y + h * .8)].map(Math.round) });
    } else {
      cuts.push({ k: pick(ALL_PUNCHES), x: 0, y: Math.round(-y - h / 2), s: Math.round(Math.min(58, X(y) * .55)), a: 0 });
    }
    y += h + rnd(18, 46);
  }
  const x = X(1000) + 60;
  cuts.push({ p: pick([[-x, -1010, -x, -rnd(800, 880), 0, -985, x, -rnd(800, 880), x, -1010], [-x, -1010, -x * .5, -1010, 0, -rnd(820, 880), x * .5, -1010, x, -1010, x, -1100, -x, -1100], [0, -1000, -x, -rnd(760, 860), -x, -1100, 0, -1100]]).map(Math.round) });
  return { n, paper: Math.floor(rnd(0, PAPERS.length)), cuts };
}
