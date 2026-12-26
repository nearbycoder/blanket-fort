import { h, $, ready, button, sayButton, save, sound, pick, party, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { backdrop } from '/shared/scenery.js';
import { IDEAS as FIRST } from './ideas.js';
import { MORE } from './more.js';
import { MORE2 } from './more2.js';
import { MORE3 } from './more3.js';
import { MORE4 } from './more4.js';
const IDEAS = [...FIRST, ...MORE, ...MORE2, ...MORE3, ...MORE4];
await ready; backdrop({ from: '#6fd0f5', to: '#c9f5a8', shapes: ['star', 'ring', 'heart', 'cloud'], colours: ['#fff', '#ffe27a', '#ff9ec4', '#8be07a'], n: 26, size: [10, 30], alpha: .5, hills: ['#8fd87a', '#6cc05f'] });
const did = new Set(await save.get('did', [])), f = { where: '', time: 0, who: 0 }; let now = null, busy = false;
const fits = (q) => (!f.where || q.where === f.where || q.where === 'both') && (!f.time || q.mins <= f.time) && (!f.who || !q.who || q.who === f.who), card = h('div', { class: 'idea', 'aria-live': 'polite' }), asks = h('div', { class: 'asks' }), wallet = h('div', { class: 'stamps' });
const ask = (k, list) => h('div', { class: 'row' }, list.map(([v, t]) => h('button', { type: 'button', class: 'btn soft', 'aria-pressed': String(f[k] === v), onclick: () => { f[k] = v; asked(); sound.tick(); } }, t)));
const asked = () => asks.replaceChildren(ask('where', [['', 'Anywhere'], ['in', 'Inside'], ['out', 'Outside']]), ask('time', [[0, 'Any time'], [10, 'Ten minutes'], [20, 'Twenty minutes']]), ask('who', [[0, 'Anyone'], [1, 'Just me'], [2, 'With someone']]));
const face = (q) => { const done = did.has(q.name); return [h('h2', q.name), h('p', { class: 'tags' }, h('span', `About ${q.mins} minutes`), h('span', { both: 'Inside or outside', in: 'Inside', out: 'Outside' }[q.where]), q.need && h('span', q.need)), h('ol', q.how.map((s) => h('li', s))), h('div', { class: 'row' }, sayButton(`${q.name}. ${q.how.join(' ')}`), button(done ? 'I did it again!' : 'I did it!', () => { did.add(q.name); save.set('did', [...did]); sound.win(); party?.(); stamps(); face2(q); }), button('Another one', spin, { class: 'btn soft' }))]; }, face2 = (q) => { now = q; card.replaceChildren(...face(q)); card.classList.toggle('done', did.has(q.name)); };
async function spin() {
  if (busy) return; const list = IDEAS.filter((q) => fits(q) && q !== now), fresh = list.filter((q) => !did.has(q.name)); if (!list.length) { card.replaceChildren(h('h2', 'Hmm.'), h('p', 'Nothing fits all of that. Try changing one of the buttons.')); return; } busy = true; const to = pick(fresh.length ? fresh : list); card.classList.remove('done');
  if (!calm) for (let i = 0; i < 11; i++) { card.className = 'idea flick'; card.style.setProperty('--r', `${(i % 2 ? 1 : -1) * 3}deg`); card.replaceChildren(h('h2', pick(list).name)); sfx('flip-card', { vol: .5, rate: 1 + i * .04 }); await new Promise((r) => setTimeout(r, 60 + i * i * 2.4)); } card.className = 'idea land'; card.style.removeProperty('--r'); face2(to); sfx('magic', { vol: .5 }); busy = false;
}
let shelf = 'in'; const SHELVES = { in: ['Inside', (q) => q.where === 'in'], out: ['Outside', (q) => q.where === 'out'], both: ['Either', (q) => q.where === 'both'], did: ['Done', (q) => did.has(q.name)] };
const stamps = () => { const list = IDEAS.filter(SHELVES[shelf][1]); wallet.replaceChildren(h('h2', did.size ? `Done: ${did.size} of ${IDEAS.length}` : `All ${IDEAS.length} ideas`), h('div', { class: 'shelves', role: 'group', 'aria-label': 'Which ideas' }, Object.entries(SHELVES).map(([k, [n, fn]]) => h('button', { type: 'button', 'aria-pressed': String(k === shelf), onclick: () => { shelf = k; stamps(); sound.tick(); } }, n, h('small', IDEAS.filter(fn).length)))), h('div', { class: 'all' }, list.length ? list.map((q, i) => h('button', { type: 'button', class: did.has(q.name) ? 'got' : '', style: `--i:${i}`, onclick: () => { face2(q); card.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'center' }); sound.pop(); } }, q.name)) : h('p', 'Nothing here yet. Do one, and it gets a star.'))); };
card.append(h('h2', 'What shall we do?'), h('p', `There are ${IDEAS.length} cards in this pack, and every one of them is better than this page. Pull one, then off you go.`), h('div', { class: 'row' }, button('Pull a card', spin, { class: 'btn big' }))); $('#main').append(h('div', { class: 'wrap' }, h('h1', 'Off You Go'), asks, card, wallet)); asked(); stamps();
