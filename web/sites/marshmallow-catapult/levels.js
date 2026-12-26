// Cushion Catapult — 24 handcrafted living-room trick-shot levels + pure deterministic physics engine!
// Zero DOM dependencies so Node tests can verify every single level lands in the cocoa mug.

export const W = 860;
export const H = 520;
export const FLOOR_Y = 478;
export const GRAV = 560;
export const MIN_POWER = 240;
export const MAX_POWER = 920;

export const MALLOWS = {
  classic: { id: 'classic', name: 'Classic Mallow', r: 12, gScale: 1.0, bScale: 1.0, color: '#fff8f5', tint: '#f3d5dc', tip: 'Crisp & bouncy!' },
  split: { id: 'split', name: 'Split-Mallow', r: 12, gScale: 0.96, bScale: 1.02, color: '#ffe5f0', tint: '#ff9ec4', tip: 'Tap mid-air to split into 3!' },
  mega: { id: 'mega', name: 'Mega-Mallow', r: 17, gScale: 1.08, bScale: 0.88, color: '#fff4d6', tint: '#ffd27a', tip: 'Big plump cocoa splash!' },
};

export const AREAS = [
  { id: 'table', name: 'Coffee Table', desc: 'Warm cocoa mugs, puffy sofa pillows & brass tea-bells.', wall: '#8f4b3c', wall2: '#6e3429', floor: '#b8764b' },
  { id: 'chair', name: 'Armchair Corner', desc: 'Stacked storybooks, footstools & bouncy ceiling cushions.', wall: '#4d617a', wall2: '#33445c', floor: '#a66d46' },
  { id: 'shelf', name: 'Bookshelf Nook', desc: 'Bookend bank shots, cushion staircases & blanket roofs.', wall: '#3e6e5c', wall2: '#294f42', floor: '#9c663e' },
  { id: 'hearth', name: 'Grand Hearth', desc: 'Mantlepiece vaults, triple pillow pinball & master cocoa shots!', wall: '#6e3f5c', wall2: '#47253d', floor: '#8f5938' },
];

