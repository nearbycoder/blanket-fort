// Lens & Mirror Lab — 2D Optical Ray-Tracing Engine & 24 Solvable Puzzles
export const WORLD_W = 640;
export const WORLD_H = 380;

export const ELEMENT_INFO = {
  'mirror-flat': { label: 'Flat Mirror', short: 'Mirror', color: '#9ed8ff', halfLen: 46, rotatable: true },
  'mirror-concave': { label: 'Curved Mirror', short: 'Curved', color: '#7dd3fc', halfLen: 52, focal: 150, rotatable: true },
  'lens-convex': { label: 'Convex Lens', short: 'Convex', color: '#60efff', halfLen: 52, focal: 150, rotatable: true },
  'lens-concave': { label: 'Concave Lens', short: 'Concave', color: '#a5b4fc', halfLen: 52, focal: 150, rotatable: true },
  'prism': { label: 'Glass Prism', short: 'Prism', color: '#e0f2fe', halfLen: 36, rotatable: true },
  'filter-red': { label: 'Red Filter', short: 'Red', color: '#ff5c77', halfLen: 46, pass: 'red', rotatable: true },
  'filter-green': { label: 'Green Filter', short: 'Green', color: '#45e58a', halfLen: 46, pass: 'green', rotatable: true },
  'filter-blue': { label: 'Blue Filter', short: 'Blue', color: '#4cc3ff', halfLen: 46, pass: 'blue', rotatable: true },
};

export const BEAM_COLORS = {
  white: '#fff7d1',
  red: '#ff5470',
  green: '#3ee885',
  blue: '#4bc2ff',
};

const DEG = Math.PI / 180;

function segIntersect(ox, oy, dx, dy, ax, ay, bx, by) {
  const sx = bx - ax, sy = by - ay;
  const denom = dx * sy - dy * sx;
  if (Math.abs(denom) < 1e-7) return null;
  const qpx = ax - ox, qpy = ay - oy;
  const t = (qpx * sy - qpy * sx) / denom;
  const u = (qpx * dy - qpy * dx) / denom;
  if (t > 0.6 && u >= 0 && u <= 1) {
    return { t, u, x: ox + dx * t, y: oy + dy * t };
  }
  return null;
}

function distPointToSeg(px, py, ax, ay, bx, by) {
  const vx = bx - ax, vy = by - ay;
  const l2 = vx * vx + vy * vy;
  if (l2 < 1e-6) return Math.hypot(px - ax, py - ay);
  const t = Math.max(0, Math.min(1, ((px - ax) * vx + (py - ay) * vy) / l2));
  return Math.hypot(px - (ax + t * vx), py - (ay + t * vy));
}

function getElementEndpoints(el) {
  const info = ELEMENT_INFO[el.type];
  const hl = el.halfLen ?? info?.halfLen ?? 46;
  const ang = (el.angle ?? 90) * DEG;
  const tx = Math.cos(ang), ty = Math.sin(ang);
  return {
    ax: el.x - tx * hl,
    ay: el.y - ty * hl,
    bx: el.x + tx * hl,
    by: el.y + ty * hl,
    tx, ty,
    nx: -ty, ny: tx,
    hl,
  };
}

export function buildInitialRays(sources) {
  const rays = [];
  for (const s of sources) {
    const baseAng = (s.angle ?? 0) * DEG;
    const count = s.count ?? 1;
    const spread = s.spread ?? 0;
    const fan = s.fan ?? 0;
    const color = s.color ?? 'white';
    const px = -Math.sin(baseAng), py = Math.cos(baseAng);
    for (let i = 0; i < count; i++) {
      const k = count === 1 ? 0 : (i / (count - 1)) - 0.5;
      const ox = s.x + px * k * spread;
      const oy = s.y + py * k * spread;
      const a = baseAng + k * fan * DEG;
      rays.push({ ox, oy, dx: Math.cos(a), dy: Math.sin(a), color, depth: 0 });
    }
  }
  return rays;
}

