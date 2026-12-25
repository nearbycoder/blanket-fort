// The day's jobs. Each is a little scene: draw, down, move, up. a: { say, fx, hum, done, S (season), q (time of day), wet, farm, name }
import { h, rnd, pick, shuffle, clamp, sound } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { ink } from './ink.js';
import { DRAW, WHO, beast } from './beasts.js';
import { outdoors, inside, fence, crop, tractor, CROPS, tree } from './scene.js';
const I = '#2a1c3d', W = '#fff', near = (x, y, a, b, r) => Math.hypot(x - a, y - b) < r;
export const HENS = [
  ['Mrs Peck', '#c9743c'], ['Doris', '#f4ece0'], ['Henrietta', '#8a5a48'], ['Bernice', '#e8a24a'], ['Little Joan', '#d8c0a8'], ['Queenie', '#5a4a58'], ['Pam', '#b85a3a'], ['Aunt Fluff', '#fff4dc'],
  ['Babs', '#d88854'], ['Mabel', '#e8d4b8'], ['Clementine', '#f09440'], ['Tilly', '#7a584c'], ['Gertie', '#cfa680'], ['Nora', '#f8f0dc'], ['Pippa', '#a85a3a'], ['Ruby', '#c84840'],
  ['Olive', '#988868'], ['Dotty', '#e4d8cc'], ['Minnie', '#d8b468'], ['Winnie', '#6a5258'], ['Hattie', '#e0a878'], ['Betty', '#b87a52'], ['Sunny', '#f4c85a'], ['Pearl', '#f4f0f8'],
];
const bar = (p, w, H, q, col = '#7fdc6a') => { p.box(w * .25, H - 30, w * .5, 14, 7, '#1a0b4640'); p.box(w * .25, H - 30, w * .5 * clamp(q, .03, 1), 14, 7, col); };
export const egg = (p, x, y, r, col, rot = 0) => { p.ball(x, y, r * .8, r, col, rot); p.dot(x - r * .25, y - r * .35, r * .15, r * .22, '#ffffffb0', .4); };

export function eggs(a, opts = {}) {
  const isDuck = !!opts.pond;
  const hens = shuffle(HENS).slice(0, 6).map(([name, col], i) => ({ name: isDuck ? `Duck ${i + 1}` : name, col, i, up: 0, t: rnd(0, 9) }));
  const COL = isDuck ? ['#b8e8dc', '#c8e4f4', '#d8f0c8', '#eaf8f2'] : ['#ffe8cc', '#f4c89a', '#c8e4f4', '#d8f0c8', '#fff8ec'];
  const list = hens.flatMap((q) => Array.from({ length: q.i % 3 ? 1 : 2 }, (_, j) => ({ q, dx: j * 30 - (q.i % 3 ? 0 : 15), col: pick(COL), r: 21 })));
  pick(list).chick = 1; list.at(-1).odd = pick(['#ffd23a', '#b98aff', '#ff8fc4']); let hand = null, got = [], B = [0, 0], over = false, box = [200, 150], where = () => [0, 0];
  a.say(isDuck ? 'Pondside eggs' : 'Egg time', isDuck ? 'Shoo each duck up gently, then pop the eggs in the basket.' : 'Shoo each hen up, then pop the eggs in the basket.');
  return { list, hens, at: (e) => { const [x, y] = where(e.q.i); return [x + e.dx, y - 16]; }, hen: (q) => where(q.i), basket: () => B, left: () => list.filter((e) => !e.in).length,
    draw(c, p, w, H, dt, top, t) {
      isDuck ? outdoors(p, w, H, a.S, t, a.q, a.wet, .28) : inside(p, w, H, a.q, t, .8);
      const T = w < 700, cols = T ? 2 : 3, bw = T ? w * .43 : Math.min(280, w * .27), bh = Math.min(T ? 150 : 185, (H * .76 - top) / (6 / cols) - 16); box = [bw, bh]; where = (i) => [w / 2 + (i % cols - (cols - 1) / 2) * (bw + 14), top + 26 + (Math.floor(i / cols) + 1) * (bh + 14)]; B = [w / 2, H - 46];
      for (const q of hens) { const [x, y] = where(q.i), z = Math.min(1.5, bh / 105); p.box(x - bw / 2, y - bh, bw, bh + 6, 12, isDuck ? '#5a8a4c' : '#7a4a2c'); p.box(x - bw / 2 + 9, y - bh + 9, bw - 18, bh - 16, 8, isDuck ? '#3e6e48' : '#4a2c24'); q.t += dt; for (const e of list) if (e.q === q && !e.in && e !== hand) egg(p, x + e.dx, y - 18, e.r, e.odd ?? e.col, e.dx * .01); p.box(x - bw / 2 + 4, y - 14, bw - 8, 20, 8, '#e8c060'); for (let i = 0; i < 9; i++) p.line([[x - bw / 2 + 12 + i * (bw - 30) / 8, y - 12], [x - bw / 2 + 20 + i * (bw - 30) / 8, y - 24 + i % 3 * 4]], '#f8dc8a', 3); const u = q.up ? Math.min(1, (q.k = (q.k ?? 0) + dt * 2.6)) : 0, e = u * (2 - u); p.at(x + bw * .27 * e, y - 12 - e * 4 + (u && u < 1 ? -Math.sin(u * 3.14) * 40 : 0), () => isDuck ? DRAW.duck(p, q.t, { col: q.i % 2 ? '#fff' : '#d8c4a8', mood: q.up ? 'grand' : 'happy' }) : DRAW.hen(p, q.t, { col: q.col, sit: !q.up, mood: q.up ? 'grand' : q.i % 2 ? 'sleepy' : 'happy', flap: u < 1 && u > 0, talk: u > 0 && q.k < 3 }), { sx: z * (1 - .22 * e), sy: z * (1 - .22 * e) }); }
      p.at(...B, () => { p.path('M-74 -34Q0 -112 74 -34', null, '#8a5a30', 9); }); got.forEach((e, i) => e.chick ? p.at(B[0] - 40 + i * 9, B[1] - 34, () => DRAW.chick(p, t + i), { sx: 1.5 }) : egg(p, B[0] - 50 + (i % 6) * 20, B[1] - 34 - Math.floor(i / 6) * 14, 19, e.odd ?? e.col, i)); p.at(...B, () => { p.path('M-82 -34H82L64 34H-64Z', '#c98a4a'); for (let y = -22; y < 30; y += 15) p.path(`M${-78 + (y + 30) * .26} ${y}H${78 - (y + 30) * .26}`, null, '#a06a34', 4); p.box(-88, -42, 176, 14, 7, '#e0a45c'); });
      if (hand) { if (hand.chick) p.at(hand.x, hand.y + 20, () => { DRAW.chick(p, t * 1.5); }, { sx: 2 }); else egg(p, hand.x, hand.y, hand.r * 1.15, hand.odd ?? hand.col, Math.sin(t * 9) * .1); }
    },
    down(x, y) { const e = list.find((q) => { const [X, Y] = where(q.q.i); return !q.in && q.q.up && near(x, y, X + q.dx, Y - 16, 34); }); if (e) { hand = e; e.x = x; e.y = y; sfx('pop', { vol: .5 }); if (e.chick) { sfx(isDuck ? 'duck' : 'bird'); a.say('Oh, hello', 'That egg was busy hatching.'); a.fx.burst(x, y, { n: 12, colours: ['#fff8ec', '#ffe45c'] }); } return; } const q = hens.find((o) => { const [X, Y] = where(o.i); return Math.abs(x - X) < box[0] / 2 && y < Y + 8 && y > Y - box[1]; }); if (q && !q.up) { q.up = 1; sfx(isDuck ? 'duck' : 'bird', { rate: rnd(.8, 1.2) }); const [X, Y] = where(q.i); a.fx.burst(X, Y - 60, { n: 8, colours: [q.col, W], shapes: ['heart', 'dot'], gravity: 60, speed: 130 }); a.say(q.name, pick(['Well, really.', 'I was using that.', 'Mind your fingers.', 'I made those myself.'])); } else if (q) { sfx(isDuck ? 'duck' : 'bird', { rate: 1.3 }); q.k = 0; } },
    move(x, y) { if (hand) { hand.x = x; hand.y = y; } }, up() { if (!hand) return; if (near(hand.x, hand.y, B[0], B[1] - 30, 125)) { hand.in = 1; got.push(hand); sfx('piece-place'); sound.chime(got.length - 1); a.fx.burst(B[0], B[1] - 40, { n: 6 }); if (got.length === list.length && !over) { over = true; a.done({ eggs: got.length - 1 }, 'A basket full', `${got.length - 1} eggs and one tiny hatchling, who is coming too.`); } } hand = null; } };
}
export function duckeggs(a) { return eggs(a, { pond: true }); }