export const LEVELS = [
  // === AREA 0: COFFEE TABLE (1–6) ===
  {
    id: 'c1', area: 0, name: 'First Sip', tip: 'Pull back the wooden spoon to arc your marshmallow into the steaming cocoa mug!',
    spoon: [120, 420], mug: { x: 645, y: 404, w: 72, h: 74 },
    pillows: [], blocks: [], bells: [{ x: 400, y: 270, r: 20 }],
  },
  {
    id: 'c2', area: 0, name: 'Sofa Pillow Bounce', tip: 'Bounce off the puffy blue sofa pillow to hop right into the mug!',
    spoon: [115, 420], mug: { x: 685, y: 404, w: 72, h: 74 },
    pillows: [{ x1: 375, y1: 446, x2: 495, y2: 432, bounce: 0.9, color: '#53b6e8' }],
    blocks: [{ x: 525, y: 390, w: 40, h: 88, kind: 'book' }],
    bells: [{ x: 435, y: 315, r: 20 }],
  },
  {
    id: 'c3', area: 0, name: 'Teacup Arch', tip: 'Lob cleanly over the tall storybook stack and ring the bell on the way down!',
    spoon: [115, 425], mug: { x: 675, y: 404, w: 72, h: 74 },
    pillows: [],
    blocks: [{ x: 405, y: 285, w: 58, h: 193, kind: 'book' }],
    bells: [{ x: 435, y: 200, r: 20 }],
  },
  {
    id: 'c4', area: 0, name: 'Brass Bell Ring', tip: 'Ring both brass tea-bells on a single smooth golden arc!',
    spoon: [115, 425], mug: { x: 695, y: 382, w: 72, h: 74 },
    pillows: [],
    blocks: [{ x: 655, y: 456, w: 145, h: 22, kind: 'shelf' }],
    bells: [{ x: 350, y: 245, r: 20 }, { x: 545, y: 245, r: 20 }],
  },
  {
    id: 'c5', area: 0, name: 'Double Cushion Hop', tip: 'Two bouncy cushions act like stepping stones across the rug!',
    spoon: [110, 425], mug: { x: 710, y: 398, w: 74, h: 74 },
    pillows: [
      { x1: 270, y1: 456, x2: 380, y2: 448, bounce: 0.92, color: '#ff8cc6' },
      { x1: 485, y1: 448, x2: 595, y2: 436, bounce: 0.92, color: '#ffd23a' },
    ],
    blocks: [{ x: 410, y: 395, w: 46, h: 83, kind: 'book' }],
    bells: [{ x: 540, y: 300, r: 20 }],
  },
  {
    id: 'c6', area: 0, name: 'Biscuit Bridge', tip: 'Bank off the slanted cushion backboard straight down into the cocoa!',
    spoon: [115, 425], mug: { x: 595, y: 404, w: 74, h: 74 },
    pillows: [{ x1: 760, y1: 195, x2: 735, y2: 335, bounce: 0.88, color: '#ff9666' }],
    blocks: [{ x: 440, y: 325, w: 45, h: 153, kind: 'book' }],
    bells: [{ x: 670, y: 265, r: 20 }],
  },

  // === AREA 1: ARMCHAIR CORNER (7–12) ===
  {
    id: 'c7', area: 1, name: 'Footstool Bank', tip: 'The mug is perched up on the armchair—loft it high or bounce off the footstool!',
    spoon: [115, 425], mug: { x: 675, y: 274, w: 74, h: 74 },
    pillows: [{ x1: 350, y1: 452, x2: 470, y2: 432, bounce: 0.94, color: '#58c996' }],
    blocks: [{ x: 640, y: 348, w: 145, h: 130, kind: 'stool' }],
    bells: [{ x: 525, y: 215, r: 20 }],
  },
  {
    id: 'c8', area: 1, name: 'Stacked Books', tip: 'Thread between the upper shelf and lower book stack!',
    spoon: [115, 425], mug: { x: 685, y: 404, w: 74, h: 74 },
    pillows: [{ x1: 425, y1: 458, x2: 550, y2: 450, bounce: 0.9, color: '#ffd23a' }],
    blocks: [
      { x: 355, y: 80, w: 50, h: 175, kind: 'shelf' },
      { x: 355, y: 355, w: 50, h: 123, kind: 'book' },
    ],
    bells: [{ x: 380, y: 305, r: 20 }],
  },
  {
    id: 'c9', area: 1, name: 'Ceiling Cushion', tip: 'Bounce off the bouncy blanket-tent cushion hanging overhead!',
    spoon: [115, 425], mug: { x: 685, y: 404, w: 74, h: 74 },
    pillows: [{ x1: 330, y1: 140, x2: 515, y2: 145, bounce: 0.9, color: '#a78bfa' }],
    blocks: [{ x: 435, y: 295, w: 52, h: 183, kind: 'book' }],
    bells: [{ x: 425, y: 225, r: 20 }],
  },
  {
    id: 'c10', area: 1, name: 'Lamp-Shade Lob', tip: 'Curve neatly past the hanging shade and plop into the side-table mug!',
    spoon: [115, 425], mug: { x: 675, y: 334, w: 74, h: 74 },
    pillows: [{ x1: 768, y1: 155, x2: 752, y2: 295, bounce: 0.88, color: '#53b6e8' }],
    blocks: [
      { x: 645, y: 408, w: 135, h: 70, kind: 'stool' },
      { x: 465, y: 110, w: 52, h: 165, kind: 'shelf' },
    ],
    bells: [{ x: 560, y: 295, r: 20 }],
  },
  {
    id: 'c11', area: 1, name: 'Twin Bells', tip: 'Use a gentle loft or Split-Mallow to chime both bells and hit the mug!',
    spoon: [115, 425], mug: { x: 690, y: 398, w: 74, h: 74 },
    pillows: [{ x1: 365, y1: 454, x2: 485, y2: 444, bounce: 0.92, color: '#ff8cc6' }],
    blocks: [{ x: 515, y: 350, w: 40, h: 128, kind: 'book' }],
    bells: [{ x: 325, y: 260, r: 20 }, { x: 585, y: 245, r: 20 }],
  },
  {
    id: 'c12', area: 1, name: 'Split-Mallow Pair', tip: 'Try Split-Mallow (tap mid-air!) to shower the room with bouncy marshmallows!',
    spoon: [115, 425], mug: { x: 670, y: 324, w: 76, h: 74 },
    pillows: [{ x1: 320, y1: 442, x2: 455, y2: 422, bounce: 0.94, color: '#ffd23a' }],
    blocks: [{ x: 635, y: 398, w: 145, h: 80, kind: 'stool' }],
    bells: [{ x: 445, y: 215, r: 20 }, { x: 565, y: 275, r: 20 }],
  },

  // === AREA 2: BOOKSHELF NOOK (13–18) ===
  {
    id: 'c13', area: 2, name: 'Bookend Ricochet', tip: 'Ricochet off the tilted cushion backboard over the tall bookend!',
    spoon: [115, 425], mug: { x: 560, y: 404, w: 74, h: 74 },
    pillows: [{ x1: 755, y1: 185, x2: 715, y2: 345, bounce: 0.9, color: '#58c996' }],
    blocks: [{ x: 430, y: 265, w: 52, h: 213, kind: 'book' }],
    bells: [{ x: 645, y: 255, r: 20 }],
  },
  {
    id: 'c14', area: 2, name: 'Mega-Mallow Plop', tip: 'Mega-Mallow is extra plump and loves high, sweeping drops!',
    spoon: [115, 425], mug: { x: 685, y: 404, w: 78, h: 74 },
    pillows: [{ x1: 280, y1: 452, x2: 410, y2: 435, bounce: 0.92, color: '#ff9666' }],
    blocks: [
      { x: 450, y: 325, w: 46, h: 153, kind: 'book' },
      { x: 560, y: 365, w: 46, h: 113, kind: 'book' },
    ],
    bells: [{ x: 505, y: 225, r: 20 }],
  },
  {
    id: 'c15', area: 2, name: 'Cushion Staircase', tip: 'Hop up the pillow steps to reach the upper bookshelf mug!',
    spoon: [110, 425], mug: { x: 700, y: 224, w: 74, h: 74 },
    pillows: [
      { x1: 270, y1: 448, x2: 380, y2: 428, bounce: 0.94, color: '#53b6e8' },
      { x1: 455, y1: 378, x2: 565, y2: 356, bounce: 0.94, color: '#ffd23a' },
    ],
    blocks: [{ x: 665, y: 298, w: 145, h: 180, kind: 'shelf' }],
    bells: [{ x: 515, y: 220, r: 20 }],
  },
  {
    id: 'c16', area: 2, name: 'Hanging Bell', tip: 'Bounce beneath the middle shelf, then arc right over the book!',
    spoon: [115, 425], mug: { x: 695, y: 404, w: 74, h: 74 },
    pillows: [{ x1: 355, y1: 458, x2: 495, y2: 446, bounce: 0.92, color: '#a78bfa' }],
    blocks: [
      { x: 340, y: 120, w: 160, h: 42, kind: 'shelf' },
      { x: 545, y: 355, w: 44, h: 123, kind: 'book' },
    ],
    bells: [{ x: 425, y: 275, r: 20 }],
  },
  {
    id: 'c17', area: 2, name: 'Blanket Tent Roof', tip: 'Use the sloped blanket-fort roof cushion to bank straight into the cocoa!',
    spoon: [115, 425], mug: { x: 685, y: 404, w: 74, h: 74 },
    pillows: [{ x1: 325, y1: 125, x2: 540, y2: 175, bounce: 0.9, color: '#ff8cc6' }],
    blocks: [{ x: 440, y: 290, w: 50, h: 188, kind: 'book' }],
    bells: [{ x: 550, y: 265, r: 20 }],
  },
  {
    id: 'c18', area: 2, name: 'Tea-Tray Trick', tip: 'A wide tray holds the mug high—loft a gentle rainbow shot!',
    spoon: [115, 425], mug: { x: 645, y: 244, w: 76, h: 74 },
    pillows: [{ x1: 765, y1: 125, x2: 750, y2: 265, bounce: 0.88, color: '#ffd23a' }],
    blocks: [
      { x: 600, y: 318, w: 170, h: 24, kind: 'shelf' },
      { x: 375, y: 315, w: 48, h: 163, kind: 'book' },
    ],
    bells: [{ x: 475, y: 175, r: 20 }, { x: 685, y: 165, r: 20 }],
  },

  // === AREA 3: GRAND HEARTH (19–24) ===
  {
    id: 'c19', area: 3, name: 'Mantlepiece Vault', tip: 'Vault high over the brick fireplace corner onto the cosy mantlepiece!',
    spoon: [115, 425], mug: { x: 690, y: 214, w: 74, h: 74 },
    pillows: [{ x1: 330, y1: 446, x2: 465, y2: 422, bounce: 0.95, color: '#ff9666' }],
    blocks: [
      { x: 645, y: 288, w: 165, h: 190, kind: 'stool' },
      { x: 495, y: 320, w: 45, h: 158, kind: 'book' },
    ],
    bells: [{ x: 515, y: 185, r: 20 }],
  },
  {
    id: 'c20', area: 3, name: 'Triple Pillow Pinball', tip: 'Three bouncy cushions line the living room—pick your favourite bank shot!',
    spoon: [110, 425], mug: { x: 695, y: 404, w: 76, h: 74 },
    pillows: [
      { x1: 270, y1: 454, x2: 375, y2: 442, bounce: 0.92, color: '#53b6e8' },
      { x1: 415, y1: 150, x2: 555, y2: 165, bounce: 0.9, color: '#ff8cc6' },
      { x1: 775, y1: 200, x2: 755, y2: 345, bounce: 0.88, color: '#ffd23a' },
    ],
    blocks: [{ x: 465, y: 310, w: 48, h: 168, kind: 'book' }],
    bells: [{ x: 350, y: 280, r: 20 }, { x: 610, y: 265, r: 20 }],
  },
  {
    id: 'c21', area: 3, name: 'Cocoa Tower', tip: 'Climb past the tall book tower to land right inside the top-shelf mug!',
    spoon: [110, 425], mug: { x: 685, y: 254, w: 76, h: 74 },
    pillows: [{ x1: 310, y1: 448, x2: 440, y2: 424, bounce: 0.94, color: '#58c996' }],
    blocks: [
      { x: 480, y: 270, w: 46, h: 208, kind: 'book' },
      { x: 650, y: 328, w: 150, h: 150, kind: 'shelf' },
    ],
    bells: [{ x: 505, y: 185, r: 20 }],
  },
  {
    id: 'c22', area: 3, name: 'Fireplace Arch', tip: 'Thread through the glowing hearth arch onto the floor pillow and up into the mug!',
    spoon: [115, 425], mug: { x: 700, y: 354, w: 76, h: 74 },
    pillows: [{ x1: 390, y1: 458, x2: 530, y2: 444, bounce: 0.93, color: '#ffd23a' }],
    blocks: [
      { x: 370, y: 95, w: 165, h: 115, kind: 'shelf' },
      { x: 668, y: 428, w: 138, h: 50, kind: 'stool' },
    ],
    bells: [{ x: 455, y: 300, r: 20 }, { x: 595, y: 270, r: 20 }],
  },
  {
    id: 'c23', area: 3, name: 'Split-Shot Symphony', tip: 'Three brass bells guard the cocoa mug—Split-Mallow shines here!',
    spoon: [110, 425], mug: { x: 695, y: 384, w: 78, h: 74 },
    pillows: [{ x1: 345, y1: 450, x2: 480, y2: 436, bounce: 0.92, color: '#a78bfa' }],
    blocks: [
      { x: 520, y: 350, w: 42, h: 128, kind: 'book' },
      { x: 665, y: 458, w: 140, h: 20, kind: 'shelf' },
    ],
    bells: [{ x: 335, y: 240, r: 20 }, { x: 495, y: 210, r: 20 }, { x: 615, y: 260, r: 20 }],
  },
  {
    id: 'c24', area: 3, name: 'Master Mallow Finale', tip: 'Bounce off the royal hearth pillows, chime the bells, and land the grand finale plop!',
    spoon: [110, 425], mug: { x: 695, y: 244, w: 78, h: 74 },
    pillows: [
      { x1: 280, y1: 450, x2: 400, y2: 428, bounce: 0.95, color: '#ff8cc6' },
      { x1: 775, y1: 90, x2: 755, y2: 215, bounce: 0.88, color: '#ffd23a' },
    ],
    blocks: [
      { x: 465, y: 300, w: 44, h: 178, kind: 'book' },
      { x: 660, y: 318, w: 150, h: 160, kind: 'stool' },
    ],
    bells: [{ x: 370, y: 230, r: 20 }, { x: 565, y: 175, r: 20 }],
  },
];

