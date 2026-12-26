import { h, $, ready, save, sound, score, stage, drag, button, keys, clamp, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { W, H, WATER_Y, DISH_X, DISH_Y, ZONES, MISSIONS, buildMissionState } from './missions.js';

await ready;

const main = $('#main');
const view = h('div', { class: 'full' });
main.append(view);

const fx = sparks();
let progress = await save.get('subs', { best: {} });
progress.best ??= {};

let selectedZone = 0;
let activeMission = MISSIONS[0];
let state = null;
let boardBox = { x: 0, y: 0, s: 1 };
let pointerTarget = null;
let time = 0;

// Ambient decorative bubbles
const bgBubbles = Array.from({ length: 34 }, (_, i) => ({
  x: (i * 131 + 40) % W,
  y: WATER_Y + ((i * 79) % (H - WATER_Y - 20)),
  r: 3 + (i % 4) * 2.2,
  sp: 18 + (i % 5) * 9,
}));

// HUD & buttons
const hudMission = h('div', { class: 'pill' });
const hudCounts = h('div', { class: 'pill' });
const btnMenu = button('Missions', () => openMenu(), { class: 'btn soft' });
const btnRetry = button('Restart', () => startMission(activeMission), { class: 'btn soft' });
const hud = h('div', { class: 'hud' },
  h('div', { class: 'row' }, hudMission, hudCounts),
  h('div', { class: 'row' }, btnRetry, btnMenu),
);
const tipbar = h('div', { class: 'tipbar' }, 'Steer with arrows or drag · Space/Claw to grab bath toys and lift them to the Soap Dish!');
const clawBtn = h('button', {
  type: 'button',
  class: 'actbtn',
  onpointerdown: (e) => { e.preventDefault(); triggerClaw(); },
}, '🦾 Claw');
const sonarBtn = h('button', {
  type: 'button',
  class: 'actbtn sonar',
  onpointerdown: (e) => { e.preventDefault(); triggerSonar(); },
}, '📡 Sonar');
const controls = h('div', { class: 'controls' }, sonarBtn, clawBtn);
const overlay = h('div', { class: 'titlecard' });
view.append(hud, tipbar, controls, overlay);

function persistScore() {
  save.set('subs', progress);
  let total = 0;
  for (const m of MISSIONS) {
    const b = progress.best[m.id];
    if (b) total += b.stars * 100 + b.bubbles * 15;
  }
  if (total > 0) score('toy-submarine', total);
}

function updateHud() {
  if (!state) return;
  hudMission.replaceChildren(
    h('b', `${activeMission.index + 1}. ${activeMission.name}`),
    h('span', activeMission.zone.name),
  );
  hudCounts.replaceChildren(
    h('b', `🧸 ${state.rescuedCount}/${state.toys.length}`),
    h('span', `🫧 ${state.bubblesGot}/${state.bubbles.length}`),
  );
  clawBtn.textContent = state.claw.carrying ? '⬆️ To Soap Dish!' : '🦾 Claw';
}

function startMission(mission) {
  activeMission = mission;
  state = buildMissionState(mission);
  pointerTarget = null;
  overlay.hidden = true;
  updateHud();
  sfx('dive');
}

function triggerClaw() {
  if (!overlay.hidden || !state || state.done) return;
  if (state.claw.carrying) {
    // Let go only if desired, or pulse a helpful cue toward soap dish
    const sx = boardBox.x + DISH_X * boardBox.s, sy = boardBox.y + DISH_Y * boardBox.s;
    fx.words(sx, sy + 28, 'Drop here!', '#ffd23a', 13);
    sfx('click-switch');
    return;
  }
  if (state.claw.state === 'idle') {
    state.claw.state = 'extend';
    sfx('zip', { rate: 1.25, vol: 0.7 });
  } else if (state.claw.state === 'extend') {
    state.claw.state = 'retract';
  }
}

function triggerSonar() {
  if (!overlay.hidden || !state || state.done || state.sonarCd > 0) return;
  state.sonarCd = 1.2;
  sfx('sonar');
  state.sonarRings.push({ x: state.sub.x, y: state.sub.y, r: 20, maxR: 520, alpha: 1 });
}

function finishMission() {
  state.done = true;
  let stars = 1;
  if (state.bubblesGot >= Math.ceil(state.bubbles.length * 0.5)) stars = 2;
  if (state.bubblesGot >= Math.ceil(state.bubbles.length * 0.8)) stars = 3;
  const prev = progress.best[activeMission.id];
  if (!prev || stars > prev.stars || (stars === prev.stars && state.bubblesGot > prev.bubbles)) {
    progress.best[activeMission.id] = { stars, bubbles: state.bubblesGot, time: Number(state.elapsed.toFixed(1)) };
  }
  persistScore();
  sound.win();

  const nextM = MISSIONS[activeMission.index + 1];
  overlay.replaceChildren(h('div', { class: 'in' },
    h('h1', `${activeMission.name} Cleared!`),
    h('div', { style: 'font-size:2.2rem;color:#e69600;letter-spacing:6px;margin-bottom:6px' }, '★'.repeat(stars) + '☆'.repeat(3 - stars)),
    h('p', `All ${state.toys.length} bath toys rescued to the Soap Dish! Golden bubbles: ${state.bubblesGot}/${state.bubbles.length} in ${state.elapsed.toFixed(1)}s.`),
    h('div', { class: 'row', style: 'justify-content:center' },
      nextM && button(`Next: ${nextM.name} ▶`, () => startMission(nextM), { class: 'btn big' }),
      button('Dive Again', () => startMission(activeMission), { class: 'btn soft' }),
      button('All Missions', () => openMenu(), { class: 'btn soft' }),
    ),
  ));
  overlay.hidden = false;
}

function openMenu() {
  const doneCount = Object.keys(progress.best).length;
  const zTabs = ZONES.map((z, zi) => {
    const c = MISSIONS.filter((m) => m.z === zi && progress.best[m.id]).length;
    return h('button', {
      type: 'button',
      class: 'ztab',
      'aria-pressed': selectedZone === zi,
      onclick: () => { selectedZone = zi; sfx('tap'); openMenu(); },
    }, `${z.name} (${c}/6)`, h('small', z.desc));
  });

  const list = MISSIONS.filter((m) => m.z === selectedZone).map((m) => {
    const b = progress.best[m.id];
    const stars = b ? '★'.repeat(b.stars) + '☆'.repeat(3 - b.stars) : '☆☆☆';
    return h('button', {
      type: 'button',
      class: 'mcard',
      onclick: () => startMission(m),
    },
      h('span', { class: 'stars' }, stars),
      h('b', `${m.index + 1}. ${m.name}`),
      h('small', b ? `Bubbles ${b.bubbles}/${m.bubbles} · ${b.time}s` : `${m.toys} toys · ${m.bubbles} golden bubbles`),
    );
  });

  overlay.replaceChildren(h('div', { class: 'in' },
    h('h1', 'Bath Submarine Rescue'),
    h('p', `24 underwater bathtub missions (${doneCount}/24 complete). Pilot your yellow wind-up sub, grab lost bath toys with your claw, collect golden bubbles, and drop toys into the floating Soap Dish!`),
    h('div', { class: 'ztabs' }, zTabs),
    h('div', { class: 'mgrid' }, list),
  ));
  overlay.hidden = false;
}

function collideBox(sub, box, rad = 22) {
  const cx = clamp(sub.x, box.x, box.x + box.w);
  const cy = clamp(sub.y, box.y, box.y + box.h);
  const dx = sub.x - cx, dy = sub.y - cy;
  const d = Math.hypot(dx, dy);
  if (d < rad && d > 1e-4) {
    sub.x = cx + (dx / d) * rad;
    sub.y = cy + (dy / d) * rad;
    return true;
  }
  return false;
}

const st = stage(view, (ctx, w, hh, dt) => {
  time += dt;
  const padTop = 64, padBot = 58, padSide = 12;
  const availW = Math.max(100, w - padSide * 2);
  const availH = Math.max(100, hh - padTop - padBot);
  const s = Math.min(availW / W, availH / H);
  boardBox = { x: (w - W * s) / 2, y: padTop + (availH - H * s) / 2, s };

  if (overlay.hidden && state && !state.done) {
    state.elapsed += dt;
    if (state.sonarCd > 0) state.sonarCd = Math.max(0, state.sonarCd - dt);
    const sub = state.sub;

    let ix = 0, iy = 0;
    if (keys.has('left')) ix -= 1;
    if (keys.has('right')) ix += 1;
    if (keys.has('up')) iy -= 1;
    if (keys.has('down')) iy += 1;

    if (ix === 0 && iy === 0 && pointerTarget) {
      const dx = pointerTarget[0] - sub.x;
      const dy = pointerTarget[1] - sub.y;
      const d = Math.hypot(dx, dy);
      if (d > 14) { ix = dx / d; iy = dy / d; }
    } else if (ix !== 0 || iy !== 0) {
      const m = Math.hypot(ix, iy); ix /= m; iy /= m;
    }

    // Rising bubble currents push sub upward smoothly!
    let liftY = 0;
    for (const cur of state.currents) {
      if (Math.abs(sub.x - cur.x) < cur.w / 2 + 16) {
        liftY -= cur.strength;
      }
    }

    const maxSp = state.claw.carrying ? 195 : 230;
    sub.vx += (ix * maxSp - sub.vx) * Math.min(1, dt * 6.5);
    sub.vy += (iy * maxSp + liftY * 0.55 - sub.vy) * Math.min(1, dt * 6.5);
    sub.x = clamp(sub.x + sub.vx * dt, 34, W - 34);
    sub.y = clamp(sub.y + sub.vy * dt, WATER_Y + 22, H - 52);
    if (Math.abs(sub.vx) > 12) sub.dir = sub.vx >= 0 ? 1 : -1;
    sub.tilt = clamp(sub.vy / 650 * sub.dir, -0.25, 0.25);

    // Collide with sponge reefs & castle turrets
    for (const r of state.reefs) collideBox(sub, r, 22);

    // Update & collide with bobbing soap bars
    for (const b of state.bobbers) {
      b.y = b.baseY + Math.sin(time * b.speed + b.phase) * b.amp;
      const box = { x: b.x - b.w / 2, y: b.y - b.h / 2, w: b.w, h: b.h };
      if (collideBox(sub, box, 24)) {
        sub.vx *= -0.45;
        sub.vy *= -0.45;
        sfx('boing', { vol: 0.55 });
        fx.shake(4);
      }
    }

    // Claw mechanics
    const cl = state.claw;
    if (cl.state === 'extend') {
      cl.len += 270 * dt;
      if (cl.len >= cl.maxLen) { cl.len = cl.maxLen; cl.state = 'retract'; }
    } else if (cl.state === 'retract') {
      cl.len = Math.max(0, cl.len - 250 * dt);
      if (cl.len <= 0) cl.state = 'idle';
    }

    const clawX = sub.x;
    const clawY = sub.y + 18 + cl.len;

    // Grab a lost toy with claw (or proximity if claw extended/tapped)
    if (!cl.carrying) {
      for (const toy of state.toys) {
        if (toy.rescued) continue;
        const grabDist = cl.state !== 'idle' ? 36 : 24;
        if (cl.state !== 'idle' && Math.hypot(clawX - toy.x, clawY - toy.y) < grabDist) {
          cl.carrying = toy;
          toy.carried = true;
          cl.state = 'retract';
          sfx('click-switch');
          sfx('good');
          fx.burst(boardBox.x + toy.x * s, boardBox.y + toy.y * s, { n: 12, colours: ['#ffd23a', '#7af0ff'], speed: 140, gravity: -30 });
          updateHud();
          break;
        }
      }
    } else {
      // Tow carried toy smoothly below submarine
      cl.carrying.x = sub.x;
      cl.carrying.y = sub.y + 34 + cl.len * 0.25;
      // Deliver to floating Soap Dish!
      if (Math.hypot(sub.x - DISH_X, sub.y - (DISH_Y + 26)) < 68) {
        cl.carrying.rescued = true;
        cl.carrying.carried = false;
        cl.carrying = null;
        state.rescuedCount++;
        sfx('splash');
        sfx('star');
        fx.words(boardBox.x + DISH_X * s, boardBox.y + DISH_Y * s, 'Rescued! ★', '#ffd23a', 15);
        fx.burst(boardBox.x + DISH_X * s, boardBox.y + DISH_Y * s, { n: 20, colours: ['#ffd23a', '#fff', '#7af0ff'], speed: 180 });
        updateHud();
        if (state.rescuedCount >= state.toys.length) finishMission();
      }
    }

    // Collect golden bubbles
    for (const gb of state.bubbles) {
      if (gb.got) continue;
      if (Math.hypot(sub.x - gb.x, sub.y - gb.y) < 32) {
        gb.got = true;
        state.bubblesGot++;
        sfx('bubble', { rate: 1.15 });
        sfx('coin', { vol: 0.65 });
        fx.burst(boardBox.x + gb.x * s, boardBox.y + gb.y * s, { n: 10, colours: ['#ffd23a', '#fff4b8'], speed: 130, gravity: -40 });
        updateHud();
      }
    }

    // Update sonar rings
    for (const sr of state.sonarRings) {
      sr.r += 340 * dt;
      sr.alpha = Math.max(0, 1 - sr.r / sr.maxR);
    }
    state.sonarRings = state.sonarRings.filter((sr) => sr.alpha > 0.02);
  }

  // Render scene
  ctx.clearRect(0, 0, w, hh);
  if (!state) return;

  fx.before(ctx);
  ctx.save();
  ctx.translate(boardBox.x, boardBox.y);
  ctx.scale(s, s);
  drawBathtub(ctx);
  ctx.restore();
  fx.after(ctx);
  fx.draw(ctx, dt);
});

function drawBathtub(ctx) {
  const Z = activeMission.zone;

  // Clip to bathtub frame
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(0, 0, W, H, 24);
  ctx.clip();

  // Tiled bathroom wall above waterline
  ctx.fillStyle = '#e8f7fc';
  ctx.fillRect(0, 0, W, WATER_Y);
  ctx.strokeStyle = '#c2e4f0';
  ctx.lineWidth = 2;
  for (let x = 0; x < W; x += 44) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, WATER_Y); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(0, 40); ctx.lineTo(W, 40); ctx.stroke();

  // Bath water gradient
  const wg = ctx.createLinearGradient(0, WATER_Y, 0, H);
  wg.addColorStop(0, Z.waterTop);
  wg.addColorStop(1, Z.waterBot);
  ctx.fillStyle = wg;
  ctx.fillRect(0, WATER_Y, W, H - WATER_Y);

  // Ceramic bathtub floor
  ctx.fillStyle = '#d9eef5';
  ctx.fillRect(0, H - 36, W, 36);
  ctx.fillStyle = '#ffffff88';
  ctx.fillRect(0, H - 36, W, 6);

  // Rising soap-bubble currents
  for (const cur of state.currents) {
    const cg = ctx.createLinearGradient(cur.x - cur.w / 2, 0, cur.x + cur.w / 2, 0);
    cg.addColorStop(0, '#ffffff00');
    cg.addColorStop(0.5, '#ffffff38');
    cg.addColorStop(1, '#ffffff00');
    ctx.fillStyle = cg;
    ctx.fillRect(cur.x - cur.w / 2, WATER_Y, cur.w, H - WATER_Y - 36);
    ctx.fillStyle = '#ffffff99';
    for (let i = 0; i < 8; i++) {
      const by = H - 40 - (((time * 110 + i * 58 + cur.phase * 30) % (H - WATER_Y - 45)));
      const bx = cur.x + Math.sin(by * 0.05 + i) * (cur.w * 0.3);
      ctx.beginPath(); ctx.arc(bx, by, 4 + (i % 3), 0, Math.PI * 2); ctx.fill();
    }
  }

  // Ambient rising bubbles
  ctx.strokeStyle = '#ffffff66';
  ctx.lineWidth = 1.5;
  for (const b of bgBubbles) {
    const by = calm ? b.y : WATER_Y + ((b.y - WATER_Y - time * b.sp + 2000) % (H - WATER_Y - 40));
    ctx.beginPath(); ctx.arc(b.x, by, b.r, 0, Math.PI * 2); ctx.stroke();
  }

  // Sunken plastic castle backdrop
  for (const c of state.castles) {
    ctx.fillStyle = '#7c5cd6aa';
    ctx.fillRect(c.x + 28, c.y + 38, c.w - 56, c.h - 38);
    // Castle archway
    ctx.fillStyle = Z.waterBot;
    ctx.beginPath();
    ctx.arc(c.x + c.w / 2, c.y + c.h, 24, Math.PI, 0);
    ctx.fill();
    // Little castle flags
    ctx.fillStyle = '#ffd23a';
    ctx.beginPath(); ctx.moveTo(c.x + 18, c.y - 26); ctx.lineTo(c.x + 36, c.y - 18); ctx.lineTo(c.x + 18, c.y - 10); ctx.fill();
    ctx.beginPath(); ctx.moveTo(c.x + c.w - 18, c.y - 26); ctx.lineTo(c.x + c.w, c.y - 18); ctx.lineTo(c.x + c.w - 18, c.y - 10); ctx.fill();
  }

  // Sponge reefs & castle turrets
  for (const r of state.reefs) {
    if (r.kind === 'castle') {
      ctx.fillStyle = '#9a75f0';
      ctx.strokeStyle = '#4c2c96';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.roundRect(r.x, r.y, r.w, r.h, 6); ctx.fill(); ctx.stroke();
      // Battlements
      ctx.fillStyle = '#ffd23a';
      ctx.beginPath(); ctx.moveTo(r.x - 4, r.y); ctx.lineTo(r.x + r.w / 2, r.y - 22); ctx.lineTo(r.x + r.w + 4, r.y); ctx.closePath(); ctx.fill();
    } else {
      ctx.fillStyle = Z.sponge;
      ctx.strokeStyle = '#00000028';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.roundRect(r.x, r.y, r.w, r.h, 18); ctx.fill(); ctx.stroke();
      // Sponge pores
      ctx.fillStyle = '#00000020';
      for (let px = r.x + 16; px < r.x + r.w - 10; px += 22) {
        for (let py = r.y + 18; py < r.y + r.h - 12; py += 24) {
          ctx.beginPath(); ctx.arc(px, py, 5, 0, Math.PI * 2); ctx.fill();
        }
      }
    }
  }

  // Bobbing giant soap bars
  for (const b of state.bobbers) {
    ctx.fillStyle = b.color;
    ctx.strokeStyle = '#ffffffcc';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(b.x - b.w / 2, b.y - b.h / 2, b.w, b.h, 16);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1d235088';
    ctx.font = '700 11px Andika, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SOAP', b.x, b.y);
  }

  // Golden bubbles
  for (const gb of state.bubbles) {
    if (gb.got) continue;
    const by = gb.y + (calm ? 0 : Math.sin(time * 2.5 + gb.phase) * 5);
    const gg = ctx.createRadialGradient(gb.x - 4, by - 4, 2, gb.x, by, 14);
    gg.addColorStop(0, '#fffdf0');
    gg.addColorStop(0.55, '#ffd23acc');
    gg.addColorStop(1, '#f3ae2266');
    ctx.fillStyle = gg;
    ctx.beginPath(); ctx.arc(gb.x, by, 13, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  // Lost bath toys
  for (const toy of state.toys) {
    if (toy.rescued) continue;
    ctx.save();
    ctx.translate(toy.x, toy.y);
    // Gentle glow halo
    ctx.fillStyle = '#ffffff44';
    ctx.beginPath(); ctx.arc(0, 0, 20, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = toy.kind.color;
    ctx.strokeStyle = '#1d2350';
    ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(0, 0, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Cute eyes
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(-4, -3, 3.5, 0, Math.PI * 2); ctx.arc(4, -3, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1d2350';
    ctx.beginPath(); ctx.arc(-4, -3, 1.6, 0, Math.PI * 2); ctx.arc(4, -3, 1.6, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // Giant rubber ducks bobbing on surface
  for (const d of state.ducks) {
    const dy = d.y + (calm ? 0 : Math.sin(time * 2 + d.phase) * 4);
    ctx.save();
    ctx.translate(d.x, dy);
    ctx.scale(d.dir * d.size, d.size);
    ctx.fillStyle = '#ffd633';
    ctx.strokeStyle = '#b57b00';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(0, 10, 30, 18, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(20, -8, 15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ff7b29';
    ctx.beginPath(); ctx.moveTo(32, -10); ctx.lineTo(44, -6); ctx.lineTo(32, -2); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#1d2350';
    ctx.beginPath(); ctx.arc(24, -12, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // Floating Soap Dish drop-off!
  const dishGlow = state.claw.carrying ? (calm ? 1 : 0.65 + 0.35 * Math.sin(time * 6)) : 0.35;
  ctx.fillStyle = `rgba(255,214,74,${(dishGlow * 0.4).toFixed(2)})`;
  ctx.beginPath(); ctx.arc(DISH_X, DISH_Y + 12, 54, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.strokeStyle = '#ff8fc4';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(DISH_X - 54, DISH_Y - 12);
  ctx.lineTo(DISH_X + 54, DISH_Y - 12);
  ctx.quadraticCurveTo(DISH_X + 46, DISH_Y + 14, DISH_X, DISH_Y + 16);
  ctx.quadraticCurveTo(DISH_X - 46, DISH_Y + 14, DISH_X - 54, DISH_Y - 12);
  ctx.closePath();
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#1d2350';
  ctx.font = '700 12px Andika, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('SOAP DISH', DISH_X, DISH_Y + 5);

  // Waterline foam wave
  ctx.strokeStyle = '#ffffffcc';
  ctx.lineWidth = 6;
  ctx.beginPath();
  for (let x = 0; x <= W; x += 24) {
    const wy = WATER_Y + Math.sin(x * 0.04 + (calm ? 0 : time * 3)) * 3;
    if (x === 0) ctx.moveTo(x, wy); else ctx.lineTo(x, wy);
  }
  ctx.stroke();

  // Sonar rings
  for (const sr of state.sonarRings) {
    ctx.strokeStyle = `rgba(122,240,255,${sr.alpha.toFixed(2)})`;
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(sr.x, sr.y, sr.r, 0, Math.PI * 2); ctx.stroke();
  }

  // Retractable Claw Cable & Grabber
  const sub = state.sub;
  const cl = state.claw;
  if (cl.len > 2 || cl.carrying) {
    const endY = sub.y + 18 + cl.len;
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(sub.x, sub.y + 16); ctx.lineTo(sub.x, endY); ctx.stroke();
    ctx.strokeStyle = '#ffd23a';
    ctx.lineWidth = 4;
    const openSpread = cl.carrying ? 7 : 13;
    ctx.beginPath();
    ctx.moveTo(sub.x - openSpread, endY + 10);
    ctx.lineTo(sub.x, endY);
    ctx.lineTo(sub.x + openSpread, endY + 10);
    ctx.stroke();
  }

  // Yellow Wind-Up Bathtub Submarine!
  ctx.save();
  ctx.translate(sub.x, sub.y);
  ctx.scale(sub.dir, 1);
  ctx.rotate(sub.tilt);

  // Soft headlight beam
  const beam = ctx.createLinearGradient(24, 0, 125, 0);
  beam.addColorStop(0, '#fff7b255');
  beam.addColorStop(1, '#fff7b200');
  ctx.fillStyle = beam;
  ctx.beginPath(); ctx.moveTo(26, -6); ctx.lineTo(125, -34); ctx.lineTo(125, 34); ctx.lineTo(26, 6); ctx.closePath(); ctx.fill();

  // Wind-up key on top-back
  ctx.strokeStyle = '#e8a838';
  ctx.lineWidth = 3.5;
  const keySpin = calm ? 1 : Math.cos(time * 8);
  ctx.beginPath(); ctx.moveTo(-14, -14); ctx.lineTo(-14, -26); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(-14, -30, Math.max(2, Math.abs(keySpin) * 10), 5, 0, 0, Math.PI * 2); ctx.stroke();

  // Periscope
  ctx.strokeStyle = '#ffd23a';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(2, -16); ctx.lineTo(2, -30); ctx.lineTo(12, -30); ctx.stroke();
  ctx.fillStyle = '#7af0ff';
  ctx.fillRect(10, -33, 4, 6);

  // Rear propeller
  ctx.fillStyle = '#e85a4f';
  const propH = calm ? 12 : 6 + Math.abs(Math.sin(time * 22)) * 10;
  ctx.beginPath(); ctx.ellipse(-34, 0, 5, propH, 0, 0, Math.PI * 2); ctx.fill();

  // Hull
  ctx.fillStyle = '#ffd23a';
  ctx.strokeStyle = '#1d2350';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(0, 0, 31, 18, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  // Red stripe
  ctx.fillStyle = '#e85a4f';
  ctx.fillRect(-26, 2, 52, 5);

  // Porthole with Periscope Bunny peeking out
  ctx.fillStyle = '#9ff0ff';
  ctx.beginPath(); ctx.arc(10, -2, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#fff0a8';
  ctx.beginPath(); ctx.arc(10, 0, 5.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#1d2350';
  ctx.beginPath(); ctx.arc(12, -1, 1.5, 0, Math.PI * 2); ctx.fill();

  ctx.restore();
  ctx.restore(); // end tub clip

  // Outer tub rim border
  ctx.strokeStyle = '#ffffffaa';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(0, 0, W, H, 24);
  ctx.stroke();
}

// Drag steering on canvas
drag(st.canvas, {
  down(x, y) {
    if (!overlay.hidden || !state || state.done) return false;
    pointerTarget = [(x - boardBox.x) / boardBox.s, (y - boardBox.y) / boardBox.s];
  },
  move(x, y) {
    if (pointerTarget) pointerTarget = [(x - boardBox.x) / boardBox.s, (y - boardBox.y) / boardBox.s];
  },
  up() {
    pointerTarget = null;
  },
});

addEventListener('press', (e) => {
  if (overlay.hidden && (e.detail === 'jump' || e.detail === 'go')) triggerClaw();
});

openMenu();
