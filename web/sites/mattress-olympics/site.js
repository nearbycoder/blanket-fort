import { h, $, ready, stage, button, save, sound, score, toast, rnd, pick, clamp, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { EVENTS, CUPS, JUDGE_MAP, POSES, POSE_LABELS, medal, MEDALS } from './sport.js';
import { OUTFITS, QUILTS, P, box, gym, judge, biscuit } from './art.js';
import { ROOMS, PREVIEWS, shade } from './rooms.js';

const me = await ready, fluff = me?.bunny?.fluff ?? '#ffd6ea', DT = 1 / 120;
const EVENT_MAP = Object.fromEntries(EVENTS.map((ev) => [ev.id, ev]));

let got = await save.get('got', {});
let best = await save.get('best', {});
let set = { easy: true, wear: 'stripes', quilt: 'rose', tab: 'all', ...(await save.get('set', {})) };
let mode = 'gym', S, t = 0, acc = 0, e = EVENTS[0].make(true), E = EVENTS[0], fest = null;
let L = [...P.stand], face = '', faceT = 0, cam = { x: 0, y: 0, z: 1 }, press = new Map();
let puffs = [], endT = 0, hits = [0, 0], joy = 0, say0 = 0;

const fx = sparks();
const biscuits = () => Object.values(got).reduce((a, b) => a + b, 0);
const can = (o) => (OUTFITS[o]?.[1] ?? 0) <= biscuits();
const keepSet = () => save.set('set', set);
if (!OUTFITS[set.wear] || !can(set.wear)) set.wear = 'stripes';
if (!QUILTS[set.quilt]) set.quilt = 'rose';

const roomCtx = {
  wiggle: 0, laneX: 200, laneY: 0,
};

// ---------- in and out
function begin(ev) {
  E = ev; e = ev.make(set.easy); mode = 'play';
  gymEl.hidden = panel.hidden = true; top.hidden = say.hidden = false;
  endT = 0; acc = 0; puffs = []; L = [...P.stand]; face = ''; press.clear();
  cam = { x: 0, y: 0, z: 0 }; joy = 0;
  tell(ev.say);
  moves.hidden = ev.id !== 'bounce' && ev.id !== 'dive';
  lastTag = ''; tags();
  sfx('drum-roll', { vol: .5 });
}

function tell(s, n = 6) {
  say.replaceChildren(s ? h('span', s) : '');
  say0 = t + n;
}

let lastTag = '';
function tags() {
  let A;
  if (E.id === 'bounce') A = [[Math.max(0, e.left), e.left === 1 ? 'bounce left' : 'bounces left'], [(e.best / 45).toFixed(1), 'pillows high']];
  else if (E.id === 'longjump') A = [[`Go ${e.go}`, 'of 3'], ...(e.jumps.length ? [[Math.max(...e.jumps).toFixed(1), 'slippers']] : [])];
  else if (E.id === 'vault') A = [[`Vault ${e.go}`, 'of 3'], [e.clears, 'cleared']];
  else if (E.id === 'dive') A = [[`Dive ${e.go}`, 'of 3'], [e.flips, 'flips'], [e.poses.length, 'poses']];
  else if (E.id === 'skating') A = [[e.run, 'in a row'], [e.great + e.fine, `of ${e.notes.length}`]];
  else if (E.id === 'balance') A = [[`${Math.round(e.dist)}%`, 'across'], [e.stack, 'cushions']];
  else if (E.id === 'hurdles') A = [[e.cleared, 'of 12 hurdles'], [e.streak, 'streak']];
  else if (E.id === 'curling') A = [[`Pillow ${e.go}`, 'of 4'], [e.bullseyes, 'bullseyes']];
  else if (E.id === 'glide') A = [[e.got, 'of 12 buttons'], [Math.max(0, e.h / 45).toFixed(0), 'pillows up']];
  else if (E.id === 'shotput') A = [[`Throw ${e.go}`, 'of 3'], ...(e.throws.length ? [[Math.max(...e.throws).toFixed(1), 'slippers']] : [])];
  else if (E.id === 'tower') A = [[Math.max(0, e.left), 'pillows left'], [e.stacked, 'stacked']];
  else A = [[`${Math.ceil(e.left)}s`, 'left'], [e.bounced, 'bounced'], [e.baskets, 'baskets']];

  const k = JSON.stringify(A);
  if (k === lastTag) return;
  lastTag = k;
  tagEl.replaceChildren(...A.map(([a, b]) => h('span', h('b', String(a)), b)));
}

const look = (f, n = .8) => { face = f; faceT = n; };
function feathers(x, y, n) {
  if (calm) n = Math.min(n, 8);
  for (let i = 0; i < n && puffs.length < 160; i++) {
    puffs.push({ x, y, vx: rnd(-260, 260), vy: rnd(-420, -80), a: rnd(0, 6), s: rnd(-4, 4), l: rnd(1.6, 3.4) });
  }
}

function lane(s) { return [(s === 'l' ? -1 : 1) * roomCtx.laneX, roomCtx.laneY]; }

function hear() {
  for (const [k, a, b] of e.news) {
    const id = E.id;
    if (k === 'up') { sfx('boing', { rate: .75 + a / 1100, vol: .8 }); }
    else if (k === 'beat') {
      sound.chime(Math.min(8, e.onBeat));
      fx.burst(0, 0, { n: 12, colours: ['#ffe27a', '#fff'], speed: 260 });
      fx.words(0, -110, pick(['Boing!', 'Up!', 'Yes!', 'Higher!']), '#fff', 24);
    } else if (k === 'pose') {
      sfx('camera', { vol: .6 });
      const idx = POSES.indexOf(a);
      const lbl = POSE_LABELS[idx] ?? a;
      fx.words(0, -e.h - 110, b ? pick(['Lovely!', 'What style!', `${lbl}!`, 'Ta-da!']) : lbl, b ? '#ffe27a' : '#fff', b ? 28 : 20);
      if (b) { sound.chime(7); joy = 1; fx.burst(0, -e.h - 40, { n: 14 }); }
    } else if (k === 'land' && id === 'bounce') {
      sfx('squish', { vol: .4 });
      if (a) { fx.words(0, -70, a > 1 ? `${a} somersaults!` : 'Somersault!', '#ffe27a', 30); sfx('sparkle'); joy = 1; }
      if (b === 2) { look('dizzy', 1.2); sfx('giggle'); feathers(0, -20, 30); fx.words(0, -60, pick(['Flump', 'Face first', 'Hello, duvet']), '#fff', 28); }
      else if (b) { look('wow'); fx.words(0, -50, 'Bottom bounce', '#fff', 22); }
      else look('happy', .5);
    } else if (k === 'step') {
      sfx('felt-step', { vol: .6, rate: rnd(.9, 1.2) });
    } else if (k === 'jump') {
      sfx('jump'); sfx('whoosh', { vol: .5 });
      if (id === 'longjump') {
        fx.words(e.x, -120, !b ? 'Oops, the edge' : a > .8 ? 'Perfect!' : a > .4 ? 'Good jump' : 'A bit early', '#e0305c', 28);
        if (a > .8) sound.chime(8);
        look(b ? 'happy' : 'wow', 1.5);
      } else if (id === 'dive') {
        sfx('dive', { vol: .5 });
        fx.words(16, -e.h - 90, a > .8 ? 'Sky high!' : 'Off we go!', '#ffe27a', 26);
        look('happy', 1);
      } else if (id === 'hurdles') {
        if (a) { sound.chime(7); fx.words(e.x, -85, 'Clean leap!', '#ffe27a', 24); }
        look('happy', .5);
      }
    } else if (k === 'flap') {
      sfx('flipper', { vol: .3, rate: 1.4 });
    } else if (k === 'flump') {
      sfx('squish'); sfx('explode-soft', { vol: .5 }); fx.shake(7);
      const fxX = id === 'shotput' ? e.px : e.x;
      feathers(fxX, -30, 55); look('happy', 2);
      if (a > 2) sound.good();
      fx.words(fxX, -140, a < .5 ? 'Down the gap' : `${a.toFixed(1)} slippers`, '#ffe27a', 32);
      if (a > 12) joy = 2;
    } else if (k === 'again') {
      if (id === 'longjump') tell(`Go ${e.go}. Tap the left to run.`, 3);
      else if (id === 'vault') tell(`Vault ${e.go} — higher bunk! Tap left to sprint.`, 3);
      else if (id === 'dive') tell(`Dive ${e.go} — higher shelf! Tap to spring off.`, 3);
      else if (id === 'curling') tell(`Pillow ${e.go} of 4. Tap to launch!`, 3);
      else if (id === 'shotput') tell(`Throw ${e.go} of 3. Tap left and right to spin!`, 3);
    } else if (k === 'vault') {
      sfx('boing', { vol: .8 }); sfx('whoosh', { vol: .5 });
      fx.words(e.x, -110, a > .75 ? 'Super spring!' : 'Up and over!', '#ffe27a', 28);
      look('happy', 1);
    } else if (k === 'twist') {
      sfx('sparkle'); sound.chime(Math.min(8, 4 + a));
      fx.words(e.x, -e.h - 90, 'Fancy twist!', '#ffe27a', 24); joy = 1;
    } else if (k === 'clear') {
      sfx('star'); sound.chime(8);
      const cx = id === 'hurdles' ? a.x : e.x;
      fx.burst(cx, -e.h - 20, { n: 12, colours: ['#ffe27a', '#fff'], speed: 220 });
      fx.words(cx, -e.h - 90, id === 'vault' ? 'Cleared the bunk!' : pick(['Hop!', 'Zoom!', 'Clear!']), '#ffe27a', 26);
      joy = 1; look('happy', .7);
    } else if (k === 'land' && id === 'vault') {
      sfx('squish'); feathers(e.x, -10, 35);
      if (a) { sound.good(); joy = 1.5; }
    } else if (k === 'splash') {
      sfx('splash', { vol: .6 }); sfx('squish', { vol: .6 }); fx.shake(a === 0 ? 8 : 3);
      feathers(16, 10, a === 0 ? 55 : a === 1 ? 24 : 10);
      const msg = a === 2 ? 'Zero-Feather Entry!' : a === 1 ? 'Fluffy Entry!' : 'Giant Belly Flop!';
      fx.words(16, -90, b > 0 ? `${msg} (${b} flip${b > 1 ? 's' : ''})` : msg, a === 2 ? '#ffe27a' : '#fff', 28);
      if (a === 2) { sound.good(); sfx('sparkle'); joy = 2; look('happy', 1.8); }
      else look(a === 0 ? 'dizzy' : 'wow', 1.2);
    } else if (k === 'tock') {
      sfx('clock-tick', { vol: .25, rate: a % 4 ? 1 : 1.4 });
    } else if (k === 'hit') {
      sound.chime(a.n); sfx('slide-ice', { vol: .18, rate: 1.3 });
      hits[a.side === 'l' ? 0 : a.side === 'r' ? 1 : e.foot < 0 ? 0 : 1] = 1;
      const [x, y] = lane(a.side === 'b' ? (e.foot < 0 ? 'l' : 'r') : a.side);
      fx.burst(x, y, { n: b > 1 ? 14 : 6, speed: 220 });
      fx.words(x, y - 50, b > 1 ? pick(['Lovely', 'Smooth', 'Swish']) : 'Nice', b > 1 ? '#ffe27a' : '#fff', 22);
      if (e.twirl === 1) { sfx('sparkle'); joy = 1; }
      look('happy', .7);
    } else if (k === 'miss') {
      look('wow', .5); sfx('squeak', { vol: .4 });
    } else if (k === 'slip') {
      sfx('felt-step', { vol: .3 });
    } else if (k === 'star') {
      sfx('twinkle'); sound.chime(Math.min(8, b));
      fx.burst(-240 + (e.dist / 100) * 480, -40, { n: 12, colours: ['#ffe27a', '#fff'], speed: 200 });
      fx.words(-240 + (e.dist / 100) * 480, -90, `+1 Cushion!`, '#ffe27a', 24);
      joy = 1; look('happy', .7);
    } else if (k === 'wobble') {
      sfx('giggle'); sfx('squish', { vol: .4 }); look('dizzy', .9);
      feathers(-240 + (e.dist / 100) * 480, 40, 20);
      fx.words(-240 + (e.dist / 100) * 480, -20, 'Whoa! Steady!', '#fff', 26);
    } else if (k === 'finish') {
      sfx('applause', { vol: .6 }); sound.good(); joy = 2; look('happy', 2);
      fx.words(id === 'hurdles' ? e.x : 0, -100, 'Finish!', '#ffe27a', 34);
    } else if (k === 'slide') {
      sfx('piece-slide', { vol: .7 });
    } else if (k === 'sweep') {
      sfx('brush-dust', { vol: .35, rate: rnd(.95, 1.2) });
      if (e.cur) fx.burst(e.cur.x, -e.cur.y - 38, { n: 4, colours: ['#fff', '#ffe27a'], speed: 120 });
    } else if (k === 'bump') {
      sfx('bump', { vol: .5 });
    } else if (k === 'ring') {
      const msg = a < 46 ? 'Bullseye!' : a < 110 ? 'Cosy ring!' : a < 165 ? 'On the rug!' : 'Off the rug!';
      if (a < 46) { sound.good(); sfx('sparkle'); joy = 2; } else if (a < 165) sound.chime(5); else sfx('squeak');
      fx.words(b.x, -b.y - 50, msg, a < 46 ? '#ffe27a' : '#fff', 28);
    } else if (k === 'open') {
      sfx('whoosh', { vol: .4, rate: .7 });
    } else if (k === 'button') {
      sound.chime(e.got % 9); fx.burst(a.x, -a.h, { n: 10, shapes: ['button', 'star'], speed: 190 });
    } else if (k === 'bonk') {
      sfx('bump'); look('dizzy', .8); fx.shake(5);
      const bx = id === 'glide' ? (a.now ?? 0) : id === 'hurdles' ? a.x : e.x;
      const by = id === 'glide' ? -a.h - 40 : -70;
      feathers(bx, by + 30, 18);
      fx.words(bx, by, pick(['Bonk!', 'Oof!', 'Pardon me!']), '#fff', 24);
    } else if (k === 'land' && id === 'glide') {
      sfx('land'); sfx('squish'); feathers(e.x, -10, a < 60 ? 40 : 10); look('happy', 3);
      fx.words(e.x, -130, a < 24 ? 'Right in the middle!' : a < 80 ? 'On the cushion' : 'On the rug', '#ffe27a', 30);
      if (a < 80) { sound.good(); joy = 2; }
    } else if (k === 'spin') {
      sfx('whoosh', { vol: .3, rate: .8 + a * .8 });
    } else if (k === 'aim') {
      sfx('pop', { vol: .6 }); tell('Tap now to launch the bolster!', 3);
    } else if (k === 'throw') {
      sfx('whoosh', { vol: .8 }); sfx('boing', { vol: .6 }); look('happy', 1.2);
    } else if (k === 'lantern') {
      sfx('twinkle'); sound.chime(Math.min(8, 3 + e.hits));
      fx.burst(a.x, -a.h, { n: 14, colours: ['#ffe27a', '#ff8eb0', '#fff'], speed: 240 });
      fx.words(a.x, -a.h - 40, 'Lantern Boost!', '#ffe27a', 24); joy = 1;
    } else if (k === 'bounce') {
      sfx('bounce', { vol: .6 }); feathers(a, -10, 18);
    } else if (k === 'drop') {
      sfx('whoosh', { vol: .45 });
    } else if (k === 'stack') {
      sfx('piece-place', { vol: .6 }); sfx('squish', { vol: .4 });
      const topY = -(e.blocks.length - 1) * 44 - 40;
      if (a === 2) {
        sound.chime(Math.min(8, 2 + e.streak)); sfx('sparkle', { vol: .5 });
        fx.burst(e.blocks.at(-1).x, topY, { n: 12, colours: ['#ffe27a', '#fff'], speed: 200 });
        fx.words(e.blocks.at(-1).x, topY - 40, pick(['Plump!', 'Square!', 'Cosy!']), '#ffe27a', 26);
        joy = 1; look('happy', .8);
      } else {
        fx.words(e.blocks.at(-1).x, topY - 35, 'Wobbly!', '#fff', 22);
      }
    } else if (k === 'tumble') {
      sfx('giggle'); sfx('squish', { vol: .5 }); look('wow', .9);
      feathers(e.cur.x, -(e.blocks.length) * 44, 24);
      fx.words(0, -(e.blocks.length) * 44 - 40, 'Oops, pillow overboard!', '#fff', 24);
    } else if (k === 'catch') {
      sfx('boing', { vol: .6, rate: rnd(.95, 1.25) });
      sound.chime(Math.min(8, e.combo));
      fx.burst(a.x, -56, { n: 10, colours: ['#ffe27a', '#fff'], speed: 200 });
      if (a.kind === 'star') fx.words(a.x, -95, 'Dream Star!', '#ffe27a', 24);
      look('happy', .6);
    } else if (k === 'basket') {
      sfx('power-up', { vol: .6 }); sfx('star');
      fx.burst(e.basketX, -430, { n: 16, colours: ['#ffe27a', '#ff8eb0', '#fff'], speed: 240 });
      fx.words(e.basketX, -470, 'Moon Swish!', '#ffe27a', 28); joy = 1.5;
    } else if (k === 'alarm') {
      sfx('clock', { vol: .65 }); sfx('bell-bike', { vol: .4 }); fx.shake(6);
      look('dizzy', .9); fx.words(e.x, -95, 'Brrrriiiing!', '#ff8eb0', 26);
    } else if (k === 'end') {
      endT = .001; sfx('applause', { vol: .6 });
    }
  }
}

// ---------- drawing
const pose = (k, n = .3) => {
  const q = P[k] ?? P.stand;
  for (let i = 0; i < 6; i++) L[i] += (q[i] - L[i]) * n;
};
const person = (c, x, y, s = 1, o = {}) => {
  c.save(); c.translate(x, y); c.rotate(o.rot ?? 0); c.scale((o.sx ?? 1) * s, (o.sy ?? 1) * s);
  gym(c, L, { fluff, wear: set.wear, t, face, flap: o.flap ?? 0 });
  c.restore();
};
const fluffs = (c, dt) => {
  for (const p of puffs) {
    p.l -= dt; p.vy += (p.vy < 40 ? 620 : 0) * dt; p.vx *= 1 - 2 * dt;
    p.x += (p.vx + Math.sin(t * 3 + p.a) * 30) * dt; p.y += Math.min(p.vy, 60) * dt; p.a += p.s * dt;
    c.save(); c.translate(p.x, p.y); c.rotate(p.a); c.globalAlpha = clamp(p.l, 0, 1);
    c.fillStyle = '#fff'; c.beginPath(); c.ellipse(0, 0, 9, 3.6, 0, 0, 7); c.fill();
    c.strokeStyle = '#d4cce8'; c.lineWidth = 1; c.beginPath(); c.moveTo(-10, 0); c.lineTo(8, 0); c.stroke();
    c.restore();
  }
  puffs = puffs.filter((p) => p.l > 0);
};

function draw(c, w, hh, dt) {
  t += dt;
  if (mode === 'gym') { c.fillStyle = '#8a63d2'; c.fillRect(0, 0, w, hh); return; }
  if (mode === 'play') {
    acc += Math.min(dt, .05);
    while (acc >= DT) { acc -= DT; e.tick(DT); if (e.news.length) hear(); }
    if (endT) { endT += dt; if (endT > 1.3) judging(); }
    tags();
  }
  faceT -= dt; if (faceT < 0) face = '';
  if (say0 && t > say0) { tell(''); say0 = 0; }
  joy = Math.max(0, joy - dt);
  hits = hits.map((v) => Math.max(0, v - dt * 4));
  fx.before(c);
  Object.assign(roomCtx, { c, w, hh, dt, t, e, E, set, best, cam, L, face, joy, hits, press, puffs, fx, fluff, pose, person, fluffs });
  ROOMS[E.id](roomCtx);
  fx.after(c);
}

// ---------- the judges & ceremony
let toys = [];
function judging() {
  mode = 'judge'; endT = 0; top.hidden = say.hidden = moves.hidden = true; panel.hidden = false;
  const J = e.judge(), sum = J.reduce((a, b) => a + b, 0), m = medal(sum);
  const was = biscuits(), old = got[E.id] ?? 0;
  if (m > old) { got[E.id] = m; save.set('got', got); }
  if (E.id === 'bounce') best.high = Math.max(best.high ?? 0, e.best / 45);
  if (E.id === 'longjump' && e.jumps.length) best.jump = Math.max(best.jump ?? 0, ...e.jumps);
  best[E.id] = Math.max(best[E.id] ?? 0, sum);
  save.set('best', best);
  if (fest) fest.total += sum;
  const fresh = Object.keys(OUTFITS).filter((o) => OUTFITS[o][1] > was && can(o));
  const panelJudges = E.judges.map((id) => JUDGE_MAP[id]);
  toys = panelJudges.map((q, i) => ({ q, n: J[i], cv: h('canvas', { width: 480, height: 500 }), up: 0, in: false }));
  const total = h('div', { class: 'total' });
  const row = h('div', { class: 'row', style: 'justify-content:center;visibility:hidden' });
  const my = E;
  const bench = h('div', { class: 'bench' }, toys.map((k) => (
    k.el = h('div', { class: 'toy' }, k.cv, h('b', k.q.name), h('div', { class: 'q' }, pick(k.n >= 8 ? k.q.up : k.n >= 5 ? k.q.mid : k.q.low)))
  )));
  panel.replaceChildren(h('div', h('h1', E.name), bench, total, row));
  sfx('drum-roll');
  toys.forEach((k, i) => setTimeout(() => {
    if (mode !== 'judge' || E !== my) return;
    k.in = true; k.el.classList.add('in'); sfx('flip-card'); sound.chime(Math.round(k.n) - 1);
  }, 700 + i * (calm ? 500 : 850)));
  setTimeout(() => {
    if (mode !== 'judge' || E !== my) return;
    const cv = h('canvas', { width: 168, height: 168 }), c = cv.getContext('2d');
    c.scale(2, 2); c.translate(42, 40); biscuit(c, m, 34);
    total.replaceChildren(cv, h('div',
      `${sum} out of 30`,
      h('div', { style: 'font:700 1.05rem/1.3 var(--plain)' }, `${MEDALS[m]}. ${m > 2 ? 'The best biscuit there is.' : `${(m > 1 ? 25 : 17) - sum} more points for a ${MEDALS[m + 1]}.`}`),
      fresh.length > 0 && h('div', { style: 'font:700 1.05rem/1.3 var(--plain);color:#ffe27a' }, `New pyjamas: ${fresh.map((o) => OUTFITS[o][0]).join(', ')}`),
    ));
    if (m > 1) { sound.win(); sfx('applause'); } else sound.good();
    row.style.visibility = '';
    if (fest) {
      const nextIdx = fest.idx + 1;
      const more = nextIdx < fest.cup.ids.length;
      row.replaceChildren(button(
        more ? `Next (${nextIdx + 1}/${fest.cup.ids.length}): ${EVENT_MAP[fest.cup.ids[nextIdx]].name}` : 'To the ceremony',
        () => {
          if (more) { fest.idx = nextIdx; begin(EVENT_MAP[fest.cup.ids[nextIdx]]); }
          else ceremony();
        },
        { class: 'btn big' },
      ));
    } else {
      row.replaceChildren(
        button('Again', () => begin(E), { class: 'btn big' }),
        button('Back to the bedroom', bedroom, { class: 'btn soft' }),
      );
    }
  }, 900 + 3 * (calm ? 500 : 850));
}

async function ceremony() {
  mode = 'end';
  const cup = fest.cup, n = fest.total, saveKey = cup.id === 'all' ? 'all' : `cup_${cup.id}`;
  const top3 = n > (best[saveKey] ?? 0);
  const cv = h('canvas', { width: 800, height: 560, style: 'width:min(560px,96%);height:auto' });
  const was = biscuits();
  const ratio = n / cup.max;
  const m = ratio >= .82 ? 3 : ratio >= .56 ? 2 : 1;
  got[saveKey] = Math.max(got[saveKey] ?? 0, m); save.set('got', got);
  if (top3) { best[saveKey] = n; save.set('best', best); }
  toys = [{ podium: true, cv, m, jL: cup.id === 'air' ? 'boom' : cup.id === 'balance' ? 'barnaby' : 'ted', jR: cup.id === 'dream' ? 'pip' : cup.id === 'balance' ? 'biscuit' : 'olly' }];
  const fresh = Object.keys(OUTFITS).filter((o) => OUTFITS[o][1] > was && can(o));
  panel.replaceChildren(h('div',
    h('h1', `${cup.name} Ceremony`),
    cv,
    h('div', { class: 'total' }, h('div',
      `${n} out of ${cup.max}`,
      h('div', { style: 'font:700 1.05rem/1.3 var(--plain)' }, top3 ? 'Your best yet. Mind the crumbs.' : 'Please do not eat the medal until after the song.'),
      fresh.length > 0 && h('div', { style: 'font:700 1.05rem/1.3 var(--plain);color:#ffe27a' }, `New pyjamas: ${fresh.map((o) => OUTFITS[o][0]).join(', ')}`),
    )),
    h('div', { class: 'row', style: 'justify-content:center' }, button('Back to the bedroom', bedroom, { class: 'btn big' })),
  ));
  sfx('applause'); sound.win(); fest = null;
  score('mattress-olympics', Math.round(n));
}

setInterval(() => {
  if (document.hidden) return;
  if (mode === 'gym') { for (const [c, k] of pics) k(c); return; }
  if (mode !== 'judge' && mode !== 'end') return;
  for (const k of toys) {
    const c = k.cv.getContext('2d');
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, k.cv.width, k.cv.height);
    if (k.podium) {
      c.translate(400, 470);
      [[0, 150, '#ffd23a'], [-190, 96, '#dfe6f2'], [190, 66, '#e8a86a']].forEach(([x, y, f]) => {
        box(c, x - 90, -y, 180, y + 60, 14, f); box(c, x - 90, -y, 180, 18, 9, '#ffffff80');
      });
      c.save(); c.translate(-190, -110); c.scale(1.3, 1.3); judge(c, k.jL ?? 'ted', t, 1); c.restore();
      c.save(); c.translate(190, -92); c.scale(1.3, 1.3); judge(c, k.jR ?? 'olly', t, 1, 2); c.restore();
      pose('cheer', .2);
      person(c, 0, -245 - Math.abs(Math.sin(t * 5)) * 22, 1.8, { flap: .3 });
      c.save(); c.translate(0, -205 - Math.abs(Math.sin(t * 5)) * 22); biscuit(c, k.m, 25); c.restore();
      continue;
    }
    k.up += ((k.in ? 1 : 0) - k.up) * .2;
    c.translate(240, 440); c.scale(2.05, 2.05);
    judge(c, k.q.id, t, k.in && k.n >= 8 ? 1 : 0, k.n);
    if (k.up > .03) {
      const y = -128 - k.up * 38 + (k.q.id === 'olly' ? 26 : 0), s = Math.min(1, k.up * 1.2);
      c.save(); c.translate(0, y + 30 - (k.q.id === 'ted' ? 6 : 0)); c.scale(s, s); c.rotate(Math.sin(t * 2 + k.n) * .05);
      box(c, -36, -33, 72, 60, 12, '#2a235040'); box(c, -36, -37, 72, 60, 12, '#fff');
      c.fillStyle = '#ff4f7a'; c.font = '400 40px "Bagel Fat One"'; c.textAlign = 'center';
      c.fillText(String(k.n), 0, 8); c.restore();
    }
  }
}, 33);

