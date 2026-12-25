// Twelve bedtime Olympic events. Pure simulation: tick, press, let, judge — zero canvas/DOM here.
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const TAU = Math.PI * 2;
const ten = (v) => clamp(Math.round(v * 2) / 2, 1, 10);

export const JUDGES = [
  {
    id: 'ted', name: 'Professor Ted', axis: 0, likes: 'Likes things big.',
    up: ['Enormous. Well done.', 'I dropped my scone.', 'Bigger than my hat.', 'Astonishing altitude, my dear.'],
    mid: ['Quite big.', 'Bigger next time, please.', 'I nearly stood up.'],
    low: ['I blinked. Was that it?', 'Small, but charming.', 'A modest little hop.'],
  },
  {
    id: 'boom', name: 'Captain Boom', axis: 0, likes: 'Likes mighty splashes.',
    up: ['Thar she bounces!', 'Shook every pillow on deck!', 'Full steam ahead, matey!', 'A whale of a leap!'],
    mid: ['A fair gust of wind.', 'Steady sailing, lad.', 'Nearly rattled my porthole.'],
    low: ['Barely a ripple in the duvet.', 'More puff in those sails!', 'Calm seas tonight.'],
  },
  {
    id: 'barnaby', name: 'Barnaby Bounce', axis: 0, likes: 'Likes tall adventures.',
    up: ['Higher than the curtain rail!', 'Purr-fectly colossal!', 'My whiskers are tingling!', 'Nine lives of greatness!'],
    mid: ['Nice pounce, nearly pounced myself.', 'A cosy height for a nap.', 'Room for one more cushion.'],
    low: ['I jump higher for a biscuit.', 'A very sleepy little stretch.', 'Tiny paws, big heart.'],
  },
  {
    id: 'hoot', name: 'Madam Hoot', axis: 1, likes: 'Likes things tidy.',
    up: ['Not a feather out of place.', 'Immaculate.', 'I may faint.', 'Hospital-corner precision!'],
    mid: ['Neat in the middle.', 'Fairly tidy. Fairly.', 'A little creased.'],
    low: ['Gracious, what a tangle.', 'I shall be fetching an iron.', 'Most rumpled indeed.'],
  },
  {
    id: 'pin', name: 'Sir Pin', axis: 1, likes: 'Likes pinpoint timing.',
    up: ['Spot on the millisecond!', 'Croak-tastically exact!', 'Right on the button!', 'A masterclass in timing!'],
    mid: ['Very close to the mark.', 'A whisker off centre.', 'Nicely measured, mostly.'],
    low: ['My stopwatch got confused.', 'A little wobbly on the landing.', 'Keep an eye on the line!'],
  },
  {
    id: 'snug', name: 'Lady Snug', axis: 1, likes: 'Likes smooth landings.',
    up: ['Soft as lamb’s wool!', 'Not a single crease in the quilt!', 'Tucked in to perfection!', 'Pure bedtime harmony!'],
    mid: ['Cosy enough for a snooze.', 'A tiny bounce at the end.', 'Reasonably tucked in.'],
    low: ['Oh dear, the blanket slipped!', 'A bit bumpy for bedtime.', 'Fluff it up and try again!'],
  },
  {
    id: 'olly', name: 'Olly', axis: 2, likes: 'Likes things fancy.',
    up: ['I clapped eight times.', 'Do it again, do it again.', 'So fancy. Too fancy.', 'Eight tentacles up!'],
    mid: ['Ooh. A bit fancy.', 'Needs more wiggle.', 'Four claps.'],
    low: ['More wiggle, I think.', 'One clap. A kind one.', 'Add extra twirls next go!'],
  },
  {
    id: 'pip', name: 'Pip Squeak', axis: 2, likes: 'Likes sparkly flair.',
    up: ['Quack-tacular dazzle!', 'So sparkly I dropped my bow!', 'Pure starlight!', 'Encore! Encore!'],
    mid: ['Ooh, a little sparkle!', 'Very cute twiddling.', 'Almost dazzled me!'],
    low: ['Needs more pizzazz!', 'A tiny squeak of style.', 'Try a silly pose next time!'],
  },
  {
    id: 'biscuit', name: 'Duchess Biscuit', axis: 2, likes: 'Likes playful style.',
    up: ['Magnifique! Fetch the treats!', 'Tail wagging at top speed!', 'Sheer bedroom elegance!', 'Best in show!'],
    mid: ['Tres charming!', 'A respectable little flourish.', 'Two polite tail wags.'],
    low: ['A bit ruff around the edges.', 'Needs a dash more panache.', 'Still deserves a belly rub.'],
  },
];

export const JUDGE_MAP = Object.fromEntries(JUDGES.map((j) => [j.id, j]));

export const POSES = ['star', 'teapot', 'twirl', 'cannon', 'splits', 'hero', 'flamingo', 'pretzel', 'crown'];
export const POSE_LABELS = ['Star', 'Teapot', 'Twirl', 'Cannon', 'Splits', 'Hero', 'Flamingo', 'Pretzel', 'Crown'];

