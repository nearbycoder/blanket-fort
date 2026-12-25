// The ice, the slider and the ones standing at the far end. Sums only.
export const HALF = 52, PINS = 720, R = 11, r = 7.5, GAP = 29;
export const RACK = [0, 1, 2, 3].flatMap((row) => Array.from({ length: row + 1 }, (_, i) => [(i - row / 2) * GAP, PINS + row * GAP * .866]));

// Who slides. heavy pushes harder, curl leans further, pace is how quick off the mark.
export const SLIDERS = {
  pudding: { name: 'Pudding', say: 'Round, cheerful and good at everything.', need: 0, heavy: 1, curl: 1, pace: 1 },
  dumpling: { name: 'Dumpling', say: 'Very round. Slow to start and hard to stop.', need: 5, heavy: 1.700, curl: .7, pace: .88 },
  twizzle: { name: 'Twizzle', say: 'Leans round corners like a leaf in the wind.', need: 10, heavy: .9, curl: 1.900, pace: .95 },
  zip: { name: 'Zip', say: 'Has gone. Oh, there. No, gone again.', need: 16, heavy: .85, curl: 1, pace: 1.250 },
  pebble: { name: 'Pebble', say: 'Skims across the rink like a flat stone on a pond.', need: 22, heavy: .8, curl: 1.350, pace: 1.150 },
  muffin: { name: 'Muffin', say: 'Fresh from the igloo bakery. Warm, sturdy and steady.', need: 28, heavy: 1.450, curl: .9, pace: .96 },
  queen: { name: 'Queen Waddle', say: 'Heavy, quick and bendy. She practises at night.', need: 34, heavy: 1.500, curl: 1.500, pace: 1.120 },
  pip: { name: 'Pip', say: 'Tiny wings, giant propeller hat, astonishingly bendy.', need: 42, heavy: .75, curl: 2.100, pace: 1.120 },
  captain: { name: 'Captain Flipper', say: 'Steers a straight course through any icy gale.', need: 50, heavy: 1.600, curl: 1.100, pace: 1.050 },
  sherbet: { name: 'Sherbet', say: 'Glides in swoopy swirls and smells faintly of berry.', need: 58, heavy: 1.050, curl: 1.750, pace: 1.140 },
  boulder: { name: 'Boulder', say: 'Built like an iceberg. Snowdrifts step out of his way.', need: 68, heavy: 2.100, curl: .65, pace: .92 },
  comet: { name: 'Comet', say: 'Leaves a sparkle trail and arrives before Tuesday.', need: 78, heavy: .95, curl: 1.250, pace: 1.320 },
  noodle: { name: 'Noodle', say: 'Can practically turn a corner backwards.', need: 88, heavy: .9, curl: 2.300, pace: 1.080 },
  baron: { name: 'Baron Brrr', say: 'Never loses his top hat, even upside down.', need: 98, heavy: 1.550, curl: 1.400, pace: 1.160 },
  emperor: { name: 'Emperor Fluff', say: 'Grand champion of the glacier. Fast, mighty and graceful.', need: 110, heavy: 1.850, curl: 1.850, pace: 1.240 },
};

export const PACKS = [
  { name: 'Warm-Up', start: 0, count: 7, sky: 0 },
  { name: 'Twists', start: 7, count: 7, sky: 2 },
  { name: 'Ricochet', start: 14, count: 7, sky: 3 },
  { name: 'Splash', start: 21, count: 7, sky: 4 },
  { name: 'Gusts', start: 28, count: 7, sky: 1 },
  { name: 'Glacier', start: 35, count: 7, sky: 5 },
];

