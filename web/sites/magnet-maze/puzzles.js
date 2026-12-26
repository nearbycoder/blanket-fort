// Physics, magnetic-field calculation, and 24 puzzles for Magnet Maze Lab.

export const WORLD_W = 640;
export const WORLD_H = 400;
export const MARBLE_R = 11;
export const GOAL_R = 22;

export const PIECE_INFO = {
  bar: {
    name: 'Bar Magnet',
    short: 'N/S Bar',
    icon: '🧲',
    halfLen: 34,
    halfThick: 12,
    strength: 1.0,
    note: 'Pulls the steel marble strongly toward both its North (red) and South (blue) poles.',
  },
  strong: {
    name: 'Super Magnet',
    short: 'Super N/S',
    icon: '⚡',
    halfLen: 40,
    halfThick: 14,
    strength: 1.65,
    note: 'A neodymium super magnet with extra-long reach!',
  },
  repel: {
    name: 'Repulsor Ring',
    short: 'Repulsor',
    icon: '🌀',
    halfLen: 22,
    halfThick: 22,
    strength: 1.15,
    note: 'Pushes the marble away in every direction like matching poles repelling!',
  },
  electro: {
    name: 'Electromagnet',
    short: 'Electro',
    icon: '🔋',
    halfLen: 32,
    halfThick: 13,
    strength: 1.3,
    note: 'Click or tap to switch ON or OFF even while the marble is rolling!',
  },
  shield: {
    name: 'Iron Shield',
    short: 'Iron Shield',
    icon: '🛡️',
    halfLen: 48,
    halfThick: 7,
    strength: 0,
    note: 'Absorbs magnetic field lines crossing it so the marble stays safe behind it.',
  },
};

export const CHAPTERS = [
  { id: 'attract', title: 'Attract & Curve', icon: '🧲', range: [0, 6] },
  { id: 'push', title: 'Push & Steer', icon: '🌀', range: [6, 12] },
  { id: 'electro', title: 'Electromagnets', icon: '🔋', range: [12, 18] },
  { id: 'shields', title: 'Iron Shields', icon: '🛡️', range: [18, 24] },
];

// Segment intersection helper for shield blocking
function segsIntersect(ax, ay, bx, by, cx, cy, dx, dy) {
  const r1x = bx - ax, r1y = by - ay;
  const r2x = dx - cx, r2y = dy - cy;
  const denom = r1x * r2y - r1y * r2x;
  if (Math.abs(denom) < 1e-6) return false;
  const u = ((cx - ax) * r2y - (cy - ay) * r2x) / denom;
  const v = ((cx - ax) * r1y - (cy - ay) * r1x) / denom;
  return u > 0.02 && u < 0.98 && v > -0.02 && v < 1.02;
}

export function pieceEndpoints(p) {
  const info = PIECE_INFO[p.type] || PIECE_INFO.bar;
  const rad = ((p.angle ?? 0) * Math.PI) / 180;
  const dx = Math.cos(rad) * (info.halfLen - 6);
  const dy = Math.sin(rad) * (info.halfLen - 6);
  return {
    nx: p.x + dx, ny: p.y + dy,
    sx: p.x - dx, sy: p.y - dy,
    rad,
  };
}

function isShielded(px, py, qx, qy, shields) {
  for (let i = 0; i < shields.length; i++) {
    const s = shields[i];
    const rad = ((s.angle ?? 0) * Math.PI) / 180;
    const hl = PIECE_INFO.shield.halfLen;
    const x1 = s.x - Math.cos(rad) * hl;
    const y1 = s.y - Math.sin(rad) * hl;
    const x2 = s.x + Math.cos(rad) * hl;
    const y2 = s.y + Math.sin(rad) * hl;
    if (segsIntersect(px, py, qx, qy, x1, y1, x2, y2)) return true;
  }
  return false;
}

