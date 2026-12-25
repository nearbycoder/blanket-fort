import { h, $, ready, stage, drag, keys, button, save, sound, rnd, pick, shuffle, calm, clamp, modal } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks, picture, stamp, shape } from '/shared/scenery.js';
import { LOOKS, HELPERS, GNOMES, gnome } from './garden.js';
import { bunny } from '/shared/art.js';
const me = await ready; const who = picture(bunny(me?.bunny ?? { fluff: '#ffd6ea', ears: 'up' }), 160);
const DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0], ART = Object.fromEntries(Object.entries(HELPERS).map(([k, v]) => [k, picture(v.pic, 160)]));
const SNACK_NAME = { carrot: 'Carrots', gem: 'Crystals', sweet: 'Sweets', star: 'Stars', shell: 'Shells', teacup: 'Teacups', acorn: 'Acorns', blossom: 'Blossoms', cookie: 'Biscuits', mushroom: 'Mushrooms', honey: 'Honey', berry: 'Berries' };
const mates = new Set(await save.get('gnomes', []).catch(() => [])), beaten = new Set(await save.get('beaten', []).catch(() => [])), air = Array.from({ length: 34 }, () => [Math.random(), Math.random(), rnd(.5, 1.3), rnd(0, 6)]);
let things = [], gn = null, gnPic = null, bright = 0, boots = 0, hopping = false, high = false, spot = 0, fast = 0, dawn = 0, gnomeSpot = 0, buzz = 0, crumbWay = [], crumbT = 0, popped = false, noteT = 0, said = new Set();
let level = await save.get('level', 1), n = 9, m = 9, walls, at, to, k = 1, face = 1, carrots, got, trail, help = 0, way = [], S, t = 0, won = 0, look = LOOKS[0], steps = 0, cam = { x: 0, y: 0 }, snail, dark = true, want = -1, hop = 0; const fx = sparks();
const id = (x, y) => y * n + x, openTo = (i, d) => walls[i] & (1 << d), nb = (i, d) => i + DX[d] + DY[d] * n;
function route(a, b) { const from = new Map([[a, -1]]), q = [a]; while (q.length) { const i = q.shift(); if (i === b) break; for (let d = 0; d < 4; d++) if (openTo(i, d) && !from.has(nb(i, d))) { from.set(nb(i, d), i); q.push(nb(i, d)); } } const r = []; for (let i = b; i !== -1 && i !== undefined; i = from.get(i)) r.unshift(i); return r; }

function carveWall(i, d) {
  const x = i % n + DX[d], y = (i / n | 0) + DY[d];
  if (x < 0 || y < 0 || x >= n || y >= m) return;
  const j = nb(i, d);
  walls[i] |= 1 << d;
  walls[j] |= 1 << ((d + 2) % 4);
}