export function launchSim(level, angleDeg, power, type = 'classic') {
  const m = MALLOWS[type] ?? MALLOWS.classic;
  const rad = (angleDeg * Math.PI) / 180;
  const clamped = Math.max(MIN_POWER, Math.min(MAX_POWER, power));
  return {
    type: m.id,
    splitDone: false,
    scored: false,
    finished: false,
    elapsed: 0,
    bounces: 0,
    bellsRung: new Set(),
    pillowFlash: level.pillows.map(() => 0),
    bellSwing: level.bells.map(() => 0),
    mallows: [{
      x: level.spoon[0],
      y: level.spoon[1] - 10,
      vx: Math.cos(rad) * clamped,
      vy: -Math.sin(rad) * clamped,
      r: m.r,
      gScale: m.gScale,
      bScale: m.bScale,
      rot: 0,
      vrot: 4.5,
      alive: true,
      trail: [],
    }],
  };
}

export function splitSim(sim) {
  if (sim.type !== 'split' || sim.splitDone || sim.scored) return false;
  const lead = sim.mallows.find((m) => m.alive);
  if (!lead) return false;
  sim.splitDone = true;
  const sp = Math.hypot(lead.vx, lead.vy);
  const baseAng = Math.atan2(lead.vy, lead.vx);
  const deltas = [-0.22, 0, 0.22];
  sim.mallows = deltas.map((da) => ({
    x: lead.x,
    y: lead.y,
    vx: Math.cos(baseAng + da) * sp * 1.03,
    vy: Math.sin(baseAng + da) * sp * 1.03,
    r: 9,
    gScale: lead.gScale,
    bScale: lead.bScale,
    rot: lead.rot,
    vrot: lead.vrot + da * 12,
    alive: true,
    trail: [],
  }));
  return true;
}

