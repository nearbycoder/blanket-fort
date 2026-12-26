import { h, ready as fort, stage, save, keep, api, toast, oops, sure, sound, sayButton, clamp, calm, pick, modal } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { ART, HUES, name, pic, FAVES, GUESSES } from './bits.js';
import { E, mix, turf, box, line, star, later as pal, season, light, spots, backdrop, swing, weather, plant, PLANTS, tin, COLOURS, GARDEN_THEMES } from './garden.js';
import * as F from './forms.js';

const me = await fort;
const G = { tins: [], bday: null, later: null, theme: 'orchard', south: false, ...await save.get('garden', {}) };
if (!GARDEN_THEMES[G.theme]) G.theme = 'orchard';
const main = document.getElementById('main'), ui = h('div', { class: 'ui' }), view = h('div', { class: 'view' }, ui), fx = sparks();
const today = () => F.iso(new Date()), store = () => save.set('garden', G), SITE = 'save/time-capsule/', wait = (ms) => new Promise((ok) => setTimeout(ok, ms));
main.append(view);

const LATER_TIN = { id: 'later', name: "Later's tin", look: { colour: 0, pattern: 3, sticker: 1 }, spot: 1, plant: 0, buried: F.later(new Date(), { y: -1 }), due: today() };
const SAID = { note: 'Dear Later,\nI have put half a biscuit in here. Do not eat it before the day.\nI hope you are well and have not lost the scarf.\nLove from Later', feel: 'excited', tall: 71, faves: { eat: 'carrot', do: 'sleeping' }, guess: { learn: 'whistle', own: 'the biscuit will still be nice' }, bits: ['biscuit', 'button', 'feather'] };
const NOW = { note: 'Dear Later,\nI ate it. It was very soft. No regrets.', feel: 'happy', tall: 74, faves: { eat: 'carrot', do: 'swimming' }, guess: { learn: 'nearly', own: 'yes' } };

let W = 10, H = 10, t = 0, bg = null, look = '', mode = 'garden', at = 0, D = null, cur = null, now = {}, page = 0, wet = {}, hop = {}, water = null, glad = 0, soil = null, cells = [], mud = 1, taps = 0, phase = '', py = 0, vy = 0, fill = 0, open = 0, wig = 0, flying = [], clods = [], swingAt = [0, 0], fixed = false, busy = false, heldTin = null, slip = 0;
const small = () => W < 700, big = (txt, fn, cls = '') => h('button', { class: 'big ' + cls, type: 'button', onclick: fn }, txt), foot = (...k) => h('div', { class: 'foot' }, ...k), head = (s) => h('div', { class: 'head' }, h('p', s), sayButton(s));
const spotOf = (q) => spots(W, H)[q.spot], ripe = (q) => today() >= q.due;
const grown = (q) => (ripe(q) ? 1 : clamp((Date.now() - (q.at ?? F.day(q.buried))) / Math.max(1, F.day(q.due) - (q.at ?? F.day(q.buried))), .03, .985));
const living = () => [...(G.later ? [] : [LATER_TIN]), ...G.tins.filter((q) => !q.opened)];
const scale = () => (small() ? .72 : 1.12), title = (q) => q.name || 'My tin';
const cv = stage(view, draw, { resize(w, hh) { W = w; H = hh; bg = null; if (mode === 'dig' || mode === 'bury') dirt(); if (mode === 'garden') setTimeout(() => mode === 'garden' && garden(), 0); } }).canvas;
const go = (m, ...kids) => { mode = m; at = 0; ui.replaceChildren(...kids.filter(Boolean)); };

// ---------- the garden, and calling on a tin
function garden() {
  D = null; cur = null; fixed = false;
  const p = spots(W, H), z = scale(), was = document.activeElement?.dataset?.tin;
  go('garden',
    ...living().map((q) => h('button', { class: 'spot', type: 'button', 'data-tin': q.id, 'aria-label': `${title(q)}. ${ripe(q) ? 'Ready to come up.' : 'Growing.'}`, style: `left:${p[q.spot][0]}px;top:${p[q.spot][1]}px;width:${84 * z}px;height:${(ripe(q) ? 150 : 90) * z}px`, onclick: () => visit(q) })),
    head(living().some(ripe) ? 'Something has finished waiting.' : living().length ? 'All asleep. All growing.' : 'A quiet garden, and room for a tin.'),
    foot(
      big('Fill a tin', start),
      big('Garden look', () => F.gardenLook(G, () => { bg = null; store(); }), 's b'),
      (G.later || G.tins.some((q) => q.opened)) && big('Tins that came up', shelf, 'b')
    )
  );
  if (was) ui.querySelector(`[data-tin="${was}"]`)?.focus();
}

function visit(q) {
  cur = q; hop[q.id] = 1; sfx(ripe(q) ? 'sparkle' : 'pop');
  const mine = q.id !== 'later', soft = q.buried === today() && mine, ready = ripe(q);
  const words = ready ? `Buried on ${F.short(q.buried)}. It has finished waiting, and it may come up whenever you like.` : `Buried on ${F.short(q.buried)}. It may come up on ${F.long(q.due)}, or any day after.`;
  ui.querySelector('.card')?.remove(); ui.querySelector('.foot')?.remove();
  const what = h('p', { role: 'status', style: 'font-weight:700;min-height:1.5em;color:#4a3a9a' }, ready ? '' : `A ${PLANTS[q.plant % PLANTS.length].toLowerCase()}, by the look of it.`);
  const card = h('div', { class: 'card', style: W > 1100 ? `left:${spotOf(q)[0] > W / 2 ? 27 : 73}%` : '' },
    h('div', { class: 't' }, h('h2', title(q)), sayButton(title(q) + '. ' + words)),
    h('p', words),
    what,
    h('div', { class: 'row' },
      ready && big('Dig it up', () => dig(q)),
      !ready && big('Water it', () => { water = { q, u: 0 }; wet[q.id] = 1; glad = 1; what.textContent = pick(['Glug. It liked that.', 'A leaf waved. Probably the wind.', 'The tin is dry inside. Do not worry.', 'A worm says thank you.']); }),
      !ready && big('Listen', async () => { hop[q.id] = 1; const r = mine ? await save.get('tin-' + q.id) : null, b = r?.items?.bits ?? [], has = r?.items ?? {}; sfx(b.length ? 'match' : 'page', { vol: .6 }); setTimeout(() => sfx(has.note ? 'page' : 'knock', { vol: .5 }), 260); what.textContent = b.length > 2 ? 'Rattle rattle. Lots of small things.' : b.length ? 'Something goes tink.' : has.note || has.draw ? 'Something papery rustles.' : 'Very quiet. Something is thinking.'; }, 's b'),
      big('Back', () => { sfx('close'); garden(); }, 's b')
    ),
    !ready && mine && h('div', { class: 'row' }, h('button', { class: 'btn soft', type: 'button', onclick: async () => { if (soft) return again(q); if (await sure('Dig it up early?', `This one was going to wait until ${F.short(q.due)}. It is your tin, so it is up to you.`, 'Dig it up', 'Let it sleep')) dig(q); } }, soft ? 'I forgot something' : 'Dig it up early'))
  );
  ui.append(card); card.querySelector('.big')?.focus({ preventScroll: true });
}

