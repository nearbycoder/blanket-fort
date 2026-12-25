import { h, $, ready, save as store, pick, button, iconButton, drag, keep, open, api, toast, sound, sayButton, party, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { backdrop } from '/shared/scenery.js';
import { LESSONS, HEAPS, DICE } from './lessons.js';
await ready; backdrop({ from: '#143a78', to: '#5fb8f0', shapes: ['pencil', 'star', 'ring', 'heart', 'dot'], colours: ['#fff', '#ffd66b', '#ff9ec4', '#9dffb0'], n: 34, size: [8, 24], alpha: .32 });
const did = new Set(await store.get('did', []).catch(() => [])), named = (n) => LESSONS.find((l) => l.name === n), main = $('#main'), INK = ['#1d2350', '#e8404a', '#ff8a2a', '#ffcf2a', '#58b84a', '#2fa8c8', '#3f6fe8', '#9a5ae0', '#ff7ab8', '#8a5a3c', '#ffb98a', '#ffffff'], PX = 900;
const svg = (paths, col, w, live) => `<svg viewBox="0 0 200 200" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${paths.map((d, i) => `<path d="${d}"${live ? ` class="ghost" pathLength="1" style="--i:${i}"` : ''}/>`).join('')}</svg>`;
let activeTab = 'All';
const heapEntries = Object.entries(HEAPS);
const pickSurprise = () => { const left = LESSONS.filter((l) => !did.has(l.name)); return pick(left.length ? left : LESSONS); };
function list() {
  const tabs = h('div', { class: 'tabs', role: 'tablist', 'aria-label': 'Drawing categories' });
  const shelf = h('div');
  const card = (l, i) => h('button', { type: 'button', style: `--i:${Math.min(i, 10)}`, class: did.has(l.name) ? 'got' : '', onclick: () => { sfx('page'); studio(l); } }, h('span', { svg: svg(l.steps.flatMap((s) => s[1]), '#1d2350', 4) }), l.name);
  const drawTabs = () => {
    const items = [['All', LESSONS.length], ...heapEntries.map(([name, names]) => [name, names.length])];
    tabs.replaceChildren(...items.map(([label, n]) => h('button', { type: 'button', role: 'tab', 'aria-pressed': String(activeTab === label), 'aria-selected': String(activeTab === label), onclick: () => { if (activeTab === label) return; activeTab = label; sfx('click-switch'); drawTabs(); drawShelf(); } }, label, h('span', { class: 'n' }, String(n)))));
  };
  const drawShelf = () => {
    const groups = activeTab === 'All' ? heapEntries : heapEntries.filter(([name]) => name === activeTab);
    shelf.replaceChildren(...groups.flatMap(([heap, names]) => {
      const done = names.filter((n) => did.has(n)).length;
      return [
        h('h2', heap, h('span', { class: 'sub' }, done ? `${done}/${names.length} ★` : `${names.length} to draw`)),
        h('div', { class: 'pics pop-in' }, names.map(named).map(card)),
      ];
    }));
  };
  drawTabs(); drawShelf();
  main.replaceChildren(h('div', { class: 'wrap' },
    h('h1', 'Draw With Me'),
    h('p', 'Pick something. Draw over the dotted lines, one step at a time. Wobbly is good. Wobbly has character.'),
    h('div', { class: 'row', style: 'justify-content:center' },
      button('Open one of mine', async () => { const m = await open('lesson'); if (m) studio(lessonOf(m), m); }, { class: 'btn soft' }),
      button('Silly ideas', () => { sfx('dice'); silly(); }),
      button('Surprise me', () => { sfx('page'); studio(pickSurprise()); }, { class: 'btn soft' }),
    ),
    h('p', { class: 'count' }, did.size ? `You have finished ${did.size} of ${LESSONS.length}.` : ''),
    tabs,
    shelf,
  ));
  scrollTo(0, 0);
}
const lessonOf = (m) => named(m.data.lesson) ?? (m.data.idea ? { name: 'Silly idea', idea: m.data.idea, steps: [] } : LESSONS[0]);
const roll = (was = []) => DICE.map((d, i) => { let v; do v = pick(d); while (v === was[i]); return v; }), silly = () => studio({ name: 'Silly idea', idea: roll(), steps: [] });
function studio(l, old) {
  let at = old ? l.steps.length : 0, ink = INK[0], fat = 12, past = [], made = old ? { id: old.mine === false ? null : old.id, title: old.title, shared: old.shared } : { id: null, title: l.idea ? '' : l.name, shared: false }, last = null; const cv = h('canvas', { width: PX, height: PX, 'aria-label': 'Paper' }), c = cv.getContext('2d'), guide = h('div'), paper = h('div', { class: 'paper' }, cv, guide), title = h('h2'), text = h('p', { role: 'status' }), wells = h('div', { class: 'wells' }), acts = h('div', { class: 'row' }), pens = h('div', { class: 'row', style: 'margin-bottom:10px' }); c.lineCap = c.lineJoin = 'round'; if (old?.data.art) { const i = new Image(); i.onload = () => c.drawImage(i, 0, 0, PX, PX); i.src = old.data.art; }
  const idea = () => { title.textContent = 'Draw this!'; text.replaceChildren(...l.idea.map((w, i) => h('button', { type: 'button', class: 'die', style: `--i:${i}`, 'aria-label': `${w}. Roll this one again`, onclick: () => { let v; do v = pick(DICE[i]); while (v === l.idea[i]); l.idea[i] = v; sfx('dice'); idea(); } }, w))); acts.replaceChildren(button('Roll again', () => { l.idea = roll(l.idea); sfx('dice'); idea(); }), sayButton(() => l.idea.join(', ')), button('Keep it', save), button('Something else', list, { class: 'btn soft' })); };
  const step = () => { if (l.idea) return idea(); const s = l.steps[at]; title.textContent = s ? `Step ${at + 1} of ${l.steps.length}` : 'Now colour it in!'; text.textContent = s ? s[0] : 'The dotted lines have gone. Give it spots, a hat, a friend, or a whole jungle.'; guide.innerHTML = s ? svg(l.steps.slice(0, at).flatMap((q) => q[1]), '#2f8fe028', 3) + svg(s[1], '#ff6fa0', 4.5, true).replace('fill="none"', 'fill="none" opacity=".75"') : ''; acts.replaceChildren(...[s && button(at === l.steps.length - 1 ? 'All done' : 'Next step', () => { at++; if (at === l.steps.length) { did.add(l.name); store.set('did', [...did]); sound.win(); fat = 34; tools(); } else sfx('stitch'); step(); }), at > 0 && button('Back', () => { at--; step(); sfx('undo'); }, { class: 'btn soft' }), s && sayButton(() => text.textContent), !s && button('Keep it', save), button('Something else', list, { class: 'btn soft' })].filter(Boolean)); };
  const tools = () => { wells.replaceChildren(...INK.map((k) => h('button', { type: 'button', style: `background:${k}`, 'aria-label': 'Colour ' + k, 'aria-pressed': String(ink === k), onclick: () => { ink = k; tools(); sound.tick(); } }))); pens.replaceChildren(...[['Thin', 6], ['Pen', 12], ['Fat', 34], ['Huge', 80]].map(([n, v]) => button(n, () => { fat = v; tools(); sound.tick(); }, { class: 'btn soft', 'aria-pressed': String(fat === v) })), button('Undo', () => { const p = past.pop(); if (p) { c.putImageData(p, 0, 0); sfx('undo'); } }, { class: 'btn soft' }), button('Rub out', () => { ink = '#ffffff'; fat = 34; tools(); }, { class: 'btn soft' })); };
  const p = (x, y) => [x / paper.clientWidth * PX, y / paper.clientHeight * PX], line = (a, b) => { c.globalCompositeOperation = fat > 20 && ink !== '#ffffff' ? 'multiply' : 'source-over'; c.strokeStyle = ink; c.lineWidth = fat; c.beginPath(); c.moveTo(...a); c.quadraticCurveTo(...a, ...b); c.stroke(); c.globalCompositeOperation = 'source-over'; };
  drag(paper, { down: (x, y) => { past.push(c.getImageData(0, 0, PX, PX)); if (past.length > 10) past.shift(); last = p(x, y); line(last, [last[0] + .1, last[1]]); }, move: (x, y) => { const q = p(x, y); if (Math.hypot(q[0] - last[0], q[1] - last[1]) < 3) return; line(last, q); last = q; }, up() {} });
  async function save() { const out = h('canvas', { width: PX, height: PX }), o = out.getContext('2d'); o.fillStyle = '#fff'; o.fillRect(0, 0, PX, PX); o.drawImage(cv, 0, 0); const th = h('canvas', { width: 220, height: 220 }); th.getContext('2d').drawImage(out, 0, 0, 220, 220); const r = await keep('lesson', { data: { lesson: l.name, idea: l.idea, art: out.toDataURL('image/webp', .9) }, thumb: th.toDataURL('image/webp', .8), ...made }); if (r) made = r; }
  main.replaceChildren(h('div', { class: 'studio' }, paper, h('div', { class: 'side' }, title, text, acts, wells, pens))); step(); tools();
}
list(); const go = /^#open\/(\w+)/.exec(location.hash); if (go) api(`made/${go[1]}`).then((m) => studio(lessonOf(m), m), (e) => toast(e.message));
