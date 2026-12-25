// All 24 musicians across 3 bands. Each is drawn about 120 tall with its feet on 0,0.
// p: { b: how hard it was just hit, t, off: asleep, row }
import { KITS, TRACKS } from './voices.js';

const INK = '#1c1240', TAU = 7;
const dot = (c, x, y, rx, ry = rx, a = 0) => { c.beginPath(); c.ellipse(x, y, rx, ry, a, 0, TAU); c.fill(); };
const eyes = (c, p, xs, y, r) => {
  for (const x of xs) {
    if (p.off) {
      c.strokeStyle = INK; c.lineWidth = 3; c.lineCap = 'round';
      c.beginPath(); c.arc(x, y - 2, r * .8, .3, 2.84); c.stroke();
    } else {
      const k = (p.t + x * .003) % 3.7 < .12 ? .12 : 1;
      c.fillStyle = '#fff'; dot(c, x, y, r, r * k * (1 + p.b * .2));
      c.fillStyle = INK; dot(c, x + Math.sin(p.t * .7) * r * .25, y, r * .55, r * .55 * k);
      c.fillStyle = '#fff'; dot(c, x + r * .2 + Math.sin(p.t * .7) * r * .25, y - r * .25 * k, r * .18);
    }
  }
};
const botEyes = (c, p, xs, y, r, glow = '#5fe0ff') => {
  for (const x of xs) {
    if (p.off) {
      c.strokeStyle = glow; c.lineWidth = 3; c.lineCap = 'round';
      c.beginPath(); c.moveTo(x - r, y); c.lineTo(x + r, y); c.stroke();
    } else {
      const k = (p.t + x * .004) % 3.4 < .1 ? .18 : 1;
      c.fillStyle = glow;
      c.beginPath(); c.roundRect(x - r, y - r * k, r * 2, r * 2 * k * (1 + p.b * .18), 4); c.fill();
      c.fillStyle = '#fff';
      dot(c, x - r * .25, y - r * .25 * k, r * .28);
    }
  }
};
const smile = (c, x, y, w, o) => {
  c.fillStyle = '#6a123c';
  c.beginPath(); c.moveTo(x - w, y); c.quadraticCurveTo(x, y + 5 + o * 3, x + w, y); c.quadraticCurveTo(x, y + 13 + o * 26, x - w, y); c.fill();
};
const feet = (c, col, xs) => { c.fillStyle = col; for (const x of xs) dot(c, x, -4, 13, 7); };

