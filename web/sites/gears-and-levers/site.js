import { h, $, ready, stage, button, save, sound, toast, sayButton, clamp, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { WEIGHTS, GEAR_TEETH, GEAR_COLORS, PULLEY_RIGS, RAMP_SURFACES, WORKBENCHES } from './puzzles.js';

await ready;

const solved = new Set(await save.get('solved', []));
const fx = sparks();

const state = {
  bench: 'lever',
  puzzleIdx: 0, // 0..5, or -1 for Sandbox
  // Lever state
  selectedWeight: 'cake',
  placed: [], // [{ pos: -5..5, id, fixed }]
  beamAngle: 0,
  // Gear state
  driveTeeth: 16,
  driveRpm: 60,
  gearSlots: [12],
  gearAngle: 0,
  // Pulley state
  pulleyLoad: 40,
  pulleyLoadName: 'Tub',
  pulleyRig: 1,
  pulleyPull: 10,
  pulleyLift: 0,
  // Ramp state
  rampLoad: 40,
  rampHeight: 2,
  rampLength: 2,
  rampSurface: 'wood',
  rampProg: 0,
  rampPushing: false,
  rampFailed: false,
};

let pegHitboxes = [];

function currentBench() {
  return WORKBENCHES.find((b) => b.id === state.bench) || WORKBENCHES[0];
}

function currentPuzzle() {
  if (state.puzzleIdx < 0) return null;
  return currentBench().puzzles[state.puzzleIdx] || null;
}

function totalSolved() {
  return solved.size;
}

function celebrateSolve(puzzle) {
  if (!puzzle) return;
  const fresh = !solved.has(puzzle.id);
  if (fresh) {
    solved.add(puzzle.id);
    save.set('solved', [...solved]);
  }
  if (fresh && solved.size === 24) {
    sound.win();
    toast('All 24 mechanical puzzles solved! Chief Engineer!', 5000);
  } else {
    sfx(fresh ? 'level-up' : 'good');
    toast(`Solved: ${puzzle.title}!`, 3000);
  }
  const r = stageWrap.getBoundingClientRect();
  fx.burst(r.width * 0.5, r.height * 0.4, { n: 26, colours: ['#ffd56b', '#3fb68b', '#ff6b6b', '#4e8ce6'] });
  renderTop();
  renderPuzzleBar();
}

function loadBenchState() {
  const p = currentPuzzle();
  state.beamAngle = 0;
  state.pulleyLift = 0;
  state.rampProg = 0;
  state.rampPushing = false;
  state.rampFailed = false;

  if (state.bench === 'lever') {
    if (p) {
      state.placed = p.fixed.map((x) => ({ ...x, fixed: true }));
      state.selectedWeight = p.tray[0];
    } else {
      state.placed = [{ pos: -2, id: 'elephant', fixed: false }];
      state.selectedWeight = 'cake';
    }
  } else if (state.bench === 'gear') {
    if (p) {
      state.driveTeeth = p.drive;
      state.driveRpm = p.rpm;
      state.gearSlots = Array(p.slots).fill(12);
    } else {
      state.driveTeeth = 16;
      state.driveRpm = 60;
      state.gearSlots = [8, 24];
    }
  } else if (state.bench === 'pulley') {
    if (p) {
      state.pulleyLoad = p.load;
      state.pulleyLoadName = p.loadName;
      state.pulleyRig = 1;
      state.pulleyPull = Math.min(10, p.maxPull);
    } else {
      state.pulleyLoad = 80;
      state.pulleyLoadName = 'Piano';
      state.pulleyRig = 4;
      state.pulleyPull = 20;
    }
  } else if (state.bench === 'ramp') {
    if (p) {
      state.rampLoad = p.load;
      state.rampHeight = p.height;
      state.rampLength = 2;
      state.rampSurface = p.lockSurface || 'wood';
    } else {
      state.rampLoad = 60;
      state.rampHeight = 2;
      state.rampLength = 4;
      state.rampSurface = 'wood';
    }
  }
}

// ---------- Physics Calculations
function leverTorques() {
  let left = 0, right = 0;
  for (const item of state.placed) {
    const w = WEIGHTS.find((x) => x.id === item.id);
    if (!w) continue;
    if (item.pos < 0) left += w.mass * Math.abs(item.pos);
    else right += w.mass * item.pos;
  }
  return { left, right };
}

function gearOutput() {
  if (!state.gearSlots.length) return { rpm: state.driveRpm, dir: 1 };
  const last = state.gearSlots[state.gearSlots.length - 1];
  const rpm = Math.round((state.driveRpm * state.driveTeeth) / last);
  const dir = state.gearSlots.length % 2 === 1 ? -1 : 1;
  return { rpm, dir };
}

function pulleyRequiredPull() {
  return Math.ceil(state.pulleyLoad / state.pulleyRig);
}

function rampPushForce() {
  const surf = RAMP_SURFACES.find((s) => s.id === state.rampSurface) || RAMP_SURFACES[1];
  return Math.round(state.rampLoad * (state.rampHeight / state.rampLength) * surf.friction);
}

// ---------- Canvas Drawing
function drawStage(c, w, h, dt) {
  c.clearRect(0, 0, w, h);
  // Blueprint workshop background
  c.fillStyle = '#20263e';
  c.fillRect(0, 0, w, h);
  c.strokeStyle = '#ffffff0d';
  c.lineWidth = 1;
  for (let x = 0; x < w; x += 28) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
  for (let y = 0; y < h; y += 28) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }

  if (state.bench === 'lever') drawLever(c, w, h, dt);
  else if (state.bench === 'gear') drawGears(c, w, h, dt);
  else if (state.bench === 'pulley') drawPulley(c, w, h, dt);
  else if (state.bench === 'ramp') drawRamp(c, w, h, dt);

  fx.draw(c, dt);
}

