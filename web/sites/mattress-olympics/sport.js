// Four events for jumping on the bed. Every one has tick, press, let and judge, and nothing here can draw.
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), TAU = Math.PI * 2, ten = (v) => clamp(Math.round(v * 2) / 2, 1, 10);
export const JUDGES = [
  { id: 'ted', name: 'Professor Ted', likes: 'Likes things big.', up: ['Enormous. Well done.', 'I dropped my scone.', 'Bigger than my hat.'], mid: ['Quite big.', 'Bigger next time, please.', 'I nearly stood up.'], low: ['I blinked. Was that it?', 'Small, but charming.'] },
  { id: 'hoot', name: 'Madam Hoot', likes: 'Likes things tidy.', up: ['Not a feather out of place.', 'Immaculate.', 'I may faint.'], mid: ['Neat in the middle.', 'Fairly tidy. Fairly.', 'A little creased.'], low: ['Gracious, what a tangle.', 'I shall be fetching an iron.'] },
  { id: 'olly', name: 'Olly', likes: 'Likes things fancy.', up: ['I clapped eight times.', 'Do it again, do it again.', 'So fancy. Too fancy.'], mid: ['Ooh. A bit fancy.', 'Needs more wiggle.', 'Four claps.'], low: ['More wiggle, I think.', 'One clap. A kind one.'] },
];
export const POSES = ['star', 'teapot', 'twirl'];

// 1. The Big Bounce. Tap as you land. Hold a side to somersault. Poses near the top.
export function bounce(easy) {
  const G = 900, e = { id: 'bounce', t: 0, h: 60, v: 0, a: 0, spin: 0, turned: 0, squash: 0, down: false, sink: 0, left: 10, air: true, news: [], hold: 0, done: false, pose: '', poseT: 0, best: 0, flips: 0, tidy: 0, lands: 0, onBeat: 0, poses: [], armed: -9, tapped: false, flop: 0, maxFlip: 0 };
  e.press = (k) => { if (e.done) return; if (k === 'left' || k === 'right') { e.hold = k === 'left' ? -1 : 1; if (e.v < 0 || e.down) e.armed = e.t; if (e.down && !e.tapped) tap(); } else if (POSES[k] && !e.down && e.h > 40 && !e.poseT) { e.pose = POSES[k]; e.poseT = .62; const top = Math.abs(e.v) < (easy ? 330 : 220) && e.h > 90; e.poses.push([e.pose, top]); e.news.push(['pose', e.pose, top]); } };
  e.let = () => { e.hold = 0; }; const tap = () => { e.tapped = true; e.onBeat++; e.news.push(['beat']); };
  e.tick = (dt) => {
    e.t += dt; e.news.length = 0; if (e.done) return; e.poseT = Math.max(0, e.poseT - dt); if (!e.poseT) e.pose = '';
    if (e.down) { e.sink += dt; const D = .2; e.squash = Math.sin(clamp(e.sink / D, 0, 1) * Math.PI); if (e.sink >= D) { e.down = false; e.squash = 0; if (e.left <= 0) { e.done = true; e.news.push(['end']); return; } const flop = e.flop > 0; const v = flop ? 380 : clamp(e.was * (e.tapped ? 1 : .93) + (e.tapped ? 115 : 0), 380, 900); e.v = v; e.h = 1; e.turned = 0; e.a = 0; e.spin = 0; e.flop = 0; e.tapped = false; e.news.push(['up', v]); } return; }
    e.v -= G * dt; e.h += e.v * dt; e.best = Math.max(e.best, e.h); const want = e.poseT ? 0 : e.hold * (e.h > 24 || e.v > 0 ? 8.200 : 0); let s = want; if (!want && easy) { const near = Math.round(e.turned / TAU) * TAU, d = near - e.turned; s = clamp(d * 7, -7, 7); } else if (!want) { const near = Math.round(e.turned / TAU) * TAU, d = near - e.turned; s = Math.abs(d) < .9 ? clamp(d * 4, -4, 4) : e.spin * .9; } e.spin += (s - e.spin) * Math.min(1, dt * 14); e.turned += e.spin * dt; e.a = e.turned;
    if (e.h <= 0 && e.v < 0) { e.h = 0; e.was = -e.v; e.down = true; e.sink = 0; e.left--; e.lands++; const n = Math.round(e.turned / TAU), off = Math.abs(e.turned - n * TAU); e.flips += Math.abs(n); e.maxFlip = Math.max(e.maxFlip, Math.abs(n)); e.flop = off > 1.300 ? 2 : off > .62 ? 1 : 0; if (!e.flop) e.tidy++; else if (e.flop === 1) e.flop = -1; e.news.push(['land', Math.abs(n), e.flop]); if (e.t - e.armed < (easy ? .3 : .17) && e.armed > 0) tap(); e.armed = -9; }
  };
  e.judge = () => { const kinds = new Set(e.poses.map((p) => p[0])).size, good = e.poses.filter((p) => p[1]).length, q = easy ? 1.250 : 1; return [ten((e.best / 440 * 5.500 + e.flips * .5) * q), ten((e.tidy / e.lands * 6 + e.onBeat * .5) * q), ten((kinds * 1.500 + good * .9 + e.maxFlip) * q)]; }; return e;
}

