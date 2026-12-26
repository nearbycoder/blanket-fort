// Paper Aeroplane Hangar — 12 real paper aeroplane models, 6 flight arenas, and drawing helpers.

export const MODELS = [
  {
    id: 'classic-dart', name: 'Classic Dart', tag: 'Fast & Straight',
    speed: 9, lift: 5, stability: 8, loopiness: 4, drag: 0.015, liftCoef: 0.0022, pitchRate: 1.5,
    poly: [[1,0],[-0.85,-0.52],[-0.62,-0.12],[-0.92,0],[-0.62,0.12],[-0.85,0.52]],
    folds: ['Fold sheet in half lengthwise and crease.', 'Fold top two corners neatly to the centre crease.', 'Fold both angled edges to the centre line again.', 'Fold in half outward and bend wings down flat.'],
  },
  {
    id: 'wide-glider', name: 'Wide Glider', tag: 'Long Floaty Glide',
    speed: 6, lift: 9, stability: 9, loopiness: 5, drag: 0.012, liftCoef: 0.0033, pitchRate: 1.4,
    poly: [[0.92,0],[0.25,-0.55],[-0.75,-0.88],[-0.85,-0.18],[-0.75,0.88],[0.25,0.55]],
    folds: ['Fold paper in half, then fold top corners down wide.', 'Fold the pointed nose back to leave a sturdy flat tip.', 'Fold wings wide so the body sits shallow underneath.', 'Add tiny upward winglets at the outer tips.'],
  },
  {
    id: 'loop-the-loop', name: 'Loop-the-Loop', tag: 'Stunt Acrobat',
    speed: 7, lift: 8, stability: 6, loopiness: 10, drag: 0.017, liftCoef: 0.0030, pitchRate: 2.55,
    poly: [[0.85,0],[0.15,-0.62],[-0.78,-0.78],[-0.65,-0.25],[-0.9,0],[-0.65,0.25],[-0.78,0.78],[0.15,0.62]],
    folds: ['Fold a wide-winged dart with a short stubby nose.', 'Keep the tail broad and light for quick pitching.', 'Curl both back wing flaps slightly upward.', 'Throw firmly level and watch it climb into loops!'],
  },
  {
    id: 'batwing', name: 'Batwing', tag: 'Swooping Flyer',
    speed: 7, lift: 8, stability: 7, loopiness: 7, drag: 0.014, liftCoef: 0.0029, pitchRate: 1.9,
    poly: [[0.88,0],[0.1,-0.5],[-0.65,-0.92],[-0.45,-0.45],[-0.75,-0.22],[-0.55,0],[-0.75,0.22],[-0.45,0.45],[-0.65,0.92],[0.1,0.5]],
    folds: ['Start with a classic square fold at the nose.', 'Sweep the outer wings wide and scallop the back edge.', 'Fold narrow stabilizer tips upright on both wings.', 'Great for swooping over thermals and arches.'],
  },
  {
    id: 'canard', name: 'Canard', tag: 'Front Winglets',
    speed: 7, lift: 8, stability: 9, loopiness: 6, drag: 0.014, liftCoef: 0.0028, pitchRate: 1.7,
    poly: [[0.95,0],[0.55,-0.46],[0.28,-0.16],[-0.25,-0.72],[-0.85,-0.72],[-0.82,0],[-0.85,0.72],[-0.25,0.72],[0.28,0.16],[0.55,0.46]],
    folds: ['Fold tiny front stabilizer fins near the nose.', 'Fold broad main wings toward the tail.', 'Keep nose and tail creases crisp and symmetrical.', 'Self-levels smoothly even in gusty rooms.'],
  },
  {
    id: 'concorde', name: 'Concorde', tag: 'Sleek Distance Jet',
    speed: 10, lift: 6, stability: 8, loopiness: 4, drag: 0.011, liftCoef: 0.0024, pitchRate: 1.45,
    poly: [[1.05,0],[0.2,-0.22],[-0.85,-0.6],[-0.92,-0.12],[-0.92,0.12],[-0.85,0.6],[0.2,0.22]],
    folds: ['Make a long slender needle fold down the centre.', 'Tuck the nose tip slightly downward for sleek balance.', 'Fold sweeping delta wings close to the keel.', 'Built for record-breaking hallway distance!'],
  },
  {
    id: 'square-wing', name: 'Square Wing', tag: 'Gentle Floating Box',
    speed: 5, lift: 10, stability: 9, loopiness: 6, drag: 0.015, liftCoef: 0.0036, pitchRate: 1.6,
    poly: [[0.78,-0.32],[0.78,0.32],[-0.72,0.78],[-0.82,0.78],[-0.82,-0.78],[-0.72,-0.78]],
    folds: ['Fold the front edge over 4 times to build a weighty bar.', 'Keep the back sheet flat and broad like a kite wing.', 'Turn both outer edges up 2 cm to guide airflow.', 'Glides slowly and catches every gentle updraft.'],
  },
  {
    id: 'flying-ring', name: 'Flying Ring', tag: 'Spinning Tube',
    speed: 8, lift: 7, stability: 8, loopiness: 5, drag: 0.013, liftCoef: 0.0027, pitchRate: 1.35,
    poly: [[0.7,-0.45],[0.85,0],[0.7,0.45],[-0.7,0.45],[-0.85,0],[-0.7,-0.45]],
    ring: true,
    folds: ['Fold one long edge over three times into a firm rim.', 'Curve the strip into a clean cylinder.', 'Tuck one end neatly inside the other to lock the ring.', 'Toss gently like a football and watch the tube soar!'],
  },
  {
    id: 'arrowhead', name: 'Arrowhead', tag: 'Precision Striker',
    speed: 9, lift: 6, stability: 9, loopiness: 5, drag: 0.013, liftCoef: 0.0025, pitchRate: 1.55,
    poly: [[1.0,0],[-0.25,-0.72],[-0.58,-0.25],[-0.95,-0.3],[-0.82,0],[-0.95,0.3],[-0.58,0.25],[-0.25,0.72]],
    folds: ['Fold a sharp diamond nose for clean air slicing.', 'Tuck the inner corners back into twin tail fins.', 'Crease along the spine for rock-steady aim.', 'Perfect for threading straight through gym hoops.'],
  },
  {
    id: 'swallowtail', name: 'Swallowtail', tag: 'Twin-Tail Graceful',
    speed: 7, lift: 9, stability: 8, loopiness: 7, drag: 0.013, liftCoef: 0.0031, pitchRate: 1.85,
    poly: [[0.92,0],[0.05,-0.55],[-0.82,-0.75],[-0.45,-0.16],[-0.95,-0.32],[-0.62,0],[-0.95,0.32],[-0.45,0.16],[-0.82,0.75],[0.05,0.55]],
    folds: ['Fold wide swept glider wings from a pointed nose.', 'Snip or tuck a neat V-notch at the tail centre.', 'Angle the twin tails slightly upward for graceful arcs.', 'Glides smoothly and recovers nicely from dives.'],
  },
  {
    id: 'condor', name: 'Condor', tag: 'Thermal Soarer',
    speed: 6, lift: 10, stability: 8, loopiness: 6, drag: 0.011, liftCoef: 0.0035, pitchRate: 1.65,
    poly: [[0.85,0],[0.3,-0.65],[-0.35,-0.96],[-0.75,-0.72],[-0.58,-0.18],[-0.88,0],[-0.58,0.18],[-0.75,0.72],[-0.35,0.96],[0.3,0.65]],
    folds: ['Fold broad forward-swept wings like a soaring bird.', 'Reinforce the nose with an inner triangle pocket.', 'Bend wide winglets upward at the very tips.', 'Rides sunny garden thermals higher than any other plane!'],
  },
  {
    id: 'starfighter', name: 'Starfighter', tag: 'Twin-Boom Racer',
    speed: 9, lift: 7, stability: 7, loopiness: 8, drag: 0.014, liftCoef: 0.0027, pitchRate: 2.1,
    poly: [[1.02,0],[0.35,-0.25],[-0.25,-0.78],[-0.85,-0.82],[-0.62,-0.3],[-0.92,-0.15],[-0.92,0.15],[-0.62,0.3],[-0.85,0.82],[-0.25,0.78],[0.35,0.25]],
    folds: ['Fold a dart nose, then pull the inner flaps outward.', 'Crease twin outer booms parallel to the fuselage.', 'Tilt rear elevators up for daring barrel-loops.', 'Fast, nimble, and thrilling in the Wind Tunnel!'],
  },
];

