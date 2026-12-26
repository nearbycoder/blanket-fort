import { h, $, ready, stage, button, save, keep, open as openMade, api, toast, oops, sure, sound, calm, pick, clamp, beforeSleep } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks, picture, stamp } from '/shared/scenery.js';
import { bunny } from '/shared/art.js';
import { FABRICS, FABRIC_GROUPS, FABRIC_MAP, BLOCKS, BLOCK_MAP, THREADS, fabricTile, pointInPoly, polyCentroid } from './data.js';

const me = await ready;
const main = $('#main');
const fx = sparks();
const myBunny = me?.bunny ?? { fluff: '#f5d0dc', ears: 'flop', wears: 'bow' };
const BUNNY_IMG = picture(bunny(myBunny), 300);

// State
const saved = await save.get('draft', null);
let blockId = saved?.blockId && BLOCK_MAP[saved.blockId] ? saved.blockId : 'sawtooth-star';
let fills = Array.isArray(saved?.fills) && saved.fills.length === BLOCK_MAP[blockId].patches.length
  ? saved.fills
  : BLOCK_MAP[blockId].patches.map((p) => p.def);
let borderStyle = saved?.borderStyle ?? 'cosy'; // none | slim | cosy | scallop
let borderFabric = saved?.borderFabric && FABRIC_MAP[saved.borderFabric] ? saved.borderFabric : 'plaid-lumber';
let threadId = saved?.threadId ?? 'cream';
let stitchStyle = saved?.stitchStyle ?? 'dash'; // dash | cross | blanket
let quiltGrid = saved?.quiltGrid ?? 2; // 1 | 2 | 3
let made = saved?.made ?? {};

let viewMode = 'block'; // block | quilt | fort
let sideTab = 'fabrics'; // fabrics | blocks | border
let fabricGroup = 'all';
let activeFabric = 'gingham-rose';
let symmetry = false;
let fairyLights = true;
let warmLamp = true;
let past = [];
let hoverPatch = -1;
let t = 0;
let bunnyHop = 0;
let V = null;
let W = 400, H = 400;
let painting = false;
let lastPainted = -1;

// Debounced autosave
let saveTimer = null;
function store() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(flush, 700);
}
function flush() {
  clearTimeout(saveTimer);
  return save.set('draft', { blockId, fills, borderStyle, borderFabric, threadId, stitchStyle, quiltGrid, made });
}
beforeSleep(flush);
addEventListener('pagehide', flush);

function remember() {
  past.push({ blockId, fills: fills.slice(), borderStyle, borderFabric, threadId, stitchStyle, quiltGrid });
  if (past.length > 40) past.shift();
}
function undo() {
  const p = past.pop();
  if (!p) return toast('Nothing to undo yet.');
  blockId = p.blockId;
  fills = p.fills;
  borderStyle = p.borderStyle;
  borderFabric = p.borderFabric;
  threadId = p.threadId;
  stitchStyle = p.stitchStyle;
  quiltGrid = p.quiltGrid;
  sfx('undo');
  renderSide();
  store();
}

// Pattern cache per context
const patCache = new WeakMap();
function getPattern(ctx, fabId, scale = 1) {
  let map = patCache.get(ctx);
  if (!map) { map = new Map(); patCache.set(ctx, map); }
  const key = `${fabId}@${scale.toFixed(2)}`;
  if (map.has(key)) return map.get(key);
  const pat = ctx.createPattern(fabricTile(fabId), 'repeat');
  if (pat && scale !== 1 && pat.setTransform) {
    const m = new DOMMatrix();
    m.scaleSelf(scale, scale);
    pat.setTransform(m);
  }
  map.set(key, pat);
  return pat;
}

function threadColor() {
  return (THREADS.find((x) => x.id === threadId) ?? THREADS[0]).color;
}

