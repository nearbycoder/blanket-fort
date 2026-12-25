// The rooms the piano can be in, painted once, and the things on them that move.
const TAU = Math.PI * 2;
const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, w | 0); c.height = Math.max(1, h | 0); return [c, c.getContext('2d')]; };
const sky = (c, w, h, ...s) => { const g = c.createLinearGradient(0, 0, 0, h); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); c.fillStyle = g; c.fillRect(0, 0, w, h); };
const glow = (c, x, y, r, col) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, col.slice(0, 7) + '00'); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };
const dot = (c, x, y, a, b = a, r = 0) => { c.beginPath(); c.ellipse(x, y, a, b, r, 0, TAU); c.fill(); };

export const LOOK = {
  piano: ['#0a1f3a', '#7fe0ff'],
  xylo: ['#2d6b2a', '#fff3a8'],
  marimba: ['#3e1c14', '#ffb86a'],
  celesta: ['#17365e', '#c8f0ff'],
  box: ['#7a2450', '#ffe0a0'],
  harp: ['#3d2e68', '#ffd8a8'],
  kalimba: ['#4f2418', '#ffd27a'],
  flute: ['#184232', '#b8f5c4'],
  organ: ['#2a1440', '#ffb84a'],
  accordion: ['#521d2a', '#ffe3a8'],
  brass: ['#1e2752', '#ffd23a'],
  banjo: ['#4c2b16', '#ffe49c'],
  steel: ['#0e4b64', '#9ef5e8'],
  chimes: ['#20264c', '#d8d0ff'],
  bubbles: ['#0b4a6a', '#a8fff0'],
  cats: ['#1a1d52', '#ffd23a'],
  frogs: ['#143d2c', '#9ef59c'],
  birds: ['#285678', '#ffe6a8'],
};

