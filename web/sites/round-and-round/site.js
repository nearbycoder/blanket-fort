import { h, $, ready, stage, drag, button, keep, open, save, api, audio, sound, toast, modal, oops, rnd, pick, clamp, calm, beforeSleep, sure } from '/shared/fort.js';
import { sfx, level } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { PALETTES, BRUSHES, PRESETS, paint, sheet, surprise, tune } from './glow.js';
import { PAPERS, PUNCHES, TEMPLATES, wedgePath, cutPath, wedge, drawFlake, flakeImage, folds, surpriseFlake } from './snow.js';
await ready;
const TAU = Math.PI * 2, main = $('#main'), sky = h('div', { id: 'sky' }), room = h('div', { class: 'room' }), bowl = h('div', { class: 'bowl' }), fx = sparks(), COUNTS = [2, 3, 4, 5, 6, 8, 10, 12, 14, 16, 18, 20, 24];
main.append(sky, room);
let mode = 'glow', show = false, t = 0, cx = 0, cy = 0, R = 200, W = 0, H = 0;
let art = { strokes: [], n: 12, m: true, pal: 0 }, brush = 'glow', col = 0, size = 1, now = null, redo = [], made = { id: null, title: '', shared: false }, art0 = sheet(1300), live = sheet(1300);
let flake = { n: 6, paper: 0, cuts: [] }, punch = 'snip', snip = null, wed = null, whole = null, opening = -1, bitsOff = [], fmade = { id: null, title: '', shared: false }, falling = [], fredo = [];
const old = await save.get('draft'), window_ = await save.get('window', []); // the last few flakes this child kept, still falling outside

// ---------- a little glass music box
let bus = null; const out = () => { const a = audio(); if (!bus) { bus = a.createGain(); const d = a.createDelay(), f = a.createGain(), k = a.createDynamicsCompressor(); d.delayTime.value = .27; f.gain.value = .33; bus.connect(k); bus.connect(d); d.connect(f); f.connect(d); f.connect(k); k.connect(a.destination); } bus.gain.value = level.sfx * .8; return bus; };
const SCALE = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21], hz = (i) => 261.63 * 2 ** (SCALE[clamp(i, 0, 9)] / 12);
function ping(f, vol = .12, at = 0, kind = 'glow') { if (navigator.userActivation?.hasBeenActive === false || !level.sfx) return; const a = audio(), w = a.currentTime + at, len = kind === 'ribbon' || kind === 'rainbow' ? 1.500 : .9; for (const [m, v, ty] of kind === 'petals' ? [[1, 1, 'triangle'], [2, .3, 'sine']] : kind === 'lace' ? [[1, .7, 'sine'], [1.005, .7, 'triangle'], [3, .12, 'sine']] : [[1, 1, 'sine'], [2.76, .22, 'sine'], [5.4, .06, 'sine']]) { const o = a.createOscillator(), g = a.createGain(); o.type = ty; o.frequency.value = f * m; g.gain.setValueAtTime(.0001, w); g.gain.linearRampToValueAtTime(vol * v, w + .006); g.gain.exponentialRampToValueAtTime(.0001, w + len / Math.sqrt(m)); o.connect(g).connect(out()); o.start(w); o.stop(w + len + .05); } }

// ---------- remembering
const draft = () => { clearTimeout(draft.t); draft.t = setTimeout(putDraft, 900); }, putDraft = () => save.set('draft', { mode, art, flake, made, fmade }); beforeSleep(putDraft); addEventListener('pagehide', () => { if (draft.t) putDraft(); });
const redraw = () => { art0.wipe(); for (const s of art.strokes) paint(art0.c, s); }, recut = () => { wed = wedge(flake); whole = flakeImage(flake); };
const gone = { glow: null, snow: null }; // the last picture wiped away, so undo can bring it back
function undo() { const a = mode === 'glow' ? art.strokes : flake.cuts, r = mode === 'glow' ? redo : fredo; if (!a.length && gone[mode]) { a.push(...gone[mode].splice(0)); gone[mode] = null; sfx('undo'); mode === 'glow' ? redraw() : recut(); return draft(); } if (!a.length) return toast('Nothing to undo yet.'); r.push(a.pop()); sfx('undo'); mode === 'glow' ? redraw() : recut(); draft(); }
const again = () => { const a = mode === 'glow' ? art.strokes : flake.cuts, r = mode === 'glow' ? redo : fredo; if (!r.length) return; a.push(r.pop()); sfx('pop'); mode === 'glow' ? redraw() : recut(); draft(); };

// ---------- blooming: the strokes become layers that turn, breathe and play
let layers = [], song = null, bloom0 = 0, step = 0, nextAt = 0, lit = [], spin = 0, thump = 0;
function start() {
  if (mode === 'snow') return snowfall(); if (!art.strokes.length) { surpriseMe(); } song = tune(art.strokes); if (!song) return; const n = Math.min(6, art.strokes.length), per = art.strokes.length / n; layers = Array.from({ length: n }, () => sheet(900));
  art.strokes.forEach((s, i) => { const k = Math.min(n - 1, Math.floor(i / per)); if (s.b === 'rub') for (let j = 0; j <= k; j++) paint(layers[j].c, s); else paint(layers[k].c, s); });
  show = true; bloom0 = t; step = 0; lit = []; nextAt = audio().currentTime + .7; sfx('magic'); tools();
}
function tick() { const a = audio(); if (nextAt < a.currentTime - .5) nextAt = a.currentTime + .05; while (nextAt < a.currentTime + .12) { const bar = Math.floor(step / 16), back = song.mirrored && bar % 2, s = back ? 15 - step % 16 : step % 16, w = Math.max(0, nextAt - a.currentTime), up = [0, 0, 1, 0][bar % 4]; for (const i of song.steps[s]) ping(hz(i) * (up ? 1.5 : 1), .15, w, song.brush); if (step % 8 === 0) ping(hz(0) / 2 * [1, .84, .667, .75][bar % 4] * (step % 16 ? 1.5 : 1), .2, w, 'petals'); if (step % 4 === 2) ping(2093, .02, w); lit.push({ at: t + w, s, notes: song.steps[s], done: false }); step++; nextAt += 60 / 104 / 4 * (step % 2 ? 1.12 : .88) * 1.35; } }
function stop() { show = false; layers = []; falling = []; opening = -1; tools(); }
function snowfall() { if (!flake.cuts.length) flake = surpriseFlake(rnd, pick); recut(); show = true; const small = [sprite(whole, 220), ...window_.slice(0, 4).map((f) => sprite(flakeImage(f, 240), 220))]; falling = Array.from({ length: calm ? 16 : 54 }, (_, i) => ({ x: rnd(0, 1), y: rnd(-1.2, 1), r: rnd(16, 74), a: rnd(0, 6), s: rnd(-.8, .8), w: rnd(0, 6), img: small[i % 3 === 0 ? i % small.length : 0], vx: 0, rung: false })); sfx('twinkle'); tools(); }
const sprite = (cv, s) => { const q = h('canvas', { width: s, height: s }); q.getContext('2d').drawImage(cv, 0, 0, s, s); return q; };

