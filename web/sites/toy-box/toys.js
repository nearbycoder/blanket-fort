// Each toy: make(w, h, ctx) gives back { draw(ctx, w, h, dt), down, move, up, hover, size, end, tools }. `tools` is a list of [label, what it does].
import { noisy } from './animals.js';
import { slime, lava } from './goo.js';
import { starlings, planes } from './sky.js';
import { swirls } from './swirl.js';
import { choir } from './choir.js';
import { globe } from './globe.js';
import { newtonsCradle, dominoChain, pendulumWave, pinwheel, confettiCannon, marbleRun, pendulumPaint } from './toys2.js';
import { windChimes, rainstick, musicBox, rubberHarp, jackInBox, crystalGlasses, kalimba } from './toys3.js';
import { plasmaGlobe, auroraLamp, glowPegs, prismBeams, fireflyJar, neonTrails, magneticSand } from './toys4.js';
import { zenSand, spinArt, etchPad, sequinFlip, balloonPump, cloudSculptor, stampEyes } from './toys5.js';
import { sfx } from '/shared/sounds.js';
import { rnd, pick, beep, clamp, calm } from '/shared/fort.js';
import { shape } from '/shared/scenery.js';
const svg = (s) => `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">${s}</svg>`, HUE = (n, l = 62) => `hsl(${n % 360} 90% ${l}%)`, SCALE = [262, 294, 330, 392, 440, 523, 587, 659, 784, 880], ting = (n, o = {}) => beep(SCALE[((n % 10) + 10) % 10], .3, { type: 'sine', vol: .07, ...o });

const fireworks = { id: 'fireworks', name: 'Fireworks', how: 'Tap the sky. Drag for a whole row.', icon: svg('<g stroke-width="4" stroke-linecap="round"><path d="M24 24V6M24 24l13-13M24 24h18" stroke="#ff5fa8"/><path d="M24 24l13 13M24 24v18M24 24L11 37" stroke="#3f9fdc"/><path d="M24 24H6M24 24L11 11" stroke="#f3ae22"/></g>'),
  make(w, hh) {
    let up = [], bits = [], t = 0, last = 0, idle = .4; const SHAPES = ['ball', 'ring', 'heart', 'star', 'willow', 'double', 'spiral'];
    const send = (x, y, quiet) => { up.push({ x: x + rnd(-30, 30), y: hh, tx: x, ty: y, h: rnd(0, 360), k: pick(SHAPES), quiet }); if (!quiet) sfx('rocket', { vol: .35, rate: 1.5 }); };
    const boom = (r) => { const n = calm ? 24 : 90, v = rnd(130, 230); for (let i = 0; i < n; i++) { const a = i / n * 6.283; let q = v * Math.sqrt(Math.random()), A = rnd(0, 6.283); if (r.k === 'ring') { q = v; A = a; } else if (r.k === 'double') { q = i % 2 ? v : v * .5; A = a; } else if (r.k === 'heart') { const X = 16 * Math.sin(a) ** 3, Y = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)); q = Math.hypot(X, Y) * v / 17; A = Math.atan2(Y, X); } else if (r.k === 'star') { q = v * (.55 + .45 * Math.abs(((a / 1.2566) % 1) * 2 - 1)); A = a; } else if (r.k === 'spiral') { q = v * (i / n); A = a * 4; } bits.push({ x: r.x, y: r.y, vx: Math.cos(A) * q, vy: Math.sin(A) * q, l: r.k === 'willow' ? 2.4 : rnd(1, 1.6), h: r.h + (r.k === 'double' && i % 2 ? 140 : rnd(-20, 20)), g: r.k === 'willow' ? 90 : 55 }); } if (!r.quiet) { sfx('explode-soft'); ting(Math.floor(r.x / w * 10), { at: .05 }); } };
    return { size(a, b) { w = a; hh = b; }, down(x, y) { idle = 6; last = x; send(x, y); }, move(x, y) { if (Math.abs(x - last) > 70) { last = x; send(x, y); } },
      draw(c, W, H, dt) { t += dt; if ((idle -= dt) < 0) { idle = rnd(.7, 1.6); send(rnd(W * .15, W * .85), rnd(H * .12, H * .45), true); } c.fillStyle = 'rgba(10,12,48,.2)'; c.fillRect(0, 0, W, H); for (let i = 0; i < 50; i++) { c.fillStyle = `rgba(255,255,255,${.12 + .1 * Math.sin(t * 2 + i)})`; c.fillRect(i * 137 % W, i * 71 % H, 2, 2); }
        for (const r of up) { const k = Math.min(1, dt * 3.4); r.x += (r.tx - r.x) * k; r.y += (r.ty - r.y) * k; c.fillStyle = '#ffe9b0'; c.beginPath(); c.arc(r.x + rnd(-1, 1), r.y, 3, 0, 7); c.fill(); if (r.y - r.ty < 12) { r.done = true; boom(r); } } up = up.filter((r) => !r.done); c.globalCompositeOperation = 'lighter'; for (const b of bits) { b.vy += b.g * dt; b.vx *= .985; b.vy *= .985; const x = b.x, y = b.y; b.x += b.vx * dt; b.y += b.vy * dt; b.l -= dt; c.strokeStyle = HUE(b.h, 50 + Math.random() * 30); c.globalAlpha = clamp(b.l, 0, 1); c.lineWidth = 2.6; c.beginPath(); c.moveTo(x, y); c.lineTo(b.x, b.y); c.stroke(); } bits = bits.filter((b) => b.l > 0).slice(-3000); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
        c.fillStyle = '#06082a'; for (let i = 0; i < 16; i++) { const bw = W / 15; c.fillRect(i * bw - 10, H - 100 - (i * 53 % 70), bw + 1, 200); } } };
  } };

