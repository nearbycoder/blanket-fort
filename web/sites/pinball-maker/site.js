import { h, $, ready, stage, button, save, keep, api, modal, sure, sound, toast, clamp, oops, pick, rnd, topList, score, calm, beforeSleep } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { W, H, AREA, PARTS, STEP, start, tick, robot } from './table.js';
import { TABLES, FIRST } from './tables.js';
import { THEMES, drawTable, boardFor, mini, part, rampLow, rampHigh, fakeGame } from './draw.js';
await ready; const main = $('#main'), STEPS = [3000, 10000, 25000], HOWS = { gentle: 'Gentle', normal: 'Just right', speedy: 'Speedy' };
let carrots = await save.get('carrots', {}), how = await save.get('how', 'gentle'), draft = await save.get('draft', null) ?? { n: 'My table', th: 'moon', parts: FIRST, made: {} }, leave = () => {};
const carrot = (on) => `<svg viewBox="0 0 30 40"><g fill="${on ? '#6fd06a' : '#8a86a855'}"><ellipse cx="10" cy="7" rx="3.5" ry="8" transform="rotate(-24 10 7)"/><ellipse cx="15" cy="6" rx="3.5" ry="8"/><ellipse cx="20" cy="7" rx="3.5" ry="8" transform="rotate(24 20 7)"/></g><path d="M5 14q10-7 20 0-1 16-10 25Q6 30 5 14z" fill="${on ? '#ff8f33' : '#8a86a855'}"/></svg>`, row3 = (n) => h('div', { class: 'carrots', role: 'img', 'aria-label': `${n} of 3 carrots`, svg: [0, 1, 2].map((i) => carrot(i < n)).join('') }), num = (n) => n.toLocaleString('en-GB');
const tidy = (t) => ({ n: t.n, th: t.th, parts: t.parts.map(({ k, x, y, a, f, x2, y2 }) => ({ k, x: Math.round(x), y: Math.round(y), a: Math.round((a ?? 0) * 1000) / 1000, f: f ?? 1, ...(x2 !== undefined && { x2: Math.round(x2), y2: Math.round(y2) }) })) });
const store = () => { clearTimeout(store.t); store.t = setTimeout(flush, 900); store.on = true; }, flush = () => { if (store.on) { store.on = false; return save.set('draft', { ...tidy(draft), made: draft.made ?? {} }); } }; beforeSleep(flush); addEventListener('pagehide', flush);

// ---------- the hall: a table that plays itself, and all the others
async function hall() {
  leave(); leave = () => {}; flush(); document.body.className = ''; main.replaceChildren(); const demo = h('div', { class: 'demo' }), t0 = pick(TABLES); let g = start(t0, 'normal'), t = 0, left = 0; const board = boardFor(t0.th, 1);
  const cards = (list) => h('div', { class: 'cards pop-in' }, list), card = (t, i) => h('button', { class: 'card', type: 'button', style: `--i:${i}`, onclick: () => { sound.good(); play(t, `pinball-${t.id}`); } }, mini(t, 104), t.n, row3(carrots[t.id] ?? 0), h('small', t.about));
  const mine = h('div'), all = h('div');
  main.append(h('div', { class: 'hall' }, h('div', { class: 'hero' }, demo, h('div', h('h1', 'The Pinball Maker'), h('p', 'Play a table. Then build one, with as many ducks, cannons, and toadstools as you like.'), h('div', { class: 'row' }, button('Build a table', () => { sound.good(); build(); }, { class: 'btn big' })), h('p', { style: 'margin:16px 0 6px;font-weight:700' }, 'How fast is the ball?'), h('div', { class: 'row' }, Object.entries(HOWS).map(([id, n]) => button(n, (e) => { how = id; save.set('how', how); sound.tick(); [...e.currentTarget.parentElement.children].forEach((b) => b.setAttribute('aria-pressed', String(b === e.currentTarget))); }, { class: 'btn soft', 'aria-pressed': String(how === id) }))))), h('h2', 'Ready to play'), cards(TABLES.map(card)), mine, all)); scrollTo(0, 0);
  const s = stage(demo, (c, w, hh, dt) => { if (!demo.isConnected) { s.running = false; return; } t += dt; left = Math.min(.05, left + dt); while (left > STEP) { left -= STEP; tick(g, STEP, robot(g, .9)); } g.events.length = 0; if (g.over) g = start(t0, 'normal'); const k = w / W; c.clearRect(0, 0, w, hh); c.save(); c.scale(k, k); drawTable(c, g, THEMES[t0.th], calm ? 0 : t, board); c.restore(); });
  const shelf = (box, title, list, other) => { if (!list.length) return; box.append(h('h2', title), cards(list.map((m, i) => h('button', { class: 'card', type: 'button', style: `--i:${i}`, onclick: () => openMade(m.id) }, m.thumb && h('img', { src: m.thumb, alt: '' }), m.title, h('small', other ? `built by ${m.name}` : m.shared ? 'Everyone can play it' : 'Just for you'))))); };
  const [a, b] = await Promise.all([api('made?kind=pinball').catch(() => ({ made: [] })), api('made?kind=pinball&from=everyone').catch(() => ({ made: [] }))]); shelf(mine, 'Built by you', a.made); shelf(all, 'Built by everyone in the fort', b.made.filter((m) => !a.made.some((q) => q.id === m.id)), true);
}
async function openMade(id) { try { const m = await api(`made/${id}`), t = { ...m.data, n: m.title, made: m.mine ? { id: m.id, title: m.title, shared: !!m.shared } : {}, by: m.mine ? '' : m.name, from: m.id }; play(t, `pinball-t${m.id}`); } catch (e) { oops(e); hall(); } }

