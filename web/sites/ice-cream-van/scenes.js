// Skies, hills and roads for every stop, and the van itself.
const I = '#2a1c3d', W = '#fff';
const PROP = {
  palm: (p, t) => { p.path('M-6 0Q6 -60 -2 -120L12 -120Q18 -60 12 0Z', '#b07a44'); for (let i = 0; i < 6; i++) p.at(4, -120, () => p.path('M0 0Q34 -34 74 -2Q36 -14 0 8Z', i % 2 ? '#3f9e4c' : '#57b95a'), { rot: -3.4 + i * .72 + Math.sin(t * 1.4 + i) * .05 }); p.ball(0, -112, 8, 8, '#7a4a2a'); },
  parasol: (p) => { p.line([[0, 0], [14, -92]], '#fff', 6); for (let i = 0; i < 6; i++) p.path(`M14 -96L${-46 + i * 20} -58Q${-36 + i * 20} -66 ${-26 + i * 20} -58Z`, i % 2 ? '#fff' : '#ff6f6f'); },
  hut: (p) => { p.box(-36, -70, 72, 70, 3, '#7fc7e8'); p.path('M-44 -66L0 -104L44 -66Z', '#fff'); for (let i = 0; i < 4; i++) p.box(-34 + i * 18, -66, 9, 66, 0, '#fff8'); p.box(-13, -44, 26, 44, 3, '#3f7fa8'); },
  tree: (p, t) => { p.box(-8, -50, 16, 52, 5, '#8a5a36'); const s = Math.sin(t * 1.2) * 2; p.ball(-22 + s, -72, 30, 28, '#4fa84a'); p.ball(22 + s, -74, 30, 28, '#57b550'); p.ball(s, -100, 34, 32, '#67c65c'); },
  appletree: (p, t) => { PROP.tree(p, t); for (const [x, y] of [[-24, -74], [18, -80], [0, -104], [-6, -64], [24, -62]]) p.ball(x, y, 7, 7, '#e8404a'); },
  bush: (p) => { p.ball(-20, -14, 24, 20, '#4fa84a'); p.ball(18, -16, 26, 22, '#5fbb54'); for (const [x, y] of [[-20, -20], [8, -24], [26, -10]]) p.dot(x, y, 4, 4, '#ff8fb8'); },
  swing: (p, t) => { p.path('M-34 0L-20 -84M34 0L20 -84M-24 -82H24', null, '#d8568a', 7); p.at(0, -82, () => { p.path('M-10 0V54M10 0V54', null, '#6f5a78', 3); p.box(-15, 52, 30, 7, 3, '#ffd23a'); }, { rot: Math.sin(t * 2.2) * .4 }); },
  mill: (p, t) => { p.path('M-26 0L-18 -110H18L26 0Z', '#fff4e4'); p.path('M-22 -108Q0 -142 22 -108Z', '#d8564c'); p.box(-8, -30, 16, 30, 7, '#8a5a36'); p.at(0, -108, () => { for (let i = 0; i < 4; i++) p.at(0, 0, () => { p.box(-3, -78, 6, 78, 2, '#8a5a36'); p.box(3, -76, 18, 56, 2, '#fff'); }, { rot: i * 1.571 }); }, { rot: t * 1.6 }); p.dot(0, -108, 6, 6, I); },
  sheep: (p, t) => { p.ball(0, -24, 28, 20, W, 0, true); for (const x of [-14, 12]) p.box(x, -10, 5, 12, 2, I); p.ball(26, -30 + Math.sin(t * 2) * 3, 11, 12, '#4a4458'); p.dot(29, -32 + Math.sin(t * 2) * 3, 2, 2, W); },
  house: (p) => { p.box(-38, -66, 76, 66, 3, '#ffd9b0'); p.path('M-48 -62L0 -106L48 -62Z', '#a8564c'); p.box(-26, -50, 20, 20, 3, '#ffe98a'); p.box(6, -50, 20, 20, 3, '#ffe98a'); p.box(-10, -28, 20, 28, 9, '#6f4a78'); p.box(20, -106, 12, 26, 2, '#8a4a40'); },
  barn: (p) => { p.path('M-48 0V-66L-32 -102L0 -118L32 -102L48 -66V0Z', '#d8483c'); p.box(-20, -54, 40, 54, 2, '#8a2c24'); p.path('M-20 -54H20V0H-20ZM-20 -54L20 0M20 -54L-20 0', null, W, 4); p.ball(0, -84, 12, 12, '#ffe98a'); },
  lamp: (p) => { p.glow(0, -100, 44, '#ffe27a', .8); p.line([[0, 0], [0, -92]], '#4a4468', 6); p.box(-10, -112, 20, 22, 6, '#ffe98a'); p.path('M-14 -110L0 -122L14 -110Z', '#4a4468'); },
  wheel: (p, t) => { p.path('M-40 0L0 -90L40 0', null, '#ffd23a', 7); p.at(0, -92, () => { const { c } = p; c.lineWidth = 5; c.strokeStyle = '#ff8fc4'; c.beginPath(); c.arc(0, 0, 76, 0, 7); c.stroke(); for (let i = 0; i < 8; i++) { const a = i * .785 + t * .4, x = Math.cos(a) * 76, y = Math.sin(a) * 76; p.line([[0, 0], [x, y]], '#ff8fc480', 3); p.box(x - 10, y, 20, 16, 6, ['#ffd23a', '#7fd0ff', '#8be07a', '#ff9234'][i % 4]); p.dot(x, y, 4, 4, W); } }); },
  tent: (p) => { for (let i = 0; i < 6; i++) p.path(`M0 -110L${-54 + i * 18} -44V0H${-36 + i * 18}V-44Z`, i % 2 ? W : '#e8604c'); p.path('M0 -110v-22l20 8-20 8', '#ffd23a'); },
  tower: (p) => { p.box(-46, -120, 92, 120, 2, '#c9d2e8'); for (let i = 0; i < 4; i++) p.box(-50 + i * 27, -140, 19, 26, 2, '#c9d2e8'); p.box(-14, -46, 28, 46, 14, '#7a5a48'); for (const x of [-24, 14]) p.box(x, -96, 11, 24, 5, '#4a5a8a'); p.path('M0 -140v-36l30 10-30 10', '#ff6fae'); },
  flag: (p, t) => { p.line([[0, 0], [0, -96]], '#8a5a36', 5); const s = Math.sin(t * 4) * 5; p.c.fillStyle = '#ffd23a'; p.c.beginPath(); p.c.moveTo(0, -96); p.c.quadraticCurveTo(24, -104 + s, 48, -90 - s); p.c.lineTo(48, -62 - s); p.c.quadraticCurveTo(24, -74 + s, 0, -64); p.c.fill(); },
  pine: (p) => { p.box(-6, -14, 12, 16, 2, '#8a5a36'); for (let i = 0; i < 3; i++) { p.path(`M${-36 + i * 8} ${-12 - i * 30}L0 ${-66 - i * 30}L${36 - i * 8} ${-12 - i * 30}Z`, '#3f8f78'); p.path(`M${-14 + i * 2} ${-46 - i * 30}L0 ${-66 - i * 30}L${14 - i * 2} ${-46 - i * 30}Q0 ${-38 - i * 30} ${-14 + i * 2} ${-46 - i * 30}Z`, W); } },
  snowman: (p) => { p.ball(0, -22, 28, 26, W); p.ball(0, -62, 20, 19, W); p.dot(-7, -66, 3, 3, I); p.dot(7, -66, 3, 3, I); p.path('M0 -60L18 -56L0 -54Z', '#ff9234'); p.path('M-20 -46Q0 -36 20 -46L20 -38Q0 -28 -20 -38Z', '#e8604c'); p.box(-14, -100, 28, 22, 3, I); p.box(-20, -82, 40, 5, 2, I); },
  igloo: (p) => { p.path('M-54 0Q-54 -64 0 -64T54 0Z', '#eef6ff'); p.path('M-50 -22H50M-34 -46H34M-20 -22V-46M18 -22V-46M-36 0V-22M36 0V-22', null, '#b9cfea', 3); p.path('M-18 0Q-18 -30 0 -30T18 0Z', '#4a6a9a'); },
  cactus: (p) => { p.box(-13, -88, 26, 90, 13, '#4f9e5a'); p.path('M-13 -40H-30V-62M13 -30H32V-56', null, '#4f9e5a', 15); p.ball(0, -90, 8, 7, '#ff6fae'); },
  pyramid: (p) => { p.path('M-90 0L0 -104L90 0Z', '#e0a850'); p.path('M0 -104L90 0H24Z', '#c98f3c'); },
  vine: (p, t) => { p.box(-10, -150, 20, 152, 6, '#7a5a38'); p.ball(-26, -140, 40, 28, '#2f8a4c'); p.ball(30, -148, 42, 28, '#3f9e58'); p.at(26, -130, () => p.path('M0 0Q10 40 0 78', null, '#5fbb54', 6), { rot: Math.sin(t * 1.5) * .15 }); },
  flower: (p, t) => { p.path('M0 0Q8 -36 0 -70', null, '#3f8f4c', 7); p.at(0, -76, () => { for (let i = 0; i < 6; i++) p.dot(Math.cos(i * 1.047) * 18, Math.sin(i * 1.047) * 18, 14, 14, '#ff6fae'); p.ball(0, 0, 12, 12, '#ffd23a'); }, { rot: Math.sin(t) * .2 }); },
  giantflower: (p, t) => p.at(0, 0, () => PROP.flower(p, t), { sx: 1.5 }),
  crater: (p) => { p.dot(0, 0, 58, 13, '#9da2c4'); p.dot(0, 3, 44, 8, '#7f85ac'); },
  rocket: (p) => { p.path('M-22 -14L-40 4V-26ZM22 -14L40 4V-26Z', '#e8604c'); p.path('M-24 -10Q-30 -80 0 -124Q30 -80 24 -10Z', W); p.path('M-15 -90Q-8 -112 0 -124Q8 -112 15 -90Z', '#e8604c'); p.ball(0, -62, 11, 11, '#6fbdf5'); },
  lighthouse: (p, t) => { p.glow(0, -118, 60, '#ffe88a', .6 + Math.sin(t * 3) * .25); p.path('M-22 0L-14 -110H14L22 0Z', W); p.path('M-19 -24H19L17 -48H-17ZM-16 -72H16L15 -94H-15Z', '#e8483a'); p.box(-14, -130, 28, 22, 4, '#ffe98a'); p.path('M-20 -128L0 -146L20 -128Z', '#e8483a'); },
  boat: (p, t) => p.at(0, Math.sin(t * 2) * 4, () => { p.path('M-40 -14H40L28 4H-28Z', '#e8604c'); p.line([[0, -14], [0, -78]], '#8a5a36', 5); p.path('M3 -74L36 -24H3Z', W); }),
  buoy: (p, t) => p.at(0, Math.sin(t * 2.4) * 4, () => { p.path('M-16 0L-10 -44H10L16 0Z', '#ffd23a'); p.ball(0, -52, 9, 9, '#ff6a4a'); }),
  mushroom: (p) => { p.box(-10, -40, 20, 42, 6, '#fff4dc'); p.path('M-42 -36Q-38 -84 0 -84Q38 -84 42 -36Z', '#e85060'); for (const [x, y] of [[-18, -54], [12, -62], [22, -46], [-4, -70]]) p.dot(x, y, 7, 7, W); },
  volcano: (p, t) => { p.path('M-64 0L-22 -110H22L64 0Z', '#6a4654'); p.path('M-22 -110Q-8 -94 0 -106Q10 -92 22 -110Z', '#ff7a2a'); const q = (t * .4) % 1; p.ball(q * 16, -120 - q * 50, 12 + q * 14, 10 + q * 12, `rgba(255,210,160,${.6 * (1 - q)})`); },
  lava: (p, t) => { p.dot(0, 0, 52, 12, '#ff7a2a'); p.dot(Math.sin(t * 3) * 8, -2, 26, 6, '#ffe26a'); },
  cloudarch: (p) => { for (const [x, y, r] of [[-46, -14, 24], [-34, -44, 24], [0, -60, 28], [34, -44, 24], [46, -14, 24]]) p.ball(x, y, r, r * .85, W); },
  rainbow: (p) => { const cols = ['#ff6a6a', '#ffb03a', '#ffe24a', '#74dc6a', '#5fc0ff', '#b48aff']; cols.forEach((col, i) => { p.c.strokeStyle = col; p.c.lineWidth = 7; p.c.beginPath(); p.c.arc(0, 0, 84 - i * 7, 3.14, 6.28); p.c.stroke(); }); },
  balloonprop: (p, t) => p.at(0, -40 + Math.sin(t * 1.8) * 10, () => { p.line([[0, 40], [0, -24]], '#fff', 3); p.ball(0, -54, 30, 34, '#ff7fb8'); p.ball(-10, -64, 8, 12, '#ffffff60'); }),
  lilypad: (p) => { p.dot(0, -2, 42, 12, '#4ea854'); p.ball(0, -14, 14, 11, '#ff9ad0'); p.ball(0, -16, 6, 6, '#ffd23a'); },
  canyonrock: (p) => { p.path('M-46 0L-34 -96H34L46 0Z', '#c96c3e'); p.path('M-38 -50H38M-42 -24H42', null, '#a8522c', 4); },
  signpost: (p) => { p.box(-5, -86, 10, 88, 3, '#8a5a36'); p.path('M-34 -76H24L38 -66L24 -56H-34Z', '#ffe28a'); p.path('M34 -46H-24L-38 -36L-24 -26H34Z', '#9fe0ff'); },
  acacia: (p) => { p.path('M-8 0Q-4 -48 -28 -86M8 0Q4 -48 28 -86', null, '#8a5a36', 10); p.ball(0, -96, 68, 18, '#6ab048'); p.ball(-32, -88, 34, 12, '#5a9e3e'); },
  iceberg: (p) => { p.path('M-54 0L-26 -96L6 -68L30 -110L56 0Z', '#d8f2ff'); p.path('M6 -68L30 -110L56 0H18Z', '#9cd8f4'); },
  fern: (p, t) => { for (let i = 0; i < 5; i++) p.at(0, 0, () => p.path('M0 0Q12 -46 38 -64Q16 -24 0 0Z', i % 2 ? '#4ca854' : '#68c468'), { rot: -1.4 + i * .5 + Math.sin(t + i) * .06 }); },
  dino_prop: (p, t) => p.at(0, 0, () => { p.path('M-44 0Q-50 -36 -20 -44Q0 -48 12 -96Q20 -122 44 -116Q56 -110 50 -96L26 -90Q28 -26 20 0Z', '#62b878'); p.dot(34, -106, 3.5, 3.5, I); }, { rot: Math.sin(t) * .04 }),
  ship: (p) => { p.path('M-56 -18H56L40 6H-40Z', '#8a5230'); p.line([[0, -18], [0, -116]], '#6a3c20', 6); p.path('M4 -110Q48 -84 4 -44Z', '#fff6e4'); p.path('M0 -116v-16l22 7-22 7', '#363048'); },
  chest: (p) => { p.box(-34, -44, 68, 44, 8, '#a0602c'); p.box(-34, -26, 68, 8, 2, '#ffd23a'); p.box(-8, -32, 16, 18, 4, '#ffd23a'); },
  daisy: (p, t) => { p.line([[0, 0], [0, -66]], '#4fa84a', 6); p.at(0, -70, () => { for (let i = 0; i < 8; i++) p.dot(Math.cos(i * .785) * 16, Math.sin(i * .785) * 16, 10, 10, W); p.ball(0, 0, 11, 11, '#ffd23a'); }, { rot: Math.sin(t) * .15 }); },
  train: (p, t) => { p.box(-54, -44, 108, 34, 8, '#e8483a'); p.box(-54, -76, 44, 38, 6, '#e8483a'); p.box(-46, -68, 28, 20, 4, '#bfeaff'); p.box(24, -74, 16, 32, 4, '#3a3450'); p.ball(32, -88 - (t * 24 % 24), 11, 9, '#ffffffb0'); for (const x of [-32, 4, 34]) p.dot(x, -10, 12, 12, '#3a3450'); },
  bookshelf: (p) => { p.box(-36, -104, 72, 104, 6, '#a0683c'); for (let r = 0; r < 3; r++) for (let i = 0; i < 5; i++) p.box(-30 + i * 12, -96 + r * 32, 10, 26, 2, ['#e8604c', '#ffd23a', '#5fc4f0', '#7fdc6a', '#c79aff'][(r + i) % 5]); },
  coral: (p) => { p.path('M0 0V-66M0 -34L-24 -64M0 -44L24 -72M-14 -50L-28 -36', null, '#ff7a98', 11); },
  kite: (p, t) => { const x = Math.sin(t * 2) * 14, y = -110 + Math.cos(t * 1.7) * 10; p.curve(0, 0, 14, -50, x, y, '#ffffffc0', 2.5); p.at(x, y, () => { p.path('M0 -24L18 0L0 28L-18 0Z', '#ff6fa8'); p.path('M0 -24L18 0H-18Z', '#ffd23a'); }, { rot: Math.sin(t * 2) * .25 }); },
  redrock: (p) => { p.path('M-40 0L-18 -72L8 -54L26 -84L44 0Z', '#b84c38'); },
  rover: (p) => { p.box(-34, -46, 68, 28, 8, '#e8eef8'); p.line([[16, -46], [24, -76]], '#8a94b0', 5); p.box(12, -88, 24, 14, 4, '#5fd0ff'); for (const x of [-24, 0, 24]) p.dot(x, -12, 11, 11, '#3a3450'); },
};
export function sky(p, w, h, P, t, off = 0, ground = .74) {
  const { c } = p, g = c.createLinearGradient(0, 0, 0, h * ground); g.addColorStop(0, P.sky[0]); g.addColorStop(1, P.sky[1]); c.fillStyle = g; c.fillRect(0, 0, w, h); const sx = w * .82, sy = h * .17;
  if (P.night) {
    for (let i = 0; i < 46; i++) { const q = 1 + Math.sin(t * 2 + i * 1.7); c.fillStyle = '#fff'; c.globalAlpha = .35 + q * .3; c.fillRect((i * 197) % w, (i * 83) % (h * .55), 2.6, 2.6); } c.globalAlpha = 1;
    if (P.id === 'moon') { p.ball(sx, sy, 40, 40, '#4a90e8'); p.dot(sx - 12, sy - 8, 16, 11, '#6fc26a', .4); p.dot(sx + 14, sy + 12, 13, 9, '#6fc26a'); }
    else if (P.id === 'mars') { p.ball(sx, sy, 22, 22, '#ffd8b0'); p.ball(sx - 56, sy + 24, 13, 13, '#e8b898'); }
    else { p.glow(sx, sy, 70, '#fff2c0', .5); p.ball(sx, sy, 30, 30, '#fff2c0'); }
  } else if (!P.rain || P.rain < 1) { p.glow(sx, sy, 120, '#fff6c0', .8); p.ball(sx, sy, 34 + Math.sin(t * 2) * 1.5, 34 + Math.sin(t * 2) * 1.5, '#ffe27a'); }
  if (!P.night || P.id === 'fair') for (let i = 0; i < 5; i++) { const x = ((i * 310 + t * (6 + P.wind * .4) - off * .06) % (w + 300) + w + 300) % (w + 300) - 150, y = h * (.08 + (i * 37 % 25) / 100), f = P.rain === 1 ? '#8f9fc0' : P.night ? '#4a3a88' : '#ffffffd9'; p.dot(x, y, 52, 17, f); p.dot(x - 14, y - 14, 26, 20, f); p.dot(x + 18, y - 10, 22, 16, f); }
  const G = h * ground; c.fillStyle = P.far; c.beginPath(); c.moveTo(0, h); for (let x = 0; x <= w + 30; x += 30) c.lineTo(x, P.sea ? G - 56 : G - 62 - Math.sin((x + off * .22) * .008) * 34 - Math.sin((x + off * .22) * .019) * 12); c.lineTo(w, h); c.fill();
  if (P.sea) for (let i = 0; i < 5; i++) for (let x = -40; x < w; x += 90) { const X = x + Math.sin(t + i) * 12 + i * 22; p.curve(X, G - 46 + i * 11, X + 14, G - 51 + i * 11, X + 28, G - 46 + i * 11, '#ffffff70', 3); }
  c.fillStyle = P.hill; c.beginPath(); c.moveTo(0, h); for (let x = 0; x <= w + 30; x += 30) c.lineTo(x, G - 14 - Math.sin((x + off * .5) * .007 + 1) * 12); c.lineTo(w, h); c.fill();
  const n = P.props.length, gap = Math.max(170, w / 6);
  for (let i = Math.floor(off * .5 / gap) - 1; i < (off * .5 + w) / gap + 1; i++) { const x = i * gap - off * .5 + (i * 53 % 40), k = P.props[((i % n) + n) % n]; p.at(x, G - 6 - Math.sin((x + off * .5) * .007 + 1) * 12, () => (PROP[k] ?? PROP.tree)(p, t + i), { sx: .8 + ((i * 7 % 5) + 5) % 5 * .07 }); }
}
let drops = null;
export function weather(p, w, h, P, t, dt) { const { c } = p; drops ??= Array.from({ length: 90 }, () => ({ x: Math.random(), y: Math.random(), v: .6 + Math.random() * .8, r: Math.random() })); if (P.rain) { c.strokeStyle = '#d6ecff90'; c.lineWidth = 2; c.beginPath(); drops.slice(0, 90 * P.rain).forEach((d) => { d.y += dt * d.v * 1.5; d.x += dt * .1; if (d.y > 1) d.y -= 1; if (d.x > 1) d.x -= 1; c.moveTo(d.x * w, d.y * h); c.lineTo(d.x * w - 3, d.y * h - 16); }); c.stroke(); } if (P.snow) { c.fillStyle = '#fff'; for (const d of drops) { d.y += dt * d.v * .12; d.x += dt * .03 * d.v + Math.sin(t + d.r * 9) * .0006; if (d.y > 1) d.y -= 1; if (d.x > 1) d.x -= 1; c.beginPath(); c.arc(d.x * w, d.y * h, 2 + d.r * 3.5, 0, 7); c.fill(); } } if (P.wind > 50) { for (let i = 0; i < 6; i++) { const x = ((t * (240 + i * 30) + i * 271) % (w + 400)) - 200, y = h * (.14 + i * .1); c.globalAlpha = .5; c.lineWidth = 3; c.strokeStyle = '#fff'; c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x + 60, y - 12, x + 90, y + 10, x + 130, y); c.bezierCurveTo(x + 156, y - 8, x + 146, y - 24, x + 134, y - 16); c.stroke(); c.globalAlpha = 1; } } }
export const ROOF = {
  cone: (p) => { p.path('M-15 -34L0 10L15 -34Z', '#e8a858'); p.ball(0, -44, 21, 20, '#ff9ebb'); p.ball(0, -66, 16, 15, '#fff3cf'); p.ball(4, -84, 7, 7, '#d92b3a'); },
  duck: (p) => { p.ball(0, -14, 32, 22, '#ffd93b'); p.ball(20, -42, 18, 17, '#ffd93b'); p.dot(26, -46, 3, 3, I); p.path('M35 -42L52 -38L36 -32Z', '#ff9234'); },
  star: (p, t) => p.at(0, -34, () => p.path('M0 -34l10 21 23 3-17 16 5 24-21-11-21 11 5-24-17-16 23-3z', '#ffd23a', '#d99a10', 3), { rot: Math.sin(t * 2) * .2 }),
  dino: (p) => { p.path('M-40 6Q-46 -20 -20 -26Q-4 -30 4 -50Q10 -70 34 -64Q48 -58 42 -46L22 -42Q22 -10 14 6Z', '#5fc6a8'); for (let i = 0; i < 4; i++) p.path(`M${-30 + i * 11} ${-24 - i * 7}l4 -12 7 8z`, '#ffb84d'); p.dot(26, -54, 3, 3, I); },
  disco: (p, t) => { p.line([[0, 6], [0, -10]], '#8f9ac0', 5); p.ball(0, -34, 26, 26, '#c9d2e8'); for (let i = 0; i < 14; i++) { const a = i * 2.4 + t, q = (i * 7 % 22); p.box(Math.cos(a) * q - 3, -34 + Math.sin(a) * q - 3, 6, 6, 1, ['#ff8fc4', '#7fd0ff', '#ffd23a', '#fff'][i % 4]); } },
  rocket: (p) => p.at(0, 4, () => PROP.rocket(p), { sx: .6 }),
  cherry: (p) => { p.curve(0, -28, 10, -64, 34, -74, '#4d8a2f', 6); p.ball(0, -24, 26, 26, '#d92b3a'); p.dot(-8, -34, 7, 5, '#ffffff70', -.5); },
  crown: (p) => { p.path('M-34 6L-40 -36L-16 -18L0 -48L16 -18L40 -36L34 6Z', '#ffd23a', '#d89610', 3); for (const [x, col] of [[-16, '#e8407a'], [0, '#5fd0ff'], [16, '#8be07a']]) p.dot(x, -10, 6, 6, col); },
  cat: (p) => { p.ball(0, -26, 28, 25, '#f0a24a'); p.path('M-24 -40L-16 -66L-4 -48ZM24 -40L16 -66L4 -48Z', '#f0a24a'); p.dot(-10, -30, 3.5, 4, I); p.dot(10, -30, 3.5, 4, I); p.dot(0, -22, 4, 3, '#ff8fb8'); },
  rainbow: (p) => { ['#ff6a6a', '#ffb03a', '#ffe24a', '#74dc6a', '#5fc0ff', '#b48aff'].forEach((col, i) => { p.c.strokeStyle = col; p.c.lineWidth = 6; p.c.beginPath(); p.c.arc(0, 6, 44 - i * 5, 3.14, 6.28); p.c.stroke(); }); },
  donut: (p) => { p.ball(0, -28, 30, 30, '#e8a858'); p.path('M-28 -32Q0 -62 28 -32Q16 -18 0 -24Q-16 -16 -28 -32Z', '#ff7fb8'); p.dot(0, -28, 10, 10, '#fff3cf'); },
  sun: (p, t) => p.at(0, -34, () => { for (let i = 0; i < 10; i++) p.at(0, 0, () => p.line([[0, -26], [0, -38]], '#ffa828', 5), { rot: i * .628 + t }); p.ball(0, 0, 24, 24, '#ffd84a'); p.dot(-7, -3, 3, 3, I); p.dot(7, -3, 3, 3, I); p.curve(-5, 5, 0, 10, 5, 5, I, 2.5); }),
  bee: (p, t) => { p.ball(-10, -46, 16, 10, '#dff6ffcc', -.4 + Math.sin(t * 14) * .2); p.ball(10, -46, 16, 10, '#dff6ffcc', .4 - Math.sin(t * 14) * .2); p.ball(0, -24, 30, 20, '#ffd83a'); p.box(-10, -43, 8, 38, 2, I); p.box(6, -42, 8, 36, 2, I); p.dot(18, -28, 3, 3, I); },
  penguin: (p) => { p.ball(0, -28, 24, 30, '#3b4a7a'); p.ball(4, -24, 15, 22, W); p.dot(10, -40, 3, 3, I); p.path('M18 -38L32 -34L18 -30Z', '#ff9234'); },
  whale: (p) => { p.ball(0, -24, 36, 22, '#5ca4e0'); p.path('M-34 -24L-52 -42L-48 -20L-52 -6Z', '#488cc8'); p.dot(20, -26, 3.5, 3.5, I); p.curve(4, -44, -6, -64, -14, -60, '#9ae6ff', 4); p.curve(4, -44, 14, -64, 22, -60, '#9ae6ff', 4); },
  castle: (p) => { p.box(-26, -54, 52, 58, 3, '#c9d2e8'); for (let i = 0; i < 3; i++) p.box(-28 + i * 21, -68, 14, 18, 2, '#c9d2e8'); p.box(-8, -24, 16, 28, 8, '#7a5a48'); p.path('M0 -68v-18l18 6-18 6', '#ff6fae'); },
  balloon: (p, t) => p.at(0, Math.sin(t * 2) * 3, () => { p.box(-10, -10, 20, 14, 4, '#c98a4a'); p.line([[-8, -10], [-12, -26]], '#8a5a36', 2); p.line([[8, -10], [12, -26]], '#8a5a36', 2); p.ball(0, -48, 26, 28, '#ff7a6a'); p.ball(0, -48, 12, 28, '#ffd23a'); }),
  ufo: (p, t) => { p.path('M-18 -26Q0 -54 18 -26Z', '#bfeaffcc'); p.ball(0, -24, 36, 12, '#b8a4ff'); for (let i = -2; i <= 2; i++) p.dot(i * 12, -22, 3.5, 3.5, ['#ffd23a', '#ff6fae', '#6ff0d0'][(i + 5 + Math.floor(t * 4)) % 3]); },
};
export function drawVan(p, t, { paint = ['', '#ff8fb4', '#fff'], roof = 'cone', spin = 0, tilt = 0, happy = 0, wob = 0, open = 0 } = {}) {
  const { c } = p, A = paint[1], B = paint[2]; p.dot(0, 4, 132, 10, '#1a0b4630'); c.save(); c.rotate(tilt); c.translate(0, -6);
  p.at(-20, -140, () => (ROOF[roof] ?? ROOF.cone)(p, t), { rot: wob }); p.path('M-122 -22V-122Q-122 -140 -104 -140H52Q74 -140 84 -122L102 -84Q122 -80 124 -58V-22Q124 -10 112 -10H-110Q-122 -10 -122 -22Z', A); p.path('M-122 -62H124V-22Q124 -10 112 -10H-110Q-122 -10 -122 -22Z', B); p.box(-122, -66, 246, 8, 0, '#ffffffc0'); c.fillStyle = '#ffffff40'; c.fillRect(-108, -134, 150, 9);
  p.path('M54 -124H66Q74 -122 79 -112L90 -88H54Z', '#cfeeff'); p.ball(68, -98, 13, 13, '#3b4a7a'); p.dot(71, -96, 9, 9, W); p.dot(71, -99, 2, 2.4, I); p.dot(77, -99, 2, 2.4, I); p.path('M72 -95L80 -92L72 -90Z', '#ff9d2e'); p.box(56, -115, 24, 8, 3, W);
  p.box(-100, -118, 128, 48, 8, open ? '#5a3a68' : '#8f6fa8'); if (!open) { c.fillStyle = '#ffffff30'; c.fillRect(-96, -98, 120, 4); } for (let i = 0; i < 7; i++) { c.fillStyle = i % 2 ? W : '#e8604c'; c.beginPath(); c.moveTo(-104 + i * 19.4, -124); c.lineTo(-84.600 + i * 19.4, -124); c.lineTo(-86 + i * 20, -104); c.arc(-96 + i * 20, -104, 10, 0, 3.14); c.fill(); }
  p.text('ices', -44, -40, 28, B === '#fff' ? A : W); p.at(28, -34, () => { p.path('M-9 -4L0 20L9 -4Z', '#e8a858'); p.ball(0, -9, 11, 11, '#a5ebc8'); }); p.ball(114, -50, 10, 12, '#fff6c0'); p.curve(96, -28, 108, -20 + happy * 6, 122, -30, I, 4); p.dot(114, -50, 4, 5, I); p.box(-130, -18, 14, 10, 4, '#8f9ac0'); c.restore();
  for (const x of [-70, 74]) p.at(x, -14, () => { p.dot(0, 0, 25, 25, '#3a3358'); p.dot(0, 0, 14, 14, '#fff'); for (let i = 0; i < 5; i++) p.at(0, 0, () => p.dot(0, -8, 3.5, 3.5, A), { rot: i * 1.257 + spin }); });
}
