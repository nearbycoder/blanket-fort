import { h, $, ready, stage, button, save, keep, api, modal, sure, sound, toast, clamp, calm, oops, pick, rnd, beforeSleep, sayButton } from '/shared/fort.js';
import { sfx, ambience } from '/shared/sounds.js';
import { sparks, picture, stamp } from '/shared/scenery.js';
import { SKIN, HAIR, IRIS, CLOTH, STYLES, HAT_STYLES, EXTRAS, PETS, COAT, COUNT, shade, face, anybody, anypet } from './faces.js';
import { FAVS, fav, CALLED, PETCALLED, SAYINGS, PETSAYS, ASKS, PETASKS } from './things.js';
import { SEASONS, SEASON_NAMES, GROVES, LOOK, grow, grounded, clump, backdrop, trunk, branch, bird, squirrel, owl } from './grove.js';
await ready;

const main = document.getElementById('main'), fx = sparks(), MAX = 30;
const fresh = () => ({ season: 'summer', grove: 'meadow', night: false, people: [], ties: [], made: {} });
let T = { ...fresh(), ...await save.get('tree', {}) }, visiting = null, mineToo = null;
if (!LOOK[T.season]) T.season = 'summer';
if (!GROVES[T.grove]) T.grove = 'meadow';

let V = null, w = 10, H = 10, t = 0, bg = null, bgKey = '', cam = { x: 0, z: .8, g: 500 }, boughs = [], age = new Map(), sel = null, tying = null, drag = null, look = [0, 0], falling = [], birds = [], hop = new Map();
const P = () => T.people, by = (id) => P().find((p) => p.id === id), small = () => w < 700;
const store = () => { if (visiting) return; clearTimeout(store.t); store.on = true; store.t = setTimeout(flush, 700); };
const flush = () => { if (!store.on || visiting) return; store.on = false; return save.set('tree', T); };
beforeSleep(flush); addEventListener('pagehide', flush);
const regrow = () => { boughs = grow(P()); for (const b of boughs) if (!age.has(b.id)) age.set(b.id, 0); };
const big = () => clamp(.35 + P().length * .13, 0, 1), drawn = (p, c, o) => face(c, p, o);

function aim() {
  const m = 330, xs = P().map((p) => p.x), a = Math.min(-m * (small() ? .72 : 1), ...xs.map((x) => x - 95)), b = Math.max(m * (small() ? .72 : 1), ...xs.map((x) => x + 95));
  const top = Math.min(-520, ...P().map((p) => p.y - 105)), bar = small() ? 128 : 92, up = small() ? 66 : 70;
  const z = Math.min(w / (b - a), (H - bar - up - 26) / -top, 1.15);
  return { x: (a + b) / 2, z, g: H - bar - 30 };
}
const toWorld = (x, y) => [(x - w / 2) / cam.z + cam.x, (y - cam.g) / cam.z];
function spare(pet) {
  const asp = Math.sqrt(clamp(w / H, .5, 2));
  let best = [0, -420], s = 1e9;
  for (let i = 0; i < 700; i++) {
    const x = rnd(-560, 560) * Math.min(1.1, asp), y = pet && i % 3 ? rnd(-75, -62) : rnd(-820, -330);
    const near = Math.min(1e9, ...P().map((p) => Math.hypot(p.x - x, (p.y - y) * .82)));
    if (near < 150 || (y > -100 && Math.abs(x) < 150)) continue;
    const d = y > -100 ? Math.abs(x) * .55 + 90 : Math.hypot(x / asp, (y + 430) * asp);
    if (d < s) { s = d; best = [x, y]; }
  }
  return best;
}

function portrait(c, p, X, Y, { scale = 1, plain = false } = {}) {
  const j = hop.get(p.id) ?? 0, glad = Math.max(0, j), held = drag?.p === p;
  const dy = -Math.abs(Math.sin(j * 9)) * 26 * Math.min(1, j * 1.5);
  const rot = calm ? 0 : Math.sin(t * 1.1 + p.id * 2.1) * .025 + (held ? Math.sin(t * 10) * .05 : 0);
  const k = scale * (held ? 1.14 : 1) * (sel === p.id ? 1.06 : 1);
  c.save(); c.translate(X, Y + dy); c.rotate(rot); c.scale(k, k);
  if (!plain) {
    c.fillStyle = '#0000002a'; c.beginPath(); c.arc(4, 8, 65, 0, 7); c.fill();
    c.fillStyle = '#6a4228'; c.beginPath(); for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283, r = 65 + (i % 2 ? 1.6 : -1.2); c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.fill();
    c.strokeStyle = sel === p.id || tying === p.id ? '#ffd23f' : '#d9a86a'; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, 59, 0, 7); c.stroke();
    const g = c.createRadialGradient(0, -20, 6, 0, 0, 60); g.addColorStop(0, '#fffaf0'); g.addColorStop(1, shade(CLOTH[(p.tc ?? 0) % CLOTH.length], .62));
    c.fillStyle = g; c.beginPath(); c.arc(0, 0, 57, 0, 7); c.fill();
  }
  c.save(); c.beginPath(); c.moveTo(-57, 0); c.lineTo(-90, 0); c.lineTo(-90, -110); c.lineTo(90, -110); c.lineTo(90, 0); c.lineTo(57, 0); c.arc(0, 0, 57, 0, Math.PI); c.clip();
  c.translate(0, 6); c.scale(.62, .62);
  drawn(p, c, { t, look: [clamp((look[0] - X) / 90, -3, 3), clamp((look[1] - Y) / 90, -3, 3)], glad });
  c.restore();
  if (p.star) {
    const q = 1 + Math.sin(t * 2 + p.id) * .12;
    c.save(); c.translate(-46, -48); c.globalAlpha = .4; c.fillStyle = '#fff6c0'; c.beginPath(); c.arc(0, 0, 25 * q, 0, 7); c.fill();
    c.globalAlpha = 1; c.rotate(Math.sin(t) * .1); c.fillStyle = '#ffe27a'; c.strokeStyle = '#d9a020'; c.lineWidth = 2;
    c.beginPath(); for (let i = 0; i < 10; i++) { const a = i * .6283, r = (i % 2 ? 7 : 15) * q; c.lineTo(Math.sin(a) * r, -Math.cos(a) * r); } c.closePath(); c.fill(); c.stroke(); c.restore();
  }
  const f = fav(p.fav);
  if (f) { c.fillStyle = '#fff'; c.beginPath(); c.arc(47, 35, 19, 0, 7); c.fill(); c.strokeStyle = '#d9a86a'; c.lineWidth = 3; c.stroke(); stamp(c, f, 47, 35, 27, { rot: glad ? Math.sin(t * 14) * .3 : 0 }); }
  if (p.qa?.length) for (let i = 0; i < Math.min(5, p.qa.length); i++) { c.save(); c.translate(-44 - i * 3 + i * 12, 48 + i * 3); nut(c, .42, '#ffc93a'); c.restore(); }
  if (p.name || p.as) {
    const n = p.name || p.as; c.font = '19px "Bagel Fat One"'; c.textAlign = 'center'; c.textBaseline = 'middle';
    const W = Math.min(150, c.measureText(n).width + 26); c.fillStyle = '#fffaf0'; c.strokeStyle = '#c98a4a'; c.lineWidth = 2.5;
    c.beginPath(); c.roundRect(-W / 2, 58, W, 27, 13); c.fill(); c.stroke(); c.fillStyle = '#4a2e1e'; c.fillText(n, 0, 72, 134);
  }
  c.restore();
}