export function room(toy, w, h) {
  const [cv, c] = sheet(w, h);
  if (toy === 'piano') {
    sky(c, w, h, '#0d2348', '#2b6fae', '#7fc4e6');
    for (let i = 0; i < 7; i++) { c.fillStyle = i % 2 ? '#a3303c' : '#c23b48'; const x = i * w / 6 - w / 12; c.beginPath(); c.moveTo(x, 0); c.lineTo(x + w / 6 + 2, 0); c.quadraticCurveTo(x + w / 12, h * .2, x, 0); c.fill(); }
    for (const s of [0, 1]) { const x = s ? w : 0, d = s ? -1 : 1; for (let i = 0; i < 4; i++) { c.fillStyle = i % 2 ? '#a3303c' : '#c9444f'; c.beginPath(); c.moveTo(x + d * i * w * .027, 0); c.quadraticCurveTo(x + d * (i * w * .027 + w * .05), h * .4, x + d * i * w * .02, h); c.lineTo(x, h); c.lineTo(x, 0); c.fill(); } }
    for (let i = 0; i < 50; i++) { c.fillStyle = '#ffffff55'; dot(c, i * 131 % w, i * 71 % (h * .5), 1.5); }
    glow(c, w / 2, h * .25, w * .4, '#ffffff33');
  } else if (toy === 'xylo') {
    sky(c, w, h, '#7fd8f0', '#d6f7d0', '#8fd06a');
    glow(c, w * .8, h * .16, 160, '#fff6b8cc'); c.fillStyle = '#fff3a0'; dot(c, w * .8, h * .16, 34);
    for (const [y, a, f, k] of [[.42, 40, '#7cc46a', .006], [.52, 30, '#58a84e', .009], [.62, 24, '#3f8a3e', .012]]) { c.fillStyle = f; c.beginPath(); c.moveTo(0, h); for (let x = 0; x <= w + 20; x += 20) c.lineTo(x, h * y - Math.sin(x * k + y * 20) * a); c.lineTo(w, h); c.fill(); }
    for (const s of [0, 1]) for (let i = 0; i < 7; i++) { c.save(); c.translate(s ? w + 8 : -8, h * (.16 + i * .1)); c.scale(s ? -1 : 1, 1); c.rotate(-.5 + i * .17); c.fillStyle = ['#2f8a42', '#4bb054', '#1f6e3a'][i % 3]; const L = Math.min(170, w * .22); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(L * .5, -30, L, 0); c.quadraticCurveTo(L * .5, 30, 0, 0); c.fill(); c.strokeStyle = '#ffffff3a'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 0); c.lineTo(L * .9, 0); c.stroke(); c.restore(); }
  } else if (toy === 'marimba') {
    sky(c, w, h, '#2c1416', '#6b2d24', '#c96a3a');
    for (let i = 0; i < 45; i++) { c.fillStyle = '#fff3c477'; dot(c, i * 113 % w, i * 61 % (h * .42), 1.4); }
    for (let i = 0; i < 12; i++) { const x = (i + .4) * w / 11, th = h * (.22 + (i % 3) * .06); c.fillStyle = i % 2 ? '#23161c' : '#2f1c20'; c.beginPath(); c.moveTo(x, h * .58 - th); c.lineTo(x - 34, h * .65); c.lineTo(x + 34, h * .65); c.fill(); }
    glow(c, w * .5, h * .56, 220, '#ff983a99');
    c.fillStyle = '#5c2d18'; c.fillRect(w * .5 - 42, h * .55, 84, 14);
  } else if (toy === 'celesta') {
    sky(c, w, h, '#102448', '#2a5a96', '#9ad4f5');
    glow(c, w * .5, h * .28, Math.min(w * .45, 340), '#ffffff55');
    for (let i = 0; i < 5; i++) { const x = w * (.12 + i * .19), archW = Math.min(110, w * .15); c.strokeStyle = '#ffffff30'; c.lineWidth = 5; c.beginPath(); c.moveTo(x - archW / 2, h * .62); c.lineTo(x - archW / 2, h * .26); c.arc(x, h * .26, archW / 2, Math.PI, 0); c.lineTo(x + archW / 2, h * .62); c.stroke(); }
    for (let i = 0; i < 65; i++) { c.fillStyle = '#ffffff88'; dot(c, i * 97 % w, i * 53 % (h * .58), i % 4 ? 1.5 : 2.6); }
  } else if (toy === 'box') {
    sky(c, w, h, '#5a1a44', '#b0487a', '#f0a0a8');
    c.strokeStyle = '#ffe0a033'; c.lineWidth = 3;
    for (let y = 0, j = 0; y < h; y += 58, j++) for (let x = (j % 2) * 40; x < w + 40; x += 80) { c.beginPath(); c.moveTo(x, y - 40); c.quadraticCurveTo(x + 8, y - 8, x + 40, y); c.quadraticCurveTo(x + 8, y + 8, x, y + 40); c.quadraticCurveTo(x - 8, y + 8, x - 40, y); c.quadraticCurveTo(x - 8, y - 8, x, y - 40); c.stroke(); }
    glow(c, w / 2, h * .3, Math.min(w * .5, 360), '#fff0c099');
    c.strokeStyle = '#ffd98a'; c.lineWidth = 12; c.beginPath(); c.ellipse(w / 2, h * .3, Math.min(w * .3, 210), h * .24, 0, 0, TAU); c.stroke(); c.fillStyle = '#ffffff22'; c.fill();
  } else if (toy === 'harp') {
    sky(c, w, h, '#46377a', '#a86da8', '#ffc49b');
    glow(c, w * .5, h * .42, Math.min(w * .5, 320), '#ffe6b088');
    for (let i = 0; i < 40; i++) { c.fillStyle = '#ffffff88'; dot(c, i * 127 % w, i * 47 % (h * .36), 1.4); }
    for (let i = 0; i < 9; i++) { const x = w * (i / 8), y = h * (.46 + Math.sin(i * 1.6) * .05); c.fillStyle = '#fff5ea88'; dot(c, x, y, 56, 26); dot(c, x + 36, y + 8, 42, 22); }
  } else if (toy === 'kalimba') {
    sky(c, w, h, '#481d30', '#b84b36', '#f7b25a');
    glow(c, w * .5, h * .44, 180, '#fff0a8bb');
    c.fillStyle = '#ffe89c'; dot(c, w * .5, h * .44, 58);
    c.fillStyle = '#4f2418'; c.fillRect(0, h * .52, w, h * .48);
    for (const [tx, s] of [[.16, 1], [.82, .85]]) { const x = w * tx, y = h * .52; c.fillStyle = '#2e1510'; c.fillRect(x - 5 * s, y - 76 * s, 10 * s, 78 * s); dot(c, x, y - 76 * s, 68 * s, 18 * s); dot(c, x - 34 * s, y - 64 * s, 36 * s, 12 * s); }
  } else if (toy === 'flute') {
    sky(c, w, h, '#103428', '#256b4d', '#7cc99c');
    glow(c, w * .3, h * .2, 180, '#e8ffd055');
    for (let i = 0; i < 12; i++) { const x = w * (i / 11) + (i % 2 ? 12 : -8), bw = 11 + (i % 3) * 5; c.fillStyle = i % 2 ? '#1b573c' : '#2a7852'; c.fillRect(x, 0, bw, h * .65); c.fillStyle = '#8fe0a855'; for (let y = 30; y < h * .62; y += 54) c.fillRect(x - 1, y, bw + 2, 4); }
  } else if (toy === 'organ') {
    sky(c, w, h, '#1c0d30', '#4a2560', '#7a3f66');
    const n = Math.max(9, Math.floor(w / 58));
    for (let i = 0; i < n; i++) { const x = w * (i + .5) / n, k = Math.abs(i - (n - 1) / 2) / (n / 2), top = h * (.06 + (1 - k) * .16 + (i % 2) * .04), pw = w / n * .74, g = c.createLinearGradient(x - pw / 2, 0, x + pw / 2, 0); g.addColorStop(0, '#8a5a1a'); g.addColorStop(.3, '#ffe9a8'); g.addColorStop(.6, '#d99a34'); g.addColorStop(1, '#6a4010'); c.fillStyle = g; c.beginPath(); c.roundRect(x - pw / 2, top, pw, h * .56 - top, [pw / 2, pw / 2, 0, 0]); c.fill(); c.fillStyle = '#2a1410'; c.beginPath(); c.moveTo(x - pw * .26, h * .47); c.quadraticCurveTo(x, h * .425, x + pw * .26, h * .47); c.fill(); }
    for (const x of [.05, .95]) { glow(c, w * x, h * .4, 130, '#ffb84a88'); c.fillStyle = '#fff3d6'; c.fillRect(w * x - 9, h * .41, 18, 70); }
  } else if (toy === 'accordion') {
    sky(c, w, h, '#281736', '#6b2d4a', '#c96b64');
    for (let i = 0; i < 8; i++) { const x = i * w / 7, aw = w / 7; c.fillStyle = i % 2 ? '#e64d5c' : '#fff2dc'; c.beginPath(); c.moveTo(x, 0); c.lineTo(x + aw, 0); c.lineTo(x + aw, h * .14); c.quadraticCurveTo(x + aw / 2, h * .2, x, h * .14); c.fill(); }
    c.strokeStyle = '#3a222a'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, h * .22); c.quadraticCurveTo(w * .5, h * .34, w, h * .22); c.stroke();
    for (let i = 1; i < 12; i++) { const u = i / 12, x = w * u, y = h * (.22 + Math.sin(u * Math.PI) * .06); glow(c, x, y, 22, '#ffe48a88'); c.fillStyle = '#fff6c4'; dot(c, x, y, 4.5); }
  } else if (toy === 'brass') {
    sky(c, w, h, '#172350', '#314f96', '#7294d8');
    c.strokeStyle = '#ffd23a'; c.lineWidth = 3;
    for (const y0 of [.12, .24]) { c.beginPath(); c.moveTo(0, h * y0); c.quadraticCurveTo(w * .5, h * (y0 + .12), w, h * y0); c.stroke(); for (let i = 1; i < 13; i++) { const u = i / 13, x = w * u, y = h * (y0 + Math.sin(u * Math.PI) * .06); c.fillStyle = ['#ff5f7a', '#ffd23a', '#6ae08a', '#fff3d6'][i % 4]; c.beginPath(); c.moveTo(x - 12, y); c.lineTo(x + 12, y); c.lineTo(x, y + 26); c.fill(); } }
    glow(c, w * .5, h * .45, 220, '#ffd23a44');
  } else if (toy === 'banjo') {
    sky(c, w, h, '#6fb8e6', '#f2cf8d', '#d98c4a');
    glow(c, w * .22, h * .2, 140, '#fff3b8bb'); c.fillStyle = '#fff2a8'; dot(c, w * .22, h * .2, 32);
    c.fillStyle = '#8c3b2b'; c.beginPath(); c.moveTo(w * .66, h * .6); c.lineTo(w * .66, h * .38); c.lineTo(w * .78, h * .28); c.lineTo(w * .9, h * .38); c.lineTo(w * .9, h * .6); c.fill();
    c.strokeStyle = '#fff3dc'; c.lineWidth = 3; c.strokeRect(w * .74, h * .42, w * .08, h * .14);
    c.fillStyle = '#c9883a'; c.fillRect(0, h * .52, w, h * .48);
  } else if (toy === 'steel') {
    sky(c, w, h, '#46c6e8', '#8ee6e0', '#ffe3a8');
    glow(c, w * .75, h * .18, 150, '#fff7c4cc'); c.fillStyle = '#fff6b0'; dot(c, w * .75, h * .18, 34);
    c.fillStyle = '#189ab4'; c.fillRect(0, h * .44, w, h * .2);
    c.fillStyle = '#f2d29b'; c.fillRect(0, h * .54, w, h * .46);
    for (const s of [0, 1]) for (let i = 0; i < 5; i++) { c.save(); c.translate(s ? w + 10 : -10, h * (.1 + i * .07)); c.scale(s ? -1 : 1, 1); c.rotate(-.3 + i * .22); c.fillStyle = i % 2 ? '#248c52' : '#32a866'; const L = Math.min(180, w * .24); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(L * .5, -24, L, 6); c.quadraticCurveTo(L * .5, 16, 0, 0); c.fill(); c.restore(); }
  } else if (toy === 'chimes') {
    sky(c, w, h, '#191f48', '#424982', '#9b8cc2');
    for (let i = 0; i < 60; i++) { c.fillStyle = '#ffffff88'; dot(c, i * 109 % w, i * 67 % (h * .46), 1.4); }
    for (const [px, py] of [[.18, .22], [.82, .2]]) { c.strokeStyle = '#ffe2a0'; c.lineWidth = 2; c.beginPath(); c.moveTo(w * px, 0); c.lineTo(w * px, h * py); c.stroke(); glow(c, w * px, h * py + 24, 90, '#ffd98a88'); c.fillStyle = '#ffe5a8'; c.beginPath(); c.roundRect(w * px - 14, h * py, 28, 42, 10); c.fill(); }
    for (let i = 0; i < 5; i++) { const x = w * .5 + (i - 2) * 18, len = 62 + Math.abs(i - 2) * 18; c.fillStyle = '#d8e4ff'; c.beginPath(); c.roundRect(x - 4, h * .1, 8, len, 4); c.fill(); }
  } else if (toy === 'bubbles') {
    sky(c, w, h, '#4fd0e0', '#1f8fb8', '#0b4a6a');
    for (let i = 0; i < 6; i++) { c.fillStyle = '#ffffff12'; c.beginPath(); const x = w * i / 5; c.moveTo(x - 20, 0); c.lineTo(x + 40, 0); c.lineTo(x + 150 - i * 40, h); c.lineTo(x - 80 - i * 40, h); c.fill(); }
    for (const s of [0, 1]) for (let i = 0; i < 6; i++) { const x = s ? w - 14 - i * w * .024 : 14 + i * w * .024; c.strokeStyle = ['#1f9a6a', '#ff7aa8', '#2fc48a', '#ffb04a'][i % 4]; c.lineCap = 'round'; c.lineWidth = 11; c.beginPath(); c.moveTo(x, h * .62); c.bezierCurveTo(x + 20, h * .5, x - 20, h * .42, x + 5, h * (.32 + i * .035)); c.stroke(); }
  } else if (toy === 'cats') {
    sky(c, w, h, '#0e1140', '#38408f', '#8a6ab0');
    for (let i = 0; i < 90; i++) { c.fillStyle = i % 7 ? '#ffffffaa' : '#ffe98a'; dot(c, i * 137 % w, i * 83 % (h * .55), i % 7 ? 1.2 : 2.2); }
    glow(c, w * .76, h * .2, 170, '#fff2b888'); c.fillStyle = '#fff2c4'; dot(c, w * .76, h * .2, 52); c.fillStyle = '#ecd79a'; dot(c, w * .76 - 16, h * .2 - 10, 11); dot(c, w * .76 + 18, h * .2 + 14, 8);
    for (let i = 0, x = -20; x < w; i++) { const b = 70 + i * 47 % 60, top = h * (.5 - (i * 37 % 13) / 100); c.fillStyle = i % 2 ? '#22265e' : '#2b3074'; c.fillRect(x, top, b, h); c.beginPath(); c.moveTo(x - 6, top); c.lineTo(x + b / 2, top - 34); c.lineTo(x + b + 6, top); c.fill(); c.fillStyle = '#ffd98a'; for (let j = 0; j < 3; j++) if ((i + j) % 3) c.fillRect(x + 12 + j * 21, top + 16 + (j % 2) * 26, 11, 15); x += b + 3; }
  } else if (toy === 'frogs') {
    sky(c, w, h, '#0e2832', '#1c524a', '#266e58');
    glow(c, w * .24, h * .2, 140, '#e8ffd088'); c.fillStyle = '#f2ffd8'; dot(c, w * .24, h * .2, 38);
    for (let i = 0; i < 55; i++) { c.fillStyle = '#ffffff66'; dot(c, i * 139 % w, i * 59 % (h * .4), 1.3); }
    for (let i = 0; i < 7; i++) { const x = w * (.08 + i * .14), y = h * (.48 + (i % 2) * .06); c.fillStyle = '#3aa862'; dot(c, x, y, 42, 14); c.fillStyle = '#ff98b8'; if (i % 2) dot(c, x + 8, y - 5, 9, 6); }
  } else if (toy === 'birds') {
    sky(c, w, h, '#78ccf0', '#bce8f8', '#fff0c8');
    glow(c, w * .22, h * .18, 150, '#fff8c8cc'); c.fillStyle = '#fff5b8'; dot(c, w * .22, h * .18, 32);
    c.strokeStyle = '#6e4730'; c.lineWidth = 10; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-10, h * .28); c.quadraticCurveTo(w * .24, h * .34, w * .44, h * .22); c.moveTo(w + 10, h * .26); c.quadraticCurveTo(w * .74, h * .36, w * .56, h * .24); c.stroke();
    for (let i = 0; i < 14; i++) { c.fillStyle = i % 2 ? '#ffb3cb' : '#ffe3ed'; dot(c, (i * 83) % w, h * (.18 + (i % 4) * .045), 9, 6, i); }
  }
  return cv;
}

