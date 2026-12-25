// A bunny who bends, 24 pyjamas, 6 mattress quilts, 9 stuffed-toy judges, and cosy bedtime furniture.
export const INK = '#2a2350';
export const oval = (c, x, y, a, b, f, r = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, a, b, r, 0, 7); c.fill(); };
export const box = (c, x, y, w, h, r, f) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
export const poly = (c, f, ...p) => { c.fillStyle = f; c.beginPath(); for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.closePath(); c.fill(); };
export const stroke = (c, col, w, f) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.beginPath(); f(); c.stroke(); };

export const OUTFITS = {
  stripes: ['Stripes', 0, '#4fb8d8', '#fff'],
  spots: ['Spots', 1, '#ff7a9a', '#fff'],
  cloud: ['Cloud Nine', 2, '#8cc8fa', '#fff'],
  stars: ['Night Sky', 3, '#4a4fa8', '#ffe27a'],
  duck: ['Rubber Duck', 4, '#ffd84a', '#ff8a3a'],
  hearts: ['Tartan', 5, '#d8483f', '#2f6a4a'],
  frog: ['Froggy', 6, '#62c472', '#d8f6b4'],
  bee: ['Bumblebee', 7, '#ffcf3a', '#3a3048'],
  cat: ['Sleepy Cat', 8, '#f49a52', '#ffe6c4'],
  dino: ['Dinosaur', 9, '#6cc25a', '#ffb03a'],
  berry: ['Strawberry', 10, '#f25c78', '#62c472'],
  space: ['Astronaut', 11, '#eef2fa', '#ff7a3a'],
  ghost: ['Sheet Ghost', 12, '#f2efff', '#c8bee8'],
  shark: ['Pyjama Shark', 13, '#6898c8', '#eaf4ff'],
  royal: ['Bed Royalty', 14, '#8a3fb8', '#ffd23a'],
  penguin: ['Penguin', 16, '#384664', '#fff'],
  fox: ['Cosy Fox', 18, '#e87838', '#fff4e4'],
  pirate: ['Pillow Pirate', 20, '#38324a', '#ff5a6a'],
  cactus: ['Cactus', 22, '#54b474', '#ff7ab8'],
  wizard: ['Dream Wizard', 24, '#4c3aa8', '#ffe27a'],
  robot: ['Tin Robot', 26, '#a8b8d0', '#ff6f91'],
  knight: ['Quilt Knight', 28, '#c6cfe0', '#ff5a7a'],
  rainbow: ['Rainbow', 31, '#ff7a9a', '#ffe27a'],
  moon: ['Moonbeam', 34, '#363278', '#fff2b0'],
};

export const QUILTS = {
  rose: ['Strawberry', '#ff7a9a', '#ffd6e0'],
  star: ['Starlight', '#5c5ec8', '#ffe27a'],
  mint: ['Mint Cloud', '#54c4a8', '#dff8f0'],
  sun: ['Buttercup', '#ffb43a', '#fff0b8'],
  berry: ['Berry Check', '#c858b8', '#f8d4f4'],
  royal: ['Royal Velvet', '#7c44b8', '#ffd23a'],
};

// arms and legs: angle out from straight down. b: elbow bend, k: curl
export const P = {
  stand: [.4, .4, .12, .12, 0, 0],
  up: [2.7, 2.7, .06, .06, 0, 0],
  fall: [2, 2, .4, .4, 0, 0],
  star: [2.05, 2.05, .85, .85, 0, 0],
  teapot: [2.2, 1.15, .1, .1, -1.9, 0],
  twirl: [2.95, 2.95, 0, 0, 0, 0],
  cannon: [.55, .55, 1.85, 1.85, 1.1, 1.05],
  splits: [2.35, 2.35, 1.5, 1.5, 0, .08],
  hero: [3.0, .48, .15, .62, 0, 0],
  flamingo: [1.85, 1.85, .05, 1.55, 0, .24],
  pretzel: [.85, 2.35, 1.35, .42, -2.05, .6],
  crown: [2.62, 2.62, .32, .32, -1.65, 0],
  tuck: [.9, .9, 1.7, 1.7, 0, 1],
  sit: [.9, .9, 1.35, 1.35, 0, .2],
  glide: [1.6, 1.6, .25, .25, 0, 0],
  runa: [1.3, -.5, .9, -.5, 0, 0],
  runb: [-.5, 1.3, -.5, .9, 0, 0],
  skl: [1.9, .9, 1, -.1, 0, 0],
  skr: [.9, 1.9, -.1, 1, 0, 0],
  cheer: [2.5, 2.5, .3, .3, 0, 0],
  flat: [1.57, 1.57, .7, .7, 0, 0],
};

function drawStar(c, x, y, r1, r2, f) {
  c.fillStyle = f; c.save(); c.translate(x, y); c.beginPath();
  for (let j = 0; j < 10; j++) c.lineTo(Math.sin(j * .6283) * (j % 2 ? r2 : r1), -Math.cos(j * .6283) * (j % 2 ? r2 : r1));
  c.fill(); c.restore();
}

