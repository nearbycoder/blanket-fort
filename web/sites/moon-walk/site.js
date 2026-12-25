import { h, $, ready, stage, drag, keys, button, save, sound, modal, keep, api, toast, party, rnd, pick, calm, clamp } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks, picture } from '/shared/scenery.js';
import { bunny } from '/shared/art.js';
import { use, P, O, B, L, put, eye, mix } from './ink.js';
import { R, LONG, G, deg, wrap, gap, CRATERS, ground, slope, HOME, ROVER, SITES, ROCKS, MICE, MICE_INFO, FEATS, SAYS, THANKS } from './moon.js';
import { pal, astronaut, rover as roverArt, lander, robot, mouse, rock, SITE, earth, flagPole, cam as camArt, hammer, feather } from './draw.js';
import { hit, roll } from './golf.js';
const child = await ready, fx = sparks(), sin = Math.sin, cos = Math.cos, hash = (n) => { const s = sin(n * 127.1) * 43758.5; return s - Math.floor(s); };
pal.hare = picture(bunny(child?.bunny ?? { fluff: '#ffd6ea', ears: 'up' }), 200);
const log = { seen: [], rocks: {}, given: 0, mice: [], feats: [], best: 0, holes: 0, laps: 0, rover: ROVER, balls: [], foot: '', flown: 0, ...await save.get('moon', {}) };
const TEE = wrap(SITES.find((s) => s.k === 'a14').s + 150), HOLE = CRATERS[13], CELL = 14, CELLS = Math.floor(LONG / CELL), foot = Uint8Array.from({ length: CELLS }, (_, i) => +(log.foot[i] ?? 0));
let S, w = 0, H = 0, t = 0, mode = 'front', awake = false, dirty = false, act = null, noteEl = null, noteFor = 0, aim = null, ball = null, drop = null, trip = null, disco = 0, meteor = null, nextMeteor = 25, flash = 0, starTrip = null, still = 0, carry = [], unload = 0, land = null, hint = 0, pull = null, lap = 0;
const me = { s: wrap(HOME + 170), y: 0, vs: 0, vy: 0, face: 1, step: 0, air: false, puffs: 0, ride: false, spin: 0, squash: 0 }, bot = { s: wrap(HOME + 90), y: 0, vy: 0, face: 1, say: '', sayT: 0, next: 6 }, car = { s: log.rover, y: 0, vs: 0, vy: 0, spin: 0, come: false }, cam = { s: 0, g: 0, alt: 0, far: 1, z: 1, cx: 0, cy: 0, topY: 0, side: -1 };
const has = (k) => THANKS.some(([n, q]) => q === k && log.given >= n);
const room = () => has('megaBag') ? 12 : has('bag') ? 9 : 6;
const kinds = () => Object.keys(ROCKS).filter((k) => log.rocks[k]).length;
const TOTAL_ROCKS = Object.keys(ROCKS).length;
const store = () => { log.rover = car.s; log.foot = foot.join(''); save.set('moon', log); dirty = false; };
const pic = (ww, hh, fn) => { const cv = h('canvas', { width: ww * 2, height: hh * 2 }), x = cv.getContext('2d'); x.scale(2, 2); use(x); fn(x); use(S.ctx); return cv; }, bubble = (text, secs = 3.4) => { bot.say = text; bot.sayT = secs; };

// ---------- things lying about
const COMMON = Object.entries(ROCKS).filter(([, r]) => !r[3]).map(([k]) => k);
const clear = (s) => Math.abs(gap(HOME, s)) > 240 && !SITES.some((q) => Math.abs(gap(q.s, s)) < 55);
const somewhere = (away = null) => { for (let i = 0; i < 60; i++) { const s = Math.random() * LONG; if (clear(s) && (away === null || Math.abs(gap(away, s)) > 900)) return s; } return LONG / 2; };
const rocks = [
  ...COMMON.flatMap((k) => [k, k]).map((k) => ({ k, s: somewhere() })),
  ...Object.entries(ROCKS).filter(([, r]) => r[3]).map(([k, r], idx) => ({ k, s: wrap(deg(r[3]) + 130 + (idx % 3) * 48), own: true, back: 0 })),
];
rocks[0].s = wrap(HOME + 420); rocks[3].s = wrap(HOME + 620);
const stars = [...CRATERS.map((q, j) => Array.from({ length: 7 }, (_, i) => { const u = i / 6 * 2 - 1; return { s: wrap(q.s + u * q.w * 1.15), y: 70 + (1 - u * u) * (90 + q.w * .75), j }; })), ...[22, 66, 152, 250, 312].map((d, j) => Array.from({ length: 7 }, (_, i) => ({ s: deg(d), y: 110 + i * 62, j: 20 + j })))].flat();
const mice = MICE.map((s, i) => ({ s, i, out: 0, wait: 0 }));
if (!log.balls.length) log.balls = [TEE];
const at = (s, y = 0) => { const a = gap(cam.s, s) / R, r = (R + ground(s) + y) * cam.z; return [cam.cx + sin(a) * r, cam.cy - cos(a) * r, a]; }, stand = (s, y, fn, { k = 1, face = 1, tilt = 1, r = 0 } = {}) => { const [x, yy, a] = at(s, y), z = cam.z * k; if (x < -260 * z - 40 || x > w + 260 * z + 40 || (cos(a) < 0 && cam.far < .3)) return; put(x, yy, fn, { r: a - Math.atan(slope(s)) * tilt + r, sx: z * face, sy: z }); };
const dust = (s, n = 10, y = 0, colours = ['#fff', '#d4d2e8', '#a8a8c8']) => { const [x, yy] = at(s, y); fx.burst(x, yy - 4, { n, colours, shapes: ['dot'], speed: 130, gravity: 70, life: 1.3 }); }, twinkle = (s, y, n = 12) => { const [x, yy] = at(s, y); fx.burst(x, yy, { n, colours: ['#ffe08a', '#fff', '#a8ecff', '#ff9ac8'], speed: 230, gravity: 60 }); };

