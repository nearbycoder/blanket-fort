// Light, glow & magic toys: Plasma Globe, Aurora Sky, Glow Pegs, Rainbow Prism, Firefly Jar, Glow Ribbons, Magnetic Dust.
import { sfx } from '/shared/sounds.js';
import { rnd, pick, clamp, calm, beep } from '/shared/fort.js';
import { shape } from '/shared/scenery.js';

const TAU = Math.PI * 2;
const svg = (s) => `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;

// 1. Plasma Globe
export const plasmaGlobe = {
  id: 'plasma-globe',
  name: 'Plasma Globe',
  cat: 'magic',
  how: 'Touch anywhere on the glass sphere! Electric plasma arcs snap straight to your finger.',
  icon: svg('<path d="M14 37h20l4 7H10z" fill="#2d3458"/><circle cx="24" cy="21" r="17" fill="#170c3b" stroke="#8a78ff" stroke-width="2.2"/><circle cx="24" cy="21" r="5" fill="#ff62c8"/><path d="M24 21l-9-9M24 21l11-7M24 21l7 10M24 21l-10 8" stroke="#6cecff" stroke-width="2.2" stroke-linecap="round"/>'),
  make(w, hh) {
    const THEMES = [
      { name: 'Violet', core: '#ff52be', arc: '#78f2ff', tip: '#ff70e0' },
      { name: 'Emerald', core: '#68ff9a', arc: '#b8ff6a', tip: '#5cf0ff' },
      { name: 'Solar', core: '#ff9638', arc: '#ffe66a', tip: '#ff5a7a' },
    ];
    let W = w, H = hh, theme = 0, touch = null, pulse = 0, t = 0, lastZap = 0;
    const freeArcs = Array.from({ length: 8 }, (_, i) => ({ a: (i / 8) * TAU, va: rnd(-.8, .8), s: rnd(0, 99) }));
    const sphere = () => {
      const r = clamp(Math.min(W * .42, (H - 220) * .48), 105, 225);
      return { cx: W / 2, cy: Math.max(84 + r, (H - 135) * .47), r };
    };
    const drawBolt = (c, x0, y0, x1, y1, col, width, jag, seed) => {
      const steps = 11;
      const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len, ny = dx / len;
      c.beginPath(); c.moveTo(x0, y0);
      for (let i = 1; i < steps; i++) {
        const u = i / steps;
        const off = Math.sin(u * 13 + seed + t * (calm ? 5 : 22)) * Math.sin(u * Math.PI) * jag;
        c.lineTo(x0 + dx * u + nx * off, y0 + dy * u + ny * off);
      }
      c.lineTo(x1, y1);
      c.strokeStyle = col; c.lineWidth = width; c.lineCap = 'round'; c.stroke();
    };
    const updateTouch = (x, y) => {
      const S = sphere();
      const dx = x - S.cx, dy = y - S.cy, d = Math.hypot(dx, dy) || 1;
      if (d < S.r * 1.25) {
        const cl = Math.min(d, S.r * .97);
        touch = { x: S.cx + (dx / d) * cl, y: S.cy + (dy / d) * cl };
        if (t - lastZap > .16) {
          lastZap = t;
          sfx('laser-soft', { vol: .16, rate: rnd(1.5, 2.2) });
          beep(rnd(260, 440), .08, { type: 'sawtooth', vol: .02 });
        }
      } else touch = null;
    };
    return {
      get tools() {
        return [
          [`Glow: ${THEMES[theme].name}`, () => { theme = (theme + 1) % THEMES.length; sfx('sparkle', { vol: .5 }); }],
          ['Energy Pulse!', () => { pulse = 1; sfx('power-up', { vol: .5 }); }],
        ];
      },
      size(a, b) { W = a; H = b; },
      down: updateTouch,
      move: updateTouch,
      up() { touch = null; },
      draw(c, _, __, dt) {
        t += dt; pulse = Math.max(0, pulse - dt * 1.4);
        const S = sphere(), T = THEMES[theme];
        const bg = c.createRadialGradient(S.cx, S.cy, 20, S.cx, S.cy, Math.max(W, H) * .75);
        bg.addColorStop(0, '#1e1048'); bg.addColorStop(1, '#060516');
        c.fillStyle = bg; c.fillRect(0, 0, W, H);

        // Stand base
        const baseY = S.cy + S.r * .84;
        const stand = c.createLinearGradient(S.cx - S.r * .6, baseY, S.cx + S.r * .6, baseY);
        stand.addColorStop(0, '#1a1d36'); stand.addColorStop(.5, '#465282'); stand.addColorStop(1, '#15182e');
        c.fillStyle = stand;
        c.beginPath();
        c.moveTo(S.cx - S.r * .45, baseY);
        c.lineTo(S.cx + S.r * .45, baseY);
        c.lineTo(S.cx + S.r * .65, baseY + S.r * .38);
        c.quadraticCurveTo(S.cx, baseY + S.r * .48, S.cx - S.r * .65, baseY + S.r * .38);
        c.closePath(); c.fill();

        // Dark glass interior
        c.save();
        c.beginPath(); c.arc(S.cx, S.cy, S.r, 0, TAU); c.clip();
        const ig = c.createRadialGradient(S.cx, S.cy, 6, S.cx, S.cy, S.r);
        ig.addColorStop(0, T.core + '55'); ig.addColorStop(.45, '#120832'); ig.addColorStop(1, '#060318');
        c.fillStyle = ig; c.fillRect(S.cx - S.r, S.cy - S.r, S.r * 2, S.r * 2);

        // Pulse wave
        if (pulse > .02) {
          c.strokeStyle = T.arc; c.lineWidth = 6 * pulse; c.globalAlpha = pulse;
          c.beginPath(); c.arc(S.cx, S.cy, S.r * (1 - pulse), 0, TAU); c.stroke();
          c.globalAlpha = 1;
        }

        // Electric filaments
        c.globalCompositeOperation = 'lighter';
        for (const f of freeArcs) {
          f.a += (f.va + Math.sin(t * .9 + f.s) * .45) * dt * (calm ? .3 : 1);
          const ex = S.cx + Math.cos(f.a) * S.r * .96, ey = S.cy + Math.sin(f.a) * S.r * .96;
          drawBolt(c, S.cx, S.cy, ex, ey, T.core + '88', 5, 18 + pulse * 14, f.s);
          drawBolt(c, S.cx, S.cy, ex, ey, T.arc, 1.8, 18 + pulse * 14, f.s);
          c.fillStyle = T.tip;
          c.beginPath(); c.arc(ex, ey, 6, 0, TAU); c.fill();
        }
        // Strong bright lightning arcs snapping to finger
        if (touch) {
          for (let k = 0; k < 3; k++) {
            drawBolt(c, S.cx, S.cy, touch.x, touch.y, T.tip + '99', 8 - k * 2, 14 + k * 6, k * 19);
            drawBolt(c, S.cx, S.cy, touch.x, touch.y, '#ffffff', 2.4, 14 + k * 6, k * 19);
          }
          const fg = c.createRadialGradient(touch.x, touch.y, 2, touch.x, touch.y, 38);
          fg.addColorStop(0, '#ffffff'); fg.addColorStop(.35, T.arc); fg.addColorStop(1, '#0000');
          c.fillStyle = fg; c.beginPath(); c.arc(touch.x, touch.y, 38, 0, TAU); c.fill();
        }
        c.globalCompositeOperation = 'source-over';

        // Inner Tesla electrode ball
        const cr = S.r * .17;
        const cg = c.createRadialGradient(S.cx - cr * .3, S.cy - cr * .3, 2, S.cx, S.cy, cr * 1.4);
        cg.addColorStop(0, '#fff'); cg.addColorStop(.45, T.core); cg.addColorStop(1, '#200838');
        c.fillStyle = cg; c.beginPath(); c.arc(S.cx, S.cy, cr, 0, TAU); c.fill();
        c.restore();

        // Outer glass shell reflection
        c.strokeStyle = '#c8dcff77'; c.lineWidth = 3;
        c.beginPath(); c.arc(S.cx, S.cy, S.r, 0, TAU); c.stroke();
        c.strokeStyle = '#ffffff80'; c.lineWidth = S.r * .055; c.lineCap = 'round';
        c.beginPath(); c.arc(S.cx, S.cy, S.r * .86, Math.PI * 1.1, Math.PI * 1.38); c.stroke();
      },
    };
  },
};

// 2. Aurora Sky & Snow Cabin
export const auroraLamp = {
  id: 'aurora-lamp',
  name: 'Aurora Sky',
  cat: 'magic',
  how: 'Paint glowing ribbons of northern lights across the Arctic sky! Watch them shimmer over the snowy cabin.',
  icon: svg('<rect x="4" y="4" width="40" height="40" rx="10" fill="#0e1b44"/><path d="M6 22q10-12 18-4t18-6" stroke="#46f5b0" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M8 27q11-10 18-3t14-5" stroke="#9678ff" stroke-width="3.5" stroke-linecap="round" fill="none"/><path d="M4 36q14-6 24-2t16-2v12H4z" fill="#e6f2ff"/><path d="M29 36v-6h7v6z" fill="#c8683a"/><rect x="31" y="32" width="3" height="3" fill="#ffd66b"/>'),
  make(w, hh) {
    const PALS = [
      { name: 'Arctic', cols: ['#3cf5a8', '#22d4e8', '#9c6bff'] },
      { name: 'Berry', cols: ['#ff68c4', '#a870ff', '#5ce4ff'] },
      { name: 'Emerald', cols: ['#80ff72', '#2ef0c2', '#ffd66b'] },
    ];
    let W = w, H = hh, pal = 0, t = 0, ribbons = [], cur = null, stars = [], flakes = [], shooters = [];
    const init = () => {
      stars = Array.from({ length: 75 }, () => [rnd(0, W), rnd(0, H * .72), rnd(1, 2.4), rnd(0, 6)]);
      flakes = Array.from({ length: calm ? 25 : 70 }, () => ({ x: rnd(0, W), y: rnd(0, H), r: rnd(1.5, 3.8), vy: rnd(18, 44), z: rnd(0, 6) }));
      if (!ribbons.length) {
        // Seed one gentle ribbon
        const pts = [];
        for (let i = 0; i <= 18; i++) pts.push({ x: W * (.1 + (i / 18) * .8), y: H * .28 + Math.sin(i * .5) * 34 });
        ribbons.push({ pts, ci: 0, age: 0 });
      }
    };
    init();
    const shoot = () => {
      shooters.push({ x: rnd(W * .15, W * .85), y: rnd(30, H * .28), vx: rnd(240, 420) * (Math.random() < .5 ? 1 : -1), vy: rnd(70, 140), l: .9 });
      sfx('twinkle', { vol: .5 });
    };
    return {
      get tools() {
        return [
          [`Sky: ${PALS[pal].name}`, () => { pal = (pal + 1) % PALS.length; sfx('magic', { vol: .45 }); }],
          ['Shooting Star', shoot],
          ['Clear Lights', () => { ribbons = []; sfx('whoosh', { vol: .35 }); }],
        ];
      },
      size(a, b) { W = a; H = b; init(); },
      down(x, y) {
        cur = { pts: [{ x, y }], ci: ribbons.length % 3, age: 0 };
        ribbons.push(cur);
        if (ribbons.length > 9) ribbons.shift();
        beep(392 + (ribbons.length % 5) * 65, .5, { type: 'sine', vol: .045 });
      },
      move(x, y) {
        if (!cur) return;
        const last = cur.pts.at(-1);
        if (Math.hypot(x - last.x, y - last.y) > 12) {
          cur.pts.push({ x, y });
          if (cur.pts.length > 60) cur.pts.shift();
        }
      },
      up() { cur = null; },
      draw(c, _, __, dt) {
        t += dt;
        const sky = c.createLinearGradient(0, 0, 0, H);
        sky.addColorStop(0, '#070c26'); sky.addColorStop(.55, '#132654'); sky.addColorStop(1, '#1b3864');
        c.fillStyle = sky; c.fillRect(0, 0, W, H);

        // Twinkling stars
        for (const [sx, sy, sr, ph] of stars) {
          c.fillStyle = `rgba(255,255,255,${.3 + .45 * Math.sin(t * 1.8 + ph)})`;
          c.beginPath(); c.arc(sx, sy, sr, 0, TAU); c.fill();
        }
        // Shooting stars
        shooters = shooters.filter((s) => (s.l -= dt) > 0);
        for (const s of shooters) {
          s.x += s.vx * dt; s.y += s.vy * dt;
          c.strokeStyle = `rgba(255,250,210,${s.l})`; c.lineWidth = 3; c.lineCap = 'round';
          c.beginPath(); c.moveTo(s.x, s.y); c.lineTo(s.x - s.vx * .14, s.y - s.vy * .14); c.stroke();
        }

        // Aurora curtains
        const P = PALS[pal].cols;
        c.globalCompositeOperation = 'lighter';
        for (const r of ribbons) {
          r.age += dt;
          if (r.pts.length < 2) continue;
          const col = P[r.ci % 3], col2 = P[(r.ci + 1) % 3];
          for (let i = 0; i < r.pts.length - 1; i++) {
            const p0 = r.pts[i], p1 = r.pts[i + 1];
            const w0 = Math.sin(t * 1.4 + i * .35 + r.ci) * (calm ? 4 : 14);
            const w1 = Math.sin(t * 1.4 + (i + 1) * .35 + r.ci) * (calm ? 4 : 14);
            const hCurt = 95 + Math.sin(t * 1.1 + i * .25) * 32;
            const gr = c.createLinearGradient(0, p0.y + w0 - hCurt, 0, p0.y + w0 + 20);
            gr.addColorStop(0, col2 + '00');
            gr.addColorStop(.45, col2 + '48');
            gr.addColorStop(.82, col + '92');
            gr.addColorStop(1, col + '00');
            c.fillStyle = gr;
            c.beginPath();
            c.moveTo(p0.x, p0.y + w0 + 16);
            c.lineTo(p1.x, p1.y + w1 + 16);
            c.lineTo(p1.x, p1.y + w1 - hCurt);
            c.lineTo(p0.x, p0.y + w0 - hCurt);
            c.closePath(); c.fill();
          }
        }
        c.globalCompositeOperation = 'source-over';

        // Snowy hills, pines & glowing cozy cabin
        const groundY = H - 150;
        c.fillStyle = '#c8dff8';
        c.beginPath(); c.moveTo(0, H);
        for (let x = 0; x <= W + 24; x += 24) c.lineTo(x, groundY + Math.sin(x * .006 + 1) * 18);
        c.lineTo(W, H); c.fill();
        c.fillStyle = '#eaf4ff';
        c.beginPath(); c.moveTo(0, H);
        for (let x = 0; x <= W + 24; x += 24) c.lineTo(x, groundY + 24 + Math.cos(x * .008) * 12);
        c.lineTo(W, H); c.fill();

        // Pine trees
        for (const f of [.12, .22, .76, .87, .93]) {
          const tx = W * f, ty = groundY + 14;
          c.fillStyle = '#18424a';
          for (let k = 0; k < 3; k++) {
            c.beginPath(); c.moveTo(tx, ty - 56 + k * 14); c.lineTo(tx + 14 + k * 5, ty - 26 + k * 14); c.lineTo(tx - 14 - k * 5, ty - 26 + k * 14); c.fill();
          }
          c.fillStyle = '#ffffffcc';
          c.beginPath(); c.moveTo(tx, ty - 56); c.lineTo(tx + 8, ty - 40); c.lineTo(tx - 8, ty - 40); c.fill();
        }
        // Cozy miniature snow cabin
        const cx = W * .52, cy = groundY + 18;
        c.fillStyle = '#9a4e2c'; c.fillRect(cx - 26, cy - 30, 52, 30);
        c.fillStyle = '#5c2616'; c.beginPath(); c.moveTo(cx - 34, cy - 28); c.lineTo(cx, cy - 52); c.lineTo(cx + 34, cy - 28); c.fill();
        c.fillStyle = '#fff'; c.beginPath(); c.moveTo(cx - 35, cy - 28); c.lineTo(cx, cy - 54); c.lineTo(cx + 35, cy - 28); c.lineTo(cx + 28, cy - 24); c.lineTo(cx, cy - 45); c.lineTo(cx - 28, cy - 24); c.fill();
        // Glowing windows & chimney puff
        c.fillStyle = '#ffe078'; c.fillRect(cx - 18, cy - 20, 11, 11); c.fillRect(cx + 7, cy - 20, 11, 11);
        c.fillStyle = '#ffe07830'; c.beginPath(); c.arc(cx, cy - 14, 42, 0, TAU); c.fill();
        c.fillStyle = '#ffffff66';
        for (let i = 0; i < 3; i++) {
          const p = (t * .5 + i * .33) % 1;
          c.beginPath(); c.arc(cx + 14 + Math.sin(t + i) * 5 + p * 12, cy - 52 - p * 34, 4 + p * 6, 0, TAU); c.fill();
        }

        // Falling snow
        c.fillStyle = '#ffffffcc';
        for (const f of flakes) {
          f.y += f.vy * dt; f.x += Math.sin(t + f.z) * 14 * dt;
          if (f.y > H - 100) { f.y = -6; f.x = rnd(0, W); }
          c.beginPath(); c.arc(f.x, f.y, f.r, 0, TAU); c.fill();
        }
      },
    };
  },
};

// 3. Glow Pegs (Lite-Brite pegboard)
export const glowPegs = {
  id: 'glow-pegs',
  name: 'Glow Pegs',
  cat: 'magic',
  how: 'Tap or drag to snap glowing neon pegs into the dark board! Tap a lit peg to pop it out.',
  icon: svg('<rect x="5" y="5" width="38" height="38" rx="8" fill="#181c36" stroke="#485488" stroke-width="2"/><circle cx="15" cy="15" r="4" fill="#ff5fa8"/><circle cx="24" cy="15" r="4" fill="#ffd66b"/><circle cx="33" cy="15" r="4" fill="#46f09a"/><circle cx="15" cy="24" r="4" fill="#46c8ff"/><circle cx="24" cy="24" r="4" fill="#ff5fa8"/><circle cx="33" cy="24" r="4" fill="#b480ff"/><circle cx="24" cy="33" r="4" fill="#ffd66b"/>'),
  make(w, hh) {
    const COLS = ['#ff4fa8', '#ff9438', '#ffe048', '#46f592', '#42d4ff', '#a878ff', '#ffffff'];
    const GUIDES = [
      { name: 'Heart', pts: [[5,2],[6,2],[8,2],[9,2],[4,3],[7,3],[10,3],[4,4],[10,4],[5,5],[9,5],[6,6],[8,6],[7,7]] },
      { name: 'Rocket', pts: [[7,1],[6,2],[8,2],[6,3],[7,3],[8,3],[6,4],[8,4],[5,5],[6,5],[8,5],[9,5],[6,6],[7,6],[8,6],[6,7],[8,7]] },
      { name: 'Crown', pts: [[3,2],[7,1],[11,2],[3,3],[5,4],[7,2],[9,4],[11,3],[3,4],[11,4],[3,5],[4,5],[5,5],[6,5],[7,5],[8,5],[9,5],[10,5],[11,5],[3,6],[7,6],[11,6]] },
      { name: 'Free', pts: [] },
    ];
    const COLS_N = 15, ROWS_N = 9;
    let W = w, H = hh, colIdx = 0, guideIdx = 0, blink = false, t = 0, dragMode = 1, lastCell = -1;
    const pegs = new Int8Array(COLS_N * ROWS_N).fill(-1);
    // Pre-light a cute starter star
    [[7,1,2],[6,3,2],[8,3,2],[4,3,0],[10,3,0],[5,5,4],[9,5,4],[7,4,6],[4,7,3],[10,7,3]].forEach(([x, y, c]) => { pegs[y * COLS_N + x] = c; });
    const board = () => {
      const top = 74, bot = H - 186;
      const bw = Math.min(W - 28, 660), bh = Math.min(bot - top, bw * (ROWS_N / COLS_N));
      const w2 = bh * (COLS_N / ROWS_N);
      return { x: (W - w2) / 2, y: top + (bot - top - bh) / 2, w: w2, h: bh, dx: w2 / COLS_N, dy: bh / ROWS_N };
    };
    const paletteY = () => H - 152;
    const cellAt = (x, y) => {
      const B = board();
      const c = Math.floor((x - B.x) / B.dx), r = Math.floor((y - B.y) / B.dy);
      if (c >= 0 && c < COLS_N && r >= 0 && r < ROWS_N) return r * COLS_N + c;
      return -1;
    };
    const setCell = (idx, val) => {
      if (idx < 0 || pegs[idx] === val) return;
      pegs[idx] = val;
      if (val >= 0) { sfx('pop', { vol: .45, rate: .9 + val * .08 }); beep(330 + val * 65, .14, { type: 'sine', vol: .05 }); }
      else sfx('tick', { vol: .4 });
    };
    return {
      get tools() {
        return [
          [`Guide: ${GUIDES[guideIdx].name}`, () => { guideIdx = (guideIdx + 1) % GUIDES.length; sfx('page', { vol: .45 }); }],
          [blink ? 'Twinkle: On' : 'Twinkle: Off', () => { blink = !blink; sfx('sparkle', { vol: .45 }); }],
          ['Clear Board', () => { pegs.fill(-1); sfx('undo', { vol: .45 }); }],
        ];
      },
      size(a, b) { W = a; H = b; },
      down(x, y) {
        // Check colour tray below board
        const py = paletteY(), gap = Math.min(48, (W - 40) / COLS.length), sx = W / 2 - ((COLS.length - 1) * gap) / 2;
        for (let i = 0; i < COLS.length; i++) {
          if (Math.hypot(x - (sx + i * gap), y - py) < 22) { colIdx = i; sfx('tap', { vol: .5 }); return; }
        }
        const idx = cellAt(x, y);
        if (idx >= 0) {
          dragMode = pegs[idx] === colIdx ? -1 : colIdx;
          lastCell = idx;
          setCell(idx, dragMode);
        }
      },
      move(x, y) {
        const idx = cellAt(x, y);
        if (idx >= 0 && idx !== lastCell) { lastCell = idx; setCell(idx, dragMode); }
      },
      up() { lastCell = -1; },
      draw(c, _, __, dt) {
        t += dt;
        const B = board();
        c.fillStyle = '#0c0d1f'; c.fillRect(0, 0, W, H);
        // Dark plastic pegboard casing
        c.fillStyle = '#1b2042';
        c.beginPath(); c.roundRect(B.x - 14, B.y - 14, B.w + 28, B.h + 28, 22); c.fill();
        c.strokeStyle = '#3c4880'; c.lineWidth = 3; c.stroke();
        c.fillStyle = '#0a0b18';
        c.beginPath(); c.roundRect(B.x - 4, B.y - 4, B.w + 8, B.h + 8, 12); c.fill();

        const guideSet = new Set(GUIDES[guideIdx].pts.map(([gx, gy]) => gy * COLS_N + gx));
        const r = Math.min(B.dx, B.dy) * .34;
        for (let row = 0; row < ROWS_N; row++) {
          for (let col = 0; col < COLS_N; col++) {
            const idx = row * COLS_N + col;
            const cx = B.x + (col + .5) * B.dx, cy = B.y + (row + .5) * B.dy;
            const p = pegs[idx];
            if (p < 0) {
              c.fillStyle = guideSet.has(idx) ? '#ffd66b55' : '#252b4f';
              c.beginPath(); c.arc(cx, cy, guideSet.has(idx) ? r * .55 : r * .34, 0, TAU); c.fill();
            } else {
              const pulse = blink && !calm ? .65 + .35 * Math.sin(t * 5 + idx * .7) : 1;
              const colHex = COLS[p];
              // Outer neon bloom
              const gl = c.createRadialGradient(cx, cy, r * .2, cx, cy, r * 2.4);
              gl.addColorStop(0, colHex + 'aa'); gl.addColorStop(1, colHex + '00');
              c.globalAlpha = pulse;
              c.fillStyle = gl; c.beginPath(); c.arc(cx, cy, r * 2.4, 0, TAU); c.fill();
              // Peg bulb
              c.fillStyle = colHex; c.beginPath(); c.arc(cx, cy, r, 0, TAU); c.fill();
              c.fillStyle = '#ffffffcc'; c.beginPath(); c.arc(cx - r * .28, cy - r * .28, r * .36, 0, TAU); c.fill();
              c.globalAlpha = 1;
            }
          }
        }
        // Colour selector bulbs below board
        const py = paletteY(), gap = Math.min(48, (W - 40) / COLS.length), sx = W / 2 - ((COLS.length - 1) * gap) / 2;
        for (let i = 0; i < COLS.length; i++) {
          const px = sx + i * gap, on = i === colIdx;
          if (on) { c.strokeStyle = '#ffd66b'; c.lineWidth = 3; c.beginPath(); c.arc(px, py, 19, 0, TAU); c.stroke(); }
          c.fillStyle = COLS[i]; c.beginPath(); c.arc(px, py, on ? 14 : 12, 0, TAU); c.fill();
          c.fillStyle = '#ffffff99'; c.beginPath(); c.arc(px - 4, py - 4, 4, 0, TAU); c.fill();
        }
      },
    };
  },
};

// 4. Rainbow Prism Beams
export const prismBeams = {
  id: 'prism-beams',
  name: 'Rainbow Prism',
  cat: 'magic',
  how: 'Drag the crystal prisms and mirrors into the white sunbeam! Tap a prism to spin it.',
  icon: svg('<rect x="4" y="4" width="40" height="40" rx="10" fill="#121638"/><path d="M5 24l15-2" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M27 22l16-8" stroke="#ff5278" stroke-width="2.5"/><path d="M27 23l16-2" stroke="#ffd66b" stroke-width="2.5"/><path d="M27 24l16 4" stroke="#46f09a" stroke-width="2.5"/><path d="M27 25l16 10" stroke="#46b8ff" stroke-width="2.5"/><path d="M24 11L34 32H14z" fill="#ffffff38" stroke="#c8ecff" stroke-width="2.2" stroke-linejoin="round"/>'),
  make(w, hh) {
    const SPEC = ['#ff4868', '#ff9838', '#ffe448', '#46f28c', '#42d4ff', '#8e74ff'];
    let W = w, H = hh, items = [], held = null, moved = false, downAt = [0, 0], beamY = .44, t = 0;
    const init = () => {
      items = [
        { k: 'prism', x: W * .44, y: H * .44, r: 44, a: 0 },
        { k: 'mirror', x: W * .72, y: H * .32, r: 42, a: .65 },
        { k: 'prism', x: W * .66, y: H * .62, r: 40, a: .4 },
      ];
    };
    init();
    const trace = (c, ox, oy, dx, dy, col, depth, width) => {
      if (depth > 5) return;
      let bestT = 2000, hit = null;
      for (const it of items) {
        const vx = it.x - ox, vy = it.y - oy;
        const proj = vx * dx + vy * dy;
        if (proj < 14) continue;
        const perp = Math.abs(vx * dy - vy * dx);
        if (perp < it.r * .82 && proj < bestT) { bestT = proj; hit = it; }
      }
      const ex = ox + dx * bestT, ey = oy + dy * bestT;
      c.strokeStyle = col; c.lineWidth = width * 2.6; c.globalAlpha = .25;
      c.beginPath(); c.moveTo(ox, oy); c.lineTo(ex, ey); c.stroke();
      c.lineWidth = width; c.globalAlpha = .95;
      c.beginPath(); c.moveTo(ox, oy); c.lineTo(ex, ey); c.stroke();
      c.globalAlpha = 1;
      if (!hit) return;
      if (hit.k === 'prism') {
        const baseA = Math.atan2(dy, dx) + Math.sin(hit.a) * .45;
        if (col === '#ffffff') {
          SPEC.forEach((sc, i) => {
            const a = baseA + (i - 2.5) * .13;
            trace(c, ex, ey, Math.cos(a), Math.sin(a), sc, depth + 1, 3.2);
          });
        } else {
          const a = baseA + .28;
          trace(c, ex, ey, Math.cos(a), Math.sin(a), col, depth + 1, width);
        }
      } else {
        // Mirror reflection using mirror normal
        const nx = Math.cos(hit.a), ny = Math.sin(hit.a);
        const dot = dx * nx + dy * ny;
        const rx = dx - 2 * dot * nx, ry = dy - 2 * dot * ny;
        trace(c, ex, ey, rx, ry, col, depth + 1, width);
      }
    };
    return {
      get tools() {
        return [
          ['Add Prism', () => { if (items.length < 8) { items.push({ k: 'prism', x: rnd(W * .25, W * .75), y: rnd(120, H - 190), r: 42, a: rnd(0, 3) }); sfx('chime', { vol: .45 }); } }],
          ['Add Mirror', () => { if (items.length < 8) { items.push({ k: 'mirror', x: rnd(W * .25, W * .75), y: rnd(120, H - 190), r: 42, a: rnd(0, 3) }); sfx('click-switch', { vol: .5 }); } }],
          ['Reset Table', () => { init(); sfx('undo', { vol: .45 }); }],
        ];
      },
      size(a, b) { W = a; H = b; },
      down(x, y) {
        downAt = [x, y]; moved = false;
        if (x < 68) { held = 'lamp'; beamY = clamp(y / H, .15, .74); return; }
        held = items.findLast((it) => Math.hypot(it.x - x, it.y - y) < it.r * 1.15) ?? null;
        if (held) sfx('tap', { vol: .4 });
      },
      move(x, y) {
        if (!held) return;
        if (Math.hypot(x - downAt[0], y - downAt[1]) > 7) moved = true;
        if (held === 'lamp') { beamY = clamp(y / H, .15, .74); return; }
        held.x = clamp(x, 76, W - 40); held.y = clamp(y, 70, H - 150);
      },
      up() {
        if (held && held !== 'lamp' && !moved) {
          held.a += .42;
          sfx('chime', { vol: .4, rate: rnd(.9, 1.3) });
        }
        held = null;
      },
      draw(c, _, __, dt) {
        t += dt;
        const bg = c.createRadialGradient(W * .45, H * .45, 30, W * .5, H * .5, Math.max(W, H) * .75);
        bg.addColorStop(0, '#181c45'); bg.addColorStop(1, '#08091b');
        c.fillStyle = bg; c.fillRect(0, 0, W, H);
        // Light source on left edge
        const sy = H * beamY;
        c.fillStyle = '#ffd66b';
        c.beginPath(); c.roundRect(0, sy - 22, 38, 44, [0, 14, 14, 0]); c.fill();
        c.fillStyle = '#fff'; c.beginPath(); c.arc(36, sy, 10, 0, TAU); c.fill();

        // Trace light beams with additive blending
        c.globalCompositeOperation = 'lighter';
        trace(c, 38, sy, 1, 0, '#ffffff', 0, 5);
        c.globalCompositeOperation = 'source-over';

        // Draw prisms & mirrors
        for (const it of items) {
          c.save(); c.translate(it.x, it.y); c.rotate(it.a);
          if (it.k === 'prism') {
            c.fillStyle = '#c8f0ff2e';
            c.strokeStyle = held === it ? '#ffd66b' : '#b8ecffdd';
            c.lineWidth = 3;
            c.beginPath();
            for (let i = 0; i < 3; i++) {
              const a = -Math.PI / 2 + (i * TAU) / 3;
              const px = Math.cos(a) * it.r, py = Math.sin(a) * it.r;
              if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
            }
            c.closePath(); c.fill(); c.stroke();
            c.fillStyle = '#ffffff40';
            c.beginPath(); c.moveTo(0, -it.r * .7); c.lineTo(it.r * .45, it.r * .35); c.lineTo(-it.r * .15, it.r * .35); c.closePath(); c.fill();
          } else {
            // Angled mirror bar perpendicular to normal (1,0) -> along Y axis
            c.strokeStyle = '#6c7ca8'; c.lineWidth = 10; c.lineCap = 'round';
            c.beginPath(); c.moveTo(0, -it.r * .85); c.lineTo(0, it.r * .85); c.stroke();
            c.strokeStyle = held === it ? '#ffd66b' : '#e8f8ff'; c.lineWidth = 4;
            c.beginPath(); c.moveTo(3, -it.r * .82); c.lineTo(3, it.r * .82); c.stroke();
          }
          c.restore();
        }
        void t;
      },
    };
  },
};

// 5. Firefly Jar
export const fireflyJar = {
  id: 'firefly-jar',
  name: 'Firefly Jar',
  cat: 'magic',
  how: 'Hold your finger like a glowing lantern to gather fireflies! Lead them to the jar, or tap the jar to set them free.',
  icon: svg('<rect x="15" y="7" width="18" height="6" rx="2" fill="#c9884a"/><path d="M13 13h22l2 25a6 6 0 0 1-6 6H17a6 6 0 0 1-6-6z" fill="#7ec8ff44" stroke="#b8e8ff" stroke-width="2.5"/><circle cx="20" cy="24" r="3" fill="#ffe86b"/><circle cx="28" cy="29" r="3.5" fill="#d8ff72"/><circle cx="23" cy="35" r="2.5" fill="#ffe86b"/>'),
  make(w, hh) {
    let W = w, H = hh, t = 0, lantern = null, corked = false, flies = [];
    const N = calm ? 28 : 58;
    const jar = () => {
      const jw = clamp(W * .26, 110, 165), jh = clamp((H - 220) * .42, 140, 210);
      return { x: W * .5, y: H - 140 - jh * .5, w: jw, h: jh };
    };
    const spawn = () => {
      flies = Array.from({ length: N }, (_, i) => ({
        x: rnd(40, W - 40), y: rnd(70, H - 160), vx: rnd(-40, 40), vy: rnd(-40, 40),
        ph: rnd(0, TAU), h: i % 3 === 0 ? 78 : 52, inJar: i < 10,
      }));
      const J = jar();
      for (const f of flies) if (f.inJar) { f.x = J.x + rnd(-J.w * .3, J.w * .3); f.y = J.y + rnd(-J.h * .3, J.h * .3); }
    };
    spawn();
    const releaseAll = () => {
      corked = false;
      const J = jar();
      let any = false;
      for (const f of flies) {
        if (f.inJar) { f.inJar = false; f.vx = rnd(-180, 180); f.vy = rnd(-260, -110); any = true; }
      }
      sfx(any ? 'magic' : 'pop', { vol: .55 });
      void J;
    };
    return {
      get tools() {
        return [
          [corked ? 'Pop Cork Open!' : 'Put Cork On', () => { if (corked) releaseAll(); else { corked = true; sfx('close', { vol: .5 }); } }],
          ['Release All', releaseAll],
        ];
      },
      size(a, b) { W = a; H = b; },
      down(x, y) {
        const J = jar();
        if (Math.abs(x - J.x) < J.w * .55 && Math.abs(y - J.y) < J.h * .6) {
          releaseAll();
          return;
        }
        lantern = { x, y };
        sfx('twinkle', { vol: .35, rate: rnd(.9, 1.3) });
      },
      move(x, y) { if (lantern) { lantern.x = x; lantern.y = y; } },
      up() { lantern = null; },
      draw(c, _, __, dt) {
        t += dt;
        const J = jar();
        const sky = c.createLinearGradient(0, 0, 0, H);
        sky.addColorStop(0, '#0a1236'); sky.addColorStop(.68, '#172e52'); sky.addColorStop(1, '#123028');
        c.fillStyle = sky; c.fillRect(0, 0, W, H);
        // Silhouetted meadow grass
        c.fillStyle = '#0d261e';
        c.fillRect(0, H - 155, W, 155);
        c.strokeStyle = '#184232'; c.lineWidth = 3; c.lineCap = 'round';
        for (let x = 8; x < W; x += 22) {
          const sway = Math.sin(t * 1.4 + x * .05) * 7;
          c.beginPath(); c.moveTo(x, H - 125); c.quadraticCurveTo(x + sway, H - 158, x + sway * 1.6, H - 178 - (x % 3) * 14); c.stroke();
        }

        // Back glass of jar
        c.fillStyle = '#9ee2ff16';
        c.beginPath(); c.roundRect(J.x - J.w / 2, J.y - J.h / 2, J.w, J.h, 24); c.fill();

        // Update & draw fireflies
        for (const f of flies) {
          f.ph += dt * rnd(1.8, 3.2);
          if (f.inJar) {
            f.vx += (Math.sin(t * 2 + f.ph) * 55 + (J.x - f.x) * 1.5) * dt;
            f.vy += (Math.cos(t * 1.7 + f.ph) * 55 + (J.y - f.y) * 1.5) * dt;
            f.vx *= Math.exp(-dt * 1.8); f.vy *= Math.exp(-dt * 1.8);
            f.x += f.vx * dt; f.y += f.vy * dt;
            f.x = clamp(f.x, J.x - J.w * .42, J.x + J.w * .42);
            f.y = clamp(f.y, J.y - J.h * .42, J.y + J.h * .42);
          } else {
            f.vx += Math.sin(t * 1.2 + f.ph) * 65 * dt;
            f.vy += Math.cos(t * 1.1 + f.ph * 1.3) * 65 * dt;
            if (lantern) {
              const dx = lantern.x - f.x, dy = lantern.y - f.y, d = Math.hypot(dx, dy) || 1;
              if (d < 340) {
                f.vx += (dx / d * 240 - dy / d * 80) * dt;
                f.vy += (dy / d * 240 + dx / d * 80) * dt;
              }
            }
            f.vx *= Math.exp(-dt * 1.2); f.vy *= Math.exp(-dt * 1.2);
            f.x += f.vx * dt; f.y += f.vy * dt;
            if (f.x < 24) { f.x = 24; f.vx = Math.abs(f.vx); }
            if (f.x > W - 24) { f.x = W - 24; f.vx = -Math.abs(f.vx); }
            if (f.y < 54) { f.y = 54; f.vy = Math.abs(f.vy); }
            if (f.y > H - 140) { f.y = H - 140; f.vy = -Math.abs(f.vy); }
            // Enter open jar if close to mouth
            if (!corked && Math.abs(f.x - J.x) < J.w * .42 && Math.abs(f.y - (J.y - J.h * .3)) < 36) {
              f.inJar = true;
              sfx('twinkle', { vol: .18, rate: rnd(1.1, 1.6) });
            }
          }
          const glow = .45 + .55 * Math.sin(f.ph);
          const rg = c.createRadialGradient(f.x, f.y, 1, f.x, f.y, 16 + glow * 10);
          rg.addColorStop(0, `hsla(${f.h} 100% 85% / ${.85 * glow})`);
          rg.addColorStop(1, `hsla(${f.h} 100% 60% / 0)`);
          c.fillStyle = rg; c.beginPath(); c.arc(f.x, f.y, 16 + glow * 10, 0, TAU); c.fill();
          c.fillStyle = '#fffde0'; c.beginPath(); c.arc(f.x, f.y, 2.8, 0, TAU); c.fill();
        }

        // Front glass jar outline, neck & cork
        c.strokeStyle = '#c8f0ff99'; c.lineWidth = 3.5;
        c.beginPath(); c.roundRect(J.x - J.w / 2, J.y - J.h / 2, J.w, J.h, 24); c.stroke();
        c.strokeStyle = '#ffffff66'; c.lineWidth = 4; c.lineCap = 'round';
        c.beginPath(); c.moveTo(J.x - J.w * .36, J.y - J.h * .32); c.lineTo(J.x - J.w * .36, J.y + J.h * .28); c.stroke();
        // Jar neck ring
        c.fillStyle = '#bce6ff55'; c.strokeStyle = '#d8f4ffaa'; c.lineWidth = 2.5;
        c.beginPath(); c.roundRect(J.x - J.w * .34, J.y - J.h / 2 - 14, J.w * .68, 16, 6); c.fill(); c.stroke();
        if (corked) {
          c.fillStyle = '#c4864b';
          c.beginPath(); c.roundRect(J.x - J.w * .28, J.y - J.h / 2 - 30, J.w * .56, 22, 5); c.fill();
        }
        // Lantern glow around finger
        if (lantern) {
          const lg = c.createRadialGradient(lantern.x, lantern.y, 4, lantern.x, lantern.y, 70);
          lg.addColorStop(0, '#fff7b0cc'); lg.addColorStop(.4, '#ffd66b44'); lg.addColorStop(1, '#ffd66b00');
          c.fillStyle = lg; c.beginPath(); c.arc(lantern.x, lantern.y, 70, 0, TAU); c.fill();
        }
      },
    };
  },
};

// 6. Glow Ribbons (Gymnastic Silk Ribbon Dancer)
export const neonTrails = {
  id: 'neon-trails',
  name: 'Glow Ribbons',
  cat: 'magic',
  how: 'Swirl your finger to dance with glowing silk ribbons! Try 2 or 4 mirrored ribbons.',
  icon: svg('<rect x="4" y="4" width="40" height="40" rx="10" fill="#120b2e"/><path d="M10 36C14 14 26 32 32 14c3-8 8-4 8 2" stroke="#ff5fa8" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M10 36C14 14 26 32 32 14c3-8 8-4 8 2" stroke="#ffe47a" stroke-width="2" stroke-linecap="round" fill="none"/>'),
  make(w, hh) {
    const N = 34;
    let W = w, H = hh, mirrors = 2, pal = 0, t = 0, mx = w / 2, my = hh * .42, held = false, lastWhoosh = 0;
    const PALS = [
      { name: 'Rainbow', h0: 0, dh: 10 },
      { name: 'Aurora', h0: 150, dh: 4.5 },
      { name: 'Sunset', h0: 330, dh: 3.5 },
    ];
    const pts = Array.from({ length: N }, (_, i) => ({ x: mx - i * 8, y: my, vx: 0, vy: 0 }));
    return {
      get tools() {
        return [
          [`Ribbons: ${mirrors}`, () => { mirrors = mirrors === 1 ? 2 : mirrors === 2 ? 4 : 1; sfx('sparkle', { vol: .45 }); }],
          [`Colours: ${PALS[pal].name}`, () => { pal = (pal + 1) % PALS.length; sfx('chime', { vol: .45 }); }],
        ];
      },
      size(a, b) { W = a; H = b; },
      down(x, y) { held = true; mx = x; my = y; sfx('whoosh', { vol: .3, rate: 1.3 }); },
      move(x, y) {
        const sp = Math.hypot(x - mx, y - my);
        mx = x; my = y;
        if (sp > 28 && t - lastWhoosh > .24) { lastWhoosh = t; sfx('whoosh', { vol: .22, rate: rnd(1, 1.5) }); }
      },
      up() { held = false; },
      draw(c, _, __, dt) {
        t += dt;
        c.fillStyle = 'rgba(11, 8, 32, 0.28)';
        c.fillRect(0, 0, W, H);
        // Gentle figure-8 auto-dance when idle
        const tx = held ? mx : W / 2 + Math.sin(t * 1.45) * Math.min(W * .34, 240);
        const ty = held ? my : (H - 110) / 2 + Math.sin(t * 2.9) * Math.min((H - 220) * .32, 130);
        pts[0].x += (tx - pts[0].x) * Math.min(1, dt * 22);
        pts[0].y += (ty - pts[0].y) * Math.min(1, dt * 22);

        const segLen = 9;
        for (let i = 1; i < N; i++) {
          const p = pts[i], prev = pts[i - 1];
          p.vy += 45 * dt; // light silk gravity
          p.x += (Math.sin(t * 4 + i * .35) * 28 + p.vx) * dt;
          p.y += p.vy * dt;
          const dx = p.x - prev.x, dy = p.y - prev.y, d = Math.hypot(dx, dy) || 1;
          const nx = prev.x + (dx / d) * segLen, ny = prev.y + (dy / d) * segLen;
          p.vx = (nx - p.x) * 14; p.vy = (ny - p.y) * 14;
          p.x = nx; p.y = ny;
        }

        const P = PALS[pal], cx = W / 2, cy = (H - 110) / 2;
        const sym = mirrors === 1 ? [[1, 1]] : mirrors === 2 ? [[1, 1], [-1, 1]] : [[1, 1], [-1, 1], [1, -1], [-1, -1]];
        c.globalCompositeOperation = 'lighter';
        c.lineCap = 'round';
        for (const [sx, sy] of sym) {
          for (let i = 0; i < N - 1; i++) {
            const p0 = pts[i], p1 = pts[i + 1];
            const x0 = cx + (p0.x - cx) * sx, y0 = cy + (p0.y - cy) * sy;
            const x1 = cx + (p1.x - cx) * sx, y1 = cy + (p1.y - cy) * sy;
            const u = 1 - i / N;
            const h = (P.h0 + t * 55 + i * P.dh) % 360;
            c.strokeStyle = `hsla(${h} 96% 64% / ${u * .85})`;
            c.lineWidth = Math.max(2, u * 22);
            c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke();
            c.strokeStyle = `rgba(255,255,255,${u * .55})`;
            c.lineWidth = Math.max(1, u * 5);
            c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke();
          }
        }
        c.globalCompositeOperation = 'source-over';
        // Little wand handle at lead point
        c.fillStyle = '#ffd66b';
        c.beginPath(); c.arc(pts[0].x, pts[0].y, 6, 0, TAU); c.fill();
      },
    };
  },
};

// 7. Magnetic Dust / Iron Filings
export const magneticSand = {
  id: 'magnetic-sand',
  name: 'Magnetic Dust',
  cat: 'fun',
  how: 'Drag the bar magnets around! Tap any magnet to flip its poles and watch the sparkling dust swirl.',
  icon: svg('<rect x="5" y="5" width="38" height="38" rx="9" fill="#f3ebd8" stroke="#8a7456" stroke-width="2"/><g transform="rotate(-24 24 24)"><rect x="10" y="19" width="14" height="10" rx="2" fill="#dc3f38"/><rect x="24" y="19" width="14" height="10" rx="2" fill="#3f9fdc"/></g><g stroke="#2a3048" stroke-width="2" stroke-linecap="round"><path d="M12 12l5-2M32 10l5 3M11 35l6 2M32 37l5-3"/></g>'),
  make(w, hh) {
    let W = w, H = hh, filings = [], magnets = [], held = null, moved = false, downAt = [0, 0];
    const buildFilings = () => {
      filings = [];
      const padX = 24, top = 74, bot = H - 134;
      const step = clamp(Math.sqrt((W * (bot - top)) / (calm ? 260 : 520)), 22, 34);
      for (let y = top; y < bot; y += step) {
        for (let x = padX; x < W - padX; x += step) {
          filings.push({ x: x + rnd(-5, 5), y: y + rnd(-5, 5), a: rnd(0, TAU), len: rnd(7, 12) });
        }
      }
    };
    const resetMagnets = () => {
      magnets = [
        { x: W * .35, y: (H - 110) * .48, a: -.25, flip: 1 },
        { x: W * .66, y: (H - 110) * .52, a: .3, flip: -1 },
      ];
    };
    buildFilings();
    resetMagnets();
    return {
      get tools() {
        return [
          ['Add Magnet', () => { if (magnets.length < 5) { magnets.push({ x: rnd(W * .25, W * .75), y: rnd(120, H - 200), a: rnd(-1, 1), flip: 1 }); sfx('piece-place', { vol: .5 }); } }],
          ['Flip All Poles', () => { for (const m of magnets) m.flip *= -1; sfx('whoosh', { vol: .4, rate: 1.3 }); }],
          ['Reset Tray', () => { resetMagnets(); sfx('shuffle', { vol: .45 }); }],
        ];
      },
      size(a, b) { W = a; H = b; buildFilings(); },
      down(x, y) {
        downAt = [x, y]; moved = false;
        held = magnets.findLast((m) => Math.hypot(m.x - x, m.y - y) < 54) ?? null;
        if (held) sfx('tap', { vol: .45 });
      },
      move(x, y) {
        if (!held) return;
        if (Math.hypot(x - downAt[0], y - downAt[1]) > 7) moved = true;
        const dx = x - held.x, dy = y - held.y;
        if (Math.hypot(dx, dy) > 4) {
          const want = Math.atan2(dy, dx);
          held.a += Math.atan2(Math.sin(want - held.a), Math.cos(want - held.a)) * .12;
        }
        held.x = clamp(x, 45, W - 45);
        held.y = clamp(y, 82, H - 150);
      },
      up() {
        if (held && !moved) {
          held.flip *= -1;
          held.a += .35;
          sfx('click-switch', { vol: .6 });
        }
        held = null;
      },
      draw(c, _, __, dt) {
        // Cream lab tray background
        const bg = c.createRadialGradient(W / 2, H * .45, 30, W / 2, H * .5, Math.max(W, H) * .75);
        bg.addColorStop(0, '#fcf6e8'); bg.addColorStop(1, '#dfd2b8');
        c.fillStyle = bg; c.fillRect(0, 0, W, H);
        c.strokeStyle = '#9e8868'; c.lineWidth = 8;
        c.strokeRect(14, 14, W - 28, H - 134);

        // Compute dipole field for each filing
        const halfM = 34;
        for (const f of filings) {
          let bx = 0, by = 0;
          for (const m of magnets) {
            const ca = Math.cos(m.a) * halfM * m.flip, sa = Math.sin(m.a) * halfM * m.flip;
            // North pole (+) and South pole (-)
            for (const [px, py, sgn] of [[m.x + ca, m.y + sa, 1], [m.x - ca, m.y - sa, -1]]) {
              const dx = f.x - px, dy = f.y - py;
              const r2 = dx * dx + dy * dy + 520;
              const inv = sgn / (r2 * Math.sqrt(r2));
              bx += dx * inv; by += dy * inv;
            }
          }
          const mag = Math.hypot(bx, by);
          const want = Math.atan2(by, bx);
          // Filings align modulo PI (symmetric needle!)
          let diff = want - f.a;
          while (diff > Math.PI / 2) diff -= Math.PI;
          while (diff < -Math.PI / 2) diff += Math.PI;
          f.a += diff * Math.min(1, dt * (8 + clamp(mag * 4e5, 0, 20)));

          const strength = clamp(mag * 1.4e5, 0, 1);
          const cx = Math.cos(f.a) * f.len * (.55 + strength * .45);
          const cy = Math.sin(f.a) * f.len * (.55 + strength * .45);
          c.strokeStyle = strength > .45 ? '#1c2444' : '#4a526e';
          c.lineWidth = 1.6 + strength * 1.4;
          c.lineCap = 'round';
          c.beginPath(); c.moveTo(f.x - cx, f.y - cy); c.lineTo(f.x + cx, f.y + cy); c.stroke();
        }

        // Draw chunky bar magnets
        for (const m of magnets) {
          c.save(); c.translate(m.x, m.y); c.rotate(m.a);
          if (m.flip < 0) c.scale(-1, 1);
          c.fillStyle = '#0003'; c.beginPath(); c.roundRect(-42, -14, 88, 34, 8); c.fill();
          c.fillStyle = '#dc3f38'; c.beginPath(); c.roundRect(-44, -17, 44, 34, [8, 0, 0, 8]); c.fill();
          c.fillStyle = '#2d8ae0'; c.beginPath(); c.roundRect(0, -17, 44, 34, [0, 8, 8, 0]); c.fill();
          c.fillStyle = '#ffffff38'; c.fillRect(-40, -13, 80, 6);
          c.fillStyle = '#fff'; c.font = '700 16px Andika, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
          c.fillText('S', -22, 1); c.fillText('N', 22, 1);
          if (held === m) {
            c.strokeStyle = '#ffd66b'; c.lineWidth = 3;
            c.beginPath(); c.roundRect(-47, -20, 94, 40, 10); c.stroke();
          }
          c.restore();
        }
      },
    };
  },
};
