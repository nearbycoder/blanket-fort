import { h, $, ready, stage, drag, button, sound, rnd, pick, calm, clamp } from '/shared/fort.js';
import { sfx, ambience } from '/shared/sounds.js';
import { rooms as more } from './more.js';
import { rooms2 as more2 } from './more2.js';
await ready;

const ROOMS = { moon: 'Breathe with the moon', stars: 'Light the stars', globe: 'Snow globe', window: 'Rainy window', monster: 'Feed a worry', sounds: 'Mix some sounds' };
let room = 'moon', t = 0, S, rt = 0; const main = $('#main'), view = h('div', { class: 'full' }), word = h('div', { class: 'word', role: 'status' }), rooms = h('div', { class: 'rooms' }), extra = h('div'); main.append(view); view.append(word, extra, rooms);
const say = (a, b) => { const k = a + (b ?? ''); if (word.dataset.k === k) return; word.dataset.k = k; word.replaceChildren(...[a, b && h('small', b)].filter(Boolean)); };
const night = (c, w, hh, a = '#12144a', b = '#5a5fc0') => { const g = c.createLinearGradient(0, 0, 0, hh); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(0, 0, w, hh); }, dots = Array.from({ length: 90 }, () => [Math.random(), Math.random() * .8, rnd(.6, 2), rnd(0, 6)]), twinkle = (c, w, hh, a = 1) => { for (const [x, y, r, q] of dots) { c.fillStyle = `rgba(255,255,255,${a * (.35 + .35 * Math.sin(t + q * 3))})`; c.beginPath(); c.arc(x * w, y * hh, r, 0, 7); c.fill(); } };
const hills = (c, w, hh, cols) => cols.forEach((col, i) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, hh); for (let x = 0; x <= w + 24; x += 24) c.lineTo(x, hh - 210 + i * 58 + Math.sin(x * .004 + i * 2.1 + t * .05) * 30); c.lineTo(w, hh); c.fill(); });

// ---- 9 selectable gentle breathing guides
const BREATHES = [
  { name: 'Moon breath', in: 4, hold: 1.5, out: 6, rest: 0, sky: ['#141650', '#7a6fd0'], orb: '#ffe9a8', tip: 'Follow the moon. In through your nose, out through your mouth.' },
  { name: 'Box breath', in: 4, hold: 4, out: 4, rest: 4, sky: ['#142458', '#5680c8'], orb: '#d8f2ff', tip: 'Four slow counts each side: in, hold, out, rest.' },
  { name: 'Belly balloon', in: 4, hold: 2, out: 6, rest: 0, sky: ['#281652', '#9c6ab8'], orb: '#ffd4a8', tip: 'Fill your tummy like a soft warm balloon, then let it float down.' },
  { name: 'Ocean wave', in: 5, hold: 1, out: 5, rest: 0, sky: ['#102e56', '#4692b8'], orb: '#b8f4ff', tip: 'Ride the calm wave in, pause at the crest, and roll back out.' },
  { name: 'Star breath', in: 3, hold: 3, out: 3, rest: 3, sky: ['#121244', '#5850b0'], orb: '#fff0a4', tip: 'Easy three-count starlight breaths. Soft and steady.' },
  { name: 'Sleepy owl', in: 4, hold: 7, out: 8, rest: 0, sky: ['#14143c', '#4a468c'], orb: '#f2e0b4', tip: 'Breathe in for four, stay still like an owl for seven, sigh out for eight.' },
  { name: 'Flower & candle', in: 4, hold: 1, out: 5, rest: 0, sky: ['#2e1a54', '#c07a9e'], orb: '#ffe0c8', tip: 'Sniff a sweet flower slowly in, then gently blow a birthday candle.' },
  { name: 'Cloud drift', in: 5, hold: 2, out: 7, rest: 0, sky: ['#1e3468', '#8aa6dc'], orb: '#ffffff', tip: 'Long, slow exhales help your shoulders melt down.' },
  { name: 'Butterfly wings', in: 3, hold: 1, out: 4, rest: 0, sky: ['#1a2458', '#7868c8'], orb: '#ffd8f0', tip: 'Gentle quick rhythm for fluttering thoughts. Open in, fold out.' },
];
let breathIdx = 0, breaths = 0;

