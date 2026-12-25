// Fish that look like themselves, and quiet places to meet them.
export const INK = '#22304a', oval = (c, x, y, a, b, f, r = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), r, 0, 7); c.fill(); }, box = (c, x, y, w, h, r, f) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); }, poly = (c, f, ...p) => { c.fillStyle = f; c.beginPath(); for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.closePath(); c.fill(); }, stroke = (c, col, w, f) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.beginPath(); f(); c.stroke(); };
const dark = '#0f3a4c';

// Faces right, centred on 0,0, len long. shade: only the shape of somebody you have not met.
export function fish(c, F, len, t = 0, { shade = false, happy = false } = {}) {
  const q = F.look, col = shade ? [dark, dark, dark] : q.c, fin = shade ? dark : q.fin, L = 100, H = q.h * L, w = Math.sin(t * 5) * 1;
  c.save(); c.scale(len / L, len / L); if (shade) c.globalAlpha *= .55;
  if (q.s === 'eel') return eel(c, q, col, fin, H, t, shade);
  if (q.s === 'flat') return flat(c, q, col, fin, t, shade);
  if (q.s === 'ray') return ray(c, q, col, t, shade);
  if (q.s === 'sun') return sun(c, q, col, fin, t, shade);
  if (q.s === 'seahorse') return seahorse(c, q, col, fin, t, shade, happy);
  if (q.s === 'puffer') return puffer(c, q, col, fin, t, shade, happy);
  if (q.s === 'flying') return flying(c, q, col, fin, t, shade, happy);
  if (q.s === 'sword') return sword(c, q, col, fin, t, shade, happy);
  if (q.s === 'shark') return shark(c, q, col, fin, t, shade, happy);
  if (q.s === 'angler') return angler(c, q, col, fin, t, shade, happy);
  if (q.s === 'pipe') return pipe(c, q, col, fin, t, shade, happy);
  if (q.s === 'paddle') return paddle(c, q, col, fin, t, shade, happy);

  const up = q.up ? -3 : 0, sn = (q.snout ?? 0) * 9, by = H / 2, tail = -32, fat = q.s === 'cat' || q.s === 'bull' ? 1.250 : 1;
  // tail
  c.save(); c.translate(tail, 0); c.transform(.75 + w * .2, 0, 0, 1, 0, 0); c.fillStyle = fin; c.beginPath();
  const T = Math.max(12, H * .42);
  if (q.tail === 'round') c.ellipse(-9, 0, 12, T * .8, 0, 0, 7);
  else if (q.tail === 'square') { c.moveTo(6, -3); c.lineTo(-17, -T); c.quadraticCurveTo(-13, 0, -17, T); c.lineTo(6, 3); }
  else if (q.tail === 'shark') { c.moveTo(8, -3); c.quadraticCurveTo(-8, -6, -22, -T * 1.500); c.quadraticCurveTo(-10, 0, -12, T * .8); c.lineTo(8, 3); }
  else if (q.tail === 'crescent') { c.moveTo(6, -2); c.quadraticCurveTo(-6, -8, -22, -T * 1.25); c.quadraticCurveTo(-11, 0, -22, T * 1.25); c.quadraticCurveTo(-6, 8, 6, 2); }
  else if (q.tail === 'fan') { c.moveTo(6, -4); c.quadraticCurveTo(-6, -T * 1.2, -23, -T * 1.05); c.quadraticCurveTo(-16, 0, -23, T * 1.05); c.quadraticCurveTo(-6, T * 1.2, 6, 4); }
  else if (q.tail === 'point') { c.moveTo(8, -by * .55); c.quadraticCurveTo(-10, -by * .35, -26, 0); c.quadraticCurveTo(-10, by * .35, 8, by * .55); }
  else { c.moveTo(6, -3); c.quadraticCurveTo(-8, -5, -19, -T * 1.050); c.quadraticCurveTo(q.tail === 'fork' ? -2 : -7, 0, -19, T * 1.050); c.quadraticCurveTo(-8, 5, 6, 3); }
  c.fill(); c.restore();

  // fins along the back and below
  c.fillStyle = fin; const B = q.back ?? 'soft'; c.beginPath();
  if (B === 'spiky') { c.moveTo(22, -by * .8); for (let i = 0; i < 7; i++) { const x = 20 - i * 5; c.lineTo(x, -by - 13 + i * 1.200); c.lineTo(x - 3, -by - 5 + i * .8); } c.lineTo(-16, -by * .6); c.moveTo(-14, -by * .5); c.quadraticCurveTo(-18, -by - 6, -27, -by * .5); }
  else if (B === 'three') for (const x of [16, 6, -4]) { c.moveTo(x + 2, -by * .85); c.lineTo(x - 3, -by - 9); c.lineTo(x - 4, -by * .85); }
  else if (B === 'sail') { c.moveTo(20, -by * .8); c.quadraticCurveTo(16, -by - 26, -16, -by - 24); c.quadraticCurveTo(-10, -by - 6, -14, -by * .6); }
  else if (B === 'long') { c.moveTo(18, -by * .85); c.quadraticCurveTo(12, -by - 13, 0, -by - 8); c.quadraticCurveTo(-16, -by - 6, -28, -by * .4); }
  else if (B === 'far') { c.moveTo(-14, -by * .7); c.quadraticCurveTo(-20, -by - 13, -30, -by * .5 - 4); c.lineTo(-28, -by * .3); }
  else if (B === 'mid') { c.moveTo(10, -by * .9); c.lineTo(3, -by - 12); c.quadraticCurveTo(-7, -by - 7, -9, -by * .8); c.moveTo(-23, -by * .5); c.quadraticCurveTo(-29, -by * .5 - 8, -29, -by * .4); }
  else if (B === 'plume') { c.moveTo(20, -by * .8); for (let i = 0; i < 6; i++) { c.lineTo(17 - i * 7, -by - 26 + i * 2); c.lineTo(13 - i * 7, -by - 4); } }
  else if (B === 'double') { c.moveTo(16, -by * .85); c.quadraticCurveTo(10, -by - 13, 2, -by - 8); c.lineTo(0, -by * .85); c.moveTo(-3, -by * .8); c.quadraticCurveTo(-11, -by - 12, -22, -by * .6 - 4); c.lineTo(-23, -by * .5); }
  else if (B === 'finlets') { c.moveTo(12, -by * .88); c.lineTo(5, -by - 12); c.lineTo(-2, -by * .82); for (let i = 0; i < 4; i++) { const x = -8 - i * 6; c.moveTo(x, -by * .65 + i * .7); c.lineTo(x - 2, -by * .65 - 5 + i * .7); c.lineTo(x - 4, -by * .6 + i * .7); } }
  else if (B === 'tall') { c.moveTo(14, -by * .85); c.quadraticCurveTo(4, -by - 22, -14, -by - 14); c.quadraticCurveTo(-18, -by - 4, -22, -by * .55); }
  else { c.moveTo(9, -by * .9); c.quadraticCurveTo(0, -by - 17, -9, -by - 9); c.lineTo(-11, -by * .8); }
  c.fill();

  c.beginPath(); c.moveTo(-10, by * .7); c.quadraticCurveTo(-16, by + 10, -24, by * .8 + 3); c.lineTo(-24, by * .4); c.moveTo(12, by * .85); c.quadraticCurveTo(5, by + 11, 0, by + 6); c.lineTo(2, by * .8); c.fill();
  if (q.edge && !shade) stroke(c, q.edge, 1.800, () => { c.moveTo(12, by * .95); c.quadraticCurveTo(6, by + 10, 0, by + 6); });

  const body = () => { c.beginPath(); c.moveTo(48 + sn, up); if (sn) c.quadraticCurveTo(36, -by * .5, 24, -by * .86); else c.quadraticCurveTo(42, -by * .8, 22, -by * .96 * fat); c.bezierCurveTo(6, -by * 1.060, -16, -by * .78, tail - 3, -by * .2 - 2); c.lineTo(tail - 3, by * .2 + 2); c.bezierCurveTo(-16, by * .74, 6, by * 1.080, 22, by * .9); if (sn) c.quadraticCurveTo(38, by * .5, 48 + sn, 2 + up); else c.quadraticCurveTo(42, by * .7, 48, up + 2); c.closePath(); };
  if (q.s === 'gurnard') { c.fillStyle = fin; c.save(); c.translate(20, by * .7); c.rotate(.5 + Math.sin(t * 3) * .15); oval(c, -13, 6, 18, 8, shade ? dark : '#7a9ae0'); c.restore(); }
  body();
  if (shade) { c.fillStyle = dark; c.fill(); }
  else {
    const G = c.createLinearGradient(0, -by, 0, by); G.addColorStop(.08, col[0]); G.addColorStop(.46, col[1]); G.addColorStop(.92, col[2]); c.fillStyle = G; c.fill();
    c.save(); c.clip(); marks(c, q, by);
    c.fillStyle = '#ffffff30'; c.beginPath(); c.ellipse(8, -by * .55, 34, by * .16, -.05, 0, 7); c.fill();
    stroke(c, INK + '30', 2, () => { c.arc(20, 0, by * .82, -.95 + 2.300, 4.900); });
    c.restore();
  }
  if (q.s === 'gurnard') for (let i = 0; i < 3; i++) stroke(c, fin, 2, () => { c.moveTo(24 - i * 4, by * .8); c.quadraticCurveTo(30 - i * 5, by + 9, 24 - i * 6 + Math.sin(t * 4 + i) * 2, by + 14); });
  c.save(); c.translate(17, by * .25); c.rotate(.5 + Math.sin(t * 6) * .3); oval(c, -8, 2, 9, 4.500, fin); c.restore();
  const n = q.w ?? 0;
  for (let i = 0; i < n; i++) stroke(c, shade ? dark : q.c[0], 1.500, () => { const x = 45 + sn - i * 4, l = q.s === 'cat' && i > 1 ? 26 : 9; c.moveTo(x, 3 + up); c.quadraticCurveTo(x + (q.s === 'cat' && i > 1 ? 12 : 2), 6 + l * .5, x - 3 + Math.sin(t * 3 + i) * 3, 5 + l); });
  if (q.brows && !shade) {
    for (const dx of [-2, 2]) stroke(c, '#e87a44', 1.8, () => { c.moveTo(34 + dx, -by * .6); c.quadraticCurveTo(36 + dx, -by - 8, 32 + dx * 2, -by - 10); });
  }
  if (!shade) face(c, 34 + sn * .15, -by * .22 + up * .3, clamp(H * .11, 3.200, 5), q.eye, happy, 46 + sn, up + 2, sn > 12);
  c.restore();
}

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const face = (c, x, y, r, iris, happy, mx, my, long) => {
  if (happy) stroke(c, INK, 2, () => c.arc(x, y + 1, r * .9, 3.400, 6.020));
  else { oval(c, x, y, r + 1.200, r + 1.200, '#fff'); if (iris) oval(c, x, y, r + .4, r + .4, iris); oval(c, x + .6, y, r * .7, r * .75, INK); oval(c, x + r * .5, y - r * .4, r * .3, r * .3, '#fff'); }
  stroke(c, INK + 'b0', 1.700, () => { c.moveTo(mx - 1, my); c.quadraticCurveTo(mx - (long ? 12 : 5), my + 3.500, mx - (long ? 18 : 9), my + 1); });
};

