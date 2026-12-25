// The holes and the rolling, with no drawing in here, so a robot can prove every hole can be done (see test/levels.test.mjs).
export const W = 1000, H = 600, R = 11, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
// walls: [x1,y1,x2,y2]  rug: slow circle  slide: [x,y,w,h,pushX,pushY]  puddle: spilt tea  sock: [x, y, length, how fast]  cushion: bouncy circle  tunnel: [x1,y1,x2,y2]
// Bath things.  soap: [x,y,w,h] barely slows you  duck: [x1,y1,x2,y2,r,how fast] swims to and fro  bubble: [x,y,r] bounces you once, then pops
// drain: [x,y,r,outX,outY] pulls you in and drops you out of the tap  jet: [x,y,w,h,pushX,pushY,seconds] on, then off  gate: [x1,y1,x2,y2,seconds] shut, then open
export const COURSES = [
  { name: 'The Bed', best: 'best', about: 'Nine holes across the comfiest bed in the world.', done: 'Time for a nap', holes: [
    { name: 'Breakfast in Bed', par: 2, tee: [150, 300], cup: [850, 300], cushions: [[500, 90, 46], [500, 510, 46]] },
    { name: 'The Long Lump', par: 3, tee: [140, 470], cup: [860, 470], walls: [[500, 600, 500, 230]], rugs: [[500, 110, 80]] },
    { name: 'Three Naps', par: 3, tee: [120, 120], cup: [880, 490], cushions: [[360, 210, 54], [520, 350, 60], [690, 240, 54]] },
    { name: 'Slippery Sheet', par: 3, tee: [130, 480], cup: [870, 130], slides: [[330, 60, 340, 480, 0, 330]], walls: [[330, 0, 330, 60], [670, 540, 670, 600]] },
    { name: 'Sock Windmill', par: 3, tee: [130, 300], cup: [880, 300], walls: [[500, 0, 500, 200], [500, 400, 500, 600]], socks: [[500, 300, 92, 1.5]] },
    { name: 'Mind the Tea', par: 4, tee: [120, 510], cup: [880, 90], puddles: [[400, 400, 86], [640, 210, 92]], cushions: [[260, 180, 44], [800, 440, 50]] },
    { name: 'Under the Duvet', par: 3, tee: [120, 300], cup: [880, 300], walls: [[500, 0, 500, 600]], tunnels: [[330, 110, 720, 500], [330, 490, 720, 110]], rugs: [[720, 300, 66]] },
    { name: 'Snore Lane', par: 4, tee: [110, 90], cup: [110, 510], walls: [[0, 300, 760, 300]], slides: [[770, 160, 230, 280, -210, 0]], cushions: [[440, 150, 40], [440, 450, 40]] },
    { name: 'The Big Yawn', par: 5, tee: [110, 520], cup: [500, 300], walls: [[380, 180, 620, 180], [380, 180, 380, 420], [380, 420, 520, 420]], socks: [[620, 420, 92, 1.8], [240, 250, 80, -1.3]], puddles: [[830, 110, 74]], cushions: [[820, 480, 50]] },
  ] },
  { name: 'The Bath', best: 'best2', about: 'Nine wet ones. Ducks, bubbles, and do mind the plughole.', done: 'Nice and clean', wet: true, holes: [
    { name: 'One Duck', par: 2, tee: [150, 300], cup: [850, 300], ducks: [[500, 130, 500, 470, 44, .9]] },
    { name: 'Dropped the Soap', par: 3, tee: [130, 490], cup: [870, 110], soaps: [[290, 40, 420, 520]], walls: [[500, 600, 500, 330]], cushions: [[500, 90, 42]] },
    { name: 'Bubble Trouble', par: 3, tee: [120, 300], cup: [880, 300], walls: [[500, 0, 500, 170], [500, 430, 500, 600]], bubbles: [[500, 215, 32], [500, 300, 40], [500, 385, 32], [660, 230, 36], [660, 370, 36], [340, 140, 30], [340, 460, 30], [780, 300, 30]] },
    { name: 'Down the Plughole', par: 3, tee: [120, 110], cup: [880, 490], walls: [[640, 0, 640, 600]], drains: [[390, 340, 190, 820, 120]], rugs: [[760, 330, 60]] },
    { name: 'Hot Tap, Cold Tap', par: 3, tee: [110, 300], cup: [890, 300], jets: [[290, 0, 150, 600, 0, 560, 1.7], [560, 0, 150, 600, 0, -560, 2.3]], cushions: [[500, 60, 34], [500, 540, 34]] },
    { name: 'The Sponge Gates', par: 3, tee: [110, 470], cup: [890, 130], walls: [[370, 0, 370, 380], [650, 220, 650, 600], [370, 540, 370, 600], [650, 0, 650, 60]], gates: [[370, 380, 370, 540, 1.6], [650, 60, 650, 220, 2.1]] },
    { name: 'Duck Parade', par: 4, tee: [110, 520], cup: [880, 90], ducks: [[300, 110, 300, 490, 40, .8], [500, 490, 500, 110, 46, .6], [700, 110, 700, 490, 40, 1]], soaps: [[400, 0, 200, 600]], bubbles: [[800, 200, 34], [880, 210, 34]] },
    { name: 'Toothpaste Twist', par: 4, tee: [100, 90], cup: [500, 300], walls: [[200, 0, 200, 440], [200, 440, 780, 440], [780, 440, 780, 170], [780, 170, 370, 170], [370, 170, 370, 290]], soaps: [[210, 455, 680, 145]], jets: [[800, 180, 190, 260, 0, -300, 2.6]], bubbles: [[600, 85, 32]] },
    { name: 'The Whole Tub', par: 5, tee: [110, 300], cup: [900, 300], walls: [[330, 0, 330, 210], [330, 390, 330, 600], [780, 170, 780, 430]], gates: [[330, 210, 330, 390, 2]], ducks: [[620, 90, 620, 510, 44, .8]], drains: [[480, 300, 95, 900, 90]], puddles: [[900, 510, 62]], bubbles: [[690, 200, 34], [690, 400, 34]] },
  ] },
  { name: 'The Kitchen Table', best: 'best3', theme: 'kitchen', about: 'Nine tasty holes. Butter slides, biscuit walls, and mind the jam.', done: 'Time for elevenses', holes: [
    { name: 'Butter Pat', par: 2, tee: [140, 300], cup: [860, 300], soaps: [[300, 140, 400, 320]], cushions: [[500, 120, 44], [500, 480, 44]] },
    { name: 'Biscuit Maze', par: 3, tee: [120, 120], cup: [880, 480], walls: [[350, 0, 350, 370], [650, 230, 650, 600]], soaps: [[390, 410, 220, 170]] },
    { name: 'Spilled Jam', par: 3, tee: [130, 480], cup: [870, 120], puddles: [[380, 340, 76], [620, 250, 80]], cushions: [[240, 140, 44], [760, 470, 48]], rugs: [[500, 510, 66]] },
    { name: 'Teapot Slope', par: 3, tee: [120, 300], cup: [880, 300], slides: [[280, 40, 200, 520, 0, -280], [520, 40, 200, 520, 0, 280]], walls: [[500, 190, 500, 410]] },
    { name: 'Cereal Bowl', par: 3, tee: [120, 110], cup: [880, 490], walls: [[620, 0, 620, 600]], drains: [[360, 350, 180, 810, 110]], cushions: [[720, 360, 42]], rugs: [[880, 270, 56]] },
    { name: 'Egg Timer', par: 3, tee: [120, 480], cup: [880, 120], walls: [[420, 0, 420, 320], [420, 480, 420, 600], [680, 180, 680, 600]], gates: [[420, 320, 420, 480, 1.8], [680, 0, 680, 180, 2.0]], soaps: [[450, 100, 200, 400]] },
    { name: 'Toast Rack', par: 4, tee: [110, 100], cup: [890, 500], walls: [[280, 0, 280, 420], [500, 180, 500, 600], [720, 0, 720, 420]], bubbles: [[280, 500, 34], [500, 95, 34], [720, 500, 34]] },
    { name: 'Sugar Spin', par: 4, tee: [120, 300], cup: [880, 300], socks: [[380, 300, 84, 1.4], [640, 300, 84, -1.5]], puddles: [[510, 100, 64], [510, 500, 64]], soaps: [[260, 180, 480, 240]] },
    { name: 'Grand Breakfast', par: 5, tee: [100, 510], cup: [500, 300], walls: [[370, 170, 630, 170], [630, 170, 630, 430], [480, 430, 630, 430]], gates: [[370, 170, 370, 430, 1.9]], slides: [[700, 120, 240, 360, -240, 0]], puddles: [[220, 120, 66]], cushions: [[820, 510, 46], [200, 340, 42]] },
  ] },
  { name: 'The Toy Carpet', best: 'best4', theme: 'toys', about: 'Nine playroom holes. Wooden blocks, bouncy balls, and train tracks.', done: 'Tidy up time', holes: [
    { name: 'Bouncy Balls', par: 2, tee: [130, 300], cup: [870, 300], cushions: [[370, 200, 42], [370, 400, 42], [530, 300, 52], [690, 200, 42], [690, 400, 42]] },
    { name: 'Wooden Blocks', par: 3, tee: [120, 500], cup: [880, 100], walls: [[300, 340, 520, 340], [520, 340, 520, 160], [680, 440, 680, 230], [680, 230, 860, 230]], cushions: [[180, 160, 46]] },
    { name: 'Train Track', par: 3, tee: [110, 110], cup: [110, 490], walls: [[0, 300, 740, 300]], slides: [[240, 40, 480, 220, 260, 0], [760, 140, 210, 320, 0, 260], [260, 340, 460, 220, -260, 0]], cushions: [[910, 90, 40], [910, 510, 40]] },
    { name: 'Toy Tunnel', par: 3, tee: [120, 300], cup: [880, 300], walls: [[500, 0, 500, 600]], tunnels: [[300, 120, 700, 480], [300, 480, 700, 120]], cushions: [[280, 300, 46], [700, 300, 46]] },
    { name: 'Pop Goes the Bubble', par: 3, tee: [130, 480], cup: [870, 120], walls: [[440, 0, 440, 200], [440, 400, 440, 600], [660, 0, 660, 180], [660, 380, 660, 600]], bubbles: [[440, 250, 34], [440, 350, 34], [550, 300, 42], [660, 235, 34], [660, 325, 34]] },
    { name: 'Clockwork Parade', par: 4, tee: [110, 300], cup: [890, 300], ducks: [[320, 100, 320, 500, 40, .85], [520, 500, 520, 100, 44, .75], [720, 100, 720, 500, 40, .95]], rugs: [[420, 140, 58], [620, 460, 58]] },
    { name: 'Domino Alley', par: 4, tee: [110, 100], cup: [890, 500], walls: [[260, 0, 260, 390], [500, 210, 500, 600], [740, 0, 740, 390]], gates: [[260, 390, 260, 530, 1.7], [740, 390, 740, 530, 2.1]], slides: [[310, 360, 150, 200, 0, -240]] },
    { name: 'Spinning Tops', par: 4, tee: [120, 490], cup: [880, 110], socks: [[320, 360, 82, 1.6], [530, 250, 86, -1.5], [720, 380, 80, 1.7]], cushions: [[220, 120, 44], [810, 490, 44]] },
    { name: 'Playroom Fortress', par: 5, tee: [100, 300], cup: [900, 300], walls: [[340, 0, 340, 200], [340, 400, 340, 600], [660, 0, 660, 600]], gates: [[340, 200, 340, 400, 1.9]], ducks: [[500, 110, 500, 490, 42, .8]], tunnels: [[580, 110, 760, 490], [580, 490, 760, 110]], bubbles: [[820, 240, 32], [820, 360, 32]], rugs: [[780, 300, 56]] },
  ] },
  { name: 'The Garden Lawn', best: 'best5', theme: 'garden', about: 'Nine sunny holes. Clover slopes, garden hoses, and muddy patches.', done: 'Back inside for tea', holes: [
    { name: 'Clover Patch', par: 2, tee: [140, 300], cup: [860, 300], rugs: [[420, 160, 90], [580, 440, 90]], cushions: [[500, 100, 40], [500, 500, 40]] },
    { name: 'Garden Hose', par: 3, tee: [120, 480], cup: [880, 120], jets: [[280, 0, 140, 600, 0, -480, 1.8], [580, 0, 140, 600, 0, 480, 2.2]], cushions: [[500, 300, 44]] },
    { name: 'Muddy Puddles', par: 3, tee: [120, 300], cup: [880, 300], puddles: [[370, 210, 76], [520, 410, 82], [670, 200, 76]], cushions: [[370, 470, 42], [670, 470, 42]] },
    { name: 'Flowerpot Wall', par: 3, tee: [120, 110], cup: [880, 490], walls: [[360, 80, 640, 320], [360, 520, 640, 280]], soaps: [[180, 380, 360, 180]], cushions: [[790, 130, 48]] },
    { name: 'Rabbit Burrow', par: 3, tee: [120, 500], cup: [880, 100], walls: [[480, 0, 480, 600]], tunnels: [[320, 120, 700, 470], [320, 470, 700, 130]], rugs: [[680, 290, 72]], puddles: [[280, 290, 68]] },
    { name: 'Sprinkler Spin', par: 4, tee: [110, 300], cup: [890, 300], socks: [[420, 220, 82, 1.5], [620, 380, 82, -1.5]], jets: [[240, 0, 120, 600, 0, 440, 2.0], [720, 0, 120, 600, 0, -440, 2.1]] },
    { name: 'Pond and Frogs', par: 4, tee: [110, 100], cup: [890, 500], puddles: [[340, 360, 84], [660, 240, 84]], ducks: [[500, 90, 500, 510, 42, .85]], cushions: [[220, 490, 44], [780, 110, 44]] },
    { name: 'Hedge Maze', par: 4, tee: [100, 510], cup: [900, 90], walls: [[300, 200, 300, 600], [540, 0, 540, 400], [760, 200, 760, 600]], gates: [[540, 400, 540, 540, 1.9]], slides: [[340, 80, 160, 280, 0, 250]], rugs: [[650, 120, 64]] },
    { name: 'Secret Garden', par: 5, tee: [110, 300], cup: [880, 300], walls: [[560, 0, 560, 600]], drains: [[390, 300, 165, 760, 100]], puddles: [[760, 490, 66]], jets: [[600, 180, 130, 240, 300, 0, 2.2]], cushions: [[230, 120, 42], [230, 480, 42]] },
  ] },
  { name: 'The Blanket Tent', best: 'best6', theme: 'tent', about: 'Nine cosy finale holes. Torch beams, hanging socks, and pillow forts.', done: 'Champion of the Fort', holes: [
    { name: 'Torch Beam', par: 2, tee: [130, 300], cup: [870, 300], slides: [[270, 180, 460, 240, 300, 0]], cushions: [[420, 120, 44], [580, 480, 44]] },
    { name: 'Fairy Light Alley', par: 3, tee: [110, 490], cup: [890, 110], walls: [[380, 0, 380, 310], [640, 290, 640, 600]], bubbles: [[380, 380, 36], [380, 480, 36], [640, 120, 36], [640, 220, 36], [510, 300, 40]] },
    { name: 'Hanging Socks', par: 3, tee: [120, 300], cup: [880, 300], walls: [[500, 0, 500, 150], [500, 450, 500, 600]], socks: [[360, 300, 82, 1.4], [640, 300, 82, -1.6]], rugs: [[500, 300, 62]] },
    { name: 'Pillow Fort', par: 3, tee: [110, 100], cup: [890, 500], walls: [[360, 0, 360, 260], [360, 420, 360, 600], [660, 0, 660, 180], [660, 340, 660, 600]], gates: [[360, 260, 360, 420, 1.7], [660, 180, 660, 340, 2.1]], cushions: [[510, 120, 42], [510, 480, 42]] },
    { name: 'Cocoa Spill', par: 4, tee: [110, 500], cup: [890, 100], puddles: [[350, 390, 80], [520, 260, 80], [700, 160, 74]], soaps: [[180, 60, 320, 220], [520, 360, 340, 200]], cushions: [[220, 140, 44], [790, 460, 44]] },
    { name: 'Secret Passage', par: 4, tee: [110, 100], cup: [110, 500], walls: [[0, 300, 1000, 300]], tunnels: [[840, 140, 840, 460]], ducks: [[480, 70, 480, 250, 38, .9], [480, 350, 480, 530, 38, .9]], slides: [[240, 360, 480, 180, -240, 0]] },
    { name: 'Cushion Pinball', par: 4, tee: [110, 300], cup: [890, 300], cushions: [[320, 180, 46], [320, 420, 46], [500, 300, 54], [680, 180, 46], [680, 420, 46]], bubbles: [[410, 300, 34], [590, 300, 34]], jets: [[440, 0, 120, 200, 0, 420, 1.9], [440, 400, 120, 200, 0, -420, 1.9]] },
    { name: 'Midnight Tunnel', par: 4, tee: [100, 510], cup: [900, 90], walls: [[520, 0, 520, 600]], drains: [[320, 260, 165, 740, 460]], socks: [[740, 280, 84, 1.5]], rugs: [[880, 260, 56]], cushions: [[180, 120, 44]] },
    { name: 'Grand Quilt Finale', par: 5, tee: [100, 300], cup: [900, 300], walls: [[300, 0, 300, 200], [300, 400, 300, 600], [720, 0, 720, 170], [720, 430, 720, 600]], gates: [[300, 200, 300, 400, 1.8]], socks: [[520, 300, 90, 1.4]], bubbles: [[720, 235, 34], [720, 365, 34]], slides: [[360, 70, 300, 110, 260, 0]], puddles: [[520, 510, 64]], cushions: [[820, 130, 40], [820, 470, 40]] },
  ] },
];
export const duckAt = ([x1, y1, x2, y2, , v], t) => { const q = .5 - Math.cos(t * v) / 2; return [x1 + (x2 - x1) * q, y1 + (y2 - y1) * q, (x2 - x1) * Math.sin(t * v) * v / 2, (y2 - y1) * Math.sin(t * v) * v / 2]; };
export const jetOn = (j, t) => Math.floor(t / j[6]) % 2 === 0, gateShut = (g, t) => Math.floor(t / g[4]) % 2 === 0;
export const tee = (hole, t = 0) => ({ l: hole, x: hole.tee[0], y: hole.tee[1], vx: 0, vy: 0, z: 1, t, back: [...hole.tee], sunk: 0, hop: 0, popped: [], events: [] });
export const rolling = (s) => Math.hypot(s.vx, s.vy) > 4 || s.sunk || s.z < 1;
/** Rolls the ball s on by dt seconds. What happened goes in s.events as [name, x, y, how hard]. */
export function roll(s, dt) {
  const l = s.l, say = (...e) => s.events.push(e); s.events.length = 0; s.t += dt; if (s.z < 1) s.z = Math.min(1, s.z + dt * 2.2); if (s.sunk) { s.sunk += dt; return; }
  const wall = (x1, y1, x2, y2, r = 10, b = .82, spin = 0, cx = 0, cy = 0) => { const dx = x2 - x1, dy = y2 - y1, u = clamp(((s.x - x1) * dx + (s.y - y1) * dy) / (dx * dx + dy * dy || 1), 0, 1), px = x1 + dx * u, py = y1 + dy * u, nx = s.x - px, ny = s.y - py, d = Math.hypot(nx, ny); if (d >= R + r || !d) return; const X = nx / d, Y = ny / d; s.x = px + X * (R + r); s.y = py + Y * (R + r); const wx = -spin * (py - cy), wy = spin * (px - cx), v = (s.vx - wx) * X + (s.vy - wy) * Y; if (v < 0) { s.vx -= (1 + b) * v * X; s.vy -= (1 + b) * v * Y; if (v < -60) say('wall', s.x, s.y, -v); } };
  const bounce = (x, y, r, kick, vx = 0, vy = 0) => { const dx = s.x - x, dy = s.y - y, d = Math.hypot(dx, dy) || 1; if (d >= r + R) return false; const X = dx / d, Y = dy / d; s.x = x + X * (r + R); s.y = y + Y * (r + R); const v = (s.vx - vx) * X + (s.vy - vy) * Y; if (v < 0) { s.vx -= 2.05 * v * X; s.vy -= 2.05 * v * Y; } s.vx += X * kick; s.vy += Y * kick; return true; };
  const m = 6, q = dt / m; for (let i = 0; i < m; i++) {
    s.x += s.vx * q; s.y += s.vy * q; let f = .62, push = false; const inside = ([x, y, w, hh]) => s.x > x && s.x < x + w && s.y > y && s.y < y + hh;
    for (const [x, y, r] of l.rugs ?? []) if (Math.hypot(s.x - x, s.y - y) < r) f = 3.4; for (const b of l.slides ?? []) if (inside(b)) { s.vx += b[4] * q; s.vy += b[5] * q; f = .3; push = true; }
    for (const b of l.soaps ?? []) if (inside(b)) f = .16; for (const b of l.jets ?? []) if (inside(b) && jetOn(b, s.t)) { s.vx += b[4] * q; s.vy += b[5] * q; push = true; }
    for (const [x, y, r, ox, oy] of l.drains ?? []) { const dx = x - s.x, dy = y - s.y, d = Math.hypot(dx, dy) || 1; if (d < r) { const g = 420 * (1 - d / r) + 90; s.vx += (dx / d * g - dy / d * g * .5) * q; s.vy += (dy / d * g + dx / d * g * .5) * q; push = true; f = 1.1; if (d < 26) { say('drain', x, y); s.x = ox; s.y = oy; s.vx = (Math.floor(s.t * 7) % 3 - 1) * 60; s.vy = 210; s.z = .3; return; } } }
    const sp = Math.hypot(s.vx, s.vy), ns = Math.max(0, sp - (sp * f + (push ? 0 : f === .16 ? 12 : 22)) * q); if (sp) { s.vx *= ns / sp; s.vy *= ns / sp; } wall(0, 0, W, 0); wall(0, H, W, H); wall(0, 0, 0, H); wall(W, 0, W, H); for (const w of l.walls ?? []) wall(...w, 13); for (const g of l.gates ?? []) if (gateShut(g, s.t)) wall(g[0], g[1], g[2], g[3], 11, .7);
    for (const [j, [x, y, r]] of (l.cushions ?? []).entries()) if (bounce(x, y, r, 130)) say('cushion', s.x, s.y, j);
    for (const [j, d] of (l.ducks ?? []).entries()) { const [x, y, vx, vy] = duckAt(d, s.t); if (bounce(x, y, d[4], 60, vx, vy)) say('duck', x, y, j); }
    for (const [j, [x, y, r]] of (l.bubbles ?? []).entries()) if (!s.popped.includes(j) && bounce(x, y, r, 20)) { s.popped = [...s.popped, j]; s.vx *= .7; s.vy *= .7; say('pop', x, y, r); }
    for (const [x, y, len, v] of l.socks ?? []) for (const o of [0, Math.PI / 2]) { const a = s.t * v + o; wall(x - Math.cos(a) * len, y - Math.sin(a) * len, x + Math.cos(a) * len, y + Math.sin(a) * len, 9, .7, v, x, y); }
    for (const [x, y, r] of l.puddles ?? []) if (Math.hypot(s.x - x, s.y - y) < r * .82) { say('splash', s.x, s.y); [s.x, s.y] = s.back; s.vx = s.vy = 0; s.z = .01; return; }
    if (!s.hop) for (const [a, b, c2, d] of l.tunnels ?? []) for (const [x, y, X, Y] of [[a, b, c2, d], [c2, d, a, b]]) if (Math.hypot(s.x - x, s.y - y) < 25) { say('tunnel', x, y); s.x = X; s.y = Y; s.hop = .7; break; }
    const dx = l.cup[0] - s.x, dy = l.cup[1] - s.y, d = Math.hypot(dx, dy), v = Math.hypot(s.vx, s.vy); if (d < 34 && v < 420) { s.vx += dx * 22 * q; s.vy += dy * 22 * q; } if (d < 15 && v < 520) { s.sunk = .01; [s.x, s.y] = l.cup; say('in', s.x, s.y); return; }
  }
  s.hop = Math.max(0, s.hop - dt); if (Math.hypot(s.vx, s.vy) < 9 && ![...(l.slides ?? []), ...(l.jets ?? []).filter((j) => jetOn(j, s.t))].some(([x, y, w, hh]) => s.x > x && s.x < x + w && s.y > y && s.y < y + hh) && !(l.drains ?? []).some(([x, y, r]) => Math.hypot(s.x - x, s.y - y) < r)) s.vx = s.vy = 0;
}
export const hit = (s, a, power) => { s.back = [s.x, s.y]; s.vx = Math.cos(a) * power; s.vy = Math.sin(a) * power; };
