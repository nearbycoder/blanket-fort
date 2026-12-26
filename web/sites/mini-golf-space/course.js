// Moon Crater Golf — 18 cosmic holes across 3 courses + pure deterministic physics engine.
// Zero DOM dependencies so Node tests can verify every single hole.

export const W = 800;
export const H = 520;
export const BALL_R = 10;
export const CUP_R = 17;
export const MAX_POWER = 720;
export const MAX_SPEED = 780;
export const NORMAL_DRAG = 0.92;
export const ICE_DRAG = 0.22;
export const DUST_DRAG = 3.2;

export const COURSES = [
  {
    id: 'moon',
    name: 'Sea of Tranquillity',
    theme: 'moon',
    desc: 'Silvery craters, bouncy moon rocks, and your first gravity well.',
    colors: { floor: '#4a4a82', floor2: '#5a5a99', wall: '#c7cbff', rim: '#2a2858', dust: '#9b96c4', ice: '#98f0ff' },
    holes: [
      {
        id: 'm1', name: 'Apollo Tee-Off', par: 2,
        hint: 'Drag back from the ball and let go to putt straight for the flag!',
        bounds: { x: 80, y: 150, w: 640, h: 220 },
        tee: [160, 260], cup: [640, 260],
        blocks: [], walls: [], wells: [], portals: [],
        bumpers: [{ x: 400, y: 190, r: 20 }, { x: 400, y: 330, r: 20 }],
        ice: [], dust: [],
      },
      {
        id: 'm2', name: 'Crater Bank Shot', par: 2,
        hint: 'Bounce off the silvery asteroid wall or curve past the moon dust.',
        bounds: { x: 70, y: 90, w: 660, h: 340 },
        tee: [140, 355], cup: [650, 165],
        blocks: [{ x: 350, y: 195, w: 80, h: 235 }],
        walls: [[600, 90, 730, 175]],
        wells: [], portals: [],
        bumpers: [{ x: 260, y: 165, r: 22 }],
        ice: [],
        dust: [{ x: 470, y: 270, w: 130, h: 110 }],
      },
      {
        id: 'm3', name: 'Pinball Meteor', par: 3,
        hint: 'Glowing asteroids bounce your ball with extra zip!',
        bounds: { x: 60, y: 80, w: 680, h: 360 },
        tee: [130, 260], cup: [665, 260],
        blocks: [{ x: 375, y: 200, w: 50, h: 120 }],
        walls: [],
        wells: [], portals: [],
        bumpers: [
          { x: 280, y: 155, r: 24 },
          { x: 280, y: 365, r: 24 },
          { x: 520, y: 155, r: 24 },
          { x: 520, y: 365, r: 24 },
        ],
        ice: [],
        dust: [{ x: 460, y: 220, w: 120, h: 80 }],
      },
      {
        id: 'm4', name: 'Orbit Bend', par: 2,
        hint: 'Mini-planets pull your putt into a smooth cosmic curve!',
        bounds: { x: 60, y: 75, w: 680, h: 370 },
        tee: [130, 340], cup: [660, 340],
        blocks: [{ x: 365, y: 270, w: 70, h: 175 }],
        walls: [],
        wells: [{ x: 400, y: 215, r: 28, pullR: 210, g: 560000, color: '#79c2ff', ring: '#c7ecff' }],
        portals: [],
        bumpers: [],
        ice: [], dust: [],
      },
      {
        id: 'm5', name: 'Wormhole Express', par: 2,
        hint: 'Putt into the glowing cyan portal to pop out near the flag!',
        bounds: { x: 60, y: 75, w: 680, h: 370 },
        tee: [135, 360], cup: [655, 165],
        blocks: [{ x: 375, y: 75, w: 50, h: 255 }],
        walls: [],
        wells: [],
        portals: [{ ax: 245, ay: 165, bx: 535, by: 345, r: 22, color: '#61f4ff' }],
        bumpers: [{ x: 590, y: 270, r: 18 }],
        ice: [],
        dust: [{ x: 170, y: 255, w: 140, h: 60 }],
      },
      {
        id: 'm6', name: 'Tranquillity Ridge', par: 3,
        hint: 'Use the ice strip and planet pull to glide past the twin craters.',
        bounds: { x: 50, y: 65, w: 700, h: 390 },
        tee: [120, 385], cup: [680, 130],
        blocks: [
          { x: 245, y: 215, w: 45, h: 240 },
          { x: 505, y: 65, w: 45, h: 235 },
        ],
        walls: [],
        wells: [{ x: 395, y: 260, r: 26, pullR: 185, g: 460000, color: '#b58cff', ring: '#e8d8ff' }],
        portals: [],
        bumpers: [{ x: 165, y: 135, r: 22 }, { x: 635, y: 385, r: 22 }],
        ice: [{ x: 560, y: 230, w: 170, h: 120 }],
        dust: [{ x: 315, y: 90, w: 160, h: 75 }],
      },
    ],
  },
  {
    id: 'mars',
    name: 'Mars Red Canyons',
    theme: 'mars',
    desc: 'Rusty canyon switchbacks, red dust dunes, and twin slingshot moons.',
    colors: { floor: '#8a3929', floor2: '#a64733', wall: '#f6b18b', rim: '#4c1b16', dust: '#d97f54', ice: '#98f0ff' },
    holes: [
      {
        id: 'r1', name: 'Red Dust Alley', par: 2,
        hint: 'Watch the soft red dust patches—they slow your ball right down.',
        bounds: { x: 65, y: 100, w: 670, h: 320 },
        tee: [130, 260], cup: [665, 260],
        blocks: [],
        walls: [[360, 100, 440, 165], [360, 420, 440, 355]],
        wells: [], portals: [],
        bumpers: [{ x: 400, y: 260, r: 24 }],
        ice: [],
        dust: [{ x: 240, y: 125, w: 110, h: 85 }, { x: 470, y: 310, w: 110, h: 85 }],
      },
      {
        id: 'r2', name: 'Canyon Dogleg', par: 3,
        hint: 'Bank off the angled canyon wall around the sharp corner!',
        bounds: { x: 60, y: 70, w: 680, h: 380 },
        tee: [140, 375], cup: [665, 375],
        blocks: [{ x: 250, y: 220, w: 300, h: 230 }],
        walls: [[60, 150, 155, 70], [645, 70, 740, 150]],
        wells: [], portals: [],
        bumpers: [{ x: 400, y: 145, r: 22 }],
        ice: [{ x: 260, y: 90, w: 280, h: 110 }],
        dust: [],
      },
      {
        id: 'r3', name: 'Phobos Slingshot', par: 2,
        hint: 'Aim slightly wide of the planet and let its gravity swing you home!',
        bounds: { x: 60, y: 70, w: 680, h: 380 },
        tee: [135, 160], cup: [665, 350],
        blocks: [{ x: 375, y: 70, w: 50, h: 175 }],
        walls: [],
        wells: [{ x: 400, y: 325, r: 28, pullR: 215, g: 580000, color: '#ff9666', ring: '#ffd5ba' }],
        portals: [],
        bumpers: [{ x: 235, y: 365, r: 22 }],
        ice: [],
        dust: [{ x: 485, y: 115, w: 145, h: 95 }],
      },
      {
        id: 'r4', name: 'Canyon Jump Portal', par: 2,
        hint: 'Two canyon halves split apart—hop the wormhole bridge!',
        bounds: { x: 55, y: 70, w: 690, h: 380 },
        tee: [130, 260], cup: [670, 260],
        blocks: [{ x: 375, y: 70, w: 50, h: 380 }],
        walls: [],
        wells: [],
        portals: [
          { ax: 270, ay: 155, bx: 530, by: 365, r: 24, color: '#ff8fe5' },
          { ax: 270, ay: 365, bx: 530, by: 155, r: 24, color: '#7af0ff' },
        ],
        bumpers: [{ x: 600, y: 260, r: 20 }],
        ice: [], dust: [],
      },
      {
        id: 'r5', name: 'Twin Moons', par: 3,
        hint: 'Weave between Phobos and Deimos—two gravity wells pull opposite ways!',
        bounds: { x: 55, y: 65, w: 690, h: 390 },
        tee: [120, 260], cup: [680, 260],
        blocks: [],
        walls: [],
        wells: [
          { x: 335, y: 175, r: 26, pullR: 185, g: 500000, color: '#ff9c6e', ring: '#ffd7be' },
          { x: 475, y: 345, r: 26, pullR: 185, g: 500000, color: '#ffd166', ring: '#fff0bf' },
        ],
        portals: [],
        bumpers: [{ x: 335, y: 365, r: 22 }, { x: 475, y: 155, r: 22 }],
        ice: [],
        dust: [{ x: 560, y: 200, w: 70, h: 120 }],
      },
      {
        id: 'r6', name: 'Olympus Summit', par: 3,
        hint: 'Shoot through the wormhole, dodge the bumpers, and sink it in the caldera!',
        bounds: { x: 50, y: 60, w: 700, h: 400 },
        tee: [115, 390], cup: [675, 130],
        blocks: [
          { x: 250, y: 195, w: 46, h: 265 },
          { x: 495, y: 60, w: 46, h: 260 },
        ],
        walls: [[650, 460, 750, 365]],
        wells: [{ x: 625, y: 270, r: 24, pullR: 170, g: 420000, color: '#ff7d6b', ring: '#ffc9c2' }],
        portals: [{ ax: 160, ay: 135, bx: 400, by: 385, r: 22, color: '#ffd23a' }],
        bumpers: [{ x: 395, y: 190, r: 24 }],
        ice: [],
        dust: [{ x: 315, y: 265, w: 155, h: 70 }],
      },
    ],
  },
  {
    id: 'saturn',
    name: 'Saturn Ice Rings',
    theme: 'saturn',
    desc: 'Ultra-smooth ice sheets, sparkling bumper rings, and grand gravity warps.',
    colors: { floor: '#185470', floor2: '#236e8f', wall: '#b8f2ff', rim: '#0d2b45', dust: '#5b8ea6', ice: '#a8f8ff' },
    holes: [
      {
        id: 's1', name: 'Frozen Glide', par: 2,
        hint: 'Ice sheets are super slippery—tap softly so you do not overshoot!',
        bounds: { x: 65, y: 130, w: 670, h: 260 },
        tee: [130, 260], cup: [665, 260],
        blocks: [],
        walls: [],
        wells: [], portals: [],
        bumpers: [{ x: 400, y: 195, r: 20 }, { x: 400, y: 325, r: 20 }],
        ice: [{ x: 220, y: 155, w: 360, h: 210 }],
        dust: [],
      },
      {
        id: 's2', name: 'Crystal Bank', par: 2,
        hint: 'Glide across the ice sheet and ricochet off the angled crystal wall!',
        bounds: { x: 60, y: 70, w: 680, h: 380 },
        tee: [140, 370], cup: [660, 370],
        blocks: [{ x: 335, y: 220, w: 130, h: 230 }],
        walls: [[60, 155, 160, 70], [640, 70, 740, 155]],
        wells: [], portals: [],
        bumpers: [],
        ice: [{ x: 170, y: 85, w: 460, h: 115 }],
        dust: [],
      },
      {
        id: 's3', name: 'Titan Gravity Curve', par: 2,
        hint: 'Ice + planet gravity means big sweeping arcs—watch the dotted preview!',
        bounds: { x: 60, y: 70, w: 680, h: 380 },
        tee: [130, 260], cup: [670, 260],
        blocks: [{ x: 378, y: 210, w: 44, h: 100 }],
        walls: [],
        wells: [{ x: 400, y: 140, r: 24, pullR: 210, g: 520000, color: '#ffe07d', ring: '#fff5cc' }],
        portals: [],
        bumpers: [{ x: 400, y: 380, r: 24 }],
        ice: [{ x: 220, y: 85, w: 360, h: 350 }],
        dust: [],
      },
      {
        id: 's4', name: 'Ring Portal Rink', par: 3,
        hint: 'Ride the frozen rink into the violet wormhole to reach the inner ring!',
        bounds: { x: 55, y: 65, w: 690, h: 390 },
        tee: [125, 140], cup: [660, 375],
        blocks: [
          { x: 55, y: 245, w: 465, h: 42 },
          { x: 520, y: 245, w: 42, h: 210 },
        ],
        walls: [],
        wells: [],
        portals: [{ ax: 660, ay: 145, bx: 150, by: 375, r: 24, color: '#c48bff' }],
        bumpers: [{ x: 360, y: 375, r: 22 }],
        ice: [{ x: 240, y: 85, w: 350, h: 140 }, { x: 220, y: 310, w: 260, h: 125 }],
        dust: [],
      },
      {
        id: 's5', name: 'Ice Bumper Galaxy', par: 3,
        hint: 'Bounce off the frozen ring of asteroids or thread right through the gap!',
        bounds: { x: 55, y: 65, w: 690, h: 390 },
        tee: [120, 260], cup: [675, 260],
        blocks: [],
        walls: [[55, 145, 135, 65], [55, 375, 135, 455], [665, 65, 745, 145], [665, 455, 745, 375]],
        wells: [{ x: 400, y: 260, r: 26, pullR: 195, g: 480000, color: '#78e6ff', ring: '#d8fbff' }],
        portals: [],
        bumpers: [
          { x: 295, y: 155, r: 22 },
          { x: 295, y: 365, r: 22 },
          { x: 505, y: 155, r: 22 },
          { x: 505, y: 365, r: 22 },
        ],
        ice: [{ x: 200, y: 100, w: 400, h: 320 }],
        dust: [],
      },
      {
        id: 's6', name: 'Grand Ring Finale', par: 4,
        hint: 'Portal warp, gravity swing, and an icy run to the final cosmic flag!',
        bounds: { x: 50, y: 60, w: 700, h: 400 },
        tee: [115, 385], cup: [680, 135],
        blocks: [
          { x: 255, y: 60, w: 42, h: 255 },
          { x: 495, y: 205, w: 42, h: 255 },
        ],
        walls: [[655, 60, 750, 145]],
        wells: [{ x: 395, y: 260, r: 25, pullR: 185, g: 450000, color: '#ffe07d', ring: '#fff5cc' }],
        portals: [{ ax: 155, ay: 135, bx: 640, by: 385, r: 23, color: '#61f4ff' }],
        bumpers: [{ x: 590, y: 250, r: 20 }],
        ice: [{ x: 315, y: 80, w: 300, h: 110 }],
        dust: [{ x: 555, y: 325, w: 60, h: 80 }],
      },
    ],
  },
];