const kaleido = { id: 'kaleidoscope', name: 'Kaleidoscope', how: 'Draw anywhere and watch it bloom.', icon: svg('<g transform="translate(24 24)"><g fill="#ff5fa8"><path d="M0 0L8-20h-16z"/><path d="M0 0L8-20h-16z" transform="rotate(120)"/><path d="M0 0L8-20h-16z" transform="rotate(240)"/></g><g fill="#4fc3e8"><path d="M0 0L8-20h-16z" transform="rotate(60)"/><path d="M0 0L8-20h-16z" transform="rotate(180)"/><path d="M0 0L8-20h-16z" transform="rotate(300)"/></g></g>'),
  make(w, hh, c0) {
    let p = null, n = 0, spin = 0, idle = 0, a = 0, W = w, H = hh; const N = 6; c0.fillStyle = '#0e1240'; c0.fillRect(0, 0, w, hh);
    const line = (c, x0, y0, x, y) => { n += 1.6; const s = 3 + 9 * Math.abs(Math.sin(n * .03)); c.save(); c.translate(W / 2, H / 2 - 40); c.lineCap = 'round'; for (let i = 0; i < N; i++) for (const m of [1, -1]) { c.save(); c.rotate(i * 6.283 / N + spin); c.scale(1, m); c.strokeStyle = HUE(n * 2); c.lineWidth = s; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x, y); c.stroke(); if (n % 24 < 1.6) { c.translate(x, y); c.rotate(n); c.fillStyle = HUE(n * 2 + 120, 74); shape(c, pick(['star', 'heart', 'dot']), rnd(6, 16)); } c.restore(); } c.restore(); };
    const at = (x, y) => [x - W / 2, y - H / 2 + 40]; let C; return { size(x, y) { W = x; H = y; c0.fillStyle = '#0e1240'; c0.fillRect(0, 0, W, H); }, down(x, y) { p = at(x, y); idle = -4; }, move(x, y) { const q = at(x, y); line(C, ...p, ...q); if (Math.floor(n) % 9 === 0) ting(Math.floor(n / 9)); p = q; }, up() { p = null; }, draw(c, _, __, dt) { C = c; c.fillStyle = `rgba(14,18,64,${dt * .28})`; c.fillRect(0, 0, W, H); if (!p) spin += dt * .12; idle += dt; if (!p && idle > 0) { const r = Math.min(W, H) * .38, f = (k) => [Math.cos(k * 1.3) * r * Math.sin(k * .37), Math.sin(k * .9) * r * .7 * Math.cos(k * .53)], q0 = f(a); a += dt * 1.6; line(c, ...q0, ...f(a)); } } };
  } };