export const PAPER_COLORS = [
  { id: 'white', hex: '#ffffff', shade: '#d4e2f2', name: 'Crisp White' },
  { id: 'sky', hex: '#9ad4ff', shade: '#65b0f0', name: 'Sky Blue' },
  { id: 'butter', hex: '#ffe885', shade: '#e8c448', name: 'Butter Yellow' },
  { id: 'coral', hex: '#ff968a', shade: '#e0675c', name: 'Coral Red' },
  { id: 'mint', hex: '#98ebbc', shade: '#5cc48e', name: 'Mint Leaf' },
  { id: 'lilac', hex: '#d1b3ff', shade: '#a67de8', name: 'Lilac Mist' },
  { id: 'peach', hex: '#ffc394', shade: '#e6985e', name: 'Apricot' },
  { id: 'pink', hex: '#ffb5d8', shade: '#e47eb0', name: 'Bubblegum' },
  { id: 'kraft', hex: '#e6c596', shade: '#bf9a68', name: 'Kraft Paper' },
  { id: 'navy', hex: '#4364a8', shade: '#2a437a', name: 'Night Blue' },
];

export const PATTERNS = [
  { id: 'clean', name: 'Clean Fold' },
  { id: 'stripes', name: 'Racing Stripes' },
  { id: 'tips', name: 'Wing Tips' },
  { id: 'chevron', name: 'Chevron' },
  { id: 'dots', name: 'Polka Dots' },
  { id: 'notebook', name: 'Ruled Lines' },
];

