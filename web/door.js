import { h, api, modal, oops, sound, calm, pick, inBrowser } from '/shared/fort.js';
import { face, icon } from '/shared/art.js';
import { sky, ground, fireflies } from '/shared/magic.js';
import { TENT } from '/shared/places.js';
import { counts } from '/shared/edition.js';
const main = document.querySelector('#main');
async function show() {
  const d = await api('door').catch((e) => { oops(e); return null; }); if (!d) return;
  if (!d.ready) return setup();
  main.replaceChildren(...[h('h1', 'Blanket Fort'), h('div', { class: 'tentbox', svg: TENT }),
    h('p', { class: 'lead' }, d.kids.length ? "Who's coming in?" : d.open ? 'A whole little internet, just for kids. No ads, no strangers, and it works without the internet.' : 'Nobody lives here yet.'),
    h('div', { class: 'who' }, d.kids.map((k, i) => h('button', { class: 'kid', style: `--i:${i}`, type: 'button', onclick: () => (k.knock ? knock(k) : enter(k).catch(oops)) }, h('span', { class: `lamp fabric-${k.fabric}` }, h('i'), h('span', { style: 'display:block;height:100%', svg: face(k.face) })), h('b', k.name))), d.open && !d.pin && d.kids.length > 0 && h('button', { class: 'kid', style: `--i:${d.kids.length}`, type: 'button', onclick: () => join(d) }, h('span', { class: 'lamp fabric-sky' }, h('i'), h('span', { style: 'display:grid;place-items:center;height:100%;font:400 4rem/1 var(--puffy);color:#fff' }, '+')), h('b', "I'm new"))),
    d.open && !d.kids.length && h('button', { class: 'btn big', type: 'button', onclick: () => join(d) }, 'Come inside'),
    d.open ? h('div', { class: 'row', style: 'justify-content:center' }, inBrowser && h('a', { class: 'btn soft', href: '/get/' }, 'Keep it offline'), h('a', { class: 'btn soft', href: '/grownups/' }, 'Grown-ups')) : h('a', { class: d.kids.length ? 'btn soft' : 'btn', href: '/grownups/' }, d.kids.length ? 'Grown-ups' : 'Grown-ups: add a child'),
    counts && h('small', { style: 'text-align:center' }, 'This website counts visits anonymously, without cookies.')].filter(Boolean));
}
// Make your own room: a name, a face and a blanket. Nothing else is asked, and nothing leaves the device.
function join(d) {
  const v = { face: pick(d.faces), fabric: pick(d.fabrics) }, name = h('input', { maxlength: 20, autocomplete: 'off', placeholder: 'A nickname is fine' }), big = h('div', { class: 'meet' }), draw = () => { big.className = `meet fabric-${v.fabric}`; big.innerHTML = face(v.face); big.style.animation = 'none'; void big.offsetWidth; big.style.animation = ''; };
  const set = (list, key, make) => { const w = h('div', { class: 'choose' }, list.map((x) => { const b = make(x); b.setAttribute('aria-pressed', String(v[key] === x)); b.addEventListener('click', () => { v[key] = x; sound.pop(); draw(); [...w.children].forEach((c) => c.setAttribute('aria-pressed', String(c === b))); }); return b; })); return w; };
  const go = async (e) => { e.preventDefault(); if (!name.value.trim()) { oops('What should we call you?'); name.focus(); return; } try { await api('join', { name: name.value, ...v }); inside(); } catch (x) { oops(x); } };
  modal('Who are you?', h('form', { style: 'display:grid;gap:16px', onsubmit: go }, big, h('label', { class: 'field' }, 'My name', name), h('div', { class: 'field' }, 'My face', set(d.faces, 'face', (x) => h('button', { type: 'button', 'aria-label': x, svg: face(x) }))), h('div', { class: 'field' }, 'My blanket', set(d.fabrics, 'fabric', (x) => h('button', { type: 'button', 'aria-label': x, class: `fabric-${x}` }))), h('button', { class: 'btn big' }, "Let's go in"))); draw(); name.focus();
}
const inside = () => { sound.win(); document.querySelector('dialog')?.close(); document.body.classList.add('entering'); setTimeout(() => { location.href = '/home/'; }, calm ? 100 : 950); };
async function enter(k, knock) { await api('enter', { id: k.id, knock }); inside(); }
function knock(k) {
  let so = ''; const dots = h('div', { class: 'dots' }), draw = () => dots.replaceChildren(...[0, 1, 2, 3].map((i) => h('i', { class: i < so.length ? 'on' : '' })));
  const press = async (n) => { if (so.length > 3) return; so += n; sound.tick(); draw(); if (so.length === 4) { try { await enter(k, so); } catch (e) { sound.bad(); oops(e); so = ''; draw(); } } };
  modal(`What's the secret knock, ${k.name}?`, dots, h('div', { class: 'knocks' }, knockKeys(press))); draw();
}
export const PICTURES = ['fox', 'owl', 'bear', 'frog', 'cat', 'whale', 'robot', 'moon'];
export const knockKeys = (press) => [...PICTURES.map((f, i) => h('button', { type: 'button', 'aria-label': f, svg: face(f), onclick: () => press(String(i + 1)) })), h('button', { type: 'button', 'aria-label': 'house', svg: icon.home, onclick: () => press('9') })];
function setup() {
  const pin = h('input', { inputmode: 'numeric', autocomplete: 'off', maxlength: 8, type: 'password', required: true }), again = h('input', { inputmode: 'numeric', autocomplete: 'off', maxlength: 8, type: 'password', required: true });
  main.replaceChildren(h('h1', { style: 'font-size:clamp(2.4rem,7vw,4rem)' }, "Let's build the fort"), h('form', { class: 'sheet', style: 'width:min(460px,100%);display:grid;gap:16px;margin-top:16px', onsubmit: async (e) => { e.preventDefault(); if (pin.value !== again.value) return oops('Those two PINs are different.'); try { await api('setup', { pin: pin.value, wall: Date.now() - new Date().getTimezoneOffset() * 60000 }); location.href = '/grownups/'; } catch (x) { oops(x); } } },
    h('p', { style: 'margin:0' }, 'This part is for a grown-up. Choose a PIN with 4 to 8 numbers. You will use it to add children, set bedtimes and see what is going on.'), h('label', { class: 'field' }, 'Grown-up PIN', pin), h('label', { class: 'field' }, 'Same PIN again', again), h('button', { class: 'btn' }, 'Choose this PIN')));
}
if (document.body.classList.contains('door')) { sky({ moon: .8 }); ground({ height: 260 }); fireflies(40); show(); import('/shared/sounds.js').then((m) => m.music('fort')); }