function nut(c, s, col = '#c98a3c') { c.save(); c.scale(s, s); c.fillStyle = col; c.beginPath(); c.moveTo(-15, -4); c.bezierCurveTo(-15, 16, -4, 22, 0, 26); c.bezierCurveTo(4, 22, 15, 16, 15, -4); c.fill(); c.fillStyle = '#fff5'; c.beginPath(); c.ellipse(-6, 6, 3, 8, .2, 0, 7); c.fill(); c.fillStyle = '#7a4a28'; c.beginPath(); c.moveTo(-19, -3); c.quadraticCurveTo(-18, -21, 0, -21); c.quadraticCurveTo(18, -21, 19, -3); c.quadraticCurveTo(0, 4, -19, -3); c.fill(); c.fillRect(-2.5, -30, 5, 11); c.restore(); }
const TIES = { heart: '#ff6a8a', star: '#ffd23f', leaf: '#7ad06a', moon: '#a8b8ff' };
function mark(c, k, r) { c.fillStyle = TIES[k]; c.beginPath(); if (k === 'heart') { c.moveTo(0, r); c.bezierCurveTo(-r * 1.9, -r * .3, -r * .8, -r * 1.3, 0, -r * .45); c.bezierCurveTo(r * .8, -r * 1.3, r * 1.9, -r * .3, 0, r); } else if (k === 'star') for (let i = 0; i < 10; i++) { const a = i * .6283, q = i % 2 ? r * .5 : r * 1.15; c.lineTo(Math.sin(a) * q, -Math.cos(a) * q); } else if (k === 'leaf') { c.moveTo(-r * 1.2, 0); c.quadraticCurveTo(0, -r * 1.2, r * 1.2, 0); c.quadraticCurveTo(0, r * 1.2, -r * 1.2, 0); } else { c.arc(0, 0, r, .5, 5.3); c.quadraticCurveTo(-r * .4, 0, r * .85, r * .5); } c.fill(); }
function ribbon(c, a, b, k) { const D = Math.hypot(b.x - a.x, b.y - a.y), sag = 30 + D * .13 + Math.sin(t * 1.3 + D) * 4, mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2 + sag * 2, at = (u) => [(1 - u) ** 2 * a.x + 2 * u * (1 - u) * mx + u * u * b.x, (1 - u) ** 2 * a.y + 2 * u * (1 - u) * my + u * u * b.y]; c.strokeStyle = '#fffaf0'; c.lineWidth = 5; c.beginPath(); c.moveTo(a.x, a.y); c.quadraticCurveTo(mx, my, b.x, b.y); c.stroke(); c.strokeStyle = TIES[k]; c.lineWidth = 2.5; c.stroke(); const n = Math.max(1, Math.round((D - 110) / 44)); for (let i = 1; i <= n; i++) { const [x, y] = at(i / (n + 1)); c.save(); c.translate(x, y); c.rotate(Math.sin(t * 2 + i) * .25); mark(c, k, 9); c.restore(); } }

const rustle = (x, y, i) => { const d = Math.hypot(x - look[0], y - look[1]); return (calm ? 0 : Math.sin(t * 1.4 + i) * .05) + (d < 130 ? Math.sin(t * 12 + i) * .12 * (1 - d / 130) : 0); };
function leaf(c, x, y, s, i) { c.save(); c.translate(x, y); c.rotate(rustle(x, y, i) + i); c.scale(s, s); c.drawImage(clump(T.season, i % 4), -90, -90); c.restore(); }

