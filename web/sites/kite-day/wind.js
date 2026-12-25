// The wind, the kite, and thirty days out. y goes down, the ground is 0, so the sky is all minus numbers.
const S = (x, y) => ({ k: 'star', x, y }), rnd = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export const RAINBOW = ['#ff4f5e', '#ff9a3a', '#ffe04a', '#5fce6a', '#4aa8ff', '#5a5fd8', '#a865e0'];
export const HUES = ['Red', 'Orange', 'Yellow', 'Green', 'Blue', 'Indigo', 'Violet'];

export const TREATS = [
  'sheep', 'brolly', 'teapot', 'moon', 'whale', 'sock',
  'cake', 'hat', 'duck', 'book', 'cat', 'boot',
  'acorn', 'lantern', 'fish', 'crown', 'apple', 'muffin',
];
export const TREAT_SAY = [
  'A sheep?', 'A brolly', 'Tea?', 'The moon, asleep', 'A whale!', 'A sock',
  'Birthday cake!', 'A top hat!', 'A rubber duck', 'A flying book', 'A nap-cat!', 'A yellow welly',
  'A giant acorn', 'A pocket lantern', 'A sky goldfish!', 'A paper crown', 'A rosy apple', 'A warm muffin',
];

export const CHAPTERS = [
  { id: 0, name: 'Meadow', from: 0, to: 10 },
  { id: 1, name: 'Heights', from: 10, to: 20 },
  { id: 2, name: 'Wild Skies', from: 20, to: 30 },
];

export const SKY_BRUSHES = [
  { id: 'puff', name: 'Cloud puff' },
  { id: 'ribbon', name: 'Silk ribbon' },
  { id: 'stars', name: 'Star trail' },
  { id: 'rainbow', name: 'Rainbow' },
  { id: 'bubbles', name: 'Bubbles' },
  { id: 'hearts', name: 'Hearts' },
  { id: 'sparkles', name: 'Sparkles' },
  { id: 'dots', name: 'Polka dots' },
  { id: 'dashes', name: 'Sky stitch' },
];

export const SKY_TRICKS = [
  { id: 'loop', name: 'Loop-de-Loop' },
  { id: 'heart', name: 'Sky Heart' },
  { id: 'star', name: 'Sky Star' },
  { id: 'spiral', name: 'Whirlwind' },
  { id: 'wave', name: 'Sea Wave' },
  { id: 'fig8', name: 'Figure Eight' },
  { id: 'crown', name: 'Cloud Crown' },
  { id: 'clover', name: 'Four-Leaf Clover' },
  { id: 'burst', name: 'Starburst' },
];

const ring = (list) => list.map(([x, y], i) => ({ k: 'ring', x, y, i }));
const many = (k, list, extra = {}) => list.map(([x, y], i) => ({ k, x, y, i, ...extra }));
const clouds = (list, offset = 0) => list.map(([x, y], i) => ({ k: 'cloud', x, y, i: i + offset }));
const movers = (k, list) => list.map(([x, y, vx = 90, amp = 35], i) => ({ k, x, y, i, ox: x, oy: y, vx, amp }));

