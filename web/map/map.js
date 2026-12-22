import { h, $, api, ready, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sky, ground, fireflies } from '/shared/magic.js';
sky({ moon: .82 }); ground(); fireflies(26);
await ready; const { sites } = await api('sites');
const been = sites.filter((s) => s.visited).sort((a, b) => a.visited.first - b.visited.first), at = {}, R = 60 * Math.sqrt(been.length + .3), [kx, ky] = innerWidth < 700 ? [1.0, 1.55] : [1.42, 1.06], W = Math.round(R * 2 * kx + 190), H = Math.round(R * 2 * ky + 190);
// Places spiral out from the middle in the order you found them; yarn joins each to where you came from.
been.forEach((s, i) => { const a = i * 2.39996, r = 60 * Math.sqrt(i + .3); at[s.id] = [W / 2 + Math.cos(a) * r * kx, H / 2 + Math.sin(a) * r * ky]; });
const near = sites.filter((s) => !s.visited), C = ['#dc3f38', '#f3ae22', '#5fc0f2', '#7fd6a4', '#f28bb2'], step = Math.min(70, 3600 / Math.max(1, been.length));
const yarn = been.map((s, i) => {
  const from = at[s.visited.via] ? s.visited.via : been[i - 1]?.id; if (!from || from === s.id) return '';
  const [x, y] = at[from], [X, Y] = at[s.id], w = (i % 2 ? 1 : -1) * 34, d = `M${x} ${y - 34}Q${(x + X) / 2 + w} ${(y + Y) / 2 + w} ${X} ${Y - 34}`;
  return `<path d="${d}" transform="translate(2 5)" stroke="#3a200a" stroke-opacity=".35" pathLength="1" style="--i:${i}"/><path d="${d}" stroke="${C[i % 5]}" pathLength="1" style="--i:${i}"/>`;
}).join('');
const card = (s, i) => h('a', { class: 'spot', href: `/sites/${s.id}/`, style: `left:${at[s.id][0]}px;top:${at[s.id][1]}px;background:${s.patch};color:${s.on ?? '#fff'};--r:${(i * 37 % 11) - 5}deg;--i:${i};--pin:${C[(i + 2) % 5]}`, onpointerenter: () => sfx('tick', { vol: .4 }) }, h('img', { src: `/sites/${s.id}/icon.svg`, alt: '' }), s.name);
let field; const board = h('div', { class: 'cork', tabindex: 0, role: 'group', 'aria-label': 'Map' }, field = h('div', { class: 'field', style: `width:${W}px;height:${H}px;--step:${step}ms` }, h('div', { svg: `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" fill="none" stroke-width="${been.length > 60 ? 3.4 : 5}" stroke-linecap="round" style="max-width:none">${yarn}</svg>` }), been.map(card)));
// Far away, or close up
let far = false; const zoom = h('button', { class: 'btn', type: 'button', onclick: () => { far = !far; const k = far ? Math.min(board.clientWidth / W, board.clientHeight / H) : 1; field.style.zoom = k; zoom.textContent = far ? 'Closer' : 'See it all'; middle(); sfx(far ? 'whoosh' : 'swoosh-in', { vol: .5 }); } }, 'See it all');
$('#main').append(h('div', { class: 'wrap' }, h('h1', 'The Yarn Map'), h('p', { class: 'lead' }, been.length ? `You have found ${been.length} of ${sites.length} places. The yarn shows how you got there.` : 'Every place you visit gets pinned here, with yarn to show how you got there.'), been.length > 0 && board,
  h('div', { class: 'row', style: 'margin-top:20px' }, been.length > 8 && zoom, near.length > 0 && h('a', { class: 'btn', href: `/sites/${near[Math.floor(Math.random() * near.length)].id}/` }, 'Take me somewhere new'))));
const middle = () => { board.scrollLeft = (board.scrollWidth - board.clientWidth) / 2; board.scrollTop = (board.scrollHeight - board.clientHeight) / 2; }; middle();
// Grab the board and pull it about
let grab = null; board.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse') grab = [e.clientX, e.clientY, board.scrollLeft, board.scrollTop, false]; });
addEventListener('pointermove', (e) => { if (!grab) return; const x = e.clientX - grab[0], y = e.clientY - grab[1]; if (Math.hypot(x, y) > 6) grab[4] = true; board.scrollLeft = grab[2] - x; board.scrollTop = grab[3] - y; });
let moved = false; addEventListener('pointerup', () => { moved = !!grab?.[4]; grab = null; }); board.addEventListener('click', (e) => { if (moved) { e.preventDefault(); moved = false; } }, true); board.addEventListener('dragstart', (e) => e.preventDefault());
if (!calm) been.slice(0, 12).forEach((_, i) => setTimeout(() => sfx('pop', { vol: .25, rate: .9 + i * .05 }), 300 + i * step));
