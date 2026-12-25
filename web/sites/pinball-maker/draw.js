// How the tables look: twenty-four painted themes, and every part with a face where a face would fit.
import { W, H, R, LANE, SHELL, FLIP, flipEnds, rampAt } from './table.js';
import { bunny } from '/shared/art.js';
import { picture, stamp } from '/shared/scenery.js';

export const THEMES = {
  // Original 8
  pond: { n: 'Pond', bg: ['#1f8f9a', '#145e78'], rail: '#ffd66b', c: ['#ff7aa8', '#ffb03a', '#8be07a'] },
  moon: { n: 'Moon', bg: ['#2b1f72', '#120d3c'], rail: '#8fd4ff', c: ['#b08cff', '#5fd0ff', '#ff8fd0'] },
  sweets: { n: 'Sweets', bg: ['#ff8fc0', '#c2498f'], rail: '#fff2f8', c: ['#5fd6c4', '#ffd23f', '#a06cf0'] },
  sea: { n: 'Deep sea', bg: ['#1a6ab8', '#0b2f68'], rail: '#7af0d8', c: ['#ff8a5a', '#ffd23f', '#5fe0c0'] },
  burrow: { n: 'Burrow', bg: ['#9a5a34', '#5a2f1e'], rail: '#ffcf8a', c: ['#ff9d4a', '#8bd06a', '#ffb3d6'] },
  castle: { n: 'Castle', bg: ['#4a3a8c', '#1f1a4c'], rail: '#ffd66b', c: ['#e0567a', '#6fb0ff', '#ffb03a'] },
  hill: { n: 'Hill', bg: ['#5fc4f0', '#3f9b6a'], rail: '#fff6e4', c: ['#ff6b5e', '#ffd23f', '#7a6cf0'] },
  clock: { n: 'Clockwork', bg: ['#7a4a2c', '#3a2218'], rail: '#f0b45a', c: ['#4fc4b0', '#ff8a5a', '#ffd66b'] },
  // 16 new bespoke themes
  toadstool: { n: 'Toadstool', bg: ['#2f7a4e', '#17422a'], rail: '#ffe0a3', c: ['#ff5e6c', '#ffd166', '#90e87a'] },
  clouds: { n: 'Clouds', bg: ['#70c5ff', '#a896ff'], rail: '#fff7d6', c: ['#ff94c2', '#ffe066', '#6ef0d4'] },
  volcano: { n: 'Volcano', bg: ['#52232c', '#240f18'], rail: '#ffae42', c: ['#ff5e3a', '#ffd23f', '#ff82a9'] },
  space: { n: 'Space', bg: ['#16184a', '#090924'], rail: '#6ff0ff', c: ['#ff6ec7', '#66f0ff', '#ffe25f'] },
  toybox: { n: 'Toy box', bg: ['#4287f5', '#2a4fb8'], rail: '#ffe04a', c: ['#ff5c5c', '#5ce07a', '#ffd23f'] },
  pirate: { n: 'Pirate cove', bg: ['#b88e56', '#78552e'], rail: '#ffd25a', c: ['#e04f5f', '#42c4c4', '#ffd84d'] },
  hive: { n: 'Honeycomb', bg: ['#e09626', '#8a4f12'], rail: '#fff0a6', c: ['#ffd83d', '#ff7b4a', '#70d698'] },
  ice: { n: 'Ice palace', bg: ['#72ccf5', '#2b6cb0'], rail: '#e8fbff', c: ['#a8f0ff', '#b99cff', '#ff9ed4'] },
  carnival: { n: 'Carnival', bg: ['#8030a8', '#3c1464'], rail: '#ffe25f', c: ['#ff5ea8', '#5fe0ff', '#ffd23f'] },
  dino: { n: 'Dino valley', bg: ['#4a8a3e', '#244f28'], rail: '#f5d07a', c: ['#ff8a47', '#6ae07a', '#ffd659'] },
  wizard: { n: 'Wizard', bg: ['#2c1c6e', '#140c3a'], rail: '#e5b8ff', c: ['#c47aff', '#5ce6d0', '#ffe25f'] },
  circus: { n: 'Circus', bg: ['#d63a52', '#7a1932'], rail: '#ffe680', c: ['#ffd63f', '#5cc8ff', '#8ae87a'] },
  pumpkin: { n: 'Pumpkin', bg: ['#b85024', '#4a1c38'], rail: '#ffcf66', c: ['#ff9233', '#b87aff', '#8be06a'] },
  reef: { n: 'Coral reef', bg: ['#1ca8b8', '#0e5478'], rail: '#ffd6a8', c: ['#ff7a8a', '#ffe066', '#6ef0b4'] },
  candy: { n: 'Candy', bg: ['#8ae0d0', '#f08ab8'], rail: '#ffffff', c: ['#ff6fa8', '#ffd23f', '#72c8ff'] },
  jungle: { n: 'Jungle', bg: ['#266e46', '#113826'], rail: '#f2c85b', c: ['#ff8c42', '#ffe04a', '#52e0a8'] },
};

const dot = (c, col, x, y, r, r2 = r, a = 0) => { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, Math.max(0, r), Math.max(0, r2), a, 0, 7); c.fill(); };
const line = (c, col, w, ...p) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.beginPath(); p.forEach((q, i) => c[i ? 'lineTo' : 'moveTo'](...q)); c.stroke(); };
const dark = (hex, k) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * (1 - k)).toString(16).padStart(2, '0')).join('');
const starry = (c, x, y, r, col, a = 0) => { c.fillStyle = col; c.beginPath(); for (let i = 0; i < 10; i++) { const q = i % 2 ? r * .48 : r; c.lineTo(x + Math.sin(i * .6283 + a) * q, y - Math.cos(i * .6283 + a) * q); } c.closePath(); c.fill(); };
const gear = (c, x, y, r, col, n = 12) => { c.fillStyle = col; c.beginPath(); for (let i = 0; i < n * 4; i++) { const q = i % 4 < 2 ? r : r * .84; c.lineTo(x + Math.cos(i / n / 4 * 6.283) * q, y + Math.sin(i / n / 4 * 6.283) * q); } c.closePath(); c.moveTo(x + r * .4, y); c.arc(x, y, r * .4, 0, 6.29, true); c.fill('evenodd'); };

