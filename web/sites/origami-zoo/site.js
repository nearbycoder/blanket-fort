import { h, $, ready, stage, button, save, keep, open as openMade, api, toast, oops, sure, sound, calm, pick, clamp, beforeSleep } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { PAPERS, PAPER_MAP, paperCanvas, ANIMALS, ANIMAL_MAP, EYE_STYLES, ACCESSORIES, DIORAMAS, DIORAMA_MAP } from './data.js';

await ready;
const main = $('#main');
const fx = sparks();

// Autosave timer declared FIRST to prevent any TDZ issues
let saveTimer = null;

// Restore saved draft
const saved = await save.get('draft', null);
let animalId = saved?.animalId && ANIMAL_MAP[saved.animalId] ? saved.animalId : 'crane';
let paperId = saved?.paperId && PAPER_MAP[saved.paperId] ? saved.paperId : 'sakura';
let stepIndex = typeof saved?.stepIndex === 'number' ? clamp(saved.stepIndex, 0, (ANIMAL_MAP[animalId]?.steps.length ?? 4) - 1) : 0;
let eyeStyle = saved?.eyeStyle ?? 'kawaii';
let accessory = saved?.accessory ?? 'none';
let dioramaId = saved?.dioramaId && DIORAMA_MAP[saved.dioramaId] ? saved.dioramaId : 'bamboo';
let mode = saved?.mode === 'diorama' ? 'diorama' : 'fold'; // fold | diorama
let pets = Array.isArray(saved?.pets) ? saved.pets : []; // [{id, animalId, paperId, eyeStyle, accessory, x, y, scale, flip}]

let sideTab = 'animals'; // animals | paper | style | diorama
let currentId = null;
let currentTitle = '';
let past = [];

// Animation & interaction state
let V = null;
let t = 0;
let foldAnim = 1; // 0..1 transition when folding to next step
let foldDir = 1;
let prevPolys = null;
let dragCrease = null; // {x1,y1,x2,y2}
let draggingPet = null;
let activeBounce = 0;
let petBounces = new Map();

function store() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(flush, 650);
}
function flush() {
  clearTimeout(saveTimer);
  return save.set('draft', { animalId, paperId, stepIndex, eyeStyle, accessory, dioramaId, mode, pets });
}
beforeSleep(flush);
addEventListener('pagehide', flush);

function remember() {
  past.push({
    animalId, paperId, stepIndex, eyeStyle, accessory, dioramaId, mode,
    pets: pets.map((p) => ({ ...p })),
  });
  if (past.length > 30) past.shift();
}
function undo() {
  const p = past.pop();
  if (!p) return toast('Nothing to undo yet.');
  animalId = p.animalId; paperId = p.paperId; stepIndex = p.stepIndex;
  eyeStyle = p.eyeStyle; accessory = p.accessory; dioramaId = p.dioramaId;
  mode = p.mode; pets = p.pets;
  foldAnim = 1; prevPolys = null;
  sfx('undo');
  syncAll();
  store();
}

function currentAnimal() {
  return ANIMAL_MAP[animalId] ?? ANIMALS[0];
}
function isFolded() {
  return stepIndex >= currentAnimal().steps.length - 1;
}

// ---------- Build layout
const view = h('div', { class: 'view' });
const topBar = h('div', { class: 'top-bar' });
const foldDock = h('div', { class: 'fold-dock' });
view.append(topBar, foldDock);

const tabsEl = h('div', { class: 'tabs' });
const wellEl = h('div', { class: 'well' });
const footEl = h('div', { class: 'foot' });
const side = h('aside', { class: 'side' }, tabsEl, wellEl, footEl);
main.append(h('div', { class: 'studio' }, view, side));