function cloth(c, o) {
  const [, , , b] = OUTFITS[o] ?? OUTFITS.stripes;
  if (o === 'stripes') {
    for (let y = -30; y < 40; y += 11) { c.fillStyle = b; c.fillRect(-40, y, 80, 4.5); }
  } else if (o === 'spots') {
    for (let i = 0; i < 24; i++) oval(c, -26 + (i % 5) * 13 + (Math.floor(i / 5) & 1) * 6, -22 + Math.floor(i / 5) * 12, 3, 3, b);
  } else if (o === 'cloud') {
    for (const [cx, cy] of [[-10, -8], [10, 4], [-6, 16]]) { oval(c, cx, cy, 8, 5, b); oval(c, cx - 5, cy + 2, 5, 4, b); oval(c, cx + 5, cy + 2, 5, 4, b); }
  } else if (o === 'stars' || o === 'wizard') {
    for (let i = 0; i < 9; i++) drawStar(c, -16 + (i % 3) * 16 + (i > 2 && i < 6 ? 7 : 0), -14 + Math.floor(i / 3) * 14, 4.5, 2, b);
  } else if (o === 'duck') {
    oval(c, 0, 6, 12, 13, '#fff6b0'); oval(c, 0, 4, 6, 3.5, b);
  } else if (o === 'hearts') {
    c.globalAlpha = .55; for (let y = -30; y < 40; y += 13) { c.fillStyle = b; c.fillRect(-40, y, 80, 5); c.fillRect(y, -40, 5, 80); } c.globalAlpha = 1;
  } else if (o === 'frog') {
    oval(c, 0, 8, 13, 14, b);
  } else if (o === 'bee') {
    for (let y = -14; y < 34; y += 16) { c.fillStyle = b; c.fillRect(-40, y, 80, 8); }
  } else if (o === 'cat') {
    oval(c, 0, 8, 12, 13, b); for (const y of [-10, -2, 6]) { c.fillStyle = '#c86c28'; c.fillRect(-24, y, 10, 3); c.fillRect(14, y, 10, 3); }
  } else if (o === 'dino') {
    oval(c, 0, 6, 11, 15, '#d8f0b0');
  } else if (o === 'berry') {
    for (const [sx, sy] of [[-8, -2], [8, -2], [0, 6], [-10, 12], [10, 12], [0, 18]]) oval(c, sx, sy, 2, 3, '#ffe27a');
    poly(c, b, -18, -22, -8, -11, 0, -20, 8, -11, 18, -22);
  } else if (o === 'space') {
    box(c, -11, -8, 22, 13, 3, '#c0cce0'); oval(c, -5, -2, 2.5, 2.5, b); oval(c, 4, -2, 2.5, 2.5, '#5fce6a');
  } else if (o === 'ghost') {
    for (let x = -16; x <= 16; x += 8) oval(c, x, 24, 5, 5, b);
    oval(c, 0, 4, 8, 10, '#fff');
  } else if (o === 'shark') {
    oval(c, 0, 8, 13, 15, b);
  } else if (o === 'royal') {
    c.fillStyle = b; c.fillRect(-3, -40, 6, 80); for (const y of [-8, 3, 14]) oval(c, 0, y, 3, 3, '#fff');
  } else if (o === 'penguin') {
    oval(c, 0, 7, 13, 17, b); poly(c, '#ff8a3a', 0, -10, -9, -15, -9, -5); poly(c, '#ff8a3a', 0, -10, 9, -15, 9, -5);
  } else if (o === 'fox') {
    poly(c, b, -13, -16, 13, -16, 0, 16);
  } else if (o === 'pirate') {
    for (let y = -22; y < 34; y += 11) { c.fillStyle = '#fff'; c.fillRect(-40, y, 80, 4.5); }
    c.fillStyle = b; c.fillRect(-30, 8, 60, 6); box(c, -5, 7, 10, 8, 2, '#ffd23a');
  } else if (o === 'cactus') {
    for (const x of [-10, 0, 10]) stroke(c, '#3e965a', 2.5, () => { c.moveTo(x, -22); c.lineTo(x, 26); });
    for (const [x, y] of [[-12, -4], [11, 4], [-5, 12], [6, -10]]) oval(c, x, y, 1.8, 1.8, '#e8ffd8');
  } else if (o === 'robot') {
    box(c, -12, -8, 24, 16, 3, '#d8e4f4'); oval(c, -6, 0, 3, 3, b); oval(c, 4, 0, 3, 3, '#ffd23a');
    for (const x of [-14, 14]) for (const y of [-14, 14]) oval(c, x, y, 1.8, 1.8, '#6f809c');
  } else if (o === 'knight') {
    stroke(c, '#9aa8c4', 2, () => { for (let y = -18; y <= 22; y += 12) { c.moveTo(-24, y); c.lineTo(24, y); } c.moveTo(0, -24); c.lineTo(0, 26); });
    drawStar(c, 0, 4, 7, 3.5, b);
  } else if (o === 'rainbow') {
    const cols = ['#ff7a9a', '#ffb04a', '#ffe27a', '#70d68a', '#6cb8f8', '#b084f8'];
    cols.forEach((col, i) => { c.fillStyle = col; c.fillRect(-30, -24 + i * 8.5, 60, 9); });
  } else if (o === 'moon') {
    oval(c, 2, 4, 11, 11, b); oval(c, 7, 2, 9, 9, '#363278');
    drawStar(c, -10, -8, 4, 2, '#fff'); drawStar(c, 10, 15, 3.5, 1.6, '#fff');
  }
}