const PAINT = {
  pond: (c) => { for (const [x, y, r] of [[120, 250, 60], [430, 480, 76], [180, 640, 50], [400, 160, 46], [280, 800, 64]]) { c.fillStyle = '#3fae6a66'; c.beginPath(); c.moveTo(x, y); c.arc(x, y, r, .3, 6); c.fill(); dot(c, '#ffd0e666', x + r * .2, y - r * .2, r * .22); } c.strokeStyle = '#ffffff22'; c.lineWidth = 4; for (const [x, y] of [[280, 330], [110, 470], [460, 300], [300, 620]]) for (const r of [26, 48, 70]) { c.beginPath(); c.ellipse(x, y, r, r * .5, 0, 0, 7); c.stroke(); } },
  moon: (c) => { for (let i = 0; i < 90; i++) dot(c, i % 6 ? '#ffffffaa' : '#ffd66b', i * 137 % W, i * i * 31 % H, i % 5 ? 1.4 : 2.8); dot(c, '#fff3c855', 279, 330, 130); dot(c, '#e8dcf055', 279, 330, 112); for (const [x, y, r] of [[230, 290, 22], [320, 370, 30], [330, 270, 14]]) dot(c, '#8a7ad044', x, y, r); dot(c, '#ff8fa866', 110, 660, 54); c.strokeStyle = '#ffd66b66'; c.lineWidth = 9; c.beginPath(); c.ellipse(110, 660, 88, 22, -.3, 0, 7); c.stroke(); },
  sweets: (c) => { c.save(); c.globalAlpha = .13; c.fillStyle = '#fff'; for (let i = -10; i < 24; i += 2) { c.beginPath(); c.moveTo(i * 50, 0); c.lineTo(i * 50 + 50, 0); c.lineTo(i * 50 - 350, H); c.lineTo(i * 50 - 400, H); c.fill(); } c.restore(); for (const [x, y, r, q] of [[120, 280, 58, '#fff'], [430, 560, 66, '#ffe45c'], [440, 130, 40, '#8ff0dc'], [140, 610, 44, '#8ff0dc']]) { line(c, '#ffffff77', 9, [x, y], [x + r * .5, y + r * 2.2]); dot(c, q + '77', x, y, r); c.strokeStyle = '#e4447c77'; c.lineWidth = 8; c.beginPath(); for (let a = 0; a < 15; a += .3) c.lineTo(x + Math.cos(a) * a * r / 16, y + Math.sin(a) * a * r / 16); c.stroke(); } },
  sea: (c) => { c.save(); c.globalAlpha = .1; c.fillStyle = '#fff'; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(i * 130, 0); c.lineTo(i * 130 + 50, 0); c.lineTo(i * 130 - 60, H); c.lineTo(i * 130 - 220, H); c.fill(); } c.restore(); for (const [x, q] of [[70, '#2fb88a'], [110, '#48d49a'], [470, '#e0567a'], [430, '#2fb88a']]) { c.strokeStyle = q + '77'; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); for (let i = 0; i < 24; i++) c.lineTo(x + Math.sin(i * .6 + x) * 15, 830 - i * 13); c.stroke(); } for (let i = 0; i < 30; i++) { c.strokeStyle = '#ffffff44'; c.lineWidth = 2; c.beginPath(); c.arc(i * 97 % W, i * 173 % 900, 4 + i % 5 * 3, 0, 7); c.stroke(); } dot(c, '#ffffff1c', 279, 420, 150, 70); c.fillStyle = '#ffffff1c'; c.beginPath(); c.moveTo(410, 420); c.lineTo(500, 360); c.lineTo(500, 480); c.fill(); },
  burrow: (c) => { c.strokeStyle = '#3a1a1255'; c.lineCap = 'round'; c.lineWidth = 74; c.beginPath(); c.moveTo(60, 120); c.bezierCurveTo(500, 200, 60, 460, 470, 520); c.bezierCurveTo(540, 660, 200, 640, 120, 720); c.stroke(); for (const [x, y] of [[110, 330], [450, 330], [300, 600], [420, 700], [150, 560]]) { c.save(); c.translate(x, y); c.rotate(x * .01); c.fillStyle = '#ff9a3a88'; c.beginPath(); c.moveTo(-14, -26); c.lineTo(14, -26); c.lineTo(0, 40); c.fill(); for (const q of [-.4, 0, .4]) { c.save(); c.translate(0, -26); c.rotate(q); dot(c, '#7ad06a88', 0, -14, 5, 15); c.restore(); } c.restore(); } for (let i = 0; i < 50; i++) dot(c, '#00000022', i * 113 % W, i * 197 % H, 3 + i % 4 * 2); },
  castle: (c) => { dot(c, '#fff3c855', 430, 170, 62); for (let i = 0; i < 40; i++) dot(c, '#ffffff88', i * 151 % W, i * 67 % 420, 1.6); c.fillStyle = '#6a5ac066'; for (const [x, y, w] of [[70, 420, 90], [240, 330, 90], [400, 450, 90]]) { c.fillRect(x, y, w, 420); for (let i = 0; i < 3; i++) c.fillRect(x - 6 + i * 38, y - 24, 26, 26); c.save(); c.fillStyle = '#e0567a66'; c.beginPath(); c.moveTo(x - 4, y - 26); c.lineTo(x + w / 2, y - 130); c.lineTo(x + w + 4, y - 26); c.fill(); c.fillStyle = '#ffd66b77'; c.beginPath(); c.roundRect(x + w / 2 - 13, y + 50, 26, 44, 13); c.fill(); c.restore(); } c.fillRect(110, 600, 340, 240); },
  hill: (c) => { dot(c, '#fff3a888', 440, 130, 56); for (const [x, y, r] of [[120, 160, 30], [300, 250, 38], [450, 360, 28]]) { dot(c, '#ffffff66', x, y, r); dot(c, '#ffffff66', x + r, y + 6, r * .8); dot(c, '#ffffff66', x - r, y + 6, r * .7); } for (const [y, q, f] of [[560, '#7ad07a88', .009], [660, '#58b85a99', .013], [780, '#3f9b4a99', .01]]) { c.fillStyle = q; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 12) c.lineTo(x, y + Math.sin(x * f + y) * 34); c.lineTo(W, H); c.fill(); } line(c, '#fff6e4aa', 14, [160, 640], [160, 500]); for (let i = 0; i < 4; i++) { c.save(); c.translate(160, 500); c.rotate(i * Math.PI / 2 + .4); c.fillStyle = '#ffffffaa'; c.fillRect(4, -6, 74, 22); c.restore(); } },
  clock: (c) => { for (const [x, y, r, q] of [[140, 230, 90, '#c98a4a55'], [300, 330, 110, '#e0a85a44'], [440, 200, 64, '#c98a4a55'], [430, 520, 100, '#b8743a55'], [150, 560, 84, '#e0a85a44'], [290, 720, 90, '#c98a4a44']]) gear(c, x, y, r, q, Math.round(r / 7)); },
  toadstool: (c) => { for (const [x, y, r] of [[110, 320, 64], [430, 440, 74], [250, 660, 56], [420, 190, 48]]) { dot(c, '#fff2d855', x, y + r * .5, r * .3, r * .7); c.fillStyle = '#ff5e6c66'; c.beginPath(); c.arc(x, y, r, Math.PI, 0); c.fill(); dot(c, '#ffffff66', x - r * .4, y - r * .35, r * .16); dot(c, '#ffffff66', x + r * .2, y - r * .55, r * .18); } for (let i = 0; i < 36; i++) dot(c, '#a8ff8a44', i * 89 % W, i * 163 % H, 3 + i % 4); },
  clouds: (c) => { dot(c, '#fff4a877', 290, 220, 95); for (const [x, y, r] of [[110, 280, 42], [410, 360, 50], [180, 580, 46], [400, 680, 40], [280, 460, 36]]) { dot(c, '#ffffff55', x, y, r, r * .7); dot(c, '#ffffff55', x - r * .8, y + 8, r * .65, r * .55); dot(c, '#ffffff55', x + r * .8, y + 8, r * .65, r * .55); } for (let i = 0; i < 20; i++) starry(c, i * 123 % W, i * 187 % H, 8, '#ffffff55'); },
  volcano: (c) => { c.strokeStyle = '#ff6b2b66'; c.lineWidth = 34; c.lineCap = 'round'; c.beginPath(); c.moveTo(270, 80); c.bezierCurveTo(100, 300, 480, 460, 240, 780); c.stroke(); c.strokeStyle = '#ffd23f55'; c.lineWidth = 12; c.stroke(); for (let i = 0; i < 30; i++) dot(c, i % 2 ? '#ff883355' : '#ffe25f44', i * 109 % W, i * 149 % H, 5 + i % 7 * 2); },
  space: (c) => { for (let i = 0; i < 110; i++) dot(c, i % 5 ? '#ffffffaa' : '#70f0ff', i * 131 % W, i * i * 29 % H, 1 + i % 3); dot(c, '#ff6ec733', 180, 340, 140, 90, .4); dot(c, '#5ce0ff33', 380, 580, 130, 80, -.5); dot(c, '#ffd85966', 390, 250, 46); c.strokeStyle = '#ffffff55'; c.lineWidth = 6; c.beginPath(); c.ellipse(390, 250, 84, 18, -.35, 0, 7); c.stroke(); },
  toybox: (c) => { for (const [x, y, s, col] of [[90, 220, 68, '#ff6b6b44'], [380, 300, 74, '#ffd23f44'], [130, 560, 64, '#6ee87a44'], [360, 640, 70, '#ff8fd044']]) { c.save(); c.translate(x, y); c.rotate(x * .01); c.fillStyle = col; c.fillRect(-s / 2, -s / 2, s, s); c.strokeStyle = '#ffffff44'; c.lineWidth = 5; c.strokeRect(-s / 2 + 8, -s / 2 + 8, s - 16, s - 16); c.restore(); } for (let i = 0; i < 20; i++) starry(c, i * 97 % W, i * 151 % H, 10, '#ffffff33'); },
  pirate: (c) => { c.strokeStyle = '#4a2e1655'; c.lineWidth = 5; c.setLineDash([14, 14]); c.beginPath(); c.moveTo(90, 180); c.bezierCurveTo(440, 260, 120, 520, 400, 680); c.stroke(); c.setLineDash([]); line(c, '#c4303877', 12, [375, 655], [425, 705]); line(c, '#c4303877', 12, [425, 655], [375, 705]); c.strokeStyle = '#3a221044'; c.lineWidth = 4; c.beginPath(); c.arc(200, 400, 70, 0, 7); c.stroke(); starry(c, 200, 400, 54, '#3a221033'); },
  hive: (c) => { c.strokeStyle = '#ffd85944'; c.lineWidth = 5; for (let y = 40, j = 0; y < H; y += 68, j++) for (let x = (j % 2) * 40; x < W + 40; x += 80) { c.beginPath(); for (let i = 0; i < 6; i++) c[i ? 'lineTo' : 'moveTo'](x + Math.cos(i * 1.047) * 34, y + Math.sin(i * 1.047) * 34); c.closePath(); c.stroke(); } },
  ice: (c) => { for (const [x, y, r] of [[140, 260, 52], [410, 380, 62], [230, 590, 56], [420, 680, 44]]) { c.strokeStyle = '#ffffff44'; c.lineWidth = 4; for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; line(c, '#ffffff44', 4, [x, y], [x + Math.cos(a) * r, y + Math.sin(a) * r]); } } for (let i = 0; i < 40; i++) dot(c, '#ffffff55', i * 113 % W, i * 179 % H, 3 + i % 4); },
  carnival: (c) => { for (let i = 0; i < 14; i++) { const a = i * Math.PI / 7; c.fillStyle = i % 2 ? '#ffffff14' : '#ffd66b14'; c.beginPath(); c.moveTo(279, 440); c.lineTo(279 + Math.cos(a) * 800, 440 + Math.sin(a) * 800); c.lineTo(279 + Math.cos(a + .22) * 800, 440 + Math.sin(a + .22) * 800); c.fill(); } for (let y = 160; y < 800; y += 220) for (let x = 20, j = 0; x < W; x += 50, j++) { c.fillStyle = ['#ff6fae66', '#ffe25f66', '#5fe0ff66'][j % 3]; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 44, y); c.lineTo(x + 22, y + 36); c.fill(); } },
  dino: (c) => { for (const [x, y, s] of [[120, 260, 1], [410, 440, 1.2], [190, 660, 1.1]]) { dot(c, '#203d1a55', x, y, 26 * s, 32 * s); for (const [dx, dy] of [[-24, -32], [0, -40], [24, -32]]) dot(c, '#203d1a55', x + dx * s, y + dy * s, 10 * s, 16 * s); } for (let i = 0; i < 8; i++) dot(c, '#8ae06a33', (i % 2) * 480 + 40, 180 + i * 90, 70, 24, i % 2 ? -.4 : .4); },
  wizard: (c) => { c.strokeStyle = '#e5b8ff33'; c.lineWidth = 4; c.beginPath(); c.arc(279, 430, 160, 0, 7); c.stroke(); c.beginPath(); c.arc(279, 430, 118, 0, 7); c.stroke(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; starry(c, 279 + Math.cos(a) * 140, 430 + Math.sin(a) * 140, 13, '#ffe25f55'); } for (let i = 0; i < 60; i++) dot(c, '#ffffff66', i * 149 % W, i * 193 % H, 1.8); },
  circus: (c) => { for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; c.fillStyle = i % 2 ? '#fff4d622' : '#0000'; c.beginPath(); c.moveTo(279, 360); c.lineTo(279 + Math.cos(a) * 900, 360 + Math.sin(a) * 900); c.lineTo(279 + Math.cos(a + Math.PI / 8) * 900, 360 + Math.sin(a + Math.PI / 8) * 900); c.fill(); } dot(c, '#ffd63f33', 279, 360, 130); },
  pumpkin: (c) => { for (const [x, y, r] of [[140, 300, 56], [420, 520, 66], [240, 700, 50]]) { dot(c, '#ff8a2a55', x - r * .35, y, r * .6, r * .8); dot(c, '#ff8a2a55', x + r * .35, y, r * .6, r * .8); dot(c, '#ff9d3b66', x, y, r * .65, r * .85); dot(c, '#4ca84a66', x, y - r * .85, 8, 16); } for (let i = 0; i < 24; i++) dot(c, '#ffe06644', i * 127 % W, i * 167 % H, 10, 5, i); },
  reef: (c) => { for (const [x, y, col] of [[100, 700, '#ff7a8a55'], [450, 620, '#ffa85a55'], [140, 340, '#ff8fd055']]) { c.strokeStyle = col; c.lineWidth = 18; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - 90); c.moveTo(x, y - 40); c.lineTo(x - 42, y - 80); c.moveTo(x, y - 55); c.lineTo(x + 42, y - 95); c.stroke(); } for (const [x, y] of [[320, 260], [220, 520], [420, 320]]) starry(c, x, y, 26, '#ffe06655'); for (let i = 0; i < 26; i++) dot(c, '#ffffff44', i * 97 % W, i * 157 % H, 4 + i % 4 * 2); },
  candy: (c) => { c.strokeStyle = '#ffffff26'; c.lineWidth = 10; for (let i = -H; i < W + H; i += 64) { line(c, '#ffffff26', 6, [i, 0], [i + H, H]); line(c, '#ffffff26', 6, [i + H, 0], [i, H]); } for (let i = 0; i < 36; i++) { c.save(); c.translate(i * 119 % W, i * 163 % H); c.rotate(i); c.fillStyle = ['#ff5fa866', '#ffe25f66', '#5fc6ff66', '#ffffff77'][i % 4]; c.fillRect(-10, -4, 20, 8); c.restore(); } },
  jungle: (c) => { for (const [x, y, a] of [[80, 240, .5], [480, 340, 2.5], [90, 580, .3], [470, 680, 2.7]]) { c.save(); c.translate(x, y); c.rotate(a); dot(c, '#4ad06a44', 36, 0, 56, 30); line(c, '#1e523255', 4, [-12, 0], [82, 0]); c.restore(); } c.strokeStyle = '#f2c85b33'; c.lineWidth = 6; c.strokeRect(120, 200, 318, 420); c.strokeRect(140, 220, 278, 380); },
};

