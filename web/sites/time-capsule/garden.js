// The garden: 6 magical garden spots, Northern & Southern Hemisphere seasons, 20 tin colours, 18 patterns, 18 stickers!
import { calm, clamp } from '/shared/fort.js';
import { picture, stamp } from '/shared/scenery.js';
import { bunny } from '/shared/art.js';

export const E = (c, f, x, y, r, q = r, a = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, r), Math.max(0, q), a, 0, 7); c.fill(); };
export const box = (c, f, x, y, w, h, r = 6) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
export const line = (c, col, w, ...p) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.beginPath(); p.forEach((q, i) => (i ? q.length > 2 ? c.quadraticCurveTo(...q) : c.lineTo(...q) : c.moveTo(...q))); c.stroke(); };
export const mix = (i, k = 0) => { const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); };
export function star(c, x, y, r, col = '#ffd23f', a = 0) { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = col; c.beginPath(); for (let i = 0; i < 10; i++) { const q = i * .6283, R = i % 2 ? r * .46 : r; c.lineTo(Math.sin(q) * R, -Math.cos(q) * R); } c.fill(); c.restore(); }

const LATER = picture(bunny({ fluff: '#b8a8e8', ears: 'flop', wears: 'scarf' }), 200);
export const later = (c, x, y, s, t, { arm = 0, tilt = 0 } = {}) => {
  c.save(); c.translate(x, y); c.rotate(tilt); c.scale(s, s);
  E(c, '#8a78c8', -13, -4, 13, 7); E(c, '#8a78c8', 13, -4, 13, 7); E(c, '#b8a8e8', 0, -26, 23, 26); E(c, '#e8e0ff', 0, -21, 14, 17);
  line(c, '#b8a8e8', 11, [-18, -36], [-28, -26 - arm * 26]); line(c, '#b8a8e8', 11, [18, -36], [28, -26 - arm * 26]);
  stamp(c, LATER, 0, -72 + Math.sin(t * 2) * 1.5, 86); c.restore();
};

export const GARDEN_THEMES = {
  orchard: 'Old Oak Garden',
  beach: 'Secret Cove',
  meadow: 'Wildflower Meadow',
  bamboo: 'Bamboo Sanctuary',
  starlight: 'Moonlit Glade',
  alpine: 'Mountain Cabin',
};

const now = () => new Date();
const MONTH_SEASONS = ['winter', 'winter', 'spring', 'spring', 'spring', 'summer', 'summer', 'summer', 'autumn', 'autumn', 'autumn', 'winter'];
export const season = (d = now(), south = false) => MONTH_SEASONS[(d.getMonth() + (south ? 6 : 0)) % 12];
export const turf = (south = false, theme = 'orchard') => (theme === 'beach' ? '#f2dfa0' : theme === 'starlight' ? '#3a6278' : GRASS[season(now(), south)][0]);
export const light = (d = now()) => { const h = d.getHours() + d.getMinutes() / 60; return h < 5.5 || h >= 21 ? 'night' : h < 8 ? 'dawn' : h < 17 ? 'day' : 'dusk'; };

const SKY = { night: ['#1a1a4e', '#5a4a9a'], dawn: ['#9a9ae8', '#ffd8c0'], day: ['#8fc4f8', '#e8ecff'], dusk: ['#6a5acd', '#ffb08a'] };
const LEAF = { spring: ['#a8d878', '#8cc868', '#ffd0e4'], summer: ['#5fae5a', '#4a9a52', '#7cc46a'], autumn: ['#f0933a', '#e06a2e', '#ffc04a'], winter: ['#e8f0ff', '#d0dcf4', '#ffffff'] };
const GRASS = { spring: ['#a4d878', '#6cb25a'], summer: ['#84c864', '#4a9a4e'], autumn: ['#c8b45a', '#8a9a48'], winter: ['#eef4ff', '#b8c8e8'] };

export const spots = (w, h) => Array.from({ length: 8 }, (_, i) => { const r = i > 3 ? 1 : 0, j = i % 4; return [w * (w < 700 ? .13 + j * .245 : (r ? .19 : .09) + j * .235), h * (w < 700 ? (r ? .79 : .655) : r ? .84 : .7)]; });
export const treeAt = (w) => (w < 700 ? w * .7 : w * .68);