export function pig(a) { return wash(a, 'pig'); }
export function donkey(a) { return wash(a, 'donkey'); }
function wash(a, kind = 'pig') {
  const isDonk = kind === 'donkey';
  let z = 1, cx = 0, cy = 0, step = 'scrub', mud, cells = [], total = 1, foam = [], drops = [], on = false, px = -99, py = 0, end = 0, prev = null; const O = () => ({ mood: step === 'done' ? 'giggly' : 'happy' });
  { mud = h('canvas', { width: 360, height: 260 }); const c = mud.getContext('2d'), p = ink(c); c.scale(2, 2); c.translate(90, isDonk ? 122 : 105); DRAW[kind](p, 0, { mood: 'happy' }); c.globalCompositeOperation = 'source-in'; c.fillStyle = '#7a4c2c'; c.fillRect(-99, -135, 220, 220); c.globalCompositeOperation = 'source-atop'; for (let i = 0; i < 50; i++) p.dot(rnd(-85, 80), rnd(-115, 10), rnd(4, 13), rnd(3, 9), i % 3 ? '#8f5f3a' : '#6a3f24'); const d = c.getImageData(0, 0, 360, 260).data; for (let y = 6; y < 260; y += 12) for (let x = 6; x < 360; x += 12) if (d[(y * 360 + x) * 4 + 3] > 120) cells.push([x / 2 - 90, y / 2 - (isDonk ? 122 : 105)]); total = cells.length || 1; }
  a.say(isDonk ? 'Barnaby found a puddle' : 'Somewhere in there is a pig', 'Scrub off the mud. All of it. Even that bit.');
  const rub = (X, Y) => { const x = (X - cx) / z, y = (Y - cy) / z; if (step === 'scrub') { const c = mud.getContext('2d'); c.globalCompositeOperation = 'destination-out'; c.beginPath(); c.arc(x, y, 14, 0, 7); c.fill(); const n = cells.length; cells = cells.filter(([q, r]) => { const hit = Math.hypot(q - x, r - y) < 14; if (hit && Math.random() < .55) foam.push({ x: q + rnd(-4, 4), y: r + rnd(-4, 4), r: rnd(5, 9), s: 0 }); return !hit; }); if (n > cells.length) { a.fx.burst(X, Y, { n: 3, colours: ['#7a4c2c', '#d8f0ff'], shapes: ['dot'], size: 6 }); a.hum('brush', .17, .5); if (Math.random() < .05) sfx(isDonk ? 'horse' : 'giggle', { vol: .4 }); } if (cells.length < total * .08) { step = 'rinse'; cells = []; mud = null; if (foam.length < 18) foam.push(...Array.from({ length: 18 }, () => ({ x: rnd(-45, 45), y: rnd(-70, -20), r: 7, s: 0 }))); sfx('sparkle'); a.say('Lovely and bubbly', 'Now the hose. Aim for the ears.'); } } };
  return { get step() { return step; }, geo: () => ({ cx, cy, z }), foam: () => foam,
    draw(c, p, w, H, dt, top, t) {
      outdoors(p, w, H, a.S, t, a.q, a.wet); fence(p, -20, w + 20, H * .5, 1.3); z = Math.min(w / 145, H * .54 / (isDonk ? 130 : 100), isDonk ? 3.8 : 5); cx = w * .47; cy = H * .82; p.dot(cx, cy + 4, 90 * z, 16 * z, step === 'done' ? '#7a4c2c' : '#a4774c'); p.dot(cx, cy + 2, 74 * z, 11 * z, step === 'done' ? '#6a3f24' : '#b98a5c'); if (step === 'done') end += dt; const jump = step === 'done' ? (end > 1.6 && end < 2.5 ? Math.sin((end - 1.6) / .9 * 3.14) * 90 : 0) : 0, shake = step === 'done' && end < 1.3 ? Math.sin(t * 60) * .06 : 0; if (!isDonk && step === 'done' && end > 2.45 && prev !== 2) { prev = 2; sfx('splash'); sfx('squish'); a.fx.burst(cx, cy - 20, { n: 60, colours: ['#7a4c2c', '#8f5f3a'], shapes: ['dot'], size: 13, speed: 700 }); a.say('Oh, Truffle', 'Back in the mud. That was nearly a whole minute.'); }
      p.at(cx, cy - jump, () => { DRAW[kind](p, step === 'scrub' ? 0 : t, O()); if (mud) c.drawImage(mud, -90, isDonk ? -122 : -105, 180, 130); if (prev === 2) for (let i = 0; i < 16; i++) p.dot(-46 + i * 23 % 96, -20 - i * 17 % 48, 7 + i % 3 * 3, 6 + i % 2 * 3, i % 2 ? '#7a4c2c' : '#8f5f3a'); for (const f of foam) { f.s = Math.min(1, f.s + dt * 5); p.ball(f.x, f.y + Math.sin(t * 3 + f.x) * .6, f.r * f.s, f.r * f.s, '#f4fbff'); p.dot(f.x - 2, f.y - 2, 1.6, 1.6, W); } }, { sx: z, rot: shake });
      if (step === 'scrub' && (on || px < 0)) { const X = px < 0 ? cx + Math.sin(t * 2) * 40 * z : px, Y = px < 0 ? cy - 40 * z : py; p.at(X, Y, () => { p.box(-38, -24, 76, 48, 18, '#ffd23a'); for (const [q, r] of [[-20, -8], [4, 8], [18, -10], [-8, 12]]) p.dot(q, r, 5, 4, '#e0a81e'); }, { rot: Math.sin(t * 20) * (on ? .15 : .03) }); }
      if (step === 'rinse') { const X = on ? px : cx + 60 * z, Y = on ? py : cy - 60 * z, hx = w * .94, hy = H * .9; p.curve(w + 20, H, w * .9, H * .7, hx, hy, '#3f9e5a', 18); const an = Math.atan2(Y - hy, X - hx); p.at(hx, hy, () => p.box(-6, -11, 50, 22, 8, '#e8604c'), { rot: an }); if (on) { a.hum('water-flush', 1.1, .35); for (let i = 0; i < 3; i++) drops.push({ x: hx + Math.cos(an) * 44, y: hy + Math.sin(an) * 44, X: X + rnd(-24, 24), Y: Y + rnd(-24, 24), q: 0 }); const x = (X - cx) / z, y = (Y - cy) / z, n = foam.length; foam = foam.filter((f) => Math.hypot(f.x - x, f.y - y) > 16 + f.r * .5 || Math.random() > dt * 14); if (foam.length < n) sound.chime(foam.length); if (!foam.length) { step = 'done'; end = 0; sound.win(); a.say(isDonk ? 'Sparkling grey' : 'Pink again', isDonk ? 'Barnaby is gleaming from hoof to ear tip.' : 'You can see your face in him.'); sfx(isDonk ? 'horse' : 'giggle'); setTimeout(() => a.done(isDonk ? { veg: 3 } : {}, isDonk ? 'Barnaby washed' : 'Pig washed', isDonk ? 'He gave you three carrots in thanks.' : 'It lasted a good four seconds.'), isDonk ? 2400 : 4300); } } }
      drops = drops.filter((d) => (d.q += dt * 3.4) < 1); for (const d of drops) { const x = d.x + (d.X - d.x) * d.q, y = d.y + (d.Y - d.y) * d.q - Math.sin(d.q * 3.14) * 40; p.dot(x, y, 6, 6, '#8fe0ff'); } if (step !== 'done') bar(p, w, H, step === 'scrub' ? (1 - cells.length / total) * .7 : .7 + .3 * (1 - foam.length / 60), '#ff8fc4');
    },
    down(x, y) { on = true; px = x; py = y; rub(x, y); }, move(x, y) { if (on) { const n = Math.ceil(Math.hypot(x - px, y - py) / 20); for (let i = 1; i <= n; i++) rub(px + (x - px) * i / n, py + (y - py) * i / n); } px = x; py = y; }, up() { on = false; } };
}

export function sheep(a, opts = {}) {
  const isAlp = !!opts.alpaca;
  const tufts = [], fallen = []; for (let i = 0; i < 85; i++) { const u = rnd(0, 6.28), r = Math.sqrt(Math.random()); tufts.push({ x: -4 + Math.cos(u) * 43 * r, y: (isAlp ? -54 : -45) + Math.sin(u) * 26 * r, r: rnd(8, 12), z: r }); } tufts.sort((p, q) => q.z - p.z); const total = tufts.length; let z = 4, cx = 0, cy = 0, on = false, px = -9, py = 0, over = 0;
  a.say(`${isAlp ? 'Flossie' : a.name} is a bit warm`, 'Run the clippers all over. It tickles.');
  const cut = (X, Y) => { if (over) return; const x = (X - cx) / z, y = (Y - cy) / z; let n = 0; for (let i = tufts.length - 1; i >= 0; i--) { const f = tufts[i]; if (Math.hypot(f.x - x, f.y - y) < 11) { tufts.splice(i, 1); fallen.push({ x: cx + f.x * z, y: cy + f.y * z, vx: rnd(-50, 50), vy: rnd(-120, 0), r: f.r * z * .8, X: rnd(-140, 140), a: rnd(0, 6) }); n++; } } if (n) { a.hum('gears', .3, .3, 1.8); if (Math.random() < .12) sfx('sheep', { vol: .4, rate: 1.2 }); } if (tufts.length <= 4) { over = 1; tufts.length = 0; a.hum('sheep', 0, .7); sound.win(); a.say(isAlp ? 'What a trim' : 'Look at those shorts', isAlp ? 'Flossie looks terribly fashionable.' : `${a.name} had no idea they were on show.`); setTimeout(() => a.done({ wool: isAlp ? 2 : 1 }, isAlp ? 'Super-soft alpaca wool' : 'One sheep, much lighter', isAlp ? 'Two cosy bags of fluff.' : 'And a great big bag of wool.'), 2600); } };
  return { left: () => tufts.length, tufts: () => tufts.map((f) => [cx + f.x * z, cy + f.y * z]),
    draw(c, p, w, H, dt, top, t) { outdoors(p, w, H, a.S, t, a.q, a.wet); fence(p, -20, w + 20, H * .5, 1.3); z = Math.min(w / 120, H * .58 / (isAlp ? 130 : 88), isAlp ? 3.8 : 5.4); cx = w * (w < 700 ? .42 : .46); cy = H * .82; p.dot(cx, cy, 60 * z, 7 * z, '#1a3a1a28'); p.at(cx, cy - (over ? Math.abs(Math.sin(t * 8)) * 26 : 0), () => { (isAlp ? DRAW.alpaca : DRAW.sheep)(p, over ? t : 0, { wool: 0, mood: over || on ? 'giggly' : 'happy', scarf: 0 }); for (const f of tufts) p.ball(f.x, f.y, f.r, f.r * .94, isAlp ? '#fff2dc' : '#fffaf0'); }, { sx: z }); for (const f of fallen) { const G = H * .93 - Math.abs(f.X) * .06 - (f.r * .2); if (f.y < G) { f.vy += 700 * dt; f.y += f.vy * dt; f.x += f.vx * dt + (cx + f.X * 1.6 - f.x) * dt * .8; } p.ball(f.x, Math.min(f.y, G), f.r, f.r * .85, isAlp ? '#fff2dc' : '#fffaf0', f.a); } if (!over) { const X = px < 0 ? cx - 20 * z + Math.sin(t * 2) * 30 : px, Y = px < 0 ? cy - 46 * z : py; p.at(X, Y, () => { p.box(-16, -4, 32, 86, 14, '#4fb8f0'); p.box(-12, 10, 24, 12, 5, '#ffffff80'); p.box(-22, -22, 44, 22, 5, '#cfd6ea'); for (let i = 0; i < 6; i++) p.box(-20 + i * 7 + (on ? Math.sin(t * 60) * 2 : 0), -32, 4, 12, 1, '#8f9ac0'); }, { rot: -.5 + (on ? Math.sin(t * 50) * .03 : 0) }); bar(p, w, H, 1 - tufts.length / total, '#5fc4f0'); } },
    down(x, y) { on = true; px = x; py = y; cut(x, y); }, move(x, y) { if (on) { const n = Math.ceil(Math.hypot(x - px, y - py) / 16); for (let i = 1; i <= n; i++) cut(px + (x - px) * i / n, py + (y - py) * i / n); } px = x; py = y; }, up() { on = false; } };
}
export function alpaca(a) { return sheep(a, { alpaca: true }); }

