import { h, $, ready, stage, button, save, keep, open as openMade, api, toast, oops, sure, sound, calm, pick, clamp, beforeSleep } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { GLASSES, GLASS_MAP, GLASS_GROUPS, glassTile, TEMPLATES, TEMPLATE_MAP } from './data.js';

await ready;
const main = $('#main');
const fx = sparks();

// Offscreen stained-glass working resolution (crisp & super fast flood-fill)
const GW = 340, GH = 420;
const leadCanvas = document.createElement('canvas');
leadCanvas.width = GW; leadCanvas.height = GH;
const leadCtx = leadCanvas.getContext('2d', { willReadFrequently: true });

const glassCanvas = document.createElement('canvas');
glassCanvas.width = GW; glassCanvas.height = GH;
const glassCtx = glassCanvas.getContext('2d');

let labels = new Int32Array(GW * GH);
let regionSeeds = []; // index = regionId -> { x, y, count }

// Restore saved draft
const saved = await save.get('draft', null);
let templateId = saved?.templateId && TEMPLATE_MAP[saved.templateId] ? saved.templateId : 'rose';
let frameShape = saved?.frameShape ?? (TEMPLATE_MAP[templateId]?.frame ?? 'arch'); // arch | circle | square
let customLines = Array.isArray(saved?.customLines) ? saved.customLines : []; // [{x1,y1,x2,y2}] in 0..1
let paintDots = Array.isArray(saved?.paintDots) ? saved.paintDots : null; // [{x,y,glass}] in 0..1
let sunTime = typeof saved?.sunTime === 'number' ? clamp(saved.sunTime, 0, 100) : 34;

let sideTab = 'glass'; // glass | templates | lead
let glassGroup = 'all';
let activeGlass = 'ruby';
let tool = 'paint'; // paint | lead | erase
let past = [];
let currentId = null;
let currentTitle = '';

// Interaction state
let V = null;
let W = 400, H = 400;
let drawingLine = null; // {x1,y1,x2,y2} normalized
let painting = false;
let t = 0;

// Autosave
let saveTimer = null;
function store() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(flush, 700);
}
function flush() {
  clearTimeout(saveTimer);
  return save.set('draft', { templateId, frameShape, customLines, paintDots, sunTime });
}
beforeSleep(flush);
addEventListener('pagehide', flush);

function remember() {
  past.push({
    templateId,
    frameShape,
    customLines: customLines.map((l) => ({ ...l })),
    paintDots: (paintDots ?? []).map((p) => ({ ...p })),
  });
  if (past.length > 35) past.shift();
}
function undo() {
  const p = past.pop();
  if (!p) return toast('Nothing to undo yet.');
  templateId = p.templateId;
  frameShape = p.frameShape;
  customLines = p.customLines;
  paintDots = p.paintDots;
  rebuildRegions();
  renderGlassBuffer();
  sfx('undo');
  renderSide();
  store();
}

// Frame clip path in any target (x, y, w, h)
function traceFrame(ctx, x, y, w, h, shape = frameShape) {
  ctx.beginPath();
  if (shape === 'circle') {
    const r = Math.min(w, h) * 0.48;
    ctx.arc(x + w * 0.5, y + h * 0.5, r, 0, Math.PI * 2);
  } else if (shape === 'square') {
    const pad = 8;
    ctx.roundRect(x + pad, y + pad, w - pad * 2, h - pad * 2, 12);
  } else {
    // Gothic / Romanesque arch
    const pad = 8;
    const r = (w - pad * 2) / 2;
    const cx = x + w / 2;
    const archY = y + pad + r;
    ctx.moveTo(x + pad, y + h - pad);
    ctx.lineTo(x + pad, archY);
    ctx.arc(cx, archY, r, Math.PI, 0);
    ctx.lineTo(x + w - pad, y + h - pad);
    ctx.closePath();
  }
}

