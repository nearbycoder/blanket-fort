import { h, $, ready, stage, keys, button, save, sound, modal, rnd, pick, shuffle, calm, clamp } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks, picture, stamp } from '/shared/scenery.js';
import { bunny } from '/shared/art.js';
import { use, P, O, B, L, put, mix } from './ink.js';
import { THINGS, bird, person, rider, balloon } from './things.js';
import { JOURNEYS, SIGHTS, RIDERS, PEOPLE } from './journeys.js';
const me = await ready, pilot = picture(bunny(me?.bunny ?? { fluff: '#ffd6ea', ears: 'up' }), 160), fx = sparks();
const stars = await save.get('stars', {}), seen = new Set(await save.get('seen', [])), riders = new Set(await save.get('riders', [])), mine = await save.get('balloon', { pattern: 'stripes', cols: ['#e8483f', '#ffd04a', '#3f9fdc'] });
const TALL = {
  tree: 90, pine: 120, palm: 125, house: 105, shop: 130, church: 210, clock: 205, castle: 220, windmill: 170, sheep: 45,
  tractor: 75, scarecrow: 100, train: 75, boat: 100, whale: 110, dolphin: 90, lighthouse: 190, cabin: 90, goat: 60, snowman: 100,
  waterfall: 200, tent: 120, bigwheel: 220, fireworks: 60, owl: 60, eagle: 60, lights: 0, meteor: 0,
  cherrytree: 100, teahouse: 90, pagoda: 190, koipond: 40, archbridge: 95, crane: 95, bazaar: 110, camel: 75, pyramid: 135,
  sphinx: 85, sundial: 95, oasis: 75, maple: 100, barn: 130, pumpkin: 50, haystack: 65, redfox: 50, coveredbridge: 95,
  highlandcow: 55, stonecircle: 85, heron: 85, viaduct: 90, watermill: 110, stag: 90, stiltshack: 115, coral: 60, seaturtle: 50,
  catamaran: 110, pelican: 85, mantaray: 55, cactus: 115, roadrunner: 55, rockarch: 125, observatory: 100, condor: 60,
  iceberg: 135, narwhal: 90, icebreaker: 105, igloo: 60, polarbear: 55, puffin: 50, walrus: 50, treehouse: 145, sloth: 90,
  temple: 115, toucan: 60, geyser: 150, volcano: 160, cablecar: 145, dragonboat: 60, harbourcrane: 170, buoy: 65,
  tallship: 155, seastack: 155, windturbine: 215, kite: 80, airship: 85, biplane: 60
};
const WATER_THINGS = new Set(['boat', 'whale', 'dolphin', 'archbridge', 'oasis', 'coral', 'seaturtle', 'catamaran', 'mantaray', 'iceberg', 'narwhal', 'icebreaker', 'walrus', 'dragonboat', 'buoy', 'tallship', 'seastack']);
const BACK_THINGS = new Set(['whale', 'dolphin', 'narwhal', 'lights', 'meteor', 'waterfall']);
const CLIP_WATER = new Set(['whale', 'dolphin', 'narwhal']);
const RIDER_SFX = {
  goose: 'duck', duck: 'duck', cat: 'cat', kid: 'sheep', owlet: 'owl',
  tanuki: 'giggle', fennec: 'squeak', squirrel: 'squeak', terrier: 'dog', turtle: 'bubble',
  armadillo: 'giggle', puffin: 'bird', monkey: 'giggle', gecko: 'squeak', frog: 'frog',
  seal: 'splash', cloudsheep: 'sheep', crab: 'giggle'
};
const THUMB_PAIR = {
  meadow: ['windmill', 'sheep'], town: ['castle', 'shop'], sea: ['lighthouse', 'boat'], peaks: ['pine', 'snowman'],
  festival: ['tent', 'bigwheel'], night: ['house', 'owl'], blossom: ['pagoda', 'cherrytree'], desert: ['pyramid', 'camel'],
  autumn: ['barn', 'maple'], rainy: ['watermill', 'highlandcow'], lagoon: ['stiltshack', 'catamaran'], canyon: ['rockarch', 'cactus'],
  fjord: ['igloo', 'iceberg'], jungle: ['temple', 'treehouse'], volcano: ['volcano', 'geyser'], lanterns: ['pagoda', 'dragonboat'],
  storm: ['lighthouse', 'tallship'], cloudkingdom: ['windturbine', 'observatory'], surprise: ['clock', 'palm']
};
let J = null, b, jobs = [], things = [], flocks = [], crowd = [], guest = null, t = 0, S, cam = { x: 0, y: 300 }, burning = false, held = false, state = 'map', z = 1, noteT = 0, flameSound = null, clouds = [], basket = [];