// Trick lanes.
// post [x, z, r, e?] (e > 1 is a spring bumper)
// bank [x1, z1, x2, z2, e?] (angled ricochet wall)
// floe [z, ampX, speed, wide, long, phase?, centerX?] (moving sliding ice block)
// drift [x, z, wide, long]
// zip [x, z, wide, long, pushX, pushZ?]
// hole [x, z, wide, long]
// ramp [x, z, wide, long, high]
// walrus [z, howFar, howFast, phase?, centerX?]
// fish [x, z]
export const TRICKS = [
  // ---- Pack 1: Warm-Up (0..6)
  { name: 'Hello, Penguins', say: 'Just slide. They have been waiting.', at: [[-12, 420], [12, 420], [0, 445]], sides: true, goes: 2, fish: [[0, 250]] },
  { name: 'The Conga Line', say: 'One behind the other. How many can you get?', at: [0, 1, 2, 3, 4, 5].map((i) => [0, 480 + i * 34]), sides: true, goes: 2, fish: [[-20, 280], [20, 340]] },
  { name: 'Off the Side', say: 'Something is in the way. The walls are bouncy.', at: [[0, 640], [-14, 665], [14, 665]], sides: true, goes: 3, post: [[0, 470, 17]], fish: [[-34, 330], [34, 330]] },
  { name: 'Upsy-daisy', say: 'A ramp. Go fast enough to clear the water.', at: [[0, 700], [-15, 726], [15, 726], [0, 752]], sides: true, goes: 3, ramp: [[0, 380, 70, 70, 17]], hole: [[0, 460, 104, 60]], fish: [[0, 500]] },
  { name: 'Snowdrift', say: 'Deep snow in the middle. Go round it, or go fast.', at: [[0, 690], [-15, 716], [15, 716], [-30, 742], [30, 742]], sides: true, goes: 3, drift: [[0, 380, 56, 150]], fish: [[-38, 420], [38, 420]] },
  { name: 'Two Best Friends', say: 'They wanted to stand apart, to see what would happen.', at: [[-32, 700], [32, 700]], sides: true, goes: 3, fish: [[0, 300], [-32, 520], [32, 520]] },
  { name: 'Mr Tusk Is Crossing', say: 'He is on holiday. Walruses live at the other end of the world.', at: [[0, 690], [-15, 716], [15, 716], [0, 742]], sides: true, goes: 3, walrus: [[460, 34, 1.100]], fish: [[-30, 460], [30, 460]] },

  // ---- Pack 2: Twists (7..13)
  { name: 'The Bend', say: 'Give it a twist, and lean while it slides.', at: [[36, 690], [36, 718], [22, 704]], sides: true, goes: 3, post: [[26, 400, 15], [40, 430, 13], [15, 530, 11]], fish: [[-30, 480]] },
  { name: 'Slippy Strip', say: 'The shiny bit pushes you sideways. Aim for where you will end up.', at: [[-28, 690], [-14, 714], [-34, 720]], sides: true, goes: 3, zip: [[0, 330, 104, 150, -150]], post: [[-26, 560, 13]], fish: [[34, 360]] },
  { name: 'Hopscotch', say: 'Ramp, water, ramp, water. Do not slow down.', at: [[0, 730], [-15, 756], [15, 756]], sides: true, goes: 3, ramp: [[0, 250, 66, 60, 15], [0, 470, 66, 60, 16]], hole: [[0, 316, 104, 44], [0, 536, 104, 56]], fish: [[0, 340], [0, 562]] },
  { name: 'Pinball Penguins', say: 'Bounce off everything. It is encouraged.', at: [[-34, 640], [0, 690], [34, 640], [-18, 740], [18, 740]], sides: true, goes: 3, post: [[-24, 420, 12], [24, 420, 12], [0, 520, 11]], fish: [[0, 420], [-36, 500], [36, 500]] },
  { name: 'Two Mr Tusks', say: 'His brother has come to help. He is not helping.', at: RACK.slice(0, 6), sides: true, goes: 3, walrus: [[380, 32, 1.300], [560, -32, .9]], fish: [[0, 470]] },
  { name: 'The Needle', say: 'Between the ice towers. Breathe in.', at: [[0, 680], [0, 712], [0, 744], [-18, 728], [18, 728]], sides: false, goes: 3, post: [[-38, 440, 15], [38, 440, 15], [-35, 560, 13], [35, 560, 13]], fish: [[0, 440], [0, 560]] },
  { name: 'Over and Round', say: 'Everything at once. You can do it.', at: RACK, sides: true, goes: 4, ramp: [[0, 260, 60, 66, 17]], hole: [[0, 332, 104, 60]], walrus: [[560, 30, 1]], drift: [[-36, 470, 26, 90], [36, 470, 26, 90]], fish: [[0, 360], [-30, 560], [30, 560]] },

  // ---- Pack 3: Ricochet (14..20)
  { name: 'Bank Shot', say: 'Aim for the slanted bumper on the left. Let it do the turning.', at: [[28, 650], [14, 678], [38, 682], [26, 712]], sides: true, goes: 3, bank: [[-50, 360, -20, 495, .95]], post: [[24, 470, 16]], fish: [[-26, 420], [6, 550]] },
  { name: 'The Funnel', say: 'Two slanted walls squeeze every slide straight down the middle.', at: [[0, 630], [-16, 658], [16, 658], [0, 686], [-16, 714], [16, 714], [0, 742]], sides: true, goes: 3, bank: [[-50, 320, -18, 455, .9], [50, 320, 18, 455, .9]], fish: [[0, 470], [-30, 330], [30, 330]] },
  { name: 'Boing Alley', say: 'Pink mushroom bumpers are extra springy. Hold on to your hat.', at: [[-32, 650], [0, 650], [32, 650], [-18, 700], [18, 700], [0, 745]], sides: true, goes: 3, post: [[-28, 370, 9, 1.25], [28, 370, 9, 1.25], [0, 470, 10, 1.25], [-30, 565, 9, 1.25], [30, 565, 9, 1.25]], fish: [[0, 370], [0, 565]] },
  { name: 'Zigzag Chute', say: 'Bounce right, then bounce left. Like a chilly pinball.', at: [[-26, 665], [-10, 692], [-38, 698], [-22, 726], [2, 722]], sides: true, goes: 3, bank: [[-50, 290, 6, 365, .92], [50, 455, -6, 530, .92]], fish: [[22, 410], [-20, 575]] },
  { name: 'Diamond Deflector', say: 'A giant crystal right in the middle. Pick a wing.', at: [[-34, 655], [-20, 686], [-38, 716], [34, 655], [20, 686], [38, 716]], sides: true, goes: 3, bank: [[0, 355, -24, 435, .92], [0, 355, 24, 435, .92], [-24, 435, 0, 515, .92], [24, 435, 0, 515, .92]], fish: [[-36, 435], [36, 435]] },
  { name: 'Corner Pocket', say: 'They are tucked behind the ice barrier. Bounce round the right.', at: [[-34, 655], [-16, 660], [-36, 690], [-18, 695], [-28, 725]], sides: true, goes: 3, bank: [[-50, 520, -8, 520, .88], [50, 470, 26, 595, .96]], post: [[28, 660, 10, 1.25]], fish: [[32, 460], [-6, 625]] },
  { name: 'Pinball Palace', say: 'Walls, springs and eight very cheerful penguins.', at: [[0, 640], [-24, 660], [24, 660], [-34, 695], [34, 695], [-24, 730], [24, 730], [0, 750]], sides: true, goes: 4, bank: [[-50, 410, -30, 490, .95], [50, 410, 30, 490, .95]], post: [[0, 345, 12, 1.35], [-18, 545, 11, 1.35], [18, 545, 11, 1.35]], fish: [[0, 445], [-34, 545], [34, 545]] },

  // ---- Pack 4: Splash (21..27)
  { name: 'The Narrow Bridge', say: 'Cold water left and right. Keep straight down the icy bridge.', at: [[0, 650], [-16, 680], [16, 680], [-32, 710], [32, 710]], sides: true, goes: 3, hole: [[-33, 330, 38, 220], [33, 330, 38, 220]], fish: [[0, 380], [0, 500]] },
  { name: 'Icy Island', say: 'Hop onto the middle island, then leap the second pond.', at: [[0, 670], [-15, 698], [15, 698], [-30, 726], [0, 726], [30, 726]], sides: true, goes: 3, ramp: [[0, 235, 62, 62, 16], [0, 430, 54, 58, 16]], hole: [[0, 304, 104, 80], [0, 496, 104, 72]], fish: [[0, 345], [0, 532]] },
  { name: 'Twin Bridges', say: 'Left bridge or right bridge. Nobody wants a bath in the middle.', at: [[-34, 660], [-22, 690], [-38, 718], [34, 660], [22, 690], [38, 718]], sides: true, goes: 3, hole: [[0, 335, 44, 215]], fish: [[-36, 440], [36, 440]] },
  { name: 'Ski Jump', say: 'Speed strip straight onto a big ramp. Enjoy the view.', at: [[0, 650], [-16, 678], [16, 678], [-32, 706], [0, 706], [32, 706], [0, 740]], sides: true, goes: 3, zip: [[0, 185, 62, 120, 0, 250]], ramp: [[0, 315, 64, 68, 21]], hole: [[0, 390, 104, 145]], fish: [[0, 460], [0, 560]] },
  { name: 'Stepping Stones', say: 'Left pond, right pond, left pond. Wiggle cleanly through.', at: [[22, 675], [36, 705], [8, 705], [22, 735], [-6, 735]], sides: true, goes: 3, hole: [[-29, 285, 46, 68], [29, 415, 46, 68], [-29, 545, 46, 68]], fish: [[22, 320], [-22, 450], [22, 580]] },
  { name: 'Ramp Over the Wall', say: 'Three ice towers block the lane. Fly right over their heads.', at: [[0, 655], [-18, 686], [18, 686], [-36, 718], [0, 718], [36, 718]], sides: true, goes: 3, ramp: [[0, 345, 64, 65, 19]], post: [[-32, 470, 14], [0, 470, 14], [32, 470, 14]], fish: [[0, 470], [0, 560]] },
  { name: 'The Drawbridge', say: 'Jump the moat, then thread the icy bridge to the castle.', at: [[0, 660], [-20, 682], [20, 682], [-20, 716], [20, 716], [-36, 744], [36, 744]], sides: true, goes: 3, ramp: [[0, 215, 60, 62, 16]], hole: [[0, 284, 104, 66], [-34, 425, 36, 155], [34, 425, 36, 155]], fish: [[0, 316], [0, 505]] },

  // ---- Pack 5: Gusts (28..34)
  { name: 'Crosswind Alley', say: 'The breeze blows right, then back left. Ride the swoop.', at: [[-8, 665], [-24, 695], [8, 695], [-36, 725], [20, 725]], sides: true, goes: 3, zip: [[0, 235, 104, 120, 165], [0, 405, 104, 130, -185]], fish: [[24, 375], [-24, 560]] },
  { name: 'Turbo Lane', say: 'Two shiny speed tracks round a snowbank. Zoom!', at: [[-26, 650], [0, 650], [26, 650], [-26, 690], [0, 690], [26, 690], [-26, 730], [0, 730], [26, 730]], sides: true, goes: 3, zip: [[-32, 240, 36, 180, 0, 240], [32, 240, 36, 180, 0, 240]], drift: [[0, 250, 24, 165]], post: [[0, 520, 13, 1.3]], fish: [[-32, 330], [32, 330]] },
  { name: 'Snowbank Slalom', say: 'Three fluffy drifts. Weave round them to keep your zip.', at: [[16, 665], [34, 696], [0, 696], [-18, 728], [18, 728], [36, 728]], sides: true, goes: 3, drift: [[-22, 255, 56, 82], [22, 385, 56, 82], [-22, 515, 56, 82]], fish: [[32, 295], [-32, 425], [32, 555]] },
  { name: 'The Hairdryer', say: 'Headwind in the middle, turbo breeze along the edges.', at: [[-38, 665], [-22, 692], [-6, 708], [10, 708], [26, 692], [40, 665]], sides: true, goes: 3, zip: [[0, 280, 54, 155, 0, -210], [-40, 280, 24, 155, 0, 220], [40, 280, 24, 155, 0, 220]], fish: [[-40, 360], [40, 360], [0, 520]] },
  { name: 'Slippery Split', say: 'Left ice pushes left, right ice pushes right. Choose wisely.', at: [[-38, 665], [-30, 702], [38, 665], [30, 702]], sides: true, goes: 3, zip: [[-26, 295, 50, 150, -145], [26, 295, 50, 150, 145]], post: [[0, 525, 14]], fish: [[-34, 485], [34, 485]] },
  { name: 'The Tightrope', say: 'No side rails and a breezy crosswind. Lean into it.', at: [[-20, 635], [-8, 664], [4, 693], [16, 722], [28, 750], [0, 750]], sides: false, goes: 3, zip: [[0, 305, 104, 115, 110]], drift: [[34, 455, 30, 105]], fish: [[-18, 360], [0, 515]] },
  { name: 'Blizzard Bowl', say: 'Diagonal gusts, fluffy drifts and a ramp over the slush.', at: [[-34, 665], [-20, 695], [-10, 725], [10, 725], [20, 695], [34, 665], [0, 750], [0, 675]], sides: true, goes: 4, zip: [[0, 205, 104, 90, 125, 105]], drift: [[-34, 315, 34, 110], [34, 315, 34, 110]], ramp: [[0, 435, 56, 60, 16]], hole: [[0, 502, 62, 52]], fish: [[0, 250], [0, 530]] },

  // ---- Pack 6: Glacier (35..41)
  { name: 'Sliding Ice', say: 'A bouncy ice floe is drifting back and forth. Pick your moment.', at: [[0, 655], [-16, 686], [16, 686], [-32, 718], [0, 718], [32, 718]], sides: true, goes: 3, floe: [[445, 28, 1.25, 36, 20]], fish: [[-30, 445], [30, 445]] },
  { name: 'The Ice Gates', say: 'Automatic ice doors. Wait for the gap to slide open.', at: [[-24, 665], [0, 665], [24, 665], [-34, 705], [-12, 705], [12, 705], [34, 705]], sides: true, goes: 3, floe: [[385, 14, 1.35, 28, 18, 0, -26], [385, -14, 1.35, 28, 18, 0, 26], [535, 14, 1.05, 28, 18, 1.57, -26], [535, -14, 1.05, 28, 18, 1.57, 26]], fish: [[0, 385], [0, 535]] },
  { name: 'Walrus Conga', say: 'Three walruses out for a brisk stroll. Mind the whiskers.', at: RACK.slice(0, 6), sides: true, goes: 3, walrus: [[330, 34, 1.2, 0], [455, 34, 1.2, 2.1], [580, 34, 1.2, 4.2]], fish: [[0, 392], [0, 518]] },
  { name: 'The 7-10 Split', say: 'The famous bowling split. Bounce off the springs to get both sides.', at: [[-40, 730], [40, 730], [-28, 692], [28, 692]], sides: true, goes: 3, bank: [[0, 515, -18, 570, .95], [0, 515, 18, 570, .95]], post: [[-14, 620, 10, 1.3], [14, 620, 10, 1.3]], floe: [[405, 28, 1.15, 30, 18]], fish: [[-34, 645], [34, 645]] },
  { name: 'Leap the Walrus', say: 'Mr Tusk is patrolling beneath the ramp. Sail right over his hat.', at: [[0, 645], [-20, 675], [20, 675], [-36, 706], [0, 706], [36, 706], [-18, 738], [18, 738]], sides: true, goes: 3, ramp: [[0, 345, 64, 65, 19]], walrus: [[465, 28, 1.05]], drift: [[-38, 530, 26, 90], [38, 530, 26, 90]], fish: [[0, 465], [0, 565]] },
  { name: 'Tide & Tusk', say: 'Wind, jump, sliding ice and a walrus. Deep breath.', at: [[-34, 660], [-16, 684], [0, 660], [16, 684], [34, 660], [-26, 718], [0, 718], [26, 718], [0, 748]], sides: true, goes: 4, zip: [[0, 205, 104, 85, 105, 140]], ramp: [[0, 300, 62, 60, 17]], hole: [[0, 368, 104, 62]], floe: [[485, 28, 1.2, 34, 18]], walrus: [[585, -30, 1.05]], fish: [[0, 400], [0, 535]] },
  { name: 'Grand Glacier Finale', say: 'Every trick on the rink for all ten penguins. Show them how it is done.', at: RACK, sides: true, goes: 4, bank: [[-50, 195, -26, 275, .92], [50, 195, 26, 275, .92]], zip: [[0, 225, 44, 72, 0, 220]], ramp: [[0, 308, 58, 60, 17]], hole: [[0, 376, 104, 64]], floe: [[490, 28, 1.15, 32, 18]], post: [[-32, 575, 11, 1.3], [32, 575, 11, 1.3]], walrus: [[600, 28, 1.0]], fish: [[0, 408], [-24, 525], [24, 525], [0, 640]] },
];