// ---------- the picture on the screen
let bg = null, winter = null; const card_ = (w, hh) => { const cv = h('canvas', { width: Math.max(1, Math.round(w)), height: Math.max(1, Math.round(hh)) }); return [cv, cv.getContext('2d')]; };
function night(w, hh) { const [cv, c] = card_(w, hh), g = c.createRadialGradient(w / 2, hh * .45, 20, w / 2, hh * .5, Math.max(w, hh) * .75); g.addColorStop(0, '#3a1684'); g.addColorStop(.5, '#1e0b56'); g.addColorStop(1, '#0c0426'); c.fillStyle = g; c.fillRect(0, 0, w, hh); for (const [x, y, k, q] of [[.14, .24, .3, '#ff5fb022'], [.86, .7, .36, '#38c6ff1f'], [.8, .16, .24, '#ffe25f14']]) { const e = c.createRadialGradient(x * w, y * hh, 0, x * w, y * hh, k * w); e.addColorStop(0, q); e.addColorStop(1, q.slice(0, 7) + '00'); c.fillStyle = e; c.fillRect(0, 0, w, hh); } return cv; }
function frost(w, hh) { // a snowy hill at night, with one warm window
  const [cv, c] = card_(w, hh), g = c.createLinearGradient(0, 0, 0, hh); g.addColorStop(0, '#0f1c56'); g.addColorStop(.6, '#33529f'); g.addColorStop(1, '#7ea6de'); c.fillStyle = g; c.fillRect(0, 0, w, hh); for (let i = 0; i < 3; i++) { const e = c.createLinearGradient(0, hh * .05, 0, hh * .5); e.addColorStop(0, '#6bffd000'); e.addColorStop(.6, ['#6bffd02e', '#8fb4ff2e', '#d38bff26'][i]); e.addColorStop(1, '#6bffd000'); c.fillStyle = e; c.beginPath(); for (let x = 0; x <= w; x += 16) c.lineTo(x, hh * (.12 + i * .06) + Math.sin(x * .006 + i * 2) * 30); for (let x = w; x >= 0; x -= 16) c.lineTo(x, hh * (.4 + i * .05) + Math.sin(x * .008 + i) * 24); c.fill(); }
  const hill = (y, a, f, p) => { c.fillStyle = f; c.beginPath(); c.moveTo(0, hh); for (let x = 0; x <= w + 20; x += 20) c.lineTo(x, hh - y - Math.sin(x * .005 + p) * a); c.lineTo(w + 20, hh); c.fill(); }, pine = (x, y, s, f) => { c.fillStyle = f; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(x, y - s * (1 - i * .24)); c.lineTo(x + s * (.2 + i * .08), y - s * (.55 - i * .22)); c.lineTo(x - s * (.2 + i * .08), y - s * (.55 - i * .22)); c.fill(); } c.fillStyle = '#ffffffb0'; c.beginPath(); c.moveTo(x, y - s); c.lineTo(x + s * .1, y - s * .78); c.lineTo(x - s * .1, y - s * .78); c.fill(); };
  hill(150, 34, '#5478c0', 2); for (let i = 0; i < w / 46; i++) pine(i * 46 + (i * 37 % 23), hh - 128 - Math.sin(i * 46 * .005 + 2) * 34, 58 + i * 29 % 34, '#2a4a8e'); hill(96, 26, '#b4cdf2', .4); const x = w * .87, y = hh - 104; c.fillStyle = '#4a3568'; c.fillRect(x - 34, y - 34, 68, 44); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(x - 46, y - 30); c.lineTo(x, y - 70); c.lineTo(x + 46, y - 30); c.fill(); const l = c.createRadialGradient(x, y - 12, 2, x, y - 12, 70); l.addColorStop(0, '#ffd66bcc'); l.addColorStop(1, '#ffd66b00'); c.fillStyle = l; c.fillRect(x - 70, y - 82, 140, 140); c.fillStyle = '#ffe9a0'; c.fillRect(x - 11, y - 22, 22, 20); hill(44, 16, '#e9f2ff', 3.4); return cv;
} const stars = Array.from({ length: 90 }, () => [Math.random(), Math.random(), rnd(.6, 2.2), rnd(0, 6)]);
let drift = window_.slice(0, 5).map((f) => sprite(flakeImage(f, 300), 160)), air = Array.from({ length: 16 }, (_, i) => ({ x: rnd(0, 1), y: rnd(0, 1), r: rnd(14, 40), a: rnd(0, 6), i }));
const fly = { x: 0, y: 0, tx: 0, ty: 0, look: 0 };
const place = () => { const r = bowl.getBoundingClientRect(), s = sky.getBoundingClientRect(); if (show) { cx = W / 2; cy = (H - 70) / 2; R = Math.min(W * .47, (H - 90) * .5); } else { cx = r.left - s.left + r.width / 2; cy = r.top - s.top + r.height / 2; R = Math.max(60, Math.min(r.width, r.height) / 2 - 6); } };
function firefly(c, x, y, s) { const f = Math.sin(t * 34) * .5 + .7; c.save(); c.translate(x, y); c.scale(s, s); c.rotate(Math.sin(t * 2) * .15); const g = c.createRadialGradient(0, 8, 2, 0, 8, 34); g.addColorStop(0, '#fff6a8cc'); g.addColorStop(1, '#ffe25f00'); c.fillStyle = g; c.fillRect(-34, -26, 68, 68); c.fillStyle = '#ffffffaa'; for (const k of [-1, 1]) { c.save(); c.scale(k, f); c.beginPath(); c.ellipse(13, -10, 12, 7, -.5, 0, 7); c.fill(); c.restore(); } c.fillStyle = '#ffe25f'; c.beginPath(); c.ellipse(0, 9, 9, 11, 0, 0, 7); c.fill(); c.fillStyle = '#5a3a9a'; c.beginPath(); c.arc(0, -3, 10, 0, 7); c.fill(); c.strokeStyle = '#5a3a9a'; c.lineWidth = 2; c.beginPath(); c.moveTo(-4, -11); c.quadraticCurveTo(-7, -19, -11, -18); c.moveTo(4, -11); c.quadraticCurveTo(7, -19, 11, -18); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.arc(-4, -4, 3.6, 0, 7); c.arc(4, -4, 3.6, 0, 7); c.fill(); c.fillStyle = '#14063a'; c.beginPath(); c.arc(-3.4, -3.5, 1.800, 0, 7); c.arc(4.6, -3.5, 1.800, 0, 7); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 1.300; c.beginPath(); c.arc(0, 0, 3, .3, 2.8); c.stroke(); c.restore(); }
const S = stage(sky, (c, w, hh, dt) => {
  t += dt; place(); c.drawImage(mode === 'glow' ? bg : winter, 0, 0, w, hh); for (const [x, y, r, a] of stars) { c.globalAlpha = .35 + .5 * Math.sin(t * 1.4 + a) ** 2; c.fillStyle = '#fff'; c.fillRect(x * w, y * hh * (mode === 'glow' ? 1 : .55), r, r); } c.globalAlpha = 1;
  mode === 'glow' ? glow(c, w, hh, dt) : snow(c, w, hh, dt); fx.draw(c, dt);
}, { resize: (w, hh) => { W = w; H = hh; bg = night(w, hh); winter = frost(w, hh); } });