// ---------- moving about
const wants = () => { let go = (keys.has('right') ? 1 : 0) - (keys.has('left') ? 1 : 0), up = keys.has('up') || keys.has('jump'); if (aim && mode === 'walk') { const [x, y] = at(me.s, me.y + 50), dx = aim[0] - x; if (Math.abs(dx) > 34) go = Math.sign(dx); if (aim[1] < y - 56 * cam.z) up = true; } return [go, up]; };
function jump() {
  if (mode !== 'walk') return; const q = me.ride ? car : me;
  const maxPuffs = has('doublePuff') ? 2 : has('puff') ? 1 : 0;
  if (q.y > 3) { if (!me.ride && me.puffs < maxPuffs && me.vy < 190) { me.puffs++; me.vy = 315; sfx('shoot-bubble'); sfx('whoosh', { vol: .4 }); dust(me.s, 16, me.y, ['#fff', '#a8ecff']); } return; }
  q.vy = me.ride ? (has('rockets') ? 430 : 210) : has('turboBoots') ? 510 : has('boots') ? 445 : 325;
  q.y = 4; if (!me.ride) { me.air = true; me.puffs = 0; me.squash = -.25; }
  sfx(me.ride ? (has('rockets') ? 'rocket' : 'boing') : 'jump', { rate: .72, vol: .7 });
  if (me.ride && has('rockets')) { twinkle(car.s, 10, 22); feat('speedRover'); }
  if (has('starHelmet')) twinkle(me.s, me.y + 50, 8);
  dust(q.s, 9); bot.vy = bot.vy || rnd(180, 290);
}
function walkTick(dt) {
  const [go, up] = wants(); if (go || up) { still = 0; hint = Math.max(hint, 1); } else still += dt; if (up && !me.held) jump(); else if (up && me.y <= 0 && !me.ride && !me.air) jump(); me.held = up;
  if (me.ride) drive(dt, go); else {
    const top = 260, v = go * top; me.vs += clamp(v - me.vs, -dt * (me.air ? 260 : 900), dt * (me.air ? 260 : 900)); if (go) me.face = go; const g0 = ground(me.s); me.s = wrap(me.s + me.vs * dt); const g1 = ground(me.s); lap += me.vs * dt;
    if (me.air) { me.vy -= G * dt * (up && me.vy > 0 ? .86 : 1); me.y += me.vy * dt - (g1 - g0); if (me.y <= 0) { const hard = me.vy < -300; me.y = 0; me.vy = 0; me.air = false; me.squash = hard ? .4 : .22; sfx('land', { rate: .7, vol: .55 }); dust(me.s, hard ? 26 : 12); print(1); if (hard && !calm) fx.shake(3); } else if (me.y > 400) feat('high'); }
    else if (Math.abs(me.vs) > 20) { me.step += Math.abs(me.vs) * dt / 27; me.hop = Math.abs(sin(me.step)) * 9; if (Math.floor(me.step / 3.14) !== me.last) { me.last = Math.floor(me.step / 3.14); sfx('felt-step', { vol: .35, rate: .8 }); print(1); dust(me.s, 2); } } else me.hop = 0;
  }
  if (Math.abs(lap) > LONG) { lap = 0; log.laps = (log.laps ?? 0) + 1; feat('lap'); if (log.laps >= 2) feat('doubleLap'); store(); }
  if (Math.abs(gap(HOME, me.s)) > LONG * .32) feat('hide');
  me.squash *= Math.exp(-dt * 7); collect(dt);
}
const print = (n) => { const i = Math.floor(wrap(me.s) / CELL) % CELLS; if (foot[i] < n || !foot[i]) { foot[i] = n; dirty = true; } };
function roll4(q, dt, push, top) { q.vs += clamp(push * top - q.vs, -dt * 620, dt * 620); if (q.y <= 0) q.vs -= slope(q.s) * 170 * dt; const g0 = ground(q.s); q.s = wrap(q.s + q.vs * dt); const dg = ground(q.s) - g0; q.spin += q.vs * dt / 19; if (q.y > 0 || q.vy > 0) { q.vy -= G * 1.25 * dt; q.y += q.vy * dt - dg; if (q.y <= 0) { const bump = q.vy; q.y = 0; q.vy = 0; if (bump < -90) { sfx('bump', { vol: .5 }); sfx('boing', { vol: .3 }); dust(q.s, 20); } } } else { const rise = dg / Math.max(dt, .001); if (rise < (q.rise ?? 0) - 130 && Math.abs(q.vs) > 330 && q.rise > 40) { q.vy = Math.min(330, q.rise * .95); q.y = 2; q.up = q.s; sfx('swoosh-in', { vol: .5 }); } q.rise = rise; } }
function drive(dt, go) { const before = car.s; roll4(car, dt, go, 700); if (go) me.face = go; const d = gap(before, car.s); lap += d; me.s = car.s; me.y = car.y; me.vs = car.vs; me.air = false; if (car.y <= 0 && Math.abs(car.vs) > 60) { print(2); if (Math.random() < dt * 26) dust(wrap(car.s - me.face * 40), 2); } if (car.y > 24) for (const q of CRATERS) if (q.w > 70 && gap(before, q.s) * gap(car.s, q.s) <= 0) { feat('crater'); sfx('applause', { vol: .35 }); } }
function collect(dt) {
  const mid = me.y + 50;
  for (const r of rocks) {
    if (r.own && r.back > 0) { r.back -= dt; continue; }
    if (r.fall) continue;
    if (Math.abs(gap(me.s, r.s)) < (me.ride ? 72 : 42) && me.y < 70) {
      if (carry.length >= room()) { if (t > (r.told ?? 0)) { r.told = t + 6; bubble('The bag is full. Back to the lander'); sfx('squish'); } continue; }
      carry.push(r.k); sfx('piece-place'); sound.chime(carry.length); twinkle(r.s, 16); bagShow();
      if (r.extra) feat('meteorFind');
      if (!log.rocks[r.k]) { log.rocks[r.k] = 0.5; note(ROCKS[r.k][0], ROCKS[r.k][2], () => put(56, 74, () => rock(r.k, ROCKS[r.k][1], 1), { sx: 1.9 })); sfx('sparkle'); store(); }
      else if (carry.length === room()) bubble('That is a full bag. Heavy? No. Moon');
      if (r.extra) rocks.splice(rocks.indexOf(r), 1); else if (r.own) r.back = 45; else r.s = somewhere(me.s);
      break;
    }
  }
  for (const q of stars) {
    if (q.got) { if (t > q.got) q.got = 0; continue; }
    if (Math.abs(gap(me.s, q.s)) < (me.ride ? 60 : 38) && Math.abs(q.y - mid) < 66) {
      q.got = t + 40; const n = stars.filter((o) => o.j === q.j && o.got).length; sound.chime(n); twinkle(q.s, q.y, 7);
      if (n === 7) { sfx('magic'); const [x, y] = at(me.s, me.y + 120); fx.words(x, y, 'All seven', '#ffe08a', 26); starTrip = 2; feat('starString'); bubble(pick(['Ooh, a whole string', 'You caught all of them', 'Seven! I counted on my wheels'])); }
    }
  }
  for (const s of SITES) if (!log.seen.includes(s.k) && Math.abs(gap(me.s, s.s)) < 110 && me.y < 200) {
    log.seen.push(s.k); sound.good(); sfx('level-up'); twinkle(s.s, 60, 34); siteNote(s); store();
    if (log.seen.length >= 5) feat('fiveSites');
    if (log.seen.length >= 15) feat('fifteenSites');
    if (log.seen.length === SITES.length) { feat('allSites'); setTimeout(() => { sound.win(); toast(`That is every place in the book. All ${SITES.length}!`); }, 1500); }
  }
  for (const m of mice) {
    const d = Math.abs(gap(me.s, m.s));
    if (d < 170 && !me.ride && Math.abs(me.vs) < 30 && me.y <= 0) m.wait += dt; else m.wait = Math.max(0, m.wait - dt * 3);
    const out = disco > 0 || m.wait > .7 ? 1 : d < 330 && !log.mice.includes(m.i) ? .3 : 0; m.out += (out - m.out) * Math.min(1, dt * 7);
    if (d < 230 && d > 100 && me.y < 60 && Math.abs(me.vs) < 260 && !log.mice.includes(m.i) && t > (m.told ?? 0)) { m.told = t + 20; bubble('Ssh. Stand still by the hole'); }
    if (m.wait > .8 && !log.mice.includes(m.i)) {
      log.mice.push(m.i); sfx('squeak'); sfx('giggle', { vol: .5 }); twinkle(m.s, 40, 20);
      bubble(pick(['A mouse. It has cheese', 'It says the Moon is not cheese. It checked', 'It brought its own sandwiches', 'Hello, small one'])); store();
      if (log.mice.length >= 5) feat('fiveMice');
      if (log.mice.length >= 12) feat('twelveMice');
      if (log.mice.length === MICE.length) { feat('allMice'); sound.win(); toast(`${MICE.length} Moon mice, all said hello to!`); }
    }
  }
  if (Math.abs(gap(me.s, HOME)) < 170 && carry.length && (unload -= dt) < 0) {
    unload = .32; const k = carry.shift(), first = log.rocks[k] === .5 || !log.rocks[k];
    log.rocks[k] = Math.floor(log.rocks[k] ?? 0) + 1; log.given++; sfx('unlock', { vol: .6 }); sound.chime(8 - carry.length % 8);
    flyers.push({ k, u: 0, s: me.s, y: me.y + 60 }); bagShow();
    const g = THANKS.find(([n]) => n === log.given);
    const kn = kinds();
    if (kn >= 10) feat('tenRocks');
    if (kn >= 20) feat('twentyRocks');
    if (kn === TOTAL_ROCKS) feat('allRocks');
    if (g) setTimeout(() => { sound.win(); note(g[2], `${g[3]}.`, () => put(56, 88, () => astronaut(1, { air: true }), { sx: .56 })); bubble('A present. For the rocks'); }, 700);
    else if (first && (kn === 10 || kn === TOTAL_ROCKS)) setTimeout(() => { sound.win(); note(kn === TOTAL_ROCKS ? `All ${TOTAL_ROCKS} sorts of rock!` : 'Ten sorts of rock', 'The lander is very pleased. You can fly home whenever you like, or stay out and collect them all.', () => put(56, 90, () => lander(1), { sx: .42 })); }, 700);
    store();
  }
}
const flyers = [];
function botTick(dt) { const goal = me.ride ? me.s : wrap(me.s - me.face * 96), d = gap(bot.s, goal), v = clamp(d * 2.6, -700, 700); if (Math.abs(d) > 14) { bot.s = wrap(bot.s + v * dt); bot.face = Math.sign(d) || 1; } else bot.face = me.face; if (bot.vy || bot.y > 0) { bot.vy -= G * dt; bot.y += bot.vy * dt; if (bot.y <= 0) { bot.y = 0; bot.vy = 0; dust(bot.s, 5); } } bot.sayT -= dt; if ((bot.next -= dt) < 0) { bot.next = rnd(14, 24); if (bot.sayT < 0) { bubble(pick(SAYS)); sfx('click-switch', { vol: .35, rate: 1.6 }); } } if (car.come && !me.ride) { const g = gap(car.s, me.s); roll4(car, dt, Math.abs(g) > 130 ? Math.sign(g) : 0, 900); if (Math.abs(g) < 140 && Math.abs(car.vs) < 40) { car.come = false; car.vs = 0; sfx('bell-bike'); store(); } } else if (!me.ride) { car.vs = 0; if (car.y > 0) roll4(car, dt, 0, 0); } }
function meteorTick(dt) { if (meteor) { meteor.u += dt / 1.7; if (meteor.u >= 1) { const s = meteor.s; rocks.push({ k: 'meteor', s, extra: true }); meteor = null; sfx('explode-soft', { vol: .6 }); dust(s, 34, 0, ['#fff', '#ffd08a', '#c8c6e0']); if (!calm) fx.shake(5); bubble('Something has arrived. Go and look'); } } else if ((nextMeteor -= dt) < 0) { nextMeteor = rnd(45, 80); const s = wrap(me.s + pick([-1, 1]) * rnd(260, 420)); if (clear(s) && rocks.filter((r) => r.extra).length < 3) { meteor = { s, u: 0 }; sfx('whoosh', { rate: .6 }); } } }
const feat = (k) => { if (!FEATS[k] || log.feats.includes(k)) return; log.feats.push(k); store(); setTimeout(() => { sound.win(); note(FEATS[k][0], FEATS[k][1], () => { O(56, 46, 34, 34, '#ffd23a'); O(56, 46, 26, 26, '#ffe88a'); put(56, 71, () => astronaut(1, { wave: true }), { sx: .4 }); }); }, 350); };