function marks(c, q, by) {
  const f = q.pc ?? '#ffffff50'; c.fillStyle = f;
  if (q.p === 'bars') for (let i = 0; i < 6; i++) { const x = 22 - i * 9.500; poly(c, f, x - 3, -by, x + 3, -by, x + 1, by * .5, x - .5, by * .5); }
  else if (q.p === 'scales') { stroke(c, INK + '26', 1, () => { for (let y = -4; y < 5; y++) for (let x = -5; x < 4; x++) { const X = x * 7 + (y & 1) * 3.500, Y = y * by / 4.500; c.moveTo(X, Y - 2.600); c.arc(X - 1, Y, 3, -1.200, 1.200); } }); }
  else if (q.p === 'spots' || q.p === 'dots') for (let i = 0; i < 26; i++) { const x = 24 - (i * 7.300) % 54, y = -by * .8 + ((i * i * 3.700) % (by * 1.200)); oval(c, x, y, q.p === 'dots' ? 1.100 : 2.100, q.p === 'dots' ? 1.100 : 2.100, i % 4 === 3 && q.pc2 ? q.pc2 : f); }
  else if (q.p === 'dabs') for (let i = 0; i < 26; i++) oval(c, 26 - (i * 9.100) % 58, -by * .7 + ((i * 3.900) % (by * 1.300)), 3.200, 1.300, f, .1);
  else if (q.p === 'line') c.fillRect(-34, -1.500, 66, 3);
  else if (q.p === 'rainbow') { c.fillStyle = '#ff7a9ac0'; c.beginPath(); c.ellipse(0, 1, 38, by * .26, 0, 0, 7); c.fill(); for (let i = 0; i < 24; i++) oval(c, 24 - (i * 7.700) % 54, -by * .85 + (i * 2.300) % (by * .8), 1.300, 1.300, f); }
  else if (q.p === 'waves') for (let i = 0; i < 12; i++) stroke(c, f, 2, () => { const x = 22 - i * 4.700; c.moveTo(x, -by); c.quadraticCurveTo(x + 3, -by * .6, x - 1, -by * .3); c.quadraticCurveTo(x - 3, -by * .1, x, 0); });
  else if (q.p === 'blotch') { c.globalAlpha *= .55; for (let i = 0; i < 9; i++) oval(c, 26 - i * 7, -by * .4 + (i * 5.300) % by, 4.500, 3, f, i); }
  else if (q.p === 'plates') for (let i = 0; i < 9; i++) { poly(c, f, 24 - i * 6.500, -by * .8 + i * .5, 28 - i * 6.500, -by * .45, 21 - i * 6.500, -by * .45); poly(c, f, 24 - i * 6.500, by * .05, 27 - i * 6.500, by * .22, 21 - i * 6.500, by * .22); }
  else if (q.p === 'lumps') for (let j = 0; j < 3; j++) for (let i = 0; i < 8; i++) oval(c, 26 - i * 7.500, -by * .55 + j * by * .5, 2, 1.700, f);
  else if (q.p === 'eye') { oval(c, -2, -1, 9, 9, '#f4ecc0'); oval(c, -2, -1, 7, 7, f); }
  else if (q.p === 'cheeks') {
    for (let i = 0; i < 5; i++) { const x = 14 - i * 9; poly(c, (q.pc2 ?? f) + '60', x - 2, -by, x + 2, -by, x + 1, by * .55, x - 1, by * .55); }
    oval(c, 22, 0, 5.5, 4.5, f);
    stroke(c, q.pc2 ?? '#70d0e0', 1.6, () => { c.moveTo(28, 3); c.quadraticCurveTo(34, 0, 40, 4); c.moveTo(27, 7); c.quadraticCurveTo(33, 5, 39, 8); });
  }
  else if (q.p === 'saddle') {
    for (let i = 0; i < 5; i++) oval(c, 18 - i * 11, -by * .68, 5.5, by * .55, f);
  }
  else if (q.p === 'rings') {
    for (let i = 0; i < 5; i++) { const x = 6 - i * 9.5, y = by * .22; oval(c, x, y, 4.2, 4.2, '#ffffffcc'); oval(c, x, y, 2.8, 2.8, f); }
  }
  else if (q.p === 'tailspot') {
    oval(c, -25, 0, 4.5, 4.5, '#f6ecc8'); oval(c, -25, 0, 3.2, 3.2, f);
    oval(c, 14, -by * .1, 3.6, 3.6, f);
  }
  else if (q.p === 'marbled') {
    for (let i = 0; i < 10; i++) stroke(c, f, 1.8, () => { const x = 22 - i * 5.2; c.moveTo(x, -by * .85); c.bezierCurveTo(x + 3, -by * .5, x - 3, -by * .3, x + 1, -by * .1); });
    if (q.pc2) for (let i = 0; i < 12; i++) oval(c, 18 - (i * 8.3) % 44, -by * .15 + (i * 3.7) % (by * .7), 1.8, 1.8, q.pc2);
  }
  else if (q.p === 'stripe2') {
    c.fillStyle = f; c.fillRect(-36, -by * .5, 84, by * .3);
    if (q.pc2) { c.fillStyle = q.pc2; c.fillRect(-36, by * .05, 84, by * .28); }
  }
  else if (q.p === 'slash') {
    for (let i = 0; i < 20; i++) oval(c, 22 - (i * 7.1) % 52, -by * .82 + ((i * i * 3.1) % (by * 1.1)), 1.6, 1.6, q.pc2 ?? '#222');
    stroke(c, f, 3.2, () => { c.moveTo(31, by * .52); c.lineTo(42, by * .32); });
  }
  else if (q.p === 'glass') {
    stroke(c, f, 1.6, () => { c.moveTo(22, 0); c.lineTo(-30, 0); for (let i = 0; i < 9; i++) { const x = 16 - i * 5; c.moveTo(x, -by * .45); c.lineTo(x - 2, by * .45); } });
  }
  else if (q.p === 'koi') {
    oval(c, 18, -by * .3, 12, by * .55, f, .2);
    oval(c, -6, -by * .2, 13, by * .6, f, -.2);
    oval(c, -22, by * .1, 8, by * .45, f, .1);
    if (q.pc2) { oval(c, 5, -by * .5, 5, 4, q.pc2); oval(c, -15, by * .25, 4.5, 3.5, q.pc2); }
  }
}

