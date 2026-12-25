import { h, $, ready, stage, button, modal, keep, save, sound, api, rnd, pick, shuffle, clamp, calm, keys } from '/shared/fort.js';
import { sfx, ambience } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { ink } from './ink.js';
import { CRAFT, SPOTS, peep } from './craft.js';
import { MAPS, WEATHER, EXTRAS, layout, doors, sign, ground, extra, alive, air, tint, mist, clouds } from './map.js';
import { atGate } from './gate.js';
await ready;

const has = await save.get('airport', { day: 1, seen: {}, extras: 0, landed: 0, polite: 0, jobs: 0, busy: false, ace: false, map: 'clover' }), keepIt = () => save.set('airport', has), fx = sparks(), IDS = Object.keys(CRAFT);
const POLITE = [
  ['After you!', 'No, after you.'], ['Oh, pardon me.', 'My fault entirely.'], ['Is this your cloud?', 'We can share.'], ['Lovely hat!', 'Lovely wings!'], ['You first.', 'I could not possibly.'], ['Boop.', 'Excuse the boop.'],
  ['Mind the tail!', 'What a splendid tail!'], ['Oopsie daisy!', 'Lovely turn though!'], ['Same sky, fancy that!', 'What a small sky!'], ['Biscuit?', 'Ooh, yes please!'], ['Nice scarf!', 'Knitted it myself!'], ['Honk!', 'Honk right back!'],
  ['Good afternoon!', 'Splendid breeze today!'], ['Nearly bumped noses!', 'That would be silly!'], ['Going down?', 'Just browsing!'], ['Careful of my tea!', 'Not a drop spilled!'], ['Waving!', 'Waving back!'], ['Do you come here often?', 'Every Tuesday!'],
];
const WRONG = { runway: 'That is the runway. It is a bit hard on the bottom.', meadow: 'That is the meadow. The daisies are waving you on.', pad: 'That is the pad. H is for Hop off again.', nest: 'That is the nest. Somebody is sitting in it.', broom: 'That is Broom Hill. No broom, no parking.', lake: 'That is the lake. They would rather not get wet.' };
const NOISE = {
  dragon: 'whoosh', pig: 'giggle', geese: 'duck', witch: 'cat', carpet: 'whoosh', whisk: 'gears', saucer: 'laser-soft', bath: 'bubbles', sleigh: 'bell-bike', paper: 'page',
  rocket: 'rocket', concorde: 'whoosh', stunt: 'whoosh', cloudbus: 'train-toot', origami: 'page', lantern: 'twinkle', dandelion: 'wind', rescue_heli: 'gears', quad: 'bee', bee_copter: 'bee',
  clockwork: 'clock-tick', pod: 'laser-soft', griffin: 'bird', pegasus: 'horse', owl_express: 'owl', frost_dragon: 'sparkle', phoenix: 'magic', umbrella: 'pop', sofa: 'boing', book: 'page',
  bicycle: 'bell-bike', pelican: 'bird', duckboat: 'duck', subplane: 'bubbles',
};
const CAPTIONS = [
  'Greetings from Little Airport', 'Wish you were here', 'Weather: some', 'Landed safely. Send cake',
  'Waving from the runway!', 'Cleared for tea and scones', 'Skies full of friends', 'Best view in the clouds',
  'Mind the flying bath!', 'Hello from the control tower', 'Perfect landing weather', 'Packed and ready to zoom',
];
let S, L, back = null, mode = 'home', t = 0, wx, flights = [], due = [], wait = 0, sel = null, drawing = false, gate = null, shift = {}, folk = [], rings = [], hinted = 0, kbd = null, nag = 0;
const view = h('div', { class: 'full' }), bubble = h('div', { class: 'say', role: 'status', hidden: true }), dock = h('div', { class: 'dock' }), home = h('div', { class: 'home' }); $('#main').append(view); view.append(bubble, dock, home);
const say = (big, small = '') => { bubble.hidden = false; bubble.replaceChildren(h('b', big), small); bubble.classList.remove('new'); void bubble.offsetWidth; bubble.classList.add('new'); };
const weather = () => { wx = WEATHER[(has.day - 1) % WEATHER.length]; back = null; }; weather();

