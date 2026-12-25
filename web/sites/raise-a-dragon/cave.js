// The cave, what goes in it, what goes in the dragon, toys to toss, and the lands outside.
const I = '#2a1c3d', W = '#fff', star = 'M0 -10L3 -3 10 -3 4 2 6 9 0 5 -6 9 -4 2 -10 -3 -3 -3Z';
const R0 = (n) => ((n * 7919) % 101) / 101;
export function door(w, h) { return w < 700 ? [w * .5, h * .27, w * .4, h * .19] : [w * .5, h * .33, w * .27, h * .27]; }
export function outside(p, w, h, q, t) {
  const { c } = p, [x, y, rx, ry] = door(w, h), night = q > .62, g = c.createLinearGradient(0, y - ry, 0, y + ry); const C = q < .4 ? ['#6fc4f4', '#dcf4ff'] : q < .62 ? ['#f08a7a', '#ffd9a0'] : ['#1c2260', '#5a4aa0']; g.addColorStop(0, C[0]); g.addColorStop(1, C[1]); c.fillStyle = g; c.fillRect(x - rx - 30, y - ry - 30, rx * 2 + 60, ry * 2 + 60);
  if (night) for (let i = 0; i < 40; i++) { c.globalAlpha = .5 + Math.sin(t * 2 + i) * .4; c.fillStyle = W; c.fillRect(x - rx + R0(i + 1) * rx * 2, y - ry + R0(i * 3 + 5) * ry * 1.3, 2.6, 2.6); } c.globalAlpha = 1; p.glow(x + rx * .5, y - ry * .45, ry * .7, night ? '#fff6d0' : '#fff2b0', .8); p.ball(x + rx * .5, y - ry * .45, ry * .15, ry * .15, night ? '#fff2c0' : '#ffe27a'); for (let i = 0; i < 3; i++) { const X = x - rx + ((i * .4 + t * .012) % 1.2) * rx * 2, Y = y - ry * (.5 - i * .2); p.dot(X, Y, ry * .24, ry * .07, night ? '#6a5ab0' : '#ffffffd0'); p.dot(X + 8, Y - ry * .06, ry * .12, ry * .1, night ? '#6a5ab0' : '#ffffffd0'); }
  for (const [col, a, b, k] of [[night ? '#4a4aa0' : '#9ad0c0', .12, .22, 1], [night ? '#3a3f88' : '#7fc47a', .42, .13, 2]]) { c.fillStyle = col; c.beginPath(); c.moveTo(x - rx - 30, y + ry + 30); for (let i = 0; i <= 24; i++) c.lineTo(x - rx - 30 + i / 24 * (rx * 2 + 60), y + ry * a - Math.abs(Math.sin(i * .5 * k + k)) * ry * b * 1.8); c.lineTo(x + rx + 30, y + ry + 30); c.fill(); }
}
export function walls(p, w, h) {
  const { c } = p, [x, y, rx, ry] = door(w, h), G = h * (w < 700 ? .52 : .66), edge = []; for (let i = 0; i <= 40; i++) { const a = i / 40 * 6.2832, r = 1 + Math.sin(a * 5) * .05 + Math.sin(a * 11 + 1) * .03; edge.push([x + Math.cos(a) * rx * r, y + Math.sin(a) * ry * r]); }
  const hole = (grow, col) => { c.fillStyle = col; c.beginPath(); c.rect(0, 0, w, h); edge.forEach(([a, b], i) => { const X = x + (a - x) * grow, Y = y + (b - y) * grow; i ? c.lineTo(X, Y) : c.moveTo(X, Y); }); c.closePath(); c.fill('evenodd'); }; hole(1, '#a48ac0'); hole(1.07, '#8a70ac'); hole(1.2, '#765e9c');
  for (let i = 0; i < 26; i++) { const X = R0(i + 3) * w, Y = R0(i * 5 + 2) * G; if (((X - x) / rx / 1.35) ** 2 + ((Y - y) / ry / 1.4) ** 2 < 1) continue; p.dot(X, Y, 40 + R0(i) * 50, 22 + R0(i * 2) * 20, i % 2 ? '#6a5390' : '#826aa8'); } const g = c.createLinearGradient(0, G - 30, 0, h); g.addColorStop(0, '#b89ac8'); g.addColorStop(1, '#7a5f98'); c.fillStyle = g; c.beginPath(); c.moveTo(0, h); for (let X = 0; X <= w + 30; X += 30) c.lineTo(X, G - 14 + Math.sin(X * .013) * 8); c.lineTo(w, h); c.fill(); p.dot(x, G + 14, rx * 1.1, 26, '#ffe9c840'); for (let i = 0; i < 22; i++) p.dot(R0(i + 9) * w, G + 20 + R0(i * 3) * (h - G), 14 + R0(i) * 22, 5 + R0(i) * 5, '#ffffff1c');
  for (let i = 0; i < 9; i++) { const X = w * (i + .3) / 9, l = 40 + R0(i * 4 + 1) * 70; if (Math.abs(X - x) < rx * .8) continue; p.path(`M${X - 26} -4L${X} ${l}L${X + 26} -4Z`, '#5f4a86'); p.path(`M${X - 26} -4L${X} ${l}L${X - 6} -4Z`, '#6f5a98'); }
  for (const [X, Y, s] of [[.05, 0, 1.2], [.95, 2, 1.3]]) for (let i = 0; i < 4; i++) p.at(w * X + (i - 1.5) * 20, G + Y, () => { const H = 40 + R0(i + X * 10) * 44, col = ['#7fe0f0', '#ff9ed8', '#b8a0ff', '#8ff0b8'][i]; p.path(`M-10 0L-8 ${-H}L0 ${-H - 13}L9 ${-H}L10 0Z`, col); p.path(`M-10 0L-8 ${-H}L0 ${-H - 13}L0 0Z`, '#ffffff50'); }, { rot: (i - 1.5) * .17, sx: s * (w < 700 ? .6 : 1) });
}
// === 54 CRYSTAL CAVE DECORATIONS (3x!) ===
export const DECOR = {
  rug: ['A round rug', (p) => { p.dot(0, -2, 84, 20, '#e8607a'); p.dot(0, -3, 66, 15, '#ffd97a'); p.dot(0, -4, 44, 10, '#e8607a'); }],
  lamp: ['A mushroom lamp', (p, t) => { p.glow(0, -40, 70, '#ffd8a0', .5 + Math.sin(t * 2) * .1); p.box(-7, -34, 14, 34, 6, '#fff4dc'); p.path('M-34 -30Q-32 -66 0 -66Q32 -66 34 -30Z', '#ff8f6a'); for (const [x, y] of [[-14, -44], [8, -54], [18, -40]]) p.dot(x, y, 5, 5, '#fff'); }],
  plant: ['A fern called Fern', (p, t) => { for (let i = 0; i < 7; i++) p.at(0, -26, () => p.path('M0 0Q10 -34 34 -42Q18 -16 0 0Z', i % 2 ? '#5fb85a' : '#7fd06a'), { rot: -2 + i * .42 + Math.sin(t + i) * .04 }); p.path('M-20 -30H20L14 0H-14Z', '#e8905a'); }],
  books: ['A pile of books', (p) => { [['#e8604c', 0, 60], ['#4fb8f0', 4, 52], ['#ffd23a', -5, 56], ['#7fc46a', 3, 44]].forEach(([c, x, w], i) => { p.box(x - w / 2, -14 - i * 14, w, 13, 3, c); p.box(x - w / 2 + 6, -11 - i * 14, w - 9, 7, 1, '#fff8e8'); }); }],
  flag: ['A flag from a sandcastle', (p, t) => { p.line([[0, 0], [0, -90]], '#c98a4a', 5); const s = Math.sin(t * 4) * 5; p.c.fillStyle = '#ffd23a'; p.c.beginPath(); p.c.moveTo(0, -90); p.c.quadraticCurveTo(26, -98 + s, 52, -84 - s); p.c.lineTo(52, -56 - s); p.c.quadraticCurveTo(26, -68 + s, 0, -58); p.c.fill(); p.ball(24, -74, 9, 9, '#e8604c'); }],
  teapot: ['A giant\'s teapot', (p) => { p.path('M28 -26Q54 -30 50 -54', null, '#7fc4e8', 11); p.path('M-28 -16Q-56 -24 -44 -46Q-36 -52 -28 -42', null, '#7fc4e8', 8); p.ball(0, -30, 34, 29, '#7fc4e8'); p.box(-18, -62, 36, 8, 4, '#5fa4d0'); p.ball(0, -66, 7, 7, '#ffd23a'); p.dot(-8, -32, 3, 4, I); p.dot(10, -32, 3, 4, I); p.curve(-4, -24, 1, -18, 6, -24, I, 2.6); }],
  shell: ['A shell that hums', (p) => { p.path('M0 0Q-46 -8 -44 -34Q-26 -66 0 -64Q26 -66 44 -34Q46 -8 0 0Z', '#ffd0dc'); for (let i = -2; i < 3; i++) p.path(`M0 -2Q${i * 14} -30 ${i * 17} -56`, null, '#ff9eb8', 4); }],
  globe: ['A snow globe', (p, t) => { p.dot(0, -44, 32, 32, '#d8f0ff'); p.path('M-14 -20L0 -58L14 -20Z', '#4f9e8a'); for (let i = 0; i < 8; i++) p.dot(Math.sin(i * 2 + t) * 22, -66 + ((i * 9 + t * 14) % 44), 2.4, 2.4, W); p.dot(-12, -56, 7, 10, '#ffffffa0', .4); p.box(-26, -16, 52, 16, 6, '#c9743c'); }],
  gnome: ['A gnome, fishing', (p, t) => { p.path('M-20 0Q-22 -34 0 -36Q22 -34 20 0Z', '#4f9ed8'); p.ball(0, -42, 13, 12, '#ffd8b8'); p.path('M-15 -40Q0 -8 15 -40Q0 -32 -15 -40Z', W); p.path('M-16 -46Q0 -56 16 -46L4 -86Z', '#e8483a'); p.dot(-5, -44, 2, 2, I); p.dot(5, -44, 2, 2, I); p.line([[16, -24], [48, -56]], '#8a5a36', 3); p.line([[48, -56], [48, -18 + Math.sin(t * 2) * 4]], W, 1.6); }],
  drum: ['A very loud drum', (p) => { p.box(-34, -46, 68, 46, 8, '#e8604c'); p.path('M-34 -36L-17 -8L0 -36L17 -8L34 -36', null, '#ffd23a', 4); p.dot(0, -46, 35, 11, '#fff4dc'); p.line([[-10, -52], [-30, -78]], '#c98a4a', 5); p.line([[14, -52], [34, -76]], '#c98a4a', 5); }],
  clock: ['A clock that is always tea', (p, t) => { p.path('M-28 0V-74Q0 -108 28 -74V0Z', '#a8683a'); p.dot(0, -66, 20, 20, '#fff8e4'); p.line([[0, -66], [0, -78]], I, 3); p.line([[0, -66], [Math.sin(t) * 13, -66 - Math.cos(t) * 13]], '#e8483a', 2.5); p.box(-14, -40, 28, 34, 6, '#6a3f24'); p.at(0, -38, () => { p.line([[0, 0], [0, 20]], '#ffd23a', 3); p.dot(0, 22, 6, 6, '#ffd23a'); }, { rot: Math.sin(t * 3) * .4 }); }],
  cushion: ['A cushion with a face', (p) => { p.path('M-40 -4Q-48 -30 -40 -46Q0 -56 40 -46Q48 -30 40 -4Q0 6 -40 -4Z', '#b98aff'); p.dot(-12, -28, 3.5, 4.5, I); p.dot(12, -28, 3.5, 4.5, I); p.curve(-7, -18, 0, -11, 7, -18, I, 3); }],
  rocket: ['A rocket, slightly used', (p) => { p.path('M-22 -14L-40 4V-26ZM22 -14L40 4V-26Z', '#e8604c'); p.path('M-22 -10Q-28 -72 0 -108Q28 -72 22 -10Z', W); p.path('M-14 -78Q-8 -96 0 -108Q8 -96 14 -78Z', '#e8604c'); p.ball(0, -54, 10, 10, '#6fbdf5'); }],
  pumpkin: ['A smiling pumpkin', (p, t) => { p.glow(0, -28, 60, '#ffb84d', .4 + Math.sin(t * 7) * .06); p.ball(-20, -26, 22, 26, '#ff8f2a'); p.ball(20, -26, 22, 26, '#ff8f2a'); p.ball(0, -26, 20, 28, '#ffa03e'); p.box(-4, -62, 8, 14, 3, '#5f8a3a'); p.path('M-18 -34l6 -8 6 8zM6 -34l6 -8 6 8zM-18 -20Q0 -4 18 -20Q0 -14 -18 -20Z', '#ffe98a'); }],
  ship: ['A ship in a bottle', (p, t) => { p.path('M-44 -8Q-52 -44 -20 -44H16L34 -32H48V-20H34L16 -8Z', '#cfeeffc0'); p.box(48, -32, 9, 13, 3, '#c98a4a'); p.at(-14, -14, () => { p.path('M-16 -4H14L8 4H-10Z', '#a8683a'); p.line([[0, -4], [0, -24]], '#6a4a34', 2); p.path('M1 -23Q14 -14 1 -7Z', W); }, { rot: Math.sin(t * 2) * .08 }); }],
  bunting: ['A string of flags', (p, t) => { p.line([[-70, 0], [-70, -92]], '#c98a4a', 5); p.line([[70, 0], [70, -92]], '#c98a4a', 5); for (let i = 0; i < 7; i++) { const x = -70 + i * 20, y = (q) => -90 + Math.sin(q / 7 * 3.14) * 24, a = y(i), b = y(i + 1); p.c.fillStyle = ['#e8604c', '#ffd23a', '#4fb8f0', '#7fdc6a'][i % 4]; p.c.beginPath(); p.c.moveTo(x, a); p.c.lineTo(x + 20, b); p.c.lineTo(x + 10 + Math.sin(t * 4 + i) * 2, (a + b) / 2 + 20); p.c.fill(); } }],
  duck: ['A bath duck, enormous', (p, t) => p.at(0, 0, () => { p.ball(0, -24, 40, 26, '#ffd93b'); p.ball(24, -58, 21, 20, '#ffd93b'); p.dot(30, -62, 3.5, 4, I); p.path('M42 -58L60 -54L42 -48Z', '#ff9234'); }, { rot: Math.sin(t * 2) * .05 })],
  star: ['A star, resting', (p, t) => { p.glow(0, -36, 70, '#fff2a0', .6 + Math.sin(t * 3) * .15); p.at(0, -34, () => p.path(star, '#ffe27a'), { sx: 3.2, rot: Math.sin(t) * .15 }); p.curve(-11, -34, -7, -30, -3, -34, I, 2.5); p.curve(3, -34, 7, -30, 11, -34, I, 2.5); }],
  crystals: ['A glowing crystal cluster', (p, t) => { p.glow(0, -40, 74, '#88f0ff', .45 + Math.sin(t * 2) * .15); for (const [x, h, col, r] of [[-18, 48, '#ff98d8', -.2], [0, 68, '#7fe8f8', 0], [18, 52, '#b8a0ff', .22]]) p.at(x, 0, () => { p.path(`M-11 0L-9 ${-h}L0 ${-h - 14}L9 ${-h}L11 0Z`, col); p.path(`M-9 ${-h}L0 ${-h - 14}L0 0L-11 0Z`, '#ffffff50'); }, { rot: r }); }],
  hammock: ['A cosy hammock', (p, t) => { p.line([[-54, 0], [-54, -64]], '#8a5a36', 6); p.line([[54, 0], [54, -64]], '#8a5a36', 6); p.path(`M-52 -52Q0 ${-16 + Math.sin(t * 2) * 5} 52 -52Q0 ${-4 + Math.sin(t * 2) * 5} -52 -52Z`, '#ff8fb8'); }],
  telescope: ['A brass telescope', (p) => { p.line([[-24, 0], [0, -44], [24, 0]], '#8a5a36', 5); p.at(0, -48, () => { p.box(-38, -8, 76, 16, 6, '#ffd23a'); p.box(26, -11, 16, 22, 4, '#bfeaff'); }, { rot: -.45 }); }],
  gramophone: ['A musical gramophone', (p, t) => { p.box(-26, -24, 52, 24, 5, '#a8683a'); p.dot(0, -26, 20, 5, '#363048'); p.at(12, -32, () => p.path('M-6 8Q0 -28 28 -36Q34 -18 20 -2Q6 8 -6 8Z', '#ffd23a'), { sx: 1 + Math.sin(t * 6) * .04 }); }],
  teacups: ['A wobble of teacups', (p) => { ['#ff8fc4', '#7fd0ff', '#ffe27a'].forEach((col, i) => { p.path(`M${-20 + i * 3} ${-24 - i * 24}H${20 + i * 3}Q${16 + i * 3} ${-i * 24} ${i * 3} ${-i * 24}Q${-16 + i * 3} ${-i * 24} ${-20 + i * 3} ${-24 - i * 24}Z`, col); }); }],
  disco: ['A cave disco ball', (p, t) => { p.line([[0, 0], [0, -26]], '#8f9ac0', 5); p.ball(0, -50, 28, 28, '#dce4f4'); for (let i = 0; i < 12; i++) { const a = i * 2.1 + t; p.box(Math.cos(a) * 16 - 3, -50 + Math.sin(a) * 16 - 3, 6, 6, 1, ['#ff8fc4', '#7fd0ff', '#ffd23a'][i % 3]); } }],
  quilt: ['A folded quilt pile', (p) => { ['#ff7aa8', '#7fd0ff', '#ffd23a'].forEach((col, i) => p.box(-34 + i * 4, -18 - i * 16, 68 - i * 8, 16, 7, col)); }],
  fairyjar: ['A jar of fireflies', (p, t) => { p.glow(0, -34, 62, '#ffe87a', .55 + Math.sin(t * 3) * .15); p.box(-22, -58, 44, 58, 12, '#dff2ff90', '#b8c8e8', 3); p.box(-18, -68, 36, 12, 4, '#c98a4a'); for (let i = 0; i < 5; i++) p.dot(Math.sin(t * 2 + i * 2) * 14, -30 + Math.cos(t * 3 + i) * 18, 4, 4, '#ffe86a'); }],
  castle: ['A tiny sandcastle', (p) => { p.box(-34, -38, 68, 38, 4, '#c8d2ec'); p.box(-38, -52, 20, 20, 2, '#c8d2ec'); p.box(18, -52, 20, 20, 2, '#c8d2ec'); p.box(-10, -24, 20, 24, 10, '#6a4a78'); p.path('M0 -38v-24l20 8-20 8', '#ff6fae'); }],
  bonsai: ['A miniature bonsai', (p) => { p.box(-26, -18, 52, 18, 5, '#5a78b8'); p.curve(0, -18, -14, -44, 10, -64, '#8a5a36', 9); p.ball(-16, -54, 18, 14, '#58b85a'); p.ball(14, -68, 22, 16, '#74d06a'); }],
  musicbox: ['A wind-up music box', (p, t) => { p.box(-28, -32, 56, 32, 6, '#e878a8'); p.box(-22, -26, 44, 20, 3, '#ffd23a'); p.at(0, -48, () => p.path(star, '#fff2a0'), { sx: 1.6, rot: t * 2 }); }],
  lantern: ['A glowing paper lantern', (p, t) => { p.glow(0, -44, 68, '#ffaa6a', .5 + Math.sin(t * 2.5) * .12); p.ball(0, -44, 28, 32, '#ff785a'); p.box(-16, -78, 32, 8, 3, '#ffd23a'); p.box(-14, -14, 28, 8, 3, '#ffd23a'); }],
  chest: ['A treasure chest', (p) => { p.box(-34, -42, 68, 42, 8, '#a0602c'); p.box(-34, -26, 68, 8, 2, '#ffd23a'); p.ball(0, -42, 16, 10, '#ffe86a'); }],
  vane: ['A dragon weathervane', (p, t) => { p.line([[0, 0], [0, -76]], '#6a6288', 5); p.at(0, -76, () => { p.line([[-28, 0], [28, 0]], '#ffd23a', 4); p.ball(0, -14, 14, 9, '#f0604a'); }, { rot: Math.sin(t * 2) * .15 }); }],
  train: ['A wooden toy train', (p) => { p.box(-38, -32, 76, 22, 5, '#e8483a'); p.box(-38, -50, 30, 22, 4, '#ffd23a'); p.box(16, -48, 12, 18, 3, '#4fb8f0'); for (const x of [-24, 2, 24]) p.dot(x, -8, 9, 9, '#3a3358'); }],
  kite: ['A starry kite', (p, t) => { p.line([[0, 0], [0, -46]], '#fff8', 3); p.at(0, -64, () => { p.path('M0 -24L18 0L0 26L-18 0Z', '#5fc4f0'); p.path('M0 -24L18 0H-18Z', '#ffd23a'); }, { rot: Math.sin(t * 2) * .12 }); }],
  prism: ['A rainbow crystal prism', (p, t) => { p.glow(0, -34, 64, '#ff9ce8', .4 + Math.sin(t * 2) * .1); p.path('M-30 0L0 -62L30 0Z', '#eef8ff', '#a8d8ff', 4); p.path('M16 -24L52 -12L52 -28Z', '#ff8fc470'); }],
  hourglass: ['A sparkly hourglass', (p) => { p.box(-24, -68, 48, 8, 3, '#c98a4a'); p.box(-24, -8, 48, 8, 3, '#c98a4a'); p.path('M-18 -60L0 -34L18 -60ZM-18 -8L0 -34L18 -8Z', '#dff2ff90', '#b8c8e8', 3); p.path('M-10 -12L0 -26L10 -12Z', '#ffd23a'); }],
  piggy: ['A pink piggy bank', (p) => { p.ball(0, -28, 34, 24, '#ff9ec4'); p.ball(30, -32, 12, 10, '#ff7ca8'); p.box(-8, -52, 16, 4, 2, '#5a3048'); for (const x of [-16, 16]) p.box(x - 4, -10, 8, 12, 3, '#ff8cb4'); }],
  owlstatue: ['A snowy owl statue', (p) => { p.ball(0, -32, 24, 30, '#f4f6ff'); p.path('M-18 -54L-14 -68L-6 -56ZM18 -54L14 -68L6 -56Z', '#dce4f4'); p.dot(-8, -42, 4, 4, I); p.dot(8, -42, 4, 4, I); p.path('M-4 -36L0 -30L4 -36Z', '#ffa828'); }],
  teapotlamp: ['A teapot nightlight', (p, t) => { p.glow(0, -40, 68, '#ffe27a', .5 + Math.sin(t * 2) * .1); p.ball(0, -24, 26, 20, '#ffd23a'); p.path('M-24 -44L-16 -68H16L24 -44Z', '#ff9ec4'); }],
  cactus: ['A friendly cactus', (p) => { p.path('M-18 -24H18L13 0H-13Z', '#e07a48'); p.box(-10, -72, 20, 50, 10, '#58b862'); p.path('M-10 -46H-22V-60M10 -40H22V-54', null, '#58b862', 11); p.ball(0, -74, 7, 6, '#ff6fae'); }],
  ukulele: ['A tiny ukulele', (p) => p.at(0, -38, () => { p.line([[0, -4], [0, -38]], '#8a5a36', 8); p.ball(0, 18, 22, 20, '#e8a050'); p.ball(0, 0, 16, 14, '#e8a050'); p.dot(0, 12, 7, 7, '#5a3a24'); }, { rot: .28 })],
  mobile: ['A moon & star mobile', (p, t) => { p.line([[0, 0], [0, -86]], '#c98a4a', 4); p.line([[-34, -84], [34, -84]], '#c98a4a', 4); p.at(-28, -56 + Math.sin(t * 2) * 4, () => p.path(star, '#ffd23a'), { sx: 1.4 }); p.at(28, -52 + Math.cos(t * 2) * 4, () => p.ball(0, 0, 12, 12, '#b8a0ff')); }],
  mirror: ['A magic mirror', (p, t) => { p.ball(0, -44, 28, 38, '#ffd23a'); p.ball(0, -44, 21, 31, '#bfeaff'); p.dot(-6, -54 + Math.sin(t * 2) * 3, 6, 12, '#ffffff90', .3); p.box(-12, -8, 24, 10, 3, '#d89a24'); }],
  crownpillow: ['A royal crown pillow', (p) => { p.ball(0, -14, 38, 16, '#9a6cf0'); p.path('M-22 -24L-26 -50L-10 -38L0 -56L10 -38L26 -50L22 -24Z', '#ffd23a'); }],
  campfire: ['A cosy campfire', (p, t) => { p.glow(0, -24, 74, '#ff9a3a', .5 + Math.sin(t * 7) * .12); for (const x of [-24, -8, 8, 24]) p.ball(x, -4, 10, 8, '#8a86a4'); p.path(`M-18 -8Q-22 -36 0 ${-54 - Math.sin(t * 9) * 6}Q22 -36 18 -8Z`, '#ff7a2a'); p.path('M-10 -8Q-10 -24 0 -34Q10 -24 10 -8Z', '#ffe26a'); }],
  stones: ['Glow stepping stones', (p) => { for (const [x, y, col] of [[-26, -6, '#7fe0f0'], [4, -10, '#ff9ed8'], [32, -4, '#8ff0b8']]) p.dot(x, y, 16, 7, col); }],
  vase: ['A mosaic flower vase', (p) => { p.ball(0, -24, 22, 26, '#5fc4f0'); p.box(-12, -56, 24, 14, 4, '#3fa0d8'); for (const [x, col] of [[-8, '#ff7aa8'], [0, '#ffd23a'], [9, '#ff9ad0']]) p.ball(x, -66, 9, 9, col); }],
  dreamcatcher: ['A feather dreamcatcher', (p, t) => { p.line([[0, 0], [0, -24]], '#c98a4a', 4); p.c.strokeStyle = '#ffd23a'; p.c.lineWidth = 5; p.c.beginPath(); p.c.arc(0, -54, 24, 0, 7); p.c.stroke(); for (const x of [-14, 0, 14]) p.ball(x + Math.sin(t * 2 + x) * 2, -22, 5, 11, '#ff8fc4'); }],
  compass: ['A giant brass compass', (p, t) => { p.ball(0, -32, 30, 30, '#ffd23a'); p.ball(0, -32, 23, 23, '#fff8e8'); p.at(0, -32, () => { p.path('M-5 0L0 -18L5 0Z', '#e8483a'); p.path('M-5 0L0 18L5 0Z', '#3a4a88'); }, { rot: Math.sin(t) * .6 }); }],
  crane: ['A giant paper crane', (p) => { p.path('M-36 -30L0 -10L36 -34L12 -4L-12 -4Z', '#fff4f8', '#d8c4dc', 2); p.path('M10 -12L28 -44L38 -40L24 -28Z', '#ffe2ee'); }],
  jellylamp: ['A jellyfish lamp', (p, t) => { p.glow(0, -52, 68, '#ff9ce8', .5 + Math.sin(t * 2) * .1); p.path('M-28 -44Q-26 -78 0 -78Q26 -78 28 -44Z', '#ff8fd8'); for (const x of [-16, -6, 6, 16]) p.curve(x, -44, x + Math.sin(t * 3 + x) * 6, -24, x, -4, '#ffd0f0', 4); }],
  waffle: ['A giant waffle stool', (p) => { p.box(-10, -26, 20, 26, 4, '#c98a4a'); p.dot(0, -32, 36, 14, '#e8a858'); p.dot(0, -38, 12, 7, '#fff2a0'); }],
  cloudmobile: ['A fluffy cloud cushion', (p) => { p.ball(-18, -18, 22, 18, W); p.ball(18, -18, 22, 18, W); p.ball(0, -30, 24, 20, W); p.dot(-8, -22, 3, 3.5, I); p.dot(8, -22, 3, 3.5, I); }],
  well: ['A mini wishing well', (p) => { p.box(-24, -26, 48, 26, 5, '#9ca4c0'); p.line([[-20, -26], [-20, -56]], '#8a5a36', 4); p.line([[20, -26], [20, -56]], '#8a5a36', 4); p.path('M-30 -54L0 -74L30 -54Z', '#e8604c'); }],
};
// === 18 DRAGON FOODS (3x!) ===
export const FOOD = {
  chilli: ['Hot chilli', 'fire', (p) => { p.path('M-14 -10Q-6 18 24 16Q4 6 4 -12Z', '#e8402a'); p.path('M-6 -12Q-6 -22 2 -24', null, '#4f9e3f', 5); }, 'fire', 'Whoosh. The ceiling is fine. The ceiling is used to it.'],
  toast: ['Burnt toast', 'fire', (p) => { p.box(-18, -18, 36, 36, 8, '#c98842'); p.box(-12, -12, 24, 24, 5, '#6a3e20'); }, 'fire', 'Extra crunchy. Sparks came out of both ears.'],
  cinder_pop: ['Cinder popcorn', 'fire', (p) => { p.path('M-16 18L-20 -4H20L16 18Z', '#e8483a'); for (const [x, y] of [[-10, -10], [0, -14], [10, -10], [-4, -4], [6, -4]]) p.ball(x, y, 7, 7, '#ffe89a'); }, 'fire', 'Pop-pop-pop! It popped right inside its tummy.'],
  noodle: ['Seaweed noodles', 'sea', (p) => { p.path('M-22 -2H22Q18 18 0 18Q-18 18 -22 -2Z', '#4f9ed8'); for (let i = 0; i < 4; i++) p.path(`M${-14 + i * 9} -2q-6 -8 0 -14t0 -8`, null, '#5fc48a', 5); }, 'slurp', 'Sluuuuurp.'],
  kelp_roll: ['Kelp sushi', 'sea', (p) => { p.ball(0, 2, 20, 14, '#2f7a58'); p.ball(0, -2, 15, 10, W); p.ball(0, -2, 7, 5, '#ff8a5a'); }, 'slurp', 'Salty, chewy, and surprisingly posh.'],
  pearl_drop: ['Fizzy pearl', 'sea', (p) => { p.ball(0, 0, 18, 18, '#b8f4ff'); p.dot(-6, -6, 6, 6, W); }, 'wobble', 'Blub-blub-hiccup! Three bubbles floated out.'],
  cabbage: ['A whole cabbage', 'leaf', (p) => { p.ball(0, 0, 22, 20, '#9ad86a'); p.path('M-20 2Q-8 -20 0 18Q6 -20 20 0M-14 -10Q0 2 12 -12', null, '#5fa84a', 3.5); }, 'chew', 'Crunch. Even the stalk.'],
  berry_tart: ['Bramble tart', 'leaf', (p) => { p.path('M-22 4H22L16 18H-16Z', '#dca058'); p.ball(0, 0, 18, 10, '#a04298'); p.ball(0, -6, 5, 5, '#5a2468'); }, 'chew', 'Purple tongue! Worth every crumb.'],
  acorn_bun: ['Acorn muffin', 'leaf', (p) => { p.path('M-16 18L-20 0H20L16 18Z', '#d8a45c'); p.ball(0, -4, 19, 13, '#8a5a36'); }, 'chew', 'Smells of cosy woods and warm socks.'],
  floss: ['Cloud floss', 'sky', (p) => { p.line([[0, 8], [0, 24]], '#fff4dc', 5); p.ball(-9, -4, 13, 13, '#cfe4ff'); p.ball(9, -4, 13, 13, '#e4f0ff'); p.ball(0, -14, 13, 13, '#fff'); }, 'float', 'Lighter by the minute.'],
  meringue: ['Cloud puff', 'sky', (p) => { p.ball(0, 6, 20, 12, '#fff8f0'); p.path('M-14 4Q0 -24 14 4Z', '#ffffff'); }, 'float', 'Its feet left the floor for three whole seconds.'],
  wind_wafer: ['Breeze wafer', 'sky', (p) => { p.box(-20, -10, 40, 20, 5, '#b8e0ff', '#7fa8f8', 3); p.line([[-14, 0], [14, 0]], W, 3); }, 'float', 'Crisp as a breezy Tuesday.'],
  cheese: ['Moon cheese', 'moon', (p) => { p.path('M8 -20A20 20 0 1 0 16 14A17 17 0 0 1 8 -20Z', '#ffe27a'); p.dot(-10, -2, 4, 4, '#e8b83a'); p.dot(-3, 11, 3, 3, '#e8b83a'); }, 'heart', 'It went quiet and looked at the sky.'],
  star_biscuit: ['Star biscuit', 'moon', (p) => p.at(0, 0, () => p.path(star, '#ffe27a'), { sx: 2.3 }), 'heart', 'Twinkled all the way down.'],
  midnight_plum: ['Moon plum', 'moon', (p) => { p.ball(0, 2, 18, 19, '#6a4cc0'); p.dot(-6, -6, 5, 7, '#ffffff60'); }, 'heart', 'A dreamy yawn and a tiny sparkle.'],
  jelly: ['Wobbly jelly', 'jolly', (p, t) => p.at(0, 16, () => { p.path('M-20 0L-15 -20Q-12 -30 -6 -26Q0 -34 6 -26Q12 -30 15 -20L20 0Z', '#ff6fae'); p.path('M-24 0H24', null, W, 5); p.dot(-5, -13, 2, 2.5, I); p.dot(5, -13, 2, 2.5, I); }, { rot: Math.sin(t * 8) * .08 }), 'wobble', 'Now all of the dragon wobbles.'],
  cupcake: ['Sprinkle cake', 'jolly', (p) => { p.path('M-16 18L-20 0H20L16 18Z', '#5fc4f0'); p.ball(0, -4, 19, 13, '#ff9ec4'); p.ball(0, -18, 5, 5, '#e8304a'); }, 'wobble', 'Icing on the nose! Refuses to wipe it off.'],
  fizzy_pop: ['Giggle pop', 'jolly', (p) => { p.line([[0, 22], [0, -4]], W, 5); p.ball(0, -10, 16, 16, '#ffd23a'); p.ball(0, -10, 9, 9, '#ff6fae'); }, 'wobble', 'Tickly tongue! Instant giggles.'],
};
// === 18 EGG CARE ITEMS (3x!) ===
export const CARE = {
  stone: ['A hot stone', 'fire', (p) => { p.ball(0, 4, 22, 15, '#6a5a78'); p.path('M-10 0L-2 6L6 -2L12 6', null, '#ff8f3a', 4); }, 'Toasty. The egg goes a bit pink.', 'fire'],
  blanket: ['A warm mitten', 'fire', (p) => { p.ball(0, 4, 16, 18, '#e8504a'); p.ball(14, 0, 8, 7, '#e8504a'); p.box(-14, 14, 28, 8, 3, '#ffd23a'); }, 'Cosy! A tiny warm puff rises off the shell.', 'fire'],
  cocoa: ['Hot cocoa', 'fire', (p) => { p.box(-16, -8, 32, 26, 6, '#ff8f4a'); p.dot(0, -8, 15, 4, '#6a3e20'); p.ball(0, -10, 5, 4, W); }, 'Smells delicious. The egg hums happily.', 'bubble'],
  shell: ['A shell of seawater', 'sea', (p) => { p.path('M-24 -4H24Q20 18 0 18Q-20 18 -24 -4Z', '#ffd0dc'); p.dot(0, -4, 22, 6, '#6fd0e8'); }, 'Splish. Somebody inside goes blub.', 'splash'],
  sponge: ['A sea sponge', 'sea', (p) => { p.box(-20, -14, 40, 28, 10, '#ffd85a'); p.dot(-8, -4, 4, 4, '#d8a428'); p.dot(8, 4, 4, 4, '#d8a428'); }, 'Damp and squelchy! A happy little wiggle.', 'squish'],
  pebble: ['A river pebble', 'sea', (p) => { p.ball(0, 4, 22, 14, '#7cc8e8'); p.dot(-6, -1, 7, 4, '#ffffff70'); }, 'Smooth and cool. Tap tap from inside!', 'splash'],
  moss: ['A moss blanket', 'leaf', (p) => { p.box(-24, -12, 48, 28, 9, '#7fc45a'); for (let i = 0; i < 5; i++) p.dot(-16 + i * 8, -4 + i % 2 * 10, 3, 3, i % 2 ? '#ff9ec4' : '#fff'); }, 'Snug. You can hear a tiny snore.', 'felt-step'],
  daisy: ['A daisy chain', 'leaf', (p) => { for (const x of [-14, 0, 14]) { p.ball(x, 0, 8, 8, W); p.dot(x, 0, 4, 4, '#ffd23a'); } }, 'Pretty! The egg does a proud little tilt.', 'pop'],
  acorn_cap: ['An acorn hat', 'leaf', (p) => { p.path('M-18 8Q0 -18 18 8Z', '#8a5a36'); p.line([[0, -8], [0, -18]], '#6a4024', 4); }, 'Fits right on top! Very dapper.', 'tap'],
  feather: ['A lost feather', 'sky', (p) => p.at(0, 0, () => { p.ball(0, -2, 8, 22, '#d8e8ff'); p.line([[0, 24], [0, -18]], '#7fa8f8', 2.5); }, { rot: .5 }), 'Tickles. The egg does a little hop.', 'giggle'],
  pinwheel: ['A paper windmill', 'sky', (p, t) => { p.line([[0, 24], [0, -4]], '#c98a4a', 4); p.at(0, -4, () => { for (let i = 0; i < 4; i++) p.at(0, 0, () => p.path('M0 0L14 -6L12 8Z', ['#ff7a6a', '#ffd23a', '#7fd0ff', '#8be07a'][i]), { rot: i * 1.57 }); }, { rot: t * 3 }); }, 'Whoosh! The egg hovers half an inch.', 'whoosh'],
  bell_chime: ['A wind chime', 'sky', (p) => { p.line([[-18, -14], [18, -14]], '#c98a4a', 4); for (const x of [-12, 0, 12]) p.box(x - 3, -12, 6, 26, 2, '#9ad8ff'); }, 'Ting-a-ling! Somebody inside hummed back.', 'chime'],
  jar: ['A jar of moonlight', 'moon', (p, t) => { p.glow(0, 0, 34, '#fff2b0', .8); p.box(-14, -14, 28, 32, 8, '#d8e4ff90', '#b0a4e0', 3); p.at(0, 4, () => p.path(star, '#ffe98a'), { rot: t }); p.box(-12, -22, 24, 9, 3, '#8f7ae0'); }, 'It glows right through the shell.', 'magic'],
  lullaby: ['A tiny harp', 'moon', (p) => { p.path('M-14 16V-18Q16 -18 14 16Z', null, '#ffd23a', 5); for (const x of [-6, 0, 6]) p.line([[x, -12], [x, 14]], '#fff8d8', 2); }, 'Dreamy notes. The egg rocks in time.', 'chime'],
  starlight_dust: ['Starry dust', 'moon', (p) => { for (const [x, y, s] of [[-12, -6, 1], [10, 6, .9], [2, -14, .8]]) p.at(x, y, () => p.path(star, '#ffe87a'), { sx: s }); }, 'Sparkles stick to every speckle.', 'sparkle'],
  joke: ['A joke book', 'jolly', (p) => { p.box(-20, -18, 40, 36, 4, '#ff8fc4'); p.box(-14, -12, 28, 24, 3, '#fff8e8'); p.text('ha', 0, 1, 17, '#e8407a'); }, 'You read it one. The whole egg shakes.', 'giggle'],
  kazoo: ['A party kazoo', 'jolly', (p) => { p.box(-22, -6, 44, 14, 6, '#ffd23a'); p.box(-6, -14, 12, 10, 3, '#ff6fae'); }, 'Bzzzz-toot! The egg bounced twice.', 'boing'],
  bubble_wand: ['Bubble wand', 'jolly', (p) => { p.line([[0, 22], [0, -2]], '#ff6fae', 5); p.c.strokeStyle = '#ff6fae'; p.c.lineWidth = 4; p.c.beginPath(); p.c.arc(0, -12, 11, 0, 7); p.c.stroke(); p.dot(14, -18, 6, 6, '#bfeaffaa'); }, 'Pop! Pop! Tiny giggles from inside.', 'bubbles'],
};
// === 18 BATH SALTS (3x!) ===
export const SALTS = {
  fire: ['Hot spring', '#ff9a6a', 'fire'], ember_foam: ['Cinnamon fizz', '#f0784a', 'fire'], toast_bath: ['Warm amber', '#ffb84a', 'fire'],
  sea: ['Sea salt', '#5fd0e8', 'sea'], coral_wash: ['Coral foam', '#ff8fb0', 'sea'], kelp_soak: ['Lagoon splash', '#42c4b0', 'sea'],
  leaf: ['Mossy mud', '#9ab85a', 'leaf'], pine_bath: ['Pine needles', '#58b468', 'leaf'], blossom_soak: ['Petal bath', '#ffb4d8', 'leaf'],
  sky: ['Rainwater', '#b8dcff', 'sky'], cloud_suds: ['Cloud suds', '#e8f4ff', 'sky'], rainbow_fizz: ['Rainbow fizz', '#a8d8ff', 'sky'],
  moon: ['Moonmilk', '#c8b8f8', 'moon'], star_shimmer: ['Starlight soak', '#9a84e8', 'moon'], lavender_tub: ['Lavender mist', '#b894f0', 'moon'],
  jolly: ['Bubblegum', '#ffb0d8', 'jolly'], sherbet: ['Lemon sherbet', '#ffe868', 'jolly'], jelly_bubbles: ['Berry bubbles', '#ff78b4', 'jolly'],
};
// === 9 PLAYABLE TOYS ===
export const TOYS = {
  ball: ['Bouncy ball', 'jolly', (p, r, rot) => p.at(0, 0, () => { p.ball(0, 0, r, r, '#ff6f6f'); p.path(`M${-r} 0Q0 ${-r * .5} ${r} 0Q0 ${r * .5} ${-r} 0Z`, '#fff4d4'); p.dot(0, 0, r * .22, r * .22, '#4fb8f0'); }, { rot }), .66, 1500, 'bounce'],
  yarn: ['Woolly yarn', 'leaf', (p, r, rot) => p.at(0, 0, () => { p.ball(0, 0, r, r, '#7fd06a'); p.curve(-r * .7, -r * .3, 0, r * .5, r * .7, -r * .2, '#4ea848', 3); p.curve(-r * .4, -r * .7, 0, 0, r * .5, r * .6, '#4ea848', 3); }, { rot }), .45, 1300, 'squish'],
  frisbee: ['Gliding disc', 'sky', (p, r, rot) => p.at(0, 0, () => { p.ball(0, 0, r * 1.25, r * .46, '#5fc4f0'); p.dot(0, -2, r * .8, r * .22, '#ffd23a'); }, { rot: rot * .2 }), .38, 720, 'whoosh'],
  ducky: ['Squeaky duck', 'sea', (p, r, rot) => p.at(0, 0, () => { p.ball(0, 4, r, r * .7, '#ffd93b'); p.ball(r * .55, -r * .4, r * .52, r * .5, '#ffd93b'); p.path(`M${r * .9} ${-r * .4}l${r * .5} 3 ${-r * .5} 4z`, '#ff9234'); }, { rot }), .58, 1400, 'duck'],
  bell: ['Jingle bell', 'moon', (p, r, rot) => p.at(0, 0, () => { p.ball(0, 0, r * .92, r * .92, '#ffd23a'); p.box(-r * .7, -2, r * 1.4, 5, 2, '#d89610'); p.dot(0, r * .35, 4, 4, '#5a3a18'); }, { rot }), .7, 1550, 'bell-bike'],
  hoop: ['Fire ring', 'fire', (p, r, rot) => p.at(0, 0, () => { p.c.strokeStyle = '#ff7a2a'; p.c.lineWidth = 7; p.c.beginPath(); p.c.arc(0, 0, r * .9, 0, 7); p.c.stroke(); p.c.strokeStyle = '#ffe26a'; p.c.lineWidth = 3; p.c.stroke(); }, { rot }), .62, 1350, 'fire'],
  bubble: ['Giant bubble', 'sea', (p, r) => { p.ball(0, 0, r * 1.15, r * 1.15, '#bfeaffaa'); p.dot(-r * .35, -r * .35, r * .3, r * .2, '#ffffffcc', -.5); }, .82, 320, 'bubble'],
  feather_wand: ['Tickle plume', 'sky', (p, r, rot) => p.at(0, 0, () => { p.ball(0, 0, r * .55, r * 1.2, '#ffb4e4'); p.line([[0, r * 1.2], [0, -r * .9]], '#fff', 3); }, { rot }), .42, 650, 'giggle'],
  plush: ['Teddy knight', 'jolly', (p, r, rot) => p.at(0, 0, () => { p.ball(-r * .55, -r * .6, r * .35, r * .35, '#c98a5a'); p.ball(r * .55, -r * .6, r * .35, r * .35, '#c98a5a'); p.ball(0, 0, r * .9, r * .88, '#d89a68'); p.dot(-r * .3, -2, 2.6, 3, I); p.dot(r * .3, -2, 2.6, 3, I); }, { rot }), .52, 1400, 'squeak'],
};
// === 42 DRAGON TALES (3x!) ===
export const TALES = [
  ['went to see the sea. It was still there. It told the sea all about you.', 'shell'],
  ['found a giant who had lost his glasses. They were on his head. He was very grateful.', 'teapot'],
  ['joined a flock of geese for the afternoon. They made it treasurer.', 'flag'],
  ['helped a small town with their candles. All of them. It only took one sneeze.', 'pumpkin'],
  ['played hide and seek with the Moon. The Moon always hides behind the same hill.', 'star'],
  ['taught four owls to play the drums. The fifth owl has moved out.', 'drum'],
  ['visited the North Pole, for the quiet. It brought some of the weather home.', 'globe'],
  ['was mistaken for a hill by some campers. It did not like to move, so it stayed for supper.', 'gnome'],
  ['had tea with a clockmaker. They stopped for biscuits at every hour.', 'clock'],
  ['met a sailor with a very small ship. Or a very large bottle.', 'ship'],
  ['won second prize in a cushion show. First prize went to a cushion.', 'cushion'],
  ['went nearly all the way to space, then remembered it had left you a drawing to finish.', 'rocket'],
  ['rescued a bath duck from a waterfall. The duck says it was fine, actually.', 'duck'],
  ['went to a birthday party for somebody it had never met. It was the best guest there.', 'bunting'],
  ['found a cave full of singing crystals and learned a harmony.', 'crystals'],
  ['took a nap in a giant hammock strung between two clouds.', 'hammock'],
  ['counted every star on the east side of the sky, then started on the west.', 'telescope'],
  ['danced to an old gramophone played by three terribly polite badgers.', 'gramophone'],
  ['stacked fourteen teacups on its nose without spilling a single drop.', 'teacups'],
  ['hosted a silent disco for fireflies under an oak tree.', 'disco'],
  ['helped a grandmother fold an enormous patchwork quilt in the breeze.', 'quilt'],
  ['made friends with a lantern full of giggling glow-worms.', 'fairyjar'],
  ['built a tiny castle on the beach and crowned a crab king.', 'castle'],
  ['watered a miniature tree with one very careful sneeze of mist.', 'bonsai'],
  ['wound up a music box for a sleepy hedgehog.', 'musicbox'],
  ['carried a paper lantern across the valley so the moths would not bump noses.', 'lantern'],
  ['dug up an old pirate chest full of shiny buttons and butterscotch.', 'chest'],
  ['argued politely with a weathervane about which way north was.', 'vane'],
  ['pulled a wooden toy train all the way round the meadow.', 'train'],
  ['chased a runaway kite and brought it safely back to the park.', 'kite'],
  ['caught a piece of rainbow in a crystal prism to show you.', 'prism'],
  ['watched an hourglass run out three times just to see the glittery sand.', 'hourglass'],
  ['found a pink piggy bank full of lucky pebbles.', 'piggy'],
  ['stared at a snowy owl statue for twenty minutes before realising it was not blinking.', 'owlstatue'],
  ['brewed chamomile tea inside a glowing teapot nightlight.', 'teapotlamp'],
  ['met a very polite cactus who offered it a pink flower.', 'cactus'],
  ['strummed three cheerful chords on a miniature ukulele.', 'ukulele'],
  ['hung paper stars from a willow tree to cheer up a puddle.', 'mobile'],
  ['pulled silly faces at a magic mirror until the mirror giggled back.', 'mirror'],
  ['napped on a royal cushion and dreamed of toasted crumpets.', 'crownpillow'],
  ['roasted six marshmallows over a campfire for a troop of squirrels.', 'campfire'],
  ['hopped across glowing stepping stones without getting one claw damp.', 'stones'],
];
// === 18 FLYING LANDS (3x!) ===
export const LANDS = {
  fire: ['Warm mountains', ['#ff9a6a', '#ffe0a0'], '#c0605a', '#a04a50', '#7a3448', 'fire', 'fire'],
  ember_peaks: ['Volcano peaks', ['#d84c44', '#ffb86a'], '#9e4044', '#7a3040', '#5a2434', 'fire', 'fire'],
  sunset_dunes: ['Sunset dunes', ['#ff7e6a', '#ffe8a8'], '#e89a58', '#d47e42', '#b86234', 'fire', 'fire'],
  sea: ['The big sea', ['#5fc4f0', '#d8f6ff'], '#8fd8e8', '#3f9fd0', '#2f80b8', 'sea', 'sea'],
  coral_lagoon: ['Coral lagoon', ['#38d0d8', '#dcfff8'], '#78e0d8', '#32b8c0', '#2494a4', 'sea', 'sea'],
  iceberg_bay: ['Iceberg bay', ['#7cb8e8', '#eef8ff'], '#b8e0f8', '#5fa4dc', '#4284bc', 'sea', 'sea'],
  leaf: ['The tall forest', ['#8fd8c0', '#f4ffd8'], '#8fc87a', '#5fa85a', '#3f8a4a', 'leaf', 'leaf'],
  blossom_vale: ['Blossom orchard', ['#98d8ff', '#fff0f8'], '#a8dc8a', '#7cc46a', '#58a854', 'leaf', 'leaf'],
  mushroom_glade: ['Mushroom glade', ['#68b8a8', '#e6ffd8'], '#74b47c', '#4a945c', '#347448', 'leaf', 'leaf'],
  sky: ['Above the clouds', ['#5f9cf0', '#e8f4ff'], '#d8e8ff', '#eef6ff', '#ffffff', 'sky', 'sky'],
  rainbow_arch: ['Rainbow bridges', ['#68b8ff', '#fff4e8'], '#ffd8ec', '#dff4ff', '#ffffff', 'sky', 'sky'],
  kite_valley: ['Kite valley', ['#52b4f4', '#e4f8ff'], '#b8e0ff', '#dceeff', '#ffffff', 'sky', 'sky'],
  moon: ['Over the moonlit town', ['#141a50', '#6a58b0'], '#4a4490', '#38347a', '#282660', 'moon', 'moon'],
  starlight_peaks: ['Starlight peaks', ['#0e1444', '#4e4498'], '#3c3a82', '#2c2a68', '#1e1c50', 'moon', 'moon'],
  lantern_harbour: ['Lantern harbour', ['#1e245c', '#7c5698'], '#4e3e80', '#38326a', '#242254', 'moon', 'moon'],
  jolly: ['The jam tart hills', ['#ffb0d8', '#fff0c8'], '#ffc87a', '#f0906a', '#e8607a', 'jolly', 'jolly'],
  candy_meadows: ['Candy meadows', ['#ff9cd8', '#ffe8f8'], '#ffd6ea', '#ff9ec8', '#e86ca4', 'jolly', 'jolly'],
  teapot_village: ['Teapot village', ['#ffc48a', '#fff6d8'], '#ffd898', '#f0a86a', '#d87e5a', 'jolly', 'jolly'],
};
export function land(p, w, h, k, t, off) {
  const { c } = p, [, sky, A, B, C, theme = k] = LANDS[k] ?? LANDS.fire, g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, sky[0]); g.addColorStop(1, sky[1]); c.fillStyle = g; c.fillRect(0, 0, w, h);
  if (theme === 'moon') { for (let i = 0; i < 60; i++) { c.globalAlpha = .5 + Math.sin(t * 2 + i) * .4; c.fillStyle = W; c.fillRect(R0(i + 1) * w, R0(i * 3) * h * .6, 2.6, 2.6); } c.globalAlpha = 1; p.glow(w * .8, h * .2, 130, '#fff6d0', .7); p.ball(w * .8, h * .2, 44, 44, '#fff2c4'); }
  else { p.glow(w * .8, h * .18, 150, '#fff6c0', .8); p.ball(w * .8, h * .18, 36, 36, '#ffe98a'); }
  if (k === 'rainbow_arch') ['#ff6a6a', '#ffb03a', '#ffe24a', '#74dc6a', '#5fc0ff', '#b48aff'].forEach((col, i) => { c.strokeStyle = col + '70'; c.lineWidth = 10; c.beginPath(); c.arc(w * .5, h * .9, w * .42 - i * 10, 3.14, 6.28); c.stroke(); });
  for (let i = 0; i < 7; i++) { const X = ((i * 290 - off * .12) % (w + 300) + w + 300) % (w + 300) - 150, Y = h * (.1 + R0(i + 2) * .45), f = theme === 'moon' ? '#5a4c9a' : '#ffffffb8'; p.dot(X, Y, 64, 19, f); p.dot(X - 16, Y - 15, 30, 24, f); p.dot(X + 20, Y - 10, 26, 18, f); }
  [[A, .18, .66, 60, .006], [B, .45, .78, 42, .009], [C, 1, .9, 24, .012]].forEach(([col, sp, y0, amp, fr], j) => {
    c.fillStyle = col; c.beginPath(); c.moveTo(0, h);
    const H = (x) => { const X = x + off * sp, r = Math.sin(X * fr + j * 2) * amp; return h * y0 - (theme === 'fire' ? Math.abs(r) * 1.7 : theme === 'sea' ? r * .12 + Math.sin(X * .05 + t) * 3 : theme === 'jolly' ? Math.abs(Math.sin(X * fr * .8 + j)) * amp * 1.4 : r); };
    for (let x = 0; x <= w + 16; x += 16) c.lineTo(x, H(x)); c.lineTo(w, h); c.fill();
    const gap = [210, 250, 330][j];
    for (let i = Math.floor(off * sp / gap) - 1; i < (off * sp + w) / gap + 1; i++) {
      const x = i * gap - off * sp + R0(Math.abs(i)) * 60, y = H(x), z = [.5, .8, 1.25][j];
      p.at(x, y + 5, () => {
        if (theme === 'leaf') { p.path('M-30 6L0 -96L30 6Z', k === 'blossom_vale' ? '#ff9ec8' : j ? '#3f8a4a' : '#6fb46a'); p.path('M-22 -30L0 -96L22 -30Z', k === 'blossom_vale' ? '#ffc4e0' : j ? '#4f9e58' : '#7fc47a'); }
        if (theme === 'moon' && j) { p.box(-24, -60, 48, 66, 3, C); p.path('M-30 -58L0 -88L30 -58Z', '#1e1c4c'); p.box(-14, -46, 11, 14, 2, '#ffd87a'); p.box(5, -46, 11, 14, 2, i % 2 ? '#ffd87a' : '#3a3678'); }
        if (theme === 'sea' && j === 1) { if (k === 'iceberg_bay') p.path('M-34 8L-10 -56L16 -36L34 8Z', '#e8f8ff'); else { p.path('M-30 -4H30L20 12H-20Z', '#e8604c'); p.path('M0 -6V-58L30 -14H0Z', W); } }
        if (theme === 'sea' && j === 2) p.curve(-20, 6, 0, -8, 20, 6, '#ffffff80', 4);
        if (theme === 'fire' && j) { p.path('M-34 8L-10 -50H10L34 8Z', B); p.path('M-10 -50Q0 -36 10 -50Q2 -56 -10 -50Z', '#ffd23a'); const q = (t * .3 + R0(Math.abs(i))) % 1; p.ball(q * 14, -58 - q * 50, 7 + q * 14, 7 + q * 14, `rgba(255,240,230,${.6 * (1 - q)})`); }
        if (theme === 'jolly' && j) { p.path('M-34 8L-28 -14H28L34 8Z', '#f0c07a'); p.ball(0, -14, 30, 11, '#e8304a'); p.dot(-8, -18, 5, 3, '#ffffff80'); }
        if (theme === 'sky' && j) { p.ball(-20, -4, 28, 20, W); p.ball(18, -8, 30, 24, W); p.ball(0, -20, 26, 22, W); }
      }, { sx: z });
    }
  });
}
