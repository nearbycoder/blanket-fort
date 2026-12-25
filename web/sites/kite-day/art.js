// Kites and everything a kite might meet.
export const INK = '#23335e';
export const oval = (c, x, y, a, b, f, r = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, a, b, r, 0, 7); c.fill(); };
export const poly = (c, f, ...p) => { c.fillStyle = f; c.beginPath(); for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.closePath(); c.fill(); };
export const stroke = (c, col, w, f) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.beginPath(); f(); c.stroke(); };

const eyes = (c, x, y, gap, r, shut) => {
  for (const s of [-1, 1]) {
    if (shut) stroke(c, INK, r * .8, () => c.arc(x + s * gap, y, r * 1.2, .3, 2.84));
    else { oval(c, x + s * gap, y, r, r * 1.2, INK); oval(c, x + s * gap + r * .35, y - r * .4, r * .35, r * .35, '#fff'); }
  }
};
const smile = (c, x, y, w) => stroke(c, INK, w * .24, () => c.arc(x, y, w, .5, 2.64));
const starPoly = (c, x, y, r1, r2, n = 5) => {
  c.beginPath();
  for (let i = 0; i < n * 2; i++) {
    const a = i * Math.PI / n, r = i % 2 ? r1 : r2;
    c.lineTo(x + Math.sin(a) * r, y - Math.cos(a) * r);
  }
  c.closePath();
};
const heartPath = (c, x, y, s) => {
  c.beginPath();
  c.moveTo(x, y + 18 * s);
  c.bezierCurveTo(x - 28 * s, y + 2 * s, x - 30 * s, y - 22 * s, x - 12 * s, y - 22 * s);
  c.bezierCurveTo(x - 3 * s, y - 22 * s, x, y - 12 * s, x, y - 8 * s);
  c.bezierCurveTo(x, y - 12 * s, x + 3 * s, y - 22 * s, x + 12 * s, y - 22 * s);
  c.bezierCurveTo(x + 30 * s, y - 22 * s, x + 28 * s, y + 2 * s, x, y + 18 * s);
  c.closePath();
};

export const SHAPES = {
  diamond: 0, wedge: 2, heart: 3, fish: 5, butterfly: 6, star: 8,
  rocket: 10, cloud: 12, moon: 14, bird: 16, crown: 18, whale: 22,
  leaf: 26, dragon: 30, umbrella: 35, cat: 40, shell: 46, sun: 54,
};

export const TAILS = {
  bows: 0, ribbon: 2, hearts: 4, flags: 6, clouds: 8, socks: 10,
  leaves: 12, stars: 14, bells: 16, bubbles: 20, flowers: 25,
  feathers: 30, lanterns: 36, fish: 42, rainbow: 50,
};

export const FACES = {
  none: 0, smile: 0, wink: 2, sleepy: 4, blush: 6, cheeky: 9,
  surprised: 12, starry: 16, cat: 20, specs: 26, cool: 33, moustache: 40,
};

export const PATS = {
  plain: 0, halves: 0, stripes: 1, vstripes: 3, spots: 4, diagonal: 6,
  chequers: 7, chevron: 9, rings: 13, diamonds: 17, waves: 21,
  stars: 26, hearts: 31, plaid: 37, rays: 44,
};

export const COLS = [
  '#ff5a6e', '#e03e52', '#ff7b54', '#ff9a3a', '#ffb84a', '#ffd23a',
  '#ffe87a', '#a8d850', '#5fce6a', '#2ea86e', '#38c0c8', '#5cd6d6',
  '#4aa8ff', '#4a7ff0', '#5a5fd8', '#8060e0', '#a865e0', '#d070e8',
  '#ff8fc8', '#ff64a8', '#ffb8d0', '#ffd8b8', '#c8f0d8', '#bfe8ff',
  '#e2d4ff', '#ffffff', '#f4ebd8', '#c29874', '#6d7fa8', '#3a4a7a',
];

