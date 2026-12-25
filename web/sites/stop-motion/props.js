// Everything that can stand on the set. A thing is { i: which one, k: kind, x, y, a: turn, s: size, w: squash, f: 1 or -1, c: colour, e: face, p: pose, t: words }.
import { makeMoreProps } from './props-more.js';
export const W = 640, H = 400;
export const COLOURS = [
  '#ff6b5e', '#ff9d3c', '#ffd23f', '#6fd06a', '#2fb8a0', '#4aa8f0', '#7a6cf0', '#f07ac0', '#a8704a', '#fff6e4', '#39335c',
  '#e03c52', '#ff7a98', '#ffb8d4', '#c8d0e4', '#8f98b8', '#465480', '#242240', '#86e8d4', '#4cd4ff', '#3a7ce0', '#a85cf0',
  '#d8a4ff', '#a8e858', '#3c9a58', '#ffe88a', '#f2b872', '#d47c48', '#8a4c32', '#6a3228', '#ff8252', '#f2e4c8', '#b4e4ff',
];
export const FACES = [
  'Awake', 'Blink', 'Happy', 'Ooh', 'Sad', 'Looking left', 'Looking right', 'Cheeky',
  'Sleepy', 'Wink', 'Starry', 'Grumpy', 'Silly', 'Gasp', 'Smug', 'Shy',
  'Dizzy', 'Heart eyes', 'Laughing', 'Whistling', 'Curious', 'Proud', 'Shocked', 'Peaceful',
];
const INK = '#241c40', TAU = Math.PI * 2;
const isDark = (hex) => { const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16); return r * .299 + g * .587 + b * .114 < 120; };
const mix = (a, b, k) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
export const dark = (c, k = .3) => mix(c, '#241040', k), light = (c, k = .4) => mix(c, '#ffffff', k);
const lift = (c, on = true) => { c.shadowColor = on ? '#1a083066' : 'transparent'; c.shadowBlur = on ? 7 * lift.k : 0; c.shadowOffsetX = on ? 2 * lift.k : 0; c.shadowOffsetY = on ? 4 * lift.k : 0; }; lift.k = 1;
export const setScale = (k) => { lift.k = k; };
// One lump of clay (or card, when flat): a shape, its light side, its shady side and a thumbprint or two
function lump(c, col, path, box, flat = false) {
  c.beginPath(); path(); lift(c); c.fillStyle = col; c.fill(); lift(c, false); if (!box) return;
  const [x, y, w, h] = box; c.save(); c.clip();
  if (flat) { c.fillStyle = '#ffffff30'; c.fillRect(x, y, w, 3); c.strokeStyle = '#00000012'; c.lineWidth = 1; c.beginPath(); for (let i = 1; i < 6; i++) { c.moveTo(x, y + h * i / 6); c.lineTo(x + w, y + h * i / 6 - 3); } c.stroke(); } else {
    const g = c.createRadialGradient(x + w * .32, y + h * .25, 1, x + w * .45, y + h * .45, Math.max(w, h) * .78); g.addColorStop(0, '#ffffff70'); g.addColorStop(.45, '#ffffff00'); g.addColorStop(1, '#20063066'); c.fillStyle = g; c.fillRect(x, y, w, h);
    c.strokeStyle = '#00000014'; c.lineWidth = 1.2; for (let i = 0; i < 3; i++) { c.beginPath(); c.ellipse(x + w * .68, y + h * .66, w * .05 * (i + 1), h * .04 * (i + 1), .5, 3.4, 6); c.stroke(); }
  } c.restore();
}
const ball = (c, col, x, y, r, r2 = r) => lump(c, col, () => c.ellipse(x, y, r, r2, 0, 0, TAU), [x - r, y - r2, r * 2, r2 * 2]);
const slab = (c, col, x, y, w, h, r = 6) => lump(c, col, () => c.roundRect(x, y, w, h, r), [x, y, w, h]);
const poly = (c, col, pts, flat) => { const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), x = Math.min(...xs), y = Math.min(...ys); lump(c, col, () => { pts.forEach((p, i) => c[i ? 'lineTo' : 'moveTo'](...p)); c.closePath(); }, [x, y, Math.max(...xs) - x, Math.max(...ys) - y], flat); };
const line = (c, col, w, ...pts) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.beginPath(); pts.forEach((p, i) => c[i ? 'lineTo' : 'moveTo'](...p)); c.stroke(); };
const dot = (c, col, x, y, r) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); };
export function face(c, x, y, g, e = 0, r = 5) { // g: half the gap between the eyes
  const at = e === 5 ? -r * .5 : e === 6 ? r * .5 : e === 20 ? r * .4 : 0; c.lineCap = 'round';
  for (const s of [-1, 1]) {
    const X = x + s * g;
    if (e === 1 || e === 23) { c.strokeStyle = INK; c.lineWidth = r * .55; c.beginPath(); c.arc(X, y - r * .4, r, .3, Math.PI - .3); c.stroke(); }
    else if (e === 2 || e === 18 || e === 21) { c.strokeStyle = INK; c.lineWidth = r * .6; c.beginPath(); c.arc(X, y + r * .5, r, Math.PI + .3, -.3); c.stroke(); }
    else if (e === 8) { dot(c, '#fff', X, y, r * 1.3); dot(c, INK, X, y + r * .25, r * .75); c.fillStyle = '#00000022'; c.fillRect(X - r * 1.4, y - r * 1.4, r * 2.8, r * 1.25); line(c, INK, r * .45, [X - r * 1.3, y - r * .2], [X + r * 1.3, y - r * .2]); }
    else if (e === 9 && s > 0) { c.strokeStyle = INK; c.lineWidth = r * .58; c.beginPath(); c.arc(X, y + r * .3, r, Math.PI + .3, -.3); c.stroke(); }
    else if (e === 10) { c.fillStyle = '#ffd23f'; c.beginPath(); for (let i = 0; i < 10; i++) { const a = i * .6283, q = i % 2 ? r * .6 : r * 1.35; c[i ? 'lineTo' : 'moveTo'](X + Math.sin(a) * q, y - Math.cos(a) * q); } c.closePath(); c.fill(); }
    else if (e === 16) { c.strokeStyle = INK; c.lineWidth = r * .42; c.beginPath(); for (let i = 0; i < 18; i++) { const a = i * .55, q = i * r * .07; c[i ? 'lineTo' : 'moveTo'](X + Math.cos(a) * q, y + Math.sin(a) * q); } c.stroke(); }
    else if (e === 17) { c.fillStyle = '#ff527a'; c.beginPath(); c.moveTo(X, y + r * 1.1); c.bezierCurveTo(X - r * 1.8, y - r * .3, X - r * .8, y - r * 1.4, X, y - r * .4); c.bezierCurveTo(X + r * .8, y - r * 1.4, X + r * 1.8, y - r * .3, X, y + r * 1.1); c.fill(); }
    else {
      const er = e === 13 || e === 22 ? 1.55 : 1.35;
      dot(c, '#fff', X, y, r * er);
      dot(c, INK, X + at + (e === 12 ? s * -r * .45 : 0), y + (e === 4 ? r * .3 : e === 14 ? -r * .25 : 0), r * (e === 3 || e === 13 || e === 22 ? .55 : .85));
      dot(c, '#fff', X + at + r * .3, y - r * .3, r * .28);
      if (e === 4) line(c, INK, r * .45, [X - s * r * 1.2, y - r * 2.1], [X + s * r, y - r * 1.5]);
      if (e === 11) line(c, INK, r * .55, [X - s * r * 1.2, y - r * 1.3], [X + s * r * 1.1, y - r * 2.2]);
      if (e === 14) line(c, INK, r * .45, [X - r * 1.3, y - r * .7], [X + r * 1.3, y - r * .7]);
      if (e === 20 && s > 0) line(c, INK, r * .45, [X - r, y - r * 2.1], [X + r, y - r * 2.4]);
    }
  }
  const m = y + r * 2.6; c.strokeStyle = INK; c.lineWidth = r * .5;
  if (e === 3 || e === 13 || e === 22) { c.fillStyle = '#7a2040'; c.beginPath(); c.ellipse(x, m, r * (e === 22 ? 1.1 : .8), r * (e === 13 || e === 22 ? 1.45 : 1.1), 0, 0, TAU); c.fill(); }
  else if (e === 4 || e === 11) { c.beginPath(); c.arc(x, m + r * 1.1, r * 1.1, Math.PI + .5, -.5); c.stroke(); }
  else if (e === 2 || e === 7 || e === 12 || e === 18) { c.fillStyle = '#7a2040'; c.beginPath(); c.arc(x, m - r * .5, r * (e === 18 ? 1.6 : 1.3), 0, Math.PI); c.fill(); if (e === 7 || e === 12) { c.fillStyle = '#ff8fa8'; c.beginPath(); c.ellipse(x + r * .4, m + r * .8, r * .6, r * .9, 0, 0, TAU); c.fill(); } }
  else if (e === 8 || e === 20) { line(c, INK, r * .48, [x - r * .9, m], [x + r * .9, m - (e === 20 ? r * .25 : 0)]); }
  else if (e === 14 || e === 21) { c.beginPath(); c.arc(x + r * .25, m - r * .8, r * 1.1, .6, Math.PI - .2); c.stroke(); }
  else if (e === 15) { c.beginPath(); c.arc(x, m - r * .7, r * .7, .5, Math.PI - .5); c.stroke(); }
  else if (e === 16) { line(c, INK, r * .45, [x - r * 1.2, m], [x - r * .4, m - r * .5], [x + r * .4, m + r * .5], [x + r * 1.2, m]); }
  else if (e === 19) { c.beginPath(); c.arc(x, m, r * .55, 0, TAU); c.stroke(); }
  else { c.beginPath(); c.arc(x, m - r * .9, r * 1.1, .4, Math.PI - .4); c.stroke(); }
  c.globalAlpha = e === 15 ? .65 : .35; dot(c, '#ff5f7a', x - g - r * 1.3, y + r * 1.8, r * (e === 15 ? 1.15 : .8)); dot(c, '#ff5f7a', x + g + r * 1.3, y + r * 1.8, r * (e === 15 ? 1.15 : .8)); c.globalAlpha = 1;
}