// 1. The Big Bounce. Tap as you land. Hold a side to somersault. Nine poses near the top.
export function bounce(easy) {
  const G = 900;
  const e = {
    id: 'bounce', t: 0, h: 60, v: 0, a: 0, spin: 0, turned: 0, squash: 0, down: false, sink: 0,
    left: 10, air: true, news: [], hold: 0, done: false, pose: '', poseT: 0, best: 0, flips: 0,
    tidy: 0, lands: 0, onBeat: 0, poses: [], armed: -9, tapped: false, flop: 0, maxFlip: 0,
  };
  const tap = () => { e.tapped = true; e.onBeat++; e.news.push(['beat']); };
  e.press = (k) => {
    if (e.done) return;
    if (k === 'left' || k === 'right') {
      e.hold = k === 'left' ? -1 : 1;
      if (e.v < 0 || e.down) e.armed = e.t;
      if (e.down && !e.tapped) tap();
    } else if (typeof k === 'number' && POSES[k] && !e.down && e.h > 40 && !e.poseT) {
      e.pose = POSES[k];
      e.poseT = .62;
      const top = Math.abs(e.v) < (easy ? 340 : 230) && e.h > 90;
      e.poses.push([e.pose, top]);
      e.news.push(['pose', e.pose, top]);
    }
  };
  e.let = () => { e.hold = 0; };
  e.tick = (dt) => {
    e.t += dt; e.news.length = 0; if (e.done) return;
    e.poseT = Math.max(0, e.poseT - dt); if (!e.poseT) e.pose = '';
    if (e.down) {
      e.sink += dt; const D = .2; e.squash = Math.sin(clamp(e.sink / D, 0, 1) * Math.PI);
      if (e.sink >= D) {
        e.down = false; e.squash = 0;
        if (e.left <= 0) { e.done = true; e.news.push(['end']); return; }
        const flop = e.flop > 0;
        const v = flop ? 380 : clamp(e.was * (e.tapped ? 1 : .93) + (e.tapped ? 115 : 0), 380, 900);
        e.v = v; e.h = 1; e.turned = 0; e.a = 0; e.spin = 0; e.flop = 0; e.tapped = false;
        e.news.push(['up', v]);
      }
      return;
    }
    e.v -= G * dt; e.h += e.v * dt; e.best = Math.max(e.best, e.h);
    const want = e.poseT ? 0 : e.hold * (e.h > 24 || e.v > 0 ? 8.2 : 0);
    let s = want;
    if (!want && easy) {
      const near = Math.round(e.turned / TAU) * TAU;
      s = clamp((near - e.turned) * 7, -7, 7);
    } else if (!want) {
      const near = Math.round(e.turned / TAU) * TAU, d = near - e.turned;
      s = Math.abs(d) < .9 ? clamp(d * 4, -4, 4) : e.spin * .9;
    }
    e.spin += (s - e.spin) * Math.min(1, dt * 14);
    e.turned += e.spin * dt; e.a = e.turned;
    if (e.h <= 0 && e.v < 0) {
      e.h = 0; e.was = -e.v; e.down = true; e.sink = 0; e.left--; e.lands++;
      const n = Math.round(e.turned / TAU), off = Math.abs(e.turned - n * TAU);
      e.flips += Math.abs(n); e.maxFlip = Math.max(e.maxFlip, Math.abs(n));
      e.flop = off > 1.3 ? 2 : off > .62 ? 1 : 0;
      if (!e.flop) e.tidy++; else if (e.flop === 1) e.flop = -1;
      e.news.push(['land', Math.abs(n), e.flop]);
      if (e.t - e.armed < (easy ? .3 : .17) && e.armed > 0) tap();
      e.armed = -9;
    }
  };
  e.judge = () => {
    const kinds = new Set(e.poses.map((p) => p[0])).size;
    const good = e.poses.filter((p) => p[1]).length;
    const q = easy ? 1.25 : 1;
    const lands = Math.max(1, e.lands);
    return [
      ten((e.best / 440 * 5.5 + e.flips * .5) * q),
      ten((e.tidy / lands * 6 + e.onBeat * .5) * q),
      ten((kinds * 1.2 + good * .85 + e.maxFlip) * q),
    ];
  };
  return e;
}

// 2. Pillow Long Jump. Left to run, right to jump, hold it to flap. Three goes.
export const EDGE = 620, SLIP = 36;
export const pile = (x) => { const k = clamp((x - EDGE - 60) / 160, 0, 1); return k * 46 + Math.sin(x * .021) * 12 * k; };
export function longjump(easy) {
  const e = {
    id: 'longjump', t: 0, go: 1, x: 0, h: 0, v: 0, vy: 0, mode: 'ready', news: [], done: false,
    jumps: [], nears: [], hold: 0, flap: 0, wait: 0, runs: 0, last: '',
  };
  const land = () => {
    const d = Math.max(0, e.x - EDGE) / SLIP;
    e.jumps.push(d); e.mode = 'landed'; e.wait = 2.1; e.news.push(['flump', d]);
  };
  const jump = (own) => {
    const near = 1 - clamp(Math.abs(EDGE - e.x) / (easy ? 210 : 130), 0, 1);
    e.near = own ? near : 0; e.nears.push(e.near);
    e.mode = 'air'; e.vy = 250 + near * 190 * (own ? 1 : 0) + e.v * .18;
    e.v *= .92 + near * .12; e.flap = .75; e.news.push(['jump', near, own]);
  };
  e.press = (k) => {
    if (e.done) return;
    if (k === 'right') e.hold = 1;
    if (e.mode === 'ready') { e.mode = 'run'; e.v = 120; e.news.push(['step']); }
    else if (e.mode === 'run') {
      if (k === 'left') { e.v = Math.min(460, e.v + (easy ? 46 : 36)); e.runs++; e.news.push(['step']); }
      else if (k === 'right') jump(true);
    }
  };
  e.let = () => { e.hold = 0; };
  e.tick = (dt) => {
    e.t += dt; e.news.length = 0; if (e.done) return;
    if (e.mode === 'run') {
      const f = easy ? 210 : 90; e.v += (f - e.v) * dt * .75; e.x += e.v * dt;
      if (e.x > EDGE + 6) jump(false);
    } else if (e.mode === 'air') {
      const g = e.hold && e.flap > 0 && e.vy < 120 ? 170 : 820;
      if (g < 200) { e.flap -= dt; e.vy = Math.max(e.vy, -90); if (Math.floor(e.flap * 8) !== Math.floor((e.flap + dt) * 8)) e.news.push(['flap']); }
      e.vy -= g * dt; e.x += e.v * dt; e.h += e.vy * dt;
      if (e.x > EDGE + 90 ? e.h <= pile(e.x) && e.vy < 0 : e.h < -60) land();
    } else if (e.mode === 'landed') {
      e.wait -= dt;
      if (e.wait <= 0) {
        if (e.go >= 3) { e.done = true; e.news.push(['end']); }
        else { e.go++; e.mode = 'ready'; e.x = 0; e.h = 0; e.v = 0; e.hold = 0; e.news.push(['again']); }
      }
    }
  };
  e.judge = () => {
    const b = e.jumps.length ? Math.max(...e.jumps) : 0;
    const n = e.nears.length ? Math.max(...e.nears) : 0;
    const q = easy ? 1.1 : 1;
    return [
      ten((b / 19) * 10 * q),
      ten((3 + n * 7) * (easy ? 1.05 : 1)),
      ten((4 + e.jumps.filter((d) => d > 9).length * 2 + (e.flap < .3 ? 1 : 0)) * q),
    ];
  };
  return e;
}