// ---------- hands (pointer + touch + keyboard)
const main = $('#main'), view = h('div', { class: 'full' }), tagEl = h('div', { class: 'tags' });
const top = h('div', { class: 'top', hidden: true }, tagEl, button('Stop', () => { fest = null; bedroom(); }));
const say = h('div', { class: 'say', role: 'status' }), moves = h('div', { class: 'moves', hidden: true });
const panel = h('div', { class: 'panel', hidden: true }), gymEl = h('div', { class: 'gym' });
main.append(view); S = stage(view, draw); view.append(top, say, moves, panel, gymEl);

const mini = (k, z = 1, wear = set.wear) => {
  const cv = h('canvas', { width: 160, height: 160 }), c = cv.getContext('2d');
  c.translate(80, 92); c.scale(1.25 * z, 1.25 * z);
  gym(c, P[k] ?? P.stand, { fluff, wear, face: 'happy' });
  return cv;
};

const buildMoves = () => moves.replaceChildren(...POSES.map((k, i) => h('button', {
  type: 'button', class: 'move', title: `${POSE_LABELS[i]} (key ${i + 1})`,
  onpointerdown: (ev) => { ev.preventDefault(); if (mode === 'play') e.press(i); },
  onclick: (ev) => { if (ev.detail === 0 && mode === 'play') e.press(i); },
}, mini(k, .92), h('span', POSE_LABELS[i]))));