// the little extras that move behind the lights
export function extras(c, toy, w, h, t, loud) {
  if (toy === 'piano') {
    c.save(); c.globalCompositeOperation = 'lighter';
    for (const [x, k, col] of [[.2, 1, '#ffd98a'], [.8, -1, '#a8e0ff'], [.5, .4, '#ffb0d8']]) {
      const a = Math.sin(t * .7 + x * 9) * .22 * k, g = c.createLinearGradient(0, 0, 0, h * .8);
      g.addColorStop(0, col + (loud > .1 ? '77' : '44')); g.addColorStop(1, col + '00');
      c.fillStyle = g; c.beginPath(); c.moveTo(w * x, -10); c.lineTo(w * x + a * h - 60, h * .8); c.lineTo(w * x + a * h + 60, h * .8); c.fill();
    }
    c.restore();
  } else if (toy === 'xylo') {
    for (let i = 0; i < 6; i++) {
      const x = (i * .19 + t * .012 * (1 + i % 3)) % 1.1 * w, y = h * (.2 + i * .05) + Math.sin(t * 1.5 + i * 2) * 22, f = Math.abs(Math.sin(t * 9 + i));
      c.fillStyle = ['#ff8fc4', '#ffd23a', '#7a9bff'][i % 3]; dot(c, x - 6 * f, y, 7 * f + 1, 9, .5); dot(c, x + 6 * f, y, 7 * f + 1, 9, -.5);
      c.fillStyle = '#3a2a1a'; dot(c, x, y, 1.8, 7);
    }
  } else if (toy === 'marimba') {
    for (let i = 0; i < 16; i++) {
      const u = (t * (.18 + (i % 4) * .04) + i * .19) % 1;
      const x = w * .5 + Math.sin(t * 2 + i * 2.1) * (24 + u * 90), y = h * .56 - u * h * .42;
      c.fillStyle = `rgba(255,${170 + (i % 3) * 30},80,${(1 - u) * (.65 + loud * .35)})`;
      dot(c, x, y, 2 + (1 - u) * 3);
    }
  } else if (toy === 'celesta') {
    for (let i = 0; i < 24; i++) {
      const u = (t * (.04 + (i % 5) * .012) + i * .13) % 1;
      const x = ((i * .137) % 1) * w + Math.sin(t * 1.1 + i) * 18, y = u * h * .65;
      c.fillStyle = `rgba(255,255,255,${.4 + .5 * Math.sin(t * 3 + i)})`;
      dot(c, x, y, 2 + (i % 3) * 1.5);
    }
  } else if (toy === 'box') {
    const s = Math.min(1.3, h / 620), x = w / 2, y = h * .46, a = t * (1 + loud * 2.5), q = Math.cos(a);
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = '#ffd98a'; dot(c, 0, 8, 58, 12); c.fillStyle = '#e0a850'; dot(c, 0, 4, 44, 8);
    c.strokeStyle = '#ffe3cf'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -44); c.moveTo(0, -30); c.lineTo(-24 * q, -20); c.stroke();
    c.fillStyle = '#ff8fc4'; c.beginPath(); c.moveTo(0, -84); c.quadraticCurveTo(48, -54 + q * 6, 52, -44); for (let i = 0; i < 6; i++) c.quadraticCurveTo(44 - i * 17.5, -34, 35 - i * 17.5, -44); c.quadraticCurveTo(-40, -58 - q * 6, 0, -84); c.fill();
    c.fillStyle = '#ffb3d9'; c.beginPath(); c.roundRect(-10, -106, 20, 30, 8); c.fill();
    c.strokeStyle = '#ffe3cf'; c.beginPath(); c.moveTo(-8, -100); c.quadraticCurveTo(-40 * q, -120, -8 * q, -152); c.moveTo(8, -100); c.quadraticCurveTo(40 * q, -120, 8 * q, -152); c.stroke();
    c.fillStyle = '#fff3d6'; dot(c, 0, -122, 14); for (const k of [-1, 1]) dot(c, k * 7, -143, 4.5, 14, k * .12);
    if (Math.sin(a) > -.2) { c.fillStyle = '#5a1a44'; dot(c, -5 + q * 3, -123, 1.8, 2.4); dot(c, 5 + q * 3, -123, 1.8, 2.4); c.fillStyle = '#ff8fa8'; dot(c, q * 3, -117, 2, 1.5); }
    c.restore();
  } else if (toy === 'harp') {
    for (let i = 0; i < 12; i++) {
      const x = (w * (.08 + i * .085) + t * 10) % (w + 40) - 20, y = h * (.15 + (i % 4) * .08) + Math.sin(t * 1.4 + i) * 12;
      c.fillStyle = `rgba(255,240,190,${.35 + .45 * Math.sin(t * 3 + i)})`;
      dot(c, x, y, 2.2 + (i % 2) * 1.4);
    }
  } else if (toy === 'kalimba') {
    for (let i = 0; i < 14; i++) {
      const x = (w * (i * .083) + Math.sin(t * .7 + i) * 26 + w) % w, y = h * (.22 + (i % 5) * .06) + Math.cos(t * 1.1 + i) * 10;
      c.fillStyle = `rgba(255,235,150,${.3 + .45 * Math.abs(Math.sin(t * 2 + i))})`;
      dot(c, x, y, 2.2);
    }
  } else if (toy === 'flute') {
    for (let i = 0; i < 14; i++) {
      const x = w * (.07 + i * .068) + Math.sin(t * 1.2 + i * 1.7) * 24, y = h * (.18 + (i % 5) * .08) + Math.cos(t * 1.6 + i) * 16;
      const a = .25 + .65 * Math.abs(Math.sin(t * 2.2 + i));
      c.fillStyle = `rgba(220,255,150,${a})`; dot(c, x, y, 3.2);
    }
  } else if (toy === 'organ') {
    for (const x of [.05, .95]) { c.fillStyle = '#ffd23a'; dot(c, w * x + Math.sin(t * 8 + x) * 1.5, h * .4 - 6, 6, 13 + Math.sin(t * 11 + x * 9) * 2); c.fillStyle = '#fff'; dot(c, w * x, h * .4 - 2, 3, 6); }
    if (loud > .05) for (let i = 0; i < 6; i++) { const u = (t * .7 + i / 6) % 1; c.fillStyle = `rgba(255,255,255,${(1 - u) * .35 * Math.min(1, loud * 2)})`; dot(c, w * (.15 + i * .14), h * .14 - u * 60, 8 + u * 18); }
  } else if (toy === 'accordion') {
    for (let i = 0; i < 10; i++) {
      const u = (i + 1) / 11, x = w * u, y = h * (.22 + Math.sin(u * Math.PI) * .06);
      c.fillStyle = `rgba(255,244,180,${.25 + .45 * Math.sin(t * 3.5 + i + loud * 4)})`;
      dot(c, x, y, 9 + loud * 6);
    }
  } else if (toy === 'brass') {
    for (let i = 0; i < 14; i++) {
      const u = (t * .12 + i * .09) % 1, x = w * ((i * .17 + .06) % .92) + Math.sin(t * 3 + i) * 12, y = u * h * .55;
      c.fillStyle = ['#ffd23a', '#ff6f91', '#7fe0ff', '#fff'][i % 4];
      c.fillRect(x, y, 6, 6);
    }
  } else if (toy === 'banjo') {
    for (let i = 0; i < 12; i++) {
      const x = (i * .11 * w + t * 22) % (w + 20) - 10, y = h * (.18 + (i % 4) * .08) + Math.sin(t * 1.8 + i) * 14;
      c.fillStyle = '#fffbe0aa'; dot(c, x, y, 3);
    }
  } else if (toy === 'steel') {
    for (let i = 0; i < 18; i++) {
      const x = (i * .061 * w + Math.sin(t + i) * 10 + w) % w, y = h * (.46 + (i % 4) * .02);
      c.fillStyle = `rgba(255,255,255,${.2 + .5 * Math.abs(Math.sin(t * 2.5 + i))})`;
      c.fillRect(x, y, 14, 2.5);
    }
  } else if (toy === 'chimes') {
    for (let i = 0; i < 12; i++) {
      const u = (t * .07 + i * .12) % 1, x = (w * (i * .09 + .05) + Math.sin(t * 1.5 + i) * 28) % w, y = u * h * .6;
      c.fillStyle = '#ffd8e8bb'; dot(c, x, y, 5, 3, t + i);
    }
  } else if (toy === 'cats') {
    const u = (t * .06) % 1.6;
    if (u < 1) { c.strokeStyle = '#fff9'; c.lineWidth = 2; c.beginPath(); c.moveTo(w * u, h * .1 + u * 60); c.lineTo(w * u - 40, h * .1 + u * 60 - 16); c.stroke(); }
  } else if (toy === 'bubbles') {
    for (let i = 0; i < 16; i++) { const u = (t * (.04 + i % 4 * .012) + i * .137) % 1, x = (i * .091 + .04) * w + Math.sin(t + i) * 14; c.strokeStyle = '#ffffff88'; c.lineWidth = 2; c.beginPath(); c.arc(x, h * (1 - u), 5 + i % 5 * 3, 0, TAU); c.stroke(); }
  } else if (toy === 'frogs') {
    for (let i = 0; i < 12; i++) {
      const x = w * (.08 + i * .08) + Math.sin(t * 1.4 + i) * 20, y = h * (.18 + (i % 4) * .08) + Math.cos(t * 1.7 + i) * 12;
      c.fillStyle = `rgba(210,255,140,${.25 + .6 * Math.abs(Math.sin(t * 2.6 + i))})`; dot(c, x, y, 3.2);
    }
  } else if (toy === 'birds') {
    for (let i = 0; i < 10; i++) {
      const u = (t * .05 + i * .14) % 1, x = (w * (i * .11) + Math.sin(t * 1.2 + i) * 20) % w, y = u * h * .55;
      c.fillStyle = '#ffc8daaa'; dot(c, x, y, 5, 3, t * 1.4 + i);
    }
  }
}