const path = (c, s) => {
  c.beginPath();
  if (s === 'diamond') {
    c.moveTo(0, -40); c.lineTo(29, -9); c.lineTo(0, 40); c.lineTo(-29, -9);
  } else if (s === 'wedge') {
    c.moveTo(0, -38); c.quadraticCurveTo(26, -4, 44, 24); c.quadraticCurveTo(22, 15, 10, 26); c.lineTo(0, 22); c.lineTo(-10, 26); c.quadraticCurveTo(-22, 15, -44, 24); c.quadraticCurveTo(-26, -4, 0, -38);
  } else if (s === 'fish') {
    c.moveTo(0, -40); c.bezierCurveTo(34, -22, 28, 10, 8, 22); c.lineTo(22, 42); c.lineTo(0, 34); c.lineTo(-22, 42); c.lineTo(-8, 22); c.bezierCurveTo(-28, 10, -34, -22, 0, -40);
  } else if (s === 'star') {
    starPoly(c, 0, 0, 19, 41, 5);
  } else if (s === 'cloud') {
    for (const [x, y, r] of [[0, -14, 24], [-22, 6, 18], [22, 6, 18], [-9, 18, 15], [10, 18, 15], [0, 2, 20]]) { c.moveTo(x + r, y); c.arc(x, y, r, 0, 7); }
  } else if (s === 'heart') {
    heartPath(c, 0, 2, 1.55);
  } else if (s === 'butterfly') {
    c.moveTo(0, -24); c.bezierCurveTo(18, -42, 46, -26, 40, -2); c.bezierCurveTo(36, 10, 20, 8, 12, 6);
    c.bezierCurveTo(30, 12, 34, 34, 14, 38); c.quadraticCurveTo(4, 38, 0, 22);
    c.quadraticCurveTo(-4, 38, -14, 38); c.bezierCurveTo(-34, 34, -30, 12, -12, 6);
    c.bezierCurveTo(-20, 8, -36, 10, -40, -2); c.bezierCurveTo(-46, -26, -18, -42, 0, -24);
  } else if (s === 'rocket') {
    c.moveTo(0, -44); c.quadraticCurveTo(22, -20, 20, 12); c.lineTo(35, 30); c.lineTo(18, 28); c.lineTo(14, 38);
    c.lineTo(-14, 38); c.lineTo(-18, 28); c.lineTo(-35, 30); c.lineTo(-20, 12); c.quadraticCurveTo(-22, -20, 0, -44);
  } else if (s === 'moon') {
    c.arc(4, 0, 36, .65, 5.63); c.quadraticCurveTo(-8, 0, 4 + Math.cos(.65) * 36, Math.sin(.65) * 36);
  } else if (s === 'crown') {
    c.moveTo(-34, 26); c.lineTo(-40, -18); c.lineTo(-18, 2); c.lineTo(0, -34); c.lineTo(18, 2); c.lineTo(40, -18); c.lineTo(34, 26); c.quadraticCurveTo(0, 34, -34, 26);
  } else if (s === 'whale') {
    c.moveTo(0, -38); c.bezierCurveTo(34, -36, 36, 2, 16, 18); c.lineTo(28, 36); c.quadraticCurveTo(10, 34, 0, 24);
    c.quadraticCurveTo(-10, 34, -28, 36); c.lineTo(-16, 18); c.bezierCurveTo(-36, 2, -34, -36, 0, -38);
  } else if (s === 'leaf') {
    c.moveTo(0, -42); c.quadraticCurveTo(16, -24, 34, -18); c.quadraticCurveTo(26, -4, 36, 10); c.quadraticCurveTo(18, 14, 14, 28);
    c.lineTo(0, 22); c.lineTo(-14, 28); c.quadraticCurveTo(-18, 14, -36, 10); c.quadraticCurveTo(-26, -4, -34, -18); c.quadraticCurveTo(-16, -24, 0, -42);
  } else if (s === 'dragon') {
    c.moveTo(0, -42); c.lineTo(14, -22); c.lineTo(44, -26); c.lineTo(32, -4); c.lineTo(46, 14); c.lineTo(18, 16);
    c.lineTo(12, 38); c.lineTo(0, 26); c.lineTo(-12, 38); c.lineTo(-18, 16); c.lineTo(-46, 14); c.lineTo(-32, -4); c.lineTo(-44, -26); c.lineTo(-14, -22);
  } else if (s === 'umbrella') {
    c.arc(0, 8, 38, Math.PI, 0); c.quadraticCurveTo(26, 24, 14, 12); c.quadraticCurveTo(0, 28, -14, 12); c.quadraticCurveTo(-26, 24, -38, 8);
  } else if (s === 'cat') {
    c.moveTo(-26, -12); c.lineTo(-30, -38); c.lineTo(-8, -24); c.quadraticCurveTo(0, -27, 8, -24); c.lineTo(30, -38); c.lineTo(26, -12);
    c.bezierCurveTo(38, 6, 28, 34, 0, 34); c.bezierCurveTo(-28, 34, -38, 6, -26, -12);
  } else if (s === 'shell') {
    c.moveTo(-14, 34); c.quadraticCurveTo(-40, 12, -36, -14); c.quadraticCurveTo(-24, -34, -12, -28); c.quadraticCurveTo(0, -42, 12, -28);
    c.quadraticCurveTo(24, -34, 36, -14); c.quadraticCurveTo(40, 12, 14, 34); c.quadraticCurveTo(0, 40, -14, 34);
  } else if (s === 'sun') {
    starPoly(c, 0, 0, 26, 42, 12);
  } else {
    c.moveTo(0, -36); c.quadraticCurveTo(9, -28, 9, -14); c.quadraticCurveTo(34, -20, 52, 6); c.quadraticCurveTo(30, 0, 12, 14); c.lineTo(16, 36); c.lineTo(0, 28); c.lineTo(-16, 36); c.lineTo(-12, 14); c.quadraticCurveTo(-30, 0, -52, 6); c.quadraticCurveTo(-34, -20, -9, -14); c.quadraticCurveTo(-9, -28, 0, -36);
  }
  c.closePath();
};

function drawPattern(c, k) {
  c.fillStyle = k.b;
  if (k.pat === 'halves') {
    c.fillRect(0, -60, 60, 51); c.fillRect(-60, -9, 60, 70);
  } else if (k.pat === 'stripes') {
    for (let y = -44; y < 54; y += 18) c.fillRect(-60, y, 120, 9);
  } else if (k.pat === 'vstripes') {
    for (let x = -48; x < 54; x += 18) c.fillRect(x, -60, 9, 120);
  } else if (k.pat === 'diagonal') {
    c.save(); c.rotate(.55);
    for (let x = -90; x < 90; x += 18) c.fillRect(x, -90, 9, 180);
    c.restore();
  } else if (k.pat === 'spots') {
    for (let y = -3; y < 4; y++) for (let x = -3; x < 4; x++) oval(c, x * 18 + (y & 1) * 9, y * 14, 4.6, 4.6, k.b);
  } else if (k.pat === 'chequers') {
    for (let y = -3; y < 4; y++) for (let x = -4; x < 4; x++) if ((x + y) & 1) c.fillRect(x * 15, y * 15, 15, 15);
  } else if (k.pat === 'chevron') {
    stroke(c, k.b, 8, () => {
      for (let y = -48; y < 56; y += 20) {
        c.moveTo(-60, y + 10); c.lineTo(-30, y); c.lineTo(0, y + 10); c.lineTo(30, y); c.lineTo(60, y + 10);
      }
    });
  } else if (k.pat === 'rings') {
    for (const r of [38, 22, 8]) stroke(c, k.b, 7, () => c.arc(0, 0, r, 0, 7));
  } else if (k.pat === 'diamonds') {
    for (let y = -3; y < 4; y++) for (let x = -3; x < 4; x++) {
      const cx = x * 22 + (y & 1) * 11, cy = y * 18;
      poly(c, k.b, cx, cy - 7, cx + 6, cy, cx, cy + 7, cx - 6, cy);
    }
  } else if (k.pat === 'waves') {
    stroke(c, k.b, 5, () => {
      for (let y = -44; y < 52; y += 16) for (let x = -56; x < 56; x += 20) {
        c.moveTo(x, y); c.arc(x + 10, y, 10, Math.PI, 0, true);
      }
    });
  } else if (k.pat === 'stars') {
    for (let y = -2; y < 3; y++) for (let x = -2; x < 3; x++) {
      starPoly(c, x * 22 + (y & 1) * 11, y * 20, 3, 7, 5); c.fill();
    }
  } else if (k.pat === 'hearts') {
    for (let y = -2; y < 3; y++) for (let x = -2; x < 3; x++) {
      heartPath(c, x * 24 + (y & 1) * 12, y * 20, .3); c.fill();
    }
  } else if (k.pat === 'plaid') {
    c.globalAlpha = .55;
    for (let i = -44; i < 50; i += 22) { c.fillRect(-60, i, 120, 9); c.fillRect(i, -60, 9, 120); }
    c.globalAlpha = 1;
  } else if (k.pat === 'rays') {
    for (let i = 0; i < 12; i += 2) {
      const a0 = i * Math.PI / 6, a1 = (i + 1) * Math.PI / 6;
      c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 72, a0, a1); c.closePath(); c.fill();
    }
  }
}

