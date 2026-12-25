import { h, $, ready as fort, stage, button, save, keep, api, modal, sound, toast, clamp, calm, oops, pick, shuffle, sayButton } from '/shared/fort.js';
import { sfx, ambience } from '/shared/sounds.js';
import { sparks, picture, stamp } from '/shared/scenery.js';
import { bunny } from '/shared/art.js';
import { SKINS, hand, mix } from './hands.js';
import { CAST, CATS } from './shadows.js';
import { ready, creature, cast, torch, wallpaper, pool, rim, box } from './wall.js';
import { PLACES, TALES } from './plays.js';
const me = await fort; CAST.forEach(ready); const main = document.getElementById('main'), by = (id) => CAST.find((q) => q.id === id), done = new Set(await save.get('done', [])), prefs = await save.get('prefs', {}), fx = sparks(), PAL = picture(bunny(me?.bunny ?? { fluff: '#f4d58a', ears: 'up' }), 200), small = () => w < 700;
let mode = 'shelf', w = 10, H = 10, t = 0, V = null, paper = null, cur = CAST[0], step = 0, shape = null, from = null, u = 1, woke = 0, near = 0, look = [0, 0], star = CAST[0], skin = prefs.skin ?? 2, peek = false, tale = null, guessed = prefs.guessed ?? 0, cat = 'all';
const noise = (q, vol = .8) => sfx(q.sound, { vol, rate: q.rate ?? 1 }), ease = (k) => k * k * (3 - 2 * k), keepPrefs = () => save.set('prefs', { skin, guessed });
const byCat = (c) => (c === 'all' ? CAST : CAST.filter((q) => q.cat === c));

// ---------- where the light falls
const spotAt = () => { if (mode === 'shelf') { const P = panel.offsetHeight, room = H - P; return small() ? [w / 2, room * .5 + 24, Math.min(w * .43, room * .4)] : [w / 2, room * .5 + 22, Math.min(w * .36, room * .43)]; } if (mode === 'tale') return small() ? [w / 2, H * .31, Math.min(w * .47, H * .25)] : [w * .36, H * .4, Math.min(w * .3, H * .36)]; return small() ? [w / 2, H * .22 + 14, Math.min(w * .42, H * .185)] : [w * .31, H * .41, Math.min(w * .27, H * .36)]; }, handsAt = () => (small() ? [w / 2, H * .545, Math.min(w / 460, H * .29 / 330)] : [w * .73, H * .42, Math.min(w * .42 / 480, H * .6 / 420)]);
function beam(c, x, y, X, Y, r) { const a = Math.atan2(Y - y, X - x), nx = -Math.sin(a), ny = Math.cos(a), g = c.createLinearGradient(x, y, X, Y); g.addColorStop(0, '#fff0b070'); g.addColorStop(1, '#fff0b00c'); c.fillStyle = g; c.beginPath(); c.moveTo(x + nx * 16, y + ny * 16); c.lineTo(X + nx * r, Y + ny * r); c.lineTo(X - nx * r, Y - ny * r); c.lineTo(x - nx * 16, y - ny * 16); c.fill(); }
function dust(c, x, y, r) { c.fillStyle = '#fff8dc'; for (let i = 0; i < 16; i++) { const a = i * 2.4 + t * .05 * (i % 3 + 1), q = (i * 61 % 100) / 100 * r; c.globalAlpha = .25 + Math.sin(t + i) * .2; c.beginPath(); c.arc(x + Math.cos(a) * q, y + Math.sin(a * 1.3) * q, 1.4 + i % 3 * .6, 0, 7); c.fill(); } c.globalAlpha = 1; }
function pal(c) { const y = small() ? H - 4 : H + 4; if (mode === 'shelf' || mode === 'show') return; if (small()) return; stamp(c, PAL, 66, y - 56 + Math.sin(t * 2) * 4, 130, { rot: Math.sin(t * .8) * .06 }); }
const shown = () => (u >= 1 ? shape : mix(from, shape, ease(u)));

