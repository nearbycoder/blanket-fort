import { h, $, ready, save, sound, score, stage, drag, button, clamp, calm, keys } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { COURSES, W, H, BALL_R, CUP_R, MAX_POWER, createBall, putt, stepBall, predictPath } from './course.js';

await ready;

const main = $('#main');
const view = h('div', { class: 'full' });
main.append(view);

const fx = sparks();
let progress = await save.get('progress', { bestHole: {}, bestCourse: {} });
progress.bestHole ??= {};
progress.bestCourse ??= {};

let courseIdx = 0;
let holeIdx = 0;
let strokes = 0;
let courseStrokes = [];
let ball = createBall(COURSES[0].holes[0]);
let aiming = false;
let aimVec = { x: 0, y: 0 };
let kbAngle = 0;
let kbPower = 380;
let kbAiming = false;
let time = 0;
let boardBox = { x: 0, y: 0, s: 1 };
let lastSoundAt = 0;
let finishTimer = 0;

// Background stars
const stars = Array.from({ length: 75 }, (_, i) => ({
  x: ((i * 137.5) % 100) / 100,
  y: ((i * 73.1 + 19) % 100) / 100,
  r: 1 + (i % 3) * 0.85,
  p: i * 0.9,
}));

// HUD
const hudInfo = h('div', { class: 'pill' });
const hudScore = h('div', { class: 'pill' });
const btnCourses = button('Courses', () => openMenu(), { class: 'btn soft' });
const btnReset = button('Retry Hole', () => loadHole(courseIdx, holeIdx, false), { class: 'btn soft' });
const hud = h('div', { class: 'hud' },
  h('div', { class: 'actrow' }, hudInfo, hudScore),
  h('div', { class: 'actrow' }, btnReset, btnCourses),
);
const callout = h('div', { class: 'callout' });
const tipText = h('div', { class: 'tip' });
const btnSkip = button('Next Hole ▶', () => advanceHole(), { class: 'btn', hidden: true });
const tipbar = h('div', { class: 'tipbar' }, tipText, btnSkip);
const overlay = h('div', { class: 'titlecard' });
view.append(hud, callout, tipbar, overlay);

function curCourse() { return COURSES[courseIdx]; }
function curHole() { return COURSES[courseIdx].holes[holeIdx]; }

function showCallout(text, ms = 1700) {
  callout.textContent = text;
  callout.classList.add('on');
  clearTimeout(showCallout.t);
  showCallout.t = setTimeout(() => callout.classList.remove('on'), ms);
}

function updateHud() {
  const c = curCourse(), hole = curHole();
  hudInfo.replaceChildren(
    h('span', `${c.name} · Hole ${holeIdx + 1}/6`),
    h('b', hole.name),
  );
  const best = progress.bestHole[hole.id];
  hudScore.replaceChildren(
    h('span', `Par ${hole.par}`),
    h('b', `Putts: ${strokes}`),
    best ? h('span', `Best ${best}`) : null,
  );
  tipText.textContent = hole.hint;
}

function loadHole(ci, hi, resetCourse = false) {
  courseIdx = ci;
  holeIdx = hi;
  if (resetCourse) courseStrokes = [];
  const c = curCourse(), hole = curHole();
  document.body.className = c.theme === 'moon' ? '' : c.theme;
  ball = createBall(hole);
  strokes = 0;
  aiming = false;
  kbAiming = false;
  kbAngle = Math.atan2(hole.cup[1] - hole.tee[1], hole.cup[0] - hole.tee[0]);
  finishTimer = 0;
  btnSkip.hidden = true;
  updateHud();
}

function scoreLabel(s, par) {
  if (s === 1) return 'Hole in One! ★';
  const d = s - par;
  if (d <= -2) return 'Cosmic Eagle!';
  if (d === -1) return 'Space Birdie!';
  if (d === 0) return 'Right on Par!';
  if (d === 1) return 'Steady Bogey!';
  return 'In the Cup!';
}

