// How each bit of a rocket looks. Every one stands on 0,0, is about 70 wide, and reaches as high as PARTS says.
import { c, P, O, B, L, put, eye, smile, mix } from './ink.js';
import { stamp } from '/shared/scenery.js';
const S = Math.sin; export const folk = {}; // pictures of the passengers, filled in by the page
const who = (n, x, y, s, rot = 0) => folk[n] && stamp(c, folk[n], x, y, s, { rot });
const shell = (hh, col, dark) => { B(-35, -hh, 70, hh, 5, col); B(17, -hh, 18, hh, 5, dark); B(-29, -hh + 4, 7, hh - 8, 3, '#ffffff66'); for (const y of [-4, -hh + 4]) for (let x = -28; x < 34; x += 14) O(x, y, 1.6, 1.6, '#1d235040'); };
const glass = (x, y, w, hh, fill, r = 8) => { B(x - 4, y - 4, w + 8, hh + 8, r + 3, '#8fa0cc'); B(x, y, w, hh, r, fill); };
const bell = (x, h, w = 1, col = '#aeb8d8', dk = '#7f8bad') => put(x, 0, () => {
  B(-7 * w, -h, 14 * w, 14, 3, '#5a6690');
  P(`M${-9 * w} ${-h + 12}h${18 * w}q${3 * w} 16 ${12 * w} ${h - 12}h${-42 * w}q${9 * w} ${-(h - 12)} ${12 * w} ${-(h - 12)}z`, col);
  P(`M${3 * w} ${-h + 12}h${6 * w}q${3 * w} 16 ${12 * w} ${h - 12}h${-12 * w}q${-1 * w} ${-(h - 12)} ${-6 * w} ${-(h - 12)}z`, dk);
  P(`M${-17 * w}-5h${34 * w}`, null, '#5a6690', 3);
});
const boostDraw = (o, hh, burn, full, w = 13, minH = 74, col = '#fff') => {
  for (const s of [-1, 1]) put(s * (36 + w), 4, () => {
    if (burn) flame(o.t + s, 0, 0, w * .9, 54 + w * .8);
    const t = Math.max(minH, hh * .84);
    P(`M${-w} 0v-${t}q3-22 ${w}-28 ${w - 3} 6 ${w} 28v${t}z`, col);
    c.save(); c.beginPath(); c.rect(-w, -t, w * 2, t); c.clip();
    for (let i = -1; i < t / 16; i++) P(`M${-w} ${-i * 22}l${w * 2}-14v11l${-w * 2} 14z`, o.trim);
    c.restore();
    P(`M${-w}-${t}q3-22 ${w}-28 ${w - 3} 6 ${w} 28z`, o.trim);
    if (full <= 0) O(0, -4, 6, 3, '#2a2a3a');
    P(`M${-w * .7} 0h${w * 1.4}l4 8h${-w * 1.4 - 8}z`, '#7f8bad');
  }, { sx: 1 });
};

