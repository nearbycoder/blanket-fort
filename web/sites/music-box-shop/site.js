import { h, $, ready, stage, button, save, keep, open as openMade, api, modal, sure, toast, oops, audio, clamp, calm, pick, beforeSleep } from '/shared/fort.js';
import { sfx, level } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { NOTES, FINISHES, FIGURINES, TUNES } from './tunes.js';

await ready;
const main = $('#main');
const fx = sparks();

// State
const draft = await save.get('draft', null);
let title = draft?.title ?? TUNES[0].name;
let steps = draft?.steps ?? TUNES[0].steps;
let bpm = draft?.bpm ?? TUNES[0].bpm;
let finishId = draft?.finishId ?? 'walnut';
let figId = draft?.figId ?? 'bunny';
let holes = new Set(Array.isArray(draft?.holes) ? draft.holes : TUNES[0].holes.map(([s, n]) => `${s}:${n}`));
let made = draft?.made ?? {};

let autoPlay = false;
let playPos = 0; // continuous beat position in [0, steps)
let lastTriggeredStep = -1;
let crankAngle = 0;
let crankVel = 0;
let figAngle = 0;
let figBounce = 0;
let tineVib = new Float32Array(NOTES.length);
let past = [];
let t = 0;

let saveTimer = null;
function store() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(flush, 800);
}
function flush() {
  clearTimeout(saveTimer);
  return save.set('draft', { title, steps, bpm, finishId, figId, holes: [...holes], made });
}
beforeSleep(flush);
addEventListener('pagehide', flush);

function remember() {
  past.push({ title, steps, bpm, holes: new Set(holes) });
  if (past.length > 30) past.shift();
}
function undo() {
  const p = past.pop();
  if (!p) return toast('Nothing to undo.');
  title = p.title; steps = p.steps; bpm = p.bpm; holes = p.holes;
  sfx('undo');
  syncStripUI();
  store();
}

// ---------- Authentic Web Audio Music-Box Tine Synthesizer
function pluckTine(noteIdx, vol = 0.24) {
  tineVib[noteIdx] = 1;
  figBounce = Math.min(1.2, figBounce + 0.35);
  if (!level.sfx) return;
  if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
  try {
    const ctx = audio();
    const now = ctx.currentTime;
    const f = NOTES[noteIdx].freq;
    const master = ctx.createGain();
    master.gain.setValueAtTime(vol * level.sfx, now);
    master.connect(ctx.destination);

    // 1. Pure sparkling fundamental
    const o1 = ctx.createOscillator();
    const g1 = ctx.createGain();
    o1.type = 'sine';
    o1.frequency.setValueAtTime(f, now);
    g1.gain.setValueAtTime(0.0001, now);
    g1.gain.linearRampToValueAtTime(0.85, now + 0.004);
    g1.gain.exponentialRampToValueAtTime(0.0008, now + 1.55);
    o1.connect(g1).connect(master);
    o1.start(now); o1.stop(now + 1.6);

    // 2. Classic metal music-box tine bell overtone (2.756x)
    const o2 = ctx.createOscillator();
    const g2 = ctx.createGain();
    o2.type = 'sine';
    o2.frequency.setValueAtTime(f * 2.756, now);
    g2.gain.setValueAtTime(0.0001, now);
    g2.gain.linearRampToValueAtTime(0.24, now + 0.002);
    g2.gain.exponentialRampToValueAtTime(0.0004, now + 0.36);
    o2.connect(g2).connect(master);
    o2.start(now); o2.stop(now + 0.4);

    // 3. Tiny brass tooth plink transient
    const o3 = ctx.createOscillator();
    const g3 = ctx.createGain();
    o3.type = 'triangle';
    o3.frequency.setValueAtTime(f * 5.2, now);
    g3.gain.setValueAtTime(0.0001, now);
    g3.gain.linearRampToValueAtTime(0.11, now + 0.0015);
    g3.gain.exponentialRampToValueAtTime(0.0002, now + 0.055);
    o3.connect(g3).connect(master);
    o3.start(now); o3.stop(now + 0.07);
  } catch { /* quiet fallback */ }
}

function triggerStep(sIdx) {
  const step = ((sIdx % steps) + steps) % steps;
  let count = 0;
  for (let n = 0; n < NOTES.length; n++) {
    if (holes.has(`${step}:${n}`)) {
      pluckTine(n, 0.22);
      count++;
    }
  }
  return count;
}

function advancePlay(deltaBeats) {
  if (!deltaBeats) return;
  const prevStep = Math.floor(playPos);
  playPos = ((playPos + deltaBeats) % steps + steps) % steps;
  const curStep = Math.floor(playPos);
  if (curStep !== prevStep) {
    lastTriggeredStep = curStep;
    const hit = triggerStep(curStep);
    if (hit && !calm && boxStage) {
      fx.burst(boxStage.w * 0.62, boxStage.h * 0.64, { shapes: ['star'], n: Math.min(8, hit * 3) });
    }
  }
}

