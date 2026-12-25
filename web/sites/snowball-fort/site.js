import { h, $, ready, stage, drag, keys, button, iconButton, save, keep, open, api, sound, score, toast, rnd, pick, clamp, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks, picture, stamp } from '/shared/scenery.js';
import { bunny } from '/shared/art.js';
import { LEVELS, CHAPTERS } from './levels.js';
import { fort, setUp, put, fling, split, tick, gotcha, HOME, PULL, KICK, WIDE, BALLS, S as CELL, DT } from './world.js';
import { tumble, box } from './tumble.js';
import { thing, paintView } from './art.js';

const me = await ready, who = picture(bunny(me?.bunny ?? { fluff: '#ffd6ea', ears: 'up' }), 200), fx = sparks();
let done = await save.get('done', {}), helper = await save.get('helper', true), n = 0, mode = 'map', W = fort(LEVELS[0]), balls = [], used = 0, robins = 0, made = null, mine = { id: null, title: '', shared: false };
let S, pull = null, aimAt = [-92, 40], t = 0, acc = 0, z = 1, cx = 0, cy = 0, slow = 0, won = 0, scene = null, sceneKey = '', trail = [], last = [], heads = [], robin = null, cheer = 0, hold = null, snow = [], thud = 0, tab = 0;
const chapterOf = (i) => Math.max(0, CHAPTERS.findIndex(([, a, b]) => i >= a && i < b));
const world = () => (made ? 2 : chapterOf(n)), stars = () => Object.values(done).reduce((a, d) => a + (d.s ?? 0) + (d.c ? 1 : 0), 0), topDone = () => Math.max(-1, ...Object.keys(done).map(Number));
const SWATCH = ['#7cc4f5', '#f7c873', '#f295a8', '#2a4a9e', '#48c6df', '#f4b982', '#8e6bd6', '#1e8a9c'];
const LAUGH = ['Ha ha!', 'Again!', 'My hat!', 'Oof, my bum', 'Wheee', 'Got me', 'Brrr-illiant', 'That tickled', 'I meant to do that'], CLANK = ['Clonk!', 'Beans!', 'Ding!', 'Tin-credible'];