function grow() {
  const wide = S.w > S.h;
  const tier = ((level - 1) % 12) + 1;
  n = Math.min(28, 7 + tier * 2); m = Math.min(28, 6 + tier * 2);
  if (!wide) [n, m] = [m, n];
  look = LOOKS[(level - 1) % LOOKS.length];
  walls = Array(n * m).fill(0);
  const seen = new Set([0]), st = [0], mode = look.layout ?? 'classic';
  while (st.length) {
    const pickOld = mode === 'winding' ? .03 : mode === 'crossroads' ? .38 : mode === 'braided' ? .22 : .12;
    const i = Math.random() < pickOld ? st[Math.floor(Math.random() * st.length)] : st.at(-1);
    const x = i % n, y = Math.floor(i / n);
    let dirs = shuffle([0, 1, 2, 3]).filter((d) => { const X = x + DX[d], Y = y + DY[d]; return X >= 0 && Y >= 0 && X < n && Y < m && !seen.has(id(X, Y)); });
    if (!dirs.length) { st.splice(st.indexOf(i), 1); continue; }
    if (mode === 'spiral' && dirs.length > 1) {
      const cx = n / 2, cy = m / 2;
      dirs.sort((a, b) => Math.abs(Math.hypot(x + DX[a] - cx, y + DY[a] - cy) - Math.hypot(x - cx, y - cy)) - Math.abs(Math.hypot(x + DX[b] - cx, y + DY[b] - cy) - Math.hypot(x - cx, y - cy)));
    }
    const d = dirs[0], j = nb(i, d);
    walls[i] |= 1 << d; walls[j] |= 1 << ((d + 2) % 4); seen.add(j); st.push(j);
  }
  const extraRate = mode === 'braided' ? 10 : mode === 'crossroads' ? 14 : mode === 'winding' ? 32 : 22;
  for (let q = 0; q < n * m / extraRate; q++) {
    const x = Math.floor(rnd(1, n - 1)), y = Math.floor(rnd(1, m - 1)), d = Math.floor(rnd(0, 4));
    carveWall(id(x, y), d);
  }
  if (mode === 'rooms') {
    const glades = Math.max(1, Math.floor((n * m) / 70));
    for (let g = 0; g < glades; g++) {
      const rx = Math.floor(rnd(2, Math.max(3, n - 3))), ry = Math.floor(rnd(2, Math.max(3, m - 3)));
      carveWall(id(rx, ry), 1); carveWall(id(rx, ry), 2); carveWall(id(rx + 1, ry), 2); carveWall(id(rx, ry + 1), 1);
    }
  }
  at = to = 0; k = 1; got = 0; steps = 0; help = 0; way = []; won = 0; want = -1; trail = new Map();
  const ends = shuffle([...walls.keys()].filter((i) => i && i !== n * m - 1 && [1, 2, 4, 8].includes(walls[i])));
  carrots = new Set(ends.slice(0, Math.min(3 + tier, 14)));
  let i = 1; while (carrots.size < 3) carrots.add(i++ * 7 % (n * m - 2) + 1);
  bright = boots = spot = fast = dawn = gnomeSpot = buzz = crumbT = 0; crumbWay = []; hopping = popped = false; things = [];
  const free = shuffle([...walls.keys()].filter((i) => i > n && i !== n * m - 1 && !carrots.has(i)));
  const corner = ends.filter((i) => !carrots.has(i)).at(-1) ?? free.pop();
  const left = GNOMES.map((_, idx) => idx).filter((idx) => !mates.has(idx));
  gn = { who: pick(left.length ? left : [...GNOMES.keys()]), at: corner, got: false };
  gnPic = picture(gnome(GNOMES[gn.who]), 160);
  const ci = free.indexOf(corner); if (ci >= 0) free.splice(ci, 1);
  const may = Object.keys(HELPERS).filter((q) => HELPERS[q].from <= Math.max(level, 2));
  const some = shuffle(may).slice(0, 3 + (tier > 2 ? 1 : 0) + (tier > 5 ? 1 : 0));
  const fresh = may.find((q) => HELPERS[q].from === level && q !== 'owl');
  if (fresh && !some.includes(fresh)) some[0] = fresh;
  for (const q of some) {
    if (q === 'hill') {
      const e = free.filter((idx) => [1, 2, 4, 8].includes(walls[idx])), gap = (x, y) => Math.hypot(x % n - y % n, (x / n | 0) - (y / n | 0));
      if (e.length > 1) {
        const one = e[0], two = e.reduce((x, y) => (gap(y, one) > gap(x, one) ? y : x), e[1]);
        for (const idx of [one, two]) { things.push({ q, at: idx }); free.splice(free.indexOf(idx), 1); }
      }
      continue;
    }
    const far = free.filter((idx) => things.every((o) => Math.hypot(o.at % n - idx % n, (o.at / n | 0) - (idx / n | 0)) > 3));
    const one = far[0] ?? free[0];
    if (one !== undefined) { things.push({ q, at: one }); free.splice(free.indexOf(one), 1); }
  }
  boot(); snail = { at: Math.floor(n * m / 2), to: Math.floor(n * m / 2), k: 1, d: 0 }; say(); cam.x = cam.y = 0;
}

const snackLabel = () => SNACK_NAME[look.snack] ?? 'Carrots';
const say = () => { hud.replaceChildren(h('span', `Maze ${level}`, h('small', look.name)), h('span', `${snackLabel()} `, h('b', `${got} of ${got + carrots.size}`))); };
const note = (text) => { speech.textContent = text; speech.classList.remove('on'); void speech.offsetWidth; speech.classList.add('on'); clearTimeout(noteT); noteT = setTimeout(() => speech.classList.remove('on'), 4200); };
const boot = () => { jump.hidden = !boots; jump.textContent = hopping ? 'Now a hedge!' : `Hop (${boots})`; jump.setAttribute('aria-pressed', String(hopping)); };
const getSet = () => { if (!boots || won) return; hopping = !hopping; sfx(hopping ? 'boing' : 'pop'); boot(); };