export function milk(a, opts = {}) {
  const isGoat = !!opts.goat;
  let fill = 0, lastT = -1, teat = [0, 0], hand = -1, sy = 0, squirts = [], cat = 0, catWant = 0, geo = {}, over = false, pulled = false, tip = 0;
  a.say(isGoat ? 'Trouble is holding still (for once)' : 'Duchess is ready', 'Pull down on one, then the other. Left, right, left, right.');
  const squirt = (i) => { teat[i] = 1; const good = i !== lastT; lastT = i; const atCat = catWant > 0; squirts.push({ i, q: 0, cat: atCat }); sfx('squish', { vol: .5, rate: good ? 1.3 : .8 }); sfx('bubble', { vol: .3, at: .15 }); if (atCat) { cat++; catWant = 0; setTimeout(() => { sfx('cat', { vol: .5 }); a.say('Monday approves', 'Right in the mouth. The cat gives you a nod.'); }, 350); return; } fill += good ? 1 : .35; if (good) sound.chime(Math.floor(fill)); else if (++tip === 3) a.say('Take turns', 'Left, then right. Much smoother.'); if (Math.random() < .14 && fill > 3) { catWant = 4; sfx('cat', { vol: .4 }); a.say('Psst', 'The cat would like some. Next one goes to him.'); } if (fill >= 14 && !over) { over = true; sfx(isGoat ? 'sheep' : 'cow'); sound.win(); setTimeout(() => a.done({ milk: 2 }, 'Two pints, still warm', cat ? 'And a very smug cat.' : isGoat ? 'Trouble only nibbled one sleeve.' : 'Duchess says you have nice warm hands.'), 1700); } };
  return { geo, fill: () => fill,
    draw(c, p, w, H, dt, top, t) {
      inside(p, w, H, a.q, t, .74); const z = Math.min(w / 190, (H - 80) / 160, 5), cx = w * (w < 700 ? .42 : .5), cy = H * .8; for (let i = 0; i < 2; i++) teat[i] = Math.max(0, teat[i] - dt * 3.5); catWant = Math.max(0, catWant - dt); const over2 = over ? -Math.abs(Math.sin(t * 7)) * 8 : 0;
      p.dot(cx, cy, 80 * z, 8 * z, '#5a3a1a40'); p.at(cx + 12 * z, cy + over2, () => isGoat ? p.at(0, 0, () => DRAW.goat(p, t, { mood: over ? 'giggly' : 'happy' }), { sx: 1.25 }) : DRAW.cow(p, t, { mood: over ? 'giggly' : hand >= 0 ? 'happy' : 'grand', udder: 0, hat: a.farm.made.includes('hat'), nod: Math.sin(t * 2) * 2 }), { sx: z }); const ux = cx - 8 * z, uy = cy - 34 * z + over2; geo.t = [[ux - 9 * z, uy + 14 * z], [ux + 9 * z, uy + 14 * z]]; p.ball(ux, uy, 23 * z, 14 * z, '#ffb0c0'); [0, 1].forEach((i) => { const [x, y] = geo.t[i], s = hand === i ? clamp((sy - geo.y0) / 60, 0, 1) : teat[i] * .4; p.box(x - 4.6 * z, y - 8 * z, 9.2 * z, (17 + s * 7) * z, 4.4 * z, lastT !== i && !over ? '#ff8fa8' : '#ffa4b6'); if (lastT !== i && !over && hand < 0) p.dot(x, y + (18 + Math.sin(t * 5) * 2) * z, 2.5 * z, 2.5 * z, '#ffffffc0'); });
      const bx = ux, by = cy + 4 * z, bw = 25 * z; const L = clamp(fill / 14, 0, 1); c.save(); c.beginPath(); c.moveTo(bx - bw, by - 14 * z); c.lineTo(bx + bw, by - 14 * z); c.lineTo(bx + bw * .8, by + 14 * z); c.lineTo(bx - bw * .8, by + 14 * z); c.closePath(); c.fillStyle = '#b8c4dc'; c.fill(); c.clip(); c.fillStyle = '#d4deee'; c.fillRect(bx - bw, by - 14 * z, bw * .5, 30 * z); c.fillStyle = W; const ly = by + 14 * z - L * 25 * z; c.beginPath(); c.moveTo(bx - bw, H); for (let x = -bw; x <= bw; x += 8) c.lineTo(bx + x, ly + Math.sin(t * 6 + x * .1) * z * .8); c.lineTo(bx + bw, H); c.fill(); c.restore(); c.strokeStyle = '#8f9ac0'; c.lineWidth = z * 1.6; c.beginPath(); c.moveTo(bx - bw, by - 14 * z); c.lineTo(bx + bw, by - 14 * z); c.stroke();
      geo.cat = [cx - 74 * z < 60 ? 62 : cx - 74 * z, cy + 14 * z]; p.at(...geo.cat, () => DRAW.cat(p, t, { mood: cat ? 'giggly' : 'grand', talk: catWant > 0 }), { sx: Math.min(2.4, z * .62) }); squirts = squirts.filter((s) => (s.q += dt * 3) < 1); for (const s of squirts) { const [x, y] = geo.t[s.i], X = s.cat ? geo.cat[0] : bx, Y = s.cat ? geo.cat[1] - 50 * Math.min(2.4, z * .62) : ly; for (let i = 0; i < 7; i++) { const q = clamp(s.q * 1.4 - i * .06, 0, 1), up = s.cat ? 50 : 0; p.dot(x + (X - x) * q, y + 12 * z + (Y - y - 12 * z) * q - Math.sin(q * 3.14) * up, z * 1.2, z * 1.7, W); } } bar(p, w, H, L, W);
    },
    down(x, y) { if (over) return; const i = geo.t.reduce((b, q, j) => (Math.abs(q[0] - x) < Math.abs(geo.t[b][0] - x) ? j : b), 0); if (Math.hypot(x - (geo.t[0][0] + geo.t[1][0]) / 2, y - geo.t[0][1]) < 210) { hand = i; geo.y0 = sy = y; pulled = false; sound.tick(); } else if (near(x, y, geo.cat[0], geo.cat[1] - 50, 80)) { sfx('cat'); a.say('Monday', pick(WHO.cat.lines.grand)); } }, move(x, y) { sy = y; if (hand >= 0 && !pulled && y - geo.y0 > 26) { pulled = true; squirt(hand); } }, up() { if (hand >= 0 && !pulled) squirt(hand); hand = -1; } };
}
export function goatmilk(a) { return milk(a, { goat: true }); }

export function ducks(a, opts = {}) {
  const isGeese = !!opts.geese;
  let D = null, dog = { x: 0, y: 0, v: 0, l: 0 }, aim = null, G, t0 = 0, over = false, home = 0;
  a.say(isGeese ? 'Geese on parade' : 'Ducks everywhere', 'Send Button the dog behind them. They go the other way.');
  return { ducks: () => D, goal: () => G, dog,
    draw(c, p, w, H, dt, top, t) {
      const T = w < 700, k = T ? .72 : 1.05; G = { x: w * (T ? .5 : .84), y: H * (T ? .87 : .6), rx: T ? w * .36 : w * .13, ry: T ? H * .09 : H * .21 }; if (!D) { D = Array.from({ length: isGeese ? 7 : 9 }, (_, i) => ({ x: w * rnd(.1, T ? .9 : .5), y: H * rnd(.3, T ? .6 : .85), vx: 0, vy: 0, i, l: 0, t: rnd(0, 9) })); dog.x = w * .5; dog.y = H * (T ? .24 : .3); }
      t0 += dt; const S = a.S; c.fillStyle = S.grass; c.fillRect(0, 0, w, H); for (let i = 0; i < 9; i++) p.dot(w * ((i * .37) % 1), H * ((i * .23 + .1) % 1), 170, 60, i % 2 ? S.dark + '60' : S.far + '70'); for (let i = 0; i < 40; i++) { const x = (i * 211) % w, y = (i * 137) % H; p.line([[x, y], [x - 3, y - 9]], S.far, 3); p.line([[x + 5, y], [x + 6, y - 12]], S.far, 3); if (i % 5 === 0) p.dot(x + 12, y - 6, 4, 4, ['#fff', '#ffd23a', '#ff8fc4'][i % 3]); } fence(p, -10, w + 10, top + 44, k); p.dot(G.x, G.y + 4, G.rx + 18, G.ry + 16, S.snow ? '#fff' : '#d8c48a'); p.dot(G.x, G.y, G.rx, G.ry, '#58bcec'); p.dot(G.x - G.rx * .2, G.y - G.ry * .2, G.rx * .65, G.ry * .5, '#ffffff38'); for (let i = 0; i < 5; i++) { const x = G.x - G.rx * .6 + i * G.rx * .28 + Math.sin(t + i) * 5, y = G.y - G.ry * .5 + (i * 31 % 100) / 100 * G.ry; p.curve(x, y, x + 9, y - 7, x + 18, y, '#ffffffa0', 3); } if (home === 0) p.at(G.x, G.y - G.ry - 26 + Math.sin(t * 5) * 6, () => p.path('M-12 -12H12L0 8Z', W));
      if (aim) { const dx = aim[0] - dog.x, dy = aim[1] - dog.y, d = Math.hypot(dx, dy) || 1, v = Math.min(430 * k, d * 6); dog.x += dx / d * v * dt; dog.y += dy / d * v * dt; dog.v = v > 30 ? 1 : 0; if (Math.abs(dx) > 6) dog.l = dx < 0; } else dog.v = 0;
      const out = D.filter((d) => !d.in), mx = out.reduce((s, d) => s + d.x, 0) / (out.length || 1), my = out.reduce((s, d) => s + d.y, 0) / (out.length || 1), pull = clamp((t0 - 35) / 40, 0, 1) * 60; for (const d of D) { d.t += dt; if (d.in) { d.a += dt * .5; const X = G.x + Math.cos(d.a + d.i) * G.rx * .62 * (.4 + d.i % 3 * .3), Y = G.y + Math.sin(d.a + d.i) * G.ry * .6 * (.4 + d.i % 3 * .3); d.l = X < d.x; d.x += (X - d.x) * dt * 1.5; d.y += (Y - d.y) * dt * 1.5; continue; } const fx = d.x - dog.x, fy = d.y - dog.y, f = Math.hypot(fx, fy) || 1, R = 165 * k; let ax = (mx - d.x) * .35, ay = (my - d.y) * .35; if (f < R) { const q = (1 - f / R) * 1500; ax += fx / f * q; ay += fy / f * q; if (Math.random() < dt * .7) sfx('duck', { vol: .25, rate: rnd(isGeese ? .7 : .9, isGeese ? 1 : 1.3) }); } for (const o of out) if (o !== d) { const x = d.x - o.x, y = d.y - o.y, m = Math.hypot(x, y) || 1; if (m < 46 * k) { ax += x / m * 260; ay += y / m * 260; } } const gx = G.x - d.x, gy = G.y - d.y, g = Math.hypot(gx, gy) || 1, sp = g < G.rx + 130 * k ? 130 : pull; ax += gx / g * sp; ay += gy / g * sp; ax += Math.sin(d.t * 1.3 + d.i) * 40; ay += Math.cos(d.t * 1.1 + d.i * 2) * 40; const m = 34; if (d.x < m) ax += 900; if (d.x > w - m) ax -= 900; if (d.y < top + 80) ay += 900; if (d.y > H - m) ay -= 900; d.vx = (d.vx + ax * dt) * Math.exp(-dt * 2.4); d.vy = (d.vy + ay * dt) * Math.exp(-dt * 2.4); d.x = clamp(d.x + d.vx * dt, 20, w - 20); d.y = clamp(d.y + d.vy * dt, top + 60, H - 14); if (Math.abs(d.vx) > 12) d.l = d.vx < 0; if ((d.x - G.x) ** 2 / G.rx ** 2 + (d.y - G.y) ** 2 / G.ry ** 2 < .8) { d.in = 1; d.a = 0; home++; sfx('splash', { vol: .5 }); sound.chime(home - 1); a.fx.burst(d.x, d.y, { n: 12, colours: [W, '#8fe0ff'], shapes: ['dot'] }); if (home === D.length && !over) { over = true; sound.win(); sfx('dog'); a.say('All present', isGeese ? '"Honk!" says Captain Honk.' : '"At ease," says the Admiral.'); setTimeout(() => a.done(isGeese ? { eggs: 3 } : {}, isGeese ? 'Seven geese in a pond' : 'Nine ducks in a pond', 'Button is a very good dog. Tell him. He would like to hear it.'), 2300); } } }
      for (const o of [...D, dog].sort((q, r) => q.y - r.y)) if (o === dog) beast(p, 'dog', dog.x, dog.y, 1.05 * k, t, { left: dog.l, walk: dog.v, mood: 'happy' }); else p.at(o.x, o.y, () => isGeese ? DRAW.goose(p, o.t, { swim: o.in, walk: Math.min(1, Math.hypot(o.vx, o.vy) / 40), mood: 'grand' }) : DRAW.duck(p, o.t, { swim: o.in, walk: Math.min(1, Math.hypot(o.vx, o.vy) / 40), hat: !o.i, col: o.i % 4 === 3 ? '#c9a884' : W, head: o.i % 4 === 3 ? '#2f8a5a' : null, mood: 'happy' }), { sx: k * (o.i ? .95 : 1.15) * (o.l ? -1 : 1), sy: k * (o.i ? .95 : 1.15) }); p.box(w - 116, H - 58, 100, 44, 22, '#2a5a3ad0'); p.text(`${home} / ${D.length}`, w - 66, H - 35, 26, W);
    },
    down(x, y) { aim = [x, y]; sfx('dog', { vol: .3 }); }, move(x, y) { if (aim) aim = [x, y]; }, up() { aim = null; } };
}
export function geese(a) { return ducks(a, { geese: true }); }