const jelly = { id: 'jelly', name: 'Bouncy Shapes', how: 'Tap to drop one. Fling them about. Shake them up with the arrow keys.', icon: svg('<rect x="5" y="24" width="18" height="18" rx="6" fill="#3f9fdc"/><circle cx="33" cy="32" r="10" fill="#ff5fa8"/><path d="M24 4l3 7 7 .6-5 4.600 1.600 7L24 19.500 17.400 23.200l1.600-7-5-4.600 7-.6z" fill="#f3ae22"/>'),
  make(w, hh) {
    let B = [], held = null, W = w, H = hh, px = 0, py = 0, t = 0; const add = (x, y) => { if (B.length > 90) B.shift(); B.push({ x, y, vx: rnd(-80, 80), vy: 0, r: rnd(20, 48), h: rnd(0, 360), k: pick(['dot', 'star', 'heart', 'square', 'button']), a: rnd(0, 6), va: rnd(-2, 2), q: 0 }); }; for (let i = 0; i < 16; i++) add(rnd(60, W - 60), rnd(-H, 60));
    const press = (e) => { const d = { left: [-500, -200], right: [500, -200], up: [0, -800], down: [0, 600] }[e.detail]; if (d) for (const b of B) { b.vx += d[0] * rnd(.6, 1.2); b.vy += d[1] * rnd(.6, 1.2); } }; if (jelly.off) removeEventListener('press', jelly.off); addEventListener('press', jelly.off = press);
    return { size(a, b) { W = a; H = b; }, down(x, y) { held = B.findLast((b) => Math.hypot(b.x - x, b.y - y) < b.r + 6) ?? null; px = x; py = y; if (!held) { add(x, y); ting(B.length); } }, move(x, y) { px = x; py = y; }, up() { held = null; },
      draw(c, _, __, dt) { t += dt; const F = H - 118, g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, `hsl(${t * 8 % 360} 60% 32%)`); g.addColorStop(1, `hsl(${(t * 8 + 70) % 360} 65% 52%)`); c.fillStyle = g; c.fillRect(0, 0, W, H); if (held) { held.vx = (px - held.x) * 14; held.vy = (py - held.y) * 14; }
        for (let s = 0; s < 3; s++) { const d = dt / 3; for (const b of B) { if (b !== held) b.vy += 1100 * d; b.x += b.vx * d; b.y += b.vy * d; b.a += b.va * d; const bump = (v) => { if (v > 160) { b.q = Math.min(1, v / 900); if (v > 300 && Math.random() < .5) ting(Math.floor(b.x / W * 10), { vol: Math.min(.06, v / 14000), len: .15 }); } }; if (b.y > F - b.r) { b.y = F - b.r; bump(b.vy); b.vy *= -.72; b.vx *= .985; b.va = b.vx / b.r * .6; } if (b.x < b.r) { b.x = b.r; bump(-b.vx); b.vx = Math.abs(b.vx) * .8; } if (b.x > W - b.r) { b.x = W - b.r; bump(b.vx); b.vx = -Math.abs(b.vx) * .8; } }
          for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) { const p = B[i], q = B[j], dx = q.x - p.x, dy = q.y - p.y, l = Math.hypot(dx, dy) || 1, o = (p.r + q.r) * .94 - l; if (o <= 0) continue; const nx = dx / l, ny = dy / l; p.x -= nx * o / 2; p.y -= ny * o / 2; q.x += nx * o / 2; q.y += ny * o / 2; const v = (p.vx - q.vx) * nx + (p.vy - q.vy) * ny; if (v > 0) { const k = v * .86; p.vx -= nx * k; p.vy -= ny * k; q.vx += nx * k; q.vy += ny * k; if (v > 200) p.q = q.q = Math.min(1, v / 900); } } }
        c.fillStyle = '#0a083033'; c.fillRect(0, F, W, H); for (const b of B) { b.q *= .9; const wob = Math.sin(t * 30) * b.q * .25; c.save(); c.translate(b.x, b.y); c.scale(1 + wob, 1 - wob); c.save(); c.rotate(b.a); c.fillStyle = HUE(b.h); shape(c, b.k, b.r); c.fillStyle = '#ffffff50'; c.beginPath(); c.ellipse(-b.r * .3, -b.r * .35, b.r * .24, b.r * .13, -.6, 0, 7); c.fill(); c.restore(); c.fillStyle = '#1d2350'; for (const s of [-1, 1]) { c.beginPath(); c.ellipse(s * b.r * .25, 0, b.r * .085, b.r * (b.q > .3 ? .03 : .12), 0, 0, 7); c.fill(); } c.strokeStyle = '#1d2350'; c.lineWidth = b.r * .07; c.beginPath(); if (b.q > .3 || b === held) { c.ellipse(0, b.r * .28, b.r * .1, b.r * .13, 0, 0, 7); c.fill(); } else { c.arc(0, b.r * .14, b.r * .18, .3, 2.84); c.stroke(); } c.restore(); } } };
  } };

