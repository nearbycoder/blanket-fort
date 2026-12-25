import { h, $, ready, save, sound, button, modal, sure, sayButton, calm, clamp, rnd, party } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { bunny } from '/shared/art.js';
import { ITEMS, COLOURS, SHAPES, TALES, fresh, tap, mix, crack, next, reach, over } from './rules.js';
import { room, bedroom, ITEM, MOTH, socksFor, sockPic, symbol } from './art.js';
await ready; const main = $('#main');
const keyOf = (base, ti) => (ti === 0 ? base : `${base}${ti}`);
const stores = await Promise.all(TALES.map(async (T, ti) => {
  let g = await save.get(keyOf('game', ti), null);
  if (g && !(g.codes?.[T.hourCode] && g.done)) g = null;
  if (g) g.tale = ti;
  return {
    game: g,
    socks: new Set(await save.get(keyOf('socks', ti), [])),
    wins: await save.get(keyOf('wins', ti), 0),
  };
}));
let tale = 0, S = stores[0].game, socks = stores[0].socks, wins = stores[0].wins;
let held = null, asked = { id: '', n: 0 }, heard = [], playing = 0, off = null;
const el = {}, NOTE = [0, 2, 4, 5], fit = () => { if (!el.box?.isConnected) return; el.box.style.height = `${innerHeight - el.box.getBoundingClientRect().top - scrollY}px`; }; addEventListener('resize', fit);
const curT = () => TALES[tale];
const loadTale = (ti) => { tale = ti; S = stores[ti].game; socks = stores[ti].socks; wins = stores[ti].wins; };
const keepGame = () => { stores[tale].game = S; save.set(keyOf('game', tale), S); };
const say = (t, quiet) => { if (!t) return; el.words.textContent = t; el.words.classList.remove('new'); void el.words.offsetWidth; el.words.classList.add('new'); if (!quiet) sfx('tick', { vol: .25 }); };

function front(end) {
  const T = curT(), list = socksFor(tale);
  S && over(S) && !end && (S = stores[tale].game = null);
  const going = S && S.done.length, all = socks.size === list.length;
  el.box = h('div', { class: 'front', svg: bedroom(end ? bunny({ fluff: '#c8a0b8', ears: 'flop', wears: 'scarf' }) : '', end) });
  const sockLine = all ? 'And you have every odd sock in this adventure. Mothilda is knitting them into one enormous sock.' : `Odd socks found: ${socks.size} of ${list.length}. So that is where they go.`;
  const picker = h('div', { class: 'tales' }, TALES.map((q, ti) => {
    const st = stores[ti], doneN = st.game?.done?.length ?? 0;
    const status = st.wins ? `Escaped ${st.wins}× · ${st.socks.size}/15 socks` : doneN ? `In room ${(st.game.room ?? 0) + 1} of 5 · ${st.socks.size}/15 socks` : `5 rooms · ${st.socks.size}/15 socks`;
    return h('button', { type: 'button', class: `tale ${ti === tale ? 'on' : ''}`, 'aria-pressed': String(ti === tale), onclick: () => { sfx('tap'); loadTale(ti); front(false); } }, h('b', `${ti + 1}. ${q.title}`), h('small', status));
  }));
  el.box.append(h('div', { class: 'card' }, end ? [
    h('h1', 'Found you!'),
    h('p', `${T.endSay} ${wins > 1 ? `You have escaped ${T.title} ${wins} times now.` : ''}`),
    h('p', sockLine),
    h('div', { class: 'row', style: 'justify-content:center' },
      button('Hide again', () => { S = fresh(Math.random, tale); keepGame(); enter(); }, { class: 'btn big' }),
      button('Go back for socks', () => { S.room = 0; enter(); }, { class: 'btn soft' }),
      button('Other adventures', () => front(false), { class: 'btn soft' }),
      sayButton(`Found you! ${sockLine}`)),
    h('p', { style: 'margin:10px 0 0' }, 'All the locks change every time.'),
  ] : [
    h('h1', 'The Locked Wardrobe'),
    h('p', T.blurb),
    picker,
    h('p', { style: 'font-size:1rem' }, 'In a real game of hide and seek, never hide in anything that shuts.'),
    h('div', { class: 'row', style: 'justify-content:center' },
      button(going ? `Carry on (${T.title})` : `Get in: ${T.title}`, () => { S ??= fresh(Math.random, tale); keepGame(); enter(true); }, { class: 'btn big' }),
      going ? button('Start again', () => sure(`Start ${T.title} again?`, 'You keep every sock you have found.', 'Start again').then((y) => { if (y) { S = fresh(Math.random, tale); keepGame(); enter(true); } }), { class: 'btn soft' }) : null,
      sayButton(`${T.title}. ${T.blurb} In a real game of hide and seek, never hide in anything that shuts.`)),
  ]));
  main.replaceChildren(el.box); fit(); if (end) { sound.win(); setTimeout(party, 900); }
}