export const DAYS = [
  // ---------- Chapter 1: Morning Meadow (1-10)
  { name: 'The First Breeze', say: 'Hold your finger in the sky. The kite flies to it.', want: 'Catch six stars', wide: 1700, look: 'noon', items: [S(0, -420), S(220, -560), S(440, -380), S(-240, -330), S(-480, -540), S(-620, -300)], secret: [640, -170], trick: ['loops', 1] },
  { name: 'Washing Day', say: 'Mind the washing. If a sock sticks, loop the loop to shake it off.', want: 'Catch eight stars', wide: 2100, look: 'noon', items: [S(-180, -500), S(-420, -190), S(-700, -470), S(-820, -170), S(200, -330), S(430, -130), S(640, -520), S(860, -230)], lines: [[-560, -330, 300], [-930, -300, 220], [310, -230, 260], [740, -370, 260]], secret: [-560, -110], trick: ['clean', 1] },
  { name: 'Cloud Secrets', say: 'Every cloud is hiding something. Fly in and see.', want: 'Look in six clouds', wide: 2300, look: 'noon', items: clouds([[-880, -560], [-520, -330], [-150, -640], [240, -400], [580, -680], [900, -370]], 0), secret: [240, -800], trick: ['loops', 4] },
  { name: 'Ring a Ring', say: 'Through the hoops, in order. The next one glows.', want: 'Fly through nine hoops', wide: 2300, look: 'gold', items: ring([[0, -380], [260, -520], [500, -360], [760, -560], [560, -740], [240, -720], [-160, -600], [-500, -420], [-820, -560]]), secret: [-900, -150], trick: ['loops', 5] },
  { name: 'Flying with Geese', say: 'Stay close to the geese. A V shape makes flying easier for the ones behind.', want: 'Fly with the geese', wide: 2600, look: 'gold', geese: 12, flockKind: 'geese', items: [], secret: [0, -860], trick: ['skim', 1] },
  { name: 'Runaway Balloons', say: 'Hook a balloon, then bring it down to the little ones.', want: 'Bring back five balloons', wide: 2300, look: 'noon', items: many('balloon', [[-300, -520], [-820, -600], [380, -640], [820, -460], [60, -780]]), kids: [-520, 0, 540], secret: [-960, -340], trick: ['loops', 3] },
  { name: 'After the Rain', say: 'Catch the colours in rainbow order. Red first.', want: 'Paint the rainbow', wide: 2200, look: 'rain', weather: 'rain', items: many('drop', [[-250, -360], [330, -600], [-620, -620], [760, -340], [40, -760], [-860, -330], [560, -800]]), secret: [900, -720], trick: ['skim', 1] },
  { name: 'Washing Day Again', say: 'Everybody has washed everything. It is very windy too.', want: 'Catch ten stars', wide: 2500, look: 'gold', gust: 1, items: [S(0, -300), S(0, -620), S(-330, -470), S(-640, -160), S(-740, -640), S(-1060, -400), S(330, -170), S(620, -500), S(850, -200), S(1060, -620)], lines: [[-300, -330, 320], [-700, -420, 340], [300, -480, 300], [700, -330, 340], [0, -470, 220]], secret: [-1120, -760], trick: ['clean', 1] },
  { name: 'Lantern Night', say: 'The lanterns have gone out. Your kite has a spark on it.', want: 'Light ten lanterns', wide: 2400, look: 'night', items: many('lamp', [[-150, -300], [180, -430], [420, -260], [700, -480], [980, -320], [560, -720], [100, -720], [-360, -600], [-700, -380], [-1000, -560]]), secret: [-980, -140], trick: ['loops', 5] },
  { name: 'The Top of the Sky', say: 'More string lets you go higher. How high does it go?', want: 'Tickle the moon', wide: 1500, look: 'dusk', tall: 3300, string: 720, items: [...many('bobbin', [[-200, -560], [320, -900], [-380, -1280], [220, -1660], [-120, -2080], [380, -2480]]), { k: 'moon', x: 0, y: -3000, r: 120 }], secret: [-620, -2300], trick: ['loops', 5] },

  // ---------- Chapter 2: Breezy Heights (11-20)
  { name: 'Pinwheel Hill', say: 'Brush past every pinwheel to set it whirling. Warm updrafts give you a lift.', want: 'Spin eight pinwheels', wide: 2300, look: 'mint', thermals: [[-540, -100, 140, 620, 210], [480, -100, 140, 620, 210]], items: many('pinwheel', [[-860, -320], [-560, -620], [-220, -360], [120, -560], [460, -700], [760, -340], [920, -640], [-180, -760]]), secret: [980, -200], trick: ['figure8', 1] },
  { name: 'Bubble Meadow', say: 'Big soap bubbles are drifting on the blossom breeze. Pop them all.', want: 'Pop nine bubbles', wide: 2300, look: 'blossom', weather: 'petals', items: movers('bubble', [[-760, -380, 42, 48], [-440, -580, -36, 42], [-120, -420, 46, 52], [220, -640, -40, 44], [540, -380, 38, 46], [820, -560, -44, 48], [-640, -720, 48, 34], [60, -760, -42, 38], [680, -720, 36, 36]]), secret: [-920, -820], trick: ['hover', 1] },
  { name: 'Paper Post', say: 'Somebody folded a whole stack of paper planes. Catch them before they stray.', want: 'Catch seven paper planes', wide: 2500, look: 'dawn', items: movers('plane', [[-840, -420, 125, 36], [-320, -640, -115, 42], [180, -340, 130, 32], [680, -560, -120, 48], [-580, -760, 135, 28], [420, -740, -135, 34], [0, -500, 118, 40]]), secret: [1060, -790], trick: ['speed', 1] },
  { name: 'Swallow Dance', say: 'The swallows swoop and turn by the sea. Keep right beside them.', want: 'Fly with the swallows', wide: 2600, look: 'sea', gust: 'swirl', geese: 14, flockKind: 'swallows', items: [], secret: [-980, -780], trick: ['dive', 1] },
  { name: 'Sky Bells', say: 'Ring the sky bells in order to play a tune on the wind.', want: 'Ring eight bells', wide: 2400, look: 'peach', items: many('bell', [[-820, -360], [-520, -520], [-220, -340], [100, -580], [420, -400], [720, -620], [920, -380], [260, -780]], { ordered: true }), secret: [-960, -740], trick: ['nobump', 1] },
  { name: 'Blossom Gusts', say: 'Spring sheets on the line, petals in the air, and a cheeky breeze.', want: 'Catch ten stars', wide: 2500, look: 'blossom', weather: 'petals', gust: 1, thermals: [[0, -80, 150, 660, 220]], items: [S(-980, -420), S(-720, -200), S(-540, -620), S(-220, -320), S(0, -780), S(260, -240), S(540, -560), S(780, -220), S(980, -620), S(-900, -760)], lines: [[-740, -400, 280], [-280, -460, 280], [320, -380, 300], [760, -440, 280]], secret: [1040, -180], trick: ['clean', 1] },
  { name: 'More Cloud Secrets', say: 'New clouds have rolled in from the bakery and the park. Peek inside.', want: 'Look in nine clouds', wide: 2500, look: 'candy', items: clouds([[-980, -440], [-700, -720], [-420, -360], [-120, -640], [180, -380], [460, -740], [740, -420], [980, -680], [20, -800]], 6), secret: [-1020, -820], trick: ['high', 1] },
  { name: 'Balloon Festival', say: 'Watch out for the big hot-air balloons. They are bouncy! Bring the little ones home.', want: 'Bring back seven balloons', wide: 2600, look: 'sea', hotair: [[-480, -480], [120, -580], [660, -450]], items: many('balloon', [[-960, -560], [-560, -740], [-140, -460], [260, -760], [620, -680], [960, -480], [-320, -340]]), kids: [-740, -240, 260, 760], secret: [1080, -790], trick: ['figure8', 1] },
  { name: 'Autumn Updrafts', say: 'Ride the warm ribbons of air through eleven golden hoops.', want: 'Fly through eleven hoops', wide: 2600, look: 'autumn', weather: 'leaves', gust: 'up', thermals: [[-760, -80, 150, 720, 230], [0, -80, 160, 740, 240], [760, -80, 150, 720, 230]], items: ring([[-920, -380], [-680, -640], [-360, -440], [-80, -720], [240, -480], [540, -740], [860, -500], [960, -260], [560, -260], [120, -280], [-460, -760]]), secret: [-1080, -180], trick: ['dive', 1] },
  { name: 'The Aurora Crown', say: 'Follow the northern lights up, up, up. Grab bobbins and light the six high lanterns.', want: 'Light six high lanterns', wide: 1700, look: 'aurora', weather: 'aurora', tall: 3600, string: 760, thermals: [[-260, -200, 150, 1100, 240], [260, -1400, 150, 1200, 240], [-120, -2300, 160, 1000, 240]], items: [...many('bobbin', [[240, -520], [-320, -920], [340, -1340], [-280, -1760], [260, -2180], [-240, -2620], [180, -3040]]), ...many('lamp', [[-420, -680], [420, -1120], [-440, -1600], [440, -2080], [-340, -2760], [0, -3300]])], secret: [620, -2520], trick: ['nobump', 1] },

  // ---------- Chapter 3: Wild Skies (21-30)
  { name: 'Monarch Migration', say: 'A cloud of orange butterflies is drifting south. Drift along with them.', want: 'Fly with the butterflies', wide: 2600, look: 'autumn', weather: 'leaves', geese: 15, flockKind: 'butterflies', items: [], secret: [980, -820], trick: ['skim', 1] },
  { name: 'Snowflake Spin', say: 'A swirling snow breeze! Spin all ten frosty pinwheels across the ridge.', want: 'Spin ten pinwheels', wide: 2600, look: 'snow', weather: 'snow', gust: 'swirl', items: many('pinwheel', [[-1020, -340], [-740, -620], [-440, -300], [-140, -560], [140, -760], [420, -340], [700, -600], [1020, -380], [-620, -800], [820, -800]]), secret: [0, -180], trick: ['loops', 6] },
  { name: 'Storm Chaser', say: 'A roaring gale! Catch the rainbow drops in order while the wind howls.', want: 'Paint the storm rainbow', wide: 2500, look: 'storm', weather: 'rain', gust: 'gale', thermals: [[-420, -80, 160, 720, 240], [460, -80, 160, 720, 240]], items: many('drop', [[-760, -400], [-240, -660], [280, -360], [820, -620], [460, -800], [-520, -780], [40, -480]]), secret: [1060, -220], trick: ['speed', 1] },
  { name: 'Cloud Parade', say: 'Ten secret clouds drifting past the hot-air balloons. Every one has a surprise.', want: 'Look in ten clouds', wide: 2700, look: 'peach', hotair: [[-640, -520], [0, -480], [640, -560]], items: clouds([[-1060, -380], [-820, -720], [-440, -340], [-240, -760], [180, -340], [340, -740], [720, -360], [920, -720], [1120, -480], [-40, -820]], 8), secret: [-1140, -800], trick: ['hover', 1] },
  { name: 'Midnight Owls', say: 'Quiet snowy owls glide through the fireflies. Fly softly beside them.', want: 'Fly with the owls', wide: 2700, look: 'night', weather: 'fireflies', geese: 15, flockKind: 'owls', items: [], secret: [-1060, -820], trick: ['high', 1] },
  { name: 'Grand Laundry Gale', say: 'Every sheet in the valley has taken flight. Thread between the lines for twelve stars.', want: 'Catch twelve stars', wide: 2800, look: 'storm', gust: 'gale', thermals: [[-540, -80, 140, 680, 220], [540, -80, 140, 680, 220]], items: [S(-1160, -340), S(-960, -680), S(-680, -200), S(-460, -540), S(-160, -200), S(0, -740), S(200, -360), S(480, -660), S(740, -200), S(980, -540), S(1180, -280), S(-1120, -780)], lines: [[-960, -440, 280], [-620, -360, 280], [-240, -480, 280], [160, -560, 280], [560, -400, 300], [960, -340, 280], [0, -320, 220]], secret: [1180, -800], trick: ['clean', 1] },
  { name: 'Shooting Star Catch', say: 'Eight wishing meteors are streaking across the dark. Swoop in to catch them.', want: 'Catch eight shooting stars', wide: 2700, look: 'night', weather: 'fireflies', items: movers('meteor', [[-1000, -340, 165, 22], [-500, -520, -170, 26], [0, -700, 180, 24], [520, -420, -165, 28], [960, -620, 175, 24], [-760, -780, -185, 20], [320, -820, 170, 22], [-220, -380, -160, 30]]), secret: [1120, -820], trick: ['figure8', 1] },
  { name: 'Sky Symphony', say: 'Twelve golden bells across a cotton-candy sky. Ring them all in order.', want: 'Ring twelve bells', wide: 2800, look: 'candy', hotair: [[-540, -520], [540, -520]], thermals: [[0, -80, 160, 740, 230]], items: many('bell', [[-1100, -360], [-860, -560], [-620, -320], [-360, -660], [-120, -400], [120, -720], [360, -400], [620, -660], [860, -340], [1100, -580], [420, -820], [-420, -820]], { ordered: true }), secret: [1160, -200], trick: ['nobump', 1] },
  { name: 'Lanterns in the Snow', say: 'Twelve paper lanterns are waiting to glow beneath the northern lights.', want: 'Light twelve lanterns', wide: 2700, look: 'aurora', weather: 'snow', gust: 'swirl', items: many('lamp', [[-1100, -340], [-840, -560], [-560, -280], [-300, -680], [-40, -400], [220, -720], [480, -340], [740, -620], [1020, -380], [1120, -720], [-960, -780], [60, -820]]), secret: [-1160, -160], trick: ['dive', 1] },
  { name: 'Above the Stars', say: 'All the string in the world. Climb past the clouds and wake the sleepy sun.', want: 'Wake the sleepy sun', wide: 1800, look: 'dusk', weather: 'fireflies', tall: 4200, string: 720, hotair: [[-420, -1200], [420, -2300]], thermals: [[0, -200, 160, 1100, 240], [-320, -1400, 160, 1100, 240], [320, -2500, 160, 1100, 240]], items: [...many('bobbin', [[-220, -520], [320, -880], [-360, -1260], [280, -1640], [-260, -2040], [340, -2440], [-320, -2840], [240, -3220], [-160, -3560]]), { k: 'sun', x: 0, y: -3900, r: 125 }], secret: [680, -2980], trick: ['loops', 6] },
];