// ---------- the land and the wind
const land = (x) => { const a = J.land; if (x <= a[0][0]) return a[0][1]; for (let i = 1; i < a.length; i++) if (x <= a[i][0]) { const u = (x - a[i - 1][0]) / (a[i][0] - a[i - 1][0]); return a[i - 1][1] + (a[i][1] - a[i - 1][1]) * u * u * (3 - 2 * u); } return a.at(-1)[1]; };
const floor = (x) => Math.max(0, land(x)), top = () => J.winds.at(-1)[0];
const wind = (y) => { let was = J.winds[0][1], from = 0; for (const [to, v] of J.winds) { if (y < to) { const u = clamp((y - from) / 40, 0, 1); return from ? was + (v - was) * u : v; } was = v; from = to; } return was; };
const near = (a, n) => Math.abs(a - b.x) < n;
function start(j) {
  J = { ...j }; state = 'fly'; b = { x: j.from, y: floor(j.from), vx: 0, vy: 0, heat: .3, squash: 0, burn: 0, r: 0, down: true, wet: 0, tail: 0 }; fly.hidden = false; map.hidden = true; note.hidden = true; basket = [];
  jobs = j.parcels.map(([who, x]) => ({ who, x, done: false, drop: null, glad: 0 }));
  things = j.things.map(([k, x, up]) => ({ k, x, y: up ?? (WATER_THINGS.has(k) ? 0 : floor(x)), up, lit: !!(j.night || j.dusk), hit: 0, tall: TALL[k] ?? 60 }));
  flocks = (j.flock ?? []).map(([x, y, v]) => ({ x, y, v, with: false, honk: 0, kind: j.flockKind ?? 'goose' }));
  guest = j.rider && { who: j.rider[0], x: j.rider[1], y: j.rider[2], got: false };
  crowd = Array.from({ length: j.crowd ?? 0 }, (_, i) => ({ x: rnd(200, j.w - 200), y: rnd(260, 1050), s: rnd(.55, .9), p: ['stripes', 'zigzag', 'spots', 'stars', 'smile'][i % 5], c: shuffle(PAINTS).slice(0, 3), a: rnd(0, 6), vx: 0, vy: 0 }));
  clouds = Array.from({ length: Math.round(j.w / 330) }, () => ({ x: rnd(0, j.w), y: rnd(300, top()), s: rnd(.6, 1.5), d: rnd(.7, 1) })).sort((p, q) => p.d - q.d);
  cam = { x: b.x, y: b.y + 200 }; hudShow(); tell('Up we go', j.tip); sfx('go');
}
// A flight nobody has flown before
function surprise() {
  const w = 6400, dawn = pick([['#ff9ac0', '#fff0c9', '#d6a0c4', '#8fbf6a'], ['#5dc0e8', '#e2fff0', '#a5dcc0', '#7cc060'], ['#7a6ae0', '#ffd0e0', '#a89ae0', '#6fae8a']]), wet = Math.random() < .6, pts = [[0, 60]]; for (let x = 500; x < w; x += rnd(420, 700)) pts.push([Math.round(x), rnd(30, 200)]); pts.push([w, 90]);
  if (wet) { const i = Math.floor(rnd(3, pts.length - 4)); pts[i][1] = pts[i + 1][1] = -260; } const f = Math.random() < .5 ? 1 : -1, winds = [[rnd(190, 240), 60 * f], [rnd(420, 480), -95 * f], [rnd(690, 760), 125 * f], [rnd(950, 1000), -120 * f], [1400, 150 * f]], j = { id: 'surprise', name: 'Wherever', tip: 'Nobody has flown this one before.', sky: [dawn[0], dawn[1]], hill: [dawn[2], mix(dawn[2], '#1d2350', .12)], grass: [dawn[3], mix(dawn[3], '#1d4030', .3)], w, winds, land: pts, things: [], parcels: [], flock: [[rnd(900, 5000), rnd(350, 600), pick([-60, 60])]] };
  J = j; const dry = (x) => land(x) > 12 && land(x - 80) > 0 && land(x + 80) > 0, spots = []; for (let x = 160; x < w - 100; x += rnd(120, 210)) spots.push(Math.round(x)); const lots = shuffle(['tree', 'cherrytree', 'maple', 'house', 'barn', 'sheep', 'windmill', 'castle', 'church', 'clock', 'shop', 'tent', 'scarecrow', 'snowman', 'tractor', 'bigwheel', 'goat', 'palm', 'pine', 'cabin', 'pagoda', 'observatory', 'windturbine']);
  spots.forEach((x, i) => { if (dry(x)) j.things.push([i % 2 ? pick(['tree', 'pine', 'sheep', 'house', 'maple', 'cherrytree']) : lots[i % lots.length], x]); else if (land(x) < -40 && Math.random() < .7) j.things.push([pick(['boat', 'whale', 'dolphin', 'catamaran', 'seaturtle']), x]); });
  const homes = shuffle(spots.filter((x) => dry(x) && x > 400 && x < w - 400)), far = []; for (const x of homes) if (far.every((q) => Math.abs(q - x) > 700) && far.length < 5) far.push(x); const who = shuffle(Object.keys(PEOPLE).filter((p) => !['sailor', 'keeper', 'captain'].includes(p))); j.from = far.pop(); j.picnic = far.pop() + 40; j.parcels = far.map((x, i) => [who[i], x + 40]); j.rider = [pick(Object.keys(RIDERS)), rnd(800, w - 800), rnd(380, 700)]; return j;
}