// 3. Bunk-Bed Vault. Tap left to sprint, tap right at the springboard to vault over rising bunk beds!
export const VAULT_BOARD = 540, VAULT_BAR = 720;
export function vault(easy) {
  const heights = easy ? [145, 205, 265] : [170, 235, 300];
  const e = {
    id: 'vault', t: 0, go: 1, x: 0, h: 0, v: 0, vy: 0, a: 0, mode: 'ready', news: [], done: false,
    barH: heights[0], heights, barHit: false, checked: false, hold: 0, wait: 0,
    clears: 0, maxH: 0, plants: [], twists: 0, twistAcc: 0, poleA: 0,
  };
  const launch = (own) => {
    const near = 1 - clamp(Math.abs(VAULT_BOARD - e.x) / (easy ? 155 : 105), 0, 1);
    const p = own ? near : .2;
    e.plants.push(p);
    e.mode = 'vault';
    e.vy = 390 + p * 235 + e.v * .38;
    e.v = clamp(e.v * .72 + 115 + p * 60, 190, 420);
    e.poleA = 0;
    e.news.push(['vault', p, own]);
  };
  e.press = (k) => {
    if (e.done) return;
    if (e.mode === 'ready') { e.mode = 'run'; e.v = 135; e.news.push(['step']); }
    else if (e.mode === 'run') {
      if (k === 'left') { e.v = Math.min(460, e.v + (easy ? 48 : 38)); e.news.push(['step']); }
      else if (k === 'right' || k === 'space') launch(true);
    } else if (e.mode === 'vault') {
      e.hold = k === 'left' ? -1 : 1;
    }
  };
  e.let = () => { e.hold = 0; };
  e.tick = (dt) => {
    e.t += dt; e.news.length = 0; if (e.done) return;
    if (e.mode === 'run') {
      const floor = easy ? 215 : 110;
      e.v += (floor - e.v) * dt * .7;
      e.x += e.v * dt;
      if (e.x > VAULT_BOARD + 24) launch(false);
    } else if (e.mode === 'vault') {
      e.vy -= 760 * dt;
      e.x += e.v * dt;
      e.h += e.vy * dt;
      e.maxH = Math.max(e.maxH, e.h);
      e.poleA = clamp((e.x - VAULT_BOARD) / 180, 0, 1.4);
      if (e.hold && e.h > 45) {
        const d = e.hold * 8.5 * dt;
        e.a += d; e.twistAcc += Math.abs(d);
        if (e.twistAcc >= TAU * .85) { e.twistAcc -= TAU * .85; e.twists++; e.news.push(['twist', e.twists]); }
      } else {
        const near = Math.round(e.a / TAU) * TAU;
        e.a += (near - e.a) * Math.min(1, dt * 8);
      }
      if (!e.checked && e.x >= VAULT_BAR) {
        e.checked = true;
        if (e.h >= e.barH - 18) {
          e.clears++; e.news.push(['clear', e.go, e.barH]);
        } else {
          e.barHit = true; e.news.push(['bonk', e.barH]);
        }
      }
      if (e.h <= 0 && e.vy < 0) {
        e.h = 0; e.mode = 'landed'; e.wait = 1.85; e.a = 0;
        e.news.push(['land', !e.barHit, e.go]);
      }
    } else if (e.mode === 'landed') {
      e.wait -= dt;
      if (e.wait <= 0) {
        if (e.go >= 3) { e.done = true; e.news.push(['end']); }
        else {
          e.go++; e.mode = 'ready'; e.x = 0; e.h = 0; e.v = 0; e.vy = 0; e.a = 0;
          e.barH = heights[e.go - 1]; e.barHit = false; e.checked = false; e.hold = 0;
          e.news.push(['again', e.go]);
        }
      }
    }
  };
  e.judge = () => {
    const avgP = e.plants.length ? e.plants.reduce((a, b) => a + b, 0) / e.plants.length : 0;
    const q = easy ? 1.1 : 1;
    return [
      ten((2.5 + e.clears * 2.1 + e.maxH / 160) * q),
      ten((2.5 + avgP * 4.5 + e.clears * 1.1) * q),
      ten((3 + e.twists * 1.5 + e.clears * 1.3) * q),
    ];
  };
  return e;
}

// 4. Duvet Dive. Spring off the high shelf, flip & strike poses, straighten out for a feather-free entry!
export function dive(easy) {
  const tops = [520, 660, 800];
  const e = {
    id: 'dive', t: 0, go: 1, h: tops[0], topH: tops[0], vy: 0, a: 0, spin: 0, turned: 0,
    mode: 'board', meter: 0, meterT: 0, news: [], done: false, hold: 0, wait: 0,
    pose: '', poseT: 0, poses: [], flips: 0, cleans: 0, springs: [], lastEntry: 0,
  };
  e.press = (k) => {
    if (e.done) return;
    if (e.mode === 'board') {
      const p = e.meter;
      e.springs.push(p);
      e.mode = 'fall';
      e.vy = 160 + p * 230;
      e.turned = 0; e.a = 0; e.spin = 0;
      e.news.push(['jump', p]);
      return;
    }
    if (e.mode === 'fall') {
      if (k === 'left' || k === 'right') {
        e.hold = k === 'left' ? -1 : 1;
      } else if (typeof k === 'number' && POSES[k] && e.h > 80 && !e.poseT) {
        e.pose = POSES[k]; e.poseT = .55;
        e.poses.push(e.pose);
        e.news.push(['pose', e.pose, true]);
      } else if (k === 'space' && e.h > 80 && !e.poseT) {
        const pickP = POSES[(e.poses.length + e.go * 2) % POSES.length];
        e.pose = pickP; e.poseT = .55;
        e.poses.push(pickP);
        e.news.push(['pose', pickP, true]);
      }
    }
  };
  e.let = () => { e.hold = 0; };
  e.tick = (dt) => {
    e.t += dt; e.news.length = 0; if (e.done) return;
    e.poseT = Math.max(0, e.poseT - dt); if (!e.poseT) e.pose = '';
    if (e.mode === 'board') {
      e.meterT += dt * (easy ? 2.6 : 3.7);
      e.meter = Math.sin(e.meterT) * .5 + .5;
    } else if (e.mode === 'fall') {
      e.vy -= (easy ? 470 : 570) * dt;
      e.h += e.vy * dt;
      const want = e.poseT ? 0 : e.hold * 8.4;
      let s = want;
      if (!want && easy) {
        const near = Math.round(e.turned / Math.PI) * Math.PI;
        s = clamp((near - e.turned) * 6.5, -6.5, 6.5);
      } else if (!want) {
        s = e.spin * .92;
      }
      e.spin += (s - e.spin) * Math.min(1, dt * 13);
      e.turned += e.spin * dt;
      e.a = e.turned;
      if (e.h <= 0) {
        e.h = 0; e.mode = 'landed'; e.wait = 1.9;
        const fl = Math.round(Math.abs(e.turned) / TAU);
        e.flips += fl;
        const near = Math.round(e.turned / Math.PI) * Math.PI;
        const off = Math.abs(e.turned - near);
        const entry = off < (easy ? .55 : .38) ? 2 : off < .95 ? 1 : 0;
        e.lastEntry = entry;
        if (entry === 2) e.cleans += 1;
        else if (entry === 1) e.cleans += .5;
        e.news.push(['splash', entry, fl]);
      }
    } else if (e.mode === 'landed') {
      e.wait -= dt;
      if (e.wait <= 0) {
        if (e.go >= 3) { e.done = true; e.news.push(['end']); }
        else {
          e.go++; e.mode = 'board'; e.topH = tops[e.go - 1]; e.h = e.topH;
          e.vy = 0; e.a = 0; e.turned = 0; e.hold = 0;
          e.news.push(['again', e.go]);
        }
      }
    }
  };
  e.judge = () => {
    const avgS = e.springs.length ? e.springs.reduce((a, b) => a + b, 0) / e.springs.length : 0;
    const kinds = new Set(e.poses).size;
    const q = easy ? 1.15 : 1;
    return [
      ten((2.5 + e.flips * 1.3 + avgS * 3.2) * q),
      ten((2.5 + e.cleans * 2.5) * q),
      ten((2.5 + kinds * 1.4 + e.poses.length * .8 + e.flips * .4) * q),
    ];
  };
  return e;
}

