import { h, $, ready, stage, button, save, keep, open as openMade, api, toast, oops, calm, clamp, pick, beforeSleep } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import {
  MINI_GROUPS, MINIATURES, MINI_MAP, BASES, BASE_MAP, SKIES, SKY_MAP,
  SWIRLS, SWIRL_MAP, PRESETS, PRESET_MAP, drawMiniatureSafe,
} from './data.js';

await ready;
const main = $('#main');
const fx = sparks();

// Declare ALL state & timers BEFORE any init/load calls to avoid TDZ issues
let saveTimer = null;
let skyId = 'winter';
let baseId = 'walnut';
let swirlId = 'snow';
let plaque = 'Winter Wishes';
let activePreset = 'alpine';
let items = []; // { uid, id, x (-0.7..0.7), y (-0.65..0.52), s (0.6..1.4) }
let selectedUid = null;
let sideTab = 'minis'; // minis | globe | presets | box
let miniGroup = 'all';
let currentId = null;
let currentTitle = '';
let nextUid = 1;

// Swirling particle fluid simulation inside normalized globe radius 1
let particles = [];
let shakeEnergy = 0;
let shakeOffsetX = 0;
let shakeOffsetY = 0;
let shakePhase = 0;
let musicBoxOn = false;
let musicTimer = 0;
let musicStep = 0;
let audioCtx = null;

// Canvas & drag state
let V = null;
let W = 500;
let H = 500;
let draggingUid = null;
let dragShake = false;
let lastPointerX = 0;
let lastPointerY = 0;

function flush() {
  clearTimeout(saveTimer);
  return save.set('draft', {
    skyId, baseId, swirlId, plaque, activePreset,
    items: items.map((it) => ({ id: it.id, x: +it.x.toFixed(3), y: +it.y.toFixed(3), s: +it.s.toFixed(2) })),
  });
}

function store() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(flush, 750);
}

beforeSleep(flush);
addEventListener('pagehide', flush);

function resetParticles(burst = 0.6) {
  const sw = SWIRL_MAP[swirlId] ?? SWIRLS[0];
  particles = Array.from({ length: sw.count }, () => {
    const a = Math.random() * Math.PI * 2;
    const r = Math.sqrt(Math.random()) * 0.92;
    return {
      x: Math.cos(a) * r,
      y: Math.sin(a) * r,
      vx: (Math.random() - 0.5) * burst,
      vy: (Math.random() - 0.5) * burst,
      size: 2.2 + Math.random() * 3.4,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 4,
      col: pick(sw.colours),
      phase: Math.random() * Math.PI * 2,
    };
  });
}

function loadPreset(presetId, silent = false) {
  const pr = PRESET_MAP[presetId] ?? PRESETS[0];
  activePreset = pr.id;
  skyId = pr.sky;
  baseId = pr.base;
  swirlId = pr.swirl;
  plaque = pr.plaque;
  items = pr.items.map((it) => ({ uid: nextUid++, id: it.id, x: it.x, y: it.y, s: it.s }));
  selectedUid = items[0]?.uid ?? null;
  resetParticles(0.9);
  if (!silent) {
    sfx('sparkle');
    shakeGlobe(0.8);
  }
  store();
}

const saved = await save.get('draft', null);
if (saved && Array.isArray(saved.items) && saved.items.length) {
  if (SKY_MAP[saved.skyId]) skyId = saved.skyId;
  if (BASE_MAP[saved.baseId]) baseId = saved.baseId;
  if (SWIRL_MAP[saved.swirlId]) swirlId = saved.swirlId;
  if (typeof saved.plaque === 'string') plaque = saved.plaque.slice(0, 26);
  activePreset = saved.activePreset ?? null;
  items = saved.items.filter((it) => MINI_MAP[it.id]).map((it) => ({
    uid: nextUid++,
    id: it.id,
    x: clamp(it.x ?? 0, -0.72, 0.72),
    y: clamp(it.y ?? 0.25, -0.65, 0.52),
    s: clamp(it.s ?? 1, 0.6, 1.45),
  }));
  selectedUid = items[0]?.uid ?? null;
  resetParticles(0.45);
} else {
  loadPreset('alpine', true);
}