export const ALL_HOLES = COURSES.flatMap((c, ci) => c.holes.map((h, hi) => ({ ...h, courseIdx: ci, holeIdx: hi, course: c })));

export function createBall(hole) {
  return {
    x: hole.tee[0],
    y: hole.tee[1],
    vx: 0,
    vy: 0,
    moving: false,
    holed: false,
    portalCd: 0,
    rollTime: 0,
    trail: [],
  };
}

export function putt(ball, vx, vy) {
  const sp = Math.hypot(vx, vy);
  if (sp < 6) return false;
  const k = sp > MAX_POWER ? MAX_POWER / sp : 1;
  ball.vx = vx * k;
  ball.vy = vy * k;
  ball.moving = true;
  ball.rollTime = 0;
  ball.portalCd = 0;
  return true;
}

function inRect(x, y, r) {
  return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}

function collideSegment(ball, x1, y1, x2, y2, bounce = 0.86) {
  const dx = x2 - x1, dy = y2 - y1;
  const len2 = dx * dx + dy * dy;
  if (len2 < 1e-6) return false;
  const t = Math.max(0, Math.min(1, ((ball.x - x1) * dx + (ball.y - y1) * dy) / len2));
  const cx = x1 + t * dx, cy = y1 + t * dy;
  const nx = ball.x - cx, ny = ball.y - cy;
  const dist = Math.hypot(nx, ny);
  if (dist < BALL_R && dist > 1e-5) {
    const ux = nx / dist, uy = ny / dist;
    ball.x = cx + ux * BALL_R;
    ball.y = cy + uy * BALL_R;
    const vn = ball.vx * ux + ball.vy * uy;
    if (vn < 0) {
      ball.vx -= (1 + bounce) * vn * ux;
      ball.vy -= (1 + bounce) * vn * uy;
      return true;
    }
  }
  return false;
}