export function gym(c, L, { fluff = '#ffd6ea', wear = 'stripes', t = 0, face = '', flap = 0 } = {}) {
  const safeWear = OUTFITS[wear] ? wear : 'stripes';
  const [al, ar, ll, lr, b, k] = L, [, , col, col2] = OUTFITS[safeWear];
  const limb = (x, y, a, s, l, w, f, end, bend = 0) => {
    const ex = x + Math.sin(a) * s * l * .55, ey = y + Math.cos(a) * l * .55;
    const fx = ex + Math.sin(a + bend) * s * l * .5, fy = ey + Math.cos(a + bend) * l * .5;
    stroke(c, f, w, () => { c.moveTo(x, y); c.lineTo(ex, ey); c.lineTo(fx, fy); });
    oval(c, fx + Math.sin(a + bend) * s * 3, fy + Math.cos(a + bend) * 3, end, end * .85, fluff);
  };
  if (safeWear === 'royal' || safeWear === 'wizard' || safeWear === 'knight') {
    const cape = safeWear === 'wizard' ? '#362888' : '#d8384a';
    poly(c, cape, -12, -10, 12, -10, 24 + Math.sin(t * 5) * 4, 40 - k * 16, -24 + Math.sin(t * 5 + 1) * 4, 40 - k * 16);
  }
  if (safeWear === 'bee') {
    for (const s of [-1, 1]) oval(c, s * 22, -8, 14, 8, '#ffffffb0', s * (-.5 + Math.sin(t * 30) * .3));
  }
  if (safeWear === 'fox') {
    c.save(); c.translate(16, 16); c.rotate(.3 + Math.sin(t * 4) * .15);
    oval(c, 10, 0, 16, 8, '#e87838'); oval(c, 22, 0, 7, 5, '#fff4e4'); c.restore();
  }
  if (safeWear === 'shark') {
    poly(c, '#5686b8', 14, -4, 30, 4, 15, 16);
  }
  const lift = k * 14, legs = 26 - k * 8;
  limb(-8, 18 - lift * .4, ll, -1, legs, 12, col, 8, k ? -1.2 : 0);
  limb(8, 18 - lift * .4, lr, 1, legs, 12, col, 8, k ? -1.2 : 0);
  if (safeWear === 'dino') {
    for (let i = 0; i < 4; i++) for (const s of [-1, 1]) poly(c, col2, s * 17, -12 + i * 9, s * 26, -7 + i * 9, s * 17, -3 + i * 9);
  }
  c.save(); c.beginPath(); c.ellipse(0, 3, 20 + k * 3, 24 - k * 3, 0, 0, 7); c.fillStyle = col; c.fill(); c.clip(); cloth(c, safeWear); c.restore();
  c.save(); c.translate(0, -30 + k * 9);
  for (const s of [-1, 1]) {
    c.save(); c.translate(s * 8, -14); c.rotate(s * (.16 + flap * .9 + Math.sin(t * 4 + s) * .05));
    oval(c, 0, -15, 6.5, 19, fluff); oval(c, 0, -14, 3.2, 13, '#ffb3c8'); c.restore();
  }
  oval(c, 0, 0, 21, 18, fluff);
  if (safeWear === 'dino') {
    c.fillStyle = col; c.beginPath(); c.arc(0, -3, 21, 3.3, 6.12); c.fill();
    for (const x of [-9, 0, 9]) poly(c, col2, x - 5, -20, x + 5, -20, x, -29);
  } else if (safeWear === 'bee') {
    for (const s of [-1, 1]) { stroke(c, INK, 2, () => { c.moveTo(s * 3, -17); c.quadraticCurveTo(s * 5, -28, s * 11, -28); }); oval(c, s * 11, -28, 3, 3, INK); }
  } else if (safeWear === 'space') {
    stroke(c, '#c8e6ffc0', 5, () => c.arc(0, -1, 24, 0, 7));
  } else if (safeWear === 'royal') {
    poly(c, col2, -12, -15, -14, -28, -6, -21, 0, -31, 6, -21, 14, -28, 12, -15); oval(c, 0, -20, 2.5, 2.5, '#ff5a7a');
  } else if (safeWear === 'frog') {
    for (const s of [-1, 1]) { oval(c, s * 12, -17, 7, 7, col); oval(c, s * 12, -17, 4, 4, '#fff'); oval(c, s * 12, -17, 2, 2, INK); }
  } else if (safeWear === 'wizard') {
    oval(c, 0, -16, 22, 5, '#3b2b94'); poly(c, '#4c3aa8', -15, -16, 15, -16, 2, -42); drawStar(c, 1, -25, 4.5, 2, col2);
  } else if (safeWear === 'pirate') {
    c.fillStyle = col2; c.beginPath(); c.arc(0, -4, 21, 3.25, 6.18); c.fill();
    poly(c, col2, 16, -12, 28, -18, 26, -7);
  } else if (safeWear === 'cactus') {
    oval(c, 0, -19, 6, 4.5, col2); oval(c, -5, -18, 4, 3.5, '#ff9ec8'); oval(c, 5, -18, 4, 3.5, '#ff9ec8'); oval(c, 0, -19, 2.2, 2.2, '#ffe27a');
  } else if (safeWear === 'robot') {
    stroke(c, '#6f809c', 2.5, () => { c.moveTo(0, -18); c.lineTo(Math.sin(t * 6) * 3, -31); }); oval(c, Math.sin(t * 6) * 3, -32, 4, 4, col2);
  } else if (safeWear === 'knight') {
    c.fillStyle = col; c.beginPath(); c.arc(0, -4, 21, 3.3, 6.12); c.fill();
    oval(c, 0, -24, 5, 9, col2);
  } else if (safeWear === 'shark') {
    c.fillStyle = col; c.beginPath(); c.arc(0, -4, 21, 3.25, 6.18); c.fill();
    for (let x = -12; x <= 12; x += 6) poly(c, '#fff', x - 3, -12, x + 3, -12, x, -7);
  } else if (safeWear === 'moon') {
    stroke(c, '#fff2b0', 2.5, () => c.ellipse(0, -24, 14, 4, 0, 0, 7));
  }
  for (const s of [-1, 1]) {
    if (face === 'happy') stroke(c, INK, 2.8, () => c.arc(s * 8, -1, 4, 3.4, 6.02));
    else if (face === 'dizzy') stroke(c, INK, 2.4, () => { c.moveTo(s * 8 - 3, -5); c.lineTo(s * 8 + 3, 1); c.moveTo(s * 8 + 3, -5); c.lineTo(s * 8 - 3, 1); });
    else { oval(c, s * 8, -2, 3, 3.9, INK); oval(c, s * 8 + 1, -3.6, 1.2, 1.2, '#fff'); }
    oval(c, s * 14, 5, 3.6, 2.4, '#ff9ab880');
  }
  oval(c, 0, 3, 2.3, 1.7, '#ff7fa0');
  if (face === 'happy' || face === 'wow') {
    c.fillStyle = '#a83a5a'; c.beginPath();
    if (face === 'wow') c.ellipse(0, 9, 3.5, 4.5, 0, 0, 7); else c.arc(0, 6, 5, 0, 3.14);
    c.fill();
  } else stroke(c, INK, 2, () => c.arc(0, 5, 4, .4, 2.74));
  c.restore();
  limb(-15, -9 + k * 4, al, -1, 26, 10, col, 6.5, 0);
  limb(15, -9 + k * 4, ar, 1, 26, 10, col, 6.5, b);
}

