// Squish, art & tactile fun toys: Zen Sand, Spin Art, Magic Knobs, Magic Sequins, Balloon Pump, Cloud Sculptor, Googly Stamps.
import { sfx } from '/shared/sounds.js';
import { rnd, pick, clamp, calm, beep } from '/shared/fort.js';
import { shape } from '/shared/scenery.js';

const TAU = Math.PI * 2;
const svg = (s) => `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;

// 1. Zen Sand Garden
export const zenSand = {
  id: 'zen-sand',
  name: 'Zen Sand',
  cat: 'squish',
  how: 'Drag the wooden rake through soft sand to carve ribbed grooves. Switch to Pebbles to place smooth stones!',
  icon: svg('<rect x="5" y="7" width="38" height="34" rx="7" fill="#ecd8b4" stroke="#8a5a2c" stroke-width="3"/><path d="M9 17q7-3 15 0t15 0M9 24q7-3 15 0t15 0M9 31q7-3 15 0t15 0" stroke="#c8ab7c" stroke-width="2.5" fill="none" stroke-linecap="round"/><ellipse cx="32" cy="21" rx="6" ry="4.5" fill="#6f7a88"/><ellipse cx="18" cy="30" rx="5" ry="3.8" fill="#525d6c"/>'),
  make(w, hh) {
    const TONES = [
      { name: 'Warm', base: '#ecdab8', hi: '#fff6e2', sh: '#b89b6e' },
      { name: 'Rose', base: '#f0d4d4', hi: '#fff0f2', sh: '#bd9296' },
      { name: 'Matcha', base: '#dbe6cc', hi: '#f4fae8', sh: '#9fb08c' },
    ];
    let W = w, H = hh, tone = 0, mode = 'rake', stones = [], prev = null, heldStone = null, rakeAng = 0, soundAt = 0, t = 0;
    const sand = document.createElement('canvas'), sc = sand.getContext('2d');
    const resetSand = () => {
      const d = Math.min(1.5, devicePixelRatio || 1);
      sand.width = Math.round(W * d); sand.height = Math.round(H * d);
      sc.setTransform(d, 0, 0, d, 0, 0);
      const T = TONES[tone];
      sc.fillStyle = T.base; sc.fillRect(0, 0, W, H);
      // Fine sand speckles
      for (let i = 0; i < 1200; i++) {
        sc.fillStyle = i % 2 ? T.hi + '88' : T.sh + '55';
        sc.fillRect(rnd(0, W), rnd(0, H), 2, 2);
      }
      // Subtle starter combed waves
      sc.lineCap = 'round';
      for (let y = 70; y < H - 140; y += 16) {
        sc.strokeStyle = T.sh + '44'; sc.lineWidth = 3;
        sc.beginPath();
        for (let x = 24; x <= W - 24; x += 24) {
          const yy = y + Math.sin(x * .018) * 10;
          if (x === 24) sc.moveTo(x, yy); else sc.lineTo(x, yy);
        }
        sc.stroke();
      }
    };
    const seedStones = () => {
      stones = [
        { x: W * .32, y: (H - 120) * .45, rx: 32, ry: 24, a: .2, c: '#606b78', moss: true },
        { x: W * .68, y: (H - 120) * .56, rx: 24, ry: 18, a: -.4, c: '#7a828a', moss: false },
        { x: W * .52, y: (H - 120) * .36, rx: 19, ry: 14, a: .6, c: '#4c5460', moss: true },
      ];
    };
    resetSand();
    seedStones();
    const carve = (x0, y0, x1, y1) => {
      const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy);
      if (len < 2) return;
      rakeAng = Math.atan2(dy, dx);
      const nx = -dy / len, ny = dx / len, T = TONES[tone];
      sc.lineCap = 'round';
      // Flatten broad track first
      sc.strokeStyle = T.base; sc.lineWidth = 58;
      sc.beginPath(); sc.moveTo(x0, y0); sc.lineTo(x1, y1); sc.stroke();
      // Draw 5 sculpted tines with highlight + shadow ridges
      for (let k = -2; k <= 2; k++) {
        const off = k * 12;
        const ax = x0 + nx * off, ay = y0 + ny * off, bx = x1 + nx * off, by = y1 + ny * off;
        sc.strokeStyle = T.sh; sc.lineWidth = 5;
        sc.beginPath(); sc.moveTo(ax, ay); sc.lineTo(bx, by); sc.stroke();
        sc.strokeStyle = T.hi; sc.lineWidth = 3.2;
        sc.beginPath(); sc.moveTo(ax + nx * 4, ay + ny * 4); sc.lineTo(bx + nx * 4, by + ny * 4); sc.stroke();
      }
      if (t - soundAt > .22) { soundAt = t; sfx('brush-dust', { vol: .3, rate: rnd(.85, 1.15) }); }
    };
    return {
      get tools() {
        return [
          [mode === 'rake' ? 'Mode: Rake' : 'Mode: Pebbles', () => { mode = mode === 'rake' ? 'pebble' : 'rake'; sfx('click-switch'); }],
          ['Smooth Sand', () => { resetSand(); sfx('brush-dust', { vol: .5 }); }],
          [`Sand: ${TONES[tone].name}`, () => { tone = (tone + 1) % TONES.length; resetSand(); sfx('fill', { vol: .45 }); }],
        ];
      },
      size(a, b) { W = a; H = b; resetSand(); },
      down(x, y) {
        const st = stones.findLast((s) => Math.hypot(s.x - x, s.y - y) < s.rx + 10);
        if (st) { heldStone = st; sfx('tap', { vol: .45 }); return; }
        if (mode === 'pebble') {
          if (stones.length > 14) stones.shift();
          stones.push({ x, y, rx: rnd(18, 34), ry: rnd(14, 24), a: rnd(-1, 1), c: pick(['#545e6c', '#6e7682', '#7e7870', '#48525e']), moss: Math.random() < .4 });
          sfx('piece-place', { vol: .55 });
        } else {
          prev = [x, y];
        }
      },
      move(x, y) {
        if (heldStone) { heldStone.x = clamp(x, 30, W - 30); heldStone.y = clamp(y, 70, H - 140); return; }
        if (prev && mode === 'rake') { carve(prev[0], prev[1], x, y); prev = [x, y]; }
      },
      up() { prev = null; heldStone = null; },
      draw(c, _, __, dt) {
        t += dt;
        c.drawImage(sand, 0, 0, W, H);
        // Wooden garden frame
        c.strokeStyle = '#784820'; c.lineWidth = 18;
        c.strokeRect(9, 9, W - 18, H - 122);
        c.strokeStyle = '#a86a34'; c.lineWidth = 4;
        c.strokeRect(18, 18, W - 36, H - 140);

        // Smooth river pebbles & tiny moss tufts
        for (const s of stones) {
          c.save(); c.translate(s.x, s.y); c.rotate(s.a);
          c.fillStyle = '#00000028';
          c.beginPath(); c.ellipse(4, 6, s.rx * 1.04, s.ry * 1.04, 0, 0, TAU); c.fill();
          const sg = c.createRadialGradient(-s.rx * .3, -s.ry * .3, 2, 0, 0, s.rx * 1.1);
          sg.addColorStop(0, '#ffffff55'); sg.addColorStop(.3, s.c); sg.addColorStop(1, '#262b34');
          c.fillStyle = sg;
          c.beginPath(); c.ellipse(0, 0, s.rx, s.ry, 0, 0, TAU); c.fill();
          if (s.moss) {
            c.fillStyle = '#5da85c';
            c.beginPath(); c.arc(s.rx * .4, -s.ry * .25, s.ry * .34, 0, TAU);
            c.arc(s.rx * .15, -s.ry * .42, s.ry * .25, 0, TAU); c.fill();
          }
          c.restore();
        }
        // Wooden rake head preview while dragging
        if (prev && mode === 'rake') {
          c.save(); c.translate(prev[0], prev[1]); c.rotate(rakeAng + Math.PI / 2);
          c.fillStyle = '#a8662e'; c.strokeStyle = '#5e3212'; c.lineWidth = 2;
          c.beginPath(); c.roundRect(-34, -6, 68, 12, 5); c.fill(); c.stroke();
          c.restore();
        }
      },
    };
  },
};

// 2. Spin Art Turntable
export const spinArt = {
  id: 'spin-art',
  name: 'Spin Art',
  cat: 'squish',
  how: 'Press or drag over the spinning paper disc to squirt paint! Watch colours fly outward.',
  icon: svg('<circle cx="24" cy="24" r="19" fill="#fffdf6" stroke="#3f9fdc" stroke-width="3"/><g stroke-width="3.5" stroke-linecap="round"><path d="M24 24L13 13" stroke="#ff5fa8"/><path d="M24 24l14-8" stroke="#ffd66b"/><path d="M24 24l10 13" stroke="#3f9fdc"/><path d="M24 24l-14 6" stroke="#46d48a"/></g><circle cx="24" cy="24" r="4" fill="#a878ff"/>'),
  make(w, hh) {
    const COLS = ['#ff4888', '#ff942e', '#ffd838', '#36d686', '#2eb8ff', '#8e64ff', '#1d2350'];
    let W = w, H = hh, ang = 0, speed = 3.2, colIdx = 0, held = null, drops = [], t = 0, soundAt = 0;
    const discSize = 560;
    const disc = document.createElement('canvas'), dc = disc.getContext('2d');
    disc.width = discSize; disc.height = discSize;
    const clearPaper = () => {
      dc.fillStyle = '#fffdf8'; dc.fillRect(0, 0, discSize, discSize);
      drops = [];
    };
    clearPaper();
    const geom = () => {
      const r = clamp(Math.min(W * .43, (H - 210) * .47), 115, 240);
      return { cx: W / 2, cy: Math.max(82 + r, (H - 138) * .48), r };
    };
    const squirt = (x, y) => {
      const G = geom();
      const dx = x - G.cx, dy = y - G.cy;
      if (Math.hypot(dx, dy) > G.r * 1.05) return;
      // Convert screen point into disc local coordinates (un-rotated)
      const ca = Math.cos(-ang), sa = Math.sin(-ang);
      const scale = (discSize / 2) / G.r;
      const lx = (dx * ca - dy * sa) * scale;
      const ly = (dx * sa + dy * ca) * scale;
      const c = COLS[colIdx];
      for (let i = 0; i < 4; i++) {
        const px = lx + rnd(-8, 8), py = ly + rnd(-8, 8);
        const rad = Math.hypot(px, py) || 1;
        drops.push({ x: px, y: py, vx: (px / rad) * rnd(35, 110), vy: (py / rad) * rnd(35, 110), r: rnd(4, 11), c, l: rnd(.45, .95) });
      }
      if (t - soundAt > .14) { soundAt = t; sfx('squish', { vol: .35, rate: rnd(.9, 1.35) }); }
    };
    return {
      get tools() {
        return [
          ['Next Colour', () => { colIdx = (colIdx + 1) % COLS.length; sfx('fill', { vol: .45 }); }],
          [speed > 2 ? 'Slow Spin' : 'Fast Spin!', () => { speed = speed > 2 ? 1.1 : 4.2; sfx('whoosh', { vol: .4, rate: speed > 2 ? 1.4 : .7 }); }],
          ['Fresh Paper', () => { clearPaper(); sfx('page', { vol: .55 }); }],
        ];
      },
      size(a, b) { W = a; H = b; },
      down(x, y) {
        // Palette bottles along bottom
        const py = H - 144, gap = Math.min(48, (W - 40) / COLS.length), sx = W / 2 - ((COLS.length - 1) * gap) / 2;
        for (let i = 0; i < COLS.length; i++) {
          if (Math.hypot(x - (sx + i * gap), y - py) < 22) { colIdx = i; sfx('tap', { vol: .5 }); return; }
        }
        held = { x, y };
        squirt(x, y);
      },
      move(x, y) { if (held) { held.x = x; held.y = y; } },
      up() { held = null; },
      draw(c, _, __, dt) {
        t += dt;
        const sp = calm ? speed * .35 : speed;
        ang += sp * dt;
        if (held) squirt(held.x, held.y);

        // Advance flying paint droplets outward onto the spinning disc canvas
        const half = discSize / 2;
        drops = drops.filter((d) => (d.l -= dt) > 0);
        for (const d of drops) {
          const rad = Math.hypot(d.x, d.y) || 1;
          // Centrifugal acceleration outward!
          d.vx += (d.x / rad) * sp * 85 * dt;
          d.vy += (d.y / rad) * sp * 85 * dt;
          const ox = d.x, oy = d.y;
          d.x += d.vx * dt; d.y += d.vy * dt;
          dc.strokeStyle = d.c; dc.lineWidth = Math.max(1.5, d.r * d.l * 1.4); dc.lineCap = 'round';
          dc.beginPath(); dc.moveTo(half + ox, half + oy); dc.lineTo(half + d.x, half + d.y); dc.stroke();
        }

        // Studio table backdrop
        const bg = c.createRadialGradient(W / 2, H * .45, 20, W / 2, H * .5, Math.max(W, H) * .75);
        bg.addColorStop(0, '#303b6e'); bg.addColorStop(1, '#141834');
        c.fillStyle = bg; c.fillRect(0, 0, W, H);

        // Turntable platter & spinning paper disc
        const G = geom();
        c.fillStyle = '#0005'; c.beginPath(); c.arc(G.cx + 6, G.cy + 10, G.r + 16, 0, TAU); c.fill();
        c.fillStyle = '#242942'; c.beginPath(); c.arc(G.cx, G.cy, G.r + 14, 0, TAU); c.fill();
        c.strokeStyle = '#ffd66b88'; c.lineWidth = 4; c.stroke();

        c.save();
        c.translate(G.cx, G.cy);
        c.beginPath(); c.arc(0, 0, G.r, 0, TAU); c.clip();
        c.rotate(ang);
        c.drawImage(disc, -G.r, -G.r, G.r * 2, G.r * 2);
        c.restore();

        // Center spindle cap
        c.fillStyle = '#d0d8e8'; c.beginPath(); c.arc(G.cx, G.cy, 8, 0, TAU); c.fill();

        // Colour dots below turntable
        const py = H - 144, gap = Math.min(48, (W - 40) / COLS.length), sx = W / 2 - ((COLS.length - 1) * gap) / 2;
        for (let i = 0; i < COLS.length; i++) {
          const px = sx + i * gap, on = i === colIdx;
          if (on) { c.strokeStyle = '#ffd66b'; c.lineWidth = 3; c.beginPath(); c.arc(px, py, 19, 0, TAU); c.stroke(); }
          c.fillStyle = COLS[i]; c.beginPath(); c.arc(px, py, on ? 14 : 11, 0, TAU); c.fill();
        }
        // Paint bottle nozzle at finger
        if (held) {
          c.save(); c.translate(held.x, held.y);
          c.fillStyle = COLS[colIdx]; c.strokeStyle = '#fff'; c.lineWidth = 2.5;
          c.beginPath(); c.moveTo(0, 0); c.lineTo(-9, -24); c.lineTo(9, -24); c.closePath(); c.fill(); c.stroke();
          c.beginPath(); c.roundRect(-13, -52, 26, 30, 8); c.fill(); c.stroke();
          c.restore();
        }
      },
    };
  },
};

// 3. Magic Knob Pad (Etch-a-Sketch)
export const etchPad = {
  id: 'etch-pad',
  name: 'Magic Knobs',
  cat: 'squish',
  how: 'Twist the two white knobs OR drag right on the silver screen to draw! Hit Shake to Erase.',
  icon: svg('<rect x="4" y="8" width="40" height="32" rx="6" fill="#dc3f38"/><rect x="9" y="13" width="30" height="19" rx="3" fill="#cfd6de"/><path d="M13 26h7v-8h8v8h6" stroke="#363c48" stroke-width="2.4" fill="none" stroke-linejoin="round"/><circle cx="11" cy="35" r="3.5" fill="#fff"/><circle cx="37" cy="35" r="3.5" fill="#fff"/>'),
  make(w, hh) {
    let W = w, H = hh, x = .5, y = .5, knobL = 0, knobR = 0, mode = null, lastAng = 0, shakeT = 0, thick = 2.6, pts = [[.5, .5]];
    const frame = () => {
      const fw = Math.min(W - 24, 580), fh = clamp(H - 196, 220, 410);
      const fx = (W - fw) / 2, fy = Math.max(70, (H - 114 - fh) / 2);
      const pad = Math.min(34, fw * .07);
      const sx = fx + pad, sy = fy + pad * .85, sw = fw - pad * 2, sh = fh - pad * 2.55;
      const kr = clamp(pad * .78, 22, 32);
      return { fx, fy, fw, fh, sx, sy, sw, sh, kr, lx: fx + pad * 1.15, rx: fx + fw - pad * 1.15, ky: fy + fh - pad * .95 };
    };
    const movePen = (nx, ny) => {
      nx = clamp(nx, .02, .98); ny = clamp(ny, .02, .98);
      if (Math.hypot(nx - x, ny - y) > .002) {
        x = nx; y = ny;
        pts.push([x, y]);
        if (pts.length > 3500) pts.shift();
      }
    };
    const shakeErase = () => {
      shakeT = .75;
      sfx('shuffle', { vol: .6 });
      setTimeout(() => { pts = [[x, y]]; }, 260);
    };
    return {
      get tools() {
        return [
          ['Shake to Erase!', shakeErase],
          [thick > 3 ? 'Thin Line' : 'Thick Line', () => { thick = thick > 3 ? 2.4 : 4.6; sfx('click-switch'); }],
        ];
      },
      size(a, b) { W = a; H = b; },
      down(px, py) {
        const F = frame();
        if (Math.hypot(px - F.lx, py - F.ky) < F.kr * 1.45) {
          mode = 'L'; lastAng = Math.atan2(py - F.ky, px - F.lx); sfx('tick', { vol: .4 }); return;
        }
        if (Math.hypot(px - F.rx, py - F.ky) < F.kr * 1.45) {
          mode = 'R'; lastAng = Math.atan2(py - F.ky, px - F.rx); sfx('tick', { vol: .4 }); return;
        }
        if (px >= F.sx && px <= F.sx + F.sw && py >= F.sy && py <= F.sy + F.sh) {
          mode = 'S';
          movePen((px - F.sx) / F.sw, (py - F.sy) / F.sh);
        }
      },
      move(px, py) {
        const F = frame();
        if (mode === 'L') {
          const a = Math.atan2(py - F.ky, px - F.lx);
          const da = Math.atan2(Math.sin(a - lastAng), Math.cos(a - lastAng));
          lastAng = a; knobL += da;
          movePen(x + da * .08, y);
        } else if (mode === 'R') {
          const a = Math.atan2(py - F.ky, px - F.rx);
          const da = Math.atan2(Math.sin(a - lastAng), Math.cos(a - lastAng));
          lastAng = a; knobR += da;
          movePen(x, y + da * .08);
        } else if (mode === 'S') {
          const nx = clamp((px - F.sx) / F.sw, .02, .98);
          const ny = clamp((py - F.sy) / F.sh, .02, .98);
          knobL += (nx - x) * 10; knobR += (ny - y) * 10;
          movePen(nx, ny);
        }
      },
      up() { mode = null; },
      draw(c, _, __, dt) {
        if (shakeT > 0) shakeT = Math.max(0, shakeT - dt);
        const F = frame();
        const bg = c.createLinearGradient(0, 0, 0, H);
        bg.addColorStop(0, '#2a3668'); bg.addColorStop(1, '#141a3a');
        c.fillStyle = bg; c.fillRect(0, 0, W, H);

        const jx = shakeT > 0 && !calm ? Math.sin(shakeT * 58) * 14 * shakeT : 0;
        const jy = shakeT > 0 && !calm ? Math.cos(shakeT * 46) * 8 * shakeT : 0;

        c.save(); c.translate(jx, jy);
        // Red classic frame
        c.fillStyle = '#0005';
        c.beginPath(); c.roundRect(F.fx + 8, F.fy + 12, F.fw, F.fh, 24); c.fill();
        const red = c.createLinearGradient(F.fx, F.fy, F.fx, F.fy + F.fh);
        red.addColorStop(0, '#f2524a'); red.addColorStop(.5, '#d9352e'); red.addColorStop(1, '#a61f1a');
        c.fillStyle = red;
        c.beginPath(); c.roundRect(F.fx, F.fy, F.fw, F.fh, 24); c.fill();
        // Gold label
        c.fillStyle = '#ffd66b'; c.font = '400 18px "Bagel Fat One", sans-serif'; c.textAlign = 'center';
        c.fillText('MAGIC KNOBS', F.fx + F.fw / 2, F.fy + F.fh - F.kr * .72);

        // Silver dust screen
        const sg = c.createLinearGradient(F.sx, F.sy, F.sx, F.sy + F.sh);
        sg.addColorStop(0, '#c6cdd6'); sg.addColorStop(1, '#dfe4ec');
        c.fillStyle = sg;
        c.beginPath(); c.roundRect(F.sx, F.sy, F.sw, F.sh, 10); c.fill();
        c.strokeStyle = '#7e1a18'; c.lineWidth = 4; c.stroke();

        // Drawn etched line
        c.save();
        c.beginPath(); c.roundRect(F.sx, F.sy, F.sw, F.sh, 10); c.clip();
        if (pts.length > 1) {
          c.strokeStyle = '#2c323e'; c.lineWidth = thick; c.lineCap = 'round'; c.lineJoin = 'round';
          c.globalAlpha = shakeT > 0 ? clamp(1 - shakeT * 1.2, .15, 1) : 1;
          c.beginPath();
          pts.forEach(([px, py], i) => {
            const dx = F.sx + px * F.sw, dy = F.sy + py * F.sh;
            if (i === 0) c.moveTo(dx, dy); else c.lineTo(dx, dy);
          });
          c.stroke();
          c.globalAlpha = 1;
        }
        // Stylus cursor dot
        c.fillStyle = '#1d2350';
        c.beginPath(); c.arc(F.sx + x * F.sw, F.sy + y * F.sh, 3.8, 0, TAU); c.fill();
        c.restore();

        // White fluted knobs
        for (const [kx, a, lbl] of [[F.lx, knobL, '↔'], [F.rx, knobR, '↕']]) {
          c.save(); c.translate(kx, F.ky);
          c.fillStyle = '#0004'; c.beginPath(); c.arc(2, 4, F.kr, 0, TAU); c.fill();
          c.rotate(a);
          c.fillStyle = '#ffffff'; c.strokeStyle = '#cfd6e2'; c.lineWidth = 3;
          c.beginPath(); c.arc(0, 0, F.kr, 0, TAU); c.fill(); c.stroke();
          // Grip notches
          c.strokeStyle = '#b4bece'; c.lineWidth = 2.5;
          for (let i = 0; i < 8; i++) {
            const na = (i * TAU) / 8;
            c.beginPath(); c.moveTo(Math.cos(na) * (F.kr - 7), Math.sin(na) * (F.kr - 7)); c.lineTo(Math.cos(na) * (F.kr - 1), Math.sin(na) * (F.kr - 1)); c.stroke();
          }
          c.fillStyle = '#dc3f38'; c.beginPath(); c.arc(F.kr * .52, 0, 3.5, 0, TAU); c.fill();
          c.restore();
          c.fillStyle = '#6c768a'; c.font = '700 13px Andika, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
          c.fillText(lbl, kx, F.ky);
        }
        c.restore();
      },
    };
  },
};

// 4. Magic Reversible Sequins
export const sequinFlip = {
  id: 'sequin-flip',
  name: 'Magic Sequins',
  cat: 'fun',
  how: 'Brush across the shimmering sequin cushion! Swipe one way for colour A, swipe back for colour B.',
  icon: svg('<rect x="5" y="5" width="38" height="38" rx="9" fill="#2a1c4a"/><circle cx="15" cy="15" r="6" fill="#ff5fa8"/><circle cx="24" cy="15" r="6" fill="#ff84be"/><circle cx="33" cy="15" r="6" fill="#46e8d8"/><circle cx="15" cy="24" r="6" fill="#ff5fa8"/><circle cx="24" cy="24" r="6" fill="#46e8d8"/><circle cx="33" cy="24" r="6" fill="#7cf5e8"/><circle cx="15" cy="33" r="6" fill="#46e8d8"/><circle cx="24" cy="33" r="6" fill="#7cf5e8"/><circle cx="33" cy="33" r="6" fill="#46e8d8"/>'),
  make(w, hh) {
    const COMBOS = [
      { name: 'Mermaid', a: ['#ff4fa8', '#ff8ac8', '#c82078'], b: ['#2de2d6', '#8af8f0', '#168c94'] },
      { name: 'Gold & Sky', a: ['#ffd242', '#fff3a8', '#b87c14'], b: ['#3f8aff', '#94c6ff', '#1c449c'] },
      { name: 'Galaxy', a: ['#9c5cff', '#d2a8ff', '#5220a8'], b: ['#ff8842', '#ffd27a', '#b84214'] },
    ];
    let W = w, H = hh, combo = 0, discs = [], R = 17, prev = null, t = 0, soundAt = 0;
    const lay = () => {
      R = clamp(W / 32, 13, 21);
      discs = [];
      const dx = R * 1.72, dy = R * 1.48;
      for (let r = 0; r * dy < H - 108; r++) {
        for (let c = -1; c * dx < W + R; c++) {
          discs.push({ x: c * dx + (r % 2 ? dx * .5 : 0) + R, y: r * dy + R + 12, f: 0, want: 0, sh: rnd(0, TAU) });
        }
      }
    };
    lay();
    const brush = (x, y, dy) => {
      const target = dy < -1 ? 1 : dy > 1 ? 0 : null;
      let flipped = 0;
      for (const d of discs) {
        if (Math.hypot(d.x - x, d.y - y) < R * 2.55) {
          const next = target === null ? (d.want > .5 ? 0 : 1) : target;
          if (d.want !== next) { d.want = next; flipped++; }
        }
      }
      if (flipped > 0 && t - soundAt > .08) {
        soundAt = t;
        sfx('brush', { vol: .25, rate: rnd(1.05, 1.5) });
      }
    };
    const flipAll = () => {
      const next = discs.filter((d) => d.want > .5).length > discs.length / 2 ? 0 : 1;
      for (const d of discs) d.want = next;
      sfx('swoosh-in', { vol: .45 });
    };
    return {
      get tools() {
        return [
          ['Flip All', flipAll],
          [`Style: ${COMBOS[combo].name}`, () => { combo = (combo + 1) % COMBOS.length; sfx('sparkle', { vol: .45 }); }],
        ];
      },
      size(a, b) { W = a; H = b; lay(); },
      down(x, y) { prev = [x, y]; brush(x, y, 0); },
      move(x, y) { if (!prev) return; brush(x, y, y - prev[1]); prev = [x, y]; },
      up() { prev = null; },
      draw(c, _, __, dt) {
        t += dt;
        const C = COMBOS[combo];
        c.fillStyle = '#18142b'; c.fillRect(0, 0, W, H);
        for (const d of discs) {
          d.f += (d.want - d.f) * Math.min(1, dt * 14);
          const side = d.f >= .5 ? C.b : C.a;
          const squash = Math.max(.14, Math.abs(Math.cos(d.f * Math.PI)));
          const gleam = .5 + .5 * Math.sin(t * 2.2 + d.sh + d.x * .01);
          c.save(); c.translate(d.x, d.y); c.scale(1, squash);
          c.fillStyle = side[0];
          c.beginPath(); c.arc(0, 0, R * .92, 0, TAU); c.fill();
          // Metallic specular sheen
          c.fillStyle = side[1];
          c.globalAlpha = .35 + gleam * .45;
          c.beginPath(); c.ellipse(-R * .24, -R * .26, R * .48, R * .28, -.5, 0, TAU); c.fill();
          c.globalAlpha = 1;
          c.strokeStyle = side[2]; c.lineWidth = 1.4;
          c.beginPath(); c.arc(0, 0, R * .92, 0, TAU); c.stroke();
          // Tiny stitch hole at top
          c.fillStyle = '#18142b88';
          c.beginPath(); c.arc(0, -R * .58, 2, 0, TAU); c.fill();
          c.restore();
        }
      },
    };
  },
};

// 5. Balloon Pump & Whizz
export const balloonPump = {
  id: 'balloon-pump',
  name: 'Balloon Pump',
  cat: 'fun',
  how: 'Tap or pump the handle to blow up balloons! Tap Tie & Float, or poke a floating balloon to make it whizz!',
  icon: svg('<ellipse cx="24" cy="18" rx="12" ry="15" fill="#ff5fa8"/><path d="M24 33l-3 5h6z" fill="#dc3f78"/><path d="M24 38q4 4-2 8" stroke="#ffd66b" stroke-width="2.5" fill="none" stroke-linecap="round"/><ellipse cx="19" cy="13" rx="3" ry="5" fill="#ffffff88" transform="rotate(-18 19 13)"/>'),
  make(w, hh) {
    const COLS = ['#ff528e', '#ffd43b', '#3cb6ff', '#52dc86', '#ff8c38', '#a674ff'];
    let W = w, H = hh, t = 0, pumpDown = 0, curSize = 22, curCol = 0, balloons = [], stars = [];
    const pumpPos = () => ({ x: W * .5, y: H - 155 });
    const tieFloat = () => {
      if (curSize < 26) return;
      const P = pumpPos();
      balloons.push({
        x: P.x + 68, y: P.y - 54 - curSize, vx: rnd(-50, 50), vy: rnd(-120, -70),
        r: curSize, c: COLS[curCol], whizz: 0, a: 0, z: rnd(0, 6),
      });
      if (balloons.length > 16) balloons.shift();
      curSize = 22; curCol = (curCol + 1) % COLS.length;
      sfx('pop', { vol: .6, rate: 1.15 });
    };
    const pumpOnce = () => {
      pumpDown = 1;
      curSize += 14;
      sfx('squeak', { vol: .45, rate: clamp(.85 + curSize / 160, .8, 1.8) });
      if (curSize > 98) {
        // Over-pumped POP!
        const P = pumpPos();
        sfx('pop', { vol: .85, rate: .75 });
        for (let i = 0; i < 16; i++) stars.push({ x: P.x + 68, y: P.y - 54 - curSize, vx: rnd(-260, 260), vy: rnd(-260, 120), c: COLS[curCol], l: .8 });
        curSize = 22; curCol = (curCol + 1) % COLS.length;
      }
    };
    const drawBalloon = (c, x, y, r, col, rot = 0, tied = true) => {
      c.save(); c.translate(x, y); c.rotate(rot);
      if (tied) {
        c.strokeStyle = '#ffffffaa'; c.lineWidth = 2;
        c.beginPath(); c.moveTo(0, r * 1.18); c.quadraticCurveTo(Math.sin(t * 2.5 + x) * 10, r * 1.65, 0, r * 2.15); c.stroke();
      }
      c.fillStyle = col;
      c.beginPath(); c.ellipse(0, 0, r * .92, r * 1.12, 0, 0, TAU); c.fill();
      c.beginPath(); c.moveTo(-r * .15, r * 1.24); c.lineTo(r * .15, r * 1.24); c.lineTo(0, r * 1.06); c.closePath(); c.fill();
      c.fillStyle = '#ffffff75';
      c.beginPath(); c.ellipse(-r * .34, -r * .38, r * .2, r * .36, -.35, 0, TAU); c.fill();
      c.restore();
    };
    return {
      get tools() {
        return [
          ['Tie & Float!', tieFloat],
          ['Let All Whizz!', () => { for (const b of balloons) { b.whizz = 2.2; b.vx = rnd(-300, 300); b.vy = rnd(-300, 100); } sfx('zip', { vol: .6, rate: 1.2 }); }],
        ];
      },
      size(a, b) { W = a; H = b; },
      down(x, y) {
        // Check floating balloons first
        const hit = balloons.findLast((b) => Math.hypot(b.x - x, b.y - y) < b.r * 1.25);
        if (hit) {
          hit.whizz = 1.8;
          hit.vx = (hit.x - x) * 7 + rnd(-180, 180);
          hit.vy = -260;
          sfx('zip', { vol: .55, rate: rnd(.9, 1.5) });
          return;
        }
        const P = pumpPos();
        if (Math.hypot(x - (P.x + 68), y - (P.y - 54 - curSize)) < curSize * 1.2 && curSize >= 30) {
          tieFloat();
          return;
        }
        pumpOnce();
      },
      draw(c, _, __, dt) {
        t += dt; pumpDown = Math.max(0, pumpDown - dt * 4.5);
        const sky = c.createLinearGradient(0, 0, 0, H);
        sky.addColorStop(0, '#62c2ff'); sky.addColorStop(.72, '#d8f4ff'); sky.addColorStop(1, '#fff2d8');
        c.fillStyle = sky; c.fillRect(0, 0, W, H);
        // Floor
        c.fillStyle = '#e0b886'; c.fillRect(0, H - 145, W, 145);

        // Floating & whizzing balloons
        balloons = balloons.filter((b) => b.r > 12);
        for (const b of balloons) {
          if (b.whizz > 0) {
            b.whizz -= dt;
            b.r = Math.max(11, b.r - dt * 16);
            b.vx += Math.sin(t * 22 + b.z) * 1400 * dt;
            b.vy += Math.cos(t * 19 + b.z) * 1400 * dt;
            b.a = Math.atan2(b.vy, b.vx) + Math.PI / 2;
            if (!calm && Math.random() < .5) stars.push({ x: b.x, y: b.y, vx: -b.vx * .2, vy: -b.vy * .2, c: '#ffffffaa', l: .4 });
          } else {
            b.vy -= 26 * dt; // Gentle helium float
            b.vx += Math.sin(t * 1.2 + b.z) * 28 * dt;
            b.vx *= Math.exp(-dt * .9); b.vy *= Math.exp(-dt * .9);
            b.a = clamp(b.vx * .003, -.35, .35);
          }
          b.x += b.vx * dt; b.y += b.vy * dt;
          if (b.x < b.r) { b.x = b.r; b.vx = Math.abs(b.vx) * .8; }
          if (b.x > W - b.r) { b.x = W - b.r; b.vx = -Math.abs(b.vx) * .8; }
          if (b.y < 64 + b.r) { b.y = 64 + b.r; b.vy = Math.abs(b.vy) * .45; }
          if (b.y > H - 150 - b.r) { b.y = H - 150 - b.r; b.vy = -Math.abs(b.vy) * .6; }
          drawBalloon(c, b.x, b.y, b.r, b.c, b.a, b.whizz <= 0);
        }

        // Floor pump & inflating balloon
        const P = pumpPos();
        // Hose connecting pump to nozzle
        c.strokeStyle = '#33405c'; c.lineWidth = 7; c.lineCap = 'round';
        c.beginPath(); c.moveTo(P.x - 16, P.y + 8); c.quadraticCurveTo(P.x + 25, P.y + 34, P.x + 68, P.y - 42); c.stroke();
        // Pump cylinder
        c.fillStyle = '#dc3f38';
        c.beginPath(); c.roundRect(P.x - 62, P.y - 54, 42, 72, 10); c.fill();
        c.fillStyle = '#ffd66b'; c.fillRect(P.x - 74, P.y + 12, 66, 12);
        // Handle plunger
        const hy = P.y - 98 + pumpDown * 36;
        c.strokeStyle = '#cbd6e6'; c.lineWidth = 9;
        c.beginPath(); c.moveTo(P.x - 41, P.y - 54); c.lineTo(P.x - 41, hy); c.stroke();
        c.fillStyle = '#1d2350';
        c.beginPath(); c.roundRect(P.x - 76, hy - 10, 70, 18, 9); c.fill();

        // Current balloon on nozzle
        drawBalloon(c, P.x + 68, P.y - 54 - curSize, curSize, COLS[curCol], Math.sin(t * 4) * .04, false);

        // Pop sparks
        stars = stars.filter((s) => (s.l -= dt) > 0);
        for (const s of stars) {
          s.x += s.vx * dt; s.y += s.vy * dt; s.vy += 260 * dt;
          c.globalAlpha = clamp(s.l * 1.4, 0, 1); c.fillStyle = s.c;
          c.beginPath(); c.arc(s.x, s.y, 4.5, 0, TAU); c.fill();
        }
        c.globalAlpha = 1;
      },
    };
  },
};

// 6. Cloud Sculptor
export const cloudSculptor = {
  id: 'cloud-sculptor',
  name: 'Cloud Sculptor',
  cat: 'squish',
  how: 'Drag fluffy clouds to stretch and sculpt them! Tap empty sky to puff new puffs, or make a raincloud for a rainbow.',
  icon: svg('<rect x="4" y="4" width="40" height="40" rx="10" fill="#ff9e82"/><path d="M12 32h24a7 7 0 0 0 1-14 10 10 0 0 0-19-3 7 7 0 0 0-6 17z" fill="#fff8f0"/><path d="M16 37v3M24 37v4M32 37v3" stroke="#7ce0ff" stroke-width="2.5" stroke-linecap="round"/>'),
  make(w, hh) {
    const SKIES = [
      { name: 'Golden Hour', top: '#4a54a8', mid: '#f08ea8', bot: '#ffe09e' },
      { name: 'Daydream', top: '#3a9ce8', mid: '#8cd8ff', bot: '#e8f8ff' },
      { name: 'Cotton Candy', top: '#7858c8', mid: '#ff96ce', bot: '#ffd69a' },
    ];
    const TINTS = [
      { name: 'Snowy', fill: '#ffffff', sh: '#d6e2f5' },
      { name: 'Peach', fill: '#fff0e6', sh: '#f5b4a4' },
      { name: 'Storm', fill: '#cfd8eb', sh: '#7e8ea8' },
    ];
    let W = w, H = hh, skyIdx = 0, tintIdx = 0, puffs = [], held = null, rain = [], rainbow = 0, t = 0;
    const seed = () => {
      puffs = [];
      const cx = W / 2, cy = (H - 120) * .46;
      for (const [ox, oy, r] of [[-70, 12, 46], [-24, -14, 58], [32, -8, 54], [80, 14, 42], [6, 18, 46]]) {
        puffs.push({ x: cx + ox, y: cy + oy, r, vx: 0, vy: 0, tint: 0, z: rnd(0, 6) });
      }
    };
    seed();
    const addPuff = (x, y) => {
      if (puffs.length > 48) puffs.shift();
      puffs.push({ x, y, r: rnd(30, 54), vx: 0, vy: 0, tint: tintIdx, z: rnd(0, 6) });
      sfx('pop', { vol: .4, rate: rnd(.7, 1.05) });
      if (tintIdx === 2) rainbow = Math.min(1, rainbow + .45);
    };
    return {
      get tools() {
        return [
          [`Cloud: ${TINTS[tintIdx].name}`, () => { tintIdx = (tintIdx + 1) % TINTS.length; sfx('fill', { vol: .45 }); }],
          [`Sky: ${SKIES[skyIdx].name}`, () => { skyIdx = (skyIdx + 1) % SKIES.length; sfx('magic', { vol: .45 }); }],
          ['Clear Sky', () => { puffs = []; rainbow = 0; sfx('whoosh', { vol: .4 }); }],
        ];
      },
      size(a, b) { W = a; H = b; },
      down(x, y) {
        const hit = puffs.findLast((p) => Math.hypot(p.x - x, p.y - y) < p.r * 1.15);
        if (hit) {
          held = { p: hit, ox: hit.x - x, oy: hit.y - y };
          sfx('squish', { vol: .3, rate: rnd(.8, 1.2) });
        } else {
          addPuff(x, y);
        }
      },
      move(x, y) {
        if (held) {
          const tx = x + held.ox, ty = y + held.oy;
          held.p.vx = (tx - held.p.x) * 14; held.p.vy = (ty - held.p.y) * 14;
          held.p.x = tx; held.p.y = ty;
          // Gently pull neighboring cloud puffs like soft cotton!
          for (const o of puffs) {
            if (o === held.p) continue;
            const d = Math.hypot(o.x - held.p.x, o.y - held.p.y);
            if (d < held.p.r + o.r + 36) { o.x += held.p.vx * .018; o.y += held.p.vy * .018; }
          }
        }
      },
      up() { held = null; },
      draw(c, _, __, dt) {
        t += dt;
        const S = SKIES[skyIdx];
        const bg = c.createLinearGradient(0, 0, 0, H);
        bg.addColorStop(0, S.top); bg.addColorStop(.55, S.mid); bg.addColorStop(1, S.bot);
        c.fillStyle = bg; c.fillRect(0, 0, W, H);

        // Rainbow arc when storm clouds rain!
        if (rainbow > .02) {
          rainbow = Math.max(0, rainbow - dt * .04);
          const cols = ['#ff5a7a', '#ffa242', '#ffe252', '#52e092', '#4cc4ff', '#9c7cff'];
          c.save(); c.globalAlpha = rainbow * .55;
          cols.forEach((col, i) => {
            c.strokeStyle = col; c.lineWidth = 10;
            c.beginPath(); c.arc(W * .5, H - 80, Math.min(W, H) * .48 - i * 10, Math.PI, TAU); c.stroke();
          });
          c.restore();
        }

        // Gentle drift & storm rain
        for (const p of puffs) {
          if (held?.p !== p) {
            p.x += (p.vx + 4) * dt; p.y += (p.vy + Math.sin(t + p.z) * 5) * dt;
            p.vx *= Math.exp(-dt * 4); p.vy *= Math.exp(-dt * 4);
            if (p.x > W + p.r + 30) p.x = -p.r - 20;
          }
          if (p.tint === 2 && Math.random() < dt * 8 && rain.length < 120) {
            rain.push({ x: p.x + rnd(-p.r * .7, p.r * .7), y: p.y + p.r * .5, vy: rnd(220, 340), l: 1.4 });
            rainbow = Math.min(1, rainbow + dt * .25);
          }
        }
        // Rain drops
        rain = rain.filter((r) => (r.l -= dt) > 0 && r.y < H - 105);
        c.strokeStyle = '#9fe2ffaa'; c.lineWidth = 2.4; c.lineCap = 'round';
        for (const r of rain) {
          r.y += r.vy * dt;
          c.beginPath(); c.moveTo(r.x, r.y); c.lineTo(r.x - 2, r.y + 11); c.stroke();
        }
        // Shadow pass first so all overlapping puffs merge into one unified fluffy cloud!
        for (const p of puffs) {
          c.fillStyle = TINTS[p.tint].sh;
          c.beginPath(); c.arc(p.x, p.y + p.r * .2, p.r * .98, 0, TAU); c.fill();
        }
        for (const p of puffs) {
          c.fillStyle = TINTS[p.tint].fill;
          c.beginPath(); c.arc(p.x, p.y, p.r, 0, TAU); c.fill();
        }
      },
    };
  },
};

// 7. Googly Stamps & Stickers
export const stampEyes = {
  id: 'stamp-eyes',
  name: 'Googly Stamps',
  cat: 'fun',
  how: 'Stamp colourful shapes and slap Googly Eyes on them! Move your finger and every single eye watches you.',
  icon: svg('<rect x="5" y="5" width="38" height="38" rx="9" fill="#fff6d8" stroke="#f3ae22" stroke-width="2.5"/><circle cx="17" cy="23" r="8" fill="#fff" stroke="#1d2350" stroke-width="2"/><circle cx="31" cy="23" r="8" fill="#fff" stroke="#1d2350" stroke-width="2"/><circle cx="19" cy="24" r="4" fill="#1d2350"/><circle cx="33" cy="24" r="4" fill="#1d2350"/><path d="M18 35q6 5 12 0" stroke="#dc3f38" stroke-width="2.8" fill="none" stroke-linecap="round"/>'),
  make(w, hh) {
    const STAMPS = ['eyes', 'star', 'heart', 'cloud', 'donut', 'crown', 'smile'];
    const COLS = ['#ff5fa8', '#ff9438', '#ffd66b', '#44d68c', '#3fb6ff', '#a878ff'];
    let W = w, H = hh, kind = 0, colIdx = 0, items = [], mx = w / 2, my = hh / 2, t = 0;
    const seed = () => {
      const cx = W / 2, cy = (H - 120) * .46;
      items = [
        { k: 'cloud', x: cx - 80, y: cy, r: 44, c: '#7cd8ff', rot: -.08, pop: 1 },
        { k: 'eyes', x: cx - 94, y: cy - 6, r: 16, c: '#fff', rot: 0, pop: 1, vx: 0, vy: 0, px: 0, py: 0 },
        { k: 'eyes', x: cx - 64, y: cy - 6, r: 16, c: '#fff', rot: 0, pop: 1, vx: 0, vy: 0, px: 0, py: 0 },
        { k: 'star', x: cx + 78, y: cy - 10, r: 42, c: '#ffd66b', rot: .15, pop: 1 },
        { k: 'eyes', x: cx + 66, y: cy - 14, r: 14, c: '#fff', rot: 0, pop: 1, vx: 0, vy: 0, px: 0, py: 0 },
        { k: 'eyes', x: cx + 92, y: cy - 14, r: 14, c: '#fff', rot: 0, pop: 1, vx: 0, vy: 0, px: 0, py: 0 },
      ];
    };
    seed();
    const jiggleAll = () => {
      for (const it of items) {
        it.pop = 1.35;
        if (it.k === 'eyes') { it.vx = rnd(-14, 14); it.vy = rnd(-14, 14); }
      }
      sfx('boing', { vol: .5, rate: 1.2 });
    };
    const stampAt = (x, y) => {
      const k = STAMPS[kind];
      if (k === 'eyes') {
        // Slap a pair of googly eyes!
        const r = rnd(14, 21);
        for (const s of [-1, 1]) {
          items.push({ k: 'eyes', x: x + s * r * .95, y, r, c: '#fff', rot: 0, pop: 1.4, vx: rnd(-9, 9), vy: rnd(-9, 9), px: 0, py: 0 });
        }
        sfx('pop', { vol: .6, rate: rnd(1.05, 1.35) });
      } else {
        items.push({ k, x, y, r: rnd(34, 48), c: COLS[colIdx++ % COLS.length], rot: rnd(-.28, .28), pop: 1.4 });
        sfx('stamp', { vol: .55, rate: rnd(.9, 1.2) });
      }
      if (items.length > 90) items.splice(0, 2);
    };
    return {
      get tools() {
        return [
          [`Stamp: ${STAMPS[kind]}`, () => { kind = (kind + 1) % STAMPS.length; sfx('click-switch'); }],
          ['Wiggle Eyes!', jiggleAll],
          ['Fresh Page', () => { items = []; sfx('page', { vol: .5 }); }],
        ];
      },
      size(a, b) { W = a; H = b; },
      hover(x, y) { mx = x; my = y; },
      down(x, y) {
        mx = x; my = y;
        // Tray selector along bottom above shelf
        const py = H - 144, gap = Math.min(54, (W - 32) / STAMPS.length), sx = W / 2 - ((STAMPS.length - 1) * gap) / 2;
        for (let i = 0; i < STAMPS.length; i++) {
          if (Math.hypot(x - (sx + i * gap), y - py) < 24) { kind = i; sfx('tap', { vol: .5 }); return; }
        }
        stampAt(x, y);
      },
      move(x, y) { mx = x; my = y; },
      draw(c, _, __, dt) {
        t += dt;
        // Cream scrapbook paper with faint polka dots
        c.fillStyle = '#fff9ec'; c.fillRect(0, 0, W, H);
        c.fillStyle = '#f2e4c8';
        for (let y = 26; y < H - 120; y += 36) for (let x = 26; x < W; x += 36) { c.beginPath(); c.arc(x, y, 2.2, 0, TAU); c.fill(); }

        // Draw stamps first, then eyes on top so googly eyes always pop!
        const drawItem = (it) => {
          it.pop += (1 - it.pop) * Math.min(1, dt * 12);
          c.save(); c.translate(it.x, it.y); c.rotate(it.rot); c.scale(it.pop, it.pop);
          if (it.k === 'eyes') {
            const dx = mx - it.x, dy = my - it.y, d = Math.hypot(dx, dy) || 1;
            const wantX = (dx / d) * Math.min(1, d / 90) * it.r * .42;
            const wantY = (dy / d) * Math.min(1, d / 90) * it.r * .42;
            it.vx += ((wantX - it.px) * 140 - it.vx * 8) * dt;
            it.vy += ((wantY - it.py) * 140 - it.vy * 8) * dt;
            it.px += it.vx * dt; it.py += it.vy * dt;
            const pr = Math.hypot(it.px, it.py);
            if (pr > it.r * .46) { it.px *= (it.r * .46) / pr; it.py *= (it.r * .46) / pr; }
            c.fillStyle = '#0003'; c.beginPath(); c.arc(2, 3, it.r, 0, TAU); c.fill();
            c.fillStyle = '#fff'; c.strokeStyle = '#1d2350'; c.lineWidth = 2.4;
            c.beginPath(); c.arc(0, 0, it.r, 0, TAU); c.fill(); c.stroke();
            c.fillStyle = '#1d2350'; c.beginPath(); c.arc(it.px, it.py, it.r * .48, 0, TAU); c.fill();
            c.fillStyle = '#fff'; c.beginPath(); c.arc(it.px - it.r * .16, it.py - it.r * .16, it.r * .16, 0, TAU); c.fill();
          } else if (it.k === 'donut') {
            c.fillStyle = '#e8ad6a'; c.beginPath(); c.arc(0, 0, it.r, 0, TAU); c.fill();
            c.fillStyle = it.c; c.beginPath(); c.arc(0, 0, it.r * .84, 0, TAU); c.fill();
            c.fillStyle = '#fff9ec'; c.beginPath(); c.arc(0, 0, it.r * .34, 0, TAU); c.fill();
          } else if (it.k === 'crown') {
            c.fillStyle = it.c;
            c.beginPath(); c.moveTo(-it.r * .8, it.r * .5); c.lineTo(-it.r * .9, -it.r * .4); c.lineTo(-it.r * .35, 0); c.lineTo(0, -it.r * .75); c.lineTo(it.r * .35, 0); c.lineTo(it.r * .9, -it.r * .4); c.lineTo(it.r * .8, it.r * .5); c.closePath(); c.fill();
          } else if (it.k === 'smile') {
            c.strokeStyle = it.c; c.lineWidth = 6; c.lineCap = 'round';
            c.beginPath(); c.arc(0, -it.r * .1, it.r * .55, .25, Math.PI - .25); c.stroke();
          } else {
            c.fillStyle = it.c; shape(c, it.k, it.r);
          }
          c.restore();
        };
        for (const it of items) if (it.k !== 'eyes') drawItem(it);
        for (const it of items) if (it.k === 'eyes') drawItem(it);

        // Stamp tray pills above bottom shelf
        const py = H - 144, gap = Math.min(54, (W - 32) / STAMPS.length), sx = W / 2 - ((STAMPS.length - 1) * gap) / 2;
        for (let i = 0; i < STAMPS.length; i++) {
          const px = sx + i * gap, on = i === kind, nm = STAMPS[i];
          c.fillStyle = on ? '#ffd66b' : '#ffffffea';
          c.strokeStyle = on ? '#1d2350' : '#d8cbb0'; c.lineWidth = 2.5;
          c.beginPath(); c.arc(px, py, 21, 0, TAU); c.fill(); c.stroke();
          c.save(); c.translate(px, py);
          if (nm === 'eyes') {
            c.fillStyle = '#fff'; c.strokeStyle = '#1d2350'; c.lineWidth = 1.6;
            c.beginPath(); c.arc(-6, 0, 6, 0, TAU); c.arc(6, 0, 6, 0, TAU); c.fill(); c.stroke();
            c.fillStyle = '#1d2350'; c.beginPath(); c.arc(-5, 1, 2.8, 0, TAU); c.arc(7, 1, 2.8, 0, TAU); c.fill();
          } else if (nm === 'donut') {
            c.fillStyle = '#ff5fa8'; c.beginPath(); c.arc(0, 0, 11, 0, TAU); c.fill();
            c.fillStyle = '#fff'; c.beginPath(); c.arc(0, 0, 4.5, 0, TAU); c.fill();
          } else if (nm === 'crown') {
            c.fillStyle = '#f3ae22'; c.beginPath(); c.moveTo(-10, 7); c.lineTo(-11, -5); c.lineTo(-4, 1); c.lineTo(0, -9); c.lineTo(4, 1); c.lineTo(11, -5); c.lineTo(10, 7); c.closePath(); c.fill();
          } else if (nm === 'smile') {
            c.strokeStyle = '#dc3f38'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.arc(0, -2, 8, .3, Math.PI - .3); c.stroke();
          } else {
            c.fillStyle = COLS[i % COLS.length]; shape(c, nm, 11);
          }
          c.restore();
        }
        void t;
      },
    };
  },
};