function eel(c, q, col, fin, H, t, shade) {
  const P = []; for (let i = 0; i <= 14; i++) { const k = i / 14; P.push([48 - k * 100, Math.sin(k * 7 - t * 4) * (2 + k * 8)]); }
  const run = (w0, f, dy) => { for (let i = 0; i < 14; i++) { const k = i / 14, w = w0 * (k < .12 ? .75 + k * 2 : 1 - k * .72); stroke(c, f, w, () => { c.moveTo(P[i][0], P[i][1] + dy); c.lineTo(P[i + 1][0], P[i + 1][1] + dy); }); } };
  run(H * 1.500, fin, -H * .16); run(H * 1.200, col[0], 0);
  if (!shade) {
    run(H * .5, col[2], H * .3); run(H * .4, col[1], 0);
    if (q.gills) for (let i = 0; i < q.gills; i++) oval(c, 36 - i * 3.4, P[1][1] + 1, 1.1, 1.5, INK);
    else { c.save(); c.translate(P[1][0], P[1][1]); c.rotate(.4 + Math.sin(t * 5) * .2); oval(c, -8, 3, 5, 2.600, fin); c.restore(); }
    face(c, 44, P[0][1] - 1.500, 2.200, '', false, 53, P[0][1] + 1.500);
  }
  c.restore();
}

function flat(c, q, col, fin, t, shade) {
  const w = Math.sin(t * 5) * .05; c.scale(1, .62); c.save(); c.transform(1, 0, w, 1, 0, 0);
  const ry = Math.max(22, (q.h ?? .6) * 52);
  oval(c, 4, 0, 42, ry, fin); poly(c, fin, -34, 0, -50, -16, -47, 0, -50, 16); oval(c, 6, 0, 37, ry * .76, col[1]);
  if (!shade) {
    oval(c, 6, -7, 32, ry * .44, col[2] + '60');
    for (let i = 0; i < 12; i++) oval(c, 24 - (i * 11) % 48, -14 + (i * 7) % 30, 2.800, 3.400, q.pc);
    stroke(c, q.c[0], 1.500, () => { c.moveTo(-30, 0); c.lineTo(24, 0); });
    for (const y of [-9, 4]) { oval(c, 33, y, 5, 6.500, col[2]); oval(c, 34, y, 3.600, 5, '#fff'); oval(c, 35, y, 2.200, 3.300, INK); }
    stroke(c, INK, 1.800, () => { c.moveTo(43, 2); c.quadraticCurveTo(40, 8, 37, 8); });
  }
  c.restore(); c.restore();
}

function ray(c, q, col, t, shade) {
  const w = Math.sin(t * 3.500) * 5; c.scale(1, .6);
  stroke(c, col[0], 5, () => { c.moveTo(-18, 0); c.quadraticCurveTo(-38, w * .6, -58, -w * .8); });
  c.fillStyle = col[1]; c.beginPath(); c.moveTo(48, 0); c.quadraticCurveTo(34, -16, 10, -46 - w); c.quadraticCurveTo(-8, -28, -24, 0); c.quadraticCurveTo(-8, 28, 10, 46 + w); c.quadraticCurveTo(34, 16, 48, 0); c.fill();
  if (!shade) {
    oval(c, 10, 0, 24, 17, col[2] + '80');
    for (let i = 0; i < 16; i++) oval(c, 22 - (i * 9) % 36, -26 + (i * 11) % 54, 2.400, 3, q.pc);
    for (let i = 0; i < 6; i++) poly(c, '#fff6d8', -18 - i * 6, -4, -14 - i * 6, 2, -21 - i * 6, 2);
    for (const s of [-1, 1]) { oval(c, 27, s * 8, 4, 5, '#fff'); oval(c, 28, s * 8, 2.400, 3.300, INK); }
    stroke(c, INK, 1.800, () => { c.moveTo(39, -3); c.quadraticCurveTo(37, 0, 39, 3); });
  }
  c.restore();
}

function sun(c, q, col, fin, t, shade) {
  const w = Math.sin(t * 2.600) * .16;
  for (const s of [-1, 1]) { c.save(); c.translate(-10, s * 24); c.transform(1, 0, w * s, 1, 0, 0); poly(c, fin, -11, 0, 9, 0, 1, s * 36, -9, s * 34); c.restore(); }
  oval(c, -30, 0, 12, 30, fin);
  c.fillStyle = col[1]; c.beginPath(); c.moveTo(46, 2); c.bezierCurveTo(38, -40, -14, -44, -30, -26); c.quadraticCurveTo(-36, 0, -30, 26); c.bezierCurveTo(-14, 44, 34, 38, 46, 2); c.fill();
  if (!shade) { c.save(); c.clip(); oval(c, 10, 22, 40, 20, col[2] + '90'); marks(c, q, 36); c.restore(); oval(c, 4, 6, 9, 6, fin, .2 + w * 2); face(c, 26, -6, 4.500, '', false, 45, 4); }
  c.restore();
}

function seahorse(c, q, col, fin, t, shade, happy) {
  const bob = Math.sin(t * 4) * 2;
  c.translate(0, bob);
  // fluttering back fin
  c.save(); c.translate(-14, -4); c.rotate(Math.sin(t * 14) * .25); oval(c, -6, 0, 8, 5, fin); c.restore();
  // curly tail
  stroke(c, col[0], 7, () => { c.moveTo(-2, 14); c.bezierCurveTo(-4, 36, 20, 40, 18, 26); c.quadraticCurveTo(16, 18, 8, 23); });
  // body & neck & head
  c.fillStyle = col[1]; c.beginPath();
  c.moveTo(0, -34); c.quadraticCurveTo(14, -34, 14, -22); c.lineTo(28, -20); c.lineTo(28, -15); c.lineTo(12, -14);
  c.quadraticCurveTo(18, 0, 10, 14); c.quadraticCurveTo(-2, 22, -8, 12); c.quadraticCurveTo(-16, -4, -6, -18);
  c.quadraticCurveTo(-10, -32, 0, -34); c.closePath(); c.fill();
  // coronet spines
  for (let i = 0; i < 4; i++) poly(c, fin, -4 + i * 3, -34, -2 + i * 3, -40, 0 + i * 3, -34);
  if (!shade) {
    oval(c, 6, 0, 7, 13, col[2] + 'b0');
    for (let i = 0; i < 6; i++) stroke(c, col[0] + '80', 1.4, () => { c.moveTo(-9, -10 + i * 4.5); c.quadraticCurveTo(0, -8 + i * 4.5, 10, -10 + i * 4.5); });
    face(c, 6, -24, 3.8, '', happy, 27, -17);
  }
  c.restore();
}

