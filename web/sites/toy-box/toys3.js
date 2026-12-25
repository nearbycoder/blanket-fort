// Music, rhythm & boing toys: Wind Chimes, Rainstick, Music Box, Rubber Harp, Jack-in-the-Box, Singing Glasses, Thumb Piano.
import { sfx } from '/shared/sounds.js';
import { rnd, pick, clamp, calm, beep } from '/shared/fort.js';
import { shape, sparks } from '/shared/scenery.js';

const TAU = Math.PI * 2;
const svg = (s) => `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
const PENT = [261.6, 293.7, 329.6, 392.0, 440.0, 523.3, 587.3, 659.3, 784.0, 880.0, 1046.5];

// 1. Wind Chimes
export const windChimes = {
  id: 'wind-chimes',
  name: 'Wind Chimes',
  cat: 'music',
  how: 'Swipe across the hanging chimes to make them sway and sing. Try Bamboo, Brass, or Crystal!',
  icon: svg('<path d="M8 9h32" stroke="#8a5024" stroke-width="4" stroke-linecap="round"/><g stroke-linecap="round"><rect x="11" y="13" width="4" height="24" rx="2" fill="#ffd66b"/><rect x="18" y="13" width="4" height="28" rx="2" fill="#ff9d5c"/><rect x="25" y="13" width="4" height="21" rx="2" fill="#7ce0ff"/><rect x="32" y="13" width="4" height="26" rx="2" fill="#ff7ab8"/></g>'),
  make(w, hh) {
    const N = 9;
    const MATS = [
      { name: 'Brass', wave: 'sine', over: 2.75, len: .9, cols: ['#ffe392', '#d49a38', '#9c6818'], bg: ['#1c2856', '#3d5a8a'] },
      { name: 'Bamboo', wave: 'triangle', over: 1.5, len: .42, cols: ['#e4c280', '#b88c48', '#7d5924'], bg: ['#1b4238', '#427f62'] },
      { name: 'Crystal', wave: 'sine', over: 3.0, len: 1.25, cols: ['#e8fbff', '#8ae0ff', '#a89eff'], bg: ['#1a1345', '#4c328a'] },
    ];
    let W = w, H = hh, mat = 0, breeze = true, t = 0, prev = null, rings = [];
    const tubes = Array.from({ length: N }, (_, i) => ({
      a: 0, v: 0, glow: 0, freq: PENT[i + 1], len: 1.05 - i * .065,
    }));
    const bar = () => {
      const span = Math.min(W * .82, 620);
      return { x0: (W - span) / 2, span, topY: Math.max(82, H * .14), maxLen: clamp((H - 250) * .68, 120, 310) };
    };
    const ring = (i, power = 1) => {
      const m = MATS[mat], f = tubes[i].freq;
      const vol = clamp(power * .065, .018, .085);
      beep(f, m.len, { type: m.wave, vol });
      beep(f * m.over, m.len * .45, { type: 'sine', vol: vol * .28 });
      tubes[i].glow = 1;
      const b = bar(), x = b.x0 + ((i + .5) / N) * b.span + Math.sin(tubes[i].a) * b.maxLen * tubes[i].len * .6;
      const y = b.topY + 26 + Math.cos(tubes[i].a) * b.maxLen * tubes[i].len * .6;
      if (!calm) rings.push({ x, y, r: 8, l: .8, col: m.cols[0] });
    };
    const swipe = (x, y, vx) => {
      const b = bar(), step = b.span / N;
      for (let i = 0; i < N; i++) {
        const len = b.maxLen * tubes[i].len;
        const tx = b.x0 + (i + .5) * step + Math.sin(tubes[i].a) * len * .55;
        const ty = b.topY + 26 + len * .55;
        if (Math.abs(x - tx) < Math.max(24, step * .45) && y > b.topY && y < b.topY + len + 45) {
          const kick = clamp(vx * .035, -4.5, 4.5) || (Math.random() < .5 ? 2.2 : -2.2);
          if (Math.abs(tubes[i].v - kick) > .8) {
            tubes[i].v += kick * .75;
            ring(i, clamp(Math.abs(kick) / 3.5, .4, 1.2));
          }
        }
      }
    };
    return {
      get tools() {
        return [
          [`Style: ${MATS[mat].name}`, () => { mat = (mat + 1) % MATS.length; sfx('chime', { vol: .5 }); ring(4, 1); }],
          [breeze ? 'Breeze: On' : 'Breeze: Off', () => { breeze = !breeze; sfx('click-switch'); }],
          ['Play Cascade', () => { for (let i = 0; i < N; i++) setTimeout(() => { tubes[i].v += 2.6; ring(i, .9); }, i * 85); }],
        ];
      },
      size(a, b) { W = a; H = b; },
      down(x, y) { prev = [x, y]; swipe(x, y, 65); },
      move(x, y) { if (!prev) return; swipe(x, y, (x - prev[0]) * 3); prev = [x, y]; },
      up() { prev = null; },
      draw(c, _, __, dt) {
        t += dt;
        const m = MATS[mat], b = bar(), step = b.span / N;
        const bg = c.createLinearGradient(0, 0, 0, H);
        bg.addColorStop(0, m.bg[0]); bg.addColorStop(1, m.bg[1]);
        c.fillStyle = bg; c.fillRect(0, 0, W, H);
        // Gentle firefly-like air motes
        c.fillStyle = '#ffffff22';
        for (let i = 0; i < 22; i++) {
          const mx = (i * 193 + t * 14) % (W + 40) - 20;
          const my = (i * 89) % (H - 120) + Math.sin(t + i) * 14;
          c.beginPath(); c.arc(mx, my, 2.5, 0, TAU); c.fill();
        }
        // Gentle ambient breeze
        const wind = breeze ? (Math.sin(t * .7) + Math.sin(t * 1.9) * .5) * .65 : 0;
        for (let i = 0; i < N; i++) {
          const ch = tubes[i];
          ch.v += (-ch.a * (14 / ch.len) + wind * (1 + .25 * Math.sin(t * 2 + i))) * dt;
          ch.v *= Math.exp(-dt * .95);
          ch.a = clamp(ch.a + ch.v * dt, -.58, .58);
          ch.glow = Math.max(0, ch.glow - dt * 1.8);
        }
        // Neighbor clinks when swaying tubes bump
        for (let i = 0; i < N - 1; i++) {
          const ax = (i + .5) * step + Math.sin(tubes[i].a) * b.maxLen * tubes[i].len * .7;
          const bx = (i + 1.5) * step + Math.sin(tubes[i + 1].a) * b.maxLen * tubes[i + 1].len * .7;
          if (bx - ax < 18) {
            const rel = tubes[i].v - tubes[i + 1].v;
            if (rel > .25) {
              const tmp = tubes[i].v; tubes[i].v = tubes[i + 1].v * .85; tubes[i + 1].v = tmp * .85;
              if (rel > .55) { ring(i, clamp(rel * .35, .25, .9)); ring(i + 1, clamp(rel * .3, .2, .8)); }
            }
          }
        }
        // Wooden top bar & hanging cords
        c.strokeStyle = '#d4b488'; c.lineWidth = 3;
        c.beginPath(); c.moveTo(W / 2, 0); c.lineTo(b.x0 + 36, b.topY); c.moveTo(W / 2, 0); c.lineTo(b.x0 + b.span - 36, b.topY); c.stroke();
        c.fillStyle = '#7e4820';
        c.beginPath(); c.roundRect(b.x0 - 16, b.topY - 9, b.span + 32, 18, 9); c.fill();
        c.fillStyle = '#ffffff25'; c.fillRect(b.x0 - 8, b.topY - 6, b.span + 16, 4);

        const tw = clamp(step * .36, 12, 24);
        for (let i = 0; i < N; i++) {
          const ch = tubes[i], ax = b.x0 + (i + .5) * step, len = b.maxLen * ch.len;
          c.save(); c.translate(ax, b.topY + 6); c.rotate(ch.a);
          c.strokeStyle = '#e8d8c0aa'; c.lineWidth = 2;
          c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 26); c.stroke();
          // Tube glow
          if (ch.glow > .04) {
            c.fillStyle = `rgba(255,244,180,${ch.glow * .35})`;
            c.beginPath(); c.roundRect(-tw * .85, 22, tw * 1.7, len + 8, tw); c.fill();
          }
          const tg = c.createLinearGradient(-tw / 2, 0, tw / 2, 0);
          tg.addColorStop(0, m.cols[2]); tg.addColorStop(.35, m.cols[0]); tg.addColorStop(.7, m.cols[1]); tg.addColorStop(1, m.cols[2]);
          c.fillStyle = tg;
          c.beginPath(); c.roundRect(-tw / 2, 26, tw, len, tw * .4); c.fill();
          if (mat === 1) { // Bamboo nodes
            c.strokeStyle = '#62421888'; c.lineWidth = 2;
            for (let y = 66; y < 26 + len - 20; y += 48) { c.beginPath(); c.moveTo(-tw / 2, y); c.lineTo(tw / 2, y); c.stroke(); }
          }
          // Hanging wooden wind catcher bead below
          c.strokeStyle = '#e8d8c088'; c.lineWidth = 1.5;
          c.beginPath(); c.moveTo(0, 26 + len); c.lineTo(0, 26 + len + 26); c.stroke();
          c.fillStyle = m.cols[0]; c.beginPath(); c.arc(0, 26 + len + 28, 5, 0, TAU); c.fill();
          c.restore();
        }
        // Sound rings
        rings = rings.filter((r) => (r.l -= dt) > 0);
        for (const r of rings) {
          r.r += dt * 75;
          c.strokeStyle = r.col; c.globalAlpha = clamp(r.l, 0, 1) * .65; c.lineWidth = 2.5;
          c.beginPath(); c.arc(r.x, r.y, r.r, 0, TAU); c.stroke();
        }
        c.globalAlpha = 1;
      },
    };
  },
};

// 2. Rainstick
export const rainstick = {
  id: 'rainstick',
  name: 'Rainstick',
  cat: 'music',
  how: 'Drag around the tube to tilt and flip it upside down. Listen to the beads patter like rain!',
  icon: svg('<g transform="rotate(-35 24 24)"><rect x="16" y="4" width="16" height="40" rx="8" fill="#c97b3c" stroke="#6a3a18" stroke-width="2"/><path d="M16 14h16M16 24h16M16 34h16" stroke="#ffd66b" stroke-width="2.5"/><circle cx="22" cy="19" r="2" fill="#3f9fdc"/><circle cx="27" cy="29" r="2" fill="#ff5fa8"/><circle cx="21" cy="37" r="2" fill="#46d48a"/></g>'),
  make(w, hh) {
    let W = w, H = hh, ang = -Math.PI * .38, targetAng = ang, held = false, startDiff = 0, lastSound = 0, t = 0;
    const COLS = ['#ff5fa8', '#ffd66b', '#46d48a', '#3fb6ff', '#ff9442', '#fff2c2'];
    const tube = () => {
      const len = clamp(Math.min(W * .78, (H - 180) * .88), 240, 440);
      const rad = clamp(len * .105, 28, 44);
      return { cx: W / 2, cy: (H - 105) / 2 + 12, halfL: len / 2, rad };
    };
    const N = calm ? 70 : 145;
    const pegs = Array.from({ length: 22 }, (_, i) => ({
      u: -0.86 + (i / 21) * 1.72,
      v: (i % 2 ? 1 : -1) * rnd(.2, .68),
      r: 4.5,
    }));
    const beads = Array.from({ length: N }, (_, i) => ({
      u: rnd(-.92, -.35), v: rnd(-.75, .75), vu: 0, vv: 0, r: rnd(3.2, 5.4), c: COLS[i % COLS.length],
    }));
    const flip = () => { targetAng += Math.PI; sfx('whoosh', { vol: .35, rate: .9 }); };
    return {
      get tools() {
        return [
          ['Flip Over', flip],
          ['Shake Gently', () => { for (const b of beads) { b.vu += rnd(-1.4, 1.4); b.vv += rnd(-2.2, 2.2); } sfx('shuffle', { vol: .4 }); }],
        ];
      },
      size(a, b) { W = a; H = b; },
      down(x, y) {
        const tb = tube();
        held = true;
        startDiff = ang - Math.atan2(y - tb.cy, x - tb.cx);
      },
      move(x, y) {
        if (!held) return;
        const tb = tube();
        targetAng = Math.atan2(y - tb.cy, x - tb.cx) + startDiff;
      },
      up() { held = false; },
      draw(c, _, __, dt) {
        t += dt;
        ang += (targetAng - ang) * Math.min(1, dt * 8);
        const tb = tube();
        const g = c.createRadialGradient(tb.cx, tb.cy, 30, tb.cx, tb.cy, Math.max(W, H) * .75);
        g.addColorStop(0, '#3a5850'); g.addColorStop(1, '#142628');
        c.fillStyle = g; c.fillRect(0, 0, W, H);

        // Gravity projected into tube local coords (u along length, v across width)
        const gu = Math.sin(ang) * 3.1; // Wait: tube axis is along local X (cos, sin) -> screen Y is +sin(ang)*u + cos(ang)*v
        const gv = Math.cos(ang) * 10.5;
        let clinks = 0;
        for (const b of beads) {
          b.vu += gu * dt;
          b.vv += gv * dt;
          b.vu *= Math.exp(-dt * 1.1);
          b.vv *= Math.exp(-dt * 1.6);
          b.u += b.vu * dt;
          b.v += b.vv * dt;
          if (b.u < -.95) { b.u = -.95; b.vu = Math.abs(b.vu) * .25; }
          if (b.u > .95) { b.u = .95; b.vu = -Math.abs(b.vu) * .25; }
          if (b.v < -.82) { b.v = -.82; b.vv = Math.abs(b.vv) * .3; }
          if (b.v > .82) { b.v = .82; b.vv = -Math.abs(b.vv) * .3; }
          for (const p of pegs) {
            const du = (b.u - p.u) * tb.halfL, dv = (b.v - p.v) * tb.rad;
            const d = Math.hypot(du, dv) || 1, min = b.r + p.r;
            if (d < min) {
              const nu = du / d, nv = dv / d;
              b.u = p.u + (nu * min) / tb.halfL;
              b.v = p.v + (nv * min) / tb.rad;
              const sp = Math.hypot(b.vu * tb.halfL, b.vv * tb.rad);
              b.vu = nu * .28 + rnd(-.12, .12);
              b.vv = nv * 1.3 + rnd(-.8, .8);
              if (sp > 65) clinks++;
            }
          }
        }
        if (clinks > 0 && t - lastSound > .055) {
          lastSound = t;
          const v = clamp(clinks / 10, .08, .5);
          sfx(clinks > 4 ? 'tick' : 'felt-step', { vol: v, rate: rnd(1.1, 1.8) });
          beep(rnd(650, 1450), .028, { type: 'triangle', vol: v * .07 });
        }

        // Draw tube
        c.save();
        c.translate(tb.cx, tb.cy);
        c.rotate(ang);
        // Drop shadow
        c.fillStyle = '#0005';
        c.beginPath(); c.roundRect(-tb.halfL - 10, -tb.rad + 14, tb.halfL * 2 + 20, tb.rad * 2, tb.rad); c.fill();
        // Outer carved rim
        const wood = c.createLinearGradient(0, -tb.rad - 8, 0, tb.rad + 8);
        wood.addColorStop(0, '#e39a54'); wood.addColorStop(.5, '#a85a26'); wood.addColorStop(1, '#5e2e10');
        c.fillStyle = wood;
        c.beginPath(); c.roundRect(-tb.halfL - 12, -tb.rad - 8, tb.halfL * 2 + 24, tb.rad * 2 + 16, tb.rad + 8); c.fill();
        // Clear viewing window inside
        c.save();
        c.beginPath(); c.roundRect(-tb.halfL, -tb.rad, tb.halfL * 2, tb.rad * 2, tb.rad * .75); c.clip();
        c.fillStyle = '#2b1a14'; c.fillRect(-tb.halfL, -tb.rad, tb.halfL * 2, tb.rad * 2);
        // Painted tribal bands inside backing
        for (let i = -3; i <= 3; i++) {
          c.fillStyle = i % 2 ? '#ffd66b22' : '#ff6b9822';
          c.fillRect(i * tb.halfL * .28 - 14, -tb.rad, 28, tb.rad * 2);
        }
        // Beads
        for (const b of beads) {
          const bx = b.u * tb.halfL, by = b.v * tb.rad;
          c.fillStyle = b.c;
          c.beginPath(); c.arc(bx, by, b.r, 0, TAU); c.fill();
          c.fillStyle = '#ffffff88';
          c.beginPath(); c.arc(bx - b.r * .3, by - b.r * .3, b.r * .32, 0, TAU); c.fill();
        }
        // Cactus pegs
        for (const p of pegs) {
          c.fillStyle = '#f2d08a';
          c.strokeStyle = '#6a3a18'; c.lineWidth = 1.6;
          c.beginPath(); c.arc(p.u * tb.halfL, p.v * tb.rad, p.r, 0, TAU); c.fill(); c.stroke();
        }
        // Glass specular streak
        c.fillStyle = '#ffffff26';
        c.fillRect(-tb.halfL, -tb.rad + 5, tb.halfL * 2, tb.rad * .45);
        c.restore();
        // End caps with painted dots
        for (const side of [-1, 1]) {
          c.fillStyle = '#d9483b';
          c.beginPath(); c.roundRect(side * tb.halfL - 10, -tb.rad - 6, 20, tb.rad * 2 + 12, 8); c.fill();
          c.fillStyle = '#ffd66b';
          c.beginPath(); c.arc(side * tb.halfL, 0, 5, 0, TAU); c.fill();
        }
        c.restore();
      },
    };
  },
};

// 3. Music Box Crank
export const musicBox = {
  id: 'music-box',
  name: 'Music Box',
  cat: 'music',
  how: 'Spin the golden crank in circles to play a lullaby! Tap the brass roller to add your own pins.',
  icon: svg('<rect x="6" y="14" width="28" height="24" rx="5" fill="#b86b32" stroke="#6a3614" stroke-width="2"/><rect x="11" y="18" width="18" height="10" rx="3" fill="#ffd66b"/><path d="M34 25h6v-8h4" stroke="#ffd66b" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="44" cy="17" r="3" fill="#ff5fa8"/>'),
  make(w, hh) {
    const TINES = 10;
    const STEPS = 16;
    const SONGS = [
      { name: 'Twinkle', pins: [[0,0],[2,0],[4,4],[6,4],[8,5],[10,5],[12,4],[1,7],[5,7],[9,7],[13,2]] },
      { name: 'Lullaby', pins: [[0,2],[1,4],[3,4],[5,2],[6,4],[8,5],[10,7],[11,6],[13,4],[14,2],[15,0]] },
      { name: 'Starlight', pins: [[0,0],[1,2],[2,4],[3,7],[4,9],[5,7],[6,4],[7,2],[8,1],[9,3],[10,5],[11,8],[12,7],[13,5],[14,3],[15,2]] },
    ];
    let W = w, H = hh, songIdx = 0, auto = true, phase = 0, prevStep = -1, crankHeld = false, lastAng = 0, crankAng = 0, sparkles = [];
    const grid = Array.from({ length: STEPS }, () => Array(TINES).fill(false));
    const vib = new Float32Array(TINES);
    const loadSong = (idx) => {
      songIdx = idx % SONGS.length;
      for (let s = 0; s < STEPS; s++) grid[s].fill(false);
      for (const [s, n] of SONGS[songIdx].pins) grid[s % STEPS][n % TINES] = true;
    };
    loadSong(0);
    const layout = () => {
      const bw = Math.min(W * .78, 520), bh = Math.min(H - 210, 340);
      const bx = (W - bw) / 2, by = Math.max(76, (H - 110 - bh) / 2);
      const cyl = { x: bx + bw * .12, y: by + bh * .18, w: bw * .64, h: bh * .34 };
      const crank = { x: bx + bw * .88, y: by + bh * .48, r: clamp(bh * .19, 32, 56) };
      return { bx, by, bw, bh, cyl, crank };
    };
    const pluck = (ti) => {
      vib[ti] = 1;
      const f = PENT[ti];
      beep(f * 2, .75, { type: 'sine', vol: .055 });
      beep(f * 4, .22, { type: 'sine', vol: .015 });
      const L = layout();
      const tx = L.cyl.x + ((ti + .5) / TINES) * L.cyl.w;
      const ty = L.cyl.y + L.cyl.h + 14;
      if (!calm) sparkles.push({ x: tx, y: ty, vy: rnd(-50, -90), l: .9, c: '#ffe88a' });
    };
    const advance = (delta) => {
      phase = (phase + delta + STEPS * 100) % STEPS;
      const step = Math.floor(phase);
      if (step !== prevStep) {
        prevStep = step;
        for (let ti = 0; ti < TINES; ti++) if (grid[step][ti]) pluck(ti);
      }
    };
    return {
      get tools() {
        return [
          [auto ? 'Auto-Spin: On' : 'Auto-Spin: Off', () => { auto = !auto; sfx('click-switch'); }],
          [`Tune: ${SONGS[songIdx].name}`, () => { loadSong(songIdx + 1); sfx('magic', { vol: .45 }); }],
          ['Clear Pins', () => { for (let s = 0; s < STEPS; s++) grid[s].fill(false); sfx('undo', { vol: .4 }); }],
        ];
      },
      size(a, b) { W = a; H = b; },
      down(x, y) {
        const L = layout();
        if (Math.hypot(x - L.crank.x, y - L.crank.y) < L.crank.r * 1.65) {
          crankHeld = true; auto = false;
          lastAng = Math.atan2(y - L.crank.y, x - L.crank.x);
          sfx('tap', { vol: .4 });
          return;
        }
        // Toggle pin on cylinder
        if (x >= L.cyl.x && x <= L.cyl.x + L.cyl.w && y >= L.cyl.y && y <= L.cyl.y + L.cyl.h) {
          const ti = clamp(Math.floor(((x - L.cyl.x) / L.cyl.w) * TINES), 0, TINES - 1);
          const relY = (y - L.cyl.y) / L.cyl.h;
          const st = (Math.floor(phase + (relY - .5) * 6) + STEPS * 10) % STEPS;
          grid[st][ti] = !grid[st][ti];
          if (grid[st][ti]) pluck(ti); else sfx('tick', { vol: .4 });
        }
      },
      move(x, y) {
        if (!crankHeld) return;
        const L = layout();
        const a = Math.atan2(y - L.crank.y, x - L.crank.x);
        const da = Math.atan2(Math.sin(a - lastAng), Math.cos(a - lastAng));
        lastAng = a;
        crankAng += da;
        if (Math.abs(da) > .001) advance(Math.abs(da) * 1.25);
      },
      up() { crankHeld = false; },
      draw(c, _, __, dt) {
        if (auto && !crankHeld) {
          const spd = calm ? 1.4 : 2.6;
          crankAng += dt * spd * .9;
          advance(dt * spd);
        }
        const L = layout();
        const bg = c.createRadialGradient(W / 2, H * .45, 30, W / 2, H * .5, Math.max(W, H) * .75);
        bg.addColorStop(0, '#3e2359'); bg.addColorStop(1, '#120b24');
        c.fillStyle = bg; c.fillRect(0, 0, W, H);

        // Wooden music box case
        c.fillStyle = '#0005';
        c.beginPath(); c.roundRect(L.bx + 8, L.by + 12, L.bw, L.bh, 22); c.fill();
        const wood = c.createLinearGradient(L.bx, L.by, L.bx, L.by + L.bh);
        wood.addColorStop(0, '#c87e42'); wood.addColorStop(.5, '#965124'); wood.addColorStop(1, '#633114');
        c.fillStyle = wood;
        c.beginPath(); c.roundRect(L.bx, L.by, L.bw, L.bh, 22); c.fill();
        c.strokeStyle = '#ffd66b66'; c.lineWidth = 3; c.stroke();

        // Dark velvet interior tray
        c.fillStyle = '#241438';
        c.beginPath(); c.roundRect(L.bx + 18, L.by + 18, L.bw * .74, L.bh - 36, 14); c.fill();

        // Brass spinning cylinder
        const cg = c.createLinearGradient(0, L.cyl.y, 0, L.cyl.y + L.cyl.h);
        cg.addColorStop(0, '#8a621c'); cg.addColorStop(.32, '#ffe896'); cg.addColorStop(.55, '#e0a93a'); cg.addColorStop(1, '#6e4a12');
        c.fillStyle = cg;
        c.beginPath(); c.roundRect(L.cyl.x, L.cyl.y, L.cyl.w, L.cyl.h, 10); c.fill();

        // Draw visible cylinder pins rotating around
        for (let s = 0; s < STEPS; s++) {
          let diff = ((s - phase) % STEPS + STEPS) % STEPS;
          if (diff > STEPS / 2) diff -= STEPS;
          if (Math.abs(diff) > 3.5) continue;
          const u = .5 + (diff / 7);
          const py = L.cyl.y + u * L.cyl.h;
          const scale = Math.cos((u - .5) * Math.PI);
          for (let ti = 0; ti < TINES; ti++) {
            const px = L.cyl.x + ((ti + .5) / TINES) * L.cyl.w;
            if (grid[s][ti]) {
              c.fillStyle = '#fff9d6';
              c.beginPath(); c.ellipse(px, py, 4.5, Math.max(1.5, 4.5 * scale), 0, 0, TAU); c.fill();
              c.strokeStyle = '#6a4210'; c.lineWidth = 1.2; c.stroke();
            } else if (scale > .4) {
              c.fillStyle = '#5a3a1044';
              c.beginPath(); c.arc(px, py, 2, 0, TAU); c.fill();
            }
          }
        }
        // Steel comb tines
        const combY = L.cyl.y + L.cyl.h + 8;
        const combH = L.by + L.bh - 32 - combY;
        c.fillStyle = '#9aa8bd';
        c.beginPath(); c.roundRect(L.cyl.x - 4, combY + combH * .58, L.cyl.w + 8, combH * .42, 6); c.fill();
        for (let ti = 0; ti < TINES; ti++) {
          vib[ti] = Math.max(0, vib[ti] - dt * 3.5);
          const tx = L.cyl.x + ((ti + .5) / TINES) * L.cyl.w;
          const tw = (L.cyl.w / TINES) * .68;
          const shake = Math.sin(vib[ti] * 55) * vib[ti] * 3.5;
          const tLen = combH * (.72 - ti * .022);
          c.fillStyle = vib[ti] > .1 ? '#fff4b0' : '#dce6f5';
          c.beginPath();
          c.roundRect(tx - tw / 2 + shake, combY + (combH * .72 - tLen), tw, tLen, 3);
          c.fill();
        }

        // Brass Hand Crank
        const { x: kx, y: ky, r: kr } = L.crank;
        c.fillStyle = '#4a2610';
        c.beginPath(); c.arc(kx, ky, kr + 12, 0, TAU); c.fill();
        c.strokeStyle = '#ffd66b55'; c.lineWidth = 2; c.setLineDash([5, 6]);
        c.beginPath(); c.arc(kx, ky, kr, 0, TAU); c.stroke(); c.setLineDash([]);
        const hx = kx + Math.cos(crankAng) * kr, hy = ky + Math.sin(crankAng) * kr;
        c.strokeStyle = '#ffd66b'; c.lineWidth = 9; c.lineCap = 'round';
        c.beginPath(); c.moveTo(kx, ky); c.lineTo(hx, hy); c.stroke();
        c.fillStyle = '#c98a26'; c.beginPath(); c.arc(kx, ky, 10, 0, TAU); c.fill();
        c.fillStyle = crankHeld ? '#ff5fa8' : '#e84855';
        c.beginPath(); c.arc(hx, hy, 14, 0, TAU); c.fill();
        c.fillStyle = '#ffffff88'; c.beginPath(); c.arc(hx - 4, hy - 4, 4, 0, TAU); c.fill();

        // Twinkle notes
        sparkles = sparkles.filter((s) => (s.l -= dt) > 0);
        for (const s of sparkles) {
          s.y += s.vy * dt;
          c.save(); c.translate(s.x, s.y); c.globalAlpha = clamp(s.l, 0, 1);
          c.fillStyle = s.c; shape(c, 'note', 9); c.restore();
        }
        c.globalAlpha = 1;
      },
    };
  },
};

// 4. Rubber Band Geoboard Harp
export const rubberHarp = {
  id: 'rubber-harp',
  name: 'Rubber Harp',
  cat: 'music',
  how: 'Drag from peg to peg to stretch elastic bands. Swipe across any band to pluck it!',
  icon: svg('<rect x="6" y="6" width="36" height="36" rx="8" fill="#d99a5b" stroke="#8a5220" stroke-width="2.5"/><path d="M14 14L34 14L24 34Z" fill="none" stroke="#ff5fa8" stroke-width="3.2" stroke-linejoin="round"/><path d="M14 26L34 22" stroke="#3f9fdc" stroke-width="3.2" stroke-linecap="round"/><g fill="#fff"><circle cx="14" cy="14" r="2.8"/><circle cx="34" cy="14" r="2.8"/><circle cx="24" cy="34" r="2.8"/><circle cx="14" cy="26" r="2.8"/><circle cx="34" cy="22" r="2.8"/></g>'),
  make(w, hh) {
    const COLS = ['#ff5fa8', '#ffd66b', '#44d68c', '#3fb6ff', '#ff8c42', '#a878ff'];
    let W = w, H = hh, pegs = [], bands = [], startPeg = null, mx = 0, my = 0, prev = null, colIdx = 0, preset = 0;
    const lay = () => {
      pegs = [];
      const size = Math.min(W - 44, H - 190, 480);
      const n = 5, x0 = (W - size) / 2 + size * .08, y0 = Math.max(76, (H - 110 - size) / 2) + size * .08;
      const step = (size * .84) / (n - 1);
      for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) pegs.push({ i: r * n + c, x: x0 + c * step, y: y0 + r * step });
    };
    const addBand = (a, b, c = COLS[colIdx++ % COLS.length]) => {
      if (a === b) return;
      if (bands.some((q) => (q.a === a && q.b === b) || (q.a === b && q.b === a))) return;
      bands.push({ a, b, c, amp: 0, vel: 0, phase: 0 });
    };
    const loadPreset = (k) => {
      bands = [];
      const sets = [
        [[0, 4], [5, 9], [10, 14], [15, 19], [20, 24], [2, 22]],
        [[2, 10], [10, 22], [22, 14], [14, 2], [6, 18], [8, 16]],
        [[0, 20], [1, 21], [2, 22], [3, 23], [4, 24], [6, 8], [16, 18]],
      ];
      sets[k % sets.length].forEach(([a, b]) => addBand(a, b));
    };
    lay();
    loadPreset(0);
    const pluck = (band, force = 18) => {
      const p1 = pegs[band.a], p2 = pegs[band.b];
      const len = Math.hypot(p2.x - p1.x, p2.y - p1.y);
      const norm = clamp(1 - (len - 50) / 380, 0, 1);
      const freq = 220 * (2 ** (norm * 1.65));
      band.amp = clamp(force, -26, 26);
      band.vel = 0;
      beep(freq, .55, { type: 'triangle', vol: .085 });
      beep(freq * 2, .2, { type: 'sine', vol: .02 });
    };
    const segCross = (x1, y1, x2, y2, x3, y3, x4, y4) => {
      const d = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
      if (Math.abs(d) < 1e-4) return false;
      const t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / d;
      const u = -((x1 - x2) * (y1 - y3) - (y1 - y2) * (x1 - x3)) / d;
      return t >= 0 && t <= 1 && u >= 0 && u <= 1;
    };
    return {
      get tools() {
        return [
          ['Strum All', () => { bands.forEach((b, i) => setTimeout(() => pluck(b, 20), i * 75)); }],
          ['Next Pattern', () => { loadPreset(++preset); sfx('magic', { vol: .45 }); }],
          ['Clear Board', () => { bands = []; sfx('undo', { vol: .45 }); }],
        ];
      },
      size(a, b) { W = a; H = b; lay(); },
      down(x, y) {
        mx = x; my = y; prev = [x, y];
        const p = pegs.find((q) => Math.hypot(q.x - x, q.y - y) < 24);
        if (p) { startPeg = p; sfx('tap', { vol: .45 }); }
      },
      move(x, y) {
        mx = x; my = y;
        if (!startPeg && prev) {
          for (const b of bands) {
            const p1 = pegs[b.a], p2 = pegs[b.b];
            if (segCross(prev[0], prev[1], x, y, p1.x, p1.y, p2.x, p2.y)) {
              pluck(b, clamp(Math.hypot(x - prev[0], y - prev[1]) * .8 + 10, 12, 24));
            }
          }
        }
        prev = [x, y];
      },
      up(x, y) {
        if (startPeg) {
          const p = pegs.find((q) => q !== startPeg && Math.hypot(q.x - x, q.y - y) < 30);
          if (p) {
            addBand(startPeg.i, p.i);
            const added = bands.at(-1);
            if (added) pluck(added, 18);
          }
          startPeg = null;
        }
        prev = null;
      },
      draw(c, _, __, dt) {
        const bg = c.createLinearGradient(0, 0, 0, H);
        bg.addColorStop(0, '#2a1f4c'); bg.addColorStop(1, '#14102b');
        c.fillStyle = bg; c.fillRect(0, 0, W, H);
        // Wooden geoboard plate
        const size = Math.min(W - 36, H - 180, 500);
        const bx = (W - size) / 2, by = Math.max(72, (H - 110 - size) / 2);
        c.fillStyle = '#0005';
        c.beginPath(); c.roundRect(bx + 6, by + 10, size, size, 28); c.fill();
        const wood = c.createLinearGradient(bx, by, bx + size, by + size);
        wood.addColorStop(0, '#efc58e'); wood.addColorStop(1, '#c98e4e');
        c.fillStyle = wood;
        c.beginPath(); c.roundRect(bx, by, size, size, 28); c.fill();
        c.strokeStyle = '#8a5220'; c.lineWidth = 4; c.stroke();

        // Rubber bands
        for (const b of bands) {
          b.vel += (-b.amp * 460 - b.vel * 7.5) * dt;
          b.amp += b.vel * dt;
          const p1 = pegs[b.a], p2 = pegs[b.b];
          const dx = p2.x - p1.x, dy = p2.y - p1.y, len = Math.hypot(dx, dy) || 1;
          const nx = -dy / len, ny = dx / len;
          const cx = (p1.x + p2.x) / 2 + nx * b.amp;
          const cy = (p1.y + p2.y) / 2 + ny * b.amp;
          c.strokeStyle = '#0003'; c.lineWidth = 7; c.lineCap = 'round';
          c.beginPath(); c.moveTo(p1.x, p1.y + 4); c.quadraticCurveTo(cx, cy + 4, p2.x, p2.y + 4); c.stroke();
          c.strokeStyle = b.c; c.lineWidth = 6.5;
          c.beginPath(); c.moveTo(p1.x, p1.y); c.quadraticCurveTo(cx, cy, p2.x, p2.y); c.stroke();
          c.strokeStyle = '#ffffff70'; c.lineWidth = 2;
          c.beginPath(); c.moveTo(p1.x, p1.y); c.quadraticCurveTo(cx, cy, p2.x, p2.y); c.stroke();
        }
        // Currently stretched band
        if (startPeg) {
          c.strokeStyle = COLS[colIdx % COLS.length];
          c.lineWidth = 6; c.lineCap = 'round';
          c.beginPath(); c.moveTo(startPeg.x, startPeg.y); c.lineTo(mx, my); c.stroke();
        }
        // Wooden pegs
        for (const p of pegs) {
          c.fillStyle = '#0004'; c.beginPath(); c.arc(p.x + 2, p.y + 4, 10, 0, TAU); c.fill();
          c.fillStyle = startPeg === p ? '#ffd66b' : '#fff7e8';
          c.strokeStyle = '#7a481e'; c.lineWidth = 2.5;
          c.beginPath(); c.arc(p.x, p.y, 9.5, 0, TAU); c.fill(); c.stroke();
          c.fillStyle = '#d9a468'; c.beginPath(); c.arc(p.x, p.y, 3.5, 0, TAU); c.fill();
        }
      },
    };
  },
};

// 5. Jack-in-the-Box
export const jackInBox = {
  id: 'jack-in-box',
  name: 'Jack-in-the-Box',
  cat: 'music',
  how: 'Turn the crank (or tap fast!) to build suspense — then BOING! Tap the puppet to bounce it.',
  icon: svg('<rect x="11" y="24" width="26" height="19" rx="4" fill="#dc3f38"/><path d="M11 33h26M24 24v19" stroke="#ffd66b" stroke-width="3"/><path d="M24 24q-4-4 0-7t0-6" stroke="#c8d4e8" stroke-width="2.5" fill="none"/><circle cx="24" cy="10" r="6.5" fill="#ffd66b"/><circle cx="21.5" cy="9" r="1.4" fill="#1d2350"/><circle cx="26.5" cy="9" r="1.4" fill="#1d2350"/><path d="M21 12.5q3 2.5 6 0" stroke="#1d2350" stroke-width="1.5" fill="none"/>'),
  make(w, hh) {
    const MELODY = [262, 294, 330, 349, 392, 330, 262, 294, 330, 349, 392, 523];
    const PUPPETS = [
      { name: 'Clown Bunny', col: '#ff9ad0', ear: 'bunny', voice: 'giggle' },
      { name: 'Frog Prince', col: '#6bd868', ear: 'frog', voice: 'frog' },
      { name: 'Goofy Dragon', col: '#5ec8ff', ear: 'horn', voice: 'boing' },
      { name: 'Party Owl', col: '#ffb84d', ear: 'owl', voice: 'owl' },
      { name: 'Bouncy Duck', col: '#ffe252', ear: 'duck', voice: 'duck' },
      { name: 'Silly Robot', col: '#b494ff', ear: 'ant', voice: 'squeak' },
    ];
    let W = w, H = hh, crank = 0, prog = 0, popped = false, pupIdx = 0, springY = 0, springVy = 0, sway = 0, swayV = 0, lid = 0, held = false, lastAng = 0, noteIdx = 0, fx = sparks(), t = 0;
    const box = () => {
      const s = clamp(Math.min(W * .38, (H - 220) * .36), 110, 175);
      return { cx: W / 2, by: H - 140 - s * .55, s };
    };
    const popOut = () => {
      popped = true; lid = 1; springY = 0; springVy = 1150; swayV = rnd(-8, 8);
      const B = box(), P = PUPPETS[pupIdx];
      sfx('boing', { vol: .8 });
      sfx(P.voice, { vol: .7, at: .08 });
      fx.burst(B.cx, B.by - B.s * .6, { n: 28, speed: 320, shapes: ['star', 'heart', 'dot'] });
      fx.words(B.cx, B.by - B.s * 1.45, 'BOING!', '#ffd66b', 22);
    };
    const tuckIn = () => {
      popped = false; prog = 0; noteIdx = 0; pupIdx = (pupIdx + 1) % PUPPETS.length;
      sfx('close', { vol: .6 });
    };
    const windStep = (amt) => {
      if (popped) return;
      crank += amt;
      prog = Math.min(1, prog + Math.abs(amt) / 14);
      const wantNote = Math.floor(prog * MELODY.length);
      if (wantNote > noteIdx && noteIdx < MELODY.length) {
        beep(MELODY[noteIdx], .22, { type: 'triangle', vol: .09 });
        noteIdx++;
      }
      if (prog >= 1) popOut();
    };
    return {
      get tools() {
        return [
          [popped ? 'Tuck Back In' : 'Wind Up!', () => { if (popped) tuckIn(); else windStep(3.6); }],
          ['Next Puppet', () => { pupIdx = (pupIdx + 1) % PUPPETS.length; if (popped) { springVy = 650; swayV = 7; sfx('boing', { vol: .6 }); } else sfx('click-switch'); }],
        ];
      },
      size(a, b) { W = a; H = b; },
      down(x, y) {
        const B = box();
        if (popped) {
          if (y < B.by - B.s * .4) {
            springVy = -420; swayV += (x < B.cx ? 11 : -11);
            sfx('boing', { vol: .65, rate: rnd(.9, 1.3) });
          } else tuckIn();
          return;
        }
        held = true;
        lastAng = Math.atan2(y - B.by, x - (B.cx + B.s * .7));
        windStep(1.3);
      },
      move(x, y) {
        if (!held || popped) return;
        const B = box();
        const a = Math.atan2(y - B.by, x - (B.cx + B.s * .7));
        const da = Math.atan2(Math.sin(a - lastAng), Math.cos(a - lastAng));
        lastAng = a;
        if (Math.abs(da) > .01) windStep(Math.abs(da) * 1.45);
      },
      up() { held = false; },
      draw(c, _, __, dt) {
        t += dt;
        const B = box();
        const bg = c.createRadialGradient(B.cx, B.by - 40, 20, B.cx, B.by, Math.max(W, H) * .75);
        bg.addColorStop(0, '#44267a'); bg.addColorStop(1, '#140c30');
        c.fillStyle = bg; c.fillRect(0, 0, W, H);
        // Floor
        c.fillStyle = '#261442'; c.fillRect(0, B.by + B.s * .5, W, H);

        // Physics for popped puppet
        const targetH = B.s * 1.15;
        if (popped) {
          springVy += ((targetH - springY) * 120 - springVy * 5.2) * dt;
          springY += springVy * dt;
          swayV += (-sway * 58 - swayV * 3.4) * dt;
          sway += swayV * dt;
          lid += (1 - lid) * Math.min(1, dt * 14);
        } else {
          lid += (0 - lid) * Math.min(1, dt * 10);
        }

        // Suspense jiggle when close to popping
        const jx = !popped && prog > .45 ? Math.sin(t * 45) * (prog - .45) * 9 * (calm ? .3 : 1) : 0;
        const jy = !popped && prog > .55 ? Math.abs(Math.sin(t * 32)) * (prog - .55) * 8 * (calm ? .3 : 1) : 0;

        c.save();
        c.translate(B.cx + jx, B.by - jy);

        // Spring & Puppet behind front edge of box
        if (popped) {
          const px = Math.sin(sway) * springY * .45, py = -B.s * .5 - springY;
          // Coil spring
          c.strokeStyle = '#dce6f5'; c.lineWidth = 5; c.lineCap = 'round';
          c.beginPath();
          for (let i = 0; i <= 14; i++) {
            const u = i / 14;
            const sx = px * u + Math.sin(u * Math.PI * 10) * 16;
            const sy = -B.s * .45 - u * springY;
            if (i === 0) c.moveTo(sx, sy); else c.lineTo(sx, sy);
          }
          c.stroke();

          // Puppet head
          const P = PUPPETS[pupIdx], hr = B.s * .38;
          c.save(); c.translate(px, py); c.rotate(sway * .55);
          // Collar ruffle
          c.fillStyle = '#ffd66b';
          for (let i = -2; i <= 2; i++) { c.beginPath(); c.arc(i * hr * .38, hr * .78, hr * .28, 0, TAU); c.fill(); }
          // Ears/crest
          c.fillStyle = P.col;
          if (P.ear === 'bunny') {
            c.beginPath(); c.ellipse(-hr * .45, -hr * 1.15, hr * .25, hr * .65, -.15, 0, TAU); c.fill();
            c.beginPath(); c.ellipse(hr * .45, -hr * 1.15, hr * .25, hr * .65, .15, 0, TAU); c.fill();
          } else if (P.ear === 'frog') {
            c.beginPath(); c.arc(-hr * .55, -hr * .75, hr * .35, 0, TAU); c.arc(hr * .55, -hr * .75, hr * .35, 0, TAU); c.fill();
          } else if (P.ear === 'horn') {
            c.fillStyle = '#ffd66b';
            c.beginPath(); c.moveTo(-hr * .6, -hr * .7); c.lineTo(-hr * .9, -hr * 1.3); c.lineTo(-hr * .2, -hr * .85); c.fill();
            c.beginPath(); c.moveTo(hr * .6, -hr * .7); c.lineTo(hr * .9, -hr * 1.3); c.lineTo(hr * .2, -hr * .85); c.fill();
          } else if (P.ear === 'ant') {
            c.strokeStyle = '#ffd66b'; c.lineWidth = 4;
            c.beginPath(); c.moveTo(0, -hr); c.lineTo(0, -hr * 1.45); c.stroke();
            c.fillStyle = '#ff5fa8'; c.beginPath(); c.arc(0, -hr * 1.5, 9, 0, TAU); c.fill();
          }
          // Head
          c.fillStyle = P.col;
          c.beginPath(); c.arc(0, 0, hr, 0, TAU); c.fill();
          // Eyes
          for (const s of [-1, 1]) {
            c.fillStyle = '#fff'; c.beginPath(); c.arc(s * hr * .35, -hr * .12, hr * .24, 0, TAU); c.fill();
            c.fillStyle = '#1d2350'; c.beginPath(); c.arc(s * hr * .35 + sway * 5, -hr * .12, hr * .12, 0, TAU); c.fill();
          }
          // Nose/beak & big smile
          if (P.ear === 'duck' || P.ear === 'owl') {
            c.fillStyle = '#ff8c2a'; c.beginPath(); c.moveTo(-hr * .26, hr * .1); c.lineTo(hr * .26, hr * .1); c.lineTo(0, hr * .44); c.closePath(); c.fill();
          } else {
            c.fillStyle = '#dc3f38'; c.beginPath(); c.arc(0, hr * .12, hr * .16, 0, TAU); c.fill();
            c.strokeStyle = '#1d2350'; c.lineWidth = 3.5; c.lineCap = 'round';
            c.beginPath(); c.arc(0, hr * .22, hr * .38, .25, Math.PI - .25); c.stroke();
          }
          c.restore();
        }

        // Hinged Lid
        c.save();
        c.translate(-B.s * .52, -B.s * .5);
        c.rotate(-lid * 2.15);
        c.fillStyle = '#ffd66b';
        c.beginPath(); c.roundRect(0, -14, B.s * 1.04, 16, 6); c.fill();
        c.restore();

        // Painted Toy Box Body
        c.fillStyle = '#dc3f38';
        c.beginPath(); c.roundRect(-B.s * .5, -B.s * .5, B.s, B.s, 14); c.fill();
        // Diagonal stripes & star badge
        c.fillStyle = '#ffd66b';
        c.fillRect(-B.s * .5, -10, B.s, 20);
        c.fillRect(-10, -B.s * .5, 20, B.s);
        c.fillStyle = '#3f9fdc';
        c.beginPath(); c.arc(0, 0, B.s * .24, 0, TAU); c.fill();
        c.fillStyle = '#fff'; shape(c, 'star', B.s * .16);

        // Side Crank
        const kx = B.s * .5 + 18, ky = 0, kr = B.s * .32;
        c.strokeStyle = '#ffd66b'; c.lineWidth = 8; c.lineCap = 'round';
        c.beginPath(); c.moveTo(B.s * .5, 0); c.lineTo(kx, 0); c.lineTo(kx + Math.cos(crank) * kr, ky + Math.sin(crank) * kr); c.stroke();
        c.fillStyle = '#3f9fdc';
        c.beginPath(); c.arc(kx + Math.cos(crank) * kr, ky + Math.sin(crank) * kr, 13, 0, TAU); c.fill();

        // Suspense bar below box when winding
        if (!popped && prog > 0) {
          c.fillStyle = '#ffffff22'; c.beginPath(); c.roundRect(-B.s * .45, B.s * .58, B.s * .9, 10, 5); c.fill();
          c.fillStyle = prog > .75 ? '#ff5fa8' : '#ffd66b';
          c.beginPath(); c.roundRect(-B.s * .45, B.s * .58, B.s * .9 * prog, 10, 5); c.fill();
        }
        c.restore();
        fx.draw(c, dt);
      },
    };
  },
};

// 6. Singing Crystal Glasses
export const crystalGlasses = {
  id: 'crystal-glasses',
  name: 'Singing Glasses',
  cat: 'music',
  how: 'Swipe across glass rims to make them hum! Drag up or down inside a glass to pour water & change its note.',
  icon: svg('<path d="M12 10h24l-2 15a10 10 0 0 1-20 0z" fill="#c8f2ff" stroke="#5cc4f0" stroke-width="2.5"/><path d="M14 20h20l-1 5a9 9 0 0 1-18 0z" fill="#68d6ff"/><path d="M24 35v8M16 43h16" stroke="#8ad8ff" stroke-width="3" stroke-linecap="round"/>'),
  make(w, hh) {
    const N = 8;
    const COLS = ['#ff7ab8', '#ffad5c', '#ffe26a', '#6ef09e', '#5cd6ff', '#7c9eff', '#ba8aff', '#ff8fe0'];
    let W = w, H = hh, t = 0, mode = null, activeIdx = -1, lastSing = 0;
    const glasses = Array.from({ length: N }, (_, i) => ({ fill: .18 + (i / (N - 1)) * .74, ring: 0, wave: 0, col: COLS[i] }));
    const geom = () => {
      const span = Math.min(W * .9, 760);
      const gw = span / N;
      const bw = Math.min(gw * .76, 68), bh = clamp((H - 280) * .48, 95, 165);
      const topY = Math.max(95, (H - 130 - bh - 75) * .52);
      return { x0: (W - span) / 2, gw, bw, bh, topY };
    };
    const pitchFor = (fill) => 880 * (2 ** (-fill * 1.25)); // More water = lower pitch!
    const singGlass = (i, clink = false) => {
      const g = glasses[i], f = pitchFor(g.fill);
      g.ring = 1; g.wave = 1;
      if (clink) {
        beep(f * 2, .35, { type: 'sine', vol: .05 });
        beep(f, .7, { type: 'sine', vol: .07 });
      } else {
        beep(f, .95, { type: 'sine', vol: .065 });
        beep(f * 2, .45, { type: 'sine', vol: .012 });
      }
    };
    const hitGlass = (x, y) => {
      const G = geom();
      for (let i = 0; i < N; i++) {
        const cx = G.x0 + (i + .5) * G.gw;
        if (Math.abs(x - cx) < G.bw * .62 && y > G.topY - 26 && y < G.topY + G.bh + 18) {
          return { i, nearRim: y < G.topY + 26 };
        }
      }
      return null;
    };
    return {
      get tools() {
        return [
          ['Play Scale', () => { glasses.forEach((_, i) => setTimeout(() => singGlass(i, true), i * 110)); }],
          ['Pour Random', () => { glasses.forEach((g) => { g.fill = rnd(.12, .92); g.wave = 1; }); sfx('water-flush', { vol: .45 }); }],
        ];
      },
      size(a, b) { W = a; H = b; },
      down(x, y) {
        const h = hitGlass(x, y);
        if (!h) { mode = 'rub'; activeIdx = -1; return; }
        activeIdx = h.i;
        mode = h.nearRim ? 'rub' : 'pour';
        singGlass(h.i, h.nearRim);
      },
      move(x, y) {
        const G = geom();
        if (mode === 'pour' && activeIdx >= 0) {
          const g = glasses[activeIdx];
          const nf = clamp(1 - (y - G.topY) / G.bh, .08, .94);
          if (Math.abs(nf - g.fill) > .015) {
            g.fill = nf; g.wave = 1;
            if (t - lastSing > .11) { lastSing = t; sfx('bubble', { vol: .25, rate: .8 + nf }); singGlass(activeIdx, false); }
          }
        } else {
          const h = hitGlass(x, y);
          if (h && (h.i !== activeIdx || t - lastSing > .22)) {
            activeIdx = h.i; lastSing = t;
            singGlass(h.i, false);
          }
        }
      },
      up() { mode = null; activeIdx = -1; },
      draw(c, _, __, dt) {
        t += dt;
        const G = geom();
        const bg = c.createLinearGradient(0, 0, 0, H);
        bg.addColorStop(0, '#141944'); bg.addColorStop(.72, '#2a3470'); bg.addColorStop(1, '#1a1533');
        c.fillStyle = bg; c.fillRect(0, 0, W, H);
        // Tabletop
        const tableY = G.topY + G.bh + 72;
        c.fillStyle = '#3b2442'; c.fillRect(0, tableY, W, H - tableY);
        c.fillStyle = '#ffffff18'; c.fillRect(0, tableY, W, 4);

        for (let i = 0; i < N; i++) {
          const g = glasses[i], cx = G.x0 + (i + .5) * G.gw;
          g.ring = Math.max(0, g.ring - dt * 1.4);
          g.wave = Math.max(0, g.wave - dt * 2.2);
          const half = G.bw / 2;
          // Halo when singing
          if (g.ring > .04) {
            c.fillStyle = g.col + Math.round(g.ring * 75).toString(16).padStart(2, '0');
            c.beginPath(); c.arc(cx, G.topY + G.bh * .4, half * (1.45 + g.ring * .45), 0, TAU); c.fill();
          }
          // Stem & Foot
          c.strokeStyle = '#cfeaff99'; c.lineWidth = 4;
          c.beginPath(); c.moveTo(cx, G.topY + G.bh); c.lineTo(cx, tableY - 2); c.stroke();
          c.fillStyle = '#cfeaff88';
          c.beginPath(); c.ellipse(cx, tableY, half * .72, 7, 0, 0, TAU); c.fill();

          // Liquid inside glass
          c.save();
          c.beginPath();
          c.moveTo(cx - half, G.topY);
          c.lineTo(cx + half, G.topY);
          c.lineTo(cx + half * .82, G.topY + G.bh * .84);
          c.quadraticCurveTo(cx, G.topY + G.bh * 1.06, cx - half * .82, G.topY + G.bh * .84);
          c.closePath();
          c.fillStyle = '#ffffff16'; c.fill();
          c.save(); c.clip();
          const ly = G.topY + G.bh * (1 - g.fill);
          c.fillStyle = g.col + 'cc';
          c.beginPath();
          c.moveTo(cx - half, G.topY + G.bh + 10);
          for (let px = -half; px <= half; px += 6) {
            const wy = ly + Math.sin(t * 14 + px * .18 + i) * g.wave * 5;
            c.lineTo(cx + px, wy);
          }
          c.lineTo(cx + half, G.topY + G.bh + 10);
          c.closePath(); c.fill();
          c.fillStyle = '#ffffff55';
          c.beginPath(); c.ellipse(cx, ly, half * .86, 4.5, 0, 0, TAU); c.fill();
          c.restore();

          // Glass outline & gleam
          c.strokeStyle = g.ring > .1 ? '#ffffff' : '#d6f4ffbb';
          c.lineWidth = g.ring > .1 ? 3 : 2;
          c.stroke();
          c.strokeStyle = '#ffffff80'; c.lineWidth = 2.5;
          c.beginPath(); c.moveTo(cx - half * .72, G.topY + 12); c.lineTo(cx - half * .62, G.topY + G.bh * .72); c.stroke();
          // Rim ellipse
          c.strokeStyle = '#ffffffcc'; c.lineWidth = 2;
          c.beginPath(); c.ellipse(cx, G.topY, half, 5, 0, 0, TAU); c.stroke();
          c.restore();
        }
      },
    };
  },
};

// 7. Thumb Piano (Kalimba)
export const kalimba = {
  id: 'kalimba',
  name: 'Thumb Piano',
  cat: 'music',
  how: 'Pluck or slide across the springy metal tines! Each one rings with a warm wooden echo.',
  icon: svg('<rect x="10" y="6" width="28" height="36" rx="9" fill="#c4783a" stroke="#78421a" stroke-width="2.5"/><circle cx="24" cy="31" r="6" fill="#4a2410"/><g stroke="#e6eef8" stroke-width="2.5" stroke-linecap="round"><path d="M15 11v13M19.5 11v16M24 11v19M28.5 11v16M33 11v13"/></g>'),
  make(w, hh) {
    const N = 11;
    // Center longest tine = lowest note, alternating outward like a real kalimba!
    const ORDER = [9, 7, 5, 3, 1, 0, 2, 4, 6, 8, 10];
    const TUNINGS = [
      { name: 'Sunny', freqs: [261.6, 293.7, 329.6, 392.0, 440.0, 523.3, 587.3, 659.3, 784.0, 880.0, 1046.5] },
      { name: 'Dreamy', freqs: [220.0, 261.6, 293.7, 329.6, 392.0, 440.0, 523.3, 587.3, 659.3, 784.0, 880.0] },
    ];
    let W = w, H = hh, tune = 0, lastHit = -1, rings = [];
    const tines = ORDER.map((noteIdx, i) => ({ noteIdx, i, vib: 0, glow: 0 }));
    const board = () => {
      const bw = Math.min(W * .86, 480), bh = Math.min(H - 180, 410);
      return { x: (W - bw) / 2, y: Math.max(70, (H - 110 - bh) / 2), w: bw, h: bh };
    };
    const tineRect = (B, i) => {
      const pad = B.w * .09, tw = (B.w - pad * 2) / N;
      const distMid = Math.abs(i - (N - 1) / 2);
      const len = B.h * (.62 - distMid * .048);
      return { x: B.x + pad + i * tw + tw * .14, y: B.y + B.h * .12, w: tw * .72, h: len };
    };
    const pluck = (i) => {
      const ti = tines[i];
      ti.vib = 1; ti.glow = 1;
      const f = TUNINGS[tune].freqs[ti.noteIdx];
      beep(f, .85, { type: 'sine', vol: .08 });
      beep(f * 2, .25, { type: 'triangle', vol: .022 });
      const B = board();
      if (!calm) rings.push({ x: B.x + B.w / 2, y: B.y + B.h * .76, r: 22, l: .75, h: (ti.noteIdx * 34 + 20) % 360 });
    };
    const test = (x, y) => {
      const B = board();
      for (let i = 0; i < N; i++) {
        const r = tineRect(B, i);
        if (x >= r.x - 4 && x <= r.x + r.w + 4 && y >= r.y && y <= r.y + r.h + 18) {
          if (i !== lastHit) { lastHit = i; pluck(i); }
          return;
        }
      }
      lastHit = -1;
    };
    return {
      get tools() {
        return [
          [`Tuning: ${TUNINGS[tune].name}`, () => { tune = (tune + 1) % TUNINGS.length; sfx('chime', { vol: .45 }); }],
          ['Waterfall', () => { for (let i = 0; i < N; i++) setTimeout(() => pluck(i), i * 70); }],
        ];
      },
      size(a, b) { W = a; H = b; },
      down(x, y) { lastHit = -1; test(x, y); },
      move: test,
      up() { lastHit = -1; },
      draw(c, _, __, dt) {
        const B = board();
        const bg = c.createRadialGradient(W / 2, H * .45, 20, W / 2, H * .5, Math.max(W, H) * .75);
        bg.addColorStop(0, '#2a4a5e'); bg.addColorStop(1, '#101d2e');
        c.fillStyle = bg; c.fillRect(0, 0, W, H);

        // Wooden kalimba body
        c.fillStyle = '#0005';
        c.beginPath(); c.roundRect(B.x + 8, B.y + 12, B.w, B.h, 38); c.fill();
        const wood = c.createLinearGradient(B.x, B.y, B.x + B.w, B.y + B.h);
        wood.addColorStop(0, '#d88c48'); wood.addColorStop(.5, '#a85a26'); wood.addColorStop(1, '#7a3b14');
        c.fillStyle = wood;
        c.beginPath(); c.roundRect(B.x, B.y, B.w, B.h, 38); c.fill();
        c.strokeStyle = '#ffd66b55'; c.lineWidth = 3; c.stroke();

        // Soundhole with glowing ripples
        const hx = B.x + B.w / 2, hy = B.y + B.h * .76, hr = Math.min(B.w, B.h) * .14;
        c.fillStyle = '#3b1a0c';
        c.beginPath(); c.arc(hx, hy, hr, 0, TAU); c.fill();
        c.strokeStyle = '#ffd66b88'; c.lineWidth = 4; c.stroke();
        rings = rings.filter((r) => (r.l -= dt) > 0);
        for (const r of rings) {
          r.r += dt * 110;
          c.strokeStyle = `hsla(${r.h} 95% 74% / ${clamp(r.l, 0, 1) * .8})`;
          c.lineWidth = 3;
          c.beginPath(); c.arc(r.x, r.y, r.r, 0, TAU); c.stroke();
        }

        // Top metal pressure bridge
        c.fillStyle = '#e8c47a';
        c.beginPath(); c.roundRect(B.x + B.w * .06, B.y + B.h * .12, B.w * .88, 16, 6); c.fill();

        // Metal tines
        for (let i = 0; i < N; i++) {
          const ti = tines[i], r = tineRect(B, i);
          ti.vib = Math.max(0, ti.vib - dt * 2.6);
          ti.glow = Math.max(0, ti.glow - dt * 2.2);
          const bend = Math.sin(ti.vib * 62) * ti.vib * 5.5;
          c.fillStyle = '#0003';
          c.beginPath(); c.roundRect(r.x + 2, r.y + 4, r.w, r.h, [3, 3, r.w * .5, r.w * .5]); c.fill();
          const mg = c.createLinearGradient(r.x, r.y, r.x + r.w, r.y);
          mg.addColorStop(0, '#96a8c0'); mg.addColorStop(.45, '#ffffff'); mg.addColorStop(1, '#8496b0');
          c.fillStyle = mg;
          c.beginPath();
          c.moveTo(r.x, r.y);
          c.lineTo(r.x + r.w, r.y);
          c.quadraticCurveTo(r.x + r.w + bend, r.y + r.h * .65, r.x + r.w + bend * 1.3, r.y + r.h - r.w * .45);
          c.arc(r.x + r.w / 2 + bend * 1.3, r.y + r.h - r.w * .45, r.w / 2, 0, Math.PI);
          c.quadraticCurveTo(r.x + bend, r.y + r.h * .65, r.x, r.y);
          c.closePath(); c.fill();
          if (ti.glow > .04) {
            c.fillStyle = `hsla(${(ti.noteIdx * 34 + 20) % 360} 100% 72% / ${ti.glow * .7})`;
            c.beginPath(); c.arc(r.x + r.w / 2 + bend, r.y + r.h - r.w * .45, r.w * .75, 0, TAU); c.fill();
          }
        }
      },
    };
  },
};
