import { h, $, ready, stage, button, save, sound, modal, sayButton, keep, toast, rnd, pick, calm, clamp } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { FACTS, WILDLIFE } from './aurora-data.js';

await ready;

const fx = sparks();
let seenFacts = new Set(await save.get('facts', ['f01', 'f03']));
let seenWild = new Set(await save.get('wildlife', []));
let lanterns = await save.get('lanterns', [{ x: 0.27, y: 0.84 }, { x: 0.66, y: 0.85 }]);
let cocoaCount = await save.get('cocoa', 0);

// Real space-weather dials!
let solarWind = 520; // 300..850 km/s
let storm = 5;       // Kp 1..8
let tilt = 45;       // 0..100
let altitude = 125;  // 85..260 km

let W = 900, H = 600;
let t = 0;
let cocoaSteam = 0;
let activeVisitor = null;
let visitorCooldown = 5;
let S = null;

const hash = (n) => { const s = Math.sin(n * 127.1 + 73.1) * 43758.5453; return s - Math.floor(s); };

function unlockFact(id) {
  if (!seenFacts.has(id)) {
    seenFacts.add(id);
    save.set('facts', [...seenFacts]);
    updatePill();
    const f = FACTS.find((x) => x.id === id);
    if (f) toast(`Sky Fact Discovered: ${f.title}`);
  }
}

function unlockNextFact() {
  const locked = FACTS.filter((f) => !seenFacts.has(f.id));
  if (locked.length) unlockFact(locked[0].id);
}

// Compute accurate atmospheric emission colours from altitude & storm
function auroraPalette() {
  if (altitude < 105) {
    return {
      cols: ['#c85cff', '#ff64b8', '#58e8d4'],
      label: '90–105 km · Nitrogen molecules glow violet, pink & electric blue!',
    };
  }
  if (altitude < 195) {
    return {
      cols: ['#40ff9e', '#38e8d8', '#8a7cff'],
      label: '110–190 km · Excited oxygen atoms glow vivid emerald green & teal!',
    };
  }
  return {
    cols: ['#ff4a68', '#c858ff', '#48f0a8'],
    label: '200–260 km · High thin oxygen atoms shimmer rare crimson red & ruby!',
  };
}

// ---------- UI
const view = h('div', { class: 'full' });
$('#main').append(view);

const statusPill = h('div', { class: 'pill' });
const chemPill = h('div', { class: 'chem-pill' });

const updatePill = () => {
  const kpLabel = storm >= 7 ? 'Superstorm!' : storm >= 5 ? 'Bright Storm' : storm >= 3 ? 'Active' : 'Quiet';
  statusPill.textContent = `Kp ${storm} (${kpLabel}) · Facts ${seenFacts.size}/${FACTS.length}`;
  chemPill.textContent = auroraPalette().label;
};

function makeDial(label, min, max, init, fmt, onChange) {
  const valEl = h('b', fmt(init));
  const input = h('input', {
    type: 'range',
    min,
    max,
    value: init,
    oninput: () => {
      const v = Number(input.value);
      valEl.textContent = fmt(v);
      onChange(v);
      updatePill();
    },
  });
  return h('label', { class: 'dial' }, h('span', label, valEl), input);
}

const windDial = makeDial('Solar Wind', 300, 850, solarWind, (v) => `${v} km/s`, (v) => {
  solarWind = v;
  if (v > 720) unlockFact('f01');
  if (v < 360) unlockFact('f09');
});
const stormDial = makeDial('Sunspot Storm', 1, 8, storm, (v) => `Kp ${v}`, (v) => {
  storm = v;
  if (v >= 6) unlockFact('f07');
  if (v >= 8) unlockFact('f08');
  if (v >= 7) sfx('twinkle', { vol: 0.35 });
});
const tiltDial = makeDial('Magnetic Tilt', 0, 100, tilt, (v) => `${v}°`, (v) => {
  tilt = v;
  if (v > 75) unlockFact('f02');
  if (v < 25) unlockFact('f06');
});
const altDial = makeDial('Altitude', 85, 260, altitude, (v) => `${v} km`, (v) => {
  altitude = v;
  if (v < 105) unlockFact('f05');
  else if (v > 210) unlockFact('f04');
  else unlockFact('f03');
});