export const STICKERS = [
  { id: 'none', name: 'None' },
  { id: 'star', name: 'Gold Star' },
  { id: 'bolt', name: 'Lightning' },
  { id: 'heart', name: 'Heart' },
  { id: 'rainbow', name: 'Rainbow' },
  { id: 'cloud', name: 'Cloud' },
  { id: 'crown', name: 'Crown' },
  { id: 'comet', name: 'Comet' },
];

export const ARENAS = [
  {
    id: 'hallway', name: 'Long Hallway', blurb: 'Sunlit floorboards & calm indoor air.',
    sky: ['#f7e7ce', '#e7c99f'], floor: '#b67d4b', accent: '#fff4df',
    windX: 0, ceiling: 420,
    thermals: [],
    rings: [[360, 175], [640, 195], [960, 165], [1300, 185], [1660, 155], [2040, 170], [2440, 150]],
    medals: [30, 55, 80],
  },
  {
    id: 'garden', name: 'Sunny Garden', blurb: 'Warm daisy thermals lift gliders sky-high!',
    sky: ['#5db9f5', '#cfefff'], floor: '#66bd58', accent: '#ffe775',
    windX: 16, ceiling: 640,
    thermals: [[460, 140, 260], [1040, 160, 310], [1620, 150, 290], [2200, 160, 320]],
    rings: [[340, 200], [560, 290], [880, 230], [1180, 340], [1560, 260], [1900, 330], [2320, 280]],
    medals: [35, 65, 95],
  },
  {
    id: 'library', name: 'Library Atrium', blurb: 'High bookshelves & soaring mezzanine rings.',
    sky: ['#3d4f7c', '#7a6c9e'], floor: '#7c5338', accent: '#ffd98a',
    windX: 4, ceiling: 560,
    thermals: [[780, 120, 220], [1540, 120, 240]],
    rings: [[380, 220], [720, 310], [1080, 250], [1460, 330], [1840, 220], [2220, 280], [2600, 210]],
    medals: [35, 65, 95],
  },
  {
    id: 'tunnel', name: 'Wind Tunnel', blurb: 'Glowing tailwind fans & boost streams!',
    sky: ['#1e3c6b', '#417ab8'], floor: '#324869', accent: '#7ff2ff',
    windX: 52, ceiling: 520,
    thermals: [[420, 130, 240], [920, 140, 280], [1460, 140, 280], [2020, 150, 300]],
    rings: [[400, 200], [780, 260], [1160, 220], [1540, 290], [1960, 230], [2380, 270], [2820, 220]],
    medals: [45, 80, 115],
  },
  {
    id: 'gym', name: 'Gym Hoops', blurb: 'Aim carefully through elevated golden hoops!',
    sky: ['#f0c893', '#f9e3be'], floor: '#d69751', accent: '#ff6b57',
    windX: 0, ceiling: 500,
    thermals: [[880, 110, 190], [1760, 110, 190]],
    rings: [[320, 230], [580, 175], [840, 275], [1140, 190], [1440, 265], [1780, 210], [2120, 250], [2480, 190]],
    medals: [40, 70, 100],
  },
  {
    id: 'roof', name: 'Roof Breeze', blurb: 'Twilight rooftops & cosy chimney updrafts.',
    sky: ['#26316e', '#d6786b'], floor: '#544a6e', accent: '#ffe184',
    windX: 28, ceiling: 680,
    thermals: [[520, 130, 320], [1120, 130, 350], [1740, 130, 340], [2360, 130, 360]],
    rings: [[360, 220], [660, 320], [1020, 270], [1360, 360], [1780, 300], [2160, 360], [2580, 310]],
    medals: [45, 80, 115],
  },
];

