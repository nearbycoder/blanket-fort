import { h, $, ready, stage, drag, button, toast, sayButton, calm, save, party } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { backdrop } from '/shared/scenery.js';
import { RIGS as FIRST } from './rigs.js';
import { MORE } from './more-rigs.js';
import { RIGS3 } from './rigs3.js';
import { RIGS4 } from './rigs4.js';
import { RIGS5 } from './rigs5.js';
import { RIGS6 } from './rigs6.js';

await ready;
const ALL = { ...FIRST, ...MORE, ...RIGS3, ...RIGS4, ...RIGS5, ...RIGS6 };
const GROUPS = [
  ['house', 'Around the House', ['bulb', 'toilet', 'fridge', 'toaster', 'kettle', 'sewing', 'elevator', 'firebell', 'zip']],
  ['moving', 'Getting About', ['bicycle', 'steam', 'wing', 'submarine', 'escalator', 'rocket', 'parachute', 'balloon', 'traffic']],
  ['sight', 'Music & Optics', ['camera', 'speaker', 'piano', 'periscope', 'telescope', 'lighthouse', 'kaleidoscope', 'magnifying', 'accordion', 'vinyl']],
  ['nature', 'Water, Wind & Sun', ['windmill', 'waterwheel', 'siphon', 'solar', 'barometer', 'compass']],
  ['tools', 'Clever Tools', ['pen', 'gears', 'clock', 'lock', 'pulley', 'pendulum', 'windup', 'catapult']],
];
const ORDER = GROUPS.flatMap(([, , ids]) => ids);
const RIGS = Object.fromEntries(ORDER.map((id) => [id, ALL[id]]));
const known = await save.get('known', {}); // known: which steps they have made happen
backdrop({ from: '#17352f', to: '#2a7a68', shapes: ['ring', '+', 'square'], colours: ['#fff', '#ffd66b'], alpha: .12, n: 30 });

let stages = [], activeCat = 'all';
const main = $('#main');
const seen = new IntersectionObserver((l) => { for (const e of l) if (e.target.stage && stages.includes(e.target.stage)) e.target.stage.running = e.isIntersecting; }); // only the ones on the screen move
const stop = () => { seen.disconnect(); for (const s of stages) s.running = false; stages = []; };
const fit = (c, w, hh, draw, pad = 0) => { const s = Math.min(w, hh) / (100 + pad); c.save(); c.translate((w - 100 * s) / 2, (hh - 100 * s) / 2); c.scale(s, s); draw(); c.restore(); return s; };
const COG = '<svg viewBox="0 0 48 48"><g fill="#ffc83a" stroke="#a8701c" stroke-width="2"><path d="M20 3h8l1 7 5 2 6-4 5 6-4 5 2 5h5v8l-6 1-2 5 3 6-6 5-5-4-5 2-1 6h-7l-2-6-5-2-5 3-5-5 3-6-2-5-6-1v-8l7-1 2-5-4-6 6-5 5 4 6-2z"/></g><circle cx="24" cy="24" r="10" fill="#fff7e2"/><path d="M19 24l4 4 7-8" stroke="#18735a" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const cog = (id) => (known[id]?.length ?? 0) > 3;
const listFor = (cat) => (cat === 'all' ? ORDER : GROUPS.find(([k]) => k === cat)?.[2] ?? ORDER);

function menu() {
  stop(); document.title = 'How It Works';
  const ids = listFor(activeCat);
  const won = ORDER.filter(cog).length;
  const tabs = [['all', 'All', ORDER], ...GROUPS].map(([k, title, list]) =>
    h('button', {
      class: 'tab' + (activeCat === k ? ' on' : ''),
      type: 'button',
      'aria-pressed': String(activeCat === k),
      onclick: () => { if (activeCat !== k) { activeCat = k; menu(); } },
    }, title, h('span', String(list.length)))
  );
  const rows = ids.map((id, i) => {
    const r = RIGS[id], view = h('div'), s = r.start();
    let t = i, n = i, owed = 0;
    const el = h('button', { class: 'peg', type: 'button', style: `--i:${i}`, onclick: () => { sfx('unlock'); location.hash = id; } }, view, r.name, cog(id) && h('i', { class: 'cog', svg: COG, title: 'You worked this one out' })); // each machine shows off by itself
    requestAnimationFrame(() => {
      const S = stage(view, (c, w, hh, d) => {
        owed += d; if (n++ % 2) return;
        const dt = Math.min(.05, owed); owed = 0; t += dt;
        if (!calm) {
          if (r.demo) r.demo(s, t, dt);
          else if (r.tap && Math.floor(t / 4) !== Math.floor((t - dt) / 4)) r.tap(s, 40, 50, () => {});
          if (id === 'zip') r.move(s, 50, 50 + Math.sin(t) * 34, () => {});
          if (id === 'lock' && !s.done) r.move(s, 12 + (t % 4) / 4 * 42, 60, () => {});
        }
        c.fillStyle = r.col; c.fillRect(0, 0, w, hh);
        fit(c, w, hh, () => r.draw(c, s, calm ? 0 : dt), r.pad ?? 6);
      });
      stages.push(S); seen.observe(view); view.stage = S;
    });
    return el;
  });
  main.replaceChildren(h('div', { class: 'bench' },
    h('h1', 'How It Works'),
    h('p', { class: 'lead' }, 'Pick something off the wall. We have already taken the lid off forty-two machines. Make every part work and you win its golden cog.'),
    won > 0 && h('div', { class: 'tally' }, `Golden cogs won: ${won} / ${ORDER.length}`),
    h('div', { class: 'tabs', role: 'group', 'aria-label': 'Machine categories' }, tabs),
    h('div', { class: 'pegs' }, rows),
  ));
}