export function field(a) {
  const F = a.farm.field, op = F.stage === 0 ? 'plough' : F.stage === 1 ? 'water' : F.stage === 2 ? 'water' : 'harvest'; let work = op === 'water' && a.wet ? 'water' : op, done = Array(30).fill(0), tr = { x: -60, y: 200, a: 0, v: 0 }, aim = null, over = false, geo = {}, picks = [], n = 0, dock = null; const LINE = { plough: ['Plough the field', 'Drive the tractor over all of it. Wobbly lines are fine.'], sow: [`Now the ${CROPS[F.crop]?.toLowerCase()}`, 'Drive over every square to drop the seeds.'], water: ['Thirsty', a.wet ? 'It is raining, but they would still like a visit.' : 'Give every little plant a drink.'], harvest: ['Ready', `Drive along and pick all the ${CROPS[F.crop]?.toLowerCase()}.`] }; a.say(...LINE[work]);
  const choose = () => { dock = h('div', { class: 'pickers pop-in' }, Object.keys(CROPS).map((k) => { const cv = h('canvas', { width: 140, height: 120 }), c = cv.getContext('2d'); c.scale(2, 2); c.translate(35, 52); crop(ink(c), k, 2, 0); return h('button', { type: 'button', onclick: () => { F.crop = k; dock.remove(); dock = null; work = 'sow'; done.fill(0); LINE.sow[0] = `Now the ${CROPS[k].toLowerCase()}`; a.say(...LINE.sow); sfx('dice'); } }, cv, CROPS[k]); })); a.dock(dock); a.say('What shall we grow?', 'Pick a packet of seeds.'); };
  return { geo, tr, cells: () => done, get work() { return work; }, get choosing() { return !!dock; },
    draw(c, p, w, H, dt, top, t) {
      const T = w < 700, C = T ? 5 : 6, R = 30 / C, q = Math.min((w - 40) / C, (H - top - 120) / R, 150), qy = Math.min((H - top - 110) / R, q * 1.1), x0 = w / 2 - C * q / 2, y0 = top + 46; Object.assign(geo, { x0, y0, q, qy, C, R }); const S = a.S; c.fillStyle = S.grass; c.fillRect(0, 0, w, H); for (let i = 0; i < 12; i++) p.dot(w * ((i * .37) % 1), H * ((i * .29) % 1), 130, 40, S.dark + '70'); fence(p, -10, w + 10, y0 - 12, T ? .7 : 1); for (let i = 0; i < 6; i++) p.at(i % 2 ? w - 24 : 24, y0 + 90 + i * H * .13, () => tree(p, S, t + i, T ? .4 : .9)); p.box(x0 - 12, y0 - 8, C * q + 24, R * qy + 18, 22, '#6a4026');
      for (let i = 0; i < 30; i++) { const X = x0 + (i % C) * q, Y = y0 + Math.floor(i / C) * qy, d = done[i], soil = work === 'plough' ? d : 1; p.box(X + 1.5, Y + 1.5, q - 3, qy - 3, 8, soil ? (work === 'water' && d ? '#5a3420' : '#7a4c2c') : '#b0a058'); if (soil) for (let j = 0; j < 3; j++) p.box(X + 6, Y + qy * (.16 + j * .3), q - 12, qy * .1, 3, work === 'water' && d ? '#6f4429' : '#94623a'); else for (let j = 0; j < 4; j++) p.line([[X + q * (.2 + j * .2), Y + qy * (.4 + j % 2 * .3)], [X + q * (.2 + j * .2) + 4, Y + qy * (.2 + j % 2 * .3)]], '#d0c078', 4); const g = work === 'sow' ? (d ? 0 : -1) : work === 'water' ? (F.stage === 1 ? (d ? 1 : 0) : d ? 2 : 1) : work === 'harvest' ? (d ? -1 : 2) : -1; if (g >= 0) for (const [u, v] of [[.28, .5], [.72, .5], [.5, .92]]) p.at(X + q * u, Y + qy * v, () => crop(p, F.crop, g, t + i + u), { sx: Math.min(1.25, q / 82) * (g === 2 ? .85 : 1) }); }
      const z = Math.min(1.35, q / 74); if (aim && !over && !dock) { const dx = aim[0] - tr.x, dy = aim[1] - tr.y, d = Math.hypot(dx, dy), v = Math.min(480, d * 5) * (T ? .8 : 1); if (d > 4) { tr.x += dx / d * v * dt; tr.y += dy / d * v * dt; } tr.v = v / 300; if (Math.abs(dx) > 5) tr.l = dx < 0; tr.tilt = clamp(dy / (d || 1), -1, 1) * .22; a.hum('gears', .35, .18, .7); } else { tr.v *= .9; tr.tilt = (tr.tilt ?? 0) * .9; } if (tr.x < 0) tr.x += 200 * dt;
      if (!dock && !over) for (let i = 0; i < 30; i++) { const X = x0 + (i % C + .5) * q, Y = y0 + (Math.floor(i / C) + .5) * qy; if (!done[i] && Math.abs(X - tr.x) < q * .62 && Math.abs(Y - tr.y + 10) < qy * .62) { done[i] = 1; n++; if (work === 'plough') { a.hum('dig', .12, .4); a.fx.burst(X, Y, { n: 5, colours: ['#7a4c2c', '#94623a'], shapes: ['dot'], size: 7 }); if (Math.random() < .06) { const what = pick(['An old spoon', 'A worm. Hello, worm', 'A button', 'Someone\'s marble', 'A very round stone']); a.fx.words(X, Y - 20, what, W, 12); } } if (work === 'sow') { a.hum('dice', .1, .3, 1.5); a.fx.burst(X, Y - 10, { n: 6, colours: ['#e8c890'], shapes: ['dot'], size: 4 }); } if (work === 'water') { a.hum('bubbles', .3, .4); a.fx.burst(X, Y - 10, { n: 8, colours: ['#8fe0ff'], shapes: ['dot'], size: 5 }); } if (work === 'harvest') { a.hum('pop', .06, .5); for (let j = 0; j < 2; j++) picks.push({ x: X, y: Y, q: 0 }); } sound.chime(n % 12); if (done.every(Boolean)) finish(); } }
      p.at(tr.x, tr.y + 14 * z, () => tractor(p, t, tr.v, work), { sx: z * (tr.l ? -1 : 1), sy: z, rot: (tr.tilt ?? 0) * (tr.l ? -1 : 1) }); picks = picks.filter((k) => (k.q += dt * 2.4) < 1); for (const k of picks) { const X = tr.x - (tr.l ? -80 : 80) * z; p.at(k.x + (X - k.x) * k.q, k.y + (tr.y - 30 - k.y) * k.q - Math.sin(k.q * 3.14) * 70, () => crop(p, F.crop, 2, t), { rot: k.q * 5 }); } if (!dock) bar(p, w, H, done.filter(Boolean).length / 30, '#ffd23a');
    },
    down(x, y) { aim = [x, y]; }, move(x, y) { if (aim) aim = [x, y]; }, up() { aim = null; }, leave() { dock?.remove(); } };
  function finish() { if (work === 'plough') { sound.good(); setTimeout(choose, 500); over = false; return; } over = true; sound.win(); if (work === 'sow') { F.stage = 1; setTimeout(() => a.done({}, 'All tucked in', `The ${CROPS[F.crop].toLowerCase()} will be up tomorrow.`), 1200); } else if (work === 'water') { F.stage++; setTimeout(() => a.done({}, 'Drink up', F.stage === 3 ? 'They are ready to pick. You can go straight back.' : 'You can nearly hear them growing.'), 1200); } else { F.stage = 0; setTimeout(() => a.done({ veg: 12 }, 'What a harvest', `A trailer full of ${CROPS[F.crop].toLowerCase()}.`), 1500); } }
}