async function again(q) {
  const r = await save.get('tin-' + q.id); if (!r) return toast('That one is stuck. Try again in a moment.');
  G.tins = G.tins.filter((z) => z !== q); D = { items: r.items, look: q.look, name: q.name };
  await save.set('draft', D); store(); sfx('dig'); bench(); toast('The soil was still soft. Out it came.');
}

function shelf() {
  const list = [...G.tins.filter((q) => q.opened).reverse(), ...(G.later ? [{ ...LATER_TIN, opened: G.later }] : [])];
  const d = modal('Tins that came up', h('div', { class: 'shelf' }, list.map((q) => {
    const c = h('canvas', { width: 168, height: 140 });
    tin(c.getContext('2d'), 84, 122, .85, q.look, { awake: true });
    return h('button', { type: 'button', onclick: () => { d.close(); read(q); } }, c, h('span', title(q), h('br'), h('small', `Came up on ${F.short(q.opened)}`)));
  })));
}

// ---------- filling a tin
const empty = () => ({ items: { faves: {}, guess: {}, bits: [] }, look: { colour: Math.floor(Math.random() * COLOURS.length), pattern: 0, sticker: 0 }, name: '' });
async function start() {
  if (spots(W, H).every((_, i) => living().some((q) => q.spot === i))) return toast('The garden is full. One of these will come up soon and make room.');
  const d = await save.get('draft'); D = d?.items ? d : empty(); sfx('open'); bench();
}
const has = { note: () => D.items.note?.trim(), draw: () => D.items.draw, faves: () => Object.keys(D.items.faves).length, feel: () => D.items.feel, tall: () => D.items.tall, guess: () => Object.keys(D.items.guess).length, bits: () => D.items.bits.length, paint: () => D.painted };
const filled = () => Object.keys(has).filter((k) => k !== 'paint' && has[k]()).length;
const TRAY = [['note', 'A note', 'note'], ['draw', 'A drawing', 'painting'], ['faves', 'Favourites', 'strawberries'], ['feel', 'Today I feel', 'happy'], ['tall', 'How tall', 'tall'], ['guess', 'Guesses', 'guess'], ['bits', 'Treasures', 'shell'], ['paint', 'The tin', 'brush']];

function bench() {
  const I = D.items;
  const forms = { note: () => F.note(I.note, (v) => { I.note = v; }), draw: () => F.drawing(I.draw, (v) => { I.draw = v; }), faves: () => F.faves(I.faves, () => {}), feel: () => F.moods(I.feel, (v) => { I.feel = v; }), tall: () => F.tall(I.tall, (v) => { I.tall = v; }), guess: () => F.guesses(I.guess, () => {}), bits: () => F.bits(I.bits, () => {}), paint: () => F.paint(D, () => { D.painted = true; }) };
  const row = TRAY.map(([k, label, a]) => h('button', { type: 'button', class: has[k]() ? 'in' : '', onclick: async () => { const was = JSON.stringify(I[k] ?? null); await forms[k](); if (mode !== 'fill') return; if (k !== 'paint' && has[k]() && JSON.stringify(I[k] ?? null) !== was) drop(k === 'faves' ? Object.values(I.faves)[0] : k === 'feel' ? I.feel : k === 'bits' ? I.bits.at(-1) : a); save.set('draft', D); bench2(); } }, h('span', { svg: ART[a] }), label));
  const bench2 = () => { TRAY.forEach(([k], i) => { row[i].className = has[k]() ? 'in' : ''; }); };
  go('fill', head('Put in as much or as little as you like.'), h('div', { class: 'tray' }, row, h('div', { class: 'bar' }, big('Bury it', bury), big('Back', () => { save.set('draft', D); sfx('close'); garden(); }, 's b'))));
}
function drop(k) { flying.push({ k, x: W / 2 + (Math.random() - .5) * 240, y: -40, vy: 60, a: 0, fall: true }); sfx('whoosh', { vol: .4 }); }
async function bury() {
  if (!filled()) { sfx('boing'); return toast('It is empty. Pop one thing in first, even a tiny one.'); }
  const due = await F.when(G.bday, (q) => { G.bday = q; store(); }); if (!due) return;
  D.due = due; const p = spots(W, H), z = scale(); sfx('chime');
  go('spot', head('Where shall it sleep?'), ...p.map(([x, y], i) => !living().some((q) => q.spot === i) && h('button', { class: 'spot', type: 'button', 'aria-label': 'Bury it here', style: `left:${x}px;top:${y + 14}px;width:${88 * z}px;height:${70 * z}px`, onclick: () => { D.spot = i; hole(); } })), foot(big('Back', bench, 's b')));
}