// ---------- doing things
const setAct = (id, label, fn) => { if (act?.id === id) return; act = { id, fn }; actBtn.hidden = !id; if (id) { actBtn.textContent = label; } };
function choose() { const near = (s, d) => Math.abs(gap(me.s, s)) < d, low = me.y <= 0; if (mode !== 'walk') return setAct(null); if (me.ride) return setAct('out', 'Hop out', hopOut); if (!low) return; const b = log.balls.find((q) => near(q, 58)); if (b !== undefined) return setAct('golf', 'Play golf', () => golf(b)); if (near(car.s, 84) && !car.come) return setAct('in', 'Hop in', hopIn); if (near(SITES[0].s, 130)) return setAct('drop', 'Drop them', dropThem); if (near(HOME, 160) && kinds() >= 10 && !carry.length) return setAct('home', 'Fly home', flyHome); if (near(HOME + 230, 90) && has('disco')) return setAct('disco', 'Disco', () => { disco = disco > 0 ? 0 : 16; sfx('drum-roll'); sfx('applause', { at: .8, vol: .5 }); }); setAct(null); }
function hopIn() { me.ride = true; me.vs = 0; car.vy = 120; car.y = 3; sfx('door'); sfx('bell-bike'); bubble('Seatbelts. Beep'); still = 0; } function hopOut() { me.ride = false; car.vs = 0; me.s = wrap(car.s + me.face * 70); me.y = car.y + 6; me.vy = 180; me.air = true; me.vs = me.face * 60; sfx('jump', { rate: .8 }); store(); }
function golf(b) { mode = 'golf'; ball = { from: b, s: b }; me.s = wrap(b - 36); me.face = 1; me.vs = 0; pull = { a: .5, p: .45, on: false }; hud(false); extra.replaceChildren(button('Hit it', swing, { class: 'btn big' }), button('Stop', () => back(), { class: 'btn soft' })); extra.hidden = false; bubble('Pull back and let go', 6); sfx('open'); }
const speed = () => 120 + pull.p * (has('golfPro') ? 740 : 680);
function swing() { if (mode !== 'golf') return; mode = 'swing'; pull.t = 0; extra.hidden = true; sfx('whoosh'); setTimeout(() => { sfx('hit'); sfx('flipper', { vol: .5 }); Object.assign(ball, hit(ball.from, pull.a, speed()), { trail: [], T: 0, big: speed() > 450 }); log.balls = log.balls.filter((q) => q !== ball.from); twinkle(ball.from, 10); mode = 'fly'; }, 260); }
function flyTick(dt) {
  const many = ball.big && ball.T > 5 ? 9 : ball.big && ball.T > 1.5 ? 4 : 2;
  for (let i = 0; i < many && !ball.rest; i++) { const was = ball.bounces; roll(ball, Math.min(dt, .033) * (many > 2 ? .8 : .55)); if (ball.bounces !== was) { sfx('bounce', { vol: .5 }); dust(ball.s, 7); } }
  ball.T += dt; if (ball.trail.length < 900) ball.trail.push(ball.s, ball.h);
  const round = ball.far >= LONG - 60; if (round && !ball.bonk) { ball.bonk = true; ball.rest = true; ball.s = wrap(ball.from - 70); sfx('boing'); sfx('giggle'); feat('golf'); }
  if (ball.rest && !ball.done) {
    ball.done = true; const n = Math.round(ball.far / 90), inHole = Math.abs(gap(ball.s, HOLE.s)) < 36;
    if (n >= 25) feat('longGolf');
    if (n >= 60) feat('megaGolf');
    if (inHole) { sfx('drum-roll'); feat('hole'); log.holes = (log.holes ?? 0) + 1; if (log.holes >= 3) feat('threeHoles'); }
    const best = n > log.best; if (best) log.best = n;
    log.balls = [...log.balls, inHole ? TEE : ball.s].filter((q) => q !== TEE).slice(-3); log.balls.push(TEE); store();
    const [x, y] = [w / 2, H * .3]; fx.words(x, y, inHole ? 'In the hole' : round ? 'All the way round' : `${n} ${n === 1 ? 'hop' : 'hops'}`, '#ffe08a', 34);
    if (best && !round) sound.good();
    setTimeout(() => { if (mode === 'fly') back(); if (best && !round && !inHole) toast(`${n} bunny hops. Your longest yet.`); }, 1500);
  }
}
function dropThem() { mode = 'drop'; me.s = wrap(SITES[0].s + 178); me.face = 1; drop = { y: 250, v: 0, t: 0 }; hud(false); actBtn.hidden = true; sfx('countdown'); }
function dropTick(dt) { drop.t += dt; if (drop.t < 1.1) return; if (!drop.hit) { drop.v += G * dt; drop.y -= drop.v * dt; if (drop.y <= 0) { drop.y = 0; drop.hit = t; sfx('land'); sfx('bump'); dust(wrap(me.s + 60), 14); dust(wrap(me.s + 112), 14); bubble('Same time', 3); if (!calm) fx.shake(3); feat('drop'); } } else if (t - drop.hit > 2) back(); }
const back = () => { mode = 'walk'; extra.hidden = true; pull = null; drop = null; act = null; actBtn.hidden = true; hud(true); };
function flyHome() { mode = 'home'; trip = { u: 0 }; hud(false); actBtn.hidden = true; noteEl?.remove(); sfx('countdown'); sfx('rocket', { at: 1.2 }); }
function homeTick(dt) { const was = trip.u; trip.u += dt; if (was < 5.2 && trip.u >= 5.2) sfx('whoosh'); if (was < 8.2 && trip.u >= 8.2) { sfx('splash'); fx.burst(w * (small() ? .36 : .42), H * .68, { n: 60, colours: ['#fff', '#a8dcff', '#5ab0ec'], speed: 420, shapes: ['dot'], size: 8 }); } if (trip.u > 11 && !trip.card) { trip.card = true; log.flown++; store(); sound.win(); party(); extra.replaceChildren(); const d = modal('Home in time for tea', h('p', `You brought back ${log.given} rocks (${kinds()} of ${TOTAL_ROCKS} sorts), said hello to ${log.mice.length} ${log.mice.length === 1 ? 'mouse' : 'mice'} and visited ${log.seen.length} of the ${SITES.length} places. There is Moon in your ears. Leave it.`), h('div', { class: 'row' }, button('Go back up', () => d.close()))); d.addEventListener('close', () => { trip = null; landing(); }); } }
function landing() { me.s = wrap(HOME + 170); me.ride = false; me.y = 0; me.air = false; bot.s = wrap(HOME + 90); cam.s = 0; mode = 'land'; land = { y: 1500, u: 0 }; front.hidden = true; hud(false); sfx('rocket', { vol: .5 }); }
function landTick(dt) { land.u += dt; land.y = 1500 * Math.max(0, 1 - land.u / 3) ** 2; if (land.y < 160 && Math.random() < dt * 40) dust(wrap(HOME + rnd(-90, 90)), 3); if (land.u > 3 && !land.down) { land.down = true; sfx('land'); sfx('door', { at: .4 }); dust(HOME, 40); } if (land.u > 3.7) { land = null; me.s = wrap(HOME + 96); me.y = 60; me.vy = 230; me.vs = 90; me.air = true; me.face = 1; mode = 'walk'; hud(true); bubble(log.flown || log.seen.length ? 'Look, your footprints are still here' : 'We are on the Moon. Beep', 5); } }
function photo() { if (mode !== 'walk') return; hint = 1; draw(S.ctx, w, H, 0); const q = S.canvas.width / w, [px, py] = at(me.s, me.y + 60), e = earthAt(); const ww = Math.min(w, 820), hh = ww / 1.4, x0 = clamp(px - ww / 2, 0, w - ww), y0 = clamp(py - hh * .68, 0, H - hh), cv = h('canvas', { width: 560, height: 400 }), x = cv.getContext('2d'); x.drawImage(S.canvas, x0 * q, y0 * q, ww * q, hh * q, 0, 0, 560, 400); x.strokeStyle = '#fff'; x.lineWidth = 22; x.strokeRect(0, 0, 560, 400); flash = 1; sfx('camera'); const img = cv.toDataURL('image/webp', .82), near = SITES.find((s) => Math.abs(gap(me.s, s.s)) < 260); if (e && e[0] > x0 && e[0] < x0 + ww && e[1] > y0 - 20 && e[1] < y0 + hh) { log.feats.includes('photo') || feat('photo'); } setTimeout(() => keep('moonphoto', { data: { img }, thumb: img, title: near ? near.name : pick(['Me on the Moon', 'Very high up', 'Wish you were here', 'No wind today']) }), 450); }