function moon(c, w, hh) {
  const g = BREATHES[breathIdx], ALL = g.in + g.hold + g.out + g.rest, p = rt % ALL;
  let k = 0, phase = 'in';
  if (p < g.in) { k = p / g.in; phase = 'in'; }
  else if (p < g.in + g.hold) { k = 1; phase = 'hold'; }
  else if (p < g.in + g.hold + g.out) { k = 1 - (p - g.in - g.hold) / g.out; phase = 'out'; }
  else { k = 0; phase = 'rest'; }
  const e = k * k * (3 - 2 * k), big = Math.min(w, hh) * (.13 + e * .12), y = hh * .48;
  night(c, w, hh, g.sky[0], g.sky[1]); twinkle(c, w, hh);
  for (let i = 4; i > 0; i--) { c.fillStyle = `rgba(255,233,168,${.05 + .03 * e})`; c.beginPath(); c.arc(w / 2, y, big * (1 + i * .22 * (.4 + e)), 0, 7); c.fill(); }
  hills(c, w, hh, ['#4a4fb0', '#383c94', '#282b74']);
  c.save(); c.translate(w / 2, y);
  // subtle cycle ring
  c.strokeStyle = '#ffffff38'; c.lineWidth = 4; c.beginPath(); c.arc(0, 0, big + 16, -Math.PI / 2, -Math.PI / 2 + (p / ALL) * Math.PI * 2); c.stroke();
  c.fillStyle = g.orb; c.beginPath(); c.arc(0, 0, big, 0, 7); c.fill();
  c.fillStyle = '#00000014'; for (const [a, b, r] of [[-.55, -.45, .16], [.5, .45, .2], [.55, -.5, .1], [-.3, .65, .1]]) { c.beginPath(); c.arc(a * big, b * big, r * big, 0, 7); c.fill(); }
  c.strokeStyle = '#6a5a30'; c.lineWidth = Math.max(3, big * .035); c.lineCap = 'round';
  for (const s of [-1, 1]) { c.beginPath(); c.arc(s * big * .3, -big * .06, big * .12, .3, 2.84); c.stroke(); }
  c.beginPath();
  if (phase === 'in') c.ellipse(0, big * .28, big * .05, big * .05, 0, 0, 7);
  else if (phase === 'hold' || phase === 'rest') c.arc(0, big * .18, big * .14, .5, 2.64);
  else c.ellipse(0, big * .28, big * (.1 - .04 * (1 - k)), big * .08, 0, 0, 7);
  c.stroke();
  c.fillStyle = '#ff9e9e55'; for (const s of [-1, 1]) { c.beginPath(); c.ellipse(s * big * .5, big * .16, big * .13, big * .08, 0, 0, 7); c.fill(); }
  c.restore();
  if (phase === 'out') for (let i = 0; i < 9; i++) { const u = (p - g.in - g.hold) / g.out, q = (u * 1.4 + i / 9) % 1; c.fillStyle = `rgba(255,255,255,${.35 * (1 - q)})`; c.beginPath(); c.arc(w / 2 + Math.sin(i * 2.4) * big * .5 * (1 + q * 2), y + big * (.4 + q * 1.4), 5 + q * 16, 0, 7); c.fill(); }
  const n = Math.floor(rt / ALL); if (n !== breaths) { breaths = n; sfx('chime', { vol: .18, rate: .5 }); }
  const label = phase === 'in' ? 'Breathe in' : phase === 'hold' ? 'Hold it gently' : phase === 'out' ? 'And slowly out' : 'Rest softly';
  say(label, n > 2 ? 'That is lovely. Stay as long as you like.' : g.tip);
}