export function getModel(id) {
  return MODELS.find((m) => m.id === id) ?? MODELS[0];
}

export function getColor(id) {
  return PAPER_COLORS.find((c) => c.id === id) ?? PAPER_COLORS[0];
}

// Compute effective aerodynamic stats with user tweaks
export function effectiveStats(cfg) {
  const m = getModel(cfg.model);
  const elev = cfg.elevator ?? 0;   // -3..+3
  const clips = cfg.clips ?? 0;     // 0..2
  const dih = cfg.dihedral ?? 1;    // -2..+3
  return {
    speed: Math.max(1, Math.min(10, m.speed + clips * 1.1 - Math.abs(elev) * 0.3)),
    lift: Math.max(1, Math.min(10, m.lift + elev * 0.65 - clips * 0.4 + Math.max(0, dih) * 0.25)),
    stability: Math.max(1, Math.min(10, m.stability + dih * 0.7 + clips * 0.6 - Math.abs(elev) * 0.4)),
    loopiness: Math.max(1, Math.min(10, m.loopiness + elev * 1.3 - clips * 0.8)),
  };
}

// Draw sticker glyph centered at (0,0) with radius r
function drawSticker(c, id, r) {
  if (!id || id === 'none') return;
  c.save();
  if (id === 'star') {
    c.fillStyle = '#ffbe26'; c.strokeStyle = '#995c00'; c.lineWidth = 1.4;
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = i * Math.PI / 5 - Math.PI / 2, rad = i % 2 ? r * 0.46 : r;
      c.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
    }
    c.closePath(); c.fill(); c.stroke();
  } else if (id === 'bolt') {
    c.fillStyle = '#ffd53a'; c.strokeStyle = '#c45e00'; c.lineWidth = 1.4;
    c.beginPath();
    c.moveTo(r * 0.2, -r); c.lineTo(-r * 0.6, r * 0.1); c.lineTo(0, r * 0.1);
    c.lineTo(-r * 0.2, r); c.lineTo(r * 0.65, -r * 0.12); c.lineTo(0.05 * r, -r * 0.12);
    c.closePath(); c.fill(); c.stroke();
  } else if (id === 'heart') {
    c.fillStyle = '#ff5475';
    c.beginPath(); c.moveTo(0, r * 0.85);
    c.bezierCurveTo(-r * 1.3, 0, -r * 0.8, -r * 0.95, 0, -r * 0.3);
    c.bezierCurveTo(r * 0.8, -r * 0.95, r * 1.3, 0, 0, r * 0.85);
    c.fill();
  } else if (id === 'rainbow') {
    const cols = ['#ff5a5f', '#ffd23a', '#4cd97b', '#3b9eff'];
    cols.forEach((col, i) => {
      c.strokeStyle = col; c.lineWidth = Math.max(2, r * 0.22);
      c.beginPath(); c.arc(0, r * 0.35, r * (0.95 - i * 0.2), Math.PI, 0); c.stroke();
    });
  } else if (id === 'cloud') {
    c.fillStyle = '#ffffff'; c.strokeStyle = '#6da7d9'; c.lineWidth = 1.3;
    c.beginPath();
    c.arc(-r * 0.4, r * 0.1, r * 0.45, 0, 7);
    c.arc(0, -r * 0.1, r * 0.58, 0, 7);
    c.arc(r * 0.45, r * 0.1, r * 0.42, 0, 7);
    c.fill(); c.stroke();
  } else if (id === 'crown') {
    c.fillStyle = '#ffc933'; c.strokeStyle = '#9c6400'; c.lineWidth = 1.3;
    c.beginPath();
    c.moveTo(-r * 0.85, r * 0.55); c.lineTo(-r * 0.9, -r * 0.45);
    c.lineTo(-r * 0.3, r * 0.05); c.lineTo(0, -r * 0.65);
    c.lineTo(r * 0.3, r * 0.05); c.lineTo(r * 0.9, -r * 0.45);
    c.lineTo(r * 0.85, r * 0.55); c.closePath(); c.fill(); c.stroke();
  } else if (id === 'comet') {
    c.strokeStyle = '#ff9636'; c.lineWidth = r * 0.35; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-r * 0.9, r * 0.3); c.lineTo(r * 0.15, -r * 0.1); c.stroke();
    c.fillStyle = '#ffe55c'; c.beginPath(); c.arc(r * 0.35, -r * 0.15, r * 0.48, 0, 7); c.fill();
  }
  c.restore();
}