export function paintBoard(c, th) {
  const T = THEMES[th] ?? THEMES.pond, g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, T.bg[0]); g.addColorStop(1, T.bg[1]);
  c.save(); c.beginPath(); c.moveTo(0, H); c.lineTo(0, 206); c.arc(206, 206, 206, Math.PI, Math.PI * 1.5); c.arc(394, 206, 206, Math.PI * 1.5, 0); c.lineTo(W, H); c.closePath(); c.fillStyle = g; c.fill(); c.clip(); PAINT[th]?.(c);
  const v = c.createRadialGradient(290, 440, 200, 290, 480, 640); v.addColorStop(0, '#0000'); v.addColorStop(1, '#08041e88'); c.fillStyle = v; c.fillRect(0, 0, W, H);
  c.fillStyle = '#0003'; c.fillRect(LANE + 4, 230, 50, H);
  for (let i = 0; i < 6; i++) { c.fillStyle = '#ffffff26'; c.beginPath(); c.moveTo(560, 860 - i * 90); c.lineTo(571, 842 - i * 90); c.lineTo(582, 860 - i * 90); c.lineTo(571, 852 - i * 90); c.fill(); }
  c.fillStyle = '#08041e55'; c.beginPath(); c.ellipse(278, H + 14, 170, 60, 0, 0, 7); c.fill(); c.restore();
  const rails = SHELL.filter((s) => !s.gate);
  for (const [w, q, dy] of [[17, '#08041e77', 5], [13, dark(T.rail, .45), 2], [10, T.rail, 0], [3, '#ffffffcc', -2]]) { c.strokeStyle = q; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); for (const s of rails) { c.moveTo(s.x1, s.y1 + dy); c.lineTo(s.x2, s.y2 + dy); } c.stroke(); }
}