// 2. The Long Jump. Left to run, right to jump, hold it to flap. Three goes.
export const EDGE = 620, SLIP = 36;
export function longjump(easy) {
  const e = { id: 'longjump', t: 0, go: 1, x: 0, h: 0, v: 0, vy: 0, mode: 'ready', news: [], done: false, jumps: [], hold: 0, flap: 0, wait: 0, runs: 0, last: '' };
  const land = () => { const d = Math.max(0, e.x - EDGE) / SLIP; e.jumps.push(d); e.mode = 'landed'; e.wait = 2.100; e.news.push(['flump', d]); }, jump = (own) => { const near = 1 - clamp(Math.abs(EDGE - e.x) / (easy ? 210 : 130), 0, 1); e.near = own ? near : 0; e.nears = [...(e.nears ?? []), e.near]; e.mode = 'air'; e.vy = 250 + near * 190 * (own ? 1 : 0) + e.v * .18; e.v *= .92 + near * .12; e.flap = .75; e.news.push(['jump', near, own]); };
  e.press = (k) => { if (e.done) return; if (k === 'right') e.hold = 1; if (e.mode === 'ready') { e.mode = 'run'; e.v = 120; e.news.push(['step']); } else if (e.mode === 'run') { if (k === 'left') { e.v = Math.min(460, e.v + (easy ? 46 : 36)); e.runs++; e.news.push(['step']); } else if (k === 'right') jump(true); } };
  e.let = () => { e.hold = 0; };
  e.tick = (dt) => { e.t += dt; e.news.length = 0; if (e.done) return; if (e.mode === 'run') { const f = easy ? 210 : 90; e.v += (f - e.v) * dt * .75; e.x += e.v * dt; if (e.x > EDGE + 6) jump(false); } else if (e.mode === 'air') { const g = e.hold && e.flap > 0 && e.vy < 120 ? 170 : 820; if (g < 200) { e.flap -= dt; e.vy = Math.max(e.vy, -90); if (Math.floor(e.flap * 8) !== Math.floor((e.flap + dt) * 8)) e.news.push(['flap']); } e.vy -= g * dt; e.x += e.v * dt; e.h += e.vy * dt; if (e.x > EDGE + 90 ? e.h <= pile(e.x) && e.vy < 0 : e.h < -60) land(); } else if (e.mode === 'landed') { e.wait -= dt; if (e.wait <= 0) { if (e.go >= 3) { e.done = true; e.news.push(['end']); } else { e.go++; e.mode = 'ready'; e.x = 0; e.h = 0; e.v = 0; e.hold = 0; e.news.push(['again']); } } } };
  e.judge = () => { const b = Math.max(...e.jumps), q = easy ? 1.100 : 1, n = Math.max(...e.nears); return [ten((b / 19) * 10 * q), ten((3 + n * 7) * (easy ? 1.050 : 1)), ten((4 + e.jumps.filter((d) => d > 9).length * 2 + (e.flap < .3 ? 1 : 0)) * q)]; }; return e;
}
export const pile = (x) => { const k = clamp((x - EDGE - 60) / 160, 0, 1); return k * 46 + Math.sin(x * .021) * 12 * k; };