// 5. Sock Skating. Socks slide up to the line. Left sock, left side. Right sock, right side.
export function skating(easy) {
  const beat = easy ? .72 : .5, N = easy ? 26 : 40, notes = [];
  let at = 2.6;
  const P = easy ? ['lrlr', 'llrr', 'lr l', 'rl r', 'lrlb'] : ['lrlrlr', 'llrr', 'lrrl', 'l+r+', 'rlb', 'l+l+r'];
  const TUNE = [0, 2, 4, 2, 5, 4, 2, 1, 3, 5, 7, 5, 4, 2, 1, 0];
  let i = 0;
  while (notes.length < N) {
    for (const c of P[(i * 7 + (i >> 1)) % P.length]) {
      if (c === '+') { at -= beat / 2; continue; }
      if (c !== ' ' && notes.length < N) notes.push({ at, side: c, got: 0, n: TUNE[notes.length % 16] });
      at += beat;
    }
    i++;
  }
  const e = {
    id: 'skating', t: 0, beat, notes, news: [], done: false, run: 0, bestRun: 0,
    great: 0, fine: 0, miss: 0, foot: 1, twirl: 0, wob: 0, hold: 0, x: 0, tick0: 0,
  };
  const win = easy ? .26 : .17;
  e.press = (k) => {
    if (e.done || (k !== 'left' && k !== 'right')) return;
    const s = k[0]; e.foot = s === 'l' ? -1 : 1;
    let b = null;
    for (const n of notes) {
      if (!n.got && (n.side === s || n.side === 'b') && Math.abs(n.at - e.t) < win && (!b || Math.abs(n.at - e.t) < Math.abs(b.at - e.t))) b = n;
    }
    if (!b) { e.news.push(['slip', s]); return; }
    const off = Math.abs(b.at - e.t);
    b.got = off < win * .5 ? 2 : 1;
    e[b.got === 2 ? 'great' : 'fine']++;
    e.run++; e.bestRun = Math.max(e.bestRun, e.run);
    if (b.side === 'b' || e.run % 8 === 0) e.twirl = 1;
    e.news.push(['hit', b, b.got]);
  };
  e.let = () => {};
  e.tick = (dt) => {
    e.t += dt; e.news.length = 0; if (e.done) return;
    e.twirl = Math.max(0, e.twirl - dt); e.wob = Math.max(0, e.wob - dt);
    const b = Math.floor(e.t / beat);
    if (b !== e.tick0) { e.tick0 = b; e.news.push(['tock', b]); }
    for (const n of notes) {
      if (!n.got && e.t > n.at + win) { n.got = -1; e.miss++; e.run = 0; e.wob = .6; e.news.push(['miss', n]); }
    }
    if (e.t > notes.at(-1).at + 1.5) { e.done = true; e.news.push(['end']); }
  };
  e.judge = () => {
    const h = (e.great + e.fine) / N;
    return [
      ten(h * 7 + e.bestRun / N * 4.5),
      ten(1 + e.great / N * 9 * (easy ? 1.25 : 1.1)),
      ten(h * 6 + (notes.filter((n) => n.side === 'b' && n.got > 0).length + Math.floor(e.bestRun / 8)) * 1.2),
    ];
  };
  return e;
}

// 6. Headboard Tightrope. Walk the narrow bed-rail while balancing a stack of cushions on your head!
export function balance(easy) {
  const stars = Array.from({ length: 9 }, (_, i) => ({
    dist: 10 + i * 10, got: false, missed: false,
  }));
  const e = {
    id: 'balance', t: 0, dist: 0, tilt: 0, vel: 0, hold: 0, aim: null, stack: 2, maxStack: 2,
    stars, got: 0, slips: 0, steadyT: 0, invuln: 0, wind: 0, wait: 0, mode: 'walk', news: [], done: false,
  };
  e.press = (k) => {
    if (e.done) return;
    if (k === 'left') e.hold = -1;
    else if (k === 'right') e.hold = 1;
  };
  e.let = () => { e.hold = 0; };
  e.tick = (dt) => {
    e.t += dt; e.news.length = 0; if (e.done) return;
    if (e.mode === 'finish') {
      e.wait -= dt;
      if (e.wait <= 0) { e.done = true; e.news.push(['end']); }
      return;
    }
    e.invuln = Math.max(0, e.invuln - dt);
    const speed = easy ? 4.4 : 4.8;
    e.dist = Math.min(100, e.dist + speed * dt);
    e.wind = Math.sin(e.t * (easy ? 1.15 : 1.65)) * (easy ? .55 : .95) + Math.cos(e.t * 2.7) * (easy ? .22 : .42);
    const steer = e.aim !== null ? clamp(e.aim / 140, -1, 1) : e.hold;
    const unstable = easy ? 1.25 : 2.05;
    e.vel += (e.tilt * unstable + e.wind + steer * (easy ? 4.4 : 5.1)) * dt;
    e.vel *= Math.max(0, 1 - (easy ? 2.9 : 2.3) * dt);
    e.tilt += e.vel * dt;
    if (Math.abs(e.tilt) < .38) e.steadyT += dt;
    for (const s of e.stars) {
      if (!s.got && !s.missed && e.dist >= s.dist) {
        if (Math.abs(e.tilt) < (easy ? .56 : .44)) {
          s.got = true; e.got++; e.stack = Math.min(11, e.stack + 1);
          e.maxStack = Math.max(e.maxStack, e.stack);
          e.news.push(['star', s, e.stack]);
        } else {
          s.missed = true;
        }
      }
    }
    if (Math.abs(e.tilt) > 1.05 && e.invuln <= 0) {
      e.slips++; e.stack = Math.max(1, e.stack - 1);
      e.tilt = 0; e.vel = 0; e.invuln = 1.0;
      e.news.push(['wobble', e.stack]);
    } else {
      e.tilt = clamp(e.tilt, -1.05, 1.05);
    }
    if (e.dist >= 100) {
      e.mode = 'finish'; e.wait = 1.4; e.tilt = 0;
      e.news.push(['finish', e.stack]);
    }
  };
  e.judge = () => {
    const steadyRatio = clamp(e.steadyT / Math.max(1, e.t), 0, 1);
    const q = easy ? 1.1 : 1;
    return [
      ten((2 + e.maxStack * .75) * q),
      ten((2.5 + steadyRatio * 6.5 - e.slips * 1.1) * q),
      ten((2.5 + e.got * .85 + (e.slips === 0 ? 1.5 : 0)) * q),
    ];
  };
  return e;
}