export function backdrop(w, h, se, li, theme = 'orchard') {
  const d = Math.min(2, devicePixelRatio || 1), v = document.createElement('canvas');
  v.width = w * d; v.height = h * d;
  const c = v.getContext('2d'), B = h * .56, S = theme === 'starlight' ? ['#151544', '#4a3a8a'] : SKY[li];
  const z = Math.min(w / 900, h / 740, 1.3) * (w < 700 ? 1.55 : 1), dark = li === 'night' || theme === 'starlight';
  let G = c.createLinearGradient(0, 0, 0, B); G.addColorStop(0, S[0]); G.addColorStop(1, S[1]); c.fillStyle = G; c.fillRect(0, 0, w, h);

  const sx = w * .2, sy = li === 'day' ? h * .15 : h * .2;
  if (dark) {
    for (let i = 0; i < 75; i++) star(c, mix(i) * w, mix(i, 1) * B * .86, 1.5 + i % 4, '#ffffffbb', i);
    E(c, '#fff4d0', sx, sy, 34); E(c, S[0], sx + 14, sy - 8, 29);
  } else {
    for (const [r, a] of [[110, '18'], [76, '28'], [50, '50']]) E(c, '#fff6c8' + a, sx, sy, r);
    E(c, '#ffe89a', sx, sy, 34);
  }

  const hill = (y, a, f, f2) => { c.fillStyle = a; c.beginPath(); c.moveTo(0, h); for (let x = 0; x <= w + 20; x += 20) c.lineTo(x, y + Math.sin(x * f / w + f2) * h * .035 + Math.sin(x * f * 2.3 / w) * h * .012); c.lineTo(w, h); c.fill(); };

  if (theme === 'beach') {
    c.fillStyle = dark ? '#1a3f6a' : '#2f98d8'; c.fillRect(0, B - h * .12, w, h * .16);
    c.strokeStyle = '#ffffff77'; c.lineWidth = 3;
    for (let wy = B - h * .09; wy < B; wy += 16) { c.beginPath(); for (let x = 0; x <= w; x += 40) { c.moveTo(x, wy); c.quadraticCurveTo(x + 14, wy - 4, x + 28, wy); } c.stroke(); }
    // Sailboat in the cove
    const bx = w * .45, by = B - h * .06;
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(bx, by); c.lineTo(bx, by - 36); c.lineTo(bx + 24, by); c.fill();
    c.fillStyle = '#e4572e'; c.beginPath(); c.moveTo(bx - 16, by); c.lineTo(bx + 28, by); c.lineTo(bx + 18, by + 10); c.lineTo(bx - 8, by + 10); c.fill();
  } else if (theme === 'alpine') {
    for (let i = 0; i < 6; i++) {
      const mx = w * (i / 5), mh = h * (.22 + (i % 3) * .06);
      c.fillStyle = dark ? '#36446a' : '#7a8ec0';
      c.beginPath(); c.moveTo(mx - 170, B + 10); c.lineTo(mx, B - mh); c.lineTo(mx + 170, B + 10); c.fill();
      c.fillStyle = '#fff';
      c.beginPath(); c.moveTo(mx - 48, B - mh + 42); c.lineTo(mx, B - mh); c.lineTo(mx + 48, B - mh + 42); c.lineTo(mx, B - mh + 28); c.fill();
    }
  } else {
    hill(B - h * .1, dark ? '#3f3a80' : '#b0a8e4', 7, 1);
    hill(B - h * .055, dark ? '#38407a' : '#98b4d4', 9, 3);
    for (let i = 0; i < w / 44; i++) {
      const x = i * 46 + (i * 31 % 20), y = B - h * .035 + Math.sin(i) * 5;
      E(c, dark ? '#2f4a6a' : se === 'winter' ? '#c4d0ea' : se === 'autumn' ? '#c89a5a' : '#7ab07a', x, y, 27, 22);
    }
  }

  const g = theme === 'beach' ? (se === 'winter' ? ['#eef4ff', '#d0dcf0'] : ['#f6e4a8', '#e0be78'])
    : theme === 'starlight' ? ['#3a5e78', '#253c58']
    : theme === 'bamboo' ? ['#8ad070', '#509a52']
    : GRASS[se];
  G = c.createLinearGradient(0, B, 0, h); G.addColorStop(0, g[0]); G.addColorStop(1, g[1]); c.fillStyle = G;
  c.beginPath(); c.moveTo(0, B + 8); c.quadraticCurveTo(w * .5, B - h * .03, w, B + 12); c.lineTo(w, h); c.lineTo(0, h); c.fill();

  // Left-side landmark per magical garden theme!
  c.save(); c.translate(w < 700 ? w * .17 : w * .15, B + 22); c.scale(z, z); E(c, '#0002', 0, 4, 84, 12);
  if (theme === 'beach') {
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-34, 4); c.lineTo(-22, -118); c.lineTo(22, -118); c.lineTo(34, 4); c.fill();
    c.fillStyle = '#e4572e'; c.fillRect(-30, -34, 60, 18); c.fillRect(-25, -82, 50, 18);
    box(c, '#ffe88a', -22, -142, 44, 24, 5);
    c.fillStyle = '#e4572e'; c.beginPath(); c.moveTo(-30, -142); c.lineTo(0, -166); c.lineTo(30, -142); c.fill();
  } else if (theme === 'meadow') {
    c.fillStyle = '#fff3d6'; c.beginPath(); c.moveTo(-40, 4); c.lineTo(-26, -104); c.lineTo(26, -104); c.lineTo(40, 4); c.fill();
    c.fillStyle = '#d45a48'; c.beginPath(); c.arc(0, -104, 30, Math.PI, 0); c.fill();
    box(c, '#6a4630', -12, -40, 24, 44, 5);
    c.save(); c.translate(0, -94); c.rotate(.35);
    for (let i = 0; i < 4; i++) { c.rotate(Math.PI / 2); line(c, '#8a5a34', 5, [0, 0], [0, -64]); box(c, '#ffd66b', 4, -60, 16, 40, 4); }
    c.restore();
  } else if (theme === 'bamboo') {
    for (const bx of [-54, -36, -18, 22, 40]) {
      line(c, '#4fae5a', 10, [bx, 4], [bx + 3, -126]);
      for (let sy = -24; sy > -120; sy -= 28) line(c, '#8ee08a', 2, [bx - 4, sy], [bx + 5, sy]);
    }
    box(c, '#e8745a', -14, -70, 28, 36, 10); E(c, '#ffe89a', 0, -52, 8, 11);
    line(c, '#5a3a24', 3, [0, -70], [0, -96]);
  } else if (theme === 'starlight') {
    E(c, '#7ad8ff66', 10, 0, 74, 18); E(c, '#c8f4ff99', 10, -2, 52, 11);
    for (const [mx, my, r] of [[-46, -42, 34], [42, -26, 24]]) {
      box(c, '#fff3dc', mx - r * .3, my, r * .6, -my + 4, 6);
      c.fillStyle = '#9a6be0'; c.beginPath(); c.arc(mx, my + 4, r, Math.PI, 0); c.fill();
      E(c, '#fff6b0', mx - r * .35, my - r * .35, 5); E(c, '#fff6b0', mx + r * .3, my - r * .45, 4);
    }
  } else if (theme === 'alpine') {
    box(c, '#a86e42', -64, -84, 128, 88, 6);
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-82, -78); c.lineTo(0, -134); c.lineTo(82, -78); c.fill();
    box(c, '#5a3420', -18, -54, 36, 58, 5);
    box(c, '#ffe08a', 28, -60, 26, 24, 4);
  } else {
    box(c, '#8a6ab8', -66, -92, 132, 96, 5); for (let i = -3; i < 4; i++) line(c, '#6a4a98', 2, [i * 19, -90], [i * 19, 2]);
    c.fillStyle = se === 'winter' ? '#f4f8ff' : '#e8745a'; c.beginPath(); c.moveTo(-84, -86); c.lineTo(0, -140); c.lineTo(84, -86); c.fill();
    box(c, '#5a3a78', -20, -64, 40, 68, 5); E(c, '#ffd66b', 12, -30, 3.5);
    box(c, dark || li === 'dusk' ? '#ffe08a' : '#cfe8ff', 32, -66, 26, 24, 4); line(c, '#5a3a78', 3, [45, -66], [45, -42]); line(c, '#5a3a78', 3, [32, -54], [58, -54]);
    line(c, '#8a5a34', 6, [-46, -4], [-54, -66]); c.fillStyle = '#c8d0e0'; c.beginPath(); c.roundRect(-55, -14, 20, 26, [3, 3, 11, 11]); c.fill();
  }
  c.restore();

  // The big old tree
  const X = treeAt(w), k = z * (w < 700 ? 1.02 : 1.12);
  c.save(); c.translate(X, B + 40); c.scale(k, k); E(c, '#0003', 0, 2, 130, 20);
  const T = dark ? '#4a3560' : '#7a5268'; c.fillStyle = T;
  c.beginPath(); c.moveTo(-86, 6); c.quadraticCurveTo(-40, -8, -36, -90); c.quadraticCurveTo(-40, -160, -96, -206); c.lineTo(-78, -222); c.quadraticCurveTo(-30, -190, -10, -176); c.quadraticCurveTo(0, -230, 16, -262); c.lineTo(34, -254); c.quadraticCurveTo(22, -210, 26, -178); c.quadraticCurveTo(60, -190, 96, -232); c.lineTo(112, -218); c.quadraticCurveTo(70, -160, 40, -128); c.quadraticCurveTo(34, -40, 90, 6); c.quadraticCurveTo(30, -10, 0, 8); c.quadraticCurveTo(-34, -8, -86, 6); c.fill();
  for (let i = 0; i < 5; i++) line(c, '#0000001c', 4, [-20 + i * 11, -20], [-26 + i * 12, -70, -18 + i * 9, -120]);
  line(c, T, 16, [-60, -190], [-130, -196, -176, -180]);
  E(c, '#3a2440', 4, -92, 17, 22); E(c, '#ffd66b', -2, -94, 3, 3.5); E(c, '#ffd66b', 10, -94, 3, 3.5);
  const L = theme === 'starlight' ? ['#6a68d8', '#8a82f0', '#c8a8ff'] : LEAF[se];
  const full = se === 'winter' ? 0 : 34;
  if (se === 'winter') {
    const twig = (x, y, a, l, wd, n) => { const X = x + Math.cos(a) * l, Y = y + Math.sin(a) * l; line(c, T, wd, [x, y], [X, Y]); if (Math.abs(Math.cos(a)) > .3) line(c, dark ? '#c4cef0' : '#fff', wd * .55 + 1.5, [x, y - wd * .45], [X, Y - wd * .45]); if (n) { twig(X, Y, a - .42 - mix(n, l) * .2, l * .76, wd * .66, n - 1); twig(X, Y, a + .36 + mix(n, l + 9) * .25, l * .72, wd * .62, n - 1); } else { E(c, dark ? '#c4cef0' : '#fff', X, Y - 1, 6, 4.5); if (mix(X, Y) > .7) E(c, '#e4572e', X, Y + 5, 4); } };
    twig(-84, -212, -2.35, 52, 15, 4); twig(-20, -186, -1.95, 62, 15, 4); twig(24, -254, -1.45, 46, 14, 4); twig(60, -196, -.95, 56, 14, 4); twig(104, -224, -.6, 48, 14, 3); twig(-160, -184, -2.7, 34, 11, 3);
    line(c, '#8a5a34', 3, [52, -214], [58, -206]); E(c, '#8a5a40', 66, -218, 15, 12); E(c, '#f0703a', 60, -214, 9, 8.5); E(c, '#2a2440', 57, -223, 2); line(c, '#f2b01e', 3, [50, -220], [45, -219]);
  }
  for (let i = 0; i < full; i++) {
    const a = i * 2.4, r = Math.sqrt(i / full), x = Math.cos(a) * r * 176, y = -290 + Math.sin(a) * r * 98, q = 50 + i % 4 * 8;
    E(c, dark ? '#0a0a3a' : '#3a2a5a', x + 3, y + 9, q, q * .8);
    c.globalAlpha = dark ? .72 : 1;
    E(c, L[i % 3 === 2 && i % 2 ? 2 : i % 2], x, y, q, q * .8);
    c.globalAlpha = 1;
    for (let j = 0; j < 4; j++) E(c, '#ffffff26', x - q * .3 + j * 9, y - q * .4 + (j % 2) * 8, 6, 4, .6);
  }
  c.restore();

  // Seasonal accent on the right
  c.save(); c.translate(w * (w < 700 ? .9 : .92), B + (w < 700 ? 30 : 72)); c.scale(z * .95, z * .95); E(c, '#0002', 0, 4, 50, 10);
  if (se === 'winter') {
    E(c, '#f8fbff', 0, -26, 38, 32); E(c, '#f8fbff', 0, -76, 27, 25); box(c, '#e4572e', -25, -62, 50, 10, 5); box(c, '#e4572e', 10, -58, 11, 30, 5);
    E(c, '#2a2440', -9, -82, 3.5); E(c, '#2a2440', 9, -82, 3.5); c.fillStyle = '#ff8a2a'; c.beginPath(); c.moveTo(-2, -78); c.lineTo(-24, -71); c.lineTo(-1, -70); c.fill();
    for (const q of [-36, -20]) E(c, '#2a2440', 0, q, 3.5); line(c, '#8a5a34', 5, [34, -36], [62, -60]); line(c, '#8a5a34', 5, [-34, -36], [-60, -54]);
    box(c, '#6a5acd', -20, -124, 40, 28, 5); box(c, '#6a5acd', -31, -101, 62, 8, 4);
  } else if (se === 'autumn') {
    for (const [x, q, f] of [[-26, 24, '#f0852a'], [26, 28, '#e8702a'], [0, 18, '#ffa040']]) { for (const k2 of [-1, 1, 0]) E(c, k2 ? '#d9661a' : f, x + k2 * q * .5, -q * .8, q * .62, q * .8); line(c, '#5a8a3a', 5, [x, -q * 1.5], [x + 5, -q * 1.5 - 11]); }
  } else if (se === 'spring') {
    for (let i = 0; i < 7; i++) { const x = -44 + i * 15, y = -34 - i % 3 * 9; line(c, '#4a9a4e', 4, [x, 0], [x + 2, y]); for (let k2 = 0; k2 < 6; k2++) E(c, '#ffe04a', x + 2 + Math.cos(k2 * 1.047) * 8, y + Math.sin(k2 * 1.047) * 8, 5.5, 3.5, k2 * 1.047); E(c, '#ff9a2e', x + 2, y, 4.5); }
  } else {
    E(c, '#e4572e', 0, -2, 62, 17); for (let i = -2; i < 3; i++) line(c, '#ffffffaa', 4, [i * 22 - 6, -15 + Math.abs(i) * 3], [i * 22 + 6, 11 - Math.abs(i) * 3]);
    box(c, '#c98a4a', -34, -38, 44, 30, 6); line(c, '#8a5a34', 4, [-32, -36], [-12, -66, 8, -36]); E(c, '#e4422e', 26, -16, 9); E(c, '#e4422e', 38, -12, 8);
  }
  c.restore();

  for (let i = 0; i < 46; i++) {
    const x = mix(i, 2) * w, y = B + 40 + mix(i, 3) * (h - B - 40), q = .7 + (y - B) / (h - B) * .7;
    if (se === 'winter') E(c, '#ffffffaa', x, y, 16 * q, 4 * q);
    else if (theme !== 'beach') {
      line(c, se === 'autumn' ? '#8a8a3a66' : '#2f7a3a55', 2.5 * q, [x, y], [x - 5 * q, y - 11 * q]);
      line(c, '#2f7a3a55', 2.5 * q, [x + 3, y], [x + 6 * q, y - 12 * q]);
      if (i % 4 === 0) E(c, ['#fff', '#ffd66b', '#f0b0e0'][i % 3], x, y - 12 * q, 3.5 * q);
    }
  }
  if (dark) { c.fillStyle = '#1a1a5e44'; c.fillRect(0, B - 40, w, h); }
  return { v, B, k, X };
}

