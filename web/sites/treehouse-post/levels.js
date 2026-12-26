// Treehouse Zip-Line — 30 verified canopy delivery puzzles & deterministic physics simulation.

export const WORLD_W = 900;
export const WORLD_H = 520;
const G = 380;

export const CARGO_TYPES = {
  parcel: { name: 'Parcel', color: '#d98945', ribbon: '#ff5a5f' },
  acorn: { name: 'Acorn Basket', color: '#a86b38', ribbon: '#ffe27a' },
  pie: { name: 'Apple Pie', color: '#e6a85c', ribbon: '#ff6b57' },
  squirrel: { name: 'Sleepy Squirrel', color: '#c46c35', ribbon: '#8ee3a0' },
};

// Helper to build a clean puzzle definition
function lvl(id, chapter, name, cargo, start, goal, anchors, owls, cones, limits, hint, solution) {
  return { id, chapter, name, cargo, start, goal, anchors, owls, cones, limits, hint, solution };
}

export const LEVELS = [
  // ================= CHAPTER 1: SUNNY CANOPY (1–10) =================
  lvl(1, 0, 'First Acorn Line', 'acorn', [110, 125], [760, 355],
    [[110, 140], [740, 340], [430, 210]],
    [], [[320, 200], [540, 275]],
    { ropes: 2, bumpers: 0, sails: 0 },
    'Drag a rope from the left treehouse peg straight to the right treehouse peg!',
    { ropes: [[0, 1]], bumpers: [], sails: [] }
  ),
  lvl(2, 0, 'Two-Branch Relay', 'parcel', [100, 105], [790, 385],
    [[100, 120], [430, 235], [770, 370]],
    [], [[265, 175], [600, 300]],
    { ropes: 2, bumpers: 0, sails: 0 },
    'Link the start peg to the middle branch, then on to the target treehouse.',
    { ropes: [[0, 1], [1, 2]], bumpers: [], sails: [] }
  ),
  lvl(3, 0, 'Duck Under Hootie', 'pie', [100, 110], [780, 380],
    [[100, 125], [420, 315], [760, 375], [420, 165]],
    [{ x: 420, y: 215, r: 26 }], [[260, 220], [590, 345]],
    { ropes: 2, bumpers: 0, sails: 0 },
    'Route your zip-line under the sleepy owl using the lower branch peg!',
    { ropes: [[0, 1], [1, 2]], bumpers: [], sails: [] }
  ),
  lvl(4, 0, 'Over the Owl Nest', 'squirrel', [100, 95], [780, 340],
    [[100, 110], [450, 155], [760, 325], [450, 315]],
    [{ x: 450, y: 255, r: 28 }], [[275, 132], [605, 240]],
    { ropes: 2, bumpers: 0, sails: 0 },
    'Take the high branch above the snoozing owl!',
    { ropes: [[0, 1], [1, 2]], bumpers: [], sails: [] }
  ),
  lvl(5, 0, 'Steep Canopy Drop', 'parcel', [105, 85], [785, 420],
    [[105, 100], [310, 260], [560, 340], [765, 405]],
    [{ x: 460, y: 185, r: 26 }], [[210, 180], [435, 300], [665, 372]],
    { ropes: 3, bumpers: 0, sails: 0 },
    'Chain three gentle slopes down through the sunny boughs.',
    { ropes: [[0, 1], [1, 2], [2, 3]], bumpers: [], sails: [] }
  ),
  lvl(6, 0, 'Mushroom Bounce', 'acorn', [110, 115], [740, 285],
    [[110, 130], [380, 330], [540, 230], [720, 275]],
    [{ x: 470, y: 390, r: 26 }], [[245, 230], [630, 250]],
    { ropes: 2, bumpers: 1, sails: 0 },
    'Place a spring bumper below the gap to bounce the basket up to the upper rope!',
    { ropes: [[0, 1], [2, 3]], bumpers: [{ x: 445, y: 385 }], sails: [] }
  ),
  lvl(7, 0, 'Twin Owls Alley', 'pie', [100, 100], [790, 385],
    [[100, 115], [350, 245], [580, 260], [770, 375]],
    [{ x: 350, y: 155, r: 25 }, { x: 580, y: 355, r: 25 }], [[225, 180], [465, 252], [675, 315]],
    { ropes: 3, bumpers: 0, sails: 0 },
    'Thread neatly between the upper owl and the lower owl.',
    { ropes: [[0, 1], [1, 2], [2, 3]], bumpers: [], sails: [] }
  ),
  lvl(8, 0, 'Breezy Crossing', 'squirrel', [100, 180], [770, 200],
    [[100, 195], [750, 195]],
    [], [[340, 195], [540, 195]],
    { ropes: 1, bumpers: 0, sails: 2 },
    'Flat ropes need a push! Place a Right Wind Sail near the start to glide across.',
    { ropes: [[0, 1]], bumpers: [], sails: [{ x: 185, y: 195, dir: 'right' }, { x: 470, y: 195, dir: 'right' }] }
  ),
  lvl(9, 0, 'Hop the Hollow', 'parcel', [100, 120], [770, 310],
    [[100, 135], [340, 310], [520, 215], [750, 300]],
    [{ x: 470, y: 350, r: 24 }], [[220, 222], [635, 255]],
    { ropes: 2, bumpers: 1, sails: 0 },
    'Zip down, bounce off a spring mushroom at the bottom, and soar over the owl to the far rope!',
    { ropes: [[0, 1], [2, 3]], bumpers: [{ x: 405, y: 375 }], sails: [] }
  ),
  lvl(10, 0, 'Golden Pine Express', 'pie', [95, 85], [795, 395],
    [[95, 100], [300, 180], [520, 285], [775, 385], [300, 330]],
    [{ x: 415, y: 325, r: 26 }, { x: 640, y: 235, r: 26 }], [[200, 140], [410, 232], [650, 335]],
    { ropes: 3, bumpers: 0, sails: 1 },
    'Follow the golden pine cones straight down the diagonal ridge.',
    { ropes: [[0, 1], [1, 2], [2, 3]], bumpers: [], sails: [] }
  ),

  // ================= CHAPTER 2: MISTY BOUGHS (11–20) =================
  lvl(11, 1, 'Uphill Gust', 'acorn', [105, 300], [765, 210],
    [[105, 315], [430, 260], [745, 200]],
    [], [[270, 285], [590, 230]],
    { ropes: 2, bumpers: 0, sails: 4 },
    'Even uphill zip-lines work when you line up Right Wind Sails along the rope!',
    { ropes: [[0, 1], [1, 2]], bumpers: [], sails: [{ x: 130, y: 310, dir: 'right' }, { x: 300, y: 280, dir: 'right' }, { x: 480, y: 250, dir: 'right' }, { x: 640, y: 220, dir: 'right' }] }
  ),
  lvl(12, 1, 'Switchback Branches', 'parcel', [110, 85], [220, 415],
    [[110, 100], [640, 185], [780, 265], [240, 405]],
    [{ x: 440, y: 265, r: 24 }], [[375, 142], [510, 335]],
    { ropes: 2, bumpers: 0, sails: 1 },
    'Zip right to the far tree, drop onto the lower return rope, and zip back left!',
    { ropes: [[0, 1], [2, 3]], bumpers: [], sails: [{ x: 760, y: 315, dir: 'left' }] }
  ),
  lvl(13, 1, 'Double Spring Leap', 'squirrel', [100, 130], [775, 260],
    [[100, 145], [290, 320], [590, 200], [760, 250]],
    [{ x: 455, y: 155, r: 22 }], [[195, 232], [675, 225]],
    { ropes: 2, bumpers: 2, sails: 0 },
    'Set two spring mushrooms in the valley to bounce all the way across to the high rope!',
    { ropes: [[0, 1], [2, 3]], bumpers: [{ x: 345, y: 375 }, { x: 515, y: 315 }], sails: [] }
  ),
  lvl(14, 1, 'Misty Zigzag', 'pie', [780, 90], [120, 400],
    [[780, 105], [460, 220], [140, 390], [460, 360]],
    [{ x: 460, y: 300, r: 26 }], [[620, 162], [300, 305]],
    { ropes: 2, bumpers: 0, sails: 0 },
    'Right-to-left delivery! String ropes above the owl to the left treehouse.',
    { ropes: [[0, 1], [1, 2]], bumpers: [], sails: [] }
  ),
  lvl(15, 1, 'Updraft Elevator', 'acorn', [110, 355], [760, 195],
    [[110, 370], [310, 370], [470, 165], [740, 190]],
    [{ x: 310, y: 220, r: 24 }], [[210, 370], [605, 178]],
    { ropes: 2, bumpers: 0, sails: 3 },
    'Push right along the lower branch, then float UP with an Up Wind Sail to catch the top rope!',
    { ropes: [[0, 1], [2, 3]], bumpers: [], sails: [{ x: 190, y: 368, dir: 'right' }, { x: 385, y: 335, dir: 'up' }, { x: 430, y: 230, dir: 'up' }] }
  ),
  lvl(16, 1, 'Three Owls in a Row', 'parcel', [95, 95], [795, 390],
    [[95, 110], [290, 265], [530, 225], [775, 380]],
    [{ x: 290, y: 170, r: 24 }, { x: 410, y: 310, r: 24 }, { x: 640, y: 225, r: 24 }],
    [[195, 188], [410, 245], [655, 302]],
    { ropes: 3, bumpers: 0, sails: 1 },
    'Dip low, glide across with a Right Wind Sail, then swoop to the mailbox.',
    { ropes: [[0, 1], [1, 2], [2, 3]], bumpers: [], sails: [{ x: 360, y: 250, dir: 'right' }] }
  ),
  lvl(17, 1, 'Canopy Trampoline', 'squirrel', [100, 105], [770, 160],
    [[100, 120], [330, 330], [540, 145], [750, 155]],
    [{ x: 455, y: 310, r: 24 }], [[215, 225], [645, 150]],
    { ropes: 2, bumpers: 1, sails: 2 },
    'Drop fast, bounce high off a mushroom spring, and ride an Up+Right breeze to the top perch!',
    { ropes: [[0, 1], [2, 3]], bumpers: [{ x: 395, y: 385 }], sails: [{ x: 475, y: 230, dir: 'up' }, { x: 620, y: 155, dir: 'right' }] }
  ),
  lvl(18, 1, 'Lantern Post Loop', 'pie', [775, 85], [665, 420],
    [[775, 100], [250, 185], [115, 270], [645, 410]],
    [{ x: 480, y: 270, r: 24 }], [[510, 142], [380, 340]],
    { ropes: 2, bumpers: 0, sails: 1 },
    'Zip left across the mist, drop onto the lower return rope, and zoom right back home!',
    { ropes: [[0, 1], [2, 3]], bumpers: [], sails: [{ x: 130, y: 315, dir: 'right' }] }
  ),
  lvl(19, 1, 'Bramble Slalom', 'acorn', [100, 90], [790, 415],
    [[100, 105], [300, 145], [510, 315], [770, 405]],
    [{ x: 250, y: 235, r: 25 }, { x: 560, y: 215, r: 25 }], [[200, 125], [405, 230], [640, 360]],
    { ropes: 3, bumpers: 0, sails: 0 },
    'Stay high past the first owl, then dive under the second owl!',
    { ropes: [[0, 1], [1, 2], [2, 3]], bumpers: [], sails: [] }
  ),
  lvl(20, 1, 'Cloud-Top Express', 'parcel', [105, 240], [780, 240],
    [[105, 255], [340, 255], [555, 130], [760, 245]],
    [{ x: 470, y: 365, r: 22 }], [[225, 255], [660, 188]],
    { ropes: 2, bumpers: 1, sails: 2 },
    'Wind-boost across the first flat rope, hop over the owl with a bumper, and sail to the finish!',
    { ropes: [[0, 1], [2, 3]], bumpers: [{ x: 465, y: 292 }], sails: [{ x: 185, y: 255, dir: 'right' }, { x: 635, y: 180, dir: 'right' }] }
  ),

  // ================= CHAPTER 3: STARLIGHT TREETOPS (21–30) =================
  lvl(21, 2, 'Moonbeam S-Curve', 'squirrel', [100, 80], [785, 425],
    [[100, 95], [520, 165], [660, 235], [310, 290], [190, 340], [765, 415]],
    [{ x: 300, y: 185, r: 23 }, { x: 580, y: 310, r: 23 }], [[310, 130], [490, 380]],
    { ropes: 3, bumpers: 0, sails: 2 },
    'Zip right past the top owl, drop onto the middle switchback left, then zip down right!',
    { ropes: [[0, 1], [2, 3], [4, 5]], bumpers: [], sails: [{ x: 640, y: 280, dir: 'left' }, { x: 210, y: 380, dir: 'right' }] }
  ),
  lvl(22, 2, 'Owl Canyon Bounce', 'pie', [100, 110], [780, 330],
    [[100, 125], [315, 320], [525, 210], [760, 320]],
    [{ x: 435, y: 135, r: 22 }, { x: 455, y: 360, r: 22 }], [[205, 222], [640, 265]],
    { ropes: 2, bumpers: 1, sails: 1 },
    'Bounce from the canyon floor and add a Right Wind Sail to thread cleanly between the two owls!',
    { ropes: [[0, 1], [2, 3]], bumpers: [{ x: 385, y: 390 }], sails: [{ x: 600, y: 245, dir: 'right' }] }
  ),
  lvl(23, 2, 'Starlight Ascent', 'acorn', [105, 370], [770, 155],
    [[105, 385], [430, 275], [750, 145]],
    [{ x: 430, y: 370, r: 25 }], [[270, 330], [590, 210]],
    { ropes: 2, bumpers: 0, sails: 4 },
    'Chain wind sails along the climb to lift the acorn basket all the way to the treetop!',
    { ropes: [[0, 1], [1, 2]], bumpers: [], sails: [{ x: 180, y: 365, dir: 'right' }, { x: 345, y: 305, dir: 'right' }, { x: 515, y: 245, dir: 'right' }, { x: 660, y: 185, dir: 'right' }] }
  ),
  lvl(24, 2, 'Midnight Relay', 'parcel', [790, 90], [115, 420],
    [[790, 105], [560, 200], [340, 275], [135, 410]],
    [{ x: 650, y: 245, r: 24 }, { x: 445, y: 165, r: 24 }, { x: 240, y: 255, r: 24 }],
    [[675, 152], [450, 238], [235, 342]],
    { ropes: 3, bumpers: 0, sails: 0 },
    'Weave cleanly down the starry three-rope relay from right to left.',
    { ropes: [[0, 1], [1, 2], [2, 3]], bumpers: [], sails: [] }
  ),
  lvl(25, 2, 'Firefly Leapfrog', 'squirrel', [100, 100], [775, 310],
    [[100, 115], [275, 275], [490, 140], [620, 295], [755, 305]],
    [{ x: 385, y: 330, r: 22 }, { x: 685, y: 215, r: 22 }], [[185, 195], [555, 218]],
    { ropes: 3, bumpers: 1, sails: 1 },
    'Zip, spring-bounce over the first owl, zip again, and breeze across the final flat rope!',
    { ropes: [[0, 1], [2, 3], [3, 4]], bumpers: [{ x: 335, y: 330 }], sails: [{ x: 665, y: 305, dir: 'right' }] }
  ),
  lvl(26, 2, 'Twin-Tower Switch', 'pie', [110, 80], [780, 425],
    [[110, 95], [610, 165], [755, 235], [270, 300], [135, 355], [760, 415]],
    [{ x: 450, y: 205, r: 22 }, { x: 450, y: 335, r: 22 }], [[360, 130], [510, 268], [450, 385]],
    { ropes: 3, bumpers: 0, sails: 2 },
    'Zip right, wind-reverse left across the middle, then zoom right into the goal!',
    { ropes: [[0, 1], [2, 3], [4, 5]], bumpers: [], sails: [{ x: 745, y: 275, dir: 'left' }, { x: 155, y: 395, dir: 'right' }] }
  ),
  lvl(27, 2, 'Sky-High Spring', 'acorn', [100, 125], [770, 155],
    [[100, 140], [310, 350], [500, 155], [750, 150]],
    [{ x: 445, y: 355, r: 22 }], [[205, 245], [625, 152]],
    { ropes: 2, bumpers: 1, sails: 3 },
    'Build speed on the steep drop, hit the spring mushroom, and ride upward & right gusts!',
    { ropes: [[0, 1], [2, 3]], bumpers: [{ x: 360, y: 395 }], sails: [{ x: 435, y: 235, dir: 'up' }, { x: 540, y: 155, dir: 'right' }, { x: 670, y: 155, dir: 'right' }] }
  ),
  lvl(28, 2, 'Whispering Pines', 'parcel', [95, 85], [795, 420],
    [[95, 100], [270, 220], [490, 185], [650, 330], [775, 410]],
    [{ x: 375, y: 265, r: 24 }, { x: 565, y: 195, r: 22 }], [[185, 160], [380, 202], [570, 258]],
    { ropes: 4, bumpers: 0, sails: 2 },
    'Use Right Wind Sails to cross the slight uphill middle bridge above the owl.',
    { ropes: [[0, 1], [1, 2], [2, 3], [3, 4]], bumpers: [], sails: [{ x: 325, y: 210, dir: 'right' }, { x: 440, y: 195, dir: 'right' }] }
  ),
  lvl(29, 2, 'Owl Sanctuary', 'squirrel', [785, 95], [120, 395],
    [[785, 110], [560, 285], [395, 195], [140, 385]],
    [{ x: 455, y: 345, r: 22 }, { x: 650, y: 125, r: 22 }], [[670, 198], [265, 290]],
    { ropes: 2, bumpers: 1, sails: 2 },
    'Zip down left, bounce off a mushroom spring with a Left Wind Sail onto the high branch!',
    { ropes: [[0, 1], [2, 3]], bumpers: [{ x: 525, y: 335 }], sails: [{ x: 470, y: 225, dir: 'left' }, { x: 420, y: 195, dir: 'left' }] }
  ),
  lvl(30, 2, 'Grand Canopy Post', 'pie', [95, 80], [795, 380],
    [[95, 95], [275, 250], [465, 175], [645, 295], [775, 370]],
    [{ x: 365, y: 285, r: 23 }, { x: 560, y: 185, r: 23 }, { x: 660, y: 385, r: 23 }],
    [[185, 172], [370, 212], [555, 235], [710, 332]],
    { ropes: 4, bumpers: 0, sails: 2 },
    'The grand finale! Zip down, catch the breeze over the central owl, and deliver the pie!',
    { ropes: [[0, 1], [1, 2], [2, 3], [3, 4]], bumpers: [], sails: [{ x: 315, y: 235, dir: 'right' }, { x: 420, y: 195, dir: 'right' }] }
  ),
];