function draw(c, W, HH, dt) {
  t += dt; if (!paper) return; u = Math.min(1, u + dt * (calm ? 4 : 1.7)); c.drawImage(paper, 0, 0, W, HH); const [x, y, r] = spotAt();
  if (mode === 'show') return drawShow(c, dt);
  if (mode === 'shelf') { const lx = small() ? 44 : 100, ly = H - panel.offsetHeight - 26; beam(c, lx, ly, x, y, r * .96); pool(c, x, y, r, t); dust(c, x, y, r); creature(c, star, x, y + r * .06, r * 1.15, { t, calm, face: Math.sin(t * .35) > 0 ? 1 : -1, act: woke > 0 ? woke : 0 }); woke = Math.max(0, woke - dt); torch(c, lx, ly, Math.atan2(y - ly, x - lx), small() ? .5 : .8); fx.draw(c, dt); return; }
  if (mode === 'tale') { const a = by(tale.p[step][0]), P = PLACES.find((q) => q.id === tale.at), [, hy, z] = handsAt(); stand(c, a.P, a, small() ? w / 2 : w * .8, small() ? H * .69 : hy + 20, z * (small() ? .6 : .8)); c.save(); c.beginPath(); c.arc(x, y, r, 0, 7); c.clip(); pool(c, x, y, r * 1.08, t, P.light); c.translate(x - r, y - r); P.d(c, r * 2, r * 2, t); c.restore(); rim(c, x, y, r); creature(c, a, x, y + r * .1, r * (small() ? 1.15 : 1.05), { t, calm, light: P.light[0], act: woke > 0 ? woke : 0 }); woke = Math.max(0, woke - dt); fx.draw(c, dt); pal(c); return; }
  // learning, or guessing: a torch, your hands, and what they make on the wall
  const [hx, hy, z] = handsAt(), show = mode === 'learn' || peek || woke > 0, ty = small() ? H * .73 : H * .8, tx = small() ? w - 60 : w - 90; const wall = () => { pool(c, x, y, r, t); dust(c, x, y, r); }; beam(c, tx, ty, x, y, r * .96); if (!show || !shape) wall();
  if (show && shape) { const B = cur.all, live = mode === 'learn' && step === cur.steps.length && u >= 1, k = live ? (Math.sin(t * 3.4) + 1) / 2 : 0, P = woke ? cur.P : live ? mix(cur.P, cur.B, ease(k)) : shown(), size = 1 + near * .5, zz = r * 1.75 / Math.max(B.w * .72, B.h * .72) * .82;
    const away = Math.min(1, woke * 1.4); if (away < 1) { c.save(); c.translate(near * (small() ? 0 : 46), near * (small() ? 40 : 20) + away * away * H * .7); stand(c, P, cur, hx, hy, z, live || woke ? [] : cur.steps[Math.min(step, cur.steps.length - 1)].hot, true); c.restore(); } wall();
    if (woke > 0) { woke += dt; const q = Math.min(1, woke / .8); creature(c, cur, x + Math.sin(Math.max(0, woke - 1) * 1.1) * r * .24, y, r * 1.2, { t: woke, calm, awake: q, face: Math.cos(Math.max(0, woke - 1) * 1.1) > 0 ? -1 : 1, still: woke < .7 }); }
    else { c.save(); c.beginPath(); c.arc(x, y, r, 0, 7); c.clip(); cast(c, P, x, y, zz * size, cur.mid, near + .25); c.restore(); rim(c, x, y, r); } }
  else if (mode === 'guess') { c.fillStyle = '#7a4a1aaa'; c.font = `${r * .9}px "Bagel Fat One"`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.save(); c.translate(x, y); c.rotate(Math.sin(t * 1.6) * .1); c.fillText('?', 0, 0); c.restore(); }
  torch(c, tx, ty, Math.atan2(y - ty, x - tx), small() ? .52 : .85); fx.draw(c, dt); pal(c);
}
function stand(c, P, q, x, y, z, hot = [], all = false) { const B = all ? q.all : q.lone ??= box([q.P], false), k = z * Math.min(1, 430 / Math.max(B.w, B.h)); c.save(); c.translate(x, y); c.scale(k, k); c.translate(-B.x, -B.y); P.forEach((p, i) => hand(c, p, { skin: (skin + (i > 1 ? 2 : 0)) % 5, hot, t, sleeve: i > 1 ? '#e0708a' : '#5a7be0' })); c.restore(); }