const FUR = [['#ff9d4a', '#ffd2a0'], ['#5a628f', '#8c93b8'], ['#fff3e0', '#ffc9a0'], ['#3a3348', '#6a5f80'], ['#c98a5a', '#fff0d8'], ['#b9bfe0', '#e6e9f8'], ['#ffcf6a', '#fff0c0']];
export function cat(c, x, y, s, i, p, t) {
  const [a, b] = FUR[i % 7];
  c.save(); c.translate(x, y - p * s * .3); c.scale(s / 44 * (1 - p * .06), s / 44 * (1 + p * .16)); c.rotate(p ? Math.sin(t * 14) * .05 : Math.sin(t * 1.3 + i) * .05);
  c.fillStyle = a; c.beginPath(); c.moveTo(-20, -8); c.lineTo(-19, -31); c.lineTo(-4, -20); c.lineTo(4, -20); c.lineTo(19, -31); c.lineTo(20, -8); c.fill();
  dot(c, 0, -3, 22, 19); c.fillStyle = b; dot(c, 0, 5, 12, 9); c.fillStyle = '#1a1433';
  if (p > .15) {
    c.strokeStyle = '#1a1433'; c.lineWidth = 2.5; c.lineCap = 'round';
    for (const k of [-9, 9]) { c.beginPath(); c.arc(k, -5, 4, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); }
    c.fillStyle = '#7a1f3a'; dot(c, 0, 6, 5 + p, 4 + p * 7);
  } else {
    const k = (t + i * .7) % 4 < .13 ? .15 : 1;
    dot(c, -9, -6, 3.3, 4.3 * k); dot(c, 9, -6, 3.3, 4.3 * k);
    c.fillStyle = '#ff8fa8'; dot(c, 0, 1, 2.6, 1.8);
    c.strokeStyle = '#1a1433'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-5, 5); c.quadraticCurveTo(-2, 8, 0, 4); c.quadraticCurveTo(2, 8, 5, 5); c.stroke();
  }
  c.restore();
}