export const CHAPTERS = ['Sunny Canopy', 'Misty Boughs', 'Starlight Treetops'];

export const FREE_LEVEL = {
  id: 0, chapter: 0, name: 'Free Build Treetops', cargo: 'parcel',
  start: [105, 100], goal: [785, 385],
  anchors: [
    [105, 115], [265, 145], [445, 125], [625, 150], [765, 130],
    [195, 255], [365, 245], [535, 255], [700, 245],
    [160, 380], [340, 375], [520, 380], [690, 370], [765, 375],
  ],
  owls: [],
  cones: [[365, 195], [535, 305], [265, 315]],
  limits: { ropes: 12, bumpers: 6, sails: 6 },
  hint: 'Build any canopy zip-line course you like! Pick your cargo & test it!',
  solution: null,
};

// ---------------- Deterministic Physics Simulation ----------------
export function createSim(level, rig) {
  const ropes = (rig.ropes ?? []).map(([a, b], idx) => {
    const p1 = level.anchors[a], p2 = level.anchors[b];
    if (!p1 || !p2 || a === b) return null;
    const dx = p2[0] - p1[0], dy = p2[1] - p1[1];
    const len = Math.hypot(dx, dy) || 1;
    return { idx, a, b, x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], ux: dx / len, uy: dy / len, len };
  }).filter(Boolean);

  return {
    level,
    ropes,
    bumpers: (rig.bumpers ?? []).map((b) => ({ x: b.x, y: b.y, r: 26, pulse: 0 })),
    sails: (rig.sails ?? []).map((s) => ({ x: s.x, y: s.y, dir: s.dir ?? 'right' })),
    cones: (level.cones ?? []).map(([x, y]) => ({ x, y, got: false })),
    x: level.start[0],
    y: level.start[1],
    vx: 0,
    vy: 0,
    onRope: null,      // rope object if attached
    ropeS: 0,          // distance along rope [0..len]
    ropeV: 0,          // signed speed along rope
    lastRopeIdx: -1,
    detachCool: 0,
    bumperCool: 0,
    time: 0,
    done: false,
    win: false,
    hitOwl: false,
    outOfBounds: false,
    conesGot: 0,
    events: [],
  };
}