// ---------- down it goes
const cut = () => ({ x: W / 2, y: H * .7, s: Math.min(W / 330, H / 520, 1.7) });
function dirt() {
  const d = Math.min(1.5, devicePixelRatio || 1); soil = document.createElement('canvas'); soil.width = W * d; soil.height = H * d;
  const c = soil.getContext('2d'); c.scale(d, d); const y = H * .3, g = c.createLinearGradient(0, y, 0, H); g.addColorStop(0, '#96604e'); g.addColorStop(1, '#5a342e'); c.fillStyle = g; c.fillRect(0, y, W, H);
  for (let i = 0; i < 90; i++) E(c, ['#7a4a3c', '#b07a62', '#6a3e34', '#c8b0a8'][i % 4], mix(i, 5) * W, y + 16 + mix(i, 6) * (H - y), 4 + i % 7, 3 + i % 5, i);
  for (let i = 0; i < 5; i++) { const x = W * (.12 + i * .2), v = y + 60 + (i * 83) % (H * .4); line(c, '#e89aa0', 9, [x, v], [x + 14, v - 16, x + 28, v], [x + 40, v + 14, x + 54, v]); E(c, '#3a2440', x + 52, v - 2, 1.8); }
  c.fillStyle = turf(G.south, G.theme); c.beginPath(); c.moveTo(0, y + 16); for (let x = 0; x <= W; x += 14) c.lineTo(x, y + 14 + (x / 14 % 2 ? 9 : 0)); c.lineTo(W, y - 12); c.lineTo(0, y - 12); c.fill();
  const q = cut(); cells = []; for (let i = -4; i <= 4; i++) for (let j = 0; j < 7; j++) cells.push([q.x + i * 21 * q.s, q.y + 6 - j * 19 * q.s, false]);
  c.globalCompositeOperation = 'destination-out';
}
function scrape(x, y, r, quiet) {
  const c = soil.getContext('2d'); c.fillStyle = '#000';
  for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(x + Math.cos(i * 1.05) * r * .3, y + Math.sin(i * 1.05) * r * .3, r * .8, 0, 7); c.fill(); }
  let n = 0; for (const q of cells) if (!q[2] && Math.hypot(q[0] - x, q[1] - y) < r) { q[2] = true; n++; }
  if (quiet) return;
  if (t - scrape.t > .13) { scrape.t = t; sfx('dig', { vol: .5, rate: .85 + Math.random() * .4 }); }
  if (clods.length < 70) for (let i = 0; i < 2; i++) clods.push({ x, y, vx: (Math.random() - .5) * 260, vy: -160 - Math.random() * 160, r: 4 + Math.random() * 6 });
  return n;
}
scrape.t = 0;
function hole() { sfx('dig'); dirt(); const q = cut(), r = 58 * q.s; for (let y = H * .24; y < q.y - 20 * q.s; y += r * .4) for (let i = -2; i <= 2; i++) scrape(q.x + i * 32 * q.s, y, r * .72, true); fill = 0; phase = 'above'; py = -H * .58; vy = 0; go('bury', head('One deep hole.'), foot(big('Down it goes', () => { if (phase !== 'above') return; phase = 'fall'; ui.replaceChildren(); sfx('whoosh'); }))); }
function shovel() { if (phase !== 'shovel') return; fill++; sfx('dig', { rate: .8 + fill * .07 }); const q = cut(); for (let i = 0; i < 16; i++) clods.push({ x: q.x + (Math.random() - .5) * 170 * q.s, y: H * .1, vx: 0, vy: 80 + Math.random() * 120, r: 5 + Math.random() * 8 }); if (fill >= 6) { phase = 'done'; ui.replaceChildren(); settle(); } }
async function settle() {
  const id = Date.now().toString(36), q = { id, name: D.name, look: D.look, spot: D.spot, plant: Math.floor(Math.random() * PLANTS.length), buried: today(), at: Date.now(), due: D.due };
  busy = true;
  try { await api(SITE + 'tin-' + id, { value: { items: D.items } }, 'PUT'); G.tins.push(q); await api(SITE + 'garden', { value: G }, 'PUT'); await api(SITE + 'draft', { value: null }, 'PUT'); }
  catch (e) { G.tins = G.tins.filter((z) => z !== q); busy = false; oops(e); return bench(); }
  busy = false; await wait(900); wet[id] = 1; hop[id] = 1; garden(); sound.good(); glad = 1;
  const [x, y] = spotOf(q); fx.burst(x, y - 20, { shapes: ['star'], n: 20 });
  toast(`Sleep well, ${title(q)}. It may come up on ${F.short(q.due)}.`, 5200);
}

// ---------- up it comes
function dig(q) { cur = q; now = {}; heldTin = null; dirt(); mud = 1; taps = 0; phase = 'dig'; py = 0; open = 0; flying = []; go('dig', head('Scrape the soil away.'), foot(big('Dig', scoop))); sfx('dig'); (q.id === 'later' ? Promise.resolve({ items: SAID, now: NOW }) : save.get('tin-' + q.id)).then((r) => { heldTin = r; }, oops); }
function scoop() { if (phase === 'dig') { const l = cells.filter((q) => !q[2]), p = pick(l); if (p) { scrape(p[0], p[1], 50 * cut().s); check(); } } else if (phase === 'mud') { mud = Math.max(0, mud - .2); sfx('brush-dust'); check(); } else if (phase === 'lid') lid(); }
function check() { if (phase === 'dig' && cells.filter((q) => q[2]).length > cells.length * .8) { phase = 'rise'; vy = 0; sfx('power-up'); ui.replaceChildren(head('Here it comes.')); } else if (phase === 'mud' && mud <= .06) { mud = 0; phase = 'lid'; sfx('sparkle'); const q = cut(); fx.burst(q.x, H * .5, { shapes: ['star'], n: 16 }); ui.replaceChildren(head('Three taps on the lid.'), foot(big('Tap', scoop))); } }
function lid() {
  if (busy) return; taps++; wig = 1; sfx('knock', { rate: .9 + taps * .15 });
  if (taps < 3) return;
  if (!heldTin) { taps = 2; return toast('The lid is a bit stiff. Once more.'); }
  phase = 'open'; busy = true; ui.replaceChildren(); sfx('drum-roll', { vol: .5 });
  setTimeout(() => {
    sfx('magic'); sound.win();
    const I = heldTin.items, k = [I.note && 'note', I.draw && 'painting', ...Object.values(I.faves ?? {}).filter((v) => ART[v]), I.feel, I.tall && 'tall', Object.keys(I.guess ?? {}).length && 'guess', ...(I.bits ?? [])].filter(Boolean).slice(0, 13);
    flying = k.map((v, i) => ({ k: v, u: -i * .09, a: i / k.length * 6.283 - 1.57 }));
    phase = 'burst'; at = 0; busy = false;
    setTimeout(() => { if (phase === 'burst') ui.replaceChildren(head(`Hello again. It is ${F.short(today())}.`), foot(big('Look inside', () => { if (cur.id === 'later') { G.later = today(); store(); } else if (!cur.opened) { cur.opened = today(); store(); } read(cur, heldTin); }))); }, calm ? 600 : 2100);
  }, 700);
}