// Draw a single quilt block at (x, y, size)
function drawBlock(ctx, x, y, size, bId = blockId, bFills = fills, opts = {}) {
  const blk = BLOCK_MAP[bId] ?? BLOCKS[0];
  const { showHover = false, stitch = true, patScale = size / 240 } = opts;
  ctx.save();
  ctx.translate(x, y);

  // Soft cotton backing
  ctx.fillStyle = '#fff5e4';
  ctx.fillRect(0, 0, size, size);

  blk.patches.forEach((patch, i) => {
    const fab = bFills[i] ?? patch.def;
    ctx.beginPath();
    patch.pts.forEach(([px, py], idx) => {
      if (idx === 0) ctx.moveTo(px * size, py * size);
      else ctx.lineTo(px * size, py * size);
    });
    ctx.closePath();
    ctx.fillStyle = getPattern(ctx, fab, Math.max(0.35, patScale));
    ctx.fill();

    // Soft puffy cotton batting bevel on each patch
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = Math.max(1, size * 0.008);
    ctx.stroke();

    // Seam shadow
    ctx.strokeStyle = 'rgba(40,16,24,0.24)';
    ctx.lineWidth = Math.max(1, size * 0.005);
    ctx.stroke();

    if (showHover && i === hoverPatch) {
      ctx.fillStyle = 'rgba(255, 240, 170, 0.28)';
      ctx.fill();
      ctx.strokeStyle = '#ffd66b';
      ctx.lineWidth = 3;
      ctx.stroke();
    }
  });

  if (stitch) {
    ctx.strokeStyle = threadColor();
    ctx.lineCap = 'round';
    ctx.lineWidth = Math.max(1.2, size * 0.006);
    if (stitchStyle === 'dash') ctx.setLineDash([Math.max(4, size * 0.025), Math.max(3, size * 0.018)]);
    else if (stitchStyle === 'cross') ctx.setLineDash([Math.max(2, size * 0.012), Math.max(4, size * 0.02)]);
    else ctx.setLineDash([Math.max(6, size * 0.032), Math.max(2, size * 0.014)]);
    blk.patches.forEach((patch) => {
      ctx.beginPath();
      patch.pts.forEach(([px, py], idx) => {
        if (idx === 0) ctx.moveTo(px * size, py * size);
        else ctx.lineTo(px * size, py * size);
      });
      ctx.closePath();
      ctx.stroke();
    });
    ctx.setLineDash([]);
  }
  ctx.restore();
}