export function swing(c, bg, t, h, glad) {
  const { k, X, B } = bg, px = X - 142 * k, py = B + 40 - 190 * k, L = 150 * k;
  const a = Math.sin(t * 1.5) * (calm ? .08 : .26) * (1 + glad * .5), sx = px + Math.sin(a) * L, sy = py + Math.cos(a) * L;
  line(c, '#e8d8b0', 3, [px - 15 * k, py], [sx - 22 * k, sy]); line(c, '#e8d8b0', 3, [px + 15 * k, py], [sx + 22 * k, sy]);
  c.save(); c.translate(sx, sy); c.rotate(-a * .7); box(c, '#e8745a', -30 * k, 0, 60 * k, 9 * k, 4); later(c, 0, 0, k * .74, t, { arm: .7 }); c.restore();
  return [sx, sy - 50 * k];
}

export function weather(c, w, h, t, se, li, theme = 'orchard') {
  const n = calm ? 5 : se === 'winter' ? 34 : 14;
  for (let i = 0; i < n; i++) {
    const v = .03 + i % 5 * .008, y = ((i * .137 + t * v) % 1.1) * h, x = ((i * .283 + Math.sin(t * .6 + i) * .03 + t * .008) % 1) * w;
    if (se === 'winter') E(c, '#ffffffcc', x, y, 2 + i % 3);
    else if (se === 'autumn') { c.save(); c.translate(x, y); c.rotate(t + i); E(c, LEAF.autumn[i % 3], 0, 0, 8, 4.5); c.restore(); }
    else if (se === 'spring') E(c, '#ffd0e4cc', x, y, 4, 2.5, t + i);
    else if (i < 6) fly(c, w * (.2 + i * .13) + Math.sin(t * .5 + i * 2) * 60, h * (.62 + i % 3 * .08) + Math.sin(t * 1.3 + i) * 26, .8, i, t);
  }
  if (li === 'night' || theme === 'starlight') for (let i = 0; i < 14; i++) {
    const x = (i * .083 + Math.sin(t * .3 + i * 2) * .04) * w + 20, y = h * (.6 + (i * 37 % 30) / 100) + Math.sin(t * .8 + i) * 20;
    const a = Math.max(0, Math.sin(t * 1.6 + i * 1.9));
    E(c, `rgba(255,240,140,${a * .25})`, x, y, 11); E(c, `rgba(255,250,190,${a})`, x, y, 3);
  }
}

