// Cutaway machines pack 6: Clever Tools, Motion & Sound (7 machines).
import { clamp, beep } from '/shared/fort.js';
import { ink, T, line, ball, box, label, gear, hyp, sin, cos, pi, mixc, arrow, smooth, along, fluff } from './helpers.js';

export const RIGS6 = {
  vinyl: {
    name: 'Record player', col: '#4f3529', pad: 8, tip: 'Tap the tonearm to drop the needle, then change speed',
    steps: [
      'Drop the tonearm! A quiet motor spins the flat black vinyl disc smoothly round and round.',
      'Under a microscope, the shiny groove is not smooth — its walls are carved with tiny sound wiggles!',
      'A super-hard diamond needle rides inside the groove and wobbles left and right over the bumps.',
      'The wobbling needle jiggles a tiny magnet inside a wire coil, making wobbly electricity.',
      'Spin the record faster and the wiggles hit quicker — turning the whole tune higher and squeakier!',
    ],
    knobs: [['rpm', 'Record speed', .45, 1.75, .05]],
    start: () => ({ down: true, arm: 1, a: 0, rpm: 1, g: 0, note: 0, t: 0 }),
    tap(s, x, y, snd) { s.down = !s.down; snd('tap'); },
    demo(s, t) { s.down = true; s.rpm = 1 + sin(t * .6) * .4; },
    step: (s) => (!s.down ? 0 : Math.abs(s.rpm - 1) > .3 ? 4 : 1 + Math.floor(s.t / 3.4) % 3),
    draw(c, s, dt, snd) {
      s.t += dt;
      s.arm += ((s.down ? 1 : 0) - s.arm) * Math.min(1, dt * 6);
      s.a += dt * s.rpm * 2.2;
      if (s.arm > .8) s.g += dt * s.rpm * 22;
      // cute turntable tune whose pitch & tempo scale with s.rpm!
      const beat = Math.floor(s.g / 9);
      if (snd && s.arm > .8 && beat !== s.note) {
        s.note = beat;
        const mel = [262, 330, 392, 523, 392, 330, 294, 392];
        beep(mel[((beat % 8) + 8) % 8] * s.rpm, .2 / s.rpm, { type: 'triangle', vol: .06 });
      }
      // top half: turntable & vinyl disc
      box(c, 8, 4, 84, 48, 5, '#8a5a34');
      box(c, 11, 7, 78, 42, 3, '#c98f5a');
      // vinyl record (x=42, y=28, R=20)
      const RX = 42, RY = 28;
      ball(c, RX, RY, 20, '#181a24');
      c.strokeStyle = '#ffffff1c'; c.lineWidth = .5;
      for (const r of [17, 14, 11, 8.5]) { c.beginPath(); c.arc(RX, RY, r, 0, T); c.stroke(); }
      ball(c, RX, RY, 6.8, '#dc3f38'); ball(c, RX, RY, 1.4, '#fff');
      // rotating white highlight dot on label
      ball(c, RX + cos(s.a) * 4.2, RY + sin(s.a) * 4.2, 1.1, '#ffd66b');
      // brass tonearm pivoting onto groove
      const pvt = [78, 14], ang = 2.05 + s.arm * .36;
      const tipX = pvt[0] + cos(ang) * 26, tipY = pvt[1] + sin(ang) * 26;
      ball(c, ...pvt, 4.5, '#c3c9dc');
      line(c, [pvt, [tipX, tipY]], 2.2, '#ffd66b');
      box(c, tipX - 3, tipY - 2, 6, 4, 1, '#dc3f38');
      // bottom half: giant microscope zoom of the wavy groove & diamond stylus!
      box(c, 8, 56, 84, 34, 5, '#1d2350');
      const wob = s.arm > .8 ? sin(s.g * .7) * 2.6 + sin(s.g * 1.9) * 1.2 : 0;
      const pts = [];
      for (let x = 11; x <= 89; x += 2) {
        const k = (x - 50) * .22 + s.g * .7;
        pts.push([x, 79 + sin(k) * 2.6 + sin(k * 2.7) * 1.2]);
      }
      smooth(c, pts, 3.6, '#343a5e');
      smooth(c, pts, 1.4, '#ffd66b');
      // diamond stylus riding the groove + magnet jiggling inside coil!
      const ny = 79 + wob - (1 - s.arm) * 8;
      // coil & magnet at top of zoom box
      box(c, 42, 59, 16, 8, 2, '#c98f3a');
      box(c, 46 + wob * .7, 61, 8, 4, 1, '#dc3f38');
      line(c, [[50 + wob * .5, 65], [50, ny]], 2, '#dfe6f7');
      c.fillStyle = '#a8e4ff'; c.beginPath(); c.moveTo(47.5, ny - 4); c.lineTo(52.5, ny - 4); c.lineTo(50, ny); c.fill();
      if (s.arm > .8) {
        for (let i = 0; i < 2; i++) label(c, '♪', 78 + i * 7, 68 - ((s.t * 9 + i * 5) % 10), '#ffe27a');
      }
      label(c, 'microscope view: wavy groove', 50, 96);
    },
  },

  compass: {
    name: 'Magnetic compass', col: '#264d47', pad: 8, tip: 'Drag the bar magnet around, or turn the brass ring',
    steps: [
      'Earth acts like a giant invisible magnet, with magnetic field lines curving towards the North.',
      'Inside the compass, a light magnetised needle balances on a sharp ruby pin so it turns easily.',
      'Opposite magnetic poles pull together, so the red North tip swings to point straight North.',
      'Turn the brass dial! The case rotates, yet the needle stubbornly keeps pointing North.',
      'Bring the toy bar magnet close! Up close its field beats Earth, pulling the needle right towards it!',
    ],
    knobs: [['dial', 'Turn brass ring', 0, 360, 2]],
    start: () => ({ dial: 0, mx: 86, my: 78, na: -pi / 2, nv: 0, t: 0, grab: false, near: false }),
    down(s, x, y) { if (hyp(x - s.mx, y - s.my) < 16) s.grab = 'mag'; else s.grab = 'dial'; s.last = Math.atan2(y - 50, x - 50); },
    move(s, x, y, snd) {
      if (s.grab === 'mag') { s.mx = clamp(x, 8, 92); s.my = clamp(y, 8, 92); }
      else if (s.grab === 'dial') {
        const a = Math.atan2(y - 50, x - 50); let d = a - (s.last ?? a);
        if (d > pi) d -= T; if (d < -pi) d += T;
        s.dial = ((s.dial + d * 180 / pi) % 360 + 360) % 360; s.last = a;
        if (Math.abs(d) > .15) snd('tick', { vol: .2 });
      }
    },
    up(s) { s.grab = false; },
    tap(s, x, y, snd) {
      s.grab = false;
      const close = hyp(s.mx - 50, s.my - 50) < 34;
      s.mx = close ? 86 : 74; s.my = close ? 78 : 34;
      snd('pop', { vol: .45 });
    },
    demo(s, t) { s.dial = (t * 25) % 360; s.mx = 82 + cos(t * .9) * 10; s.my = 48 + sin(t * .9) * 28; },
    step: (s) => (s.near ? 4 : s.dial > 20 && s.dial < 340 ? 3 : Math.floor(s.t / 3.4) % 3),
    draw(c, s, dt, snd) {
      s.t += dt;
      // compute magnetic field at centre (50,50): Earth points North (0, -1) + bar magnet!
      const dx = s.mx - 50, dy = s.my - 50, dist = Math.max(12, hyp(dx, dy));
      const magStr = dist < 44 ? (44 / dist) ** 2 * .9 : 0;
      const near = dist < 38;
      if (near && !s.near) { s.near = true; snd?.('pop', { vol: .4 }); }
      if (!near) s.near = false;
      const fx = (dx / dist) * magStr, fy = -1 + (dy / dist) * magStr;
      const target = Math.atan2(fy, fx);
      let diff = target - s.na;
      while (diff > pi) diff -= T; while (diff < -pi) diff += T;
      s.nv += diff * 26 * dt; s.nv *= Math.exp(-dt * 4.5); s.na += s.nv * dt;
      // faint Earth magnetic field lines running South -> North
      for (const lx of [16, 33, 50, 67, 84]) {
        c.strokeStyle = '#ffffff1c'; c.lineWidth = 1;
        c.beginPath(); c.moveTo(lx, 96); c.lineTo(lx, 6); c.stroke();
        arrow(c, lx, 16, lx, 8, .9, '#ffffff33');
      }
      label(c, 'EARTH NORTH', 50, 7, '#7dff9a');
      // brass pocket compass casing
      ball(c, 50, 52, 31, '#c98f3a');
      ball(c, 50, 52, 28, '#ffd66b');
      ball(c, 50, 52, 24.5, '#fff7e2');
      // rotating compass rose ring
      c.save(); c.translate(50, 52); c.rotate(s.dial * pi / 180);
      for (let i = 0; i < 16; i++) {
        const a = i * T / 16;
        line(c, [[cos(a) * 20, sin(a) * 20], [cos(a) * (i % 4 ? 22.5 : 24), sin(a) * (i % 4 ? 22.5 : 24)]], i % 4 ? .7 : 1.4, ink);
      }
      label(c, 'N', 0, -14.5, '#dc3f38'); label(c, 'S', 0, 18.5, ink);
      label(c, 'E', 16.5, 1.5, ink); label(c, 'W', -16.5, 1.5, ink);
      c.restore();
      // floating magnetised needle balanced on ruby pivot!
      c.save(); c.translate(50, 52); c.rotate(s.na);
      c.fillStyle = '#dc3f38'; c.beginPath(); c.moveTo(19, 0); c.lineTo(0, -3.6); c.lineTo(0, 3.6); c.closePath(); c.fill();
      c.fillStyle = '#3f9fdc'; c.beginPath(); c.moveTo(-19, 0); c.lineTo(0, -3.6); c.lineTo(0, 3.6); c.closePath(); c.fill();
      ball(c, 0, 0, 2.4, '#ffd66b'); ball(c, 0, 0, 1.1, '#dc3f38');
      c.restore();
      // draggable handheld bar magnet (South pole pulls red North tip!)
      c.save(); c.translate(s.mx, s.my);
      box(c, -9, -4.5, 9, 9, 1.5, '#3f9fdc'); box(c, 0, -4.5, 9, 9, 1.5, '#dc3f38');
      label(c, 'S', -4.5, 1.5); label(c, 'N', 4.5, 1.5);
      c.restore();
      label(c, near ? 'magnet beats Earth!' : 'drag magnet closer', 50, 95, near ? '#ffd66b' : '#fff');
    },
  },

  pulley: {
    name: 'Block & tackle', col: '#5a4326', pad: 8, tip: 'Drag the rope down to hoist the baby elephant',
    steps: [
      'With 1 rope, pulling down lifts the elephant up, yet you must pull with its entire weight.',
      'Add a 2nd wheel! Now two strands share the elephant, cutting your pulling effort right in half!',
      'Add 4 ropes! Each strand carries just a quarter of the load — even one kid can hoist an elephant!',
      'There is a fair trade: with 4 ropes, lifting the elephant one step takes four steps of rope.',
      'Same work, spread out gently over a longer pull — that clever trick is mechanical advantage!',
    ],
    knobs: [['ropes', 'Supporting ropes', 1, 4, 1], ['pull', 'Pull rope', 0, 1, .02]],
    start: () => ({ ropes: 2, pull: .2, t: 0, grab: false, top: false, tick: 0 }),
    down(s, x, y) { if (x > 66 && y < 84) s.grab = true; },
    move(s, x, y) { if (s.grab) s.pull = clamp((y - 22) / 56, 0, 1); },
    up(s) { s.grab = false; },
    tap(s, x, y, snd) {
      s.grab = false;
      if (y > 84) { s.ropes = s.ropes === 1 ? 2 : s.ropes === 2 ? 4 : 1; snd('click-switch'); }
      else { s.pull = s.pull > .5 ? .1 : .95; snd('tick'); }
    },
    demo(s, t) { s.ropes = [1, 2, 4][Math.floor(t / 4.5) % 3]; s.pull = (sin(t * 1.1) + 1) * .48; },
    step: (s) => (s.pull > .82 ? 4 : s.ropes === 1 ? 0 : s.ropes === 2 ? 1 : s.pull > .4 ? 3 : 2),
    draw(c, s, dt, snd) {
      s.t += dt;
      // height elephant rises = pull / ropes (more ropes = gentler lift per metre pulled!)
      const lift = (s.pull / s.ropes) * 40;
      const loadY = 66 - lift;
      const handY = 24 + s.pull * 52;
      if (s.pull > .9 && !s.top) { s.top = true; snd?.('elephant', { vol: .45 }); }
      if (s.pull < .7) s.top = false;
      const tk = Math.floor(s.pull * 14);
      if (tk !== s.tick) { s.tick = tk; snd?.('tick', { vol: .2 }); }
      // overhead wooden crane beam
      box(c, 8, 6, 84, 7, 2, '#8a5a34');
      // draw upper & lower pulley sheaves and continuous rope strands
      const n = Math.round(s.ropes);
      const topY = 19, botY = loadY - 12;
      const startX = 46 - (n - 1) * 4.5;
      // supporting vertical rope strands
      for (let i = 0; i < n; i++) {
        const rx = startX + i * 9;
        line(c, [[rx, topY], [rx, botY]], 1.4, '#ffd66b');
      }
      // pulling rope running to right hand
      const rightWheelX = startX + (n - 1) * 9 + 4;
      line(c, [[rightWheelX, topY], [78, topY], [78, handY]], 1.6, '#ffe27a');
      // upper fixed pulley block
      const spin = s.pull * 10;
      box(c, startX - 5, 13, (n - 1) * 9 + 14, 12, 3, '#c98f3a');
      for (let i = 0; i < Math.ceil(n / 2) + (n === 1 ? 0 : 0); i++) {
        gear(c, startX + i * 9, topY, 4.2, 8, spin, '#dfe6f7', '#dc3f38');
      }
      gear(c, 78, topY, 4.2, 8, spin, '#dfe6f7', '#dc3f38');
      // lower moving pulley block (for n >= 2)
      if (n >= 2) {
        box(c, startX - 4, botY - 5, (n - 1) * 9 + 8, 10, 3, '#c98f3a');
        for (let i = 0; i < Math.floor(n / 2); i++) gear(c, startX + 4.5 + i * 9, botY, 3.8, 8, -spin, '#dfe6f7', '#3f9fdc');
      }
      // cute baby elephant in a sling!
      const ex = 46, ey = loadY;
      line(c, [[ex, botY + 4], [ex, ey - 4]], 1.5, '#c3c9dc');
      ball(c, ex, ey + 5, 8.5, '#8fa0bd'); // body
      ball(c, ex - 6, ey + 2, 5.5, '#9fb0cc'); // ear
      ball(c, ex + 6, ey + 2, 5.5, '#9fb0cc'); // ear
      ball(c, ex, ey + 2, 6, '#a9b8d4'); // head
      ball(c, ex - 2, ey + 1, .9, ink); ball(c, ex + 2, ey + 1, .9, ink);
      c.strokeStyle = '#a9b8d4'; c.lineWidth = 2.4; c.lineCap = 'round';
      c.beginPath(); c.moveTo(ex, ey + 4); c.quadraticCurveTo(ex + 2, ey + 9, ex + 5, ey + 7); c.stroke();
      label(c, '100 kg', ex, ey + 18, '#ffd66b');
      // pulling handle & live effort gauge!
      box(c, 71, handY, 14, 7, 3, '#dc3f38');
      label(c, `${Math.round(100 / n)} kg`, 78, handY + 12, '#7dff9a');
      label(c, 'pull!', 78, handY + 4.8);
      // wheel selector pill at bottom
      box(c, 18, 86, 64, 10, 5, '#fff7e2');
      label(c, `${n} rope${n > 1 ? 's' : ''} (tap to change)`, 50, 92.6, ink);
    },
  },

  pendulum: {
    name: 'Pendulum swing', col: '#323a6b', pad: 8, tip: 'Drag the brass bob sideways and let it swing',
    steps: [
      'Pull the heavy brass bob to one side and let go! Gravity pulls it downwards, speeding it up.',
      'At the bottom, momentum carries the bob rushing right past the middle and up the other side.',
      'Gravity slows it to a gentle stop at the peak of its swing, then pulls it straight back again.',
      'Shorten the rod and it beats faster; lengthen the rod and it takes slow, grand swings!',
      'Big swings and small swings take almost the exact same time — that is why clocks trust pendulums!',
    ],
    knobs: [['len', 'Rod length', .35, 1, .02]],
    start: () => ({ a: .68, v: 0, len: .75, grab: false, t: 0, side: 1, swings: 0, trail: [] }),
    down(s, x, y) { s.grab = true; s.v = 0; s.a = clamp(Math.atan2(x - 50, y - 18), -1.15, 1.15); },
    move(s, x, y) { if (s.grab) { s.a = clamp(Math.atan2(x - 50, y - 18), -1.15, 1.15); s.v = 0; } },
    up(s) { s.grab = false; },
    tap(s) { s.grab = false; s.a = s.a >= 0 ? -.85 : .85; s.v = 0; },
    demo(s, t) { s.len = .72 + sin(t * .35) * .25; if (Math.abs(s.a) < .05 && Math.abs(s.v) < .05) s.a = .75; },
    step: (s) => {
      if (s.grab) return 0;
      if (s.len < .5) return 3;
      if (s.swings > 4 && Math.abs(s.a) < .2) return 4;
      return Math.abs(s.v) > 1.2 ? 1 : 2;
    },
    draw(c, s, dt, snd) {
      s.t += dt;
      const L = 24 + s.len * 36; // 36..60 units
      if (!s.grab) {
        const g = 240 / L; // shorter rod => faster angular frequency!
        s.v += -g * sin(s.a) * dt;
        s.v *= Math.exp(-dt * .08); // tiny gentle damping (escapement keeps it ticking!)
        if (Math.abs(s.a) < .1 && Math.abs(s.v) < .45) s.v += Math.sign(s.v || 1) * dt * .8;
        s.a += s.v * dt;
        const side = s.a >= 0 ? 1 : -1;
        if (side !== s.side) { s.side = side; s.swings++; snd?.('clock-tick', { vol: .45, rate: 1.3 - s.len * .4 }); }
      }
      // wooden clock housing & top escapement anchor
      const px = 50, py = 18;
      gear(c, px, py + 7, 9, 12, s.swings * T / 24, '#c98f5a', '#1d2350');
      c.save(); c.translate(px, py); c.rotate(s.a * .65);
      c.strokeStyle = '#dfe6f7'; c.lineWidth = 2.6; c.lineCap = 'round';
      c.beginPath(); c.moveTo(-9, 6); c.quadraticCurveTo(0, -6, 9, 6); c.stroke();
      c.restore();
      // arc guide behind bob
      c.strokeStyle = '#ffffff26'; c.setLineDash([2, 2]); c.lineWidth = 1;
      c.beginPath(); c.arc(px, py, L, pi / 2 - 1.1, pi / 2 + 1.1); c.stroke(); c.setLineDash([]);
      // bob position
      const bx = px + sin(s.a) * L, by = py + cos(s.a) * L;
      if (dt > 0) { s.trail.push([bx, by]); if (s.trail.length > 18) s.trail.shift(); }
      for (let i = 0; i < s.trail.length; i++) ball(c, s.trail[i][0], s.trail[i][1], 1.1, `rgba(255,214,107,${(i / 18) * .5})`);
      line(c, [[px, py], [bx, by]], 2, '#ffd66b');
      ball(c, px, py, 2.6, '#dc3f38');
      ball(c, bx, by, 7.6, '#ffae2b'); ball(c, bx - 2.2, by - 2.2, 2.2, '#fff3c4');
      // live Height vs Speed energy bars at bottom!
      const pe = clamp((1 - cos(s.a)) / .55, 0, 1);
      const ke = clamp((s.v * s.v) / 6, 0, 1);
      box(c, 8, 86, 38, 6, 3, '#1a2042'); box(c, 8, 86, 38 * pe, 6, 3, '#ffd66b');
      label(c, 'height energy', 27, 97, '#ffd66b');
      box(c, 54, 86, 38, 6, 3, '#1a2042'); box(c, 54, 86, 38 * ke, 6, 3, '#4fc3a8');
      label(c, 'speed energy', 73, 97, '#7dff9a');
      label(c, s.len < .55 ? 'short = fast beat' : s.len > .82 ? 'long = slow beat' : 'steady beat', 50, 10);
    },
  },

  traffic: {
    name: 'Traffic light & loop', col: '#34495e', pad: 8, tip: 'Drag the red car over the buried road coil',
    steps: [
      'Drive the metal car up to the white line. Hidden beneath the tarmac lies a flat copper wire loop.',
      'Electricity flows through the buried loop, creating an invisible magnetic field right above the road.',
      'When a metal car stops over the coil, it shifts that field, telling the box: a car is waiting!',
      'Inside the roadside controller box, a timer and relay switches plan the turn safely.',
      'Click! The relay switches power from Red to Amber to Green, and the car zooms happily through!',
    ],
    knobs: [['car', 'Drive car', 0, 1, .02]],
    start: () => ({ car: .12, phase: 0, timer: 0, sensed: false, t: 0, grab: false, auto: false }),
    down(s, x, y) { if (y < 60) { s.grab = true; s.auto = false; } },
    move(s, x) { if (s.grab) s.car = clamp((x - 10) / 80, 0, 1); },
    up(s) { s.grab = false; },
    tap(s, x, y, snd) {
      s.grab = false;
      if (s.car > .75) { s.car = .1; s.phase = 0; s.timer = 0; snd('swoosh-in', { vol: .4 }); }
      else { s.auto = true; snd('tap'); }
    },
    demo(s, t) { s.auto = true; if (s.car > .95 && t % 1 < .1) { s.car = .08; s.phase = 0; s.timer = 0; } },
    step: (s) => (s.phase === 2 ? 4 : s.phase === 1 ? 3 : s.sensed ? 2 : s.car > .2 ? 1 : 0),
    draw(c, s, dt, snd) {
      s.t += dt;
      const cx = 10 + s.car * 80;
      // road induction loop sits at x = 34..56
      const overCoil = cx > 30 && cx < 58;
      if (s.auto) {
        if (s.phase === 2 || cx < 42) s.car = Math.min(1, s.car + dt * .28);
        if (s.car >= 1) { s.car = .08; s.phase = 0; s.timer = 0; }
      }
      if (overCoil && !s.sensed && s.phase === 0) { s.sensed = true; s.timer = 0; snd?.('click-switch', { vol: .5 }); }
      if (!overCoil && s.phase === 0) s.sensed = false;
      if (s.sensed && s.phase === 0) {
        s.timer += dt;
        if (s.timer > 1.3) { s.phase = 1; s.timer = 0; snd?.('click-switch', { vol: .6 }); }
      } else if (s.phase === 1) {
        s.timer += dt;
        if (s.timer > 1.1) { s.phase = 2; s.timer = 0; snd?.('go', { vol: .5 }); }
      } else if (s.phase === 2) {
        s.timer += dt;
        if (!overCoil && s.timer > 1.8) { s.phase = 0; s.sensed = false; s.timer = 0; snd?.('click-switch', { vol: .4 }); }
      }
      // sky, road surface & underground cutaway soil
      box(c, -20, 48, 140, 8, 0, '#444c5c'); // tarmac
      box(c, -20, 56, 140, 54, 0, '#4a3525'); // underground cutaway earth
      box(c, 58, 48, 2.4, 8, 0, '#fff'); // white stop line
      // buried copper induction coil under tarmac!
      box(c, 32, 56.5, 24, 5, 2, '#2a1d14');
      for (let i = 0; i < 4; i++) line(c, [[35 + i * 5.8, 57], [35 + i * 5.8, 61]], 1.4, overCoil ? '#ffd66b' : '#c98f3a');
      // magnetic field arcs above buried coil!
      c.strokeStyle = overCoil ? '#ffd66b' : '#5fd0ff88'; c.lineWidth = overCoil ? 1.4 : .9;
      for (const r of [6, 11]) { c.beginPath(); c.arc(44, 55, r, pi, T); c.stroke(); }
      label(c, overCoil ? 'car detected!' : 'buried copper coil', 44, 68, overCoil ? '#ffd66b' : '#fff');
      // underground wire to roadside controller box (x=72, y=64)
      line(c, [[56, 59], [72, 59], [72, 66]], 1.8, overCoil || s.phase > 0 ? '#ffd66b' : '#3f9fdc');
      box(c, 68, 66, 26, 24, 3, '#59607f'); box(c, 71, 69, 20, 18, 2, '#1d2350');
      // relay switch arm inside controller box
      const relayAng = s.phase === 0 ? -.45 : s.phase === 1 ? 0 : .45;
      c.save(); c.translate(76, 78); c.rotate(relayAng);
      line(c, [[0, 0], [11, 0]], 2, '#ffd66b'); c.restore();
      ball(c, 88, 73, 1.5, s.phase === 0 ? '#ff5a5a' : '#59607f');
      ball(c, 88, 78, 1.5, s.phase === 1 ? '#ffd66b' : '#59607f');
      ball(c, 88, 83, 1.5, s.phase === 2 ? '#7dff9a' : '#59607f');
      label(c, 'relay box', 81, 95);
      // traffic light pole & 3 glowing lamps
      line(c, [[72, 48], [72, 16]], 3, '#c3c9dc');
      box(c, 66, 8, 12, 28, 3, '#1d2350');
      ball(c, 72, 14, 3.6, s.phase === 0 ? '#ff4a4a' : '#4a1c1c');
      ball(c, 72, 22, 3.6, s.phase === 1 ? '#ffd66b' : '#4a3d1c');
      ball(c, 72, 30, 3.6, s.phase === 2 ? '#4fd67a' : '#1c4a2a');
      // cute red car on road
      c.save(); c.translate(cx, 44);
      box(c, -10, -3, 20, 6.5, 2.5, '#dc3f38');
      c.fillStyle = '#dc3f38'; c.beginPath(); c.moveTo(-6, -3); c.lineTo(-3, -8); c.lineTo(4, -8); c.lineTo(7, -3); c.fill();
      box(c, -2, -7, 5, 3.5, 1, '#bfe6ff');
      ball(c, -6, 3.5, 2.6, ink); ball(c, 6, 3.5, 2.6, ink);
      c.restore();
      if (!overCoil && s.phase === 0) label(c, 'tap or drag car to line', 32, 22, '#ffd66b');
    },
  },

  windup: {
    name: 'Wind-up toy', col: '#6b3e5e', pad: 8, tip: 'Tap or drag the brass key to wind the tin bunny',
    steps: [
      'Turn the brass key to coil the flat blue steel spiral spring tighter and tighter inside.',
      'A tiny clicking tooth called a ratchet stops the spring from spinning backwards between turns.',
      'Your turning energy is now stored safely inside the tight spring, itching to unwind!',
      'Let go! The unwinding spring drives a train of gears connected to the hopping legs.',
      'A spinning governor wheel slows the rush down so the bunny hops steadily instead of zooming off!',
    ],
    knobs: [['charge', 'Spring wind', 0, 1, .02]],
    start: () => ({ charge: .4, keyA: 0, run: 0, floor: 0, t: 0, tick: 0, hop: 0, grab: false }),
    down(s, x, y) { if (x < 34) { s.grab = true; s.last = Math.atan2(y - 52, x - 18); } },
    move(s, x, y, snd) {
      if (!s.grab) return;
      const a = Math.atan2(y - 52, x - 18); let d = a - (s.last ?? a);
      if (d > pi) d -= T; if (d < -pi) d += T;
      s.keyA += d; s.charge = clamp(s.charge + Math.abs(d) * .16, 0, 1); s.last = a;
      if (Math.floor(s.charge * 12) !== s.tick) { s.tick = Math.floor(s.charge * 12); snd('clock-tick', { vol: .45, rate: 1.4 }); }
    },
    up(s) { s.grab = false; },
    tap(s, x, y, snd) { s.grab = false; s.charge = clamp(s.charge + .32, 0, 1); s.keyA += 1.6; snd('clock-tick', { vol: .5, rate: 1.4 }); },
    demo(s, t) { if (s.charge < .15 && t % 5 < .5) s.charge = .85; },
    step: (s) => (s.grab ? 1 : s.charge < .04 ? 0 : s.charge > .72 ? 2 : 3 + Math.floor(s.t / 3) % 2),
    draw(c, s, dt, snd) {
      s.t += dt;
      let spd = 0;
      if (!s.grab && s.charge > .005) {
        spd = 2.6 + s.charge * 2.2; // governor keeps speed steady!
        s.charge = Math.max(0, s.charge - dt * .11);
        s.run += spd * dt;
        s.floor += spd * dt * 10;
        const h = Math.floor(s.run / pi);
        if (h !== s.hop) { s.hop = h; snd?.('tick', { vol: .3, rate: 1.2 }); }
      }
      const bounce = spd > .2 ? Math.abs(sin(s.run)) * 5 : 0;
      // carpet floor scrolling beneath bunny!
      box(c, -40, 84, 180, 30, 0, '#4a243d');
      for (let i = 0; i < 14; i++) box(c, ((i * 18 - s.floor) % 252 + 252) % 252 - 50, 87, 8, 2, 1, '#ffd66b44');
      c.save(); c.translate(0, -bounce);
      // brass winding key sticking out the back (left)
      line(c, [[16, 52], [36, 52]], 2.4, '#ffd66b');
      c.save(); c.translate(14, 52); c.scale(1, .4 + Math.abs(cos(s.keyA)) * .6);
      c.strokeStyle = '#ffd66b'; c.lineWidth = 2.6;
      c.beginPath(); c.arc(0, -6, 5, 0, T); c.arc(0, 6, 5, 0, T); c.stroke();
      c.restore();
      // cutaway tin bunny shell!
      c.fillStyle = '#b8e0d4';
      c.beginPath(); c.ellipse(54, 54, 28, 21, 0, 0, T); c.fill();
      c.beginPath(); c.arc(76, 36, 12, 0, T); c.fill(); // head
      c.beginPath(); c.ellipse(73, 17, 4, 11, -.2, 0, T); c.ellipse(81, 17, 4, 11, .15, 0, T); c.fill(); // ears
      ball(c, 81, 34, 1.5, ink); ball(c, 87, 37, 1.6, '#ff8fc4');
      // cutaway interior oval showing mainspring, ratchet, gears & governor!
      c.fillStyle = '#241a33'; c.beginPath(); c.ellipse(53, 54, 23, 16, 0, 0, T); c.fill();
      // flat spiral blue-steel mainspring (coils tighter as s.charge increases!)
      c.strokeStyle = '#5fd0ff'; c.lineWidth = 1.4; c.beginPath();
      const turns = 2.2 + s.charge * 2.2;
      for (let i = 0; i <= 60; i++) {
        const f = i / 60, a = f * turns * T - s.run * 1.2;
        const r = 2 + f * (11.5 - s.charge * 3.5);
        const px = 42 + cos(a) * r, py = 54 + sin(a) * r;
        i ? c.lineTo(px, py) : c.moveTo(px, py);
      }
      c.stroke();
      // ratchet tooth & gear train + spinning governor wheel!
      gear(c, 58, 56, 7.5, 10, s.run * 1.4, '#ffd66b', '#dc3f38');
      gear(c, 68, 49, 4.6, 8, -s.run * 2.8, '#ff8a5a', '#fff'); // fast governor wheel
      line(c, [[45, 42], [53, 48]], 1.6, '#7dff9a'); // ratchet pawl
      // hopping tin feet driven by crank!
      for (const m of [-1, 1]) {
        const ang = s.run + (m > 0 ? 0 : pi);
        const fx = 54 + cos(ang) * 7, fy = 78 + sin(ang) * 3;
        line(c, [[56, 68], [fx, fy]], 2.6, '#ffd66b');
        box(c, fx - 3, fy, 9, 3.6, 1.8, '#dc3f38');
      }
      c.restore();
      label(c, 'spring', 42, 34, '#5fd0ff'); label(c, 'governor', 68, 36, '#ff8a5a');
      box(c, 22, 90, 56, 7, 3.5, '#1d2350'); box(c, 22, 90, 56 * s.charge, 7, 3.5, '#ffd66b');
      label(c, s.charge < .05 ? 'tap key to wind!' : 'stored energy', 50, 95, s.charge > .5 ? ink : '#fff');
    },
  },

  catapult: {
    name: 'Torsion catapult', col: '#5e4229', pad: 8, tip: 'Drag the wooden arm down to twist the rope, then let go!',
    steps: [
      'Pull the wooden arm back to twist the thick bundle of ropes tighter and tighter.',
      'Twisted rope stores elastic energy, just like a twisted rubber band desperate to untwist.',
      'Release the latch! The twisted rope snaps straight, whipping the throwing arm upwards in a flash.',
      'The arm smacks into the padded crossbar and stops — yet the soft beanbag keeps flying forwards!',
      'Forward speed and downward gravity blend together into a smooth curved arch called a parabola!',
    ],
    knobs: [['twist', 'Rope twist', 0, 1, .02]],
    start: () => ({ twist: .55, arm: .55, grab: false, fly: false, bx: 20, by: 60, vx: 0, vy: 0, arc: [], hit: 0, t: 0, tick: 0 }),
    fire(s, snd) {
      if (s.twist < .12) s.twist = .7;
      s.fly = true; s.arc = []; s.hit = 0;
      s.bx = 34; s.by = 48;
      s.vx = 26 + s.twist * 44; s.vy = -(22 + s.twist * 36);
      s.twist = 0;
      snd?.('boing', { vol: .6 }); snd?.('whoosh', { vol: .5 });
    },
    down(s, x, y) {
      if (x < 50 && y > 30) { s.grab = true; s.fly = false; s.arc = []; }
    },
    move(s, x, y, snd) {
      if (!s.grab) return;
      s.twist = clamp((54 - x) / 30, 0, 1);
      const tk = Math.floor(s.twist * 8);
      if (tk !== s.tick) { s.tick = tk; snd('tick', { vol: .35, rate: .8 + s.twist * .5 }); }
    },
    up(s) {
      if (s.grab && s.twist > .15) { s.grab = false; this.fire(s, null); s.justFired = true; }
      else s.grab = false;
    },
    tap(s, x, y, snd) { s.grab = false; this.fire(s, snd); },
    demo(s, t) {
      const m = t % 5;
      if (m < 2.2) { s.fly = false; s.twist = m / 2.2 * .85; }
      else if (!s.fly && m < 2.5) this.fire(s, null);
    },
    step: (s) => (s.hit > 0 ? 4 : s.fly ? 3 : s.twist > .65 ? 1 : s.twist > .15 ? 0 : 2),
    draw(c, s, dt, snd) {
      s.t += dt;
      if (s.justFired) { s.justFired = false; snd?.('boing', { vol: .55 }); snd?.('whoosh', { vol: .45 }); }
      s.hit = Math.max(0, s.hit - dt);
      s.arm += (s.twist - s.arm) * Math.min(1, dt * (s.fly ? 22 : 10));
      if (s.fly) {
        s.vy += 58 * dt; // gravity!
        s.bx += s.vx * dt; s.by += s.vy * dt;
        if (dt > 0) { s.arc.push([s.bx, s.by]); if (s.arc.length > 50) s.arc.shift(); }
        if (s.by >= 79) {
          s.by = 79; s.fly = false; s.hit = 2.6;
          snd?.(s.bx > 68 && s.bx < 96 ? 'good' : 'bump', { vol: .55 });
        }
      }
      // castle lawn & cushion target stack on right!
      box(c, -40, 82, 180, 30, 0, '#4fb868');
      box(c, 74, 72, 18, 10, 4, '#ff8fc4');
      box(c, 76, 64, 14, 9, 4, '#ffd66b');
      label(c, 'cushions', 83, 89);
      // heavy wooden catapult frame (left side)
      box(c, 10, 76, 36, 6, 1.5, '#8a5a34');
      line(c, [[30, 76], [30, 50]], 4, '#a86b3a'); // upright stop post
      box(c, 26, 48, 8, 4.4, 2, '#dc3f38'); // padded crossbar stop!
      // throwing arm pivoting from twisted rope skein at (30, 74)
      const ang = -1.35 - s.arm * 1.45; // -1.35 = stopped at crossbar, -2.8 = pulled right back!
      const cupX = 30 + cos(ang) * 26, cupY = 74 + sin(ang) * 26;
      line(c, [[30, 74], [cupX, cupY]], 3.2, '#e8c890');
      // leather cup at end of arm
      ball(c, cupX, cupY, 3.6, '#6a4326');
      // cutaway twisted rope skein glowing warmly as twist grows!
      const ropeCol = mixc([215, 185, 130], [255, 120, 60], s.arm);
      ball(c, 30, 74, 5.5, '#3a2418');
      for (let i = -2; i <= 2; i++) {
        line(c, [[26, 74 + i * 1.4], [34, 74 + i * 1.4 + s.arm * 2.4]], 1.1, ropeCol);
      }
      label(c, 'twisted rope', 30, 89, s.arm > .4 ? '#ffd66b' : '#fff');
      // parabolic arc trail!
      if (s.arc.length > 1) {
        c.setLineDash([2, 2]);
        smooth(c, s.arc, 1.2, '#ffe27a');
        c.setLineDash([]);
      }
      // soft plush beanbag (in cup or flying!)
      const fx = s.fly || s.hit > 0 ? s.bx : cupX;
      const fy = s.fly || s.hit > 0 ? s.by : cupY - 2;
      ball(c, fx, fy, 4, '#5fd0ff');
      ball(c, fx - 1.2, fy - 1, .7, ink); ball(c, fx + 1.2, fy - 1, .7, ink);
      if (s.hit > 0 && s.bx > 68 && s.bx < 96) label(c, 'SOFT LANDING!', 76, 56, '#ffd66b');
      else if (!s.fly) label(c, s.twist > .2 ? 'tap to fire!' : 'drag arm back!', 48, 22, '#ffd66b');
    },
  },
};
