import { h, $, ready, button, beep, party, calm, drag, keep, open, save, sure, sound, api, toast, clamp } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { SHELVES, WALLS, FLOORS } from './things.js';
await ready; const ALL = Object.assign({}, ...Object.values(SHELVES)); let den = await save.get('den'), tab = 'Comfy', sel = null, made = { id: null, title: '', shared: false };
const START = { wall: 'stars', floor: 'boards', dark: false, things: [['rug', .5, .97, 1], ['window', .16, .52, 1], ['fairy', .52, .16, 1], ['books', .88, .88, 1], ['tent', .5, .9, 1], ['lamp', .26, .93, 1], ['cat', .74, .98, 1], ['poster', .74, .42, 1]].map(([k, x, y, s]) => ({ k, x, y, s, f: false })) };
if (!den?.things) den = structuredClone(START);
const room = h('div', { class: 'room2' }), wall = h('div', { class: 'wall' }), floor = h('div', { class: 'floor2' }), layer = h('div', { class: 'things2' }), shade = h('div', { class: 'shade' }), shelf = h('div', { class: 'shelf3' }), bar = h('div', { class: 'row acts' }); room.append(wall, floor, layer, shade);
let tm; const kept = () => { clearTimeout(tm); tm = setTimeout(() => save.set('den', clean()), 300); };
const art = (k, n = 0) => { const d = ALL[k][3]; return `<svg viewBox="${ALL[k][2]}">${typeof d === 'function' ? d(n) : d}</svg>`; }, ratio = (k) => { const [, , w, hh] = ALL[k][2].split(' ').map(Number); return hh / w; };
function dress() { wall.className = `wall w-${den.wall}`; floor.className = `floor2 f-${den.floor}`; room.classList.toggle('dark', den.dark); }
function show() { layer.replaceChildren(...den.things.map((q) => q.el ??= make(q))); den.things.forEach(set); acts(); }
const set = (q) => { q.el.style.cssText = `left:${q.x * 100}%;top:${q.y * 100}%;width:${ALL[q.k][1] * q.s * 100}%;--f:${q.f ? -1 : 1}`; q.el.classList.toggle('sel', q === sel); };
function make(q) {
  const el = h('button', { type: 'button', class: 'thing2', 'aria-label': ALL[q.k][0], svg: art(q.k, q.o) }); let off, far, was;
  drag(el, { down(x, y, e) { const r = room.getBoundingClientRect(); off = [e.clientX / r.width - q.x, e.clientY / r.height - q.y]; far = false; was = sel === q; sel = q; den.things = den.things.filter((z) => z !== q).concat(q); if (layer.lastChild !== el) { [...layer.children].forEach((z) => z !== el && layer.insertBefore(z, el)); } den.things.forEach(set); acts(); el.classList.add('held'); },
    move(x, y, e) { const r = room.getBoundingClientRect(), a = e.clientX / r.width - off[0], b = e.clientY / r.height - off[1]; if (Math.abs(a - q.x) + Math.abs(b - q.y) > .006) far = true; q.x = clamp(a, 0, 1); q.y = clamp(b, .06, 1.03); set(q); },
    up() { el.classList.remove('held'); if (far) sfx('piece-place', { vol: .5 }); else poke(q, was); kept(); } });
  el.addEventListener('keydown', (e) => { const d = { ArrowLeft: [-.01, 0], ArrowRight: [.01, 0], ArrowUp: [0, -.01], ArrowDown: [0, .01] }[e.key]; if (d) { q.x = clamp(q.x + d[0], 0, 1); q.y = clamp(q.y + d[1], .06, 1.03); set(q); e.preventDefault(); kept(); } if (e.key === 'Delete' || e.key === 'Backspace') bin(); }); el.addEventListener('focus', () => { sel = q; den.things.forEach(set); acts(); }); return el;
}
// Old tunes for the piano and the gramophone, one line each. Numbers are steps up from middle C
const TUNES = [
  [0, 0, 7, 7, 9, 9, 7, , 5, 5, 4, 4, 2, 2, 0],
  [0, 2, 4, 0, 0, 2, 4, 0, 4, 5, 7, , 4, 5, 7],
  [4, 2, 0, , 4, 2, 0, , 7, 5, 5, 4, , 7, 5, 5, 4],
  [0, 4, 7, 12, 7, 4, 0, , 2, 5, 9, 14, 9, 5, 2],
  [4, 2, 0, 2, 4, 4, 4, , 2, 2, 2, , 4, 7, 7],
  [7, 4, 4, , 5, 2, 2, , 0, 2, 4, 5, 7, 7, 7],
  [0, 0, 0, 2, 4, , 4, 2, 4, 5, 7, , 12, 12, 7, 7],
  [7, 7, 9, 7, 12, 11, , 7, 7, 9, 7, 14, 12],
  [0, 2, 4, 5, 7, 9, 11, 12, , 12, 9, 7, 4, 0],
  [4, 5, 7, 7, 9, 7, 5, 4, 2, 4, 5, 4, 2, 0],
  [12, 11, 9, 7, 9, 7, 5, 4, , 4, 5, 7, 9, 7],
  [0, 4, 2, 5, 4, 7, 5, 9, 7, 11, 12, , 7, 12],
  [7, 9, 7, 5, 4, 5, 7, , 2, 4, 5, , 4, 5, 7],
  [0, 7, 4, 7, 9, 7, 5, 4, 2, 7, 4, 2, 0],
], SAYS = [
  'Hello! Hello!', 'Who put that there?', 'Biscuit, please.', 'Nice den. Nice den.',
  'Is it bedtime? No!', 'Pretty bird. Me, I mean.', 'More cushions, I say!',
  'Mind my feathers!', 'Is there toast? I smell toast.', 'Lovely wallpaper, very tasteful.',
  'Turn the fairy lights on!', 'Peekaboo! Saw you!', 'What a cosy corner.',
  'Have you seen my tiny hat?', 'I vote for pancakes.', 'Do not tell the cat.',
  'Ten out of ten den.', 'May I sit on the sofa?', 'Ooh, sparkly!',
  'Who is a clever bird then?', 'Time for a story!', 'Best blanket fort in town.',
]; let song = 0, said = 0;
const NOISE = { light(q) { sfx('click-switch'); q.el.classList.toggle('off'); }, tune(q) { const low = q.k === 'gramophone'; TUNES[song++ % TUNES.length].forEach((n, i) => n != null && beep(261.6 * 2 ** ((n - (low ? 5 : 0)) / 12), .3, { at: i * .26, type: low ? 'sawtooth' : 'triangle', vol: low ? .06 : .16 })); q.el.classList.add('playing'); setTimeout(() => q.el.classList.remove('playing'), 4400); }, talk(q) { sfx('bird'); bubble(q, SAYS[said++ % SAYS.length]); }, munch() { sfx('eat'); }, grow() { sfx('sparkle'); } };
function bubble(q, words) { $('.says', layer)?.remove(); const b = h('div', { class: 'says', style: `left:${clamp(q.x * 100, 16, 84)}%;top:${Math.max(14, (q.y - ALL[q.k][1] * q.s * ratio(q.k) * 1.5) * 100)}%` }, words); layer.append(b); setTimeout(() => b.remove(), 2600); }
// Tapping makes a noise, changes the picture if there is another one, and sets it moving
function poke(q) {
  const [, , , , s, n, move] = ALL[q.k], el = q.el; el.classList.remove('poke'); void el.offsetWidth; el.classList.add('poke'); if (n) { q.o = ((q.o ?? 0) + 1) % n; el.innerHTML = art(q.k, q.o); } NOISE[s] ? NOISE[s](q) : sfx(s); if (q.k === 'chest' && q.o) sfx('coin', { at: .15 }); if (q.k === 'tv' && q.o) sfx([0, 'sheep', 'bubble', 'sparkle', 'rain'][q.o], { at: .12, vol: .6 });
  if (move === 'party') { room.classList.remove('disco'); void room.offsetWidth; room.classList.add('disco'); setTimeout(() => room.classList.remove('disco'), 6000); [0, 4, 7, 12, 7, 4, 0, 4, 7, 12, 16, 12].forEach((n, i) => beep(261.6 * 2 ** (n / 12), .16, { at: .2 + i * .19, type: 'square', vol: .05 })); layer.querySelectorAll('.thing2').forEach((x, i) => { x.style.setProperty('--d', `${i % 4 * -.12}s`); }); } else if (move === 'comet') { const c = h('i', { class: 'comet' }); wall.append(c); sfx('twinkle', { at: .3 }); setTimeout(() => c.remove(), 1500); } else if (move && !calm) { el.classList.remove(`m-${move}`); void el.offsetWidth; el.style.setProperty('--w', `${room.offsetWidth}px`); el.classList.add(`m-${move}`); if (move === 'bounce') [.38, .72, .98].forEach((at) => sfx('bounce', { at, vol: .4 })); el.addEventListener('animationend', (e) => { if (e.target === el) el.classList.remove(`m-${move}`); }); }
}
setInterval(() => den.things.forEach((q) => { if (q.k === 'clock' && q.el) q.el.innerHTML = art('clock'); }), 20000);
const bin = () => { if (!sel) return; sel.el.remove(); den.things = den.things.filter((q) => q !== sel); sel = null; sfx('whoosh', { vol: .5 }); acts(); kept(); };
function acts() { const no = !sel, b = (t, f) => button(t, () => { if (sel) { f(sel); set(sel); kept(); } }, { class: 'btn soft', disabled: no }); bar.replaceChildren(b('Bigger', (q) => { q.s = Math.min(2.2, q.s * 1.15); sfx('level-up', { vol: .3, rate: 1.4 }); }), b('Smaller', (q) => { q.s = Math.max(.4, q.s / 1.15); sfx('undo', { vol: .5 }); }), b('Turn round', (q) => { q.f = !q.f; sfx('swoosh-in', { vol: .5 }); }), b('Behind', (q) => { den.things = [q, ...den.things.filter((z) => z !== q)]; layer.prepend(q.el); sound.tick(); }), button('Put away', bin, { class: 'btn soft', disabled: no }), button(den.dark ? 'Lights on' : 'Lights out', () => { den.dark = !den.dark; dress(); acts(); sfx('click-switch'); kept(); }, { class: 'btn' }), button('Keep', async () => { sel = null; show(); const r = await keep('den', { data: clean(), thumb: await shot(), ...made }); if (r) made = r; }), button('Open', async () => { const m = await open('den'); if (m) use(m); }, { class: 'btn soft' }), button('Empty it', async () => { if (await sure('Empty the den?', 'Everything will go back on the shelves.', 'Empty it')) { den.things = []; sel = null; made = { id: null, title: '', shared: false }; show(); kept(); sfx('whoosh'); } }, { class: 'btn soft' })); }
const clean = () => ({ wall: den.wall, floor: den.floor, dark: den.dark, things: den.things.map(({ k, x, y, s, f, o }) => ({ k, x: +x.toFixed(3), y: +y.toFixed(3), s: +s.toFixed(2), f, ...(o && { o }) })) });
const use = (m) => { den = { ...START, ...m.data, things: m.data.things.filter((q) => ALL[q.k]).map((q) => ({ ...q })) }; made = { id: m.mine === false ? null : m.id, title: m.title, shared: m.shared }; sel = null; dress(); show(); };
async function shot() {
  const W = 300, H = 200, cv = h('canvas', { width: W, height: H }), c = cv.getContext('2d'); c.fillStyle = (WALLS[den.wall] ?? WALLS.stars)[1]; c.fillRect(0, 0, W, H); c.fillStyle = (FLOORS[den.floor] ?? FLOORS.boards)[1]; c.fillRect(0, H * .7, W, H);
  for (const q of den.things) { const w = ALL[q.k][1] * q.s * W, hh = w * ratio(q.k), i = new Image(); i.src = 'data:image/svg+xml,' + encodeURIComponent(art(q.k, q.o).replace('<svg ', `<svg xmlns="http://www.w3.org/2000/svg" width="${w * 2}" height="${hh * 2}" `)); await i.decode().catch(() => {}); c.save(); c.translate(q.x * W, q.y * H); c.scale(q.f ? -1 : 1, 1); c.drawImage(i, -w / 2, -hh, w, hh); c.restore(); } if (den.dark) { c.fillStyle = '#0a0a4070'; c.fillRect(0, 0, W, H); } return cv.toDataURL('image/jpeg', .85);
}
function shelves() {
  const tabs = [...Object.keys(SHELVES), 'Walls', 'Floors']; shelf.replaceChildren(h('div', { class: 'row tabs2' }, tabs.map((t) => h('button', { type: 'button', class: 'btn soft', 'aria-pressed': String(t === tab), onclick: () => { tab = t; shelves(); sound.tick(); } }, t))), h('div', { class: 'goodsbox' }, slide(-1), h('div', { class: 'goods' }, tab === 'Walls' || tab === 'Floors' ? Object.entries(tab === 'Walls' ? WALLS : FLOORS).map(([k, [n]]) => { const w = tab === 'Walls'; return h('button', { type: 'button', class: 'good', 'aria-pressed': String((w ? den.wall : den.floor) === k), onclick: () => { if (w) den.wall = k; else den.floor = k; dress(); shelves(); sfx('brush'); kept(); } }, h('i', { class: `sw ${w ? 'w-' : 'f-'}${k}` }), n); }) : Object.entries(SHELVES[tab]).map(([k, [n]]) => h('button', { type: 'button', class: 'good', onclick: () => { if (den.things.length >= 80) return toast('The den is full to the brim. Put something away first.'); const up = tab === 'Art' || /fairy|stars|window|poster|disco|hammock|curtains|clock|mobile|rainbow|lanterns|chandelier|neon|sconce|roundwindow|stainedglass|hangingchair|hangingplant|birdhouse|pinata|paperplane|sloth|bunting|mirror|tapestry|macrame|dreamcatcher|wreath|pennant|shelf|corkboard|chalkboard|calendar|kitewall|mapwall|cuckoo|garland|frameddino|paperstars/.test(k), q = { k, x: .3 + Math.random() * .4, y: up ? .42 : .92, s: 1, f: false }; den.things.push(q); sel = q; show(); q.el.classList.add('drop'); sfx('pop'); kept(); } }, h('span', { svg: art(k) }), n))), slide(1)));
}
const slide = (d) => h('button', { type: 'button', class: 'slide', 'aria-label': d < 0 ? 'Back along the shelf' : 'Further along the shelf', onclick: () => { $('.goods', shelf).scrollBy({ left: d * 420, behavior: calm ? 'auto' : 'smooth' }); sound.tick(); }, svg: `<svg viewBox="0 0 24 24"><path d="${d < 0 ? 'M15 4L7 12l8 8' : 'M9 4l8 8-8 8'}" fill="none" stroke="#1d2350" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>` });
$('#main').append(h('div', { class: 'denpage' }, room, bar, shelf)); room.addEventListener('pointerdown', (e) => { if (e.target === wall || e.target === floor || e.target === layer) { sel = null; den.things.forEach(set); acts(); } });
document.head.append(h('style', [...Object.entries(WALLS).map(([k, w]) => w[2] && `.w-${k}{background:${w[2]}}`), ...Object.entries(FLOORS).map(([k, w]) => w[2] && `.f-${k}{background:${w[2]}}`)].filter(Boolean).join('')));
shelf.addEventListener('wheel', (e) => { const g = $('.goods', shelf); if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && g.scrollWidth > g.clientWidth) { const was = g.scrollLeft; g.scrollLeft += e.deltaY; if (g.scrollLeft !== was) e.preventDefault(); } }, { passive: false });
dress(); show(); shelves(); const link = /^#open\/(\d+)/.exec(location.hash); if (link) { const m = await api(`made/${link[1]}`).catch(() => null); if (m) use(m); }