function addSnowLantern(xFrac = rnd(0.14, 0.86), yFrac = rnd(0.8, 0.89)) {
  if (lanterns.length >= 10) lanterns.shift();
  lanterns.push({ x: clamp(xFrac, 0.08, 0.92), y: clamp(yFrac, 0.77, 0.9) });
  save.set('lanterns', lanterns);
  sfx('squish', { vol: 0.55 });
  sfx('twinkle', { vol: 0.5 });
  fx.burst(xFrac * W, yFrac * H, { n: 12, colours: ['#fff2a0', '#c8f0ff', '#fff'] });
  unlockFact('f13');
  toast(`Built snow lantern #${lanterns.length}! Tap the snow anywhere to place more.`);
}

function toastCocoa() {
  cocoaCount++;
  save.set('cocoa', cocoaCount);
  cocoaSteam = 5.5;
  sfx('bubbles', { vol: 0.55 });
  sfx('chime', { vol: 0.55 });
  fx.burst(W * 0.5, H * 0.79, { n: 16, colours: ['#ffb864', '#ffe89a', '#fff'] });
  unlockNextFact();
  toast(pick([
    'Steaming peppermint cocoa with three fluffy marshmallows!',
    'Warm cocoa by the crackling Arctic campfire — delicious!',
    'You toasted a mug of starlight hot chocolate!',
  ]));
}

function spawnWildlife(announce = false) {
  const unseen = WILDLIFE.filter((w) => !seenWild.has(w.id));
  const spec = unseen.length && Math.random() < 0.7 ? pick(unseen) : pick(WILDLIFE);
  const fromLeft = Math.random() < 0.5;
  activeVisitor = {
    spec,
    x: fromLeft ? -50 : W + 50,
    dir: fromLeft ? 1 : -1,
    spd: spec.id === 'snowy-owl' ? 56 : 30,
  };
  if (announce) {
    sfx(spec.sfx, { vol: 0.65 });
    toast(`Shh... look across the snow — a ${spec.name} is visiting camp!`);
  }
}

function openJournal() {
  sfx('page');
  const wildCards = WILDLIFE.map((w) => {
    const seen = seenWild.has(w.id);
    return h('div', { class: `wild-card ${seen ? '' : 'locked'}` },
      h('div', seen ? w.name : '???'),
      h('small', { style: 'font-weight:400' }, seen ? 'Spotted in camp!' : 'Watch the snowy clearing'),
    );
  });

  const factCards = FACTS.map((f) => {
    const seen = seenFacts.has(f.id);
    return h('div', { class: `fact-item ${seen ? '' : 'locked'}` },
      h('h3', seen ? f.title : 'Polar Mystery (Explore camp to unlock!)'),
      h('p', seen ? f.body : 'Try adjusting the space-weather dials, lighting snow lanterns, toasting cocoa, or tapping Arctic wildlife!'),
      seen && h('div', { class: 'row', style: 'margin-top:6px' }, sayButton(() => `${f.title}. ${f.body}`)),
    );
  });

  modal(`Aurora Camp Journal (${seenFacts.size}/${FACTS.length})`,
    h('h3', `Arctic Wildlife (${seenWild.size}/${WILDLIFE.length})`),
    h('div', { class: 'wild-row' }, wildCards),
    h('h3', 'Polar-Night & Aurora Science'),
    h('div', { class: 'fact-list' }, factCards),
  );
}

const hud = h('div', { class: 'hud' },
  h('div', { class: 'group' }, statusPill),
  h('div', { class: 'group' },
    button('Keep Sky', async () => {
      sfx('camera');
      const thumb = S.canvas.toDataURL('image/webp', 0.82);
      await keep('aurorasky', {
        title: `Kp ${storm} Aurora (${altitude} km)`,
        thumb,
        data: { solarWind, storm, tilt, altitude, lanterns },
      });
      unlockFact('f18');
    }, { class: 'btn soft' }),
    button('Sky Journal', openJournal, { class: 'btn' }),
  ),
);

