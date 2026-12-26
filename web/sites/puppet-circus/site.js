import { h, $, ready, stage, button, save, sound, score, toast, rnd, clamp, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { CURTAINS, ACTS, KIND_NAMES, drawFleaAcrobat } from './acts.js';

await ready;

// Persistent Flea Circus state
let ratings = await save.get('ratings', {}); // { [actId]: 1..3 }
let curtainId = await save.get('curtainId', 'crimson');
if (!CURTAINS.some((c) => c.id === curtainId)) curtainId = 'crimson';

let actIdx = 0;
let modalOpen = false;
let t = 0;

// Current act live play state
let st = null;
const fx = sparks();

function totalStars() {
  return Object.values(ratings).reduce((a, b) => a + b, 0);
}

function startAct(idx, announce = true) {
  actIdx = idx;
  const act = ACTS[actIdx];
  st = {
    act,
    phase: 'play', // play | won
    hits: 0,
    misses: 0,
    swing: 0,
    leapAnim: 0,
    // tightrope
    progress: 0,
    tilt: 0,
    tiltVel: 0,
    // cannon
    aim: 0,
    hoopY: 205,
    flight: null,
    // juggle
    ballY: 75,
    ballSpeed: 135 * act.speed,
    ballCol: '#ff7597',
    // teeter
    dropPos: 0,
    flipAnim: 0,
    // ribbon
    target: { x: 460, y: 220 },
    trail: [],
    spotlight: 0,
  };
  if (announce) {
    sfx('drum-roll', { vol: 0.55 });
  }
  renderAll();
}

function finishAct() {
  if (st.phase === 'won') return;
  st.phase = 'won';
  const earned = st.misses === 0 ? 3 : st.misses <= 2 ? 2 : 1;
  const prev = ratings[st.act.id] ?? 0;
  if (earned > prev) {
    ratings[st.act.id] = earned;
    save.set('ratings', ratings);
    score('puppet-circus', totalStars()).catch(() => null);
  }
  sound.win();
  sfx('applause', { vol: 0.7 });
  fx.burst(420, 220, { n: 32, shapes: ['star', 'heart'], colours: ['#ffd86b', '#ff6b8b', '#7ce6a8', '#7cc4ff'] });
  toast(`Bravo! ${st.act.name} earned ${'★'.repeat(earned)}${'☆'.repeat(3 - earned)}!`);
  renderAll();
}

function hitSuccess(x, y, label) {
  st.hits++;
  sfx('star', { vol: 0.65 });
  fx.burst(x, y, { n: 14, shapes: ['star'], colours: ['#ffd86b', '#ff85b3', '#7ce6a8'] });
  fx.words(x, y - 26, label ?? 'Bravo!', '#ffd86b', 18);
  if (st.hits >= st.act.goal) finishAct();
  else renderHud();
}

function gentleMiss(x, y, hint) {
  st.misses++;
  sfx('boing', { vol: 0.45 });
  fx.words(x, y - 24, hint ?? 'Whoops—try again!', '#ff9eb5', 16);
  renderHud();
}

// ---------------- Act Actions ----------------
function triggerAction(dir = 0) {
  if (!st || modalOpen) return;
  if (st.phase === 'won') {
    startAct((actIdx + 1) % ACTS.length);
    return;
  }
  const a = st.act;
  if (a.kind === 'trapeze') {
    // Golden zone is near swing peak (Math.sin(st.swing) > 1 - zone*2)
    const s = Math.sin(st.swing);
    st.leapAnim = 0.55;
    if (s > 1 - a.zone * 2.1) {
      hitSuccess(540, 175, 'Soaring Catch!');
    } else {
      gentleMiss(420, 210, 'Wait for the golden hoop!');
    }
  } else if (a.kind === 'tightrope') {
    st.tiltVel += dir * 1.45;
    sfx('tap', { vol: 0.4 });
  } else if (a.kind === 'cannon') {
    const aimVal = Math.sin(st.aim);
    st.flight = { t: 0, ok: Math.abs(aimVal) < a.zone };
    sfx('pop', { vol: 0.65, rate: 0.75 });
    if (st.flight.ok) {
      hitSuccess(575, st.hoopY, 'Bullseye Hoop!');
    } else {
      gentleMiss(420, 210, 'Aim at the glowing ring!');
    }
  } else if (a.kind === 'juggle') {
    const dist = Math.abs(st.ballY - 315);
    if (dist <= a.zone) {
      st.ballY = 75;
      st.ballCol = ['#ff6b8b', '#ffd43b', '#7ce6a8', '#7cc4ff'][st.hits % 4];
      hitSuccess(420, 300, 'Nice Catch!');
    } else {
      gentleMiss(420, 300, 'Wait for the golden ring!');
    }
  } else if (a.kind === 'teeter') {
    const pos = Math.abs(Math.sin(st.dropPos));
    st.flipAnim = 0.65;
    if (pos > 1 - a.zone * 1.8) {
      hitSuccess(535, 195, 'Super Flip!');
    } else {
      gentleMiss(380, 285, 'Tap when the jumper hits!');
    }
  } else if (a.kind === 'ribbon') {
    // Keyboard/button shortcut taps current glowing mark!
    hitRibbonTarget();
  }
}

function hitRibbonTarget() {
  if (!st || st.phase !== 'play' || st.act.kind !== 'ribbon') return;
  const tx = st.target.x, ty = st.target.y;
  st.trail.push({ x: tx, y: ty, life: 1.6 });
  st.target = { x: rnd(215, 625), y: rnd(135, 325) };
  hitSuccess(tx, ty, 'Swirl!');
}

addEventListener('keydown', (e) => {
  if (modalOpen) return;
  if (e.code === 'Space' || e.code === 'Enter') { e.preventDefault(); triggerAction(0); }
  if (e.code === 'ArrowLeft' || e.key === 'a') triggerAction(-1);
  if (e.code === 'ArrowRight' || e.key === 'd') triggerAction(1);
});

// ---------------- Layout & Modals ----------------
const topBar = h('div', { class: 'fc-top' });
const hudEl = h('div', { class: 'fc-hud' });
const stageWrap = h('div', { class: 'fc-stage' }, hudEl);
const controlsEl = h('div', { class: 'fc-controls' });
const modalHost = h('div', { class: 'fc-modal', hidden: true });
const root = h('div', { class: 'fc-root' }, topBar, stageWrap, controlsEl, modalHost);
$('#main').append(root);

function renderHud() {
  if (!st) return;
  const a = st.act;
  if (st.phase === 'won') {
    const s = ratings[a.id] ?? 3;
    hudEl.textContent = `${a.name} Complete! ${'★'.repeat(s)} — Tap Next Act for more big-top magic!`;
  } else if (a.kind === 'tightrope') {
    hudEl.textContent = `${a.num}/18 ${a.name} · ${Math.round(st.progress)}% across · ${a.tip}`;
  } else {
    hudEl.textContent = `${a.num}/18 ${a.name} · ${st.hits}/${a.goal} · ${a.tip}`;
  }
}

function renderAll() {
  const act = st.act;
  const completed = Object.keys(ratings).length;
  topBar.replaceChildren(
    h('div', { class: 'fc-pills' },
      h('span', { class: 'fc-pill' }, h('b', `★ ${totalStars()}/54`), 'Circus Stars'),
      h('span', { class: 'fc-pill' }, h('b', `${completed}/18`), 'Big-Top Acts'),
      h('span', { class: 'fc-pill' }, `${KIND_NAMES[act.kind]} · ${act.star}`),
    ),
    h('div', { class: 'row', style: 'gap:6px' },
      button('18 Acts & Curtains', () => { modalOpen = true; sfx('open'); renderModal(); }, { class: 'btn' }),
      button('Replay Act', () => startAct(actIdx), { class: 'btn soft' }),
    ),
  );

  renderHud();

  if (st.phase === 'won') {
    controlsEl.replaceChildren(
      button('Replay for ★★★', () => startAct(actIdx), { class: 'btn soft' }),
      button('Next Big-Top Act →', () => startAct((actIdx + 1) % ACTS.length), { class: 'btn fc-big' }),
    );
  } else if (act.kind === 'tightrope') {
    controlsEl.replaceChildren(
      button('← Lean Left', () => triggerAction(-1), { class: 'btn fc-big' }),
      button('Lean Right →', () => triggerAction(1), { class: 'btn fc-big' }),
    );
  } else if (act.kind === 'ribbon') {
    controlsEl.replaceChildren(
      button('Twirl to Star ★', () => hitRibbonTarget(), { class: 'btn fc-big' }),
    );
  } else {
    const labels = { trapeze: 'LEAP NOW!', cannon: 'LAUNCH!', juggle: 'CATCH!', teeter: 'FLIP NOW!' };
    controlsEl.replaceChildren(
      button(labels[act.kind] ?? 'GO!', () => triggerAction(0), { class: 'btn fc-big' }),
    );
  }
}

function renderModal() {
  if (!modalOpen) { modalHost.hidden = true; return; }
  modalHost.hidden = false;
  modalHost.replaceChildren(
    h('div', { class: 'fc-sheet' },
      h('div', { class: 'fc-head' },
        h('h2', `Flea Circus Programme (${Object.keys(ratings).length}/18 Acts · ★ ${totalStars()}/54)`),
        button('Back to Ring', () => { modalOpen = false; sfx('close'); renderModal(); }, { class: 'btn' }),
      ),
      h('div',
        h('strong', { style: 'display:block;margin-bottom:6px;color:#ffd86b' }, 'Suitcase Tent Curtains'),
        h('div', { class: 'curtain-row' },
          ...CURTAINS.map((cu) => h('button', {
            type: 'button', class: 'curt-btn', style: `background:${cu.main}`, 'aria-pressed': String(curtainId === cu.id),
            onclick: () => { curtainId = cu.id; save.set('curtainId', curtainId); sfx('stitch'); renderModal(); },
          }, cu.name)),
        ),
      ),
      h('div', { class: 'act-grid' },
        ...ACTS.map((a, i) => {
          const r = ratings[a.id] ?? 0;
          return h('button', {
            type: 'button', class: 'act-card' + (i === actIdx ? ' active' : ''),
            onclick: () => { modalOpen = false; renderModal(); startAct(i); },
          },
            h('small', { style: 'color:#ffd86b;font-weight:700' }, `#${a.num} · ${KIND_NAMES[a.kind]}`),
            h('strong', a.name),
            h('small', `Starring ${a.star}`),
            h('span', { class: 'act-stars' }, `${'★'.repeat(r)}${'☆'.repeat(3 - r)}`),
          );
        }),
      ),
    ),
  );
}

// ---------------- Victorian Velvet-Suitcase Big-Top Canvas ----------------
const STAGE_W = 840;
const STAGE_H = 440;
let sc = 1, ox = 0, oy = 0;

function stepAct(dt) {
  if (!st || modalOpen || st.phase !== 'play') return;
  const a = st.act;
  const speedMul = calm ? 0.72 : 1;

  if (a.kind === 'trapeze') {
    st.swing += dt * a.speed * speedMul;
    if (st.leapAnim > 0) st.leapAnim = Math.max(0, st.leapAnim - dt);
  } else if (a.kind === 'tightrope') {
    // Gentle wobble + forward walk!
    const breeze = Math.sin(t * 2.1 * a.sway) * 0.65 * a.sway;
    st.tiltVel += (breeze + st.tilt * 0.9) * dt * speedMul;
    st.tiltVel *= 0.96;
    st.tilt += st.tiltVel * dt;
    if (Math.abs(st.tilt) > 1.05) {
      // Gentle bounce back instead of harsh game over!
      st.tilt = clamp(st.tilt, -0.7, 0.7);
      st.tiltVel = -st.tiltVel * 0.4;
      gentleMiss(200 + st.progress * 4.4, 210, 'Steady!');
    } else {
      st.progress += dt * 15 * a.speed * speedMul;
      if (st.progress >= 100) { st.progress = 100; finishAct(); }
      else if (Math.random() < dt * 4) renderHud();
    }
  } else if (a.kind === 'cannon') {
    st.aim += dt * a.speed * speedMul;
    st.hoopY = 200 + Math.sin(t * 1.4) * (a.num === 7 ? 12 : 42);
    if (st.flight) {
      st.flight.t += dt * 2.2;
      if (st.flight.t > 1) st.flight = null;
    }
  } else if (a.kind === 'juggle') {
    st.ballY += st.ballSpeed * dt * speedMul;
    if (st.ballY > 380) {
      st.ballY = 75;
      gentleMiss(420, 320, 'Catch it in the ring!');
    }
  } else if (a.kind === 'teeter') {
    st.dropPos += dt * a.speed * speedMul;
    if (st.flipAnim > 0) st.flipAnim = Math.max(0, st.flipAnim - dt);
  } else if (a.kind === 'ribbon') {
    for (let i = st.trail.length - 1; i >= 0; i--) {
      st.trail[i].life -= dt;
      if (st.trail[i].life <= 0) st.trail.splice(i, 1);
    }
  }
}

function drawSuitcaseStage(c, w, hh, dt) {
  t += dt;
  stepAct(dt);

  sc = Math.min((w - 10) / STAGE_W, (hh - 10) / STAGE_H);
  ox = (w - STAGE_W * sc) / 2;
  oy = (hh - STAGE_H * sc) / 2;

  c.fillStyle = '#210c14'; c.fillRect(0, 0, w, hh);

  c.save();
  c.translate(ox, oy);
  c.scale(sc, sc);

  const cur = CURTAINS.find((x) => x.id === curtainId) ?? CURTAINS[0];

  // Vintage leather suitcase outer shell & brass corner clasps
  c.fillStyle = '#5c2e1f'; c.strokeStyle = cur.gold; c.lineWidth = 6;
  c.beginPath(); c.roundRect(14, 14, STAGE_W - 28, STAGE_H - 28, 22); c.fill(); c.stroke();
  // Brass latches at top
  c.fillStyle = cur.gold;
  c.fillRect(210, 6, 36, 14); c.fillRect(STAGE_W - 246, 6, 36, 14);

  // Plush velvet interior backdrop
  c.fillStyle = cur.lining;
  c.beginPath(); c.roundRect(30, 30, STAGE_W - 60, STAGE_H - 60, 14); c.fill();

  // Golden sweeping spotlight beams!
  const beamShift = calm ? 0 : Math.sin(t * 1.2) * 75;
  for (const [bx, tx] of [[240, 390 + beamShift], [600, 450 - beamShift]]) {
    const g = c.createLinearGradient(bx, 35, tx, 385);
    g.addColorStop(0, 'rgba(255, 232, 138, 0.28)');
    g.addColorStop(1, 'rgba(255, 232, 138, 0.02)');
    c.fillStyle = g;
    c.beginPath(); c.moveTo(bx - 16, 35); c.lineTo(bx + 16, 35); c.lineTo(tx + 95, 395); c.lineTo(tx - 95, 395); c.closePath(); c.fill();
  }

  // Velvet ring floor
  c.fillStyle = '#732436'; c.strokeStyle = cur.gold; c.lineWidth = 3;
  c.beginPath(); c.ellipse(420, 378, 305, 36, 0, 0, 7); c.fill(); c.stroke();
  c.fillStyle = '#fff1d633';
  c.beginPath(); c.ellipse(420, 378, 250, 24, 0, 0, 7); c.fill();

  // Tiny cheering flea audience silhouettes along bottom edge
  for (let i = 0; i < 16; i++) {
    const ax = 105 + i * 42;
    const hop = st?.phase === 'won' && !calm ? Math.abs(Math.sin(t * 10 + i)) * 9 : 0;
    c.fillStyle = '#1b0812';
    c.beginPath(); c.arc(ax, 405 - hop, 8, 0, 7); c.fill();
    c.fillStyle = cur.gold + 'aa';
    c.beginPath(); c.arc(ax, 395 - hop, 3, 0, 7); c.fill();
  }

  // ---- Draw Active Discipline!
  if (st) drawActPlay(c, st);

  // Plush draped side curtains & golden scalloped valance
  c.fillStyle = cur.main;
  c.beginPath(); c.moveTo(30, 30); c.lineTo(132, 30); c.quadraticCurveTo(106, 200, 72, 410); c.lineTo(30, 410); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(STAGE_W - 30, 30); c.lineTo(STAGE_W - 132, 30); c.quadraticCurveTo(STAGE_W - 106, 200, STAGE_W - 72, 410); c.lineTo(STAGE_W - 30, 410); c.closePath(); c.fill();
  c.fillStyle = cur.fold;
  c.fillRect(30, 30, 26, 380); c.fillRect(STAGE_W - 56, 30, 26, 380);

  // Scalloped valance & warm Edison marquee bulbs
  for (let x = 30; x < STAGE_W - 30; x += 52) {
    c.fillStyle = cur.main;
    c.beginPath(); c.arc(x + 26, 34, 28, 0, Math.PI); c.fill();
    c.strokeStyle = cur.gold; c.lineWidth = 2.5; c.stroke();
    c.fillStyle = '#fff0a6';
    c.beginPath(); c.arc(x + 26, 42, 4.5, 0, 7); c.fill();
  }

  fx.draw(c, dt);
  c.restore();
}

function drawActPlay(c, s) {
  const a = s.act;
  if (a.kind === 'trapeze') {
    const px = 310, py = 72, len = 165;
    const ang = Math.sin(s.swing) * 0.9;
    const fxX = px + Math.sin(ang) * len;
    const fxY = py + Math.cos(ang) * len;

    // Golden target hoop on right!
    c.strokeStyle = '#ffd86b'; c.lineWidth = 7;
    c.beginPath(); c.ellipse(540, 175, 22, 44, 0, 0, 7); c.stroke();
    // Catcher perch
    c.fillStyle = '#ffd86b'; c.fillRect(605, 195, 65, 12);
    drawFleaAcrobat(c, 635, 182, '#ffd86b', { cheer: s.phase === 'won' });

    // Trapeze rope & bar
    c.strokeStyle = '#fff0c2'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(px, py); c.lineTo(fxX, fxY); c.stroke();
    const flyX = s.leapAnim > 0 ? fxX + (540 - fxX) * (1 - s.leapAnim / 0.55) : fxX;
    const flyY = s.leapAnim > 0 ? fxY - Math.sin((1 - s.leapAnim / 0.55) * Math.PI) * 55 : fxY + 12;
    drawFleaAcrobat(c, flyX, flyY, a.suit, { rot: s.leapAnim > 0 ? (1 - s.leapAnim) * 6 : -ang * 0.5, cheer: s.phase === 'won' });
  } else if (a.kind === 'tightrope') {
    // Highwire platforms & glittering wire
    c.fillStyle = '#ffd86b';
    c.fillRect(145, 232, 62, 14); c.fillRect(633, 232, 62, 14);
    c.strokeStyle = '#fff5c2'; c.lineWidth = 3.5;
    c.beginPath(); c.moveTo(205, 238); c.lineTo(635, 238); c.stroke();
    // Balance meter above
    c.fillStyle = '#ffffff26'; c.beginPath(); c.roundRect(330, 92, 180, 14, 7); c.fill();
    c.fillStyle = '#7ce6a8'; c.beginPath(); c.roundRect(390, 92, 60, 14, 7); c.fill();
    c.fillStyle = '#ffd86b'; c.beginPath(); c.arc(420 + clamp(s.tilt, -1, 1) * 82, 99, 9, 0, 7); c.fill();

    const ax = 210 + (s.progress / 100) * 420;
    drawFleaAcrobat(c, ax, 218, a.suit, { rot: s.tilt * 0.65, parasol: true, cheer: s.phase === 'won' });
  } else if (a.kind === 'cannon') {
    const ang = -0.55 + Math.sin(s.aim) * 0.45;
    // Target hoop & fluffy landing pillow
    c.strokeStyle = '#ffd86b'; c.lineWidth = 8;
    c.beginPath(); c.ellipse(575, s.hoopY, 20, 48, 0, 0, 7); c.stroke();
    c.fillStyle = '#ff85b3'; c.beginPath(); c.ellipse(665, 348, 48, 20, 0, 0, 7); c.fill();

    // Brass cannon on left
    c.save(); c.translate(220, 320); c.rotate(ang);
    c.fillStyle = '#d9a438'; c.strokeStyle = '#5c3c0e'; c.lineWidth = 3;
    c.beginPath(); c.roundRect(-22, -16, 78, 32, 12); c.fill(); c.stroke();
    // Aim dotted guide
    c.strokeStyle = 'rgba(255, 216, 107, 0.5)'; c.setLineDash([6, 6]); c.lineWidth = 2.5;
    c.beginPath(); c.moveTo(60, 0); c.lineTo(290, 0); c.stroke();
    c.setLineDash([]);
    c.restore();
    c.fillStyle = '#8f5228'; c.beginPath(); c.arc(215, 336, 18, 0, 7); c.fill();

    if (s.flight) {
      const u = s.flight.t;
      const fxX = 250 + u * 415;
      const fxY = 300 - Math.sin(u * Math.PI) * 140 + (s.flight.ok ? 0 : 40);
      drawFleaAcrobat(c, fxX, fxY, a.suit, { rot: u * 8 });
    } else {
      drawFleaAcrobat(c, 220, 290, a.suit, { cheer: s.phase === 'won' });
    }
  } else if (a.kind === 'juggle') {
    // Golden catch ring!
    c.strokeStyle = '#ffd86b'; c.lineWidth = 5;
    c.beginPath(); c.arc(420, 315, a.zone, 0, 7); c.stroke();
    // Dropping juggling prop
    c.fillStyle = s.ballCol; c.strokeStyle = '#fff'; c.lineWidth = 2.5;
    c.beginPath(); c.arc(420, s.ballY, 16, 0, 7); c.fill(); c.stroke();
    // Pedalling unicyclist
    const bob = calm ? 0 : Math.sin(t * 8) * 3;
    drawFleaAcrobat(c, 420, 325 + bob, a.suit, { unicycle: true, cheer: s.phase === 'won' });
  } else if (a.kind === 'teeter') {
    // Plush landing tower on right
    c.fillStyle = '#c94b78'; c.strokeStyle = '#ffd86b'; c.lineWidth = 3;
    c.beginPath(); c.roundRect(560, 230, 82, 130, 14); c.fill(); c.stroke();
    // Seesaw board
    const tilt = s.flipAnim > 0 ? -0.28 : 0.24;
    c.save(); c.translate(380, 345); c.rotate(tilt);
    c.fillStyle = '#e0a448'; c.fillRect(-105, -6, 210, 12);
    c.restore();
    c.fillStyle = '#ffd86b'; c.beginPath(); c.moveTo(364, 366); c.lineTo(380, 342); c.lineTo(396, 366); c.closePath(); c.fill();

    // Glowing spring timing indicator on left end
    const dropY = 175 + Math.abs(Math.sin(s.dropPos)) * 155;
    c.strokeStyle = '#ffd86b'; c.lineWidth = 4;
    c.beginPath(); c.arc(290, 330, 26, 0, 7); c.stroke();
    drawFleaAcrobat(c, 290, dropY, '#7cc4ff');

    // Flipping partner!
    const fy = s.flipAnim > 0 ? 315 - Math.sin((1 - s.flipAnim / 0.65) * Math.PI) * 175 : 315;
    const fxX = s.flipAnim > 0 ? 470 + (1 - s.flipAnim / 0.65) * 130 : 470;
    drawFleaAcrobat(c, fxX, fy, a.suit, { rot: s.flipAnim > 0 ? (1 - s.flipAnim) * 10 : 0, cheer: s.phase === 'won' });
  } else if (a.kind === 'ribbon') {
    // Swirling silk ribbon trail!
    if (s.trail.length > 1) {
      c.strokeStyle = a.suit; c.lineWidth = 8; c.lineCap = 'round';
      c.beginPath();
      s.trail.forEach((pt, i) => (i === 0 ? c.moveTo(pt.x, pt.y) : c.lineTo(pt.x, pt.y)));
      c.stroke();
    }
    // Glowing golden spotlight star to tap!
    const pulse = calm ? 1 : 0.9 + 0.15 * Math.sin(t * 7);
    c.fillStyle = 'rgba(255, 216, 107, 0.28)';
    c.beginPath(); c.arc(s.target.x, s.target.y, a.zone * pulse, 0, 7); c.fill();
    c.strokeStyle = '#ffd86b'; c.lineWidth = 4;
    c.beginPath(); c.arc(s.target.x, s.target.y, a.zone * 0.72, 0, 7); c.stroke();
    c.fillStyle = '#fff5b8'; c.font = '700 22px system-ui,sans-serif'; c.textAlign = 'center';
    c.fillText('★', s.target.x, s.target.y + 8);

    const last = s.trail[s.trail.length - 1] ?? { x: 420, y: 315 };
    drawFleaAcrobat(c, last.x, last.y, a.suit, { cheer: s.phase === 'won' });
  }
}

const S = stage(stageWrap, drawSuitcaseStage);

S.canvas.addEventListener('pointerdown', (e) => {
  if (modalOpen || !st) return;
  const r = S.canvas.getBoundingClientRect();
  const rx = (e.clientX - r.left - ox) / sc;
  const ry = (e.clientY - r.top - oy) / sc;

  if (st.phase === 'won') {
    startAct((actIdx + 1) % ACTS.length);
    return;
  }
  if (st.act.kind === 'ribbon') {
    if (Math.hypot(rx - st.target.x, ry - st.target.y) <= st.act.zone + 22) {
      hitRibbonTarget();
    } else {
      gentleMiss(rx, ry, 'Tap the glowing ★!');
    }
    return;
  }
  if (st.act.kind === 'tightrope') {
    triggerAction(rx < STAGE_W / 2 ? -1 : 1);
    return;
  }
  triggerAction(0);
});

startAct(0, false);
