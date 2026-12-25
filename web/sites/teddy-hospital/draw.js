// Draws a stuffed toy sitting up, about 260 wide, with its middle at 0,0. s is how it is just now:
// { t, mood 0 to 1, well, on: Set of mended bits, off: Set of removed bits, flat, zip, paint: [0..1], blow }
const INK = '#2a1c3d';
export function drawToy(p, T, s) {
  const { c } = p, k = T.kind, t = s.t, C = T.c, D = T.d, L = T.l, m = s.mood, well = s.well, has = (n) => well || s.on.has(n), gone = (n) => s.off.has(n);
  const breathe = Math.sin(t * 2) * .012, flat = T.flat && !well ? s.flat : 0, fur = !['robot', 'penguin', 'ladybird', 'frog', 'octopus', 'dino', 'dragon', 'duck', 'turtle', 'whale', 'bee'].includes(k), wag = Math.sin(t * (4 + m * 6)) * (.1 + m * .25);
  const pale = (i) => { if (!T.pale || well) return D; const q = s.paint[i] ?? 0; return q > .98 ? D : `rgb(${[47, 51, 84].map((v) => Math.round(232 + (v - 232) * q)).join()})`; };
  const damp = T.wet && !well ? s.wet : 0;
  c.save(); if (flat) c.translate(0, 26 * flat);
  // behind: tails, wings, spikes, manes
  if (k === 'cat' || k === 'monkey' || k === 'tiger') p.at(52, 96, () => p.path('M0 0C40 10 62 -10 52 -46C48 -66 70 -72 74 -58', null, C, 17), { rot: wag * .6 });
  if (k === 'dog' || k === 'fox' || k === 'otter') p.at(54, 90, () => { p.ball(30, -16, 38, k === 'fox' ? 19 : 11, C, -.6, true); if (k === 'fox') p.ball(52, -32, 16, 12, L, -.6, true); }, { rot: wag });
  if (k === 'bee') for (const q of [-1, 1]) p.at(q * 48, 8, () => p.ball(q * 26, -16, 34, 20, '#dff6ffcc', q * -.3), { rot: q * Math.sin(t * 16) * .2 });
  if (k === 'turtle') p.ball(0, 56, 78, 72, D, 0, false);
  if (k === 'whale') p.at(64, 92, () => p.path('M0 0Q32 -22 50 -6Q34 8 50 26Q22 24 0 8Z', C, D, 3), { rot: wag * .7 });
  if (k === 'sheep') for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; p.ball(Math.cos(a) * 62, 54 + Math.sin(a) * 60, 22, 22, C, 0, true); }
  if (k === 'lion' || k === 'mouse') p.at(56, 96, () => { p.path('M0 0C30 6 48 -8 46 -36', null, k === 'mouse' ? L : C, 8); if (k === 'lion') p.ball(46, -42, 13, 15, D, 0, true); }, { rot: wag });
  if (k === 'dragon') for (const q of [-1, 1]) p.at(q * 48, 8, () => { p.path('M0 10C10 -40 50 -66 86 -52C74 -40 78 -26 70 -14C58 -18 50 -8 46 4C34 -4 20 4 0 10Z', '#ffc26b', D, 4); }, { sx: q, sy: 1, rot: q * wag * .5 });
  if (k === 'hedgehog') { for (let r = 0; r < 2; r++) for (let i = 0; i < 25; i++) { const a = Math.PI * (.86 + i / 24 * 1.28), R = 88 - r * 12; c.save(); c.translate(0, -58); c.rotate(a + Math.sin(t * 3 + i) * .02); c.fillStyle = r ? '#a67350' : D; c.beginPath(); c.moveTo(R - 40, -9); c.lineTo(R + 8, 0); c.lineTo(R - 40, 9); c.fill(); c.restore(); } p.ball(0, 46, 84, 74, D, 0, true); }
  if (k === 'lion') for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283 + Math.sin(t * 1.6 + i) * .03; p.ball(Math.cos(a) * 62, -66 + Math.sin(a) * 58, 25, 22, i % 2 ? D : '#dd7a36', a); }
  if (k === 'dino' || k === 'dragon') for (let i = 0; i < 5; i++) p.at(0, -62, () => p.path('M-13 -44L0 -72L13 -44Z', k === 'dino' ? '#ffb84d' : D), { rot: (i - 2) * .36 });
  if (k === 'unicorn') T.hair.forEach((h, i) => p.at(-44 + i * 6, -86 + i * 24, () => p.ball(-14, 0, 24, 27, h, .4), { rot: Math.sin(t * 2 + i) * .08 }));
  // legs
  if (k === 'octopus') { for (let i = 0; i < 8; i++) { const q = i - 3.5, sd = Math.sign(q), kn = T.knot && !well && !gone(sd < 0 ? 'knot0' : 'knot1') && Math.abs(q) < 3, x = kn ? -sd * 26 : q * 30; c.lineWidth = 25; c.strokeStyle = i % 2 ? C : '#a379f2'; c.lineCap = 'round'; c.beginPath(); c.moveTo(q * 15, 56); c.quadraticCurveTo(q * 32, 104 - Math.abs(q) * 5, x, 116 - Math.abs(q) * 9 + Math.sin(t * 3 + i) * 5); c.stroke(); p.dot(x, 118 - Math.abs(q) * 9 + Math.sin(t * 3 + i) * 5, 5, 5, L); } }
  const torso = k === 'giraffe' ? [0, 68, 60, 56] : k === 'octopus' ? [0, 30, 66, 54] : k === 'robot' ? null : [0, 54, k === 'panda' || k === 'hippo' ? 72 : 63, 66];
  const foot = (x) => { const f = Math.sin(t * 2.6 + x) * .06 * (1 + m * 2); p.at(x, 112, () => { const F = k === 'penguin' || k === 'duck' ? '#ff9d2e' : k === 'panda' ? D : k === 'ladybird' ? D : C; if (k === 'robot') { p.box(-26, -22, 52, 36, 10, D); p.box(-20, -16, 40, 10, 5, '#ffffff50'); return; } p.ball(0, 0, k === 'duck' || k === 'penguin' ? 36 : 33, k === 'duck' || k === 'penguin' ? 18 : 28, F, 0, fur); if (k !== 'duck' && k !== 'penguin') { p.dot(0, 4, 15, 12, k === 'panda' ? '#565b85' : L); for (const q of [-1, 0, 1]) p.dot(q * 12, -14 + Math.abs(q) * 3, 5, 5, k === 'panda' ? '#565b85' : L); } }, { rot: f }); };
  if (k !== 'octopus') { foot(-44); foot(44); }
  // torso
  if (k === 'robot') { p.box(-62, -4, 124, 104, 20, C); p.box(-62, -4, 124, 26, 20, '#ffffff38'); p.box(-46, 20, 92, 66, 12, D); for (let i = 0; i < 3; i++) p.dot(-28 + i * 28, 34, 6, 6, Math.sin(t * 4 + i * 2) > 0 ? ['#ff6b6b', '#ffd23a', '#6bd47a'][i] : '#46527a'); p.at(0, 62, () => { p.dot(0, 0, 14, 14, '#46527a'); p.path('M0 -4V-20M-12 -24A8 8 0 1 1 0 -20A8 8 0 1 1 12 -24', null, '#ffd66b', 6); }, { rot: well ? t * 1.4 : s.key }); }
  else { const [x, y, rx, ry] = torso, w = rx * (1 - flat * .34 + breathe), hh = ry * (1 + breathe) * (1 - flat * .08); if (k === 'giraffe') p.box(-19, -44, 38, 90, 18, C); p.ball(x, y, w, hh, C, 0, fur); if (k === 'ladybird') { p.ball(0, 62, 70, 62, C); p.line([[0, 4], [0, 122]], D, 5); if (has('spots')) for (const [a, b] of [[-40, 30], [40, 30], [-48, 72], [48, 72], [-24, 104], [24, 104]]) p.dot(a, b, 11, 11, D); else for (let i = 0; i < s.spots; i++) { const q = [[-40, 30], [40, 30], [-48, 72], [48, 72], [-24, 104], [24, 104]][i]; p.dot(...q, 11, 11, D); } } else if (k !== 'octopus') { p.dot(x, y + 8, w * .66, hh * .7, k === 'panda' ? '#f3f2fa' : L); }
    if (k === 'giraffe') for (const [a, b, r] of [[-44, 50, 11], [42, 60, 12], [-34, 96, 10], [36, 98, 9], [-8, -26, 8], [9, -4, 7]]) p.dot(a, b, r, r * .85, D, .3);
    if (k === 'bee') for (const yy of [32, 62, 92]) p.box(-56, yy, 112, 14, 7, D);
    if (k === 'tiger') for (const yy of [34, 60, 86]) { p.line([[-56, yy], [-28, yy + 6]], D, 7); p.line([[56, yy], [28, yy + 6]], D, 7); } }
  if (T.rip && !well && !s.sewn) { p.path('M-6 26Q8 40 -4 54T4 92', null, INK, 5 + flat * 11); if (flat < .9) p.ball(0, 60, 14 * flat + 5, 20, '#fff'); } else if (T.rip) p.line(T.rip, '#dc3f38', 3.5);
  if (T.hole && !well && !has('patch')) { p.ball(-22, 64, 19, 16, INK); p.dot(-22, 66, 11, 8, '#fff'); } if (T.hole && has('patch')) p.at(-22, 64, () => { p.box(-26, -26, 52, 52, 8, '#4a7bd0'); p.path('M0 -16l5 10 11 1-8 8 2 11-10-5-10 5 2-11-8-8 11-1z', '#ffd66b'); }, { rot: -.08 });
  if (T.zip) { const z = well ? 1 : s.zip; if (z < 1) p.path(`M-${17 * (1 - z)} 12Q0 60 0 100Q0 60 ${17 * (1 - z)} 12Z`, '#fff3c4'); p.line([[0, 8], [0, 104]], '#8c93b8', 7, [3, 5]); p.box(-7, 96 - 86 * z, 14, 20, 5, '#ffd23a', '#b97a05', 2.5); }
  if (T.label && !gone('label') && !well) p.at(74, 84, () => { p.box(0, -8, 36, 20, 3, '#fff', '#b9b2cc', 2); p.line([[7, -2], [27, -2]], '#b9b2cc', 2.5); p.line([[7, 5], [21, 5]], '#b9b2cc', 2.5); }, { rot: Math.sin(t * 5) * .16 });
  if (T.leak && !well && !s.off.has('leak')) for (let i = 0; i < 2; i++) { const q = (t * 1.3 + i * .5) % 1; p.dot(40 + q * 26, 76 + q * q * 50, 4, 5, '#6fc6ff'); }
  // arms
  if (k !== 'octopus') for (const q of [-1, 1]) { const up = s.wave && q > 0 ? -1.7 + Math.sin(t * 11) * .35 : s.hug ? .5 : -.05 + Math.sin(t * 2 + q) * .06 - m * .25; p.at(q * (k === 'robot' ? 64 : 56), k === 'giraffe' ? 34 : 20, () => { if (k === 'robot') { p.box(0, -9, 48, 18, 9, D); p.dot(50, 0, 14, 14, C); p.dot(56, 0, 7, 7, '#fff8'); } else p.ball(k === 'penguin' || k === 'duck' ? 20 : 25, 4, k === 'mouse' ? 26 : 34, k === 'penguin' ? 13 : 18, k === 'panda' ? pale(q < 0 ? 4 : 5) : k === 'ladybird' ? D : C, 0, fur); }, { sx: q, sy: 1, rot: q * (.55 + up) }); }
  // neck things
  if (T.wears === 'bow') p.at(0, 2, () => { p.path('M0 0L-30 -17Q-36 0 -30 17ZM0 0L30 -17Q36 0 30 17Z', T.w, INK + '40', 2); p.dot(0, 0, 8, 8, T.w); p.dot(-2, -2, 3, 3, '#fff8'); });
  if (T.wears === 'scarf') { p.path('M-46 -6Q0 22 46 -6L44 14Q0 38 -44 14Z', T.w); p.at(26, 14, () => p.path('M-10 0L10 -2L14 46L-8 48Z', T.w), { rot: Math.sin(t * 2) * .08 }); p.path('M-38 6Q0 28 38 6', null, '#ffffff70', 4); }
  if (T.wears === 'bandana') p.path('M-44 -4Q0 16 44 -4L0 42Z', T.w, INK + '30', 2);
  // head
  const hy = k === 'giraffe' ? -80 : -66, tilt = (well || m > .7 ? Math.sin(t * 2.4) * .06 : Math.sin(t * 1.1) * .03 + (1 - m) * .05) + ((T.id === 'gerald' || T.stiffNeck) && !well && m < .6 ? -.3 : 0);
  p.at(0, hy + 40, () => { c.translate(0, -40 + (1 - m) * 4 + Math.sin(t * 2) * 1.5); head(); }, { rot: tilt });
  if (damp > .05) for (let i = 0; i < 7; i++) { const q = (t * .8 + i * .37) % 1; c.globalAlpha = damp * (1 - q); p.dot(-70 + i * 23, -60 + (i * 31) % 120 + q * 60, 4, 6, '#6fb9f2'); c.globalAlpha = 1; }
  c.restore();

  function head() {
    const ear = (x, y, rx, ry, col, inn, rot = 0) => { p.ball(x, y, rx, ry, col, rot, fur); if (inn) p.dot(x, y + ry * .1, rx * .55, ry * .6, inn, rot); };
    if (k === 'bear' || k === 'lion' || k === 'tiger' || k === 'otter' || k === 'sloth') { ear(-44, -46, 21, 21, C, L); ear(44, -46, 21, 21, C, L); }
    if (k === 'koala') { ear(-56, -24, 30, 30, C, '#fff'); ear(56, -24, 30, 30, C, '#fff'); }
    if (k === 'sheep') { ear(-58, -12, 22, 12, D, null, -.3); ear(58, -12, 22, 12, D, null, .3); }
    if (k === 'pig') { ear(-42, -46, 18, 22, C, L, -.4); ear(42, -46, 18, 22, C, L, .4); }
    if (k === 'deer') { ear(-48, -32, 22, 12, C, L, -.4); ear(48, -32, 22, 12, C, L, .4); for (const q of [-1, 1]) p.path(`M${q * 18} -48L${q * 26} -88M${q * 22} -70L${q * 40} -80`, null, D, 7); }
    if (k === 'bee') for (const q of [-1, 1]) { p.curve(q * 14, -44, q * 22, -74, q * 34, -76, D, 5); p.dot(q * 36, -77, 7, 7, D); }
    if (k === 'panda') { ear(-50, -48, 23, 22, pale(2)); ear(50, -48, 23, 22, pale(3)); }
    if (k === 'hippo') { ear(-42, -48, 14, 15, C, L); ear(42, -48, 14, 15, C, L); }
    if (k === 'mouse') { ear(-52, -42, 32, 32, C, L); ear(52, -42, 32, 32, C, L); }
    if (k === 'monkey') { ear(-62, -4, 20, 22, C, L); ear(62, -4, 20, 22, C, L); }
    if (k === 'rabbit') for (const q of [-1, 1]) p.at(q * 24, -44, () => { p.ball(0, -42, 17, 50, C, 0, true); p.dot(0, -38, 8, 36, '#ffc9d8'); }, { rot: q * .16 + Math.sin(t * 2.2 + q) * .05 + (q > 0 ? (1 - m) * .5 : 0) });
    if (k === 'elephant') for (const q of [-1, 1]) p.at(q * 48, -4, () => { p.ball(q * 32, 0, 42, 48, C, 0, true); p.dot(q * 32, 2, 27, 33, L); }, { rot: q * Math.sin(t * 3) * .08 });
    if (['cat', 'fox', 'unicorn'].includes(k)) for (const q of [-1, 1]) p.at(q * 36, -40, () => { p.path('M-22 14Q-10 -30 6 -38Q22 -14 24 18Z', C, C, 6); p.path('M-9 8Q-3 -14 5 -22Q12 -6 13 10Z', k === 'cat' ? '#ffc9b8' : k === 'fox' ? INK : L); }, { sx: q, sy: 1 });
    if (k === 'giraffe') for (const q of [-1, 1]) { p.line([[q * 16, -42], [q * 20, -72]], C, 9); p.ball(q * 20, -76, 9, 9, D); p.ball(q * 58, -22, 20, 11, C, q * -.3, true); }
    if (k === 'owl') for (const q of [-1, 1]) p.at(q * 38, -38, () => p.path('M-14 12L10 -30L20 14Z', D, D, 6), { sx: q, sy: 1 });
    if (k === 'frog') for (const q of [-1, 1]) p.ball(q * 30, -44, 24, 23, C);
    if (k === 'dragon') for (const q of [-1, 1]) p.at(q * 34, -44, () => p.path('M-9 6Q-4 -26 14 -34Q14 -10 10 8Z', '#ffe9b8', D, 3), { sx: q, sy: 1 });
    if (k === 'ladybird') for (const q of [-1, 1]) { p.curve(q * 14, -40, q * 20, -74, q * 40, -76 + Math.sin(t * 3 + q) * 4, D, 5); p.ball(q * 42, -77, 8, 8, C); }
    if (k === 'robot') { p.line([[0, -46], [0, -72]], D, 6); p.ball(0, -78, 10, 10, Math.sin(t * 5) > 0 ? '#ff6b6b' : '#c94040'); p.box(-60, -46, 120, 88, 22, C); p.box(-60, -46, 120, 24, 22, '#ffffff38'); p.box(-46, -28, 92, 44, 18, INK); p.dot(-66, -4, 8, 14, D); p.dot(66, -4, 8, 14, D); }
    else p.ball(0, 0, k === 'octopus' ? 72 : k === 'giraffe' ? 46 : 62, k === 'octopus' ? 66 : k === 'giraffe' ? 42 : k === 'frog' ? 50 : 54, k === 'hedgehog' ? C : k === 'ladybird' ? D : C, 0, fur && k !== 'hedgehog');
    if (k === 'dog') { p.dot(28, -14, 24, 24, D); for (const q of [-1, 1]) { const loose = T.ear && q > 0 && !has('ear'); p.at(q * 50, loose ? -24 : -34, () => { p.ball(q * 12, 28, 19, 38, D, q * -.2, true); if (loose) p.line([[0, -6], [3, 4], [-3, 12]], '#fff', 3); }, { rot: loose ? 1.1 + Math.sin(t * 4) * .12 : q * wag * .4 }); } }
    if (k === 'penguin') { p.dot(-20, 4, 26, 32, L); p.dot(20, 4, 26, 32, L); }
    if (k === 'owl') { p.dot(-24, -2, 28, 28, L); p.dot(24, -2, 28, 28, L); }
    if (k === 'monkey') { p.dot(-20, -6, 24, 24, L); p.dot(20, -6, 24, 24, L); p.dot(0, 22, 36, 26, L); p.path('M-14 -48Q-6 -66 6 -60Q-2 -56 4 -50Q14 -62 22 -52Q12 -50 8 -44Z', C); }
    if (k === 'fox') { p.path('M-60 6Q-30 -6 0 24Q30 -6 60 6Q50 50 0 54Q-50 50 -60 6Z', L); }
    if (k === 'cat' || k === 'tiger') for (const x of [-18, 0, 18]) p.line([[x, -50], [x * .8, -32]], D, 6);
    if (k === 'sloth') { p.dot(-26, 0, 22, 18, D, .2); p.dot(26, 0, 22, 18, D, -.2); }
    if (k === 'sheep') for (const x of [-20, 0, 20]) p.ball(x, -44, 18, 16, C, 0, true);
    if (k === 'whale') { p.curve(0, -52, -12, -78, -26, -74, '#8fe8ff', 6); p.curve(0, -52, 12, -78, 26, -74, '#8fe8ff', 6); }
    if (k === 'hedgehog') p.ball(0, 6, 50, 44, L);
    if (k === 'duck') p.path('M-8 -50Q-20 -78 2 -72Q-2 -64 6 -66Q22 -78 20 -56Q14 -50 8 -48Z', C);
    if (k === 'panda') { p.dot(-28, 0, 20, 24, pale(0), .4); p.dot(28, 0, 20, 24, pale(1), -.4); }
    if (k === 'hippo' || k === 'pig') p.ball(0, 26, k === 'pig' ? 28 : 56, k === 'pig' ? 20 : 34, L); if (['bear', 'lion', 'dog', 'unicorn', 'giraffe', 'tiger', 'otter', 'deer', 'koala', 'sloth'].includes(k)) p.dot(0, 22, k === 'giraffe' ? 32 : 30, 22, ['bear', 'lion', 'tiger', 'otter', 'deer', 'koala', 'sloth'].includes(k) ? L : '#fff'); if (k === 'dino' || k === 'dragon' || k === 'turtle') p.dot(0, 24, 40, 22, L);
    // eyes
    const ey = k === 'frog' ? -46 : k === 'robot' ? -6 : k === 'giraffe' ? -10 : -4, ex = k === 'frog' ? 30 : k === 'giraffe' ? 20 : k === 'owl' || k === 'penguin' ? 23 : 27, blink = (t * .8 + T.id.length * .7) % 3.6 < .13, happy = m > .85, lx = s.look?.[0] ?? 0, ly = s.look?.[1] ?? 0;
    for (const q of [-1, 1]) { const x = q * ex;
      if (T.eye && q > 0 && !has('eye')) { if (!gone('eye')) { p.curve(x, ey, x + 8, ey + 14, x + 4 + Math.sin(t * 3) * 5, ey + 28, '#fff', 3); button(x + 4 + Math.sin(t * 3) * 5, ey + 32, 11, INK); } else p.line([[x - 6, ey - 6], [x + 6, ey + 6]], '#fff', 3); continue; }
      if (T.eye && q > 0) { button(x, ey, 13, '#3f9fdc'); continue; }
      if (k === 'robot') { p.dot(x + lx * 4, ey + ly * 3, 9, blink ? 2 : 9, happy ? '#7ff0c0' : '#ffd66b'); continue; }
      if (k === 'frog' || k === 'owl' || k === 'ladybird') p.dot(x, ey, 16, 16, '#fff');
      if (blink || happy && k !== 'frog' && k !== 'owl') { p.curve(x - 9, ey + (happy ? 4 : 0), x, ey + (happy ? -9 : 5), x + 9, ey + (happy ? 4 : 0), k === 'panda' && (s.paint[0] ?? 1) > .5 || k === 'ladybird' && !blink && 0 ? '#fff' : INK, 5); continue; }
      p.dot(x + lx * 3, ey + ly * 3, 9.5, 11, INK); p.dot(x + lx * 3 + 3.5, ey + ly * 3 - 4, 3.6, 3.6, '#fff'); p.dot(x + lx * 3 - 3, ey + ly * 3 + 4, 1.8, 1.8, '#ffffffb0');
      if (m < .6) p.line([[x - q * 10, ey - 20 + (1 - m) * 1], [x + q * 8, ey - 16 + (1 - m) * 5]], k === 'ladybird' ? '#fff' : INK, 3.6); }
    if (T.wears === 'glasses' || (T.id === 'hoot' || T.needsGlasses) && has('glasses')) for (const q of [-1, 1]) { c.lineWidth = 4.5; c.strokeStyle = '#dc3f38'; c.fillStyle = '#ffffff30'; c.beginPath(); c.arc(q * ex, ey, 19, 0, 7); c.fill(); c.stroke(); p.line([[q * 5, ey], [0, ey - 3]], '#dc3f38', 4.5); }
    // noses and mouths
    const my = k === 'frog' ? 10 : k === 'giraffe' ? 24 : 28, open = s.talk ? Math.abs(Math.sin(t * 13)) * 9 + 2 : s.ahh ? 14 : 0;
    if (k === 'elephant') { const lift = m * 16 + (s.talk ? Math.sin(t * 14) * 5 : 0); c.strokeStyle = C; c.lineWidth = 27; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 14); c.bezierCurveTo(0, 54, 8, 66, 34, 58 - lift); c.stroke(); for (const q of [0, 1, 2]) p.curve(-11 + q * 3, 30 + q * 11, 0 + q * 3, 35 + q * 11, 12 + q * 3, 29 + q * 11, D, 2.5); mouth(-20, 30, 10); }
    else if (k === 'penguin' || k === 'owl') { p.path('M-13 12Q0 4 13 12L0 32Z', '#ff9d2e', '#d97612', 2.5); if (open) p.dot(0, 30, 6, open * .6, '#a83240'); }
    else if (k === 'duck') { p.ball(0, 24, 34, 11 + open * .3, '#ff9d2e'); p.curve(-27, 24, 0, 24 + m * 10, 27, 24, '#c96a0a', 3); if (open) p.dot(0, 32, 18, open * .6, '#a83240'); }
    else { if (k === 'hippo' || k === 'pig') { p.dot(k === 'pig' ? -9 : -18, k === 'pig' ? 22 : 14, 5.5, 5, D); p.dot(k === 'pig' ? 9 : 18, k === 'pig' ? 22 : 14, 5.5, 5, D); mouth(0, 38, 18); } else if (k === 'frog') mouth(0, 6, 30); else if (k === 'dino' || k === 'dragon' || k === 'turtle') { p.dot(-9, 16, 3.5, 3, D); p.dot(9, 16, 3.5, 3, D); mouth(0, 28, 17); } else if (k === 'octopus' || k === 'ladybird' || k === 'whale' || k === 'bee') mouth(0, 20, 16, k === 'ladybird' ? '#fff' : INK); else if (k === 'robot') { p.box(-22, 22, 44, 12, 5, INK); for (let i = 0; i < 5; i++) p.box(-19 + i * 8, 28 - (s.talk ? Math.abs(Math.sin(t * 15 + i)) * 5 : m * 2 + 1), 5, 4 + (s.talk ? Math.abs(Math.sin(t * 15 + i)) * 5 : 1), 1, '#7ff0c0'); } else { const n = { cat: '#f28bb2', rabbit: '#f28bb2', mouse: '#e8607c', hedgehog: INK, fox: INK, unicorn: '#e79ac2', koala: '#3a3a54', sheep: '#ff8fb8', tiger: '#ff7a93' }[k] ?? '#4a2c22'; if (k !== 'monkey') p.ball(0, my - 14, k === 'koala' ? 11 : k === 'fox' || k === 'hedgehog' ? 9 : 10, k === 'koala' ? 14 : 7, n); else { p.dot(-5, 12, 2.5, 2, D); p.dot(5, 12, 2.5, 2, D); } mouth(0, my, k === 'monkey' ? 20 : 12); } }
    if (['cat', 'mouse', 'rabbit', 'fox', 'tiger', 'otter'].includes(k)) for (const q of [-1, 1]) for (const i of [0, 1]) p.line([[q * 30, 20 + i * 9], [q * 60, 14 + i * 14]], k === 'fox' ? '#c9b8b0' : '#ffffffd0', 2.6);
    for (const q of [-1, 1]) { c.globalAlpha = .25 + m * .4; p.dot(q * 42, 20, 10, 7, k === 'penguin' ? '#ffb0c4' : '#ff7d94'); c.globalAlpha = 1; }
    if (k === 'unicorn') { T.hair.forEach((h, i) => p.ball(-16 + i * 14, -46 + Math.abs(i - 1) * 4, 15, 13, h)); if (has('horn')) { p.path('M-13 -50L0 -104L13 -50Q0 -44 -13 -50Z', '#ffd66b', '#d99a10', 2.5); p.path('M-9 -64L8 -70M-6 -78L6 -83', null, '#d99a10', 3); } }
    if (T.wears === 'hat') p.at(-4, -52, () => { p.path('M-38 8Q-34 -34 0 -36Q34 -34 38 8Z', T.w); p.box(-42, 0, 84, 15, 8, '#fff'); p.ball(0, -40, 12, 12, '#fff', 0, true); }, { rot: -.08 });
    if (T.wears === 'crown') p.at(0, -56, () => p.path('M-26 6L-30 -20L-12 -6L0 -26L12 -6L30 -20L26 6Z', T.w || '#ffd23a', '#c98a10', 2.5));
    if (T.wears === 'flower') p.at(32, -46, () => { for (let i = 0; i < 5; i++) p.dot(Math.cos(i * 1.257) * 10, Math.sin(i * 1.257) * 10, 7, 7, T.w || '#ff8fc4'); p.dot(0, 0, 6, 6, '#ffd23a'); });
    if (T.wears === 'leaf') p.at(34, -48, () => leaf(0, 0, .5));
    if (T.smoke && !well && m < .8) for (let i = 0; i < 5; i++) { const q = (t * .5 + i * .2) % 1; c.globalAlpha = (1 - q) * .5; p.dot((i % 2 ? 52 : -52) + Math.sin(t * 2 + i) * 8, -10 - q * 74, 6 + q * 15, 6 + q * 15, '#8f8aa8'); c.globalAlpha = 1; }
    if (T.bump && !well && m < .97) p.ball(34, -46, 15, 14, '#f0708a'); if (T.leaves && !well) { if (!gone('leaf0')) leaf(-66, -34, -.6); if (!gone('leaf1')) leaf(70, -18, .7); }
  }
  function mouth(x, y, w, col = INK) { const open = s.talk ? Math.abs(Math.sin(t * 13)) * w * .55 + 2 : s.ahh ? w : 0; if (open) { p.dot(x, y + open * .4, w * .62, open * .8, '#8a2438'); p.dot(x, y + open * .85, w * .36, open * .36, '#ff8fa0'); } else p.curve(x - w * .7, y + (1 - m) * 6, x, y + (m - .45) * w * 1.3, x + w * .7, y + (1 - m) * 6, col, 4); }
  function button(x, y, r, col) { p.ball(x, y, r, r, col); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) p.dot(x + a * r * .32, y + b * r * .32, r * .14, r * .14, '#fff'); }
  function leaf(x, y, r) { p.at(x, y, () => { p.path('M0 14C-16 0 -10 -20 0 -28C10 -20 16 0 0 14Z', '#7fc24a', '#4d8a2f', 2.5); p.line([[0, 18], [0, -18]], '#4d8a2f', 2.5); }, { rot: r + Math.sin(t * 2) * .1 }); }
}
