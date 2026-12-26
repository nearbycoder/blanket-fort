// Everybody's face, made of parts. Every choice is a small integer, so old saved trees stay 100% compatible!
export const SKIN = ['#fde0cc', '#f6cfae', '#eab88f', '#d9a074', '#c68a5c', '#ad7146', '#8d5836', '#6f4329', '#54301e', '#3b2116'];
export const HAIR = ['#1c1620', '#3a2418', '#6b3f22', '#96592c', '#c98a3c', '#edc86a', '#c4532a', '#8a8a96', '#dcdde6', '#e86a9a', '#4a86e0', '#5cb87a', '#9a6be0', '#35c2c9', '#ff7a59', '#23326b', '#f4a27e', '#f7f8fc'];
export const IRIS = ['#4a2a18', '#7a4a22', '#4f7a4a', '#4a86c0', '#6a7a8a', '#2a1a18', '#8a52c8', '#c98a2a'];
export const CLOTH = ['#e4572e', '#f0a52e', '#f5d04a', '#5fae5a', '#2fa39a', '#4a86e0', '#7a62d0', '#e07ab0', '#8a5a3c', '#f4efe4', '#3a3a52', '#a8d8c8', '#b89cff', '#ff7a7a', '#1f3a78', '#7ad88a', '#ffb899', '#ffd23f'];

export const STYLES = [
  // Original 0..21 preserved verbatim
  'Bald', 'Short', 'Swoop', 'Spiky', 'Curly', 'Big and round', 'Bob', 'Long', 'Long and wavy', 'Ponytail', 'Bunches', 'Bun', 'Plaits', 'Fringe', 'Locs', 'Round the sides', 'Wisps', 'Quiff', 'Headscarf', 'Turban', 'Woolly hat', 'Head wrap',
  // New Hairstyles 22..33
  'Afro puffs', 'Space buns', 'Side braid', 'Curly top', 'Messy mop', 'Shaggy waves', 'Pixie cut', 'Half-up bun', 'High fade', 'Slicked back', 'Braided crown', 'Long curls',
  // New Hats & Headwear 34..45
  'Sun hat', 'Baseball cap', 'Crown', 'Wizard hat', 'Pirate hat', 'Sailor cap', 'Beret', 'Cowboy hat', 'Bucket hat', 'Party hat', 'Flower crown', 'Bunny ears',
];
export const HAT_STYLES = new Set([18, 19, 20, 21, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45]);

export const EXTRAS = [
  // Original 0..11 preserved verbatim
  'Freckles', 'Rosy cheeks', 'Wrinkles', 'Hearing aid', 'Earrings', 'Plaster', 'Pale patches', 'Beauty spot', 'Flower', 'Wheelchair', 'Missing tooth', 'Bow tie',
  // New Accessories 12..35
  'Hair bow', 'Star clips', 'Heart sticker', 'Dimples', 'Star cheeks', 'Cat whiskers', 'Rainbow paint', 'Nose plaster', 'Cosy scarf', 'Bead necklace', 'Gold medal', 'Headphones',
  'Monocle', 'Hero cape', 'Halo', 'Butterfly clip', 'Leaf behind ear', 'Pencil behind ear', 'Stethoscope', 'Apron', 'Backpack', 'Bandana', 'Flower pin', 'Star badge',
];

export const COUNT = { shape: 5, hair: STYLES.length, eyes: 6, brow: 5, nose: 6, mouth: 7, beard: 6, spec: 18, top: 6, age: 3 };

