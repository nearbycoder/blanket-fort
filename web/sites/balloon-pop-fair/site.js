import { h, $, ready, save, sound, score, stage, drag, button, keep, keys, clamp, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { W, H, SLING_X, SLING_Y, WAVES, PRIZES, buildWaveBalloons, drawPlushie, makePrizeThumb } from './waves.js';

await ready;

// Declare all state and timers up front (no TDZ)
const main = $('#main');
const view = h('div', { class: 'full' });
main.append(view);

const fx = sparks();

let prog = await save.get('balloonfair', { tickets: 0, bestWaves: {}, owned: [] });
prog.bestWaves ??= {};
prog.owned ??= [];

let mode = 'play'; // 'play' | 'waves' | 'shelf' | 'result'
let waveIdx = 0;
let balloons = [];
let ducks = [];
let darts = [];
let dartsLeft = 8;
let waveScore = 0;
let windNow = 0;
let streak = 0;
let aiming = false;
let pullX = SLING_X;
let pullY = SLING_Y;
let keyAngle = -Math.PI / 2;
let keyPower = 0.72;
let boardBox = { x: 0, y: 0, s: 1 };
let time = 0;
let waveEndTimer = null;
let calloutTimer = null;

// HUD & UI elements
const hudWave = h('div', { class: 'pill' });
const hudStats = h('div', { class: 'pill' });
const btnWaves = button('15 Waves', () => openMenu('waves'), { class: 'btn soft' });
const btnShelf = button('Prize Shelf', () => openMenu('shelf'), { class: 'btn soft' });
const btnRetry = button('Retry Wave', () => startWave(waveIdx), { class: 'btn soft' });
const hud = h('div', { class: 'hud' },
  h('div', { class: 'row' }, hudWave, hudStats),
  h('div', { class: 'row' }, btnRetry, btnWaves, btnShelf),
);
const callout = h('div', { class: 'callout' });
const keyBar = h('div', { class: 'kbar' },
  button('🎯 Fire Dart (Space)', () => fireFromKeyboard(), { class: 'btn', style: 'min-height:44px;padding:.3em 1em' }),
);
const overlay = h('div', { class: 'overlay', hidden: true });
view.append(hud, callout, keyBar, overlay);

function showCallout(msg, ms = 1900) {
  callout.textContent = msg;
  callout.classList.add('on');
  clearTimeout(calloutTimer);
  calloutTimer = setTimeout(() => callout.classList.remove('on'), ms);
}

function persist() {
  save.set('balloonfair', prog);
  if (prog.tickets > 0) score('balloon-pop-fair', prog.tickets);
}

function curWave() { return WAVES[waveIdx]; }

function spawnDucks(count) {
  ducks = [];
  for (let i = 0; i < count; i++) {
    ducks.push({
      x: 150 + i * (680 / Math.max(1, count)),
      y: 418,
      dir: i % 2 === 0 ? 1 : -1,
      speed: 75 + (i % 3) * 20,
      hitCooldown: 0,
      bobPhase: i * 1.4,
    });
  }
}

function startWave(idx) {
  clearTimeout(waveEndTimer);
  waveEndTimer = null;
  waveIdx = clamp(idx, 0, WAVES.length - 1);
  const wv = curWave();
  mode = 'play';
  overlay.hidden = true;
  balloons = buildWaveBalloons(wv);
  spawnDucks(wv.ducks);
  darts = [];
  dartsLeft = wv.darts;
  waveScore = 0;
  streak = 0;
  aiming = false;
  pullX = SLING_X;
  pullY = SLING_Y;
  windNow = wv.wind;
  updateHud();
  showCallout(`Wave ${wv.id}: ${wv.name} — ${wv.tip}`, 2800);
}

function updateHud() {
  const wv = curWave();
  const rem = balloons.filter((b) => !b.popped).length;
  hudWave.replaceChildren(
    h('b', `Wave ${wv.id}/15`),
    h('span', `${wv.name} · Left: ${rem}`),
  );
  hudStats.replaceChildren(
    h('b', `🎯 ${dartsLeft}`),
    h('span', `🎟️ ${prog.tickets}`),
  );
}

function toBoard(px, py) {
  return [(px - boardBox.x) / boardBox.s, (py - boardBox.y) / boardBox.s];
}

function launchDart(vx, vy) {
  if (mode !== 'play' || dartsLeft <= 0) return;
  dartsLeft--;
  darts.push({
    x: SLING_X,
    y: SLING_Y - 12,
    vx,
    vy,
    hits: 0,
    alive: true,
    trail: [],
  });
  sfx('whoosh', { rate: 1.2 });
  updateHud();
}

function fireFromKeyboard() {
  if (mode !== 'play') return;
  const speed = 460 + keyPower * 520;
  launchDart(Math.cos(keyAngle) * speed, Math.sin(keyAngle) * speed);
}

addEventListener('press', (e) => {
  if (mode !== 'play') return;
  if (e.detail === 'jump' || e.detail === 'go') fireFromKeyboard();
});

function popBalloon(b, dart) {
  if (b.popped) return;
  b.hp--;
  if (b.hp > 0) {
    sfx('boing', { rate: 1.3 });
    fx.burst(boardBox.x + b.x * boardBox.s, boardBox.y + b.y * boardBox.s, { n: 8, colours: ['#fff', b.colour], speed: 150 });
    return;
  }
  b.popped = true;
  if (dart) dart.hits++;
  streak++;

  const mult = Math.min(4, 1 + Math.floor((streak - 1) / 2));
  const pts = (b.kind === 'gold' ? 35 : b.kind === 'star' ? 20 : b.kind === 'armour' ? 25 : 10) * mult;
  waveScore += pts;
  prog.tickets += pts;

  const sx = boardBox.x + b.x * boardBox.s;
  const sy = boardBox.y + b.y * boardBox.s;
  fx.burst(sx, sy, {
    n: b.kind === 'gold' ? 26 : 16,
    colours: b.kind === 'gold' ? ['#ffd23a', '#fff7b0', '#ff9e38'] : [b.colour, '#fff', '#ffd23a'],
    speed: b.kind === 'gold' ? 260 : 200,
  });

  if (b.kind === 'gold') {
    sfx('coin', { rate: 1.1 });
    sfx('sparkle', { vol: 0.7 });
    fx.words(sx, sy - 10, `GOLD +${pts}!`, '#ffd23a', 15);
  } else {
    sfx('pop', { rate: 0.95 + Math.min(0.6, streak * 0.08) });
    if (streak >= 2) {
      sound.chime(streak);
      fx.words(sx, sy - 8, `${streak}x COMBO +${pts}`, '#fff', 13);
    }
  }

  // Star balloon chain-pops neighbors!
  if (b.kind === 'star') {
    sfx('star', { vol: 0.8 });
    fx.shake(7);
    for (const other of balloons) {
      if (!other.popped && Math.hypot(other.x - b.x, other.y - b.y) < 125) {
        other.hp = 1;
        popBalloon(other, dart);
      }
    }
  }

  updateHud();
}

function checkWaveEnd() {
  if (mode !== 'play' || waveEndTimer) return;
  const left = balloons.filter((b) => !b.popped).length;
  const flying = darts.some((d) => d.alive);
  if (left === 0) {
    // Cleared! Bonus tickets for spare darts
    const spareBonus = dartsLeft * 15;
    waveScore += spareBonus;
    prog.tickets += spareBonus;
    const wv = curWave();
    const stars = dartsLeft >= 3 ? 3 : dartsLeft >= 1 ? 2 : 1;
    const prev = prog.bestWaves[wv.id];
    if (!prev || stars > prev.stars || waveScore > prev.score) {
      prog.bestWaves[wv.id] = { stars: Math.max(stars, prev?.stars ?? 0), score: Math.max(waveScore, prev?.score ?? 0) };
    }
    persist();
    sound.win();
    waveEndTimer = setTimeout(() => showResult(true, stars, spareBonus), 850);
  } else if (dartsLeft === 0 && !flying) {
    persist();
    sfx('lose-gently');
    waveEndTimer = setTimeout(() => showResult(false, 0, 0), 750);
  }
}

function showResult(won, stars, spareBonus) {
  waveEndTimer = null;
  mode = 'result';
  overlay.hidden = false;
  const wv = curWave();
  const nextWave = WAVES[waveIdx + 1];
  const affordable = PRIZES.find((p) => !prog.owned.includes(p.id) && prog.tickets >= p.cost);

  overlay.replaceChildren(h('div', { class: 'shell' },
    h('div', { class: 'panel', style: 'max-width:480px;margin:28px auto;text-align:center' },
      h('h1', won ? '🎪 Wave Cleared!' : '🎯 Out of Darts!'),
      won && h('div', { style: 'font-size:2.2rem;color:#e69600;letter-spacing:6px' }, '★'.repeat(stars) + '☆'.repeat(3 - stars)),
      h('p', { style: 'margin:0;font-weight:700' }, won
        ? `${wv.name} complete! Tickets won: +${waveScore} (includes +${spareBonus} spare-dart bonus)`
        : `${balloons.filter((b) => !b.popped).length} balloons floated away — you still kept +${waveScore} tickets!`),
      h('p', { style: 'margin:0;color:#8c233c;font-weight:700' }, `Total Tickets: 🎟️ ${prog.tickets}`),
      affordable && h('p', { style: 'margin:0;background:#fff1cc;padding:8px 12px;border-radius:14px;font-weight:700' },
        `✨ You have enough tickets to claim ${affordable.name} on the Prize Shelf!`),
      h('div', { class: 'row', style: 'justify-content:center;margin-top:6px' },
        won && nextWave && button(`Next: Wave ${nextWave.id} ▶`, () => startWave(waveIdx + 1), { class: 'btn big', style: 'min-height:52px;font-size:1.15rem' }),
        button('Play Wave Again', () => startWave(waveIdx), { class: 'btn' }),
        button('Prize Shelf 🧸', () => openMenu('shelf'), { class: 'btn soft' }),
        button('All 15 Waves', () => openMenu('waves'), { class: 'btn soft' }),
      ),
    ),
  ));
}

function openMenu(which) {
  clearTimeout(waveEndTimer);
  waveEndTimer = null;
  mode = which;
  overlay.hidden = false;

  const header = h('div', { class: 'topbar' },
    h('h1', 'Fairground Balloon Pop'),
    h('div', { class: 'row' },
      button('Back to Booth', () => { mode = 'play'; overlay.hidden = true; }, { class: 'btn' }),
      button('15 Waves', () => openMenu('waves'), { class: 'btn soft', 'aria-pressed': which === 'waves' }),
      button(`Prize Shelf (${prog.owned.length}/${PRIZES.length})`, () => openMenu('shelf'), { class: 'btn soft', 'aria-pressed': which === 'shelf' }),
    ),
  );

  if (which === 'waves') {
    const grid = h('div', { class: 'wgrid' }, WAVES.map((wv, idx) => {
      const b = prog.bestWaves[wv.id];
      return h('button', {
        type: 'button', class: 'wcard',
        onclick: () => startWave(idx),
      },
        h('small', `Wave ${wv.id} · ${wv.darts} Darts`),
        h('b', wv.name),
        h('div', { class: 'stars' }, b ? '★'.repeat(b.stars) + '☆'.repeat(3 - b.stars) : '☆☆☆'),
        h('small', `Wind: ${wv.wind === 0 ? 'Calm' : `${Math.abs(wv.wind)} ${wv.wind > 0 ? '→' : '←'}`}`),
      );
    }));
    overlay.replaceChildren(h('div', { class: 'shell' }, header, h('div', { class: 'panel' },
      h('p', { style: 'margin:0;font-weight:700' }, `Tickets in pocket: 🎟️ ${prog.tickets} · Pick any of the 15 fairground waves to play!`),
      grid,
    )));
  } else {
    const shelf = h('div', { class: 'shelf' }, PRIZES.map((pz) => {
      const owned = prog.owned.includes(pz.id);
      const canBuy = !owned && prog.tickets >= pz.cost;
      const cv = h('canvas', { width: 120, height: 84 });
      drawPlushie(cv.getContext('2d'), pz, 60, 44, 1.05);

      const act = owned
        ? button('Keep in Backpack', async () => {
            const thumb = makePrizeThumb(pz, prog.tickets);
            await keep('fairticket', { data: { prizeId: pz.id, name: pz.name, tickets: prog.tickets }, thumb, title: pz.name });
          }, { class: 'btn soft', style: 'min-height:40px;font-size:.86rem' })
        : button(`Claim · 🎟️ ${pz.cost}`, () => {
            if (prog.tickets < pz.cost) return;
            prog.tickets -= pz.cost;
            prog.owned.push(pz.id);
            persist();
            sound.win();
            updateHud();
            openMenu('shelf');
          }, { class: 'btn', disabled: !canBuy, style: 'min-height:40px;font-size:.86rem' });

      return h('div', { class: `pcard${owned ? '' : ' locked'}` },
        cv,
        h('b', pz.name),
        h('small', pz.desc),
        act,
      );
    }));

    overlay.replaceChildren(h('div', { class: 'shell' }, header, h('div', { class: 'panel' },
      h('p', { style: 'margin:0;font-weight:700' }, `🎟️ Tickets: ${prog.tickets} · Collect all 10 fairground plushies and keep your favorites in your backpack!`),
      shelf,
    )));
  }
}

function updateGame(dt) {
  const wv = curWave();
  // Smooth oscillating wind gusts
  windNow = wv.wind + Math.sin(time * 0.9) * wv.windVar;

  // Keyboard sling aim controls
  if (mode === 'play') {
    if (keys.has('left')) keyAngle = clamp(keyAngle - dt * 1.4, -Math.PI * 0.88, -Math.PI * 0.12);
    if (keys.has('right')) keyAngle = clamp(keyAngle + dt * 1.4, -Math.PI * 0.88, -Math.PI * 0.12);
    if (keys.has('up')) keyPower = clamp(keyPower + dt * 0.65, 0.35, 1.0);
    if (keys.has('down')) keyPower = clamp(keyPower - dt * 0.65, 0.35, 1.0);
  }

  // Update balloons
  for (const b of balloons) {
    if (b.popped) continue;
    const t = time * b.speed + b.phase;
    if (b.move === 'orbit') {
      b.x = b.orbitCx + Math.cos(t) * b.orbitRx;
      b.y = b.orbitCy + Math.sin(t) * b.orbitRy;
    } else if (b.move === 'fig8') {
      b.x = b.orbitCx + Math.sin(t) * b.orbitRx;
      b.y = b.orbitCy + Math.sin(t * 2) * b.orbitRy;
    } else {
      b.x = b.bx + Math.sin(t * 0.85) * b.ampX;
      b.y = b.by + Math.sin(t) * b.ampY;
    }
  }

  // Update rubber ducks in water trough
  for (const d of ducks) {
    d.x += d.dir * d.speed * dt;
    if (d.x < 120) { d.x = 120; d.dir = 1; }
    if (d.x > W - 120) { d.x = W - 120; d.dir = -1; }
    if (d.hitCooldown > 0) d.hitCooldown -= dt;
  }

  // Update flying darts
  for (const dart of darts) {
    if (!dart.alive) continue;
    dart.trail.push([dart.x, dart.y]);
    if (dart.trail.length > 10) dart.trail.shift();

    dart.vx += windNow * 1.9 * dt;
    dart.vy += 420 * dt;
    dart.x += dart.vx * dt;
    dart.y += dart.vy * dt;

    // Balloon collisions (dart pierces for combos!)
    for (const b of balloons) {
      if (b.popped) continue;
      if (Math.hypot(dart.x - b.x, dart.y - b.y) < b.r + 10) {
        popBalloon(b, dart);
      }
    }

    // Rubber duck bonus collision
    for (const dk of ducks) {
      if (dk.hitCooldown <= 0 && Math.hypot(dart.x - dk.x, dart.y - (dk.y - 6)) < 26) {
        dk.hitCooldown = 1.4;
        dartsLeft++;
        waveScore += 25;
        prog.tickets += 25;
        sfx('splash', { vol: 0.7 });
        sfx('giggle', { vol: 0.65, rate: 1.2 });
        const sx = boardBox.x + dk.x * boardBox.s;
        const sy = boardBox.y + dk.y * boardBox.s;
        fx.burst(sx, sy, { n: 16, colours: ['#ffd23a', '#7af0ff', '#fff'], speed: 180 });
        fx.words(sx, sy - 18, '+1 DART & +25🎟️!', '#ffd23a', 14);
        updateHud();
      }
    }

    // Out of bounds
    if (dart.x < -40 || dart.x > W + 40 || dart.y < -60 || dart.y > H + 40) {
      dart.alive = false;
      if (dart.hits === 0) streak = 0;
    }
  }
  darts = darts.filter((d) => d.alive);
  checkWaveEnd();
}

function drawBalloon(ctx, b) {
  ctx.save();
  ctx.translate(b.x, b.y);
  // Curled string
  ctx.strokeStyle = '#ffffffaa';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, b.r + 2);
  ctx.quadraticCurveTo(Math.sin(time * 4 + b.phase) * 7, b.r + 16, 0, b.r + 30);
  ctx.stroke();

  // Glow halo for gold & star
  if (b.kind === 'gold' || b.kind === 'star') {
    const g = ctx.createRadialGradient(0, 0, b.r * 0.4, 0, 0, b.r * 1.6);
    g.addColorStop(0, b.kind === 'gold' ? '#ffd23a88' : '#ff85f588');
    g.addColorStop(1, '#ffffff00');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(0, 0, b.r * 1.6, 0, Math.PI * 2); ctx.fill();
  }

  // Balloon body
  ctx.fillStyle = b.colour;
  ctx.strokeStyle = b.kind === 'gold' ? '#8c5400' : '#1d2350';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.ellipse(0, 0, b.r * 0.92, b.r * 1.08, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Armour stripes
  if (b.kind === 'armour' && b.hp > 1) {
    ctx.strokeStyle = '#ffffffcc';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(-b.r * 0.78, -5); ctx.lineTo(b.r * 0.78, -5); ctx.moveTo(-b.r * 0.72, 6); ctx.lineTo(b.r * 0.72, 6); ctx.stroke();
  }

  // Star emblem or Gold crown
  if (b.kind === 'star') {
    ctx.fillStyle = '#fff9b8';
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI) / 5;
      const rr = i % 2 ? 5 : 12;
      ctx.lineTo(Math.sin(a) * rr, -Math.cos(a) * rr);
    }
    ctx.closePath();
    ctx.fill();
  } else if (b.kind === 'gold') {
    ctx.fillStyle = '#fff5b8';
    ctx.font = '700 14px "Bagel Fat One", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('★', 0, 1);
  }

  // Knot
  ctx.fillStyle = b.colour;
  ctx.beginPath(); ctx.moveTo(-4, b.r * 1.05); ctx.lineTo(4, b.r * 1.05); ctx.lineTo(0, b.r * 1.22); ctx.closePath(); ctx.fill();

  // Glossy shine
  ctx.fillStyle = '#ffffff88';
  ctx.beginPath();
  ctx.ellipse(-b.r * 0.34, -b.r * 0.34, b.r * 0.22, b.r * 0.36, -0.45, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawScene(ctx, w, hgt) {
  const s = Math.min(w / W, hgt / H);
  boardBox = { x: (w - W * s) / 2, y: (hgt - H * s) / 2, s };

  ctx.fillStyle = '#5c1428';
  ctx.fillRect(0, 0, w, hgt);

  ctx.save();
  ctx.translate(boardBox.x, boardBox.y);
  ctx.scale(s, s);

  // Wooden booth backboard
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#32539e');
  bg.addColorStop(0.75, '#4c79c7');
  bg.addColorStop(1, '#263a75');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle vertical carnival planks
  ctx.fillStyle = '#ffffff0a';
  for (let x = 0; x < W; x += 60) ctx.fillRect(x, 0, 28, H);

  // Side wooden booth posts
  ctx.fillStyle = '#8a4a24';
  ctx.fillRect(0, 0, 42, H);
  ctx.fillRect(W - 42, 0, 42, H);

  // Striped red-and-cream fairground awning along top
  for (let i = 0; i < 16; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#e04868' : '#fff5e0';
    ctx.beginPath();
    ctx.rect(i * 60, 0, 60, 44);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(i * 60 + 30, 44, 30, 0, Math.PI);
    ctx.fill();
  }

  // Twinkling warm fairground string bulbs
  for (let i = 0; i < 15; i++) {
    const bx = 60 + i * 60;
    const by = 56 + Math.sin(i * 0.9) * 4;
    const glow = 0.7 + Math.sin(time * 4 + i) * 0.3;
    ctx.fillStyle = `rgba(255, 226, 122, ${glow})`;
    ctx.beginPath(); ctx.arc(bx, by, 7, 0, Math.PI * 2); ctx.fill();
  }

  // Wind-sock indicator (top right inside booth)
  ctx.save();
  ctx.translate(W - 115, 92);
  ctx.fillStyle = '#3a0f1ecc';
  ctx.beginPath(); ctx.roundRect(-55, -22, 110, 44, 12); ctx.fill();
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-36, 14); ctx.lineTo(-36, -12); ctx.stroke();
  // Animated windsock stripes
  const wdir = Math.sign(windNow) || 1;
  const wlen = clamp(Math.abs(windNow) * 0.55, 8, 42);
  const flutter = calm ? 0 : Math.sin(time * 9) * 4;
  ctx.fillStyle = '#ff5964';
  ctx.beginPath();
  ctx.moveTo(-34, -12);
  ctx.lineTo(-34 + wdir * wlen, -8 + flutter);
  ctx.lineTo(-34 + wdir * wlen, 2 + flutter);
  ctx.lineTo(-34, 4);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.font = '700 12px "Andika", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(Math.abs(windNow) < 4 ? 'Calm' : `${windNow > 0 ? '→' : '←'} ${Math.round(Math.abs(windNow))}`, 18, 5);
  ctx.restore();

  // Target balloons
  for (const b of balloons) {
    if (!b.popped) drawBalloon(ctx, b);
  }

  // Water trough & bobbing rubber ducks
  ctx.fillStyle = '#3baee8';
  ctx.fillRect(42, 412, W - 84, 44);
  ctx.fillStyle = '#7ad4ff';
  for (let x = 50; x < W - 60; x += 44) {
    ctx.beginPath();
    ctx.arc(x + ((time * 30) % 44), 416, 14, Math.PI, Math.PI * 2);
    ctx.fill();
  }
  for (const d of ducks) {
    const by = d.y + Math.sin(time * 5 + d.bobPhase) * 4;
    ctx.save();
    ctx.translate(d.x, by);
    ctx.scale(d.dir, 1);
    if (d.hitCooldown > 0) ctx.globalAlpha = 0.5;
    ctx.fillStyle = '#ffd23a';
    ctx.strokeStyle = '#7a4c00';
    ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.ellipse(0, 2, 18, 12, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(9, -11, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ff7a1a';
    ctx.beginPath(); ctx.ellipse(19, -9, 6, 3.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1d2350';
    ctx.beginPath(); ctx.arc(12, -13, 2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // Wooden fairground booth front counter
  ctx.fillStyle = '#b86835';
  ctx.fillRect(0, 446, W, H - 446);
  ctx.fillStyle = '#d9894e';
  ctx.fillRect(0, 446, W, 18);

  // Trajectory preview when aiming (mouse drag OR keyboard)
  let aimVx = 0, aimVy = 0, showArc = false;
  if (mode === 'play' && dartsLeft > 0) {
    if (aiming) {
      aimVx = (SLING_X - pullX) * 6.4;
      aimVy = (SLING_Y - pullY) * 6.4;
      showArc = Math.hypot(aimVx, aimVy) > 90;
    } else {
      const spd = 460 + keyPower * 520;
      aimVx = Math.cos(keyAngle) * spd;
      aimVy = Math.sin(keyAngle) * spd;
      showArc = true;
    }
  }
  if (showArc) {
    let tx = SLING_X, ty = SLING_Y - 12, tvx = aimVx, tvy = aimVy;
    for (let i = 0; i < 14; i++) {
      tvx += windNow * 1.9 * 0.045;
      tvy += 420 * 0.045;
      tx += tvx * 0.045;
      ty += tvy * 0.045;
      ctx.fillStyle = `rgba(255, 245, 196, ${0.75 - i * 0.045})`;
      ctx.beginPath(); ctx.arc(tx, ty, 4.5 - i * 0.18, 0, Math.PI * 2); ctx.fill();
    }
  }

  // Wooden slingshot Y-fork
  const px = aiming ? pullX : SLING_X - Math.cos(keyAngle) * 34;
  const py = aiming ? pullY : SLING_Y - Math.sin(keyAngle) * 34;

  // Back elastic band
  ctx.strokeStyle = '#ff5964';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(SLING_X - 24, SLING_Y - 26);
  ctx.lineTo(px, py);
  ctx.lineTo(SLING_X + 24, SLING_Y - 26);
  ctx.stroke();

  // Slingshot wood frame
  ctx.strokeStyle = '#5c2d12';
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(SLING_X, SLING_Y + 46);
  ctx.lineTo(SLING_X, SLING_Y + 6);
  ctx.moveTo(SLING_X, SLING_Y + 8);
  ctx.lineTo(SLING_X - 24, SLING_Y - 26);
  ctx.moveTo(SLING_X, SLING_Y + 8);
  ctx.lineTo(SLING_X + 24, SLING_Y - 26);
  ctx.stroke();

  // Loaded dart in sling pouch
  if (dartsLeft > 0) {
    const ang = Math.atan2(SLING_Y - 16 - py, SLING_X - px);
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(ang);
    ctx.strokeStyle = '#1d2350';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(-18, 0); ctx.lineTo(18, 0); ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.moveTo(18, -5); ctx.lineTo(28, 0); ctx.lineTo(18, 5); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffd23a';
    ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(-24, -8); ctx.lineTo(-18, 0); ctx.lineTo(-24, 8); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  // Flying darts
  for (const dart of darts) {
    if (dart.trail.length > 1) {
      ctx.strokeStyle = '#ffffff55';
      ctx.lineWidth = 3;
      ctx.beginPath();
      dart.trail.forEach(([tx, ty], i) => (i === 0 ? ctx.moveTo(tx, ty) : ctx.lineTo(tx, ty)));
      ctx.stroke();
    }
    const ang = Math.atan2(dart.vy, dart.vx);
    ctx.save();
    ctx.translate(dart.x, dart.y);
    ctx.rotate(ang);
    ctx.strokeStyle = '#1d2350';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(-16, 0); ctx.lineTo(14, 0); ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.moveTo(14, -4); ctx.lineTo(24, 0); ctx.lineTo(14, 4); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#2fb98a';
    ctx.beginPath(); ctx.moveTo(-12, 0); ctx.lineTo(-22, -7); ctx.lineTo(-16, 0); ctx.lineTo(-22, 7); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  ctx.restore();
}

const st = stage(view, (ctx, w, hgt, dt) => {
  time += dt;
  if (mode === 'play') updateGame(dt);
  fx.before(ctx);
  drawScene(ctx, w, hgt);
  fx.after(ctx);
  fx.draw(ctx, dt);
});

drag(st.canvas, {
  down: (x, y) => {
    if (mode !== 'play' || dartsLeft <= 0) return false;
    const [bx, by] = toBoard(x, y);
    aiming = true;
    const dx = bx - SLING_X, dy = by - SLING_Y;
    const d = Math.hypot(dx, dy);
    if (d > 145) {
      pullX = SLING_X + (dx / d) * 145;
      pullY = SLING_Y + (dy / d) * 145;
    } else {
      pullX = bx;
      pullY = by;
    }
  },
  move: (x, y) => {
    if (!aiming) return;
    const [bx, by] = toBoard(x, y);
    const dx = bx - SLING_X, dy = by - SLING_Y;
    const d = Math.hypot(dx, dy);
    if (d > 145) {
      pullX = SLING_X + (dx / d) * 145;
      pullY = SLING_Y + (dy / d) * 145;
    } else {
      pullX = bx;
      pullY = by;
    }
  },
  up: () => {
    if (!aiming) return;
    aiming = false;
    const vx = (SLING_X - pullX) * 6.4;
    const vy = (SLING_Y - pullY) * 6.4;
    if (Math.hypot(vx, vy) > 90) {
      launchDart(vx, vy);
    }
    pullX = SLING_X;
    pullY = SLING_Y;
  },
});

startWave(0);
