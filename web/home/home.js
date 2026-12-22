import { h, $, api, ready, save, sound, drag, rnd, calm, oops, dayNumber } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { bunny } from '/shared/art.js';
import { ROOMS, shelves } from '/shared/rooms.js';
import { JOKES } from '/shared/bits.js';
import { sky, ground, fireflies } from '/shared/magic.js';
import { PLACE } from '/shared/places.js';
import { land, lean } from '/shared/land.js';
const main = $('#main');
const me = await ready; const { sites, tunnel } = await api('sites').catch((e) => { oops(e); return { sites: [], tunnel: [] }; });
const patch = (s, i) => h('a', { class: 'patch', href: `/sites/${s.id}/`, style: `--i:${i};--patch:${s.patch};--on-patch:${s.on ?? '#fff'}`, title: s.blurb, onclick: () => sound.chime(i) }, h('img', { src: `/sites/${s.id}/icon.svg`, alt: '' }), h('span', s.name), !s.visited && h('span', { class: 'fresh', title: 'You have not been here yet' }), s.id === 'string-phone' && me.unread > 0 && h('span', { class: 'new' }, `${me.unread} new`));

sky({ moon: .8 }); fireflies(40); const floor = ground({ height: 190 }); let scene, first = true;
const TINT = { wander: '#2a4fb8', wonder: '#7a3fc0', play: '#b83a7a', make: '#1f8a7a', together: '#c0602a' };
function draw() {
  const key = location.hash.slice(1), room = ROOMS[key]; if (!first) scrollTo(0, 0); first = false; document.body.style.setProperty('--room', TINT[key] ?? 'transparent');
  floor.hidden = !room;
  if (room) {
    const [name, fabric, , about] = room;
    main.replaceChildren(h('div', { class: 'wrap' }, h('div', { class: `roomhead dye-${fabric}` }, h('div', { class: 'art', svg: PLACE[key] }), h('div', h('h1', name), h('p', about + '.'))), shelves(key, sites).map(([title, list], i) => h('section', { class: 'shelf' }, title && h('h2', title), lean(h('div', { class: 'quilt' }, list.map((s, j) => patch(s, i * 3 + j)))))), h('p', { style: 'margin-top:36px' }, h('a', { class: 'btn', href: '/home/' }, 'Back to my fort'))));
    return;
  }
  const by = Object.fromEntries(sites.map((s) => [s.id, s])), H = [['#7af0ff', '#b58bff'], ['#ff8fc4', '#ffd66b'], ['#8dffb0', '#4aa8ff']];
  scene = land({ name: `${me.me.name}'s fort`, fabric: me.me.fabric, unread: me.unread });
  main.replaceChildren(scene, h('div', { class: 'under' }, h('div', { class: 'wrap home' },
    tunnel.length > 0 && [h('h2', { style: 'margin-top:.3em' }, "Today's tunnels"), h('p', 'Three new places every day. Tomorrow they will lead somewhere else.'), h('div', { class: 'holes' }, tunnel.map((id, i) => h('a', { class: 'hole', href: `/sites/${id}/`, style: `--i:${i};--h1:${H[i][0]};--h2:${H[i][1]}` }, h('img', { src: `/sites/${id}/icon.svg`, alt: '' }), h('span', by[id]?.name))))],
    h('h2', 'My pockets'), h('div', { class: 'pockets' }, pockets()), h('div', { class: 'row', style: 'margin-top:40px' }, h('a', { class: 'btn', href: '/map/' }, 'The Yarn Map'), h('button', { class: 'btn soft', onclick: async () => { await api('leave', {}); location.href = '/'; } }, 'Leave the fort')))));
}
function pockets() {
  const time = h('div', { class: 'big' }), date = h('div'), tick = () => { const d = new Date(); time.textContent = d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }); date.textContent = d.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' }); }; tick(); clearInterval(pockets.t); pockets.t = setInterval(tick, 5000);
  const note = h('textarea', { 'aria-label': 'Sticky note', placeholder: 'Remember...', maxlength: 500 }); save.get('note', '').then((v) => { note.value = v; }, () => {}); let t; note.oninput = () => { clearTimeout(t); t = setTimeout(() => save.set('note', note.value), 600); };
  const die = h('button', { class: 'btn', style: 'font:400 3rem/1 var(--puffy);min-height:92px', 'aria-label': 'Roll the dice', onclick: () => { let n = 0; sfx('dice'); const go = () => { die.textContent = 1 + Math.floor(Math.random() * 6); if (n++ < 9) setTimeout(go, 40 + n * 12); }; go(); } }, '6');
  const j = JOKES[dayNumber() % JOKES.length], end = h('p', { hidden: true, style: 'margin:0;font-weight:700' }, j[1]);
  const out = h('output', '0'); let a = null, op = null, cur = '';
  const show = (v) => { out.textContent = v === '' ? '0' : Number.isFinite(+v) ? String(+(+v).toPrecision(10)) : 'Oops'; };
  const calc = { '+': (x, y) => x + y, '−': (x, y) => x - y, '×': (x, y) => x * y, '÷': (x, y) => x / y };
  const key = (k) => { if (/[\d.]/.test(k)) { if (cur.length < 10 && !(k === '.' && cur.includes('.'))) cur += k; out.textContent = cur; } else if (k === 'C') { a = op = null; cur = ''; show(''); } else { if (cur !== '') a = op && a !== null ? calc[op](a, +cur) : +cur; cur = ''; op = k === '=' ? null : k; show(a ?? ''); } };
  const box = (t, ...c) => h('section', { class: 'sheet pocket' }, h('h3', t), ...c);
  return [box('Clock', time, date), box('Sticky note', note), box('Dice', die), box('Joke of the day', h('p', { style: 'margin:0' }, j[0]), end, h('button', { class: 'btn', onclick: (e) => { end.hidden = false; e.target.remove(); sound.good(); } }, 'I give up!')), box('Calculator', h('div', { class: 'calc' }, out, [...'789÷456×123−C0.+='].map((k) => h('button', { type: 'button', onclick: () => key(k), style: k === '=' ? 'grid-column:1/-1;background:var(--lamp)' : '' }, k))))];
}
draw(); addEventListener('hashchange', draw);

// The companion bunny roams the floor. You can pick it up and drop it.
if (me.bunny) {
  const b = h('button', { class: 'roam', title: me.bunny.name, 'aria-label': `${me.bunny.name} the dust bunny`, svg: bunny(me.bunny) }); document.body.append(b);
  let x = rnd(40, innerWidth - 120), y = 0, vy = 0, to = x, wait = 2, held = false, squash = 0, last = performance.now();
  drag(b, { down() { held = true; sound.pop(); }, move(_, __, e) { x = e.clientX - 42; y = innerHeight - e.clientY - 42; }, up() { held = false; vy = 0; } });
  const loop = (t) => { const dt = Math.min(.05, (t - last) / 1000); last = t; if (!held) { vy -= 900 * dt; y += vy * dt; if (y <= 0) { if (vy < -200) squash = 1; y = 0; vy = 0; if (Math.abs(to - x) > 12) { if (!calm) vy = 230; } else if ((wait -= dt) < 0) { to = rnd(10, innerWidth - 94); wait = rnd(2, 9); } } if (y > 0 && Math.abs(to - x) > 6) x += Math.sign(to - x) * 90 * dt; } squash *= .88; b.style.transform = `translate(${x}px,${-y}px) scale(${(to < x ? -1 : 1) * (1 + squash * .15)},${1 - squash * .2})`; requestAnimationFrame(loop); }; requestAnimationFrame(loop);
}
