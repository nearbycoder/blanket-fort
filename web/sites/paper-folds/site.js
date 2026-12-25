import { h, $, ready, button, sayButton, save, sound, party, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { backdrop } from '/shared/scenery.js';
import { MODELS, CATS } from './models.js';
import { sheet, apply, draw, guide } from './folding.js';
await ready; backdrop({ from: '#3a2a8a', to: '#ff8f7a', shapes: ['square', 'square', 'star'], colours: ['#ffffff', '#ffd66b', '#7af0ff', '#ff9ec4'], n: 34, size: [8, 26], alpha: .3 });
const LOOKS = [{ front: '#ff7a5c', back: '#fff8ea' }, { front: '#3f9fdc', back: '#e8f6ff', dots: '#ffffff90' }, { front: '#ffc83a', back: '#fffdf0' }, { front: '#5fc45a', back: '#f2ffe8', dots: '#ffe27a' }, { front: '#ff8fc4', back: '#fff0f7', dots: '#ffffffa0' }, { front: '#8f6bf0', back: '#f3eeff' }];
let look = LOOKS[await save.get('paper', 0)] ?? LOOKS[0], loop = 0, curCat = 'all', curHard = 'Any';
const did = new Set(await save.get('did', [])), main = $('#main'), thumbs = new Map(), allKeys = Object.keys(MODELS);
const finished = (m) => m.steps.reduce((s, st) => apply(s, st), sheet(m.paper));
function frame(c, W, fn) { c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, W); c.translate(W / 2, W / 2); c.scale(W * .43, W * .43); fn(); }
// As the paper gets smaller, lean in: how far to zoom, and what to look at.
const lean = (m, state, st) => { if (m.tall || (m.end && st?.done) || (m.end && !st)) return [0, 0, 1]; const p = state.pieces.flatMap((q) => q.p), xs = p.map((q) => q[0]), ys = p.map((q) => q[1]), x = [Math.min(...xs), Math.max(...xs)], y = [Math.min(...ys), Math.max(...ys)]; return [(x[0] + x[1]) / 2, (y[0] + y[1]) / 2, Math.max(1, Math.min(1.75, 1.75 / Math.max(x[1] - x[0], y[1] - y[0])))]; };
function show(m, c, W, state, st, k, t, last, eye) { frame(c, W, () => { c.scale(eye[2], eye[2]); c.translate(-eye[0], -eye[1]); const b = last && !calm ? Math.sin(t * 2.4) * .03 : 0; if (last) { c.translate(0, b); c.rotate(b * .8); } const l = m.same ? { ...look, back: look.front } : look; if (last && m.end) return m.end(c, l); if (last) m.under?.(c); draw(c, state, st, k, l); if (last) m.face?.(c); else if (k === 0 && st?.fold) guide(c, st, t); }); }
function thumb(id, m) {
  if (thumbs.has(id)) return thumbs.get(id);
  const cv = h('canvas', { width: 240, height: 240 }), c = cv.getContext('2d'), end = finished(m), keep = look;
  look = LOOKS[m.look ?? allKeys.indexOf(id) % LOOKS.length];
  show(m, c, 240, end, null, 0, 0, true, lean(m, end));
  look = keep; thumbs.set(id, cv); return cv;
}
function list() {
  cancelAnimationFrame(loop);
  const entries = Object.entries(MODELS), match = ([, m]) => curCat === 'all' || m.cat === curCat;
  const shown = entries.filter((e) => match(e) && (curHard === 'Any' ? true : curHard === 'Made' ? did.has(e[0]) : e[1].hard === curHard));
  const groups = curHard === 'Any' ? ['Easy', 'Medium', 'Tricky'] : curHard === 'Made' ? ['Made'] : [curHard];
  const titles = { Easy: 'Easy ones', Medium: 'A bit more folding', Tricky: 'Tricky, for patient fingers', Made: 'Folds you have made' };
  const catBar = h('div', { class: 'filters', role: 'group', 'aria-label': 'Categories' }, CATS.map(([id, label]) => {
    const n = id === 'all' ? entries.length : entries.filter(([, m]) => m.cat === id).length;
    return h('button', { type: 'button', class: 'pill', 'aria-pressed': String(curCat === id), onclick: () => { curCat = id; sfx('tap'); list(); } }, label, h('b', String(n)));
  }));
  const diffOpts = ['Any', 'Easy', 'Medium', 'Tricky', ...(did.size ? ['Made'] : [])];
  const diffBar = h('div', { class: 'filters diffs', role: 'group', 'aria-label': 'Difficulty' }, diffOpts.map((d) => h('button', { type: 'button', class: 'pill', 'aria-pressed': String(curHard === d), onclick: () => { curHard = d; sfx('tap'); list(); } }, d === 'Made' ? `Made \u2605 ${did.size}` : d)));
  const sections = groups.flatMap((g) => {
    const items = g === 'Made' ? shown : shown.filter(([, m]) => m.hard === g);
    if (!items.length) return [];
    return [h('h2', { class: 'how' }, titles[g]), h('div', { class: 'models pop-in' }, items.map(([id, m], i) => h('button', { type: 'button', class: did.has(id) ? 'got' : '', style: `--i:${Math.min(i, 12)}`, onclick: () => { sfx('page'); location.hash = id; } }, thumb(id, m), m.name, h('small', `${m.steps.length - 1} steps`))))];
  });
  main.replaceChildren(h('div', { class: 'wrap' }, h('h1', 'Paper Folds'), h('p', `Find some paper, choose from ${entries.length} folds, and copy each step. No glue, no scissors.`, did.size > 0 && ` You have made ${did.size} of ${entries.length}.`), catBar, diffBar, ...(sections.length ? sections : [h('p', { class: 'empty' }, 'Nothing in this pile yet — pick another tab!')])));
}
function fold(id) {
  const m = MODELS[id], cv = h('canvas', { width: 900, height: 900 }), c = cv.getContext('2d'), states = [sheet(m.paper)]; for (const st of m.steps) states.push(apply(states.at(-1), st)); let eye = lean(m, states[0]), i = 0, k = 0, going = 0, t = 0, was = performance.now();
  const text = h('p', { role: 'status' }), meta = h('div', { class: 'meta' }), dots = h('div', { class: 'dots' }), row = h('div', { class: 'row' }), papers = h('div', { class: 'papers' });
  const tell = () => {
    const st = m.steps[i], total = m.steps.length - 1;
    meta.textContent = st.done ? `Finished! \u00b7 ${m.hard}` : `Step ${i + 1} of ${total} \u00b7 ${m.hard}`;
    text.textContent = st.say; dots.replaceChildren(...m.steps.map((_, j) => h('i', { class: j < i ? 'was' : j === i ? 'on' : '' })));
    const verb = going ? 'Again' : st.turn || st.spin ? 'Turn it' : 'Fold it';
    row.replaceChildren(...[!st.done && button(verb, () => { k = 0; going = 1; sfx('page'); }, { class: going === 2 ? 'btn soft' : 'btn' }), !st.done && button('Next', next, { class: 'btn' }), i > 0 && button('Back', () => { i--; k = 0; going = 0; tell(); sfx('undo'); }, { class: 'btn soft' }), st.done && button(did.has(id) ? 'Made another!' : 'I made it!', () => { did.add(id); save.set('did', [...did]); sound.win(); }), st.done && button('Fold something else', () => { location.hash = ''; }, { class: 'btn soft' }), sayButton(() => m.steps[i].say)].filter(Boolean));
  };
  const next = () => { i = Math.min(m.steps.length - 1, i + 1); k = 0; going = 0; tell(); if (m.steps[i].done) { sfx('magic'); party(innerWidth * .35, innerHeight * .45, 50); } else { sfx('stitch'); setTimeout(() => { if (k === 0 && !going) { going = 1; } }, 1500); } };
  const paper = () => papers.replaceChildren(...LOOKS.map((l, j) => h('button', { type: 'button', 'aria-label': `Paper ${j + 1}`, 'aria-pressed': String(l === look), style: `background:${l.dots ? `radial-gradient(circle,${l.dots} 22%,transparent 26%) 0 0/14px 14px,` : ''}${l.front}`, onclick: () => { look = l; save.set('paper', j); paper(); sound.pop(); } })));
  main.replaceChildren(h('div', { class: 'wrap' }, h('div', { class: 'table' }, h('div', { class: 'mat' }, cv), h('div', { class: 'say' }, h('h2', m.name), meta, dots, text, row, papers, h('div', { class: 'row', style: 'margin-top:14px' }, button('All the folds', () => { location.hash = ''; }, { class: 'btn soft' })))))); paper(); tell(); scrollTo(0, 0);
  const run = (now) => { const dt = Math.min(.05, (now - was) / 1000); was = now; t += dt; if (going === 1) { k = Math.min(1, k + dt / (calm ? .1 : m.steps[i].crease ? 2.4 : 1.5)); if (k >= 1) { going = 2; sfx('piece-place', { vol: .5 }); tell(); } } const st = m.steps[i], e = k * k * (3 - 2 * k), over = going === 2 && k >= 1, to = lean(m, going ? states[i + 1] : states[i], st); eye = eye.map((v, j) => v + (to[j] - v) * (calm ? 1 : Math.min(1, dt * 3))); show(m, c, 900, over ? states[i + 1] : states[i], over ? null : st, over ? 0 : e, t, st.done, eye); loop = requestAnimationFrame(run); }; cancelAnimationFrame(loop); loop = requestAnimationFrame(run);
}
const route = () => { const id = location.hash.slice(1); MODELS[id] ? fold(id) : list(); }; addEventListener('hashchange', route); route();
