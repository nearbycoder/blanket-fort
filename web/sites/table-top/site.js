import { sfx } from '/shared/sounds.js';
import { h, $, ready, api, live, save, sound, button, oops, calm } from '/shared/fort.js';
import { face, bunny } from '/shared/art.js';
import { backdrop } from '/shared/scenery.js';
import { RULES, same } from '/shared/table-rules.js';
import { BOARDS } from './boards.js';
import { LESSONS } from './lessons.js';
import { choose } from './brain.js';
const me = (await ready).me; backdrop({ from: '#12332f', to: '#2f8a72', shapes: ['ring', 'dot', 'square', 'heart', 'star'], colours: ['#ffd66b', '#ff9d8a', '#8fe8ff', '#fff'], alpha: .22 });
const main = $('#main'), INK = ['#dc3f38', '#3f9fdc'], NAMES = ['Red', 'Blue'], IDS = Object.keys(RULES);
const TINT = [
  '#f28bb2', '#3f9fdc', '#2fb98a', '#dc3f38', '#a8622e', '#c77b2a', '#7a64e0', '#4fae5e',
  '#e06d53', '#f3ae22', '#5b6ee1', '#d97736', '#469ad4', '#56ab52', '#8f5536', '#d69f3a',
  '#b56e3b', '#62b860', '#f09d38', '#7c4420', '#2fb98a', '#a8622e', '#d65a47', '#3f9fdc',
];
const CATS = [
  { id: 'all', label: 'All (24)', ids: IDS },
  { id: 'lines', label: 'Lines & Connect', ids: ['noughts', 'four', 'gomoku', 'hex', 'order', 'tama', 'sim'] },
  { id: 'hop', label: 'Hop & Capture', ids: ['draughts', 'flapjacks', 'breakthrough', 'konane', 'seega', 'alquerque', 'halma'] },
  { id: 'count', label: 'Count & Dice', ids: ['mancala', 'hop', 'snakes', 'oware', 'nim', 'kayles'] },
  { id: 'classic', label: 'Strategy Classics', ids: ['boxes', 'morris', 'chomp', 'isola'] },
];
let cat = 'all';
const PALS = [{ name: 'Snooze', how: 'Half asleep', svg: bunny({ fluff: '#a9bdf0', ears: 'flop' }) }, { name: 'Checkers', how: 'Wide awake', svg: bunny({ fluff: '#e88f8f', ears: 'short', wears: 'crown' }) }, { name: 'Pawsworth', how: 'Very clever', svg: bunny({ fluff: '#c9a2e8', ears: 'up', wears: 'glasses' }) }];
const YAY = ['What a game!', 'Beautifully done!', 'Hooray!'], HMM = ['Hmm...', 'Let me think.', 'Ooh, sneaky.', 'My ears are thinking.'], any = (a) => a[Math.floor(Math.random() * a.length)];
const beat = await save.get('beat', {}), learned = await save.get('learned', {}); // beat: which bunnies they have won against. learned: which games they have been shown
const CROWN = (on) => `<svg viewBox="0 0 24 20" class="${on ? 'on' : ''}"><path d="M4 17L2 5l6 4 4-7 4 7 6-4-2 12z" stroke-width="2" stroke-linejoin="round"/></svg>`, crowns = (id) => h('span', { class: 'crowns', title: 'One crown for each bunny you have beaten' }, [0, 1, 2].map((l) => h('i', { svg: CROWN(beat[id]?.includes(l)) })));
let game = 'four', online = null, token = 0;