const dock = h('div', { class: 'panel-dock' },
  h('div', { class: 'dials' }, windDial, stormDial, tiltDial, altDial),
  h('div', { class: 'actions' },
    h('button', { type: 'button', class: 'glow', onclick: () => addSnowLantern() }, '+ Snow Lantern'),
    h('button', { type: 'button', class: 'warm', onclick: toastCocoa }, 'Toast Cocoa'),
    h('button', { type: 'button', onclick: () => { if (!activeVisitor) spawnWildlife(true); else toast(`Look — the ${activeVisitor.spec.name} is already right here! Tap it!`); } }, 'Spot Wildlife'),
    h('button', { type: 'button', onclick: () => {
      solarWind = Math.round(rnd(560, 820));
      storm = Math.round(rnd(6, 8));
      tilt = Math.round(rnd(20, 90));
      altitude = pick([95, 130, 230]);
      windDial.querySelector('input').value = solarWind;
      windDial.querySelector('b').textContent = `${solarWind} km/s`;
      stormDial.querySelector('input').value = storm;
      stormDial.querySelector('b').textContent = `Kp ${storm}`;
      tiltDial.querySelector('input').value = tilt;
      tiltDial.querySelector('b').textContent = `${tilt}°`;
      altDial.querySelector('input').value = altitude;
      altDial.querySelector('b').textContent = `${altitude} km`;
      sfx('magic');
      unlockNextFact();
      updatePill();
      toast('Solar storm surge! Watch the aurora curtains dance!');
    } }, 'Solar Surge!'),
  ),
);

view.append(hud, chemPill, dock);

// ---------- PROCEDURAL AURORA & CAMP RENDERING
function drawAurora(c, w, hh) {
  const { cols } = auroraPalette();
  const ribbons = 2 + Math.floor(storm * 0.55);
  const speed = (solarWind / 450) * (calm ? 0.18 : 1);
  const tiltRad = ((tilt - 50) / 50) * 0.22;
  const curtainH = hh * (0.18 + storm * 0.032);

  c.save();
  c.globalCompositeOperation = 'screen';
  for (let r = 0; r < ribbons; r++) {
    const col = cols[r % cols.length];
    const baseY = hh * (0.14 + r * 0.055);
    const stepX = w < 520 ? 18 : 12;
    const alpha = clamp(0.16 + storm * 0.045 - r * 0.02, 0.1, 0.45);

    for (let x = -20; x <= w + 20; x += stepX) {
      const wave1 = Math.sin(x * 0.0045 + t * speed * 0.7 + r * 1.9 + tilt * 0.04) * (24 + storm * 4);
      const wave2 = Math.cos(x * 0.011 - t * speed * 0.45 + r * 2.7) * (12 + (tilt / 100) * 18);
      const y = baseY + wave1 + wave2 + (x - w * 0.5) * tiltRad;
      const rayH = curtainH * (0.65 + 0.35 * Math.sin(x * 0.024 + t * speed * 1.6 + r));

      const grad = c.createLinearGradient(x, y, x, y - rayH);
      grad.addColorStop(0, col + '00');
      grad.addColorStop(0.22, col + Math.round(alpha * 255).toString(16).padStart(2, '0'));
      grad.addColorStop(0.75, cols[(r + 1) % cols.length] + Math.round(alpha * 140).toString(16).padStart(2, '0'));
      grad.addColorStop(1, col + '00');
      c.fillStyle = grad;
      c.fillRect(x, y - rayH, stepX + 2, rayH);
    }
  }
  c.restore();
}