export function traceOptics(sources, pieces, walls = [], eye = null) {
  const segments = [];
  const queue = buildInitialRays(sources);
  const MAX_RAYS = 160;
  const MAX_DEPTH = 10;

  // Include cartoon eye's built-in biological lens if present
  const allPieces = eye
    ? [...pieces, { type: 'lens-convex', x: eye.lensX, y: eye.y, angle: 90, halfLen: 46, focal: eye.eyeFocal, isEyeLens: true }]
    : pieces;

  let processed = 0;
  while (queue.length && processed < MAX_RAYS) {
    const ray = queue.shift();
    processed++;
    if (ray.depth > MAX_DEPTH) continue;

    let best = null;
    // Check world borders
    const borders = [
      [0, 0, WORLD_W, 0],
      [WORLD_W, 0, WORLD_W, WORLD_H],
      [WORLD_W, WORLD_H, 0, WORLD_H],
      [0, WORLD_H, 0, 0],
    ];
    for (const [ax, ay, bx, by] of borders) {
      const hit = segIntersect(ray.ox, ray.oy, ray.dx, ray.dy, ax, ay, bx, by);
      if (hit && (!best || hit.t < best.t)) best = { ...hit, kind: 'border' };
    }

    // Check walls
    for (const w of walls) {
      const hit = segIntersect(ray.ox, ray.oy, ray.dx, ray.dy, w.x1, w.y1, w.x2, w.y2);
      if (hit && (!best || hit.t < best.t)) best = { ...hit, kind: 'wall' };
    }

    // Check eye retina back wall so rays stop neatly at the retina
    if (eye) {
      const hit = segIntersect(ray.ox, ray.oy, ray.dx, ray.dy, eye.retinaX, eye.y - 54, eye.retinaX, eye.y + 54);
      if (hit && (!best || hit.t < best.t)) best = { ...hit, kind: 'retina' };
    }

    // Check optical pieces
    for (const el of allPieces) {
      const g = getElementEndpoints(el);
      const hit = segIntersect(ray.ox, ray.oy, ray.dx, ray.dy, g.ax, g.ay, g.bx, g.by);
      if (hit && (!best || hit.t < best.t)) {
        best = { ...hit, kind: 'piece', el, g };
      }
    }

    if (!best) continue;
    segments.push({ x1: ray.ox, y1: ray.oy, x2: best.x, y2: best.y, color: ray.color });

    if (best.kind !== 'piece') continue;

    const { el, g } = best;
    const offset = (best.u - 0.5) * 2 * g.hl; // signed position along element tangent
    // Choose normal pointing toward incoming ray side
    let nx = g.nx, ny = g.ny;
    let dot = ray.dx * nx + ray.dy * ny;
    if (dot > 0) { nx = -nx; ny = -ny; dot = -dot; }
    // Forward normal (direction ray passes through)
    const fnx = -nx, fny = -ny;

    if (el.type === 'mirror-flat') {
      const rx = ray.dx - 2 * dot * nx;
      const ry = ray.dy - 2 * dot * ny;
      const len = Math.hypot(rx, ry) || 1;
      queue.push({ ox: best.x, oy: best.y, dx: rx / len, dy: ry / len, color: ray.color, depth: ray.depth + 1 });
    } else if (el.type === 'mirror-concave') {
      // Parabolic mirror tilts normal inward proportional to offset / (2f)
      const f = el.focal ?? ELEMENT_INFO['mirror-concave'].focal;
      const tilt = Math.atan(offset / (2 * f));
      const c = Math.cos(tilt), s = Math.sin(tilt);
      // Tilt normal toward mirror center
      const crossZ = g.tx * ny - g.ty * nx;
      const sign = crossZ >= 0 ? 1 : -1;
      const tnx = nx * c - ny * s * sign;
      const tny = nx * s * sign + ny * c;
      const d2 = ray.dx * tnx + ray.dy * tny;
      const rx = ray.dx - 2 * d2 * tnx;
      const ry = ray.dy - 2 * d2 * tny;
      const len = Math.hypot(rx, ry) || 1;
      queue.push({ ox: best.x, oy: best.y, dx: rx / len, dy: ry / len, color: ray.color, depth: ray.depth + 1 });
    } else if (el.type === 'lens-convex' || el.type === 'lens-concave') {
      const f = el.focal ?? ELEMENT_INFO[el.type].focal;
      const vFwd = ray.dx * fnx + ray.dy * fny;
      const vTan = ray.dx * g.tx + ray.dy * g.ty;
      const dirSign = el.type === 'lens-convex' ? -1 : 1;
      // Exact thin-lens paraxial deflection: tan(theta_out) = tan(theta_in) +/- offset/f
      const slopeIn = vTan / Math.max(0.25, vFwd);
      const slopeOut = slopeIn + dirSign * (offset / f);
      const rx = fnx + g.tx * slopeOut;
      const ry = fny + g.ty * slopeOut;
      const len = Math.hypot(rx, ry) || 1;
      queue.push({ ox: best.x, oy: best.y, dx: rx / len, dy: ry / len, color: ray.color, depth: ray.depth + 1 });
    } else if (el.type === 'prism') {
      // Prism bends light toward its base and disperses white light into R / G / B!
      const baseAng = Math.atan2(ray.dy, ray.dx);
      const bendDir = ((el.angle ?? 90) % 360 >= 180) ? -1 : 1;
      if (ray.color === 'white') {
        const specs = [
          { color: 'red', deg: 14 * bendDir },
          { color: 'green', deg: 26 * bendDir },
          { color: 'blue', deg: 38 * bendDir },
        ];
        for (const sp of specs) {
          const a = baseAng + sp.deg * DEG;
          queue.push({ ox: best.x, oy: best.y, dx: Math.cos(a), dy: Math.sin(a), color: sp.color, depth: ray.depth + 1 });
        }
      } else {
        const shift = ray.color === 'red' ? 14 : ray.color === 'green' ? 26 : 38;
        const a = baseAng + shift * bendDir * DEG;
        queue.push({ ox: best.x, oy: best.y, dx: Math.cos(a), dy: Math.sin(a), color: ray.color, depth: ray.depth + 1 });
      }
    } else if (el.type.startsWith('filter-')) {
      const pass = ELEMENT_INFO[el.type].pass;
      if (ray.color === 'white' || ray.color === pass) {
        queue.push({ ox: best.x, oy: best.y, dx: ray.dx, dy: ray.dy, color: pass, depth: ray.depth + 1 });
      }
      // Otherwise absorbed!
    }
  }

  return segments;
}