// ---------- flying
function tick(dt) {
  t += dt; for (const o of things) o.hit = Math.max(0, o.hit - dt * 1.6); if (state !== 'fly' && state !== 'land') return;
  burning = state === 'fly' && (held || keys.has('jump') || keys.has('up') || keys.has('go')); b.burn += ((burning ? 1 : 0) - b.burn) * Math.min(1, dt * 12);
  if (burning) { b.heat = Math.min(1, b.heat + dt * .78); flameSound ??= sfx('fire', { vol: .7, loop: true }); if (b.y > top() - 90) b.heat = Math.min(b.heat, .42); } else if (flameSound) { flameSound.stop(); flameSound = null; }
  b.heat = Math.max(b.down ? .3 : .02, b.heat - (.075 + b.heat * .15) * dt); go.classList.toggle('on', burning);
  const v = (b.heat - .45) * 270; b.vy += (v - b.vy) * Math.min(1, dt * 1.5); const g = floor(b.x), high = b.y - g, w = wind(b.y) * (high < 70 ? .45 + .55 * high / 70 : 1) * (flocks.some((f) => f.with) ? 1.2 : 1); let push = w;
  if (jobs.every((o) => o.done) && near(J.picnic, 420) && high < 340) { const k = (1 - high / 340) * .85 + .15; push += (clamp((J.picnic - b.x) * .7, -70, 70) - push) * k; } // a kind little breeze blows towards the sandwiches
  if (b.x < 120) push = Math.max(push, 40); if (b.x > J.w - 120) push = Math.min(push, -40); b.vx += ((b.down ? 0 : push) - b.vx) * Math.min(1, dt * (b.down ? 5 : .9)); b.x = clamp(b.x + b.vx * dt, 20, J.w - 20); b.y += b.vy * dt; b.r += ((w - b.vx) * .0022 - b.r) * Math.min(1, dt * 3); b.squash *= 1 - Math.min(1, dt * 5); b.tail += (b.vx - b.tail) * dt * 2;
  const g2 = floor(b.x), wet = land(b.x) < 0; if (b.y <= g2) { b.y = g2; if (b.vy < -26) { const hard = -b.vy; b.vy = hard * .34; b.squash = Math.min(1.6, hard / 60); if (wet) { sfx('splash', { vol: .7 }); fx.burst(...at(b.x, 6), { n: 18, colours: ['#fff', '#aee6ff'], shapes: ['dot'], speed: 200 }); } else { sfx('bounce', { vol: Math.min(.8, hard / 110) }); fx.burst(...at(b.x, g2), { n: 8, colours: ['#fff8', '#c9e8a0'], shapes: ['dot'], speed: 90, gravity: 60 }); } for (const o of things) if (o.k === 'sheep' && near(o.x, 260)) { o.hit = 1; sfx('sheep', { vol: .5 }); } } else { b.vy = Math.max(0, b.vy); if (!b.down) landed(wet); b.down = true; } } else if (b.y > g2 + 6) b.down = false;
  if (b.down && state === 'fly' && !wet && near(J.picnic, 320) && jobs.every((o) => o.done)) { J.picnic += Math.sign(b.x - J.picnic) * dt * 95; if (near(J.picnic, 40)) landed(false); } // close enough: they bring the blanket to you
  // treetops tickle
  for (const o of things) if (/tree|pine|palm|maple/.test(o.k) && near(o.x, 40) && b.y < o.y + o.tall - 12 && b.y > o.y + 26) { b.vy = Math.max(b.vy, 74); b.heat = Math.max(b.heat, .55); if (o.hit < .3) { sfx('brush-dust'); sfx('bird', { vol: .5 }); fx.burst(...at(o.x, o.y + 70), { n: 14, colours: o.k === 'cherrytree' ? ['#ffb4cf', '#ffdce8', '#fff'] : o.k === 'maple' ? ['#ea6a28', '#f7b238', '#c83f28'] : ['#7cc765', '#3f9148', '#ffb0c0'], shapes: ['dot'], speed: 170 }); } o.hit = 1; b.squash = .6; }
  for (const o of jobs) { o.glad = Math.max(0, o.glad - dt); if (!o.done && !o.drop && near(o.x, 135) && b.y - floor(o.x) < 330) { o.drop = { x: b.x, y: b.y - 6, vx: (o.x - b.x) * .5 }; sfx('whoosh'); } if (o.drop) { const d = o.drop; d.y -= 95 * dt; d.x += (o.x - d.x) * dt * 1.6; if (d.y < floor(o.x) + 50) { o.drop = null; o.done = true; o.glad = 5; sfx('good'); sound.chime(jobs.filter((q) => q.done).length + 1); fx.burst(...at(o.x, floor(o.x) + 60), { n: 22, shapes: ['heart', 'star'], colours: ['#ff8fc4', '#ffd66b', '#fff'], size: 7 }); hudShow(); if (jobs.every((q) => q.done)) tell('All delivered', 'Now find the picnic blanket and set her down.'); } } }
  if (guest && !guest.got && Math.hypot(guest.x - b.x, guest.y - b.y - 20) < 95) { guest.got = true; basket.push(guest.who); riders.add(guest.who); save.set('riders', [...riders]); sfx(RIDER_SFX[guest.who] ?? 'giggle'); sound.chime(3); tell(RIDERS[guest.who], 'hopped into the basket. Nobody was asked.'); hudShow(); fx.burst(...at(b.x, b.y + 30), { n: 16 }); }
  for (const f of flocks) { f.honk -= dt; if (f.with) { f.x += (b.x + 130 - f.x) * dt * 1.4; f.y += (b.y + 60 + Math.sin(t) * 20 - f.y) * dt * 1.4; } else { f.x += f.v * dt; if (f.x < -100) f.x = J.w + 80; if (f.x > J.w + 100) f.x = -80; } const d = Math.hypot(f.x - b.x, f.y - b.y - 80); if (d < 170 && f.honk <= 0) { f.honk = rnd(4, 8); sfx(f.kind === 'goose' ? 'duck' : 'bird', { vol: .6 }); fx.words(...at(f.x, f.y + 40), f.kind === 'goose' ? 'Honk' : 'Squawk', '#fff', 14); if (!f.with && d < 150) { f.with = true; f.v = Math.abs(f.v); spot(SIGHTS[f.kind] ? f.kind : 'goose'); } } }
  for (const o of crowd) { const hh = Math.max(o.y, floor(o.x) + 120); o.vx += (wind(hh) * .5 - o.vx) * dt; o.vy += (Math.sin(t * .3 + o.a) * 16 - o.vy) * dt; o.x += o.vx * dt; o.y = Math.max(hh, o.y + o.vy * dt); if (o.x < 60) o.vx = 60; if (o.x > J.w - 60) o.vx = -60; const dx = b.x - o.x, dy = b.y - o.y, d = Math.hypot(dx, dy); if (d < 118 * (.4 + o.s * .6) && d) { b.vx += dx / d * 60; b.vy += dy / d * 30; o.vx -= dx / d * 90; o.vy -= dy / d * 50; b.squash = .8; sfx('squeak', { vol: .5 }); sfx('boing', { vol: .4 }); fx.words(...at(o.x, o.y + 150), pick(['Sorry!', 'After you', 'Lovely evening', 'Boing', 'Hello up here']), '#fff', 13); spot('balloon'); } }
  for (const o of things) if (SIGHTS[o.k] && !seen.has(o.k) && near(o.x, 210) && (o.up || b.y - o.y < 520)) spot(o.k);
  if (noteT > 0 && (noteT -= dt) <= 0) note.hidden = true;
}
function spot(k) { if (!SIGHTS[k] || seen.has(k)) return; seen.add(k); save.set('seen', [...seen]); sfx('camera', { vol: .6 }); tell(SIGHTS[k][0], SIGHTS[k][1], 6); bookBtn.textContent = `Scrapbook ${seen.size}`; }
function tell(a, text, s = 4.5) { note.replaceChildren(h('b', a), text); note.hidden = false; note.style.animation = 'none'; void note.offsetWidth; note.style.animation = ''; noteT = s; }
function landed(wet) { if (state !== 'fly') return; if (Math.abs(b.x - J.picnic) < 130 && !wet) { state = 'land'; held = false; const all = jobs.every((o) => o.done), n = 1 + all + !!guest?.got; sound.win(); sfx('applause', { vol: .5 }); setTimeout(() => finish(all, n), calm ? 200 : 1700); } else if (wet) tell('Splash', 'The basket floats. Warm her up and off we go.', 3); }
function finish(all, n) {
  const best = Math.max(stars[J.id] ?? 0, n); stars[J.id] = best; save.set('stars', stars); const i = JOURNEYS.findIndex((j) => j.id === J.id), next = JOURNEYS[i + 1];
  card.firstChild.replaceChildren(h('h1', all ? 'Sandwiches!' : 'A fine landing'), pips(n, 40), h('p', all ? (guest?.got ? `Every parcel delivered, and ${RIDERS[guest.who]} is eating the crusts.` : 'Every parcel delivered. Somebody up in the sky was hoping for a lift, too.') : `There ${jobs.filter((o) => !o.done).length === 1 ? 'is one parcel' : 'are some parcels'} still in the basket. Fly back up, or stay and eat?`), h('div', { class: 'row', style: 'justify-content:center' }, ...[!all && button('Back up', () => { card.hidden = true; state = 'fly'; b.heat = .75; b.down = false; b.vy = 40; b.y += 8; }, { class: 'btn big' }), all && button(J.id === 'surprise' ? 'Fly somewhere new' : next ? 'Next journey' : 'Fly somewhere new', () => { card.hidden = true; start(J.id === 'surprise' || !next ? surprise() : next); }, { class: 'btn big' }), button('The map', home, { class: 'btn soft' })].filter(Boolean))); card.hidden = false;
}