// Draw top-down paper aeroplane (nose points right along +X)
export function drawPlaneTop(c, cfg, scale = 46) {
  const m = getModel(cfg.model);
  const col = getColor(cfg.color);
  const ink = '#1d2f54';
  c.save();

  if (m.ring) {
    // Flying Ring cylinder look
    c.fillStyle = col.hex; c.strokeStyle = ink; c.lineWidth = 2.2;
    c.beginPath(); c.roundRect(-scale * 0.68, -scale * 0.44, scale * 1.36, scale * 0.88, scale * 0.18);
    c.fill(); c.stroke();
    c.fillStyle = col.shade;
    c.fillRect(scale * 0.32, -scale * 0.42, scale * 0.32, scale * 0.84);
    c.strokeStyle = '#1d2f5445'; c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(scale * 0.32, -scale * 0.44); c.lineTo(scale * 0.32, scale * 0.44); c.stroke();
    drawSticker(c, cfg.sticker, scale * 0.24);
  } else {
    const pts = m.poly.map(([x, y]) => [x * scale, y * scale]);
    c.beginPath();
    pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    c.closePath();

    c.save();
    c.fillStyle = col.hex;
    c.fill();
    c.clip();

    // Lower-half wing shading for 3D fold depth
    c.fillStyle = col.shade;
    c.fillRect(-scale * 1.2, 0, scale * 2.4, scale * 1.2);

    // Livery pattern
    const pat = cfg.pattern ?? 'clean';
    if (pat === 'stripes') {
      c.fillStyle = '#ff6b57';
      c.fillRect(-scale, -scale * 0.35, scale * 2, scale * 0.12);
      c.fillRect(-scale, scale * 0.23, scale * 2, scale * 0.12);
    } else if (pat === 'tips') {
      c.fillStyle = '#ff6b57';
      c.fillRect(-scale, -scale, scale * 2, scale * 0.32);
      c.fillRect(-scale, scale * 0.68, scale * 2, scale * 0.32);
    } else if (pat === 'chevron') {
      c.strokeStyle = '#ff6b57'; c.lineWidth = scale * 0.14;
      c.beginPath(); c.moveTo(-scale * 0.4, -scale * 0.9); c.lineTo(scale * 0.35, 0); c.lineTo(-scale * 0.4, scale * 0.9); c.stroke();
    } else if (pat === 'dots') {
      c.fillStyle = '#ff6b57bb';
      for (let x = -scale * 0.7; x < scale * 0.7; x += scale * 0.32)
        for (let y = -scale * 0.7; y <= scale * 0.7; y += scale * 0.32) {
          c.beginPath(); c.arc(x, y, scale * 0.08, 0, 7); c.fill();
        }
    } else if (pat === 'notebook') {
      c.strokeStyle = '#3b8de655'; c.lineWidth = 1.4;
      for (let y = -scale; y <= scale; y += scale * 0.2) {
        c.beginPath(); c.moveTo(-scale, y); c.lineTo(scale, y); c.stroke();
      }
      c.strokeStyle = '#ff5a6e77';
      c.beginPath(); c.moveTo(scale * 0.15, -scale); c.lineTo(scale * 0.15, scale); c.stroke();
    }

    // Stickers on both wings
    if (cfg.sticker && cfg.sticker !== 'none') {
      c.save(); c.translate(-scale * 0.22, -scale * 0.32); drawSticker(c, cfg.sticker, scale * 0.19); c.restore();
      c.save(); c.translate(-scale * 0.22, scale * 0.32); drawSticker(c, cfg.sticker, scale * 0.19); c.restore();
    }
    c.restore();

    // Outline & centre fold crease
    c.strokeStyle = ink; c.lineWidth = 2.2; c.lineJoin = 'round';
    c.beginPath();
    pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    c.closePath(); c.stroke();

    c.strokeStyle = '#1d2f5488'; c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(scale * 0.92, 0); c.lineTo(-scale * 0.82, 0); c.stroke();

    // Elevator flap notches at trailing edge
    const elev = cfg.elevator ?? 0;
    if (elev !== 0) {
      c.fillStyle = elev > 0 ? '#37c48c' : '#ff9f43';
      for (const s of [-1, 1]) {
        c.fillRect(-scale * 0.74, s * scale * 0.26 - scale * 0.08, scale * 0.18, scale * 0.16);
      }
    }
  }

  // Nose paperclips
  const clips = cfg.clips ?? 0;
  for (let i = 0; i < clips; i++) {
    c.strokeStyle = '#7c8da6'; c.lineWidth = 2.4;
    c.beginPath();
    c.roundRect(scale * (0.45 - i * 0.18), -scale * 0.08, scale * 0.28, scale * 0.16, 4);
    c.stroke();
  }
  c.restore();
}