// ---------- a go at a fort
const stand = () => { HOME[0] = S.w < 600 ? 262 : 118; }; // on a tall screen the catapult stands closer, so everything can be bigger
function begin(i) { stand(); n = i; made = null; balls = [...LEVELS[i].balls]; W = fort(LEVELS[i]); fresh(); }
function fresh() { mode = 'play'; used = robins = won = slow = 0; trail = []; last = []; heads = []; robin = null; pull = null; acc = 0; map.hidden = card.hidden = true; kit.hidden = true; tell(); low.replaceChildren(...[button('Start again', again, { class: 'btn soft' }), made && button('Back to building', () => build(), { class: 'btn' })].filter(Boolean)); }
function again() { sfx('shuffle'); if (made) { W = raise(made); balls = [...'nbt']; } else { W = fort(LEVELS[n]); balls = [...LEVELS[n].balls]; } fresh(); }
const tell = () => { hud.replaceChildren(h('div', made ? mine.title || 'My snow fort' : `${n + 1}. ${LEVELS[n].name}`, h('small', W.all ? `${W.got} of ${W.all} giggling` : 'Knock it all down')), h('div', { class: 'r' }, button('Helper', () => { helper = !helper; save.set('helper', helper); tell(); }, { title: 'A longer dotted line and bigger snowballs', 'aria-pressed': helper }), button('Forts', () => showMap()))); };
const flying = () => W.ball && !W.ball.gone && W.ball.age < 6 && !W.ball.hit && W.ball.flying, canThrow = () => mode === 'play' && !won && balls.length && !(flying() && W.ball.age < 1.4);
function letGo(dx, dy) {
  if (Math.hypot(dx, dy) < 22) return; const k = balls.shift(); fling(W, k, dx, dy, helper ? 1.25 : 1); used++; last = trail; trail = []; sfx('swoosh-in', { rate: k === 'b' ? .7 : 1.1 }); sfx('boing', { vol: .4, rate: 1.3 }); cheer = .7; tell();
}
function finish() {
  won = .01; slow = calm ? 0 : .9; sfx('sparkle'); setTimeout(() => {
    sound.win(); sfx('giggle'); if (made) { card.hidden = false; card.firstChild.replaceChildren(h('h1', 'All down!'), h('p', `Your own fort, flat as a pancake, in ${used} ${used === 1 ? 'throw' : 'throws'}.`), h('div', { class: 'row', style: 'justify-content:center' }, button('Again', again, { class: 'btn big' }), button('Back to building', () => build(), { class: 'btn soft' }))); return; }
    const s = Math.max(1, 3 - robins), c = used === 1 && LEVELS[n].balls.length > 1, old = done[n] ?? {}, more = s > (old.s ?? 0) || c && !old.c; done[n] = { s: Math.max(s, old.s ?? 0), c: old.c || c }; if (more) { save.set('done', done); score('snowball-fort', stars()); }
    card.hidden = false; card.firstChild.replaceChildren(h('div', { class: 'stars', 'aria-label': `${s} stars` }, '★'.repeat(s), h('s', '★'.repeat(3 - s))), h('h1', c ? 'In one throw!' : pick(['Timber!', 'What a splosh', 'Down it comes', 'Beautifully flat'])), h('p', c ? 'The snowmen are giving you the golden carrot. That hardly ever happens.' : robins ? `The snowmen would like you to do that again, please. Try it without the robin for three stars.` : pick(['The snowmen have asked if they can stay for tea.', 'Everybody laughed. One of them laughed his own nose off.', 'They are already building it up again.'])), h('div', { class: 'row', style: 'justify-content:center' }, n + 1 < LEVELS.length ? button('Next fort', () => begin(n + 1), { class: 'btn big' }) : button('All the forts', () => showMap(), { class: 'btn big' }), button('Again', again, { class: 'btn soft' })));
  }, calm ? 500 : 1500);
}

// ---------- what the snow says
function news() {
  for (const [k, a, b, f, x, y, v] of W.news) {
    if (k === 'smash') { sfx('twinkle', { rate: rnd(1.1, 1.5) }); fx.burst(a.x, a.y, { n: 22, colours: ['#fff', '#a8e8ff', '#5cc3ee'], shapes: ['square', 'star'], speed: 300, size: 5 }); }
    else if (k === 'got') { const tin = a.k === 'tin'; sfx(tin ? 'coin' : 'giggle', { rate: a.k === 'kid' ? 1.35 : rnd(.9, 1.15) }); sound.chime(W.got - 1); fx.burst(a.x, a.y - 10, { n: 18, colours: ['#fff', '#ffd66b', '#ff8fc4'], speed: 260 }); fx.words(a.x, a.y - 44 - W.got % 3 * 26, tin ? pick(CLANK) : pick(LAUGH), '#1d2350', 15 / Math.max(.6, Math.min(1, z * 1.3))); tell(); if (W.got >= W.all && !won) finish(); }
    else if (v > 90) {
      const pan = clamp(x / WIDE * 1.4 - .7, -1, 1), loud = clamp(f / 900, .08, .7), has = (q) => a.k === q || b.k === q; thud = Math.max(thud, loud * 9);
      if (has('jelly')) { sfx('boing', { vol: loud, pan, rate: rnd(.8, 1.2) }); for (const j of [a, b]) if (j.k === 'jelly') j.squash = 1; } else if (has('tin') || has('plank')) sfx('knock', { vol: loud, pan, rate: has('tin') ? rnd(1.7, 2) : rnd(.8, 1.1) }); else sfx('land', { vol: loud, pan, rate: rnd(.9, 1.3) });
      if (has('ball') && f > 150) { fx.burst(x, y, { n: 12, colours: ['#fff', '#dcefff'], shapes: ['dot'], speed: 190, size: 5 }); fx.shake(Math.min(9, f / 150)); const q = a.k === 'ball' ? a : b; if (q.hit === 1 && !calm) sfx('squish', { vol: .4, rate: 1.4 }); }
    }
  }
}
function turn(dt) {
  if (hold) { const b = hold.b, d = [clamp(hold.x, 300, 900) - b.x, Math.min(hold.y, -b.foot) - b.y], v = Math.hypot(...d), q = Math.min(14, 900 / (v || 1)); b.vx = d[0] * q; b.vy = d[1] * q; b.w = -b.a * 12; W.wake(); }
  slow = Math.max(0, slow - dt); acc += dt * (slow > 0 ? .3 : 1); let k = 0; while (acc >= DT && k++ < 8) { acc -= DT; tick(W, DT); news(); } if (k >= 8) acc = 0;
  const b = W.ball; if (b && !b.gone && b.flying && b.age < 4) { const p = trail.at(-1); if (!p || Math.hypot(p[0] - b.x, p[1] - b.y) > 22) trail.push([b.x, b.y]); }
  if (mode === 'play' && !won && !balls.length && !robin && (W.asleep || W.quiet > .3 || W.ball && (W.ball.gone || W.ball.age > 5.500)) && W.got < W.all) { robin = { x: -60, y: -330, k: 0 }; sfx('bird'); }
  if (robin) { robin.k += dt; const u = robin.k / 2.4; robin.x = u < .5 ? -80 + (HOME[0] + 60) * u * 2 : HOME[0] - 20 + (u - .5) * 1500; robin.y = -300 + Math.sin(Math.min(1, u) * Math.PI) * 120; if (u >= .5 && !robin.dropped) { robin.dropped = true; robins++; const q = made ? [...'nbt'] : [...LEVELS[n].balls.slice(-3)]; balls.push(...(q.length < 3 ? [...q, 'b'] : q)); sfx('pop'); fx.burst(HOME[0] - 40, -80, { n: 14, colours: ['#fff'], shapes: ['dot'] }); fx.words(HOME[0] + 30, -190, 'More snow!', '#dc3f38', 15); } if (u > 1.2) robin = null; }
}