// ---------- cached thumbnail canvases so 69 shadows & 18 places render instantly
const discCache = new Map(), placeCache = new Map();
const disc = (q, awake = done.has(q.id)) => {
  const key = `${q.id}:${awake ? 1 : 0}`;
  let src = discCache.get(key);
  if (!src) { src = h('canvas', { width: 190, height: 190 }); const c = src.getContext('2d'); pool(c, 95, 95, 94, 0); creature(c, q, 95, 98, 118, { still: true, awake: awake ? 1 : 0 }); discCache.set(key, src); }
  const z = h('canvas', { width: 190, height: 190 }); z.getContext('2d').drawImage(src, 0, 0); return z;
};
const placeThumb = (p) => {
  let src = placeCache.get(p.id);
  if (!src) { src = h('canvas', { width: 300, height: 190 }); const c = src.getContext('2d'), g = c.createRadialGradient(150, 90, 5, 150, 90, 190); p.light.forEach((q, i) => g.addColorStop(i / 2, q)); c.fillStyle = g; c.fillRect(0, 0, 300, 190); p.d(c, 300, 190, 1); placeCache.set(p.id, src); }
  const z = h('canvas', { width: 300, height: 190 }); z.getContext('2d').drawImage(src, 0, 0); return z;
};
const catTabs = (active, onPick, cls = '') => h('div', { class: `tabs${cls ? ' ' + cls : ''}`, role: 'group', 'aria-label': 'Shadow categories' }, CATS.map((c) => h('button', { type: 'button', 'aria-pressed': String(c.id === active), onclick: () => { sound.tick(); onPick(c.id); } }, c.id === 'all' ? `${c.n} (${CAST.length})` : `${c.n} (${byCat(c.id).length})`)));