function reach(a) { const far = new Map([[a, 0]]), q = [a]; while (q.length) { const i = q.shift(); for (let d = 0; d < 4; d++) if (openTo(i, d) && !far.has(nb(i, d))) { far.set(nb(i, d), far.get(i) + 1); q.push(nb(i, d)); } } return far; }
function munch(count = 1) {
  let did = false;
  for (let c = 0; c < count; c++) {
    const A = reach(at), B = reach(n * m - 1), now = A.get(n * m - 1);
    let best = null, most = 1;
    for (let i = 0; i < n * m; i++) for (const d of [1, 2]) {
      if (openTo(i, d) || (d === 1 && i % n === n - 1) || (d === 2 && i >= n * (m - 1))) continue;
      const j = nb(i, d), near = Math.hypot(i % n - at % n, (i / n | 0) - (at / n | 0));
      if (near > 4.5) continue;
      const saves = now - Math.min(A.get(i) + 1 + B.get(j), A.get(j) + 1 + B.get(i));
      if (saves > most) { most = saves; best = [i, d]; }
    }
    if (!best) break;
    did = true;
    const [i, d] = best, j = nb(i, d);
    walls[i] |= 1 << d; walls[j] |= 1 << ((d + 2) % 4);
    const [x1, y1] = put(i), [x2, y2] = put(j);
    for (let q = 0; q < 3; q++) setTimeout(() => { sfx('eat', { rate: .8 + q * .1 }); fx.burst((x1 + x2) / 2, (y1 + y2) / 2, { n: 14, colours: [look.top, look.hedge, look.dot] }); }, (c * 200) + q * 220);
  }
  if (did) { way = route(at, n * m - 1).slice(0, 8); help = 4; }
  return did;
}

function meet(o) {
  const [x, y] = put(o.at);
  if (o.q === 'hill') {
    if (popped) return;
    const b = things.find((p) => p.q === 'hill' && p !== o); if (!b) return;
    popped = true; at = to = b.at; want = -1; pull = null; sfx('dig');
    setTimeout(() => { sfx('bunny'); const [u, v] = put(at); fx.burst(u, v, { n: 24, colours: ['#8a5a34', '#6b4220', '#c98a52'] }); }, 260);
  } else {
    things.splice(things.indexOf(o), 1); fx.burst(x, y, { n: 22 });
    if (o.q === 'owl') { spot = 9; sfx('owl'); }
    if (o.q === 'fly') { bright += 1.5; sfx('twinkle'); }
    if (o.q === 'boots') { boots += 3; boot(); sfx('boing'); }
    if (o.q === 'goat' && !munch(1)) { sfx('eat'); note('The goat had already eaten.'); return; }
    if (o.q === 'fox') { fast = 10; sfx('power-up'); }
    if (o.q === 'butterfly') {
      const nearest = [...carrots].sort((a, b) => Math.hypot(a % n - at % n, (a / n | 0) - (at / n | 0)) - Math.hypot(b % n - at % n, (b / n | 0) - (at / n | 0)))[0];
      if (nearest !== undefined) { crumbWay = route(at, nearest); crumbT = 8; }
      sfx('sparkle');
    }
    if (o.q === 'hedgehog') { gnomeSpot = 12; sfx('squeak'); }
    if (o.q === 'frog') { boots += 2; boot(); sfx('frog'); }
    if (o.q === 'badger') { if (!munch(2)) sfx('dig'); }
    if (o.q === 'cat') { bright += 2.2; sfx('cat'); }
    if (o.q === 'squirrel') {
      let grabbed = 0;
      for (const cIdx of [...carrots]) {
        if (Math.hypot(cIdx % n - at % n, (cIdx / n | 0) - (at / n | 0)) <= 3.5) {
          carrots.delete(cIdx); got++; grabbed++;
          const [cx, cy] = put(cIdx); fx.burst(cx, cy, { n: 16, colours: ['#ff9a3a', '#ffe27a', '#fff'] });
        }
      }
      say(); sfx('star');
      if (!grabbed) { note('The squirrel checked nearby, but you already cleared the area!'); return; }
    }
    if (o.q === 'robin') { dawn = 9; sfx('bird'); }
    if (o.q === 'turtle') { way = route(at, n * m - 1); help = 9; sfx('chime'); }
    if (o.q === 'bee') { buzz = 11; sfx('bee'); }
  }
  if (!said.has(o.q) || o.q !== 'hill') note(HELPERS[o.q].say);
  said.add(o.q);
}

function walk(d) {
  if (won || k < 1) { want = d; return; }
  high = false;
  if (!openTo(at, d) && hopping) {
    const x = at % n + DX[d], y = (at / n | 0) + DY[d];
    if (x >= 0 && y >= 0 && x < n && y < m) { hopping = false; boots--; boot(); high = true; sfx('jump'); }
  }
  if (!high && !openTo(at, d)) { if (hop <= 0) { hop = .25; sfx('bump', { vol: .3 }); } return; }
  popped = false; to = nb(at, d); k = 0; if (DX[d]) face = DX[d]; steps++; trail.set(at, t);
  if (steps % 2) sfx('felt-step', { vol: .2, rate: rnd(.9, 1.15) });
}