const at = (ev) => { const r = S.canvas.getBoundingClientRect(); return [ev.clientX - r.left, ev.clientY - r.top]; };
const side = (ev) => (at(ev)[0] < S.w / 2 ? 'left' : 'right');
const aim = (ev) => {
  if (E.id === 'glide' || E.id === 'catch' || E.id === 'balance') {
    const baseW = E.id === 'balance' ? 560 : E.id === 'catch' ? 620 : 660;
    const z = clamp(Math.min(S.w / baseW, S.h / 760), .55, 1.2);
    e.aim = (at(ev)[0] - S.w / 2) / z;
  }
};

S.canvas.addEventListener('pointerdown', (ev) => {
  if (mode !== 'play') return;
  ev.preventDefault(); S.canvas.setPointerCapture(ev.pointerId);
  const k = side(ev); press.set(ev.pointerId, k); aim(ev); e.press(k);
});
S.canvas.addEventListener('pointermove', (ev) => { if (press.has(ev.pointerId) && mode === 'play') aim(ev); });
for (const n of ['pointerup', 'pointercancel']) {
  S.canvas.addEventListener(n, (ev) => {
    if (!press.delete(ev.pointerId)) return;
    if ('aim' in e) e.aim = null;
    const k = [...press.values()].at(-1);
    if (!k) e.let();
  });
}