// 9 distinct stuffed-toy judges!
export function judge(c, id, t, joy = 0, k = 0) {
  const b = Math.sin(t * 2.2 + k) * 2 - joy * Math.abs(Math.sin(t * 9 + k)) * 9;
  c.save(); c.translate(0, b);
  if (id === 'ted') {
    for (const s of [-1, 1]) { oval(c, s * 25, -66, 12, 12, '#a8703f'); oval(c, s * 25, -66, 6, 6, '#e8b888'); }
    oval(c, 0, -8, 32, 34, '#a8703f'); oval(c, 0, -46, 33, 28, '#b87e4a'); oval(c, 0, -37, 16, 12, '#efd2aa');
    for (const s of [-1, 1]) oval(c, s * 13, -52, 3.6, 4.4, INK);
    stroke(c, '#ffd23a', 3, () => c.arc(13, -52, 9, 0, 7));
    stroke(c, '#ffd23a', 1.5, () => { c.moveTo(20, -46); c.quadraticCurveTo(28, -30, 22, -18); });
    oval(c, 0, -42, 5, 3.5, INK);
    poly(c, '#d8384a', 0, -14, -15, -22, -15, -6); poly(c, '#d8384a', 0, -14, 15, -22, 15, -6); oval(c, 0, -14, 4, 4, '#ff7a8a');
    stroke(c, '#8a5a30', 2, () => { c.moveTo(-10, 2); c.lineTo(10, 14); c.moveTo(-4, 10); c.lineTo(2, 0); });
  } else if (id === 'hoot') {
    oval(c, 0, -20, 34, 44, '#8a6fc0'); oval(c, 0, -4, 23, 27, '#e6daf8');
    for (let i = 0; i < 6; i++) stroke(c, '#b8a0e0', 2.5, () => c.arc(-12 + (i % 3) * 12, -10 + Math.floor(i / 3) * 12, 5, .3, 2.84));
    poly(c, '#6f55a8', -32, -44, -31, -74, -10, -58); poly(c, '#6f55a8', 32, -44, 31, -74, 10, -58);
    for (const s of [-1, 1]) {
      oval(c, s * 14, -44, 15, 15, '#fff'); oval(c, s * 13, -44, 6, joy ? 7 : 5.5, INK); oval(c, s * 13 + 2, -46, 2, 2, '#fff');
      if (!joy) { c.fillStyle = '#8a6fc0'; c.fillRect(s * 14 - 16, -61, 32, 10); }
    }
    poly(c, '#ffb03a', -6, -38, 6, -38, 0, -27);
    for (let i = -4; i < 5; i++) oval(c, i * 6, -17 + (16 - i * i) * .4, 3.5, 3.5, '#fffbe8');
    for (const s of [-1, 1]) oval(c, s * 33, -14, 9, 24, '#6f55a8', s * -.15);
  } else if (id === 'boom') {
    // Captain Boom: plump plush blue whale with sailor cap!
    for (const s of [-1, 1]) oval(c, s * 32, -8, 12, 7, '#4a88c8', s * .4);
    oval(c, 0, -26, 36, 36, '#589ad8'); oval(c, 0, -4, 26, 19, '#e6f4ff');
    for (let x = -14; x <= 14; x += 7) stroke(c, '#b4d6f4', 2, () => { c.moveTo(x, -12); c.lineTo(x, 12); });
    for (const s of [-1, 1]) { oval(c, s * 15, -34, 4, 4.5, INK); oval(c, s * 15 + 1, -35.5, 1.3, 1.3, '#fff'); oval(c, s * 22, -25, 4.5, 3, '#ff9ab880'); }
    stroke(c, INK, 2.5, () => c.arc(0, -26, 9, .3, 2.84));
    // sailor cap
    c.save(); c.translate(4, -60); c.rotate(.12);
    oval(c, 0, 0, 17, 7, '#fff'); box(c, -13, -12, 26, 12, 5, '#fff'); box(c, -13, -3, 26, 4, 2, '#2a4a98');
    c.restore();
    if (joy) { for (const s of [-1, 1]) stroke(c, '#b8e8ff', 3, () => { c.moveTo(-4, -66); c.quadraticCurveTo(s * 12, -84, s * 18, -74); }); }
  } else if (id === 'barnaby') {
    // Barnaby Bounce: ginger tabby plush cat with striped scarf!
    for (const s of [-1, 1]) { poly(c, '#e8823c', s * 26, -50, s * 22, -78, s * 6, -62); poly(c, '#ffb8a0', s * 22, -55, s * 20, -70, s * 11, -60); }
    oval(c, 0, -8, 30, 32, '#e8823c'); oval(c, 0, -42, 31, 26, '#f29248'); oval(c, 0, -34, 15, 10, '#fff0d8');
    for (const x of [-6, 0, 6]) { c.fillStyle = '#c45e20'; c.fillRect(x - 1.5, -67, 3, 9); }
    for (const s of [-1, 1]) {
      oval(c, s * 12, -46, 3.8, 4.4, INK); oval(c, s * 12 + 1, -47.5, 1.3, 1.3, '#fff');
      stroke(c, '#8a4a20', 1.8, () => { c.moveTo(s * 15, -36); c.lineTo(s * 28, -39); c.moveTo(s * 15, -33); c.lineTo(s * 28, -31); });
    }
    poly(c, '#ff6f91', -4, -38, 4, -38, 0, -33);
    box(c, -26, -20, 52, 11, 5, '#4fb8d8'); box(c, -26, -20, 12, 11, 4, '#ffe27a'); box(c, 8, -20, 12, 11, 4, '#ffe27a');
    box(c, 10, -14, 11, 24, 5, '#4fb8d8');
  } else if (id === 'pin') {
    // Sir Pin: bright green plush frog with brass stopwatch & tiny crown!
    oval(c, 0, -10, 31, 30, '#5ec268'); oval(c, 0, -4, 21, 20, '#d8f6b4');
    oval(c, 0, -40, 34, 22, '#6cd276');
    for (const s of [-1, 1]) {
      oval(c, s * 15, -58, 12, 12, '#6cd276'); oval(c, s * 15, -58, 8, 8, '#fff'); oval(c, s * 15, -58, 4.5, 4.5, INK);
      oval(c, s * 20, -35, 5, 3.2, '#ff8aa890');
    }
    stroke(c, INK, 2.5, () => c.arc(0, -39, 13, .25, 2.89));
    poly(c, '#ffd23a', -9, -63, -10, -76, -3, -69, 0, -78, 3, -69, 10, -76, 9, -63);
    // tiny stopwatch charm
    oval(c, 0, -4, 10, 10, '#ffd23a'); oval(c, 0, -4, 7.5, 7.5, '#fff');
    stroke(c, INK, 1.8, () => { c.moveTo(0, -4); c.lineTo(0, -9); c.moveTo(0, -4); c.lineTo(4, -2); });
  } else if (id === 'snug') {
    // Lady Snug: fluffy cream sheep plush with lavender nightcap!
    for (let i = 0; i < 8; i++) { const a = i * .785; oval(c, Math.cos(a) * 24, -14 + Math.sin(a) * 22, 15, 15, '#fff7e8'); }
    oval(c, 0, -14, 28, 28, '#fff7e8');
    for (const s of [-1, 1]) oval(c, s * 28, -42, 11, 6, '#584c68', s * .3);
    oval(c, 0, -42, 24, 22, '#685c78');
    for (let i = -2; i <= 2; i++) oval(c, i * 9, -60, 9, 8, '#fff7e8');
    for (const s of [-1, 1]) {
      oval(c, s * 9, -44, 3.4, 4, '#fff'); oval(c, s * 9, -44, 1.8, 2.2, INK);
      stroke(c, '#ffe27a', 2, () => c.arc(s * 9, -44, 7, 0, 7));
    }
    stroke(c, '#ffe27a', 2, () => { c.moveTo(-2, -44); c.lineTo(2, -44); });
    stroke(c, '#ffb8d0', 2.2, () => c.arc(0, -35, 5, .3, 2.84));
    poly(c, '#a77be8', -18, -62, 16, -62, 26, -86); oval(c, 26, -86, 5.5, 5.5, '#ffe27a');
  } else if (id === 'pip') {
    // Pip Squeak: sunny yellow duckling plush with sparkly pink bow!
    for (const s of [-1, 1]) oval(c, s * 31, -10, 10, 18, '#f4c430', s * (joy ? -.6 : -.2));
    oval(c, 0, -10, 31, 30, '#ffd84a'); oval(c, 0, -44, 27, 25, '#ffe260');
    for (const s of [-1, 1]) { oval(c, s * 11, -48, 3.8, 4.4, INK); oval(c, s * 11 + 1, -49.5, 1.3, 1.3, '#fff'); oval(c, s * 17, -40, 4.5, 3, '#ff90a880'); }
    oval(c, 0, -37, 11, 5.5, '#ff8a3a'); oval(c, 0, -39, 9, 4, '#ffa64a');
    // pink bow on top
    poly(c, '#ff6f91', 0, -68, -14, -77, -14, -60); poly(c, '#ff6f91', 0, -68, 14, -77, 14, -60); oval(c, 0, -68, 4.5, 4.5, '#ffe27a');
  } else if (id === 'biscuit') {
    // Duchess Biscuit: golden corgi puppy plush with pink beret!
    for (const s of [-1, 1]) oval(c, s * 25, -46, 9, 17, '#c87c38', s * .25);
    oval(c, 0, -8, 30, 30, '#dfa056'); oval(c, 0, -4, 17, 20, '#fff4e0');
    oval(c, 0, -43, 29, 24, '#eab068'); oval(c, 0, -34, 15, 11, '#fff4e0');
    for (const s of [-1, 1]) { oval(c, s * 11, -48, 3.8, 4.4, INK); oval(c, s * 11 + 1, -49.5, 1.3, 1.3, '#fff'); }
    oval(c, 0, -39, 5, 3.5, INK);
    stroke(c, INK, 2, () => c.arc(0, -34, 5, .2, 2.94));
    // pink beret
    c.save(); c.translate(-3, -64); c.rotate(-.16);
    oval(c, 0, 0, 22, 9, '#ff6f91'); stroke(c, '#ff6f91', 3, () => { c.moveTo(0, -7); c.lineTo(3, -14); });
    c.restore();
  } else {
    // Olly: pink plush octopus with party hat!
    for (let i = 0; i < 6; i++) {
      const x = (i - 2.5) * 13;
      stroke(c, '#e8659a', 11, () => { c.moveTo(x * .7, -8); c.quadraticCurveTo(x * 1.3, 8, x * 1.5 + Math.sin(t * 3 + i) * 5, 22); });
    }
    for (const s of [-1, 1]) {
      stroke(c, '#e8659a', 11, () => { c.moveTo(s * 22, -24); c.quadraticCurveTo(s * 42, -26, s * 42 + Math.sin(t * 4 + s) * 4, -50 - joy * 14); });
    }
    oval(c, 0, -40, 34, 36, '#ff85b4'); oval(c, -12, -58, 9, 6, '#ffb8d4', -.5);
    for (const s of [-1, 1]) {
      oval(c, s * 12, -40, 8, 9, '#fff'); oval(c, s * 12 + Math.sin(t) * 2, -39, 4.5, 5.5, INK);
      oval(c, s * 23, -28, 5, 3.5, '#ff5a94');
    }
    c.fillStyle = '#a82a5a'; c.beginPath(); c.arc(0, -29, joy ? 9 : 6, 0, 3.14); c.fill();
    poly(c, '#ffd23a', -17, -70, 17, -70, 0, -100); oval(c, 0, -100, 4, 4, '#fff');
  }
  c.restore();
}

