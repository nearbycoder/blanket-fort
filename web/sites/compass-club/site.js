import { h, $, ready, stage, drag, button, save, sound, toast, sayButton, clamp, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { BEARINGS, MAPS } from './maps.js';

await ready;

const stamped = new Set(await save.get('stamped', []));
const fx = sparks();

const state = {
  mapIdx: 0,
  questIdx: 0,
  stepIdx: 0,
  playerCol: 2,
  playerRow: 2,
  animCol: 2,
  animRow: 2,
  dialDeg: 0,
  needleDeg: 0,
  trail: [],
};

let landmarkHits = [];
let t = 0;

function curMap() { return MAPS[state.mapIdx]; }
function curQuest() { return curMap().quests[state.questIdx]; }
function curStep() { return curQuest().steps[state.stepIdx]; }
function findLandmark(id) { return curMap().landmarks.find((l) => l.id === id); }

function loadQuest() {
  const q = curQuest();
  const start = findLandmark(q.start);
  state.stepIdx = 0;
  state.playerCol = start.col;
  state.playerRow = start.row;
  state.animCol = start.col;
  state.animRow = start.row;
  state.trail = [{ col: start.col, row: start.row }];
  renderAll();
}

function nearestBearing(deg) {
  const norm = ((deg % 360) + 360) % 360;
  let best = BEARINGS[0], diff = 999;
  for (const b of BEARINGS) {
    const d = Math.min(Math.abs(norm - b.deg), 360 - Math.abs(norm - b.deg));
    if (d < diff) { diff = d; best = b; }
  }
  return best;
}

function directionBetween(c1, r1, c2, r2) {
  const dx = Math.sign(c2 - c1), dy = Math.sign(r2 - r1);
  return BEARINGS.find((b) => b.dx === dx && b.dy === dy)?.id || 'N';
}

function handleLandmarkClick(lm) {
  const step = curStep();
  if (!step) return;
  if (lm.id === step.to) {
    state.playerCol = lm.col;
    state.playerRow = lm.row;
    state.trail.push({ col: lm.col, row: lm.row });
    state.stepIdx++;
    sfx('stamp', { vol: 0.65 });

    const r = mapWrap.getBoundingClientRect();
    const hit = landmarkHits.find((h0) => h0.lm.id === lm.id);
    if (hit) fx.burst(hit.x, hit.y, { n: 24, colours: ['#ffd56b', '#2d9e64', '#fff', '#ff6b4a'] });

    if (state.stepIdx >= curQuest().steps.length) {
      const q = curQuest();
      const fresh = !stamped.has(q.id);
      if (fresh) {
        stamped.add(q.id);
        save.set('stamped', [...stamped]);
      }
      const mapDone = curMap().quests.every((x) => stamped.has(x.id));
      if (fresh && stamped.size === 24) {
        sound.win();
        toast('All 24 Orienteering Quests stamped! Master of the Compass Club!', 5200);
      } else if (fresh && mapDone) {
        sfx('level-up');
        toast(`Badge Earned: ${curMap().badge}!`, 4200);
      } else {
        sfx('good');
        toast(`Checkpoint stamped: ${lm.name}!`, 2800);
      }
    } else {
      toast(`Reached ${lm.name}! Follow the next step!`, 2600);
    }
    renderAll();
  } else {
    sfx('bad');
    const target = findLandmark(step.to);
    const dir = directionBetween(state.playerCol, state.playerRow, target.col, target.row);
    toast(`Not ${lm.name}! Try dialing ${dir} on your compass from your pin!`, 2800);
  }
}

// ---------- Map Canvas Drawing
function drawLandmarkIcon(c, x, y, lm, isPlayer, isVisited) {
  c.save();
  c.translate(x, y);
  // Pin circle
  c.fillStyle = isVisited ? '#2d9e64' : lm.color;
  c.strokeStyle = isPlayer ? '#ffe56b' : '#fff';
  c.lineWidth = isPlayer ? 4 : 2.5;
  c.beginPath();
  c.arc(0, 0, isPlayer ? 17 : 14, 0, Math.PI * 2);
  c.fill();
  c.stroke();

  // Crisp icon glyph
  c.fillStyle = '#fff';
  c.strokeStyle = '#fff';
  c.lineWidth = 2;
  if (lm.icon === 'tower') {
    c.fillRect(-3, -6, 6, 12);
    c.beginPath(); c.moveTo(-6, -6); c.lineTo(0, -10); c.lineTo(6, -6); c.closePath(); c.fill();
  } else if (lm.icon === 'tent') {
    c.beginPath(); c.moveTo(0, -8); c.lineTo(8, 6); c.lineTo(-8, 6); c.closePath(); c.fill();
  } else if (lm.icon === 'tree') {
    c.beginPath(); c.moveTo(0, -9); c.lineTo(7, 2); c.lineTo(-7, 2); c.closePath(); c.fill();
    c.fillRect(-2, 2, 4, 5);
  } else if (lm.icon === 'water') {
    c.beginPath(); c.arc(0, 1, 6, 0, Math.PI * 2); c.stroke();
  } else if (lm.icon === 'peak') {
    c.beginPath(); c.moveTo(-8, 6); c.lineTo(0, -8); c.lineTo(8, 6); c.closePath(); c.stroke();
  } else if (lm.icon === 'boat') {
    c.beginPath(); c.moveTo(-8, 1); c.lineTo(8, 1); c.lineTo(5, 6); c.lineTo(-5, 6); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(0, 1); c.lineTo(0, -7); c.lineTo(6, -2); c.closePath(); c.fill();
  } else if (lm.icon === 'bridge') {
    c.beginPath(); c.arc(0, 5, 7, Math.PI, 0); c.stroke();
    c.beginPath(); c.moveTo(-8, -2); c.lineTo(8, -2); c.stroke();
  } else if (lm.icon === 'mill') {
    c.beginPath(); c.moveTo(-6, -6); c.lineTo(6, 6); c.moveTo(6, -6); c.lineTo(-6, 6); c.stroke();
  } else {
    c.beginPath(); c.arc(0, 0, 5, 0, Math.PI * 2); c.fill();
  }

  // Label pill
  c.font = '700 11px "Andika", sans-serif';
  const tw = c.measureText(lm.name).width + 10;
  c.fillStyle = '#14291ecc';
  c.beginPath(); c.roundRect(-tw / 2, 16, tw, 16, 6); c.fill();
  c.fillStyle = '#fff';
  c.textAlign = 'center';
  c.fillText(lm.name, 0, 28);
  c.restore();
}

function drawMap(c, w, h, dt) {
  t += dt;
  const map = curMap();
  const th = map.theme;

  state.animCol += (state.playerCol - state.animCol) * Math.min(1, dt * 8);
  state.animRow += (state.playerRow - state.animRow) * Math.min(1, dt * 8);

  const padL = 34, padR = 26, padT = 32, padB = 44;
  const cellW = (w - padL - padR) / 5;
  const cellH = (h - padT - padB) / 4;
  const gx = (col) => padL + col * cellW;
  const gy = (row) => padT + row * cellH;

  // Water backdrop + gentle wave ripples
  c.fillStyle = th.water;
  c.fillRect(0, 0, w, h);
  c.strokeStyle = '#ffffff22';
  c.lineWidth = 2;
  for (let i = 0; i < 6; i++) {
    const wy = 24 + i * (h / 6);
    c.beginPath();
    for (let x = 0; x <= w; x += 28) {
      const y = wy + Math.sin(x * 0.03 + t * (calm ? 0 : 1.1) + i) * 3;
      if (x === 0) c.moveTo(x, y); else c.lineTo(x, y);
    }
    c.stroke();
  }

  // Island / Terrain shape
  const icx = gx(2.5), icy = gy(2.0);
  const irx = cellW * 2.85, iry = cellH * 2.35;
  c.fillStyle = th.shore;
  c.beginPath(); c.ellipse(icx, icy, irx + 12, iry + 10, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = th.land;
  c.beginPath(); c.ellipse(icx, icy, irx, iry, 0, 0, Math.PI * 2); c.fill();

  // Contour elevation rings
  map.contours.forEach((ring, idx) => {
    const rx = ring.rx * cellW, ry = ring.ry * cellH;
    const cx = gx(ring.cx), cy = gy(ring.cy);
    c.fillStyle = idx % 2 === 0 ? th.hill + '88' : th.hill + 'cc';
    c.strokeStyle = th.contour;
    c.lineWidth = 2;
    c.setLineDash([6, 4]);
    c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    c.setLineDash([]);
    c.fillStyle = '#14291ecc';
    c.font = '700 10px "Andika", sans-serif';
    c.textAlign = 'center';
    c.fillText(ring.elev, cx, cy - ry + 12);
  });

  // Coordinate grid (A-F, 1-5)
  c.strokeStyle = '#19342624';
  c.lineWidth = 1;
  c.font = '700 11px "Andika", sans-serif';
  c.fillStyle = '#ffffffdd';
  c.textAlign = 'center';
  const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
  for (let col = 0; col <= 5; col++) {
    const x = gx(col);
    c.beginPath(); c.moveTo(x, padT - 6); c.lineTo(x, h - padB + 6); c.stroke();
    c.fillText(letters[col], x, 18);
  }
  c.textAlign = 'left';
  for (let row = 0; row <= 4; row++) {
    const y = gy(row);
    c.beginPath(); c.moveTo(padL - 6, y); c.lineTo(w - padR + 6, y); c.stroke();
    c.fillText(String(row + 1), 10, y + 4);
  }

  // Compass bearing sightline ray from Explorer!
  const px = gx(state.animCol), py = gy(state.animRow);
  const rad = ((state.dialDeg - 90) * Math.PI) / 180;
  c.save();
  c.strokeStyle = '#ffe56bcc';
  c.lineWidth = 3;
  c.setLineDash([8, 6]);
  c.beginPath();
  c.moveTo(px, py);
  c.lineTo(px + Math.cos(rad) * Math.max(w, h), py + Math.sin(rad) * Math.max(w, h));
  c.stroke();
  c.setLineDash([]);
  // 100m tick circles along ray
  const b = nearestBearing(state.dialDeg);
  c.fillStyle = '#ffe56b';
  for (let s = 1; s <= 4; s++) {
    const tx = gx(state.playerCol + b.dx * s);
    const ty = gy(state.playerRow + b.dy * s);
    if (tx >= padL - 10 && tx <= w - padR + 10 && ty >= padT - 10 && ty <= h - padB + 10) {
      c.beginPath(); c.arc(tx, ty, 4, 0, Math.PI * 2); c.fill();
    }
  }
  c.restore();

  // Walked trail line
  if (state.trail.length > 1) {
    c.strokeStyle = '#ff6b4a';
    c.lineWidth = 4;
    c.beginPath();
    state.trail.forEach((pt, i) => {
      if (i === 0) c.moveTo(gx(pt.col), gy(pt.row));
      else c.lineTo(gx(pt.col), gy(pt.row));
    });
    c.stroke();
  }

  // Landmarks
  landmarkHits = [];
  for (const lm of map.landmarks) {
    const lx = gx(lm.col), ly = gy(lm.row);
    landmarkHits.push({ lm, x: lx, y: ly });
    const isPlayer = lm.col === state.playerCol && lm.row === state.playerRow;
    const isVisited = state.trail.some((pt) => pt.col === lm.col && pt.row === lm.row);
    drawLandmarkIcon(c, lx, ly, lm, isPlayer, isVisited);
  }

  // Explorer Beacon ring on active location
  const pulse = calm ? 22 : 20 + Math.sin(t * 4.5) * 4;
  c.strokeStyle = '#ffe56b';
  c.lineWidth = 3;
  c.beginPath(); c.arc(px, py, pulse, 0, Math.PI * 2); c.stroke();

  // On-map North Arrow (top-right)
  c.fillStyle = '#14291ecc';
  c.beginPath(); c.arc(w - 28, 28, 18, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#dc3f38';
  c.beginPath(); c.moveTo(w - 28, 13); c.lineTo(w - 23, 28); c.lineTo(w - 33, 28); c.closePath(); c.fill();
  c.fillStyle = '#fff';
  c.font = '700 10px "Andika", sans-serif';
  c.textAlign = 'center';
  c.fillText('N', w - 28, 41);

  // Scale Bar (bottom-left)
  const sbY = h - 18;
  c.fillStyle = '#14291ecc';
  c.beginPath(); c.roundRect(10, sbY - 14, cellW * 2 + 24, 24, 8); c.fill();
  c.fillStyle = '#fff';
  c.fillRect(22, sbY - 4, cellW, 6);
  c.fillStyle = '#ffd56b';
  c.fillRect(22 + cellW, sbY - 4, cellW, 6);
  c.fillStyle = '#fff';
  c.font = '700 10px "Andika", sans-serif';
  c.textAlign = 'left';
  c.fillText('0', 20, sbY - 6);
  c.textAlign = 'center';
  c.fillText('100m', 22 + cellW, sbY - 6);
  c.fillText('200m', 22 + cellW * 2, sbY - 6);

  fx.draw(c, dt);
}

// ---------- Interactive Brass Compass Canvas
function drawCompass(c, w, h, dt) {
  const cx = w * 0.5, cy = h * 0.5, r = Math.min(w, h) * 0.45;
  c.clearRect(0, 0, w, h);

  // Gentle real needle wobble around North (0 deg)
  const wobble = calm ? 0 : Math.sin(t * 2.2) * 2.5;
  state.needleDeg += (wobble - state.needleDeg) * Math.min(1, dt * 6);

  // Brass bezel
  const grad = c.createRadialGradient(cx - 12, cy - 12, 8, cx, cy, r);
  grad.addColorStop(0, '#ffe394');
  grad.addColorStop(0.75, '#d49d2c');
  grad.addColorStop(1, '#85590c');
  c.fillStyle = grad;
  c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.fill();

  // Cream dial face
  c.fillStyle = '#fdf8ea';
  c.beginPath(); c.arc(cx, cy, r * 0.82, 0, Math.PI * 2); c.fill();

  // Degree ticks & 8 labels
  c.font = '700 11px "Andika", sans-serif';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  for (const b of BEARINGS) {
    const a = ((b.deg - 90) * Math.PI) / 180;
    const isCard = b.id.length === 1;
    c.fillStyle = b.id === 'N' ? '#dc3f38' : '#1d2350';
    c.fillText(b.id, cx + Math.cos(a) * (r * 0.64), cy + Math.sin(a) * (r * 0.64));
    c.strokeStyle = '#1d235055';
    c.lineWidth = isCard ? 2 : 1;
    c.beginPath();
    c.moveTo(cx + Math.cos(a) * (r * 0.74), cy + Math.sin(a) * (r * 0.74));
    c.lineTo(cx + Math.cos(a) * (r * 0.82), cy + Math.sin(a) * (r * 0.82));
    c.stroke();
  }

  // Magnetic North needle (subtle behind bearing pointer)
  c.save();
  c.translate(cx, cy);
  c.rotate((state.needleDeg * Math.PI) / 180);
  c.fillStyle = '#dc3f3844';
  c.beginPath(); c.moveTo(0, -r * 0.48); c.lineTo(5, 0); c.lineTo(-5, 0); c.closePath(); c.fill();
  c.restore();

  // Explorer's dialed bearing arrow (bright orange-gold!)
  c.save();
  c.translate(cx, cy);
  c.rotate((state.dialDeg * Math.PI) / 180);
  c.fillStyle = '#d94e2a';
  c.beginPath(); c.moveTo(0, -r * 0.56); c.lineTo(8, 6); c.lineTo(0, 0); c.lineTo(-8, 6); c.closePath(); c.fill();
  c.fillStyle = '#2d4b7a';
  c.beginPath(); c.moveTo(0, r * 0.44); c.lineTo(5, 0); c.lineTo(-5, 0); c.closePath(); c.fill();
  c.restore();

  // Centre brass pin
  c.fillStyle = '#d49d2c';
  c.beginPath(); c.arc(cx, cy, 5, 0, Math.PI * 2); c.fill();
}

// ---------- UI Construction
const main = $('#main');
const stampsEl = h('div', { class: 'cc-stamps' });
const mapsEl = h('div', { class: 'cc-maps' });
const qbarEl = h('div', { class: 'cc-qbar' });
const mapWrap = h('div', { class: 'cc-stage' });
const dialWrap = h('div', { class: 'cc-dial-wrap' });
const clueBox = h('div', { class: 'cc-clue' });
const dirGrid = h('div', { class: 'cc-dirs' });
const bearingLabel = h('strong');
const nextBtnWrap = h('div', { class: 'row' });
const legendEl = h('div', { class: 'cc-legend' });

function setDial(deg) {
  state.dialDeg = ((Math.round(deg / 45) * 45) % 360 + 360) % 360;
  renderCompassPanel();
}

function renderCompassPanel() {
  const b = nearestBearing(state.dialDeg);
  bearingLabel.textContent = `Compass Bearing: ${b.name} (${b.id} • ${b.deg}°)`;
  dirGrid.replaceChildren(
    ...BEARINGS.map((br) => h('button', {
      type: 'button',
      class: 'cc-dir',
      'aria-pressed': String(br.id === b.id),
      onclick: () => { sfx('tick'); setDial(br.deg); },
    }, br.id)),
  );
}

function renderAll() {
  const badges = MAPS.filter((m) => m.quests.every((q) => stamped.has(q.id))).length;
  stampsEl.textContent = `Checkpoints: ${stamped.size}/24  •  Badges: ${badges}/4`;

  mapsEl.replaceChildren(
    ...MAPS.map((m, idx) => {
      const n = m.quests.filter((q) => stamped.has(q.id)).length;
      return h('button', {
        type: 'button',
        class: 'cc-map-btn',
        'aria-pressed': String(idx === state.mapIdx),
        onclick: () => {
          sfx('page');
          state.mapIdx = idx;
          state.questIdx = 0;
          loadQuest();
        },
      }, m.name, h('small', n === 6 ? `★ ${m.badge}` : `${n}/6 quests`));
    }),
  );

  const m = curMap();
  qbarEl.replaceChildren(
    ...m.quests.map((q, idx) => h('button', {
      type: 'button',
      class: `cc-qnum ${stamped.has(q.id) ? 'done' : ''}`,
      'aria-pressed': String(idx === state.questIdx),
      onclick: () => {
        sfx('tap');
        state.questIdx = idx;
        loadQuest();
      },
    }, `${idx + 1}${stamped.has(q.id) ? ' ✓' : ''}`)),
  );

  const q = curQuest();
  const doneNow = state.stepIdx >= q.steps.length;
  const step = curStep();
  const clueText = doneNow ? `Quest Complete! You navigated ${m.name} like a true explorer!` : step.hint;

  clueBox.replaceChildren(
    h('div', { class: 'cc-clue-head' },
      h('h2', q.title),
      sayButton(() => `${q.title}. ${clueText}`),
    ),
    h('p', clueText),
    h('div', { class: 'cc-steps' },
      q.steps.map((_, i) => h('span', {
        class: `cc-step ${i < state.stepIdx ? 'ok' : i === state.stepIdx ? 'now' : ''}`,
      }, i < state.stepIdx ? `Leg ${i + 1} ✓` : `Leg ${i + 1}`)),
    ),
  );

  nextBtnWrap.replaceChildren(
    ...(doneNow
      ? [
          button(state.questIdx < 5 ? 'Next Quest →' : 'Try Another Map →', () => {
            sfx('page');
            if (state.questIdx < 5) state.questIdx++;
            else { state.mapIdx = (state.mapIdx + 1) % MAPS.length; state.questIdx = 0; }
            loadQuest();
          }, { class: 'btn', style: 'width:100%' }),
        ]
      : [
          button('Reset Quest', () => { sfx('click-switch'); loadQuest(); }, { class: 'btn soft', style: 'width:100%' }),
        ]),
  );

  // Legend
  legendEl.replaceChildren(
    h('div', { class: 'cc-leg-item' }, h('span', { class: 'cc-leg-dot', style: 'background:#ffe56b' }), 'Yellow Ray = Dialed Bearing'),
    h('div', { class: 'cc-leg-item' }, h('span', { class: 'cc-leg-dot', style: 'background:#2d9e64' }), 'Green Pin = Visited'),
    h('div', { class: 'cc-leg-item' }, h('span', { class: 'cc-leg-dot', style: `background:${m.theme.contour}` }), 'Dashed Rings = Elevation'),
    h('div', { class: 'cc-leg-item' }, h('span', { class: 'cc-leg-dot', style: 'background:#d94e2a' }), '1 Grid Step = 100 m'),
  );

  renderCompassPanel();
}

main.append(
  h('div', { class: 'wrap' },
    h('div', { class: 'cc-top' }, h('h1', 'Compass Club'), stampsEl),
    mapsEl,
    qbarEl,
    h('div', { class: 'cc-grid' },
      h('div', { class: 'cc-stage-card' }, mapWrap),
      h('div', { class: 'cc-panel' },
        clueBox,
        h('div', { class: 'cc-compass-box' }, bearingLabel, dialWrap, dirGrid),
        nextBtnWrap,
      ),
    ),
    legendEl,
  ),
);

const mapStage = stage(mapWrap, drawMap);
const dialStage = stage(dialWrap, drawCompass);

mapStage.canvas.addEventListener('click', (e) => {
  const r = mapStage.canvas.getBoundingClientRect();
  const x = e.clientX - r.left, y = e.clientY - r.top;
  let hit = null, best = 36;
  for (const h0 of landmarkHits) {
    const d = Math.hypot(x - h0.x, y - h0.y);
    if (d < best) { best = d; hit = h0; }
  }
  if (hit) handleLandmarkClick(hit.lm);
});

const dragDial = (x, y) => {
  const r = dialStage.canvas.getBoundingClientRect();
  const ang = (Math.atan2(y - r.height * 0.5, x - r.width * 0.5) * 180) / Math.PI + 90;
  setDial(ang);
};
drag(dialStage.canvas, {
  down(x, y) { sfx('tick'); dragDial(x, y); },
  move(x, y) { dragDial(x, y); },
});

loadQuest();