// ---------- drawing
const toWorld = (x, y) => [(x - S.w / 2) / z + cx, (y - gy()) / z + cy], gy = () => S.h * (S.w < 600 ? .7 : .8);
function camera(w, hh, dt) {
  const small = w < 600, seen = small ? 760 : WIDE, mid = small ? 548 : WIDE / 2, fit = Math.min(w / seen, (hh * .8 - 40) / 520), b = W.ball, f = b && !b.gone && b.age < 5 && mode === 'play' && !pull && (b.hit === 0 || !W.asleep); let zz = fit, X = mid, Y = 0;
  if (f && small) { zz = fit * 1.4; X = clamp(b.x + 60, 170 + w / 2 / zz, WIDE + 20 - w / 2 / zz); } else if (f) { zz = fit * 1.06; X = WIDE / 2 + (b.x - WIDE / 2) * .06; } if (slow > 0) zz *= 1.08; if (small && mode === 'build') { zz = fit * 1.4; X = WIDE - w / 2 / zz; } const q = calm ? 1 : Math.min(1, dt * 3.200); z += (zz - z) * q; cx += (X - cx) * q; cy += (Y - cy) * q;
}
const face = (b) => { const o = W.ball, live = o && !o.gone && o.flying && o.age < 4; if (b.got) return [2, [0, 0]]; if (!live) return [Math.sin(t * .7 + b.seed * 3) > .97 ? 2 : 0, [-1.300, 0]]; const d = Math.hypot(o.x - b.x, o.y - b.y); return [d < 330 ? 1 : 0, [clamp((o.x - b.x) / 90, -2, 2), clamp((o.y - b.y) / 90, -2, 1)]]; };
function draw(c, w, hh, dt) {
  t += dt; if (mode !== 'map') turn(dt); if (!z || z > 9) z = w / WIDE; camera(w, hh, dt); const G = gy(), key = `${w}x${hh}:${world()}`; if (key !== sceneKey) { sceneKey = key; scene = paintView(w, hh, G, world(), Math.max(.55, Math.min(w / 1100, 1.200))); snow = Array.from({ length: calm ? 24 : 70 }, () => [Math.random() * w, Math.random() * hh, rnd(1, 3.4), rnd(0, 6)]); z = Math.min(w / (w < 600 ? 760 : WIDE), (hh * .8 - 40) / 520); cx = w < 600 ? 548 : WIDE / 2; stand(); }
  c.drawImage(scene, -w * .05 - (cx - WIDE / 2) * .12 * (w / WIDE), 0); if (world() === 3 || world() === 7) aurora(c, w, G); fx.before(c); c.save(); c.translate(w / 2, G); c.scale(z, z); c.translate(-cx, -cy);
  // soft shadows on the snow
  c.fillStyle = '#6f9fd438'; for (const b of W.bodies) if (b.im && b.y > -340) { const q = clamp(1 + b.y / 400, .15, 1); c.beginPath(); c.ellipse(b.x + 6, 3, Math.max(b.r, b.W / 2) * (.8 + q * .3), 5 * q + 1, 0, 0, 7); c.fill(); }
  dots(c); catapult(c, false);
  for (const b of W.bodies) { if (!b.im) continue; b.squash = Math.max(0, (b.squash ?? 0) - dt * 2); const [m, l] = b.who ? face(b) : [b.squash > .3 ? 2 : 0, [0, 0]]; c.save(); c.translate(b.x, b.y); c.rotate(b.a); if (hold?.b === b) { c.shadowColor = '#ffd66b'; c.shadowBlur = 18; } thing(c, b, calm ? 0 : t, m, l); c.restore(); }
  catapult(c, true); if (robin) drawRobin(c); fx.draw(c, dt); c.restore(); fx.after(c);
  c.fillStyle = '#fff'; for (const s of snow) { s[1] += s[2] * 16 * dt; s[0] += Math.sin(t + s[3]) * 14 * dt; if (s[1] > hh) { s[1] = -5; s[0] = Math.random() * w; } c.globalAlpha = .35 + s[2] * .17; c.beginPath(); c.arc(s[0], s[1], s[2], 0, 7); c.fill(); } c.globalAlpha = 1;
}
function aurora(c, w, G) { c.save(); c.globalCompositeOperation = 'lighter'; for (let k = 0; k < 3; k++) { c.fillStyle = ['#2fe0a020', '#5a8fff1c', '#c060ff1a'][k]; c.beginPath(); for (let x = 0; x <= w + 20; x += 20) c.lineTo(x, G * (.2 + k * .09) + Math.sin(x * .006 + t * .3 + k * 2) * 30 + Math.sin(x * .017 - t * .2) * 10); for (let x = w + 20; x >= 0; x -= 20) c.lineTo(x, G * (.2 + k * .09) - 90 - Math.sin(x * .005 + t * .25 + k) * 40); c.fill(); } c.restore(); }
function dots(c) {
  if (mode !== 'play') return; c.fillStyle = '#ffffffb0'; for (let i = 0; i < last.length; i++) { c.beginPath(); c.arc(...last[i], 2.500, 0, 7); c.fill(); } for (let i = 0; i < trail.length; i++) { c.beginPath(); c.arc(...trail[i], 3.200, 0, 7); c.fill(); } if (!canThrow()) return;
  const [dx, dy] = pull ?? aimAt, l = Math.hypot(dx, dy); if (!pull && !keys.aim && used) return; if (l < 22) return; const x0 = HOME[0] - dx * -.4, y0 = HOME[1] - dy * -.4, vx = -dx * KICK, vy = -dy * KICK, N = helper ? 34 : 11, ghost = !pull && !keys.aim, u = (t * 1.500) % 1;
  for (let i = 0; i < N; i++) { const s = (i + u) * .045, x = x0 + vx * s, y = y0 + vy * s + 450 * s * s; if (y > -4 || x > 1000) break; c.globalAlpha = (1 - i / N) * (ghost ? .5 : 1); c.fillStyle = '#fff'; c.strokeStyle = '#2f5f9e'; c.lineWidth = 2; c.beginPath(); c.arc(x, y, 5.500 - i * 3 / N, 0, 7); c.fill(); c.stroke(); } c.globalAlpha = 1;
}
function catapult(c, front) {
  if (mode === 'build') return; const [X, Y] = HOME, p = pull ?? (keys.aim ? aimAt : [0, 0]), bx = X + p[0] * .4, by = Y + p[1] * .4, set = canThrow(), B = set && BALLS[balls[0]], r = B ? B.r * (helper ? 1.25 : 1) : 0;
  c.lineCap = 'round'; if (!front) {
    const q = cheer > 0 ? Math.sin((.7 - cheer) / .7 * Math.PI) : 0; cheer = Math.max(0, cheer - 1 / 60); c.fillStyle = '#6f9fd450'; c.beginPath(); c.ellipse(X - 50 + p[0] * .25, 3, 36, 6, 0, 0, 7); c.fill(); stamp(c, who, X - 52 + p[0] * .25, -40 - q * 40 + Math.sin(t * 2.500) * 1.500, 92, { sx: 1 + p[0] * -.0006 - q * .1, sy: 1 - Math.hypot(...p) * .001 + q * .12 });
    c.strokeStyle = '#6b4a34'; c.lineWidth = 11; c.beginPath(); c.moveTo(X + 13, 4); c.lineTo(X + 13, Y - 2); c.stroke(); c.strokeStyle = '#e9e2da'; c.lineWidth = 7; c.stroke(); if (set) { c.strokeStyle = '#b02a30'; c.lineWidth = 8; c.beginPath(); c.moveTo(X + 13, Y + 2); c.lineTo(bx - r * .6, by); c.stroke(); }
    let x = X - 92; for (let i = 1; i < balls.length && i < 7; i++) { const q = BALLS[balls[i]].r; x -= q; if (x < (S.w < 600 ? 165 : 0)) break; c.save(); c.translate(x, -q); mark(c, balls[i], q); c.restore(); x -= q + 3; }
    return;
  }
  if (set) { c.save(); c.translate(bx, by); c.rotate(-.2); mark(c, balls[0], r); c.restore(); c.strokeStyle = '#dc3f38'; c.lineWidth = 9; c.beginPath(); c.moveTo(X - 13, Y + 2); c.quadraticCurveTo(bx - r * .4, by + r * .9, bx - r * .95, by); c.stroke(); } else { c.strokeStyle = '#dc3f38'; c.lineWidth = 9; c.beginPath(); c.moveTo(X - 13, Y); c.quadraticCurveTo(X, Y + 26 + Math.sin(t * 12) * cheer * 12, X + 13, Y); c.stroke(); }
  c.strokeStyle = '#6b4a34'; c.lineWidth = 12; c.beginPath(); c.moveTo(X - 13, 6); c.lineTo(X - 13, Y - 4); c.stroke(); c.strokeStyle = '#fbf6ef'; c.lineWidth = 8; c.stroke(); c.strokeStyle = '#6b4a34'; c.lineWidth = 2; for (const y of [-16, -38, -60]) { c.beginPath(); c.moveTo(X - 16, y); c.lineTo(X - 11, y - 2); c.stroke(); } c.fillStyle = '#dc3f38'; c.beginPath(); c.arc(X - 13, Y, 7, 0, 7); c.fill();
  if (set && !pull && !used && mode === 'play') { const u = (t * .7) % 1, q = u < .7 ? u / .7 : 1; c.globalAlpha = u < .7 ? 1 : (1 - u) / .3; c.fillStyle = '#fff'; c.strokeStyle = '#1d2350'; c.lineWidth = 3; c.beginPath(); c.arc(X - q * 70, Y + q * 32, 13, 0, 7); c.fill(); c.stroke(); c.globalAlpha = 1; } // a finger, showing what to do
}
function mark(c, k, r) { thing(c, { k: 'ball', r, seed: 1, W: 0, H: 0 }, t, 0, [0, 0]); if (k === 't') { c.fillStyle = '#3f9fdc'; for (const a of [0, 2.1, 4.2]) { c.beginPath(); c.arc(Math.cos(a) * r * .45, Math.sin(a) * r * .45, r * .22, 0, 7); c.fill(); } } if (k === 'b') { c.fillStyle = '#1d2350'; for (const s of [-1, 1]) { c.beginPath(); c.arc(s * r * .28, -r * .1, r * .09, 0, 7); c.fill(); } c.strokeStyle = '#1d2350'; c.lineWidth = 2.500; c.beginPath(); c.arc(0, r * .08, r * .3, .3, 2.800); c.stroke(); } }
function drawRobin(c) { c.save(); c.translate(robin.x, robin.y); const f = Math.sin(t * 22); if (!robin.dropped) { c.strokeStyle = '#7a4a22'; c.lineWidth = 2; c.beginPath(); c.moveTo(-14, 34); c.lineTo(0, 12); c.lineTo(14, 34); c.stroke(); for (const [x, y] of [[-9, 30], [9, 30], [0, 20]]) { c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, 9, 0, 7); c.fill(); } c.fillStyle = '#b97a3a'; c.beginPath(); c.roundRect(-20, 32, 40, 14, 6); c.fill(); } c.fillStyle = '#7a5a48'; c.beginPath(); c.ellipse(0, 0, 21, 16, -.1, 0, 7); c.fill(); c.beginPath(); c.moveTo(-17, 0); c.lineTo(-36, -7); c.lineTo(-34, 5); c.fill(); c.fillStyle = '#ee5a35'; c.beginPath(); c.arc(10, 2, 12, 0, 7); c.fill(); c.fillStyle = '#5f4336'; c.beginPath(); c.ellipse(-4, -6 - f * 9, 8, 14 * Math.abs(f) + 4, .5, 0, 7); c.fill(); c.fillStyle = '#1d2350'; c.beginPath(); c.arc(13, -7, 2.600, 0, 7); c.fill(); c.fillStyle = '#f3ae22'; c.beginPath(); c.moveTo(20, -4); c.lineTo(30, -1); c.lineTo(20, 2); c.fill(); c.restore(); }

