import { h, $, ready, save, sound, score, stage, drag, button, keys, clamp, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { W, H, FLOOR_Y, MIN_POWER, MAX_POWER, MALLOWS, AREAS, LEVELS, launchSim, stepSim, splitSim, predictArc } from './levels.js';

await ready;

const main = $('#main');
const view = h('div', { class: 'full' });
main.append(view);

const fx = sparks();
let progress = await save.get('catapult', { best: {} });
progress.best ??= {};

let selectedArea = 0;
let levelIdx = 0;
let mallowType = 'classic';
let sim = null;
let aimAngle = 45;
let aimPower = 620;
let aiming = false;
let boardBox = { x: 0, y: 0, s: 1 };
let time = 0;
let lastHitSfx = 0;

// HUD & controls
const hudLevel = h('div', { class: 'pill' });
const hudBells = h('div', { class: 'pill' });
const btnLevels = button('Levels', () => openMenu(), { class: 'btn soft' });
const btnReset = button('Reset Shot', () => resetLevel(), { class: 'btn soft' });
const hud = h('div', { class: 'hud' },
  h('div', { class: 'row' }, hudLevel, hudBells),
  h('div', { class: 'row' }, btnReset, btnLevels),
);
const callout = h('div', { class: 'callout' });
const traybar = h('div', { class: 'traybar' });
const overlay = h('div', { class: 'titlecard' });
view.append(hud, callout, traybar, overlay);

function curLevel() { return LEVELS[levelIdx]; }

function showCallout(text, ms = 1800) {
  callout.textContent = text;
  callout.classList.add('on');
  clearTimeout(showCallout.t);
  showCallout.t = setTimeout(() => callout.classList.remove('on'), ms);
}

function persistScore() {
  save.set('catapult', progress);
  let total = 0;
  for (const lv of LEVELS) {
    const b = progress.best[lv.id];
    if (b) total += b.stars * 100 + b.bells * 35;
  }
  if (total > 0) score('marshmallow-catapult', total);
}

function renderTray() {
  const inFlightSplit = sim && !sim.finished && sim.type === 'split' && !sim.splitDone;
  const kids = Object.values(MALLOWS).map((m) => h('button', {
    type: 'button',
    class: 'mtype',
    'aria-pressed': mallowType === m.id,
    onclick: () => { mallowType = m.id; sfx('tap'); renderTray(); },
  }, m.name));

  if (inFlightSplit) {
    kids.push(h('button', {
      type: 'button',
      class: 'splitbtn',
      onpointerdown: (e) => { e.preventDefault(); doSplit(); },
    }, '✨ Split into 3!'));
  } else if (!sim || sim.finished) {
    kids.push(button('Launch! 🥄', () => fireShot(), { class: 'btn', style: 'min-height:44px;padding:.3em 1em' }));
  }
  traybar.replaceChildren(...kids);
}

function updateHud() {
  const lv = curLevel();
  const area = AREAS[lv.area];
  hudLevel.replaceChildren(
    h('b', `${levelIdx + 1}. ${lv.name}`),
    h('span', area.name),
  );
  const rung = sim ? sim.bellsRung.size : 0;
  hudBells.replaceChildren(
    h('span', `Bells: ${rung}/${lv.bells.length}`),
    h('b', `${Math.round(aimAngle)}° · ${Math.round(((aimPower - MIN_POWER) / (MAX_POWER - MIN_POWER)) * 100)}%`),
  );
}

function loadLevel(idx) {
  levelIdx = idx;
  sim = null;
  aiming = false;
  aimAngle = 46;
  aimPower = 610;
  overlay.hidden = true;
  updateHud();
  renderTray();
  showCallout(curLevel().tip, 2800);
}

function resetLevel() {
  sim = null;
  aiming = false;
  updateHud();
  renderTray();
}

function fireShot() {
  if (!overlay.hidden) return;
  sim = launchSim(curLevel(), aimAngle, aimPower, mallowType);
  sfx('whoosh', { rate: 1.15 });
  sfx('boing', { vol: 0.5, rate: 1.25 });
  renderTray();
}

function doSplit() {
  if (!sim || !splitSim(sim)) return;
  sfx('pop', { rate: 1.2 });
  sfx('sparkle', { vol: 0.7 });
  const m = sim.mallows[1];
  fx.burst(boardBox.x + m.x * boardBox.s, boardBox.y + m.y * boardBox.s, { n: 16, colours: ['#ffe5f0', '#ffd23a', '#ff8fc4'], speed: 170 });
  renderTray();
}

function onScored() {
  const lv = curLevel();
  const bells = sim.bellsRung.size;
  let stars = 1;
  if (bells >= 1 || lv.bells.length === 0) stars = 2;
  if (bells >= lv.bells.length) stars = 3;
  const prev = progress.best[lv.id];
  if (!prev || stars > prev.stars || (stars === prev.stars && bells > prev.bells)) {
    progress.best[lv.id] = { stars, bells };
  }
  persistScore();

  const mugX = boardBox.x + (lv.mug.x + lv.mug.w / 2) * boardBox.s;
  const mugY = boardBox.y + lv.mug.y * boardBox.s;
  fx.burst(mugX, mugY, { n: 26, colours: ['#fff8f5', '#ffd23a', '#a65e3e', '#ff8fc4'], speed: 240 });
  sfx('splash');
  sound.win();

  const nextIdx = levelIdx + 1;
  setTimeout(() => {
    overlay.replaceChildren(h('div', { class: 'in' },
      h('h1', 'Plop! Right in the Cocoa!'),
      h('div', { style: 'font-size:2.2rem;color:#e69600;letter-spacing:6px;margin-bottom:6px' }, '★'.repeat(stars) + '☆'.repeat(3 - stars)),
      h('p', `${lv.name} cleared! Brass bells rung: ${bells}/${lv.bells.length} · Bounces: ${sim.bounces}`),
      h('div', { class: 'row', style: 'justify-content:center' },
        nextIdx < LEVELS.length && button(`Next: ${LEVELS[nextIdx].name} ▶`, () => loadLevel(nextIdx), { class: 'btn big' }),
        button('Try Again', () => loadLevel(levelIdx), { class: 'btn soft' }),
        button('All 24 Levels', () => openMenu(), { class: 'btn soft' }),
      ),
    ));
    overlay.hidden = false;
  }, 550);
}

function openMenu() {
  const doneCount = Object.keys(progress.best).length;
  const aTabs = AREAS.map((a, ai) => {
    const c = LEVELS.filter((lv) => lv.area === ai && progress.best[lv.id]).length;
    return h('button', {
      type: 'button',
      class: 'atab',
      'aria-pressed': selectedArea === ai,
      onclick: () => { selectedArea = ai; sfx('tap'); openMenu(); },
    }, `${a.name} (${c}/6)`, h('small', a.desc));
  });

  const list = LEVELS.filter((lv) => lv.area === selectedArea).map((lv) => {
    const idx = LEVELS.indexOf(lv);
    const b = progress.best[lv.id];
    const stars = b ? '★'.repeat(b.stars) + '☆'.repeat(3 - b.stars) : '☆☆☆';
    return h('button', {
      type: 'button',
      class: 'lcard',
      onclick: () => loadLevel(idx),
    },
      h('span', { class: 'stars' }, stars),
      h('b', `${idx + 1}. ${lv.name}`),
      h('small', b ? `Bells: ${b.bells}/${lv.bells.length}` : `${lv.pillows.length} pillows · ${lv.bells.length} bells`),
    );
  });

  overlay.replaceChildren(h('div', { class: 'in' },
    h('h1', 'Cushion Catapult'),
    h('p', `24 cosy living-room trick shots (${doneCount}/24 cleared). Pull back the wooden spoon to bounce marshmallows off pillows, ring brass bells & plop into hot cocoa!`),
    h('div', { class: 'atabs' }, aTabs),
    h('div', { class: 'lgrid' }, list),
  ));
  overlay.hidden = false;
}

function toWorld(sx, sy) {
  return [(sx - boardBox.x) / boardBox.s, (sy - boardBox.y) / boardBox.s];
}

const st = stage(view, (ctx, w, hh, dt) => {
  time += dt;
  const padTop = 64, padBot = 66, padSide = 12;
  const availW = Math.max(100, w - padSide * 2);
  const availH = Math.max(100, hh - padTop - padBot);
  const s = Math.min(availW / W, availH / H);
  boardBox = { x: (w - W * s) / 2, y: padTop + (availH - H * s) / 2, s };

  // Keyboard aiming
  if (overlay.hidden && (!sim || sim.finished)) {
    let changed = false;
    if (keys.has('up')) { aimAngle = clamp(aimAngle + 42 * dt, 8, 84); changed = true; }
    if (keys.has('down')) { aimAngle = clamp(aimAngle - 42 * dt, 8, 84); changed = true; }
    if (keys.has('right')) { aimPower = clamp(aimPower + 300 * dt, MIN_POWER, MAX_POWER); changed = true; }
    if (keys.has('left')) { aimPower = clamp(aimPower - 300 * dt, MIN_POWER, MAX_POWER); changed = true; }
    if (changed) updateHud();
  }

  // Step active shot
  if (overlay.hidden && sim && !sim.finished) {
    const lv = curLevel();
    const evs = stepSim(sim, lv, dt);
    if (!calm) {
      for (const m of sim.mallows) {
        if (m.alive) {
          m.trail.push([m.x, m.y]);
          if (m.trail.length > 22) m.trail.shift();
        }
      }
    }
    const now = performance.now();
    for (const ev of evs) {
      if (ev === 'mug') {
        onScored();
      } else if (ev === 'bell') {
        sfx('chime', { rate: 1 + sim.bellsRung.size * 0.12 });
        sfx('star', { vol: 0.6 });
        updateHud();
      } else if (ev === 'pillow' && now - lastHitSfx > 65) {
        lastHitSfx = now;
        sfx('boing', { rate: 1.05 });
        fx.shake(4);
      } else if ((ev === 'wood' || ev === 'rug') && now - lastHitSfx > 75) {
        lastHitSfx = now;
        sfx('bump', { vol: 0.55 });
      }
    }
    if (sim.finished && !sim.scored) {
      showCallout('So close! Adjust your aim and try again!', 1500);
      renderTray();
    }
  }

  ctx.clearRect(0, 0, w, hh);
  fx.before(ctx);
  ctx.save();
  ctx.translate(boardBox.x, boardBox.y);
  ctx.scale(s, s);
  drawRoom(ctx, curLevel());
  ctx.restore();
  fx.after(ctx);
  fx.draw(ctx, dt);
});

function drawRoom(ctx, lv) {
  const A = AREAS[lv.area];

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(0, 0, W, H, 24);
  ctx.clip();

  // Warm wallpaper backdrop
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, A.wall);
  bg.addColorStop(1, A.wall2);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle wallpaper stripes
  ctx.fillStyle = '#ffffff0a';
  for (let x = 0; x < W; x += 48) ctx.fillRect(x, 0, 20, FLOOR_Y);

  // Warm lamplight halo
  const lamp = ctx.createRadialGradient(W * 0.5, 80, 20, W * 0.5, 160, 420);
  lamp.addColorStop(0, '#ffe28a26');
  lamp.addColorStop(1, '#ffe28a00');
  ctx.fillStyle = lamp;
  ctx.fillRect(0, 0, W, FLOOR_Y);

  // Rug & floorboards
  ctx.fillStyle = A.floor;
  ctx.fillRect(0, FLOOR_Y, W, H - FLOOR_Y);
  ctx.fillStyle = '#d95b4e';
  ctx.fillRect(45, FLOOR_Y, W - 90, 14);
  ctx.fillStyle = '#ffd23a';
  ctx.fillRect(65, FLOOR_Y + 4, W - 130, 5);

  // Blocks (books, shelves, footstools)
  for (const b of lv.blocks) {
    if (b.kind === 'book') {
      ctx.fillStyle = '#3f76c4';
      ctx.strokeStyle = '#1d2350';
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.roundRect(b.x, b.y, b.w, b.h, 6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffe9b8';
      ctx.fillRect(b.x + 6, b.y + 10, b.w - 12, 12);
      ctx.fillRect(b.x + 6, b.y + b.h - 24, b.w - 12, 12);
    } else if (b.kind === 'stool') {
      ctx.fillStyle = '#995c36';
      ctx.strokeStyle = '#4a2914';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.roundRect(b.x, b.y, b.w, b.h, 12); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#d98a5b';
      ctx.fillRect(b.x + 6, b.y + 6, b.w - 12, 18);
    } else {
      ctx.fillStyle = '#824d2b';
      ctx.strokeStyle = '#3d210f';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.roundRect(b.x, b.y, b.w, b.h, 8); ctx.fill(); ctx.stroke();
    }
  }

  // Puffy bouncy pillows
  lv.pillows.forEach((p, idx) => {
    const flash = sim ? sim.pillowFlash[idx] : 0;
    const dx = p.x2 - p.x1, dy = p.y2 - p.y1;
    const len = Math.hypot(dx, dy);
    const ang = Math.atan2(dy, dx);
    ctx.save();
    ctx.translate((p.x1 + p.x2) / 2, (p.y1 + p.y2) / 2);
    ctx.rotate(ang);
    const squash = 1 + flash * 0.22;
    ctx.scale(squash, 1 / squash);
    ctx.fillStyle = p.color;
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(-len / 2 - 4, -14, len + 8, 28, 14);
    ctx.fill(); ctx.stroke();
    // Stitched cushion button dots
    ctx.fillStyle = '#ffffff88';
    ctx.beginPath();
    ctx.arc(-len * 0.22, 0, 3.5, 0, Math.PI * 2);
    ctx.arc(len * 0.22, 0, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  // Brass tea-bells!
  lv.bells.forEach((bl, idx) => {
    const rung = sim ? sim.bellsRung.has(idx) : false;
    const swing = sim ? Math.sin(time * 24) * sim.bellSwing[idx] * 0.45 : 0;
    ctx.save();
    ctx.translate(bl.x, bl.y);
    ctx.rotate(swing);
    if (rung) {
      ctx.fillStyle = '#ffd23a44';
      ctx.beginPath(); ctx.arc(0, 0, bl.r + 10, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = rung ? '#ffe77a' : '#e8b339';
    ctx.strokeStyle = '#6e4a0c';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, -3, 13, Math.PI, 0);
    ctx.lineTo(17, 12);
    ctx.lineTo(-17, 12);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#6e4a0c';
    ctx.beginPath(); ctx.arc(0, 13, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  });

  // Steaming cocoa mug!
  const mug = lv.mug;
  // Rising cozy steam curls
  if (!calm) {
    ctx.strokeStyle = '#ffffff77';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      const sx = mug.x + 18 + i * 18;
      const off = (time * 26 + i * 15) % 34;
      ctx.globalAlpha = 1 - off / 34;
      ctx.beginPath();
      ctx.moveTo(sx, mug.y - 6 - off);
      ctx.quadraticCurveTo(sx + Math.sin(time * 3 + i) * 7, mug.y - 18 - off, sx, mug.y - 30 - off);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  // Mug handle
  ctx.strokeStyle = '#3f9fdc';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.arc(mug.x + mug.w - 2, mug.y + mug.h * 0.52, 16, -Math.PI * 0.5, Math.PI * 0.5);
  ctx.stroke();
  // Mug body
  ctx.fillStyle = '#3f9fdc';
  ctx.strokeStyle = '#1d2350';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(mug.x, mug.y, mug.w, mug.h, [6, 6, 16, 16]);
  ctx.fill(); ctx.stroke();
  // Heart decal on mug
  ctx.fillStyle = '#ffd23a';
  ctx.beginPath(); ctx.arc(mug.x + mug.w / 2, mug.y + mug.h * 0.58, 9, 0, Math.PI * 2); ctx.fill();
  // Warm hot cocoa rim
  ctx.fillStyle = '#5c2d1c';
  ctx.beginPath();
  ctx.ellipse(mug.x + mug.w / 2, mug.y + 4, mug.w / 2 - 4, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Wooden Spoon Catapult!
  const [sx, sy] = lv.spoon;
  const pullBack = (!sim || sim.finished) ? (aimPower - MIN_POWER) / (MAX_POWER - MIN_POWER) : 0;
  // Base cushion fulcrum
  ctx.fillStyle = '#e85a4f';
  ctx.strokeStyle = '#1d2350';
  ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.roundRect(sx - 24, FLOOR_Y - 26, 56, 26, 12); ctx.fill(); ctx.stroke();

  // Spoon lever arm
  ctx.save();
  ctx.translate(sx + 6, FLOOR_Y - 22);
  const spoonRot = (!sim || sim.finished) ? -0.45 - pullBack * 0.55 : 0.35;
  ctx.rotate(spoonRot);
  ctx.strokeStyle = '#deb075';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-48, -14); ctx.lineTo(36, 14); ctx.stroke();
  ctx.fillStyle = '#deb075';
  ctx.strokeStyle = '#7a4a22';
  ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.ellipse(-52, -16, 15, 9, -0.25, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.restore();

  // Aiming dotted preview arc
  if (!sim || sim.finished) {
    const pts = predictArc(lv, aimAngle, aimPower, mallowType);
    for (let i = 0; i < pts.length; i++) {
      ctx.globalAlpha = Math.max(0.15, 1 - i / pts.length);
      ctx.fillStyle = '#ffd23a';
      ctx.beginPath();
      ctx.arc(pts[i][0], pts[i][1], 4.2 - i * 0.1, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Preview marshmallow sitting on spoon
    const mt = MALLOWS[mallowType];
    drawMallow(ctx, sx, sy - 10, mt.r, mt.color, mt.tint, 0);
  }

  // Active flying marshmallows & trails
  if (sim) {
    const mt = MALLOWS[sim.type];
    for (const m of sim.mallows) {
      if (m.trail.length > 1) {
        for (let i = 0; i < m.trail.length; i++) {
          ctx.globalAlpha = (i / m.trail.length) * 0.45;
          ctx.fillStyle = '#fff';
          ctx.beginPath();
          ctx.arc(m.trail[i][0], m.trail[i][1], 3 + (i / m.trail.length) * 3.5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
      if (m.alive) drawMallow(ctx, m.x, m.y, m.r, mt.color, mt.tint, m.rot);
    }
  }

  ctx.restore();

  // Outer room frame border
  ctx.strokeStyle = '#ffd23a66';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(0, 0, W, H, 24);
  ctx.stroke();
}

function drawMallow(ctx, x, y, r, color, tint, rot) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.fillStyle = color;
  ctx.strokeStyle = tint;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(-r * 0.88, -r * 0.96, r * 1.76, r * 1.92, r * 0.48);
  ctx.fill(); ctx.stroke();
  // Cute happy marshmallow face!
  ctx.fillStyle = '#3d1d17';
  ctx.beginPath();
  ctx.arc(-r * 0.3, -r * 0.15, Math.max(1.4, r * 0.13), 0, Math.PI * 2);
  ctx.arc(r * 0.3, -r * 0.15, Math.max(1.4, r * 0.13), 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#3d1d17';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(0, r * 0.08, r * 0.25, 0.15, Math.PI - 0.15);
  ctx.stroke();
  ctx.restore();
}

// Drag anywhere on canvas to pull-back & aim, or tap while Split-Mallow is flying to split!
let dragStart = [0, 0];
drag(st.canvas, {
  down(x, y) {
    if (!overlay.hidden) return false;
    if (sim && !sim.finished) {
      if (sim.type === 'split' && !sim.splitDone) doSplit();
      return false;
    }
    dragStart = toWorld(x, y);
    aiming = true;
  },
  move(x, y) {
    if (!aiming) return;
    const [wx, wy] = toWorld(x, y);
    const dx = dragStart[0] - wx;
    const dy = wy - dragStart[1];
    const dist = Math.hypot(dx, dy);
    if (dist > 8) {
      const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
      aimAngle = clamp(ang, 8, 84);
      aimPower = clamp(MIN_POWER + dist * 3.6, MIN_POWER, MAX_POWER);
      updateHud();
    }
  },
  up() {
    if (!aiming) return;
    aiming = false;
    fireShot();
  },
});

addEventListener('press', (e) => {
  if (!overlay.hidden) return;
  if (e.detail === 'jump' || e.detail === 'go') {
    if (sim && !sim.finished) doSplit();
    else fireShot();
  }
});

openMenu();