export function biscuit(c, k, r = 30) {
  const [a, b] = [['#d8c8e8', '#c0aed4'], ['#efc98a', '#d8a860'], ['#efc98a', '#d8a860'], ['#7a4a30', '#5a3220']][k] ?? ['#efc98a', '#d8a860'];
  c.fillStyle = b; c.beginPath(); for (let i = 0; i < 40; i++) { const q = r * (i % 2 ? 1 : .93); c.lineTo(Math.cos(i * .157) * q, Math.sin(i * .157) * q + 3); } c.fill();
  c.fillStyle = a; c.beginPath(); for (let i = 0; i < 40; i++) { const q = r * (i % 2 ? 1 : .93); c.lineTo(Math.cos(i * .157) * q, Math.sin(i * .157) * q); } c.fill();
  if (k === 2) { oval(c, 0, 0, r * .5, r * .5, '#e0304c'); oval(c, -r * .15, -r * .18, r * .15, r * .1, '#ff9aaa'); }
  else if (k === 3) { stroke(c, '#a87048', r * .1, () => { for (let i = -2; i < 3; i++) { c.moveTo(i * r * .3 - r * .2, r * .5); c.lineTo(i * r * .3 + r * .2, -r * .5); } }); }
  if (k !== 2) for (const s of [-1, 1]) oval(c, s * r * .28, -r * .08, r * .09, r * .12, k === 3 ? '#fff' : INK);
  if (k === 1 || k === 3) stroke(c, k === 3 ? '#fff' : INK, r * .08, () => c.arc(0, r * .15, r * .2, .3, 2.84));
}