const WEAR = ['sock', 'pants', 'shirt', 'towel', 'scarf', 'hat', 'dress', 'mitten'];
export const hang = ([x, y, w], n = 0) => {
  const k = Math.round(w / 74);
  return Array.from({ length: k }, (_, i) => ({ x: x - w / 2 + (i + .5) * w / k, y: y + 40, kind: WEAR[(i + n) % WEAR.length], w: 46, h: 62, stuck: false, i: i + n }));
};

export function start(D, { easy = false } = {}) {
  const rad = { ring: 62, cloud: 74, lamp: 34, moon: 120, sun: 125, balloon: 30, pinwheel: 40, bubble: 36, bell: 36, plane: 36, meteor: 38 };
  const g = {
    D, easy, t: 0, x: 0, y: -230, v: 0, a: -1.57, kx: 0, ky: 0, aim: null, news: [],
    items: D.items?.map((q) => ({ r: rad[q.k] ?? 30, ...q, got: false, w: 0 })) ?? [],
    wash: (D.lines ?? []).flatMap((l, i) => hang(l, i)),
    on: [], carry: null, count: 0, loops: 0, loopCW: 0, loopCCW: 0, turned: 0, skim: 0,
    walker: 0, string: D.string ?? 9999, near: 0,
    secret: D.secret ? { x: D.secret[0], y: D.secret[1], got: false } : null,
    everStuck: false, grounded: false, high: false, climbed: false, dived: false, fast: false, hoverT: 0, hovered: false,
    fig8Said: false, thermalCooldown: 0, hotairCooldown: 0,
    bumps: 0, done: false, bored: 0, next: 0,
  };
  g.total = D.geese || g.items.filter((q) => q.k !== 'bobbin').length || Infinity;
  if (D.dash) Object.assign(g, { cam: -200, far: 300, lives: 3, trees: [], birds: [], total: 0, safe: 0 });
  return g;
}

