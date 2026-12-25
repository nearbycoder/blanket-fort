// 67 extra Little Town buildings, shops, parks, vehicles, nature & decor + 19 extra events
export function extraBuildings({ box, windows, roof, poly, dot, lerp, shade, tree, T, clock, calm }) {
  const ell = (c, x, y, a, b, f) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, a, b, 0, 0, 7); c.fill(); };
  const line = (c, k, w, ...p) => { c.strokeStyle = k; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); };
  const awning = (c, b, col, col2 = '#fff') => { for (let i = 0; i < 6; i++) { const p = lerp(b.L, b.F, i / 6), q = lerp(b.L, b.F, (i + 1) / 6); poly(c, [p, q, [q[0] - 7, q[1] + 12], [p[0] - 7, p[1] + 12]], i % 2 ? col2 : col); } };
  const round = (c, r0, r1, z0, z1, col) => { const g = c.createLinearGradient(-r0, 0, r0, 0); g.addColorStop(0, col); g.addColorStop(.45, col); g.addColorStop(1, shade(col, .68)); c.fillStyle = g; c.beginPath(); c.ellipse(0, -z0, r0, r0 / 2, 0, 0, Math.PI); c.lineTo(-r1, -z1); c.ellipse(0, -z1, r1, r1 / 2, 0, Math.PI, 0, true); c.closePath(); c.fill(); ell(c, 0, -z1, r1, r1 / 2, shade(col, 1.08)); };
  const smoke = (c, x, y, i = 0) => { const t = clock().t; for (let k = 0; k < 3; k++) { const u = (t * .5 + k / 3 + i * .2) % 1; c.globalAlpha = (1 - u) * .55; dot(c, x + Math.sin(t + k) * 4 + u * 8, y - u * 26, 3 + u * 5, '#fff'); } c.globalAlpha = 1; };
  const pine = (c, x, y, s = 1, col = '#2a7848') => { c.fillStyle = '#6b4020'; c.fillRect(x - 2 * s, y - 9 * s, 4 * s, 10 * s); for (let k = 0; k < 3; k++) { const yy = y - (10 + k * 10) * s, w = (14 - k * 3) * s; poly(c, [[x, yy - 15 * s], [x - w, yy], [x + w, yy]], k % 2 ? shade(col, 1.12) : col); } };
  const person = (c, x, y, col, hair = '#5a3a22') => { c.fillStyle = col; c.fillRect(x - 2.6, y - 9, 5.2, 8); dot(c, x, y - 12, 3.2, '#f2c8a0'); c.fillStyle = hair; c.beginPath(); c.arc(x, y - 13, 3.2, Math.PI, 0); c.fill(); };
  const flag = (c, x, y, h, col) => { const w = calm ? 0 : Math.sin(clock().t * 4 + x) * 2.5; line(c, '#6b7690', 2, [x, y], [x, y - h]); poly(c, [[x, y - h], [x + 13, y - h + 4 + w], [x, y - h + 8]], col); };

  return {
    // --- HOMES (10 new) ---
    cottage(c, n, i) {
      const b = box(c, .66, .62, 22, '#fff5e4'); windows(c, b, 'l', 2, 1, n); windows(c, b, 'r', 1, 1, n);
      roof(c, b, 22, '#d8b468');
      const ch = box(c, .13, .13, 18, '#a85a4a', 32);
      smoke(c, ch.B[0], ch.B[1] - 2, i);
      dot(c, -16, 10, 4, '#ff7fa8'); dot(c, -10, 13, 3.5, '#ffd23a');
    },
    treehouse(c, n, i) {
      round(c, 9, 7, -4, 34, '#7a4a28');
      dot(c, -14, -22, 14, '#2f8a48'); dot(c, 15, -20, 14, '#3f9f55');
      c.save(); c.translate(0, -28);
      const b = box(c, .56, .52, 22, '#c98a4b'); windows(c, b, 'l', 1, 1, n); windows(c, b, 'r', 1, 1, n);
      roof(c, b, 15, '#5cb85a');
      c.restore();
      dot(c, 0, -64, 15, '#4fb05e'); dot(c, -16, -54, 12, '#3f9f55'); dot(c, 16, -54, 11, '#5fbd6a');
      line(c, '#a86a34', 2, [8, -22], [12, 8]); line(c, '#a86a34', 2, [14, -20], [18, 10]);
      for (let k = 0; k < 5; k++) line(c, '#d8a868', 1.6, [8 + k * .8, -18 + k * 6], [14 + k * .8, -16 + k * 6]);
    },
    houseboat(c, n) {
      const bob = calm ? 0 : Math.sin(clock().t * 1.6) * 2;
      c.save(); c.translate(0, bob);
      poly(c, [[-34, 4], [-18, 14], [24, -2], [32, -12], [14, -18], [-26, -4]], '#2f5f9f');
      const b = box(c, .62, .42, 22, '#ffd98a', 2); windows(c, b, 'l', 2, 1, n); windows(c, b, 'r', 1, 1, n);
      roof(c, b, 10, '#e4566a');
      dot(c, 22, -12, 3, '#fff');
      c.restore();
    },
    igloo(c, n) {
      ell(c, 0, 4, 34, 16, '#dff2fc');
      c.fillStyle = '#eef8ff'; c.beginPath(); c.arc(0, 2, 28, Math.PI, 0); c.fill();
      c.strokeStyle = '#b4d8ef'; c.lineWidth = 1.6;
      c.beginPath(); c.arc(0, 2, 28, Math.PI, 0); c.moveTo(-26, -8); c.quadraticCurveTo(0, -14, 26, -8); c.moveTo(-18, -18); c.quadraticCurveTo(0, -23, 18, -18); c.stroke();
      poly(c, [[-12, 8], [-12, -8], [8, -2], [8, 14]], '#d2eaf9');
      c.fillStyle = n ? '#ffe27a' : '#4a6a98'; c.beginPath(); c.arc(-2, 8, 8, Math.PI, 0); c.fill();
    },
    yurt(c, n) {
      round(c, 28, 28, -2, 20, '#f8f0dc');
      round(c, 28.5, 28.5, 8, 13, '#e4566a');
      poly(c, [[-29, -20], [0, -40], [29, -20]], '#fff9eb');
      ell(c, 0, -37, 8, 4, '#c97a3a');
      poly(c, [[-8, 12], [-8, -6], [6, -3], [6, 15]], n ? '#ffe27a' : '#8a5a30');
    },
    manor(c, n) {
      const b = box(c, .88, .74, 44, '#f4ead2');
      windows(c, b, 'l', 4, 2, n); windows(c, b, 'r', 3, 2, n);
      roof(c, b, 20, '#5a6484');
      box(c, .12, .12, 16, '#b8685a', 52);
      c.save(); c.translate(-14, 7); box(c, .12, .12, 16, '#b8685a', 52); c.restore();
      const q = (u, v) => lerp(lerp(b.l0, b.f0, u), lerp(b.L, b.F, u), v);
      poly(c, [q(.36, 0), q(.64, 0), q(.64, .48), q(.36, .48)], '#8a5a30');
    },
    terrace(c, n) {
      const cols = ['#ffb3c6', '#a8e0ff', '#ffe28a'];
      const roofs = ['#c94a6a', '#3f74b8', '#d98a3a'];
      for (let i = 0; i < 3; i++) {
        c.save(); c.translate((i - 1) * 14, (i - 1) * 7);
        const b = box(c, .26, .66, 36 + (i % 2) * 5, cols[i]);
        windows(c, b, 'l', 1, 2, n); windows(c, b, 'r', 2, 2, n);
        roof(c, b, 13, roofs[i]);
        c.restore();
      }
    },
    chalet(c, n) {
      const b = box(c, .74, .64, 28, '#a86a3a');
      windows(c, b, 'l', 2, 2, n); windows(c, b, 'r', 2, 1, n);
      roof(c, b, 26, '#fff8f0');
      line(c, '#d8e8f4', 3, b.L, b.F, b.R);
      box(c, .12, .12, 14, '#7a4a28', 42);
    },
    cabin(c, n, i) {
      const b = box(c, .7, .6, 26, '#9a5f32');
      for (let k = 1; k < 5; k++) {
        const y = k / 5;
        line(c, '#6b3f1c', 1.4, lerp(b.l0, b.L, y), lerp(b.f0, b.F, y), lerp(b.r0, b.R, y));
      }
      windows(c, b, 'l', 2, 1, n); windows(c, b, 'r', 1, 1, n);
      roof(c, b, 20, '#5a3a22');
      const ch = box(c, .12, .12, 14, '#7a7e8f', 36);
      smoke(c, ch.B[0], ch.B[1], i);
    },
    windmillhome(c, n) {
      round(c, 22, 15, -2, 54, '#e8dcc4');
      poly(c, [[-17, -54], [0, -72], [17, -54]], '#4f7fc0');
      ell(c, -6, -16, 4.5, 6, n ? '#ffe27a' : '#5a4028');
      ell(c, 7, -34, 4, 5, n ? '#ffe27a' : '#bfe8fa');
      c.save(); c.translate(10, -48); c.rotate(clock().t * (calm ? .2 : 1.1));
      for (let i = 0; i < 4; i++) { c.rotate(Math.PI / 2); c.fillStyle = '#7a4a28'; c.fillRect(-1.5, 0, 3, 24); c.fillStyle = '#fff5d8'; c.fillRect(1, 5, 7, 18); }
      dot(c, 0, 0, 3.5, '#7a4a28'); c.restore();
    },

    // --- SHOPS (12 new) ---
    bookshop(c, n) {
      const b = box(c, .76, .68, 34, '#2f4a86');
      windows(c, b, 'l', 2, 1, n, '#fff2c8'); windows(c, b, 'r', 2, 1, n, '#fff2c8');
      awning(c, b, '#d98a3a', '#fff6dc');
      c.save(); c.translate(0, -46);
      poly(c, [[0, 4], [-14, -2], [-14, -14], [0, -8]], '#ffd23a');
      poly(c, [[0, 4], [14, -2], [14, -14], [0, -8]], '#ffe98a');
      c.restore();
    },
    sweetshop(c, n) {
      const b = box(c, .74, .68, 32, '#ffd4e8');
      windows(c, b, 'l', 2, 1, n, '#fff8fc'); windows(c, b, 'r', 2, 1, n);
      awning(c, b, '#ff5f96', '#fff');
      line(c, '#fff', 3, [0, -34], [0, -56]);
      dot(c, 0, -64, 11, '#ff5f96');
      c.strokeStyle = '#fff'; c.lineWidth = 2.4; c.beginPath(); c.arc(0, -64, 7, 0, 5); c.stroke();
      dot(c, 0, -64, 2.6, '#fff');
    },
    toyshop(c, n) {
      const b = box(c, .78, .68, 34, '#ffe26a');
      windows(c, b, 'l', 2, 1, n, '#e6f8ff'); windows(c, b, 'r', 2, 1, n);
      awning(c, b, '#3f9fdc', '#ff6b6b');
      c.save(); c.translate(0, -54); c.rotate(clock().t * (calm ? .2 : 1.8));
      ['#ff6b6b', '#5fb0ff', '#6bd47a', '#b58bff'].forEach((col, i) => { c.rotate(Math.PI / 2); poly(c, [[0, 0], [14, -4], [12, 8]], col); });
      dot(c, 0, 0, 3.5, '#fff'); c.restore();
    },
    petshop(c, n) {
      const b = box(c, .74, .66, 32, '#98e6c8');
      windows(c, b, 'l', 2, 1, n, '#fff8e0'); windows(c, b, 'r', 2, 1, n);
      awning(c, b, '#ff9d4a', '#fff');
      dot(c, 0, -44, 7, '#a86a34');
      for (const [dx, dy] of [[-7, -53], [-2, -56], [4, -56], [8, -52]]) dot(c, dx, dy, 3, '#a86a34');
    },
    florist(c, n) {
      const b = box(c, .74, .68, 30, '#e4d4ff');
      windows(c, b, 'l', 2, 1, n, '#fff8f0'); windows(c, b, 'r', 2, 1, n);
      roof(c, b, 16, '#5cb87a');
      for (let i = 0; i < 6; i++) dot(c, -22 + i * 7, 8 + i * 2.5, 4, ['#ff6f9f', '#ffd23a', '#ff9d4a', '#7fd858'][i % 4]);
      for (let i = 0; i < 5; i++) dot(c, -12 + i * 6, -38, 4.5, ['#ff6f9f', '#ffd23a', '#fff'][i % 3]);
    },
    icecream(c, n) {
      const b = box(c, .74, .68, 30, '#ffc4dc');
      windows(c, b, 'l', 2, 1, n, '#fff6fa'); windows(c, b, 'r', 2, 1, n);
      awning(c, b, '#5fc0f2', '#fff');
      poly(c, [[-9, -46], [9, -46], [0, -28]], '#e0a25a');
      dot(c, 0, -52, 10, '#fff4d8'); dot(c, -5, -56, 8, '#ff8fb8'); dot(c, 5, -56, 8, '#98f0c8'); dot(c, 0, -64, 3.2, '#e43a4a');
    },
    cafe(c, n) {
      const b = box(c, .76, .66, 32, '#f0c48a');
      windows(c, b, 'l', 2, 1, n, '#fff2d0'); windows(c, b, 'r', 2, 1, n);
      awning(c, b, '#2f8a5a', '#fff');
      // outdoor umbrella & tiny table
      line(c, '#6b4020', 2, [24, 12], [24, -6]);
      poly(c, [[12, -5], [24, -14], [36, -5]], '#e4566a');
      ell(c, 24, 8, 7, 3.5, '#fff');
    },
    chippy(c, n) {
      const b = box(c, .76, .66, 30, '#5fb0e8');
      windows(c, b, 'l', 2, 1, n, '#fff4c8'); windows(c, b, 'r', 2, 1, n);
      awning(c, b, '#1d3a78', '#fff');
      // roof fish sign
      ell(c, 2, -46, 13, 6.5, '#ffd23a'); poly(c, [[-9, -46], [-19, -53], [-19, -39]], '#ffd23a'); dot(c, 9, -47, 1.8, '#1d2350');
    },
    cheese(c, n) {
      const b = box(c, .72, .66, 30, '#fff0c4');
      windows(c, b, 'l', 2, 1, n); windows(c, b, 'r', 1, 1, n);
      awning(c, b, '#e89a2a', '#fff');
      poly(c, [[-14, -36], [14, -36], [14, -52], [-14, -44]], '#ffd23a');
      dot(c, -4, -41, 2.8, '#d98a1a'); dot(c, 6, -44, 3.2, '#d98a1a'); dot(c, 2, -38, 2, '#d98a1a');
    },
    musicshop(c, n) {
      const b = box(c, .74, .68, 34, '#8a58b8');
      windows(c, b, 'l', 2, 1, n, '#ffe9a8'); windows(c, b, 'r', 2, 1, n);
      awning(c, b, '#ffd23a', '#fff');
      dot(c, -6, -42, 4.5, '#ffd23a'); dot(c, 8, -45, 4.5, '#ffd23a');
      line(c, '#ffd23a', 2.8, [-2, -42], [-2, -62], [12, -65], [12, -45]);
    },
    hatshop(c, n) {
      const b = box(c, .72, .66, 32, '#4fb8b0');
      windows(c, b, 'l', 2, 1, n, '#fff8e0'); windows(c, b, 'r', 2, 1, n);
      ell(c, 0, -38, 17, 6, '#2a2e4a'); round(c, 10, 11, 38, 56, '#2a2e4a'); round(c, 10.5, 10.5, 39, 43, '#e4566a');
    },
    foodtruck(c, n) {
      const b = box(c, .76, .42, 22, '#ff8f4a', 5);
      poly(c, [lerp(b.l0, b.f0, .2), lerp(b.l0, b.f0, .75), lerp(b.L, b.F, .75), lerp(b.L, b.F, .2)], n ? '#ffe9a8' : '#fff8e8');
      awning(c, b, '#ff5f6a', '#fff');
      dot(c, -14, 14, 5, '#1d2350'); dot(c, 10, 2, 5, '#1d2350');
    },

    // --- TOWN (8 new) ---
    postoffice(c, n) {
      const b = box(c, .8, .66, 34, '#e4483a');
      windows(c, b, 'l', 2, 1, n, '#fff4dc'); windows(c, b, 'r', 2, 1, n);
      roof(c, b, 15, '#3a4468');
      c.save(); c.translate(0, -48);
      poly(c, [[-13, -8], [13, -8], [13, 8], [-13, 8]], '#fff');
      line(c, '#e4483a', 2, [-13, -8], [0, 1], [13, -8]);
      c.restore();
    },
    townhall(c, n) {
      const b = box(c, .88, .74, 42, '#f2e8d4');
      windows(c, b, 'l', 4, 2, n); windows(c, b, 'r', 3, 2, n);
      round(c, 17, 17, 42, 56, '#f8f0e0');
      c.fillStyle = '#4f9f8a'; c.beginPath(); c.arc(0, -56, 17, Math.PI, 0); c.fill();
      flag(c, 0, -73, 18, '#ffd23a');
    },
    museum(c, n) {
      const b = box(c, .88, .72, 38, '#e8d8b8');
      const q = (u, v) => lerp(lerp(b.l0, b.f0, u), lerp(b.L, b.F, u), v);
      poly(c, [q(.06, 0), q(.94, 0), q(.94, .82), q(.06, .82)], '#6a5848');
      for (const u of [.1, .32, .54, .76]) poly(c, [q(u, 0), q(u + .09, 0), q(u + .09, .84), q(u, .84)], '#fff8ea');
      windows(c, b, 'r', 3, 1, n);
      roof(c, b, 18, '#c9b48a');
      flag(c, 0, -56, 14, '#e4566a');
    },
    cinema(c, n) {
      const b = box(c, .84, .72, 46, '#3a3468');
      windows(c, b, 'r', 2, 2, n);
      const q = (u, v) => lerp(lerp(b.l0, b.f0, u), lerp(b.L, b.F, u), v);
      poly(c, [q(.05, .52), q(.95, .52), q(.95, .82), q(.05, .82)], '#ffd23a');
      poly(c, [q(.1, .56), q(.9, .56), q(.9, .78), q(.1, .78)], n ? '#fff6c4' : '#fff');
      dot(c, 0, -56, 10, '#ffd23a');
      dot(c, 0, -56, 5, '#e4483a');
    },
    theatre(c, n) {
      const b = box(c, .84, .74, 44, '#c9384e');
      windows(c, b, 'l', 3, 1, n, '#ffe9a8'); windows(c, b, 'r', 2, 2, n);
      roof(c, b, 20, '#ffd23a');
      dot(c, -8, -50, 7, '#fff'); dot(c, 8, -50, 7, '#ffe27a');
      dot(c, -10, -51, 1.4, '#1d2350'); dot(c, -6, -51, 1.4, '#1d2350');
      dot(c, 6, -51, 1.4, '#1d2350'); dot(c, 10, -51, 1.4, '#1d2350');
    },
    police(c, n) {
      const b = box(c, .4, .4, 46, '#264f9c');
      windows(c, b, 'l', 2, 1, n, '#e6f6ff'); windows(c, b, 'r', 2, 1, n, '#e6f6ff');
      roof(c, b, 10, '#1c3a78');
      dot(c, 0, -58, 4.5, n || Math.sin(clock().t * 4) > 0 ? '#fff6a8' : '#bfe8fa');
    },
    greenhouse(c, n) {
      const b = box(c, .8, .66, 26, '#bfeef8');
      tree(c, -6, 2, .5, 1); tree(c, 8, 4, .45, 2);
      poly(c, [b.l0, b.f0, b.F, b.L], n ? 'rgba(255,235,160,.36)' : 'rgba(180,240,255,.45)');
      poly(c, [b.f0, b.r0, b.R, b.F], n ? 'rgba(255,220,130,.3)' : 'rgba(140,220,245,.45)');
      roof(c, b, 18, '#a0e0f5');
      line(c, '#fff', 1.6, b.l0, b.L, b.F, b.f0); line(c, '#fff', 1.6, b.F, b.R, b.r0);
    },
    weathertower(c, n) {
      const b = box(c, .48, .48, 66, '#d87a5a');
      windows(c, b, 'l', 2, 3, n); windows(c, b, 'r', 2, 3, n);
      line(c, '#dfe6f7', 2.5, [0, -68], [0, -96]);
      const a = clock().t * (calm ? .4 : 3.2);
      for (let i = 0; i < 3; i++) {
        const x = Math.cos(a + i * 2.094) * 14, y = -94 + Math.sin(a + i * 2.094) * 4;
        line(c, '#dfe6f7', 1.8, [0, -94], [x, y]); dot(c, x, y, 3, '#ffd23a');
      }
      dot(c, 12, -78, 8, '#eef4ff');
    },

    // --- FUN (7 new) ---
    bandstand(c, n) {
      round(c, 30, 30, -2, 8, '#e8dcc8');
      for (const x of [-20, -7, 7, 20]) line(c, '#fff', 2.6, [x, -4], [x, -34]);
      poly(c, [[-34, -32], [0, -56], [34, -32]], '#3f8f7a');
      dot(c, 0, -58, 3.5, '#ffd23a');
      if (n) for (const x of [-18, -6, 6, 18]) dot(c, x, -31, 2.5, '#ffe27a');
      person(c, -6, -6, '#e4566a'); person(c, 6, -5, '#3f74dc');
    },
    skatepark(c) {
      poly(c, [[-34, 2], [-18, -18], [16, -2], [32, -22], [34, 4], [0, 20]], '#c8d0e2');
      poly(c, [[-28, 0], [-14, -14], [14, 0], [26, -16], [26, 2], [0, 14]], '#8fa0bc');
      const s = Math.sin(clock().t * (calm ? .4 : 2.2));
      const x = s * 20, y = -2 - Math.abs(s) * 14;
      line(c, '#ff6f9f', 3.5, [x - 6, y + 2], [x + 6, y]);
      person(c, x, y, '#ffd23a');
    },
    splashpad(c) {
      const t = clock().t;
      poly(c, [[0, -19], [38, 0], [0, 19], [-38, 0]], '#8fe0f8');
      for (const [x, y, col] of [[-14, 0, '#ff6f9f'], [14, 0, '#ffd23a'], [0, -8, '#7fd858'], [0, 8, '#b58bff']]) {
        ell(c, x, y, 7, 3.5, col);
        const h = 10 + Math.abs(Math.sin(t * 3 + x)) * 16;
        line(c, '#e8faff', 2.5, [x, y], [x, y - h]);
        dot(c, x - 3, y - h, 2, '#fff'); dot(c, x + 3, y - h, 2, '#fff');
      }
    },
    carousel(c, n) {
      const t = clock().t * (calm ? .2 : 1.4);
      round(c, 30, 30, -2, 8, '#f0d8a0');
      for (let i = 0; i < 6; i++) {
        const a = t + i * 1.047, x = Math.cos(a) * 20, y = -12 + Math.sin(a) * 9;
        line(c, '#ffd23a', 2, [x, y - 20], [x, y + 6]);
        dot(c, x, y - 4 + Math.sin(t * 3 + i) * 3, 5, ['#ff8fb8', '#5fc0f2', '#fff', '#ffd23a'][i % 4]);
      }
      for (let i = 0; i < 8; i++) poly(c, [[-34 + i * 8.5, -34], [-25.5 + i * 8.5, -34], [0, -56]], i % 2 ? '#fff' : '#e4566a');
      dot(c, 0, -58, 4, '#ffd23a');
      if (n) for (let i = 0; i < 7; i++) dot(c, -27 + i * 9, -34, 2.3, '#ffe27a');
    },
    minigolf(c) {
      poly(c, [[0, -19], [38, 0], [0, 19], [-38, 0]], '#58b852');
      poly(c, [[-20, 2], [0, -8], [22, 2], [2, 12]], '#7cd86a');
      dot(c, 14, 2, 3, '#1d2350');
      flag(c, 14, 2, 18, '#e4483a');
      box(c, .2, .2, 14, '#d89a5a');
      dot(c, -12 + ((clock().t * 10) % 24), 2, 2.2, '#fff');
    },
    campsite(c, n) {
      poly(c, [[-28, 6], [-14, -18], [0, 6]], '#ff8a3a');
      poly(c, [[-20, 6], [-14, -6], [-8, 6]], '#5a2a1a');
      poly(c, [[2, 0], [16, -22], [30, 0]], '#3f9fdc');
      poly(c, [[10, 0], [16, -10], [22, 0]], '#1d3a68');
      // flickering campfire
      line(c, '#6b4020', 3, [-6, 12], [6, 14]); line(c, '#6b4020', 3, [-4, 15], [5, 11]);
      const f = Math.sin(clock().t * 9) * 2;
      poly(c, [[-4, 12], [0, 1 + f], [4, 12]], '#ff7a2a');
      poly(c, [[-2, 12], [0, 5 + f], [2, 12]], '#ffe27a');
      if (n) dot(c, 0, 8, 12, 'rgba(255,180,70,.28)');
    },
    stage(c, n) {
      const b = box(c, .84, .54, 10, '#3a3f68');
      line(c, '#24294a', 3.5, [-26, -6], [-26, -42], [26, -42], [26, -6]);
      poly(c, [[-28, -42], [28, -42], [22, -52], [-22, -52]], '#e4566a');
      const cols = ['#ff6f9f', '#5fc0f2', '#ffd23a', '#7fd858'];
      for (let i = 0; i < 4; i++) dot(c, -18 + i * 12, -41, 3, cols[(i + Math.floor(clock().t * 3)) % 4]);
      person(c, -6, -8, '#ffd23a'); person(c, 6, -8, '#ff8fb8');
      if (n) {
        c.save(); c.globalCompositeOperation = 'lighter';
        poly(c, [[-14, -40], [-24, -6], [-4, -6]], 'rgba(95,192,242,.26)');
        poly(c, [[14, -40], [4, -6], [24, -6]], 'rgba(255,111,159,.26)');
        c.restore();
      }
    },

    // --- NATURE (9 new) ---
    duckpond(c) {
      const t = clock().t;
      ell(c, -14, 4, 8, 4, '#5cb85a'); ell(c, 16, -4, 7, 3.5, '#4fa84a'); dot(c, -12, 3, 2.5, '#ff8fb8');
      for (let i = 0; i < 2; i++) {
        const x = Math.sin(t * .7 + i * 3) * 14, y = Math.cos(t * .5 + i * 2) * 5;
        ell(c, x, y, 6, 4, i ? '#fff' : '#ffd23a');
        dot(c, x + 5, y - 4, 3.5, i ? '#fff' : '#ffd23a');
        poly(c, [[x + 8, y - 4], [x + 12, y - 3], [x + 8, y - 2]], '#ff8a2a');
      }
    },
    orchard(c, n, i) {
      const pos = [[-13, 0, .85], [13, 2, .8], [0, 11, .95]];
      for (const [x, y, s] of pos) {
        tree(c, x, y, s, i++);
        dot(c, x - 4 * s, y - 20 * s, 2.5, '#e43a3a');
        dot(c, x + 5 * s, y - 24 * s, 2.5, '#e43a3a');
        dot(c, x, y - 16 * s, 2.5, '#e43a3a');
      }
    },
    pumpkins(c) {
      for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) {
        const x = (a - b) * 12, y = (a + b) * 6;
        ell(c, x, y - 2, 6.5, 5, (a + b) % 2 ? '#ff8a2a' : '#f0701a');
        line(c, '#3f8a42', 2, [x, y - 6], [x + 1, y - 10]);
      }
    },
    beehives(c) {
      const t = clock().t;
      for (const [x, y] of [[-12, 2], [12, 6]]) {
        c.save(); c.translate(x, y);
        const b = box(c, .26, .26, 18, '#fff6df');
        roof(c, b, 6, '#e8a848');
        c.restore();
      }
      for (let i = 0; i < 5; i++) {
        const x = Math.cos(t * 2.5 + i * 1.3) * 20, y = -22 + Math.sin(t * 3.4 + i) * 7;
        dot(c, x, y, 2.2, '#ffd23a'); dot(c, x - 1.5, y, 1.3, '#1d2350');
      }
    },
    picnic(c, n, i) {
      poly(c, [[0, -10], [20, 0], [0, 10], [-20, 0]], '#fff');
      poly(c, [[0, -10], [10, -5], [0, 0], [-10, -5]], '#e4566a');
      poly(c, [[0, 0], [10, 5], [0, 10], [-10, 5]], '#e4566a');
      box(c, .16, .12, 7, '#c98a4b');
      tree(c, -16, -6, .85, i);
      person(c, 12, 8, '#5fb0ff');
    },
    maze(c) {
      box(c, .88, .88, 12, '#3a8f4a');
      poly(c, [[0, -16], [32, 0], [0, 16], [-32, 0]], '#e8dcc4');
      box(c, .6, .6, 12, '#4aa858');
      poly(c, [[0, -9], [18, 0], [0, 9], [-18, 0]], '#e8dcc4');
      box(c, .24, .24, 14, '#5cb86a');
      dot(c, 0, -16, 4, '#ffd23a');
    },
    pines(c) {
      pine(c, -14, 0, .95, '#226b42');
      pine(c, 14, 2, .85, '#2b7d4e');
      pine(c, 0, 11, 1.1, '#1e5f3a');
    },
    blossom(c, n, i) {
      const t = clock().t;
      for (const [x, y, s] of [[-12, 0, .9], [13, 3, .8], [0, 12, 1]]) {
        c.fillStyle = '#6b4028'; c.fillRect(x - 2.5 * s, y - 12 * s, 5 * s, 13 * s);
        const w = Math.sin(t * 1.4 + i++) * 1.6 * s;
        dot(c, x + w, y - 22 * s, 13 * s, '#ff9ec4');
        dot(c, x - 6 * s + w, y - 18 * s, 9 * s, '#ffb8d6');
        dot(c, x + 4 * s + w, y - 28 * s, 8 * s, '#ffd8ea');
      }
      for (let k = 0; k < 5; k++) {
        const u = (t * .4 + k * .2) % 1;
        dot(c, -18 + k * 9 + Math.sin(t * 2 + k) * 4, -24 + u * 30, 1.8, '#ffd8ea');
      }
    },
    meadow(c) {
      const t = clock().t;
      line(c, '#a8703c', 2.2, [0, -19], [36, 0], [0, 19], [-36, 0], [0, -19]);
      for (let i = 0; i < 3; i++) {
        const x = -12 + i * 12 + Math.sin(t * .6 + i * 2) * 3, y = (i % 2 ? -4 : 5);
        ell(c, x, y - 4, 6.5, 4.5, '#fff'); dot(c, x + 5, y - 5, 3, '#2a2e42');
        line(c, '#2a2e42', 1.4, [x - 3, y - 1], [x - 3, y + 3]); line(c, '#2a2e42', 1.4, [x + 3, y - 1], [x + 3, y + 3]);
      }
    },

    // --- TRAVEL (12 new) ---
    station(c, n) {
      const b = box(c, .88, .5, 28, '#c95a4a');
      windows(c, b, 'l', 3, 1, n, '#ffe9a8'); windows(c, b, 'r', 1, 1, n);
      roof(c, b, 14, '#3a4668');
      dot(c, -8, -32, 6, '#fff');
      // tiny platform train
      c.save(); c.translate(10, 12);
      box(c, .42, .18, 12, '#3f8fd0');
      smoke(c, -6, -14, 1);
      c.restore();
    },
    busstop(c, n) {
      box(c, .5, .28, 3, '#c8cfdf');
      line(c, '#4a5a80', 2.6, [-14, 4], [-14, -20], [14, -8], [14, 14]);
      poly(c, [[-16, -20], [16, -8], [12, -16], [-12, -26]], '#3f9fdc');
      poly(c, [[-12, 2], [12, 12], [12, -6], [-12, -16]], n ? 'rgba(255,230,140,.4)' : 'rgba(200,238,255,.55)');
      line(c, '#e4483a', 2.5, [22, 6], [22, -22]);
      dot(c, 22, -24, 6, '#e4483a'); dot(c, 22, -24, 3, '#fff');
    },
    pier(c) {
      poly(c, [[-26, -8], [12, 11], [24, 5], [-14, -14]], '#a8703c');
      for (let i = 0; i < 6; i++) line(c, '#7a4a22', 1.6, [-22 + i * 6.5, -10 + i * 3.2], [-10 + i * 6.5, -16 + i * 3.2]);
      const bob = calm ? 0 : Math.sin(clock().t * 2) * 2;
      poly(c, [[6, 12 + bob], [22, 6 + bob], [16, 17 + bob]], '#e4566a');
      dot(c, 16, 2, 3, '#5a3a22');
    },
    helipad(c) {
      ell(c, 0, 0, 32, 16, '#8f98b0');
      ell(c, 0, 0, 24, 12, '#6b748c');
      line(c, '#ffd23a', 3, [-7, -4], [-7, 4]); line(c, '#ffd23a', 3, [7, -4], [7, 4]); line(c, '#ffd23a', 3, [-7, 0], [7, 0]);
      // helicopter
      const a = clock().t * (calm ? .5 : 9);
      ell(c, 0, -14, 13, 8, '#e4566a'); ell(c, 6, -15, 6, 5, '#bfe8fa');
      line(c, '#e4566a', 4, [-10, -14], [-24, -18]);
      line(c, '#1d2350', 2, [-24, -22], [-24, -14]);
      line(c, '#1d2350', 2.4, [Math.cos(a) * 22, -24 + Math.sin(a) * 6], [-Math.cos(a) * 22, -24 - Math.sin(a) * 6]);
    },
    balloonpad(c) {
      const bob = calm ? 0 : Math.sin(clock().t * 1.5) * 6;
      ell(c, 0, 4, 24, 12, '#d8c8a0');
      c.save(); c.translate(0, -18 + bob);
      box(c, .16, .16, 10, '#a86a34');
      line(c, '#6b4020', 1.4, [-5, -10], [-7, -24]); line(c, '#6b4020', 1.4, [5, -10], [7, -24]);
      dot(c, 0, -44, 22, '#ff6b6b');
      ell(c, 0, -44, 14, 22, '#ffd23a');
      ell(c, 0, -44, 6, 22, '#5fc0f2');
      c.restore();
    },
    bridge(c) {
      poly(c, [[-34, -4], [-14, -14], [34, 10], [14, 20]], '#c9c4d8');
      c.strokeStyle = '#9a94ac'; c.lineWidth = 5;
      c.beginPath(); c.moveTo(-26, -12); c.quadraticCurveTo(0, -24, 26, 2); c.stroke();
      c.beginPath(); c.moveTo(-16, -2); c.quadraticCurveTo(6, -14, 20, 14); c.stroke();
    },
    icevan(c, n) {
      const b = box(c, .68, .38, 20, '#fff5f8', 5);
      poly(c, [lerp(b.l0, b.f0, .18), lerp(b.l0, b.f0, .72), lerp(b.L, b.F, .72), lerp(b.L, b.F, .18)], n ? '#ffe9a8' : '#bfe8fa');
      poly(c, [[-6, -28], [6, -28], [0, -18]], '#d99a4a');
      dot(c, 0, -32, 7, '#ff8fb8');
      dot(c, -12, 12, 5, '#1d2350'); dot(c, 10, 2, 5, '#1d2350');
    },
    fireengine(c, n) {
      const b = box(c, .76, .38, 19, '#e43a34', 5);
      line(c, '#e8eef8', 3, [-14, -22], [14, -14]);
      dot(c, 12, -24, 4, Math.sin(clock().t * 7) > 0 ? '#5fc0f2' : '#1d4a8a');
      dot(c, -14, 13, 5, '#1d2350'); dot(c, 12, 2, 5, '#1d2350');
    },
    tractor(c) {
      box(c, .5, .34, 14, '#3fa84a', 7);
      box(c, .26, .3, 14, '#bfe8fa', 21);
      dot(c, -12, 8, 8, '#1d2350'); dot(c, -12, 8, 3.5, '#ffd23a');
      dot(c, 12, 2, 5, '#1d2350'); dot(c, 12, 2, 2.2, '#ffd23a');
      line(c, '#3a445a', 2.5, [10, -22], [10, -32]);
    },
    tramstop(c, n) {
      box(c, .84, .34, 4, '#c8cfdf');
      const b = box(c, .74, .32, 22, '#ffd23a', 6);
      windows(c, b, 'l', 3, 1, n, '#dff4ff');
      line(c, '#4a5a80', 1.8, [0, -28], [-6, -38], [6, -38], [0, -28]);
      line(c, '#4a5a80', 2, [-24, -42], [24, -30]);
    },
    canalboat(c, n) {
      const bob = calm ? 0 : Math.sin(clock().t * 1.4) * 1.6;
      c.save(); c.translate(0, bob);
      poly(c, [[-34, 6], [-20, 14], [30, -10], [22, -16]], '#2a6f4e');
      const b = box(c, .7, .26, 13, '#e4483a', 2);
      windows(c, b, 'l', 3, 1, n, '#ffe9a8');
      dot(c, -18, -10, 3, '#ffd23a');
      c.restore();
    },
    sailboat(c) {
      const bob = calm ? 0 : Math.sin(clock().t * 1.8) * 2;
      c.save(); c.translate(0, bob);
      poly(c, [[-24, 4], [0, 14], [24, 0], [10, -8]], '#fff');
      line(c, '#8a5a30', 2.5, [0, 4], [0, -42]);
      poly(c, [[2, -40], [22, -6], [2, -6]], '#ff8fb8');
      poly(c, [[-2, -34], [-16, -6], [-2, -6]], '#fff6e0');
      c.restore();
    },

    // --- DECOR (9 new) ---
    gazebo(c, n) {
      round(c, 22, 22, -2, 6, '#f4efe6');
      for (const x of [-15, 0, 15]) line(c, '#fff', 2.5, [x, -4], [x, -28]);
      poly(c, [[-25, -28], [0, -44], [25, -28]], '#ff8fb8');
      dot(c, -15, -14, 3, '#5cb85a'); dot(c, -14, -18, 2.5, '#ff5f8a');
      if (n) dot(c, 0, -24, 5, '#ffe27a');
    },
    well(c) {
      round(c, 16, 16, -2, 14, '#a4aab8');
      ell(c, 0, -14, 12, 6, '#3f8fc8');
      line(c, '#7a4a22', 2.6, [-12, -14], [-12, -32]); line(c, '#7a4a22', 2.6, [12, -14], [12, -32]);
      poly(c, [[-18, -30], [0, -44], [18, -30]], '#c95a42');
      line(c, '#d8b468', 1.5, [0, -30], [0, -16]);
    },
    bunnystatue(c) {
      box(c, .44, .44, 16, '#b8bed0');
      ell(c, 0, -26, 10, 11, '#d8deee');
      dot(c, 0, -40, 8.5, '#d8deee');
      ell(c, -4, -52, 2.8, 8, '#d8deee'); ell(c, 4, -52, 2.8, 8, '#d8deee');
      poly(c, [[-5, -48], [-3, -55], [0, -51], [3, -55], [5, -48]], '#ffd23a');
    },
    lamppost(c, n) {
      for (const [x, y] of [[-14, 4], [14, -4]]) {
        line(c, '#242b4a', 3, [x, y], [x, y - 34]);
        ell(c, x, y, 5, 2.5, '#242b4a');
        dot(c, x, y - 38, 6, n ? '#fff3a0' : '#d8f0ff');
        if (n) dot(c, x, y - 38, 15, 'rgba(255,230,130,.32)');
      }
    },
    postbox(c) {
      round(c, 7, 7, -2, 22, '#dc2f2a');
      ell(c, 0, -23, 8, 4, '#dc2f2a');
      c.fillStyle = '#1d2350'; c.fillRect(-3.5, -17, 7, 2.2);
      // wooden bench beside it
      line(c, '#8a5a30', 3, [10, 6], [24, 1]); line(c, '#8a5a30', 3, [10, 1], [24, -4]);
      line(c, '#5a3a22', 2, [12, 6], [12, 11]); line(c, '#5a3a22', 2, [22, 1], [22, 6]);
    },
    bunting(c, n) {
      line(c, '#8a5a30', 2.8, [-26, 6], [-26, -30]); line(c, '#8a5a30', 2.8, [26, -6], [26, -42]);
      c.strokeStyle = '#fff'; c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(-26, -28); c.quadraticCurveTo(0, -18, 26, -40); c.stroke();
      const cols = ['#ff6b6b', '#ffd23a', '#6bd47a', '#5fb0ff', '#b58bff', '#ff8fb8'];
      for (let i = 0; i < 6; i++) {
        const u = (i + .5) / 6, x = -26 + u * 52, y = -28 - u * 12 + Math.sin(u * Math.PI) * 14;
        poly(c, [[x - 4, y], [x + 4, y - 1], [x, y + 9 + Math.sin(clock().t * 4 + i) * 1.5]], cols[i]);
        if (n) dot(c, x, y, 2.4, '#ffe27a');
      }
    },
    snowman(c) {
      ell(c, 0, 4, 28, 14, '#eef8ff');
      dot(c, -4, -6, 12, '#fff'); dot(c, -4, -20, 8.5, '#fff'); dot(c, -4, -30, 6, '#fff');
      poly(c, [[-1, -30], [7, -29], [-1, -28]], '#ff8a2a');
      dot(c, -6, -32, 1.3, '#1d2350'); dot(c, -2, -32, 1.3, '#1d2350');
      c.fillStyle = '#e4483a'; c.fillRect(-10, -25, 12, 3);
      c.fillStyle = '#242b4a'; c.fillRect(-9, -37, 10, 2); c.fillRect(-7, -43, 6, 6);
      pine(c, 16, 2, .65, '#3f8a68');
    },
    scarecrow(c) {
      const sway = calm ? 0 : Math.sin(clock().t * 2) * 2;
      line(c, '#8a5a30', 3, [0, 8], [sway, -26]);
      line(c, '#8a5a30', 2.8, [-14 + sway, -16], [14 + sway, -16]);
      poly(c, [[-6 + sway, -18], [6 + sway, -18], [8 + sway, -4], [-8 + sway, -4]], '#3f7fd0');
      dot(c, sway, -24, 6, '#f4d08a');
      poly(c, [[-10 + sway, -27], [10 + sway, -27], [sway, -37]], '#d98a3a');
      for (const [x, y] of [[-14, 8], [14, 6], [-8, 12], [10, 11]]) dot(c, x, y, 3, '#ffd23a');
    },
    square(c, n) {
      poly(c, [[0, -19], [38, 0], [0, 19], [-38, 0]], '#e6dfd0');
      ell(c, 0, 0, 14, 7, '#d0c6b4');
      person(c, -10, 2, '#e4566a'); person(c, 10, 4, '#3f9fdc'); person(c, 2, -6, '#6bd47a');
      line(c, '#242b4a', 2.2, [0, 0], [0, -24]);
      dot(c, 0, -27, 4.5, n ? '#fff3a0' : '#dff4ff');
    },
  };
}