// ---------- building your own
const PIECES = ['#', '[', '|', 'I', 'J', '=', 'o', 't', 'k', 's', 'c'], pieces = () => W.bodies.filter((b) => b.ch).map((b) => [b.ch, Math.round(b.x * 10) / 10, Math.round(b.y * 10) / 10, Math.round(b.a * 1000) / 1000]);
const empty = () => fort({ map: ['.'] });
function raise(list) { const w = empty(); for (const [ch, x, y, a] of list) { const b = put(w, ch, x, 0, 3); b.y = b.y0 = y; b.a = a; b.y0 = y; } w.step(0); return setUp(w); }
const START = [['#', 500, -22, 0], ['#', 700, -22, 0], ['#', 500, -66, 0], ['#', 700, -66, 0], ['=', 600, -22, 0], ['k', 600, -50, 0]];
async function build(list = made) { made = list ?? await save.get('draft', null) ?? START; stand(); W = raise(made); W.building = true; W.wake(); mode = 'build'; won = 0; W.ball = null; map.hidden = card.hidden = true; kit.hidden = false; hud.replaceChildren(h('div', mine.title || 'Build a fort', h('small', 'Tap a piece, then drag it where you want it')), h('div', { class: 'r' }, button('Forts', () => { draft(); showMap(); }))); bar(); }
const draft = () => { made = pieces(); save.set('draft', made); };
const bar = () => low.replaceChildren(kit, button('Throw at it!', () => { if (!W.bodies.some((b) => b.who)) return toast('Put a snowman or a tin in first, so there is somebody to laugh.'); draft(); again(); }, { class: 'btn', style: 'background:var(--tomato);color:#fff' }), button('Bin last', () => { const b = W.bodies.filter((q) => q.ch).at(-1); if (b) { b.gone = true; W.wake(); fx.burst(b.x, b.y, { colours: ['#fff'], shapes: ['dot'] }); sfx('undo'); } }, { class: 'btn soft' }), button('Keep', async () => { draft(); const r = await keep('snowfort', { data: { pieces: made }, thumb: thumb(), ...mine }); if (r) { mine = r; build(made); } }), button('Open', async () => { const m = await open('snowfort'); if (m) use(m); }, { class: 'btn soft' }), button('New', () => { mine = { id: null, title: '', shared: false }; build([]); sfx('shuffle'); }, { class: 'btn soft' }));
const use = (m) => { mine = { id: m.mine === false ? null : m.id, title: m.title, shared: m.shared }; build(m.data.pieces); };
function thumb() { const q = h('canvas', { width: 220, height: 150 }), d = S.canvas.width / S.w, ww = Math.min(560 * z, S.w), x0 = clamp((380 - cx) * z + S.w / 2, 0, S.w - ww); q.getContext('2d').drawImage(S.canvas, x0 * d, (gy() - ww * .6) * d, ww * d, ww * .68 * d, 0, 0, 220, 150); return q.toDataURL('image/webp', .8); }