// Gentle Web Audio music-box lullaby chiming
const MELODY = [523.25, 659.25, 783.99, 1046.5, 783.99, 659.25, 587.33, 698.46, 880.0, 783.99, 659.25, 523.25];
function playMusicNote() {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const freq = MELODY[musicStep % MELODY.length];
    musicStep++;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.07, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.85);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.9);
  } catch { /* audio blocked */ }
}

function shakeGlobe(power = 1.0) {
  shakeEnergy = Math.min(1.6, shakeEnergy + power);
  for (const p of particles) {
    const ang = Math.random() * Math.PI * 2;
    const spd = (0.7 + Math.random() * 1.4) * power;
    p.vx += Math.cos(ang) * spd;
    p.vy += Math.sin(ang) * spd - 0.5 * power;
    p.vr += (Math.random() - 0.5) * 9;
  }
  sfx('sparkle', { vol: 0.45 });
  sfx('shuffle', { vol: 0.35 });
  if (!calm) fx.burst(W * 0.5, H * 0.44, { shapes: ['star'], n: 16 });
}

function globeGeom(w, h) {
  const R = Math.min(w * 0.4, (h - 120) * 0.38, 200);
  return { cx: w * 0.5, cy: h * 0.46, R };
}

function stepParticles(dt, t) {
  const sw = SWIRL_MAP[swirlId] ?? SWIRLS[0];
  if (shakeEnergy > 0.01) {
    shakeEnergy = Math.max(0, shakeEnergy - dt * 2.2);
    shakePhase += dt * 38;
    const amp = calm ? 0 : shakeEnergy * 11;
    shakeOffsetX = Math.sin(shakePhase) * amp;
    shakeOffsetY = Math.cos(shakePhase * 1.3) * amp * 0.5;
  } else {
    shakeOffsetX = 0;
    shakeOffsetY = 0;
  }

  if (musicBoxOn) {
    musicTimer += dt;
    if (musicTimer > 0.46) {
      musicTimer = 0;
      playMusicNote();
    }
  }

  const drag = Math.pow(sw.drag, dt * 60);
  const gNorm = sw.grav / 180;
  for (const p of particles) {
    const swirlForce = (shakeEnergy * 1.3 + 0.08);
    p.vx += (-p.y * swirlForce + Math.sin(t * 1.7 + p.phase) * 0.08) * dt;
    p.vy += (gNorm + p.x * swirlForce * 0.45 + Math.cos(t * 1.3 + p.phase) * 0.04) * dt;
    p.vx *= drag;
    p.vy *= drag;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.rot += p.vr * dt;

    // Settle softly onto snow floor unless swirling or fireflies
    if (sw.grav > 0 && p.y > 0.54 && shakeEnergy < 0.15) {
      p.y = 0.54;
      p.vy *= -0.1;
      p.vx *= 0.85;
    }
    const dist = Math.hypot(p.x, p.y);
    if (dist > 0.94) {
      const nx = p.x / dist, ny = p.y / dist;
      p.x = nx * 0.94;
      p.y = ny * 0.94;
      p.vx -= 1.4 * (p.vx * nx + p.vy * ny) * nx;
      p.vy -= 1.4 * (p.vx * nx + p.vy * ny) * ny;
    }
  }
}