// Draw a full framed quilt (1x1, 2x2, or 3x3 with border & stitching)
function drawQuilt(ctx, x, y, size, grid = quiltGrid, opts = {}) {
  const bFrac = borderStyle === 'none' ? 0 : borderStyle === 'slim' ? 0.065 : 0.11;
  const bw = size * bFrac;
  const inner = size - bw * 2;
  const cell = inner / grid;

  ctx.save();
  ctx.translate(x, y);

  // Drop shadow
  ctx.fillStyle = 'rgba(18, 6, 16, 0.36)';
  ctx.beginPath();
  ctx.roundRect(6, 10, size, size, 12);
  ctx.fill();

  // Outer binding / border fabric
  ctx.save();
  if (borderStyle === 'scallop' && bw > 0) {
    ctx.beginPath();
    const n = 10, step = size / n, r = step * 0.52;
    ctx.moveTo(r, 0);
    for (let i = 0; i < n; i++) ctx.arc(i * step + step / 2, 0, r * 0.45, Math.PI, 0, false);
    for (let i = 0; i < n; i++) ctx.arc(size, i * step + step / 2, r * 0.45, -Math.PI / 2, Math.PI / 2, false);
    for (let i = n - 1; i >= 0; i--) ctx.arc(i * step + step / 2, size, r * 0.45, 0, Math.PI, false);
    for (let i = n - 1; i >= 0; i--) ctx.arc(0, i * step + step / 2, r * 0.45, Math.PI / 2, -Math.PI / 2, false);
    ctx.closePath();
    ctx.fillStyle = getPattern(ctx, borderFabric, Math.max(0.45, size / 240));
    ctx.fill();
    ctx.strokeStyle = threadColor();
    ctx.lineWidth = 2.4;
    ctx.setLineDash([6, 4]);
    ctx.stroke();
    ctx.setLineDash([]);
  } else {
    ctx.beginPath();
    ctx.roundRect(0, 0, size, size, 10);
    ctx.fillStyle = bw > 0 ? getPattern(ctx, borderFabric, Math.max(0.45, size / 240)) : '#fff5e4';
    ctx.fill();
    if (bw > 0) {
      ctx.strokeStyle = 'rgba(0,0,0,0.22)';
      ctx.lineWidth = 3;
      ctx.stroke();
    }
  }
  ctx.restore();

  // Inner blocks
  for (let r = 0; r < grid; r++) {
    for (let c = 0; c < grid; c++) {
      drawBlock(ctx, bw + c * cell, bw + r * cell, cell, blockId, fills, {
        showHover: opts.showHover && grid === 1,
        stitch: true,
        patScale: Math.max(0.32, cell / 220),
      });
    }
  }

  // Border decorative stitch
  if (bw > 0) {
    ctx.strokeStyle = threadColor();
    ctx.lineWidth = Math.max(1.8, size * 0.007);
    if (stitchStyle === 'cross') {
      const sp = Math.max(11, size * 0.045);
      const m = bw * 0.5;
      const drawX = (cx, cy) => {
        const d = sp * 0.22;
        ctx.beginPath();
        ctx.moveTo(cx - d, cy - d); ctx.lineTo(cx + d, cy + d);
        ctx.moveTo(cx + d, cy - d); ctx.lineTo(cx - d, cy + d);
        ctx.stroke();
      };
      for (let px = m; px <= size - m; px += sp) { drawX(px, m); drawX(px, size - m); }
      for (let py = m + sp; py < size - m; py += sp) { drawX(m, py); drawX(size - m, py); }
    } else if (stitchStyle === 'blanket') {
      const sp = Math.max(12, size * 0.045);
      ctx.beginPath();
      ctx.rect(bw, bw, inner, inner);
      for (let px = bw; px <= size - bw; px += sp) {
        ctx.moveTo(px, bw); ctx.lineTo(px, bw * 0.45);
        ctx.moveTo(px, size - bw); ctx.lineTo(px, size - bw * 0.45);
      }
      for (let py = bw; py <= size - bw; py += sp) {
        ctx.moveTo(bw, py); ctx.lineTo(bw * 0.45, py);
        ctx.moveTo(size - bw, py); ctx.lineTo(size - bw * 0.45, py);
      }
      ctx.stroke();
    } else {
      ctx.setLineDash([Math.max(6, size * 0.024), Math.max(4, size * 0.016)]);
      ctx.strokeRect(bw * 0.5, bw * 0.5, size - bw, size - bw);
      ctx.strokeRect(bw, bw, inner, inner);
      ctx.setLineDash([]);
    }
  }

  // Soft quilt sheen
  const g = ctx.createLinearGradient(0, 0, size, size);
  g.addColorStop(0, 'rgba(255,255,255,0.12)');
  g.addColorStop(0.5, 'rgba(255,255,255,0)');
  g.addColorStop(1, 'rgba(24,8,20,0.16)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  ctx.restore();
}

// Offscreen rendered quilt image for 3D blanket-fort draping
let quiltTex = null;
function makeQuiltTexture() {
  if (!quiltTex) {
    quiltTex = document.createElement('canvas');
    quiltTex.width = 440; quiltTex.height = 440;
  }
  const c = quiltTex.getContext('2d');
  c.clearRect(0, 0, 440, 440);
  drawQuilt(c, 8, 8, 424, Math.max(2, quiltGrid));
  return quiltTex;
}

// Compute block stage box in screen coords
function blockBox() {
  const padTop = 64, padBot = 46, padSide = 22;
  const availW = Math.max(120, W - padSide * 2);
  const availH = Math.max(120, H - padTop - padBot);
  const size = Math.min(availW, availH, 520);
  const x = (W - size) / 2;
  const y = padTop + (availH - size) / 2;
  const bFrac = borderStyle === 'none' ? 0 : borderStyle === 'slim' ? 0.065 : 0.11;
  const bw = size * bFrac;
  return { x, y, size, ix: x + bw, iy: y + bw, isize: size - bw * 2 };
}

function patchAt(sx, sy) {
  if (viewMode !== 'block') return -1;
  const b = blockBox();
  const u = (sx - b.ix) / b.isize;
  const v = (sy - b.iy) / b.isize;
  if (u < 0 || u > 1 || v < 0 || v > 1) return -1;
  const patches = BLOCK_MAP[blockId].patches;
  for (let i = patches.length - 1; i >= 0; i--) {
    if (pointInPoly(u, v, patches[i].pts)) return i;
  }
  return -1;
}

function paintPatch(idx) {
  if (idx < 0 || idx === lastPainted) return;
  lastPainted = idx;
  const blk = BLOCK_MAP[blockId];
  const targets = [idx];
  if (symmetry) {
    const [cx, cy] = polyCentroid(blk.patches[idx].pts);
    const mirrors = [[1 - cx, cy], [cx, 1 - cy], [1 - cx, 1 - cy]];
    for (const [mx, my] of mirrors) {
      for (let i = 0; i < blk.patches.length; i++) {
        if (!targets.includes(i) && pointInPoly(mx, my, blk.patches[i].pts)) {
          targets.push(i);
          break;
        }
      }
    }
  }
  let changed = false;
  for (const ti of targets) {
    if (fills[ti] !== activeFabric) {
      fills[ti] = activeFabric;
      changed = true;
    }
  }
  if (changed) {
    sfx('stitch', { vol: 0.7, rate: 0.9 + (idx % 5) * 0.06 });
    const b = blockBox();
    const [cx, cy] = polyCentroid(blk.patches[idx].pts);
    if (!calm) fx.burst(b.ix + cx * b.isize, b.iy + cy * b.isize, { shapes: ['star', 'dot'], n: 7 });
    store();
  }
}

// Draw the glowing 3D-style Blanket Fort Tent draped with the user's quilt!
function drawFortScene(ctx, w, hh) {
  const tex = makeQuiltTexture();
  // Twilight bedroom backdrop
  const sky = ctx.createLinearGradient(0, 0, 0, hh);
  sky.addColorStop(0, '#1d1c44');
  sky.addColorStop(0.62, '#34265a');
  sky.addColorStop(1, '#4b2c43');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, hh);

  // Window with moon & stars in background
  const winW = Math.min(130, w * 0.24), winH = winW * 1.15;
  const winX = w * 0.14 - winW / 2, winY = hh * 0.17;
  if (w > 420) {
    ctx.fillStyle = '#15193d';
    ctx.beginPath(); ctx.roundRect(winX, winY, winW, winH, 10); ctx.fill();
    ctx.fillStyle = '#ffe694';
    ctx.beginPath(); ctx.arc(winX + winW * 0.68, winY + winH * 0.32, winW * 0.15, 0, 7); ctx.fill();
    ctx.fillStyle = '#15193d';
    ctx.beginPath(); ctx.arc(winX + winW * 0.74, winY + winH * 0.28, winW * 0.13, 0, 7); ctx.fill();
    ctx.fillStyle = '#fff9d6';
    for (let i = 0; i < 9; i++) {
      const sx = winX + 14 + ((i * 37) % (winW - 28));
      const sy = winY + 14 + ((i * 29) % (winH - 28));
      const tw = calm ? 0.8 : 0.45 + 0.55 * Math.sin(t * 2.5 + i * 1.7);
      ctx.globalAlpha = tw;
      ctx.beginPath(); ctx.arc(sx, sy, 1.8, 0, 7); ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.strokeStyle = '#6c4968'; ctx.lineWidth = 5;
    ctx.strokeRect(winX, winY, winW, winH);
    ctx.beginPath();
    ctx.moveTo(winX + winW / 2, winY); ctx.lineTo(winX + winW / 2, winY + winH);
    ctx.moveTo(winX, winY + winH / 2); ctx.lineTo(winX + winW, winY + winH / 2);
    ctx.stroke();
  }

  // Cosy wooden floor + braided rug
  const floorY = hh * 0.75;
  ctx.fillStyle = '#5c3626';
  ctx.fillRect(0, floorY, w, hh - floorY);
  ctx.strokeStyle = '#47271a'; ctx.lineWidth = 2;
  for (let y = floorY + 14; y < hh; y += 18) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
  }

  // Braided oval rug under fort
  const cx = w * 0.52, fy = hh * 0.80;
  const s = Math.min(w / 540, hh / 480, 1.18);
  ctx.fillStyle = '#9c4e66';
  ctx.beginPath(); ctx.ellipse(cx, fy + 16 * s, 230 * s, 54 * s, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = '#f4c86a'; ctx.lineWidth = 6 * s; ctx.setLineDash([12 * s, 7 * s]);
  ctx.beginPath(); ctx.ellipse(cx, fy + 16 * s, 198 * s, 43 * s, 0, 0, 7); ctx.stroke();
  ctx.setLineDash([]);

  // Fort geometry (3D perspective A-frame tent)
  const fTopX = cx - 44 * s, fTopY = fy - 220 * s;
  const bTopX = cx + 128 * s, bTopY = fy - 196 * s;
  const fLeftX = cx - 196 * s, fLeftY = fy + 26 * s;
  const fRightX = cx + 68 * s, fRightY = fy + 32 * s;
  const bRightX = cx + 218 * s, bRightY = fy - 2 * s;

  // Back ridge pole
  ctx.strokeStyle = '#a86b3e'; ctx.lineWidth = 8 * s; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(fTopX - 18 * s, fTopY - 6 * s); ctx.lineTo(bTopX + 20 * s, bTopY - 4 * s); ctx.stroke();

  // Warm glowing interior of the tent!
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(fTopX, fTopY);
  ctx.lineTo(fLeftX, fLeftY);
  ctx.lineTo(fRightX, fRightY);
  ctx.closePath();
  ctx.clip();

  const glow = ctx.createRadialGradient(cx - 56 * s, fy - 42 * s, 12 * s, cx - 56 * s, fy - 42 * s, 185 * s);
  if (warmLamp) {
    glow.addColorStop(0, '#fff2b8');
    glow.addColorStop(0.45, '#f8b959');
    glow.addColorStop(1, '#612d3f');
  } else {
    glow.addColorStop(0, '#5a4d8a');
    glow.addColorStop(1, '#221c3e');
  }
  ctx.fillStyle = glow;
  ctx.fillRect(fLeftX - 10, fTopY - 10, fRightX - fLeftX + 20, fRightY - fTopY + 30);

  // Cosy pillows inside
  ctx.fillStyle = '#e86882';
  ctx.beginPath(); ctx.roundRect(cx - 142 * s, fy - 28 * s, 68 * s, 44 * s, 16 * s); ctx.fill();
  ctx.fillStyle = '#6dbbe8';
  ctx.beginPath(); ctx.roundRect(cx - 32 * s, fy - 24 * s, 64 * s, 42 * s, 16 * s); ctx.fill();
  ctx.fillStyle = '#ffd97a';
  ctx.beginPath(); ctx.roundRect(cx - 94 * s, fy - 10 * s, 82 * s, 32 * s, 14 * s); ctx.fill();

  // Glowing night-lamp lantern inside
  if (warmLamp) {
    const lx = cx - 104 * s, ly = fy - 44 * s;
    ctx.fillStyle = '#fff9d0';
    ctx.beginPath(); ctx.arc(lx, ly, 16 * s, 0, 7); ctx.fill();
    ctx.fillStyle = '#d9862b';
    ctx.fillRect(lx - 10 * s, ly + 12 * s, 20 * s, 8 * s);
  }

  // Your dust bunny sitting happily inside the fort!
  const hopY = calm ? 0 : -Math.abs(Math.sin(bunnyHop * 7)) * 34 * s * Math.min(1, bunnyHop);
  stamp(ctx, BUNNY_IMG, cx - 50 * s, fy - 34 * s + hopY, 108 * s, {
    rot: calm ? 0 : Math.sin(t * 2) * 0.05,
    sy: 1 + (calm ? 0 : Math.sin(t * 3) * 0.02),
  });
  ctx.restore();

  // Right draped side panel mapped with user's actual Patchwork Quilt!
  // We draw it as vertical strips along the sloped 3D roof quad so the quilt genuinely wraps the tent!
  const strips = 24;
  ctx.save();
  for (let i = 0; i < strips; i++) {
    const u0 = i / strips, u1 = (i + 1) / strips;
    const tx0 = fTopX + (bTopX - fTopX) * u0;
    const ty0 = fTopY + (bTopY - fTopY) * u0;
    const bx0 = fRightX + (bRightX - fRightX) * u0;
    const by0 = fRightY + (bRightY - fRightY) * u0;
    const tx1 = fTopX + (bTopX - fTopX) * u1;
    const ty1 = fTopY + (bTopY - fTopY) * u1;
    const bx1 = fRightX + (bRightX - fRightX) * u1;
    const by1 = fRightY + (bRightY - fRightY) * u1;

    // Gentle fabric drape wave
    const wave = Math.sin(u0 * Math.PI * 5 + (calm ? 0 : t * 0.7)) * 2.5 * s;

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(tx0, ty0);
    ctx.lineTo(tx1, ty1);
    ctx.lineTo(bx1 + wave, by1 + wave * 0.4);
    ctx.lineTo(bx0 + wave, by0 + wave * 0.4);
    ctx.closePath();
    ctx.clip();

    // Affine transform from unit strip to sloped quad
    const m11 = (tx1 - tx0) / (440 / strips);
    const m12 = (ty1 - ty0) / (440 / strips);
    const m21 = (bx0 - tx0) / 440;
    const m22 = (by0 - ty0) / 440;
    ctx.transform(m11, m12, m21, m22, tx0, ty0);
    ctx.drawImage(tex, u0 * 440, 0, 440 / strips + 1.5, 440, 0, 0, 440 / strips + 1.5, 440);
    ctx.restore();
  }

  // Soft fold shading over the draped quilt
  ctx.beginPath();
  ctx.moveTo(fTopX, fTopY);
  ctx.lineTo(bTopX, bTopY);
  ctx.lineTo(bRightX, bRightY);
  ctx.lineTo(fRightX, fRightY);
  ctx.closePath();
  const foldG = ctx.createLinearGradient(fTopX, fTopY, bRightX, bRightY);
  foldG.addColorStop(0, 'rgba(255,244,210,0.14)');
  foldG.addColorStop(0.45, 'rgba(0,0,0,0.06)');
  foldG.addColorStop(0.7, 'rgba(255,240,210,0.08)');
  foldG.addColorStop(1, 'rgba(20,8,28,0.34)');
  ctx.fillStyle = foldG;
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,246,224,0.55)';
  ctx.lineWidth = 2.5 * s;
  ctx.stroke();
  ctx.restore();

  // Left entrance flap (also draped with a slice of your quilt!)
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(fTopX, fTopY);
  ctx.quadraticCurveTo(fLeftX + 16 * s, (fTopY + fLeftY) * 0.5, fLeftX - 10 * s, fLeftY + 2 * s);
  ctx.lineTo(fLeftX + 34 * s, fLeftY - 6 * s);
  ctx.quadraticCurveTo(fLeftX + 42 * s, (fTopY + fLeftY) * 0.56, fTopX, fTopY);
  ctx.closePath();
  ctx.fillStyle = getPattern(ctx, borderFabric, 0.7);
  ctx.fill();
  ctx.strokeStyle = threadColor();
  ctx.lineWidth = 2.2 * s;
  ctx.setLineDash([6 * s, 4 * s]);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();

  // Wooden clothespins holding quilt on the ridge!
  for (const u of [0.12, 0.5, 0.88]) {
    const px = fTopX + (bTopX - fTopX) * u;
    const py = fTopY + (bTopY - fTopY) * u;
    ctx.fillStyle = '#e8b67a';
    ctx.beginPath(); ctx.roundRect(px - 5 * s, py - 14 * s, 10 * s, 20 * s, 3 * s); ctx.fill();
    ctx.fillStyle = '#8a5228';
    ctx.fillRect(px - 5 * s, py - 4 * s, 10 * s, 2.5 * s);
  }

  // Twinkling string of fairy lights draped across the tent entrance & ridge!
  if (fairyLights) {
    const drawStrand = (x1, y1, x2, y2, sag, count) => {
      ctx.strokeStyle = '#3d2846'; ctx.lineWidth = 2 * s;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo((x1 + x2) / 2, (y1 + y2) / 2 + sag, x2, y2);
      ctx.stroke();
      const cols = ['#ffe478', '#ff9ec4', '#8fe8ff', '#a8f2b8'];
      for (let i = 1; i <= count; i++) {
        const u = i / (count + 1);
        const lx = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * ((x1 + x2) / 2) + u * u * x2;
        const ly = (1 - u) * (1 - u) * y1 + 2 * (1 - u) * u * ((y1 + y2) / 2 + sag) + u * u * y2;
        const col = cols[i % cols.length];
        const pulse = calm ? 0.9 : 0.7 + 0.3 * Math.sin(t * 3.4 + i * 1.1);
        ctx.save();
        ctx.globalAlpha = 0.32 * pulse;
        ctx.fillStyle = col;
        ctx.beginPath(); ctx.arc(lx, ly + 4 * s, 14 * s, 0, 7); ctx.fill();
        ctx.globalAlpha = 1;
        ctx.fillStyle = col;
        ctx.beginPath(); ctx.arc(lx, ly + 4 * s, 4.6 * s, 0, 7); ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(lx - 1 * s, ly + 3 * s, 1.8 * s, 0, 7); ctx.fill();
        ctx.restore();
      }
    };
    drawStrand(fTopX, fTopY, bTopX, bTopY, 16 * s, 8);
    drawStrand(fLeftX + 6 * s, fLeftY - 38 * s, fTopX, fTopY, 14 * s, 5);
    drawStrand(fTopX, fTopY, fRightX, fRightY - 26 * s, 14 * s, 5);
  }
}