export const flock = (g) => {
  const kind = g.D.flockKind ?? 'geese';
  if (kind === 'swallows') {
    const s = .21;
    return { x: Math.sin(g.t * s) * g.D.wide * .37, y: -480 + Math.sin(g.t * .72) * 165, dir: Math.cos(g.t * s) > 0 ? 1 : -1 };
  }
  if (kind === 'butterflies') {
    const s = .11;
    return { x: Math.sin(g.t * s) * g.D.wide * .35, y: -440 + Math.sin(g.t * .55) * 140 + Math.cos(g.t * 1.1) * 35, dir: Math.cos(g.t * s) > 0 ? 1 : -1 };
  }
  if (kind === 'owls') {
    const s = .12;
    return { x: Math.sin(g.t * s) * g.D.wide * .38, y: -530 + Math.sin(g.t * .32) * 130, dir: Math.cos(g.t * s) > 0 ? 1 : -1 };
  }
  return { x: Math.sin(g.t * .13) * g.D.wide * .36, y: -470 + Math.sin(g.t * .4) * 110, dir: Math.cos(g.t * .13) > 0 ? 1 : -1 };
};

export const gust = (g) => {
  const m = g.D.gust, k = g.easy ? .5 : 1;
  if (!m) return 0;
  if (m === 'swirl') return Math.sin(g.t * .55) * 95 * k;
  if (m === 'gale') return Math.max(0, Math.sin(g.t * .65)) ** 2 * 145 * k;
  if (m === 'up') return Math.sin(g.t * .45) * 45 * k;
  return Math.max(0, Math.sin(g.t * .7)) ** 3 * 110 * k;
};