function drawPine(c, x, y, h) {
  c.fillStyle = '#0e2536';
  for (let i = 0; i < 3; i++) {
    const ty = y - i * h * 0.28;
    const tw = h * (0.36 - i * 0.07);
    c.beginPath(); c.moveTo(x - tw, ty); c.lineTo(x, ty - h * 0.42); c.lineTo(x + tw, ty); c.closePath(); c.fill();
    // Frost snow cap on tips
    c.fillStyle = '#cbe4f888';
    c.beginPath(); c.moveTo(x - tw * 0.48, ty - h * 0.22); c.lineTo(x, ty - h * 0.42); c.lineTo(x + tw * 0.48, ty - h * 0.22); c.closePath(); c.fill();
    c.fillStyle = '#0e2536';
  }
}

function draw(c, w, hh, dt) {
  W = w; H = hh;
  t += calm ? dt * 0.25 : dt;
  const horizon = hh * 0.6;

  // Deep Arctic night sky
  const sg = c.createLinearGradient(0, 0, 0, horizon);
  sg.addColorStop(0, '#040a1c');
  sg.addColorStop(0.55, '#0b1c3d');
  sg.addColorStop(1, '#163458');
  c.fillStyle = sg;
  c.fillRect(0, 0, w, hh);

  // Twinkling polar stars
  for (let i = 0; i < 95; i++) {
    c.globalAlpha = 0.35 + 0.65 * Math.sin(t * 1.6 + i * 2.1);
    c.fillStyle = i % 7 === 0 ? '#b8f0ff' : '#fff8e0';
    c.beginPath();
    c.arc(hash(i) * w, hash(i + 50) * horizon * 0.94, 0.9 + hash(i + 9) * 1.5, 0, Math.PI * 2);
    c.fill();
  }
  c.globalAlpha = 1;

  // Shimmering Aurora Curtains!
  drawAurora(c, w, hh);

  // Snowy Arctic mountains
  c.fillStyle = '#152946';
  c.beginPath();
  c.moveTo(0, horizon + 10);
  c.lineTo(w * 0.14, horizon - 58); c.lineTo(w * 0.3, horizon - 18);
  c.lineTo(w * 0.48, horizon - 74); c.lineTo(w * 0.66, horizon - 20);
  c.lineTo(w * 0.84, horizon - 62); c.lineTo(w, horizon - 14);
  c.lineTo(w, horizon + 10); c.closePath(); c.fill();

  // Frozen lake band with soft aurora reflection!
  const { cols } = auroraPalette();
  const lg = c.createLinearGradient(0, horizon, 0, hh * 0.72);
  lg.addColorStop(0, '#183858');
  lg.addColorStop(0.5, cols[0] + '44');
  lg.addColorStop(1, '#1c3e5e');
  c.fillStyle = lg;
  c.fillRect(0, horizon, w, hh * 0.12);

  // Snowfield clearing
  const fg = c.createLinearGradient(0, hh * 0.68, 0, hh);
  fg.addColorStop(0, '#cde4f6');
  fg.addColorStop(0.55, '#9ec0dc');
  fg.addColorStop(1, '#789cb8');
  c.fillStyle = fg;
  c.beginPath();
  c.moveTo(0, hh * 0.7);
  c.quadraticCurveTo(w * 0.5, hh * 0.65, w, hh * 0.71);
  c.lineTo(w, hh); c.lineTo(0, hh); c.closePath(); c.fill();

  // Frosty pine trees along left & right treeline
  for (const [xf, yf, sz] of [[0.06, 0.72, 74], [0.14, 0.7, 58], [0.21, 0.71, 48], [0.8, 0.71, 52], [0.88, 0.7, 68], [0.95, 0.72, 78]]) {
    drawPine(c, w * xf, hh * yf, sz);
  }

  // Cosy glowing yellow expedition tent!
  const tx = w * 0.36, ty = hh * 0.76;
  const tg = c.createRadialGradient(tx, ty - 16, 8, tx, ty - 16, 78);
  tg.addColorStop(0, '#ffe88a66');
  tg.addColorStop(1, '#ffe88a00');
  c.fillStyle = tg;
  c.beginPath(); c.arc(tx, ty - 16, 78, 0, Math.PI * 2); c.fill();

  c.fillStyle = '#f2b838';
  c.beginPath(); c.moveTo(tx - 46, ty + 6); c.lineTo(tx - 6, ty - 44); c.lineTo(tx + 44, ty + 6); c.closePath(); c.fill();
  c.fillStyle = '#ffe58a';
  c.beginPath(); c.moveTo(tx - 6, ty - 44); c.lineTo(tx + 12, ty + 6); c.lineTo(tx + 44, ty + 6); c.closePath(); c.fill();
  // Open tent flap
  c.fillStyle = '#9a5418';
  c.beginPath(); c.moveTo(tx - 6, ty - 28); c.lineTo(tx - 16, ty + 6); c.lineTo(tx + 8, ty + 6); c.closePath(); c.fill();

  // Crackling campfire beside tent
  const fx0 = w * 0.52, fy0 = hh * 0.79;
  const flicker = calm ? 1 : 0.9 + Math.sin(t * 14) * 0.12;
  const fglow = c.createRadialGradient(fx0, fy0 - 6, 4, fx0, fy0 - 6, 62 * flicker);
  fglow.addColorStop(0, '#ffae4277');
  fglow.addColorStop(1, '#ffae4200');
  c.fillStyle = fglow;
  c.beginPath(); c.arc(fx0, fy0 - 6, 62 * flicker, 0, Math.PI * 2); c.fill();
  // Firewood logs
  c.strokeStyle = '#5a361e'; c.lineWidth = 5; c.lineCap = 'round';
  c.beginPath(); c.moveTo(fx0 - 14, fy0 + 5); c.lineTo(fx0 + 14, fy0 - 1); c.moveTo(fx0 - 12, fy0 - 1); c.lineTo(fx0 + 14, fy0 + 5); c.stroke();
  // Flame
  c.fillStyle = '#ff6e28';
  c.beginPath(); c.moveTo(fx0 - 10, fy0 + 1); c.quadraticCurveTo(fx0 - 6, fy0 - 20 * flicker, fx0, fy0 - 26 * flicker); c.quadraticCurveTo(fx0 + 8, fy0 - 18 * flicker, fx0 + 10, fy0 + 1); c.closePath(); c.fill();
  c.fillStyle = '#ffe678';
  c.beginPath(); c.moveTo(fx0 - 5, fy0 + 1); c.quadraticCurveTo(fx0, fy0 - 15 * flicker, fx0 + 5, fy0 + 1); c.closePath(); c.fill();

  // Steaming mug of cocoa when recently toasted!
  if (cocoaSteam > 0) {
    cocoaSteam -= dt;
    const mx = fx0 + 28, my = fy0 + 4;
    c.fillStyle = '#dc4438';
    c.beginPath(); c.roundRect(mx - 8, my - 10, 16, 13, 3); c.fill();
    c.strokeStyle = '#dc4438'; c.lineWidth = 2.5;
    c.beginPath(); c.arc(mx + 8, my - 4, 4, -1.4, 1.4); c.stroke();
    // Rising steam curls
    c.strokeStyle = '#ffffffaa'; c.lineWidth = 2;
    for (let i = -1; i <= 1; i++) {
      c.beginPath();
      c.moveTo(mx + i * 4, my - 13);
      c.quadraticCurveTo(mx + i * 4 + Math.sin(t * 4 + i) * 4, my - 22, mx + i * 4, my - 30);
      c.stroke();
    }
  }

  // Glowing Snow Lanterns!
  for (let i = 0; i < lanterns.length; i++) {
    const ln = lanterns[i];
    const lx = ln.x * w, ly = ln.y * hh;
    const pulse = 0.85 + Math.sin(t * 4 + i * 1.7) * 0.15;
    const glow = c.createRadialGradient(lx, ly - 8, 2, lx, ly - 8, 34 * pulse);
    glow.addColorStop(0, '#ffe888bb');
    glow.addColorStop(0.5, '#ffbe5544');
    glow.addColorStop(1, '#ffbe5500');
    c.fillStyle = glow;
    c.beginPath(); c.arc(lx, ly - 8, 34 * pulse, 0, Math.PI * 2); c.fill();
    // Pyramid of snowballs with warm candle core
    c.fillStyle = '#e8f4ff';
    for (const [dx, dy, r] of [[-8, 0, 5.5], [0, 1, 5.5], [8, 0, 5.5], [-4, -7, 5], [4, -7, 5], [0, -13, 4.5]]) {
      c.beginPath(); c.arc(lx + dx, ly + dy, r, 0, Math.PI * 2); c.fill();
    }
    c.fillStyle = '#ffe06a';
    c.beginPath(); c.arc(lx, ly - 4, 3.2, 0, Math.PI * 2); c.fill();
  }

  // Visiting Arctic Wildlife!
  visitorCooldown -= dt;
  if (!activeVisitor && visitorCooldown <= 0) {
    visitorCooldown = rnd(14, 24);
    spawnWildlife(false);
  }
  if (activeVisitor) {
    activeVisitor.x += activeVisitor.dir * activeVisitor.spd * dt * (calm ? 0.4 : 1);
    const vy = activeVisitor.spec.yFrac * hh;
    c.save();
    c.translate(activeVisitor.x, vy);
    activeVisitor.spec.draw(c, t, activeVisitor.dir);
    c.restore();
    if (activeVisitor.x < -80 || activeVisitor.x > w + 80) activeVisitor = null;
  }

  // Gentle falling snow crystals
  if (!calm) {
    c.fillStyle = '#ffffff88';
    for (let i = 0; i < 36; i++) {
      const sx = (hash(i + 3) * w + Math.sin(t * 0.7 + i) * 24) % w;
      const sy = (hash(i + 80) * hh + t * (16 + (i % 5) * 4)) % hh;
      c.beginPath(); c.arc((sx + w) % w, sy, 1.4 + (i % 2), 0, Math.PI * 2); c.fill();
    }
  }

  fx.draw(c, dt);
}