// ---------- fingers and keys
const main = $('#main'), view = h('div', { class: 'full' }), hud = h('div', { class: 'hud' }), low = h('div', { class: 'low' }), card = h('div', { class: 'titlecard', hidden: true }, h('div', { class: 'in' })), map = h('div', { class: 'map' }), kit = h('div', { class: 'kit' });
main.append(view); S = stage(view, draw); view.append(hud, low, card, map); let from = null;
for (const ch of PIECES) { const q = h('canvas', { width: 104, height: 104 }), c = q.getContext('2d'), w = tumble(), b = put(w, ch, 0, 0, 3), k = 88 / Math.max(b.W || b.r * 2, b.H, 44); c.translate(52, 52); c.scale(k, k); if (b.foot > 30) c.translate(0, b.H / 2 - b.foot); thing(c, b, 0, 0, [0, 0]); kit.append(h('button', { type: 'button', 'aria-label': b.k, title: b.k, onclick: () => { if (W.bodies.length > 60) return toast('That is a lot of snow. Bin one first.'); const p = put(W, ch, 560 + rnd(-90, 90), -300, 3); p.w = rnd(-.3, .3); W.wake(); sfx('pop'); } }, q)); }
drag(S.canvas, {
  down(x, y) { const [a, b] = toWorld(x, y); if (mode === 'build') { let best = null, d0 = 34; for (const q of W.bodies) if (q.ch) { const d = Math.hypot(q.x - a, q.y - b) - Math.min(q.W || q.r * 2, q.H) / 3; if (d < d0) { d0 = d; best = q; } } hold = best && { b: best, x: a, y: b }; if (best) sfx('piece-slide', { vol: .5 }); return; } if (flying() && split(W)) { sfx('pop'); fx.burst(W.ball.x, W.ball.y, { n: 10, colours: ['#fff', '#3f9fdc'] }); return false; } if (!canThrow()) return false; from = [x, y]; pull = [0, 0]; keys.aim = false; },
  move(x, y) { if (hold) { [hold.x, hold.y] = toWorld(x, y); return; } if (!from) return; const s = 1 / Math.min(z, .8), dx = (x - from[0]) * s, dy = (y - from[1]) * s, l = Math.hypot(dx, dy), q = l > PULL ? PULL / l : 1, was = Math.hypot(...(pull ?? [0, 0])); pull = [dx * q, dy * q]; if (Math.floor(Math.hypot(...pull) / 26) !== Math.floor(was / 26)) sfx('stitch', { vol: .25, rate: .8 + Math.hypot(...pull) / 200 }); },
  up() { if (hold) { hold = null; sfx('piece-place', { vol: .6 }); W.wake(); return; } if (from && pull) { letGo(...pull); aimAt = pull; } from = pull = null; },
});
addEventListener('press', (e) => { if (mode !== 'play' || !card.hidden) return; if (e.detail === 'jump' || e.detail === 'go') { if (flying() && split(W)) return void sfx('pop'); if (canThrow()) letGo(...aimAt); return; } keys.aim = true; const l = Math.hypot(...aimAt), a = Math.atan2(aimAt[1], -aimAt[0]) + ({ up: .05, down: -.05 }[e.detail] ?? 0), q = clamp(l + ({ left: 9, right: -9 }[e.detail] ?? 0), 30, PULL); aimAt = [-Math.cos(a) * q, Math.sin(a) * q]; });