function draw(ctx, w, hh, dt) {
  W = w; H = hh;
  t += dt;
  bunnyHop = Math.max(0, bunnyHop - dt * 0.9);
  ctx.clearRect(0, 0, w, hh);

  if (viewMode === 'fort') {
    drawFortScene(ctx, w, hh);
  } else {
    // Cosy cutting-mat table grid behind the quilt
    ctx.strokeStyle = 'rgba(255, 240, 220, 0.06)';
    ctx.lineWidth = 1;
    const step = 32;
    ctx.beginPath();
    for (let x = 0; x < w; x += step) { ctx.moveTo(x, 0); ctx.lineTo(x, hh); }
    for (let y = 0; y < hh; y += step) { ctx.moveTo(0, y); ctx.lineTo(w, y); }
    ctx.stroke();

    const b = blockBox();
    drawQuilt(ctx, b.x, b.y, b.size, viewMode === 'block' ? 1 : quiltGrid, { showHover: viewMode === 'block' });
  }
  fx.draw(ctx, dt);
}

// Thumbnail generator (220x190 webp)
function makeThumb() {
  const cv = document.createElement('canvas');
  cv.width = 220; cv.height = 190;
  const c = cv.getContext('2d');
  c.fillStyle = '#4b2b3d';
  c.fillRect(0, 0, 220, 190);
  drawQuilt(c, 26, 11, 168, Math.min(2, quiltGrid));
  return cv.toDataURL('image/webp', 0.88);
}