const eyes = (c, x, y, g, r, e) => {
  for (const s of [-1, 1]) if (e === 'wow') { line(c, '#1d1440', r * .7, [x + s * g - r, y - r * .8], [x + s * g + r * .4, y], [x + s * g - r, y + r * .8]); }
  else { dot(c, '#fff', x + s * g, y, r * 1.3); dot(c, '#1d1440', x + s * g, y, r * .8); dot(c, '#fff', x + s * g + r * .3, y - r * .3, r * .3); }
};
const WHO = picture(bunny({ fluff: '#ffe0ec', ears: 'up' }), 120), CHICK = '#ffd23f';

export function part(c, p, T, t, i = 0) {
  const g = p.glow ?? 0; c.save(); c.translate(p.x, p.y); const col = T.c[i % 3], col2 = T.c[(i + 1) % 3];
  const ring = (r) => { if (g > .05) { c.globalAlpha = g * .6; c.strokeStyle = '#fff'; c.lineWidth = 6 * g; c.beginPath(); c.arc(0, 0, r + 24 * (1 - g), 0, 7); c.stroke(); c.globalAlpha = 1; } };
  if (p.k === 'bumper') {
    const r = 29 + g * 7; dot(c, '#08041e66', 3, 8, r + 2); dot(c, dark(col, .4), 0, 3, r); dot(c, col, 0, 0, r); dot(c, '#fff6e4', 0, 0, r * .76); dot(c, g > .1 ? '#fff' : col, 0, 0, r * .66); ring(r);
    eyes(c, 0, -3 + Math.sin(t * 2 + p.x) * .8, 8, 4, g > .15 ? 'wow' : '');
    if (g > .15) dot(c, '#1d1440', 0, 9, 4.5, 5.5); else { c.strokeStyle = '#1d1440'; c.lineWidth = 2.6; c.beginPath(); c.arc(0, 5, 5.5, .3, 2.84); c.stroke(); }
    dot(c, '#ffffff88', -r * .5, -r * .62, 6, 3.4, -.6);
  }
  else if (p.k === 'mushroom') {
    const r = 28 + g * 7; dot(c, '#08041e66', 3, 8, r + 2); dot(c, '#c42b38', 0, 3, r); dot(c, '#ff4d5a', 0, 0, r); ring(r);
    for (const [x, y, sr] of [[-12, -10, 6], [12, -8, 5.5], [0, 12, 6], [-11, 9, 4], [13, 8, 4.5]]) dot(c, '#fff8eb', x, y, sr);
    eyes(c, 0, -1, 7, 3.5, g > .15 ? 'wow' : '');
  }
  else if (p.k === 'bell') {
    const r = 26 + g * 6; dot(c, '#08041e66', 2, 7, r + 2); dot(c, '#b8801a', 0, 3, r); dot(c, '#ffd84d', 0, 0, r); dot(c, '#fff6c2', -6, -7, r * .45); ring(r);
    dot(c, '#c48a1a', 0, 0, 8); dot(c, '#fff', -2, -2, 3);
  }
  else if (p.k === 'drum') {
    const r = 32 + g * 8; dot(c, '#08041e66', 3, 8, r + 2); dot(c, '#c43248', 0, 3, r); dot(c, '#ff4d6a', 0, 0, r); dot(c, '#fff6e4', 0, 0, r * .8); ring(r);
    c.strokeStyle = '#ffd23f'; c.lineWidth = 3; for (let j = 0; j < 8; j++) { const a = j * Math.PI / 4; line(c, '#ffd23f', 3, [Math.cos(a) * r * .78, Math.sin(a) * r * .78], [Math.cos(a + .35) * r, Math.sin(a + .35) * r]); }
    starry(c, 0, 0, 14, '#ff4d6a', g * 2);
  }
  else if (p.k === 'jelly') {
    const sx = 1 + g * .22 + Math.sin(t * 5 + p.x) * .04, sy = 1 - g * .14 - Math.sin(t * 5 + p.x) * .04;
    c.scale(sx, sy); dot(c, '#08041e55', 2, 7, 30); dot(c, col, 0, 0, 29); dot(c, '#ffffff55', 0, -3, 22, 16); dot(c, '#ffffffaa', -9, -11, 7, 4, -.5); ring(29);
    eyes(c, 0, 2, 7, 3.6, g > .15 ? 'wow' : '');
  }
  else if (p.k === 'flower') {
    const r = 28 + g * 6; dot(c, '#08041e55', 2, 7, r); c.rotate(t * .4);
    for (let j = 0; j < 6; j++) { const a = j * Math.PI / 3; dot(c, j % 2 ? col : col2, Math.cos(a) * 16, Math.sin(a) * 16, 13); }
    dot(c, '#ffe25f', 0, 0, 14); ring(r); eyes(c, 0, -1, 5, 2.8, g > .15 ? 'wow' : '');
  }
  else if (p.k === 'planet') {
    const r = 25 + g * 5; dot(c, '#08041e55', 3, 8, r + 4);
    c.strokeStyle = '#ffd66b'; c.lineWidth = 7; c.beginPath(); c.ellipse(0, 0, r * 1.55, r * .46, -.35, Math.PI, 0); c.stroke();
    dot(c, col, 0, 0, r); dot(c, col2 + '88', -6, -5, r * .5, r * .3, -.3);
    c.strokeStyle = '#ffe894'; c.lineWidth = 6; c.beginPath(); c.ellipse(0, 0, r * 1.55, r * .46, -.35, 0, Math.PI); c.stroke(); ring(r);
  }
  else if (p.k === 'donut') {
    const r = 28 + g * 6; dot(c, '#08041e66', 2, 7, r + 1); dot(c, '#e0a05a', 0, 0, r); dot(c, '#ff7ab8', 0, -1, r * .88);
    for (const [x, y, a, q] of [[-13, -10, .4, '#ffe25f'], [12, -12, -.5, '#5fe0ff'], [15, 6, .7, '#fff'], [-14, 10, -.3, '#8be07a'], [0, 16, .2, '#ffe25f']]) { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = q; c.fillRect(-5, -2, 10, 4); c.restore(); }
    dot(c, '#20103a', 0, 0, 9); ring(r);
  }
  else if (p.k === 'post') { dot(c, '#08041e66', 2, 5, 11); dot(c, dark(col, .35), 0, 2, 10); dot(c, col, 0, 0, 10); dot(c, '#ffffffbb', -3, -3, 3); }
  else if (p.k === 'rubpost') { const r = 12 + g * 4; dot(c, '#08041e66', 2, 5, r + 1); dot(c, '#ff5f8a', 0, 0, r); dot(c, '#fff', 0, 0, r * .55); dot(c, '#ff5f8a', 0, 0, r * .25); }
  else if (p.k === 'duck') {
    const X = p.px ?? p.x, Y = p.py ?? p.y; c.translate(-p.x, -p.y);
    if (p.x2 !== undefined) { c.setLineDash([2, 14]); line(c, '#ffffff66', 5, [p.x, p.y], [p.x2, p.y2]); c.setLineDash([]); }
    c.translate(X, Y + Math.sin(t * 4) * 2); const s = p.spin ?? 0, d = (p.dir ?? 1) * ((p.x2 ?? p.x) >= p.x ? 1 : -1);
    c.rotate(s > 0 ? s * 12.6 : Math.sin(t * 3) * .07); c.scale(d, 1); dot(c, '#08041e55', 2, 18, 24, 7); dot(c, CHICK, -2, 6, 24, 15);
    c.fillStyle = CHICK; c.beginPath(); c.moveTo(-20, 0); c.lineTo(-33, -8); c.lineTo(-22, 12); c.fill(); dot(c, CHICK, 9, -10, 13); dot(c, '#f0b020', -6, 6, 11, 7);
    c.fillStyle = '#ff8a2a'; c.beginPath(); c.moveTo(20, -12); c.lineTo(33, -8); c.lineTo(20, -4); c.fill(); eyes(c, 11, -13, 4, 2.8, s > .1 ? 'wow' : ''); dot(c, '#ff7a9a88', 3, -6, 3);
  }
  else if (p.k === 'crab') {
    const X = p.px ?? p.x, Y = p.py ?? p.y; c.translate(-p.x, -p.y);
    if (p.x2 !== undefined) { c.setLineDash([2, 14]); line(c, '#ff908077', 5, [p.x, p.y], [p.x2, p.y2]); c.setLineDash([]); }
    c.translate(X, Y); const s = p.spin ?? 0; c.rotate(s > 0 ? s * 12 : Math.sin(t * 7) * .08);
    dot(c, '#08041e55', 2, 14, 24, 8);
    for (const k of [-1, 1]) { line(c, '#e04238', 5, [k * 16, 4], [k * 28, 12]); line(c, '#e04238', 5, [k * 14, 10], [k * 24, 18]); dot(c, '#ff5247', k * 24, -14, 9, 7, k * .4); }
    dot(c, '#ff5247', 0, 2, 22, 16); eyes(c, 0, -9, 7, 3.5, s > .1 ? 'wow' : '');
  }
  else if (p.k === 'fish') {
    const X = p.px ?? p.x, Y = p.py ?? p.y; c.translate(-p.x, -p.y);
    if (p.x2 !== undefined) { c.setLineDash([2, 14]); line(c, '#8ff0ff77', 5, [p.x, p.y], [p.x2, p.y2]); c.setLineDash([]); }
    c.translate(X, Y + Math.sin(t * 5) * 3); const s = p.spin ?? 0, d = (p.dir ?? 1) * ((p.x2 ?? p.x) >= p.x ? 1 : -1);
    c.rotate(s > 0 ? s * 12 : Math.sin(t * 4) * .06); c.scale(d, 1);
    c.fillStyle = '#ff9233'; c.beginPath(); c.moveTo(-18, 0); c.lineTo(-32, -14); c.lineTo(-32, 14); c.fill();
    dot(c, '#ff9233', 2, 0, 22, 15); dot(c, '#fff6e4', -2, 0, 5, 13); dot(c, '#fff6e4', 9, 0, 4, 12); eyes(c, 14, -3, 3, 2.8, s > .1 ? 'wow' : '');
  }
  else if (p.k === 'bee') {
    const X = p.px ?? p.x, Y = p.py ?? p.y; c.translate(-p.x, -p.y);
    if (p.x2 !== undefined) { c.setLineDash([2, 14]); line(c, '#ffe85f77', 5, [p.x, p.y], [p.x2, p.y2]); c.setLineDash([]); }
    c.translate(X, Y); const s = p.spin ?? 0, d = (p.dir ?? 1) * ((p.x2 ?? p.x) >= p.x ? 1 : -1);
    c.rotate(s > 0 ? s * 12 : 0); c.scale(d, 1);
    dot(c, '#ffffffcc', -3, -15 + Math.sin(t * 28) * 3, 12, 7, -.3); dot(c, '#ffffffcc', 6, -15 - Math.sin(t * 28) * 3, 11, 6, .3);
    dot(c, '#ffe03a', 0, 0, 20, 14); c.fillStyle = '#22163f'; c.fillRect(-10, -13, 6, 26); c.fillRect(2, -14, 6, 28);
    eyes(c, 13, -3, 2.5, 2.5, s > .1 ? 'wow' : '');
  }
  else if (p.k === 'frog') {
    const sc = 1 + g * .2 + Math.max(0, Math.sin(t * 3 + p.x)) * .06; c.scale(sc, sc);
    dot(c, '#08041e66', 2, 8, 26); dot(c, '#3cb854', 0, 2, 24, 21); dot(c, '#8bf078', 0, 7, 16, 12);
    dot(c, '#3cb854', -12, -16, 9); dot(c, '#3cb854', 12, -16, 9); eyes(c, 0, -16, 12, 3.8, g > .15 ? 'wow' : '');
    c.strokeStyle = '#1b5e2a'; c.lineWidth = 2.6; c.beginPath(); c.arc(0, 2, 10, .2, Math.PI - .2); c.stroke(); ring(26);
  }
  else if (p.k === 'owl') {
    const r = 27 + g * 5; dot(c, '#08041e66', 2, 8, r); dot(c, '#8a5a3c', 0, 2, 24, 26); dot(c, '#e8cfa8', 0, 10, 15, 14);
    dot(c, '#70442a', -16, -20, 8, 10, -.4); dot(c, '#70442a', 16, -20, 8, 10, .4);
    eyes(c, 0, -7, 9, 5.2, g > .15 ? 'wow' : ''); c.fillStyle = '#ffaa2a'; c.beginPath(); c.moveTo(-5, -1); c.lineTo(5, -1); c.lineTo(0, 7); c.fill(); ring(r);
  }
  else if (p.k === 'nest') {
    const h = p.hits ?? 0, off = (p.wait ?? 0) > 0; dot(c, '#08041e66', 2, 9, 31, 26); dot(c, '#8a5a30', 0, 4, 29, 25);
    c.strokeStyle = '#d9a860'; c.lineWidth = 3; for (let q = 0; q < 14; q++) { c.beginPath(); c.arc(Math.cos(q * .45) * 5, 4 + Math.sin(q * .45) * 4, 23 + q % 3, q, q + 1.2); c.stroke(); }
    c.rotate(Math.sin(t * 30) * g * .2 + (h ? Math.sin(t * 3) * .05 : 0));
    if (!off) { dot(c, '#fffaf0', 0, -3, 15, 19); for (const [x, y] of [[-6, -8], [5, -2], [-3, 6]]) dot(c, col, x, y, 3); if (h > 0) line(c, '#5a3a20', 2.4, [-13, -4], [-6, 1], [-1, -6], [5, 2]); if (h > 1) line(c, '#5a3a20', 2.4, [5, 2], [9, -7], [14, -3]); }
    else { dot(c, '#fffaf0', -7, 2, 9, 7); dot(c, '#fffaf0', 9, 3, 8, 6); }
  }
  else if (p.k === 'volcano') {
    const r = 29 + g * 7; dot(c, '#08041e66', 2, 8, r + 2); dot(c, '#5e444c', 0, 0, r); dot(c, '#7a5a64', 0, 0, r * .78);
    dot(c, '#ff5a2a', 0, 0, 12 + Math.sin(t * 6) * 2 + (p.hits ?? 0) * 2); dot(c, '#ffe25f', 0, 0, 6 + (p.hits ?? 0) * 1.5); ring(r);
  }
  else if (p.k === 'trophy') {
    const r = 27 + g * 6; dot(c, '#08041e66', 2, 8, r); dot(c, '#ffd23f44', 0, 0, r + 5 + Math.sin(t * 4) * 3);
    c.strokeStyle = '#ffbe2a'; c.lineWidth = 4; c.beginPath(); c.arc(-14, -4, 8, 1.2, 5.1); c.stroke(); c.beginPath(); c.arc(14, -4, 8, -2, 2); c.stroke();
    c.fillStyle = '#ffd84d'; c.beginPath(); c.roundRect(-14, -18, 28, 22, [4, 4, 14, 14]); c.fill(); c.fillRect(-4, 4, 8, 10); c.fillRect(-12, 13, 24, 6); starry(c, 0, -7, 7, '#fff'); ring(r);
  }
  else if (p.k === 'windmill') {
    dot(c, '#08041e44', 2, 6, 36); c.save(); c.rotate(p.spin ?? t);
    for (let j = 0; j < 4; j++) { c.rotate(Math.PI / 2); c.fillStyle = j % 2 ? col : '#fff6e4'; c.beginPath(); c.roundRect(6, -6, 30, 12, 5); c.fill(); }
    c.restore(); dot(c, dark(col, .3), 0, 0, 12); dot(c, '#ffd66b', 0, 0, 7);
  }
  else if (p.k === 'star') {
    const on = p.lit; if (on) dot(c, '#ffe27a33', 0, 0, 34 + Math.sin(t * 4) * 3); starry(c, 0, 3, 23, '#08041e55'); starry(c, 0, 0, 22 + g * 8, on ? '#ffe27a' : '#ffffff40', on ? Math.sin(t * 2 + p.x) * .2 : 0); starry(c, 0, 0, 13, on ? '#fff8d0' : '#ffffff30');
  }
  else if (p.k === 'moon') {
    const on = p.lit; if (on) dot(c, '#8fd4ff44', 0, 0, 32); dot(c, '#08041e44', 0, 3, 22);
    c.fillStyle = on ? '#fff099' : '#ffffff44'; c.beginPath(); c.arc(0, 0, 20 + g * 5, .5, 5.8); c.arc(7, -3, 15, 5.6, .7, true); c.fill();
  }
  else if (p.k === 'clover') {
    const on = p.lit; if (on) dot(c, '#7be05a44', 0, 0, 32);
    c.fillStyle = on ? '#7be05a' : '#7be05a66'; for (let j = 0; j < 4; j++) { const a = j * Math.PI / 2 + .78; dot(c, c.fillStyle, Math.cos(a) * 10, Math.sin(a) * 10, 10 + g * 3); }
    dot(c, '#d8ff99', 0, 0, 5);
  }
  else if (p.k === 'magnet') {
    dot(c, '#08041e44', 0, 0, 36); dot(c, col + '44', 0, 0, 34 + g * 8);
    c.strokeStyle = '#ffffffaa'; c.lineWidth = 3.5; c.beginPath(); for (let a = 0; a < 12; a += .3) c.lineTo(Math.cos(a - t * 4) * a * 2.5, Math.sin(a - t * 4) * a * 2.5); c.stroke();
    dot(c, '#fff', 0, 0, 6);
  }
  else if (p.k === 'whirl') {
    dot(c, '#08041e44', 0, 0, 30); dot(c, col + '88', 0, 0, 28 + g * 6);
    c.save(); c.rotate(p.spin ?? t * 3); for (let j = 0; j < 4; j++) { c.rotate(Math.PI / 2); line(c, '#fff', 4, [6, 0], [18, -8], [18, 8]); } c.restore();
  }
  else if (p.k === 'tunnel' || p.k === 'pipe' || p.k === 'hat') {
    const dx = (p.x2 ?? p.x) - p.x, dy = (p.y2 ?? p.y) - p.y;
    const pts = p.x2 !== undefined ? [[0, 0], [dx, dy]] : [[0, 0]];
    if (p.k === 'pipe' && p.x2 !== undefined) { c.setLineDash([8, 10]); line(c, '#e89b5a66', 9, [0, 0], [dx, dy]); c.setLineDash([]); }
    for (const [x, y] of pts) {
      if (p.k === 'pipe') { dot(c, '#a85a2a', x, y, 24); dot(c, '#f0a862', x, y, 20); dot(c, '#201028', x, y, 14); }
      else if (p.k === 'hat') { dot(c, '#26184a', x, y, 26); dot(c, '#5a3ec4', x, y, 19); dot(c, '#ffd24a', x, y, 17); dot(c, '#120828', x, y, 14); starry(c, x + Math.cos(t * 3) * 8, y + Math.sin(t * 3) * 8, 5, '#ffe25f'); }
      else { dot(c, col, x, y, 23); dot(c, '#fff6e4', x, y, 19); dot(c, '#140a2c', x, y, 16); c.strokeStyle = col + 'bb'; c.lineWidth = 2.6; c.beginPath(); for (let a = 0; a < 9; a += .4) c.lineTo(x + Math.cos(a + t * 3) * a * 1.6, y + Math.sin(a + t * 3) * a * 1.6); c.stroke(); }
    }
  }
  else {
    c.rotate(p.a ?? 0); c.scale(p.f ?? 1, 1);
    if (p.k === 'plank') { line(c, '#08041e66', 13, [-58, 5], [58, 5]); line(c, dark(T.rail, .4), 13, [-58, 1], [58, 1]); line(c, T.rail, 10, [-58, 0], [58, 0]); line(c, '#ffffffbb', 2.5, [-56, -2], [56, -2]); }
    else if (p.k === 'bridge') { line(c, '#08041e66', 17, [-60, 5], [60, 5]); line(c, '#6b3e1f', 16, [-60, 0], [60, 0]); line(c, '#a86b3a', 11, [-58, -1], [58, -1]); for (let x = -44; x <= 44; x += 22) line(c, '#5a3014', 2.5, [x, -7], [x, 7]); }
    else if (p.k === 'boing') { line(c, '#08041e66', 16, [-46, 6], [46, 6]); line(c, dark(col, .4), 16, [-46, 1], [46, 1]); line(c, col, 13 + g * 6, [-46, 0], [46, 0]); c.setLineDash([3, 9]); line(c, '#ffffffcc', 4, [-44, 0], [44, 0]); c.setLineDash([]); }
    else if (p.k === 'trampoline') { line(c, '#08041e66', 18, [-46, 7], [46, 7]); line(c, '#ff5f8a', 16 + g * 8, [-46, 0], [46, 0]); line(c, '#ffe25f', 7, [-42, 0], [42, 0]); dot(c, '#fff', -46, 0, 7); dot(c, '#fff', 46, 0, 7); }
    else if (p.k === 'curve') { const pts = [[-54, 14], [-22, -4], [22, -4], [54, 14]]; line(c, '#08041e66', 14, ...pts.map(([x, y]) => [x, y + 5])); line(c, dark(T.rail, .4), 13, ...pts); line(c, T.rail, 9, ...pts); }
    else if (p.k === 'zigzag') { const pts = [[-50, 8], [-17, -10], [17, 10], [50, -8]]; line(c, '#08041e66', 15, ...pts.map(([x, y]) => [x, y + 5])); line(c, col, 12 + g * 5, ...pts); line(c, '#fff6e4', 4, ...pts); }
    else if (p.k === 'gate') { const sw = Math.sin(p.spin ?? 0) * 14; dot(c, '#fff6e4', -34, 0, 5); dot(c, '#fff6e4', 34, 0, 5); line(c, col, 7, [-32, 0], [0, -sw], [32, 0]); line(c, '#ffe25f', 4, [-8, -6], [0, -14], [8, -6]); }
    else if (p.k === 'sling') { const q = g * 9; c.fillStyle = '#08041e66'; c.beginPath(); c.moveTo(-22, -46); c.lineTo(32, 58); c.lineTo(-22, 30); c.fill(); c.lineJoin = 'round'; c.lineWidth = 14; c.strokeStyle = c.fillStyle = dark(col, .35); c.beginPath(); c.moveTo(-22, -50); c.lineTo(32, 54); c.lineTo(-22, 26); c.closePath(); c.fill(); c.stroke(); c.lineWidth = 11; c.strokeStyle = c.fillStyle = col; c.beginPath(); c.moveTo(-22, -52); c.quadraticCurveTo(5 + q, 0 - q * .5, 32, 52); c.lineTo(-22, 24); c.closePath(); c.fill(); c.stroke(); line(c, '#fffaf0', 5, [-20, -50], [5 + q, 0 - q * .5], [31, 50]); starry(c, -9, 6, 11, '#ffffffcc', g * 3); }
    else if (p.k === 'targets') { for (let i2 = 0; i2 < 3; i2++) { const dn = p.down?.[i2], x = i2 * 33 - 33; dot(c, '#08041e55', x, 5, 17, 6); if (dn) line(c, '#ffffff44', 5, [x - 11, 0], [x + 11, 0]); else { line(c, dark(col, .4), 15, [x - 11, 2], [x + 11, 2]); line(c, '#fff6e4', 13, [x - 11, 0], [x + 11, 0]); dot(c, '#e23b36', x, 0, 6); dot(c, '#fff', x, 0, 2.6); } } }
    else if (p.k === 'target1') { dot(c, '#08041e55', 0, 5, 24, 9); line(c, dark(col, .4), 16, [-20, 2], [20, 2]); line(c, '#fff6e4', 14 + g * 5, [-20, 0], [20, 0]); dot(c, '#e23b36', 0, 0, 9); dot(c, '#fff', 0, 0, 5); dot(c, '#e23b36', 0, 0, 2.5); }
    else if (p.k === 'bellgate') { dot(c, '#08041e44', 0, 0, 25); dot(c, '#ffd84d55', 0, 0, 24 + g * 7); dot(c, '#ffd84d', 0, -2, 11); c.fillStyle = '#ffd84d'; c.fillRect(-13, 4, 26, 5); dot(c, '#fff', 0, 10, 4); }
    else if (p.k === 'spin') { const s = Math.abs(Math.cos(p.spin ?? 0)); dot(c, '#fff6e4', -32, 0, 5); dot(c, '#fff6e4', 32, 0, 5); line(c, '#ffffff66', 3, [-32, 0], [32, 0]); c.fillStyle = Math.cos(p.spin ?? 0) > 0 ? col : '#ffd23f'; c.beginPath(); c.roundRect(-26, -13 * s - 1, 52, 26 * s + 2, 4); c.fill(); if (s > .4) { c.save(); c.scale(1, s); starry(c, 0, 0, 9, '#fff'); c.restore(); } }
    else if (p.k === 'boost') { dot(c, '#08041e44', 0, 0, 28); dot(c, col + '66', 0, 0, 27 + g * 8); for (let q = 0; q < 3; q++) { const u = (t * 1.6 + q / 3) % 1; c.globalAlpha = 1 - Math.abs(u - .5) * 1.4; line(c, '#fff', 5, [-11, 14 - u * 26], [0, 4 - u * 26], [11, 14 - u * 26]); } c.globalAlpha = 1; }
    else if (p.k === 'jump') { c.fillStyle = '#08041e44'; c.fillRect(-20, -22, 40, 48); c.fillStyle = col; c.beginPath(); c.moveTo(-22, 24); c.lineTo(-15, -24); c.lineTo(15, -24); c.lineTo(22, 24); c.fill(); line(c, '#ffe25f', 5, [-10, 10], [0, -4], [10, 10]); line(c, '#fff', 5, [-9, -4], [0, -16], [9, -4]); }
    else if (p.k === 'cannon') { dot(c, '#08041e66', 2, 6, 26); c.fillStyle = '#3b4068'; c.beginPath(); c.roundRect(-13, -30, 26, 36, 7); c.fill(); c.fillStyle = '#ffd23f'; c.fillRect(-15, -28, 30, 7); dot(c, '#525a8c', 0, 4, 20); dot(c, '#ff6b5e', 0, 4, 9 + g * 4); }
  }
  c.restore();
}

