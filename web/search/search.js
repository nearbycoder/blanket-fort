import { h, $, api, ready, oops } from '/shared/fort.js';
import { sky, fireflies } from '/shared/magic.js';
sky({ moon: -2, hour: 23 }); fireflies(40);
await ready;
const KIND = { site: 'Place', article: 'Rabbit Hole', book: 'Book', page: 'Page', photo: 'Photo', video: 'Video', music: 'Music', game: 'Game', library: 'Big Shelf' };
const q = h('input', { type: 'search', placeholder: 'What are you looking for?', 'aria-label': 'Search the fort', autocomplete: 'off', style: 'font-size:1.4rem;min-height:64px;border:0;border-radius:20px' }), out = h('div', { class: 'results', 'aria-live': 'polite' });
// The page is dark, and the pointer is the torch.
const beam = h('div', { style: 'position:fixed;inset:0;z-index:-3;pointer-events:none;background:radial-gradient(circle 320px at var(--x,50%) var(--y,30%),#ffe9a855,#ffe9a81c 60%,transparent)' });
addEventListener('pointermove', (e) => { beam.style.setProperty('--x', e.clientX + 'px'); beam.style.setProperty('--y', e.clientY + 'px'); });
$('#main').append(beam, h('div', { class: 'wrap' }, h('h1', 'Flashlight'), h('form', { role: 'search', onsubmit: (e) => { e.preventDefault(); look(); } }, q), out));
let n = 0, t;
async function look() {
  const mine = ++n, w = q.value.trim(); history.replaceState(null, '', w ? `#${encodeURIComponent(w)}` : './');
  if (!w) { const ideas = ['volcano', 'octopus', 'moon', 'music', 'whale', 'dinosaur', 'robot', 'castle']; return out.replaceChildren(h('p', 'Shine it on something:'), h('div', { class: 'row' }, ideas.map((i) => h('button', { class: 'btn', onclick: () => { q.value = i; look(); } }, i)))); }
  try { const { results } = await api(`search?q=${encodeURIComponent(w)}`); if (mine !== n) return; out.replaceChildren(...(results.length ? results.map((r, i) => h('a', { class: 'sheet', style: `--i:${Math.min(i, 12)}`, href: r.url }, h('b', r.title), h('i', KIND[r.type]), h('small', r.about))) : [h('p', { class: 'lead' }, `Nothing in the fort about "${w}". Try a shorter word, or check the spelling with a friend.`)])); } catch (e) { oops(e); }
}
q.addEventListener('input', () => { clearTimeout(t); t = setTimeout(look, 220); }); q.value = decodeURIComponent(location.hash.slice(1)); q.focus(); look();
