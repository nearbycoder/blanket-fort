import { h, $, ready, stage, button, save, keep, open as openMade, api, toast, oops, sure, audio, calm, pick, clamp, beforeSleep } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { MATERIALS, MATERIAL_MAP, TUNINGS, TUNING_MAP, TOPS, TOP_MAP, BEAD_PALETTES, BEAD_MAP, CATCHERS, CATCHER_MAP, SKIES, SKY_MAP, midiToFreq } from './data.js';

await ready;
const main = $('#main');
const fx = sparks();

// Declare timer BEFORE any init/store calls
let saveTimer = null;

function defaultChimes() {
  return [
    { mat: 'brass', noteIdx: 0 },
    { mat: 'seaglass', noteIdx: 2 },
    { mat: 'bamboo', noteIdx: 4 },
    { mat: 'silver', noteIdx: 5 },
    { mat: 'seaglass', noteIdx: 7 },
    { mat: 'brass', noteIdx: 8 },
  ];
}

const saved = await save.get('draft', null);
let chimes = Array.isArray(saved?.chimes) && saved.chimes.length >= 3 ? saved.chimes : defaultChimes();
let tuningId = saved?.tuningId && TUNING_MAP[saved.tuningId] ? saved.tuningId : 'pentatonic';
let topId = saved?.topId && TOP_MAP[saved.topId] ? saved.topId : 'driftwood';
let beadId = saved?.beadId && BEAD_MAP[saved.beadId] ? saved.beadId : 'sea';
let catcherId = saved?.catcherId && CATCHER_MAP[saved.catcherId] ? saved.catcherId : 'prism';
let skyId = saved?.skyId && SKY_MAP[saved.skyId] ? saved.skyId : 'porch';
let breeze = typeof saved?.breeze === 'number' ? clamp(saved.breeze, 0, 100) : 32;

let selectedIdx = 0;
let sideTab = 'chimes'; // chimes | tune | decor
let past = [];
let currentId = null;
let currentTitle = '';

// Physics state per chime & central wind-catcher
let phys = [];
let catcherPhys = { ang: 0, vel: 0 };
let ripples = []; // [{x,y,r,maxR,color,life}]
let windLines = Array.from({ length: 12 }, (_, i) => ({ x: Math.random(), y: .18 + (i / 12) * .65, len: 50 + Math.random() * 80, spd: .6 + Math.random() * .7 }));
let V = null;
let t = 0;
let gustBoost = 0;
let swiping = false;
let lastSwipePos = null;
let lastChimeHit = new Map();

function syncPhysicsArray() {
  while (phys.length < chimes.length) phys.push({ ang: 0, vel: 0, glow: 0 });
  if (phys.length > chimes.length) phys.length = chimes.length;
  selectedIdx = clamp(selectedIdx, 0, chimes.length - 1);
}
syncPhysicsArray();

function store() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(flush, 650);
}
function flush() {
  clearTimeout(saveTimer);
  return save.set('draft', { chimes, tuningId, topId, beadId, catcherId, skyId, breeze });
}
beforeSleep(flush);
addEventListener('pagehide', flush);

function remember() {
  past.push(JSON.parse(JSON.stringify({ chimes, tuningId, topId, beadId, catcherId, skyId })));
  if (past.length > 30) past.shift();
}
function undo() {
  const p = past.pop();
  if (!p) return toast('Nothing to undo yet.');
  chimes = p.chimes; tuningId = p.tuningId; topId = p.topId;
  beadId = p.beadId; catcherId = p.catcherId; skyId = p.skyId;
  syncPhysicsArray();
  sfx('undo');
  syncAll();
  store();
}