// ---------- then and now
async function read(q, got) {
  cur = q;
  const r = got ?? (q.id === 'later' ? { items: SAID, now: NOW } : await save.get('tin-' + q.id));
  if (!r) return toast('That one is stuck. Try again in a moment.');
  fixed = q.id === 'later' || !!q.guest; now = r.now ?? {}; now.faves ??= {}; now.guess ??= {}; heldTin = r;
  if (q.id === 'later' && !r.items.draw) r.items.draw = doodle(false), r.now.draw = doodle(true);
  page = q.guest ? 1e3 : 0; mode = 'look'; turn(0);
}
const keepNow = () => { if (!fixed) { heldTin.now = now; save.set('tin-' + cur.id, { items: heldTin.items, now }); } };
function pair(a, b, cls = '', x = 'Then', y = 'Now') { return h('div', { class: 'tn ' + cls }, h('div', { class: 'was' }, h('h3', x), a), h('div', { class: 'is' }, h('h3', y), b)); }
const thing = (v) => h('div', { style: 'display:grid;justify-items:center;gap:6px' }, F.art(v), name(v));
const change = (v, fn) => h('button', { class: 'big s', type: 'button', onclick: fn }, v), said = (s) => h('p', { class: 'say', role: 'status' }, s);

function leaves() {
  const I = heldTin.items, L = [], re = () => { keepNow(); turn(0); };
  if (I.note?.trim()) L.push(['A note from then', () => [h('p', { class: 'letter' }, I.note.trim()), h('div', { class: 'row', style: 'justify-content:center' }, sayButton(I.note), !fixed && !now.note && change('Write back', async () => { await F.note('', (v) => { now.note = v; }, 'Dear younger me'); re(); })), now.note && [h('h3', { style: 'text-align:center;margin-top:12px' }, 'And the answer'), h('p', { class: 'letter' }, now.note)]]]);
  if (I.feel) L.push(['How it felt', () => [pair(thing(I.feel), now.feel ? [thing(now.feel), !fixed && change('Change', () => F.moods(null, (v) => { now.feel = v; }).then(re))] : change('How about today?', () => F.moods(null, (v) => { now.feel = v; }).then(re))), said(!now.feel ? '' : now.feel === I.feel ? 'The very same weather inside.' : 'Feelings move about. That is what they are for.')]]);
  if (I.tall) L.push(['How tall', () => { const line2 = said(''), tell = (n) => { const e = n - I.tall; line2.textContent = e > 1 ? `${e} cm taller. That is about ${e} peas, stacked up.` : e === 1 ? '1 cm taller. One whole pea.' : e === 0 ? 'Exactly the same. Good steady work.' : 'Shorter. Somebody was on tiptoes last time.'; }; if (fixed || now.tall) { if (now.tall) tell(now.tall); return [pair(h('b', { style: 'font:400 2.6rem/1.2 var(--puffy)' }, I.tall + ' cm'), h('b', { style: 'font:400 2.6rem/1.2 var(--puffy)' }, (now.tall ?? '?') + ' cm'), 'slim'), F.giraffe(now.tall ?? I.tall, () => {}, I.tall, true), line2, !fixed && h('div', { class: 'row', style: 'justify-content:center' }, change('Measure again', () => { delete now.tall; re(); }))]; } let v = I.tall; return [said(`The purple dashes are you, then: ${I.tall} cm. Where are you now?`), F.giraffe(I.tall, (q) => { v = q; }, I.tall), h('div', { class: 'row', style: 'justify-content:center;margin-top:8px' }, change('That is me', () => { now.tall = v; sfx('stamp'); re(); }))]; }]);
  for (const [k, q, list] of FAVES) if (I.faves?.[k]) L.push([q, () => { const n = now.faves[k], choose = () => F.one(q + ', now', list, n, (v) => { v ? now.faves[k] = v : delete now.faves[k]; }).then(re); return [pair(thing(I.faves[k]), n ? [thing(n), !fixed && change('Change', choose)] : [change('Still that', () => { now.faves[k] = I.faves[k]; sfx('match'); re(); }), change('Something new', choose)]), said(!n ? '' : n === I.faves[k] ? 'Still the best. Some things are just right.' : `Goodbye ${name(I.faves[k])}, hello ${name(n)}.`)]; }]);
  if (Object.keys(I.guess ?? {}).length) L.push(['The guesses', () => [...GUESSES.map(([k, q]) => [k, q]), ['own', 'And']].filter(([k]) => I.guess[k]).map(([k, q]) => { const s = `${q} ${I.guess[k]}.`; return h('div', { class: 'q' }, h('p', s), h('div', { class: 'chips', style: 'margin:0' }, [['yes', 'Yes'], ['nearly', 'Nearly'], ['no', 'Not yet']].filter(([v]) => !fixed || now.guess[k] === v).map(([v, w]) => h('button', { type: 'button', 'aria-pressed': String(now.guess[k] === v), onclick: () => { if (fixed) return; now.guess[k] = v; sfx(v === 'yes' ? 'coin' : v === 'nearly' ? 'twinkle' : 'boing', { vol: .6 }); re(); } }, w)))); })]);
  if (I.draw) L.push(['The drawing', () => [pair(h('img', { src: I.draw, alt: 'The drawing from then' }), now.draw ? [h('img', { src: now.draw, alt: 'The drawing from now' }), !fixed && change('Draw again', () => F.drawing(now.draw, (v) => { now.draw = v; }, 'The same thing, now').then(re))] : change('Draw it again', () => F.drawing(null, (v) => { now.draw = v; }, 'The same thing, now').then(re))), said(now.draw ? 'Two drawings by the same person. Sort of.' : 'You could draw the same thing now and see what your hand has learned.')]]);
  if (I.bits?.length) L.push(['The treasures', () => [h('div', { class: 'picks' }, I.bits.map((k) => h('button', { class: 'pickb', type: 'button', onclick: (e) => { sfx({ marble: 'marble', key: 'coin', coin: 'coin', feather: 'whoosh', shell: 'waves', bell: 'chime', dice: 'dice' }[k] ?? 'match', { vol: .6 }); if (!calm) e.currentTarget.animate([{ transform: 'none' }, { transform: 'translateY(-22px) rotate(14deg)' }, { transform: 'none' }], 420); } }, h('span', { svg: ART[k] }), name(k)))), said(I.bits.includes('biscuit') ? 'All still here. The biscuit has gone a bit soft.' : 'All still here, and only a little dusty.')]]);
  L.push(['Then and now', () => { const c = poster(1000); c.className = 'poster'; c.setAttribute('role', 'img'); c.setAttribute('aria-label', 'A picture of then and now, side by side'); return [c, h('div', { class: 'row', style: 'justify-content:center;margin-top:12px' }, !fixed && change('Keep the picture', keepIt), change('Save as a file', () => { const a = h('a', { href: poster(1400).toDataURL('image/png'), download: 'then-and-now.png' }); a.click(); sfx('camera'); }), !fixed && change('Fill the next tin', () => { G.tins.includes(cur) && keepNow(); garden(); start(); }))]; }]);
  return L;
}