// Compute real magnetic B-vector for iron-filing visualization
export function fieldVectorAt(x, y, pieces) {
  const shields = pieces.filter((p) => p.type === 'shield');
  let bx = 0, by = 0;
  for (let i = 0; i < pieces.length; i++) {
    const p = pieces[i];
    if (p.type === 'shield') continue;
    if (p.type === 'electro' && !p.on) continue;
    const info = PIECE_INFO[p.type] || PIECE_INFO.bar;
    const k = info.strength * (p.power ?? 1);
    if (p.type === 'repel') {
      const dx = x - p.x, dy = y - p.y;
      const d2 = dx * dx + dy * dy + 650;
      const atten = isShielded(x, y, p.x, p.y, shields) ? 0.14 : 1;
      const m = (k * 18000 * atten) / (d2 * Math.sqrt(d2));
      bx += dx * m;
      by += dy * m;
    } else {
      const { nx, ny, sx, sy } = pieceEndpoints(p);
      // North pole (+1) field points outward; South pole (-1) points inward
      const dnx = x - nx, dny = y - ny;
      const dn2 = dnx * dnx + dny * dny + 520;
      const an = isShielded(x, y, nx, ny, shields) ? 0.12 : 1;
      const mn = (k * 24000 * an) / (dn2 * Math.sqrt(dn2));
      bx += dnx * mn;
      by += dny * mn;

      const dsx = x - sx, dsy = y - sy;
      const ds2 = dsx * dsx + dsy * dsy + 520;
      const as = isShielded(x, y, sx, sy, shields) ? 0.12 : 1;
      const ms = (k * 24000 * as) / (ds2 * Math.sqrt(ds2));
      bx -= dsx * ms;
      by -= dsy * ms;
    }
  }
  return { bx, by, mag: Math.hypot(bx, by) };
}

// Compute net magnetic force on a ferromagnetic steel marble at (x, y)
export function magneticForceAt(x, y, pieces) {
  const shields = pieces.filter((p) => p.type === 'shield');
  let fx = 0, fy = 0;
  for (let i = 0; i < pieces.length; i++) {
    const p = pieces[i];
    if (p.type === 'shield') continue;
    if (p.type === 'electro' && !p.on) continue;
    const info = PIECE_INFO[p.type] || PIECE_INFO.bar;
    const k = info.strength * (p.power ?? 1);

    if (p.type === 'repel') {
      const dx = x - p.x, dy = y - p.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 260) {
        const atten = isShielded(x, y, p.x, p.y, shields) ? 0.1 : 1;
        const d2 = dist * dist + 950;
        const f = (k * 1250000 * atten) / (d2 * Math.max(22, dist));
        fx += (dx / Math.max(1, dist)) * f;
        fy += (dy / Math.max(1, dist)) * f;
      }
    } else {
      // Ferromagnetic steel is attracted to BOTH North and South poles!
      const { nx, ny, sx, sy } = pieceEndpoints(p);
      for (const [px, py] of [[nx, ny], [sx, sy]]) {
        const dx = px - x, dy = py - y;
        const dist = Math.hypot(dx, dy);
        if (dist < 280) {
          const atten = isShielded(x, y, px, py, shields) ? 0.08 : 1;
          const d2 = dist * dist + 1100;
          const f = (k * 920000 * atten) / (d2 * Math.max(20, dist));
          fx += (dx / Math.max(1, dist)) * f;
          fy += (dy / Math.max(1, dist)) * f;
        }
      }
    }
  }
  // Cap extreme acceleration for clean, controllable gameplay
  const mag = Math.hypot(fx, fy);
  const maxF = 680;
  if (mag > maxF) {
    fx = (fx / mag) * maxF;
    fy = (fy / mag) * maxF;
  }
  return { fx, fy };
}

// Collide circle against axis-aligned wooden wall rect {x,y,w,h}
function collideRect(m, r, rect) {
  const cx = Math.max(rect.x, Math.min(m.x, rect.x + rect.w));
  const cy = Math.max(rect.y, Math.min(m.y, rect.y + rect.h));
  const dx = m.x - cx, dy = m.y - cy;
  const d = Math.hypot(dx, dy);
  if (d < r) {
    const nx = d > 0.001 ? dx / d : 0;
    const ny = d > 0.001 ? dy / d : -1;
    m.x += nx * (r - d);
    m.y += ny * (r - d);
    const vn = m.vx * nx + m.vy * ny;
    if (vn < 0) {
      m.vx -= 1.62 * vn * nx;
      m.vy -= 1.62 * vn * ny;
      return true;
    }
  }
  return false;
}