function draw(c, W, HH, dt) {
  t += dt; const a = aim(), e = drag ? 0 : Math.min(1, dt * 4); cam.x += (a.x - cam.x) * e; cam.z += (a.z - cam.z) * e; cam.g = a.g;
  const key = [W | 0, HH | 0, T.season, T.grove, T.night, a.g | 0].join();
  if (key !== bgKey) { bgKey = key; bg = backdrop(W, HH, T.season, T.night, a.g, 1, T.grove); }
  c.drawImage(bg, 0, 0, W, HH);
  const K = LOOK[T.season] ?? LOOK.summer;
  const sx = W * .86, sy = small() ? 128 : 116;
  if (T.night || T.season === 'aurora') {
    c.fillStyle = '#fff6d0'; c.beginPath(); c.arc(sx, sy, 32, 0, 7); c.fill();
    c.fillStyle = '#e8dcae'; for (const [x, y, r] of [[-9, -8, 7], [10, 6, 9], [-6, 14, 5]]) { c.beginPath(); c.arc(sx + x, sy + y, r, 0, 7); c.fill(); }
  } else {
    c.save(); c.translate(sx, sy); c.rotate(calm ? 0 : t * .1); c.fillStyle = '#ffe27a88';
    for (let i = 0; i < 12; i++) { c.rotate(.5236); c.beginPath(); c.moveTo(-7, -40); c.lineTo(0, -58 - Math.sin(t * 2 + i) * 4); c.lineTo(7, -40); c.fill(); }
    c.restore(); c.fillStyle = '#ffd23f'; c.beginPath(); c.arc(sx, sy, 33, 0, 7); c.fill();
  }
  c.strokeStyle = T.night ? '#8a7a4a' : '#c98a10'; c.fillStyle = c.strokeStyle; c.lineWidth = 3; c.lineCap = 'round';
  for (const q of [-10, 10]) { c.beginPath(); T.night ? c.arc(sx + q, sy - 4, 5, .2, 2.9) : c.arc(sx + q, sy - 3, 3, 0, 7); T.night ? c.stroke() : c.fill(); }
  c.beginPath(); c.arc(sx, sy + 3, 10, .4, 2.7); c.stroke();

  if (!T.night || T.season === 'winter') for (let i = 0; i < 4; i++) {
    const x = (i * 377 + (calm ? 0 : t * (8 + i * 3))) % (W + 260) - 130, y = 70 + i * 47 % 130;
    c.fillStyle = T.night ? '#ffffff22' : '#ffffffc8';
    for (const [q, r, s] of [[-34, 6, 20], [0, -6, 30], [36, 5, 22]]) { c.beginPath(); c.arc(x + q, y + r, s, 0, 7); c.fill(); }
  }

  look = [...toWorld(...mouse)];
  c.save(); c.translate(W / 2, cam.g); c.scale(cam.z, cam.z); c.translate(-cam.x, 0);
  const k = big(), n = T.season === 'winter' ? 17 : 24;
  for (let i = 0; i < n; i++) { const A = i * 2.4, R = Math.sqrt((i + .5) / n) * (110 + k * 90); leaf(c, Math.cos(A) * R * 1.12, -(270 + k * 110) + Math.sin(A) * R * .82, .72 + k * .4, i); }
  trunk(c, k, T.season);
  for (const b of boughs) { const g = Math.min(1, (age.get(b.id) ?? 0) + dt * .9); age.set(b.id, g); branch(c, b, 1 - (1 - g) ** 2, T.season === 'winter'); }
  for (const b of boughs) {
    const g = age.get(b.id), N = b.pts.length - 1;
    for (let i = 2; i <= N; i += 2) {
      if (i / N > g) break;
      const [x, y] = b.pts[i], s = .44 + (i % 3) * .07, q = i * 3 + b.id;
      leaf(c, x + Math.sin(q * 5) * 22, y + Math.cos(q * 3) * 16 - 8, s, q);
      if (i > N - 3) { leaf(c, x - 56, y - 14, .5, q + 1); leaf(c, x + 58, y - 10, .5, q + 2); leaf(c, x + 6, y - 62, .54, q + 3); }
    }
  }
  if (T.season === 'winter' || T.night || T.season === 'aurora' || T.grove === 'starlight') {
    for (const b of boughs) b.pts.forEach(([x, y], i) => {
      if (i % 2) return;
      const on = .5 + Math.sin(t * 2.4 + i * 2 + b.id) * .5, C = ['#ffd23f', '#ff7a9a', '#7ae0ff', '#a8f08a'][(i / 2 + b.id) % 4];
      c.globalAlpha = .28 * on; c.fillStyle = C; c.beginPath(); c.arc(x, y + 11, 13, 0, 7); c.fill();
      c.globalAlpha = 1; c.beginPath(); c.arc(x, y + 11, 4.6, 0, 7); c.fill();
    });
  }
  for (const [x, y, s] of T.ties) { const A = by(x), B = by(y); if (A && B) ribbon(c, A, B, s); }
  if (tying) { const A = by(tying); ribbon(c, A, { x: look[0], y: look[1] }, tieKind); }
  const sq = Math.sin(t * .16); squirrel(c, sq > 0 ? 34 - k * 4 : -190 + Math.sin(t * .5) * 120, sq > 0 ? -60 - sq * (90 + k * 60) : 2, .9, t, sq > 0);
  if (T.season === 'autumn') hog(c, 210 + Math.sin(t * .2) * 100, 10);
  if (T.night || T.season === 'aurora') owl(c, 70 + k * 40, -(230 + k * 80), .9, t);

  for (const p of P()) {
    const j = hop.get(p.id); if (j) hop.set(p.id, Math.max(0, j - dt));
    if (grounded(p)) { c.fillStyle = K.grass; for (let i = -3; i < 4; i++) { c.beginPath(); c.ellipse(p.x + i * 20, 4, 14, 18 + i % 2 * 5, i * .2, 0, 7); c.fill(); } }
  }
  for (const p of P()) if (drag?.p !== p) portrait(c, p, p.x, p.y);
  if (drag) portrait(c, drag.p, drag.p.x, drag.p.y);
  flock(c, dt);

  if (!visiting && P().length && !acornAt.wait) {
    if (acornAt.y < -400) acornAt.x = clear();
    const y = acornAt.y = Math.min(8, acornAt.y + dt * 420);
    c.save(); c.translate(acornAt.x, y - 12 - (y >= 8 ? Math.abs(Math.sin(t * 2.4)) * 7 : 0)); c.rotate(Math.sin(t * 2) * .12);
    c.globalAlpha = .35; c.fillStyle = '#fff2a0'; c.beginPath(); c.arc(0, 0, 32 + Math.sin(t * 3) * 3, 0, 7); c.fill();
    c.globalAlpha = 1; nut(c, 1); c.fillStyle = '#fff'; c.font = '17px "Bagel Fat One"'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', 0, 8); c.restore();
  } else if (acornAt.wait) acornAt.wait = Math.max(0, acornAt.wait - dt);

  const want = calm ? 5 : T.season === 'summer' ? 7 : 26;
  while (falling.length < want) falling.push({ x: rnd(-700, 700), y: rnd(-900, 0), v: rnd(26, 60), a: rnd(0, 6), i: falling.length });
  falling.length = Math.min(falling.length, want);
  for (const f of falling) {
    f.y += f.v * dt; f.x += Math.sin(t + f.a) * 26 * dt;
    if (f.y > 20) { f.y = -900; f.x = rnd(-700, 700) + cam.x; }
    c.save(); c.translate(f.x, f.y); c.rotate(f.a + t * (T.season === 'winter' ? 0 : 1));
    c.fillStyle = T.season === 'autumn' ? K.leaf[f.i % 4] : K.bit;
    c.beginPath();
    T.season === 'winter' ? c.arc(0, 0, 3 + f.i % 3, 0, 7) : c.ellipse(0, 0, T.season === 'autumn' ? 9 : 5, T.season === 'autumn' ? 5 : 3, 0, 0, 7);
    c.fill(); c.restore();
  }
  if ((T.night || T.season === 'aurora' || T.grove === 'starlight') && T.season !== 'winter') {
    for (let i = 0; i < 16; i++) {
      const x = Math.sin(t * .23 + i * 2.1) * 420, y = -60 - (i * 53 % 360) + Math.sin(t * .6 + i) * 30, g = .5 + Math.sin(t * 3 + i * 1.7) * .5;
      c.globalAlpha = g * .4; c.fillStyle = '#e8ff8a'; c.beginPath(); c.arc(x, y, 10, 0, 7); c.fill();
      c.globalAlpha = g; c.beginPath(); c.arc(x, y, 3, 0, 7); c.fill();
    }
  }
  c.globalAlpha = 1;
  if (bubble) { bubble.l -= dt; const p = by(bubble.id); if (p && bubble.l > 0) speech(c, p); else bubble = null; }
  fx.draw(c, dt);
  c.restore();
}