S = stage(view, draw);
updatePill();

S.canvas.addEventListener('pointerdown', (e) => {
  const r = S.canvas.getBoundingClientRect();
  const x = e.clientX - r.left, y = e.clientY - r.top;

  // Tap Arctic wildlife?
  if (activeVisitor && Math.hypot(x - activeVisitor.x, y - activeVisitor.spec.yFrac * H) < 48) {
    const sp = activeVisitor.spec;
    const isNew = !seenWild.has(sp.id);
    if (isNew) {
      seenWild.add(sp.id);
      save.set('wildlife', [...seenWild]);
      sound.win();
    } else {
      sfx(sp.sfx, { vol: 0.75 });
    }
    fx.burst(activeVisitor.x, sp.yFrac * H, { n: 22, colours: ['#70ffc8', '#fff4a0', '#b8e8ff'] });
    if (sp.id === 'reindeer') unlockFact('f14');
    if (sp.id === 'arctic-fox') unlockFact('f16');
    if (sp.id === 'polar-bear') unlockFact('f17');
    if (sp.id === 'snowy-owl') unlockFact('f11');
    modal(sp.name,
      h('p', sp.fact),
      h('div', { class: 'row' }, sayButton(() => `${sp.name}. ${sp.fact}`)),
    );
    return;
  }

  // Tap campfire to toast cocoa!
  if (Math.hypot(x - W * 0.52, y - H * 0.79) < 42) {
    toastCocoa();
    return;
  }

  // Tap snowy ground to build a snow lantern!
  if (y > H * 0.74 && y < H * 0.91) {
    addSnowLantern(x / W, y / H);
    return;
  }

  // Tap the aurora sky for a sparkle & polar science fact!
  sfx('twinkle', { rate: rnd(0.85, 1.3), vol: 0.55 });
  fx.burst(x, y, { n: 14, colours: auroraPalette().cols });
  unlockNextFact();
});