export const CREW = {
  // ==================== KIT 0: FORT BAND ====================
  boom(c, p, col) {
    feet(c, '#c93a58', [-24, 24]); c.fillStyle = '#c93a58'; dot(c, -36, -100, 12); dot(c, 36, -100, 12);
    c.fillStyle = col; c.beginPath(); c.roundRect(-52, -104, 104, 100, 44); c.fill();
    c.fillStyle = '#ffe9d6'; dot(c, 0, -46, 37 + p.b * 6, 35 + p.b * 6); c.strokeStyle = '#ffd23a'; c.lineWidth = 5; c.stroke();
    c.fillStyle = '#ffb98a'; dot(c, 0, -46, 15 + p.b * 14);
    eyes(c, p, [-19, 19], -89, 10); smile(c, 0, -73, 9, p.b * .6);
    const q = -.6 + p.b * 1.1; c.strokeStyle = '#7a4a2a'; c.lineWidth = 5; c.lineCap = 'round';
    for (const s of [-1, 1]) { c.save(); c.translate(s * 50, -62); c.scale(s, 1); c.rotate(q); c.beginPath(); c.moveTo(0, 0); c.lineTo(18, -34); c.stroke(); c.fillStyle = '#fff'; dot(c, 19, -37, 9); c.restore(); }
  },
  clack(c, p, col) {
    feet(c, '#c97a10', [-20, 20]); const o = p.off ? .02 : .12 + p.b * .75;
    c.fillStyle = '#c97a10'; c.beginPath(); c.roundRect(-34, -58, 68, 54, 20); c.fill();
    c.save(); c.translate(-40, -56);
    c.fillStyle = '#6a123c'; c.beginPath(); c.moveTo(6, 2); c.lineTo(86, 2); c.lineTo(86, -10 - o * 40); c.fill();
    c.fillStyle = col; c.beginPath(); c.roundRect(-4, 0, 96, 22, 11); c.fill();
    c.fillStyle = '#fff'; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(26 + i * 11, 1); c.lineTo(31 + i * 11, -9); c.lineTo(36 + i * 11, 1); c.fill(); }
    c.rotate(-o * .8);
    c.fillStyle = col; c.beginPath(); c.roundRect(-6, -28, 100, 27, 13); c.fill();
    c.fillStyle = '#fff'; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(26 + i * 11, -2); c.lineTo(31 + i * 11, 8); c.lineTo(36 + i * 11, -2); c.fill(); }
    dot(c, 20, -32, 15); c.fillStyle = col; dot(c, 20, -34, 16, 14);
    eyes(c, p, [14, 32], -34, 10); c.fillStyle = INK; dot(c, 84, -21, 2.5); c.restore();
  },
  tisk(c, p, col) {
    feet(c, '#b99a14', [-10, 10]); c.strokeStyle = '#d8dcef'; c.lineWidth = 6; c.beginPath(); c.moveTo(0, -6); c.lineTo(0, -116); c.stroke();
    c.fillStyle = '#8f7af0'; dot(c, 0, -48, 27, 31); eyes(c, p, [-10, 10], -56, 8.5); smile(c, 0, -40, 8, p.b);
    for (const [y, s] of [[-86 + p.b * 5, 1], [-94 - p.b * 13, -1]]) {
      c.save(); c.translate(0, y); c.rotate(Math.sin(p.t * 22) * p.b * .22 * s);
      const g = c.createLinearGradient(-54, 0, 54, 0); g.addColorStop(0, '#d9a800'); g.addColorStop(.35, '#fff6b0'); g.addColorStop(.6, col); g.addColorStop(1, '#d9a800');
      c.fillStyle = g; c.beginPath(); c.moveTo(-55, 0); c.quadraticCurveTo(0, -20 * s, 55, 0); c.quadraticCurveTo(0, 3 * s, -55, 0); c.fill(); c.restore();
    }
    c.fillStyle = '#ff6f91'; dot(c, 0, -119 - p.b * 8, 6);
  },
  bop(c, p, col) {
    c.strokeStyle = '#3f9d45'; c.lineCap = 'round';
    const w = (u) => Math.sin(u * 4 - p.t * 3) * 9 * (1 + p.b * 1.6) * Math.sin(u * 3.1);
    c.lineWidth = 40; c.beginPath(); for (let i = 0; i <= 14; i++) c.lineTo(w(i / 14), -20 - i * 5.2); c.stroke();
    c.strokeStyle = col; c.lineWidth = 33; c.stroke();
    c.strokeStyle = '#ffffff55'; c.lineWidth = 3;
    for (let i = 0; i < 4; i++) { const u = .1 + i * .19; c.beginPath(); c.moveTo(w(u) - 15, -20 - u * 73); c.quadraticCurveTo(w(u), -12 - u * 73, w(u) + 15, -20 - u * 73); c.stroke(); }
    const y = -98 - p.b * 6; c.fillStyle = col; dot(c, 0, y, 31, 25); eyes(c, p, [-12, 12], y - 7, 9.5); smile(c, 0, y + 6, 15, p.b);
    c.fillStyle = '#6a4fd0'; c.beginPath(); c.roundRect(-25, y - 29, 50, 7, 3); c.roundRect(-16, y - 47, 32, 20, 4); c.fill();
    c.fillStyle = '#ff5f7a'; c.fillRect(-16, y - 34, 32, 5);
  },
  ting(c, p, col) {
    feet(c, '#2aa0a8', [-13, 13]); const a = Math.sin(p.t * 9) * p.b * .3;
    c.save(); c.translate(0, -112); c.rotate(a);
    c.fillStyle = '#ffd23a'; dot(c, 0, 2, 9); c.fillStyle = '#c98a00'; dot(c, Math.sin(p.t * 11) * p.b * 14, 102, 10);
    const g = c.createLinearGradient(-46, 0, 46, 0); g.addColorStop(0, '#22a8b8'); g.addColorStop(.35, '#d8fdff'); g.addColorStop(.6, col); g.addColorStop(1, '#22a8b8');
    c.fillStyle = g; c.beginPath(); c.moveTo(0, 6); c.bezierCurveTo(34, 8, 26, 64, 48, 88); c.quadraticCurveTo(0, 106, -48, 88); c.bezierCurveTo(-26, 64, -34, 8, 0, 6); c.fill();
    eyes(c, p, [-12, 12], 45, 9.5); smile(c, 0, 60, 9, p.b); c.fillStyle = '#ff9ac8'; dot(c, -23, 60, 5, 3.5); dot(c, 23, 60, 5, 3.5); c.restore();
  },
  oooh(c, p, col) {
    [[-31, .72, '#9ab8ff', 2], [31, .8, '#8f7af0', 1], [0, 1, col, 0]].forEach(([x, s, f, r]) => {
      const b = p.row === undefined || p.row === r || r === 1 ? p.b : p.b * .5;
      c.save(); c.translate(x, 0); c.scale(s, s * (1 + b * .09)); c.fillStyle = f;
      c.beginPath(); c.moveTo(-27, 0); c.lineTo(-27, -64); c.arc(0, -64, 27, Math.PI, 0); c.lineTo(27, 0);
      for (let i = 0; i < 3; i++) c.quadraticCurveTo(22 - i * 18, -10, 9 - i * 18, 0); c.fill();
      eyes(c, p, [-10, 10], -66, 7.5); c.fillStyle = '#6a123c'; if (!p.off) dot(c, 0, -43, 6 + b * 3, 4 + b * 12); c.restore();
    });
  },
  blah(c, p, col) {
    feet(c, '#7a45d0', [-26, 26]); const o = p.off ? 0 : .15 + p.b;
    c.fillStyle = col; c.beginPath(); c.moveTo(-52, -6); c.bezierCurveTo(-66, -60, -52, -92, 0, -92); c.bezierCurveTo(52, -92, 66, -60, 52, -6); c.quadraticCurveTo(0, 4, -52, -6); c.fill();
    dot(c, -26, -90, 19); dot(c, 26, -90, 19); eyes(c, p, [-26, 26], -92, 13.5);
    c.fillStyle = '#6a123c'; dot(c, 0, -46 + o * 4, 38 - o * 6, 4 + o * 25);
    c.save(); c.clip(); c.fillStyle = '#ff6f91'; dot(c, 0, -22 + o * 14, 22, 15);
    c.fillStyle = '#fff'; c.beginPath(); c.roundRect(-13, -76 + o * 2, 12, 14 + o * 6, 3); c.roundRect(1, -76 + o * 2, 12, 14 + o * 6, 3); c.fill(); c.restore();
  },
  zoo(c, p, col) {
    const k = ['#7fd05a', '#ffe06a', '#8c93b8', '#fff', '#ffb3d6'][p.row ?? 0], up = p.off ? -6 : 8 + p.b * 34;
    c.save(); c.translate(0, -56 - up); c.fillStyle = k;
    if (p.row === 2) { c.beginPath(); c.moveTo(-24, -8); c.lineTo(-22, -34); c.lineTo(0, -20); c.lineTo(22, -34); c.lineTo(24, -8); c.fill(); }
    else if (p.row === 0) { dot(c, -15, -22, 11); dot(c, 15, -22, 11); }
    else if (p.row === 4) { dot(c, -20, -20, 13); dot(c, 20, -20, 13); }
    dot(c, 0, 4, 28, 27);
    if (p.row === 3) { c.fillStyle = INK; dot(c, -17, -8, 10, 12); c.fillStyle = '#ffb3c8'; dot(c, 0, 13, 17, 10); }
    if (p.row === 1) { c.fillStyle = '#ff8a2a'; dot(c, 0, 11, 15, 6 + p.b * 5); }
    eyes(c, p, p.row === 0 ? [-15, 15] : [-11, 11], p.row === 0 ? -22 : -3, 8);
    if (p.row !== 1) smile(c, 0, 10, 9, p.b * .7); c.restore();
    c.fillStyle = col; c.beginPath(); c.roundRect(-46, -58, 92, 56, 9); c.fill();
    c.fillStyle = '#0002'; c.fillRect(-46, -58, 92, 9);
    c.fillStyle = '#ffe45c';
    for (let i = 0; i < 3; i++) { c.save(); c.translate(-27 + i * 27, -27); c.rotate(p.t * (i - 1) * .5); c.beginPath(); for (let j = 0; j < 10; j++) { const a = j * .6283, q = j % 2 ? 4.5 : 10; c.lineTo(Math.sin(a) * q, -Math.cos(a) * q); } c.fill(); c.restore(); }
    c.save(); c.translate(-46, -58); c.rotate(-1.9 - p.b * .3); c.fillStyle = '#d95aa8'; c.fillRect(0, -6, 40, 7); c.restore();
    c.save(); c.translate(46, -58); c.rotate(-1.24 + p.b * .3); c.fillStyle = '#d95aa8'; c.fillRect(0, -6, 40, 7); c.restore();
  },

  // ==================== KIT 1: ARCADE BOTS ====================
  subbot(c, p, col) {
    feet(c, '#2d3766', [-26, 26]);
    // Bouncy spring antennas
    c.strokeStyle = '#9db4ff'; c.lineWidth = 4; c.lineCap = 'round';
    for (const s of [-1, 1]) {
      const sway = Math.sin(p.t * 6 + s) * 4 + s * p.b * 8;
      c.beginPath(); c.moveTo(s * 24, -100); c.lineTo(s * 28 + sway, -120 - p.b * 6); c.stroke();
      c.fillStyle = '#ffd23a'; dot(c, s * 28 + sway, -123 - p.b * 6, 7);
    }
    // Boombox chassis
    c.fillStyle = col; c.beginPath(); c.roundRect(-52, -104, 104, 96, 18); c.fill();
    c.fillStyle = '#182147'; c.beginPath(); c.roundRect(-42, -96, 84, 24, 9); c.fill();
    botEyes(c, p, [-18, 18], -84, 7.5, '#5fe0ff');
    // Pulsing woofer belly
    const r = 30 + p.b * 8;
    c.fillStyle = '#182147'; dot(c, 0, -40, r);
    c.strokeStyle = '#ffd23a'; c.lineWidth = 4; c.stroke();
    c.fillStyle = '#ff85a8'; dot(c, 0, -40, 14 + p.b * 10);
    c.fillStyle = '#fff'; dot(c, -4, -44, 4);
  },
  zapper(c, p, col) {
    feet(c, '#3a2c6b', [-18, 18]);
    // Tesla coil arms snapping lightning
    const open = .2 + p.b * .7;
    for (const s of [-1, 1]) {
      c.save(); c.translate(s * 34, -56); c.rotate(s * (-open));
      c.strokeStyle = '#dce6ff'; c.lineWidth = 7; c.lineCap = 'round';
      c.beginPath(); c.moveTo(0, 0); c.lineTo(s * 22, -26); c.stroke();
      c.fillStyle = '#ffd23a'; dot(c, s * 23, -28, 8);
      c.restore();
    }
    if (p.b > .25 && !p.off) {
      c.strokeStyle = '#fff78c'; c.lineWidth = 4;
      c.beginPath(); c.moveTo(-46, -86); c.lineTo(-14, -98 - p.b * 12); c.lineTo(8, -82); c.lineTo(46, -86); c.stroke();
    }
    // Rounded zapper body
    c.fillStyle = col; c.beginPath(); c.roundRect(-38, -88, 76, 80, 22); c.fill();
    c.fillStyle = '#1d1845'; c.beginPath(); c.roundRect(-28, -76, 56, 30, 10); c.fill();
    botEyes(c, p, [-13, 13], -61, 7, '#ffe94a');
    // Lightning bolt badge
    c.fillStyle = '#fff78c';
    c.beginPath(); c.moveTo(4, -40); c.lineTo(-9, -24); c.lineTo(1, -24); c.lineTo(-5, -10); c.lineTo(11, -28); c.lineTo(1, -28); c.closePath(); c.fill();
  },
  static(c, p, col) {
    const hover = p.off ? 0 : Math.sin(p.t * 4) * 5 + p.b * 10;
    // Tractor shimmer underneath
    if (!p.off) {
      c.fillStyle = '#5fe0ff33';
      c.beginPath(); c.moveTo(-22, -40 - hover); c.lineTo(22, -40 - hover); c.lineTo(36 + p.b * 12, -2); c.lineTo(-36 - p.b * 12, -2); c.fill();
    }
    c.save(); c.translate(0, -64 - hover); c.rotate(Math.sin(p.t * 14) * p.b * .18);
    // Glass dome
    c.fillStyle = '#b9f3ff'; c.beginPath(); c.arc(0, -8, 30, Math.PI, 0); c.fill();
    c.fillStyle = '#182452'; c.beginPath(); c.arc(0, -8, 22, Math.PI, 0); c.fill();
    botEyes(c, p, [-9, 9], -18, 5.5, '#ffe94a');
    // Saucer disc
    c.fillStyle = col; dot(c, 0, -4, 54, 15);
    c.fillStyle = '#182452'; dot(c, 0, -2, 46, 8);
    for (let i = -3; i <= 3; i++) {
      c.fillStyle = (Math.floor(p.t * 8) + i + 4) % 2 ? '#ff5f98' : '#32e2ff';
      dot(c, i * 13, -3, 4 + p.b * 1.5);
    }
    c.restore();
  },
  nebula(c, p, col) {
    // Slinky zig-zag synth legs
    c.strokeStyle = '#70ffd0'; c.lineWidth = 6; c.lineCap = 'round';
    for (const s of [-18, 18]) {
      c.beginPath(); c.moveTo(s, -4);
      for (let i = 1; i <= 4; i++) c.lineTo(s + (i % 2 ? 7 : -7) * (1 + p.b * .5), -4 - i * 8);
      c.stroke();
    }
    const y = -36 - p.b * 8;
    c.fillStyle = col; c.beginPath(); c.roundRect(-42, y - 72, 84, 72, 20); c.fill();
    // Visor
    c.fillStyle = '#10243d'; c.beginPath(); c.roundRect(-32, y - 62, 64, 24, 9); c.fill();
    botEyes(c, p, [-14, 14], y - 50, 6.5, '#70ffd0');
    // Oscilloscope screen
    c.fillStyle = '#0c1b30'; c.beginPath(); c.roundRect(-30, y - 32, 60, 24, 7); c.fill();
    c.strokeStyle = '#ffd23a'; c.lineWidth = 3; c.beginPath();
    const freq = 2 + (p.row ?? 0) * .8;
    for (let i = 0; i <= 16; i++) {
      const x = -26 + i * 3.25;
      const wy = y - 20 + Math.sin(i * freq * .5 + p.t * 10) * (3 + p.b * 7);
      if (i === 0) c.moveTo(x, wy); else c.lineTo(x, wy);
    }
    c.stroke();
  },
  pixel(c, p, col) {
    feet(c, '#1c6d9c', [-18, 18]);
    // Gameboy / CRT body
    c.fillStyle = col; c.beginPath(); c.roundRect(-40, -104, 80, 96, 14); c.fill();
    c.fillStyle = '#102145'; c.beginPath(); c.roundRect(-31, -95, 62, 46, 8); c.fill();
    botEyes(c, p, [-14, 14], -75, 7, '#70ffd0');
    // Pixel smile
    c.fillStyle = '#ffd23a';
    c.fillRect(-10, -59, 20, 4 + p.b * 6);
    // D-pad & A/B buttons
    c.fillStyle = '#102145'; c.fillRect(-26, -33, 18, 6); c.fillRect(-20, -39, 6, 18);
    c.fillStyle = '#ff5f98'; dot(c, 18, -32, 6.5 + p.b * 2);
    c.fillStyle = '#ffd23a'; dot(c, 8, -22, 6.5 + p.b * 2);
    // Floating pixel star on top
    if (!p.off) {
      c.fillStyle = '#ffd23a';
      const sy = -114 - p.b * 12 + Math.sin(p.t * 5) * 3;
      c.fillRect(-5, sy - 5, 10, 10); c.fillRect(-2, sy - 9, 4, 18); c.fillRect(-9, sy - 2, 18, 4);
    }
  },
  beam(c, p, col) {
    // Trio of floating crystal prisms pulsing in chord harmony
    [[-30, -32, .74, '#5fe0ff', 2], [30, -36, .78, '#ff86d0', 1], [0, -18, 1, col, 0]].forEach(([x, y0, s, f, r]) => {
      const b = p.row === undefined || p.row === r || r === 1 ? p.b : p.b * .45;
      const bob = p.off ? 0 : Math.sin(p.t * 3.5 + r * 2) * 5 + b * 12;
      c.save(); c.translate(x, y0 - bob); c.scale(s, s * (1 + b * .1));
      c.fillStyle = f;
      c.beginPath(); c.moveTo(0, -78); c.lineTo(28, -42); c.lineTo(0, -4); c.lineTo(-28, -42); c.closePath(); c.fill();
      c.fillStyle = '#ffffff44';
      c.beginPath(); c.moveTo(0, -78); c.lineTo(14, -42); c.lineTo(0, -4); c.closePath(); c.fill();
      botEyes(c, p, [-9, 9], -45, 5.5, '#fff');
      c.restore();
    });
  },
  bleep(c, p, col) {
    feet(c, '#5c2d9c', [-22, 22]);
    // Domed retro droid
    c.fillStyle = col;
    c.beginPath(); c.arc(0, -64, 44, Math.PI, 0); c.lineTo(44, -12); c.quadraticCurveTo(0, -2, -44, -12); c.closePath(); c.fill();
    c.fillStyle = '#1b1140'; c.beginPath(); c.roundRect(-34, -84, 68, 26, 12); c.fill();
    botEyes(c, p, [-14, 14], -71, 7, '#ff9ad0');
    // Equalizer bar mouth that dances to hits
    c.fillStyle = '#1b1140'; c.beginPath(); c.roundRect(-32, -48, 64, 28, 8); c.fill();
    const bars = 6;
    for (let i = 0; i < bars; i++) {
      const h = p.off ? 3 : 4 + Math.abs(Math.sin(p.t * 8 + i + (p.row ?? 0))) * (6 + p.b * 16);
      c.fillStyle = ['#5fe0ff', '#7be07a', '#ffd23a', '#ff5f98', '#c96bff', '#5fe0ff'][i];
      c.fillRect(-27 + i * 9.4, -24 - h, 7, h);
    }
  },
  astro(c, p, col) {
    // Arcade cabinet dome popping pixel icons per row (1-up, zap, ufo, spring, bumper)
    const up = p.off ? -4 : 6 + p.b * 28, row = p.row ?? 0;
    c.save(); c.translate(0, -62 - up);
    if (row === 0) { // 1-up mushroom
      c.fillStyle = '#39e89b'; c.beginPath(); c.arc(0, -8, 26, Math.PI, 0); c.fill();
      c.fillStyle = '#fff'; dot(c, -11, -17, 6); dot(c, 11, -17, 6); dot(c, 0, -24, 5);
      c.fillStyle = '#ffe9c6'; c.beginPath(); c.roundRect(-16, -8, 32, 22, 8); c.fill();
      eyes(c, p, [-7, 7], 2, 4.5);
    } else if (row === 1) { // Zap bolt
      c.fillStyle = '#ffe94a';
      c.beginPath(); c.moveTo(6, -34); c.lineTo(-16, -4); c.lineTo(0, -4); c.lineTo(-8, 20); c.lineTo(18, -10); c.lineTo(2, -10); c.closePath(); c.fill();
    } else if (row === 2) { // Mini UFO
      c.fillStyle = '#5fe0ff'; c.beginPath(); c.arc(0, -10, 16, Math.PI, 0); c.fill();
      c.fillStyle = '#c96bff'; dot(c, 0, -8, 28, 9);
      eyes(c, p, [-6, 6], -14, 4);
    } else if (row === 3) { // Bouncy spring
      c.strokeStyle = '#ff9e2c'; c.lineWidth = 6; c.lineCap = 'round';
      c.beginPath(); for (let i = 0; i <= 5; i++) c.lineTo(i % 2 ? 18 : -18, 12 - i * 9); c.stroke();
      c.fillStyle = '#ff477e'; dot(c, 0, -34, 14, 8);
    } else { // Star bumper
      c.fillStyle = '#ffd23a'; c.beginPath();
      for (let j = 0; j < 10; j++) { const a = j * .6283 + p.t * 2, q = j % 2 ? 12 : 26; c.lineTo(Math.sin(a) * q, -10 - Math.cos(a) * q); }
      c.fill(); eyes(c, p, [-7, 7], -10, 4.5);
    }
    c.restore();
    // Arcade cabinet base
    c.fillStyle = col; c.beginPath(); c.roundRect(-44, -60, 88, 56, 10); c.fill();
    c.fillStyle = '#181340'; c.beginPath(); c.roundRect(-36, -50, 72, 22, 6); c.fill();
    c.fillStyle = '#32e2ff'; c.fillRect(-28, -42, 16, 6);
    c.fillStyle = '#ffd23a'; dot(c, 12, -39, 5); c.fillStyle = '#39e89b'; dot(c, 25, -39, 5);
    c.fillStyle = '#ffd23a'; c.beginPath(); c.roundRect(-24, -22, 48, 12, 4); c.fill();
    c.fillStyle = '#181340'; c.fillRect(-6, -19, 12, 6);
  },

  // ==================== KIT 2: WOODLAND FOLK ====================
  stump(c, p, col) {
    feet(c, '#6b3a24', [-28, 28]);
    // Sprouting leaf ears
    for (const s of [-1, 1]) {
      c.save(); c.translate(s * 34, -96); c.rotate(s * (.45 - p.b * .3));
      c.fillStyle = '#6bc95b'; dot(c, s * 10, -8, 16, 8, s * -.4);
      c.restore();
    }
    // Hollow wooden stump body
    c.fillStyle = '#8b4e2f'; c.beginPath(); c.roundRect(-48, -100, 96, 94, 24); c.fill();
    c.fillStyle = col; c.beginPath(); c.roundRect(-42, -96, 84, 86, 20); c.fill();
    // Wood ring drum belly
    c.fillStyle = '#f5d7a8'; dot(c, 0, -40, 32 + p.b * 6, 30 + p.b * 6);
    c.strokeStyle = '#b57440'; c.lineWidth = 3.5; c.stroke();
    c.beginPath(); c.arc(0, -40, 17 + p.b * 5, 0, TAU); c.stroke();
    eyes(c, p, [-18, 18], -80, 9); smile(c, 0, -66, 9, p.b * .6);
    // Acorn mallets
    const q = -.5 + p.b * 1.05; c.strokeStyle = '#5e341d'; c.lineWidth = 5; c.lineCap = 'round';
    for (const s of [-1, 1]) {
      c.save(); c.translate(s * 46, -58); c.scale(s, 1); c.rotate(q);
      c.beginPath(); c.moveTo(0, 0); c.lineTo(18, -30); c.stroke();
      c.fillStyle = '#d9984a'; dot(c, 19, -34, 8);
      c.fillStyle = '#6b3a24'; c.beginPath(); c.arc(19, -36, 8, Math.PI, 0); c.fill();
      c.restore();
    }
  },
  woody(c, p, col) {
    // Resonant log perch
    c.fillStyle = '#7d4628'; c.beginPath(); c.roundRect(-46, -32, 92, 28, 12); c.fill();
    c.fillStyle = '#e8c18b'; dot(c, 42, -18, 8, 12);
    // Woodpecker bobbing forward to peck on hits!
    c.save(); c.translate(-8, -32); c.rotate(p.b * .42);
    // Tail feathers
    c.fillStyle = '#332459'; c.beginPath(); c.moveTo(-22, -12); c.lineTo(-42, 4); c.lineTo(-28, 8); c.closePath(); c.fill();
    // Plump body
    c.fillStyle = col; dot(c, 0, -34, 28, 34);
    c.fillStyle = '#fff3d6'; dot(c, 10, -28, 16, 22);
    // Red crest & head
    c.fillStyle = '#e84855'; c.beginPath(); c.moveTo(-18, -74); c.quadraticCurveTo(0, -96, 16, -72); c.fill();
    c.fillStyle = col; dot(c, 4, -62, 22, 20);
    // Sharp wooden beak
    c.fillStyle = '#ffd23a'; c.beginPath(); c.moveTo(22, -66); c.lineTo(50, -58); c.lineTo(22, -52); c.closePath(); c.fill();
    eyes(c, p, [10], -64, 8.5);
    c.restore();
  },
  pip(c, p, col) {
    feet(c, '#8c5a2b', [-14, 14]);
    // Shaking seed-pod maracas!
    const shake = Math.sin(p.t * 24) * p.b * .45;
    for (const s of [-1, 1]) {
      c.save(); c.translate(s * 34, -46); c.rotate(s * .5 + shake * s);
      c.strokeStyle = '#7d4a26'; c.lineWidth = 5; c.lineCap = 'round';
      c.beginPath(); c.moveTo(0, 0); c.lineTo(s * 14, -26); c.stroke();
      c.fillStyle = '#ff9e2c'; dot(c, s * 16, -34, 12, 14);
      c.fillStyle = '#6bc95b'; dot(c, s * 20, -47, 8, 4, s * .5);
      c.restore();
    }
    // Cute golden acorn sprite
    c.fillStyle = col; dot(c, 0, -48, 34, 38);
    // Acorn cap hat
    c.fillStyle = '#8c5328'; c.beginPath(); c.arc(0, -72, 37, Math.PI, 0); c.fill();
    c.strokeStyle = '#663818'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, -108); c.lineTo(6, -120); c.stroke();
    eyes(c, p, [-12, 12], -52, 8.5); smile(c, 0, -36, 9, p.b);
    c.fillStyle = '#ff8a8a'; dot(c, -22, -40, 5, 3.5); dot(c, 22, -40, 5, 3.5);
  },
  pluck(c, p, col) {
    feet(c, '#5d3f2e', [-18, 18]);
    // Cozy mushroom bard
    c.fillStyle = '#fff0d4'; c.beginPath(); c.roundRect(-24, -78, 48, 72, 18); c.fill();
    // Spotted mushroom cap
    c.fillStyle = col; c.beginPath(); c.arc(0, -76, 44, Math.PI, 0); c.closePath(); c.fill();
    c.fillStyle = '#fff5d6'; dot(c, -20, -96, 8); dot(c, 16, -100, 9); dot(c, 0, -86, 6);
    eyes(c, p, [-10, 10], -60, 7.5); smile(c, 0, -46, 7, p.b * .6);
    // Upright gourd bass beside & across
    c.save(); c.translate(22, -40); c.rotate(-.18 - p.b * .08);
    c.fillStyle = '#c97432'; dot(c, 0, 14, 22, 24); dot(c, 0, -10, 15, 16);
    c.strokeStyle = '#6b3a1e'; c.lineWidth = 6; c.beginPath(); c.moveTo(0, -24); c.lineTo(0, -64); c.stroke();
    c.strokeStyle = '#fff4c4'; c.lineWidth = 2;
    const vib = Math.sin(p.t * 36) * p.b * 4;
    for (const sx of [-3, 3]) { c.beginPath(); c.moveTo(sx, -56); c.quadraticCurveTo(sx + vib, -10, sx, 28); c.stroke(); }
    c.restore();
  },
  tock(c, p, col) {
    feet(c, '#23756c', [-18, 18]);
    // Pointy fox/raccoon ears
    c.fillStyle = col;
    for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * 12, -92); c.lineTo(s * 34, -118); c.lineTo(s * 34, -84); c.closePath(); c.fill(); }
    // Body & head
    c.fillStyle = col; c.beginPath(); c.roundRect(-40, -102, 80, 94, 28); c.fill();
    // Cute mask around eyes
    c.fillStyle = '#1b474a'; c.beginPath(); c.roundRect(-30, -90, 60, 22, 11); c.fill();
    eyes(c, p, [-14, 14], -79, 8); smile(c, 0, -63, 8, p.b * .7);
    // Rainbow wooden marimba bars across belly!
    const cols = ['#ff5f7a', '#ffb02e', '#ffe45c', '#7be07a', '#5fe0ff'];
    cols.forEach((mc, i) => {
      const hitBar = (p.row ?? 0) % 5 === i ? p.b * 5 : 0;
      c.fillStyle = mc;
      c.beginPath(); c.roundRect(-32 + i * 13.5, -48 - hitBar, 10, 32 + hitBar, 4); c.fill();
    });
  },
  bellow(c, p, col) {
    feet(c, '#3a5fa8', [-18, 18]);
    // Cozy songbird / puffin body behind accordion
    c.fillStyle = col; dot(c, 0, -66, 36, 44);
    c.fillStyle = '#e8f1ff'; dot(c, 0, -56, 24, 30);
    eyes(c, p, [-12, 12], -86, 8); smile(c, 0, -72, 8, p.b * .7);
    // Pleated red-and-cream accordion stretching wide on hits!
    const spread = 24 + p.b * 18;
    c.fillStyle = '#fff2d6'; c.fillRect(-spread, -52, spread * 2, 34);
    c.strokeStyle = '#d9a46c'; c.lineWidth = 2.5;
    for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(i * spread / 3.5, -52); c.lineTo(i * spread / 3.5, -18); c.stroke(); }
    c.fillStyle = '#e84855';
    c.beginPath(); c.roundRect(-spread - 14, -56, 16, 42, 6); c.roundRect(spread - 2, -56, 16, 42, 6); c.fill();
    c.fillStyle = '#fff'; dot(c, spread + 6, -42, 3); dot(c, spread + 6, -30, 3);
  },
  toot(c, p, col) {
    feet(c, '#7a45c4', [-16, 16]);
    // Fluffy songbird body
    c.fillStyle = col; dot(c, -6, -54, 42, 46);
    c.fillStyle = '#e9d6ff'; dot(c, -6, -40, 26, 26);
    // Cute tuft on head
    c.fillStyle = col; dot(c, -14, -100, 10, 14, -.3); dot(c, 0, -103, 9, 13, .2);
    eyes(c, p, [-20, 4], -68, 9);
    // Brass & wood slide whistle sticking out & sliding with row/hit!
    const slide = 10 + (p.row ?? 0) * 5 + p.b * 14;
    c.save(); c.translate(8, -50); c.rotate(-.15 - p.b * .15);
    c.fillStyle = '#ffd23a'; c.beginPath(); c.roundRect(0, -7, 36, 14, 5); c.fill();
    c.strokeStyle = '#e8eefc'; c.lineWidth = 5; c.beginPath(); c.moveTo(32, 0); c.lineTo(36 + slide, 0); c.stroke();
    c.fillStyle = '#ff5f7a'; dot(c, 38 + slide, 0, 7);
    c.restore();
  },
  critters(c, p, col) {
    // Forest hollow-treehouse popping 5 woodland critters per row (owl, bird, bee, dog, sheep)
    const row = p.row ?? 0, up = p.off ? -4 : 8 + p.b * 34;
    c.save(); c.translate(0, -56 - up);
    if (row === 0) { // Owl
      c.fillStyle = '#b57f50'; dot(c, 0, 2, 27, 26);
      c.beginPath(); c.moveTo(-24, -10); c.lineTo(-18, -28); c.lineTo(-4, -16); c.fill();
      c.beginPath(); c.moveTo(24, -10); c.lineTo(18, -28); c.lineTo(4, -16); c.fill();
      c.fillStyle = '#fff0d6'; dot(c, -11, -2, 11); dot(c, 11, -2, 11);
      eyes(c, p, [-11, 11], -2, 7.5);
      c.fillStyle = '#ff9e2c'; c.beginPath(); c.moveTo(-5, 6); c.lineTo(5, 6); c.lineTo(0, 14); c.fill();
    } else if (row === 1) { // Bluebird
      c.fillStyle = '#5fe0ff'; dot(c, 0, 2, 26, 24);
      dot(c, -22, 4, 10, 6, -.4); dot(c, 22, 4, 10, 6, .4);
      eyes(c, p, [-10, 10], -4, 7.5);
      c.fillStyle = '#ffb02e'; c.beginPath(); c.moveTo(-7, 6); c.lineTo(7, 6); c.lineTo(0, 15 + p.b * 4); c.fill();
    } else if (row === 2) { // Bumblebee
      c.fillStyle = '#d8f6ff'; dot(c, -22, -16, 13, 8, -.4); dot(c, 22, -16, 13, 8, .4);
      c.fillStyle = '#ffe45c'; dot(c, 0, 2, 27, 23);
      c.fillStyle = INK; c.fillRect(-24, 2, 48, 6); c.fillRect(-20, 12, 40, 5);
      eyes(c, p, [-10, 10], -6, 7); smile(c, 0, 4, 7, p.b * .6);
    } else if (row === 3) { // Puppy dog
      c.fillStyle = '#9c5c34'; dot(c, -26, 2, 10, 18, .2); dot(c, 26, 2, 10, 18, -.2);
      c.fillStyle = '#e8b37b'; dot(c, 0, 2, 26, 24);
      eyes(c, p, [-10, 10], -4, 7.5);
      c.fillStyle = INK; dot(c, 0, 6, 6, 4.5); smile(c, 0, 11, 8, p.b * .7);
    } else { // Fluffy sheep
      c.fillStyle = '#fff';
      for (let i = 0; i < 8; i++) { const a = i * .785; dot(c, Math.cos(a) * 18, Math.sin(a) * 15, 13); }
      c.fillStyle = '#4a3d5c'; dot(c, 0, 4, 19, 17);
      eyes(c, p, [-8, 8], 0, 6.5); smile(c, 0, 10, 6, p.b * .6);
    }
    c.restore();
    // Cozy mossy picnic basket / tree-stump box
    c.fillStyle = col; c.beginPath(); c.roundRect(-46, -58, 92, 56, 12); c.fill();
    c.fillStyle = '#6bc95b'; c.beginPath(); c.roundRect(-48, -62, 96, 12, 6); c.fill();
    c.fillStyle = '#fff5d6'; dot(c, -22, -28, 7); dot(c, 0, -28, 7); dot(c, 22, -28, 7);
    c.fillStyle = '#ffd23a'; dot(c, -22, -28, 3); dot(c, 0, -28, 3); dot(c, 22, -28, 3);
  },
};

export function player(c, i, x, y, s, p, kitIdx = 0) {
  const T = KITS[kitIdx]?.tracks[i] ?? TRACKS[i];
  c.save(); c.translate(x, y);
  c.fillStyle = '#00000044'; dot(c, 0, 2, 50 * s, 8 * s);
  const j = p.off ? 0 : p.b;
  c.translate(0, -j * 9 * s);
  c.scale(s * (1 + j * .07), s * (1 - j * .05 + (p.off ? 0 : Math.sin(p.t * 3 + i) * .012)));
  if (p.off) c.globalAlpha = .75;
  CREW[T.id](c, p, T.col);
  c.restore();
}