function enter(shut) { if (shut) { sfx('close'); setTimeout(() => sfx('unlock', { vol: .4 }), 350); } held = null; build(); go(S.room, true); }
function build() {
  el.room = h('div', { class: 'room' }); el.view = h('div', { class: 'view' }, el.room); el.words = h('p'); el.bag = h('div', { class: 'bag' }); el.l = h('button', { class: 'go l', type: 'button', 'aria-label': 'Back to the last room', onclick: () => go(S.room - 1) }, '‹'); el.r = h('button', { class: 'go r', type: 'button', 'aria-label': 'On to the next room', onclick: () => go(S.room + 1) }, '›'); el.moth = h('div', { class: 'moth', svg: MOTH });
  el.socks = h('button', { class: 'side', type: 'button', 'aria-label': 'My odd socks', onclick: drawer });
  const menu = h('button', { class: 'side', type: 'button', 'aria-label': 'Adventures menu', onclick: () => { sfx('open'); front(false); } }, 'Tales');
  el.box = h('div', { class: 'adv' }, el.view, el.l, el.r, h('div', { class: 'words' }, el.words, sayButton(() => el.words.textContent)), h('div', { class: 'bar' }, menu, el.bag, el.socks, h('button', { class: 'side moths', type: 'button', onclick: hint }, h('span', { svg: MOTH }), 'Hint')));
  main.replaceChildren(el.box); fit(); el.room.addEventListener('click', (e) => { const s = e.target.closest('[data-sock]'), a = e.target.closest('[data-at]'); if (s) return sockFound(+s.dataset.sock, s); if (a) touch(a.dataset.at); else if (held) { held = null; bag(); } }); el.room.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { const t = e.target.closest('[data-at],[data-sock]'); if (t) { e.preventDefault(); t.dataset.sock ? sockFound(+t.dataset.sock, t) : touch(t.dataset.at); } } });
}
function go(n, first) { const T = curT(); if (n < 0 || n > reach(S)) return; S.room = n; held = null; heard = []; playing++; keepGame(); if (!first) sfx('door', { vol: .5 }); el.room.style.animation = 'none'; void el.room.offsetWidth; el.room.style.animation = ''; paint(true); bag(); const seen = S.seen ??= []; say(seen.includes(n) ? `${T.place[n]}.` : T.arrive[n], true); if (!seen.includes(n)) { seen.push(n); keepGame(); } fly(...T.mothAt[n]); el.view.scrollLeft = 9999; look(n ? 200 : 480); }
function paint(old) { [...el.room.children].forEach((c) => c !== el.moth && c.remove()); const t = h('div', { svg: room(S, socks) }).firstElementChild; el.room.prepend(t); if (!el.moth.isConnected) el.room.append(el.moth); el.room.classList.toggle('old', !!old); el.l.hidden = S.room === 0; el.r.hidden = S.room >= reach(S); }
const fly = (x, y) => { el.moth.style.left = `${clamp(x, 6, 94)}%`; el.moth.style.top = `${clamp(y, 9, 90)}%`; }, look = (x) => { const w = el.room.offsetWidth, v = el.view.clientWidth; if (w > v) el.view.scrollTo({ left: x / 1000 * w - v / 2, behavior: calm ? 'auto' : 'smooth' }); };
const find = (at) => el.room.querySelector(`[data-at="${at}"]`), mid = (g) => { const b = g.getBoundingClientRect(), r = el.room.getBoundingClientRect(); return [(b.left + b.width / 2 - r.left) / r.width * 100, (b.top + b.height / 2 - r.top) / r.height * 100]; };
function burst(p, n = 12) { if (calm) n = 4; for (let i = 0; i < n; i++) { const s = h('i', { class: 'star', style: `left:${p[0]}%;top:${p[1]}%;--x:${rnd(-110, 110)}px;--y:${rnd(-120, 60)}px;background:${['#ffe27a', '#fff', '#ff9ab8', '#8fe0ff'][i % 4]}` }); el.room.append(s); setTimeout(() => s.remove(), 950); } }
function bag(fresh_) {
  const list = socksFor(tale);
  el.bag.replaceChildren(...(S.bag.length ? S.bag.map((i) => { const b = h('button', { class: `it ${held === i ? 'on' : ''}`, type: 'button', 'data-item': i, 'aria-label': ITEMS[i], 'aria-pressed': String(held === i), title: ITEMS[i], svg: ITEM[i] }); if (i !== fresh_) b.style.animation = 'none'; carry(b, i); return b; }) : [h('span', { class: 'none' }, 'Your bag is empty.')])); el.socks.replaceChildren(h('span', { svg: sockPic(0) }), `${socks.size}/${list.length}`);
}
// Tap a thing in the bag and then the room, or drag it there.
function carry(b, i) {
  let from = null, ghost = null; b.addEventListener('pointerdown', (e) => { from = [e.clientX, e.clientY]; try { b.setPointerCapture(e.pointerId); } catch { /* fine */ } }); b.addEventListener('pointermove', (e) => { if (!from) return; if (!ghost && Math.hypot(e.clientX - from[0], e.clientY - from[1]) > 12) { ghost = h('div', { class: 'ghost', svg: ITEM[i] }); document.body.append(ghost); sfx('pop', { vol: .3 }); } if (ghost) { ghost.style.left = `${e.clientX}px`; ghost.style.top = `${e.clientY}px`; const v = el.view.getBoundingClientRect(); if (e.clientY < v.bottom) el.view.scrollLeft += e.clientX < 44 ? -12 : e.clientX > innerWidth - 44 ? 12 : 0; } });
  const end = (e) => { if (!from) return; from = null; if (!ghost) return; ghost.remove(); ghost = null; off = Date.now(); if (e.type === 'pointercancel') return; const t = document.elementFromPoint(e.clientX, e.clientY), a = t?.closest('[data-at]'), o = t?.closest('[data-item]'); if (a) { held = i; touch(a.dataset.at); } else if (o && o !== b) join(i, o.dataset.item); };
  b.addEventListener('pointerup', end); b.addEventListener('pointercancel', end); b.addEventListener('click', () => { if (Date.now() - (off ?? 0) < 60) return; if (held && held !== i) return join(held, i); held = held === i ? null : i; sfx(held ? 'pop' : 'tick'); say(held ? `You are holding ${ITEMS[i]}. What is it for?` : 'Back in the bag.', true); bag(); });
}
function join(a, b) { const r = mix(S, a, b); held = null; if (r.step) return happen(r, null); say('Those two do not go together. They have been introduced now, at least.'); sfx('boing', { vol: .3 }); bag(); }
function happen(r, at) {
  const T = curT(), s = r.step, g = at && find(at), p = g ? mid(g) : [50, 80]; held = null; asked = { id: '', n: 0 }; keepGame(); sfx(s.snd); setTimeout(() => sound.chime(S.done.length), 220); paint(); burst(p, s.door ? 26 : 12); bag(s.give); say(r.say, true);
  if (s.id === T.lampStep) fly(76, 34); if (s.door) { el.r.hidden = true; const t = playing; setTimeout(() => { if (t !== playing || !el.room.isConnected) return; if (over(S)) { wins = ++stores[tale].wins; save.set(keyOf('wins', tale), wins); front(true); } else go(S.room + 1); }, 2300); }
}
function touch(at) {
  const T = curT();
  if (at === 'door' && S.done.includes(`door${S.room}`)) return S.room === 4 ? front(true) : go(S.room + 1);
  if (at.startsWith('bell')) return ring(+at[4], true);
  if (at === 'frog' && !held) return hum();
  if (at === 'scope' && !held) return sky();
  if (at === 'cuckoo' && !held) return cuckoo();
  if (at === 'note' && !held) { sfx('page'); return say(T.noteMsg); }
  const r = tap(S, at, held); if (r.step && !r.code) return happen(r, at); if (r.code) return panel(r.step, at); const g = find(at); g?.animate?.([{ translate: '0' }, { translate: '7px' }, { translate: '-6px' }, { translate: '0' }], { duration: 260 });
  if (r.no) { sfx('boing', { vol: .35 }); say(r.say ? `Not ${ITEMS[held]}. ${r.say}` : `${ITEMS[held][0].toUpperCase()}${ITEMS[held].slice(1)} is no use there. Good thought, though.`, true); held = null; return bag(); } sfx('tick'); say(r.say ?? T.rest[at] ?? 'Dusty. Just how I like it.', true);
}
function sockFound(i, g) { const list = socksFor(tale); if (socks.has(i)) return; const p = mid(g); socks.add(i); save.set(keyOf('socks', tale), [...socks]); sfx('squish'); sound.chime(socks.size); g.remove(); burst(p, 10); say(socks.size === list.length ? 'That is every odd sock in this adventure! I shall knit them into one enormous sock, and live in it.' : ['An odd sock! So this is where they go.', 'Another odd sock. It has been here since you were three.', 'A sock. It smells of adventure. And foot.', 'One more sock. Its twin is still worried about it.'][socks.size % 4], true); if (socks.size === list.length) sound.win(); bag(); }
function drawer() { const list = socksFor(tale); sfx('open'); modal(`Odd socks — ${curT().title}`, h('p', socks.size === list.length ? 'Every single one. Somewhere, fifteen other socks are very happy.' : 'There are three hiding in every room.'), h('div', { class: 'drawer' }, list.map((_, i) => h('i', { class: socks.has(i) ? '' : 'no', svg: sockPic(i) })))); }
function hint() {
  const T = curT(), r = next(S); if (!r) return; if (asked.id !== r.id) asked = { id: r.id, n: 0 }; const n = asked.n++; sfx('twinkle', { vol: .5 }); if (r.room !== S.room) return say(r.room < S.room ? `I think we left something behind in ${T.place[r.room].toLowerCase()}. ${r.hint[0]}` : 'The next door is open. After you.', true);
  say(r.hint[Math.min(n, 1)], true); const at = r.at === 'bells' ? 'frog' : r.at, g = find(at); if (g) { const p = mid(g); fly(p[0] + (p[0] > 85 ? -7 : 5), p[1] - 12); look(p[0] * 10); burst(p, 5); } if (n > 0 || r.at === 'bag') for (const i of r.mix ?? [r.need]) el.bag.querySelector(`[data-item="${i}"]`)?.classList.add('point');
}
const ringOne = (i) => { const b = find(`bell${i}`)?.querySelector('.bell'); sfx('bell-bike', { vol: .12, rate: 2 }); sound.chime(NOTE[i]); if (b) { b.classList.remove('ring'); void b.getBoundingClientRect(); b.classList.add('ring'); setTimeout(() => b.classList.remove('ring'), 520); } };
function ring(i, mine) { const T = curT(); playing++; ringOne(i); if (!mine || S.done.includes(T.frogStep)) return; heard = [...heard, i].slice(-4); const r = crack(S, T.tuneCode, heard); if (r) { playing++; setTimeout(() => happen(r, 'frog'), 500); } else if (heard.length === 4 && !(heard.some((v, k) => heard.slice(k).every((w, q) => w === S.codes[T.tuneCode][q])))) say('A nice tune, but not quite the same. Tap to hear it again.', true); }
function hum() { const T = curT(); if (S.done.includes(T.frogStep)) { sfx(tale === 0 ? 'frog' : tale === 1 ? 'chime' : 'bird'); return say(T.frogDone, true); } const me = ++playing; heard = []; sfx(tale === 0 ? 'frog' : tale === 1 ? 'chime' : 'bird', { vol: .5 }); say(T.frogHint, true); look(740); S.codes[T.tuneCode].forEach((i, k) => setTimeout(() => { if (me === playing && el.room.isConnected) ringOne(i); }, 700 + k * 750)); }
function cuckoo() { const T = curT(); if (!S.done.includes(T.windStep)) { sfx('tick'); return say(T.cuckooSleep, true); } const n = S.codes[T.hourCode][0], me = ++playing; say(T.cuckooAsk, true); for (let k = 0; k < n; k++) setTimeout(() => { if (me !== playing || !el.room.isConnected) return; sfx('bird', { rate: 1.2 }); sound.chime(k % 2 ? 1 : 3); const g = find('cuckoo'); if (g) { const p = mid(g); burst([p[0], p[1] - 8], 4); g.animate([{ translate: '0' }, { translate: '0 -8px' }, { translate: '0' }], { duration: 300 }); } say(`${T.cuckooWord.repeat(k + 1)}`, true); }, 500 + k * 850); }
function sky() { const T = curT(); sfx('open'); modal(T.skyTitle, h('div', { svg: `<svg class="sky" viewBox="0 0 400 200"><rect width="400" height="200" fill="#141c4e"/>${Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 97) % 400}" cy="${(i * 53) % 200}" r="${1 + i % 3 * .6}" fill="#fff"/>`).join('')}${S.codes[T.skyCode].map((v, i) => `<g transform="translate(${20 + i * 94} ${i % 2 ? 80 : 46}) scale(.12)"><g transform="scale(10.500)">${symbol(v).replace('<svg ', '<svg width="64" height="64" ')}</g></g>`).join('')}<path d="M0 200q100-40 200-14t200-16v30z" fill="#2c3f86"/></svg>` }), h('p', T.skyDesc)); }
function panel(r, at) {
  const T = curT(), kind = r.code, mode = T.codeKinds[kind], set = S.codes[kind], now = mode === 'hour' ? [12] : [0, 0, 0, 0].slice(0, set.length); let done = false; sfx('open'); const grid = h('div'), [head, sub] = T.lockText[kind], d = modal(head, h('p', sub), grid);
  const test = () => { if (done || now.join() !== set.join()) return; done = true; setTimeout(() => { d.close(); const q = crack(S, kind, now); if (q) happen(q, at); }, 550); grid.querySelectorAll('button').forEach((b) => b.classList.add('ok')); sfx('coin'); };
  const face = (i) => mode === 'colour' ? h('i', { style: `background:${COLOURS[now[i]]}` }) : mode === 'shape' ? h('span', { svg: symbol(now[i]), style: 'width:60px' }) : String(now[i]);
  const dialIt = () => { grid.replaceChildren(h('button', { type: 'button', 'aria-label': `The clock says ${now[0]}. Move it on.`, style: 'border:0;background:none;display:block;margin:auto;cursor:pointer;padding:0', onclick: (e) => { if (done) return; const b = e.currentTarget.getBoundingClientRect(), dx = e.clientX - b.left - b.width / 2, dy = e.clientY - b.top - b.height / 2; now[0] = e.detail === 0 || Math.hypot(dx, dy) < 34 ? now[0] % 12 + 1 : Math.round((Math.atan2(dx, -dy) / 6.2832 * 12 + 12) % 12) || 12; sfx('clock-tick'); dialIt(); }, svg: `<svg class="dial" viewBox="-110 -110 220 220"><circle r="106" fill="#ffd23e"/><circle r="92" fill="#fff"/>${Array.from({ length: 12 }, (_, k) => `<text x="${Math.sin((k + 1) * .5236) * 74}" y="${-Math.cos((k + 1) * .5236) * 74 + 9}" text-anchor="middle" font-size="25" style="font-family:var(--puffy)" fill="#5a3a9a">${k + 1}</text>`).join('')}<path d="M0 0V-46" stroke="#e2453f" stroke-width="13" stroke-linecap="round" transform="rotate(${now[0] * 30})"/><circle r="9" fill="#2b2140"/></svg>` })); test(); };
  if (mode === 'hour') return dialIt(); const n = mode === 'colour' ? COLOURS.length : mode === 'shape' ? SHAPES.length : 10; grid.className = 'lock'; set.forEach((_, i) => { const b = h('button', { type: 'button', 'aria-label': `Lock ${i + 1}, change it`, onclick: () => { if (done) return; now[i] = (now[i] + 1) % n; b.replaceChildren(face(i)); sfx('click-switch'); test(); } }, face(i)); grid.append(b); }); test();
}
front(false);