// ---------- opening time
function goHome() {
  mode = 'home'; weather(); flights = []; folk = []; rings = []; bubble.hidden = true; dock.hidden = true; home.hidden = false; ambience(wx.wind || wx.snow ? 'wind' : wx.night ? 'crickets' : wx.rain ? 'rain' : 'waves');
  const paceBtns = [['Calm', false, false], ['Busy', true, false], ['Ace', true, true]].map(([label, b, a]) => button(label, () => setPace(b, a), { class: 'btn soft' }));
  const setPace = (b, a, quiet) => { has.busy = b; has.ace = a; paceBtns.forEach((btn, i) => btn.setAttribute('aria-pressed', String(i === (a ? 2 : b ? 1 : 0)))); if (!quiet) { sound.pop(); keepIt(); } };
  setPace(!!has.busy, !!has.ace, true);
  const mapKeys = Object.keys(MAPS);
  const mapBtns = mapKeys.map((mk) => button(MAPS[mk].name, () => setMap(mk), { class: 'btn soft' }));
  const setMap = (mk, quiet) => { has.map = mk; back = null; mapBtns.forEach((btn, i) => btn.setAttribute('aria-pressed', String(mapKeys[i] === mk))); if (!quiet) { sound.pop(); keepIt(); } };
  setMap(MAPS[has.map] ? has.map : 'clover', true);
  home.replaceChildren(
    h('h1', 'Little Airport'),
    h('div', { class: 'board' }, `Day ${has.day}: ${wx.name}`),
    h('p', wx.line),
    button('Open the airport', begin, { class: 'btn big' }),
    h('div', { class: 'row' }, ...mapBtns),
    h('div', { class: 'row' }, ...paceBtns, button('Visitors\' book', book, { class: 'btn soft' })),
  );
}
function begin() {
  mode = 'sky'; home.hidden = true; dock.hidden = false; sound.good();
  const n = Math.min(14, 5 + Math.floor(has.day * .75)) + (has.busy ? 3 : 0) + (has.ace ? 2 : 0), can = IDS.filter((k) => (CRAFT[k].need ?? 0) < has.day), fresh = shuffle(can.filter((k) => !has.seen[k]));
  due = []; while (due.length < n) due.push(...shuffle(can)); due = due.slice(0, n); fresh.slice(0, 4).forEach((k, i) => { if (!due.includes(k) && 1 + i * 2 < due.length) due[1 + i * 2] = k; });
  if (has.day === 1) due = ['post', 'stripes', 'whisk', 'splash', 'witch'];
  flights = []; folk = []; wait = .4; shift = { n: due.length, down: 0, polite: 0, jobs: 0, rings: 0, want: has.day === 1 ? 1 : has.day < 4 ? 2 : 3, fresh: [] }; hinted = has.day === 1 ? 0 : 1; nag = 0;
  rings = has.ace || wx.rainbow ? [[.32, .42], [.68, .44], [.5, .64]].map(([x, y], i) => ({ x, y, i, hit: 0 })) : [];
  say(has.day === 1 ? 'Here comes the first one' : wx.name, has.day === 1 ? 'Draw a path from the plane to the runway.' : has.ace ? 'Ace shift! Swoop through gold sky rings for bonus cheers.' : wx.line);
  dock.replaceChildren(h('div', button('Home', () => { goHome(); }, { class: 'btn' })), h('div', button('Take a photo', photo, { class: 'btn' })));
}
function arrive() {
  const k = due.shift(), C = CRAFT[k], side = pick(L.tall ? ['l', 'r', 't'] : ['l', 'r', 't', 'l', 'r']), y = rnd(.24, .5) * L.h;
  const f = { k, C, st: 'fly', x: side === 'l' ? -60 : side === 'r' ? L.w + 60 : rnd(.25, .75) * L.w, y: side === 't' ? -10 : y, a: side === 'l' ? rnd(-.2, .3) : side === 'r' ? Math.PI + rnd(-.3, .2) : 1.57 + rnd(-.4, .4), pts: [], z: 1, shy: 0, px: 0, py: 0, face: side === 'r' ? -1 : 1, tilt: 0, t: rnd(0, 9), sign: 5 };
  flights.push(f); if (CRAFT[k].loops) f.loop = 2; sfx(NOISE[k] ?? 'whoosh', { vol: .3 }); if (!has.seen[k]) { shift.fresh.push(k); say(`Here is ${C.name}`, `Looking for the ${SPOTS[C.spot][0].toLowerCase()}.`); }
}
// ---------- in the air
const pace = () => (has.ace ? 88 : has.busy ? 74 : 46) * (L.tall ? .66 : Math.max(.8, L.k)), size = (f) => L.k * (L.tall ? .82 : .78) * (f.C.z ?? 1);
const near = (f, x, y, r) => doors(L, f.C.spot).find(([a, b]) => Math.hypot(a - x, b - y) < r * L.k);
function fly(f, dt) {
  f.t += dt; f.sign -= dt; const v = pace() * f.C.v * (f.shy > 0 ? .5 : 1); let tx, ty;
  if (kbd === f && (keys.has('left') || keys.has('right') || keys.has('up') || keys.has('down'))) { f.pts = []; f.home = false; f.a = Math.atan2(keys.has('down') - keys.has('up'), keys.has('right') - keys.has('left')); }
  if (f.pts.length) { let go = v * dt; while (go > 0 && f.pts.length) { [tx, ty] = f.pts[0]; const d = Math.hypot(tx - f.x, ty - f.y); if (d > .5) f.a = Math.atan2(ty - f.y, tx - f.x); if (d <= go) { f.x = tx; f.y = ty; go -= d; f.pts.shift(); } else { f.x += (tx - f.x) / d * go; f.y += (ty - f.y) / d * go; go = 0; } } if (!f.pts.length && f !== sel) { const D = near(f, f.x, f.y, 62); if (D) return land(f, D); const other = Object.keys(SPOTS).find((k) => k !== f.C.spot && doors(L, k).some(([a, b]) => Math.hypot(a - f.x, b - f.y) < 50 * L.k)); if (other) { say('Not quite', WRONG[other]); sfx('boing', { vol: .5 }); f.hop = 1; f.sign = 6; } } }
  else { const m = 70 * L.k, x0 = m, x1 = L.w - m, y0 = L.h * .17, y1 = L.h * .74, out = f.x < x0 || f.x > x1 || f.y < y0 || f.y > y1; if (out) { const want = Math.atan2(L.h * .45 - f.y, L.w / 2 - f.x), d = Math.atan2(Math.sin(want - f.a), Math.cos(want - f.a)); f.a += clamp(d, -1, 1) * dt * 1.5; } else f.a += Math.sin(t * .7 + f.t) * dt * .25; f.x += Math.cos(f.a) * v * dt + (wx.wind ?? 0) * (f.C.spot === 'meadow' ? 1.2 : .4) * dt; f.y += Math.sin(f.a) * v * dt; if (kbd === f) { const D = near(f, f.x, f.y, 42); if (D) return land(f, D); } }
  for (const r of rings) if (!r.hit && Math.hypot(f.x - r.x * L.w, f.y - r.y * L.h) < 42 * L.k) { r.hit = 1; shift.rings++; sfx('star', { vol: .5 }); sound.chime(shift.rings); fx.burst(r.x * L.w, r.y * L.h, { n: 18, colours: ['#ffd23a', '#fff', '#ff8fc4'], shapes: ['star'], size: 7 }); say('Through the sky ring!', `${f.C.name} does a happy wiggle.`); }
  f.x += f.px * dt; f.y += f.py * dt; f.px *= Math.exp(-dt * 2.5); f.py *= Math.exp(-dt * 2.5); f.shy -= dt; const cx = Math.cos(f.a); if (Math.abs(cx) > .2) f.face += (Math.sign(cx) - f.face) * dt * 7; f.tilt += (clamp(Math.sin(f.a) * .4, -.4, .4) - f.tilt) * dt * 5; f.hop = Math.max(0, (f.hop ?? 0) - dt); if (f.loop > 0) f.loop -= dt * 1.1;
}
function manners() { const up = flights.filter((f) => f.st === 'fly' && f.x > 0 && f.x < L.w && f.y > 0); for (let i = 0; i < up.length; i++) for (let j = i + 1; j < up.length; j++) { const a = up[i], b = up[j], dx = a.x - b.x, dy = a.y - b.y, d = Math.hypot(dx, dy) || 1; if (d < 74 * L.k && a.shy <= -1 && b.shy <= -1) { a.shy = b.shy = 1.7; const q = 120 * L.k; a.px = dx / d * q; a.py = dy / d * q; b.px = -a.px; b.py = -a.py; [a.said, b.said] = pick(POLITE); a.sayT = b.sayT = 2; a.low = a.y > b.y; b.low = !a.low; shift.polite++; has.polite++; sfx('bump', { vol: .25 }); sfx('bell-bike', { vol: .4 }); fx.burst((a.x + b.x) / 2, (a.y + b.y) / 2, { n: 8, shapes: ['heart', 'cloud'], colours: ['#fff', '#ffb0cc'], size: 7, speed: 110, gravity: -40 }); } } }
function land(f, D) {
  f.st = 'land'; f.lt = 0; f.from = [f.x, f.y]; f.to = D; f.pts = []; if (sel === f) sel = null; if (kbd === f) kbd = null; f.hop = 0; f.shy = 0; if (f.C.spot === 'runway') { const o = L.run.find((r) => r !== D); f.roll = [D[0] + (o[0] - D[0]) * .8, o[1]]; f.face = Math.sign(o[0] - D[0]); } sfx('swoosh-in', { vol: .4 });
}
function touched(f) { const [x, y] = [f.x, f.y]; f.puff = 1; has.landed++; shift.down++; has.seen[f.k] = (has.seen[f.k] ?? 0) + 1; keepIt(); if (f.C.spot === 'lake') { sfx('splash'); fx.burst(x, y, { n: 24, colours: ['#fff', '#8fe0ff'], shapes: ['dot'], size: 7 }); } else { sfx('land', { vol: .7 }); fx.burst(x, y + 12, { n: 12, colours: ['#ffffffc0'], shapes: ['cloud'], size: 9, speed: 120, gravity: -10 }); } sound.chime(shift.down - 1); if (shift.fresh.includes(f.k) && has.seen[f.k] === 1) say(f.C.name, `"${f.C.say}"`); else if (shift.down === 1 || Math.random() < .5) say(pick(['Lovely landing', 'Down like a feather', 'Welcome', 'Very smooth', 'Bump. Bump. Down.']), `"${f.C.say}"`); if (hinted < 1) hinted = 1; }
function grounded(f, dt) {
  f.t += dt; f.lt += dt;
  if (f.st === 'land') { const q = Math.min(1, f.lt / (f.roll ? 1 : 1.3)), e = q * q * (3 - 2 * q); if (f.roll) { f.x = f.from[0] + (f.to[0] - f.from[0]) * Math.min(1, e * 2) + (f.roll[0] - f.to[0]) * Math.max(0, f.lt - .3) / 2.6; f.y = f.from[1] + (f.to[1] - f.from[1]) * Math.min(1, e * 1.6) - 8 * L.k; f.z = 1 - q; f.tilt = -.12 * (1 - q); if (q === 1 && !f.puff) touched(f); if (f.lt > 2.9) rest(f); } else { f.x = f.from[0] + (f.to[0] - f.from[0]) * e; f.y = f.from[1] + (f.to[1] - 12 * L.k - f.from[1]) * e; f.z = 1 - q; f.tilt *= .9; if (q === 1 && !f.puff) touched(f); if (f.lt > 2.1) rest(f); } }
  if (f.st === 'rest') { f.z = 0; if (f.lt > 2.4) { const g = [0, 1, 2].find((i) => !flights.some((o) => o.gate === i)); if (shift.want > 0 && g !== undefined) { shift.want--; f.gate = g; f.st = 'tug'; f.lt = 0; f.from = [f.x, f.y]; sfx('gears', { vol: .3 }); } else off(f); } }
  if (f.st === 'tug') { const [gx, gy] = L.gates[f.gate], my = (L.run[0][1] + gy) / 2, w = [[...f.from], L.tall ? [L.w / 2, gy - 14 * L.k] : [gx, my], [gx, gy - 14 * L.k]], d1 = Math.hypot(w[1][0] - w[0][0], w[1][1] - w[0][1]), d2 = Math.hypot(w[2][0] - w[1][0], w[2][1] - w[1][1]), s = f.lt * 150 * L.k * (has.busy ? 1.4 : 1), [a, b, q] = s < d1 ? [w[0], w[1], s / d1] : [w[1], w[2], Math.min(1, (s - d1) / (d2 || 1))]; f.x = a[0] + (b[0] - a[0]) * q; f.y = a[1] + (b[1] - a[1]) * q; if (Math.abs(b[0] - a[0]) > 4) f.face += (Math.sign(b[0] - a[0]) - f.face) * dt * 6; if (s > d1 + d2) { f.st = 'gate'; f.lt = 0; sfx('knock'); say('Somebody at the gate', 'Tap them to lend a hand.'); } }
  if (f.st === 'leave') { f.z = Math.min(1.4, f.lt * .6); const v = f.lt * f.lt * 60 * L.k; f.y = f.from[1] - v; f.x = f.from[0] + Math.sin(f.lt) * 40 * f.dir; f.tilt = -.3; if (f.y < -120) f.gone = true; }
}
const rest = (f) => { f.st = 'rest'; f.lt = 0; for (let i = 0; i < 3; i++) folk.push({ x: f.x + rnd(-20, 20), y: f.y + 30 * L.k + i * 4, t: -i * .35, k: pick(['cat', 'rabbit', 'bear']), c: pick(['#f0a04a', '#e8e2f8', '#b98a5a', '#ffd9b0', '#8fd06a']), d: pick(['#ff7a6a', '#4fb8f0', '#ffc23a', '#8f7ae0', '#5fc48a']) }); sfx('door', { vol: .3 }); };
const off = (f) => { f.st = 'leave'; f.lt = 0; f.from = [f.x, f.y]; f.dir = pick([-1, 1]); f.gate = undefined; sfx(NOISE[f.k] ?? 'whoosh', { vol: .3 }); };