// ---------- playing (all sound names strictly from the valid sound whitelist)
export const NOISE = {
  bumper: (y) => sfx('bumper', { rate: 1.5 - y / 1000, vol: .8 }),
  mushroom: (y) => sfx('boing', { rate: 1.3 - y / 1400, vol: .75 }),
  bell: () => sfx('bell-bike', { vol: .75 }),
  drum: () => sfx('hit', { vol: .85, rate: .85 }),
  jelly: () => sfx('squish', { vol: .8 }),
  flower: () => sfx('chime', { vol: .7 }),
  planet: () => sfx('twinkle', { vol: .75 }),
  donut: () => sfx('pop', { vol: .8 }),
  rubpost: () => sfx('bounce', { vol: .75, rate: 1.25 }),
  curve: () => sfx('knock', { vol: .3, rate: 1.5 }),
  zigzag: () => sfx('boing', { vol: .6, rate: 1.2 }),
  trampoline: () => sfx('jump', { vol: .8 }),
  gate: () => sfx('flip-card', { vol: .7 }),
  bridge: () => sfx('knock', { vol: .45, rate: 1.1 }),
  target1: () => sfx('star', { vol: .8 }),
  bellgate: () => sfx('chime', { vol: .7, rate: 1.2 }),
  moon: () => sfx('twinkle', { vol: .8 }),
  clover: () => sfx('sparkle', { vol: .8 }),
  magnet: () => sfx('bubbles', { vol: .65 }),
  whirl: () => sfx('whoosh', { vol: .75, rate: 1.3 }),
  cannon: () => sfx('rocket', { vol: .8 }),
  crab: () => sfx('snip', { vol: .8 }),
  frog: () => sfx('frog', { vol: .8 }),
  fish: () => sfx('splash', { vol: .75 }),
  owl: () => sfx('owl', { vol: .8 }),
  bee: () => sfx('bee', { vol: .7 }),
  jump: () => sfx('swoosh-in', { vol: .8 }),
  pipe: () => sfx('water-flush', { vol: .7 }),
  hat: () => sfx('magic', { vol: .8 }),
  volcano: () => sfx('explode-soft', { vol: .75 }),
  erupt: () => { sfx('fire', { vol: .8 }); sfx('sparkle', { vol: .8 }); },
  trophy: () => sfx('win', { vol: .7 }),
  windmill: () => sfx('wind', { vol: .65 }),
  sling: () => sfx('boing', { vol: .5, rate: 1.3 }),
  boing: () => sfx('bounce'),
  post: () => sfx('tick'),
  plank: () => sfx('knock', { vol: .25, rate: 1.6 }),
  target: () => sfx('match'),
  bank: () => sfx('level-up'),
  duck: () => sfx('duck'),
  nest: () => sfx('knock', { vol: .7 }),
  hatch: () => { sfx('sparkle'); sfx('bunny'); },
  shower: () => sfx('magic'),
  boost: () => sfx('whoosh'),
  spin: () => sfx('flip-card'),
  tick: () => sfx('tick', { vol: .35 }),
  hole: () => sfx('bubble'),
  popout: () => sfx('pop'),
  ramp: () => sfx('zip'),
  off: () => sfx('land', { vol: .5 }),
  launch: () => sfx('jump'),
  kickback: () => sfx('giggle'),
  saved: () => sfx('bunny'),
  nudge: () => sfx('bump'),
  lift: () => sfx('whoosh'),
  drain: () => sfx('lose-gently', { vol: .7 }),
  reset: () => sfx('click-switch', { vol: .5 }),
  serve: () => sfx('marble'),
  tap: (y, v) => sfx('knock', { vol: Math.min(.3, v / 3000), rate: 1.8 }),
};