function turn(d) {
  const L = leaves(); page = clamp(page + d, 0, L.length - 1); if (d) sfx('page');
  const [s, fn] = L[page], last = page === L.length - 1;
  const body = h('div', { class: 'pages' }, h('h2', s), h('div', fn()), h('div', { class: 'nav' }, cur.guest ? h('span') : big(page ? 'Back' : 'Close', () => { if (page) turn(-1); else { sfx('close'); garden(); } }, 's b'), h('i', L.map((_, i) => h('b', { class: i === page ? 'on' : '' }))), big(last ? 'Done' : 'Next', () => { if (!last) return turn(1); sfx('close'); history.replaceState(null, '', location.pathname); garden(); glad = 1; }, 's')));
  if (!d) body.style.animation = 'none';
  ui.replaceChildren(body);
}

const bare = (o) => { const { note, ...r } = o; return r; };
async function keepIt() {
  const c = poster(700);
  const r = await keep('capsule', { data: { name: title(cur), look: cur.look, buried: cur.buried, opened: cur.opened, items: bare(heldTin.items), now: bare(now) }, thumb: c.toDataURL('image/webp', .8), id: cur.made ?? null, title: title(cur) });
  if (r) { cur.made = r.id; store(); }
}

const img = {};
function photo(src, then) { if (!src) return null; if (img[src]) return img[src].complete ? img[src] : null; const i = new Image(); i.onload = then; i.src = src; img[src] = i; return null; }

function poster(w) {
  const c = h('canvas', { width: w, height: w * .72 }), g = c.getContext('2d');
  const go2 = () => {
    const k = w / 1000, I = heldTin.items; g.setTransform(k, 0, 0, k, 0, 0);
    const T = (s, x, y, z, f = '#3a2a70', al = 'center', font = '"Bagel Fat One"', max = 440) => { g.font = `${z}px ${font}`; g.textAlign = al; g.textBaseline = 'middle'; g.fillStyle = f; g.fillText(s, x, y, max); };
    box(g, '#cfc2f8', 0, 0, 500, 720, 0); box(g, '#ffe08a', 500, 0, 500, 720, 0);
    for (let i = 0; i < 40; i++) star(g, (i * 137) % 1000, (i * 89) % 720, 6 + i % 7, '#ffffff66', i);
    T('Then', 250, 52, 56); T('Now', 750, 52, 56, '#8a5210');
    T(F.short(cur.buried), 250, 96, 23, '#3a2a70', 'center', 'Andika'); T(F.short(cur.opened ?? today()), 750, 96, 23, '#6a4210', 'center', 'Andika');
    const icon = (v, x, y, s) => { if (HUES[v]) { E(g, '#fff', x, y, s * .46); E(g, HUES[v], x, y, s * .4); } else if (ART[v]) { const p = pic(v); if (p.complete) g.drawImage(p, x - s / 2, y - s / 2, s, s); else p.addEventListener('load', go2, { once: true }); } else if (v) star(g, x, y, s * .4, '#ffb52e'); };
    const hasDraw = I.draw || now.draw, sides = [[I, 0], [now, 500]];
    for (const [q, X] of sides) {
      const dw = 250, y0 = 130;
      if (hasDraw) { box(g, '#fff', X + 26, y0, dw + 14, 180, 14); const p = photo(q.draw, go2); if (p) g.drawImage(p, X + 33, y0 + 7, dw, 166); else if (!q.draw) T('?', X + 26 + dw / 2, y0 + 92, 60, '#c8bce8'); }
      const fx2 = hasDraw ? X + 386 : X + 160;
      box(g, '#ffffff88', hasDraw ? X + 302 : X + 60, y0, hasDraw ? 172 : 200, 180, 22);
      if (q.feel) icon(q.feel, fx2, y0 + 74, 96);
      T(q.feel ? name(q.feel) : '?', fx2, y0 + 146, 27, '#3a2a70', 'center', '"Bagel Fat One"', 160);
      if (!hasDraw) tin(g, X + 370, y0 + 160, .95, cur.look, { awake: X > 0 });
      const ks = FAVES.filter(([z]) => I.faves?.[z]).slice(0, 5);
      ks.forEach(([z], i) => {
        const x = X + 250 + (i - (ks.length - 1) / 2) * Math.min(96, 440 / ks.length), v = q.faves?.[z];
        box(g, '#ffffffaa', x - 43, 332, 86, 116, 18);
        if (v) { icon(v, x, 374, 60); const n = name(v), m = n.length > 10 && n.includes(' ') ? n.indexOf(' ', n.length / 2 - 2) : -1, m2 = m < 0 && n.length > 10 ? n.lastIndexOf(' ') : m; if (m2 > 0) { T(n.slice(0, m2), x, 418, 17, '#3a2a70', 'center', 'Andika', 82); T(n.slice(m2 + 1), x, 435, 17, '#3a2a70', 'center', 'Andika', 82); } else T(n, x, 428, 19, '#3a2a70', 'center', 'Andika', 80); }
        else T('?', x, 386, 40, '#b8a8e0');
      });
      if (I.tall) { const v = q.tall, bx = X + 42, bw = 416; box(g, '#ffffffaa', bx, 470, bw, 66, 20); box(g, X ? '#f0a52e' : '#8a7ad8', bx + 8, 478, v ? clamp((v - 40) / 160, .12, 1) * (bw - 16) : 60, 50, 14); T(v ? v + ' cm' : '?', bx + bw - 60, 504, 30, '#2a2440'); }
    }
    const gs = [...GUESSES.map(([k2, q]) => [k2, q]), ['own', 'And']].filter(([z]) => I.guess?.[z]).slice(0, 4);
    if (gs.length) {
      box(g, '#fffaf0', 30, 552, 940, 20 + gs.length * 34, 22);
      gs.forEach(([z, q], i) => { const y = 580 + i * 34, v = now.guess?.[z]; star(g, 56, y, 11, v === 'yes' ? '#ffb52e' : v === 'nearly' ? '#ffd88a' : '#d8ccf4'); T(`${q} ${I.guess[z]}.`, 78, y, 23, '#2e2050', 'left', 'Andika', 700); T(v ? { yes: 'Yes', nearly: 'Nearly', no: 'Not yet' }[v] : '', 944, y, 23, '#6a5acd', 'right'); });
    }
    if (I.bits?.length && gs.length < 3) { const y = gs.length ? 552 + 20 + gs.length * 34 + 38 : 624, z = gs.length ? 58 : 86; I.bits.forEach((b, i) => icon(b, 500 + (i - (I.bits.length - 1) / 2) * z * 1.25, y, z)); }
    box(g, '#fff', 497, 0, 6, 545, 0);
  };
  go2();
  return c;
}