export const EXTRA_KIT = {
  cottage: 'Cottage', treehouse: 'Treehouse', houseboat: 'Houseboat', igloo: 'Igloo', yurt: 'Yurt',
  manor: 'Manor', terrace: 'Terrace', chalet: 'Chalet', cabin: 'Log cabin', windmillhome: 'Mill house',
  bookshop: 'Bookshop', sweetshop: 'Sweet shop', toyshop: 'Toy shop', petshop: 'Pet shop',
  florist: 'Flower shop', icecream: 'Ice cream', cafe: 'Café', chippy: 'Chippy',
  cheese: 'Cheese shop', musicshop: 'Music shop', hatshop: 'Hat shop', foodtruck: 'Food truck',
  postoffice: 'Post office', townhall: 'Town hall', museum: 'Museum', cinema: 'Cinema',
  theatre: 'Theatre', police: 'Police box', greenhouse: 'Greenhouse', weathertower: 'Weather',
  bandstand: 'Bandstand', skatepark: 'Skatepark', splashpad: 'Splash pad', carousel: 'Carousel',
  minigolf: 'Crazy golf', campsite: 'Campsite', stage: 'Music stage',
  duckpond: 'Duck pond', orchard: 'Orchard', pumpkins: 'Pumpkins', beehives: 'Beehives',
  picnic: 'Picnic', maze: 'Hedge maze', pines: 'Pine wood', blossom: 'Blossom', meadow: 'Sheep',
  station: 'Station', busstop: 'Bus stop', pier: 'Pier', helipad: 'Helipad',
  balloonpad: 'Balloon pad', bridge: 'Footbridge', icevan: 'Ice cream van', fireengine: 'Fire engine',
  tractor: 'Tractor', tramstop: 'Tram stop', canalboat: 'Canal boat', sailboat: 'Sailboat',
  gazebo: 'Gazebo', well: 'Wishing well', bunnystatue: 'Bunny statue', lamppost: 'Lamp posts',
  postbox: 'Postbox', bunting: 'Bunting', snowman: 'Snowmen', scarecrow: 'Scarecrow', square: 'Town square',
};