export const DRAW = {
  // ---------- Original 3 noses
  cone(o) { P('M-35 0Q-32-44 0-62 32-44 35 0z', o.trim); P('M17 0Q20-34 0-62 32-44 35 0z', mix(o.trim, '#1d2350', .22)); P('M-26-6q3-28 16-42', null, '#ffffff80', 5); O(0, -62, 5, 5, '#ffd66b'); },
  bunnynose(o) { for (const s of [-1, 1]) put(s * 13, -42, () => { O(0, -14, 8, 21, o.col); O(0, -12, 4, 15, '#ffb7c6'); }, { r: s * .2 + S(o.t * 3 + s) * .08 }); P('M-35 0q-2-50 35-50T35 0z', o.col); P('M17 0q2-42-17-50 37 0 35 50z', '#1d235018'); eye(-12, -24, 4, o.t % 3.6 < .14); eye(12, -24, 4, o.t % 3.6 < .14); O(0, -16, 4, 3, '#ff7a9a'); smile(0, -9, 10); O(-22, -14, 5, 3.5, '#ff9ab080'); O(22, -14, 5, 3.5, '#ff9ab080'); },
  brolly(o) { L(0, 0, 0, -50, '#8a5a34', 5); for (let i = 0; i < 4; i++) { c.fillStyle = i % 2 ? '#fff' : o.trim; c.beginPath(); c.moveTo(0, -54); c.quadraticCurveTo(-46 + i * 23, -46, -46 + i * 23, -20); c.quadraticCurveTo(-34 + i * 23, -28, -23 + i * 23, -20); c.quadraticCurveTo(-23 + i * 23, -46, 0, -54); c.fill(); } O(0, -55, 3.5, 3.5, '#ffd66b'); B(-24, -6, 48, 7, 3, '#8fa0cc'); },
  // ---------- 6 new noses
  dome(o) { B(-35, -10, 70, 10, 4, '#8fa0cc'); P('M-32-10q0-48 32-48t32 48z', '#263a7e'); P('M-28-10q0-42 28-42t28 42z', '#8fd8ff44'); for (let i = 0; i < 5; i++) O(-16 + i * 8, -24 - (i % 2) * 14, 2.4 + S(o.t * 4 + i) * .6, 2.4 + S(o.t * 4 + i) * .6, '#ffe08a'); P('M-22-18q4-22 18-28', null, '#ffffffa0', 4); },
  needle(o) { P('M-35 0Q-20-34 0-72 20-34 35 0z', o.col); P('M-22-26Q-8-52 0-72 8-52 22-26z', o.trim); L(0, -70, 0, -84, '#dfe6ff', 3); O(0, -85, 3.5, 3.5, '#ff5f6a'); P('M-26-4q8-24 18-48', null, '#ffffff80', 4); },
  crown(o) { B(-35, -14, 70, 14, 4, o.trim); P('M-32-14L-36-54L-16-36L0-62L16-36L36-54L32-14z', '#ffc93a'); for (const [x, y, q] of [[-35, -56, '#ff5f8a'], [0, -64, '#5fd0ff'], [35, -56, '#6fe07a']]) O(x, y, 5, 5, q); for (let i = -2; i <= 2; i++) O(i * 12, -26, 4, 4, i % 2 ? '#e8485f' : '#5fd0ff'); },
  catnose(o) { for (const s of [-1, 1]) { P(`M${s * 28}-30L${s * 34}-64L${s * 8}-46z`, o.col); P(`M${s * 24}-34L${s * 28}-56L${s * 13}-44z`, '#ffb7c6'); } P('M-35 0q-2-50 35-50T35 0z', o.col); eye(-12, -24, 4, o.t % 3.8 < .14); eye(12, -24, 4, o.t % 3.8 < .14); P('M-5-16h10l-5 6z', '#ff7a9a'); smile(0, -8, 10); for (const s of [-1, 1]) { L(s * 18, -14, s * 34, -17, '#1d235080', 2); L(s * 18, -10, s * 34, -9, '#1d235080', 2); } },
  dish(o) { B(-32, -16, 64, 16, 4, o.col); L(0, -16, 0, -40, '#8fa0cc', 6); put(0, -44, () => { P('M-34-10q34 28 68 0-34-10-68 0z', '#e8eefb'); P('M-26-8q26 18 52 0', null, o.trim, 4); L(0, 2, 0, -24, '#8fa0cc', 3); O(0, -25, 4, 4, S(o.t * 6) > 0 ? '#6fffb0' : '#ffd23a'); }, { r: S(o.t * 1.4) * .28 }); },
  lighthouse(o) { P('M-35 0l8-40h54l8 40z', o.col); B(-26, -30, 52, 10, 0, o.trim); B(-22, -58, 44, 18, 4, '#fff6c0'); P('M-26-58q26-16 52 0z', o.trim); c.globalAlpha = .35; P(`M0-49L${S(o.t * 2) * 80}-62L${S(o.t * 2) * 80}-36z`, '#ffe88a'); c.globalAlpha = 1; O(0, -49, 6, 6, '#fff'); },

  // ---------- Original 6 rooms
  cabin(o) { shell(58, o.col, o.dark); O(0, -31, 24, 24, '#8fa0cc'); O(0, -31, 19, 19, '#8fd8f8'); c.save(); c.beginPath(); c.arc(0, -31, 19, 0, 7); c.clip(); who('pilot', 0, -26 + S(o.t * 3) * 1.5, 42); O(-8, -42, 9, 4, '#ffffffa0', -.6); c.restore(); },
  tea(o) { shell(64, o.col, o.dark); glass(-27, -52, 54, 34, '#ffe9b8'); c.save(); c.beginPath(); c.roundRect(-27, -52, 54, 34, 8); c.clip(); who('frog', -15, -29, 24, S(o.t * 2) * .08); who('bear', 16, -29, 24, -S(o.t * 2) * .08); B(-10, -27, 20, 3, 1, '#a4622e'); L(0, -25, 0, -18, '#a4622e', 3); O(0, -31, 5, 4, '#ff8fb0'); for (let i = 0; i < 2; i++) { const u = (o.t * .6 + i / 2) % 1; c.globalAlpha = 1 - u; O(S(u * 7) * 3, -36 - u * 12, 2.5, 3, '#fff'); } c.globalAlpha = 1; c.restore(); for (const s of [-1, 1]) P(`M${s * 29}-54h${-s * 13}q0 16 ${s * 11} 20z`, '#e8485f'); for (let i = 0; i < 6; i++) O(-25 + i * 10, -54, 5, 4, i % 2 ? '#fff' : '#e8485f'); },
  slide(o) { shell(66, o.col, o.dark); O(-6, -52, 11, 10, '#26336f'); c.lineCap = 'round'; for (const [col, w] of [['#c98a10', 17], ['#ffc93a', 12]]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(-4, -50); c.bezierCurveTo(60, -54, 60, -34, 0, -34); c.bezierCurveTo(-60, -34, -60, -14, 4, -14); c.bezierCurveTo(30, -14, 44, -12, 52, -3); c.stroke(); } const u = (o.t * .42) % 1.3; if (u < 1) { const pts = [[-4, -50], [44, -44], [0, -34], [-44, -24], [4, -14], [52, -3]], k = u * 5, i = Math.min(4, Math.floor(k)), q = k - i; who('cat', pts[i][0] + (pts[i + 1][0] - pts[i][0]) * q, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * q - 9, 24, S(o.t * 8) * .3); } },
  disco(o) { shell(60, '#3a2a6a', '#2a1c52'); const h = ['#ff5fa8', '#ffd23a', '#5fd0ff', '#8be07a']; for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) B(-29 + i * 20, -30 + j * 13, 18, 11, 3, h[(i + j * 2 + Math.floor(o.t * 3)) % 4]); O(0, -45, 10, 10, '#dfe6ff'); for (let i = 0; i < 5; i++) O(-5 + i * 2.6, -48 + (i * 7) % 8, 1.7, 1.7, h[(i + Math.floor(o.t * 5)) % 4]); for (let i = 0; i < 4; i++) { const a = o.t * 1.3 + i * 1.57; c.globalAlpha = .4; L(0, -45, Math.cos(a) * 30, -45 + Math.abs(S(a)) * 16, h[i], 3); } c.globalAlpha = 1; who('robot', -14, -22 - Math.abs(S(o.t * 6)) * 5, 24, S(o.t * 6) * .2); who('fox', 14, -22 - Math.abs(S(o.t * 6 + 1)) * 5, 24, -S(o.t * 6) * .2); },
  garden(o) { B(-35, -12, 70, 12, 5, '#a4622e'); B(-33, -64, 66, 54, 20, '#bfeeda'); c.save(); c.beginPath(); c.roundRect(-33, -64, 66, 54, 20); c.clip(); for (let i = 0; i < 5; i++) { const s = S(o.t * 1.4 + i) * 2; L(-24 + i * 12, -10, -24 + i * 12 + s, -28 - (i % 3) * 7, '#3f9155', 4); O(-24 + i * 12 + s, -30 - (i % 3) * 7, 7, 7, ['#ff7ab0', '#ffd23a', '#ff8a4a'][i % 3]); O(-24 + i * 12 + s, -30 - (i % 3) * 7, 3, 3, '#fff6c0'); } O(0, -14, 40, 7, '#5a9a4a'); who('owl', 13, -22, 21, S(o.t) * .1); c.restore(); L(0, -64, 0, -11, '#ffffffb0', 2.5); P('M-33-38h66', null, '#ffffffb0', 2.5); P('M-24-54q5-6 12-6', null, '#fff', 4); },
  bath(o) { shell(58, o.col, o.dark); glass(-26, -50, 52, 38, '#c8f0ff'); c.save(); c.beginPath(); c.roundRect(-26, -50, 52, 38, 8); c.clip(); B(-22, -28, 44, 18, 8, '#fff'); O(0, -28, 20, 4, '#7fd0f0'); who('whale', -4, -30 + S(o.t * 2) * 1.5, 25, S(o.t * 2) * .1); for (let i = 0; i < 7; i++) { const u = (o.t * .3 + i / 7) % 1; O(-18 + i * 6 + S(o.t + i) * 2, -28 - u * 22, 2 + (i % 3) * 1.3, 2 + (i % 3) * 1.3, '#ffffffc0'); } c.restore(); L(20, -46, 20, -34, '#8fa0cc', 4); },
  // ---------- 12 new rooms
  library(o) { shell(60, o.col, o.dark); glass(-26, -50, 52, 38, '#fff0d4'); for (let i = 0; i < 6; i++) B(-23 + i * 8, -48, 6, 13, 1, ['#e8483f', '#3f7fe0', '#4fae5a', '#ffc93a', '#a86af0', '#ff7ab0'][i]); L(-26, -34, 26, -34, '#9a6234', 3); who('owl', -10, -22, 22); who('bear', 12, -22, 22); },
  kitchen(o) { shell(62, o.col, o.dark); glass(-26, -52, 52, 40, '#fff5dc'); B(-22, -24, 44, 10, 3, '#c9d4e8'); for (let i = 0; i < 3; i++) O(12, -26 - i * 4, 10, 3, '#e8a84a'); O(12, -37, 4, 2.5, '#ffe27a'); who('frog', -10, -34 + S(o.t * 5) * 2, 24); O(-10, -47, 8, 5, '#fff'); },
  bunk(o) { shell(64, o.col, o.dark); glass(-26, -54, 52, 44, '#2e3a78'); for (const [y, f, col] of [[-42, 'cat', '#ff8fb0'], [-28, 'fox', '#5fd0ff'], [-14, 'bear', '#8be07a']]) { B(-24, y, 48, 5, 2, col); who(f, -12, y - 4, 18); O(14, y - 3, 7, 3, '#fff'); } },
  lab(o) { shell(62, o.col, o.dark); glass(-26, -52, 52, 40, '#dff8f0'); who('robot', -12, -28, 24); P('M4-16l6-16h6l6 16z', '#6fffb0'); P('M14-16l4-12h4l4 12z', '#ff7ab0'); for (let i = 0; i < 4; i++) { const u = (o.t + i / 4) % 1; O(13 + S(u * 8) * 3, -32 - u * 16, 2.2, 2.2, '#6fffb0'); } },
  music(o) { shell(60, '#5a3a94', '#3e2670'); glass(-26, -50, 52, 38, '#ffe6f6'); B(-22, -24, 20, 10, 2, '#2a2438'); for (let i = 0; i < 4; i++) B(-20 + i * 5, -24, 3, 6, 0, '#fff'); O(14, -22, 9, 8, '#e8483f'); O(14, -22, 6, 5, '#fff'); who('cat', -12, -34, 21); who('frog', 12, -35 + S(o.t * 8) * 2, 21); },
  aquarium(o) { shell(62, o.col, o.dark); glass(-26, -52, 52, 40, '#2c96d8'); who('whale', S(o.t * 1.6) * 8, -32, 26); for (let i = 0; i < 3; i++) { const x = -16 + ((o.t * 14 + i * 19) % 36); O(x, -22 - i * 8, 5, 3, ['#ffd23a', '#ff7ab0', '#ff9a3a'][i]); } for (let i = 0; i < 4; i++) O(-20 + i * 12, -16 - ((o.t * 16 + i * 9) % 32), 2, 2, '#fff9'); },
  bakery(o) { shell(60, o.col, o.dark); glass(-26, -50, 52, 38, '#ffe8f0'); B(2, -24, 20, 10, 3, '#fff0c8'); B(5, -32, 14, 8, 3, '#ff9ac8'); O(12, -35, 3, 3, '#e8483f'); who('cat', -12, -28, 24); O(-12, -42, 8, 5, '#fff'); },
  cinema(o) { shell(60, '#2a2450', '#1c183c'); glass(-26, -50, 52, 38, '#141a40'); B(-20, -46, 40, 20, 3, '#9fe4ff'); O(S(o.t * 2) * 8, -36, 6, 6, '#ffd23a'); who('fox', -14, -20, 18); who('bear', 0, -20, 18); who('owl', 14, -20, 18); },
  gym(o) { shell(60, o.col, o.dark); glass(-26, -50, 52, 38, '#e8f6ff'); B(-22, -18, 44, 5, 2, '#ff6a4a'); who('frog', -10, -28 - Math.abs(S(o.t * 5)) * 14, 21); who('robot', 12, -28 - Math.abs(S(o.t * 5 + 1.5)) * 14, 21); },
  telescope(o) { shell(64, o.col, o.dark); glass(-26, -54, 52, 42, '#1a2456'); for (let i = 0; i < 6; i++) O(-20 + i * 8, -46 + (i % 3) * 8, 1.5, 1.5, '#ffe08a'); L(-6, -24, 34, -44, '#ffc93a', 8); O(34, -44, 5, 5, '#8fd8ff'); who('owl', -14, -26, 22); },
  greenhouse(o) { shell(62, o.col, o.dark); glass(-26, -52, 52, 40, '#e8d8ff'); B(-24, -50, 48, 5, 2, '#d87aff'); for (let i = 0; i < 4; i++) { L(-18 + i * 12, -14, -18 + i * 12, -32, '#3f9a4a', 4); O(-18 + i * 12, -26, 5, 5, i % 2 ? '#ff5a4a' : '#ff9a2e'); } who('frog', 12, -22, 18); },
  ballpit(o) { shell(60, o.col, o.dark); glass(-26, -50, 52, 38, '#fff6e8'); for (let i = 0; i < 14; i++) O(-20 + (i * 11) % 42, -16 - (i % 3) * 6, 5, 5, ['#ff5f8a', '#ffd23a', '#5fd0ff', '#6fe07a', '#a877e8'][i % 5]); who('fox', -12, -32 + S(o.t * 6) * 3, 22); who('cat', 12, -32 - S(o.t * 6) * 3, 22); },

  // ---------- Tanks (2 original + 4 new)
  small(o) { tank(54, o); },
  big(o) { tank(104, o); },
  mini(o) { tank(36, o); },
  jumbo(o) { tank(124, { ...o, col: '#e87a2e', dark: '#c45a1c' }); B(-35, -66, 70, 8, 0, '#fff'); },
  twin(o) { B(-35, -74, 70, 8, 3, '#8fa0cc'); B(-35, -8, 70, 8, 3, '#8fa0cc'); for (const x of [-17, 17]) { O(x, -41, 18, 30, o.col); O(x + 7, -41, 8, 24, o.dark); O(x - 6, -48, 4, 14, '#ffffff80'); } },
  cryo(o) { tank(96, { ...o, col: '#d8f2ff', dark: '#9ac6e4', trim: '#3f7fe0' }); for (let i = 0; i < 4; i++) O(-24 + i * 16, -24 - (i % 2) * 44, 4, 4, '#fff'); },

  // ---------- Engines (3 original + 6 new)
  pop(o) { P('M-12 0l4-10h16l4 10z', '#c9d3e6'); P('M-20-40h40q2 22-10 31h-20q-12-9-10-31z', '#7fe0a0'); P('M-18-26q18 5 36 0-2 12-8 17h-20q-6-5-8-17z', '#ff8f4a'); B(-20, -36, 40, 9, 2, '#fff'); for (let i = 0; i < 5; i++) { const u = (o.t * .8 + i / 5) % 1; O(-11 + i * 5.5, -11 - u * 14, 1.8, 1.8, '#ffffffc0'); } },
  engine() { B(-28, -46, 56, 13, 4, '#7f8bad'); B(-9, -36, 18, 14, 3, '#5a6690'); P('M-12-26h24q4 14 15 26h-54q11-12 15-26z', '#aeb8d8'); P('M4-26h8q4 14 15 26h-15q-2-14-8-26z', '#7f8bad'); P('M-22-5h44', null, '#5a6690', 3); L(-22, -36, -14, -18, '#e8a03a', 4); L(22, -36, 14, -18, '#e8a03a', 4); },
  mighty() { B(-35, -58, 70, 17, 5, '#5a6690'); B(-35, -51, 70, 5, 0, '#ffc23a'); for (const x of [-24, 24, 0]) bell(x, 44, 1); },
  ion(o) { B(-26, -42, 52, 16, 4, '#3a4a7a'); B(-20, -28, 40, 20, 4, '#5a78c8'); B(-14, -10, 28, 10, 2, '#7af0ff'); for (let i = -2; i <= 2; i++) L(i * 6, -26, i * 6, -4, '#dff8ff', 2); O(0, -4, 14 + S(o.t * 16) * 2, 4, '#7af0ff88'); },
  twineng() { B(-32, -50, 64, 15, 4, '#6a769e'); B(-32, -43, 64, 4, 0, '#ff8a4a'); for (const x of [-17, 17]) bell(x, 38, .92); },
  quad() { B(-35, -62, 70, 18, 5, '#4a5580'); B(-35, -54, 70, 5, 0, '#e8483f'); for (const x of [-27, -9, 9, 27]) bell(x, 46, .75); },
  titan() { B(-37, -66, 74, 20, 5, '#2b3252'); B(-37, -56, 74, 6, 0, '#ffd23a'); for (const x of [-28, 28, -14, 14, 0]) bell(x, 48, .72, '#c8d2ec', '#8894b8'); },
  bubble(o) { B(-26, -44, 52, 14, 4, '#ff7ab0'); P('M-18-30h36l6 28h-48z', '#ffd6ea'); O(0, -16, 12, 12, '#8fd8ff'); for (let i = 0; i < 4; i++) O(-12 + i * 8, -4 + S(o.t * 8 + i) * 3, 4, 4, ['#ff8fc4', '#ffe27a', '#7af0ff', '#8be07a'][i]); },
  sparkler(o) { B(-30, -48, 60, 14, 4, '#5a3a8a'); bell(0, 38, 1.15, '#ffd23a', '#d89a22'); O(0, -18, 7, 7, S(o.t * 10) > 0 ? '#fff' : '#ffe08a'); },

  // ---------- Clever bits (2 original + 4 new)
  ring() { B(-37, -16, 74, 16, 5, '#ffd23a'); c.save(); c.beginPath(); c.roundRect(-37, -16, 74, 16, 5); c.clip(); for (let i = -4; i < 6; i++) P(`M${i * 15} 0l9-16h7l-9 16z`, '#1d2350'); c.restore(); },
  chute() { shell(30, '#ff9a4a', '#d9742a'); P('M-18-10q18-20 36 0z', '#fff'); for (let i = -1; i < 2; i++) L(i * 12, -10, 0, -3, '#fff', 1.8); },
  goldring() { B(-37, -14, 74, 14, 4, '#ffe06a'); B(-37, -9, 74, 4, 0, '#fff8d4'); for (let i = -2; i <= 2; i++) O(i * 14, -7, 2.5, 2.5, '#b87a1a'); },
  heavyring() { B(-38, -20, 76, 20, 5, '#e8483f'); B(-38, -14, 76, 8, 0, '#fff'); for (let i = -3; i <= 3; i++) B(i * 11 - 2, -14, 4, 8, 0, '#1d2350'); },
  bigchute() { shell(34, '#3f7fe0', '#2a5eb4'); for (const x of [-18, 0, 18]) { P(`M${x - 9}-14q9-14 18 0z`, '#fff'); L(x, -14, x, -4, '#fff', 1.6); } },
  balloon() { shell(32, '#a86af0', '#7a44c4'); for (const [x, q] of [[-14, '#ff7ab0'], [0, '#ffd23a'], [14, '#5fd0ff']]) { O(x, -18, 7, 8, q); L(x, -10, 0, -2, '#fff', 1.4); } },
};