// Rebuild lead mask and connected glass pane labels
function rebuildRegions() {
  leadCtx.clearRect(0, 0, GW, GH);
  // Fill outside frame as solid wall (alpha = 255)
  leadCtx.fillStyle = '#000';
  leadCtx.fillRect(0, 0, GW, GH);
  leadCtx.save();
  traceFrame(leadCtx, 0, 0, GW, GH);
  leadCtx.globalCompositeOperation = 'destination-out';
  leadCtx.fill();
  leadCtx.restore();

  // Stroke frame border + template lead lines + custom lead lines
  leadCtx.save();
  traceFrame(leadCtx, 0, 0, GW, GH);
  leadCtx.clip();
  leadCtx.strokeStyle = '#000';
  leadCtx.lineWidth = 6.5;
  leadCtx.lineCap = 'round';
  leadCtx.lineJoin = 'round';

  const tpl = TEMPLATE_MAP[templateId] ?? TEMPLATES[0];
  tpl.draw(leadCtx, GW, GH);

  for (const seg of customLines) {
    leadCtx.beginPath();
    leadCtx.moveTo(seg.x1 * GW, seg.y1 * GH);
    leadCtx.lineTo(seg.x2 * GW, seg.y2 * GH);
    leadCtx.stroke();
  }
  leadCtx.restore();

  // Crisp outer lead border
  leadCtx.save();
  traceFrame(leadCtx, 0, 0, GW, GH);
  leadCtx.strokeStyle = '#000';
  leadCtx.lineWidth = 8;
  leadCtx.stroke();
  leadCtx.restore();

  // Connected-component labeling of transparent pixels (alpha < 128)
  const data = leadCtx.getImageData(0, 0, GW, GH).data;
  labels.fill(0);
  regionSeeds = [null];
  const stack = new Int32Array(GW * GH);
  let nextId = 1;

  for (let i = 0; i < GW * GH; i++) {
    if (labels[i] !== 0 || data[i * 4 + 3] >= 120) continue;
    const id = nextId++;
    let top = 0;
    stack[top++] = i;
    labels[i] = id;
    let sumX = 0, sumY = 0, count = 0;
    while (top > 0) {
      const idx = stack[--top];
      const x = idx % GW;
      const y = (idx - x) / GW;
      sumX += x; sumY += y; count++;
      if (x > 0 && labels[idx - 1] === 0 && data[(idx - 1) * 4 + 3] < 120) { labels[idx - 1] = id; stack[top++] = idx - 1; }
      if (x + 1 < GW && labels[idx + 1] === 0 && data[(idx + 1) * 4 + 3] < 120) { labels[idx + 1] = id; stack[top++] = idx + 1; }
      if (y > 0 && labels[idx - GW] === 0 && data[(idx - GW) * 4 + 3] < 120) { labels[idx - GW] = id; stack[top++] = idx - GW; }
      if (y + 1 < GH && labels[idx + GW] === 0 && data[(idx + GW) * 4 + 3] < 120) { labels[idx + GW] = id; stack[top++] = idx + GW; }
    }
    regionSeeds.push({ x: (sumX / count) / GW, y: (sumY / count) / GH, count });
  }
}

// Compute glass id per region from paintDots (or template starter palette!)
function regionColors() {
  const tpl = TEMPLATE_MAP[templateId] ?? TEMPLATES[0];
  const map = new Array(regionSeeds.length).fill(null);
  if (paintDots) {
    for (const d of paintDots) {
      const px = clamp(Math.round(d.x * GW), 0, GW - 1);
      const py = clamp(Math.round(d.y * GH), 0, GH - 1);
      const rid = labels[py * GW + px];
      if (rid > 0) map[rid] = d.glass;
    }
  } else {
    // Auto-seed starter jewel colours nicely
    paintDots = [];
    for (let rid = 1; rid < regionSeeds.length; rid++) {
      const s = regionSeeds[rid];
      if (!s || s.count < 16) continue;
      const gl = templateId === 'blank' ? 'frost-clear' : tpl.palette[(rid - 1) % tpl.palette.length];
      map[rid] = gl;
      paintDots.push({ x: s.x, y: s.y, glass: gl });
    }
  }
  return map;
}

// Render the complete stained glass window onto glassCanvas (pixel-accurate tiled glass + metallic lead!)
const tileDataCache = new Map();
function getTilePixels(glassId) {
  if (tileDataCache.has(glassId)) return tileDataCache.get(glassId);
  const c = glassTile(glassId);
  const img = c.getContext('2d').getImageData(0, 0, c.width, c.height);
  tileDataCache.set(glassId, img);
  return img;
}