export function fly(c, x, y, s, i, t) {
  const f = Math.abs(Math.sin(t * 9 + i));
  c.save(); c.translate(x, y); c.scale(s, s); c.rotate(Math.sin(t + i) * .4);
  for (const q of [-1, 1]) { E(c, ['#ffd66b', '#f58ac0', '#8ad8ff'][i % 3], q * 7 * (.3 + f * .7), -3, 8 * (.3 + f * .7), 9, q * .4); E(c, '#ffffff99', q * 6 * (.3 + f * .7), -4, 3 * f, 4); }
  E(c, '#3a2450', 0, 0, 2, 7); c.restore();
}

export const PLANTS = ['Sunflower', 'Tulip', 'Bluebell', 'Poppy', 'Daisy', 'Snowdrop', 'Rose', 'Star lily'];
export function plant(c, x, y, s, kind, k, t, { wet = 0, hop = 0 } = {}) {
  c.save(); c.translate(x, y); c.scale(s, s); E(c, '#0002', 0, 5, 44, 10); E(c, wet ? '#5a3a34' : '#8a5a48', 0, 0, 38, 12); E(c, wet ? '#6a4840' : '#a87058', -4, -3, 30, 8);
  for (const [q, v] of [[-22, 1], [14, 3], [25, -2]]) E(c, '#7a4a3c', q, v, 5, 3);
  if (k >= 1) { const r = 58 + Math.sin(t * 2) * 5, G = c.createRadialGradient(0, -98, 4, 0, -98, r); G.addColorStop(0, '#fff6b8cc'); G.addColorStop(1, '#fff6b800'); c.fillStyle = G; c.fillRect(-90, -190, 180, 190); }
  const H = 14 + Math.min(1, k) * 84, sway = Math.sin(t * 1.4 + x * .02) * (calm ? .02 : .06) + Math.sin(hop * 18) * hop * .3;
  c.rotate(sway); line(c, '#4a9a4e', 5 + k * 2, [0, -2], [5, -H * .5, 0, -H]);
  const leaf = (yy, q, z) => { c.save(); c.translate(1, yy); c.rotate(q * (.9 + Math.sin(t * 1.8 + yy) * .06)); c.fillStyle = '#6cc05a'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-10 * z, -16 * z, 0, -30 * z); c.quadraticCurveTo(10 * z, -16 * z, 0, 0); c.fill(); line(c, '#3f8a44', 1.5, [0, 0], [0, -22 * z]); c.restore(); };
  leaf(-H, -1, .5 + k * .1); leaf(-H, 1, .5 + k * .1); if (k > .3) leaf(-H * .38, 1, .5 + k * .5); if (k > .5) leaf(-H * .55, -1, .5 + k * .5);
  if (k > .7) { c.translate(0, -H); flower(c, kind % PLANTS.length, clamp((k - .7) / .3, .22, 1), k >= 1, t); }
  c.restore();
}