const FROGS = [['#48b85a', '#b8f09c'], ['#3ea67a', '#a8f0c8'], ['#6ac44a', '#d4f5a0'], ['#2f9468', '#98e6be'], ['#5ab84a', '#c6f296']];
export function frog(c, x, y, s, i, p, t) {
  const [a, b] = FROGS[i % 5];
  c.save(); c.translate(x, y - p * s * .34); c.scale(s / 44 * (1 + p * .12), s / 44 * (1 + p * .14));
  c.fillStyle = a; dot(c, 0, 0, 22, 16); dot(c, -11, -14, 8, 8); dot(c, 11, -14, 8, 8);
  c.fillStyle = '#fff'; dot(c, -11, -15, 5, 5); dot(c, 11, -15, 5, 5);
  c.fillStyle = '#14261a'; const k = (t + i * .9) % 4.5 < .12 ? .2 : 1; dot(c, -11, -15, 2.5, 2.8 * k); dot(c, 11, -15, 2.5, 2.8 * k);
  c.fillStyle = b; dot(c, 0, 6, 13 + p * 5, 8 + p * 4);
  if (p > .15) { c.fillStyle = '#c94868'; dot(c, 0, 3, 7 + p * 2, 4 + p * 5); }
  else { c.strokeStyle = '#1a4224'; c.lineWidth = 2; c.beginPath(); c.arc(0, 0, 10, .15 * Math.PI, .85 * Math.PI); c.stroke(); }
  c.restore();
}

