import { h, $, ready, sound, button, score, topList, modal, api } from '/shared/fort.js';
import { backdrop } from '/shared/scenery.js';
import { PUZZLES } from './puzzles.js';
await ready;
backdrop({ from: '#e98f4a', to: '#7b3fa0', shapes: ['?', 'square', 'dot', 'star', '!'], colours: ['#fff3dc', '#ffd66b'], alpha: .22, n: 34 });
const main = $('#main'); let stop = null;
function show() {
  stop?.(); stop = null; const p = PUZZLES.find((x) => x.id === location.hash.slice(1)); scrollTo(0, 0);
  if (!p) { main.replaceChildren(h('div', { class: 'chest' }, h('h1', 'The Puzzle Drawer'), h('div', { class: 'drawers' }, PUZZLES.map((x, i) => h('button', { class: 'drawer', type: 'button', style: `--i:${i}`, onclick: () => { sound.pop(); location.hash = x.id; } }, h('div', { class: 'em', svg: x.icon }), h('span', x.name), h('small', x.blurb)))))); return; }
  const area = h('div'), tools = h('div', { class: 'row' }), begin = (level = 0) => { stop?.(); area.replaceChildren(); stop = p.start(area, {
    level,
    async win(text, points) { sound.win(); const r = points && (await score(p.id, points)); modal('You did it!', h('p', text), r && h('h3', 'Best in the fort'), r && topList(r.top), h('div', { class: 'row' }, h('button', { class: 'btn', onclick: (e) => { e.target.closest('dialog').close(); begin(level); } }, 'Another one'))); },
    async lose(text, points) { sound.bad(); const r = points > 0 && (await score(p.id, points)); modal('So close!', h('p', text), r && topList(r.top), h('div', { class: 'row' }, h('button', { class: 'btn', onclick: (e) => { e.target.closest('dialog').close(); begin(level); } }, 'Try again'))); },
  }); };
  tools.append(...(p.levels ?? ['New one']).map((n, i) => button(n, () => begin(i))), button('Shut the drawer', () => { location.hash = ''; }, { class: 'btn soft' }));
  main.replaceChildren(h('div', { class: 'game' }, h('h1', p.name), h('p', p.how), area, tools)); begin(0); void api;
}
addEventListener('hashchange', show); show();
