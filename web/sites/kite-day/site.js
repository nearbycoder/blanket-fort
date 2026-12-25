import { h, $, ready, stage, button, save, sound, score, toast, sure, keep, open as openMade, api, rnd, pick, clamp, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { DAYS, CHAPTERS, DASH, RAINBOW, HUES, TREATS, TREAT_SAY, SKY_BRUSHES, SKY_TRICKS, start, tick, flock, gust, trickDone, trickSay } from './wind.js';
import { INK, oval, poly, stroke, SHAPES, TAILS, FACES, PATS, COLS, LOOK, kite, tail, garment, cloud, treat, goose, swallow, butterfly, owl, rook, balloon, pinwheel, bubble, bell, plane, meteor, hotair, sunface, aurora, kid, holder, tree } from './art.js';

const me = await ready, fluff = me?.bunny?.fluff ?? '#ffd6ea', DT = 1 / 60;
const FREE = { name: 'Free Sky', look: 'noon', wide: 4000, items: [] };
const SMOKE_COLS = [
  '#ffffff', '#ff4f5e', '#ff7b54', '#ff9a3a', '#ffd23a', '#ffe87a', '#a8d850',
  '#5fce6a', '#2ea86e', '#38c0c8', '#4aa8ff', '#4a7ff0', '#5a5fd8', '#8060e0',
  '#a865e0', '#d070e8', '#ff8fc8', '#ff64a8', '#ffd8b8', '#c8f0d8', '#3a4a7a',
];

let got = await save.get('days', {});
let my = { shape: 'diamond', a: '#ff5a6e', b: '#ffd23a', pat: 'halves', face: 'smile', tail: 'bows', ...(await save.get('kite', {})) };
let best = await save.get('best', 0), easy = await save.get('easy', true);
let mode = 'home', S, t = 0, acc = 0, g = start(DAYS[0]), day = -1, chap = 0, kitTab = 'shape';
let cam = { x: 0, y: -400, z: 1 }, press = null, aimAt = null, line = [], tl = [], bitsOut = [];
let toldTrick = false, over = 0, ink = null, inkC = null, strokes = [], smoke = '#ffffff', brush = 'puff', wasOn = false;
let mine = {}, freeLook = 'noon', hurt = 0, slow = 0, bank = 0, openTray = null, stunt = [], stuntWait = 0;

const fx = sparks(), held = new Set();
const val = (v) => (v ?? []).length;
const stars = () => Object.values(got).reduce((a, b) => a + val(b), 0);
const chapStars = (ch) => { let s = 0; for (let i = ch.from; i < ch.to; i++) s += val(got[i]); return s; };
const CL = Array.from({ length: 16 }, (_, i) => ({ x: (i * 377) % 2600 - 1300, y: -300 - (i * 211) % 560, r: 34 + (i * 29) % 46, s: 5 + i % 4 * 4 }));
const SKYSTARS = Array.from({ length: 90 }, (_, i) => [(i * .618) % 1, (i * .382 + i * i * .013) % 1, .6 + i % 3 * .6]);

// ---------- going out
function setOff(D, i) {
  mode = D.dash ? 'dash' : D === FREE ? 'free' : 'day'; day = i;
  if (i >= 0) chap = Math.floor(i / 10);
  g = start(D, { easy });
  home.hidden = make.hidden = card.hidden = true;
  top.hidden = say.hidden = false;
  paintWrap.hidden = mode !== 'free';
  say.classList.toggle('up', mode === 'free');
  openTray = null; stunt = []; stuntWait = 0;
  over = 0; toldTrick = false; bitsOut = []; acc = 0; slow = 0; hurt = 0; aimAt = press = null;
  cam.x = 0; cam.y = -300;
  tell(D.say ?? 'Pick a colour, brush, or sky trick and draw on the sky.');
  line = Array.from({ length: 15 }, (_, k) => ({ x: 0, y: -28 - k * 14, px: 0, py: -28 - k * 14 }));
  tl = Array.from({ length: 13 }, (_, k) => ({ x: 0, y: -200 + k * 12, px: 0, py: -200 + k * 12 }));
  tags(); sfx('swoosh-in'); setTimeout(() => sfx('wind', { vol: .3 }), 300);
}

let hush = 0;
const tell = (s) => { say.replaceChildren(s ? h('span', s) : ''); hush = t + 6.5; };
let lastTag = '';
function tags() {
  const D = g.D; let L;
  if (mode === 'dash') {
    L = [[g.score ?? 0, 'points'], ['', '♥'.repeat(Math.max(0, g.lives)) + '♡'.repeat(3 - Math.max(0, g.lives))]];
  } else if (mode === 'day') {
    const tk = D.trick[0];
    const tProg = tk === 'loops' ? `${Math.min(g.loops, D.trick[1])}/${D.trick[1]}`
      : tk === 'figure8' ? `${(g.loopCW > 0 ? 1 : 0) + (g.loopCCW > 0 ? 1 : 0)}/2` : '';
    const tOn = trickDone(g) || (tk === 'clean' && !g.everStuck && g.count >= g.total) || (tk === 'nobump' && !g.grounded && g.count >= g.total);
    L = [
      [`${Math.min(g.count, g.total)}/${g.total}`, D.want, g.count >= g.total],
      ['', g.secret.got ? 'Gold feather found' : 'Find the gold feather', g.secret.got],
      [tProg, trickSay(D.trick), tOn],
    ];
  } else L = [];
  const key = JSON.stringify(L);
  if (key === lastTag) return;
  lastTag = key;
  tagEl.replaceChildren(...L.map(([n, s, on]) => h('span', { class: on ? 'on' : '' }, n !== '' && h('b', String(n)), s)));
}

function hear() {
  for (const [k, q, v] of g.news) {
    const x = q?.x ?? g.x, y = q?.y ?? g.y;
    if (k === 'star') {
      sound.chime(g.count % 9); fx.burst(x, y, { n: 12, colours: ['#ffe45a', '#fff'] });
    } else if (k === 'loop') {
      sfx('whoosh', { rate: 1.2 }); sound.chime(q % 8 + 2);
      fx.words(g.x, g.y - 60, pick(['Loop!', 'Round we go!', 'Wheee!', 'Loop the loop!']), '#fff', 22);
    } else if (k === 'fig8') {
      sfx('sparkle'); fx.words(g.x, g.y - 95, 'Figure of eight!', '#ffe45a', 22);
    } else if (k === 'high') {
      sfx('star'); fx.words(g.x, g.y + 40, 'Way up high!', '#ffe45a', 20);
    } else if (k === 'dive') {
      sfx('whoosh', { rate: 1.35 }); fx.words(g.x, g.y - 60, 'What a swoop!', '#ffe45a', 20);
    } else if (k === 'speed') {
      sfx('sparkle'); fx.words(g.x, g.y - 60, 'Zoom!', '#ffe45a', 20);
    } else if (k === 'hover') {
      sfx('twinkle'); fx.words(g.x, g.y - 60, 'Floating on air', '#ffe45a', 20);
    } else if (k === 'ground') {
      sfx('boing');
      fx.burst(g.x, -8, { n: 16, shapes: ['dot', 'heart'], colours: ['#fff', '#ffd23a', '#6cc25a'], speed: 260 });
      fx.words(g.x, -110, pick(['Boing', 'Hello, grass', 'Bump', 'Meant to do that']), '#fff', 20);
    } else if (k === 'cloud') {
      sfx('magic'); sound.chime(q.i % 9);
      fx.burst(x, y, { n: 26, shapes: ['cloud', 'dot'], colours: ['#fff', '#e8f6ff'], speed: 260, gravity: 20, size: 11 });
      bitsOut.push({ k: 'treat', i: q.i, x, y, vy: -120, t: 0 });
      fx.words(x, y - 90, TREAT_SAY[q.i % TREAT_SAY.length], '#fff', 22);
    } else if (k === 'ring') {
      sfx('sparkle'); sound.chime(q.i % 9); fx.burst(x, y, { n: 22, speed: 320 }); slow = calm ? 0 : .12;
    } else if (k === 'drop') {
      sound.chime(q.i); sfx('bubble'); fx.burst(x, y, { n: 18, shapes: ['dot'], colours: [RAINBOW[q.i], '#fff'] });
      tell(q.i < 6 ? `${HUES[q.i]}. Next is ${HUES[q.i + 1].toLowerCase()}.` : 'Violet. Look at that.');
    } else if (k === 'notyet') {
      sfx('squish', { vol: .5 }); fx.words(x, y - 40, `${HUES[g.next]} first`, '#fff', 18);
    } else if (k === 'bell') {
      sound.chime(q.i % 9); sfx('bell-bike', { vol: .42, rate: .85 + (q.i % 8) * .06 });
      fx.burst(x, y, { n: 18, colours: ['#ffe45a', '#fff6b0'] });
    } else if (k === 'notbell') {
      sfx('squish', { vol: .45 }); fx.words(x, y - 40, `Bell ${g.next + 1} first`, '#fff', 18);
    } else if (k === 'pinwheel') {
      sfx('chime'); sfx('whoosh', { vol: .45, rate: 1.35 });
      fx.burst(x, y, { n: 20, colours: ['#ff5a6e', '#ffd23a', '#4aa8ff', '#5fce6a'], speed: 280 });
      fx.words(x, y - 46, pick(['Whirrr!', 'Spinning!', 'Wheee!']), '#fff', 20);
    } else if (k === 'bubble') {
      sfx('bubbles'); sound.chime(g.count % 9);
      fx.burst(x, y, { n: 18, shapes: ['dot'], colours: ['#ffffff', '#c8f0ff', '#ffb8e8'], speed: 220, gravity: 20 });
      fx.words(x, y - 36, pick(['Pop!', 'Bloop!', 'Fizz!']), '#fff', 19);
    } else if (k === 'plane') {
      sfx('swoosh-in', { rate: 1.25 }); sound.chime(q.i % 8 + 1);
      fx.burst(x, y, { n: 16, colours: ['#fff', '#bfe8ff', '#ffd23a'] });
      fx.words(x, y - 42, pick(['Got it!', 'Air mail!', 'Zoom!']), '#fff', 20);
    } else if (k === 'meteor') {
      sfx('twinkle'); sound.chime(q.i % 8 + 1);
      fx.burst(x, y, { n: 24, colours: ['#ffe86a', '#ff9a5a', '#fff'], speed: 340 });
      fx.words(x, y - 42, pick(['Make a wish!', 'Caught a star!', 'Sparkle!']), '#ffe45a', 20);
    } else if (k === 'thermal') {
      sfx('wind', { vol: .25, rate: 1.3 }); fx.burst(x, y, { n: 10, shapes: ['dot'], colours: ['#ffffff90', '#e8f8ff'], gravity: -160, speed: 120 });
    } else if (k === 'bounce') {
      sfx('bounce'); fx.words(g.x, g.y - 50, pick(['Boing!', 'Pardon me!', 'Bouncy!']), '#fff', 20);
    } else if (k === 'lamp') {
      sfx('fire', { vol: .5 }); sound.chime(q.i % 8); fx.burst(x, y, { n: 18, colours: ['#ffe08a', '#ffb03a'], gravity: -60 });
    } else if (k === 'bobbin') {
      sfx('zip'); sound.good(); fx.words(x, y - 40, 'More string!', '#fff', 22); tell('More string. Up we go.');
    } else if (k === 'moon') {
      sfx('giggle'); fx.words(x, y + 150, 'Hee hee hee', '#fff3b8', 26); fx.burst(x, y, { n: 50, speed: 460, gravity: 60 });
    } else if (k === 'sun') {
      sfx('giggle'); sfx('sparkle'); fx.words(x, y + 155, 'Good morning!', '#ffe87a', 26); fx.burst(x, y, { n: 60, colours: ['#ffe45a', '#ff9a3a', '#fff'], speed: 480, gravity: 40 });
    } else if (k === 'hook') {
      sfx('stitch'); tell('Hooked. Now down to a little one.');
    } else if (k === 'home') {
      sfx('giggle'); sound.chime(g.count + 1); fx.burst(v, -70, { n: 20, shapes: ['heart', 'star'] });
      bitsOut.push({ k: 'joy', x: v, t: 0 });
      tell(pick(['Somebody is very pleased.', 'Safe and squeaky.', 'They had given up hope.']));
    } else if (k === 'stick') {
      sfx('squish'); fx.words(x, y - 30, pick(['Pants!', 'That is my towel', 'Oh, socks', 'Flump']), '#fff', 20);
      tell('Loop the loop to shake it off.');
    } else if (k === 'shake') {
      sfx('page'); fx.words(g.x, g.y - 90, 'All off', '#ffe45a', 20); tell('');
    } else if (k === 'honk') {
      const fk = g.D.flockKind ?? 'geese';
      const snd = fk === 'swallows' ? 'bird' : fk === 'butterflies' ? 'twinkle' : fk === 'owls' ? 'owl' : 'duck';
      const word = fk === 'swallows' ? 'Chirp' : fk === 'butterflies' ? 'Flutter' : fk === 'owls' ? 'Hoo' : 'Honk';
      sfx(calm ? 'pop' : snd, { vol: .45, rate: fk === 'geese' ? .8 : 1 });
      fx.words(x + rnd(-60, 60), y - 50, word, '#fff', 16);
    } else if (k === 'skim') {
      sfx('swoosh-in'); fx.words(g.x, -120, 'Mind the daisies', '#fff', 20);
    } else if (k === 'secret') {
      sfx('coin'); sound.good(); fx.burst(x, y, { n: 24, colours: ['#ffd23a', '#fff6b0'] });
      fx.words(x, y - 44, 'A gold feather!', '#ffe45a', 22);
    } else if (k === 'taut') {
      sfx('string-phone', { vol: .5 }); tell('That is all the string. Find a bobbin.');
    } else if (k === 'ouch') {
      sfx('bump'); fx.shake(9); hurt = 1;
      fx.burst(g.x, g.y, { n: 18, shapes: ['dot', 'star'], colours: ['#fff', '#6cc25a'] });
      fx.words(g.x, g.y - 50, pick(['Oof', 'Leaves!', 'Pardon', 'Caw']), '#fff', 22);
    } else if (k === 'ribbon') {
      sfx('power-up'); fx.words(x, y - 40, 'A spare ribbon', '#fff', 20);
    } else if (k === 'done') {
      over = .001;
      if (mode === 'day') { sfx('applause'); fx.burst(g.x, g.y, { n: 60, speed: 460 }); tell(''); }
      else sfx('lose-gently');
    }
  }
}

async function ending() {
  if (mode === 'dash') {
    const n = g.score, r = await score('kite-day', n), topRec = n > best;
    if (topRec) { best = n; save.set('best', n); }
    if (n > 150) sound.win();
    return show([
      h('h1', `${n}`),
      h('p', topRec || r?.best ? 'Further than you have ever been.' : pick(['The bunny would like a sit down.', 'Very windy. Very good.', 'Only a bit of twig in it.'])),
      h('p', `${g.metres} metres of hill, and your best is ${Math.max(best, n)}.`),
    ], [button('Again', () => setOff(DASH, -1), { class: 'btn big' })]);
  }
  const D = g.D, w = new Set(got[day] ?? []), before = stars();
  w.add('goal'); if (g.secret.got) w.add('feather'); if (trickDone(g)) w.add('trick');
  got[day] = [...w]; save.set('days', got); sound.win();
  const now = stars();
  const allUnlocks = [...Object.entries(SHAPES), ...Object.entries(TAILS), ...Object.entries(PATS), ...Object.entries(FACES)];
  const fresh = allUnlocks.filter(([, n]) => n > before && n <= now).length;
  const row = (on, s) => h('p', { style: `margin:4px 0;font-weight:700;opacity:${on ? 1 : .6}` },
    h('span', { style: `color:${on ? '#ffb400' : '#9aa6c8'};font:400 1.5rem/1 var(--puffy);margin-right:8px` }, on ? '★' : '☆'), s);
  show([
    h('h1', pick(['What a day', 'Lovely flying', 'Home for tea', 'Splendid breeze'])),
    row(true, D.want), row(w.has('feather'), 'The gold feather'), row(w.has('trick'), trickSay(D.trick)),
    fresh > 0 && h('p', `There ${fresh === 1 ? 'is a new bit' : `are ${fresh} new bits`} for your kite!`),
  ], [
    day + 1 < DAYS.length && button('Next day', () => setOff(DAYS[day + 1], day + 1), { class: 'btn big' }),
    w.size < 3 && button('Keep flying', () => { card.hidden = true; over = -1; }, { class: 'btn soft' }),
  ]);
}
function show(body, b) {
  card.hidden = false;
  card.firstChild.replaceChildren(...body.filter(Boolean), h('div', { class: 'row', style: 'justify-content:center' }, b.filter(Boolean), button('Home', goHome, { class: 'btn soft' })));
}

// ---------- every moment
const world = (x, y) => [(x - S.w / 2) / cam.z + cam.x, (y - S.h / 2) / cam.z + cam.y];
const hand = () => { const d = g.x >= g.walker ? 1 : -1, a = Math.atan2(g.y + 28, Math.abs(g.x - g.walker) + 1); return [g.walker + d * (8 + Math.cos(a) * 19), -28 + Math.sin(a) * 19, d, a]; };

function step(dt) {
  const kx = (held.has('right') ? 1 : 0) - (held.has('left') ? 1 : 0), ky = (held.has('down') ? 1 : 0) - (held.has('up') ? 1 : 0);
  if (press || kx || ky) stunt.length = 0;
  if (press) aimAt = [...world(press.x, press.y)];
  else if (kx || ky) aimAt = [g.x + kx * 260, g.y + ky * 260, 1];
  else if (mode === 'free' && stunt.length) {
    const pt = stunt[0];
    stuntWait += dt;
    if (Math.hypot(pt.x - g.x, pt.y - g.y) < 34 || stuntWait > 1.1) {
      stunt.shift(); stuntWait = 0;
      if (!stunt.length) { sfx('sparkle'); fx.burst(g.x, g.y, { n: 20, colours: ['#ffe45a', '#fff', smoke || '#fff'] }); }
    }
    aimAt = stunt.length ? [stunt[0].x, stunt[0].y, 1] : null;
  } else aimAt = null;
  g.aim = card.hidden ? aimAt : null;
  if (mode === 'dash') g.reach = clamp(S.w / 2 / cam.z - 60, 150, 460);
  acc += dt * (slow > 0 ? .4 : 1); slow -= dt;
  let n = 0;
  while (acc >= DT && n++ < 4) { acc -= DT; tick(g, DT); if (g.news.length) hear(); ropes(DT); if (mode === 'free') puff(); }
  if (n > 3) acc = 0;
  tags();
  if (hush && t > hush) { tell(''); hush = 0; }
  hurt = Math.max(0, hurt - dt);
  if (over > 0) { over += dt; if (over > (mode === 'day' ? 1.7 : 1.2)) { over = -1; ending(); } }
  else if (over < 0 && mode === 'day' && card.hidden && !toldTrick) {
    const w = new Set(got[day]), a = g.secret.got && !w.has('feather'), b = trickDone(g) && !w.has('trick');
    if (a || b) over = .001;
  }
}

function ropes(dt) {
  const [hx, hy] = hand(), nx = Math.cos(g.a), ny = Math.sin(g.a), N = line.length, seg = Math.hypot(g.x - hx, g.y - hy) * 1.02 / (N - 1), w = 14 + gust(g) * .4;
  for (const P of [line, tl]) for (const p of P) {
    const vx = (p.x - p.px) * .97, vy = (p.y - p.py) * .97;
    p.px = p.x; p.py = p.y;
    p.x += vx + Math.sin(g.t * 3 + p.y * .02) * w * dt * dt * 9;
    p.y += vy + (P === tl ? 330 : 190) * dt * dt;
  }
  for (let k = 0; k < 5; k++) {
    line[0].x = hx; line[0].y = hy; line[N - 1].x = g.x; line[N - 1].y = g.y;
    for (let i = 1; i < N; i++) link(line[i - 1], line[i], seg);
    tl[0].x = g.x - nx * 34; tl[0].y = g.y - ny * 34;
    for (let i = 1; i < tl.length; i++) link(tl[i - 1], tl[i], 12.5, i === 1);
  }
}
const link = (a, b, L, pin) => {
  const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, k = (d - L) / d;
  if (pin) { b.x -= dx * k; b.y -= dy * k; }
  else { a.x += dx * k / 2; a.y += dy * k / 2; b.x -= dx * k / 2; b.y -= dy * k / 2; }
};

function draw(c, w, hh, dt) {
  t += dt;
  const tall = hh > w * 1.2;
  if (mode === 'home') { home.hidden || idle(dt); } else step(dt);
  const D = g.D, L = LOOK[mode === 'free' ? freeLook : D.look] ?? LOOK.noon, floor = tall ? 170 : 96;
  cam.z = clamp(Math.min(w / 590, hh / 820), .55, 1.25) * (mode === 'free' ? fitZ : 1);
  const vh = hh / cam.z, lead = g.v * .32;
  const tx = mode === 'free' ? 0 : mode === 'dash' ? g.cam + 40 : mode === 'home' ? 0 : clamp(g.x + Math.cos(g.a) * lead, -D.wide / 2 + w / cam.z / 2 - 140, D.wide / 2 - w / cam.z / 2 + 140);
  const low = floor - vh / 2, ty = mode === 'free' || mode === 'home' ? low : Math.min(low, g.y + Math.sin(g.a) * lead * .7 + vh * .06);
  const q = 1 - Math.exp(-dt * 4);
  cam.x += ((D.wide < w / cam.z ? 0 : tx) - cam.x) * (mode === 'free' ? 1 : q);
  cam.y += (ty - cam.y) * (mode === 'free' ? 1 : q);

  const deep = clamp((-cam.y - 900) / 1700, 0, 1), G = c.createLinearGradient(0, 0, 0, hh);
  G.addColorStop(0, deep ? mix(L.top, '#0c1240', deep) : L.top);
  if (L.mid && !deep) G.addColorStop(.55, L.mid);
  G.addColorStop(1, deep ? mix(L.low, '#2a2f78', deep) : L.low);
  c.fillStyle = G; c.fillRect(0, 0, w, hh); fx.before(c);

  const nightish = L.night ? 1 : deep;
  if (nightish) for (const [a, b, r] of SKYSTARS) {
    c.globalAlpha = nightish * (.55 + .45 * Math.sin(t * 2 + a * 40));
    oval(c, a * w, b * hh * .8, r, r, '#fff');
  }
  c.globalAlpha = 1;
  if (L.aurora || D.weather === 'aurora') aurora(c, w, hh, t);

  const sy = hh * .2 - (cam.y - low) * cam.z * .14;
  c.globalAlpha = 1 - deep;
  if (L.night && !deep) {
    c.save(); c.translate(w * .8, sy);
    oval(c, 0, 0, 70, 70, '#fff3c812'); oval(c, 0, 0, 52, 52, '#fff3c818');
    c.rotate(-.5); c.fillStyle = '#fff3c8'; c.beginPath(); c.arc(0, 0, 36, -1.9, 1.9);
    c.quadraticCurveTo(26, 0, Math.cos(1.9) * 36, -Math.sin(1.9) * 36); c.fill(); c.restore();
  } else for (const [r, a] of [[78, '30'], [56, '55'], [38, '']]) oval(c, w * .8, sy, r, r, L.sun + a);
  c.globalAlpha = 1;

  const py = (y, f = 1) => (y - low - (cam.y - low) * f) * cam.z + hh / 2;
  const hills = (f, col, base, amp, wl) => {
    c.fillStyle = col; c.beginPath(); c.moveTo(-20, hh + 20);
    for (let x = -20; x <= w + 24; x += 22) {
      const X = (x - w / 2) / cam.z + cam.x * f;
      c.lineTo(x, py(base - Math.sin(X / wl) * amp - Math.sin(X / wl * 2.3 + 1) * amp * .4, .35 + f * .65));
    }
    c.lineTo(w + 20, hh + 20); c.fill();
  };

  for (const [i, k] of CL.entries()) {
    const f = .35 + i % 3 * .12, W2 = 2600, X = ((k.x + t * k.s - cam.x * f + 1300) % W2 + W2) % W2 - 1300, Y = py(k.y, .5), x = X * cam.z + w / 2;
    if (x > -130 && x < w + 130 && Y < hh && Y > -90) { c.globalAlpha = .62; cloud(c, x, Y, k.r * cam.z, L.cloud); }
  }
  c.globalAlpha = 1;
  if (D.items?.some((q2) => q2.k === 'drop')) bow(c, w, hh);

  hills(.3, L.far, -70, 46, 260); hills(.6, L.hill, -26, 24, 190);
  c.save(); c.translate(w / 2, hh / 2); c.scale(cam.z, cam.z); c.translate(-cam.x, -cam.y);
  const l = cam.x - w / 2 / cam.z - 80, r = cam.x + w / 2 / cam.z + 80, see = (x, m = 0) => x > l - m && x < r + m;
  scenery(c, l, r, L);

  c.fillStyle = L.near; c.fillRect(l, -3, r - l, 500);
  for (let x = Math.floor(l / 26) * 26; x < r; x += 26) {
    const s = Math.sin(x * 12.9) * 7, b = Math.sin(t * 2.2 + x * .02) * 5;
    poly(c, L.near, x - 6, 0, x + b + s * .4, -13 - s, x + 7, 0);
  }
  for (let x = Math.floor(l / 97) * 97; x < r; x += 97) {
    const y = 16 + Math.abs(Math.sin(x)) * 60;
    for (let k = 0; k < 5; k++) oval(c, x + Math.cos(k * 1.257) * 4.5, y + Math.sin(k * 1.257) * 4.5, 3, 3, ['#fff', '#ffd6e8', '#fff3a8'][Math.abs(x / 97) % 3]);
    oval(c, x, y, 2.6, 2.6, '#ffb03a');
  }

  const [, , dir, up] = hand(), run = clamp(Math.abs(g.x - g.walker) / 120, 0, 1);
  if (mode === 'free' && ink) { const k = 1 / cam.z; c.drawImage(ink, cam.x - w / 2 * k, cam.y - hh / 2 * k, w * k, hh * k); }
  things(c, see, dt, L);

  stroke(c, '#ffffffd8', 2.2, () => {
    c.moveTo(line[0]?.x ?? 0, line[0]?.y ?? 0);
    for (let i = 1; i < line.length - 1; i++) c.quadraticCurveTo(line[i].x, line[i].y, (line[i].x + line[i + 1].x) / 2, (line[i].y + line[i + 1].y) / 2);
    c.lineTo(g.x, g.y);
  });
  c.save(); c.translate(g.walker, 0); holder(c, fluff, t, run, dir, up); c.restore();
  tail(c, tl, my, t);
  g.on.forEach((q2, i) => {
    const p = tl[4 + i * 3] ?? tl.at(-1);
    c.save(); c.translate(p.x, p.y + 14); c.rotate(Math.sin(t * 6 + i) * .4); garment(c, q2.kind, q2.i); c.restore();
  });
  c.save(); c.translate(g.x, g.y);
  bank += (clamp(g.kx / 400, -.4, .4) - bank) * .1;
  c.rotate(g.a + 1.57 + bank + (g.v < 60 ? Math.sin(t * 2.3) * .14 : 0));
  if (L.night) { c.shadowColor = '#ffd98a'; c.shadowBlur = 26; }
  if (!(hurt > 0 && Math.sin(t * 40) > .3)) kite(c, my, t);
  c.restore();
  fx.draw(c, dt); c.restore();

  // Weather & wind overlays
  const gw = gust(g);
  if (D.gust && Math.abs(gw) > 20) {
    const gd = Math.sign(gw);
    c.strokeStyle = '#ffffff90'; c.lineWidth = 3;
    for (let i = 0; i < 7; i++) {
      const raw = ((t * 680 * gd + i * 260) % (w + 300) + (w + 300)) % (w + 300) - 180;
      const y = hh * (.12 + i * .11) + Math.sin(i * 9) * 20;
      c.beginPath(); c.moveTo(raw, y); c.lineTo(raw + 90 * gd, y);
      c.arc(raw + 90 * gd, y - 10, 10, 1.57, gd > 0 ? -2.6 : 4.2, gd > 0); c.stroke();
    }
  }
  const wx = mode === 'free' ? (freeLook === 'snow' ? 'snow' : freeLook === 'blossom' ? 'petals' : freeLook === 'autumn' ? 'leaves' : null) : D.weather ?? (D.look === 'rain' ? 'rain' : null);
  if (wx === 'rain' && (D.look !== 'rain' || g.next < 3)) {
    c.strokeStyle = '#ffffff70'; c.lineWidth = 2;
    for (let i = 0; i < (calm ? 14 : 50); i++) {
      const x = ((i * 91.7 + t * -60) % w + w) % w, y = (i * 57 + t * 620) % hh;
      c.beginPath(); c.moveTo(x, y); c.lineTo(x - 3, y + 15); c.stroke();
    }
  } else if (wx === 'snow') {
    for (let i = 0; i < (calm ? 18 : 48); i++) {
      const x = ((i * 83.3 + Math.sin(t + i) * 35 + t * 22) % w + w) % w, y = (i * 61 + t * (70 + (i % 4) * 18)) % hh;
      oval(c, x, y, 2.5 + i % 3, 2.5 + i % 3, '#ffffffc8');
    }
  } else if (wx === 'petals') {
    for (let i = 0; i < (calm ? 12 : 30); i++) {
      const x = ((i * 97 + t * (45 + (i % 3) * 12) + Math.sin(t * 2 + i) * 28) % w + w) % w, y = (i * 73 + t * (55 + (i % 4) * 12)) % hh;
      oval(c, x, y, 5, 3, i % 2 ? '#ffd0e6cc' : '#fff0f8cc', t * 2 + i);
    }
  } else if (wx === 'leaves') {
    const lcols = ['#ff8a3acc', '#e0583ecc', '#ffd23acc', '#c87234cc'];
    for (let i = 0; i < (calm ? 12 : 28); i++) {
      const x = ((i * 113 + t * (52 + (i % 3) * 16) + Math.sin(t * 2.4 + i) * 32) % w + w) % w, y = (i * 67 + t * (62 + (i % 4) * 14)) % hh;
      oval(c, x, y, 7, 3.6, lcols[i % 4], t * 3 + i);
    }
  } else if (wx === 'fireflies') {
    for (let i = 0; i < (calm ? 10 : 26); i++) {
      const x = ((i * 137 + Math.sin(t * .9 + i) * 60) % w + w) % w, y = ((i * 89 + Math.cos(t * .7 + i) * 45) % hh + hh) % hh;
      c.globalAlpha = .3 + .7 * Math.abs(Math.sin(t * 2.4 + i * 1.7));
      oval(c, x, y, 5, 5, '#ffe87a55'); oval(c, x, y, 2.2, 2.2, '#fff8c8');
    }
    c.globalAlpha = 1;
  }

  if (press && mode !== 'home') {
    c.strokeStyle = '#ffffffb0'; c.lineWidth = 3;
    c.beginPath(); c.arc(press.x, press.y, 20 + Math.sin(t * 7) * 3, 0, 7); c.stroke();
  }
  pointer(c, w, hh); fx.after(c);
}

const mix = (a, b, k) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
function bow(c, w, hh) {
  const R = Math.max(w, hh) * .62;
  for (let i = 0; i < Math.min(7, g.next); i++) {
    c.strokeStyle = RAINBOW[i]; c.globalAlpha = .75; c.lineWidth = R * .05;
    c.beginPath(); c.arc(w / 2, hh * .98, R - i * R * .049, 3.14, 6.29); c.stroke();
  }
  c.globalAlpha = 1;
}
function scenery(c, l, r, L) {
  const night = Boolean(L.night);
  for (let i = Math.floor(l / 520); i <= r / 520; i++) {
    const x = i * 520 + 250, k = ((i * 7) % 3 + 3) % 3;
    if (mode === 'dash') continue;
    if (k === 0) {
      const a = ['#ffe2c0', '#ffd0d8', '#d8e8ff'][((i % 3) + 3) % 3];
      c.fillStyle = a; c.fillRect(x - 46, -78, 92, 80);
      poly(c, '#d8604f', x - 58, -76, x, -124, x + 58, -76);
      c.fillStyle = '#b84a3e'; c.fillRect(x + 22, -122, 14, 28);
      c.fillStyle = night ? '#ffe08a' : '#8fd0f0'; c.fillRect(x - 32, -60, 22, 22); c.fillRect(x + 10, -60, 22, 22);
      c.fillStyle = '#7a4a34'; c.beginPath(); c.roundRect(x - 9, -34, 18, 36, [9, 9, 0, 0]); c.fill();
    } else if (k === 1) {
      c.save(); c.translate(x, 0); tree(c, 96, 44, i, t); c.restore();
    } else for (let j = 0; j < 5; j++) {
      c.fillStyle = night ? '#6a78a8' : '#f4ead8';
      c.beginPath(); c.roundRect(x - 60 + j * 26, -34, 12, 36, [6, 6, 0, 0]); c.fill();
      c.fillRect(x - 66, -24, 130, 6);
    }
  }
}

function things(c, see, dt, L) {
  const D = g.D;
  // Warm updraft thermals
  for (const [tx, ty, tw, th] of D.thermals ?? []) {
    if (!see(tx, tw)) continue;
    c.save();
    for (let s = -1; s <= 1; s++) {
      const ox = tx + s * (tw * .26);
      stroke(c, '#ffffff58', 3, () => {
        for (let k = 0; k < 3; k++) {
          const prog = ((t * .7 + k * .33 + s * .17) % 1 + 1) % 1;
          const y0 = ty - prog * th;
          c.moveTo(ox + Math.sin(y0 * .02 + t * 4) * 10, y0);
          c.lineTo(ox + Math.sin((y0 - 65) * .02 + t * 4) * 10, y0 - 65);
        }
      });
    }
    c.restore();
  }
  // Hot-air balloons
  (D.hotair ?? []).forEach(([bx, by], i) => {
    if (!see(bx, 100)) return;
    c.save(); c.translate(bx, by); hotair(c, i, t); c.restore();
  });
  // Washing lines
  for (const [x, y, w] of [...(D.lines ?? []), ...(g.poles ?? [])]) if (see(x, 200)) {
    c.fillStyle = '#a87850';
    for (const s of [-1, 1]) { c.beginPath(); c.roundRect(x + s * (w / 2 + 14) - 5, y - 16, 10, -y + 20, 5); c.fill(); }
    stroke(c, '#fff', 2.5, () => { c.moveTo(x - w / 2 - 14, y); c.quadraticCurveTo(x, y + 14, x + w / 2 + 14, y); });
  }
  for (const q of g.wash) {
    if (q.stuck || !see(q.x, 40)) continue;
    c.save();
    if (q.back) {
      const k = Math.min(1, q.back / 1.2);
      c.translate(q.fx + (q.x - q.fx) * k, q.fy + (q.y - q.fy) * k - Math.sin(k * 3.14) * 120); c.rotate(k * 12);
    } else {
      c.translate(q.x, q.y - 28); c.rotate(Math.sin(t * 2.6 + q.x) * .14 + gust(g) * .004); c.translate(0, 30);
      oval(c, -8, -31, 2.5, 5, '#ffd23a'); oval(c, 8, -31, 2.5, 5, '#ffd23a');
    }
    garment(c, q.kind, q.i); c.restore();
  }
  for (const q of g.trees ?? []) if (see(q.x, 90)) { c.save(); c.translate(q.x, 0); tree(c, q.h, q.r, Math.floor(q.x), t); c.restore(); }
  for (const b of g.birds ?? []) if (see(b.x, 40)) { c.save(); c.translate(b.x, b.y); rook(c, t, b.s); c.restore(); }
  (D.kids ?? []).forEach((x, i) => {
    c.save(); c.translate(x, 0);
    const joy = bitsOut.some((b) => b.k === 'joy' && b.x === x);
    const mineB = g.items.filter((q) => q.got && q.kid === x);
    mineB.forEach((q, j) => { c.save(); c.translate(24 + j * 30, -104 - j * 12 + Math.sin(t * 2 + j) * 4); balloon(c, q.i, t); c.restore(); });
    kid(c, i, t, joy); c.restore();
    if (g.carry) { const y = -110 + Math.sin(t * 6) * 8; poly(c, '#fff', x - 14, y - 16, x + 14, y - 16, x, y + 4); }
  });

  for (const q of g.items) {
    if (!see(q.x, q.r + 40)) continue;
    const bob = Math.sin(t * 2.2 + q.x) * 6;
    c.save();
    if (q.k === 'balloon') {
      if (!q.got) { c.translate(q.x, q.y + (g.carry === q ? 0 : bob)); balloon(c, q.i, t); }
      c.restore(); continue;
    }
    const noBob = q.k === 'ring' || q.k === 'moon' || q.k === 'sun' || q.k === 'pinwheel' || q.k === 'plane' || q.k === 'meteor' || q.k === 'bubble';
    c.translate(q.x, q.y + (noBob ? 0 : bob));
    if (q.k === 'star' && !q.got) {
      c.rotate(Math.sin(t * 2 + q.x) * .25); oval(c, 0, 0, 30, 30, '#fff8c838');
      c.fillStyle = '#f0a81e'; star(c, 23, 2.5); c.fillStyle = '#ffe04a'; star(c, 22, 0);
      for (const s of [-1, 1]) oval(c, s * 5, -1, 2, 2.8, INK);
    } else if (q.k === 'cloud' && !q.got) {
      cloud(c, 0, 0, q.r, '#fff', 1 + Math.sin(t * 1.7 + q.i) * .03);
      for (const s of [-1, 1]) oval(c, s * 11, 0, 3, 4, '#6a86a8');
      stroke(c, '#6a86a8', 2.5, () => c.arc(0, 7, 5, .4, 2.7));
    } else if (q.k === 'ring') {
      const nx = q.i === g.next;
      for (const [w2, f] of [[15, q.got ? '#ffffff30' : nx ? '#e8a01e' : '#ffffff60'], [8, q.got ? '#ffffff40' : nx ? '#ffe45a' : '#ffffffb0']])
        stroke(c, f, w2, () => c.ellipse(0, 0, 44 * (1 + (nx ? Math.sin(t * 5) * .05 : 0)), 60, 0, 0, 7));
      if (!q.got) {
        c.fillStyle = '#fff'; c.font = '400 26px "Bagel Fat One"'; c.textAlign = 'center';
        c.strokeStyle = INK; c.lineWidth = 5; c.strokeText(q.i + 1, 0, 9); c.fillText(q.i + 1, 0, 9);
      }
    } else if (q.k === 'drop' && !q.got) {
      const nx = q.i === g.next, s = nx ? 1.25 + Math.sin(t * 6) * .1 : .9;
      c.scale(s, s); c.rotate(q.w ? Math.sin(q.w * 40) * .2 : 0);
      if (nx) oval(c, 0, 4, 34, 34, '#ffffff50');
      c.fillStyle = RAINBOW[q.i]; c.beginPath(); c.moveTo(0, -30); c.bezierCurveTo(8, -14, 22, -4, 22, 9);
      c.arc(0, 9, 22, 0, 3.14); c.bezierCurveTo(-22, -4, -8, -14, 0, -30); c.fill();
      oval(c, -8, 4, 4, 8, '#ffffff80', .3); for (const s2 of [-1, 1]) oval(c, s2 * 6, 9, 2.2, 3, '#fff');
    } else if (q.k === 'pinwheel') {
      pinwheel(c, q.i, t, q.got);
    } else if (q.k === 'bubble' && !q.got) {
      bubble(c, q.r, t, q.i);
    } else if (q.k === 'bell') {
      bell(c, q.i, t, q.got, q.ordered && q.i === g.next);
    } else if (q.k === 'plane' && !q.got) {
      plane(c, q.i, t, q.vx >= 0 ? 1 : -1);
    } else if (q.k === 'meteor' && !q.got) {
      meteor(c, q.i, t, q.vx >= 0 ? 1 : -1);
    } else if (q.k === 'lamp') {
      stroke(c, '#ffffff80', 2, () => { c.moveTo(0, -30); c.lineTo(0, -52); });
      if (q.got) for (const [r2, a] of [[74, '18'], [50, '28'], [34, '40']]) oval(c, 0, 0, r2 + Math.sin(t * 5 + q.i) * 3, r2, '#ffd070' + a);
      c.fillStyle = q.got ? ['#ffb84a', '#ff8f7a', '#ffe07a'][q.i % 3] : '#59659c';
      c.beginPath(); c.ellipse(0, 0, 25, 28, 0, 0, 7); c.fill();
      stroke(c, q.got ? '#ffffff80' : '#7c88bc', 2, () => { for (const k of [.4, .8]) { c.moveTo(25 * k, 0); c.ellipse(0, 0, 25 * k, 28, 0, 0, 7); } });
      c.fillStyle = '#d8485a'; c.fillRect(-12, -32, 24, 6); c.fillRect(-12, 26, 24, 6);
      if (q.got) for (const s of [-1, 1]) stroke(c, INK, 2.4, () => c.arc(s * 8, 0, 3, .3, 2.84));
    } else if (q.k === 'bobbin' && !q.got) {
      c.rotate(Math.sin(t * 2) * .2); c.fillStyle = '#b87a48';
      c.beginPath(); c.roundRect(-20, -27, 40, 11, 5); c.roundRect(-20, 16, 40, 11, 5); c.fill();
      c.fillStyle = '#ff7a9a'; c.fillRect(-15, -17, 30, 34);
      stroke(c, '#ffb0c4', 2.5, () => { for (let y = -12; y < 16; y += 7) { c.moveTo(-15, y); c.lineTo(15, y + 4); } });
    } else if (q.k === 'moon') {
      const s = 1 + (q.got ? Math.sin(t * 14) * .03 : Math.sin(t) * .01);
      c.scale(s, s); c.rotate(q.got ? Math.sin(t * 9) * .06 : 0);
      for (const [r2, a] of [[190, '14'], [155, '22']]) oval(c, 0, 0, r2, r2, '#fff0b0' + a);
      oval(c, 0, 0, 122, 122, '#ffe9a0');
      for (const [x, y, r2] of [[-60, -48, 20], [58, 56, 24], [66, -44, 12], [-44, 66, 13]]) oval(c, x, y, r2, r2, '#f2cf70');
      for (const s2 of [-1, 1]) {
        if (q.got) stroke(c, INK, 7, () => c.arc(s2 * 34, -2, 13, 3.4, 6.02));
        else oval(c, s2 * 34, -6, 9, 12, INK);
        oval(c, s2 * 62, 20, 12, 8, '#ffb0a0');
      }
      stroke(c, INK, 7, () => c.arc(0, 14, q.got ? 24 : 16, .3, 2.84));
    } else if (q.k === 'sun') {
      sunface(c, t, q.got);
    } else if (q.k === 'ribbon' && !q.got) {
      c.fillStyle = '#ff5a8a'; c.beginPath(); c.moveTo(0, 16);
      c.bezierCurveTo(-34, -8, -16, -30, 0, -12); c.bezierCurveTo(16, -30, 34, -8, 0, 16); c.fill();
    }
    c.restore();
  }

  if (g.secret && !g.secret.got && see(g.secret.x, 40)) {
    c.save(); c.translate(g.secret.x, g.secret.y + Math.sin(t * 2) * 9); c.rotate(Math.sin(t * 1.4) * .4 + .5);
    oval(c, 0, 0, 34, 34, '#fff4b030'); c.fillStyle = '#ffc93a';
    c.beginPath(); c.moveTo(0, 27); c.quadraticCurveTo(-19, 2, 0, -29); c.quadraticCurveTo(19, 2, 0, 27); c.fill();
    stroke(c, '#fff6c8', 2.5, () => {
      c.moveTo(0, 34); c.lineTo(0, -20);
      for (const y of [-6, 6, 16]) { c.moveTo(0, y); c.lineTo(-8, y - 7); c.moveTo(0, y); c.lineTo(8, y - 7); }
    });
    c.restore();
  }

  if (D.geese) {
    const f = flock(g), fk = D.flockKind ?? 'geese';
    const birdFn = fk === 'swallows' ? swallow : fk === 'butterflies' ? butterfly : fk === 'owls' ? owl : goose;
    c.save(); c.translate(f.x, f.y);
    if (!g.done) {
      c.setLineDash([12, 12]); c.lineDashOffset = -t * 30;
      stroke(c, g.close ? '#ffe45a' : '#ffffff90', 4, () => c.ellipse(0, 0, 175, 120, 0, 0, 7));
      c.setLineDash([]);
    }
    for (let i = 0; i < 7; i++) {
      const k = Math.ceil(i / 2), s = i % 2 ? 1 : -1;
      c.save(); c.translate(f.dir * (76 - k * 48), s * k * 27 + Math.sin(t * 2 + i) * 4);
      birdFn(c, t, i, f.dir); c.restore();
    }
    c.restore();
  }

  bitsOut = bitsOut.filter((b) => b.t < (b.k === 'joy' ? 2.5 : 7));
  for (const b of bitsOut) {
    b.t += dt; if (b.k !== 'treat') continue;
    b.vy += (b.vy < 46 ? 170 : 0) * dt; b.y = Math.min(-22, b.y + b.vy * dt);
    c.save(); c.translate(b.x + Math.sin(b.t * 2) * 16, b.y); c.rotate(Math.sin(b.t * 2.5) * .2);
    if (b.y < -30) {
      c.fillStyle = '#ff8fb0'; c.beginPath(); c.arc(0, -54, 32, 3.14, 6.29); c.fill();
      stroke(c, '#fff', 1.5, () => { for (const x of [-31, 0, 31]) { c.moveTo(x, -54); c.lineTo(0, -18); } });
    }
    treat(c, TREATS[b.i % TREATS.length], t); c.restore();
  }
}

const star = (c, r, dy) => {
  c.beginPath();
  for (let i = 0; i < 10; i++) { const a = i * .6283, q = i % 2 ? r * .54 : r * 1.15; c.lineTo(Math.sin(a) * q, dy - Math.cos(a) * q); }
  c.fill();
};

function pointer(c, w, hh) {
  if (mode !== 'day' || !card.hidden) return;
  let q;
  if (g.D.geese && !g.done) q = flock(g);
  else if (g.carry) q = { x: [...g.D.kids].sort((a, b) => Math.abs(a - g.x) - Math.abs(b - g.x))[0], y: -120 };
  else {
    let d = 1e9;
    for (const i of g.items) {
      const seq = i.k === 'ring' || i.k === 'drop' || (i.k === 'bell' && i.ordered);
      if (i.got || (seq && i.i !== g.next)) continue;
      const e = Math.hypot(i.x - g.x, i.y - g.y) + (i.k === 'moon' || i.k === 'sun' ? 4000 : 0);
      if (e < d) { d = e; q = i; }
    }
  }
  if (!q) return;
  const x = (q.x - cam.x) * cam.z + w / 2, y = (q.y - cam.y) * cam.z + hh / 2, m = 40;
  if (x > m - 20 && x < w - m + 20 && y > 84 && y < hh - 60) return;
  const X = clamp(x, m, w - m), Y = clamp(y, w < 700 ? 230 : 130, hh - 110), a = Math.atan2(y - Y, x - X);
  c.save(); c.translate(X, Y); c.rotate(a);
  const s = 1 + Math.sin(t * 6) * .1; c.scale(s, s);
  oval(c, 0, 0, 24, 24, '#fff'); poly(c, '#ff5a6e', -7, -12, 14, 0, -7, 12); c.restore();
}

function idle(dt) {
  const k = t * .5, x = Math.sin(k) * Math.min(420, S.w * .4), y = -470 - Math.sin(k * 2) * 150;
  g.aim = [x, y]; tick(g, Math.min(dt, .03)); g.news.length = 0;
  if (!line.length) {
    line = Array.from({ length: 15 }, () => ({ x: 0, y: -40, px: 0, py: -40 }));
    tl = Array.from({ length: 13 }, () => ({ x: 0, y: -40, px: 0, py: -40 }));
  }
  ropes(DT);
}

// ---------- writing on the sky (21 colours, 9 brushes, 9 sky-writing tricks, 15 skies)
let fitZ = 1;
function inkSize() {
  if (!S) return;
  ink = Object.assign(document.createElement('canvas'), { width: S.w, height: S.h });
  inkC = ink.getContext('2d');
  for (const s of strokes) {
    const b = s.b ?? 'puff';
    for (let i = 0; i < s.p.length; i += 2) blot(s.c, b, s.p[i], s.p[i + 1], i, i >= 2 ? s.p[i - 2] : null, i >= 2 ? s.p[i - 1] : null);
  }
}

function blot(col, br, x, y, i, px = null, py = null) {
  const X = (x - cam.x) * cam.z + S.w / 2, Y = (y - cam.y) * cam.z + S.h / 2;
  const z = cam.z, r = (12 + Math.sin(i * 1.7) * 3) * z;
  const c = br === 'rainbow' ? RAINBOW[(i >> 2) % RAINBOW.length] : col;
  if (br === 'ribbon') {
    if (px !== null) {
      const PX = (px - cam.x) * z + S.w / 2, PY = (py - cam.y) * z + S.h / 2;
      inkC.globalAlpha = .3; stroke(inkC, c, 22 * z, () => { inkC.moveTo(PX, PY); inkC.lineTo(X, Y); });
      inkC.globalAlpha = .92; stroke(inkC, c, 12 * z, () => { inkC.moveTo(PX, PY); inkC.lineTo(X, Y); });
      inkC.globalAlpha = .5; stroke(inkC, '#fff', 3.5 * z, () => { inkC.moveTo(PX, PY); inkC.lineTo(X, Y); });
      inkC.globalAlpha = 1;
    } else { oval(inkC, X, Y, 6 * z, 6 * z, c); }
  } else if (br === 'stars') {
    if (i % 4 !== 0) return;
    inkC.save(); inkC.translate(X, Y); inkC.rotate(i * .4);
    inkC.globalAlpha = .92; inkC.fillStyle = c; star(inkC, 12 * z, 0);
    inkC.globalAlpha = .6; oval(inkC, 0, 0, 3.5 * z, 3.5 * z, '#fff');
    inkC.restore(); inkC.globalAlpha = 1;
  } else if (br === 'bubbles') {
    if (i % 4 !== 0) return;
    const br2 = (9 + (i % 6)) * z;
    inkC.globalAlpha = .28; oval(inkC, X, Y, br2, br2, c);
    inkC.globalAlpha = .85; stroke(inkC, c, 2 * z, () => inkC.arc(X, Y, br2, 0, 7));
    inkC.globalAlpha = .8; oval(inkC, X - br2 * .32, Y - br2 * .32, br2 * .26, br2 * .16, '#fff', -.4);
    inkC.globalAlpha = 1;
  } else if (br === 'hearts') {
    if (i % 4 !== 0) return;
    const hs = .68 * z;
    inkC.save(); inkC.translate(X, Y); inkC.rotate(Math.sin(i) * .25);
    inkC.globalAlpha = .92; inkC.fillStyle = c;
    inkC.beginPath(); inkC.moveTo(0, 14 * hs);
    inkC.bezierCurveTo(-22 * hs, 2 * hs, -24 * hs, -16 * hs, -10 * hs, -16 * hs);
    inkC.bezierCurveTo(-2 * hs, -16 * hs, 0, -8 * hs, 0, -5 * hs);
    inkC.bezierCurveTo(0, -8 * hs, 2 * hs, -16 * hs, 10 * hs, -16 * hs);
    inkC.bezierCurveTo(24 * hs, -16 * hs, 22 * hs, 2 * hs, 0, 14 * hs);
    inkC.fill(); inkC.restore(); inkC.globalAlpha = 1;
  } else if (br === 'sparkles') {
    for (let k = 0; k < 3; k++) {
      const ox = Math.sin(i * 3.1 + k * 2.4) * 14 * z, oy = Math.cos(i * 2.7 + k * 1.9) * 14 * z, sr = (2.5 + k * 1.4) * z;
      inkC.globalAlpha = .85; oval(inkC, X + ox, Y + oy, sr, sr, k === 0 ? '#fff' : c);
    }
    if (i % 4 === 0) {
      inkC.globalAlpha = .95; stroke(inkC, c, 2 * z, () => {
        inkC.moveTo(X - 10 * z, Y); inkC.lineTo(X + 10 * z, Y);
        inkC.moveTo(X, Y - 10 * z); inkC.lineTo(X, Y + 10 * z);
      });
    }
    inkC.globalAlpha = 1;
  } else if (br === 'dots') {
    if (i % 4 !== 0) return;
    inkC.globalAlpha = .95; oval(inkC, X, Y, 8.5 * z, 8.5 * z, c);
    inkC.globalAlpha = .45; oval(inkC, X - 2.5 * z, Y - 2.5 * z, 3 * z, 3 * z, '#fff');
    inkC.globalAlpha = 1;
  } else if (br === 'dashes') {
    if (px !== null && (i % 6 === 2 || i % 6 === 4)) {
      const PX = (px - cam.x) * z + S.w / 2, PY = (py - cam.y) * z + S.h / 2;
      inkC.globalAlpha = .92; stroke(inkC, c, 7 * z, () => { inkC.moveTo(PX, PY); inkC.lineTo(X, Y); });
      inkC.globalAlpha = 1;
    }
  } else {
    inkC.globalAlpha = .22; oval(inkC, X, Y, r * 1.6, r * 1.6, c);
    inkC.globalAlpha = .9; oval(inkC, X + Math.sin(i * 3) * 2, Y + Math.cos(i * 5) * 2, r, r, c);
    inkC.globalAlpha = .4; oval(inkC, X - r * .25, Y - r * .3, r * .45, r * .4, '#fff');
    inkC.globalAlpha = 1;
  }
}

let inked = 0;
function puff() {
  const on = smoke && aimAt && g.v > 40;
  if (!on) { wasOn = false; return; }
  const x = Math.round(g.x - Math.cos(g.a) * 30), y = Math.round(g.y - Math.sin(g.a) * 30);
  let s = strokes.at(-1);
  if (!wasOn || s?.c !== smoke || (s?.b ?? 'puff') !== brush) {
    if (inked > 7000) return;
    strokes.push(s = { c: smoke, b: brush, p: [] }); wasOn = true;
  }
  const n = s.p.length;
  if (n && Math.hypot(s.p[n - 2] - x, s.p[n - 1] - y) < 9) return;
  if (inked > 7200) { if (inked < 11000) { inked = 11000; toast('The sky is full. Keep this one, or blow it all away.'); } return; }
  s.p.push(x, y); inked += 2;
  blot(s.c, s.b, x, y, n, n >= 2 ? s.p[n - 2] : null, n >= 2 ? s.p[n - 1] : null);
}

function launchTrick(id) {
  if (!smoke) smoke = '#ffffff';
  openTray = null; palette();
  const maxX = Math.max(180, (S.w / 2 / cam.z) - 90), minY = cam.y - (S.h / 2 / cam.z) + 120, maxY = -140;
  const cx = clamp(g.x, -maxX * .55, maxX * .55), cy = clamp(g.y, minY + 120, maxY - 120);
  const R = Math.min(130, maxX * .48, (maxY - minY) * .28);
  const pts = [];
  const add = (x, y) => pts.push({ x: clamp(x, -maxX, maxX), y: clamp(y, minY, maxY) });
  if (id === 'loop') {
    for (let i = 0; i <= 16; i++) { const a = i / 16 * Math.PI * 2; add(cx + Math.cos(a) * R, cy + Math.sin(a) * R); }
  } else if (id === 'heart') {
    for (let i = 0; i <= 22; i++) {
      const a = i / 22 * Math.PI * 2;
      const hx = 16 * Math.sin(a) ** 3, hy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a));
      add(cx + hx * (R / 15), cy + hy * (R / 15));
    }
  } else if (id === 'star') {
    const order = [0, 2, 4, 1, 3, 0];
    for (let k = 0; k < order.length - 1; k++) {
      const a0 = order[k] * Math.PI * 2 / 5 - Math.PI / 2, a1 = order[k + 1] * Math.PI * 2 / 5 - Math.PI / 2;
      const x0 = cx + Math.cos(a0) * R * 1.1, y0 = cy + Math.sin(a0) * R * 1.1;
      const x1 = cx + Math.cos(a1) * R * 1.1, y1 = cy + Math.sin(a1) * R * 1.1;
      for (let s = 0; s < 4; s++) add(x0 + (x1 - x0) * (s / 4), y0 + (y1 - y0) * (s / 4));
    }
  } else if (id === 'spiral') {
    for (let i = 0; i <= 24; i++) {
      const a = i / 24 * Math.PI * 4.5, r = R * (.18 + .95 * (i / 24));
      add(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    }
  } else if (id === 'wave') {
    for (let i = 0; i <= 18; i++) {
      const f = i / 18;
      add(-maxX * .7 + f * maxX * 1.4, cy + Math.sin(f * Math.PI * 4) * R * .75);
    }
  } else if (id === 'fig8') {
    for (let i = 0; i <= 22; i++) {
      const a = i / 22 * Math.PI * 2;
      add(cx + Math.sin(a) * R * 1.35, cy + Math.sin(a * 2) * R * .72);
    }
  } else if (id === 'crown') {
    const cr = [[-1.1, .6], [-1.1, -.6], [-.55, .1], [0, -.95], [.55, .1], [1.1, -.6], [1.1, .6], [-1.1, .6]];
    for (let k = 0; k < cr.length - 1; k++) {
      for (let s = 0; s < 3; s++) add(cx + (cr[k][0] + (cr[k + 1][0] - cr[k][0]) * (s / 3)) * R, cy + (cr[k][1] + (cr[k + 1][1] - cr[k][1]) * (s / 3)) * R);
    }
  } else if (id === 'clover') {
    for (let i = 0; i <= 26; i++) {
      const a = i / 26 * Math.PI * 2, r = R * 1.15 * Math.cos(2 * a);
      add(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    }
  } else {
    for (let k = 0; k < 6; k++) {
      const a = k * Math.PI / 3;
      add(cx, cy); add(cx + Math.cos(a) * R * 1.15, cy + Math.sin(a) * R * 1.15);
    }
    add(cx, cy);
  }
  stunt = pts; stuntWait = 0; wasOn = false;
  sfx('magic');
  tell(`${SKY_TRICKS.find((x) => x.id === id)?.name ?? 'Sky trick'}!`);
}

function free(data) {
  fitZ = 1; strokes = data?.strokes ?? [];
  freeLook = LOOK[data?.look] ? data.look : 'noon';
  if (strokes.length) {
    let m = 100, u = 100;
    for (const s of strokes) for (let i = 0; i < s.p.length; i += 2) { m = Math.max(m, Math.abs(s.p[i])); u = Math.max(u, -s.p[i + 1]); }
    const z = clamp(Math.min(S.w / 590, S.h / 820), .55, 1.25);
    fitZ = Math.min(1, S.w / 2 / z / (m + 40), S.h / z / (u + 200));
  }
  inked = strokes.reduce((a, s) => a + s.p.length, 0);
  setOff(FREE, -1); draw(S.canvas.getContext('2d'), S.w, S.h, 0); inkSize(); palette();
}

function picOf() {
  const W = 480, H2 = 300, cv = Object.assign(document.createElement('canvas'), { width: W, height: H2 }), c = cv.getContext('2d');
  const L = LOOK[freeLook] ?? LOOK.noon, G = c.createLinearGradient(0, 0, 0, H2);
  G.addColorStop(0, L.top); if (L.mid) G.addColorStop(.55, L.mid); G.addColorStop(1, L.low);
  c.fillStyle = G; c.fillRect(0, 0, W, H2);
  let a = 1e9, b = -1e9, u = 1e9, d = -1e9;
  for (const s of strokes) for (let i = 0; i < s.p.length; i += 2) { a = Math.min(a, s.p[i]); b = Math.max(b, s.p[i]); u = Math.min(u, s.p[i + 1]); d = Math.max(d, s.p[i + 1]); }
  const k = Math.min(1, (W - 60) / (b - a + 1), (H2 - 80) / (d - u + 1));
  oval(c, W / 2, H2 + 60, W * .7, 90, L.near);
  for (const s of strokes) {
    const rb = s.b === 'rainbow';
    for (let i = 0; i < s.p.length; i += 2) {
      const col = rb ? RAINBOW[(i >> 2) % RAINBOW.length] : s.c;
      oval(c, W / 2 + (s.p[i] - (a + b) / 2) * k, H2 / 2 - 14 + (s.p[i + 1] - (u + d) / 2) * k, 13 * k + 1, 13 * k + 1, col);
    }
  }
  return cv.toDataURL('image/jpeg', .8);
}

function palette() {
  const toggle = (name) => { openTray = openTray === name ? null : name; sfx('page'); palette(); };
  trayEl.hidden = !openTray;
  if (openTray === 'col') {
    trayEl.replaceChildren(...[...SMOKE_COLS, null].map((k) => h('button', {
      type: 'button', class: 'dab', 'aria-label': k ? `Smoke ${k}` : 'No smoke', title: k ? '' : 'No smoke',
      'aria-pressed': String(smoke === k),
      style: k ? `--c:${k}` : '--c:repeating-linear-gradient(45deg,#dbe6f0 0 6px,#fff 6px 12px)',
      onclick: () => { smoke = k; wasOn = false; sfx('shoot-bubble', { vol: .5 }); palette(); },
    })));
  } else if (openTray === 'brush') {
    trayEl.replaceChildren(...SKY_BRUSHES.map((b) => h('button', {
      type: 'button', class: 'chip', 'aria-pressed': String(brush === b.id),
      onclick: () => { brush = b.id; wasOn = false; sfx('brush', { vol: .6 }); palette(); },
    }, b.name)));
  } else if (openTray === 'trick') {
    trayEl.replaceChildren(...SKY_TRICKS.map((tr) => h('button', {
      type: 'button', class: 'chip',
      onclick: () => launchTrick(tr.id),
    }, tr.name)));
  } else if (openTray === 'sky') {
    trayEl.replaceChildren(...Object.entries(LOOK).map(([id, L]) => h('button', {
      type: 'button', class: 'chip', 'aria-pressed': String(freeLook === id),
      onclick: () => { freeLook = id; sfx('page'); palette(); },
    }, h('i', { class: 'swatch', style: `background:linear-gradient(${L.top},${L.low})` }), L.name)));
  } else {
    trayEl.replaceChildren();
  }

  const colStyle = smoke ? `--c:${smoke}` : '--c:repeating-linear-gradient(45deg,#dbe6f0 0 4px,#fff 4px 8px)';
  const brLabel = SKY_BRUSHES.find((b) => b.id === brush)?.name ?? 'Brush';
  paint.replaceChildren(
    h('button', { type: 'button', class: 'btn soft', 'aria-pressed': String(openTray === 'col'), onclick: () => toggle('col') }, h('i', { class: 'dot', style: colStyle }), 'Colour'),
    h('button', { type: 'button', class: 'btn soft', 'aria-pressed': String(openTray === 'brush'), onclick: () => toggle('brush') }, brLabel),
    h('button', { type: 'button', class: 'btn soft', 'aria-pressed': String(openTray === 'trick'), onclick: () => toggle('trick') }, 'Tricks'),
    h('button', { type: 'button', class: 'btn soft', 'aria-pressed': String(openTray === 'sky'), onclick: () => toggle('sky') }, LOOK[freeLook]?.name ?? 'Sky'),
    button('Undo', () => { const s = strokes.pop(); if (s) { inked -= s.p.length; inkSize(); sfx('undo'); } }, { class: 'btn soft' }),
    button('Clear', async () => { if (strokes.length && await sure('Blow all the writing away?', 'Blow')) { strokes = []; inked = 0; mine = {}; inkSize(); sfx('wind'); } }, { class: 'btn soft' }),
    button('Open', async () => { const m = await openMade('skywriting'); if (m) use(m); }, { class: 'btn soft' }),
    button('Keep', async () => { if (!strokes.length) return toast('Write something on the sky first.'); const r = await keep('skywriting', { data: { strokes, look: freeLook }, thumb: picOf(), ...mine }); if (r) mine = r; }),
  );
}
const use = (m) => { mine = { id: m.id, title: m.title, shared: m.shared }; free(m.data); };

// ---------- hands
const main = $('#main'), view = h('div', { class: 'full' }), tagEl = h('div', { class: 'tags' });
const top = h('div', { class: 'top', hidden: true }, tagEl, button('Home', () => goHome()));
const say = h('div', { class: 'say', role: 'status' });
const trayEl = h('div', { class: 'skytray', hidden: true }), paint = h('div', { class: 'paint' });
const paintWrap = h('div', { class: 'paintwrap', hidden: true }, trayEl, paint);
const card = h('div', { class: 'titlecard', hidden: true }, h('div', { class: 'in' }));
const home = h('div', { class: 'home' }), make = h('div', { class: 'make', hidden: true });
main.append(view);
S = stage(view, draw, { resize: () => { if (mode === 'free') setTimeout(inkSize, 60); } });
view.append(top, say, paintWrap, card, home, make);

const spot = (e) => { const r = S.canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
S.canvas.addEventListener('pointerdown', (e) => {
  if (mode === 'home') return;
  if (openTray) { openTray = null; palette(); }
  press = { ...spot(e), id: e.pointerId }; S.canvas.setPointerCapture(e.pointerId);
  if (mode === 'free' || g.count > 0) tell('');
  e.preventDefault();
});
S.canvas.addEventListener('pointermove', (e) => { if (press?.id === e.pointerId) Object.assign(press, spot(e)); });
for (const n of ['pointerup', 'pointercancel']) S.canvas.addEventListener(n, (e) => { if (press?.id === e.pointerId) press = null; });
const KEY = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down', a: 'left', d: 'right', w: 'up', s: 'down' };
addEventListener('keydown', (e) => { const k = KEY[e.key]; if (k && mode !== 'home' && !e.target.closest?.('input')) { held.add(k); e.preventDefault(); } });
addEventListener('keyup', (e) => held.delete(KEY[e.key]));
addEventListener('blur', () => held.clear());

// ---------- home, and the kite table
const DK = [
  ['diamond', 0, 5, 'halves'], ['wedge', 13, 25, 'stripes'], ['cloud', 25, 10, 'spots'], ['star', 5, 3, 'plain'], ['bird', 10, 25, 'plain'],
  ['diamond', 16, 18, 'chequers'], ['fish', 3, 5, 'stripes'], ['wedge', 18, 0, 'spots'], ['diamond', 29, 5, 'spots'], ['star', 13, 5, 'halves'],
  ['heart', 0, 20, 'diagonal'], ['butterfly', 18, 5, 'spots'], ['rocket', 25, 0, 'vstripes'], ['bird', 12, 23, 'waves'], ['crown', 5, 3, 'diamonds'],
  ['umbrella', 19, 25, 'rays'], ['cloud', 24, 18, 'hearts'], ['whale', 12, 25, 'waves'], ['leaf', 3, 5, 'chevron'], ['moon', 15, 6, 'stars'],
  ['butterfly', 3, 5, 'rings'], ['star', 23, 25, 'chevron'], ['dragon', 28, 12, 'diagonal'], ['cloud', 21, 18, 'spots'], ['cat', 29, 6, 'stars'],
  ['diamond', 14, 25, 'plaid'], ['rocket', 29, 5, 'stars'], ['shell', 18, 22, 'waves'], ['moon', 10, 22, 'rings'], ['sun', 5, 2, 'rays'],
];
const can = (i) => i % 10 === 0 || got[i - 1] || got[i];
const little = (k, w, hh, z) => {
  const cv = h('canvas', { width: w * 2, height: hh * 2 }), c = cv.getContext('2d');
  c.scale(2, 2); c.translate(w / 2, hh / 2); c.scale(z, z); kite(c, k); return cv;
};
let shows = [];

function goHome() {
  mode = 'home'; g = start({ wide: 2000, items: [], look: 'noon' }); fitZ = 1; day = -1;
  home.hidden = false; top.hidden = say.hidden = paintWrap.hidden = card.hidden = make.hidden = true;
  const cv = h('canvas', { width: 640, height: 460 }); shows = [[cv, 3.3]];
  const cur = CHAPTERS[chap] ?? CHAPTERS[0];
  const slice = DAYS.slice(cur.from, cur.to);
  const lead = DAYS.findIndex((_, i) => i >= cur.from && i < cur.to && can(i) && !got[i]);

  home.replaceChildren(h('div',
    h('div', { class: 'homehead' },
      h('h1', 'Kite Day'),
      h('div', { class: 'starbadge' }, h('i', '★'), `${stars()} / ${DAYS.length * 3}`),
    ),
    h('div', { class: 'board' },
      h('div', { class: 'tabs' }, CHAPTERS.map((ch) => h('button', {
        type: 'button', class: 'tab', 'aria-pressed': String(ch.id === chap),
        onclick: () => { chap = ch.id; sfx('page'); goHome(); },
      }, `${ch.id + 1} · ${ch.name}`, h('small', `★${chapStars(ch)}`)))),
      h('div', { class: 'string pop-in' }, slice.map((D, k) => {
        const i = cur.from + k, [s, a, b, p] = DK[i] ?? DK[0];
        return h('button', {
          type: 'button', class: `day ${can(i) ? '' : 'shut'}`, style: `--i:${k}`,
          onclick: () => (can(i) ? setOff(D, i) : toast('That day comes after the one before it.')),
        },
          little({ shape: s, a: COLS[a % COLS.length], b: COLS[b % COLS.length], pat: p, face: got[i] ? 'smile' : i === lead ? 'sleepy' : 'none' }, 108, 126, 1.12),
          h('span', D.name),
          h('i', '★'.repeat(val(got[i]))));
      })),
    ),
    h('div', { class: 'mine' }, cv, h('div', { class: 'big2' },
      button('Change my kite', table),
      button('Write on the sky', () => { mine = {}; free(); }, { class: 'btn soft' }),
      button(best ? `Windy dash: ${best}` : 'Windy dash', () => setOff(DASH, -1), { class: 'btn soft' }),
      button(easy ? 'Wind: gentle' : 'Wind: blowy', (e) => { easy = !easy; save.set('easy', easy); e.currentTarget.textContent = easy ? 'Wind: gentle' : 'Wind: blowy'; sfx('wind', { vol: .4 }); }, { class: 'btn soft' }),
    )),
  ));
}

function table() {
  make.hidden = false;
  const n = stars(), cv = h('canvas', { class: 'show', width: 720, height: 840 }), bits = h('div', { class: 'bits' });
  shows = [[cv, 5.2, 1]];
  const set = (k, v) => { my = { ...my, [k]: v }; save.set('kite', my); sfx('stitch'); fill(); };
  const optRow = (key, all, mk) => h('div', { class: 'opts' }, Object.entries(all).map(([v, need]) => h('button', {
    type: 'button', class: `opt ${need > n ? 'shut' : ''}`, 'aria-label': v, title: v, 'aria-pressed': String(my[key] === v),
    onclick: () => (need > n ? toast(`${need - n} more ${need - n === 1 ? 'star' : 'stars'} for that one.`) : set(key, v)),
  }, mk(v), need > n && h('em', `★${need}`), h('small', v))));
  const colRow = (title, key) => [h('h2', title), h('div', { class: 'opts' }, COLS.map((k) => h('button', {
    type: 'button', class: 'dab', 'aria-label': `Colour ${k}`, 'aria-pressed': String(my[key] === k), style: `--c:${k}`, onclick: () => set(key, k),
  })))];
  const KTABS = [['shape', 'Shape'], ['cols', 'Colours'], ['pat', 'Pattern'], ['face', 'Face'], ['tail', 'Tail']];
  const fill = () => {
    let body;
    if (kitTab === 'shape') body = [optRow('shape', SHAPES, (v) => little({ ...my, shape: v, face: 'none' }, 56, 56, .54))];
    else if (kitTab === 'cols') body = [h('div', { class: 'colgrid' }, ...colRow('First colour', 'a'), ...colRow('Second colour', 'b'))];
    else if (kitTab === 'pat') body = [optRow('pat', PATS, (v) => little({ ...my, shape: 'diamond', pat: v, face: 'none' }, 56, 56, .6))];
    else if (kitTab === 'face') body = [optRow('face', FACES, (v) => little({ ...my, shape: 'cloud', pat: 'plain', face: v }, 56, 56, .74))];
    else body = [optRow('tail', TAILS, (v) => {
      const q = h('canvas', { width: 112, height: 112 }), c = q.getContext('2d'); c.scale(2, 2);
      tail(c, Array.from({ length: 9 }, (_, i) => ({ x: 7 + i * 5.4, y: 12 + Math.sin(i * .8) * 5 + i * 3.6 })), { ...my, tail: v }, 0);
      return q;
    })];
    bits.replaceChildren(
      h('div', { class: 'tabs' }, KTABS.map(([id, label]) => h('button', {
        type: 'button', class: 'tab', 'aria-pressed': String(kitTab === id),
        onclick: () => { kitTab = id; sfx('page'); fill(); },
      }, label))),
      ...body,
    );
  };
  fill();
  make.replaceChildren(h('div',
    h('div', cv, h('div', { class: 'row', style: 'justify-content:center;gap:12px' },
      button('Go and fly it', goHome, { class: 'btn big' }),
      h('div', { class: 'starbadge' }, h('i', '★'), String(n)),
    )),
    bits,
  ));
}

const swing = Array.from({ length: 13 }, () => ({ x: 0, y: 0 }));
setInterval(() => {
  if (mode !== 'home' || document.hidden) return;
  for (const [cv, z, big] of shows) {
    const c = cv.getContext('2d'), w = cv.width, hh = cv.height;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, w, hh);
    const q = Math.sin(t * 1.2) * .16;
    swing.forEach((p, i) => { p.x = Math.sin(t * 2.6 - i * .5) * i * 1.9 - q * 50; p.y = 36 + i * 9; });
    c.translate(w / 2, hh * (big ? .36 : .4)); c.scale(z * .82, z * .82);
    tail(c, swing, my, t); c.rotate(q); kite(c, my, t);
  }
}, 33);

goHome();
const hash = /^#open\/(\d+)/.exec(location.hash);
if (hash) { const m = await api(`made/${hash[1]}`).catch(() => null); if (m) use(m); }
