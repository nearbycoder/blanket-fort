import { h, $, api, ready, sound, oops } from '/shared/fort.js';
import { bunny, icon } from '/shared/art.js';
import { ROOMS } from '/shared/rooms.js';
import { sky, ground, fireflies } from '/shared/magic.js';
sky({ moon: .82 }); ground(); fireflies(26);
await ready;
async function draw() {
  const { bunnies, with: pal } = await api('bunnies'), got = bunnies.filter((b) => b.found);
  $('#main').replaceChildren(h('div', { class: 'wrap' }, h('h1', 'My dust bunnies'), h('p', { class: 'lead' }, `A dust bunny hides in every corner of the fort. You have found ${got.length} of ${bunnies.length}. Stay a while in one place and one might peek out.`), h('p', 'Dust bunnies love crumbs, but they never go hungry. They are always happy to see you, even after a long time.'),
    h('div', { class: 'things' }, bunnies.map((b) => b.found ? h('div', { class: 'sheet thing' }, h('div', { svg: bunny(b), style: 'width:120px;margin:0 auto', class: 'big-bun' }), h('input', { value: b.name, maxlength: 20, 'aria-label': 'Name', style: 'text-align:center;font:400 1.2rem var(--puffy)', onchange: (e) => api(`bunnies/${b.id}`, { name: e.target.value }, 'PUT').catch(oops) }), h('span', b.about), h('small', `Found in ${b.site}. Crumbs eaten: ${b.crumbs}`), h('div', { class: 'row' }, h('button', { class: 'btn round soft', svg: icon.crumb, 'aria-label': 'Give a crumb', title: 'Give a crumb', onclick: (e) => { sound.pop(); e.currentTarget.closest('.thing').querySelector('svg').animate([{ transform: 'none' }, { transform: 'translateY(-18px) rotate(8deg)' }, { transform: 'scale(1.12,.86)' }, { transform: 'none' }], 500); api(`bunnies/${b.id}`, { crumb: true }, 'PUT').then(() => setTimeout(draw, 520), oops); } }), h('button', { class: 'btn', 'aria-pressed': String(pal === b.id), onclick: () => api(`bunnies/${b.id}`, { with: pal !== b.id }, 'PUT').then(() => location.reload(), oops) }, pal === b.id ? 'With me' : 'Come along'))) : h('div', { class: 'thing', style: 'border:3px dashed #ffffff55;border-radius:22px;text-align:center;align-content:center;min-height:200px' }, h('div', { style: 'width:100px;margin:0 auto;opacity:.28;filter:brightness(0) invert(1)', svg: bunny({ fluff: '#fff' }) }), h('span', `Hiding somewhere in ${ROOMS[b.hint][0]}`))))));
}
draw();