// ---------- furniture & props
export function bed(c, w, squash, cols = ['#ff7a9a', '#ffd6e0']) {
  const y = squash * 26, X = w / 2;
  box(c, -X - 26, -92, 24, 176, 12, '#8a5638'); box(c, X + 2, -44, 24, 128, 12, '#8a5638');
  oval(c, -X - 14, -94, 15, 15, '#a86c48'); oval(c, X + 14, -46, 15, 15, '#a86c48');
  box(c, -X - 8, 44, w + 16, 26, 8, '#a86c48');
  c.fillStyle = '#e8e2f6'; c.beginPath(); c.moveTo(-X, 50); c.lineTo(-X, 6); c.quadraticCurveTo(-X, 0, -X + 10, 0);
  c.bezierCurveTo(-X * .4, 0, -60, y * 1.35, 0, y * 1.35); c.bezierCurveTo(60, y * 1.35, X * .4, 0, X - 10, 0);
  c.quadraticCurveTo(X, 0, X, 6); c.lineTo(X, 50); c.fill();
  c.fillStyle = cols[0]; c.beginPath(); c.moveTo(-X * .45, 64); c.lineTo(-X * .45, 4);
  c.bezierCurveTo(-X * .2, 6, -50, y * 1.35 + 4, 0, y * 1.35 + 4); c.bezierCurveTo(60, y * 1.35 + 4, X * .4, 4, X + 4, 4); c.lineTo(X + 4, 64);
  for (let i = 0; i < 9; i++) c.quadraticCurveTo(X + 4 - (i + .5) * (X * 1.45 + 4) / 9, 76, X + 4 - (i + 1) * (X * 1.45 + 4) / 9, 64);
  c.fill();
  c.fillStyle = cols[1]; for (let i = 0; i < 7; i++) oval(c, -X * .3 + i * X * .2, 30 + (i % 2) * 14 + y * .5, 9, 7, cols[1]);
  c.save(); c.translate(-X * .74, -8 + y * .1); c.rotate(-.12 - squash * .1);
  box(c, -44, -18, 88, 34, 16, '#fff'); box(c, -38, -12, 76, 20, 10, '#eef0ff'); c.restore();
  stroke(c, '#b8b0d0', 3, () => {
    for (let i = 0; i < 6; i++) {
      const x = -X * .8 + i * X * .32, d = squash * 10 * (1 - Math.abs(x) / X);
      for (let j = 0; j < 5; j++) c.lineTo(x + (j % 2 ? 7 : -7), 72 + j * (4 - d * .3));
      c.moveTo(x + X * .32 - 7, 72);
    }
  });
}