function flower(c, kind, o, open, t) {
  const pet = (n, f, r, l, w, in2 = 0) => { for (let i = 0; i < n; i++) { const a = i / n * 6.283 + in2; E(c, f, Math.cos(a) * r, Math.sin(a) * r, l, w, a); } };
  if (!open) { E(c, ['#ffc926', '#e8508a', '#6a7ae0', '#e4422e', '#fff', '#fff', '#f07ab0', '#ffb04a'][kind], 0, -10 * o, 8 + 6 * o, 11 + 11 * o); E(c, '#5fae5a', -5, -2, 5, 9 * o + 3, .4); E(c, '#5fae5a', 5, -2, 5, 9 * o + 3, -.4); return; }
  c.translate(0, -8);
  if (kind === 0) { pet(14, '#ffb52e', 25, 13, 6); pet(14, '#ffd23f', 21, 12, 6, .22); E(c, '#7a4a2a', 0, 0, 16); for (const q of [-1, 1]) E(c, '#fff3d0', q * 5, -2, 2.4); line(c, '#fff3d0', 2.4, [-5, 5], [0, 9, 5, 5]); }
  else if (kind === 1) { E(c, '#d83a72', -11, -10, 11, 22, -.2); E(c, '#d83a72', 11, -10, 11, 22, .2); E(c, '#ff7aa8', 0, -9, 12, 23); }
  else if (kind === 2) for (let i = 0; i < 5; i++) { const a = -1 + i * .5, x = Math.sin(a) * 24, y = -14 + Math.abs(a) * 17; line(c, '#5fae5a', 3, [0, -4], [x * .6, y - 20, x, y - 6]); c.save(); c.translate(x, y + Math.sin(t * 2 + i)); c.fillStyle = i % 2 ? '#6a7ae8' : '#8a90ff'; c.beginPath(); c.moveTo(-5, -6); c.quadraticCurveTo(-9, 8, -13, 13); c.lineTo(-5, 10); c.lineTo(0, 14); c.lineTo(5, 10); c.lineTo(13, 13); c.quadraticCurveTo(9, 8, 5, -6); c.fill(); c.restore(); }
  else if (kind === 3) { pet(5, '#e4422e', 15, 19, 17); pet(5, '#ff6a50', 11, 13, 11, .6); E(c, '#2a2440', 0, 0, 9); pet(8, '#ffd66b', 11, 2, 2); }
  else if (kind === 4) { pet(16, '#fff', 20, 14, 5); E(c, '#ffc926', 0, 0, 12); E(c, '#ffe27a', -3, -3, 5); }
  else if (kind === 5) { line(c, '#5fae5a', 4, [0, 0], [4, -22, 18, -14]); c.save(); c.translate(18, -8); c.rotate(Math.sin(t * 2) * .14); E(c, '#fff', -8, 9, 7, 16, .3); E(c, '#fff', 8, 9, 7, 16, -.3); E(c, '#f0f6ff', 0, 11, 8, 17); E(c, '#7cc46a', 0, -4, 6, 6); line(c, '#7cc46a', 3, [-3, 22], [0, 18], [3, 22]); c.restore(); }
  else if (kind === 6) { pet(6, '#e0508a', 15, 15, 13); pet(5, '#f07ab0', 9, 12, 10, .5); E(c, '#ffb0d0', 0, 0, 9); line(c, '#e0508a', 3, [-4, 0], [0, -6, 4, -1], [2, 5, -3, 3]); }
  else { star(c, 0, 0, 33, '#ff9a4a', Math.sin(t) * .1); star(c, 0, 0, 24, '#ffd66b', Math.sin(t) * .1 + .3); pet(5, '#a84a2a', 7, 2.5, 2.5); }
  if (!calm) for (let i = 0; i < 3; i++) { const u = (t * .4 + i / 3) % 1; c.globalAlpha = 1 - u; star(c, Math.sin(i * 2.4 + t) * 36, 10 - u * 56, 5, '#fff6b0', t * 2); c.globalAlpha = 1; }
}