// Collide circle against rotated capsule / magnet piece
function collidePiece(m, r, p) {
  const info = PIECE_INFO[p.type] || PIECE_INFO.bar;
  if (p.type === 'repel') {
    const dx = m.x - p.x, dy = m.y - p.y;
    const d = Math.hypot(dx, dy);
    const minD = r + info.halfLen * 0.86;
    if (d < minD) {
      const nx = d > 0.001 ? dx / d : 1;
      const ny = d > 0.001 ? dy / d : 0;
      m.x = p.x + nx * minD;
      m.y = p.y + ny * minD;
      const vn = m.vx * nx + m.vy * ny;
      if (vn < 0) {
        m.vx -= 1.65 * vn * nx;
        m.vy -= 1.65 * vn * ny;
        return true;
      }
    }
    return false;
  }
  const rad = ((p.angle ?? 0) * Math.PI) / 180;
  const c = Math.cos(-rad), s = Math.sin(-rad);
  const lx = (m.x - p.x) * c - (m.y - p.y) * s;
  const ly = (m.x - p.x) * s + (m.y - p.y) * c;
  const cx = Math.max(-info.halfLen, Math.min(lx, info.halfLen));
  const cy = Math.max(-info.halfThick, Math.min(ly, info.halfThick));
  const dx = lx - cx, dy = ly - cy;
  const d = Math.hypot(dx, dy);
  if (d < r) {
    let lnx = d > 0.001 ? dx / d : 0;
    let lny = d > 0.001 ? dy / d : (ly >= 0 ? 1 : -1);
    const push = r - d;
    const rc = Math.cos(rad), rs = Math.sin(rad);
    const wnx = lnx * rc - lny * rs;
    const wny = lnx * rs + lny * rc;
    m.x += wnx * push;
    m.y += wny * push;
    const vn = m.vx * wnx + m.vy * wny;
    if (vn < 0) {
      // Bar magnets have softer bounce so marble can cling/slide along them smoothly
      const rest = p.type === 'shield' ? 1.55 : 1.25;
      m.vx -= rest * vn * wnx;
      m.vy -= rest * vn * wny;
      return true;
    }
  }
  return false;
}

// Advance marble by dt seconds; returns { hitWall, hitHazard, reachedGoal }
export function stepMarble(m, dt, pieces, puzzle) {
  const { fx, fy } = magneticForceAt(m.x, m.y, pieces);
  m.vx += fx * dt;
  m.vy += fy * dt;

  // Gentle pull into brass goal cup when near rim
  if (puzzle?.goal) {
    const gx = puzzle.goal.x - m.x, gy = puzzle.goal.y - m.y;
    const gd = Math.hypot(gx, gy);
    if (gd < GOAL_R * 1.45) {
      m.vx += (gx / Math.max(1, gd)) * 220 * dt;
      m.vy += (gy / Math.max(1, gd)) * 220 * dt;
    }
  }

  // Light table rolling friction
  const drag = Math.pow(0.86, dt);
  m.vx *= drag;
  m.vy *= drag;

  // Cap velocity
  const spd = Math.hypot(m.vx, m.vy);
  if (spd > 440) {
    m.vx = (m.vx / spd) * 440;
    m.vy = (m.vy / spd) * 440;
  }

  m.x += m.vx * dt;
  m.y += m.vy * dt;

  let hitWall = false;
  // Board border walls (padding 14)
  const pad = 14 + MARBLE_R;
  if (m.x < pad) { m.x = pad; m.vx = Math.abs(m.vx) * 0.65; hitWall = true; }
  if (m.x > WORLD_W - pad) { m.x = WORLD_W - pad; m.vx = -Math.abs(m.vx) * 0.65; hitWall = true; }
  if (m.y < pad) { m.y = pad; m.vy = Math.abs(m.vy) * 0.65; hitWall = true; }
  if (m.y > WORLD_H - pad) { m.y = WORLD_H - pad; m.vy = -Math.abs(m.vy) * 0.65; hitWall = true; }

  for (const w of puzzle?.walls ?? []) {
    if (collideRect(m, MARBLE_R, w)) hitWall = true;
  }
  for (const peg of puzzle?.pegs ?? []) {
    const dx = m.x - peg.x, dy = m.y - peg.y;
    const d = Math.hypot(dx, dy);
    const minD = MARBLE_R + (peg.r ?? 14);
    if (d < minD) {
      const nx = d > 0.001 ? dx / d : 1;
      const ny = d > 0.001 ? dy / d : 0;
      m.x = peg.x + nx * minD;
      m.y = peg.y + ny * minD;
      const vn = m.vx * nx + m.vy * ny;
      if (vn < 0) {
        m.vx -= 1.72 * vn * nx;
        m.vy -= 1.72 * vn * ny;
        hitWall = true;
      }
    }
  }
  for (const p of pieces) {
    if (collidePiece(m, MARBLE_R, p)) hitWall = true;
  }

  let hitHazard = false;
  for (const hz of puzzle?.hazards ?? []) {
    if (Math.hypot(m.x - hz.x, m.y - hz.y) < (hz.r ?? 18) + MARBLE_R * 0.4) {
      hitHazard = true;
    }
  }

  const reachedGoal = puzzle?.goal
    ? Math.hypot(m.x - puzzle.goal.x, m.y - puzzle.goal.y) < GOAL_R - 4
    : false;

  return { hitWall, hitHazard, reachedGoal };
}