const tables = async (list, only) => { const mine = token, { tables: all } = await api('tables').catch(() => ({ tables: [] })); if (mine !== token) return; const l = all.filter((t) => !only || t.game === only), open = l.filter((t) => !t.seats[1] && t.seats[0]?.id !== me.id), back = l.filter((t) => t.seats.every(Boolean) && t.seats.some((s) => s.id === me.id)); list.replaceChildren(...open.map((t) => button([`${t.seats[0].name} wants to play ${RULES[t.game].name}`, h('b', 'Sit down')], () => sit(t.id), { class: 'btn' })), ...back.map((t) => button([`Your ${RULES[t.game].name} game`, h('b', 'Go back')], () => join(t.id), { class: 'btn soft' }))); };
function lobby() {
  token++; online = null; if (location.hash) history.replaceState(null, '', location.pathname);
  const list = h('div', { class: 'waiting' }), fan = h('div', { class: 'fan' }), tabs = h('div', { class: 'cats', role: 'tablist', 'aria-label': 'Game categories' });
  const render = () => {
    const active = CATS.find((c) => c.id === cat) ?? CATS[0];
    tabs.replaceChildren(...CATS.map((c) => h('button', {
      type: 'button', role: 'tab', 'aria-selected': String(c.id === active.id),
      class: `cat ${c.id === active.id ? 'on' : ''}`,
      onclick: () => { cat = c.id; sfx('tap', { vol: .4 }); render(); },
    }, c.label)));
    fan.replaceChildren(...active.ids.map((id, i) => {
      const idx = IDS.indexOf(id);
      return h('button', {
        class: 'gcard', type: 'button', style: `--i:${i};--c:${TINT[idx % TINT.length]}`,
        onclick: () => { sfx('flip-card'); location.hash = id; },
      }, h('div', { svg: BOARDS[id].icon }), h('span', RULES[id].name), crowns(id));
    }));
  };
  render();
  main.replaceChildren(h('div', { class: 'lobby' }, h('h1', 'Table Top'), h('p', { class: 'lead' }, 'Twenty-four games in the box. Which one shall we get out?'), list, tabs, fan));
  lobby.fill = () => tables(list); lobby.fill();
}
// One game, out of the box: who are you playing?
function choosing(id) {
  token++; online = null; game = id; const list = h('div', { class: 'waiting' }), go = (f) => () => (learned[id] || !NEW.includes(id) ? f() : lesson(id, f)), G = RULES[id];
  main.replaceChildren(h('div', { class: 'lobby choose' }, h('div', { class: 'lid', style: `--c:${TINT[IDS.indexOf(id)]}` }, h('div', { svg: BOARDS[id].icon }), h('div', h('h1', G.name), h('p', BOARDS[id].about), button('Show me how', () => lesson(id, () => choosing(id)), { class: 'btn' }))), h('h2', 'Play a bunny'),
    h('div', { class: 'rivals' }, PALS.map((p, l) => h('button', { class: 'rival', type: 'button', style: `--i:${l}`, onclick: () => { sound.pop(); go(() => local(l))(); } }, h('div', { svg: p.svg }), h('b', p.name), h('span', p.how), beat[id]?.includes(l) && h('i', { class: 'won', svg: CROWN(true), title: 'You have beaten this one' })))),
    h('h2', 'Or play a person'), h('div', { class: 'who' }, button('Two of us, one screen', go(() => local(-1)), { class: 'btn' }), button('Someone else in the fort', async () => { try { const t = await api('tables', { game: id }); join(t.id, t); } catch (e) { oops(e); } }, { class: 'btn' }), button('Back to the box', lobby, { class: 'btn soft' })), list)); lobby.fill = () => tables(list, id); lobby.fill(); scrollTo(0, 0);
}
const NEW = IDS.filter((id) => !['noughts', 'four', 'boxes', 'draughts'].includes(id)), route = () => { const id = location.hash.slice(1); if (IDS.includes(id)) choosing(id); else lobby(); }; addEventListener('hashchange', route);
const OWN_SFX = new Set(['hop', 'mancala', 'snakes', 'oware', 'chomp', 'kayles', 'nim', 'isola', 'sim']);

