// The island: where everything stands, the ground it stands on, and the bits that move.
import { SPOTS } from './craft.js';
const I = '#2a1c3d', W = '#fff';
export const MAPS = {
  clover: { name: 'Clover Isle', beach: '#fff0c4', grass1: '#8fd66c', grass2: '#7fcb60', patch1: '#8fd86c90', patch2: '#6fbc5490', trees: ['#4fa84a', '#5fb850', '#3f9858', '#7ac24f'], meadow: '#a5e67e', broom: ['#9a7ad8', '#b49af0', '#d0bcff'] },
  atoll: { name: 'Coral Atoll', beach: '#ffe4a8', grass1: '#9ce06c', grass2: '#7ad068', patch1: '#ffe8a880', patch2: '#7ad88890', trees: ['#3eb868', '#54cc6a', '#2ea46e', '#7ad854'], meadow: '#b6ec88', broom: ['#ff88a8', '#ffa8c4', '#ffd0e0'] },
  fjord: { name: 'Pine Fjord', beach: '#d8e0ec', grass1: '#6eb884', grass2: '#5aa878', patch1: '#78c49490', patch2: '#4e966c90', trees: ['#2d7a64', '#388e72', '#266c58', '#469e7c'], meadow: '#8ad49c', broom: ['#6e84c4', '#8ea4dc', '#b4c8f4'] },
};
export const WEATHER = [
  { id: 'sun', name: 'A fine day', line: 'Not a cloud. Well, one. It is lost.', sea: ['#4fc3ee', '#2f94d8'], tint: null },
  { id: 'wind', name: 'A breezy day', line: 'Hold on to your hats. And your balloons.', sea: ['#5fb8e0', '#3a86c8'], tint: null, wind: 13 },
  { id: 'snow', name: 'A snowy day', line: 'Wings will need a good brush.', sea: ['#8fc4e4', '#5f94c4'], tint: '#e8f2ff', a: .13, snow: 1 },
  { id: 'night', name: 'The night shift', line: 'All the lamps are on. Whisper your engines.', sea: ['#26407f', '#182a5e'], tint: '#1a1c56', a: .5, night: 1 },
  { id: 'fog', name: 'A foggy day', line: 'If you see a dragon, it is probably a dragon.', sea: ['#9fc4d4', '#74a0b8'], tint: '#dfe8f0', a: .22, fog: 1 },
  { id: 'dusk', name: 'A golden evening', line: 'Everybody wants a window seat.', sea: ['#f0a07a', '#b0609a'], tint: '#ff9a5a', a: .2 },
  { id: 'rain', name: 'A drizzly day', line: 'Lovely weather for the geese.', sea: ['#6f9fc4', '#4a74a4'], tint: '#5a74a4', a: .22, rain: 1 },
  { id: 'rainbow', name: 'A rainbow afternoon', line: 'Fresh shower, shiny sky, double colours.', sea: ['#58ccf2', '#3498dc'], tint: null, rainbow: 1 },
  { id: 'aurora', name: 'Northern lights', line: 'Green ribbons dancing over the runway.', sea: ['#1e3870', '#12244c'], tint: '#182058', a: .46, night: 1, aurora: 1 },
  { id: 'dawn', name: 'A rosy morning', line: 'The bakery on the island just opened.', sea: ['#f6b298', '#68a4dc'], tint: '#ffb898', a: .14 },
  { id: 'blossom', name: 'Blossom breeze', line: 'Pink petals blowing across the meadow.', sea: ['#64ccf0', '#3ea0dc'], tint: '#ffe0f0', a: .08, wind: 8, petals: '#ffb8d8' },
  { id: 'autumn', name: 'A blustery autumn', line: 'Crisp leaves tumbling down the runway.', sea: ['#64a8cc', '#427ea8'], tint: '#f0b878', a: .12, wind: 16, petals: '#e88838' },
  { id: 'starfall', name: 'Shooting stars', line: 'Every passenger gets three wishes.', sea: ['#1c2e68', '#101c48'], tint: '#141848', a: .48, night: 1, stars: 1 },
  { id: 'golden', name: 'High summer', line: 'Deckchairs on the control tower roof.', sea: ['#42d0f4', '#249ad8'], tint: '#fff0a8', a: .08 },
  { id: 'kitewind', name: 'Kite weather', line: 'Windsock is pointing straight out!', sea: ['#54b4e4', '#3084c4'], tint: null, wind: 22 },
  { id: 'misty_dawn', name: 'Misty sunrise', line: 'Soft peach fog and sleepy engines.', sea: ['#d8a8a8', '#7898b8'], tint: '#f0d8d8', a: .2, fog: 1 },
  { id: 'frost', name: 'Sparkly frost', line: 'Every puddle has a crunchy lid.', sea: ['#7cc0e6', '#508ec0'], tint: '#dff0ff', a: .14, snow: 1 },
  { id: 'lavender', name: 'Lavender twilight', line: 'Runway lights twinkling like jam tarts.', sea: ['#7c68b8', '#48408c'], tint: '#6850a8', a: .28, night: 1 },
  { id: 'shower', name: 'Sun shower', line: 'Raindrops and sunshine at the same time.', sea: ['#58bee8', '#388cc8'], tint: '#fff2c4', a: .08, rain: 1, rainbow: 1 },
  { id: 'moonbeam', name: 'Full moon flight', line: 'Bright enough to read a postcard by.', sea: ['#2c4a8a', '#1c3266'], tint: '#283678', a: .36, night: 1, stars: 1 },
  { id: 'gale', name: 'A cheeky gust', line: 'Hold your rudder steady, captains!', sea: ['#489ec8', '#2c6ea4'], tint: '#8aa4c0', a: .14, wind: 26, rain: 1 },
];
const WIDE = {
  run: [[.29, .56], [.71, .56]], meadow: [.145, .72], pad: [.86, .73], nest: [.12, .36], broom: [.5, .295], lake: [.86, .37], gates: [[.36, .8], [.5, .8], [.64, .8]], tower: [.76, .86],
  more: [[.27, .3], [.73, .3], [.235, .86], [.38, .4], [.63, .41], [.045, .56], [.955, .56], [.31, .68], [.7, .67],
    [.21, .24], [.79, .24], [.35, .25], [.65, .25], [.08, .47], [.92, .47], [.25, .44], [.75, .44], [.06, .66],
    [.94, .66], [.27, .79], [.73, .79], [.16, .86], [.84, .86], [.44, .41], [.56, .41], [.43, .67], [.57, .67]],
};
const TALL = {
  run: [[.17, .56], [.83, .56]], meadow: [.2, .7], pad: [.81, .7], nest: [.17, .37], broom: [.5, .27], lake: [.79, .4], gates: [[.2, .845], [.5, .845], [.8, .845]], tower: [.61, .725],
  more: [[.2, .235], [.82, .245], [.43, .4], [.5, .49], [.36, .77], [.07, .49], [.93, .5], [.65, .77], [.07, .79],
    [.32, .22], [.68, .22], [.1, .31], [.9, .31], [.31, .36], [.69, .36], [.1, .6], [.9, .6], [.35, .64],
    [.65, .64], [.12, .77], [.88, .77], [.34, .47], [.66, .47], [.48, .38], [.52, .65], [.08, .86], [.92, .86]],
};
export function layout(w, h) {
  const L = w < 700 ? TALL : WIDE, k = w < 700 ? .62 : Math.min(1.1, w / 1280, h / 700), at = ([x, y]) => [x * w, y * h];
  return { w, h, k, run: L.run.map(at), spots: { runway: at([(L.run[0][0] + L.run[1][0]) / 2, L.run[0][1]]), meadow: at(L.meadow), pad: at(L.pad), nest: at(L.nest), broom: at(L.broom), lake: at(L.lake) }, gates: L.gates.map(at), tower: at(L.tower), more: L.more.map(at), tall: w < 700 };
}
export const doors = (L, k) => (k === 'runway' ? [...L.run] : [L.spots[k]]);
// A picture for every landing place, so nobody has to read.
export function sign(p, k, r) {
  p.dot(0, 0, r, r, SPOTS[k][1]); p.dot(0, 0, r * .82, r * .82, '#ffffffe0'); const s = r / 20;
  p.at(0, 0, () => { if (k === 'runway') { p.path('M-8 12L-4 -12H4L8 12Z', '#4a4468'); p.path('M0 -8v4M0 0v4M0 8v3', null, W, 2.4); } if (k === 'meadow') { for (let i = 0; i < 6; i++) p.dot(Math.cos(i * 1.05) * 7, Math.sin(i * 1.05) * 7, 5, 5, '#ff8fc4'); p.dot(0, 0, 5, 5, '#ffd23a'); } if (k === 'pad') p.text('H', 0, 1, 22, '#e8602a'); if (k === 'nest') { p.ball(-4, -2, 5, 7, '#ffe0ea'); p.ball(5, -2, 5, 7, '#d8f0ff'); p.path('M-12 0Q0 16 12 0Q0 6 -12 0Z', '#a06a34', '#a06a34', 3); } if (k === 'broom') { p.path('M8 -11L-4 3', null, '#a06a34', 4); p.path('M-1 0L-12 6L-6 13L4 5Z', '#e8b04a'); } if (k === 'lake') p.path('M-12 -5q4 -5 8 0t8 0 8 0M-12 4q4 -5 8 0t8 0 8 0', null, '#2f94d8', 4); }, { sx: s });
}
const tree = (p, x, y, s, a, kind) => p.at(x, y, () => {
  p.dot(4, 2, 17, 6, '#1a4a2a30'); p.box(-3, -12, 6, 14, 2, '#8a5a36');
  if (kind === 'fjord') { p.path('M-14 -10L0 -36L14 -10Z', a); p.path('M-11 -22L0 -42L11 -22Z', a); }
  else if (kind === 'atoll') { for (let i = 0; i < 5; i++) p.at(0, -18, () => p.ball(10, 0, 11, 4, a), { rot: -2.4 + i * .75 }); }
  else { p.ball(-8, -18, 12, 11, a); p.ball(8, -18, 12, 11, a); p.ball(0, -28, 13, 12, a); }
}, { sx: s });
export function ground(p, L, wx, mapId = 'clover') {
  const M = MAPS[mapId] ?? MAPS.clover, { c } = p, { w, h, k, tall } = L, g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, wx.sea[0]); g.addColorStop(1, wx.sea[1]); c.fillStyle = g; c.fillRect(0, 0, w, h);
  const isle = (q, col) => { c.fillStyle = col; c.beginPath(); for (let i = 0; i <= 90; i++) { const a = i / 90 * 6.2832, r = 1 + Math.sin(a * 3 + 1) * .025 + Math.sin(a * 7) * .014, X = Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** .62, Y = Math.sign(Math.sin(a)) * Math.abs(Math.sin(a)) ** .62; c.lineTo(w / 2 + X * r * (w * (tall ? .5 : .475) + q), h * .565 + Y * r * (h * .4 + q)); } c.fill(); };
  isle(26 * k, '#ffffff30'); isle(12 * k, M.beach); isle(-6 * k, wx.snow ? '#dbeaf4' : M.grass1); isle(-22 * k, wx.snow ? '#eef6fc' : M.grass2); let r = 7; const R = () => (r = (r * 16807) % 2147483647) / 2147483647; R();
  for (let i = 0; i < 26; i++) { c.fillStyle = wx.snow ? '#ffffff90' : i % 2 ? M.patch1 : M.patch2; c.beginPath(); c.ellipse(w * (.1 + R() * .8), h * (.25 + R() * .6), 60 * k * (1 + R()), 18 * k * (1 + R()), 0, 0, 7); c.fill(); }
  // taxiways, apron, runway
  const road = (pts, W2, col) => { c.strokeStyle = col; c.lineWidth = W2; c.lineCap = c.lineJoin = 'round'; c.beginPath(); pts.forEach(([x, y]) => c.lineTo(x, y)); c.stroke(); }, [A, B] = L.run, mid = L.spots.runway, gy = L.gates[0][1]; for (const [col, W2] of [['#ffffff60', 34], ['#8a86a4', 27]]) { for (const gx of L.gates) road([[mid[0], mid[1]], ...(tall ? [[mid[0], gy]] : [[gx[0], (mid[1] + gy) / 2 + 10 * k]]), [gx[0], gy]], W2 * k, col); }
  p.box(L.gates[0][0] - 74 * k, gy - 30 * k, L.gates[2][0] - L.gates[0][0] + 148 * k, 66 * k, 18 * k, '#9b97b4');
  road([A, B], 78 * k, '#ffffff50'); road([A, B], 68 * k, '#5a5674'); c.setLineDash([26 * k, 20 * k]); road([[A[0] + 40 * k, A[1]], [B[0] - 30 * k, B[1]]], 5 * k, W); c.setLineDash([]); for (const [e, s] of [[A, 1], [B, -1]]) for (let i = 0; i < 5; i++) p.box(e[0] - 14 * k + (s < 0 ? -10 * k : 0), e[1] - 26 * k + i * 11 * k, 36 * k, 6 * k, 2, W);
  // meadow
  const [mx, my] = L.spots.meadow; p.dot(mx, my, 92 * k, 58 * k, wx.snow ? '#f8fcff' : M.meadow); for (let i = 3; i > 0; i--) p.dot(mx, my, i * 22 * k, i * 14 * k, i % 2 ? '#ffffffb0' : '#6fcf5a'); for (let i = 0; i < 26; i++) { const a = R() * 6.3, q = .75 + R() * .3; p.dot(mx + Math.cos(a) * 88 * k * q, my + Math.sin(a) * 54 * k * q, 4 * k, 4 * k, ['#fff', '#ffd23a', '#ff8fc4', '#c79aff'][i % 4]); }
  // pad
  const [px, py] = L.spots.pad; p.dot(px, py + 6 * k, 66 * k, 44 * k, '#1a0b4630'); p.dot(px, py, 66 * k, 44 * k, '#ff8f5a'); p.dot(px, py, 56 * k, 37 * k, '#7a7694'); p.dot(px, py, 44 * k, 29 * k, '#8f8bac'); p.at(px, py, () => p.text('H', 0, 2, 52 * k, W), { sy: .7, sx: 1 });
  // lake
  const [lx, ly] = L.spots.lake; p.dot(lx, ly + 3 * k, 104 * k, 62 * k, M.beach); p.dot(lx, ly, 96 * k, 55 * k, wx.night ? '#3a6ac0' : '#5cc8f4'); p.dot(lx - 10 * k, ly - 8 * k, 74 * k, 36 * k, '#ffffff30'); for (let i = 0; i < 9; i++) { const a = 2.3 + i * .16; p.line([[lx + Math.cos(a) * 98 * k, ly + Math.sin(a) * 56 * k], [lx + Math.cos(a) * 98 * k + 2, ly + Math.sin(a) * 56 * k - 16 * k]], '#3f8f4c', 3 * k); }
  // broom hill
  const [bx, by] = L.spots.broom; c.fillStyle = wx.snow ? '#e4eef8' : M.broom[0]; c.beginPath(); c.ellipse(bx, by + 34 * k, 96 * k, 46 * k, 0, 0, 7); c.fill(); p.dot(bx, by + 22 * k, 78 * k, 34 * k, wx.snow ? W : M.broom[1]); p.dot(bx, by + 12 * k, 50 * k, 19 * k, wx.snow ? '#f4f8ff' : M.broom[2]); for (const s of [-1, 1]) p.at(bx + s * 62 * k, by + 22 * k, () => { p.path('M-8 0V-34M8 0V-34M-14 -28H14', null, '#8a5a36', 4); for (const q of [-7, 2, 10]) { p.path(`M${q} -6V-44`, null, '#c98a4a', 3); p.path(`M${q - 5} 6L${q} -10L${q + 5} 6Z`, '#e8b04a'); } }, { sx: k });
  // the tower with the nest
  const [nx, ny] = L.spots.nest; p.at(nx, ny + 8 * k, () => { p.dot(4, 108, 54, 14, '#1a4a2a40'); p.path('M-26 4L-36 106H36L26 4Z', '#b9b2d0'); p.path('M6 4L12 106H36L26 4Z', '#1a0b4622'); for (let i = 0; i < 12; i++) p.box(-24 + (i % 3) * 18 + (Math.floor(i / 3) % 2) * 6 - 4, 20 + Math.floor(i / 3) * 22, 13, 8, 2, '#a49cc0'); p.box(-10, 78, 20, 28, 10, '#6a4a78'); p.box(-6, 40, 12, 18, 6, '#ffe27a'); p.ball(0, 2, 58, 20, '#a06a34'); p.dot(0, -4, 46, 12, '#7a4a24'); p.dot(0, -3, 38, 9, '#e8c078'); for (let i = 0; i < 18; i++) p.at(Math.cos(i * .7) * 50, 2 + Math.sin(i * .7) * 14, () => p.line([[-12, 0], [12, 0]], i % 2 ? '#c98a4a' : '#8a5a2c', 3), { rot: i * .9 }); }, { sx: k });
  // terminal
  const x0 = L.gates[0][0] - 60 * k, x1 = L.gates[2][0] + 60 * k, ty = gy + 40 * k, th = Math.min(62 * k, h - ty - 6); p.box(x0, ty + 6, x1 - x0, th, 14 * k, '#1a0b4630'); p.box(x0, ty, x1 - x0, th, 14 * k, '#fff6e8'); p.box(x0 - 6 * k, ty - 8 * k, x1 - x0 + 12 * k, 16 * k, 8 * k, '#ff7a6a'); for (let x = x0 + 12 * k; x < x1 - 30 * k; x += 34 * k) p.box(x, ty + 16 * k, 24 * k, 22 * k, 5 * k, wx.night ? '#ffe27a' : '#8fdcf4');
  L.gates.forEach(([x, y], i) => { p.box(x - 16 * k, ty - 6 * k, 32 * k, 30 * k, 6 * k, ['#ffd23a', '#7fdc6a', '#5fd0ff'][i]); p.text(String(i + 1), x, ty + 9 * k, 22 * k, I); c.strokeStyle = '#ffd23a'; c.lineWidth = 3 * k; c.beginPath(); c.arc(x, y, 34 * k, 0, 7); c.stroke(); });
  // control tower
  p.at(...L.tower, () => { p.dot(4, 2, 34, 9, '#1a4a2a40'); p.path('M-13 0L-9 -72H9L13 0Z', '#fff6e8'); p.path('M-11 -20H11M-10 -44H10', null, '#ff7a6a', 6); p.path('M-30 -100L-22 -70H22L30 -100Z', wx.night ? '#ffe27a' : '#8fdcf4'); p.path('M-10 -100L-8 -70M10 -100L8 -70', null, W, 3); p.box(-34, -110, 68, 12, 6, '#ff7a6a'); p.path('M0 -110V-128', null, I, 3); }, { sx: k * (tall ? 1 : 1.15) });
  const no = [...Object.values(L.spots), ...L.gates, L.tower, ...L.more.slice(0, 9), A, B], ok = (x, y) => no.every(([a, b]) => Math.hypot((x - a) / 1.15, y - b) > 78 * k) && (Math.abs(y - A[1]) > 56 * k || x < A[0] - 56 * k || x > B[0] + 56 * k) && y < ty - 38 * k && (!tall || y < A[1] || Math.abs(x - mid[0]) > 38 * k);
  for (let i = 0, n = 0; i < 240 && n < (tall ? 18 : 34); i++) { const x = w * (.07 + R() * .86), y = h * (.24 + R() * .62), q = Math.abs(x / w - .5) * 2, v = Math.abs(y / h - .565) / .4; if (q ** 2.6 + v ** 2.6 < .82 && ok(x, y)) { tree(p, x, y, k * (.8 + R() * .5), wx.snow ? '#cfe4ea' : M.trees[n % 4], mapId); n++; } }
}
// Treats that arrive one a day (27 landmarks!).
export const EXTRAS = [
  ['a lighthouse', 'Lizzie lives in it. She is mostly stairs.'],
  ['a windmill', 'It makes a nice breeze and a lot of flour.'],
  ['a teapot fountain', 'It pours all day. Nobody has ever filled a cup.'],
  ['a big wheel', 'You can see the sea from the top. And from the bottom.'],
  ['a hedge dinosaur', 'It needs a haircut every Tuesday.'],
  ['a kite', 'It belongs to nobody. It just turned up.'],
  ['a sandcastle', 'Very grand. The king is a crab.'],
  ['a flower clock', 'It is always half past daisies.'],
  ['a small, polite volcano', 'It only does bubbles.'],
  ['a bandstand', 'Plays brass tunes whenever a plane lands nicely.'],
  ['a giant toadstool', 'Two frogs use it as an umbrella.'],
  ['a wishing well', 'Full of shiny buttons and one wooden spoon.'],
  ['a clock tower', 'Strikes thirteen when it is feeling cheerful.'],
  ['a castle keep', 'A knight waves from the roof with a tea towel.'],
  ['a beehive house', 'Hums softly in the sunshine.'],
  ['a rainbow arch', 'Stays up even when it has not rained.'],
  ['a tiny steam train', 'Goes round in a happy little circle.'],
  ['a star observatory', 'Counts clouds by day and moons by night.'],
  ['a giant pumpkin', 'Won second prize. The marrow won first.'],
  ['a sunflower patch', 'They all turn to watch the planes taxi past.'],
  ['a cosy treehouse', 'Has a rope ladder and a biscuit tin.'],
  ['a marble whale', 'Spouts fizzy lemonade on birthdays.'],
  ['a glass greenhouse', 'Grows enormous strawberries all winter.'],
  ['a picnic gazebo', 'Always smells faintly of cucumber sandwiches.'],
  ['a weathercock', 'Points at whichever plane is loudest.'],
  ['a paper lantern tree', 'Twinkles gold as soon as dusk falls.'],
  ['a golden trophy', 'Awarded for Friendliest Little Airport in the Sea.'],
];
const DRAW = [
  (p, t, wx) => { if (wx.night || wx.fog) p.at(0, -78, () => { p.path('M0 0L150 -26V26Z', '#fff2a050'); }, { rot: t }); p.path('M-13 0L-8 -66H8L13 0Z', W); p.path('M-12 -14L-11 -28H11L12 -14ZM-10 -42L-9 -54H9L10 -42Z', '#e8604c'); p.box(-10, -82, 20, 16, 4, '#ffe27a'); p.path('M-13 -80L0 -94L13 -80Z', '#e8604c'); },
  (p, t) => { p.path('M-16 0L-11 -52H11L16 0Z', '#fff4e4'); p.path('M-14 -50Q0 -70 14 -50Z', '#d8564c'); p.at(0, -50, () => { for (let i = 0; i < 4; i++) p.at(0, 0, () => p.box(0, -38, 9, 34, 2, '#fff', '#8a5a36', 2), { rot: i * 1.571 }); }, { rot: t * 1.4 }); },
  (p, t) => { p.dot(0, 0, 38, 14, '#fff'); p.dot(0, -1, 31, 10, '#5cc8f4'); p.at(-2, -30, () => { p.path('M18 0Q34 -4 32 -20', null, '#ff8fc4', 7); p.ball(0, 0, 22, 18, '#ff8fc4'); p.path('M-19 -2Q-30 -10 -32 2Q-28 12 -16 8', null, '#ff8fc4', 5); p.ball(0, -18, 6, 5, '#ffd23a'); for (let i = 0; i < 6; i++) { const q = (t * 1.3 + i / 6) % 1; p.dot(33 + q * 9, -20 + q * q * 48, 3, 3, '#c98a4a'); } }, { rot: .1 }); },
  (p, t) => { p.path('M-20 0L0 -46L20 0', null, '#8f6ae0', 5); p.at(0, -48, () => { p.c.strokeStyle = '#ff8fc4'; p.c.lineWidth = 4; p.c.beginPath(); p.c.arc(0, 0, 36, 0, 7); p.c.stroke(); for (let i = 0; i < 8; i++) { const a = i * .785 + t * .5, x = Math.cos(a) * 36, y = Math.sin(a) * 36; p.line([[0, 0], [x, y]], '#ff8fc480', 2); p.ball(x, y + 5, 6, 6, ['#ffd23a', '#5fd0ff', '#7fdc6a', '#ff7a6a'][i % 4]); } }); },
  (p, t) => { p.at(0, 0, () => { p.path('M-34 0Q-44 -20 -20 -26Q0 -30 8 -52Q14 -66 32 -60Q42 -54 36 -46L22 -42Q26 -14 18 0H6V-12H-14V0Z', '#4fa84a', '#3a8a40', 3); p.dot(27, -53, 2.5, 2.5, W); for (let i = 0; i < 4; i++) p.ball(-26 + i * 9, -26 - i * 6, 5, 5, '#ff8fc4'); }, { rot: Math.sin(t) * .02 }); },
  (p, t) => { const x = Math.sin(t * .8) * 16, y = -70 + Math.sin(t * 1.1) * 9; p.curve(0, 0, 12, -30, x, y, '#ffffffb0', 2); p.at(x, y, () => { p.path('M0 -20L14 0L0 24L-14 0Z', '#ff6f8f'); p.path('M0 -20L14 0H-14Z', '#ffd23a'); p.path('M0 24q8 8 0 16t0 16', null, '#5fd0ff', 3); }, { rot: Math.sin(t) * .3 }); },
  (p, t) => { p.path('M-32 0V-22H-20V-34H-8V-22H8V-34H20V-22H32V0Z', '#f0cc80'); p.path('M-20 -34L-14 -46L-8 -34ZM8 -34L14 -46L20 -34Z', '#e0b45e'); p.box(-7, -14, 14, 14, 7, '#b98a40'); p.path('M0 -22V-52', null, '#8a5a36', 2); p.path(`M0 -52L${18 + Math.sin(t * 4) * 3} -46L0 -40Z`, '#e8604c'); p.ball(26 + Math.sin(t) * 6, 3, 8, 6, '#ff6a4a'); },
  (p, t) => { p.dot(0, -8, 36, 22, '#3f9e4c'); for (let i = 0; i < 12; i++) p.dot(Math.sin(i * .5236) * 29, -8 - Math.cos(i * .5236) * 17, 5, 5, ['#fff', '#ff8fc4', '#ffd23a'][i % 3]); p.line([[0, -8], [Math.sin(t * .3) * 18, -8 - Math.cos(t * .3) * 11]], '#8a5a36', 4); p.line([[0, -8], [Math.sin(t * 2) * 24, -8 - Math.cos(t * 2) * 14]], '#e8604c', 3); },
  (p, t) => { p.path('M-40 0Q-20 -14 -12 -44H12Q20 -14 40 0Z', '#a0745a'); p.path('M-12 -44Q-10 -30 -4 -36Q2 -24 6 -36Q10 -30 12 -44Z', '#ff8f5a'); p.dot(-7, -16, 2.6, 3, I); p.dot(7, -16, 2.6, 3, I); p.curve(-5, -9, 0, -4, 5, -9, I, 2.5); for (let i = 0; i < 5; i++) { const q = (t * .35 + i / 5) % 1; p.ball(Math.sin(i * 3 + t) * 12 * q, -48 - q * 50, 3 + q * 7, 3 + q * 7, ['#ffffff90', '#ffc4e090', '#c4e8ff90'][i % 3]); } },
  (p) => { p.box(-26, -12, 52, 12, 4, '#fff4e0'); for (const x of [-20, 0, 20]) p.line([[x, -12], [x, -38]], '#c98a4a', 3); p.path('M-30 -36L0 -56L30 -36Z', '#e8604c'); p.ball(0, -58, 5, 5, '#ffd23a'); },
  (p) => { p.box(-7, -26, 14, 28, 4, '#fff4dc'); p.path('M-26 -24Q-24 -54 0 -54Q24 -54 26 -24Z', '#e8485a'); for (const [x, y] of [[-10, -38], [8, -42], [14, -30]]) p.dot(x, y, 4.5, 4.5, W); },
  (p) => { p.box(-20, -18, 40, 20, 4, '#a8b0c4'); p.line([[-16, -18], [-16, -42]], '#8a5a36', 4); p.line([[16, -18], [16, -42]], '#8a5a36', 4); p.path('M-24 -40L0 -56L24 -40Z', '#c8684a'); },
  (p, t) => { p.box(-14, -56, 28, 58, 3, '#f0d8b0'); p.path('M-18 -56L0 -76L18 -56Z', '#5a6a98'); p.dot(0, -38, 10, 10, W); p.line([[0, -38], [0, -45]], I, 2); p.line([[0, -38], [Math.sin(t) * 6, -38 - Math.cos(t) * 6]], '#e8483a', 2); },
  (p) => { p.box(-24, -42, 48, 44, 3, '#c4cce0'); for (let i = 0; i < 3; i++) p.box(-26 + i * 19, -54, 14, 14, 2, '#c4cce0'); p.box(-8, -20, 16, 22, 8, '#6a4a3a'); p.path('M0 -54v-16l16 5-16 5', '#ff6fae'); },
  (p, t) => { p.ball(0, -18, 22, 24, '#ffd23a'); for (const y of [-10, -20, -30]) p.line([[-19, y], [19, y]], '#d89a24', 3); p.dot(0, -12, 6, 7, '#5a3a24'); p.dot(Math.cos(t * 4) * 24, -36 + Math.sin(t * 4) * 8, 4, 3, '#ffd23a'); },
  (p) => { ['#ff6a6a', '#ffb03a', '#ffe24a', '#74dc6a', '#5fc0ff', '#b48aff'].forEach((col, i) => { p.c.strokeStyle = col; p.c.lineWidth = 4; p.c.beginPath(); p.c.arc(0, 0, 34 - i * 4, 3.14, 6.28); p.c.stroke(); }); },
  (p, t) => { const x = Math.sin(t * 1.4) * 14; p.dot(0, 0, 30, 10, '#8a86a4'); p.at(x, -6, () => { p.box(-14, -12, 28, 12, 3, '#e8483a'); p.box(6, -20, 6, 10, 2, '#3a3358'); p.dot(9, -24, 5, 4, '#ffffffc0'); }); },
  (p, t) => { p.box(-22, -26, 44, 28, 4, '#eef4ff'); p.path('M-22 -24Q-20 -52 0 -52Q20 -52 22 -24Z', '#c8d6f0'); p.line([[8, -42], [22, -56 + Math.sin(t) * 3]], '#5a6a98', 6); },
  (p) => { p.ball(-12, -16, 14, 18, '#ff8f2a'); p.ball(12, -16, 14, 18, '#ff8f2a'); p.ball(0, -16, 14, 19, '#ffa03e'); p.box(-3, -40, 6, 10, 2, '#5f8a3a'); },
  (p, t) => { for (const [x, s] of [[-14, .8], [0, 1], [14, .85]]) p.at(x, 0, () => { p.line([[0, 0], [0, -32]], '#4fa84a', 3); for (let i = 0; i < 8; i++) p.dot(Math.cos(i * .785) * 9, -34 + Math.sin(i * .785) * 9, 5, 5, '#ffd23a'); p.ball(0, -34, 6, 6, '#8a5a2c'); }, { sx: s, rot: Math.sin(t + x) * .06 }); },
  (p) => { p.box(-6, -34, 12, 36, 3, '#8a5a36'); p.ball(0, -46, 26, 20, '#4fa84a'); p.box(-14, -48, 28, 20, 4, '#e0a45c'); p.path('M-18 -46L0 -60L18 -46Z', '#d8564c'); },
  (p, t) => { p.dot(0, 0, 32, 10, '#5cc8f4'); p.ball(0, -12, 22, 12, '#7aa4d8'); p.path('M-20 -12L-30 -24L-24 -8Z', '#5a84b8'); p.curve(8, -22, 4, -36 - (t * 8 % 10), 0, -32, '#bfeaff', 3); p.curve(8, -22, 14, -36 - (t * 8 % 10), 18, -32, '#bfeaff', 3); },
  (p) => { p.path('M-26 0V-24Q-24 -48 0 -48Q24 -48 26 -24V0Z', '#d8f4ffcc', '#fff', 3); p.ball(-8, -14, 8, 8, '#58c468'); p.ball(8, -16, 9, 9, '#74dc6a'); p.dot(8, -18, 3, 3, '#ff5a7a'); },
  (p) => { p.box(-24, -8, 48, 10, 4, '#f0d8b0'); p.line([[-18, -8], [-18, -32]], '#fff', 3); p.line([[18, -8], [18, -32]], '#fff', 3); p.path('M-28 -30Q0 -50 28 -30Z', '#5fc4f0'); },
  (p, t) => { p.line([[0, 0], [0, -48]], '#5a5478', 4); p.at(0, -48, () => { p.line([[-18, 0], [18, 0]], '#ffd23a', 3); p.ball(0, -10, 10, 7, '#e8483a'); p.path('M8 -12l8 3-8 3z', '#ffd23a'); }, { rot: Math.sin(t * 2) * .2 }); },
  (p, t) => { p.box(-4, -30, 8, 32, 3, '#8a5a36'); p.ball(0, -40, 24, 18, '#58b468'); for (const [x, y] of [[-14, -34], [0, -46], [14, -34]]) { p.glow(x, y, 16, '#ffd86a', .5 + Math.sin(t * 3 + x) * .2); p.ball(x, y, 5, 6, '#ff8f4a'); } },
  (p, t) => { p.box(-14, -8, 28, 10, 3, '#8a5a36'); p.box(-4, -22, 8, 16, 2, '#ffd23a'); p.path('M-18 -46H18Q16 -22 0 -20Q-16 -22 -18 -46Z', '#ffd23a'); p.glow(0, -34, 24 + Math.sin(t * 3) * 6, '#fff2a0', .5); },
];
export const extra = (p, i, t, wx) => (DRAW[i] ?? DRAW[0])(p, t, wx);
export function alive(p, L, wx, t, n) {
  const { w, h, k } = L;
  for (let i = 0; i < 16; i++) { const x = ((i * 173 + t * 7) % (w + 80)) - 40, y = i % 2 ? h * .03 + (i * 13) % (h * .1) : h - 6 - (i * 7) % 26; p.curve(x, y, x + 8 * k, y - 7 * k, x + 17 * k, y, '#ffffff80', 3 * k); }
  const [lx, ly] = L.spots.lake; for (let i = 0; i < 5; i++) { const x = lx - 60 * k + i * 26 * k + Math.sin(t + i) * 6, y = ly - 22 * k + (i * 17 % 44) * k; p.curve(x, y, x + 8 * k, y - 6 * k, x + 17 * k, y, '#ffffffa0', 2.6 * k); }
  if (wx.night || wx.fog) for (const y of [-40, 40]) for (let i = 0; i <= 10; i++) p.glow(L.run[0][0] + (L.run[1][0] - L.run[0][0]) * i / 10, L.run[0][1] + y * k, 13 * k, (i + Math.floor(t * 4)) % 3 ? '#ffe27a' : '#ffffff', .9);
  const [a, b] = L.run[1]; p.at(a + 62 * k, b - 40 * k, () => { p.line([[0, 30], [0, -16]], '#8a86a4', 4); const s = Math.sin(t * (wx.wind ? 9 : 5)) * (wx.wind ? 5 : 3); for (let i = 0; i < 4; i++) p.path(`M${i * 9} ${-18 + i * 1.500 + s * i * .2}L${i * 9 + 9} ${-16 + i * 1.5 + s * i * .3}V${-6 - i * 1.5 + s * i * .3}L${i * 9} ${-4 - i * 1.5 + s * i * .2}Z`, i % 2 ? W : '#ff7a2a'); }, { sx: k });
  for (let i = 0; i < Math.min(n, DRAW.length); i++) p.at(L.more[i][0], L.more[i][1] + 14 * k, () => DRAW[i](p, t + i, wx), { sx: k * (L.tall ? .76 : .92) });
}
export const tint = (p, L, wx) => {
  if (wx.tint) { p.c.globalAlpha = wx.a; p.c.fillStyle = wx.tint; p.c.fillRect(0, 0, L.w, L.h); p.c.globalAlpha = 1; }
  if (wx.rainbow) { const { c } = p; c.save(); c.globalAlpha = .32; ['#ff6a6a', '#ffb03a', '#ffe24a', '#74dc6a', '#5fc0ff', '#b48aff'].forEach((col, i) => { c.strokeStyle = col; c.lineWidth = 10 * L.k; c.beginPath(); c.arc(L.w * .5, L.h * .92, L.w * .44 - i * 10 * L.k, 3.3, 6.12); c.stroke(); }); c.restore(); }
  if (wx.aurora) { const { c } = p; c.save(); c.globalAlpha = .22; const g = c.createLinearGradient(0, 0, L.w, L.h * .4); g.addColorStop(0, '#58f0b8'); g.addColorStop(.5, '#68b8ff'); g.addColorStop(1, '#c87aff'); c.fillStyle = g; c.fillRect(0, 0, L.w, L.h * .36); c.restore(); }
};
let flakes = null;
export function air(p, L, wx, t, dt) {
  const { c } = p, { w, h } = L;
  if (wx.snow || wx.rain || wx.petals) {
    flakes ??= Array.from({ length: 70 }, () => [Math.random(), Math.random(), .5 + Math.random()]);
    c.fillStyle = wx.petals ?? W; c.strokeStyle = '#e0f0ff90'; c.lineWidth = 2; c.beginPath();
    for (const f of flakes) {
      f[1] = (f[1] + dt * f[2] * (wx.snow ? .09 : wx.petals ? .07 : 1.1)) % 1;
      const x = ((f[0] * w + (wx.snow || wx.petals ? Math.sin(t + f[2] * 20) * 18 + (wx.petals ? t * 14 : 0) : 0)) % w + w) % w, y = f[1] * h;
      if (wx.snow || wx.petals) { c.moveTo(x, y); c.arc(x, y, wx.petals ? 3 + f[2] * 2 : 2 + f[2] * 2, 0, 7); }
      else { c.moveTo(x, y); c.lineTo(x - 3, y + 14); }
    }
    wx.snow || wx.petals ? c.fill() : c.stroke();
  }
  if (wx.stars) { const u = (t * .45) % 1, sx = w * (.15 + u * .7), sy = h * (.06 + u * .22); p.line([[sx, sy], [sx - 34, sy - 11]], '#fff6c080', 3); p.dot(sx, sy, 3.5, 3.5, '#fff'); }
}
export function mist(p, L, t) { const { w, h } = L; for (let i = 0; i < 5; i++) { const x = ((i * .31 + t * .012) % 1.3 - .15) * w, y = h * (.25 + (i * .37 % .55)), r = Math.min(w, h) * .2; p.glow(x, y, r * 1.3, '#f4f8fc', .75); p.glow(x + r * .7, y + r * .1, r, '#f4f8fc', .7); } }
export function clouds(p, L, t, wx) { if (wx.fog) return; for (let i = 0; i < 3; i++) { const x = ((i * .37 + t * .008) % 1.3 - .15) * L.w, y = L.h * (.2 + i * .27), f = '#ffffff55'; p.dot(x, y, 60 * L.k, 20 * L.k, f); p.dot(x - 16 * L.k, y - 15 * L.k, 30 * L.k, 22 * L.k, f); p.dot(x + 20 * L.k, y - 11 * L.k, 26 * L.k, 18 * L.k, f); } }
