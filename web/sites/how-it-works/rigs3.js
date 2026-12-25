// Cutaway machines pack 3: Around the house & moving people (7 machines).
import { clamp, beep } from '/shared/fort.js';
import { ink, T, line, ball, box, label, gear, hyp, sin, cos, pi, mixc, arrow, smooth, along, fluff, spring } from './helpers.js';

export const RIGS3 = {
  toaster: {
    name: 'Pop-up toaster', col: '#6b3b2a', pad: 8, tip: 'Drag the red lever down, or tap it to toast',
    steps: [
      'Push the lever down to lower the bread, squash the spring, and turn on the power.',
      'Electricity rushes through thin nichrome wires. They glow bright orange and toast the bread.',
      'An electromagnet at the bottom holds the metal latch down so the spring cannot push it back yet.',
      'A strip made of two metals glued together heats up and bends, because one metal stretches faster.',
      'The bent strip trips the switch and turns the magnet off. Free at last, the spring launches the toast. Pop!',
    ],
    knobs: [['brown', 'Toastiness', .25, 1, .05]],
    start: () => ({ down: false, pos: 0, v: 0, heat: 0, toast: 0, bend: 0, popped: 0, brown: .65, t: 0, grab: false }),
    down(s, x, y) { if (x > 64 && y > 22 && y < 86) s.grab = true; },
    move(s, x, y, snd) {
      if (!s.grab || s.down) return;
      s.pos = clamp((y - 34) / 36, 0, 1);
      if (s.pos > .92) { s.down = true; s.pos = 1; s.toast = 0; s.bend = 0; s.popped = 0; s.grab = false; snd('click-switch'); }
    },
    tap(s, x, y, snd) {
      s.grab = false;
      if (!s.down) { s.down = true; s.pos = 1; s.toast = 0; s.bend = 0; s.popped = 0; snd('click-switch'); }
      else { s.down = false; s.v = -2.4; s.popped = 2.4; snd('pop'); }
    },
    up(s) { s.grab = false; },
    demo(s, t, dt) {
      if (!s.down && s.popped <= .05 && t % 7 < 1) { s.down = true; s.pos = 1; s.toast = 0; s.bend = 0; }
      void dt;
    },
    step: (s) => (s.popped > 0 ? 4 : !s.down ? 0 : s.bend > .6 ? 3 : s.heat > .55 ? 2 : 1),
    draw(c, s, dt, snd) {
      s.t += dt;
      s.popped = Math.max(0, s.popped - dt);
      if (s.down) {
        s.pos += (1 - s.pos) * Math.min(1, dt * 12);
        s.heat = clamp(s.heat + dt * 1.1, 0, 1);
        const rate = .18 / clamp(s.brown, .25, 1);
        s.bend = clamp(s.bend + dt * rate, 0, 1);
        s.toast = clamp(s.toast + dt * .16, 0, 1);
        if (s.bend >= 1) {
          s.down = false; s.v = -4.2; s.popped = 3.2;
          snd?.('boing', { vol: .7 }); snd?.('pop', { vol: .8 });
        }
      } else {
        if (!s.grab) {
          s.v += (0 - s.pos) * 32 * dt; s.v *= Math.exp(-dt * 5.5); s.pos += s.v * dt;
          if (s.pos < -.28) { s.pos = -.28; s.v = Math.abs(s.v) * .3; }
        }
        s.heat = clamp(s.heat - dt * .9, 0, 1);
        s.bend = clamp(s.bend - dt * .6, 0, 1);
      }
      // kitchen counter
      box(c, -40, 88, 180, 30, 0, '#4a261a'); box(c, -40, 88, 180, 3, 0, '#8a523c');
      // toast slice riding on carriage
      const by = 8 + s.pos * 34;
      const breadCol = mixc([248, 224, 178], [168, 92, 34], s.toast);
      const crustCol = mixc([196, 134, 62], [110, 56, 20], s.toast);
      c.save();
      c.fillStyle = crustCol;
      c.beginPath(); c.roundRect(22, by, 38, 34, [10, 10, 4, 4]); c.fill();
      c.fillStyle = breadCol;
      c.beginPath(); c.roundRect(25, by + 3, 32, 28, [8, 8, 2, 2]); c.fill();
      ball(c, 35, by + 15, 1.3, ink); ball(c, 47, by + 15, 1.3, ink);
      c.strokeStyle = ink; c.lineWidth = .9; c.beginPath();
      if (s.popped > 0) c.arc(41, by + 18, 3.2, .1, pi - .1);
      else c.arc(41, by + 19, 2.2, .2, pi - .2);
      c.stroke();
      c.restore();
      // cutaway chrome toaster shell
      box(c, 10, 34, 72, 54, 10, '#c3c9dc');
      box(c, 14, 38, 64, 46, 7, '#2a2026');
      // warm glow inside chamber
      if (s.heat > .05) {
        const g = c.createRadialGradient(41, 56, 4, 41, 56, 30);
        g.addColorStop(0, `rgba(255,130,40,${s.heat * .7})`);
        g.addColorStop(1, 'rgba(255,90,20,0)');
        c.fillStyle = g; c.fillRect(14, 38, 64, 46);
      }
      // carriage tray & return spring
      const trayY = by + 34;
      spring(c, 22, 82, 22, trayY + 2, 6, 2.6, 1.1, '#dfe6f7');
      box(c, 19, trayY, 52, 3.6, 1.4, '#8a93b0');
      // nichrome heating wires on both sides of bread
      const wireCol = mixc([130, 130, 145], [255, 165, 65], s.heat);
      for (const wx of [18, 63]) {
        const pts = [];
        for (let i = 0; i <= 10; i++) pts.push([wx + (i % 2 ? 1.8 : -1.8), 42 + i * 3.1]);
        line(c, pts, 1.2 + s.heat * .7, wireCol);
      }
      // electromagnet latch at bottom right
      box(c, 58, 72, 16, 10, 2, s.down ? '#dc3f38' : '#59607f');
      for (let i = 0; i < 4; i++) line(c, [[60 + i * 3.8, 72], [60 + i * 3.8, 82]], 1.1, s.down ? '#ffd66b' : '#a9b2cc');
      if (s.down) {
        c.strokeStyle = '#ffd66b88'; c.lineWidth = .8;
        c.beginPath(); c.arc(66, 71, 6 + sin(s.t * 14), pi, T); c.stroke();
      }
      label(c, 'magnet', 66, 70, '#ffd66b');
      // bimetallic strip bending near heat
      const bdx = s.bend * 8;
      c.strokeStyle = '#ffd66b'; c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(46, 82); c.quadraticCurveTo(46 + bdx * .5, 73, 46 + bdx, 64); c.stroke();
      c.strokeStyle = '#8fd0ff'; c.lineWidth = 1.1;
      c.beginPath(); c.moveTo(44.5, 82); c.quadraticCurveTo(44.5 + bdx * .5, 73, 44.5 + bdx, 64); c.stroke();
      ball(c, 54.5, 64, 1.5, s.bend > .85 ? '#ff7a5a' : '#fff');
      label(c, '2-metal strip', 41, 95);
      // external lever slot & handle
      box(c, 81, 38, 4, 42, 2, '#1d2350');
      const ly = 40 + clamp(s.pos, 0, 1) * 34;
      line(c, [[70, trayY + 1.8], [89, ly]], 2.6, '#dfe6f7');
      box(c, 84, ly - 3.6, 13, 7.2, 3, '#dc3f38');
      if (!s.down && s.t % 1.8 < 1.1) arrow(c, 91, ly + 7, 91, ly + 17, 1.6, '#ffd66b');
      if (s.popped > 0) label(c, 'POP!', 41, 6, '#ffd66b');
    },
  },

  kettle: {
    name: 'Electric kettle', col: '#26536b', pad: 8, tip: 'Tap the switch to boil the water',
    steps: [
      'Flick the switch to send electricity through the metal heating coil at the bottom.',
      'The hot coil warms the water touching it. Warm water rises while cooler water sinks to take its place.',
      'Swirling convection currents spread heat all through the kettle until steam bubbles roar.',
      'Hot steam travels down a hidden pipe inside the handle to a curved metal disc at the bottom.',
      'The steam heats the disc until it snaps the other way, flicking the switch off by itself!',
    ],
    knobs: [['fill', 'Water level', .35, .95, .05]],
    start: () => ({ on: false, temp: 22, fill: .72, steam: 0, snap: 0, t: 0, bub: 0 }),
    tap(s, x, y, snd) {
      if (!s.on) { s.on = true; s.snap = 0; if (s.temp > 92) s.temp = 35; snd('click-switch'); }
      else { s.on = false; snd('click-switch'); }
    },
    demo(s, t) { if (!s.on && s.temp < 42 && t % 8 < 1) s.on = true; },
    step: (s) => (s.snap > .2 ? 4 : !s.on ? 0 : s.temp > 91 ? 3 : s.temp > 62 ? 2 : 1),
    draw(c, s, dt, snd) {
      s.t += dt;
      s.snap = Math.max(0, s.snap - dt * .35);
      const speed = 15 / (0.45 + s.fill);
      if (s.on) {
        s.temp = Math.min(100, s.temp + dt * speed);
        if (s.temp > 82 && Math.floor(s.t * 3) !== s.bub) { s.bub = Math.floor(s.t * 3); snd?.('bubble', { vol: .35, rate: .9 + (s.temp - 80) * .02 }); }
        if (s.temp >= 100) {
          s.steam += dt * 1.1;
          if (s.steam >= 1) { s.on = false; s.snap = 1.4; s.steam = 0; snd?.('click-switch', { rate: 1.3 }); snd?.('pop', { vol: .6 }); }
        }
      } else {
        s.temp = Math.max(22, s.temp - dt * 9);
        s.steam = Math.max(0, s.steam - dt);
      }
      const hot = clamp((s.temp - 22) / 78, 0, 1);
      // kettle base
      box(c, 16, 84, 56, 8, 3, '#1d2350');
      // handle with hidden steam pipe
      c.strokeStyle = '#2d3566'; c.lineWidth = 10; c.lineCap = 'round';
      c.beginPath(); c.moveTo(68, 28); c.quadraticCurveTo(92, 30, 90, 56); c.quadraticCurveTo(88, 76, 72, 78); c.stroke();
      const pipe = [[66, 26], [78, 29], [86, 40], [86, 62], [79, 76], [72, 78]];
      line(c, pipe, 3.6, '#141a3d');
      if (s.temp > 86) {
        const P = along(pipe);
        for (let i = 0; i < 8; i++) {
          const [px, py] = P.at((s.t * 28 + i * 11) % P.tot);
          ball(c, px, py, 1.4, `rgba(255,255,255,${clamp((s.temp - 86) / 14, 0, .9)})`);
        }
      }
      // spout & kettle body
      c.fillStyle = '#dfe6f7';
      c.beginPath(); c.moveTo(22, 24); c.lineTo(8, 30); c.lineTo(18, 48); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(22, 22); c.lineTo(66, 22); c.lineTo(72, 84); c.lineTo(16, 84); c.closePath(); c.fill();
      box(c, 22, 16, 44, 7, 3, '#3f9fdc'); box(c, 39, 11, 10, 6, 3, '#1d2350');
      // cutaway window inside kettle
      c.save();
      c.beginPath(); c.moveTo(25, 25); c.lineTo(63, 25); c.lineTo(68, 81); c.lineTo(20, 81); c.closePath(); c.clip();
      c.fillStyle = '#d8edf8'; c.fillRect(16, 22, 58, 62);
      const wy = 78 - s.fill * 46;
      const g = c.createLinearGradient(0, wy, 0, 82);
      g.addColorStop(0, mixc([79, 180, 240], [230, 128, 110], hot * .75));
      g.addColorStop(1, mixc([60, 150, 220], [255, 105, 70], hot));
      c.fillStyle = g; c.fillRect(16, wy, 58, 84 - wy);
      // water surface ripples
      c.strokeStyle = '#ffffff99'; c.lineWidth = 1;
      c.beginPath();
      for (let x = 18; x <= 70; x += 4) c.lineTo(x, wy + sin(s.t * (3 + hot * 12) + x * .4) * (.5 + hot * 1.4));
      c.stroke();
      // convection arrows (red rising centre, blue sinking sides)
      if (s.on && hot > .08) {
        const sp = s.t * (1 + hot * 1.5);
        for (let i = 0; i < 3; i++) {
          const f = (sp + i / 3) % 1;
          const yy = 74 - f * (72 - wy - 4);
          arrow(c, 44, yy + 4, 44, yy - 3, 1.2, '#ffe27a');
          const dy = wy + 6 + f * (72 - wy - 8);
          arrow(c, 27, dy - 3, 27, dy + 3, 1, '#b8e8ff');
          arrow(c, 61, dy - 3, 61, dy + 3, 1, '#b8e8ff');
        }
      }
      // rising steam bubbles
      if (hot > .3) {
        const n = Math.floor(hot * 18);
        for (let i = 0; i < n; i++) {
          const f = (s.t * (.6 + hot * 1.4) + i * .37) % 1;
          const bx = 26 + ((i * 19) % 36), by2 = 76 - f * (76 - wy);
          ball(c, bx + sin(f * 10 + i) * 1.4, by2, .6 + f * hot * 1.5, '#ffffffbb');
        }
      }
      // steam clouds above water
      if (s.temp > 82) {
        for (let i = 0; i < 6; i++) {
          const f = (s.t * .7 + i / 6) % 1;
          ball(c, 34 + (i % 3) * 10 + sin(f * 6) * 2, wy - f * 18, 2 + f * 3, `rgba(255,255,255,${(1 - f) * hot * .8})`);
        }
      }
      // coiled heating element
      const coilCol = s.on ? mixc([200, 110, 70], [255, 95, 40], .4 + hot * .6) : '#8a93b0';
      line(c, [[26, 77], [62, 77]], 3.6, coilCol);
      for (let i = 0; i < 5; i++) ball(c, 30 + i * 7, 77, 1.4, s.on ? '#ffd66b' : '#a9b2cc');
      c.restore();
      // snap-off bimetallic disc & switch lever
      c.strokeStyle = '#ffd66b'; c.lineWidth = 1.8;
      c.beginPath(); c.moveTo(69, 78); c.quadraticCurveTo(73, s.snap > .2 ? 82 : 74, 77, 78); c.stroke();
      c.save(); c.translate(74, 82); c.rotate(s.on ? .35 : -.35);
      box(c, 0, -2.4, 13, 4.8, 2, s.on ? '#ff7a5a' : '#4fc3a8'); c.restore();
      label(c, `${Math.round(s.temp)}°C`, 10, 62, '#fff');
      label(c, s.snap > .2 ? 'snap! off' : s.on ? 'heating' : 'tap switch', 78, 95);
    },
  },

  sewing: {
    name: 'Sewing machine', col: '#6a2d4c', pad: 8, tip: 'Hold the pedal or drag the wheel to sew',
    steps: [
      'Press the pedal to spin the motor. A crank turns that spin into an up-and-down jab of the needle.',
      'The needle pokes the red top thread down through the cloth, making a tiny loop underneath.',
      'A spinning silver hook catches the red loop and swings it right round the yellow bottom bobbin.',
      'As the needle pulls back up, the red and yellow threads lock together inside the cloth. A lockstitch!',
      'Grippy little teeth called feed dogs nudge the cloth left by one stitch, ready for the next poke.',
    ],
    knobs: [['speed', 'Pedal speed', .2, 1, .05]],
    start: () => ({ a: 0, v: 0, speed: .6, press: false, cloth: 0, stitches: 0, t: 0, last: -1 }),
    down(s) { s.press = true; },
    up(s) { s.press = false; },
    tap(s) { s.press = false; s.v = Math.max(s.v, 3.2); },
    demo(s) { s.press = true; s.speed = .55; },
    step: (s) => {
      if (s.stitches < 1 && s.v < .3) return 0;
      const p = ((s.a % T) + T) % T / T;
      if (p < .25) return 1;
      if (p < .58) return 2;
      if (p < .82) return 3;
      return 4;
    },
    draw(c, s, dt, snd) {
      s.t += dt;
      const target = s.press ? 1.8 + s.speed * 4.5 : 0;
      s.v += (target - s.v) * Math.min(1, dt * 6);
      s.a += s.v * dt;
      const cyc = Math.floor(s.a / T), p = ((s.a % T) + T) % T / T;
      if (cyc !== s.last) { s.last = cyc; if (s.v > .4) { s.stitches++; snd?.('stitch', { vol: .45 }); } }
      if (p > .78) s.cloth += s.v * dt * 2.2;
      // machine body (classic teal/cream cutaway arm)
      box(c, 58, 12, 26, 46, 5, '#4fc3a8');
      box(c, 22, 12, 62, 16, 6, '#4fc3a8');
      box(c, 22, 24, 15, 17, 4, '#3da890');
      box(c, 8, 52, 76, 38, 6, '#3da890');
      // top spool of red thread
      box(c, 62, 3, 12, 9, 1.5, '#dc3f38');
      box(c, 60, 2, 16, 2, 1, '#ffd66b'); box(c, 60, 11, 16, 2, 1, '#ffd66b');
      // spinning handwheel & crank inside arm
      gear(c, 82, 20, 7, 10, s.a, '#fff7e2', '#dc3f38');
      const ny = 37 + sin(s.a) * 12; // needle tip goes from 25 up to 49 down (through fabric at y=50)
      const cx = 30 + cos(s.a) * 4, cy = 20 + sin(s.a) * 4;
      ball(c, 30, 20, 5.2, '#2a2038');
      line(c, [[30, 20], [cx, cy], [30, ny - 10]], 1.8, '#ffd66b');
      // cloth strip moving leftward at y = 50
      box(c, 4, 48, 56, 4.4, 1, '#fff3c4');
      // stitched lockstitches along the cloth
      for (let i = 0; i < 8; i++) {
        const sx = 30 - ((s.cloth + i * 7) % 30);
        if (sx > 6 && sx < 29) {
          line(c, [[sx - 2.2, 48.3], [sx + 2.2, 48.3]], 1.1, '#dc3f38');
          line(c, [[sx - 2.2, 52.1], [sx + 2.2, 52.1]], 1.1, '#ffd23a');
        }
      }
      // feed dog teeth under cloth
      const fx = 22 - sin(s.a) * 2.5, fy = 53.2 + (p > .7 ? -1.4 : 1.2);
      for (let i = 0; i < 3; i++) box(c, fx + i * 3, fy, 2, 2.2, .5, '#dfe6f7');
      // top red thread path & needle
      const tipY = ny + 15;
      line(c, [[62, 7], [46, 8], [30, 14], [28.4, tipY - 3]], .9, '#dc3f38');
      line(c, [[30, ny - 10], [30, tipY]], 1.6, '#eef2ff');
      // cutaway bobbin window below cloth
      ball(c, 32, 72, 16, '#1d2350');
      c.save(); c.beginPath(); c.arc(32, 72, 15.5, 0, T); c.clip();
      // rotating silver hook
      c.save(); c.translate(32, 72); c.rotate(s.a);
      c.strokeStyle = '#c3c9dc'; c.lineWidth = 2.6;
      c.beginPath(); c.arc(0, 0, 12.5, .2, T - .9); c.stroke();
      c.fillStyle = '#fff'; c.beginPath(); c.moveTo(12, 2); c.lineTo(15, -3); c.lineTo(9, -1); c.fill();
      c.restore();
      // yellow lower bobbin sitting inside the hook
      ball(c, 32, 72, 7.6, '#ffd23a'); ball(c, 32, 72, 3, '#c98f3a');
      // red thread loop wrapping round the yellow bobbin when p is 0.2..0.78
      if (p > .15 && p < .85) {
        const wrap = clamp((p - .15) / .55, 0, 1);
        c.strokeStyle = '#dc3f38'; c.lineWidth = 1.3;
        c.beginPath(); c.arc(32, 72, 10.2, -pi / 2, -pi / 2 + wrap * T); c.stroke();
      }
      line(c, [[32, 64], [30, 52]], 1, '#ffd23a');
      c.restore();
      c.strokeStyle = '#ffd66b'; c.lineWidth = 1.2; c.beginPath(); c.arc(32, 72, 16, 0, T); c.stroke();
      label(c, 'bobbin hook', 32, 95);
      // foot pedal at bottom right
      c.save(); c.translate(84, 88); c.rotate(s.press ? .22 : -.12);
      box(c, -9, -4, 18, 5, 1.5, '#ffd66b'); c.restore();
      label(c, s.press ? 'sewing!' : 'hold pedal', 84, 96);
    },
  },

  elevator: {
    name: 'Lift & counterweight', col: '#3a4566', pad: 8, tip: 'Tap a floor button on the right',
    steps: [
      'Pick a floor! An electric motor at the very top spins a big grooved wheel called a sheave.',
      'Strong steel cables pass over the wheel. One end holds the lift cab; the other holds a heavy counterweight.',
      'As the lift cab goes up, the iron counterweight goes down. They balance like friends on a seesaw!',
      'Because the weights almost match, the motor only lifts the difference, saving loads of energy.',
      'A brake grips the wheel smoothly at your floor, and the lift chimes open. Ding!',
    ],
    knobs: [['target', 'Floor', 1, 4, 1]],
    start: () => ({ target: 3, y: 1, v: 0, door: 1, arrived: 0, t: 0, wheel: 0, tick: 0 }),
    tap(s, x, y, snd) {
      if (x > 76) {
        const f = clamp(4 - Math.floor((y - 18) / 18), 1, 4);
        if (f !== s.target) { s.target = f; s.arrived = 0; snd('tap'); }
      } else {
        s.target = (s.target % 4) + 1; s.arrived = 0; snd('tap');
      }
    },
    demo(s, t) { s.target = [1, 3, 4, 2][Math.floor(t / 4) % 4]; },
    step: (s) => {
      const dist = Math.abs(s.target - s.y);
      if (s.arrived > 0) return 4;
      if (dist < .05) return 0;
      return 1 + Math.floor(s.t / 2.6) % 3;
    },
    draw(c, s, dt, snd) {
      s.t += dt;
      s.arrived = Math.max(0, s.arrived - dt);
      const diff = s.target - s.y;
      if (Math.abs(diff) > .02) {
        s.door = Math.max(0, s.door - dt * 5);
        if (s.door < .05) {
          const dir = Math.sign(diff);
          const want = dir * Math.min(1.3, Math.abs(diff) * 2.5 + .25);
          s.v += (want - s.v) * Math.min(1, dt * 6);
          s.y += s.v * dt;
          s.wheel += s.v * dt * 4.2;
          if (Math.floor(Math.abs(s.wheel) * 2) !== s.tick) { s.tick = Math.floor(Math.abs(s.wheel) * 2); snd?.('tick', { vol: .2 }); }
        }
      } else {
        if (Math.abs(s.v) > .08) { s.arrived = 2.4; snd?.('chime', { vol: .6 }); }
        s.y = s.target; s.v = 0; s.door = Math.min(1, s.door + dt * 3.5);
      }
      // cutaway building & shaft
      box(c, 8, 4, 66, 92, 5, '#252c4a');
      box(c, 12, 20, 58, 72, 3, '#171c36');
      // floor markings
      for (let f = 1; f <= 4; f++) {
        const fy = 88 - (f - 1) * 18;
        line(c, [[12, fy], [70, fy]], .6, '#ffffff25');
        label(c, String(f), 16, fy - 6, '#ffffff66');
      }
      // top motor room & grooved sheave pulley
      box(c, 18, 6, 46, 13, 3, '#59607f');
      gear(c, 42, 13, 6.2, 12, s.wheel, '#ffd66b', '#dc3f38');
      box(c, 19, 8, 13, 9, 2, Math.abs(s.v) > .05 ? '#4fc3a8' : '#8a93b0');
      label(c, 'motor', 25.5, 14, ink);
      // lift cab Y (floor 1 = 72, floor 4 = 18) and counterweight Y (moves opposite!)
      const cabY = 72 - (s.y - 1) * 18;
      const cwY = 20 + (s.y - 1) * 18;
      // steel cables over sheave
      line(c, [[35.5, cabY], [35.5, 13]], 1.4, '#dfe6f7');
      line(c, [[48.5, 13], [48.5, cwY]], 1.4, '#dfe6f7');
      line(c, [[35.5, 13], [48.5, 13]], 1.4, '#dfe6f7');
      // guide rails
      line(c, [[23, 21], [23, 91]], 1, '#59607f'); line(c, [[48, 21], [48, 91]], 1, '#59607f');
      // lift cab with bunny passenger
      box(c, 24, cabY, 23, 16, 2.5, '#ffd66b');
      box(c, 26, cabY + 2, 19, 12, 1.5, '#fff7e2');
      fluff(c, 35.5, cabY + 10.5, .75, '#b8e0d4', s.arrived > 0 ? .5 : 0);
      // sliding doors
      const dw = (1 - s.door) * 9.5;
      if (dw > .3) {
        box(c, 26, cabY + 2, dw, 12, .5, '#8a93b0');
        box(c, 45 - dw, cabY + 2, dw, 12, .5, '#8a93b0');
      }
      // iron counterweight on right
      box(c, 52, cwY, 14, 18, 2, '#dc3f38');
      for (let i = 0; i < 3; i++) box(c, 53.5, cwY + 2 + i * 5.2, 11, 3.6, 1, '#b8302a');
      label(c, 'weight', 59, cwY + 11);
      if (Math.abs(s.v) > .08) {
        arrow(c, 20, cabY + 8, 20, cabY + 8 - Math.sign(s.v) * 9, 1.4, '#7dff9a');
        arrow(c, 68, cwY + 9, 68, cwY + 9 + Math.sign(s.v) * 9, 1.4, '#ffd66b');
      }
      // floor buttons panel on right
      box(c, 77, 16, 19, 76, 4, '#252c4a');
      for (let f = 4; f >= 1; f--) {
        const by = 20 + (4 - f) * 18, on = s.target === f;
        ball(c, 86.5, by + 6, 6.5, on ? '#ffd66b' : '#59607f');
        label(c, String(f), 86.5, by + 7.8, on ? ink : '#fff');
      }
    },
  },

  firebell: {
    name: 'Electric bell', col: '#732c2c', pad: 8, tip: 'Hold the big red button to ring the bell',
    steps: [
      'Hold the button down to close the loop and let electricity flow from the battery.',
      'Electricity winds round the iron coils, turning them into an electromagnet that pulls the metal arm.',
      'The hammer on the arm swings over and strikes the shiny brass dome. Ding!',
      'Moving the arm pulls it away from the contact screw, breaking the loop so the magnet turns off!',
      'The spring snaps the arm back to touch the screw again, repeating ding-ding-ding as long as you hold!',
    ],
    knobs: [['hold', 'Hold button', 0, 1, 1]],
    start: () => ({ hold: 0, press: false, arm: 0, av: 0, k: 0, rings: 0, ringFx: 0, t: 0, open: false }),
    down(s) { s.press = true; },
    up(s) { s.press = false; },
    tap(s, x, y, snd) { s.hold = s.hold ? 0 : 1; snd('click-switch'); },
    demo(s, t) { s.hold = t % 4 < 2.2 ? 1 : 0; },
    step: (s) => {
      const active = s.press || s.hold > .5;
      if (!active) return 0;
      if (s.ringFx > .5) return 2;
      if (s.open) return 3;
      return s.rings > 2 ? 4 : 1;
    },
    draw(c, s, dt, snd) {
      s.t += dt;
      s.ringFx = Math.max(0, s.ringFx - dt * 2.5);
      const active = s.press || s.hold > .5;
      // contact closed when arm < 0.62
      const closed = active && s.arm < .62;
      s.open = active && !closed;
      if (closed) {
        s.k += dt * 42;
        s.av += dt * 95; // electromagnet pulls arm strongly toward gong
      } else {
        s.av -= s.arm * 34 * dt + dt * 12; // spring snaps arm back
      }
      s.av *= Math.exp(-dt * 2.5);
      s.arm += s.av * dt;
      if (s.arm >= 1) {
        s.arm = 1; s.av = -Math.max(3.5, Math.abs(s.av) * .55); s.ringFx = 1; s.rings++;
        if (snd) {
          beep(1396, .16, { type: 'sine', vol: .11 });
          beep(2792, .08, { type: 'sine', vol: .04 });
        }
      }
      if (s.arm < 0) { s.arm = 0; s.av = Math.max(0, s.av); }
      // brass bell dome on right
      const gx = 74, gy = 40;
      const shake = s.ringFx > .2 ? sin(s.t * 80) * s.ringFx * 1.4 : 0;
      ball(c, gx + shake, gy, 21, '#ffae2b');
      ball(c, gx + shake, gy, 17, '#ffd66b');
      ball(c, gx + shake - 5, gy - 6, 4.5, '#fff3c4');
      ball(c, gx + shake, gy, 3.2, '#8a5a34');
      if (s.ringFx > .05) {
        for (let i = 1; i <= 2; i++) {
          c.strokeStyle = `rgba(255,230,130,${s.ringFx * .8})`; c.lineWidth = 1.4;
          c.beginPath(); c.arc(gx, gy, 22 + (1 - s.ringFx) * 10 + i * 4, -.9, .9); c.stroke();
        }
      }
      // circuit wires
      const W1 = [[12, 82], [12, 34], [24, 34]], W2 = [[44, 24], [44, 14], [12, 14], [12, 34]];
      const W3 = [[44, 62], [44, 82], [30, 82]];
      line(c, W1, 2.2, '#3f9fdc'); line(c, [[44, 48], [44, 62], [44, 82], [68, 82], [68, 88]], 2.2, '#dc3f38');
      line(c, [[12, 82], [58, 82]], 2.2, '#3f9fdc');
      void W2; void W3;
      // battery at bottom left
      box(c, 16, 75, 24, 13, 2.5, '#ffd66b'); box(c, 16, 75, 7, 13, 2.5, ink); label(c, 'battery', 31, 83.2, ink);
      // big push button at bottom right
      box(c, 58, 82, 26, 8, 3, '#1d2350');
      box(c, 63, active ? 79.5 : 75, 16, 6, 2.5, '#dc3f38');
      label(c, active ? 'RINGING!' : 'hold me', 71, 96);
      // U-shaped electromagnet coils
      box(c, 22, 26, 20, 8, 2, '#8a93b0'); box(c, 22, 42, 20, 8, 2, '#8a93b0');
      box(c, 18, 26, 6, 24, 2, '#59607f');
      for (const cy of [26, 42]) for (let i = 0; i < 5; i++) line(c, [[25 + i * 3.4, cy - .5], [25 + i * 3.4, cy + 8.5]], 1.4, closed ? '#ffd66b' : '#c98f3a');
      if (closed) {
        c.strokeStyle = '#ffd66b'; c.lineWidth = 1;
        c.beginPath(); c.arc(43, 38, 6 + sin(s.t * 25), -1.1, 1.1); c.stroke();
      }
      label(c, 'magnet', 30, 21);
      // springy iron armature arm + hammer
      const pivot = [48, 64], tipX = 48 - s.arm * 7 + (s.arm > .6 ? (s.arm - .6) * 28 : 0);
      const ang = -s.arm * .36;
      c.save(); c.translate(...pivot); c.rotate(ang);
      line(c, [[0, 0], [0, -40]], 3.2, '#dfe6f7');
      line(c, [[0, -34], [15, -34]], 1.8, '#c3c9dc');
      ball(c, 16, -34, 3.6, '#dc3f38');
      c.restore();
      void tipX;
      ball(c, ...pivot, 2.6, '#ffd66b');
      // contact screw touching arm only when arm is near 0
      line(c, [[52, 50], [60, 50]], 2, '#ffd66b'); ball(c, 51, 50, 1.4, closed ? '#7dff9a' : '#ff7a5a');
      label(c, closed ? 'contact closed' : s.open ? 'gap! power off' : 'contact', 62, 66);
      // electrons flowing when closed
      if (closed) {
        const P = along([[16, 82], [12, 82], [12, 38], [24, 38], [48, 50], [48, 64], [44, 82], [58, 82]]);
        for (let i = 0; i < 14; i++) {
          const [ex, ey] = P.at((i / 14) * P.tot + s.k);
          ball(c, ex, ey, 1.1, '#fff');
        }
      }
    },
  },

  submarine: {
    name: 'Submarine ballast', col: '#17486a', pad: 8, tip: 'Tap the valves or move the slider to dive and surface',
    steps: [
      'On the surface, the submarine ballast tanks are full of air, so it floats lightly like a cork.',
      'Open the top vents! Air bubbles escape and seawater rushes in through holes at the bottom.',
      'Water is much heavier than air. As the tanks fill, the submarine becomes heavy and dives deep.',
      'To rise again, blast compressed air from steel bottles into the tanks, pushing the water back out.',
      'Light and buoyant once more, the submarine floats straight back up to the sunlit waves!',
    ],
    knobs: [['want', 'Water in tanks', 0, 1, .02]],
    start: () => ({ want: 0, fill: 0, y: 26, vy: 0, t: 0, ping: 0, bubs: [] }),
    tap(s, x, y, snd) {
      s.want = s.want > .5 ? 0 : 1;
      snd(s.want > .5 ? 'bubbles' : 'splash', { vol: .6 });
    },
    demo(s, t) { s.want = (sin(t * .6) + 1) * .5; },
    step: (s) => {
      if (s.fill < .12 && s.y < 34) return s.t > 5 ? 4 : 0;
      if (s.want > s.fill + .08) return 1;
      if (s.fill > .75) return 2;
      if (s.want < s.fill - .08) return 3;
      return s.y > 54 ? 2 : 4;
    },
    draw(c, s, dt, snd) {
      s.t += dt;
      const df = s.want - s.fill;
      s.fill += df * Math.min(1, dt * 1.4);
      const targetY = 26 + s.fill * 48;
      s.vy += (targetY - s.y) * 4 * dt; s.vy *= Math.exp(-dt * 3); s.y += s.vy * dt;
      if (s.y > 60 && Math.floor(s.t / 2.6) !== s.ping) { s.ping = Math.floor(s.t / 2.6); snd?.('sonar', { vol: .35 }); }
      if (Math.abs(df) > .05 && s.bubs.length < 24 && dt > 0) {
        s.bubs.push({ x: 34 + Math.random() * 32, y: s.y - (df > 0 ? 10 : -10), r: 1 + Math.random() * 1.5, l: 1.6 });
      }
      // sky and sea
      box(c, -40, -20, 180, 44, 0, '#9be0ff');
      ball(c, 84, 6, 7, '#ffe27a');
      const sea = c.createLinearGradient(0, 24, 0, 105);
      sea.addColorStop(0, '#2a8fc9'); sea.addColorStop(1, '#0d2b4a');
      c.fillStyle = sea; c.fillRect(-40, 24, 180, 95);
      // waves
      c.strokeStyle = '#d4f4ff'; c.lineWidth = 1.6; c.beginPath();
      for (let x = -20; x <= 120; x += 5) c.lineTo(x, 24 + sin(s.t * 3 + x * .18) * 1.4);
      c.stroke();
      // tiny friendly fish in the deep
      for (let i = 0; i < 3; i++) {
        const fx = ((s.t * (7 + i * 2) + i * 39) % 130) - 15, fy = 52 + i * 16;
        ball(c, fx, fy, 2.4, ['#ff9a5a', '#ffd66b', '#ff8fc4'][i]);
        c.fillStyle = ['#ff9a5a', '#ffd66b', '#ff8fc4'][i];
        c.beginPath(); c.moveTo(fx - 2, fy); c.lineTo(fx - 5, fy - 2.2); c.lineTo(fx - 5, fy + 2.2); c.fill();
      }
      // bubbles
      s.bubs = s.bubs.filter((b) => {
        b.l -= dt; b.y -= dt * 18; b.x += sin(s.t * 8 + b.y) * dt * 3;
        if (b.y > 24) ball(c, b.x, b.y, b.r, `rgba(215,245,255,${clamp(b.l, 0, .85)})`);
        return b.l > 0 && b.y > 22;
      });
      // cutaway yellow submarine
      c.save(); c.translate(50, s.y);
      // conning tower & periscope
      box(c, -8, -21, 16, 11, 3, '#ffd23a');
      line(c, [[0, -21], [0, -27], [5, -27]], 1.8, '#c3c9dc');
      // spinning propeller at back
      box(c, -35, -3, 5, 6, 1, '#c98f3a');
      c.fillStyle = '#dc3f38';
      c.fillRect(-37, -7 * sin(s.t * 14), 2.4, 14 * sin(s.t * 14));
      // hull
      c.fillStyle = '#ffd23a';
      c.beginPath(); c.roundRect(-32, -12, 64, 24, 12); c.fill();
      // cutaway interior: 2 ballast tanks (left & right) + middle cabin with air bottle
      for (const tx of [-24, 10]) {
        box(c, tx, -9, 14, 18, 3, '#1d2350');
        const h = s.fill * 16;
        box(c, tx + 1, 8 - h, 12, h, 1.5, '#4fb4f0');
        // top vent valve
        box(c, tx + 4, -12.5, 6, 3, 1, df > .04 ? '#7dff9a' : '#dc3f38');
        // bottom flood hole
        box(c, tx + 5, 8.5, 4, 3, 1, '#0d2b4a');
      }
      // middle crew cabin & compressed air cylinder
      box(c, -8, -9, 16, 18, 3, '#fff7e2');
      fluff(c, 0, -1, .6, '#b8e0d4', s.fill > .5 ? .3 : 0);
      // compressed air tank
      box(c, -6, 3.5, 12, 4.4, 2, df < -.04 ? '#7dff9a' : '#dc3f38');
      if (df < -.04) {
        line(c, [[-6, 5.5], [-13, 5.5]], 1.3, '#c4f4ff');
        line(c, [[6, 5.5], [13, 5.5]], 1.3, '#c4f4ff');
      }
      c.restore();
      // buoyancy vs weight arrows
      arrow(c, 88, s.y, 88, s.y + 5 + s.fill * 12, 1.8, '#ff7a5a');
      arrow(c, 12, s.y, 12, s.y - 14 + s.fill * 5, 1.8, '#7dff9a');
      label(c, 'lift', 12, s.y + 12, '#7dff9a'); label(c, 'weight', 88, s.y - 5, '#ff9a8a');
      // action pill at bottom
      box(c, 22, 87, 56, 10, 5, '#fff7e2');
      label(c, s.want > .5 ? 'tap to blow air & rise' : 'tap to flood & dive', 50, 93.4, ink);
    },
  },

  escalator: {
    name: 'Moving stairs', col: '#3b4a5e', pad: 8, tip: 'Tap to change speed or reverse the stairs',
    steps: [
      'A hidden electric motor at the top turns giant sprockets that pull two loops of strong chain.',
      'Every step has two pairs of wheels: front wheels on one rail and back wheels on an offset rail.',
      'At the flat landings, both rails sit at the same height, so the steps line up into a flat floor.',
      'On the diagonal slope, the rails shift apart, folding each flat plate into a neat level stair!',
      'At the top, the steps flatten out again, slip under the comb plate, and loop upside down underneath.',
    ],
    knobs: [['speed', 'Belt speed', -1, 1, .05]],
    start: () => ({ speed: .55, p: 0, t: 0, tick: 0 }),
    tap(s, x, y, snd) {
      s.speed = s.speed > .1 ? -.55 : s.speed < -.1 ? 0 : .65;
      snd('click-switch');
    },
    demo(s) { s.speed = .55; },
    step: (s) => (Math.abs(s.speed) < .05 ? 0 : 1 + Math.floor(s.t / 3.8) % 4),
    draw(c, s, dt, snd) {
      s.t += dt;
      s.p += s.speed * dt * 16;
      if (Math.floor(s.p / 7) !== s.tick) { s.tick = Math.floor(s.p / 7); if (Math.abs(s.speed) > .1) snd?.('tick', { vol: .18, rate: 1.1 }); }
      // upper and lower floor decks
      box(c, -20, 76, 40, 26, 0, '#59607f'); box(c, 78, 28, 42, 74, 0, '#59607f');
      // cutaway truss body
      c.fillStyle = '#253042';
      c.beginPath(); c.moveTo(8, 76); c.lineTo(24, 76); c.lineTo(74, 28); c.lineTo(94, 28); c.lineTo(94, 42); c.lineTo(82, 42); c.lineTo(32, 90); c.lineTo(8, 90); c.closePath(); c.fill();
      // top drive motor & sprocket
      gear(c, 84, 34, 6.2, 10, s.p * .16, '#ffd66b', '#dc3f38');
      gear(c, 16, 82, 5.2, 8, s.p * .18, '#a9b2cc', '#1d2350');
      label(c, 'motor', 85, 22, '#ffd66b');
      // closed track loop path (top run: flat bottom -> diagonal -> flat top -> return underneath)
      const track = [[16, 76], [28, 76], [72, 32], [84, 32], [84, 40], [74, 40], [30, 84], [16, 84], [16, 76]];
      line(c, track, 1.3, '#4fc3a8');
      // offset second track visible along slope
      const track2 = [[16, 78.5], [26, 78.5], [70, 34.5], [84, 34.5]];
      line(c, track2, 1, '#ff8a5a');
      const P = along(track);
      const N = 16;
      for (let i = 0; i < N; i++) {
        const d = (i / N) * P.tot + s.p;
        const [x, y, seg] = P.at(d);
        const onTop = seg <= 2;
        const onSlope = seg === 1;
        c.save(); c.translate(x, y);
        if (onTop) {
          // flat on landings, stepped triangular stair on slope!
          box(c, -4.5, -2.2, 9, 2.6, .6, '#ffd66b');
          if (onSlope) {
            c.fillStyle = '#c98f3a';
            c.beginPath(); c.moveTo(-4.5, 0); c.lineTo(4.5, 0); c.lineTo(4.5, -5.5); c.closePath(); c.fill();
            box(c, -4.5, -5.5, 9, 2, .5, '#fff3c4');
          }
          ball(c, -3, 1.4, 1.1, '#4fc3a8'); ball(c, 3, onSlope ? -1.4 : 1.4, 1.1, '#ff8a5a');
        } else {
          // returning underneath
          box(c, -4, -1, 8, 2.2, .5, '#8a93b0');
          ball(c, -2.6, 1.6, .9, '#4fc3a8');
        }
        c.restore();
      }
      // bunny riding up the stairs!
      const ride = ((s.p * .45) % 64 + 64) % 64;
      const rx = 20 + ride, ry = ride < 8 ? 72 : ride < 52 ? 72 - (ride - 8) : 28;
      fluff(c, rx, ry - 6, .85, '#ffb3d6', .15);
      // glass handrail above
      line(c, [[12, 60], [26, 60], [72, 16], [90, 16]], 2.2, '#1d2350');
      line(c, [[12, 60], [26, 60], [72, 16], [90, 16]], .7, '#fff4');
      label(c, 'two tracks fold the steps!', 50, 96);
    },
  },
};