function hog(c, x, y) { c.save(); c.translate(x, y); const f = Math.cos(t * .2) > 0 ? 1 : -1; c.scale(f, 1); c.fillStyle = '#6a4a38'; c.beginPath(); for (let i = 0; i <= 12; i++) { const a = 3.14 + i * .262, r = i % 2 ? 27 : 20; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.fill(); c.fillStyle = '#e8c8a0'; c.beginPath(); c.ellipse(17, -5, 11, 7, .2, 0, 7); c.fill(); c.fillStyle = '#1c1830'; c.beginPath(); c.arc(28, -4, 2.6, 0, 7); c.arc(17, -8, 1.8, 0, 7); c.fill(); c.restore(); }
const clear = () => { let b = 170, s = -1; for (let i = 0; i < 40; i++) { const x = rnd(110, small() ? 210 : 300) * (Math.random() < .5 ? -1 : 1), d = Math.min(999, ...P().filter(grounded).map((p) => Math.abs(p.x - x))); if (d > s) { s = d; b = x; } } return b; };
let bubble = null, tieKind = 'heart', mouse = [-999, -999], acornAt = { x: 170, y: -500, wait: 6 };
function speech(c, p) { const s = p.say || (p.as && p.name ? `${p.as}.` : 'Hello.'), z = clamp(1 / cam.z, 1, 1.7); c.save(); c.translate(p.x, p.y - 76); c.scale(z * Math.min(1, bubble.l * 5), z * Math.min(1, bubble.l * 5)); c.font = '700 17px Andika'; const words = `“${s}”`.split(' '), lines = ['']; for (const q of words) { if (c.measureText(lines.at(-1) + q).width > 190) lines.push(''); lines[lines.length - 1] += q + ' '; } const W = Math.max(...lines.map((l) => c.measureText(l).width)) + 28, HH = lines.length * 21 + 18; c.fillStyle = '#fff'; c.beginPath(); c.roundRect(-W / 2, -HH - 12, W, HH, 15); c.moveTo(-9, -13); c.lineTo(9, -13); c.lineTo(0, 3); c.fill(); c.fillStyle = '#2a2440'; c.textAlign = 'center'; c.textBaseline = 'middle'; lines.forEach((l, i) => c.fillText(l.trim(), 0, -HH - 2 + 21 * i + 9)); c.restore(); }
function flock(c, dt) {
  const want = Math.min(7, 2 + Math.floor(P().length / 3));
  while (birds.length < want) birds.push({ x: rnd(-600, 600), y: -900, hue: pick([10, 200, 45, 330, 160, 270]), wait: 0, fly: 1, to: null, look: 1 });
  for (const b of birds) {
    if (!b.to || b.wait < 0) { const seat = P().length && Math.random() < .7 ? (() => { const p = pick(P()); return [p.x + rnd(-20, 20), p.y - 74 - (p.k === 'pet' ? 6 : 18)]; })() : [rnd(-150, 150), 0]; if (seat[1] === 0) seat[1] = -4; b.to = seat; b.wait = rnd(7, 22); b.fly = 1; }
    const dx = b.to[0] - b.x, dy = b.to[1] - b.y, D = Math.hypot(dx, dy);
    if (b.fly && D > 6) { const v = Math.min(D, 230 * dt); b.x += dx / D * v; b.y += dy / D * v + Math.sin(t * 7 + b.hue) * .8; b.look = dx > 0 ? 1 : -1; }
    else { b.fly = 0; b.wait -= dt; if (Math.random() < dt * .4) b.look *= -1; }
    bird(c, b.x, b.y - (b.fly ? 0 : Math.abs(Math.sin(t * 5 + b.hue)) * (b.wait % 3 < .5 ? 5 : 0)), .95, b.hue, t, b.fly, b.look);
  }
}

const top = h('div', { class: 'top' }), bar = h('div', { class: 'bar' }), sheet = h('div', { class: 'sheet', hidden: true }), hint = h('div', { class: 'hint', hidden: true }), view = h('div', { class: 'view' }, top, hint, bar, sheet);
const soft = (n, f, o = {}) => button(n, f, { class: 'btn soft', ...o });

function groveModal() {
  const d = modal('Season & Grove',
    h('h3', { style: 'margin:0 0 8px' }, 'Season & Sky (8)'),
    h('div', { class: 'chips', style: 'margin-bottom:14px' }, SEASONS.map((s) => h('button', {
      type: 'button', 'aria-pressed': String(T.season === s),
      onclick: () => {
        T.season = s;
        sfx({ winter: 'twinkle', autumn: 'wind', spring: 'bird', summer: 'bee', blossom: 'sparkle', sunset: 'chime', aurora: 'magic', rainbow: 'good' }[s] ?? 'pop', { vol: .6 });
        air(); store(); buttons(); d.close();
      },
    }, SEASON_NAMES[s]))),
    h('h3', { style: 'margin:0 0 8px' }, 'Grove Background (6)'),
    h('div', { class: 'chips' }, Object.entries(GROVES).map(([k, n]) => h('button', {
      type: 'button', 'aria-pressed': String(T.grove === k),
      onclick: () => {
        T.grove = k;
        sfx(k === 'beach' ? 'waves' : 'whoosh', { vol: .5 });
        store(); buttons(); d.close();
      },
    }, n)))
  );
}

function buttons() {
  if (visiting) {
    top.replaceChildren(h('b', { class: 'sign' }, `${visiting.title}, by ${visiting.name ?? 'a friend'}`));
    bar.replaceChildren(button('Back to my tree', () => { T = mineToo; visiting = null; sel = null; age.clear(); regrow(); close(); buttons(); sfx('page'); }, { class: 'btn go' }));
    return;
  }
  top.replaceChildren(
    soft(`${SEASON_NAMES[T.season]} · ${GROVES[T.grove]}`, groveModal),
    soft(T.night ? 'Morning' : 'Night', night),
    soft('My trees', trees)
  );
  const n = P().length;
  bar.replaceChildren(...[
    button(n ? 'Add somebody' : 'Start with you', () => maker(null, 'person'), { class: 'btn go' }),
    n > 0 && button('Add a pet', () => maker(null, 'pet'), { class: 'btn go pet' }),
    n > 1 && soft('Family photo', photo),
    n > 0 && soft('Keep it', keepTree),
  ].filter(Boolean));
}

const air = () => ambience(T.night || T.season === 'aurora' ? 'crickets' : T.grove === 'beach' ? 'waves' : T.season === 'winter' || T.season === 'autumn' ? 'wind' : null);
const night = () => { T.night = !T.night; sfx(T.night ? 'owl' : 'bird', { vol: .6 }); air(); store(); buttons(); };
const close = () => { sheet.hidden = true; hint.hidden = true; sel = null; tying = null; };

function card(p) {
  sel = p.id; sheet.hidden = false; hint.hidden = true; tying = null;
  const lines = p.qa ?? [];
  sheet.replaceChildren(...[
    h('button', { type: 'button', class: 'x', 'aria-label': 'Close', onclick: () => { close(); sound.tick(); } }, '×'),
    h('h2', p.name || p.as || 'Somebody'),
    h('p', { class: 'as' }, [p.name && p.as, p.fav && `loves ${p.fav}`].filter(Boolean).join(', ')),
    p.star && h('p', { class: 'as' }, 'We remember them.'),
    lines.length > 0 && h('div', { class: 'qa' }, lines.map(([q, a]) => h('p', h('span', q), h('b', a)))),
    !visiting && h('div', { class: 'row' },
      soft('Change', () => maker(p)),
      soft('Ask a question', () => question(p)),
      P().length > 1 && soft('Tie a ribbon', () => tie(p)),
      soft('Take off the tree', async () => {
        if (await sure(`Take ${p.name || 'them'} off the tree?`, 'You can always add them again later.', 'Take them off')) {
          T.people = P().filter((q) => q !== p);
          T.ties = T.ties.filter((q) => q[0] !== p.id && q[1] !== p.id);
          regrow(); close(); buttons(); store(); sfx('whoosh');
        }
      })
    ),
  ].filter(Boolean));
}

function tie(p) {
  close(); tying = p.id; hint.hidden = false;
  const draw2 = () => hint.replaceChildren(
    h('span', 'Now tap who to tie it to.'),
    h('div', { class: 'kinds' }, Object.keys(TIES).map((k) => {
      const q = h('canvas', { width: 60, height: 60 }), c = q.getContext('2d'); c.translate(30, 30); mark(c, k, 19);
      return h('button', { type: 'button', 'aria-label': `${k} ribbon`, 'aria-pressed': String(tieKind === k), onclick: () => { tieKind = k; sound.tick(); draw2(); } }, q);
    })),
    soft('Never mind', close)
  );
  draw2();
}

function knot(a, b) {
  const i = T.ties.findIndex((q) => (q[0] === a && q[1] === b) || (q[0] === b && q[1] === a));
  if (i >= 0 && T.ties[i][2] === tieKind) { T.ties.splice(i, 1); sfx('snip'); }
  else { if (i >= 0) T.ties.splice(i, 1); T.ties.push([a, b, tieKind]); sfx('stitch'); setTimeout(() => sound.good(), 250); for (const q of [a, b]) hop.set(q, 1); }
  close(); store();
}

function question(p = null) {
  let who = p, list = () => (who?.k === 'pet' ? PETASKS : ASKS), q = pick(list());
  const text = h('p', { class: 'ask' }), faces = h('div', { class: 'faces' }), box = h('input', { maxlength: 90, placeholder: 'What did they say?', autocomplete: 'off', 'aria-label': 'What did they say?' });
  const show = () => {
    text.textContent = q;
    faces.replaceChildren(...(p ? [] : P().map((z) => h('button', {
      type: 'button', 'aria-label': z.name || z.as || 'Somebody', 'aria-pressed': String(who === z),
      onclick: () => { const was = who?.k; who = z; if ((was === 'pet') !== (z.k === 'pet')) q = pick(list()); sound.tick(); show(); },
    }, mug(z, 96), h('span', z.name || z.as)))));
  };
  show();
  const d = modal(p ? `Ask ${p.name || p.as || 'them'}` : 'An acorn with a question in it',
    h('div', { class: 'row', style: 'flex-wrap:nowrap' }, text, sayButton(() => q)),
    !p && h('p', 'Who will you ask? Go and find them, or ring them up.'),
    faces,
    h('label', { class: 'field' }, 'Their answer', box),
    h('div', { class: 'row' },
      button('Hang it on the tree', () => {
        if (!who) return toast('Choose who said it.');
        if (!box.value.trim()) return toast('Write down what they said first.');
        who.qa = [...(who.qa ?? []), [q, box.value.trim()]].slice(-8);
        hop.set(who.id, 1.4); fx.burst(who.x, who.y, { n: 24, colours: ['#ffd23f', '#ffe9a0', '#fff'] });
        sfx('match'); setTimeout(() => sound.win(), 300);
        if (!p) acornAt = { x: clear(), y: -480, wait: 25 };
        store(); d.close(); card(who);
      }),
      button('A different question', () => { q = pick(list().filter((z) => z !== q)); sfx('flip-card'); show(); }, { class: 'btn soft' })
    )
  );
}

const mug = (p, s, o = {}) => { const q = h('canvas', { width: s * 2, height: s * 2 }), c = q.getContext('2d'); c.translate(s, s * 1.06); c.scale(s / 112, s / 112); face(c, p, { t: 1, ...o }); return q; };
const swatch = (list, now, set, name) => h('div', { class: 'sw' }, list.map((q, i) => h('button', { type: 'button', style: `background:${q}`, 'aria-label': `${name} ${i + 1}`, 'aria-pressed': String(now === i), onclick: () => set(i) })));

function maker(p, kind = p.k) {
  if (!p && P().length >= MAX) return toast('That is a very full tree. You could plant a second one.');
  close();
  const isNew = !p, first = !P().length;
  const d = p ? structuredClone(p) : { ...(kind === 'pet' ? anypet() : anybody({ age: first || Math.random() < .3 ? 0 : 1 })), name: '', as: first ? 'Me' : '', say: '', fav: '', star: false };
  let tab = kind === 'pet' ? 'Pet' : 'Face';
  const cv = h('canvas', { width: 560, height: 560 }), c = cv.getContext('2d'), tabs = h('div', { class: 'tabs' }), well = h('div', { class: 'tiles' }), foot = h('div', { class: 'row foot' });
  const TABS = kind === 'pet' ? ['Pet', 'About'] : ['Face', 'Hair & Hats', 'Eyes & Glasses', 'Smile', 'Beard', 'Clothes', 'Extras', 'About'];
  let live = true, tt = 0, jump = 0, last = performance.now();
  const box = h('div', { class: 'maker', role: 'dialog', 'aria-label': 'Make a face' },
    h('div', { class: 'glass' }, cv, soft('Surprise me', () => { Object.assign(d, kind === 'pet' ? anypet() : anybody({ age: d.age })); jump = 1; sfx('shuffle'); show(); })),
    h('div', { class: 'kit' }, tabs, well, foot)
  );
  const loop = (now) => {
    if (!live) return;
    const dt = Math.min(.05, (now - last) / 1000); last = now; tt += dt; jump = Math.max(0, jump - dt * 2);
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, 560, 560);
    c.translate(280, 300 - Math.abs(Math.sin(jump * 6)) * 30);
    const s = 2.15 * (1 + (calm ? 0 : Math.sin(tt * 2) * .008)); c.scale(s, s);
    face(c, d, { t: tt, look: [Math.sin(tt * .7) * 3, Math.sin(tt * .5) * 1.5], glad: jump > .4 ? 1 : 0 });
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);

  const put = (o, s = 'pop') => { Object.assign(d, o); jump = Math.max(jump, .5); sfx(s, { vol: .6 }); show(); };
  const tiles = (key, n, name, o = {}, showLabel = false) => h('div', { class: 'grid' }, Array.from({ length: n }, (_, i) => {
    const lbl = typeof name === 'function' ? name(i) : `${name} ${i + 1}`;
    return h('button', { type: 'button', 'aria-label': lbl, 'aria-pressed': String(d[key] === i), onclick: () => put({ [key]: i }) }, mug({ ...d, [key]: i, ...o }, 46), showLabel && h('span', lbl));
  }));
  const head = (s) => h('h3', s);

  function show() {
    tabs.replaceChildren(...TABS.map((q) => button(q, () => { tab = q; sfx('page', { vol: .5 }); show(); well.scrollTop = 0; }, { 'aria-pressed': String(tab === q) })));
    const scroll = well.scrollTop, isHat = HAT_STYLES.has(d.hair);
    const fill = {
      Pet: () => [head('Pets (36)'), tiles('pet', PETS.length, (i) => PETS[i], {}, true), head('Coat'), swatch(COAT, d.coat, (i) => put({ coat: i }), 'Coat'), head('Markings'), tiles('mark', 3, 'Markings'), head('Collar'), swatch(CLOTH, d.tc, (i) => put({ tc: i }), 'Collar')],
      Face: () => [head('Skin'), swatch(SKIN, d.skin, (i) => put({ skin: i }), 'Skin'), head('Shape'), tiles('shape', COUNT.shape, 'Shape'), head('Young or grown up'), tiles('age', 2, (i) => ['Young', 'Grown up'][i])],
      'Hair & Hats': () => [head(isHat ? 'Hat / Scarf colour' : 'Hair colour'), isHat ? swatch(CLOTH, d.hatc ?? 0, (i) => put({ hatc: i }), 'Colour') : swatch(HAIR, d.hc, (i) => put({ hc: i }), 'Hair colour'), head('Hairstyles & Hats (46)'), tiles('hair', COUNT.hair, (i) => STYLES[i], {}, true)],
      'Eyes & Glasses': () => [head('Eyes'), tiles('eyes', COUNT.eyes, 'Eyes'), swatch(IRIS, d.ec, (i) => put({ ec: i }), 'Eye colour'), head('Glasses (18)'), tiles('spec', COUNT.spec, 'Glasses'), head('Eyebrows'), tiles('brow', COUNT.brow, 'Eyebrows')],
      Smile: () => [tiles('mouth', COUNT.mouth, 'Mouth'), head('Nose'), tiles('nose', COUNT.nose, 'Nose')],
      Beard: () => [tiles('beard', COUNT.beard, 'Beard'), head('Hair colour'), swatch(HAIR, d.hc, (i) => put({ hc: i }), 'Hair colour')],
      Clothes: () => [swatch(CLOTH, d.tc, (i) => put({ tc: i }), 'Colour'), tiles('top', COUNT.top, 'Top')],
      Extras: () => [head('Accessories (36)'), h('div', { class: 'grid' }, EXTRAS.map((n, i) => {
        const on = (d.ex ?? []).includes(i), ex = on ? d.ex.filter((q) => q !== i) : [...(d.ex ?? []), i];
        return h('button', { type: 'button', 'aria-label': n, 'aria-pressed': String(on), onclick: () => put({ ex }) }, mug({ ...d, ex: [i] }, 46), h('span', n));
      }))],
      About: about,
    }[tab]();
    well.replaceChildren(...fill);
    well.scrollTop = scroll;
    const i = TABS.indexOf(tab), end = i === TABS.length - 1;
    foot.replaceChildren(...[
      soft('Never mind', done),
      end ? button(isNew ? 'On to the tree' : 'That is them', finish, { class: 'btn go' }) : button('Next', () => { tab = TABS[i + 1]; sfx('page', { vol: .5 }); show(); well.scrollTop = 0; }, { class: 'btn go' }),
      !end && soft('Skip to the end', () => { tab = 'About'; show(); }),
    ].filter(Boolean));
  }

  function about() {
    const says = kind === 'pet' ? PETSAYS : SAYINGS;
    const input = (k, max, ph) => h('input', { value: d[k] ?? '', maxlength: max, placeholder: ph, autocomplete: 'off', oninput: (e) => { d[k] = e.target.value; } });
    return [
      h('label', { class: 'field' }, kind === 'pet' ? 'Their name' : 'First name', input('name', 16, kind === 'pet' ? 'Biscuit?' : 'Just the first name')),
      kind !== 'pet' && h('p', { class: 'small' }, 'First names only, please. Surnames and addresses are for grown-ups to look after.'),
      h('div', { class: 'field' }, 'What are they to you?', h('div', { class: 'chips' }, (kind === 'pet' ? PETCALLED : CALLED).map((q) => h('button', { type: 'button', 'aria-pressed': String(d.as === q), onclick: () => { d.as = d.as === q ? '' : q; sound.tick(); show(); } }, q)))),
      h('label', { class: 'field' }, 'Or your own word for them', input('as', 22, 'Anything you like')),
      h('div', { class: 'field' }, 'Their favourite thing', h('div', { class: 'favs' }, Object.entries(FAVS).map(([k, v]) => h('button', { type: 'button', 'aria-label': k, title: k, 'aria-pressed': String(d.fav === k), svg: v, onclick: () => { d.fav = d.fav === k ? '' : k; sound.pop(); show(); } })))),
      h('label', { class: 'field' }, 'Something they always say', input('say', 60, pick(says))),
      h('button', { type: 'button', class: 'starry', 'aria-pressed': String(!!d.star), onclick: () => { d.star = !d.star; sfx('twinkle'); show(); } }, h('i'), 'A star, for somebody we remember'),
    ].filter(Boolean);
  }

  const done = () => { live = false; box.remove(); buttons(); sound.tick(); };
  const finish = () => {
    if (/\d|@/.test(d.name)) return toast('Just their first name, please. No numbers.');
    d.name = d.name.trim(); d.as = d.as.trim(); d.say = d.say.trim();
    let q = p;
    if (p) Object.assign(p, d);
    else { const [x, y] = first ? [0, -400] : spare(kind === 'pet'); q = { ...d, id: Math.max(0, ...P().map((z) => z.id)) + 1, x: Math.round(x), y: Math.round(y), qa: [] }; P().push(q); regrow(); }
    done(); hop.set(q.id, 1.6); sfx(p ? 'good' : 'level-up');
    setTimeout(() => { fx.burst(q.x, q.y, { n: 26, colours: (LOOK[T.season] ?? LOOK.summer).leaf, size: 8 }); bubble = { id: q.id, l: 4 }; }, p ? 100 : 900);
    store(); buttons();
    if (isNew && P().length === 1) setTimeout(() => toast('Who else is yours? Add anybody at all. Family is whoever you say it is.', 5500), 2600);
    if (isNew && P().length === 2) setTimeout(() => toast('You can pick people up and move them. The tree will grow to reach.', 5500), 2600);
  };
  view.append(box); show();
}