// 3. Sock Skating. Socks slide up to the line. Left sock, left side. Right sock, right side.
export function skating(easy) {
  const beat = easy ? .72 : .5, N = easy ? 26 : 40, notes = []; let at = 2.600; const P = easy ? ['lrlr', 'llrr', 'lr l', 'rl r', 'lrlb'] : ['lrlrlr', 'llrr', 'lrrl', 'l+r+', 'rlb', 'l+l+r'], TUNE = [0, 2, 4, 2, 5, 4, 2, 1, 3, 5, 7, 5, 4, 2, 1, 0]; let i = 0; while (notes.length < N) { for (const c of P[(i * 7 + (i >> 1)) % P.length]) { if (c === '+') { at -= beat / 2; continue; } if (c !== ' ' && notes.length < N) notes.push({ at, side: c, got: 0, n: TUNE[notes.length % 16] }); at += beat; } i++; }
  const e = { id: 'skating', t: 0, beat, notes, news: [], done: false, run: 0, bestRun: 0, great: 0, fine: 0, miss: 0, foot: 1, twirl: 0, wob: 0, hold: 0, x: 0, tick0: 0 }, win = easy ? .26 : .17;
  e.press = (k) => { if (e.done || (k !== 'left' && k !== 'right')) return; const s = k[0]; e.foot = s === 'l' ? -1 : 1; let b = null; for (const n of notes) if (!n.got && (n.side === s || n.side === 'b') && Math.abs(n.at - e.t) < win && (!b || Math.abs(n.at - e.t) < Math.abs(b.at - e.t))) b = n; if (!b) { e.news.push(['slip', s]); return; } const off = Math.abs(b.at - e.t); b.got = off < win * .5 ? 2 : 1; e[b.got === 2 ? 'great' : 'fine']++; e.run++; e.bestRun = Math.max(e.bestRun, e.run); if (b.side === 'b' || e.run % 8 === 0) e.twirl = 1; e.news.push(['hit', b, b.got]); };
  e.let = () => {}; e.tick = (dt) => { e.t += dt; e.news.length = 0; if (e.done) return; e.twirl = Math.max(0, e.twirl - dt); e.wob = Math.max(0, e.wob - dt); const b = Math.floor(e.t / beat); if (b !== e.tick0) { e.tick0 = b; e.news.push(['tock', b]); } for (const n of notes) if (!n.got && e.t > n.at + win) { n.got = -1; e.miss++; e.run = 0; e.wob = .6; e.news.push(['miss', n]); } if (e.t > notes.at(-1).at + 1.500) { e.done = true; e.news.push(['end']); } };
  e.judge = () => { const h = (e.great + e.fine) / N; return [ten(h * 7 + e.bestRun / N * 4.500), ten(1 + e.great / N * 9 * (easy ? 1.250 : 1.100)), ten(h * 6 + (notes.filter((n) => n.side === 'b' && n.got > 0).length + Math.floor(e.bestRun / 8)) * 1.200)]; }; return e;
}