// ---------- at the gate
function openGate(f) { mode = 'gate'; sel = null; sfx('open'); dock.hidden = true; gate = atGate({ C: f.C, wx, day: has.day, say, fx, over: () => { mode = 'sky'; gate = null; dock.hidden = false; shift.jobs++; has.jobs++; keepIt(); off(f); say('Off they go', pick(['Waving with both wings.', 'They left you a biscuit.', 'Next stop, somewhere sunny.', 'They will tell everybody about this airport.'])); sfx('go'); } }); }
// ---------- closing time
function report() {
  mode = 'report'; dock.hidden = true; const got = EXTRAS[has.extras], first = shift.fresh.length; has.day++; if (got) has.extras++; keepIt(); sound.win(); const pic = h('canvas', { width: 280, height: 240, style: 'width:140px;height:120px;background:#8fd66c;border-radius:20px;flex:none' });
  if (got) { const c = pic.getContext('2d'); c.scale(2, 2); c.translate(70, 108); const p = ink(c); extra(p, has.extras - 1, 1, WEATHER[0]); }
  const d = modal('Lights out on the runway', h('p', `${shift.down} landed, ${shift.jobs} helped at the gates${shift.rings ? `, ${shift.rings} bonus sky rings` : ''}, and ${shift.polite ? `${shift.polite} very polite ${shift.polite === 1 ? 'moment' : 'moments'} in the air.` : 'nobody even brushed a wing.'}`), first ? h('p', `New in the visitors' book: ${shift.fresh.map((k) => CRAFT[k].name).join(', ')}.`) : null, got ? h('div', { style: 'display:flex;gap:16px;align-items:center;margin:0 0 16px' }, pic, h('p', { style: 'margin:0' }, h('b', `The island has got ${got[0]}. `), got[1])) : null, h('p', `Tomorrow: ${WEATHER[(has.day - 1) % WEATHER.length].name.toLowerCase()}.`), h('div', { class: 'row' }, button('Good night, airport', () => d.close()))); d.addEventListener('close', goHome);
}
function book() { modal('Visitors\' book', h('p', `${Object.keys(has.seen).length} of ${IDS.length} have signed it. ${has.landed} landings so far.`), h('div', { class: 'book' }, IDS.map((k) => { const C = CRAFT[k], n = has.seen[k], cv = h('canvas', { width: 268, height: 200 }), c = cv.getContext('2d'); c.scale(1.5, 1.5); c.translate(89, 74); C.draw(ink(c), 1); if (!n) { c.globalCompositeOperation = 'source-in'; c.fillStyle = '#b4aed0'; c.fillRect(-200, -200, 400, 400); } return h('div', { class: n ? '' : 'no' }, cv, h('b', n ? C.name : 'Not yet'), n ? C.about : `Lands at the ${SPOTS[C.spot][0].toLowerCase()}.`, n ? h('i', `landed ${n === 1 ? 'once' : n === 2 ? 'twice' : `${n} times`}`) : null); }))).style.width = 'min(860px, 100vw - 24px)'; }