// ---------- painting
let W = 0, H = 0; const at = (x, y) => [W / 2 + (x - cam.x) * z, H / 2 - (y - cam.y) * z], hash = (n) => { const s = Math.sin(n * 127.1) * 43758.5; return s - Math.floor(s); };
function cloud(x, y, s, a, col = '#fff') { O(x - 40 * s, y + 6 * s, 30 * s, 20 * s, col); O(x + 38 * s, y + 8 * s, 32 * s, 19 * s, col); O(x - 8 * s, y - 8 * s, 36 * s, 28 * s, col); O(x + 18 * s, y - 2 * s, 28 * s, 22 * s, col); }
function sky(c, w, hh, j, high) {
  const g = c.createLinearGradient(0, 0, 0, hh), up = clamp(high / 1500, 0, 1); g.addColorStop(0, mix(j.sky[0], j.night ? '#050a24' : '#2f5fb8', up * .5)); g.addColorStop(1, mix(j.sky[1], j.sky[0], up * .55)); c.fillStyle = g; c.fillRect(0, 0, w, hh);
  if (j.night || j.dusk) for (let i = 0; i < 80; i++) { c.globalAlpha = (j.night ? .85 : .5) * (.5 + .5 * Math.sin(t * 1.5 + i * 2)); O(hash(i) * w, hash(i + 90) * hh * (j.night ? .8 : .45), 1.1 + hash(i + 7) * 1.4, 1.1 + hash(i + 7) * 1.4, '#fff'); } c.globalAlpha = 1;
  if (j.rainbow) {
    const cx = w * .52, cy = hh * .96, rad = Math.min(w, hh) * .78;
    c.globalAlpha = .34;
    ['#ff6b6b', '#ffa94d', '#ffe066', '#69db7c', '#4dabf7', '#b197fc'].forEach((col, i) => {
      c.strokeStyle = col; c.lineWidth = Math.max(6, rad * .032);
      c.beginPath(); c.arc(cx, cy, rad - i * Math.max(6, rad * .032), Math.PI, Math.PI * 2); c.stroke();
    });
    c.globalAlpha = 1;
  }
  const x = w * .8, y = hh * .2 + high * .03, k = Math.min(1, w / 520 + .1); put(x, y, () => { const x = 0, y = 0; if (j.night) { O(x, y, 46, 46, '#fff6d022'); O(x, y, 34, 34, '#fff3c4'); O(x - 10, y - 8, 7, 7, '#e8d9a0'); O(x + 12, y + 9, 5, 5, '#e8d9a0'); L(x - 8, y + 3, x - 3, y + 3, '#8a7a5a', 2); L(x + 7, y - 2, x + 12, y - 2, '#8a7a5a', 2); } else { const r = 36 + Math.sin(t) * 1.5; put(x, y, () => { for (let i = 0; i < 12; i++) put(0, 0, () => P('M-6-46L0-66 6-46z', '#fff3b0'), { r: i * .5236 + t * .08 }); }); O(x, y, r + 10, r + 10, '#fff6c055'); O(x, y, r, r, j.dusk ? '#ffd9a0' : '#ffe98a'); } }, { sx: k });
}
function weatherDraw(c, w, hh, kind) {
  if (!kind) return;
  const n = calm ? 16 : 36;
  if (kind === 'sunbeams') {
    c.globalAlpha = .11;
    for (let i = 0; i < 4; i++) {
      const x = w * (.18 + i * .22) + Math.sin(t * .25 + i) * 30;
      c.fillStyle = '#fff6c4'; c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 54, 0); c.lineTo(x - 120, hh); c.lineTo(x - 200, hh); c.fill();
    }
    c.globalAlpha = 1;
    return;
  }
  if (kind === 'mist') {
    c.globalAlpha = .22;
    for (let i = 0; i < 7; i++) {
      const x = ((hash(i) * (w + 300) + t * (10 + i * 3)) % (w + 300)) - 150, y = hh * (.62 + hash(i + 20) * .32);
      O(x, y, 120 + hash(i + 5) * 80, 22 + hash(i + 9) * 16, '#e6fff2');
    }
    c.globalAlpha = 1;
    return;
  }
  for (let i = 0; i < n; i++) {
    const u = (hash(i + 3) + t * (kind === 'rain' || kind === 'storm' ? .9 : kind === 'embers' || kind === 'lanterns' ? .14 : .22) * (.7 + hash(i + 11) * .6)) % 1;
    const bx = ((hash(i * 7) * (w + 120) + t * (kind === 'sand' ? 75 : kind === 'storm' ? -90 : kind === 'blossom' || kind === 'leaves' ? 32 : 12)) % (w + 120) + w + 120) % (w + 120) - 60;
    const by = (kind === 'embers' || kind === 'lanterns') ? hh * (1 - u) : hh * u;
    if (kind === 'blossom') { c.globalAlpha = .8; O(bx + Math.sin(t * 2 + i) * 14, by, 4.5, 2.8, i % 2 ? '#ffd2e4' : '#ffb0cc', t + i); }
    else if (kind === 'leaves') { c.globalAlpha = .85; O(bx + Math.sin(t * 2.3 + i) * 18, by, 5.5, 3, ['#e85a2a', '#f7b238', '#c83f28'][i % 3], t * 2 + i); }
    else if (kind === 'sand') { c.globalAlpha = .35; O(bx, by, 3, 2, '#ffe0a0'); }
    else if (kind === 'snow') { c.globalAlpha = .85; O(bx + Math.sin(t * 1.4 + i) * 12, by, 2.5 + hash(i) * 2.5, 2.5 + hash(i) * 2.5, '#fff'); }
    else if (kind === 'rain' || kind === 'storm') { c.globalAlpha = kind === 'storm' ? .5 : .38; const sl = kind === 'storm' ? -10 : -4; L(bx, by, bx + sl, by + 18, '#dff2ff', 1.8); }
    else if (kind === 'embers') { c.globalAlpha = .75 * (1 - u); O(bx + Math.sin(t * 3 + i) * 10, by, 2.8, 2.8, i % 2 ? '#ff8a2a' : '#ffe27a'); }
    else if (kind === 'lanterns' && i < 16) {
      const lx = bx + Math.sin(t * .7 + i) * 14;
      c.globalAlpha = .25; O(lx, by, 14, 14, '#ffb85a');
      c.globalAlpha = .9; B(lx - 5, by - 7, 10, 13, 3, '#ff8a42'); O(lx, by - 1, 3.5, 4.5, '#fff3b0');
    }
  }
  c.globalAlpha = 1;
}
function hills(c, w, hh, j, k, base, amp, col, seed, stitch) { c.fillStyle = col; c.beginPath(); c.moveTo(-10, hh); const off = cam.x * k * z, y0 = hh / 2 + cam.y * z * k * .9 + base, y = (x) => { const q = (x + off) * .0052 + seed; return y0 - (Math.sin(q) + Math.sin(q * 2.3 + 1) * .5) * amp - (j.snow ? Math.abs(Math.sin(q * 1.7)) * amp * 1.6 : 0); }; for (let x = -10; x <= w + 20; x += 16) c.lineTo(x, y(x)); c.lineTo(w + 20, hh); c.fill(); if (stitch) { c.strokeStyle = '#ffffff50'; c.lineWidth = 2.5; c.setLineDash([9, 9]); c.beginPath(); for (let x = -10; x <= w + 20; x += 16) c.lineTo(x, y(x) + 11); c.stroke(); c.setLineDash([]); } }
function streaks(c) { // each wind has its own colour and arrows, so you can see which way it goes
  let from = 0; const x0 = cam.x - W / 2 / z, x1 = cam.x + W / 2 / z, wide = x1 - x0 + 500; J.winds.forEach(([to, v], i) => { const mid = b.y >= from && b.y < to && !b.down, col = v > 0 ? '#fff0b0' : '#bfe4ff'; for (let n = 0; n < 7; n++) { const y = from + (to - from) * (.14 + .72 * hash(n + i * 9)), u = hash(n * 3 + i * 17) * wide + t * v * 1.5 * (.8 + hash(n) * .4), x = x0 - 250 + ((u - x0 * .999) % wide + wide) % wide, [X, Y] = at(x, y); if (Y < -40 || Y > H + 40 || y < land(x) + 40) continue; const s = Math.sign(v), len = (50 + Math.abs(v) * .5) * z; c.globalAlpha = mid ? .95 : .42; c.strokeStyle = col; c.lineWidth = mid ? 4 : 3; c.lineCap = c.lineJoin = 'round'; c.beginPath(); for (let q = 0; q <= 6; q++) c.lineTo(X - s * len * (1 - q / 6), Y + Math.sin(t * 3 + n + q) * 3.5); c.stroke(); c.beginPath(); c.moveTo(X - s * 9, Y - 8); c.lineTo(X + s * 3, Y + Math.sin(t * 3 + n + 6) * 3.5); c.lineTo(X - s * 9, Y + 9); c.stroke(); } from = to; }); c.globalAlpha = 1;
}
function ground(c, w, hh) {
  const x0 = cam.x - w / 2 / z, step = 14 / z; const line = (dy) => { c.beginPath(); c.moveTo(-20, hh + 10); for (let x = x0 - step; x < x0 + w / z + step * 2; x += step) { const [X, Y] = at(x, land(x)); c.lineTo(X, Y + dy); } c.lineTo(w + 20, hh + 10); };
  if (J.land.some((p) => p[1] < 0)) { const [, y] = at(0, 0), col = J.waterCol ?? (J.night ? ['#2f4f96', '#1a2f6e'] : ['#36b3d6', '#1b7fb5']); for (let k = 0; k < 4; k++) { c.fillStyle = mix(col[0], col[1], k / 3); c.beginPath(); c.moveTo(0, hh + 5); for (let x = 0; x <= w + 12; x += 12) c.lineTo(x, y + k * 20 * z + Math.sin((x / z + x0) * .035 + t * (1.4 - k * .3) + k * 2) * 4 * z); c.lineTo(w + 12, hh + 5); c.fill(); } }
  const g = c.createLinearGradient(0, at(0, 200)[1], 0, at(0, -120)[1]); g.addColorStop(0, J.grass[0]); g.addColorStop(1, J.grass[1]); line(0); c.fillStyle = g; c.fill(); if (J.snow) { c.save(); line(0); c.clip(); const [, y] = at(0, J.snow); c.fillStyle = '#fbfdff'; c.beginPath(); c.moveTo(-10, -10); for (let x = -10; x < w + 30; x += 22) c.lineTo(x, y + Math.sin((x / z + x0) * .05) * 16); c.lineTo(w + 30, -10); c.fill(); c.restore(); }
  c.strokeStyle = '#ffffff45'; c.lineWidth = 5 * z; c.beginPath(); for (let x = x0 - step; x < x0 + w / z + step * 2; x += step) { const [X, Y] = at(x, land(x)); c.lineTo(X, Y + 2); } c.stroke();
  // little stitched fields and flowers
  for (let i = Math.floor(x0 / 62); i < (x0 + w / z) / 62 + 1; i++) { const x = i * 62 + hash(i) * 30, y = land(x); if (y < 4) continue; const [X, Y] = at(x, y - 24 - hash(i + 3) * 60); if (hash(i + 9) < .6 && !(J.snow && y > J.snow)) { const col = J.night ? '#8fb0e0' : pick2(i); O(X, Y, 4 * z, 4 * z, col); O(X + 5 * z, Y + 3 * z, 3 * z, 3 * z, col); O(X + 2 * z, Y + 1 * z, 2 * z, 2 * z, '#fff6'); } else L(X, Y, X + 18 * z, Y - 2, '#ffffff38', 3 * z); }
}
const pick2 = (i) => ['#ffd23a', '#fff', '#ff9ac8', '#ffb060'][i & 3];
function draw(c, w, hh, dt) {
  W = w; H = hh; use(c); tick(dt); if (state === 'map') { drawMap(c, w, hh); return; }
  z = clamp(Math.min(w / 880, hh / 720), .62, 1.2); const tx = clamp(b.x + b.vx * 1.1, w / 2 / z, Math.max(w / 2 / z, J.w - w / 2 / z)), ty = Math.max(b.y + 40, (hh / 2 - 165) / z); cam.x += (tx - cam.x) * Math.min(1, dt * 2.4); cam.y += (ty - cam.y) * Math.min(1, dt * 2.6);
  sky(c, w, hh, J, cam.y); hills(c, w, hh, J, .12, -70, 46, mix(J.hill[0], J.sky[1], .45), 1, false); for (const o of clouds) { if (o.d > .85) continue; const [x, y] = at(o.x + Math.sin(t * .05 + o.x) * 60, o.y), X = w / 2 + (x - w / 2) * .8; c.globalAlpha = J.night ? .16 : .6; if (X > -90 && X < w + 90) cloud(X, y, o.s * z); } c.globalAlpha = 1;
  hills(c, w, hh, J, .3, -26, 40, J.hill[0], 3, true); hills(c, w, hh, J, .52, 6, 30, J.hill[1], 5, true); streaks(c); fx.before(c);
  const show = (o) => { if (!THINGS[o.k]) return; const [X, Y] = at(o.x, o.y), far = o.k === 'lights' ? 700 : ['train', 'lighthouse', 'fireworks', 'condor', 'eagle', 'airship', 'biplane', 'viaduct'].includes(o.k) ? 400 : 240; if (X < -far * z || X > w + far * z) return; put(X, Y + 4 * z, () => THINGS[o.k](t, o), { sx: z }); };
  for (const o of things) if (BACK_THINGS.has(o.k)) show(o); ground(c, w, hh); for (const o of things) if (!BACK_THINGS.has(o.k)) show(o);
  if (J.land.some((p) => p[1] < 0)) for (const o of things) if (CLIP_WATER.has(o.k)) { const [X, Y] = at(o.x, 0); c.save(); c.beginPath(); c.rect(X - 200 * z, Y - 300 * z, 400 * z, 306 * z); c.clip(); show(o); c.restore(); }
  { const [X, Y] = at(J.picnic, floor(J.picnic)); if (X > -200 && X < w + 200) put(X, Y, () => { c.save(); c.beginPath(); c.moveTo(-112, 4); c.lineTo(-86, -12); c.lineTo(86, -12); c.lineTo(112, 4); c.closePath(); c.fillStyle = '#fff'; c.fill(); c.clip(); c.fillStyle = '#e8483f'; for (let i = -6; i < 7; i++) if (i & 1) c.fillRect(i * 19 - 9, -14, 19, 20); c.fillStyle = '#e8483f55'; c.fillRect(-120, -5, 240, 5); c.restore(); B(-78, -34, 34, 22, 5, '#b5743a'); P('M-76-32q15-26 30 0', null, '#8a5226', 4); O(58, -18, 15, 6, '#ffe0a0'); O(58, -23, 11, 7, '#ff9ac8'); O(58, -30, 3.5, 3.5, '#dc3f38'); P('M76-14v-14h12v14z', '#7af0ff'); person('farmer', t, state === 'land'); }, { sx: z }); }
  for (const o of jobs) { const [X, Y] = at(o.x, floor(o.x)); if (X > -120 && X < w + 120) put(X, Y, () => { if (o.who === 'sailor' && !things.some((q) => Math.abs(q.x - o.x) < 40 && ['boat', 'catamaran', 'icebreaker'].includes(q.k))) THINGS.boat(t, { x: 1, lit: J.night }); person(o.who, t, o.glad > 0 || o.drop); if (o.done) B(16, -16, 18, 16, 3, '#d9985a'); }, { sx: z }); if (o.drop) { const [x, y] = at(o.drop.x, o.drop.y); put(x, y, () => { P('M-26-30q26-34 52 0-8-7-13 0-13-8-26 0-6-7-13 0z', '#ff6f7f', '#fff', 2); L(-24, -30, 0, -6, '#fff', 1.5); L(24, -30, 0, -6, '#fff', 1.5); parcel(0, 0); }, { sx: z, r: Math.sin(t * 3) * .15 }); } }
  for (const o of clouds) { if (o.d <= .85) continue; const [x, y] = at(o.x, o.y); c.globalAlpha = J.night ? .2 : .72; if (x > -110 && x < w + 110) cloud(x, y, o.s * z); } c.globalAlpha = 1;
  for (const o of crowd) { const [x, y] = at(o.x, o.y); if (x > -120 && x < w + 120) put(x, y - 22 * z, () => balloon(t, { pattern: o.p, cols: o.c, burn: Math.max(0, Math.sin(t * .7 + o.a * 3) * 2 - 1.2), lit: !!(J.night || J.dusk) }), { sx: o.s * z, r: Math.sin(t + o.a) * .04 }); }
  if (guest && !guest.got) { const [x, y] = at(guest.x, guest.y + Math.sin(t * 1.5) * 12); if (x > -90 && x < w + 90) put(x, y, () => { cloud(0, 8, .8, 1, J.night ? '#dfe6ff' : '#fff'); rider(guest.who, t); if (t % 3 < 1.2) { B(16, -52, 46, 25, 10, '#fff'); P('M22-30l-6 9 14-8z', '#fff'); c.fillStyle = '#1d2350'; c.font = '700 14px Andika'; c.textAlign = 'center'; c.fillText('Lift?', 39, -35); } }, { sx: z * 1.15 }); }
  for (const f of flocks) [[0, 0], [-34, 16], [34 - 100, 32], [-34, -14], [-66, -28]].forEach(([dx, dy], i) => { const s = f.with ? 1 : Math.sign(f.v), [x, y] = at(f.x + dx * s, f.y + dy); if (x > -60 && x < w + 60) put(x, y, () => bird(t, i, f.kind), { sx: s * z * .72, sy: z * .72 }); });
  const [X, Y] = at(b.x, b.y); c.fillStyle = '#0a083030'; const [, gy] = at(b.x, floor(b.x)); c.beginPath(); c.ellipse(X, gy + 2, clamp(60 - (b.y - floor(b.x)) * .07, 16, 60) * z, 7 * z, 0, 0, 7); c.fill();
  put(X, Y - 21 * z, () => balloon(t, { ...mine, burn: b.burn, lit: J.night || J.dusk, squash: b.squash * Math.cos(t * 14), crew: () => { stamp(c, pilot, basket.length ? -9 : 0, -18 + Math.sin(t * 3), 44, { sx: b.vx < -4 ? -1 : 1 }); basket.forEach((r) => put(12, -12, () => rider(r, t), { sx: .72 })); jobs.filter((o) => !o.done).forEach((o, i) => put(-30 - (i % 2) * 2, 4 + i * 7, () => parcel(0, 0), { sx: .62, r: Math.sin(t * 2 + i) * .1 })); } }), { sx: z, r: b.r + Math.sin(t * 1.3) * .015 });
  { put(X, Y - 235 * z, () => { L(0, 0, 0, 28, '#6b4630', 3); const s = b.tail / 90; c.fillStyle = '#ffd23a'; c.beginPath(); c.moveTo(0, 0); for (let i = 1; i <= 5; i++) c.lineTo(i * 9 * s, Math.sin(t * 7 + i) * 3 * Math.abs(s) + (1 - Math.min(1, Math.abs(s))) * i * 3); for (let i = 5; i >= 0; i--) c.lineTo(i * 9 * s, 11 + Math.sin(t * 7 + i) * 3 * Math.abs(s) + (1 - Math.min(1, Math.abs(s))) * i * 3); c.fill(); }, { sx: z }); }
  weatherDraw(c, w, hh, J.weather);
  fx.draw(c, dt); fx.after(c); if (state === 'fly') { const todo = jobs.filter((o) => !o.done); for (const o of todo) point(c, o.x, floor(o.x) + 95, () => { parcel(0, 0); }, w, hh); if (!todo.length) point(c, J.picnic, floor(J.picnic) + 90, () => { B(-12, -9, 24, 18, 3, '#fff'); for (let i = 0; i < 6; i++) B(-12 + (i % 3) * 8 + (i > 2 ? 4 : 0), i > 2 ? 0 : -9, 4, 9, 0, '#e8483f'); }, w, hh); if (guest && !guest.got && !todo.length) point(c, guest.x, guest.y + 50, () => put(0, 9, () => rider(guest.who, t), { sx: .8 }), w, hh); }
}
const parcel = (x, y) => { B(x - 11, y - 9, 22, 18, 3, '#d9985a'); B(x - 2, y - 9, 4, 18, 0, '#e8483f'); B(x - 11, y - 2, 22, 4, 0, '#e8483f'); };
function point(c, wx, wy, icon, w, hh) { const [x, y] = at(wx, wy), off = x < 34 || x > w - 34 || y < 80 || y > hh - 20; if (!off) { put(x, y - 12 + Math.sin(t * 5) * 7, () => { P('M-13-8h26L0 14z', '#ffd23a', '#fff', 4); }); return; } const X = clamp(x, 40, w - 40), Y = clamp(y, 150, hh - 150), a = Math.atan2(y - Y, x - X) || 0; put(X, Y, () => { put(0, 0, () => P('M24-13L42 0 24 13z', '#ffd23a', '#fff', 3), { r: a }); O(0, 0, 26, 26, '#fffaf0'); icon(); }, { sx: 1 + Math.sin(t * 4) * .06 }); }
function drawMap(c, w, hh) { const j = { sky: ['#4aa8e0', '#ffe9d0'], hill: ['#a9d6b0', '#8cc48f'] }; cam.x += .4; z = 1; cam.y = 200; sky(c, w, hh, j, 0); for (let i = 0; i < 9; i++) { c.globalAlpha = .8; cloud(((hash(i) * 1500 + t * (6 + i * 2)) % (w + 240)) - 120, 80 + hash(i + 20) * hh * .7, .7 + hash(i + 5)); } c.globalAlpha = 1; hills(c, w, hh, j, .3, -20, 34, j.hill[0], 3, true); hills(c, w, hh, j, .6, 60, 30, j.hill[1], 5, true); for (let i = 0; i < 3; i++) { const x = ((t * (9 + i * 5) + i * 470) % (w + 200)) - 100; put(x, 230 + i * 130 + Math.sin(t * .7 + i) * 18, () => balloon(t, i ? { pattern: ['zigzag', 'smile'][i - 1], cols: [['#7a3fe0', '#ffd23a', '#ff8fc4'], ['#ffd23a', '#ff9a6a', '#2fb98a']][i - 1], burn: Math.max(0, Math.sin(t + i * 2)) } : { ...mine, burn: Math.max(0, Math.sin(t)) }), { sx: .62 + i * .1 }); } }