function arrive() {
  at = to;
  if (carrots.delete(at)) { got++; say(); const [x, y] = put(at); fx.burst(x, y, { colours: ['#ff9a3a', '#8be07a', '#fff'], n: 20 }); sfx('eat'); sound.chime(got); }
  if (gn.at === at && !gn.got) {
    gn.got = true; const G = GNOMES[gn.who], fresh = !mates.has(gn.who); mates.add(gn.who); save.set('gnomes', [...mates]);
    const [x, y] = put(at); fx.burst(x, y, { n: 40, colours: [G.hat, G.coat, '#fff', '#ffe27a'] }); sound.good(); sfx('squeak');
    note(`${fresh ? 'You found' : 'It is'} ${G.name}! ${G.does}`); crew.textContent = `Gnomes ${mates.size}`;
  }
  const o = things.find((q) => q.at === at); if (o) meet(o);
  if (at === n * m - 1 && !won) {
    won = .01; beaten.add((level - 1) % LOOKS.length); save.set('beaten', [...beaten]); sound.win();
    const all = !carrots.size, sn = snackLabel().toLowerCase();
    setTimeout(() => {
      card.hidden = false;
      card.firstChild.replaceChildren(...[
        h('h1', 'You found the way out!'),
        h('p', all ? `And every single treasure in ${look.name}. The gardener is speechless.` : `There ${carrots.size === 1 ? 'is 1' : `are ${carrots.size}`} more ${sn} still in there, if you fancy going back.`),
        !gn.got && h('p', 'And somebody small in a pointy hat is still waiting to be found.'),
        h('div', { class: 'row', style: 'justify-content:center' },
          button('Next maze', () => { level = level >= LOOKS.length ? 1 : level + 1; save.set('level', level); card.hidden = true; grow(); }, { class: 'btn big' }),
          (!all || !gn.got) && button('Go back in', () => { card.hidden = true; won = 0; }, { class: 'btn soft' })),
      ].filter(Boolean));
    }, calm ? 100 : 1100);
  }
}