function saveProgressAndScore() {
  save.set('progress', progress);
  // Compute total points across all holed holes (higher = better for fort leaderboard)
  let pts = 0;
  for (const c of COURSES) {
    for (const hl of c.holes) {
      const b = progress.bestHole[hl.id];
      if (b) pts += Math.max(20, 120 + (hl.par - b) * 35);
    }
  }
  if (pts > 0) score('mini-golf-space', pts);
}

function onHoled() {
  const hole = curHole();
  courseStrokes[holeIdx] = strokes;
  const prev = progress.bestHole[hole.id];
  if (!prev || strokes < prev) progress.bestHole[hole.id] = strokes;
  const label = scoreLabel(strokes, hole.par);
  showCallout(`${label} (${strokes} ${strokes === 1 ? 'putt' : 'putts'})`, 2200);
  const bx = boardBox.x + hole.cup[0] * boardBox.s;
  const by = boardBox.y + hole.cup[1] * boardBox.s;
  fx.burst(bx, by, { n: 26, colours: ['#ffd23a', '#7af0ff', '#ff8fc4', '#a8ff9f'], speed: 260 });
  if (strokes <= hole.par) sound.win();
  else sound.good();
  saveProgressAndScore();
  btnSkip.hidden = false;
  btnSkip.textContent = holeIdx < 5 ? 'Next Hole ▶' : 'Scorecard ★';
  finishTimer = 1.9;
}

function advanceHole() {
  finishTimer = 0;
  if (holeIdx < 5) {
    loadHole(courseIdx, holeIdx + 1, false);
    sfx('swoosh-in');
  } else {
    showCourseComplete();
  }
}

function showCourseComplete() {
  const c = curCourse();
  const total = courseStrokes.reduce((a, b) => a + (b || 0), 0);
  const totalPar = c.holes.reduce((a, b) => a + b.par, 0);
  if (courseStrokes.filter(Boolean).length === 6) {
    const prev = progress.bestCourse[c.id];
    if (!prev || total < prev) progress.bestCourse[c.id] = total;
    saveProgressAndScore();
  }
  const diff = total - totalPar;
  const diffStr = diff === 0 ? 'Even Par!' : diff < 0 ? `${Math.abs(diff)} Under Par!` : `${diff} Over Par`;
  const cells = c.holes.map((hl, i) => h('div', { class: 'hcell done' },
    h('span', `Hole ${i + 1}`),
    h('b', String(courseStrokes[i] ?? '–')),
    h('span', `Par ${hl.par}`),
  ));
  const nextCi = (courseIdx + 1) % COURSES.length;
  overlay.replaceChildren(h('div', { class: 'in' },
    h('h1', `${c.name} Complete!`),
    h('p', `Total: ${total} putts (Par ${totalPar}) — ${diffStr}`),
    h('div', { class: 'holegrid' }, cells),
    h('div', { class: 'row', style: 'justify-content:center;margin-top:12px' },
      button(`Play ${COURSES[nextCi].name}`, () => { overlay.hidden = true; loadHole(nextCi, 0, true); sound.good(); }, { class: 'btn big' }),
      button('All Courses', () => openMenu(), { class: 'btn soft' }),
    ),
  ));
  overlay.hidden = false;
  sound.win();
}