// 7. Slipper Hurdles. Sprint down the hallway and leap over 12 sleepy bedtime obstacles!
export const HURDLE_END = 2520;
export function hurdles(easy) {
  const obs = Array.from({ length: 12 }, (_, i) => ({
    x: 340 + i * 182, k: i % 4, cleared: false, hit: false,
  }));
  const e = {
    id: 'hurdles', t: 0, x: 0, h: 0, v: easy ? 175 : 200, vy: 0, obs,
    cleared: 0, bonks: 0, perfects: 0, streak: 0, bestStreak: 0,
    mode: 'run', finishT: 0, wait: 0, news: [], done: false,
  };
  e.press = (k) => {
    if (e.done || e.mode !== 'run') return;
    if (k === 'left') {
      e.v = Math.min(340, e.v + (easy ? 44 : 38));
      e.news.push(['step']);
    } else if ((k === 'right' || k === 'space' || k === 0) && e.h <= 2) {
      e.vy = easy ? 560 : 540;
      const next = e.obs.find((o) => !o.cleared && !o.hit && o.x >= e.x - 10);
      const perf = next && next.x - e.x < (easy ? 115 : 85) && next.x - e.x > 10;
      if (perf) { e.perfects++; e.v = Math.min(355, e.v + 28); }
      e.news.push(['jump', !!perf]);
    }
  };
  e.let = () => {};
  e.tick = (dt) => {
    e.t += dt; e.news.length = 0; if (e.done) return;
    if (e.mode === 'finish') {
      e.wait -= dt; e.x += e.v * dt; e.v *= Math.max(0, 1 - 3 * dt);
      if (e.wait <= 0) { e.done = true; e.news.push(['end']); }
      return;
    }
    const base = easy ? 175 : 205;
    e.v += (base - e.v) * dt * .8;
    e.x += e.v * dt;
    if (e.h > 0 || e.vy > 0) {
      e.vy -= 1420 * dt;
      e.h += e.vy * dt;
      if (e.h <= 0) { e.h = 0; e.vy = 0; }
    }
    for (const o of e.obs) {
      if (!o.cleared && !o.hit && e.x >= o.x - 12 && e.x <= o.x + 22) {
        if (e.h < (easy ? 34 : 42)) {
          o.hit = true; e.bonks++; e.streak = 0; e.v = Math.max(100, e.v * .55);
          e.news.push(['bonk', o]);
        } else {
          o.cleared = true; e.cleared++; e.streak++; e.bestStreak = Math.max(e.bestStreak, e.streak);
          e.news.push(['clear', o]);
        }
      }
    }
    if (e.x >= HURDLE_END) {
      e.mode = 'finish'; e.finishT = e.t; e.wait = 1.5;
      e.news.push(['finish', e.finishT]);
    }
  };
  e.judge = () => {
    const speedScore = clamp((15.5 - (e.finishT || e.t)) / 5.5, 0, 1) * 6 + 4;
    const q = easy ? 1.08 : 1;
    return [
      ten(speedScore * q),
      ten((1.5 + (e.cleared / 12) * 8.5) * q),
      ten((2.5 + e.perfects * .65 + e.bestStreak * .38) * q),
    ];
  };
  return e;
}

// 8. Cushion Curling. Launch pillows down the waxed floorboards, then sweep left & right onto the rug bullseye!
export const CURL_TARGET = 720;
export function curling(easy) {
  const e = {
    id: 'curling', t: 0, go: 1, mode: 'power', meter: .5, meterT: 0,
    stones: [], cur: null, wait: 0, sweeps: 0, bumps: 0, sweepL: 0, sweepR: 0,
    dists: [], bullseyes: 0, news: [], done: false,
  };
  const launch = () => {
    const p = e.meter;
    const drift = (Math.sin(e.go * 2.3 + e.t) * (easy ? 14 : 34));
    const st = { x: 0, y: 70, vx: drift, vy: 280 + p * 365, col: e.go - 1, spin: 0 };
    e.cur = st; e.stones.push(st); e.mode = 'slide';
    e.news.push(['slide', p]);
  };
  e.press = (k) => {
    if (e.done) return;
    if (e.mode === 'power') {
      launch();
    } else if (e.mode === 'slide' && e.cur && e.cur.vy > 18 && e.cur.y < 885) {
      if (k === 'left') {
        e.cur.vy = Math.min(580, e.cur.vy + (easy ? 10 : 7)); e.cur.vx += easy ? 12 : 16;
        e.sweepL = .28; e.sweeps++; e.news.push(['sweep', -1]);
      } else if (k === 'right' || k === 'space') {
        e.cur.vy = Math.min(580, e.cur.vy + (easy ? 10 : 7)); e.cur.vx -= easy ? 12 : 16;
        e.sweepR = .28; e.sweeps++; e.news.push(['sweep', 1]);
      }
    }
  };
  e.let = () => {};
  e.tick = (dt) => {
    e.t += dt; e.news.length = 0; if (e.done) return;
    e.sweepL = Math.max(0, e.sweepL - dt); e.sweepR = Math.max(0, e.sweepR - dt);
    if (e.mode === 'power') {
      e.meterT += dt * (easy ? 2.4 : 3.3);
      e.meter = Math.sin(e.meterT) * .5 + .5;
    } else if (e.mode === 'slide') {
      const fric = (e.sweepL > 0 || e.sweepR > 0) ? (easy ? 135 : 155) : (easy ? 215 : 230);
      let moving = false;
      for (const s of e.stones) {
        const sp = Math.hypot(s.vx, s.vy);
        if (sp > 6) {
          moving = true;
          const ns = Math.max(0, sp - fric * dt);
          s.vx = (s.vx / sp) * ns; s.vy = (s.vy / sp) * ns;
          s.x += s.vx * dt; s.y += s.vy * dt;
          if (s.x < -185 || s.x > 185) { s.x = clamp(s.x, -185, 185); s.vx *= -.35; }
          if (s.y >= 900) { s.y = 900; s.vy = 0; s.vx *= .4; }
          s.spin += sp * dt * .012;
        } else { s.vx = 0; s.vy = 0; }
      }
      // gentle cushion-to-cushion bumps
      for (let i = 0; i < e.stones.length; i++) {
        for (let j = i + 1; j < e.stones.length; j++) {
          const a = e.stones[i], b = e.stones[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
          if (d > 0 && d < 62) {
            const nx = dx / d, ny = dy / d, push = (62 - d) * .5;
            a.x -= nx * push; a.y -= ny * push; b.x += nx * push; b.y += ny * push;
            const rel = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
            if (rel > 12) {
              a.vx -= nx * rel * .75; a.vy -= ny * rel * .75;
              b.vx += nx * rel * .75; b.vy += ny * rel * .75;
              e.bumps++; e.news.push(['bump', b]);
            }
          }
        }
      }
      if (!moving) {
        const d = Math.hypot(e.cur.x, e.cur.y - CURL_TARGET);
        e.dists.push(d);
        if (d < 46) e.bullseyes++;
        e.mode = 'rest'; e.wait = 1.35;
        e.news.push(['ring', d, e.cur]);
      }
    } else if (e.mode === 'rest') {
      e.wait -= dt;
      if (e.wait <= 0) {
        if (e.go >= 4) { e.done = true; e.news.push(['end']); }
        else { e.go++; e.mode = 'power'; e.cur = null; e.news.push(['again', e.go]); }
      }
    }
  };
  e.judge = () => {
    const onRug = e.stones.filter((s) => Math.hypot(s.x, s.y - CURL_TARGET) < 165).length;
    const bestD = e.stones.length ? Math.min(...e.stones.map((s) => Math.hypot(s.x, s.y - CURL_TARGET))) : 300;
    const avgD = e.stones.length ? e.stones.reduce((a, s) => a + Math.hypot(s.x, s.y - CURL_TARGET), 0) / e.stones.length : 300;
    const q = easy ? 1.1 : 1;
    return [
      ten((2.5 + onRug * 1.6 + Math.min(2, e.sweeps * .12)) * q),
      ten((10 - clamp(avgD - 25, 0, 240) / 30) * q),
      ten((3 + e.bullseyes * 2.2 + Math.min(2, e.bumps) + (bestD < 70 ? 1.5 : 0)) * q),
    ];
  };
  return e;
}

// 9. Dressing-gown Glide. Off the wardrobe, gown open, down to the cushion.
export const TALL = 2100;
export function glide(easy) {
  const btn = [], bar = [];
  let s = Math.floor(Math.random() * 1e6) + 7;
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 12; i++) btn.push({ x: Math.sin(i * .9 + r()) * 210, h: TALL - 260 - i * 142, got: false });
  for (let i = 0; i < (easy ? 3 : 6); i++) bar.push({ x: (r() - .5) * 360, h: TALL - 480 - i * (easy ? 480 : 250), w: 74, k: i % 3, s: r() * 6 });
  const e = {
    id: 'glide', t: 0, x: 0, h: TALL, vx: 0, vh: 0, open: 0, hold: 0, aim: null, news: [], done: false,
    mode: 'ready', btn, bar, target: (r() - .5) * 300, got: 0, bumps: 0, wait: 0, tilt: 0, dizzy: 0, soft: 0, off: 200,
  };
  e.press = (k) => {
    if (e.mode === 'ready') { e.mode = 'fall'; e.vh = 150; e.news.push(['jump']); }
    e.hold = k === 'left' ? -1 : k === 'right' ? 1 : e.hold;
  };
  e.let = () => { e.hold = 0; };
  e.tick = (dt) => {
    e.t += dt; e.news.length = 0; if (e.done) return;
    if (e.mode === 'ready') return;
    if (e.mode === 'down') { e.wait -= dt; if (e.wait <= 0) { e.done = true; e.news.push(['end']); } return; }
    const steer = e.aim !== null ? clamp((e.aim - e.x) / 70, -1, 1) : e.hold;
    const on = e.dizzy <= 0 && (e.aim !== null || e.hold !== 0 || e.open0);
    if (on && e.open < .1) e.news.push(['open']);
    e.dizzy = Math.max(0, e.dizzy - dt);
    e.open += ((on ? 1 : 0) - e.open) * Math.min(1, dt * 7);
    const term = -(easy ? 380 : 470) + e.open * (easy ? 250 : 300);
    e.vh += (term - e.vh) * Math.min(1, dt * (e.vh < term ? 5 : 2));
    e.vx += (steer * (easy ? 330 : 300) * (.4 + e.open * .6) - e.vx) * Math.min(1, dt * 3.5);
    e.x = clamp(e.x + (e.vx + Math.sin(e.t * .9) * (easy ? 10 : 34)) * dt, -300, 300);
    e.h += e.vh * dt; e.tilt = e.vx / 330;
    for (const b of btn) {
      if (!b.got && Math.hypot(b.x - e.x, b.h - e.h - 40) < 56) { b.got = true; e.got++; e.news.push(['button', b]); }
    }
    for (const b of bar) {
      b.now = b.x + Math.sin(e.t * .8 + b.s) * 50;
      if (!b.hit && Math.abs(b.now - e.x) < b.w * .6 && Math.abs(b.h - e.h - 30) < 34) {
        b.hit = true; e.bumps++; e.dizzy = .6; e.vx = (e.x > b.now ? 1 : -1) * 260; e.vh = 160;
        e.news.push(['bonk', b]);
      }
    }
    if (e.h <= 16) {
      e.h = 0; e.mode = 'down'; e.wait = 1.9; e.off = Math.abs(e.x - e.target);
      e.soft = clamp(1 - (-e.vh - 140) / 330, 0, 1); e.news.push(['land', e.off, e.soft]);
    }
  };
  e.judge = () => [
    ten((3 + e.got * .6) * (easy ? 1.15 : 1)),
    ten((10 - Math.max(0, e.off - 22) / 20 + (e.soft - 1) * 3) * (easy ? 1.05 : 1)),
    ten(5 + e.got * .3 + e.soft * 2 - e.bumps),
  ];
  return e;
}