function drawGlobe(ctx, cx, cy, R, t, showSelection = true) {
  const sky = SKY_MAP[skyId] ?? SKIES[0];
  const base = BASE_MAP[baseId] ?? BASES[0];
  const sw = SWIRL_MAP[swirlId] ?? SWIRLS[0];

  ctx.save();
  ctx.translate(cx, cy);

  // Soft ambient table glow
  const glow = ctx.createRadialGradient(0, 0, R * 0.4, 0, 0, R * 1.55);
  glow.addColorStop(0, 'rgba(130,190,255,0.22)');
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.beginPath(); ctx.arc(0, 0, R * 1.55, 0, Math.PI * 2); ctx.fill();

  // Glass sphere interior clipped
  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 0, R, 0, Math.PI * 2);
  ctx.clip();

  const sg = ctx.createLinearGradient(0, -R, 0, R);
  sg.addColorStop(0, sky.top);
  sg.addColorStop(0.55, sky.mid);
  sg.addColorStop(1, sky.bot);
  ctx.fillStyle = sg;
  ctx.fillRect(-R, -R, R * 2, R * 2);

  // Twinkling stars
  if (sky.stars > 0) {
    for (let i = 0; i < 36; i++) {
      const sx = (((i * 73) % 190) / 190 - 0.5) * R * 1.85;
      const sy = (((i * 47) % 110) / 110 - 0.88) * R;
      const al = sky.stars * (0.4 + 0.6 * Math.abs(Math.sin(t * 1.8 + i)));
      ctx.fillStyle = `rgba(255,252,225,${al.toFixed(2)})`;
      ctx.beginPath(); ctx.arc(sx, sy, 1 + (i % 3) * 0.65, 0, Math.PI * 2); ctx.fill();
    }
  }

  // Shimmering aurora ribbons for Northern Lights sky
  if (sky.aurora) {
    for (let b = 0; b < 3; b++) {
      ctx.save();
      ctx.strokeStyle = b === 1 ? 'rgba(120,255,210,0.34)' : 'rgba(165,120,255,0.25)';
      ctx.lineWidth = R * 0.16;
      ctx.beginPath();
      for (let x = -R; x <= R; x += 14) {
        const y = -R * 0.36 + b * 14 + Math.sin(x * 0.025 + t * 1.1 + b) * 16;
        if (x === -R) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();
    }
  }

  // Rolling ground hill inside the snowglobe
  ctx.fillStyle = sky.ground;
  ctx.beginPath();
  ctx.moveTo(-R, R * 0.42);
  ctx.quadraticCurveTo(-R * 0.3, R * 0.28, R * 0.25, R * 0.36);
  ctx.quadraticCurveTo(R * 0.65, R * 0.42, R, R * 0.34);
  ctx.lineTo(R, R); ctx.lineTo(-R, R); ctx.closePath();
  ctx.fill();

  // Miniature figures sorted back-to-front by y
  const sorted = [...items].sort((a, b) => a.y - b.y);
  for (const it of sorted) {
    ctx.save();
    ctx.translate(it.x * R, it.y * R);
    const sc = (R / 155) * it.s;
    ctx.scale(sc, sc);
    // Soft ground shadow
    ctx.fillStyle = 'rgba(20,35,65,0.18)';
    ctx.beginPath(); ctx.ellipse(0, 22, 16, 4.5, 0, 0, Math.PI * 2); ctx.fill();
    drawMiniatureSafe(ctx, it.id, t);
    if (showSelection && it.uid === selectedUid) {
      ctx.strokeStyle = '#ffd86b';
      ctx.lineWidth = 2.4;
      ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.arc(0, 2, 26, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.restore();
  }

  // Swirling snow/stars/petals/fireflies
  for (const p of particles) {
    const px = p.x * R, py = p.y * R;
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.col;
    if (sw.kind === 'glow') {
      const pulse = 0.45 + 0.55 * Math.sin(t * 4 + p.phase);
      ctx.globalAlpha = pulse;
      ctx.beginPath(); ctx.arc(0, 0, p.size * 1.9, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(0, 0, p.size * 0.7, 0, Math.PI * 2); ctx.fill();
    } else if (sw.kind === 'star') {
      ctx.beginPath();
      for (let k = 0; k < 5; k++) {
        const a = (k * 4 * Math.PI) / 5;
        ctx.lineTo(Math.cos(a) * p.size * 1.3, Math.sin(a) * p.size * 1.3);
      }
      ctx.closePath(); ctx.fill();
    } else if (sw.kind === 'petal' || sw.kind === 'leaf') {
      ctx.beginPath(); ctx.ellipse(0, 0, p.size * 1.4, p.size * 0.75, 0, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.beginPath(); ctx.arc(0, 0, p.size, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  // Glass sphere rim shading & curved specular highlight
  const glass = ctx.createRadialGradient(-R * 0.25, -R * 0.25, R * 0.2, 0, 0, R);
  glass.addColorStop(0, 'rgba(255,255,255,0.08)');
  glass.addColorStop(0.76, 'rgba(255,255,255,0)');
  glass.addColorStop(1, 'rgba(180,220,255,0.34)');
  ctx.fillStyle = glass;
  ctx.fillRect(-R, -R, R * 2, R * 2);

  ctx.strokeStyle = 'rgba(255,255,255,0.45)';
  ctx.lineWidth = Math.max(4, R * 0.032);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(0, 0, R * 0.88, -Math.PI * 0.82, -Math.PI * 0.45);
  ctx.stroke();

  ctx.restore(); // end sphere clip

  // Outer glass outline
  ctx.strokeStyle = 'rgba(220,240,255,0.5)';
  ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.stroke();

  // Carved Pedestal Base!
  const bwTop = R * 0.72;
  const bwBot = R * 0.92;
  const byTop = R * 0.74;
  const bh = R * 0.42;

  const bgGrad = ctx.createLinearGradient(-bwBot, 0, bwBot, 0);
  bgGrad.addColorStop(0, base.dark);
  bgGrad.addColorStop(0.28, base.top);
  bgGrad.addColorStop(0.65, base.mid);
  bgGrad.addColorStop(1, base.dark);

  // Shadow under base
  ctx.fillStyle = 'rgba(0,0,0,0.42)';
  ctx.beginPath(); ctx.ellipse(0, byTop + bh + 4, bwBot * 1.05, R * 0.08, 0, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = bgGrad;
  ctx.beginPath();
  ctx.moveTo(-bwTop, byTop);
  ctx.lineTo(bwTop, byTop);
  ctx.lineTo(bwBot, byTop + bh);
  ctx.lineTo(-bwBot, byTop + bh);
  ctx.closePath();
  ctx.fill();

  // Decorative brass/porcelain collar rim
  ctx.fillStyle = base.rim;
  ctx.beginPath();
  ctx.roundRect(-bwTop - 6, byTop - 5, (bwTop + 6) * 2, 10, 5);
  ctx.fill();

  // Engraved nameplate plaque
  const pw = R * 1.06;
  const ph = Math.max(22, R * 0.19);
  const py = byTop + bh * 0.28;
  ctx.fillStyle = base.rim;
  ctx.beginPath(); ctx.roundRect(-pw / 2, py, pw, ph, 7); ctx.fill();
  ctx.strokeStyle = base.dark; ctx.lineWidth = 1.6;
  ctx.stroke();

  ctx.fillStyle = '#2b1a0a';
  ctx.font = `700 ${Math.max(11, Math.round(R * 0.092))}px system-ui, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(plaque || 'Blanket Fort', 0, py + ph / 2 + 0.5, pw - 12);

  ctx.restore();
}

function drawStage(ctx, w, h, dt, t) {
  W = w; H = h;
  stepParticles(dt, t);
  ctx.clearRect(0, 0, w, h);
  const g = globeGeom(w, h);
  drawGlobe(ctx, g.cx + shakeOffsetX, g.cy + shakeOffsetY, g.R, t, true);
  fx.draw(ctx, dt);
}

// Thumbnail & Keep/Open
function makeThumb() {
  const c = h('canvas', { width: 220, height: 220 });
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#152036';
  ctx.fillRect(0, 0, 220, 220);
  drawGlobe(ctx, 110, 96, 78, 1.2, false);
  return c.toDataURL('image/webp', 0.86);
}

async function keepGlobe() {
  sfx('camera');
  const res = await keep('snowglobe', {
    id: currentId,
    title: currentTitle || plaque || 'My Snowglobe',
    thumb: makeThumb(),
    data: { skyId, baseId, swirlId, plaque, activePreset, items: items.map(({ id, x, y, s }) => ({ id, x, y, s })) },
  });
  if (res) { currentId = res.id; currentTitle = res.title; }
}

function loadGlobe(item) {
  if (!item?.data) return;
  const d = item.data;
  if (SKY_MAP[d.skyId]) skyId = d.skyId;
  if (BASE_MAP[d.baseId]) baseId = d.baseId;
  if (SWIRL_MAP[d.swirlId]) swirlId = d.swirlId;
  if (typeof d.plaque === 'string') plaque = d.plaque.slice(0, 26);
  activePreset = d.activePreset ?? null;
  if (Array.isArray(d.items)) {
    items = d.items.filter((it) => MINI_MAP[it.id]).map((it) => ({
      uid: nextUid++, id: it.id, x: it.x, y: it.y, s: it.s ?? 1,
    }));
  }
  selectedUid = items[0]?.uid ?? null;
  currentId = item.id ?? null;
  currentTitle = item.title ?? '';
  resetParticles(0.9);
  sfx('open');
  renderTop(); renderSide(); store();
}

async function openSaved() {
  const picked = await openMade('snowglobe');
  if (picked) loadGlobe(picked);
}

function miniPreview(id) {
  const c = h('canvas', { width: 48, height: 48 });
  const ctx = c.getContext('2d');
  ctx.translate(24, 24);
  ctx.scale(0.82, 0.82);
  drawMiniatureSafe(ctx, id, 0);
  return c;
}

// Build DOM
const topBar = h('div', { class: 'top-bar' });
const hintPill = h('div', { class: 'hint-pill' }, 'Drag miniatures inside the glass, or press Shake Globe!');
const view = h('div', { class: 'view' }, topBar, hintPill);
const tabsEl = h('div', { class: 'tabs' });
const wellEl = h('div', { class: 'well' });
const footEl = h('div', { class: 'foot' });
const side = h('aside', { class: 'side' }, tabsEl, wellEl, footEl);
main.append(h('div', { class: 'studio' }, view, side));

function renderTop() {
  const sel = items.find((it) => it.uid === selectedUid);
  topBar.replaceChildren(
    button('Shake Globe!', () => shakeGlobe(1.2), { class: 'btn soft' }),
    button(musicBoxOn ? 'Music Box: On' : 'Music Box', () => {
      musicBoxOn = !musicBoxOn;
      sfx('chime');
      renderTop();
    }, { class: 'btn soft', 'aria-pressed': String(musicBoxOn) }),
    sel && button('Bigger', () => { sel.s = clamp(sel.s + 0.14, 0.6, 1.45); sfx('pop'); store(); }, { class: 'btn soft' }),
    sel && button('Smaller', () => { sel.s = clamp(sel.s - 0.14, 0.6, 1.45); sfx('pop', { rate: 0.85 }); store(); }, { class: 'btn soft' }),
    sel && button('Remove', () => {
      items = items.filter((it) => it.uid !== selectedUid);
      selectedUid = items.at(-1)?.uid ?? null;
      sfx('whoosh', { vol: 0.4 });
      renderTop(); renderSide(); store();
    }, { class: 'btn soft' }),
  );
}

function renderTabs() {
  tabsEl.replaceChildren(
    ...[
      ['minis', '28 Minis'],
      ['globe', 'Sky & Base'],
      ['swirl', 'Snow Swirl'],
      ['presets', '6 Globes'],
    ].map(([id, label]) =>
      button(label, () => { sideTab = id; sfx('tap'); renderTabs(); renderSide(); }, { class: 'btn', 'aria-pressed': String(sideTab === id) })
    )
  );
}

function renderSide() {
  if (sideTab === 'minis') {
    const shown = miniGroup === 'all' ? MINIATURES : MINIATURES.filter((m) => m.group === miniGroup);
    wellEl.replaceChildren(
      h('div', { class: 'sec' },
        h('h3', `Miniatures Inside (${items.length}/16)`),
        h('p', 'Tap a miniature to place it inside the glass, then drag it anywhere!'),
        h('div', { class: 'cat-row' }, MINI_GROUPS.map((g) =>
          h('button', {
            class: 'cat-btn', type: 'button', 'aria-pressed': String(miniGroup === g.id),
            onclick: () => { miniGroup = g.id; sfx('tick'); renderSide(); },
          }, g.name)
        )),
        h('div', { class: 'mini-grid' }, shown.map((m) =>
          h('button', {
            class: 'mini-btn', type: 'button', title: `Add ${m.name}`,
            onclick: () => {
              if (items.length >= 16) return toast('Your snowglobe is cozy and full (16 max)!');
              const it = { uid: nextUid++, id: m.id, x: (Math.random() - 0.5) * 0.72, y: 0.12 + Math.random() * 0.26, s: 0.95 };
              items.push(it);
              selectedUid = it.uid;
              activePreset = null;
              sfx('piece-place');
              renderTop(); renderSide(); store();
            },
          }, miniPreview(m.id), h('span', m.name))
        ))
      )
    );
  } else if (sideTab === 'globe') {
    const inp = h('input', {
      class: 'plaque-input', type: 'text', maxlength: 26, value: plaque,
      placeholder: 'Write a plaque title...',
      oninput: (e) => { plaque = e.target.value; store(); },
    });
    wellEl.replaceChildren(
      h('div', { class: 'sec' },
        h('h3', 'Sky Backdrop'),
        h('div', { class: 'opt-row' }, SKIES.map((s) =>
          button(s.name, () => { skyId = s.id; sfx('chime'); renderSide(); store(); }, { class: 'btn', 'aria-pressed': String(skyId === s.id) })
        ))
      ),
      h('div', { class: 'sec' },
        h('h3', 'Pedestal Base'),
        h('div', { class: 'opt-row' }, BASES.map((b) =>
          button(b.name, () => { baseId = b.id; sfx('tap'); renderSide(); store(); }, { class: 'btn', 'aria-pressed': String(baseId === b.id) })
        ))
      ),
      h('div', { class: 'sec' },
        h('h3', 'Nameplate Plaque'),
        inp
      )
    );
  } else if (sideTab === 'swirl') {
    wellEl.replaceChildren(
      h('div', { class: 'sec' },
        h('h3', 'Swirling Magic Inside'),
        h('p', 'Pick what floats and twirls when you shake the snowglobe!'),
        h('div', { class: 'opt-row' }, SWIRLS.map((sw) =>
          button(sw.name, () => {
            swirlId = sw.id;
            resetParticles(1.0);
            shakeGlobe(0.8);
            renderSide(); store();
          }, { class: 'btn', 'aria-pressed': String(swirlId === sw.id) })
        ))
      )
    );
  } else {
    wellEl.replaceChildren(
      h('div', { class: 'sec' },
        h('h3', '6 Ready-Made Snowglobes'),
        h('p', 'Start from a magical scene, then make it your own!'),
        h('div', { class: 'preset-grid' }, PRESETS.map((pr) =>
          h('button', {
            class: 'preset-btn', type: 'button', 'aria-pressed': String(activePreset === pr.id),
            onclick: () => { loadPreset(pr.id); renderTop(); renderSide(); },
          }, pr.name)
        ))
      )
    );
  }
}

function renderFoot() {
  footEl.replaceChildren(
    button('Keep Snowglobe', keepGlobe, { class: 'btn go' }),
    button('My Globes', openSaved, { class: 'btn soft' }),
    button('Clear', () => {
      items = []; selectedUid = null; activePreset = null;
      sfx('whoosh'); renderTop(); renderSide(); store();
    }, { class: 'btn soft' }),
  );
}

// Mount canvas & pointer interaction
V = stage(view, drawStage);
const cv = V.canvas;
const pt = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };

cv.addEventListener('pointerdown', (e) => {
  const [x, y] = pt(e);
  const g = globeGeom(W, H);
  const nx = (x - g.cx) / g.R;
  const ny = (y - g.cy) / g.R;
  lastPointerX = x; lastPointerY = y;

  // Hit-test topmost miniature
  let hit = null;
  let bestD = 0.24;
  for (let i = items.length - 1; i >= 0; i--) {
    const it = items[i];
    const d = Math.hypot(nx - it.x, ny - it.y);
    if (d < bestD * it.s) { bestD = d; hit = it; }
  }

  if (hit) {
    draggingUid = hit.uid;
    selectedUid = hit.uid;
    sfx('tap');
    renderTop();
  } else {
    dragShake = true;
  }
  cv.setPointerCapture(e.pointerId);
});

cv.addEventListener('pointermove', (e) => {
  const [x, y] = pt(e);
  const g = globeGeom(W, H);
  if (draggingUid != null) {
    const it = items.find((q) => q.uid === draggingUid);
    if (it) {
      let nx = (x - g.cx) / g.R;
      let ny = (y - g.cy) / g.R;
      const dist = Math.hypot(nx, ny);
      if (dist > 0.72) { nx = (nx / dist) * 0.72; ny = (ny / dist) * 0.72; }
      it.x = clamp(nx, -0.72, 0.72);
      it.y = clamp(ny, -0.64, 0.52);
    }
  } else if (dragShake) {
    const move = Math.hypot(x - lastPointerX, y - lastPointerY);
    if (move > 14) {
      shakeGlobe(clamp(move / 70, 0.2, 0.8));
      lastPointerX = x; lastPointerY = y;
    }
  }
});

for (const ev of ['pointerup', 'pointercancel']) {
  cv.addEventListener(ev, () => {
    if (draggingUid != null) { draggingUid = null; store(); }
    dragShake = false;
  });
}

renderTop();
renderTabs();
renderSide();
renderFoot();

const link = /^#open\/(\d+)/.exec(location.hash);
if (link) api(`made/${link[1]}`).then(loadGlobe, oops);
