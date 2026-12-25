// Spin, physics & launch toys: Newton's Cradle, Dominoes, Pendulum Wave, Pinwheels, Confetti Cannon, Marble Board, Pendulum Paint.
import { sfx } from '/shared/sounds.js';
import { rnd, pick, clamp, calm, beep } from '/shared/fort.js';
import { shape, sparks } from '/shared/scenery.js';

const TAU = Math.PI * 2;
const svg = (s) => `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
const SCALE = [262, 294, 330, 392, 440, 523, 587, 659, 784, 880, 1047];
const ting = (n, o = {}) => beep(SCALE[((n % SCALE.length) + SCALE.length) % SCALE.length], .28, { type: 'sine', vol: .065, ...o });

// 1. Newton's Cradle
export const newtonsCradle = {
  id: 'newtons-cradle',
  name: "Newton's Cradle",
  cat: 'spin',
  how: 'Pull one, two, or three balls back and let go. Watch the clack travel right through.',
  icon: svg('<path d="M8 10h32M11 10v30M37 10v30M6 40h36" stroke="#c88a42" stroke-width="3.2" stroke-linecap="round" fill="none"/><path d="M18 10l-7 17M24 10v18M30 10v18" stroke="#dfe8ff" stroke-width="1.8"/><circle cx="11" cy="30" r="4.5" fill="#7ad8ff"/><circle cx="24" cy="31" r="4.5" fill="#ffd66b"/><circle cx="30" cy="31" r="4.5" fill="#ff7ab8"/>'),
  make(w, hh) {
    const N = 5;
    let W = w, H = hh, R = 28, L = 210, topY = 120, cx = w / 2;
    let rainbow = true, held = -1, t = 0, flashes = [];
    const balls = Array.from({ length: N }, (_, i) => ({ a: i === 0 ? -0.78 : 0, v: 0, h: [348, 32, 145, 200, 275][i] }));
    const fit = () => {
      R = clamp(Math.min(W * .072, (H - 220) * .095), 18, 36);
      L = clamp((H - 250) * .56, 130, 270);
      cx = W / 2;
      topY = Math.max(88, (H - 120 - L - R * 2.5) * .48);
    };
    fit();
    const anchorX = (i) => cx + (i - (N - 1) / 2) * (R * 2.02);
    const pos = (i) => [anchorX(i) + Math.sin(balls[i].a) * L, topY + Math.cos(balls[i].a) * L];
    const clack = (speed, x, y, idx) => {
      const vol = clamp(speed / 4.2, .12, .9);
      sfx('marble', { vol, rate: rnd(.9, 1.15), pan: clamp((x / W) * 2 - 1, -1, 1) });
      beep(920 + idx * 85, .045, { type: 'triangle', vol: vol * .08 });
      if (!calm) flashes.push({ x, y, l: .22 });
    };
    const swing = (count) => {
      for (let i = 0; i < N; i++) { balls[i].a = i < count ? -0.92 : 0; balls[i].v = 0; }
      sfx('swoosh-in', { vol: .4 });
    };
    return {
      get tools() {
        return [
          [rainbow ? 'Chrome Balls' : 'Rainbow Balls', () => { rainbow = !rainbow; sfx('click-switch'); }],
          ['Swing 2', () => swing(2)],
          ['Swing 3', () => swing(3)],
        ];
      },
      size(a, b) { W = a; H = b; fit(); },
      down(x, y) {
        let best = -1, bd = R * 1.9;
        for (let i = 0; i < N; i++) {
          const [bx, by] = pos(i), d = Math.hypot(x - bx, y - by);
          if (d < bd) { bd = d; best = i; }
        }
        held = best;
        if (held >= 0) { balls[held].v = 0; sfx('tap', { vol: .5 }); }
      },
      move(x, y) {
        if (held < 0) return;
        const ax = anchorX(held);
        const a = clamp(Math.atan2(x - ax, Math.max(20, y - topY)), -1.22, 1.22);
        balls[held].a = a;
        balls[held].v = 0;
        // Push outer neighbors along if dragging past them
        if (a < 0) {
          for (let i = held - 1; i >= 0; i--) {
            if (balls[i].a > balls[i + 1].a) { balls[i].a = balls[i + 1].a; balls[i].v = 0; }
          }
        } else {
          for (let i = held + 1; i < N; i++) {
            if (balls[i].a < balls[i - 1].a) { balls[i].a = balls[i - 1].a; balls[i].v = 0; }
          }
        }
      },
      up() { held = -1; },
      draw(c, _, __, dt) {
        t += dt;
        const g = c.createLinearGradient(0, 0, 0, H);
        g.addColorStop(0, '#18214b');
        g.addColorStop(.68, '#2d3b72');
        g.addColorStop(1, '#151936');
        c.fillStyle = g;
        c.fillRect(0, 0, W, H);
        // Subtle warm wall spotlight
        const spot = c.createRadialGradient(cx, topY + L * .7, 20, cx, topY + L * .7, Math.max(W, H) * .55);
        spot.addColorStop(0, '#ffd66b20');
        spot.addColorStop(1, '#0000');
        c.fillStyle = spot;
        c.fillRect(0, 0, W, H);

        // Physics substeps
        const steps = 10, d = Math.min(dt, .04) / steps, grav = 16.5 / (L / 200);
        for (let s = 0; s < steps; s++) {
          for (let i = 0; i < N; i++) {
            if (held === i) continue;
            balls[i].v += -grav * Math.sin(balls[i].a) * d;
            balls[i].v *= Math.exp(-0.045 * d);
            balls[i].a += balls[i].v * d;
            balls[i].a = clamp(balls[i].a, -1.35, 1.35);
          }
          // Pairwise elastic collisions
          for (let pass = 0; pass < 4; pass++) {
            for (let i = 0; i < N - 1; i++) {
              const b1 = balls[i], b2 = balls[i + 1];
              if (b1.a > b2.a) {
                const mid = (b1.a + b2.a) * .5;
                if (held !== i) b1.a = mid;
                if (held !== i + 1) b2.a = mid;
                const rel = b1.v - b2.v;
                if (rel > 0) {
                  const e = 0.992;
                  const v1 = b1.v, v2 = b2.v;
                  if (held === i) b2.v = v1 * e;
                  else if (held === i + 1) b1.v = v2 * e;
                  else { b1.v = v2 * e; b2.v = v1 * e; }
                  if (rel > 0.16 && pass === 0) {
                    const [x1, y1] = pos(i), [x2, y2] = pos(i + 1);
                    clack(rel, (x1 + x2) / 2, (y1 + y2) / 2, i);
                  }
                }
              }
            }
          }
        }

        // Desk & wooden cradle frame
        const baseY = topY + L + R * 2.15;
        const fw = R * (N + 2.6);
        c.fillStyle = '#120d26';
        c.fillRect(0, baseY + 20, W, H - baseY);
        c.fillStyle = '#0005';
        c.beginPath();
        c.ellipse(cx, baseY + 26, fw * 1.12, 16, 0, 0, TAU);
        c.fill();

        // Back brass uprights
        const barGrad = c.createLinearGradient(cx - fw, topY, cx + fw, topY);
        barGrad.addColorStop(0, '#9a6d28');
        barGrad.addColorStop(.5, '#ffe394');
        barGrad.addColorStop(1, '#9a6d28');
        c.strokeStyle = barGrad;
        c.lineWidth = Math.max(6, R * .24);
        c.lineCap = 'round';
        c.lineJoin = 'round';
        c.beginPath();
        c.moveTo(cx - fw * .95, baseY);
        c.lineTo(cx - fw * .82, topY);
        c.lineTo(cx + fw * .82, topY);
        c.lineTo(cx + fw * .95, baseY);
        c.stroke();

        // Wooden base plinth
        const wood = c.createLinearGradient(0, baseY - 6, 0, baseY + 24);
        wood.addColorStop(0, '#b56e3a');
        wood.addColorStop(.5, '#8c4b22');
        wood.addColorStop(1, '#582b11');
        c.fillStyle = wood;
        c.beginPath();
        c.roundRect(cx - fw * 1.06, baseY - 6, fw * 2.12, 30, 10);
        c.fill();
        c.fillStyle = '#ffffff26';
        c.fillRect(cx - fw * 1.02, baseY - 4, fw * 2.04, 4);

        // Strings & balls
        for (let i = 0; i < N; i++) {
          const ax = anchorX(i), [bx, by] = pos(i);
          // Shadow on base
          c.fillStyle = '#0004';
          c.beginPath();
          c.ellipse(bx, baseY - 1, R * .85, 6, 0, 0, TAU);
          c.fill();
          // V-string
          c.strokeStyle = '#d8e4ffaa';
          c.lineWidth = 1.8;
          c.beginPath();
          c.moveTo(ax - 6, topY);
          c.lineTo(bx, by - R * .9);
          c.lineTo(ax + 6, topY);
          c.stroke();
          // Eyelets on bar
          c.fillStyle = '#ffd66b';
          c.beginPath();
          c.arc(ax, topY, 3.5, 0, TAU);
          c.fill();
        }
        for (let i = 0; i < N; i++) {
          const [bx, by] = pos(i);
          const q = c.createRadialGradient(bx - R * .35, by - R * .38, R * .08, bx, by, R);
          if (rainbow) {
            const h = balls[i].h;
            q.addColorStop(0, '#ffffff');
            q.addColorStop(.22, `hsl(${h} 95% 76%)`);
            q.addColorStop(.68, `hsl(${h} 82% 48%)`);
            q.addColorStop(1, `hsl(${h} 72% 20%)`);
          } else {
            q.addColorStop(0, '#ffffff');
            q.addColorStop(.2, '#e8f1ff');
            q.addColorStop(.62, '#7c8ca8');
            q.addColorStop(1, '#263047');
          }
          c.fillStyle = q;
          c.beginPath();
          c.arc(bx, by, R, 0, TAU);
          c.fill();
          // Specular gleam
          c.fillStyle = '#ffffffcc';
          c.beginPath();
          c.ellipse(bx - R * .32, by - R * .34, R * .26, R * .15, -0.6, 0, TAU);
          c.fill();
          if (held === i) {
            c.strokeStyle = '#ffd66b';
            c.lineWidth = 3;
            c.beginPath();
            c.arc(bx, by, R + 5, 0, TAU);
            c.stroke();
          }
        }
        // Collision spark flashes
        flashes = flashes.filter((f) => (f.l -= dt) > 0);
        for (const f of flashes) {
          c.save();
          c.translate(f.x, f.y);
          c.globalAlpha = f.l / .22;
          c.fillStyle = '#fff5b8';
          shape(c, 'star', 16 * (1 - f.l / .22) + 5);
          c.restore();
        }
      },
    };
  },
};

// 2. Dominoes
export const dominoChain = {
  id: 'domino-chain',
  name: 'Dominoes',
  cat: 'spin',
  how: 'Drag to stand up a trail of dominoes. Tap one to knock the whole line down.',
  icon: svg('<g transform="rotate(-14 14 26)"><rect x="7" y="10" width="12" height="28" rx="3" fill="#ff5fa8"/><circle cx="13" cy="17" r="2" fill="#fff"/><circle cx="13" cy="31" r="2" fill="#fff"/></g><g transform="rotate(8 26 25)"><rect x="20" y="9" width="12" height="28" rx="3" fill="#ffd66b"/><circle cx="26" cy="16" r="2" fill="#1d2350"/><circle cx="26" cy="30" r="2" fill="#1d2350"/></g><g transform="rotate(32 37 28)"><rect x="31" y="12" width="12" height="28" rx="3" fill="#3f9fdc"/><circle cx="37" cy="19" r="2" fill="#fff"/></g>'),
  make(w, hh) {
    let W = w, H = hh, D = [], downPt = null, lastPt = null, mode = 'idle', hue = 0, combo = 0, fx = sparks();
    const COLS = ['#ff5fa8', '#ff9442', '#ffd66b', '#44d68c', '#3fb6ff', '#9c78ff'];
    const addDomino = (x, y, ang) => {
      if (D.length > 160) return;
      if (y > H - 125 || y < 65) return;
      D.push({ x, y, ang, fall: 0, dir: 0, speed: 0, hit: false, col: COLS[hue++ % COLS.length], pips: Math.floor(rnd(1, 5)) });
    };
    const buildCurve = (kind) => {
      D = []; combo = 0;
      const cx = W / 2, cy = (H - 110) / 2 + 20, span = Math.min(W * .38, (H - 220) * .42);
      if (kind === 'spiral') {
        let prev = null;
        for (let a = 0; a < Math.PI * 5.2; a += .18) {
          const r = 28 + (a / (Math.PI * 5.2)) * span;
          const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * .82;
          if (!prev || Math.hypot(x - prev[0], y - prev[1]) > 22) {
            if (prev) addDomino(x, y, Math.atan2(y - prev[1], x - prev[0]));
            prev = [x, y];
          }
        }
      } else {
        const count = clamp(Math.floor(W / 28), 14, 34);
        let prev = null;
        for (let i = 0; i <= count; i++) {
          const u = i / count;
          const x = W * .14 + u * W * .72;
          const y = cy + Math.sin(u * TAU * 1.2) * Math.min(110, (H - 260) * .35);
          if (prev) addDomino(x, y, Math.atan2(y - prev[1], x - prev[0]));
          prev = [x, y];
        }
      }
    };
    buildCurve('wave');
    const knock = (d, dir = 1) => {
      if (d.dir !== 0) return;
      d.dir = dir;
      d.speed = 3.6;
      combo++;
      sfx('knock', { vol: .55, rate: clamp(.85 + (combo % 14) * .045, .8, 1.7), pan: clamp((d.x / W) * 2 - 1, -1, 1) });
      ting(combo, { vol: .04, len: .14 });
    };
    return {
      get tools() {
        return [
          ['Knock First!', () => { const first = D.find((d) => d.dir === 0); if (first) knock(first, 1); else { buildCurve('wave'); if (D[0]) knock(D[0], 1); } }],
          ['Spiral', () => { buildCurve('spiral'); sfx('shuffle', { vol: .5 }); }],
          ['Clear Mat', () => { D = []; combo = 0; sfx('brush-dust', { vol: .5 }); }],
        ];
      },
      size(a, b) { W = a; H = b; },
      down(x, y) {
        downPt = [x, y];
        lastPt = [x, y];
        const hit = D.find((d) => d.dir === 0 && Math.hypot(d.x - x, d.y - y) < 22);
        mode = hit ? 'tap' : 'draw';
      },
      move(x, y) {
        if (!downPt) return;
        const dist = Math.hypot(x - lastPt[0], y - lastPt[1]);
        if (mode === 'tap' && Math.hypot(x - downPt[0], y - downPt[1]) > 14) {
          const hit = D.find((d) => d.dir === 0 && Math.hypot(d.x - downPt[0], d.y - downPt[1]) < 26);
          if (hit) {
            const dot = Math.cos(hit.ang) * (x - downPt[0]) + Math.sin(hit.ang) * (y - downPt[1]);
            knock(hit, dot >= 0 ? 1 : -1);
          }
          mode = 'done';
        } else if (mode === 'draw' && dist >= 22) {
          addDomino(x, y, Math.atan2(y - lastPt[1], x - lastPt[0]));
          sfx('piece-place', { vol: .35, rate: rnd(.9, 1.2) });
          lastPt = [x, y];
        }
      },
      up() {
        if (mode === 'tap' && downPt) {
          const hit = D.find((d) => d.dir === 0 && Math.hypot(d.x - downPt[0], d.y - downPt[1]) < 26);
          if (hit) knock(hit, 1);
        }
        downPt = null;
        mode = 'idle';
      },
      draw(c, _, __, dt) {
        // Felt mat background
        const g = c.createRadialGradient(W / 2, H * .45, 40, W / 2, H * .5, Math.max(W, H) * .75);
        g.addColorStop(0, '#2a7f62');
        g.addColorStop(1, '#14493b');
        c.fillStyle = g;
        c.fillRect(0, 0, W, H);
        // Stitched quilt border
        c.strokeStyle = '#ffffff26';
        c.lineWidth = 3;
        c.setLineDash([10, 9]);
        c.strokeRect(18, 18, W - 36, H - 138);
        c.setLineDash([]);

        // Update falling dominoes
        for (const d of D) {
          if (d.dir !== 0 && d.fall < 1) {
            d.speed += 9.5 * dt;
            d.fall = Math.min(1, d.fall + d.speed * dt);
            if (!d.hit && d.fall >= 0.42) {
              d.hit = true;
              const fx1 = d.x + Math.cos(d.ang) * 26 * d.dir;
              const fy1 = d.y + Math.sin(d.ang) * 26 * d.dir;
              for (const o of D) {
                if (o === d || o.dir !== 0) continue;
                const dist = Math.hypot(o.x - fx1, o.y - fy1);
                if (dist < 28) {
                  const align = Math.cos(o.ang) * Math.cos(d.ang) * d.dir + Math.sin(o.ang) * Math.sin(d.ang) * d.dir;
                  knock(o, align >= 0 ? 1 : -1);
                  fx.burst(o.x, o.y, { n: 4, colours: [d.col, '#fff'], speed: 90, size: 3.5, gravity: 80, life: .35 });
                }
              }
            }
          }
        }

        // Draw sorted by y for nice depth overlap
        const order = [...D].sort((a, b) => a.y - b.y);
        for (const d of order) {
          c.save();
          c.translate(d.x, d.y);
          c.rotate(d.ang);
          const tilt = d.fall * d.dir;
          const len = 10 + Math.abs(tilt) * 26;
          const ox = tilt * 15;
          // Shadow
          c.fillStyle = '#07221955';
          c.beginPath();
          c.roundRect(ox - len * .5 + 3, -12 + 4, len, 24, 4);
          c.fill();
          // Domino block
          c.fillStyle = d.col;
          c.strokeStyle = '#1d235055';
          c.lineWidth = 1.6;
          c.beginPath();
          c.roundRect(ox - len * .5, -12, len, 24, 4);
          c.fill();
          c.stroke();
          // Top/face highlight & pips when fallen or standing
          if (Math.abs(tilt) > .35) {
            c.strokeStyle = '#ffffff88';
            c.lineWidth = 1.5;
            c.beginPath();
            c.moveTo(ox, -10);
            c.lineTo(ox, 10);
            c.stroke();
            c.fillStyle = '#fff';
            for (let p = 0; p < d.pips; p++) {
              const px = ox + (p % 2 ? 7 : -7), py = (p < 2 ? -5 : 5);
              c.beginPath();
              c.arc(px, py, 2.2, 0, TAU);
              c.fill();
            }
          } else {
            // Standing top edge gleam
            c.fillStyle = '#ffffff75';
            c.fillRect(ox - len * .42, -10, len * .84, 4);
          }
          c.restore();
        }
        fx.draw(c, dt);
      },
    };
  },
};

// 3. Pendulum Wave
export const pendulumWave = {
  id: 'pendulum-wave',
  name: 'Pendulum Wave',
  cat: 'spin',
  how: 'Watch 14 pendulums dance into snakes and spirals. Drag across them to strum!',
  icon: svg('<path d="M6 10h36" stroke="#ffd66b" stroke-width="3" stroke-linecap="round"/><g stroke="#a8c8ff" stroke-width="1.5"><path d="M12 10l-4 22"/><path d="M18 10l-2 26"/><path d="M24 10v28"/><path d="M30 10l2 26"/><path d="M36 10l4 22"/></g><circle cx="8" cy="33" r="3.5" fill="#ff5fa8"/><circle cx="16" cy="36" r="3.5" fill="#ffb03a"/><circle cx="24" cy="38" r="3.5" fill="#4ce09a"/><circle cx="32" cy="36" r="3.5" fill="#4cc2ff"/><circle cx="40" cy="33" r="3.5" fill="#b480ff"/>'),
  make(w, hh) {
    const N = 14;
    let W = w, H = hh, t = 0, chimeOn = true, dragging = false;
    const bobs = Array.from({ length: N }, (_, i) => ({
      freq: (26 + i) * TAU / 54,
      phase: 0,
      amp: 1,
      prevX: 0,
      glow: 0,
      h: (i * 25 + 340) % 360,
    }));
    const reset = (scatter = false) => {
      t = 0;
      bobs.forEach((b, i) => {
        b.phase = scatter ? rnd(0, TAU) : 0;
        b.amp = scatter ? rnd(.55, 1.05) : 1;
        b.glow = 1;
      });
      sfx(scatter ? 'magic' : 'chime', { vol: .45 });
    };
    const strum = (x, y) => {
      const topY = 76, botY = H - 146;
      const idx = Math.floor(((y - topY) / Math.max(40, botY - topY)) * N);
      if (idx >= 0 && idx < N) {
        const b = bobs[idx];
        const span = Math.min(W * .4, 340);
        const rel = clamp((x - W / 2) / span, -1, 1);
        b.phase = Math.acos(clamp(rel, -1, 1)) - t * b.freq;
        b.amp = clamp(Math.abs(rel) + .35, .4, 1.12);
        if (b.glow < .5) { b.glow = 1; ting(N - 1 - idx, { vol: .06 }); }
      }
    };
    return {
      get tools() {
        return [
          ['Sync Wave', () => reset(false)],
          ['Chaos!', () => reset(true)],
          [chimeOn ? 'Chime: On' : 'Chime: Off', () => { chimeOn = !chimeOn; sfx('click-switch'); }],
        ];
      },
      size(a, b) { W = a; H = b; },
      down(x, y) { dragging = true; strum(x, y); },
      move(x, y) { if (dragging) strum(x, y); },
      up() { dragging = false; },
      draw(c, _, __, dt) {
        t += dt * (calm ? .45 : 1);
        const g = c.createLinearGradient(0, 0, 0, H);
        g.addColorStop(0, '#0a0d2e');
        g.addColorStop(1, '#1c1854');
        c.fillStyle = g;
        c.fillRect(0, 0, W, H);

        const cx = W / 2, topY = 76, botY = H - 146;
        const span = Math.min(W * .39, 340);
        // Center guide rail
        c.strokeStyle = '#ffffff18';
        c.lineWidth = 2;
        c.beginPath();
        c.moveTo(cx, topY - 12);
        c.lineTo(cx, botY + 12);
        c.stroke();

        // Compute bob positions
        const pts = bobs.map((b, i) => {
          const u = i / (N - 1);
          const y = topY + u * (botY - topY);
          const s = Math.cos(t * b.freq + b.phase) * b.amp;
          const x = cx + s * span;
          if ((b.prevX < 0 && s >= 0) || (b.prevX > 0 && s <= 0)) {
            b.glow = 1;
            if (chimeOn && i % 2 === 0) ting(i % 10, { vol: .022, len: .18 });
          }
          b.prevX = s;
          b.glow = Math.max(0, b.glow - dt * 2.4);
          return { x, y, b };
        });

        // Connect neighboring bobs with luminous silk curve
        c.strokeStyle = '#ffd66b44';
        c.lineWidth = 3;
        c.beginPath();
        pts.forEach((p, i) => { if (i === 0) c.moveTo(p.x, p.y); else c.lineTo(p.x, p.y); });
        c.stroke();

        // Draw arms & glowing orbs
        const r = clamp((botY - topY) / (N * 2.55), 8, 16);
        for (const { x, y, b } of pts) {
          c.strokeStyle = '#8fa8ff44';
          c.lineWidth = 1.6;
          c.beginPath();
          c.moveTo(cx, y - 16);
          c.lineTo(x, y);
          c.stroke();
          if (b.glow > .05) {
            c.fillStyle = `hsla(${b.h} 100% 72% / ${b.glow * .45})`;
            c.beginPath();
            c.arc(x, y, r * (1.7 + b.glow * .8), 0, TAU);
            c.fill();
          }
          const q = c.createRadialGradient(x - r * .3, y - r * .3, 2, x, y, r);
          q.addColorStop(0, '#fff');
          q.addColorStop(.35, `hsl(${b.h} 95% 72%)`);
          q.addColorStop(1, `hsl(${b.h} 85% 42%)`);
          c.fillStyle = q;
          c.beginPath();
          c.arc(x, y, r, 0, TAU);
          c.fill();
        }
      },
    };
  },
};

// 4. Pinwheels
export const pinwheel = {
  id: 'pinwheel',
  name: 'Pinwheels',
  cat: 'spin',
  how: 'Swipe across to blow a breeze! Spin the pinwheels into rainbow blurs.',
  icon: svg('<path d="M24 24v20" stroke="#a86832" stroke-width="3.5" stroke-linecap="round"/><g transform="translate(24 20)"><path d="M0 0L0-14 11-7z" fill="#ff5fa8"/><path d="M0 0L14 0 7 11z" fill="#ffd66b"/><path d="M0 0L0 14-11 7z" fill="#3f9fdc"/><path d="M0 0L-14 0-7-11z" fill="#46d48a"/><circle r="3.5" fill="#fff"/></g>'),
  make(w, hh) {
    let W = w, H = hh, t = 0, wheels = [], gusts = [], petals = [], prev = null, pal = 0, whooshAt = 0;
    const PALS = [
      ['#ff5fa8', '#ffd66b', '#3f9fdc', '#46d48a', '#ff8c42', '#a878ff'],
      ['#ff4b6e', '#ff99b8', '#fff07c', '#6be8ff', '#5c7aff', '#ff70c8'],
      ['#2fb98a', '#9bf06b', '#ffd66b', '#ff9442', '#3fc5ff', '#fff'],
    ];
    const lay = () => {
      const n = W < 520 ? 5 : 7;
      wheels = Array.from({ length: n }, (_, i) => {
        const u = (i + .5) / n;
        const r = clamp(W / (n * 1.65), 34, 68) * (i % 2 ? .86 : 1.08);
        const y = H - 150 - (i % 2 ? 115 : 55) - Math.sin(u * Math.PI) * 55;
        return { x: W * (.08 + u * .84), y: clamp(y, 120, H - 185), r, blades: i % 2 ? 6 : 4, a: rnd(0, TAU), v: rnd(.6, 1.5), bend: 0, off: i };
      });
    };
    lay();
    const blow = (x, y, vx, vy) => {
      const sp = Math.hypot(vx, vy);
      if (!calm && sp > 6) gusts.push({ x, y, vx: vx * .7, vy: vy * .7, l: .55 });
      let spun = false;
      for (const p of wheels) {
        const d = Math.hypot(p.x - x, p.y - y);
        if (d < p.r * 2.8) {
          const k = (1 - d / (p.r * 2.8));
          const dir = (vx >= 0 ? 1 : -1);
          p.v = clamp(p.v + dir * (sp * .045 + 1.8) * k, -26, 26);
          p.bend = clamp(p.bend + vx * .0025 * k, -.35, .35);
          spun = true;
          if (Math.abs(p.v) > 8 && Math.random() < .35 && petals.length < 140) {
            petals.push({ x: p.x + rnd(-p.r, p.r), y: p.y + rnd(-p.r, p.r), vx: vx * .5 + rnd(30, 120) * dir, vy: rnd(-80, 30), c: PALS[pal][p.off % 6], a: rnd(0, 6), l: 1.4 });
          }
        }
      }
      if (spun && t - whooshAt > .28) {
        whooshAt = t;
        sfx('whoosh', { vol: clamp(sp / 220, .15, .55), rate: rnd(.9, 1.45) });
      }
    };
    const bigGust = () => {
      sfx('wind', { vol: .45, loop: false });
      for (const p of wheels) {
        p.v = (p.v >= 0 ? 1 : -1) * rnd(15, 23);
        p.bend = .3;
      }
      for (let i = 0; i < 18; i++) gusts.push({ x: rnd(0, W * .4), y: rnd(90, H - 150), vx: rnd(260, 460), vy: rnd(-30, 30), l: .9 });
    };
    return {
      get tools() {
        return [
          ['Big Gust!', bigGust],
          ['New Colours', () => { pal = (pal + 1) % PALS.length; sfx('sparkle', { vol: .45 }); }],
        ];
      },
      size(a, b) { W = a; H = b; lay(); },
      down(x, y) { prev = [x, y]; blow(x, y, 60, 0); ting(Math.floor(x / W * 10), { vol: .04 }); },
      move(x, y) { if (!prev) return; blow(x, y, (x - prev[0]) * 3.5, (y - prev[1]) * 3.5); prev = [x, y]; },
      up() { prev = null; },
      draw(c, _, __, dt) {
        t += dt;
        const sky = c.createLinearGradient(0, 0, 0, H);
        sky.addColorStop(0, '#46b5f5');
        sky.addColorStop(.62, '#c8f2ff');
        sky.addColorStop(1, '#fff3c9');
        c.fillStyle = sky;
        c.fillRect(0, 0, W, H);
        // Fluffy clouds
        c.fillStyle = '#ffffffcc';
        for (let i = 0; i < 5; i++) {
          const x = ((i * 290 + t * (10 + i * 3)) % (W + 240)) - 120;
          c.save(); c.translate(x, 86 + (i % 3) * 34); shape(c, 'cloud', 34 + i * 5); c.restore();
        }
        // Rolling grass hills
        [['#9ce37a', .68, 22], ['#69c85e', .77, 18], ['#4aa854', .85, 14]].forEach(([col, fy, amp], i) => {
          c.fillStyle = col;
          c.beginPath();
          c.moveTo(0, H);
          for (let x = 0; x <= W + 24; x += 24) c.lineTo(x, H * fy + Math.sin(x * .007 + i * 2) * amp);
          c.lineTo(W, H);
          c.fill();
        });

        // Pinwheels
        const cols = PALS[pal];
        for (const p of wheels) {
          p.v += (0.75 - p.v) * dt * .48;
          p.a += p.v * dt * (calm ? .35 : 1);
          p.bend *= Math.exp(-dt * 4);
          const sway = p.bend + Math.sin(t * 2 + p.off) * .04;
          const topX = p.x + Math.sin(sway) * 140;
          // Stick
          c.strokeStyle = '#9c6230';
          c.lineWidth = 7;
          c.lineCap = 'round';
          c.beginPath();
          c.moveTo(p.x, H - 90);
          c.quadraticCurveTo(p.x + sway * 50, (p.y + H - 90) / 2, topX, p.y);
          c.stroke();
          // Blades
          c.save();
          c.translate(topX, p.y);
          // Rainbow speed blur halo when spinning fast
          const sp = Math.abs(p.v);
          if (sp > 6) {
            c.globalAlpha = clamp((sp - 6) / 18, 0, .55);
            const rg = c.createRadialGradient(0, 0, p.r * .15, 0, 0, p.r * 1.05);
            rg.addColorStop(0, '#fff');
            rg.addColorStop(.5, cols[p.off % cols.length]);
            rg.addColorStop(1, '#fff0');
            c.fillStyle = rg;
            c.beginPath();
            c.arc(0, 0, p.r * 1.05, 0, TAU);
            c.fill();
            c.globalAlpha = 1;
          }
          c.rotate(p.a);
          for (let b = 0; b < p.blades; b++) {
            c.save();
            c.rotate(b * TAU / p.blades);
            const col = cols[(b + p.off) % cols.length];
            c.fillStyle = col;
            c.beginPath();
            c.moveTo(0, 0);
            c.quadraticCurveTo(p.r * .45, -p.r * .95, p.r, -p.r * .25);
            c.lineTo(p.r * .38, p.r * .1);
            c.closePath();
            c.fill();
            // Folded paper inner crease
            c.fillStyle = '#00000020';
            c.beginPath();
            c.moveTo(0, 0);
            c.lineTo(p.r * .72, -p.r * .46);
            c.lineTo(p.r * .38, p.r * .1);
            c.closePath();
            c.fill();
            c.restore();
          }
          // Center wooden button pin
          c.fillStyle = '#fff';
          c.beginPath(); c.arc(0, 0, p.r * .18, 0, TAU); c.fill();
          c.fillStyle = '#ffd66b';
          c.beginPath(); c.arc(0, 0, p.r * .11, 0, TAU); c.fill();
          c.restore();
        }

        // Wind gusts & sparkles
        gusts = gusts.filter((q) => (q.l -= dt) > 0);
        c.strokeStyle = '#ffffff99';
        c.lineCap = 'round';
        for (const q of gusts) {
          q.x += q.vx * dt; q.y += q.vy * dt;
          c.globalAlpha = clamp(q.l * 1.4, 0, .7);
          c.lineWidth = 3;
          c.beginPath();
          c.moveTo(q.x, q.y);
          c.quadraticCurveTo(q.x - q.vx * .05, q.y - 12, q.x - q.vx * .1, q.y);
          c.stroke();
        }
        petals = petals.filter((q) => (q.l -= dt) > 0);
        for (const q of petals) {
          q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 90 * dt; q.a += dt * 7;
          c.save(); c.translate(q.x, q.y); c.rotate(q.a); c.globalAlpha = clamp(q.l, 0, 1);
          c.fillStyle = q.c; shape(c, 'star', 5.5); c.restore();
        }
        c.globalAlpha = 1;
      },
    };
  },
};

// 5. Confetti Cannon
export const confettiCannon = {
  id: 'confetti-cannon',
  name: 'Confetti Cannon',
  cat: 'spin',
  how: 'Aim, hold to build pressure, and release to BLAST! Try Duck Mode too.',
  icon: svg('<g transform="rotate(-32 22 28)"><rect x="10" y="18" width="26" height="14" rx="6" fill="#dc3f38"/><rect x="31" y="16" width="6" height="18" rx="3" fill="#ffd66b"/></g><circle cx="18" cy="34" r="7" fill="#8c5424"/><circle cx="18" cy="34" r="3" fill="#ffd66b"/><circle cx="38" cy="12" r="3" fill="#ff5fa8"/><circle cx="43" cy="18" r="2.5" fill="#3f9fdc"/><circle cx="33" cy="7" r="2.5" fill="#46d48a"/>'),
  make(w, hh) {
    let W = w, H = hh, ang = -Math.PI / 2, charging = false, charge = 0, recoil = 0, ducks = false, bits = [], smoke = [], t = 0;
    const COLS = ['#ff5fa8', '#ffd66b', '#3f9fdc', '#46d48a', '#ff8c42', '#a878ff', '#fff'];
    const base = () => [W / 2, H - 142];
    const aimAt = (x, y) => {
      const [bx, by] = base();
      ang = clamp(Math.atan2(y - by, x - bx), -Math.PI + .22, -.22);
    };
    const fire = (pow) => {
      const [bx, by] = base();
      const mx = bx + Math.cos(ang) * 76, my = by + Math.sin(ang) * 76;
      recoil = 18 + pow * 18;
      sfx('explode-soft', { vol: .4 + pow * .5, rate: 1.25 - pow * .3 });
      sfx('pop', { vol: .6 });
      if (ducks) sfx('duck', { vol: .6, rate: rnd(.9, 1.3) });
      else if (pow > .75) sfx('applause', { vol: .35 });
      const n = calm ? 22 : Math.round(35 + pow * 65);
      for (let i = 0; i < n; i++) {
        const sp = rnd(260, 620) * (.55 + pow * .75);
        const a = ang + rnd(-.32, .32);
        const isDuck = ducks || (i % 19 === 0);
        bits.push({
          x: mx, y: my, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
          a: rnd(0, TAU), va: rnd(-9, 9), c: pick(COLS),
          k: isDuck ? 'duck' : pick(['rect', 'star', 'heart', 'ribbon']),
          r: isDuck ? rnd(13, 18) : rnd(5, 10), l: rnd(4, 7),
        });
      }
      for (let i = 0; i < 8; i++) {
        smoke.push({ x: mx + rnd(-8, 8), y: my + rnd(-8, 8), vx: Math.cos(ang + rnd(-.5, .5)) * rnd(40, 120), vy: Math.sin(ang + rnd(-.5, .5)) * rnd(40, 120), r: rnd(12, 26), l: .7 });
      }
    };
    return {
      get tools() {
        return [
          [ducks ? 'Confetti Mode' : 'Duck Mode', () => { ducks = !ducks; sfx(ducks ? 'duck' : 'sparkle', { vol: .6 }); }],
          ['Mega Blast!', () => fire(1)],
        ];
      },
      size(a, b) { W = a; H = b; },
      hover(x, y) { if (!charging) aimAt(x, y); },
      down(x, y) { aimAt(x, y); charging = true; charge = .15; sfx('zip', { vol: .35, rate: .8 }); },
      move(x, y) { aimAt(x, y); },
      up() { if (charging) { fire(charge); charging = false; charge = 0; } },
      draw(c, _, __, dt) {
        t += dt;
        if (charging) charge = Math.min(1, charge + dt * 1.15);
        recoil *= Math.exp(-dt * 11);
        const g = c.createLinearGradient(0, 0, 0, H);
        g.addColorStop(0, '#2a165e');
        g.addColorStop(.65, '#5b2a88');
        g.addColorStop(1, '#26144a');
        c.fillStyle = g;
        c.fillRect(0, 0, W, H);
        // Festive bunting
        c.strokeStyle = '#ffffff66'; c.lineWidth = 2;
        c.beginPath(); c.moveTo(0, 42); c.quadraticCurveTo(W / 2, 92, W, 42); c.stroke();
        for (let i = 1; i < 12; i++) {
          const u = i / 12, x = u * W, y = 42 + 4 * u * (1 - u) * 50;
          c.fillStyle = COLS[i % 6];
          c.beginPath(); c.moveTo(x - 10, y); c.lineTo(x + 10, y); c.lineTo(x, y + 20); c.fill();
        }

        // Particles
        const floor = H - 122;
        bits = bits.filter((b) => (b.l -= dt) > 0).slice(-500);
        for (const b of bits) {
          b.vy += (b.k === 'duck' ? 680 : 320) * dt;
          b.vx *= Math.exp(-(b.k === 'duck' ? .4 : 1.1) * dt);
          b.x += b.vx * dt; b.y += b.vy * dt; b.a += b.va * dt;
          if (b.y > floor - b.r) {
            b.y = floor - b.r;
            if (b.k === 'duck' && Math.abs(b.vy) > 130) sfx('squeak', { vol: .18, rate: rnd(1, 1.4) });
            b.vy *= b.k === 'duck' ? -.62 : -.25;
            b.vx *= .84;
          }
          if (b.x < b.r) { b.x = b.r; b.vx = Math.abs(b.vx) * .7; }
          if (b.x > W - b.r) { b.x = W - b.r; b.vx = -Math.abs(b.vx) * .7; }
          c.save(); c.translate(b.x, b.y); c.rotate(b.a); c.globalAlpha = clamp(b.l, 0, 1);
          if (b.k === 'duck') {
            c.fillStyle = '#ffe042';
            c.beginPath(); c.ellipse(0, 3, b.r, b.r * .72, 0, 0, TAU); c.fill();
            c.beginPath(); c.arc(b.r * .55, -b.r * .45, b.r * .56, 0, TAU); c.fill();
            c.fillStyle = '#ff8a2a';
            c.beginPath(); c.ellipse(b.r * 1.1, -b.r * .38, b.r * .32, b.r * .18, 0, 0, TAU); c.fill();
            c.fillStyle = '#1d2350';
            c.beginPath(); c.arc(b.r * .72, -b.r * .56, b.r * .13, 0, TAU); c.fill();
          } else if (b.k === 'ribbon') {
            c.strokeStyle = b.c; c.lineWidth = 4; c.lineCap = 'round';
            c.beginPath(); c.moveTo(-b.r, 0); c.quadraticCurveTo(0, Math.sin(t * 14 + b.a) * b.r, b.r, 0); c.stroke();
          } else if (b.k === 'rect') {
            c.scale(1, Math.cos(b.a * 1.7)); c.fillStyle = b.c; c.fillRect(-b.r, -b.r * .55, b.r * 2, b.r * 1.1);
          } else {
            c.fillStyle = b.c; shape(c, b.k, b.r);
          }
          c.restore();
        }
        smoke = smoke.filter((s) => (s.l -= dt) > 0);
        for (const s of smoke) {
          s.x += s.vx * dt; s.y += s.vy * dt; s.r += dt * 36;
          c.fillStyle = `rgba(255,255,255,${s.l * .45})`;
          c.beginPath(); c.arc(s.x, s.y, s.r, 0, TAU); c.fill();
        }

        // Cannon
        const [bx, by] = base();
        c.fillStyle = '#1a0c36'; c.fillRect(0, floor, W, H - floor);
        c.save();
        c.translate(bx, by);
        const j = charging ? rnd(-2.5, 2.5) * charge : 0;
        c.rotate(ang);
        c.translate(-recoil - charge * 14 + j, 0);
        c.scale(1 - charge * .14, 1 + charge * .16);
        const bg = c.createLinearGradient(0, -24, 0, 24);
        bg.addColorStop(0, '#ff6d63'); bg.addColorStop(.5, '#dc3f38'); bg.addColorStop(1, '#8c1a1c');
        c.fillStyle = bg;
        c.beginPath(); c.roundRect(-24, -22, 92, 44, [20, 8, 8, 20]); c.fill();
        // Brass bands & muzzle
        c.fillStyle = '#ffd66b';
        c.beginPath(); c.roundRect(58, -26, 16, 52, 6); c.fill();
        c.fillRect(10, -23, 10, 46);
        c.fillStyle = '#ffffff40';
        c.fillRect(-10, -16, 62, 6);
        c.restore();

        // Wooden wheel
        c.save(); c.translate(bx, by + 16);
        c.fillStyle = '#9a5824'; c.beginPath(); c.arc(0, 0, 26, 0, TAU); c.fill();
        c.strokeStyle = '#ffd66b'; c.lineWidth = 4; c.stroke();
        c.fillStyle = '#ffd66b'; c.beginPath(); c.arc(0, 0, 8, 0, TAU); c.fill();
        c.restore();

        // Pressure meter when charging
        if (charging) {
          c.fillStyle = '#0a0830aa';
          c.beginPath(); c.roundRect(bx - 64, by - 92, 128, 16, 8); c.fill();
          c.fillStyle = charge > .75 ? '#ff5fa8' : '#ffd66b';
          c.beginPath(); c.roundRect(bx - 60, by - 88, 120 * charge, 8, 4); c.fill();
        }
      },
    };
  },
};

// 6. Marble Board (Galton / Pachinko with drawable ramps)
export const marbleRun = {
  id: 'marble-run',
  name: 'Marble Board',
  cat: 'spin',
  how: 'Tap to drop shiny glass marbles. Drag to build bouncy rainbow ramps!',
  icon: svg('<rect x="6" y="6" width="36" height="36" rx="8" fill="#f0c888" stroke="#a86a2a" stroke-width="2.5"/><g fill="#a86a2a"><circle cx="16" cy="17" r="2.8"/><circle cx="32" cy="17" r="2.8"/><circle cx="24" cy="25" r="2.8"/><circle cx="16" cy="33" r="2.8"/><circle cx="32" cy="33" r="2.8"/></g><circle cx="20" cy="11" r="4.5" fill="#3f9fdc"/><path d="M12 24l14 6" stroke="#ff5fa8" stroke-width="3.5" stroke-linecap="round"/>'),
  make(w, hh) {
    let W = w, H = hh, pegs = [], marbles = [], ramps = [], draft = null, rain = false, rainT = 0, bins = [];
    const COLS = ['#ff5fa8', '#ff9442', '#ffd66b', '#44d68c', '#3fb6ff', '#a878ff'];
    const lay = () => {
      pegs = [];
      const padX = Math.min(70, W * .1), usableW = W - padX * 2;
      const top = 110, bot = H - 190;
      const rows = clamp(Math.floor((bot - top) / 56), 4, 8);
      const cols = clamp(Math.floor(usableW / 68), 5, 11);
      const dx = usableW / cols, dy = (bot - top) / rows;
      for (let r = 0; r < rows; r++) {
        const off = r % 2 ? dx * .5 : 0;
        const count = r % 2 ? cols : cols + 1;
        for (let c = 0; c < count; c++) {
          pegs.push({ x: padX + off + c * dx, y: top + r * dy, r: 7, glow: 0 });
        }
      }
      const nBins = clamp(Math.floor(W / 86), 5, 10);
      bins = Array.from({ length: nBins }, (_, i) => ({ x: (i + .5) * (W / nBins), w: W / nBins, glow: 0, h: (i * 36) % 360 }));
    };
    lay();
    const drop = (x, y) => {
      if (marbles.length > 65) marbles.shift();
      marbles.push({ x: clamp(x, 20, W - 20), y: clamp(y, 30, H - 160), vx: rnd(-35, 35), vy: rnd(-20, 20), r: rnd(10, 13.5), c: pick(COLS), a: rnd(0, TAU) });
      sfx('marble', { vol: .35, rate: rnd(.9, 1.3) });
    };
    for (let i = 0; i < 6; i++) drop(W * rnd(.25, .75), rnd(40, 90));
    return {
      get tools() {
        return [
          ['Drop 10', () => { for (let i = 0; i < 10; i++) drop(W * rnd(.15, .85), rnd(30, 85)); }],
          [rain ? 'Stop Rain' : 'Marble Rain', () => { rain = !rain; sfx('click-switch'); }],
          ['Clear Ramps', () => { ramps = []; sfx('undo', { vol: .45 }); }],
        ];
      },
      size(a, b) { W = a; H = b; lay(); },
      down(x, y) { draft = { x1: x, y1: y, x2: x, y2: y }; },
      move(x, y) { if (draft) { draft.x2 = x; draft.y2 = y; } },
      up() {
        if (!draft) return;
        const len = Math.hypot(draft.x2 - draft.x1, draft.y2 - draft.y1);
        if (len < 22) drop(draft.x1, draft.y1);
        else {
          if (ramps.length > 14) ramps.shift();
          ramps.push({ ...draft, c: pick(COLS) });
          sfx('piece-place', { vol: .5 });
        }
        draft = null;
      },
      draw(c, _, __, dt) {
        // Warm birch board background
        const g = c.createLinearGradient(0, 0, 0, H);
        g.addColorStop(0, '#f3d7a6');
        g.addColorStop(1, '#d7a86a');
        c.fillStyle = g;
        c.fillRect(0, 0, W, H);
        // Subtle wood grain
        c.strokeStyle = '#9c622214';
        c.lineWidth = 2;
        for (let y = 20; y < H; y += 32) {
          c.beginPath(); c.moveTo(0, y); c.quadraticCurveTo(W / 2, y + Math.sin(y) * 8, W, y); c.stroke();
        }
        if (rain && (rainT -= dt) < 0) { rainT = .28; drop(rnd(40, W - 40), 36); }

        const floor = H - 122;
        for (let step = 0; step < 3; step++) {
          const d = dt / 3;
          for (const m of marbles) {
            m.vy += 880 * d;
            m.x += m.vx * d; m.y += m.vy * d;
            m.a += m.vx * d * .05;
            if (m.x < m.r) { m.x = m.r; m.vx = Math.abs(m.vx) * .78; }
            if (m.x > W - m.r) { m.x = W - m.r; m.vx = -Math.abs(m.vx) * .78; }
            // Peg collisions
            for (const p of pegs) {
              const dx = m.x - p.x, dy = m.y - p.y, dist = Math.hypot(dx, dy) || 1, min = m.r + p.r;
              if (dist < min) {
                const nx = dx / dist, ny = dy / dist;
                m.x = p.x + nx * min; m.y = p.y + ny * min;
                const vn = m.vx * nx + m.vy * ny;
                if (vn < 0) {
                  m.vx -= 1.65 * vn * nx + rnd(-12, 12);
                  m.vy -= 1.65 * vn * ny;
                  if (vn < -80) { p.glow = 1; ting(Math.floor((p.x / W) * 10), { vol: .028, len: .14 }); }
                }
              }
            }
            // Ramp collisions
            for (const r of ramps) {
              const ax = r.x2 - r.x1, ay = r.y2 - r.y1, l2 = ax * ax + ay * ay || 1;
              const u = clamp(((m.x - r.x1) * ax + (m.y - r.y1) * ay) / l2, 0, 1);
              const px = r.x1 + ax * u, py = r.y1 + ay * u;
              const dx = m.x - px, dy = m.y - py, dist = Math.hypot(dx, dy) || 1, min = m.r + 6;
              if (dist < min) {
                const nx = dx / dist, ny = dy / dist;
                m.x = px + nx * min; m.y = py + ny * min;
                const vn = m.vx * nx + m.vy * ny;
                if (vn < 0) {
                  m.vx -= 1.85 * vn * nx; m.vy -= 1.85 * vn * ny;
                  if (vn < -100) sfx('bumper', { vol: .25, rate: rnd(.9, 1.3) });
                }
              }
            }
            // Bottom musical chime bins
            if (m.y > floor - m.r) {
              const bi = clamp(Math.floor((m.x / W) * bins.length), 0, bins.length - 1);
              bins[bi].glow = 1;
              ting(bi, { vol: .065 });
              // Bounce back up or recycle to top
              if (Math.abs(m.vy) > 220) { m.y = floor - m.r; m.vy = -Math.abs(m.vy) * .45; m.vx *= .85; }
              else { m.y = 32; m.x = rnd(40, W - 40); m.vx = rnd(-40, 40); m.vy = 0; }
            }
          }
        }

        // Draw bottom chime bars
        for (const b of bins) {
          b.glow = Math.max(0, b.glow - dt * 3);
          c.fillStyle = `hsl(${b.h} 82% ${54 + b.glow * 26}%)`;
          c.beginPath();
          c.roundRect(b.x - b.w * .45, floor - 16 - b.glow * 6, b.w * .9, 24, 8);
          c.fill();
        }
        // Draw pegs
        for (const p of pegs) {
          p.glow = Math.max(0, p.glow - dt * 4);
          if (p.glow > .05) {
            c.fillStyle = `rgba(255,244,180,${p.glow * .6})`;
            c.beginPath(); c.arc(p.x, p.y, p.r * 2.1, 0, TAU); c.fill();
          }
          c.fillStyle = '#6a3c16';
          c.beginPath(); c.arc(p.x + 2, p.y + 3, p.r, 0, TAU); c.fill();
          c.fillStyle = p.glow > .1 ? '#fff4b0' : '#ffd06b';
          c.beginPath(); c.arc(p.x, p.y, p.r, 0, TAU); c.fill();
        }
        // Draw ramps
        c.lineCap = 'round';
        for (const r of ramps) {
          c.strokeStyle = '#0003'; c.lineWidth = 14; c.beginPath(); c.moveTo(r.x1, r.y1 + 3); c.lineTo(r.x2, r.y2 + 3); c.stroke();
          c.strokeStyle = r.c; c.lineWidth = 11; c.beginPath(); c.moveTo(r.x1, r.y1); c.lineTo(r.x2, r.y2); c.stroke();
          c.strokeStyle = '#ffffff80'; c.lineWidth = 3; c.beginPath(); c.moveTo(r.x1, r.y1 - 2); c.lineTo(r.x2, r.y2 - 2); c.stroke();
        }
        if (draft && Math.hypot(draft.x2 - draft.x1, draft.y2 - draft.y1) > 15) {
          c.strokeStyle = '#1d235088'; c.lineWidth = 8; c.setLineDash([8, 8]);
          c.beginPath(); c.moveTo(draft.x1, draft.y1); c.lineTo(draft.x2, draft.y2); c.stroke();
          c.setLineDash([]);
        }
        // Draw swirled glass marbles
        for (const m of marbles) {
          c.save(); c.translate(m.x, m.y);
          c.fillStyle = '#0003'; c.beginPath(); c.arc(2, 3, m.r, 0, TAU); c.fill();
          c.fillStyle = m.c; c.beginPath(); c.arc(0, 0, m.r, 0, TAU); c.fill();
          c.rotate(m.a);
          c.strokeStyle = '#ffffffb0'; c.lineWidth = 3;
          c.beginPath(); c.arc(0, 0, m.r * .52, 0, Math.PI * 1.1); c.stroke();
          c.fillStyle = '#ffffffdd'; c.beginPath(); c.arc(-m.r * .32, -m.r * .32, m.r * .26, 0, TAU); c.fill();
          c.restore();
        }
      },
    };
  },
};

// 7. Pendulum Paint
export const pendulumPaint = {
  id: 'pendulum-paint',
  name: 'Pendulum Paint',
  cat: 'squish',
  how: 'Grab the paint bucket, pull it back and fling it! Change colour mid-swing for rainbow webs.',
  icon: svg('<path d="M24 4v14" stroke="#999" stroke-width="2"/><path d="M16 18h16l-2 13H18z" fill="#ff5fa8"/><ellipse cx="24" cy="36" rx="18" ry="7" fill="none" stroke="#3f9fdc" stroke-width="2.5"/><ellipse cx="24" cy="36" rx="11" ry="4" fill="none" stroke="#ffd66b" stroke-width="2.2"/>'),
  make(w, hh) {
    let W = w, H = hh, x = 150, y = -40, vx = 28, vy = 160, held = false, mx = 0, my = 0, px = 0, py = 0, colIdx = 0, dripping = true;
    const COLS = ['#ff4f8b', '#2fb9c8', '#ff942e', '#6f52e8', '#38c87a', '#f04248', '#ffd02a'];
    const paper = document.createElement('canvas'), pc = paper.getContext('2d');
    const center = () => [W / 2, (H - 110) / 2];
    const clear = () => {
      const d = Math.min(1.5, devicePixelRatio || 1);
      paper.width = Math.round(W * d); paper.height = Math.round(H * d);
      pc.setTransform(d, 0, 0, d, 0, 0);
      pc.fillStyle = '#fdf8ee'; pc.fillRect(0, 0, W, H);
      // Soft paper border
      pc.strokeStyle = '#e8dcc6'; pc.lineWidth = 10; pc.strokeRect(18, 18, W - 36, H - 138);
    };
    clear();
    const push = () => {
      const [cx, cy] = center();
      const rad = Math.min(W, H - 160) * .36;
      x = rad * rnd(.7, 1); y = rnd(-40, 40); vx = rnd(-40, 40); vy = rad * rnd(1.1, 1.8);
      colIdx = (colIdx + 1) % COLS.length;
      sfx('whoosh', { vol: .45 });
      void cx; void cy;
    };
    return {
      get tools() {
        return [
          ['Next Colour', () => { colIdx = (colIdx + 1) % COLS.length; sfx('fill', { vol: .5 }); }],
          ['Swirl Push', push],
          ['Fresh Paper', () => { clear(); sfx('page', { vol: .55 }); }],
        ];
      },
      size(a, b) { W = a; H = b; clear(); },
      down(a, b) {
        const [cx, cy] = center();
        held = true; dripping = false;
        x = mx = px = a - cx; y = my = py = b - cy;
        vx = vy = 0;
        sfx('tap', { vol: .4 });
      },
      move(a, b) {
        if (!held) return;
        const [cx, cy] = center();
        px = mx; py = my;
        mx = a - cx; my = b - cy;
        vx = (mx - px) * 18; vy = (my - py) * 18;
        x = mx; y = my;
      },
      up() {
        if (!held) return;
        held = false; dripping = true;
        vx = clamp(vx, -520, 520); vy = clamp(vy, -520, 520);
        if (Math.hypot(vx, vy) < 35) { vx += -y * .9; vy += x * .9; }
        sfx('whoosh', { vol: .4, rate: 1.1 });
      },
      draw(c, _, __, dt) {
        const [cx, cy] = center();
        if (!held) {
          const steps = 6, d = dt / steps;
          for (let s = 0; s < steps; s++) {
            const ox = x, oy = y;
            // Slightly anisotropic spring constants create rich Lissajous curves
            const ax = -x * 3.1 - vx * .055;
            const ay = -y * 3.45 - vy * .055;
            vx += ax * d; vy += ay * d;
            x += vx * d; y += vy * d;
            if (dripping && Math.hypot(vx, vy) > 4) {
              const sp = Math.hypot(vx, vy);
              pc.strokeStyle = COLS[colIdx];
              pc.lineWidth = clamp(7.5 - sp * .012, 1.8, 7.5);
              pc.lineCap = 'round';
              pc.beginPath();
              pc.moveTo(cx + ox, cy + oy);
              pc.lineTo(cx + x, cy + y);
              pc.stroke();
            }
          }
        }
        c.drawImage(paper, 0, 0, W, H);
        // Hanging string & paint bucket
        const bx = cx + x, by = cy + y;
        c.fillStyle = '#00000022';
        c.beginPath(); c.ellipse(bx + 12, by + 18, 22, 11, 0, 0, TAU); c.fill();
        c.strokeStyle = '#6c5a4a99'; c.lineWidth = 2.4;
        c.beginPath(); c.moveTo(cx, -10); c.lineTo(bx, by - 26); c.stroke();
        // Bucket body
        c.save(); c.translate(bx, by - 14);
        c.fillStyle = '#d4dde8';
        c.strokeStyle = '#33405c'; c.lineWidth = 2.5;
        c.beginPath(); c.moveTo(-18, -16); c.lineTo(18, -16); c.lineTo(11, 14); c.lineTo(-11, 14); c.closePath(); c.fill(); c.stroke();
        // Paint inside rim
        c.fillStyle = COLS[colIdx];
        c.beginPath(); c.ellipse(0, -16, 17, 6, 0, 0, TAU); c.fill();
        c.beginPath(); c.arc(0, 16, 4.5, 0, TAU); c.fill();
        c.restore();
      },
    };
  },
};