// Draw side-profile paper aeroplane for live flight canvas (nose points right along +X)
export function drawPlaneSide(c, cfg, scale = 30) {
  const m = getModel(cfg.model);
  const col = getColor(cfg.color);
  const elev = cfg.elevator ?? 0;
  const dih = cfg.dihedral ?? 1;
  c.save();

  if (m.ring) {
    c.fillStyle = col.hex; c.strokeStyle = '#1d2f54'; c.lineWidth = 2;
    c.beginPath(); c.roundRect(-scale * 0.7, -scale * 0.34, scale * 1.4, scale * 0.68, scale * 0.14);
    c.fill(); c.stroke();
    c.fillStyle = col.shade; c.fillRect(scale * 0.28, -scale * 0.32, scale * 0.38, scale * 0.64);
    c.restore(); return;
  }

  // Lower keel (belly triangle)
  c.fillStyle = col.shade; c.strokeStyle = '#1d2f54'; c.lineWidth = 2; c.lineJoin = 'round';
  c.beginPath();
  c.moveTo(scale, 0);
  c.lineTo(-scale * 0.78, scale * 0.34);
  c.lineTo(-scale * 0.62, 0);
  c.closePath(); c.fill(); c.stroke();

  // Upper wing angled slightly by dihedral
  const wingY = -scale * (0.24 + dih * 0.05);
  c.fillStyle = col.hex;
  c.beginPath();
  c.moveTo(scale, 0);
  c.lineTo(-scale * 0.88, wingY);
  c.lineTo(-scale * 0.82, 0.05 * scale);
  c.closePath(); c.fill(); c.stroke();

  // Accent stripe
  if (cfg.pattern && cfg.pattern !== 'clean') {
    c.strokeStyle = '#ff6b57'; c.lineWidth = 2.6;
    c.beginPath(); c.moveTo(scale * 0.5, -scale * 0.04); c.lineTo(-scale * 0.72, wingY * 0.55); c.stroke();
  }

  // Visible elevator flap tab
  if (elev !== 0) {
    c.strokeStyle = elev > 0 ? '#37c48c' : '#ff9f43'; c.lineWidth = 3; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(-scale * 0.78, wingY * 0.5);
    c.lineTo(-scale * 0.98, wingY * 0.5 - elev * scale * 0.09);
    c.stroke();
  }

  // Nose paperclip
  if ((cfg.clips ?? 0) > 0) {
    c.strokeStyle = '#607391'; c.lineWidth = 2.4;
    c.beginPath(); c.roundRect(scale * 0.42, -scale * 0.06, scale * 0.28, scale * 0.14, 3); c.stroke();
  }
  c.restore();
}