// ---- light the stars (18 constellations!)
let sky = [];
const PICS = {
  Bear: [[.3, .5], [.36, .4], [.44, .36], [.5, .44], [.56, .36], [.64, .4], [.7, .5], [.66, .62], [.56, .68], [.44, .68], [.34, .62]],
  Boat: [[.3, .58], [.7, .58], [.62, .7], [.38, .7], [.5, .58], [.5, .3], [.66, .5]],
  Heart: [[.5, .7], [.36, .54], [.34, .42], [.42, .35], [.5, .42], [.58, .35], [.66, .42], [.64, .54]],
  Fish: [[.3, .5], [.4, .4], [.54, .4], [.64, .5], [.74, .4], [.74, .6], [.54, .6], [.4, .6]],
  Cat: [[.36, .44], [.34, .32], [.44, .38], [.56, .38], [.66, .32], [.64, .44], [.66, .62], [.5, .68], [.34, .62]],
  Owl: [[.38, .36], [.44, .42], [.56, .42], [.62, .36], [.66, .54], [.58, .68], [.42, .68], [.34, .54]],
  Whale: [[.26, .54], [.36, .42], [.54, .42], [.66, .52], [.76, .44], [.74, .58], [.62, .62], [.38, .64]],
  Crown: [[.3, .64], [.3, .4], [.42, .52], [.5, .34], [.58, .52], [.7, .4], [.7, .64]],
  Rocket: [[.5, .28], [.6, .44], [.6, .62], [.68, .68], [.56, .66], [.44, .66], [.32, .68], [.4, .62], [.4, .44]],
  Butterfly: [[.5, .46], [.34, .34], [.28, .48], [.44, .52], [.34, .64], [.5, .56], [.66, .64], [.56, .52], [.72, .48], [.66, .34]],
  House: [[.34, .68], [.34, .48], [.5, .32], [.66, .48], [.66, .68]],
  Tree: [[.5, .3], [.64, .52], [.56, .52], [.68, .66], [.54, .66], [.54, .74], [.46, .74], [.46, .66], [.32, .66], [.44, .52], [.36, .52]],
  Moon: [[.58, .32], [.44, .36], [.36, .5], [.44, .64], [.58, .68], [.48, .58], [.48, .42]],
  Bunny: [[.42, .28], [.46, .44], [.54, .44], [.58, .28], [.62, .48], [.64, .66], [.36, .66], [.38, .48]],
  Duck: [[.32, .58], [.42, .5], [.52, .48], [.56, .36], [.66, .38], [.62, .48], [.68, .6], [.58, .68], [.38, .68]],
  Fox: [[.34, .36], [.44, .44], [.56, .44], [.66, .36], [.62, .56], [.5, .68], [.38, .56]],
  Flower: [[.5, .34], [.6, .42], [.64, .52], [.58, .64], [.42, .64], [.36, .52], [.4, .42]],
  Dragon: [[.26, .58], [.36, .46], [.46, .34], [.56, .44], [.68, .38], [.74, .48], [.64, .58], [.52, .66], [.36, .66]],
};
let pic = 'Bear', full = 0;
function freshSky() { pic = pick(Object.keys(PICS).filter((k) => k !== pic)); sky = PICS[pic].map(([x, y]) => ({ x, y, on: 0 })); full = 0; }
function stars(c, w, hh, dt) {
  night(c, w, hh, '#0b0d38', '#33368a'); twinkle(c, w, hh, .5); hills(c, w, hh, ['#2a2d78', '#1f2260', '#15174a']); const m = Math.min(w, hh * 1.25), at = (q) => [w / 2 + (q.x - .5) * m, hh * .48 + (q.y - .5) * m * .8], n = sky.filter((q) => q.on).length; if (n === sky.length && !full) { full = .01; sfx('twinkle', { vol: .6 }); } if (full) { full += dt; c.strokeStyle = `rgba(255,233,168,${Math.min(.8, full * .5)})`; c.lineWidth = 3; c.beginPath(); sky.slice(0, Math.ceil(full * 6)).forEach((q, i) => c[i ? 'lineTo' : 'moveTo'](...at(q))); if (full * 6 > sky.length && pic !== 'Boat') c.closePath(); c.stroke(); if (full > 7) freshSky(); }
  for (const q of sky) { const [x, y] = at(q); if (q.on) q.on = Math.min(1, q.on + dt * 2); const r = 6 + q.on * 11 + Math.sin(t * 2 + q.x * 30) * 2; if (q.on) { const g = c.createRadialGradient(x, y, 2, x, y, r * 4); g.addColorStop(0, '#ffe9a8aa'); g.addColorStop(1, '#ffe9a800'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r * 4, 0, 7); c.fill(); } c.fillStyle = q.on ? '#ffe9a8' : '#aab0ff'; c.save(); c.translate(x, y); c.rotate(Math.sin(t + q.y * 20) * .2); c.beginPath(); for (let i = 0; i < 10; i++) { const a = i * .6283, z = i % 2 ? r * .5 : r; c.lineTo(Math.sin(a) * z, -Math.cos(a) * z); } c.fill(); c.restore(); } say(full ? `A ${pic.toLowerCase()}!` : 'Light the stars', full ? 'Another sky is coming.' : 'Touch each one softly. There is no hurry at all.');
}