export const RACKED = { at: RACK, goes: 2 };
const stand = ([x, z], i, a) => ({ x: x + (a.length > 9 ? Math.random() * 3 - 1.500 : 0), z, vx: 0, vz: 0, y: 0, vy: 0, down: 0, away: false, turn: 0, vt: 0, i, x0: x, z0: z, hop: 0 });
export function set(lane, sides = lane.sides) { return { lane, sides, pins: lane.at.map(stand), me: null, t: 0, news: [], fish: (lane.fish ?? []).map(([x, z]) => ({ x, z, got: false })), slid: false }; }
export function slide(g, { x = 0, aim = 0, power = .7, twist = 0, who = SLIDERS.pudding }) { const v = (330 + power * 400) * who.pace; g.me = { x, z: 0, y: 0, vx: Math.sin(aim) * v, vz: Math.cos(aim) * v, vy: 0, twist, who, lean: 0, spin: 0, turn: 0, done: false, wet: false, ditch: false, t: 0, still: 0 }; g.slid = true; }
export const walrus = (g, w) => (w[4] ?? 0) + Math.sin(g.t * w[2] + (w[3] ?? 0)) * w[1];
export const floeX = (g, f) => (f[6] ?? 0) + Math.sin(g.t * f[2] + (f[5] ?? 0)) * f[1];
const over = (q, x, z) => Math.abs(x - q[0]) < q[2] / 2 && z > q[1] && z < q[1] + q[3];