function drawLever(c, w, h, dt) {
  const { left, right } = leverTorques();
  const balanced = left > 0 && left === right;
  const targetAngle = balanced ? 0 : clamp((right - left) * 0.025, -0.26, 0.26);
  state.beamAngle += (targetAngle - state.beamAngle) * Math.min(1, dt * (calm ? 10 : 6));

  const cx = w * 0.5, fy = h * 0.69;
  const halfLen = Math.min(w * 0.43, 210);
  const step = halfLen / 5.4;

  // Floor
  c.fillStyle = '#333b5c';
  c.fillRect(0, fy + 48, w, h - fy);

  // Fulcrum triangle
  c.fillStyle = balanced ? '#2ea877' : '#d6791c';
  c.beginPath();
  c.moveTo(cx, fy);
  c.lineTo(cx - 28, fy + 48);
  c.lineTo(cx + 28, fy + 48);
  c.closePath();
  c.fill();

  // Tilting beam
  pegHitboxes = [];
  c.save();
  c.translate(cx, fy);
  c.rotate(state.beamAngle);

  c.fillStyle = '#e0a458';
  c.strokeStyle = '#8c5a1f';
  c.lineWidth = 3;
  c.beginPath();
  c.roundRect(-halfLen, -10, halfLen * 2, 20, 8);
  c.fill();
  c.stroke();

  // Pegs -5..+5
  for (let pos = -5; pos <= 5; pos++) {
    if (pos === 0) continue;
    const px = pos * step;
    const worldX = cx + Math.cos(state.beamAngle) * px;
    const worldY = fy + Math.sin(state.beamAngle) * px;
    pegHitboxes.push({ pos, x: worldX, y: worldY, r: Math.max(18, step * 0.48) });

    c.fillStyle = '#5c3b16';
    c.beginPath(); c.arc(px, 0, 4.5, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#fff5d6';
    c.font = '700 12px "Andika", sans-serif';
    c.textAlign = 'center';
    c.fillText(String(Math.abs(pos)), px, 26);

    const item = state.placed.find((x) => x.pos === pos);
    if (item) {
      const wt = WEIGHTS.find((x) => x.id === item.id);
      const sz = 17 + Math.min(20, wt.mass * 2.1);
      c.fillStyle = wt.color;
      c.strokeStyle = item.fixed ? '#fff' : '#252236';
      c.lineWidth = item.fixed ? 3 : 2;
      c.beginPath();
      c.roundRect(px - sz * 0.55, -10 - sz, sz * 1.1, sz, 9);
      c.fill(); c.stroke();
      c.fillStyle = '#1d2350';
      c.font = '700 12px "Andika", sans-serif';
      c.fillText(`${wt.mass}kg`, px, -10 - sz * 0.45);
      c.fillStyle = '#fff';
      c.font = '700 11px "Andika", sans-serif';
      c.fillText(wt.name, px, -16 - sz);
    }
  }
  c.restore();

  // Status banner
  c.fillStyle = balanced ? '#5cf0b2' : '#ffe599';
  c.font = '400 22px "Bagel Fat One", sans-serif';
  c.textAlign = 'center';
  c.fillText(balanced ? 'PERFECTLY BALANCED!' : 'Tap pegs on the seesaw to place or remove weights', cx, 36);
}

function drawGearWheel(c, x, y, teeth, angle, color, label) {
  const r = teeth * 2.25;
  const outerR = r + 7;
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  c.fillStyle = color;
  c.strokeStyle = '#1b1d30';
  c.lineWidth = 2.5;
  c.beginPath();
  for (let i = 0; i < teeth; i++) {
    const a0 = (i / teeth) * Math.PI * 2;
    const a1 = ((i + 0.35) / teeth) * Math.PI * 2;
    const a2 = ((i + 0.55) / teeth) * Math.PI * 2;
    const a3 = ((i + 0.85) / teeth) * Math.PI * 2;
    if (i === 0) c.moveTo(Math.cos(a0) * r, Math.sin(a0) * r);
    else c.lineTo(Math.cos(a0) * r, Math.sin(a0) * r);
    c.lineTo(Math.cos(a1) * outerR, Math.sin(a1) * outerR);
    c.lineTo(Math.cos(a2) * outerR, Math.sin(a2) * outerR);
    c.lineTo(Math.cos(a3) * r, Math.sin(a3) * r);
  }
  c.closePath();
  c.fill();
  c.stroke();

  // Spokes / hub
  c.fillStyle = '#20263e';
  c.beginPath(); c.arc(0, 0, Math.max(7, r * 0.25), 0, Math.PI * 2); c.fill();
  // Rotation marker dot so kids see spin direction clearly!
  c.fillStyle = '#fff';
  c.beginPath(); c.arc(r * 0.58, 0, 4.5, 0, Math.PI * 2); c.fill();
  c.restore();

  c.fillStyle = '#fff';
  c.font = '700 13px "Andika", sans-serif';
  c.textAlign = 'center';
  c.fillText(label, x, y + outerR + 18);
}

function drawGears(c, w, h, dt) {
  const speedScale = calm ? 0.25 : 1;
  state.gearAngle += (state.driveRpm / 60) * Math.PI * 0.8 * dt * speedScale;

  const chain = [state.driveTeeth, ...state.gearSlots];
  const radii = chain.map((t) => t * 2.25);
  let totalSpan = radii[0] + radii[radii.length - 1];
  for (let i = 0; i < radii.length - 1; i++) totalSpan += radii[i] + radii[i + 1] + 5;
  const scale = Math.min(1, (w - 56) / Math.max(120, totalSpan));

  c.save();
  const startX = (w - totalSpan * scale) * 0.5 + radii[0] * scale;
  const cy = h * 0.52;
  let x = startX;

  let curAngle = state.gearAngle;
  let dir = 1;
  for (let i = 0; i < chain.length; i++) {
    const teeth = chain[i];
    const rpm = Math.round((state.driveRpm * state.driveTeeth) / teeth);
    const lbl = i === 0 ? `Motor ${teeth}T (${rpm} CW)` : i === chain.length - 1 ? `Out ${teeth}T (${rpm} ${dir > 0 ? 'CW ↻' : 'CCW ↺'})` : `Idler ${teeth}T`;
    c.save();
    c.translate(x, cy);
    c.scale(scale, scale);
    drawGearWheel(c, 0, 0, teeth, curAngle, GEAR_COLORS[teeth] || '#f3ae22', lbl);
    c.restore();

    if (i < chain.length - 1) {
      const nextTeeth = chain[i + 1];
      const dist = (radii[i] + radii[i + 1] + 5) * scale;
      x += dist;
      dir *= -1;
      curAngle = -curAngle * (teeth / nextTeeth) + Math.PI / nextTeeth;
    }
  }
  c.restore();

  const out = gearOutput();
  c.fillStyle = '#ffe599';
  c.font = '400 21px "Bagel Fat One", sans-serif';
  c.textAlign = 'center';
  c.fillText(`Output: ${out.rpm} RPM ${out.dir > 0 ? 'Clockwise ↻' : 'Counter-Clockwise ↺'}`, w * 0.5, 34);
}

function drawPulley(c, w, h, dt) {
  const req = pulleyRequiredPull();
  const canLift = state.pulleyPull >= req;
  const targetLift = canLift ? 1 : 0;
  state.pulleyLift += (targetLift - state.pulleyLift) * Math.min(1, dt * 2.2);

  const beamY = 42;
  const loadX = w * 0.36;
  const pullX = w * 0.72;
  const floorY = h - 34;

  // Ceiling beam & floor
  c.fillStyle = '#8c5a1f';
  c.fillRect(24, beamY - 12, w - 48, 14);
  c.fillStyle = '#333b5c';
  c.fillRect(0, floorY, w, 34);

  const loadY = floorY - 58 - state.pulleyLift * (floorY - beamY - 160);
  const pullY = beamY + 70 + state.pulleyLift * (floorY - beamY - 165);

  // Supporting rope strands (draw `pulleyRig` vertical strands!)
  c.strokeStyle = '#f5deb3';
  c.lineWidth = 3.5;
  const strands = state.pulleyRig;
  for (let i = 0; i < strands; i++) {
    const ox = (i - (strands - 1) / 2) * 10;
    c.beginPath();
    c.moveTo(loadX + ox, beamY + 12);
    c.lineTo(loadX + ox, loadY - 22);
    c.stroke();
  }
  // Top horizontal rope & pull rope
  c.beginPath();
  c.moveTo(loadX + ((strands - 1) / 2) * 10, beamY + 12);
  c.lineTo(pullX, beamY + 12);
  c.lineTo(pullX, pullY);
  c.stroke();

  // Top & movable sheaves (pulley wheels)
  const drawWheel = (x, y) => {
    c.fillStyle = '#f3ae22';
    c.strokeStyle = '#754605';
    c.lineWidth = 2.5;
    c.beginPath(); c.arc(x, y, 14, 0, Math.PI * 2); c.fill(); c.stroke();
    c.fillStyle = '#20263e';
    c.beginPath(); c.arc(x, y, 4, 0, Math.PI * 2); c.fill();
  };
  drawWheel(loadX, beamY + 16);
  drawWheel(pullX, beamY + 16);
  if (strands > 1) drawWheel(loadX, loadY - 22);

  // Heavy Load Box
  c.fillStyle = '#5c7cfa';
  c.strokeStyle = '#fff';
  c.lineWidth = 3;
  c.beginPath(); c.roundRect(loadX - 42, loadY - 12, 84, 62, 12); c.fill(); c.stroke();
  c.fillStyle = '#fff';
  c.font = '400 18px "Bagel Fat One", sans-serif';
  c.textAlign = 'center';
  c.fillText(state.pulleyLoadName, loadX, loadY + 14);
  c.font = '700 14px "Andika", sans-serif';
  c.fillText(`${state.pulleyLoad} kg`, loadX, loadY + 36);

  // Counterweight on Pull Rope
  c.fillStyle = canLift ? '#2ea877' : '#e05a47';
  c.beginPath(); c.roundRect(pullX - 28, pullY, 56, 44, 10); c.fill(); c.stroke();
  c.fillStyle = '#fff';
  c.font = '700 14px "Andika", sans-serif';
  c.fillText(`${state.pulleyPull} kg`, pullX, pullY + 27);

  c.fillStyle = canLift ? '#5cf0b2' : '#ffd56b';
  c.font = '400 19px "Bagel Fat One", sans-serif';
  c.fillText(canLift ? `Hoisted! ${strands} ropes cut ${state.pulleyLoad} kg down to ${req} kg!` : `Need at least ${req} kg pull (or add more pulleys!)`, w * 0.5, 24);
}

function drawRamp(c, w, h, dt) {
  const force = rampPushForce();
  const p = currentPuzzle();
  const limit = p ? p.maxPush : 999;

  if (state.rampPushing) {
    if (force <= limit) {
      state.rampProg = Math.min(1, state.rampProg + dt * 0.72);
      if (state.rampProg >= 1) {
        state.rampPushing = false;
        if (p) celebrateSolve(p);
        else { sfx('good'); toast(`Pushed up with only ${force} kg of effort!`, 2600); }
        renderPanel();
      }
    } else {
      state.rampProg = Math.min(0.24, state.rampProg + dt * 0.5);
      if (state.rampProg >= 0.24) {
        state.rampPushing = false;
        state.rampFailed = true;
        sfx('bad');
        toast(`Too heavy! Needs ${force} kg push, max is ${limit} kg. Try a longer ramp!`, 3200);
        renderPanel();
      }
    }
  }

  const floorY = h - 42;
  const platW = 92;
  const platX = w - platW - 18;
  const platH = state.rampHeight * 42;
  const platTop = floorY - platH;
  const rampSpan = Math.min(platX - 28, state.rampLength * 46);
  const startX = platX - rampSpan;
  const surf = RAMP_SURFACES.find((s) => s.id === state.rampSurface) || RAMP_SURFACES[1];

  // Floor & platform
  c.fillStyle = '#333b5c';
  c.fillRect(0, floorY, w, 42);
  c.fillStyle = '#5c6687';
  c.fillRect(platX, platTop, platW, platH);
  c.fillStyle = '#fff';
  c.font = '700 13px "Andika", sans-serif';
  c.textAlign = 'center';
  c.fillText(`${state.rampHeight} m high`, platX + platW * 0.5, platTop + 24);

  // Ramp wedge triangle
  c.fillStyle = surf.color;
  c.strokeStyle = '#fff';
  c.lineWidth = 3;
  c.beginPath();
  c.moveTo(startX, floorY);
  c.lineTo(platX, platTop);
  c.lineTo(platX, floorY);
  c.closePath();
  c.fill();
  c.stroke();

  // Wheeled cargo cart along ramp
  const angle = Math.atan2(platTop - floorY, platX - startX);
  const cx = state.rampProg >= 1 ? platX + platW * 0.45 : startX + (platX - startX) * state.rampProg;
  const cy = state.rampProg >= 1 ? platTop : floorY + (platTop - floorY) * state.rampProg;

  c.save();
  c.translate(cx, cy);
  if (state.rampProg < 1) c.rotate(angle);
  // Wheels
  c.fillStyle = '#252236';
  c.beginPath(); c.arc(-14, -7, 7, 0, Math.PI * 2); c.arc(14, -7, 7, 0, Math.PI * 2); c.fill();
  // Box
  c.fillStyle = '#f3ae22';
  c.strokeStyle = '#7a4806';
  c.lineWidth = 2.5;
  c.beginPath(); c.roundRect(-24, -42, 48, 32, 7); c.fill(); c.stroke();
  c.fillStyle = '#1d2350';
  c.font = '700 12px "Andika", sans-serif';
  c.fillText(`${state.rampLoad}kg`, 0, -22);
  c.restore();

  c.fillStyle = force <= limit ? '#5cf0b2' : '#ff8c7a';
  c.font = '400 20px "Bagel Fat One", sans-serif';
  c.textAlign = 'center';
  c.fillText(`Push Needed: ${force} kg  (Ramp: ${state.rampLength} m on ${surf.name})`, w * 0.5, 34);
}

// ---------- Canvas click for Lever pegs
function onStageClick(e) {
  if (state.bench !== 'lever') return;
  const r = e.currentTarget.getBoundingClientRect();
  const x = e.clientX - r.left, y = e.clientY - r.top;
  let hit = null, bestD = 38;
  for (const peg of pegHitboxes) {
    const d = Math.hypot(x - peg.x, y - peg.y);
    if (d < bestD) { bestD = d; hit = peg; }
  }
  if (!hit) return;

  const existing = state.placed.find((item) => item.pos === hit.pos);
  if (existing) {
    if (existing.fixed) {
      sfx('bad');
      toast('That weight is bolted down for this puzzle!', 2000);
      return;
    }
    state.placed = state.placed.filter((item) => item.pos !== hit.pos);
    sfx('click-switch');
  } else {
    state.placed.push({ pos: hit.pos, id: state.selectedWeight, fixed: false });
    sfx('piece-place');
  }
  const { left, right } = leverTorques();
  const p = currentPuzzle();
  if (p && left > 0 && left === right) celebrateSolve(p);
  renderPanel();
}

// ---------- UI Construction
const main = $('#main');
const badgeEl = h('div', { class: 'gl-badge' });
const benchesEl = h('div', { class: 'gl-benches' });
const pbarEl = h('div', { class: 'gl-pbar' });
const stageWrap = h('div', { class: 'gl-stage' });
const panelEl = h('div', { class: 'gl-panel' });
const tipText = h('p');

function renderTop() {
  badgeEl.textContent = `Puzzles Solved: ${totalSolved()} / 24`;
  benchesEl.replaceChildren(
    ...WORKBENCHES.map((b) => {
      const n = b.puzzles.filter((p) => solved.has(p.id)).length;
      return h('button', {
        type: 'button',
        class: 'gl-bench-btn',
        'aria-pressed': String(b.id === state.bench),
        onclick: () => {
          sfx('page');
          state.bench = b.id;
          state.puzzleIdx = 0;
          loadBenchState();
          renderAll();
        },
      }, b.name, h('small', `${n}/6 solved`));
    }),
  );
  tipText.textContent = currentBench().rule;
}

function renderPuzzleBar() {
  const b = currentBench();
  pbarEl.replaceChildren(
    ...b.puzzles.map((p, i) => h('button', {
      type: 'button',
      class: `gl-pnum ${solved.has(p.id) ? 'solved' : ''}`,
      'aria-pressed': String(state.puzzleIdx === i),
      onclick: () => {
        sfx('tap');
        state.puzzleIdx = i;
        loadBenchState();
        renderPuzzleBar();
        renderPanel();
      },
    }, `${i + 1}${solved.has(p.id) ? ' ✓' : ''}`)),
    h('button', {
      type: 'button',
      class: 'gl-pnum',
      'aria-pressed': String(state.puzzleIdx === -1),
      onclick: () => {
        sfx('click-switch');
        state.puzzleIdx = -1;
        loadBenchState();
        renderPuzzleBar();
        renderPanel();
      },
    }, 'Free Sandbox'),
  );
}

function renderPanel() {
  const p = currentPuzzle();
  const kids = [
    h('h2', p ? p.title : `${currentBench().name} Sandbox`),
    h('div', { class: 'gl-mission' }, p ? p.goal : 'Experiment freely! Mix parts and watch how the simple machine responds.'),
  ];

  if (state.bench === 'lever') {
    const { left, right } = leverTorques();
    const trayList = p ? WEIGHTS.filter((w) => p.tray.includes(w.id)) : WEIGHTS;
    kids.push(
      h('div', { class: 'gl-readout' },
        h('div', { class: 'gl-stat' }, h('b', 'Left Torque'), h('span', String(left))),
        h('div', { class: 'gl-stat' }, h('b', 'Right Torque'), h('span', String(right))),
      ),
      h('div', {},
        h('strong', '1. Pick a weight, then tap any peg on the seesaw:'),
        h('div', { class: 'gl-tray', style: 'margin-top:6px' },
          trayList.map((wt) => h('button', {
            type: 'button', class: 'gl-chip-btn', 'aria-pressed': String(state.selectedWeight === wt.id),
            style: `border-left:10px solid ${wt.color}`,
            onclick: () => { sfx('tap'); state.selectedWeight = wt.id; renderPanel(); },
          }, `${wt.name} (${wt.mass} kg)`)),
        ),
      ),
      button('Clear My Weights', () => {
        sfx('click-switch');
        state.placed = state.placed.filter((x) => x.fixed);
        renderPanel();
      }, { class: 'btn soft' }),
    );
  } else if (state.bench === 'gear') {
    const out = gearOutput();
    kids.push(
      h('div', { class: 'gl-readout' },
        h('div', { class: 'gl-stat' }, h('b', 'Output Speed'), h('span', `${out.rpm} RPM`)),
        h('div', { class: 'gl-stat' }, h('b', 'Direction'), h('span', out.dir > 0 ? 'CW ↻' : 'CCW ↺')),
      ),
      ...state.gearSlots.map((teeth, idx) => h('div', {},
        h('strong', idx === state.gearSlots.length - 1 ? `Output Gear #${idx + 1}:` : `Middle Idler Gear #${idx + 1}:`),
        h('div', { class: 'gl-tray', style: 'margin-top:5px' },
          GEAR_TEETH.map((gt) => h('button', {
            type: 'button', class: 'gl-chip-btn', 'aria-pressed': String(teeth === gt),
            style: `border-left:10px solid ${GEAR_COLORS[gt]}`,
            onclick: () => {
              sfx('piece-place');
              state.gearSlots[idx] = gt;
              const o = gearOutput();
              if (p && o.rpm === p.targetRpm && o.dir === p.targetDir) celebrateSolve(p);
              renderPanel();
            },
          }, `${gt} teeth`)),
        ),
      )),
    );
    if (!p) {
      kids.push(
        h('div', { class: 'row' },
          button('+ Add Gear', () => {
            if (state.gearSlots.length < 3) { sfx('piece-place'); state.gearSlots.push(12); renderPanel(); }
          }, { class: 'btn soft', disabled: state.gearSlots.length >= 3 }),
          button('- Remove Gear', () => {
            if (state.gearSlots.length > 1) { sfx('click-switch'); state.gearSlots.pop(); renderPanel(); }
          }, { class: 'btn soft', disabled: state.gearSlots.length <= 1 }),
        ),
      );
    }
  } else if (state.bench === 'pulley') {
    const req = pulleyRequiredPull();
    const rigs = p ? PULLEY_RIGS.filter((r) => p.allowedRigs.includes(r.mult)) : PULLEY_RIGS;
    const pullOptions = p ? [5, 10, 15, 20, 25].filter((v) => v <= p.maxPull) : [5, 10, 15, 20, 30, 40, 60];
    kids.push(
      h('div', { class: 'gl-readout' },
        h('div', { class: 'gl-stat' }, h('b', 'Effort Needed'), h('span', `${req} kg`)),
        h('div', { class: 'gl-stat' }, h('b', 'Your Pull Weight'), h('span', `${state.pulleyPull} kg`)),
      ),
      h('div', {},
        h('strong', '1. Choose Pulley Rig:'),
        h('div', { class: 'gl-tray', style: 'margin-top:6px' },
          rigs.map((r) => h('button', {
            type: 'button', class: 'gl-chip-btn', 'aria-pressed': String(state.pulleyRig === r.mult),
            onclick: () => {
              sfx('click-switch');
              state.pulleyRig = r.mult;
              if (p && state.pulleyPull >= pulleyRequiredPull() && state.pulleyPull <= p.maxPull) celebrateSolve(p);
              renderPanel();
            },
          }, r.name)),
        ),
      ),
      h('div', {},
        h('strong', p ? `2. Hang Pull Weight (max ${p.maxPull} kg):` : '2. Hang Pull Weight:'),
        h('div', { class: 'gl-tray', style: 'margin-top:6px' },
          pullOptions.map((val) => h('button', {
            type: 'button', class: 'gl-chip-btn', 'aria-pressed': String(state.pulleyPull === val),
            onclick: () => {
              sfx('piece-place');
              state.pulleyPull = val;
              if (p && state.pulleyPull >= pulleyRequiredPull() && state.pulleyPull <= p.maxPull) celebrateSolve(p);
              renderPanel();
            },
          }, `${val} kg`)),
        ),
      ),
    );
    if (!p) {
      kids.push(h('div', {},
        h('strong', 'Load Weight:'),
        h('div', { class: 'gl-tray', style: 'margin-top:6px' },
          [[20, 'Crate'], [40, 'Tub'], [80, 'Piano'], [120, 'Hippo']].map(([m, nm]) => h('button', {
            type: 'button', class: 'gl-chip-btn', 'aria-pressed': String(state.pulleyLoad === m),
            onclick: () => { sfx('tap'); state.pulleyLoad = m; state.pulleyLoadName = nm; renderPanel(); },
          }, `${nm} (${m}kg)`)),
        ),
      ));
    }
  } else if (state.bench === 'ramp') {
    const force = rampPushForce();
    kids.push(
      h('div', { class: 'gl-readout' },
        h('div', { class: 'gl-stat' }, h('b', 'Push Effort'), h('span', `${force} kg`)),
        h('div', { class: 'gl-stat' }, h('b', p ? 'Max Push' : 'Cargo Mass'), h('span', p ? `${p.maxPush} kg` : `${state.rampLoad} kg`)),
      ),
      h('div', {},
        h('strong', 'Ramp Length (longer = gentler!):'),
        h('div', { class: 'gl-tray', style: 'margin-top:6px' },
          [2, 3, 4, 5, 6].map((len) => h('button', {
            type: 'button', class: 'gl-chip-btn', 'aria-pressed': String(state.rampLength === len),
            onclick: () => { sfx('tap'); state.rampLength = len; state.rampProg = 0; state.rampFailed = false; renderPanel(); },
          }, `${len} m`)),
        ),
      ),
      (!p || !p.lockSurface) && h('div', {},
        h('strong', 'Ramp Surface:'),
        h('div', { class: 'gl-tray', style: 'margin-top:6px' },
          RAMP_SURFACES.map((sf) => h('button', {
            type: 'button', class: 'gl-chip-btn', 'aria-pressed': String(state.rampSurface === sf.id),
            style: `border-left:10px solid ${sf.color}`,
            onclick: () => { sfx('tap'); state.rampSurface = sf.id; state.rampProg = 0; renderPanel(); },
          }, sf.name)),
        ),
      ),
      button('Push Cart Up Ramp!', () => {
        sfx('whoosh', { vol: 0.4 });
        state.rampProg = 0;
        state.rampPushing = true;
        state.rampFailed = false;
      }, { class: 'btn big', style: 'width:100%' }),
    );
  }

  panelEl.replaceChildren(...kids.filter(Boolean));
}

function renderAll() {
  renderTop();
  renderPuzzleBar();
  renderPanel();
}

main.append(
  h('div', { class: 'wrap' },
    h('div', { class: 'gl-top' }, h('h1', 'Gears & Levers'), badgeEl),
    benchesEl,
    pbarEl,
    h('div', { class: 'gl-grid' },
      h('div', { class: 'gl-stage-card' }, stageWrap),
      panelEl,
    ),
    h('div', { class: 'gl-tip' },
      tipText,
      sayButton(() => `${currentBench().name}. ${currentBench().rule}`),
    ),
  ),
);

loadBenchState();
const st = stage(stageWrap, drawStage);
st.canvas.addEventListener('click', onStageClick);
renderAll();