// ---------- Paper polygon & origami drawing
function drawOrigamiPolys(ctx, polys, paperIdLocal, cx, cy, R, { flip = 1, alpha = 1 } = {}) {
  const paper = PAPER_MAP[paperIdLocal] ?? PAPERS[0];
  const patCv = paperCanvas(paperIdLocal, 128);
  const pat = ctx.createPattern(patCv, 'repeat');

  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(flip, 1);
  ctx.globalAlpha = alpha;

  // Soft paper drop shadow
  ctx.save();
  ctx.shadowColor = '#14080655';
  ctx.shadowBlur = R * .14;
  ctx.shadowOffsetY = R * .06;
  ctx.beginPath();
  for (const poly of polys) {
    poly.pts.forEach(([x, y], i) => {
      if (i === 0) ctx.moveTo(x * R, y * R);
      else ctx.lineTo(x * R, y * R);
    });
    ctx.closePath();
  }
  ctx.fillStyle = paper.base;
  ctx.fill();
  ctx.restore();

  // Draw each folded facet
  for (const poly of polys) {
    ctx.beginPath();
    poly.pts.forEach(([x, y], i) => {
      if (i === 0) ctx.moveTo(x * R, y * R);
      else ctx.lineTo(x * R, y * R);
    });
    ctx.closePath();

    if (poly.side === 'back') {
      ctx.fillStyle = paper.back;
      ctx.fill();
    } else if (poly.side === 'accent') {
      ctx.fillStyle = '#f2a43b';
      ctx.fill();
    } else if (poly.side === 'dark') {
      ctx.fillStyle = '#2b1b18';
      ctx.fill();
    } else {
      ctx.save();
      ctx.scale(R / 110, R / 110);
      ctx.fillStyle = pat;
      ctx.fill();
      ctx.restore();
    }

    // Fold light/shade gradient for crisp 3D paper creases
    if (poly.shade) {
      ctx.fillStyle = poly.shade > 0 ? `rgba(255,255,255,${poly.shade * 2.1})` : `rgba(28,12,10,${-poly.shade * 2.1})`;
      ctx.fill();
    }

    ctx.strokeStyle = '#3d1e1866';
    ctx.lineWidth = Math.max(1.2, R * .014);
    ctx.lineJoin = 'round';
    ctx.stroke();
  }

  ctx.restore();
}