const KEY = {
  ArrowLeft: 'left', ArrowRight: 'right', a: 'left', A: 'left', d: 'right', D: 'right',
  ' ': 'space', ArrowUp: 'up', ArrowDown: 1,
  1: 0, 2: 1, 3: 2, 4: 3, 5: 4, 6: 5, 7: 6, 8: 7, 9: 8,
};
addEventListener('keydown', (ev) => {
  let k = KEY[ev.key];
  if (k === undefined || mode !== 'play' || (ev.target.closest?.('button') && ev.key === ' ')) return;
  ev.preventDefault(); if (ev.repeat) return;
  if (k === 'up') k = (E.id === 'hurdles' || E.id === 'longjump' || E.id === 'vault') ? 'right' : 0;
  else if (k === 'space') k = (E.id === 'longjump' || E.id === 'vault' || E.id === 'hurdles') ? 'right' : E.id === 'bounce' ? 2 : 'space';
  press.set('k' + ev.key, k); e.press(k);
});
addEventListener('keyup', (ev) => { if (press.delete('k' + ev.key) && !press.size) e.let(); });

// ---------- the bedroom
let pics = [];
function startCup(cup) {
  fest = { cup, idx: 0, total: 0 };
  begin(EVENT_MAP[cup.ids[0]]);
}