export function pillow(c, x, y, r, i, a = 0) {
  c.save(); c.translate(x, y); c.rotate(a);
  const col = ['#fff', '#ffd6e6', '#d4e8ff', '#fff0c0', '#dcd0ff', '#d0f4dc'][Math.abs(i) % 6];
  c.fillStyle = '#5a4a8a22'; c.beginPath(); c.roundRect(-r, -r * .5 + 5, r * 2, r * 1.05, r * .45); c.fill();
  c.fillStyle = col; c.beginPath(); c.moveTo(-r, -r * .5); c.quadraticCurveTo(0, -r * .72, r, -r * .5);
  c.quadraticCurveTo(r * .84, 0, r, r * .5); c.quadraticCurveTo(0, r * .7, -r, r * .5); c.quadraticCurveTo(-r * .84, 0, -r, -r * .5); c.fill();
  if (Math.abs(i) % 3 === 1) for (let k = -2; k < 3; k++) { c.fillStyle = '#ffffff90'; c.fillRect(k * r * .36 - 2, -r * .55, 5, r * 1.1); }
  else if (Math.abs(i) % 3 === 2) for (let k = 0; k < 5; k++) oval(c, (k - 2) * r * .36, (k % 2 ? -.2 : .2) * r, 4, 4, '#ffffffc0');
  c.restore();
}

export function sock(c, side, gold) {
  const a = gold ? '#ffc93a' : side === 'l' ? '#4fb8d8' : '#ff7a9a', b = gold ? '#fff2b0' : '#fff';
  c.save(); if (side === 'l') c.scale(-1, 1);
  c.fillStyle = a; c.beginPath(); c.moveTo(-11, -30); c.lineTo(9, -30); c.lineTo(9, 4);
  c.quadraticCurveTo(28, 8, 26, 21); c.quadraticCurveTo(22, 31, 2, 28); c.quadraticCurveTo(-14, 24, -11, 6); c.fill();
  c.fillStyle = b; c.fillRect(-11, -30, 20, 8); c.fillRect(-11, -14, 20, 5); c.fillRect(-11, -3, 20, 5);
  oval(c, 20, 20, 6, 8, b); c.restore();
}

export function wallpaper(c, x0, y0, x1, y1, a, b, kind) {
  c.fillStyle = a; c.fillRect(x0, y0, x1 - x0, y1 - y0);
  const s = 74;
  for (let y = Math.floor(y0 / s); y * s < y1; y++) {
    for (let x = Math.floor(x0 / s); x * s < x1; x++) {
      const X = x * s + (y & 1) * s / 2, Y = y * s;
      if (kind === 'stars') drawStar(c, X, Y, 9, 4, b);
      else if (kind === 'dots') oval(c, X, Y, 6, 6, b);
      else { c.fillStyle = b; if (y * s < y0 + s) c.fillRect(X - 13, y0, 26, y1 - y0); }
    }
  }
}

export function frame(c, x, y, k) {
  c.save(); c.translate(x, y); box(c, -44, -36, 88, 72, 8, '#c98a4a');
  box(c, -36, -28, 72, 56, 4, ['#cfeaff', '#ffe4b8', '#dff5d0', '#f3dcff'][k % 4]);
  c.beginPath(); c.rect(-36, -28, 72, 56); c.clip();
  if (k % 4 === 0) { oval(c, 0, 28, 44, 20, '#7ccf6a'); oval(c, 18, -12, 9, 9, '#ffe27a'); }
  else if (k % 4 === 1) {
    oval(c, 0, 10, 20, 17, '#ff9a5a'); oval(c, 0, -8, 14, 12, '#ff9a5a');
    for (const s of [-1, 1]) { poly(c, '#ff9a5a', s * 13, -10, s * 12, -26, s * 3, -18); oval(c, s * 5, -9, 2, 2.5, INK); }
  } else if (k % 4 === 2) {
    poly(c, '#5a9ad8', -20, 14, 20, 14, 12, 24, -12, 24); poly(c, '#fff', 0, -20, 0, 10, 18, 10); poly(c, '#ff7a8a', -3, -16, -3, 10, -16, 10);
  } else { oval(c, 0, 4, 22, 14, '#8a7ad8'); oval(c, 14, -4, 9, 9, '#8a7ad8'); oval(c, 17, -6, 2, 2, INK); }
  c.restore();
}