const E = (c, x, y, r, q = r, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(.2, r), Math.max(.2, q), a, 0, 7); c.fill(); };
const line = (c, w, ...d) => { c.lineWidth = w; c.beginPath(); d.forEach((p, i) => (i ? p.length > 2 ? c.quadraticCurveTo(...p) : c.lineTo(...p) : c.moveTo(...p))); c.stroke(); };
export const shade = (hex, k) => {
  const n = parseInt((hex ?? '#cccccc').slice(1), 16);
  const f = (v) => Math.max(0, Math.min(255, Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k)));
  return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})`;
};
const HEAD = [[54, 60], [58, 56], [50, 63], [56, 58], [52, 58]];
function headPath(c, s, g = 0) {
  const [w, h] = HEAD[s % HEAD.length];
  c.beginPath();
  if (s === 3) c.roundRect(-w - g, -h - g, w * 2 + g * 2, h * 2 + g * 2, [w * .9, w * .9, w * .62, w * .62]);
  else if (s === 4) { c.moveTo(-w - g, -10); c.bezierCurveTo(-w - g, -h * 1.3 - g, w + g, -h * 1.3 - g, w + g, -10); c.bezierCurveTo(w + g, 30, 22, h + g, 0, h + g); c.bezierCurveTo(-22, h + g, -w - g, 30, -w - g, -10); }
  else c.ellipse(0, 0, w + g, h + g, 0, 0, 7);
  c.closePath();
}
const curls = (c, list, r) => { for (const [x, y, q] of list) E(c, x, y, q ?? r); };
const arcOf = (n, a, b, rx, ry, y0 = 0) => Array.from({ length: n }, (_, i) => { const t = a + (b - a) * i / (n - 1); return [Math.cos(t) * rx, y0 + Math.sin(t) * ry]; });
const star = (c, x, y, r, col) => { c.save(); c.translate(x, y); c.fillStyle = col; c.beginPath(); for (let i = 0; i < 10; i++) { const a = i * .6283, q = i % 2 ? r * .46 : r; c.lineTo(Math.sin(a) * q, -Math.cos(a) * q); } c.fill(); c.restore(); };

function back(c, p, col) {
  const d = shade(col, -.2), [w, h] = HEAD[p.shape % HEAD.length];
  c.fillStyle = d;
  switch (p.hair) {
    case 5: c.fillStyle = col; E(c, 0, -22, 84, 78); curls(c, arcOf(18, 2.6, 6.8, 80, 74, -22), 17); break;
    case 6: c.beginPath(); c.roundRect(-w - 13, -60, w * 2 + 26, 104, [60, 60, 24, 24]); c.fill(); break;
    case 7: case 13: case 29: c.beginPath(); c.roundRect(-w - 14, -62, w * 2 + 28, 158, [64, 64, 20, 20]); c.fill(); break;
    case 8: case 27: E(c, 0, -14, w + 14, 60); for (const s of [-1, 1]) for (let i = 0; i < 5; i++) E(c, s * (w + 2 + i % 2 * 9), -4 + i * 22, 20); c.fillRect(-w, 0, w * 2, 88); break;
    case 9: c.beginPath(); c.moveTo(30, -58); c.bezierCurveTo(98, -74, 104, 0, 78, 52); c.bezierCurveTo(74, 20, 70, -10, 40, -24); c.fill(); break;
    case 10: for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * 46, -34); c.bezierCurveTo(s * 104, -62, s * 104, 12, s * 82, 36); c.bezierCurveTo(s * 80, 0, s * 70, -10, s * 50, -10); c.fill(); } break;
    case 11: c.fillStyle = col; E(c, 0, -80, 27, 24); c.strokeStyle = d; line(c, 3, [-14, -84], [0, -96, 14, -80]); break;
    case 12: for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? col : d; E(c, s * (w + 8 - i), 4 + i * 17, 13 - i * .6, 11); } break;
    case 14: for (let i = 0; i < 11; i++) { c.fillStyle = i % 2 ? col : d; c.beginPath(); c.roundRect(-w - 14 + i * (w * 2 + 18) / 10, -44, 11, 128 - Math.abs(i - 5) * -3, 6); c.fill(); } break;
    case 18: c.fillStyle = CLOTH[(p.hatc ?? 7) % CLOTH.length]; c.beginPath(); c.moveTo(-66, -10); c.bezierCurveTo(-72, -100, 72, -100, 66, -10); c.bezierCurveTo(64, 40, 78, 80, 84, 104); c.lineTo(-84, 104); c.bezierCurveTo(-78, 80, -64, 40, -66, -10); c.fill(); break;
    case 22: c.fillStyle = col; for (const s of [-1, 1]) { E(c, s * 56, -56, 30); curls(c, arcOf(8, 0, 6.28, 22, 22, -56).map(([x, y]) => [x + s * 56, y]), 11); } break;
    case 23: c.fillStyle = col; for (const s of [-1, 1]) E(c, s * 46, -70, 22); break;
    case 24: for (let i = 0; i < 7; i++) { c.fillStyle = i % 2 ? col : d; E(c, w + 8, -10 + i * 18, 13, 12); } break;
    case 33: for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? col : d; E(c, s * (w + 10), -18 + i * 22, 19); } c.fillRect(-w, 0, w * 2, 100); break;
    case 34: c.fillStyle = CLOTH[(p.hatc ?? 2) % CLOTH.length]; E(c, 0, -42, w + 40, 24); break;
    case 41: c.fillStyle = shade(CLOTH[(p.hatc ?? 8) % CLOTH.length], -.15); E(c, 0, -40, w + 38, 20); break;
    case 45: { const hc = CLOTH[(p.hatc ?? 9) % CLOTH.length]; for (const s of [-1, 1]) { c.save(); c.translate(s * 24, -62); c.rotate(s * .16); c.fillStyle = hc; E(c, 0, -34, 15, 44); c.fillStyle = '#ffb0c4'; E(c, 0, -32, 7, 30); c.restore(); } break; }
  }
}

function front(c, p, col) {
  const d = shade(col, -.22), li = shade(col, .22), [w, h] = HEAD[p.shape % HEAD.length];
  const hc = CLOTH[(p.hatc ?? 5) % CLOTH.length];
  const cap = (y = -16, g = 5) => { c.save(); c.beginPath(); c.rect(-120, -130, 240, 130 + y); c.clip(); headPath(c, p.shape, g); c.fill(); c.restore(); };
  c.fillStyle = col; c.strokeStyle = li; c.lineCap = 'round';
  switch (p.hair) {
    case 1: cap(-30); c.beginPath(); c.moveTo(-w - 4, -8); c.quadraticCurveTo(-w + 2, -44, -20, -40); c.quadraticCurveTo(10, -30, w - 6, -40); c.quadraticCurveTo(w + 4, -26, w + 4, -8); c.lineTo(w + 5, -34); c.quadraticCurveTo(0, -112, -w - 5, -34); c.fill(); line(c, 3, [-24, -56], [0, -66, 24, -58]); break;
    case 2: cap(-34); c.beginPath(); c.moveTo(-w - 5, -4); c.quadraticCurveTo(-w, -34, -28, -46); c.quadraticCurveTo(20, -18, w + 2, -30); c.quadraticCurveTo(w + 14, -70, 20, -76); c.quadraticCurveTo(-60, -84, -w - 5, -4); c.fill(); line(c, 3, [-26, -58], [14, -38, 46, -42]); break;
    case 3: cap(-32); c.beginPath(); c.moveTo(-w - 5, -14); for (let i = 0; i < 8; i++) { const a = 3.35 + i * .37; c.lineTo(Math.cos(a) * (w + 26), Math.sin(a) * (h + 26)); c.lineTo(Math.cos(a + .18) * (w + 2), Math.sin(a + .18) * (h + 2)); } c.lineTo(w + 5, -14); c.quadraticCurveTo(w - 8, -40, 10, -36); c.quadraticCurveTo(-w + 8, -40, -w - 5, -14); c.fill(); break;
    case 4: cap(-34); curls(c, arcOf(11, 3.0, 6.42, w + 2, h + 2), 15); curls(c, arcOf(6, 3.85, 5.57, w - 16, h - 16), 14); break;
    case 5: cap(-34, 2); curls(c, arcOf(8, 3.55, 5.87, w - 2, h - 12), 14); break;
    case 6: cap(-22); c.beginPath(); c.moveTo(-w - 8, 8); c.quadraticCurveTo(-w + 6, -40, 14, -52); c.quadraticCurveTo(w - 4, -36, w + 8, 8); c.lineTo(w + 13, -20); c.quadraticCurveTo(0, -122, -w - 13, -20); c.fill(); line(c, 3, [-34, -48], [-10, -64, 20, -62]); break;
    case 7: case 8: case 33: cap(-34); c.beginPath(); c.moveTo(-w - 10, 26); c.quadraticCurveTo(-w + 2, -30, 0, -58); c.quadraticCurveTo(w - 2, -30, w + 10, 26); c.lineTo(w + 13, -24); c.quadraticCurveTo(0, -122, -w - 13, -24); c.fill(); line(c, 3, [0, -62], [-30, -48, -42, -20]); line(c, 3, [4, -62], [34, -48, 44, -20]); break;
    case 9: case 11: cap(-36); c.beginPath(); c.moveTo(-w - 5, -4); c.quadraticCurveTo(-34, -50, 0, -48); c.quadraticCurveTo(34, -50, w + 5, -4); c.lineTo(w + 6, -26); c.quadraticCurveTo(0, -116, -w - 6, -26); c.fill(); line(c, 3, [-30, -44], [-14, -62, 6, -68]); if (p.hair === 9) { c.fillStyle = CLOTH[p.tc % CLOTH.length]; E(c, 42, -48, 8); } break;
    case 10: case 12: cap(-36); c.beginPath(); c.moveTo(-w - 5, 0); c.quadraticCurveTo(-30, -44, 0, -60); c.quadraticCurveTo(30, -44, w + 5, 0); c.lineTo(w + 6, -26); c.quadraticCurveTo(0, -116, -w - 6, -26); c.fill(); c.strokeStyle = d; line(c, 2.5, [0, -h - 12], [0, -h + 2]); c.fillStyle = CLOTH[p.tc % CLOTH.length]; for (const s of [-1, 1]) p.hair === 10 ? E(c, s * 52, -26, 8) : E(c, s * (w + 3), 104, 8); break;
    case 13: cap(-14); c.beginPath(); c.moveTo(-w - 10, 26); c.lineTo(-w + 6, -14); for (let i = 0; i < 6; i++) { const x = -w + 6 + i * (w * 2 - 12) / 6; c.quadraticCurveTo(x + 8, -8, x + (w * 2 - 12) / 6, -15); } c.lineTo(w + 10, 26); c.lineTo(w + 13, -24); c.quadraticCurveTo(0, -122, -w - 13, -24); c.fill(); line(c, 3, [-30, -54], [0, -68, 30, -54]); break;
    case 14: cap(-36); for (let i = 0; i < 9; i++) { c.fillStyle = i % 2 ? d : col; const a = 3.35 + i * .35; E(c, Math.cos(a) * (w - 4), Math.sin(a) * (h - 2), 11, 15, a + 1.57); } break;
    case 15: for (const s of [-1, 1]) { c.beginPath(); c.ellipse(s * (w + 1), -4, 12, 28, s * .1, 0, 7); c.fill(); } break;
    case 16: c.strokeStyle = col; for (const x of [-14, 0, 13]) line(c, 5, [x * .5, -h + 2], [x, -h - 16, x * 1.8 + 4, -h - 14]); break;
    case 17: cap(-38); c.beginPath(); c.moveTo(-w - 5, -14); c.quadraticCurveTo(-46, -46, -30, -44); c.quadraticCurveTo(10, -36, 40, -46); c.quadraticCurveTo(w, -40, w + 5, -14); c.quadraticCurveTo(w + 16, -80, 34, -104); c.quadraticCurveTo(-20, -112, -44, -84); c.quadraticCurveTo(-60, -60, -w - 5, -14); c.fill(); line(c, 3.5, [-28, -70], [0, -92, 32, -88]); break;
    case 18: { const q = CLOTH[(p.hatc ?? 7) % CLOTH.length]; c.fillStyle = q; c.save(); c.beginPath(); c.moveTo(-68, -12); c.bezierCurveTo(-72, -100, 72, -100, 68, -12); c.bezierCurveTo(66, 40, 40, 78, 0, 80); c.bezierCurveTo(-40, 78, -66, 40, -68, -12); c.closePath(); c.moveTo(-44, -6); c.bezierCurveTo(-46, 30, -26, 54, 0, 54); c.bezierCurveTo(26, 54, 46, 30, 44, -6); c.bezierCurveTo(40, -54, -40, -54, -44, -6); c.closePath(); c.fill('evenodd'); c.restore(); c.strokeStyle = shade(q, -.2); line(c, 3, [-52, 34], [-20, 72, 40, 66]); line(c, 3, [-50, -44], [0, -86, 50, -44]); break; }
    case 19: { const q = CLOTH[(p.hatc ?? 1) % CLOTH.length]; c.fillStyle = q; c.beginPath(); c.moveTo(-w - 8, -18); c.bezierCurveTo(-w - 22, -100, w + 22, -100, w + 8, -18); c.quadraticCurveTo(20, -30, 0, -46); c.quadraticCurveTo(-20, -30, -w - 8, -18); c.fill(); c.strokeStyle = shade(q, -.18); for (let i = 0; i < 4; i++) { line(c, 3, [-w - 6 + i * 6, -30 - i * 13], [-10, -52 - i * 10, 6 + i * 9, -44 - i * 10]); line(c, 3, [w + 6 - i * 6, -30 - i * 13], [16, -52 - i * 9, 0, -46 - i * 4]); } break; }
    case 20: { const q = CLOTH[(p.hatc ?? 5) % CLOTH.length]; c.fillStyle = q; c.beginPath(); c.moveTo(-w - 7, -20); c.bezierCurveTo(-w - 8, -96, w + 8, -96, w + 7, -20); c.fill(); c.fillStyle = shade(q, .35); c.beginPath(); c.roundRect(-w - 12, -36, w * 2 + 24, 24, 11); c.fill(); E(c, 0, -88, 15); c.strokeStyle = shade(q, -.15); for (let i = -4; i < 5; i++) line(c, 2.5, [i * 12, -32], [i * 12, -16]); break; }
    case 21: { const q = CLOTH[(p.hatc ?? 3) % CLOTH.length]; c.fillStyle = q; c.beginPath(); c.moveTo(-w - 7, -14); c.bezierCurveTo(-w - 10, -84, w + 10, -84, w + 7, -14); c.quadraticCurveTo(0, -50, -w - 7, -14); c.fill(); E(c, -14, -84, 23, 17, .5); E(c, 16, -84, 23, 17, -.5); c.fillStyle = shade(q, -.2); E(c, 0, -76, 10); c.fillStyle = shade(q, .5); for (let i = 0; i < 6; i++) E(c, -46 + i * 18, -44 - Math.sin(i / 5 * 3.14) * 18, 4); break; }
    case 22: case 23: cap(-34); c.fillStyle = CLOTH[p.tc % CLOTH.length]; for (const s of [-1, 1]) E(c, s * 42, -52, 8); break;
    case 24: cap(-30); c.beginPath(); c.moveTo(-w - 5, -6); c.quadraticCurveTo(0, -54, w + 8, -4); c.lineTo(w + 10, -28); c.quadraticCurveTo(0, -112, -w - 6, -28); c.fill(); c.fillStyle = CLOTH[p.tc % CLOTH.length]; E(c, w + 8, 108, 9); break;
    case 25: cap(-38); curls(c, arcOf(9, 3.6, 5.8, w - 6, h + 12, -12), 16); break;
    case 26: cap(-22); curls(c, [[-34, -36, 18], [-12, -46, 20], [14, -44, 20], [36, -34, 18], [0, -58, 22]], 18); break;
    case 27: cap(-24); c.beginPath(); c.moveTo(-w - 8, 10); c.quadraticCurveTo(-24, -26, 0, -38); c.quadraticCurveTo(24, -26, w + 8, 10); c.lineTo(w + 12, -24); c.quadraticCurveTo(0, -116, -w - 12, -24); c.fill(); break;
    case 28: cap(-28); c.beginPath(); c.moveTo(-w - 4, -8); c.quadraticCurveTo(-18, -40, 22, -24); c.quadraticCurveTo(w, -28, w + 4, -8); c.lineTo(w + 6, -30); c.quadraticCurveTo(0, -108, -w - 6, -30); c.fill(); break;
    case 29: cap(-34); c.fillStyle = col; E(c, 0, -76, 22, 18); c.fillStyle = CLOTH[p.tc % CLOTH.length]; c.fillRect(-16, -62, 32, 7); break;
    case 30: c.fillStyle = col; c.beginPath(); c.roundRect(-w + 8, -h - 24, (w - 8) * 2, 42, 14); c.fill(); break;
    case 31: cap(-38); c.beginPath(); c.moveTo(-w - 4, -14); c.quadraticCurveTo(0, -60, w + 4, -14); c.lineTo(w + 6, -40); c.quadraticCurveTo(0, -104, -w - 6, -40); c.fill(); line(c, 3, [-24, -56], [0, -68, 28, -56]); break;
    case 32: cap(-34); for (let i = 0; i < 8; i++) { const a = 3.3 + i * .39; c.fillStyle = i % 2 ? col : d; E(c, Math.cos(a) * (w + 2), Math.sin(a) * (h + 2), 11, 10); } break;
    // Hats 34..45
    case 34: { c.fillStyle = hc; c.beginPath(); c.arc(0, -34, w - 4, Math.PI, 0); c.fill(); c.fillStyle = shade(hc, -.25); c.fillRect(-w + 4, -46, (w - 4) * 2, 12); break; }
    case 35: { c.fillStyle = hc; c.beginPath(); c.arc(0, -24, w + 4, Math.PI, 0); c.fill(); c.fillStyle = shade(hc, -.2); c.beginPath(); c.ellipse(16, -26, w + 18, 13, .08, 0, 7); c.fill(); break; }
    case 36: { cap(-36); c.fillStyle = '#ffd23f'; c.strokeStyle = '#c98a10'; c.lineWidth = 3; c.beginPath(); c.moveTo(-40, -44); c.lineTo(-44, -84); c.lineTo(-18, -62); c.lineTo(0, -94); c.lineTo(18, -62); c.lineTo(44, -84); c.lineTo(40, -44); c.closePath(); c.fill(); c.stroke(); E(c, 0, -56, 6); c.fillStyle = '#dc3f38'; E(c, 0, -56, 5); c.fillStyle = '#4aa8ff'; E(c, -22, -56, 4); E(c, 22, -56, 4); break; }
    case 37: { c.fillStyle = hc; E(c, 0, -34, w + 26, 13); c.beginPath(); c.moveTo(-w + 4, -36); c.quadraticCurveTo(-8, -118, 12, -124); c.lineTo(w - 4, -36); c.fill(); star(c, -6, -68, 11, '#ffd23f'); star(c, 16, -50, 7, '#ffd23f'); break; }
    case 38: { c.fillStyle = '#262438'; c.beginPath(); c.moveTo(-w - 22, -26); c.quadraticCurveTo(-24, -92, 0, -76); c.quadraticCurveTo(24, -92, w + 22, -26); c.quadraticCurveTo(0, -40, -w - 22, -26); c.fill(); c.strokeStyle = '#ffd23f'; line(c, 4, [-w - 16, -32], [0, -44, w + 16, -32]); c.fillStyle = '#fff'; E(c, 0, -56, 9, 8); break; }
    case 39: { c.fillStyle = '#fff'; c.beginPath(); c.arc(0, -34, w - 4, Math.PI, 0); c.fill(); c.fillStyle = '#2f5ac0'; c.beginPath(); c.roundRect(-w - 2, -46, (w + 2) * 2, 16, 8); c.fill(); break; }
    case 40: { c.fillStyle = hc; E(c, -6, -54, w + 10, 26, -.15); c.fillRect(-4, -84, 8, 12); break; }
    case 41: { c.fillStyle = hc; c.beginPath(); c.moveTo(-w + 4, -38); c.lineTo(-w + 14, -86); c.quadraticCurveTo(0, -72, w - 14, -86); c.lineTo(w - 4, -38); c.fill(); c.fillStyle = shade(hc, -.28); c.fillRect(-w + 5, -48, (w - 5) * 2, 10); break; }
    case 42: { c.fillStyle = hc; c.beginPath(); c.moveTo(-w - 16, -24); c.lineTo(-w + 6, -74); c.lineTo(w - 6, -74); c.lineTo(w + 16, -24); c.quadraticCurveTo(0, -36, -w - 16, -24); c.fill(); c.strokeStyle = shade(hc, -.2); line(c, 3, [-w + 2, -44], [0, -50, w - 2, -44]); break; }
    case 43: { cap(-34); c.fillStyle = hc; c.beginPath(); c.moveTo(-34, -44); c.lineTo(0, -114); c.lineTo(34, -44); c.closePath(); c.fill(); c.fillStyle = '#ffd23f'; E(c, 0, -114, 10); E(c, -8, -74, 5); E(c, 10, -60, 5); break; }
    case 44: { cap(-34); const fc = ['#ff6b9d', '#ffd23f', '#7ad8ff', '#a8f08a', '#ff9a4a']; for (let i = 0; i < 7; i++) { const x = -46 + i * 15, y = -46 - Math.sin(i / 6 * 3.14) * 14; c.fillStyle = fc[i % fc.length]; E(c, x, y, 10); c.fillStyle = '#fff'; E(c, x, y, 4); } break; }
    case 45: cap(-34); break;
  }
}

function clothes(c, p) {
  const q = CLOTH[p.tc % CLOTH.length], d = shade(q, -.18), l = shade(q, .4);
  c.fillStyle = q;
  c.beginPath(); c.moveTo(-96, 130); c.bezierCurveTo(-94, 84, -50, 74, -20, 70); c.lineTo(20, 70); c.bezierCurveTo(50, 74, 94, 84, 96, 130); c.fill();
  c.strokeStyle = d; c.fillStyle = l;
  if (p.top === 1) for (let i = 0; i < 3; i++) { c.strokeStyle = l; line(c, 7, [-88 + i * 4, 92 + i * 15 + 8], [0, 80 + i * 15 + 14, 88 - i * 4, 92 + i * 15 + 8]); }
  else if (p.top === 2) { c.fillStyle = l; c.beginPath(); c.moveTo(-26, 68); c.lineTo(0, 96); c.lineTo(-20, 108); c.lineTo(-40, 76); c.fill(); c.beginPath(); c.moveTo(26, 68); c.lineTo(0, 96); c.lineTo(20, 108); c.lineTo(40, 76); c.fill(); }
  else if (p.top === 3) { c.fillStyle = d; c.beginPath(); c.roundRect(-31, 62, 62, 20, 9); c.fill(); }
  else if (p.top === 4) for (let i = 0; i < 12; i++) E(c, -70 + i * 13, 98 + i * 37 % 26, 5);
  else if (p.top === 5) { c.fillStyle = d; E(c, 0, 80, 48, 17); c.strokeStyle = '#fff'; line(c, 3.5, [-14, 88], [-15, 116]); line(c, 3.5, [14, 88], [15, 116]); }
}

function glasses(c, spec, ex2, ey, w) {
  if (!spec) return;
  const cols = ['', '#2a2a3c', '#d8483e', '#3a6ad0', '#c99a2a', '#2a2a3c', '#ff9a2e', '#ff5a8a', '#e86aa8', '#7a4ad0', '#8a5228', '#3f9b57', '#c99a2a', '#2f9ae0', '#b88234', '#ff5a3a', '#4a4a68', '#ff8fb8'];
  c.strokeStyle = cols[spec] ?? '#2a2a3c';
  c.lineWidth = spec === 9 ? 5.5 : 4;
  for (const q of [-1, 1]) {
    const cx = q * ex2;
    c.fillStyle = spec === 5 ? '#2a2a3cdd' : spec === 12 ? '#2a3a4aaa' : spec === 15 ? '#ffaa3a88' : spec === 17 ? '#ff8fb855' : '#ffffff2e';
    if (spec === 6) { // Star glasses
      star(c, cx, ey, 19, c.strokeStyle);
      star(c, cx, ey, 12, '#ffffff44');
    } else if (spec === 7) { // Heart glasses
      c.beginPath(); c.moveTo(cx, ey + 14); c.bezierCurveTo(cx - 24, ey - 4, cx - 12, ey - 20, cx, ey - 6); c.bezierCurveTo(cx + 12, ey - 20, cx + 24, ey - 4, cx, ey + 14); c.fill(); c.stroke();
    } else if (spec === 16) { // Half-moon readers
      c.beginPath(); c.arc(cx, ey + 2, 15, 0, Math.PI); c.closePath(); c.fill(); c.stroke();
    } else if (spec === 15) { // Ski goggles
      if (q === -1) { c.beginPath(); c.roundRect(-ex2 - 18, ey - 14, ex2 * 2 + 36, 28, 12); c.fill(); c.stroke(); }
    } else {
      c.beginPath();
      if (spec === 2 || spec === 5 || spec === 9 || spec === 10) c.roundRect(cx - 16, ey - 12, 32, 25, spec === 10 ? 4 : 8);
      else if (spec === 3 || spec === 8) c.ellipse(cx, ey, 17, 13, q * -.18, 0, 7);
      else if (spec === 12) { c.moveTo(cx - 16, ey - 10); c.lineTo(cx + 16, ey - 10); c.quadraticCurveTo(cx + 18, ey + 15, cx, ey + 16); c.quadraticCurveTo(cx - 18, ey + 15, cx - 16, ey - 10); }
      else if (spec === 13 || spec === 14) { c.arc(cx, ey + 1, 17, 0, 7); }
      else c.arc(cx, ey + 1, 16, 0, 7);
      c.fill(); c.stroke();
    }
    if (spec !== 15) line(c, 3.5, [q * (ex2 + 16), ey - 2], [q * w, ey]);
  }
  if (spec !== 15) line(c, 4, [-ex2 + 16, ey - 1], [0, ey - 5, ex2 - 16, ey - 1]);
}

export function person(c, p, { t = 0, look = [0, 0], glad = 0 } = {}) {
  const s = SKIN[p.skin % SKIN.length], d = shade(s, -.2), deep = shade(s, -.38);
  const hc = HAIR[p.hc % HAIR.length], ex = new Set(p.ex ?? []), kid = p.age === 0, [w, h] = HEAD[p.shape % HEAD.length];
  const blink = (t + (p.id ?? 0) * 1.7) % 4.6 > 4.45;
  c.save(); c.lineCap = c.lineJoin = 'round';
  // Behind-body extras: wheelchair (9), hero cape (25), halo (26), backpack straps behind
  if (ex.has(25)) { c.fillStyle = '#e2332b'; c.beginPath(); c.moveTo(-46, 68); c.lineTo(-92, 132); c.lineTo(92, 132); c.lineTo(46, 68); c.fill(); }
  if (ex.has(9)) { c.fillStyle = '#3a3a52'; for (const q of [-1, 1]) { c.beginPath(); c.roundRect(q * 72 - 9, 34, 18, 60, 8); c.fill(); c.beginPath(); c.roundRect(q * 80 - 16, 28, 32, 13, 6); c.fill(); } c.fillStyle = CLOTH[(p.tc + 5) % CLOTH.length]; c.beginPath(); c.roundRect(-70, 62, 140, 60, 12); c.fill(); }
  if (ex.has(26)) { c.strokeStyle = '#ffd23f'; c.lineWidth = 6; c.beginPath(); c.ellipse(0, -84, 34, 9, 0, 0, 7); c.stroke(); }

  const k = kid ? 1.04 : 1; c.scale(k, k);
  if (kid) c.translate(0, 8);
  back(c, p, hc);
  if (kid) c.translate(0, -8);
  c.fillStyle = d; c.beginPath(); c.roundRect(-19, 36, 38, 46, 12); c.fill();
  clothes(c, p);
  // Outfit extras: apron (31), backpack straps (32), stethoscope (30), scarf (20), necklace (21), medal (22), flower pin (34), star badge (35)
  if (ex.has(31)) { c.fillStyle = '#fffaf0'; c.beginPath(); c.roundRect(-34, 80, 68, 52, 8); c.fill(); c.strokeStyle = '#d8c4a0'; line(c, 3, [-24, 72], [-24, 82]); line(c, 3, [24, 72], [24, 82]); }
  if (ex.has(32)) { c.strokeStyle = '#3a3a52'; line(c, 9, [-46, 74], [-54, 128]); line(c, 9, [46, 74], [54, 128]); }
  if (ex.has(20)) { const sc = CLOTH[(p.tc + 3) % CLOTH.length]; c.fillStyle = sc; c.beginPath(); c.roundRect(-42, 62, 84, 24, 11); c.fill(); c.beginPath(); c.roundRect(14, 76, 20, 46, 8); c.fill(); }
  if (ex.has(21)) { for (let i = -3; i <= 3; i++) { c.fillStyle = ['#ffd23f', '#ff6b9d', '#7ad8ff'][Math.abs(i) % 3]; E(c, i * 10, 78 + (9 - i * i) * 1.2, 5.5); } }
  if (ex.has(22)) { c.strokeStyle = '#dc3f38'; line(c, 6, [-16, 70], [0, 104], [16, 70]); c.fillStyle = '#ffd23f'; E(c, 0, 108, 12); }
  if (ex.has(30)) { c.strokeStyle = '#3a4a68'; line(c, 5, [-26, 70], [-22, 108, 0, 110]); line(c, 5, [26, 70], [22, 108, 0, 110]); c.fillStyle = '#c8d4e8'; E(c, 0, 114, 9); }
  if (ex.has(34)) { c.fillStyle = '#ff7ab8'; for (let i = 0; i < 5; i++) E(c, 34 + Math.cos(i * 1.257) * 7, 94 + Math.sin(i * 1.257) * 7, 5); c.fillStyle = '#ffd23f'; E(c, 34, 94, 4); }
  if (ex.has(35)) star(c, -34, 96, 12, '#ffd23f');

  if (kid) c.translate(0, 8);
  if (p.hair !== 18) { c.fillStyle = s; for (const q of [-1, 1]) E(c, q * (w + 1), 4, 11, 15); c.fillStyle = d; for (const q of [-1, 1]) E(c, q * (w + 3), 5, 5, 8); }
  if (ex.has(29)) { c.save(); c.translate(w + 6, -8); c.rotate(.3); c.fillStyle = '#ffd23f'; c.fillRect(-3, -24, 6, 36); c.fillStyle = '#ff8fa8'; c.fillRect(-3, -28, 6, 5); c.restore(); }
  if (ex.has(28)) { c.save(); c.translate(-w - 4, -8); c.rotate(-.5); c.fillStyle = '#5fae5a'; E(c, 0, -10, 8, 15); c.restore(); }

  c.fillStyle = s; headPath(c, p.shape); c.fill();
  c.save(); headPath(c, p.shape); c.clip();
  if (ex.has(6)) { c.fillStyle = shade(s, .5); E(c, -34, -24, 25, 19, .5); E(c, 30, 38, 24, 17, -.4); E(c, 44, -36, 13, 10); }
  if (ex.has(1)) { c.fillStyle = '#ff6a6a55'; E(c, -33, 21, 15, 11); E(c, 33, 21, 15, 11); }
  if (ex.has(18)) { const rc = ['#ff5a5a', '#ffd23f', '#5fd070', '#4aa8ff']; rc.forEach((col, i) => { c.fillStyle = col; c.fillRect(18, 14 + i * 4, 24, 4); }); }
  if (ex.has(33)) { c.fillStyle = CLOTH[(p.tc + 2) % CLOTH.length]; c.fillRect(-70, -48, 140, 18); }
  if (p.beard && p.beard !== 5) {
    c.fillStyle = hc;
    if (p.beard === 1) { c.globalAlpha = .28; c.fillRect(-70, 14, 140, 60); c.globalAlpha = 1; }
    else if (p.beard === 2 || p.beard === 3) { c.beginPath(); c.moveTo(-w - 4, 4); c.quadraticCurveTo(-w + 8, 34, -30, 30); c.quadraticCurveTo(0, 18, 30, 30); c.quadraticCurveTo(w - 8, 34, w + 4, 4); c.lineTo(w + 9, 80); c.lineTo(-w - 9, 80); c.fill(); }
    else if (p.beard === 4) E(c, 0, 54, 17, 14);
  }
  c.restore();

  if (p.beard === 3) { c.fillStyle = hc; c.beginPath(); c.moveTo(-w + 4, 26); c.bezierCurveTo(-44, 70, -20, 104, 0, 106); c.bezierCurveTo(20, 104, 44, 70, w - 4, 26); c.quadraticCurveTo(0, 58, -w + 4, 26); c.fill(); }
  c.fillStyle = deep;
  if (ex.has(0)) for (const [x, y] of [[-36, 14], [-28, 19], [-20, 13], [36, 14], [28, 19], [20, 13], [-5, 8], [6, 9]]) E(c, x, y, 2);
  if (ex.has(7)) E(c, 22, 26, 3);
  if (ex.has(14)) { c.fillStyle = '#ff5a7a'; c.beginPath(); c.moveTo(-30, 26); c.bezierCurveTo(-42, 16, -34, 10, -30, 16); c.bezierCurveTo(-26, 10, -18, 16, -30, 26); c.fill(); }
  if (ex.has(16)) { star(c, -34, 22, 8, '#ffd23f'); star(c, 34, 22, 8, '#ffd23f'); }
  if (ex.has(17)) { c.strokeStyle = '#2a2440'; for (const s2 of [-1, 1]) { line(c, 2.5, [s2 * 20, 19], [s2 * 44, 15]); line(c, 2.5, [s2 * 20, 24], [s2 * 45, 25]); line(c, 2.5, [s2 * 20, 29], [s2 * 42, 34]); } }
  if (ex.has(15)) { c.strokeStyle = d; line(c, 2.2, [-23, 35], [-26, 39, -22, 43]); line(c, 2.2, [23, 35], [26, 39, 22, 43]); }
  if (ex.has(2)) { c.strokeStyle = d; for (const q of [-1, 1]) { line(c, 2.2, [q * 40, 0], [q * 47, -4]); line(c, 2.2, [q * 40, 4], [q * 48, 4]); line(c, 2.4, [q * 25, 18], [q * 31, 27, q * 28, 38]); } line(c, 2, [-16, -33], [0, -37, 16, -33]); }

  const ey = kid ? 3 : -2, ex2 = kid ? 23 : 21, lx = Math.max(-3, Math.min(3, look[0])), ly = Math.max(-3, Math.min(3, look[1]));
  for (const q of [-1, 1]) {
    const x = q * ex2; c.strokeStyle = '#2a1a20';
    if (blink || p.eyes === 5 || glad > .3) { line(c, 4, [x - 9, ey + (p.eyes === 5 || glad > .3 ? 3 : 1)], [x, ey + (p.eyes === 5 || glad > .3 ? -7 : 5), x + 9, ey + (p.eyes === 5 || glad > .3 ? 3 : 1)]); continue; }
    if (p.eyes === 4) { c.fillStyle = '#2a1a20'; E(c, x + lx * .4, ey, 5.5, 7); c.fillStyle = '#fff'; E(c, x + 1.5 + lx * .4, ey - 2.5, 2); }
    else {
      const [rx, ry] = [[10, 10.5], [11, 8], [12, 12.5], [11.5, 7.5]][p.eyes % 4];
      c.save(); c.fillStyle = '#fff'; c.beginPath(); c.ellipse(x, ey, rx, ry, p.eyes === 3 ? -q * .22 : 0, 0, 7); c.fill(); c.clip();
      c.fillStyle = IRIS[p.ec % IRIS.length]; E(c, x + lx, ey + ly, 6.8);
      c.fillStyle = '#1a1018'; E(c, x + lx, ey + ly, 3.6);
      c.fillStyle = '#fff'; E(c, x + lx + 2, ey + ly - 2.5, 1.9);
      c.restore();
      c.strokeStyle = '#2a1a20'; c.lineWidth = 2.8; c.beginPath(); c.ellipse(x, ey, rx, ry, p.eyes === 3 ? -q * .22 : 0, 3.3, 6.1); c.stroke();
      if (p.eyes === 2) line(c, 2.4, [x + q * 9, ey - 8], [x + q * 15, ey - 12]);
    }
  }
  c.strokeStyle = p.hc > 6 && p.hc < 9 ? HAIR[7] : shade(hc, -.15);
  const by = ey - 19 - glad * 4;
  for (const q of [-1, 1]) {
    if (p.brow === 0) line(c, 3.4, [q * 11, by + 1], [q * 21, by - 5, q * 31, by + 1]);
    else if (p.brow === 1) line(c, 5.5, [q * 11, by + 1], [q * 21, by - 3, q * 32, by + 2]);
    else if (p.brow === 2) line(c, 4, [q * 12, by], [q * 31, by]);
    else if (p.brow === 3) line(c, 3.2, [q * 10, by - 4], [q * 21, by - 10, q * 32, by - 2]);
  }
  c.strokeStyle = d; c.fillStyle = d;
  if (p.nose === 0) line(c, 4, [-5, 16], [0, 21, 6, 16]);
  else if (p.nose === 1) E(c, 0, 16, 7, 5.5);
  else if (p.nose === 2) line(c, 4, [1, 0], [-9, 17, 4, 18]);
  else if (p.nose === 3) { E(c, 0, 15, 11, 7); c.fillStyle = deep; E(c, -4.5, 17, 2, 1.5); E(c, 4.5, 17, 2, 1.5); }
  else if (p.nose === 4) { E(c, -1, 13, 9, 9); c.fillStyle = shade(s, .25); E(c, -3, 10, 3); }
  else line(c, 4, [-3, 14], [0, 17, 3, 14]);
  if (ex.has(19)) { c.fillStyle = '#f0b890'; c.beginPath(); c.roundRect(-14, 10, 28, 9, 4); c.fill(); c.fillStyle = '#fff8'; c.fillRect(-5, 11, 10, 7); }

  if (p.beard === 5 || p.beard === 2 || p.beard === 3) { c.fillStyle = hc; c.beginPath(); c.moveTo(0, 23); c.bezierCurveTo(14, 18, 26, 26, 33, 31); c.bezierCurveTo(20, 36, 8, 33, 0, 29); c.bezierCurveTo(-8, 33, -20, 36, -33, 31); c.bezierCurveTo(-26, 26, -14, 18, 0, 23); c.fill(); }
  const my = 36, lip = p.skin > 5 ? '#7a2a30' : '#b8434a'; c.strokeStyle = lip;
  if (p.mouth === 0 && glad < .3) line(c, 4, [-15, my - 1], [0, my + 11, 15, my - 1]);
  else if (p.mouth === 1 || glad >= .3) { c.fillStyle = '#7a1f2c'; c.beginPath(); c.moveTo(-18, my - 4); c.quadraticCurveTo(0, my + 26, 18, my - 4); c.quadraticCurveTo(0, my + 1, -18, my - 4); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-14, my - 2); c.quadraticCurveTo(0, my + 7, 14, my - 2); c.quadraticCurveTo(0, my + 1, -14, my - 2); c.fill(); if (ex.has(10)) { c.fillStyle = '#7a1f2c'; c.fillRect(1, my - 1, 6, 5); } }
  else if (p.mouth === 2) line(c, 4, [-10, my + 3], [0, my + 6, 12, my]);
  else if (p.mouth === 3) { c.fillStyle = lip; c.beginPath(); c.moveTo(-15, my + 1); c.quadraticCurveTo(-6, my - 6, 0, my - 2); c.quadraticCurveTo(6, my - 6, 15, my + 1); c.quadraticCurveTo(0, my + 13, -15, my + 1); c.fill(); }
  else if (p.mouth === 4) { c.fillStyle = '#7a1f2c'; E(c, 0, my + 3, 6, 7); }
  else if (p.mouth === 5) { line(c, 4, [-14, my], [0, my + 9, 14, my]); c.fillStyle = '#f07a8a'; c.beginPath(); c.roundRect(1, my + 4, 11, 13, 6); c.fill(); }
  else line(c, 4, [-14, my + 2], [6, my + 10, 16, my - 5]);

  front(c, p, hc);
  glasses(c, p.spec, ex2, ey, w);
  if (ex.has(24)) { c.strokeStyle = '#ffd23f'; c.lineWidth = 3.5; c.fillStyle = '#ffffff33'; c.beginPath(); c.arc(ex2, ey, 16, 0, 7); c.fill(); c.stroke(); line(c, 2, [ex2 + 15, ey + 5], [ex2 + 24, ey + 44]); }
  if (ex.has(23)) { c.strokeStyle = '#3b3fa8'; c.lineWidth = 7; c.beginPath(); c.arc(0, -14, w + 10, Math.PI, 0); c.stroke(); c.fillStyle = '#ff5a7a'; for (const q of [-1, 1]) { c.beginPath(); c.roundRect(q * (w + 10) - 9, -12, 18, 32, 8); c.fill(); } }
  if (ex.has(3)) { c.strokeStyle = '#4ac0e0'; line(c, 5.5, [w - 1, -8], [w + 14, -10, w + 11, 8]); c.fillStyle = '#4ac0e0'; E(c, w + 2, 6, 5); }
  if (ex.has(4) && p.hair !== 18) { c.fillStyle = '#ffd23f'; for (const q of [-1, 1]) E(c, q * (w + 2), 23, 5); }
  if (ex.has(5)) { c.save(); c.translate(-26, -30); c.rotate(-.5); c.fillStyle = '#f0b890'; c.beginPath(); c.roundRect(-14, -5, 28, 10, 5); c.fill(); c.fillStyle = '#fff8'; c.fillRect(-5, -4, 10, 8); c.restore(); }
  if (ex.has(8)) { c.fillStyle = '#ff9ac0'; for (let i = 0; i < 5; i++) E(c, -40 + Math.cos(i * 1.257) * 9, -48 + Math.sin(i * 1.257) * 9, 7); c.fillStyle = '#ffd23f'; E(c, -40, -48, 5); }
  if (ex.has(12)) { c.fillStyle = '#ff5a8a'; c.beginPath(); c.moveTo(32, -52); c.lineTo(14, -66); c.lineTo(14, -38); c.closePath(); c.moveTo(32, -52); c.lineTo(50, -66); c.lineTo(50, -38); c.closePath(); c.fill(); E(c, 32, -52, 6); }
  if (ex.has(13)) { star(c, -34, -44, 10, '#ffd23f'); star(c, 34, -44, 10, '#7ad8ff'); }
  if (ex.has(27)) { c.fillStyle = '#b88aff'; E(c, 34, -54, 11, 8, -.3); E(c, 48, -50, 11, 8, .3); c.fillStyle = '#2a2440'; E(c, 41, -52, 3, 9); }
  if (kid) c.translate(0, -8);
  if (ex.has(11)) { c.fillStyle = CLOTH[(p.tc + 4) % CLOTH.length]; for (const q of [-1, 1]) { c.beginPath(); c.moveTo(0, 82); c.lineTo(q * 24, 70); c.lineTo(q * 24, 95); c.fill(); } E(c, 0, 82, 6); }
  c.restore();
}

// 36 pets! Original 0..11 preserved verbatim + 24 adorable new companions (12..35)!
export const PETS = [
  'cat', 'dog', 'rabbit', 'hamster', 'guinea pig', 'fish', 'bird', 'tortoise', 'horse', 'hen', 'lizard', 'snake',
  'fox', 'owl', 'duck', 'frog', 'hedgehog', 'pony', 'goat', 'sheep', 'pig', 'cow', 'ferret', 'mouse',
  'parrot', 'budgie', 'axolotl', 'gecko', 'koi', 'crab', 'snail', 'butterfly', 'bee', 'bear cub', 'panda', 'koala',
];
export const COAT = ['#f0a050', '#8a5a34', '#4a3428', '#2a2830', '#9a9aa8', '#f4eee4', '#e8c88a', '#c4532a', '#5fae5a', '#4a86e0', '#f5d04a', '#e86a9a', '#fff5dc', '#c8d4e8', '#ffb38a', '#6a8aa8', '#35c2c9', '#b89cff'];

export function pet(c, p, { t = 0, look = [0, 0], glad = 0 } = {}) {
  const a = COAT[p.coat % COAT.length], d = shade(a, -.22), l = shade(a, .55), k = p.pet;
  const blink = (t + (p.id ?? 0)) % 4.2 > 4.05, lx = Math.max(-3, Math.min(3, look[0])), ly = Math.max(-3, Math.min(3, look[1]));
  const B = (...q) => { c.beginPath(); c.moveTo(...q[0]); q.slice(1).forEach((z) => (z.length > 4 ? c.bezierCurveTo(...z) : z.length > 2 ? c.quadraticCurveTo(...z) : c.lineTo(...z))); c.fill(); };
  const eye = (x, y, r = 9) => { c.strokeStyle = '#1c1620'; if (blink || glad > .3) return line(c, 4, [x - r, y + 2], [x, y - 7, x + r, y + 2]); c.fillStyle = '#1c1620'; E(c, x, y, r, r * 1.1); c.fillStyle = '#fff'; E(c, x + 2 + lx * .5, y - 3 + ly * .5, r * .34); };
  const spots = () => { c.save(); c.clip(); c.fillStyle = p.mark === 1 ? l : d; if (p.mark === 1) { E(c, -36, -26, 34, 30, .4); E(c, 44, 34, 24, 20); } else if (p.mark === 2) for (let i = -1; i < 2; i++) { c.beginPath(); c.roundRect(i * 19 - 5, -72, 10, 38 - Math.abs(i) * 8, 5); c.fill(); } c.restore(); };
  c.save(); c.lineCap = c.lineJoin = 'round';
  const tw = Math.sin(t * 2 + (p.id ?? 0)) * .06;

  // Original 0..11
  if (k <= 4) {
    c.fillStyle = a; E(c, 0, 122, 62, 56);
    if (k === 0) for (const s of [-1, 1]) { c.fillStyle = a; B([s * 56, -20], [s * 58, -78], [s * 14, -52]); c.fillStyle = '#f6a8b0'; B([s * 48, -32], [s * 50, -64], [s * 24, -50]); }
    if (k === 2) for (const s of [-1, 1]) { c.save(); c.translate(s * 22, -44); c.rotate(s * .16 + tw * s); c.fillStyle = a; E(c, 0, -34, 17, 48); c.fillStyle = '#f6a8b0'; E(c, 0, -32, 8, 34); c.restore(); }
    if (k === 3) for (const s of [-1, 1]) { c.fillStyle = a; E(c, s * 40, -40, 17); c.fillStyle = '#f6a8b0'; E(c, s * 40, -39, 9); }
    if (k === 4) for (const s of [-1, 1]) { c.fillStyle = d; E(c, s * 50, -24, 20, 14, s * .7); }
    c.fillStyle = a; c.beginPath(); c.ellipse(0, 6, k === 4 ? 60 : 58, k === 2 ? 52 : 54, 0, 0, 7); c.fill();
    if (p.mark) spots();
    c.fillStyle = k === 1 ? l : shade(a, .65);
    if (k === 3) { E(c, -30, 26, 24, 20); E(c, 30, 26, 24, 20); } else E(c, 0, 30, k === 1 ? 28 : 24, k === 1 ? 23 : 17);
    if (k === 1) for (const s of [-1, 1]) { c.save(); c.translate(s * 50, -28); c.rotate(s * (-.24 + tw)); c.fillStyle = d; E(c, 0, 30, 17, 38); c.restore(); }
    eye(-23, -2); eye(23, -2);
    c.fillStyle = k === 1 ? '#1c1620' : '#e0707e';
    k === 1 ? E(c, 0, 19, 11, 8) : B([-7, 17], [7, 17], [0, 25]);
    c.strokeStyle = '#3a2430'; line(c, 3, [0, 24], [0, 30]); line(c, 3, [-13, 32], [-6, 40, 0, 31]); line(c, 3, [0, 31], [6, 40, 13, 32]);
    if (glad > .1 && k === 1) { c.fillStyle = '#f07a8a'; c.beginPath(); c.roundRect(-7, 35, 14, 20, 7); c.fill(); }
    if (k !== 1) { c.strokeStyle = '#ffffffb0'; for (const s of [-1, 1]) for (const q of [-4, 4]) line(c, 2, [s * 22, 28 + q * .5], [s * 56, 26 + q * 2]); }
    if (k === 2 || k === 3) { c.fillStyle = '#fff'; c.fillRect(-5, 37, 10, 9); }
  } else if (k === 5 || k === 28) { // fish / koi
    c.translate(0, Math.sin(t * 2) * 5); c.fillStyle = d; B([44, 0], [98, -46], [84, 0, 98, 46]); B([-10, -34], [8, -74, 34, -28]);
    c.fillStyle = k === 28 ? '#fff6ee' : a; c.beginPath(); c.ellipse(-6, 4, 66, 46, 0, 0, 7); c.fill();
    if (k === 28) { c.fillStyle = '#e84a2e'; E(c, -20, -10, 22, 16); E(c, 24, 12, 18, 14); } else if (p.mark) spots();
    c.fillStyle = d; E(c, 12, 12, 17, 12, .6 + tw * 3); eye(-36, -6); c.strokeStyle = '#7a2a30'; line(c, 4, [-58, 18], [-48, 25, -38, 18]);
    c.strokeStyle = '#ffffffaa'; for (let i = 0; i < 3; i++) { c.lineWidth = 3; c.beginPath(); c.arc(-74 - i * 7, -20 - (t * 24 + i * 24) % 70, 4 + i, 0, 7); c.stroke(); }
  } else if (k === 6 || k === 9 || k === 14 || k === 24 || k === 25) { // bird, hen, duck, parrot, budgie
    c.fillStyle = a; E(c, 0, 84, 62, 72);
    if (k === 9) { c.fillStyle = '#e4342e'; E(c, -14, -54, 13, 17); E(c, 4, -60, 13, 19); E(c, 22, -52, 12, 15); }
    else if (k === 24) { c.fillStyle = '#ffd23f'; B([-8, -46], [-18, -88], [6, -54]); c.fillStyle = '#e2332b'; B([4, -46], [10, -90], [22, -48]); }
    else if (k !== 14) { c.fillStyle = d; B([-6, -44], [-20, -84], [6, -52]); B([4, -46], [6, -88], [18, -48]); }
    c.fillStyle = a; c.beginPath(); c.arc(0, -4, 50, 0, 7); c.fill(); if (p.mark) spots();
    c.fillStyle = l; E(c, 0, 92, 38, 46); eye(-20, -8, 8); eye(20, -8, 8);
    c.fillStyle = '#f0a52e';
    if (k === 14) { E(c, 0, 16, 22, 11); } else B([-13, 8], [13, 8], [0, k === 24 ? 34 : 28]);
    if (k === 9) { c.fillStyle = '#e4342e'; E(c, -6, 36, 7, 12); E(c, 7, 36, 7, 12); }
    c.fillStyle = d; for (const s of [-1, 1]) E(c, s * 54, 80, 15, 40, s * (.2 + tw));
  } else if (k === 7) {
    const o = Math.sin(t * .8) * 6; c.fillStyle = a; c.beginPath(); c.roundRect(-44 + o * .3, 10, 50, 66, 24); c.fill(); c.beginPath(); c.arc(-26 + o, -6, 36, 0, 7); c.fill(); eye(-38 + o, -12, 7); eye(-14 + o, -12, 7); c.strokeStyle = '#3a2430'; line(c, 3.5, [-38 + o, 8], [-26 + o, 16, -14 + o, 8]); c.fillStyle = d; c.beginPath(); c.moveTo(-60, 116); c.bezierCurveTo(-50, 10, 96, 10, 100, 116); c.fill();
  } else if (k === 8 || k === 17) { // horse / pony
    c.fillStyle = d; for (let i = 0; i < 6; i++) E(c, 32 + i * 7, -52 + i * 26, 20, 18); c.fillStyle = a; B([-4, -50], [60, -40, 74, 130], [0, 130], [4, 60, -18, 40]); for (const s of [-1, 1]) B([s * 16 + 4, -44], [s * 24 + 4, -80 + tw * 60], [s * 34 + 4, -36]); c.beginPath(); c.roundRect(-34, -52, 68, k === 17 ? 90 : 104, 34); c.fill(); if (p.mark || k === 17) { c.fillStyle = '#fff8ee'; B([-8, -44], [0, -60, 8, -44], [6, 20], [-6, 20]); } c.fillStyle = l; E(c, 0, 40, 36, 27); eye(-24, -12, 7); eye(24, -12, 7); c.fillStyle = '#3a2430'; E(c, -13, 38, 4, 6); E(c, 13, 38, 4, 6); c.strokeStyle = '#3a2430'; line(c, 3.5, [-16, 54], [0, 63, 16, 54]);
  } else if (k === 10 || k === 27) { // lizard / gecko
    c.fillStyle = a; B([-30, 40], [-70, 130, 70, 150, 90, 90], [60, 110, 40, 90, 30, 30]); c.beginPath(); c.moveTo(-66, 20); c.bezierCurveTo(-70, -50, 40, -76, 60, -8); c.bezierCurveTo(66, 40, -40, 54, -66, 20); c.fill(); if (p.mark) spots(); eye(-22, -14, k === 27 ? 12 : 9); c.strokeStyle = '#3a2430'; line(c, 3.5, [-62, 20], [-20, 32, 20, 16]);
  } else if (k === 11) {
    c.strokeStyle = a; c.lineWidth = 34; c.beginPath(); c.moveTo(62, 108); c.bezierCurveTo(-90, 130, -84, 60, 0, 66); c.bezierCurveTo(80, 70, 70, 10, 10, 6); c.stroke(); if (p.mark) { c.strokeStyle = l; c.lineWidth = 12; c.setLineDash([2, 26]); c.stroke(); c.setLineDash([]); } c.fillStyle = a; E(c, -8, -18, 44, 34); eye(-24, -24, 8); eye(12, -24, 8); c.strokeStyle = '#3a2430'; line(c, 3.5, [-22, 0], [-6, 8, 10, 0]);
  } else if (k === 12) { // fox
    c.fillStyle = a; E(c, 0, 118, 56, 52); for (const s of [-1, 1]) { c.fillStyle = a; B([s * 54, -18], [s * 62, -82], [s * 14, -52]); c.fillStyle = '#fff'; B([s * 46, -28], [s * 52, -66], [s * 24, -48]); }
    c.fillStyle = a; B([-60, -10], [0, -64, 60, -10], [32, 46, 0, 54], [-32, 46, -60, -10]); c.fillStyle = '#fff'; B([-56, 4], [-22, 20, 0, 52], [-44, 36, -56, 4]); B([56, 4], [22, 20, 0, 52], [44, 36, 56, 4]);
    eye(-22, -4); eye(22, -4); c.fillStyle = '#1c1620'; E(c, 0, 36, 9, 7);
  } else if (k === 13) { // owl
    c.fillStyle = a; E(c, 0, 38, 62, 76); for (const s of [-1, 1]) B([s * 48, -24], [s * 56, -72], [s * 16, -46]);
    c.fillStyle = l; E(c, 0, 58, 38, 44); c.fillStyle = '#ffd23f'; E(c, -24, -10, 22); E(c, 24, -10, 22); eye(-24, -10, 10); eye(24, -10, 10); c.fillStyle = '#f0a02e'; B([-10, 8], [10, 8], [0, 26]);
  } else if (k === 15) { // frog
    c.fillStyle = a; E(c, 0, 96, 58, 52); E(c, -30, -34, 22); E(c, 30, -34, 22); E(c, 0, 8, 62, 44); c.fillStyle = '#fff'; E(c, -30, -34, 14); E(c, 30, -34, 14); eye(-30, -34, 7); eye(30, -34, 7); c.fillStyle = '#ff8fa8'; E(c, -38, 12, 9, 6); E(c, 38, 12, 9, 6); c.strokeStyle = '#1c1620'; line(c, 4, [-26, 22], [0, 38, 26, 22]);
  } else if (k === 16) { // hedgehog
    c.fillStyle = d; for (let i = 0; i < 12; i++) { const ang = Math.PI + i * .28; E(c, Math.cos(ang) * 58, Math.sin(ang) * 56 + 10, 18, 14, ang); }
    c.fillStyle = l; E(c, 0, 22, 50, 44); eye(-20, 4, 8); eye(20, 4, 8); c.fillStyle = '#1c1620'; E(c, 0, 26, 9, 7); c.strokeStyle = '#3a2430'; line(c, 3, [-12, 38], [0, 46, 12, 38]);
  } else if (k === 18 || k === 19 || k === 20 || k === 21) { // goat, sheep, pig, cow
    c.fillStyle = a; E(c, 0, 118, 60, 54);
    if (k === 19) { c.fillStyle = '#fffdf6'; for (let i = 0; i < 10; i++) { const ang = i * .628; E(c, Math.cos(ang) * 44, Math.sin(ang) * 40 - 6, 22); } c.fillStyle = '#3a3448'; E(c, 0, 10, 40, 42); }
    else {
      if (k === 18 || k === 21) { c.fillStyle = '#e8d8b0'; for (const s of [-1, 1]) B([s * 26, -42], [s * 42, -82], [s * 12, -52]); }
      for (const s of [-1, 1]) { c.fillStyle = a; E(c, s * 52, -20, 18, 12, s * .4); }
      c.fillStyle = a; E(c, 0, 6, 56, 52); if (k === 21 && p.mark) spots();
      c.fillStyle = k === 20 ? '#ff9ab8' : l; E(c, 0, 28, 30, 21);
    }
    eye(-22, -6, 8); eye(22, -6, 8);
    if (k === 20) { c.fillStyle = '#a83458'; E(c, -9, 26, 5, 7); E(c, 9, 26, 5, 7); }
    else if (k === 18) { c.fillStyle = d; B([-14, 48], [14, 48], [0, 76]); }
    else { c.fillStyle = '#1c1620'; E(c, -10, 24, 4); E(c, 10, 24, 4); }
  } else if (k === 22 || k === 23) { // ferret / mouse
    c.fillStyle = a; E(c, 0, 116, 52, 54); for (const s of [-1, 1]) { c.fillStyle = a; E(c, s * (k === 23 ? 46 : 38), -36, k === 23 ? 24 : 15); c.fillStyle = '#ffb3c4'; E(c, s * (k === 23 ? 46 : 38), -36, k === 23 ? 15 : 8); }
    c.fillStyle = a; E(c, 0, 8, 52, 46); if (k === 22) { c.fillStyle = d; c.beginPath(); c.roundRect(-42, -16, 84, 24, 12); c.fill(); }
    eye(-20, -4, 7); eye(20, -4, 7); c.fillStyle = '#ff7a9a'; E(c, 0, 22, 8, 6);
  } else if (k === 26) { // axolotl
    c.fillStyle = '#ff6b9d'; for (const s of [-1, 1]) for (const dy of [-22, 0, 22]) E(c, s * 64, dy, 18, 7, s * dy * .01);
    c.fillStyle = '#ffc4dc'; E(c, 0, 6, 54, 46); eye(-22, -4, 7); eye(22, -4, 7); c.strokeStyle = '#3a2430'; line(c, 3.5, [-18, 20], [0, 30, 18, 20]);
  } else if (k === 29) { // crab
    c.fillStyle = '#e84a3c'; for (const s of [-1, 1]) { E(c, s * 58, -32, 20, 16, s * .4); line(c, 8, [s * 42, 34], [s * 68, 54]); }
    E(c, 0, 12, 58, 42); eye(-20, -24, 9); eye(20, -24, 9); c.strokeStyle = '#2a1a20'; line(c, 4, [-22, 22], [0, 34, 22, 22]);
  } else if (k === 30) { // snail
    c.fillStyle = d; E(c, 16, 20, 48, 46); c.strokeStyle = l; c.lineWidth = 6; c.beginPath(); c.arc(16, 20, 26, 0, 5.2); c.stroke();
    c.fillStyle = a; E(c, -22, 46, 54, 22); line(c, 6, [-50, 30], [-60, -14]); line(c, 6, [-32, 30], [-36, -14]); eye(-60, -18, 9); eye(-36, -18, 9);
  } else if (k === 31 || k === 32) { // butterfly / bee
    const f = Math.sin(t * 10) * 6;
    if (k === 31) { c.fillStyle = a; E(c, -44, -12 + f, 36, 28, -.3); E(c, 44, -12 + f, 36, 28, .3); c.fillStyle = l; E(c, -34, 28, 24, 22); E(c, 34, 28, 24, 22); c.fillStyle = '#2a2440'; E(c, 0, 12, 12, 48); eye(-6, -24, 5); eye(6, -24, 5); }
    else { c.fillStyle = '#dff6ff'; E(c, -24, -44 + f, 24, 30, -.3); E(c, 24, -44 + f, 24, 30, .3); c.fillStyle = '#ffd23a'; E(c, 0, 12, 54, 44); c.strokeStyle = '#23253a'; c.lineWidth = 10; line(c, 10, [-20, -26], [-20, 50]); line(c, 10, [14, -26], [14, 50]); eye(-22, 4, 8); eye(22, 4, 8); }
  } else { // 33 bear cub, 34 panda, 35 koala
    const mainCol = k === 34 ? '#ffffff' : k === 35 ? '#9aa6bc' : a;
    const earCol = k === 34 ? '#23253a' : d;
    c.fillStyle = mainCol; E(c, 0, 118, 60, 54);
    for (const s of [-1, 1]) { c.fillStyle = earCol; E(c, s * 46, -40, k === 35 ? 24 : 18); c.fillStyle = k === 35 ? '#e8eef8' : l; E(c, s * 46, -40, 11); }
    c.fillStyle = mainCol; E(c, 0, 6, 58, 52);
    if (k === 34) { c.fillStyle = '#23253a'; E(c, -23, -2, 16, 19, -.25); E(c, 23, -2, 16, 19, .25); }
    eye(-23, -2, 8); eye(23, -2, 8);
    c.fillStyle = k === 35 ? '#3a3a52' : '#23253a'; E(c, 0, 18, k === 35 ? 12 : 10, k === 35 ? 16 : 8);
    c.strokeStyle = '#3a2430'; line(c, 3, [-14, 34], [0, 42, 14, 34]);
  }

  if (k < 5 || k === 8 || k === 12 || k === 17 || k === 22) {
    c.fillStyle = CLOTH[p.tc % CLOTH.length];
    if (k !== 8 && k !== 17) { c.beginPath(); c.roundRect(-34, 60, 68, 13, 6); c.fill(); c.fillStyle = '#ffd23f'; E(c, 0, 76, 8); }
  }
  c.restore();
}

export const face = (c, p, o) => (p.k === 'pet' ? pet(c, p, o) : person(c, p, o));
export const R = (n) => Math.floor(Math.random() * n);
export const anybody = (o = {}) => {
  const skin = R(SKIN.length), age = o.age ?? 1;
  return {
    k: 'person', age, skin, shape: R(5),
    hair: age === 0 && Math.random() < .25 ? 16 : [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 17, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33][R(27)],
    hc: age === 2 ? 7 + R(2) : skin > 5 ? R(3) : R(7),
    hatc: R(CLOTH.length), eyes: R(5), ec: skin > 4 ? R(2) : R(IRIS.length), brow: R(4), nose: R(6),
    mouth: age ? R(4) : [0, 0, 1, 1, 5][R(5)], beard: 0, spec: Math.random() < .28 ? 1 + R(COUNT.spec - 1) : 0,
    ex: age === 2 ? [2] : [], top: R(6), tc: R(CLOTH.length), ...o,
  };
};
export const anypet = (o = {}) => ({ k: 'pet', pet: R(PETS.length), coat: R(COAT.length), mark: R(3), tc: R(CLOTH.length), ...o });