function drawFace(c, face, y, g) {
  oval(c, 0, y + 3, g + 9, g + 6, '#ffffffd8');
  if (face === 'wink') {
    oval(c, -g, y, 3, 3.6, INK); oval(c, -g + 1, y - 1.2, 1, 1, '#fff');
    stroke(c, INK, 2.4, () => c.arc(g, y + 1, 3.6, 3.4, 6));
    smile(c, 0, y + 5, 5);
  } else if (face === 'blush') {
    eyes(c, 0, y, g, 3, false);
    for (const s of [-1, 1]) oval(c, s * (g + 4), y + 4.5, 4, 2.5, '#ff8aa8');
    smile(c, 0, y + 5, 5);
  } else if (face === 'surprised') {
    eyes(c, 0, y - 1, g, 3.4, false);
    oval(c, 0, y + 6.5, 3.2, 4, INK);
  } else if (face === 'starry') {
    c.fillStyle = INK;
    for (const s of [-1, 1]) { starPoly(c, s * g, y, 2.2, 4.8, 5); c.fill(); }
    smile(c, 0, y + 5.5, 5);
  } else if (face === 'cat') {
    eyes(c, 0, y - 1, g, 2.8, false);
    oval(c, 0, y + 2.5, 2, 1.5, '#ff6f8f');
    stroke(c, INK, 1.8, () => {
      c.arc(-3, y + 4.5, 3, .2, 2.9); c.moveTo(6, y + 4.5); c.arc(3, y + 4.5, 3, .2, 2.9);
      for (const s of [-1, 1]) {
        c.moveTo(s * (g + 1), y + 3); c.lineTo(s * (g + 8), y + 1.5);
        c.moveTo(s * (g + 1), y + 5.5); c.lineTo(s * (g + 8), y + 6.5);
      }
    });
  } else if (face === 'specs') {
    eyes(c, 0, y, g, 2.3, false);
    stroke(c, INK, 2, () => {
      c.arc(-g, y, 5.2, 0, 7); c.moveTo(g + 5.2, y); c.arc(g, y, 5.2, 0, 7);
      c.moveTo(-g + 5.2, y); c.lineTo(g - 5.2, y);
    });
    smile(c, 0, y + 6, 4.5);
  } else if (face === 'cool') {
    for (const s of [-1, 1]) {
      c.fillStyle = INK; c.beginPath(); c.roundRect(s * g - 6, y - 4, 12, 7.5, 3); c.fill();
      oval(c, s * g - 2.5, y - 1.5, 2, 1, '#ffffff70');
    }
    stroke(c, INK, 2.2, () => { c.moveTo(-g + 5, y - 1.5); c.lineTo(g - 5, y - 1.5); });
    smile(c, 0, y + 6, 5);
  } else if (face === 'moustache') {
    eyes(c, 0, y - 1.5, g, 2.6, false);
    c.fillStyle = INK;
    for (const s of [-1, 1]) {
      c.beginPath(); c.moveTo(0, y + 5); c.quadraticCurveTo(s * 6, y + 1, s * 11, y + 6.5);
      c.quadraticCurveTo(s * 6, y + 9, 0, y + 6.5); c.fill();
    }
  } else {
    eyes(c, 0, y, g, 3, face === 'sleepy');
    smile(c, 0, y + 5, 5);
    if (face === 'cheeky') { c.fillStyle = '#ff6f8f'; c.beginPath(); c.arc(1, y + 10, 4, 0, 3.14); c.fill(); }
  }
}

// Nose up, about 80 tall, at 0,0
export function kite(c, k, t = 0, { flap = 0 } = {}) {
  c.save();
  c.scale(1 + Math.sin(t * 7) * .025 + flap, 1);
  path(c, k.shape);
  c.strokeStyle = '#23335e50'; c.lineWidth = 5; c.stroke();
  c.fillStyle = k.a; c.fill();
  c.save(); c.clip();
  drawPattern(c, k);
  c.fillStyle = '#ffffff30'; c.fillRect(-60, -60, 60, 130);
  c.restore();
  stroke(c, '#ffffffb0', 2, () => {
    const topY = k.shape === 'cloud' || k.shape === 'umbrella' ? -24 : k.shape === 'cat' ? -22 : -36;
    const botY = k.shape === 'umbrella' ? 14 : 30;
    c.moveTo(0, topY); c.lineTo(0, botY);
    if (k.shape === 'diamond') { c.moveTo(-27, -9); c.lineTo(27, -9); }
    else if (k.shape === 'umbrella') { c.moveTo(-28, 6); c.lineTo(28, 6); }
  });
  if (k.face !== 'none') {
    const y = k.shape === 'bird' ? -14 : k.shape === 'fish' || k.shape === 'whale' ? -10 : k.shape === 'umbrella' ? -6 : k.shape === 'crown' ? 8 : k.shape === 'moon' ? 0 : -6;
    const g = k.shape === 'bird' || k.shape === 'rocket' ? 5.5 : k.shape === 'moon' ? 6.5 : 9;
    c.save();
    if (k.shape === 'moon') c.translate(-14, 0);
    drawFace(c, k.face, y, g);
    c.restore();
  }
  c.restore();
}

const RAINBOW_TAIL = ['#ff4f5e', '#ff9a3a', '#ffe04a', '#5fce6a', '#4aa8ff', '#5a5fd8', '#a865e0'];