// ---- snow globe (6 switchable winter scenes!)
const GLOBE_SCENES = ['Cottage', 'Lighthouse', 'Woodland', 'Castle', 'Iceberg', 'Starry tent'];
let globeIdx = 0;
let flakes = Array.from({ length: 170 }, () => ({ x: rnd(-.7, .7), y: rnd(.3, .66), vx: 0, vy: 0, r: rnd(1.5, 4) })), shake = [0, 0], gx = 0, grab = null, calmFor = 0;
function drawGlobeScene(c, R) {
  const s = GLOBE_SCENES[globeIdx];
  const pine = (a, b) => { c.fillStyle = '#2f7a5a'; for (let i = 0; i < 3; i++) { const q = R * (.24 - i * .06) * b, z = R * (.56 - i * .2 * b); c.beginPath(); c.moveTo(a * R - q, z); c.lineTo(a * R, z - R * .28 * b); c.lineTo(a * R + q, z); c.fill(); } };
  if (s === 'Cottage') {
    for (const [a, b] of [[-.55, .8], [.62, .7]]) pine(a, b);
    c.fillStyle = '#d8604a'; c.fillRect(-R * .22, R * .22, R * .44, R * .36);
    c.fillStyle = '#7a3a4a'; c.beginPath(); c.moveTo(-R * .3, R * .24); c.lineTo(0, -R * .06); c.lineTo(R * .3, R * .24); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-R * .3, R * .24); c.lineTo(0, -R * .06); c.lineTo(R * .3, R * .24); c.lineTo(R * .22, R * .22); c.quadraticCurveTo(0, R * .02, -R * .22, R * .22); c.fill();
    c.fillStyle = `rgba(255,226,122,${.8 + .2 * Math.sin(t * 5)})`; c.fillRect(-R * .14, R * .3, R * .11, R * .11); c.fillRect(R * .04, R * .3, R * .11, R * .11);
  } else if (s === 'Lighthouse') {
    c.fillStyle = '#fff4e6'; c.beginPath(); c.moveTo(-R * .16, R * .6); c.lineTo(-R * .1, -R * .24); c.lineTo(R * .1, -R * .24); c.lineTo(R * .16, R * .6); c.fill();
    c.fillStyle = '#d84a4a'; c.fillRect(-R * .12, -R * .05, R * .24, R * .16); c.fillRect(-R * .14, R * .26, R * .28, R * .16);
    c.fillStyle = `rgba(255,233,168,${.65 + .35 * Math.sin(t * 2)})`; c.beginPath(); c.arc(0, -R * .3, R * .14, 0, 7); c.fill();
    c.fillStyle = '#d84a4a'; c.beginPath(); c.moveTo(-R * .14, -R * .36); c.lineTo(0, -R * .52); c.lineTo(R * .14, -R * .36); c.fill();
  } else if (s === 'Woodland') {
    for (const [a, b] of [[-.56, .85], [-.18, 1.05], [.24, .92], [.58, .75]]) pine(a, b);
    c.fillStyle = '#8c5a38'; c.beginPath(); c.ellipse(0, R * .54, R * .14, R * .09, 0, 0, 7); c.fill();
    c.fillStyle = '#8c5a38'; c.beginPath(); c.arc(-R * .12, R * .44, R * .07, 0, 7); c.fill();
  } else if (s === 'Castle') {
    c.fillStyle = '#d0c8e8'; c.fillRect(-R * .42, R * .12, R * .22, R * .48); c.fillRect(R * .2, R * .12, R * .22, R * .48); c.fillRect(-R * .22, R * .22, R * .44, R * .38);
    c.fillStyle = '#6a52a8';
    for (const cx of [-.31, .31]) { c.beginPath(); c.moveTo((cx - .15) * R, R * .14); c.lineTo(cx * R, -R * .2); c.lineTo((cx + .15) * R, R * .14); c.fill(); }
    c.fillStyle = '#ffe9a8'; c.fillRect(-R * .07, R * .36, R * .14, R * .2);
  } else if (s === 'Iceberg') {
    c.fillStyle = '#d8f4ff'; c.beginPath(); c.moveTo(-R * .65, R * .6); c.lineTo(-R * .24, -R * .18); c.lineTo(R * .08, R * .12); c.lineTo(R * .36, -R * .04); c.lineTo(R * .66, R * .6); c.fill();
    c.fillStyle = '#242240'; c.beginPath(); c.ellipse(-R * .16, R * .46, R * .08, R * .12, 0, 0, 7); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.ellipse(-R * .16, R * .48, R * .05, R * .08, 0, 0, 7); c.fill();
  } else {
    for (const [a, b] of [[-.58, .75], [.58, .75]]) pine(a, b);
    c.fillStyle = '#f08a58'; c.beginPath(); c.moveTo(-R * .34, R * .58); c.lineTo(0, R * .02); c.lineTo(R * .34, R * .58); c.fill();
    c.fillStyle = `rgba(255,226,122,${.8 + .2 * Math.sin(t * 4)})`; c.beginPath(); c.moveTo(-R * .14, R * .58); c.lineTo(0, R * .26); c.lineTo(R * .14, R * .58); c.fill();
  }
}
function globe(c, w, hh, dt) {
  night(c, w, hh, '#2a2466', '#b080c8'); twinkle(c, w, hh, .6); const R = Math.min(w * .38, hh * .26), x = w / 2 + gx, y = hh * .48; gx *= .9; shake[0] *= .88; shake[1] *= .88; const force = Math.hypot(...shake); calmFor = force > 2 ? 0 : calmFor + dt; c.save(); c.translate(x, y); c.rotate(gx * .0018); c.fillStyle = '#7a4a2c'; c.beginPath(); c.moveTo(-R * .78, R * .72); c.lineTo(R * .78, R * .72); c.lineTo(R * .92, R * 1.22); c.lineTo(-R * .92, R * 1.22); c.fill(); c.fillStyle = '#ffd66b'; c.fillRect(-R * .86, R * .9, R * 1.72, R * .1); c.save(); c.beginPath(); c.arc(0, 0, R, 0, 7); c.clip(); const g = c.createLinearGradient(0, -R, 0, R); g.addColorStop(0, '#2f4fa8'); g.addColorStop(1, '#a8d8ff'); c.fillStyle = g; c.fillRect(-R, -R, R * 2, R * 2); c.fillStyle = '#ffe9a8'; c.beginPath(); c.arc(R * .4, -R * .5, R * .14, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.ellipse(0, R * .95, R * 1.1, R * .42, 0, 0, 7); c.fill();
  drawGlobeScene(c, R);
  for (const f of flakes) { f.vx += (-shake[0] * .004 + (Math.random() - .5) * .3) * dt * 3; f.vy += (.05 - shake[1] * .004) * dt * 3; if (force > 3) { f.vx += (Math.random() - .5) * force * .004; f.vy -= Math.random() * force * .004; } f.vx *= .985; f.vy = clamp(f.vy * .985, -1.4, .16); f.x += f.vx * dt; f.y += f.vy * dt; const d = Math.hypot(f.x, f.y), floor = .62 + Math.abs(f.x) * .1; if (d > .96) { f.x *= .96 / d; f.y *= .96 / d; f.vx *= -.4; f.vy *= -.4; } if (f.y > floor) { f.y = floor; f.vx *= .8; f.vy = 0; } c.fillStyle = '#fff'; c.beginPath(); c.arc(f.x * R, f.y * R, f.r * R / 220, 0, 7); c.fill(); } c.restore();
  c.fillStyle = '#ffffff16'; c.beginPath(); c.arc(0, 0, R, 0, 7); c.fill(); c.strokeStyle = '#ffffffc0'; c.lineWidth = 5; c.stroke(); c.strokeStyle = '#ffffff90'; c.lineWidth = R * .05; c.lineCap = 'round'; c.beginPath(); c.arc(0, 0, R * .86, 3.5, 4.3); c.stroke(); c.restore(); say(calmFor > 7 ? 'Listen how quiet it is' : 'Give it a shake', calmFor > 7 ? 'Your thoughts can settle like that too.' : 'Drag the globe about, then watch until every flake has landed.');
}

// ---- rainy window
let fog = null, fc = null, drops = [];
function steam() { const w = Math.max(2, S.w), hh = Math.max(2, S.h); fog = h('canvas', { width: w, height: hh }); fc = fog.getContext('2d'); fc.fillStyle = '#cfdcf0d9'; fc.fillRect(0, 0, w, hh); }
function rainy(c, w, hh, dt) {
  if (!fog || fog.width !== Math.round(w)) steam(); night(c, w, hh, '#1c2a5a', '#4a6a9a'); for (let i = 0; i < 24; i++) { const x = (i * 173 % 100) / 100 * w, y = hh * .35 + (i * 61 % 50) / 100 * hh, r = 14 + i % 5 * 9; c.fillStyle = ['#ffd66b66', '#ff9ec466', '#9fe4ff66', '#ffb15a66'][i % 4]; c.beginPath(); c.arc(x, y, r + Math.sin(t + i) * 2, 0, 7); c.fill(); } c.fillStyle = '#16204a'; for (let i = 0; i < 14; i++) { const x = i / 14 * w, a = 90 + i * 57 % 130; c.fillRect(x, hh - a, w / 14 - 6, a); c.fillStyle = '#ffe27a99'; for (let j = 0; j < 3; j++) if ((i * 7 + j * 3) % 4) c.fillRect(x + 12, hh - a + 16 + j * 30, 12, 15); c.fillStyle = '#16204a'; }
  fc.globalCompositeOperation = 'source-over'; fc.fillStyle = `rgba(207,220,240,${dt * .02})`; fc.fillRect(0, 0, w, hh); c.drawImage(fog, 0, 0, w, hh); if (drops.length < 70 && Math.random() < dt * 14) drops.push({ x: rnd(0, w), y: rnd(-20, hh * .7), r: rnd(3, 8), v: 0, w: rnd(.5, 4) }); fc.globalCompositeOperation = 'destination-out'; drops = drops.filter((d) => { d.w -= dt; if (d.w < 0) { d.v = Math.min(230, d.v + dt * 160); d.y += d.v * dt; d.x += Math.sin(d.y * .05) * .5; fc.beginPath(); fc.arc(d.x, d.y, d.r * .8, 0, 7); fc.fill(); if (Math.random() < dt * 1.2) d.w = rnd(.2, 1.4), d.v = 0; } c.fillStyle = '#ffffff70'; c.beginPath(); c.ellipse(d.x, d.y, d.r * .85, d.r * 1.2, 0, 0, 7); c.fill(); c.fillStyle = '#ffffffd0'; c.beginPath(); c.arc(d.x - d.r * .25, d.y - d.r * .4, d.r * .25, 0, 7); c.fill(); return d.y < hh + 20; }); fc.globalCompositeOperation = 'source-over';
  c.strokeStyle = '#6a4a3a'; c.lineWidth = 22; c.strokeRect(0, 0, w, hh); c.lineWidth = 12; c.beginPath(); c.moveTo(w / 2, 0); c.lineTo(w / 2, hh); c.stroke(); say('Draw on the window', 'It steams up again all by itself.');
}

// ---- the worry monster (18 comforting replies + prompt chips!)
const WORRY_REPLIES = [
  'Gulp. All gone.',
  'Delicious. A bit crunchy.',
  'Yum. Tastes like Tuesday.',
  'Burp! Pardon me.',
  'That one was heavy. Well done for sharing it.',
  'Nom nom. Tasted a tiny bit like toast.',
  'Swallowed whole! My tummy is very safe for worries.',
  'Munch, crunch. You do not have to carry that one alone.',
  'Ooh, tangy! Thank you for feeding me.',
  'Gone in one bite. Take a nice slow breath now.',
  'That was a prickly one, but I chewed it right up.',
  'Slurp! Like noodle soup for a monster.',
  'All tucked away in my monster pocket. Safe and sound.',
  'Crumbs! Not even a tiny scrap left.',
  'You were brave to write that down. Delicious!',
  'Mmmm, warm and biscuity. Got any more?',
  'Chomp! Smaller already, was it not?',
  'Thank you. Telling a worry out loud makes it shrink.',
];
const WORRY_PROMPTS = [
  'A noisy day', 'A bad dream', 'Feeling muddled', 'Too many thoughts',
  'A tricky sum', 'Missing someone', 'Butterflies in my tummy', 'Being hurried',
  'Feeling grumpy', 'A loud sound', 'Tomorrow feels big', 'I just feel a bit flat',
];
let mouth = 0, chew = 0, papers = [], tummy = 0, line = 'Tell it a worry';
function feedWorry(text) { papers.push({ text, k: 0, x: 0, y: 0 }); line = 'Ooh, for me?'; sfx('swoosh-in'); }
function monster(c, w, hh, dt) {
  night(c, w, hh, '#2a1f5e', '#6f58b8'); twinkle(c, w, hh, .5); hills(c, w, hh, ['#4a3a94', '#3a2c7c', '#2a2060']); const x = w / 2, y = hh * .46, s = Math.min(w / 560, hh / 720, 1.05), b = Math.sin(t * 1.6) * 5; chew = Math.max(0, chew - dt); mouth += ((papers.length ? 1 : chew ? .35 + .35 * Math.sin(t * 16) : .12) - mouth) * Math.min(1, dt * 10); c.save(); c.translate(x, y + 30 * s); c.scale(s, s); c.fillStyle = '#0003'; c.beginPath(); c.ellipse(0, 150, 150, 24, 0, 0, 7); c.fill(); c.fillStyle = '#5fcfb0'; for (const f of [-1, 1]) { c.beginPath(); c.ellipse(f * 60, 142, 36, 20, 0, 0, 7); c.fill(); c.save(); c.translate(f * 128, 40 + b); c.rotate(f * (-.5 + Math.sin(t * 2) * .1)); c.beginPath(); c.ellipse(0, 26, 20, 46, 0, 0, 7); c.fill(); c.restore(); } c.beginPath(); for (let i = 0; i <= 60; i++) { const a = i / 60 * 6.283, r = 138 + Math.sin(i * 3) * 4 + tummy * 10; c.lineTo(Math.cos(a) * r, 20 + b * .5 + Math.sin(a) * (r * .96)); } c.fill(); c.fillStyle = '#a8f0d8'; c.beginPath(); c.ellipse(0, 78, 84 + tummy * 8, 62, 0, 0, 7); c.fill(); for (const f of [-1, 1]) { c.fillStyle = '#ffd66b'; c.beginPath(); c.moveTo(f * 50, -98 + b); c.quadraticCurveTo(f * 84, -160 + b, f * 104, -138 + b); c.quadraticCurveTo(f * 92, -110 + b, f * 84, -84 + b); c.fill(); }
  for (const f of [-1, 1]) { c.fillStyle = '#fff'; c.beginPath(); c.arc(f * 44, -46 + b, 33, 0, 7); c.fill(); c.fillStyle = '#1d2350'; const p = papers[0], ly = p ? clamp((p.y - y) / 40, -9, 9) : Math.sin(t * .7) * 3; if (chew || Math.sin(t * .8) > .98) { c.strokeStyle = '#1d2350'; c.lineWidth = 6; c.lineCap = 'round'; c.fillStyle = '#5fcfb0'; c.beginPath(); c.arc(f * 44, -46 + b, 34, 0, 7); c.fill(); c.beginPath(); c.arc(f * 44, -52 + b, 18, .4, 2.74); c.stroke(); } else { c.beginPath(); c.arc(f * 44 - f * 5, -44 + b + ly, 15, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(f * 44 - f * 5 + 5, -50 + b + ly, 5, 0, 7); c.fill(); } } c.fillStyle = '#3a1a4a'; c.beginPath(); c.ellipse(0, 24 + b, 54, 6 + mouth * 34, 0, 0, 7); c.fill(); c.save(); c.clip(); c.fillStyle = '#ff7a9a'; c.beginPath(); c.ellipse(0, 24 + b + mouth * 34, 30, 16, 0, 0, 7); c.fill(); c.fillStyle = '#fff'; for (const q of [-24, 0, 24]) { c.beginPath(); c.moveTo(q - 8, 18 + b - mouth * 36); c.lineTo(q, 32 + b - mouth * 34); c.lineTo(q + 8, 18 + b - mouth * 36); c.fill(); } c.restore(); c.restore();
  papers = papers.filter((p) => { p.k += dt * .9; const e = Math.min(1, p.k), ty = y + 54 * s; p.x = w / 2 + (1 - e) * Math.sin(p.k * 9) * 60; p.y = hh - 160 + (ty - hh + 160) * e; const q = 1 - e * .72; c.save(); c.translate(p.x, p.y); c.rotate(Math.sin(p.k * 8) * .3); c.scale(q, q); c.fillStyle = '#fff'; c.beginPath(); c.roundRect(-70, -42, 140, 84, 8); c.fill(); c.fillStyle = '#5a6fd0'; c.font = '700 16px Andika'; c.textAlign = 'center'; const L = p.text.match(/.{1,16}(\s|$)|\S{1,16}/g) ?? [p.text]; L.slice(0, 4).forEach((s2, i) => c.fillText(s2.trim(), 0, -20 + i * 19)); c.restore(); if (p.k >= 1) { chew = 1.8; tummy = Math.min(3, tummy + .6); sfx('eat'); setTimeout(() => { line = pick(WORRY_REPLIES); if (Math.random() < .5) sfx('giggle', { vol: .5 }); }, 1500); return false; } return true; }); tummy = Math.max(0, tummy - dt * .05); say(line, 'It eats worries, and it never tells anyone. If a worry is big or keeps coming back, tell a grown-up you trust too. They would want to know.');
}

const mixer = {}, SOUNDS = { rain: 'Rain', waves: 'Waves', fire: 'Camp fire', wind: 'Wind', crickets: 'Crickets', forest: 'Forest', underwater: 'Under the sea' }, vol = {};
function sounds(c, w, hh) { night(c, w, hh, '#143a5a', '#5aa0a8'); twinkle(c, w, hh, .4 + (vol.crickets ?? 0)); if (vol.rain) { c.strokeStyle = `rgba(200,230,255,${vol.rain * .6})`; c.lineWidth = 2; c.beginPath(); for (let i = 0; i < 120 * vol.rain; i++) { const x = i * 97 % w, y = (i * 211 + t * 900) % hh; c.moveTo(x, y); c.lineTo(x - 3, y + 18); } c.stroke(); } hills(c, w, hh, ['#2f7a7a', '#1f5f66', '#134a55']); if (vol.waves) for (let i = 0; i < 4; i++) { c.fillStyle = `rgba(110,200,240,${.35 * vol.waves})`; c.beginPath(); c.moveTo(0, hh); for (let x = 0; x <= w + 20; x += 20) c.lineTo(x, hh - 150 * vol.waves + i * 34 + Math.sin(x * .012 + t * (1 + i * .3) + i) * 14); c.lineTo(w, hh); c.fill(); } if (vol.fire) { const g = c.createRadialGradient(w / 2, hh, 10, w / 2, hh, 420 * vol.fire + 80); g.addColorStop(0, `rgba(255,170,60,${.6 + Math.sin(t * 13) * .08})`); g.addColorStop(1, 'rgba(255,170,60,0)'); c.fillStyle = g; c.fillRect(0, 0, w, hh); } say('Mix some sounds', 'Slide them up until it is just right.'); }
function mixDesk() { return h('div', { class: 'mix' }, Object.entries(SOUNDS).map(([k, n]) => { const r = h('input', { type: 'range', min: '0', max: '1', step: '.05', value: String(vol[k] ?? 0) }); r.addEventListener('change', () => { vol[k] = +r.value; mixer[k]?.stop(); mixer[k] = vol[k] ? sfx(k, { vol: vol[k] * .9, loop: true }) : null; }); r.addEventListener('input', () => { vol[k] = +r.value; }); return h('label', n, r); })); }

const input = (ask, label, done, max = 90) => { const i = h('input', { maxlength: max, placeholder: ask, 'aria-label': ask, autocomplete: 'off' }), go2 = () => { if (!i.value.trim()) return i.focus(); done(i.value.trim()); i.value = ''; }; i.addEventListener('keydown', (e) => { if (e.key === 'Enter') go2(); }); return h('div', { class: 'tell' }, i, button(label, go2)); };
const MORE = { ...more({ night, twinkle, hills, say, input }), ...more2({ night, twinkle, hills, say }) };
const SHORT = { moon: 'Moon', stars: 'Stars', globe: 'Snow', window: 'Window', monster: 'Worries', sounds: 'Sounds' };
for (const [k, m] of Object.entries(MORE)) { ROOMS[k] = m.name; SHORT[k] = m.short; }
const DRAW = { moon, stars, globe, window: rainy, monster, sounds, ...Object.fromEntries(Object.entries(MORE).map(([k, m]) => [k, (c, w, hh, dt) => m.draw(c, w, hh, dt, t)])) };

S = stage(view, (c, w, hh, dt) => { t += dt; rt += dt; DRAW[room](c, w, hh, dt); });
drag(S.canvas, { down: (x, y) => { grab = [x, y]; if (MORE[room]) return MORE[room].down?.(x, y, S.w, S.h); touch(x, y); }, move: (x, y) => { if (MORE[room]) return MORE[room].move?.(x, y, S.w, S.h); if (room === 'globe' && grab) { const dx = x - grab[0], dy = y - grab[1]; shake[0] += dx; shake[1] += dy; gx = clamp(gx + dx * .5, -90, 90); if (Math.hypot(dx, dy) > 14) sfx('swoosh-in', { vol: .15 }); } if (room === 'window' && fc && grab) { fc.globalCompositeOperation = 'destination-out'; fc.lineWidth = 34; fc.lineCap = 'round'; fc.beginPath(); fc.moveTo(...grab); fc.lineTo(x, y); fc.stroke(); fc.globalCompositeOperation = 'source-over'; } if (room === 'stars') touch(x, y); grab = [x, y]; }, up: () => { grab = null; MORE[room]?.up?.(); } });

function touch(x, y) { if (room !== 'stars') { if (room === 'monster') { chew = .5; sfx('giggle', { vol: .4 }); } return; } const m = Math.min(S.w, S.h * 1.25); for (const q of sky) if (!q.on && Math.hypot(S.w / 2 + (q.x - .5) * m - x, S.h * .48 + (q.y - .5) * m * .8 - y) < 34) { q.on = .01; sfx('chime', { vol: .35, rate: 2 ** ([0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24][Math.min(10, sky.filter((z) => z.on).length - 1)] / 12) * .7 }); } }

function switcher(labelFn, stepFn, prevAria, nextAria) {
  const lbl = h('span', labelFn());
  const goStep = (d) => { stepFn(d); lbl.textContent = labelFn(); sfx('pop', { vol: .25 }); };
  return h('div', { class: 'tell mid' },
    button('<', () => goStep(-1), { class: 'btn soft', style: '--page:#1c1f5a', 'aria-label': prevAria }),
    button(lbl, () => goStep(1), { class: 'btn soft', style: '--page:#1c1f5a' }),
    button('>', () => goStep(1), { class: 'btn soft', style: '--page:#1c1f5a', 'aria-label': nextAria }));
}

function go(k) {
  const prevScroll = rooms.scrollLeft;
  room = k; rt = 0; breaths = 0; word.dataset.k = '';
  rooms.replaceChildren(...Object.entries(ROOMS).map(([id, n]) => button([h('span', { class: 'long' }, n), h('span', { class: 'short' }, SHORT[id])], () => { sound.pop(); go(id); }, { class: 'btn soft', 'aria-pressed': String(id === room), style: id === room ? '' : '--page:#1c1f5a' })));
  rooms.scrollLeft = prevScroll;
  const active = rooms.querySelector('[aria-pressed=true]');
  if (active) active.scrollIntoView({ inline: 'nearest', block: 'nearest', behavior: calm ? 'auto' : 'smooth' });
  extra.replaceChildren();
  ambience(k === 'window' ? 'rain' : k === 'globe' ? 'wind' : MORE[k]?.sound ?? null);
  if (k !== 'sounds') for (const [n, m] of Object.entries(mixer)) { m?.stop(); mixer[n] = null; vol[n] = 0; }
  if (MORE[k]) { MORE[k].enter?.(); const x = MORE[k].extra?.(); if (x) extra.append(x); }
  if (k === 'moon') {
    extra.append(switcher(() => `${BREATHES[breathIdx].name} (${breathIdx + 1}/${BREATHES.length})`, (d) => { breathIdx = (breathIdx + d + BREATHES.length) % BREATHES.length; rt = 0; breaths = 0; word.dataset.k = ''; }, 'Previous breathing guide', 'Next breathing guide'));
  }
  if (k === 'stars') {
    freshSky();
    extra.append(h('div', { class: 'tell mid' }, button('Another sky', () => { freshSky(); sfx('twinkle', { vol: .3 }); }, { class: 'btn soft', style: '--page:#1c1f5a' })));
  }
  if (k === 'globe') {
    extra.append(switcher(() => `${GLOBE_SCENES[globeIdx]} (${globeIdx + 1}/${GLOBE_SCENES.length})`, (d) => { globeIdx = (globeIdx + d + GLOBE_SCENES.length) % GLOBE_SCENES.length; shake = [12, -8]; }, 'Previous snow globe', 'Next snow globe'));
  }
  if (k === 'window') fog = null;
  if (k === 'sounds') extra.append(mixDesk());
  if (k === 'monster') {
    line = 'Tell it a worry';
    const i = h('input', { maxlength: 90, placeholder: 'Write a worry, or just a grumble', 'aria-label': 'Your worry', autocomplete: 'off' });
    const feed = () => { if (!i.value.trim()) return i.focus(); feedWorry(i.value.trim()); i.value = ''; };
    i.addEventListener('keydown', (e) => { if (e.key === 'Enter') feed(); });
    extra.append(h('div', { class: 'stack' },
      h('div', { class: 'chips' }, WORRY_PROMPTS.map((w) => h('button', { class: 'chip', type: 'button', onclick: () => feedWorry(w) }, w))),
      h('div', { class: 'tell' }, i, button('Feed it', feed))));
  }
}
go('moon');
