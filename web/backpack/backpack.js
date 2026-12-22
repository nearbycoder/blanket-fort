import { h, $, api, ready, sure, oops, toast } from '/shared/fort.js';
import { icon } from '/shared/art.js';
import { sky, ground, fireflies } from '/shared/magic.js';
sky({ moon: .82 }); ground(); fireflies(26);
await ready;
export const KINDS = { drawing: ['Drawing', 'crayon-box'], flip: ['Flipbook', 'flipbook'], song: ['Song', 'song-maker'], comic: ['Comic', 'comic-maker'], page: ['My page', 'my-page'], turtle: ['Turtle trail', 'turtle-trail'], sled: ['Sled run', 'doodle-sled'], show: ['Puppet show', 'puppet-show'], doll: ['Outfit', 'dress-up'], level: ['Level', 'sock-jump'], pixel: ['Pixel picture', 'pixel-patch'], cake: ['Cake', 'bunny-bakery'], marbles: ['Marble run', 'marble-run'], town: ['Town', 'little-town'], den: ['Den', 'my-den'], dominoes: ['Dominoes', 'domino-day'], railway: ['Railway', 'train-set'], lesson: ['Drawing', 'draw-with-me'] };
async function draw() {
  const [{ made }, { pins }] = await Promise.all([api('made'), api('pins')]);
  const bin = (fn) => h('button', { class: 'btn round soft', type: 'button', 'aria-label': 'Throw away', title: 'Throw away', svg: icon.bin, style: 'width:44px;height:44px;min-height:0', onclick: fn });
  $('#main').replaceChildren(h('div', { class: 'wrap' }, h('h1', 'My backpack'), h('h2', 'Things I made'),
    made.length ? h('div', { class: 'things' }, made.map((m) => { const [name, site] = KINDS[m.kind] ?? [m.kind, null]; return h('div', { class: 'sheet thing' }, h('a', { href: site ? `/sites/${site}/#open/${m.id}` : '#' }, m.thumb ? h('img', { src: m.thumb, alt: '' }) : h('div', { class: 'none' }, name)), h('b', m.title), h('span', `${name}${m.shared ? ', everyone can see it' : ''}`), h('div', { class: 'row' }, h('button', { class: 'btn soft', onclick: () => api(`made/${m.id}`, { shared: !m.shared }, 'PUT').then(() => { toast(m.shared ? 'Only you can see it now.' : 'Everyone in the fort can see it.'); draw(); }, oops) }, m.shared ? 'Hide' : 'Share'), bin(async () => { if (await sure(`Throw away "${m.title}"?`, 'You cannot get it back.', 'Throw it away', 'Keep it')) { await api(`made/${m.id}`, undefined, 'DELETE').catch(oops); draw(); } }))); })) : h('p', 'Nothing yet. ', h('a', { href: '/home/#make' }, 'Go and make something'), ', then press Keep.'),
    h('h2', { style: 'margin-top:1.4em' }, 'Places I pinned'),
    pins.length ? h('div', { class: 'results' }, pins.map((p) => h('div', { class: 'sheet row', style: 'padding:10px 16px;flex-wrap:nowrap' }, h('a', { href: p.url, style: 'flex:1;font-weight:700;padding:8px 0' }, p.title), bin(() => api(`pins/${p.id}`, undefined, 'DELETE').then(draw, oops))))) : h('p', 'Press the pin at the top of any page to keep it here.')));
}
draw();