// ---------- postcards
function card(d, w = 720, hh = 450) { const cv = h('canvas', { width: w, height: hh, class: 'card' }), c = cv.getContext('2d'), p = ink(c), W0 = 1200, H0 = 750, M = layout(W0, H0), wz = WEATHER.find((q) => q.id === d.wx) ?? WEATHER[0]; c.scale(w / W0, hh / H0); ground(p, M, wz, d.map ?? 'clover'); alive(p, M, wz, 2, d.n); tint(p, M, wz); for (const [k, x, y, s] of d.list) if (CRAFT[k]) p.at(x * W0, y * H0, () => CRAFT[k].draw(p, 1), { sx: s * 1.15, sy: 1.15 }); air(p, M, wz, 1, 0); p.box(W0 / 2 - 330, 24, 660, 84, 42, '#ffffffe8'); p.text(d.words, W0 / 2, 68, 44, '#e8602a'); return cv; }
async function photo() { sfx('camera'); const list = flights.filter((f) => f.st === 'fly').map((f) => [f.k, clamp(f.x / L.w, .08, .92), clamp(f.y / L.h, .2, .85), f.face < 0 ? -1 : 1]); if (list.length < 3) for (const k of shuffle(Object.keys(has.seen)).slice(0, 4)) list.push([k, rnd(.15, .85), rnd(.25, .55), pick([-1, 1])]); const data = { wx: wx.id, map: has.map ?? 'clover', n: has.extras, list, words: pick(CAPTIONS) }, small = card(data, 480, 300); S.running = false; await keep('airmail', { data, thumb: small.toDataURL('image/webp', .8), title: `Day ${has.day} at the airport` }); S.running = true; document.activeElement?.blur?.(); }