export const FOOD = {
  hay: ['Hay', (p) => { for (let i = 0; i < 12; i++) p.line([[-22 + i * 4, 14], [-14 + i * 3 + i % 3 * 6, -16]], i % 2 ? '#f0c860' : '#d8a83e', 5); p.box(-20, -4, 40, 8, 3, '#c05a3a'); }],
  apple: ['Apple', (p) => { p.ball(0, 2, 19, 18, '#e8404a'); p.path('M0 -14Q2 -24 8 -26', null, '#8a5a36', 4); p.ball(12, -18, 9, 5, '#5fae3f', -.4); }],
  carrot: ['Carrot', (p) => { p.path('M-16 -14L18 18L-2 12Q-20 0 -16 -14Z', '#ff8a2e'); p.path('M-14 -14q-12 -2 -12 -12M-14 -14q-2 -10 6 -14', null, '#5fae3f', 5); }],
  turnip: ['Turnip', (p) => { p.ball(0, 4, 18, 17, '#f4e8f0'); p.path('M-17 0Q0 -22 17 0Q0 6 -17 0Z', '#b060a8'); p.path('M0 -12Q-10 -22 -8 -28M0 -12Q8 -20 10 -28', null, '#5fae3f', 5); }],
  cake: ['Cake', (p) => { p.box(-20, -4, 40, 22, 5, '#d89a5a'); p.path('M-22 -4Q-22 -18 0 -18Q22 -18 22 -4Q14 6 8 -2Q0 8 -8 -2Q-14 6 -22 -4Z', '#ff9ec4'); p.ball(0, -21, 6, 6, '#e8304a'); }],
  boot: ['Old boot', (p) => { p.path('M-14 -22H6V2Q22 4 22 16H-14Z', '#5f8a4a'); p.box(-16, 12, 40, 7, 3, '#3f5f34'); p.box(-16, -24, 24, 8, 3, '#7fae64'); }],
  pear: ['Pear', (p) => { p.ball(0, 8, 15, 13, '#b8dc54'); p.ball(0, -6, 10, 11, '#b8dc54'); p.path('M0 -16Q3 -24 8 -24', null, '#8a5a36', 4); }],
  corn: ['Corn cob', (p) => { p.ball(0, 0, 12, 20, '#ffe24a', .35); p.path('M-10 14Q-20 -4 -6 -6M10 14Q20 -4 6 -6', null, '#5fae3f', 5); }],
  berry: ['Berries', (p) => { for (const [x, y] of [[-9, 4], [9, 4], [0, -8], [-6, -8], [7, -6]]) p.ball(x, y, 8, 8, '#d8285a'); }],
  clover: ['Clover', (p) => { p.line([[0, 20], [0, -4]], '#4ea848', 4); for (const [x, y] of [[-10, -8], [10, -8], [0, -16]]) p.ball(x, y, 9, 9, '#68c854'); }],
  oats: ['Oats bowl', (p) => { p.path('M-20 -2H20Q16 16 0 16Q-16 16 -20 -2Z', '#4fb8f0'); for (let i = 0; i < 6; i++) p.dot(-12 + i * 5, -4 - i % 2 * 4, 4.5, 4, '#f0d490'); }],
  pumpkin_pie: ['Pumpkin pie', (p) => { p.path('M-22 12L0 -18L22 12Z', '#ff9234'); p.box(-22, 8, 44, 8, 4, '#d89a5a'); p.ball(0, -2, 6, 6, W); }],
  biscuit: ['Oat biscuit', (p) => { p.ball(0, 2, 19, 17, '#dca05a'); for (const [x, y] of [[-7, -4], [6, -6], [2, 6], [-8, 7]]) p.dot(x, y, 3, 3, '#a86c34'); }],
  cabbage: ['Cabbage', (p) => { p.ball(0, 2, 19, 17, '#88d468'); p.path('M-14 0Q0 -14 14 0M-10 8Q0 -4 10 8', null, '#589e42', 3); }],
  honey: ['Honey pot', (p) => { p.ball(0, 4, 17, 15, '#ffc832'); p.box(-14, -14, 28, 8, 3, '#c97828'); }],
  radish: ['Radish', (p) => { p.path('M0 -8Q-10 -20 -8 -26M0 -8Q10 -20 8 -26', null, '#5fae3f', 4); p.ball(0, 4, 15, 14, '#e84874'); p.ball(0, 14, 7, 5, W); }],
  acorn: ['Acorn', (p) => { p.ball(0, 6, 14, 14, '#c9884a'); p.path('M-16 0Q0 -18 16 0Z', '#7a4a2a'); p.line([[0, -10], [0, -20]], '#7a4a2a', 4); }],
  sock: ['Stripy sock', (p) => { p.path('M-10 -20H6V4L18 12Q22 20 10 20H0Q-10 18 -10 8Z', '#ff7aa8'); p.box(-10, -8, 16, 6, 1, '#ffd23a'); }],
};
export function feed(a) {
  const POOL = [['horse', ['apple', 'hay', 'carrot', 'oats', 'pear']], ['cow', ['hay', 'clover', 'turnip', 'cabbage', 'corn']], ['pig', ['turnip', 'cake', 'apple', 'pumpkin_pie', 'acorn']], ['goat', ['boot', 'sock', 'hay', 'carrot', 'biscuit']], ['donkey', ['carrot', 'pear', 'oats', 'hay']], ['alpaca', ['clover', 'apple', 'cabbage', 'radish']], ['pony', ['apple', 'oats', 'biscuit', 'carrot']], ['rabbit', ['carrot', 'clover', 'radish', 'berry']]];
  const chosen = shuffle(POOL).slice(0, 4), G = chosen.map(([k, l], i) => ({ k, i, want: shuffle(l).slice(0, 2), eat: 0, mood: 'happy', no: 0, hop: 0 }));
  const must = [...new Set(G.flatMap((g) => g.want))];
  const keysF = shuffle([...must, ...shuffle(Object.keys(FOOD).filter((k) => !must.includes(k)))].slice(0, Math.max(6, must.length))).slice(0, 8);
  let hand = null, geo = {}, left = 8, over = false; a.say('Breakfast', 'Give everybody what they are thinking about.');
  return { G, geo,
    draw(c, p, w, H, dt, top, t) { const T = w < 700; outdoors(p, w, H, a.S, t, a.q, a.wet, T ? .3 : .4); const cols = T ? 2 : 4; geo.m = G.map((g, i) => [w * ((i % cols + .5) / cols), T ? H * (.46 + Math.floor(i / 2) * .28) : H * .72]); const z = T ? 1.04 : Math.min(1.75, w / 720, H / 430);
      G.forEach((g, i) => { const [x, y] = geo.m[i], zz = z * (g.k === 'horse' ? .82 : g.k === 'cow' || g.k === 'donkey' || g.k === 'alpaca' ? .9 : g.k === 'rabbit' ? 1.35 : 1.12); g.eat = Math.max(0, g.eat - dt); g.no = Math.max(0, g.no - dt); g.hop = Math.max(0, g.hop - dt); beast(p, g.k, x - (g.k === 'horse' ? 26 : 16) * zz, y - 16 - Math.sin(g.hop * 3.14 * 2) * 16, zz, t + i, { mood: !g.want.length ? 'sleepy' : g.mood, eat: g.eat > 0, tilt: g.no ? Math.sin(t * 24) * .05 : 0, hat: a.farm.made.includes('hat') && g.k === 'cow' }); if (T || !i) fence(p, T ? (i % 2) * w / 2 - 6 : -10, T ? (i % 2 + 1) * w / 2 : w + 10, y + 10, T ? .9 : 1.5); const [bx, by] = [x + (T ? -44 : 30 * z), y - (g.k === 'horse' ? 172 : g.k === 'cow' || g.k === 'alpaca' ? 150 : g.k === 'goat' || g.k === 'donkey' ? 142 : 116) * zz * (T ? .92 : 1) - 22]; if (g.want.length) { const Y = Math.max(top + 34, by); p.box(bx - 34, Y - 32, 68, 62, 24, W); p.path(`M${bx - 10} ${Y + 26}L${bx - 14} ${Y + 42}L${bx + 8} ${Y + 28}Z`, W); p.at(bx, Y, () => FOOD[g.want[0]][1](p), { sx: 1 + Math.sin(t * 4 + i) * .06 }); } });
      const n = keysF.length, s = Math.min(104, (w - 16) / n), Y = H - (T ? 58 : 66); p.box(w / 2 - s * n / 2 - 12, Y - 26, s * n + 24, 100, 22, '#8a5a36'); p.box(w / 2 - s * n / 2 - 18, Y - 34, s * n + 36, 16, 8, '#c98a4a'); geo.f = keysF.map((k, i) => [w / 2 + (i - (n - 1) / 2) * s, Y - 6]); keysF.forEach((k, i) => p.at(...geo.f[i], () => FOOD[k][1](p), { sx: Math.min(1.25, s / 58) * (hand?.k === k ? .7 : 1), rot: Math.sin(t * 2 + i) * .05 })); if (hand) p.at(hand.x, hand.y, () => FOOD[hand.k][1](p), { sx: 1.6, rot: Math.sin(t * 9) * .12 }); },
    down(x, y) { const i = geo.f.findIndex(([a2, b]) => Math.abs(x - a2) < 48 && Math.abs(y - b) < 52); if (i >= 0) { hand = { k: keysF[i], x, y }; sfx('pop', { vol: .5 }); } else { const g = G.find((q, j) => near(x, y, geo.m[j][0], geo.m[j][1] - 70, 100)); if (g) { sfx(WHO[g.k].noise, { vol: .5 }); a.say(WHO[g.k].name, pick(WHO[g.k].lines.happy)); g.hop = .5; } } }, move(x, y) { if (hand) { hand.x = x; hand.y = y; } },
    up() { if (!hand || over) { hand = null; return; } const j = geo.m.findIndex(([x, y]) => Math.abs(hand.x - x) < Math.max(80, geo.m[1][0] - geo.m[0][0]) / 2 && hand.y < y + 40 && hand.y > y - 230), g = G[j], k = hand.k; hand = null; if (!g) return; const [x, y] = geo.m[j]; if (g.want[0] === k || (g.k === 'goat' && g.want.length)) { g.want.shift(); g.eat = 1.1; g.hop = .5; left--; sfx('eat'); sound.chime(7 - left); a.fx.burst(x + 40, y - 90, { n: 10, shapes: ['heart'], colours: ['#ff6f8f', '#ffb0cc'], gravity: -60, speed: 110, size: 7 }); if (g.k === 'goat' && (k === 'boot' || k === 'sock')) a.say('Delicious', 'Trouble has asked if there is another. They come in pairs.'); else if (!g.want.length) a.say(`${WHO[g.k].name} is full`, pick(['Burp. Pardon.', 'That hit the spot.', 'Now for a sit down.'])); if (!left) { over = true; sound.win(); setTimeout(() => a.done({}, 'Everybody fed', 'Nobody wanted the washing up.'), 1700); } } else if (g.want.length) { g.no = .6; sfx('squish', { rate: .8 }); a.say(WHO[g.k].name, pick(['Is there anything else?', 'Not today, thank you.', 'I would only push it round the plate.', 'That is somebody else\'s favourite.'])); } else a.say(WHO[g.k].name, 'Could not eat another thing. Well. No. No.'); } };
}

export function chicks(a, opts = {}) {
  const isBun = !!opts.bunny;
  const HIDE = [['bale', 'behind the hay'], ['bucket', 'in the bucket'], ['boot', 'in a welly'], ['barrow', 'in the wheelbarrow'], ['pot', 'in the flower pot'], ['churn', 'in the milk churn'], ['hat', 'under the hat'], ['cart', 'behind the cart wheel']], spots = HIDE.map(([k, say], i) => ({ k, say, i, chick: false, open: 0, wob: 0, t: rnd(0, 6) })); shuffle(spots).slice(0, 6).forEach((s) => { s.chick = true; }); let geo = [], found = 0, over = false, line = []; const wrong = ['Only a spider. She says good morning.', 'The cat was in there. He is not pleased.', 'Just a turnip. With a face.'];
  a.say(isBun ? 'Six bunnies, playing hide and seek' : 'Six chicks, playing hide and seek', 'Somebody keeps giggling. Tap to look.');
  const art = { bale: (p) => { p.box(-52, -66, 104, 68, 12, '#f0c860'); p.path('M-52 -46H52M-52 -24H52', null, '#d8a83e', 4); p.box(-30, -66, 10, 68, 1, '#c05a3a'); p.box(20, -66, 10, 68, 1, '#c05a3a'); }, bucket: (p) => { p.path('M-38 -56H38L28 2H-28Z', '#9ab0d0'); p.path('M-38 -56H-16L-14 2H-28Z', '#c4d4ea'); p.path('M-36 -54Q0 -96 36 -54', null, '#6a7898', 5); }, boot: (p) => { p.path('M-30 -78H8V-24Q42 -22 42 2H-30Z', '#e0483a'); p.box(-34, -4, 80, 10, 4, '#a02a24'); p.box(-34, -84, 46, 14, 5, '#ff7a6a'); }, barrow: (p) => { p.path('M-58 -58H44L24 -14H-36Z', '#4f9e6a'); p.path('M44 -56L78 -64', null, '#8a5a36', 8); p.dot(-34, -4, 15, 15, '#3a3358'); p.dot(-34, -4, 6, 6, '#ffd23a'); p.path('M24 -14L30 4', null, '#6a6288', 7); }, pot: (p) => { p.path('M-34 -50H34L24 2H-24Z', '#d8703a'); p.box(-40, -60, 80, 16, 5, '#e8885a'); }, churn: (p) => { p.path('M-28 2V-48Q-28 -58 -16 -64V-76H16V-64Q28 -58 28 -48V2Z', '#cfd6ea'); p.box(-22, -84, 44, 12, 5, '#a8b4cc'); p.box(-28, -36, 56, 6, 1, '#a8b4cc'); }, hat: (p) => { p.dot(0, -8, 62, 14, '#e8c060'); p.path('M-34 -10Q-32 -56 0 -56Q32 -56 34 -10Z', '#ffd97a'); p.path('M-34 -18Q0 -6 34 -18', null, '#3f8fc0', 9); }, cart: (p) => { p.dot(0, -44, 40, 40, '#8a5a36'); p.c.strokeStyle = '#a06a3c'; p.c.lineWidth = 12; p.c.beginPath(); p.c.arc(0, -44, 42, 0, 7); p.c.stroke(); for (let i = 0; i < 6; i++) p.at(0, -44, () => p.line([[0, 0], [0, -38]], '#c98a4a', 7), { rot: i * 1.047 }); p.dot(0, -44, 11, 11, '#8a5a36'); } };
  const drawPal = (p, t2) => isBun ? p.at(0, 0, () => DRAW.rabbit(p, t2, { mood: 'giggly' }), { sx: .68 }) : DRAW.chick(p, t2, {});
  return { spots, geo: () => geo,
    draw(c, p, w, H, dt, top, t) { inside(p, w, H, a.q, t, .42); const T = w < 700, cols = T ? 2 : 4, z = T ? 1.02 : Math.min(1.55, H / 500); geo = spots.map((s, i) => [w * ((i % cols + .5) / cols) + (Math.floor(i / cols) % 2 ? 12 : -12), T ? H * (.4 + Math.floor(i / 2) * .175) : H * (.6 + Math.floor(i / 4) * .3)]); spots.forEach((s, i) => { const [x, y] = geo[i]; s.wob = Math.max(0, s.wob - dt * 1.5); s.t += dt; const peek = s.chick && !s.open ? Math.max(0, Math.sin(s.t * .9 + s.i * 2) - .72) * 3.2 : 0; if (peek > .02 && !s.p) { s.p = 1; sfx(isBun ? 'bunny' : 'bird', { vol: .15, rate: 1.5 }); } if (peek < .02) s.p = 0; p.dot(x, y + 2, 60 * z, 9 * z, '#5a3a1a38'); if (s.chick && !s.gone) p.at(x, y - (({ bale: 66, bucket: 58, boot: 78, barrow: 58, pot: 60, churn: 84, hat: 56, cart: 86 })[s.k] - 48 + peek * 26 + s.open * 44) * z, () => drawPal(p, t + i), { sx: z * 1.7 }); p.at(x, y - (s.k === 'hat' ? s.open * 40 * z : 0), () => art[s.k](p), { sx: z, rot: Math.sin(t * 26) * s.wob * .14 + (peek > .2 ? Math.sin(t * 30) * .02 : 0) + (s.k === 'hat' ? -s.open * .4 : 0) }); });
      line.forEach((q, i) => { const X = 46 + i * 38, Y = H - 14; q.x += (X - q.x) * dt * 3; q.y += (Y - q.y) * dt * 4; p.at(q.x, q.y - Math.abs(Math.sin(t * 8 + i)) * 7, () => drawPal(p, t + i), { sx: 1.6 }); }); },
    down(x, y) { if (over) return; const i = geo.findIndex(([a2, b]) => Math.abs(x - a2) < 82 && y < b + 20 && y > b - 128), s = spots[i]; if (!s) return; s.wob = 1; if (s.open) { sfx('knock', { vol: .4 }); return; } s.open = 1; if (s.chick) { found++; sfx(isBun ? 'bunny-caught' : 'bird', { rate: isBun ? 1 : 1.6 }); sound.chime(found - 1); a.fx.burst(x, y - 30, { n: 14, colours: [isBun ? '#e6dff4' : '#ffe45c', W] }); a.say(found === 6 ? 'That is everybody' : pick(['Found you', 'There you are', 'Got one']), `Hiding ${s.say}.`); setTimeout(() => { s.gone = 1; line.push({ x: geo[i][0], y: geo[i][1] - 90 }); }, 700); if (found === 6) { over = true; sound.win(); setTimeout(() => a.done(isBun ? { veg: 4 } : {}, isBun ? 'Six bunnies, all found' : 'Six chicks, all found', isBun ? 'They left four carrots behind.' : 'They would like to hide again tomorrow. Same places, probably.'), 2400); } } else { sfx('boing', { vol: .4 }); a.say('Nobody', wrong.shift() ?? 'Nobody in there.'); } }, move() {}, up() {} };
}
export function bunny(a) { return chicks(a, { bunny: true }); }