function drawSnack(c, x, y, i) {
  c.save(); c.translate(x, y + Math.sin(t * 3 + i) * 3); c.scale(C / 60, C / 60);
  const kind = look.snack;
  if (kind === 'carrot') {
    c.rotate(.5 + Math.sin(t * 2 + i) * .15);
    c.fillStyle = '#5fcf5a'; for (const q of [-.5, 0, .5]) { c.save(); c.rotate(q); c.beginPath(); c.ellipse(0, -19, 3, 9, 0, 0, 7); c.fill(); c.restore(); }
    c.fillStyle = '#ff8a2a'; c.beginPath(); c.moveTo(-8, -10); c.quadraticCurveTo(0, -15, 8, -10); c.quadraticCurveTo(6, 8, 0, 19); c.quadraticCurveTo(-6, 8, -8, -10); c.fill();
    c.strokeStyle = '#d9641a'; c.lineWidth = 2; c.beginPath(); c.moveTo(-5, -3); c.lineTo(0, -3); c.moveTo(1, 4); c.lineTo(5, 4); c.stroke();
  } else if (kind === 'gem') {
    c.fillStyle = '#7af0ff'; c.beginPath(); c.moveTo(0, -16); c.lineTo(13, -3); c.lineTo(0, 16); c.lineTo(-13, -3); c.closePath(); c.fill();
    c.fillStyle = '#ffffff80'; c.beginPath(); c.moveTo(0, -16); c.lineTo(6, -3); c.lineTo(0, 16); c.lineTo(-6, -3); c.closePath(); c.fill();
  } else if (kind === 'sweet') {
    c.rotate(Math.sin(t * 2 + i) * .15);
    c.fillStyle = '#ff6aa8'; c.beginPath(); c.moveTo(-18, -8); c.lineTo(-9, 0); c.lineTo(-18, 8); c.moveTo(18, -8); c.lineTo(9, 0); c.lineTo(18, 8); c.fill();
    c.fillStyle = '#ffe27a'; c.beginPath(); c.arc(0, 0, 10, 0, 7); c.fill();
    c.strokeStyle = '#ff6aa8'; c.lineWidth = 3; c.beginPath(); c.moveTo(-6, -6); c.lineTo(6, 6); c.stroke();
  } else if (kind === 'star') {
    c.fillStyle = '#ffe25a'; shape(c, 'star', 14); c.fillStyle = '#fff'; shape(c, 'dot', 4);
  } else if (kind === 'shell') {
    c.fillStyle = '#ffb8a0'; c.beginPath(); c.arc(0, 4, 14, Math.PI, 0); c.lineTo(0, 14); c.closePath(); c.fill();
    c.strokeStyle = '#fff9'; c.lineWidth = 2; for (const a of [-.6, 0, .6]) { c.beginPath(); c.moveTo(0, 12); c.lineTo(Math.sin(a) * 14, -8); c.stroke(); }
  } else if (kind === 'teacup') {
    c.fillStyle = '#fff'; c.beginPath(); c.arc(0, 0, 12, 0, Math.PI); c.closePath(); c.fill();
    c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.arc(12, 4, 5, -1.3, 1.3); c.stroke();
    c.fillStyle = '#ff8ab8'; c.fillRect(-10, 1, 20, 4);
  } else if (kind === 'acorn') {
    c.fillStyle = '#d89a4a'; c.beginPath(); c.ellipse(0, 5, 10, 12, 0, 0, 7); c.fill();
    c.fillStyle = '#7a4a24'; c.beginPath(); c.arc(0, -3, 12, Math.PI, 0); c.fill(); c.fillRect(-2, -18, 4, 6);
  } else if (kind === 'blossom') {
    c.fillStyle = '#ff8ac0'; for (let k = 0; k < 5; k++) { c.beginPath(); c.arc(Math.cos(k * 1.256) * 8, Math.sin(k * 1.256) * 8, 6.5, 0, 7); c.fill(); }
    c.fillStyle = '#ffe25a'; c.beginPath(); c.arc(0, 0, 5, 0, 7); c.fill();
  } else if (kind === 'cookie') {
    c.fillStyle = '#e0a254'; c.beginPath(); c.arc(0, 0, 13, 0, 7); c.fill();
    c.fillStyle = '#6a3a1e'; for (const [a, b] of [[-5, -4], [4, -5], [-3, 5], [5, 3]]) { c.beginPath(); c.arc(a, b, 2.3, 0, 7); c.fill(); }
  } else if (kind === 'mushroom') {
    c.fillStyle = '#fff4d8'; c.fillRect(-5, 2, 10, 13);
    c.fillStyle = '#e8454a'; c.beginPath(); c.arc(0, 2, 14, Math.PI, 0); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.arc(-5, -5, 3, 0, 7); c.arc(5, -4, 3.5, 0, 7); c.fill();
  } else if (kind === 'honey') {
    c.fillStyle = '#ffb82a'; c.beginPath(); c.arc(0, 4, 12, 0, 7); c.fill();
    c.fillStyle = '#fff2a0'; c.fillRect(-9, -11, 18, 6);
    c.fillStyle = '#ffd966'; c.beginPath(); c.arc(-3, 2, 3, 0, 7); c.fill();
  } else {
    c.fillStyle = '#c83a7a'; for (const [a, b] of [[-5, 2], [5, 2], [0, 8], [-4, -4], [4, -4]]) { c.beginPath(); c.arc(a, b, 5.5, 0, 7); c.fill(); }
    c.fillStyle = '#58c45f'; c.beginPath(); c.ellipse(0, -11, 7, 3, 0, 0, 7); c.fill();
  }
  c.restore();
}

const cell = () => Math.max(S.w < 600 ? 46 : 54, Math.min((S.w - 30) / n, (S.h - 172) / m, 92));
let C = 60, ox = 0, oy = 0; const put = (i) => [ox + (i % n + .5) * C, oy + (Math.floor(i / n) + .5) * C];
const main = $('#main'), view = h('div', { class: 'full' }), hud = h('div', { class: 'hud' }), card = h('div', { class: 'titlecard' }, h('div', { class: 'in' })), tools = h('div', { class: 'tools' }), speech = h('div', { class: 'speech', role: 'status' }), jump = button('Hop', () => getSet(), { class: 'btn', hidden: true }), crew = button(`Gnomes ${mates.size}`, () => shelf(), { class: 'btn soft' }); main.append(view);

function shelf() {
  sfx('open');
  modal(`Gnomes: ${mates.size} of ${GNOMES.length}`, h('p', mates.size ? 'One hides in every maze, always down a dead end.' : 'One hides in every maze, always down a dead end. Nobody has found any yet.'), h('div', { class: 'shelf' }, GNOMES.map((g, i) => h('div', { class: mates.has(i) ? '' : 'no' }, h('i', { svg: gnome(g) }), h('b', mates.has(i) ? g.name : '?'), mates.has(i) && h('small', g.does)))));
}
function gardens() {
  sfx('open');
  const d = modal(`Pick a garden (${beaten.size} of ${LOOKS.length} explored)`, h('p', 'Thirty-six themed hedge mazes, each with its own colours, layout, and hidden treats.'), h('div', { class: 'gardens' }, LOOKS.map((L_, i) => h('button', { type: 'button', class: (level - 1) % LOOKS.length === i ? 'on' : '', style: `background:linear-gradient(135deg,${L_.hedge},${L_.path})`, onclick: () => { d.close(); level = i + 1; save.set('level', level); card.hidden = true; grow(); sfx('shuffle'); } }, `${i + 1}. ${L_.name}`, h('small', `${beaten.has(i) ? '★ ' : ''}${SNACK_NAME[L_.snack] ?? 'Carrots'} · ${L_.layout}`)))));
}

