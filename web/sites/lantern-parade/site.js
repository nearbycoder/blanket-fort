import { h, $, ready, stage, drag, button, save, sound, score, toast, keep, open as openMade, api, rnd, pick, clamp, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { SHAPES, COLORS, PATTERNS, TASSELS, PARADE_SONGS, SKY_WISHES, drawLantern } from './lanterns.js';

await ready;

let current = {
  shape: 'round',
  color: 'amber',
  pattern: 'stars',
  tassel: 'silk',
  ...(await save.get('current', {})),
};
let garland = await save.get('garland', [
  { shape: 'round', color: 'amber', pattern: 'stars', tassel: 'silk' },
  { shape: 'star', color: 'gold', pattern: 'dots', tassel: 'stardrops' },
  { shape: 'fish', color: 'coral', pattern: 'waves', tassel: 'ribbons' },
  { shape: 'lotus', color: 'rose', pattern: 'blossoms', tassel: 'bell' },
]);
let bestParade = await save.get('best', 0);

const openMatch = /^#open\/(.+)$/.exec(location.hash);
if (openMatch) {
  try {
    const made = await api('made/' + openMatch[1]);
    if (made?.data?.shape) current = { ...current, ...made.data };
  } catch { /* ignore */ }
}

let mode = 'workshop'; // workshop | parade | sky
let songIdx = 0;
let parade = null;
let skyLanterns = [];
let t = 0;

const fx = sparks();
const root = h('div', { class: 'lp-root' });
$('#main').append(root);

const navBar = h('div', { class: 'lp-nav' });
const wsPanel = h('div', { class: 'lp-panel' });
const bottomBar = h('div', { class: 'parade-bar', hidden: true });

root.append(navBar, wsPanel, bottomBar);

let previewCanvas = null;
let previewCtx = null;

function makeThumb(cfg) {
  const cv = Object.assign(document.createElement('canvas'), { width: 220, height: 220 });
  const c = cv.getContext('2d');
  c.fillStyle = '#241e52'; c.fillRect(0, 0, 220, 220);
  drawLantern(c, cfg, 110, 102, 56, 0, true);
  return cv.toDataURL('image/webp', 0.85);
}

// ---------- Parade Rhythm Engine
function startParade() {
  const song = PARADE_SONGS[songIdx];
  const spb = 60 / song.bpm;
  parade = {
    song,
    spb,
    time: -1.4,
    pts: 0,
    hits: 0,
    streak: 0,
    scroll: 0,
    bunnyHop: 0,
    finished: false,
    beats: song.beats.map((b, i) => ({
      at: b * spb,
      note: song.notes[i % song.notes.length],
      hit: false,
      missed: false,
    })),
    posts: Array.from({ length: 18 }, (_, i) => ({ x: 160 + i * 190, lit: i < 2 })),
  };
  sfx('go');
  renderNav();
  renderBottomBar();
}

function triggerChime() {
  if (mode !== 'parade' || !parade || parade.finished) return;
  // Find nearest unhit beat within generous kid-friendly window
  let best = null, bestDiff = 0.42;
  for (const b of parade.beats) {
    if (b.hit || b.missed) continue;
    const d = Math.abs(b.at - parade.time);
    if (d < bestDiff) { bestDiff = d; best = b; }
  }
  parade.bunnyHop = 1;
  if (best) {
    best.hit = true;
    parade.hits++;
    parade.streak++;
    const perfect = bestDiff < 0.16;
    const add = perfect ? 30 : 20;
    parade.pts += add;
    sound.chime(best.note);
    if (perfect) sfx('bell-bike', { vol: 0.35, rate: 0.95 + (best.note % 5) * 0.08 });
    // Light up the next unlit street lantern!
    const nextPost = parade.posts.find((p) => !p.lit);
    if (nextPost) nextPost.lit = true;
    fx.burst(S.w * 0.5, S.h * 0.52, { n: perfect ? 22 : 12, colours: ['#ffe27a', '#ff8c42', '#fff'] });
    fx.words(S.w * 0.5, S.h * 0.44, perfect ? 'Golden Chime!' : 'Lovely!', '#ffe27a', 20);
  } else {
    // Gentle freestyle chime so every tap still sounds musical and joyful
    sound.chime(Math.floor(t * 2) % 6);
    fx.burst(S.w * 0.5, S.h * 0.56, { n: 6, colours: ['#ffe27a', '#fff'] });
  }
  renderBottomBar();
}

async function finishParade() {
  if (!parade || parade.finished) return;
  parade.finished = true;
  if (parade.pts > bestParade) { bestParade = parade.pts; save.set('best', bestParade); }
  await score('lantern-parade', parade.pts).catch(() => null);
  sound.win();
  toast(`Parade complete! ${parade.pts} festival points!`);
  renderBottomBar();
}

// ---------- Sky Lantern Spawner
function launchSkyLantern(x, y) {
  const cfg = garland.length ? pick(garland) : current;
  skyLanterns.push({
    cfg: { ...cfg },
    x: x ?? rnd(90, Math.max(200, S.w - 90)),
    y: y ?? S.h - 110,
    vx: rnd(-16, 16),
    vy: -rnd(34, 58),
    r: rnd(24, 34),
    wish: pick(SKY_WISHES),
    age: 0,
  });
  if (skyLanterns.length > 26) skyLanterns.shift();
  sfx('magic', { vol: 0.35, rate: rnd(0.95, 1.15) });
  fx.burst(x ?? S.w * 0.5, y ?? S.h - 110, { n: 14, colours: ['#ffe27a', '#ff9642', '#fff'] });
}

// ---------- Navigation & Mode Switching
function setMode(next) {
  mode = next;
  wsPanel.hidden = mode !== 'workshop';
  bottomBar.hidden = mode === 'workshop';
  if (mode === 'parade') startParade();
  else if (mode === 'sky' && skyLanterns.length < 4) {
    for (let i = 0; i < 4; i++) {
      skyLanterns.push({
        cfg: { ...(garland[i % garland.length] ?? current) },
        x: 120 + i * 160, y: 180 + (i % 2) * 110,
        vx: rnd(-10, 10), vy: -rnd(20, 34), r: 28, wish: pick(SKY_WISHES), age: 2,
      });
    }
  }
  renderNav();
  if (mode === 'workshop') renderWorkshop();
  else renderBottomBar();
  sfx('open');
}

function renderNav() {
  navBar.replaceChildren(
    h('div', { class: 'lp-tabs' },
      ...[
        ['workshop', 'Lantern Workshop'],
        ['parade', 'Rhythm Parade'],
        ['sky', 'Sky Lanterns'],
      ].map(([id, lbl]) => h('button', {
        type: 'button', class: 'lp-tab', 'aria-pressed': String(mode === id),
        onclick: () => setMode(id),
      }, lbl)),
    ),
    mode === 'parade' && h('div', { class: 'lp-tabs' },
      ...PARADE_SONGS.map((s, i) => h('button', {
        type: 'button', class: 'lp-tab', 'aria-pressed': String(songIdx === i),
        onclick: () => { songIdx = i; startParade(); },
      }, s.name)),
    ),
  );
}

function renderBottomBar() {
  if (mode === 'parade' && parade) {
    bottomBar.replaceChildren(
      h('span', { class: 'pill' }, h('b', String(parade.pts)), 'Points'),
      h('span', { class: 'pill' }, h('b', `${parade.hits}/${parade.beats.length}`), 'Lanterns Lit'),
      parade.finished
        ? button('March Again!', startParade, { class: 'chime-btn' })
        : button('Chime Bell! (Space)', triggerChime, { class: 'chime-btn' }),
    );
  } else if (mode === 'sky') {
    bottomBar.replaceChildren(
      h('span', { class: 'pill' }, 'Tap anywhere in the twilight sky to float a glowing lantern!'),
      button('Launch Lantern', () => launchSkyLantern(rnd(S.w * 0.2, S.w * 0.8), S.h - 120), { class: 'btn big' }),
      button('Release 5!', () => {
        for (let i = 0; i < 5; i++) setTimeout(() => launchSkyLantern(rnd(S.w * 0.15, S.w * 0.85), S.h - 110), i * 160);
      }, { class: 'btn soft' }),
    );
  }
}

// ---------- Workshop Renderer
function shapeThumb(sh) {
  const cv = Object.assign(document.createElement('canvas'), { width: 88, height: 100 });
  const c = cv.getContext('2d');
  drawLantern(c, { ...current, shape: sh.id }, 44, 44, 24, 0, true);
  return cv;
}

function garlandThumb(cfg) {
  const cv = Object.assign(document.createElement('canvas'), { width: 64, height: 80 });
  const c = cv.getContext('2d');
  drawLantern(c, cfg, 32, 34, 18, 0, true);
  return cv;
}

function saveCurrent() {
  save.set('current', current);
}

function renderWorkshop() {
  previewCanvas = h('canvas');
  previewCtx = previewCanvas.getContext('2d');

  wsPanel.replaceChildren(
    h('div', { class: 'lp-grid' },
      h('div', { class: 'lp-card' },
        h('h2', { style: 'margin:0' }, 'Your Festival Lantern'),
        h('div', { class: 'lp-stage-box' }, previewCanvas),
        h('div', { class: 'row', style: 'gap:6px;flex-wrap:wrap' },
          button('Hang on Parade', () => {
            if (garland.length >= 8) garland.shift();
            garland.push({ ...current });
            save.set('garland', garland);
            sfx('sparkle');
            toast('Added to your festival garland!');
            renderWorkshop();
          }, { class: 'btn' }),
          button('Save to Backpack', async () => {
            try {
              const title = `${SHAPES.find((s) => s.id === current.shape)?.name ?? 'Paper'} Lantern`;
              await keep('lantern', { data: { ...current }, thumb: makeThumb(current), title });
              sound.good(); toast(`${title} kept in your backpack!`);
            } catch (e) { toast(e.message ?? 'Could not save.'); }
          }, { class: 'btn soft' }),
          button('Open Saved', async () => {
            try {
              const p = await openMade('lantern');
              if (p?.data?.shape) { current = { ...current, ...p.data }; saveCurrent(); renderWorkshop(); sfx('open'); }
            } catch { /* cancelled */ }
          }, { class: 'btn soft' }),
        ),
        h('div', { style: 'font-weight:700;font-size:.86rem;opacity:.8' }, `Parade Garland (${garland.length}/8 — click one to edit):`),
        h('div', { class: 'garland-strip' },
          ...garland.map((item, idx) => h('button', {
            type: 'button', class: 'garland-item', title: 'Edit this lantern',
            onclick: () => { current = { ...item }; saveCurrent(); sfx('tap'); renderWorkshop(); },
          }, garlandThumb(item))),
        ),
      ),
      h('div', { class: 'lp-card' },
        h('strong', '1. Choose a Lantern Shape (12)'),
        h('div', { class: 'shape-grid' },
          ...SHAPES.map((sh) => h('button', {
            type: 'button', class: 'shape-btn', 'aria-pressed': String(current.shape === sh.id),
            onclick: () => { current.shape = sh.id; sfx('page'); saveCurrent(); renderWorkshop(); },
          }, shapeThumb(sh), h('span', sh.name))),
        ),
        h('strong', '2. Glowing Paper Colour'),
        h('div', { class: 'swatches' },
          ...COLORS.map((col) => h('button', {
            type: 'button', class: 'swatch', style: `--c:${col.hex}`, title: col.name, 'aria-label': col.name,
            'aria-pressed': String(current.color === col.id),
            onclick: () => { current.color = col.id; sfx('pop'); saveCurrent(); renderWorkshop(); },
          })),
        ),
        h('strong', '3. Cut-Out Pattern'),
        h('div', { class: 'chip-row' },
          ...PATTERNS.map((p) => h('button', {
            type: 'button', class: 'chip', 'aria-pressed': String(current.pattern === p.id),
            onclick: () => { current.pattern = p.id; sfx('snip'); saveCurrent(); renderWorkshop(); },
          }, p.name)),
        ),
        h('strong', '4. Tassel & Charm'),
        h('div', { class: 'chip-row' },
          ...TASSELS.map((ts) => h('button', {
            type: 'button', class: 'chip', 'aria-pressed': String(current.tassel === ts.id),
            onclick: () => { current.tassel = ts.id; sfx('stitch'); saveCurrent(); renderWorkshop(); },
          }, ts.name)),
        ),
      ),
    ),
  );
  paintWorkshopPreview();
}

function paintWorkshopPreview() {
  if (!previewCanvas || !previewCtx) return;
  const w = previewCanvas.width = 420;
  const hh = previewCanvas.height = 300;
  const c = previewCtx;
  c.clearRect(0, 0, w, hh);
  // Subtle twilight stars
  c.fillStyle = '#fff5c2aa';
  for (let i = 0; i < 18; i++) {
    c.beginPath(); c.arc((i * 73 + 20) % w, (i * 41 + 15) % hh, 1.5 + (i % 2), 0, 7); c.fill();
  }
  drawLantern(c, current, w / 2, hh * 0.45, 72, t, true);
}

// ---------- Canvas Parade & Sky Renderer
function drawBunnyMarcher(c, x, y, col, role, phase, hop) {
  c.save();
  const bounce = calm ? 0 : Math.abs(Math.sin(phase)) * 8 + hop * 16;
  c.translate(x, y - bounce);
  // Ears
  c.fillStyle = col; c.strokeStyle = '#332245'; c.lineWidth = 2;
  c.beginPath(); c.ellipse(-7, -38, 5, 14, -0.15, 0, 7); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(7, -38, 5, 14, 0.15, 0, 7); c.fill(); c.stroke();
  // Round fluffy body & head
  c.beginPath(); c.arc(0, -14, 15, 0, 7); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(0, 4, 13, 14, 0, 0, 7); c.fill(); c.stroke();
  // Eyes & rosy cheeks
  c.fillStyle = '#261f47'; c.beginPath(); c.arc(-5, -16, 2.2, 0, 7); c.arc(5, -16, 2.2, 0, 7); c.fill();
  c.fillStyle = '#ff9eb5'; c.beginPath(); c.arc(-9, -12, 3, 0, 7); c.arc(9, -12, 3, 0, 7); c.fill();
  // Role prop: pole with mini lantern or drum
  if (role === 'drum') {
    c.fillStyle = '#ff6b57'; c.beginPath(); c.roundRect(-11, 2, 22, 13, 4); c.fill(); c.stroke();
  } else {
    c.strokeStyle = '#a87442'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(12, 6); c.lineTo(18, -32); c.stroke();
  }
  c.restore();
}

function drawStage(c, w, hh, dt) {
  t += dt;
  if (mode === 'workshop') {
    if (!calm) paintWorkshopPreview();
    return;
  }

  // Twilight gradient sky
  const g = c.createLinearGradient(0, 0, 0, hh);
  g.addColorStop(0, '#141238');
  g.addColorStop(0.55, '#342663');
  g.addColorStop(1, '#7a4569');
  c.fillStyle = g; c.fillRect(0, 0, w, hh);

  // Twinkling stars & crescent moon
  for (let i = 0; i < 48; i++) {
    const sx = (i * 97 + 19) % w, sy = (i * 53 + 22) % (hh * 0.55);
    c.globalAlpha = 0.45 + 0.5 * Math.sin(t * 2 + i);
    c.fillStyle = '#fff8c8'; c.beginPath(); c.arc(sx, sy, 1.3 + (i % 3) * 0.6, 0, 7); c.fill();
  }
  c.globalAlpha = 1;
  c.fillStyle = '#fff0b8'; c.beginPath(); c.arc(w * 0.86, 95, 28, 0, 7); c.fill();
  c.fillStyle = '#1e1948'; c.beginPath(); c.arc(w * 0.86 + 10, 88, 25, 0, 7); c.fill();

  if (mode === 'parade' && parade) {
    if (!parade.finished) {
      parade.time += dt;
      parade.scroll += dt * 74;
      parade.bunnyHop = Math.max(0, parade.bunnyHop - dt * 4);
      for (const b of parade.beats) {
        if (!b.hit && !b.missed && parade.time - b.at > 0.44) b.missed = true;
      }
      const lastAt = parade.beats.at(-1)?.at ?? 10;
      if (parade.time > lastAt + 1.4) finishParade();
    }

    // Cobblestone parade street
    const roadY = hh - 135;
    c.fillStyle = '#261e45'; c.fillRect(0, roadY - 40, w, 40);
    c.fillStyle = '#3b2e5e'; c.fillRect(0, roadY, w, hh - roadY);

    // Overhead garland string with the player's custom lanterns!
    const count = Math.max(4, garland.length);
    c.strokeStyle = '#ffd26a99'; c.lineWidth = 2.5;
    c.beginPath(); c.moveTo(0, 118); c.quadraticCurveTo(w * 0.5, 152, w, 118); c.stroke();
    for (let i = 0; i < count; i++) {
      const f = (i + 0.5) / count;
      const lx = f * w;
      const ly = 118 + Math.sin(f * Math.PI) * 28 + 30;
      drawLantern(c, garland[i % garland.length] ?? current, lx, ly, clamp(w / 24, 18, 28), t, true);
    }

    // Street lantern posts scrolling past
    for (let i = 0; i < parade.posts.length; i++) {
      const post = parade.posts[i];
      const sx = ((post.x - parade.scroll) % (w + 380) + (w + 380)) % (w + 380) - 90;
      c.fillStyle = '#1b1536'; c.fillRect(sx - 4, roadY - 125, 8, 125);
      c.fillRect(sx - 4, roadY - 125, 22, 6);
      drawLantern(c, garland[i % garland.length] ?? current, sx + 16, roadY - 96, 20, t, post.lit);
    }

    // Marching bunny band!
    const bandCols = ['#ffe3ec', '#fff0c4', '#d8f0ff', '#e4d8ff'];
    const roles = ['lantern', 'drum', 'lantern', 'lantern'];
    const baseX = Math.min(w * 0.42, 260);
    for (let i = 0; i < 4; i++) {
      const bx = baseX - i * 68;
      const by = roadY + 22;
      drawBunnyMarcher(c, bx, by, bandCols[i], roles[i], t * 6 + i * 1.4, parade.bunnyHop);
      if (roles[i] !== 'drum') {
        drawLantern(c, garland[i % garland.length] ?? current, bx + 20, by - 46 - parade.bunnyHop * 16, 15, t, true);
      }
    }

    // Rhythm Chime Lane
    const laneY = hh * 0.54;
    const hitX = w * 0.5;
    c.fillStyle = '#140f33aa';
    c.beginPath(); c.roundRect(w * 0.1, laneY - 30, w * 0.8, 60, 30); c.fill();

    // Target golden bell ring
    c.strokeStyle = '#ffe259'; c.lineWidth = 5;
    c.beginPath(); c.arc(hitX, laneY, 24 + parade.bunnyHop * 5, 0, 7); c.stroke();
    c.fillStyle = '#ffe25933'; c.beginPath(); c.arc(hitX, laneY, 22, 0, 7); c.fill();

    // Approaching beat orbs
    const pxPerSec = clamp(w * 0.28, 150, 260);
    for (const b of parade.beats) {
      if (b.hit) continue;
      const dtBeat = b.at - parade.time;
      const bx = hitX + dtBeat * pxPerSec;
      if (bx < w * 0.1 || bx > w * 0.9) continue;
      c.save();
      c.globalAlpha = b.missed ? 0.25 : 1;
      c.fillStyle = Math.abs(dtBeat) < 0.18 ? '#ffe259' : '#ff8c42';
      c.strokeStyle = '#fff'; c.lineWidth = 3;
      c.beginPath(); c.arc(bx, laneY, 17, 0, 7); c.fill(); c.stroke();
      c.restore();
    }
  } else if (mode === 'sky') {
    // Shimmering twilight lake at bottom
    const lakeY = hh - 135;
    c.fillStyle = '#1f2354'; c.fillRect(0, lakeY, w, hh - lakeY);
    c.fillStyle = '#323775';
    for (let i = 0; i < 6; i++) {
      c.fillRect(0, lakeY + 14 + i * 20, w, 3);
    }

    // Soft fireflies
    if (!calm) {
      for (let i = 0; i < 18; i++) {
        const fxX = (i * 117 + Math.sin(t + i) * 35 + w) % w;
        const fxY = lakeY - 20 - (i * 29 % 140) + Math.cos(t * 1.3 + i) * 14;
        c.globalAlpha = 0.35 + 0.6 * Math.abs(Math.sin(t * 2.5 + i));
        c.fillStyle = '#ffe97a'; c.beginPath(); c.arc(fxX, fxY, 2.5, 0, 7); c.fill();
      }
      c.globalAlpha = 1;
    }

    // Floating sky lanterns + water reflections
    for (const ln of skyLanterns) {
      ln.age += dt;
      if (!calm) {
        ln.x += (ln.vx + Math.sin(t * 1.2 + ln.age) * 10) * dt;
        ln.y += ln.vy * dt;
      }
      if (ln.y < -80) { ln.y = hh - 105; ln.x = rnd(70, Math.max(140, w - 70)); }
      if (ln.x < -50) ln.x = w + 40;
      if (ln.x > w + 50) ln.x = -40;

      // Water glow reflection
      c.save(); c.globalAlpha = 0.16;
      c.fillStyle = '#ffd27a';
      c.beginPath(); c.ellipse(ln.x, lakeY + 26 + (hh - ln.y) * 0.08, ln.r * 0.7, 6, 0, 0, 7); c.fill();
      c.restore();

      drawLantern(c, ln.cfg, ln.x, ln.y, ln.r, t, true);
      if (ln.age < 3.2) {
        c.fillStyle = '#fff5ccdd'; c.font = '700 13px system-ui,sans-serif'; c.textAlign = 'center';
        c.fillText(ln.wish, ln.x, ln.y - ln.r * 1.45);
      }
    }
  }

  fx.draw(c, dt);
}

const S = stage(root, drawStage);

drag(S.canvas, {
  down(x, y) {
    if (mode === 'parade') { triggerChime(); return false; }
    if (mode === 'sky') { launchSkyLantern(x, y); return false; }
    return false;
  },
});

window.addEventListener('keydown', (e) => {
  if (mode === 'parade' && (e.code === 'Space' || e.code === 'Enter')) {
    e.preventDefault();
    triggerChime();
  }
});

renderNav();
renderWorkshop();