function bedroom() {
  mode = 'gym'; fest = null; gymEl.hidden = false; panel.hidden = top.hidden = say.hidden = moves.hidden = true;
  pics = []; buildMoves();
  const n = biscuits();
  const unlockedCount = Object.keys(OUTFITS).filter(can).length;
  const eventsWon = EVENTS.filter((ev) => got[ev.id]).length;
  const meCv = h('canvas', { class: 'me', width: 600, height: 420 });
  const demoPoses = ['stand', 'star', 'teapot', 'splits', 'hero', 'flamingo', 'crown', 'cheer', 'skl'];
  pics.push([meCv.getContext('2d'), (c) => {
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, 600, 420); c.translate(300, 265);
    const K = demoPoses[Math.floor(Math.abs(t) / 1.7) % demoPoses.length];
    pose(K, .15); shade(c, 0, 120, 68);
    person(c, 0, Math.sin(t * 3) * 4 - 8, 2.55, { flap: .1 });
  }]);

  const tile = (ev) => {
    const cv = h('canvas', { class: 'pic', width: 600, height: 300 });
    const k = PREVIEWS[ev.id];
    pics.push([cv.getContext('2d'), (c) => k(c, t, fluff, set)]);
    cv.style.objectFit = 'cover';
    const b = h('canvas', { class: 'bis', width: 128, height: 128 }), c = b.getContext('2d');
    c.translate(64, 60); if (got[ev.id]) biscuit(c, got[ev.id], 50);
    return h('button', { type: 'button', class: 'ev', onclick: () => begin(ev) },
      cv,
      h('h2', ev.name),
      h('p', best[ev.id] ? `Best: ${best[ev.id]} / 30` : ev.say),
      b,
    );
  };

  const tabDefs = [
    ['all', `All (${EVENTS.length})`],
    ['air', 'Air (4)'],
    ['balance', 'Balance (4)'],
    ['dream', 'Dream (4)'],
  ];
  const shownEvents = set.tab === 'all' ? EVENTS : EVENTS.filter((ev) => ev.cup === set.tab);
  const wholeCup = CUPS.find((c) => c.id === 'all');
  const wingCups = CUPS.filter((c) => c.id !== 'all');

  gymEl.replaceChildren(h('div',
    h('div', { class: 'hdr' },
      h('h1', 'Mattress Olympics'),
      h('div', { class: 'stats' }, `${n} biscuit${n === 1 ? '' : 's'} · ${eventsWon}/${EVENTS.length} events`),
    ),
    h('div', { class: 'robe' },
      meCv,
      h('div', { class: 'seg' }, [[true, 'Gentle'], [false, 'Bouncy']].map(([v, s]) => h('button', {
        type: 'button', 'aria-pressed': String(set.easy === v),
        onclick: () => { set.easy = v; keepSet(); sfx('tap'); bedroom(); },
      }, s))),
      h('div', { class: 'sec-hd' }, h('h2', 'Pyjamas'), h('span', `${unlockedCount}/${Object.keys(OUTFITS).length}`)),
      h('div', { class: 'wear' }, Object.entries(OUTFITS).map(([o, q]) => h('button', {
        type: 'button', 'aria-label': q[0], title: `${q[0]}${can(o) ? '' : ` (${q[1]} biscuits)`}`,
        class: can(o) ? '' : 'shut', 'aria-pressed': String(set.wear === o),
        onclick: () => {
          if (!can(o)) return toast(`${q[1] - n} more biscuit ${q[1] - n === 1 ? 'point' : 'points'} for ${q[0]}.`);
          set.wear = o; keepSet(); sfx('zip'); bedroom();
        },
      }, mini('stand', .9, o), !can(o) && h('em', String(q[1]))))),
      h('div', { class: 'sec-hd' }, h('h2', 'Bed Quilt'), h('span', QUILTS[set.quilt][0])),
      h('div', { class: 'quilts' }, Object.entries(QUILTS).map(([qk, qv]) => h('button', {
        type: 'button', 'aria-label': qv[0], title: qv[0], 'aria-pressed': String(set.quilt === qk),
        style: `background:linear-gradient(135deg,${qv[1]} 55%,${qv[2]} 55%)`,
        onclick: () => { set.quilt = qk; keepSet(); sfx('pop'); bedroom(); },
      }))),
    ),
    h('div', { class: 'evcol' },
      h('div', { class: 'cups' },
        h('button', { type: 'button', class: 'all', onclick: () => startCup(wholeCup) },
          'The Whole Mattress Olympics',
          h('small', best.all ? `All 12 events & ceremony · Best: ${best.all} / ${wholeCup.max}` : 'All 12 bedtime events, one after another, and then the grand ceremony!'),
        ),
        h('div', { class: 'cup-row' }, wingCups.map((cup) => {
          const bk = `cup_${cup.id}`;
          return h('button', { type: 'button', class: `cup c-${cup.id}`, onclick: () => startCup(cup) },
            h('strong', cup.short),
            h('small', best[bk] ? `Best ${best[bk]}/${cup.max}` : '4 events'),
          );
        })),
      ),
      h('div', { class: 'tabs', role: 'tablist', 'aria-label': 'Event wings' }, tabDefs.map(([id, label]) => h('button', {
        type: 'button', role: 'tab', 'aria-selected': String(set.tab === id),
        onclick: () => { set.tab = id; keepSet(); sfx('tap'); bedroom(); },
      }, label))),
      h('div', { class: 'evs' }, shownEvents.map(tile)),
    ),
  ));
}

bedroom();