function rim(c, n, turn) { // the wheel round the edge has one lamp for each mirror
  c.save(); c.translate(cx, cy); const g = c.createRadialGradient(0, 0, R * .1, 0, 0, R); g.addColorStop(0, '#0a0322'); g.addColorStop(.8, '#0f0530'); g.addColorStop(1, '#1f0d5a'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, R, 0, 7); c.fill(); c.strokeStyle = '#8a5bff'; c.lineWidth = 5; c.stroke(); c.strokeStyle = '#ffffff30'; c.lineWidth = 1.500; c.beginPath(); c.arc(0, 0, R - 7, 0, 7); c.stroke();
  c.rotate(turn); for (let i = 0; i < n; i++) { const a = i * TAU / n; c.fillStyle = PALETTES[art.pal][1][i % 6]; c.globalAlpha = .5 + .5 * Math.sin(t * 3 + i * 2) ** 2; c.beginPath(); c.arc(Math.cos(a) * R, Math.sin(a) * R, 5.5, 0, 7); c.fill(); } c.globalAlpha = 1; c.restore();
}
function glow(c, w, hh, dt) {
  const b = R * 2.1; if (show) { spin += dt * (calm ? 0 : .12); if (song) tick(); }
  rim(c, art.n, show ? spin : 0); c.save(); c.translate(cx, cy);
  if (!show) {
    if (!art.strokes.length && !now) { c.strokeStyle = '#ffffff'; c.globalAlpha = .13; c.lineWidth = 2; for (let i = 0; i < art.n; i++) { const a = i * TAU / art.n; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * R * .97, Math.sin(a) * R * .97); c.stroke(); } c.globalAlpha = .85; c.fillStyle = '#fff'; c.font = `400 ${clamp(R * .11, 20, 32)}px "Bagel Fat One"`; c.textAlign = 'center'; c.fillText('Paint here', 0, -R * .24); c.globalAlpha = 1; }
    if (now) { live.wipe(); if (now.b === 'rub') live.c.drawImage(art0.cv, -1050, -1050, 2100, 2100); paint(live.c, now); }
    c.globalCompositeOperation = 'lighter'; if (now?.b !== 'rub') c.drawImage(art0.cv, -b / 2, -b / 2, b, b); if (now) c.drawImage(live.cv, -b / 2, -b / 2, b, b);
  } else {
    c.globalCompositeOperation = 'lighter'; thump *= .92; layers.forEach((l, i) => { const u = clamp((t - bloom0 - i * .28) / .9, 0, 1), pop = u >= 1 ? 1 : 1 - Math.cos(u * 7.2) * Math.exp(-u * 4.2), k = pop * (1 + Math.sin(t * 1.3 + i * 1.1) * .035 + thump * .05 * (i % 2 ? 1 : -.4)); if (u <= 0) return; c.save(); c.rotate(calm ? 0 : (i % 2 ? -1 : 1) * (t - bloom0) * (.1 + i * .018) + (1 - Math.min(1, pop)) * 2); c.globalAlpha = .84 + .16 * Math.sin(t * 2 + i); c.drawImage(l.cv, -b / 2 * k, -b / 2 * k, b * k, b * k); c.restore(); });
    const wedgeA = TAU / art.n; for (const q of lit) { const age = t - q.at; if (age < 0) continue; const a = (q.s + .5) / 16 * wedgeA + spin; if (!q.done) { q.done = true; thump = Math.min(1, thump + q.notes.length * .3); if (q.notes.length) { fly.tx = cx + Math.cos(a) * R * (q.notes[0] + 1) / 10.500; fly.ty = cy + Math.sin(a) * R * (q.notes[0] + 1) / 10.500; } }
      const f = Math.max(0, 1 - age / .7); for (let i = 0; i < art.n; i++) { const A = art.m && i % 2 ? (i + 1) * wedgeA - (a - spin) + spin : i * wedgeA + a; for (const k of q.notes) { const r = R * (k + 1) / 10.500; c.globalAlpha = f * .9; c.fillStyle = PALETTES[art.pal][1][(k + i) % 6]; c.beginPath(); c.arc(Math.cos(A) * r, Math.sin(A) * r, 3 + f * 9, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(Math.cos(A) * r, Math.sin(A) * r, 1 + f * 4, 0, 7); c.fill(); } } } lit = lit.filter((q) => t - q.at < .7);
  }
  c.restore(); if (!show && !now) { fly.tx = cx + Math.cos(t * .5) * R * .96; fly.ty = cy + Math.sin(t * .5) * R * .96 + Math.sin(t * 3) * 6; } fly.x += (fly.tx - fly.x) * Math.min(1, dt * (now ? 14 : 5)); fly.y += (fly.ty - fly.y) * Math.min(1, dt * (now ? 14 : 5)); firefly(c, fly.x, fly.y - (now ? 26 : 0), clamp(R / 220, .8, 1.5));
}