export function tick(g, dt) {
  g.t += dt; g.news.length = 0; const m = g.me, L = g.lane;
  const bump = (o, X, Z, Rr, e, kind) => {
    const dx = o.x - X, dz = o.z - Z, d = Math.hypot(dx, dz);
    if (d >= Rr || !d) return;
    const nx = dx / d, nz = dz / d, v = o.vx * nx + o.vz * nz;
    o.x = X + nx * Rr; o.z = Z + nz * Rr;
    if (v < 0) { o.vx -= (1 + e) * v * nx; o.vz -= (1 + e) * v * nz; if (v < -40) g.news.push([kind, o, -v]); }
  };
  const segBump = (o, q, rad, kind) => {
    const [x1, z1, x2, z2, e = .9] = q, sx = x2 - x1, sz = z2 - z1, l2 = sx * sx + sz * sz;
    if (!l2) return;
    const u = Math.max(0, Math.min(1, ((o.x - x1) * sx + (o.z - z1) * sz) / l2));
    bump(o, x1 + sx * u, z1 + sz * u, rad + 4, e, kind);
  };
  const boxBump = (o, cx, cz, hw, hl, rad, e, kind, vxAdd = 0) => {
    const qx = Math.max(cx - hw, Math.min(cx + hw, o.x)), qz = Math.max(cz - hl, Math.min(cz + hl, o.z));
    const dx = o.x - qx, dz = o.z - qz, d = Math.hypot(dx, dz);
    if (d >= rad) return;
    let nx = 0, nz = -1;
    if (d > .001) { nx = dx / d; nz = dz / d; o.x = qx + nx * rad; o.z = qz + nz * rad; }
    else o.z = cz - hl - rad;
    const rv = (o.vx - vxAdd) * nx + o.vz * nz;
    if (rv < 0) { o.vx -= (1 + e) * rv * nx; o.vz -= (1 + e) * rv * nz; if (rv < -35) g.news.push([kind, o, -rv]); }
  };

  if (m && !m.done) {
    m.t += dt; let v = Math.hypot(m.vx, m.vz), f = 26, floor = 0; const air = () => m.y > floor + .5;
    for (const q of L.ramp ?? []) if (over(q, m.x, m.z)) floor = Math.max(floor, (m.z - q[1]) / q[3] * q[4]);
    if (m.y <= floor + .01) { const rise = floor - m.y; m.y = floor; m.vy = floor > 0 ? Math.max(m.vy, rise / dt) : 0; } else { m.vy -= 1000 * dt; m.y = Math.max(floor, m.y + m.vy * dt); if (m.y === floor && m.vy < -60) { g.news.push(['thump', m, -m.vy]); m.vy = 0; } }
    if (floor > 0) m.vy = (() => { const q = L.ramp.find((k) => over(k, m.x, m.z)); return q[4] / q[3] * m.vz; })();
    if (!air() && !m.ditch) {
      for (const q of L.drift ?? []) if (over(q, m.x, m.z)) { f = 420; if (Math.random() < .3) g.news.push(['snow', m]); }
      for (const q of L.zip ?? []) if (over(q, m.x, m.z)) { m.vx += q[4] * dt; if (q[5]) m.vz += q[5] * dt; f = 0; }
      for (const q of L.hole ?? []) if (over(q, m.x, m.z)) { m.wet = m.done = true; g.news.push(['splash', m]); return; }
    }
    if (!m.ditch && !air()) m.vx += (m.twist * 34 + m.lean * 62) * m.who.curl * dt * (1 + m.z / 700); m.spin += (m.twist * 5 + m.lean * 4 - m.spin) * dt * 3; m.turn += m.spin * dt; v = Math.hypot(m.vx, m.vz); const n = Math.max(0, v - f * dt); if (v) { m.vx *= n / v; m.vz *= n / v; } m.x += m.vx * dt; m.z += m.vz * dt;
    if (!m.ditch) { const s = Math.sign(m.x); if (g.sides) { if (Math.abs(m.x) > HALF - R) { m.x = s * (HALF - R); if (m.vx * s > 0) { if (m.vx * s > 24) g.news.push(['side', m, m.vx * s]); m.vx *= -.72; } } } else if (Math.abs(m.x) > HALF + 2) { m.ditch = true; m.x = s * (HALF + 11); m.vx = 0; m.vz *= .8; g.news.push(['ditch', m]); } }
    if (!air() && !m.ditch) {
      for (const q of L.post ?? []) { const e = q[3] ?? .8; bump(m, q[0], q[1], q[2] + R, e, e > 1 ? 'spring' : 'post'); if (e > 1) { const sp = Math.hypot(m.vx, m.vz); if (sp > 920) { m.vx *= 920 / sp; m.vz *= 920 / sp; } } }
      for (const q of L.bank ?? []) segBump(m, q, R, 'bank');
      for (const fl of L.floe ?? []) boxBump(m, floeX(g, fl), fl[0], fl[3] / 2, fl[4] / 2, R, .85, 'floe', Math.cos(g.t * fl[2] + (fl[5] ?? 0)) * fl[1] * fl[2]);
      for (const w of L.walrus ?? []) bump(m, walrus(g, w), w[0], 17 + R, .7, 'walrus');
    }
    for (const q of g.fish) if (!q.got && Math.hypot(q.x - m.x, q.z - m.z) < 20) { q.got = true; g.news.push(['fish', q]); }
    m.still = v < 12 ? m.still + dt : 0; if (m.still > .4 || m.z > PINS + 230 || m.z < -60 || m.t > 9) m.done = true;
    if (!m.ditch && m.y < 26) for (const p of g.pins) if (!p.away) hit(g, m, p, R, p.down ? 8 : r, m.who.heavy, .3, .45);
  }
  const P = g.pins; for (let i = 0; i < P.length; i++) { const p = P[i]; if (p.away) continue; for (let j = i + 1; j < P.length; j++) if (!P[j].away && (p.down || P[j].down)) hit(g, p, P[j], p.down ? 8 : r, P[j].down ? 8 : r, .3, .3, .5);
    if (p.down) { p.down += dt; const v = Math.hypot(p.vx, p.vz), n = Math.max(0, v - 200 * dt); if (v) { p.vx *= n / v; p.vz *= n / v; } p.x += p.vx * dt; p.z += p.vz * dt; p.turn += p.vt * dt; p.vt *= 1 - 1.300 * dt; for (const q of L.post ?? []) bump(p, q[0], q[1], q[2] + 9, .6, 'tap'); for (const q of L.bank ?? []) segBump(p, q, 8, 'tap'); for (const fl of L.floe ?? []) boxBump(p, floeX(g, fl), fl[0], fl[3] / 2, fl[4] / 2, 8, .6, 'tap'); if (Math.abs(p.x) > 60) { p.x = Math.sign(p.x) * 60; p.vx *= -.6; } if (p.z > PINS + 170) { p.z = PINS + 170; p.vz *= -.45; } } }
}
function hit(g, a, b, ra, rb, ma, mb, e) { const dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz), rr = ra + rb; if (d >= rr || !d) return; const nx = dx / d, nz = dz / d, o = rr - d, k = mb / (ma + mb); if (a !== g.me || true) { a.x -= nx * o * k * (a.down === 0 ? 0 : 1); a.z -= nz * o * k * (a.down === 0 ? 0 : 1); } b.x += nx * o * (1 - k); b.z += nz * o * (1 - k); const v = (b.vx - a.vx) * nx + (b.vz - a.vz) * nz; if (v >= 0) return; const j = -(1 + e) * v / (1 / ma + 1 / mb); a.vx -= j / ma * nx; a.vz -= j / ma * nz; b.vx += j / mb * nx; b.vz += j / mb * nz; for (const p of [a, b]) if (p !== g.me && !p.down && -v > 14) { p.down = .001; p.vt = (Math.sin(p.i * 7 + v) * 8) + (p.vx > 0 ? 3 : -3); g.news.push(['bump', p, -v]); } }
export const quiet = (g) => (!g.me || g.me.done) && g.pins.every((p) => p.away || !p.down || Math.hypot(p.vx, p.vz) < 14);
export const downNow = (g) => g.pins.filter((p) => p.down && !p.away).length;