function renderGlassBuffer() {
  const colors = regionColors();
  const out = glassCtx.createImageData(GW, GH);
  const d = out.data;
  const fallback = getTilePixels('frost-clear');

  for (let y = 0; y < GH; y++) {
    const rowOff = y * GW;
    const ty = y & 63;
    for (let x = 0; x < GW; x++) {
      const idx = rowOff + x;
      const rid = labels[idx];
      const o = idx * 4;
      if (rid === 0) {
        d[o] = 0; d[o + 1] = 0; d[o + 2] = 0; d[o + 3] = 0;
        continue;
      }
      const glId = colors[rid] ?? 'frost-clear';
      const tile = getTilePixels(glId) ?? fallback;
      const ti = (ty * 64 + (x & 63)) * 4;
      d[o] = tile.data[ti];
      d[o + 1] = tile.data[ti + 1];
      d[o + 2] = tile.data[ti + 2];
      d[o + 3] = 242;
    }
  }
  glassCtx.putImageData(out, 0, 0);

  // Draw rich charcoal-pewter lead came lines + subtle metallic highlight on top
  glassCtx.save();
  traceFrame(glassCtx, 0, 0, GW, GH);
  glassCtx.clip();

  const drawLeads = (color, width, offset = 0) => {
    glassCtx.save();
    glassCtx.translate(offset, offset);
    glassCtx.strokeStyle = color;
    glassCtx.lineWidth = width;
    glassCtx.lineCap = 'round';
    glassCtx.lineJoin = 'round';
    const tpl = TEMPLATE_MAP[templateId] ?? TEMPLATES[0];
    tpl.draw(glassCtx, GW, GH);
    for (const seg of customLines) {
      glassCtx.beginPath();
      glassCtx.moveTo(seg.x1 * GW, seg.y1 * GH);
      glassCtx.lineTo(seg.x2 * GW, seg.y2 * GH);
      glassCtx.stroke();
    }
    glassCtx.restore();
  };
  drawLeads('#1b1d2b', 6.5, 0);
  drawLeads('rgba(195,208,235,0.22)', 1.5, -1);
  glassCtx.restore();

  // Outer frame lead
  glassCtx.save();
  traceFrame(glassCtx, 0, 0, GW, GH);
  glassCtx.strokeStyle = '#181a28';
  glassCtx.lineWidth = 8.5;
  glassCtx.stroke();
  glassCtx.strokeStyle = 'rgba(205,220,255,0.28)';
  glassCtx.lineWidth = 1.6;
  glassCtx.stroke();
  glassCtx.restore();
}

// Compute sky & sunlight properties from sunTime (0..100)
function sunAtmosphere(val) {
  // 0: Dawn, 33: Noon, 68: Sunset, 100: Moonlight
  if (val < 33) {
    const u = val / 33;
    return {
      label: u < 0.5 ? 'Dawn' : 'Morning',
      skyTop: lerpHex('#4e4785', '#3489e6', u),
      skyBot: lerpHex('#ff9e75', '#a8e4ff', u),
      beamAlpha: 0.36 + u * 0.24,
      beamSkew: -0.75 + u * 0.55,
      beamScaleY: 0.56 - u * 0.14,
      tint: lerpHex('#ffd2a6', '#fffef0', u),
      stars: Math.max(0, 0.45 - u * 0.9),
      orbX: 0.22 + u * 0.24,
      orbY: 0.44 - u * 0.26,
      isMoon: false,
    };
  }
  if (val < 70) {
    const u = (val - 33) / 37;
    return {
      label: u < 0.4 ? 'Noon' : 'Sunset',
      skyTop: lerpHex('#3489e6', '#5c2d73', u),
      skyBot: lerpHex('#a8e4ff', '#ff7b47', u),
      beamAlpha: 0.60 - u * 0.08,
      beamSkew: -0.20 + u * 0.98,
      beamScaleY: 0.42 + u * 0.16,
      tint: lerpHex('#fffef0', '#ffaa66', u),
      stars: Math.max(0, (u - 0.65) * 1.4),
      orbX: 0.46 + u * 0.32,
      orbY: 0.18 + u * 0.26,
      isMoon: false,
    };
  }
  const u = (val - 70) / 30;
  return {
    label: u < 0.45 ? 'Twilight' : 'Moonlight',
    skyTop: lerpHex('#5c2d73', '#0e1330', u),
    skyBot: lerpHex('#ff7b47', '#232e63', u),
    beamAlpha: 0.50 - u * 0.16,
    beamSkew: 0.78 - u * 0.42,
    beamScaleY: 0.58 - u * 0.08,
    tint: lerpHex('#ffaa66', '#9ec4ff', u),
    stars: 0.45 + u * 0.55,
    orbX: 0.78 - u * 0.18,
    orbY: 0.28 - u * 0.08,
    isMoon: true,
  };
}

