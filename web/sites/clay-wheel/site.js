import { h, $, ready, stage, button, save, keep, open as openMade, api, toast, oops, sure, sound, calm, pick, clamp, beforeSleep } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { SLICES, CLAYS, CLAY_MAP, DEFAULT_PROFILE, CHALLENGES, CHALLENGE_MAP, GLAZES, GLAZE_MAP, GLAZE_GROUPS, matchPercent } from './data.js';

await ready;
const main = $('#main');
const fx = sparks();

// Restore saved studio draft
const saved = await save.get('draft', null);
let clayId = saved?.clayId && CLAY_MAP[saved.clayId] ? saved.clayId : 'terracotta';
let radii = Array.isArray(saved?.radii) && saved.radii.length === SLICES ? saved.radii.map((n) => clamp(n, 0.16, 0.94)) : DEFAULT_PROFILE.slice();
let bands = Array.isArray(saved?.bands) && saved.bands.length === SLICES ? saved.bands.slice() : Array(SLICES).fill(null);
let handleMode = saved?.handleMode ?? 'none'; // none | right | both
let hasSpout = !!saved?.hasSpout;
let fired = !!saved?.fired;
let glossy = saved?.glossy ?? true;
let completedChallenges = saved?.completedChallenges ?? {};

let mode = 'shape'; // shape | kiln | glaze
let shapeTool = 'sculpt'; // sculpt | smooth | narrow | wide
let wheelSpin = !calm;
let activeChallenge = null;
let glazeGroup = 'all';
let activeGlaze = 'cobalt';
let brushWidth = 2; // bands radius
let past = [];
let currentId = null;
let currentTitle = '';

// Kiln animation state
let kilnFiring = false;
let kilnProgress = 0;
let kilnSound = null;

// Wheel / canvas state
let V = null;
let W = 400, H = 400;
let spinPhase = 0;
let dragActive = false;
let lastSculptSound = 0;
let lastMatchCelebrated = null;
let droplets = [];
let embers = [];

// Autosave
let saveTimer = null;
function store() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(flush, 700);
}
function flush() {
  clearTimeout(saveTimer);
  return save.set('draft', { clayId, radii, bands, handleMode, hasSpout, fired, glossy, completedChallenges });
}
beforeSleep(flush);
addEventListener('pagehide', flush);

function remember() {
  past.push({ clayId, radii: radii.slice(), bands: bands.slice(), handleMode, hasSpout, fired });
  if (past.length > 35) past.shift();
}
function undo() {
  const p = past.pop();
  if (!p) return toast('Nothing to undo yet.');
  clayId = p.clayId;
  radii = p.radii;
  bands = p.bands;
  handleMode = p.handleMode;
  hasSpout = p.hasSpout;
  fired = p.fired;
  sfx('undo');
  renderSide();
  updateMatchBadge();
  store();
}

// Build layout
const topBar = h('div', { class: 'top-bar' });
const hintPill = h('div', { class: 'hint-pill' }, 'Drag left or right on the spinning clay to shape your pot!');
const view = h('div', { class: 'view' }, topBar, hintPill);
const tabsEl = h('div', { class: 'tabs' });
const wellEl = h('div', { class: 'well' });
const footEl = h('div', { class: 'foot' });
const side = h('aside', { class: 'side' }, tabsEl, wellEl, footEl);
main.append(h('div', { class: 'studio' }, view, side));

// Pottery geometry helper
function potBox(w, h) {
  const potH = Math.min(h * 0.56, w * 0.72, 340);
  const maxR = Math.min(w * 0.34, potH * 0.54, 155);
  const cx = w * 0.5;
  const baseY = h * 0.5 + potH * 0.44;
  return { cx, baseY, potH, maxR };
}

function sliceY(box, i) {
  return box.baseY - (i / (SLICES - 1)) * box.potH;
}