function picture2(W, HH) {
  const q = h('canvas', { width: W, height: HH }), c = q.getContext('2d'), n = P().length, rows = n > 14 ? 3 : n > 6 ? 2 : 1, list = [...P()].sort((a, b) => a.y - b.y), base = HH * .56;
  c.drawImage(backdrop(W, HH, T.season, T.night, base, 1, T.grove), 0, 0);
  c.save(); c.translate(W / 2, base); c.scale(HH / 620, HH / 620);
  for (let i = 0; i < 20; i++) { const A = i * 2.4, R = Math.sqrt((i + .5) / 20) * 230; leaf(c, Math.cos(A) * R * 1.5, -330 + Math.sin(A) * R * .7, 1.1, i); }
  trunk(c, 1, T.season); c.restore();
  const per = Math.ceil(n / rows), s = Math.min(W / (per + .6) / 170, HH / (rows + 1.1) / 190);
  for (let r = 0; r < rows; r++) {
    const L = list.slice(r * per, (r + 1) * per);
    L.forEach((p, i) => { c.save(); c.translate(W / 2 + (i - (L.length - 1) / 2) * W / (per + .6), HH - (rows - r - .55) * HH / (rows + 1.1) * .95 - 40 * s); c.scale(s, s); face(c, p, { t: 1, glad: 1 }); c.restore(); });
  }
  return q;
}

