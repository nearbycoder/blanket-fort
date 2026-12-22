import { sfx } from '/shared/sounds.js';
import { h, $, ready, api, live, sound, beep, button, party, oops, calm } from '/shared/fort.js';
import { face, bunny } from '/shared/art.js';
import { backdrop } from '/shared/scenery.js';
import { RULES, think, same } from '/shared/table-rules.js';
import { BOARDS } from './boards.js';
const me = (await ready).me; backdrop({ from: '#12332f', to: '#2f8a72', shapes: ['ring', 'dot', 'square', 'heart', 'star'], colours: ['#ffd66b', '#ff9d8a', '#8fe8ff', '#fff'], alpha: .22 });
const main = $('#main'), INK = ['#dc3f38', '#3f9fdc'], PAL = { name: 'Checkers', svg: bunny({ fluff: '#e88f8f', ears: 'short', wears: 'crown' }) };
const YAY = ['What a game!', 'Beautifully done!', 'Hooray!'], HMM = ['Hmm...', 'Let me think.', 'Ooh, sneaky.', 'My ears are thinking.'];
let game = 'four', online = null, token = 0;

async function lobby() {
  token++; online = null; if (location.hash) history.replaceState(null, '', location.pathname);
  const list = h('div', { class: 'waiting' }), cards = Object.keys(RULES).map((id, i) => h('button', { class: 'gcard', type: 'button', style: `--i:${i};--c:${['#f28bb2', '#3f9fdc', '#2fb98a', '#dc3f38'][i]}`, 'aria-pressed': String(id === game), svg: BOARDS[id].icon, onclick: () => { game = id; sound.pop(); cards.forEach((c, k) => c.setAttribute('aria-pressed', String(k === i))); } }));
  cards.forEach((c, i) => c.append(Object.values(RULES)[i].name));
  main.replaceChildren(h('div', { class: 'lobby' }, h('h1', 'Table Top'), h('p', { style: 'margin:auto' }, 'Pick a game, then pick who to play.'), h('div', { class: 'fan' }, cards), h('div', { class: 'who' },
    button([h('span', { svg: PAL.svg }), 'Play the bunny'], () => local(true)), button('Two of us, one screen', () => local(false), { class: 'btn' }),
    button('Someone else in the fort', async () => { try { const t = await api('tables', { game }); join(t.id, t); } catch (e) { oops(e); } })), list));
  const mine = token, fill = async () => { const { tables } = await api('tables').catch(() => ({ tables: [] })); if (mine !== token) return; const open = tables.filter((t) => !t.seats[1] && t.seats[0]?.id !== me.id), back = tables.filter((t) => t.seats.every(Boolean) && t.seats.some((s) => s.id === me.id)); list.replaceChildren(...open.map((t) => button([`${t.seats[0].name} wants to play ${RULES[t.game].name}`, h('b', 'Sit down')], () => sit(t.id), { class: 'btn' })), ...back.map((t) => button([`Your ${RULES[t.game].name} game`, h('b', 'Go back')], () => join(t.id), { class: 'btn soft' }))); }; lobby.fill = fill; fill();
}

// The picture of a game being played. `sides` says who is who; `play(move)` is called for a legal move.
function setTable(id, sides, play, { again, leave }) {
  const G = RULES[id], names = sides.map((s, i) => h('div', { class: 'side', style: `--c:${INK[i]}` }, h('span', { svg: s.svg }), h('span', s.name))), said = h('div', { class: 'said', role: 'status' }), end = h('div', { class: 'row', style: 'justify-content:center' }), table = h('div', { class: 'table' }), board = BOARDS[id].make(table, { ink: INK, marks: sides.map((s) => s.svg), play });
  main.replaceChildren(h('div', { class: 'game' }, h('div', { class: 'sides' }, names), table, said, end)); let over = false, old = null;
  return {
    said, names, show(state, may, words) {
      const r = G.result(state); board.show(state, may && !r.over ? G.moves(state) : [], old, r.line); if (old && !same(old, state)) sfx('piece-place', { rate: old.turn ? .9 : 1.05 }); old = state;
      names.forEach((n, i) => { n.classList.toggle('go', !r.over && state.turn === i); n.classList.toggle('win', r.over && r.winner === i); }); said.textContent = r.over ? (r.winner === null ? 'A draw. Shake hands!' : sides[r.winner].me && sides.some((s) => !s.me) ? `You win! ${YAY[Math.floor(Math.random() * 3)]}` : `${sides[r.winner].name} ${sides[r.winner].me && sides.every((s) => s.me) ? 'wins!' : 'wins this one.'}`) : words;
      if (r.over && !over) { if (r.winner !== null && sides[r.winner].me) sound.win(); else if (r.winner === null) sound.good(); else sfx('lose-gently'); end.replaceChildren(button('Play again', again), button('Pack it away', leave, { class: 'btn soft' })); } else if (!r.over && (over || !end.childNodes.length)) end.replaceChildren(button('Pack it away', leave, { class: 'btn soft' })); over = r.over; return r;
    },
  };
}

function local(vsBunny, first = 0) {
  const my = ++token, G = RULES[game], id = game; let s = G.start(), thinking = false; const you = { name: vsBunny ? me.name : 'Red', svg: face(me.face), me: true }, them = vsBunny ? { ...PAL } : { name: 'Blue', svg: bunny({ fluff: '#8fd0e8', ears: 'up' }), me: true }; s.turn = first;
  const T = setTable(id, [you, them], (m) => { if (thinking || !G.moves(s).some((x) => same(x, m))) return; s = G.play(s, m); step(); }, { again: () => local(vsBunny, 1 - first), leave: lobby });
  const step = () => { if (my !== token) return; const bot = vsBunny && s.turn === 1, r = T.show(s, !bot, bot ? HMM[Math.floor(Math.random() * HMM.length)] : vsBunny ? 'Your go!' : `${s.turn ? 'Blue' : 'Red'}, your go!`); if (r.over || !bot) return; thinking = true; setTimeout(() => { if (my !== token) return; s = G.play(s, think(id, s, id === 'noughts' ? .3 : .18)); thinking = false; step(); }, calm ? 200 : 750 + Math.random() * 500); }; step();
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
live('table', () => { if (online) online(); else lobby.fill?.(); }); void party; lobby();
