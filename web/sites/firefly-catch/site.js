import { h, $, ready, save, sound, score, stage, drag, button, keep, open, api, keys, clamp, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { SPECIES, RIBBONS, speciesById, morseGlow, speciesColour, makeJarThumb } from './species.js';

await ready;

// Declare all state and timers up front (no TDZ)
const main = $('#main');
const view = h('div', { class: 'full' });
main.append(view);

const fx = sparks();

let saved = await save.get('fireflymeadow', { discovered: [], jar: [], totalCaught: 0, ribbon: 0 });
let discovered = new Set(saved.discovered ?? []);
let jarFlies = (saved.jar ?? []).map((id) => ({
  id,
  ox: (Math.random() - 0.5) * 44,
  oy: (Math.random() - 0.5) * 62,
  phase: Math.random() * 6.28,
}));
let totalCaught = saved.totalCaught ?? 0;
let ribbonIdx = saved.ribbon ?? 0;
let currentMadeId = null;
let currentMadeTitle = '';

const openMatch = /^#open\/(\d+)$/.exec(location.hash);
if (openMatch) {
  const m = await api(`made/${openMatch[1]}`).catch(() => null);
  if (m?.data) {
    jarFlies = (m.data.jar ?? []).map((id) => ({
      id,
      ox: (Math.random() - 0.5) * 44,
      oy: (Math.random() - 0.5) * 62,
      phase: Math.random() * 6.28,
    }));
    ribbonIdx = m.data.ribbon ?? 0;
    currentMadeId = m.id;
    currentMadeTitle = m.title || '';
  }
}

let mode = 'meadow'; // 'meadow' | 'guide'
let flies = [];
let releasedFlies = [];
let signalWaves = [];
let signalBoostTimer = 0;
let netX = 360;
let netY = 260;
let sweepTimer = 0;
let sweepAngle = 0;
let time = 0;
let calloutTimer = null;
let stars = Array.from({ length: 58 }, (_, i) => ({
  x: ((i * 73 + 19) % 100) / 100,
  y: ((i * 41 + 11) % 52) / 100,
  r: 0.9 + (i % 3) * 0.65,
  p: i * 0.9,
}));

// HUD & Dock UI
const hudJar = h('div', { class: 'pill' });
const hudGuide = h('div', { class: 'pill' });
const btnGuide = button('Field Guide (0/12)', () => openGuide(), { class: 'btn soft' });
const hud = h('div', { class: 'hud' },
  h('div', { class: 'row' }, hudJar, hudGuide),
  h('div', { class: 'row' }, btnGuide),
);
const callout = h('div', { class: 'callout' });
const dock = h('div', { class: 'dock' },
  button('✨ Signal Flash', () => sendSignalFlash(), { class: 'btn' }),
  button('🫙 Release Meadow', () => releaseJar(), { class: 'btn soft' }),
  button('💾 Keep Lantern', () => keepJar(), { class: 'btn soft' }),
  button('📂 Open Saved', () => openSavedJar(), { class: 'btn soft' }),
);
const overlay = h('div', { class: 'overlay', hidden: true });
view.append(hud, callout, dock, overlay);

function showCallout(msg, ms = 2400) {
  callout.textContent = msg;
  callout.classList.add('on');
  clearTimeout(calloutTimer);
  calloutTimer = setTimeout(() => callout.classList.remove('on'), ms);
}

function persist() {
  save.set('fireflymeadow', {
    discovered: [...discovered],
    jar: jarFlies.map((f) => f.id),
    totalCaught,
    ribbon: ribbonIdx,
  });
  const pts = discovered.size * 100 + totalCaught * 10;
  if (pts > 0) score('firefly-catch', pts);
}

function updateHud() {
  const glowPct = Math.min(100, Math.round((jarFlies.length / 12) * 100));
  hudJar.replaceChildren(h('b', `🫙 ${jarFlies.length}`), h('span', `Meadow Glow ${glowPct}%`));
  hudGuide.replaceChildren(h('b', `${discovered.size}/12`), h('span', 'Species Found'));
  btnGuide.textContent = `📖 Guide (${discovered.size}/12)`;
}

function chooseSpeciesToSpawn() {
  const jarLevel = jarFlies.length + (signalBoostTimer > 0 ? 4 : 0);
  const pool = SPECIES.filter((s) => s.minJar <= jarLevel);
  // Slight preference for undiscovered species so kids can complete all 12!
  const unseen = pool.filter((s) => !discovered.has(s.id));
  if (unseen.length && Math.random() < 0.42) {
    return unseen[Math.floor(Math.random() * unseen.length)];
  }
  return pool[Math.floor(Math.random() * pool.length)];
}

function spawnFly(w, hgt, edge = false) {
  const sp = chooseSpeciesToSpawn();
  const minY = sp.style === 'high' ? hgt * 0.14 : sp.style === 'low' ? hgt * 0.58 : hgt * 0.22;
  const maxY = sp.style === 'high' ? hgt * 0.42 : sp.style === 'low' ? hgt * 0.80 : hgt * 0.74;
  const x = edge ? (Math.random() < 0.5 ? -18 : w + 18) : 40 + Math.random() * Math.max(80, w - 80);
  const y = minY + Math.random() * Math.max(40, maxY - minY);
  const ang = Math.random() * Math.PI * 2;
  flies.push({
    sp,
    x,
    y,
    vx: Math.cos(ang) * sp.speed,
    vy: Math.sin(ang) * sp.speed * 0.5,
    phase: Math.random() * 8,
    trail: [],
    caught: false,
  });
}

function sendSignalFlash() {
  if (mode !== 'meadow') return;
  signalBoostTimer = 6.5;
  signalWaves.push({ x: netX, y: netY, r: 16, life: 1.0 });
  sfx('twinkle', { vol: 0.75 });
  sound.chime(Math.floor(Math.random() * 6));
  showCallout('✨ Your lantern flashed! Rare fireflies are drifting closer to answer your signal!', 2300);
  // Ensure a rare fly spawns if few are around
  const w = view.clientWidth || 800, hgt = view.clientHeight || 500;
  if (flies.length < 18) spawnFly(w, hgt, true);
}

function triggerSweep() {
  if (mode !== 'meadow' || sweepTimer > 0.15) return;
  sweepTimer = 0.32;
  sweepAngle = -0.65;
  sfx('whoosh', { vol: 0.45, rate: 1.35 });

  let caughtNow = 0;
  for (const f of flies) {
    if (f.caught) continue;
    if (Math.hypot(f.x - netX, f.y - netY) < 58) {
      f.caught = true;
      caughtNow++;
      totalCaught++;
      const isNew = !discovered.has(f.sp.id);
      discovered.add(f.sp.id);

      // Keep up to 24 fireflies glowing inside the jar (oldest gently released if full)
      if (jarFlies.length >= 24) jarFlies.shift();
      jarFlies.push({
        id: f.sp.id,
        ox: (Math.random() - 0.5) * 44,
        oy: (Math.random() - 0.5) * 62,
        phase: Math.random() * 6.28,
      });

      const col = speciesColour(f.sp, time);
      fx.burst(f.x, f.y, { n: isNew ? 22 : 12, colours: ['#fff', col, '#ffd23a'], speed: 165 });
      if (isNew) {
        sound.win();
        fx.words(f.x, f.y - 14, `NEW! ${f.sp.name}`, col, 15);
        showCallout(`🌟 Discovered ${f.sp.name}! Morse rhythm: ${f.sp.morseText} (${f.sp.letter})`, 3200);
      } else {
        sound.chime(f.sp.note);
        fx.words(f.x, f.y - 10, `${f.sp.name} (${f.sp.morseText})`, col, 13);
      }
    }
  }

  if (caughtNow > 0) {
    flies = flies.filter((f) => !f.caught);
    persist();
    updateHud();
  }
}

function releaseJar() {
  if (!jarFlies.length) {
    showCallout('Sweep your net to catch glowing fireflies first!', 2000);
    return;
  }
  const w = view.clientWidth || 800, hgt = view.clientHeight || 500;
  const jx = w - 82, jy = hgt - 135;
  for (const jf of jarFlies) {
    const sp = speciesById(jf.id);
    releasedFlies.push({
      sp,
      x: jx + jf.ox * 0.5,
      y: jy - 28,
      vx: (Math.random() - 0.5) * 140 - 40,
      vy: -90 - Math.random() * 110,
      life: 2.6 + Math.random() * 1.4,
      phase: Math.random() * 6,
    });
  }
  const count = jarFlies.length;
  jarFlies = [];
  persist();
  updateHud();
  sfx('magic', { vol: 0.8 });
  sfx('sparkle', { vol: 0.75 });
  fx.burst(jx, jy - 30, { n: 28, colours: ['#ffd23a', '#66f7c2', '#ff7ab8', '#6be3ff'], speed: 220 });
  showCallout(`✨ Released ${count} glowing fireflies back into the twilight meadow!`, 2600);
}

async function keepJar() {
  const ids = jarFlies.map((f) => f.id);
  const thumb = makeJarThumb(ids, ribbonIdx);
  const r = await keep('fireflyjar', {
    data: { jar: ids, ribbon: ribbonIdx, discovered: [...discovered] },
    thumb,
    id: currentMadeId,
    title: currentMadeTitle || `Twilight Lantern (${ids.length} Fireflies)`,
  });
  if (r) {
    currentMadeId = r.id;
    currentMadeTitle = r.title;
  }
}

async function openSavedJar() {
  const m = await open('fireflyjar');
  if (m?.data) {
    jarFlies = (m.data.jar ?? []).map((id) => ({
      id,
      ox: (Math.random() - 0.5) * 44,
      oy: (Math.random() - 0.5) * 62,
      phase: Math.random() * 6.28,
    }));
    ribbonIdx = m.data.ribbon ?? 0;
    for (const id of m.data.discovered ?? []) discovered.add(id);
    currentMadeId = m.id;
    currentMadeTitle = m.title || '';
    persist();
    updateHud();
    sfx('open');
    showCallout(`Opened "${m.title}" with ${jarFlies.length} glowing fireflies!`);
  }
}

function playMorseSample(sp) {
  let offset = 0;
  for (const [on, off] of sp.pattern) {
    const rate = 2 ** ([0, 2, 4, 7, 9, 12][sp.note % 6] / 12);
    sfx('chime', { vol: 0.55, rate: rate * (on > 0.3 ? 0.92 : 1.08), at: offset });
    offset += on + off;
  }
}

function openGuide() {
  mode = 'guide';
  overlay.hidden = false;

  const ribbonBar = h('div', { class: 'ribbons' },
    h('strong', 'Jar Ribbon:'),
    ...RIBBONS.map((rb, idx) => h('button', {
      type: 'button', class: 'rbtn', 'aria-pressed': ribbonIdx === idx,
      onclick: () => { ribbonIdx = idx; persist(); openGuide(); },
    }, h('span', { class: 'rdot', style: `background:${rb.colour}` }), rb.name)),
  );

  const cards = h('div', { class: 'spgrid' }, SPECIES.map((sp) => {
    const seen = discovered.has(sp.id);
    return h('button', {
      type: 'button',
      class: `spcard${seen ? '' : ' unseen'}`,
      onclick: () => {
        playMorseSample(sp);
        if (!seen) showCallout(`Tip: Fill your lantern jar (${sp.minJar}+ fireflies) or flash your signal to lure ${sp.name}!`);
      },
    },
      h('div', { class: 'sphead' },
        h('span', { class: 'orb', style: `background:${seen ? sp.colour : '#4d5c8a'};color:${seen ? sp.colour : '#4d5c8a'}` }),
        h('b', seen ? sp.name : '??? Mystery Firefly'),
      ),
      h('div', { class: 'morse' }, `${sp.morseText}  (${sp.letter})`),
      h('small', seen ? sp.desc : `${sp.rarity} · Appears when lantern has ${sp.minJar}+ fireflies (tap to hear its flash rhythm!)`),
    );
  }));

  overlay.replaceChildren(h('div', { class: 'shell' },
    h('div', { class: 'topbar' },
      h('h1', 'Firefly Field Guide'),
      button('Back to Meadow ✨', () => { mode = 'meadow'; overlay.hidden = true; }, { class: 'btn' }),
    ),
    h('div', { class: 'panel' },
      h('p', { style: 'margin:0' }, `Discovered ${discovered.size} of 12 rare species · Total caught: ${totalCaught}. Tap any firefly card to hear its Morse-code blink rhythm!`),
      ribbonBar,
      cards,
    ),
  ));
}

addEventListener('press', (e) => {
  if (mode !== 'meadow') return;
  if (e.detail === 'jump' || e.detail === 'go') triggerSweep();
});
addEventListener('keydown', (e) => {
  if (mode === 'meadow' && e.key.toLowerCase() === 'f' && !/INPUT|TEXTAREA/.test(e.target.tagName)) {
    sendSignalFlash();
  }
});

function updateMeadow(dt, w, hgt) {
  // Keyboard net movement
  const moveSpd = 340;
  if (keys.has('left')) netX -= moveSpd * dt;
  if (keys.has('right')) netX += moveSpd * dt;
  if (keys.has('up')) netY -= moveSpd * dt;
  if (keys.has('down')) netY += moveSpd * dt;
  netX = clamp(netX, 24, Math.max(40, w - 24));
  netY = clamp(netY, 36, Math.max(60, hgt - 36));

  if (sweepTimer > 0) {
    sweepTimer = Math.max(0, sweepTimer - dt);
    sweepAngle = Math.sin((sweepTimer / 0.32) * Math.PI) * 0.95;
  } else {
    sweepAngle = 0;
  }

  if (signalBoostTimer > 0) signalBoostTimer = Math.max(0, signalBoostTimer - dt);
  for (const sw of signalWaves) {
    sw.life -= dt * 0.9;
    sw.r += 240 * dt;
  }
  signalWaves = signalWaves.filter((sw) => sw.life > 0);

  // Maintain lush population of 14-18 fireflies in the meadow
  const desired = 14 + Math.min(5, Math.floor(jarFlies.length / 3));
  while (flies.length < desired) spawnFly(w, hgt, flies.length > 6);

  for (const f of flies) {
    const sp = f.sp;
    const t = time + f.phase;
    // Gentle organic steering
    f.vx += Math.sin(t * 1.4 + f.phase) * 32 * dt;
    f.vy += Math.cos(t * 1.9 + f.phase * 1.3) * 28 * dt;

    if (sp.style === 'loop') {
      f.vx += Math.cos(t * 3.2) * 55 * dt;
      f.vy += Math.sin(t * 3.2) * 55 * dt;
    } else if (sp.style === 'hop') {
      f.vy += Math.sin(t * 5.0) * 65 * dt;
    } else if (sp.style === 'comet') {
      f.trail.push([f.x, f.y]);
      if (f.trail.length > 10) f.trail.shift();
    }

    // Signal flash gently attracts fireflies toward the net
    if (signalBoostTimer > 0) {
      const dx = netX - f.x, dy = netY - f.y;
      const d = Math.hypot(dx, dy) || 1;
      if (d > 55 && d < 360) {
        f.vx += (dx / d) * 60 * dt;
        f.vy += (dy / d) * 60 * dt;
      }
    }

    // Clamp velocity to species speed
    const curS = Math.hypot(f.vx, f.vy) || 1;
    const maxS = sp.speed * (signalBoostTimer > 0 ? 1.15 : 1);
    if (curS > maxS) {
      f.vx = (f.vx / curS) * maxS;
      f.vy = (f.vy / curS) * maxS;
    }

    f.x += f.vx * dt;
    f.y += f.vy * dt;

    // Soft wrap / bounce within twilight meadow sky
    const minY = sp.style === 'low' ? hgt * 0.52 : hgt * 0.14;
    const maxY = sp.style === 'high' ? hgt * 0.48 : hgt * 0.82;
    if (f.x < -30) f.x = w + 25;
    if (f.x > w + 30) f.x = -25;
    if (f.y < minY) { f.y = minY; f.vy = Math.abs(f.vy); }
    if (f.y > maxY) { f.y = maxY; f.vy = -Math.abs(f.vy); }
  }

  // Released fireflies rising into the twilight sky
  for (const rf of releasedFlies) {
    rf.life -= dt;
    rf.x += (rf.vx + Math.sin(time * 5 + rf.phase) * 45) * dt;
    rf.y += rf.vy * dt;
  }
  releasedFlies = releasedFlies.filter((rf) => rf.life > 0);
}

function drawFirefly(ctx, x, y, sp, t, trail = null) {
  const glow = morseGlow(sp, t);
  const col = speciesColour(sp, t);

  if (trail && trail.length > 1) {
    ctx.strokeStyle = col + '66';
    ctx.lineWidth = 3;
    ctx.beginPath();
    trail.forEach(([tx, ty], i) => (i === 0 ? ctx.moveTo(tx, ty) : ctx.lineTo(tx, ty)));
    ctx.stroke();
  }

  // Outer soft glow halo
  const rad = 14 + glow * 22;
  const g = ctx.createRadialGradient(x, y, 1, x, y, rad);
  g.addColorStop(0, sp.core);
  g.addColorStop(0.35, col);
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.save();
  ctx.globalAlpha = 0.28 + glow * 0.72;
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill();

  // Special wing / starburst silhouettes
  if (sp.style === 'moth') {
    const flap = Math.sin(t * 18) * 0.4;
    ctx.fillStyle = '#dceeffcc';
    ctx.beginPath();
    ctx.ellipse(x - 7, y - 2, 8, 4.5, -0.4 + flap, 0, Math.PI * 2);
    ctx.ellipse(x + 7, y - 2, 8, 4.5, 0.4 - flap, 0, Math.PI * 2);
    ctx.fill();
  } else if (sp.style === 'starburst' && glow > 0.6) {
    ctx.strokeStyle = '#fff9d6';
    ctx.lineWidth = 1.8;
    const arm = 10 * glow;
    ctx.beginPath();
    ctx.moveTo(x - arm, y); ctx.lineTo(x + arm, y);
    ctx.moveTo(x, y - arm); ctx.lineTo(x, y + arm);
    ctx.stroke();
  }

  // Bright core dot
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.arc(x, y, 2.4 + glow * 2.2, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawMeadow(ctx, w, hgt) {
  const jarLight = clamp(jarFlies.length / 12, 0, 1);

  // Twilight sky (gently warms as lantern jar fills!)
  const sky = ctx.createLinearGradient(0, 0, 0, hgt);
  sky.addColorStop(0, '#0f1638');
  sky.addColorStop(0.55, '#1e2c61');
  sky.addColorStop(1, jarLight > 0.35 ? '#2d4b5e' : '#1b304a');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, hgt);

  // Twinkling stars
  for (const s of stars) {
    const tw = 0.45 + Math.sin(time * 2.2 + s.p) * 0.45;
    ctx.fillStyle = `rgba(255, 250, 224, ${tw})`;
    ctx.beginPath(); ctx.arc(s.x * w, s.y * hgt, s.r, 0, Math.PI * 2); ctx.fill();
  }

  // Glowing crescent moon
  const mx = w * 0.16, my = hgt * 0.18;
  const mg = ctx.createRadialGradient(mx, my, 12, mx, my, 68);
  mg.addColorStop(0, '#fff7c255');
  mg.addColorStop(1, '#fff7c200');
  ctx.fillStyle = mg;
  ctx.beginPath(); ctx.arc(mx, my, 68, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff3b8';
  ctx.beginPath(); ctx.arc(mx, my, 24, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#151e49';
  ctx.beginPath(); ctx.arc(mx + 10, my - 5, 20, 0, Math.PI * 2); ctx.fill();

  // Warm lantern glow spreading over the whole meadow from the jar on the right
  const jx = w - 82, jy = hgt - 135;
  if (jarFlies.length > 0) {
    const radius = 140 + jarLight * Math.max(w, hgt) * 0.72;
    const lg = ctx.createRadialGradient(jx, jy, 10, jx, jy, radius);
    lg.addColorStop(0, `rgba(255, 226, 122, ${0.26 + jarLight * 0.22})`);
    lg.addColorStop(0.45, `rgba(170, 230, 170, ${0.08 + jarLight * 0.1})`);
    lg.addColorStop(1, 'rgba(255, 226, 122, 0)');
    ctx.fillStyle = lg;
    ctx.fillRect(0, 0, w, hgt);
  }

  // Distant rolling meadow hills
  ctx.fillStyle = '#183047';
  ctx.beginPath();
  ctx.moveTo(0, hgt);
  for (let x = 0; x <= w + 20; x += 24) {
    ctx.lineTo(x, hgt * 0.72 + Math.sin(x * 0.005 + 1) * 26);
  }
  ctx.lineTo(w, hgt);
  ctx.closePath();
  ctx.fill();

  // Rustic meadow fence silhouette
  ctx.strokeStyle = '#122238';
  ctx.lineWidth = 4;
  const fenceY = hgt * 0.74;
  ctx.beginPath();
  ctx.moveTo(0, fenceY); ctx.lineTo(w, fenceY);
  ctx.moveTo(0, fenceY + 14); ctx.lineTo(w, fenceY + 14);
  for (let x = 35; x < w; x += 82) {
    ctx.moveTo(x, fenceY - 12); ctx.lineTo(x, fenceY + 34);
  }
  ctx.stroke();

  // Foreground clover hill
  ctx.fillStyle = jarLight > 0.4 ? '#1e4240' : '#122b33';
  ctx.beginPath();
  ctx.moveTo(0, hgt);
  for (let x = 0; x <= w + 20; x += 24) {
    ctx.lineTo(x, hgt * 0.81 + Math.sin(x * 0.008) * 16);
  }
  ctx.lineTo(w, hgt);
  ctx.closePath();
  ctx.fill();

  // Swaying tall grass blades & glowing twilight wildflowers
  ctx.strokeStyle = jarLight > 0.4 ? '#2b5e50' : '#1b3e45';
  ctx.lineWidth = 2.6;
  for (let x = 14; x < w; x += 22) {
    const sway = calm ? 0 : Math.sin(time * 1.8 + x * 0.05) * 7;
    const baseY = hgt * 0.86 + ((x * 13) % 40);
    ctx.beginPath();
    ctx.moveTo(x, hgt);
    ctx.quadraticCurveTo(x + sway * 0.5, baseY + 16, x + sway, baseY - 26);
    ctx.stroke();
    if (jarLight > 0.25 && x % 66 === 14) {
      ctx.fillStyle = '#ffe999aa';
      ctx.beginPath(); ctx.arc(x + sway, baseY - 26, 3, 0, Math.PI * 2); ctx.fill();
    }
  }

  // Signal flash waves
  for (const sw of signalWaves) {
    ctx.strokeStyle = `rgba(255, 235, 148, ${sw.life * 0.75})`;
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2); ctx.stroke();
  }

  // Free fireflies dancing in the meadow
  for (const f of flies) {
    drawFirefly(ctx, f.x, f.y, f.sp, time + f.phase, f.trail);
  }

  // Released fireflies swirling upward
  for (const rf of releasedFlies) {
    drawFirefly(ctx, rf.x, rf.y, rf.sp, time + rf.phase);
  }

  // Mossy tree stump & Glowing Glass Lantern Jar (bottom right)
  ctx.fillStyle = '#3d2a22';
  ctx.beginPath(); ctx.roundRect(jx - 44, jy + 42, 88, 72, 12); ctx.fill();
  ctx.fillStyle = '#2d5c45';
  ctx.beginPath(); ctx.ellipse(jx - 18, jy + 44, 24, 7, 0, 0, Math.PI * 2); ctx.fill();

  // Glass jar body
  ctx.fillStyle = jarFlies.length ? 'rgba(255, 240, 170, 0.14)' : 'rgba(180, 225, 255, 0.10)';
  ctx.strokeStyle = '#d9f2ffbb';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(jx - 32, jy - 44, 64, 88, 16); ctx.fill(); ctx.stroke();
  // Cork/brass lid & coloured ribbon
  ctx.fillStyle = '#c98b44';
  ctx.beginPath(); ctx.roundRect(jx - 25, jy - 54, 50, 12, 4); ctx.fill();
  const rib = RIBBONS[ribbonIdx] ?? RIBBONS[0];
  ctx.fillStyle = rib.colour;
  ctx.fillRect(jx - 28, jy - 42, 56, 6);

  // Fireflies fluttering safely inside the jar
  for (const jf of jarFlies) {
    const sp = speciesById(jf.id);
    const fxPos = jx + jf.ox * 0.55 + Math.sin(time * 2.1 + jf.phase) * 7;
    const fyPos = jy + jf.oy * 0.52 + Math.cos(time * 1.8 + jf.phase) * 7;
    drawFirefly(ctx, fxPos, fyPos, sp, time + jf.phase);
  }

  // Glowing woven firefly net following cursor / touch / keys
  if (mode === 'meadow') {
    ctx.save();
    ctx.translate(netX, netY);
    ctx.rotate(sweepAngle);

    // Subtle sweep shimmer arc
    if (sweepTimer > 0) {
      ctx.strokeStyle = 'rgba(255, 240, 168, 0.65)';
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(0, 0, 48, -1.2, 1.2); ctx.stroke();
    }

    // Wooden handle
    ctx.strokeStyle = '#c4864b';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(22, 22); ctx.lineTo(66, 66); ctx.stroke();

    // Soft glowing mesh bag
    ctx.fillStyle = 'rgba(230, 248, 255, 0.22)';
    ctx.strokeStyle = '#ffe999cc';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(-4, -4, 34, 28, -0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Delicate net weave lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-24, -14); ctx.lineTo(14, 10);
    ctx.moveTo(-16, -24); ctx.lineTo(22, 2);
    ctx.moveTo(-24, 6); ctx.lineTo(14, -18);
    ctx.stroke();

    ctx.restore();
  }
}

const st = stage(view, (ctx, w, hgt, dt) => {
  time += dt;
  if (mode === 'meadow') updateMeadow(dt, w, hgt);
  fx.before(ctx);
  drawMeadow(ctx, w, hgt);
  fx.after(ctx);
  fx.draw(ctx, dt);
});

st.canvas.addEventListener('pointermove', (e) => {
  if (mode !== 'meadow') return;
  const r = st.canvas.getBoundingClientRect();
  netX = e.clientX - r.left;
  netY = e.clientY - r.top;
});

drag(st.canvas, {
  down: (x, y) => {
    if (mode !== 'meadow') return false;
    netX = x;
    netY = y;
    triggerSweep();
  },
  move: (x, y) => {
    if (mode !== 'meadow') return;
    netX = x;
    netY = y;
  },
  up: () => {},
});

updateHud();
showCallout('Move your glowing net & click/Space to sweep fireflies into your lantern jar!', 3200);