function photo() {
  close(); sfx('countdown'); toast('Everybody say cheese.', 1400); P().forEach((p) => hop.set(p.id, 1.4));
  setTimeout(() => {
    sfx('camera');
    view.append(Object.assign(h('div', { class: 'flash' }), { onanimationend: (e) => e.target.remove() }));
    const q = picture2(1000, 660); q.className = 'photo';
    modal('Everybody', q, h('div', { class: 'row' }, h('a', { class: 'btn', href: q.toDataURL('image/png'), download: 'everybody.png' }, 'Save the picture')));
  }, calm ? 500 : 1300);
}

async function keepTree() {
  close();
  const q = picture2(400, 270);
  const r = await keep('familytree', { data: { season: T.season, grove: T.grove, night: T.night, people: P(), ties: T.ties }, thumb: q.toDataURL('image/webp', .86), id: T.made.id, title: T.made.title ?? 'My family', shared: T.made.shared });
  if (r) { T.made = r; store.on = true; flush(); }
}

function use(m) {
  const d = { ...fresh(), ...m.data };
  if (!LOOK[d.season]) d.season = 'summer';
  if (!GROVES[d.grove]) d.grove = 'meadow';
  if (m.mine) { T = { ...d, made: { id: m.id, title: m.title, shared: !!m.shared } }; visiting = null; store(); }
  else { if (!visiting) { flush(); mineToo = T; } T = { ...d, made: {} }; visiting = m; }
  age.clear(); regrow(); close(); buttons(); air(); sfx('swoosh-in');
}