function puffer(c, q, col, fin, t, shade, happy) {
  const puff = 1 + Math.sin(t * 3) * .05;
  c.scale(puff, puff);
  // tiny tail & fins
  poly(c, fin, -30, 0, -45, -12, -42, 0, -45, 12);
  oval(c, -10, -28, 9, 5, fin, -.3);
  oval(c, -10, 28, 9, 5, fin, .3);
  // round body
  if (shade) oval(c, 4, 0, 34, 29, dark);
  else {
    const G = c.createLinearGradient(0, -29, 0, 29); G.addColorStop(.1, col[0]); G.addColorStop(.5, col[1]); G.addColorStop(.88, col[2]);
    oval(c, 4, 0, 34, 29, G);
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      stroke(c, col[0], 1.5, () => { c.moveTo(4 + Math.cos(a) * 32, Math.sin(a) * 27); c.lineTo(4 + Math.cos(a) * 38, Math.sin(a) * 32); });
    }
    for (let i = 0; i < 14; i++) oval(c, 16 - (i * 9) % 36, -20 + (i * 5) % 16, 2, 2, q.pc ?? col[0]);
    oval(c, 8, 4, 8, 5, fin, Math.sin(t * 8) * .3);
    face(c, 22, -7, 4.6, '', happy, 38, 1);
  }
  c.restore();
}

function flying(c, q, col, fin, t, shade, happy) {
  const flap = Math.sin(t * 7) * .12;
  // tail
  poly(c, fin, -32, 0, -50, -14, -40, 0, -54, 18);
  // sleek body
  if (shade) oval(c, 4, 0, 40, 12, dark);
  else {
    const G = c.createLinearGradient(0, -12, 0, 12); G.addColorStop(.1, col[0]); G.addColorStop(.55, col[1]); G.addColorStop(.92, col[2]);
    oval(c, 4, 0, 40, 12, G);
  }
  // big gliding wings
  c.save(); c.translate(14, 1); c.rotate(-.2 + flap);
  c.fillStyle = shade ? dark : '#6ab8e8c8';
  c.beginPath(); c.moveTo(4, -2); c.quadraticCurveTo(-10, -28, -44, -22); c.quadraticCurveTo(-24, -4, -4, 4); c.closePath(); c.fill();
  c.restore();
  c.save(); c.translate(12, 4); c.rotate(.25 - flap);
  c.fillStyle = shade ? dark : '#7ac8f4d8';
  c.beginPath(); c.moveTo(4, 0); c.quadraticCurveTo(-8, 24, -42, 20); c.quadraticCurveTo(-20, 4, -4, -2); c.closePath(); c.fill();
  c.restore();
  if (!shade) face(c, 32, -3, 3.6, '', happy, 44, 1);
  c.restore();
}

function sword(c, q, col, fin, t, shade, happy) {
  const w = Math.sin(t * 5) * .15;
  // crescent tail
  c.save(); c.translate(-32, 0); c.transform(.85 + w * .2, 0, 0, 1, 0, 0);
  poly(c, fin, 4, -2, -20, -24, -10, 0, -20, 24, 4, 2);
  c.restore();
  // tall sweeping sail-dorsal
  c.fillStyle = fin; c.beginPath(); c.moveTo(16, -9); c.quadraticCurveTo(6, -34, -8, -28); c.quadraticCurveTo(-2, -16, -4, -8); c.closePath(); c.fill();
  // sword bill
  poly(c, col[0], 26, -3, 64, -1, 26, 2);
  // body
  const drawBody = () => { c.beginPath(); c.moveTo(32, -1); c.quadraticCurveTo(16, -14, -12, -10); c.lineTo(-34, -3); c.lineTo(-34, 3); c.lineTo(-12, 11); c.quadraticCurveTo(16, 13, 32, 2); c.closePath(); };
  drawBody();
  if (shade) { c.fillStyle = dark; c.fill(); }
  else {
    const G = c.createLinearGradient(0, -13, 0, 13); G.addColorStop(.1, col[0]); G.addColorStop(.55, col[1]); G.addColorStop(.92, col[2]);
    c.fillStyle = G; c.fill();
    oval(c, 10, 7, 10, 4, fin, .3);
    face(c, 22, -3, 3.6, '', happy, 34, 2, true);
  }
  c.restore();
}

function shark(c, q, col, fin, t, shade, happy) {
  const w = Math.sin(t * 4) * .12;
  // shark tail
  c.save(); c.translate(-34, 0); c.transform(.85 + w * .2, 0, 0, 1, 0, 0);
  c.fillStyle = fin; c.beginPath(); c.moveTo(8, -3); c.quadraticCurveTo(-8, -8, -24, -22); c.quadraticCurveTo(-12, -2, -14, 11); c.lineTo(8, 3); c.fill();
  c.restore();
  // two shark dorsals & pectoral
  poly(c, fin, 8, -9, -2, -23, -10, -8);
  poly(c, fin, -18, -6, -24, -13, -27, -5);
  poly(c, fin, 16, 6, 4, 20, -4, 7);
  // body
  c.beginPath(); c.moveTo(48, 2); c.quadraticCurveTo(32, -12, 6, -11); c.lineTo(-35, -3); c.lineTo(-35, 3); c.lineTo(6, 10); c.quadraticCurveTo(32, 10, 48, 2); c.closePath();
  if (shade) { c.fillStyle = dark; c.fill(); }
  else {
    const G = c.createLinearGradient(0, -12, 0, 11); G.addColorStop(.1, col[0]); G.addColorStop(.6, col[1]); G.addColorStop(.92, col[2]);
    c.fillStyle = G; c.fill();
    c.save(); c.clip(); marks(c, q, 11); c.restore();
    for (let i = 0; i < 5; i++) stroke(c, INK + '60', 1.2, () => { c.moveTo(22 - i * 2.5, -2); c.lineTo(21 - i * 2.5, 4); });
    face(c, 34, -3, 3.2, '#e8d878', happy, 42, 5);
  }
  c.restore();
}

function angler(c, q, col, fin, t, shade, happy) {
  // fishing rod esca on forehead!
  stroke(c, shade ? dark : col[0], 2.2, () => { c.moveTo(22, -16); c.bezierCurveTo(32, -36, 52, -30, 50, -10 + Math.sin(t * 4) * 3); });
  if (!shade) {
    oval(c, 50, -10 + Math.sin(t * 4) * 3, 7, 7, '#fff29a50');
    oval(c, 50, -10 + Math.sin(t * 4) * 3, 3.5, 3.5, '#fff6a8');
  } else oval(c, 50, -10, 3.5, 3.5, dark);
  // tail & wide fins
  poly(c, fin, -28, 0, -44, -14, -40, 0, -44, 14);
  oval(c, 4, 18, 15, 8, fin, .35);
  // round chunky body
  c.beginPath(); c.moveTo(40, 4); c.quadraticCurveTo(34, -24, 4, -22); c.quadraticCurveTo(-24, -16, -32, -4); c.lineTo(-32, 5); c.quadraticCurveTo(-18, 22, 8, 22); c.quadraticCurveTo(34, 22, 40, 4); c.closePath();
  if (shade) { c.fillStyle = dark; c.fill(); }
  else {
    const G = c.createLinearGradient(0, -22, 0, 22); G.addColorStop(.1, col[0]); G.addColorStop(.55, col[1]); G.addColorStop(.92, col[2]);
    c.fillStyle = G; c.fill();
    c.save(); c.clip(); marks(c, q, 22); c.restore();
    face(c, 24, -8, 4.2, '', happy, 39, 7);
    // cute tiny smiling teeth
    for (let i = 0; i < 4; i++) poly(c, '#fff', 36 - i * 4, 9, 34 - i * 4, 5, 32 - i * 4, 9);
  }
  c.restore();
}