function collideSegment(m, x1, y1, x2, y2, pad, bounce) {
  const dx = x2 - x1, dy = y2 - y1;
  const len2 = dx * dx + dy * dy;
  if (len2 < 1e-6) return false;
  const t = Math.max(0, Math.min(1, ((m.x - x1) * dx + (m.y - y1) * dy) / len2));
  const cx = x1 + t * dx, cy = y1 + t * dy;
  const nx = m.x - cx, ny = m.y - cy;
  const dist = Math.hypot(nx, ny);
  const minD = m.r + pad;
  if (dist < minD && dist > 1e-4) {
    const ux = nx / dist, uy = ny / dist;
    m.x = cx + ux * minD;
    m.y = cy + uy * minD;
    const vn = m.vx * ux + m.vy * uy;
    if (vn < 0) {
      const rest = Math.min(0.96, bounce * m.bScale);
      m.vx -= (1 + rest) * vn * ux;
      m.vy -= (1 + rest) * vn * uy;
      m.vrot = (Math.random() - 0.5) * 10;
      return true;
    }
  }
  return false;
}

function collideRect(m, box, bounce = 0.5) {
  const cx = Math.max(box.x, Math.min(m.x, box.x + box.w));
  const cy = Math.max(box.y, Math.min(m.y, box.y + box.h));
  const dx = m.x - cx, dy = m.y - cy;
  const d = Math.hypot(dx, dy);
  if (d < m.r) {
    let ux, uy;
    if (d > 1e-4) {
      ux = dx / d; uy = dy / d;
      m.x = cx + ux * m.r;
      m.y = cy + uy * m.r;
    } else {
      const dl = m.x - box.x, dr = box.x + box.w - m.x, dt = m.y - box.y, db = box.y + box.h - m.y;
      const mn = Math.min(dl, dr, dt, db);
      if (mn === dl) { ux = -1; uy = 0; m.x = box.x - m.r; }
      else if (mn === dr) { ux = 1; uy = 0; m.x = box.x + box.w + m.r; }
      else if (mn === dt) { ux = 0; uy = -1; m.y = box.y - m.r; }
      else { ux = 0; uy = 1; m.y = box.y + box.h + m.r; }
    }
    const vn = m.vx * ux + m.vy * uy;
    if (vn < 0) {
      m.vx -= (1 + bounce * m.bScale) * vn * ux;
      m.vy -= (1 + bounce * m.bScale) * vn * uy;
      return true;
    }
  }
  return false;
}