// ---------- the screens
const top = h('div', { class: 'top' }), panel = h('div', { class: 'panel' }), card = h('div', { class: 'card' }), view = h('div', { class: 'view' }, top, panel, card), soft = (n, f, o = {}) => button(n, f, { class: 'btn soft', ...o }), go = (n, f) => button(n, f, { class: 'btn go' });
function renderShelf() {
  const list = byCat(cat);
  panel.replaceChildren(
    h('p', { class: 'line' }, done.size ? `${done.size} of ${CAST.length} shadows are awake.` : 'Turn the light off, find a torch, and pick a shadow to make.'),
    catTabs(cat, (next) => { cat = next; renderShelf(); }),
    h('div', { class: 'shelf' }, list.map((q) => h('button', { type: 'button', class: done.has(q.id) ? 'disc on' : 'disc', 'aria-label': `${q.n}${done.has(q.id) ? ', awake' : ''}`, onpointerenter: () => { star = q; }, onclick: () => { sfx('click-switch'); learn(q); } }, disc(q), h('span', q.n), h('i', { class: 'pips' }, Array.from({ length: q.P.length }, () => h('b')))))),
  );
}
function shelf() {
  mode = 'shelf'; stopShow(); ambience(null); card.hidden = true; panel.hidden = false; star = pick(CAST.filter((q) => done.has(q.id))) ?? CAST[0]; woke = 0;
  top.replaceChildren(soft('Put on a show', () => openShow()), soft('Stories', tales), soft('Guess who', guess), soft('Screen torch', screenTorch));
  renderShelf();
}
function setShape(P, quick) { from = quick || !shape || shape.length !== P.length ? P : shown(); shape = P; u = quick ? 1 : 0; }
function learn(q) { mode = 'learn'; cur = q; step = 0; woke = 0; near = 0; shape = null; setShape(q.steps[0].hands, true); panel.hidden = true; card.hidden = false; lesson(); }
function lesson() {
  const q = cur, n = q.steps.length, last = step === n, text = last ? q.act : q.steps[step].s;
  top.replaceChildren(soft('All shadows', shelf), h('span', { class: 'grow' }), h('div', { class: 'skins', role: 'group', 'aria-label': 'Hands like yours' }, SKINS.map((s, i) => h('button', { type: 'button', 'aria-label': `Hands ${i + 1}`, 'aria-pressed': String(i === skin), style: `background:${s[0]}`, onclick: () => { skin = i; keepPrefs(); sound.tick(); lesson(); } }))));
  card.replaceChildren(...(woke ? [h('h2', `${q.n} is awake.`), q.fact && h('p', q.fact), h('div', { class: 'row' }, go('Next shadow', () => { const i = CAST.indexOf(q); learn([...CAST.slice(i + 1), ...CAST.slice(0, i)].find((z) => !done.has(z.id)) ?? CAST[(i + 1) % CAST.length]); sfx('click-switch'); }), soft('Do it again', () => learn(q)), soft('Into a show', () => openShow([q.id])))]
    : [h('div', { class: 'steps' }, Array.from({ length: n + 1 }, (_, i) => h('i', { class: i === step ? 'now' : i < step ? 'was' : '' }))), h('div', { class: 'text' }, h('p', h('b', last ? 'Now move it. ' : `${step + 1}. `), text), sayButton(() => text)), step === 0 && done.size < 3 && h('p', { class: 'hint' }, 'You can slide the hands nearer to the torch, and see what the shadow does.'), h('div', { class: 'row' }, soft('Back', () => { if (!step) return shelf(); step--; setShape(q.steps[step].hands); sfx('page'); lesson(); }), last ? go('We made it', wake) : go('Done that', () => { step++; setShape(step === n ? q.P : q.steps[step].hands); sfx('felt-step'); if (step === n) noise(q, .6); lesson(); }))]).filter(Boolean));
}
function wake() { woke = .01; const first = !done.has(cur.id); done.add(cur.id); save.set('done', [...done]); const [x, y, r] = spotAt(); fx.burst(x, y, { n: 40, speed: r * 1.6, colours: ['#fff6cf', '#ffd23f', '#fff'], gravity: -20, life: 1.6 }); sfx('magic'); setTimeout(() => noise(cur), 700); setTimeout(() => (first ? sound.win() : sound.good()), 1000); if (done.size === CAST.length && first) setTimeout(() => toast('Every single shadow is awake. The wall has never been so busy.', 6000), 3000); lesson(); }