function pipe(c, q, col, fin, t, shade, happy) {
  const P = []; for (let i = 0; i <= 12; i++) { const k = i / 12; P.push([48 - k * 96, Math.sin(k * 5 - t * 3.5) * (1.5 + k * 4)]); }
  // tiny fan tail
  oval(c, P[12][0] - 4, P[12][1], 5, 4, fin);
  for (let i = 0; i < 12; i++) {
    const k = i / 12, w = 6.5 * (1 - k * .6);
    stroke(c, col[0], w + 1.5, () => { c.moveTo(P[i][0], P[i][1]); c.lineTo(P[i + 1][0], P[i + 1][1]); });
    if (!shade) stroke(c, i & 1 ? col[1] : col[2], w * .7, () => { c.moveTo(P[i][0], P[i][1]); c.lineTo(P[i + 1][0], P[i + 1][1]); });
  }
  // delicate long tube snout
  stroke(c, col[1], 3.2, () => { c.moveTo(46, P[0][1]); c.lineTo(59, P[0][1] - 1); });
  if (!shade) face(c, 45, P[0][1] - 2, 2.4, '', happy, 59, P[0][1]);
  c.restore();
}

function paddle(c, q, col, fin, t, shade, happy) {
  const w = Math.sin(t * 4) * .15;
  // shark tail
  c.save(); c.translate(-34, 0); c.transform(.85 + w * .2, 0, 0, 1, 0, 0);
  c.fillStyle = fin; c.beginPath(); c.moveTo(8, -3); c.quadraticCurveTo(-8, -8, -22, -22); c.quadraticCurveTo(-12, -2, -13, 12); c.lineTo(8, 3); c.fill();
  c.restore();
  poly(c, fin, -6, -10, -16, -24, -22, -9);
  poly(c, fin, 12, 8, 2, 20, -4, 9);
  // distinctive flat paddle rostrum
  box(c, 28, -5, 34, 8, 4, col[0]);
  // body
  c.beginPath(); c.moveTo(34, -2); c.quadraticCurveTo(18, -16, -8, -13); c.lineTo(-35, -3); c.lineTo(-35, 3); c.lineTo(-8, 13); c.quadraticCurveTo(18, 15, 34, 4); c.closePath();
  if (shade) { c.fillStyle = dark; c.fill(); }
  else {
    const G = c.createLinearGradient(0, -14, 0, 14); G.addColorStop(.1, col[0]); G.addColorStop(.55, col[1]); G.addColorStop(.92, col[2]);
    c.fillStyle = G; c.fill();
    face(c, 26, -3, 3.2, '', happy, 34, 5);
  }
  c.restore();
}