function pointToSeg(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1, dy = y2 - y1;
  const len2 = dx * dx + dy * dy || 1;
  const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / len2));
  const cx = x1 + t * dx, cy = y1 + t * dy;
  return { t, cx, cy, dist: Math.hypot(px - cx, py - cy) };
}

export function stepSim(sim, dt) {
  if (sim.done) return;
  sim.events.length = 0;
  sim.time += dt;
  if (sim.detachCool > 0) sim.detachCool -= dt;
  if (sim.bumperCool > 0) sim.bumperCool -= dt;
  for (const b of sim.bumpers) if (b.pulse > 0) b.pulse = Math.max(0, b.pulse - dt * 4);

  // Wind sail acceleration at current position
  let windAx = 0, windAy = 0;
  for (const s of sim.sails) {
    const d = Math.hypot(sim.x - s.x, sim.y - s.y);
    if (d < 135) {
      const k = 1 - d / 135;
      const strength = 540 * (0.45 + 0.55 * k);
      if (s.dir === 'right') { windAx += strength; windAy -= 130 * k; }
      else if (s.dir === 'left') { windAx -= strength; windAy -= 130 * k; }
      else if (s.dir === 'up') { windAy -= strength * 1.45; }
    }
  }

  if (sim.onRope) {
    const r = sim.onRope;
    // Gravity + wind projected onto rope direction
    const aProj = G * r.uy + windAx * r.ux + windAy * r.uy;
    sim.ropeV += aProj * dt;
    sim.ropeV *= Math.pow(0.86, dt); // gentle pulley damping
    sim.ropeS += sim.ropeV * dt;

    if (sim.ropeS >= r.len) {
      sim.ropeS = r.len;
      sim.x = r.x2; sim.y = r.y2;
      const spd = Math.max(75, Math.abs(sim.ropeV));
      sim.vx = r.ux * spd;
      sim.vy = r.uy * spd - 28;
      sim.lastRopeIdx = r.idx;
      sim.detachCool = 0.16;
      sim.onRope = null;
      sim.events.push('detach');
    } else if (sim.ropeS <= 0) {
      sim.ropeS = 0;
      sim.x = r.x1; sim.y = r.y1;
      const spd = Math.max(75, Math.abs(sim.ropeV));
      sim.vx = -r.ux * spd;
      sim.vy = -r.uy * spd - 28;
      sim.lastRopeIdx = r.idx;
      sim.detachCool = 0.16;
      sim.onRope = null;
      sim.events.push('detach');
    } else {
      sim.x = r.x1 + r.ux * sim.ropeS;
      sim.y = r.y1 + r.uy * sim.ropeS;
      sim.vx = r.ux * sim.ropeV;
      sim.vy = r.uy * sim.ropeV;
    }
  } else {
    // Free flight / falling
    sim.vx += windAx * dt;
    sim.vy += (G + windAy) * dt;
    sim.vx *= Math.pow(0.96, dt);
    sim.x += sim.vx * dt;
    sim.y += sim.vy * dt;

    // Check rope pulley hook latch
    for (const r of sim.ropes) {
      if (r.idx === sim.lastRopeIdx && sim.detachCool > 0) continue;
      const hit = pointToSeg(sim.x, sim.y, r.x1, r.y1, r.x2, r.y2);
      if (hit.dist < 24) {
        sim.onRope = r;
        sim.ropeS = Math.max(2, Math.min(r.len - 2, hit.t * r.len));
        // Project velocity onto rope + small downhill nudge
        const proj = sim.vx * r.ux + sim.vy * r.uy;
        sim.ropeV = proj;
        if (Math.abs(sim.ropeV) < 25 && Math.abs(r.uy) > 0.04) {
          sim.ropeV = Math.sign(r.uy) * 45;
        }
        sim.x = hit.cx;
        sim.y = hit.cy;
        sim.events.push('latch');
        break;
      }
    }
  }

  // Spring bumpers (bounce free-falling or low-riding cargo!)
  if (sim.bumperCool <= 0) {
    for (const b of sim.bumpers) {
      const dx = sim.x - b.x, dy = sim.y - b.y;
      const d = Math.hypot(dx, dy);
      if (d < b.r + 16) {
        sim.onRope = null;
        sim.lastRopeIdx = -1;
        sim.detachCool = 0.12;
        sim.bumperCool = 0.22;
        b.pulse = 1;
        // Aim bounce upwards while preserving horizontal drift
        const dirX = Math.abs(sim.vx) > 25 ? Math.sign(sim.vx) : (sim.level.goal[0] >= sim.x ? 1 : -1);
        sim.vx = dirX * Math.max(175, Math.min(310, Math.abs(sim.vx) * 0.9 + 65));
        sim.vy = -375;
        sim.y = b.y - b.r - 16;
        sim.events.push('bounce');
        break;
      }
    }
  }

  // Golden pine cones
  for (const cn of sim.cones) {
    if (!cn.got && Math.hypot(sim.x - cn.x, sim.y - cn.y) < 34) {
      cn.got = true;
      sim.conesGot++;
      sim.events.push('cone');
    }
  }

  // Sleeping owls check
  for (const owl of sim.level.owls ?? []) {
    if (Math.hypot(sim.x - owl.x, sim.y - owl.y) < owl.r + 14) {
      sim.done = true;
      sim.hitOwl = true;
      sim.events.push('owl');
      return;
    }
  }

  // Goal treehouse delivery check!
  const gx = sim.level.goal[0], gy = sim.level.goal[1];
  if (Math.hypot(sim.x - gx, sim.y - gy) < 46) {
    sim.done = true;
    sim.win = true;
    sim.x = gx; sim.y = gy;
    sim.events.push('win');
    return;
  }

  // Out of canopy bounds
  if (sim.y > WORLD_H + 50 || sim.x < -60 || sim.x > WORLD_W + 60 || sim.y < -120 || sim.time > 18) {
    sim.done = true;
    sim.outOfBounds = true;
    sim.events.push('fall');
  }
}

export function simulate(level, rig, maxSecs = 16) {
  const sim = createSim(level, rig);
  const dt = 1 / 60;
  const steps = Math.ceil(maxSecs / dt);
  for (let i = 0; i < steps && !sim.done; i++) stepSim(sim, dt);
  return {
    win: sim.win,
    hitOwl: sim.hitOwl,
    outOfBounds: sim.outOfBounds,
    conesGot: sim.conesGot,
    totalCones: sim.cones.length,
    time: Math.round(sim.time * 100) / 100,
  };
}