// ---------- guess who
function guess() { mode = 'guess'; panel.hidden = true; card.hidden = false; peek = false; woke = 0; const next = pick(CAST.filter((q) => q !== cur && q.P.length <= 2)); cur = next; setShape(cur.P, true); top.replaceChildren(soft('All shadows', shelf)); guessCard(); }
function guessCard() {
  const eye = button('Hold to peek', () => {}, { class: 'btn go' }), on = (e) => { e.preventDefault(); if (peek) return; peek = true; sfx('click-switch'); }, off = () => { if (peek) { peek = false; sfx('click-switch', { rate: .8 }); } }; eye.addEventListener('pointerdown', on); for (const n of ['pointerup', 'pointerleave', 'pointercancel', 'blur']) eye.addEventListener(n, off); eye.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') on(e); }); eye.addEventListener('keyup', off); eye.addEventListener('contextmenu', (e) => e.preventDefault());
  card.replaceChildren(...(woke ? [h('h2', `It was the ${cur.n.toLowerCase()}!`), h('p', guessed === 1 ? 'That is one guessed together.' : `That is ${guessed} guessed together.`), h('div', { class: 'row' }, go('Somebody else\'s turn', guess), soft('Show me how', () => learn(cur)))]
    : [h('div', { class: 'text' }, h('p', 'Everybody else, shut your eyes. Shadow maker, have a peek, then make it on the wall. Can they guess?'), sayButton('Everybody else, shut your eyes. Shadow maker, have a peek, then make it on the wall. Can they guess?')), h('div', { class: 'row' }, eye, soft('Give a clue', () => noise(cur)), soft('They got it', () => { guessed++; keepPrefs(); peek = false; woke = .01; sound.win(); setTimeout(() => noise(cur), 500); guessCard(); }), soft('A different one', guess))]));
}
// ---------- stories to read out
function tales() {
  sound.tick();
  const d = modal('Stories for the dark', h('p', 'One of you reads. The other one does the hands.'), h('div', { class: 'list' }, TALES.map((s) => {
    const P = PLACES.find((q) => q.id === s.at);
    return h('button', { type: 'button', onclick: () => { d.close(); tale = s; step = 0; mode = 'tale'; panel.hidden = true; card.hidden = false; ambience(P.air); page(); } }, h('span', { class: 'who' }, [...new Set(s.p.map((q) => q[0]))].slice(0, 4).map((q) => disc(by(q), true))), h('span', { class: 'meta' }, h('b', s.n), P && h('small', P.n)));
  })));
}
function page() {
  const [id, text] = tale.p[step], end = step === tale.p.length - 1, q = by(id); woke = 0; sfx('page'); setTimeout(() => { if (mode === 'tale' && by(tale.p[step][0]) === q) { woke = .9; noise(q, .6); } }, 500); top.replaceChildren(soft('All shadows', shelf), soft(`How to make the ${q.n.toLowerCase()}`, () => learn(q)));
  card.replaceChildren(h('div', { class: 'steps' }, tale.p.map((_, i) => h('i', { class: i === step ? 'now' : i < step ? 'was' : '' }))), h('div', { class: 'text story' }, h('p', text), sayButton(text)), h('div', { class: 'row' }, soft('Back', () => { if (!step) return shelf(); step--; page(); }), go(end ? 'Take a bow' : 'Turn the page', () => { if (end) { sfx('applause'); sound.win(); return shelf(); } step++; page(); })));
}
// ---------- the whole screen as a lamp
async function screenTorch() { let lock = null; try { lock = await navigator.wakeLock?.request('screen'); } catch { /* it will just dim, never mind */ } const words = h('p', 'Turn off the big light. Stand this screen up facing a wall, and put your hands close to the wall. A real torch makes sharper shadows, but this will do nicely. Tap when you have finished.'), lamp = h('button', { type: 'button', class: 'lamp', 'aria-label': 'Turn the lamp off', onclick: () => { sfx('click-switch'); lock?.release?.(); lamp.remove(); } }, words); sfx('click-switch'); document.body.append(lamp); lamp.focus(); setTimeout(() => words.classList.add('gone'), 9000); }

