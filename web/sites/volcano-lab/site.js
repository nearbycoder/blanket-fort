import { h, $, ready, stage, button, modal, save, sound, toast, sayButton, rnd, pick, clamp, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { VOLCANO_TYPES, ROCKS, classifyVolcano, rockSvg } from './rocks.js';

await ready;

const seenTypes = new Set(await save.get('types', []));
const seenRocks = new Set(await save.get('rocks', []));
const fx = sparks();

const state = {
  tab: 'builder',
  silica: 0, // 0 runny, 1 sticky, 2 extra gooey
  gas: 0,    // 0 low, 1 bubbly, 2 pressurized
  crust: 'hotspot', // hotspot | ring | ridge
  erupting: false,
  eruptTime: 0,
  pressure: 0.25,
  chamberPulse: 0,
  droppedRock: null,
  filter: 'All',
};

let particles = [];
let pillows = [];
let lavaFlows = [];
let t = 0;
let currentStage = null;

function activeType() {
  return classifyVolcano(state.silica, state.gas, state.crust);
}

function recordType(type) {
  if (!seenTypes.has(type.id)) {
    seenTypes.add(type.id);
    save.set('types', [...seenTypes]);
    if (seenTypes.size === VOLCANO_TYPES.length) {
      sound.win();
      toast('All 5 real volcano types erupted! Master Volcanologist!', 5000);
    } else {
      sfx('star');
      toast(`Discovered: ${type.name}! (${seenTypes.size}/${VOLCANO_TYPES.length})`, 3600);
    }
  }
}

function recordRock(rock) {
  if (!seenRocks.has(rock.id)) {
    seenRocks.add(rock.id);
    save.set('rocks', [...seenRocks]);
    if (seenRocks.size === ROCKS.length) {
      sound.win();
      toast('All 18 volcanic rocks examined! Complete Rock Cabinet!', 5000);
    }
  }
}

function inspectRock(rock) {
  recordRock(rock);
  sfx('open');
  const readText = `${rock.name}. ${rock.fact} Found at: ${rock.where}.`;
  modal(
    rock.name,
    h('div', { class: 'vl-rock-detail' },
      h('div', { class: 'vl-rock-hero' },
        h('div', { svg: rockSvg(rock) }),
        h('div', {},
          h('span', { class: 'vl-tag', style: 'background:#d94e2a;color:#fff;margin-bottom:6px' }, rock.cat),
          h('p', { style: 'margin:0' }, rock.fact),
        ),
      ),
      h('div', { class: 'vl-rock-stats' },
        h('div', { class: 'vl-rock-stat' }, h('b', 'Where it forms'), rock.where),
        h('div', { class: 'vl-rock-stat' }, h('b', 'Hardness'), rock.hardness),
        h('div', { class: 'vl-rock-stat' }, h('b', 'Float test'), rock.floats),
        h('div', { class: 'vl-rock-stat' }, h('b', 'Cabinet'), `${seenRocks.size} of ${ROCKS.length} examined`),
      ),
      h('div', { class: 'row' },
        sayButton(() => readText),
        h('span', { style: 'font-size:.92rem;color:#5a4a6e' }, 'Tap to hear the rock fact!'),
      ),
    ),
  );
  updateProgressPill();
  if (state.tab === 'cabinet') renderCabinet();
}

function triggerEruption() {
  const type = activeType();
  state.erupting = true;
  state.eruptTime = 0;
  state.droppedRock = null;
  particles = [];
  pillows = [];
  lavaFlows = [];
  recordType(type);

  if (type.id === 'pillow') {
    sfx('bubbles', { vol: 0.7 });
    sfx('splash', { vol: 0.45 });
  } else if (type.id === 'strato') {
    sfx('explode-soft', { vol: 0.85, rate: 0.75 });
    sfx('whoosh', { vol: 0.6, rate: 0.8 });
    fx.shake(10);
  } else if (type.id === 'cinder') {
    sfx('explode-soft', { vol: 0.65, rate: 1.05 });
    sfx('pop', { vol: 0.5 });
    fx.shake(6);
  } else if (type.id === 'dome') {
    sfx('dig', { vol: 0.55, rate: 0.7 });
    sfx('whoosh', { vol: 0.35, rate: 0.9 });
    fx.shake(3);
  } else {
    sfx('whoosh', { vol: 0.55, rate: 0.9 });
    sfx('bubbles', { vol: 0.55, rate: 0.8 });
    fx.shake(4);
  }
  updateUI();
}

function calmVolcano() {
  state.erupting = false;
  state.eruptTime = 0;
  particles = [];
  lavaFlows = [];
  sfx('click-switch');
  updateUI();
}

// ---------- Canvas Cross-Section Drawing
function volcanoGeometry(w, h, shape) {
  const groundY = h * 0.66;
  const cx = w * 0.5;
  if (shape === 'shield') {
    return { cx, groundY, peakY: h * 0.43, baseHalf: w * 0.44, ventHalf: 14 };
  }
  if (shape === 'strato') {
    return { cx, groundY, peakY: h * 0.24, baseHalf: w * 0.34, ventHalf: 13 };
  }
  if (shape === 'cinder') {
    return { cx, groundY, peakY: h * 0.34, baseHalf: w * 0.25, ventHalf: 16 };
  }
  if (shape === 'dome') {
    return { cx, groundY, peakY: h * 0.36, baseHalf: w * 0.26, ventHalf: 18 };
  }
  // pillow ridge
  return { cx, groundY: h * 0.68, peakY: h * 0.54, baseHalf: w * 0.32, ventHalf: 15 };
}

function spawnEruptionParticles(w, h, dt, type, g) {
  const rate = calm ? 0.35 : 1;
  if (type.id === 'pillow') {
    if (Math.random() < dt * 16 * rate) {
      particles.push({
        kind: 'bubble',
        x: g.cx + rnd(-22, 22),
        y: g.peakY - 4,
        vx: rnd(-14, 14),
        vy: -rnd(35, 85),
        r: rnd(3, 8),
        life: 2.2,
        maxLife: 2.2,
      });
    }
    if (pillows.length < 18 && Math.random() < dt * 4.5) {
      const side = Math.random() < 0.5 ? -1 : 1;
      const idx = pillows.length;
      pillows.push({
        x: g.cx + side * (12 + (idx % 5) * 14 + rnd(-4, 4)),
        y: g.peakY + 12 + Math.floor(idx / 4) * 11,
        rx: rnd(12, 18),
        ry: rnd(8, 12),
        heat: 1,
      });
    }
    return;
  }

  if (type.id === 'shield') {
    if (Math.random() < dt * 32 * rate) {
      particles.push({
        kind: 'lava',
        x: g.cx + rnd(-9, 9),
        y: g.peakY,
        vx: rnd(-65, 65),
        vy: -rnd(80, 145),
        r: rnd(3.5, 7),
        life: 1.4,
        maxLife: 1.4,
      });
    }
    if (lavaFlows.length < 2) {
      lavaFlows.push({ dir: -1, prog: 0 }, { dir: 1, prog: 0 });
    }
    for (const f of lavaFlows) f.prog = Math.min(1, f.prog + dt * 0.28);
    return;
  }

  if (type.id === 'cinder') {
    if (Math.random() < dt * 42 * rate) {
      particles.push({
        kind: 'cinder',
        x: g.cx + rnd(-10, 10),
        y: g.peakY,
        vx: rnd(-115, 115),
        vy: -rnd(130, 220),
        r: rnd(3, 6.5),
        life: 1.7,
        maxLife: 1.7,
      });
    }
    return;
  }

  if (type.id === 'dome') {
    if (Math.random() < dt * 10 * rate) {
      particles.push({
        kind: 'steam',
        x: g.cx + rnd(-26, 26),
        y: g.peakY + rnd(-6, 12),
        vx: rnd(-16, 16),
        vy: -rnd(26, 54),
        r: rnd(9, 18),
        life: 1.9,
        maxLife: 1.9,
      });
    }
    return;
  }

  // strato: ash plume + lava bombs + pyroclastic flow
  if (Math.random() < dt * 28 * rate) {
    particles.push({
      kind: 'ash',
      x: g.cx + rnd(-12, 12),
      y: g.peakY - 4,
      vx: rnd(-40, 40),
      vy: -rnd(90, 165),
      r: rnd(12, 26),
      life: 2.3,
      maxLife: 2.3,
    });
  }
  if (Math.random() < dt * 22 * rate) {
    particles.push({
      kind: 'lava',
      x: g.cx + rnd(-8, 8),
      y: g.peakY,
      vx: rnd(-110, 110),
      vy: -rnd(120, 210),
      r: rnd(3, 6),
      life: 1.5,
      maxLife: 1.5,
    });
  }
  if (state.eruptTime > 0.8 && Math.random() < dt * 12 * rate) {
    const side = Math.random() < 0.5 ? -1 : 1;
    particles.push({
      kind: 'pyro',
      x: g.cx + side * 14,
      y: g.peakY + 12,
      vx: side * rnd(45, 90),
      vy: rnd(30, 62),
      r: rnd(10, 18),
      life: 1.5,
      maxLife: 1.5,
    });
  }
}

function drawScene(c, w, h, dt) {
  t += dt;
  const type = activeType();
  const g = volcanoGeometry(w, h, type.shape);

  // Target pressure readout
  const targetP = state.erupting ? Math.max(0.25, 1 - state.eruptTime / 8) : (0.18 + state.gas * 0.28 + state.silica * 0.14);
  state.pressure += (targetP - state.pressure) * Math.min(1, dt * 4);
  state.chamberPulse = Math.sin(t * (2.5 + state.gas * 2.2)) * (calm ? 1.5 : 5);

  if (state.erupting) {
    state.eruptTime += dt;
    if (state.eruptTime < 5.6) {
      spawnEruptionParticles(w, h, dt, type, g);
    } else if (!state.droppedRock) {
      const rockId = pick(type.rocks);
      state.droppedRock = ROCKS.find((r) => r.id === rockId) || ROCKS[0];
      sfx('sparkle', { vol: 0.65 });
      fx.burst(g.cx, g.peakY, { n: 22, colours: ['#ffd56b', '#ff8533', '#fff'] });
      updateDropBanner();
    }
    if (state.eruptTime > 7.5) {
      state.erupting = false;
      updateUI();
    }
  } else if (Math.random() < dt * (calm ? 1.2 : 3.5)) {
    // Gentle ambient vent steam or bubbles
    particles.push({
      kind: type.id === 'pillow' ? 'bubble' : 'steam',
      x: g.cx + rnd(-10, 10),
      y: g.peakY - 4,
      vx: rnd(-10, 10),
      vy: -rnd(18, 36),
      r: type.id === 'pillow' ? rnd(2.5, 5) : rnd(6, 12),
      life: 1.7,
      maxLife: 1.7,
    });
  }

  for (const p of pillows) p.heat = Math.max(0.15, p.heat - dt * 0.14);

  c.clearRect(0, 0, w, h);
  fx.before(c);

  // 1. Sky or Deep Ocean background
  const sky = c.createLinearGradient(0, 0, 0, g.groundY);
  if (state.crust === 'ridge') {
    sky.addColorStop(0, '#0a3154');
    sky.addColorStop(0.55, '#0b4a73');
    sky.addColorStop(1, '#08263f');
  } else if (state.crust === 'hotspot') {
    sky.addColorStop(0, '#1c4f8a');
    sky.addColorStop(0.7, '#589ad6');
    sky.addColorStop(1, '#ffc987');
  } else {
    sky.addColorStop(0, '#2a2252');
    sky.addColorStop(0.6, '#693c66');
    sky.addColorStop(1, '#cf6f61');
  }
  c.fillStyle = sky;
  c.fillRect(0, 0, w, g.groundY + 6);

  // Water surface waves for ridge or hotspot ocean flanks
  if (state.crust === 'ridge') {
    c.strokeStyle = '#7ad6ff38';
    c.lineWidth = 2;
    for (let row = 0; row < 4; row++) {
      const yy = 28 + row * 48;
      c.beginPath();
      for (let x = 0; x <= w; x += 24) {
        const y = yy + Math.sin(x * 0.03 + t * 1.4 + row) * 4;
        if (x === 0) c.moveTo(x, y); else c.lineTo(x, y);
      }
      c.stroke();
    }
  } else if (state.crust === 'hotspot') {
    c.fillStyle = '#1f7fb8';
    c.fillRect(0, g.groundY - 22, w, 26);
    c.strokeStyle = '#b4eeff70';
    c.lineWidth = 2;
    c.beginPath();
    for (let x = 0; x <= w; x += 18) {
      const y = g.groundY - 20 + Math.sin(x * 0.05 + t * 2) * 2.5;
      if (x === 0) c.moveTo(x, y); else c.lineTo(x, y);
    }
    c.stroke();
  }

  // 2. Earth Crust Layers (Cross-section)
  const crustH = h - g.groundY;
  c.fillStyle = '#4a3536';
  c.fillRect(0, g.groundY, w, crustH * 0.34);
  c.fillStyle = '#382529';
  c.fillRect(0, g.groundY + crustH * 0.34, w, crustH * 0.34);
  c.fillStyle = '#5c231c';
  c.fillRect(0, g.groundY + crustH * 0.68, w, crustH * 0.35);

  // Plate tectonic arrows in crust
  c.save();
  c.strokeStyle = '#ffd56b99';
  c.fillStyle = '#ffd56b99';
  c.lineWidth = 2.5;
  const drawArrow = (x1, y1, x2, y2) => {
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
    const ang = Math.atan2(y2 - y1, x2 - x1);
    c.beginPath();
    c.moveTo(x2, y2);
    c.lineTo(x2 - Math.cos(ang - 0.5) * 8, y2 - Math.sin(ang - 0.5) * 8);
    c.lineTo(x2 - Math.cos(ang + 0.5) * 8, y2 - Math.sin(ang + 0.5) * 8);
    c.closePath();
    c.fill();
  };
  const ay = g.groundY + crustH * 0.22;
  if (state.crust === 'ridge') {
    drawArrow(g.cx - 56, ay, g.cx - 104, ay);
    drawArrow(g.cx + 56, ay, g.cx + 104, ay);
  } else if (state.crust === 'ring') {
    drawArrow(26, ay - 4, g.cx - 72, ay + 18);
    drawArrow(w - 26, ay, g.cx + 76, ay);
  } else {
    drawArrow(g.cx, h - 10, g.cx, g.groundY + crustH * 0.56);
  }
  c.restore();

  // 3. Volcano Mountain Profile
  c.save();
  c.beginPath();
  if (type.shape === 'shield') {
    c.moveTo(g.cx - g.baseHalf, g.groundY + 2);
    c.quadraticCurveTo(g.cx - g.baseHalf * 0.48, g.peakY + 6, g.cx - g.ventHalf, g.peakY);
    c.lineTo(g.cx + g.ventHalf, g.peakY);
    c.quadraticCurveTo(g.cx + g.baseHalf * 0.48, g.peakY + 6, g.cx + g.baseHalf, g.groundY + 2);
  } else if (type.shape === 'strato') {
    c.moveTo(g.cx - g.baseHalf, g.groundY + 2);
    c.quadraticCurveTo(g.cx - g.baseHalf * 0.32, g.groundY - (g.groundY - g.peakY) * 0.35, g.cx - g.ventHalf, g.peakY);
    c.lineTo(g.cx + g.ventHalf, g.peakY);
    c.quadraticCurveTo(g.cx + g.baseHalf * 0.32, g.groundY - (g.groundY - g.peakY) * 0.35, g.cx + g.baseHalf, g.groundY + 2);
  } else if (type.shape === 'cinder') {
    c.moveTo(g.cx - g.baseHalf, g.groundY + 2);
    c.lineTo(g.cx - g.ventHalf, g.peakY);
    c.lineTo(g.cx + g.ventHalf, g.peakY);
    c.lineTo(g.cx + g.baseHalf, g.groundY + 2);
  } else if (type.shape === 'dome') {
    const swell = state.erupting ? Math.min(20, state.eruptTime * 5) : 0;
    c.moveTo(g.cx - g.baseHalf, g.groundY + 2);
    c.bezierCurveTo(g.cx - g.baseHalf * 0.9, g.peakY - swell, g.cx + g.baseHalf * 0.9, g.peakY - swell, g.cx + g.baseHalf, g.groundY + 2);
  } else {
    // underwater ridge
    c.moveTo(g.cx - g.baseHalf, g.groundY + 2);
    c.lineTo(g.cx - 48, g.peakY);
    c.lineTo(g.cx - g.ventHalf, g.peakY + 12);
    c.lineTo(g.cx + g.ventHalf, g.peakY + 12);
    c.lineTo(g.cx + 48, g.peakY);
    c.lineTo(g.cx + g.baseHalf, g.groundY + 2);
  }
  c.closePath();
  const bodyGrad = c.createLinearGradient(0, g.peakY, 0, g.groundY);
  if (type.shape === 'cinder') {
    bodyGrad.addColorStop(0, '#5a312c'); bodyGrad.addColorStop(1, '#3b2121');
  } else if (type.shape === 'dome') {
    bodyGrad.addColorStop(0, '#785866'); bodyGrad.addColorStop(1, '#4a3542');
  } else if (type.shape === 'pillow') {
    bodyGrad.addColorStop(0, '#3a4654'); bodyGrad.addColorStop(1, '#232c38');
  } else {
    bodyGrad.addColorStop(0, '#624b57'); bodyGrad.addColorStop(1, '#3b2c38');
  }
  c.fillStyle = bodyGrad;
  c.fill();

  // Internal strata stripes for stratovolcano
  if (type.shape === 'strato') {
    c.save();
    c.clip();
    c.strokeStyle = '#d4c3c944';
    c.lineWidth = 7;
    for (let i = 1; i <= 4; i++) {
      const yy = g.peakY + (g.groundY - g.peakY) * (i / 5);
      c.beginPath();
      c.moveTo(g.cx - g.baseHalf, yy + 32);
      c.lineTo(g.cx, yy - 16);
      c.lineTo(g.cx + g.baseHalf, yy + 32);
      c.stroke();
    }
    // Snow cap when calm
    if (!state.erupting) {
      c.fillStyle = '#fff6f0cc';
      c.beginPath();
      c.moveTo(g.cx - 44, g.peakY + 46);
      c.lineTo(g.cx - g.ventHalf, g.peakY);
      c.lineTo(g.cx + g.ventHalf, g.peakY);
      c.lineTo(g.cx + 44, g.peakY + 46);
      c.quadraticCurveTo(g.cx + 18, g.peakY + 34, g.cx, g.peakY + 48);
      c.quadraticCurveTo(g.cx - 18, g.peakY + 34, g.cx - 44, g.peakY + 46);
      c.fill();
    }
    c.restore();
  }
  c.restore();

  // Glowing cracks on lava dome
  if (type.shape === 'dome') {
    const glow = state.erupting ? 0.95 : 0.45 + Math.sin(t * 3) * 0.15;
    c.strokeStyle = `rgba(255,140,40,${glow})`;
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(g.cx - 28, g.peakY + 30); c.lineTo(g.cx - 10, g.peakY + 12); c.lineTo(g.cx + 14, g.peakY + 26);
    c.moveTo(g.cx + 4, g.peakY + 18); c.lineTo(g.cx + 28, g.peakY + 44);
    c.stroke();
  }

  // 4. Magma Chamber & Central Conduit (cross-section)
  const chamberY = g.groundY + crustH * 0.66;
  const chamberRx = 54 + state.pressure * 26 + state.chamberPulse;
  const chamberRy = 22 + state.pressure * 10 + state.chamberPulse * 0.4;
  const magmaGrad = c.createRadialGradient(g.cx, chamberY, 6, g.cx, chamberY, chamberRx);
  magmaGrad.addColorStop(0, '#fff4a3');
  magmaGrad.addColorStop(0.45, '#ff8d24');
  magmaGrad.addColorStop(1, '#cc2219');

  // Conduit tube
  const conduitW = (state.erupting ? 15 : 10) + state.silica * 2;
  const topMagmaY = state.erupting ? g.peakY + 2 : g.peakY + (g.groundY - g.peakY) * (0.58 - state.pressure * 0.45);
  c.fillStyle = '#26141a';
  c.fillRect(g.cx - conduitW * 0.65, g.peakY + 2, conduitW * 1.3, chamberY - g.peakY);
  const condGrad = c.createLinearGradient(0, topMagmaY, 0, chamberY);
  condGrad.addColorStop(0, '#ffe86b');
  condGrad.addColorStop(0.5, '#ff6d1f');
  condGrad.addColorStop(1, '#d92818');
  c.fillStyle = condGrad;
  c.fillRect(g.cx - conduitW * 0.5, topMagmaY, conduitW, chamberY - topMagmaY);

  // Magma Chamber blob
  c.fillStyle = magmaGrad;
  c.beginPath();
  c.ellipse(g.cx, chamberY, chamberRx, chamberRy, 0, 0, Math.PI * 2);
  c.fill();

  // Gas bubbles inside magma chamber
  const bubbleCount = 3 + state.gas * 6;
  c.fillStyle = '#fff5b8bb';
  for (let i = 0; i < bubbleCount; i++) {
    const bx = g.cx + Math.sin(i * 2.1 + t) * (chamberRx * 0.6);
    const by = chamberY - ((t * (18 + state.gas * 14) + i * 19) % (chamberRy * 1.5)) + chamberRy * 0.5;
    c.beginPath();
    c.arc(bx, by, 2.2 + (i % 3), 0, Math.PI * 2);
    c.fill();
  }

  // Shield lava flows down flanks
  if (type.shape === 'shield' && lavaFlows.length) {
    c.strokeStyle = '#ff7b24';
    c.lineWidth = 6;
    c.lineCap = 'round';
    for (const f of lavaFlows) {
      const endX = g.cx + f.dir * (g.ventHalf + (g.baseHalf - g.ventHalf) * f.prog * 0.85);
      const endY = g.peakY + (g.groundY - g.peakY) * f.prog * 0.85;
      c.beginPath();
      c.moveTo(g.cx + f.dir * g.ventHalf, g.peakY + 2);
      c.quadraticCurveTo(g.cx + f.dir * g.baseHalf * 0.35, g.peakY + 18, endX, endY);
      c.stroke();
    }
  }

  // Underwater pillow lava bulbs
  if (type.shape === 'pillow') {
    for (const p of pillows) {
      c.fillStyle = '#252830';
      c.beginPath();
      c.ellipse(p.x, p.y, p.rx, p.ry, 0, 0, Math.PI * 2);
      c.fill();
      c.strokeStyle = `rgba(255,130,40,${p.heat})`;
      c.lineWidth = 2.5;
      c.stroke();
    }
  }

  // 5. Update & draw eruption particles
  particles = particles.filter((p) => {
    p.life -= dt;
    if (p.life <= 0) return false;
    const k = p.life / p.maxLife;
    if (p.kind === 'lava' || p.kind === 'cinder') {
      p.vy += 260 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      c.fillStyle = p.kind === 'cinder' ? (k > 0.5 ? '#ff942e' : '#6e2e26') : (k > 0.5 ? '#ffe76b' : '#ff4d1f');
      c.beginPath(); c.arc(p.x, p.y, p.r, 0, Math.PI * 2); c.fill();
    } else if (p.kind === 'ash' || p.kind === 'pyro' || p.kind === 'steam') {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.r += dt * (p.kind === 'ash' ? 16 : 9);
      c.fillStyle = p.kind === 'steam'
        ? `rgba(240,245,255,${k * 0.45})`
        : p.kind === 'pyro'
          ? `rgba(180,105,85,${k * 0.72})`
          : `rgba(88,78,86,${k * 0.75})`;
      c.beginPath(); c.arc(p.x, p.y, p.r, 0, Math.PI * 2); c.fill();
    } else if (p.kind === 'bubble') {
      p.x += (p.vx + Math.sin(t * 5 + p.y * 0.05) * 14) * dt;
      p.y += p.vy * dt;
      c.strokeStyle = `rgba(190,240,255,${k * 0.85})`;
      c.lineWidth = 1.6;
      c.beginPath(); c.arc(p.x, p.y, p.r, 0, Math.PI * 2); c.stroke();
    }
    return p.y < g.groundY + 12;
  });

  // Labels on cross-section
  c.fillStyle = '#fff7eebb';
  c.font = '700 12px "Andika", sans-serif';
  c.textAlign = 'center';
  c.fillText('Magma Chamber', g.cx, Math.min(h - 8, chamberY + 4));

  fx.draw(c, dt);
  fx.after(c);

  // Sync pressure bar
  const bar = $('.vl-meter i');
  if (bar) bar.style.width = `${Math.round(clamp(state.pressure, 0.08, 1) * 100)}%`;
}

// ---------- UI Building
const main = $('#main');
const progressPill = h('div', { class: 'vl-pill' });
const viewHost = h('div');

function updateProgressPill() {
  progressPill.textContent = `Volcanoes: ${seenTypes.size}/${VOLCANO_TYPES.length}  •  Rocks: ${seenRocks.size}/${ROCKS.length}`;
}

const builderRefs = {};

function updateDropBanner() {
  if (!builderRefs.drop) return;
  if (state.droppedRock) {
    const r = state.droppedRock;
    builderRefs.drop.replaceChildren(
      button(`New specimen formed: ${r.name} — Inspect!`, () => inspectRock(r), {
        class: 'btn',
        style: 'background:#ffcf4a;color:#24142e',
      }),
    );
  } else {
    builderRefs.drop.replaceChildren();
  }
}

function updateUI() {
  updateProgressPill();
  if (state.tab !== 'builder') return;
  const type = activeType();
  builderRefs.typeName.textContent = type.name;
  builderRefs.typeTag.textContent = type.tagline;
  builderRefs.eruptBtn.textContent = state.erupting ? 'Erupting...' : `Erupt ${type.name}!`;
  builderRefs.eruptBtn.disabled = state.erupting;
  builderRefs.calmBtn.hidden = !state.erupting;

  // Update segment active states
  for (const btn of builderRefs.silicaBtns) btn.setAttribute('aria-pressed', String(Number(btn.dataset.v) === state.silica));
  for (const btn of builderRefs.gasBtns) btn.setAttribute('aria-pressed', String(Number(btn.dataset.v) === state.gas));
  for (const btn of builderRefs.crustBtns) btn.setAttribute('aria-pressed', String(btn.dataset.v === state.crust));
  for (const btn of builderRefs.presetBtns) btn.classList.toggle('seen', seenTypes.has(btn.dataset.id));

  // Science card
  builderRefs.sciTitle.textContent = `${type.name} — ${type.style}`;
  builderRefs.sciWhy.textContent = type.why;
  builderRefs.sciExample.textContent = type.example;
  builderRefs.sciTemp.textContent = type.temp;
  builderRefs.sciRocks.textContent = type.rocks.map((id) => ROCKS.find((r) => r.id === id)?.name).filter(Boolean).join(', ');
  updateDropBanner();
}

function renderBuilder() {
  const seg = (items, onPick) => items.map(([v, label]) => {
    const b = h('button', {
      type: 'button',
      'data-v': String(v),
      onclick: () => { sfx('tap'); onPick(v); },
    }, label);
    return b;
  });

  builderRefs.silicaBtns = seg([[0, 'Runny'], [1, 'Sticky'], [2, 'Gooey']], (v) => { state.silica = v; state.droppedRock = null; updateUI(); });
  builderRefs.gasBtns = seg([[0, 'Low'], [1, 'Bubbly'], [2, 'High']], (v) => { state.gas = v; state.droppedRock = null; updateUI(); });
  builderRefs.crustBtns = seg([['hotspot', 'Hotspot Island'], ['ring', 'Ring of Fire'], ['ridge', 'Ocean Ridge']], (v) => { state.crust = v; state.droppedRock = null; updateUI(); });
  builderRefs.presetBtns = VOLCANO_TYPES.map((vt) => h('button', {
    type: 'button',
    class: 'vl-preset',
    'data-id': vt.id,
    onclick: () => {
      sfx('click-switch');
      state.silica = vt.match.silica;
      state.gas = vt.match.gas;
      state.crust = vt.match.crust;
      state.droppedRock = null;
      pillows = [];
      lavaFlows = [];
      updateUI();
    },
  }, vt.name));

  builderRefs.typeName = h('b');
  builderRefs.typeTag = h('small');
  builderRefs.drop = h('div', { class: 'vl-drop' });
  builderRefs.eruptBtn = button('Erupt!', triggerEruption, { class: 'btn big', style: 'width:100%' });
  builderRefs.calmBtn = button('Cool Down', calmVolcano, { class: 'btn soft', style: 'width:100%' });
  builderRefs.sciTitle = h('h3');
  builderRefs.sciWhy = h('p');
  builderRefs.sciExample = h('span');
  builderRefs.sciTemp = h('span');
  builderRefs.sciRocks = h('span');

  const stageWrap = h('div', { class: 'vl-stage' });
  const stageCard = h('div', { class: 'vl-stage-card' },
    stageWrap,
    h('div', { class: 'vl-badge' },
      h('div', { class: 'vl-type-chip' }, builderRefs.typeName, builderRefs.typeTag),
      h('div', { class: 'vl-pressure' }, h('span', 'Pressure'), h('div', { class: 'vl-meter' }, h('i'))),
    ),
    builderRefs.drop,
  );

  const panel = h('div', { class: 'vl-panel' },
    h('div', { class: 'vl-control' },
      h('div', { class: 'vl-control-head' }, h('strong', '1. Magma Silica'), h('span', 'How sticky?')),
      h('div', { class: 'vl-seg' }, builderRefs.silicaBtns),
    ),
    h('div', { class: 'vl-control' },
      h('div', { class: 'vl-control-head' }, h('strong', '2. Trapped Gas'), h('span', 'How fizzy?')),
      h('div', { class: 'vl-seg' }, builderRefs.gasBtns),
    ),
    h('div', { class: 'vl-control' },
      h('div', { class: 'vl-control-head' }, h('strong', '3. Crust Location'), h('span', 'Where on Earth?')),
      h('div', { class: 'vl-seg' }, builderRefs.crustBtns),
    ),
    builderRefs.eruptBtn,
    builderRefs.calmBtn,
    h('div', {},
      h('div', { style: 'font:700 .86rem/1.2 var(--plain);color:#e4d3f2;margin-bottom:6px' }, 'Try all 5 real volcano types:'),
      h('div', { class: 'vl-presets' }, builderRefs.presetBtns),
    ),
  );

  const science = h('div', { class: 'vl-science' },
    h('div', { class: 'vl-science-top' },
      builderRefs.sciTitle,
      sayButton(() => `${activeType().name}. ${activeType().why}`),
    ),
    builderRefs.sciWhy,
    h('div', { class: 'vl-facts' },
      h('div', { class: 'vl-fact' }, h('b', 'Real-World Example'), builderRefs.sciExample),
      h('div', { class: 'vl-fact' }, h('b', 'Magma Temperature'), builderRefs.sciTemp),
      h('div', { class: 'vl-fact' }, h('b', 'Rocks Formed Here'), builderRefs.sciRocks),
    ),
  );

  viewHost.replaceChildren(h('div', { class: 'vl-grid' }, stageCard, panel), science);
  if (currentStage) currentStage.running = false;
  currentStage = stage(stageWrap, drawScene);
  updateUI();
}

function renderCabinet() {
  if (currentStage) { currentStage.running = false; currentStage = null; }
  const cats = ['All', 'Lava Rocks', 'Pyroclastic', 'Crystals', 'Deep Magma'];
  const filters = h('div', { class: 'vl-filters' },
    cats.map((cat) => button(cat, () => {
      sfx('tap');
      state.filter = cat;
      renderCabinet();
    }, { class: 'btn soft', 'aria-pressed': String(state.filter === cat) })),
  );
  const shown = state.filter === 'All' ? ROCKS : ROCKS.filter((r) => r.cat === state.filter);
  const grid = h('div', { class: 'vl-cabinet' },
    shown.map((r) => h('button', {
      type: 'button',
      class: `vl-rock ${seenRocks.has(r.id) ? 'seen' : ''}`,
      onclick: () => inspectRock(r),
    },
      h('div', { svg: rockSvg(r) }),
      h('strong', r.name),
      h('span', { class: 'vl-tag' }, seenRocks.has(r.id) ? `✓ ${r.cat}` : r.cat),
      h('small', r.where),
    )),
  );
  viewHost.replaceChildren(
    h('p', { style: 'margin-bottom:12px;color:#ffe6cf' }, 'Tap any specimen in the Rock Cabinet to inspect its crystals, float test, and volcanic story.'),
    filters,
    grid,
  );
}

const tabBuilder = button('Volcano Builder', () => { sfx('page'); state.tab = 'builder'; syncTabs(); renderBuilder(); }, { class: 'btn' });
const tabCabinet = button('Rock Cabinet (18)', () => { sfx('page'); state.tab = 'cabinet'; syncTabs(); renderCabinet(); }, { class: 'btn soft' });

function syncTabs() {
  tabBuilder.setAttribute('aria-pressed', String(state.tab === 'builder'));
  tabCabinet.setAttribute('aria-pressed', String(state.tab === 'cabinet'));
}

main.append(
  h('div', { class: 'wrap' },
    h('div', { class: 'vl-head' },
      h('div', {}, h('h1', 'Volcano Lab')),
      h('div', { class: 'vl-tabs' }, tabBuilder, tabCabinet, progressPill),
    ),
    viewHost,
  ),
);

syncTabs();
renderBuilder();