// ---------- people you can bend. p = [head tilt, left hand x,y, right hand x,y, left foot x,y, right foot x,y]
export const STAND = [0, -34, 18, 34, 18, -14, 62, 14, 62];
export const JOINTS = [[-17, -14, 24], [17, -14, 24], [-10, 22, 21], [10, 22, 21]]; // shoulders and hips, and how long half a limb is
export function reach(n, x, y) { const [jx, jy, l] = JOINTS[n], dx = x - jx, dy = y - jy, d = Math.hypot(dx, dy) || 1, m = Math.min(1, (l * 2 - .5) / d); return [jx + dx * m, jy + dy * m]; }
function elbow(n, x, y) { const [jx, jy, l] = JOINTS[n], dx = x - jx, dy = y - jy, d = Math.max(1, Math.hypot(dx, dy)), h = Math.sqrt(Math.max(0, l * l - d * d / 4)), s = n % 2 ? 1 : -1; let nx = -dy / d, ny = dx / d; if (n < 2 ? ny < 0 : nx * s < 0) { nx = -nx; ny = -ny; } return [jx + dx / 2 + nx * h, jy + dy / 2 + ny * h]; }
const limb = (c, col, n, x, y, w, end) => { const j = JOINTS[n], e = elbow(n, x, y), go = () => { c.beginPath(); c.moveTo(j[0], j[1]); c.quadraticCurveTo(e[0] * 1.1 - (j[0] + x) * .05, e[1] * 1.1 - (j[1] + y) * .05, x, y); }; c.lineCap = 'round'; lift(c); c.strokeStyle = col; c.lineWidth = w; go(); c.stroke(); lift(c, false); c.strokeStyle = '#ffffff38'; c.lineWidth = w * .3; c.save(); c.translate(-w * .16, -w * .16); go(); c.stroke(); c.restore(); if (n > 1) ball(c, end, x + (n === 2 ? -3 : 3), y + 1, w * .85, w * .55); else ball(c, end, x, y, w * .66); };
function person(c, o, look) {
  const p = o.p ?? STAND, col = COLOURS[o.c], d = dark(col, .22), w = look.w ?? 11;
  look.back?.(c, col); limb(c, d, 2, p[5], p[6], w, look.shoe ?? dark(col, .5)); limb(c, d, 3, p[7], p[8], w, look.shoe ?? dark(col, .5));
  look.body(c, col); limb(c, d, 0, p[1], p[2], w * .9, look.hand ?? light(col, .3)); limb(c, d, 1, p[3], p[4], w * .9, look.hand ?? light(col, .3));
  c.save(); c.translate(0, -24); c.rotate(p[0]); look.head(c, col, o.e); c.restore();
}
const LOOKS = {
  dough: { body: (c, col) => lump(c, col, () => { c.moveTo(-15, -22); c.quadraticCurveTo(-28, 26, -14, 31); c.quadraticCurveTo(0, 36, 14, 31); c.quadraticCurveTo(28, 26, 15, -22); c.closePath(); }, [-24, -22, 48, 56]), head: (c, col, e) => { ball(c, col, 0, -20, 24, 22); lump(c, dark(col, .15), () => { c.moveTo(-4, -40); c.quadraticCurveTo(-10, -56, 4, -54); c.quadraticCurveTo(-1, -48, 5, -40); }, [-8, -56, 16, 18]); face(c, 0, -23, 9, e, 4.6); } },
  robot: { w: 9, shoe: '#5b5f7d', hand: '#c9cede', body: (c, col) => { slab(c, col, -22, -20, 44, 48, 8); slab(c, '#2b2f55', -13, -10, 26, 16, 4); for (const [i, q] of ['#ff6b5e', '#ffd23f', '#6fd06a'].entries()) dot(c, q, -8 + i * 8, -2, 2.8); slab(c, light(col), -14, 12, 28, 8, 3); }, head: (c, col, e) => { line(c, '#8f95b3', 3, [0, -40], [0, -52]); ball(c, '#ff6b5e', 0, -54, 4.5); slab(c, light(col, .25), -25, -42, 50, 36, 9); slab(c, '#8f95b3', -30, -30, 6, 13, 3); slab(c, '#8f95b3', 24, -30, 6, 13, 3); face(c, 0, -28, 11, e, 5); } },
  teddy: { w: 14, hand: '#ffe2bd', body: (c, col) => { ball(c, col, 0, 4, 24, 28); ball(c, '#ffe2bd', 0, 8, 14, 17); line(c, dark(col, .4), 1.5, [0, -8], [0, 22]); }, head: (c, col, e) => { for (const s of [-1, 1]) { ball(c, col, s * 18, -38, 9); ball(c, '#ffe2bd', s * 18, -37, 5); } ball(c, col, 0, -20, 25, 23); ball(c, '#ffe2bd', 0, -12, 12, 9); face(c, 0, -25, 10, e, 4.4); dot(c, INK, 0, -16, 3); } },
  frog: { w: 9, shoe: '#ffb03a', hand: '#ffb03a', body: (c, col) => { ball(c, col, 0, 6, 22, 26); ball(c, light(col, .6), 0, 11, 14, 18); }, head: (c, col, e) => { for (const s of [-1, 1]) ball(c, col, s * 14, -34, 10); ball(c, col, 0, -18, 29, 18); face(c, 0, -34, 14, e === 0 ? 0 : e, 5.2); line(c, INK, 2, [-16, -14], [-6, -9], [6, -9], [16, -14]); } },
};

