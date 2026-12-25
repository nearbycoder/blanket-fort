import { h, $, ready, stage, button, iconButton, save, sound, score, toast, rnd, pick, clamp, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { COURSES, CUPS, BOATS, start, tick, lay } from './race.js';
import { boat, duck, room, LOOKS } from './art.js';

const me = await ready, fluff = me?.bunny?.fluff ?? '#ffd6ea', IDS = Object.keys(BOATS), DT = 1 / 60;
let got = await save.get('stars', {}), set = { players: 1, pace: 'easy', boats: ['tub', 'mallard'], ...(await save.get('set', {})) }, best = await save.get('best', {}), g = start(0, [{ boat: 'tub' }]), mode = 'dock', S, t = 0, acc = 0, scene = null, sceneOf = -1, course = 0, cup = null, views = [], fx = [sparks(), sparks()], touches = new Map(), held = new Set(), count = 9, wake = [], ended = false, shimmer = [], activeCup = 0, showAll = false;
const stars = () => Object.values(got).reduce((a, b) => a + b, 0), has = (b) => BOATS[b] && BOATS[b].need <= stars(), NTH = ['', '1st', '2nd', '3rd', '4th'], keepSet = () => save.set('set', set);
for (let i = 0; i < 2; i++) if (!has(set.boats[i])) set.boats[i] = 'tub';

// ---------- a race
function race(ci, inCup = null) {
  course = ci; activeCup = Math.floor(ci / 4); cup = inCup; g = start(ci, set.boats.slice(0, set.players).map((b) => ({ boat: b })), set.pace); g.t = -3.900; mode = 'race'; ended = false; acc = 0; count = 9; wake = g.boats.map(() => []); fx = [sparks(), sparks()]; dock.hidden = card.hidden = true; out.hidden = false;
  views = g.boats.filter((b) => b.me).map((b) => ({ b, x: b.x, y: b.y, z: 1 })); touches.clear();
  if (sceneOf !== ci) { sceneOf = ci; scene = room(g, S.w < 700 ? .75 : 1); shimmer = g.T.filter((_, i) => i % 3 === 0).map((p, i) => { const k = (Math.sin(i * 12.9) * .5) * g.C.wide * .82; return [p[0] - p[3] * k, p[1] + p[2] * k, i * 1.700, Math.atan2(p[3], p[2])]; }); }
}
const steer = () => { const two = views.length > 1, K = (a) => a.some((q) => held.has(q)); views.forEach((v, i) => { const L = two ? (i ? ['ArrowLeft'] : ['a']) : ['a', 'ArrowLeft'], R = two ? (i ? ['ArrowRight'] : ['d']) : ['d', 'ArrowRight'], D = two ? (i ? ['ArrowDown'] : ['s']) : ['s', 'ArrowDown'], b = v.b; b.aim = null; b.steer = (K(R) ? 1 : 0) - (K(L) ? 1 : 0); b.brake = K(D); for (const p of touches.values()) if (p.v === i) b.aim = [(p.x - v.sx - v.sw / 2) / v.z + v.x, (p.y - v.sy - v.sh / 2) / v.z + v.y]; }); };
const all = (f) => fx.slice(0, views.length).forEach(f);
function hear() {
  for (const [k, b, q] of g.news) {
    const mine = b?.me, near = mine || views.some((v) => b && Math.hypot(v.b.x - b.x, v.b.y - b.y) < 420), vol = mine ? 1 : .35; if (b && !near) continue;
    if (k === 'go') { sfx('go'); } else if (k === 'zoom') { sfx('whoosh', { vol: .6 * vol, rate: 1.100 }); if (mine) { sfx('slide-ice', { vol: .3 }); all((f) => f.words(b.x, b.y - 40, q ? 'Fizz!' : pick(['Slippy!', 'Wheee!', 'Soap!']), '#fff', 17)); } }
    else if (k === 'bubble') { if (mine) { sfx('bubble', { rate: 1 + b.fizz * .1 }); sound.chime(b.fizz); } all((f) => f.burst(q.p[0], q.p[1], { n: 7, shapes: ['ring'], colours: ['#fff', '#bff4ff'], speed: 130, gravity: -60, size: 5 })); }
    else if (k === 'wall') { if (mine) { sfx('splash', { vol: clamp(q / 600, .1, .5), rate: 1.300 }); if (q > 130) fx[b.me - 1]?.shake(4); } all((f) => f.burst(b.x, b.y, { n: 7, shapes: ['dot'], colours: ['#fff', '#d0f6ff'], speed: 170 })); }
    else if (k === 'bonk') { if (mine || q.me) sfx('bounce', { vol: .6, rate: rnd(.9, 1.200) }); all((f) => f.burst((b.x + q.x) / 2, (b.y + q.y) / 2, { n: 9, shapes: ['star', 'dot'], colours: ['#fff', '#ffd23a'], speed: 190 })); }
    else if (k === 'duck') { sfx(Math.random() < .3 ? 'duck' : 'squeak', { vol: .7 * vol }); all((f) => f.words(q.x, q.y - 26, pick(['Squeak!', 'Quack', 'Excuse me', 'Oi!']), '#7a4a00', 14)); } else if (k === 'pad' && mine) sfx('squish', { vol: .4 });
    else if (k === 'lap' && mine) { sfx('bell-bike', { vol: .7 }); all((f) => f.words(b.x, b.y - 60, b.lap === g.C.laps ? 'Last lap!' : `Lap ${b.lap}`, '#fff', 22)); } else if (k === 'done' && mine) { sfx(b.done === 1 ? 'applause' : 'star'); all((f) => f.burst(b.x, b.y, { n: 50, speed: 420 })); }
  }
}
function finish() {
  ended = true; const who = g.boats.filter((b) => b.me), top = Math.min(...who.map((b) => b.done)), st = top === 1 ? 3 : top === 2 ? 2 : 1, was = stars(); if (st > (got[course] ?? 0)) { got[course] = st; save.set('stars', got); } const lap = Math.round(who[0].time * 10) / 10; if (!best[course] || lap < best[course]) { best[course] = lap; save.set('best', best); }
  for (const b of g.boats) if (!b.done) b.guess = g.place + 1 + g.order.filter((q) => !q.done).indexOf(b); const table = [...g.boats].sort((a, b) => (a.done || a.guess) - (b.done || b.guess)), PTS = [10, 7, 5, 3], fresh = IDS.filter((b) => BOATS[b].need > was && has(b)), name = (b) => (b.me ? (set.players > 1 ? `Player ${b.me}` : me?.me?.name ?? 'You') : b.name);
  const keyOf = (b) => (b.me ? 'p' + b.me : b.who?.id ?? b.id);
  if (cup) table.forEach((b, i) => { const k = keyOf(b); cup.points[k] = (cup.points[k] ?? 0) + PTS[i]; });
  setTimeout(() => {
    if (top === 1) sound.win(); else sound.good(); const say = (b, i) => (b.me ? (b.done === 1 ? 'Soaking wet and very proud.' : 'Splendid splashing.') : i === 0 ? b.good : b.bad); const last = cup && cup.at >= cup.races.length - 1; let rows = table.map((b, i) => ({ n: name(b), s: say(b, i), p: cup ? `+${PTS[i]}` : b.time ? `${b.time.toFixed(1)}s` : '', me: b.me }));
    if (last) { const tot = table.map((b) => ({ n: name(b), p: cup.points[keyOf(b)], me: b.me, b })).sort((a, b) => b.p - a.p); rows = tot.map((r, i) => ({ ...r, s: say(r.b.me ? { me: 1, done: i + 1 } : r.b, i), p: `${r.p}` })); if (rows[0].me) { sfx('applause'); sound.win(); } const mine = rows.find((r) => r.me); score('bathtub-racers', +mine.p); }
    card.hidden = false; card.firstChild.replaceChildren(...[h('h1', last ? (rows[0].me ? `${cup.name} is yours!` : `${cup.name}: ${NTH[rows.findIndex((r) => r.me) + 1]}`) : top === 1 ? pick(['First!', 'By a whisker!', 'Champion of the bath']) : `${NTH[top]}!`), h('div', { class: 'board' }, rows.map((r, i) => h('div', { class: r.me ? 'you' : '' }, h('b', NTH[i + 1]), h('span', r.n, h('small', r.s)), h('span', String(r.p))))), fresh.length > 0 && h('p', { style: 'font-weight:700' }, `${fresh.length > 1 ? 'New boats' : 'New boat'}: ${fresh.map((f) => BOATS[f].name).join(', ')}!`),
      h('div', { class: 'row', style: 'justify-content:center' }, cup && !last ? button('Next race', () => race(cup.races[++cup.at], cup), { class: 'btn big' }) : button(last ? 'To the shelf' : course + 1 < COURSES.length && !cup ? 'Next course' : 'To the shelf', () => (last || course + 1 >= COURSES.length ? shelf() : race(course + 1)), { class: 'btn big' }), !cup && button('Again', () => race(course), { class: 'btn soft' }), !last && button('Shelf', shelf, { class: 'btn soft' }))].filter(Boolean));
  }, calm ? 600 : 1900);
}

// ---------- drawing
function draw(c, w, hh, dt) {
  t += dt; if (mode !== 'race') { idle(c, w, hh); return; } steer(); acc += dt; let k = 0; while (acc >= DT && k++ < 5) { acc -= DT; tick(g, DT); hear(); } if (k >= 5) acc = 0; if (g.over && !ended) finish();
  const n = Math.ceil(-g.t); if (n !== count && n <= 3 && n >= 1) { sfx('countdown'); } count = n; const two = views.length > 1, side = w > hh;
  g.boats.forEach((b, i) => { const W = wake[i], p = W[0], sp = Math.hypot(b.vx, b.vy); if (sp > 40 && (!p || Math.hypot(p[0] - b.x, p[1] - b.y) > 15)) { W.unshift([b.x - Math.cos(b.a) * 20, b.y - Math.sin(b.a) * 20, 0, b.zoom > 0 ? 1 : 0, b.a]); if (W.length > 26) W.pop(); } for (const q of W) q[2] += dt; });
  views.forEach((v, i) => { v.sw = two && side ? w / 2 : w; v.sh = two && !side ? hh / 2 : hh; v.sx = two && side ? i * w / 2 : 0; v.sy = two && !side ? i * hh / 2 : 0; const b = v.b, zz = clamp(Math.min(v.sw, v.sh * 1.050) / 540, .6, 1.250) * (b.zoom > 0 && !calm ? .92 : 1) * (g.t < 0 ? 1.120 : 1), q = Math.min(1, dt * 4.500); v.z += (zz - v.z) * Math.min(1, dt * 3); v.x += (b.x + b.vx * .34 - v.x) * q; v.y += (b.y + b.vy * .34 - v.y) * q; view1(c, v, i, dt); });
  if (two) { c.fillStyle = '#fff'; side ? c.fillRect(w / 2 - 3, 0, 6, hh) : c.fillRect(0, hh / 2 - 3, w, 6); }
}
function view1(c, v, i, dt) {
  const L = LOOKS[g.C.look], [cv, x0, y0] = scene; c.save(); c.beginPath(); c.rect(v.sx, v.sy, v.sw, v.sh); c.clip(); c.fillStyle = L.land; c.fillRect(v.sx, v.sy, v.sw, v.sh); fx[i].before(c); c.translate(v.sx + v.sw / 2, v.sy + v.sh / 2); c.scale(v.z, v.z); c.translate(-v.x, -v.y); const q = cv.width / (cv.width / (S.w < 700 ? .75 : 1)), hw = v.sw / 2 / v.z + 60, hhh = v.sh / 2 / v.z + 60, see = (x, y, m = 0) => Math.abs(x - v.x) < hw + m && Math.abs(y - v.y) < hhh + m;
  const l = Math.max(0, v.x - hw - x0), u = Math.max(0, v.y - hhh - y0), ww = Math.min(cv.width / q - l, hw * 2), H2 = Math.min(cv.height / q - u, hhh * 2); c.drawImage(cv, l * q, u * q, ww * q, H2 * q, x0 + l, y0 + u, ww, H2);
  c.strokeStyle = '#ffffff66'; c.lineWidth = 3; c.lineCap = 'round'; for (const [x, y, p] of shimmer) if (see(x, y)) { const a = Math.sin(t * 1.600 + p); if (a < 0) continue; c.globalAlpha = a * .8; c.beginPath(); c.moveTo(x - 17, y); c.quadraticCurveTo(x - 8, y - 6, x, y); c.quadraticCurveTo(x + 8, y + 6, x + 17, y); c.stroke(); } c.globalAlpha = 1;
  for (const [p, r] of g.C.flow ?? []) for (let k = Math.floor(p * g.N); k < r * g.N; k += 9) { const T = g.T[k % g.N]; if (!see(T[0], T[1])) continue; const s = (t * 1.300) % 1; for (const o of [-.45, 0, .45]) { c.save(); c.translate(T[0] - T[3] * o * g.C.wide / 2 + T[2] * s * 90, T[1] + T[2] * o * g.C.wide / 2 + T[3] * s * 90); c.rotate(Math.atan2(T[3], T[2])); c.globalAlpha = Math.sin(s * Math.PI) * .6; c.strokeStyle = '#fff'; c.lineWidth = 5; c.beginPath(); c.moveTo(-8, -11); c.lineTo(5, 0); c.lineTo(-8, 11); c.stroke(); c.restore(); } } c.globalAlpha = 1;
  for (const [x, y, r] of g.C.pull ?? []) if (see(x, y, r)) { c.strokeStyle = '#ffffff88'; c.lineWidth = 4; for (let a = 0; a < 3; a++) { c.beginPath(); for (let k = 0; k < 24; k++) { const m = 14 + k / 24 * r * .9, A = a * 2.090 + t * -3 + k * .17; c.lineTo(x + Math.cos(-A) * m, y + Math.sin(-A) * m); } c.stroke(); } }
  for (const s of g.soap) { const [x, y, a] = s.p; if (!see(x, y)) continue; c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = '#ffffff60'; for (let k = 0; k < 3; k++) { c.globalAlpha = .7 - ((t * 1.500 + k / 3) % 1) * .7; c.beginPath(); c.ellipse(0, 0, 36 + ((t * 1.500 + k / 3) % 1) * 18, 26 + ((t * 1.500 + k / 3) % 1) * 14, 0, 0, 7); c.fill(); } c.globalAlpha = 1; c.fillStyle = '#c84a86'; c.beginPath(); c.roundRect(-32, -18, 64, 42, 16); c.fill(); c.fillStyle = '#ff9cc6'; c.beginPath(); c.roundRect(-32, -22, 64, 42, 16); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 6; for (const o of [-12, 4]) { c.beginPath(); c.moveTo(o, -11); c.lineTo(o + 10, -1); c.lineTo(o, 9); c.stroke(); } c.restore(); }
  for (const p of g.pads) if (see(p.x, p.y)) { c.save(); c.translate(p.x, p.y); c.rotate(p.k + Math.sin(t * .8 + p.k) * .1); if (g.C.leaves) { c.fillStyle = '#c9681e'; c.beginPath(); c.ellipse(0, 3, 27, 13, 0, 0, 7); c.fill(); c.fillStyle = '#ef9a3a'; c.beginPath(); c.ellipse(0, 0, 27, 13, 0, 0, 7); c.fill(); c.strokeStyle = '#a8500e'; c.lineWidth = 2; c.beginPath(); c.moveTo(-34, 0); c.lineTo(24, 0); c.stroke(); } else { c.fillStyle = g.C.look === 'moon' ? '#2f7a6a' : g.C.look === 'coral' ? '#2c9e84' : '#3f9a4a'; c.beginPath(); c.arc(0, 0, 33, .3, 5.980); c.lineTo(0, 0); c.fill(); c.strokeStyle = '#ffffff40'; c.lineWidth = 2; for (let a = 1; a < 6; a++) { c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * 28, Math.sin(a) * 28); c.stroke(); } if (p.k % 2) for (let a = 0; a < 6; a++) { c.fillStyle = g.C.look === 'coral' ? '#ff9e78' : '#ffb8d8'; c.beginPath(); c.ellipse(Math.cos(a * 1.047) * 8, Math.sin(a * 1.047) * 8, 8, 5, a * 1.047, 0, 7); c.fill(); } } c.restore(); }
  for (const b of g.bubbles) if (!b.gone && see(...b.p)) { const y = b.p[1] + Math.sin(t * 2.500 + b.s) * 4; c.fillStyle = '#ffffff3a'; c.strokeStyle = '#ffffffe0'; c.lineWidth = 2.500; c.beginPath(); c.arc(b.p[0], y, 14, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.arc(b.p[0] - 5, y - 5, 3.600, 0, 7); c.fill(); }
  g.boats.forEach((b, j) => { for (const [x, y, a, z, r] of wake[j]) { if (a > 1.300 || !see(x, y)) continue; const s = 7 + a * 22; c.globalAlpha = (1 - a / 1.300) * .6; c.strokeStyle = z ? '#ffc0e0' : '#fff'; c.lineWidth = 5 * (1 - a / 1.300) + 1; c.beginPath(); c.arc(x, y, s, r + 1.100, r + 1.900); c.stroke(); c.beginPath(); c.arc(x, y, s, r - 1.900, r - 1.100); c.stroke(); } }); c.globalAlpha = 1;
  for (const d of g.ducks) if (see(d.x, d.y)) { c.save(); c.translate(d.x, d.y); duck(c, d, t); c.restore(); }
  for (const b of [...g.boats].sort((p, r) => p.y - r.y)) if (see(b.x, b.y)) { c.save(); c.translate(b.x, b.y + (calm ? 0 : Math.sin(t * 4 + b.bob) * 1.500)); c.fillStyle = '#0a3a5040'; c.beginPath(); c.ellipse(3, 8, 27, 18, b.a, 0, 7); c.fill(); c.rotate(b.a); if (b.zoom > 0) { c.fillStyle = '#fff'; for (let k = 0; k < 5; k++) { c.globalAlpha = .8 - k * .14; c.beginPath(); c.arc(-28 - k * 9, Math.sin(t * 30 + k * 2) * 7, 8 - k, 0, 7); c.fill(); } c.globalAlpha = 1; } boat(c, b.boat, t, { fluff: b.me === 2 ? '#b8e6a0' : fluff, who: b.who?.id ?? '', lean: b.lean ?? 0 }); c.restore(); if (b.me === i + 1 && g.t < 1.500) { c.fillStyle = '#ff7a3a'; const y = b.y - 48 + Math.sin(t * 6) * 6; c.beginPath(); c.moveTo(b.x - 14, y - 14); c.lineTo(b.x + 14, y - 14); c.lineTo(b.x, y + 6); c.fill(); } }
  if (g.C.foam) for (let k = 0; k < g.C.foam; k++) { const T = g.T[Math.floor((k + .15) / g.C.foam * g.N)]; if (!see(T[0], T[1], 90)) continue; for (let m = 0; m < 9; m++) { const x = T[0] + Math.cos(m * 2.400 + k) * m * 11 + Math.sin(t * .5 + k) * 26, y = T[1] + Math.sin(m * 2.400 + k) * m * 9 + Math.cos(t * .4 + k) * 20; c.fillStyle = g.C.look === 'bomb' ? (m % 2 ? '#ffe4f8b4' : '#e6ccffb4') : ['falls', 'tidepool', 'harbour'].includes(g.C.look) ? (m % 2 ? '#ffffffb4' : '#d6faffb4') : (m % 2 ? '#ffffffa8' : '#fff0f8a8'); c.beginPath(); c.arc(x, y, 17 + (m * 7) % 12, 0, 7); c.fill(); } }
  fx[i].draw(c, dt); fx[i].after(c); c.restore(); if (g.C.look === 'moon') { c.save(); const k = c.createRadialGradient(v.sx + v.sw / 2, v.sy + v.sh / 2, 90, v.sx + v.sw / 2, v.sy + v.sh / 2, Math.max(v.sw, v.sh) * .62); k.addColorStop(0, '#fff2b018'); k.addColorStop(1, '#0a1238b0'); c.fillStyle = k; c.fillRect(v.sx, v.sy, v.sw, v.sh); c.restore(); } hudline(c, v);
}
const text = (c, s, x, y, z, col = '#fff', al = 'left') => { c.font = `400 ${z}px "Bagel Fat One"`; c.textAlign = al; c.textBaseline = 'alphabetic'; c.lineJoin = 'round'; c.strokeStyle = '#0d3b4a'; c.lineWidth = z * .2; c.strokeText(s, x, y); c.fillStyle = col; c.fillText(s, x, y); };
function hudline(c, v) {
  const b = v.b, x = v.sx + 16, y = v.sy, pos = b.done || g.order?.indexOf(b) + 1 || 1; text(c, NTH[pos], x, y + 50, 44, pos === 1 ? '#ffe15a' : '#fff'); text(c, b.done ? 'Home!' : `Lap ${clamp(b.lap, 1, g.C.laps)} of ${g.C.laps}`, x, y + 78, 20); for (let i = 0; i < 5; i++) { c.fillStyle = i < b.fizz ? '#fff' : '#ffffff30'; c.strokeStyle = '#0d3b4a'; c.lineWidth = 2.500; c.beginPath(); c.arc(x + 9 + i * 24, y + 100, 9, 0, 7); c.fill(); c.stroke(); }
  if (v === views.at(-1)) { const s = Math.min(150, v.sw * .3), X = v.sx + v.sw - s - 14, Y = v.sy + v.sh - s * .78 - 16; map(c, g.T, X, Y, s, s * .7, '#fff', 7, g.boats); } if (g.t < 1 && g.t > -3) { const n = Math.ceil(-g.t), q = 1 - (((g.t % 1) + 1) % 1), z = 110 * (1 + q * .4); c.globalAlpha = g.t > 0 ? 1 - g.t : 1; text(c, n > 0 ? String(n) : 'Go!', v.sx + v.sw / 2, v.sy + v.sh * .36, z, ['#5fe08a', '#ffe15a', '#ffb03a', '#ff7a5a'][clamp(n, 0, 3)], 'center'); c.globalAlpha = 1; }
  if (g.t < -.2 && g.t > -3.800) text(c, views.length > 1 ? (v === views[0] ? 'A and D' : 'Arrow keys') : 'Hold your finger where you want to go', v.sx + v.sw / 2, v.sy + v.sh * .72, Math.min(26, v.sw / 21), '#fff', 'center');
}
function map(c, T, x, y, w, hh, col, lw, boats) { const xs = T.map((p) => p[0]), ys = T.map((p) => p[1]), a = Math.min(...xs), b = Math.min(...ys), k = Math.min(w / (Math.max(...xs) - a), hh / (Math.max(...ys) - b)), ox = x + (w - (Math.max(...xs) - a) * k) / 2, oy = y + (hh - (Math.max(...ys) - b) * k) / 2; c.lineJoin = 'round'; for (const [wd, f] of [[lw + 5, '#0d3b4a70'], [lw, col]]) { c.strokeStyle = f; c.lineWidth = wd; c.beginPath(); T.forEach((p, i) => { if (i % 3 === 0) c.lineTo(ox + (p[0] - a) * k, oy + (p[1] - b) * k); }); c.closePath(); c.stroke(); } for (const q of [...(boats ?? [])].reverse()) { c.fillStyle = q.me ? (q.me === 2 ? '#4fb84a' : '#ff5a2a') : '#3a6a90'; c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.arc(ox + (q.x - a) * k, oy + (q.y - b) * k, q.me ? 7 : 5, 0, 7); c.fill(); c.stroke(); } }
function idle(c, w, hh) { const G = c.createLinearGradient(0, 0, 0, hh); G.addColorStop(0, '#2fb4cf'); G.addColorStop(1, '#8feaf2'); c.fillStyle = G; c.fillRect(0, 0, w, hh); for (let i = 0; i < 26; i++) { const y = hh + 60 - ((t * (18 + i % 7 * 6) + i * 97) % (hh + 120)), x = (i * 137) % w + Math.sin(t + i) * 16; c.strokeStyle = '#ffffffa0'; c.lineWidth = 3; c.beginPath(); c.arc(x, y, 8 + i % 5 * 7, 0, 7); c.stroke(); } }

// ---------- hands
const main = $('#main'), view = h('div', { class: 'full' }), dock = h('div', { class: 'dock' }), card = h('div', { class: 'titlecard', hidden: true }, h('div', { class: 'in' })), out = h('div', { class: 'out', hidden: true }, button('Stop', () => shelf())); main.append(view); S = stage(view, draw); view.append(out, card, dock);
const where = (e) => { const r = S.canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; return { x, y, v: views.length > 1 ? (S.w > S.h ? +(x > S.w / 2) : +(y > S.h / 2)) : 0 }; };
S.canvas.addEventListener('pointerdown', (e) => { if (mode !== 'race') return; const p = where(e); touches.set(e.pointerId, p); S.canvas.setPointerCapture(e.pointerId); const b = views[p.v]?.b; if (b && g.t < 0) b.ready = g.t; e.preventDefault(); }); S.canvas.addEventListener('pointermove', (e) => { const p = touches.get(e.pointerId); if (p) { const q = where(e); p.x = q.x; p.y = q.y; } }); for (const n of ['pointerup', 'pointercancel']) S.canvas.addEventListener(n, (e) => touches.delete(e.pointerId));
addEventListener('keydown', (e) => { if (mode !== 'race') return; const k = e.key.length === 1 ? e.key.toLowerCase() : e.key; if (/^(Arrow|[wasd ]$)/.test(k)) { held.add(k); if (k !== ' ') e.preventDefault(); if (g.t < 0) views.forEach((v, i) => { if (views.length < 2 || (k.startsWith('Arrow') ? i === 1 : i === 0)) v.b.ready = g.t; }); } }); addEventListener('keyup', (e) => held.delete(e.key.length === 1 ? e.key.toLowerCase() : e.key)); addEventListener('blur', () => held.clear());

// ---------- the bathroom shelf
const TOP = Object.fromEntries(COURSES.map((c, i) => [i, lay(c)]));
const cupOpen = (ci) => ci === 0 || stars() >= CUPS[ci].need || got[CUPS[ci].races[0] - 1] !== undefined || CUPS[ci].races.some((r) => got[r] !== undefined);
const open = (i) => i === 0 || (i % 4 === 0 && cupOpen(Math.floor(i / 4))) || got[i - 1] !== undefined || got[i] !== undefined;
let previews = [];
function shelf() {
  mode = 'dock'; dock.hidden = false; card.hidden = out.hidden = true; previews = [];
  const seg = (key, opts) => h('div', { class: 'seg' }, opts.map(([v, n]) => h('button', { type: 'button', 'aria-pressed': String(set[key] === v), onclick: () => { set[key] = v; keepSet(); sfx('tap', { vol: .4 }); shelf(); } }, n)));
  const meter = (label, v, lo, hi) => h('div', label, h('div', { class: 'bar' }, h('i', { style: `width:${Math.round(clamp((v - lo) / (hi - lo), .15, 1) * 100)}%` })));
  const berth = (i) => {
    const cv = h('canvas', { width: 576, height: 270 }), name = h('h3'), say = h('p'), stBox = h('div', { class: 'stats' }), tray = h('div', { class: 'fleet' });
    const choose = (id) => { if (!has(id)) { toast(`Earn ${BOATS[id].need - stars()} more stars for ${BOATS[id].name}.`); sfx('tap', { vol: .3 }); return; } set.boats[i] = id; keepSet(); show(); sfx('splash', { vol: .4 }); };
    const show = () => {
      const id = set.boats[i], b = BOATS[id]; name.textContent = b.name; say.textContent = b.say;
      stBox.replaceChildren(meter('Speed', b.top, .92, 1.13), meter('Turn', b.turn, .84, 1.3), meter('Grip', b.grip, .62, 1.32));
      tray.replaceChildren(...IDS.map((k) => h('button', { type: 'button', class: `chip ${has(k) ? '' : 'shut'}`, 'aria-pressed': String(k === id), onclick: () => choose(k) }, has(k) ? BOATS[k].name : `★${BOATS[k].need} ${BOATS[k].name}`)));
    };
    const go = (d) => { let k = IDS.indexOf(set.boats[i]); do k = (k + d + IDS.length) % IDS.length; while (!has(IDS[k])); choose(IDS[k]); };
    show(); previews.push([cv.getContext('2d'), i]);
    return [cv, h('div', { class: 'pickb' }, iconButton('back', 'Boat before', () => go(-1)), name, iconButton('next', 'Next boat', () => go(1))), say, stBox, tray];
  };
  const next = IDS.find((b) => !has(b)), unlocked = IDS.filter(has).length;
  const tile = (i) => {
    const C = COURSES[i], cv = h('canvas', { width: 224, height: 156 });
    map(cv.getContext('2d'), TOP[i], 20, 16, 184, 124, LOOKS[C.look].water[1], 22);
    return h('button', { type: 'button', class: `dish ${open(i) ? '' : 'shut'}`, style: `--c:${LOOKS[C.look].card}`, onclick: () => (open(i) ? race(i) : toast(i % 4 === 0 ? `Earn ${Math.max(1, CUPS[Math.floor(i / 4)].need - stars())} more stars or finish ${COURSES[i - 1].name} first.` : `Finish ${COURSES[i - 1].name} first. Any place will do.`)) }, cv, h('span', C.name), h('i', '★'.repeat(got[i] ?? 0)), best[i] && h('small', `best ${best[i]}s`));
  };
  const startCup = (ci) => { const C = CUPS[ci]; if (cupOpen(ci)) race(C.races[0], { name: C.name, races: C.races, at: 0, points: {} }); else toast(`Earn ${Math.max(1, C.need - stars())} more stars (or finish ${COURSES[C.races[0] - 1].name}) to open ${C.name}.`); };
  const cupStars = (ci) => CUPS[ci].races.reduce((a, r) => a + (got[r] ?? 0), 0);
  const C = CUPS[activeCup], ok = cupOpen(activeCup);
  const right = showAll
    ? h('div', { class: 'series' },
      h('div', { class: 'subhead' }, h('h2', `All ${COURSES.length} courses`), h('button', { type: 'button', class: 'pill', onclick: () => { showAll = false; sfx('tap', { vol: .4 }); shelf(); } }, 'By cup')),
      CUPS.map((cp, ci) => h('div',
        h('div', { class: 'cuphead' }, h('h3', `${cp.name} · ★${cupStars(ci)}/12`), h('button', { type: 'button', onclick: () => startCup(ci) }, cupOpen(ci) ? 'Race cup' : `★${cp.need} to open`)),
        h('div', { class: 'dishes' }, cp.races.map((r) => tile(r)))
      )))
    : h('div', { class: 'series' },
      h('div', { class: 'cuptabs' }, CUPS.map((cp, ci) => h('button', { type: 'button', class: `ctab ${cupOpen(ci) ? '' : 'shut'}`, 'aria-pressed': String(ci === activeCup), onclick: () => { activeCup = ci; sfx('tap', { vol: .4 }); shelf(); } }, cp.short, h('small', cupOpen(ci) ? `★ ${cupStars(ci)}/12` : `★${cp.need} to open`)))),
      h('div', { class: 'cups' }, h('button', { type: 'button', class: `cup ${ok ? '' : 'shut'}`, onclick: () => startCup(activeCup) }, C.name, h('small', ok ? `${C.note} Four races — most points wins.` : `${C.note} Opens at ★${C.need} or after ${COURSES[C.races[0] - 1].name}.`))),
      h('div', { class: 'subhead' }, h('h2', 'Or just one race'), h('button', { type: 'button', class: 'pill', onclick: () => { showAll = true; sfx('tap', { vol: .4 }); shelf(); } }, `All ${COURSES.length}`)),
      h('div', { class: 'dishes pop-in' }, C.races.map((r) => tile(r))));
  dock.replaceChildren(h('div',
    h('div', { class: 'toprow' }, h('h1', 'Bathtub Racers'), h('span', { class: 'tally' }, `★ ${stars()}/${COURSES.length * 3} · ${unlocked}/${IDS.length} boats`)),
    h('div', { class: 'yard' }, berth(0), set.players > 1 && [h('b', 'And player two'), berth(1)], seg('players', [[1, 'One player'], [2, 'Two players']]), seg('pace', [['easy', 'Easy'], ['middling', 'Middling'], ['quick', 'Quick']]), h('small', next ? `${BOATS[next].need - stars()} more stars for ${BOATS[next].name}` : `All ${IDS.length} boats unlocked!`)),
    right));
}
setInterval(() => { if (mode !== 'dock' || document.hidden) return; for (const [c, i] of previews) { c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, 576, 270); c.strokeStyle = '#ffffffb0'; c.lineWidth = 6; c.lineCap = 'round'; for (let k = 0; k < 9; k++) { const x = (k * 83 - t * 90) % 640, X = x < -40 ? x + 660 : x, y = 40 + (k * 67) % 200; c.beginPath(); c.moveTo(X - 24, y); c.quadraticCurveTo(X - 10, y - 9, X, y); c.quadraticCurveTo(X + 12, y + 9, X + 26, y); c.stroke(); } c.translate(288, 138 + Math.sin(t * 2.400) * 5); c.scale(3.700, 3.700); c.rotate(Math.sin(t * 1.300) * .12 - .1); boat(c, set.boats[i], t, { fluff: i ? '#b8e6a0' : fluff }); } }, 40);
shelf();