S = stage(view, (c, w, hh, dt) => {
  t += dt; hop -= dt; if (fast > 0) fast -= dt; if (dawn > 0) dawn -= dt; if (gnomeSpot > 0) gnomeSpot -= dt; if (buzz > 0) buzz -= dt;
  const spd = fast > 0 ? 11.2 : 6.4;
  if (k < 1) { k = Math.min(1, k + dt * spd); if (k >= 1) arrive(); }
  if (k >= 1 && !won && card.hidden) { const d = keys.has('up') ? 0 : keys.has('right') ? 1 : keys.has('down') ? 2 : keys.has('left') ? 3 : pull ? toward() : want; want = -1; if (d >= 0) walk(d); }
  C = cell(); const [a, b] = [[at % n, Math.floor(at / n)], [to % n, Math.floor(to / n)]], bx = (a[0] + (b[0] - a[0]) * k + .5) * C, by = (a[1] + (b[1] - a[1]) * k + .5) * C, fitX = n * C < w - 20, fitY = m * C < hh - 150, tx = fitX ? (w - n * C) / 2 : clamp(w / 2 - bx, w - n * C - 20, 20), ty = fitY ? 74 + (hh - 156 - m * C) / 2 : clamp(hh * .46 - by, hh - m * C - (w < 600 ? 170 : 100), 80);
  if (!cam.x) cam = { x: tx, y: ty }; cam.x += (tx - cam.x) * Math.min(1, dt * 6); cam.y += (ty - cam.y) * Math.min(1, dt * 6); ox = cam.x; oy = cam.y; const X = ox + bx, Y = oy + by;
  c.fillStyle = look.path; c.fillRect(0, 0, w, hh); fx.before(c); const vis = (i) => { const [x, y] = put(i); return x > -C && y > -C && x < w + C && y < hh + C; };
  for (let i = 0; i < n * m; i++) { if (!vis(i)) continue; const [x, y] = put(i); if ((i * 7919) % 5 === 0) { c.fillStyle = '#ffffff12'; c.beginPath(); c.arc(x + (i * 31 % 20 - 10), y + (i * 17 % 20 - 10), 4, 0, 7); c.fill(); } const tr = trail.get(i); if (tr !== undefined) { c.fillStyle = '#ffd66b38'; c.beginPath(); c.arc(x, y, 5, 0, 7); c.fill(); } }
  if (help > 0) { help -= dt; way.forEach((i, j) => { const [x, y] = put(i), u = (t * 9 - j) % 12; c.fillStyle = u >= 0 && u < 3 ? '#fff' : '#ffd66b90'; c.beginPath(); c.arc(x, y, u >= 0 && u < 3 ? 8 : 5, 0, 7); c.fill(); }); }
  if (crumbT > 0) { crumbT -= dt; crumbWay.forEach((i, j) => { const [x, y] = put(i), u = (t * 8 - j) % 10; c.fillStyle = u >= 0 && u < 3 ? '#ff9ac8' : '#ffb8e080'; c.beginPath(); c.arc(x, y, u >= 0 && u < 3 ? 7 : 4, 0, 7); c.fill(); }); }
  { const [x, y] = put(n * m - 1), r = C * .36; c.save(); c.translate(x, y); c.shadowColor = '#ffe27a'; c.shadowBlur = 24; c.fillStyle = '#ffe27a'; c.beginPath(); c.moveTo(-r, r); c.lineTo(-r, -r * .2); c.arc(0, -r * .2, r, Math.PI, 0); c.lineTo(r, r); c.fill(); c.shadowBlur = 0; c.fillStyle = '#fff6d0'; for (let i = 0; i < 4; i++) { const u = (t * .5 + i / 4) % 1; c.globalAlpha = 1 - u; c.beginPath(); c.arc(Math.sin(i * 2 + t) * r * .6, r * (1 - u * 2), 3, 0, 7); c.fill(); } c.restore(); }
  for (const i of carrots) { if (!vis(i)) continue; const [x, y] = put(i); drawSnack(c, x, y, i); }
  if ((snail.k += dt * .55) >= 1) { snail.at = snail.to; const o = [0, 1, 2, 3].filter((d) => openTo(snail.at, d)), f = o.filter((d) => d !== (snail.d + 2) % 4); snail.d = pick(f.length ? f : o); snail.to = nb(snail.at, snail.d); snail.k = 0; }
  { const [x1, y1] = put(snail.at), [x2, y2] = put(snail.to), x = x1 + (x2 - x1) * snail.k, y = y1 + (y2 - y1) * snail.k + 8; c.save(); c.translate(x, y); c.scale(DX[snail.d] < 0 ? -1 : 1, 1); c.fillStyle = '#e8d6a8'; c.beginPath(); c.ellipse(2, 6, 18, 6, 0, 0, 7); c.fill(); c.fillRect(13, -10, 4, 14); c.fillStyle = '#b56ad8'; c.beginPath(); c.arc(-3, -4, 12, 0, 7); c.fill(); c.strokeStyle = '#fff9'; c.lineWidth = 2; c.beginPath(); for (let q = 0; q < 14; q++) c.lineTo(-3 + Math.cos(q * .7) * q * .75, -4 + Math.sin(q * .7) * q * .75); c.stroke(); c.fillStyle = '#1d2350'; c.beginPath(); c.arc(15, -11, 3, 0, 7); c.fill(); c.restore(); if (Math.hypot(x - X, y - Y) < C * .6 && help <= 0) { help = 4; way = route(at, n * m - 1).slice(0, 14); sfx('sparkle'); } }
  for (const o of things) { if (!vis(o.at)) continue; const [x, y] = put(o.at), z = C * (o.q === 'fly' ? .8 : .72); stamp(c, ART[o.q], x, y - (o.q === 'hill' ? 0 : Math.abs(Math.sin(t * 2.4 + o.at)) * 4), z, { rot: o.q === 'goat' || o.q === 'owl' ? Math.sin(t * 1.7) * .08 : 0 }); }
  if (!gn.got && vis(gn.at)) { const [x, y] = put(gn.at); stamp(c, gnPic, x, y, C * .74, { rot: Math.sin(t * 1.3) * .05 }); }
  const wallPath = (dy) => { c.beginPath(); for (let i = 0; i < n * m; i++) { if (!vis(i)) continue; const x = ox + i % n * C, y = oy + Math.floor(i / n) * C + dy; if (!(walls[i] & 1)) { c.moveTo(x, y); c.lineTo(x + C, y); } if (!(walls[i] & 8)) { c.moveTo(x, y); c.lineTo(x, y + C); } if (i % n === n - 1) { c.moveTo(x + C, y); c.lineTo(x + C, y + C); } if (i >= n * (m - 1)) { c.moveTo(x, y + C); c.lineTo(x + C, y + C); } } c.stroke(); };
  c.lineCap = c.lineJoin = 'round'; c.strokeStyle = '#0005'; c.lineWidth = C * .3; wallPath(C * .12); c.strokeStyle = look.hedge; c.lineWidth = C * .27; wallPath(0); c.strokeStyle = look.top; c.lineWidth = C * .13; wallPath(-C * .05); c.setLineDash([.1, C * .5]); c.strokeStyle = look.dot; c.lineWidth = C * .075; wallPath(-C * .04); c.setLineDash([]);
  for (let i = 0; i < n * m; i++) { if ((i * 7 + (i / n | 0) * 3) % 4 || !vis(i) || (walls[i] & 9) === 9) continue; c.save(); c.translate(ox + i % n * C, oy + Math.floor(i / n) * C - C * .06); c.rotate(Math.sin(i * 9) * .4); c.fillStyle = look.bits[i % look.bits.length]; shape(c, look.bit, C * .1); c.restore(); }
  const j = k < 1 ? Math.sin(k * Math.PI) * C * (high ? .8 : .26) : Math.abs(Math.sin(t * 2)) * 2; c.fillStyle = '#0005'; c.beginPath(); c.ellipse(X, Y + C * .24, C * .22, C * .08, 0, 0, 7); c.fill(); stamp(c, who, X + (hop > 0 ? Math.sin(hop * 60) * 3 : 0), Y - j - C * .06, C * .74, { sx: face }); fx.draw(c, dt);
  if (dark && !won && dawn <= 0) {
    const r = C * (3 + bright + Math.sin(t * 7) * .06 + (help > 0 ? 3 : 0)), g = c.createRadialGradient(X, Y, r * .25, X, Y, r * 1.5);
    g.addColorStop(0, look.glow ?? '#ffcf6a22'); g.addColorStop(.45, '#06101a55'); g.addColorStop(1, '#040a14ec');
    c.fillStyle = g; c.fillRect(0, 0, w, hh);
    for (const i of [n * m - 1, ...carrots]) { const [x, y] = put(i); if (Math.hypot(x - X, y - Y) > r && Math.sin(t * 2 + i) > .8) { c.fillStyle = i === n * m - 1 ? '#ffe27a' : '#ff9a3a'; c.beginPath(); c.arc(x, y, 3, 0, 7); c.fill(); } }
  }
  { const [q, col, vx, vy] = look.air; c.fillStyle = col; for (const [x, y, z, a] of calm ? air.slice(0, 8) : air) { c.save(); c.globalAlpha = .34 + .2 * Math.sin(t * 2 + a); c.translate((((x * w + t * vx * z * 2 + Math.sin(t + a) * 14) % w) + w) % w, (((y * hh + t * vy * z) % hh) + hh) % hh); c.rotate(Math.sin(t + a)); shape(c, q, (q === 'dot' ? 2.6 : 5) * z); c.restore(); } }
  const beacon = (idx, col, alpha) => { const [x, y] = put(idx), X1 = clamp(x, 26, w - 26), Y1 = clamp(y, 74, hh - 130); c.globalAlpha = alpha; c.strokeStyle = col; c.lineWidth = 4; c.beginPath(); c.arc(X1, Y1, C * .34 + Math.sin(t * 6) * 4, 0, 7); c.stroke(); if (X1 !== x || Y1 !== y) { c.save(); c.translate(X1, Y1); c.rotate(Math.atan2(y - Y1, x - X1)); c.fillStyle = col; c.beginPath(); c.moveTo(12, 0); c.lineTo(-7, -9); c.lineTo(-7, 9); c.fill(); c.restore(); } c.globalAlpha = 1; };
  if (spot > 0) { spot -= dt; for (const i of carrots) beacon(i, '#ffb15a', Math.min(1, spot)); }
  if (gnomeSpot > 0 && !gn.got) beacon(gn.at, '#7af0ff', Math.min(1, gnomeSpot));
  if (buzz > 0) { for (const o of things) beacon(o.at, '#ffe27a', Math.min(1, buzz)); if (!gn.got) beacon(gn.at, '#ff9ac8', Math.min(1, buzz)); }
  fx.after(c);
});