// ---------- 36 distinct odd-item illustrations
export const ODD_ART = {
  boot(c) {
    c.fillStyle = '#7a4a34'; c.beginPath(); c.moveTo(-26, -40); c.lineTo(8, -40); c.lineTo(10, 0); c.quadraticCurveTo(40, 4, 40, 26); c.lineTo(-26, 26); c.fill();
    box(c, -30, 24, 74, 11, 5, '#3a2a26'); box(c, -30, -46, 42, 11, 5, '#a8704c'); box(c, -17, -24, 19, 20, 9, '#ffe9a0');
    for (const s of [-1, 1]) poly(c, '#ff7a8a', -7.5 + s * 9, -24, -7.5 + s * 2, -24, -7.5 + s * 9, -8);
    oval(c, -4, -9, 5, 5, '#d8b46a'); stroke(c, '#c88a3a', 1.5, () => c.arc(-4, -9, 2.5, 0, 5)); oval(c, 2, -7, 4, 2.5, '#f4d8a0'); poly(c, '#e2503f', -34, -46, -9, -66, 16, -46);
  },
  teapot(c, t) {
    oval(c, 0, 6, 32, 25, '#6fc0d8');
    stroke(c, '#6fc0d8', 8, () => { c.moveTo(26, 10); c.quadraticCurveTo(42, 6, 46, -14); c.moveTo(-28, -4); c.quadraticCurveTo(-52, 4, -26, 20); });
    oval(c, 0, -17, 18, 6, '#4a9ab4'); oval(c, 0, -24, 6, 6, '#ffd23a');
    for (let i = 0; i < 5; i++) oval(c, -18 + i * 9, 10, 4, 4, '#fff');
    stroke(c, '#ffffffb0', 4, () => { c.moveTo(48, -22); c.quadraticCurveTo(42 + Math.sin(t * 3) * 6, -32, 50, -42); });
  },
  plug(c) {
    stroke(c, '#c0ccd8', 4, () => { for (let i = 0; i < 6; i++) { c.moveTo(6, -46 + i * 9); c.arc(0, -46 + i * 9, 5, 0, 6.2); } });
    oval(c, 0, 18, 30, 12, '#30384a'); box(c, -30, 6, 60, 12, 6, '#485268'); oval(c, 0, 6, 30, 11, '#5c6880');
  },
  bottle(c) {
    c.save(); c.rotate(.5); box(c, -17, -20, 34, 58, 14, '#8fe0c0b0'); box(c, -8, -42, 16, 26, 5, '#8fe0c0b0'); box(c, -7, -50, 14, 12, 4, '#c08a54');
    box(c, -10, -12, 20, 40, 8, '#fff6d8'); stroke(c, '#c0a878', 2, () => { for (let i = 0; i < 4; i++) { c.moveTo(-6, -4 + i * 8); c.lineTo(6, -4 + i * 8); } }); c.restore();
  },
  crown(c) {
    poly(c, '#ffc93a', -34, 24, -40, -20, -18, 0, 0, -34, 18, 0, 40, -20, 34, 24); box(c, -36, 18, 72, 14, 6, '#e8a01e');
    for (const [x, y, f] of [[-40, -22, '#ff5a7a'], [0, -36, '#4aa8ff'], [40, -22, '#5fce6a'], [0, 25, '#ff5a7a'], [-20, 25, '#fff'], [20, 25, '#fff']]) oval(c, x, y, 5, 5, f);
  },
  clock(c, t) {
    for (const s of [-1, 1]) { oval(c, s * 20, -26, 13, 10, '#ffd23a', s * .6); stroke(c, '#c03a4a', 6, () => { c.moveTo(s * 16, 24); c.lineTo(s * 24, 36); }); }
    c.save(); c.rotate(Math.sin(t * 40) * .04); oval(c, 0, 0, 32, 32, '#e2506a'); oval(c, 0, 0, 25, 25, '#fff');
    stroke(c, INK, 3.5, () => { c.moveTo(0, 0); c.lineTo(0, -16); c.moveTo(0, 0); c.lineTo(11, 6); }); oval(c, 0, 0, 3, 3, INK); c.restore();
  },
  gnome(c) {
    poly(c, '#e2453c', -20, -18, 20, -18, 4, -62); oval(c, 0, -10, 17, 14, '#ffd0ac'); box(c, -20, 4, 40, 30, 12, '#3f7fd0');
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-18, -8); c.quadraticCurveTo(0, -2, 18, -8); c.quadraticCurveTo(14, 26, 0, 28); c.quadraticCurveTo(-14, 26, -18, -8); c.fill();
    oval(c, 0, -7, 5, 4, '#ff9a8a'); for (const s of [-1, 1]) { oval(c, s * 7, -14, 2, 2.6, INK); oval(c, s * 11, 34, 10, 6, '#5a3a2a'); }
    stroke(c, '#8a5a34', 3, () => { c.moveTo(20, 14); c.lineTo(48, -30); }); stroke(c, '#fff', 1.2, () => { c.moveTo(48, -30); c.lineTo(48, 8); }); oval(c, 48, 13, 7, 4, '#ff9a3a');
  },
  sign(c) {
    box(c, -4, -10, 9, 52, 3, '#8a5a34'); box(c, -42, -42, 84, 44, 8, '#e8c088');
    c.fillStyle = INK; c.font = '400 15px "Bagel Fat One"'; c.textAlign = 'center'; c.fillText('NO SIGNS', 0, -14);
  },
  sock(c) {
    c.fillStyle = '#a77be8'; c.beginPath(); c.moveTo(-16, -44); c.lineTo(12, -44); c.lineTo(12, 4); c.quadraticCurveTo(40, 8, 38, 26); c.quadraticCurveTo(32, 40, 4, 37); c.quadraticCurveTo(-20, 32, -16, 8); c.fill();
    c.fillStyle = '#ffe27a'; for (const y of [-44, -24, -6]) c.fillRect(-16, y, 28, 9); oval(c, 28, 26, 9, 10, '#ffe27a');
  },
  trumpet(c) {
    stroke(c, '#e8a82a', 7, () => { c.moveTo(-42, -4); c.lineTo(20, -4); c.moveTo(-22, -4); c.bezierCurveTo(-40, 24, 26, 24, 6, -4); });
    poly(c, '#ffc93a', 16, -8, 44, -26, 44, 18, 16, 0); oval(c, 44, -4, 6, 22, '#e8a82a');
    for (const x of [-10, -1, 8]) box(c, x - 2.5, -20, 5, 16, 2, '#fff0b0'); oval(c, 54, -14, 4, 4, '#bfefff'); oval(c, 62, -26, 3, 3, '#bfefff');
  },
  key(c) {
    c.save(); c.rotate(-.5); stroke(c, '#d8a03a', 10, () => { c.arc(-28, 0, 16, 0, 7); c.moveTo(-12, 0); c.lineTo(44, 0); });
    box(c, 26, 0, 8, 20, 2, '#d8a03a'); box(c, 38, 0, 8, 15, 2, '#d8a03a'); oval(c, -36, -10, 5, 3, '#fff0b0'); c.restore();
  },
  moon(c) {
    for (const [r, a] of [[52, '20'], [42, '38']]) oval(c, 0, 0, r, r, '#fff3b0' + a);
    oval(c, 0, 0, 34, 34, '#ffe9a0'); oval(c, -14, -12, 6, 6, '#f0cc70'); oval(c, 13, 15, 8, 8, '#f0cc70');
    for (const s of [-1, 1]) oval(c, s * 10, -1, 3, 4, INK); stroke(c, INK, 2.5, () => c.arc(0, 6, 7, .4, 2.74));
  },
  duck(c, t) {
    c.save(); c.rotate(Math.sin(t * 3) * .06);
    oval(c, -4, 12, 32, 20, '#ffd43b'); poly(c, '#ffd43b', -34, 8, -44, -4, -26, 2);
    oval(c, 14, -14, 18, 16, '#ffd43b'); oval(c, -4, 12, 16, 10, '#f4b828', -.2);
    oval(c, 32, -12, 11, 5.5, '#ff7a28'); oval(c, 20, -18, 3.2, 3.8, INK); oval(c, 21, -19.5, 1.2, 1.2, '#fff');
    c.restore();
  },
  mitten(c) {
    c.save(); c.rotate(-.15);
    oval(c, 20, 0, 14, 9, '#e25858', -.6);
    box(c, -22, -32, 40, 50, 20, '#e25858');
    box(c, -24, 12, 44, 16, 6, '#fff2d8');
    for (let i = 0; i < 4; i++) oval(c, -12 + i * 8, -8, 3, 3, '#fff2d8');
    stroke(c, '#c44040', 2, () => { for (let i = -18; i <= 16; i += 8) { c.moveTo(i, 13); c.lineTo(i, 27); } });
    c.restore();
  },
  map(c) {
    c.save(); c.rotate(-.08);
    box(c, -40, -26, 80, 52, 6, '#f2dfb4');
    stroke(c, '#c8a872', 2, () => { c.moveTo(-14, -26); c.lineTo(-14, 26); c.moveTo(14, -26); c.lineTo(14, 26); });
    oval(c, -24, -6, 10, 10, '#9ad098'); oval(c, 16, 6, 14, 10, '#9ad098');
    stroke(c, '#c84838', 2.6, () => { c.setLineDash([4, 4]); c.moveTo(-24, 12); c.quadraticCurveTo(0, -16, 22, -4); c.stroke(); c.setLineDash([]); });
    oval(c, 24, -4, 6, 6, '#90c8d870');
    c.restore();
  },
  paperboat(c, t) {
    c.save(); c.rotate(Math.sin(t * 2.5) * .08);
    poly(c, '#f8f4e8', -42, 4, 42, 4, 26, 24, -26, 24);
    poly(c, '#ffffff', -24, 4, 0, -34, 24, 4);
    poly(c, '#e4dfd0', 0, -34, 0, 4, 24, 4);
    stroke(c, '#8aa4bc', 1.6, () => { c.moveTo(-30, 12); c.lineTo(28, 12); c.moveTo(-24, 18); c.lineTo(22, 18); });
    c.restore();
  },
  umbrella(c) {
    c.save(); c.rotate(.35);
    stroke(c, '#8a5a34', 4.5, () => { c.moveTo(0, -36); c.lineTo(0, 30); c.arc(-7, 30, 7, 0, 3.14); });
    c.fillStyle = '#ff7288'; c.beginPath(); c.arc(0, -6, 36, 3.14, 6.29); c.closePath(); c.fill();
    poly(c, '#fff6dc', -14, -6, 0, -42, 14, -6);
    c.restore();
  },
  lantern(c, t) {
    const g = .6 + .4 * Math.sin(t * 4);
    oval(c, 0, 2, 34, 34, `rgba(255,235,130,${.28 * g})`);
    stroke(c, '#445066', 4, () => { c.arc(0, -32, 12, 3.14, 6.29); });
    box(c, -22, -22, 44, 48, 8, '#ffe898');
    box(c, -26, -28, 52, 10, 4, '#3a465c'); box(c, -26, 22, 52, 10, 4, '#3a465c');
    stroke(c, '#3a465c', 3, () => { c.moveTo(-10, -22); c.lineTo(-10, 24); c.moveTo(10, -22); c.lineTo(10, 24); });
    oval(c, Math.sin(t * 3) * 4, Math.cos(t * 4) * 5, 5, 5, '#ffffff');
  },
  mug(c) {
    stroke(c, '#f4f0e4', 8, () => { c.arc(24, 2, 15, -1.3, 1.3); });
    box(c, -28, -22, 52, 48, 10, '#f4f0e4');
    oval(c, -2, -20, 24, 6, '#7a5038');
    oval(c, -2, 4, 14, 10, '#62b898');
    oval(c, -7, -2, 3.5, 3.5, '#fff'); oval(c, 3, -2, 3.5, 3.5, '#fff');
    oval(c, -7, -2, 1.8, 1.8, INK); oval(c, 3, -2, 1.8, 1.8, INK);
  },
  compass(c, t) {
    stroke(c, '#d8a23a', 5, () => c.arc(0, -36, 8, 0, 7));
    oval(c, 0, 2, 32, 32, '#d8a23a'); oval(c, 0, 2, 25, 25, '#fffaf0');
    c.save(); c.translate(0, 2); c.rotate(.5 + Math.sin(t * 2) * .2);
    poly(c, '#e2483c', 0, -20, 5, 0, -5, 0); poly(c, '#3c68a8', 0, 20, 5, 0, -5, 0);
    oval(c, 0, 0, 4, 4, '#d8a23a'); c.restore();
  },
  watch(c) {
    stroke(c, '#e8b648', 5, () => c.arc(0, -38, 9, 0, 7));
    box(c, -6, -32, 12, 8, 3, '#c89228');
    oval(c, 0, 4, 30, 30, '#e8b648'); oval(c, 0, 4, 23, 23, '#fffdf4');
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; oval(c, Math.cos(a) * 18, 4 + Math.sin(a) * 18, 1.5, 1.5, INK); }
    stroke(c, INK, 2.8, () => { c.moveTo(0, 4); c.lineTo(0, -9); c.moveTo(0, 4); c.lineTo(10, 4); });
  },
  specs(c) {
    stroke(c, '#445880', 5, () => { c.arc(-22, 4, 18, 0, 7); c.moveTo(40, 4); c.arc(22, 4, 18, 0, 7); c.moveTo(-4, 2); c.quadraticCurveTo(0, -4, 4, 2); c.moveTo(-40, 0); c.lineTo(-46, -12); c.moveTo(40, 0); c.lineTo(46, -12); });
    oval(c, -22, 4, 15, 15, '#bfe8fc70'); oval(c, 22, 4, 15, 15, '#bfe8fc70');
    stroke(c, '#fff', 2.5, () => { c.moveTo(-29, -3); c.lineTo(-21, -7); c.moveTo(15, -3); c.lineTo(23, -7); });
  },
  spoon(c) {
    c.save(); c.rotate(-.6);
    stroke(c, '#bccad6', 7, () => { c.moveTo(-42, 0); c.lineTo(14, 0); });
    oval(c, 26, 0, 18, 12, '#d8e4ee'); oval(c, 26, 0, 13, 8, '#eef6fc');
    oval(c, -42, 0, 6, 4, '#d8e4ee');
    c.restore();
  },
  marbles(c) {
    box(c, -24, -22, 48, 54, 14, '#cceef8b0'); box(c, -18, -32, 36, 12, 4, '#d49a5a');
    for (const [x, y, col] of [[-10, 18, '#ff6878'], [8, 18, '#4aa8ff'], [-2, 6, '#5cd07a'], [12, 4, '#ffd23a'], [-12, 2, '#a878f0'], [2, -8, '#ff9848'], [-10, -10, '#48c8c8']]) {
      oval(c, x, y, 7.5, 7.5, col); oval(c, x - 2, y - 2, 2.2, 2.2, '#ffffffb0');
    }
  },
  kazoo(c, t) {
    c.save(); c.rotate(-.25);
    poly(c, '#f4b428', -42, -6, 36, -14, 36, 14, -42, 6);
    oval(c, -42, 0, 4, 6, '#c88818'); oval(c, 36, 0, 5, 14, '#d89820');
    box(c, -8, -22, 16, 12, 4, '#ff6858');
    oval(c, 48, -6 + Math.sin(t * 6) * 4, 4, 4, '#bfefff');
    c.restore();
  },
  musicbox(c, t) {
    box(c, -30, -10, 60, 38, 8, '#a86844'); box(c, -30, -18, 60, 12, 4, '#c48058');
    box(c, -8, -6, 16, 10, 3, '#ffd23a');
    stroke(c, '#ffd23a', 4, () => { c.moveTo(30, 8); c.lineTo(42, 8); c.lineTo(42, -2); });
    for (const [x, y, k] of [[-12, -30, 0], [8, -38, 1]]) {
      const dy = Math.sin(t * 4 + k * 2) * 4;
      oval(c, x, y + dy, 4.5, 3.5, '#ff7a9a'); stroke(c, '#ff7a9a', 2.2, () => { c.moveTo(x + 3.5, y + dy); c.lineTo(x + 3.5, y - 12 + dy); c.lineTo(x + 9, y - 10 + dy); });
    }
  },
  bell(c) {
    oval(c, 0, 14, 30, 10, '#445064');
    c.fillStyle = '#ff6a5a'; c.beginPath(); c.arc(0, 14, 28, 3.14, 6.29); c.closePath(); c.fill();
    oval(c, -8, -2, 8, 4, '#ffffff70', -.4);
    oval(c, 0, -15, 5, 4, '#ffd23a');
    stroke(c, '#d8e2ec', 5, () => { c.moveTo(26, 8); c.lineTo(38, 2); });
  },
  shipbottle(c) {
    c.save(); c.rotate(.1);
    box(c, -38, -22, 64, 44, 18, '#9be4d0a8'); box(c, 22, -9, 20, 18, 5, '#9be4d0a8'); box(c, 38, -8, 10, 16, 3, '#c08a54');
    poly(c, '#8a5434', -26, 8, 16, 8, 10, 17, -20, 17);
    stroke(c, '#6a4024', 2.5, () => { c.moveTo(-6, 8); c.lineTo(-6, -16); });
    poly(c, '#fffaf0', -5, -15, 10, -5, -5, 4); poly(c, '#fffaf0', -7, -12, -20, -4, -7, 4);
    c.restore();
  },
  pearl(c, t) {
    oval(c, 0, 14, 34, 18, '#e8a8bc');
    c.save(); c.translate(0, 2); c.rotate(-.25 + Math.sin(t * 2) * .06); oval(c, 0, -14, 32, 16, '#f4c0d0'); c.restore();
    oval(c, 0, 4, 12, 12, '#fffef8'); oval(c, -4, 0, 4, 3, '#ffffff');
    for (let i = -2; i <= 2; i++) stroke(c, '#c88098', 1.5, () => { c.moveTo(i * 10, 16); c.lineTo(i * 5, 28); });
  },
  anchor(c) {
    stroke(c, '#4c5e74', 7, () => { c.arc(0, -30, 8, 0, 7); c.moveTo(0, -22); c.lineTo(0, 28); c.moveTo(-18, -10); c.lineTo(18, -10); c.arc(0, 4, 26, .4, 2.74); });
    poly(c, '#4c5e74', -28, 12, -32, 24, -18, 22); poly(c, '#4c5e74', 28, 12, 32, 24, 18, 22);
  },
  telescope(c) {
    c.save(); c.rotate(-.35);
    box(c, -44, -8, 28, 16, 4, '#d49a34'); box(c, -18, -11, 30, 22, 4, '#e8b648'); box(c, 10, -14, 32, 28, 5, '#c88e28');
    oval(c, 42, 0, 5, 13, '#88d8f8');
    c.restore();
  },
  carrot(c) {
    c.save(); c.rotate(-.3);
    poly(c, '#ff7e28', -30, -13, 44, 0, -30, 13);
    oval(c, -30, 0, 6, 13, '#e8681c');
    for (const a of [-.4, 0, .4]) stroke(c, '#58b454', 4, () => { c.moveTo(-34, 0); c.lineTo(-48, a * 26); });
    stroke(c, '#c84e14', 2, () => { c.moveTo(-12, -8); c.lineTo(-10, -2); c.moveTo(6, 2); c.lineTo(8, 7); c.moveTo(20, -4); c.lineTo(22, 0); });
    c.restore();
  },
  iceskate(c) {
    stroke(c, '#d8e8f4', 4.5, () => { c.moveTo(-30, 32); c.lineTo(36, 32); c.quadraticCurveTo(46, 32, 44, 22); c.moveTo(-16, 22); c.lineTo(-16, 32); c.moveTo(18, 22); c.lineTo(18, 32); });
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(-26, -34); c.lineTo(4, -34); c.lineTo(8, 0); c.quadraticCurveTo(36, 2, 34, 22); c.lineTo(-26, 22); c.closePath(); c.fill();
    stroke(c, '#ff6a88', 2.5, () => { for (let y = -24; y <= -4; y += 8) { c.moveTo(-4, y); c.lineTo(6, y); } });
  },
  starjar(c, t) {
    box(c, -24, -22, 48, 54, 14, '#243468d0'); box(c, -18, -32, 36, 12, 4, '#d49a5a');
    for (const [x, y, k] of [[-9, 10, 0], [10, 14, 1], [0, -6, 2], [-10, -10, 3], [11, -4, 4]]) {
      const r = 4 + 3 * Math.abs(Math.sin(t * 3 + k));
      poly(c, '#fff288', x, y - r, x + r * .3, y - r * .3, x + r, y, x + r * .3, y + r * .3, x, y + r, x - r * .3, y + r * .3, x - r, y, x - r * .3, y - r * .3);
    }
  },
  pillow(c) {
    oval(c, -18, 4, 22, 18, '#f6f2ff'); oval(c, 18, 4, 22, 18, '#f6f2ff'); oval(c, 0, -6, 26, 20, '#ffffff'); oval(c, 0, 10, 30, 16, '#ede8ff');
    for (const s of [-1, 1]) stroke(c, INK, 2, () => c.arc(s * 10, 2, 4, .2, 2.94));
    oval(c, -18, 8, 4, 2.5, '#ffb4c8'); oval(c, 18, 8, 4, 2.5, '#ffb4c8');
  },
  trophy(c) {
    stroke(c, '#e8a820', 5, () => { c.arc(-22, -10, 11, 1.5, 4.7); c.moveTo(22, -21); c.arc(22, -10, 11, -1.5, 1.5); });
    c.fillStyle = '#ffd23a'; c.beginPath(); c.moveTo(-22, -26); c.lineTo(22, -26); c.quadraticCurveTo(20, 8, 0, 10); c.quadraticCurveTo(-20, 8, -22, -26); c.fill();
    box(c, -5, 8, 10, 16, 2, '#e8a820'); box(c, -22, 22, 44, 12, 4, '#6a4630');
    oval(c, -6, -12, 4, 8, '#fff4b0', -.2);
  },
};