async function keepQuilt() {
  const r = await keep('quiltblock', {
    data: { blockId, fills, borderStyle, borderFabric, threadId, stitchStyle, quiltGrid },
    thumb: makeThumb(),
    id: made.id ?? null,
    title: made.title || `${BLOCK_MAP[blockId].name} Quilt`,
    shared: !!made.shared,
  });
  if (r) {
    made = r;
    sfx('sparkle');
    store();
  }
}

async function openSaved() {
  const item = await openMade('quiltblock');
  if (!item) return;
  loadData(item);
}

function loadData(item) {
  const d = item?.data;
  if (!d || !BLOCK_MAP[d.blockId]) return;
  remember();
  blockId = d.blockId;
  fills = Array.isArray(d.fills) && d.fills.length === BLOCK_MAP[blockId].patches.length
    ? d.fills.slice()
    : BLOCK_MAP[blockId].patches.map((p) => p.def);
  borderStyle = d.borderStyle ?? 'cosy';
  borderFabric = FABRIC_MAP[d.borderFabric] ? d.borderFabric : 'plaid-lumber';
  threadId = d.threadId ?? 'cream';
  stitchStyle = d.stitchStyle ?? 'dash';
  quiltGrid = d.quiltGrid ?? 2;
  made = item.mine ? { id: item.id, title: item.title, shared: !!item.shared } : {};
  sfx('page');
  renderTop();
  renderSide();
  store();
}