// 20 Tin Colours, 18 Tin Patterns, 18 Tin Stickers (original indices 0..7, 0..5, 0..5 preserved verbatim!)
export const COLOURS = [
  '#6a5acd', '#e4572e', '#2f9e8a', '#f2a71b', '#e0609a', '#3f8ae0', '#5a4038', '#7ac0d8',
  '#9b78e8', '#ff7a6b', '#52c898', '#ffd23f', '#a8286a', '#1d3278', '#ffad78', '#3f8a48',
  '#2896a8', '#e8a0b0', '#f0dec0', '#2b2448',
];
export const PATTERNS = [
  'plain', 'stripes', 'dots', 'stars', 'checks', 'waves',
  'hearts', 'zigzags', 'polka', 'plaid', 'rainbows', 'clouds', 'diamonds', 'leaves', 'confetti', 'bricks', 'swirls', 'sparkles',
];
export const STICKERS = [
  'none', 'heart', 'star', 'moon', 'flower', 'bolt',
  'rainbow', 'crown', 'butterfly', 'rocket', 'paw', 'clover', 'sun', 'music', 'diamond', 'mushroom', 'bunny', 'planet',
];

export function tin(c, x, y, s, look = {}, { t = 0, open = 0, tilt = 0, awake = false, mud = 0, lid = true } = {}) {
  const f = COLOURS[(look.colour ?? 0) % COLOURS.length];
  c.save(); c.translate(x, y); c.rotate(tilt); c.scale(s, s); E(c, '#0003', 0, 4, 92, 13);
  if (open) { E(c, '#2a1c40', 0, -98, 78, 17); E(c, '#fff0a8', 0, -96, 66, 12); }

  c.save();
  c.beginPath(); c.moveTo(-80, -98); c.quadraticCurveTo(0, -82, 80, -98); c.lineTo(76, -12); c.quadraticCurveTo(0, 8, -76, -12); c.closePath();
  c.fillStyle = f; c.fill(); c.clip();
  c.fillStyle = '#ffffff4d';
  const p = PATTERNS[(look.pattern ?? 0) % PATTERNS.length];
  if (p === 'stripes') for (let i = -5; i < 6; i++) c.fillRect(i * 28 - 6, -110, 12, 130);
  else if (p === 'dots') for (let i = -5; i < 6; i++) for (let j = 0; j < 5; j++) E(c, '#ffffff4d', i * 24 + (j % 2) * 12, -96 + j * 24, 6);
  else if (p === 'stars') for (let i = -4; i < 5; i++) for (let j = 0; j < 4; j++) star(c, i * 30 + (j % 2) * 15, -88 + j * 28, 9, '#ffffff66', i + j);
  else if (p === 'checks') { for (let i = -5; i < 6; i++) for (let j = 0; j < 7; j++) if ((i + j) % 2) c.fillRect(i * 20, -112 + j * 20, 20, 20); }
  else if (p === 'waves') for (let j = 0; j < 5; j++) { c.strokeStyle = '#ffffff55'; c.lineWidth = 7; c.beginPath(); for (let i = -90; i < 95; i += 6) c.lineTo(i, -92 + j * 22 + Math.sin(i * .12) * 6); c.stroke(); }
  else if (p === 'hearts') { for (let i = -3; i <= 3; i++) for (let j = 0; j < 3; j++) { const hx = i * 32 + (j % 2) * 16, hy = -84 + j * 30; c.fillStyle = '#ffffff55'; c.beginPath(); c.moveTo(hx, hy + 8); c.bezierCurveTo(hx - 14, hy - 3, hx - 6, hy - 12, hx, hy - 4); c.bezierCurveTo(hx + 6, hy - 12, hx + 14, hy - 3, hx, hy + 8); c.fill(); } }
  else if (p === 'zigzags') { for (let j = 0; j < 5; j++) { c.strokeStyle = '#ffffff55'; c.lineWidth = 5; c.beginPath(); for (let i = -90; i <= 90; i += 16) c.lineTo(i, -94 + j * 22 + ((i / 16) % 2 ? 7 : -7)); c.stroke(); } }
  else if (p === 'polka') { for (let i = -3; i <= 3; i++) for (let j = 0; j < 3; j++) E(c, '#ffffff55', i * 34 + (j % 2) * 17, -86 + j * 32, 11); }
  else if (p === 'plaid') { for (let i = -4; i <= 4; i++) c.fillRect(i * 26 - 4, -110, 8, 130); for (let j = 0; j < 5; j++) c.fillRect(-90, -96 + j * 24, 180, 8); }
  else if (p === 'rainbows') { const rc = ['#ff6b8b88', '#ffd23f88', '#7ae8c888']; for (let i = -2; i <= 2; i++) for (let j = 0; j < 2; j++) { const rx = i * 52 + j * 24, ry = -66 + j * 44; rc.forEach((col, k) => { c.strokeStyle = col; c.lineWidth = 4; c.beginPath(); c.arc(rx, ry, 18 - k * 5, Math.PI, 0); c.stroke(); }); } }
  else if (p === 'clouds') { for (let i = -2; i <= 2; i++) for (let j = 0; j < 3; j++) { const cx = i * 48 + (j % 2) * 24, cy = -84 + j * 32; E(c, '#ffffff55', cx - 8, cy, 8); E(c, '#ffffff55', cx, cy - 4, 10); E(c, '#ffffff55', cx + 9, cy, 8); } }
  else if (p === 'diamonds') { for (let i = -4; i <= 4; i++) for (let j = 0; j < 4; j++) { const dx = i * 26 + (j % 2) * 13, dy = -92 + j * 26; c.beginPath(); c.moveTo(dx, dy - 9); c.lineTo(dx + 8, dy); c.lineTo(dx, dy + 9); c.lineTo(dx - 8, dy); c.fill(); } }
  else if (p === 'leaves') { for (let i = -3; i <= 3; i++) for (let j = 0; j < 3; j++) E(c, '#ffffff4d', i * 32 + (j % 2) * 16, -84 + j * 30, 11, 5, (i + j) * .6); }
  else if (p === 'confetti') { const cc = ['#ffd23f', '#ff7ab8', '#7ae8ff', '#a8f08a']; for (let i = 0; i < 36; i++) { c.save(); c.translate((mix(i, 1) - .5) * 160, -100 + mix(i, 2) * 110); c.rotate(i); c.fillStyle = cc[i % 4]; c.fillRect(-5, -2.5, 10, 5); c.restore(); } }
  else if (p === 'bricks') { c.strokeStyle = '#ffffff44'; c.lineWidth = 2.5; for (let j = 0; j < 6; j++) { const yy = -100 + j * 18; c.beginPath(); c.moveTo(-90, yy); c.lineTo(90, yy); c.stroke(); for (let i = -4; i <= 4; i++) { const xx = i * 28 + (j % 2) * 14; c.beginPath(); c.moveTo(xx, yy); c.lineTo(xx, yy + 18); c.stroke(); } } }
  else if (p === 'swirls') { c.strokeStyle = '#ffffff55'; c.lineWidth = 3; for (let i = -2; i <= 2; i++) for (let j = 0; j < 3; j++) { const sx = i * 44 + (j % 2) * 20, sy = -84 + j * 32; c.beginPath(); c.arc(sx, sy, 10, 0, 4.8); c.stroke(); } }
  else if (p === 'sparkles') { for (let i = 0; i < 20; i++) star(c, (mix(i, 3) - .5) * 155, -96 + mix(i, 4) * 100, 4 + (i % 4) * 2, '#fff6b0aa', i); }

  c.fillStyle = '#ffffff30'; c.fillRect(-66, -110, 16, 130);
  c.fillStyle = '#0000001f'; c.fillRect(52, -110, 40, 130);
  c.restore();

  // Friendly tin face
  E(c, '#fff6e8', 0, -46, 40, 29);
  for (const q of [-1, 1]) awake ? (E(c, '#2a2440', q * 13, -52, 4.2, 5), E(c, '#fff', q * 13 + 1.5, -54, 1.6)) : line(c, '#2a2440', 3, [q * 13 - 5, -52], [q * 13, -47, q * 13 + 5, -52]);
  awake ? (c.fillStyle = '#a02a4a', c.beginPath(), c.moveTo(-8, -41), c.quadraticCurveTo(0, -28, 8, -41), c.fill()) : line(c, '#2a2440', 3, [-5, -39], [0, -36, 5, -39]);
  E(c, '#ff9ab088', -24, -43, 6, 4); E(c, '#ff9ab088', 24, -43, 6, 4);

  // 18 Stickers on the tin!
  const k = STICKERS[(look.sticker ?? 0) % STICKERS.length];
  if (k !== 'none') {
    c.save(); c.translate(56, -24); c.rotate(.2);
    if (k === 'star') star(c, 0, 0, 16);
    else if (k === 'heart') { c.fillStyle = '#ff5a7a'; c.beginPath(); c.moveTo(0, 14); c.bezierCurveTo(-26, -4, -12, -20, 0, -7); c.bezierCurveTo(12, -20, 26, -4, 0, 14); c.fill(); }
    else if (k === 'moon') { c.fillStyle = '#ffe89a'; c.beginPath(); c.arc(0, 0, 14, .8, 5.5); c.quadraticCurveTo(-6, 0, 10, 10); c.fill(); }
    else if (k === 'flower') { for (let i = 0; i < 6; i++) E(c, '#fff', Math.cos(i * 1.047) * 9, Math.sin(i * 1.047) * 9, 6); E(c, '#ffc926', 0, 0, 6); }
    else if (k === 'bolt') { c.fillStyle = '#ffd23f'; c.beginPath(); for (const [a, b] of [[4, -17], [-10, 3], [-1, 3], [-5, 17], [11, -4], [2, -4]]) c.lineTo(a, b); c.fill(); }
    else if (k === 'rainbow') { ['#ff5a5a', '#ffd23f', '#5fd070', '#4aa8ff'].forEach((col, i) => { c.strokeStyle = col; c.lineWidth = 3.5; c.beginPath(); c.arc(0, 8, 16 - i * 3.5, Math.PI, 0); c.stroke(); }); }
    else if (k === 'crown') { c.fillStyle = '#ffd23f'; c.beginPath(); c.moveTo(-14, 10); c.lineTo(-12, -10); c.lineTo(-4, -2); c.lineTo(0, -14); c.lineTo(4, -2); c.lineTo(12, -10); c.lineTo(14, 10); c.closePath(); c.fill(); }
    else if (k === 'butterfly') { E(c, '#ff8fc4', -8, -4, 9, 7, -.3); E(c, '#ff8fc4', 8, -4, 9, 7, .3); E(c, '#ffd23f', -6, 6, 6, 5); E(c, '#ffd23f', 6, 6, 6, 5); E(c, '#2a2440', 0, 1, 2.5, 10); }
    else if (k === 'rocket') { c.fillStyle = '#fff'; c.beginPath(); c.moveTo(0, -16); c.quadraticCurveTo(10, -2, 8, 12); c.lineTo(-8, 12); c.quadraticCurveTo(-10, -2, 0, -16); c.fill(); E(c, '#4ac0e8', 0, -2, 4); }
    else if (k === 'paw') { E(c, '#ffd6ea', 0, 5, 8, 6); for (const [px, py] of [[-9, -3], [-3, -8], [3, -8], [9, -3]]) E(c, '#ffd6ea', px, py, 3.5); }
    else if (k === 'clover') { for (const [px, py] of [[-5, -5], [5, -5], [-5, 5], [5, 5]]) E(c, '#7ad86a', px, py, 6); }
    else if (k === 'sun') { E(c, '#ffd23f', 0, 0, 11); for (let i = 0; i < 8; i++) { const a = i * .785; line(c, '#ffd23f', 3, [Math.cos(a) * 13, Math.sin(a) * 13], [Math.cos(a) * 18, Math.sin(a) * 18]); } }
    else if (k === 'music') { line(c, '#fff', 3.5, [-5, 9], [-5, -10], [9, -13], [9, 6]); E(c, '#ffd23f', -8, 10, 5, 4); E(c, '#ffd23f', 6, 7, 5, 4); }
    else if (k === 'diamond') { c.fillStyle = '#8ee8ff'; c.beginPath(); c.moveTo(0, -15); c.lineTo(13, -2); c.lineTo(0, 15); c.lineTo(-13, -2); c.closePath(); c.fill(); }
    else if (k === 'mushroom') { box(c, '#fff3dc', -5, 0, 10, 13, 3); c.fillStyle = '#ff5a5a'; c.beginPath(); c.arc(0, 2, 13, Math.PI, 0); c.fill(); E(c, '#fff', -5, -4, 2.5); E(c, '#fff', 5, -5, 2.5); }
    else if (k === 'bunny') { E(c, '#fff', -5, -12, 4, 10); E(c, '#fff', 5, -12, 4, 10); E(c, '#fff', 0, 2, 11, 10); E(c, '#2a2440', -4, 1, 2); E(c, '#2a2440', 4, 1, 2); }
    else { E(c, '#ff9a6b', 0, 0, 10); c.strokeStyle = '#ffe27a'; c.lineWidth = 3; c.beginPath(); c.ellipse(0, 0, 17, 5, -.3, 0, 7); c.stroke(); }
    c.restore();
  }

  if (mud > 0) { c.globalAlpha = mud; for (const [a, b, r] of [[-56, -76, 19], [-20, -22, 16], [38, -80, 21], [62, -44, 14], [6, -72, 12], [-60, -30, 14]]) E(c, '#7a4a3c', a, b, r, r * .7); c.globalAlpha = 1; }
  if (lid) {
    c.save(); c.translate(open * 60, -100 - open * 110); c.rotate(open * .9);
    box(c, '#00000030', -86, -1, 172, 12, 6); box(c, f, -87, -18, 174, 24, 10); box(c, '#ffffff45', -80, -15, 160, 7, 4); box(c, '#ffffff22', -87, -2, 174, 8, 4);
    if (mud > 0) { c.globalAlpha = mud; E(c, '#7a4a3c', -40, -14, 28, 7); E(c, '#7a4a3c', 40, -12, 20, 6); c.globalAlpha = 1; }
    c.restore();
  }
  c.restore();
}
