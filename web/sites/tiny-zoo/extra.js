// Thirty-two more microscope slides (16 -> 48 slides total!).
// Each specimen draws around (0,0) at ~100px radius, matching site.js and more.js.
const dot = (c, x, y, r, f) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
const line = (c, k, w, ...pts) => { c.strokeStyle = k; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); };
const oval = (c, x, y, a, b, f, k, w = 2, r = 0) => { c.beginPath(); c.ellipse(x, y, a, b, r, 0, 7); if (f) { c.fillStyle = f; c.fill(); } if (k) { c.strokeStyle = k; c.lineWidth = w; c.stroke(); } };
const hex = (c, x, y, r, f, k, w = 2.5) => { c.beginPath(); for (let i = 0; i < 6; i++) c.lineTo(x + Math.cos(i * 1.0472) * r, y + Math.sin(i * 1.0472) * r); c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (k) { c.strokeStyle = k; c.lineWidth = w; c.stroke(); } };
const S = Math.sin, C = Math.cos, TAU = 6.2832;

export const DRAW3 = {
  denticle(c, t, i) {
    c.fillStyle = i % 2 ? '#8ba2b8' : '#7a94ae'; c.strokeStyle = '#3d5268'; c.lineWidth = 2.5;
    c.beginPath(); c.moveTo(0, -48); c.lineTo(28, -8); c.lineTo(18, 44); c.lineTo(0, 34); c.lineTo(-18, 44); c.lineTo(-28, -8); c.closePath(); c.fill(); c.stroke();
    for (const x of [-12, 0, 12]) line(c, '#d8e8f8', 2.5, [x, -26 + Math.abs(x) * .6], [x * .7, 34]);
  },
  setae(c, t) {
    line(c, '#c4a882', 6, [0, 56], [0, 8]);
    for (let i = -3; i <= 3; i++) {
      const w = S(t * 2.5 + i) * 3, x = i * 14, y = -28 - (3 - Math.abs(i)) * 5;
      line(c, '#d8be98', 3, [0, 10], [x * .6, -8], [x + w, y]);
      oval(c, x + w, y - 6, 6, 4, '#f0dfc4', '#8a6f4c', 1.5, i * .15);
    }
  },
  spatula(c, t) {
    for (let i = 0; i < 7; i++) {
      const a = i / 7 * TAU + S(t * .8) * .05, x = C(a) * 28, y = S(a) * 28;
      line(c, '#b89a70', 2.5, [0, 0], [x, y]);
      oval(c, x * 1.25, y * 1.25, 10, 6, '#f2e0c4', '#8a6f4c', 2, a);
    }
    dot(c, 0, 0, 10, '#c8aa80');
  },
  lotusbump(c, t, i) {
    oval(c, 0, 0, 26, 26, '#58a848', '#2f6e28', 3);
    oval(c, -4, -4, 15, 15, '#76c860');
    for (let k = 0; k < 8; k++) { const a = k / 8 * TAU + i; dot(c, C(a) * 18, S(a) * 18, 3, '#c8f4b0'); }
  },
  waterbead(c, t) {
    const r = 42 + S(t * 2) * 1.5;
    dot(c, 0, 0, r, '#bfefffcc'); c.strokeStyle = '#6cc0e0'; c.lineWidth = 2.5; c.stroke();
    oval(c, -14, -14, 12, 7, '#ffffffdd', null, 0, -.5);
    dot(c, 14, 16, 4, '#ffffff88');
  },
  barb(c, t, i) {
    const col = ['#6e523c', '#8a694c', '#58402e'][i % 3];
    line(c, col, 9, [-64, 0], [64, 0]);
    for (let x = -52; x <= 52; x += 13) {
      line(c, '#b89878', 2.2, [x, -3], [x + 12, -32]);
      line(c, '#9a7a5c', 2.2, [x, 3], [x - 10, 32]);
      dot(c, x + 12, -32, 2.5, '#d8b896');
    }
  },
  hooklet(c) {
    line(c, '#8a694c', 6, [-54, 14], [54, 14]);
    for (let x = -40; x <= 40; x += 20) {
      c.strokeStyle = '#b8946e'; c.lineWidth = 3.5; c.beginPath(); c.moveTo(x, 12); c.lineTo(x, -18); c.arc(x + 9, -18, 9, Math.PI, .2); c.stroke();
    }
  },
  velcrohook(c) {
    line(c, '#4a5a8a', 8, [-56, 36], [56, 36]);
    for (const x of [-34, 0, 34]) {
      c.strokeStyle = '#5a6ea8'; c.lineWidth = 6; c.lineCap = 'round';
      c.beginPath(); c.moveTo(x, 34); c.lineTo(x, -14); c.arc(x + 14, -14, 14, Math.PI, .35); c.stroke();
    }
  },
  velcroloop(c, t) {
    c.strokeStyle = '#e06a8a'; c.lineWidth = 5; c.lineCap = 'round';
    for (const x of [-32, 0, 32]) {
      c.beginPath(); c.moveTo(x - 12, 34); c.bezierCurveTo(x - 24, -34, x + 24, -34, x + 12, 34); c.stroke();
    }
    line(c, '#a83e5c', 7, [-56, 36], [56, 36]);
  },
  silkstrand(c, t) {
    line(c, '#e8f4ffaa', 3.5, [-74, -8], [0, S(t * 2) * 3], [74, 8]);
    for (let x = -56; x <= 56; x += 28) {
      oval(c, x, x * .11 + S(t * 2) * 2, 11, 8, '#c8eeffcc', '#8ac4e0', 2);
      dot(c, x - 3, x * .11 - 2, 3, '#fff');
    }
  },
  gluedrop(c, t) {
    line(c, '#e8f4ff99', 2.5, [-66, 0], [66, 0]);
    oval(c, 0, 0, 26 + S(t * 2) * 2, 20, '#d6f4ffcc', '#7eb8d8', 2.5);
    oval(c, -8, -6, 8, 4, '#ffffffcc', null, 0, -.3);
  },
  sorus(c, t) {
    dot(c, 0, 0, 44, '#c8923acc'); c.strokeStyle = '#8a5a18'; c.lineWidth = 2.5; c.stroke();
    for (let i = 0; i < 14; i++) {
      const a = i * 2.4 + t * .08, r = Math.sqrt(i / 14) * 32;
      oval(c, C(a) * r, S(a) * r, 8, 6, '#e8b84e', '#7a4d12', 1.8, a);
    }
  },
  fernspore(c, t) {
    oval(c, 0, 0, 28, 22, '#d89a2c', '#7a4e10', 2.5, S(t) * .1);
    for (let i = 0; i < 8; i++) dot(c, C(i * .8) * 14, S(i * .8) * 10, 3, '#f4ca6a');
  },
  mossspore(c, t) {
    dot(c, 0, 0, 26, '#8ac04a'); c.strokeStyle = '#4e7a22'; c.lineWidth = 2.5; c.stroke();
    for (let i = 0; i < 9; i++) dot(c, C(i * 2.4) * 13, S(i * 2.4) * 13, 3.2, '#bfe678');
  },
  peristome(c, t) {
    const spread = 1 + S(t * 1.2) * .15;
    dot(c, 0, 0, 20, '#6a4a24');
    for (let i = 0; i < 16; i++) {
      const a = i / 16 * TAU;
      c.fillStyle = i % 2 ? '#d86a3a' : '#f09454';
      c.beginPath(); c.moveTo(C(a - .15) * 18, S(a - .15) * 18); c.lineTo(C(a) * 58 * spread, S(a) * 58 * spread); c.lineTo(C(a + .15) * 18, S(a + .15) * 18); c.closePath(); c.fill();
    }
  },
  hairscale(c) {
    c.fillStyle = '#8a5e3c'; c.fillRect(-68, -26, 136, 52);
    c.strokeStyle = '#5a381e'; c.lineWidth = 2.5;
    for (let x = -56; x <= 56; x += 18) {
      c.beginPath(); c.moveTo(x, -26); c.quadraticCurveTo(x + 10, 0, x, 26); c.stroke();
    }
    line(c, '#c8986e66', 5, [-66, -12], [66, -12]);
  },
  splitend(c) {
    line(c, '#7a5234', 18, [-64, 0], [0, 0]);
    line(c, '#7a5234', 10, [0, 0], [56, -24]);
    line(c, '#8a6040', 8, [0, 0], [58, 20]);
    line(c, '#9a704c', 4, [20, 8], [56, 36]);
  },
  papilla(c, t, i) {
    c.fillStyle = '#f28ca0'; c.strokeStyle = '#b44860'; c.lineWidth = 2.5;
    c.beginPath(); c.moveTo(-22, 34); c.quadraticCurveTo(-18, -16, 14, -44); c.quadraticCurveTo(22, -6, 18, 34); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#ffd2dc'; c.beginPath(); c.moveTo(-6, 14); c.quadraticCurveTo(0, -14, 11, -30); c.quadraticCurveTo(10, -4, 6, 14); c.closePath(); c.fill();
  },
  proboscis(c, t) {
    c.strokeStyle = '#5a3c2a'; c.lineWidth = 10; c.lineCap = 'round';
    c.beginPath(); for (let i = 0; i < 60; i++) { const a = i * .22 + S(t) * .05, r = 6 + i * .95; i ? c.lineTo(C(a) * r, S(a) * r) : c.moveTo(r, 0); } c.stroke();
    c.strokeStyle = '#d4a86a'; c.lineWidth = 3; c.setLineDash([4, 5]); c.stroke(); c.setLineDash([]);
  },
  nectardrop(c, t) {
    dot(c, 0, 0, 26 + S(t * 2) * 1.5, '#ffcf4acc'); c.strokeStyle = '#d48a10'; c.lineWidth = 2.5; c.stroke();
    dot(c, -8, -8, 6, '#fff8d0');
  },
  ommatidium(c, t, i) {
    hex(c, 0, 0, 26, ['#c83848', '#d94854', '#b42e3e'][i % 3], '#5a121c', 2.5);
    dot(c, -6, -6, 6, '#ff9aa4aa');
    dot(c, -8, -8, 2.5, '#fff');
  },
  wingvein(c) {
    c.fillStyle = '#dceeff55'; c.fillRect(-70, -44, 140, 88);
    line(c, '#5a4e44', 4, [-70, -20], [0, -6], [70, -24]);
    line(c, '#5a4e44', 3.5, [-70, 24], [10, 8], [70, 18]);
    line(c, '#5a4e44', 2.5, [0, -6], [10, 8]);
    for (let x = -56; x <= 56; x += 18) oval(c, x, -12, 8, 3, '#7a6858', null, 0, -.3);
  },
  wingfringe(c, t) {
    line(c, '#5a4e44', 4, [-66, 16], [66, 16]);
    for (let x = -54; x <= 54; x += 12) oval(c, x, -8 + S(t * 3 + x) * 2, 4, 24, '#8a7a6a99', '#5a4e44', 1.2, .12);
  },
  waxhex(c, t, i) {
    hex(c, 0, 0, 34, i % 5 === 0 ? '#f0a828' : '#f7d872', '#b87e14', 4);
    if (i % 5 === 0) oval(c, -6, -6, 10, 6, '#fff0a888', null, 0, -.4);
  },
  pollenpack(c) {
    hex(c, 0, 0, 34, '#e69820', '#9a5e08', 3.5);
    for (let i = 0; i < 12; i++) dot(c, C(i * 2.4) * (6 + i * 1.4), S(i * 2.4) * (6 + i * 1.4), 5, i % 2 ? '#ffd23a' : '#f0b024');
  },
  coccolith(c, t) {
    c.save(); c.rotate(t * .12);
    dot(c, 0, 0, 42, '#f4f4ee'); c.strokeStyle = '#aeb4b8'; c.lineWidth = 2.5; c.stroke();
    for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; line(c, '#9aa2a8', 2.2, [C(a) * 16, S(a) * 16], [C(a) * 41, S(a) * 41]); }
    dot(c, 0, 0, 15, '#dce0e2'); c.stroke();
    c.restore();
  },
  chalkgrain(c, t, i) {
    c.fillStyle = '#f8f8f4cc'; c.strokeStyle = '#b4b8bc'; c.lineWidth = 2;
    c.beginPath(); for (let k = 0; k < 6; k++) c.lineTo(C(k * 1.05 + i) * (20 + (k * 7) % 10), S(k * 1.05 + i) * (18 + (k * 5) % 8)); c.closePath(); c.fill(); c.stroke();
  },
  ashshard(c, t, i) {
    c.fillStyle = '#707684cc'; c.strokeStyle = '#3a3f4a'; c.lineWidth = 2.5;
    c.beginPath(); c.moveTo(-42, -16); c.lineTo(28, -32); c.lineTo(44, 14); c.lineTo(4, 34); c.lineTo(-34, 20); c.closePath(); c.fill(); c.stroke();
    dot(c, -8, -4, 7, '#a8b0be'); dot(c, 16, 8, 5, '#a8b0be');
  },
  pumicebubble(c) {
    oval(c, 0, 0, 40, 32, '#989ea8cc', '#505660', 2.5);
    for (const [x, y, r] of [[-16, -8, 10], [10, -10, 8], [14, 10, 9], [-8, 12, 7], [2, 0, 5]]) dot(c, x, y, r, '#e8ecf2');
  },
  spongepore(c, t, i) {
    c.strokeStyle = '#e8c448'; c.lineWidth = 10; c.lineCap = 'round';
    c.beginPath(); c.arc(0, 0, 34, 0, TAU); c.stroke();
    line(c, '#d0a828', 8, [-32, -12], [0, -34], [32, -10]);
    line(c, '#f4d86a', 6, [-26, 20], [18, 26]);
  },
  soapmicro(c, t) {
    oval(c, 0, 0, 24, 24, '#e0f8ff88', '#ffffff', 2.5);
    dot(c, -8, -8, 5, '#ffffffdd');
  },
  cottontwist(c, t, i) {
    c.strokeStyle = ['#eef4fa', '#dce8f6', '#fff2e8'][i % 3]; c.lineWidth = 14; c.lineCap = 'round';
    c.beginPath(); for (let x = -90; x <= 90; x += 10) c.lineTo(x, S(x * .06 + i) * 14); c.stroke();
    c.strokeStyle = '#9aaec4'; c.lineWidth = 2;
    for (let x = -72; x <= 72; x += 24) line(c, '#9aaec4', 2, [x - 6, -8], [x + 6, 8]);
  },
  lintspeck(c, t, i) {
    c.strokeStyle = ['#4880c8', '#d85068', '#52a878'][i % 3]; c.lineWidth = 4; c.beginPath();
    for (let k = 0; k < 10; k++) c.lineTo(C(k * 1.3 + i) * 24, S(k * 1.7 + i) * 20); c.stroke();
  },
  woolfibre(c, t, i) {
    c.strokeStyle = ['#e8dcc8', '#d8c4a8', '#f4ece0'][i % 3]; c.lineWidth = 16; c.lineCap = 'round';
    c.beginPath(); for (let x = -90; x <= 90; x += 12) c.lineTo(x, S(x * .08 + i) * 22); c.stroke();
    c.strokeStyle = '#a8947a'; c.lineWidth = 2;
    for (let x = -75; x <= 75; x += 15) { const y = S(x * .08 + i) * 22; line(c, '#a8947a', 2, [x, y - 7], [x + 5, y + 7]); }
  },
  woolcrimp(c, t, i) {
    c.strokeStyle = '#c85a6a'; c.lineWidth = 9; c.lineCap = 'round';
    c.beginPath(); for (let x = -74; x <= 74; x += 8) c.lineTo(x, S(x * .14 + i) * 22); c.stroke();
  },
  woodfibre(c, t, i) {
    c.strokeStyle = '#e8dec8'; c.lineWidth = 11; c.lineCap = 'round';
    line(c, '#e8dec8', 11, [-86, -18], [86, 18]);
    line(c, '#d8ccb4', 9, [-70, 34], [74, -30]);
    line(c, '#c4b89c', 2, [-80, -16], [80, 16]);
  },
  inkdot(c, t, i) {
    for (let k = 0; k < 5; k++) dot(c, C(k * 1.4 + i) * 14, S(k * 1.4 + i) * 14, 9 + k % 3 * 3, '#22283acc');
  },
  graphitesheet(c) {
    for (const [x, y] of [[0, 0], [34, 0], [-34, 0], [17, 29], [-17, 29], [17, -29], [-17, -29]]) hex(c, x, y, 19, '#4a5264cc', '#222834', 2.5);
  },
  claygrain(c, t, i) {
    oval(c, 0, 0, 24, 15, '#b89a7a', '#7a5e44', 2, i);
  },
  rustflake(c, t, i) {
    c.fillStyle = ['#c84e24', '#de6a2e', '#9a3618'][i % 3]; c.strokeStyle = '#6a220e'; c.lineWidth = 2;
    c.beginPath(); for (let k = 0; k < 7; k++) c.lineTo(C(k * .9 + i) * (24 + (k * 11) % 16), S(k * .9 + i) * (22 + (k * 7) % 14)); c.closePath(); c.fill(); c.stroke();
  },
  ironpit(c) {
    oval(c, 0, 0, 34, 28, '#6e7688', '#3c4250', 3);
    oval(c, 2, 2, 18, 14, '#8a3e1c');
  },
  icecrystal(c) {
    hex(c, 0, 0, 28, '#d8f4ffcc', '#7ec4e8', 2.5);
    line(c, '#fff', 2, [-14, -8], [10, -14]);
  },
  fatglobule(c) {
    dot(c, 0, 0, 22, '#fff4c4dd'); c.strokeStyle = '#e0c678'; c.lineWidth = 2; c.stroke();
    dot(c, -6, -6, 5, '#fff');
  },
  airpocket(c, t) {
    dot(c, 0, 0, 32 + S(t * 2) * 1.5, '#ffffff44'); c.strokeStyle = '#ffffffcc'; c.lineWidth = 3; c.stroke();
    oval(c, -10, -10, 9, 5, '#fff', null, 0, -.5);
  },
  cocoacrystal(c, t, i) {
    c.fillStyle = ['#6e3e24', '#824b2c', '#5a301a'][i % 3]; c.strokeStyle = '#3a1c0e'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(-30, -12); c.lineTo(24, -22); c.lineTo(34, 14); c.lineTo(-22, 22); c.closePath(); c.fill(); c.stroke();
  },
  sugarspeck(c) {
    c.fillStyle = '#fff5dcdd'; c.strokeStyle = '#c8a86a'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(-18, -10); c.lineTo(14, -16); c.lineTo(20, 12); c.lineTo(-14, 16); c.closePath(); c.fill(); c.stroke();
  },
  starchgrain(c, t, i) {
    oval(c, 0, 0, 28, 19, '#f6f2e2dd', '#b8b094', 2.5, i * .4);
    oval(c, -6, 0, 16, 10, null, '#d0c8ae', 1.5, i * .4);
    dot(c, -12, 0, 3, '#a89e80');
  },
  potatocell(c) {
    hex(c, 0, 0, 54, '#f8f0d466', '#b8a878', 3.5);
  },
  chromoplast(c) {
    oval(c, 0, 0, 18, 11, '#e83834', '#9e1c1a', 2);
    dot(c, -5, -2, 3.5, '#ff9488');
  },
  tomatocell(c) {
    hex(c, 0, 0, 56, '#ffd6cc55', '#d66a5c', 3.5);
  },
  spinebarb(c) {
    c.fillStyle = '#d8c47a'; c.strokeStyle = '#8a7632'; c.lineWidth = 2.5;
    c.beginPath(); c.moveTo(-64, -14); c.lineTo(64, 0); c.lineTo(-64, 14); c.closePath(); c.fill(); c.stroke();
    for (let x = -40; x <= 32; x += 18) {
      line(c, '#7a6624', 3, [x, -8 + (x + 40) * .08], [x - 14, -22]);
      line(c, '#7a6624', 3, [x, 8 - (x + 40) * .08], [x - 14, 22]);
    }
  },
  cactuscell(c) {
    hex(c, 0, 0, 32, '#82be6888', '#487a34', 2.5);
    dot(c, 0, 0, 8, '#5a9642');
  },
  nettlehair(c) {
    c.fillStyle = '#dff6eecc'; c.strokeStyle = '#5a9680'; c.lineWidth = 2.5;
    c.beginPath(); c.moveTo(-14, 52); c.lineTo(-4, -36); c.lineTo(4, -36); c.lineTo(14, 52); c.closePath(); c.fill(); c.stroke();
    dot(c, 0, -42, 9, '#b8f0dc'); c.stroke();
    line(c, '#58b454', 4, [-4, 46], [-2, -20], [2, -20], [4, 46]);
  },
  silicatip(c) {
    dot(c, 0, 0, 22, '#e8fcffdd'); c.strokeStyle = '#6ab0c8'; c.lineWidth = 3; c.stroke();
    line(c, '#fff', 3, [-8, -8], [4, -10]);
  },
  basidium(c, t) {
    oval(c, 0, 14, 18, 34, '#eadac0', '#9e845c', 2.5);
    for (const [x, y] of [[-18, -32], [-6, -38], [6, -38], [18, -32]]) {
      line(c, '#9e845c', 2.5, [x * .5, -14], [x, y + 6]);
      oval(c, x, y + S(t * 2 + x) * 1.5, 6, 9, '#7a5238', '#4a2e1c', 1.8);
    }
  },
  mushspore(c) {
    oval(c, 0, 0, 14, 20, '#8a5c3c', '#52321c', 2);
    dot(c, -4, -5, 3, '#c89a74');
  },
  spirogyra(c, t) {
    c.fillStyle = '#d4f2b888'; c.strokeStyle = '#4e8a38'; c.lineWidth = 3;
    c.fillRect(-72, -22, 144, 44); c.strokeRect(-72, -22, 144, 44);
    c.strokeStyle = '#389632'; c.lineWidth = 7; c.lineCap = 'round';
    c.beginPath(); for (let x = -66; x <= 66; x += 6) c.lineTo(x, S(x * .12 + t * .5) * 15); c.stroke();
  },
  desmid(c) {
    for (const f of [-1, 1]) {
      c.fillStyle = '#5eb848cc'; c.strokeStyle = '#2d6e22'; c.lineWidth = 2.5;
      c.beginPath(); c.arc(f * 26, 0, 24, f > 0 ? -1.4 : 1.74, f > 0 ? 1.4 : 4.54); c.lineTo(f * 4, 6); c.lineTo(f * 4, -6); c.closePath(); c.fill(); c.stroke();
    }
    dot(c, 0, 0, 6, '#b8f09c');
  },
  euglena(c, t) {
    c.strokeStyle = '#4a9848'; c.lineWidth = 2.5; c.beginPath();
    for (let i = 0; i < 12; i++) { const x = 42 + i * 4.5, y = S(t * 14 + i * .8) * 7; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
    oval(c, 0, 0, 44, 15, '#6ac858cc', '#367a2c', 2.5);
    for (const x of [-20, -4, 12]) oval(c, x, 0, 9, 5, '#3e9a34');
    dot(c, 32, -4, 4.5, '#e03030');
  },
  nematode(c, t) {
    c.strokeStyle = '#dcd4b8dd'; c.lineWidth = 9; c.lineCap = 'round';
    c.beginPath(); for (let i = -8; i <= 8; i++) c.lineTo(i * 8, S(t * 6 + i * .55) * 18); c.stroke();
    c.strokeStyle = '#8e8468'; c.lineWidth = 2; c.stroke();
  },
  mycelium(c) {
    line(c, '#f4efe2', 4.5, [-66, 20], [-12, 4], [48, -26]);
    line(c, '#f4efe2', 3.5, [-12, 4], [24, 38]);
    line(c, '#f4efe2', 3, [14, -8], [58, 10]);
    line(c, '#f4efe2', 2.5, [-34, 10], [-20, -34]);
  },
  humusgrain(c, t, i) {
    c.fillStyle = '#5c4430cc'; c.strokeStyle = '#3a281a'; c.lineWidth = 2;
    c.beginPath(); for (let k = 0; k < 7; k++) c.lineTo(C(k * .9 + i) * (22 + (k * 9) % 12), S(k * .9 + i) * (18 + (k * 7) % 10)); c.closePath(); c.fill(); c.stroke();
  },
  micrometeorite(c, t) {
    dot(c, 0, 0, 34, '#5a6278'); c.strokeStyle = '#2c3244'; c.lineWidth = 3; c.stroke();
    oval(c, -10, -10, 12, 7, '#a8b8d8aa', null, 0, -.5);
    for (const [x, y, r] of [[10, 8, 5], [-6, 14, 4], [14, -8, 3.5]]) dot(c, x, y, r, '#3c4254');
  },
  olivinegrain(c) {
    hex(c, 0, 0, 26, '#88c454cc', '#4a7a26', 2.5);
    line(c, '#d4f8a8', 3, [-12, -8], [8, -12]);
  },
};