addEventListener('press', (e) => { const d = ['up', 'right', 'down', 'left'].indexOf(e.detail); if (d >= 0 && card.hidden) want = d; });
let pull = null;
const toward = () => { const [x, y] = put(at), dx = pull[0] - x, dy = pull[1] - y; if (Math.hypot(dx, dy) < C * .5) return -1; const o = Math.abs(dx) > Math.abs(dy) ? [dx > 0 ? 1 : 3, dy > 0 ? 2 : 0] : [dy > 0 ? 2 : 0, dx > 0 ? 1 : 3]; return openTo(at, o[0]) || hopping ? o[0] : openTo(at, o[1]) && Math.min(Math.abs(dx), Math.abs(dy)) > C * .5 ? o[1] : -1; };
drag(S.canvas, { down: (x, y) => { pull = [x, y]; }, move: (x, y) => { pull = [x, y]; }, up: () => { setTimeout(() => { pull = null; }, 90); } });
const light = button('Turn the lights on', () => { dark = !dark; light.textContent = dark ? 'Turn the lights on' : 'Lantern only'; sfx('click-switch'); }, { class: 'btn soft' });
tools.append(jump, light, crew, button('Gardens', () => gardens(), { class: 'btn soft' }), button('Which way?', () => { way = route(at, n * m - 1).slice(0, 22); help = 5; sfx('sparkle'); }, { class: 'btn soft' }), button('New maze', () => { grow(); sfx('shuffle'); }, { class: 'btn soft' }), button('Prev', () => { level = Math.max(1, level - 1); save.set('level', level); grow(); }, { class: 'btn soft' }), button('Next', () => { level = Math.min(LOOKS.length, level + 1); save.set('level', level); grow(); }, { class: 'btn soft' }));
view.append(hud, speech, tools, card);
for (const el of [tools, card]) el.addEventListener('click', (e) => { if (e.detail) document.activeElement?.blur(); });
addEventListener('keydown', (e) => { if (e.key === ' ' && card.hidden && !document.querySelector('dialog[open]') && document.activeElement?.tagName !== 'BUTTON') { e.preventDefault(); getSet(); } });
grow();
card.firstChild.append(h('h1', 'The Hedge Maze'), h('p', 'Find the glowing door across thirty-six magical gardens. Pick up hidden treats on the way — hold your finger where you want to go, or use the arrow keys.'), h('p', 'Fifteen friendly creatures live in the hedges to lend a paw, and seventy-two gnomes are hiding down the dead ends.'), h('div', { class: 'row', style: 'justify-content:center' }, button('In we go', () => { card.hidden = true; sound.good(); }, { class: 'btn big' })));