function collideBlock(ball, b, bounce = 0.85) {
  const cx = Math.max(b.x, Math.min(ball.x, b.x + b.w));
  const cy = Math.max(b.y, Math.min(ball.y, b.y + b.h));
  const dx = ball.x - cx, dy = ball.y - cy;
  const dist = Math.hypot(dx, dy);
  if (dist < BALL_R) {
    let ux, uy;
    if (dist > 1e-5) {
      ux = dx / dist; uy = dy / dist;
      ball.x = cx + ux * BALL_R;
      ball.y = cy + uy * BALL_R;
    } else {
      // inside rect: push to nearest edge
      const dl = ball.x - b.x, dr = b.x + b.w - ball.x, dt = ball.y - b.y, db = b.y + b.h - ball.y;
      const m = Math.min(dl, dr, dt, db);
      if (m === dl) { ux = -1; uy = 0; ball.x = b.x - BALL_R; }
      else if (m === dr) { ux = 1; uy = 0; ball.x = b.x + b.w + BALL_R; }
      else if (m === dt) { ux = 0; uy = -1; ball.y = b.y - BALL_R; }
      else { ux = 0; uy = 1; ball.y = b.y + b.h + BALL_R; }
    }
    const vn = ball.vx * ux + ball.vy * uy;
    if (vn < 0) {
      ball.vx -= (1 + bounce) * vn * ux;
      ball.vy -= (1 + bounce) * vn * uy;
      return true;
    }
  }
  return false;
}