// ---------- the snow room
const view = () => { const k = Math.min(R * 2 / 1040, 1); return { k, x: cx, y: cy + 1000 * k / 2 }; };
function snow(c, w, hh, dt) {
  for (const f of air) { f.y += dt * (.012 + f.r * .0008); f.x += Math.sin(t * .5 + f.i) * .0004; f.a += dt * .3; if (f.y > 1.1) { f.y = -.1; f.x = Math.random(); } c.save(); c.translate(f.x * w, f.y * hh); c.globalAlpha = .28; if (drift.length) { c.rotate(f.a); const r = f.r * 1.4; c.drawImage(drift[f.i % drift.length], -r, -r, r * 2, r * 2); } else { c.fillStyle = '#fff'; c.beginPath(); c.arc(0, 0, f.r * .16, 0, 7); c.fill(); } c.restore(); }
  if (falling.length) { for (const f of falling) { f.vx *= .97; const near = Math.hypot(f.x * w - ptr.x, f.y * hh - ptr.y); if (near < 110) { f.vx += Math.sign(f.x * w - ptr.x) * dt * 1.4; if (!f.rung) { f.rung = true; ping(hz(Math.round(9 - f.r / 9)), .1); } } else f.rung = false; f.y += dt * (.05 + f.r * .0016); f.x += (Math.sin(t * .8 + f.w) * .03 + f.vx) * dt; f.a += f.s * dt; if (f.y > 1.15) { f.y = -.15; f.x = Math.random(); } c.save(); c.translate(f.x * w, f.y * hh); c.rotate(f.a); c.scale(Math.cos(t * f.s + f.w) * .35 + .65, 1); c.drawImage(f.img, -f.r, -f.r, f.r * 2, f.r * 2); c.restore(); } }
  if (show || opening >= 0) { const last = folds(flake.n).length - 1; if (opening >= 0 && opening < last) { const was = Math.floor(opening); opening = Math.min(last, opening + dt / (calm ? .15 : .62)); if (Math.floor(opening) !== was) { sfx('page', { vol: .8 }); ping(hz(was * 2 + 1), .14); if (opening >= last) { sound.good(); fx.burst(cx, cy, { n: 40, colours: ['#fff', '#c9f2ff', '#ffe25f'], speed: 380, gravity: 60 }); } } }
    const r = R * (show ? .62 : .97), full = opening < 0 || opening >= last; c.save(); c.translate(cx, cy); if (full) c.rotate(calm ? 0 : t * .12); const k = full ? 1 + Math.sin(t * 1.500) * .015 : 1; c.scale(k, k); const g = c.createRadialGradient(0, 0, r * .2, 0, 0, r * 1.25); g.addColorStop(0, '#9fc8ff44'); g.addColorStop(1, '#9fc8ff00'); c.fillStyle = g; c.fillRect(-r * 1.3, -r * 1.3, r * 2.6, r * 2.6); if (full) c.drawImage(whole, -r, -r, r * 2, r * 2); else drawFlake(c, wed, flake.n, r, opening); c.restore(); return; }
  const v = view(); c.save(); c.translate(v.x, v.y); c.scale(v.k, v.k); c.save(); c.translate(26, 26); c.fillStyle = '#0006'; c.fill(wedgePath(flake.n)); c.restore(); const kk = 1000 / wed.height; c.translate(0, Math.sin(t * 1.200) * 5); for (let i = 3; i >= 1; i--) { c.save(); c.translate(i * 5, i * 6); c.globalAlpha = .5; c.drawImage(wed, -wed.width / 2 * kk, -1000, wed.width * kk, 1000); c.restore(); } c.drawImage(wed, -wed.width / 2 * kk, -1000, wed.width * kk, 1000);
  if (snip) { c.setLineDash([22, 16]); c.lineWidth = 8; c.strokeStyle = '#ff3f7a'; c.beginPath(); for (let i = 0; i < snip.length; i += 2) c.lineTo(snip[i], snip[i + 1]); c.stroke(); c.setLineDash([]); c.globalAlpha = .25; c.fillStyle = '#ff3f7a'; c.fill(); c.globalAlpha = 1; scissors(c, snip.at(-2), snip.at(-1), Math.atan2(snip.at(-1) - (snip.at(-9) ?? snip[1]), snip.at(-2) - (snip.at(-10) ?? snip[0] - 1))); }
  for (const b of bitsOff) { b.v += dt * 1500; b.y += b.v * dt; b.x += b.vx * dt; b.a += b.s * dt; c.save(); c.translate(b.x + b.ox, b.y + b.oy); c.rotate(b.a); c.translate(-b.ox, -b.oy); c.clip(b.p); c.fillStyle = PAPERS[flake.paper][1]; c.fill(wedgePath(flake.n)); c.restore(); } bitsOff = bitsOff.filter((b) => b.y < 2600); c.restore();
  if (!flake.cuts.length && !snip) { c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '400 22px "Bagel Fat One"'; c.fillText('Snip bits off the edges', cx, cy + R * 1.0 + 4 > hh ? hh - 8 : cy - R * .12); }
  const p = R * .3, px = Math.min(w - p - 12, cx + R * .98), py = cy - R + p + 6; if (whole && W > 560) { c.save(); c.translate(px, py); c.fillStyle = '#ffffff1c'; c.beginPath(); c.arc(0, 0, p + 8, 0, 7); c.fill(); c.rotate(t * .15); c.drawImage(whole, -p, -p, p * 2, p * 2); c.restore(); }
}
function scissors(c, x, y, a) { const o = .28 + Math.sin(t * 18) * .22; c.save(); c.translate(x, y); c.rotate(a + Math.PI); c.scale(1.5, 1.5); for (const k of [-1, 1]) { c.save(); c.rotate(k * o); c.fillStyle = '#e9eefc'; c.beginPath(); c.moveTo(-30, 0); c.lineTo(58, k * -9); c.lineTo(58, k * 7); c.closePath(); c.fill(); c.strokeStyle = '#ff5f7a'; c.lineWidth = 11; c.beginPath(); c.ellipse(82, k * 12, 25, 17, k * .3, 0, 7); c.stroke(); c.restore(); } c.fillStyle = '#6a7090'; c.beginPath(); c.arc(30, 0, 6, 0, 7); c.fill(); c.restore(); }