export function tail(c, P, k, t) {
  if (P.length < 2) return;
  const curve = () => {
    c.moveTo(P[0].x, P[0].y);
    for (let i = 1; i < P.length - 1; i++) c.quadraticCurveTo(P[i].x, P[i].y, (P[i].x + P[i + 1].x) / 2, (P[i].y + P[i + 1].y) / 2);
  };
  if (k.tail === 'rainbow') {
    for (let r = 0; r < 7; r++) {
      c.save(); c.translate((r - 3) * 2.2, 0);
      stroke(c, RAINBOW_TAIL[r], 2.6, curve);
      c.restore();
    }
    return;
  }
  stroke(c, k.tail === 'ribbon' ? k.b : '#ffffffd0', k.tail === 'ribbon' ? 7 : 2.5, curve);
  if (k.tail === 'ribbon') { stroke(c, k.a, 2.5, curve); return; }
  for (let i = 2; i < P.length; i += 2) {
    const p = P[i], q = P[i - 1], a = Math.atan2(p.y - q.y, p.x - q.x), col = i % 4 ? k.a : k.b;
    c.save(); c.translate(p.x, p.y); c.rotate(a);
    if (k.tail === 'bows') {
      poly(c, col, 0, 0, -4, -10, 5, -8); poly(c, col, 0, 0, -4, 10, 5, 8); oval(c, 0, 0, 3, 3, '#fff');
    } else if (k.tail === 'flags') {
      poly(c, col, -7, 0, 7, 0, 0, 15);
    } else if (k.tail === 'socks') {
      c.rotate(-a + Math.sin(t * 5 + i) * .25); garment(c, 'sock', i, .42);
    } else if (k.tail === 'hearts') {
      c.fillStyle = col; heartPath(c, 0, 0, .36); c.fill();
    } else if (k.tail === 'clouds') {
      oval(c, 0, 0, 8, 6, '#fff'); oval(c, -5, 1, 5, 4.5, '#fff'); oval(c, 5, 1, 5, 4.5, '#fff');
    } else if (k.tail === 'leaves') {
      c.rotate(Math.sin(t * 4 + i) * .35);
      c.fillStyle = i % 4 ? '#ff9a3a' : '#e0583e';
      c.beginPath(); c.ellipse(0, 6, 5.5, 9, .3, 0, 7); c.fill();
      stroke(c, '#fff6d0', 1.2, () => { c.moveTo(0, 0); c.lineTo(0, 13); });
    } else if (k.tail === 'bells') {
      c.rotate(-a + Math.sin(t * 6 + i) * .3);
      c.fillStyle = '#ffd23a'; c.beginPath(); c.arc(0, 5, 6.5, Math.PI, 0); c.lineTo(8, 12); c.lineTo(-8, 12); c.closePath(); c.fill();
      oval(c, 0, 13, 2.5, 2.5, '#d48a10');
    } else if (k.tail === 'bubbles') {
      c.fillStyle = '#ffffff45'; c.strokeStyle = '#ffffffd8'; c.lineWidth = 1.6;
      c.beginPath(); c.arc(0, 0, 6.5 + (i % 3), 0, 7); c.fill(); c.stroke();
      oval(c, -2.5, -2.5, 2, 1.4, '#fff', -.4);
    } else if (k.tail === 'flowers') {
      for (let j = 0; j < 5; j++) oval(c, Math.cos(j * 1.257) * 5.5, Math.sin(j * 1.257) * 5.5, 3.6, 3.6, col);
      oval(c, 0, 0, 3.2, 3.2, '#ffd23a');
    } else if (k.tail === 'feathers') {
      c.fillStyle = col; c.beginPath(); c.ellipse(0, 7, 4.5, 10, .25, 0, 7); c.fill();
      stroke(c, '#ffffffb0', 1.3, () => { c.moveTo(-1, -1); c.lineTo(2, 15); });
    } else if (k.tail === 'lanterns') {
      c.rotate(-a + Math.sin(t * 4 + i) * .18);
      oval(c, 0, 8, 9, 9, '#ffd87035'); oval(c, 0, 8, 6.5, 7.5, col);
      c.fillStyle = '#d8485a'; c.fillRect(-3.5, 0, 7, 2.5); c.fillRect(-3.5, 14.5, 7, 2.5);
    } else if (k.tail === 'fish') {
      oval(c, 0, 6, 8, 4.8, col); poly(c, col, -7, 6, -13, 1, -13, 11); oval(c, 4, 5, 1.3, 1.3, '#fff');
    } else {
      c.fillStyle = col; starPoly(c, 0, 0, 4, 9, 5); c.fill();
    }
    c.restore();
  }
}

export function garment(c, kind, i, s = 1) {
  const col = ['#ff8f9e', '#ffd86a', '#8fd6f0', '#b8e08a', '#c8a8f0', '#ffb070', '#ff9ec8', '#9ae4d0'][i % 8], dk = '#ffffff90';
  c.save(); c.scale(s, s); c.fillStyle = col; c.beginPath();
  if (kind === 'sock') {
    c.moveTo(-10, -30); c.lineTo(9, -30); c.lineTo(9, 6); c.quadraticCurveTo(26, 10, 24, 22); c.quadraticCurveTo(20, 31, 2, 28); c.quadraticCurveTo(-13, 24, -10, 6);
  } else if (kind === 'pants') {
    c.moveTo(-23, -28); c.lineTo(23, -28); c.lineTo(23, 2); c.quadraticCurveTo(8, 2, 6, 16); c.lineTo(-6, 16); c.quadraticCurveTo(-8, 2, -23, 2);
  } else if (kind === 'shirt') {
    c.moveTo(-14, -30); c.quadraticCurveTo(0, -20, 14, -30); c.lineTo(29, -14); c.lineTo(20, -5); c.lineTo(15, -9); c.lineTo(15, 28); c.lineTo(-15, 28); c.lineTo(-15, -9); c.lineTo(-20, -5); c.lineTo(-29, -14);
  } else if (kind === 'scarf') {
    c.roundRect(-10, -30, 20, 56, 6);
  } else if (kind === 'hat') {
    c.arc(0, -4, 20, Math.PI, 0); c.lineTo(24, 10); c.lineTo(-24, 10);
  } else if (kind === 'dress') {
    c.moveTo(-12, -30); c.lineTo(12, -30); c.lineTo(14, -10); c.lineTo(26, 28); c.lineTo(-26, 28); c.lineTo(-14, -10);
  } else if (kind === 'mitten') {
    c.roundRect(-12, -26, 24, 46, 12); c.roundRect(8, -6, 12, 16, 6);
  } else {
    c.rect(-23, -30, 46, 58);
  }
  c.fill(); c.fillStyle = dk;
  if (kind === 'sock') { c.fillRect(-10, -30, 19, 7); c.fillRect(-10, -16, 19, 4); }
  else if (kind === 'pants') for (const [x, y] of [[-13, -16], [2, -10], [14, -18]]) oval(c, x, y, 3, 3, dk);
  else if (kind === 'shirt') for (let y = -8; y < 26; y += 12) c.fillRect(-15, y, 30, 5);
  else if (kind === 'scarf') { for (let y = -20; y < 22; y += 14) c.fillRect(-10, y, 20, 5); }
  else if (kind === 'hat') { c.fillRect(-24, 4, 48, 6); oval(c, 0, -26, 6, 6, '#fff'); }
  else if (kind === 'dress') { c.fillRect(-13, -10, 26, 5); for (const x of [-12, 0, 12]) oval(c, x, 14, 3.2, 3.2, dk); }
  else if (kind === 'mitten') { c.fillRect(-12, -26, 24, 8); }
  else { c.fillRect(-23, -18, 46, 5); c.fillRect(-23, 14, 46, 5); }
  c.restore();
}

export function cloud(c, x, y, r, f = '#fff', sq = 1) {
  c.save(); c.translate(x, y); c.scale(sq, 2 - sq);
  for (const [f2, dy] of [['#b8d8ee', 7], [f, 0]]) {
    c.fillStyle = f2; c.beginPath();
    for (const [a, b, q] of [[-.95, .15, .5], [-.4, -.25, .62], [.3, -.32, .7], [.95, .1, .52], [0, .22, .62], [-.5, .3, .45], [.55, .3, .48]]) {
      c.moveTo(a * r + q * r, b * r + dy); c.arc(a * r, b * r + dy, q * r, 0, 7);
    }
    c.fill();
  }
  c.restore();
}