// === NEW INTERACTIVE FARM CHORES ===
export function apples(a) {
  const list = Array.from({ length: 12 }, (_, i) => ({ x: .24 + (i % 4) * .17 + rnd(-.04, .04), y: .22 + Math.floor(i / 4) * .11 + rnd(-.02, .02), st: 'up', vy: 0, col: i % 3 === 0 ? '#84d04a' : '#e8404a' }));
  let got = 0, wob = 0, over = false, geo = [];
  a.say('Apple harvest', 'Tap the ripe apples or shake the tree to drop them into the basket.');
  return {
    draw(c, p, w, H, dt, top, t) {
      outdoors(p, w, H, a.S, t, a.q, a.wet, .62); wob = Math.max(0, wob - dt * 2.5);
      const tx = w * .5, ty = H * .86; p.box(tx - 32, ty - 280, 64, 280, 14, '#8a5a36');
      p.at(tx, ty - 290, () => { p.ball(-110, 20, 120, 90, '#4fa84a'); p.ball(110, 20, 120, 90, '#5fb850'); p.ball(0, -40, 140, 105, '#68c458'); }, { rot: Math.sin(t * 32) * wob * .06 });
      p.at(tx, H - 44, () => { p.path('M-90 -30H90L72 34H-72Z', '#c98a4a'); p.box(-96, -38, 192, 12, 6, '#e0a45c'); });
      geo = [];
      for (const q of list) {
        if (q.st === 'fall') { q.vy += 900 * dt; q.py += q.vy * dt; q.px += (tx - q.px) * dt * 2.4; if (q.py >= H - 64) { q.st = 'in'; got++; sfx('pop', { vol: .4 }); sound.chime(got % 12); a.fx.burst(tx, H - 70, { n: 6, colours: [q.col, '#ffe27a'] }); if (got === list.length && !over) { over = true; sound.win(); a.say('Brimming basket', 'Crunchy, shiny, and ready for apple pie.'); setTimeout(() => a.done({ veg: 8 }, 'Twelve crisp apples', 'Slow Coach is already eyeing the top one.'), 1700); } } }
        else if (q.st === 'up') { q.px = q.x * w + Math.sin(t * 28) * wob * 12; q.py = top + q.y * (H - top); }
        geo.push([q.px, q.py]);
        if (q.st !== 'in') { p.ball(q.px, q.py, 20, 19, q.col); p.line([[q.px, q.py - 18], [q.px + 4, q.py - 28]], '#8a5a36', 4); p.ball(q.px + 10, q.py - 22, 8, 4, '#5fae3f', -.4); }
      }
      bar(p, w, H, got / list.length, '#e8404a');
    },
    down(x, y) { if (over) return; let hit = false; list.forEach((q, i) => { if (q.st === 'up' && near(x, y, geo[i][0], geo[i][1], 38)) { q.st = 'fall'; q.vy = -80; hit = true; sfx('pop'); } }); if (!hit) { wob = 1; sfx('whoosh', { vol: .4 }); const up = list.filter((q) => q.st === 'up'); if (up.length) { const q = pick(up); q.st = 'fall'; q.vy = -40; } } },
    move() {}, up() {},
  };
}

export function honey(a) {
  const combs = Array.from({ length: 8 }, (_, i) => ({ i, done: 0 })); let got = 0, geo = [], over = false;
  a.say('Meadow honey', 'Tap each golden honeycomb gently to fill the honey jar.');
  return {
    draw(c, p, w, H, dt, top, t) {
      outdoors(p, w, H, a.S, t, a.q, a.wet, .48);
      const bx = w * .5, by = H * .52; p.ball(bx, by, 130, 140, '#ffd44a'); for (let y = -80; y <= 80; y += 36) p.line([[bx - 115, by + y], [bx + 115, by + y]], '#d89824', 5);
      geo = combs.map((q, i) => [bx + ((i % 4) - 1.5) * 58, by - 40 + Math.floor(i / 4) * 76]);
      combs.forEach((q, i) => { const [x, y] = geo[i]; p.ball(x, y, 22, 22, q.done ? '#d8a83c' : '#ffdf5a'); if (!q.done) p.dot(x - 6, y - 6, 6, 6, '#fff8c4'); });
      for (let i = 0; i < 4; i++) p.at(bx + Math.cos(t * 1.4 + i * 1.6) * 165, by - 30 + Math.sin(t * 2 + i) * 70, () => DRAW.bee(p, t + i), { sx: 1.1 });
      bar(p, w, H, got / combs.length, '#ffc832');
    },
    down(x, y) { if (over) return; combs.forEach((q, i) => { if (!q.done && near(x, y, geo[i][0], geo[i][1], 36)) { q.done = 1; got++; sfx('bee', { vol: .35 }); sound.chime(got); a.fx.burst(geo[i][0], geo[i][1], { n: 12, colours: ['#ffd23a', '#fff4a8'] }); if (got === combs.length) { over = true; sound.win(); a.say('Golden and gooey', 'Queen Buzzy approves.'); setTimeout(() => a.done({ veg: 6 }, 'Warm meadow honey', 'Sticky fingers, happy bees.'), 1600); } } }); },
    move() {}, up() {},
  };
}

export function fenceJob(a) {
  const rails = Array.from({ length: 6 }, (_, i) => ({ i, hits: 0, tilt: rnd(-.35, .35) })); let fixed = 0, geo = [], over = false;
  a.say('Mend the wobbly fence', 'Tap each loose fence board twice to hammer it straight.');
  return {
    draw(c, p, w, H, dt, top, t) {
      outdoors(p, w, H, a.S, t, a.q, a.wet, .46);
      beast(p, 'goat', w * .84, H * .78, 1.3, t, { left: true, mood: fixed === 6 ? 'shy' : 'giggly' });
      geo = rails.map((r, i) => [w * (.15 + (i % 3) * .26), H * (i < 3 ? .52 : .72)]);
      rails.forEach((r, i) => { const [x, y] = geo[i], ok = r.hits >= 2; p.at(x, y, () => { p.box(-76, -16, 152, 32, 6, ok ? '#f4e6cc' : '#d8a868', '#8a5a36', 3); for (const nx of [-58, 58]) p.dot(nx, 0, ok ? 5 : 8, ok ? 5 : 8, ok ? '#6a7288' : '#e8483a'); }, { rot: ok ? 0 : r.tilt * (1 - r.hits * .4) }); });
      bar(p, w, H, fixed / rails.length, '#ffd23a');
    },
    down(x, y) { if (over) return; rails.forEach((r, i) => { if (r.hits < 2 && Math.abs(x - geo[i][0]) < 84 && Math.abs(y - geo[i][1]) < 34) { r.hits++; sfx('knock', { rate: .9 + r.hits * .2 }); a.fx.burst(geo[i][0], geo[i][1], { n: 8, colours: ['#ffd23a', '#fff'] }); if (r.hits === 2) { fixed++; sound.chime(fixed); if (fixed === rails.length) { over = true; sound.win(); a.say('Sturdy as oak', 'Trouble will have to find another hobby.'); setTimeout(() => a.done({ wool: 2 }, 'Fence mended', 'Not a wobble left in it.'), 1600); } } } }); },
    move() {}, up() {},
  };
}
export { fenceJob as fence };

export function brush(a) {
  const burrs = Array.from({ length: 14 }, () => ({ x: rnd(-35, 65), y: rnd(-125, -60), gone: 0 })); let left = burrs.length, on = false, px = -99, py = 0, cx = 0, cy = 0, z = 1, over = false;
  a.say('Groom Slow Coach', 'Rub the brush over his mane and back to comb out all the burrs.');
  const sweep = (X, Y) => { if (over) return; const x = (X - cx) / z, y = (Y - cy) / z; for (const b of burrs) { if (!b.gone && near(x, y, b.x, b.y, 16)) { b.gone = 1; left--; a.hum('brush', .14, .5); sound.chime(burrs.length - left); a.fx.burst(X, Y, { n: 8, colours: ['#ffd23a', '#a8dc6a'] }); if (left === 0) { over = true; sfx('horse'); sound.win(); a.say('Silky smooth', 'Slow Coach looks ready for a rosette.'); setTimeout(() => a.done({ wool: 2 }, 'One gleaming horse', 'Not a single twig left in his fringe.'), 1800); } } } };
  return {
    draw(c, p, w, H, dt, top, t) {
      outdoors(p, w, H, a.S, t, a.q, a.wet); z = Math.min(w / 180, H * .56 / 150, 3.6); cx = w * .48; cy = H * .84;
      p.at(cx, cy, () => { DRAW.horse(p, t, { mood: over ? 'giggly' : 'happy' }); for (const b of burrs) if (!b.gone) p.ball(b.x, b.y, 6, 6, '#7a5234'); }, { sx: z });
      if (px > 0) p.at(px, py, () => { p.box(-26, -12, 52, 22, 8, '#c9743c'); for (let i = -20; i <= 20; i += 8) p.line([[i, 10], [i, 22]], '#ffe8a8', 4); }, { rot: on ? Math.sin(t * 24) * .15 : 0 });
      bar(p, w, H, 1 - left / burrs.length, '#ffd23a');
    },
    down(x, y) { on = true; px = x; py = y; sweep(x, y); }, move(x, y) { if (on) sweep(x, y); px = x; py = y; }, up() { on = false; },
  };
}