const safe = async () => visiting || !P().length || T.made.id || await sure('Put this tree away?', 'You have not kept it in your backpack yet. If you go on, it will be gone.', 'Go on', 'Wait, I will keep it');
async function trees() {
  close();
  const [a, b] = await Promise.all([api('made?kind=familytree').then((r) => r.made, () => []), api('made?kind=familytree&from=everyone').then((r) => r.made, () => [])]);
  const all = [...a, ...b.filter((m) => !a.some((q) => q.id === m.id))];
  const d = modal('The forest',
    h('p', all.length ? 'Every tree here belongs to somebody.' : 'When you keep a tree, it grows here. Nobody else can see it unless you say so.'),
    h('div', { class: 'woods' }, all.map((m) => h('button', { type: 'button', onclick: async () => { try { const f = await api(`made/${m.id}`); if (f.mine && !await safe()) return; use(f); d.close(); } catch (e) { oops(e); } } }, m.thumb && h('img', { src: m.thumb, alt: '' }), h('b', m.title)))),
    h('div', { class: 'row' }, button('Plant a new tree', async () => { if (!await safe()) return; T = fresh(); visiting = null; age.clear(); regrow(); d.close(); buttons(); store(); sfx('dig'); }, { class: 'btn soft' }))
  );
}

main.append(view); V = stage(view, draw, { resize: (a, b) => { w = a; H = b; } }); regrow(); boughs.forEach((b) => age.set(b.id, .999)); Object.assign(cam, aim()); buttons(); air();
const cv = V.canvas, at = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }, who = (X, Y) => { let b = 76, q = null; for (const p of P()) { const d = Math.hypot(p.x - X, p.y - Y - 6); if (d < b) { b = d; q = p; } } return q; };
const PET_SFX = { 0: 'cat', 1: 'dog', 5: 'bubbles', 6: 'bird', 8: 'horse', 13: 'owl', 14: 'duck', 15: 'frog', 17: 'horse', 19: 'sheep', 21: 'cow', 24: 'bird', 25: 'bird', 28: 'bubbles', 32: 'bee' };
const greet = (p) => { hop.set(p.id, 1.1); bubble = { id: p.id, l: 3.6 }; if (p.k === 'pet') sfx(PET_SFX[p.pet] ?? 'squeak', { vol: .7 }); else sfx(p.age === 0 ? 'giggle' : 'pop', { vol: .7 }); };