export function odd(c, id, t = 0) {
  (ODD_ART[id] ?? ODD_ART.moon)(c, t);
}

export function heron(c, t, joy) {
  stroke(c, '#d8a04a', 3.500, () => { c.moveTo(-4, 0); c.lineTo(-4, -44); c.moveTo(6, -44); c.quadraticCurveTo(14, -30, 4, -26); });
  c.save(); c.translate(0, -58); c.rotate(-.12); oval(c, 0, 0, 27, 14, '#8a9cb4'); oval(c, -12, 1, 18, 9, '#5c6e88', .16); c.restore();
  const n = joy ? Math.sin(t * 9) * 5 : Math.sin(t * 1.300) * 2;
  stroke(c, '#f2f5fa', 9, () => { c.moveTo(18, -64); c.bezierCurveTo(38, -76, 6, -92, 20, -110 + n); });
  oval(c, 22, -114 + n, 10, 8, '#f2f5fa'); poly(c, '#ffb03a', 29, -118 + n, 60, -111 + n, 29, -109 + n);
  stroke(c, INK, 3.500, () => { c.moveTo(20, -120 + n); c.quadraticCurveTo(6, -124 + n, -4, -114 + n); }); oval(c, 25, -116 + n, 1.900, 2.200, INK);
}

export function rower(c, fluff, t, { boat = ['', 0, '#d8483c', '#fff'], ice = false, joy = false, sad = false, pull = 0 } = {}) {
  if (ice) { box(c, -34, -24, 46, 7, 3, '#a86c48'); stroke(c, '#8a5638', 5, () => { c.moveTo(-28, -20); c.lineTo(-32, 0); c.moveTo(6, -20); c.lineTo(10, 0); }); }
  const y = ice ? -26 : -14; c.save(); c.translate(-10, y);
  for (const s of [-1, 1]) { c.save(); c.translate(s * 7 - 1, -50); c.rotate(s * .16 + Math.sin(t * 2 + s) * .05 - pull * .2); oval(c, 0, -13, 6, 18, fluff); oval(c, 0, -12, 3, 12, '#ffb8c8'); c.restore(); }
  oval(c, 0, -16, 19, 20, ice ? '#4f7fc0' : '#ffd23a'); if (ice) for (const h of [-26, -14, -4]) stroke(c, '#ffffff90', 2, () => { c.moveTo(-17, h); c.lineTo(17, h); });
  oval(c, 1, -41, 18, 16, fluff); c.fillStyle = ice ? '#e2503f' : '#e8c27a'; c.beginPath(); c.ellipse(1, -52, ice ? 18 : 27, ice ? 6 : 5, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(1, -54, 15, 11, 0, 3.140, 6.290); c.fill();
  if (joy) for (const s of [-1, 1]) stroke(c, INK, 2.600, () => c.arc(7 + s * 6, -40, 3.500, 3.400, 6.020));
  else for (const s of [-1, 1]) { oval(c, 7 + s * 6, -41, 2.700, 3.500, INK); oval(c, 8 + s * 6, -42.500, 1, 1, '#fff'); }
  oval(c, 7, -36, 2.200, 1.500, '#ff7fa0');
  if (joy) { c.fillStyle = '#a83a5a'; c.beginPath(); c.arc(7, -33, 4.500, 0, 3.140); c.fill(); }
  else stroke(c, INK, 2, () => c.arc(7, sad ? -28 : -34, 3.500, sad ? 3.500 : .4, sad ? 5.900 : 2.740));
  stroke(c, ice ? '#4f7fc0' : '#ffd23a', 9, () => { c.moveTo(8, -20); c.lineTo(25, -24 + pull * 5); }); oval(c, 27, -25 + pull * 5, 6, 5.500, fluff); c.restore();
  if (!ice) { c.fillStyle = boat[2]; c.beginPath(); c.moveTo(-88, -26); c.quadraticCurveTo(0, -12, 92, -30); c.quadraticCurveTo(84, 22, 48, 24); c.lineTo(-52, 24); c.quadraticCurveTo(-82, 20, -88, -26); c.fill(); stroke(c, boat[3], 5, () => { c.moveTo(-86, -22); c.quadraticCurveTo(0, -8, 90, -26); }); stroke(c, '#00000022', 3, () => { c.moveTo(-76, 4); c.quadraticCurveTo(0, 10, 78, 2); }); stroke(c, '#c08a54', 6, () => { c.moveTo(-54, -22); c.lineTo(-102, 14 + Math.sin(t * 1.500) * 3); }); oval(c, -108, 18 + Math.sin(t * 1.500) * 3, 13, 6, '#c08a54', .7); }
}

export const LOOK = {
  dawn: { sky: ['#7a8fe0', '#ffb8b0', '#ffe4b0'], far: ['#a88cc8', '#8a7cc0'], water: ['#e8a8b0', '#4a7fa8', '#1f4a78'], weed: ['#3f8a7a', '#2f6a70'], bed: '#4a5a6a', sun: '#fff0b8' },
  pond: { sky: ['#5fb8f0', '#c8ecff', '#eefbe0'], far: ['#8fcf8a', '#5fae66'], water: ['#9fdcc0', '#3f9a7c', '#1f5c50'], weed: ['#5fb04a', '#3f8a44'], bed: '#6a6a3c', sun: '#fff6c8' },
  river: { sky: ['#7f98b4', '#b4c8d4', '#d8e4e4'], far: ['#8aa89c', '#64887c'], water: ['#a4c4c8', '#4f8690', '#264e5c'], weed: ['#5a9060', '#3f7050'], bed: '#75705e' },
  sea: { sky: ['#4fa8f0', '#a8dcfa', '#fff0d0'], far: ['#8fc4e0', '#6cb0d4'], water: ['#6fd8e0', '#2389b8', '#0f4478'], weed: ['#c0603a', '#8a4a5a'], bed: '#d8b878', sun: '#fff6c8' },
  night: { sky: ['#0f1640', '#28306c', '#4c4a8c'], far: ['#232a5c', '#1a2048'], water: ['#3c4a8c', '#1c2c60', '#0c1534'], weed: ['#2c5a6c', '#20445a'], bed: '#28304c', night: 1 },
  ice: { sky: ['#8cc4ec', '#dcf0fc', '#ffffff'], far: ['#c4dcf0', '#a4c4e0'], water: ['#a0dcec', '#3f8cb4', '#1c4a78'], weed: ['#5a9aa0', '#3f7a8c'], bed: '#5c7488', sun: '#ffffff' },
};