export function treat(c, k, t) {
  if (k === 'sheep') {
    for (let i = 0; i < 7; i++) oval(c, Math.cos(i * .9) * 17, Math.sin(i * .9) * 11, 11, 11, '#fff');
    oval(c, 21, -5, 8.5, 10, '#4a4a5e'); eyes(c, 23, -7, 3, 1.7); for (const x of [-10, 10]) c.fillRect(x, 15, 4, 11);
  } else if (k === 'brolly') {
    c.fillStyle = '#ff6f8f'; c.beginPath(); c.arc(0, 0, 27, 3.14, 6.29); c.fill();
    for (let i = -1; i < 2; i++) oval(c, i * 18, 1, 9, 4.5, '#ffd23a');
    stroke(c, '#8a5a3a', 4, () => { c.moveTo(0, -28); c.lineTo(0, 22); c.arc(-5, 22, 5, 0, 3.14); });
  } else if (k === 'teapot') {
    oval(c, 0, 4, 22, 17, '#7ad0c0');
    stroke(c, '#7ad0c0', 6, () => { c.moveTo(18, 6); c.quadraticCurveTo(30, 2, 32, -10); c.moveTo(-18, -4); c.quadraticCurveTo(-34, 2, -18, 14); });
    oval(c, 0, -13, 12, 4, '#4aa898'); oval(c, 0, -18, 4, 4, '#ffd23a'); eyes(c, 0, 2, 6, 2); smile(c, 0, 6, 4);
  } else if (k === 'moon') {
    oval(c, 0, 0, 23, 23, '#ffe58a'); oval(c, -10, -9, 4, 4, '#efc95a'); oval(c, 11, 9, 5, 5, '#efc95a'); eyes(c, 0, 0, 8, 2.6, true); smile(c, 0, 6, 5);
  } else if (k === 'whale') {
    oval(c, 0, 4, 27, 17, '#4a9fe0'); oval(c, 3, 12, 21, 8, '#dff2ff'); poly(c, '#4a9fe0', -22, 4, -42, -10, -34, 6, -42, 16); eyes(c, 14, 1, 4, 2.2);
    stroke(c, '#dff2ff', 3.5, () => { c.moveTo(2, -13); c.quadraticCurveTo(0, -25, -8, -25); c.moveTo(2, -13); c.quadraticCurveTo(4, -25, 12, -25); });
  } else if (k === 'cake') {
    c.fillStyle = '#ffe5b4'; c.fillRect(-20, -4, 40, 24);
    c.fillStyle = '#ff7fa8'; c.fillRect(-22, -10, 44, 10);
    for (const x of [-14, 0, 14]) oval(c, x, 0, 6, 5, '#ff7fa8');
    c.fillStyle = '#fff'; c.fillRect(-20, 8, 40, 4);
    c.fillStyle = '#5fce6a'; c.fillRect(-2.5, -24, 5, 14);
    oval(c, 0, -28 + Math.sin(t * 10) * 1.5, 4, 6, '#ffd23a');
  } else if (k === 'hat') {
    oval(c, 0, 14, 28, 7, '#343b5e'); c.fillStyle = '#343b5e'; c.beginPath(); c.roundRect(-16, -22, 32, 36, 5); c.fill();
    c.fillStyle = '#ff5a6e'; c.fillRect(-16, 2, 32, 7); oval(c, 8, 5, 4, 4, '#ffd23a');
  } else if (k === 'duck') {
    oval(c, -2, 8, 22, 13, '#ffd83a'); oval(c, 13, -7, 11, 10, '#ffd83a');
    poly(c, '#ff8a2a', 22, -8, 32, -5, 22, -2); oval(c, 16, -10, 2, 2.4, INK);
    oval(c, -4, 8, 11, 6, '#f4be20');
  } else if (k === 'book') {
    const f = Math.sin(t * 7) * 5;
    poly(c, '#5a88e8', 0, 6, -28, -8 - f, -22, 14 - f, 0, 18);
    poly(c, '#5a88e8', 0, 6, 28, -8 - f, 22, 14 - f, 0, 18);
    poly(c, '#fff8e8', 0, 4, -24, -10 - f, -20, 10 - f, 0, 14);
    poly(c, '#fff8e8', 0, 4, 24, -10 - f, 20, 10 - f, 0, 14);
  } else if (k === 'cat') {
    oval(c, 0, 6, 20, 16, '#ffb26b');
    poly(c, '#ffb26b', -18, -4, -20, -22, -4, -10); poly(c, '#ffb26b', 18, -4, 20, -22, 4, -10);
    eyes(c, 0, 4, 6.5, 2.2, true); oval(c, 0, 8, 2, 1.5, '#ff7fa0'); smile(c, 0, 10, 4);
  } else if (k === 'boot') {
    c.fillStyle = '#ffd23a'; c.beginPath(); c.roundRect(-12, -24, 20, 34, 5); c.roundRect(-12, 4, 34, 16, 8); c.fill();
    c.fillStyle = '#ff5a6e'; c.fillRect(-12, -24, 20, 6); c.fillRect(-12, 16, 34, 4);
  } else if (k === 'acorn') {
    oval(c, 0, 6, 17, 19, '#c88244');
    c.fillStyle = '#7c4c2a'; c.beginPath(); c.arc(0, -4, 20, Math.PI, 0); c.fill();
    stroke(c, '#7c4c2a', 4, () => { c.moveTo(0, -24); c.lineTo(3, -31); });
    eyes(c, 0, 8, 5, 2); smile(c, 0, 12, 3.5);
  } else if (k === 'lantern') {
    oval(c, 0, 2, 24, 24, '#ffe08a38'); oval(c, 0, 2, 16, 19, '#ff9a4a');
    c.fillStyle = '#d8485a'; c.fillRect(-9, -19, 18, 5); c.fillRect(-9, 18, 18, 5);
    oval(c, 0, 2, 8, 11, '#fff0a8');
  } else if (k === 'fish') {
    oval(c, 2, 2, 20, 14, '#ff8a3a'); poly(c, '#ff683a', -15, 2, -30, -10, -26, 2, -30, 14);
    oval(c, 11, -1, 3, 3.5, '#fff'); oval(c, 12, -1, 1.6, 2, INK);
  } else if (k === 'crown') {
    poly(c, '#ffd23a', -22, 16, -26, -12, -10, 2, 0, -18, 10, 2, 26, -12, 22, 16);
    for (const [x, col] of [[-12, '#ff5a6e'], [0, '#4aa8ff'], [12, '#5fce6a']]) oval(c, x, 8, 3.5, 3.5, col);
  } else if (k === 'apple') {
    oval(c, -6, 4, 14, 17, '#ff4f5e'); oval(c, 6, 4, 14, 17, '#ff4f5e');
    stroke(c, '#7c4c2a', 3.5, () => { c.moveTo(0, -11); c.lineTo(2, -21); });
    oval(c, 9, -17, 7, 4, '#5fce6a', -.4); oval(c, -9, -2, 3, 6, '#ffffff60', .3);
  } else if (k === 'muffin') {
    poly(c, '#e890a8', -16, 2, 16, 2, 12, 22, -12, 22);
    oval(c, 0, -2, 21, 14, '#d89a5a'); oval(c, -8, -6, 3, 3, '#5a3824'); oval(c, 7, -4, 3, 3, '#5a3824'); oval(c, 0, 2, 3, 3, '#5a3824');
  } else {
    garment(c, 'sock', 0, .9);
  }
}