function openMenu() {
  const badges = ['🌙', '🔴', '🪐'];
  const doneCount = Object.keys(progress.bestHole).length;
  const courseCards = COURSES.map((c, ci) => {
    const cPar = c.holes.reduce((a, b) => a + b.par, 0);
    const best = progress.bestCourse[c.id];
    const doneInC = c.holes.filter((hl) => progress.bestHole[hl.id]).length;
    return h('button', {
      type: 'button',
      class: `course c${ci}`,
      onclick: () => { overlay.hidden = true; loadHole(ci, 0, true); sfx('go'); },
    },
      h('span', { class: 'badge' }, badges[ci]),
      h('b', c.name),
      h('small', c.desc),
      h('em', best ? `Best: ${best} (Par ${cPar})` : `${doneInC}/6 holes · Par ${cPar}`),
    );
  });

  const activeCourse = COURSES[courseIdx];
  const quickHoles = activeCourse.holes.map((hl, hi) => {
    const b = progress.bestHole[hl.id];
    return h('button', {
      type: 'button',
      class: `hcell ${b ? 'done' : ''}`,
      onclick: () => { overlay.hidden = true; loadHole(courseIdx, hi, false); sfx('tap'); },
    },
      h('span', `H${hi + 1}`),
      h('b', b ? String(b) : '·'),
      h('span', `P${hl.par}`),
    );
  });

  overlay.replaceChildren(h('div', { class: 'in' },
    h('h1', 'Moon Crater Golf'),
    h('p', `18 cosmic holes across 3 space courses (${doneCount}/18 holed). Drag back to putt, bend shots around planets, and hop through wormholes!`),
    h('div', { class: 'courses' }, courseCards),
    h('p', { style: 'margin:8px 0 4px;font-weight:700;font-size:.95rem' }, `Jump to a hole in ${activeCourse.name}:`),
    h('div', { class: 'holegrid' }, quickHoles),
  ));
  overlay.hidden = false;
}

// Coordinate conversion
function toWorld(sx, sy) {
  return [(sx - boardBox.x) / boardBox.s, (sy - boardBox.y) / boardBox.s];
}