const BIRDS = [['#ff7a90', '#ffd2dc'], ['#5ac4ff', '#d0f2ff'], ['#ffd23a', '#fff4b8'], ['#9a84ff', '#e4dcff'], ['#ff9d4a', '#ffe0bd'], ['#5ad69a', '#c8f8e0']];
export function bird(c, x, y, s, i, p, t) {
  const [a, b] = BIRDS[i % 6];
  c.save(); c.translate(x, y - p * s * .36); c.scale(s / 44, s / 44); c.rotate(p ? Math.sin(t * 16) * .08 : Math.sin(t * 2 + i) * .04);
  c.fillStyle = a; dot(c, 0, -2, 18, 17); dot(c, 0, -20, 4, 7, -.3); dot(c, 4, -19, 3.5, 6, .3);
  c.fillStyle = b; dot(c, 0, 5, 11, 9);
  c.fillStyle = '#1a1433'; const k = (t + i * .6) % 3.8 < .12 ? .2 : 1; dot(c, -7, -6, 2.8, 3.2 * k); dot(c, 7, -6, 2.8, 3.2 * k);
  c.fillStyle = '#ff9d2e';
  if (p > .15) {
    c.beginPath(); c.moveTo(-5, -1); c.lineTo(0, -6 - p * 3); c.lineTo(5, -1); c.fill();
    c.fillStyle = '#a82a40'; dot(c, 0, 2, 4.5, 3 + p * 3);
    c.fillStyle = '#ff9d2e'; c.beginPath(); c.moveTo(-4, 4); c.lineTo(0, 8 + p * 3); c.lineTo(4, 4); c.fill();
  } else {
    c.beginPath(); c.moveTo(-5, 0); c.lineTo(5, 0); c.lineTo(0, 6); c.fill();
  }
  c.restore();
}