// Step physics simulation by dt seconds; returns list of event strings
export function stepSim(sim, level, dt) {
  const events = [];
  if (sim.finished) return events;
  const sub = Math.max(1, Math.ceil(dt * 120));
  const h = dt / sub;
  const mug = level.mug;

  for (let i = 0; i < sim.pillowFlash.length; i++) sim.pillowFlash[i] = Math.max(0, sim.pillowFlash[i] - dt * 3);
  for (let i = 0; i < sim.bellSwing.length; i++) sim.bellSwing[i] *= Math.exp(-3.5 * dt);

  for (let s = 0; s < sub; s++) {
    sim.elapsed += h;
    let anyAlive = false;

    for (const m of sim.mallows) {
      if (!m.alive) continue;
      anyAlive = true;

      m.vy += GRAV * m.gScale * h;
      m.x += m.vx * h;
      m.y += m.vy * h;
      m.rot += m.vrot * h;

      // Room walls & ceiling
      if (m.x - m.r < 12) { m.x = 12 + m.r; m.vx = Math.abs(m.vx) * 0.6; events.push('wood'); }
      if (m.x + m.r > W - 12) { m.x = W - 12 - m.r; m.vx = -Math.abs(m.vx) * 0.6; events.push('wood'); }
      if (m.y - m.r < 12) { m.y = 12 + m.r; m.vy = Math.abs(m.vy) * 0.55; events.push('wood'); }
      if (m.y + m.r > FLOOR_Y) {
        m.y = FLOOR_Y - m.r;
        if (Math.abs(m.vy) > 60) {
          m.vy = -Math.abs(m.vy) * 0.52;
          m.vx *= 0.85;
          sim.bounces++;
          events.push('rug');
        } else {
          m.vy = 0;
          m.vx *= 0.92;
        }
      }

      // Pillows (bouncy cushions!)
      level.pillows.forEach((p, pi) => {
        if (collideSegment(m, p.x1, p.y1, p.x2, p.y2, 12, p.bounce)) {
          sim.bounces++;
          sim.pillowFlash[pi] = 1;
          events.push('pillow');
        }
      });

      // Furniture / book blocks
      for (const b of level.blocks) {
        if (collideRect(m, b, 0.5)) {
          sim.bounces++;
          events.push('wood');
        }
      }

      // Brass tea-bells!
      level.bells.forEach((bl, bi) => {
        if (Math.hypot(m.x - bl.x, m.y - bl.y) < bl.r + m.r) {
          if (!sim.bellsRung.has(bi)) {
            sim.bellsRung.add(bi);
            sim.bellSwing[bi] = 1;
            events.push('bell');
          }
        }
      });

      // Steaming cocoa mug! Check open top cocoa surface first
      const rimMargin = sim.type === 'mega' ? 2 : 5;
      if (
        m.vy > 0 &&
        m.x > mug.x + rimMargin &&
        m.x < mug.x + mug.w - rimMargin &&
        m.y > mug.y - 4 &&
        m.y < mug.y + 28
      ) {
        m.alive = false;
        sim.scored = true;
        sim.finished = true;
        events.push('mug');
        return events;
      }

      // Mug outer side walls (thin vertical walls so side hits bounce off, top stays open!)
      collideRect(m, { x: mug.x - 2, y: mug.y + 8, w: 8, h: mug.h - 8 }, 0.48);
      collideRect(m, { x: mug.x + mug.w - 6, y: mug.y + 8, w: 8, h: mug.h - 8 }, 0.48);

      // Retire marshmallow if nearly stopped on floor or timed out
      if ((m.y >= FLOOR_Y - m.r - 2 && Math.hypot(m.vx, m.vy) < 18) || sim.elapsed > 7.5) {
        m.alive = false;
      }
    }

    if (!anyAlive) {
      sim.finished = true;
      return events;
    }
  }
  return events;
}

export function predictArc(level, angleDeg, power, type = 'classic') {
  const sim = launchSim(level, angleDeg, power, type);
  const pts = [];
  for (let i = 0; i < 24; i++) {
    stepSim(sim, level, 0.032);
    const m = sim.mallows[0];
    pts.push([m.x, m.y]);
    if (sim.finished || !m.alive) break;
  }
  return pts;
}

export function simulateShot(level, angleDeg, power, type = 'classic', splitAt = -1) {
  const sim = launchSim(level, angleDeg, power, type);
  let steps = 0;
  while (!sim.finished && steps++ < 480) {
    if (splitAt > 0 && !sim.splitDone && sim.elapsed >= splitAt) splitSim(sim);
    stepSim(sim, level, 1 / 60);
  }
  return { scored: sim.scored, bellsRung: sim.bellsRung.size, bounces: sim.bounces };
}
