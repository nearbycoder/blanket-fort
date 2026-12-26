import { h, $, ready, stage, drag, button, save, sound, toast, sayButton, rnd, pick, clamp, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { EXPERIMENTS, PH_LIQUIDS, DENSITY_LIQUIDS, DENSITY_OBJECTS, CHROMA_MARKERS } from './experiments.js';

await ready;

const completed = new Set(await save.get('done', []));
const testedPh = new Set(await save.get('ph', []));
const fx = sparks();

let activeId = EXPERIMENTS[0].id;
let t = 0;

// Per-experiment interactive simulation state
const sim = {
  rocket: { soda: 2, vinegar: 2, phase: 'ready', fizz: 0, y: 0, vy: 0, maxH: 0, bubbles: [] },
  cabbage: { liquid: PH_LIQUIDS[5], r: 120, g: 94, b: 224, swirl: 0, drops: [] },
  oobleck: { ratio: 0.65, pointer: null, lastSpeed: 0, state: 'Rest', ripples: [], fingerDepth: 0 },
  raisins: { fizzy: true, items: [] },
  milk: { tool: 'dye', color: '#ff477e', blobs: [], ripples: [] },
  crystals: { kind: 'salt', stirred: true, day: 1 },
  density: { poured: ['honey', 'water', 'oil'], objects: [] },
  ink: { preset: 'STAR', strokes: [], drawing: false, lamp: { x: 0.2, y: 0.25 }, heatMap: [] },
  yeast: { temp: 'warm', yeast: true, sugar: 2, running: false, size: 0, foam: 0, bubbles: [] },
  ice: { salted: false, timer: 0, lifted: false, tempPlain: 0, tempSalt: -1 },
  egg: { salt: 0, eggY: 0, crystals: [] },
  chroma: { marker: CHROMA_MARKERS[0], dipped: false, progress: 0 },
};

// Seed initial raisins & milk blobs
function resetRaisins() {
  sim.raisins.items = Array.from({ length: 6 }, (_, i) => ({
    x: 0.34 + (i % 3) * 0.16 + rnd(-0.03, 0.03),
    y: 0.78 + Math.floor(i / 3) * 0.06,
    vy: 0,
    bubbles: 0,
    rot: rnd(-0.5, 0.5),
  }));
}
resetRaisins();

function resetMilk() {
  sim.milk.blobs = [
    { x: 0.42, y: 0.45, vx: 0, vy: 0, r: 22, c: '#ff477e' },
    { x: 0.56, y: 0.44, vx: 0, vy: 0, r: 22, c: '#29b6f6' },
    { x: 0.49, y: 0.56, vx: 0, vy: 0, r: 22, c: '#ffd54f' },
    { x: 0.51, y: 0.38, vx: 0, vy: 0, r: 18, c: '#66bb6a' },
  ];
  sim.milk.ripples = [];
}
resetMilk();

function markDone(id, note) {
  if (completed.has(id)) return;
  completed.add(id);
  save.set('done', [...completed]);
  if (completed.size === EXPERIMENTS.length) {
    sound.win();
    toast('All 12 Kitchen Chemistry experiments completed! Junior Chemist!', 5000);
  } else {
    sfx('star');
    if (note) toast(note, 3400);
  }
  renderPicker();
  updateScore();
}

function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

// ---------- Canvas Rendering for all 12 experiments
function drawExperiment(c, w, h, dt) {
  t += dt;
  c.clearRect(0, 0, w, h);

  // Subtle lab table background
  const bg = c.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#183742');
  bg.addColorStop(0.75, '#122933');
  bg.addColorStop(1, '#2a3d42');
  c.fillStyle = bg;
  c.fillRect(0, 0, w, h);
  // Table surface
  c.fillStyle = '#385258';
  c.fillRect(0, h * 0.82, w, h * 0.18);
  c.fillStyle = '#4e6f75';
  c.fillRect(0, h * 0.82, w, 5);

  if (activeId === 'rocket') drawRocket(c, w, h, dt);
  else if (activeId === 'cabbage') drawCabbage(c, w, h, dt);
  else if (activeId === 'oobleck') drawOobleck(c, w, h, dt);
  else if (activeId === 'raisins') drawRaisins(c, w, h, dt);
  else if (activeId === 'milk') drawMilk(c, w, h, dt);
  else if (activeId === 'crystals') drawCrystals(c, w, h, dt);
  else if (activeId === 'density') drawDensity(c, w, h, dt);
  else if (activeId === 'ink') drawInk(c, w, h, dt);
  else if (activeId === 'yeast') drawYeast(c, w, h, dt);
  else if (activeId === 'ice') drawIce(c, w, h, dt);
  else if (activeId === 'egg') drawEgg(c, w, h, dt);
  else if (activeId === 'chroma') drawChroma(c, w, h, dt);

  fx.draw(c, dt);
}

function drawRocket(c, w, h, dt) {
  const s = sim.rocket;
  const cx = w * 0.5, baseY = h * 0.82;
  const power = Math.min(s.soda, s.vinegar) * 0.8 + (s.soda + s.vinegar) * 0.25;

  if (s.phase === 'fizzing') {
    s.fizz += dt * 1.4;
    if (Math.random() < dt * (calm ? 10 : 35)) {
      s.bubbles.push({ x: cx + rnd(-16, 16), y: baseY - 24, vy: -rnd(40, 110), r: rnd(2.5, 6), l: 0.7 });
    }
    if (s.fizz >= 1.2) {
      s.phase = 'flying';
      s.vy = -(220 + power * 70);
      s.maxH = Math.round(power * 2.4 + 1.5);
      sfx('rocket', { vol: 0.7 });
      sfx('pop', { vol: 0.65 });
      fx.burst(cx, baseY - 12, { n: 26, colours: ['#fff', '#7af0ff', '#ffd56b'] });
      markDone('rocket', `Blastoff! Rocket reached ${s.maxH} metres!`);
      renderControls();
    }
  } else if (s.phase === 'flying') {
    s.vy += 320 * dt;
    s.y += s.vy * dt;
    if (Math.random() < dt * (calm ? 8 : 30)) {
      s.bubbles.push({ x: cx + rnd(-12, 12), y: baseY + s.y - 10, vy: rnd(50, 140), r: rnd(3, 8), l: 0.8 });
    }
    if (s.y > 0) {
      s.y = 0;
      s.vy = 0;
      s.phase = 'landed';
      sfx('land', { vol: 0.5 });
      renderControls();
    }
  }

  // Height ruler lines
  c.strokeStyle = '#ffffff1f';
  c.fillStyle = '#ffffff88';
  c.font = '700 12px "Andika", sans-serif';
  c.textAlign = 'left';
  for (let m = 2; m <= 12; m += 2) {
    const yy = baseY - (m / 12) * (h * 0.68);
    c.beginPath(); c.moveTo(22, yy); c.lineTo(w - 22, yy); c.stroke();
    c.fillText(`${m} m`, 24, yy - 4);
  }

  // Launch pad
  c.fillStyle = '#ffcf4a';
  c.fillRect(cx - 46, baseY - 6, 92, 8);

  // Fizz bubbles
  s.bubbles = s.bubbles.filter((b) => {
    b.l -= dt;
    b.y += b.vy * dt;
    c.fillStyle = `rgba(235,250,255,${clamp(b.l, 0, 1)})`;
    c.beginPath(); c.arc(b.x, b.y, b.r, 0, Math.PI * 2); c.fill();
    return b.l > 0;
  });

  // Bottle Rocket
  const shake = s.phase === 'fizzing' && !calm ? rnd(-3, 3) : 0;
  const ry = baseY - 12 + s.y;
  c.save();
  c.translate(cx + shake, ry);
  // Fins
  c.fillStyle = '#ff595e';
  c.beginPath(); c.moveTo(-24, -18); c.lineTo(-42, 4); c.lineTo(-20, 0); c.fill();
  c.beginPath(); c.moveTo(24, -18); c.lineTo(42, 4); c.lineTo(20, 0); c.fill();
  // Bottle body
  c.fillStyle = '#e8f9ffdd';
  c.strokeStyle = '#fff';
  c.lineWidth = 3;
  c.beginPath();
  c.roundRect(-24, -92, 48, 86, [24, 24, 10, 10]);
  c.fill();
  c.stroke();
  // Vinegar + baking soda inside
  const fillH = Math.min(54, 12 + s.vinegar * 8 + (s.phase === 'fizzing' ? s.fizz * 18 : 0));
  c.fillStyle = '#7de6d0cc';
  c.beginPath(); c.roundRect(-20, -6 - fillH, 40, fillH, 6); c.fill();
  c.fillStyle = '#ffffffdd';
  c.fillRect(-18, -10 - s.soda * 3, 36, s.soda * 3 + 3);
  // Nose cone
  c.fillStyle = '#ff595e';
  c.beginPath(); c.moveTo(-24, -76); c.lineTo(0, -118); c.lineTo(24, -76); c.closePath(); c.fill();
  // Cork
  if (s.phase !== 'flying') {
    c.fillStyle = '#c48d56';
    c.fillRect(-10, -4, 20, 10);
  }
  c.restore();

  if (s.maxH > 0) {
    c.fillStyle = '#ffe57a';
    c.font = '400 22px "Bagel Fat One", sans-serif';
    c.textAlign = 'right';
    c.fillText(`Peak: ${s.maxH} m!`, w - 20, 56);
  }
}

function drawCabbage(c, w, h, dt) {
  const s = sim.cabbage;
  const [tr, tg, tb] = hexToRgb(s.liquid.color);
  s.r += (tr - s.r) * Math.min(1, dt * 4.5);
  s.g += (tg - s.g) * Math.min(1, dt * 4.5);
  s.b += (tb - s.b) * Math.min(1, dt * 4.5);
  s.swirl = Math.max(0, s.swirl - dt * 1.3);

  const cx = w * 0.5, baseY = h * 0.82;
  // Drops falling in
  s.drops = s.drops.filter((d) => {
    d.y += 280 * dt;
    c.fillStyle = d.c;
    c.beginPath(); c.arc(d.x, d.y, 7, 0, Math.PI * 2); c.fill();
    return d.y < baseY - 85;
  });

  // Beaker
  const bw = Math.min(190, w * 0.48), bh = 165;
  const bx = cx - bw / 2, by = baseY - bh;
  // Liquid
  c.save();
  c.beginPath();
  c.roundRect(bx + 6, by + 44, bw - 12, bh - 50, [0, 0, 18, 18]);
  c.clip();
  c.fillStyle = `rgb(${Math.round(s.r)},${Math.round(s.g)},${Math.round(s.b)})`;
  c.fillRect(bx, by + 44, bw, bh);
  // Swirl wave
  c.fillStyle = '#ffffff2e';
  c.beginPath();
  c.moveTo(bx, by + 60);
  for (let x = bx; x <= bx + bw; x += 12) {
    c.lineTo(x, by + 56 + Math.sin(x * 0.06 + t * 5) * (3 + s.swirl * 10));
  }
  c.lineTo(bx + bw, by + 40);
  c.lineTo(bx, by + 40);
  c.fill();
  c.restore();

  // Glass outline & ticks
  c.strokeStyle = '#ffffffcc';
  c.lineWidth = 4;
  c.beginPath();
  c.moveTo(bx - 6, by); c.lineTo(bx, by + 10); c.lineTo(bx, baseY - 18);
  c.quadraticCurveTo(bx, baseY, bx + 18, baseY);
  c.lineTo(bx + bw - 18, baseY);
  c.quadraticCurveTo(bx + bw, baseY, bx + bw, baseY - 18);
  c.lineTo(bx + bw, by + 10); c.lineTo(bx + bw + 6, by);
  c.stroke();

  c.strokeStyle = '#ffffff66';
  c.lineWidth = 2;
  for (let i = 1; i <= 4; i++) {
    const yy = baseY - i * 32;
    c.beginPath(); c.moveTo(bx + 12, yy); c.lineTo(bx + 28, yy); c.stroke();
  }

  // Pipette at top
  c.fillStyle = '#ffd56b';
  c.fillRect(cx - 10, by - 58, 20, 22);
  c.fillStyle = '#e8f9ffcc';
  c.beginPath(); c.moveTo(cx - 7, by - 36); c.lineTo(cx + 7, by - 36); c.lineTo(cx + 2, by - 8); c.lineTo(cx - 2, by - 8); c.closePath(); c.fill();

  // Readout card on canvas
  c.fillStyle = '#fff';
  c.font = '400 24px "Bagel Fat One", sans-serif';
  c.textAlign = 'center';
  c.fillText(`${s.liquid.name} — pH ${s.liquid.ph}`, cx, baseY - 56);
  c.font = '700 15px "Andika", sans-serif';
  c.fillText(s.liquid.kind, cx, baseY - 30);
}

function drawOobleck(c, w, h, dt) {
  const s = sim.oobleck;
  const cx = w * 0.5, cy = h * 0.54;
  const rx = Math.min(w * 0.38, 175), ry = Math.min(h * 0.28, 92);

  // Bowl outer
  c.fillStyle = '#ff8c61';
  c.beginPath(); c.ellipse(cx, cy + 28, rx + 12, ry + 16, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#ffe5d9';
  c.beginPath(); c.ellipse(cx, cy, rx + 8, ry + 6, 0, 0, Math.PI * 2); c.fill();

  // Oobleck surface
  const gooGrad = c.createRadialGradient(cx - 20, cy - 15, 10, cx, cy, rx);
  gooGrad.addColorStop(0, '#fffdf7');
  gooGrad.addColorStop(1, '#dcebf2');
  c.fillStyle = gooGrad;
  c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); c.fill();

  // Ripples / Solid fracture rings
  s.ripples = s.ripples.filter((rp) => {
    rp.life -= dt;
    rp.r += dt * (rp.solid ? 55 : 95);
    const a = clamp(rp.life / rp.max, 0, 1);
    c.strokeStyle = rp.solid ? `rgba(255,107,53,${a})` : `rgba(45,166,138,${a})`;
    c.lineWidth = rp.solid ? 4 : 3;
    c.beginPath();
    if (rp.solid) {
      // Jagged stress lines when solid!
      for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        c.moveTo(rp.x + Math.cos(ang) * (rp.r * 0.4), rp.y + Math.sin(ang) * (rp.r * 0.25));
        c.lineTo(rp.x + Math.cos(ang) * rp.r, rp.y + Math.sin(ang) * (rp.r * 0.6));
      }
    } else {
      c.ellipse(rp.x, rp.y, rp.r, rp.r * 0.55, 0, 0, Math.PI * 2);
    }
    c.stroke();
    return rp.life > 0;
  });

  // Pointer finger indicator
  if (s.pointer) {
    const px = s.pointer.x, py = s.pointer.y;
    const solid = s.state === 'SOLID!';
    s.fingerDepth += ((solid ? 0.15 : 1) - s.fingerDepth) * Math.min(1, dt * 8);
    c.fillStyle = solid ? '#ff6b3555' : '#2da68a44';
    c.beginPath();
    c.ellipse(px, py, 20 + s.fingerDepth * 14, 12 + s.fingerDepth * 8, 0, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#f5c29b';
    c.beginPath(); c.arc(px, py - (solid ? 10 : 2), 14, 0, Math.PI * 2); c.fill();
  }

  c.fillStyle = '#fff';
  c.font = '400 22px "Bagel Fat One", sans-serif';
  c.textAlign = 'center';
  c.fillText(s.state === 'Rest' ? 'Poke FAST or drag SLOWLY in the bowl!' : s.state, cx, h * 0.17);
}

function drawRaisins(c, w, h, dt) {
  const s = sim.raisins;
  const cx = w * 0.5, baseY = h * 0.82;
  const gw = Math.min(190, w * 0.48), gh = 210;
  const gx = cx - gw / 2, gy = baseY - gh;

  // Glass liquid
  c.fillStyle = s.fizzy ? '#a8f0ff44' : '#80c8ff33';
  c.fillRect(gx + 6, gy + 26, gw - 12, gh - 32);

  // Ambient soda fizz
  if (s.fizzy) {
    c.fillStyle = '#ffffff88';
    for (let i = 0; i < 18; i++) {
      const bx = gx + 16 + ((i * 37) % (gw - 32));
      const by = baseY - 12 - ((t * (38 + (i % 4) * 14) + i * 29) % (gh - 42));
      c.beginPath(); c.arc(bx, by, 1.8 + (i % 2), 0, Math.PI * 2); c.fill();
    }
  }

  // Update raisins
  for (const r of s.items) {
    const px = gx + 18 + (r.x - 0.3) * (gw - 36) / 0.42;
    if (s.fizzy) {
      if (r.y > 0.72) r.bubbles = Math.min(7, r.bubbles + dt * (1.2 + Math.random()));
      if (r.bubbles >= 4.5) r.vy -= 0.45 * dt;
      else r.vy += 0.35 * dt;
      if (r.y <= 0.24) {
        if (r.bubbles > 0 && Math.random() < dt * 7) {
          r.bubbles = Math.max(0, r.bubbles - 3);
          sfx('bubble', { vol: 0.14, rate: rnd(1.3, 1.9) });
        }
      }
    } else {
      r.bubbles = Math.max(0, r.bubbles - dt * 3);
      r.vy += 0.5 * dt;
    }
    r.vy = clamp(r.vy, -0.35, 0.35);
    r.y = clamp(r.y + r.vy * dt, 0.22, 0.88);
    if (r.y >= 0.88 || r.y <= 0.22) r.vy *= -0.15;

    const py = gy + 26 + r.y * (gh - 44);
    c.save();
    c.translate(px, py);
    c.rotate(r.rot + Math.sin(t * 2 + px) * 0.15);
    c.fillStyle = '#522c4a';
    c.beginPath(); c.ellipse(0, 0, 12, 8, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#7d4b73'; c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(-6, -2); c.quadraticCurveTo(0, 3, 6, -1); c.stroke();
    // Clinging CO2 bubbles
    c.fillStyle = '#e0fbffdd';
    for (let b = 0; b < Math.floor(r.bubbles); b++) {
      const ang = b * 1.1;
      c.beginPath(); c.arc(Math.cos(ang) * 11, Math.sin(ang) * 7, 2.8, 0, Math.PI * 2); c.fill();
    }
    c.restore();
  }

  // Glass outline
  c.strokeStyle = '#ffffffcc'; c.lineWidth = 4;
  c.strokeRect(gx, gy, gw, gh);
  c.fillStyle = '#fff';
  c.font = '700 15px "Andika", sans-serif';
  c.textAlign = 'center';
  c.fillText(s.fizzy ? 'Fizzy Soda (CO₂ lift!)' : 'Flat Water (no bubbles)', cx, gy - 12);
}

function drawMilk(c, w, h, dt) {
  const s = sim.milk;
  const cx = w * 0.5, cy = h * 0.52;
  const R = Math.min(w * 0.36, h * 0.38, 145);

  // Plate
  c.fillStyle = '#92b4bd';
  c.beginPath(); c.arc(cx, cy + 5, R + 12, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#fffdf9';
  c.beginPath(); c.arc(cx, cy, R, 0, Math.PI * 2); c.fill();

  c.save();
  c.beginPath(); c.arc(cx, cy, R - 2, 0, Math.PI * 2); c.clip();

  for (const b of s.blobs) {
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    b.vx *= Math.exp(-dt * 2.2);
    b.vy *= Math.exp(-dt * 2.2);
    const px = cx + (b.x - 0.5) * R * 2;
    const py = cy + (b.y - 0.5) * R * 2;
    const grad = c.createRadialGradient(px, py, 2, px, py, b.r * 1.45);
    grad.addColorStop(0, b.c);
    grad.addColorStop(0.7, b.c + 'aa');
    grad.addColorStop(1, b.c + '00');
    c.fillStyle = grad;
    c.beginPath(); c.arc(px, py, b.r * 1.45, 0, Math.PI * 2); c.fill();
  }

  s.ripples = s.ripples.filter((rp) => {
    rp.life -= dt;
    rp.r += dt * 160;
    c.strokeStyle = `rgba(255,255,255,${clamp(rp.life, 0, 1) * 0.8})`;
    c.lineWidth = 3;
    c.beginPath(); c.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2); c.stroke();
    return rp.life > 0;
  });
  c.restore();

  c.fillStyle = '#fff';
  c.font = '700 14px "Andika", sans-serif';
  c.textAlign = 'center';
  c.fillText(s.tool === 'soap' ? 'Tap anywhere on the milk with your soapy swab!' : 'Tap the milk to drop food dye!', cx, h * 0.93);
}

function drawCrystals(c, w, h, dt) {
  const s = sim.crystals;
  const cx = w * 0.5, baseY = h * 0.82;
  const jw = 170, jh = 195;
  const jx = cx - jw / 2, jy = baseY - jh;

  // Jar liquid
  c.fillStyle = s.kind === 'salt' ? '#c8f0ff55' : '#ffdf9e55';
  c.fillRect(jx + 6, jy + 34, jw - 12, jh - 40);

  // Pencil across top & hanging string
  c.fillStyle = '#f3ae22';
  c.fillRect(jx - 26, jy - 8, jw + 52, 10);
  c.strokeStyle = '#fff7e8';
  c.lineWidth = 3;
  c.beginPath(); c.moveTo(cx, jy + 2); c.lineTo(cx, baseY - 26); c.stroke();

  // Grow crystals along string according to day (0..7)
  const count = s.day * 5;
  for (let i = 0; i < count; i++) {
    const yy = jy + 52 + ((i * 23) % (jh - 90));
    const side = i % 2 === 0 ? -1 : 1;
    const dist = 4 + (i % 4) * (s.day * 1.1);
    const sz = 4 + Math.min(12, s.day * 1.45) + (i % 3) * 1.5;
    c.save();
    c.translate(cx + side * dist, yy);
    if (s.kind === 'salt') {
      // Cubic halite crystals!
      c.fillStyle = '#ffffffdd';
      c.strokeStyle = '#9ed5eb';
      c.lineWidth = 1.5;
      c.fillRect(-sz / 2, -sz / 2, sz, sz);
      c.strokeRect(-sz / 2, -sz / 2, sz, sz);
    } else {
      // Angled monoclinic sugar prisms!
      c.rotate(side * 0.45 + (i % 5) * 0.2);
      c.fillStyle = '#ffe9b8dd';
      c.strokeStyle = '#e69f2e';
      c.lineWidth = 1.5;
      c.beginPath();
      c.moveTo(0, -sz * 0.8); c.lineTo(sz * 0.65, 0); c.lineTo(0, sz * 0.8); c.lineTo(-sz * 0.65, 0);
      c.closePath(); c.fill(); c.stroke();
    }
    c.restore();
  }

  // Jar outline
  c.strokeStyle = '#ffffffcc'; c.lineWidth = 4;
  c.beginPath(); c.roundRect(jx, jy, jw, jh, [10, 10, 22, 22]); c.stroke();

  c.fillStyle = '#ffe57a';
  c.font = '400 22px "Bagel Fat One", sans-serif';
  c.textAlign = 'center';
  c.fillText(`Day ${s.day} — ${s.kind === 'salt' ? 'Cubic Salt Crystals' : 'Glassy Sugar Prisms'}`, cx, jy - 22);
}

function drawDensity(c, w, h, dt) {
  const s = sim.density;
  const cx = w * 0.5, baseY = h * 0.82;
  const cw = Math.min(180, w * 0.46), ch = 220;
  const cx0 = cx - cw / 2, cy0 = baseY - ch;

  // Sort poured liquids heaviest-at-bottom
  const layers = s.poured
    .map((id) => DENSITY_LIQUIDS.find((l) => l.id === id))
    .filter(Boolean)
    .sort((a, b) => b.density - a.density);

  const layerH = layers.length ? Math.min(34, (ch - 22) / layers.length) : 0;
  layers.forEach((liq, idx) => {
    const yy = baseY - 6 - (idx + 1) * layerH;
    c.fillStyle = liq.color;
    c.fillRect(cx0 + 5, yy, cw - 10, layerH);
    c.fillStyle = '#ffffffdd';
    c.font = '700 12px "Andika", sans-serif';
    c.textAlign = 'right';
    c.fillText(`${liq.name} (${liq.density})`, cx0 - 10, yy + layerH * 0.65);
  });

  // Floating/sinking test objects
  for (const o of s.objects) {
    // Find resting Y based on density vs layers
    let targetY = baseY - 16;
    if (layers.length) {
      let layerIdx = 0;
      for (let i = 0; i < layers.length; i++) {
        if (o.obj.density <= layers[i].density) layerIdx = i + 1;
      }
      targetY = baseY - 6 - layerIdx * layerH;
      if (layerIdx === 0) targetY = baseY - 16;
    }
    o.y += (targetY - o.y) * Math.min(1, dt * 4);
    const ox = cx + o.offsetX;
    c.fillStyle = o.obj.color;
    c.strokeStyle = '#173634';
    c.lineWidth = 2;
    c.beginPath();
    if (o.obj.id === 'cork') c.roundRect(ox - 12, o.y - 9, 24, 16, 4);
    else c.arc(ox, o.y, o.obj.id === 'coin' ? 9 : 11, 0, Math.PI * 2);
    c.fill(); c.stroke();
    c.fillStyle = '#fff';
    c.font = '700 11px "Andika", sans-serif';
    c.textAlign = 'left';
    c.fillText(o.obj.name, cx0 + cw + 10, o.y + 4);
  }

  // Tall cylinder outline
  c.strokeStyle = '#ffffffcc'; c.lineWidth = 4;
  c.beginPath(); c.roundRect(cx0, cy0, cw, ch, [6, 6, 16, 16]); c.stroke();
}

function drawInk(c, w, h, dt) {
  const s = sim.ink;
  const pw = Math.min(w * 0.78, 340), ph = Math.min(h * 0.68, 230);
  const px = (w - pw) / 2, py = (h - ph) / 2 - 8;

  // Parchment sheet
  c.fillStyle = '#faf3e0';
  c.shadowColor = '#0005'; c.shadowBlur = 12;
  c.fillRect(px, py, pw, ph);
  c.shadowBlur = 0;

  const lx = px + s.lamp.x * pw;
  const ly = py + s.lamp.y * ph;

  // Reveal secret preset or user strokes near heated spots
  const heatAt = (x, y) => {
    let best = 0;
    for (const pt of s.heatMap) {
      const d = Math.hypot(x - pt.x, y - pt.y);
      if (d < 56) best = Math.max(best, 1 - d / 56);
    }
    return clamp(best, 0, 1);
  };

  // Preset secret message points
  const secretPoints = presetPoints(s.preset, px, py, pw, ph);
  for (const seg of secretPoints) {
    for (let i = 1; i < seg.length; i++) {
      const [x1, y1] = seg[i - 1], [x2, y2] = seg[i];
      const heat = heatAt((x1 + x2) / 2, (y1 + y2) / 2);
      c.strokeStyle = `rgba(148, 86, 26, ${0.06 + heat * 0.88})`;
      c.lineWidth = 6;
      c.lineCap = 'round';
      c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
    }
  }

  // Warm lamp glow
  const glow = c.createRadialGradient(lx, ly, 4, lx, ly, 72);
  glow.addColorStop(0, '#ffe878aa');
  glow.addColorStop(0.55, '#ffb73344');
  glow.addColorStop(1, '#ffb73300');
  c.fillStyle = glow;
  c.beginPath(); c.arc(lx, ly, 72, 0, Math.PI * 2); c.fill();

  // Lamp bulb icon
  c.fillStyle = '#fff299';
  c.strokeStyle = '#d98a16';
  c.lineWidth = 3;
  c.beginPath(); c.arc(lx, ly, 16, 0, Math.PI * 2); c.fill(); c.stroke();

  c.fillStyle = '#fff';
  c.font = '700 14px "Andika", sans-serif';
  c.textAlign = 'center';
  c.fillText('Drag the warm lamp across the paper to reveal the lemon ink!', w * 0.5, h * 0.92);
}

function presetPoints(name, px, py, pw, ph) {
  const pt = (u, v) => [px + u * pw, py + v * ph];
  if (name === 'HEART') {
    const pts = [];
    for (let a = 0; a <= Math.PI * 2 + 0.1; a += 0.25) {
      const x = 16 * Math.sin(a) ** 3;
      const y = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a));
      pts.push(pt(0.5 + x * 0.014, 0.52 + y * 0.017));
    }
    return [pts];
  }
  if (name === 'FORT') {
    return [
      [pt(0.18, 0.72), pt(0.18, 0.28), pt(0.32, 0.28)], [pt(0.18, 0.5), pt(0.29, 0.5)],
      [pt(0.39, 0.28), pt(0.51, 0.28), pt(0.51, 0.72), pt(0.39, 0.72), pt(0.39, 0.28)],
      [pt(0.58, 0.72), pt(0.58, 0.28), pt(0.70, 0.28), pt(0.70, 0.48), pt(0.58, 0.48)], [pt(0.64, 0.48), pt(0.72, 0.72)],
      [pt(0.77, 0.28), pt(0.91, 0.28)], [pt(0.84, 0.28), pt(0.84, 0.72)],
    ];
  }
  // STAR
  const star = [];
  for (let i = 0; i <= 10; i++) {
    const ang = (i * Math.PI) / 5 - Math.PI / 2;
    const rad = i % 2 === 0 ? 0.34 : 0.14;
    star.push(pt(0.5 + Math.cos(ang) * rad * 0.85, 0.52 + Math.sin(ang) * rad));
  }
  return [star];
}