// ---------- the map of forts
function showMap(pickTab = null) {
  mode = 'map'; const top = topDone(); map.hidden = false; card.hidden = true; hud.replaceChildren(); low.replaceChildren();
  if (pickTab !== null) tab = pickTab; else if (tab !== 'all') tab = chapterOf(n);
  const doneCount = Object.keys(done).filter((k) => Number(k) < LEVELS.length).length;
  const chStats = CHAPTERS.map(([, a, b]) => {
    let cDone = 0, cStars = 0, cTop = a - 1;
    for (let i = a; i < b; i++) if (done[i]) { cDone++; cStars += (done[i].s ?? 0) + (done[i].c ? 1 : 0); cTop = i; }
    return { cDone, cStars, cTop, total: b - a };
  });
  const renderChapter = (idx) => {
    const [name, a, b] = CHAPTERS[idx], st = chStats[idx];
    let nextIdx = -1;
    for (let i = a; i < b; i++) { const shut = i > st.cTop + 3 && i > top + 3; if (!done[i] && !shut) { nextIdx = i; break; } }
    return [
      h('div', { class: 'ch-head' }, h('h2', name), h('small', `Forts ${a + 1}–${b} · ${st.cDone}/${st.total} done${st.cStars ? ` · ${st.cStars} ★` : ''}`)),
      h('div', { class: 'go pop-in' }, LEVELS.slice(a, b).map((l, j) => {
        const i = a + j, d = done[i], shut = i > st.cTop + 3 && i > top + 3;
        return h('button', { type: 'button', style: `--i:${Math.min(j, 12)}`, class: `ball ${i === nextIdx ? 'next' : ''} ${shut ? 'shut' : ''}`, 'aria-label': `Fort ${i + 1}, ${l.name}`, onclick: () => (shut ? toast('Knock over the ones before it first. No rush.') : begin(i)) }, h('b', String(i + 1)), h('i', d ? '★'.repeat(d.s) + (d.c ? ' +1' : '') : ''), h('span', l.name));
      }))
    ];
  };
  const tabs = h('div', { class: 'tabs', role: 'tablist', 'aria-label': 'Winter chapters' },
    ...CHAPTERS.map(([name], idx) => {
      const st = chStats[idx], on = tab === idx;
      return h('button', { type: 'button', role: 'tab', 'aria-selected': on, class: `tab ${on ? 'on' : ''}`, onclick: () => { sfx('page'); showMap(idx); } }, h('span', { class: 'dot', style: `background:${SWATCH[idx] ?? '#7cc4f5'}` }), name, h('small', `${st.cDone}/${st.total}`));
    }),
    h('button', { type: 'button', role: 'tab', 'aria-selected': tab === 'all', class: `tab ${tab === 'all' ? 'on' : ''}`, onclick: () => { sfx('page'); showMap('all'); } }, 'All', h('small', String(LEVELS.length)))
  );
  const sections = tab === 'all' ? CHAPTERS.flatMap((_, idx) => renderChapter(idx)) : renderChapter(tab);
  map.replaceChildren(h('div',
    h('header', h('div', h('h1', 'Snowball Fort'), h('p', { style: 'margin:0' }, doneCount ? `${doneCount} of ${LEVELS.length} forts · ${stars()} stars so far.` : `Pull back the scarf and let go. ${LEVELS.length} snowy forts to topple.`)), button('Build my own', () => { made = null; mine = { id: null, title: '', shared: false }; build(); }, { class: 'btn' })),
    tabs,
    ...sections
  ));
  const activeTab = tabs.querySelector('.tab.on'); if (activeTab) activeTab.scrollIntoView({ block: 'nearest', inline: 'center' });
}
const link = /^#open\/(\d+)/.exec(location.hash); showMap(); kit.hidden = true;
if (link) { const m = await api(`made/${link[1]}`).catch(() => null); if (m) use(m); }