// ---------- fingers
const ptr = { x: -999, y: -999 }; addEventListener('pointermove', (e) => { const r = sky.getBoundingClientRect(); ptr.x = e.clientX - r.left; ptr.y = e.clientY - r.top; }, { passive: true });
let sang = 0; const sing = (x, y) => { if (t - sang < .1) return; sang = t; ping(hz(Math.round(Math.hypot(x, y) / 105)), .07, 0, brush); };
drag(S.canvas, {
  down(x, y) {
    if (show) { fx.burst(x, y, { n: 18, colours: PALETTES[art.pal][1] }); ping(hz(Math.floor(rnd(0, 10))), .15); return false; }
    if (mode === 'glow') { const u = (x - cx) / R * 1000, v = (y - cy) / R * 1000; if (Math.hypot(u, v) > 1120) return false; const C = PALETTES[art.pal][1]; now = { b: brush, c: [C[col], C[(col + 1) % 6]], w: [11, 20, 36][size], n: art.n, m: art.m && art.n % 2 === 0, p: [Math.round(u), Math.round(v)] }; fly.tx = x; fly.ty = y; sing(u, v); return; }
    if (opening >= 0) { fold(); return false; } const q = view(), u = (x - q.x) / q.k, v = (y - q.y) / q.k; if (punch !== 'snip') { const r = [34, 52, 76][size]; if (v > 30 || v < -1040) return false; cut({ k: punch, x: Math.round(u), y: Math.round(v), s: r, a: 0 }); return false; } snip = [Math.round(u), Math.round(v)];
  },
  move(x, y) {
    if (now) { let u = (x - cx) / R * 1000, v = (y - cy) / R * 1000; const d = Math.hypot(u, v); if (d > 985) { u *= 985 / d; v *= 985 / d; } const p = now.p; if (Math.hypot(u - p.at(-2), v - p.at(-1)) < 9) return; if (p.length < 1600) p.push(Math.round(u), Math.round(v)); fly.tx = x; fly.ty = y; sing(u, v); if (Math.random() < .12) fx.burst(x, y, { n: 1, colours: now.c, speed: 70, gravity: 40 }); }
    else if (snip) { const q = view(), u = (x - q.x) / q.k, v = (y - q.y) / q.k; if (Math.hypot(u - snip.at(-2), v - snip.at(-1)) > 10) { snip.push(Math.round(u), Math.round(v)); if (t - sang > .16) { sang = t; sfx('snip', { vol: .5 }); } } }
  },
  up() { if (now) { art.strokes.push(now); paint(art0.c, now); now = null; redo = []; if (art.strokes.length > 200) toast('That is a very full picture. Lovely.'); draft(); } else if (snip) { const p = snip; snip = null; if (p.length >= 6) cut({ p }); } },
});
function cut(q) { flake.cuts.push(q); fredo = []; recut(); const p = cutPath(q); let ox = q.x ?? 0, oy = q.y ?? 0; if (q.p) { for (let i = 0; i < q.p.length; i += 2) { ox += q.p[i]; oy += q.p[i + 1]; } ox /= q.p.length / 2; oy /= q.p.length / 2; } bitsOff.push({ p, ox, oy, x: 0, y: 0, v: -260, vx: rnd(-200, 200), s: rnd(-5, 5), a: 0 }); sfx(q.k ? 'stamp' : 'snip'); ping(hz(clamp(Math.round(-oy / 105), 0, 9)), .1); draft(); }
const fold = () => { opening = -1; sfx('page'); tools(); }, unfold = () => { if (!flake.cuts.length) return toast('Snip a few bits off first. Any bits.'); opening = 0; sfx('page'); tools(); };