export const EXTRA_GROUPS = {
  Homes: ['road', 'home', 'home2', 'home3', 'tower', 'burrow', 'cottage', 'treehouse', 'houseboat', 'igloo', 'yurt', 'manor', 'terrace', 'chalet', 'cabin', 'windmillhome', ''],
  Shops: ['road', 'shop', 'bakery', 'stall', 'bookshop', 'sweetshop', 'toyshop', 'petshop', 'florist', 'icecream', 'cafe', 'chippy', 'cheese', 'musicshop', 'hatshop', 'foodtruck', ''],
  Town: ['road', 'school', 'library', 'hospital', 'fire', 'clocktower', 'castle', 'postoffice', 'townhall', 'museum', 'cinema', 'theatre', 'police', 'greenhouse', 'weathertower', ''],
  Fun: ['road', 'park', 'wheel', 'circus', 'pitch', 'pool', 'rocket', 'dome', 'bandstand', 'skatepark', 'splashpad', 'carousel', 'minigolf', 'campsite', 'stage', ''],
  Nature: ['road', 'tree', 'garden', 'field', 'pond', 'farm', 'mill', 'turbine', 'duckpond', 'orchard', 'pumpkins', 'beehives', 'picnic', 'maze', 'pines', 'blossom', 'meadow', ''],
  Travel: ['road', 'light', 'station', 'busstop', 'pier', 'helipad', 'balloonpad', 'bridge', 'icevan', 'fireengine', 'tractor', 'tramstop', 'canalboat', 'sailboat', ''],
  Decor: ['road', 'fountain', 'gazebo', 'well', 'bunnystatue', 'lamppost', 'postbox', 'bunting', 'snowman', 'scarecrow', 'square', ''],
};