const S = (b) => `<svg viewBox="0 0 48 48">${b}</svg>`;
export const ICON = {
  piano: S('<rect x="4" y="10" width="40" height="28" rx="5" fill="#1d2c50"/><path d="M8 14h9v20H8zM19.5 14h9v20h-9zM31 14h9v20h-9z" fill="#fff"/><path d="M15 14h6v11h-6zM27 14h6v11h-6z" fill="#1d2c50"/>'),
  xylo: S('<path d="M7 12v24M41 16v16" stroke="#a86a2a" stroke-width="4"/><g stroke-width="7" stroke-linecap="round"><path d="M10 10v28" stroke="#ff5f7a"/><path d="M19.5 11v26" stroke="#ffb02e"/><path d="M29 12.5v23" stroke="#5fd06a"/><path d="M38 14v20" stroke="#4aa8ff"/></g><path d="M14 44L34 22" stroke="#7a4a2a" stroke-width="3"/><circle cx="35" cy="21" r="5" fill="#fff" stroke="#7a4a2a" stroke-width="2"/>'),
  marimba: S('<path d="M6 16h36" stroke="#5a2e1a" stroke-width="4"/><g stroke-linecap="round" stroke-width="6"><path d="M10 11v26" stroke="#9e4324"/><path d="M19 12v24" stroke="#b8542e"/><path d="M28 13v22" stroke="#cf6738"/><path d="M37 14v20" stroke="#e08046"/></g><circle cx="24" cy="24" r="5" fill="#ffd27a" stroke="#5a2e1a" stroke-width="2"/>'),
  celesta: S('<rect x="6" y="10" width="36" height="28" rx="7" fill="#5da8e8"/><path d="M11 17h7v16h-7zM20.5 17h7v16h-7zM30 17h7v16h-7z" fill="#f4fbff"/><path d="M16 17h5v9h-5zM26 17h5v9h-5z" fill="#1b4378"/><path d="M24 5l1.6 3.4L29 10l-3.4 1.6L24 15l-1.6-3.4L19 10l3.4-1.6z" fill="#fff6b8"/>'),
  box: S('<rect x="6" y="24" width="36" height="18" rx="4" fill="#d9689a"/><path d="M8 24L14 8h22l5 16z" fill="#ff9cc4"/><circle cx="25" cy="15" r="4" fill="#fff3d6"/><path d="M25 18l7 8H18z" fill="#fff"/><path d="M42 32h4v-5" stroke="#ffcf6a" stroke-width="3" fill="none"/>'),
  harp: S('<path d="M14 40V10c8 0 12 6 22 4v26z" fill="none" stroke="#f2b84b" stroke-width="5" stroke-linejoin="round"/><path d="M19 13v25M24 15v23M29 16v22M34 15v23" stroke="#fff3d0" stroke-width="2"/><rect x="10" y="38" width="28" height="5" rx="2" fill="#d99426"/>'),
  kalimba: S('<rect x="10" y="8" width="28" height="32" rx="7" fill="#c97a3a" stroke="#7a4018" stroke-width="2"/><circle cx="24" cy="30" r="6" fill="#4f2418"/><g stroke="#e8eef8" stroke-width="2.5" stroke-linecap="round"><path d="M16 10v13"/><path d="M20 10v16"/><path d="M24 10v18"/><path d="M28 10v16"/><path d="M32 10v13"/></g>'),
  flute: S('<path d="M8 34L34 8l6 6L14 40z" fill="#70c288" stroke="#245c3c" stroke-width="2"/><circle cx="20" cy="28" r="2.2" fill="#183d28"/><circle cx="25" cy="23" r="2.2" fill="#183d28"/><circle cx="30" cy="18" r="2.2" fill="#183d28"/>'),
  organ: S('<g fill="#ffcf6a" stroke="#9a6414" stroke-width="2"><rect x="6" y="18" width="8" height="24" rx="4"/><rect x="15" y="11" width="8" height="31" rx="4"/><rect x="24" y="5" width="8" height="37" rx="4"/><rect x="33" y="14" width="8" height="28" rx="4"/></g><path d="M8 33h4M17 33h4M26 33h4M35 33h4" stroke="#5a3408" stroke-width="3"/>'),
  accordion: S('<rect x="5" y="11" width="10" height="26" rx="3" fill="#e64d5c"/><rect x="33" y="11" width="10" height="26" rx="3" fill="#e64d5c"/><path d="M15 13h18v22H15z" fill="#fff2dc"/><path d="M19 13v22M24 13v22M29 13v22" stroke="#3a222a" stroke-width="2.5"/><circle cx="10" cy="19" r="2" fill="#fff"/><circle cx="10" cy="29" r="2" fill="#fff"/>'),
  brass: S('<circle cx="23" cy="26" r="12" fill="none" stroke="#f5be38" stroke-width="5"/><path d="M32 18l11-8v18l-11-6z" fill="#ffd966" stroke="#b87e14" stroke-width="2"/><circle cx="23" cy="26" r="5" fill="#d9941e"/>'),
  banjo: S('<path d="M29 19L41 7" stroke="#8a4f24" stroke-width="5" stroke-linecap="round"/><circle cx="20" cy="28" r="13" fill="#fff4d6" stroke="#a66026" stroke-width="4"/><path d="M15 33L39 9" stroke="#5c361a" stroke-width="2"/><rect x="16" y="29" width="8" height="3" rx="1" fill="#7a421c" transform="rotate(-45 20 30)"/>'),
  steel: S('<ellipse cx="24" cy="25" rx="18" ry="13" fill="#8cd8e6" stroke="#2c6f82" stroke-width="3"/><ellipse cx="24" cy="25" rx="7" ry="5" fill="#d8f7fc"/><circle cx="14" cy="23" r="3" fill="#d8f7fc"/><circle cx="34" cy="23" r="3" fill="#d8f7fc"/><circle cx="24" cy="15" r="2.5" fill="#d8f7fc"/><circle cx="24" cy="34" r="2.5" fill="#d8f7fc"/>'),
  chimes: S('<path d="M10 10h28" stroke="#c9944a" stroke-width="4" stroke-linecap="round"/><g stroke="#d8e6ff" stroke-width="4" stroke-linecap="round"><path d="M14 12v18"/><path d="M20.5 12v24"/><path d="M27.5 12v28"/><path d="M34 12v20"/></g><circle cx="24" cy="39" r="4" fill="#ffd26a"/>'),
  bubbles: S('<circle cx="19" cy="28" r="14" fill="#7fe8ff"/><circle cx="35" cy="14" r="8" fill="#b8f6ff"/><circle cx="38" cy="36" r="5" fill="#b8f6ff"/><circle cx="14" cy="23" r="4" fill="#fff"/><circle cx="32.5" cy="11.5" r="2.5" fill="#fff"/>'),
  cats: S('<path d="M8 6l10 7h12l10-7v20a16 15 0 0 1-32 0z" fill="#ff9d4a"/><circle cx="17" cy="22" r="3" fill="#1d2350"/><circle cx="31" cy="22" r="3" fill="#1d2350"/><ellipse cx="24" cy="32" rx="5" ry="6" fill="#7a1f3a"/>'),
  frogs: S('<circle cx="15" cy="15" r="7" fill="#48b85a"/><circle cx="33" cy="15" r="7" fill="#48b85a"/><ellipse cx="24" cy="28" rx="18" ry="13" fill="#48b85a"/><circle cx="15" cy="15" r="3.5" fill="#fff"/><circle cx="33" cy="15" r="3.5" fill="#fff"/><circle cx="15" cy="15" r="1.8" fill="#16291a"/><circle cx="33" cy="15" r="1.8" fill="#16291a"/><path d="M15 30q9 7 18 0" fill="none" stroke="#1b4d24" stroke-width="3" stroke-linecap="round"/>'),
  birds: S('<circle cx="24" cy="26" r="14" fill="#5ac4ff"/><ellipse cx="24" cy="31" rx="9" ry="7" fill="#d8f5ff"/><circle cx="19" cy="22" r="2.6" fill="#182246"/><circle cx="29" cy="22" r="2.6" fill="#182246"/><path d="M20 26h8l-4 6z" fill="#ff9d2e"/>'),
};
