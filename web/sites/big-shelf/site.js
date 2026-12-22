import { h, $, ready, api, iconButton, oops } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { hall, filler } from './hall.js';
document.body.prepend(h('div', { class: 'hall', svg: hall }));
const extras = (n) => Array.from({ length: n }, (_, i) => { const b = filler(); return h('i', { class: 'filler', 'aria-hidden': 'true', style: `--w:${b.w | 0}px;--h:${b.h | 0}px;--c:${b.c};${i === n - 1 && n > 2 ? '--r:-7deg;margin-left:22px' : ''}` }); });
const me = await ready; const { library } = await api('shelf'), main = $('#main'), C = ['#8b2f2f', '#1f5f7a', '#3d6b2f', '#7a4a8b', '#a8641c'];
// Libraries are served from the fort's second port, walled off from everything else.
const box = `${location.protocol}//${location.hostname}:${me.contentPort}/zim/`;
let now = null, frame, q, hits, n = 0, t;
function shelf() { now = null; document.title = 'The Big Shelf'; main.replaceChildren(h('div', { class: 'wrap lib' }, h('h1', 'The Big Shelf'), library.length ? [h('p', 'Pull a book off the shelf. Some of these have thousands of pages.'), h('div', { class: 'books' }, extras(4), library.map((z, i) => [h('button', { type: 'button', style: `background:${C[i % 5]};--i:${i}`, onclick: () => { sfx('page'); location.hash = z.slug; } }, h('span', z.title), h('small', z.about)), extras(3)]))] : [h('p', 'The shelf is waiting for its first book. A grown-up can add a whole encyclopedia from the grown-ups page.'), h('div', { class: 'books' }, extras(9)), h('p', { style: 'margin-top:40px' }, h('a', { class: 'btn', href: '/sites/rabbit-hole/' }, 'Try the Rabbit Hole'))])); }
function open(slug, url) {
  const z = library.find((x) => x.slug === slug); if (!z) return shelf(); if (now !== slug) {
    now = slug; document.title = z.title; frame = h('iframe', { title: z.title, sandbox: 'allow-scripts allow-same-origin allow-forms allow-pointer-lock', allow: 'fullscreen' }); hits = h('div', { class: 'hits', hidden: true }); q = h('input', { type: 'search', placeholder: `Search ${z.title}`, 'aria-label': `Search ${z.title}`, autocomplete: 'off', oninput: () => { clearTimeout(t); t = setTimeout(look, 200); } });
    main.replaceChildren(h('div', { class: 'read' }, h('div', { class: 'tools' }, iconButton('home', 'First page', () => go(z.main)), q, iconButton('dice', 'Surprise me', () => api(`shelf/${slug}/random`).then((r) => go(r.url), oops)), h('button', { class: 'btn soft', onclick: () => { location.hash = ''; } }, 'Shelf'), hits), frame));
  }
  hits.hidden = true; frame.src = box + slug + '/' + (url ?? z.main).split('/').map(encodeURIComponent).join('/');
}
const go = (url) => { const to = `#${now}/${encodeURIComponent(url)}`; if (location.hash === to) open(now, url); else location.hash = to; };
async function look() { const mine = ++n, w = q.value.trim(); if (!w) { hits.hidden = true; return; } const { results } = await api(`shelf/${now}/find?q=${encodeURIComponent(w)}`).catch((e) => { oops(e); return { results: [] }; }); if (mine !== n) return; hits.hidden = false; hits.replaceChildren(...(results.length ? results.map((r) => h('button', { type: 'button', onclick: () => go(r.url) }, r.title)) : [h('p', { style: 'padding:14px 18px;margin:0' }, `No page called "${w}".`)])); }
function route() { const [slug, url] = location.hash.slice(1).split('/'); slug ? open(slug, url && decodeURIComponent(url)) : shelf(); } route(); addEventListener('hashchange', route);