// 4. The Dressing-gown Glide. Off the wardrobe, gown open, down to the cushion.
export const TALL = 2100;
export function glide(easy) {
  const btn = [], bar = []; let s = 5; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; s = Math.floor(Math.random() * 1e6) + 7; for (let i = 0; i < 12; i++) btn.push({ x: Math.sin(i * .9 + r()) * 210, h: TALL - 260 - i * 142, got: false }); for (let i = 0; i < (easy ? 3 : 6); i++) bar.push({ x: (r() - .5) * 360, h: TALL - 480 - i * (easy ? 480 : 250), w: 74, k: i % 3, s: r() * 6 });
  const e = { id: 'glide', t: 0, x: 0, h: TALL, vx: 0, vh: 0, open: 0, hold: 0, aim: null, news: [], done: false, mode: 'ready', btn, bar, target: (r() - .5) * 300, got: 0, bumps: 0, wait: 0, tilt: 0, dizzy: 0, soft: 0 };
  e.press = (k) => { if (e.mode === 'ready') { e.mode = 'fall'; e.vh = 150; e.news.push(['jump']); } e.hold = k === 'left' ? -1 : k === 'right' ? 1 : e.hold; }; e.let = () => { e.hold = 0; };
  e.tick = (dt) => { e.t += dt; e.news.length = 0; if (e.done) return; if (e.mode === 'ready') return; if (e.mode === 'down') { e.wait -= dt; if (e.wait <= 0) { e.done = true; e.news.push(['end']); } return; } const steer = e.aim !== null ? clamp((e.aim - e.x) / 70, -1, 1) : e.hold, on = e.dizzy <= 0 && (e.aim !== null || e.hold !== 0 || e.open0); if (on && e.open < .1) e.news.push(['open']); e.dizzy = Math.max(0, e.dizzy - dt); e.open += ((on ? 1 : 0) - e.open) * Math.min(1, dt * 7); const term = -(easy ? 380 : 470) + e.open * (easy ? 250 : 300); e.vh += (term - e.vh) * Math.min(1, dt * (e.vh < term ? 5 : 2)); e.vx += (steer * (easy ? 330 : 300) * (.4 + e.open * .6) - e.vx) * Math.min(1, dt * 3.500); e.x = clamp(e.x + (e.vx + Math.sin(e.t * .9) * (easy ? 10 : 34)) * dt, -300, 300); e.h += e.vh * dt; e.tilt = e.vx / 330;
    for (const b of btn) if (!b.got && Math.hypot(b.x - e.x, b.h - e.h - 40) < 56) { b.got = true; e.got++; e.news.push(['button', b]); } for (const b of bar) { b.now = b.x + Math.sin(e.t * .8 + b.s) * 50; if (!b.hit && Math.abs(b.now - e.x) < b.w * .6 && Math.abs(b.h - e.h - 30) < 34) { b.hit = true; e.bumps++; e.dizzy = .6; e.vx = (e.x > b.now ? 1 : -1) * 260; e.vh = 160; e.news.push(['bonk', b]); } }
    if (e.h <= 16) { e.h = 0; e.mode = 'down'; e.wait = 1.900; e.off = Math.abs(e.x - e.target); e.soft = clamp(1 - (-e.vh - 140) / 330, 0, 1); e.news.push(['land', e.off, e.soft]); } };
  e.judge = () => [ten((3 + e.got * .6) * (easy ? 1.150 : 1)), ten((10 - Math.max(0, e.off - 22) / 20 + (e.soft - 1) * 3) * (easy ? 1.050 : 1)), ten(5 + e.got * .3 + e.soft * 2 - e.bumps)]; return e;
}
export const EVENTS = [
  { id: 'bounce', name: 'The Big Bounce', make: bounce, say: 'Tap as you land to go higher. Hold a side to somersault.' },
  { id: 'longjump', name: 'Pillow Long Jump', make: longjump, say: 'Tap the left to run. Tap the right to jump, and hold it to flap.' },
  { id: 'skating', name: 'Sock Skating', make: skating, say: 'Tap left or right when a sock reaches the line.' },
  { id: 'glide', name: 'Dressing-gown Glide', make: glide, say: 'Hold where you want to float. Let go to drop faster.' },
];
export const medal = (n) => (n >= 25 ? 3 : n >= 17 ? 2 : 1), MEDALS = ['', 'Plain Biscuit', 'Jammy Biscuit', 'Chocolate Biscuit'];
