import { sfx } from '/shared/sounds.js';
import { h, $, ready, save, button, iconButton, canSay } from '/shared/fort.js';
import { SHORT, PATHS } from './stories.js';
import { nook, PICTURES } from './nook.js';
await ready;
const index = await fetch('/data/books/index.json').then((r) => r.json()), main = $('#main'), C = ['#c4472b', '#1f6f78', '#5b3f8c', '#3f7a3a', '#b5761a', '#a43d6b', '#2f5aa8', '#7a4a2a', '#456'];
const place = await save.get('place', {}); let size = await save.get('size', 1.35); let tab = 'all';
document.body.prepend(h('div', { class: 'nook', svg: nook }));
const cover = (href, t, by, i) => h('a', { href, style: `background:${C[i % C.length]};--i:${Math.min(i, 10)}` }, h('span', t), h('span', { style: 'margin:auto', svg: `<svg viewBox="0 0 100 100">${PICTURES[href.split('/')[1]] ?? PICTURES['moon-button']}</svg>` }), h('small', by));
const stopTalking = () => canSay && speechSynthesis.cancel(); addEventListener('pagehide', stopTalking);
const pathSubtitle = (p) => {
  const ends = Object.values(p.pages).filter((x) => !x[1].length).length;
  const got = (place['ends-' + p.id] ?? []).length;
  return got ? `Found ${got} of ${ends} endings` : `${ends} endings to find`;
};
function shelf() {
  document.body.classList.remove('reading'); document.title = 'Story Nook';
  const total = PATHS.length + SHORT.length + index.length;
  const pills = [
    ['all', `All (${total})`],
    ['path', `You choose (${PATHS.length})`],
    ['short', `Bedtime (${SHORT.length})`],
    ['book', `Big books (${index.length})`],
  ].map(([k, label]) => h('button', {
    class: 'btn soft',
    'aria-pressed': String(tab === k),
    onclick: () => { tab = k; sfx('page'); shelf(); }
  }, label));
  const sections = [];
  if (tab === 'all' || tab === 'path') {
    sections.push(
      h('div', { class: 'shelf-head' }, h('h2', 'You choose what happens'), h('small', `${PATHS.length} adventures`)),
      h('div', { class: 'spines' }, PATHS.map((p, i) => cover(`#path/${p.id}/${p.start}`, p.title, pathSubtitle(p), i + 1)))
    );
  }
  if (tab === 'all' || tab === 'short') {
    sections.push(
      h('div', { class: 'shelf-head' }, h('h2', 'Short ones for bedtime'), h('small', `${SHORT.length} stories`)),
      h('div', { class: 'spines' }, SHORT.map((s, i) => cover(`#short/${s.id}`, s.title, 'About 3 minutes', i + 2)))
    );
  }
  if (tab === 'all' || tab === 'book') {
    sections.push(
      h('div', { class: 'shelf-head' }, h('h2', 'Big books'), h('small', `${index.length} books`)),
      h('div', { class: 'spines' }, index.map((b, i) => cover(`#book/${b.id}`, b.title, place[b.id] ? `You are on chapter ${place[b.id] + 1} of ${b.chapters}` : b.chapters > 1 ? `${b.author}. ${b.chapters} chapters` : b.author, i)))
    );
  }
  main.replaceChildren(h('div', { class: 'wrap' },
    h('div', { class: 'nook-head' }, h('h1', 'Story Nook'), h('div', { class: 'row tabs', role: 'group', 'aria-label': 'Filter shelves' }, pills)),
    sections
  ));
}
function read(title, paras, { sub, nav, after } = {}) {
  document.body.classList.add('reading'); document.title = title; stopTalking(); scrollTo(0, 0);
  const ps = paras.map((p) => h('p', p.replace(/\u2028/g, '\n'))), box = h('div', { class: 'book' }, h('h1', title), sub && h('h2', sub), ps, after); box.style.setProperty('--size', size + 'rem'); let talking = false;
  const speak = (i) => { ps.forEach((p, j) => p.classList.toggle('on', j === i)); if (i >= ps.length || !talking) { talking = false; ps.forEach((p) => p.classList.remove('on')); return; } ps[i].scrollIntoView({ block: 'center', behavior: 'smooth' }); const u = new SpeechSynthesisUtterance(ps[i].textContent); u.rate = .9; u.onend = () => talking && speak(i + 1); speechSynthesis.speak(u); };
  const zoom = (d) => { size = Math.min(2.4, Math.max(1, size + d)); box.style.setProperty('--size', size + 'rem'); save.set('size', size); };
  box.append(h('div', { class: 'nav row' }, h('a', { class: 'btn soft', href: '#' }, 'Shelf'), nav, h('div', { class: 'row' }, h('button', { class: 'btn soft round', 'aria-label': 'Smaller words', onclick: () => zoom(-.15) }, 'A-'), h('button', { class: 'btn soft round', 'aria-label': 'Bigger words', onclick: () => zoom(.15) }, 'A+'), canSay && iconButton('speak', 'Read this to me', () => { if (talking) { talking = false; stopTalking(); ps.forEach((p) => p.classList.remove('on')); } else { talking = true; const from = ps.findIndex((p) => p.getBoundingClientRect().bottom > 90); speak(Math.max(0, from)); } })))); main.replaceChildren(h('div', { class: 'wrap' }, box));
}
const cache = {};
async function route() {
  stopTalking(); if (read.been) sfx('page'); read.been = true; const [kind, id, page] = location.hash.slice(1).split('/');
  if (kind === 'short') { const s = SHORT.find((x) => x.id === id); if (s) return read(s.title, s.paras, { after: h('p', { style: 'text-align:center' }, 'The end') }); }
  if (kind === 'path') { const s = PATHS.find((x) => x.id === id), p = s?.pages[page]; if (p) { const ends = Object.values(s.pages).filter((x) => !x[1].length).length, got = new Set(place['ends-' + id] ?? []); if (!p[1].length) { got.add(page); place['ends-' + id] = [...got]; save.set('place', place); } return read(s.title, [p[0]], { after: h('div', { class: 'pick' }, p[1].length ? p[1].map(([t, to]) => button(t, () => { location.hash = `path/${id}/${to}`; })) : [h('h2', 'The end'), h('p', { style: 'font-size:1.1rem' }, `You have found ${got.size} of ${ends} endings.`), button('Start again', () => { location.hash = `path/${id}/${s.start}`; })]) }); } }
  if (kind === 'book' && index.some((b) => b.id === id)) {
    const b = cache[id] ??= await fetch(`/data/books/${id}.json`).then((r) => r.json()), n = Math.min(b.chapters.length - 1, Math.max(0, page === undefined ? place[id] ?? 0 : +page || 0)), c = b.chapters[n];
    if (b.chapters.length > 1) { place[id] = n; save.set('place', place); }
    const many = b.chapters.length > 1, sel = many && h('select', { 'aria-label': 'Chapter', onchange: (e) => { location.hash = `book/${id}/${e.target.value}`; } }, b.chapters.map((x, i) => h('option', { value: String(i), selected: i === n }, `${i + 1}. ${x.title}`)));
    const foot = many ? h('div', { class: 'row book-foot' },
      n > 0 ? h('a', { class: 'btn soft', href: `#book/${id}/${n - 1}` }, 'Previous chapter') : h('span'),
      n + 1 < b.chapters.length ? h('a', { class: 'btn', href: `#book/${id}/${n + 1}` }, 'Next chapter') : h('span', { style: 'font-weight:700' }, 'The end')
    ) : h('p', { style: 'text-align:center' }, 'The end');
    return read(many ? c.title : b.title, c.paras, { sub: many ? `${b.title} — Chapter ${n + 1} of ${b.chapters.length}` : `by ${b.author}`, nav: sel, after: foot });
  }
  shelf();
}
route(); addEventListener('hashchange', route);