// 10. Pillow Toss. Spin up a giant bolster pillow, aim the launch angle, and hurl it through dream lanterns!
export function shotput(easy) {
  const makeLanterns = () => Array.from({ length: 5 }, (_, i) => ({
    x: 260 + i * 215, h: 170 + (i % 2) * 115 + (i === 2 ? 40 : 0), hit: false, col: i,
  }));
  const e = {
    id: 'shotput', t: 0, go: 1, mode: 'ready', spinT: 0, spinA: 0, power: .2, lastKey: '',
    angleT: 0, angle: .78, px: 0, ph: 55, pvx: 0, pvy: 0, pRot: 0, bounced: false,
    lanterns: makeLanterns(), hits: 0, throws: [], angles: [], wait: 0, news: [], done: false,
  };
  const release = () => {
    e.mode = 'fly';
    const spd = 340 + e.power * (easy ? 450 : 420);
    e.px = 24; e.ph = 60; e.pvx = Math.cos(e.angle) * spd; e.pvy = Math.sin(e.angle) * spd;
    e.bounced = false; e.angles.push(1 - clamp(Math.abs(e.angle - .785) / .55, 0, 1));
    e.news.push(['throw', e.power, e.angle]);
  };
  e.press = (k) => {
    if (e.done) return;
    if (e.mode === 'ready') {
      e.mode = 'spin'; e.spinT = 2.5; e.power = .25; e.lastKey = String(k);
      e.news.push(['spin', e.power]);
    } else if (e.mode === 'spin') {
      const alt = String(k) !== e.lastKey;
      e.lastKey = String(k);
      e.power = clamp(e.power + (alt ? (easy ? .13 : .1) : (easy ? .08 : .06)), 0, 1);
      e.news.push(['spin', e.power]);
    } else if (e.mode === 'angle') {
      release();
    }
  };
  e.let = () => {};
  e.tick = (dt) => {
    e.t += dt; e.news.length = 0; if (e.done) return;
    if (e.mode === 'spin') {
      e.spinT -= dt;
      e.power = Math.max(.2, e.power - dt * (easy ? .07 : .11));
      e.spinA += (4 + e.power * 16) * dt;
      if (e.spinT <= 0) { e.mode = 'angle'; e.angleT = 0; e.news.push(['aim']); }
    } else if (e.mode === 'angle') {
      e.angleT += dt * (easy ? 2.1 : 3.0);
      e.angle = .3 + (Math.sin(e.angleT) * .5 + .5) * 1.0;
      if (e.angleT > 9) release();
    } else if (e.mode === 'fly') {
      e.pvy -= 520 * dt;
      e.px += e.pvx * dt; e.ph += e.pvy * dt; e.pRot += 9 * dt;
      for (const l of e.lanterns) {
        if (!l.hit && Math.hypot(l.x - e.px, l.h - e.ph) < 62) {
          l.hit = true; e.hits++; e.pvy = Math.max(e.pvy + 90, 120); e.pvx *= 1.05;
          e.news.push(['lantern', l]);
        }
      }
      if (e.ph <= 18 && e.pvy < 0) {
        if (!e.bounced && e.pvx > 160) {
          e.bounced = true; e.ph = 18; e.pvy = -e.pvy * .36; e.pvx *= .68;
          e.news.push(['bounce', e.px]);
        } else {
          e.ph = 18; e.mode = 'landed'; e.wait = 1.8;
          const d = e.px / 44; e.throws.push(d);
          e.news.push(['flump', d]);
        }
      }
    } else if (e.mode === 'landed') {
      e.wait -= dt;
      if (e.wait <= 0) {
        if (e.go >= 3) { e.done = true; e.news.push(['end']); }
        else {
          e.go++; e.mode = 'ready'; e.px = 0; e.ph = 55; e.power = .2; e.spinA = 0;
          e.lanterns = makeLanterns(); e.news.push(['again', e.go]);
        }
      }
    }
  };
  e.judge = () => {
    const bestT = e.throws.length ? Math.max(...e.throws) : 0;
    const bestA = e.angles.length ? Math.max(...e.angles) : 0;
    const q = easy ? 1.12 : 1;
    return [
      ten((bestT / 26) * 10 * q),
      ten((2.5 + bestA * 7.5) * q),
      ten((3 + e.hits * 1.4 + (bestT > 18 ? 1.5 : 0)) * q),
    ];
  };
  return e;
}

