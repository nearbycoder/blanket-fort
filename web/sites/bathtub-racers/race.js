// Boats, water and courses. No drawing, so a robot can race here too.
const loop = (n, f) => Array.from({ length: n }, (_, i) => f(i / n * Math.PI * 2));
// pull: [x, y, how wide, how strong] a plughole.  flow: [from, to, push] a current along part of the lap (0 to 1).  soap: where on the lap, and how far to one side.
export const COURSES = [
  // Cup 1: The Soap Dish
  { name: 'The Big Bath', look: 'bath', laps: 3, wide: 270, pts: [[420, 320], [1050, 240], [1700, 320], [1950, 660], [1700, 1000], [1050, 1070], [450, 1000], [220, 660]], soap: [[.1, 0], [.42, .3], [.72, -.3]], ducks: 2 },
  { name: 'Bubble Bath', look: 'foam', laps: 3, wide: 235, pts: [[350, 350], [900, 250], [1300, 480], [1750, 280], [2050, 600], [1850, 1000], [1350, 900], [950, 1150], [400, 1050], [200, 700]], soap: [[.06, .3], [.33, -.3], [.6, .2], [.85, 0]], ducks: 3, foam: 9 },
  { name: 'The Kitchen Sink', look: 'sink', laps: 3, wide: 235, pts: [[320, 360], [880, 250], [1500, 300], [1690, 700], [1270, 860], [1300, 1200], [900, 1400], [480, 1250], [650, 900], [340, 720]], pull: [[1520, 800, 210, 260]], soap: [[.05, 0], [.3, .35], [.55, -.3], [.8, .3]], ducks: 2, flow: [[.12, .24, 150]] },
  { name: 'Paddling Pool', look: 'pool', laps: 3, wide: 255, pts: loop(20, (a) => { const r = 640 + 150 * Math.sin(a * 5); return [1000 + Math.cos(a) * r * 1.180, 880 + Math.sin(a) * r]; }), soap: [[.15, .3], [.35, -.3], [.55, .3], [.75, -.3], [.95, 0]], ducks: 8 },
  // Cup 2: The Golden Plug
  { name: 'The Garden Pond', look: 'pond', laps: 3, wide: 225, pts: [[300, 650], [480, 280], [880, 330], [1130, 640], [1480, 380], [1950, 450], [2060, 880], [1680, 1100], [1340, 990], [1000, 1290], [500, 1200]], soap: [[.02, 0], [.28, .3], [.52, -.3], [.78, .2]], ducks: 2, pads: 12 },
  { name: 'The Gutter', look: 'gutter', laps: 2, wide: 165, pts: [[260, 260], [900, 250], [1550, 260], [1800, 430], [1620, 610], [950, 600], [720, 770], [920, 940], [1680, 950], [1900, 1150], [1690, 1350], [900, 1350], [310, 1310], [160, 1000], [170, 600]], soap: [[.08, 0], [.35, .2], [.62, -.2], [.86, 0]], ducks: 1, flow: [[0, 1, 95]], leaves: 9 },
  { name: 'Pond by Moonlight', look: 'moon', laps: 3, wide: 205, pts: [[900, 250], [1400, 300], [1530, 640], [1940, 700], [2090, 1130], [1660, 1390], [1250, 1160], [880, 1390], [410, 1290], [310, 900], [640, 690], [480, 400]], pull: [[1720, 780, 150, 170]], soap: [[.04, 0], [.3, -.3], [.55, .3], [.8, -.2]], ducks: 2, pads: 10 },
  { name: 'The Grand Overflow', look: 'foam', laps: 2, wide: 205, pts: [[300, 310], [800, 230], [1200, 450], [1610, 230], [2190, 310], [2330, 740], [1960, 900], [2290, 1240], [2080, 1590], [1510, 1540], [1290, 1210], [920, 1260], [830, 1590], [360, 1540], [210, 1100], [540, 860], [260, 640]], pull: [[2230, 1420, 160, 200]], soap: [[.05, 0], [.2, .3], [.36, -.3], [.52, .3], [.7, -.3], [.88, 0]], ducks: 4, flow: [[.62, .74, 160]], foam: 7 },
  // Cup 3: The Fizzy Cup
  { name: 'Bath Bomb Lagoon', look: 'bomb', laps: 3, wide: 245, pts: loop(18, (a) => { const r = 640 + 210 * Math.cos(a * 3); return [1100 + Math.cos(a) * r * 1.160, 920 + Math.sin(a) * r]; }), soap: [[.08, 0], [.34, .3], [.6, -.3], [.86, .2]], ducks: 3, flow: [[.44, .6, 135]], foam: 10 },
  { name: 'Rubber Ducky Derby', look: 'bath', laps: 3, wide: 255, pts: [[480, 300], [1060, 220], [1660, 260], [2180, 440], [2080, 820], [2200, 1200], [1700, 1380], [1060, 1260], [460, 1340], [180, 1000], [280, 620]], soap: [[.06, 0], [.26, .35], [.48, -.3], [.7, .3], [.88, -.25]], ducks: 12, flow: [[.16, .3, 140], [.66, .8, 140]] },
  { name: 'Bubble Cascade', look: 'foam', laps: 2, wide: 220, pts: [[340, 260], [980, 220], [1640, 260], [2080, 520], [1760, 780], [1220, 740], [1260, 1140], [1980, 1200], [1880, 1620], [1160, 1600], [500, 1480], [220, 1080], [500, 720]], soap: [[.05, .2], [.25, -.3], [.46, .3], [.68, -.25], [.88, 0]], ducks: 3, flow: [[.08, .24, 160], [.56, .72, 160]], foam: 14 },
  { name: 'The Hot Tap Swirl', look: 'sink', laps: 3, wide: 215, pts: [[320, 340], [820, 260], [1080, 560], [1480, 560], [1740, 260], [2200, 360], [2260, 840], [1940, 1220], [1480, 1120], [1100, 1120], [680, 1240], [280, 900]], pull: [[340, 620, 170, 160], [2180, 600, 170, 160]], soap: [[.04, 0], [.3, .3], [.54, -.3], [.8, .25]], ducks: 2, flow: [[.38, .54, 155]] },
  // Cup 4: The Lilypad Cup
  { name: 'Lilypad Leap', look: 'pond', laps: 3, wide: 230, pts: [[560, 300], [1080, 260], [1400, 540], [1780, 300], [2180, 560], [2080, 1040], [1640, 1340], [1160, 1500], [640, 1320], [260, 980], [280, 560]], soap: [[.07, 0], [.26, -.3], [.48, .3], [.72, -.25], [.9, .2]], ducks: 3, pads: 18 },
  { name: 'Waterfall Basin', look: 'falls', laps: 3, wide: 215, pts: [[320, 280], [940, 220], [1600, 240], [2200, 380], [2320, 860], [1980, 1320], [1480, 1400], [1220, 1080], [820, 1360], [360, 1260], [200, 780]], pull: [[2100, 1080, 175, 165]], soap: [[.04, 0], [.28, .3], [.56, -.3], [.82, .2]], ducks: 2, flow: [[.04, .26, 195]], foam: 8 },
  { name: 'Puddle Promenade', look: 'rain', laps: 3, wide: 205, pts: [[320, 260], [1000, 240], [1680, 260], [2040, 460], [2040, 920], [1560, 1000], [1480, 1420], [960, 1500], [420, 1420], [240, 1140], [560, 860], [240, 520]], soap: [[.08, 0], [.32, .25], [.58, -.25], [.84, .2]], ducks: 3, flow: [[.28, .44, 135], [.72, .88, 135]], leaves: 10 },
  { name: 'Teapot Brook', look: 'tea', laps: 3, wide: 225, pts: [[760, 280], [1300, 240], [1740, 380], [2240, 420], [2160, 820], [1820, 1220], [1280, 1400], [720, 1320], [300, 1060], [220, 680], [500, 560]], pull: [[1280, 1320, 170, 155]], soap: [[.05, 0], [.24, .3], [.48, -.3], [.72, .3], [.9, -.2]], ducks: 3, flow: [[.14, .28, 140]] },
  // Cup 5: The Seaside Cup
  { name: 'Starfish Tidepool', look: 'tidepool', laps: 3, wide: 225, pts: loop(24, (a) => { const r = 740 + 165 * Math.cos(a * 6); return [1160 + Math.cos(a) * r * 1.120, 980 + Math.sin(a) * r]; }), soap: [[.1, .25], [.35, -.25], [.6, .25], [.85, -.25]], ducks: 4, flow: [[.2, .34, 130], [.7, .84, 130]], foam: 5 },
  { name: 'Toy Harbour', look: 'harbour', laps: 3, wide: 220, pts: [[340, 240], [1040, 220], [1820, 240], [2260, 520], [2260, 1040], [1820, 1320], [1420, 1020], [1040, 1400], [500, 1380], [200, 1140], [520, 820], [200, 480]], soap: [[.06, 0], [.26, .3], [.48, -.3], [.68, .3], [.88, -.2]], ducks: 5, flow: [[.06, .22, 150], [.52, .68, 150]] },
  { name: 'Coral Cove', look: 'coral', laps: 2, wide: 215, pts: [[420, 380], [960, 200], [1600, 220], [2160, 500], [2340, 1020], [2020, 1540], [1420, 1600], [1220, 1220], [1620, 920], [1100, 620], [720, 980], [440, 1340], [200, 880]], soap: [[.05, 0], [.25, .3], [.46, -.3], [.68, .25], [.88, -.25]], ducks: 4, flow: [[.34, .5, 145]], pads: 11 },
  { name: 'Tidepool Whirlpool', look: 'tidepool', laps: 2, wide: 200, pts: [[340, 300], [920, 200], [1460, 420], [2020, 220], [2460, 540], [2420, 1120], [1980, 1380], [1740, 960], [1340, 1220], [1520, 1680], [960, 1800], [420, 1600], [200, 1180], [540, 860], [220, 520]], pull: [[2420, 840, 165, 170], [960, 1720, 165, 170]], soap: [[.04, 0], [.22, .3], [.42, -.3], [.64, .3], [.84, -.25]], ducks: 4, flow: [[.12, .26, 155], [.72, .86, 155]], foam: 6 },
  // Cup 6: The Grand Canal
  { name: 'Lantern Canal', look: 'canal', laps: 2, wide: 180, pts: [[300, 260], [1020, 240], [1760, 260], [2060, 460], [1800, 660], [1080, 640], [740, 820], [1040, 1000], [1820, 1020], [2100, 1240], [1820, 1480], [1040, 1480], [420, 1420], [220, 1100], [480, 840], [220, 560]], soap: [[.06, 0], [.26, .2], [.48, -.2], [.7, .2], [.88, 0]], ducks: 2, flow: [[.02, .44, 115], [.54, .94, 115]], leaves: 10 },
  { name: 'Fizzy Rapids', look: 'bomb', laps: 2, wide: 200, pts: [[360, 280], [980, 200], [1520, 440], [2080, 220], [2540, 540], [2440, 960], [1900, 1100], [2040, 1620], [1420, 1800], [900, 1420], [480, 1700], [180, 1300], [460, 920], [220, 580]], pull: [[1940, 1540, 170, 170]], soap: [[.04, 0], [.2, .3], [.38, -.3], [.54, .3], [.72, -.3], [.88, .2]], ducks: 4, flow: [[.06, .22, 180], [.52, .68, 180]], foam: 12 },
  { name: 'Moonlit Falls', look: 'moon', laps: 2, wide: 195, pts: [[760, 240], [1420, 220], [2040, 360], [2380, 800], [2120, 1180], [1620, 1060], [1540, 1500], [1980, 1680], [1780, 2040], [1220, 1980], [720, 1780], [280, 1460], [580, 1080], [260, 680], [340, 360]], pull: [[2280, 780, 165, 165]], soap: [[.05, 0], [.24, -.3], [.46, .3], [.68, -.25], [.88, .25]], ducks: 3, flow: [[.1, .3, 175]], pads: 12 },
  { name: 'The Great Plugway', look: 'harbour', laps: 2, wide: 195, pts: [[360, 260], [1040, 200], [1680, 280], [2300, 240], [2620, 620], [2240, 920], [2580, 1300], [2320, 1740], [1680, 1680], [1400, 1260], [980, 1320], [880, 1760], [340, 1660], [160, 1260], [520, 940], [180, 600]], pull: [[2520, 620, 165, 165], [1680, 1600, 165, 170]], soap: [[.04, 0], [.2, .3], [.36, -.3], [.52, .3], [.7, -.3], [.88, 0]], ducks: 6, flow: [[.06, .18, 170], [.6, .74, 170]], foam: 8 },
];