// ---------- the trays
const icons = {}; for (const b of Object.keys(BRUSHES)) { const s = sheet(120); s.c.setTransform(.06, 0, 0, .06, 60, 60); const p = []; for (let i = 0; i <= 26; i++) p.push(-720 + i * 55, Math.round(Math.sin(i / 26 * 6.28) * -420)); if (b !== 'rub') paint(s.c, { b, c: ['#ff5fb0', '#5ff0ff'], w: 105, n: 1, m: false, p }); else { s.c.fillStyle = '#ff9ec4'; s.c.rotate(-.5); s.c.beginPath(); s.c.roundRect(-560, -330, 1120, 660, 150); s.c.fill(); s.c.fillStyle = '#fff'; s.c.beginPath(); s.c.roundRect(140, -330, 420, 660, 150); s.c.fill(); } icons[b] = s.cv; }
const PI = {
  snip: '<path d="M14 10l26 34M50 10L24 44" stroke="#dfe6ff" stroke-width="6" stroke-linecap="round"/><circle cx="18" cy="51" r="7.500" fill="none" stroke="#ff5f7a" stroke-width="6"/><circle cx="46" cy="51" r="7.500" fill="none" stroke="#ff5f7a" stroke-width="6"/>',
  dot: '<circle cx="32" cy="32" r="17" fill="#9fd8ff"/>',
  diamond: '<path d="M32 8l17 24-17 24-17-24z" fill="#9dffc8"/>',
  star: '<path d="M32 7l8 17 18 2-13 13 3 18-16-9-16 9 3-18L6 26l18-2z" fill="#ffe25f"/>',
  heart: '<path d="M32 56C2 36 10 8 32 22 54 8 62 36 32 56z" fill="#ff86b8"/>',
  tri: '<path d="M32 9l23 42H9z" fill="#ffbe6b"/>',
  moon: '<path d="M38 11a21 21 0 1 0 12 38 17 17 0 1 1-12-38z" fill="#ffe88a"/>',
  drop: '<path d="M32 8C48 28 50 54 32 54S16 28 32 8z" fill="#7ce4ff"/>',
  petal: '<path d="M32 8q20 24 0 48Q12 32 32 8z" fill="#ffa8d4"/>',
  hex: '<path d="M32 9l20 11.5v23L32 55 12 43.5v-23z" fill="#9ef6d4"/>',
  cross: '<path d="M24 10h16v14h14v16H40v14H24V40H10V24h14z" fill="#c4b0ff"/>',
  bell: '<path d="M32 10c12 0 15 16 19 32H13c4-16 7-32 19-32z" fill="#ffd66b"/><circle cx="32" cy="48" r="5" fill="#ffd66b"/>',
  tree: '<path d="M32 8l14 18h-7l14 18H37v10H27V44H11l14-18h-7z" fill="#7ef0a8"/>',
  clover: '<circle cx="32" cy="20" r="10" fill="#82f29c"/><circle cx="32" cy="44" r="10" fill="#82f29c"/><circle cx="20" cy="32" r="10" fill="#82f29c"/><circle cx="44" cy="32" r="10" fill="#82f29c"/>',
  bolt: '<path d="M36 7L14 35h15l-4 22 25-29H34z" fill="#ffe25f"/>',
};
const sizes = (r) => h('div', { class: 'sizes' }, [0, 1, 2].map((i) => h('button', { type: 'button', 'aria-label': ['Thin', 'Middling', 'Fat'][i], 'aria-pressed': String(size === i), onclick: () => { size = size === i ? (i + 1) % 3 : i; sfx('tick'); tools(); } }, h('i', { style: `width:${r[i]}px;height:${r[i]}px` }))));
const swap = (m) => { if (mode === m) return; mode = m; show = false; opening = m === 'snow' && flake.cuts.length ? 0 : -1; sfx('whoosh'); tools(); draft(); };
function pickPalette() {
  const d = modal('Pick a colour palette', h('div', { class: 'pal-grid' }, PALETTES.map(([name, cols], i) => h('button', {
    class: 'pal-card', type: 'button', 'aria-pressed': String(i === art.pal),
    onclick: () => { art.pal = i; sfx('shuffle'); tools(); draft(); d.close(); },
  }, h('span', { class: 'pal-swatches' }, cols.map((c) => h('i', { style: `background:${c}` }))), h('b', name)))));
}
function pickPreset() {
  if (mode === 'glow') {
    const d = modal('Symmetry presets', h('p', 'Tap a starter pattern to paint on top of, or bloom it right away.'), h('div', { class: 'preset-grid' }, PRESETS.map(([name, make]) => button(name, () => {
      const s = make(); art = { strokes: s.strokes, n: s.n, m: s.m, pal: s.pal }; redo = []; made = { id: null, title: '', shared: false }; redraw(); sfx('magic'); fx.burst(cx, cy, { n: 36, colours: PALETTES[s.pal][1], speed: 360, gravity: 0 }); tools(); draft(); d.close();
    }, { class: 'btn soft' }))));
  } else {
    const d = modal('Snowflake templates', h('p', 'Pick a folded pattern, then unfold it or snip a bit more!'), h('div', { class: 'preset-grid' }, TEMPLATES.map(([name, make]) => button(name, () => {
      flake = make(); fredo = []; fmade = { id: null, title: '', shared: false }; recut(); opening = 0; sfx('page'); tools(); draft(); d.close();
    }, { class: 'btn soft' }))));
  }
}
function tools() {
  room.classList.toggle('show', show); room.classList.toggle('snowy', mode === 'snow');
  const tabs = h('div', { class: 'tabs' }, h('button', { type: 'button', 'aria-pressed': String(mode === 'glow'), onclick: () => swap('glow') }, 'Glow'), h('button', { type: 'button', 'aria-pressed': String(mode === 'snow'), onclick: () => swap('snow') }, 'Paper snow'));
  let left, right, foot;
  if (mode === 'glow') {
    left = h('div', { class: 'side left' }, Object.entries(BRUSHES).map(([b, n]) => h('button', { class: 'tool', type: 'button', 'aria-pressed': String(b === brush), onclick: () => { brush = b; ping(hz(4), .1, 0, b); tools(); } }, cloneCanvas(icons[b]), n)));
    right = h('div', { class: 'side right' }, h('div', { class: 'dots' }, PALETTES[art.pal][1].map((c, i) => h('button', { class: 'dot', type: 'button', style: `--c:${c}`, 'aria-label': `Colour ${i + 1}`, 'aria-pressed': String(i === col), onclick: () => { col = i; ping(hz(i + 2), .1); if (brush === 'rub') brush = 'glow'; tools(); } }))),
      h('div', { class: 'pal-row' },
        h('button', { class: 'next pal', type: 'button', style: `--a:${PALETTES[art.pal][1][0]};--b:${PALETTES[art.pal][1][2]};--c:${PALETTES[art.pal][1][4]}`, 'aria-label': `Colours: ${PALETTES[art.pal][0]}. Next palette`, onclick: () => { art.pal = (art.pal + 1) % PALETTES.length; sfx('shuffle'); tools(); draft(); } }, h('i'), h('span', PALETTES[art.pal][0])),
        h('button', { class: 'next pal-all', type: 'button', 'aria-label': 'All colour palettes', title: 'All palettes', onclick: pickPalette }, 'All')),
      h('div', { class: 'dial' }, h('button', { type: 'button', 'aria-label': 'Fewer mirrors', onclick: () => turn(-1) }, '-'), h('b', art.n), h('button', { type: 'button', 'aria-label': 'More mirrors', onclick: () => turn(1) }, '+'), h('small', art.m && art.n % 2 === 0 ? 'mirrors' : 'turns')), art.n % 2 === 0 && h('button', { class: 'next', type: 'button', onclick: () => { art.m = !art.m; sfx('flip-card'); tools(); draft(); } }, art.m ? 'Mirror' : 'Pinwheel'), sizes([8, 16, 26]));
  } else {
    left = h('div', { class: 'side left' }, Object.entries(PUNCHES).map(([k, n]) => h('button', { class: 'tool', type: 'button', 'aria-pressed': String(k === punch), onclick: () => { punch = k; sfx(k === 'snip' ? 'snip' : 'stamp', { vol: .6 }); tools(); } }, h('span', { svg: `<svg viewBox="0 0 64 64">${PI[k]}</svg>` }), n)), punch !== 'snip' && sizes([10, 18, 27]));
    right = h('div', { class: 'side right' }, h('div', { class: 'papers' }, PAPERS.map(([n, a, b], i) => h('button', { type: 'button', 'aria-label': n, title: n, 'aria-pressed': String(i === flake.paper), style: `background-image:linear-gradient(135deg,${a} 55%,${b})`, onclick: () => { flake.paper = i; recut(); sfx('page'); tools(); draft(); } }))), h('div', { class: 'dial' }, h('button', { type: 'button', 'aria-label': 'Fewer points', onclick: () => points(-2) }, '-'), h('b', flake.n), h('button', { type: 'button', 'aria-label': 'More points', onclick: () => points(2) }, '+'), h('small', flake.n === 6 ? 'like real snow' : 'points')));
  }
  const more = [button('Undo', undo, { class: 'btn dim' }), button('Surprise me', surpriseMe, { class: 'btn dim' }), button(mode === 'glow' ? 'Presets' : 'Templates', pickPreset, { class: 'btn dim' })], keeps = [button('Keep', keepIt, { class: 'btn dim' })];
  if (show) foot = h('div', { class: 'foot' }, button(mode === 'glow' ? 'Back to painting' : 'Back to snipping', () => { sfx('close'); stop(); }), ...keeps, button('Another one', () => { surpriseMe(); start(); }, { class: 'btn dim' }));
  else if (mode === 'glow') foot = h('div', { class: 'foot' }, ...more, button('Make it bloom', start, { class: 'btn big' }), ...keeps, button('More', extras, { class: 'btn dim' }));
  else foot = h('div', { class: 'foot' }, ...more, opening >= 0 ? button('Let it snow', start, { class: 'btn big' }) : button('Unfold it', unfold, { class: 'btn big' }), opening >= 0 && button('Fold it up', fold, { class: 'btn dim' }), ...keeps, button('More', extras, { class: 'btn dim' }));
  const prevL = $('.left', room), atX = prevL?.scrollLeft, atY = prevL?.scrollTop, prevP = $('.papers', room), pX = prevP?.scrollLeft, pY = prevP?.scrollTop;
  room.replaceChildren(h('div', { class: 'top' }, h('h1', { 'aria-label': 'Round and Round' }, h('span', 'Round and Round')), tabs), left, bowl, right, foot);
  if (atX) left.scrollLeft = atX; if (atY) left.scrollTop = atY;
  const newP = $('.papers', room); if (newP) { if (pX) newP.scrollLeft = pX; if (pY) newP.scrollTop = pY; }
}
const cloneCanvas = (c) => { const q = h('canvas', { width: c.width, height: c.height }); q.getContext('2d').drawImage(c, 0, 0); return q; };
const turn = (d) => { art.n = COUNTS[clamp(COUNTS.indexOf(art.n) + d, 0, COUNTS.length - 1)]; sfx('clock-tick'); ping(hz(COUNTS.indexOf(art.n) % 10), .1); tools(); draft(); }, points = (d) => { flake.n = clamp(flake.n + d, 4, 12); recut(); sfx('page'); tools(); draft(); };
const IDEAS = [
  'Use only one colour, but every brush.',
  'Paint a peacock\'s tail. Start with long petals.',
  'Make a round window for a castle. Churches have them too, and they are called rose windows.',
  'In India people make rangoli on the ground outside their front door, with coloured powder, flowers or rice. Make one that says come in.',
  'Paint one tiny squiggle right at the edge, and look what the others do.',
  'Turn the mirrors down to 2 and paint a butterfly.',
  'Make a pizza. A very fancy one.',
  'David Brewster invented the kaleidoscope in 1816, with mirrors in a tube. Paint what he might have seen.',
  'Use the rubber to paint with darkness.',
  'Paint a jellyfish from underneath.',
  'Real snowflakes have six sides, because of the way water joins up when it freezes. Try six mirrors.',
  'Switch to Pinwheel and make something that looks as if it is already spinning.',
  'Draw a crown made entirely out of Diamonds and Stars.',
  'Use Vines and Leaves to weave a magical woodland wreath.',
  'Try the Aurora brush on Northern lights colours for a glowing arctic sky.',
  'Paint tiny Hearts in a ring, then put Flames bursting out behind them.',
  'Switch to 24 mirrors and draw just one straight line from the middle to the edge.',
  'Make a secret garden pond with Bubbles, Rings and Petals.',
  'Draw a swirling galaxy with Pinwheel mode and the Spirals brush.',
  'Use only Dots and Beads to make a cosy stitched cushion pattern.',
  'Try the Braid brush in a circle to make a glowing golden rope.',
  'Paint a fireworks finale using Confetti and Sparks on Galaxy Neon.',
  'Draw a sleepy moon ring using Moons and Stars on Starlight colours.',
  'Paint a giant glowing dandelion clock with Feathers radiating out.',
  'Try the Crystals brush on Ice Crystal colours to make a frozen jewel.',
  'Make a sunlit sunflower with Bonfire colours and thick Petals.',
  'Start from a preset, then erase tunnels through it with the Rubber!',
  'Draw a rainbow carousel using 10 turns in Pinwheel mode.',
  'Cut a 12-point paper snowflake on Starry indigo paper for a starry doily.',
  'Use only the Heart punch on Rose paper to make a valentine snowflake.',
  'Try the Pine punch along the middle of your paper wedge for a snowy forest.',
  'Make a 4-point snowflake with Clover punches like a patchwork quilt.',
  'Snip tiny jagged triangles all down both sides for frosty fern lace.',
  'Punch Bell shapes near the edge of Gold foil paper for winter chimes.',
  'Try a 10-point snowflake with Moon and Star punches on Midnight star paper.',
  'Paint just three slow circles at different sizes, then press Make it bloom to hear its song.',
];
function extras() {
  const d = modal('More', h('p', { style: 'font:400 1.25rem/1.35 var(--puffy)' }, pick(IDEAS)), h('div', { class: 'row' },
    button(mode === 'glow' ? 'Symmetry presets' : 'Snowflake templates', () => { d.close(); pickPreset(); }, { class: 'btn soft' }),
    mode === 'glow' && button('All 18 palettes', () => { d.close(); pickPalette(); }, { class: 'btn soft' }),
    button('Do that one again', () => { again(); }, { class: 'btn soft' }),
    button('Open one of mine', async () => { d.close(); const r = await open(mode === 'glow' ? 'mandala' : 'snowflake'); if (r) load(r, true); }, { class: 'btn soft' }),
    button('Start a fresh one', async () => { d.close(); const a = mode === 'glow' ? art.strokes : flake.cuts; if (a.length && a.length > 3 && !await sure('Start again?', 'This one goes away unless you kept it. Undo brings it back.', 'Fresh one')) return; fresh(); }, { class: 'btn soft' }),
  ));
}
function fresh() { if (mode === 'glow') { gone.glow = art.strokes; art = { ...art, strokes: [] }; redo = []; made = { id: null, title: '', shared: false }; redraw(); } else { gone.snow = flake.cuts; flake = { ...flake, cuts: [] }; fredo = []; fmade = { id: null, title: '', shared: false }; opening = -1; recut(); } sfx('whoosh'); tools(); draft(); }
function surpriseMe() { sfx('magic'); if (mode === 'glow') { const s = surprise(rnd, pick); art = { strokes: s.strokes, n: s.n, m: s.m ?? true, pal: s.pal }; redo = []; made = { id: null, title: '', shared: false }; redraw(); fx.burst(cx, cy, { n: 50, colours: PALETTES[s.pal][1], speed: 420, gravity: 0 }); } else { flake = surpriseFlake(rnd, pick); fredo = []; fmade = { id: null, title: '', shared: false }; recut(); if (!show) { opening = 0; } } tools(); draft(); }
function thumb() { const c = h('canvas', { width: 240, height: 240 }), x = c.getContext('2d'), g = x.createRadialGradient(120, 120, 10, 120, 120, 170); g.addColorStop(0, mode === 'glow' ? '#2a1168' : '#3f62b8'); g.addColorStop(1, mode === 'glow' ? '#0c0426' : '#16245c'); x.fillStyle = g; x.fillRect(0, 0, 240, 240); if (mode === 'glow') { x.globalCompositeOperation = 'lighter'; x.drawImage(art0.cv, 2, 2, 236, 236); } else x.drawImage(whole, 10, 10, 220, 220); return c.toDataURL('image/webp', .86); }
async function keepIt() {
  if (mode === 'glow') { if (!art.strokes.length) return toast('Paint something first. Anything at all.'); const r = await keep('mandala', { data: art, thumb: thumb(), ...made }); if (r) made = r; }
  else { if (!flake.cuts.length) return toast('Snip something first.'); const r = await keep('snowflake', { data: flake, thumb: thumb(), ...fmade }); if (r) { fmade = r; window_.unshift(structuredClone(flake)); window_.length = Math.min(5, window_.length); save.set('window', window_); drift = window_.map((f) => sprite(flakeImage(f, 300), 160)); toast('It is in your backpack, and falling past the window.'); } } draft();
}
function load(r) { const o = { id: r.mine === false ? null : r.id, title: r.title, shared: !!r.shared }; show = false; if (r.kind === 'snowflake') { mode = 'snow'; flake = r.data; fmade = o; fredo = []; recut(); opening = 0; } else { mode = 'glow'; art = r.data; made = o; redo = []; redraw(); } tools(); if (r.kind !== 'snowflake') start(); }
const fromHash = async () => { const id = /^#open\/(\d+)/.exec(location.hash)?.[1]; if (!id) return false; try { load(await api(`made/${id}`)); return true; } catch (e) { oops(e); return false; } }; addEventListener('hashchange', fromHash);
addEventListener('keydown', (e) => { if (/INPUT|TEXTAREA/.test(e.target.tagName)) return; if (e.key === 'z' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); undo(); } else if (e.key === 'Escape' && show) stop(); });
if (old) { mode = old.mode; art = old.art; flake = old.flake; made = old.made ?? made; fmade = old.fmade ?? fmade; } else { const s = surprise(rnd, pick); art = { strokes: s.strokes, n: s.n, m: s.m ?? true, pal: s.pal }; flake = surpriseFlake(rnd, pick); }
redraw(); recut(); tools(); if (mode === 'snow' && flake.cuts.length) opening = 0; tools(); fromHash();
