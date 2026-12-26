import { h, $, ready, save, sound, score, stage, drag, button, keep, keys, clamp, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { SUITS, HILLS, TRICK_NAMES, rampY, rampSlope, landingY, landingSlope, buildUpdrafts, makeJudgeSvg, makeTrophyThumb } from './hills.js';

await ready;

// Declare all state and timers up front (no TDZ)
const main = $('#main');
const view = h('div', { class: 'full' });
main.append(view);

const fx = sparks();

let saved = await save.get('skijump', { suit: 0, best: {} });
let suitIdx = saved.suit ?? 0;
let bestHills = saved.best ?? {};

let mode = 'menu'; // 'menu' | 'jump'
let activeHill = HILLS[0];
let run = null;
let holdingAction = false;
let touchPitchDir = 0;
let pointerStartX = null;
let pointerPitch = 0;
let time = 0;
let judgeDelayTimer = null;

// UI Elements
const overlay = h('div', { class: 'overlay' });
const hudLeft = h('div', { class: 'pill' });
const hudRight = h('div', { class: 'pill' });
const btnRestart = button('Jump Again', () => startJump(activeHill), { class: 'btn soft' });
const btnHills = button('6 Hills', () => { clearTimeout(judgeDelayTimer); mode = 'menu'; renderMenu(); }, { class: 'btn soft' });
const hud = h('div', { class: 'hud', hidden: true },
  h('div', { class: 'row' }, hudLeft, hudRight),
  h('div', { class: 'row' }, btnRestart, btnHills),
);
const phaseHint = h('div', { class: 'phasehint', hidden: true });

const btnPitchUp = h('button', {
  type: 'button', class: 'tbtn', 'aria-label': 'Lean back / nose up',
  onpointerdown: (e) => { e.preventDefault(); touchPitchDir = -1; },
  onpointerup: () => { if (touchPitchDir === -1) touchPitchDir = 0; },
  onpointercancel: () => { if (touchPitchDir === -1) touchPitchDir = 0; },
  onpointerleave: () => { if (touchPitchDir === -1) touchPitchDir = 0; },
}, '↶');
const btnPitchDown = h('button', {
  type: 'button', class: 'tbtn', 'aria-label': 'Lean forward / nose down',
  onpointerdown: (e) => { e.preventDefault(); touchPitchDir = 1; },
  onpointerup: () => { if (touchPitchDir === 1) touchPitchDir = 0; },
  onpointercancel: () => { if (touchPitchDir === 1) touchPitchDir = 0; },
  onpointerleave: () => { if (touchPitchDir === 1) touchPitchDir = 0; },
}, '↷');
const btnAction = h('button', {
  type: 'button', class: 'actbtn',
  onpointerdown: (e) => { e.preventDefault(); holdingAction = true; onActionTap(); },
  onpointerup: () => { holdingAction = false; onActionRelease(); },
  onpointercancel: () => { holdingAction = false; },
}, '⬇ Hold Tuck!');
const controlBar = h('div', { class: 'cbar', hidden: true }, btnPitchUp, btnAction, btnPitchDown);
const judgeBox = h('div', { class: 'judgebox', hidden: true });

view.append(hud, phaseHint, controlBar, judgeBox, overlay);

function persist() {
  save.set('skijump', { suit: suitIdx, best: bestHills });
  let total = 0;
  for (const hl of HILLS) {
    const b = bestHills[hl.id];
    if (b) total += Math.round(b.points);
  }
  if (total > 0) score('ski-jump', total);
}

function medalTag(m) {
  return m === 3 ? '🥇 Gold' : m === 2 ? '🥈 Silver' : m === 1 ? '🥉 Bronze' : 'No medal';
}

function renderMenu() {
  hud.hidden = true;
  phaseHint.hidden = true;
  controlBar.hidden = true;
  judgeBox.hidden = true;
  overlay.hidden = false;

  const golds = HILLS.filter((hl) => bestHills[hl.id]?.medal >= 3).length;

  const suitsBar = h('div', { class: 'suitrow' },
    h('strong', 'Skier Suit:'),
    ...SUITS.map((su, idx) => h('button', {
      type: 'button', class: 'suitbtn', 'aria-pressed': suitIdx === idx,
      onclick: () => { suitIdx = idx; persist(); renderMenu(); },
    }, h('span', { class: 'dot', style: `background:${su.jacket}` }), su.name)),
  );

  const grid = h('div', { class: 'hgrid' }, HILLS.map((hl, i) => {
    const b = bestHills[hl.id];
    return h('button', {
      type: 'button', class: 'hcard',
      onclick: () => startJump(hl),
    },
      h('small', `Hill ${i + 1} · K-${hl.kPoint}m · ${hl.subtitle}`),
      h('b', hl.name),
      h('div', { class: 'scoreline' }, b ? `${medalTag(b.medal)} · ${b.dist.toFixed(1)}m (${b.points.toFixed(1)} pts)` : `Gold Target: ${hl.goldPts} pts`),
      h('small', `${hl.updrafts} Wind Updrafts · 3 Bunny Judges`),
    );
  }));

  overlay.replaceChildren(h('div', { class: 'shell' },
    h('div', { class: 'topbar' },
      h('h1', 'Snowy Ski Jump'),
      h('div', { style: 'color:#fff;font-weight:700' }, `Gold Trophies: ${golds}/6 🥇`),
    ),
    h('div', { class: 'panel' },
      h('p', { style: 'margin:0;font-weight:700' }, '1) Hold Space/Down to tuck for speed · 2) Jump right at the golden ramp lip · 3) Balance pitch (◀ ▶), ride updrafts & pull Trick Flips (Space/Up) · 4) Tap Land (Down) for a crisp Telemark landing!'),
      suitsBar,
      grid,
    ),
  ));
}

function startJump(hill) {
  clearTimeout(judgeDelayTimer);
  activeHill = hill;
  mode = 'jump';
  overlay.hidden = true;
  judgeBox.hidden = true;
  hud.hidden = false;
  phaseHint.hidden = false;
  controlBar.hidden = false;
  holdingAction = false;
  touchPitchDir = 0;
  pointerPitch = 0;

  const startX = hill.lipX - hill.rampLen + 22;
  run = {
    hill,
    phase: 'inrun', // 'inrun' | 'air' | 'landed' | 'crashed'
    x: startX,
    y: rampY(hill, startX),
    vx: 65,
    vy: 0,
    speed: 65,
    tucking: false,
    pitch: 0, // radians, ideal flight ~ -0.18 .. +0.18
    flipAngle: 0,
    flipping: false,
    tricksDone: 0,
    takeoffQuality: 0, // 0..1
    takeoffText: '',
    telemarkReady: false,
    telemarkStuck: false,
    updrafts: buildUpdrafts(hill),
    distMeters: 0,
    camX: startX,
    camY: rampY(hill, startX),
    slideTimer: 0,
    judged: false,
    trail: [],
  };
  sfx('go', { vol: 0.7 });
  updateControlLabels();
}

function updateControlLabels() {
  if (!run) return;
  if (run.phase === 'inrun') {
    const distToLip = run.hill.lipX - run.x;
    if (distToLip < 115) {
      btnAction.textContent = '⬆ JUMP NOW!';
      phaseHint.textContent = '✨ Release or tap JUMP right at the golden lip!';
    } else {
      btnAction.textContent = '⬇ Hold Tuck!';
      phaseHint.textContent = 'Hold Space / Down / Tuck Button to build ramp speed!';
    }
  } else if (run.phase === 'air') {
    const alt = landingY(run.hill, run.x) - run.y;
    if (alt < 120 && run.vy > 40) {
      btnAction.textContent = '🎿 Telemark Land!';
      phaseHint.textContent = 'Level your skis (◀ ▶) & hold Down / Land for a Telemark Landing!';
    } else {
      btnAction.textContent = '🌀 Trick Flip!';
      phaseHint.textContent = 'Balance pitch (◀ ▶) in green zone · Ride updrafts · Tap Space for Trick Flips!';
    }
  } else {
    phaseHint.textContent = run.phase === 'landed' ? '🎉 Sliding to the bunny judges!' : '❄️ Snow poof! Dusting off the snow!';
  }
}

function doTakeoff() {
  if (!run || run.phase !== 'inrun') return;
  const distToLip = run.hill.lipX - run.x;
  // Quality peaks when distToLip is between 0 and 65 px
  let q = 0.25;
  if (distToLip >= -18 && distToLip <= 80) {
    q = clamp(1 - Math.abs(distToLip - 26) / 68, 0.35, 1);
  }
  run.takeoffQuality = q;
  run.phase = 'air';
  const boost = 1 + q * 0.22;
  const launchSpd = run.speed * boost;
  run.vx = launchSpd * 0.94;
  run.vy = -launchSpd * (0.24 + q * 0.16);
  run.pitch = -0.14;
  sfx('jump', { rate: 1 + q * 0.2 });
  if (q > 0.78) {
    run.takeoffText = 'PERFECT TAKE-OFF!';
    sfx('sparkle', { vol: 0.75 });
    fx.words(view.clientWidth * 0.45, view.clientHeight * 0.35, 'PERFECT TAKE-OFF!', '#ffd23a', 17);
  } else if (q > 0.48) {
    run.takeoffText = 'Nice Take-off!';
    fx.words(view.clientWidth * 0.45, view.clientHeight * 0.35, 'Nice Take-off!', '#a8f7ff', 15);
  } else {
    run.takeoffText = 'Early/Late Hop';
  }
  updateControlLabels();
}

function tryTrickFlip() {
  if (!run || run.phase !== 'air' || run.flipping) return;
  const alt = landingY(run.hill, run.x) - run.y;
  if (alt < 75) {
    // Low altitude: prepare telemark landing instead!
    run.telemarkReady = true;
    return;
  }
  run.flipping = true;
  run.flipAngle = 0;
  sfx('whoosh', { rate: 1.25 });
}

function onActionTap() {
  if (!run) return;
  if (run.phase === 'inrun') {
    const distToLip = run.hill.lipX - run.x;
    if (distToLip < 105) doTakeoff();
  } else if (run.phase === 'air') {
    const alt = landingY(run.hill, run.x) - run.y;
    if (alt < 120 && run.vy > 40) run.telemarkReady = true;
    else tryTrickFlip();
  }
}

function onActionRelease() {
  if (!run) return;
  if (run.phase === 'inrun' && run.hill.lipX - run.x < 105) {
    doTakeoff();
  }
}

addEventListener('press', (e) => {
  if (mode !== 'jump' || !run) return;
  if (e.detail === 'jump') {
    if (run.phase === 'inrun') {
      if (run.hill.lipX - run.x < 115) doTakeoff();
    } else if (run.phase === 'air') {
      tryTrickFlip();
    }
  } else if (e.detail === 'up') {
    if (run.phase === 'inrun' && run.hill.lipX - run.x < 115) doTakeoff();
    else if (run.phase === 'air') tryTrickFlip();
  } else if (e.detail === 'down') {
    if (run.phase === 'air') run.telemarkReady = true;
  }
});

function showJudges() {
  if (!run || run.judged) return;
  run.judged = true;
  const hl = run.hill;

  // Distance points: 60 base at K-point + 1.8 per meter beyond K-point
  const distPts = Math.max(15, 60 + (run.distMeters - hl.kPoint) * 1.8);

  // 3 Bunny Judges each score out of 20.0
  const jTakeoff = clamp(12 + run.takeoffQuality * 7.5 + (Math.random() * 0.5), 10, 20);
  const jFlight = clamp(12.5 + run.tricksDone * 2.8 + (run.updrafts.filter((u) => u.used).length * 1.1), 10, 20);
  const jLand = run.phase === 'crashed'
    ? clamp(8.5 + Math.random() * 2, 7, 12)
    : (run.telemarkStuck ? clamp(18.5 + Math.random() * 1.5, 18.5, 20) : clamp(15 + Math.random() * 1.8, 14, 17.5));

  const stylePts = jTakeoff + jFlight + jLand;
  const totalPts = distPts + stylePts;

  let medal = 0;
  if (totalPts >= hl.goldPts) medal = 3;
  else if (totalPts >= hl.silverPts) medal = 2;
  else if (totalPts >= hl.bronzePts) medal = 1;

  const prev = bestHills[hl.id];
  if (!prev || totalPts > prev.points) {
    bestHills[hl.id] = { dist: run.distMeters, points: totalPts, medal: Math.max(medal, prev?.medal ?? 0) };
  }
  persist();

  if (medal >= 2) sound.win();
  else sfx('applause');

  const idx = HILLS.findIndex((x) => x.id === hl.id);
  const nextHill = HILLS[idx + 1];

  const judges = [
    { name: 'Judge Clover', role: 'Take-off', val: jTakeoff, fluff: '#fff4df', scarf: '#e64539' },
    { name: 'Judge Pip', role: 'Flight & Tricks', val: jFlight, fluff: '#e6f5ff', scarf: '#2986e3' },
    { name: 'Judge Mochi', role: 'Telemark', val: jLand, fluff: '#ffe6f0', scarf: '#26b385' },
  ];

  judgeBox.hidden = false;
  judgeBox.replaceChildren(h('div', { class: 'in' },
    h('h2', medal === 3 ? '🥇 Gold Trophy Jump!' : medal === 2 ? '🥈 Silver Medal Jump!' : medal === 1 ? '🥉 Bronze Medal Jump!' : '🎿 Nice Ski Jump!'),
    h('div', { style: 'font:400 2.1rem/1 var(--puffy);color:#2e55b5' }, `${run.distMeters.toFixed(1)}m · ${totalPts.toFixed(1)} pts`),
    h('p', { style: 'margin:0;font-weight:700' }, `${hl.name} (K-${hl.kPoint}m) · Tricks: ${run.tricksDone} · ${run.telemarkStuck ? 'Crisp Telemark!' : run.phase === 'crashed' ? 'Snow-Poof Tumble!' : 'Solid Landing!'}`),
    h('div', { class: 'judgerow' }, judges.map((j) => h('div', { class: 'jcard' },
      h('div', { svg: makeJudgeSvg(j.fluff, j.scarf) }),
      h('b', j.val.toFixed(1)),
      h('small', `${j.name}`),
      h('small', { style: 'opacity:.65' }, j.role),
    ))),
    h('div', { class: 'row', style: 'justify-content:center;margin-top:6px' },
      nextHill && button(`Next: ${nextHill.name} ▶`, () => startJump(nextHill), { class: 'btn big', style: 'min-height:52px;font-size:1.15rem' }),
      button('Jump Again', () => startJump(hl), { class: 'btn' }),
      button('Keep Trophy 🏆', async () => {
        const thumb = makeTrophyThumb(hl, run.distMeters, totalPts, Math.max(1, medal));
        await keep('skijump', {
          data: { hillId: hl.id, hillName: hl.name, dist: Number(run.distMeters.toFixed(1)), points: Number(totalPts.toFixed(1)), medal },
          thumb,
          title: `${hl.name} ${run.distMeters.toFixed(0)}m Trophy`,
        });
      }, { class: 'btn soft' }),
      button('All 6 Hills', () => { mode = 'menu'; renderMenu(); }, { class: 'btn soft' }),
    ),
  ));
}

function updateJump(dt, w, hgt) {
  if (!run) return;
  const hl = run.hill;

  if (run.phase === 'inrun') {
    run.tucking = holdingAction || keys.has('down') || keys.has('jump');
    const accel = run.tucking ? 265 : 155;
    run.speed = Math.min(hl.maxSpeed, run.speed + accel * dt);
    const sl = rampSlope(hl, run.x);
    run.x += Math.cos(sl) * run.speed * dt;
    run.y = rampY(hl, run.x);
    run.pitch = sl;
    if (run.x >= hl.lipX) {
      // Auto-launch if player didn't jump right before the edge
      doTakeoff();
    }
  } else if (run.phase === 'air') {
    // Pitch balancing
    let pitchIn = 0;
    if (keys.has('left')) pitchIn -= 1;
    if (keys.has('right')) pitchIn += 1;
    if (touchPitchDir !== 0) pitchIn = touchPitchDir;
    if (pointerPitch !== 0) pitchIn = pointerPitch;

    run.pitch = clamp(run.pitch + pitchIn * 1.9 * dt, -0.78, 0.78);

    // Aerodynamic glide physics: sweet spot pitch is [-0.26 .. +0.16]
    const inSweetSpot = run.pitch >= -0.26 && run.pitch <= 0.16;
    const gravity = inSweetSpot ? 178 : 255;
    const liftDrag = inSweetSpot ? 0.996 : 0.985;

    // Check shimmering updraft wind columns
    for (const u of run.updrafts) {
      if (Math.abs(run.x - u.x) < u.w * 0.6 && run.y > u.topY && run.y < u.botY) {
        run.vy -= u.strength * dt;
        run.vx += 24 * dt;
        if (!u.used) {
          u.used = true;
          sfx('wind', { vol: 0.6, rate: 1.2 });
          sfx('power-up', { vol: 0.5, rate: 1.2 });
          fx.words(w * 0.5, hgt * 0.35, 'UPDRAFT LIFT!', '#7af0ff', 16);
        }
      }
    }

    // Mid-air trick flip rotation
    if (run.flipping) {
      run.flipAngle += dt * 9.5;
      if (run.flipAngle >= Math.PI * 2) {
        run.flipping = false;
        run.flipAngle = 0;
        run.tricksDone++;
        const tName = TRICK_NAMES[(run.tricksDone - 1) % TRICK_NAMES.length];
        sfx('star', { vol: 0.75, rate: 1 + run.tricksDone * 0.08 });
        fx.burst(w * 0.42, hgt * 0.46, { n: 16, colours: ['#ffd23a', '#7af0ff', '#ff8fc4'], speed: 200 });
        fx.words(w * 0.45, hgt * 0.34, `${tName}! +Style`, '#ffd23a', 15);
      }
    }

    if (keys.has('down')) run.telemarkReady = true;

    run.vy += gravity * dt;
    run.vx *= Math.pow(liftDrag, dt * 60);
    run.x += run.vx * dt;
    run.y += run.vy * dt;

    run.trail.push([run.x, run.y]);
    if (run.trail.length > 42) run.trail.shift();

    // Check landing contact
    const gy = landingY(hl, run.x);
    if (run.y >= gy) {
      run.y = gy;
      run.distMeters = Math.max(5, (run.x - hl.lipX) / 9.5);
      const slopeAng = landingSlope(hl, run.x);
      const pitchErr = Math.abs(run.pitch - slopeAng * 0.45);
      const badLanding = run.flipping || pitchErr > 0.62;
      if (badLanding) {
        run.phase = 'crashed';
        run.vx *= 0.42;
        sfx('bump', { vol: 0.8 });
        sfx('giggle', { vol: 0.6 });
        fx.shake(10);
        fx.burst(w * 0.42, hgt * 0.52, { n: 26, colours: ['#fff', '#bde8ff', '#ffd23a'], speed: 230 });
        fx.words(w * 0.48, hgt * 0.36, 'SNOW POOF!', '#fff', 18);
      } else {
        run.phase = 'landed';
        run.telemarkStuck = run.telemarkReady || pitchErr < 0.25;
        sfx('land', { vol: 0.85 });
        if (run.telemarkStuck) {
          sfx('applause', { vol: 0.7 });
          fx.burst(w * 0.42, hgt * 0.52, { n: 22, colours: ['#ffd23a', '#fff', '#7af0ff'], speed: 210 });
          fx.words(w * 0.48, hgt * 0.36, 'TELEMARK LANDING!', '#ffd23a', 17);
        }
      }
      judgeDelayTimer = setTimeout(() => showJudges(), 1400);
    }
  } else {
    // Outrun slide
    run.slideTimer += dt;
    run.vx *= Math.pow(0.28, dt);
    run.x += run.vx * dt;
    run.y = landingY(hl, run.x);
    run.pitch = landingSlope(hl, run.x);
  }

  // Smooth camera tracking
  const targetCamX = run.x + 120;
  const targetCamY = run.y - 30;
  run.camX += (targetCamX - run.camX) * Math.min(1, dt * 6);
  run.camY += (targetCamY - run.camY) * Math.min(1, dt * 6);

  // HUD updates
  const kmh = Math.round((run.phase === 'inrun' ? run.speed : Math.hypot(run.vx, run.vy)) * 0.22);
  const liveDist = run.x > hl.lipX ? ((run.x - hl.lipX) / 9.5) : 0;
  hudLeft.replaceChildren(h('b', `${liveDist.toFixed(1)}m`), h('span', `K-${hl.kPoint}m · ${hl.name}`));
  hudRight.replaceChildren(h('b', `${kmh} km/h`), h('span', `Tricks: ${run.tricksDone}`));
  updateControlLabels();
}

function drawSkier(ctx, sx, sy, pitch, flipAngle, suit, tucking, telemark, crashed) {
  ctx.save();
  ctx.translate(sx, sy);
  ctx.rotate(pitch + flipAngle);

  if (crashed) {
    // Silly snow tumble cloud with sticking-up skis
    ctx.fillStyle = '#fff';
    for (let i = 0; i < 6; i++) {
      const a = i * 1.05 + time * 4;
      ctx.beginPath(); ctx.arc(Math.cos(a) * 14, Math.sin(a) * 10 - 6, 12, 0, Math.PI * 2); ctx.fill();
    }
    ctx.strokeStyle = suit.skis;
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(-18, -22); ctx.lineTo(14, 4); ctx.moveTo(16, -24); ctx.lineTo(-10, 6); ctx.stroke();
    ctx.restore();
    return;
  }

  // Skis
  ctx.strokeStyle = suit.skis;
  ctx.lineWidth = 4.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-26, 2); ctx.lineTo(26, 2); ctx.quadraticCurveTo(32, 2, 34, -4);
  ctx.stroke();

  // Legs (telemark lunge vs tuck vs glide)
  ctx.strokeStyle = '#1d2350';
  ctx.lineWidth = 5;
  if (telemark) {
    ctx.beginPath();
    ctx.moveTo(-8, 1); ctx.lineTo(-2, -14); ctx.lineTo(10, 1);
    ctx.stroke();
  } else if (tucking) {
    ctx.beginPath();
    ctx.moveTo(-6, 1); ctx.lineTo(-10, -10); ctx.lineTo(2, -14);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(-4, 1); ctx.lineTo(4, -18);
    ctx.stroke();
  }

  // Jacket torso
  ctx.strokeStyle = suit.jacket;
  ctx.lineWidth = 8;
  const tx = tucking ? 12 : 14;
  const ty = tucking ? -16 : -26;
  ctx.beginPath();
  ctx.moveTo(tucking ? -4 : 2, tucking ? -12 : -18);
  ctx.lineTo(tx, ty);
  ctx.stroke();

  // Fluttering scarf
  ctx.strokeStyle = suit.scarf;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(tx - 2, ty + 2);
  ctx.quadraticCurveTo(tx - 16, ty - 4 + Math.sin(time * 18) * 4, tx - 26, ty + 3);
  ctx.stroke();

  // Head & helmet goggles
  ctx.fillStyle = '#fff';
  ctx.strokeStyle = '#1d2350';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(tx + 5, ty - 6, 7.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = suit.jacket;
  ctx.beginPath(); ctx.arc(tx + 5, ty - 8, 7.8, Math.PI, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#9fe8ff';
  ctx.fillRect(tx + 5, ty - 8, 6, 4);

  ctx.restore();
}

function drawJumpScene(ctx, w, hgt) {
  const hl = run?.hill ?? activeHill;
  const camX = run ? run.camX : hl.lipX;
  const camY = run ? run.camY : hl.lipY;

  // Sky gradient
  const sky = ctx.createLinearGradient(0, 0, 0, hgt);
  sky.addColorStop(0, hl.skyTop);
  sky.addColorStop(1, hl.skyBot);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, hgt);

  // Aurora ribbons for Northern Lights Peak
  if (hl.aurora) {
    for (let i = 0; i < 3; i++) {
      ctx.strokeStyle = i % 2 ? '#59ffbe44' : '#9c6bff44';
      ctx.lineWidth = 28;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 35) {
        const y = hgt * 0.22 + Math.sin(x * 0.009 + time + i * 1.6) * 24 + i * 20;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  }

  // Parallax mountain peaks
  ctx.fillStyle = '#ffffff55';
  ctx.beginPath();
  ctx.moveTo(0, hgt);
  for (let i = -1; i <= 7; i++) {
    const px = i * 260 - ((camX * 0.14) % 260);
    const py = hgt * 0.56 - ((Math.abs(i * 47 + 23)) % 110);
    ctx.lineTo(px, py);
    ctx.lineTo(px + 130, hgt * 0.68);
  }
  ctx.lineTo(w, hgt);
  ctx.closePath();
  ctx.fill();

  // World-space transform
  const ox = w * 0.36 - camX;
  const oy = hgt * 0.50 - camY;
  ctx.save();
  ctx.translate(ox, oy);

  // Olympic Cloud puffs below ramp if clouds hill
  if (hl.clouds) {
    ctx.fillStyle = '#ffffffaa';
    for (let x = hl.lipX - 300; x < hl.lipX + 2600; x += 210) {
      const cy = landingY(hl, Math.max(hl.lipX, x)) + 90;
      ctx.beginPath(); ctx.arc(x, cy, 48, 0, Math.PI * 2); ctx.arc(x + 42, cy - 10, 56, 0, Math.PI * 2); ctx.arc(x + 88, cy, 42, 0, Math.PI * 2); ctx.fill();
    }
  }

  // Wooden/steel ramp tower trestle
  const startX = hl.lipX - hl.rampLen;
  ctx.strokeStyle = '#334e85';
  ctx.lineWidth = 6;
  for (let x = startX + 30; x <= hl.lipX; x += 55) {
    const ry = rampY(hl, x);
    ctx.beginPath(); ctx.moveTo(x, ry); ctx.lineTo(x, ry + 320); ctx.stroke();
  }

  // Snowy in-run ramp surface
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 14;
  ctx.lineCap = 'round';
  ctx.beginPath();
  for (let x = startX; x <= hl.lipX; x += 12) {
    const y = rampY(hl, x);
    if (x === startX) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();

  // Golden take-off timing zone at ramp lip
  ctx.strokeStyle = '#ffd23a';
  ctx.lineWidth = 14;
  ctx.beginPath();
  for (let x = hl.lipX - 75; x <= hl.lipX; x += 8) {
    const y = rampY(hl, x);
    if (x === hl.lipX - 75) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();

  // Landing hill snow mass
  const maxLandX = hl.lipX + hl.kPoint * 22 + 900;
  ctx.fillStyle = '#eaf6ff';
  ctx.beginPath();
  ctx.moveTo(hl.lipX, landingY(hl, hl.lipX));
  for (let x = hl.lipX; x <= maxLandX; x += 28) {
    ctx.lineTo(x, landingY(hl, x));
  }
  ctx.lineTo(maxLandX, landingY(hl, maxLandX) + 700);
  ctx.lineTo(hl.lipX - 80, landingY(hl, maxLandX) + 700);
  ctx.closePath();
  ctx.fill();

  // Crisp snow edge highlight
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 6;
  ctx.beginPath();
  for (let x = hl.lipX; x <= maxLandX; x += 28) {
    const y = landingY(hl, x);
    if (x === hl.lipX) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();

  // Distance meter markers along landing hill (every 20m + red K-Point banner!)
  for (let m = 20; m <= hl.kPoint + 60; m += 20) {
    const mx = hl.lipX + m * 9.5;
    const my = landingY(hl, mx);
    ctx.fillStyle = '#4b7be5';
    ctx.fillRect(mx - 2, my - 26, 4, 26);
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.roundRect(mx - 20, my - 44, 40, 20, 6); ctx.fill();
    ctx.fillStyle = '#1d2350';
    ctx.font = '700 12px "Andika", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${m}m`, mx, my - 30);
  }
  // K-Point golden/red marker
  const kx = hl.lipX + hl.kPoint * 9.5;
  const ky = landingY(hl, kx);
  ctx.fillStyle = '#e64539';
  ctx.fillRect(kx - 3, ky - 46, 6, 46);
  ctx.beginPath(); ctx.roundRect(kx - 28, ky - 66, 56, 24, 8); ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.font = '400 13px "Bagel Fat One", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`K-${hl.kPoint}m`, kx, ky - 50);

  // Shimmering updraft wind columns
  if (run) {
    for (const u of run.updrafts) {
      const g = ctx.createLinearGradient(u.x, u.botY, u.x, u.topY);
      g.addColorStop(0, u.used ? '#ffd23a33' : '#7af0ff55');
      g.addColorStop(1, '#ffffff00');
      ctx.fillStyle = g;
      ctx.fillRect(u.x - u.w * 0.5, u.topY, u.w, u.botY - u.topY);
      ctx.strokeStyle = '#ffffffaa';
      ctx.lineWidth = 2.5;
      for (let i = 0; i < 3; i++) {
        const uy = u.botY - (((time * 130 + i * 70) % (u.botY - u.topY)));
        ctx.beginPath();
        ctx.moveTo(u.x - 14, uy + 8); ctx.lineTo(u.x, uy - 6); ctx.lineTo(u.x + 14, uy + 8);
        ctx.stroke();
      }
    }

    // Flight vapor trail
    if (run.trail.length > 2) {
      ctx.strokeStyle = '#ffffff77';
      ctx.lineWidth = 4;
      ctx.beginPath();
      run.trail.forEach(([tx, ty], i) => (i === 0 ? ctx.moveTo(tx, ty - 6) : ctx.lineTo(tx, ty - 6)));
      ctx.stroke();
    }

    // Skier
    const suit = SUITS[suitIdx] ?? SUITS[0];
    drawSkier(ctx, run.x, run.y, run.pitch, run.flipAngle, suit, run.tucking, run.telemarkReady || run.telemarkStuck, run.phase === 'crashed');
  }

  ctx.restore();

  // Mid-air aerodynamic pitch sweet-spot gauge (top center below hint)
  if (run && run.phase === 'air') {
    const gx = w * 0.5, gy = 128;
    ctx.fillStyle = '#122552bb';
    ctx.beginPath(); ctx.roundRect(gx - 74, gy - 12, 148, 24, 12); ctx.fill();
    // Green aerodynamic sweet spot
    ctx.fillStyle = '#38d996';
    ctx.beginPath(); ctx.roundRect(gx - 28, gy - 8, 50, 16, 8); ctx.fill();
    // Skier pitch needle
    const nx = gx + clamp(run.pitch / 0.78, -1, 1) * 62;
    ctx.fillStyle = '#ffd23a';
    ctx.strokeStyle = '#1d2350';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(nx, gy, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }
}

const st = stage(view, (ctx, w, hgt, dt) => {
  time += dt;
  if (mode === 'jump') updateJump(dt, w, hgt);
  fx.before(ctx);
  drawJumpScene(ctx, w, hgt);
  fx.after(ctx);
  fx.draw(ctx, dt);
});

drag(st.canvas, {
  down: (x) => {
    if (mode !== 'jump') return;
    pointerStartX = x;
    if (run?.phase === 'inrun') {
      holdingAction = true;
    }
  },
  move: (x) => {
    if (mode !== 'jump' || pointerStartX === null) return;
    if (run?.phase === 'air') {
      pointerPitch = clamp((x - pointerStartX) / 70, -1, 1);
    }
  },
  up: () => {
    pointerStartX = null;
    pointerPitch = 0;
    if (holdingAction) {
      holdingAction = false;
      onActionRelease();
    }
  },
});

renderMenu();
