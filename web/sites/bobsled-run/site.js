import { h, $, ready, save, sound, score, stage, drag, button, keep, open, api, keys, clamp, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { PAINTS, CREW_ANIMALS, STRIPES, TRACKS, defaultTeam, teamStats, trackCurveAt, buildTrackItems, drawSledSide, drawSledRear, makeTeamThumb } from './tracks.js';

await ready;

// Declare all state and timers up front (no TDZ)
const main = $('#main');
const view = h('div', { class: 'full' });
main.append(view);

const fx = sparks();

let saved = await save.get('bobsled', { team: defaultTeam(), best: {}, ghosts: {} });
let team = { ...defaultTeam(), ...(saved.team ?? {}) };
let bestRuns = saved.best ?? {};
let ghosts = saved.ghosts ?? {};
let currentMadeId = null;
let currentMadeTitle = '';

const openMatch = /^#open\/(\d+)$/.exec(location.hash);
if (openMatch) {
  const m = await api(`made/${openMatch[1]}`).catch(() => null);
  if (m?.data) {
    team = { ...defaultTeam(), ...m.data };
    currentMadeId = m.id;
    currentMadeTitle = m.title || '';
  }
}

let mode = 'shed'; // 'shed' | 'tracks' | 'race'
let activeTrack = TRACKS[0];
let race = null;
let pointerSteer = null;
let touchSteerDir = 0;
let time = 0;

// UI containers
const overlay = h('div', { class: 'overlay' });
const hudLeft = h('div', { class: 'pill' });
const hudRight = h('div', { class: 'pill' });
const btnTracksHud = button('Tracks', () => { mode = 'tracks'; renderOverlay(); }, { class: 'btn soft' });
const btnShedHud = button('Team Shed', () => { mode = 'shed'; renderOverlay(); }, { class: 'btn soft' });
const hud = h('div', { class: 'hud', hidden: true },
  h('div', { class: 'row' }, hudLeft, hudRight),
  h('div', { class: 'row' }, btnTracksHud, btnShedHud),
);

const btnLeft = h('button', {
  type: 'button', class: 'steerbtn', 'aria-label': 'Lean left',
  onpointerdown: (e) => { e.preventDefault(); touchSteerDir = -1; },
  onpointerup: () => { if (touchSteerDir === -1) touchSteerDir = 0; },
  onpointercancel: () => { if (touchSteerDir === -1) touchSteerDir = 0; },
  onpointerleave: () => { if (touchSteerDir === -1) touchSteerDir = 0; },
}, '◀');
const btnRight = h('button', {
  type: 'button', class: 'steerbtn', 'aria-label': 'Lean right',
  onpointerdown: (e) => { e.preventDefault(); touchSteerDir = 1; },
  onpointerup: () => { if (touchSteerDir === 1) touchSteerDir = 0; },
  onpointercancel: () => { if (touchSteerDir === 1) touchSteerDir = 0; },
  onpointerleave: () => { if (touchSteerDir === 1) touchSteerDir = 0; },
}, '▶');
const boostBtn = h('button', {
  type: 'button', class: 'boostbtn',
  onpointerdown: (e) => { e.preventDefault(); triggerBoost(); },
}, '⚡ Ice Boost');
const controlBar = h('div', { class: 'boostbar', hidden: true }, btnLeft, boostBtn, btnRight);
const finishBox = h('div', { class: 'finishcard', hidden: true });

view.append(hud, controlBar, finishBox, overlay);

// Preview canvas for Team Shed
const previewCv = h('canvas', { class: 'preview', width: 320, height: 185 });
const pCtx = previewCv.getContext('2d');

function persist() {
  save.set('bobsled', { team, best: bestRuns, ghosts });
  let totalPts = 0;
  for (const tr of TRACKS) {
    const b = bestRuns[tr.id];
    if (b) {
      totalPts += b.medal * 150 + Math.max(0, Math.round((tr.bronze + 6 - b.time) * 14));
    }
  }
  if (totalPts > 0) score('bobsled-run', totalPts);
}

function medalLabel(m) {
  return m === 3 ? '🥇 Gold' : m === 2 ? '🥈 Silver' : m === 1 ? '🥉 Bronze' : 'No medal yet';
}

function renderPreview() {
  if (mode !== 'shed') return;
  const w = previewCv.width, hh = previewCv.height;
  const g = pCtx.createLinearGradient(0, 0, 0, hh);
  g.addColorStop(0, '#59b2f0');
  g.addColorStop(0.6, '#d9f2ff');
  g.addColorStop(0.6, '#eaf8ff');
  g.addColorStop(1, '#a9daf7');
  pCtx.fillStyle = g;
  pCtx.fillRect(0, 0, w, hh);

  // Alpine mountains
  pCtx.fillStyle = '#ffffffcc';
  pCtx.beginPath();
  pCtx.moveTo(0, 112); pCtx.lineTo(68, 48); pCtx.lineTo(136, 112);
  pCtx.moveTo(118, 112); pCtx.lineTo(210, 34); pCtx.lineTo(310, 112);
  pCtx.fill();

  // Ice track streaks
  pCtx.strokeStyle = '#ffffff';
  pCtx.lineWidth = 3;
  pCtx.setLineDash([18, 16]);
  pCtx.lineDashOffset = calm ? 0 : time * 110;
  pCtx.beginPath(); pCtx.moveTo(0, 146); pCtx.lineTo(w, 146); pCtx.stroke();
  pCtx.setLineDash([]);

  const bob = calm ? 0 : Math.sin(time * 9) * 1.4;
  drawSledSide(pCtx, team, w / 2, 118 + bob, 1.55, calm ? 0 : time);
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

  const goldCount = TRACKS.filter((t) => bestRuns[t.id]?.medal >= 3).length;
  const doneCount = Object.keys(bestRuns).length;

  const header = h('div', { class: 'topbar' },
    h('h1', 'Bobsled Run'),
    h('div', { class: 'tabs' },
      button('Team Shed', () => { mode = 'shed'; renderOverlay(); }, { class: 'btn', 'aria-pressed': mode === 'shed' }),
      button(`8 Alpine Tracks (${doneCount}/8)`, () => { mode = 'tracks'; renderOverlay(); }, { class: 'btn', 'aria-pressed': mode === 'tracks' }),
    ),
  );

  if (mode === 'shed') {
    const st = teamStats(team);
    const statBox = h('div', { class: 'statrow' },
      h('div', 'Top Speed', h('div', { class: 'bar' }, h('i', { style: `width:${st.speed * 10}%` }))),
      h('div', 'Curve Grip', h('div', { class: 'bar' }, h('i', { style: `width:${st.curve * 10}%` }))),
      h('div', 'Ice Boost', h('div', { class: 'bar' }, h('i', { style: `width:${st.boost * 10}%` }))),
    );

    const leftCard = h('div', { class: 'card' },
      previewCv,
      statBox,
      button('Pick a Track & Race! ▶', () => { mode = 'tracks'; sfx('go'); renderOverlay(); }, { class: 'btn big', style: 'min-height:54px;font-size:1.25rem;width:100%' }),
      h('div', { class: 'row', style: 'justify-content:center' },
        button('Keep Team', async () => {
          const thumb = makeTeamThumb(team);
          const pName = PAINTS[team.paint]?.name ?? 'Alpine';
          const cName = CREW_ANIMALS[team.pilot]?.name ?? 'Crew';
          const r = await keep('bobsledrun', { data: { ...team }, thumb, id: currentMadeId, title: currentMadeTitle || `${pName} ${cName} Sled` });
          if (r) { currentMadeId = r.id; currentMadeTitle = r.title; }
        }, { class: 'btn soft' }),
        button('Open Saved', async () => {
          const m = await open('bobsledrun');
          if (m?.data) {
            team = { ...defaultTeam(), ...m.data };
            currentMadeId = m.id;
            currentMadeTitle = m.title || '';
            persist();
            sfx('open');
            renderOverlay();
          }
        }, { class: 'btn soft' }),
        button('Randomize', () => {
          team = {
            paint: Math.floor(Math.random() * PAINTS.length),
            stripe: Math.floor(Math.random() * STRIPES.length),
            pilot: Math.floor(Math.random() * CREW_ANIMALS.length),
            brakeman: Math.floor(Math.random() * CREW_ANIMALS.length),
            crewSize: Math.random() < 0.5 ? 2 : 4,
          };
          sfx('shuffle');
          persist();
          renderOverlay();
        }, { class: 'btn soft' }),
      ),
    );

    const rightCard = h('div', { class: 'card' },
      h('div', { class: 'sec-title' }, 'Sled Paint'),
      h('div', { class: 'optgrid' }, PAINTS.map((p, idx) => h('button', {
        type: 'button', class: 'opt', 'aria-pressed': team.paint === idx,
        onclick: () => { team.paint = idx; persist(); renderOverlay(); },
      }, h('span', { class: 'swatch', style: `background:linear-gradient(90deg,${p.main} 0 65%,${p.stripe} 65% 100%)` }), p.name))),

      h('div', { class: 'sec-title' }, 'Racing Stripe & Sled Size'),
      h('div', { class: 'optgrid' },
        ...STRIPES.map((s, idx) => h('button', {
          type: 'button', class: 'opt', 'aria-pressed': team.stripe === idx,
          onclick: () => { team.stripe = idx; persist(); renderOverlay(); },
        }, s.name)),
        h('button', {
          type: 'button', class: 'opt', 'aria-pressed': team.crewSize === 2,
          onclick: () => { team.crewSize = 2; persist(); renderOverlay(); },
        }, '2-Seat Nimble'),
        h('button', {
          type: 'button', class: 'opt', 'aria-pressed': team.crewSize === 4,
          onclick: () => { team.crewSize = 4; persist(); renderOverlay(); },
        }, '4-Seat Rocket'),
      ),

      h('div', { class: 'sec-title' }, 'Front Pilot & Rear Brakeman'),
      h('div', { class: 'optgrid' }, CREW_ANIMALS.map((a, idx) => h('button', {
        type: 'button', class: 'opt', 'aria-pressed': team.pilot === idx,
        onclick: () => { team.pilot = idx; persist(); renderOverlay(); },
      }, `Pilot: ${a.name}`))),
      h('div', { class: 'optgrid' }, CREW_ANIMALS.map((a, idx) => h('button', {
        type: 'button', class: 'opt', 'aria-pressed': team.brakeman === idx,
        onclick: () => { team.brakeman = idx; persist(); renderOverlay(); },
      }, `Back: ${a.name}`))),
    );

    overlay.replaceChildren(h('div', { class: 'shell' }, header, h('div', { class: 'shed' }, leftCard, rightCard)));
  } else {
    const sub = h('p', { style: 'color:#fff;font-weight:700;margin:0' },
      `Gold Medals: ${goldCount}/8 · Lean into banked curves, hit golden arrows, and race your translucent ghost sled!`);
    const grid = h('div', { class: 'trackgrid' }, TRACKS.map((tr, i) => {
      const b = bestRuns[tr.id];
      const hasGhost = !!ghosts[tr.id]?.length;
      return h('button', {
        type: 'button', class: 'tcard',
        onclick: () => startRace(tr),
      },
        h('small', `Track ${i + 1} · ${tr.zone}`),
        h('b', tr.name),
        h('div', { class: 'medals' }, b ? `${medalLabel(b.medal)} · ${b.time.toFixed(2)}s` : `Gold Target: ${tr.gold.toFixed(1)}s`),
        h('small', hasGhost ? '👻 Ghost time ready to beat!' : `Length: ${Math.round(tr.length / 10)}m · ${tr.boosts} Boost Arrows`),
      );
    }));
    overlay.replaceChildren(h('div', { class: 'shell' }, header, sub, grid));
  }
}

function startRace(track) {
  activeTrack = track;
  mode = 'race';
  pointerSteer = null;
  touchSteerDir = 0;
  const st = teamStats(team);
  race = {
    track,
    items: buildTrackItems(track),
    z: 0,
    lane: 0, // -1 .. +1 across ice chute
    vx: 0,
    speed: 0,
    baseMax: 92 + st.speed * 4.5,
    curveGrip: 0.72 + st.curve * 0.045,
    boostPower: 1 + st.boost * 0.03,
    boostMeter: 35,
    boostTimer: 0,
    arrowBoostTimer: 0,
    stunTimer: 0,
    countdown: 2.4,
    lastBeep: 3,
    elapsed: 0,
    finished: false,
    arrowsHit: 0,
    bumpsHit: 0,
    tilt: 0,
    record: [],
    recordNext: 0,
    ghostSamples: ghosts[track.id] ?? null,
  };
  sfx('countdown');
  renderOverlay();
}

function triggerBoost() {
  if (!race || race.finished || race.countdown > 0) return;
  if (race.boostMeter < 45 || race.boostTimer > 0) return;
  race.boostTimer = 1.65 * race.boostPower;
  race.boostMeter = 0;
  sfx('rocket', { vol: 0.65, rate: 1.2 });
  sfx('power-up', { vol: 0.7 });
  fx.shake(7);
}

addEventListener('press', (e) => {
  if (mode !== 'race') return;
  if (e.detail === 'jump' || e.detail === 'up') triggerBoost();
});

function sampleGhost(samples, t) {
  if (!samples || samples.length < 2) return null;
  const idx = t / 0.2;
  const i = Math.floor(idx);
  if (i >= samples.length - 1) return samples[samples.length - 1];
  const f = idx - i;
  const a = samples[i], b = samples[i + 1];
  return { z: a[0] + (b[0] - a[0]) * f, lane: a[1] + (b[1] - a[1]) * f };
}

function finishRace() {
  race.finished = true;
  const tr = race.track;
  const t = race.elapsed;
  let medal = 0;
  if (t <= tr.gold) medal = 3;
  else if (t <= tr.silver) medal = 2;
  else if (t <= tr.bronze) medal = 1;

  const prev = bestRuns[tr.id];
  const isNewBest = !prev || t < prev.time;
  const beatGhost = prev && t < prev.time;
  if (isNewBest) {
    bestRuns[tr.id] = { time: t, medal: Math.max(medal, prev?.medal ?? 0) };
    ghosts[tr.id] = race.record;
  } else if (medal > (prev?.medal ?? 0)) {
    bestRuns[tr.id].medal = medal;
  }
  persist();

  if (medal >= 2 || isNewBest) sound.win();
  else sfx('applause');

  const idx = TRACKS.findIndex((x) => x.id === tr.id);
  const nextTrack = TRACKS[idx + 1];
  const diffTxt = prev
    ? (beatGhost ? `Beat your ghost by ${(prev.time - t).toFixed(2)}s!` : `Best time: ${prev.time.toFixed(2)}s`)
    : 'Your ghost sled is now saved on this track!';

  finishBox.hidden = false;
  finishBox.replaceChildren(h('div', { class: 'in' },
    h('h2', medal === 3 ? '🥇 Gold Medal Run!' : medal === 2 ? '🥈 Silver Medal!' : medal === 1 ? '🥉 Bronze Medal!' : '🏁 Finish Line!'),
    h('div', { style: 'font:400 2.2rem/1 var(--puffy);color:#2b7ec9' }, `${t.toFixed(2)}s`),
    h('p', { style: 'margin:0;font-weight:700' }, `${tr.name} · Boost Arrows: ${race.arrowsHit}/${tr.boosts}`),
    h('p', { style: 'margin:0;color:#4a5a7a' }, diffTxt),
    h('div', { class: 'row', style: 'justify-content:center;margin-top:6px' },
      nextTrack && button(`Next: ${nextTrack.name} ▶`, () => startRace(nextTrack), { class: 'btn big', style: 'min-height:52px;font-size:1.15rem' }),
      button('Race Ghost Again', () => startRace(tr), { class: 'btn' }),
      button('All Tracks', () => { mode = 'tracks'; renderOverlay(); }, { class: 'btn soft' }),
    ),
  ));
}

function updateRace(dt, w, hgt) {
  if (!race || race.finished) return;
  const tr = race.track;

  if (race.countdown > 0) {
    race.countdown -= dt;
    const step = Math.ceil(race.countdown);
    if (step < race.lastBeep && step > 0) {
      race.lastBeep = step;
      sfx('tick', { rate: 1 + (3 - step) * 0.12 });
    }
    if (race.countdown <= 0) {
      sfx('go');
      race.speed = 46;
      fx.words(w / 2, hgt * 0.36, 'GO!', '#ffd23a', 24);
    }
    return;
  }

  race.elapsed += dt;
  const prog = clamp(race.z / tr.length, 0, 1);
  const curve = trackCurveAt(tr, prog);

  // Steering input
  let steer = 0;
  if (keys.has('left')) steer -= 1;
  if (keys.has('right')) steer += 1;
  if (touchSteerDir !== 0) steer = touchSteerDir;
  if (pointerSteer !== null) {
    const desired = clamp((pointerSteer / Math.max(1, w) - 0.5) * 2.5, -1, 1);
    steer = clamp((desired - race.lane) * 3.4, -1, 1);
  }

  // Centrifugal force pushes outward on curves; leaning into curve counters it and charges boost
  const centrifugal = -curve * (race.speed / 120) * 1.45;
  const steerForce = steer * 3.8 * race.curveGrip;
  race.vx += (steerForce + centrifugal) * dt * 2.8;
  race.vx *= Math.pow(0.08, dt);
  race.lane += race.vx * dt;

  // Leaning smoothly inside banked curves fills ice boost
  if (Math.abs(curve) > 0.35 && Math.sign(steer) === Math.sign(curve)) {
    race.boostMeter = Math.min(100, race.boostMeter + dt * 16);
  } else {
    race.boostMeter = Math.min(100, race.boostMeter + dt * 5);
  }

  // Banked ice wall bounce
  if (race.lane < -1) {
    race.lane = -1;
    race.vx = Math.max(0.25, -race.vx * 0.4);
    race.speed *= 0.94;
    sfx('bump', { vol: 0.45, rate: 1.3 });
  } else if (race.lane > 1) {
    race.lane = 1;
    race.vx = Math.min(-0.25, -race.vx * 0.4);
    race.speed *= 0.94;
    sfx('bump', { vol: 0.45, rate: 1.3 });
  }

  // Speed target
  let targetSpd = race.baseMax;
  if (race.boostTimer > 0) {
    race.boostTimer -= dt;
    targetSpd += 46;
  }
  if (race.arrowBoostTimer > 0) {
    race.arrowBoostTimer -= dt;
    targetSpd += 30;
  }
  if (race.stunTimer > 0) {
    race.stunTimer -= dt;
    targetSpd *= 0.62;
  }
  race.speed += (targetSpd - race.speed) * Math.min(1, dt * 2.6);
  race.z += race.speed * dt;
  race.tilt += (clamp(steer * 0.28 + curve * 0.16, -0.42, 0.42) - race.tilt) * Math.min(1, dt * 10);

  // Record ghost sample every 0.2s
  if (race.elapsed >= race.recordNext) {
    race.record.push([Math.round(race.z), Number(race.lane.toFixed(3))]);
    race.recordNext += 0.2;
  }

  // Check collisions with items near sled z
  for (const it of race.items) {
    if (it.hit) continue;
    const dz = it.z - race.z;
    if (dz < 14 && dz > -12) {
      if (Math.abs(it.lane - race.lane) < (it.kind === 'boost' ? 0.34 : 0.25)) {
        it.hit = true;
        if (it.kind === 'boost') {
          race.arrowsHit++;
          race.arrowBoostTimer = 1.25;
          race.boostMeter = Math.min(100, race.boostMeter + 26);
          sfx('power-up', { vol: 0.75, rate: 1.15 });
          fx.burst(w * 0.5 + race.lane * Math.min(w * 0.28, 170), hgt * 0.74, { n: 18, colours: ['#ffd23a', '#fff', '#7af0ff'], speed: 230 });
          fx.words(w * 0.5, hgt * 0.60, 'SPEED BOOST!', '#ffd23a', 15);
        } else {
          race.bumpsHit++;
          race.stunTimer = 0.65;
          race.speed *= 0.65;
          sfx('bump', { vol: 0.8 });
          fx.shake(10);
          fx.burst(w * 0.5 + race.lane * Math.min(w * 0.28, 170), hgt * 0.74, { n: 20, colours: ['#fff', '#bde8ff', '#ff7a38'], speed: 210 });
          fx.words(w * 0.5, hgt * 0.60, it.kind === 'snowman' ? 'Snowman Poof!' : 'Ice Bump!', '#fff', 14);
        }
      }
    }
  }

  // Update HUD
  const kmh = Math.round(race.speed * 1.15);
  hudLeft.replaceChildren(h('b', `${race.elapsed.toFixed(1)}s`), h('span', `${Math.round(prog * 100)}%`));
  hudRight.replaceChildren(h('b', `${kmh} km/h`), h('span', `Boost ${Math.round(race.boostMeter)}%`));
  boostBtn.disabled = race.boostMeter < 45 || race.boostTimer > 0;
  boostBtn.textContent = race.boostTimer > 0 ? '🔥 BOOSTING!' : `⚡ Boost (${Math.round(race.boostMeter)}%)`;

  if (race.z >= tr.length) {
    race.record.push([tr.length, Number(race.lane.toFixed(3))]);
    finishRace();
  }
}

function drawRace(ctx, w, hgt, dt) {
  const tr = race?.track ?? activeTrack;
  const horizon = hgt * 0.34;

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, horizon + 20);
  sky.addColorStop(0, tr.skyTop);
  sky.addColorStop(1, tr.skyBot);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, horizon + 20);

  // Optional Northern Lights for Aurora Ice Tube
  if (tr.aurora) {
    for (let i = 0; i < 3; i++) {
      ctx.strokeStyle = i % 2 ? '#59ffbe44' : '#9c6bff44';
      ctx.lineWidth = 24;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 30) {
        const y = horizon * 0.45 + Math.sin(x * 0.01 + time * 1.2 + i * 1.7) * 18 + i * 14;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  }

  // Distant snowy mountain peaks
  const camZ = race ? race.z : time * 40;
  const prog = clamp(camZ / tr.length, 0, 1);
  const curCurve = trackCurveAt(tr, prog);
  const shift = -curCurve * 40;

  ctx.fillStyle = '#e7f5ff';
  ctx.beginPath();
  ctx.moveTo(0, horizon + 10);
  for (let i = -1; i <= 6; i++) {
    const px = ((i * w) / 4) + shift * 0.4;
    const peakH = 55 + ((i * 37 + 19) % 48);
    ctx.lineTo(px, horizon - peakH);
    ctx.lineTo(px + w / 8, horizon + 10);
  }
  ctx.lineTo(w, horizon + 10);
  ctx.closePath();
  ctx.fill();

  // Snowy ground under horizon
  const snowG = ctx.createLinearGradient(0, horizon, 0, hgt);
  snowG.addColorStop(0, '#cfe9fa');
  snowG.addColorStop(1, '#ffffff');
  ctx.fillStyle = snowG;
  ctx.fillRect(0, horizon, w, hgt - horizon);

  // Pseudo-3D banked ice chute projection
  const viewDist = 420;
  const strips = 44;
  const maxHalfW = Math.min(w * 0.42, 300);

  function project(dz, laneOffset = 0) {
    const t = clamp(dz / viewDist, 0.001, 1);
    const persp = 1 - Math.pow(1 - t, 1.75); // 0 near camera, 1 at horizon
    const scale = Math.max(0.08, 1 - persp * 0.88);
    const y = hgt - (hgt - horizon) * persp;
    // Curve bends farther ahead
    const futureP = clamp((camZ + dz) / tr.length, 0, 1);
    const cHere = trackCurveAt(tr, futureP);
    const bend = cHere * persp * persp * w * 0.34;
    const halfW = maxHalfW * scale;
    const x = w * 0.5 + bend + laneOffset * halfW;
    return { x, y, halfW, scale, curve: cHere };
  }

  // Draw ice track segments from far to near
  for (let i = strips; i >= 1; i--) {
    const dz1 = (i / strips) * viewDist;
    const dz0 = ((i - 1) / strips) * viewDist;
    const p1 = project(dz1, 0);
    const p0 = project(dz0, 0);
    const segNum = Math.floor((camZ + dz0) / 38);
    const alt = segNum % 2 === 0;

    // Snow banks outside ice walls
    const bank1 = p1.halfW * 1.32;
    const bank0 = p0.halfW * 1.32;
    ctx.fillStyle = alt ? '#8ac8ee' : '#73b8e3';
    ctx.beginPath();
    ctx.moveTo(p1.x - bank1, p1.y);
    ctx.lineTo(p1.x + bank1, p1.y);
    ctx.lineTo(p0.x + bank0, p0.y);
    ctx.lineTo(p0.x - bank0, p0.y);
    ctx.closePath();
    ctx.fill();

    // Main ice chute floor
    ctx.fillStyle = alt ? tr.iceTint : '#c0e7fc';
    ctx.beginPath();
    ctx.moveTo(p1.x - p1.halfW, p1.y);
    ctx.lineTo(p1.x + p1.halfW, p1.y);
    ctx.lineTo(p0.x + p0.halfW, p0.y);
    ctx.lineTo(p0.x - p0.halfW, p0.y);
    ctx.closePath();
    ctx.fill();

    // Banked side cushion stripes (red/white alpine pads)
    const wallW1 = p1.halfW * 0.14;
    const wallW0 = p0.halfW * 0.14;
    ctx.fillStyle = alt ? '#e64539' : '#ffffff';
    // Left wall
    ctx.beginPath();
    ctx.moveTo(p1.x - p1.halfW - wallW1, p1.y - 6 * p1.scale);
    ctx.lineTo(p1.x - p1.halfW, p1.y);
    ctx.lineTo(p0.x - p0.halfW, p0.y);
    ctx.lineTo(p0.x - p0.halfW - wallW0, p0.y - 6 * p0.scale);
    ctx.closePath();
    ctx.fill();
    // Right wall
    ctx.beginPath();
    ctx.moveTo(p1.x + p1.halfW, p1.y);
    ctx.lineTo(p1.x + p1.halfW + wallW1, p1.y - 6 * p1.scale);
    ctx.lineTo(p0.x + p0.halfW + wallW0, p0.y - 6 * p0.scale);
    ctx.lineTo(p0.x + p0.halfW, p0.y);
    ctx.closePath();
    ctx.fill();

    // Center ice racing guide line
    ctx.strokeStyle = '#ffffff88';
    ctx.lineWidth = Math.max(1, 3 * p0.scale);
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p0.x, p0.y);
    ctx.stroke();

    // Pine trees along both edges every few segments
    if (segNum % 3 === 0) {
      for (const side of [-1, 1]) {
        const tx = p0.x + side * (bank0 + 32 * p0.scale);
        const ty = p0.y;
        const th = 56 * p0.scale;
        ctx.fillStyle = '#1f6e52';
        ctx.beginPath();
        ctx.moveTo(tx, ty - th);
        ctx.lineTo(tx - th * 0.42, ty);
        ctx.lineTo(tx + th * 0.42, ty);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#ffffffcc';
        ctx.beginPath();
        ctx.moveTo(tx, ty - th);
        ctx.lineTo(tx - th * 0.18, ty - th * 0.58);
        ctx.lineTo(tx + th * 0.18, ty - th * 0.58);
        ctx.closePath();
        ctx.fill();
      }
    }
  }

  // Finish banner if within sight
  const finishDz = tr.length - camZ;
  if (finishDz > 0 && finishDz < viewDist) {
    const pf = project(finishDz, 0);
    const poleH = 85 * pf.scale;
    ctx.fillStyle = '#1d2350';
    ctx.fillRect(pf.x - pf.halfW - 6 * pf.scale, pf.y - poleH, 6 * pf.scale, poleH);
    ctx.fillRect(pf.x + pf.halfW, pf.y - poleH, 6 * pf.scale, poleH);
    ctx.fillStyle = '#e64539';
    ctx.fillRect(pf.x - pf.halfW, pf.y - poleH, pf.halfW * 2, 22 * pf.scale);
    ctx.fillStyle = '#fff';
    ctx.font = `700 ${Math.max(8, Math.round(14 * pf.scale))}px "Bagel Fat One", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('FINISH', pf.x, pf.y - poleH + 11 * pf.scale);
  }

  // Track items (boost arrows, snowmen, ice bumps) drawn far-to-near
  if (race) {
    const visible = race.items.filter((it) => !it.hit && it.z > camZ - 10 && it.z < camZ + viewDist);
    visible.sort((a, b) => b.z - a.z);
    for (const it of visible) {
      const dz = it.z - camZ;
      const p = project(dz, it.lane * 0.85);
      const s = p.scale;
      if (it.kind === 'boost') {
        // Golden speed-boost chevron arrow on ice
        const glow = 0.75 + Math.sin(time * 10 + it.z) * 0.25;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.scale(s, s * 0.65);
        ctx.fillStyle = `rgba(255, 210, 58, ${glow})`;
        ctx.strokeStyle = '#ff7b00';
        ctx.lineWidth = 3;
        for (const oy of [-16, 4]) {
          ctx.beginPath();
          ctx.moveTo(0, oy - 14);
          ctx.lineTo(24, oy + 6);
          ctx.lineTo(13, oy + 6);
          ctx.lineTo(0, oy - 4);
          ctx.lineTo(-13, oy + 6);
          ctx.lineTo(-24, oy + 6);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
        ctx.restore();
      } else if (it.kind === 'snowman') {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.scale(s, s);
        ctx.fillStyle = '#fff';
        ctx.strokeStyle = '#89b4d4';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(0, -10, 15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(0, -30, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        // Scarf & carrot nose
        ctx.fillStyle = '#e64539';
        ctx.fillRect(-10, -22, 20, 5);
        ctx.fillStyle = '#ff7a1a';
        ctx.beginPath(); ctx.moveTo(0, -30); ctx.lineTo(10, -28); ctx.lineTo(0, -26); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#1d2350';
        ctx.beginPath(); ctx.arc(-4, -33, 1.8, 0, Math.PI * 2); ctx.arc(4, -33, 1.8, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      } else {
        // Icy crystal bump
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.scale(s, s);
        ctx.fillStyle = '#5eb8f2';
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(-20, 2); ctx.lineTo(-8, -16); ctx.lineTo(2, -8); ctx.lineTo(11, -19); ctx.lineTo(20, 2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    }

    // Ghost sled if present
    if (race.ghostSamples && race.countdown <= 0) {
      const gs = sampleGhost(race.ghostSamples, race.elapsed);
      if (gs) {
        const gdz = gs.z - camZ;
        if (gdz > -20 && gdz < viewDist) {
          const gp = project(Math.max(10, gdz), gs.lane * 0.85);
          ctx.save();
          ctx.translate(gp.x, gp.y - 10 * gp.scale);
          ctx.scale(gp.scale, gp.scale);
          drawSledRear(ctx, team, 0, 0, 0, false, true, time);
          ctx.restore();
        }
      }
    }

    // Player sled
    const playerP = project(28, race.lane * 0.85);
    const boosting = race.boostTimer > 0 || race.arrowBoostTimer > 0;
    drawSledRear(ctx, team, playerP.x, playerP.y - 12, race.tilt, boosting, false, time);

    // Speed lines when moving fast
    if (!calm && race.speed > 110) {
      ctx.strokeStyle = '#ffffff66';
      ctx.lineWidth = 2;
      for (let i = 0; i < 6; i++) {
        const lx = ((i * 197 + time * 400) % w);
        const ly = horizon + ((i * 91 + time * 520) % (hgt - horizon));
        ctx.beginPath();
        ctx.moveTo(lx, ly);
        ctx.lineTo(lx + (lx - w / 2) * 0.08, ly + 28);
        ctx.stroke();
      }
    }

    // Countdown overlay
    if (race.countdown > 0) {
      const n = Math.ceil(race.countdown);
      ctx.fillStyle = '#102544aa';
      ctx.beginPath();
      ctx.arc(w / 2, hgt * 0.42, 54, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffd23a';
      ctx.font = '400 58px "Bagel Fat One", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(n), w / 2, hgt * 0.42 + 4);
    }
  }

  // Gentle falling snow
  if (!calm) {
    ctx.fillStyle = '#ffffffbb';
    for (let i = 0; i < 26; i++) {
      const sx = (i * 89 + time * (30 + (i % 5) * 10)) % w;
      const sy = (i * 53 + time * (45 + (i % 4) * 15)) % hgt;
      ctx.beginPath();
      ctx.arc(sx, sy, 2 + (i % 3), 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

const st = stage(view, (ctx, w, hgt, dt) => {
  time += dt;
  if (mode === 'shed') renderPreview();
  if (mode === 'race') updateRace(dt, w, hgt);
  fx.before(ctx);
  drawRace(ctx, w, hgt, dt);
  fx.after(ctx);
  fx.draw(ctx, dt);
});

drag(st.canvas, {
  down: (x) => { if (mode === 'race') pointerSteer = x; },
  move: (x) => { if (mode === 'race') pointerSteer = x; },
  up: () => { pointerSteer = null; },
});

renderOverlay();