export function goose(c, t, i, dir) {
  c.save(); c.scale(dir, 1); const f = Math.sin(t * 7 - i * .7);
  oval(c, -4, 0, 20, 8, '#8a7c72', -.05); oval(c, -10, 3, 12, 5, '#efe8e0');
  stroke(c, '#3a3a48', 6, () => { c.moveTo(13, -1); c.quadraticCurveTo(24, -5, 33, -6); });
  oval(c, 36, -7, 6, 5, '#3a3a48'); oval(c, 35, -4.5, 3, 2.4, '#fff');
  poly(c, '#4a4048', 41, -8, 49, -5, 41, -3); oval(c, 38, -8.5, 1.2, 1.2, '#fff');
  c.fillStyle = '#6e6259'; c.beginPath(); c.moveTo(8, -3); c.quadraticCurveTo(-2, -22 * f - 6, -20, -34 * f - 2); c.quadraticCurveTo(-18, -8 * f, -10, 0); c.fill();
  c.restore();
}

export function swallow(c, t, i, dir) {
  c.save(); c.scale(dir, 1); const f = Math.sin(t * 10 - i * .8);
  oval(c, 0, 0, 14, 6, '#3658a8'); oval(c, 2, 2, 9, 3.5, '#fff4ea');
  oval(c, 13, -2, 5.5, 5, '#3658a8'); oval(c, 15, 0, 3.5, 2.2, '#ff7b54');
  poly(c, '#ffd23a', 17, -2, 23, -1, 17, 1);
  poly(c, '#284488', -12, 0, -28, -7, -19, 1, -28, 7);
  c.fillStyle = '#284488'; c.beginPath(); c.moveTo(6, -2); c.quadraticCurveTo(-2, -22 * f - 4, -14, -28 * f); c.quadraticCurveTo(-10, -4 * f, -6, 0); c.fill();
  c.restore();
}

export function butterfly(c, t, i, dir) {
  c.save(); c.scale(dir, 1); const f = .45 + Math.abs(Math.sin(t * 9 - i * .6)) * .75;
  const col = ['#ff8a2a', '#ffb83a', '#ff6488', '#a865e0'][i % 4];
  c.save(); c.scale(1, f);
  oval(c, -6, -12, 13, 10, col, -.3); oval(c, 6, -10, 10, 8, col, .3);
  oval(c, -8, -12, 4, 4, '#fff4b8'); oval(c, 6, -10, 3, 3, '#fff4b8');
  c.restore();
  oval(c, 0, 2, 10, 3, INK);
  stroke(c, INK, 1.5, () => { c.moveTo(9, 1); c.quadraticCurveTo(14, -5, 17, -4); c.moveTo(9, 2); c.quadraticCurveTo(14, 0, 17, 2); });
  c.restore();
}

export function owl(c, t, i, dir) {
  c.save(); c.scale(dir, 1); const f = Math.sin(t * 5.5 - i * .7);
  oval(c, 0, 2, 18, 11, '#f2f4ff'); oval(c, -2, 4, 12, 6, '#d8e0f4');
  oval(c, 15, -3, 9, 8.5, '#f2f4ff');
  oval(c, 18, -4, 2.5, 2.5, '#ffd23a'); oval(c, 18.5, -4, 1.2, 1.2, INK);
  poly(c, '#ffb03a', 22, -3, 27, -1, 22, 1);
  c.fillStyle = '#e0e6f8'; c.beginPath(); c.moveTo(8, -2); c.quadraticCurveTo(-4, -24 * f - 4, -20, -30 * f); c.quadraticCurveTo(-14, -6 * f, -8, 2); c.fill();
  c.restore();
}

export function rook(c, t, s) {
  const f = Math.sin(t * 9 + s) * 14;
  oval(c, 0, 0, 17, 9, '#39406a'); oval(c, -15, -4, 9, 8, '#39406a'); poly(c, '#ffb03a', -22, -6, -33, -2, -22, 1);
  eyes(c, -17, -6, 2.5, 1.9); poly(c, '#4a5488', -6, -2, 10, -2, 8, -18 - f); poly(c, '#39406a', 14, -3, 27, -7, 26, 5);
}

export function balloon(c, i, t) {
  const col = ['#ff5a6e', '#ffc93a', '#5fce6a', '#a865e0', '#4aa8ff', '#ff8fc8', '#ff9a3a'][i % 7];
  stroke(c, '#ffffffc0', 2, () => { c.moveTo(0, 26); c.quadraticCurveTo(Math.sin(t * 3 + i) * 9, 46, 0, 64); });
  oval(c, 0, 0, 24, 28, col); poly(c, col, -5, 32, 5, 32, 0, 25); oval(c, -8, -10, 5, 8, '#ffffff80', .4);
  eyes(c, 0, 2, 7, 2.4); smile(c, 0, 7, 4);
}

export function pinwheel(c, i, t, got) {
  stroke(c, '#d8b48a', 4, () => { c.moveTo(0, 0); c.lineTo(0, 44); });
  c.save(); c.rotate(got ? t * 9 + i : Math.sin(t * 1.6 + i) * .35);
  const cols = [['#ff5a6e', '#ffd23a', '#4aa8ff', '#5fce6a'], ['#ff8fc8', '#a865e0', '#38c0c8', '#ffe04a'], ['#ff9a3a', '#ff5a6e', '#5fce6a', '#4a7ff0']][i % 3];
  for (let b = 0; b < 4; b++) {
    c.save(); c.rotate(b * Math.PI / 2);
    poly(c, cols[b], 0, 0, 26, -6, 20, -24, 2, -16);
    c.restore();
  }
  oval(c, 0, 0, 6, 6, '#fff'); oval(c, 0, 0, 3, 3, got ? '#ffd23a' : INK);
  c.restore();
}

export function bubble(c, r, t, i) {
  const sq = 1 + Math.sin(t * 4 + i) * .05;
  c.save(); c.scale(sq, 2 - sq);
  const G = c.createRadialGradient(-r * .3, -r * .3, r * .1, 0, 0, r);
  G.addColorStop(0, '#ffffffb0'); G.addColorStop(.55, '#c8f0ff38'); G.addColorStop(.82, '#ffb8e855'); G.addColorStop(1, '#ffffffcc');
  c.fillStyle = G; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill();
  stroke(c, '#ffffffcc', 2, () => c.arc(0, 0, r, 0, 7));
  oval(c, -r * .34, -r * .32, r * .22, r * .13, '#ffffffd8', -.5);
  c.restore();
}