// ---------- Real Web Audio Synthesized Wind Chime Engine
function playChimeTone(chimeObj, velocity = 0.7, pan = 0) {
  if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
  try {
    const a = audio();
    const now = a.currentTime;
    const tuning = TUNING_MAP[tuningId] ?? TUNINGS[0];
    const midi = tuning.notes[clamp(chimeObj.noteIdx ?? 0, 0, tuning.notes.length - 1)];
    const freq = midiToFreq(midi);
    const mat = MATERIAL_MAP[chimeObj.mat] ?? MATERIALS[0];
    const vol = clamp(velocity, 0.15, 1) * 0.19;

    const out = a.createGain();
    out.gain.value = 1;
    const panner = a.createStereoPanner ? a.createStereoPanner() : null;
    if (panner) { panner.pan.value = clamp(pan, -0.8, 0.8); out.connect(panner).connect(a.destination); }
    else out.connect(a.destination);

    const addPartial = (mult, amp, decay, type = 'sine', detune = 0) => {
      const o = a.createOscillator();
      const g = a.createGain();
      o.type = type;
      o.frequency.setValueAtTime(freq * mult, now);
      if (detune) o.detune.setValueAtTime(detune, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(vol * amp, now + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0001, now + decay);
      o.connect(g).connect(out);
      o.start(now);
      o.stop(now + decay + 0.05);
    };

    if (mat.timbre === 'wood') {
      // Hollow warm bamboo resonance
      addPartial(1, 0.9, 0.42, 'triangle');
      addPartial(2.02, 0.25, 0.14, 'sine');
      addPartial(3.9, 0.08, 0.06, 'sine');
    } else if (mat.timbre === 'brass') {
      // Rich long tubular brass chime
      addPartial(1, 0.85, 2.2, 'sine');
      addPartial(2.756, 0.32, 1.35, 'sine', 3);
      addPartial(5.404, 0.12, 0.65, 'sine');
    } else if (mat.timbre === 'glass') {
      // Crystalline shimmering sea glass
      addPartial(2, 0.58, 1.25, 'sine');
      addPartial(3.14, 0.26, 0.8, 'sine', -5);
      addPartial(4.7, 0.14, 0.45, 'sine', 6);
    } else if (mat.timbre === 'bell') {
      // Bright silver temple bell with gentle shimmer
      addPartial(1, 0.72, 2.4, 'sine');
      addPartial(1, 0.35, 2.2, 'sine', 7);
      addPartial(2.0, 0.28, 1.4, 'sine');
      addPartial(3.01, 0.15, 0.75, 'sine');
    } else if (mat.timbre === 'ceramic') {
      // Mellow clay star chime
      addPartial(1, 0.8, 0.9, 'triangle');
      addPartial(2.42, 0.22, 0.4, 'sine');
    } else {
      // Soft driftwood marimba clack
      addPartial(1, 0.75, 0.28, 'sine');
      addPartial(2.9, 0.16, 0.09, 'triangle');
    }
  } catch { /* audio unavailable */ }
}

function strikeChime(idx, pushVel = 1.6, x = null, y = null) {
  const now = performance.now();
  if (now - (lastChimeHit.get(idx) ?? 0) < 110) return;
  lastChimeHit.set(idx, now);

  const ch = chimes[idx];
  const p = phys[idx];
  if (!ch || !p) return;
  p.vel = clamp(p.vel + pushVel, -4.5, 4.5);
  p.glow = 1;

  const pan = chimes.length > 1 ? (idx / (chimes.length - 1)) * 1.2 - 0.6 : 0;
  playChimeTone(ch, Math.min(1, Math.abs(pushVel) / 2.2 + 0.3), pan);

  const geom = V ? chimeGeometry(V.w, V.h)[idx] : null;
  const rx = x ?? geom?.cx ?? (V ? V.w * .5 : 200);
  const ry = y ?? geom?.cy ?? (V ? V.h * .5 : 200);
  const col = MATERIAL_MAP[ch.mat]?.hi ?? '#ffd369';
  ripples.push({ x: rx, y: ry, r: 8, maxR: 54, color: col, life: 1 });
  fx.burst(rx, ry, { n: 6, colours: [col, '#ffffff', '#ffd369'], speed: 90, shapes: ['note', 'star', 'dot'], size: 4.5, gravity: 20, life: .7 });
}

// ---------- Build layout
const view = h('div', { class: 'view' });
const topBar = h('div', { class: 'top-bar' });
const breezeRange = h('input', {
  type: 'range', min: 0, max: 100, value: String(breeze), 'aria-label': 'Breeze strength',
  oninput: () => { breeze = Number(breezeRange.value); breezeLabel.textContent = breezeText(breeze); store(); },
});
const breezeLabel = h('span', { class: 'breeze-val' }, breezeText(breeze));
const breezeDock = h('div', { class: 'breeze-dock' },
  h('label', '🍃 Breeze'),
  breezeRange,
  breezeLabel,
  button('💨 Gust!', () => {
    gustBoost = 1.6;
    sfx('wind', { vol: .65 });
    chimes.forEach((_, i) => setTimeout(() => strikeChime(i, 1.8 + Math.random() * .9), i * 85));
  }, { class: 'btn', style: 'min-height:34px;padding:.18em .72em;font-size:.84rem' }),
);
view.append(topBar, breezeDock);

const tabsEl = h('div', { class: 'tabs' });
const wellEl = h('div', { class: 'well' });
const footEl = h('div', { class: 'foot' });
const side = h('aside', { class: 'side' }, tabsEl, wellEl, footEl);
main.append(h('div', { class: 'studio' }, view, side));

function breezeText(v) {
  if (v < 8) return 'Calm';
  if (v < 35) return 'Gentle';
  if (v < 68) return 'Breezy';
  return 'Windy!';
}

// ---------- Chime layout geometry
function chimeGeometry(w, h) {
  const cx = w * .5;
  const barY = Math.max(92, h * .21);
  const span = Math.min(w * .74, 420);
  const n = chimes.length;
  return chimes.map((ch, i) => {
    const frac = n === 1 ? .5 : i / (n - 1);
    const ax = cx + (frac - .5) * span;
    const stringLen = Math.min(h * .12, 62) + Math.abs(frac - .5) * 14;
    // Longer chime = lower pitch (smaller noteIdx)
    const bodyLen = clamp(h * .35 - (ch.noteIdx ?? 0) * (h * .022), 54, h * .38);
    const ang = phys[i]?.ang ?? 0;
    const midY = barY + stringLen + bodyLen * .5;
    return {
      ax, ay: barY, stringLen, bodyLen, ang,
      cx: ax + Math.sin(ang) * (stringLen + bodyLen * .5),
      cy: barY + Math.cos(ang) * (stringLen + bodyLen * .5),
      tipX: ax + Math.sin(ang) * (stringLen + bodyLen),
      tipY: barY + Math.cos(ang) * (stringLen + bodyLen),
      midY,
    };
  });
}

// ---------- Drawing helpers
function drawSkyBg(ctx, w, h, time) {
  const s = SKY_MAP[skyId] ?? SKIES[0];
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, s.top);
  g.addColorStop(.55, s.mid);
  g.addColorStop(1, s.bot);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  if (s.stars) {
    ctx.fillStyle = '#fff8cf';
    for (let i = 0; i < 36; i++) {
      const sx = ((i * 83 + 23) % 100) / 100 * w;
      const sy = ((i * 59 + 13) % 72) / 100 * h;
      ctx.globalAlpha = .4 + .6 * Math.abs(Math.sin(time * 1.4 + i));
      ctx.beginPath(); ctx.arc(sx, sy, 1.3 + (i % 3) * .7, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  // Porch overhang beam at top
  ctx.fillStyle = '#3b2419';
  ctx.fillRect(0, 0, w, 16);
  ctx.fillStyle = '#5c3b29';
  ctx.fillRect(0, 14, w, 5);

  // Drifting breeze ribbons
  const windSpd = (breeze / 100 + gustBoost * .6);
  if (windSpd > 0.05) {
    ctx.strokeStyle = `rgba(255,255,255,${Math.min(.38, windSpd * .32).toFixed(3)})`;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    for (const l of windLines) {
      const lx = l.x * (w + 160) - 80;
      const ly = l.y * h + Math.sin(time * 2 + l.y * 8) * 10;
      ctx.beginPath();
      ctx.moveTo(lx, ly);
      ctx.quadraticCurveTo(lx + l.len * .5, ly - 10, lx + l.len, ly);
      ctx.stroke();
    }
  }
}

function drawWoodenTop(ctx, cx, barY, span) {
  const top = TOP_MAP[topId] ?? TOPS[0];
  // Hanging cords to ceiling hook
  ctx.strokeStyle = '#f2e4c9';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(cx, 16); ctx.lineTo(cx - span * .28, barY);
  ctx.moveTo(cx, 16); ctx.lineTo(cx + span * .28, barY);
  ctx.stroke();
  ctx.fillStyle = '#ffd369';
  ctx.beginPath(); ctx.arc(cx, 20, 6, 0, Math.PI * 2); ctx.fill();

  ctx.save();
  ctx.shadowColor = '#00000044';
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 5;
  const grad = ctx.createLinearGradient(cx - span * .55, barY - 14, cx + span * .55, barY + 14);
  grad.addColorStop(0, top.color);
  grad.addColorStop(.5, top.hi);
  grad.addColorStop(1, top.color);
  ctx.fillStyle = grad;
  ctx.strokeStyle = '#3b2416';
  ctx.lineWidth = 2.5;

  if (topId === 'moon') {
    ctx.beginPath();
    ctx.arc(cx, barY - 10, span * .54, .18 * Math.PI, .82 * Math.PI);
    ctx.quadraticCurveTo(cx, barY + 16, cx + Math.cos(.18 * Math.PI) * span * .54, barY - 10 + Math.sin(.18 * Math.PI) * span * .54);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (topId === 'ring') {
    ctx.beginPath();
    ctx.ellipse(cx, barY, span * .56, 18, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#24150d44';
    ctx.beginPath(); ctx.ellipse(cx, barY, span * .42, 9, 0, 0, Math.PI * 2); ctx.fill();
  } else if (topId === 'arch') {
    ctx.beginPath();
    ctx.moveTo(cx - span * .56, barY + 10);
    ctx.quadraticCurveTo(cx, barY - 34, cx + span * .56, barY + 10);
    ctx.quadraticCurveTo(cx, barY - 8, cx - span * .56, barY + 10);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (topId === 'star') {
    ctx.beginPath(); ctx.roundRect(cx - span * .56, barY - 11, span * 1.12, 22, 11); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffe47a';
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath(); ctx.arc(cx + i * (span * .2), barY, 3.6, 0, Math.PI * 2); ctx.fill();
    }
  } else {
    // Organic carved driftwood branch
    ctx.beginPath();
    ctx.moveTo(cx - span * .58, barY + 3);
    ctx.quadraticCurveTo(cx - span * .2, barY - 16, cx + span * .15, barY - 7);
    ctx.quadraticCurveTo(cx + span * .4, barY - 12, cx + span * .58, barY - 2);
    ctx.lineTo(cx + span * .55, barY + 11);
    ctx.quadraticCurveTo(cx + span * .1, barY + 14, cx - span * .55, barY + 12);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  ctx.restore();
}

function drawChimeBody(ctx, g, ch, idx, isSelected) {
  const mat = MATERIAL_MAP[ch.mat] ?? MATERIALS[0];
  const beads = BEAD_MAP[beadId]?.colors ?? [];
  const p = phys[idx] ?? { ang: 0, glow: 0 };

  ctx.save();
  ctx.translate(g.ax, g.ay + 6);
  ctx.rotate(-g.ang);

  // Hanging cord
  ctx.strokeStyle = '#f7edd4';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, g.stringLen); ctx.stroke();

  // Decorative beads along string
  if (beads.length) {
    for (let b = 0; b < 3; b++) {
      const by = g.stringLen * (.25 + b * .24);
      ctx.fillStyle = beads[(idx + b) % beads.length];
      ctx.beginPath(); ctx.arc(0, by, 5.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff88';
      ctx.beginPath(); ctx.arc(-1.5, by - 1.5, 1.8, 0, Math.PI * 2); ctx.fill();
    }
  }

  // Glow when ringing
  if (p.glow > .04 || isSelected) {
    ctx.shadowColor = isSelected ? '#ffd369' : mat.hi;
    ctx.shadowBlur = isSelected ? 18 : 22 * p.glow;
  }

  const y0 = g.stringLen;
  const len = g.bodyLen;
  const grad = ctx.createLinearGradient(-13, y0, 13, y0);
  grad.addColorStop(0, mat.lo);
  grad.addColorStop(.38, mat.hi);
  grad.addColorStop(.72, mat.color);
  grad.addColorStop(1, mat.lo);
  ctx.fillStyle = grad;
  ctx.strokeStyle = isSelected ? '#ffd369' : '#261a1466';
  ctx.lineWidth = isSelected ? 2.6 : 1.5;

  if (mat.shape === 'bell') {
    const bw = 18;
    ctx.beginPath();
    ctx.moveTo(-bw * .45, y0);
    ctx.quadraticCurveTo(-bw * .55, y0 + len * .45, -bw, y0 + len * .72);
    ctx.lineTo(bw, y0 + len * .72);
    ctx.quadraticCurveTo(bw * .55, y0 + len * .45, bw * .45, y0);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffd369';
    ctx.beginPath(); ctx.arc(0, y0 + len * .74, 5, 0, Math.PI * 2); ctx.fill();
  } else if (mat.shape === 'star') {
    const count = Math.max(2, Math.round(len / 44));
    for (let s = 0; s < count; s++) {
      const sy = y0 + 18 + s * (len / count);
      const r = 15;
      ctx.beginPath();
      for (let k = 0; k < 10; k++) {
        const a = k * Math.PI / 5 - Math.PI / 2;
        const rr = k % 2 ? r * .46 : r;
        const sx = Math.cos(a) * rr, yy = sy + Math.sin(a) * rr;
        if (k === 0) ctx.moveTo(sx, yy); else ctx.lineTo(sx, yy);
      }
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }
  } else if (mat.shape === 'glass') {
    const count = Math.max(2, Math.round(len / 42));
    for (let s = 0; s < count; s++) {
      const sy = y0 + 16 + s * (len / count);
      ctx.beginPath();
      ctx.ellipse(0, sy, 12 + (s % 2) * 3, 15, (s % 2 ? .2 : -.2), 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
    }
  } else if (mat.shape === 'bamboo') {
    ctx.beginPath(); ctx.roundRect(-11, y0, 22, len, 5); ctx.fill(); ctx.stroke();
    // Bamboo nodes
    ctx.strokeStyle = '#6e4e20'; ctx.lineWidth = 2.6;
    for (let ny = y0 + 36; ny < y0 + len - 18; ny += 42) {
      ctx.beginPath(); ctx.moveTo(-12, ny); ctx.lineTo(12, ny); ctx.stroke();
    }
  } else if (mat.shape === 'drift') {
    ctx.beginPath();
    ctx.moveTo(-9, y0); ctx.lineTo(10, y0 + 4); ctx.lineTo(7, y0 + len); ctx.lineTo(-11, y0 + len - 6);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  } else {
    // Sleek brass tube
    ctx.beginPath(); ctx.roundRect(-9, y0, 18, len, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffffff66';
    ctx.fillRect(-5, y0 + 5, 3.5, len - 10);
  }

  ctx.restore();
}

function drawCenterCatcher(ctx, cx, barY, h) {
  const c = CATCHER_MAP[catcherId] ?? CATCHERS[0];
  const cordLen = h * .46;
  ctx.save();
  ctx.translate(cx, barY + 6);
  ctx.rotate(-catcherPhys.ang);

  ctx.strokeStyle = '#f7edd4aa';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, cordLen); ctx.stroke();

  // Wooden striker disc halfway down
  ctx.fillStyle = '#9c6638';
  ctx.strokeStyle = '#472a13';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(0, cordLen * .52, 16, 6, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  // Wind-catcher sun-catcher charm at bottom
  const y = cordLen + 16;
  ctx.fillStyle = c.color;
  ctx.strokeStyle = '#ffffffcc';
  ctx.lineWidth = 2;
  if (catcherId === 'prism') {
    ctx.beginPath(); ctx.moveTo(0, y - 22); ctx.lineTo(15, y); ctx.lineTo(0, y + 26); ctx.lineTo(-15, y); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (catcherId === 'moon') {
    ctx.beginPath(); ctx.arc(0, y, 18, .3, Math.PI * 2 - .8); ctx.arc(8, y - 4, 14, Math.PI * 2 - .8, .3, true); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (catcherId === 'star') {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = i * Math.PI / 5 - Math.PI / 2, r = i % 2 ? 9 : 22;
      ctx.lineTo(Math.cos(a) * r, y + Math.sin(a) * r);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (catcherId === 'heart') {
    ctx.beginPath();
    ctx.moveTo(0, y + 18); ctx.bezierCurveTo(-24, y - 2, -14, y - 22, 0, y - 7); ctx.bezierCurveTo(14, y - 22, 24, y - 2, 0, y + 18);
    ctx.fill(); ctx.stroke();
  } else if (catcherId === 'shell') {
    ctx.beginPath(); ctx.arc(0, y + 6, 18, Math.PI, 0); ctx.lineTo(0, y + 20); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else {
    // Leaf
    ctx.beginPath(); ctx.ellipse(0, y, 14, 22, .15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }
  ctx.restore();
}

function drawStage(ctx, w, h, dt) {
  t += dt;
  gustBoost = Math.max(0, gustBoost - dt * .9);
  const wind = breeze / 100 + gustBoost;

  // Update drifting wind ribbons
  for (const l of windLines) {
    l.x += dt * (.14 + wind * .55) * l.spd;
    if (l.x > 1.2) l.x = -0.2;
  }

  // Update chime & wind-catcher spring pendulum physics
  const windForce = wind * (0.65 + 0.55 * Math.sin(t * 1.35) + 0.3 * Math.sin(t * 2.9));
  catcherPhys.vel += (-catcherPhys.ang * 7.5 + windForce * 2.2) * dt;
  catcherPhys.vel *= Math.pow(.36, dt);
  catcherPhys.ang = clamp(catcherPhys.ang + catcherPhys.vel * dt, -.6, .6);

  for (let i = 0; i < chimes.length; i++) {
    const p = phys[i];
    const localWind = windForce * (0.85 + 0.35 * Math.sin(t * 2.1 + i * 1.1));
    const stiffness = 9.5 + (chimes[i].noteIdx ?? 0) * .6;
    p.vel += (-p.ang * stiffness + localWind * 1.65) * dt;
    p.vel *= Math.pow(.32, dt);
    p.ang = clamp(p.ang + p.vel * dt, -.55, .55);
    p.glow = Math.max(0, p.glow - dt * 1.4);

    // Natural breeze chimes softly when breeze > 10%
    if (wind > 0.14 && Math.random() < wind * dt * 0.65) {
      strikeChime(i, 0.7 + wind * 0.9);
    }
  }

  drawSkyBg(ctx, w, h, t);
  const cx = w * .5, barY = Math.max(92, h * .21), span = Math.min(w * .74, 420);
  drawCenterCatcher(ctx, cx, barY, h);

  const geoms = chimeGeometry(w, h);
  geoms.forEach((g, i) => drawChimeBody(ctx, g, chimes[i], i, i === selectedIdx));
  drawWoodenTop(ctx, cx, barY, span);

  // Expanding sound ripples
  ripples = ripples.filter((r) => (r.life -= dt * 1.5) > 0);
  for (const r of ripples) {
    r.r += (r.maxR - r.r) * dt * 5;
    ctx.strokeStyle = r.color;
    ctx.globalAlpha = r.life * .7;
    ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.globalAlpha = 1;
  fx.draw(ctx, dt);
}

// ---------- Thumbnail & Keep / Open
function makeThumbnail() {
  const cv = document.createElement('canvas');
  cv.width = 300; cv.height = 300;
  const c = cv.getContext('2d');
  drawSkyBg(c, 300, 300, 0);
  drawCenterCatcher(c, 150, 62, 300);
  const geoms = chimeGeometry(300, 300);
  geoms.forEach((g, i) => drawChimeBody(c, g, chimes[i], i, false));
  drawWoodenTop(c, 150, 62, 220);
  return cv.toDataURL('image/png');
}

async function keepChime() {
  const r = await keep('windchime', {
    id: currentId,
    title: currentTitle || `${TUNING_MAP[tuningId]?.name ?? 'Porch'} Wind Chime`,
    thumb: makeThumbnail(),
    data: { chimes, tuningId, topId, beadId, catcherId, skyId, breeze },
  });
  if (r) { currentId = r.id; currentTitle = r.title; }
}

function loadChime(item) {
  if (!item?.data) return;
  const d = item.data;
  chimes = Array.isArray(d.chimes) && d.chimes.length >= 3 ? d.chimes : defaultChimes();
  tuningId = d.tuningId && TUNING_MAP[d.tuningId] ? d.tuningId : 'pentatonic';
  topId = d.topId && TOP_MAP[d.topId] ? d.topId : 'driftwood';
  beadId = d.beadId && BEAD_MAP[d.beadId] ? d.beadId : 'sea';
  catcherId = d.catcherId && CATCHER_MAP[d.catcherId] ? d.catcherId : 'prism';
  skyId = d.skyId && SKY_MAP[d.skyId] ? d.skyId : 'porch';
  breeze = typeof d.breeze === 'number' ? clamp(d.breeze, 0, 100) : 32;
  breezeRange.value = String(breeze);
  breezeLabel.textContent = breezeText(breeze);
  currentId = item.id ?? null;
  currentTitle = item.title ?? '';
  syncPhysicsArray();
  syncAll();
  store();
}

async function openSaved() {
  const item = await openMade('windchime');
  if (item) { loadChime(item); sfx('open'); }
}

// ---------- UI Rendering
function renderTop() {
  topBar.replaceChildren(
    button('🎵 Strum All', () => {
      chimes.forEach((_, i) => setTimeout(() => strikeChime(i, 1.9), i * 110));
    }, { class: 'btn soft' }),
    button('+ Add Chime', () => {
      if (chimes.length >= 9) return toast('Up to 9 chimes fit on the top!');
      remember();
      const mat = chimes[selectedIdx]?.mat ?? 'brass';
      chimes.push({ mat, noteIdx: clamp(chimes.length, 0, 8) });
      syncPhysicsArray();
      selectedIdx = chimes.length - 1;
      strikeChime(selectedIdx, 1.7);
      syncAll();
      store();
    }, { class: 'btn soft' }),
    button('− Remove', () => {
      if (chimes.length <= 3) return toast('Keep at least 3 chimes so they can harmonize!');
      remember();
      chimes.splice(selectedIdx, 1);
      syncPhysicsArray();
      sfx('snip');
      syncAll();
      store();
    }, { class: 'btn soft' }),
  );
}

function renderTabs() {
  const items = [['chimes', 'Chimes'], ['tune', 'Tuning'], ['decor', 'Top & Beads']];
  tabsEl.replaceChildren(...items.map(([id, label]) =>
    button(label, () => { sideTab = id; renderTabs(); renderSide(); }, { class: 'btn', 'aria-pressed': String(sideTab === id) })
  ));
}

function renderSide() {
  const cur = chimes[selectedIdx] ?? chimes[0];
  if (sideTab === 'chimes') {
    const pitchRange = h('input', {
      type: 'range', min: 0, max: 8, value: String(cur.noteIdx ?? 0), 'aria-label': 'Chime pitch and length',
      oninput: () => {
        cur.noteIdx = Number(pitchRange.value);
        strikeChime(selectedIdx, 1.5);
        store();
      },
    });
    wellEl.replaceChildren(
      h('div', { class: 'sec' },
        h('h3', `Select a Chime (${chimes.length} hung)`),
        h('p', 'Swipe across the chimes on the porch to play them, or tap one to change its material and length.'),
        h('div', { class: 'chime-bar' },
          chimes.map((c, i) => h('button', {
            type: 'button', class: 'chime-chip', 'aria-pressed': String(i === selectedIdx),
            onclick: () => { selectedIdx = i; strikeChime(i, 1.6); renderSide(); },
          }, `#${i + 1}`))
        )
      ),
      h('div', { class: 'sec' },
        h('h3', `Chime #${selectedIdx + 1} Material`),
        h('div', { class: 'mat-grid' },
          MATERIALS.map((m) => h('button', {
            type: 'button', class: 'mat-btn', 'aria-pressed': String(cur.mat === m.id),
            onclick: () => {
              remember(); cur.mat = m.id; strikeChime(selectedIdx, 1.8); renderSide(); store();
            },
          }, h('span', { class: 'mat-dot', style: `background:${m.color}` }), m.name))
        ),
        h('div', { class: 'opt-row' },
          button('Apply Material to All', () => {
            remember();
            chimes.forEach((c) => { c.mat = cur.mat; });
            chimes.forEach((_, i) => setTimeout(() => strikeChime(i, 1.5), i * 80));
            renderSide(); store();
          }, { class: 'btn' }),
        )
      ),
      h('div', { class: 'sec' },
        h('h3', 'Length & Note Pitch'),
        h('div', { class: 'range-row' }, h('span', 'Long / Low'), pitchRange, h('span', 'Short / High'))
      )
    );
  } else if (sideTab === 'tune') {
    wellEl.replaceChildren(
      h('div', { class: 'sec' },
        h('h3', 'Musical Scale Tuning'),
        h('p', 'Every chime automatically tunes to a harmonious scale so any breeze sounds peaceful.'),
        h('div', { class: 'opt-row' },
          TUNINGS.map((tn) => button(tn.name, () => {
            remember(); tuningId = tn.id;
            chimes.forEach((_, i) => setTimeout(() => strikeChime(i, 1.6), i * 95));
            renderSide(); store();
          }, { class: 'btn', 'aria-pressed': String(tuningId === tn.id) }))
        )
      ),
      h('div', { class: 'sec' },
        h('h3', 'Arrange Lengths'),
        h('div', { class: 'opt-row' },
          button('Ascending Steps', () => {
            remember();
            chimes.forEach((c, i) => { c.noteIdx = Math.round((i / Math.max(1, chimes.length - 1)) * 8); });
            chimes.forEach((_, i) => setTimeout(() => strikeChime(i, 1.6), i * 90));
            store();
          }, { class: 'btn' }),
          button('Arch Wave', () => {
            remember();
            const mid = (chimes.length - 1) / 2;
            chimes.forEach((c, i) => { c.noteIdx = clamp(Math.round(Math.abs(i - mid) * 2.2), 0, 8); });
            chimes.forEach((_, i) => setTimeout(() => strikeChime(i, 1.6), i * 90));
            store();
          }, { class: 'btn' }),
        )
      ),
      h('div', { class: 'sec' },
        h('h3', 'Porch Sky & Atmosphere'),
        h('div', { class: 'opt-row' },
          SKIES.map((s) => button(s.name, () => {
            remember(); skyId = s.id; sfx('twinkle'); renderSide(); store();
          }, { class: 'btn', 'aria-pressed': String(skyId === s.id) }))
        )
      )
    );
  } else {
    wellEl.replaceChildren(
      h('div', { class: 'sec' },
        h('h3', 'Carved Wooden Top'),
        h('div', { class: 'opt-row' },
          TOPS.map((tp) => button(tp.name, () => {
            remember(); topId = tp.id; sfx('knock'); renderSide(); store();
          }, { class: 'btn', 'aria-pressed': String(topId === tp.id) }))
        )
      ),
      h('div', { class: 'sec' },
        h('h3', 'String Beads'),
        h('div', { class: 'opt-row' },
          BEAD_PALETTES.map((bp) => button(bp.name, () => {
            remember(); beadId = bp.id; sfx('pop'); renderSide(); store();
          }, { class: 'btn', 'aria-pressed': String(beadId === bp.id) }))
        )
      ),
      h('div', { class: 'sec' },
        h('h3', 'Center Sun-Catcher Charm'),
        h('div', { class: 'opt-row' },
          CATCHERS.map((ct) => button(ct.name, () => {
            remember(); catcherId = ct.id; sfx('sparkle'); renderSide(); store();
          }, { class: 'btn', 'aria-pressed': String(catcherId === ct.id) }))
        )
      )
    );
  }
}

function renderFoot() {
  footEl.replaceChildren(
    button('Keep Wind Chime', keepChime, { class: 'btn go' }),
    button('My Chimes', openSaved, { class: 'btn soft' }),
    button('Undo', undo, { class: 'btn soft' }),
    button('Surprise', () => {
      remember();
      const count = 4 + Math.floor(Math.random() * 5);
      chimes = Array.from({ length: count }, (_, i) => ({
        mat: pick(MATERIALS).id,
        noteIdx: Math.round((i / Math.max(1, count - 1)) * 8),
      }));
      tuningId = pick(TUNINGS).id;
      topId = pick(TOPS).id;
      beadId = pick(BEAD_PALETTES).id;
      catcherId = pick(CATCHERS).id;
      syncPhysicsArray();
      chimes.forEach((_, i) => setTimeout(() => strikeChime(i, 1.8), i * 95));
      syncAll();
      store();
    }, { class: 'btn soft' }),
  );
}

function syncAll() {
  renderTop();
  renderTabs();
  renderSide();
}

// ---------- Swipe & Tap to Strum Chimes
V = stage(view, drawStage);
const cv = V.canvas;
const pt = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };

function hitTestChime(x, y, vx = 0) {
  const geoms = chimeGeometry(V.w, V.h);
  for (let i = 0; i < geoms.length; i++) {
    const g = geoms[i];
    if (Math.abs(x - g.cx) < 24 && y >= g.ay + g.stringLen - 10 && y <= g.ay + g.stringLen + g.bodyLen + 16) {
      selectedIdx = i;
      const dir = vx === 0 ? (Math.random() < .5 ? 1 : -1) : Math.sign(vx);
      const power = clamp(Math.abs(vx) * .08 + 1.4, 1.3, 3.2);
      strikeChime(i, dir * power, x, y);
      if (sideTab === 'chimes') renderSide();
      return true;
    }
  }
  return false;
}

cv.addEventListener('pointerdown', (e) => {
  const [x, y] = pt(e);
  cv.setPointerCapture(e.pointerId);
  swiping = true;
  lastSwipePos = { x, y };
  hitTestChime(x, y, 0);
});

cv.addEventListener('pointermove', (e) => {
  if (!swiping) return;
  const [x, y] = pt(e);
  const vx = lastSwipePos ? x - lastSwipePos.x : 0;
  lastSwipePos = { x, y };
  if (Math.abs(vx) > 2) {
    hitTestChime(x, y, vx);
    catcherPhys.vel = clamp(catcherPhys.vel + vx * .012, -3, 3);
  }
});

for (const ev of ['pointerup', 'pointercancel']) {
  cv.addEventListener(ev, () => { swiping = false; lastSwipePos = null; });
}

syncAll();
renderFoot();

const link = /^#open\/(\d+)/.exec(location.hash);
if (link) api(`made/${link[1]}`).then(loadChime, oops);