export const CUPS = [
  { name: 'The Soap Dish', short: 'Soap Dish', races: [0, 1, 2, 3], need: 0, note: 'Warm water & first splashes.' },
  { name: 'The Golden Plug', short: 'Golden Plug', races: [4, 5, 6, 7], need: 3, note: 'Garden ponds & midnight drains.' },
  { name: 'The Fizzy Cup', short: 'Fizzy Cup', races: [8, 9, 10, 11], need: 6, note: 'Bath bombs, bubbles & ducks.' },
  { name: 'The Lilypad Cup', short: 'Lilypad', races: [12, 13, 14, 15], need: 9, note: 'Waterfalls, puddles & tea.' },
  { name: 'The Seaside Cup', short: 'Seaside', races: [16, 17, 18, 19], need: 12, note: 'Tidepools, harbours & coral.' },
  { name: 'The Grand Canal', short: 'Grand Canal', races: [20, 21, 22, 23], need: 16, note: 'Locks, rapids & the big plugway.' },
];

export const BOATS = {
  tub: { name: 'Little Red Tub', top: 1, turn: 1, grip: 1, need: 0, say: 'Good at everything. Never complains.' },
  sponge: { name: 'Sponge Raft', top: .97, turn: 1.160, grip: 1.240, need: 0, say: 'Squishy yellow foam. Soaks up every bump.' },
  mallard: { name: 'Dapper Duck', top: 1.010, turn: 1.080, grip: 1.040, need: 0, say: 'Green head, tiny bowtie. Very keen on ponds.' },
  walnut: { name: 'The Walnut', top: .96, turn: 1.250, grip: 1.150, need: 3, say: 'Half a walnut with a leaf for a sail. Turns on a pea.' },
  soapbar: { name: 'Pink Soap Skiff', top: 1.070, turn: 1.020, grip: .68, need: 5, say: 'Slippery as anything. Smells faintly of roses.' },
  paper: { name: 'Yesterday\'s Paper', top: 1.060, turn: 1.050, grip: .72, need: 7, say: 'Light, quick, slides about. Do not read it.' },
  teacup: { name: 'Granny\'s Teacup', top: .99, turn: 1.220, grip: 1.100, need: 9, say: 'Porcelain with a little handle. Spins round corners.' },
  ducky: { name: 'Lady Waddle', top: 1.020, turn: .95, grip: 1.300, need: 11, say: 'Heavy. Other boats bounce off politely.' },
  lily: { name: 'Lily Pad Cruiser', top: .98, turn: 1.280, grip: 1.220, need: 14, say: 'A broad green pad with a pink water-lily prow.' },
  tug: { name: 'Tin Tug', top: 1.070, turn: .88, grip: 1.050, need: 15, say: 'Toots. Slow to turn, hard to stop.' },
  origami: { name: 'Swan Origami', top: 1.050, turn: 1.140, grip: .86, need: 18, say: 'Crisp white folds and a graceful neck. Glides.' },
  slipper: { name: 'The Lost Slipper', top: 1.090, turn: 1.080, grip: .9, need: 20, say: 'Nobody knows whose it is. It is very fast.' },
  sub: { name: 'Yellow Periscope', top: 1.080, turn: .94, grip: 1.260, need: 24, say: 'A wind-up tin submarine with a brass propeller.' },
  pirate: { name: 'Cork Galleon', top: 1.060, turn: 1.040, grip: 1.120, need: 28, say: 'Wine corks tied with twine and a striped sail.' },
  flamingo: { name: 'Captain Flamingo', top: 1.040, turn: 1.180, grip: .96, need: 32, say: 'An inflatable pink ring. Bouncy and proud.' },
  shell: { name: 'Scallop Racer', top: 1.090, turn: 1.120, grip: 1.020, need: 38, say: 'A pearly seaside shell that skims the tidepools.' },
  croc: { name: 'Wind-Up Croc', top: 1.100, turn: .96, grip: 1.280, need: 44, say: 'Plastic bath crocodile with a clicking brass key.' },
  goldduck: { name: 'Sir Quacksalot', top: 1.120, turn: 1.150, grip: 1.140, need: 52, say: 'A royal golden duck with a tiny velvet crown.' },
};