export function bell(c, i, t, got, nx) {
  c.save();
  c.rotate(got ? Math.sin(t * 12 + i) * .18 : nx ? Math.sin(t * 5) * .1 : Math.sin(t * 2 + i) * .05);
  stroke(c, '#ffffff90', 2, () => { c.moveTo(0, -24); c.lineTo(0, -44); });
  if (nx && !got) oval(c, 0, 2, 36, 36, '#fff4a845');
  if (got) oval(c, 0, 2, 34, 34, '#ffe45a35');
  const col = got ? '#ffe45a' : nx ? '#ffbe3a' : '#d8b46a';
  c.fillStyle = col; c.beginPath(); c.arc(0, -4, 18, Math.PI, 0); c.lineTo(24, 18); c.lineTo(-24, 18); c.closePath(); c.fill();
  oval(c, 0, 19, 24, 5, '#c88820'); oval(c, 0, 22, 5.5, 5.5, '#fff3b8');
  oval(c, -7, -2, 4, 8, '#ffffff70', .2);
  if (!got) {
    c.fillStyle = '#fff'; c.font = '400 18px "Bagel Fat One"'; c.textAlign = 'center';
    c.strokeStyle = INK; c.lineWidth = 4; c.strokeText(i + 1, 0, 12); c.fillText(i + 1, 0, 12);
  }
  c.restore();
}

export function plane(c, i, t, dir) {
  c.save(); c.scale(dir, 1); c.rotate(Math.sin(t * 4 + i) * .08);
  const col = ['#fff', '#ffe8f0', '#e4f4ff', '#fff6d8'][i % 4];
  poly(c, col, 30, 0, -26, -15, -18, 2);
  poly(c, '#c8d8ee', 30, 0, -18, 2, -22, 13);
  poly(c, '#e8f0fa', 30, 0, -22, 13, -12, 4);
  stroke(c, '#23335e40', 1.8, () => { c.moveTo(30, 0); c.lineTo(-26, -15); c.lineTo(-18, 2); c.lineTo(30, 0); });
  c.restore();
}

export function meteor(c, i, t, dir) {
  c.save(); c.scale(dir, 1);
  for (let k = 1; k <= 5; k++) {
    c.globalAlpha = .55 - k * .09;
    oval(c, -k * 13, Math.sin(t * 8 + k) * 2, 14 - k * 1.8, 7 - k, k % 2 ? '#ffe87a' : '#ff9a5a');
  }
  c.globalAlpha = 1;
  oval(c, 0, 0, 26, 26, '#fff4b040');
  c.rotate(t * 3 + i);
  c.fillStyle = '#ffe86a'; starPoly(c, 0, 0, 10, 22, 5); c.fill();
  oval(c, 0, 0, 7, 7, '#fff');
  c.restore();
}

export function hotair(c, i, t) {
  const pal = [['#ff5a6e', '#ffd23a'], ['#4aa8ff', '#fff'], ['#a865e0', '#ff8fc8'], ['#5fce6a', '#ffe87a']][i % 4];
  c.save(); c.translate(0, Math.sin(t * 1.4 + i) * 10);
  stroke(c, '#8a6244', 2, () => { c.moveTo(-14, 44); c.lineTo(-10, 66); c.moveTo(14, 44); c.lineTo(10, 66); });
  c.fillStyle = '#b87a48'; c.beginPath(); c.roundRect(-16, 64, 32, 22, 5); c.fill();
  c.fillStyle = '#8a5832'; c.fillRect(-16, 64, 32, 5);
  oval(c, 0, 0, 52, 58, pal[0]);
  c.save(); c.beginPath(); c.ellipse(0, 0, 52, 58, 0, 0, 7); c.clip();
  oval(c, 0, 0, 24, 62, pal[1]);
  c.fillStyle = '#ffffff30'; c.fillRect(-54, -60, 54, 120);
  c.restore();
  c.fillStyle = pal[0]; c.fillRect(-16, 48, 32, 8);
  c.restore();
}

export function sunface(c, t, got) {
  const s = 1 + (got ? Math.sin(t * 12) * .04 : Math.sin(t * 1.4) * .015);
  c.save(); c.scale(s, s);
  for (const [r, a] of [[195, '16'], [160, '26']]) oval(c, 0, 0, r, r, '#ffe06a' + a);
  c.save(); c.rotate(t * (got ? .8 : .18));
  c.fillStyle = '#ffb83a'; starPoly(c, 0, 0, 118, 152, 16); c.fill();
  c.restore();
  oval(c, 0, 0, 118, 118, '#ffe45a');
  for (const s2 of [-1, 1]) {
    if (got) oval(c, s2 * 34, -8, 10, 13, INK);
    else stroke(c, INK, 7, () => c.arc(s2 * 34, -4, 14, .3, 2.84));
    oval(c, s2 * 60, 18, 14, 9, '#ff8f7a');
  }
  stroke(c, INK, 7, () => c.arc(0, 14, got ? 26 : 16, .3, 2.84));
  c.restore();
}

export function aurora(c, w, hh, t) {
  c.save();
  const cols = ['#56f0b844', '#6ae0ff38', '#b87aff38'];
  for (let b = 0; b < 3; b++) {
    c.beginPath();
    const base = hh * (.18 + b * .09);
    c.moveTo(0, base);
    for (let x = 0; x <= w; x += 40) {
      c.lineTo(x, base + Math.sin(x * .006 + t * (.7 + b * .2) + b * 2) * 34);
    }
    for (let x = w; x >= 0; x -= 40) {
      c.lineTo(x, base + 75 + Math.sin(x * .006 + t * (.7 + b * .2) + b * 2 + 1) * 30);
    }
    c.closePath();
    c.fillStyle = cols[b];
    c.fill();
  }
  c.restore();
}

export function kid(c, i, t, joy) {
  const col = ['#ffcf9a', '#d8c8f8', '#b8e6b0', '#ffd0e0'][i % 4], y = joy ? -Math.abs(Math.sin(t * 9 + i)) * 16 : Math.sin(t * 2 + i) * 1.5;
  c.save(); c.translate(0, y);
  for (const s of [-1, 1]) { oval(c, s * 8, -52, 5, 15, col, s * .2); oval(c, s * 8, -52, 2.5, 10, '#ffb8c8', s * .2); }
  oval(c, 0, -14, 16, 16, col); oval(c, 0, -32, 15, 13, col);
  for (const s of [-1, 1]) { stroke(c, col, 7, () => { c.moveTo(s * 13, -18); c.lineTo(s * 21, joy ? -38 : -26 + Math.sin(t * 6 + i) * 6); }); oval(c, s * 7, -1, 7, 4, col); }
  eyes(c, 0, -34, 5.5, 2.2); smile(c, 0, -29, 4); oval(c, 0, -30.5, 2, 1.4, '#ff8fb0');
  c.restore();
}