// ---------- Drawing the Dancing Lid Figurines
function drawFigurine(ctx, x, y, s, id, angle, bounce) {
  const spin = calm ? 1 : Math.cos(angle);
  const bob = calm ? 0 : -Math.abs(Math.sin(angle * 2)) * 6 * s - bounce * 8 * s;
  ctx.save();
  ctx.translate(x, y + bob);

  // Brass spinning pedestal
  ctx.fillStyle = '#c8912e';
  ctx.beginPath(); ctx.ellipse(0, 20 * s, 26 * s, 8 * s, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#ffd978';
  ctx.beginPath(); ctx.ellipse(0, 17 * s, 24 * s, 7 * s, 0, 0, 7); ctx.fill();

  const sx = Math.abs(spin) < 0.18 ? (spin >= 0 ? 0.18 : -0.18) : spin;
  ctx.scale(sx, 1);

  if (id === 'bunny') {
    // Tutu skirt
    ctx.fillStyle = '#ff9ec4';
    ctx.beginPath(); ctx.moveTo(-20 * s, 6 * s); ctx.quadraticCurveTo(0, -4 * s, 20 * s, 6 * s); ctx.lineTo(15 * s, 14 * s); ctx.lineTo(-15 * s, 14 * s); ctx.closePath(); ctx.fill();
    // Body & head
    ctx.fillStyle = '#fff5e6';
    ctx.beginPath(); ctx.ellipse(0, -3 * s, 9 * s, 12 * s, 0, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(0, -19 * s, 10 * s, 0, 7); ctx.fill();
    // Ears
    ctx.beginPath(); ctx.ellipse(-5 * s, -34 * s, 3.6 * s, 10 * s, -0.18, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.ellipse(5 * s, -34 * s, 3.6 * s, 10 * s, 0.18, 0, 7); ctx.fill();
    ctx.fillStyle = '#ffb8d0';
    ctx.beginPath(); ctx.ellipse(-5 * s, -34 * s, 1.8 * s, 6.5 * s, -0.18, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.ellipse(5 * s, -34 * s, 1.8 * s, 6.5 * s, 0.18, 0, 7); ctx.fill();
    // Crown & face
    ctx.fillStyle = '#ffd24c';
    ctx.beginPath(); ctx.moveTo(-5 * s, -28 * s); ctx.lineTo(-3 * s, -34 * s); ctx.lineTo(0, -30 * s); ctx.lineTo(3 * s, -34 * s); ctx.lineTo(5 * s, -28 * s); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#2d1c2e';
    ctx.beginPath(); ctx.arc(-3.5 * s, -19 * s, 1.6 * s, 0, 7); ctx.arc(3.5 * s, -19 * s, 1.6 * s, 0, 7); ctx.fill();
  } else if (id === 'planet') {
    ctx.strokeStyle = '#ffd97a'; ctx.lineWidth = 4 * s;
    ctx.beginPath(); ctx.ellipse(0, -10 * s, 28 * s, 8 * s, -0.32, 0, 7); ctx.stroke();
    ctx.fillStyle = '#5eb6e8';
    ctx.beginPath(); ctx.arc(0, -10 * s, 16 * s, 0, 7); ctx.fill();
    ctx.fillStyle = '#8ad8f8';
    ctx.beginPath(); ctx.arc(-5 * s, -15 * s, 5 * s, 0, 7); ctx.fill();
    ctx.fillStyle = '#ffd97a';
    ctx.beginPath(); ctx.arc(20 * s, -24 * s, 4 * s, 0, 7); ctx.fill();
  } else if (id === 'boat') {
    ctx.fillStyle = '#d9574a';
    ctx.beginPath(); ctx.moveTo(-22 * s, 2 * s); ctx.lineTo(22 * s, 2 * s); ctx.lineTo(15 * s, 14 * s); ctx.lineTo(-15 * s, 14 * s); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#6e3f22'; ctx.lineWidth = 3 * s;
    ctx.beginPath(); ctx.moveTo(0, 2 * s); ctx.lineTo(0, -28 * s); ctx.stroke();
    ctx.fillStyle = '#fff6df';
    ctx.beginPath(); ctx.moveTo(2 * s, -26 * s); ctx.lineTo(20 * s, -2 * s); ctx.lineTo(2 * s, -2 * s); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffd24c';
    ctx.beginPath(); ctx.moveTo(-2 * s, -22 * s); ctx.lineTo(-15 * s, -2 * s); ctx.lineTo(-2 * s, -2 * s); ctx.closePath(); ctx.fill();
  } else if (id === 'owl') {
    ctx.fillStyle = '#9c6a3e';
    ctx.beginPath(); ctx.ellipse(0, -6 * s, 15 * s, 18 * s, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#f5dfb8';
    ctx.beginPath(); ctx.ellipse(0, 1 * s, 10 * s, 11 * s, 0, 0, 7); ctx.fill();
    // Ears
    ctx.fillStyle = '#7c4d28';
    ctx.beginPath(); ctx.moveTo(-12 * s, -18 * s); ctx.lineTo(-15 * s, -28 * s); ctx.lineTo(-5 * s, -22 * s); ctx.fill();
    ctx.beginPath(); ctx.moveTo(12 * s, -18 * s); ctx.lineTo(15 * s, -28 * s); ctx.lineTo(5 * s, -22 * s); ctx.fill();
    // Big brass clockwork eyes
    ctx.fillStyle = '#ffd970';
    ctx.beginPath(); ctx.arc(-6 * s, -12 * s, 5.5 * s, 0, 7); ctx.arc(6 * s, -12 * s, 5.5 * s, 0, 7); ctx.fill();
    ctx.fillStyle = '#241812';
    ctx.beginPath(); ctx.arc(-6 * s, -12 * s, 2.5 * s, 0, 7); ctx.arc(6 * s, -12 * s, 2.5 * s, 0, 7); ctx.fill();
    ctx.fillStyle = '#f09a2e';
    ctx.beginPath(); ctx.moveTo(-3 * s, -7 * s); ctx.lineTo(3 * s, -7 * s); ctx.lineTo(0, -2 * s); ctx.fill();
  } else if (id === 'frog') {
    ctx.fillStyle = '#5ab868';
    ctx.beginPath(); ctx.ellipse(0, 2 * s, 16 * s, 13 * s, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#b9f09e';
    ctx.beginPath(); ctx.ellipse(0, 6 * s, 10 * s, 7 * s, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#5ab868';
    ctx.beginPath(); ctx.arc(-8 * s, -10 * s, 6 * s, 0, 7); ctx.arc(8 * s, -10 * s, 6 * s, 0, 7); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(-8 * s, -10 * s, 3.6 * s, 0, 7); ctx.arc(8 * s, -10 * s, 3.6 * s, 0, 7); ctx.fill();
    ctx.fillStyle = '#1f2b1e';
    ctx.beginPath(); ctx.arc(-8 * s, -10 * s, 1.8 * s, 0, 7); ctx.arc(8 * s, -10 * s, 1.8 * s, 0, 7); ctx.fill();
    ctx.fillStyle = '#ffd24c';
    ctx.beginPath(); ctx.moveTo(-4 * s, -16 * s); ctx.lineTo(-2 * s, -22 * s); ctx.lineTo(0, -18 * s); ctx.lineTo(2 * s, -22 * s); ctx.lineTo(4 * s, -16 * s); ctx.closePath(); ctx.fill();
  } else {
    // Carousel horse
    ctx.strokeStyle = '#ffd24c'; ctx.lineWidth = 3 * s;
    ctx.beginPath(); ctx.moveTo(0, 17 * s); ctx.lineTo(0, -32 * s); ctx.stroke();
    ctx.fillStyle = '#fff5eb';
    ctx.beginPath(); ctx.ellipse(0, -4 * s, 16 * s, 9 * s, -0.1, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.ellipse(12 * s, -16 * s, 6 * s, 10 * s, 0.35, 0, 7); ctx.fill();
    ctx.fillStyle = '#e86882';
    ctx.beginPath(); ctx.ellipse(0, -6 * s, 8 * s, 6 * s, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#f2b84b';
    ctx.beginPath(); ctx.ellipse(7 * s, -18 * s, 4 * s, 8 * s, 0.3, 0, 7); ctx.fill();
    ctx.fillStyle = '#fff5eb';
    ctx.fillRect(-12 * s, 2 * s, 4 * s, 12 * s);
    ctx.fillRect(8 * s, 2 * s, 4 * s, 12 * s);
  }
  ctx.restore();
}

// ---------- Drawing the Open Wooden Music Box Stage
function drawBox(ctx, w, hh, dt) {
  t += dt;
  figBounce = Math.max(0, figBounce - dt * 1.8);
  for (let i = 0; i < tineVib.length; i++) tineVib[i] = Math.max(0, tineVib[i] - dt * 3.4);

  if (autoPlay) {
    const beatsPerSec = (bpm / 60) * 2; // eighth-note grid
    advancePlay(beatsPerSec * dt);
    crankAngle += beatsPerSec * dt * 1.5;
    figAngle += dt * 1.9;
  } else if (Math.abs(crankVel) > 0.01) {
    crankVel *= Math.pow(0.08, dt);
    figAngle += crankVel * dt * 0.4;
  }

  const fin = FINISHES.find((f) => f.id === finishId) ?? FINISHES[0];

  // Cosy warm workshop backdrop
  const bg = ctx.createRadialGradient(w * 0.5, hh * 0.3, 10, w * 0.5, hh * 0.5, w * 0.72);
  bg.addColorStop(0, '#4f3320');
  bg.addColorStop(1, '#1e120b');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, hh);

  // Soft twinkling dust motes
  for (let i = 0; i < 12; i++) {
    const mx = ((i * 83 + (calm ? 0 : t * 8)) % (w + 20)) - 10;
    const my = 18 + ((i * 53) % (hh - 36));
    ctx.fillStyle = `rgba(255,232,160,${0.12 + 0.1 * Math.sin(t * 2 + i)})`;
    ctx.beginPath(); ctx.arc(mx, my, 2.2, 0, 7); ctx.fill();
  }

  const s = Math.min(w / 560, hh / 245, 1.15);
  const bx = w / 2, by = hh * 0.56;
  const bw = 440 * s, bh = 132 * s;

  // Open wooden lid behind box
  ctx.fillStyle = fin.lid;
  ctx.beginPath(); ctx.roundRect(bx - bw / 2, by - bh * 1.32, bw, bh * 0.85, 14 * s); ctx.fill();
  ctx.strokeStyle = fin.rim; ctx.lineWidth = 4 * s;
  ctx.stroke();

  // Velvet lid mirror lining with star pattern
  ctx.fillStyle = fin.velvet;
  ctx.beginPath(); ctx.roundRect(bx - bw / 2 + 12 * s, by - bh * 1.24, bw - 24 * s, bh * 0.68, 10 * s); ctx.fill();
  ctx.fillStyle = 'rgba(255, 224, 130, 0.35)';
  for (let i = 0; i < 7; i++) {
    const sx = bx - bw * 0.38 + i * (bw * 0.125);
    const sy = by - bh * 0.96 + (i % 2 ? 12 : -8) * s;
    ctx.beginPath(); ctx.arc(sx, sy, 2.5 * s, 0, 7); ctx.fill();
  }

  // Brass lid hinges
  ctx.fillStyle = '#e8b954';
  ctx.fillRect(bx - bw * 0.32, by - bh * 0.52, 26 * s, 9 * s);
  ctx.fillRect(bx + bw * 0.32 - 26 * s, by - bh * 0.52, 26 * s, 9 * s);

  // Main wooden box body
  ctx.fillStyle = '#00000044';
  ctx.beginPath(); ctx.roundRect(bx - bw / 2 + 6 * s, by - bh * 0.44 + 10 * s, bw, bh * 1.12, 16 * s); ctx.fill();
  ctx.fillStyle = fin.body;
  ctx.beginPath(); ctx.roundRect(bx - bw / 2, by - bh * 0.48, bw, bh * 1.12, 14 * s); ctx.fill();
  ctx.strokeStyle = fin.rim; ctx.lineWidth = 4 * s; ctx.stroke();

  // Wood grain accents
  ctx.strokeStyle = fin.grain + '66'; ctx.lineWidth = 1.8 * s;
  for (let i = 0; i < 4; i++) {
    const gy = by + bh * 0.28 + i * 8 * s;
    ctx.beginPath(); ctx.moveTo(bx - bw / 2 + 14 * s, gy); ctx.lineTo(bx + bw / 2 - 14 * s, gy); ctx.stroke();
  }

  // Inner velvet deck
  ctx.fillStyle = fin.velvet;
  ctx.beginPath(); ctx.roundRect(bx - bw / 2 + 14 * s, by - bh * 0.4, bw - 28 * s, bh * 0.72, 9 * s); ctx.fill();

  // Left side: Dancing Figurine!
  drawFigurine(ctx, bx - bw * 0.28, by - bh * 0.28, s * 1.05, figId, figAngle, figBounce);

  // Right side: Brass Clockwork Mechanism & 15 Vibrating Comb Tines!
  const mx = bx + bw * 0.12, my = by - bh * 0.06;
  // Spinning brass gear
  ctx.save();
  ctx.translate(mx - 86 * s, my + 4 * s);
  ctx.rotate(calm ? 0 : crankAngle);
  ctx.fillStyle = '#d9a443';
  ctx.beginPath(); ctx.arc(0, 0, 17 * s, 0, 7); ctx.fill();
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI * 2) / 10;
    ctx.fillRect(Math.cos(a) * 15 * s - 3 * s, Math.sin(a) * 15 * s - 3 * s, 6 * s, 6 * s);
  }
  ctx.fillStyle = '#6e4512';
  ctx.beginPath(); ctx.arc(0, 0, 6 * s, 0, 7); ctx.fill();
  ctx.restore();

  // Brass comb base
  const combX = mx - 62 * s, combY = my - 30 * s, combW = 196 * s;
  ctx.fillStyle = '#b88324';
  ctx.beginPath(); ctx.roundRect(combX, combY + 42 * s, combW, 18 * s, 4 * s); ctx.fill();
  ctx.fillStyle = '#f2c862';
  ctx.beginPath(); ctx.roundRect(combX + 2 * s, combY + 43 * s, combW - 4 * s, 12 * s, 3 * s); ctx.fill();

  // Scrolling paper strip peeking under the comb
  ctx.fillStyle = '#faf0d7';
  ctx.fillRect(combX + 4 * s, combY - 4 * s, combW - 8 * s, 15 * s);
  ctx.strokeStyle = '#c89d58'; ctx.lineWidth = 1.5 * s;
  ctx.strokeRect(combX + 4 * s, combY - 4 * s, combW - 8 * s, 15 * s);

  // 15 brass tines (low notes longer on left, high notes shorter on right)
  for (let i = 0; i < NOTES.length; i++) {
    const u = i / (NOTES.length - 1);
    const tx = combX + 10 * s + u * (combW - 20 * s);
    const len = (40 - u * 16) * s;
    const vib = tineVib[i];
    const shake = vib > 0 && !calm ? Math.sin(t * 75 + i) * vib * 3.5 * s : 0;
    ctx.strokeStyle = vib > 0.1 ? '#fff7c2' : '#e6bd5c';
    ctx.lineWidth = (4.6 - u * 1.4) * s;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(tx, combY + 44 * s);
    ctx.lineTo(tx + shake, combY + 44 * s - len);
    ctx.stroke();

    if (vib > 0.2) {
      ctx.fillStyle = `rgba(255, 240, 140, ${vib * 0.9})`;
      ctx.beginPath();
      ctx.arc(tx + shake, combY + 44 * s - len, 5.5 * s * vib, 0, 7);
      ctx.fill();
    }
  }

  // Brass clasp on front of wooden box
  ctx.fillStyle = '#ffd56a';
  ctx.beginPath(); ctx.roundRect(bx - 16 * s, by + bh * 0.34, 32 * s, 14 * s, 5 * s); ctx.fill();
  ctx.fillStyle = '#784c12';
  ctx.beginPath(); ctx.arc(bx, by + bh * 0.41, 3 * s, 0, 7); ctx.fill();

  fx.draw(ctx, dt);
}

// ---------- Drawing the Tactile Brass Crank
const crankCv = h('canvas', { class: 'crank-canvas', width: 288, height: 288, 'aria-label': 'Brass hand crank. Drag in a circle to play.' });
function drawCrank() {
  const c = crankCv.getContext('2d');
  c.clearRect(0, 0, 288, 288);
  const cx = 144, cy = 144;
  // Outer brass bezel
  c.fillStyle = '#2d190e';
  c.beginPath(); c.arc(cx, cy, 128, 0, 7); c.fill();
  c.strokeStyle = '#d9a44a'; c.lineWidth = 8;
  c.beginPath(); c.arc(cx, cy, 118, 0, 7); c.stroke();

  // Subtle dashed rotation guide
  c.strokeStyle = '#ffd97a55'; c.lineWidth = 3; c.setLineDash([8, 8]);
  c.beginPath(); c.arc(cx, cy, 82, 0, 7); c.stroke();
  c.setLineDash([]);

  // Center hub
  c.fillStyle = '#b88022';
  c.beginPath(); c.arc(cx, cy, 30, 0, 7); c.fill();
  c.fillStyle = '#ffd978';
  c.beginPath(); c.arc(cx, cy, 20, 0, 7); c.fill();

  // Brass crank arm
  const hx = cx + Math.cos(crankAngle) * 82;
  const hy = cy + Math.sin(crankAngle) * 82;
  c.strokeStyle = '#7c4f12'; c.lineWidth = 22; c.lineCap = 'round';
  c.beginPath(); c.moveTo(cx, cy); c.lineTo(hx, hy); c.stroke();
  c.strokeStyle = '#f2c45a'; c.lineWidth = 14;
  c.beginPath(); c.moveTo(cx, cy); c.lineTo(hx, hy); c.stroke();

  // Wooden handle knob
  c.fillStyle = '#5c2a14';
  c.beginPath(); c.arc(hx, hy, 28, 0, 7); c.fill();
  c.fillStyle = '#9e4c26';
  c.beginPath(); c.arc(hx - 3, hy - 4, 21, 0, 7); c.fill();
  c.fillStyle = '#ffd88488';
  c.beginPath(); c.arc(hx - 8, hy - 9, 7, 0, 7); c.fill();
}

let crankDrag = null;
crankCv.addEventListener('pointerdown', (e) => {
  crankCv.setPointerCapture(e.pointerId);
  const r = crankCv.getBoundingClientRect();
  const a = Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2);
  crankDrag = { id: e.pointerId, lastA: a };
  if (autoPlay) { autoPlay = false; updatePlayBtn(); }
  e.preventDefault();
});
crankCv.addEventListener('pointermove', (e) => {
  if (!crankDrag || e.pointerId !== crankDrag.id) return;
  const r = crankCv.getBoundingClientRect();
  const a = Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2);
  let da = a - crankDrag.lastA;
  if (da > Math.PI) da -= Math.PI * 2;
  if (da < -Math.PI) da += Math.PI * 2;
  crankDrag.lastA = a;
  crankAngle += da;
  crankVel = da * 24;
  figAngle += da * 0.65;
  advancePlay(da / 0.85);
});
for (const ev of ['pointerup', 'pointercancel']) {
  crankCv.addEventListener(ev, () => { crankDrag = null; });
}

// ---------- Interactive Punched-Paper Strip Canvas
const CELL_W = 30, CELL_H = 19, LABEL_W = 46, TOP_PAD = 22, BOT_PAD = 12;
const stripCv = h('canvas');
const stripWrap = h('div', { class: 'strip-wrap' }, stripCv);

function sizeStrip() {
  const w = LABEL_W + steps * CELL_W + 18;
  const hh = TOP_PAD + NOTES.length * CELL_H + BOT_PAD;
  stripCv.width = w * 2;
  stripCv.height = hh * 2;
  stripCv.style.width = `${w}px`;
  stripCv.style.height = `${hh}px`;
}

function drawStrip() {
  const c = stripCv.getContext('2d');
  c.save();
  c.scale(2, 2);
  const w = stripCv.width / 2, hh = stripCv.height / 2;

  // Vintage cream punched-card paper
  c.fillStyle = '#fbf1d8';
  c.fillRect(0, 0, w, hh);

  // Subtle paper sprocket perforations along top & bottom edges
  c.fillStyle = '#d4ba88';
  for (let x = 14; x < w; x += 22) {
    c.beginPath(); c.arc(x, 8, 2.5, 0, 7); c.fill();
    c.beginPath(); c.arc(x, hh - 6, 2.5, 0, 7); c.fill();
  }

  // Note rows (high notes on top, low notes on bottom like a classic music strip!)
  for (let r = 0; r < NOTES.length; r++) {
    const noteIdx = NOTES.length - 1 - r;
    const note = NOTES[noteIdx];
    const y = TOP_PAD + r * CELL_H;
    if (note.pent) {
      c.fillStyle = 'rgba(243, 188, 66, 0.14)';
      c.fillRect(LABEL_W, y, steps * CELL_W, CELL_H);
    }
    c.strokeStyle = 'rgba(130, 86, 42, 0.22)';
    c.lineWidth = 1;
    c.beginPath(); c.moveTo(LABEL_W, y); c.lineTo(LABEL_W + steps * CELL_W, y); c.stroke();

    // Note label
    c.fillStyle = tineVib[noteIdx] > 0.15 ? '#c7511e' : '#6c4524';
    c.font = `700 11px Andika, sans-serif`;
    c.textAlign = 'right';
    c.textBaseline = 'middle';
    c.fillText(note.name, LABEL_W - 8, y + CELL_H / 2);
  }

  // Vertical beat & measure lines
  for (let s = 0; s <= steps; s++) {
    const x = LABEL_W + s * CELL_W;
    c.strokeStyle = s % 4 === 0 ? 'rgba(130, 86, 42, 0.5)' : 'rgba(130, 86, 42, 0.18)';
    c.lineWidth = s % 4 === 0 ? 1.5 : 1;
    c.beginPath(); c.moveTo(x, TOP_PAD); c.lineTo(x, TOP_PAD + NOTES.length * CELL_H); c.stroke();
    if (s < steps && s % 4 === 0) {
      c.fillStyle = '#8b5c30';
      c.font = '700 10px Andika, sans-serif';
      c.textAlign = 'left';
      c.fillText(String(s / 4 + 1), x + 3, 15);
    }
  }

  // Active playhead bar
  const px = LABEL_W + playPos * CELL_W;
  c.fillStyle = 'rgba(229, 107, 56, 0.20)';
  c.fillRect(LABEL_W + Math.floor(playPos) * CELL_W, TOP_PAD, CELL_W, NOTES.length * CELL_H);
  c.strokeStyle = '#d9532f';
  c.lineWidth = 2.5;
  c.beginPath(); c.moveTo(px, TOP_PAD - 4); c.lineTo(px, TOP_PAD + NOTES.length * CELL_H + 2); c.stroke();

  // Punched holes!
  for (const key of holes) {
    const [sStr, nStr] = key.split(':');
    const s = Number(sStr), n = Number(nStr);
    if (s >= steps || n < 0 || n >= NOTES.length) continue;
    const r = NOTES.length - 1 - n;
    const cx = LABEL_W + s * CELL_W + CELL_W / 2;
    const cy = TOP_PAD + r * CELL_H + CELL_H / 2;
    const active = Math.floor(playPos) === s && tineVib[n] > 0.1;

    // Punched shadow hole revealing dark wood beneath!
    c.fillStyle = active ? '#e56b2e' : '#3a2214';
    c.beginPath(); c.arc(cx, cy, 6.6, 0, 7); c.fill();
    c.strokeStyle = active ? '#ffd86b' : '#b88f54';
    c.lineWidth = active ? 2.4 : 1.4;
    c.stroke();
  }
  c.restore();
}

let stripPainting = null;
function stripHit(e) {
  const rect = stripCv.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const s = Math.floor((x - LABEL_W) / CELL_W);
  const r = Math.floor((y - TOP_PAD) / CELL_H);
  if (s < 0 || s >= steps || r < 0 || r >= NOTES.length) return null;
  return [s, NOTES.length - 1 - r];
}

stripCv.addEventListener('pointerdown', (e) => {
  const hit = stripHit(e);
  if (!hit) return;
  const [s, n] = hit;
  const key = `${s}:${n}`;
  remember();
  const adding = !holes.has(key);
  stripPainting = { id: e.pointerId, adding, last: key };
  stripCv.setPointerCapture(e.pointerId);
  if (adding) {
    holes.add(key);
    pluckTine(n, 0.25);
  } else {
    holes.delete(key);
    sfx('pop', { vol: 0.4 });
  }
  store();
});
stripCv.addEventListener('pointermove', (e) => {
  if (!stripPainting || e.pointerId !== stripPainting.id) return;
  const hit = stripHit(e);
  if (!hit) return;
  const [s, n] = hit;
  const key = `${s}:${n}`;
  if (key === stripPainting.last) return;
  stripPainting.last = key;
  if (stripPainting.adding && !holes.has(key)) {
    holes.add(key);
    pluckTine(n, 0.22);
    store();
  } else if (!stripPainting.adding && holes.has(key)) {
    holes.delete(key);
    sfx('tick', { vol: 0.35 });
    store();
  }
});
for (const ev of ['pointerup', 'pointercancel']) {
  stripCv.addEventListener(ev, () => { stripPainting = null; });
}

// ---------- Thumbnail & Backpack Keep / Open
function makeThumb() {
  const cv = document.createElement('canvas');
  cv.width = 220; cv.height = 190;
  const c = cv.getContext('2d');
  const fin = FINISHES.find((f) => f.id === finishId) ?? FINISHES[0];
  c.fillStyle = '#2d1b12'; c.fillRect(0, 0, 220, 190);
  c.fillStyle = fin.body;
  c.beginPath(); c.roundRect(20, 62, 180, 108, 12); c.fill();
  c.fillStyle = fin.velvet;
  c.beginPath(); c.roundRect(30, 72, 160, 88, 8); c.fill();
  drawFigurine(c, 74, 118, 0.85, figId, 0, 0);
  // Mini punched paper preview
  c.fillStyle = '#fbf1d8';
  c.fillRect(116, 82, 64, 68);
  c.fillStyle = '#3a2214';
  for (const key of [...holes].slice(0, 32)) {
    const [s, n] = key.split(':').map(Number);
    c.beginPath();
    c.arc(120 + (s / Math.max(1, steps)) * 56, 144 - (n / 14) * 56, 2.2, 0, 7);
    c.fill();
  }
  c.fillStyle = '#ffe29c';
  c.font = '400 18px "Bagel Fat One", sans-serif';
  c.textAlign = 'center';
  c.fillText(title.slice(0, 18), 110, 38);
  return cv.toDataURL('image/webp', 0.88);
}

async function keepTune() {
  if (!holes.size) return toast('Punch a few holes in your paper strip first.');
  const r = await keep('musicstrip', {
    data: { title, steps, bpm, finishId, figId, holes: [...holes] },
    thumb: makeThumb(),
    id: made.id ?? null,
    title: made.title || title,
    shared: !!made.shared,
  });
  if (r) {
    made = r;
    title = r.title;
    sfx('sparkle');
    syncStripUI();
    store();
  }
}

async function openSaved() {
  const item = await openMade('musicstrip');
  if (item) loadSaved(item);
}

function loadSaved(item) {
  const d = item?.data;
  if (!d) return;
  remember();
  title = item.title || d.title || 'My Music Box';
  steps = clamp(Number(d.steps) || 24, 16, 32);
  bpm = clamp(Number(d.bpm) || 108, 72, 144);
  finishId = FINISHES.some((f) => f.id === d.finishId) ? d.finishId : 'walnut';
  figId = FIGURINES.some((f) => f.id === d.figId) ? d.figId : 'bunny';
  holes = new Set(Array.isArray(d.holes) ? d.holes : []);
  made = item.mine ? { id: item.id, title: item.title, shared: !!item.shared } : {};
  playPos = 0;
  sfx('page');
  syncStripUI();
  renderCustom();
  store();
}

// ---------- 24-Tune Songbook Modal
function openSongbook() {
  let filter = 'All';
  const listEl = h('div', { class: 'tune-list' });
  const tabs = h('div', { class: 'tune-tabs' });
  const renderList = () => {
    tabs.replaceChildren(...['All', 'Classic', 'Original'].map((tag) =>
      button(`${tag}${tag === 'All' ? ` (${TUNES.length})` : ''}`, () => {
        filter = tag;
        sfx('tick');
        renderList();
      }, { class: 'btn soft', 'aria-pressed': String(filter === tag) })
    ));
    const items = filter === 'All' ? TUNES : TUNES.filter((x) => x.tag === filter);
    listEl.replaceChildren(...items.map((tune) =>
      h('button', {
        class: 'tune-btn', type: 'button',
        onclick: () => {
          remember();
          title = tune.name;
          steps = tune.steps;
          bpm = tune.bpm;
          holes = new Set(tune.holes.map(([s, n]) => `${s}:${n}`));
          made = {};
          playPos = 0;
          autoPlay = true;
          d.close();
          sfx('chime');
          syncStripUI();
          updatePlayBtn();
          store();
        },
      }, h('b', tune.name), h('small', `${tune.tag} · ${tune.steps} beats`))
    ));
  };
  const d = modal('Music Box Songbook (24 Tunes)', tabs, listEl);
  renderList();
}

// ---------- Compose a Gentle Random Pentatonic Lullaby
function randomLullaby() {
  remember();
  const pent = [0, 1, 2, 4, 5, 7, 8, 9, 11, 12];
  holes = new Set();
  title = pick(['Starlight Drift', 'Pillow Cloud Waltz', 'Firefly Lullaby', 'Tea Party Chimes', 'Cosy Window Tune']);
  let prev = 5;
  for (let s = 0; s < steps; s += 2) {
    const step = clamp(prev + pick([-2, -1, 0, 1, 2]), 2, pent.length - 1);
    prev = step;
    holes.add(`${s}:${pent[step]}`);
    if (s % 4 === 0) holes.add(`${s}:${pent[Math.max(0, step - 4)]}`);
  }
  playPos = 0;
  sfx('sparkle');
  syncStripUI();
  store();
}

// ---------- Page Layout
const boxWrap = h('div', { class: 'box-wrap' });
const playBtn = button('Auto-Crank', () => {
  autoPlay = !autoPlay;
  sfx('click-switch');
  updatePlayBtn();
}, { class: 'btn' });
const speedInput = h('input', { type: 'range', min: 72, max: 144, value: bpm, 'aria-label': 'Crank speed', oninput: () => { bpm = Number(speedInput.value); store(); } });
const titleEl = h('span', { class: 'title' }, title);
const stripActs = h('div', { class: 'row', style: 'gap:6px' });
const customEl = h('div', { class: 'custom-card' });

function updatePlayBtn() {
  playBtn.textContent = autoPlay ? 'Stop Crank' : 'Auto-Crank';
  playBtn.classList.toggle('playing', autoPlay);
}

function syncStripUI() {
  titleEl.textContent = title;
  speedInput.value = bpm;
  sizeStrip();
  stripActs.replaceChildren(
    ...[16, 24, 32].map((len) => button(`${len} beats`, () => {
      remember();
      steps = len;
      if (playPos >= steps) playPos = 0;
      sfx('tick');
      syncStripUI();
      store();
    }, { class: 'btn soft', 'aria-pressed': String(steps === len) })),
    button('Magic Lullaby', randomLullaby, { class: 'btn soft' }),
    button('Undo', undo, { class: 'btn soft' }),
    button('Clear', async () => {
      if (!holes.size) return;
      if (await sure('Clear the paper strip?', 'Start with a fresh blank music strip?', 'Clear strip')) {
        remember();
        holes.clear();
        title = 'My Music Box Tune';
        made = {};
        sfx('page');
        syncStripUI();
        store();
      }
    }, { class: 'btn soft' })
  );
}

function renderCustom() {
  customEl.replaceChildren(
    h('div', { class: 'custom-sec' },
      h('h3', 'Wood Finish'),
      h('div', { class: 'chip-grid' }, FINISHES.map((f) =>
        h('button', {
          class: 'chip-btn', type: 'button', 'aria-pressed': String(finishId === f.id),
          onclick: () => { finishId = f.id; sfx('tick'); renderCustom(); store(); },
        }, h('span', { class: 'wood-dot', style: `background:${f.body}` }), f.name)
      ))
    ),
    h('div', { class: 'custom-sec' },
      h('h3', 'Dancing Figurine'),
      h('div', { class: 'chip-grid' }, FIGURINES.map((fg) =>
        h('button', {
          class: 'chip-btn', type: 'button', 'aria-pressed': String(figId === fg.id),
          onclick: () => { figId = fg.id; figBounce = 1; sfx('chime', { vol: 0.45 }); renderCustom(); store(); },
        }, fg.name)
      ))
    )
  );
}

main.append(
  h('div', { class: 'shop' },
    h('div', { class: 'head-row' },
      h('h1', 'The Music Box Shop'),
      h('div', { class: 'head-acts' },
        button('24 Tunes', openSongbook, { class: 'btn' }),
        button('Keep Tune', keepTune, { class: 'btn soft' }),
        button('My Tunes', openSaved, { class: 'btn soft' })
      )
    ),
    h('div', { class: 'stage-card' },
      boxWrap,
      h('div', { class: 'crank-panel' },
        crankCv,
        h('div', { class: 'crank-controls' },
          playBtn,
          h('label', { class: 'speed-row' }, 'Slow', speedInput, 'Fast'),
          h('small', { style: 'text-align:center;opacity:.85;font-size:.82rem' }, 'Drag the brass crank in a circle!')
        )
      )
    ),
    h('div', { class: 'strip-card' },
      h('div', { class: 'strip-bar' }, titleEl, stripActs),
      stripWrap
    ),
    customEl
  )
);

const boxStage = stage(boxWrap, (ctx, w, hh, dt) => {
  drawBox(ctx, w, hh, dt);
  drawCrank();
  drawStrip();
});

syncStripUI();
renderCustom();
updatePlayBtn();

const link = /^#open\/(\d+)/.exec(location.hash);
if (link) api(`made/${link[1]}`).then(loadSaved, oops);