// UI scaffolding
const topBar = h('div', { class: 'top-bar' });
const hintPill = h('div', { class: 'hint-pill' });
const view = h('div', { class: 'view' }, topBar, hintPill);
const tabsEl = h('div', { class: 'tabs' });
const well = h('div', { class: 'well' });
const footEl = h('div', { class: 'foot' });
const side = h('aside', { class: 'side' }, tabsEl, well, footEl);
main.append(h('div', { class: 'studio' }, view, side));

function renderTop() {
  const modeBtn = (id, label) => button(label, () => {
    viewMode = id;
    sfx('page');
    renderTop();
    renderFoot();
  }, { class: 'btn soft', 'aria-pressed': String(viewMode === id) });

  topBar.replaceChildren(
    modeBtn('block', 'Sew Block'),
    modeBtn('quilt', 'Full Quilt'),
    modeBtn('fort', 'Blanket Fort'),
    h('span', { style: 'flex:1' }),
    ...(viewMode === 'block' ? [
      button(symmetry ? '4-Way Mirror: On' : '4-Way Mirror', () => {
        symmetry = !symmetry;
        sfx('click-switch');
        renderTop();
      }, { class: 'btn soft', 'aria-pressed': String(symmetry) }),
    ] : viewMode === 'quilt' ? [
      ...[2, 3].map((n) => button(`${n}×${n}`, () => {
        quiltGrid = n;
        sfx('tick');
        renderTop();
        store();
      }, { class: 'btn soft', 'aria-pressed': String(quiltGrid === n) })),
    ] : [
      button(fairyLights ? 'Fairy Lights: On' : 'Fairy Lights', () => {
        fairyLights = !fairyLights;
        sfx('click-switch');
        renderTop();
      }, { class: 'btn soft', 'aria-pressed': String(fairyLights) }),
      button(warmLamp ? 'Tent Lamp: On' : 'Tent Lamp', () => {
        warmLamp = !warmLamp;
        sfx('click-switch');
        renderTop();
      }, { class: 'btn soft', 'aria-pressed': String(warmLamp) }),
    ]),
  );

  hintPill.textContent = viewMode === 'block'
    ? `${BLOCK_MAP[blockId].name} — tap or drag across patches to sew fabrics`
    : viewMode === 'quilt'
      ? `${quiltGrid}×${quiltGrid} ${BLOCK_MAP[blockId].name} Quilt — change borders in the sewing box`
      : 'Tap your cosy blanket fort to make your dust bunny hop!';
}