// Stage & rendering
const st = stage(view, (ctx, w, hh, dt) => {
  time += dt;
  const padTop = 66, padBot = 58, padSide = 14;
  const availW = Math.max(100, w - padSide * 2);
  const availH = Math.max(100, hh - padTop - padBot);
  const s = Math.min(availW / W, availH / H);
  boardBox = { x: (w - W * s) / 2, y: padTop + (availH - H * s) / 2, s };

  // Keyboard aiming support
  if (overlay.hidden && !ball.moving && !ball.holed) {
    if (keys.has('left')) { kbAngle -= 1.8 * dt; kbAiming = true; }
    if (keys.has('right')) { kbAngle += 1.8 * dt; kbAiming = true; }
    if (keys.has('up')) { kbPower = clamp(kbPower + 320 * dt, 90, MAX_POWER); kbAiming = true; }
    if (keys.has('down')) { kbPower = clamp(kbPower - 320 * dt, 90, MAX_POWER); kbAiming = true; }
  }

  // Step physics
  if (overlay.hidden && ball.moving && !ball.holed) {
    const hole = curHole();
    const evs = stepBall(ball, hole, dt);
    if (!calm) {
      ball.trail.push([ball.x, ball.y]);
      if (ball.trail.length > 26) ball.trail.shift();
    }
    const now = performance.now();
    for (const ev of evs) {
      if (ev === 'cup') {
        onHoled();
      } else if (ev === 'portal') {
        sfx('magic', { rate: 1.25 });
        fx.burst(boardBox.x + ball.x * s, boardBox.y + ball.y * s, { n: 18, colours: ['#61f4ff', '#c48bff', '#fff'], speed: 180 });
      } else if (ev === 'bumper' && now - lastSoundAt > 60) {
        lastSoundAt = now;
        sfx('bumper');
        fx.shake(5);
        fx.burst(boardBox.x + ball.x * s, boardBox.y + ball.y * s, { n: 10, colours: ['#ffd23a', '#ff8fc4'], speed: 160 });
      } else if (ev === 'wall' && now - lastSoundAt > 75) {
        lastSoundAt = now;
        sfx('bounce', { vol: 0.55 });
      }
    }
  }
  if (finishTimer > 0) {
    finishTimer -= dt;
    if (finishTimer <= 0 && !btnSkip.hidden) advanceHole();
  }

  // Draw starfield
  ctx.clearRect(0, 0, w, hh);
  for (const st0 of stars) {
    const tw = calm ? 0.65 : 0.4 + 0.6 * Math.abs(Math.sin(time * 1.4 + st0.p));
    ctx.globalAlpha = tw * 0.7;
    ctx.fillStyle = '#fff9d6';
    ctx.beginPath();
    ctx.arc(st0.x * w, st0.y * hh, st0.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  fx.before(ctx);
  ctx.save();
  ctx.translate(boardBox.x, boardBox.y);
  ctx.scale(s, s);
  drawHole(ctx, curCourse(), curHole());
  ctx.restore();
  fx.after(ctx);
  fx.draw(ctx, dt);
});

function drawHole(ctx, course, hole) {
  const C = course.colors;
  const B = hole.bounds;

  // Outer shadow & glowing rim
  ctx.save();
  ctx.fillStyle = C.rim;
  ctx.beginPath();
  ctx.roundRect(B.x - 14, B.y - 14, B.w + 28, B.h + 28, 26);
  ctx.fill();

  // Playable floor
  const fg = ctx.createLinearGradient(B.x, B.y, B.x, B.y + B.h);
  fg.addColorStop(0, C.floor2);
  fg.addColorStop(1, C.floor);
  ctx.fillStyle = fg;
  ctx.beginPath();
  ctx.roundRect(B.x, B.y, B.w, B.h, 16);
  ctx.fill();

  // Clip interior features to floor
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(B.x, B.y, B.w, B.h, 16);
  ctx.clip();

  // Subtle decorative craters on floor
  ctx.fillStyle = '#00000018';
  for (let i = 0; i < 6; i++) {
    const cx = B.x + ((i * 157 + holeIdx * 83) % Math.max(80, B.w - 60)) + 30;
    const cy = B.y + ((i * 97 + courseIdx * 51) % Math.max(80, B.h - 60)) + 30;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 24 + (i % 3) * 10, 14 + (i % 2) * 7, 0.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Ice sheets
  for (const r of hole.ice) {
    ctx.fillStyle = '#8ef6ff66';
    ctx.beginPath();
    ctx.roundRect(r.x, r.y, r.w, r.h, 14);
    ctx.fill();
    ctx.strokeStyle = '#d8feffaa';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.strokeStyle = '#ffffff66';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(r.x + 14, r.y + 22); ctx.lineTo(r.x + 36, r.y + 10);
    ctx.moveTo(r.x + r.w - 42, r.y + r.h - 14); ctx.lineTo(r.x + r.w - 16, r.y + r.h - 28);
    ctx.stroke();
  }

  // Moon dust traps
  for (const r of hole.dust) {
    ctx.fillStyle = C.dust;
    ctx.beginPath();
    ctx.roundRect(r.x, r.y, r.w, r.h, 18);
    ctx.fill();
    ctx.strokeStyle = '#ffffff30';
    ctx.setLineDash([7, 6]);
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // Gravity wells (soft pulsing orbital field + planet core)
  for (const w of hole.wells) {
    const grad = ctx.createRadialGradient(w.x, w.y, w.r, w.x, w.y, w.pullR);
    grad.addColorStop(0, w.color + '55');
    grad.addColorStop(0.55, w.color + '22');
    grad.addColorStop(1, w.color + '00');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(w.x, w.y, w.pullR, 0, Math.PI * 2);
    ctx.fill();

    // Animated inward gravity rings
    ctx.strokeStyle = w.ring + '88';
    ctx.lineWidth = 2;
    for (let k = 0; k < 2; k++) {
      const phase = calm ? 0.45 + k * 0.35 : ((1 - ((time * 0.45 + k * 0.5) % 1)));
      const rr = w.r + phase * (w.pullR - w.r);
      ctx.globalAlpha = (1 - phase) * 0.55;
      ctx.beginPath();
      ctx.arc(w.x, w.y, rr, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // Planet body
    ctx.fillStyle = w.color;
    ctx.beginPath();
    ctx.arc(w.x, w.y, w.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 3;
    ctx.stroke();
    // Saturn-like decorative ring
    ctx.strokeStyle = w.ring;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(w.x, w.y, w.r * 1.45, w.r * 0.42, -0.35, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Wormhole portals
  for (const p of hole.portals) {
    for (const [px, py] of [[p.ax, p.ay], [p.bx, p.by]]) {
      const g = ctx.createRadialGradient(px, py, 3, px, py, p.r * 1.4);
      g.addColorStop(0, '#fff');
      g.addColorStop(0.45, p.color);
      g.addColorStop(1, p.color + '00');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(px, py, p.r * 1.35, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.translate(px, py);
      if (!calm) ctx.rotate(time * 2.6);
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2.5;
      ctx.setLineDash([6, 5]);
      ctx.beginPath();
      ctx.arc(0, 0, p.r * 0.78, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }
  }

  // Blocks
  for (const b of hole.blocks) {
    ctx.fillStyle = C.rim;
    ctx.beginPath();
    ctx.roundRect(b.x - 2, b.y + 4, b.w + 4, b.h + 2, 10);
    ctx.fill();
    ctx.fillStyle = C.wall;
    ctx.beginPath();
    ctx.roundRect(b.x, b.y, b.w, b.h, 10);
    ctx.fill();
  }

  // Angled walls
  ctx.strokeStyle = C.wall;
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  for (const w of hole.walls) {
    ctx.beginPath();
    ctx.moveTo(w[0], w[1]);
    ctx.lineTo(w[2], w[3]);
    ctx.stroke();
  }

  // Asteroid bumpers
  for (const bm of hole.bumpers) {
    ctx.fillStyle = '#ff6b9e';
    ctx.beginPath();
    ctx.arc(bm.x, bm.y, bm.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffd23a';
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = '#fff7c4';
    ctx.beginPath();
    ctx.arc(bm.x - bm.r * 0.28, bm.y - bm.r * 0.28, bm.r * 0.25, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore(); // end clip

  // Outer wall border stroke
  ctx.strokeStyle = C.wall;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.roundRect(B.x, B.y, B.w, B.h, 16);
  ctx.stroke();

  // Tee pad
  ctx.fillStyle = '#ffffff38';
  ctx.beginPath();
  ctx.arc(hole.tee[0], hole.tee[1], 16, 0, Math.PI * 2);
  ctx.fill();

  // Cup & Flag
  const [cx, cy] = hole.cup;
  ctx.fillStyle = '#0d0924';
  ctx.beginPath();
  ctx.arc(cx, cy, CUP_R, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#ffd23a';
  ctx.lineWidth = 3;
  ctx.stroke();

  const ballDist = Math.hypot(ball.x - cx, ball.y - cy);
  const flagLift = ballDist < 70 ? (70 - ballDist) * 0.35 : 0;
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(cx, cy - flagLift);
  ctx.lineTo(cx, cy - 52 - flagLift);
  ctx.stroke();
  ctx.fillStyle = '#ffd23a';
  ctx.beginPath();
  ctx.moveTo(cx + 1, cy - 52 - flagLift);
  ctx.lineTo(cx + 26, cy - 42 - flagLift);
  ctx.lineTo(cx + 1, cy - 32 - flagLift);
  ctx.closePath();
  ctx.fill();

  // Ball trail
  if (ball.trail.length > 1) {
    for (let i = 0; i < ball.trail.length; i++) {
      const [tx, ty] = ball.trail[i];
      ctx.globalAlpha = (i / ball.trail.length) * 0.45;
      ctx.fillStyle = '#a8f8ff';
      ctx.beginPath();
      ctx.arc(tx, ty, 3 + (i / ball.trail.length) * 4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  // Aiming preview
  let vx = 0, vy = 0, showAim = false;
  if (aiming && !ball.moving && !ball.holed) {
    vx = aimVec.x; vy = aimVec.y;
    showAim = Math.hypot(vx, vy) > 18;
  } else if (kbAiming && !ball.moving && !ball.holed) {
    vx = Math.cos(kbAngle) * kbPower;
    vy = Math.sin(kbAngle) * kbPower;
    showAim = true;
  }
  if (showAim) {
    const sp = Math.min(MAX_POWER, Math.hypot(vx, vy));
    const ux = vx / Math.hypot(vx, vy), uy = vy / Math.hypot(vx, vy);
    const pts = predictPath(hole, ball.x, ball.y, ux * sp, uy * sp, 20);
    for (let i = 0; i < pts.length; i++) {
      ctx.globalAlpha = Math.max(0.15, 1 - i / pts.length);
      ctx.fillStyle = sp > MAX_POWER * 0.78 ? '#ff8e72' : '#7af0ff';
      ctx.beginPath();
      ctx.arc(pts[i][0], pts[i][1], 4.2 - i * 0.1, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    // Pull-back slingshot indicator
    const pull = (sp / MAX_POWER) * 95;
    ctx.strokeStyle = '#ffd23a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(ball.x, ball.y);
    ctx.lineTo(ball.x - ux * pull, ball.y - uy * pull);
    ctx.stroke();
    // Power pill near ball
    const pct = Math.round((sp / MAX_POWER) * 100);
    ctx.fillStyle = '#0d0924cc';
    ctx.beginPath();
    ctx.roundRect(ball.x - 28, ball.y + 18, 56, 22, 9);
    ctx.fill();
    ctx.fillStyle = '#ffd23a';
    ctx.font = '700 13px Andika, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${pct}%`, ball.x, ball.y + 29);
  }

  // Golf ball
  if (!ball.holed) {
    ctx.fillStyle = '#00000044';
    ctx.beginPath();
    ctx.ellipse(ball.x + 2, ball.y + 4, BALL_R, BALL_R * 0.85, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, BALL_R, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#c8d0ff';
    ctx.beginPath();
    ctx.arc(ball.x - 3, ball.y - 3, 2.5, 0, Math.PI * 2);
    ctx.arc(ball.x + 3, ball.y + 2, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#1d235055';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, BALL_R, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

// Drag-to-putt controls
let dragAnchor = [0, 0];
drag(st.canvas, {
  down(x, y) {
    if (!overlay.hidden || ball.moving || ball.holed) return false;
    const [wx, wy] = toWorld(x, y);
    dragAnchor = [wx, wy];
    aiming = true;
    kbAiming = false;
    aimVec = { x: 0, y: 0 };
  },
  move(x, y) {
    if (!aiming) return;
    const [wx, wy] = toWorld(x, y);
    const dx = dragAnchor[0] - wx;
    const dy = dragAnchor[1] - wy;
    const dist = Math.hypot(dx, dy);
    const scale = 4.2;
    const power = Math.min(MAX_POWER, dist * scale);
    if (dist > 1) {
      aimVec = { x: (dx / dist) * power, y: (dy / dist) * power };
    } else {
      aimVec = { x: 0, y: 0 };
    }
  },
  up() {
    if (!aiming) return;
    aiming = false;
    if (Math.hypot(aimVec.x, aimVec.y) > 22) {
      firePutt(aimVec.x, aimVec.y);
    }
  },
});

function firePutt(vx, vy) {
  if (putt(ball, vx, vy)) {
    ball.trail = [[ball.x, ball.y]];
    strokes++;
    updateHud();
    sfx('pop', { rate: 0.9 + Math.min(0.4, Math.hypot(vx, vy) / MAX_POWER * 0.4) });
  }
}

addEventListener('press', (e) => {
  if (!overlay.hidden) return;
  if ((e.detail === 'jump' || e.detail === 'go') && !ball.moving && !ball.holed && kbAiming) {
    firePutt(Math.cos(kbAngle) * kbPower, Math.sin(kbAngle) * kbPower);
    kbAiming = false;
  }
});

loadHole(0, 0, true);
openMenu();
