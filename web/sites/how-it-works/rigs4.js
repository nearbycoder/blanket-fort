// Cutaway machines pack 4: Flight, Space & Optics (7 machines).
import { clamp } from '/shared/fort.js';
import { ink, T, line, ball, box, label, gear, hyp, sin, cos, pi, mixc, arrow, smooth, fluff } from './helpers.js';

export const RIGS4 = {
  rocket: {
    name: 'Rocket engine', col: '#1e2246', pad: 8, tip: 'Tap to ignite or slide the fuel pumps up',
    steps: [
      'Rockets carry both fuel and liquid oxygen in giant tanks, because there is no air in space to burn with!',
      'Spinning turbopumps squirt fuel and oxygen together into the combustion chamber.',
      'A spark lights the mix. It burns fiercely into super-hot gas that tries to expand hugely.',
      'The bell-shaped nozzle squeezes and aims the hot gas downwards at tremendous speed.',
      'Throwing gas down pushes the rocket up with an equal and opposite push. Blast off!',
    ],
    knobs: [['throttle', 'Fuel pumps', 0, 1, .02]],
    start: () => ({ throttle: .5, fire: false, alt: 0, t: 0, sparks: [], spin: 0 }),
    tap(s, x, y, snd) {
      s.fire = !s.fire;
      if (s.fire) { s.throttle = Math.max(.65, s.throttle); snd('rocket', { vol: .6 }); }
      else snd('click-switch');
    },
    demo(s, t) { s.fire = true; s.throttle = .55 + sin(t * .8) * .35; },
    step: (s) => (!s.fire || s.throttle < .08 ? 0 : s.throttle > .72 ? 4 : 1 + Math.floor(s.t / 3) % 3),
    draw(c, s, dt, snd) {
      s.t += dt;
      const pwr = s.fire ? s.throttle : 0;
      if (pwr > .1) { s.spin += dt * (4 + pwr * 18); s.alt += dt * pwr * 28; }
      if (pwr > .75 && Math.floor(s.t * 1.2) !== s.w) { s.w = Math.floor(s.t * 1.2); snd?.('whoosh', { vol: .2, rate: .8 }); }
      // twinkling stars scrolling downward
      for (let i = 0; i < 24; i++) {
        const sx = (i * 37) % 116 - 8, sy = ((i * 23 + s.alt * (1 + (i % 3) * .4)) % 120) - 10;
        ball(c, sx, sy, i % 4 ? .65 : 1.1, '#fff9');
      }
      const wob = pwr > .1 ? sin(s.t * 45) * pwr * .8 : 0;
      c.save(); c.translate(wob, 0);
      // rocket fins & cutaway nose/body
      c.fillStyle = '#dc3f38';
      c.beginPath(); c.moveTo(31, 62); c.lineTo(18, 78); c.lineTo(31, 74); c.fill();
      c.beginPath(); c.moveTo(69, 62); c.lineTo(82, 78); c.lineTo(69, 74); c.fill();
      c.fillStyle = '#eef2ff';
      c.beginPath(); c.moveTo(50, 4); c.quadraticCurveTo(69, 18, 69, 32); c.lineTo(69, 74); c.lineTo(31, 74); c.lineTo(31, 32); c.quadraticCurveTo(31, 18, 50, 4); c.fill();
      // cutaway interior dark bay
      box(c, 34, 24, 32, 48, 4, '#151936');
      // left fuel tank (orange) + right oxidiser tank (icy blue)
      box(c, 36, 26, 13, 22, 4, '#ff8a3a'); label(c, 'fuel', 42.5, 38, ink);
      box(c, 51, 26, 13, 22, 4, '#5fd0ff'); label(c, 'O₂', 57.5, 38, ink);
      // feed pipes & spinning turbopumps
      line(c, [[42.5, 48], [42.5, 57], [47, 61]], 2.2, '#ff8a3a');
      line(c, [[57.5, 48], [57.5, 57], [53, 61]], 2.2, '#5fd0ff');
      gear(c, 42.5, 54, 3.6, 6, s.spin, '#ffd66b', '#dc3f38');
      gear(c, 57.5, 54, 3.6, 6, -s.spin, '#ffd66b', '#3f9fdc');
      // fuel/O2 droplets flowing into chamber
      if (pwr > .05) {
        for (let i = 0; i < 4; i++) {
          const f = (s.t * (2 + pwr * 4) + i / 4) % 1;
          ball(c, 42.5 + f * 4.5, 49 + f * 12, 1.1, '#ffe27a');
          ball(c, 57.5 - f * 4.5, 49 + f * 12, 1.1, '#d4f4ff');
        }
      }
      // combustion chamber & bell nozzle
      c.fillStyle = '#59607f';
      c.beginPath(); c.moveTo(43, 59); c.lineTo(57, 59); c.lineTo(55, 70); c.lineTo(63, 82); c.lineTo(37, 82); c.lineTo(45, 70); c.closePath(); c.fill();
      c.fillStyle = pwr > .05 ? mixc([255, 130, 40], [255, 250, 200], pwr) : '#2a2f52';
      c.beginPath(); c.arc(50, 65, 5.4, 0, T); c.fill();
      // fiery exhaust plume
      if (pwr > .05) {
        const fl = 14 + pwr * 26 + sin(s.t * 36) * 3;
        for (const [k, col] of [[1, '#ff5a2a'], [.68, '#ffb02a'], [.36, '#fff6be']]) {
          c.fillStyle = col;
          c.beginPath(); c.moveTo(50 - 11 * k, 82); c.quadraticCurveTo(50 - 8 * k, 82 + fl * .6 * k, 50, 82 + fl * k); c.quadraticCurveTo(50 + 8 * k, 82 + fl * .6 * k, 50 + 11 * k, 82); c.fill();
        }
        arrow(c, 12, 54, 12, 54 - pwr * 24, 2.2, '#7dff9a'); label(c, 'thrust', 12, 62, '#7dff9a');
        arrow(c, 88, 60, 88, 60 + pwr * 22, 2.2, '#ff8a5a'); label(c, 'gas push', 88, 55, '#ffd0b0');
      } else {
        box(c, 26, 86, 48, 10, 5, '#ffd66b'); label(c, 'tap to ignite!', 50, 92.6, ink);
      }
      c.restore();
    },
  },

  parachute: {
    name: 'Parachute', col: '#2b6b9a', pad: 8, tip: 'Tap to drop, then tap again to pull the ripcord',
    steps: [
      'Gravity pulls our falling explorer downwards, making them speed up every second.',
      'Pull the ripcord! A tiny pilot chute catches the rushing wind and tugs the main canopy out.',
      'Air fills the wide curved dome, inflating it big like an upside-down umbrella.',
      'To keep falling, the wide canopy must shove heaps of air out of its way. That upward push is air drag!',
      'Upward air drag soon balances gravity, drifting our explorer gently down to a soft landing.',
    ],
    knobs: [['size', 'Canopy size', .5, 1.3, .05]],
    start: () => ({ phase: 0, y: 20, vy: 0, open: 0, size: 1, t: 0, sky: 0 }),
    tap(s, x, y, snd) {
      if (s.phase === 0) { s.phase = 1; s.y = 22; s.vy = 10; s.open = 0; snd('jump'); }
      else if (s.phase === 1) { s.phase = 2; snd('whoosh'); snd('open', { vol: .6 }); }
      else { s.phase = 0; s.y = 20; s.vy = 0; s.open = 0; snd('swoosh-in', { vol: .5 }); }
    },
    demo(s, t) {
      const m = t % 8;
      if (m < .4 && s.phase !== 1) { s.phase = 1; s.y = 22; s.vy = 10; s.open = 0; }
      if (m > 2.2 && s.phase === 1) s.phase = 2;
    },
    step: (s) => (s.phase === 0 ? 0 : s.phase === 1 ? 0 : s.phase === 3 ? 4 : s.open < .55 ? 1 : s.open < .92 ? 2 : 3),
    draw(c, s, dt, snd) {
      s.t += dt;
      if (s.phase === 1) {
        s.vy = Math.min(46, s.vy + 22 * dt);
        s.y += s.vy * dt * .35;
        s.sky += s.vy * dt;
        if (s.y > 76) { s.phase = 2; snd?.('whoosh', { vol: .5 }); } // auto-open safely before ground!
      } else if (s.phase === 2) {
        s.open = Math.min(1, s.open + dt * 2.2);
        const terminal = 14 / s.size;
        s.vy += (terminal - s.vy) * Math.min(1, dt * 4.5);
        s.y += s.vy * dt * .32;
        s.sky += s.vy * dt;
        if (s.y >= 80) { s.y = 80; s.vy = 0; s.phase = 3; snd?.('land', { vol: .7 }); }
      }
      // passing clouds
      for (let i = 0; i < 6; i++) {
        const cx = (i * 29 + 12) % 100, cy = ((i * 27 - s.sky * .8) % 110 + 110) % 110 - 10;
        c.fillStyle = '#ffffff44'; c.beginPath(); c.ellipse(cx, cy, 12, 4.5, 0, 0, T); c.fill();
      }
      // meadow ground appearing near landing
      const gy = s.phase === 3 ? 86 : 94 + Math.max(0, 56 - s.y) * .8;
      box(c, -40, gy, 180, 40, 0, '#4fb868');
      // explorer position
      const px = 50 + (s.phase === 2 ? sin(s.t * 2.6) * 5 : 0), py = s.y;
      // rushing air streaks upward when falling
      if (s.phase === 1 || s.phase === 2) {
        for (let i = 0; i < 10; i++) {
          const ax = 12 + i * 8.5, ay = ((i * 19 - s.sky * 1.8) % 100 + 100) % 100;
          line(c, [[ax, ay], [ax, ay - (s.phase === 1 ? 8 : 4)]], .8, '#ffffff66');
        }
      }
      // parachute canopy & shroud lines
      if (s.open > .02) {
        const w = 24 * s.size * s.open, h = 15 * s.size * s.open, cy = py - 24 * s.open - 6;
        // shroud lines
        for (let i = -2; i <= 2; i++) line(c, [[px, py - 4], [px + i * w * .45, cy]], .7, '#fff');
        // striped dome canopy
        const cols = ['#dc3f38', '#fff7e2', '#ffd66b', '#fff7e2', '#dc3f38'];
        for (let i = 0; i < 5; i++) {
          const a0 = pi + i * pi / 5, a1 = pi + (i + 1) * pi / 5;
          c.fillStyle = cols[i]; c.beginPath(); c.moveTo(px, cy);
          c.ellipse(px, cy, w, h, 0, a0, a1); c.closePath(); c.fill();
        }
        // trapped air drag arrows pushing up inside canopy
        if (s.phase === 2) {
          for (const dx of [-w * .45, 0, w * .45]) arrow(c, px + dx, cy + 9, px + dx, cy + 1, 1.3, '#7dff9a');
          label(c, 'air drag', px, cy - h - 3, '#caffd6');
        }
      }
      // cute bunny astronaut with backpack
      box(c, px - 5.5, py - 6, 4, 7, 1.5, '#dc3f38');
      fluff(c, px, py - 2, .95, '#fff7e2', s.phase === 1 ? .7 : .1);
      // gravity arrow
      if (s.phase === 1 || s.phase === 2) {
        arrow(c, px + 14, py - 2, px + 14, py + 12, 1.6, '#ff8a5a');
        label(c, 'gravity', px + 24, py + 8, '#ffd0b0');
      }
      // prompt pill
      box(c, 22, 87, 56, 10, 5, '#fff7e2');
      label(c, s.phase === 0 ? 'tap to jump!' : s.phase === 1 ? 'tap: pull ripcord!' : s.phase === 2 ? 'floating gently...' : 'tap to jump again', 50, 93.4, ink);
    },
  },

  balloon: {
    name: 'Hot air balloon', col: '#356c9e', pad: 8, tip: 'Hold to fire the burner and heat the air inside',
    steps: [
      'Cool air inside the balloon is just as packed and heavy as outside air, so it stays on the ground.',
      'Pull the burner! A bright propane flame heats the air inside the huge nylon envelope.',
      'Warm air molecules zoom faster and spread apart, pushing extra air right out the open bottom.',
      'With fewer molecules inside, the warm air is lighter than the cool air around it.',
      'Heavier outside air pushes underneath and buoys the balloon gently into the sky!',
    ],
    knobs: [['heat', 'Burner heat', 0, 1, .02]],
    start: () => ({ heat: .2, press: false, temp: 20, alt: 0, t: 0, whoosh: 0 }),
    down(s) { s.press = true; },
    up(s) { s.press = false; },
    tap(s, x, y, snd) { s.heat = s.heat > .5 ? .1 : .85; snd('whoosh', { vol: .45 }); },
    demo(s, t) { s.heat = .5 + sin(t * .7) * .45; },
    step: (s) => (s.temp < 35 ? 0 : s.alt > 22 ? 4 : s.temp > 72 ? 3 : s.press || s.heat > .4 ? 1 : 2),
    draw(c, s, dt, snd) {
      s.t += dt;
      const burner = s.press ? 1 : s.heat;
      if (burner > .55 && Math.floor(s.t * 1.4) !== s.whoosh) { s.whoosh = Math.floor(s.t * 1.4); snd?.('whoosh', { vol: .2, rate: .7 }); }
      const targetTemp = 20 + burner * 85;
      s.temp += (targetTemp - s.temp) * Math.min(1, dt * 1.1);
      const hot = clamp((s.temp - 20) / 85, 0, 1);
      const targetAlt = clamp((hot - .32) * 52, 0, 32);
      s.alt += (targetAlt - s.alt) * Math.min(1, dt * 1.6);
      // hills & sky scrolling gently with altitude
      const groundY = 86 + s.alt * .9;
      c.fillStyle = '#5fb884'; c.beginPath(); c.moveTo(-40, 120); c.lineTo(-40, groundY); c.quadraticCurveTo(25, groundY - 12, 60, groundY - 2); c.quadraticCurveTo(95, groundY + 6, 140, groundY - 8); c.lineTo(140, 120); c.fill();
      for (let i = 0; i < 4; i++) {
        c.fillStyle = '#ffffff40'; c.beginPath(); c.ellipse(15 + i * 28, 14 + (i % 2) * 14 + s.alt * .6, 12, 4.5, 0, 0, T); c.fill();
      }
      // cool dense outside air molecules
      for (let i = 0; i < 20; i++) {
        const x = (i * 19 + 4) % 94 + 3, y = (i * 23 + 8) % 82 + 4;
        if (hyp(x - 50, y - (44 - s.alt * .5)) > 25) {
          ball(c, x + sin(s.t * 2 + i) * 1.2, y + cos(s.t * 2 + i) * 1.2, 1.1, '#a8dcffaa');
        }
      }
      // balloon body
      const by = 44 - s.alt * .55;
      c.save(); c.translate(50, by);
      // outer envelope
      c.fillStyle = '#dc3f38';
      c.beginPath(); c.arc(0, -4, 24, pi * .82, pi * 2.18); c.lineTo(9, 20); c.lineTo(-9, 20); c.closePath(); c.fill();
      // cutaway window inside balloon
      c.fillStyle = mixc([180, 224, 250], [255, 198, 140], hot);
      c.beginPath(); c.arc(0, -4, 19.5, pi * .85, pi * 2.15); c.lineTo(7, 19); c.lineTo(-7, 19); c.closePath(); c.fill();
      // inside air molecules: FEWER and FASTER when hot!
      const count = Math.round(18 - hot * 10), spd = 1.6 + hot * 7;
      for (let i = 0; i < count; i++) {
        const mx = sin(s.t * spd + i * 2.3) * 13, my = -4 + cos(s.t * spd * 1.1 + i * 1.7) * 13;
        ball(c, mx, my, 1.2, mixc([60, 140, 220], [255, 80, 40], hot));
      }
      // spilling molecules out open mouth when heating
      if (burner > .45) {
        for (let i = 0; i < 3; i++) {
          const f = (s.t * 1.5 + i / 3) % 1;
          ball(c, (i - 1) * 5, 18 + f * 9, 1.1, `rgba(255,140,80,${1 - f})`);
        }
      }
      // burner & flame
      box(c, -3.5, 22, 7, 3, 1, '#59607f');
      if (burner > .12) {
        const fl = 5 + burner * 11 + sin(s.t * 32) * 1.5;
        c.fillStyle = '#ff7a2a'; c.beginPath(); c.moveTo(-3, 22); c.lineTo(0, 22 - fl); c.lineTo(3, 22); c.fill();
        c.fillStyle = '#fff3a0'; c.beginPath(); c.moveTo(-1.6, 22); c.lineTo(0, 22 - fl * .65); c.lineTo(1.6, 22); c.fill();
      }
      // basket & ropes
      line(c, [[-6, 20], [-6, 29]], .8, '#ffd66b'); line(c, [[6, 20], [6, 29]], .8, '#ffd66b');
      box(c, -8, 29, 16, 10, 2, '#c98f5a');
      fluff(c, 0, 28, .55, '#ffd3e6', hot * .5);
      c.restore();
      label(c, `${Math.round(s.temp)}°C`, 14, 18, '#ffd66b');
      label(c, hot > .45 ? 'fewer molecules = lighter!' : 'cool air = heavy', 50, 96);
    },
  },

  periscope: {
    name: 'Periscope', col: '#1d5669', pad: 8, tip: 'Drag the periscope up above the waves',
    steps: [
      'Raise the periscope tube above the waves so its top window can peek at the sunlit sea.',
      'Light bounces off the sailboat and travels in straight lines into the top window.',
      'A silver mirror tilted at 45 degrees bounces the sideways light straight down the tube.',
      'At the bottom, a second 45-degree mirror turns the downward light sideways again.',
      'The light reaches your eye right side up, letting you peek over walls or waves!',
    ],
    knobs: [['up', 'Raise tube', 0, 1, .02]],
    start: () => ({ up: .75, t: 0, boat: 0, grab: false }),
    down(s, x) { if (x > 28 && x < 74) s.grab = true; },
    move(s, x, y) { if (s.grab) s.up = clamp(1 - (y - 14) / 36, 0, 1); },
    tap(s, x, y, snd) { s.grab = false; s.up = s.up > .5 ? .1 : .9; snd(s.up > .5 ? 'open' : 'splash', { vol: .5 }); },
    up(s) { s.grab = false; },
    demo(s, t) { s.up = .5 + sin(t * .8) * .45; },
    step: (s) => (s.up < .42 ? 0 : 1 + Math.floor(s.t / 3.2) % 4),
    draw(c, s, dt) {
      s.t += dt;
      // sky, sea waves, sailboat above
      box(c, -40, -20, 180, 52, 0, '#9be0ff');
      box(c, -40, 32, 180, 90, 0, '#164d68');
      c.strokeStyle = '#d4f4ff'; c.lineWidth = 1.6; c.beginPath();
      for (let x = -20; x <= 120; x += 5) c.lineTo(x, 32 + sin(s.t * 3 + x * .2) * 1.5);
      c.stroke();
      // sailboat on left surface
      const bx = 16 + sin(s.t * 1.2) * 3, by = 30 + sin(s.t * 3) * 1;
      c.fillStyle = '#dc3f38'; c.beginPath(); c.moveTo(bx - 10, by); c.lineTo(bx + 10, by); c.lineTo(bx + 6, by + 5); c.lineTo(bx - 6, by + 5); c.fill();
      line(c, [[bx, by], [bx, by - 16]], 1.2, '#8a5a34');
      c.fillStyle = '#fff7e2'; c.beginPath(); c.moveTo(bx + 1, by - 15); c.lineTo(bx + 10, by - 2); c.lineTo(bx + 1, by - 2); c.fill();
      // cutaway periscope Z-tube that moves up and down
      const topY = 40 - s.up * 26, botY = 78;
      // outer metal casing
      c.fillStyle = '#59607f';
      c.beginPath(); c.roundRect(38, topY - 7, 22, 14, 3); c.fill();
      c.beginPath(); c.roundRect(45, topY - 4, 15, botY - topY + 12, 3); c.fill();
      c.beginPath(); c.roundRect(45, botY - 7, 25, 14, 3); c.fill();
      // dark cutaway interior
      box(c, 40, topY - 5, 18, 10, 2, '#151c36');
      box(c, 47, topY - 2, 11, botY - topY + 6, 1, '#151c36');
      box(c, 47, botY - 5, 21, 10, 2, '#151c36');
      // two 45-degree silver mirrors
      line(c, [[48, topY - 5], [57, topY + 4]], 2.2, '#d4f4ff');
      line(c, [[48, botY - 4], [57, botY + 5]], 2.2, '#d4f4ff');
      label(c, '45°', 65, topY + 2, '#ffd66b');
      label(c, '45°', 39, botY + 3, '#ffd66b');
      // eye looking into eyepiece on right
      c.fillStyle = '#fff'; c.beginPath(); c.ellipse(78, botY, 7, 4.5, 0, 0, T); c.fill();
      ball(c, 75, botY, 2.8, '#3f9fdc'); ball(c, 74.5, botY, 1.3, ink);
      // animated light rays if periscope is above the waves!
      const clear = topY < 29;
      if (clear) {
        c.setLineDash([2.8, 1.8]); c.lineDashOffset = -s.t * 16;
        line(c, [[bx + 6, topY - 2], [50.5, topY - 2], [50.5, botY - 2], [72, botY - 2]], 1.2, '#ffe27a');
        line(c, [[bx + 6, topY + 2], [54.5, topY + 2], [54.5, botY + 2], [72, botY + 2]], 1.2, '#ff8a5a');
        c.setLineDash([]);
      } else {
        label(c, 'underwater! drag up', 50, 14, '#1d2350');
      }
      // mini eyepiece inset showing what the eye sees!
      ball(c, 84, 52, 11, '#ffd66b'); ball(c, 84, 52, 9.6, clear ? '#9be0ff' : '#164d68');
      if (clear) {
        c.save(); c.beginPath(); c.arc(84, 52, 9.5, 0, T); c.clip();
        box(c, 74, 54, 20, 10, 0, '#2a8fc9');
        c.fillStyle = '#dc3f38'; c.beginPath(); c.moveTo(79, 54); c.lineTo(89, 54); c.lineTo(87, 57); c.lineTo(81, 57); c.fill();
        c.fillStyle = '#fff'; c.beginPath(); c.moveTo(84, 46); c.lineTo(89, 53); c.lineTo(84, 53); c.fill();
        c.restore();
      }
      label(c, 'view', 84, 67);
    },
  },

  telescope: {
    name: 'Telescope', col: '#182047', pad: 8, tip: 'Drag the focus tube left and right to sharpen Saturn',
    steps: [
      'Starlight arrives from far away in parallel rays — far too dim for a tiny eye alone.',
      'The big curved objective lens at the front gathers lots of light and bends it inwards.',
      'All the bent rays cross at one focal point inside the tube, making a tiny bright image.',
      'Slide the focus knob so the small eyepiece lens sits right next to that focal point.',
      'The eyepiece bends the rays parallel again, giving your eye a big, sharp close-up planet!',
    ],
    knobs: [['focus', 'Focus knob', 0, 1, .01]],
    start: () => ({ focus: .25, t: 0, sharp: false, grab: false }),
    down(s, x) { if (x > 52) s.grab = true; },
    move(s, x) { if (s.grab) s.focus = clamp((x - 56) / 30, 0, 1); },
    up(s) { s.grab = false; },
    tap(s, x, y, snd) { s.grab = false; s.focus = .58; snd('twinkle', { vol: .6 }); },
    demo(s, t) { s.focus = .58 + sin(t * .9) * .35; },
    step: (s) => {
      const err = Math.abs(s.focus - .58);
      if (err < .07) return 4;
      return Math.floor(s.t / 3.5) % 4;
    },
    draw(c, s, dt, snd) {
      s.t += dt;
      const err = Math.abs(s.focus - .58), isSharp = err < .07;
      if (isSharp && !s.sharp) { s.sharp = true; snd?.('twinkle', { vol: .55 }); }
      if (!isSharp) s.sharp = false;
      // stars
      for (let i = 0; i < 20; i++) ball(c, (i * 31) % 100, (i * 17) % 100, i % 3 ? .6 : 1, '#fff8');
      // distant Saturn on far left
      c.save(); c.translate(10, 44);
      c.strokeStyle = '#ffd66b'; c.lineWidth = 1.4; c.beginPath(); c.ellipse(0, 0, 8, 2.4, -.3, 0, T); c.stroke();
      ball(c, 0, 0, 4, '#ffae5a');
      c.restore();
      // cutaway brass telescope body
      box(c, 24, 28, 44, 32, 3, '#c98f3a'); box(c, 26, 31, 40, 26, 1, '#0e1330');
      // sliding focus drawtube
      const ex = 62 + s.focus * 22; // sweet spot at focus=0.58 => ex=74.8
      box(c, ex - 14, 35, 18, 18, 2, '#ffd66b'); box(c, ex - 12, 37, 14, 14, 1, '#0e1330');
      // objective lens (x=28) and eyepiece lens (x=ex+2)
      c.fillStyle = '#a8e4ffcc'; c.strokeStyle = '#fff'; c.lineWidth = 1;
      c.beginPath(); c.moveTo(28, 31); c.quadraticCurveTo(33, 44, 28, 57); c.quadraticCurveTo(23, 44, 28, 31); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(ex + 2, 37); c.quadraticCurveTo(ex + 5.5, 44, ex + 2, 51); c.quadraticCurveTo(ex - 1.5, 44, ex + 2, 37); c.fill(); c.stroke();
      // focal point inside tube at x=64
      const fp = 64;
      ball(c, fp, 44, 1.4, '#ffd66b');
      // light rays: parallel from left -> focus at x=64 -> diverge to eyepiece -> exit parallel if sharp!
      c.setLineDash([2.6, 1.6]); c.lineDashOffset = -s.t * 14;
      for (const [ry, col] of [[34, '#ffe27a'], [40, '#ffd66b'], [48, '#ffd66b'], [54, '#8fd0ff']]) {
        const yAtEye = 44 + (44 - ry) * ((ex + 2 - fp) / (fp - 28));
        const outSlope = (s.focus - .58) * (ry - 44) * .45;
        line(c, [[6, ry], [28, ry], [fp, 44], [ex + 2, yAtEye], [96, yAtEye + outSlope]], .9, col, 'butt');
      }
      c.setLineDash([]);
      label(c, 'objective', 28, 24); label(c, 'eyepiece', ex + 2, 31);
      // magnified eyepiece view circle at bottom!
      const vx = 50, vy = 81;
      ball(c, vx, vy, 15, isSharp ? '#7dff9a' : '#ffd66b');
      ball(c, vx, vy, 13.6, '#0b0f2a');
      c.save(); c.beginPath(); c.arc(vx, vy, 13.4, 0, T); c.clip();
      const blur = Math.round(err * 12);
      const copies = blur < 1 ? 1 : 5;
      for (let i = 0; i < copies; i++) {
        const ox = copies === 1 ? 0 : (i - 2) * err * 5.5;
        c.globalAlpha = copies === 1 ? 1 : .28;
        c.save(); c.translate(vx + ox, vy);
        c.strokeStyle = '#ffd66b'; c.lineWidth = 2.2; c.beginPath(); c.ellipse(0, 0, 12, 3.6, -.28, 0, T); c.stroke();
        ball(c, 0, 0, 5.8, '#ffae5a');
        c.restore();
      }
      c.restore();
      label(c, isSharp ? 'sharp Saturn!' : 'slide to focus', 80, 84, isSharp ? '#7dff9a' : '#fff');
    },
  },

  lighthouse: {
    name: 'Lighthouse lens', col: '#1b2c4e', pad: 8, tip: 'Tap to close the Fresnel lens around the lamp',
    steps: [
      'A bare lamp shines in every direction, wasting most of its glow up at the clouds and floor.',
      'Close the Fresnel lens! Instead of one giant heavy slab of glass, it uses stepped prism rings.',
      'Each angled glass ring catches stray high and low rays and bends them straight ahead.',
      'All the light packs into one blazing horizontal beam that ships spot miles out at sea!',
      'Clockwork gears slowly spin the lens, giving every lighthouse its own flashing rhythm.',
    ],
    knobs: [['spin', 'Spin speed', 0, 1, .02]],
    start: () => ({ lens: 1, spin: .45, a: 0, t: 0, flash: 0 }),
    tap(s, x, y, snd) { s.lens = 1 - s.lens; snd('click-switch'); },
    demo(s, t) { s.lens = t % 7 > 2.2 ? 1 : 0; s.spin = .5; },
    step: (s) => (!s.lens ? 0 : s.flash > .3 ? 4 : 1 + Math.floor(s.t / 3.4) % 3),
    draw(c, s, dt, snd) {
      s.t += dt;
      s.a += dt * (s.spin * 2.2);
      const sweep = cos(s.a);
      s.flash = Math.max(0, s.flash - dt);
      if (s.lens && sweep > .92 && s.flash < .2 && s.spin > .1) { s.flash = .9; snd?.('chime', { vol: .25, rate: 1.3 }); }
      // night sky & dark sea with bobbing ship on right
      box(c, -40, 74, 180, 40, 0, '#0d1b38');
      c.strokeStyle = '#3f9fdc66'; c.lineWidth = 1.2; c.beginPath();
      for (let x = -20; x <= 120; x += 6) c.lineTo(x, 74 + sin(s.t * 2.4 + x * .2) * 1.2);
      c.stroke();
      // little ship on sea
      const sx = 84, sy = 72 + sin(s.t * 2.4) * 1.2;
      c.fillStyle = s.lens && sweep > .5 ? '#ffd66b' : '#59607f';
      c.beginPath(); c.moveTo(sx - 9, sy); c.lineTo(sx + 9, sy); c.lineTo(sx + 6, sy + 4); c.lineTo(sx - 6, sy + 4); c.fill();
      box(c, sx - 3, sy - 5, 6, 5, 1, '#eef2ff');
      // lighthouse tower on left
      c.fillStyle = '#fff7e2'; c.beginPath(); c.moveTo(16, 60); c.lineTo(40, 60); c.lineTo(44, 96); c.lineTo(12, 96); c.fill();
      c.fillStyle = '#dc3f38'; c.fillRect(14, 70, 28, 9); c.fillRect(13, 86, 30, 8);
      // clockwork gear beneath lantern room
      gear(c, 28, 61, 6, 10, s.a * 3, '#ffd66b', '#1d2350');
      // lantern room dome
      box(c, 12, 54, 32, 6, 2, '#252c4a');
      c.fillStyle = '#dc3f38'; c.beginPath(); c.arc(28, 18, 15, pi, T); c.fill();
      // rays & glowing beam
      const lx = 28, ly = 36;
      if (!s.lens) {
        // bare lamp scatters weakly in all directions
        for (let i = 0; i < 12; i++) {
          const ang = i * T / 12;
          line(c, [[lx, ly], [lx + cos(ang) * 34, ly + sin(ang) * 34]], 1, 'rgba(255,226,122,.45)');
        }
        const g = c.createRadialGradient(lx, ly, 2, lx, ly, 36);
        g.addColorStop(0, 'rgba(255,236,150,.85)'); g.addColorStop(1, 'rgba(255,236,150,0)');
        c.fillStyle = g; c.fillRect(-10, 0, 90, 80);
      } else {
        // Fresnel beam focused horizontally!
        const beamAlpha = .35 + Math.max(0, sweep) * .55;
        const g = c.createLinearGradient(42, ly, 105, ly);
        g.addColorStop(0, `rgba(255,240,140,${beamAlpha})`); g.addColorStop(1, 'rgba(255,240,140,0)');
        c.fillStyle = g;
        c.beginPath(); c.moveTo(42, ly - 14); c.lineTo(110, ly - 20); c.lineTo(110, ly + 20); c.lineTo(42, ly + 14); c.fill();
        // individual bent rays through stepped prisms!
        c.setLineDash([3, 1.8]); c.lineDashOffset = -s.t * 18;
        for (const dy of [-12, -6, 0, 6, 12]) {
          line(c, [[lx, ly], [42, ly + dy], [104, ly + dy]], 1.1, '#ffe27a', 'butt');
        }
        c.setLineDash([]);
        // stepped Fresnel glass prism rings on right & left
        for (const m of [-1, 1]) {
          for (const dy of [-12, -6, 0, 6, 12]) {
            c.fillStyle = '#a8e4ffcc'; c.strokeStyle = '#fff'; c.lineWidth = .7;
            c.beginPath(); c.moveTo(lx + m * 12, ly + dy - 3); c.lineTo(lx + m * 16, ly + dy); c.lineTo(lx + m * 12, ly + dy + 3); c.closePath(); c.fill(); c.stroke();
          }
        }
      }
      // central lamp
      ball(c, lx, ly, 4.4, '#fff6be'); ball(c, lx, ly, 2.4, '#fff');
      box(c, 50, 86, 46, 10, 5, '#fff7e2');
      label(c, s.lens ? 'Fresnel lens: ON' : 'bare lamp (tap!)', 73, 92.6, ink);
    },
  },

  kaleidoscope: {
    name: 'Kaleidoscope', col: '#4a235a', pad: 8, tip: 'Drag to rotate the tube, or tap to shake the beads',
    steps: [
      'Inside the front chamber sit loose coloured beads that tumble whenever you turn the tube.',
      'Behind them are three long flat mirrors joined into a triangle, all facing inwards.',
      'Light from one wedge of beads bounces back and forth between the mirrors again and again.',
      'Because the mirrors sit at 60 degrees, every real bead reflects six times into a matching star!',
      'Give it a turn or a shake — gravity scrambles the beads into a brand-new symmetrical pattern!',
    ],
    knobs: [['angle', 'Turn tube', 0, 360, 2]],
    start: () => ({
      angle: 20, t: 0, shakes: 0, last: null, tick: 0,
      beads: [
        { r: .34, a: .18, sz: 3.4, col: '#ff5a7a', k: 0 },
        { r: .62, a: .42, sz: 4.1, col: '#ffd66b', k: 1 },
        { r: .50, a: .78, sz: 3.0, col: '#4fc3a8', k: 0 },
        { r: .78, a: .22, sz: 3.6, col: '#5fd0ff', k: 2 },
        { r: .24, a: .66, sz: 2.8, col: '#ff9a3a', k: 1 },
        { r: .72, a: .68, sz: 3.3, col: '#c48aff', k: 0 },
        { r: .44, a: .36, sz: 2.6, col: '#fff7e2', k: 2 },
      ],
    }),
    down(s, x, y) { s.last = Math.atan2(y - 52, x - 62); },
    move(s, x, y, snd) {
      const a = Math.atan2(y - 52, x - 62);
      let d = a - (s.last ?? a); if (d > pi) d -= T; if (d < -pi) d += T;
      s.angle = ((s.angle + d * 180 / pi) % 360 + 360) % 360;
      s.last = a;
      if (Math.floor(s.angle / 36) !== s.tick) { s.tick = Math.floor(s.angle / 36); snd('marble', { vol: .35 }); }
    },
    tap(s, x, y, snd) {
      s.shakes++;
      for (const b of s.beads) { b.r = .2 + Math.random() * .66; b.a = .08 + Math.random() * .86; }
      snd('sparkle', { vol: .6 });
    },
    demo(s, t) { s.angle = (t * 28) % 360; },
    step: (s) => (s.shakes > 0 && s.t % 8 < 3 ? 4 : Math.floor(s.t / 3.5) % 4),
    draw(c, s, dt) {
      s.t += dt;
      const rad = s.angle * pi / 180;
      // left side: cutaway triangular 3-mirror diagram
      label(c, '3 mirrors', 18, 22, '#ffd66b');
      c.save(); c.translate(18, 48); c.rotate(rad * .5);
      c.fillStyle = '#1b1029'; c.strokeStyle = '#d4f4ff'; c.lineWidth = 2.2;
      c.beginPath();
      for (let i = 0; i < 3; i++) {
        const a = -pi / 2 + i * T / 3;
        i ? c.lineTo(cos(a) * 14, sin(a) * 14) : c.moveTo(cos(a) * 14, sin(a) * 14);
      }
      c.closePath(); c.fill(); c.stroke();
      for (const b of s.beads.slice(0, 5)) ball(c, cos(b.a * 4 + rad) * b.r * 7, sin(b.a * 4 + rad) * b.r * 7, 1.8, b.col);
      c.restore();
      label(c, '60° each', 18, 70);
      // right side: big live 6-fold kaleidoscope eyepiece!
      const X = 64, Y = 50, R = 33;
      ball(c, X, Y, R + 3.2, '#ffd66b');
      ball(c, X, Y, R, '#160b26');
      c.save(); c.beginPath(); c.arc(X, Y, R, 0, T); c.clip();
      for (let w = 0; w < 6; w++) {
        c.save();
        c.translate(X, Y);
        c.rotate(rad + w * pi / 3);
        if (w % 2) c.scale(1, -1); // real mirror flip on alternating wedges!
        // draw beads gently tumbling with angle
        for (let i = 0; i < s.beads.length; i++) {
          const b = s.beads[i];
          const rr = clamp(b.r + sin(rad + i * 1.4) * .08, .12, .88) * R;
          const aa = clamp(b.a + cos(rad * 1.2 + i) * .12, .05, .95) * (pi / 3);
          const bx = cos(aa) * rr, by = sin(aa) * rr;
          c.fillStyle = b.col;
          if (b.k === 0) { ball(c, bx, by, b.sz, b.col); ball(c, bx - 1, by - 1, b.sz * .32, '#fff8'); }
          else if (b.k === 1) {
            c.save(); c.translate(bx, by); c.rotate(rad * 2 + i);
            c.fillRect(-b.sz, -b.sz * .55, b.sz * 2, b.sz * 1.1); c.restore();
          } else {
            c.beginPath(); c.moveTo(bx, by - b.sz); c.lineTo(bx + b.sz, by + b.sz); c.lineTo(bx - b.sz, by + b.sz); c.fill();
          }
        }
        c.restore();
      }
      // subtle mirror seam lines
      c.strokeStyle = '#ffffff22'; c.lineWidth = .6;
      for (let w = 0; w < 6; w++) {
        const a = rad + w * pi / 3;
        c.beginPath(); c.moveTo(X, Y); c.lineTo(X + cos(a) * R, Y + sin(a) * R); c.stroke();
      }
      c.restore();
      box(c, 40, 88, 48, 9, 4.5, '#fff7e2');
      label(c, 'tap to shake beads', 64, 94, ink);
    },
  },
};