// The first go: one small move at a time, with a paw showing where.
function lesson(id, then) {
  const my = ++token, L = LESSONS[id], G = RULES[id], B = BOARDS[id], done = () => { learned[id] = 1; save.set('learned', learned); then(); }, said = h('div', { class: 'said talk', role: 'status' }), row = h('div', { class: 'row', style: 'justify-content:center' }), hold = h('div', { class: 'hold' }), dots = h('div', { class: 'steps' }, L.map(() => h('i')));
  main.replaceChildren(h('div', { class: `game teach ${B.wide ? 'wide' : ''}` }, h('div', { class: 'teacher' }, h('span', { svg: PALS[1].svg }), said), hold, dots, row));
  const step = (n) => {
    const l = L[n], s = { ...G.start(), turn: 0, ...l.s }, table = h('div', { class: 'table' }), paw = h('i', { class: 'paw', svg: PAW }); let over = false;
    const point = () => { if (over || my !== token) return; const a = board.at(l.want)?.getBoundingClientRect(), b = table.getBoundingClientRect(); if (a) { paw.style.left = `${a.left + a.width / 2 - b.left}px`; paw.style.top = `${a.top + a.height / 2 - b.top}px`; } };
    const board = B.make(table, { ink: B.ink ?? INK, marks: [face(me.face), PALS[1].svg], play: (m) => { if (over || my !== token) return; if (!same(m, l.want)) { sfx('tap'); paw.classList.remove('nudge'); void paw.offsetWidth; paw.classList.add('nudge'); return; } over = true; paw.remove(); sfx('piece-place'); const to = { ...G.play(s, m), ...l.gives }, ms = board.show(to, [], s, G.result(to).line) || 0; setTimeout(() => { if (my !== token) return; said.textContent = l.then; sound.good(); dots.children[n].classList.add('on'); const last = n === L.length - 1; row.replaceChildren(button(last ? 'I am ready!' : 'Next', () => (last ? done() : step(n + 1)))); row.firstChild.focus({ preventScroll: true }); }, ms + 250); } });
    hold.replaceChildren(table); table.append(paw); board.show(s, [l.want], null); said.textContent = l.say; row.replaceChildren(button('I know this one', done, { class: 'btn soft' })); table.addEventListener('click', () => setTimeout(point, 30)); setTimeout(point, 650); addEventListener('resize', point, { once: true });
  }; step(0);
}
const PAW = '<svg viewBox="0 0 60 60"><g fill="#fff" stroke="#1d2350" stroke-width="3"><path d="M22 58V34c-8-2-12-10-6-14 3-2 7 0 8 3V9c0-7 11-7 11 0v14c10-1 17 3 17 12v23z" stroke-linejoin="round"/></g><path d="M35 24v8M43 26v7" stroke="#1d2350" stroke-width="3" stroke-linecap="round"/></svg>';

// The picture of a game being played. `sides` says who is who; `play(move)` is called for a legal move.
function setTable(id, sides, play, { again, leave }) {
  const G = RULES[id], look = BOARDS[id], ink = look.ink ?? INK, names = sides.map((s, i) => h('div', { class: 'side', style: `--c:${ink[i]}` }, h('span', { svg: s.svg }), h('span', s.name))), said = h('div', { class: 'said', role: 'status' }), end = h('div', { class: 'row', style: 'justify-content:center' }), table = h('div', { class: 'table' }); let free = 0, late = 0, over = false, old = null;
  const board = look.make(table, { ink, marks: sides.map((s) => s.svg), play: (m) => { clearTimeout(late); const w = free - performance.now(); if (w > 0) late = setTimeout(() => play(m), w); else play(m); } }); // a tap during a dance waits for the dance to end
  main.replaceChildren(h('div', { class: `game ${look.wide ? 'wide' : ''}` }, h('div', { class: 'sides' }, names), table, said, end));
  return {
    said, names, show(state, may, words) {
      const r = G.result(state), fresh = !same(old, state), ms = fresh || !old ? board.show(state, may && !r.over ? G.moves(state) : [], old, r.line) || 0 : 0; if (old && fresh && !OWN_SFX.has(id)) sfx('piece-place', { rate: old.turn ? .9 : 1.05 }); old = state; free = Math.max(free, performance.now() + ms); const my = token;
      names.forEach((n, i) => { n.classList.toggle('go', !r.over && state.turn === i); }); if (!r.over) said.textContent = look.hint?.(state, may) ?? words;
      if (r.over && !over) setTimeout(() => { if (my !== token) return; const w = r.winner, mine = w !== null && sides[w].me, two = sides.every((s) => s.me); names.forEach((n, i) => n.classList.toggle('win', w === i)); said.textContent = w === null ? 'A draw. Shake hands!' : mine && !two ? `You win! ${any(YAY)}` : `${sides[w].name} ${two ? 'wins!' : 'wins this one.'}`; if (mine) sound.win(); else if (w === null) sound.good(); else sfx('lose-gently'); if (mine && sides[1 - w].level >= 0 && !beat[id]?.includes(sides[1 - w].level)) { (beat[id] ??= []).push(sides[1 - w].level); save.set('beat', beat); said.textContent = `You beat ${sides[1 - w].name}! That is a crown for you.`; } end.replaceChildren(button('Play again', again), button('Pack it away', leave, { class: 'btn soft' })); }, ms);
      else if (!r.over && (over || !end.childNodes.length)) end.replaceChildren(button('Pack it away', leave, { class: 'btn soft' })); over = r.over; return { ...r, ms };
    },
  };
}

