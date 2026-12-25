// Cutaway machines pack 5: Water, Wind, Sun, Lenses & Reeds (7 machines).
import { clamp, beep } from '/shared/fort.js';
import { ink, T, line, ball, box, label, gear, hyp, sin, cos, pi, mixc, arrow, smooth, along } from './helpers.js';

export const RIGS5 = {
  magnifying: {
    name: 'Magnifying glass', col: '#2d5a3b', pad: 8, tip: 'Drag the lens left and right over the ladybird',
    steps: [
      'Hold the curved convex lens close to the ladybird. It is thicker in the middle than at the edges.',
      'Light from the ladybird bends inwards as it passes through the curved glass toward your eye.',
      'Your brain assumes light travels in straight lines, so it traces the bent rays straight back.',
      'Those dotted virtual lines spread out wider, making you see a giant, upright ladybird!',
      'Pull the lens too far away and the rays cross over — the view flips blurry and upside down!',
    ],
    knobs: [['dist', 'Lens distance', .1, 1, .01]],
    start: () => ({ dist: .45, t: 0, sweet: false, grab: false }),
    down(s, x) { if (x > 20 && x < 84) s.grab = true; },
    move(s, x) { if (s.grab) s.dist = clamp((x - 24) / 52, .1, 1); },
    up(s) { s.grab = false; },
    tap(s, x, y, snd) { s.grab = false; s.dist = .48; snd('sparkle', { vol: .5 }); },
    demo(s, t) { s.dist = .5 + sin(t * .8) * .38; },
    step: (s) => (s.dist > .78 ? 4 : s.dist > .32 && s.dist < .66 ? 3 : Math.floor(s.t / 3.4) % 3),
    draw(c, s, dt, snd) {
      s.t += dt;
      const lensX = 24 + s.dist * 52; // sweet spot around 0.45..0.62 (lensX ~ 48..56)
      const inverted = s.dist > .78;
      const sweet = s.dist > .35 && s.dist < .65;
      if (sweet && !s.sweet) { s.sweet = true; snd?.('pop', { vol: .45 }); }
      if (!sweet) s.sweet = false;
      const bug = (x, y, sc, flip = 1, alpha = 1) => {
        c.save(); c.globalAlpha *= alpha; c.translate(x, y); c.scale(sc, sc * flip);
        ball(c, 0, -5, 3, ink); // head
        ball(c, 0, 1, 5.5, '#dc3f38'); // red shell
        line(c, [[0, -4.5], [0, 6.5]], .7, ink);
        for (const [sx, sy] of [[-2.4, -1], [2.4, -1], [-2.8, 2.5], [2.8, 2.5]]) ball(c, sx, sy, 1, ink);
        c.restore();
      };
      // green leaf with tiny real ladybird on left
      c.fillStyle = '#4fb868'; c.beginPath(); c.ellipse(18, 56, 13, 19, -.25, 0, T); c.fill();
      line(c, [[12, 72], [23, 40]], .9, '#2f8a48');
      bug(19, 54, .85, 1, 1);
      label(c, 'real bug', 18, 82);
      // giant virtual ladybird (dashed ghost behind the real one when magnified!)
      if (!inverted) {
        const mag = 1.2 + s.dist * 1.9;
        bug(11, 54, .85 * mag, 1, .35);
        label(c, 'giant virtual view', 26, 20, '#ffd66b');
      }
      // viewer's eye on right
      c.fillStyle = '#fff'; c.beginPath(); c.ellipse(88, 54, 7.5, 4.8, 0, 0, T); c.fill();
      ball(c, 85, 54, 3, '#3f9fdc'); ball(c, 84.5, 54, 1.3, ink);
      // light rays from bug -> convex lens -> eye (and dotted virtual rays back)
      for (const dy of [-5, 5]) {
        const ly = 54 + dy * (1.2 + s.dist * 1.1);
        const ey = inverted ? 54 - dy * .9 : 54 + dy * .7;
        c.setLineDash([2.5, 1.6]); c.lineDashOffset = -s.t * 14;
        line(c, [[19, 54 + dy], [lensX, ly], [84, ey]], 1, dy < 0 ? '#ffe27a' : '#8fd0ff', 'butt');
        c.setLineDash([]);
        if (!inverted) {
          // dotted straight back-projection from eye through lens
          const slope = (ly - ey) / (lensX - 84);
          const vx = 10, vy = ly + slope * (vx - lensX);
          c.setLineDash([1.6, 1.8]);
          line(c, [[lensX, ly], [vx, vy]], .8, '#ffffff88', 'butt');
          c.setLineDash([]);
        }
      }
      // convex magnifying lens with wooden handle
      line(c, [[lensX, 74], [lensX + 8, 92]], 4.4, '#8a5a34');
      c.fillStyle = '#bfe6ffcc'; c.strokeStyle = '#ffd66b'; c.lineWidth = 2.2;
      c.beginPath(); c.moveTo(lensX, 34); c.quadraticCurveTo(lensX + 8, 54, lensX, 74); c.quadraticCurveTo(lensX - 8, 54, lensX, 34); c.fill(); c.stroke();
      // live eyepiece zoom bubble at top right
      ball(c, 78, 22, 14, sweet ? '#7dff9a' : inverted ? '#ff8a5a' : '#ffd66b');
      ball(c, 78, 22, 12.6, '#3da055');
      c.save(); c.beginPath(); c.arc(78, 22, 12.4, 0, T); c.clip();
      const sc = inverted ? 1.15 : .85 + s.dist * 1.5;
      bug(78, 22, sc, inverted ? -1 : 1, inverted ? .65 : 1);
      c.restore();
      label(c, inverted ? 'flipped!' : sweet ? 'super sharp!' : 'drag lens', 54, 96, sweet ? '#7dff9a' : '#fff');
    },
  },

  windmill: {
    name: 'Grain windmill', col: '#385d8a', pad: 8, tip: 'Adjust wind speed and sail angle, or tap for a gust',
    steps: [
      'Moving air pushes against the slanted wooden sails, nudging the big blades round and round.',
      'Tilt the sails! Too flat lets wind slip past; a gentle slant catches the strongest sideways push.',
      'Inside the tower, a big wooden crown gear turns sideways spin ninety degrees into upright spin.',
      'The upright axle spins a heavy grooved runner stone over a still stone underneath.',
      'Golden wheat grains tumble between the stones and get ground into soft white flour for bread!',
    ],
    knobs: [['wind', 'Wind speed', 0, 1, .02], ['pitch', 'Sail angle', 0, 1, .02]],
    start: () => ({ wind: .65, pitch: .55, a: 0, v: 1, gust: 0, flour: 0, t: 0, tick: 0 }),
    tap(s, x, y, snd) { s.gust = 1; snd('whoosh', { vol: .5 }); },
    demo(s, t) { s.wind = .65 + sin(t * .6) * .25; s.pitch = .55; },
    step: (s) => {
      if (s.wind + s.gust < .1) return 0;
      const eff = sin(clamp(s.pitch, .05, .95) * pi);
      if (eff < .45) return 1;
      if (s.flour > .7) return 4;
      return 2 + Math.floor(s.t / 3.5) % 2;
    },
    draw(c, s, dt, snd) {
      s.t += dt;
      s.gust = Math.max(0, s.gust - dt * .9);
      const eff = sin(clamp(s.pitch, .05, .95) * pi);
      const w = clamp(s.wind + s.gust * .5, 0, 1.3);
      s.v += (w * eff * 5.2 - s.v) * Math.min(1, dt * 3);
      s.a += s.v * dt;
      s.flour = clamp(s.flour + s.v * dt * .045, 0, 1);
      if (Math.floor(s.a * 2) !== s.tick) { s.tick = Math.floor(s.a * 2); if (s.v > .4) snd?.('tick', { vol: .15, rate: .8 }); }
      // meadow & sky wind ribbons
      box(c, -40, 88, 180, 30, 0, '#4fb868');
      for (let i = 0; i < 6; i++) {
        const wx = ((s.t * (16 + w * 45) + i * 24) % 130) - 20, wy = 10 + i * 11;
        if (w > .05) line(c, [[wx, wy], [wx + 12 + w * 8, wy]], 1, '#ffffff66');
      }
      // cutaway brick/wooden windmill tower
      c.fillStyle = '#c98f5a';
      c.beginPath(); c.moveTo(42, 24); c.lineTo(78, 24); c.lineTo(86, 88); c.lineTo(34, 88); c.closePath(); c.fill();
      c.fillStyle = '#dc3f38'; c.beginPath(); c.arc(60, 25, 19, pi, T); c.fill();
      // cutaway interior bay
      box(c, 42, 26, 36, 60, 3, '#3a241c');
      // horizontal main windshaft coming from left hub into crown gear
      line(c, [[24, 34], [58, 34]], 3.2, '#e8c890');
      // wooden brake/crown wheel (side-view rotating pegs)
      box(c, 46, 26, 5, 16, 1.5, '#ffd66b');
      for (let i = 0; i < 5; i++) {
        const py = 27 + ((i * 3.4 + s.a * 4) % 14 + 14) % 14;
        box(c, 50, py, 2.4, 1.8, .4, '#fff3c4');
      }
      // 90-degree lantern pinion & vertical drive shaft
      box(c, 56, 33, 8, 5, 1, '#ff8a5a');
      line(c, [[60, 38], [60, 68]], 2.6, '#e8c890');
      // wheat hopper dropping golden wheat grains
      c.fillStyle = '#c98f3a'; c.beginPath(); c.moveTo(64, 46); c.lineTo(76, 46); c.lineTo(72, 56); c.lineTo(67, 56); c.closePath(); c.fill();
      for (let i = 0; i < 4; i++) {
        const f = (s.t * (1 + s.v * .6) + i / 4) % 1;
        ball(c, 69.5 - f * 5, 56 + f * 7, .9, '#ffd66b');
      }
      // millstones (upper runner stone spinning, bottom bedstone still)
      box(c, 46, 63, 28, 6, 1.5, '#c3c9dc');
      for (let i = 0; i < 5; i++) {
        const gx = 48 + ((i * 6 + s.a * 5) % 24 + 24) % 24;
        line(c, [[gx, 63.5], [gx, 68.5]], 1, '#8a93b0');
      }
      box(c, 46, 70, 28, 6, 1.5, '#8a93b0');
      // flour chute & growing white flour sack!
      line(c, [[47, 70], [40, 77]], 2.4, '#fff7e2');
      if (s.v > .3) {
        for (let i = 0; i < 4; i++) {
          const f = (s.t * 2 + i / 4) % 1;
          ball(c, 45 - f * 6, 72 + f * 8, 1, '#fff');
        }
      }
      box(c, 36, 79, 13, 8, 3, '#fff7e2');
      label(c, 'flour', 42.5, 84.5, ink);
      // exterior windmill sails on left side (x=24, y=34)
      c.save(); c.translate(24, 34); c.rotate(s.a);
      const sw = 2.5 + s.pitch * 5.2;
      for (let i = 0; i < 4; i++) {
        c.rotate(pi / 2);
        line(c, [[0, 0], [0, -25]], 1.8, '#8a5a34');
        box(c, 1.2, -24, sw, 18, 1, '#fff7e2');
        c.strokeStyle = '#c98f5a'; c.lineWidth = .5; c.strokeRect(1.2, -24, sw, 18);
      }
      ball(c, 0, 0, 3.2, '#dc3f38');
      c.restore();
      label(c, '90° gear', 66, 20, '#ffd66b');
      label(c, eff < .45 ? 'tilt sails to catch wind!' : 'grinding wheat into flour', 50, 96);
    },
  },

  waterwheel: {
    name: 'Waterwheel mill', col: '#265848', pad: 8, tip: 'Drag the wooden sluice gate up to pour water',
    steps: [
      'Lift the wooden sluice gate to let water from the high millstream rush down the chute.',
      'Sparkling water fills the wooden buckets along the right side of the overshot wheel.',
      'Gravity pulls the heavy full buckets downwards, turning the giant wheel with steady strength.',
      'At the bottom, each bucket tips upside down and pours its water out into the lower river.',
      'Pegs on the spinning axle lift a heavy workshop trip-hammer and let it drop. Thump, thump!',
    ],
    knobs: [['gate', 'Sluice gate', 0, 1, .02]],
    start: () => ({ gate: .65, a: 0, v: 1, ham: 0, hv: 0, t: 0, grab: false, hit: -1 }),
    down(s, x, y) { if (x < 42 && y < 38) s.grab = true; },
    move(s, x, y) { if (s.grab) s.gate = clamp((26 - y) / 14, 0, 1); },
    up(s) { s.grab = false; },
    tap(s, x, y, snd) { s.grab = false; s.gate = s.gate > .4 ? 0 : .85; snd(s.gate > .4 ? 'splash' : 'click-switch', { vol: .5 }); },
    demo(s, t) { s.gate = .6 + sin(t * .6) * .35; },
    step: (s) => (s.gate < .08 ? 0 : s.ham > .35 ? 4 : 1 + Math.floor(s.t / 3.4) % 3),
    draw(c, s, dt, snd) {
      s.t += dt;
      s.v += (s.gate * 2.8 - s.v) * Math.min(1, dt * 2.4);
      s.a += s.v * dt;
      // wooden cam lifts hammer 3 times per revolution
      const camPhase = ((s.a * 3) % T + T) % T / T;
      const wantHam = camPhase < .65 ? camPhase / .65 : 0;
      const cyc = Math.floor(s.a * 3 / T);
      if (cyc !== s.hit) { s.hit = cyc; if (s.v > .35) snd?.('knock', { vol: .45 }); }
      s.ham += (wantHam - s.ham) * Math.min(1, dt * 18);
      // high millrace flume on top left
      box(c, -10, 18, 48, 8, 1, '#8a5a34');
      box(c, -10, 14, 42, 6, 0, '#4fb4f0');
      // sliding sluice gate
      const gy = 14 - s.gate * 11;
      box(c, 26, gy, 4, 14, 1, '#dc3f38');
      label(c, 'gate', 28, gy - 2, '#ffd66b');
      // water pouring off chute into top buckets
      if (s.gate > .05) {
        const w = 1.6 + s.gate * 3.5;
        c.strokeStyle = '#5fd0ff'; c.lineWidth = w; c.lineCap = 'round';
        c.beginPath(); c.moveTo(29, 17); c.lineTo(38, 17); c.quadraticCurveTo(46, 17, 48, 30); c.stroke();
        for (let i = 0; i < 6; i++) {
          const f = (s.t * 2.4 + i / 6) % 1;
          ball(c, 36 + f * 12, 17 + f * f * 14, 1.1, '#d4f4ff');
        }
      }
      // tailrace river at bottom
      box(c, -20, 82, 140, 26, 0, '#2a8fc9');
      // big overshot wooden waterwheel (x=42, y=54, R=24)
      const X = 42, Y = 54, R = 22;
      c.save(); c.translate(X, Y); c.rotate(s.a);
      c.strokeStyle = '#8a5a34'; c.lineWidth = 3.2; c.beginPath(); c.arc(0, 0, R, 0, T); c.stroke();
      for (let i = 0; i < 8; i++) {
        const ang = i * T / 8;
        line(c, [[0, 0], [cos(ang) * R, sin(ang) * R]], 1.8, '#a86b3a');
        // bucket around rim; right side (cos(ang+s.a) > 0) holds blue water!
        const worldA = ((ang + s.a) % T + T) % T;
        const full = worldA > -pi / 2 && worldA < pi * .42 && s.gate > .08;
        c.save(); c.translate(cos(ang) * R, sin(ang) * R); c.rotate(ang);
        box(c, -3, -3.5, 6.5, 7, 1, '#c98f5a');
        if (full) box(c, -1.5, -2.5, 4, 5, .8, '#5fd0ff');
        c.restore();
      }
      ball(c, 0, 0, 4.5, '#ffd66b');
      c.restore();
      // splashing water emptying at bottom right
      if (s.gate > .1) {
        for (let i = 0; i < 5; i++) {
          const f = (s.t * 2.2 + i / 5) % 1;
          ball(c, 52 - f * 8, 72 + f * 12, 1.2, '#bfeaff');
        }
      }
      // cutaway workshop on right with cam & trip-hammer!
      box(c, 68, 42, 30, 42, 3, '#3a2822');
      // cam wheel driven by waterwheel axle
      ball(c, 74, 54, 4.8, '#ffd66b');
      for (let i = 0; i < 3; i++) {
        const a = s.a + i * T / 3;
        ball(c, 74 + cos(a) * 5.6, 54 + sin(a) * 5.6, 1.5, '#dc3f38');
      }
      // pivoted trip-hammer
      c.save(); c.translate(82, 62); c.rotate(-s.ham * .48);
      line(c, [[-8, 0], [10, 0]], 2.2, '#e8c890');
      box(c, 7, -4, 6, 8, 1.2, '#c3c9dc');
      c.restore();
      // anvil underneath hammer
      box(c, 86, 72, 10, 8, 1.5, '#59607f');
      if (s.ham < .12 && s.v > .35) label(c, 'THUMP!', 84, 49, '#ffd66b');
      label(c, 'waterweight', 15, 58, '#bfeaff');
      label(c, 'trip-hammer', 82, 94);
    },
  },

  siphon: {
    name: 'Water siphon', col: '#225978', pad: 8, tip: 'Tap to prime the tube, then drag the right jug up and down',
    steps: [
      'An empty tube full of air cannot pull water uphill on its own. Tap to prime it full of water!',
      'Lower the right jug below the top tank so the downhill leg of the tube is longer and heavier.',
      'Gravity pulls the heavier downhill column of water out of the tube into the lower jug.',
      'As water drops out, air pressure pushes down on the top tank, shoving fresh water uphill to fill the gap!',
      'Raise the jug to the same height as the tank and both sides balance — the flow stops at once!',
    ],
    knobs: [['jug', 'Right jug height', 0, 1, .02]],
    start: () => ({ primed: false, jug: .2, top: .85, bot: .15, flow: 0, t: 0, grab: false, drop: 0 }),
    down(s, x) { if (x > 58) s.grab = true; },
    move(s, x, y) { if (s.grab) s.jug = clamp((88 - y) / 58, 0, 1); },
    up(s) { s.grab = false; },
    tap(s, x, y, snd) {
      s.grab = false;
      if (!s.primed) { s.primed = true; s.top = .85; s.bot = .15; snd('fill', { vol: .6 }); }
      else { s.top = .85; s.bot = .15; snd('bubbles', { vol: .5 }); }
    },
    demo(s, t) { s.primed = true; s.jug = .15 + (sin(t * .7) + 1) * .42; if (s.top < .25) { s.top = .85; s.bot = .15; } },
    step: (s) => {
      if (!s.primed) return 0;
      if (s.flow < .02) return 4;
      return 1 + Math.floor(s.t / 3.2) % 3;
    },
    draw(c, s, dt, snd) {
      s.t += dt;
      // top tank sits at y=22..52; water surface = 50 - s.top * 24
      const topSurf = 50 - s.top * 24;
      // right jug bottom sits at y = 92 - s.jug * 60 (can rise above topSurf to stop flow!)
      const jugBot = 92 - s.jug * 60, jugTop = jugBot - 24;
      const tubeOut = jugBot - 6;
      const head = tubeOut - topSurf;
      s.flow = s.primed && head > 2 && s.top > .08 ? clamp(head / 35, .15, 1) : 0;
      if (s.flow > .05) {
        s.top = Math.max(.08, s.top - s.flow * dt * .055);
        s.bot = Math.min(.92, s.bot + s.flow * dt * .055);
        if (Math.floor(s.t * 2.5) !== s.drop) { s.drop = Math.floor(s.t * 2.5); snd?.('bubble', { vol: .22, rate: 1.2 }); }
      }
      // wooden shelf under left tank
      box(c, 4, 52, 42, 5, 1.5, '#8a5a34'); box(c, 8, 57, 4, 40, 1, '#6a4326');
      // left glass tank & water
      box(c, 8, 20, 34, 32, 3, '#d8edf8');
      box(c, 10, topSurf, 30, 50 - topSurf, 1, '#4fb4f0');
      // atmospheric air pressure arrows pushing down on top water surface!
      for (const ax of [16, 25, 34]) arrow(c, ax, 6, ax, 18, 1.2, '#ffd66b');
      label(c, 'air pushes down', 25, 4.5, '#ffd66b');
      // movable right glass jug
      box(c, 60, jugTop, 32, 26, 3, '#d8edf8');
      const botH = s.bot * 22;
      box(c, 62, jugBot - botH - 1, 28, botH, 1, '#4fb4f0');
      label(c, 'drag jug', 76, jugBot + 6);
      // transparent curved siphon tube going UP over rim (y=12) and DOWN into right jug!
      const tube = [[32, 46], [32, 14], [48, 10], [66, 14], [66, tubeOut]];
      smooth(c, tube, 6.2, '#ffffffcc');
      smooth(c, tube, 4.2, s.primed ? '#4fb4f0' : '#183b54');
      // animated water bubbles/beads showing flow uphill and downhill!
      if (s.primed) {
        const P = along(tube);
        for (let i = 0; i < 14; i++) {
          const [px, py] = P.at((i / 14) * P.tot + s.t * s.flow * 26);
          ball(c, px, py, 1.1, '#d4f4ff');
        }
        if (s.flow > .05) {
          arrow(c, 55, 24, 55, 44, 1.6, '#7dff9a');
          label(c, 'gravity', 51, 52, '#7dff9a');
        }
      }
      // level dotted line showing tank water height
      c.strokeStyle = '#ffd66b88'; c.setLineDash([2, 2]); c.lineWidth = .8;
      c.beginPath(); c.moveTo(8, topSurf); c.lineTo(94, topSurf); c.stroke(); c.setLineDash([]);
      if (!s.primed) {
        box(c, 22, 86, 56, 10, 5, '#ffd66b'); label(c, 'tap to prime tube!', 50, 92.6, ink);
      } else if (s.flow < .05) {
        label(c, 'same height = flow stops!', 50, 96, '#ffd66b');
      }
    },
  },

  solar: {
    name: 'Solar panel', col: '#234a78', pad: 8, tip: 'Drag the sun across the sky, or tap clouds away',
    steps: [
      'Sunlight travels as tiny packets of energy called photons, streaming down onto the solar panel.',
      'Inside the panel sit two special layers of silicon crystal pressed tightly together.',
      'When a photon hits the silicon, it knocks an electron loose — like one marble hitting another!',
      'The two layers act like a one-way slope, pushing all those loose electrons out along the wire.',
      'Flowing electrons power the fan — making clean electricity with no smoke and no moving parts!',
    ],
    knobs: [['sun', 'Sun height', .1, 1, .02], ['cloud', 'Clouds', 0, 1, .02]],
    start: () => ({ sun: .85, cloud: .15, fan: 0, k: 0, t: 0, grab: false, peak: false }),
    down(s, x, y) { if (y < 42) s.grab = true; },
    move(s, x, y) { if (s.grab) s.sun = clamp(1 - y / 40, .1, 1); },
    up(s) { s.grab = false; },
    tap(s, x, y, snd) { s.grab = false; s.cloud = s.cloud > .4 ? 0 : .75; snd('whoosh', { vol: .4 }); },
    demo(s, t) { s.sun = .65 + sin(t * .7) * .3; s.cloud = (sin(t * .4) + 1) * .35; },
    step: (s) => {
      const pwr = s.sun * (1 - s.cloud * .82);
      if (pwr < .2) return 0;
      if (pwr > .68) return 4;
      return 1 + Math.floor(s.t / 3.2) % 3;
    },
    draw(c, s, dt, snd) {
      s.t += dt;
      const pwr = clamp(s.sun * (1 - s.cloud * .82), 0, 1);
      s.fan += dt * pwr * 18;
      s.k += dt * pwr * 30;
      if (pwr > .75 && !s.peak) { s.peak = true; snd?.('sparkle', { vol: .45 }); }
      if (pwr < .6) s.peak = false;
      // sky with sun
      const sy = 40 - s.sun * 28, sx = 22 + (1 - s.sun) * 24;
      const g = c.createRadialGradient(sx, sy, 2, sx, sy, 26);
      g.addColorStop(0, 'rgba(255,235,120,.8)'); g.addColorStop(1, 'rgba(255,235,120,0)');
      c.fillStyle = g; c.fillRect(0, 0, 80, 60);
      ball(c, sx, sy, 7.5, '#ffe27a');
      // photon beams shooting into panel!
      if (pwr > .08) {
        for (let i = 0; i < 6; i++) {
          const f = (s.t * 1.4 + i / 6) % 1;
          const tx = 14 + i * 7.2, ty = 56;
          const px = sx + (tx - sx) * f, py = sy + (ty - sy) * f;
          ball(c, px, py, 1.3, '#fff3a0');
        }
      }
      // fluffy cloud sliding over sun when cloud > 0
      if (s.cloud > .05) {
        const cx = sx - 28 + s.cloud * 30, cy = sy + 7;
        c.fillStyle = `rgba(225,236,248,${.4 + s.cloud * .55})`;
        ball(c, cx - 7, cy + 1, 6, c.fillStyle); ball(c, cx, cy - 2, 7.5, c.fillStyle); ball(c, cx + 8, cy + 1, 6, c.fillStyle);
      }
      // cutaway silicon solar cell sandwich (x=8..58, y=52..72)
      box(c, 8, 50, 50, 4, 1, '#bfe6ff99'); // top glass
      box(c, 8, 54, 50, 8, 1, '#3f9fdc'); label(c, 'N silicon', 33, 59.5);
      box(c, 8, 62, 50, 8, 1, '#7a52a8'); label(c, 'P silicon', 33, 67.5);
      box(c, 8, 70, 50, 3, 1, '#c3c9dc'); // metal backing
      // wire loop from top of panel -> desk fan -> bottom of panel
      const wire = [[58, 56], [80, 56], [80, 66], [80, 84], [33, 84], [33, 73]];
      line(c, [[58, 56], [80, 56], [80, 62]], 2.2, '#dc3f38');
      line(c, [[80, 74], [80, 84], [33, 84], [33, 73]], 2.2, '#3f9fdc');
      // flowing electrons around wire loop!
      if (pwr > .05) {
        const P = along([[16, 56], [58, 56], [80, 56], [80, 84], [33, 84], [33, 71]]);
        for (let i = 0; i < 14; i++) {
          const [ex, ey] = P.at((i / 14) * P.tot + s.k);
          ball(c, ex, ey, 1.3, '#fff');
        }
      }
      // green spinning desk fan on right (x=80, y=68)
      box(c, 74, 78, 12, 4, 1.5, '#1d2350');
      line(c, [[80, 78], [80, 64]], 2.4, '#c3c9dc');
      c.save(); c.translate(80, 60); c.rotate(s.fan);
      for (let i = 0; i < 3; i++) {
        c.rotate(T / 3);
        c.fillStyle = '#4fc3a8'; c.beginPath(); c.ellipse(0, -7, 3.2, 6.5, .25, 0, T); c.fill();
      }
      ball(c, 0, 0, 2.8, '#ffd66b');
      c.restore();
      label(c, `power: ${Math.round(pwr * 100)}%`, 50, 96, pwr > .65 ? '#7dff9a' : '#fff');
    },
  },

  barometer: {
    name: 'Aneroid barometer', col: '#4a3d6b', pad: 8, tip: 'Slide the air pressure between Stormy and Sunny',
    steps: [
      'Air looks invisible, yet miles of sky above us press down on everything with real weight.',
      'Inside the brass case sits a sealed crinkly metal box with almost all its air pumped out.',
      'Heavy, high-pressure air squishes the little metal box flatter.',
      'Tiny levers and a fine chain magnify that tiny squish, swinging the brass needle to Sunny!',
      'When air pressure drops, the metal box puffs back out and warns you: grab an umbrella, rain is coming!',
    ],
    knobs: [['press', 'Air pressure', 0, 1, .02]],
    start: () => ({ press: .72, cur: .72, t: 0, tick: 0 }),
    tap(s, x, y, snd) {
      s.press = s.press > .5 ? .15 : .88;
      snd(s.press > .5 ? 'chime' : 'whoosh', { vol: .5 });
    },
    demo(s, t) { s.press = .5 + sin(t * .7) * .42; },
    step: (s) => (s.cur < .32 ? 4 : s.cur > .72 ? 3 : Math.floor(s.t / 3.4) % 3),
    draw(c, s, dt, snd) {
      s.t += dt;
      s.cur += (s.press - s.cur) * Math.min(1, dt * 4);
      const bucket = Math.floor(s.cur * 10);
      if (bucket !== s.tick) { s.tick = bucket; snd?.('tick', { vol: .25 }); }
      // top sky strip showing live weather matching pressure!
      box(c, 6, 4, 88, 22, 5, mixc([54, 64, 96], [110, 198, 245], s.cur));
      if (s.cur > .52) {
        ball(c, 78, 14, 6, '#ffe27a');
        label(c, 'HIGH: SUNNY', 40, 17, '#fff7e2');
      } else {
        c.fillStyle = '#9aa6c4';
        ball(c, 70, 13, 5, '#9aa6c4'); ball(c, 77, 12, 6, '#9aa6c4'); ball(c, 84, 14, 5, '#9aa6c4');
        for (let i = 0; i < 4; i++) line(c, [[69 + i * 5, 19 + (s.t * 14 + i * 3) % 5], [68 + i * 5, 22 + (s.t * 14 + i * 3) % 5]], .8, '#8fd0ff');
        label(c, 'LOW: STORMY', 36, 17, '#ffd66b');
      }
      // air-weight arrows pressing down on barometer
      const nArr = s.cur > .5 ? 5 : 2;
      for (let i = 0; i < nArr; i++) {
        const ax = 26 + i * (48 / Math.max(1, nArr - 1));
        arrow(c, ax, 27, ax, 33 + s.cur * 5, 1.1, '#ffd66b');
      }
      // cutaway brass barometer body (x=50, y=64, R=29)
      ball(c, 50, 64, 30, '#c98f3a');
      ball(c, 50, 64, 27, '#fff7e2');
      // dial arc at top of face
      c.strokeStyle = '#dc3f38'; c.lineWidth = 2.4; c.beginPath(); c.arc(50, 64, 22, pi * 1.15, pi * 1.5); c.stroke();
      c.strokeStyle = '#4fc3a8'; c.lineWidth = 2.4; c.beginPath(); c.arc(50, 64, 22, pi * 1.5, pi * 1.85); c.stroke();
      label(c, 'RAIN', 31, 56, '#dc3f38'); label(c, 'SUN', 70, 56, '#18735a');
      // sealed corrugated metal wafer box (aneroid capsule) squishing with s.cur!
      const h = 11 - s.cur * 5.2; // taller when low pressure, squished flat when high pressure!
      const by = 80 - h;
      box(c, 33, by, 34, h, 2, '#c3c9dc');
      c.strokeStyle = '#59607f'; c.lineWidth = .9;
      for (let i = 0; i < 3; i++) {
        const ly = by + (i + 1) * h / 4;
        line(c, [[34, ly], [66, ly]], .7, '#59607f');
      }
      label(c, 'sealed box', 50, 86, ink);
      // magnifying lever & spindle turning pointer
      const topMid = by;
      line(c, [[50, topMid], [50, topMid - 6], [64, topMid - 9]], 1.4, '#8a5a34');
      line(c, [[64, topMid - 9], [50, 64]], .9, '#dc3f38'); // hair-thin chain
      // brass pointer needle sweeping from left (RAIN) to right (SUN)
      const ang = -pi * .85 + s.cur * pi * .7;
      c.save(); c.translate(50, 64); c.rotate(ang);
      line(c, [[-6, 0], [21, 0]], 2, ink);
      c.fillStyle = '#dc3f38'; c.beginPath(); c.moveTo(22, 0); c.lineTo(16, -2.5); c.lineTo(16, 2.5); c.fill();
      c.restore();
      ball(c, 50, 64, 2.8, '#ffd66b');
    },
  },

  accordion: {
    name: 'Accordion', col: '#6e2c4b', pad: 8, tip: 'Drag the bellows left & right while tapping the keys',
    steps: [
      'Pull or push the folded bellows! Just like lungs, they breathe air in and squeeze air back out.',
      'Press one of the treble keys on the right to lift a felt lid, opening a path for the air.',
      'Air rushes through a narrow slot past a thin springy tongue of brass called a reed.',
      'The rushing air makes the brass tongue buzz rapidly back and forth, singing out a musical note!',
      'Short reeds buzz fast for high notes and long reeds buzz slowly for low notes!',
    ],
    knobs: [['squeeze', 'Bellows', 0, 1, .02]],
    start: () => ({ squeeze: .4, was: .4, air: 0, key: 2, held: false, t: 0, noteAt: 0, grab: false }),
    down(s, x, y) {
      if (x > 64) { s.key = clamp(Math.floor((y - 24) / 10), 0, 4); s.held = true; s.air = Math.max(Math.abs(s.air), .8); }
      else s.grab = true;
    },
    move(s, x) {
      if (!s.grab) return;
      s.squeeze = clamp((x - 10) / 48, 0, 1);
    },
    up(s) { s.grab = false; s.held = false; },
    tap(s, x, y) {
      s.grab = false;
      if (x > 64) s.key = clamp(Math.floor((y - 24) / 10), 0, 4);
      s.squeeze = s.squeeze > .5 ? .15 : .85;
    },
    demo(s, t) {
      s.squeeze = .5 + sin(t * 1.4) * .42;
      s.key = Math.floor(t / 1.5) % 5;
      s.held = true;
    },
    step: (s) => (Math.abs(s.air) < .1 ? 0 : s.key >= 3 ? 4 : 1 + Math.floor(s.t / 3) % 3),
    draw(c, s, dt, snd) {
      s.t += dt;
      const ds = s.squeeze - s.was;
      s.was = s.squeeze;
      if (Math.abs(ds) > .003) s.air = clamp(ds / Math.max(.016, dt) * 1.1, -1.5, 1.5);
      else s.air *= Math.exp(-dt * 4);
      const blowing = Math.abs(s.air) > .14;
      if (snd && blowing && s.t - s.noteAt > .28) {
        s.noteAt = s.t;
        const f = [262, 294, 330, 392, 440][s.key];
        beep(f, .3, { type: 'sawtooth', vol: .05 });
        beep(f * 2, .25, { type: 'triangle', vol: .035 });
      }
      // left bass box (moves right as bellows squeeze!)
      const lx = 8 + s.squeeze * 20, rx = 56;
      box(c, lx, 22, 13, 52, 4, '#dc3f38');
      for (let i = 0; i < 4; i++) ball(c, lx + 5.5, 32 + i * 10, 2.2, '#fff7e2');
      // pleated zig-zag bellows between lx+13 and rx
      const bw = rx - (lx + 13), folds = 6;
      c.fillStyle = '#fff3c4'; c.strokeStyle = '#c98f3a'; c.lineWidth = 1.2;
      for (let i = 0; i < folds; i++) {
        const x0 = lx + 13 + (i / folds) * bw, x1 = lx + 13 + ((i + 1) / folds) * bw;
        c.fillStyle = i % 2 ? '#e8d8b0' : '#fff7e2';
        c.beginPath(); c.moveTo(x0, 24); c.lineTo(x1, 22); c.lineTo(x1, 74); c.lineTo(x0, 72); c.closePath(); c.fill(); c.stroke();
      }
      // cutaway reed block on right side!
      box(c, rx, 20, 22, 56, 4, '#dc3f38');
      box(c, rx + 2, 23, 18, 50, 2, '#2a1826');
      // 5 brass reeds of different lengths (long at top = low, short at bottom = high)
      for (let i = 0; i < 5; i++) {
        const ry = 28 + i * 10, on = s.key === i, len = 13 - i * 1.6;
        const vib = on && blowing ? sin(s.t * (45 + i * 12)) * 2.2 : 0;
        box(c, rx + 3, ry - 2.6, 15, 5.2, 1, on ? '#4a2b3f' : '#1b1020');
        // brass reed tongue vibrating!
        line(c, [[rx + 4, ry], [rx + 4 + len, ry + vib]], 1.5, on ? '#ffd66b' : '#c98f3a');
        // pallet valve lifting when key pressed!
        box(c, rx + 18, ry - 3, 2.4, 6, .5, on ? '#7dff9a' : '#8a93b0');
      }
      // right-hand treble piano keys
      for (let i = 0; i < 5; i++) {
        const ky = 24 + i * 10, on = s.key === i;
        box(c, 78 + (on ? -1.8 : 0), ky, 15, 8.6, 2, on ? '#ffd66b' : '#fffdf4');
        label(c, 'CDEGA'[i], 85 + (on ? -1.8 : 0), ky + 5.8, ink);
      }
      // air puffs rushing through active reed
      if (blowing) {
        const ry = 28 + s.key * 10, dir = Math.sign(s.air);
        arrow(c, 36 - dir * 8, 48, 36 + dir * 10, 48, 1.8, '#8fd0ff');
        for (let i = 0; i < 3; i++) {
          const f = (s.t * 2 + i / 3) % 1;
          c.globalAlpha = 1 - f;
          label(c, '♪', 70 + f * 18, ry - 4 - f * 10, '#ffe27a');
        }
        c.globalAlpha = 1;
      }
      label(c, blowing ? 'brass reed buzzing!' : 'drag bellows or tap keys', 50, 92);
    },
  },
};