const SAY = {
  hatch: 'An extra ball!', erupt: 'Volcano multiball!', shower: 'Star shower! Everything counts double',
  bank: 'All three! 1,000', kickback: 'Bunny kick!', saved: 'Not yet! Have it back', lift: 'Up you come',
  trophy: 'Jackpot!', cannon: 'Blast off!',
};

function play(table, game, back = null) {
  leave(); document.body.className = ''; const T = THEMES[table.th] ?? THEMES.pond, fx = sparks(), held = new Map(), key = [false, false, false]; let g = start(table, how), t = 0, left = 0, k = 1, ox = 0, oy = 0, pause = false, shown = -1, seen = '', board = null, top = null;
  const nm = h('span', { class: 'num' }, '0'), balls = h('div', { class: 'balls' }), twice = h('div', { class: 'twice', hidden: true }, 'Double!'), beat = h('p'), pull = h('button', { class: 'pull', type: 'button' }, 'Hold, then let go'), quit = () => { if (back) back(); else hall(); };
  const view = h('div', { class: 'full' }, h('div', { class: 'side l' }, h('div', { class: 'glass' }, h('h2', table.n), nm, balls, twice, beat, button('Out', quit, { class: 'btn soft', style: 'display:none;min-height:44px;padding:.2em .8em' }))), h('div', { class: 'side r' }, button(back ? 'Back to building' : 'Other tables', quit), !back && button('Change this table', () => { copyToDraft(table); build(); }, { class: 'btn soft' }), button('Start again', () => again(), { class: 'btn soft' }), h('div', { class: 'glass keysh' }, h('div', h('b', '←'), h('b', '→'), 'flippers'), h('div', h('b', 'Space'), 'hold, let go'), h('div', { style: 'line-height:1.3;margin-top:8px' }, 'Or press on each side of the table.'))), h('div', { class: 'thumbs' }, h('button', { type: 'button', 'aria-label': 'Left flipper', 'data-n': 0 }, 'Flip'), pull, h('button', { type: 'button', 'aria-label': 'Right flipper', 'data-n': 1 }, 'Flip')));
  main.replaceChildren(view); scrollTo(0, 0);
  const input = () => { const v = [...held.values()], q = [0, 1, 2].map((i) => key[i] || v.includes(i)); return q; }, press = (id, n) => { if (n < 2 && !input()[n]) { sfx('flipper', { vol: .7, pan: n ? .4 : -.4 }); } held.set(id, n); };
  view.addEventListener('pointerdown', (e) => { const b = e.target.closest('button'); if (b && b.dataset.n === undefined && b !== pull) return; if (e.target.closest('.end,dialog')) return; e.preventDefault(); const r = view.getBoundingClientRect(), x = e.clientX - r.left, ball = g.balls.some((q) => q.lane && q.y > 925), onLane = ball && x > ox + 480 * k && e.clientY - r.top > oy + 380 * k; press(e.pointerId, b === pull || (!b && onLane) ? 2 : b ? +b.dataset.n : x < r.width / 2 ? 0 : 1); });
  const lift = (e) => held.delete(e.pointerId), KEYS = { ArrowLeft: 0, a: 0, z: 0, ArrowRight: 1, d: 1, m: 1, '/': 1, ' ': 2, ArrowDown: 2, Enter: 2 }, down = (e) => { const n = KEYS[e.key] ?? KEYS[e.key.toLowerCase()]; if (n === undefined || view.querySelector('.end') || document.querySelector('dialog[open]')) return; if (n === 2 && /^(BUTTON|A)$/.test(e.target.tagName)) e.target.blur(); e.preventDefault(); if (!key[n]) { if (n < 2 && !input()[n]) sfx('flipper', { vol: .7 }); key[n] = true; } }, up = (e) => { const n = KEYS[e.key] ?? KEYS[e.key.toLowerCase()]; if (n !== undefined) key[n] = false; }, blur = () => { key.fill(false); held.clear(); };
  addEventListener('pointerup', lift); addEventListener('pointercancel', lift); addEventListener('keydown', down); addEventListener('keyup', up); addEventListener('blur', blur);
  const s = stage(view, frame, { resize: (w, hh) => { const wide = w >= 900, T0 = wide ? 14 : 58, B = wide ? 14 : 100, side = wide ? 520 : 12; k = Math.min((hh - T0 - B) / H, (w - side) / W); ox = (w - W * k) / 2; oy = T0 + (hh - T0 - B - H * k) / 2; board = boardFor(table.th, Math.min(2, k * Math.min(2, devicePixelRatio || 1))); } });
  leave = () => { s.running = false; removeEventListener('pointerup', lift); removeEventListener('pointercancel', lift); removeEventListener('keydown', down); removeEventListener('keyup', up); removeEventListener('blur', blur); leave = () => {}; };
  const again = () => { view.querySelector('.end')?.remove(); g = start(table, how); pause = false; shown = -1; sound.good(); };
  if (game) api('scores').then((r) => { top = r.scores.filter((q) => q.game === game)[0]; if (top) beat.textContent = `Best so far: ${num(top.score)}, by ${top.name}`; else beat.textContent = 'Nobody has a score here yet.'; }, () => {});
  function frame(c, w, hh, dt) {
    t += dt; if (!pause) { left = Math.min(.05, left + dt); const inp = input(); while (left > STEP && !g.over) { left -= STEP; tick(g, STEP, inp); } }
    let pts = 0;
    for (const [n, x, y, v] of g.events) {
      NOISE[n]?.(y, v);
      if (n === 'star') sound.chime(v);
      if (n === 'points') { if (v >= 100 && pts++ < 3) fx.words(x, y - 26, `+${v}`, '#fff6c8', v > 400 ? 17 : 12); }
      else if (/bumper|mushroom|bell|drum|jelly|flower|planet|donut|sling|boing|trampoline|zigzag|target|star|moon|clover|boost|jump|whirl|duck|crab|frog|fish|owl|bee|trophy|volcano|cannon/.test(n)) fx.burst(x, y, { n: /duck|crab|frog|fish|owl|bee|trophy|volcano/.test(n) ? 16 : 7, colours: T.c, speed: 190, size: 4 });
      if (/bank|hatch|erupt|shower/.test(n)) { fx.burst(x, y, { n: 34, colours: ['#ffd66b', '#fff', ...T.c], speed: 420 }); fx.shake(6); }
      if (/bumper|drum|volcano|trophy|cannon/.test(n)) fx.shake(n === 'drum' || n === 'volcano' ? 4 : 2.5);
      if (SAY[n]) fx.words(clamp(x, 170, 420), clamp(y, 140, 820), SAY[n], '#ffd66b', n === 'shower' ? 12 : 17);
      if (n === 'over') finish();
    }
    g.events.length = 0;
    if (g.score !== shown) { shown = g.score; nm.textContent = num(shown); } const b2 = `${g.left}`; if (b2 !== seen) { seen = b2; balls.replaceChildren(...Array.from({ length: g.left }, () => h('i'))); } twice.hidden = !(g.double > 0); const wait = g.balls.some((q) => q.lane && q.y > 925); pull.disabled = !wait;
    c.clearRect(0, 0, w, hh); c.save(); c.translate(ox, oy); c.scale(k, k); c.fillStyle = '#ffd66b'; c.beginPath(); c.roundRect(-13, -13, W + 26, H + 30, [220, 220, 20, 20]); c.fill(); c.fillStyle = '#c2307f'; c.beginPath(); c.roundRect(-9, -9, W + 18, H + 24, [216, 216, 16, 16]); c.fill(); fx.before(c); c.save(); c.beginPath(); c.roundRect(0, 0, W, H + 8, [206, 206, 0, 0]); c.clip(); drawTable(c, g, T, t, board, { pull: g.pull }); c.restore(); fx.draw(c, dt);
    if (wait && !g.pull && Math.sin(t * 4) > -.6) { c.fillStyle = '#fff'; c.font = '22px "Bagel Fat One"'; c.textAlign = 'center'; c.save(); c.translate(571, 780 + Math.sin(t * 5) * 6); c.fillText('↓', 0, 40); c.rotate(-Math.PI / 2); c.fillText('Pull!', 60, 8); c.restore(); } fx.after(c); c.restore();
  }
  async function finish() {
    pause = true; const n = g.score, had = carrots[table.id] ?? 0, now = STEPS.filter((q) => n >= q).length; if (table.id && now > had) { carrots = { ...carrots, [table.id]: now }; save.set('carrots', carrots); } const body = h('div', { class: 'in' }, h('h2', { style: 'margin:0' }, pick(['What a rattle!', 'Lovely flipping.', 'The duck enjoyed that.', 'Ding, ding, done.'])), h('div', { class: 'num' }, num(n)), table.id && row3(now), table.id && now < 3 && h('p', `Next carrot at ${num(STEPS[now])}.`), h('div', { class: 'row' }, button('Play again', again, { class: 'btn', style: 'background:#c2307f;color:#fff' }), button(back ? 'Back to building' : 'Other tables', quit, { class: 'btn soft' })), !back && h('div', { class: 'row', style: 'margin-top:8px' }, button(table.by ? 'Build my own from this' : 'Change this table', () => { copyToDraft(table); build(); }, { class: 'btn soft' }))), end = h('div', { class: 'end' }, body); view.append(end); if (now > had || n > (top?.score ?? 0)) sound.win(); else sfx('applause');
    if (game && n > 0) { const r = await score(game, n); if (r.top?.length) body.append(h('h3', { style: 'margin:16px 0 4px' }, 'Best in the fort'), topList(r.top, num)); }
  }
}
function copyToDraft(t) { flush(); draft = { ...tidy(t), n: t.made?.id ? t.n : `My ${t.n}`.slice(0, 40), made: t.made?.id ? t.made : {} }; store.on = true; flush(); }