// ---------- a shadow play
let show = { at: 'meadow', cast: [] }, made = {}, rec = null, play = null, holds = new Map(), curtain = 0, bows = 0;
const place = () => PLACES.find((q) => q.id === show.at), floor = () => H - card.offsetHeight * .72, size = () => Math.min(H * .36, w * (small() ? .4 : .3), 250), home = (i, n) => ({ x: (i + 1) / (n + 1), y: .68, face: i < n / 2 ? -1 : 1 }), stopShow = () => { rec = play = null; holds.clear(); };
const actor = (id, i, n) => ({ id, ...home(i, n), tx: null, act: 0 });
function openShow(ids, data) { mode = 'show'; stopShow(); panel.hidden = true; card.hidden = false; if (!data) { made = {}; const list = ids?.length ? ids : show.cast.length ? show.cast.map((a) => a.id) : shuffle(['dog', 'rabbit', 'bird', 'tortoise', 'owl', 'frog', 'fox', 'cat']).slice(0, 2); show = { at: show.at, cast: list.map((id, i) => actor(id, i, list.length)), tape: null }; } ambience(place().air); curtain = 1; sfx('swoosh-in'); showBar(); }
function drawShow(c, dt) {
  const P = place(), g = c.createRadialGradient(w / 2, H * .46, 20, w / 2, H * .5, Math.max(w, H) * .68); g.addColorStop(0, P.light[0]); g.addColorStop(.5, P.light[1]); g.addColorStop(1, P.light[2]); c.fillStyle = g; c.fillRect(0, 0, w, H); const F = floor(); P.d(c, w, F, t); c.fillStyle = '#1a1238'; c.fillRect(0, F - 1, w, H - F + 1); const s = size();
  if (play) { play.t += dt; const T = play.tape; show.cast.forEach((a, i) => { const L = T.tr[i] ?? []; while (play.at[i] < L.length - 1 && L[play.at[i] + 1][0] <= play.t) play.at[i]++; const p = L[play.at[i]], q = L[play.at[i] + 1]; if (!p) return; const v = q && q[0] - p[0] < .5 ? clamp((play.t - p[0]) / (q[0] - p[0] || 1), 0, 1) : 0; a.x = p[1] + ((q?.[1] ?? p[1]) - p[1]) * v; a.y = p[2] + ((q?.[2] ?? p[2]) - p[2]) * v; a.face = p[3]; }); while (play.e < T.ev.length && T.ev[play.e][0] <= play.t) { perform(T.ev[play.e][1]); play.e++; } if (play.t > T.len + .6) finish(); }
  if (rec) { rec.t += dt; rec.n += dt; if (rec.n > .08) { rec.n = 0; show.cast.forEach((a, i) => { const L = rec.tr[i], p = L.at(-1), q = [+rec.t.toFixed(2), +a.x.toFixed(4), +a.y.toFixed(4), a.face]; if (!p || p[1] !== q[1] || p[2] !== q[2] || p[3] !== q[3]) { if (p && q[0] - p[0] > .3) L.push([q[0] - .08, p[1], p[2], p[3]]); L.push(q); } }); } const left = $('.left'); if (left) left.textContent = `${Math.floor(rec.t)} seconds`; if (rec.t > 120) stopRec(); }
  for (const a of show.cast) { a.act = Math.max(0, a.act - dt); const up = a.act > 0 ? Math.sin(Math.min(1, a.act) * Math.PI) * s * .3 : 0, X = a.x * w, Y = a.y * F; c.fillStyle = '#1a123822'; c.beginPath(); c.ellipse(X, F * .9, s * .26, 7, 0, 0, 7); c.fill(); creature(c, by(a.id), X, Y - (bows > 0 ? Math.abs(Math.sin(t * 6)) * 24 : up), s, { t: t + a.id.length, face: a.face, light: P.light[0], calm, act: a.act }); }
  bows = Math.max(0, bows - dt); curtain = Math.max(0, curtain - dt * .7); const k = ease(curtain) * .5 + (small() ? .035 : .055); for (const sd of [0, 1]) { c.save(); if (sd) { c.translate(w, 0); c.scale(-1, 1); } const W = w * k; for (let i = 0; i < 6; i++) { const x = W * i / 6; c.fillStyle = i % 2 ? '#a8324a' : '#c8425a'; c.beginPath(); c.moveTo(x, 0); c.lineTo(x + W / 6 + 1, 0); c.quadraticCurveTo(x + W / 6 + Math.sin(t * 1.3 + i) * 5, H * .5, x + W / 6 + 1, H); c.lineTo(x, H); c.fill(); } c.fillStyle = '#ffd66b'; c.fillRect(W - 3, 0, 5, H); c.restore(); }
  c.fillStyle = '#c8425a'; for (let i = 0, n = Math.ceil(w / 90); i < n; i++) { const q = w / n; c.beginPath(); c.ellipse(i * q + q / 2, 0, q / 2 + 2, 30 + Math.sin(t * 1.5 + i) * 2, 0, 0, 3.15); c.fill(); } fx.draw(c, dt);
}
function perform(i) { const a = show.cast[i]; if (!a) return; a.act = 1; noise(by(a.id)); if (rec) rec.ev.push([+rec.t.toFixed(2), i]); }
function finish() { play = null; bows = 2.6; sfx('applause'); fx.burst(w / 2, H * .4, { n: 40, speed: 420 }); showBar(); }
function stopRec() { if (!rec) return; show.tape = { tr: rec.tr, ev: rec.ev, len: +rec.t.toFixed(2) }; rec = null; sfx('applause'); toast('Got it. Press Watch it to see your play.'); showBar(); }
const watch = () => { play = { tape: show.tape, t: -.8, at: show.cast.map(() => 0), e: 0 }; show.cast.forEach((a, i) => { const p = show.tape.tr[i]?.[0]; if (p) [, a.x, a.y, a.face] = p; }); curtain = 1; sfx('drum-roll', { vol: .5 }); showBar(); };
function showBar() {
  top.replaceChildren(soft('All shadows', shelf), !rec && !play && soft('Who is in it', chooseCast), !rec && !play && soft('Where', choosePlace), !rec && !play && soft('My plays', plays)); [...top.childNodes].filter((n) => n.nodeType === 3).forEach((n) => n.remove());
  card.replaceChildren(...(rec ? [h('p', { class: 'mid' }, h('i', { class: 'red' }), h('span', { class: 'left' }, '0 seconds')), h('div', { class: 'row' }, go('The end', stopRec))] : play ? [h('div', { class: 'row' }, soft('Stop', () => { play = null; showBar(); }))]
    : [h('p', { class: 'mid' }, show.tape ? 'Your play is ready.' : 'Drag them about. Tap one and it does its trick.'), h('div', { class: 'row' }, show.tape && go('Watch it', watch), show.tape && soft('Keep it', keepShow), button(show.tape ? 'Record again' : 'Record a play', () => { rec = { t: 0, n: 1, tr: show.cast.map(() => []), ev: [] }; made = {}; show.tape = null; sfx('countdown'); showBar(); }, { class: show.tape ? 'btn soft' : 'btn go' }))].flat()).filter(Boolean)); card.querySelectorAll('.row').forEach((r) => [...r.childNodes].forEach((n) => n.nodeType === 3 && n.remove()));
}
function chooseCast() {
  const set2 = new Set(show.cast.map((a) => a.id)), max = small() ? 4 : 5;
  let pickCat = 'all';
  const note = h('p', `${set2.size} of ${max} chosen.`);
  const tabWrap = h('div');
  const tray = h('div', { class: 'shelf in' });
  const render = () => {
    note.textContent = `${set2.size} of ${max} chosen.`;
    tabWrap.replaceChildren(catTabs(pickCat, (next) => { pickCat = next; render(); }, 'in'));
    tray.replaceChildren(...byCat(pickCat).map((q) => h('button', { type: 'button', class: 'disc', 'aria-label': q.n, 'aria-pressed': String(set2.has(q.id)), onclick: (e) => { if (set2.has(q.id)) set2.delete(q.id); else if (set2.size >= max) return toast('That is a full wall. Take one off first.'); else { set2.add(q.id); noise(q, .5); } e.currentTarget.setAttribute('aria-pressed', String(set2.has(q.id))); note.textContent = `${set2.size} of ${max} chosen.`; } }, disc(q, true), h('span', q.n))));
  };
  render();
  const d = modal('Who is in it?', note, tabWrap, tray, h('div', { class: 'row' }, button('On with the show', () => d.close())));
  d.addEventListener('close', () => { const ids = [...set2]; if (!ids.length || ids.join() === show.cast.map((a) => a.id).join()) return; made = {}; show = { at: show.at, tape: null, cast: ids.map((id, i) => actor(id, i, ids.length)) }; sfx('swoosh-in'); showBar(); });
}
function choosePlace() {
  const d = modal('Where are they?', h('div', { class: 'places' }, PLACES.map((p) => h('button', { type: 'button', 'aria-pressed': String(p.id === show.at), onclick: () => { show.at = p.id; ambience(p.air); curtain = .8; sfx('swoosh-in'); d.close(); } }, placeThumb(p), p.n))));
}
async function keepShow() { const z = h('canvas', { width: 320, height: 200 }), c = z.getContext('2d'); c.fillStyle = '#ffdf8e'; c.fillRect(0, 0, 320, 200); c.drawImage(V.canvas, 0, V.canvas.height * .5 - V.canvas.width * .3125, V.canvas.width, V.canvas.width * .625, 0, 0, 320, 200); const r = await keep('shadowplay', { data: { at: show.at, cast: show.cast.map((a) => a.id), tape: show.tape }, thumb: z.toDataURL('image/webp', .85), id: made.id, title: made.title ?? '', shared: made.shared }); if (r) made = r; }
function use(m) { const d = m.data, ids = d.cast.filter(by); show = { at: PLACES.some((p) => p.id === d.at) ? d.at : 'meadow', cast: ids.map((id, i) => actor(id, i, ids.length)), tape: d.tape }; made = m.mine ? { id: m.id, title: m.title, shared: !!m.shared } : {}; openShow(null, true); if (show.tape) watch(); }
async function plays() { const [a, b] = await Promise.all([api('made?kind=shadowplay').then((r) => r.made, () => []), api('made?kind=shadowplay&from=everyone').then((r) => r.made, () => [])]), all = [...a, ...b.filter((m) => !a.some((q) => q.id === m.id))], d = modal('Shadow plays', all.length ? h('div', { class: 'places' }, all.map((m) => h('button', { type: 'button', onclick: async () => { try { use(await api(`made/${m.id}`)); d.close(); } catch (e) { oops(e); } } }, m.thumb && h('img', { src: m.thumb, alt: '' }), m.title))) : h('p', 'No plays yet. Press Record, move your shadows about, and say all their words yourself.')); }