// 11. Pillow Tower. Drop 12 swinging fluffy pillows squarely onto a wobbly bedtime stack!
export function tower(easy) {
  const e = {
    id: 'tower', t: 0, left: 12, mode: 'swing', swingT: 0,
    blocks: [{ x: 0, y: 0, w: 146, col: 0, squash: 0 }],
    cur: { x: 0, y: 240, vy: 0, col: 1 },
    falling: null, sway: 0, swayV: 0, stacked: 0, perfects: 0, streak: 0, bestStreak: 0, drops: 0,
    wait: 0, news: [], done: false,
  };
  const topY = () => e.blocks.length * 44;
  const nextPillow = () => {
    e.cur = { x: Math.sin(e.swingT) * (easy ? 155 : 185), y: topY() + 185, vy: 0, col: e.blocks.length + e.drops };
    e.mode = 'swing';
  };
  e.press = (k) => {
    if (e.done || e.mode !== 'swing') return;
    if (k === 'left' || k === 'right' || k === 'space' || typeof k === 'number') {
      e.mode = 'drop'; e.cur.vy = 0; e.news.push(['drop']);
    }
  };
  e.let = () => {};
  e.tick = (dt) => {
    e.t += dt; e.news.length = 0; if (e.done) return;
    for (const b of e.blocks) b.squash = Math.max(0, b.squash - dt * 4);
    e.swayV += (-e.sway * 18 - e.swayV * 3.5) * dt;
    e.sway += e.swayV * dt;
    if (e.falling) {
      e.falling.vy -= 920 * dt; e.falling.x += e.falling.vx * dt; e.falling.y += e.falling.vy * dt; e.falling.a += e.falling.va * dt;
      if (e.falling.y < topY() - 320) e.falling = null;
    }
    if (e.mode === 'finish') {
      e.wait -= dt; if (e.wait <= 0) { e.done = true; e.news.push(['end']); } return;
    }
    const spd = (easy ? 1.75 : 2.35) + e.stacked * (easy ? .07 : .11);
    if (e.mode === 'swing') {
      e.swingT += dt * spd;
      const top = e.blocks.at(-1);
      e.cur.x = top.x * .35 + Math.sin(e.swingT) * (easy ? 155 : 185);
      e.cur.y = topY() + 185;
    } else if (e.mode === 'drop') {
      e.cur.vy -= 1350 * dt;
      e.cur.y += e.cur.vy * dt;
      const targetY = topY();
      if (e.cur.y <= targetY) {
        const top = e.blocks.at(-1);
        const topX = top.x + e.sway * (e.blocks.length - 1) * 2.5;
        const off = e.cur.x - topX;
        const limit = easy ? 84 : 66;
        e.left--;
        if (Math.abs(off) <= limit) {
          const perf = Math.abs(off) <= (easy ? 24 : 16);
          const nx = perf ? top.x : top.x + off * .72;
          e.blocks.push({ x: clamp(nx, -150, 150), y: targetY, w: 140, col: e.cur.col, squash: 1 });
          e.stacked++;
          if (perf) { e.perfects++; e.streak++; e.bestStreak = Math.max(e.bestStreak, e.streak); }
          else { e.streak = 0; e.swayV += off * .03; }
          e.news.push(['stack', perf ? 2 : 1, off]);
        } else {
          e.drops++; e.streak = 0;
          e.falling = { x: e.cur.x, y: targetY, vx: Math.sign(off) * 140, vy: 80, a: 0, va: Math.sign(off) * 5, col: e.cur.col };
          e.news.push(['tumble', off]);
        }
        if (e.left <= 0) { e.mode = 'finish'; e.wait = 1.4; }
        else nextPillow();
      }
    }
  };
  e.judge = () => {
    const q = easy ? 1.1 : 1;
    return [
      ten((1.5 + (e.stacked / 12) * 8.5) * q),
      ten((2 + e.perfects * .8 + (e.stacked / 12) * 3.5) * q),
      ten((2.5 + e.bestStreak * .9 + (e.drops === 0 ? 2 : 0)) * q),
    ];
  };
  return e;
}

