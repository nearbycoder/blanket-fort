import { h, $, ready, stage, button, iconButton, save, sound, score, toast, rnd, pick, clamp, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { TRICKS, PACKS, RACKED, SLIDERS, PINS, HALF, set, slide, tick, quiet, downNow, walrus, floeX, sheet, marks } from './ice.js';
import { penguin, slider, tusk, seal, fish, sky, SKIES } from './art.js';

const me = await ready, IDS = Object.keys(SLIDERS), DT = 1 / 120, ZS = .5, BACK = 78, MAX_STARS = TRICKS.length * 3;
let got = await save.get('stars', {}), best = await save.get('best', 0), opt = { players: 1, help: 'bumpers', who: ['pudding', 'pudding', 'pudding', 'pudding'], ...(await save.get('opt', {})) };
if (!SLIDERS[opt.who[0]]) opt.who = ['pudding', 'pudding', 'pudding', 'pudding'];
let g = set(RACKED), mode = 'club', S, t = 0, acc = 0, slow = 0, lane = null, game = null, state = 'aim', pull = null, aim = 0, power = .75, startX = 0, charge = 0, wait = 0, joy = 0, trail = [], backs = [], look = 0, press = null, back = null, backKey = '', cam = { z: -BACK, x: 0, h: 1 }, first = false, squash = 0, slides = 0, chat = 0, pack = 0;
const fx = sparks(), held = new Set(), flakes = Array.from({ length: calm ? 14 : 46 }, () => [Math.random(), Math.random(), rnd(.4, 1.400)]), stars = () => Object.values(got).reduce((a, b) => a + b, 0), has = (k) => SLIDERS[k].need <= stars(), who = () => opt.who[game?.now ?? 0], keepOpt = () => save.set('opt', opt), LINE = () => opt.help !== 'proper';
const NAMES = () => [me?.me?.name ?? 'You', 'Player 2', 'Player 3', 'Player 4'];
const packOf = (i) => Math.max(0, PACKS.findIndex((p) => i >= p.start && i < p.start + p.count));
const packStars = (p) => { let s = 0; for (let i = p.start; i < p.start + p.count; i++) s += got[i] ?? 0; return s; };

// ---------- turns
const tell = (s) => { say.replaceChildren(s ? h('span', s) : ''); };
function begin() { state = 'aim'; g.me = null; pull = null; aim = 0; power = .75; startX = 0; charge = 0; trail = []; squash = 0; first = false; wait = 0; }
function tenpin(frames) { lane = null; game = { frames, now: 0, rolls: Array.from({ length: opt.players }, () => []) }; look = 0; open(); fresh(); turnWords(); }
function trick(i) { lane = i; game = null; slides = 0; if (pack !== 'all') pack = packOf(i); g = set(TRICKS[i], opt.help === 'proper' ? undefined : true); if (TRICKS[i].sides === false) g.sides = opt.help === 'bumpers'; look = PACKS[packOf(i)].sky; open(); cam.z = PINS - 200; begin(); tell(TRICKS[i].say); paintSheet(); }
function open() { mode = 'play'; club.hidden = card.hidden = true; top.hidden = say.hidden = false; cam.z = 160; }
function fresh() { g = set(RACKED, opt.help === 'bumpers'); begin(); sfx('jump', { vol: .5 }); paintSheet(); }
const frameOf = (r) => sheet(r, game.frames).findIndex((f) => !f.full);
function turnWords() { const n = game.rolls[game.now].length; tell(game.rolls.length > 1 ? `${NAMES()[game.now]}, your slide` : n === 0 ? 'Pull back and let go. Or push forwards.' : n === 1 && LINE() ? 'Just off the middle works best.' : ''); }
function rolled() {
  const n = downNow(g), left = g.pins.filter((p) => !p.away && !p.down).length; for (const p of g.pins) if (p.down) p.away = true;
  if (lane !== null) return tricked(n, left);
  const r = game.rolls[game.now], f0 = frameOf(r), inFrame = sheet(r, game.frames)[f0].balls.length; r.push(n); const F = sheet(r, game.frames)[f0], strike = n === 10 && (!inFrame || F.last), spare = !strike && !left; paintSheet();
  if (strike) { sfx('applause'); sound.win(); joy = 3; boom('Strike!'); tell('All ten in one slide. That is a strike. Your next two slides count twice.'); } else if (spare) { sfx('star'); sound.good(); joy = 2.200; boom('Spare!'); tell('All ten in two slides. That is a spare. Your next slide counts twice.'); } else if (!n) { sfx('lose-gently'); tell(pick(['Nobody. They would still like a go.', 'A lovely slide, just not near anybody.', 'The penguins say: over here.'])); } else { sound.chime(n); joy = .6 + n * .1; boom(`${n}`); tell(left && !F.full ? `${n} down, ${left} still waiting for a turn.` : `${n + (inFrame ? F.balls[0] : 0)} that turn.`); }
  state = 'rest'; wait = strike || spare ? 2.600 : 1.500; game.next = () => {
    if (!F.full) { if (!left) fresh(); else begin(); return turnWords(); } game.now = (game.now + 1) % game.rolls.length; if (game.rolls.every((q) => frameOf(q) < 0)) return endGame(); const done = Math.min(...game.rolls.map((q) => { const k = frameOf(q); return k < 0 ? game.frames : k; })); look = Math.min(2, Math.floor(done / game.frames * 3)); fresh(); turnWords(); };
}
function tricked(n, left) {
  slides++; const L = TRICKS[lane], hit = L.at.length - left; paintSheet(); if (n) { sound.chime(n + 2); joy = 1; } state = 'rest'; wait = 1.300; const out = left && slides >= L.goes; if (!left) { sfx('applause'); joy = 3; boom(slides === 1 ? 'In one!' : 'All of them!'); wait = 1.900; } else tell(g.me.wet ? 'Splash. The water is lovely, apparently.' : n ? `${left} still waiting.` : pick(['They are waving. Try again.', 'So close to somewhere.', 'Whoosh. Straight past.']));
  game = { now: 0, trick: true, next() { game = null; if (left && !out) { for (const p of g.pins) if (!p.away && !p.down) { p.vx = p.vz = 0; } begin(); return paintSheet(); } trickEnd(hit, left); } };
}
const boom = (s) => { fx.words(S.w / 2, S.h * .36, s, '#f0304c', clamp(S.w * .09, 34, 70)); };
function trickEnd(hit, left) {
  const st = !left ? (slides === 1 ? 3 : 2) : hit ? 1 : 0, was = stars(), f = g.fish.filter((q) => q.got).length; got[lane] = Math.max(got[lane] ?? 0, st); save.set('stars', got); const now = IDS.find((k) => SLIDERS[k].need > was && has(k)); if (!left) sound.win(); else sound.good();
  results([h('h1', !left ? (slides === 1 ? 'All in one slide!' : 'Everybody had a turn!') : `${hit} of ${TRICKS[lane].at.length}`), h('div', { class: 'stars', style: 'font:400 2.6rem/1 var(--puffy);color:#ffb400;letter-spacing:6px' }, '★'.repeat(st) + '☆'.repeat(3 - st)), h('p', left ? 'The others will wait. They have sandwiches.' : slides === 1 ? 'Even the ones at the back.' : 'Do it in one slide for three stars.'), f > 0 && h('p', `${f === 1 ? 'One fish' : `${f} fish`} eaten on the way.`), now && h('p', { style: 'font-weight:700' }, `${SLIDERS[now].name} would like to slide for you now.`)], [lane + 1 < TRICKS.length && button('Next lane', () => trick(lane + 1), { class: 'btn big' }), button('Again', () => trick(lane), { class: 'btn soft' })]);
}
async function endGame() {
  const tot = game.rolls.map((r, i) => ({ i, n: sheet(r, game.frames).at(-1).total, x: r.filter((v) => v === 10).length })).sort((a, b) => b.n - a.n), solo = tot.length === 1, n = tot[0].n; const max = game.frames === 10 ? 300 : 150; let line = ''; if (solo && game.frames === 10) { const res = await score('penguin-bowling', n); if (n > best) { best = n; save.set('best', n); line = 'Your best yet.'; } if (res?.best) line = 'Your best yet.'; } if (n > max * .3) sfx('applause'); sound.win();
  const fr = game.frames; results([h('h1', solo ? `${n}` : `${NAMES()[tot[0].i]} ${!tot[0].i && !me?.me?.name ? 'win' : 'wins'}!`), solo ? h('p', n >= max * .6 ? 'The penguins are lifting you up. Hold on.' : n >= max * .3 ? 'That is proper bowling, that is.' : 'Every single penguin enjoyed it.') : h('div', { class: 'board' }, tot.map((q, k) => h('div', { class: k ? '' : 'you' }, h('span', NAMES()[q.i]), h('b', String(q.n))))), solo && h('p', `${tot[0].x} ${tot[0].x === 1 ? 'strike' : 'strikes'}. The most anybody could score is ${max}.`), line && h('p', { style: 'font-weight:700' }, line)], [button('Again', () => tenpin(fr), { class: 'btn big' })]);
}
function results(body, btns) { state = 'over'; tell(''); card.hidden = false; card.firstChild.replaceChildren(...body.filter(Boolean), h('div', { class: 'row', style: 'justify-content:center' }, btns.filter(Boolean), button('Clubhouse', clubhouse, { class: 'btn soft' }))); }
function paintSheet() {
  if (lane !== null) { const L = TRICKS[lane]; sheetEl.replaceChildren(h('div', { class: 'who' }, h('span', { class: 'on' }, `#${lane + 1} ${L.name}`), h('span', `Slide ${Math.min(L.goes, slides + 1)} of ${L.goes}`), h('span', `${g.pins.filter((p) => p.away || p.down).length} of ${L.at.length}`))); return; }
  const r = game.rolls[game.now], F = sheet(r, game.frames), now = frameOf(r); sheetEl.replaceChildren(...[game.rolls.length > 1 && h('div', { class: 'who' }, game.rolls.map((q, i) => h('span', { class: i === game.now ? 'on' : '' }, `${NAMES()[i]} ${sheet(q, game.frames).findLast((f) => f.total !== null)?.total ?? 0}`))), h('div', { class: 'boxes' }, F.map((f, i) => h('div', { class: i === now ? 'now' : '' }, h('i', marks(f).map((m) => h('span', m))), h('b', f.total === null ? '' : String(f.total)))))].filter(Boolean));
}

// ---------- the slide
function go() { if (state !== 'aim') return; slide(g, { x: startX, aim, power, who: SLIDERS[who()] }); state = 'slide'; squash = .35; sfx('slide-ice', { vol: .7, rate: .9 + power * .3 }); sfx('whoosh', { vol: .4 }); tell(''); charge = 0; }
function hear() {
  for (const [k, o, v] of g.news) { const p = proj(o?.x ?? 0, 10, o?.z ?? 0);
    if (k === 'bump') { sfx(pick(['bump', 'marble', 'pop']), { vol: clamp(v / 300, .25, .8), rate: rnd(.85, 1.400) }); if (Math.random() < .3) sfx('squeak', { vol: .4, rate: rnd(.9, 1.500) }); fx.burst(p[0], p[1], { n: 6, shapes: ['star', 'dot'], colours: ['#fff', '#ffe15a', '#bfe9ff'], speed: 90 + v * .4, size: 4 }); if (t > chat && Math.random() < .6) { chat = t + .5; fx.words(p[0], p[1] - 30, pick(['Wheee!', 'Again!', 'Oof, lovely', 'My go!', 'Ha!', 'Flop!']), '#1c2750', 14); } if (!first) { first = true; slow = calm ? 0 : .5; fx.shake(clamp(v / 40, 3, 11)); squash = .3; } }
    else if (k === 'side' || k === 'bank') { sfx('bumper', { vol: k === 'bank' ? .62 : .5, rate: rnd(.9, 1.18) }); squash = .26; fx.burst(p[0], p[1], { n: k === 'bank' ? 10 : 6, shapes: ['dot'], colours: k === 'bank' ? ['#fff', '#ff8a9c', '#ffe15a'] : ['#fff'], speed: 135 }); }
    else if (k === 'spring') { sfx('boing', { vol: .78, rate: rnd(1.08, 1.32) }); squash = .34; fx.burst(p[0], p[1], { n: 12, shapes: ['star', 'dot'], colours: ['#ff5a7e', '#ffe05a', '#fff'], speed: 180 }); fx.words(p[0], p[1] - 30, pick(['BOING!', 'Sproing!', 'Zing!']), '#ff3a66', 16); }
    else if (k === 'floe') { sfx('bump', { vol: .65, rate: rnd(.85, 1.1) }); squash = .28; fx.burst(p[0], p[1], { n: 8, shapes: ['dot'], colours: ['#fff', '#8fe8ff'], speed: 140 }); }
    else if (k === 'post' || k === 'walrus') { sfx(k === 'post' ? 'boing' : 'squish', { vol: .7 }); squash = .3; fx.words(p[0], p[1] - 30, k === 'post' ? 'Boing' : pick(['Pardon me', 'I say', 'Good afternoon']), '#1c2750', 15); }
    else if (k === 'splash') { sfx('splash'); fx.burst(p[0], p[1], { n: 34, shapes: ['dot'], colours: ['#fff', '#8fd8ff', '#3f9fdc'], speed: 330 }); }
    else if (k === 'fish') { sfx('eat'); sound.chime(5); fx.burst(p[0], p[1], { n: 12, colours: ['#ff9a3a', '#fff'] }); fx.words(p[0], p[1] - 24, pick(['Yum', 'Snack!', 'Gulp']), '#1c2750', 16); }
    else if (k === 'snow') fx.burst(p[0], p[1], { n: 3, shapes: ['dot'], colours: ['#fff'], speed: 130 });
    else if (k === 'thump') { sfx('land'); squash = .35; fx.burst(p[0], p[1] + 8, { n: 12, shapes: ['dot'], colours: ['#fff'], speed: 190 }); }
    else if (k === 'ditch') { sfx('squish'); tell(pick(['In the ditch. It is comfy in there.', 'Round the side it goes.'])); } }
}
function step(dt) {
  if (state === 'aim' && !card.hidden) return; const K = (a) => (held.has(a) ? 1 : 0); if (state === 'aim' && !press) { aim = clamp(aim + (K('right') - K('left')) * dt * .16, -.3, .3); startX = clamp(startX + (K('d') - K('a')) * dt * 40, -34, 34); if (K('go')) { charge += dt; power = .2 + .8 * (.5 - .5 * Math.cos(charge * 2.400)); } }
  if (g.me && state === 'slide') g.me.lean = clamp((K('right') || K('d')) - (K('left') || K('a')) + (press ? clamp((press.x - S.w / 2) / (S.w * .22), -1, 1) : 0), -1, 1);
  acc += dt * (slow > 0 ? .35 : 1); slow -= dt; let k = 0; while (acc >= DT && k++ < 14) { acc -= DT; tick(g, DT); if (g.news.length) hear(); } if (k > 13) acc = 0;
  if (state === 'slide' && quiet(g)) { wait += dt; if (wait > .5) { wait = 0; rolled(); } } else if (state === 'rest') { wait -= dt; if (wait <= 0) { const n = game?.next; if (n) n(); } } joy = Math.max(0, joy - dt); squash *= Math.exp(-dt * 7);
}

// ---------- looking down the ice
let F = 600, HZ = 200, H = 100; const P = [0, 0, 1], proj = (x, y, z) => { const s = F / Math.max(12, (z - cam.z) * ZS + 64); P[0] = S.w / 2 + (x - cam.x) * s; P[1] = HZ + (H - y) * s; P[2] = s; return P; };
const quad = (c, x1, x2, z1, z2, f, y = 0, y2 = y) => { const a = [...proj(x1, y, z1)], b = [...proj(x2, y, z1)], d = [...proj(x2, y2, z2)], e = proj(x1, y2, z2); c.fillStyle = f; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.lineTo(d[0], d[1]); c.lineTo(e[0], e[1]); c.fill(); };
const poly = (c, pts, f) => { c.fillStyle = f; c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.fill(); };
const at = (c, x, y, z, f, m = 1) => { const p = proj(x, y, z); if (p[2] > F / 14) return; c.save(); c.translate(p[0], p[1]); c.scale(p[2] * m, p[2] * m); f(c); c.restore(); }, flat = (c, x, z, a, f, y = 0) => at(c, x, y, z, () => { c.fillStyle = f; c.beginPath(); c.ellipse(0, 0, a, a * .32, 0, 0, 7); c.fill(); });
const CROWD = Array.from({ length: 22 }, (_, i) => ({ x: (i % 2 ? 1 : -1) * (92 + (i * 37) % 46), z: 60 + i * 38, i }));
function drawBank(c, o) {
  const [x1, z1, x2, z2] = o, dx = x2 - x1, dz = z2 - z1, l = Math.hypot(dx, dz) || 1, nx = -dz / l * 3.8, nz = dx / l * 3.8, hi = 10;
  const p1 = [...proj(x1 - nx, 0, z1 - nz)], p2 = [...proj(x2 - nx, 0, z2 - nz)], p3 = [...proj(x2 + nx, 0, z2 + nz)], p4 = [...proj(x1 + nx, 0, z1 + nz)];
  const t1 = [...proj(x1 - nx, hi, z1 - nz)], t2 = [...proj(x2 - nx, hi, z2 - nz)], t3 = [...proj(x2 + nx, hi, z2 + nz)], t4 = [...proj(x1 + nx, hi, z1 + nz)];
  poly(c, [p1, p2, t2, t1], '#cf3654'); poly(c, [p4, p3, t3, t4], '#e04866'); poly(c, [p1, p4, t4, t1], '#b82c48'); poly(c, [p2, p3, t3, t2], '#b82c48');
  poly(c, [t1, t2, t3, t4], '#ff8598');
  for (let i = 1; i < 4; i++) { const u = i / 4; flat(c, x1 + dx * u, z1 + dz * u, 2.4, '#fff', hi + .3); }
}
function drawFloe(c, o, K) {
  const cx = floeX(g, o), hw = o[3] / 2, hl = o[4] / 2, z1 = o[0] - hl, z2 = o[0] + hl, x1 = cx - hw, x2 = cx + hw, hi = 11;
  quad(c, x1 - 2, x2 + 2, z1 - 2, z2 + 2, K.shade + '90');
  const side = cam.x < cx ? x1 : x2;
  poly(c, [[...proj(side, 0, z1)], [...proj(side, 0, z2)], [...proj(side, hi, z2)], [...proj(side, hi, z1)]], '#4c9ed4');
  poly(c, [[...proj(x1, 0, z1)], [...proj(x2, 0, z1)], [...proj(x2, hi, z1)], [...proj(x1, hi, z1)]], '#66b8e8');
  poly(c, [[...proj(x1, 3.5, z1)], [...proj(x2, 3.5, z1)], [...proj(x2, 7.2, z1)], [...proj(x1, 7.2, z1)]], '#ff6f85');
  quad(c, x1, x2, z1, z2, '#e6f9ff', hi);
  quad(c, x1 + 3, x2 - 3, z1 + 3, z2 - 3, '#ffffff', hi + .2);
}
function drawZip(c, o) {
  const x1 = o[0] - o[2] / 2, x2 = o[0] + o[2] / 2, z1 = o[1], z2 = o[1] + o[3], px = o[4] || 0, pz = o[5] || 0;
  const col = pz > 0 && !px ? '#6cf0b8b0' : pz < 0 ? '#a8a8ffb0' : '#7af0e0b0';
  quad(c, x1, x2, z1, z2, col);
  const mag = Math.hypot(px, pz) || 1, dx = px / mag, dz = pz / mag;
  const cols = Math.max(1, Math.round(o[2] / 30)), rows = Math.max(2, Math.round(o[3] / 46));
  for (let r = 0; r < rows; r++) for (let i = 0; i < cols; i++) {
    const ux = (i + .5 + ((t * dx * .9) % 1 + 1) % 1) % cols / cols;
    const uz = (r + .5 + ((t * dz * .9) % 1 + 1) % 1) % rows / rows;
    const cx = x1 + 6 + ux * Math.max(4, o[2] - 12), cz = z1 + 10 + uz * Math.max(4, o[3] - 20);
    const tip = [...proj(cx + dx * 8, 0, cz + dz * 12)];
    const b1 = [...proj(cx - dx * 5 - dz * 5, 0, cz - dz * 7 + dx * 8)];
    const b2 = [...proj(cx - dx * 5 + dz * 5, 0, cz - dz * 7 - dx * 8)];
    poly(c, [tip, b1, b2], '#ffffffd8');
  }
}
function draw(c, w, hh, dt) {
  t += dt; const inPlay = mode === 'play'; if (inPlay) step(dt); else { cam.x = Math.sin(t * .2) * 8; if (Math.floor(t * .16) !== Math.floor((t - dt) * .16)) { g = set(RACKED, true); slide(g, { aim: rnd(-.03, .03), power: .7 }); } tick(g, dt / 2); tick(g, dt / 2); }
  const m = g.me, K = SKIES[look % SKIES.length]; F = Math.min(w * .98, 640) / 152 * 103; HZ = Math.round(clamp(hh * .3, 170, 270)); H = (hh * .82 - HZ) / (F / 103); const wantZ = !inPlay ? 300 : m && state !== 'aim' ? clamp(m.z - BACK - 10, -BACK, PINS - 190) : -BACK, wantX = m && inPlay ? m.x * .35 : 0, q = 1 - Math.exp(-dt * (state === 'aim' ? 3 : 7)); cam.z += (wantZ - cam.z) * q; if (inPlay) cam.x += (wantX - cam.x) * q;
  const key = `${w}|${HZ}|${look}`; if (key !== backKey) { backKey = key; back = sky(w, hh, HZ, look); } fx.before(c); c.fillStyle = K.snow; c.fillRect(-20, HZ, w + 40, hh); const zoomB = 1 + (cam.z + BACK) / 1500; c.save(); c.translate(w / 2, HZ); c.scale(zoomB, zoomB); c.drawImage(back, -w / 2, -HZ); c.restore(); if (K.night) lights(c, w); c.fillStyle = K.snow; const far = proj(0, 0, PINS + 260)[1]; c.fillRect(-20, far - 6, w + 40, hh);
  // banks, ditches and the lane
  for (let i = 0; i < 16; i++) { const z = cam.z - 40 + ((i * 74 - cam.z) % 1184 + 1184) % 1184; if (z < PINS + 240) for (const s of [-1, 1]) flat(c, s * (150 + (i * 47) % 90), z, 40, K.shade + '60'); }
  const N = cam.z - 100, E = PINS + 215; quad(c, -84, 84, N, E + 10, K.shade + '90'); if (g.sides) { for (const s of [-1, 1]) { quad(c, s * HALF, s * (HALF + 20), N, E, K.ditch); quad(c, s * HALF, s * (HALF + 7), N, E, '#ff7a8c', 9); quad(c, s * HALF, s * HALF, N, E, '#d8405c', 9, 0); const a = [...proj(s * HALF, 9, N)], b = [...proj(s * HALF, 9, E)], d = [...proj(s * HALF, 0, E)], e = proj(s * HALF, 0, N); c.fillStyle = '#d8405c'; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.lineTo(d[0], d[1]); c.lineTo(e[0], e[1]); c.fill(); } } else for (const s of [-1, 1]) { quad(c, s * HALF, s * (HALF + 24), N, E, K.ditch); quad(c, s * (HALF + 4), s * (HALF + 17), N, E, K.deep); }
  { const a = proj(0, 0, N)[1], b = proj(0, 0, E)[1], G = c.createLinearGradient(0, b, 0, Math.min(hh, a)); G.addColorStop(0, K.ice[1]); G.addColorStop(1, K.ice[0]); quad(c, -HALF, HALF, N, E, G); } for (let i = 0; i < 7; i++) quad(c, -HALF + 7 + i * 15, -HALF + 8.600 + i * 15, N, E, '#ffffff4a'); for (let i = 0; i < 6; i++) { const z = 40 + i * 150 + Math.sin(i * 9) * 30, x = Math.sin(i * 5.100) * 26; quad(c, x, x + 14, z, z + 70, '#ffffff66'); }
  for (let i = -3; i <= 3; i++) { const z = 190 - Math.abs(i) * 20, x = i * 14; const a = [...proj(x - 4, 0, z)], b = [...proj(x + 4, 0, z)], d = proj(x, 0, z + 34); c.fillStyle = '#ff7a8c'; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.lineTo(d[0], d[1]); c.fill(); } quad(c, -HALF, HALF, 26, 29, '#ff7a8c');
  const L = g.lane;
  for (const o of L.hole ?? []) { quad(c, o[0] - o[2] / 2, o[0] + o[2] / 2, o[1], o[1] + o[3], '#fff'); quad(c, o[0] - o[2] / 2 + 2, o[0] + o[2] / 2 - 2, o[1] + 5, o[1] + o[3] - 3, '#2f8fd0'); const rw = Math.min(12, Math.max(4, o[2] * .24)), amp = Math.max(0, o[2] / 2 - rw - 4); for (let i = 0; i < 3; i++) { const z = o[1] + 12 + i * (o[3] - 16) / 3, x = o[0] + Math.sin(t * 1.500 + i * 2) * amp; quad(c, x - rw, x + rw, z, z + 3, '#8fdcff'); } }
  for (const o of L.zip ?? []) drawZip(c, o);
  for (const o of L.drift ?? []) for (let i = 0; i < 12; i++) { const z = o[1] + o[3] * (1 - i / 11), x = o[0] + Math.sin(i * 4.700) * o[2] * .28; at(c, x, 0, z, () => { c.fillStyle = K.shade; c.beginPath(); c.ellipse(0, 0, o[2] * .32, 8, 0, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.ellipse(0, -2.500, o[2] * .31, 7.500, 0, 0, 7); c.fill(); }); }
  if (inPlay && state === 'aim' && (LINE() || press)) guide(c); for (let i = trail.length - 1; i > 0; i--) { const a = trail[i], b = trail[i - 1]; if (b[1] > cam.z - 20) quad(c, a[0] - 5, a[0] + 5, a[1], b[1], '#ffffff70'); }
  if (m && !m.wet && (!trail[0] || m.z - trail[0][1] > 12)) { trail.unshift([m.x, m.z]); if (trail.length > 40) trail.pop(); }
  // everybody standing about, furthest first
  const list = backs; list.length = 0;
  for (const q2 of CROWD) list.push([q2.z, 0, q2]);
  for (const p of g.pins) if (!p.away) list.push([p.z, 1, p]);
  for (const o of L.post ?? []) list.push([o[1], 2, o]);
  (L.walrus ?? []).forEach((o, i) => list.push([o[0], 3, o, i]));
  for (const o of g.fish) if (!o.got) list.push([o.z, 4, o]);
  for (const o of L.ramp ?? []) list.push([o[1] + 2, 5, o]);
  for (const o of L.bank ?? []) list.push([(o[1] + o[3]) / 2, 8, o]);
  for (const o of L.floe ?? []) list.push([o[0], 9, o]);
  if (m && !m.wet) list.push([m.z, 6, m]); else if (inPlay && state === 'aim') list.push([0, 7, null]);
  list.sort((a, b) => b[0] - a[0]);
  for (const [z, k, o, i] of list) {
    if (z < cam.z - 60 || z > PINS + 210 && k === 0) continue;
    if (k === 0) { flat(c, o.x, z, 13, K.shade); at(c, o.x, 0, z, () => (o.i % 3 ? seal(c, o.i, t, joy > 0 ? 1 : 0) : (c.translate(0, joy > 0 ? -Math.abs(Math.sin(t * 8 + o.i)) * 9 : 0), penguin(c, o.i + 1, { look: clamp((cam.x - o.x) / 60, -1, 1), wave: joy > 0 ? 1 : Math.max(0, Math.sin(t * 1.300 + o.i)) * .4, happy: joy > 0 })))); }
    else if (k === 1) bird(c, o);
    else if (k === 2) {
      flat(c, o[0], z, o[2] * 1.200, K.shade);
      at(c, o[0], 0, z, () => {
        const r = o[2];
        if ((o[3] ?? .8) > 1) {
          c.fillStyle = '#ffe05a'; c.beginPath(); c.ellipse(0, -r * .25, r * 1.05, r * .45, 0, 0, 7); c.fill();
          c.fillStyle = '#ff4f76'; c.beginPath(); c.ellipse(0, -r * .85, r * 1.1, r * .62, 0, 0, 7); c.fill();
          c.fillStyle = '#ff85a2'; c.beginPath(); c.ellipse(0, -r * 1.02, r * .86, r * .38, 0, 0, 7); c.fill();
          c.fillStyle = '#fff'; c.beginPath(); c.arc(0, -r * 1.05, r * .24, 0, 7); c.fill();
        } else {
          c.fillStyle = '#7cc8f0'; c.beginPath(); c.moveTo(-r, 0); c.lineTo(-r * .7, -r * 1.900); c.lineTo(-r * .1, -r * 2.600); c.lineTo(r * .6, -r * 1.700); c.lineTo(r, 0); c.quadraticCurveTo(0, r * .5, -r, 0); c.fill();
          c.fillStyle = '#d8f3ff'; c.beginPath(); c.moveTo(-r, 0); c.lineTo(-r * .7, -r * 1.900); c.lineTo(-r * .1, -r * 2.600); c.lineTo(-r * .1, r * .2); c.fill();
        }
      });
    }
    else if (k === 3) { const x = walrus(g, o); flat(c, x, z, 24, K.shade); at(c, x, 0, z, () => tusk(c, t, Math.cos(g.t * o[2] + (o[3] ?? 0)) * o[1] * o[2], i)); }
    else if (k === 4) { flat(c, o.x, z, 7, K.shade); at(c, o.x, L.hole?.some((v) => z > v[1] && z < v[1] + v[3]) || L.ramp ? 14 : 0, z, () => fish(c, t + o.x)); }
    else if (k === 5) { const [x, z0, wd, ln, hi] = o, a = x - wd / 2, b = x + wd / 2; for (const s of [a, b]) { const A = [...proj(s, 0, z0)], B = [...proj(s, hi, z0 + ln)], D = proj(s, 0, z0 + ln); c.fillStyle = '#e8a83a'; c.beginPath(); c.moveTo(A[0], A[1]); c.lineTo(B[0], B[1]); c.lineTo(D[0], D[1]); c.fill(); } quad(c, a, b, z0, z0 + ln, '#ffd25a', 0, hi); for (let j = 0; j < 3; j++) { const v = z0 + 8 + j * ln / 3.400, y = (v - z0) / ln * hi, y2 = (v + 12 - z0) / ln * hi, A = [...proj(x - 12, y, v)], B = [...proj(x + 12, y, v)], D = proj(x, y2, v + 12); c.fillStyle = '#ff7a3a'; c.beginPath(); c.moveTo(A[0], A[1]); c.lineTo(B[0], B[1]); c.lineTo(D[0], D[1]); c.fill(); } }
    else if (k === 8) drawBank(c, o);
    else if (k === 9) drawFloe(c, o, K);
    else if (k === 6) { const fall = m.ditch ? -5 : 0; flat(c, m.x, z, 13, '#1c275030'); at(c, m.x, m.y + fall, z, () => { c.rotate(clamp(m.vx / 700, -.25, .25) + m.lean * .12); slider(c, who(), m.turn, t, { squash, scare: m.y > 6 }); }, 1.050); }
    else { flat(c, startX, 0, 14, '#1c275030'); const b = press ? power * .25 : charge ? power * .2 : 0; at(c, startX, 0, -b * 40, () => { c.rotate(aim * .8); slider(c, who(), press || charge ? 0 : Math.sin(t * .9) > .82 ? 3 : 0, t, { squash: b + Math.sin(t * 3) * .02 }); }, 1.050); }
  }
  c.fillStyle = '#fff'; for (const f of flakes) { f[1] += dt * .07 * f[2]; f[0] += Math.sin(t + f[2] * 9) * dt * .01; if (f[1] > 1) { f[1] = 0; f[0] = Math.random(); } c.globalAlpha = .75; c.beginPath(); c.arc(f[0] * w, f[1] * hh, f[2] * 2.200, 0, 7); c.fill(); } c.globalAlpha = 1; if (inPlay && state === 'slide' && m && !m.done && m.z < PINS - 40) leaners(c, w, hh, m.lean); fx.draw(c, dt); fx.after(c);
}
function bird(c, p) {
  const u = p.down, lift = u ? Math.max(0, Math.sin(Math.min(u * 5.500, 3.140))) * 20 : 0, near = g.me && !g.me.done && Math.abs(g.me.z - p.z) < 260; flat(c, p.x, p.z, 10, '#1c275028'); at(c, p.x, lift, p.z, () => { if (!u) { const hop = Math.max(0, Math.sin(t * (near ? 11 : 2.600) + p.i * 1.700)); c.translate(0, -hop * (near ? 5 : 2)); c.rotate(Math.sin(t * 2 + p.i) * .05); penguin(c, p.i, { wave: near ? 1 : Math.max(0, Math.sin(t * .9 + p.i * 2.200) - .5) * 2, look: Math.sin(t * .7 + p.i) * .7, happy: near, sq: hop * -.04 }); } else { c.translate(0, -9); c.rotate(p.turn + 1.570 * Math.min(1, u * 5)); c.translate(0, 17); penguin(c, p.i, { wave: .8 + Math.sin(t * 13 + p.i) * .4, happy: true }); } });
}
function lights(c, w) { if (calm) return; for (let k = 0; k < 3; k++) { c.beginPath(); for (let x = 0; x <= w; x += 24) c.lineTo(x, HZ * .3 + k * 22 + Math.sin(x * .008 + t * .5 + k) * 22); for (let x = w; x >= 0; x -= 24) c.lineTo(x, HZ * .3 + k * 22 + 46 + Math.sin(x * .008 + t * .5 + k + .5) * 26); c.fillStyle = ['#5affc040', '#5ad0ff38', '#c07aff30'][k]; c.fill(); } }
function guide(c) { const n = LINE() ? 13 : 5; for (let i = 1; i < n; i++) { const z = 24 + i * 36 + (t * 60) % 36, x = startX + Math.tan(aim) * z; if (Math.abs(x) > HALF) break; flat(c, x, z, 3.600, i < 3 + power * 10 ? '#ff5a6e' : '#ff5a6e50'); } const p = proj(startX, 0, -4), k = p[2], y = p[1] + 14, W = 34 * k; if (press || charge) { c.fillStyle = '#1c275060'; c.beginPath(); c.roundRect(p[0] - W / 2, y, W, 14, 7); c.fill(); c.fillStyle = power > .85 ? '#ff5a6e' : '#ffc93a'; c.beginPath(); c.roundRect(p[0] - W / 2 + 2, y + 2, Math.max(10, (W - 4) * power), 10, 5); c.fill(); } }
function leaners(c, w, hh, lean) { for (const s of [-1, 1]) { const x = w / 2 + s * Math.min(w / 2 - 46, 330), y = hh - 66, on = lean * s > .2; c.globalAlpha = on ? 1 : .7; c.fillStyle = on ? '#ff5a6e' : '#fff'; c.beginPath(); c.arc(x, y, on ? 36 : 32, 0, 7); c.fill(); c.strokeStyle = on ? '#fff' : '#ff5a6e'; c.lineWidth = 7; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(x - s * 6, y - 13); c.lineTo(x + s * 8, y); c.lineTo(x - s * 6, y + 13); c.stroke(); } c.globalAlpha = 1; }

// ---------- hands
const main = $('#main'), view = h('div', { class: 'full' }), club = h('div', { class: 'club' }), card = h('div', { class: 'titlecard', hidden: true }, h('div', { class: 'in' })), sheetEl = h('div', { class: 'sheet' }), top = h('div', { class: 'top', hidden: true }, sheetEl, button('Stop', () => clubhouse())), say = h('div', { class: 'say', role: 'status' }); main.append(view); S = stage(view, draw); view.append(top, say, card, club);
const spot = (e) => { const r = S.canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
S.canvas.addEventListener('pointerdown', (e) => { if (mode !== 'play' || press) return; const p = spot(e); press = { ...p, x0: p.x, y0: p.y, id: e.pointerId, aiming: state === 'aim', far: 0 }; S.canvas.setPointerCapture(e.pointerId); e.preventDefault(); });
S.canvas.addEventListener('pointermove', (e) => { if (press?.id !== e.pointerId) return; Object.assign(press, spot(e)); if (press.aiming && state === 'aim') { const dx = press.x - press.x0, dy = press.y - press.y0, back = dy >= 0 ? -1 : 1, d = Math.hypot(dx, dy); press.far = Math.max(press.far, d); aim = clamp(Math.atan2(dx * back, Math.max(Math.abs(dy), 30)) * .3, -.3, .3); const was = power; power = clamp(d / Math.min(210, S.h * .24), .12, 1); if (Math.floor(was * 9) !== Math.floor(power * 9)) sfx('stitch', { vol: .25, rate: .7 + power * .7 }); } });
for (const n of ['pointerup', 'pointercancel']) S.canvas.addEventListener(n, (e) => { if (press?.id !== e.pointerId) return; const p = press; press = null; if (p.aiming && state === 'aim') { if (p.far > 26 && n === 'pointerup') go(); else { power = .75; aim = 0; if (n === 'pointerup') tell('Pull back and let go. Or push forwards.'); } } });
const KEY = { ArrowLeft: 'left', ArrowRight: 'right', ' ': 'go', Enter: 'go', a: 'a', d: 'd', A: 'a', D: 'd' }; addEventListener('keydown', (e) => { const k = KEY[e.key]; if (!k || mode !== 'play' || !card.hidden || e.target.closest?.('button')) return; e.preventDefault(); if (k === 'go' && !held.has('go')) charge = 0; held.add(k); }); addEventListener('keyup', (e) => { const k = KEY[e.key]; if (!held.has(k)) return; held.delete(k); if (k === 'go' && mode === 'play' && state === 'aim' && charge > .05) go(); }); addEventListener('blur', () => held.clear());

// ---------- the clubhouse
let faces = [];
const isOpen = (i) => i % 7 === 0 || got[i - 1] !== undefined || got[i] !== undefined;
function plan(cv, i) {
  const c = cv.getContext('2d'), L = TRICKS[i], k = 88 / 120, Y = (z) => 168 - (z - 160) / 660 * 168;
  c.fillStyle = SKIES[PACKS[packOf(i)].sky].ice[0]; c.fillRect(0, 0, 88, 168); c.translate(44, 0);
  const box = (o, f) => { c.fillStyle = f; c.fillRect((o[0] - o[2] / 2) * k, Y(o[1] + o[3]), o[2] * k, Y(o[1]) - Y(o[1] + o[3])); };
  const dot = (x, z, r, f) => { c.fillStyle = f; c.beginPath(); c.arc(x * k, Y(z), r, 0, 7); c.fill(); };
  for (const o of L.hole ?? []) box(o, '#2f8fd0');
  for (const o of L.zip ?? []) box(o, o[5] > 0 && !o[4] ? '#5ae0a8' : o[5] < 0 ? '#9e9eff' : '#5fe0d0');
  for (const o of L.drift ?? []) box(o, '#fff');
  for (const o of L.ramp ?? []) box(o, '#ffc93a');
  for (const o of L.bank ?? []) { c.strokeStyle = '#ff5a6e'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(o[0] * k, Y(o[1])); c.lineTo(o[2] * k, Y(o[3])); c.stroke(); }
  for (const o of L.floe ?? []) { const x = (o[6] ?? 0) * k, y = Y(o[0]), w = o[3] * k, h2 = Math.max(5, o[4] * 168 / 660); c.fillStyle = '#fff'; c.strokeStyle = '#ff5a6e'; c.lineWidth = 2; c.fillRect(x - w / 2, y - h2 / 2, w, h2); c.strokeRect(x - w / 2, y - h2 / 2, w, h2); }
  for (const o of L.post ?? []) { if ((o[3] ?? .8) > 1) { dot(o[0], o[1], o[2] * k, '#ff5a7e'); dot(o[0], o[1], o[2] * k * .45, '#ffe05a'); } else dot(o[0], o[1], o[2] * k, '#7ab8e8'); }
  for (const o of L.walrus ?? []) dot((o[4] ?? 0) + 8, o[0], 11, '#9a6248');
  for (const o of L.fish ?? []) dot(...o, 3.2, '#ff8a2a');
  for (const o of L.at) { dot(...o, 5.8, '#2b3b6b'); dot(...o, 2.6, '#fff'); }
}
function laneBtn(i) {
  const L = TRICKS[i], m = h('canvas', { width: 88, height: 168 }); plan(m, i);
  return h('button', { type: 'button', class: `lane ${isOpen(i) ? '' : 'shut'}`, onclick: () => (isOpen(i) ? trick(i) : toast('Have a go at the lane before this one first.')) }, m, h('em', `#${i + 1}`), h('span', L.name), h('i', '★'.repeat(got[i] ?? 0)));
}
function clubhouse() {
  mode = 'club'; lane = null; game = null; state = 'aim'; look = 0; club.hidden = false; card.hidden = top.hidden = say.hidden = true; faces = [];
  const seg = (key, o) => h('div', { class: 'seg' }, o.map(([v, n]) => h('button', { type: 'button', 'aria-pressed': String(opt[key] === v), onclick: () => { opt[key] = v; keepOpt(); clubhouse(); } }, n)));
  const cv = h('canvas', { width: 600, height: 300 }), nm = h('h3'), sy = h('p'), show = () => { nm.textContent = SLIDERS[opt.who[0]].name; sy.textContent = SLIDERS[opt.who[0]].say; };
  const step1 = (d) => { let i = IDS.indexOf(opt.who[0]); do i = (i + d + IDS.length) % IDS.length; while (!has(IDS[i])); opt.who = opt.who.map(() => IDS[i]); keepOpt(); show(); sfx('squeak'); squash = .3; };
  show(); faces = [cv.getContext('2d')];
  const unlocked = IDS.filter(has).length, nx = IDS.find((k) => !has(k));
  const indices = pack === 'all' ? TRICKS.map((_, i) => i) : Array.from({ length: PACKS[pack].count }, (_, k) => PACKS[pack].start + k);
  const pickPack = (p) => { pack = p; sfx('tap', { vol: .45 }); clubhouse(); };
  club.replaceChildren(h('div',
    h('h1', 'Penguin Bowling'),
    h('div', { class: 'locker' },
      cv,
      h('div', { class: 'pickb' }, iconButton('back', 'Penguin before', () => step1(-1)), nm, iconButton('next', 'Next penguin', () => step1(1))),
      h('div', { class: 'roster' }, `${unlocked} of ${IDS.length} penguins ready`),
      sy,
      nx && h('small', `${SLIDERS[nx].need - stars()} more stars and ${SLIDERS[nx].name} joins in`),
      h('label', 'How many players?'), seg('players', [1, 2, 3, 4].map((n) => [n, String(n)])),
      h('label', 'Sides of the lane'), seg('help', [['bumpers', 'Bouncy'], ['line', 'Ditches'], ['proper', 'No dots']])),
    h('div',
      h('div', { class: 'games' },
        h('button', { type: 'button', class: 'gm', onclick: () => tenpin(5) }, 'Short game', h('small', 'Five turns each')),
        h('button', { type: 'button', class: 'gm', style: 'background:linear-gradient(#ffcf5a,#ffab1f);color:#5a3400', onclick: () => tenpin(10) }, 'Proper game', h('small', best ? `Ten turns each. Your best is ${best}` : 'Ten turns each'))),
      h('div', { class: 'headbar' }, h('h2', `Trick lanes (${TRICKS.length})`), h('span', { class: 'starbadge' }, `★ ${stars()} / ${MAX_STARS}`)),
      h('div', { class: 'packs', role: 'tablist', 'aria-label': 'Trick lane packs' },
        ...PACKS.map((p, idx) => h('button', { type: 'button', 'aria-pressed': String(pack === idx), onclick: () => pickPack(idx) }, `${idx + 1}. ${p.name}`, h('small', `${packStars(p)}/${p.count * 3}`))),
        h('button', { type: 'button', 'aria-pressed': String(pack === 'all'), onclick: () => pickPack('all') }, `All ${TRICKS.length}`)),
      h('div', { class: 'lanes pop-in' }, indices.map(laneBtn)))));
}
setInterval(() => { const c = faces[0]; if (mode !== 'club' || document.hidden || !c) return; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, 600, 300); c.fillStyle = '#1c275025'; c.beginPath(); c.ellipse(300, 236, 92, 16, 0, 0, 7); c.fill(); c.translate(300 + Math.sin(t * .8) * 40, 238); c.scale(7.200, 7.200); squash *= .9; slider(c, opt.who[0], 3.140 + Math.sin(t * .8) * .9 + (Math.sin(t * .31) > .9 ? t * 6 : 0), t, { squash: squash + Math.sin(t * 3) * .02 }); }, 33);
clubhouse(); document.fonts?.load('400 20px "Bagel Fat One"').then(() => { backKey = ''; });