const wrap = { id: 'bubble-wrap', name: 'Bubble Wrap', how: 'Pop, pop, pop. It never runs out.', icon: svg('<g fill="#9fe3ff" stroke="#3f9fdc" stroke-width="2.500"><circle cx="13" cy="13" r="8"/><circle cx="35" cy="13" r="8"/><circle cx="24" cy="31" r="8"/><circle cx="5" cy="33" r="0"/></g><path d="M6 40l6-6M36 34l6 6M42 30l3-4" stroke="#ff5fa8" stroke-width="3" stroke-linecap="round"/>'),
  make(w, hh) {
    let W = w, H = hh, R = 34, bubs = [], t = 0, n = 0; const lay = () => { R = clamp(W / 26, 24, 40); bubs = []; const dx = R * 2.15, dy = R * 1.88; for (let r = 0; r * dy < H - 90; r++) for (let c = -1; c * dx < W + R; c++) bubs.push({ x: c * dx + (r % 2 ? dx / 2 : 0) + R, y: r * dy + R + 8, pop: 0, s: 1 }); }; lay(); const hit = (x, y) => { for (const b of bubs) if (!b.pop && Math.hypot(b.x - x, b.y - y) < R) { b.pop = 1; b.s = 1.3; b.back = rnd(7, 12); n++; sfx('pop'); beep(rnd(150, 220), .05, { vol: .1 }); if (n % 25 === 0) [0, 2, 4, 5].forEach((k, i) => ting(k, { at: i * .07 })); } };
    return { size(a, b) { W = a; H = b; lay(); }, down: hit, move: hit, draw(c, _, __, dt) { t += dt; const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#ff9ad0'); g.addColorStop(1, '#7ab8ff'); c.fillStyle = g; c.fillRect(0, 0, W, H); for (const b of bubs) { if (b.pop && (b.back -= dt) < 0) { b.pop = 0; b.s = .2; } b.s += ((b.pop ? .9 : 1) - b.s) * Math.min(1, dt * 12); c.save(); c.translate(b.x, b.y); c.scale(b.s, b.s); if (b.pop) { c.strokeStyle = '#ffffff70'; c.lineWidth = 2; c.beginPath(); c.arc(0, 0, R * .8, 0, 7); c.stroke(); c.beginPath(); for (let i = 0; i < 5; i++) { const a = i * 1.257 + b.x; c.moveTo(0, 0); c.lineTo(Math.cos(a) * R * .62, Math.sin(a) * R * .62); } c.stroke(); } else { const q = c.createRadialGradient(-R * .3, -R * .35, R * .05, 0, 0, R * .92); q.addColorStop(0, '#ffffff'); q.addColorStop(.25, '#ffffff99'); q.addColorStop(.8, `hsla(${(b.x + b.y + t * 60) % 360} 90% 80% / .35)`); q.addColorStop(1, '#ffffffb0'); c.fillStyle = q; c.beginPath(); c.arc(0, 0, R * .9, 0, 7); c.fill(); } c.restore(); } } };
  } };

const pond = { id: 'pond', name: 'Fish Pond', how: 'Tap to drop food. The fish come hurrying.', icon: svg('<path d="M4 26c8-14 24-14 32 0-8 14-24 14-32 0z" fill="#ff8a3a"/><path d="M34 26l11-9v18z" fill="#ff8a3a"/><circle cx="13" cy="23" r="2.500" fill="#1d2350"/><path d="M4 42q5-4 10 0t10 0 10 0 10 0" stroke="#3f9fdc" stroke-width="3.500" fill="none" stroke-linecap="round"/>'),
  make(w, hh) {
    let W = w, H = hh, rings = [], food = [], t = 0; const fish = Array.from({ length: 18 }, () => ({ x: rnd(0, w), y: rnd(0, hh), a: rnd(0, 6), v: 40, s: rnd(.6, 1.5), c: pick([['#ff8a3a', '#fff'], ['#fff', '#ff5f4b'], ['#ffd23a', '#ff8a3a'], ['#2b2b45', '#ffd66b'], ['#ff9ad0', '#fff']]), w: rnd(0, 6), tail: 0 })), lily = Array.from({ length: 7 }, () => [rnd(.05, .95), rnd(.08, .78), rnd(34, 64), rnd(0, 6)]);
    const drop = (x, y) => { food.push({ x, y, l: 14 }); if (food.length > 30) food.shift(); rings.push({ x, y, r: 2 }); ting(Math.floor(y / H * 10), { slide: 200 }); }; let lx = 0, ly = 0;
    return { size(a, b) { W = a; H = b; }, down(x, y) { lx = x; ly = y; drop(x, y); }, move(x, y) { if (Math.hypot(x - lx, y - ly) > 60) { lx = x; ly = y; drop(x, y); } },
      draw(c, _, __, dt) { t += dt; const g = c.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, W * .7); g.addColorStop(0, '#2fa3a8'); g.addColorStop(1, '#0d4f6e'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.strokeStyle = '#ffffff16'; c.lineWidth = 3; for (let i = 0; i < 16; i++) { c.beginPath(); for (let x = 0; x <= W; x += 30) c.lineTo(x, i * H / 15 + Math.sin(x * .013 + t + i * 1.4) * 12 + Math.sin(x * .031 - t * 1.3) * 5); c.stroke(); }
        for (const f of fish) { let best = null, bd = 420; for (const q of food) { const d = Math.hypot(q.x - f.x, q.y - f.y); if (d < bd) { bd = d; best = q; } } const want = best ? Math.atan2(best.y - f.y, best.x - f.x) : f.a + Math.sin(t * .7 + f.w) * .7 + (f.x < 60 || f.x > W - 60 || f.y < 60 || f.y > H - 140 ? Math.atan2(Math.sin(Math.atan2(H / 2 - f.y, W / 2 - f.x) - f.a), Math.cos(Math.atan2(H / 2 - f.y, W / 2 - f.x) - f.a)) : 0), d = Math.atan2(Math.sin(want - f.a), Math.cos(want - f.a)); f.a += clamp(d, -3.4 * dt, 3.4 * dt); f.v += ((best ? 210 : 46) - f.v) * dt * 2.4; f.x += Math.cos(f.a) * f.v * dt; f.y += Math.sin(f.a) * f.v * dt; f.tail += f.v * dt * .13; if (best && bd < 18) { food.splice(food.indexOf(best), 1); rings.push({ x: f.x, y: f.y, r: 4 }); f.s = Math.min(2.2, f.s * 1.05); sfx('bubble'); }
          for (const sh of [1, 0]) { c.save(); c.translate(f.x + sh * 7, f.y + sh * 11); c.rotate(f.a); c.scale(f.s, f.s); const k = Math.sin(f.tail) * .5; c.fillStyle = sh ? '#0003' : f.c[0]; c.beginPath(); c.moveTo(26, 0); c.quadraticCurveTo(12, -13, -16, -2 + k * 6); c.quadraticCurveTo(-26, -14 + k * 22, -40, -11 + k * 26); c.quadraticCurveTo(-32, k * 16, -40, 11 + k * 26); c.quadraticCurveTo(-26, 12 + k * 22, -16, 2 + k * 6); c.quadraticCurveTo(12, 13, 26, 0); c.fill(); if (!sh) { c.fillStyle = f.c[1]; c.beginPath(); c.ellipse(4, -3, 7, 4, .3, 0, 7); c.ellipse(-9, 3, 5, 3, 0, 0, 7); c.fill(); c.fillStyle = f.c[0]; for (const m of [-1, 1]) { c.beginPath(); c.ellipse(6, m * 11, 8, 3.4, m * (.8 + k * .5), 0, 7); c.fill(); c.fillStyle = '#1d2350'; c.beginPath(); c.arc(18, m * 4.4, 1.9, 0, 7); c.fill(); c.fillStyle = f.c[0]; } } c.restore(); } }
        for (const q of food) { q.l -= dt; c.fillStyle = '#f6d9a0'; c.beginPath(); c.arc(q.x + Math.sin(t * 2 + q.x) * 2, q.y, 5, 0, 7); c.fill(); } food = food.filter((q) => q.l > 0); for (const r of rings) { r.r += dt * 80; c.strokeStyle = `rgba(255,255,255,${clamp(1 - r.r / 130, 0, 1) * .7})`; c.lineWidth = 3; for (const k of [1, .6]) { c.beginPath(); c.arc(r.x, r.y, r.r * k, 0, 7); c.stroke(); } } rings = rings.filter((r) => r.r < 130);
        for (const [x, y, r, a] of lily) { c.save(); c.translate(x * W + Math.sin(t * .4 + a) * 7, y * H + Math.cos(t * .5 + a) * 5); c.rotate(a + Math.sin(t * .3 + a) * .1); c.fillStyle = '#0003'; c.beginPath(); c.arc(6, 9, r, .3, 6.1); c.lineTo(6, 9); c.fill(); c.fillStyle = '#3f9b57'; c.beginPath(); c.arc(0, 0, r, .3, 6.1); c.lineTo(0, 0); c.fill(); c.strokeStyle = '#6cc27f'; c.lineWidth = 2; for (let i = 1; i < 8; i++) { c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(i * .75) * r * .85, Math.sin(i * .75) * r * .85); c.stroke(); } if (r > 50) for (let i = 0; i < 7; i++) { c.save(); c.rotate(i * .9); c.fillStyle = i % 2 ? '#ffd3e6' : '#ff9ad0'; c.beginPath(); c.ellipse(11, 0, 13, 6, 0, 0, 7); c.fill(); c.restore(); } c.restore(); } } };
  } };

const spiro = { id: 'spirals', name: 'Spiral Machine', how: 'Hold and drag: near the middle, or far away, makes a different flower.', icon: svg('<g fill="none" stroke-width="2.500"><ellipse cx="24" cy="24" rx="20" ry="8" stroke="#dc3f38"/><ellipse cx="24" cy="24" rx="20" ry="8" stroke="#3f9fdc" transform="rotate(45 24 24)"/><ellipse cx="24" cy="24" rx="20" ry="8" stroke="#2fb98a" transform="rotate(90 24 24)"/><ellipse cx="24" cy="24" rx="20" ry="8" stroke="#f3ae22" transform="rotate(135 24 24)"/></g>'),
  make(w, hh, c0) {
    let W = w, H = hh, a = 0, r = .38, d = .8, old = null, n = 0, laps = 0, speed = 1; const paper = (c) => { c.fillStyle = '#fffdf6'; c.fillRect(0, 0, W, H); c.strokeStyle = '#dfe6f5'; c.lineWidth = 1; for (let x = 0; x < W; x += 28) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); } for (let y = 0; y < H; y += 28) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } }; paper(c0); const set = (x, y) => { const R = Math.min(W, H - 120) * .46, k = clamp(Math.hypot(x - W / 2, y - (H - 100) / 2) / R, .08, .95); r = Math.round((.12 + k * .7) * 41) / 41; d = .5 + ((Math.atan2(y - H / 2, x - W / 2) + Math.PI) / 6.283) * .9; old = null; laps = 0; ting(Math.floor(k * 10)); };
    let C; return { size(x, y) { W = x; H = y; paper(c0); old = null; }, down(x, y) { set(x, y); speed = 4; }, move(x, y) { set(x, y); }, up() { speed = 1.6; }, draw(c, _, __, dt) { C = c; const R = Math.min(W, H - 120) * .46, cx = W / 2, cy = (H - 100) / 2; for (let i = 0; i < 22 * speed; i++) { a += .035; n += .12; laps += .035; const q = R * r, k = (R - q) / q, x = cx + (R - q) * Math.cos(a) + d * q * Math.cos(k * a), y = cy + (R - q) * Math.sin(a) - d * q * Math.sin(k * a); if (old) { c.strokeStyle = HUE(n, 52); c.lineWidth = 2.2; c.beginPath(); c.moveTo(...old); c.lineTo(x, y); c.stroke(); } old = [x, y]; } if (laps > 41 * 6.283 * .5) { laps = 0; old = null; r = Math.round(rnd(.15, .8) * 41) / 41; d = rnd(.4, 1.3); C.fillStyle = 'rgba(255,253,246,.55)'; C.fillRect(0, 0, W, H); } void dt; } };
  } };