// ---------- hands
const at = (e) => { const r = view.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
view.addEventListener('pointerdown', (e) => { if (e.target !== S.canvas) return; S.canvas.setPointerCapture(e.pointerId); const [x, y] = at(e); if (mode === 'gate') return gate.down(x, y); if (mode !== 'sky') return; const g = flights.find((f) => f.st === 'gate' && Math.hypot(f.x - x, f.y - 20 - y) < 75 * Math.max(.75, L.k)); let best = null, bd = Math.max(48, 66 * L.k); for (const f of flights) if (f.st === 'fly') { const d = Math.hypot(f.x - x, f.y - y); if (d < bd) { bd = d; best = f; } } if (best) { sel = best; drawing = true; sel.pts = []; sel.home = false; sel.sign = 6; kbd = null; sfx('pencil', { vol: .5 }); } else if (g) openGate(g); else { fx.burst(x, y, { n: 5, size: 4, colours: ['#fff'] }); sound.tick(); } });
view.addEventListener('pointermove', (e) => { const [x, y] = at(e); if (mode === 'gate') return gate.move(x, y); if (!drawing || !sel || sel.st !== 'fly') return; if (sel.home) return; const q = sel.pts.at(-1) ?? [sel.x, sel.y], D = near(sel, x, y, 46); if (D) { sel.pts.push([...D]); sel.home = true; drawing = false; sound.chime(3); fx.burst(D[0], D[1], { n: 12, size: 5 }); sel = null; return; } if (Math.hypot(x - q[0], y - q[1]) > 9 && sel.pts.length < 400) sel.pts.push([clamp(x, 10, L.w - 10), clamp(y, 10, L.h - 10)]); });
for (const n of ['pointerup', 'pointercancel']) view.addEventListener(n, () => { if (mode === 'gate') return gate?.up(); if (sel && drawing) { const q = sel.pts.at(-1), D = q && near(sel, q[0], q[1], 75); if (D) { sel.pts.push([...D]); sel.home = true; sound.chime(3); } else if (!q) say(sel.C.name, `Looking for the ${SPOTS[sel.C.spot][0].toLowerCase()}. Draw the way there.`); } drawing = false; sel = null; });
addEventListener('press', (e) => { if (mode === 'home' || document.querySelector('dialog[open]')) return; if (mode === 'sky' && (e.detail === 'jump' || !kbd)) { const up = flights.filter((f) => f.st === 'fly'); if (up.length) { kbd = up[(up.indexOf(kbd) + 1) % up.length]; kbd.sign = 6; sfx('click-switch'); } } if (mode === 'sky' && e.detail === 'go') { const g = flights.find((f) => f.st === 'gate'); if (g) openGate(g); } });

// ---------- every frame
S = stage(view, draw, { resize: () => { back = null; } });
function paintBack(w, H) { L = layout(w, H); const d = Math.min(2, devicePixelRatio || 1); back = h('canvas', { width: w * d, height: H * d }); const c = back.getContext('2d'); c.scale(d, d); ground(ink(c), L, wx, has.map ?? 'clover'); }
function plane(p, f) {
  const { c } = p, k = size(f), up = f.z * 34 * L.k; p.dot(f.x + 10 * f.z, f.y + f.C.low * k * .8 + up, 50 * k * (1 - f.z * .25), 11 * k, '#1a0b4638'); if (f.st === 'fly' && (sel === f || kbd === f)) p.at(f.x, f.y, () => { c.strokeStyle = SPOTS[f.C.spot][1]; c.lineWidth = 5; c.setLineDash([14, 10]); c.lineDashOffset = -t * 40; c.beginPath(); c.arc(0, 0, 66 * L.k, 0, 7); c.stroke(); c.setLineDash([]); });
  if (f.st === 'tug') { const s = Math.sign(f.face) || 1; p.at(f.x + s * 78 * L.k, f.y + f.C.low * k * .7, () => { p.box(-17, -20, 34, 18, 6, '#ffb02e'); p.box(-4, -32, 18, 15, 5, '#bfeaff', '#ffb02e', 3); p.dot(-9, 0, 6, 6, '#3a3358'); p.dot(10, 0, 6, 6, '#3a3358'); p.line([[-18, -8], [-40, -10]], '#6a6288', 3); }, { sx: L.k * s, sy: L.k }); }
  const loop = f.loop > 0 && f.loop < 1 ? f.loop * 6.28 : 0; p.at(f.x, f.y + (f.st === 'fly' ? Math.sin(f.t * 2.4) * 4 * L.k : 0) - (loop ? Math.sin(loop / 2) * 50 : 0) - (f.hop ? Math.sin(f.hop * 3.14) * 26 : 0), () => f.C.draw(p, f.t), { sx: k * (Math.abs(f.face) < .15 ? .15 * Math.sign(f.face || 1) : f.face), sy: k, rot: f.tilt * Math.sign(f.face || 1) + (f.shy > 0 ? Math.sin(t * 18) * .12 : 0) - loop });
  if (f.st === 'fly' && f.sign > 0 && !f.home) p.at(f.x, f.y - 66 * L.k - (L.tall ? 8 : 0), () => { p.path('M-7 14L0 26L7 14Z', SPOTS[f.C.spot][1]); sign(p, f.C.spot, 19); }, { sx: Math.max(.8, L.k) * (1 + Math.sin(t * 5) * .06) });
  if (f.st === 'gate') p.at(f.x, f.y - 60 * L.k - 16 + Math.sin(t * 5) * 5, () => { p.box(-34, -30, 68, 50, 20, '#fff'); p.path('M-8 18L0 32L8 18Z', '#fff'); p.at(-12, -4, () => { p.box(-13, -8, 26, 19, 5, '#ff7a6a'); p.path('M-5 -8v-5h10v5', null, '#8a5a36', 3); }); p.at(14, -6, () => { p.line([[0, 0], [8, 16]], '#c98a4a', 5); p.box(-10, -8, 20, 9, 3, '#4fb8f0'); p.path('M-7 -8v-6M0 -8v-6M7 -8v-6', null, '#8fdcf4', 4); }); }, { sx: Math.max(.85, L.k) });
  if ((f.sayT = (f.sayT ?? 0) - 1 / 60) > 0) { p.c.font = '18px "Bagel Fat One"'; const w = p.c.measureText(f.said).width + 26, X = clamp(f.x, w / 2 + 4, L.w - w / 2 - 4), Y = f.y + (f.low ? 66 : -72) * L.k; p.box(X - w / 2, Y - 17, w, 34, 17, '#fff'); p.text(f.said, X, Y + 1, 18, '#e8407a'); }
}
function trail(p, f) { if (!f.pts.length) return; const { c } = p, col = SPOTS[f.C.spot][1]; for (const [s, w] of [['#2a1c3d50', 11], [col, 6]]) { c.strokeStyle = s; c.lineWidth = w * Math.max(.75, L.k); c.lineCap = c.lineJoin = 'round'; c.setLineDash([2, 15]); c.lineDashOffset = t * 26; c.beginPath(); c.moveTo(f.x, f.y); for (const [x, y] of f.pts) c.lineTo(x, y); c.stroke(); } c.setLineDash([]); if (!f.home) { const [x, y] = f.pts.at(-1); p.dot(x, y, 9, 9, '#fff'); p.dot(x, y, 6, 6, col); } }
function draw(c, w, H, dt) {
  t += dt; const p = S.p ??= ink(c); if (mode === 'gate' && gate) { gate.draw(c, p, w, H, dt, bubble.offsetHeight + 8); air(p, { w, h: H }, { snow: wx.snow, rain: wx.rain, petals: wx.petals, stars: wx.stars }, t, dt); fx.draw(c, dt); return; }
  if (!back) paintBack(w, H); c.drawImage(back, 0, 0, w, H); alive(p, L, wx, t, has.extras); tint(p, L, wx);
  if (mode === 'home' && flights.length < 4 && Math.random() < dt * .6) { due = [pick(Object.keys(has.seen).length ? Object.keys(has.seen) : ['post', 'stripes', 'witch'])]; shift = { fresh: [due[0]] }; const b = bubble.hidden; arriveQuiet(); bubble.hidden = b; }
  if (mode === 'sky') { wait -= dt; const up = flights.filter((f) => f.st === 'fly').length, most = has.day === 1 ? Math.min(3, 1 + shift.down) : has.ace ? 7 : has.busy ? Math.min(6, 4 + Math.floor(has.day / 4)) : 3; if (due.length && up < most && wait <= 0) { arrive(); wait = has.ace ? rnd(1.2, 2.8) : has.busy ? rnd(1.6, 3.6) : rnd(4, 7); } if (due.length && !up) wait = Math.min(wait, .8); }
  for (const f of flights) { if (f.st === 'fly') fly(f, dt); else if (f.st !== 'gate') grounded(f, dt); else f.t += dt; } if (mode === 'sky') manners(); flights = flights.filter((f) => !f.gone);
  const want = new Set(flights.filter((f) => f.st === 'fly' && (f === sel || f === kbd || (hinted < 1 && mode === 'sky'))).map((f) => f.C.spot)); for (const k of want) for (const [x, y] of doors(L, k)) { p.glow(x, y, 95 * L.k, SPOTS[k][1], .55 + Math.sin(t * 6) * .25); p.at(x, y - 12 - Math.abs(Math.sin(t * 4)) * 12, () => sign(p, k, 24), { sx: Math.max(.8, L.k) }); }
  if (mode === 'sky') {
    for (const r of rings) if (!r.hit) { const rx = r.x * L.w, ry = r.y * L.h + Math.sin(t * 3 + r.i) * 5; p.glow(rx, ry, 42 * L.k, '#ffe27a', .45); c.strokeStyle = '#ffd23a'; c.lineWidth = 6 * L.k; c.beginPath(); c.arc(rx, ry, 26 * L.k, 0, 7); c.stroke(); }
    for (const f of flights) trail(p, f);
  }
  for (const q of folk) { q.t += dt; if (q.t < 0) continue; const [gx, gy] = [L.w * .5 + (q.x - L.w / 2) * .5, L.gates[0][1] + 30 * L.k], d = Math.hypot(gx - q.x, gy - q.y); q.x += (gx - q.x) / (d || 1) * 52 * L.k * dt; q.y += (gy - q.y) / (d || 1) * 52 * L.k * dt; if (d < 10) q.gone = true; p.at(q.x, q.y, () => peep(p, q.k, q.c, q.d, t + q.t, { walk: 1, wave: q.t < 1.4 }), { sx: L.k * .62 }); } folk = folk.filter((q) => !q.gone);
  for (const f of [...flights].sort((a, b) => (a.st === 'fly') - (b.st === 'fly') || a.y - b.y)) plane(p, f); if (wx.fog) mist(p, L, t); clouds(p, L, t, wx); air(p, L, wx, t, dt); if (wx.night) for (const f of flights) p.glow(f.x + f.face * 20, f.y, 70 * L.k, '#ffe9a0', .35);
  if (mode === 'sky' && hinted < 1) { const f = flights.find((q) => q.st === 'fly' && !q.pts.length && q.x > 40 && q.x < w - 40); if (f && !drawing) { const D = doors(L, f.C.spot).sort((a, b) => Math.hypot(a[0] - f.x, a[1] - f.y) - Math.hypot(b[0] - f.x, b[1] - f.y))[0], q = (t * .5) % 1.25, e = Math.min(1, q), X = f.x + (D[0] - f.x) * e, Y = f.y + (D[1] - f.y) * e; p.line([[f.x, f.y], [X, Y]], '#ffffffc0', 5, [3, 13]); p.at(X, Y, () => { p.path('M-5 4L-5 -16Q0 -24 5 -16L5 0L22 6Q28 10 26 20L20 38H0L-14 18Q-16 8 -5 12Z', '#fff', '#2a1c3d', 3); }); } }
  if (mode === 'sky' && !due.length && !flights.some((f) => f.st !== 'gate')) { if (!flights.length) { if ((nag += dt) > .6) report(); } else if ((nag += dt) > 5) { nag = 0; say('All landed', 'Just the gate to see to. Tap them.'); } }
  fx.draw(c, dt);
}
function arriveQuiet() { const s = has.seen[due[0]]; has.seen[due[0]] = s ?? 0; arrive(); if (!s) delete has.seen[flights.at(-1).k]; bubble.hidden = true; flights.at(-1).sign = 0; }
async function openHash() { const id = /^#open\/(.+)/.exec(location.hash)?.[1]; if (!id) return; try { const m = await api(`made/${id}`); modal(m.title, card(m.data)).style.width = 'min(760px, 100vw - 24px)'; } catch { /* somebody else tidied it away */ } }
document.fonts.load('20px "Bagel Fat One"').then(() => { back = null; }); addEventListener('hashchange', openHash); goHome(); openHash();