// level: which bunny (0, 1 or 2), or -1 for two people sharing the screen
function local(level, first = 0) {
  const my = ++token, G = RULES[game], id = game, look = BOARDS[id], ink = look.ink ?? INK, called = look.names ?? NAMES, bots = level >= 0; let s = G.start(), thinking = false; const you = { name: bots ? me.name : called[0], svg: face(me.face), me: true }, them = bots ? { ...PALS[level], level } : { name: called[1], svg: bunny({ fluff: ink[1], ears: 'up' }), me: true }; s.turn = first;
  const T = setTable(id, [you, them], (m) => { if (my !== token || thinking || !G.moves(s).some((x) => same(x, m))) return; s = G.play(s, m); step(); }, { again: () => local(level, 1 - first), leave: () => choosing(id) });
  const step = () => { if (my !== token) return; const bot = bots && s.turn === 1, r = T.show(s, !bot, bot ? any(HMM) : bots ? 'Your go!' : `${called[s.turn]}, your go!`); if (r.over || !bot) return; thinking = true; const quick = id === 'hop' || id === 'snakes' || s.step === 'melt' || (id === 'tama' && s.hand === null); setTimeout(() => { if (my !== token) return; s = G.play(s, choose(id, s, level)); thinking = false; step(); }, r.ms + (calm ? 200 : (quick ? 350 : 650) + Math.random() * 350)); }; step();
}

async function sit(id) { try { join(id, await api(`tables/${id}/sit`, {})); } catch (e) { oops(e); lobby.fill?.(); } }
async function join(id, first) {
  const my = ++token; let T = null, key = ''; online = async (t) => {
    if (my !== token) return; try { t ??= await api(`tables/${id}`); } catch { if (my === token) { lobby(); oops(new Error('That game was packed away.')); } return; }
    if (!t.seats[1]) { main.replaceChildren(h('div', { class: 'lobby' }, h('h1', 'Waiting for a friend'), h('div', { svg: face(me.face), style: 'width:130px;margin:20px auto;animation:bobble 1.6s ease-in-out infinite' }), h('p', { style: 'margin:0 auto 1em' }, `Ask someone else in the fort to open Table Top. They will see that you want to play ${RULES[t.game].name}.`), button('Never mind', async () => { await api(`tables/${id}/leave`, {}).catch(() => {}); lobby(); }, { class: 'btn soft' }))); return; }
    const k = t.seats.map((s) => s?.id).join(), mine = t.seats.findIndex((s) => s?.id === me.id); if (k !== key) { if (!key) sound.good(); key = k; T = setTable(t.game, t.seats.map((s) => ({ name: s.name, svg: face(s.face), me: s.id === me.id })), async (move) => { try { online(await api(`tables/${id}/move`, { move })); } catch (e) { oops(e); online(); } }, { again: () => api(`tables/${id}/again`, {}).then(online, oops), leave: async () => { await api(`tables/${id}/leave`, {}).catch(() => {}); lobby(); } }); }
    T.show(t.state, t.state.turn === mine, t.state.turn === mine ? 'Your go!' : `Waiting for ${t.seats[1 - mine].name}...`);
  }; online(first);
}
live('table', () => { if (online) online(); else lobby.fill?.(); }); route();