// ---------- the pictures
const small = () => w < 700, earthAt = () => { const f = gap(HOME, cam.s) / R; if (Math.abs(f) > 1.75) return null; const q = small() ? .3 : .34; return [w / 2 - sin(clamp(f, -1.57, 1.57)) * w * (q + .1) + w * (small() ? .1 : .2) * cos(f), H * (.68 - .47 * cos(f)) + (Math.abs(f) > 1.3 ? (Math.abs(f) - 1.3) * 260 : 0), small() ? 44 : 74]; };
const speck = Array.from({ length: 190 }, (_, i) => ({ s: hash(i) * LONG, d: 26 + hash(i + 300) ** 1.6 * 560, r: 7 + hash(i + 600) ** 3 * 44, q: .3 + hash(i + 900) * .25 })), skyStars = Array.from({ length: 190 }, (_, i) => [hash(i + 11) * 2 - 1, hash(i + 211) * 2 - 1, .7 + hash(i + 411) ** 4 * 2.6, i % 9 === 0 ? '#ffe0b8' : i % 7 === 0 ? '#b8d8ff' : '#fff']); let skyFill;
function camera(dt) {
  const watch = mode === 'fly' && !ball.big ? ball.s : me.s, lead = mode === 'walk' ? clamp(me.vs * .3, -170, 170) : mode === 'golf' || mode === 'swing' ? 90 : mode === 'drop' ? 80 : 0; if (mode === 'front') cam.s = wrap(cam.s + dt * 160); else if (mode === 'land' || mode === 'home') cam.s = wrap(cam.s + gap(cam.s, HOME) * Math.min(1, dt * 3)); else cam.s = wrap(cam.s + gap(cam.s, wrap(watch + lead)) * Math.min(1, dt * 5));
  const alt = mode === 'fly' && !ball.big ? ball.h : mode === 'land' ? land.y : me.y; cam.alt += (alt - cam.alt) * Math.min(1, dt * 5); cam.g += (ground(cam.s) - cam.g) * Math.min(1, dt * 4); const far = mode === 'front' || mode === 'map' || (mode === 'fly' && ball.big) || (mode === 'home' && trip.u > 2.4) ? 1 : 0; cam.far += (far - cam.far) * Math.min(1, dt * (mode === 'land' ? 1.3 : 2.6)); if (Math.abs(far - cam.far) < .002) cam.far = far;
  const e = cam.far * cam.far * (3 - 2 * cam.far), z0 = (small() ? .72 : 1.12) / (1 + cam.alt / 1300) / (1 + Math.abs(me.vs) / 3200) * (mode === 'golf' || mode === 'swing' ? .8 : 1), zf = (mode === 'front' ? Math.min(w * .84, H - 120) * .37 : Math.min(w * .9, H - 150) * (small() ? .35 : .34)) / R; cam.z = z0 * (zf / z0) ** e; const base = H * (small() ? .61 : .64), wide = mode === 'front' && !small(); cam.topY += (H * (mode === 'front' ? (small() ? .56 : .54) : .5) - cam.topY) * (cam.topY ? Math.min(1, dt * 4) : 1); const top = cam.topY - R * zf; if (cam.side < 0) cam.side = wide ? w * .17 : 0; cam.side += ((wide ? w * .17 : 0) - cam.side) * Math.min(1, dt * 3); cam.cx = w / 2 + Math.max(0, cam.side); cam.cy = base * (1 - e) + top * e + (R + (cam.g + cam.alt * .62) * (1 - e)) * cam.z;
}
function sky(c) {
  c.fillStyle = skyFill; c.fillRect(-20, -20, w + 40, H + 40); const a = -cam.s / R, D = Math.hypot(w, H) * .62, ca = cos(a), sa = sin(a), cy = H * .55; c.save(); c.translate(w / 2, cy); c.rotate(a); for (const [y, rx, ry, col] of [[-D * .5, D * 1.1, D * .19, '#7a5ad022'], [-D * .5, D * .9, D * .1, '#b87ae022'], [-D * .46, D * .6, D * .05, '#ffb8e022'], [D * .6, D, D * .16, '#4a8ae01c']]) O(0, y, rx, ry, col); c.restore();
  for (let i = 0; i < skyStars.length; i++) { const [x, y, r, col] = skyStars[i], X = w / 2 + (x * ca - y * sa) * D, Y = cy + (x * sa + y * ca) * D; if (X < 0 || X > w || Y < 0 || Y > H) continue; c.globalAlpha = .45 + .55 * Math.abs(sin(t * .8 + i)); O(X, Y, r, r, col); if (r > 2.4) { L(X - r * 3, Y, X + r * 3, Y, col, 1); L(X, Y - r * 3, X, Y + r * 3, col, 1); } } c.globalAlpha = 1;
  const u = (t * .11) % 1; if (u < .09) { const q = u / .09, n = Math.floor(t * .11), x = hash(n) * w, y = hash(n + 5) * H * .3; c.globalAlpha = 1 - q; L(x + q * 260, y + q * 110, x + q * 260 - 80, y + q * 110 - 34, '#fff', 3); c.globalAlpha = 1; }
  if (mode !== 'home') { const e = earthAt(); if (e) { const far = cam.far; put(e[0] * (1 - far) + w * (small() ? .82 : .85) * far, e[1] * (1 - far) + H * (small() ? .2 : .2) * far, () => earth(e[2] * (1 - far * .35), t)); } else if (cam.far > .4) { c.globalAlpha = cam.far; put(w * (small() ? .82 : .85), H * .2, () => earth((small() ? 44 : 74) * .65, t)); c.globalAlpha = 1; } }
}
function hills(c) { if (cam.far > .85) return; c.globalAlpha = 1 - cam.far; for (const [k, up, amp, col] of [[.45, 78, 60, '#4a4c8c'], [.7, 34, 44, '#6e70ac']]) { c.fillStyle = col; c.beginPath(); c.moveTo(-20, H + 20); const cs = cam.s * k; for (let x = -20; x <= w + 20; x += 14) { const q = (cs + (x - w / 2) / cam.z) / R * Math.round(6 / k), d = (x - w / 2) / cam.z, y = up + amp * (sin(q * 1.1) * .5 + Math.abs(sin(q * 2.3 + k * 9)) * .7 + sin(q * 5.1) * .14) - d * d / (2 * R); c.lineTo(x, cam.cy - (R + cam.g * .4 + y) * cam.z); } c.lineTo(w + 20, H + 20); c.fill(); } c.globalAlpha = 1; }
function moonDraw(c) {
  const z = cam.z, half = Math.min(LONG / 2, (w / 2 / z + 160) * 1.12), full = half >= LONG / 2 || cam.far > .5, H2 = full ? LONG / 2 : half, step = H2 > 1400 ? 28 : 9, a0 = Math.floor((cam.s - H2) / step) * step, n = Math.ceil(H2 * 2 / step) + 1, line = (dy) => { for (let i = 0; i <= n; i++) { const s = a0 + i * step, a = (s - cam.s) / R, r = (R + ground(s) + dy) * z; c.lineTo(cam.cx + sin(a) * r, cam.cy - cos(a) * r); } };
  for (const q of CRATERS) { const d = gap(cam.s, q.s); if (Math.abs(d) > H2 + q.w * 2) continue; c.fillStyle = '#74769e'; c.beginPath(); for (let i = 0; i <= 12; i++) { const u = i / 12 * 2 - 1, s = q.s + u * q.w * 1.02, a = gap(cam.s, s) / R, g = ground(q.s - q.w) * (1 - (u + 1) / 2) + ground(q.s + q.w) * (u + 1) / 2, r = (R + g + (1 - u * u) * q.w * .09) * z; c.lineTo(cam.cx + sin(a) * r, cam.cy - cos(a) * r); } for (let i = 12; i >= 0; i--) { const u = i / 12 * 2 - 1, a = gap(cam.s, q.s + u * q.w) / R, r = (R + ground(q.s + u * q.w) - 6) * z; c.lineTo(cam.cx + sin(a) * r, cam.cy - cos(a) * r); } c.fill(); }
  const g = c.createRadialGradient(cam.cx, cam.cy, Math.max(0, (R - 520) * z), cam.cx, cam.cy, (R + 70) * z); g.addColorStop(0, '#a09fd0'); g.addColorStop(.55, '#b9b7de'); g.addColorStop(.9, '#d8d6ec'); g.addColorStop(1, '#f6f2fb'); c.fillStyle = g; c.beginPath(); if (!full) c.moveTo(-60, H + 60); line(0); if (!full) c.lineTo(w + 60, H + 60); c.fill();
  for (const q of speck) { const a = gap(cam.s, q.s) / R, r = (R + ground(q.s) * .8 - q.d) * z, x = cam.cx + sin(a) * r, y = cam.cy - cos(a) * r, rr = q.r * z; if (x < -rr || x > w + rr || y > H + rr || (q.d < q.r * q.q + 20) || (cos(a) < 0 && !full)) continue; O(x, y, rr, rr * q.q, '#8e90ba70', a); O(x + rr * .06, y + rr * q.q * .3, rr * .8, rr * q.q * .62, '#b8b8dc60', a); }
  c.strokeStyle = '#fffdf6'; c.lineWidth = Math.max(1.5, 5 * z); c.lineJoin = 'round'; c.beginPath(); line(-1); c.stroke();
  if (disco > 0 || has('laser')) { const count = disco > 0 ? 7 : 2; for (let i = 0; i < count; i++) { const [x, y] = at(HOME, 200), a = t * .8 + i * .9, col = ['#ff5f9a', '#ffd23a', '#5affc0', '#5ab8ff', '#b87aff'][i % 5]; c.fillStyle = col + (disco > 0 ? '3c' : '22'); c.beginPath(); c.moveTo(x, y); c.lineTo(x + cos(a) * 1500, y + sin(a) * 1500); c.lineTo(x + cos(a + .2) * 1500, y + sin(a + .2) * 1500); c.fill(); } }
  if (cam.far > .5) { const f = (cam.far - .5) * 2, rr = R * z; c.globalAlpha = f; put(cam.cx, cam.cy, () => { for (const [x, y, q, s] of [[-.5, -.42, .2, .14], [.45, -.5, .16, .1], [.55, .3, .2, .13], [-.35, .58, .24, .13], [-.66, .12, .11, .09]]) O(x * rr, y * rr, q * rr, s * rr, '#8688b460'); const bl = t % 4.2 < .14; for (const s of [-1, 1]) { if (bl) L(s * rr * .24 - rr * .07, -rr * .06, s * rr * .24 + rr * .07, -rr * .06, '#3a3c70', rr * .025); else { O(s * rr * .24, -rr * .06, rr * .062, rr * .085, '#3a3c70'); O(s * rr * .24 + rr * .02, -rr * .09, rr * .022, rr * .026, '#fff'); } O(s * rr * .42, rr * .1, rr * .1, rr * .06, '#ff9ac070'); } c.strokeStyle = '#3a3c70'; c.lineWidth = rr * .028; c.lineCap = 'round'; c.beginPath(); c.arc(0, rr * .04, rr * .17, .45, 2.69); c.stroke(); }); c.globalAlpha = 1; }
}
function marks(c) { if (cam.far > .6) return; const half = w / 2 / cam.z + 60; for (let x = -half; x < half; x += CELL) { const i = Math.floor(wrap(cam.s + x) / CELL) % CELLS, k = foot[i]; if (!k) continue; const s = (i + .5) * CELL, [X, Y, a] = at(s, -5), r = a - Math.atan(slope(s)); if (k === 1) { O(X, Y + (i % 2) * 6 * cam.z, 5.5 * cam.z, 2.6 * cam.z, '#8486b0', r); } else put(X, Y + 3 * cam.z, () => { for (let j = -1; j < 2; j++) L(j * 4.6, -4, j * 4.6 + 2, 3, '#9a9cc4', 2); }, { r, sx: cam.z }); } }
function things(c) {
  const k = 1 + cam.far * 1.9;
  for (const s of SITES) stand(s.s, 0, () => { if (cam.far < .5 && Math.abs(gap(me.s, s.s)) < 420 && !log.seen.includes(s.k)) { const b = sin(t * 4) * 6; P(`M-11 ${-150 + b | 0}h22l-11 15z`, '#ffd23a'); } SITE[s.k](t); }, { k: 1.12 * k, tilt: .5 });
  stand(HOLE.s, 0, () => { O(0, 1, 17, 5, '#4a4c80'); flagPole(t); }, { k, tilt: 0 });
  if (mode === 'home' ? trip.u < 2.6 : true) stand(HOME, mode === 'land' ? land.y : mode === 'home' ? Math.max(0, trip.u - 1.2) ** 2 * 420 : 0, () => { lander(t, { fire: (mode === 'land' && !land.down) || (mode === 'home' && trip.u > .9) }); if (disco > 0) { put(0, -236, () => { L(0, 40, 0, 0, '#fff', 2); O(0, 0, 25, 25, '#dfe6ff'); for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) if (Math.hypot(i - 2, j - 2) < 2.4) B(i * 9 - 22, j * 9 - 22, 7.5, 7.5, 1.5, ['#ff9ac8', '#fff', '#8fd8ff', '#ffe08a'][(i + j + Math.floor(t * 5)) % 4]); }); } }, { k: 1.25 * k, tilt: .3 });
  if (cam.far < .7) {
    for (const m of mice) { const hop = disco > 0 ? Math.abs(sin(t * 7 + m.i)) * .2 : 0; stand(m.s, 0, () => mouse(t + m.i, clamp(m.out - hop, 0, 1)), { tilt: .8 }); }
    const glow = has('radar') ? .48 : .28;
    for (const r of rocks) if (!(r.back > 0)) stand(r.s, 0, () => { c.globalAlpha = glow + .16 * sin(t * 3 + r.s); O(0, -12, has('radar') ? 40 : 33, has('radar') ? 32 : 26, '#fff6c8'); c.globalAlpha = 1; put(0, 0, () => rock(r.k, ROCKS[r.k][1], t), { sx: 1.18 }); });
    for (const q of stars) if (!q.got) { const [x, y, a] = at(q.s, q.y); if (x < -20 || x > w + 20 || Math.abs(a) > 1) continue; put(x, y, star, { r: t * 1.4 + q.y, sx: cam.z * (1 + .18 * sin(t * 4 + q.y)) }); }
  }
  const balls = mode === 'golf' || mode === 'swing' || mode === 'fly' ? log.balls.filter((q) => q !== ball?.from) : log.balls; for (const q of balls) stand(q, 0, () => { O(0, -7, 8, 8, '#fff'); O(-2, -9, 1.2, 1.2, '#b8bcd8'); O(2, -6, 1.2, 1.2, '#b8bcd8'); if (mode === 'walk') { const b = sin(t * 4) * 4; P('M-7-34h14l-7 10z', '#ff9ac8'); } }, { k });
  for (const f of flyers) { const [x, y] = at(f.s, f.y), [x2, y2] = at(HOME, 150), u = f.u; put(x + (x2 - x) * u, y + (y2 - y) * u - sin(u * 3.14) * 90, () => rock(f.k, ROCKS[f.k][1], t), { r: u * 6, sx: cam.z * (1.2 - u * .6) }); }
  if (!me.ride) stand(car.s, car.y, () => roverArt(t, { spin: car.spin, gold: has('goldRover') }), { k: 1.12 * k });
}
const star = () => P('M0-13l3.6 8.5 9.4.8-7.2 6 2.3 9-8.1-4.9-8.1 4.9 2.3-9-7.2-6 9.4-.8z', '#ffe08a', '#ffb84a', 1.5);
function folk(c) {
  if (mode === 'front' || mode === 'home' || mode === 'land') return; const k = 1 + cam.far * 2.4, y = me.y; if (y > 4) { const [x, yy, a] = at(me.s); O(x, yy + 2, 26 * cam.z * Math.max(.4, 1 - y / 700), 5 * cam.z, '#4a4c8060', a); }
  if (me.ride) stand(me.s, y, () => { if (car.y > 0 && has('rockets')) P(`M-62-22q-${30 + (sin(t * 40) * 9 | 0)}-4-${54 + (sin(t * 31) * 9 | 0)} 6 30 6 54 6z`, '#ffb02e'); roverArt(t, { spin: car.spin * me.face, who: 1, pal: 1, wave: car.y > 30, gold: has('goldRover'), crown: has('crownBot') }); }, { k: 1.12 * k, face: me.face, r: car.y > 0 ? clamp(-car.vy / 1400, -.25, .25) * me.face : 0, tilt: car.y > 0 ? .3 : 1 }); else {
    stand(bot.s, bot.y, () => robot(t, { talk: bot.sayT > 0, crown: has('crownBot') }), { k: 1.05 * k, face: bot.face, tilt: .6 }); const sq = me.squash, swinging = mode === 'golf' || mode === 'swing', wv = mode === 'walk' && still > 3 && t % 6 < 2; stand(me.s, y + (me.air ? 0 : me.hop ?? 0) - 2, () => { put(0, 0, () => astronaut(t, { walk: Math.abs(me.vs) > 20 && !me.air ? me.step : 0, air: me.air || disco > 0 && sin(t * 7) > 0, wave: wv || disco > 0 }), { sx: 1 + sq * .5, sy: 1 - sq }); if (swinging) put(12, -50, () => { L(0, 0, 0, 52, '#dfe6ff', 4); B(-3, 46, 19, 9, 3, '#8a90b8'); }, { r: mode === 'swing' ? 1.7 - pull.t * 9 : .5 + pull.p * 1.3 }); }, { k: 1.02 * k, face: me.face, r: me.air ? clamp(me.vs / 1500, -.16, .16) : clamp(me.vs / 2400, -.1, .1), tilt: .25 });
  }
  if (mode === 'drop') { const u = drop.hit ? 1 : 0; for (const [d, fn] of [[60, hammer], [112, feather]]) stand(wrap(me.s + d), drop.y + (drop.t < 1.1 ? sin(t * 6) * 3 : 0), fn, { k: 1.5, r: u ? (d === 60 ? .2 : 1.3) : 0 }); }
  if (bot.sayT > 0 && cam.far < .3 && mode !== 'fly') { const [x, yy] = me.ride ? at(me.s, y + 190) : at(bot.s, bot.y + 96); talk(c, x, yy, bot.say, Math.min(1, bot.sayT * 4)); }
}
function talk(c, x, y, text, a) { c.font = `700 ${small() ? 15 : 17}px Andika, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; const ww = c.measureText(text).width + 28; x = clamp(x + (me.ride ? 0 : clamp(gap(me.s, bot.s), -90, 90) / 90 * ww * .3), ww / 2 + 8, w - ww / 2 - 8); c.globalAlpha = a; B(x - ww / 2, y - 38, ww, 34, 17, '#fff'); c.beginPath(); c.moveTo(x - 7, y - 6); c.lineTo(x + 7, y - 6); c.lineTo(x, y + 5); c.fill(); c.fillStyle = '#26306e'; c.fillText(text, x, y - 20); c.globalAlpha = 1; }
function golfDraw(c) { if (mode === 'golf') { const g = hit(ball.from, pull.a, speed()); stand(ball.from, 0, () => { O(0, -7, 8, 8, '#fff'); }, { k: 1.2 }); for (let i = 0; i < 26 && !g.rest; i++) { for (let j = 0; j < 4; j++) roll(g, .022); if (g.bounces) break; const [x, y] = at(g.s, g.h); c.globalAlpha = 1 - i / 28; O(x, y, 5 - i * .1, 5 - i * .1, '#ffe08a'); } c.globalAlpha = 1; } else if (mode === 'fly') { const tr = ball.trail; for (let i = Math.max(0, tr.length - 700) & ~1; i < tr.length; i += 2) { const [x, y] = at(tr[i], tr[i + 1]); c.globalAlpha = .75 * i / tr.length; O(x, y, 3, 3, '#ffe08a'); } c.globalAlpha = 1; if (!ball.bonk) { const [x, y] = at(ball.s, ball.h + 7 * cam.z); O(x, y, Math.max(6, 8 * cam.z), Math.max(6, 8 * cam.z), '#fff'); } } }
function homeDraw(c) {
  const sm = small(), T = trip.u; if (T < 2.4) return put(w * (sm ? .82 : .85), H * .2, () => earth((sm ? 44 : 74) * .65, t)); const u = clamp((T - 2.4) / 3.2, 0, 1), e = u * u * u, day = clamp((T - 5) / .8, 0, 1);
  if (day < 1) { put(w * (.84 - .34 * e), H * (.2 + .36 * e), () => earth((sm ? 29 : 48) + e * Math.max(w, H) * .7, t)); put(w * (.5 + .22 * sin(u * 3.14)), H * (.5 - .26 * sin(u * 3.14)), () => lander(t, { fire: true }), { sx: (sm ? .3 : .42) * (1 + u * .7), r: .9 * (1 - u) }); } if (day <= 0) return;
  c.globalAlpha = day; const g = c.createLinearGradient(0, 0, 0, H * .7); g.addColorStop(0, '#4a90e0'); g.addColorStop(.7, '#a8dcf8'); g.addColorStop(1, '#ffe8d0'); c.fillStyle = g; c.fillRect(-20, -20, w + 40, H + 40); const sea = H * .66, k = sm ? .62 : 1; put(w * .16, H * .2, () => { O(0, 0, 38, 38, '#fffdf4d0'); O(-13, -14, 7, 5, '#d8dcf0'); O(15, 12, 8, 5, '#d8dcf0'); O(-9, -2, 2.6, 4, '#8088b8'); O(9, -2, 2.6, 4, '#8088b8'); P('M-8 9q8 8 16 0', null, '#8088b8', 3); }, { sx: k });
  for (let i = 0; i < 5; i++) { const x = (hash(i) * (w + 300) + t * (8 + i * 3)) % (w + 300) - 150, y = H * (.1 + hash(i + 3) * .34); put(x, y, () => { O(0, 0, 56, 15, '#fff'); O(-14, -13, 25, 20, '#fff'); O(17, -9, 21, 16, '#fff'); }, { sx: k * (.6 + hash(i + 7) * .7) }); }
  put(w * .8, sea + 8, () => { O(0, 10, 170, 42, '#f8dfa0'); O(0, 0, 150, 26, '#7ac86a'); P('M-78 0L-6-104 66 0z', '#e8483f'); P('M-54 0L-6-104 -30 0zM-6 0l0-104 24 104z', '#fff'); P('M-24 0q18-52 36 0z', '#5a2a4a'); L(-6, -104, -6, -138, '#a8703f', 4); P(`M-5-138l${30 + sin(t * 5) * 4 | 0} 9-30 10z`, '#ffd23a'); L(104, 0, 98, -70, '#a8703f', 8); for (const r of [-1.3, -.5, .4, 1.2]) put(98, -70, () => P('M0 0q24-20 46 6-26-6-46-6z', '#4fae5a'), { r: r * 1.1 - .5 }); }, { sx: k * .95 });
  const d = clamp((T - 5) / 3.2, 0, 1), wet = d >= 1, X = w * (sm ? .36 : .42) + sin(t * 1.2) * 14 * (1 - d), Y = wet ? sea + 34 + sin(t * 2.4) * 6 : -120 + (sea + 154) * d, kk = k * 1.05, sag = wet ? clamp((T - 8.2) / 1, 0, 1) : 0; for (let j = 0; j < 2; j++) wave(c, sea + j * 14, ['#3f9ae0', '#368cd4'][j], j); if (sag < 1) put(X - sag * 130 * kk, Y - (170 - sag * 130) * kk, () => { for (const s of [-1, 1]) L(s * 100, -60, 0, 36, '#fff', 2.5); P('M-120-58q0-100 120-100t120 100q-30-20-60 0-30-20-60 0-30-20-60 0-30-20-60 0z', '#ff5f6a'); P('M-60-58q0-90 60-100 60 10 60 100-30-20-60 0-30-20-60 0z', '#fff'); }, { sx: kk, sy: kk * (1 - sag * .7), r: sin(t * 1.4) * .07 - sag * .5 }); put(X, Y, () => { lander(t); put(0, -152, () => { astronaut(t, { wave: true }); }, { sx: wet ? Math.min(.9, sag) : 0.001 }); B(-46, -84, 92, 6, 3, '#aeb6d6'); }, { sx: kk, r: sin(t * (wet ? 1.8 : 1.4)) * .07 }); for (let j = 2; j < 6; j++) wave(c, sea + j * 14 + (j - 2) ** 2 * 7, ['', '', '#2f80c8', '#2874bc', '#2268ae', '#1c5ca0'][j], j); c.globalAlpha = 1;
}
const wave = (c, y, col, j) => { c.fillStyle = col; c.beginPath(); c.moveTo(-20, H + 20); for (let x = -20; x <= w + 20; x += 16) c.lineTo(x, y + sin(x * .02 + t * (1.2 + j * .2) + j * 2) * (4 + j)); c.lineTo(w + 20, H + 20); c.fill(); };
function mapDraw(c) {
  const rr = R * cam.z, rad = small() ? 13 : 16;
  const mark = (s, r, fn, col, mr = rad) => { const a = gap(cam.s, s) / R, x = cam.cx + sin(a) * r, y = cam.cy - cos(a) * r; O(x, y, mr + 2.5, mr + 2.5, '#fff'); O(x, y, mr, mr, col); put(x, y, fn); };
  c.globalAlpha = clamp((cam.far - .7) * 3.4, 0, 1);
  SITES.forEach((s, idx) => {
    const on = log.seen.includes(s.k), ring = rr * (idx % 2 ? 1.24 : 1.11) + (small() ? 8 : 14);
    mark(s.s, ring, () => { if (on) put(0, 9, () => SITE[s.k](t), { sx: small() ? .14 : .18 }); else { c.font = `400 ${small() ? 16 : 19}px "Bagel Fat One"`; c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', 0, 1); } }, on ? '#5a66c8' : '#8a8fb8');
  });
  mark(HOME, rr * .8, () => put(0, 14, () => lander(t), { sx: .17 }), '#26306e', 20);
  mark(car.s, rr * .52, () => put(0, 9, () => roverArt(t), { sx: .24 }), '#26306e', 20);
  const a = gap(cam.s, me.s) / R;
  put(cam.cx + sin(a) * rr * .9, cam.cy - cos(a) * rr * .9, () => P('M0-13l11 18h-22z', '#ff5f8a', '#fff', 3), { r: a, sx: 1 + sin(t * 5) * .12 });
  c.globalAlpha = 1;
}
function draw(c, ww, hh, dt) {
  if (!awake) return; if (w !== ww || H !== hh || !skyFill) { w = ww; H = hh; skyFill = c.createLinearGradient(0, 0, 0, H * .8); skyFill.addColorStop(0, '#0b0f3a'); skyFill.addColorStop(.6, '#2a2468'); skyFill.addColorStop(1, '#6a4a9c'); } use(c); t += dt; const busy = document.querySelector('dialog[open]');
  if (!busy) { if (mode === 'walk') { walkTick(dt); meteorTick(dt); } else if (mode === 'golf') { const x = (keys.has('right') ? 1 : 0) - (keys.has('left') ? 1 : 0), y = (keys.has('up') ? 1 : 0) - (keys.has('down') ? 1 : 0); pull.a = clamp(pull.a - x * dt, .06, 3.08); pull.p = clamp(pull.p + y * dt * .6, .03, 1); me.face = pull.a > 1.57 ? -1 : 1; me.s = wrap(ball.from - me.face * 36); } else if (mode === 'swing') pull.t += dt; else if (mode === 'fly') flyTick(dt); else if (mode === 'drop') dropTick(dt); else if (mode === 'home') homeTick(dt); if (mode === 'land') landTick(dt); botTick(dt); choose(); }
  for (let i = flyers.length - 1; i >= 0; i--) { flyers[i].u += dt * 1.5; if (flyers[i].u >= 1) flyers.splice(i, 1); } disco = Math.max(0, disco - dt); if (noteEl && (noteFor -= dt) < 0) { noteEl.remove(); noteEl = null; } camera(dt); fx.before(c); sky(c); hills(c); moonDraw(c); marks(c); things(c); if (meteor) { const [x, y] = at(meteor.s), u = meteor.u, X = x + (1 - u) * w * .5, Y = y - (1 - u) * H * .8; for (let i = 0; i < 12; i++) O(X + i * 11, Y - i * 17, 13 - i, 13 - i, i < 2 ? '#fff6c8' : '#ffb84a90'); } folk(c); if (ball) golfDraw(c); if (mode === 'home') homeDraw(c); if (mode === 'map') mapDraw(c); fx.draw(c, dt); fx.after(c); if (hint < 1 && mode === 'walk') hand(c); if (flash > 0) { c.fillStyle = `rgba(255,255,255,${flash})`; c.fillRect(0, 0, w, H); flash -= dt * 3; }
}
function hand(c) { const u = (t * .5) % 1, [x, y] = at(me.s, 60), X = x + 60 + u * (small() ? 90 : 190), Y = y - 30 - sin(u * 3.14) * 90; c.globalAlpha = sin(u * 3.14); O(X, Y, 24, 24, '#ffffff40'); put(X, Y, () => P('M-6 0v-15q0-6 6-6t6 6v13l12 3q8 3 6 12l-3 14h-20l-13-17q0-6 6-4z', '#fff', '#26306e', 3)); c.globalAlpha = 1; }

// ---------- buttons, notes and the book
const root = $('#main').appendChild(h('div', { class: 'full' })); S = stage(root, draw);
const bagEl = h('div', { class: 'bag', role: 'status', 'aria-label': 'Your bag' }), dial = (name, fn, art) => h('button', { type: 'button', onclick: fn }, pic(34, 28, art), name);
const dials = h('div', { class: 'dials' },
  dial('Map', () => { if (mode === 'map') back(); else if (mode === 'walk') { mode = 'map'; actBtn.hidden = true; noteEl?.remove(); noteEl = null; hud(false); extra.replaceChildren(button('Back down', back, { class: 'btn big' })); extra.hidden = false; sfx('swoosh-in'); } }, () => { O(17, 14, 12, 12, '#e6e4f2'); O(13, 10, 3, 2.4, '#a6a6ce'); O(21, 17, 4, 3, '#a6a6ce'); }),
  dial('Book', bookOpen, () => { B(5, 4, 24, 21, 3, '#ff7ab0'); B(8, 4, 21, 21, 2, '#fff'); O(18, 14, 5, 5, '#ffd23a'); }),
  dial('Photo', photo, () => put(17, 15, camArt, { sx: .85 })),
  dial('Rover', () => { if (me.ride || mode !== 'walk') return; if (Math.abs(gap(car.s, me.s)) < 200) return bubble('It is just there'); car.come = true; sfx('train-toot', { vol: .5 }); bubble('I have called the rover'); }, () => put(17, 25, () => roverArt(1), { sx: .27 })));
const actBtn = h('button', { type: 'button', class: 'act', hidden: true, onclick: () => act?.fn?.() }), extra = h('div', { class: 'row', hidden: true, style: 'position:absolute;z-index:5;left:0;right:0;bottom:20px;justify-content:center' });
const front = h('div', { class: 'front' }, h('div', h('h1', 'Moon Walk'), h('p', 'One small bounce. Bring a bag for the rocks.')), button('Land', () => { sound.good(); landing(); }, { class: 'btn big' })); root.append(bagEl, dials, actBtn, extra, front);
function hud(on) { bagEl.hidden = !on; dials.hidden = !on; bagEl.style.display = dials.style.display = on ? '' : 'none'; }
function bagShow() { bagEl.classList.toggle('full-up', carry.length >= room()); bagEl.replaceChildren(...Array.from({ length: room() }, (_, i) => h('i', carry[i] ? pic(44, 38, () => put(22, 33, () => rock(carry[i], ROCKS[carry[i]][1], 1), { sx: .95 })) : null))); }
function note(name, text, art) { noteEl?.remove(); noteFor = 11; noteEl = h('button', { type: 'button', class: 'note', onclick: () => { noteEl?.remove(); noteEl = null; sfx('page'); } }, pic(112, 92, art), h('span', h('b', name), text)); root.append(noteEl); }
const CENTER_SITES = new Set(['ice', 'l9', 'c4', 'lk', 'l2', 's1', 'r7', 'l16', 'c3', 'slim', 'im1', 'lcross', 'tycho', 'c6', 'spa', 'l3', 'c5', 'l24', 's7', 'l21', 'cop', 'bg', 'hadley', 'lrr']);
const siteNote = (s) => note(s.name, s.fact, () => put(CENTER_SITES.has(s.k) ? 56 : 44, 82, () => SITE[s.k](1), { sx: .64 }));

const PRESENT_ART = {
  boots: () => { for (const s of [0, 1]) put(38 + s * 34, 60, () => { P('M-9-34h18v20l12 6v9h-30z', '#e8483f'); for (let i = 0; i < 3; i++) L(-9, 5 + i * 4, 15, 3 + i * 4, '#fff', 2.5); }); },
  bag: () => { B(32, 24, 48, 44, 12, '#ffb02e'); P('M42 26q0-16 14-16t14 16', null, '#fff', 5); B(40, 40, 32, 16, 6, '#fff'); },
  puff: () => { B(34, 14, 18, 40, 9, '#c4cbe6'); B(60, 14, 18, 40, 9, '#c4cbe6'); for (const x of [43, 69]) P(`M${x - 7} 56h14l-7 18z`, '#8fe0ff'); },
  rockets: () => put(60, 66, () => roverArt(1), { sx: .7 }),
  disco: () => { O(56, 40, 27, 27, '#dfe6ff'); for (let i = 0; i < 25; i++) if (Math.hypot(i % 5 - 2, (i / 5 | 0) - 2) < 2.4) B(32 + i % 5 * 10, 16 + (i / 5 | 0) * 10, 8, 8, 1, ['#ff9ac8', '#fff', '#8fd8ff', '#ffe08a'][(i * 3) % 4]); },
  megaBag: () => { B(26, 20, 60, 48, 12, '#ff7ab0'); P('M40 22q0-16 16-16t16 16', null, '#fff', 5); B(36, 38, 40, 18, 6, '#ffe08a'); },
  turboBoots: () => { for (const s of [0, 1]) put(38 + s * 34, 60, () => { P('M-9-34h18v20l12 6v9h-30z', '#ffd23a'); P('M-10 4l24-4-24-4z', '#fff'); }); },
  doublePuff: () => { B(30, 12, 18, 42, 9, '#ffd23a'); B(64, 12, 18, 42, 9, '#ffd23a'); for (const x of [39, 73]) P(`M${x - 7} 56h14l-7 18z`, '#6fffb0'); },
  goldRover: () => put(60, 66, () => roverArt(1, { gold: true }), { sx: .7 }),
  starHelmet: () => put(56, 74, () => astronaut(1, { wave: true }), { sx: .55 }),
  radar: () => { O(56, 40, 26, 26, '#fff6c860'); put(56, 56, () => rock('ice', '#a8ecff', 1), { sx: 1.4 }); },
  golfPro: () => { L(42, 66, 66, 16, '#ffd23a', 5); B(32, 60, 18, 9, 3, '#dfe6ff'); O(76, 60, 8, 8, '#fff'); },
  laser: () => { L(56, 68, 56, 12, '#6fffb0', 7); L(56, 68, 36, 14, '#ff7ab0', 4); L(56, 68, 76, 14, '#8fd8ff', 4); },
  crownBot: () => put(56, 72, () => robot(1, { crown: true, talk: true }), { sx: .85 }),
  master: () => { O(56, 40, 28, 28, '#ffd23a'); O(56, 40, 20, 20, '#ff8a2a'); put(56, 40, star, { sx: 1.2 }); },
};

function bookOpen() {
  if (mode !== 'walk') return; sfx('page');
  const about = h('p', { class: 'about', role: 'status' }), grid = h('div', { class: 'book' }), tabs = h('div', { class: 'tabs' });
  const tile = (on, name, art, text) => h('button', { type: 'button', class: on ? '' : 'no', onclick: () => { sfx('tap'); about.textContent = text; } }, h('i', pic(112, 78, art)), h('span', on ? name : '?'));
  const sets = {
    Places: () => [`${log.seen.length} of ${SITES.length} found. These are all real lunar sites.`, SITES.map((s) => { const on = log.seen.includes(s.k); return tile(on, s.name, () => put(CENTER_SITES.has(s.k) ? 56 : 44, 68, () => SITE[s.k](1), { sx: .48 }), on ? s.fact : 'Not found yet. The map shows a question mark where it is.'); })],
    Rocks: () => [`${kinds()} of ${TOTAL_ROCKS} sorts taken to the lander. ${log.given} rocks altogether.`, Object.entries(ROCKS).map(([k, r]) => tile(!!log.rocks[k], r[0], () => put(56, 66, () => rock(k, r[1], 1), { sx: 1.7 }), log.rocks[k] ? r[2] : r[3] ? 'This one only turns up in one special place.' : 'Not found yet. Keep bouncing.'))],
    Mice: () => [`${log.mice.length} of ${MICE.length} have said hello. Stand still by a hole.`, MICE.map((_, i) => tile(log.mice.includes(i), MICE_INFO[i][0], () => put(56, 70, () => mouse(i + 1, 1)), log.mice.includes(i) ? MICE_INFO[i][1] : 'Somewhere there is a hole with two ears in it.'))],
    'To do': () => [`${log.feats.length} of ${Object.keys(FEATS).length} done. Longest golf shot: ${log.best} bunny hops.`, Object.entries(FEATS).map(([k, f]) => { const on = log.feats.includes(k), b = tile(on, f[0], () => { O(56, 39, 29, 29, '#ffd23a'); O(56, 39, 22, 22, '#ffe88a'); put(56, 58, () => astronaut(1, { wave: true }), { sx: .33 }); }, on ? f[1] : `Not yet: ${f[0].toLowerCase().replace('moon', 'Moon').replace('earth', 'Earth')}.`); if (!on) b.lastChild.textContent = f[0]; return b; })],
    Presents: () => {
      const next = THANKS.find(([n]) => n > log.given);
      return [next ? `${next[0] - log.given} more rocks for the next present (${THANKS.filter(([n]) => log.given >= n).length}/${THANKS.length}).` : 'You have every single present!',
        THANKS.map(([n, k, name, text]) => tile(log.given >= n, name, PRESENT_ART[k], log.given >= n ? `${text}.` : `Take ${n} rocks to the lander for this one.`))];
    },
  };
  const show = (k) => { for (const b of tabs.children) b.setAttribute('aria-pressed', b.textContent === k); const [line, list] = sets[k](); about.textContent = line; grid.replaceChildren(...list); };
  tabs.append(...Object.keys(sets).map((k) => h('button', { type: 'button', onclick: () => { sfx('page'); show(k); } }, k)));
  const d = modal('The Moon book', tabs, about, grid); d.style.width = 'min(720px,100vw - 20px)'; show('Places');
}
drag(S.canvas, {
  down(x, y) { if (mode === 'map') { back(); return false; } if (mode === 'golf') { pull.from = [x, y]; pull.on = true; pull.moved = false; return; } aim = [x, y]; const [px, py] = at(me.s, me.y + 50); if (mode === 'walk' && Math.hypot(x - px, y - py) < 70 * cam.z) { still = 0; hint = 1; jump(); } else if (mode === 'walk' && me.air && y < py - 50) jump(); },
  move(x, y) { if (mode === 'golf' && pull.on) { const dx = pull.from[0] - x, dy = y - pull.from[1], d = Math.hypot(dx, dy); if (d > 8) { pull.moved = true; pull.a = clamp(Math.atan2(dy, dx) < -1.57 ? 3.08 : Math.atan2(dy, dx), .06, 3.08); pull.p = clamp(d / (small() ? 190 : 260), .03, 1); } } else aim = [x, y]; },
  up() { aim = null; if (mode === 'golf' && pull.on) { pull.on = false; if (pull.moved) swing(); } },
});
addEventListener('press', (e) => { const k = e.detail; if (document.querySelector('dialog[open]')) return; if (k === 'go' || (k === 'down' && mode === 'walk')) act?.fn?.(); if (mode === 'golf' && k === 'jump') swing(); else if (mode === 'front' && (k === 'jump' || k === 'go')) landing(); else if (mode === 'map') back(); });
setInterval(() => dirty && store(), 9000); addEventListener('pagehide', () => dirty && store());
const showPhoto = (m) => { modal(m.title, h('img', { src: m.data.img, alt: m.title, style: 'width:100%;border-radius:12px;display:block' })).style.width = 'min(640px,100vw - 24px)'; };
const id = /^#open\/(\w+)/.exec(location.hash)?.[1]; if (id) api(`made/${id}`).then(showPhoto, () => {});
bagShow(); hud(false); awake = true;