Object.assign(jelly, { cat: 'spin' });
Object.assign(slime, { cat: 'squish' });
Object.assign(noisy, { cat: 'music' });
Object.assign(fireworks, { cat: 'magic' });
Object.assign(choir, { cat: 'music' });
Object.assign(kaleido, { cat: 'magic' });
Object.assign(planes, { cat: 'spin' });
Object.assign(lava, { cat: 'squish' });
Object.assign(pond, { cat: 'fun' });
Object.assign(globe, { cat: 'magic' });
Object.assign(wrap, { cat: 'fun' });
Object.assign(starlings, { cat: 'fun' });
Object.assign(spiro, { cat: 'spin' });
Object.assign(swirls, { cat: 'squish' });

export const SHELVES = [
  ['all', 'All'],
  ['squish', 'Squish & Art'],
  ['music', 'Music & Boing'],
  ['magic', 'Light & Magic'],
  ['spin', 'Spin & Physics'],
  ['fun', 'Critters & Fun'],
];

export const TOYS = [
  jelly, slime, noisy, fireworks, choir, kaleido, planes, lava, pond, globe, wrap, starlings, spiro, swirls,
  newtonsCradle, dominoChain, pendulumWave, pinwheel, confettiCannon, marbleRun, pendulumPaint,
  windChimes, rainstick, musicBox, rubberHarp, jackInBox, crystalGlasses, kalimba,
  plasmaGlobe, auroraLamp, glowPegs, prismBeams, fireflyJar, neonTrails, magneticSand,
  zenSand, spinArt, etchPad, sequinFlip, balloonPump, cloudSculptor, stampEyes,
];