function doodle(better) {
  const c = h('canvas', { width: 380, height: 255 }), g = c.getContext('2d');
  box(g, '#fffdf5', 0, 0, 380, 255, 0); line(g, '#4fae5a', 7, [10, 226], [180, better ? 214 : 234, 370, 224]);
  const x = 150;
  if (better) {
    E(g, '#ffd23f', 330, 44, 26); for (let i = 0; i < 9; i++) line(g, '#ffb52e', 4, [330 + Math.cos(i * .7) * 34, 44 + Math.sin(i * .7) * 34], [330 + Math.cos(i * .7) * 46, 44 + Math.sin(i * .7) * 46]);
    E(g, '#b8a8e8', x, 176, 40, 48); E(g, '#b8a8e8', x, 108, 36, 33); E(g, '#b8a8e8', x - 38, 120, 12, 32, .4); E(g, '#b8a8e8', x + 38, 120, 12, 32, -.4);
    box(g, '#e4572e', x - 32, 136, 64, 14, 6); E(g, '#2a2440', x - 12, 104, 4, 6); E(g, '#2a2440', x + 12, 104, 4, 6); line(g, '#2a2440', 3, [x - 9, 119], [x, 127, x + 9, 119]);
  } else {
    line(g, '#8a7ad8', 6, [x - 30, 120], [x - 34, 60, x + 4, 68], [x + 46, 74, x + 32, 124], [x + 6, 146, x - 30, 120]);
    line(g, '#8a7ad8', 6, [x - 16, 74], [x - 34, 14, x - 40, 60]); line(g, '#8a7ad8', 6, [x + 16, 74], [x + 44, 20, x + 46, 70]);
    line(g, '#8a7ad8', 6, [x, 144], [x + 4, 208]); line(g, '#8a7ad8', 6, [x + 4, 206], [x - 26, 228]); line(g, '#8a7ad8', 6, [x + 4, 206], [x + 34, 228]);
    line(g, '#8a7ad8', 6, [x - 40, 168], [x + 44, 158]); E(g, '#2a2440', x - 12, 96, 5); E(g, '#2a2440', x + 14, 102, 5); line(g, '#e4572e', 5, [x - 12, 116], [x + 2, 130, x + 18, 114]);
  }
  E(g, '#d9a05a', 262, 190, 24); for (const [a, b] of [[254, 182], [270, 186], [262, 200]]) E(g, '#5a3420', a, b, 4);
  return c.toDataURL('image/webp', .8);
}

// ---------- fingers on the canvas
let held = false;
const pt = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
cv.addEventListener('pointerdown', (e) => {
  const [x, y] = pt(e); held = true;
  if (mode === 'garden') {
    if (ui.querySelector('.card')) return garden();
    if (Math.hypot(x - swingAt[0], y - swingAt[1]) < 60) { glad = 1; sfx(pick(['bunny', 'giggle', 'boing'])); }
    else if (Math.hypot(x - bg.X, y - (bg.B - 60)) < 50) sfx('owl', { vol: .5 });
    else sfx('felt-step', { vol: .4 });
    fx.burst(x, y, { shapes: ['dot'], n: 6 });
    return;
  }
  if (mode === 'bury') return shovel();
  if (mode === 'fill') { wig = 1; return sfx('knock', { vol: .5 }); }
  if (mode === 'dig') { if (phase === 'lid') return lid(); rub(x, y); }
});
cv.addEventListener('pointermove', (e) => { if (held && mode === 'dig') rub(...pt(e)); });
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => { held = false; });
function rub(x, y) {
  if (phase === 'dig') { scrape(x, y, 44 * cut().s); check(); }
  else if (phase === 'mud' && Math.hypot(x - W / 2, y - H * .56) < 150 * cut().s) {
    mud = Math.max(0, mud - .022);
    if (t - scrape.t > .12) { scrape.t = t; sfx('brush-dust', { vol: .5 }); if (clods.length < 60) clods.push({ x, y, vx: (Math.random() - .5) * 160, vy: -90, r: 5 }); }
    check();
  }
}