const path = (c, p, dy = 0) => { c.beginPath(); for (let i = 0; i <= 20; i++) { const [x, y] = rampAt(p, i / 20); c.lineTo(x, y + dy); } };
export function rampLow(c, p, T, t) { c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = '#08041e44'; c.lineWidth = 34; path(c, p, 16); c.stroke(); c.strokeStyle = '#ffffff26'; c.lineWidth = 34; path(c, p); c.stroke(); const [x, y] = rampAt(p, .1), a = Math.atan2(y - p.y, x - p.x) + Math.PI / 2; c.save(); c.translate(p.x, p.y); c.rotate(a); c.fillStyle = T.c[1]; c.beginPath(); c.moveTo(-28, 16); c.lineTo(-18, -20); c.lineTo(18, -20); c.lineTo(28, 16); c.fill(); for (let q = 0; q < 2; q++) { c.globalAlpha = .5 + .5 * Math.sin(t * 6 - q * 1.4); line(c, '#fff', 5, [-10, 8 - q * 13], [0, -2 - q * 13], [10, 8 - q * 13]); } c.restore(); c.globalAlpha = 1; }
export function rampHigh(c, p, T) { for (const s of [-1, 1]) { c.strokeStyle = T.rail; c.lineWidth = 5; c.beginPath(); for (let i = 0; i <= 20; i++) { const [x, y] = rampAt(p, i / 20), [x2, y2] = rampAt(p, Math.min(1, i / 20 + .02)), [x0, y0] = rampAt(p, Math.max(0, i / 20 - .02)), d = Math.hypot(x2 - x0, y2 - y0) || 1; c.lineTo(x - (y2 - y0) / d * 17 * s, y + (x2 - x0) / d * 17 * s); } c.stroke(); } }
function ball(c, b, up = false) { if (b.held && b.held.t < .5) return; if (up) dot(c, '#08041e44', b.x + 6, b.y + 20, R); else dot(c, '#08041e77', b.x + 3, b.y + 6, R); const g = c.createRadialGradient(b.x - 4, b.y - 5, 1, b.x, b.y, R + 1); g.addColorStop(0, '#fff'); g.addColorStop(.35, '#dfe6ff'); g.addColorStop(.8, '#8f9bd0'); g.addColorStop(1, '#4a5490'); c.fillStyle = g; c.beginPath(); c.arc(b.x, b.y, up ? R * 1.12 : R, 0, 7); c.fill(); starry(c, b.x + Math.sin(b.a) * 4, b.y + 2, 4.5, '#ff7ab0cc', b.a); }