const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

export function tick(g, dt) {
  g.t += dt; g.news.length = 0;
  const D = g.D, say = (...a) => g.news.push(a), top = -(D.tall ?? 960);
  let hx = 0, hy = 0;

  if (g.aim) {
    const dx = g.aim[0] - g.x, dy = g.aim[1] - g.y, d = Math.hypot(dx, dy);
    g.bored = 0; g.hoverT = 0;
    const want = Math.atan2(dy, dx), da = wrap(want - g.a), near = clamp(d / 90, 0, 1);
    const turn = clamp(da, -5 * dt, 5 * dt) * (near > .25 ? 1 : 0);
    g.a += turn; g.turned += turn;
    if (turn * g.turned < 0) g.turned *= .9;
    const heavy = 1 - Math.min(3, g.on.length) * .1;
    let v = (330 + 120 * Math.sin(g.a)) * heavy * (.5 + .5 * Math.max(0, Math.cos(da))) * near;
    if (g.aim[2]) v = Math.max(v, 210);
    g.v += (v - g.v) * Math.min(1, dt * 5);
  } else {
    g.bored += dt;
    g.v += -g.v * Math.min(1, dt * 2.2);
    g.a += wrap(-1.57 - g.a) * Math.min(1, dt * 2);
    g.turned *= 1 - dt;
    hx = Math.sin(g.t * 1.3) * 16;
    hy = Math.sin(g.t * 1.9) * 11 + (g.y > -170 ? -40 : 0);
    if (g.y < -160) {
      g.hoverT += dt;
      if (!g.hovered && g.hoverT >= 2.0) { g.hovered = true; say('hover'); }
    }
  }

  if (Math.abs(g.turned) > 6.1) {
    const dir = g.turned > 0 ? 1 : -1;
    g.turned = 0; g.loops++;
    if (dir > 0) g.loopCW++; else g.loopCCW++;
    say('loop', g.loops);
    if (!g.fig8Said && g.loopCW > 0 && g.loopCCW > 0) { g.fig8Said = true; say('fig8'); }
    if (g.on.length) {
      say('shake', g.on.length);
      for (const w of g.on) { w.stuck = false; w.back = .001; w.fx = g.x; w.fy = g.y; }
      g.on = [];
    }
  }

  // Updraft thermals & rising gusts
  let lift = D.gust === 'up' ? -Math.max(0, Math.sin(g.t * .6)) * (g.easy ? 45 : 70) : 0;
  g.thermalCooldown = Math.max(0, g.thermalCooldown - dt);
  for (const [tx, ty, tw, th, pw] of D.thermals ?? []) {
    if (Math.abs(g.x - tx) < tw / 2 + 16 && g.y < ty && g.y > ty - th) {
      lift -= pw * (g.easy ? .8 : 1);
      if (g.thermalCooldown <= 0) { g.thermalCooldown = 1.6; say('thermal', { x: g.x, y: g.y }); }
    }
  }

  g.kx *= 1 - 3 * dt; g.ky *= 1 - 3 * dt;
  g.x += (Math.cos(g.a) * g.v + g.kx + hx + gust(g)) * dt;
  g.y += (Math.sin(g.a) * g.v + g.ky + hy + lift) * dt;

  if (g.y > -42) {
    g.y = -42;
    if (g.v > 60) { g.grounded = true; say('ground', g.v); g.ky = -330; g.v *= .3; g.a = -1.57; }
  }
  if (g.y < top) g.y = top;
  if (!D.dash) { const E = D.wide / 2 - 30; if (Math.abs(g.x) > E) g.x = Math.sign(g.x) * E; }

  // Trick detectors
  if (g.y > -125) { g.skim += dt; if (g.skim > 1.2 && g.skim - dt <= 1.2) say('skim'); } else if (g.skim < 1.2) g.skim = 0;
  if (!g.high && g.y <= top + 125) { g.high = true; say('high'); }
  if (g.y < -540) g.climbed = true;
  if (g.climbed && !g.dived && g.y > -230 && g.v > 280) { g.dived = true; say('dive'); }
  if (!g.fast && g.v >= 398) { g.fast = true; say('speed'); }

  // String & walker
  {
    const far = Math.hypot(g.x - g.walker, g.y);
    g.walker += (g.x - g.walker) * Math.min(1, dt * (far > 500 ? 2 : .9));
    if (far > g.string) {
      const k = g.string / far;
      if (g.t > (g.tug ?? 0)) { say('taut'); g.tug = g.t + 2.5; }
      g.x = g.walker + (g.x - g.walker) * k; g.y *= k;
    }
  }

  // Hot-air balloons (gentle bouncy sky obstacles)
  g.hotairCooldown = Math.max(0, g.hotairCooldown - dt);
  for (const [bx, by] of D.hotair ?? []) {
    const by2 = by + Math.sin(g.t * 1.4) * 10;
    const dx = g.x - bx, dy = g.y - by2, d = Math.hypot(dx, dy);
    if (d < 74 && d > .1) {
      g.kx = (dx / d) * 260; g.ky = (dy / d) * 260;
      if (g.hotairCooldown <= 0) { g.hotairCooldown = .7; say('bounce', { x: bx, y: by2 }); }
    }
  }

  // Moving sky items (bubbles, paper planes, shooting stars)
  const E = (D.wide ?? 2400) / 2 - 90;
  for (const q of g.items) {
    if (q.got) continue;
    if (q.k === 'bubble' || q.k === 'plane' || q.k === 'meteor') {
      const sp = g.easy ? .75 : 1;
      q.x += q.vx * sp * dt;
      if (q.x > E) { q.x = E; q.vx = -Math.abs(q.vx); }
      if (q.x < -E) { q.x = -E; q.vx = Math.abs(q.vx); }
      const freq = q.k === 'bubble' ? 1.4 : q.k === 'plane' ? 2.1 : 2.6;
      q.y = clamp(q.oy + Math.sin(g.t * freq + q.i * 1.3) * q.amp, top + 60, -130);
    }
  }

  const hit = (q, r) => Math.hypot(q.x - g.x, q.y - g.y) < r + 26;
  for (const q of g.items) {
    q.w = Math.max(0, q.w - dt);
    if (q.got) continue;
    if (q.k === 'balloon') {
      if (g.carry === q) {
        q.x += (g.x - q.x) * Math.min(1, dt * 7);
        q.y += (g.y - 46 - q.y) * Math.min(1, dt * 7);
        const kid = D.kids.find((x) => Math.abs(x - g.x) < 120 && g.y > -270);
        if (kid !== undefined) { q.got = true; q.kid = kid; g.carry = null; g.count++; say('home', q, kid); }
      } else if (!g.carry && hit(q, q.r)) { g.carry = q; say('hook', q); }
      continue;
    }
    const r = q.k === 'ring' ? 40 : q.r * (q.k === 'cloud' ? .8 : 1);
    if (!hit(q, r)) continue;
    const seq = q.k === 'ring' || q.k === 'drop' || (q.k === 'bell' && q.ordered);
    if (seq && q.i !== g.next) {
      if (!q.w) { q.w = 1; if (q.k === 'drop') say('notyet', q); else if (q.k === 'bell') say('notbell', q); }
      continue;
    }
    q.got = true;
    if (seq) g.next++;
    if (q.k === 'bobbin') { g.string += 420; say('bobbin', q); }
    else { g.count++; say(q.k, q); }
  }

  if (g.secret && !g.secret.got && hit(g.secret, 28)) { g.secret.got = true; say('secret', g.secret); }

  for (const w of g.wash) {
    if (w.back) { w.back += dt; if (w.back > 1.2) w.back = 0; continue; }
    if (!w.stuck && Math.abs(w.x - g.x) < w.w / 2 + 12 && Math.abs(w.y - g.y) < w.h / 2 + 14 && g.t > (g.safe ?? 0)) {
      if (D.dash) { ouch(g, w); w.stuck = true; continue; }
      if (g.on.length < 3) { w.stuck = true; g.on.push(w); g.everStuck = true; g.safe = g.t + .7; say('stick', w); }
    }
  }

  if (D.geese && !g.done) {
    const f = flock(g);
    if (Math.hypot(f.x - g.x, f.y - g.y) < (g.easy ? 230 : 175)) {
      const was = Math.floor(g.near); g.near += dt; g.close = true;
      if (Math.floor(g.near) > was) { g.count = Math.min(D.geese, Math.floor(g.near)); say('honk', f); }
    } else g.close = false;
  }

  if (D.dash) dash(g, dt, say);
  else if (!g.done && g.count >= g.total) { g.done = true; say('done'); }
}