// ---------- building
const CATS = [['all', 'All'], ['bump', 'Bumpers'], ['rail', 'Rails'], ['gadget', 'Gadgets'], ['critter', 'Critters']];
function build() {
  leave(); document.body.className = 'build'; const g = { ...fakeGame(draft), parts: draft.parts }, past = []; let sel = null, grab = null, k = 1, ox = 0, oy = 0, t = 0, board = null, s = null, cat = 'all'; draft.parts.forEach((p) => { p.f ??= 1; p.a ??= 0; });
  const mark = () => { past.push(JSON.stringify(tidy(draft).parts)); if (past.length > 40) past.shift(); }, put = (parts) => { draft.parts = g.parts = parts; }, edit = h('div', { class: 'edit' }), bits = h('div', { class: 'bits' }), cats = h('div', { class: 'cats' });
  const change = (f, z = 'click-switch') => { if (!sel) return; mark(); f(sel); sfx(z, { vol: .6 }); store(); };
  const bin = () => { change((p) => put(draft.parts.filter((q) => q !== p)), 'undo'); sel = null; tools(); };
  const go = () => { flush(); play({ ...tidy(draft), made: draft.made }, null, build); }, keepIt = async () => { const c = mini(draft, 80), out = h('canvas', { width: 220, height: 366 }); out.getContext('2d').drawImage(c, 0, 0, 220, 366); const r = await keep('pinball', { data: tidy(draft), thumb: out.toDataURL('image/webp', .85), id: draft.made?.id ?? null, title: draft.made?.title ?? draft.n, shared: draft.made?.shared }); if (r) { draft.made = r; draft.n = r.title; name.textContent = r.title; store.on = true; flush(); if (r.shared) toast('Now everyone in the fort can try to beat you on it.'); } };
  const skins = () => h('div', { class: 'skins' }, Object.entries(THEMES).map(([id, q]) => h('button', { type: 'button', 'aria-label': q.n, title: q.n, 'aria-pressed': String(draft.th === id), style: `background:linear-gradient(135deg,${q.bg[0]} 50%,${q.c[0]} 50%)`, onclick: (e) => { draft.th = id; repaint(); sfx('brush'); store(); [...e.currentTarget.parentElement.children].forEach((b) => b.setAttribute('aria-pressed', String(b === e.currentTarget))); } })));
  const fresh = async () => { if (await sure('Start an empty table?', draft.made?.id ? 'The one in your backpack is safe.' : 'This table is not in your backpack yet.', 'Empty table')) { mark(); draft.made = {}; draft.n = name.textContent = 'My table'; put([]); sel = null; tools(); store(); sfx('whoosh'); } }, undo = () => { const p = past.pop(); if (!p) return toast('Nothing to undo.'); put(JSON.parse(p)); sel = null; tools(); store(); sfx('undo'); };
  const name = h('h2', draft.n);
  function tools() { edit.replaceChildren(...(sel ? [PARTS[sel.k].turn && button('Turn', () => change((p) => { p.a = (p.a + Math.PI / 12) % (Math.PI * 2); })), PARTS[sel.k].flip && button('Flip', () => change((p) => { p.f *= -1; }), { class: 'btn soft' }), button('Copy', () => { if (draft.parts.length >= 44) return toast('The table is full to the edges.'); mark(); const c = { ...sel, x: clamp(sel.x + 40, AREA[0], AREA[2]), y: clamp(sel.y + 40, AREA[1], AREA[3]) }; if (sel.x2 !== undefined) { c.x2 = clamp(sel.x2 + 40, AREA[0], AREA[2]); c.y2 = clamp(sel.y2 + 40, AREA[1], AREA[3]); } draft.parts.push(c); sel = c; sfx('pop'); store(); }, { class: 'btn soft' }), button('Bin', bin, { class: 'btn soft' })] : [button('Undo', undo, { class: 'btn soft' }), button('Empty', fresh, { class: 'btn soft' }), h('span', { class: 'phone', style: 'display:contents' }, button('Colours', () => modal('Pick a look', skins()), { class: 'btn soft' }), button('Tables', () => hall(), { class: 'btn soft' }))]).filter(Boolean), button('Keep', keepIt, { class: 'btn soft' }), button('Play it!', go, { class: 'btn go', style: 'background:#ff5fa8;color:#fff;font:400 1.2rem/1 var(--puffy)' })); }
  const small = (id) => {
    const c = h('canvas', { width: 152, height: 128 }), x = c.getContext('2d'), T = THEMES.moon, P = PARTS[id];
    x.translate(76, 64); const q = P.d ? .72 : 104 / Math.max(76, P.r * 2.1); x.scale(q, q);
    const p = { k: id, x: 0, y: 0, a: 0, f: 1, glow: 0, lit: id === 'star' || id === 'moon' || id === 'clover' };
    if (id === 'ramp') { const r = { ...p, x: -52, y: 60, x2: 56, y2: -14 }; rampLow(x, r, T, 1); rampHigh(x, r, T); }
    else if (id === 'tunnel' || id === 'pipe' || id === 'hat') part(x, { ...p, x: -44, y: 0, x2: 44, y2: 0 }, T, 1, 0);
    else if (id === 'duck' || id === 'crab' || id === 'fish' || id === 'bee') { x.scale(1.6, 1.6); part(x, p, T, 0, 0); }
    else part(x, p, T, 1, Object.keys(PARTS).indexOf(id));
    return c;
  };
  function add(id, x = 279, y = 330) {
    if (draft.parts.length >= 44) { toast('The table is full to the edges.'); return; }
    if (['duck', 'crab', 'fish', 'bee'].includes(id) && draft.parts.filter((p) => ['duck', 'crab', 'fish', 'bee'].includes(p.k)).length >= 6) return toast('Six moving critters is quite a crowd.');
    mark(); let n = 0; while (draft.parts.some((p) => Math.hypot(p.x - x, p.y - y) < 40) && n++ < 30) { x = rnd(100, 460); y = rnd(150, 640); }
    x = clamp(x, AREA[0], AREA[2]); y = clamp(y, AREA[1], AREA[3]);
    const p = { k: id, x, y, a: 0, f: 1 };
    if (PARTS[id].d) { p.x2 = clamp(x + (id === 'ramp' ? 120 : 150) * (x > 300 ? -1 : 1), AREA[0], AREA[2]); p.y2 = clamp(y - (id === 'ramp' ? 260 : 0), AREA[1], AREA[3]); }
    draft.parts.push(p); sel = p; sfx('pop'); tools(); store();
  }
  const bitBtns = Object.keys(PARTS).map((id) => {
    const b = h('button', { class: 'bit', type: 'button', 'data-cat': PARTS[id].cat, onclick: () => { if (!b.dragged) add(id); b.dragged = false; } }, small(id), PARTS[id].n);
    b.addEventListener('pointerdown', (e) => { const x0 = e.clientX, y0 = e.clientY; let img = null; b.dragged = false; const mv = (q) => { if (!img && Math.hypot(q.clientX - x0, q.clientY - y0) > 14) { img = small(id); img.className = 'carry'; document.body.append(img); b.dragged = true; } if (img) { img.style.left = `${q.clientX}px`; img.style.top = `${q.clientY}px`; } }, end = (q) => { for (const [n, f] of [['pointermove', mv], ['pointerup', end], ['pointercancel', end]]) removeEventListener(n, f); if (!img) return; img.remove(); const r = s.canvas.getBoundingClientRect(), x = (q.clientX - r.left - ox) / k, y = (q.clientY - r.top - oy) / k; if (q.type === 'pointerup' && x > 0 && x < W && y > 0 && y < H) add(id, x, y); setTimeout(() => { b.dragged = false; }); }; addEventListener('pointermove', mv); addEventListener('pointerup', end); addEventListener('pointercancel', end); });
    return b;
  });
  function showCat(id) {
    cat = id;
    cats.replaceChildren(...CATS.map(([cid, label]) => h('button', { type: 'button', 'aria-pressed': String(cid === cat), onclick: () => { sfx('click-switch'); showCat(cid); } }, label)));
    bits.replaceChildren(...bitBtns.filter((b) => cat === 'all' || b.dataset.cat === cat));
    bits.scrollTop = 0; bits.scrollLeft = 0;
  }
  showCat('all');
  const view = h('div', { class: 'full' }, h('div', { class: 'side l' }, h('div', { class: 'glass', style: 'display:block' }, name, h('p', 'Tap a part to add it, then slide it about.')), skins(), button('All the tables', hall, { class: 'btn soft' })), h('div', { class: 'tray2' }, cats, bits, edit)); main.replaceChildren(view); tools();
  const ends = () => !sel ? [] : [...(PARTS[sel.k].d ? [['end', sel.x2, sel.y2]] : []), ...(PARTS[sel.k].turn ? [['turn', sel.x + Math.sin(sel.a) * (PARTS[sel.k].r + 26), sel.y - Math.cos(sel.a) * (PARTS[sel.k].r + 26)]] : [])], at = (e) => { const r = s.canvas.getBoundingClientRect(); return [(e.clientX - r.left - ox) / k, (e.clientY - r.top - oy) / k]; };
  s = stage(view, (c, w, hh, dt) => {
    t += dt; c.clearRect(0, 0, w, hh); c.save(); c.translate(ox, oy); c.scale(k, k); c.fillStyle = '#ffd66b'; c.beginPath(); c.roundRect(-11, -11, W + 22, H + 26, [218, 218, 18, 18]); c.fill(); drawTable(c, g, THEMES[draft.th], t, board);
    c.fillStyle = '#fff'; c.globalAlpha = .16; for (let y = AREA[1]; y <= AREA[3]; y += 40) for (let x = AREA[0] + 4; x <= AREA[2]; x += 40) { c.beginPath(); c.arc(x, y, 2.4, 0, 7); c.fill(); } c.globalAlpha = 1;
    if (sel) { c.strokeStyle = '#fff'; c.lineWidth = 4; c.setLineDash([12, 9]); c.lineDashOffset = -t * 26; const X = sel.x, r = PARTS[sel.k].r + 11; c.beginPath(); c.arc(X, sel.y, r, 0, 7); c.stroke(); for (const [n, x, y] of ends()) { c.beginPath(); c.moveTo(X, sel.y); c.lineTo(x, y); c.stroke(); } c.setLineDash([]); for (const [n, x, y] of ends()) { c.fillStyle = n === 'end' ? '#ffd23f' : '#fff'; c.beginPath(); c.arc(x, y, 19, 0, 7); c.fill(); c.strokeStyle = '#1d1350'; c.lineWidth = 4; c.beginPath(); if (n === 'turn') { c.arc(x, y, 8, -.5, 4.2); c.moveTo(x + 13, y - 11); c.lineTo(x + 7, y - 4); c.lineTo(x, y - 11); } else { c.moveTo(x - 9, y); c.lineTo(x + 9, y); c.moveTo(x, y - 9); c.lineTo(x, y + 9); } c.stroke(); } } c.restore();
  }, { resize: (w, hh) => { const wide = w >= 900, T0 = wide ? 14 : 10, B = wide ? 14 : 210; k = Math.min((hh - T0 - B) / H, (w - (wide ? 540 : 16)) / W); ox = (w - W * k) / 2; oy = T0 + (hh - T0 - B - H * k) / 2; repaint(); } });
  function repaint() { board = boardFor(draft.th, Math.min(2, k * Math.min(2, devicePixelRatio || 1))); }
  const cv = s.canvas, down = (e) => { if (grab) return; const [x, y] = at(e), R2 = 26 / k; const hd = ends().find(([, a, b]) => Math.hypot(a - x, b - y) < Math.max(24, R2 * .8)); if (hd) { mark(); grab = { n: hd[0], id: e.pointerId }; } else { const p = [...draft.parts].reverse().find((q) => Math.hypot(q.x - x, q.y - y) < Math.max(PARTS[q.k].r + 4, R2)), q = p ?? draft.parts.find((r) => r.x2 !== undefined && Math.hypot(r.x2 - x, r.y2 - y) < R2); if (sel !== (q ?? null)) { sel = q ?? null; tools(); } if (!q) return; mark(); sfx('piece-slide', { vol: .4 }); grab = p ? { n: 'move', id: e.pointerId, dx: p.x - x, dy: p.y - y } : { n: 'end', id: e.pointerId }; } cv.setPointerCapture(e.pointerId); e.preventDefault(); }, move = (e) => { if (!grab || grab.id !== e.pointerId) return; const [x, y] = at(e), X = clamp(x, AREA[0], AREA[2]), Y = clamp(y, AREA[1], AREA[3]); if (grab.n === 'end') { sel.x2 = X; sel.y2 = Y; } else if (grab.n === 'turn') { sel.a = Math.round(Math.atan2(x - sel.x, sel.y - y) / (Math.PI / 12)) * Math.PI / 12; } else { const nx = clamp(x + grab.dx, AREA[0], AREA[2]), ny = clamp(y + grab.dy, AREA[1], AREA[3]); if (sel.x2 !== undefined) { sel.x2 = clamp(sel.x2 + nx - sel.x, AREA[0], AREA[2]); sel.y2 = clamp(sel.y2 + ny - sel.y, AREA[1], AREA[3]); } sel.x = nx; sel.y = ny; } }, up = (e) => { if (grab?.id === e.pointerId) { grab = null; sfx('piece-place', { vol: .5 }); store(); } }; cv.addEventListener('pointerdown', down); cv.addEventListener('pointermove', move); cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  const keyed = (e) => { if (/^(INPUT|TEXTAREA)$/.test(e.target.tagName) || document.querySelector('dialog[open]')) return; const d = { ArrowLeft: [-5, 0], ArrowRight: [5, 0], ArrowUp: [0, -5], ArrowDown: [0, 5] }[e.key]; if (d && sel) { e.preventDefault(); sel.x = clamp(sel.x + d[0], AREA[0], AREA[2]); sel.y = clamp(sel.y + d[1], AREA[1], AREA[3]); store(); } else if (/^(Delete|Backspace)$/.test(e.key)) bin(); else if (e.key.toLowerCase() === 'r' && sel && PARTS[sel.k].turn) change((p) => { p.a += Math.PI / 12; }); }; addEventListener('keydown', keyed); leave = () => { s.running = false; removeEventListener('keydown', keyed); leave = () => {}; };
}
const link = /^#open\/(\d+)/.exec(location.hash); if (link) openMade(link[1]); else hall();