// ---------- drawing it all
function draw(c, w, hh, dt) {
  t += dt; at += dt; glad = Math.max(0, glad - dt * .4); wig = Math.max(0, wig - dt * 2.2);
  const s = season(new Date(), G.south), l = light(), keyLook = `${s}|${l}|${G.theme}`;
  if (!bg || look !== keyLook) { bg = backdrop(W, H, s, l, G.theme); look = keyLook; }
  if (mode === 'dig' || mode === 'bury') return under(c, dt);
  const cd = mode === 'garden' && small() && cur && ui.querySelector('.card');
  const to = cd ? Math.max(0, spotOf(cur)[1] - (cd.offsetTop - 26)) : 0;
  slip += (to - slip) * Math.min(1, dt * 6);
  c.fillStyle = turf(G.south, G.theme); c.fillRect(0, 0, W, H);
  c.save(); c.translate(0, -slip); c.drawImage(bg.v, 0, 0, W, H); swingAt = swing(c, bg, t, H, glad);
  const p = spots(W, H), z = scale();
  if (mode === 'spot') p.forEach(([x, y], i) => { if (!living().some((q) => q.spot === i)) { E(c, '#7a4a3c', x, y, 36 * z, 12 * z); E(c, '#5a342e', x, y + 1, 28 * z, 8 * z); line(c, '#fff', 4, [x, y - 44 * z + Math.sin(t * 4 + i) * 6], [x, y - 20 * z + Math.sin(t * 4 + i) * 6]); line(c, '#fff', 4, [x - 9, y - 29 * z + Math.sin(t * 4 + i) * 6], [x, y - 19 * z + Math.sin(t * 4 + i) * 6], [x + 9, y - 29 * z + Math.sin(t * 4 + i) * 6]); } });
  for (const q of living().sort((a, b) => a.spot - b.spot)) {
    const [x, y] = p[q.spot]; hop[q.id] = Math.max(0, (hop[q.id] ?? 0) - dt); wet[q.id] = Math.max(0, (wet[q.id] ?? 0) - dt * .05);
    plant(c, x, y, z, q.plant, grown(q), t, { wet: wet[q.id] > 0, hop: hop[q.id] });
  }
  if (water) {
    water.u += dt; const [x, y] = p[water.q.spot], a = Math.min(1, water.u * 3), Y = y - (grown(water.q) * 90 + 78) * z;
    c.save(); c.translate(x + 50 * z, Y); c.scale(z, z); c.rotate(-.5 * a); box(c, '#5aa8d8', -24, -20, 50, 42, 8); line(c, '#5aa8d8', 9, [-22, 8], [-54, -16]); E(c, '#3f8ab8', -56, -18, 10, 7, .7); line(c, '#3f8ab8', 6, [20, -18], [46, -8, 24, 14]); c.restore();
    if (water.u > .3) for (let i = 0; i < 12; i++) { const u = (t * 1.7 + i / 12) % 1; E(c, '#a8e4ffdd', x - 12 * z + (i % 4) * 8 * z, Y + (10 + u * u * (grown(water.q) * 90 + 74)) * z, 2.5, 5); }
    if (!water.s) { water.s = 1; sfx('rain', { vol: .4 }); sfx('bubbles', { vol: .4 }); }
    if (water.u > 1.8) { fx.burst(x, y - 40, { shapes: ['star'], n: 8 }); sfx('twinkle', { vol: .5 }); water = null; }
  }
  c.restore();
  weather(c, W, H, t, s, l, G.theme);

  if (mode === 'fill') {
    c.fillStyle = '#2a1c50a0'; c.fillRect(0, 0, W, H);
    const tray = ui.querySelector('.tray')?.offsetHeight ?? 200, y = H - tray - (small() ? 40 : 46), k = clamp((y - 90) / 230, .7, 1.9);
    const G2 = c.createRadialGradient(W / 2, y - 80, 10, W / 2, y - 80, 300 * k); G2.addColorStop(0, '#ffe9a866'); G2.addColorStop(1, '#ffe9a800'); c.fillStyle = G2; c.fillRect(0, 0, W, H);
    box(c, '#a8745a', -10, y - 2, W + 20, H, 0); box(c, '#c8906e', -10, y - 6, W + 20, 16, 6);
    for (let i = 0; i < 9; i++) line(c, '#8a5a44', 2, [W * i / 8 - 30, y + 24 + i % 3 * 12], [W * i / 8 + 40, y + 24 + i % 3 * 12]);
    const I = D.items, peek = [I.note?.trim() && 'note', I.draw && 'painting', ...Object.values(I.faves).filter((v) => ART[v]), I.feel, I.tall && 'tall', Object.keys(I.guess).length && 'guess', ...I.bits].filter(Boolean).slice(0, 12);
    const n = peek.length;
    peek.forEach((v, i) => { const q = pic(v), a = n > 1 ? i / (n - 1) - .5 : 0, X = W / 2 + a * 128 * k, Y = y - 118 * k - (i % 2) * 20 * k + Math.sin(t * 1.6 + i) * 3; if (q.complete) { c.save(); c.translate(X, Y); c.rotate(a * .8 + Math.sin(t + i) * .05); c.drawImage(q, -21 * k, -21 * k, 42 * k, 42 * k); c.restore(); } });
    tin(c, W / 2, y, k * .98, D.look, { t, open: .01, lid: false, awake: true, tilt: Math.sin(wig * 20) * wig * .08 });
    if (W > 860) pal(c, W / 2 - 230 * k, y + 2, 1.15 * Math.min(1.3, k), t, { arm: wig });
    for (const f of flying) { f.vy += 900 * dt; f.y += f.vy * dt; f.a += dt * 3; const q = pic(f.k), ty = y - 110 * k; f.x += (W / 2 - f.x) * dt * 3; if (q?.complete) { c.save(); c.translate(f.x, f.y); c.rotate(f.a); c.drawImage(q, -30, -30, 60, 60); c.restore(); } if (f.y > ty) { f.gone = true; wig = 1; sfx('match'); sfx('sparkle', { vol: .4 }); fx.burst(W / 2, ty, { shapes: ['star'], n: 12 }); } }
    flying = flying.filter((f) => !f.gone);
  }
  if (mode === 'look') { c.fillStyle = '#2a1c5099'; c.fillRect(0, 0, W, H); }
  fx.draw(c, dt);
}