const P = (c, f, ...p) => { c.fillStyle = f; c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.fill(); };
const D = (c, x, y, r, f, q = r) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, r, q, 0, 0, 7); c.fill(); };
const CLRS = ['#ff6b6b', '#ffb02e', '#ffe45c', '#6bd47a', '#5fb0ff', '#b58bff'];

export const EXTRA_HAPPENS = {
  blimp: {
    say: 'A silver blimp is drifting past. It says HULLO.',
    secs: 20, sound: 'wind',
    draw(c, u, t, w, h) {
      const x = -120 + (w + 260) * u, y = h * .18 + Math.sin(t * .8) * 10;
      c.save(); c.translate(x, y);
      P(c, '#e4566a', [-58, 0], [-74, -20], [-42, -8]);
      P(c, '#e4566a', [-58, 0], [-74, 20], [-42, 8]);
      D(c, 0, 0, 62, '#d8e2f4', 24);
      D(c, 0, -6, 54, '#eef4ff', 10);
      c.fillStyle = '#3f5fb8'; c.fillRect(-16, 22, 32, 10);
      c.fillStyle = '#26305c'; c.font = '700 14px Andika'; c.textAlign = 'center'; c.fillText('HULLO', 4, 5);
      c.restore();
    },
  },
  rainbow: {
    say: 'A double rainbow right over the rooftops!',
    secs: 16, sound: 'chime',
    draw(c, u, t, w, h) {
      const a = Math.min(1, u * 4, (1 - u) * 4);
      const R = Math.min(w * .48, h * .76);
      c.save();
      c.lineWidth = 12;
      for (let i = 0; i < 6; i++) {
        c.globalAlpha = a * .55; c.strokeStyle = CLRS[i];
        c.beginPath(); c.arc(w / 2, h * .88, R - i * 11, Math.PI, 0); c.stroke();
        c.globalAlpha = a * .24;
        c.beginPath(); c.arc(w / 2, h * .88, R + 34 + i * 9, Math.PI, 0); c.stroke();
      }
      c.restore();
    },
  },
  leaves: {
    say: 'Autumn leaves are swirling through town.',
    secs: 16, sound: 'whoosh',
    draw(c, u, t, w, h) {
      const a = Math.min(1, u * 4, (1 - u) * 4);
      c.save(); c.globalAlpha = a;
      const cols = ['#e4563a', '#ff9a2e', '#ffd23a', '#c9602a'];
      for (let i = 0; i < 42; i++) {
        const x = ((i * 89 + t * (90 + (i % 4) * 20)) % (w + 80)) - 40;
        const y = ((i * 57 + t * 55 + Math.sin(t * 2 + i) * 24) % (h + 40)) - 20;
        c.save(); c.translate(x, y); c.rotate(t * 2 + i);
        D(c, 0, 0, 7, cols[i % 4], 3.5);
        c.restore();
      }
      c.restore();
    },
  },
  snow: {
    say: 'A gentle snow flurry! Catch a flake on your nose.',
    secs: 18, sound: 'twinkle',
    draw(c, u, t, w, h) {
      const a = Math.min(1, u * 4, (1 - u) * 4);
      c.save(); c.globalAlpha = a * .9;
      for (let i = 0; i < 80; i++) {
        const x = (i * 113 + Math.sin(t * 1.4 + i) * 32 + t * 18) % w;
        const y = (i * 67 + t * (45 + (i % 5) * 14)) % h;
        D(c, x < 0 ? x + w : x, y, 2 + (i % 3) * 1.1, '#fff');
      }
      c.restore();
    },
  },
  meteor: {
    say: 'A whole meteor shower! Wish fast!',
    night: true, secs: 13, sound: 'star',
    draw(c, u, t, w, h) {
      for (let i = 0; i < 16; i++) {
        const s = (t - i * .72) / .85;
        if (s < 0 || s > 1) continue;
        const x = w * (.08 + (i * .19 % .78)) + s * 240, y = h * (.04 + (i * .13 % .28)) + s * 110;
        const g = c.createLinearGradient(x, y, x - 95, y - 44);
        g.addColorStop(0, i % 3 ? '#fff6c4' : '#9ff0ff'); g.addColorStop(1, '#fff0');
        c.strokeStyle = g; c.lineWidth = 3.2; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 95, y - 44); c.stroke();
        D(c, x, y, 3, '#fff');
      }
    },
  },
  lanterns: {
    say: 'Floating sky lanterns! Every house sent one up.',
    night: true, secs: 18, sound: 'magic',
    draw(c, u, t, w, h) {
      const a = Math.min(1, u * 4, (1 - u) * 4);
      c.save(); c.globalAlpha = a;
      for (let i = 0; i < 22; i++) {
        const x = w * ((i * .23 + .05) % .9) + Math.sin(t * .9 + i) * 18;
        const y = h * 1.05 - ((u * 1.3 + (i % 5) * .12) * h);
        D(c, x, y, 16, 'rgba(255,190,90,.24)');
        c.fillStyle = i % 2 ? '#ff9a4a' : '#ffd25a';
        c.beginPath(); c.roundRect(x - 7, y - 10, 14, 18, 4); c.fill();
        D(c, x, y + 6, 4, '#fff8c4');
      }
      c.restore();
    },
  },
  balloons: {
    say: 'A whole fleet of hot-air balloons! Five of them!',
    secs: 22, sound: 'wind',
    draw(c, u, t, w, h) {
      for (let i = 0; i < 5; i++) {
        const x = -90 - i * 95 + (w + 520) * u, y = h * (.14 + (i % 3) * .09) + Math.sin(t + i) * 10;
        const s = .65 + (i % 3) * .18;
        c.save(); c.translate(x, y); c.scale(s, s);
        D(c, 0, -18, 26, CLRS[i]); D(c, 0, -18, 13, CLRS[(i + 2) % 6], 26);
        c.strokeStyle = '#6b4020'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-6, 7); c.lineTo(-5, 18); c.moveTo(6, 7); c.lineTo(5, 18); c.stroke();
        c.fillStyle = '#a86a34'; c.fillRect(-7, 18, 14, 10);
        c.restore();
      }
    },
  },
  cloudwhales: {
    say: 'Look up — the clouds are shaped like whales.',
    secs: 20, sound: 'whale',
    draw(c, u, t, w, h) {
      const a = Math.min(1, u * 4, (1 - u) * 4);
      c.save(); c.globalAlpha = a * .85;
      for (let i = 0; i < 2; i++) {
        const x = -140 + (w + 340) * u - i * 170, y = h * (.18 + i * .13) + Math.sin(t * .7 + i) * 8;
        c.save(); c.translate(x, y); c.scale(i ? .7 : 1, i ? .7 : 1);
        D(c, 0, 0, 48, '#fff', 22); D(c, 22, -6, 26, '#fff', 18); D(c, -30, 2, 22, '#fff', 14);
        P(c, '#fff', [-46, 0], [-68, -16], [-56, 4], [-68, 18]);
        D(c, 32, -4, 3, '#a8c6e8');
        c.restore();
      }
      c.restore();
    },
  },
  butterflies: {
    say: 'A flutter of giant painted butterflies is visiting.',
    secs: 16, sound: 'sparkle',
    draw(c, u, t, w, h) {
      const a = Math.min(1, u * 4, (1 - u) * 4);
      c.save(); c.globalAlpha = a;
      for (let i = 0; i < 14; i++) {
        const x = -40 + (w + 180) * ((u * 1.15 + i * .06) % 1.2) - 40;
        const y = h * (.15 + (i * .17 % .45)) + Math.sin(t * 3 + i * 2) * 18;
        const flap = Math.abs(Math.sin(t * 11 + i)) * 9 + 2;
        D(c, x - flap * .6, y, flap, CLRS[i % 6], 6);
        D(c, x + flap * .6, y, flap, CLRS[i % 6], 6);
        D(c, x, y, 2, '#1d2350', 7);
      }
      c.restore();
    },
  },
  kites: {
    say: 'Kite festival! Strings everywhere, mind your hat.',
    secs: 18, sound: 'whoosh',
    draw(c, u, t, w, h) {
      const a = Math.min(1, u * 4, (1 - u) * 4);
      c.save(); c.globalAlpha = a;
      for (let i = 0; i < 6; i++) {
        const x = w * (.14 + i * .14) + Math.sin(t * 1.6 + i) * 26;
        const y = h * (.18 + (i % 3) * .08) + Math.cos(t * 2 + i) * 14;
        c.strokeStyle = '#ffffff90'; c.lineWidth = 1.4;
        c.beginPath(); c.moveTo(x, y + 18); c.quadraticCurveTo(x - 18, y + 70, x - 34, h * .75); c.stroke();
        P(c, CLRS[i], [x, y - 18], [x + 14, y], [x, y + 18], [x - 14, y]);
        for (let b = 1; b <= 3; b++) D(c, x - b * 5, y + 18 + b * 11, 3, CLRS[(i + b) % 6]);
      }
      c.restore();
    },
  },
  biplane: {
    say: 'A looping circus biplane! Showing off, honestly.',
    secs: 14, sound: 'power-up',
    draw(c, u, t, w, h) {
      let x = -60 + (w + 140) * u, y = h * .24, ang = 0;
      if (u > .35 && u < .68) {
        const q = (u - .35) / .33 * Math.PI * 2;
        x = w * .48 + Math.sin(q) * 76; y = h * .24 - (1 - Math.cos(q)) * 58; ang = -q;
      }
      c.save(); c.translate(x, y); c.rotate(ang);
      D(c, 0, 0, 22, '#ffd23a', 7);
      P(c, '#e4483a', [-20, 0], [-28, -12], [-14, -4]);
      c.fillStyle = '#e4483a'; c.fillRect(-8, -14, 18, 5); c.fillRect(-8, 6, 18, 5);
      c.fillStyle = '#ffffff90'; c.fillRect(21, -11, 3, 22);
      c.restore();
    },
  },
  fireflies: {
    say: 'Fireflies are dancing over the whole town.',
    night: true, secs: 16, sound: 'crickets',
    draw(c, u, t, w, h) {
      const a = Math.min(1, u * 4, (1 - u) * 4);
      for (let i = 0; i < 36; i++) {
        const x = w * ((i * .19) % 1) + Math.sin(t * 1.1 + i * 2) * 28;
        const y = h * (.25 + (i * .13 % .65)) + Math.cos(t * 1.4 + i) * 20;
        const pulse = .3 + .7 * Math.abs(Math.sin(t * 3 + i));
        c.globalAlpha = a * pulse;
        D(c, x, y, 9, 'rgba(216,255,120,.32)');
        D(c, x, y, 2.8, '#eaff8a');
      }
      c.globalAlpha = 1;
    },
  },
  aurora: {
    say: 'The northern lights have wandered south for a peek.',
    night: true, secs: 18, sound: 'magic',
    draw(c, u, t, w, h) {
      const a = Math.min(1, u * 3, (1 - u) * 3);
      c.save(); c.globalCompositeOperation = 'lighter';
      for (let k = 0; k < 3; k++) {
        const g = c.createLinearGradient(0, h * .05, 0, h * .48);
        g.addColorStop(0, 'rgba(90,255,190,0)');
        g.addColorStop(.5, k === 1 ? `rgba(175,110,255,${.28 * a})` : `rgba(80,255,190,${.32 * a})`);
        g.addColorStop(1, 'rgba(80,255,190,0)');
        c.fillStyle = g;
        c.beginPath(); c.moveTo(0, h * .48);
        for (let x = 0; x <= w; x += 28) c.lineTo(x, h * (.1 + k * .05) + Math.sin(x * .008 + t * (.8 + k * .3) + k) * 34);
        c.lineTo(w, h * .48); c.fill();
      }
      c.restore();
    },
  },
  seagulls: {
    say: 'A noisy flock of seagulls! Guard your chips.',
    secs: 14, sound: 'bird',
    draw(c, u, t, w, h) {
      for (let i = 0; i < 9; i++) {
        const x = w + 50 - (w + 260) * u + (i % 4) * 38;
        const y = h * (.16 + (i % 3) * .08) + Math.sin(t * 3 + i) * 9;
        const f = Math.sin(t * 10 + i * 1.3) * 8;
        c.strokeStyle = '#fff'; c.lineWidth = 3;
        c.beginPath(); c.moveTo(x - 13, y - f); c.quadraticCurveTo(x - 5, y - 5, x, y); c.quadraticCurveTo(x + 5, y - 5, x + 13, y - f); c.stroke();
        D(c, x - 3, y + 1, 2, '#ff9a2a');
      }
    },
  },
  comets: {
    say: 'A bright green comet is cruising across the sky.',
    night: true, secs: 15, sound: 'twinkle',
    draw(c, u, t, w, h) {
      const x = -80 + (w + 200) * u, y = h * .14 + u * h * .18;
      const g = c.createLinearGradient(x, y, x - 180, y - 34);
      g.addColorStop(0, '#c8ffea'); g.addColorStop(.5, '#5ff0b880'); g.addColorStop(1, '#5ff0b800');
      P(c, g, [x, y - 7], [x - 180, y - 48], [x - 170, y - 16], [x, y + 7]);
      D(c, x, y, 10, '#e8fff6'); D(c, x, y, 18, 'rgba(120,255,200,.3)');
    },
  },
  bees: {
    say: 'Busy bees on their way to the flowerbeds.',
    secs: 14, sound: 'bee',
    draw(c, u, t, w, h) {
      for (let i = 0; i < 12; i++) {
        const x = -30 + (w + 180) * u - (i * 22);
        const y = h * (.24 + (i % 4) * .09) + Math.sin(t * 7 + i) * 10;
        D(c, x, y - 5, 4, '#ffffffb0', 3);
        D(c, x, y, 6, '#ffd23a', 4);
        c.fillStyle = '#1d2350'; c.fillRect(x - 2, y - 4, 2, 8); c.fillRect(x + 2, y - 3.5, 2, 7);
      }
    },
  },
  owls: {
    say: 'Barn owls out for their midnight patrol.',
    night: true, secs: 15, sound: 'owl',
    draw(c, u, t, w, h) {
      for (let i = 0; i < 3; i++) {
        const x = w + 50 - (w + 220) * u + i * 70;
        const y = h * (.18 + i * .09) + Math.sin(t * 2.5 + i) * 10;
        const f = Math.sin(t * 7 + i) * 11;
        P(c, '#f2e8d4', [x - 20, y - f], [x, y - 3], [x + 20, y - f], [x, y + 5]);
        D(c, x, y, 8, '#fff7e8', 7);
        D(c, x - 3, y - 1, 2, '#1d2350'); D(c, x + 2, y - 1, 2, '#1d2350');
      }
    },
  },
  bubbles: {
    say: 'Someone left the giant bubble machine running!',
    secs: 16, sound: 'bubbles',
    draw(c, u, t, w, h) {
      const a = Math.min(1, u * 4, (1 - u) * 4);
      c.save(); c.globalAlpha = a;
      for (let i = 0; i < 24; i++) {
        const x = (w * ((i * .17) % 1) + Math.sin(t * 1.4 + i) * 26 + t * 24) % w;
        const y = h - ((u * 1.2 + (i % 5) * .16) * h * 1.1) % (h + 60);
        const r = 10 + (i % 4) * 6;
        c.strokeStyle = '#ffffffb0'; c.lineWidth = 2; c.fillStyle = 'rgba(200,245,255,.22)';
        c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.stroke();
        D(c, x - r * .3, y - r * .3, r * .22, '#fff');
      }
      c.restore();
    },
  },
  trainwhistle: {
    say: 'A puff of steam and a cheerful whistle from the valley!',
    secs: 14, sound: 'train-toot',
    draw(c, u, t, w, h) {
      const a = Math.min(1, u * 4, (1 - u) * 4);
      c.save(); c.globalAlpha = a * .8;
      for (let i = 0; i < 12; i++) {
        const p = (u * 1.4 + i * .07) % 1;
        const x = w * .1 + p * w * .85;
        const y = h * .24 - Math.sin(p * Math.PI) * 35 + Math.sin(t * 2 + i) * 8;
        D(c, x, y, 16 + p * 18, '#fff', 12 + p * 12);
      }
      c.restore();
    },
  },
};