function makeSwatchCanvas(fabId, sz = 48) {
  const cv = h('canvas', { width: sz, height: sz });
  const c = cv.getContext('2d');
  c.drawImage(fabricTile(fabId), 0, 0, sz, sz);
  return cv;
}

function makeBlockPreview(blk) {
  const cv = h('canvas', { width: 96, height: 96 });
  const c = cv.getContext('2d');
  drawBlock(c, 0, 0, 96, blk.id, blk.patches.map((p) => p.def), { stitch: false, patScale: 0.48 });
  return cv;
}

function renderSide() {
  tabsEl.replaceChildren(
    ...[['fabrics', 'Fabrics'], ['blocks', '12 Blocks'], ['border', 'Borders']].map(([id, label]) =>
      button(label, () => {
        sideTab = id;
        sfx('tick');
        renderSide();
      }, { 'aria-pressed': String(sideTab === id) })
    )
  );

  if (sideTab === 'fabrics') {
    const f = FABRIC_MAP[activeFabric] ?? FABRICS[0];
    const list = fabricGroup === 'all' ? FABRICS : FABRICS.filter((x) => x.g === fabricGroup);
    well.replaceChildren(
      h('div', { class: 'active-chip' }, makeSwatchCanvas(f.id, 44), h('span', f.name)),
      h('div', { class: 'cat-row' }, FABRIC_GROUPS.map(([gid, label]) =>
        h('button', {
          class: 'cat-btn', type: 'button', 'aria-pressed': String(fabricGroup === gid),
          onclick: () => { fabricGroup = gid; sfx('tick'); renderSide(); },
        }, label)
      )),
      h('div', { class: 'swatches' }, list.map((fab) =>
        h('button', {
          class: 'swatch', type: 'button', title: fab.name, 'aria-label': fab.name,
          'aria-pressed': String(activeFabric === fab.id),
          onclick: () => {
            activeFabric = fab.id;
            sfx('pop', { vol: 0.55 });
            if (viewMode !== 'block') { viewMode = 'block'; renderTop(); }
            renderSide();
          },
        }, makeSwatchCanvas(fab.id, 48))
      ))
    );
  } else if (sideTab === 'blocks') {
    well.replaceChildren(
      h('p', { style: 'margin:0 2px;font-size:.94rem;opacity:.92' }, BLOCK_MAP[blockId].blurb),
      h('div', { class: 'blocks' }, BLOCKS.map((blk) =>
        h('button', {
          class: 'blk-btn', type: 'button', 'aria-pressed': String(blockId === blk.id),
          onclick: () => {
            if (blockId === blk.id) return;
            remember();
            blockId = blk.id;
            fills = blk.patches.map((p) => p.def);
            made = {};
            sfx('shuffle');
            renderTop();
            renderSide();
            store();
          },
        }, makeBlockPreview(blk), blk.name)
      ))
    );
  } else {
    const optBtn = (label, active, fn) => button(label, fn, { 'aria-pressed': String(active) });
    well.replaceChildren(
      h('div', { class: 'sec' },
        h('h3', 'Border Style'),
        h('div', { class: 'opt-row' },
          ...[['none', 'No Border'], ['slim', 'Slim'], ['cosy', 'Cosy Wide'], ['scallop', 'Scalloped']].map(([id, label]) =>
            optBtn(label, borderStyle === id, () => { remember(); borderStyle = id; sfx('stitch'); renderSide(); store(); })
          )
        )
      ),
      h('div', { class: 'sec' },
        h('h3', 'Stitch Style & Thread'),
        h('div', { class: 'opt-row' },
          ...[['dash', 'Running'], ['cross', 'Cross-Stitch'], ['blanket', 'Blanket']].map(([id, label]) =>
            optBtn(label, stitchStyle === id, () => { remember(); stitchStyle = id; sfx('stitch'); renderSide(); store(); })
          )
        ),
        h('div', { class: 'opt-row' },
          THREADS.map((th) =>
            h('button', {
              class: 'btn', type: 'button',
              style: `min-height:38px;padding:4px 10px;font-size:.9rem;background:${th.color};color:${th.id === 'navy' ? '#fff' : '#2d1623'};${threadId === th.id ? 'box-shadow:0 0 0 3px #ffd66b' : ''}`,
              'aria-pressed': String(threadId === th.id),
              onclick: () => { remember(); threadId = th.id; sfx('tick'); renderSide(); store(); },
            }, th.name)
          )
        )
      ),
      h('div', { class: 'sec' },
        h('h3', 'Border Fabric'),
        h('div', { class: 'swatches' }, FABRICS.slice(0, 20).map((fab) =>
          h('button', {
            class: 'swatch', type: 'button', title: fab.name, 'aria-label': `${fab.name} border`,
            'aria-pressed': String(borderFabric === fab.id),
            onclick: () => { remember(); borderFabric = fab.id; if (borderStyle === 'none') borderStyle = 'cosy'; sfx('stitch'); renderSide(); store(); },
          }, makeSwatchCanvas(fab.id, 48))
        ))
      )
    );
  }
}