export function drawTable(c, g, T, t, board, { pull = 0, fx = null } = {}) {
  c.drawImage(board, 0, 0, W, H); const lamps = g.double > 0 ? 14 : 5;
  for (let i = 0; i < 18; i++) { const a = Math.PI + i / 17 * Math.PI, x = 300 + Math.cos(a) * 270, y = 216 + Math.sin(a) * 186; dot(c, Math.sin(t * lamps - i * .9) > .3 ? '#fff3b0' : '#ffffff44', x, y, 4.4); }
  const list = g.parts, low = (k) => /star|boost|tunnel|pipe|hat|bellgate|moon|clover|magnet|whirl|jump/.test(k);
  list.forEach((p, i) => { if (p.k === 'ramp') rampLow(c, p, T, t); else if (low(p.k)) part(c, p, T, t, i); });
  g.kick.forEach((on, i) => { if (on) stamp(c, WHO, i ? 524 : 31, 940 + Math.sin(t * 3 + i) * 3, 44); });
  if (g.how === 'gentle') { dot(c, '#08041e66', 280, 957, 12); dot(c, T.c[0], 278, 952, 11); dot(c, '#fffc', 275, 949, 3); }
  for (const b of g.balls) if (!b.ride) { b.trail.push(b.x, b.y); if (b.trail.length > 20) b.trail.splice(0, 2); for (let i = 0; i < b.trail.length; i += 2) { c.globalAlpha = i / b.trail.length * .22; dot(c, '#fff', b.trail[i], b.trail[i + 1], R * i / b.trail.length); } c.globalAlpha = 1; ball(c, b); }
  list.forEach((p, i) => { if (p.k !== 'ramp' && !low(p.k)) part(c, p, T, t, i); });
  g.flip.forEach((f, i) => { const [x1, y1, x2, y2] = flipEnds(i, f.a), a = Math.atan2(y2 - y1, x2 - x1); c.save(); c.translate(x1, y1); c.rotate(a); if (i) c.scale(1, -1); for (const [dy, q] of [[6, '#08041e66'], [2, '#b8501a'], [0, '#ff8f33']]) { c.save(); c.translate(0, i ? -dy : dy); c.fillStyle = q; c.beginPath(); c.arc(0, 0, 14, Math.PI / 2, -Math.PI / 2); c.lineTo(FLIP.len, -8); c.arc(FLIP.len, 0, 8, -Math.PI / 2, Math.PI / 2); c.closePath(); c.fill(); c.restore(); } for (const x of [22, 40, 58]) line(c, '#d9641a', 2.4, [x, -9 + x * .04], [x + 3, -2]); for (const q of [-.5, 0, .5]) dot(c, '#6fd06a', -15, q * 14, 11, 4.4, q); dot(c, '#fff6e4', 0, 0, 5); c.restore(); });
  line(c, '#fff6e4', 5, [LANE, 238], [594, 196]);
  const y = 966 + pull * 26; for (let i = 0; i < 6; i++) line(c, '#d9dcec', 3.4, [562, y + 8 + i * (34 - pull * 22) / 6], [580, y + 11 + i * (34 - pull * 22) / 6]);
  c.fillStyle = '#ff6b5e'; c.beginPath(); c.roundRect(557, y - 2, 28, 9, 4); c.fill();
  list.forEach((p) => { if (p.k === 'ramp') rampHigh(c, p, T); }); for (const b of g.balls) if (b.ride) ball(c, b, true); fx?.();
}

export const fakeGame = (table) => ({ parts: table.parts.map((p) => ({ ...p, glow: 0, down: [0, 0, 0], lit: p.k === 'star' || p.k === 'moon' || p.k === 'clover' })), balls: [], flip: [{ a: FLIP.rest }, { a: FLIP.rest }], kick: [true, true], double: 0 });
export function boardFor(th, k = 1) { const b = document.createElement('canvas'); b.width = W * k; b.height = H * k; const c = b.getContext('2d'); c.scale(k, k); paintBoard(c, th); return b; }
export function mini(table, w = 150) { const b = document.createElement('canvas'); b.width = w * 2; b.height = w * 2 * H / W; const c = b.getContext('2d'), k = w * 2 / W; c.scale(k, k); drawTable(c, fakeGame(table), THEMES[table.th] ?? THEMES.pond, 1, boardFor(table.th, k)); return b; }