function show(id) {
  const r = RIGS[id]; if (!r) return menu();
  stop(); document.title = r.name;
  const s = r.start(), view = h('div', { class: 'view' }), items = r.steps.map((t) => h('li', t)), snd = (n, o) => sfx(n, o);
  let was = -1, moved = 0, at = [0, 0], from = null;
  const knobs = (r.knobs ?? []).map(([k, name, min, max, step]) => {
    const el = h('input', { type: 'range', min: String(min), max: String(max), step: String(step), oninput: () => { s[k] = +el.value; } });
    el.value = s[k];
    el.sync = () => { if (document.activeElement !== el || !el.matches(':active')) el.value = s[k]; };
    return h('label', name, el);
  });
  const pool = listFor(activeCat).includes(id) ? listFor(activeCat) : ORDER;
  const next = pool[(pool.indexOf(id) + 1) % pool.length];
  main.replaceChildren(h('div', { class: 'rig' }, view, h('div', { class: 'side2' },
    h('div', { class: 'row' }, h('h1', r.name), sayButton(() => r.steps.join(' '))),
    h('p', h('strong', r.tip)),
    knobs.length > 0 && h('div', { class: 'knobs' }, knobs),
    h('ol', items),
    h('div', { class: 'row' },
      button('Back to the wall', () => { location.hash = ''; }, { class: 'btn soft' }),
      button(RIGS[next].name, () => { sfx('whoosh'); location.hash = next; }),
    ),
  )));
  const side = main.querySelector('.side2'); side.scrolled = -1e9;
  for (const e of ['wheel', 'touchmove']) side.addEventListener(e, () => { side.scrolled = performance.now(); }, { passive: true }); // never pull the page about while they are reading
  const learn = (n) => {
    const l = known[id] ??= [], had = cog(id);
    if (l.includes(n)) return;
    l.push(n); save.set('known', known);
    if (!had && cog(id)) setTimeout(() => { sfx('level-up'); party(innerWidth * .3, innerHeight * .4, 40); toast(`A golden cog. You know how the ${r.name.toLowerCase()} works.`); }, 900);
  };
  const put = (x, y) => {
    const w = view.clientWidth, hh = view.clientHeight, k = Math.min(w, hh) / (100 + (r.pad ?? 6));
    return [(x - (w - 100 * k) / 2) / k, (y - (hh - 100 * k) / 2) / k];
  };
  stages.push(stage(view, (c, w, hh, dt) => {
    c.fillStyle = r.col; c.fillRect(0, 0, w, hh);
    c.strokeStyle = '#ffffff10'; c.lineWidth = 1;
    for (let x = 0; x < w; x += 34) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, hh); c.stroke(); }
    for (let y = 0; y < hh; y += 34) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
    fit(c, w, hh, () => r.draw(c, s, dt, snd), r.pad ?? 6);
    const n = r.step(s);
    for (const k of knobs) k.lastChild.sync();
    if (n !== was) {
      was = n;
      items.forEach((e, i) => e.classList.toggle('on', i === n));
      learn(n);
      const box = items[n]?.closest('.side2');
      if (box && performance.now() - box.scrolled > 12e3) {
        const a = items[n].getBoundingClientRect(), b = box.getBoundingClientRect(), top = b.top + (box.querySelector('.knobs')?.offsetHeight ?? 0);
        if (a.bottom > b.bottom || a.top < top) box.scrollBy({ top: a.bottom > b.bottom ? a.bottom - b.bottom + 14 : a.top - top - 14, behavior: calm ? 'auto' : 'smooth' });
      }
    }
  }));
  drag(view, {
    down: (x, y) => { from = at = put(x, y); moved = 0; r.down?.(s, ...at); },
    move: (x, y) => { at = put(x, y); moved = Math.max(moved, Math.hypot(at[0] - from[0], at[1] - from[1])); r.move?.(s, ...at, snd); },
    up: () => { if (moved < 3) r.tap?.(s, ...at, snd); r.up?.(s); s.last = null; },
  });
}

const route = () => { const id = location.hash.slice(1); id ? show(id) : menu(); };
addEventListener('hashchange', route); route();