function lerpHex(a, b, u) {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  const r = Math.round(((pa >> 16) & 255) * (1 - u) + ((pb >> 16) & 255) * u);
  const g = Math.round(((pa >> 8) & 255) * (1 - u) + ((pb >> 8) & 255) * u);
  const bl = Math.round((pa & 255) * (1 - u) + (pb & 255) * u);
  return `rgb(${r},${g},${bl})`;
}

// Compute window rect inside the studio stage
function winRect(w, h) {
  const maxH = h * 0.68;
  const maxW = w * 0.84;
  let rw = Math.min(maxW, maxH * (GW / GH));
  let rh = rw * (GH / GW);
  if (rh > maxH) { rh = maxH; rw = rh * (GW / GH); }
  return { x: (w - rw) * 0.5, y: Math.max(58, h * 0.09), w: rw, h: rh };
}

function drawStage(ctx, w, h, dt) {
  W = w; H = h;
  if (!calm) t += dt;

  const atm = sunAtmosphere(sunTime);
  const rect = winRect(w, h);
  const floorY = rect.y + rect.h + 14;

  // Cosy cathedral stone wall
  const wallGrad = ctx.createLinearGradient(0, 0, 0, floorY);
  wallGrad.addColorStop(0, '#252738');
  wallGrad.addColorStop(1, '#191b29');
  ctx.fillStyle = wallGrad;
  ctx.fillRect(0, 0, w, floorY);

  // Subtle stone masonry lines
  ctx.strokeStyle = 'rgba(255,255,255,0.045)';
  ctx.lineWidth = 1;
  for (let y = 24; y < floorY; y += 34) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    const off = (Math.floor(y / 34) % 2) * 38;
    for (let x = off; x < w; x += 76) {
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 34); ctx.stroke();
    }
  }

  // Stone floor below the window
  const floorGrad = ctx.createLinearGradient(0, floorY, 0, h);
  floorGrad.addColorStop(0, '#2a2b3b');
  floorGrad.addColorStop(1, '#151621');
  ctx.fillStyle = floorGrad;
  ctx.fillRect(0, floorY, w, h - floorY);

  // Stone floor tiles perspective lines
  ctx.strokeStyle = 'rgba(255,255,255,0.06)';
  for (let i = -5; i <= 5; i++) {
    ctx.beginPath();
    ctx.moveTo(w * 0.5 + i * 56, floorY);
    ctx.lineTo(w * 0.5 + i * 140, h);
    ctx.stroke();
  }
  ctx.fillStyle = '#3b3e54';
  ctx.fillRect(0, floorY - 6, w, 10);

  // --- PROJECTED COLOURED STAINED-GLASS LIGHT ON THE STONE FLOOR! ---
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, floorY + 2, w, h - floorY);
  ctx.clip();

  // Skewed stained-glass projection onto the stone floor
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.globalAlpha = atm.beamAlpha;
  ctx.filter = 'blur(5px)';
  ctx.translate(rect.x + rect.w * 0.5, floorY + 6);
  ctx.transform(1.12, 0, atm.beamSkew, atm.beamScaleY, 0, 0);
  ctx.drawImage(glassCanvas, -rect.w * 0.5, 0, rect.w, rect.h);
  ctx.restore();

  // Soft extra rainbow glow halo on floor
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.globalAlpha = atm.beamAlpha * 0.45;
  ctx.filter = 'blur(16px)';
  ctx.translate(rect.x + rect.w * 0.5, floorY + 12);
  ctx.transform(1.26, 0, atm.beamSkew * 1.15, atm.beamScaleY * 1.12, 0, 0);
  ctx.drawImage(glassCanvas, -rect.w * 0.5, 0, rect.w, rect.h);
  ctx.restore();
  ctx.restore();

  // --- VOLUMETRIC LIGHT SHAFTS THROUGH THE AIR ---
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const shaftShift = atm.beamSkew * rect.h * 0.48;
  const shaftGrad = ctx.createLinearGradient(rect.x + rect.w * 0.5, rect.y + rect.h * 0.2, rect.x + rect.w * 0.5 + shaftShift, h);
  shaftGrad.addColorStop(0, atm.isMoon ? 'rgba(165,205,255,0.16)' : 'rgba(255,235,175,0.18)');
  shaftGrad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = shaftGrad;
  ctx.beginPath();
  ctx.moveTo(rect.x + 12, rect.y + rect.h * 0.3);
  ctx.lineTo(rect.x + rect.w - 12, rect.y + rect.h * 0.3);
  ctx.lineTo(rect.x + rect.w + shaftShift + 44, h);
  ctx.lineTo(rect.x + shaftShift - 44, h);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // --- OUTSIDE SKY BACKLIT BEHIND THE WINDOW ---
  ctx.save();
  traceFrame(ctx, rect.x, rect.y, rect.w, rect.h);
  ctx.clip();
  const sky = ctx.createLinearGradient(0, rect.y, 0, rect.y + rect.h);
  sky.addColorStop(0, atm.skyTop);
  sky.addColorStop(1, atm.skyBot);
  ctx.fillStyle = sky;
  ctx.fillRect(rect.x, rect.y, rect.w, rect.h);

  // Stars at dusk/moonlight
  if (atm.stars > 0.05) {
    ctx.fillStyle = `rgba(255,250,220,${atm.stars.toFixed(2)})`;
    for (let i = 0; i < 24; i++) {
      const sx = rect.x + ((i * 53 + 17) % 100) / 100 * rect.w;
      const sy = rect.y + ((i * 37 + 11) % 75) / 100 * rect.h;
      const pulse = calm ? 1 : 0.7 + 0.3 * Math.sin(t * 2.5 + i);
      ctx.beginPath();
      ctx.arc(sx, sy, 1.5 * pulse, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Sun or glowing Moon behind the stained glass
  const ox = rect.x + atm.orbX * rect.w;
  const oy = rect.y + atm.orbY * rect.h;
  const og = ctx.createRadialGradient(ox, oy, 4, ox, oy, rect.w * 0.42);
  og.addColorStop(0, atm.isMoon ? 'rgba(235,245,255,0.9)' : 'rgba(255,250,210,0.95)');
  og.addColorStop(0.4, atm.isMoon ? 'rgba(155,195,255,0.35)' : 'rgba(255,215,120,0.4)');
  og.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = og;
  ctx.fillRect(rect.x, rect.y, rect.w, rect.h);

  // Draw the glowing stained glass panes on top of the sky!
  ctx.globalAlpha = 0.88;
  ctx.drawImage(glassCanvas, rect.x, rect.y, rect.w, rect.h);
  ctx.globalAlpha = 1;

  // Gentle backlit radiance bloom
  ctx.globalCompositeOperation = 'soft-light';
  ctx.fillStyle = atm.tint;
  ctx.fillRect(rect.x, rect.y, rect.w, rect.h);
  ctx.restore();

  // Stone window arch sill & trim
  ctx.save();
  traceFrame(ctx, rect.x - 4, rect.y - 4, rect.w + 8, rect.h + 8);
  ctx.strokeStyle = '#474b66';
  ctx.lineWidth = 10;
  ctx.stroke();
  ctx.strokeStyle = '#1b1d2b';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();

  // Live preview of custom lead line being drawn
  if (drawingLine) {
    ctx.save();
    traceFrame(ctx, rect.x, rect.y, rect.w, rect.h);
    ctx.clip();
    ctx.strokeStyle = '#ffd56b';
    ctx.lineWidth = 4;
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.moveTo(rect.x + drawingLine.x1 * rect.w, rect.y + drawingLine.y1 * rect.h);
    ctx.lineTo(rect.x + drawingLine.x2 * rect.w, rect.y + drawingLine.y2 * rect.h);
    ctx.stroke();
    ctx.restore();
  }

  fx.draw(ctx, dt);
}

// Painting / Lead-line pointer handlers
function toNorm(x, y) {
  const rect = winRect(W, H);
  return {
    nx: (x - rect.x) / rect.w,
    ny: (y - rect.y) / rect.h,
    inside: x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h,
  };
}

function paintAt(nx, ny, stageX, stageY) {
  const px = clamp(Math.round(nx * GW), 0, GW - 1);
  const py = clamp(Math.round(ny * GH), 0, GH - 1);
  const rid = labels[py * GW + px];
  if (rid <= 0) return false;

  const targetGlass = tool === 'erase' ? 'frost-clear' : activeGlass;
  // Remove older dots inside this same region so paintDots stays compact
  paintDots = (paintDots ?? []).filter((d) => {
    const dx = clamp(Math.round(d.x * GW), 0, GW - 1);
    const dy = clamp(Math.round(d.y * GH), 0, GH - 1);
    return labels[dy * GW + dx] !== rid;
  });
  paintDots.push({ x: nx, y: ny, glass: targetGlass });
  renderGlassBuffer();
  sfx('chime', { vol: 0.35, rate: 0.9 + (rid % 7) * 0.08 });
  if (!calm) fx.burst(stageX, stageY, { shapes: ['star'], n: 5 });
  store();
  return true;
}

// Thumbnail & Keep/Open
function makeThumb() {
  const c = h('canvas', { width: 220, height: 220 });
  const ctx = c.getContext('2d');
  const atm = sunAtmosphere(sunTime);
  const g = ctx.createLinearGradient(0, 0, 0, 220);
  g.addColorStop(0, atm.skyTop);
  g.addColorStop(1, atm.skyBot);
  ctx.fillStyle = '#181a2c';
  ctx.fillRect(0, 0, 220, 220);
  const rw = 166, rh = 205, rx = 27, ry = 8;
  ctx.save();
  traceFrame(ctx, rx, ry, rw, rh);
  ctx.clip();
  ctx.fillStyle = g;
  ctx.fillRect(rx, ry, rw, rh);
  ctx.drawImage(glassCanvas, rx, ry, rw, rh);
  ctx.restore();
  return c.toDataURL('image/webp', 0.85);
}

async function keepWindow() {
  const tpl = TEMPLATE_MAP[templateId];
  const res = await keep('glasspane', {
    id: currentId,
    title: currentTitle || `${tpl?.name ?? 'Stained Glass'} Window`,
    thumb: makeThumb(),
    data: { templateId, frameShape, customLines, paintDots, sunTime },
  });
  if (res) {
    currentId = res.id;
    currentTitle = res.title;
  }
}

function loadWindow(item) {
  if (!item?.data) return;
  const d = item.data;
  if (d.templateId && TEMPLATE_MAP[d.templateId]) templateId = d.templateId;
  frameShape = d.frameShape ?? 'arch';
  customLines = Array.isArray(d.customLines) ? d.customLines : [];
  paintDots = Array.isArray(d.paintDots) ? d.paintDots : null;
  if (typeof d.sunTime === 'number') sunTime = clamp(d.sunTime, 0, 100);
  currentId = item.id ?? null;
  currentTitle = item.title ?? '';
  rebuildRegions();
  renderGlassBuffer();
  syncSunUI();
  renderTop();
  renderSide();
  sfx('open');
  store();
}

async function openSaved() {
  const picked = await openMade('glasspane');
  if (picked) loadWindow(picked);
}

// Mini template preview thumbnail
function templateThumb(tpl) {
  const c = h('canvas', { width: 54, height: 66 });
  const g = c.getContext('2d');
  g.save();
  traceFrame(g, 2, 2, 50, 62, tpl.frame);
  g.fillStyle = '#36416b';
  g.fill();
  g.clip();
  g.strokeStyle = '#ffd56b';
  g.lineWidth = 1.6;
  tpl.draw(g, 54, 66);
  g.restore();
  g.save();
  traceFrame(g, 2, 2, 50, 62, tpl.frame);
  g.strokeStyle = '#fff9';
  g.lineWidth = 1.8;
  g.stroke();
  g.restore();
  return c;
}

function glassSwatch(gl, sz = 44) {
  const c = h('canvas', { width: sz, height: sz });
  c.getContext('2d').drawImage(glassTile(gl.id), 0, 0, sz, sz);
  return c;
}

// Build DOM
const topBar = h('div', { class: 'top-bar' });
const sunRange = h('input', { type: 'range', min: 0, max: 100, value: sunTime, 'aria-label': 'Sun and Moon time of day' });
const sunLabel = h('span', { class: 'sun-label' }, sunAtmosphere(sunTime).label);
const sunDock = h('div', { class: 'sun-dock' },
  h('label', 'Sun / Moon'),
  sunRange,
  sunLabel
);
sunRange.addEventListener('input', () => {
  sunTime = Number(sunRange.value);
  sunLabel.textContent = sunAtmosphere(sunTime).label;
  store();
});
function syncSunUI() {
  sunRange.value = String(sunTime);
  sunLabel.textContent = sunAtmosphere(sunTime).label;
}

const view = h('div', { class: 'view' }, topBar, sunDock);
const tabsEl = h('div', { class: 'tabs' });
const wellEl = h('div', { class: 'well' });
const footEl = h('div', { class: 'foot' });
const side = h('aside', { class: 'side' }, tabsEl, wellEl, footEl);
main.append(h('div', { class: 'studio' }, view, side));

function renderTop() {
  topBar.replaceChildren(
    button('Paint Glass', () => { tool = 'paint'; sfx('tap'); renderTop(); }, { class: 'btn soft', 'aria-pressed': String(tool === 'paint') }),
    button('Draw Lead Line', () => { tool = 'lead'; sfx('tap'); renderTop(); toast('Drag across the window to add a dark lead line!'); }, { class: 'btn soft', 'aria-pressed': String(tool === 'lead') }),
    button('Clear Pane', () => { tool = 'erase'; sfx('tap'); renderTop(); }, { class: 'btn soft', 'aria-pressed': String(tool === 'erase') }),
  );
}

function renderTabs() {
  tabsEl.replaceChildren(
    ...[
      ['glass', '30 Glasses'],
      ['templates', '18 Patterns'],
      ['lead', 'Frame & Lead'],
    ].map(([id, label]) =>
      button(label, () => { sideTab = id; sfx('tap'); renderTabs(); renderSide(); }, { class: 'btn', 'aria-pressed': String(sideTab === id) })
    )
  );
}

function renderSide() {
  if (sideTab === 'glass') {
    const cur = GLASS_MAP[activeGlass] ?? GLASSES[0];
    const shown = glassGroup === 'all' ? GLASSES : GLASSES.filter((g) => g.group === glassGroup);
    wellEl.replaceChildren(
      h('div', { class: 'active-chip' },
        glassSwatch(cur, 36),
        h('div', h('div', cur.name), h('small', { style: 'opacity:.8' }, 'Tap or drag panes to colour them'))
      ),
      h('div', { class: 'sec' },
        h('h3', 'Jewel-Toned Glass'),
        h('div', { class: 'cat-row' }, GLASS_GROUPS.map((g) =>
          h('button', {
            class: 'cat-btn', type: 'button', 'aria-pressed': String(glassGroup === g.id),
            onclick: () => { glassGroup = g.id; sfx('tick'); renderSide(); },
          }, g.name)
        )),
        h('div', { class: 'swatches' }, shown.map((gl) =>
          h('button', {
            class: 'swatch', type: 'button', title: gl.name, 'aria-label': gl.name,
            'aria-pressed': String(activeGlass === gl.id),
            onclick: () => { activeGlass = gl.id; tool = 'paint'; sfx('pop'); renderTop(); renderSide(); },
          }, glassSwatch(gl, 48))
        ))
      )
    );
  } else if (sideTab === 'templates') {
    wellEl.replaceChildren(
      h('div', { class: 'sec' },
        h('h3', '18 Stained Glass Designs + Blank'),
        h('p', 'Pick a pattern or choose Blank to draw your very own lead lines!'),
        h('div', { class: 'tpl-grid' }, TEMPLATES.map((tpl) =>
          h('button', {
            class: 'tpl-btn', type: 'button', 'aria-pressed': String(templateId === tpl.id),
            onclick: () => {
              remember();
              templateId = tpl.id;
              frameShape = tpl.frame;
              customLines = [];
              paintDots = null;
              if (tpl.id === 'blank') tool = 'lead';
              rebuildRegions();
              renderGlassBuffer();
              sfx('magic', { vol: 0.45 });
              renderTop();
              renderSide();
              store();
            },
          }, templateThumb(tpl), h('span', tpl.name))
        ))
      )
    );
  } else {
    wellEl.replaceChildren(
      h('div', { class: 'sec' },
        h('h3', 'Window Frame Shape'),
        h('div', { class: 'opt-row' },
          [['arch', 'Gothic Arch'], ['circle', 'Round Rose'], ['square', 'Square Panel']].map(([id, label]) =>
            button(label, () => {
              remember();
              frameShape = id;
              rebuildRegions();
              renderGlassBuffer();
              sfx('piece-place');
              renderSide();
              store();
            }, { class: 'btn', 'aria-pressed': String(frameShape === id) })
          )
        )
      ),
      h('div', { class: 'sec' },
        h('h3', 'Custom Lead Lines'),
        h('p', `You have drawn ${customLines.length} custom lead line${customLines.length === 1 ? '' : 's'}. Switch to Draw Lead Line and drag across the glass to split any pane!`),
        h('div', { class: 'opt-row' },
          button('Draw Lead Tool', () => { tool = 'lead'; sfx('tap'); renderTop(); }, { class: 'btn', 'aria-pressed': String(tool === 'lead') }),
          button('Remove Last Line', () => {
            if (!customLines.length) return toast('No custom lead lines yet.');
            remember();
            customLines.pop();
            rebuildRegions();
            renderGlassBuffer();
            sfx('undo');
            renderSide();
            store();
          }, { class: 'btn' }),
          button('Clear Custom Lines', () => {
            if (!customLines.length) return toast('No custom lead lines to clear.');
            remember();
            customLines = [];
            rebuildRegions();
            renderGlassBuffer();
            sfx('snip');
            renderSide();
            store();
          }, { class: 'btn' })
        )
      ),
      h('div', { class: 'sec' },
        h('h3', 'Time of Day Presets'),
        h('div', { class: 'opt-row' },
          [['Dawn', 8], ['Noon', 34], ['Sunset', 64], ['Moonlight', 96]].map(([label, val]) =>
            button(label, () => { sunTime = val; syncSunUI(); sfx('twinkle'); store(); }, { class: 'btn' })
          )
        )
      )
    );
  }
}

function renderFoot() {
  footEl.replaceChildren(
    button('Keep Window', keepWindow, { class: 'btn go' }),
    button('My Windows', openSaved, { class: 'btn soft' }),
    button('Undo', undo, { class: 'btn soft' }),
    button('Jewel Remix', () => {
      remember();
      const pal = [pick(GLASSES).id, pick(GLASSES).id, pick(GLASSES).id, pick(GLASSES).id, pick(GLASSES).id];
      paintDots = [];
      for (let rid = 1; rid < regionSeeds.length; rid++) {
        const s = regionSeeds[rid];
        if (!s || s.count < 16) continue;
        paintDots.push({ x: s.x, y: s.y, glass: pal[(rid - 1) % pal.length] });
      }
      renderGlassBuffer();
      sfx('sparkle');
      store();
    }, { class: 'btn soft' }),
    button('Clear All', async () => {
      if (await sure('Clear all glass colours?', 'Every pane will turn to frosted clear glass ready to repaint.', 'Clear glass')) {
        remember();
        paintDots = [];
        for (let rid = 1; rid < regionSeeds.length; rid++) {
          const s = regionSeeds[rid];
          if (!s || s.count < 16) continue;
          paintDots.push({ x: s.x, y: s.y, glass: 'frost-clear' });
        }
        renderGlassBuffer();
        sfx('whoosh');
        store();
      }
    }, { class: 'btn soft' }),
  );
}

// Init buffer & stage
rebuildRegions();
renderGlassBuffer();
V = stage(view, drawStage);
const cv = V.canvas;
const pt = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };

let lastPaintedRegion = -1;
cv.addEventListener('pointerdown', (e) => {
  const [x, y] = pt(e);
  const { nx, ny, inside } = toNorm(x, y);
  if (!inside) return;
  cv.setPointerCapture(e.pointerId);
  if (tool === 'lead') {
    drawingLine = { x1: clamp(nx, 0, 1), y1: clamp(ny, 0, 1), x2: clamp(nx, 0, 1), y2: clamp(ny, 0, 1) };
  } else {
    remember();
    painting = true;
    lastPaintedRegion = -1;
    const rid = labels[clamp(Math.round(ny * GH), 0, GH - 1) * GW + clamp(Math.round(nx * GW), 0, GW - 1)];
    if (rid > 0) {
      lastPaintedRegion = rid;
      paintAt(nx, ny, x, y);
    }
  }
});

cv.addEventListener('pointermove', (e) => {
  const [x, y] = pt(e);
  const { nx, ny, inside } = toNorm(x, y);
  if (drawingLine) {
    drawingLine.x2 = clamp(nx, 0, 1);
    drawingLine.y2 = clamp(ny, 0, 1);
  } else if (painting && inside) {
    const rid = labels[clamp(Math.round(ny * GH), 0, GH - 1) * GW + clamp(Math.round(nx * GW), 0, GW - 1)];
    if (rid > 0 && rid !== lastPaintedRegion) {
      lastPaintedRegion = rid;
      paintAt(nx, ny, x, y);
    }
  }
});

for (const ev of ['pointerup', 'pointercancel']) {
  cv.addEventListener(ev, () => {
    painting = false;
    lastPaintedRegion = -1;
    if (drawingLine) {
      const dist = Math.hypot(drawingLine.x2 - drawingLine.x1, drawingLine.y2 - drawingLine.y1);
      if (dist > 0.04) {
        remember();
        customLines.push({ ...drawingLine });
        rebuildRegions();
        renderGlassBuffer();
        sfx('pencil');
        renderSide();
        store();
      }
      drawingLine = null;
    }
  });
}

renderTop();
renderTabs();
renderSide();
renderFoot();

const link = /^#open\/(\d+)/.exec(location.hash);
if (link) api(`made/${link[1]}`).then(loadWindow, oops);
