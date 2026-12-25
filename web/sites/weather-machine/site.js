import { h, $, ready, stage, save, sound, sayButton, rnd, pick, toast, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { KINDS, BEST } from './weathers.js';
await ready;
const seen = new Set(await save.get('seen', [])), s = { warm: 18, wet: .12, wind: .25, sun: .85 }, v = { ...s, snow: 0, wetness: 0, dark: 0 };
let now = '', t = 0, flash = 0, next = 2, drops = [], leaves = [], gust = 0, bow = 0, fog = 0, twist = 0, frost = 0, eve = 0, dark2 = 0, sand = 0, north = 0, devil = 0, ring = 0, fish = 0, pokes = [];
const glints = Array.from({ length: 70 }, () => [Math.random(), Math.random(), Math.random() * 6]);
const which = () => Object.keys(KINDS).find((k) => KINDS[k][1](s));
const mix = (a, b, q) => { const k = Math.max(0, Math.min(1, q)), p = (c, i) => parseInt(c.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * k).toString(16).padStart(2, '0')).join(''); };
const dot = (c, x, y, r, f) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
const clouds = Array.from({ length: 13 }, (_, i) => ({ x: i / 13, y: .05 + (i * 37 % 100) / 100 * .22, s: .7 + (i * 53 % 100) / 100 * .7, at: i / 13 }));
function cloud(c, x, y, z, col) { c.fillStyle = col; c.beginPath(); for (const [a, b, r] of [[-46, 8, 26], [-18, -10, 36], [22, -8, 32], [50, 10, 24], [0, 14, 30]]) { c.moveTo(x + a * z + r * z, y + b * z); c.arc(x + a * z, y + b * z, r * z, 0, 6.2832); } c.fill(); }
const NIGHTS = new Set(['night', 'aurora', 'lightpillar', 'noctilucent', 'meteors', 'moonbow', 'nightrain', 'heatlightning', 'balllightning', 'sprite', 'stellmo']);
const DUSKS = new Set(['sunset', 'greenflash', 'alpenglow', 'beltvenus', 'redsky', 'frostnight']);
const FOGS = new Set(['fog', 'icefog', 'fogbow', 'brocken', 'seafret', 'valleymist']);
const STORMS = new Set(['storm', 'twister', 'thundersnow', 'hurricane', 'monsoon', 'supercell', 'derecho', 'downburst', 'waterspout', 'drylightning', 'balllightning', 'sprite', 'heatlightning']);
const DUSTS = new Set(['sandstorm', 'haboob']);
function draw(c, w, H, dt) {
  t += dt; for (const k of ['warm', 'wet', 'wind', 'sun']) v[k] += (s[k] - v[k]) * Math.min(1, dt * 2.5);
  const raining = v.wet > .4, cold = v.warm < 2, g = H * .76, dark = Math.min(1, Math.max(0, v.wet - .35) * 1.5 + (1 - v.sun) * .35);
  v.dark += (dark - v.dark) * dt * 2; gust = v.wind * (1 + Math.sin(t * 1.3) * .25 + Math.sin(t * 3.1) * .12);
  v.snow = Math.max(0, Math.min(1, v.snow + dt * (cold && raining ? .11 : v.warm > 3 ? -.05 - v.warm * .008 : 0)));
  v.wetness = Math.max(0, Math.min(1, v.wetness + dt * (raining && !cold ? .13 : -.05 * v.sun)));
  frost += ((v.warm < 1 ? 1 : 0) - frost) * dt;
  const on = (k) => (now === k ? 1 : 0);
  bow += ((((s.sun > .5 && raining && !cold) || now === 'doublebow' || now === 'sunshower') ? 1 : 0) - bow) * dt * 1.5;
  fog += ((FOGS.has(now) ? 1 : 0) - fog) * dt * 1.4;
  twist += (((now === 'twister' || now === 'waterspout') ? 1 : 0) - twist) * dt * 1.2;
  eve += ((DUSKS.has(now) ? 1 : 0) - eve) * dt * 1.6;
  dark2 += ((NIGHTS.has(now) ? 1 : 0) - dark2) * dt * 1.6;
  north += (on('aurora') - north) * dt;
  sand += ((DUSTS.has(now) ? 1 : 0) - sand) * dt * 1.4;
  devil += (on('dustdevil') - devil) * dt * 2;
  ring += (((now === 'halo' || now === 'sundogs') ? 1 : 0) - ring) * dt * 1.6;
  fish += (on('mackerel') - fish) * dt * 1.4;

  // sky gradient
  const sky = c.createLinearGradient(0, 0, 0, g);
  sky.addColorStop(0, mix(mix('#3b9ff0', '#8fb4d8', Math.max(0, 1 - v.warm / 18)), '#39445f', v.dark));
  sky.addColorStop(1, mix(mix('#d8f1ff', '#ffe2a8', Math.max(0, (v.warm - 24) / 16)), '#8d9ab0', v.dark));
  c.fillStyle = sky; c.fillRect(0, 0, w, H);
  if (now === 'whiteout') { c.fillStyle = '#eef5ffdd'; c.fillRect(0, 0, w, H); }
  if (eve > .02) {
    const q = c.createLinearGradient(0, 0, 0, g);
    if (now === 'beltvenus') { q.addColorStop(0, '#3a5598'); q.addColorStop(.52, '#f49cb8'); q.addColorStop(.78, '#7d92bf'); q.addColorStop(1, '#3d4c78'); }
    else if (now === 'redsky') { q.addColorStop(0, '#4a1f4a'); q.addColorStop(.55, '#d9384a'); q.addColorStop(1, '#ff9f45'); }
    else if (now === 'alpenglow') { q.addColorStop(0, '#2a3d7a'); q.addColorStop(.6, '#e888a8'); q.addColorStop(1, '#ffd4c0'); }
    else { q.addColorStop(0, '#4a3f9a'); q.addColorStop(.55, '#f0708a'); q.addColorStop(1, '#ffc65a'); }
    c.globalAlpha = eve; c.fillStyle = q; c.fillRect(0, 0, w, H); c.globalAlpha = 1;
  }
  if (dark2 > .02) {
    const q = c.createLinearGradient(0, 0, 0, g); q.addColorStop(0, '#070b2e'); q.addColorStop(1, '#2f3f8a');
    c.globalAlpha = dark2; c.fillStyle = q; c.fillRect(0, 0, w, H);
    for (const [a, b, p] of glints) { c.globalAlpha = dark2 * (.55 + .45 * Math.sin(t * 2 + p)); dot(c, a * w, b * g * .8, 1 + p * .25, '#fff8dc'); }
    c.globalAlpha = dark2; dot(c, w * .8, H * .2, 38, '#fff3c4');
    if (now !== 'moonbow') dot(c, w * .8 + 16, H * .2 - 9, 32, '#141a4a');
    c.globalAlpha = 1;
    if (north > .02) for (let j = 0; j < 3; j++) { const q2 = c.createLinearGradient(0, H * .06, 0, H * .5); q2.addColorStop(0, ['#5affb000', '#c86aff00', '#5af0ff00'][j]); q2.addColorStop(.7, ['#5affb0', '#c86aff', '#5af0ff'][j] + '99'); q2.addColorStop(1, ['#5affb000', '#5affb000', '#5af0ff00'][j]); c.strokeStyle = q2; c.lineWidth = 13; c.globalAlpha = north * .5; for (let x = 0; x < w + 14; x += 13) { const y = H * (.13 + j * .06) + Math.sin(x * .006 + t * .5 + j * 2) * 30 + Math.sin(x * .017 - t * .8) * 12; c.beginPath(); c.moveTo(x, y - 30 - Math.sin(x * .04 + t * 2) * 16); c.lineTo(x, y + H * .24); c.stroke(); } c.globalAlpha = 1; }
    if (now === 'meteors') for (let i = 0; i < 4; i++) { const u = (t * .55 + i * .37) % 1; if (u < .45) { const p = u / .45, mx = w * (.18 + i * .22) + p * 180, my = H * (.08 + i * .07) + p * 95; const gr = c.createLinearGradient(mx - 80, my - 42, mx, my); gr.addColorStop(0, '#ffffff00'); gr.addColorStop(1, '#fffbe0'); c.strokeStyle = gr; c.lineWidth = 3; c.beginPath(); c.moveTo(mx - 80, my - 42); c.lineTo(mx, my); c.stroke(); dot(c, mx, my, 3, '#fff'); } }
    if (now === 'noctilucent') for (let j = 0; j < 5; j++) { c.strokeStyle = `rgba(110,225,255,${.48 - j * .06})`; c.lineWidth = 6 - j * .7; c.beginPath(); for (let x = 0; x <= w; x += 14) c.lineTo(x, H * (.16 + j * .05) + Math.sin(x * .015 + t * .6 + j * 1.4) * 12 + Math.cos(x * .04 - t * .4) * 4); c.stroke(); }
    if (now === 'lightpillar') for (const [px, col] of [[.18, '#ffd98a'], [.38, '#a0e8ff'], [.62, '#ffc080'], [.84, '#d8f0ff']]) { const gr = c.createLinearGradient(0, g, 0, H * .08); gr.addColorStop(0, col + 'bb'); gr.addColorStop(1, col + '00'); c.fillStyle = gr; c.fillRect(w * px - 9, H * .08, 18, g - H * .08); }
    if (now === 'moonbow') { const R = Math.min(w * .42, g * .92); c.strokeStyle = 'rgba(230,242,255,0.45)'; c.lineWidth = 26; c.beginPath(); c.arc(w * .42, g + 30, R, Math.PI, Math.PI * 2); c.stroke(); }
    if (now === 'sprite' && Math.sin(t * 2.5) > .35) { const sx2 = w * .45, sy2 = H * .16; c.strokeStyle = '#ff3858cc'; c.fillStyle = '#ff486888'; dot(c, sx2, sy2, 26, '#ff486866'); for (let i = -3; i <= 3; i++) { c.lineWidth = 3; c.beginPath(); c.moveTo(sx2 + i * 8, sy2); c.quadraticCurveTo(sx2 + i * 14, sy2 + 45, sx2 + i * 10 + Math.sin(t * 9 + i) * 5, sy2 + 88); c.stroke(); } }
  }
  const sx = w * .8, sy = H * (.62 - v.sun * .46);
  // Ice-crystal optical wonders
  if (ring > .02) { c.globalAlpha = ring; for (const [R, k, q] of [[118, '#ffd0c088', 7], [124, '#fffbe8aa', 5], [130, '#c8e4ff77', 6]]) { c.strokeStyle = k; c.lineWidth = q; c.beginPath(); c.arc(sx, sy, R, 0, 7); c.stroke(); } for (const f of [-1, 1]) { const rDog = now === 'sundogs' ? 24 : 15; dot(c, sx + f * 124, sy, rDog + Math.sin(t * 3) * 2, '#ffba7a88'); dot(c, sx + f * 124, sy, rDog * .55, '#fffbe8'); } c.globalAlpha = 1; }
  if (now === 'firerainbow') { const cols = ['#ff4d5a', '#ff9d3a', '#ffe04a', '#5fd06a', '#4fa8f0', '#a66ae0']; cols.forEach((col, i) => { c.strokeStyle = col + 'bb'; c.lineWidth = 9; c.beginPath(); for (let x = w * .12; x <= w * .88; x += 20) c.lineTo(x, H * .34 + i * 7 + Math.sin(x * .02 + t) * 5); c.stroke(); }); }
  if (now === 'crepuscular') { c.save(); for (let i = -3; i <= 3; i++) { const gr = c.createLinearGradient(sx, sy, sx + i * 140 - 140, g); gr.addColorStop(0, 'rgba(255,244,180,0.42)'); gr.addColorStop(1, 'rgba(255,244,180,0)'); c.fillStyle = gr; c.beginPath(); c.moveTo(sx, sy); c.lineTo(sx + i * 130 - 180, g); c.lineTo(sx + i * 130 - 110, g); c.fill(); } c.restore(); }
  if (fish > .02) for (let j = 0; j < 7; j++) for (let i = 0; i < 26; i++) { const x = ((i * 58 + j * 27 + t * 5) % (w + 80)) - 40, y = 24 + j * 27 + Math.sin(i * .5 + j) * 5; c.fillStyle = `rgba(255,255,255,${fish * (.85 - j * .07)})`; c.beginPath(); c.ellipse(x, y, 21, 7.5, -.12, 0, 7); c.fill(); }

  // Sun (with optional green flash!)
  c.globalAlpha = Math.max(eve, Math.max(0, Math.min(1, (v.sun - .18) * 2)));
  c.save(); c.translate(sx, sy); c.rotate(t * .15); c.fillStyle = '#ffd23a';
  for (let i = 0; i < 12; i++) { c.rotate(Math.PI / 6); c.beginPath(); c.moveTo(-7, -50); c.lineTo(7, -50); c.lineTo(0, -68 - v.sun * 22 - Math.sin(t * 3 + i) * 5); c.fill(); }
  c.restore(); dot(c, sx, sy, 42, '#ffe26a');
  if (now === 'greenflash') { const pulse = .6 + .4 * Math.sin(t * 5); dot(c, sx, sy - 38, 16 * pulse, '#3dff88cc'); dot(c, sx, sy - 40, 8, '#c8ffe0'); }
  c.fillStyle = '#8a5a10'; for (const f of [-1, 1]) dot(c, sx + f * 13, sy - 4, 4, '#8a5a10');
  c.strokeStyle = '#8a5a10'; c.lineWidth = 3.5; c.lineCap = 'round'; c.beginPath(); c.arc(sx, sy + 3, 13, .3, 2.84); c.stroke(); c.globalAlpha = 1;

  // Rainbows, double rainbows & fogbow
  if (bow > .02) {
    const R = Math.min(w * .42, g * .95), cols = ['#ff5f5f', '#ff9f3a', '#ffe04a', '#5fd06a', '#4fa8f0', '#6a6ae0', '#b06ae0'];
    cols.forEach((q, i) => { c.strokeStyle = q; c.globalAlpha = bow * .6; c.lineWidth = 11; c.beginPath(); c.arc(w * .42, g + 30, R - i * 11, Math.PI, Math.PI + Math.PI * Math.min(1, bow * 1.2)); c.stroke(); });
    if (now === 'doublebow') [...cols].reverse().forEach((q, i) => { c.strokeStyle = q; c.globalAlpha = bow * .32; c.lineWidth = 9; c.beginPath(); c.arc(w * .42, g + 30, R + 42 + i * 9, Math.PI, Math.PI + Math.PI * Math.min(1, bow * 1.2)); c.stroke(); });
    c.globalAlpha = 1;
  }
  if (now === 'fogbow') { const R = Math.min(w * .4, g * .88); c.strokeStyle = 'rgba(255,255,255,0.62)'; c.lineWidth = 34; c.beginPath(); c.arc(w * .45, g + 24, R, Math.PI, Math.PI * 2); c.stroke(); }

  // Far hills
  const hillCol = now === 'alpenglow' ? '#f0a8b8' : mix('#a8dc8a', '#eef6ff', v.snow);
  c.fillStyle = hillCol; c.beginPath(); c.moveTo(0, g); for (let x = 0; x <= w + 20; x += 20) c.lineTo(x, g - 26 - Math.sin(x * .006 + 1) * 30); c.lineTo(w, H); c.lineTo(0, H); c.fill();
  if (v.dark > .02) { c.fillStyle = `rgba(30,40,80,${v.dark * .3})`; c.fillRect(0, g - 60, w, H); }

  // Special sculptural clouds
  if (now === 'lenticular') for (const [lx, ly, lr] of [[.3, .22, 85], [.52, .16, 105], [.7, .26, 75]]) { for (let k = 0; k < 3; k++) { c.fillStyle = k === 0 ? '#d8e4f4' : '#ffffffea'; c.beginPath(); c.ellipse(w * lx, H * ly - k * 14, lr * (1 - k * .22), 18 - k * 3, 0, 0, 7); c.fill(); } }
  else if (now === 'mammatus') for (let i = 0; i < 16; i++) { const mx = (i + .5) * w / 15 + Math.sin(t * .4 + i) * 6, my = H * .17 + (i % 2) * 14; dot(c, mx, my, 38, '#58627c'); dot(c, mx, my + 8, 32, '#8a92aa'); dot(c, mx - 4, my + 14, 22, '#c8b8c0'); }
  else if (now === 'morningglory') { const my = H * .25 + Math.sin(t * .6) * 8; const gr = c.createLinearGradient(0, my - 38, 0, my + 38); gr.addColorStop(0, '#ffffff'); gr.addColorStop(.5, '#dbe6f4'); gr.addColorStop(1, '#7c8ca8'); c.fillStyle = gr; c.beginPath(); c.roundRect(-20, my - 34, w + 40, 68, 34); c.fill(); }
  else if (now === 'wavecloud') { c.fillStyle = '#eaf2ffdd'; for (let i = 0; i < 8; i++) { const wx = ((i * w / 7 + t * 28) % (w + 140)) - 70, wy = H * .24; c.beginPath(); c.arc(wx, wy, 36, Math.PI, 0); c.arc(wx + 24, wy - 14, 18, Math.PI * 1.4, Math.PI * .7); c.fill(); } }
  else {
    for (const q of clouds) {
      q.x += dt * (.004 + gust * .06) * q.s; if (q.x > 1.15) q.x = -.15;
      const show = Math.max(0, Math.min(1, (Math.max(v.wet * 1.5, 1 - v.sun) - q.at) * 5 + .15)) * (1 - dark2 * .9) * (1 - eve * .55) * (1 - fish) * (1 - ring) * (1 - sand);
      if (show <= .01) continue; c.globalAlpha = show * .95;
      const col = now === 'redsky' ? '#f06868' : mix('#ffffff', '#5a6680', v.dark * .85);
      cloud(c, q.x * w, q.y * H + 20, q.s * Math.min(1.5, w / 700 + .35), col);
      if (now === 'virga') { c.strokeStyle = 'rgba(180,210,235,0.45)'; c.lineWidth = 2; for (let k = -3; k <= 3; k++) { c.beginPath(); c.moveTo(q.x * w + k * 14, q.y * H + 42); c.lineTo(q.x * w + k * 14 + gust * 25, q.y * H + 125); c.stroke(); } }
    }
    c.globalAlpha = 1;
  }
  if (now === 'supercell') { c.fillStyle = '#47526c'; c.beginPath(); c.roundRect(w * .14, H * .06, w * .72, 46, 22); c.fill(); c.fillStyle = '#586480'; c.fillRect(w * .34, H * .12, w * .32, H * .22); }

  // Lightning flashes
  if (flash > 0) { c.fillStyle = `rgba(255,255,240,${flash * (now === 'heatlightning' ? .28 : .5)})`; c.fillRect(0, 0, w, H); if (now !== 'heatlightning') { c.strokeStyle = '#fff6b0'; c.lineWidth = 6; c.shadowColor = '#fff'; c.shadowBlur = 24; c.beginPath(); flashPath.forEach(([x, y], i) => (i ? c.lineTo(x * w, y * g) : c.moveTo(x * w, y * g))); c.stroke(); c.shadowBlur = 0; } flash -= dt * 2.6; }
  if (STORMS.has(now)) { next -= dt; if (next < 0) { next = rnd(2.2, 5.4); flash = calm ? .3 : 1; let x = rnd(.1, .9); flashPath = Array.from({ length: 7 }, (_, i) => [x += rnd(-.04, .04), i / 6 * .95 + .1]); if (now !== 'heatlightning' && now !== 'sprite') setTimeout(() => sfx('drum-roll', { vol: now === 'thundersnow' ? .2 : .5, rate: .45 }), rnd(400, 1400)); } }

  // Ground, house, tree, washing, bunny
  const L = w < 620 ? 86 : Math.max(140, w * .22), n = v.snow;
  c.fillStyle = mix(mix('#7cc563', '#c9b25a', Math.max(0, (v.warm - 28) / 14)), '#ffffff', Math.max(n, frost * .5, now === 'whiteout' ? .9 : 0));
  c.beginPath(); c.moveTo(0, g + 8); for (let x = 0; x <= w + 20; x += 20) c.lineTo(x, g + Math.sin(x * .01) * 7); c.lineTo(w, H); c.lineTo(0, H); c.fill();
  if (v.wetness > .1 && n < .5) for (const [a, b, z] of [[.36, .09, 60], [.62, .13, 84], [.9, .08, 50]]) { c.fillStyle = `rgba(110,170,220,${v.wetness * .8})`; c.beginPath(); c.ellipse(w * a, g + H * b, z * v.wetness, 9 * v.wetness, 0, 0, 7); c.fill(); }
  // House
  c.save(); c.translate(L, g + 6); c.fillStyle = '#f7dfb5'; c.fillRect(-62, -92, 124, 96); c.fillStyle = '#c9503f'; c.beginPath(); c.moveTo(-80, -88); c.lineTo(0, -152); c.lineTo(80, -88); c.fill(); c.fillStyle = '#a03a2e'; c.fillRect(30, -152, 20, 38);
  if (n > .03) { c.strokeStyle = '#fff'; c.lineWidth = 16 * n; c.beginPath(); c.moveTo(-76, -92); c.lineTo(0, -154); c.lineTo(76, -92); c.stroke(); }
  if (now === 'icestorm' || now === 'freezingrain') { c.fillStyle = '#d4f4ffcc'; for (let ix = -68; ix <= 68; ix += 14) { c.beginPath(); c.moveTo(ix, -88); c.lineTo(ix + 6, -88); c.lineTo(ix + 3, -64 - (Math.abs(ix) % 12)); c.fill(); } }
  if (now === 'stellmo') { dot(c, 40, -156, 15 + Math.sin(t * 14) * 3, '#72c8ff66'); dot(c, 40, -156, 6, '#e0f8ff'); dot(c, 0, -154, 13 + Math.cos(t * 12) * 3, '#9a8aff66'); }
  if (v.warm < 12) for (let i = 0; i < 4; i++) { const q = (t * .35 + i / 4) % 1; dot(c, 40 + q * gust * 120 + Math.sin(q * 6) * 6, -156 - q * 70 * (1 - gust * .6), 7 + q * 13, `rgba(240,240,250,${.65 * (1 - q)})`); }
  c.fillStyle = v.dark > .4 || v.sun < .3 ? '#ffd95a' : '#a8dcf5'; c.fillRect(-46, -72, 34, 30); c.fillRect(14, -72, 34, 30); c.fillStyle = '#7a4a28'; c.fillRect(-14, -40, 28, 44);
  if (frost > .3) { c.strokeStyle = '#ffffffd0'; c.lineWidth = 2; for (const X of [-46, 14]) for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(X, -42 - i * 7); c.lineTo(X + 14 - i * 3, -42); c.stroke(); } }
  c.restore();

  // Tree
  const bend = gust * 34; c.save(); c.translate(w * .93, g + 14); c.strokeStyle = '#7a4a28'; c.lineWidth = 16; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(0, -60, bend * .5, -104); c.stroke();
  const lf = mix(mix('#4aa84a', '#e08a2f', Math.max(0, Math.min(1, (11 - v.warm) / 9))), '#ffffff', Math.max(n * .85, now === 'hoarfrost' || now === 'rime' ? .75 : 0));
  for (const [a, b, r] of [[-32, -112, 34], [28, -114, 36], [0, -146, 38]]) dot(c, a + bend * (.6 + b * -.003) + Math.sin(t * (2 + gust * 9) + a) * (1 + gust * 6), b, r, lf);
  if (now === 'rime') { c.fillStyle = '#eef8ff'; for (let ry = -140; ry < -20; ry += 18) { c.beginPath(); c.moveTo(0, ry); c.lineTo(-28, ry - 4); c.lineTo(-10, ry + 7); c.fill(); } }
  c.restore();

  // Washing line
  const x1 = L + 112, x2 = Math.min(w * .72, x1 + 230), y = g - 78;
  if (x2 - x1 > 90) {
    c.strokeStyle = '#6b4a2e'; c.lineWidth = 6; for (const X of [x1, x2]) { c.beginPath(); c.moveTo(X, g + 8); c.lineTo(X, y - 4); c.stroke(); }
    c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.moveTo(x1, y); c.quadraticCurveTo((x1 + x2) / 2, y + 14, x2, y); c.stroke();
    ['#ff7f9f', '#5fc0f2', '#ffd23a', '#9d7af0'].forEach((q, i, A) => { const X = x1 + (x2 - x1) * (i + .8) / (A.length + .6), a = gust * 1.25 + Math.sin(t * (3 + gust * 9) + i) * (.05 + gust * .16); c.save(); c.translate(X, y + 8); c.rotate(-a); c.fillStyle = q; if (i % 2) { c.fillRect(-15, 0, 30, 36); c.fillRect(-24, 0, 48, 12); } else { c.fillRect(-13, 0, 11, 40); c.fillRect(2, 0, 11, 40); c.fillRect(-13, 0, 26, 14); } c.restore(); });
  }
  if (gust > .33 && !raining && gust < .95 && now !== 'doldrums') { const kx = w * .6 + Math.sin(t * .8) * 40 + gust * 60, ky = H * .3 + Math.sin(t * 1.4) * 26; c.strokeStyle = '#ffffffa0'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(w * .5, g); c.quadraticCurveTo(w * .54, H * .5, kx, ky); c.stroke(); c.save(); c.translate(kx, ky); c.rotate(.5 + Math.sin(t * 2) * .15); c.fillStyle = '#e4447c'; c.beginPath(); c.moveTo(0, -34); c.lineTo(24, 0); c.lineTo(0, 40); c.lineTo(-24, 0); c.fill(); c.fillStyle = '#ffd23a'; c.beginPath(); c.moveTo(0, -34); c.lineTo(24, 0); c.lineTo(0, 0); c.fill(); c.beginPath(); c.moveTo(0, 40); c.lineTo(-24, 0); c.lineTo(0, 0); c.fill(); c.restore(); }
  if (n > .3) { const z = Math.min(1, (n - .3) * 1.5), X = w * .76, Y = g + 26; dot(c, X, Y - 22 * z, 30 * z, '#fff'); dot(c, X, Y - 62 * z, 21 * z, '#fff'); if (z > .8) { dot(c, X - 7, Y - 66, 3, '#1d2350'); dot(c, X + 7, Y - 66, 3, '#1d2350'); c.fillStyle = '#ff8f2e'; c.beginPath(); c.moveTo(X, Y - 62); c.lineTo(X + 20, Y - 57); c.lineTo(X, Y - 55); c.fill(); } }
  if (now === 'snowrollers') for (const [rx, ry] of [[.34, .06], [.64, .11], [.82, .08]]) { const X = w * rx + Math.sin(t * .6 + rx * 9) * 10, Y = g + H * ry; dot(c, X, Y, 17, '#fff'); dot(c, X, Y, 7, '#cce0f4'); }
  if (now === 'frostflowers') for (let i = 0; i < 8; i++) { const fx = w * (.14 + i * .1), fy = g + 16 + (i % 3) * 18; for (let k = 0; k < 5; k++) { c.strokeStyle = '#e6f8ffdd'; c.lineWidth = 3; c.beginPath(); c.arc(fx + Math.cos(k * 1.25) * 8, fy + Math.sin(k * 1.25) * 5, 7, 0, 5); c.stroke(); } }
  if (now === 'brocken') { const bx = w * .38, by = g - 28; for (const [R, col] of [[54, '#ff6a7a55'], [44, '#ffe06666'], [34, '#66d0ff66']]) { c.strokeStyle = col; c.lineWidth = 7; c.beginPath(); c.arc(bx, by - 46, R, 0, 7); c.stroke(); } c.fillStyle = '#1d235055'; c.beginPath(); c.ellipse(bx, by, 24, 48, 0, 0, 7); c.fill(); dot(c, bx, by - 46, 18, '#1d235055'); }

  hop = Math.max(0, hop - dt * 1.8);
  bunny(c, w * .5, g + H * .09, Math.min(1.25, H / 560), raining, cold);

  // Falling precipitation
  const want = raining ? Math.min(w / 4, 260) * (now === 'monsoon' || now === 'snowsquall' ? 1.5 : 1) * Math.min(1, (v.wet - .35) * 1.9) : 0;
  while (drops.length < want) drops.push({ x: rnd(-w * .5, w), y: rnd(-H, 0), z: rnd(.6, 1.2), a: rnd(0, 6) });
  if (drops.length > want) drops.length = Math.floor(want);
  const hail = now === 'hail' || now === 'graupel', soft = now === 'drizzle' || now === 'mizzle', slush = now === 'sleet';
  let nth = 0;
  for (const d of drops) {
    if (slush ? nth++ % 2 : cold && now !== 'freezingrain' && now !== 'icestorm') {
      d.a += dt * 2; d.x += (gust * 620 + Math.sin(d.a) * 26) * dt * d.z; d.y += (now === 'graupel' ? 280 : 105) * d.z * dt;
      dot(c, d.x, d.y, (now === 'graupel' ? 4.4 : 3.4) * d.z, '#fff');
    } else {
      d.x += gust * 520 * dt * d.z; d.y += (hail ? 760 : soft ? 300 : 620) * d.z * dt;
      if (hail) dot(c, d.x, d.y, 4.4 * d.z, '#e8f6ff');
      else { c.strokeStyle = now === 'freezingrain' ? '#e8f8ffdd' : '#c4e6ffc0'; c.lineWidth = soft ? 1.5 : 2.4; c.beginPath(); c.moveTo(d.x, d.y); c.lineTo(d.x - gust * 14, d.y - (soft ? 6 : 17) * d.z); c.stroke(); }
    }
    if (d.y > g + H * .16 * d.z) { if (!cold) { c.strokeStyle = '#ffffff90'; c.lineWidth = 1.6; c.beginPath(); c.ellipse(d.x, d.y, 8, 2.6, 0, 0, 7); c.stroke(); } d.y = rnd(-60, -5); d.x = rnd(-gust * w * .9, w); }
    if (d.x > w + 20) d.x = -20;
  }
  if (gust > .5 && leaves.length < 26 && Math.random() < dt * 14) leaves.push({ x: -10, y: rnd(H * .3, g), a: rnd(0, 6), c: ['#e08a2f', '#c9503f', '#8bb84a'][Math.floor(Math.random() * 3)] });
  leaves = leaves.filter((q) => { q.x += gust * 620 * dt; q.a += dt * 9; q.y += Math.sin(q.a) * 60 * dt; c.fillStyle = q.c; c.save(); c.translate(q.x, q.y); c.rotate(q.a); c.beginPath(); c.ellipse(0, 0, 8, 4, 0, 0, 7); c.fill(); c.restore(); return q.x < w + 20; });

  if (twist > .02) { c.globalAlpha = twist * .85; for (let i = 0; i < 22; i++) { const k = i / 21, X = w * (.64 + Math.sin(t * .4) * .12) + Math.sin(t * 5 + i * .5) * (8 + k * 12), Y = g - k * g * .86; c.strokeStyle = now === 'waterspout' ? (i % 2 ? '#78b8e0' : '#b8e4ff') : (i % 2 ? '#76809a' : '#97a1ba'); c.lineWidth = 13; c.beginPath(); c.ellipse(X, Y, (12 + k * k * 130) * twist, 7 + k * 12, 0, 0, 7); c.stroke(); } c.globalAlpha = 1; }
  if (devil > .02) { const X = w * (.5 + Math.sin(t * .35) * .2); c.globalAlpha = devil * .75; for (let i = 0; i < 16; i++) { const k = i / 15; c.strokeStyle = i % 2 ? '#c9a05a' : '#e0c080'; c.lineWidth = 8; c.beginPath(); c.ellipse(X + Math.sin(t * 6 + i * .7) * (4 + k * 9), g + 24 - k * H * .42, (8 + k * k * 40) * devil, 4 + k * 5, 0, 0, 7); c.stroke(); } c.globalAlpha = 1; }
  if (sand > .02) { c.fillStyle = `rgba(${now === 'haboob' ? '185,112,48' : '214,160,84'},${sand * (now === 'haboob' ? .62 : .5)})`; c.fillRect(0, 0, w, H); for (let i = 0; i < 9; i++) { const y2 = H * (.2 + i * .085), x = ((i * 337 + t * (240 + i * 40)) % (w + 700)) - 350; c.fillStyle = `rgba(190,132,60,${sand * .34})`; c.beginPath(); c.ellipse(x, y2, 270, 34, 0, 0, 7); c.ellipse(x - 220, y2 + 14, 190, 26, 0, 0, 7); c.fill(); } for (const [a, b, p] of glints) dot(c, (a * w + t * (500 + p * 60)) % w, b * H, 1.8, `rgba(250,220,150,${sand})`); }
  if (now === 'balllightning') { const bx = w * .52 + Math.sin(t * 1.1) * w * .22, by = g - 70 + Math.cos(t * 2.1) * 24; dot(c, bx, by, 34 + Math.sin(t * 15) * 4, '#fff29955'); dot(c, bx, by, 18, '#fff7c8cc'); dot(c, bx, by, 9, '#fff'); }
  if (now === 'diamond' || now === 'dew' || now === 'icefog' || now === 'hoarfrost') for (const [a, b, p] of glints) { const k = Math.max(0, Math.sin(t * 2.4 + p * 3)), dew = now === 'dew', x = dew ? a * w : (a * w + Math.sin(t * .5 + p) * 20), y2 = dew ? g + 8 + b * (H - g) * .9 : (b * H + t * 9) % g; dot(c, x, y2, dew ? 3 : 1.4, dew ? '#d8f4ffcc' : '#ffffffcc'); if (k > .5) { c.strokeStyle = `rgba(255,255,255,${k})`; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x - 8 * k, y2); c.lineTo(x + 8 * k, y2); c.moveTo(x, y2 - 8 * k); c.lineTo(x, y2 + 8 * k); c.stroke(); } }
  if (now === 'dew') { const X = w * .93 - 62, Y = g - 56; c.strokeStyle = '#ffffffd0'; c.lineWidth = 1.3; c.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; c.moveTo(X, Y); c.lineTo(X + Math.cos(a) * 40, Y + Math.sin(a) * 40); } for (let r = 9; r < 40; r += 9) for (let i = 0; i <= 8; i++) { const a = i / 8 * 6.283; i ? c.lineTo(X + Math.cos(a) * r, Y + Math.sin(a) * r) : c.moveTo(X + r, Y); } c.stroke(); for (let i = 0; i < 16; i++) { const a = i / 8 * 6.283, r = i < 8 ? 18 : 36; dot(c, X + Math.cos(a) * r, Y + Math.sin(a) * r, 2.2, '#e8fbff'); } }
  if (now === 'monsoon') { const X = w * .36 + Math.sin(t * .5) * 24, Y = g + H * .085 + Math.sin(t * 3) * 2; c.save(); c.translate(X, Y); c.scale(Math.cos(t * .5) < 0 ? -1 : 1, 1); c.fillStyle = '#ffd23a'; c.beginPath(); c.ellipse(0, -9, 20, 12, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(-14, -14); c.lineTo(-28, -22); c.lineTo(-16, -4); c.fill(); dot(c, 14, -24, 10, '#ffd23a'); c.fillStyle = '#ff8f2e'; c.beginPath(); c.moveTo(22, -26); c.lineTo(34, -22); c.lineTo(22, -19); c.fill(); dot(c, 17, -27, 2.2, '#1d2350'); c.restore(); }
  if (now === 'hurricane') { const R = Math.min(64, w * .13), X = R + 18, Y = R + 16; c.save(); c.translate(X, Y); dot(c, 0, 0, R + 5, '#fff'); dot(c, 0, 0, R, '#2f7fc0'); c.beginPath(); c.arc(0, 0, R, 0, 7); c.clip(); c.fillStyle = '#6fbf6a'; c.beginPath(); c.ellipse(-R * .8, R * .7, R * .6, R * .4, .5, 0, 7); c.fill(); c.rotate(-t * .7); c.strokeStyle = '#fffffff0'; c.lineCap = 'round'; for (let k = 0; k < 3; k++) { c.rotate(2.094); c.lineWidth = R * .2; c.beginPath(); for (let a = 0; a < 3.6; a += .2) c.lineTo(Math.cos(a) * (R * .2 + a * R * .19), Math.sin(a) * (R * .2 + a * R * .19)); c.stroke(); } dot(c, 0, 0, R * .24, '#fff'); dot(c, 0, 0, R * .1, '#1d5a94'); c.restore(); }
  pokes = pokes.filter((q) => (q.l -= dt) > 0); for (const q of pokes) { c.globalAlpha = Math.min(1, q.l * 1.6); q.draw(c, 1 - q.l / q.L, q); c.globalAlpha = 1; }
  if (now === 'heatwave' || now === 'doldrums') { c.strokeStyle = '#fff6'; c.lineWidth = 3; for (let i = 0; i < 6; i++) { c.beginPath(); for (let x = 0; x < w; x += 12) c.lineTo(x, g - 8 + i * 13 + Math.sin(x * .05 + t * 4 + i) * 3); c.stroke(); } }
  if (fog > .02) for (let i = 0; i < 6; i++) { const y2 = g - H * (now === 'valleymist' ? .14 : .3) + i * H * .1; c.fillStyle = `rgba(232,238,246,${fog * .42})`; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= w + 30; x += 30) c.lineTo(x, y2 + Math.sin(x * .007 + t * .3 + i * 2) * 20); c.lineTo(w, H); c.fill(); }
}
let flashPath = [];
function bunny(c, x, y, z, wet, cold) {
  c.save(); c.translate(x, y); c.scale(z, z); const j = Math.abs(Math.sin(t * (v.warm > 28 ? 1.2 : 3))) * (v.warm > 28 ? 2 : 6) + Math.sin(hop * Math.PI) * 60, sh = v.warm < -3 ? Math.sin(t * 40) * 1.2 : 0; c.translate(sh, -j);
  for (const f of [-1, 1]) { c.save(); c.translate(f * 13, -56); c.rotate(f * .14 - gust * .8 + (v.warm > 28 ? f * 1.2 : 0)); c.fillStyle = '#ffb3d6'; c.beginPath(); c.ellipse(0, -20, 8, 25, 0, 0, 7); c.fill(); c.fillStyle = '#ff8fbf'; c.beginPath(); c.ellipse(0, -18, 3.6, 16, 0, 0, 7); c.fill(); c.restore(); }
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; dot(c, Math.cos(a) * 24, -30 + Math.sin(a) * 22, 11, '#ffb3d6'); } dot(c, 0, -30, 27, '#ffb3d6');
  if (wet && !cold) { c.fillStyle = '#ffd23a'; c.beginPath(); c.moveTo(-32, -22); c.quadraticCurveTo(0, -34, 32, -22); c.lineTo(36, 3); c.lineTo(-36, 3); c.fill(); }
  if (cold) { c.strokeStyle = '#dc3f38'; c.lineWidth = 12; c.beginPath(); c.moveTo(-26, -13); c.quadraticCurveTo(0, -3, 26, -13); c.stroke(); c.beginPath(); c.moveTo(15, -8); c.lineTo(24 + gust * 26, 9 - gust * 14); c.stroke(); }
  for (const f of [-1, 1]) { if (v.warm > 26 && v.sun > .5) { c.fillStyle = '#1d2350'; c.beginPath(); c.roundRect(f * 11 - 9, -44, 18, 13, 5); c.fill(); } else { dot(c, f * 10, -37, 4.4, '#1d2350'); dot(c, f * 10 + 1.4, -38.5, 1.5, '#fff'); } }
  if (v.warm > 26 && v.sun > .5) { c.strokeStyle = '#1d2350'; c.lineWidth = 3; c.beginPath(); c.moveTo(-4, -40); c.lineTo(4, -40); c.stroke(); }
  c.fillStyle = '#ff6f9f'; c.beginPath(); c.moveTo(-4, -29); c.lineTo(4, -29); c.lineTo(0, -24); c.fill();
  if (wet) { c.save(); c.translate(30, -34); c.rotate(-gust * .5); c.strokeStyle = '#6b4a2e'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 14); c.lineTo(-8, -52); c.stroke(); c.translate(-8, -50); c.fillStyle = '#7a4ad0'; c.beginPath(); c.arc(0, 0, 56, Math.PI, 0); c.quadraticCurveTo(42, -12, 28, 0); c.quadraticCurveTo(14, -12, 0, 0); c.quadraticCurveTo(-14, -12, -28, 0); c.quadraticCurveTo(-42, -12, -56, 0); c.fill(); c.restore(); }
  c.restore();
}
const view = h('div', { class: 'sky' }), title = h('h1'), why = h('p', { 'aria-live': 'polite' }), book = h('div', { class: 'book' }); let deg;
const SL = [['warm', 'Warm', -12, 40, 1, '#ff7f5c'], ['wet', 'Damp', 0, 1, .01, '#3f9fdc'], ['wind', 'Windy', 0, 1, .01, '#6fbf8f'], ['sun', 'Sunny', 0, 1, .01, '#f3ae22']], knobs = {};
const panel = h('div', { class: 'panel' }, h('div', { class: 'levers' }, SL.map(([k, name, a, b, st, col]) => { const i = h('input', { type: 'range', min: a, max: b, step: st, value: s[k], 'aria-label': name, style: `--c:${col}` }); knobs[k] = i; i.oninput = () => { s[k] = +i.value; tell(); }; i.onchange = () => sound.tick(); return h('label', null, h('span', name, k === 'warm' && (deg = h('b'))), i); })), h('div', { class: 'tale' }, h('div', { class: 'row' }, title, sayButton(() => `${title.textContent}. ${why.textContent}`)), why), book);
function tell() {
  deg.textContent = ` ${Math.round(s.warm)}°C`; const k = which(); if (k === now) return; now = k;
  title.textContent = KINDS[k][0]; why.textContent = KINDS[k][2];
  title.classList.remove('pop'); void title.offsetWidth; title.classList.add('pop');
  if (!seen.has(k)) { seen.add(k); save.set('seen', [...seen]); sound.good(); if (seen.size === Object.keys(KINDS).length) sound.win(); }
  else sfx(KINDS[k][3] || 'whoosh', { vol: .35 });
  pages();
}
// A clue for something not found yet, made from where its levers want to be
const say2 = (k) => {
  const [a, b, c, d] = BEST[k], w = [];
  w.push(a > 30 ? `very hot (around ${a}°C)` : a > 23 ? `warm (around ${a}°C)` : a < -6 ? `freezing cold (around ${a}°C)` : a < 1 ? `below zero (around ${a}°C)` : a < 11 ? `chilly (around ${a}°C)` : `mild (around ${a}°C)`);
  w.push(b > .85 ? 'soaking damp' : b > .62 ? 'very wet' : b > .42 ? 'rainy damp' : b > .24 ? 'a bit damp' : b > .12 ? 'lightly damp' : 'dry');
  w.push(c > .82 ? 'a roaring wind' : c > .60 ? 'strong wind' : c > .38 ? 'breezy' : c > .18 ? 'a gentle breeze' : 'hardly any wind');
  w.push(d < .08 ? 'and night-time dark' : d < .28 ? 'and twilight low Sun' : d < .50 ? 'and dim Sun' : d < .78 ? 'and bright Sun' : 'and blazing full Sun');
  return `Try ${w.slice(0, 3).join(', ')} ${w[3]}.`;
};
const clue = () => { const left = Object.keys(KINDS).filter((k) => !seen.has(k)), k = pick(left); sfx('twinkle'); toast(say2(k), 7500); };
const pages = () => book.replaceChildren(h('b', `Weather book: ${seen.size} of ${Object.keys(KINDS).length}`), h('div', { class: 'tabs' }, Object.entries(KINDS).filter(([k]) => seen.has(k)).map(([k, [n]]) => h('button', { type: 'button', 'aria-pressed': String(k === now), onclick: () => { [s.warm, s.wet, s.wind, s.sun] = BEST[k]; for (const q in knobs) knobs[q].value = s[q]; tell(); } }, n)), seen.size < Object.keys(KINDS).length && h('button', { type: 'button', class: 'clue', onclick: clue }, `${Object.keys(KINDS).length - seen.size} more to find. Give me a clue`)));
$('#main').append(h('div', { class: 'lab' }, view, panel)); const S = stage(view, draw); tell();
// Poke things in the picture and see what happens
let hop = 0; S.canvas.addEventListener('pointerdown', (e) => {
  const x = e.offsetX, y = e.offsetY, w = S.w, H = S.h, g = H * .76, L = w < 620 ? 86 : Math.max(140, w * .22), near = (a, b, r) => Math.hypot(a - x, b - y) < r, puff = (l, draw) => pokes.push({ l, L: l, draw, x, y }), dizzy = (cols, up = -90) => { for (let i = 0; i < 9; i++) { const a = rnd(0, 6.28), r = rnd(30, 90); puff(.9, (c, k) => dot(c, x + Math.cos(a) * r * k, y + Math.sin(a) * r * k + up * k * (1 - k) + 60 * k * k, 6 * (1 - k * .5), cols[i % cols.length])); } };
  if (near(w * .5, g + H * .09 - 40, 58)) { sfx('giggle'); hop = 1; dizzy(['#ff8fbf', '#ffd23a']); return; }
  if (near(w * .8, H * (.62 - v.sun * .46), 64) && v.sun > .2 || dark2 > .5 && near(w * .8, H * .2, 56)) { sfx(dark2 > .5 ? 'owl' : 'chime'); dizzy(['#ffd23a', '#fff3a8', '#ffb02e'], -20); return; }
  if (near(L, g - 60, 88)) { sfx('knock'); const f = pick(['#9df0d0', '#ffd98a', '#d3b0ff']); setTimeout(() => sfx('door'), 350); puff(2.6, (c, k) => { const u = Math.sin(Math.min(1, k * 1.5) * Math.PI) * 30; c.save(); c.beginPath(); c.rect(L - 46, g - 90, 34, 54); c.clip(); dot(c, L - 29, g - 36 - u + 10, 14, f); c.fillStyle = f; c.beginPath(); c.ellipse(L - 36, g - 48 - u, 4, 12, -.2, 0, 7); c.ellipse(L - 22, g - 48 - u, 4, 12, .2, 0, 7); c.fill(); dot(c, L - 34, g - 29 - u, 2, '#1d2350'); dot(c, L - 24, g - 29 - u, 2, '#1d2350'); c.restore(); }); return; }
  if (near(w * .93, g - 110, 78)) { sfx('bird'); for (let i = 0; i < 3; i++) puff(2.4, (c, k) => { const X = w * .93 - k * w * (.4 + i * .12), Y = g - 120 - Math.sin(k * 2) * 120 - i * 26, f = Math.sin(t * 16 + i) * 9; c.strokeStyle = '#2f3a5a'; c.lineWidth = 4; c.beginPath(); c.moveTo(X - 13, Y - f); c.quadraticCurveTo(X - 5, Y - 5, X, Y); c.quadraticCurveTo(X + 5, Y - 5, X + 13, Y - f); c.stroke(); }); return; }
  if (v.snow > .5 && near(w * .76, g - 10, 56)) { sfx('boing'); puff(3, (c, k) => { const Y = g - 52 - Math.max(0, Math.sin(Math.min(1, k * 2.4) * Math.PI)) * 60; c.fillStyle = '#1d2350'; c.fillRect(w * .76 - 22, Y, 44, 6); c.fillRect(w * .76 - 14, Y - 24, 28, 25); c.fillStyle = '#dc3f38'; c.fillRect(w * .76 - 14, Y - 6, 28, 6); }); return; }
  if (y < g * .5) { const cold = v.warm < 2; sfx(cold ? 'twinkle' : 'bubbles', { vol: .5 }); puff(1.6, (c, k) => { cloud(c, x, y, .5 + Math.sin(Math.min(1, k * 3) * 1.57) * .3, '#ffffff'); for (let i = 0; i < 9; i++) { const u = (k * 2 + i / 9) % 1; cold ? dot(c, x - 34 + i * 9, y + 20 + u * 110, 3, '#fff') : (c.strokeStyle = '#8fd0ff', c.lineWidth = 3, c.beginPath(), c.moveTo(x - 34 + i * 9, y + 20 + u * 110), c.lineTo(x - 34 + i * 9, y + 30 + u * 110), c.stroke()); } dot(c, x - 9, y - 4, 3, '#1d2350'); dot(c, x + 9, y - 4, 3, '#1d2350'); c.strokeStyle = '#1d2350'; c.lineWidth = 2; c.beginPath(); c.arc(x, y + 1, 5, .3, 2.84); c.stroke(); }); return; }
  sfx('squish', { vol: .5 }); const f = pick(['#ff7f9f', '#ffd23a', '#9d7af0', '#fff']); if (v.snow > .4) return dizzy(['#fff', '#dcecff'], -120); puff(6, (c, k) => { const z = Math.min(1, k * 8) * 11; c.strokeStyle = '#3f8f3a'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y); c.lineTo(x + gust * 12, y - z * 2); c.stroke(); for (let i = 0; i < 6; i++) dot(c, x + gust * 12 + Math.cos(i * 1.047) * z * .55, y - z * 2 + Math.sin(i * 1.047) * z * .55, z * .36, f); dot(c, x + gust * 12, y - z * 2, z * .34, '#f3ae22'); });
});