export const SLIDES3 = {
  'Shark skin': { bg: '#2c465e', tile: [68, 76], of: [['denticle', 0, .95, 0, 'Shark denticle', 'A shark\'s skin is covered in tiny tooth-like scales called denticles. Their grooves steer water smoothly past, helping sharks swim fast and silently.']] },
  'Gecko foot': { bg: '#f6efe0', of: [['setae', 12, .95, 0, 'Gecko toe hair', 'Each gecko toe has millions of microscopic branching hairs. They get so close to a wall that tiny atomic attractions hold the whole gecko up!'], ['spatula', 10, .8, 0, 'Gecko tip pad', 'Every single toe hair splits into hundreds of flat spoon-shaped tips, giving geckos grip even on smooth glass.']] },
  'Lotus leaf': { bg: '#32682c', under: [72, 66], of: [['waterbead', 8, 1, 3, 'Rolling water bead', 'Water sits on top of the waxy bumps like a ball on a bed of nails, rolling right off and washing dirt away with it!'], ['lotusbump', 0, 1, 0, 'Lotus wax bump', 'Microscopic bumps coated in wax keep lotus leaves clean and dry even in muddy ponds.']] },
  'Bird feather': { bg: '#f4ecd8', of: [['barb', 10, 1, 0, 'Feather barb', 'Tiny branches sticking out of the main quill. They make the feather light, flat and strong enough to push air.'], ['hooklet', 10, .85, 0, 'Feather hooklet', 'Microscopic hooks zip neighbouring barbs together like Velcro. When a bird preens, it is literally zipping its feathers back up!']] },
  'Velcro tape': { bg: '#eef0f8', of: [['velcrohook', 10, .95, 0, 'Velcro hook', 'Stiff tiny plastic hooks copied from prickly burdock burrs after an engineer noticed them sticking to his dog\'s fur in 1941!'], ['velcroloop', 10, .95, 0, 'Velcro loop', 'Soft fuzzy loops that catch the hooks. Pull them apart and hundreds of tiny snaps make that famous rip sound.']] },
  'Spider silk': { bg: '#1e2c3e', of: [['silkstrand', 10, 1, 0, 'Spider silk thread', 'Weight for weight, spider silk is tougher than steel and stretches like rubber. Spiders spin different kinds of silk for different jobs.'], ['gluedrop', 11, .8, 0, 'Web glue bead', 'Only the spiral threads of an orb web carry sticky glue beads. The spokes are dry so the spider can walk on them safely!']] },
  'Fern leaf': { bg: '#e8f2d4', of: [['sorus', 9, 1, 0, 'Fern spore cluster', 'Those brown dots under a fern leaf are not bugs — they are tiny catapult cases packed with spores!'], ['fernspore', 18, .65, 2, 'Fern spore', 'Ferns do not make seeds or flowers. They fling microscopic spores into the breeze to grow brand-new ferns.']] },
  'Moss capsule': { bg: '#e6edd0', of: [['peristome', 7, 1, 0, 'Moss spore teeth', 'Tiny teeth around the mouth of a moss pod curl open when the air is dry and shut tight when it rains, so spores only fly in dry weather.'], ['mossspore', 18, .65, 3, 'Moss spore', 'One tiny moss pod can launch hundreds of thousands of green dust-sized spores into the wind.']] },
  'Human hair': { bg: '#f8f2ea', of: [['hairscale', 9, 1, 0, 'Hair cuticle scales', 'Every hair on your head is armoured in overlapping scales of keratin, arranged just like tiles on a roof.'], ['splitend', 6, .95, 0, 'Split end', 'When the outer scales wear off at the tip, the inner hair fibres fray apart like an untwisted rope.']] },
  'Cat tongue': { bg: '#ffdce4', tile: [60, 74], of: [['papilla', 0, .95, 0, 'Cat tongue hook', 'A cat\'s scratchy tongue is covered in curved hollow spines made of keratin — the same stuff as fingernails. They work like a built-in comb and carry spit down to the skin!']] },
  'Butterfly straw': { bg: '#fff5dc', of: [['proboscis', 8, 1, 0, 'Butterfly proboscis', 'A butterfly\'s coiled tongue is actually two half-tubes zipped together into a drinking straw for sipping flower nectar.'], ['nectardrop', 14, .75, 2, 'Nectar droplet', 'Sweet liquid made by flowers to reward pollinators. Surface tension helps pull it up the butterfly\'s narrow straw.']] },
  'Fly eye': { bg: '#4a1018', tile: [50, 44], of: [['ommatidium', 0, 1, 0, 'Compound eye lens', 'A housefly\'s eye is made of around 4,000 tiny hexagonal lenses! Each one sees a pixel, letting flies spot a swatter almost instantaneously.']] },
  'Mosquito wing': { bg: '#edf4f8', of: [['wingvein', 8, 1.1, 0, 'Wing vein', 'Hollow tubes stiffen the paper-thin wing and carry fluid. A mosquito beats these wings around 600 times every single second!'], ['wingfringe', 10, .95, 0, 'Wing fringe scale', 'Tiny feathered scales line the back edge of a mosquito wing, changing how air flows off as it buzzes.']] },
  Honeycomb: { bg: '#fff4cc', tile: [64, 56], of: [['waxhex', 0, 1, 0, 'Hexagonal wax cell', 'Bees build six-sided rooms because hexagons pack tightly with no wasted space and use the least wax for the most honey.']] },
  'Bee pollen': { bg: '#fceec4', of: [['pollenpack', 10, 1, 0, 'Packed pollen cell', 'Worker bees pack golden flower pollen tightly into wax cells as protein-rich food for baby bees.'], ['waxhex', 8, .9, 0, 'Empty wax cell', 'Bees make beeswax from tiny glands on their own tummies, then chew it soft to sculpt each wall.']] },
  'Chalk dust': { bg: '#263442', of: [['coccolith', 14, .9, 0, 'Fossil chalk shield', 'Real chalk cliffs are made of trillions of microscopic shields from ancient ocean algae that lived alongside dinosaurs!'], ['chalkgrain', 14, .75, 0, 'Calcite grain', 'Broken pieces of ancient calcium-carbonate shells ground into soft white powder.']] },
  'Volcanic ash': { bg: '#2c303a', of: [['ashshard', 12, .95, 0, 'Volcanic glass shard', 'Volcanic ash is not soft like fireplace ash! It is tiny razor-sharp splinters of rock and glass blasted apart by exploding gas.'], ['pumicebubble', 10, .9, 0, 'Pumice foam bit', 'Froth of melted lava frozen so fast that the gas bubbles stayed trapped inside — making rock light enough to float!']] },
  'Kitchen sponge': { bg: '#fff4c8', of: [['spongepore', 14, 1, 0, 'Sponge tunnel', 'A maze of linked microscopic holes that pull water inside by capillary action — the same trick plants use to drink.'], ['soapmicro', 12, .8, 3, 'Micro soap bubble', 'Tiny trapped bubbles clinging inside the wet tunnels, ready to lift grease off dirty plates.']] },
  'Cotton shirt': { bg: '#30445e', of: [['cottontwist', 12, 1, 0, 'Twisted cotton fibre', 'Each cotton thread is one single super-long plant hair from a cotton seed! When it dries, it flattens and twists like a ribbon.'], ['lintspeck', 10, .75, 0, 'Dyed lint speck', 'Tiny broken scraps of coloured thread that drift loose in the wash.']] },
  'Wool jumper': { bg: '#3c2f3a', of: [['woolfibre', 11, 1, 0, 'Wool hair fibre', 'Sheep\'s wool has overlapping scales and natural springy waves that trap warm pockets of air next to you.'], ['woolcrimp', 9, .95, 0, 'Crimped yarn', 'Natural zig-zag waves called crimp give wool jumpers their cosy stretch and bounce.']] },
  'Paper page': { bg: '#f6f0e4', of: [['woodfibre', 14, 1, 0, 'Pressed wood fibre', 'Paper is a tangled mat of millions of tiny cellulose fibres washed out of wood pulp and squashed flat.'], ['inkdot', 10, .75, 0, 'Printed ink dot', 'Letters that look smooth to your eyes are really tiny splodges of ink soaked into the wood fibres.']] },
  'Pencil lead': { bg: '#e6e8ee', of: [['graphitesheet', 12, .95, 0, 'Graphite layer', 'Pencil "lead" has no lead in it! It is graphite — flat hexagonal sheets of carbon that slide off onto paper like a deck of cards.'], ['claygrain', 12, .75, 0, 'Binder clay grain', 'Pencil makers mix clay with graphite: more clay makes a harder, paler pencil; more graphite makes a dark, soft one.']] },
  'Rusty nail': { bg: '#383d4a', of: [['rustflake', 14, .95, 0, 'Iron oxide flake', 'When iron meets water and oxygen, it turns into crumbly orange iron oxide. Unlike paint, rust flakes off and lets more water in!'], ['ironpit', 9, .9, 0, 'Corroded steel pit', 'Tiny craters eaten into the metal surface where rust started spreading.']] },
  'Ice cream': { bg: '#fff2e6', of: [['icecrystal', 13, .85, 0, 'Ice crystal', 'Creamy ice cream needs super-tiny ice crystals! Churning while freezing keeps them small so it feels smooth instead of crunchy.'], ['fatglobule', 13, .8, 1, 'Cream droplet', 'Microscopic balls of milk fat that wrap around air bubbles and make ice cream rich and silky.'], ['airpocket', 9, .95, 1, 'Whipped air bubble', 'Up to half of a scoop of ice cream is actually tiny trapped air bubbles!']] },
  Chocolate: { bg: '#422214', of: [['cocoacrystal', 16, .95, 0, 'Cocoa butter crystal', 'Chocolate makers carefully cool melted chocolate so cocoa fat forms neat Form-V crystals — that is what gives a bar its shiny snap!'], ['sugarspeck', 12, .75, 0, 'Ground sugar speck', 'Sugar ground finer than a hair so your tongue feels smooth velvet instead of grit.']] },
  'Potato slice': { bg: '#f8f2dc', under: [108, 94], of: [['starchgrain', 20, .85, 0, 'Potato starch grain', 'Potatoes store sunlight energy as tiny layered starch ovals. Put a drop of iodine on them and they turn deep purple-black!'], ['potatocell', 0, 1, 0, 'Potato storage cell', 'Roomy plant cells acting like underground pantries full of starch packets.']] },
  'Tomato skin': { bg: '#ffe8e0', under: [110, 96], of: [['chromoplast', 22, .85, 1, 'Red pigment sac', 'Tiny sacs called chromoplasts packed with lycopene — the natural red pigment that turns a green tomato bright red as it ripens!'], ['tomatocell', 0, 1, 0, 'Tomato skin cell', 'Tough waterproof skin cells that keep the juicy tomato from drying out in the sun.']] },
  'Cactus spine': { bg: '#e8f0d8', of: [['spinebarb', 10, 1, 0, 'Barbed cactus spine', 'A cactus spine is actually a modified leaf! Backward-pointing microscopic barbs make it hard to pull out — and help shade the plant.'], ['cactuscell', 12, .85, 0, 'Water-storing cell', 'Plump green cells built to swell up like balloons whenever rare desert rain arrives.']] },
  'Nettle sting': { bg: '#e0f0dc', of: [['nettlehair', 10, 1, 0, 'Stinging nettle needle', 'A stinging nettle is covered in hollow glass-like needles made of silica — just like tiny natural syringes!'], ['silicatip', 12, .8, 0, 'Snap-off glass tip', 'Brush a nettle and the brittle glass bulb snaps off diagonally, leaving a sharp point that injects stinging plant juice.']] },
  'Mushroom gill': { bg: '#f2e8d6', of: [['basidium', 11, .95, 0, 'Spore club', 'Under a mushroom cap, thousands of microscopic clubs each balance four tiny spores on delicate prongs.'], ['mushspore', 16, .7, 3, 'Mushroom spore', 'A single field mushroom can drop billions of these tiny spores into the breeze overnight!']] },
  'Pond algae': { bg: '#e2f4da', of: [['spirogyra', 8, 1, 0, 'Spirogyra ribbon', 'A silk-green pond alga whose chloroplasts wind inside each cell like a tiny corkscrew spiral!'], ['desmid', 10, .85, 2, 'Twin desmid', 'A perfectly symmetrical single-celled green alga shaped like two mirror-image halves joined at a waist.'], ['euglena', 9, .9, 18, 'Euglena', 'Half plant, half hunter! It has green chloroplasts to make food from sunlight AND a red eyespot to steer towards the light!']] },
  'Soil crumb': { bg: '#e4dac8', of: [['nematode', 7, 1, 16, 'Soil nematode', 'A tiny harmless roundworm wriggling through damp soil. Four out of every five animals on Earth are nematodes!'], ['mycelium', 10, 1, 0, 'Fungal thread', 'Branching white threads called hyphae weave through soil, trading water and minerals with tree roots like an underground internet.'], ['humusgrain', 12, .85, 0, 'Rich humus crumb', 'Dark crumbly leftovers of old leaves broken down by microbes — nature\'s favourite plant food.']] },
  'Space dust': { bg: '#182236', of: [['micrometeorite', 12, .95, 0, 'Micrometeorite', 'Tiny melted spheres of iron and rock from passing comets and asteroids! Thousands of tonnes of space dust drift gently onto Earth every year — even onto rooftops!'], ['olivinegrain', 10, .8, 0, 'Space olivine crystal', 'A sparkling olive-green mineral crystal older than Earth itself, carried here inside ancient cosmic dust.']] },
};

export const CATEGORIES = {
  All: null,
  Living: ['Pond water', 'Wet moss', 'Blood', 'Your teeth', 'Drop of sea', 'Yoghurt', 'Under the bed', 'Shark skin', 'Gecko foot', 'Bird feather', 'Spider silk', 'Human hair', 'Cat tongue', 'Butterfly wing', 'Butterfly straw', 'Fly eye', 'Mosquito wing', 'Soil crumb'],
  Plants: ['Onion skin', 'Pollen', 'Bread dough', 'Mouldy bread', 'Leaf', 'Lotus leaf', 'Fern leaf', 'Moss capsule', 'Potato slice', 'Tomato skin', 'Cactus spine', 'Nettle sting', 'Mushroom gill', 'Pond algae'],
  Crystals: ['Salt and sugar', 'Beach sand', 'Snowflakes', 'Chalk dust', 'Volcanic ash', 'Pencil lead', 'Rusty nail', 'Space dust'],
  Everyday: ['Velcro tape', 'Honeycomb', 'Bee pollen', 'Kitchen sponge', 'Cotton shirt', 'Wool jumper', 'Paper page', 'Ice cream', 'Chocolate'],
};
