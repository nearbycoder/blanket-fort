// Pictures for Sock Jump: the lost socks, the creatures, the hangers and the skies.
export const sock = (c) => `<svg viewBox="0 0 64 64"><rect x="29" y="0" width="7" height="13" rx="3" fill="#c98f4a"/><path d="M20 8h22v26c0 4 3 5 8 7 9 4 9 17-2 17H32c-8 0-12-6-12-14z" fill="${c}"/><path d="M20 8h22v7H20zM44 38c8 3 14 6 12 14" fill="#fff" fill-opacity=".85"/></svg>`;
// name, what it says for itself, main colour, second colour, pattern
export const ODD = [
  ['Spot', 'Not a dog. Gets asked a lot.', '#e2504a', '#fff', 'spots'], ['Stripy', 'Fastest sock in the wash.', '#48a4d8', '#ffd66b', 'stripes'], ['Sunday Best', 'Only comes out for weddings.', '#3b3f77', '#cfd6ff', 'checks'], ['Holey', 'It is not a hole. It is a window.', '#9aa36b', '#5d6638', 'patch'],
  ['Itchy', 'Was knitted with love, and also thistles.', '#c9803a', '#8a4d1a', 'knit'], ['Grandpa', 'Remembers when shoes were shoes.', '#8a6f5c', '#d8c3a8', 'checks'], ['Goalie', 'Smells of grass. Mostly grass.', '#35a184', '#fff', 'stripes'], ['Fluffles', 'Forty percent sock, sixty percent fluff.', '#f7b5d5', '#fff', 'fluff'],
  ['Frosty', 'Went in the freezer for a dare.', '#a9e4f7', '#fff', 'flakes'], ['Crumbs', 'Has been at the biscuits. Denies it.', '#e2a468', '#9a5a2a', 'spots'], ['Zigzag', 'Cannot walk in a straight line.', '#8b62d0', '#ffe27a', 'zigzag'], ['Steamy', 'Loves a hot wash.', '#ff8a5c', '#fff', 'waves'],
  ['Moonbeam', 'Glows a tiny bit. Do not tell anyone.', '#2d2a6e', '#ffe27a', 'stars'], ['Slippers', 'Wants to be a slipper when it grows up.', '#5fb7b0', '#e0fffb', 'knit'], ['Heartily', 'Sends its love to your left foot.', '#ffd9e6', '#e2504a', 'hearts'], ['Rightie', 'Leftie has been looking everywhere. They hug for an hour.', '#ff8a5c', '#7ad0ff', 'stripes'],
];
const PATTERN = {
  spots: (b) => [[25, 22], [36, 27], [26, 34], [36, 42], [27, 48], [46, 50]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.4" fill="${b}"/>`).join(''), stripes: (b) => [19, 27, 35, 43, 51].map((y) => `<path d="M14 ${y}h46v4H14z" fill="${b}"/>`).join(''),
  checks: (b) => `<path d="M14 24h46M14 36h46M14 48h46M26 8v52M37 8v52M48 8v52" stroke="${b}" stroke-width="2.4"/>`, patch: (b) => `<path d="M26 26h12v12H26z" fill="${b}"/><path d="M26 26h12v12H26z" fill="none" stroke="#fff" stroke-dasharray="3 2"/><circle cx="48" cy="50" r="3" fill="#fbd8c0"/>`,
  knit: (b) => [20, 26, 32, 38, 44, 50].map((y) => `<path d="M16 ${y}l4 4 4-4 4 4 4-4 4 4 4-4 4 4 4-4 4 4 4-4 4 4" fill="none" stroke="${b}" stroke-width="1.8"/>`).join(''), fluff: (b) => [[24, 20], [38, 24], [24, 31], [37, 37], [25, 44], [36, 50], [49, 48], [31, 26]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="${b}" opacity=".7"/>`).join(''),
  flakes: (b) => [[27, 25], [35, 37], [28, 48], [47, 50]].map(([x, y]) => `<path d="M${x - 4} ${y}h8M${x} ${y - 4}v8M${x - 3} ${y - 3}l6 6M${x + 3} ${y - 3}l-6 6" stroke="${b}" stroke-width="1.6"/>`).join(''), zigzag: (b) => [22, 32, 42, 52].map((y) => `<path d="M14 ${y}l7-5 7 5 7-5 7 5 7-5 7 5 7-5" fill="none" stroke="${b}" stroke-width="3"/>`).join(''),
  waves: (b) => [22, 32, 42, 52].map((y) => `<path d="M14 ${y}q5-6 10 0t10 0 10 0 10 0 10 0" fill="none" stroke="${b}" stroke-width="2.6"/>`).join(''), stars: (b) => [[27, 23], [36, 33], [27, 44], [45, 50]].map(([x, y]) => `<path d="M${x} ${y - 5}l1.5 3.4 3.6.4-2.7 2.4.8 3.6-3.2-1.9-3.2 1.9.8-3.6-2.7-2.4 3.6-.4z" fill="${b}"/>`).join(''),
  hearts: (b) => [[27, 24], [36, 35], [27, 46], [46, 50]].map(([x, y]) => `<path d="M${x} ${y + 4}c-8-6-3-10 0-6 3-4 8 0 0 6z" fill="${b}"/>`).join(''),
};
let n = 0;
export function oddSock(i, dark = false) {
  const [, , a, b, p] = ODD[i], id = `odd${++n}`, leg = 'M20 8h22v26c0 4 3 5 8 7 9 4 9 17-2 17H32c-8 0-12-6-12-14z'; if (dark) return `<svg viewBox="0 0 64 64"><path d="${leg}" fill="#1d235033" stroke="#1d235055" stroke-width="2" stroke-dasharray="4 3"/></svg>`;
  return `<svg viewBox="0 0 64 64"><clipPath id="${id}"><path d="${leg}"/></clipPath><g clip-path="url(#${id})"><path d="${leg}" fill="${a}"/>${PATTERN[p](b)}<path d="M20 8h22v7H20z" fill="${b}"/></g><path d="${leg}" fill="none" stroke="#1d2350" stroke-width="2"/><circle cx="43" cy="46" r="2.6" fill="#fff"/><circle cx="51" cy="47" r="2.6" fill="#fff"/><circle cx="43.6" cy="46.4" r="1.4" fill="#1d2350"/><circle cx="51.6" cy="47.4" r="1.4" fill="#1d2350"/><path d="M45 52q2 2 4 0" fill="none" stroke="#1d2350" stroke-width="1.5" stroke-linecap="round"/></svg>`;
}

const eye = (c, x, y, r, shut) => { if (shut) { c.strokeStyle = '#1d2350'; c.lineWidth = 2.4; c.beginPath(); c.arc(x, y, r, .3, 2.8); c.stroke(); return; } c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.fillStyle = '#1d2350'; c.beginPath(); c.arc(x + r * .25, y, r * .55, 0, 7); c.fill(); };
const oval = (c, x, y, a, b, r = 0) => { c.beginPath(); c.ellipse(x, y, a, b, r, 0, 7); c.fill(); };
export function creature(c, kind, x, y, u, { t = 0, d = -1, b = 0 } = {}) {
  const k = u / 50; c.save(); c.translate(x, y); c.lineCap = 'round';
  if (kind === 'hog') { // a pincushion on legs
    c.scale(k * -d, k); c.fillStyle = '#7a4522'; for (const q of [-9, 9]) oval(c, q + Math.sin(t * 10 + q) * 3, -2, 5, 3); for (let i = 0; i < 9; i++) { const a = 3.3 + i * .3, l = 31 + Math.sin(t * 5 + i) * 1.5; c.strokeStyle = '#dfe6f7'; c.lineWidth = 2.2; c.beginPath(); c.moveTo(Math.cos(a) * 14, -13 + Math.sin(a) * 12); c.lineTo(Math.cos(a) * l, -11 + Math.sin(a) * l * .95); c.stroke(); c.fillStyle = ['#ff5f7a', '#ffd66b', '#7ad0ff'][i % 3]; c.beginPath(); c.arc(Math.cos(a) * l, -11 + Math.sin(a) * l * .95, 3.4, 0, 7); c.fill(); }
    c.fillStyle = '#d2413a'; c.beginPath(); c.arc(0, -4, 19, Math.PI, 0); c.fill(); c.fillStyle = '#fff3'; c.beginPath(); c.arc(4, -10, 6, 0, 7); c.fill(); c.fillStyle = '#f3c79a'; c.beginPath(); c.moveTo(-10, -17); c.quadraticCurveTo(-30, -10, -27, -5); c.lineTo(-10, -2); c.fill(); c.fillStyle = '#1d2350'; c.beginPath(); c.arc(-27, -7, 3, 0, 7); c.fill(); eye(c, -15, -12, 3.6);
  } else { // a very large cat, fast asleep
    const s = 1 + Math.sin(t * 1.7) * .03; c.scale(k * 1.250 * (1 + b * .35), k * 1.250 * s * (1 - b * .5)); c.strokeStyle = '#e08a3a'; c.lineWidth = 9; c.beginPath(); c.moveTo(34, -8); c.quadraticCurveTo(52, -6, 48 + Math.sin(t * 2) * 4, -24); c.stroke(); c.fillStyle = '#f3a24e'; c.beginPath(); c.moveTo(-42, 0); c.quadraticCurveTo(-46, -20, -20, -24); c.quadraticCurveTo(10, -40, 34, -22); c.quadraticCurveTo(46, -10, 40, 0); c.fill();
    c.strokeStyle = '#d07424'; c.lineWidth = 4; for (const q of [2, 14, 26]) { c.beginPath(); c.moveTo(q, -30 + q * .2); c.lineTo(q + 2, -19 + q * .2); c.stroke(); } c.fillStyle = '#f3a24e'; oval(c, -26, -13, 19, 14); c.beginPath(); c.moveTo(-42, -18); c.lineTo(-42, -35); c.lineTo(-30, -26); c.moveTo(-22, -26); c.lineTo(-11, -35); c.lineTo(-10, -17); c.fill(); c.fillStyle = '#ffe3c2'; oval(c, -26, -7, 9, 6); eye(c, -34, -15, 3.5, b < .2); eye(c, -18, -15, 3.5, b < .2); c.fillStyle = '#e2504a'; oval(c, -26, -10, 2.4, 1.8);
    if (b < .1) { c.fillStyle = '#fff'; c.font = '12px "Bagel Fat One"'; for (const i of [0, 1]) { const q = (t * .4 + i * .5) % 1; c.globalAlpha = 1 - q; c.fillText('z', -20 + q * 12, -36 - q * 26); } }
  } c.restore();
}
/** A coat hanger with a towel over it: its top edge is the bottom of the tile, in tile units. m has x0,y0 when it is moving. */
export function hanger(c, u, k, m = null, on = false) {
  c.save(); const cx = u, y = u; if (m) { c.strokeStyle = '#ffffff40'; c.lineWidth = u * .05; c.setLineDash([u * .12, u * .14]); c.beginPath(); if (k === 'side') { c.moveTo(cx - (m.x - m.x0) * u - 4 * u, y - u * .66); c.lineTo(cx - (m.x - m.x0) * u + 4 * u, y - u * .66); } else { c.moveTo(cx, y - (m.y - m.y0) * u - 4 * u); c.lineTo(cx, y - (m.y - m.y0) * u + 3.5 * u); } c.stroke(); c.setLineDash([]); }
  c.strokeStyle = '#ffd66b'; c.lineWidth = u * .08; c.lineCap = 'round'; c.beginPath(); c.arc(cx, y - u * .5, u * .16, 2.6, 7.4); c.lineTo(cx, y - u * .28); c.moveTo(cx - u * 1.250, y + u * .04); c.lineTo(cx, y - u * .3); c.lineTo(cx + u * 1.250, y + u * .04); c.stroke();
  c.fillStyle = k === 'lift' ? '#7ad0ff' : '#ff9ad0'; c.beginPath(); c.roundRect(cx - u * 1.3, y, u * 2.6, u * (on ? .3 : .34), u * .1); c.fill(); c.fillStyle = '#ffffff90'; c.fillRect(cx - u * 1.050, y, u * .2, u * .32); c.fillRect(cx + u * .85, y, u * .2, u * .32); c.fillStyle = '#0002'; c.fillRect(cx - u * 1.3, y + u * .24, u * 2.6, u * .08); c.restore();
}
export const SKIES = [
  { sky: ['#4a3ab8', '#d86aa8', '#ffc27a'], hills: ['#7a4ab8', '#5a3a9a'], wash: ['#ffd66b', '#fff', '#7ad0ff'] },
  { sky: ['#3f8fd8', '#9fd6f5', '#ffe9f2'], hills: ['#b9def2', '#8fc0e0'], wash: ['#e2504a', '#35a184', '#8b62d0', '#fff'], snow: true },
  { sky: ['#0f1240', '#2c2a78', '#7a4aa8'], hills: ['#25225f', '#191749'], wash: ['#8fb8ff', '#ffd66b', '#ff9ad0'], moon: true },
];