// ---------- the bits round the edge
const PAINTS = ['#e8483f', '#ff8a2a', '#ffd04a', '#6cc255', '#2fb98a', '#3f9fdc', '#26336f', '#7a3fe0', '#ff8fc4', '#fff6e2'];
const STAR = (on) => `<svg viewBox="0 0 24 24"><path d="M12 1.500l3.200 6.600 7.300 1-5.300 5 1.300 7.200L12 17.800l-6.500 3.500 1.300-7.200-5.300-5 7.300-1z" fill="${on ? '#ffc23a' : '#1d235022'}" stroke="${on ? '#d98a10' : 'none'}" stroke-width="1.500" stroke-linejoin="round"/></svg>`, pips = (n, size) => h('div', { class: 'pips', role: 'img', 'aria-label': `${n} of 3 stars`, svg: STAR(n > 0) + STAR(n > 1) + STAR(n > 2), style: size ? `--s:${size}px;justify-content:center;margin-bottom:8px;transform:scale(1.7)` : '' });
const view = h('div', { class: 'full' }), map = h('div', { class: 'map' }), fly = h('div', { hidden: true }), note = h('div', { class: 'note', hidden: true, role: 'status' }), jobBox = h('div', { class: 'jobs' }), card = h('div', { class: 'titlecard', hidden: true }, h('div', { class: 'in' }));
const go = h('button', { class: 'go', type: 'button', 'aria-label': 'Burner. Hold to go up', oncontextmenu: (e) => e.preventDefault(), svg: '<svg viewBox="0 0 48 48"><path d="M24 3c3 9 14 14 14 27a14 14 0 0 1-28 0c0-7 4-10 6-15 3 3 4 5 4 8 4-5 5-12 4-20z" fill="#fff"/><path d="M24 24c2 5 7 7 7 13a7 7 0 0 1-14 0c0-6 5-8 7-13z" fill="#ff8a2a"/></svg>' }), bookBtn = button(`Scrapbook ${seen.size}`, book, { class: 'btn soft' });
const hold = (on) => (e) => { if (state !== 'fly') return; if (on && e.type === 'pointerdown') e.preventDefault(); held = on; }; for (const el of [go]) el.addEventListener('pointerdown', hold(true)); addEventListener('pointerup', hold(false)); addEventListener('pointercancel', hold(false)); addEventListener('blur', () => { held = false; });
const face = (fn, k = 34, s = 1, up = 0) => { const cv = h('canvas', { width: k * 2, height: k * 2, style: `width:${k}px;height:${k}px` }), x = cv.getContext('2d'); use(x); x.scale(2, 2); x.translate(k / 2, k / 2 + up); x.scale(s, s); fn(); return cv; };
function hudShow() { jobBox.replaceChildren(...jobs.map((o) => { const el = face(() => person(o.who, 1, o.done), 38, .46, 17); el.className = o.done ? 'done' : ''; el.title = PEOPLE[o.who][0]; return el; }), ...(guest ? [(() => { const el = face(() => rider(guest.who, 1), 38, .85, 12); el.style.opacity = guest.got ? 1 : .35; el.title = guest.got ? RIDERS[guest.who] : 'Somebody wants a lift'; if (!guest.got) el.style.filter = 'brightness(0)'; return el; })()] : [])); }
fly.append(h('div', { class: 'hud' }, jobBox, button('Map', home, { class: 'btn soft', style: '--page:#fff9ec' })), note, go);
function home() { state = 'map'; held = false; flameSound?.stop(); flameSound = null; fly.hidden = true; card.hidden = true; map.hidden = false; showMap(); }
function thumb(j, i) {
  const cv = h('canvas', { width: 480, height: 264 }), x = cv.getContext('2d'), was = [W, H, z, J, { ...cam }, t];
  x.scale(2, 2); use(x); W = 240; H = 132; cam = { x: 200 + i * 300, y: 130 }; z = .8; t = 1.6 + i; J = j;
  sky(x, 240, 132, j, 0); cam.y = 60; hills(x, 240, 132, j, .3, 12, 15, j.hill[0], 3 + i, true);
  const g = x.createLinearGradient(0, 90, 0, 132);
  const wCol = j.waterCol ?? ['#36b3d6', '#1b7fb5'];
  g.addColorStop(0, j.sea ? wCol[0] : j.grass[0]); g.addColorStop(1, j.sea ? wCol[1] : j.grass[1]);
  x.fillStyle = g; x.fillRect(0, 104, 240, 30);
  const two = THUMB_PAIR[j.id] ?? ['tree', 'house'];
  two.forEach((k, n) => {
    const sc = Math.min(.55, 68 / (TALL[k] || 120));
    if (THINGS[k]) put(n ? 194 : 46, 108, () => THINGS[k](t, { x: 40, lit: j.night || j.dusk, hit: 0 }), { sx: sc });
  });
  put(124, 92, () => balloon(t, { ...(j.id === 'festival' ? { pattern: 'smile', cols: ['#ffd23a', '#ff9a6a', '#2fb98a'] } : mine), burn: .6, lit: j.night }), { sx: .44 });
  [W, H, z, J, cam, t] = was; return cv;
}
function showMap() {
  const any = { id: 'surprise', name: 'Wherever', sky: ['#ff9ac0', '#fff0c9'], hill: ['#d6a0c4', '#c090b8'], grass: ['#8fbf6a', '#5f8f4a'] };
  const tilts = [-1.6, 1.2, -.8, 1.7, -1.3, .9, -1];
  const anyIdx = JOURNEYS.length;
  map.replaceChildren(
    h('h1', 'Up, Up and Away'),
    h('p', 'A balloon goes where the wind goes. So find a wind you like.'),
    h('div', { class: 'cards' }, [...JOURNEYS, any].map((j, i) => h('button', {
      class: 'card', type: 'button',
      style: `--i:${Math.min(i, 12)};--r:${tilts[i % tilts.length]}deg`,
      onclick: () => start(i === anyIdx ? surprise() : j)
    }, thumb(j, i), j.name, h('small', i === anyIdx ? 'New every time' : pips(stars[j.id] ?? 0))))),
    h('div', { class: 'row', style: 'justify-content:center' }, button('Paint my balloon', paint), bookBtn)
  );
  map.scrollTop = 0;
}
function paint() {
  const cv = h('canvas', { width: 360, height: 420, style: 'width:180px;height:210px;margin:0 auto' }), x = cv.getContext('2d'), box = h('div'); let on = true; const loop = () => { if (!on) return; use(x); x.setTransform(2, 0, 0, 2, 0, 0); x.clearRect(0, 0, 180, 210); put(90, 178, () => balloon(t, { ...mine, burn: .5 + Math.sin(t * 2) * .5, crew: () => stamp(x, pilot, 0, -18, 44) }), { sx: .86, r: Math.sin(t) * .03 }); requestAnimationFrame(loop); };
  const fill = () => box.replaceChildren(h('div', { class: 'sew' }, ['stripes', 'zigzag', 'spots', 'stars', 'smile'].map((p) => h('button', { type: 'button', class: 'pat', 'aria-pressed': String(mine.pattern === p), onclick: () => { mine.pattern = p; sfx('flip-card'); keep(); } }, p[0].toUpperCase() + p.slice(1)))), ...['Balloon', 'Pattern', 'Trim'].map((n, i) => h('div', null, h('b', n), h('div', { class: 'sew' }, PAINTS.map((p) => h('button', { type: 'button', 'aria-label': p, style: `background:${p}`, 'aria-pressed': String(mine.cols[i] === p), onclick: () => { mine.cols[i] = p; sfx('brush'); keep(); } })))))), keep = () => { save.set('balloon', mine); fill(); };
  fill(); const d = modal('Paint my balloon', cv, box); d.addEventListener('close', () => { on = false; if (state === 'map') showMap(); }); loop();
}
function book() {
  const tell2 = h('p', { style: 'min-height:4.2em;margin:12px 0 0' }, 'Tap a picture.');
  modal(`Scrapbook: ${seen.size} of ${Object.keys(SIGHTS).length}`, h('div', { class: 'book' }, Object.entries(SIGHTS).map(([k, [n, f]]) => {
    const got = seen.has(k), cv = h('canvas', { width: 180, height: 150 }), x = cv.getContext('2d'), s = Math.min(.9, 58 / (TALL[k] || 66));
    use(x); x.scale(2, 2); x.fillStyle = got ? '#bfe6f7' : '#e8dcc4'; x.beginPath(); x.roundRect(0, 0, 90, 75, 8); x.fill(); x.clip();
    if (got) {
      if (/lights|meteor|fireworks|owl/.test(k)) { x.fillStyle = '#26336f'; x.fillRect(0, 0, 90, 75); }
      if (k === 'fireworks') put(45, 185, () => THINGS[k](.9, { x: 1 }), { sx: .3 });
      else if (k === 'lights') put(45, 60, () => THINGS[k](1, {}), { sx: .3 });
      else if (k === 'eagle') put(45, 38, () => put(-Math.cos(.4) * 190 * .7, 0, () => THINGS[k](1, {}), { sx: .7 }));
      else if (k === 'condor') put(45, 38, () => put(-Math.cos(.35) * 180 * .48, 0, () => THINGS[k](1, {}), { sx: .48 }));
      else if (k === 'airship') put(45, 36, () => put(-Math.sin(.3) * 110 * .48, 0, () => THINGS[k](1, {}), { sx: .48 }));
      else if (k === 'biplane') put(45, 42, () => put(-Math.sin(.5) * 140 * .62, 0, () => THINGS[k](1, {}), { sx: .62 }));
      else if (k === 'kite') put(45, 38, () => THINGS[k](1, { x: 0 }), { sx: .7 });
      else if (k === 'toucan') put(45, 56, () => THINGS[k](1, { x: 0 }), { sx: .9 });
      else if (k === 'cablecar') put(45, 88, () => THINGS[k](0, { x: 0 }), { sx: .5 });
      else if (k === 'train') put(45 + 270 * .5, 62, () => THINGS[k](1, {}), { sx: .5 });
      else if (k === 'dolphin') put(45, 62, () => THINGS[k](.6, { x: 0 }), { sx: .5 });
      else if (k === 'whale') put(45, 62, () => THINGS[k](1.5, { x: 0 }), { sx: .42 });
      else if (k === 'narwhal') put(45, 62, () => THINGS[k](1.2, { x: 0 }), { sx: .42 });
      else if (k === 'mantaray') put(45, 38, () => THINGS[k](1, { x: 0 }), { sx: .56 });
      else if (k === 'seaturtle') put(45, 52, () => THINGS[k](1, { x: 0 }), { sx: .8 });
      else if (k === 'koipond' || k === 'oasis') put(45, 58, () => THINGS[k](1, { x: 0 }), { sx: .58 });
      else if (k === 'viaduct' || k === 'coveredbridge' || k === 'archbridge' || k === 'dragonboat') put(45, 66, () => THINGS[k](1, { x: 0 }), { sx: .38 });
      else if (k === 'meteor') put(45, 40, () => THINGS[k](.7, {}), { sx: .5 });
      else if (k === 'balloon') put(45, 68, () => balloon(1, { pattern: 'zigzag', cols: ['#7a3fe0', '#ffd23a', '#ff8fc4'] }), { sx: .33 });
      else if (k === 'goose') put(45, 42, () => bird(1, 0), { sx: 1 });
      else put(45, 69, () => THINGS[k](k === 'tractor' || k === 'roadrunner' ? .01 : 1, { x: 40, hit: 0 }), { sx: s });
    } else { x.fillStyle = '#c9b894'; x.font = '40px "Bagel Fat One"'; x.textAlign = 'center'; x.fillText('?', 45, 52); }
    return h('button', { type: 'button', disabled: !got, onclick: () => { sfx('page'); tell2.textContent = f; } }, cv, got ? n : 'Not yet');
  })), tell2);
}
$('#main').append(view); view.append(map, fly, card); S = stage(view, draw); S.canvas.addEventListener('pointerdown', (e) => { if (state === 'fly') { held = true; e.preventDefault(); } }); showMap();
