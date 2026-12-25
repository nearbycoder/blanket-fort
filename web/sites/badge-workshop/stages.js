// Six ceremony backdrops for The Badge Workshop.
const grad = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach(([p, q]) => g.addColorStop(p, q)); return g; };
const disc = (c, x, y, r, f) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.fill(); };
const podium = (c, cx, fl, k, body, rim, ink, name) => {
  c.fillStyle = body; c.beginPath(); c.roundRect(cx - 150 * k, fl - 26 * k, 300 * k, 74 * k, 12); c.fill();
  c.fillStyle = rim; c.fillRect(cx - 150 * k, fl - 6 * k, 300 * k, 8 * k);
  c.fillStyle = ink; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.font = `400 ${32 * k}px "Bagel Fat One"`;
  const m = c.measureText(name).width;
  if (m > 270 * k) c.font = `400 ${32 * k * (270 * k) / m}px "Bagel Fat One"`;
  c.fillText(name, cx, fl + 26 * k);
};

export const STAGES = {
  theatre: {
    name: 'Grand Theatre',
    bg(c, w, hh, T, k, fl, s) {
      const cx = w / 2;
      c.fillStyle = grad(c, 0, 0, 0, fl, [0, '#2b1445'], [1, '#8a3a88']); c.fillRect(0, 0, w, fl);
      for (let i = 0; i < 40; i++) disc(c, (i * 173) % w, (i * 71) % (fl * .8), 2 + i % 3, `rgba(255,240,180,${.3 + .5 * Math.sin(T * 2 + i * 1.7) ** 2})`);
      c.fillStyle = grad(c, 0, fl, 0, hh, [0, '#c98a4a'], [1, '#7d4a22']); c.fillRect(0, fl, w, hh - fl);
      c.fillStyle = '#0001'; for (let i = -8; i < 9; i++) { c.beginPath(); c.moveTo(cx + i * 60, fl); c.lineTo(cx + i * 60 + 4, fl); c.lineTo(cx + i * 160 + 8, hh); c.lineTo(cx + i * 160, hh); c.fill(); }
      for (const q of [-1, 1]) { c.fillStyle = '#ffffff1f'; const a = Math.sin(T * 1.4 + q) * 60 * (s.on ? .3 : 1); c.beginPath(); c.moveTo(cx + q * w * .42, -20); c.lineTo(cx - 90 * k + a, fl + 30); c.lineTo(cx + 90 * k + a, fl + 30); c.fill(); }
      podium(c, cx, fl, k, '#ffd45a', '#e09a24', '#3a1d3f', s.who.n);
    },
    fg(c, w, hh, T, k, fl) {
      const cu = Math.max(0, 1 - T * 1.1);
      for (const q of [-1, 1]) { const ww = w * (.09 + cu * .45), x0 = q < 0 ? 0 : w - ww; for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? '#c22f4a' : '#a3203a'; c.fillRect(x0 + i * ww / 6, 0, ww / 6 + 1, fl + 24); } c.fillStyle = '#ffd45a'; c.fillRect(x0, fl + 16, ww, 9); }
      c.fillStyle = '#a3203a'; c.beginPath(); c.moveTo(0, 0); for (let i = 0; i < 8; i++) c.quadraticCurveTo((i + .5) * w / 8, 74, (i + 1) * w / 8, 22); c.lineTo(w, 0); c.fill();
    },
  },
  garden: {
    name: 'Sunny Garden',
    bg(c, w, hh, T, k, fl, s) {
      const cx = w / 2;
      c.fillStyle = grad(c, 0, 0, 0, fl, [0, '#62c4f8'], [1, '#ddf7ff']); c.fillRect(0, 0, w, fl);
      disc(c, w * .82, fl * .22, 44 * k, '#ffe26a');
      for (let i = 0; i < 4; i++) {
        const x = ((i * 260 + T * 18) % (w + 180)) - 90, y = fl * (.16 + (i % 2) * .14);
        for (const [dx, dy, r] of [[-24, 6, 18], [0, -6, 26], [24, 6, 19]]) disc(c, x + dx * k, y + dy * k, r * k, '#ffffffdd');
      }
      c.fillStyle = '#8ad468'; c.beginPath(); c.moveTo(0, fl); c.quadraticCurveTo(w * .25, fl - 90 * k, w * .55, fl - 30 * k); c.quadraticCurveTo(w * .8, fl - 95 * k, w, fl - 20 * k); c.lineTo(w, fl + 10); c.lineTo(0, fl + 10); c.fill();
      c.fillStyle = grad(c, 0, fl, 0, hh, [0, '#64bc4e'], [1, '#3b8834']); c.fillRect(0, fl, w, hh - fl);
      const fc = ['#ff7aa8', '#ffd45a', '#ffffff', '#ff9854'];
      for (let i = 0; i < 18; i++) { const fx = (i * 89 + 20) % w, fy = fl + 10 + (i * 37) % Math.max(20, (hh - fl) * .35); disc(c, fx, fy, 5 * k, fc[i % 4]); disc(c, fx, fy, 2 * k, '#ffd45a'); }
      podium(c, cx, fl, k, '#f3d9a8', '#c98a4a', '#4a2810', s.who.n);
    },
    fg(c, w, hh, T, k) {
      const cols = ['#ff6f91', '#ffd45a', '#58c868', '#4ab8f0', '#b478f0'];
      c.strokeStyle = '#fff8ea'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 12); c.quadraticCurveTo(w / 2, 76, w, 12); c.stroke();
      for (let i = 0; i < 12; i++) {
        const u = (i + .5) / 12, x = u * w, y = 12 + 4 * u * (1 - u) * 32, sw = Math.sin(T * 3 + i) * 3;
        c.fillStyle = cols[i % 5]; c.beginPath(); c.moveTo(x - 16 * k, y); c.lineTo(x + 16 * k, y); c.lineTo(x + sw, y + 32 * k); c.closePath(); c.fill();
      }
    },
  },
  castle: {
    name: 'Starry Castle',
    bg(c, w, hh, T, k, fl, s) {
      const cx = w / 2;
      c.fillStyle = grad(c, 0, 0, 0, fl, [0, '#141a42'], [1, '#3c347a']); c.fillRect(0, 0, w, fl);
      for (let i = 0; i < 55; i++) disc(c, (i * 151) % w, (i * 67) % (fl * .82), 1.5 + i % 3, `rgba(255,248,200,${.25 + .6 * Math.sin(T * 2.4 + i) ** 2})`);
      disc(c, w * .18, fl * .22, 34 * k, '#ffe88a'); disc(c, w * .18 + 13 * k, fl * .22 - 7 * k, 30 * k, '#1c2050');
      c.fillStyle = '#4c4684'; c.fillRect(0, fl - 84 * k, w, 86 * k);
      for (let x = 0; x < w; x += 48 * k) c.fillRect(x, fl - 106 * k, 28 * k, 26 * k);
      for (const tx of [w * .14, w * .86]) {
        c.fillStyle = '#5e569c'; c.fillRect(tx - 34 * k, fl - 190 * k, 68 * k, 190 * k);
        c.fillStyle = '#d93a58'; c.beginPath(); c.moveTo(tx - 44 * k, fl - 190 * k); c.lineTo(tx, fl - 260 * k); c.lineTo(tx + 44 * k, fl - 190 * k); c.fill();
        c.fillStyle = '#ffd45a'; c.beginPath(); c.moveTo(tx, fl - 260 * k); c.lineTo(tx + 34 * k, fl - 250 * k + Math.sin(T * 5) * 4); c.lineTo(tx, fl - 240 * k); c.fill();
      }
      c.fillStyle = grad(c, 0, fl, 0, hh, [0, '#6a6298'], [1, '#3c3664']); c.fillRect(0, fl, w, hh - fl);
      c.fillStyle = '#b82848'; c.beginPath(); c.moveTo(cx - 110 * k, fl); c.lineTo(cx + 110 * k, fl); c.lineTo(cx + 180 * k, hh); c.lineTo(cx - 180 * k, hh); c.fill();
      podium(c, cx, fl, k, '#e8e2f6', '#ffd45a', '#241c4a', s.who.n);
    },
    fg() {},
  },
  circus: {
    name: 'Rainbow Big Top',
    bg(c, w, hh, T, k, fl, s) {
      const cx = w / 2, stripes = ['#ff6478', '#fff5dc', '#4ac0f8', '#fff5dc', '#ffd24a', '#fff5dc'];
      for (let i = 0; i < 12; i++) {
        c.fillStyle = stripes[i % stripes.length];
        c.beginPath(); c.moveTo(cx, -40); c.lineTo((i / 12) * w, fl + 10); c.lineTo(((i + 1) / 12) * w, fl + 10); c.closePath(); c.fill();
      }
      c.fillStyle = grad(c, 0, fl, 0, hh, [0, '#f2c464'], [1, '#c88c34']); c.fillRect(0, fl, w, hh - fl);
      c.strokeStyle = '#e8443c'; c.lineWidth = 10 * k; c.beginPath(); c.ellipse(cx, fl + 40 * k, 220 * k, 46 * k, 0, 0, 6.283); c.stroke();
      podium(c, cx, fl, k, '#e8443c', '#ffd45a', '#fffaf0', s.who.n);
    },
    fg(c, w, hh, T, k) {
      const cols = ['#ffd45a', '#ff7aa8', '#7ce8ff', '#a8f07a'];
      for (let i = 0; i < 14; i++) {
        const x = (i + .5) * w / 14, y = 26 + Math.sin(i * .7) * 14, glow = .55 + .45 * Math.sin(T * 5 + i);
        disc(c, x, y, 8 * k, cols[i % 4]);
        c.globalAlpha = glow * .45; disc(c, x, y, 16 * k, cols[i % 4]); c.globalAlpha = 1;
      }
    },
  },
  library: {
    name: 'Cosy Library',
    bg(c, w, hh, T, k, fl, s) {
      const cx = w / 2;
      c.fillStyle = '#5a321c'; c.fillRect(0, 0, w, fl);
      const bookCols = ['#d93a3f', '#2b7fd0', '#3f9f4b', '#f3b41f', '#8258e8', '#168f8d', '#d84a94', '#f07a2a'];
      for (let row = 0; row < 4; row++) {
        const sy = fl - 32 * k - row * 72 * k;
        c.fillStyle = '#3c1e10'; c.fillRect(0, sy - 58 * k, w, 58 * k);
        let x = 8;
        for (let i = 0; x < w; i++) {
          const bw = (16 + ((i * 13 + row * 7) % 14)) * k, bh = (38 + ((i * 19 + row * 11) % 18)) * k;
          c.fillStyle = bookCols[(i + row * 3) % bookCols.length]; c.fillRect(x, sy - bh, bw - 2, bh);
          c.fillStyle = '#ffffff33'; c.fillRect(x + 2, sy - bh + 6 * k, bw - 6, 3 * k);
          x += bw;
        }
        c.fillStyle = '#8a522c'; c.fillRect(0, sy, w, 12 * k);
      }
      const glow = c.createRadialGradient(cx, fl * .3, 20, cx, fl * .5, w * .55);
      glow.addColorStop(0, `rgba(255,220,140,${.28 + Math.sin(T * 2) * .03})`); glow.addColorStop(1, 'rgba(255,220,140,0)');
      c.fillStyle = glow; c.fillRect(0, 0, w, fl);
      c.fillStyle = grad(c, 0, fl, 0, hh, [0, '#a8643a'], [1, '#6d3d1f']); c.fillRect(0, fl, w, hh - fl);
      c.fillStyle = '#b8324a'; c.beginPath(); c.ellipse(cx, fl + 42 * k, 210 * k, 44 * k, 0, 0, 6.283); c.fill();
      c.strokeStyle = '#ffd45a'; c.lineWidth = 4 * k; c.stroke();
      podium(c, cx, fl, k, '#2f6a52', '#ffd45a', '#fff8ec', s.who.n);
    },
    fg() {},
  },
  sea: {
    name: 'Undersea Pearl',
    bg(c, w, hh, T, k, fl, s) {
      const cx = w / 2;
      c.fillStyle = grad(c, 0, 0, 0, fl, [0, '#1484a8'], [1, '#0c4870']); c.fillRect(0, 0, w, fl);
      for (let i = -2; i <= 2; i++) {
        c.fillStyle = '#8ef0ff1a'; c.beginPath(); c.moveTo(cx + i * 110 * k, 0); c.lineTo(cx + i * 110 * k + 50 * k, 0);
        c.lineTo(cx + i * 170 * k + 80 * k + Math.sin(T + i) * 18, fl); c.lineTo(cx + i * 170 * k - 30 * k + Math.sin(T + i) * 18, fl); c.fill();
      }
      for (let i = 0; i < 16; i++) {
        const bx = (i * 97 + Math.sin(T * 1.4 + i) * 16) % w, by = fl - ((T * (28 + (i % 4) * 10) + i * 53) % (fl + 30));
        c.strokeStyle = '#c8f8ff88'; c.lineWidth = 2; c.beginPath(); c.arc(bx, by, (4 + i % 5) * k, 0, 6.283); c.stroke();
      }
      for (let i = 0; i < 8; i++) {
        const sx = (i + .5) * w / 8;
        c.strokeStyle = i % 2 ? '#2eb888' : '#1e9670'; c.lineWidth = 10 * k; c.lineCap = 'round';
        c.beginPath(); c.moveTo(sx, fl + 10); c.quadraticCurveTo(sx + Math.sin(T * 2 + i) * 18, fl - 60 * k, sx + Math.sin(T * 2 + i + 1) * 24, fl - 125 * k); c.stroke();
      }
      c.fillStyle = grad(c, 0, fl, 0, hh, [0, '#f0d49a'], [1, '#c89e58']); c.fillRect(0, fl, w, hh - fl);
      c.fillStyle = '#ffd4e6'; c.beginPath(); c.ellipse(cx, fl - 18 * k, 165 * k, 46 * k, 0, Math.PI, 0); c.fill();
      podium(c, cx, fl, k, '#fff0f6', '#ff9ec4', '#242c58', s.who.n);
    },
    fg() {},
  },
};
