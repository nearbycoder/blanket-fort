import { h, $, api, ready } from '/shared/fort.js';
import { sky, fireflies } from '/shared/magic.js';
sky({ moon: -2, tint: '#2a1a90' }); fireflies(50);
await ready; const { sites, tunnel } = await api('sites'), by = Object.fromEntries(sites.map((s) => [s.id, s]));
$('#main').append(h('div', { class: 'wrap' }, h('h1', "Today's tunnels"), h('div', { class: 'holes' }, tunnel.map((id, i) => h('a', { class: 'hole', href: `/sites/${id}/`, style: `--i:${i};--h1:${['#7af0ff', '#ff8fc4', '#8dffb0'][i]};--h2:${['#b58bff', '#ffd66b', '#4aa8ff'][i]}` }, h('img', { src: `/sites/${id}/icon.svg`, alt: '' }), h('span', by[id].name))))));