const ouch = (g, q) => {
  if (g.t < g.safe) return;
  g.safe = g.t + 1.8; g.lives--; g.kx = -120; g.ky = -220;
  g.news.push(['ouch', q]);
  if (g.lives <= 0) { g.done = true; g.news.push(['done']); }
};

function dash(g, dt, say) {
  const lv = Math.min(1, g.t / 110), sp = (150 + lv * 130) * (g.easy ? .8 : 1);
  if (g.done) return;
  g.cam += sp * dt; g.metres = Math.floor((g.cam + 200) / 20);
  if (g.x < g.cam - g.reach) { g.x = g.cam - g.reach; g.kx = Math.max(g.kx, 60); }
  if (g.x > g.cam + g.reach) g.x = g.cam + g.reach;
  if (!g.aim) g.x += sp * dt;
  while (g.far < g.cam + 1300) {
    const x = g.far, gap = 430 - lv * 130 + (g.easy ? 90 : 0), way = rnd(-720, -190), k = Math.random();
    g.far += gap;
    if (k < .42) {
      const h = rnd(170, 300 + lv * 220); g.trees.push({ x, h, r: 72 });
      for (let i = -2; i <= 2; i++) g.items.push({ k: 'star', x: x + i * 46, y: -h - 160 + i * i * 14, r: 30, got: false, w: 0 });
    } else if (k < .72) {
      const y = way; g.wash.push(...hang([x, y, 220], Math.floor(x))); (g.poles ??= []).push([x, y, 220]);
      for (let i = 0; i < 3; i++) g.items.push({ k: 'star', x: x - 46 + i * 46, y: y + (y < -430 ? 210 : -170), r: 30, got: false, w: 0 });
    } else {
      g.birds.push({ x: x + 200, y: way, v: 60 + lv * 80, s: Math.random() * 6 });
      for (let i = 0; i < 4; i++) g.items.push({ k: 'star', x: x + i * 50, y: clamp(way + 190 * (way < -430 ? 1 : -1), -800, -120), r: 30, got: false, w: 0 });
    }
    if (Math.random() < .09 && g.lives < 3) g.items.push({ k: 'ribbon', x: x + gap / 2, y: rnd(-600, -250), r: 32, got: false, w: 0 });
  }
  for (const q of g.trees) if (Math.abs(q.x - g.x) < q.r + 8 && g.y > -q.h - 34 && Math.hypot(q.x - g.x, -q.h + 40 - g.y) < q.r + 26) ouch(g, q);
  for (const b of g.birds) { b.x -= b.v * dt; b.y += Math.sin(g.t * 2 + b.s) * 22 * dt; if (Math.hypot(b.x - g.x, b.y - g.y) < 46) ouch(g, b); }
  for (const q of g.items) if (q.k === 'ribbon' && q.got && !q.used) { q.used = true; g.lives = Math.min(3, g.lives + 1); g.count--; }
  const old = g.cam - 1100;
  for (const k of ['items', 'trees', 'birds', 'wash']) if (g[k][0] && g[k][0].x < old) g[k].shift();
  g.score = g.count * 5 + g.metres;
}

