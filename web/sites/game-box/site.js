import { h, $, ready, api, sound, button, oops } from '/shared/fort.js';
import { backdrop } from '/shared/scenery.js';
const me = await ready; backdrop({ from: '#3a1230', to: '#b04a7a', shapes: ['square', 'ring', '+', 'dot'], colours: ['#ffd66b', '#8fe8ff', '#fff'], alpha: .24 });
const { games } = await api('shelf').catch((e) => { oops(e); return { games: [] }; }), box = `${location.protocol}//${location.hostname}:${me.contentPort}`, C = ['#dc3f38', '#3f9fdc', '#2fb98a', '#6a48b5', '#d98a1c', '#c2307f'];
function show() {
  const g = games.find((x) => x.id === location.hash.slice(1)); if (g) { $('#main').replaceChildren(h('div', { class: 'full' }, h('iframe', { src: `${box}/games/${g.id}/`, title: g.title, sandbox: 'allow-scripts allow-same-origin allow-pointer-lock', allow: 'fullscreen; gamepad' }), button('Put it back', () => { location.hash = ''; }, { class: 'btn out' }))); return; }
  $('#main').replaceChildren(h('div', { class: 'lid' }, h('h1', 'The Game Box'), games.length ? h('div', { class: 'shelfbox' }, games.map((x, i) => h('button', { class: 'cart', type: 'button', style: `--i:${i};--c:${C[i % 6]}`, onclick: () => { sound.good(); location.hash = x.id; } }, x.title, x.about && h('small', x.about)))) : h('div', { class: 'tray', style: 'padding:24px' }, h('h2', 'The box is empty for now'), h('p', 'A grown-up can put games in here from the Grown-ups page, or by plugging in a USB stick. Any game that runs from a web page will work.'), h('a', { class: 'btn', href: '/sites/arcade/' }, 'Go to the Arcade instead'))));
}
addEventListener('hashchange', show); show();