export const RIVALS = [
  { id: 'quack', name: 'Captain Quack', boat: 'ducky', pace: 1, lane: 0, wobble: .05, good: 'Naval training.', bad: 'I was admiring the taps.' },
  { id: 'sue', name: 'Soapy Sue', boat: 'paper', pace: 1.020, lane: .35, wobble: .3, good: 'I slipped past you!', bad: 'I slipped.' },
  { id: 'plug', name: 'Professor Plug', boat: 'walnut', pace: .985, lane: -.3, wobble: .08, good: 'Exactly as I calculated.', bad: 'I forgot to carry the one.' },
  { id: 'flannel', name: 'Flannel', boat: 'tug', pace: .96, lane: .1, wobble: .2, good: 'Was that a race?', bad: 'I stopped for a biscuit.' },
  { id: 'fizz', name: 'Fizzabella', boat: 'soapbar', pace: 1.010, lane: .28, wobble: .22, good: 'Full of fizz!', bad: 'I got bubbles in my nose.' },
  { id: 'loofah', name: 'Barnaby Loofah', boat: 'sponge', pace: .98, lane: -.25, wobble: .12, good: 'Squeaky clean win.', bad: 'A bit waterlogged today.' },
  { id: 'pip', name: 'Pip the Frog', boat: 'lily', pace: 1.020, lane: .18, wobble: .16, good: 'Ribbit and away!', bad: 'Distracted by a dragonfly.' },
  { id: 'chamomile', name: 'Lady Chamomile', boat: 'teacup', pace: .99, lane: -.2, wobble: .06, good: 'Not a single drop spilled.', bad: 'Stopped for a spot of tea.' },
  { id: 'barney', name: 'Barnacle Bill', boat: 'pirate', pace: 1.010, lane: .3, wobble: .24, good: 'Ahoy, first place!', bad: 'Me cork came loose.' },
  { id: 'coral', name: 'Starfish Stella', boat: 'shell', pace: 1.030, lane: -.15, wobble: .14, good: 'Smooth sailing, darling.', bad: 'Looking for shiny pebbles.' },
  { id: 'snap', name: 'Snapper', boat: 'croc', pace: 1.040, lane: .05, wobble: .18, good: 'Tick-tock, top of the dock!', bad: 'My key wound down.' },
  { id: 'duchess', name: 'Duchess Gold', boat: 'goldduck', pace: 1.050, lane: -.1, wobble: .07, good: 'Naturally, one comes first.', bad: 'My crown slipped slightly.' },
];
const CUP_RIVALS = [[0, 1, 2], [3, 0, 1], [4, 5, 1], [6, 7, 2], [8, 9, 0], [10, 11, 3]];