// ---------- ten-pin scores. rolls is a list of numbers; frames is how many turns there are (10 in a proper game).
export function sheet(rolls, frames = 10) {
  const out = []; let i = 0, sum = 0; for (let f = 0; f < frames; f++) { const a = rolls[i], b = rolls[i + 1], c = rolls[i + 2], last = f === frames - 1; if (a === undefined) { out.push({ balls: [], total: null }); continue; }
    if (last) { const balls = rolls.slice(i), need = a === 10 || a + b === 10 ? 3 : 2, full = balls.length >= need; if (full) sum += balls.reduce((p, q) => p + q, 0); out.push({ balls, total: full ? sum : null, full, last }); continue; }
    if (a === 10) { const ok = c !== undefined; if (ok) sum += 10 + b + c; out.push({ balls: [10], total: ok && out.every((q) => q.total !== null) ? sum : null, full: true, strike: true }); i += 1; } else if (b === undefined) { out.push({ balls: [a], total: null }); i += 1; } else { const sp = a + b === 10, ok = !sp || c !== undefined; if (ok) sum += a + b + (sp ? c : 0); out.push({ balls: [a, b], total: ok && out.every((q) => q.total !== null) ? sum : null, full: true, spare: sp }); i += 2; } }
  return out;
}
export const marks = (f) => { const o = []; let left = 10; f.balls.forEach((b, i) => { if (b === 10 && left === 10) { o.push('X'); left = 10; } else if (i && b === left && left < 10) { o.push('/'); left = 10; } else { o.push(b ? String(b) : '-'); left -= b; if (left <= 0) left = 10; } }); return o; };
