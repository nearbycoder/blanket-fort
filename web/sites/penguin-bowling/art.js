// Penguins, a walrus on holiday, and the bit of sky behind them.
const INK = '#1c2750', oval = (c, x, y, a, b, f, r = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, a, b, r, 0, 7); c.fill(); };
const HATS = ['#ff5a6e', '#ffc93a', '#4fc27a', '#b47af0', '#ff8f3a', '#3aa6e8', '#ff7ec0', '#7ad0c0', '#e85a4a', '#f0e060'];
const dots = (c, x, y, gap, happy, r = 1.700) => { for (const s of [-1, 1]) { if (happy) { c.strokeStyle = INK; c.lineWidth = 1.400; c.lineCap = 'round'; c.beginPath(); c.arc(x + s * gap, y + .8, 1.800, 3.300, 6.100); c.stroke(); } else { oval(c, x + s * gap, y, r, r * 1.150, INK); oval(c, x + s * gap + .5, y - .6, .55, .55, '#fff'); } } };
// One standing penguin, feet at 0,0, about 34 high. look: -1..1, wave 0..1, happy after a bump
export function penguin(c, i, { look = 0, wave = 0, happy = false, sq = 0 } = {}) {
  c.save(); c.scale(1 + sq, 1 - sq); for (const s of [-1, 1]) oval(c, s * 4.200, -.6, 4.200, 2.200, '#ff9a2e');
  for (const s of [-1, 1]) { c.save(); c.translate(s * 7.500, -17); c.rotate(-s * (.25 + wave * 1.900)); oval(c, 0, 6, 2.800, 7.500, '#26345f'); c.restore(); }
  c.fillStyle = '#2b3b6b'; c.beginPath(); c.moveTo(-9.500, -5); c.bezierCurveTo(-12, -18, -8.500, -34, 0, -34); c.bezierCurveTo(8.500, -34, 12, -18, 9.500, -5); c.quadraticCurveTo(0, 1.500, -9.500, -5); c.fill();
  oval(c, look, -10.500, 7, 9.500, '#fff'); for (const s of [-1, 1]) oval(c, look * 2 + s * 2.700, -24.500, 3.700, 4.400, '#fff'); dots(c, look * 2.800, -25, 2.800, happy); c.fillStyle = '#ff9a2e'; c.beginPath(); c.moveTo(look * 3 - 2.600, -22.500); c.lineTo(look * 3 + 2.600, -22.500); c.lineTo(look * 3.500, -18.500); c.fill();
  oval(c, look * 2 - 5, -20.500, 1.500, 1, '#ffb0c0'); oval(c, look * 2 + 5, -20.500, 1.500, 1, '#ffb0c0'); const col = HATS[i % 10];
  if (i % 3 === 0) { c.fillStyle = col; c.beginPath(); c.moveTo(-7.500, -29); c.quadraticCurveTo(0, -41, 7.500, -29); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.roundRect(-8, -30.500, 16, 3.200, 1.600); c.fill(); oval(c, 0, -36.500, 2.600, 2.600, '#fff'); } else if (i % 3 === 1) { c.fillStyle = col; c.beginPath(); c.roundRect(-8.500, -18.500, 17, 3.800, 1.900); c.fill(); c.beginPath(); c.roundRect(3, -17, 4, 9, 1.500); c.fill(); } else { c.fillStyle = col; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(0, -17); c.lineTo(s * 5.500, -20); c.lineTo(s * 5.500, -14); c.fill(); } oval(c, 0, -17, 1.500, 1.500, '#fff'); }
  c.restore();
}
// The one who slides: a round ball of penguin on its tummy, turn = which way it faces (0 is away from you)
const COATS = {
  pudding: ['#2f427c', '#ff5a6e'],
  dumpling: ['#3b3560', '#ffc93a'],
  twizzle: ['#1f5f7c', '#7af0d8'],
  zip: ['#4a2f74', '#ff8f3a'],
  pebble: ['#2c587a', '#5ac8ff'],
  muffin: ['#55406b', '#ffffff'],
  queen: ['#25305a', '#ffd23a'],
  pip: ['#296966', '#ff6fa8'],
  captain: ['#1e335c', '#ffffff'],
  sherbet: ['#6a3d72', '#ff85b3'],
  boulder: ['#3d4558', '#8aa8c8'],
  comet: ['#1d2458', '#ffd84a'],
  noodle: ['#245a74', '#66e0a0'],
  baron: ['#222940', '#2d3556'],
  emperor: ['#1b2248', '#ffe055'],
};
const CHONK = { dumpling: 1.120, boulder: 1.160, muffin: 1.070, pip: .92 };
export function slider(c, kind, turn, t, { squash = 0, scare = 0, fat = 1 } = {}) {
  const [coat, hat] = COATS[kind] ?? COATS.pudding, s = Math.sin(turn), k = Math.cos(turn), hx = s * 9, hy = -11 - k * 4.500, front = k < -.1; c.save(); c.scale((1 + squash) * fat * (CHONK[kind] ?? 1), 1 - squash);
  const feet = () => { for (const q of [-1, 1]) oval(c, -s * 10 + q * 4 * Math.abs(k), -5 + k * 3.500 + Math.sin(t * 16 + q) * .8, 3.800, 2.600, '#ff9a2e', q * .4); }, head = () => { oval(c, hx, hy - 4, 7.600, 7.200, coat); if (front || Math.abs(s) > .5) { const lx = hx + s * 2.500; for (const q of [-1, 1]) oval(c, lx + q * 2.700, hy - 4, 3.400, 3.900, '#fff'); dots(c, lx, hy - 4.400, 2.700, !scare, 1.600); c.fillStyle = '#ff9a2e'; c.beginPath(); c.moveTo(lx - 2.500, hy - 2); c.lineTo(lx + 2.500, hy - 2); c.lineTo(lx + s * 3, hy + 2); c.fill(); } hatOn(c, kind, hat, hx, hy - 8, t); };
  if (!front) head(); else feet(); oval(c, 0, -8, 13, 9.600, coat); oval(c, 0, -3.300, 11.500, 4.600, '#fff'); oval(c, -4, -13, 4, 2, '#ffffff38', -.3); for (const q of [-1, 1]) oval(c, q * 12.500, -7 + Math.sin(t * 9 + q) * 1.200, 6, 2.700, coat, q * (.5 + Math.sin(t * 9) * .12)); if (front) head(); else { feet(); oval(c, -s * 9, -9 + k * 2, 2.400, 2, coat); } c.restore();
}
function hatOn(c, kind, col, x, y, t = 0) {
  c.fillStyle = col;
  if (kind === 'queen') {
    c.beginPath(); c.moveTo(x - 6, y); c.lineTo(x - 7, y - 7); c.lineTo(x - 3, y - 4); c.lineTo(x, y - 9); c.lineTo(x + 3, y - 4); c.lineTo(x + 7, y - 7); c.lineTo(x + 6, y); c.fill(); oval(c, x, y - 2, 1.200, 1.200, '#ff5a9a');
  } else if (kind === 'emperor') {
    c.beginPath(); c.moveTo(x - 7, y + .5); c.lineTo(x - 8, y - 8); c.lineTo(x - 4, y - 4); c.lineTo(x, y - 11); c.lineTo(x + 4, y - 4); c.lineTo(x + 8, y - 8); c.lineTo(x + 7, y + .5); c.fill();
    oval(c, x, y - 2.5, 1.4, 1.4, '#4fd8ff'); oval(c, x - 3.5, y - 2, 1, 1, '#ff5a8a'); oval(c, x + 3.5, y - 2, 1, 1, '#ff5a8a');
    c.fillStyle = '#ff5a6e'; c.beginPath(); c.ellipse(x + 2, y - 13, 4.5, 2.2, -.35, 0, 7); c.fill();
  } else if (kind === 'zip') {
    c.beginPath(); c.arc(x, y + 1, 7, 3.140, 6.290); c.fill(); c.fillStyle = '#fff'; c.fillRect(x - 1.200, y - 6, 2.400, 7);
  } else if (kind === 'twizzle') {
    c.beginPath(); c.moveTo(x - 6.500, y + 1); c.quadraticCurveTo(x, y - 6, x + 2, y - 15); c.quadraticCurveTo(x + 6, y - 6, x + 6.500, y + 1); c.fill(); oval(c, x + 2, y - 15, 2.300, 2.300, '#fff');
  } else if (kind === 'pebble') {
    c.beginPath(); c.arc(x, y + 1, 7.2, 3.14, 6.29); c.fill();
    for (const s of [-1, 1]) { oval(c, x + s * 6.5, y + 1.5, 2, 3.2, col); oval(c, x + s * 2.6, y - 2.2, 2.3, 1.8, '#233450'); oval(c, x + s * 2.6, y - 2.2, 1.5, 1.1, '#ffe678'); }
  } else if (kind === 'muffin') {
    oval(c, x - 4, y - 5, 4, 4, '#fff'); oval(c, x + 4, y - 5, 4, 4, '#fff'); oval(c, x, y - 7.5, 4.8, 4.5, '#fff');
    c.fillStyle = '#f2edf8'; c.beginPath(); c.roundRect(x - 6.5, y - 2.5, 13, 4, 1.5); c.fill();
  } else if (kind === 'pip') {
    c.beginPath(); c.arc(x, y + 1, 6.8, 3.14, 6.29); c.fill();
    c.fillStyle = '#ffd23a'; c.beginPath(); c.arc(x, y + 1, 6.8, 4.1, 5.3); c.lineTo(x, y + 1); c.fill();
    c.fillStyle = '#1c2750'; c.fillRect(x - .7, y - 8.5, 1.4, 3);
    const pw = Math.max(1.5, Math.abs(Math.cos(t * 14)) * 7);
    oval(c, x, y - 8.5, pw, 1.4, '#49e0c8');
  } else if (kind === 'captain') {
    c.fillStyle = '#1c2750'; c.beginPath(); c.roundRect(x - 7.5, y - 1, 15, 2.5, 1); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(x - 7, y - 1); c.lineTo(x - 8.5, y - 6.5); c.quadraticCurveTo(x, y - 9.5, x + 8.5, y - 6.5); c.lineTo(x + 7, y - 1); c.fill();
    c.fillStyle = '#ffd23a'; c.fillRect(x - 6.5, y - 2.6, 13, 1.7); oval(c, x, y - 4.8, 1.4, 1.4, '#ffd23a');
  } else if (kind === 'sherbet') {
    oval(c, x + .8, y - 2.8, 8.2, 4.2, col, -.12); oval(c, x + 1, y - 7.2, 1.2, 2, '#5a2d5a', .2);
  } else if (kind === 'boulder') {
    c.beginPath(); c.arc(x, y + 1, 7.2, 3.14, 6.29); c.fill();
    c.fillStyle = '#5e7698'; c.beginPath(); c.roundRect(x - 7.8, y - 1.2, 15.6, 2.6, 1.2); c.fill();
    c.fillStyle = '#fff5d8';
    for (const s of [-1, 1]) { c.beginPath(); c.moveTo(x + s * 6, y - 2); c.quadraticCurveTo(x + s * 11, y - 5, x + s * 9, y - 10); c.quadraticCurveTo(x + s * 7.5, y - 6, x + s * 4.5, y - 4.5); c.fill(); }
  } else if (kind === 'comet') {
    c.fillStyle = '#3846a8'; c.beginPath(); c.moveTo(x - 7, y + 1); c.lineTo(x - 1, y - 14); c.lineTo(x + 7, y + 1); c.fill();
    oval(c, x - 1, y - 14, 2.6, 2.6, col); oval(c, x + 1.5, y - 5, 1.3, 1.3, '#fff'); oval(c, x - 2.5, y - 2.5, 1, 1, col);
  } else if (kind === 'noodle') {
    c.beginPath(); c.moveTo(x - 6.2, y + 1); c.lineTo(x, y - 14.5); c.lineTo(x + 6.2, y + 1); c.fill();
    c.fillStyle = '#ff6f90'; c.fillRect(x - 4, y - 4.5, 8, 2); c.fillStyle = '#ffe05a'; c.fillRect(x - 2.2, y - 9, 4.4, 1.8); oval(c, x, y - 15, 2.2, 2.2, '#fff');
  } else if (kind === 'baron') {
    c.fillStyle = col; c.beginPath(); c.roundRect(x - 8.5, y - 1.2, 17, 2.6, 1.2); c.fill();
    c.beginPath(); c.roundRect(x - 5.5, y - 11.5, 11, 10.5, 1.5); c.fill();
    c.fillStyle = '#ff4a64'; c.fillRect(x - 5.5, y - 3.5, 11, 2.2);
  } else {
    c.beginPath(); c.moveTo(x - 7, y + 1); c.quadraticCurveTo(x, y - 12, x + 7, y + 1); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.roundRect(x - 7.500, y - .5, 15, 3, 1.500); c.fill(); oval(c, x, y - 7, 2.500, 2.500, '#fff');
  }
}
export function tusk(c, t, going, i = 0) { const w = Math.sin(t * 7) * .06; c.save(); c.rotate(w); c.scale(going < 0 ? -1 : 1, 1); oval(c, 0, -14, 22, 16, '#9a6248'); oval(c, -19, -4, 8, 4, '#7d4c36', -.3); oval(c, 7, -2.500, 9, 4, '#7d4c36'); c.fillStyle = i ? '#ffb03a' : '#ff6f8f'; c.beginPath(); c.ellipse(-3, -13, 17, 15.500, 0, .2, 2.950); c.fill(); for (let k = 0; k < 5; k++) oval(c, -13 + k * 5, -7 + (k % 2) * 4, 1.900, 1.900, '#fff6b0'); oval(c, 9, -27, 13, 11.500, '#ab7054'); for (const q of [-1, 1]) { c.fillStyle = '#fffbe8'; c.beginPath(); c.moveTo(9 + q * 4 - 2, -21); c.lineTo(9 + q * 4 + 2, -21); c.lineTo(9 + q * 4.500, -10); c.fill(); } for (const q of [-1, 1]) oval(c, 9 + q * 4.200, -22.500, 5.200, 4, '#c98f70'); oval(c, 9, -26, 2.800, 2, INK); dots(c, 9, -30, 5, false, 1.700); c.fillStyle = '#ffe9a8'; c.beginPath(); c.ellipse(9, -36, 14, 3.500, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(9, -38, 8, 6, 0, 3.140, 6.290); c.fill(); c.restore(); }
export function seal(c, i, t, joy) { const y = joy * -Math.abs(Math.sin(t * 9 + i)) * 7, col = ['#9fb0c8', '#c9b8a4', '#8a98b4'][i % 3]; c.save(); c.translate(0, y); oval(c, 0, -5, 15, 7, col); oval(c, 7, -13, 7.500, 9, col, .2); oval(c, 9, -14, 5, 4, '#ffffff50'); dots(c, 8, -17, 3, joy > .4, 1.500); oval(c, 8.500, -14, 1.700, 1.200, INK); c.save(); c.translate(-3, -9); c.rotate(-.7 - joy * Math.sin(t * 14 + i) * .6); oval(c, 0, -4, 2.800, 6.500, col); c.restore(); c.restore(); }
export function fish(c, t, col = '#ff9a3a') { c.save(); c.translate(0, -12 + Math.sin(t * 3) * 2); c.scale(Math.cos(t * 2.200) * .75 + (Math.cos(t * 2.200) < 0 ? -.25 : .25), 1); oval(c, 0, 0, 9, 6, col); c.fillStyle = col; c.beginPath(); c.moveTo(-7, 0); c.lineTo(-14, -6); c.lineTo(-14, 6); c.fill(); oval(c, 1, 2.500, 5, 2.200, '#fff8'); oval(c, 5, -1.500, 1.300, 1.300, INK); c.restore(); }

// ---------- sky (6 distinct arctic moods!)
export const SKIES = [
  { top: '#58aef0', low: '#dff4ff', hill: ['#b4dcf7', '#d6edfb'], snow: '#f3faff', ice: ['#bfe6fb', '#e4f6ff'], ditch: '#4a9fd8', deep: '#2f7fbd', shade: '#a9cfe8' },
  { top: '#7a6ad8', low: '#ffc9a8', hill: ['#c79ad8', '#f0b8c4'], snow: '#ffeaf0', ice: ['#d6c8f8', '#ffe6ea'], ditch: '#8a70cc', deep: '#6250a8', shade: '#dcb8dc' },
  { top: '#0e1746', low: '#3f63a8', hill: ['#2a4080', '#4666a8'], snow: '#a9c4ec', ice: ['#5f8cd0', '#b4dcf8'], ditch: '#24458c', deep: '#152c66', shade: '#7898cc', night: true },
  { top: '#3cb6c8', low: '#d6fff4', hill: ['#8eddd8', '#c0f4eb'], snow: '#edfffc', ice: ['#a4ecf0', '#dcfffb'], ditch: '#389eb2', deep: '#227488', shade: '#92d2d4' },
  { top: '#f082a8', low: '#ffe9b8', hill: ['#e4a6c4', '#f8ccbe'], snow: '#fff5f2', ice: ['#ffd4dc', '#fff1e2'], ditch: '#c8729a', deep: '#964e78', shade: '#e8bcc8' },
  { top: '#0c2444', low: '#2a6f86', hill: ['#1f4d68', '#3c7b92'], snow: '#a2d2e2', ice: ['#529cb8', '#b0e8f4'], ditch: '#1e5874', deep: '#123850', shade: '#6fa8bc', night: true },
];
export function sky(w, hh, hz, n) {
  const K = SKIES[n % SKIES.length];
  const cv = Object.assign(document.createElement('canvas'), { width: w, height: hz + 40 }), c = cv.getContext('2d'), g = c.createLinearGradient(0, 0, 0, hz); g.addColorStop(0, K.top); g.addColorStop(1, K.low); c.fillStyle = g; c.fillRect(0, 0, w, hz + 40);
  if (K.night) { for (let i = 0; i < 90; i++) oval(c, (i * 197.300) % w, (i * i * 7.900) % (hz * .8), .7 + i % 3 * .5, .7 + i % 3 * .5, '#fff'); oval(c, w * .8, hz * .34, 26, 26, '#fff3c8'); oval(c, w * .8 - 10, hz * .34 - 6, 23, 23, K.top); } else { const sunY = n === 1 || n === 4 ? .72 : .36; oval(c, w * .2, hz * sunY, 60, 60, '#ffffff40'); oval(c, w * .2, hz * sunY, 36, 36, n === 1 || n === 4 ? '#ffe9b0' : '#fff6d0'); }
  K.hill.forEach((f, k) => { const b = hz - 8 + k * 10; c.fillStyle = f; c.beginPath(); c.moveTo(0, hz + 40); for (let i = -1; i < w / 90 + 2; i++) { const x = i * 90 + k * 40, top = b - 24 - ((i * 53 + k * 31 + 200) % 60) * (k ? .7 : 1.250); c.lineTo(x, b - 6); c.lineTo(x + 40, top); c.lineTo(x + 58, top + 12); } c.lineTo(w + 200, hz + 40); c.fill(); });
  const x = w / 2, y = hz + 6, q = Math.min(1.500, w / 560); c.save(); c.translate(x, y); c.scale(q, q); for (const f of ['#fff', K.ice[0] + '60']) { c.fillStyle = f; c.beginPath(); c.ellipse(0, 6, 92, 80, 0, 3.140, 6.290); c.fill(); } c.strokeStyle = K.shade; c.lineWidth = 2.500; for (const r of [.36, .66, .9]) { c.beginPath(); c.ellipse(0, 0, 92, 74 * r, 0, 3.140, 6.290); c.stroke(); } for (let r = 0; r < 4; r++) for (let i = -3; i <= 3; i++) { const u = (i + r % 2 * .5) * 25, k = Math.sqrt(Math.max(0, 1 - (u / 92) ** 2)); if (k > .2) { c.beginPath(); c.moveTo(u, -k * 74 * [0, .36, .66, .9][r]); c.lineTo(u * .96, -k * 74 * [.36, .66, .9, 1][r]); c.stroke(); } } c.fillStyle = K.deep; c.beginPath(); c.ellipse(0, 6, 60, 40, 0, 3.140, 6.290); c.fill(); c.fillStyle = '#ffd98a50'; c.beginPath(); c.ellipse(0, 6, 50, 32, 0, 3.140, 6.290); c.fill();
  c.fillStyle = '#e2503f'; c.beginPath(); c.roundRect(-70, -112, 140, 34, 12); c.fill(); c.fillStyle = '#fff'; c.font = '400 21px "Bagel Fat One"'; c.textAlign = 'center'; c.fillText('Ten Pin Inn', 0, -88); c.strokeStyle = '#8a5a3a'; c.lineWidth = 5; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * 48, -78); c.lineTo(s * 48, -58); c.stroke(); } c.restore(); return cv;
}