export function holder(c, fluff, t, run, dir, up) {
  c.save(); c.scale(dir, 1); const b = Math.abs(Math.sin(t * 11)) * run * 7; c.translate(0, -b);
  for (const s of [-1, 1]) { c.save(); c.translate(s * 7, -4); c.rotate(run * Math.sin(t * 11 + (s > 0 ? 3.14 : 0)) * .9); oval(c, 0, 0, 9, 5, fluff); c.restore(); }
  for (const s of [-1, 1]) { c.save(); c.translate(s * 7 - 2, -52); c.rotate(s * .16 - run * .5 + Math.sin(t * 3 + s) * .06); oval(c, 0, -13, 6, 18, fluff); oval(c, 0, -12, 3, 12, '#ffb8c8'); c.restore(); }
  oval(c, 0, -20, 19, 19, fluff); oval(c, 1, -42, 18, 16, fluff); oval(c, 3, -16, 11, 12, '#ffffff90');
  c.fillStyle = '#ff5a6e'; c.beginPath(); c.roundRect(-15, -31, 31, 7, 3.5); c.fill();
  c.save(); c.translate(-13, -28); c.rotate(.5 + Math.sin(t * 6) * .3); c.beginPath(); c.roundRect(-20, -3, 21, 7, 3); c.fill(); c.restore();
  eyes(c, 5, -44, 6, 2.6); smile(c, 5, -38, 4.5); oval(c, 5, -39.5, 2.2, 1.5, '#ff7fa0');
  stroke(c, fluff, 8, () => { c.moveTo(8, -26); c.lineTo(8 + Math.cos(up) * 19, -28 + Math.sin(up) * 19); });
  c.restore();
}

export function tree(c, h, r, i, t) {
  c.fillStyle = '#9a6a42'; c.beginPath(); c.moveTo(-15, 4); c.lineTo(-8, -h); c.lineTo(8, -h); c.lineTo(15, 4); c.fill();
  const s = Math.sin(t * 1.5 + i) * 4;
  for (const [f, d] of [['#3d9a4e', 6], ['#5fbf5c', 0]]) {
    c.fillStyle = f; c.beginPath();
    for (const [a, b, q] of [[-.62, .1, .6], [.62, .1, .6], [0, -.42, .68], [0, .3, .7]]) {
      c.moveTo(a * r + s + q * r, -h + 40 + b * r + d); c.arc(a * r + s, -h + 40 + b * r + d, q * r, 0, 7);
    }
    c.fill();
  }
  for (let k = 0; k < 4; k++) oval(c, Math.cos(k * 2 + i) * r * .5 + s, -h + 40 + Math.sin(k * 3 + i) * r * .5, 5, 5, i % 2 ? '#ff6a5a' : '#ffd86a');
}

export const LOOK = {
  noon:    { name: 'Noon',    top: '#3fa4ec', low: '#c8edff', far: '#9ed6c4', hill: '#8fd672', near: '#6cc25a', cloud: '#fff',    sun: '#fff3b8' },
  gold:    { name: 'Golden',  top: '#5a7fe0', mid: '#e0b0e0', low: '#ffd9a0', far: '#c9a8c8', hill: '#c8c060', near: '#8fb84e', cloud: '#fff0dc', sun: '#ffe08a' },
  rain:    { name: 'Rain',    top: '#6a90b8', low: '#d4e8f0', far: '#9cc0c4', hill: '#84c486', near: '#58ac64', cloud: '#e8f0f6', sun: '#fff8d8' },
  night:   { name: 'Night',   top: '#0f1748', low: '#4a569c', far: '#34437c', hill: '#2c5568', near: '#20445a', cloud: '#8090c8', sun: '#fff3c8', night: true },
  dusk:    { name: 'Dusk',    top: '#4a55b8', mid: '#c890d0', low: '#ffb8a0', far: '#b088b8', hill: '#8aa868', near: '#5e9458', cloud: '#ffe0dc', sun: '#ffd0a0' },
  dawn:    { name: 'Dawn',    top: '#6c88e0', mid: '#f2b8c8', low: '#ffe4b8', far: '#c0a8cc', hill: '#a6c882', near: '#72b462', cloud: '#fff4ec', sun: '#ffe8a8' },
  mint:    { name: 'Mint',    top: '#46c0c8', low: '#d8f8ee', far: '#9ad8cc', hill: '#84dc88', near: '#5ac46a', cloud: '#fff',    sun: '#fff8c8' },
  peach:   { name: 'Peach',   top: '#ff8a70', mid: '#ffc08a', low: '#fff0c0', far: '#d8a69a', hill: '#c8b85a', near: '#92ac48', cloud: '#fff6ea', sun: '#fff4b0' },
  storm:   { name: 'Storm',   top: '#3c527a', mid: '#6e84a8', low: '#b8c8dc', far: '#6f869c', hill: '#5a946c', near: '#3e7c52', cloud: '#cfdce8', sun: '#f0f4ff' },
  snow:    { name: 'Snow',    top: '#5e96d4', low: '#e6f4ff', far: '#b6d2e8', hill: '#d6eaf8', near: '#eef7ff', cloud: '#fff',    sun: '#fffce0' },
  aurora:  { name: 'Aurora',  top: '#0c1c3e', mid: '#184464', low: '#346880', far: '#204864', hill: '#245864', near: '#1c4452', cloud: '#74a8b8', sun: '#d8fff0', night: true, aurora: true },
  blossom: { name: 'Blossom', top: '#6bb4f2', mid: '#c8e4ff', low: '#ffe4f0', far: '#d8b4cc', hill: '#98d88a', near: '#6ec468', cloud: '#fff4fa', sun: '#fff5c8' },
  autumn:  { name: 'Autumn',  top: '#4a88cc', mid: '#a8cce0', low: '#ffe4b8', far: '#c49a74', hill: '#d49a4c', near: '#b87638', cloud: '#fff8ee', sun: '#ffe69a' },
  sea:     { name: 'Seaside', top: '#2aa4d8', low: '#b8f0f4', far: '#68b8d0', hill: '#7cd0b0', near: '#e8d49a', cloud: '#fff',    sun: '#fff6b8' },
  candy:   { name: 'Candy',   top: '#7a68d8', mid: '#d89ce8', low: '#ffd0e4', far: '#b894cc', hill: '#88b88e', near: '#629c70', cloud: '#fff0f8', sun: '#ffe8c0' },
};