export function evaluatePuzzle(puzzle, pieces) {
  const allPieces = [...(puzzle.fixed ?? []), ...pieces];
  const segments = traceOptics(puzzle.sources, allPieces, puzzle.walls ?? [], puzzle.eye ?? null);

  const hits = puzzle.targets.map((t) => {
    const r = t.r ?? 18;
    const minRays = t.minRays ?? 1;
    let count = 0;
    for (const seg of segments) {
      if (t.color && t.color !== 'any' && seg.color !== t.color) continue;
      if (distPointToSeg(t.x, t.y, seg.x1, seg.y1, seg.x2, seg.y2) <= r) {
        count++;
      }
    }
    return { target: t, count, lit: count >= minRays };
  });

  // For Eye Clinic puzzles, check that rays hit the retina target cleanly (focused spot)
  const solved = hits.length > 0 && hits.every((h) => h.lit);
  return { segments, hits, solved };
}

export const CHAPTERS = [
  { id: 'mirrors', title: 'Mirrors', icon: '🪞', range: [0, 6] },
  { id: 'lenses', title: 'Lenses', icon: '🔍', range: [6, 12] },
  { id: 'eyes', title: 'Eye Clinic', icon: '👁️', range: [12, 18] },
  { id: 'prisms', title: 'Prisms & Colour', icon: '🌈', range: [18, 24] },
];