// ---------- fingers and keys
main.append(view); V = stage(view, draw, { resize: (a, b) => { w = a; H = b; paper = wallpaper(a, b, 1); } }); shelf();
const cv = V.canvas, at = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
cv.addEventListener('pointerdown', (e) => {
  const [x, y] = at(e); e.preventDefault(); cv.setPointerCapture(e.pointerId); if (mode === 'shelf') { woke = 1; noise(star); return; } if (mode === 'learn' || mode === 'guess') { if (woke > 1) return noise(cur); const [X, Y, r] = spotAt(); if (Math.hypot(x - X, y - Y) > r) holds.set(e.pointerId, { near: small() ? y : x, was: near }); return; } if (mode === 'tale') { woke = 1; return noise(by(tale.p[step][0])); }
  if (play) return; const s = size(); let best = s * .62, i = -1; show.cast.forEach((a, j) => { if ([...holds.values()].some((q) => q.i === j)) return; const d = Math.hypot(a.x * w - x, a.y * floor() - y); if (d < best) { best = d; i = j; } }); if (i >= 0) { const a = show.cast[i]; holds.set(e.pointerId, { i, dx: a.x * w - x, dy: a.y * floor() - y, x, y, moved: false }); }
});
cv.addEventListener('pointermove', (e) => { const [x, y] = at(e), q = holds.get(e.pointerId); look = [x, y]; if (!q) return; if (mode !== 'show') { near = clamp(q.was + (small() ? y - q.near : x - q.near) / 190, -.5, 1); return; } if (Math.hypot(x - q.x, y - q.y) > 8) q.moved = true; if (!q.moved) return; const a = show.cast[q.i], nx = clamp((x + q.dx) / w, .06, .94); if (Math.abs(nx - a.x) * w > 2.5) a.face = nx > a.x ? -1 : 1; a.x = nx; a.y = clamp((y + q.dy) / floor(), .14, .8); });
const up = (e) => { const q = holds.get(e.pointerId); if (q && mode === 'show' && !q.moved) perform(q.i); holds.delete(e.pointerId); }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', (e) => holds.delete(e.pointerId));
addEventListener('keydown', (e) => { if (document.querySelector('dialog[open],.lamp')) return; const n = +e.key; if (mode === 'show' && n >= 1 && n <= show.cast.length && !play) perform(n - 1); else if (/^Arrow(Right|Left)$/.test(e.key) && (mode === 'learn' || mode === 'tale')) { const b = card.querySelector(e.key === 'ArrowRight' ? '.go' : '.row .btn.soft'); b?.click(); } });
const link = /^#open\/(\d+)/.exec(location.hash); if (link) api(`made/${link[1]}`).then(use, oops);