// 12. Stuffie Trampoline. Slide your quilted blanket to bounce falling plushies into the Moon Basket — dodge alarm clocks!
export function catchGame(easy) {
  const DURATION = 26;
  const e = {
    id: 'catch', t: 0, left: DURATION, x: 0, vx: 0, hold: 0, aim: null,
    items: [], spawnT: .6, bounceAnim: 0, dizzy: 0, basketX: 0,
    bounced: 0, baskets: 0, stars: 0, missed: 0, clocks: 0, dodged: 0, combo: 0, bestCombo: 0,
    news: [], done: false,
  };
  let seed = Math.floor(Math.random() * 1e6) + 19;
  const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  e.press = (k) => {
    if (e.done) return;
    if (k === 'left') e.hold = -1;
    else if (k === 'right') e.hold = 1;
  };
  e.let = () => { e.hold = 0; };
  e.tick = (dt) => {
    e.t += dt; e.news.length = 0; if (e.done) return;
    e.left = Math.max(0, DURATION - e.t);
    e.bounceAnim = Math.max(0, e.bounceAnim - dt * 4);
    e.dizzy = Math.max(0, e.dizzy - dt);
    e.basketX = Math.sin(e.t * .8) * 140;
    const steer = e.aim !== null ? clamp((e.aim - e.x) / 48, -1, 1) : e.hold;
    const maxV = e.dizzy > 0 ? 140 : (easy ? 470 : 510);
    e.vx += (steer * maxV - e.vx) * Math.min(1, dt * 14);
    e.x = clamp(e.x + e.vx * dt, -265, 265);

    if (e.left > 1.8) {
      e.spawnT -= dt;
      if (e.spawnT <= 0) {
        e.spawnT = easy ? (1.05 + r() * .35) : (.78 + r() * .32);
        const roll = r();
        const kind = roll < (easy ? .14 : .22) ? 'alarm' : roll < .36 ? 'star' : (['bear', 'duck', 'frog'][Math.floor(r() * 3)]);
        e.items.push({
          x: (r() - .5) * 440, h: 520, vx: (r() - .5) * 40, vy: -(easy ? 55 : 95),
          kind, state: 'fall', rot: 0, spin: (r() - .5) * 3,
        });
      }
    }

    const padW = easy ? 76 : 62;
    for (const it of e.items) {
      if (it.state === 'done') continue;
      if (it.state === 'fall') {
        it.vy -= (easy ? 260 : 350) * dt;
        it.vy = Math.max(it.vy, easy ? -270 : -340);
        it.x = clamp(it.x + it.vx * dt, -280, 280);
        it.h += it.vy * dt;
        it.rot += it.spin * dt;
        if (it.h <= 56 && it.h >= 12 && Math.abs(it.x - e.x) <= padW) {
          if (it.kind === 'alarm') {
            it.state = 'done'; e.dizzy = .75; e.clocks++; e.combo = 0;
            e.news.push(['alarm', it]);
          } else {
            it.state = 'up';
            it.vy = 620;
            it.vx = clamp((e.basketX - it.x) * 1.15 + (it.x - e.x) * 1.6, -240, 240);
            e.bounceAnim = 1; e.bounced++; e.combo++; e.bestCombo = Math.max(e.bestCombo, e.combo);
            if (it.kind === 'star') e.stars++;
            e.news.push(['catch', it]);
          }
        } else if (it.h < -10) {
          it.state = 'done';
          if (it.kind === 'alarm') { e.dodged++; }
          else { e.missed++; e.combo = 0; e.news.push(['miss', it]); }
        }
      } else if (it.state === 'up') {
        it.vy -= 420 * dt;
        it.x += it.vx * dt; it.h += it.vy * dt; it.rot += 8 * dt;
        if (Math.hypot(it.x - e.basketX, it.h - 430) < 68) {
          it.state = 'done'; e.baskets++;
          e.news.push(['basket', it]);
        } else if (it.h > 620 || it.h < 0) {
          it.state = 'done';
        }
      }
    }
    e.items = e.items.filter((it) => it.state !== 'done');
    if (e.left <= 0) { e.done = true; e.news.push(['end']); }
  };
  e.judge = () => {
    const total = Math.max(1, e.bounced + e.missed);
    const ratio = e.bounced / total;
    const q = easy ? 1.12 : 1;
    return [
      ten((2 + e.bounced * .42 + e.baskets * .55) * q),
      ten((2 + ratio * 7.5 - e.clocks * 1.2 + Math.min(1, e.dodged * .3)) * q),
      ten((2.5 + e.stars * 1.3 + e.bestCombo * .45) * q),
    ];
  };
  return e;
}

export const EVENTS = [
  // Wing 1: Air & Springs
  { id: 'bounce', name: 'The Big Bounce', cup: 'air', judges: ['ted', 'hoot', 'olly'], make: bounce, say: 'Tap as you land to go higher. Hold a side to somersault and strike poses!' },
  { id: 'longjump', name: 'Pillow Long Jump', cup: 'air', judges: ['ted', 'snug', 'olly'], make: longjump, say: 'Tap the left to run. Tap the right to jump, and hold it to flap.' },
  { id: 'vault', name: 'Bunk-Bed Vault', cup: 'air', judges: ['boom', 'hoot', 'olly'], make: vault, say: 'Tap left to sprint, then tap right at the springboard to vault the bunk!' },
  { id: 'dive', name: 'Duvet Dive', cup: 'air', judges: ['ted', 'pin', 'pip'], make: dive, say: 'Tap to leap off the shelf, flip and pose, then straighten up for the duvet!' },
  // Wing 2: Slip & Balance
  { id: 'skating', name: 'Sock Skating', cup: 'balance', judges: ['ted', 'hoot', 'olly'], make: skating, say: 'Tap left or right when a sock reaches the line.' },
  { id: 'balance', name: 'Headboard Tightrope', cup: 'balance', judges: ['barnaby', 'snug', 'biscuit'], make: balance, say: 'Hold left or right to keep your cushion stack steady across the headboard!' },
  { id: 'hurdles', name: 'Slipper Hurdles', cup: 'balance', judges: ['boom', 'pin', 'olly'], make: hurdles, say: 'Tap left to sprint faster, tap right to hop over every bedtime hurdle!' },
  { id: 'curling', name: 'Cushion Curling', cup: 'balance', judges: ['ted', 'pin', 'biscuit'], make: curling, say: 'Tap to slide the pillow, then tap left and right to sweep it onto the bullseye!' },
  // Wing 3: Pillow & Dream
  { id: 'glide', name: 'Dressing-gown Glide', cup: 'dream', judges: ['ted', 'snug', 'pip'], make: glide, say: 'Hold where you want to float. Let go to drop faster.' },
  { id: 'shotput', name: 'Pillow Toss', cup: 'dream', judges: ['boom', 'hoot', 'pip'], make: shotput, say: 'Tap left and right fast to spin up, then tap again to launch the bolster!' },
  { id: 'tower', name: 'Pillow Tower', cup: 'dream', judges: ['barnaby', 'pin', 'biscuit'], make: tower, say: 'Tap anywhere to drop each swinging pillow squarely onto the wobbly tower!' },
  { id: 'catch', name: 'Stuffie Trampoline', cup: 'dream', judges: ['barnaby', 'snug', 'pip'], make: catchGame, say: 'Slide left or right to bounce falling plushies into the Moon Basket — dodge alarm clocks!' },
];

export const CUPS = [
  { id: 'air', name: 'Air & Springs Cup', short: 'Air Cup', ids: ['bounce', 'longjump', 'vault', 'dive'], max: 120 },
  { id: 'balance', name: 'Slip & Balance Cup', short: 'Balance Cup', ids: ['skating', 'balance', 'hurdles', 'curling'], max: 120 },
  { id: 'dream', name: 'Pillow & Dream Cup', short: 'Dream Cup', ids: ['glide', 'shotput', 'tower', 'catch'], max: 120 },
  { id: 'all', name: 'The Whole Mattress Olympics', short: 'All 12 Events', ids: EVENTS.map((ev) => ev.id), max: 360 },
];

export const medal = (n) => (n >= 25 ? 3 : n >= 17 ? 2 : 1);
export const MEDALS = ['', 'Plain Biscuit', 'Jammy Biscuit', 'Chocolate Biscuit'];