export function butter(a) {
  let fill = 0, dir = 1, py = 0, lastY = null, over = false;
  a.say('Churn the butter', 'Drag or tap up and down to pump the wooden butter churn.');
  const pump = () => { if (over) return; fill = Math.min(1, fill + .085); dir *= -1; sfx('squish', { rate: dir > 0 ? 1.2 : .9, vol: .45 }); sound.chime(Math.floor(fill * 10)); a.fx.burst(innerWidth * .5, innerHeight * .45, { n: 6, colours: ['#fff4b0', '#ffd23a'] }); if (fill >= 1) { over = true; sound.win(); a.say('Golden butter!', 'Smooth, creamy, and ready for hot toast.'); setTimeout(() => a.done({ milk: 3 }, 'Fresh farmhouse butter', 'Three creamy tubs for the kitchen.'), 1700); } };
  return {
    draw(c, p, w, H, dt, top, t) {
      inside(p, w, H, a.q, t, .74); py += (dir * 26 - py) * Math.min(1, dt * 12);
      const cx = w * .5, cy = H * .68; p.line([[cx, cy - 160 + py], [cx, cy - 40]], '#8a5a36', 14); p.box(cx - 34, cy - 172 + py, 68, 18, 8, '#c98a4a');
      p.path(`M${cx - 64} ${cy + 70}L${cx - 50} ${cy - 74}H${cx + 50}L${cx + 64} ${cy + 70}Z`, '#d8a05a', '#8a5a36', 5);
      p.box(cx - 54, cy - 30, 108, 14, 3, '#6a7288'); p.box(cx - 60, cy + 28, 120, 14, 3, '#6a7288');
      bar(p, w, H, fill, '#ffd23a');
    },
    down(x, y) { lastY = y; pump(); }, move(x, y) { if (lastY !== null && Math.abs(y - lastY) > 42) { lastY = y; pump(); } }, up() { lastY = null; },
  };
}

export function jam(a) {
  let stir = 0, angle = 0, lastA = null, over = false;
  a.say('Stir the berry jam', 'Swirl the wooden spoon round and round the bubbling pot.');
  return {
    draw(c, p, w, H, dt, top, t) {
      inside(p, w, H, a.q, t, .76); const cx = w * .5, cy = H * .62;
      p.ball(cx, cy, 128, 106, '#4a4458'); p.ball(cx, cy - 4, 108, 86, '#e83864');
      for (let i = 0; i < 6; i++) { const r = 34 + i * 10; p.dot(cx + Math.cos(angle + i * 1.1) * r, cy - 4 + Math.sin(angle + i * 1.1) * r * .75, 11, 9, i % 2 ? '#ff6a94' : '#b81c44'); }
      const sx = cx + Math.cos(angle) * 58, sy = cy - 4 + Math.sin(angle) * 42; p.line([[sx, sy], [sx + 34, sy - 92]], '#c98a4a', 12); p.ball(sx, sy, 18, 14, '#e0a45c');
      bar(p, w, H, stir, '#ff6a94');
    },
    down(x, y) { lastA = Math.atan2(y - innerHeight * .62, x - innerWidth * .5); if (!over) { stir = Math.min(1, stir + .07); angle += .6; sfx('bubbles', { vol: .35 }); if (stir >= 1) { over = true; sound.win(); a.say('Jam is set!', 'Sweet, glossy, and bubbling gently.'); setTimeout(() => a.done({ veg: 6 }, 'Six jars of berry jam', 'Monday tried to lick the spoon.'), 1600); } } },
    move(x, y) { if (lastA === null || over) return; const na = Math.atan2(y - innerHeight * .62, x - innerWidth * .5); let d = na - lastA; while (d > 3.14) d -= 6.28; while (d < -3.14) d += 6.28; lastA = na; angle += d; stir = Math.min(1, stir + Math.abs(d) * .045); a.hum('bubbles', .28, .35); if (stir >= 1) { over = true; sound.win(); a.say('Jam is set!', 'Sweet, glossy, and bubbling gently.'); setTimeout(() => a.done({ veg: 6 }, 'Six jars of berry jam', 'Monday tried to lick the spoon.'), 1600); } },
    up() { lastA = null; },
  };
}

export function bake(a) {
  const items = [['Flour', '#fff8e8'], ['Eggs', '#ffd97a'], ['Milk', '#dff0ff'], ['Butter', '#ffe25a'], ['Raisins', '#6a4458'], ['A pinch of magic', '#ff8fc4']].map(([name, col], i) => ({ name, col, i, in: 0 }));
  let got = 0, geo = [], over = false;
  a.say('Bake barn scones', 'Tap each ingredient to pop it into the mixing bowl.');
  return {
    draw(c, p, w, H, dt, top, t) {
      inside(p, w, H, a.q, t, .72); const cx = w * .5, cy = H * .72;
      p.path(`M${cx - 110} ${cy - 40}H${cx + 110}Q${cx + 92} ${cy + 58} ${cx} ${cy + 58}Q${cx - 92} ${cy + 58} ${cx - 110} ${cy - 40}Z`, '#5fc4f0');
      if (got) p.dot(cx, cy - 36, 94, 22, '#fff0c8');
      geo = items.map((q, i) => [w * (.15 + i * .14), top + 90 + (i % 2) * 32]);
      items.forEach((q, i) => { if (q.in) return; const [x, y] = geo[i]; p.ball(x, y + Math.sin(t * 3 + i) * 5, 34, 30, q.col); p.text(q.name, x, y + 48, 16, W); });
      bar(p, w, H, got / items.length, '#ff8fc4');
    },
    down(x, y) { if (over) return; items.forEach((q, i) => { if (!q.in && near(x, y, geo[i][0], geo[i][1], 44)) { q.in = 1; got++; sfx('pop', { vol: .5 }); sound.chime(got); a.fx.burst(innerWidth * .5, innerHeight * .68, { n: 12, colours: [q.col, '#fff'] }); a.say(q.name, `${items.length - got} left to pop in.`); if (got === items.length) { over = true; sound.win(); a.say('Out of the oven!', 'Warm scones for the whole farmyard.'); setTimeout(() => a.done({ eggs: 4 }, 'Fresh barn scones', 'Still warm, with extra butter.'), 1700); } } }); },
    move() {}, up() {},
  };
}

export function weed(a) {
  const spots = Array.from({ length: 12 }, (_, i) => ({ x: .14 + (i % 4) * .24, y: .42 + Math.floor(i / 4) * .17, weed: i % 3 !== 0, gone: 0 }));
  const total = spots.filter((s) => s.weed).length; let pulled = 0, geo = [], over = false;
  a.say('Pull the cheeky weeds', 'Tap the dandelions to yank them out. Leave the carrots alone!');
  return {
    draw(c, p, w, H, dt, top, t) {
      outdoors(p, w, H, a.S, t, a.q, a.wet, .32); p.box(w * .06, H * .34, w * .88, H * .56, 22, '#7a4c2c');
      geo = spots.map((s) => [s.x * w, s.y * H]);
      spots.forEach((s, i) => { const [x, y] = geo[i]; if (s.gone) return; if (s.weed) { p.path(`M${x} ${y}V${y - 28}M${x} ${y - 8}L${x - 16} ${y - 22}M${x} ${y - 8}L${x + 16} ${y - 22}`, null, '#68b848', 5); p.ball(x, y - 34, 15, 15, '#ffd23a'); } else p.at(x, y, () => crop(p, 'carrot', 2, t), { sx: 1.3 }); });
      bar(p, w, H, pulled / total, '#7fdc6a');
    },
    down(x, y) { if (over) return; spots.forEach((s, i) => { if (!s.gone && near(x, y, geo[i][0], geo[i][1] - 18, 42)) { if (s.weed) { s.gone = 1; pulled++; sfx('pop'); sound.chime(pulled); a.fx.burst(geo[i][0], geo[i][1] - 20, { n: 10, colours: ['#ffd23a', '#7fdc6a'] }); if (pulled === total) { over = true; sound.win(); a.say('Tidy veg patch!', 'The carrots have room to stretch.'); setTimeout(() => a.done({ veg: 8 }, 'Spotless garden', 'Eight extra crunchy carrots found underneath.'), 1600); } } else { sfx('boing', { vol: .4 }); a.say('Oops, that is a carrot!', 'Leave the orange ones to grow.'); } } }); },
    move() {}, up() {},
  };
}

export function scarecrow_dress(a) {
  const parts = [['Straw hat', '#e8c060'], ['Blue jumper', '#4fb8f0'], ['Red scarf', '#e8483a'], ['Green wellies', '#5fae3f'], ['Big smile', '#ffd23a']].map(([name, col], i) => ({ name, col, i, on: 0 }));
  let got = 0, geo = [], over = false;
  a.say('Dress the scarecrow', 'Tap each piece of clothing to dress up the scarecrow.');
  return {
    draw(c, p, w, H, dt, top, t) {
      outdoors(p, w, H, a.S, t, a.q, a.wet, .5); const cx = w * .5, cy = H * .78;
      p.path(`M${cx} ${cy}V${cy - 180}M${cx - 70} ${cy - 130}H${cx + 70}`, null, '#8a5a36', 12);
      if (parts[1].on) p.path(`M${cx - 66} ${cy - 144}H${cx + 66}V${cy - 108}H${cx + 36}V${cy - 54}H${cx - 36}V${cy - 108}H${cx - 66}Z`, '#4fb8f0');
      if (parts[2].on) p.box(cx - 34, cy - 154, 68, 18, 6, '#e8483a');
      if (parts[3].on) { p.box(cx - 32, cy - 30, 24, 30, 6, '#5fae3f'); p.box(cx + 8, cy - 30, 24, 30, 6, '#5fae3f'); }
      p.ball(cx, cy - 178, 32, 30, '#f0d8a0'); p.dot(cx - 10, cy - 182, 4, 4, I); p.dot(cx + 10, cy - 182, 4, 4, I);
      if (parts[4].on) p.curve(cx - 14, cy - 166, cx, cy - 154, cx + 14, cy - 166, I, 4);
      if (parts[0].on) p.path(`M${cx - 48} ${cy - 198}H${cx + 48}L${cx + 22} ${cy - 210}L${cx + 14} ${cy - 238}H${cx - 14}L${cx - 22} ${cy - 210}Z`, '#e8c060');
      geo = parts.map((q, i) => [w * (.14 + i * .18), H - 72]);
      parts.forEach((q, i) => { if (q.on) return; const [x, y] = geo[i]; p.box(x - 42, y - 24, 84, 48, 16, q.col); p.text(q.name, x, y, 14, I); });
      bar(p, w, H, got / parts.length, '#ffd23a');
    },
    down(x, y) { if (over) return; parts.forEach((q, i) => { if (!q.on && Math.abs(x - geo[i][0]) < 46 && Math.abs(y - geo[i][1]) < 30) { q.on = 1; got++; sfx('piece-place'); sound.chime(got); a.fx.burst(innerWidth * .5, innerHeight * .5, { n: 12, colours: [q.col, '#fff'] }); if (got === parts.length) { over = true; sound.win(); a.say('Looking smart!', 'Even the crows are clapping.'); setTimeout(() => a.done({ veg: 6 }, 'Smartest scarecrow', 'Ready to guard the pumpkins.'), 1600); } } }); },
    move() {}, up() {},
  };
}