cv.addEventListener('pointerdown', (e) => {
  const [x, y] = at(e), [X, Y] = toWorld(x, y); mouse = [x, y]; e.preventDefault(); if (drag) return;
  const p = who(X, Y); if (tying) { if (p && p.id !== tying) knot(tying, p.id); return; }
  if (p) { cv.setPointerCapture(e.pointerId); drag = { p, id: e.pointerId, dx: p.x - X, dy: p.y - Y, x, y, moved: false, was: [p.x, p.y] }; return; }
  if (!visiting && P().length && !acornAt.wait && Math.hypot(X - acornAt.x, Y - acornAt.y + 12) < 44 / Math.min(1, cam.z)) { sfx('pop'); return question(); }
  const b = birds.find((q) => Math.hypot(q.x - X, q.y - Y) < 34 / Math.min(1, cam.z));
  if (b) { sfx('bird', { rate: 1 + b.hue / 900 }); b.wait = -1; fx.burst(b.x, b.y, { n: 6, shapes: ['note'], colours: ['#fff'], size: 9 }); return; }
  if (Math.hypot(x - w * .86, y - (small() ? 128 : 116)) < 48) return visiting ? 0 : night();
  close(); if (Y > -20) return;
  sfx('brush-dust', { vol: .5 }); fx.burst(X, Y, { n: 10, colours: (LOOK[T.season] ?? LOOK.summer).leaf, shapes: ['dot'], size: 6, gravity: 240, speed: 120, life: 1.4 });
});
cv.addEventListener('pointermove', (e) => {
  const [x, y] = at(e); mouse = [x, y]; if (e.pointerId !== drag?.id) return;
  if (Math.hypot(x - drag.x, y - drag.y) > 9) drag.moved = true;
  if (!drag.moved || visiting) return;
  const [X, Y] = toWorld(x, y);
  drag.p.x = Math.round(clamp(X + drag.dx, -760, 760)); drag.p.y = Math.round(clamp(Y + drag.dy, -940, -62));
  if (!drag.t || t - drag.t > .09) { drag.t = t; const g = age.get(drag.p.id); regrow(); age.set(drag.p.id, g ?? 1); }
});
const up = (e) => { if (e.pointerId !== drag?.id) return; const { p, moved } = drag; drag = null; if (moved && !visiting) { if (grounded(p)) p.y = -64; regrow(); hop.set(p.id, .6); sfx('piece-place'); store(); } else { greet(p); card(p); } };
cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
addEventListener('keydown', (e) => {
  if (document.querySelector('dialog[open],.maker') || /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
  if (e.key === 'Escape') return close();
  if (/^Arrow(Left|Right)$/.test(e.key) && P().length) {
    const L = [...P()].sort((a, b) => a.x - b.x), i = L.findIndex((p) => p.id === (tying ? tieTo : sel)), n = L[(i + (e.key === 'ArrowRight' ? 1 : -1) + L.length) % L.length];
    if (tying) { tieTo = n.id; hop.set(n.id, .5); } else { greet(n); card(n); }
  } else if (tying && e.key === 'Enter' && tieTo && tieTo !== tying && !e.target.closest('button')) knot(tying, tieTo);
});
let tieTo = null;
const link = /^#open\/(\d+)/.exec(location.hash);
if (link) api(`made/${link[1]}`).then(async (m) => { if (m.mine && m.id !== T.made.id && !await safe()) return; use(m); }, oops);