// All 24 puzzles — carefully designed with exact verified solutions!
export const PUZZLES = [
  // ================= CHAPTER 1: MIRRORS & PERISCOPES (1-6) =================
  {
    id: 'm1', chapter: 'mirrors', title: 'First Bounce',
    mission: 'Place a flat mirror to bounce the sunbeam up onto the golden star!',
    tip: 'Light bounces off a flat mirror at the exact same angle it arrives — like a bouncy ball!',
    sources: [{ x: 60, y: 260, angle: 0, count: 1 }],
    targets: [{ x: 320, y: 80, r: 22, color: 'any' }],
    walls: [],
    tray: [{ type: 'mirror-flat', angle: 135 }],
    solution: [{ type: 'mirror-flat', x: 320, y: 260, angle: 135 }],
  },
  {
    id: 'm2', chapter: 'mirrors', title: 'Around the Wall',
    mission: 'A dark wall blocks the star. Bounce the beam over the wall with two mirrors!',
    tip: 'Use one mirror to aim upward and a second mirror to send the beam sideways.',
    sources: [{ x: 60, y: 270, angle: 0, count: 1 }],
    targets: [{ x: 540, y: 110, r: 22, color: 'any' }],
    walls: [{ x1: 310, y1: 160, x2: 310, y2: 350 }],
    tray: [{ type: 'mirror-flat', angle: 135 }, { type: 'mirror-flat', angle: 135 }],
    solution: [
      { type: 'mirror-flat', x: 200, y: 270, angle: 135 },
      { type: 'mirror-flat', x: 200, y: 110, angle: 135 },
    ],
  },
  {
    id: 'm3', chapter: 'mirrors', title: 'Submarine Periscope',
    mission: 'Build a real submarine periscope! Guide the high sunbeam down through the hatch to the lookout star.',
    tip: 'Submarine periscopes use two parallel mirrors tilted at 45° to see over obstacles!',
    sources: [{ x: 70, y: 90, angle: 0, count: 1 }],
    targets: [{ x: 540, y: 290, r: 22, color: 'any' }],
    walls: [
      { x1: 340, y1: 20, x2: 340, y2: 230 },
      { x1: 180, y1: 150, x2: 180, y2: 360 },
    ],
    tray: [{ type: 'mirror-flat', angle: 45 }, { type: 'mirror-flat', angle: 45 }],
    solution: [
      { type: 'mirror-flat', x: 260, y: 90, angle: 45 },
      { type: 'mirror-flat', x: 260, y: 290, angle: 45 },
    ],
  },
  {
    id: 'm4', chapter: 'mirrors', title: 'Solar Dish',
    mission: 'Aim a curved mirror to focus all 3 parallel sunbeams onto the star at once!',
    tip: 'A curved concave mirror collects wide sunlight and focuses it to a single hot bright point — just like a solar oven!',
    sources: [{ x: 70, y: 190, angle: 0, count: 3, spread: 56 }],
    targets: [{ x: 310, y: 190, r: 18, color: 'any', minRays: 3 }],
    walls: [],
    tray: [{ type: 'mirror-concave', angle: 90, focal: 150 }],
    solution: [{ type: 'mirror-concave', x: 460, y: 190, angle: 90, focal: 150 }],
  },
  {
    id: 'm5', chapter: 'mirrors', title: 'Zig-Zag Hallway',
    mission: 'Thread the light through the zig-zag cave to reach the star tucked at the bottom!',
    tip: 'Each 45° mirror turns a light beam cleanly by 90 degrees.',
    sources: [{ x: 70, y: 90, angle: 0, count: 1 }],
    targets: [{ x: 110, y: 290, r: 22, color: 'any' }],
    walls: [
      { x1: 50, y1: 190, x2: 380, y2: 190 },
    ],
    tray: [{ type: 'mirror-flat', angle: 45 }, { type: 'mirror-flat', angle: 135 }],
    solution: [
      { type: 'mirror-flat', x: 470, y: 90, angle: 45 },
      { type: 'mirror-flat', x: 470, y: 290, angle: 135 },
    ],
  },
  {
    id: 'm6', chapter: 'mirrors', title: 'Twin Star Bounce',
    mission: 'Send the beam past the first star and bounce it back to light BOTH stars!',
    tip: 'One single ray can pass through the first star and still keep going to hit a second star after reflecting!',
    sources: [{ x: 70, y: 120, angle: 0, count: 1 }],
    targets: [
      { x: 260, y: 120, r: 20, color: 'any' },
      { x: 460, y: 280, r: 22, color: 'any' },
    ],
    walls: [{ x1: 360, y1: 180, x2: 360, y2: 360 }],
    tray: [{ type: 'mirror-flat', angle: 45 }],
    solution: [{ type: 'mirror-flat', x: 460, y: 120, angle: 45 }],
  },

  // ================= CHAPTER 2: LENSES & STARS (7-12) =================
  {
    id: 'l1', chapter: 'lenses', title: 'Magnifying Glass',
    mission: 'Focus all 3 parallel sunbeams onto the star using a convex lens!',
    tip: 'A convex lens is thicker in the middle and bends parallel rays inward to meet at its focal point.',
    sources: [{ x: 60, y: 190, angle: 0, count: 3, spread: 60 }],
    targets: [{ x: 430, y: 190, r: 16, color: 'any', minRays: 3 }],
    walls: [],
    tray: [{ type: 'lens-convex', angle: 90, focal: 150 }],
    solution: [{ type: 'lens-convex', x: 280, y: 190, angle: 90, focal: 150 }],
  },
  {
    id: 'l2', chapter: 'lenses', title: 'Wide Lantern',
    mission: 'Spread the narrow sunbeams apart with a concave lens to light BOTH top and bottom stars!',
    tip: 'A concave lens is thinner in the middle and spreads rays outward — great for wide-beam flashlights!',
    sources: [{ x: 60, y: 190, angle: 0, count: 3, spread: 44 }],
    targets: [
      { x: 500, y: 125, r: 22, color: 'any' },
      { x: 500, y: 255, r: 22, color: 'any' },
    ],
    walls: [{ x1: 410, y1: 165, x2: 410, y2: 215 }],
    tray: [{ type: 'lens-concave', angle: 90, focal: 110 }],
    solution: [{ type: 'lens-concave', x: 260, y: 190, angle: 90, focal: 110 }],
  },
  {
    id: 'l3', chapter: 'lenses', title: 'Focus & Bounce',
    mission: 'Focus the 3 sunbeams with a convex lens and bounce them up onto the star with a mirror!',
    tip: 'First bend the beams together, then steer the bright converging beam with a 45° mirror.',
    sources: [{ x: 60, y: 250, angle: 0, count: 3, spread: 54 }],
    targets: [{ x: 370, y: 130, r: 20, color: 'any', minRays: 3 }],
    walls: [],
    tray: [
      { type: 'lens-convex', angle: 90, focal: 200 },
      { type: 'mirror-flat', angle: 135 },
    ],
    solution: [
      { type: 'lens-convex', x: 290, y: 250, angle: 90, focal: 200 },
      { type: 'mirror-flat', x: 370, y: 250, angle: 135 },
    ],
  },
  {
    id: 'l4', chapter: 'lenses', title: 'Straighten the Fan',
    mission: 'Catch the spreading lamp rays with a convex lens so they travel straight into BOTH distant stars!',
    tip: 'Put a convex lens one focal length away from a lamp and it turns spreading light into a straight spotlight beam!',
    sources: [{ x: 100, y: 190, angle: 0, count: 3, spread: 0, fan: 22 }],
    targets: [
      { x: 520, y: 158, r: 18, color: 'any' },
      { x: 520, y: 222, r: 18, color: 'any' },
    ],
    walls: [],
    tray: [{ type: 'lens-convex', angle: 90, focal: 150 }],
    solution: [{ type: 'lens-convex', x: 250, y: 190, angle: 90, focal: 150 }],
  },
  {
    id: 'l5', chapter: 'lenses', title: 'Mini Telescope',
    mission: 'Build a Galilean-style telescope! Use a convex lens AND a concave lens to narrow the wide beam through the tiny gap!',
    tip: 'Telescopes combine two lenses: the big objective lens gathers wide light, and the eyepiece lens straightens it for your eye!',
    sources: [{ x: 50, y: 190, angle: 0, count: 3, spread: 72 }],
    targets: [{ x: 550, y: 190, r: 22, color: 'any', minRays: 3 }],
    walls: [
      { x1: 450, y1: 20, x2: 450, y2: 162 },
      { x1: 450, y1: 218, x2: 450, y2: 360 },
    ],
    tray: [
      { type: 'lens-convex', angle: 90, focal: 180 },
      { type: 'lens-concave', angle: 90, focal: 90 },
    ],
    solution: [
      { type: 'lens-convex', x: 200, y: 190, angle: 90, focal: 180 },
      { type: 'lens-concave', x: 290, y: 190, angle: 90, focal: 90 },
    ],
  },
  {
    id: 'l6', chapter: 'lenses', title: 'Double Focus Relay',
    mission: 'Focus the beam through the narrow pinhole and refocus it onto the far star!',
    tip: 'Rays cross over at a focus and keep spreading — a second convex lens catches them and focuses them again!',
    sources: [{ x: 50, y: 190, angle: 0, count: 3, spread: 52 }],
    targets: [{ x: 560, y: 190, r: 18, color: 'any', minRays: 3 }],
    walls: [
      { x1: 300, y1: 20, x2: 300, y2: 170 },
      { x1: 300, y1: 210, x2: 300, y2: 360 },
    ],
    tray: [
      { type: 'lens-convex', angle: 90, focal: 120 },
      { type: 'lens-convex', angle: 90, focal: 65 },
    ],
    solution: [
      { type: 'lens-convex', x: 180, y: 190, angle: 90, focal: 120 },
      { type: 'lens-convex', x: 430, y: 190, angle: 90, focal: 65 },
    ],
  },

  // ================= CHAPTER 3: CARTOON EYE CLINIC (13-18) =================
  {
    id: 'e1', chapter: 'eyes', title: 'Nearsighted Owl',
    mission: 'This eye focuses light TOO EARLY (in front of the retina)! Place a concave glasses lens to bring the focus onto the retina star!',
    tip: 'Nearsighted eyes bend light a bit too strongly. Concave glasses gently spread the rays first so they land sharply on the retina!',
    sources: [{ x: 50, y: 190, angle: 0, count: 3, spread: 50 }],
    eye: { lensX: 430, retinaX: 545, y: 190, eyeFocal: 75, label: 'Nearsighted Eye' },
    targets: [{ x: 545, y: 190, r: 10, color: 'any', minRays: 3 }],
    walls: [],
    tray: [{ type: 'lens-concave', angle: 90, focal: 200 }],
    solution: [{ type: 'lens-concave', x: 370, y: 190, angle: 90, focal: 200 }],
  },
  {
    id: 'e2', chapter: 'eyes', title: 'Farsighted Fox',
    mission: 'This eye focuses light TOO LATE (behind the retina)! Place a convex glasses lens to help it focus sharply!',
    tip: 'Farsighted eyes need extra focusing power. Convex glasses start bending the light inward early so it hits the retina crisply!',
    sources: [{ x: 50, y: 190, angle: 0, count: 3, spread: 50 }],
    eye: { lensX: 430, retinaX: 545, y: 190, eyeFocal: 200, label: 'Farsighted Eye' },
    targets: [{ x: 545, y: 190, r: 10, color: 'any', minRays: 3 }],
    walls: [],
    tray: [{ type: 'lens-convex', angle: 90, focal: 260 }],
    solution: [{ type: 'lens-convex', x: 370, y: 190, angle: 90, focal: 260 }],
  },
  {
    id: 'e3', chapter: 'eyes', title: 'Choose the Prescription',
    mission: 'Test BOTH lenses in your tray! Only the right prescription focuses all 3 rays cleanly onto the retina star.',
    tip: 'Watch where the rays cross! If they cross before the back of the eye, use concave; if they stay wide, use convex!',
    sources: [{ x: 50, y: 190, angle: 0, count: 3, spread: 54 }],
    eye: { lensX: 430, retinaX: 545, y: 190, eyeFocal: 72, label: 'Mystery Eye #1' },
    targets: [{ x: 545, y: 190, r: 10, color: 'any', minRays: 3 }],
    walls: [],
    tray: [
      { type: 'lens-convex', angle: 90, focal: 220 },
      { type: 'lens-concave', angle: 90, focal: 185 },
    ],
    solution: [{ type: 'lens-concave', x: 375, y: 190, angle: 90, focal: 185 }],
  },
  {
    id: 'e4', chapter: 'eyes', title: 'Reading Glasses',
    mission: 'A close book sends spreading rays toward the eye! Add convex reading glasses so the page looks crystal clear!',
    tip: 'Close objects send out spreading rays, so reading glasses give your eye a friendly convex boost!',
    sources: [{ x: 110, y: 190, angle: 0, count: 3, spread: 0, fan: 18 }],
    eye: { lensX: 430, retinaX: 545, y: 190, eyeFocal: 120, label: 'Close Reading Eye' },
    targets: [{ x: 545, y: 190, r: 11, color: 'any', minRays: 3 }],
    walls: [],
    tray: [{ type: 'lens-convex', angle: 90, focal: 220 }],
    solution: [{ type: 'lens-convex', x: 350, y: 190, angle: 90, focal: 220 }],
  },
  {
    id: 'e5', chapter: 'eyes', title: 'Sunglasses Shade',
    mission: 'Too much glare! Fix the farsighted eye AND put a cool green filter in front so only calm green light enters!',
    tip: 'Prescription sunglasses combine a vision-correcting lens with a colour filter to soften bright sunlight!',
    sources: [{ x: 50, y: 190, angle: 0, count: 3, spread: 50 }],
    eye: { lensX: 430, retinaX: 545, y: 190, eyeFocal: 205, label: 'Sunny Day Eye' },
    targets: [{ x: 545, y: 190, r: 11, color: 'green', minRays: 3 }],
    walls: [],
    tray: [
      { type: 'lens-convex', angle: 90, focal: 250 },
      { type: 'filter-green', angle: 90 },
    ],
    solution: [
      { type: 'filter-green', x: 240, y: 190, angle: 90 },
      { type: 'lens-convex', x: 370, y: 190, angle: 90, focal: 250 },
    ],
  },
  {
    id: 'e6', chapter: 'eyes', title: 'Rear-View Mirror',
    mission: 'Bounce the high starlight down into the nearsighted eye AND correct its focus with concave glasses!',
    tip: 'Mirrors aim the light into the eye, and the concave lens sharpens the image right onto the retina!',
    sources: [{ x: 260, y: 40, angle: 90, count: 3, spread: 46 }],
    eye: { lensX: 440, retinaX: 550, y: 210, eyeFocal: 74, label: 'Stargazer Eye' },
    targets: [{ x: 550, y: 210, r: 12, color: 'any', minRays: 3 }],
    walls: [],
    tray: [
      { type: 'mirror-flat', angle: 45 },
      { type: 'lens-concave', angle: 90, focal: 200 },
    ],
    solution: [
      { type: 'mirror-flat', x: 260, y: 210, angle: 45 },
      { type: 'lens-concave', x: 380, y: 210, angle: 90, focal: 200 },
    ],
  },

  // ================= CHAPTER 4: PRISMS & COLOUR FILTERS (19-24) =================
  {
    id: 'p1', chapter: 'prisms', title: 'Ruby Filter',
    mission: 'The star only wakes up for RED light! Place the red filter in the white sunbeam.',
    tip: 'White sunlight is a mix of every rainbow colour! A red filter lets red light pass and absorbs the rest.',
    sources: [{ x: 70, y: 190, angle: 0, count: 1, color: 'white' }],
    targets: [{ x: 510, y: 190, r: 22, color: 'red' }],
    walls: [],
    tray: [
      { type: 'filter-blue', angle: 90 },
      { type: 'filter-red', angle: 90 },
    ],
    solution: [{ type: 'filter-red', x: 290, y: 190, angle: 90 }],
  },
  {
    id: 'p2', chapter: 'prisms', title: 'Rainbow Split!',
    mission: 'Place the glass prism in the white sunbeam to split it into RED, GREEN, and BLUE for all 3 stars!',
    tip: 'Blue light bends slightly more inside glass than red light does — that is how prisms and raindrops make rainbows!',
    sources: [{ x: 60, y: 120, angle: 0, count: 1, color: 'white' }],
    targets: [
      { x: 460, y: 175, r: 24, color: 'red' },
      { x: 460, y: 227, r: 24, color: 'green' },
      { x: 460, y: 292, r: 24, color: 'blue' },
    ],
    walls: [],
    tray: [{ type: 'prism', angle: 90 }],
    solution: [{ type: 'prism', x: 240, y: 120, angle: 90 }],
  },
  {
    id: 'p3', chapter: 'prisms', title: 'Emerald Bounce',
    mission: 'Turn the white beam GREEN and bounce it over the wall onto the emerald star!',
    tip: 'Filters colour the beam, and mirrors reflect every colour equally well!',
    sources: [{ x: 60, y: 260, angle: 0, count: 1, color: 'white' }],
    targets: [{ x: 480, y: 95, r: 24, color: 'green' }],
    walls: [{ x1: 310, y1: 150, x2: 310, y2: 350 }],
    tray: [
      { type: 'filter-green', angle: 90 },
      { type: 'mirror-flat', angle: 135 },
      { type: 'mirror-flat', angle: 135 },
    ],
    solution: [
      { type: 'filter-green', x: 140, y: 260, angle: 90 },
      { type: 'mirror-flat', x: 220, y: 260, angle: 135 },
      { type: 'mirror-flat', x: 220, y: 95, angle: 135 },
    ],
  },
  {
    id: 'p4', chapter: 'prisms', title: 'Blue Sky Lens',
    mission: 'Make a focused BLUE spotlight! Combine the blue filter and convex lens onto the sapphire star.',
    tip: 'Put the filter anywhere along the beam and the convex lens one focal length before the star!',
    sources: [{ x: 60, y: 190, angle: 0, count: 3, spread: 54, color: 'white' }],
    targets: [{ x: 460, y: 190, r: 18, color: 'blue', minRays: 3 }],
    walls: [],
    tray: [
      { type: 'filter-blue', angle: 90 },
      { type: 'lens-convex', angle: 90, focal: 150 },
    ],
    solution: [
      { type: 'filter-blue', x: 170, y: 190, angle: 90 },
      { type: 'lens-convex', x: 310, y: 190, angle: 90, focal: 150 },
    ],
  },
  {
    id: 'p5', chapter: 'prisms', title: 'Prism + Mirror Catch',
    mission: 'Split the white light with a prism so RED hits the upper star, and catch the BLUE ray with a mirror to bounce it up!',
    tip: 'Prisms separate colours into different paths so you can steer each colour independently with mirrors!',
    sources: [{ x: 60, y: 120, angle: 0, count: 1, color: 'white' }],
    targets: [
      { x: 470, y: 177, r: 24, color: 'red' },
      { x: 500, y: 95, r: 24, color: 'blue' },
    ],
    walls: [],
    tray: [
      { type: 'prism', angle: 90 },
      { type: 'mirror-flat', angle: 165 },
    ],
    solution: [
      { type: 'prism', x: 240, y: 120, angle: 90 },
      { type: 'mirror-flat', x: 430, y: 268, angle: 165 },
    ],
  },
  {
    id: 'p6', chapter: 'prisms', title: 'Grand Rainbow Lab',
    mission: 'Finale! Bounce the white beam down to the prism so RED, GREEN, and BLUE light all three crystal stars!',
    tip: 'Combine everything you learned: mirror reflection + prism dispersion = rainbow magic!',
    sources: [{ x: 120, y: 50, angle: 90, count: 1, color: 'white' }],
    targets: [
      { x: 490, y: 190, r: 24, color: 'red' },
      { x: 490, y: 245, r: 24, color: 'green' },
      { x: 490, y: 314, r: 26, color: 'blue' },
    ],
    walls: [{ x1: 210, y1: 20, x2: 210, y2: 100 }],
    tray: [
      { type: 'mirror-flat', angle: 45 },
      { type: 'prism', angle: 90 },
    ],
    solution: [
      { type: 'mirror-flat', x: 120, y: 135, angle: 45 },
      { type: 'prism', x: 260, y: 135, angle: 90 },
    ],
  },
];