export function hurdleProp(c, x, y, k, hit = false) {
  c.save(); c.translate(x, y); if (hit) c.rotate(.8);
  if (k === 0) {
    // giant bunny slipper
    oval(c, 0, -12, 28, 15, '#ff8eb0'); oval(c, -10, -16, 14, 10, '#ffc4d8');
    oval(c, 12, -28, 5, 13, '#ff8eb0', .25); oval(c, 4, -29, 5, 13, '#ff8eb0', -.15);
    oval(c, 14, -14, 2.5, 2.5, INK);
  } else if (k === 1) {
    // stacked storybooks
    box(c, -22, -14, 44, 14, 4, '#5a9ad8'); box(c, -19, -27, 38, 13, 4, '#ff7a9a'); box(c, -16, -39, 32, 12, 4, '#ffd23a');
    c.fillStyle = '#fff'; c.fillRect(-16, -11, 32, 3); c.fillRect(-13, -23, 26, 3);
  } else if (k === 2) {
    // toy wooden train
    box(c, -24, -22, 46, 18, 5, '#6cc25a'); box(c, -22, -34, 20, 14, 4, '#ff6f91'); box(c, 8, -32, 9, 12, 3, '#ffd23a');
    for (const wx of [-14, 0, 14]) oval(c, wx, -4, 6, 6, '#8a5638');
  } else {
    // laundry basket
    poly(c, '#e8a86a', -22, -36, 22, -36, 17, 0, -17, 0);
    box(c, -25, -40, 50, 7, 3, '#c98a4a');
    oval(c, -6, -42, 10, 7, '#a77be8'); oval(c, 8, -42, 9, 6, '#ff9ab8');
  }
  c.restore();
}

export function bolster(c, x, y, rot = 0, s = 1) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  box(c, -36, -18, 72, 36, 18, '#fff');
  for (let i = -20; i <= 20; i += 14) { c.fillStyle = '#ff9ab8'; c.fillRect(i - 3, -17, 6, 34); }
  oval(c, -34, 0, 6, 14, '#ffd23a'); oval(c, 34, 0, 6, 14, '#ffd23a');
  c.restore();
}

export function lantern(c, x, y, col = 0, t = 0) {
  const cols = ['#ff85a8', '#ffd23a', '#6cc8f0', '#9ee07a', '#c698ff'];
  c.save(); c.translate(x, y + Math.sin(t * 2.5 + col) * 6);
  oval(c, 0, 0, 28, 28, '#fff6c040');
  oval(c, 0, 0, 20, 22, cols[col % cols.length]);
  stroke(c, '#ffffff70', 2, () => { c.ellipse(0, 0, 10, 21, 0, 0, 7); });
  box(c, -8, -24, 16, 5, 2, '#a86c48'); box(c, -6, 20, 12, 5, 2, '#a86c48');
  c.restore();
}

export function plush(c, x, y, kind, t = 0) {
  c.save(); c.translate(x, y);
  if (kind === 'star') {
    oval(c, 0, 0, 22, 22, '#fff6a050');
    drawStar(c, 0, 0, 18, 9, '#ffd23a');
    oval(c, -4, -1, 2, 2.5, INK); oval(c, 4, -1, 2, 2.5, INK);
  } else if (kind === 'bear') {
    for (const s of [-1, 1]) oval(c, s * 11, -13, 6, 6, '#b87e4a');
    oval(c, 0, 0, 15, 16, '#c88c58'); oval(c, 0, 4, 7, 5, '#f2d4b0');
    oval(c, -5, -3, 2, 2.5, INK); oval(c, 5, -3, 2, 2.5, INK); oval(c, 0, 2, 2.5, 2, INK);
  } else if (kind === 'duck') {
    oval(c, 0, 2, 15, 14, '#ffd84a'); oval(c, 0, 3, 6, 3.5, '#ff8a3a');
    oval(c, -5, -3, 2, 2.5, INK); oval(c, 5, -3, 2, 2.5, INK);
  } else if (kind === 'frog') {
    oval(c, -7, -11, 5, 5, '#6cd276'); oval(c, 7, -11, 5, 5, '#6cd276');
    oval(c, 0, 1, 15, 13, '#6cd276'); oval(c, -7, -11, 2.2, 2.2, INK); oval(c, 7, -11, 2.2, 2.2, INK);
    stroke(c, INK, 1.8, () => c.arc(0, 2, 6, .3, 2.84));
  } else {
    // alarm clock
    const shake = Math.sin(t * 36) * .16;
    c.rotate(shake);
    for (const s of [-1, 1]) oval(c, s * 12, -13, 7, 6, '#ffd23a', s * .4);
    oval(c, 0, 0, 17, 17, '#e84858'); oval(c, 0, 0, 12, 12, '#fff');
    stroke(c, INK, 2, () => { c.moveTo(0, 0); c.lineTo(0, -8); c.moveTo(0, 0); c.lineTo(6, 3); });
  }
  c.restore();
}