function drawYeast(c, w, h, dt) {
  const s = sim.yeast;
  const cx = w * 0.5, baseY = h * 0.82;
  const rate = !s.running || !s.yeast ? 0 : s.temp === 'cold' ? 0.08 : s.temp === 'hot' ? 0.02 : (0.22 + s.sugar * 0.22);
  const targetSize = !s.running ? 0 : s.yeast ? (s.temp === 'warm' ? Math.min(1, 0.15 + s.sugar * 0.24) : s.temp === 'cold' ? 0.16 : 0.05) : 0;
  s.size += (targetSize - s.size) * Math.min(1, dt * (rate * 2.2 + 0.5));
  s.foam += ((s.running && s.yeast && s.temp === 'warm' ? 14 + s.sugar * 9 : 4) - s.foam) * Math.min(1, dt * 2);

  // Bottle
  const bw = 90, bh = 128;
  const bx = cx - bw / 2, by = baseY - bh;
  // Liquid
  c.fillStyle = s.temp === 'cold' ? '#70c5ffaa' : s.temp === 'warm' ? '#f5d291cc' : '#ff8c66aa';
  c.beginPath(); c.roundRect(bx + 6, baseY - 62, bw - 12, 56, [0, 0, 14, 14]); c.fill();
  // Foam
  c.fillStyle = '#fff5dfee';
  c.beginPath(); c.roundRect(bx + 6, baseY - 62 - s.foam, bw - 12, s.foam + 6, 8); c.fill();

  // Rising CO2 bubbles
  if (s.running && s.yeast && s.temp === 'warm' && s.sugar > 0) {
    c.fillStyle = '#ffffffbb';
    for (let i = 0; i < 8; i++) {
      const yy = baseY - 22 - ((t * 50 + i * 24) % 100);
      c.beginPath(); c.arc(cx + Math.sin(i * 2 + t * 3) * 14, yy, 3, 0, Math.PI * 2); c.fill();
    }
  }

  // Glass bottle outline
  c.strokeStyle = '#ffffffcc'; c.lineWidth = 4;
  c.beginPath();
  c.moveTo(cx - 16, by); c.lineTo(cx - 16, by + 28); c.lineTo(bx, by + 48); c.lineTo(bx, baseY - 16);
  c.quadraticCurveTo(bx, baseY, bx + 16, baseY); c.lineTo(bx + bw - 16, baseY);
  c.quadraticCurveTo(bx + bw, baseY, bx + bw, baseY - 16); c.lineTo(bx + bw, by + 48);
  c.lineTo(cx + 16, by + 28); c.lineTo(cx + 16, by);
  c.stroke();

  // Balloon on neck
  const br = 22 + s.size * 54;
  c.fillStyle = '#ff5978';
  c.beginPath();
  c.ellipse(cx, by - br + 6, br * 0.85, br, 0, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = '#ffffff44';
  c.beginPath();
  c.ellipse(cx - br * 0.28, by - br * 1.15, br * 0.18, br * 0.34, -0.35, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = '#d93858';
  c.fillRect(cx - 17, by - 4, 34, 9);

  c.fillStyle = '#fff';
  c.font = '700 14px "Andika", sans-serif';
  c.textAlign = 'center';
  const msg = !s.running ? 'Pick water temp & sugar, then press Wake Up Yeast!'
    : !s.yeast ? 'No yeast in the bottle—nothing to eat the sugar!'
      : s.temp === 'cold' ? 'Too chilly! Yeast is sleepy in cold water.'
        : s.temp === 'hot' ? 'Ouch—too hot! Boiling water stops yeast.'
          : s.sugar === 0 ? 'Yeast is awake, but add sugar for CO₂ food!'
            : 'Yeast is feasting & inflating the balloon with CO₂!';
  c.fillText(msg, cx, h * 0.93);
}

function drawIce(c, w, h, dt) {
  const s = sim.ice;
  if (s.salted && s.timer < 3.2) {
    s.timer += dt;
    s.tempSalt = Math.max(-7, -1 - s.timer * 1.9);
    if (s.timer >= 3.2) {
      sfx('sparkle');
      toast('Frozen solid onto the string! Try lifting it!', 3000);
      renderControls();
    }
  }
  const cx = w * 0.5, baseY = h * 0.82;
  const bowlW = 200, bowlH = 110;
  // Water cup
  c.fillStyle = '#8ad8ff44';
  c.fillRect(cx - bowlW / 2, baseY - bowlH, bowlW, bowlH);
  c.strokeStyle = '#ffffffcc'; c.lineWidth = 4;
  c.strokeRect(cx - bowlW / 2, baseY - bowlH, bowlW, bowlH);

  // Ice cube (rises when lifted!)
  const liftY = s.lifted ? -72 : 0;
  const cubeY = baseY - bowlH + 14 + liftY;
  c.fillStyle = '#dff7ffdd';
  c.strokeStyle = '#9be0ff';
  c.lineWidth = 3;
  c.beginPath(); c.roundRect(cx - 34, cubeY, 68, 52, 10); c.fill(); c.stroke();

  // Fishing string across ice cube
  c.strokeStyle = '#ff6b6b';
  c.lineWidth = 3.5;
  c.beginPath();
  if (s.lifted) {
    c.moveTo(cx, 38); c.lineTo(cx, cubeY + 8);
  } else {
    c.moveTo(cx - 70, cubeY + 12);
    c.quadraticCurveTo(cx, cubeY - 4, cx + 70, cubeY + 12);
  }
  c.stroke();

  // Salt sparkles on top of ice
  if (s.salted) {
    c.fillStyle = '#fff';
    for (let i = 0; i < 16; i++) {
      c.fillRect(cx - 24 + (i * 11) % 48, cubeY + 2 + (i % 3) * 3, 3, 3);
    }
  }

  // Thermometers
  c.fillStyle = '#fff';
  c.font = '700 15px "Andika", sans-serif';
  c.textAlign = 'left';
  c.fillText(`Plain Ice: 0.0 °C`, 20, 62);
  c.fillStyle = '#7af0ff';
  c.fillText(`Salted Ice: ${s.tempSalt.toFixed(1)} °C`, 20, 86);
}

function drawEgg(c, w, h, dt) {
  const s = sim.egg;
  const cx = w * 0.5, baseY = h * 0.82;
  const gw = 175, gh = 205;
  const gx = cx - gw / 2, gy = baseY - gh;

  // Water becomes cloudier/salty as spoons increase
  const saltK = clamp(s.salt / 8, 0, 1);
  c.fillStyle = `rgba(${Math.round(115 + saltK * 80)}, ${Math.round(205 + saltK * 30)}, 245, ${0.35 + saltK * 0.25})`;
  c.fillRect(gx + 6, gy + 28, gw - 12, gh - 34);

  // Target egg height: sinks for 0..4 spoons, floats smoothly at 5+ spoons!
  const targetFloat = s.salt < 5 ? 0 : clamp((s.salt - 4) / 3, 0, 1);
  s.eggY += (targetFloat - s.eggY) * Math.min(1, dt * 3.2);
  const py = (baseY - 30) - s.eggY * (gh - 88) + Math.sin(t * 2.5) * (s.eggY > 0.2 ? 3 : 0);

  // Salt grains drifting down
  s.crystals = s.crystals.filter((p) => {
    p.y += 90 * dt;
    p.l -= dt;
    c.fillStyle = `rgba(255,255,255,${clamp(p.l, 0, 1)})`;
    c.fillRect(p.x, p.y, 3, 3);
    return p.l > 0 && p.y < baseY - 10;
  });

  // Egg
  c.save();
  c.translate(cx, py);
  c.rotate(s.eggY > 0.3 ? Math.sin(t * 1.8) * 0.12 : 0.25);
  c.fillStyle = '#f8e6cf';
  c.strokeStyle = '#d1b38f';
  c.lineWidth = 3;
  c.beginPath(); c.ellipse(0, 0, 24, 31, 0, 0, Math.PI * 2); c.fill(); c.stroke();
  c.restore();

  // Glass outline
  c.strokeStyle = '#ffffffcc'; c.lineWidth = 4;
  c.strokeRect(gx, gy, gw, gh);

  c.fillStyle = '#ffe57a';
  c.font = '400 20px "Bagel Fat One", sans-serif';
  c.textAlign = 'center';
  c.fillText(s.salt >= 5 ? `Floating! (${s.salt} spoons of salt)` : `Sunk (${s.salt} spoons of salt)`, cx, gy - 14);
}

function drawChroma(c, w, h, dt) {
  const s = sim.chroma;
  if (s.dipped && s.progress < 1) {
    s.progress = Math.min(1, s.progress + dt * 0.26);
    if (s.progress >= 1) {
      sfx('magic', { vol: 0.5 });
      markDone('chroma', `Look! ${s.marker.name} ink split into ${s.marker.bands.length} hidden colours!`);
    }
  }
  const cx = w * 0.5, baseY = h * 0.82;
  const jw = 180, jh = 210;
  const jx = cx - jw / 2, jy = baseY - jh;

  // Water at bottom of jar
  c.fillStyle = '#6ec8ff66';
  c.fillRect(jx + 6, baseY - 42, jw - 12, 36);

  // Coffee filter strip
  const sw = 68, sh = 188;
  const sx = cx - sw / 2, sy = jy + 8 + (s.dipped ? 10 : -18);
  c.fillStyle = '#fffdf7';
  c.fillRect(sx, sy, sw, sh);

  // Wet water front wicking up
  if (s.dipped) {
    const wetH = 26 + s.progress * (sh - 34);
    c.fillStyle = '#b8e8ff44';
    c.fillRect(sx, sy + sh - wetH, sw, wetH);

    // Separated colour bands rising at different speeds!
    const bands = s.marker.bands;
    bands.forEach((col, i) => {
      const speed = 0.35 + (i / Math.max(1, bands.length - 1)) * 0.65;
      const dist = s.progress * (sh - 70) * speed;
      const bandY = sy + sh - 46 - dist;
      const grad = c.createLinearGradient(0, bandY - 14, 0, bandY + 14);
      grad.addColorStop(0, col + '00');
      grad.addColorStop(0.5, col + 'dd');
      grad.addColorStop(1, col + '00');
      c.fillStyle = grad;
      c.fillRect(sx + 6, bandY - 14, sw - 12, 28);
    });
  }

  // Original marker dot
  c.fillStyle = s.marker.dot;
  c.globalAlpha = s.dipped ? Math.max(0.25, 1 - s.progress * 0.8) : 1;
  c.beginPath(); c.arc(cx, sy + sh - 46, 9, 0, Math.PI * 2); c.fill();
  c.globalAlpha = 1;

  // Jar outline
  c.strokeStyle = '#ffffffcc'; c.lineWidth = 4;
  c.strokeRect(jx, jy, jw, jh);
}

// ---------- Canvas Pointer Interaction (Oobleck, Magic Milk, Invisible Ink)
let lastPtr = null;
function attachStageDrag(canvas) {
  drag(canvas, {
    down(x, y) {
      lastPtr = { x, y, time: performance.now() };
      const r = canvas.getBoundingClientRect();
      if (activeId === 'oobleck') {
        sim.oobleck.pointer = { x, y };
        sim.oobleck.state = 'SOLID!';
        sim.oobleck.ripples.push({ x, y, r: 8, life: 0.45, max: 0.45, solid: true });
        sfx('boing', { vol: 0.45, rate: 1.3 });
        markDone('oobleck', 'Fast poke = SOLID! Try dragging slowly to sink in!');
      } else if (activeId === 'milk') {
        handleMilkTouch(x, y, r.width, r.height);
      } else if (activeId === 'ink') {
        updateInkLamp(x, y, r.width, r.height);
      }
    },
    move(x, y) {
      const now = performance.now();
      const dtMs = Math.max(8, now - (lastPtr?.time ?? now));
      const speed = lastPtr ? Math.hypot(x - lastPtr.x, y - lastPtr.y) / (dtMs / 1000) : 0;
      lastPtr = { x, y, time: now };
      const r = canvas.getBoundingClientRect();
      if (activeId === 'oobleck') {
        sim.oobleck.pointer = { x, y };
        const solid = speed > 290;
        sim.oobleck.state = solid ? 'SOLID!' : 'LIQUID!';
        if (Math.random() < 0.25) {
          sim.oobleck.ripples.push({ x, y, r: 8, life: 0.5, max: 0.5, solid });
          sfx(solid ? 'tap' : 'squish', { vol: 0.2 });
        }
      } else if (activeId === 'milk' && sim.milk.tool === 'soap') {
        handleMilkTouch(x, y, r.width, r.height);
      } else if (activeId === 'ink') {
        updateInkLamp(x, y, r.width, r.height);
      }
    },
    up() {
      sim.oobleck.pointer = null;
      if (activeId === 'oobleck') sim.oobleck.state = 'Rest';
      lastPtr = null;
    },
  });
}

function handleMilkTouch(x, y, w, h) {
  const cx = w * 0.5, cy = h * 0.52;
  const R = Math.min(w * 0.36, h * 0.38, 145);
  if (Math.hypot(x - cx, y - cy) > R) return;
  const nx = 0.5 + (x - cx) / (R * 2);
  const ny = 0.5 + (y - cy) / (R * 2);
  if (sim.milk.tool === 'dye') {
    if (sim.milk.blobs.length > 24) sim.milk.blobs.shift();
    sim.milk.blobs.push({ x: nx, y: ny, vx: 0, vy: 0, r: rnd(16, 26), c: sim.milk.color });
    sfx('splash', { vol: 0.25, rate: 1.5 });
  } else {
    sim.milk.ripples.push({ x, y, r: 6, life: 0.65 });
    for (const b of sim.milk.blobs) {
      const dx = b.x - nx, dy = b.y - ny;
      const d = Math.hypot(dx, dy) || 0.01;
      if (d < 0.55) {
        const push = (0.55 - d) * 1.4;
        b.vx += (dx / d) * push + rnd(-0.1, 0.1);
        b.vy += (dy / d) * push + rnd(-0.1, 0.1);
        b.r = Math.min(34, b.r + 1.2);
      }
    }
    sfx('whoosh', { vol: 0.25, rate: 1.4 });
    markDone('milk', 'Surface tension burst! Look at the swirling fat molecules!');
  }
}

function updateInkLamp(x, y, w, h) {
  const pw = Math.min(w * 0.78, 340), ph = Math.min(h * 0.68, 230);
  const px = (w - pw) / 2, py = (h - ph) / 2 - 8;
  sim.ink.lamp.x = clamp((x - px) / pw, 0, 1);
  sim.ink.lamp.y = clamp((y - py) / ph, 0, 1);
  if (sim.ink.heatMap.length < 180) {
    sim.ink.heatMap.push({ x, y });
  } else {
    sim.ink.heatMap.shift();
    sim.ink.heatMap.push({ x, y });
  }
  if (sim.ink.heatMap.length > 22) {
    markDone('ink', 'Secret lemon-juice message revealed by gentle heat!');
  }
}

// ---------- Controls Builder per Experiment
const main = $('#main');
const scoreEl = h('div', { class: 'kc-score' });
const pickerEl = h('div', { class: 'kc-picker' });
const stageWrap = h('div', { class: 'kc-stage' });
const chipEl = h('div', { class: 'kc-chip' });
const titleEl = h('h2');
const goalEl = h('div', { class: 'kc-goal' });
const ctrlsEl = h('div', { class: 'kc-ctrls' });
const whyTitle = h('h3');
const whyText = h('p');
const whyHome = h('div', { class: 'kc-home' });

function activeExp() {
  return EXPERIMENTS.find((e) => e.id === activeId) || EXPERIMENTS[0];
}

function updateScore() {
  scoreEl.textContent = `Experiments Tried: ${completed.size} / ${EXPERIMENTS.length}`;
}

function renderPicker() {
  pickerEl.replaceChildren(
    ...EXPERIMENTS.map((exp, idx) => h('button', {
      type: 'button',
      class: `kc-tab ${completed.has(exp.id) ? 'done' : ''}`,
      'aria-pressed': String(exp.id === activeId),
      onclick: () => {
        sfx('page');
        activeId = exp.id;
        renderPicker();
        renderActive();
      },
    }, h('span', { class: 'dot' }), `${idx + 1}. ${exp.name}`)),
  );
}

function renderActive() {
  const exp = activeExp();
  chipEl.textContent = exp.short;
  titleEl.textContent = exp.name;
  goalEl.textContent = exp.goal;
  whyTitle.textContent = `Why it happens: ${exp.name}`;
  whyText.textContent = exp.why;
  whyHome.textContent = `Try at home: ${exp.home}`;
  renderControls();
}

function renderControls() {
  const nodes = [];
  if (activeId === 'rocket') {
    const s = sim.rocket;
    nodes.push(
      h('div', {}, h('strong', `Baking Soda: ${s.soda} scoops`),
        h('div', { class: 'kc-row', style: 'margin-top:6px' },
          [1, 2, 3, 4, 5].map((n) => h('button', {
            type: 'button', class: 'kc-mini-btn', 'aria-pressed': String(s.soda === n),
            onclick: () => { sfx('tap'); s.soda = n; renderControls(); },
          }, `${n}`)),
        )),
      h('div', {}, h('strong', `Vinegar: ${s.vinegar} splashes`),
        h('div', { class: 'kc-row', style: 'margin-top:6px' },
          [1, 2, 3, 4, 5].map((n) => h('button', {
            type: 'button', class: 'kc-mini-btn', 'aria-pressed': String(s.vinegar === n),
            onclick: () => { sfx('fill', { vol: 0.35 }); s.vinegar = n; renderControls(); },
          }, `${n}`)),
        )),
      h('div', { class: 'kc-row' },
        button(s.phase === 'fizzing' ? 'Fizzing...' : 'Cork & Launch!', () => {
          s.phase = 'fizzing'; s.fizz = 0; s.y = 0; s.vy = 0;
          sfx('bubbles', { vol: 0.65 });
          renderControls();
        }, { class: 'btn big', disabled: s.phase === 'fizzing' || s.phase === 'flying' }),
        button('Reset', () => { sfx('click-switch'); s.phase = 'ready'; s.y = 0; s.fizz = 0; renderControls(); }, { class: 'btn soft' }),
      ),
    );
  } else if (activeId === 'cabbage') {
    const s = sim.cabbage;
    const phColors = ['#ff1a55', '#ff2b6b', '#ff478a', '#e65cb8', '#b96be0', '#8f6ee8', '#785ee0', '#4d7ee6', '#279ed9', '#1bb8b8', '#25c48c', '#61cc56', '#d6d938'];
    nodes.push(
      h('div', { class: 'kc-ph-bar' }, phColors.map((col, idx) => h('span', {
        style: `background:${col}`,
        class: Math.round(s.liquid.ph) === idx + 1 ? 'on' : '',
      }))),
      h('small', { style: 'color:#466963;font-weight:700' }, `Acid (pH 1–6)  •  Neutral (7)  •  Base (8–13)  |  Tested ${testedPh.size}/12`),
      h('div', { class: 'kc-row' },
        PH_LIQUIDS.map((liq) => h('button', {
          type: 'button',
          class: `kc-mini-btn ${testedPh.has(liq.id) ? 'tested' : ''}`,
          'aria-pressed': String(s.liquid.id === liq.id),
          onclick: () => {
            s.liquid = liq;
            s.swirl = 1;
            s.drops.push({ x: stageWrap.clientWidth * 0.5, y: 40, c: liq.color });
            sfx('splash', { vol: 0.35, rate: 0.8 + liq.ph * 0.08 });
            testedPh.add(liq.id);
            save.set('ph', [...testedPh]);
            if (testedPh.size >= 4) markDone('cabbage', 'Amazing pH Rainbow! Keep testing all 12 liquids!');
            renderControls();
          },
        }, liq.name)),
      ),
    );
  } else if (activeId === 'oobleck') {
    nodes.push(
      h('p', { style: 'margin:0;font-size:.95rem' }, 'Tap quickly on the bowl to feel it lock SOLID, then press and drag slowly to sink into creamy LIQUID!'),
      h('div', { class: 'kc-row' },
        button('Quick Slap Test!', () => {
          const r = stageWrap.getBoundingClientRect();
          sim.oobleck.state = 'SOLID!';
          sim.oobleck.ripples.push({ x: r.width * 0.5, y: r.height * 0.54, r: 10, life: 0.5, max: 0.5, solid: true });
          sfx('boing', { vol: 0.5, rate: 1.4 });
          markDone('oobleck', 'Bounced right off! Starch grains jammed together!');
        }),
        button('Slow Dip Test', () => {
          const r = stageWrap.getBoundingClientRect();
          sim.oobleck.state = 'LIQUID!';
          sim.oobleck.ripples.push({ x: r.width * 0.5, y: r.height * 0.54, r: 10, life: 0.7, max: 0.7, solid: false });
          sfx('squish', { vol: 0.5 });
          markDone('oobleck', 'Sank right in! Moving slowly lets starch grains slide!');
        }, { class: 'btn soft' }),
      ),
    );
  } else if (activeId === 'raisins') {
    const s = sim.raisins;
    nodes.push(
      h('div', { class: 'kc-row' },
        button('Fizzy Soda', () => { sfx('bubbles'); s.fizzy = true; markDone('raisins', 'Look at those tiny CO₂ life-jackets!'); renderControls(); }, { class: 'btn', 'aria-pressed': String(s.fizzy) }),
        button('Flat Water', () => { sfx('splash'); s.fizzy = false; renderControls(); }, { class: 'btn soft', 'aria-pressed': String(!s.fizzy) }),
        button('Drop More Raisins', () => {
          sfx('pop');
          if (s.items.length < 10) s.items.push({ x: rnd(0.32, 0.7), y: 0.25, vy: 0.2, bubbles: 0, rot: rnd(-1, 1) });
          else resetRaisins();
        }, { class: 'btn soft' }),
      ),
    );
  } else if (activeId === 'milk') {
    const s = sim.milk;
    const palette = [['#ff477e', 'Pink'], ['#29b6f6', 'Blue'], ['#ffd54f', 'Yellow'], ['#66bb6a', 'Green'], ['#ab47bc', 'Purple']];
    nodes.push(
      h('div', { class: 'kc-row' },
        button('Drop Food Dye', () => { sfx('tap'); s.tool = 'dye'; renderControls(); }, { class: 'btn', 'aria-pressed': String(s.tool === 'dye') }),
        button('Soapy Swab!', () => { sfx('sparkle'); s.tool = 'soap'; renderControls(); }, { class: 'btn', 'aria-pressed': String(s.tool === 'soap') }),
      ),
      h('div', { class: 'kc-row' },
        palette.map(([hex, label]) => h('button', {
          type: 'button', class: 'kc-mini-btn', 'aria-pressed': String(s.color === hex),
          style: `border-left:10px solid ${hex}`,
          onclick: () => { sfx('tap'); s.color = hex; s.tool = 'dye'; renderControls(); },
        }, label)),
      ),
      button('Fresh Milk Plate', () => { sfx('fill'); resetMilk(); }, { class: 'btn soft' }),
    );
  } else if (activeId === 'crystals') {
    const s = sim.crystals;
    nodes.push(
      h('div', { class: 'kc-row' },
        button('Table Salt (Cubes)', () => { sfx('tap'); s.kind = 'salt'; renderControls(); }, { class: 'btn', 'aria-pressed': String(s.kind === 'salt') }),
        button('Sugar (Rock Candy)', () => { sfx('tap'); s.kind = 'sugar'; renderControls(); }, { class: 'btn soft', 'aria-pressed': String(s.kind === 'sugar') }),
      ),
      h('div', {}, h('strong', `Grow Time: Day ${s.day} of 7`),
        h('div', { class: 'kc-row', style: 'margin-top:6px' },
          [0, 1, 2, 3, 4, 5, 6, 7].map((d) => h('button', {
            type: 'button', class: 'kc-mini-btn', 'aria-pressed': String(s.day === d),
            onclick: () => {
              sfx('sparkle', { vol: 0.35, rate: 0.8 + d * 0.1 });
              s.day = d;
              if (d >= 5) markDone('crystals', `Look at the ${s.kind === 'salt' ? 'neat salt cubes' : 'glassy sugar prisms'}!`);
              renderControls();
            },
          }, `Day ${d}`)),
        )),
    );
  } else if (activeId === 'density') {
    const s = sim.density;
    nodes.push(
      h('div', {}, h('strong', 'Pour or remove liquids (they sort themselves!):'),
        h('div', { class: 'kc-row', style: 'margin-top:6px' },
          DENSITY_LIQUIDS.map((l) => {
            const on = s.poured.includes(l.id);
            return h('button', {
              type: 'button', class: 'kc-mini-btn', 'aria-pressed': String(on),
              style: `border-left:10px solid ${l.color}`,
              onclick: () => {
                sfx('fill', { vol: 0.35 });
                if (on) s.poured = s.poured.filter((x) => x !== l.id);
                else s.poured.push(l.id);
                if (s.poured.length >= 5) markDone('density', 'Rainbow Density Tower stacked by mass per volume!');
                renderControls();
              },
            }, l.name);
          }),
        )),
      h('div', {}, h('strong', 'Drop a test object:'),
        h('div', { class: 'kc-row', style: 'margin-top:6px' },
          DENSITY_OBJECTS.map((obj, idx) => h('button', {
            type: 'button', class: 'kc-mini-btn',
            onclick: () => {
              sfx('splash', { vol: 0.4 });
              s.objects = s.objects.filter((o) => o.obj.id !== obj.id);
              s.objects.push({ obj, y: 60, offsetX: (idx - 1.5) * 26 });
              markDone('density', `${obj.name} settled at its matching density layer!`);
            },
          }, `Drop ${obj.name}`)),
        )),
    );
  } else if (activeId === 'ink') {
    const s = sim.ink;
    nodes.push(
      h('div', {}, h('strong', 'Pick a secret lemon-juice message:'),
        h('div', { class: 'kc-row', style: 'margin-top:6px' },
          [['STAR', 'Secret Star'], ['HEART', 'Secret Heart'], ['FORT', 'Secret Word']].map(([id, label]) => h('button', {
            type: 'button', class: 'kc-mini-btn', 'aria-pressed': String(s.preset === id),
            onclick: () => { sfx('brush'); s.preset = id; s.heatMap = []; renderControls(); },
          }, label)),
        )),
      button('Warm Whole Page', () => {
        sfx('magic', { vol: 0.5 });
        const r = stageWrap.getBoundingClientRect();
        for (let gx = 0.2; gx <= 0.8; gx += 0.12) {
          for (let gy = 0.25; gy <= 0.75; gy += 0.14) {
            s.heatMap.push({ x: r.width * gx, y: r.height * gy });
          }
        }
        markDone('ink', 'Warmth oxidised the lemon juice and revealed the hidden ink!');
      }, { class: 'btn' }),
    );
  } else if (activeId === 'yeast') {
    const s = sim.yeast;
    nodes.push(
      h('div', {}, h('strong', 'Water Temperature:'),
        h('div', { class: 'kc-row', style: 'margin-top:6px' },
          [['cold', 'Ice Cold'], ['warm', 'Cosy Warm'], ['hot', 'Boiling Hot']].map(([v, label]) => h('button', {
            type: 'button', class: 'kc-mini-btn', 'aria-pressed': String(s.temp === v),
            onclick: () => { sfx('tap'); s.temp = v; renderControls(); },
          }, label)),
        )),
      h('div', {}, h('strong', `Sugar Food: ${s.sugar} spoons`),
        h('div', { class: 'kc-row', style: 'margin-top:6px' },
          [0, 1, 2, 3, 4].map((n) => h('button', {
            type: 'button', class: 'kc-mini-btn', 'aria-pressed': String(s.sugar === n),
            onclick: () => { sfx('tap'); s.sugar = n; renderControls(); },
          }, `${n}`)),
        )),
      h('div', { class: 'kc-row' },
        button(s.running ? 'Mixing!' : 'Wake Up Yeast!', () => {
          s.running = true;
          sfx('bubbles', { vol: 0.5 });
          if (s.temp === 'warm' && s.sugar >= 1) markDone('yeast', 'Warm yeast + sugar = CO₂ balloon inflator!');
          renderControls();
        }, { class: 'btn' }),
        button('Reset', () => { sfx('click-switch'); s.running = false; s.size = 0; s.foam = 0; renderControls(); }, { class: 'btn soft' }),
      ),
    );
  } else if (activeId === 'ice') {
    const s = sim.ice;
    nodes.push(
      h('div', { class: 'kc-row' },
        button('1. Sprinkle Salt on String', () => {
          sfx('tick'); s.salted = true; s.timer = 0; s.lifted = false; renderControls();
        }, { class: 'btn', disabled: s.salted && s.timer < 3.2 }),
        button('2. Lift the String!', () => {
          if (s.salted && s.timer >= 3.2) {
            s.lifted = true;
            sfx('good');
            markDone('ice', 'You fished up an ice cube using salt & refreezing!');
          } else if (s.salted) {
            sfx('tick');
            toast('Wait 2 seconds for the melted puddle to refreeze!', 2400);
          } else {
            sfx('bad');
            toast('Sprinkle salt on the ice cube first!', 2400);
          }
          renderControls();
        }, { class: 'btn soft' }),
        button('Reset', () => { sfx('click-switch'); s.salted = false; s.timer = 0; s.lifted = false; s.tempSalt = -1; renderControls(); }, { class: 'btn soft' }),
      ),
    );
  } else if (activeId === 'egg') {
    const s = sim.egg;
    nodes.push(
      h('div', { class: 'kc-row' },
        button('+ Stir in 1 Spoon of Salt', () => {
          if (s.salt < 8) s.salt++;
          sfx('splash', { vol: 0.35, rate: 1 + s.salt * 0.08 });
          const r = stageWrap.getBoundingClientRect();
          for (let i = 0; i < 12; i++) s.crystals.push({ x: r.width * 0.5 + rnd(-45, 45), y: 80 + rnd(0, 20), l: 1.2 });
          if (s.salt >= 5) markDone('egg', 'Saltwater is now denser than the egg—it floats!');
          renderControls();
        }, { class: 'btn' }),
        button('Fresh Tap Water', () => { sfx('fill'); s.salt = 0; renderControls(); }, { class: 'btn soft' }),
      ),
    );
  } else if (activeId === 'chroma') {
    const s = sim.chroma;
    nodes.push(
      h('div', {}, h('strong', 'Choose a washable marker:'),
        h('div', { class: 'kc-row', style: 'margin-top:6px' },
          CHROMA_MARKERS.map((m) => h('button', {
            type: 'button', class: 'kc-mini-btn', 'aria-pressed': String(s.marker.id === m.id),
            style: `border-left:10px solid ${m.dot}`,
            onclick: () => { sfx('tap'); s.marker = m; s.dipped = false; s.progress = 0; renderControls(); },
          }, m.name)),
        )),
      h('div', { class: 'kc-row' },
        button('Dip Filter Strip in Water', () => { sfx('splash', { vol: 0.4 }); s.dipped = true; s.progress = 0; renderControls(); }, { class: 'btn' }),
        button('Fresh Paper Strip', () => { sfx('page'); s.dipped = false; s.progress = 0; renderControls(); }, { class: 'btn soft' }),
      ),
    );
  }
  ctrlsEl.replaceChildren(...nodes);
}

main.append(
  h('div', { class: 'wrap' },
    h('div', { class: 'kc-top' }, h('h1', 'Kitchen Chemistry'), scoreEl),
    pickerEl,
    h('div', { class: 'kc-bench' },
      h('div', { class: 'kc-stage-card' }, stageWrap, h('div', { class: 'kc-hint' }, chipEl)),
      h('div', { class: 'kc-panel' }, titleEl, goalEl, ctrlsEl),
    ),
    h('div', { class: 'kc-why' },
      h('div', { class: 'kc-why-head' }, whyTitle, sayButton(() => `${activeExp().name}. ${activeExp().why}`)),
      whyText,
      whyHome,
    ),
  ),
);

const st = stage(stageWrap, drawExperiment);
attachStageDrag(st.canvas);
updateScore();
renderPicker();
renderActive();