function tank(hh, o) { shell(hh, o.col, o.dark); B(-14, -hh + 12, 28, hh - 24, 10, '#1d235055'); const f = (hh - 30) * (o.full ?? 1); c.save(); c.beginPath(); c.roundRect(-11, -hh + 15, 22, hh - 30, 8); c.clip(); if (f > .5) { B(-11, -15 - f, 22, f + 2, 0, '#ffb02e'); O(-4, -15 - f, 9, 2.5 + S(o.t * 4), '#ffe08a'); for (let i = 0; i < 3; i++) O(-5 + i * 5, -18 - ((o.t * 14 + i * 17) % Math.max(1, f)), 1.6, 1.6, '#fff8'); } c.restore(); B(-35, -hh + 1, 70, 5, 2, o.trim); }

export const SIDE = {
  // 4 original
  fins(o, hh) { for (const s of [-1, 1]) put(s * 34, 0, () => { P(`M0-${Math.min(hh, 58)}q26 14 30 48l0 18q-10-10-30-12z`, o.trim); P('M4-10q18 2 24 10', null, '#1d235030', 4); }, { sx: s, sy: 1 }); },
  wings(o, hh) { for (const s of [-1, 1]) put(s * 34, -hh / 2, () => { P('M0-12L58 12q8 4 6 14L0 14z', '#e9eefb'); P('M36 4L58 12q8 4 6 14l-24-5z', o.trim); O(18, 6, 5, 5, o.trim); }, { sx: s, sy: 1 }); },
  boosters(o, hh, burn, full = 1) { boostDraw(o, hh, burn, full, 13, 74, '#fff'); },
  lights(o, hh) { for (let i = 0; i < 7; i++) { const x = -34 + i * 11.4, y = -hh * .5 + S(i / 6 * 3.14) * 12, on = (Math.floor(o.t * 3) + i) % 3; if (on) O(x, y, 9, 9, ['#ffe27a40', '#ff8fc440', '#7af0ff40'][i % 3]); O(x, y, 4, 4.6, ['#ffe27a', '#ff8fc4', '#7af0ff'][i % 3]); } P(`M-37-${hh * .5}q37 30 74 0`, null, '#1d235060', 1.5); },
  // 8 new
  bigfins(o, hh) { for (const s of [-1, 1]) put(s * 34, 0, () => { P(`M0-${Math.min(hh, 66)}L44 10L44 24L0 0z`, o.trim); P('M0-24L36 12', null, '#ffffff70', 4); }, { sx: s, sy: 1 }); },
  gridfins(o, hh) { for (const s of [-1, 1]) put(s * 35, -hh * .5, () => { B(0, -14, 24, 28, 3, '#3a4258'); for (let i = 1; i < 4; i++) { L(i * 6, -12, i * 6, 12, '#8fa0cc', 1.8); L(2, -14 + i * 7, 22, -14 + i * 7, '#8fa0cc', 1.8); } }, { sx: s, sy: 1 }); },
  shuttle(o, hh) { for (const s of [-1, 1]) put(s * 34, 0, () => { P(`M0-${Math.min(hh, 64)}L58-4L58 8L0 8z`, '#f4f6fc'); P('M0 2L58 2L58 8L0 8z', '#242838'); P('M36-14L58-4L58 2L36 2z', o.trim); }, { sx: s, sy: 1 }); },
  miniboost(o, hh, burn, full = 1) { boostDraw(o, hh, burn, full, 9, 52, '#ffe8c0'); },
  megaboost(o, hh, burn, full = 1) { boostDraw(o, hh, burn, full, 17, 98, '#f0f4ff'); },
  solar(o, hh) { for (const s of [-1, 1]) put(s * 35, -hh * .5, () => { L(0, 0, 12, 0, '#c8d4ee', 4); B(10, -16, 52, 32, 3, '#2248a8'); for (let i = 1; i < 4; i++) L(10 + i * 13, -15, 10 + i * 13, 15, '#78b0ff', 1.6); L(11, 0, 61, 0, '#78b0ff', 1.6); }, { sx: s, sy: 1 }); },
  bunting(o, hh) { P(`M-37-${hh * .52}q37 24 74 0`, null, '#fff', 2); for (let i = 0; i < 6; i++) { const x = -30 + i * 12, y = -hh * .52 + S((i + .5) / 6 * 3.14) * 12; P(`M${x - 5} ${y}h10l-5 13z`, ['#ff5f8a', '#ffd23a', '#5fd0ff', '#6fe07a', '#ff9a3a', '#c87aff'][i]); } },
  pods(o, hh) { for (const s of [-1, 1]) put(s * 35, -hh * .5, () => { B(0, -18, 22, 36, 9, o.col); O(11, 0, 7, 7, '#8fd8ff'); O(11, 0, 3, 3, '#ffe08a'); }, { sx: s, sy: 1 }); },
};

export function flame(t, x, y, w, len, style = 'fire') {
  const f = 1 + S(t * 38) * .14 + S(t * 61) * .08;
  const cols = style === 'blue' ? ['#38a8ff88', '#68d8ff', '#eefaff'] : style === 'bubble' ? ['#ff7ab088', '#ffe07a', '#fff'] : style === 'star' ? ['#c87aff88', '#ffd23a', '#fff8d0'] : ['#ff7a2a88', '#ffb02e', '#fff6c8'];
  put(x, y, () => { P('M-1 0Q-1.300.5 0 1 1.300.5 1 0z', cols[0]); }, { sx: w * 1.7, sy: len * 1.15 * f });
  put(x, y, () => { P('M-1 0Q-1.200.5 0 1 1.200.5 1 0z', cols[1]); }, { sx: w * 1.15, sy: len * .85 * f });
  put(x, y, () => { P('M-1 0Q-1.100.5 0 1 1.100.5 1 0z', cols[2]); }, { sx: w * .6, sy: len * .5 * f });
}