export function simulatePreview(puzzle, pieces, steps = 95) {
  const m = {
    x: puzzle.start.x,
    y: puzzle.start.y,
    vx: puzzle.launch.vx,
    vy: puzzle.launch.vy,
  };
  const pts = [{ x: m.x, y: m.y }];
  const dt = 0.016;
  for (let i = 0; i < steps; i++) {
    const res = stepMarble(m, dt, pieces, puzzle);
    if (i % 3 === 0) pts.push({ x: m.x, y: m.y });
    if (res.reachedGoal || res.hitHazard) break;
  }
  return pts;
}

// 24 handcrafted puzzles across 4 chapters
export const PUZZLES = [
  // ---- Chapter 1: Attract & Curve (0..5)
  {
    id: 'm01', chapter: 'attract', title: '1. First Pull',
    mission: 'Place the Bar Magnet near the top to bend the marble gently up into the brass cup.',
    hint: 'Put the magnet around the middle-top (just above the dotted line) so it curves the steel marble upward.',
    fact: 'Iron and steel are ferromagnetic — both North and South poles attract a steel marble!',
    start: { x: 64, y: 270 }, launch: { vx: 195, vy: 0 }, goal: { x: 555, y: 125 },
    walls: [], pegs: [], hazards: [], fixed: [],
    tray: [{ type: 'bar', angle: 0 }],
  },
  {
    id: 'm02', chapter: 'attract', title: '2. Round the Wall',
    mission: 'A wooden wall blocks the straight path. Bend the marble around it!',
    hint: 'Place one magnet above the gap to pull the marble up, and the second near the cup to pull it down.',
    fact: 'Magnetic force gets much stronger the closer the steel marble rolls to a magnet pole.',
    start: { x: 64, y: 230 }, launch: { vx: 190, vy: -20 }, goal: { x: 560, y: 240 },
    walls: [{ x: 295, y: 155, w: 28, h: 230 }], pegs: [], hazards: [], fixed: [],
    tray: [{ type: 'bar', angle: 0 }, { type: 'bar', angle: 90 }],
  },
  {
    id: 'm03', chapter: 'attract', title: '3. The Big Dip',
    mission: 'Swoop under the hanging timber and climb back up to the goal cup.',
    hint: 'Place one bar magnet low near the middle and a super magnet high near the right side.',
    fact: 'Watch the iron filings bend into arches — they point right along the invisible magnetic field!',
    start: { x: 65, y: 115 }, launch: { vx: 185, vy: 35 }, goal: { x: 555, y: 110 },
    walls: [{ x: 280, y: 14, w: 32, h: 210 }], pegs: [], hazards: [], fixed: [],
    tray: [{ type: 'bar', angle: 0 }, { type: 'strong', angle: 45 }],
  },
  {
    id: 'm04', chapter: 'attract', title: '4. Wooden Pinball',
    mission: 'Weave past the wooden pegs without getting stuck!',
    hint: 'Place magnets just outside the peg cluster to sling the marble cleanly around the curve.',
    fact: 'Wood is non-magnetic — magnetic fields pass straight through wood as if it were air!',
    start: { x: 65, y: 310 }, launch: { vx: 205, vy: -35 }, goal: { x: 560, y: 95 },
    walls: [],
    pegs: [{ x: 240, y: 220, r: 18 }, { x: 340, y: 165, r: 18 }, { x: 430, y: 235, r: 18 }],
    hazards: [], fixed: [],
    tray: [{ type: 'bar', angle: -25 }, { type: 'bar', angle: 25 }],
  },
  {
    id: 'm05', chapter: 'attract', title: '5. Magnetic Slingshot',
    mission: 'Curve all the way around the central divider like a comet orbiting a star!',
    hint: 'Put the Super Magnet near the right end of the divider to swing the marble in a smooth U-turn.',
    fact: 'Spacecraft use gravity slingshots — here you are making a magnetic slingshot!',
    start: { x: 80, y: 105 }, launch: { vx: 215, vy: 0 }, goal: { x: 100, y: 295 },
    walls: [{ x: 14, y: 188, w: 375, h: 24 }], pegs: [], hazards: [], fixed: [],
    tray: [{ type: 'strong', angle: 90 }, { type: 'bar', angle: 0 }],
  },
  {
    id: 'm06', chapter: 'attract', title: '6. Twin Gates',
    mission: 'Thread the needle through both narrow wooden gates.',
    hint: 'Use one magnet between the gates to straighten the curve, and the second to pull into the cup.',
    fact: 'Two magnets close together add their magnetic fields together into one combined shape.',
    start: { x: 62, y: 195 }, launch: { vx: 195, vy: -45 }, goal: { x: 565, y: 285 },
    walls: [
      { x: 215, y: 14, w: 24, h: 120 }, { x: 215, y: 215, w: 24, h: 171 },
      { x: 410, y: 14, w: 24, h: 190 }, { x: 410, y: 290, w: 24, h: 96 },
    ],
    pegs: [], hazards: [], fixed: [],
    tray: [{ type: 'bar', angle: 15 }, { type: 'bar', angle: -15 }, { type: 'strong', angle: 0 }],
  },

  // ---- Chapter 2: Push & Steer (6..11)
  {
    id: 'm07', chapter: 'push', title: '7. Gentle Push',
    mission: 'Meet the Repulsor Ring! Place it below the marble to push it up over the barrier.',
    hint: 'Set the Repulsor below the marble’s path near x=220 so it nudges the marble cleanly over the wall.',
    fact: 'Like magnetic poles (North facing North) push each other apart with a crisp repelling force!',
    start: { x: 65, y: 270 }, launch: { vx: 205, vy: 0 }, goal: { x: 555, y: 120 },
    walls: [{ x: 310, y: 200, w: 28, h: 186 }], pegs: [], hazards: [], fixed: [],
    tray: [{ type: 'repel', angle: 0 }],
  },
  {
    id: 'm08', chapter: 'push', title: '8. Dodge the Pit',
    mission: 'Avoid the dark pit trap in the center and glide into the brass cup.',
    hint: 'Put the Repulsor right next to the pit to act like a force-field bumper!',
    fact: 'Maglev trains float above their tracks using strong magnetic repulsion — zero wheels needed!',
    start: { x: 65, y: 200 }, launch: { vx: 210, vy: 0 }, goal: { x: 560, y: 200 },
    walls: [], pegs: [], hazards: [{ x: 315, y: 200, r: 28 }], fixed: [],
    tray: [{ type: 'repel', angle: 0 }, { type: 'bar', angle: 0 }],
  },
  {
    id: 'm09', chapter: 'push', title: '9. Push-Pull Alley',
    mission: 'Combine a Repulsor and a Bar Magnet to steer through the S-curve.',
    hint: 'Use the Repulsor to push away from the first trap, then the Bar Magnet to pull around the second wall.',
    fact: 'Engineers mix attraction and repulsion to steer beams of tiny particles inside science labs.',
    start: { x: 64, y: 95 }, launch: { vx: 200, vy: 10 }, goal: { x: 560, y: 310 },
    walls: [{ x: 225, y: 14, w: 26, h: 205 }, { x: 405, y: 175, w: 26, h: 211 }],
    pegs: [], hazards: [{ x: 315, y: 295, r: 22 }], fixed: [],
    tray: [{ type: 'repel', angle: 0 }, { type: 'bar', angle: 45 }, { type: 'repel', angle: 0 }],
  },
  {
    id: 'm10', chapter: 'push', title: '10. Bumper Cushion',
    mission: 'Bounce softly off magnetic cushions to curve around the hazard pair.',
    hint: 'Place Repulsors to bank the marble around the upper corridor, then pull it down.',
    fact: 'Because magnetic fields have no hard edges, a repulsor acts like an invisible springy pillow.',
    start: { x: 64, y: 310 }, launch: { vx: 220, vy: -60 }, goal: { x: 560, y: 300 },
    walls: [], pegs: [],
    hazards: [{ x: 270, y: 225, r: 26 }, { x: 390, y: 225, r: 26 }],
    fixed: [],
    tray: [{ type: 'repel', angle: 0 }, { type: 'repel', angle: 0 }, { type: 'bar', angle: 90 }],
  },
  {
    id: 'm11', chapter: 'push', title: '11. Stuck Magnet!',
    mission: 'A fixed red magnet sits in the middle trying to trap your marble! Push past it.',
    hint: 'Place a Repulsor opposite the fixed magnet so the marble escapes its pull and reaches the cup.',
    fact: 'When two opposite forces balance out, a marble glides straight through the calm point between them!',
    start: { x: 65, y: 200 }, launch: { vx: 210, vy: 0 }, goal: { x: 565, y: 200 },
    walls: [], pegs: [], hazards: [{ x: 320, y: 315, r: 24 }],
    fixed: [{ type: 'strong', x: 320, y: 268, angle: 0 }],
    tray: [{ type: 'repel', angle: 0 }, { type: 'bar', angle: 0 }],
  },
  {
    id: 'm12', chapter: 'push', title: '12. The Labyrinth',
    mission: 'Navigate the zigzag wooden corridor using push and pull together.',
    hint: 'Push the marble up the first turn with the Repulsor, then guide it right and down with magnets.',
    fact: 'Every magnet is a dipole — even if you cut a bar magnet in half, each half gets a new North and South!',
    start: { x: 64, y: 330 }, launch: { vx: 205, vy: 0 }, goal: { x: 565, y: 85 },
    walls: [
      { x: 195, y: 150, w: 24, h: 236 },
      { x: 345, y: 14, w: 24, h: 235 },
      { x: 470, y: 165, w: 24, h: 221 },
    ],
    pegs: [], hazards: [], fixed: [],
    tray: [{ type: 'repel', angle: 0 }, { type: 'strong', angle: 0 }, { type: 'bar', angle: 90 }],
  },

  // ---- Chapter 3: Electromagnets (12..17)
  {
    id: 'm13', chapter: 'electro', title: '13. Switch It Off!',
    mission: 'Pull the marble up with the Electromagnet — then click it (or press Space) to release it into the cup!',
    hint: 'Place the Electromagnet above the middle. Launch with it ON, then switch it OFF once the marble aims at the cup!',
    fact: 'Electromagnets only become magnetic when electricity flows through their coiled wire!',
    start: { x: 64, y: 295 }, launch: { vx: 195, vy: 0 }, goal: { x: 560, y: 105 },
    walls: [{ x: 340, y: 195, w: 26, h: 191 }], pegs: [], hazards: [], fixed: [],
    tray: [{ type: 'electro', angle: 0, on: true }],
  },
  {
    id: 'm14', chapter: 'electro', title: '14. Catch & Release',
    mission: 'Use the Electromagnet to swing the marble around the corner, then cut power to shoot straight!',
    hint: 'Keep the Electromagnet ON as the marble approaches the turn, then tap OFF right as it points down toward the cup.',
    fact: 'Scrapyard cranes use giant electromagnets to lift cars and switch off to drop them cleanly.',
    start: { x: 70, y: 90 }, launch: { vx: 215, vy: 0 }, goal: { x: 530, y: 325 },
    walls: [{ x: 14, y: 175, w: 330, h: 24 }], pegs: [], hazards: [{ x: 470, y: 90, r: 24 }], fixed: [],
    tray: [{ type: 'electro', angle: 90, on: true }, { type: 'bar', angle: 0 }],
  },
  {
    id: 'm15', chapter: 'electro', title: '15. Relay Race',
    mission: 'Two Electromagnets! Hand the marble from the first coil to the second.',
    hint: 'Start with Coil 1 ON and Coil 2 OFF (or toggle both mid-flight) to bend cleanly through the gap.',
    fact: 'Electric motors spin by switching electromagnets ON and OFF hundreds of times every second!',
    start: { x: 64, y: 200 }, launch: { vx: 190, vy: 45 }, goal: { x: 565, y: 190 },
    walls: [{ x: 250, y: 185, w: 26, h: 201 }, { x: 420, y: 14, w: 26, h: 195 }],
    pegs: [], hazards: [], fixed: [],
    tray: [{ type: 'electro', angle: 0, on: true }, { type: 'electro', angle: 0, on: true }],
  },
  {
    id: 'm16', chapter: 'electro', title: '16. Late Power-Up',
    mission: 'Start with the Electromagnet OFF so you clear the wall, then flick it ON at the last moment!',
    hint: 'Click the Electromagnet to start OFF, place it near the goal cup, launch, and tap ON once the marble passes the wall.',
    fact: 'Switching an electromagnet on creates a magnetic field almost instantly — at nearly the speed of light!',
    start: { x: 64, y: 115 }, launch: { vx: 225, vy: 0 }, goal: { x: 450, y: 315 },
    walls: [{ x: 270, y: 175, w: 26, h: 211 }], pegs: [], hazards: [{ x: 565, y: 115, r: 24 }], fixed: [],
    tray: [{ type: 'electro', angle: 90, on: false }],
  },
  {
    id: 'm17', chapter: 'electro', title: '17. Twin Coils & Pit',
    mission: 'Steer over the pit with Repulsor + Electromagnet timing.',
    hint: 'Let the Repulsor lift you past the pit, then pulse the Electromagnet to land in the cup.',
    fact: 'Doorbells, speakers, and headphones all have tiny electromagnets vibrating to make sound!',
    start: { x: 64, y: 280 }, launch: { vx: 210, vy: -15 }, goal: { x: 555, y: 285 },
    walls: [], pegs: [{ x: 315, y: 115, r: 18 }], hazards: [{ x: 315, y: 270, r: 28 }], fixed: [],
    tray: [{ type: 'repel', angle: 0 }, { type: 'electro', angle: 0, on: true }],
  },
  {
    id: 'm18', chapter: 'electro', title: '18. Orbital Drop',
    mission: 'Swing behind the central island and turn off power to drop straight into the goal!',
    hint: 'Place the Electromagnet to pull the marble around the right side, then switch OFF so it glides left into the cup.',
    fact: 'A coiled wire with an iron core inside makes an electromagnet hundreds of times stronger than bare wire.',
    start: { x: 85, y: 90 }, launch: { vx: 225, vy: 0 }, goal: { x: 230, y: 305 },
    walls: [{ x: 165, y: 170, w: 250, h: 26 }], pegs: [], hazards: [{ x: 555, y: 310, r: 24 }], fixed: [],
    tray: [{ type: 'electro', angle: 90, on: true }, { type: 'bar', angle: 0 }],
  },

  // ---- Chapter 4: Iron Shields & Mastery (18..23)
  {
    id: 'm19', chapter: 'shields', title: '19. Shadow of Iron',
    mission: 'A fixed Super Magnet is pulling your marble into the pit! Block its field with an Iron Shield.',
    hint: 'Slide the Iron Shield right between the fixed magnet and the marble’s path — watch the iron filings go calm behind it!',
    fact: 'Soft iron and mu-metal soak up magnetic field lines, creating a quiet shielded zone behind them!',
    start: { x: 62, y: 185 }, launch: { vx: 215, vy: 0 }, goal: { x: 565, y: 185 },
    walls: [], pegs: [], hazards: [{ x: 320, y: 305, r: 26 }],
    fixed: [{ type: 'strong', x: 320, y: 255, angle: 0 }],
    tray: [{ type: 'shield', angle: 0 }],
  },
  {
    id: 'm20', chapter: 'shields', title: '20. Safe Passage',
    mission: 'Two fixed magnets guard the narrow bridge. Shield one side and glide across!',
    hint: 'Place your Iron Shield to block the stronger magnet, or tilt two shields to form a quiet corridor.',
    fact: 'MRI machines and compasses use iron shielding so stray magnetic fields do not confuse nearby tools.',
    start: { x: 64, y: 200 }, launch: { vx: 215, vy: 0 }, goal: { x: 565, y: 200 },
    walls: [], pegs: [],
    hazards: [{ x: 255, y: 90, r: 22 }, { x: 385, y: 310, r: 22 }],
    fixed: [{ type: 'strong', x: 255, y: 138, angle: 0 }, { type: 'strong', x: 385, y: 262, angle: 0 }],
    tray: [{ type: 'shield', angle: 0 }, { type: 'shield', angle: 0 }],
  },
  {
    id: 'm21', chapter: 'shields', title: '21. Half-Shielded Turn',
    mission: 'Use the fixed magnet to curve left, then shield it so it does not yank you back!',
    hint: 'Place the shield on the far side of the fixed magnet so it pulls the marble early, then stops pulling once past!',
    fact: 'Iron shields do not destroy magnetism — they redirect the field lines safely through the metal.',
    start: { x: 64, y: 300 }, launch: { vx: 200, vy: 0 }, goal: { x: 560, y: 100 },
    walls: [{ x: 315, y: 210, w: 26, h: 176 }], pegs: [], hazards: [],
    fixed: [{ type: 'strong', x: 235, y: 140, angle: 0 }],
    tray: [{ type: 'shield', angle: 90 }, { type: 'bar', angle: 0 }],
  },
  {
    id: 'm22', chapter: 'shields', title: '22. Shielded Slingshot',
    mission: 'Block the trap magnet, then pull cleanly around the wooden wall into the brass cup.',
    hint: 'Shield the bottom trap magnet first, then use your Bar Magnet to steer into the upper right cup.',
    fact: 'Earth itself is a giant magnet — its field shields our whole planet from solar wind particles!',
    start: { x: 64, y: 245 }, launch: { vx: 210, vy: -15 }, goal: { x: 560, y: 95 },
    walls: [{ x: 365, y: 175, w: 26, h: 211 }], pegs: [],
    hazards: [{ x: 215, y: 335, r: 24 }],
    fixed: [{ type: 'strong', x: 215, y: 285, angle: 0 }],
    tray: [{ type: 'shield', angle: 0 }, { type: 'strong', angle: -20 }],
  },
  {
    id: 'm23', chapter: 'shields', title: '23. Magnetic Gauntlet',
    mission: 'Combine Iron Shield, Repulsor, and Electromagnet to clear the gauntlet!',
    hint: 'Shield the first fixed magnet, push past the pit with the Repulsor, and pull home with the Electromagnet.',
    fact: 'Birds, sea turtles, and honeybees can actually sense Earth’s magnetic field to find their way home!',
    start: { x: 62, y: 110 }, launch: { vx: 210, vy: 10 }, goal: { x: 565, y: 310 },
    walls: [{ x: 305, y: 14, w: 24, h: 170 }],
    pegs: [], hazards: [{ x: 185, y: 235, r: 22 }, { x: 435, y: 185, r: 22 }],
    fixed: [{ type: 'strong', x: 185, y: 188, angle: 0 }],
    tray: [{ type: 'shield', angle: 0 }, { type: 'repel', angle: 0 }, { type: 'electro', angle: 45, on: true }],
  },
  {
    id: 'm24', chapter: 'shields', title: '24. Grand Master Lab',
    mission: 'The final challenge! Guide the steel marble through every obstacle into the Master Cup.',
    hint: 'Shield the upper trap magnet, bounce around the pegs, and switch the Electromagnet at just the right moment!',
    fact: 'Congratulations, Magnet Scientist! You have mastered attraction, repulsion, electromagnets, and shielding.',
    start: { x: 62, y: 310 }, launch: { vx: 215, vy: -25 }, goal: { x: 565, y: 90 },
    walls: [
      { x: 220, y: 175, w: 24, h: 211 },
      { x: 410, y: 14, w: 24, h: 180 },
    ],
    pegs: [{ x: 320, y: 130, r: 16 }],
    hazards: [{ x: 320, y: 310, r: 24 }, { x: 510, y: 295, r: 24 }],
    fixed: [{ type: 'strong', x: 320, y: 262, angle: 0 }],
    tray: [
      { type: 'shield', angle: 0 },
      { type: 'repel', angle: 0 },
      { type: 'electro', angle: 0, on: true },
      { type: 'bar', angle: -30 },
    ],
  },
];