function under(c, dt) {
  const q = cut(), y0 = H * .3, S = c.createLinearGradient(0, 0, 0, y0); S.addColorStop(0, '#8fc4f8'); S.addColorStop(1, '#f0e8ff');
  if (look.includes('|night|') || look.includes('|dusk|')) S.addColorStop(0, '#4a3f9a');
  c.fillStyle = S; c.fillRect(0, 0, W, H);
  c.save(); c.beginPath(); c.rect(0, 0, W, y0); c.clip(); c.drawImage(bg.v, 0, -(bg.B - y0 + 34), W, H); c.restore();
  c.fillStyle = '#3a221e'; c.fillRect(0, y0, W, H);
  for (let i = 0; i < 40; i++) E(c, '#4a2c26', mix(i, 7) * W, y0 + mix(i, 8) * (H - y0), 12 + i % 9, 8, i);
  if (mode === 'bury') {
    if (phase === 'fall') { vy += 1800 * dt; py += vy * dt; if (py >= 0) { py = 0; if (vy > 160) { vy *= -.32; sfx('bounce', { vol: .5 }); wig = 1; } else { vy = 0; phase = 'shovel'; ui.replaceChildren(head('Now tuck it in.'), foot(big('Soil on top', shovel))); } } }
    const hang = phase === 'above' ? Math.sin(t * 2) * 8 : 0;
    tin(c, q.x, q.y + py + hang, q.s, D.look, { t, tilt: Math.sin(wig * 18) * wig * .1 + (phase === 'above' ? Math.sin(t * 1.4) * .05 : 0), awake: phase === 'above' });
    if (fill) { const top = q.y + 10 - fill / 6 * (q.y - y0 + 6); c.fillStyle = '#7a4c3e'; c.beginPath(); c.moveTo(0, H); c.lineTo(0, Math.max(top, y0)); for (let x = 0; x <= W; x += 20) c.lineTo(x, Math.max(y0 - 4, top) - Math.exp(-(((x - q.x) / (90 * q.s)) ** 2)) * 26 + Math.sin(x * .09 + fill) * 4); c.lineTo(W, H); c.fill(); }
    c.drawImage(soil, 0, 0, W, H);
    if (phase !== 'above' && !small()) pal(c, W * .16, y0 + 2, 1.2, t, { arm: phase === 'shovel' ? .5 + Math.sin(t * 5) * .4 : .2 });
  } else {
    if (phase === 'rise' || phase === 'mud' || phase === 'lid' || phase === 'open' || phase === 'burst') { py += (-H * .14 - py) * Math.min(1, dt * 3.4); if (phase === 'rise' && at && py < -H * .125) { phase = 'mud'; sfx('level-up', { vol: .5 }); ui.replaceChildren(head('Rub off the mud.'), foot(big('Rub', scoop))); } }
    if (phase === 'burst') open = Math.min(1, open + dt * 1.8);
    const X = q.x, Y = q.y + py;
    if (phase === 'dig') {
      tin(c, X, Y, q.s, cur.look, { t, mud }); c.drawImage(soil, 0, 0, W, H);
      if (!small()) pal(c, W * .14, y0 + 2, 1.2, t, { arm: .4 + Math.sin(t * 6) * .3 });
      if (at < 6 && cells.every((z) => !z[2])) { const fx1 = X + Math.sin(t * 2.4) * 80 * q.s; E(c, '#ffffff44', fx1, Y - 60 * q.s, 30); E(c, '#fffc', fx1, Y - 60 * q.s, 14); }
    } else {
      c.drawImage(soil, 0, 0, W, H);
      const g = c.createRadialGradient(X, Y - 60 * q.s, 10, X, Y - 60 * q.s, 330 * q.s); g.addColorStop(0, phase === 'burst' ? '#fff3b0ee' : '#fff3b088'); g.addColorStop(1, '#fff3b000');
      c.fillStyle = '#2a1c5066'; c.fillRect(0, 0, W, H); c.fillStyle = g; c.fillRect(0, 0, W, H);
      if (phase === 'burst') { c.save(); c.translate(X, Y - 90 * q.s); c.rotate(calm ? 0 : t * .18); c.fillStyle = '#fff6c04d'; for (let i = 0; i < 12; i++) { c.rotate(.5236); c.beginPath(); c.moveTo(0, 0); c.lineTo(-46 * open, -W - H); c.lineTo(46 * open, -W - H); c.fill(); } c.restore(); }
      tin(c, X, Y, q.s, cur.look, { t, mud, open, awake: phase === 'lid' || phase === 'open' || phase === 'burst', tilt: Math.sin(t * 40) * (phase === 'open' ? .05 : 0) + Math.sin(wig * 18) * wig * .12 });
      if (phase === 'burst') flying.forEach((f, i) => { f.u = Math.min(1, f.u + dt * .9); if (f.u <= 0) return; const e = 1 - (1 - f.u) ** 3, R1 = Math.min(W * .4, 270 * q.s), R2 = Math.min(H * .3, 190 * q.s), a = f.a + (calm ? 0 : t * .1), x = X + Math.cos(a) * R1 * e, yy = Y - 95 * q.s + (Math.sin(a) * R2 - 30 * q.s) * e, p = pic(f.k), z = (small() ? 54 : 78) * (.4 + e * .6); if (p?.complete) { c.save(); c.translate(x, Math.max(98, yy) + Math.sin(t * 2 + i) * 5); c.rotate(Math.sin(t + i) * .14); c.drawImage(p, -z / 2, -z / 2, z, z); c.restore(); } });
    }
  }
  for (const b of clods) { b.vy += 900 * dt; b.x += b.vx * dt; b.y += b.vy * dt; E(c, '#7a4a3c', b.x, b.y, b.r, b.r * .8, b.x); }
  clods = clods.filter((b) => b.y < (mode === 'bury' && fill ? q.y : H + 20));
  fx.draw(c, dt);
}

// ---------- begin
addEventListener('keydown', (e) => { if (mode === 'look' && !document.querySelector('dialog[open]') && !/INPUT|TEXTAREA/.test(document.activeElement?.tagName)) { if (e.key === 'ArrowRight') turn(1); else if (e.key === 'ArrowLeft' && page) turn(-1); } });
const opened = async () => {
  const id = /^#open\/([\w-]+)/.exec(location.hash)?.[1];
  if (!id) return garden();
  try { const m = await api('made/' + id); await read({ id: 'guest', guest: true, name: m.data.name, look: m.data.look, buried: m.data.buried, opened: m.data.opened }, { items: m.data.items, now: m.data.now }); }
  catch (e) { oops(e); garden(); }
};
addEventListener('hashchange', opened);
opened();