// Draw a glaze swatch thumbnail
function glazeCanvas(glaze, sz = 48) {
  const c = h('canvas', { width: sz, height: sz });
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, sz, sz);
  grad.addColorStop(0, glaze.hi);
  grad.addColorStop(0.5, glaze.base);
  grad.addColorStop(1, glaze.dark);
  g.fillStyle = grad;
  g.fillRect(0, 0, sz, sz);

  if (glaze.pat === 'speckle') {
    g.fillStyle = glaze.accent;
    for (let i = 0; i < 24; i++) {
      const px = ((i * 37 + 11) % 97) / 97 * sz;
      const py = ((i * 53 + 7) % 89) / 89 * sz;
      g.beginPath();
      g.arc(px, py, 1.3 + (i % 3) * 0.5, 0, Math.PI * 2);
      g.fill();
    }
  } else if (glaze.pat === 'stars-tiny' || glaze.pat === 'stars') {
    g.fillStyle = glaze.accent;
    const pts = glaze.pat === 'stars' ? [[0.28, 0.35, 6], [0.72, 0.62, 6], [0.55, 0.25, 4.5]] : [[0.2, 0.25, 3], [0.7, 0.3, 3.5], [0.4, 0.7, 3.5], [0.8, 0.75, 2.5]];
    for (const [rx, ry, r] of pts) drawStar(g, rx * sz, ry * sz, r * (sz / 48));
  } else if (glaze.pat === 'dots') {
    g.fillStyle = glaze.accent;
    for (let r = 0; r < 3; r++) for (let col = 0; col < 3; col++) {
      g.beginPath();
      g.arc((col + 0.5) * sz / 3, (r + 0.5) * sz / 3, sz * 0.085, 0, Math.PI * 2);
      g.fill();
    }
  } else if (glaze.pat === 'waves') {
    g.strokeStyle = glaze.accent;
    g.lineWidth = Math.max(2, sz * 0.06);
    for (let row = 0.3; row <= 0.75; row += 0.35) {
      g.beginPath();
      for (let x = 0; x <= sz; x += 2) {
        const y = row * sz + Math.sin((x / sz) * Math.PI * 4) * sz * 0.08;
        if (x === 0) g.moveTo(x, y); else g.lineTo(x, y);
      }
      g.stroke();
    }
  } else if (glaze.pat === 'zigzag') {
    g.strokeStyle = glaze.accent;
    g.lineWidth = Math.max(2, sz * 0.07);
    g.beginPath();
    for (let i = 0; i <= 6; i++) {
      const x = (i / 6) * sz;
      const y = sz * (i % 2 === 0 ? 0.36 : 0.64);
      if (i === 0) g.moveTo(x, y); else g.lineTo(x, y);
    }
    g.stroke();
  } else if (glaze.pat === 'petals') {
    g.fillStyle = glaze.accent;
    for (let i = 0; i < 4; i++) {
      const px = (i + 0.5) * (sz / 4);
      g.beginPath();
      g.ellipse(px, sz * 0.5, sz * 0.07, sz * 0.2, 0, 0, Math.PI * 2);
      g.fill();
    }
  } else if (glaze.pat === 'stripes') {
    g.fillStyle = glaze.accent;
    for (let i = 0; i < 4; i++) g.fillRect(i * (sz / 4) + sz * 0.05, 0, sz * 0.1, sz);
  } else if (glaze.pat === 'drip') {
    g.fillStyle = glaze.accent;
    g.beginPath();
    g.moveTo(0, 0); g.lineTo(sz, 0); g.lineTo(sz, sz * 0.38);
    g.quadraticCurveTo(sz * 0.78, sz * 0.78, sz * 0.62, sz * 0.42);
    g.quadraticCurveTo(sz * 0.45, sz * 0.82, sz * 0.28, sz * 0.45);
    g.quadraticCurveTo(sz * 0.14, sz * 0.68, 0, sz * 0.36);
    g.closePath();
    g.fill();
  }

  // Ceramic gloss sheen
  g.fillStyle = 'rgba(255,255,255,0.28)';
  g.beginPath();
  g.ellipse(sz * 0.3, sz * 0.24, sz * 0.22, sz * 0.1, -0.45, 0, Math.PI * 2);
  g.fill();
  return c;
}

function drawStar(ctx, x, y, r) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 5 - Math.PI / 2;
    const rad = i % 2 === 0 ? r : r * 0.45;
    if (i === 0) ctx.moveTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad);
    else ctx.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad);
  }
  ctx.closePath();
  ctx.fill();
}

// Mini silhouette preview for challenges
function challengeCanvas(ch) {
  const c = h('canvas', { width: 54, height: 60 });
  const g = c.getContext('2d');
  g.fillStyle = 'rgba(255,236,204,0.88)';
  g.strokeStyle = '#703018';
  g.lineWidth = 1.6;
  const cx = 27, bot = 53, top = 9, maxR = 20;
  g.beginPath();
  for (let i = 0; i < SLICES; i++) {
    const y = bot - (i / (SLICES - 1)) * (bot - top);
    const x = cx + ch.profile[i] * maxR;
    if (i === 0) g.moveTo(x, y); else g.lineTo(x, y);
  }
  for (let i = SLICES - 1; i >= 0; i--) {
    const y = bot - (i / (SLICES - 1)) * (bot - top);
    const x = cx - ch.profile[i] * maxR;
    g.lineTo(x, y);
  }
  g.closePath();
  g.fill();
  g.stroke();
  return c;
}