export const PACE = { easy: .74, middling: .84, quick: .88 };
const R = 17, TOP = 300, PUSH = 330;
export function lay(C) { // the course as evenly spaced posts: x, y, and which way it goes
  const p = C.pts, n = p.length, raw = []; for (let i = 0; i < n; i++) for (let k = 0; k < 16; k++) { const a = p[(i + n - 1) % n], b = p[i], c = p[(i + 1) % n], d = p[(i + 2) % n], t = k / 16, f = (q) => .5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t * t * t); raw.push([f(0), f(1)]); }
  let len = 0; const L = raw.map((q, i) => { const m = raw[(i + 1) % raw.length], l = Math.hypot(m[0] - q[0], m[1] - q[1]); len += l; return l; }), N = Math.round(len / 20), out = []; let i = 0, left = L[0], q = raw[0]; const st = len / N;
  for (let k = 0; k < N; k++) { out.push([...q]); let go = st; while (go >= left) { go -= left; i = (i + 1) % raw.length; q = raw[i]; left = L[i]; } const m = raw[(i + 1) % raw.length]; q = [q[0] + (m[0] - q[0]) * go / left, q[1] + (m[1] - q[1]) * go / left]; left -= go; }
  return out.map((a, k) => { const b = out[(k + 1) % N], c = out[(k + N - 1) % N], l = Math.hypot(b[0] - c[0], b[1] - c[1]); return [a[0], a[1], (b[0] - c[0]) / l, (b[1] - c[1]) / l]; });
}
export function start(ci, players, pace = 'easy', rng = Math.random) { // players: [{ boat }]
  const C = COURSES[ci], T = lay(C), N = T.length, at = (u, side = 0) => { const p = T[Math.floor(((u % 1) + 1) % 1 * N)]; return [p[0] - p[3] * side * C.wide / 2, p[1] + p[2] * side * C.wide / 2, Math.atan2(p[3], p[2])]; };
  const g = { C, T, N, at, t: -3.200, over: false, boats: [], news: [], place: 0, pace: PACE[pace], easy: pace === 'easy', soap: C.soap.map(([u, s]) => ({ p: at(u, s), cool: 0 })), bubbles: [], ducks: [], pads: [] };
  const lineup = (CUP_RIVALS[Math.floor(ci / 4)] ?? [0, 1, 2]).map((k) => RIVALS[k]);
  const crew = [...players.map((p, i) => ({ ...p, me: i + 1 })), ...lineup.slice(0, 4 - players.length).map((r) => ({ ...r, who: r }))];
  crew.forEach((c, i) => { const k = N - 5 - (crew.length - 1 - i) * 4, p = T[k], s = (i % 2 ? .36 : -.36) * C.wide / 2, B = BOATS[c.boat]; g.boats.push({ ...c, B, x: p[0] - p[3] * s, y: p[1] + p[2] * s, vx: 0, vy: 0, a: Math.atan2(p[3], p[2]), i: k, far: k - N, lap: 0, fizz: 0, zoom: 0, spin: 0, steer: 0, brake: false, aim: null, done: 0, stuck: 0, id: i, wet: 0, bob: rng() * 6 }); });
  for (let k = 0; k < Math.round(N / 14); k++) g.bubbles.push({ p: at((k + .5) / Math.round(N / 14), Math.sin(k * 2.300) * .62), gone: 0, s: k });
  for (let k = 0; k < (C.ducks ?? 0); k++) { const p = at((k + .37) / C.ducks, (k % 2 ? .45 : -.45)); g.ducks.push({ x: p[0], y: p[1], vx: 0, vy: 0, a: rng() * 6, i: Math.floor((k + .37) / C.ducks * N), hx: p[0], hy: p[1], hit: 0, k }); }
  for (let k = 0; k < (C.pads ?? 0) + (C.leaves ?? 0); k++) { const m = (C.pads ?? 0) + (C.leaves ?? 0), p = at((k + .8) / m, [.7, -.65, .2, -.75, .8][k % 5]); g.pads.push({ x: p[0], y: p[1], r: C.leaves ? 24 : 34, k }); }
  return g;
}
const turn = (a) => { while (a > Math.PI) a -= Math.PI * 2; while (a < -Math.PI) a += Math.PI * 2; return a; };
function find(g, b) { let best = 1e12, at = b.i; for (let k = -9; k <= 9; k++) { const i = (b.i + k + g.N) % g.N, p = g.T[i], d = (p[0] - b.x) ** 2 + (p[1] - b.y) ** 2; if (d < best) { best = d; at = i; } } let s = at - b.i; if (s > g.N / 2) s -= g.N; if (s < -g.N / 2) s += g.N; b.i = at; return s; }
function helm(g, b) { // how the others steer, and how a finished boat tidies itself round
  const w = b.who, look = Math.floor(5 + Math.hypot(b.vx, b.vy) * .02), p = g.T[(b.i + look) % g.N], lane = clamp((w?.lane ?? 0) + Math.sin(g.t * .7 + b.id * 2) * (w?.wobble ?? 0) + (b.dodge ?? 0), -.75, .75) * g.C.wide / 2 * .8, x = p[0] - p[3] * lane, y = p[1] + p[2] * lane; b.dodge = (b.dodge ?? 0) * .96;
  for (const o of [...g.ducks, ...g.pads]) { const dx = o.x - b.x, dy = o.y - b.y, f = dx * Math.cos(b.a) + dy * Math.sin(b.a), s = -dx * Math.sin(b.a) + dy * Math.cos(b.a); if (f > 0 && f < 130 && Math.abs(s) < 44) b.dodge = clamp(b.dodge - Math.sign(s || 1) * .09, -.6, .6); } b.steer = clamp(turn(Math.atan2(y - b.y, x - b.x) - b.a) * 2.600, -1, 1);
}
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export function tick(g, dt) {
  g.t += dt; g.news.length = 0; if (g.t - dt < 0 && g.t >= 0) { g.news.push(['go']); for (const b of g.boats) if (b.ready !== undefined && Math.abs(b.ready) < .3) { b.zoom = 1.100; g.news.push(['zoom', b]); } } const racing = g.t > 0, C = g.C, lead = Math.max(...g.boats.filter((b) => b.me && !b.done).map((b) => b.far), -99);
  for (const b of g.boats) {
    if (racing) {
      let top = TOP * b.B.top, f = PUSH; if (!b.me || b.done) { helm(g, b); if (b.who) { const gap = lead < -50 ? 0 : b.far - lead; top = TOP * g.pace * b.pace * (1 - clamp(gap / 260, -.055, g.easy ? .2 : .1)); } if (b.done) top *= .6; }
      else if (b.aim) { const dx = b.aim[0] - b.x, dy = b.aim[1] - b.y; b.steer = Math.hypot(dx, dy) < 26 ? 0 : clamp(turn(Math.atan2(dy, dx) - b.a) * 2.400, -1, 1); }
      else if (!b.steer && g.easy) { const p = g.T[(b.i + 7) % g.N]; b.nudge = clamp(turn(Math.atan2(p[1] - b.y, p[0] - b.x) - b.a) * 1.400, -.75, .75); } // in the easy race the boat knows roughly where to go
      const st = b.spin > 0 ? 3.200 : (b.steer || (b.me && !b.aim && !b.done ? b.nudge ?? 0 : 0)) * 3 * b.B.turn; b.nudge = 0; b.a += st * dt; b.lean = (b.lean ?? 0) + (clamp(st / 3, -1, 1) - (b.lean ?? 0)) * Math.min(1, dt * 7); b.spin -= dt; if (b.zoom > 0) { b.zoom -= dt; top *= 1.550; f *= 2.200; } if (b.wet > 0) { b.wet -= dt; top *= .62; } if (b.brake) { f *= .1; top *= .4; }
      const c = Math.cos(b.a), s = Math.sin(b.a); let fw = b.vx * c + b.vy * s, sd = -b.vx * s + b.vy * c; fw += (fw < top ? Math.min(f * dt, top - fw) : -Math.min((fw - top), 330 * dt)); sd *= Math.exp(-3.100 * b.B.grip * dt); b.slip = sd; b.vx = fw * c - sd * s; b.vy = fw * s + sd * c;
      const u = b.i / g.N; for (const [p, q, v] of C.flow ?? []) if (u >= p && u <= q) { const T = g.T[b.i]; b.x += T[2] * v * dt; b.y += T[3] * v * dt; } for (const [x, y, r, v] of C.pull ?? []) { const dx = x - b.x, dy = y - b.y, d = Math.hypot(dx, dy); if (d < r && d > 8) { const k = v * (1 - d / r) * dt; b.x += (dx / d * .8 + dy / d) * k; b.y += (dy / d * .8 - dx / d) * k; if (d < 40) { b.a += 5 * dt; b.wet = Math.max(b.wet, .1); } } }
    }
    b.x += b.vx * dt; b.y += b.vy * dt; const s = find(g, b); b.far += s; const p = g.T[b.i], dx = b.x - p[0], dy = b.y - p[1], d = Math.hypot(dx, dy), m = C.wide / 2 - R; if (d > m) { const nx = dx / d, ny = dy / d, v = b.vx * nx + b.vy * ny; b.x = p[0] + nx * m; b.y = p[1] + ny * m; if (v > 0) { b.vx -= 1.500 * v * nx; b.vy -= 1.500 * v * ny; if (v > 70) g.news.push(['wall', b, v]); } const t = Math.atan2(p[3], p[2]), off = turn(t - b.a); if (Math.abs(off) < 2) b.a += clamp(off, -1, 1) * dt * 2.600; }
    if (racing) { b.stuck = Math.hypot(b.vx, b.vy) < 26 && !b.brake ? b.stuck + dt : 0; if (b.stuck > 1.600) { b.stuck = 0; b.a = Math.atan2(p[3], p[2]); b.x += (p[0] - b.x) * .5; b.y += (p[1] - b.y) * .5; b.zoom = .5; } }
    const lap = Math.floor(b.far / g.N) + 1; if (lap > b.lap) { b.lap = lap; if (lap > C.laps && !b.done) { b.done = ++g.place; b.time = g.t; g.news.push(['done', b]); if (g.boats.filter((q) => q.me).every((q) => q.done)) g.over = true; } else if (lap > 1) g.news.push(['lap', b]); }
    if (!racing) continue;
    for (const q of g.soap) if (Math.hypot(q.p[0] - b.x, q.p[1] - b.y) < 44 && b.zoom < .5) { b.zoom = 1.150; g.news.push(['zoom', b]); } for (const q of g.bubbles) if (!q.gone && Math.hypot(q.p[0] - b.x, q.p[1] - b.y) < 34) { q.gone = 7; b.fizz++; g.news.push(['bubble', b, q]); if (b.fizz > 4) { b.fizz = 0; b.zoom = Math.max(b.zoom, 1.700); g.news.push(['zoom', b, 1]); } }
    for (const q of g.pads) if (Math.hypot(q.x - b.x, q.y - b.y) < q.r) { if (b.wet <= 0) g.news.push(['pad', b, q]); b.wet = .25; }
  }
  for (const q of g.bubbles) if (q.gone > 0) q.gone = Math.max(0, q.gone - dt); const B = g.boats; const hit = (a, b, ra, rb, ma, mb, e) => { const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy); if (d >= ra + rb || !d) return 0; const nx = dx / d, ny = dy / d, o = ra + rb - d, k = mb / (ma + mb); a.x -= nx * o * k; a.y -= ny * o * k; b.x += nx * o * (1 - k); b.y += ny * o * (1 - k); const v = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny; if (v > 0) return 1; const j = -(1 + e) * v / (1 / ma + 1 / mb); a.vx -= j / ma * nx; a.vy -= j / ma * ny; b.vx += j / mb * nx; b.vy += j / mb * ny; return -v; };
  for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) { const v = hit(B[i], B[j], R, R, B[i].B.grip, B[j].B.grip, .7); if (v > 40) g.news.push(['bonk', B[i], B[j], v]); }
  for (const q of g.ducks) { for (const b of B) { const v = hit(q, b, 21, R, .5, 1, .6); if (v > 30 && q.hit < .1) { q.hit = 1; g.news.push(['duck', b, q]); } } q.hit = Math.max(0, q.hit - dt * 1.500); q.vx += (q.hx - q.x) * .5 * dt; q.vy += (q.hy - q.y) * .5 * dt; q.vx *= 1 - 1.200 * dt; q.vy *= 1 - 1.200 * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.a += (Math.sin(g.t * .6 + q.k) * .4 + q.hit * 9) * dt; find(g, q); const p = g.T[q.i], d = Math.hypot(q.x - p[0], q.y - p[1]), m = C.wide / 2 - 22; if (d > m) { q.x = p[0] + (q.x - p[0]) / d * m; q.y = p[1] + (q.y - p[1]) / d * m; q.vx *= -.4; q.vy *= -.4; } }
  g.order = [...B].sort((a, b) => (a.done || 99) - (b.done || 99) || b.far - a.far);
}