function drawEyesAndAcc(ctx, animal, eyeId, accId, cx, cy, R, { flip = 1, time = 0 } = {}) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(flip, 1);

  const drawOneEye = (ex, ey, r) => {
    const x = ex * R, y = ey * R, rr = r * R;
    if (eyeId === 'none') return;
    if (eyeId === 'googly') {
      ctx.fillStyle = '#fff';
      ctx.strokeStyle = '#2b1a16';
      ctx.lineWidth = Math.max(1.2, rr * .22);
      ctx.beginPath(); ctx.arc(x, y, rr * 1.45, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      const wobble = Math.sin(time * 4 + ex * 5) * rr * .32;
      ctx.fillStyle = '#1b1414';
      ctx.beginPath(); ctx.arc(x + wobble, y + rr * .18, rr * .72, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(x + wobble + rr * .22, y - rr * .05, rr * .22, 0, Math.PI * 2); ctx.fill();
    } else if (eyeId === 'happy') {
      ctx.strokeStyle = '#241512';
      ctx.lineWidth = Math.max(2, rr * .42);
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(x, y + rr * .2, rr * 1.05, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
    } else if (eyeId === 'sleepy') {
      ctx.strokeStyle = '#241512';
      ctx.lineWidth = Math.max(2, rr * .38);
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(x, y - rr * .1, rr * 1.05, Math.PI * .15, Math.PI * .85); ctx.stroke();
    } else if (eyeId === 'star') {
      ctx.fillStyle = '#241512';
      ctx.beginPath(); ctx.arc(x, y, rr * 1.15, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffe36e';
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = i * Math.PI / 5 - Math.PI / 2;
        const rad = i % 2 ? rr * .38 : rr * .85;
        ctx.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad);
      }
      ctx.closePath(); ctx.fill();
    } else {
      // kawaii sparkly
      ctx.fillStyle = '#1f1414';
      ctx.beginPath(); ctx.arc(x, y, rr * 1.15, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(x + rr * .34, y - rr * .34, rr * .42, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(x - rr * .32, y + rr * .3, rr * .18, 0, Math.PI * 2); ctx.fill();
    }
  };

  const e = animal.eye;
  if (e) {
    drawOneEye(e.x, e.y, e.r);
    if (e.pair) drawOneEye(e.pair.x, e.pair.y, e.r);
  }

  // Accessories
  const a = animal.acc;
  if (a && accId !== 'none') {
    const ax = a.x * R, ay = a.y * R, s = a.s * R * .26;
    if (accId === 'crown') {
      ctx.fillStyle = '#ffd354';
      ctx.strokeStyle = '#9c5e0e';
      ctx.lineWidth = Math.max(1.5, s * .1);
      ctx.beginPath();
      ctx.moveTo(ax - s, ay + s * .5);
      ctx.lineTo(ax - s * 1.15, ay - s * .55);
      ctx.lineTo(ax - s * .42, ay - s * .02);
      ctx.lineTo(ax, ay - s * .78);
      ctx.lineTo(ax + s * .42, ay - s * .02);
      ctx.lineTo(ax + s * 1.15, ay - s * .55);
      ctx.lineTo(ax + s, ay + s * .5);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (accId === 'bow') {
      ctx.fillStyle = '#f25c84';
      ctx.strokeStyle = '#8a1c3b';
      ctx.lineWidth = Math.max(1.3, s * .09);
      ctx.beginPath();
      ctx.moveTo(ax, ay); ctx.lineTo(ax - s * .95, ay - s * .5); ctx.lineTo(ax - s * .95, ay + s * .5); ctx.closePath();
      ctx.moveTo(ax, ay); ctx.lineTo(ax + s * .95, ay - s * .5); ctx.lineTo(ax + s * .95, ay + s * .5); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(ax, ay, s * .28, 0, Math.PI * 2); ctx.fillStyle = '#ff9bb7'; ctx.fill(); ctx.stroke();
    } else if (accId === 'shades' && e) {
      const gx = e.pair ? (e.x + e.pair.x) * .5 * R : e.x * R;
      const gy = e.y * R;
      const gw = e.pair ? Math.abs(e.pair.x - e.x) * R * .65 : R * .16;
      ctx.fillStyle = '#1f2338';
      ctx.strokeStyle = '#ffd369';
      ctx.lineWidth = Math.max(1.8, R * .016);
      ctx.beginPath();
      ctx.roundRect(gx - gw - R * .06, gy - R * .08, gw * 1.05, R * .15, 5);
      if (e.pair) ctx.roundRect(gx + R * .04, gy - R * .08, gw * 1.05, R * .15, 5);
      ctx.fill(); ctx.stroke();
    } else if (accId === 'blush' && e) {
      ctx.fillStyle = '#ff759788';
      const bx1 = e.x * R - R * .06, by = e.y * R + R * .11;
      ctx.beginPath(); ctx.ellipse(bx1, by, R * .085, R * .048, 0, 0, Math.PI * 2); ctx.fill();
      if (e.pair) {
        ctx.beginPath(); ctx.ellipse(e.pair.x * R + R * .06, by, R * .085, R * .048, 0, 0, Math.PI * 2); ctx.fill();
      }
    } else if (accId === 'flower') {
      ctx.fillStyle = '#ff9eb8';
      for (let i = 0; i < 5; i++) {
        const ang = i * Math.PI * 2 / 5;
        ctx.beginPath();
        ctx.ellipse(ax + Math.cos(ang) * s * .5, ay + Math.sin(ang) * s * .5, s * .42, s * .28, ang, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#ffe066';
      ctx.beginPath(); ctx.arc(ax, ay, s * .28, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.restore();
}

// ---------- Draw Paper Diorama background
function drawDioramaBg(ctx, w, h, dioId, time) {
  const d = DIORAMA_MAP[dioId] ?? DIORAMAS[0];
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, d.sky1);
  grad.addColorStop(1, d.sky2);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  if (d.kind === 'mat') {
    // Cutting mat grid lines
    ctx.strokeStyle = '#ffffff14';
    ctx.lineWidth = 1;
    const g = 34;
    for (let x = g; x < w; x += g) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = g; y < h; y += g) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
    // Subtle center circle guide
    ctx.strokeStyle = '#ffd36922';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(w * .5, h * .5, Math.min(w, h) * .35, 0, Math.PI * 2); ctx.stroke();
    return;
  }

  // Layered papercraft diorama hills with crisp paper drop shadows
  const drawPaperHill = (yBase, amp, freq, phase, color) => {
    ctx.save();
    ctx.shadowColor = '#00000028';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = -4;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, h);
    for (let x = 0; x <= w + 24; x += 24) {
      ctx.lineTo(x, yBase + Math.sin(x * freq + phase) * amp);
    }
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };

  if (d.kind === 'snow') {
    // Paper stars & crescent moon
    ctx.fillStyle = d.accent;
    for (let i = 0; i < 18; i++) {
      const sx = ((i * 97 + 40) % (w - 40)) + 20;
      const sy = ((i * 53 + 30) % (h * .42)) + 20;
      const tw = .55 + .45 * Math.sin(time * 2.4 + i);
      ctx.globalAlpha = tw;
      ctx.beginPath(); ctx.arc(sx, sy, 2.2 + (i % 3), 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    // Geometric origami mountains
    const peaks = [[.18, .28, .22], [.48, .22, .28], [.82, .3, .24]];
    for (const [px, py, pw] of peaks) {
      ctx.fillStyle = '#9ec4eb';
      ctx.beginPath();
      ctx.moveTo((px - pw) * w, h * .76);
      ctx.lineTo(px * w, py * h);
      ctx.lineTo((px + pw) * w, h * .76);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(px * w, py * h);
      ctx.lineTo((px - pw * .32) * w, (py + .15) * h);
      ctx.lineTo(px * w, (py + .12) * h);
      ctx.lineTo((px + pw * .32) * w, (py + .15) * h);
      ctx.closePath(); ctx.fill();
    }
  } else if (d.kind === 'bamboo') {
    // Paper bamboo stalks
    for (let i = 0; i < 7; i++) {
      const bx = (i * .16 + .05) * w;
      const sway = Math.sin(time * 1.1 + i) * 5;
      ctx.strokeStyle = i % 2 ? '#59a66b' : '#408a57';
      ctx.lineWidth = 10 + (i % 3) * 4;
      ctx.beginPath(); ctx.moveTo(bx, h); ctx.quadraticCurveTo(bx + sway, h * .5, bx + sway * 1.8, 0); ctx.stroke();
    }
  } else if (d.kind === 'sakura') {
    // Drifting paper cherry petals
    ctx.fillStyle = d.accent;
    for (let i = 0; i < 16; i++) {
      const px = ((i * 79 + time * 26) % (w + 40)) - 20;
      const py = ((i * 61 + time * 20) % (h * .75));
      ctx.save(); ctx.translate(px, py); ctx.rotate(time + i);
      ctx.beginPath(); ctx.ellipse(0, 0, 7, 4, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
  } else if (d.kind === 'jungle') {
    // Warm paper sun
    ctx.fillStyle = '#fff1a8';
    ctx.beginPath(); ctx.arc(w * .8, h * .2, 42, 0, Math.PI * 2); ctx.fill();
  }

  drawPaperHill(h * .66, 22, .007, .5, d.hill1);
  drawPaperHill(h * .78, 16, .009, 2.2, d.hill2);

  if (d.kind === 'pond') {
    // Floating origami lily pads & lotus
    const pads = [[.22, .78, 38], [.74, .82, 44], [.52, .88, 34]];
    for (const [px, py, r] of pads) {
      ctx.fillStyle = '#4fb874';
      ctx.beginPath(); ctx.arc(px * w, py * h, r, .3, Math.PI * 2 - .3); ctx.lineTo(px * w, py * h); ctx.closePath(); ctx.fill();
    }
  }

  // Crisp paper diorama box frame edge
  ctx.strokeStyle = '#ffffff55';
  ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, w - 10, h - 10);
}

// ---------- Fold step transition
function triggerFold(nextIdx, fxX = null, fxY = null) {
  const anim = currentAnimal();
  const clamped = clamp(nextIdx, 0, anim.steps.length - 1);
  if (clamped === stepIndex) return;
  remember();
  prevPolys = anim.steps[stepIndex].polys;
  foldDir = clamped > stepIndex ? 1 : -1;
  stepIndex = clamped;
  foldAnim = calm ? 1 : 0;
  sfx(clamped === anim.steps.length - 1 ? 'magic' : 'page');
  if (V) {
    const x = fxX ?? V.w * .5;
    const y = fxY ?? V.h * .5;
    fx.burst(x, y, {
      n: clamped === anim.steps.length - 1 ? 26 : 12,
      colours: ['#ffd369', '#ff9eb8', '#7ef2b2', '#ffffff'],
      speed: clamped === anim.steps.length - 1 ? 260 : 160,
    });
  }
  if (clamped === anim.steps.length - 1) {
    activeBounce = 1;
    toast(`${anim.name} folded! Add eyes or place it in your diorama.`);
  }
  syncAll();
  store();
}

function addPetToDiorama() {
  const anim = currentAnimal();
  remember();
  const nx = clamp(.22 + (pets.length % 4) * .18 + (Math.random() - .5) * .06, .16, .84);
  const ny = clamp(.56 + (Math.floor(pets.length / 4) % 2) * .16 + (Math.random() - .5) * .04, .34, .78);
  const pet = {
    id: 'p' + Date.now() + Math.random().toString(36).slice(2, 5),
    animalId,
    paperId,
    eyeStyle,
    accessory,
    x: nx,
    y: ny,
    scale: 1,
    flip: Math.random() < .5 ? 1 : -1,
  };
  pets.push(pet);
  if (pets.length > 12) pets.shift();
  mode = 'diorama';
  sideTab = 'diorama';
  petBounces.set(pet.id, 1);
  sfx(anim.sfx ?? 'pop');
  if (V) fx.burst(nx * V.w, ny * V.h, { n: 22 });
  toast(`${anim.name} joined your paper diorama!`);
  syncAll();
  store();
}

// ---------- Canvas rendering
function drawStage(ctx, w, h, dt) {
  t += dt;
  if (foldAnim < 1) foldAnim = Math.min(1, foldAnim + dt * 3.1);
  if (activeBounce > 0) activeBounce = Math.max(0, activeBounce - dt * 2.8);
  for (const [id, b] of petBounces) {
    const nb = b - dt * 2.8;
    if (nb <= 0) petBounces.delete(id); else petBounces.set(id, nb);
  }

  fx.before(ctx);
  if (mode === 'diorama') {
    drawDioramaBg(ctx, w, h, dioramaId, t);

    // Draw all placed pets sorted by Y
    const list = pets.length ? [...pets].sort((a, b) => a.y - b.y) : [{
      id: 'preview', animalId, paperId, eyeStyle, accessory, x: .5, y: .6, scale: 1.15, flip: 1,
    }];
    const baseR = Math.min(w, h) * .16;
    for (const p of list) {
      const anim = ANIMAL_MAP[p.animalId] ?? ANIMALS[0];
      const finalPolys = anim.steps[anim.steps.length - 1].polys;
      const bounce = petBounces.get(p.id) ?? 0;
      const hopY = Math.sin(bounce * Math.PI) * 32;
      const px = p.x * w;
      const py = p.y * h - hopY;
      const R = baseR * (p.scale ?? 1);

      // Ground shadow
      ctx.fillStyle = '#00000028';
      ctx.beginPath();
      ctx.ellipse(px, p.y * h + R * .66, R * .65 * (1 - bounce * .25), R * .16, 0, 0, Math.PI * 2);
      ctx.fill();

      drawOrigamiPolys(ctx, finalPolys, p.paperId, px, py, R, { flip: p.flip ?? 1 });
      drawEyesAndAcc(ctx, anim, p.eyeStyle, p.accessory, px, py, R, { flip: p.flip ?? 1, time: t });
    }
  } else {
    // Folding workbench mode
    drawDioramaBg(ctx, w, h, 'desk', t);
    const anim = currentAnimal();
    const step = anim.steps[stepIndex];
    const cx = w * .5;
    const cy = h * .5;
    const R = Math.min(w, h) * .33;
    const hop = Math.sin(activeBounce * Math.PI) * 26;

    // Smooth animated geometric paper fold
    if (foldAnim < 1 && prevPolys) {
      const ease = 1 - Math.pow(1 - foldAnim, 3);
      if (ease < .5) {
        const squash = 1 - ease * 1.4;
        ctx.save();
        ctx.translate(cx, cy - hop);
        ctx.scale(1, Math.max(.18, squash));
        drawOrigamiPolys(ctx, prevPolys, paperId, 0, 0, R);
        ctx.restore();
      } else {
        const open = (ease - .5) * 2;
        ctx.save();
        ctx.translate(cx, cy - hop);
        ctx.scale(.86 + .14 * open, .22 + .78 * open);
        drawOrigamiPolys(ctx, step.polys, paperId, 0, 0, R);
        ctx.restore();
      }
    } else {
      drawOrigamiPolys(ctx, step.polys, paperId, cx, cy - hop, R);
      if (isFolded()) {
        drawEyesAndAcc(ctx, anim, eyeStyle, accessory, cx, cy - hop, R, { time: t });
      }
    }

    // Glowing interactive fold crease & animated drag arrow when not yet finished
    if (!isFolded() && foldAnim >= .95) {
      const [x1, y1, x2, y2] = step.crease;
      const [ax1, ay1, ax2, ay2] = step.arrow;
      const pulse = .65 + .35 * Math.sin(t * 5);

      ctx.save();
      ctx.translate(cx, cy);
      // Crease glow
      ctx.strokeStyle = `rgba(255, 221, 107, ${0.42 * pulse})`;
      ctx.lineWidth = 10;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x1 * R, y1 * R); ctx.lineTo(x2 * R, y2 * R); ctx.stroke();

      // Dashed mountain/valley crease
      ctx.strokeStyle = '#fff8dc';
      ctx.lineWidth = 3;
      ctx.setLineDash([10, 7]);
      ctx.beginPath(); ctx.moveTo(x1 * R, y1 * R); ctx.lineTo(x2 * R, y2 * R); ctx.stroke();
      ctx.setLineDash([]);

      // Curved animated fold arrow
      const prog = (t * .85) % 1;
      const mx = (ax1 + ax2) * .5 * R;
      const my = (ay1 + ay2) * .5 * R - R * .14;
      ctx.strokeStyle = '#ffd369';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(ax1 * R, ay1 * R);
      ctx.quadraticCurveTo(mx, my, ax2 * R, ay2 * R);
      ctx.stroke();

      // Arrowhead
      const ang = Math.atan2(ay2 * R - my, ax2 * R - mx);
      ctx.fillStyle = '#ffd369';
      ctx.beginPath();
      ctx.moveTo(ax2 * R, ay2 * R);
      ctx.lineTo(ax2 * R - Math.cos(ang - .5) * 14, ay2 * R - Math.sin(ang - .5) * 14);
      ctx.lineTo(ax2 * R - Math.cos(ang + .5) * 14, ay2 * R - Math.sin(ang + .5) * 14);
      ctx.closePath(); ctx.fill();

      // Glowing sliding dot showing drag direction
      const u = 1 - prog;
      const dx = u * u * ax1 * R + 2 * u * prog * mx + prog * prog * ax2 * R;
      const dy = u * u * ay1 * R + 2 * u * prog * my + prog * prog * ay2 * R;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(dx, dy, 6, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    // Active drag stroke feedback
    if (dragCrease) {
      ctx.save();
      ctx.strokeStyle = '#ffd369cc';
      ctx.lineWidth = 4;
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.moveTo(dragCrease.x1, dragCrease.y1);
      ctx.lineTo(dragCrease.x2, dragCrease.y2);
      ctx.stroke();
      ctx.restore();
    }
  }

  fx.draw(ctx, dt);
  fx.after(ctx);
}

// ---------- Thumbnail & Keep / Open
function makeThumbnail() {
  const cv = document.createElement('canvas');
  cv.width = 320; cv.height = 240;
  const c = cv.getContext('2d');
  drawDioramaBg(c, 320, 240, mode === 'diorama' ? dioramaId : 'bamboo', 0);
  if (mode === 'diorama' && pets.length) {
    for (const p of [...pets].sort((a, b) => a.y - b.y)) {
      const anim = ANIMAL_MAP[p.animalId] ?? ANIMALS[0];
      const R = 48 * (p.scale ?? 1);
      drawOrigamiPolys(c, anim.steps[anim.steps.length - 1].polys, p.paperId, p.x * 320, p.y * 240, R, { flip: p.flip ?? 1 });
      drawEyesAndAcc(c, anim, p.eyeStyle, p.accessory, p.x * 320, p.y * 240, R, { flip: p.flip ?? 1 });
    }
  } else {
    const anim = currentAnimal();
    drawOrigamiPolys(c, anim.steps[anim.steps.length - 1].polys, paperId, 160, 125, 86);
    drawEyesAndAcc(c, anim, eyeStyle, accessory, 160, 125, 86);
  }
  return cv.toDataURL('image/png');
}

async function keepPet() {
  const anim = currentAnimal();
  const r = await keep('origamipet', {
    id: currentId,
    title: currentTitle || (mode === 'diorama' && pets.length > 1 ? `My Origami Zoo (${pets.length} pets)` : `${PAPER_MAP[paperId]?.name ?? ''} ${anim.name}`.trim()),
    thumb: makeThumbnail(),
    data: { animalId, paperId, stepIndex, eyeStyle, accessory, dioramaId, mode, pets },
  });
  if (r) { currentId = r.id; currentTitle = r.title; }
}

function loadPet(item) {
  if (!item?.data) return;
  const d = item.data;
  animalId = d.animalId && ANIMAL_MAP[d.animalId] ? d.animalId : 'crane';
  paperId = d.paperId && PAPER_MAP[d.paperId] ? d.paperId : 'sakura';
  stepIndex = typeof d.stepIndex === 'number' ? clamp(d.stepIndex, 0, currentAnimal().steps.length - 1) : currentAnimal().steps.length - 1;
  eyeStyle = d.eyeStyle ?? 'kawaii';
  accessory = d.accessory ?? 'none';
  dioramaId = d.dioramaId && DIORAMA_MAP[d.dioramaId] ? d.dioramaId : 'bamboo';
  mode = d.mode === 'diorama' ? 'diorama' : 'fold';
  pets = Array.isArray(d.pets) ? d.pets : [];
  currentId = item.id ?? null;
  currentTitle = item.title ?? '';
  foldAnim = 1; prevPolys = null;
  syncAll();
  store();
}

async function openSaved() {
  const item = await openMade('origamipet');
  if (item) { loadPet(item); sfx('open'); }
}

// ---------- UI Rendering
function renderTop() {
  const anim = currentAnimal();
  topBar.replaceChildren(
    button('Folding Mat', () => { mode = 'fold'; syncAll(); store(); }, { class: 'btn soft', 'aria-pressed': String(mode === 'fold') }),
    button(`Paper Diorama (${pets.length})`, () => { mode = 'diorama'; sideTab = 'diorama'; syncAll(); store(); }, { class: 'btn soft', 'aria-pressed': String(mode === 'diorama') }),
    h('div', { class: 'step-pill' },
      mode === 'fold'
        ? [anim.emoji + ' ' + anim.name + ' · ', h('b', `Step ${stepIndex + 1} / ${anim.steps.length}`)]
        : ['🎭 ', h('b', DIORAMA_MAP[dioramaId]?.name ?? 'Diorama'), ' · Drag pets to pose!']
    )
  );
}

function renderDock() {
  const anim = currentAnimal();
  const step = anim.steps[stepIndex];
  if (mode === 'diorama') {
    foldDock.replaceChildren(
      h('span', { class: 'msg' }, pets.length ? 'Tap any pet to make it hop! Drag to arrange.' : 'Fold an animal and add it to your paper diorama!'),
      button('+ Add Current Pet', addPetToDiorama, { class: 'btn' }),
    );
    return;
  }
  if (isFolded()) {
    foldDock.replaceChildren(
      h('span', { class: 'msg' }, `✨ ${anim.name} complete! Tap it to hop or add to diorama.`),
      button('Put in Diorama', addPetToDiorama, { class: 'btn' }),
      button('Unfold', () => triggerFold(0), { class: 'btn soft' }),
    );
  } else {
    foldDock.replaceChildren(
      h('span', { class: 'msg' }, `Step ${stepIndex + 1}: ${step.label}`),
      stepIndex > 0 && button('Back', () => triggerFold(stepIndex - 1), { class: 'btn soft' }),
      button('Fold Step ▶', () => triggerFold(stepIndex + 1), { class: 'btn' }),
    );
  }
}

function renderTabs() {
  const items = [
    ['animals', 'Zoo (14)'],
    ['paper', 'Paper (18)'],
    ['style', 'Eyes & Fun'],
    ['diorama', 'Diorama'],
  ];
  tabsEl.replaceChildren(...items.map(([id, label]) =>
    button(label, () => { sideTab = id; renderTabs(); renderSide(); }, { class: 'btn', 'aria-pressed': String(sideTab === id) })
  ));
}

function renderSide() {
  if (sideTab === 'animals') {
    wellEl.replaceChildren(
      h('div', { class: 'sec' },
        h('h3', 'Choose an Origami Animal (14)'),
        h('p', 'Tap or drag across the glowing crease line to fold step by step.'),
        h('div', { class: 'animal-grid' },
          ANIMALS.map((a) => button(
            [h('span', { class: 'em' }, a.emoji), h('span', a.name)],
            () => {
              remember();
              animalId = a.id;
              stepIndex = 0;
              mode = 'fold';
              foldAnim = 1; prevPolys = null;
              sfx('shuffle');
              syncAll();
              store();
            },
            { class: 'animal-btn', 'aria-pressed': String(animalId === a.id) }
          ))
        )
      )
    );
  } else if (sideTab === 'paper') {
    wellEl.replaceChildren(
      h('div', { class: 'sec' },
        h('h3', 'Washi Origami Papers (18)'),
        h('p', 'Traditional patterned front with soft contrasting paper back.'),
        h('div', { class: 'paper-grid' },
          PAPERS.map((p) => {
            const thumb = paperCanvas(p.id, 72);
            const cv = h('canvas', { width: 72, height: 60 });
            cv.getContext('2d').drawImage(thumb, 0, 0, 72, 60);
            return h('button', {
              type: 'button',
              class: 'paper-btn',
              'aria-pressed': String(paperId === p.id),
              title: p.name,
              onclick: () => {
                remember();
                paperId = p.id;
                sfx('page');
                syncAll();
                store();
              },
            }, cv, h('span', p.name));
          })
        )
      )
    );
  } else if (sideTab === 'style') {
    wellEl.replaceChildren(
      h('div', { class: 'sec' },
        h('h3', 'Eyes & Expressions'),
        h('p', isFolded() ? 'Give your folded friend personality!' : 'Finish folding to see eyes appear, or tap Quick-Fold below.'),
        h('div', { class: 'opt-row' },
          EYE_STYLES.map((e) => button(e.name, () => {
            remember(); eyeStyle = e.id;
            if (!isFolded()) stepIndex = currentAnimal().steps.length - 1;
            sfx('pop'); syncAll(); store();
          }, { class: 'btn', 'aria-pressed': String(eyeStyle === e.id) }))
        )
      ),
      h('div', { class: 'sec' },
        h('h3', 'Paper Accessories'),
        h('div', { class: 'opt-row' },
          ACCESSORIES.map((a) => button(a.name, () => {
            remember(); accessory = a.id;
            if (!isFolded()) stepIndex = currentAnimal().steps.length - 1;
            sfx('sparkle'); syncAll(); store();
          }, { class: 'btn', 'aria-pressed': String(accessory === a.id) }))
        )
      ),
      h('div', { class: 'sec' },
        h('h3', 'Quick Actions'),
        h('div', { class: 'opt-row' },
          button('Finish Folding Now', () => triggerFold(currentAnimal().steps.length - 1), { class: 'btn' }),
          button('Add to Diorama', addPetToDiorama, { class: 'btn' }),
        )
      )
    );
  } else {
    wellEl.replaceChildren(
      h('div', { class: 'sec' },
        h('h3', 'Paper Diorama Scenery'),
        h('div', { class: 'scene-grid' },
          DIORAMAS.map((d) => button(d.name, () => {
            remember(); dioramaId = d.id; mode = 'diorama'; sfx('swoosh-in'); syncAll(); store();
          }, { class: 'scene-btn', 'aria-pressed': String(dioramaId === d.id) }))
        )
      ),
      h('div', { class: 'sec' },
        h('h3', `Pets in Your Diorama (${pets.length})`),
        pets.length
          ? h('div', { class: 'zoo-list' },
              pets.map((p, idx) => {
                const a = ANIMAL_MAP[p.animalId] ?? ANIMALS[0];
                return h('div', { class: 'zoo-item' },
                  h('span', `${a.emoji} ${a.name}`),
                  h('div', { style: 'display:flex;gap:4px' },
                    button('Flip', () => { remember(); p.flip = -(p.flip ?? 1); sfx('flip-card'); store(); }, { class: 'btn soft' }),
                    button('✕', () => { remember(); pets.splice(idx, 1); sfx('snip'); syncAll(); store(); }, { class: 'btn soft', 'aria-label': 'Remove' }),
                  )
                );
              })
            )
          : h('p', 'No pets placed yet. Fold an animal and press "Add Current Pet"!'),
        h('div', { class: 'opt-row' },
          button('+ Add Current Pet', addPetToDiorama, { class: 'btn' }),
          pets.length > 0 && button('Clear Diorama', async () => {
            if (await sure('Clear paper diorama?', 'Remove all placed origami pets from the scene?', 'Clear')) {
              remember(); pets = []; sfx('whoosh'); syncAll(); store();
            }
          }, { class: 'btn' })
        )
      )
    );
  }
}

function renderFoot() {
  footEl.replaceChildren(
    button('Keep Origami', keepPet, { class: 'btn go' }),
    button('My Origami', openSaved, { class: 'btn soft' }),
    button('Undo', undo, { class: 'btn soft' }),
    button('Surprise Pet', () => {
      remember();
      const a = pick(ANIMALS);
      animalId = a.id;
      paperId = pick(PAPERS).id;
      eyeStyle = pick(EYE_STYLES.filter((e) => e.id !== 'none')).id;
      accessory = pick(ACCESSORIES).id;
      stepIndex = a.steps.length - 1;
      mode = 'fold';
      activeBounce = 1;
      sfx('sparkle');
      if (V) fx.burst(V.w * .5, V.h * .5, { n: 24 });
      syncAll();
      store();
    }, { class: 'btn soft' }),
  );
}

function syncAll() {
  renderTop();
  renderDock();
  renderTabs();
  renderSide();
}

// ---------- Canvas pointer interaction (tap/drag crease or drag diorama pets)
V = stage(view, drawStage);
const cv = V.canvas;
const pt = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };

cv.addEventListener('pointerdown', (e) => {
  const [x, y] = pt(e);
  cv.setPointerCapture(e.pointerId);
  if (mode === 'diorama') {
    const baseR = Math.min(V.w, V.h) * .16;
    for (let i = pets.length - 1; i >= 0; i--) {
      const p = pets[i];
      const dist = Math.hypot(x - p.x * V.w, y - p.y * V.h);
      if (dist < baseR * (p.scale ?? 1) * .9) {
        draggingPet = { pet: p, ox: x - p.x * V.w, oy: y - p.y * V.h, moved: false };
        petBounces.set(p.id, 1);
        sfx(ANIMAL_MAP[p.animalId]?.sfx ?? 'pop');
        fx.burst(x, y, { n: 10 });
        return;
      }
    }
    return;
  }

  if (isFolded()) {
    activeBounce = 1;
    sfx(currentAnimal().sfx ?? 'boing');
    fx.burst(x, y, { n: 16 });
    return;
  }
  dragCrease = { x1: x, y1: y, x2: x, y2: y };
});

cv.addEventListener('pointermove', (e) => {
  const [x, y] = pt(e);
  if (draggingPet) {
    draggingPet.pet.x = clamp((x - draggingPet.ox) / V.w, .1, .9);
    draggingPet.pet.y = clamp((y - draggingPet.oy) / V.h, .2, .88);
    draggingPet.moved = true;
  } else if (dragCrease) {
    dragCrease.x2 = x;
    dragCrease.y2 = y;
  }
});

for (const ev of ['pointerup', 'pointercancel']) {
  cv.addEventListener(ev, (e) => {
    if (draggingPet) {
      if (draggingPet.moved) store();
      draggingPet = null;
    }
    if (dragCrease) {
      const [x, y] = pt(e);
      triggerFold(stepIndex + 1, x, y);
      dragCrease = null;
    }
  });
}

syncAll();
renderFoot();

const link = /^#open\/(\d+)/.exec(location.hash);
if (link) api(`made/${link[1]}`).then(loadPet, oops);