export const DASH = { name: 'Windy Dash', say: 'Over the trees, under the washing. Off we go.', look: 'noon', wide: 1e9, dash: true };

export const trickDone = (g) => {
  const [k, n] = g.D.trick ?? ['', 1];
  if (k === 'loops') return g.loops >= n;
  if (k === 'skim') return g.skim >= 1.2;
  if (k === 'clean') return g.done && !g.everStuck;
  if (k === 'figure8') return g.loopCW > 0 && g.loopCCW > 0;
  if (k === 'high') return g.high;
  if (k === 'dive') return g.dived;
  if (k === 'nobump') return g.done && !g.grounded;
  if (k === 'speed') return g.fast;
  if (k === 'hover') return g.hovered;
  return false;
};

export const trickSay = ([k, n]) => (
  k === 'loops' ? (n === 1 ? 'Loop the loop' : `Loop the loop ${n} times`)
  : k === 'skim' ? 'Skim along the grass'
  : k === 'clean' ? 'Keep all washing off your kite'
  : k === 'figure8' ? 'Fly a figure of eight'
  : k === 'high' ? 'Touch the high sky'
  : k === 'dive' ? 'Swoop down from up high'
  : k === 'nobump' ? 'Never bump the grass'
  : k === 'speed' ? 'Catch a fast swoop'
  : k === 'hover' ? 'Float gently in the breeze'
  : ''
);