// Step ball forward by dt seconds; returns list of event strings ('wall', 'bumper', 'portal', 'cup').
export function stepBall(ball, hole, dt) {
  const events = [];
  if (!ball.moving || ball.holed) return events;
  const sub = Math.max(1, Math.ceil(dt * 180));
  const h = dt / sub;

  for (let s = 0; s < sub; s++) {
    ball.rollTime += h;
    if (ball.portalCd > 0) ball.portalCd = Math.max(0, ball.portalCd - h);

    // 1. Gravity wells
    let gx = 0, gy = 0;
    for (const w of hole.wells) {
      const dx = w.x - ball.x, dy = w.y - ball.y;
      const d = Math.hypot(dx, dy);
      if (d < w.pullR && d > 1) {
        const taper = 1 - d / w.pullR;
        const effD = Math.max(d, w.r + 18);
        const a = (w.g / (effD * effD)) * (0.35 + 0.65 * taper);
        gx += (dx / d) * a;
        gy += (dy / d) * a;
      }
    }
    ball.vx += gx * h;
    ball.vy += gy * h;

    // 2. Surface drag (ice / dust / normal)
    let drag = NORMAL_DRAG;
    if (hole.dust.some((r) => inRect(ball.x, ball.y, r))) drag = DUST_DRAG;
    else if (hole.ice.some((r) => inRect(ball.x, ball.y, r))) drag = ICE_DRAG;
    const damp = Math.exp(-drag * h);
    ball.vx *= damp;
    ball.vy *= damp;

    // Speed clamp
    const sp0 = Math.hypot(ball.vx, ball.vy);
    if (sp0 > MAX_SPEED) {
      ball.vx = (ball.vx / sp0) * MAX_SPEED;
      ball.vy = (ball.vy / sp0) * MAX_SPEED;
    }

    // 3. Integrate position
    ball.x += ball.vx * h;
    ball.y += ball.vy * h;

    // 4. Outer bounds
    const B = hole.bounds;
    if (ball.x - BALL_R < B.x) { ball.x = B.x + BALL_R; ball.vx = Math.abs(ball.vx) * 0.86; events.push('wall'); }
    else if (ball.x + BALL_R > B.x + B.w) { ball.x = B.x + B.w - BALL_R; ball.vx = -Math.abs(ball.vx) * 0.86; events.push('wall'); }
    if (ball.y - BALL_R < B.y) { ball.y = B.y + BALL_R; ball.vy = Math.abs(ball.vy) * 0.86; events.push('wall'); }
    else if (ball.y + BALL_R > B.y + B.h) { ball.y = B.y + B.h - BALL_R; ball.vy = -Math.abs(ball.vy) * 0.86; events.push('wall'); }

    // 5. Blocks & angled walls
    for (const b of hole.blocks) {
      if (collideBlock(ball, b)) events.push('wall');
    }
    for (const w of hole.walls) {
      if (collideSegment(ball, w[0], w[1], w[2], w[3])) events.push('wall');
    }

    // 6. Solid planet cores
    for (const w of hole.wells) {
      const dx = ball.x - w.x, dy = ball.y - w.y;
      const d = Math.hypot(dx, dy);
      const minD = w.r + BALL_R;
      if (d < minD && d > 1e-4) {
        const ux = dx / d, uy = dy / d;
        ball.x = w.x + ux * minD;
        ball.y = w.y + uy * minD;
        const vn = ball.vx * ux + ball.vy * uy;
        if (vn < 0) {
          ball.vx -= 1.75 * vn * ux;
          ball.vy -= 1.75 * vn * uy;
          events.push('wall');
        }
      }
    }

    // 7. Asteroid bumpers
    for (const bm of hole.bumpers) {
      const dx = ball.x - bm.x, dy = ball.y - bm.y;
      const d = Math.hypot(dx, dy);
      const minD = bm.r + BALL_R;
      if (d < minD && d > 1e-4) {
        const ux = dx / d, uy = dy / d;
        ball.x = bm.x + ux * minD;
        ball.y = bm.y + uy * minD;
        const vn = ball.vx * ux + ball.vy * uy;
        if (vn < 0) {
          ball.vx -= 2 * vn * ux;
          ball.vy -= 2 * vn * uy;
        }
        const curSp = Math.hypot(ball.vx, ball.vy);
        const boost = Math.min(MAX_SPEED, Math.max(curSp * 1.18, bm.boost || 275));
        const tx = curSp > 1 ? ball.vx / curSp : ux;
        const ty = curSp > 1 ? ball.vy / curSp : uy;
        ball.vx = tx * boost;
        ball.vy = ty * boost;
        events.push('bumper');
      }
    }

    // 8. Wormhole portals
    if (ball.portalCd <= 0) {
      for (const p of hole.portals) {
        const da = Math.hypot(ball.x - p.ax, ball.y - p.ay);
        const db = Math.hypot(ball.x - p.bx, ball.y - p.by);
        if (da < p.r) {
          ball.x = p.bx; ball.y = p.by; ball.portalCd = 0.35;
          events.push('portal');
          break;
        } else if (db < p.r) {
          ball.x = p.ax; ball.y = p.ay; ball.portalCd = 0.35;
          events.push('portal');
          break;
        }
      }
    }

    // 9. Cup capture (gentle rim pull + drop-in)
    const cdx = hole.cup[0] - ball.x, cdy = hole.cup[1] - ball.y;
    const cd = Math.hypot(cdx, cdy);
    const sp = Math.hypot(ball.vx, ball.vy);
    if (cd < CUP_R + 4 && sp < 430) {
      ball.vx += (cdx / Math.max(cd, 1)) * 180 * h;
      ball.vy += (cdy / Math.max(cd, 1)) * 180 * h;
    }
    if ((cd < CUP_R && sp < 370) || (cd < CUP_R * 0.72 && sp < 450)) {
      ball.x = hole.cup[0];
      ball.y = hole.cup[1];
      ball.vx = 0; ball.vy = 0;
      ball.moving = false;
      ball.holed = true;
      events.push('cup');
      return events;
    }

    // 10. Stop check
    const gMag = Math.hypot(gx, gy);
    if ((sp < 11 && gMag < 24) || ball.rollTime > 12) {
      ball.vx = 0; ball.vy = 0;
      ball.moving = false;
      return events;
    }
  }
  return events;
}

// Predict dotted trajectory for aiming preview (first ~0.55s)
export function predictPath(hole, startX, startY, vx, vy, steps = 22) {
  const b = { x: startX, y: startY, vx, vy, moving: true, holed: false, portalCd: 0, rollTime: 0 };
  const pts = [];
  for (let i = 0; i < steps; i++) {
    stepBall(b, hole, 0.025);
    pts.push([b.x, b.y]);
    if (!b.moving || b.holed) break;
  }
  return pts;
}

// Full shot simulation helper for testing/AI verification
export function simulateShot(hole, startPos, angleRad, power) {
  const b = { x: startPos[0], y: startPos[1], vx: 0, vy: 0, moving: false, holed: false, portalCd: 0, rollTime: 0 };
  putt(b, Math.cos(angleRad) * power, Math.sin(angleRad) * power);
  let steps = 0;
  while (b.moving && !b.holed && steps++ < 900) {
    stepBall(b, hole, 1 / 60);
  }
  return { holed: b.holed, x: b.x, y: b.y, rollTime: b.rollTime };
}
