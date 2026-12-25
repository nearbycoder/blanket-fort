import { h, $, ready, sound, button, score, topList, modal, save } from '/shared/fort.js';
import { backdrop } from '/shared/scenery.js';
import { PUZZLES, CATEGORIES } from './puzzles.js';
await ready;
backdrop({ from: '#e98f4a', to: '#7b3fa0', shapes: ['?', 'square', 'dot', 'star', '!'], colours: ['#fff3dc', '#ffd66b'], alpha: .22, n: 34 });
const main = $('#main'), wins = await save.get('wins', {}), sizes = await save.get('sizes', {}), later = {}; let stop = null, turn = 0, shelf = 'all';
const total = (id) => (wins[id] ?? []).reduce((a, b) => a + (b ?? 0), 0);
async function show() {
  const my = ++turn; stop?.(); stop = null; const p = PUZZLES.find((x) => x.id === location.hash.slice(1)); scrollTo(0, 0);
  if (!p) {
    const shown = shelf === 'all' ? PUZZLES : PUZZLES.filter((x) => x.cat === shelf);
    const tabs = h('div', { class: 'tabs', role: 'tablist', 'aria-label': 'Puzzle shelves' }, CATEGORIES.map((c) => {
      const cnt = c.id === 'all' ? PUZZLES.length : PUZZLES.filter((x) => x.cat === c.id).length;
      return h('button', {
        type: 'button', class: 'tab', 'aria-pressed': String(shelf === c.id),
        onclick: () => { if (shelf === c.id) return; shelf = c.id; sound.tick(); show(); },
      }, c.name, ' ', h('small', String(cnt)));
    }));
    main.replaceChildren(h('div', { class: 'chest' }, h('h1', 'The Puzzle Drawer'), tabs, h('div', { class: 'drawers' }, shown.map((x, i) => h('button', { class: 'drawer', type: 'button', style: `--i:${Math.min(i, 14)}`, onclick: () => { sound.pop(); location.hash = x.id; } }, total(x.id) > 0 && h('b', { class: 'tally', title: `Solved ${total(x.id)} times` }, String(total(x.id))), h('div', { class: 'em', svg: x.icon }), h('span', x.name), h('small', x.blurb))))));
    return;
  }
  // Half-finished ones are kept, so the drawer opens just as you left it.
  const slot = `mid-${p.id}`, old = p.keeps ? await save.get(slot) : null; if (my !== turn) return; const area = h('div'), tools = h('div', { class: 'row' }), names = p.levels ?? ['New one'], count = h('span', { class: 'count' }); let hint = null;
  const flush = () => { clearTimeout(later.t); later.t = 0; if (later.go) later.go(); later.go = null; }, shut = (e) => { e.target.closest('dialog').close(); };
  const begin = (level = 0, kept = null) => {
    flush(); stop?.(); area.replaceChildren(); let over = false; sizes[p.id] = level; save.set('sizes', sizes); $$level(level); if (p.keeps && !kept) save.set(slot, null);
    const it = p.start(area, {
      level, kept, hold(s) { if (over || !p.keeps) return; later.go = () => save.set(slot, { level, s }); clearTimeout(later.t); later.t = setTimeout(flush, 600); },
      async win(text, points) { if (my !== turn) return; over = true; clearTimeout(later.t); later.go = null; if (p.keeps) save.set(slot, null); (wins[p.id] ??= [])[level] = (wins[p.id][level] ?? 0) + 1; save.set('wins', wins); tally(); sound.win(); const r = points && (await score(p.id, points)); modal('You did it!', h('p', text), r && h('h3', 'Best in the fort'), r && topList(r.top), h('div', { class: 'row' }, h('button', { class: 'btn', onclick: (e) => { shut(e); begin(level); } }, 'Another one'), level < names.length - 1 && h('button', { class: 'btn soft', onclick: (e) => { shut(e); begin(level + 1); } }, `Try ${names[level + 1]}`))); },
      async lose(text, points) { if (my !== turn) return; sound.bad(); const r = points > 0 && (await score(p.id, points)); modal('So close!', h('p', text), r && topList(r.top), h('div', { class: 'row' }, h('button', { class: 'btn', onclick: (e) => { shut(e); begin(level); } }, 'Try again'))); },
    }); hint = it?.hint ?? null; help.hidden = !hint; stop = () => { flush(); (typeof it === 'function' ? it : it?.stop)?.(); };
  };
  const B = names.map((n, i) => button(n, () => begin(i))), help = button('Help me a bit', () => hint?.(), { class: 'btn soft' }), $$level = (l) => names.length > 1 && B.forEach((b, i) => b.setAttribute('aria-pressed', String(i === l))), tally = () => { count.textContent = total(p.id) ? `Solved ${total(p.id)}` : ''; };
  tools.append(...B, help, button('Shut the drawer', () => { location.hash = ''; }, { class: 'btn soft' })); tally();
  main.replaceChildren(h('div', { class: `game ${p.id}` }, h('h1', p.name), h('p', p.how), area, tools, count)); if (old?.s && names[old.level]) begin(old.level, old.s); else begin(Math.min(sizes[p.id] ?? 0, names.length - 1));
}
addEventListener('hashchange', show); addEventListener('pagehide', () => later.go?.()); show();