// Render the 3D-shaded pottery vessel onto any canvas context
function drawPot(ctx, box, opts = {}) {
  const { phase = 0, showGhost = false, isKilnGlow = 0 } = opts;
  const clay = CLAY_MAP[clayId] ?? CLAYS[0];
  const pal = fired ? clay.bisque : clay.raw;
  const { cx, baseY, potH, maxR } = box;

  // Build outline path for clipping & silhouette
  const traceOutline = () => {
    ctx.beginPath();
    for (let i = 0; i < SLICES; i++) {
      const y = sliceY(box, i);
      const x = cx + radii[i] * maxR;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    for (let i = SLICES - 1; i >= 0; i--) {
      const y = sliceY(box, i);
      const x = cx - radii[i] * maxR;
      ctx.lineTo(x, y);
    }
    ctx.closePath();
  };

  // Handles (drawn behind/beside body)
  const drawHandle = (sideDir) => {
    const topI = Math.round(SLICES * 0.74);
    const botI = Math.round(SLICES * 0.28);
    const ty = sliceY(box, topI);
    const by = sliceY(box, botI);
    const tx = cx + sideDir * radii[topI] * maxR * 0.92;
    const bx = cx + sideDir * radii[botI] * maxR * 0.92;
    const reach = maxR * 0.42;
    const handleGlaze = bands[Math.round((topI + botI) / 2)];
    const gl = handleGlaze ? GLAZE_MAP[handleGlaze] : null;
    ctx.save();
    ctx.lineCap = 'round';
    // Outer shadow stroke
    ctx.strokeStyle = gl ? gl.dark : pal[2];
    ctx.lineWidth = Math.max(12, maxR * 0.14);
    ctx.beginPath();
    ctx.moveTo(tx, ty);
    ctx.bezierCurveTo(tx + sideDir * reach, ty - 6, bx + sideDir * reach * 0.92, by + 12, bx, by);
    ctx.stroke();
    // Mid tone
    ctx.strokeStyle = gl ? gl.base : pal[1];
    ctx.lineWidth = Math.max(8, maxR * 0.095);
    ctx.stroke();
    // Specular highlight
    ctx.strokeStyle = gl ? gl.hi : pal[0];
    ctx.lineWidth = Math.max(3, maxR * 0.032);
    ctx.stroke();
    ctx.restore();
  };

  if (handleMode === 'right' || handleMode === 'both') drawHandle(1);
  if (handleMode === 'both') drawHandle(-1);

  // Pouring Spout on left
  if (hasSpout) {
    const spI = Math.round(SLICES * 0.56);
    const sy = sliceY(box, spI);
    const sx = cx - radii[spI] * maxR * 0.88;
    const tipX = sx - maxR * 0.46;
    const tipY = sliceY(box, Math.round(SLICES * 0.84));
    const gl = bands[spI] ? GLAZE_MAP[bands[spI]] : null;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(sx + 8, sy - potH * 0.08);
    ctx.quadraticCurveTo(sx - maxR * 0.26, sy - potH * 0.06, tipX, tipY);
    ctx.lineTo(tipX + 6, tipY + potH * 0.09);
    ctx.quadraticCurveTo(sx - maxR * 0.14, sy + potH * 0.12, sx + 8, sy + potH * 0.1);
    ctx.closePath();
    const sg = ctx.createLinearGradient(tipX, tipY, sx, sy + potH * 0.1);
    sg.addColorStop(0, gl ? gl.hi : pal[0]);
    sg.addColorStop(0.55, gl ? gl.base : pal[1]);
    sg.addColorStop(1, gl ? gl.dark : pal[2]);
    ctx.fillStyle = sg;
    ctx.fill();
    ctx.strokeStyle = 'rgba(40,16,8,0.35)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();
  }

  // Pot shadow on wheel bat
  ctx.save();
  ctx.fillStyle = 'rgba(20,8,4,0.35)';
  ctx.beginPath();
  ctx.ellipse(cx, baseY + 4, radii[0] * maxR * 1.06, Math.max(8, maxR * 0.11), 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Clip to vessel silhouette and render horizontal bands with cylindrical 3D lighting
  ctx.save();
  traceOutline();
  ctx.clip();

  const sliceH = potH / (SLICES - 1) + 1.5;
  for (let i = 0; i < SLICES; i++) {
    const y = sliceY(box, i);
    const r = radii[i] * maxR;
    const gl = bands[i] ? GLAZE_MAP[bands[i]] : null;
    const cHi = gl ? gl.hi : pal[0];
    const cMid = gl ? gl.base : pal[1];
    const cDark = gl ? gl.dark : pal[2];

    const grad = ctx.createLinearGradient(cx - r, y, cx + r, y);
    grad.addColorStop(0, cDark);
    grad.addColorStop(0.24, cMid);
    grad.addColorStop(0.42, cHi);
    grad.addColorStop(0.7, cMid);
    grad.addColorStop(1, cDark);
    ctx.fillStyle = grad;
    ctx.fillRect(cx - r - 2, y - sliceH * 0.65, r * 2 + 4, sliceH * 1.3);

    // Clay speckle if unglazed stoneware/midnight
    if (!gl && clay.speckle) {
      ctx.fillStyle = clay.speckle;
      ctx.globalAlpha = 0.35;
      for (let s = 0; s < 5; s++) {
        const ang = (i * 1.9 + s * 1.25 + phase * 0.7) % (Math.PI * 2);
        const sx = cx + Math.sin(ang) * r * 0.92;
        if (Math.cos(ang) > -0.2) {
          ctx.beginPath();
          ctx.arc(sx, y, 1.3, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    }

    // Glaze pattern details wrapped around the spinning cylinder!
    if (gl && gl.pat !== 'solid') {
      ctx.save();
      const wrapCount = gl.pat === 'dots' || gl.pat === 'petals' || gl.pat === 'stars' ? 9 : gl.pat === 'stripes' ? 12 : 10;
      ctx.fillStyle = gl.accent;
      ctx.strokeStyle = gl.accent;
      if (gl.pat === 'speckle' || gl.pat === 'stars-tiny') {
        for (let k = 0; k < 6; k++) {
          const ang = (i * 2.3 + k * 1.07 + phase) % (Math.PI * 2);
          if (Math.cos(ang) > 0) {
            const px = cx + Math.sin(ang) * r * 0.94;
            ctx.globalAlpha = 0.55 + Math.cos(ang) * 0.4;
            if (gl.pat === 'stars-tiny' && (i + k) % 2 === 0) drawStar(ctx, px, y, 3.2);
            else { ctx.beginPath(); ctx.arc(px, y, 1.7, 0, Math.PI * 2); ctx.fill(); }
          }
        }
      } else if (gl.pat === 'dots') {
        if (i % 2 === 0) {
          for (let k = 0; k < wrapCount; k++) {
            const ang = (k / wrapCount) * Math.PI * 2 + phase + (i % 4) * 0.35;
            if (Math.cos(ang) > 0.05) {
              const px = cx + Math.sin(ang) * r * 0.94;
              ctx.globalAlpha = 0.45 + Math.cos(ang) * 0.5;
              ctx.beginPath();
              ctx.ellipse(px, y, 3.6 * Math.cos(ang), 3.6, 0, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      } else if (gl.pat === 'stars') {
        if (i % 3 === 1) {
          for (let k = 0; k < wrapCount; k++) {
            const ang = (k / wrapCount) * Math.PI * 2 + phase;
            if (Math.cos(ang) > 0.15) {
              const px = cx + Math.sin(ang) * r * 0.92;
              ctx.globalAlpha = 0.5 + Math.cos(ang) * 0.5;
              drawStar(ctx, px, y, 5.2 * (0.5 + 0.5 * Math.cos(ang)));
            }
          }
        }
      } else if (gl.pat === 'petals') {
        if (i % 2 === 1) {
          for (let k = 0; k < wrapCount; k++) {
            const ang = (k / wrapCount) * Math.PI * 2 + phase;
            if (Math.cos(ang) > 0.1) {
              const px = cx + Math.sin(ang) * r * 0.93;
              ctx.globalAlpha = 0.5 + Math.cos(ang) * 0.45;
              ctx.beginPath();
              ctx.ellipse(px, y, 3.2 * Math.cos(ang), 5.2, 0, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      } else if (gl.pat === 'stripes') {
        for (let k = 0; k < wrapCount; k += 2) {
          const ang = (k / wrapCount) * Math.PI * 2 + phase;
          if (Math.cos(ang) > 0.08) {
            const px = cx + Math.sin(ang) * r * 0.95;
            ctx.globalAlpha = 0.35 + Math.cos(ang) * 0.55;
            ctx.fillRect(px - 3.5 * Math.cos(ang), y - sliceH * 0.6, 7 * Math.cos(ang), sliceH * 1.2);
          }
        }
      } else if (gl.pat === 'waves' || gl.pat === 'zigzag') {
        if (i % 2 === 0) {
          ctx.lineWidth = 2.4;
          ctx.globalAlpha = 0.85;
          ctx.beginPath();
          for (let s = -16; s <= 16; s++) {
            const u = s / 16;
            const px = cx + u * r;
            const a = Math.asin(clamp(u, -1, 1)) * 4 + phase * 3;
            const dy = gl.pat === 'waves' ? Math.sin(a) * 3.8 : (Math.abs(((a / Math.PI) % 2 + 2) % 2 - 1) - 0.5) * 7;
            if (s === -16) ctx.moveTo(px, y + dy); else ctx.lineTo(px, y + dy);
          }
          ctx.stroke();
        }
      } else if (gl.pat === 'drip') {
        // Organic glaze drip wave
        ctx.globalAlpha = 0.42;
        for (let k = 0; k < 6; k++) {
          const ang = (k / 6) * Math.PI * 2 + phase;
          if (Math.cos(ang) > 0.1 && (i % 4 === 0 || i % 4 === 1)) {
            const px = cx + Math.sin(ang) * r * 0.92;
            ctx.beginPath();
            ctx.ellipse(px, y + 3, 5 * Math.cos(ang), 6, 0, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      ctx.restore();
    }

    // Subtle throwing rings when unglazed on the wheel
    if (!gl && !fired) {
      ctx.strokeStyle = 'rgba(255,255,255,0.08)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx - r, y + Math.sin(phase * 3 + i) * 0.8);
      ctx.lineTo(cx + r, y - Math.sin(phase * 3 + i) * 0.8);
      ctx.stroke();
    }
  }

  // Vertical soft curved specular highlight (glossy glaze sheen!)
  const hasAnyGlaze = bands.some(Boolean);
  if (glossy && (hasAnyGlaze || !fired)) {
    ctx.beginPath();
    for (let i = 1; i < SLICES - 1; i++) {
      const y = sliceY(box, i);
      const x = cx - radii[i] * maxR * 0.32;
      if (i === 1) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = hasAnyGlaze ? 'rgba(255,255,255,0.34)' : 'rgba(255,248,236,0.16)';
    ctx.lineWidth = Math.max(7, maxR * 0.085);
    ctx.lineCap = 'round';
    ctx.stroke();
  }

  // Kiln incandescent orange glow when firing
  if (isKilnGlow > 0) {
    ctx.fillStyle = `rgba(255,148,42,${(isKilnGlow * 0.55).toFixed(3)})`;
    ctx.fillRect(cx - maxR - 10, baseY - potH - 10, maxR * 2 + 20, potH + 20);
  }
  ctx.restore();

  // Soft outer rim stroke
  ctx.save();
  traceOutline();
  ctx.strokeStyle = 'rgba(42,18,8,0.38)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Top rim ellipse (showing pot interior!)
  const topY = sliceY(box, SLICES - 1);
  const topR = radii[SLICES - 1] * maxR;
  const topGlaze = bands[SLICES - 1] ? GLAZE_MAP[bands[SLICES - 1]] : null;
  ctx.beginPath();
  ctx.ellipse(cx, topY, topR, Math.max(6, topR * 0.19), 0, 0, Math.PI * 2);
  ctx.fillStyle = topGlaze ? topGlaze.hi : clay.rim;
  ctx.fill();
  ctx.strokeStyle = 'rgba(42,18,8,0.4)';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // Inner hollow opening
  ctx.beginPath();
  ctx.ellipse(cx, topY + 1, Math.max(4, topR * 0.78), Math.max(3.5, topR * 0.13), 0, 0, Math.PI * 2);
  ctx.fillStyle = clay.inside;
  ctx.fill();
  ctx.restore();

  // Challenge ghost silhouette overlay
  if (showGhost && activeChallenge) {
    const ch = CHALLENGE_MAP[activeChallenge];
    if (ch) {
      ctx.save();
      ctx.beginPath();
      for (let i = 0; i < SLICES; i++) {
        const y = sliceY(box, i);
        const x = cx + ch.profile[i] * maxR;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      for (let i = SLICES - 1; i >= 0; i--) {
        const y = sliceY(box, i);
        const x = cx - ch.profile[i] * maxR;
        ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.strokeStyle = '#ffd369';
      ctx.lineWidth = 3;
      ctx.setLineDash([8, 6]);
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,211,105,0.08)';
      ctx.fill();
      ctx.restore();
    }
  }
}

function drawStage(ctx, w, h, dt) {
  W = w; H = h;
  const speed = mode === 'kiln' ? 0.3 : (wheelSpin ? (mode === 'shape' ? 3.2 : 1.1) : 0);
  if (!calm || mode === 'shape') spinPhase += dt * speed;

  // Background workshop shelf / warm studio glow
  ctx.clearRect(0, 0, w, h);
  const bg = ctx.createRadialGradient(w * 0.5, h * 0.42, 20, w * 0.5, h * 0.45, Math.max(w, h) * 0.75);
  if (mode === 'kiln') {
    const heat = kilnFiring ? kilnProgress : (fired ? 0.25 : 0.08);
    bg.addColorStop(0, `rgb(${Math.round(115 + heat * 125)}, ${Math.round(62 + heat * 50)}, ${Math.round(42 - heat * 10)})`);
    bg.addColorStop(1, '#26120c');
  } else {
    bg.addColorStop(0, '#724a37');
    bg.addColorStop(1, '#2e1b13');
  }
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Cosy wooden studio table
  const box = potBox(w, h);
  const tableY = box.baseY + 26;
  ctx.fillStyle = '#4f2c1c';
  ctx.fillRect(0, tableY, w, h - tableY);
  ctx.fillStyle = '#73422b';
  ctx.fillRect(0, tableY, w, 10);

  if (mode === 'kiln') {
    // Brick kiln arch framing the pot!
    const archW = Math.min(w * 0.78, 380);
    const archH = box.potH + 90;
    const archX = box.cx - archW / 2;
    const archTop = box.baseY - box.potH - 44;

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(archX, box.baseY + 24);
    ctx.lineTo(archX, archTop + archW * 0.45);
    ctx.arc(box.cx, archTop + archW * 0.45, archW / 2, Math.PI, 0);
    ctx.lineTo(archX + archW, box.baseY + 24);
    ctx.closePath();
    ctx.fillStyle = kilnFiring ? '#3d1409' : '#2b130d';
    ctx.fill();
    ctx.lineWidth = 18;
    ctx.strokeStyle = '#9e4b2c';
    ctx.stroke();
    ctx.lineWidth = 14;
    ctx.setLineDash([22, 5]);
    ctx.strokeStyle = '#ba5d38';
    ctx.stroke();
    ctx.setLineDash([]);

    // Kiln shelf
    ctx.fillStyle = '#6e4e3f';
    ctx.fillRect(archX + 14, box.baseY, archW - 28, 16);

    // Rising kiln embers while firing
    if (kilnFiring) {
      kilnProgress = Math.min(1, kilnProgress + dt * 0.28);
      updateKilnUI();
      if (!calm && Math.random() < 0.65) {
        embers.push({
          x: box.cx + (Math.random() - 0.5) * archW * 0.72,
          y: box.baseY + 8,
          vy: -(60 + Math.random() * 90),
          vx: (Math.random() - 0.5) * 28,
          r: 2 + Math.random() * 3.5,
          life: 1,
        });
      }
      if (kilnProgress >= 1) finishFiring();
    }
    ctx.restore();

    drawPot(ctx, box, { phase: spinPhase, showGhost: false, isKilnGlow: kilnFiring ? Math.sin(kilnProgress * Math.PI) : 0 });

    // Draw embers in front
    for (let i = embers.length - 1; i >= 0; i--) {
      const e = embers[i];
      e.x += e.vx * dt;
      e.y += e.vy * dt;
      e.life -= dt * 0.9;
      if (e.life <= 0) { embers.splice(i, 1); continue; }
      ctx.fillStyle = `rgba(255,${Math.round(180 + e.life * 70)},80,${e.life.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(e.x, e.y, e.r * e.life, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // Pottery wheel splash pan & wooden wheelhead
    const wheelR = Math.min(box.maxR * 1.25, w * 0.42);
    ctx.save();
    // Splash pan
    ctx.fillStyle = '#3b5c6e';
    ctx.beginPath();
    ctx.ellipse(box.cx, box.baseY + 18, wheelR * 1.18, wheelR * 0.25, 0, 0, Math.PI * 2);
    ctx.fill();
    // Wheel pedestal
    ctx.fillStyle = '#73594a';
    ctx.fillRect(box.cx - 16, box.baseY + 18, 32, 34);
    // Spinning wooden bat
    ctx.fillStyle = '#a36b43';
    ctx.beginPath();
    ctx.ellipse(box.cx, box.baseY + 8, wheelR, wheelR * 0.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#d4a170';
    ctx.beginPath();
    ctx.ellipse(box.cx, box.baseY + 4, wheelR * 0.96, wheelR * 0.18, 0, 0, Math.PI * 2);
    ctx.fill();
    // Concentric wheel grooves + spinning spoke mark
    ctx.strokeStyle = 'rgba(110,64,30,0.38)';
    ctx.lineWidth = 1.5;
    for (const f of [0.82, 0.64, 0.45]) {
      ctx.beginPath();
      ctx.ellipse(box.cx, box.baseY + 4, wheelR * f, wheelR * 0.18 * f, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    const mx = box.cx + Math.cos(spinPhase) * wheelR * 0.84;
    const my = box.baseY + 4 + Math.sin(spinPhase) * wheelR * 0.15;
    ctx.fillStyle = '#7a4522';
    ctx.beginPath();
    ctx.arc(mx, my, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    drawPot(ctx, box, { phase: spinPhase, showGhost: mode === 'shape' && !!activeChallenge });

    // Wet clay droplets while shaping
    for (let i = droplets.length - 1; i >= 0; i--) {
      const d = droplets[i];
      d.vy += 260 * dt;
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      d.life -= dt * 1.6;
      if (d.life <= 0) { droplets.splice(i, 1); continue; }
      ctx.fillStyle = `rgba(235,215,195,${(d.life * 0.7).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  fx.draw(ctx, dt);
}

// Sculpting or glazing interaction
function applyPointer(x, y) {
  const box = potBox(W, H);
  const relY = (box.baseY - y) / box.potH;
  if (relY < -0.06 || relY > 1.06) return;
  const centerIdx = clamp(Math.round(relY * (SLICES - 1)), 0, SLICES - 1);

  if (mode === 'shape') {
    const distR = clamp(Math.abs(x - box.cx) / box.maxR, 0.16, 0.94);
    const spread = 3.2;
    for (let i = 0; i < SLICES; i++) {
      const d = (i - centerIdx) / spread;
      const w = Math.exp(-d * d * 0.5);
      if (w < 0.04) continue;
      if (shapeTool === 'sculpt') {
        radii[i] = clamp(radii[i] + (distR - radii[i]) * w * 0.42, 0.16, 0.94);
      } else if (shapeTool === 'narrow') {
        radii[i] = clamp(radii[i] - 0.028 * w, 0.16, 0.94);
      } else if (shapeTool === 'wide') {
        radii[i] = clamp(radii[i] + 0.028 * w, 0.16, 0.94);
      } else if (shapeTool === 'smooth') {
        const prev = radii[Math.max(0, i - 1)];
        const next = radii[Math.min(SLICES - 1, i + 1)];
        radii[i] = radii[i] + ((prev + next) * 0.5 - radii[i]) * w * 0.55;
      }
    }
    if (fired) fired = false;
    const now = performance.now();
    if (now - lastSculptSound > 170) {
      lastSculptSound = now;
      sfx('squish', { vol: 0.38, rate: 0.9 + relY * 0.25 });
    }
    if (!calm && droplets.length < 24 && Math.random() < 0.4) {
      const sideDir = x >= box.cx ? 1 : -1;
      droplets.push({
        x: box.cx + sideDir * radii[centerIdx] * box.maxR,
        y,
        vx: sideDir * (35 + Math.random() * 55),
        vy: -(30 + Math.random() * 50),
        r: 2 + Math.random() * 2,
        life: 0.85,
      });
    }
    updateMatchBadge();
    store();
  } else if (mode === 'glaze') {
    const rAtY = radii[centerIdx] * box.maxR;
    if (Math.abs(x - box.cx) > rAtY + 34) return;
    let changed = false;
    for (let i = Math.max(0, centerIdx - brushWidth); i <= Math.min(SLICES - 1, centerIdx + brushWidth); i++) {
      if (bands[i] !== activeGlaze) {
        bands[i] = activeGlaze;
        changed = true;
      }
    }
    if (changed) {
      const now = performance.now();
      if (now - lastSculptSound > 130) {
        lastSculptSound = now;
        sfx('brush', { vol: 0.5, rate: 0.92 + Math.random() * 0.18 });
      }
      store();
    }
  }
}

// Kiln firing workflow
let kilnTempEl = null, kilnFillEl = null, kilnStatusEl = null;
function startFiring() {
  if (kilnFiring) return;
  kilnFiring = true;
  kilnProgress = 0;
  embers = [];
  kilnSound = sfx('fire', { vol: 0.4 });
  sfx('open');
  renderSide();
}
function updateKilnUI() {
  if (!kilnTempEl) return;
  const temp = Math.round(22 + kilnProgress * 1028);
  kilnTempEl.textContent = `${temp}°C`;
  kilnFillEl.style.width = `${Math.round(kilnProgress * 100)}%`;
  kilnStatusEl.textContent = kilnProgress < 0.35 ? 'Warming up the cosy brick kiln…' : kilnProgress < 0.75 ? 'Glowing cherry-orange inside!' : 'Almost ready to glaze!';
}
function finishFiring() {
  kilnFiring = false;
  fired = true;
  if (kilnSound) { kilnSound.stop(); kilnSound = null; }
  sfx('sparkle');
  sound.good();
  if (!calm) fx.burst(W * 0.5, H * 0.45, { shapes: ['star'], n: 18 });
  toast('Your pottery is fired and warm! Ready for glazes.');
  store();
  renderSide();
  renderTop();
}

// Match badge for challenges
let matchBadgeEl = null;
function updateMatchBadge() {
  if (!activeChallenge) {
    if (matchBadgeEl) matchBadgeEl.hidden = true;
    return;
  }
  const ch = CHALLENGE_MAP[activeChallenge];
  const pct = matchPercent(radii, ch.profile);
  if (matchBadgeEl) {
    matchBadgeEl.hidden = false;
    matchBadgeEl.replaceChildren(`Match: ${ch.name} `, h('b', `${pct}%`));
  }
  if (pct >= 86 && lastMatchCelebrated !== activeChallenge) {
    lastMatchCelebrated = activeChallenge;
    completedChallenges[activeChallenge] = true;
    sound.win();
    if (!calm) fx.burst(W * 0.5, H * 0.42, { shapes: ['star'], n: 24 });
    toast(`Bravo! You sculpted the ${ch.name}!`);
    renderSide();
    store();
  }
}

// Thumbnail generator
function makeThumb() {
  const c = h('canvas', { width: 220, height: 220 });
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(110, 95, 10, 110, 110, 130);
  g.addColorStop(0, '#724a37');
  g.addColorStop(1, '#311e16');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 220, 220);
  drawPot(ctx, { cx: 110, baseY: 192, potH: 152, maxR: 74 }, { phase: 0.6, showGhost: false });
  return c.toDataURL('image/webp', 0.85);
}

async function keepPottery() {
  const clay = CLAY_MAP[clayId]?.name ?? 'Clay';
  const defName = currentTitle || `${clay} ${activeChallenge ? CHALLENGE_MAP[activeChallenge].name : 'Pot'}`;
  const res = await keep('pottery', {
    id: currentId,
    title: defName,
    thumb: makeThumb(),
    data: { clayId, radii, bands, handleMode, hasSpout, fired, glossy },
  });
  if (res) {
    currentId = res.id;
    currentTitle = res.title;
  }
}

function loadPottery(item) {
  if (!item?.data) return;
  const d = item.data;
  if (d.clayId && CLAY_MAP[d.clayId]) clayId = d.clayId;
  if (Array.isArray(d.radii) && d.radii.length === SLICES) radii = d.radii.slice();
  if (Array.isArray(d.bands) && d.bands.length === SLICES) bands = d.bands.slice();
  handleMode = d.handleMode ?? 'none';
  hasSpout = !!d.hasSpout;
  fired = !!d.fired;
  glossy = d.glossy ?? true;
  currentId = item.id ?? null;
  currentTitle = item.title ?? '';
  sfx('open');
  renderTop();
  renderSide();
  store();
}

async function openSaved() {
  const picked = await openMade('pottery');
  if (picked) loadPottery(picked);
}

// UI Renderers
function renderTop() {
  matchBadgeEl = h('div', { class: 'match-badge', hidden: !activeChallenge });
  topBar.replaceChildren(
    button(wheelSpin ? 'Spinning' : 'Paused', () => {
      wheelSpin = !wheelSpin;
      sfx('tick');
      renderTop();
    }, { class: 'btn soft', 'aria-pressed': String(wheelSpin) }),
    button(fired ? 'Fired Bisque' : 'Raw Clay', () => {
      mode = 'kiln';
      sfx('tap');
      renderTabs();
      renderSide();
      updateHint();
    }, { class: 'btn soft' }),
    matchBadgeEl,
  );
  updateMatchBadge();
}

function updateHint() {
  if (mode === 'shape') {
    hintPill.textContent = activeChallenge
      ? `Match the dotted ${CHALLENGE_MAP[activeChallenge].name} outline by dragging the clay!`
      : 'Drag inward or outward on the spinning clay to sculpt your pot!';
  } else if (mode === 'kiln') {
    hintPill.textContent = kilnFiring ? 'Firing in the cosy kiln…' : fired ? 'Nice and toasty! Switch to Glaze to paint.' : 'Press Fire in Kiln to bake your clay!';
  } else {
    hintPill.textContent = 'Drag up and down across the spinning pot to paint glaze bands!';
  }
}

function renderTabs() {
  const tabs = [
    ['shape', '1. Shape'],
    ['kiln', '2. Kiln'],
    ['glaze', '3. Glaze'],
  ];
  tabsEl.replaceChildren(
    ...tabs.map(([id, label]) =>
      button(label, () => {
        if (kilnFiring) return;
        mode = id;
        sfx('tap');
        renderTabs();
        renderSide();
        updateHint();
      }, { class: 'btn', 'aria-pressed': String(mode === id) })
    )
  );
}

function renderSide() {
  if (mode === 'shape') {
    const tools = [
      ['sculpt', 'Pull / Push'],
      ['wide', 'Bell Out'],
      ['narrow', 'Pinch In'],
      ['smooth', 'Smooth'],
    ];
    const doneCount = Object.keys(completedChallenges).length;
    wellEl.replaceChildren(
      h('div', { class: 'sec' },
        h('h3', 'Choose Your Clay'),
        h('div', { class: 'clay-grid' }, CLAYS.map((c) =>
          h('button', {
            class: 'clay-btn', type: 'button', 'aria-pressed': String(clayId === c.id),
            onclick: () => { remember(); clayId = c.id; sfx('squish', { vol: 0.45 }); renderSide(); store(); },
          },
          h('span', { class: 'clay-dot', style: `background:radial-gradient(circle at 35% 35%,${c.raw[0]},${c.raw[1]} 65%,${c.raw[2]})` }),
          c.name)
        ))
      ),
      h('div', { class: 'sec' },
        h('h3', 'Shaping Hands & Extras'),
        h('div', { class: 'opt-row' }, tools.map(([id, label]) =>
          button(label, () => { shapeTool = id; sfx('tick'); renderSide(); }, { class: 'btn', 'aria-pressed': String(shapeTool === id) })
        )),
        h('div', { class: 'opt-row' },
          button(handleMode === 'none' ? 'No Handle' : handleMode === 'right' ? '1 Handle' : '2 Handles', () => {
            remember();
            handleMode = handleMode === 'none' ? 'right' : handleMode === 'right' ? 'both' : 'none';
            sfx('pop');
            renderSide();
            store();
          }, { class: 'btn', 'aria-pressed': String(handleMode !== 'none') }),
          button(hasSpout ? 'Spout: On' : 'Add Spout', () => {
            remember();
            hasSpout = !hasSpout;
            sfx('pop');
            renderSide();
            store();
          }, { class: 'btn', 'aria-pressed': String(hasSpout) }),
        )
      ),
      h('div', { class: 'sec' },
        h('h3', `Silhouette Challenges (${doneCount}/${CHALLENGES.length})`),
        h('p', activeChallenge ? CHALLENGE_MAP[activeChallenge].hint : 'Pick a shape to practice, or sculpt freely!'),
        h('div', { class: 'chal-grid' }, CHALLENGES.map((ch) =>
          h('button', {
            class: 'chal-btn', type: 'button', 'aria-pressed': String(activeChallenge === ch.id),
            onclick: () => {
              activeChallenge = activeChallenge === ch.id ? null : ch.id;
              lastMatchCelebrated = null;
              if (activeChallenge) {
                handleMode = ch.handle;
                hasSpout = ch.spout;
              }
              sfx('tap');
              renderSide();
              updateMatchBadge();
              updateHint();
            },
          },
          challengeCanvas(ch),
          h('span', ch.name),
          completedChallenges[ch.id] && h('span', { class: 'chal-done', title: 'Completed!' }, '★'))
        ))
      )
    );
  } else if (mode === 'kiln') {
    kilnTempEl = h('div', { class: 'kiln-temp' }, kilnFiring ? '500°C' : fired ? '1050°C — Fired!' : '22°C — Room Temp');
    kilnFillEl = h('div', { class: 'kiln-fill', style: `width:${kilnFiring ? Math.round(kilnProgress * 100) : fired ? 100 : 4}%` });
    kilnStatusEl = h('p', kilnFiring ? 'Warming up the cosy brick kiln…' : fired ? 'Your pot is crisp bisque ceramic — ready to paint with glazes!' : 'Bake your sculpted clay in the glowing brick kiln so glazes stick smoothly.');
    wellEl.replaceChildren(
      h('div', { class: 'kiln-card' },
        h('h3', { style: 'margin:0;color:#ffd369;font-size:1.15rem' }, 'Cosy Brick Kiln'),
        kilnTempEl,
        h('div', { class: 'kiln-bar' }, kilnFillEl),
        kilnStatusEl,
        button(kilnFiring ? 'Firing…' : fired ? 'Fire Again' : 'Fire in the Kiln!', startFiring, {
          class: 'btn',
          style: 'background:#f2882c;color:#2b1208;min-height:48px;font-size:1.08rem',
          disabled: kilnFiring,
        }),
        fired && button('Go to Glazes →', () => {
          mode = 'glaze';
          sfx('open');
          renderTabs();
          renderSide();
          updateHint();
        }, { class: 'btn', style: 'background:#ffd369;color:#2b150c' })
      ),
      h('div', { class: 'sec' },
        h('h3', 'Kiln Notes'),
        h('p', 'Real pottery kilns get hotter than lava! First firing turns soft clay into strong bisque. Painting with glaze and firing gives it that shiny glass-like coat.')
      )
    );
  } else {
    const curG = GLAZE_MAP[activeGlaze] ?? GLAZES[0];
    const shown = glazeGroup === 'all' ? GLAZES : GLAZES.filter((g) => g.group === glazeGroup);
    wellEl.replaceChildren(
      h('div', { class: 'active-chip' },
        glazeCanvas(curG, 36),
        h('div', h('div', curG.name), h('small', { style: 'opacity:.8' }, 'Drag on the pot to paint bands'))
      ),
      h('div', { class: 'sec' },
        h('h3', 'Brush & Finish'),
        h('div', { class: 'opt-row' },
          [[0, 'Thin Line'], [2, 'Medium Band'], [5, 'Wide Dip']].map(([bw, label]) =>
            button(label, () => { brushWidth = bw; sfx('tick'); renderSide(); }, { class: 'btn', 'aria-pressed': String(brushWidth === bw) })
          ),
          button('Dip Whole Pot', () => {
            remember();
            bands = Array(SLICES).fill(activeGlaze);
            sfx('fill');
            store();
          }, { class: 'btn' }),
          button(glossy ? 'Glossy Shine: On' : 'Matte Finish', () => {
            glossy = !glossy;
            sfx('tick');
            renderSide();
            store();
          }, { class: 'btn', 'aria-pressed': String(glossy) }),
          button('Clear Glaze', () => {
            remember();
            bands = Array(SLICES).fill(null);
            sfx('splash', { vol: 0.45 });
            store();
          }, { class: 'btn' })
        )
      ),
      h('div', { class: 'sec' },
        h('h3', '24 Glazes & Patterns'),
        h('div', { class: 'cat-row' }, GLAZE_GROUPS.map((g) =>
          h('button', {
            class: 'cat-btn', type: 'button', 'aria-pressed': String(glazeGroup === g.id),
            onclick: () => { glazeGroup = g.id; sfx('tick'); renderSide(); },
          }, g.name)
        )),
        h('div', { class: 'glaze-grid' }, shown.map((gl) =>
          h('button', {
            class: 'glaze-btn', type: 'button', title: gl.name, 'aria-label': gl.name,
            'aria-pressed': String(activeGlaze === gl.id),
            onclick: () => { activeGlaze = gl.id; sfx('pop'); renderSide(); },
          }, glazeCanvas(gl, 54))
        ))
      )
    );
  }
}

function renderFoot() {
  footEl.replaceChildren(
    button('Keep Pottery', keepPottery, { class: 'btn go' }),
    button('My Pots', openSaved, { class: 'btn soft' }),
    button('Undo', undo, { class: 'btn soft' }),
    button('Surprise', () => {
      remember();
      const ch = pick(CHALLENGES);
      radii = ch.profile.map((v) => clamp(v + (Math.random() - 0.5) * 0.08, 0.18, 0.92));
      handleMode = ch.handle;
      hasSpout = ch.spout;
      const g1 = pick(GLAZES).id, g2 = pick(GLAZES).id;
      bands = Array.from({ length: SLICES }, (_, i) => i < 9 ? g1 : i < 19 ? g2 : g1);
      fired = true;
      sfx('shuffle');
      renderSide();
      updateMatchBadge();
      store();
    }, { class: 'btn soft' }),
    button('Fresh Clay', async () => {
      if (await sure('Start a fresh lump of clay?', 'This resets your pot back to a round mound on the wheel.', 'Fresh clay')) {
        remember();
        radii = DEFAULT_PROFILE.slice();
        bands = Array(SLICES).fill(null);
        handleMode = 'none';
        hasSpout = false;
        fired = false;
        currentId = null;
        currentTitle = '';
        sfx('squish');
        renderTop();
        renderSide();
        updateMatchBadge();
        store();
      }
    }, { class: 'btn soft' }),
  );
}

// Mount canvas stage & pointer dragging
V = stage(view, drawStage);
const cv = V.canvas;
const pt = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };

cv.addEventListener('pointerdown', (e) => {
  if (mode === 'kiln') return;
  remember();
  dragActive = true;
  cv.setPointerCapture(e.pointerId);
  const [x, y] = pt(e);
  applyPointer(x, y);
});
cv.addEventListener('pointermove', (e) => {
  if (!dragActive || mode === 'kiln') return;
  const [x, y] = pt(e);
  applyPointer(x, y);
});
for (const ev of ['pointerup', 'pointercancel']) {
  cv.addEventListener(ev, () => { dragActive = false; });
}

renderTop();
renderTabs();
renderSide();
renderFoot();
updateHint();

// Open from backpack link if present
const link = /^#open\/(\d+)/.exec(location.hash);
if (link) api(`made/${link[1]}`).then(loadPottery, oops);
