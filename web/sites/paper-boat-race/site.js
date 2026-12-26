import { h, $, ready, save, sound, score, stage, drag, button, keep, open, api, keys, clamp, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { HULLS, PAPERS, EMBLEMS, RIVALS, COURSES, defaultBoat, streamCenterX, buildCourseItems, drawBoatSide, drawBoatTop, makeBoatThumb } from './courses.js';

await ready;

// Declare all state and timers up front (no TDZ)
const main = $('#main');
const view = h('div', { class: 'full' });
main.append(view);

const fx = sparks();

let saved = await save.get('boatregatta', { boat: defaultBoat(), best: {} });
let boat = { ...defaultBoat(), ...(saved.boat ?? {}) };
let bestCourses = saved.best ?? {};
let currentMadeId = null;
let currentMadeTitle = '';

const openMatch = /^#open\/(\d+)$/.exec(location.hash);
if (openMatch) {
  const m = await api(`made/${openMatch[1]}`).catch(() => null);
  if (m?.data) {
    boat = { ...defaultBoat(), ...m.data };
    currentMadeId = m.id;
    currentMadeTitle = m.title || '';
  }
}

let mode = 'studio'; // 'studio' | 'courses' | 'race'
let activeCourse = COURSES[0];
let race = null;
let pointerX = null;
let touchSteer = 0;
let holdingPuff = false;
let time = 0;
let puffSfxCooldown = 0;

// UI containers
const overlay = h('div', { class: 'overlay' });
const hudLeft = h('div', { class: 'pill' });
const hudRight = h('div', { class: 'pill' });
const btnCoursesHud = button('Courses', () => { mode = 'courses'; renderOverlay(); }, { class: 'btn soft' });
const btnStudioHud = button('Fold Boat', () => { mode = 'studio'; renderOverlay(); }, { class: 'btn soft' });
const hud = h('div', { class: 'hud', hidden: true },
  h('div', { class: 'row' }, hudLeft, hudRight),
  h('div', { class: 'row' }, btnCoursesHud, btnStudioHud),
);

const btnLeft = h('button', {
  type: 'button', class: 'sbtn', 'aria-label': 'Steer left',
  onpointerdown: (e) => { e.preventDefault(); touchSteer = -1; },
  onpointerup: () => { if (touchSteer === -1) touchSteer = 0; },
  onpointercancel: () => { if (touchSteer === -1) touchSteer = 0; },
  onpointerleave: () => { if (touchSteer === -1) touchSteer = 0; },
}, '◀');
const btnRight = h('button', {
  type: 'button', class: 'sbtn', 'aria-label': 'Steer right',
  onpointerdown: (e) => { e.preventDefault(); touchSteer = 1; },
  onpointerup: () => { if (touchSteer === 1) touchSteer = 0; },
  onpointercancel: () => { if (touchSteer === 1) touchSteer = 0; },
  onpointerleave: () => { if (touchSteer === 1) touchSteer = 0; },
}, '▶');
const puffBtn = h('button', {
  type: 'button', class: 'puffbtn',
  onpointerdown: (e) => { e.preventDefault(); holdingPuff = true; },
  onpointerup: () => { holdingPuff = false; },
  onpointercancel: () => { holdingPuff = false; },
  onpointerleave: () => { holdingPuff = false; },
}, '🌬️ Blow Sail!');
const controlBar = h('div', { class: 'cbar', hidden: true }, btnLeft, puffBtn, btnRight);
const finishBox = h('div', { class: 'finishcard', hidden: true });

view.append(hud, controlBar, finishBox, overlay);

const previewCv = h('canvas', { class: 'preview', width: 320, height: 185 });
const pCtx = previewCv.getContext('2d');

function persist() {
  save.set('boatregatta', { boat, best: bestCourses });
  let pts = 0;
  for (const c of COURSES) {
    const b = bestCourses[c.id];
    if (b) pts += (5 - b.place) * 120 + Math.max(0, Math.round(60 - b.time));
  }
  if (pts > 0) score('paper-boat-race', pts);
}

function ordinal(n) {
  return n === 1 ? '1st 🥇' : n === 2 ? '2nd 🥈' : n === 3 ? '3rd 🥉' : '4th';
}

function renderPreview() {
  if (mode !== 'studio') return;
  const w = previewCv.width, hh = previewCv.height;
  const g = pCtx.createLinearGradient(0, 0, 0, hh);
  g.addColorStop(0, '#c2efff');
  g.addColorStop(0.62, '#ecfbff');
  g.addColorStop(0.62, '#3eb5d9');
  g.addColorStop(1, '#237fa1');
  pCtx.fillStyle = g;
  pCtx.fillRect(0, 0, w, hh);

  // Rippling stream bands
  pCtx.strokeStyle = '#ffffff66';
  pCtx.lineWidth = 3;
  for (let i = 0; i < 3; i++) {
    const rx = ((time * (40 + i * 15) + i * 110) % (w + 120)) - 60;
    const ry = 132 + i * 18;
    pCtx.beginPath(); pCtx.moveTo(rx, ry); pCtx.lineTo(rx + 48, ry); pCtx.stroke();
  }

  drawBoatSide(pCtx, boat, w / 2, 110, 1.6, calm ? 0 : time);
}

function renderOverlay() {
  hud.hidden = mode !== 'race';
  controlBar.hidden = mode !== 'race';
  finishBox.hidden = true;
  if (mode === 'race') {
    overlay.hidden = true;
    return;
  }
  overlay.hidden = false;

  const wonCount = COURSES.filter((c) => bestCourses[c.id]?.place === 1).length;
  const header = h('div', { class: 'topbar' },
    h('h1', 'Paper Boat Regatta'),
    h('div', { class: 'tabs' },
      button('Fold Boat', () => { mode = 'studio'; renderOverlay(); }, { class: 'btn', 'aria-pressed': mode === 'studio' }),
      button(`8 Stream Courses (${wonCount}/8 🥇)`, () => { mode = 'courses'; renderOverlay(); }, { class: 'btn', 'aria-pressed': mode === 'courses' }),
    ),
  );

  if (mode === 'studio') {
    const leftCard = h('div', { class: 'card' },
      previewCv,
      button('Launch Into Regatta! ▶', () => { mode = 'courses'; sfx('go'); renderOverlay(); }, { class: 'btn big', style: 'min-height:54px;font-size:1.25rem;width:100%' }),
      h('div', { class: 'row', style: 'justify-content:center' },
        button('Keep Paper Boat', async () => {
          const thumb = makeBoatThumb(boat);
          const pName = PAPERS[boat.paper]?.name ?? 'Paper';
          const hName = HULLS[boat.hull]?.name ?? 'Boat';
          const r = await keep('boatcraft', { data: { ...boat }, thumb, id: currentMadeId, title: currentMadeTitle || `${pName} ${hName}` });
          if (r) { currentMadeId = r.id; currentMadeTitle = r.title; }
        }, { class: 'btn soft' }),
        button('Open Saved', async () => {
          const m = await open('boatcraft');
          if (m?.data) {
            boat = { ...defaultBoat(), ...m.data };
            currentMadeId = m.id;
            currentMadeTitle = m.title || '';
            persist();
            sfx('open');
            renderOverlay();
          }
        }, { class: 'btn soft' }),
        button('Surprise Fold', () => {
          boat = {
            hull: Math.floor(Math.random() * HULLS.length),
            paper: Math.floor(Math.random() * PAPERS.length),
            emblem: Math.floor(Math.random() * EMBLEMS.length),
          };
          sfx('page');
          persist();
          renderOverlay();
        }, { class: 'btn soft' }),
      ),
    );

    const rightCard = h('div', { class: 'card' },
      h('div', { class: 'sec-title' }, 'Hull Fold Style'),
      h('div', { class: 'optgrid' }, HULLS.map((hl, idx) => h('button', {
        type: 'button', class: 'opt', 'aria-pressed': boat.hull === idx,
        onclick: () => { boat.hull = idx; sfx('page', { vol: 0.6 }); persist(); renderOverlay(); },
      }, hl.name))),

      h('div', { class: 'sec-title' }, 'Paper Stock & Colour'),
      h('div', { class: 'optgrid' }, PAPERS.map((p, idx) => h('button', {
        type: 'button', class: 'opt', 'aria-pressed': boat.paper === idx,
        onclick: () => { boat.paper = idx; persist(); renderOverlay(); },
      }, h('span', { class: 'swatch', style: `background:linear-gradient(90deg,${p.hull} 0 65%,${p.trim} 65% 100%)` }), p.name))),

      h('div', { class: 'sec-title' }, 'Sail Emblem'),
      h('div', { class: 'optgrid' }, EMBLEMS.map((e, idx) => h('button', {
        type: 'button', class: 'opt', 'aria-pressed': boat.emblem === idx,
        onclick: () => { boat.emblem = idx; persist(); renderOverlay(); },
      }, e.name))),
    );

    overlay.replaceChildren(h('div', { class: 'shell' }, header, h('div', { class: 'studio' }, leftCard, rightCard)));
  } else {
    const sub = h('p', { style: 'color:#fff;font-weight:700;margin:0' },
      'Tap or hold Blow Sail (Space / Up / Button) to puff wind into your sail, ride bright current ribbons, and outrace 3 rival paper boats!');
    const grid = h('div', { class: 'cgrid' }, COURSES.map((cr, i) => {
      const b = bestCourses[cr.id];
      return h('button', {
        type: 'button', class: 'ccard',
        onclick: () => startRace(cr),
      },
        h('small', `Course ${i + 1} · ${cr.setting}`),
        h('b', cr.name),
        h('div', { class: 'place' }, b ? `Best: ${ordinal(b.place)} · ${b.time.toFixed(1)}s` : 'Unraced — 4 Boat Regatta'),
        h('small', `${cr.currents} Currents · ${cr.lilies} Lily Pads · ${cr.ducks} Ducks`),
      );
    }));
    overlay.replaceChildren(h('div', { class: 'shell' }, header, sub, grid));
  }
}

function startRace(course) {
  activeCourse = course;
  mode = 'race';
  pointerX = null;
  touchSteer = 0;
  holdingPuff = false;
  const hSpec = HULLS[boat.hull] ?? HULLS[0];

  const racers = [
    {
      isPlayer: true, name: 'Your Boat', boat,
      y: 40, x: streamCenterX(course, 40) - 48, vx: 0, vy: 50, rot: 0,
      breath: 100, puffing: false, slowTimer: 0, currentTimer: 0,
      speedMul: hSpec.speed, turnMul: hSpec.turn, sailMul: hSpec.sail,
      finishTime: null,
    },
    ...RIVALS.map((rv, idx) => ({
      isPlayer: false, name: rv.name, boat: rv.boat,
      y: 40, x: streamCenterX(course, 40) - 16 + idx * 34, vx: 0, vy: 50, rot: 0,
      breath: 100, puffing: false, slowTimer: 0, currentTimer: 0,
      skill: rv.skill, laneBias: (idx - 1) * 44, finishTime: null,
    })),
  ];

  race = {
    course,
    items: buildCourseItems(course),
    racers,
    puffs: [],
    countdown: 2.2,
    lastBeep: 3,
    elapsed: 0,
    finished: false,
  };
  sfx('countdown');
  renderOverlay();
}

function finishRegatta(playerPlace) {
  race.finished = true;
  const cr = race.course;
  const t = race.elapsed;
  const prev = bestCourses[cr.id];
  if (!prev || playerPlace < prev.place || (playerPlace === prev.place && t < prev.time)) {
    bestCourses[cr.id] = { place: Math.min(playerPlace, prev?.place ?? 4), time: prev ? Math.min(t, prev.time) : t };
  }
  persist();

  if (playerPlace === 1) sound.win();
  else if (playerPlace === 2) sfx('applause');
  else sfx('good');

  const idx = COURSES.findIndex((c) => c.id === cr.id);
  const next = COURSES[idx + 1];

  const standings = [...race.racers].sort((a, b) => {
    if (a.finishTime !== null && b.finishTime !== null) return a.finishTime - b.finishTime;
    if (a.finishTime !== null) return -1;
    if (b.finishTime !== null) return 1;
    return b.y - a.y;
  });

  finishBox.hidden = false;
  finishBox.replaceChildren(h('div', { class: 'in' },
    h('h2', playerPlace === 1 ? '🏆 1st Place Regatta Winner!' : `⛵ Finished ${ordinal(playerPlace)}!`),
    h('div', { style: 'font:400 2rem/1 var(--puffy);color:#2c9eb8' }, `${t.toFixed(2)}s`),
    h('ol', { style: 'text-align:left;margin:4px auto;padding-left:1.5em;font-weight:700' },
      standings.map((r) => h('li', `${r.name}${r.isPlayer ? ' (You!)' : ''}`)),
    ),
    h('div', { class: 'row', style: 'justify-content:center;margin-top:6px' },
      next && button(`Next: ${next.name} ▶`, () => startRace(next), { class: 'btn big', style: 'min-height:52px;font-size:1.15rem' }),
      button('Race Again', () => startRace(cr), { class: 'btn' }),
      button('All 8 Courses', () => { mode = 'courses'; renderOverlay(); }, { class: 'btn soft' }),
    ),
  ));
}

function updateRace(dt, w, hgt) {
  if (!race || race.finished) return;
  const cr = race.course;

  if (race.countdown > 0) {
    race.countdown -= dt;
    const step = Math.ceil(race.countdown);
    if (step < race.lastBeep && step > 0) {
      race.lastBeep = step;
      sfx('tick', { rate: 1 + (3 - step) * 0.12 });
    }
    if (race.countdown <= 0) {
      sfx('go');
      fx.words(w / 2, hgt * 0.4, 'SAIL AWAY!', '#ffd23a', 22);
    }
    return;
  }

  race.elapsed += dt;
  if (puffSfxCooldown > 0) puffSfxCooldown -= dt;

  // Animate bobbing ducks
  for (const it of race.items) {
    if (it.kind === 'duck') {
      it.ox = it.baseOx + Math.sin(time * 1.4 + it.phase) * it.amp;
    }
  }

  const player = race.racers[0];

  for (const r of race.racers) {
    const cx = streamCenterX(cr, r.y);
    const halfW = cr.width * 0.5 - 22;

    if (r.isPlayer) {
      let steer = 0;
      if (keys.has('left')) steer -= 1;
      if (keys.has('right')) steer += 1;
      if (touchSteer !== 0) steer = touchSteer;
      if (pointerX !== null) {
        const worldTarget = cx + (pointerX - w * 0.5);
        steer = clamp((worldTarget - r.x) / 68, -1, 1);
      }

      const wantPuff = holdingPuff || keys.has('jump') || keys.has('up');
      if (wantPuff && r.breath > 6) {
        r.puffing = true;
        r.breath = Math.max(0, r.breath - dt * 44);
        if (puffSfxCooldown <= 0) {
          sfx('whoosh', { vol: 0.35, rate: 1.3 });
          puffSfxCooldown = 0.42;
        }
        if (Math.random() < dt * 16) {
          race.puffs.push({ x: r.x + (Math.random() - 0.5) * 14, y: r.y - 24, life: 0.45, r: 8 });
        }
      } else {
        r.puffing = false;
        r.breath = Math.min(100, r.breath + dt * 36);
      }

      r.vx += steer * 560 * r.turnMul * dt;
      r.vx *= Math.pow(0.05, dt);
      let targetVy = (128 + (r.puffing ? 88 * r.sailMul : 0)) * r.speedMul;
      if (r.currentTimer > 0) { r.currentTimer -= dt; targetVy += 92; }
      if (r.slowTimer > 0) { r.slowTimer -= dt; targetVy *= 0.52; }
      r.vy += (targetVy - r.vy) * Math.min(1, dt * 3.8);
    } else {
      // Rival paper boat AI: follow stream center + slight weave, ride currents, avoid obstacles
      const aheadCx = streamCenterX(cr, r.y + 120);
      let targetX = aheadCx + r.laneBias * Math.sin(r.y * 0.004 + r.skill * 3);
      for (const it of race.items) {
        const dy = it.y - r.y;
        if (dy > 10 && dy < 150) {
          const ix = streamCenterX(cr, it.y) + it.ox;
          if (it.kind === 'current' && Math.abs(ix - r.x) < 110) {
            targetX = ix;
          } else if (it.kind !== 'current' && Math.abs(ix - r.x) < 38) {
            targetX += ix > r.x ? -58 : 58;
          }
        }
      }
      const steer = clamp((targetX - r.x) / 55, -1, 1);
      r.vx += steer * 380 * dt;
      r.vx *= Math.pow(0.08, dt);
      r.puffing = Math.sin(time * 2.2 + r.skill * 10) > 0.15;
      let targetVy = (146 + (r.puffing ? 42 : 0)) * r.skill;
      if (r.currentTimer > 0) { r.currentTimer -= dt; targetVy += 70; }
      if (r.slowTimer > 0) { r.slowTimer -= dt; targetVy *= 0.58; }
      r.vy += (targetVy - r.vy) * Math.min(1, dt * 3.2);
    }

    r.x += r.vx * dt;
    r.y += r.vy * dt;
    r.rot = clamp(r.vx / 240, -0.45, 0.45);

    // Keep inside curved stream banks
    const curCx = streamCenterX(cr, r.y);
    if (r.x < curCx - halfW) { r.x = curCx - halfW; r.vx = Math.abs(r.vx) * 0.4; }
    if (r.x > curCx + halfW) { r.x = curCx + halfW; r.vx = -Math.abs(r.vx) * 0.4; }

    // Item interactions
    for (const it of race.items) {
      if (Math.abs(it.y - r.y) > (it.kind === 'current' ? it.len * 0.6 : 28)) continue;
      const ix = streamCenterX(cr, it.y) + it.ox;
      if (it.kind === 'current') {
        if (Math.abs(ix - r.x) < it.w * 0.72) {
          if (r.isPlayer && r.currentTimer <= 0.05) {
            sfx('waves', { vol: 0.45, rate: 1.25 });
            fx.words(w / 2 + (r.x - curCx), hgt * 0.65, 'CURRENT BOOST!', '#a8f7ff', 14);
          }
          r.currentTimer = 0.5;
        }
      } else if (Math.hypot(ix - r.x, it.y - r.y) < it.r + 14) {
        if (it.kind === 'duck') {
          const push = r.x < ix ? -150 : 150;
          r.vx = push;
          r.vy *= 0.85;
          if (r.isPlayer) {
            sfx('bounce', { rate: 1.25 });
            fx.burst(w / 2 + (r.x - curCx), hgt * 0.72, { n: 10, colours: ['#ffd23a', '#fff', '#7af0ff'], speed: 150 });
          }
        } else if (r.slowTimer <= 0.05) {
          r.slowTimer = 0.55;
          r.vy *= 0.65;
          if (r.isPlayer) {
            sfx(it.kind === 'lily' ? 'splash' : 'bump', { vol: 0.6 });
            fx.shake(5);
            fx.words(w / 2 + (r.x - curCx), hgt * 0.68, it.kind === 'lily' ? 'Lily Pad!' : 'Twig Bump!', '#fff', 13);
          }
        }
      }
    }

    if (r.y >= cr.length && r.finishTime === null) {
      r.finishTime = race.elapsed;
    }
  }

  // Update wind puff rings
  for (const pf of race.puffs) {
    pf.life -= dt;
    pf.y += 42 * dt;
    pf.r += 26 * dt;
  }
  race.puffs = race.puffs.filter((pf) => pf.life > 0);

  // Compute player's current rank
  const place = 1 + race.racers.filter((r) => !r.isPlayer && r.y > player.y).length;
  const pct = clamp(Math.round((player.y / cr.length) * 100), 0, 100);
  hudLeft.replaceChildren(h('b', ordinal(place)), h('span', `${pct}% · ${race.elapsed.toFixed(1)}s`));
  hudRight.replaceChildren(h('span', 'Wind Puff'), h('b', `${Math.round(player.breath)}%`));

  if (player.finishTime !== null) {
    finishRegatta(place);
  }
}

function drawRace(ctx, w, hgt) {
  const cr = race?.course ?? activeCourse;
  const player = race?.racers[0];
  const camY = player ? player.y : time * 80;
  const camCenterX = streamCenterX(cr, camY);
  const playerScreenY = hgt * 0.72;

  const toScreen = (wx, wy) => [w * 0.5 + (wx - camCenterX), playerScreenY - (wy - camY)];

  // Lush garden grass backdrop
  ctx.fillStyle = cr.grassCol;
  ctx.fillRect(0, 0, w, hgt);

  // Soft garden grass texture dots / daisies
  const startRow = Math.floor((camY - 260) / 90) * 90;
  const endRow = camY + hgt + 120;
  for (let wy = startRow; wy <= endRow; wy += 90) {
    const [, sy] = toScreen(0, wy);
    const seed = Math.abs(Math.floor(wy / 90));
    for (const side of [-1, 1]) {
      const fxPos = streamCenterX(cr, wy) + side * (cr.width * 0.5 + 58 + ((seed * 37) % 130));
      const [sx] = toScreen(fxPos, wy);
      // Little garden daisies & clover bushes
      ctx.fillStyle = '#3f8a48';
      ctx.beginPath(); ctx.arc(sx, sy, 18, 0, Math.PI * 2); ctx.fill();
      if (seed % 2 === 0) {
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(sx - 5, sy - 4, 5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffd23a';
        ctx.beginPath(); ctx.arc(sx - 5, sy - 4, 2.5, 0, Math.PI * 2); ctx.fill();
      }
    }
  }

  // Stream outer stone/gutter banks & water channel
  const step = 24;
  const yMin = camY - (hgt - playerScreenY) - 60;
  const yMax = camY + playerScreenY + 80;
  const ptsL = [], ptsR = [], bankL = [], bankR = [];
  for (let wy = yMin; wy <= yMax; wy += step) {
    const cx = streamCenterX(cr, wy);
    const half = cr.width * 0.5;
    ptsL.push(toScreen(cx - half, wy));
    ptsR.push(toScreen(cx + half, wy));
    bankL.push(toScreen(cx - half - 18, wy));
    bankR.push(toScreen(cx + half + 18, wy));
  }

  // Gutter / stone bank edge
  ctx.fillStyle = cr.bankCol;
  ctx.beginPath();
  bankL.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  for (let i = bankR.length - 1; i >= 0; i--) ctx.lineTo(bankR[i][0], bankR[i][1]);
  ctx.closePath();
  ctx.fill();

  // Stream water
  ctx.fillStyle = cr.waterCol;
  ctx.beginPath();
  ptsL.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  for (let i = ptsR.length - 1; i >= 0; i--) ctx.lineTo(ptsR[i][0], ptsR[i][1]);
  ctx.closePath();
  ctx.fill();

  // Gentle scrolling water shimmer streaks
  ctx.strokeStyle = '#ffffff38';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (let wy = Math.floor(yMin / 70) * 70; wy <= yMax; wy += 70) {
    const cx = streamCenterX(cr, wy);
    const shift = ((wy / 70) % 3 - 1) * (cr.width * 0.24);
    const [sx, sy] = toScreen(cx + shift, wy + ((time * 90) % 70));
    ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx, sy + 26); ctx.stroke();
  }

  // Finish checkered ribbon
  if (cr.length >= yMin && cr.length <= yMax) {
    const fcx = streamCenterX(cr, cr.length);
    const [lx, ly] = toScreen(fcx - cr.width * 0.5, cr.length);
    const segs = 12;
    const sw = cr.width / segs;
    for (let i = 0; i < segs; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#fff' : '#1d2350';
      ctx.fillRect(lx + i * sw, ly - 10, sw, 10);
      ctx.fillStyle = i % 2 === 0 ? '#1d2350' : '#fff';
      ctx.fillRect(lx + i * sw, ly, sw, 10);
    }
  }

  // Course items
  if (race) {
    for (const it of race.items) {
      if (it.y < yMin - 120 || it.y > yMax + 120) continue;
      const ix = streamCenterX(cr, it.y) + it.ox;
      const [sx, sy] = toScreen(ix, it.y);
      if (it.kind === 'current') {
        // Shimmering fast current ribbon with chevrons
        ctx.save();
        ctx.translate(sx, sy);
        ctx.fillStyle = '#9ff5ff55';
        ctx.beginPath();
        ctx.roundRect(-it.w * 0.5, -it.len * 0.5, it.w, it.len, 16);
        ctx.fill();
        ctx.strokeStyle = '#ffffffcc';
        ctx.lineWidth = 3;
        const flow = (time * 80) % 32;
        for (let oy = -it.len * 0.35; oy <= it.len * 0.35; oy += 32) {
          const cy = oy - flow + 16;
          ctx.beginPath();
          ctx.moveTo(-10, cy + 6); ctx.lineTo(0, cy - 5); ctx.lineTo(10, cy + 6);
          ctx.stroke();
        }
        ctx.restore();
      } else if (it.kind === 'lily') {
        ctx.save();
        ctx.translate(sx, sy);
        ctx.rotate(it.rot);
        ctx.fillStyle = '#38a852';
        ctx.strokeStyle = '#1e6931';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, it.r, 0.35, Math.PI * 2 - 0.35);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        if (it.flower) {
          ctx.fillStyle = '#ff9ec4';
          for (let k = 0; k < 5; k++) {
            const a = (k * Math.PI * 2) / 5;
            ctx.beginPath(); ctx.ellipse(Math.cos(a) * 6, Math.sin(a) * 6, 5, 3, a, 0, Math.PI * 2); ctx.fill();
          }
          ctx.fillStyle = '#ffd23a';
          ctx.beginPath(); ctx.arc(0, 0, 3.5, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      } else if (it.kind === 'duck') {
        ctx.save();
        ctx.translate(sx, sy);
        ctx.fillStyle = '#ffd23a';
        ctx.strokeStyle = '#7a4c00';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(0, 0, 15, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(8, -6, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#ff7a1a';
        ctx.beginPath(); ctx.ellipse(16, -6, 5, 3, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#1d2350';
        ctx.beginPath(); ctx.arc(10, -8, 1.8, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      } else if (it.kind === 'twig') {
        ctx.save();
        ctx.translate(sx, sy);
        ctx.rotate(it.rot);
        ctx.strokeStyle = '#6e4726';
        ctx.lineWidth = 7;
        ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-22, 0); ctx.lineTo(22, 0); ctx.moveTo(4, 0); ctx.lineTo(14, -10); ctx.stroke();
        ctx.restore();
      }
    }

    // Wind puff rings behind player sail
    for (const pf of race.puffs) {
      const [sx, sy] = toScreen(pf.x, pf.y);
      ctx.strokeStyle = `rgba(255, 255, 255, ${pf.life * 1.8})`;
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(sx, sy, pf.r, 0, Math.PI * 2); ctx.stroke();
    }

    // Draw all 4 boats (rivals + player on top)
    for (let i = race.racers.length - 1; i >= 0; i--) {
      const r = race.racers[i];
      const [sx, sy] = toScreen(r.x, r.y);
      if (sy < -60 || sy > hgt + 60) continue;
      drawBoatTop(ctx, r.boat, sx, sy, r.rot, r.puffing, r.isPlayer);
      if (!r.isPlayer) {
        ctx.fillStyle = '#104152cc';
        ctx.font = '700 11px "Andika", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(r.name, sx, sy + 34);
      }
    }

    // Countdown bubble
    if (race.countdown > 0) {
      const n = Math.ceil(race.countdown);
      ctx.fillStyle = '#0f4152cc';
      ctx.beginPath(); ctx.arc(w / 2, hgt * 0.42, 50, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffd23a';
      ctx.font = '400 54px "Bagel Fat One", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(n), w / 2, hgt * 0.42 + 4);
    }
  }
}

const st = stage(view, (ctx, w, hgt, dt) => {
  time += dt;
  if (mode === 'studio') renderPreview();
  if (mode === 'race') updateRace(dt, w, hgt);
  fx.before(ctx);
  drawRace(ctx, w, hgt);
  fx.after(ctx);
  fx.draw(ctx, dt);
});

drag(st.canvas, {
  down: (x) => { if (mode === 'race') pointerX = x; },
  move: (x) => { if (mode === 'race') pointerX = x; },
  up: () => { pointerX = null; },
});

renderOverlay();