function renderFoot() {
  footEl.replaceChildren(
    button('Keep Quilt', keepQuilt, { class: 'btn go' }),
    button('My Quilts', openSaved, { class: 'btn soft' }),
    button('Undo', undo, { class: 'btn soft' }),
    button('Shuffle', () => {
      remember();
      // Pick 4 harmonious fabrics for a fresh cheerful remix!
      const pal = [pick(FABRICS).id, pick(FABRICS).id, pick(FABRICS).id, 'solid-cream'];
      const blk = BLOCK_MAP[blockId];
      const map = new Map();
      fills = blk.patches.map((p) => {
        if (!map.has(p.def)) map.set(p.def, pal[map.size % pal.length]);
        return map.get(p.def);
      });
      borderFabric = pal[0];
      sfx('shuffle');
      store();
    }, { class: 'btn soft' }),
    button('Reset', async () => {
      if (await sure('Reset this block?', 'Restore the original classic patchwork colours?', 'Reset it')) {
        remember();
        fills = BLOCK_MAP[blockId].patches.map((p) => p.def);
        sfx('snip');
        store();
      }
    }, { class: 'btn soft' }),
  );
}

// Mount stage & pointer controls
V = stage(view, draw);
const cv = V.canvas;
const pt = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };

cv.addEventListener('pointerdown', (e) => {
  const [x, y] = pt(e);
  if (viewMode === 'fort') {
    bunnyHop = 1;
    sfx('bunny');
    if (!calm) fx.burst(x, y, { shapes: ['star'], n: 12 });
    return;
  }
  if (viewMode === 'quilt') {
    sfx('whoosh', { vol: 0.45 });
    return;
  }
  const idx = patchAt(x, y);
  if (idx >= 0) {
    remember();
    painting = true;
    lastPainted = -1;
    cv.setPointerCapture(e.pointerId);
    paintPatch(idx);
  }
});

cv.addEventListener('pointermove', (e) => {
  const [x, y] = pt(e);
  if (viewMode !== 'block') { hoverPatch = -1; return; }
  const idx = patchAt(x, y);
  hoverPatch = idx;
  if (painting && idx >= 0) paintPatch(idx);
});

for (const ev of ['pointerup', 'pointercancel']) {
  cv.addEventListener(ev, () => { painting = false; lastPainted = -1; });
}

renderTop();
renderSide();
renderFoot();

// Open from backpack link if present
const link = /^#open\/(\d+)/.exec(location.hash);
if (link) api(`made/${link[1]}`).then(loadData, oops);