export function lanterns(a) {
  const list = Array.from({ length: 8 }, (_, i) => ({ x: .12 + (i % 4) * .25, y: .32 + Math.floor(i / 4) * .3, lit: 0 }));
  let got = 0, geo = [], over = false;
  a.say('Light the barn lanterns', 'Tap each lantern to switch on a warm golden glow.');
  return {
    draw(c, p, w, H, dt, top, t) {
      outdoors(p, w, H, a.S, t, .92, false, .52);
      geo = list.map((l) => [l.x * w, l.y * H]);
      list.forEach((l, i) => { const [x, y] = geo[i]; p.line([[x, y - 44], [x, y - 22]], '#5a4438', 4); if (l.lit) p.glow(x, y, 76 + Math.sin(t * 4 + i) * 8, '#ffd86a', .85); p.box(x - 18, y - 22, 36, 44, 10, l.lit ? '#fff2a0' : '#6a6884', '#4a3830', 4); });
      bar(p, w, H, got / list.length, '#ffd86a');
    },
    down(x, y) { if (over) return; list.forEach((l, i) => { if (!l.lit && near(x, y, geo[i][0], geo[i][1], 48)) { l.lit = 1; got++; sfx('sparkle', { vol: .45 }); sound.chime(got); a.fx.burst(geo[i][0], geo[i][1], { n: 12, colours: ['#fff2a0', '#ffd23a'] }); if (got === list.length) { over = true; sound.win(); a.say('Cosy and bright', 'Even Betty the Owl can see her teacup.'); setTimeout(() => a.done({ milk: 2 }, 'All lanterns lit', 'The whole farmyard looks like a storybook.'), 1600); } } }); },
    move() {}, up() {},
  };
}

export function bed(a) {
  const G = [['cow', .9], ['horse', .8], ['pig', 1.2], ['sheep', 1.15], ['goat', 1.05], ['dog', 1.3]].map(([k, z], i) => ({ k, z, i, up: 0 })), NIGHT = ['Night night.', 'Mmf.', 'Mind the lamp.', 'One more story? No? All right.', 'I was asleep already.', 'Same again tomorrow, please.']; let geo = [], hand = null, n = 0, lamp = 1, out = false; a.say('Bedtime', 'Pull a blanket up over everybody.');
  return { geo: () => geo, G,
    draw(c, p, w, H, dt, top, t) { inside(p, w, H, 1, t, .5); c.fillStyle = `rgba(20,16,70,${.62 - lamp * .32})`; c.fillRect(0, 0, w, H); const T = w < 700, cols = T ? 2 : 3, z = T ? .74 : Math.min(1.35, H / 560); geo = G.map((g, i) => [w * ((i % cols + .5) / cols), H * (T ? .4 + Math.floor(i / 2) * .22 : .56 + Math.floor(i / 3) * .36)]); G.forEach((g, i) => { const [x, y] = geo[i], bw = Math.min(w / cols - 16, 270 * z); p.box(x - bw / 2, y - 14 * z, bw, 34 * z, 12, '#e8c060'); p.box(x - bw / 2 - 6, y - 74 * z, 12, 100 * z, 5, '#8a5a36'); p.box(x + bw / 2 - 6, y - 74 * z, 12, 100 * z, 5, '#8a5a36'); g.s = (g.s ?? 0) + ((g.up ? 1 : 0) - (g.s ?? 0)) * dt * 6; const off = hand === g ? clamp((g.y0 - g.y) / 70, 0, 1) : g.s, zz = z * g.z; c.save(); c.beginPath(); c.rect(x - bw / 2, y - 190 * z, bw + 30, 190 * z + 4); c.clip(); p.at(x - 8, y + 14 * zz + (g.k === 'horse' || g.k === 'cow' ? 26 : 8) * zz, () => DRAW[g.k](p, g.up ? t * .4 : t, { shut: g.up, mood: 'sleepy', wool: 1 }), { sx: zz }); c.restore(); const by = y - (6 + off * 44) * z, col = ['#e8604c', '#4fb8f0', '#ffc23a', '#8f7ae0', '#5fc48a', '#ff8fc4'][i]; p.box(x - bw / 2 + 5, by, bw - 10, y + 22 * z - by, 12, col); for (let j = 0; j < 5; j++) p.box(x - bw / 2 + 12 + j * (bw - 24) / 5, by + 10, (bw - 24) / 5 - 6, 8, 3, '#ffffff60'); p.box(x - bw / 2 + 3, by - 5, bw - 6, 13, 6, W); if (g.up) { const q = (t * .4 + i * .3) % 1; p.text('z', x + 50 * z + q * 20, y - 100 * z - q * 34, 16 + q * 14, `rgba(255,255,255,${1 - q})`); } }); if (out) lamp = Math.max(0, lamp - dt * .7); },
    down(x, y) { const i = geo.findIndex(([a2, b]) => Math.abs(x - a2) < 130 && Math.abs(y - b + 30) < 78); if (i >= 0 && !G[i].up) { hand = G[i]; hand.y0 = y; hand.y = y; } }, move(x, y) { if (hand) { hand.y = y; if (hand.y0 - y > 55) tuck(hand); } }, up() { if (hand) tuck(hand); } };
  function tuck(g) { hand = null; if (g.up) return; g.up = 1; g.s = .6; n++; sfx('whoosh', { vol: .3 }); sound.chime(6 - n); a.say(WHO[g.k].name, NIGHT[g.i]); if (n === 6) { out = true; setTimeout(() => { sfx('click-switch'); }, 700); setTimeout(() => a.done(null), 2400); } }
}

export const STARS = [
  ['The Great Hen', [[.2, .5], [.3, .72], [.55, .76], [.72, .55], [.7, .32], [.84, .28], [.66, .2], [.56, .42], [.36, .44], [.2, .5]]],
  ['The Big Wellington', [[.3, .15], [.52, .15], [.53, .58], [.8, .66], [.8, .82], [.3, .82], [.3, .15]]],
  ['The Lost Sock', [[.4, .12], [.62, .14], [.6, .52], [.42, .78], [.2, .74], [.24, .58], [.42, .46], [.4, .12]]],
  ['The Sleepy Pig', [[.15, .5], [.3, .32], [.6, .3], [.72, .16], [.76, .34], [.88, .46], [.76, .6], [.7, .8], [.62, .64], [.36, .66], [.3, .82], [.26, .62], [.15, .5]]],
  ['The Teapot', [[.2, .4], [.34, .56], [.36, .74], [.68, .74], [.72, .5], [.84, .46], [.82, .64], [.7, .66], [.7, .42], [.5, .3], [.34, .42], [.2, .4]]],
  ['The Tractor', [[.16, .76], [.16, .52], [.3, .5], [.32, .24], [.56, .24], [.58, .48], [.84, .5], [.84, .76], [.16, .76]]],
  ['The Cat Who Runs Everything', [[.3, .82], [.28, .4], [.3, .16], [.42, .3], [.56, .3], [.68, .16], [.7, .4], [.68, .82], [.3, .82]]],
  ['The Golden Barn', [[.2, .8], [.2, .44], [.34, .26], [.5, .16], [.66, .26], [.8, .44], [.8, .8], [.2, .8]]],
  ['The Dancing Duck', [[.2, .58], [.42, .72], [.66, .68], [.74, .48], [.66, .28], [.82, .24], [.64, .18], [.54, .42], [.28, .42], [.2, .58]]],
  ['The Mighty Carrot', [[.5, .86], [.34, .42], [.42, .28], [.34, .16], [.5, .24], [.66, .16], [.58, .28], [.66, .42], [.5, .86]]],
  ['The Woolly Cloud', [[.2, .62], [.24, .42], [.4, .34], [.52, .24], [.68, .34], [.82, .44], [.8, .64], [.52, .68], [.2, .62]]],
  ['The Spinning Windmill', [[.36, .82], [.42, .46], [.22, .24], [.48, .38], [.74, .2], [.58, .46], [.64, .82], [.36, .82]]],
  ['The Singing Cockerel', [[.22, .66], [.28, .4], [.48, .44], [.58, .22], [.7, .18], [.82, .28], [.68, .4], [.62, .7], [.34, .74], [.22, .66]]],
  ['The Honey Jar', [[.34, .2], [.66, .2], [.62, .32], [.76, .52], [.7, .8], [.3, .8], [.24, .52], [.38, .32], [.34, .2]]],
  ['The Spotted Cow', [[.16, .6], [.24, .38], [.62, .36], [.76, .24], [.86, .4], [.78, .58], [.7, .78], [.6, .62], [.34, .64], [.26, .8], [.16, .6]]],
  ['The Tin Bucket', [[.26, .28], [.5, .14], [.74, .28], [.66, .8], [.34, .8], [.26, .28]]],
  ['The Little Crown', [[.2, .74], [.18, .32], [.38, .5], [.5, .24], [.62, .5], [.82, .32], [.8, .74], [.2, .74]]],
  ['The Wheelbarrow', [[.2, .36], [.5, .36], [.76, .54], [.68, .72], [.44, .72], [.32, .54], [.2, .36]]],
  ['The Warm Scarf', [[.24, .26], [.76, .26], [.76, .44], [.64, .44], [.64, .82], [.48, .82], [.48, .44], [.24, .44], [.24, .26]]],
  ['The Crescent Pie', [[.62, .18], [.34, .28], [.22, .52], [.34, .76], [.64, .82], [.48, .62], [.48, .38], [.62, .18]]],
  ['The Happy Hound', [[.18, .62], [.28, .42], [.58, .42], [.68, .24], [.82, .28], [.78, .46], [.68, .56], [.64, .8], [.52, .62], [.34, .64], [.28, .8], [.18, .62]]],
];
export function stars(a) {
  const [name, pts] = STARS[(a.farm.day - 1) % STARS.length]; let on = 0, geo = [], end = 0; a.say('Nearly asleep', 'Join up the stars. Start with the winking one.');
  return { geo: () => geo, on: () => on,
    draw(c, p, w, H, dt, top, t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0f1444'); g.addColorStop(1, '#5a4a9e'); c.fillStyle = g; c.fillRect(0, 0, w, H); for (let i = 0; i < 90; i++) { c.globalAlpha = .4 + Math.sin(t * 2 + i) * .3; c.fillStyle = W; c.fillRect((i * 197) % w, (i * 83) % (H * .86), 2.4, 2.4); } c.globalAlpha = 1; c.fillStyle = '#1a1c50'; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= w + 20; x += 20) c.lineTo(x, H * .9 - Math.sin(x * .006) * 20); c.lineTo(w, H); c.fill(); p.at(w * .2, H * .9, () => { p.path('M-50 0V-44L0 -84L50 -44V0Z', '#141644'); p.box(-10, -40, 20, 18, 3, '#ffd87a'); }); const s = Math.min(w * .92, H * .78), x0 = w / 2 - s / 2, y0 = H * .46 - s / 2 + top * .3; geo = pts.map(([x, y]) => [x0 + x * s, y0 + y * s]); if (on > 1) { p.line(geo.slice(0, on), '#fff2b0', 4); if (end) { end += dt; c.save(); c.globalAlpha = Math.min(.35, end * .3); c.fillStyle = '#fff2b0'; c.beginPath(); for (const q of geo) c.lineTo(...q); c.fill(); c.restore(); } } geo.forEach(([x, y], i) => { const lit = i < on, nx = i === on; if (i === geo.length - 1 && !nx) return; p.glow(x, y, nx ? 44 + Math.sin(t * 6) * 10 : 24, '#fff2b0', lit || nx ? .9 : .4); p.at(x, y, () => p.path('M0 -13L4 -4 13 0 4 4 0 13 -4 4 -13 0 -4 -4Z', lit || nx ? '#fff6c8' : '#c8c4f0'), { rot: t * .3, sx: nx ? 1.5 : 1 }); }); },
    down(x, y) { this.move(x, y); }, move(x, y) { if (end) return; const q = geo[on]; if (q && near(x, y, q[0], q[1], 40)) { on++; sfx('star', { vol: .4 }); sound.chime(on - 1); a.fx.burst(q[0], q[1], { n: 6, colours: ['#fff2b0'] }); if (on === geo.length) { end = .01; sfx('magic'); a.say(name, 'You found it. Night night, farm.'); setTimeout(() => a.done(null), 3000); } } }, up() {} };
}