// ---------- toys, scenery, clay and cut-outs. r is how far a finger can be from the middle and still pick it up.
export const KIT = {
  dough: { n: 'Doughy', g: 'toys', c: 4, e: 0, r: 56, bend: true }, robot: { n: 'Bolts', g: 'toys', c: 5, e: 0, r: 56, bend: true }, teddy: { n: 'Teddy', g: 'toys', c: 8, e: 0, r: 56, bend: true }, frog: { n: 'Hopper', g: 'toys', c: 3, e: 0, r: 56, bend: true },
  duck: { n: 'Duck', g: 'toys', c: 2, e: 0, r: 40, d: (c, o, k) => { ball(c, k, 0, 12, 36, 22); poly(c, k, [[-30, 4], [-48, -8], [-32, 18]]); ball(c, k, 20, -16, 19); poly(c, '#ff8a2a', [[36, -18], [54, -12], [36, -7]]); ball(c, dark(k, .14), -6, 10, 17, 10); face(c, 22, -20, 7, o.e, 3.6); } },
  car: { n: 'Car', g: 'toys', c: 0, e: 0, r: 46, d: (c, o, k) => { slab(c, k, -30, -26, 52, 30, 14); slab(c, '#cfefff', -24, -20, 40, 17, 7); slab(c, k, -48, -6, 96, 26, 12); dot(c, '#fff3b0', 43, 4, 5); face(c, 6, 1, 12, o.e, 4); for (const x of [-26, 26]) { ball(c, '#332b4d', x, 21, 13); ball(c, '#d9dcec', x, 21, 6); } } },
  dino: { n: 'Dino', g: 'toys', c: 3, e: 0, r: 50, d: (c, o, k) => { for (const [x, y] of [[-34, 4], [-20, -8], [-4, -14]]) poly(c, '#ff9d3c', [[x - 7, y + 6], [x, y - 12], [x + 9, y + 4]]); lump(c, k, () => { c.moveTo(-58, 26); c.quadraticCurveTo(-34, -14, 2, -8); c.lineTo(8, -34); c.quadraticCurveTo(14, -48, 34, -44); c.quadraticCurveTo(52, -40, 48, -26); c.quadraticCurveTo(44, -18, 28, -20); c.quadraticCurveTo(34, 20, 8, 28); c.quadraticCurveTo(-20, 34, -58, 26); }, [-58, -48, 110, 80]); for (const x of [-20, 8]) slab(c, dark(k, .12), x - 7, 20, 15, 22, 6); face(c, 29, -35, 7, o.e, 3.4); } },
  rocket: { n: 'Rocket', g: 'toys', c: 9, e: 0, r: 48, d: (c, o, k) => { poly(c, '#ff6b5e', [[-14, 18], [-34, 40], [-12, 36]]); poly(c, '#ff6b5e', [[14, 18], [34, 40], [12, 36]]); lump(c, k, () => { c.moveTo(0, -52); c.quadraticCurveTo(28, -20, 16, 38); c.lineTo(-16, 38); c.quadraticCurveTo(-28, -20, 0, -52); }, [-24, -52, 48, 90]); lump(c, '#ff6b5e', () => { c.moveTo(0, -53); c.quadraticCurveTo(14, -38, 17, -24); c.lineTo(-17, -24); c.quadraticCurveTo(-14, -38, 0, -53); }, [-17, -53, 34, 30]); ball(c, '#aee6ff', 0, -4, 13); face(c, 0, -6, 5, o.e, 2.8); } },
  boat: { n: 'Boat', g: 'toys', c: 0, e: 0, r: 46, d: (c, o, k) => { line(c, '#8a5a34', 5, [0, 8], [0, -48]); poly(c, '#fff6e4', [[5, -46], [38, 2], [5, 2]]); poly(c, '#ffd23f', [[-5, -38], [-28, 2], [-5, 2]]); lump(c, k, () => { c.moveTo(-46, 8); c.lineTo(46, 8); c.quadraticCurveTo(36, 36, 16, 36); c.lineTo(-20, 36); c.quadraticCurveTo(-40, 34, -46, 8); }, [-46, 8, 92, 28]); face(c, 0, 16, 11, o.e, 3.8); } },
  fish: { n: 'Fish', g: 'toys', c: 1, e: 0, r: 40, d: (c, o, k) => { poly(c, dark(k, .15), [[-26, 0], [-50, -22], [-44, 0], [-50, 22]]); poly(c, dark(k, .15), [[-6, -18], [8, -36], [16, -16]]); ball(c, k, 0, 0, 34, 22); for (const x of [-14, -4]) { c.strokeStyle = '#fff8'; c.lineWidth = 3; c.beginPath(); c.arc(x - 8, 0, 14, -.8, .8); c.stroke(); } face(c, 17, -5, 7, o.e, 3.8); } },
  bug: { n: 'Beetle', g: 'toys', c: 0, e: 0, r: 34, d: (c, o, k) => { line(c, INK, 3, [18, -14], [26, -28]); line(c, INK, 3, [24, -10], [36, -20]); for (const x of [-16, 0, 14]) line(c, INK, 4, [x, 14], [x - 3, 26]); ball(c, '#39335c', 22, 2, 14); lump(c, k, () => { c.moveTo(-32, 16); c.arc(-6, 14, 26, Math.PI, 0); c.closePath(); }, [-32, -12, 52, 28]); for (const [x, y] of [[-18, 4], [-4, -4], [6, 7]]) dot(c, INK, x, y, 4); face(c, 25, -2, 5, o.e, 3); } },
  tree: { n: 'Tree', g: 'bits', c: 3, r: 50, d: (c, o, k) => { slab(c, '#a8704a', -8, 6, 16, 48, 5); ball(c, dark(k, .12), -20, -2, 22); ball(c, dark(k, .06), 20, -4, 22); ball(c, k, 0, -26, 28); } }, flower: { n: 'Flower', g: 'bits', c: 7, e: 2, r: 38, d: (c, o, k) => { line(c, '#3f9b57', 6, [0, 0], [2, 24], [0, 46]); lump(c, '#57b86a', () => c.ellipse(13, 30, 13, 6, -.5, 0, TAU), [0, 22, 28, 16]); for (let i = 0; i < 6; i++) ball(c, k, Math.sin(i * 1.047) * 17, -14 - Math.cos(i * 1.047) * 17, 10); ball(c, '#ffd23f', 0, -14, 14); if (o.e !== undefined) face(c, 0, -17, 5, o.e, 2.8); } },
  cloud: { n: 'Cloud', g: 'bits', c: 9, e: 2, r: 44, d: (c, o, k) => { for (const [x, y, r] of [[-30, 8, 18], [30, 8, 18], [-10, -6, 24], [14, -2, 21]]) ball(c, k, x, y, r); lump(c, k, () => c.roundRect(-38, 4, 76, 21, 11), null); face(c, 0, 3, 11, o.e, 4); } }, moon: { n: 'Moon', g: 'bits', c: 2, e: 1, r: 40, d: (c, o, k) => { ball(c, light(k, .35), 0, 0, 36); for (const [x, y, r] of [[-18, -14, 6], [20, 14, 7], [14, -20, 4]]) dot(c, '#00000016', x, y, r); face(c, 0, -2, 11, o.e, 4.6); } },
  house: { n: 'House', g: 'bits', c: 2, r: 52, d: (c, o, k) => { slab(c, k, -34, -10, 68, 58, 5); poly(c, '#e0563f', [[-46, -6], [0, -46], [46, -6]]); slab(c, '#8a5a34', -9, 18, 18, 30, 4); for (const x of [-26, 13]) slab(c, '#aee6ff', x, 2, 13, 13, 3); dot(c, '#ffd23f', 5, 34, 2); } }, mush: { n: 'Mushroom', g: 'bits', c: 0, e: 0, r: 36, d: (c, o, k) => { lump(c, '#fff0da', () => { c.moveTo(-12, -4); c.quadraticCurveTo(-20, 38, 0, 38); c.quadraticCurveTo(20, 38, 12, -4); }, [-16, -4, 32, 42]); lump(c, k, () => { c.moveTo(-36, 2); c.quadraticCurveTo(-32, -38, 0, -38); c.quadraticCurveTo(32, -38, 36, 2); c.quadraticCurveTo(0, 12, -36, 2); }, [-36, -38, 72, 46]); for (const [x, y, r] of [[-17, -12, 6], [4, -24, 7], [20, -8, 5]]) dot(c, '#fff', x, y, r); face(c, 0, 14, 6, o.e, 3); } },
  cake: { n: 'Cake', g: 'bits', c: 7, r: 38, d: (c, o, k) => { slab(c, '#ffe0a8', -32, 0, 64, 32, 6); slab(c, k, -34, -8, 68, 18, 9); for (let i = 0; i < 4; i++) ball(c, k, -24 + i * 16, 11, 7, 9); slab(c, '#4aa8f0', -3, -32, 6, 24, 2); ball(c, '#ffb03a', 0, -38, 4, 7); } }, egg: { n: 'Egg', g: 'bits', c: 9, r: 32, d: (c, o, k) => { lump(c, k, () => { c.moveTo(0, -34); c.bezierCurveTo(20, -34, 28, 0, 26, 12); c.bezierCurveTo(24, 32, -24, 32, -26, 12); c.bezierCurveTo(-28, 0, -20, -34, 0, -34); }, [-27, -34, 54, 62]); c.fillStyle = '#4aa8f088'; for (const [x, y] of [[-10, -6], [9, -14], [4, 10], [-14, 12]]) { c.beginPath(); c.arc(x, y, 3.4, 0, TAU); c.fill(); } } },
  banana: { n: 'Banana', g: 'bits', c: 2, r: 36, d: (c, o, k) => { lump(c, k, () => { c.moveTo(-34, -18); c.quadraticCurveTo(-24, 26, 30, 18); c.quadraticCurveTo(38, 14, 34, 8); c.quadraticCurveTo(-4, 8, -24, -22); c.closePath(); }, [-36, -22, 74, 46]); slab(c, '#8a5a34', -36, -26, 11, 10, 3); } }, block: { n: 'Block', g: 'bits', c: 5, r: 34, d: (c, o, k) => { slab(c, k, -26, -26, 52, 52, 7); c.strokeStyle = '#fff9'; c.lineWidth = 3; c.strokeRect(-18, -18, 36, 36); c.fillStyle = '#fff'; c.font = '30px "Bagel Fat One"'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText((o.t || 'A').slice(0, 1).toUpperCase(), 0, 2); }, words: 'A' },
  say: { n: 'Speech', g: 'bits', c: 9, r: 44, words: 'Hello!', d: (c, o, k) => { const t = o.t || 'Hello!'; c.font = '22px "Bagel Fat One"'; const w = Math.max(54, c.measureText(t).width + 30); lump(c, k, () => { c.roundRect(-w / 2, -24, w, 42, 18); c.moveTo(-16, 14); c.lineTo(-24, 36); c.lineTo(4, 17); }, null); c.fillStyle = isDark(k) ? '#fff' : INK; c.textAlign = 'center'; c.textBaseline = 'middle'; c.scale(o.f ?? 1, 1); c.fillText(t, 0, -2); } },
  clay: { n: 'Clay with a face', g: 'clay', c: 7, e: 0, r: 38, d: (c, o, k) => { lump(c, k, () => { c.moveTo(-34, 24); c.bezierCurveTo(-44, -14, -22, -36, 2, -34); c.bezierCurveTo(28, -34, 42, -10, 34, 24); c.quadraticCurveTo(0, 34, -34, 24); }, [-38, -36, 76, 66]); face(c, 0, -8, 12, o.e, 5.5); } }, lump: { n: 'Clay ball', g: 'clay', c: 0, r: 30, d: (c, o, k) => ball(c, k, 0, 0, 28) }, worm: { n: 'Clay worm', g: 'clay', c: 3, e: 0, r: 38, d: (c, o, k) => { for (let i = 0; i < 5; i++) ball(c, i % 2 ? light(k, .3) : k, -34 + i * 15, 12 - Math.sin(i * 1.3 + (o.w ?? 1) * 5) * 7, 12); ball(c, k, 34, -2, 17); face(c, 36, -6, 6, o.e, 3.6); } }, sausage: { n: 'Clay roll', g: 'clay', c: 1, r: 34, d: (c, o, k) => slab(c, k, -38, -10, 76, 20, 10) }, pancake: { n: 'Clay splat', g: 'clay', c: 6, r: 34, d: (c, o, k) => lump(c, k, () => { for (let i = 0; i <= 40; i++) { const a = i / 40 * TAU, r = 28 + Math.sin(a * 5 + 1) * 6; c.lineTo(Math.cos(a) * r * 1.3, Math.sin(a) * r * .7); } }, [-44, -24, 88, 48]) }, eye: { n: 'Googly eye', g: 'clay', c: 9, r: 26, d: (c, o, k) => { ball(c, k, 0, 0, 18); dot(c, INK, 5, 3, 9); dot(c, '#fff', 8, 0, 3); } },
  circle: { n: 'Circle', g: 'paper', c: 2, r: 34, d: (c, o, k) => lump(c, k, () => c.arc(0, 0, 32, 0, TAU), [-32, -32, 64, 64], true) }, square: { n: 'Square', g: 'paper', c: 5, r: 34, d: (c, o, k) => poly(c, k, [[-28, -28], [29, -27], [28, 28], [-29, 27]], true) }, tri: { n: 'Triangle', g: 'paper', c: 3, r: 32, d: (c, o, k) => poly(c, k, [[0, -34], [34, 26], [-34, 26]], true) }, heart: { n: 'Heart', g: 'paper', c: 0, r: 34, d: (c, o, k) => lump(c, k, () => { c.moveTo(0, 32); c.bezierCurveTo(-60, -10, -26, -44, 0, -16); c.bezierCurveTo(26, -44, 60, -10, 0, 32); }, [-42, -34, 84, 66], true) }, star: { n: 'Star', g: 'paper', c: 1, r: 34, d: (c, o, k) => poly(c, k, Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? 16 : 36; return [Math.sin(i * .6283) * r, -Math.cos(i * .6283) * r]; }), true) }, half: { n: 'Half moon', g: 'paper', c: 6, r: 32, d: (c, o, k) => lump(c, k, () => { c.arc(0, 12, 34, Math.PI, 0); c.closePath(); }, [-34, -22, 68, 34], true) }, strip: { n: 'Strip', g: 'paper', c: 7, r: 38, d: (c, o, k) => poly(c, k, [[-46, -9], [46, -8], [45, 9], [-46, 8]], true) }, leaf: { n: 'Leaf', g: 'paper', c: 3, r: 32, d: (c, o, k) => { lump(c, k, () => { c.moveTo(-36, 6); c.quadraticCurveTo(-4, -34, 36, -4); c.quadraticCurveTo(4, 30, -36, 6); }, [-36, -22, 72, 40], true); line(c, '#0002', 2, [-30, 5], [30, -3]); } }, wave: { n: 'Wave', g: 'paper', c: 5, r: 60, d: (c, o, k) => lump(c, k, () => { c.moveTo(-80, 30); for (let i = 0; i <= 32; i++) c.lineTo(-80 + i * 5, -8 - Math.abs(Math.sin(i / 32 * Math.PI * 4)) * 14); c.lineTo(80, 30); }, [-80, -24, 160, 54], true) }, bolt: { n: 'Zigzag', g: 'paper', c: 2, r: 32, d: (c, o, k) => poly(c, k, [[4, -38], [-22, 6], [-3, 4], [-10, 38], [22, -8], [2, -5]], true) },
};
const _more = makeMoreProps({ lump, ball, slab, poly, line, dot, face, dark, light, INK, TAU });
Object.assign(LOOKS, _more.LOOKS);
Object.assign(KIT, _more.KIT);
export const SHELVES = [['toys', 'Toys'], ['clay', 'Clay'], ['paper', 'Paper'], ['bits', 'Scenery']];
export function thing(c, o) { const K = KIT[o.k]; if (!K) return; c.save(); c.translate(o.x, o.y); c.rotate(o.a ?? 0); const s = o.s ?? 1, w = o.w ?? 1; c.scale(s * w * (o.f ?? 1), s / w); if (K.bend) person(c, o, LOOKS[o.k]); else K.d(c, o, COLOURS[o.c ?? K.c]); c.restore(); }
export const fresh = (k, i, x = W / 2, y = 270) => { const K = KIT[k], o = { i, k, x, y, a: 0, s: 1, w: 1, f: 1, c: K.c }; if (K.e !== undefined) o.e = K.e; if (K.bend) { o.p = [...STAND]; o.y -= 10; } if (K.words) o.t = K.words; return o; };
