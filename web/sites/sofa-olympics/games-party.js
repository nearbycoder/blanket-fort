// 13 more brand-new Sofa Olympics micro-games (#27-#39).
import { COL, PALE, DEEP, E, box, line, text, star, bun, sock } from './bunnies.js';
import { R, I, cl, arr, blip, brains, lv, clampS, spread, floor } from './helpers.js';

export const GAMES_PARTY = [
  // 27. Balloon Keep-Up
  {
    id: 'balloon', n: 'Balloon Keep-Up', cat: 'action', key: 'tap',
    how: 'Tap to boop your balloon back up when it dips low. Do not let it touch the floor!',
    sky: ['#c6e8ff', '#ffe2f2'],
    make: (n, A) => ({
      n, A, wind: 0,
      p: arr(n, () => ({ y: -A.h * .15, vy: 0, cd: 0, boops: 0, out: 0, hop: 0 })),
      b: arr(n, () => ({ t: R(.05, .2) })), t: 0, k: 0
    }),
    step(s, dt, P, fx) {
      s.t += dt;
      s.wind = Math.sin(s.t * 1.4) * 28;
      if (s.done) return;
      const floorY = s.A.h * .28;
      P.forEach((p, i) => {
        const q = s.p[i];
        q.cd = Math.max(0, q.cd - dt);
        q.hop = Math.max(0, q.hop - dt * 4);
        if (q.out) return;
        q.vy += (165 + s.t * 7) * dt;
        q.y += q.vy * dt;
        if (q.y < -s.A.h * .36) { q.y = -s.A.h * .36; q.vy = Math.abs(q.vy) * .3; }
        if (p.tap && q.cd <= 0) {
          q.hop = 1;
          if (q.y > floorY - 175) {
            q.vy = -R(270, 340); q.boops++; q.cd = .22;
            fx.sfx('boing', { vol: .45, rate: 1 + i * .1 });
          } else {
            q.cd = .45; fx.sfx('whoosh', { vol: .25 });
          }
        }
        if (q.y >= floorY - 22) {
          q.out = ++s.k; fx.sfx('pop', { vol: .7 });
        }
      });
      const left = s.p.filter((q) => !q.out).length;
      if (s.t >= 25 || (s.n > 1 && left <= 1) || left === 0) {
        s.done = true; s.score = s.p.map((q) => (q.out ? q.out * 10 + q.boops : 90 + q.boops));
      }
    },
    brain(s, i) {
      const q = s.p[i], floorY = s.A.h * .28;
      if (q.out || q.cd > 0) return false;
      const aim = floorY - [60, 90, 115][lv(s)];
      return q.vy > 0 && q.y > aim;
    },
    draw(c, s, A) {
      floor(c, A, s.t, '#96c87a', A.h * .28);
      text(c, `${Math.max(0, Math.ceil(25 - s.t))}s`, 0, -A.h * .38, 28);
      const Y = A.h * .36;
      s.p.forEach((q, i) => {
        const x = spread(s.n, A, i, .74), up = Math.sin(q.hop * Math.PI) * 34;
        bun(c, x, Y - up, .82, i, { t: s.t, arms: q.hop > 0 ? 1 : .35, mood: q.out ? 'dizzy' : 'glad' });
        if (!q.out) {
          const bx = x + Math.sin(s.t * 3 + i) * 14 + s.wind * .3;
          line(c, '#fff', 2.5, [bx, q.y + 34], [bx - 6, q.y + 56, bx + 4, q.y + 72]);
          E(c, COL[i], bx, q.y, 28, 34);
          E(c, '#ffffff66', bx - 10, q.y - 12, 8, 12, -.3);
        } else {
          text(c, 'POP!', x, Y - 132, 24, '#e8443c', '#fff');
        }
      });
    }
  },

  // 28. Stampede Sprint
  {
    id: 'stamp', n: 'Stampede Sprint', cat: 'race', key: 'tap',
    how: 'Tap to jump over rolling pillows! Clean jumps speed you up. First to the ribbon wins!',
    sky: ['#ffe0a8', '#ffa87a'],
    make: (n) => ({
      n, k: 0,
      p: arr(n, () => ({ d: 0, v: 1, h: 0, vy: 0, trip: 0, end: 0, obs: [.22, .44, .66, .84].map((u) => ({ u, hit: false })) })),
      b: arr(n, () => ({ e: R(-.02, .02) })), t: 0
    }),
    step(s, dt, P, fx) {
      s.t += dt;
      P.forEach((p, i) => {
        const q = s.p[i];
        if (q.end) return;
        q.trip = Math.max(0, q.trip - dt);
        if (p.tap && q.h <= 0 && q.trip <= 0 && !s.done) {
          q.vy = 390; q.h = 1; fx.sfx('jump', { vol: .4, rate: 1 + i * .08 });
        }
        if (q.h > 0) { q.vy -= 1100 * dt; q.h = Math.max(0, q.h + q.vy * dt); }
        const spd = q.trip > 0 ? .035 : .085 * q.v;
        q.d = Math.min(1, q.d + spd * dt);
        q.v = Math.max(1, q.v - dt * .25);
        for (const o of q.obs) {
          if (!o.hit && Math.abs(q.d - o.u) < .024) {
            o.hit = true;
            if (q.h < 28) { q.trip = .75; q.v = 1; fx.sfx('bump', { vol: .5 }); }
            else { q.v = Math.min(1.45, q.v + .28); fx.sfx('sparkle', { vol: .35 }); }
          }
        }
        if (q.d >= 1) { q.end = ++s.k; fx.sfx('applause', { vol: .45 }); fx.sfx('coin', { vol: .5 }); }
      });
      const left = s.p.filter((q) => !q.end).length;
      if (!s.done && ((s.k && left <= (s.n > 1 ? 1 : 0)) || (s.k && (s.wait = (s.wait ?? 0) + dt) > 5) || s.t > 36)) {
        s.done = true; s.score = s.p.map((q) => (q.end ? 20 - q.end : q.d));
      }
    },
    brain(s, i) {
      const q = s.p[i];
      if (q.end || q.h > 0 || q.trip > 0) return false;
      const next = q.obs.find((o) => !o.hit && o.u > q.d);
      if (!next) return false;
      const dist = next.u - q.d;
      return dist < [.065, .045, .038][lv(s)] && dist > .012;
    },
    draw(c, s, A) {
      floor(c, A, s.t, '#d89a6a', -A.h * .32);
      const h = Math.min(130, A.h * .76 / s.n), y0 = -A.h * .3 + h * .55, L = A.w * .82, x0 = -L / 2;
      for (let i = 0; i < s.n; i++) {
        const q = s.p[i], y = y0 + i * h;
        box(c, i % 2 ? '#e8c49a' : '#f2d4ae', -A.w * .47, y - h * .38, A.w * .94, h * .78, 12);
        // Finish ribbon
        box(c, '#e8443c', x0 + L - 4, y - h * .34, 8, h * .7, 3);
        // Rolling bolster pillows
        for (const o of q.obs) {
          const ox = x0 + o.u * L;
          c.save(); c.translate(ox, y + h * .14); c.rotate(s.t * -4);
          E(c, '#7a5ad0', 0, 0, 17, 15); E(c, '#ffd23f', 0, 0, 7, 7);
          c.restore();
        }
        const bx = x0 + q.d * L;
        bun(c, bx, y + h * .24 - q.h * .7, clampS(h / 132), i, {
          t: s.t, run: q.end ? 0 : s.t * 16, look: 1,
          sq: q.h > 0 ? -.14 : 0, tilt: q.trip > 0 ? .35 : .08,
          mood: q.trip > 0 ? 'dizzy' : q.end ? 'glad' : 'smile'
        });
      }
    }
  },

  // 29. Snack Belt
  {
    id: 'sushi', n: 'Snack Belt', cat: 'timing', key: 'tap',
    how: 'Yummy snacks roll past! Tap to grab cakes and berries—not stinky socks!',
    sky: ['#ffdcc8', '#ffe8f0'],
    make: (n, A) => ({
      n, A, items: [], w: .2,
      p: arr(n, () => ({ reach: 0, pts: 0, msg: '', mt: 0 })),
      b: arr(n, () => ({ cd: 0 })), t: 0
    }),
    step(s, dt, P, fx) {
      s.t += dt;
      if (s.done) return;
      s.w -= dt;
      if (s.w <= 0) {
        s.w = R(.42, .72);
        const r = Math.random();
        const kind = r < .18 ? 'donut' : r < .42 ? 'cake' : r < .7 ? 'berry' : 'sock';
        s.items.push({ x: -s.A.w * .56, kind, on: true });
      }
      const spd = 215 + s.t * 4;
      s.items.forEach((it) => { it.x += spd * dt; });
      s.items = s.items.filter((it) => it.on && it.x < s.A.w * .58);
      P.forEach((p, i) => {
        const q = s.p[i], x = spread(s.n, s.A, i, .74);
        q.reach = Math.max(0, q.reach - dt * 4.5);
        q.mt = Math.max(0, q.mt - dt);
        if (p.tap && q.reach <= .1) {
          q.reach = 1;
          const hit = s.items.find((it) => it.on && Math.abs(it.x - x) < 42);
          if (hit) {
            hit.on = false;
            const val = { donut: 3, cake: 2, berry: 1, sock: -2 }[hit.kind];
            q.pts = Math.max(0, q.pts + val);
            q.msg = val > 0 ? `+${val}` : 'Eww!'; q.mt = .6;
            fx.sfx(val > 0 ? (val === 3 ? 'coin' : 'eat') : 'squish', { vol: .55 });
          } else fx.sfx('tap', { vol: .3 });
        }
      });
      if (s.t >= 23) { s.done = true; s.score = s.p.map((q) => q.pts); }
    },
    brain(s, i, dt) {
      const q = s.p[i], b = s.b[i], x = spread(s.n, s.A, i, .74);
      b.cd = Math.max(0, b.cd - dt);
      if (b.cd > 0 || q.reach > .1) return false;
      const want = s.items.find((it) => it.on && Math.abs(it.x - x) < 32 && (it.kind !== 'sock' || Math.random() < [.18, .06, .01][lv(s)]));
      if (want) { b.cd = [.6, .3, .12][lv(s)]; return true; }
      return false;
    },
    draw(c, s, A) {
      floor(c, A, s.t, '#e8a88a', A.h * .14);
      text(c, `${Math.max(0, Math.ceil(23 - s.t))}s`, 0, -A.h * .38, 28);
      // Conveyor belt
      const by = -A.h * .06;
      box(c, '#4a4a64', -A.w * .52, by - 28, A.w * 1.04, 56, 8);
      for (let x = ((s.t * 215) % 44) - A.w * .55; x < A.w * .55; x += 44) box(c, '#ffffff22', x, by - 22, 6, 44, 2);
      // Items on belt
      for (const it of s.items) {
        E(c, '#fff', it.x, by + 6, 26, 12);
        if (it.kind === 'donut') { E(c, '#ffd23f', it.x, by - 4, 20, 15); E(c, '#ff8fb4', it.x, by - 6, 17, 11); E(c, '#fff', it.x, by - 5, 6, 4); }
        else if (it.kind === 'cake') { box(c, '#f8d29c', it.x - 16, by - 14, 32, 20, 5); box(c, '#ff8fb4', it.x - 17, by - 18, 34, 9, 4); E(c, '#e8443c', it.x, by - 22, 5); }
        else if (it.kind === 'berry') { E(c, '#e8443c', it.x, by - 4, 14, 15); E(c, '#3fae58', it.x, by - 18, 10, 5); }
        else sock(c, it.x, by - 8, .3, '#8aa04a');
      }
      const Y = A.h * .38;
      s.p.forEach((q, i) => {
        const x = spread(s.n, A, i, .74), r = Math.sin(q.reach * Math.PI);
        if (r > .05) line(c, COL[i], 14, [x, Y - 70], [x, Y - 70 - r * (Y - 70 - by)]);
        bun(c, x, Y, .88, i, { t: s.t, arms: .3 + r * .7, mood: q.msg === 'Eww!' && q.mt > 0 ? 'dizzy' : 'smile' });
        if (q.mt > 0) text(c, q.msg, x, by - 46, 24, q.msg === 'Eww!' ? '#e8443c' : '#ffd23f');
        text(c, String(q.pts), x, Y + 22, 26, COL[i], '#fff');
      });
    }
  },

  // 30. Seesaw Star (Co-op!)
  {
    id: 'seesaw', n: 'Seesaw Star', cat: 'team', key: 'hold', together: true,
    how: 'All together! Hold to tilt your side down and roll the glowing star through 10 hoops!',
    sky: ['#3e4a98', '#8c72c8'],
    make: (n, A, side) => ({
      n, side, a: 0, av: 0, bx: 0, bv: 0, got: 0, hoop: R(-150, 150),
      b: brains(n), t: 0
    }),
    step(s, dt, P, fx) {
      s.t += dt;
      if (s.done) return;
      let torque = 0;
      const size = [0, 1].map((q) => s.side.filter((z) => z === q).length || 1);
      P.forEach((p, i) => {
        if (s.n === 1) torque += p.down ? 1 : -1;
        else if (p.down) torque += (s.side[i] ? 1 : -1) / size[s.side[i]];
      });
      s.av += (torque * 1.65 - s.a * 3.8 - s.av * 2.8) * dt;
      s.a = cl(s.a + s.av * dt, -.34, .34);
      s.bv += Math.sin(s.a) * 620 * dt;
      s.bv *= Math.exp(-dt * 1.2);
      s.bx += s.bv * dt;
      if (Math.abs(s.bx) > 220) { s.bx = Math.sign(s.bx) * 220; s.bv *= -.45; fx.sfx('bump', { vol: .4 }); }
      if (Math.abs(s.bx - s.hoop) < 28) {
        s.got++; fx.chime(s.got); fx.burst(s.bx, 0);
        s.hoop = (s.bx > 0 ? -1 : 1) * R(55, 195);
        if (s.got >= 10) { s.done = true; s.all = true; s.score = arr(s.n, () => 1); }
      }
      if (!s.done && s.t >= 34) { s.done = true; s.all = false; s.score = arr(s.n, () => 1); }
    },
    brain(s, i) {
      const wantRight = s.hoop > s.bx + s.bv * .18;
      if (s.n === 1) return wantRight;
      return s.side[i] ? wantRight : !wantRight;
    },
    draw(c, s, A) {
      for (let i = 0; i < 18; i++) star(c, (i * 97 % 100 / 50 - 1) * A.w * .48, -A.h * .44 + (i * 43 % 50) / 100 * A.h, 4, '#ffffff88');
      floor(c, A, s.t, '#6a52a8', A.h * .28);
      for (let i = 0; i < 10; i++) star(c, (i - 4.5) * Math.min(44, A.w * .075), -A.h * .36, 15, i < s.got ? '#ffd23f' : '#ffffff44');
      const cy = A.h * .12;
      // Fulcrum cushion
      E(c, '#e8608a', 0, cy + 44, 54, 40);
      // Rotating seesaw plank
      c.save(); c.translate(0, cy); c.rotate(s.a);
      box(c, '#c98a4a', -250, -10, 500, 22, 10);
      box(c, '#ffd23f', -250, -14, 18, 28, 6);
      box(c, '#ffd23f', 232, -14, 18, 28, 6);
      // Target hoop
      c.strokeStyle = '#ffd23f'; c.lineWidth = 5; c.beginPath(); c.arc(s.hoop, -28, 24, 0, 7); c.stroke();
      // Glowing rolling star ball
      E(c, '#fff6a8', s.bx, -26, 20);
      star(c, s.bx, -26, 15, '#ffd23f', s.bx * .05);
      // Bunnies standing on each end
      const seat = [[], []]; s.side.forEach((q, i) => seat[q].push(i));
      for (const q of [0, 1]) {
        seat[q].forEach((i, j) => {
          const bx = (q ? 1 : -1) * (175 + j * 46);
          bun(c, bx, -10, .66, i, { t: s.t, arms: .6, mood: s.all ? 'glad' : 'smile', shade: false });
        });
      }
      c.restore();
    }
  },

  // 31. Musical Cushions
  {
    id: 'freeze', n: 'Musical Cushions', cat: 'silly', key: 'tap',
    how: 'Dance around the cushions! The second the music stops, tap fast to grab a seat!',
    sky: ['#ffd6e4', '#ffe8a8'],
    make: (n) => ({
      n, round: 0, st: 0, music: R(2.2, 4.4), on: 0, note: 0,
      seats: Math.max(1, n - 1), taken: arr(n, () => false),
      bonk: arr(n, () => 0), pts: arr(n, () => 0), ang: 0,
      b: arr(n, () => ({ d: R(.22, .65) })), t: 0
    }),
    step(s, dt, P, fx) {
      s.t += dt;
      s.bonk = s.bonk.map((q) => Math.max(0, q - dt));
      if (s.done) return;
      if (s.st === 0) {
        s.ang += dt * 1.4; s.music -= dt; s.note -= dt;
        if (s.note <= 0) { s.note = .26; fx.chime(I(6) + 1, .35); }
        P.forEach((p, i) => { if (p.tap && !s.bonk[i]) { s.bonk[i] = .9; fx.sfx('squeak', { vol: .4 }); } });
        if (s.music <= 0) {
          s.st = 1; s.on = 0; s.taken.fill(false);
          fx.sfx('bell-bike', { vol: .6 });
          s.b.forEach((b) => { b.d = R(.18, .55) + [.3, .08, -.06][lv(s)]; });
        }
      } else if (s.st === 1) {
        s.on += dt;
        const countTaken = () => s.taken.filter(Boolean).length;
        P.forEach((p, i) => {
          if (p.tap && !s.taken[i] && !s.bonk[i] && countTaken() < s.seats) {
            s.taken[i] = true; s.pts[i] += 2;
            fx.sfx('squish', { vol: .55 }); fx.sfx('coin', { vol: .4 });
          }
        });
        if (countTaken() >= s.seats || s.on > 2.2) { s.st = 2; s.on = 0; }
      } else {
        s.on += dt;
        if (s.on > 1.35) {
          s.round++;
          if (s.round >= 4) { s.done = true; s.score = s.pts.slice(); return; }
          s.st = 0; s.music = R(2.0, 4.2); s.taken.fill(false);
        }
      }
    },
    brain: (s, i) => s.st === 1 && !s.taken[i] && !s.bonk[i] && s.on >= s.b[i].d && s.on < s.b[i].d + .08,
    draw(c, s, A) {
      floor(c, A, s.t, '#d898b8', -A.h * .12);
      text(c, s.st === 0 ? `Round ${s.round + 1} · Dance!` : 'SIT DOWN!', 0, -A.h * .36, 32, s.st === 0 ? '#fff' : '#ffd23f');
      const cy = A.h * .12, rx = A.w * .28, ry = A.h * .17;
      E(c, '#fff6e099', 0, cy, rx * 1.35, ry * 1.45);
      // Cushions in the ring
      for (let k = 0; k < s.seats; k++) {
        const a = (k / s.seats) * 6.283;
        const cx = Math.cos(a) * rx * .55, y = cy + Math.sin(a) * ry * .55;
        box(c, s.st === 1 ? '#ffd23f' : '#7a5ad0', cx - 32, y - 16, 64, 32, 14);
        box(c, '#ffffff38', cx - 22, y - 12, 44, 8, 4);
      }
      // Bunnies dancing around or seated
      let seatIdx = 0;
      for (let i = 0; i < s.n; i++) {
        let bx, by;
        if (s.taken[i]) {
          const a = ((seatIdx++) / s.seats) * 6.283;
          bx = Math.cos(a) * rx * .55; by = cy + Math.sin(a) * ry * .55 + 6;
        } else {
          const a = s.ang + (i / s.n) * 6.283;
          bx = Math.cos(a) * rx * 1.1; by = cy + Math.sin(a) * ry * 1.1;
        }
        bun(c, bx, by + 18, .8, i, {
          t: s.t, sit: s.taken[i], run: s.st === 0 ? s.t * 10 : 0,
          arms: s.taken[i] ? 1 : .45, mood: s.bonk[i] > 0 ? 'dizzy' : s.taken[i] ? 'glad' : 'smile'
        });
        text(c, String(s.pts[i]), spread(s.n, A, i, .65), A.h * .44, 24, COL[i], '#fff');
      }
    }
  },

  // 32. Carpet Fishing
  {
    id: 'fish', n: 'Carpet Fishing', cat: 'timing', key: 'tap',
    how: 'Wait for your bobber to DUNK with a splash—then tap fast to reel in a plush prize!',
    sky: ['#c6f0ff', '#a2d8f8'],
    make: (n) => ({
      n,
      p: arr(n, () => ({ wait: R(1.1, 3.0), bite: 0, prize: null, pt: 0, pts: 0, cd: 0 })),
      b: arr(n, () => ({ d: R(.2, .55) })), t: 0
    }),
    step(s, dt, P, fx) {
      s.t += dt;
      if (s.done) return;
      P.forEach((p, i) => {
        const q = s.p[i];
        q.cd = Math.max(0, q.cd - dt);
        q.pt = Math.max(0, q.pt - dt);
        if (q.bite > 0) {
          q.bite -= dt;
          if (p.tap) {
            const r = Math.random();
            q.prize = r < .22 ? 'whale' : r < .6 ? 'fish' : 'duck';
            const val = q.prize === 'whale' ? 3 : 2;
            q.pts += val; q.pt = 1.0; q.bite = 0; q.wait = R(1.2, 2.8);
            fx.sfx(q.prize === 'whale' ? 'whale' : q.prize === 'duck' ? 'duck' : 'coin', { vol: .55 });
          } else if (q.bite <= 0) {
            q.wait = R(1.1, 2.6); fx.sfx('bubbles', { vol: .3 });
          }
        } else {
          q.wait -= dt;
          if (p.tap && q.cd <= 0) { q.cd = .75; q.wait += .5; fx.sfx('whoosh', { vol: .3 }); }
          if (q.wait <= 0) {
            q.bite = .92; s.b[i].d = R(.18, .55) + [.26, .06, -.08][lv(s)];
            fx.sfx('splash', { vol: .45, rate: 1 + i * .08 });
          }
        }
      });
      if (s.t >= 23) { s.done = true; s.score = s.p.map((q) => q.pts); }
    },
    brain: (s, i) => s.p[i].bite > 0 && (.92 - s.p[i].bite) >= s.b[i].d && (.92 - s.p[i].bite) < s.b[i].d + .08,
    draw(c, s, A) {
      // Blue rug sea
      floor(c, A, s.t, '#4a92d8', -A.h * .02);
      for (let i = 0; i < 8; i++) E(c, '#ffffff22', ((i * 173 + s.t * 16) % A.w) - A.w * .5, A.h * .12 + (i % 3) * 52, 48, 8);
      text(c, `${Math.max(0, Math.ceil(23 - s.t))}s`, 0, -A.h * .38, 28);
      // Sofa edge dock
      box(c, '#e4724a', -A.w * .48, -A.h * .2, A.w * .96, 62, 18);
      for (let i = 0; i < s.n; i++) {
        const q = s.p[i], x = spread(s.n, A, i, .74), by = A.h * .22;
        bun(c, x, -A.h * .14, .82, i, { t: s.t, sit: true, arms: q.pt > 0 ? 1 : .35, mood: q.pt > 0 ? 'glad' : q.bite > 0 ? 'wow' : 'smile' });
        line(c, '#8a5a34', 5, [x + 22, -A.h * .2], [x + 30, -A.h * .28]);
        const dunk = q.bite > 0 ? 16 : Math.sin(s.t * 4 + i) * 4;
        line(c, '#ffffffcc', 2, [x + 30, -A.h * .28], [x, by + dunk]);
        if (q.bite > 0) {
          E(c, '#ffffffaa', x, by + 12, 32, 12);
          text(c, '!', x, by - 36, 38, '#ffd23f');
        }
        E(c, '#e8443c', x, by + dunk, 12); E(c, '#fff', x, by + dunk + 5, 12, 6);
        if (q.pt > 0) {
          const py = by - (1 - q.pt) * 140;
          E(c, q.prize === 'whale' ? '#58a8e8' : q.prize === 'duck' ? '#ffd23f' : '#ff8fb4', x, py, q.prize === 'whale' ? 28 : 20, 16);
          text(c, q.prize === 'whale' ? '+3' : '+2', x, py - 26, 22, '#ffd23f');
        }
        text(c, String(q.pts), x, A.h * .42, 26, COL[i], '#fff');
      }
    }
  },

  // 33. Marshmallow Toss
  {
    id: 'snowball', n: 'Marshmallow Toss', cat: 'action', key: 'hold',
    how: 'Hold to aim your marshmallow throw, let go to lob it into the steaming hot cocoa!',
    sky: ['#ffe0c8', '#d8b4e8'],
    make: (n, A) => ({
      n, A, round: 0, mugX: R(A.w * .1, A.w * .34), wait: .5, st: 0,
      p: arr(n, () => ({ pow: 0, fly: null, done: false, pts: 0, last: 0 })),
      b: arr(n, () => ({ e: R(-.12, .12) })), t: 0
    }),
    step(s, dt, P, fx) {
      s.t += dt;
      if (s.done) return;
      const startX = -s.A.w * .36, mugY = s.A.h * .18;
      if (s.wait > 0) {
        s.wait -= dt;
        if (s.wait <= 0 && s.st === 2) {
          s.round++;
          if (s.round >= 4) { s.done = true; s.score = s.p.map((q) => q.pts); return; }
          s.st = 0; s.mugX = R(s.A.w * .06, s.A.w * .34);
          s.p.forEach((q) => { q.pow = 0; q.fly = null; q.done = false; q.last = 0; });
          s.b.forEach((b) => { b.e = R(-.14, .14) * [1.5, 1, .45][lv(s)]; });
        }
        return;
      }
      P.forEach((p, i) => {
        const q = s.p[i];
        if (q.done) return;
        if (!q.fly) {
          if (p.down) q.pow = Math.min(1, q.pow + dt * .78);
          else if (q.pow > .05) {
            const vx = 180 + q.pow * 480;
            q.fly = { x: startX, y: mugY - 40, vx, vy: -420 };
            fx.sfx('whoosh', { vol: .45, rate: .95 + i * .08 });
          }
          if (s.t > (s.round + 1) * 9) { q.fly = { x: startX, y: mugY - 40, vx: 320, vy: -420 }; }
        } else {
          q.fly.vy += 760 * dt; q.fly.x += q.fly.vx * dt; q.fly.y += q.fly.vy * dt;
          if (q.fly.y >= mugY - 8 && q.fly.vy > 0) {
            const d = Math.abs(q.fly.x - s.mugX);
            q.last = d < 42 ? 3 : d < 76 ? 1 : 0;
            q.pts += q.last; q.done = true;
            fx.sfx(q.last === 3 ? 'splash' : q.last === 1 ? 'bounce' : 'felt-step', { vol: .55 });
            if (q.last === 3) fx.sfx('coin', { vol: .5 });
          }
        }
      });
      if (s.st === 0 && s.p.every((q) => q.done)) { s.st = 2; s.wait = 1.4; }
    },
    brain(s, i) {
      const q = s.p[i];
      if (s.wait > 0 || q.fly || q.done) return false;
      const startX = -s.A.w * .36, flightT = (420 + Math.sqrt(420 * 420 + 2 * 760 * 32)) / 760;
      const needVx = (s.mugX - startX) / flightT;
      const needPow = cl((needVx - 180) / 480 + s.b[i].e, .15, .98);
      return q.pow < needPow;
    },
    draw(c, s, A) {
      floor(c, A, s.t, '#c4866a', A.h * .22);
      text(c, `Mug ${Math.min(4, s.round + 1)} of 4`, 0, -A.h * .38, 26);
      const startX = -A.w * .36, mugY = A.h * .18;
      // Steaming cocoa mug
      line(c, '#e8443c', 12, [s.mugX + 46, mugY + 8], [s.mugX + 74, mugY + 34, s.mugX + 46, mugY + 60]);
      box(c, '#e8443c', s.mugX - 50, mugY - 10, 100, 82, 16);
      E(c, '#fff', s.mugX - 18, mugY + 32, 9); E(c, '#fff', s.mugX + 16, mugY + 46, 9); E(c, '#fff', s.mugX + 20, mugY + 18, 7);
      E(c, '#5a3220', s.mugX, mugY - 8, 46, 13);
      for (let k = -1; k <= 1; k++) {
        const u = (s.t * .7 + (k + 1) * .33) % 1;
        E(c, `rgba(255,255,255,${.45 - u * .45})`, s.mugX + k * 20 + Math.sin(s.t * 3 + k) * 6, mugY - 22 - u * 54, 9 + u * 8);
      }
      // Bunnies at left
      s.p.forEach((q, i) => {
        const bx = startX - 24 + i * 24, by = mugY + 64;
        bun(c, bx, by, .66, i, { t: s.t, look: 1, arms: q.pow > 0 ? .8 : .3, mood: q.last === 3 ? 'glad' : 'smile' });
        if (!q.fly && q.pow > .02) {
          box(c, '#0003', bx - 22, by + 10, 44, 8, 4);
          box(c, COL[i], bx - 22, by + 10, 44 * q.pow, 8, 4);
        }
        if (q.fly) {
          box(c, '#fff', q.fly.x - 12, q.fly.y - 11, 24, 22, 8);
          E(c, COL[i], q.fly.x, q.fly.y, 4);
        }
        text(c, String(q.pts), spread(s.n, A, i, .7), A.h * .44, 24, COL[i], '#fff');
      });
    }
  },

  // 34. Copy Bunny
  {
    id: 'mirror', n: 'Copy Bunny', cat: 'silly', key: 'tap',
    how: 'Watch the Boss Bunny hop a rhythm. Then tap the exact same beats back!',
    sky: ['#c8d8ff', '#ffd6f0'],
    make: (n) => {
      const pats = [[.5, 1.1, 1.7], [.4, .85, 1.5, 1.95], [.4, .8, 1.2, 1.85, 2.25]];
      return {
        n, round: 0, st: 0, on: 0, pats, shown: 0, bossHop: 0,
        p: arr(n, () => ({ pts: 0, hop: 0, hit: [] })),
        b: arr(n, () => ({ e: R(-.08, .08) })), t: 0
      };
    },
    step(s, dt, P, fx) {
      s.t += dt; s.on += dt;
      s.bossHop = Math.max(0, s.bossHop - dt * 4);
      s.p.forEach((q) => { q.hop = Math.max(0, q.hop - dt * 4); });
      if (s.done) return;
      const pat = s.pats[s.round];
      if (s.st === 0) {
        if (s.shown < pat.length && s.on >= pat[s.shown]) {
          s.bossHop = 1; fx.chime(s.shown + 3, .6); fx.sfx('jump', { vol: .4 }); s.shown++;
        }
        if (s.on > pat.at(-1) + .85) {
          s.st = 1; s.on = 0; s.p.forEach((q) => { q.hit = arr(pat.length, () => false); });
          fx.sfx('go', { vol: .45 });
        }
      } else {
        P.forEach((p, i) => {
          if (!p.tap) return;
          const q = s.p[i]; q.hop = 1;
          let best = -1, bd = 9;
          pat.forEach((at, k) => { if (!q.hit[k] && Math.abs(at - s.on) < bd) { bd = Math.abs(at - s.on); best = k; } });
          if (best >= 0 && bd < .24) {
            q.hit[best] = true; q.pts += bd < .1 ? 3 : 1;
            fx.chime(best + 3, .45);
          } else fx.sfx('felt-step', { vol: .3 });
        });
        if (s.on > pat.at(-1) + .85) {
          s.round++;
          if (s.round >= s.pats.length) { s.done = true; s.score = s.p.map((q) => q.pts); return; }
          s.st = 0; s.on = 0; s.shown = 0;
        }
      }
    },
    brain(s, i) {
      if (s.st !== 1) return false;
      const pat = s.pats[s.round], q = s.p[i], b = s.b[i];
      for (let k = 0; k < pat.length; k++) {
        if (q.hit[k]) continue;
        if (Math.abs(pat[k] - s.on - b.e) < .03) {
          b.e = R(-.14, .14) * [1.5, .9, .4][lv(s)];
          return true;
        }
      }
      return false;
    },
    draw(c, s, A) {
      floor(c, A, s.t, '#9684d4', A.h * .12);
      const pat = s.pats[Math.min(s.pats.length - 1, s.round)];
      text(c, s.st === 0 ? 'Watch the Boss!' : 'Your Turn!', 0, -A.h * .38, 30, s.st === 0 ? '#fff' : '#ffd23f');
      // Boss bunny on spotlight podium
      const by = -A.h * .02, up = Math.sin(s.bossHop * Math.PI) * 44;
      box(c, '#ffd23f', -56, by - 2, 112, 22, 8);
      bun(c, 0, by - up, .88, 2, { t: s.t, arms: s.bossHop > 0 ? 1 : .3, mood: 'glad', medal: 'gold' });
      // Timeline dots
      const tw = Math.min(420, A.w * .74), maxT = pat.at(-1) + .4;
      line(c, '#ffffff66', 6, [-tw / 2, A.h * .11], [tw / 2, A.h * .11]);
      const curX = -tw / 2 + cl(s.on / maxT, 0, 1) * tw;
      E(c, '#ffd23f', curX, A.h * .11, 10);
      pat.forEach((at, k) => {
        const dx = -tw / 2 + (at / maxT) * tw;
        E(c, s.st === 0 && k < s.shown ? '#ffd23f' : '#fff', dx, A.h * .11, 12);
      });
      for (let i = 0; i < s.n; i++) {
        const q = s.p[i], x = spread(s.n, A, i, .74), Y = A.h * .38;
        bun(c, x, Y - Math.sin(q.hop * Math.PI) * 40, .82, i, { t: s.t, arms: q.hop > 0 ? 1 : .2, mood: q.hop > 0 ? 'glad' : 'smile' });
        text(c, String(q.pts), x, Y + 22, 24, COL[i], '#fff');
      }
    }
  },

  // 35. Cushion Train
  {
    id: 'train', n: 'Cushion Train', cat: 'race', key: 'tap',
    how: 'Tap when your steam needle hits the green zone to chug ahead! Red stalls the engine!',
    sky: ['#bfe6ff', '#d8f4c4'],
    make: (n) => ({
      n, k: 0,
      p: arr(n, (i) => ({ x: 0, v: .04, ph: i * .9, stall: 0, puff: 0, end: 0 })),
      b: arr(n, () => ({ e: R(-.22, .22) })), t: 0
    }),
    step(s, dt, P, fx) {
      s.t += dt;
      P.forEach((p, i) => {
        const q = s.p[i];
        if (q.end) return;
        q.ph += dt * (2.6 + q.x * 1.4);
        q.stall = Math.max(0, q.stall - dt);
        q.puff = Math.max(0, q.puff - dt * 2.5);
        const u = Math.sin(q.ph); // green zone is |u| < .38
        if (p.tap && q.stall <= 0 && !s.done) {
          if (Math.abs(u) < .4) {
            q.v = Math.min(.26, q.v + .085); q.puff = 1;
            fx.sfx('train-toot', { vol: .45, rate: .95 + i * .08 });
          } else {
            q.stall = .7; q.v = .02;
            fx.sfx('gears', { vol: .45 });
          }
        }
        q.v = Math.max(.035, q.v - dt * .055);
        q.x = Math.min(1, q.x + (q.stall > 0 ? .01 : q.v) * dt);
        if (q.x >= 1) { q.end = ++s.k; fx.sfx('train-toot', { vol: .65 }); fx.sfx('applause', { vol: .4 }); }
      });
      const left = s.p.filter((q) => !q.end).length;
      if (!s.done && ((s.k && left <= (s.n > 1 ? 1 : 0)) || (s.k && (s.wait = (s.wait ?? 0) + dt) > 5) || s.t > 38)) {
        s.done = true; s.score = s.p.map((q) => (q.end ? 20 - q.end : q.x));
      }
    },
    brain(s, i) {
      const q = s.p[i], b = s.b[i];
      if (q.end || q.stall > 0) return false;
      const u = Math.sin(q.ph);
      if (Math.abs(u - b.e) < .14) {
        b.e = R(-.45, .45) * [1.3, .75, .35][lv(s)];
        return true;
      }
      return false;
    },
    draw(c, s, A) {
      floor(c, A, s.t, '#7ac46a', -A.h * .34);
      const h = Math.min(130, A.h * .78 / s.n), y0 = -A.h * .3 + h * .55, L = A.w * .74, x0 = -A.w * .34;
      for (let i = 0; i < s.n; i++) {
        const q = s.p[i], y = y0 + i * h;
        // Track & ties
        for (let k = 0; k < 14; k++) box(c, '#8a5a34', x0 + k * L / 13, y + h * .14, 8, 20, 2);
        line(c, '#6a7080', 4, [x0 - 16, y + h * .18], [x0 + L + 20, y + h * .18]);
        line(c, '#6a7080', 4, [x0 - 16, y + h * .28], [x0 + L + 20, y + h * .28]);
        // Mini steam gauge at left
        const gx = -A.w * .43;
        box(c, '#e8443c', gx - 24, y - 10, 48, 16, 8);
        box(c, '#3fae58', gx - 10, y - 10, 20, 16, 4);
        box(c, '#fff', gx + Math.sin(q.ph) * 20 - 3, y - 14, 6, 24, 3);
        // Cardboard train + bunny engineer
        const tx = x0 + q.x * L;
        bun(c, tx - 8, y + h * .14, clampS(h / 145), i, { t: s.t, sit: true, mood: q.stall > 0 ? 'dizzy' : q.end ? 'glad' : 'smile', shade: false });
        box(c, COL[i], tx - 34, y - 4, 68, 30, 8);
        box(c, DEEP[i], tx + 12, y - 22, 16, 22, 4);
        for (const wx of [-20, 4, 22]) E(c, '#2a2440', tx + wx, y + 26, 9);
        if (q.puff > 0) E(c, '#ffffffcc', tx + 20, y - 34 - (1 - q.puff) * 28, 14 * q.puff);
      }
    }
  },

  // 36. Jar of Fireflies (Co-op!)
  {
    id: 'firefly', n: 'Jar of Fireflies', cat: 'team', key: 'tap', together: true,
    how: 'All together! Tap when a glowing firefly drifts into your net hoop. Catch 14!',
    sky: ['#1e2a66', '#4a4e96'],
    make: (n, A) => ({
      n, A, got: 0, w: .3, flies: [],
      net: arr(n, () => 0), b: arr(n, () => ({ cd: 0 })), t: 0
    }),
    step(s, dt, P, fx) {
      s.t += dt;
      s.net = s.net.map((q) => Math.max(0, q - dt * 4));
      if (s.done) return;
      s.w -= dt;
      if (s.w <= 0) {
        s.w = R(.48, .85);
        const dir = I(2) ? 1 : -1;
        s.flies.push({ x: -dir * (s.A.w * .54), y: R(-s.A.h * .12, s.A.h * .08), vx: dir * R(115, 195), ph: R(0, 6), on: true });
      }
      s.flies.forEach((f) => { f.x += f.vx * dt; f.fy = f.y + Math.sin(s.t * 3.5 + f.ph) * 28; });
      s.flies = s.flies.filter((f) => f.on && Math.abs(f.x) < s.A.w * .6);
      P.forEach((p, i) => {
        if (!p.tap || s.net[i] > .2) return;
        s.net[i] = 1;
        const x = spread(s.n, s.A, i, .74), hy = -s.A.h * .02;
        const hit = s.flies.find((f) => f.on && Math.hypot(f.x - x, (f.fy ?? f.y) - hy) < 48);
        if (hit) {
          hit.on = false; s.got++;
          fx.chime(s.got, .5); fx.sfx('twinkle', { vol: .45 }); fx.burst(hit.x, hit.fy ?? hit.y);
          if (s.got >= 14) { s.done = true; s.all = true; s.score = arr(s.n, () => 1); fx.sfx('magic'); }
        } else fx.sfx('whoosh', { vol: .25 });
      });
      if (!s.done && s.t >= 30) { s.done = true; s.all = false; s.score = arr(s.n, () => 1); }
    },
    brain(s, i, dt) {
      const b = s.b[i]; b.cd = Math.max(0, b.cd - dt);
      if (b.cd > 0 || s.net[i] > .2) return false;
      const x = spread(s.n, s.A, i, .74), hy = -s.A.h * .02;
      const hit = s.flies.some((f) => f.on && Math.hypot(f.x - x, (f.fy ?? f.y) - hy) < [28, 36, 42][lv(s)]);
      if (hit) { b.cd = [.55, .28, .15][lv(s)]; return true; }
      return false;
    },
    draw(c, s, A) {
      for (let i = 0; i < 20; i++) star(c, (i * 89 % 100 / 50 - 1) * A.w * .48, -A.h * .46 + (i * 37 % 38) / 100 * A.h, 4, '#ffffff77');
      floor(c, A, s.t, '#2e5a56', A.h * .22);
      // Shared glowing mason jar at top center
      const jy = -A.h * .28;
      E(c, `rgba(255,226,100,${.12 + s.got * .04})`, 0, jy, 44 + s.got * 3);
      box(c, '#ffffff38', -34, jy - 36, 68, 72, 16);
      box(c, '#d8a454', -26, jy - 44, 52, 12, 4);
      for (let k = 0; k < s.got; k++) E(c, '#ffe868', Math.sin(s.t * 2 + k * 1.7) * 20, jy + Math.cos(s.t * 2.5 + k * 2.1) * 22, 4.5);
      text(c, `${s.got} of 14`, 0, jy + 54, 22, '#ffd23f');
      // Net hoops & bunnies
      const hy = -A.h * .02, Y = A.h * .36;
      for (let i = 0; i < s.n; i++) {
        const x = spread(s.n, A, i, .74), sw = Math.sin(s.net[i] * Math.PI);
        line(c, '#d8a454', 5, [x + 12, Y - 64], [x, hy + 28]);
        c.strokeStyle = COL[i]; c.lineWidth = 5;
        c.beginPath(); c.ellipse(x, hy, 34, 34 - sw * 14, 0, 0, 7); c.stroke();
        E(c, '#ffffff22', x, hy, 32, 32 - sw * 14);
        bun(c, x, Y, .82, i, { t: s.t, arms: .45 + sw * .5, mood: s.all ? 'glad' : 'smile' });
      }
      // Flying fireflies
      for (const f of s.flies) {
        const fy = f.fy ?? f.y;
        E(c, '#ffe86844', f.x, fy, 18 + Math.sin(s.t * 10 + f.ph) * 4);
        E(c, '#fff6a8', f.x, fy, 7);
      }
    }
  },

  // 37. Hat Stacker
  {
    id: 'stack', n: 'Hat Stacker', cat: 'timing', key: 'tap',
    how: 'Silly hats swing over your ears. Tap to drop each hat onto your stack. Tallest wins!',
    sky: ['#ffdcc0', '#c8e4ff'],
    make: (n) => ({
      n,
      p: arr(n, (i) => ({ ph: i * 1.2, hats: [], drop: null, off: [] })),
      b: arr(n, () => ({ e: R(-22, 22) })), t: 0
    }),
    step(s, dt, P, fx) {
      s.t += dt;
      if (s.done) return;
      P.forEach((p, i) => {
        const q = s.p[i];
        q.ph += dt * (2.3 + q.hats.length * .14);
        const swingX = Math.sin(q.ph) * 58;
        q.off.forEach((o) => { o.vy += 800 * dt; o.y += o.vy * dt; o.x += o.vx * dt; o.a += dt * 5; });
        q.off = q.off.filter((o) => o.y < 300);
        if (q.drop) {
          q.drop.vy += 1200 * dt; q.drop.y += q.drop.vy * dt;
          const targetY = -q.hats.length * 24;
          if (q.drop.y >= targetY) {
            const topX = q.hats.length ? q.hats.at(-1).x : 0;
            if (Math.abs(q.drop.x - topX) < 34) {
              q.hats.push({ x: q.drop.x, kind: q.drop.kind });
              fx.sfx('piece-place', { vol: .5, rate: 1 + q.hats.length * .06 });
            } else {
              q.off.push({ ...q.drop, vx: Math.sign(q.drop.x - topX) * 90, vy: -90, a: 0 });
              fx.sfx('squeak', { vol: .45 });
            }
            q.drop = null;
            s.b[i].e = R(-28, 28) * [1.4, .9, .4][lv(s)];
          }
        } else if (p.tap) {
          q.drop = { x: swingX, y: -q.hats.length * 24 - 110, vy: 0, kind: (q.hats.length + i) % 4 };
          fx.sfx('whoosh', { vol: .35 });
        }
      });
      if (s.t >= 22) { s.done = true; s.score = s.p.map((q) => q.hats.length); }
    },
    brain(s, i) {
      const q = s.p[i];
      if (q.drop) return false;
      const topX = q.hats.length ? q.hats.at(-1).x : 0;
      return Math.abs(Math.sin(q.ph) * 58 - topX - s.b[i].e) < 10;
    },
    draw(c, s, A) {
      floor(c, A, s.t, '#a896d8', A.h * .24);
      text(c, `${Math.max(0, Math.ceil(22 - s.t))}s`, 0, -A.h * .38, 28);
      const drawHat = (x, y, kind, a = 0) => {
        c.save(); c.translate(x, y); c.rotate(a);
        if (kind === 0) { box(c, '#2a2440', -28, -4, 56, 8, 4); box(c, '#3a3458', -18, -26, 36, 24, 4); box(c, '#ffd23f', -18, -9, 36, 5, 2); }
        else if (kind === 1) { c.fillStyle = '#ff6a8a'; c.beginPath(); c.moveTo(-22, 2); c.lineTo(0, -28); c.lineTo(22, 2); c.fill(); E(c, '#ffd23f', 0, -29, 6); }
        else if (kind === 2) { box(c, '#ffd23f', -22, -20, 44, 22, 4); E(c, '#e8443c', 0, -10, 5); }
        else { E(c, '#3fae58', 0, -8, 24, 15); E(c, '#fff', 0, -23, 7); }
        c.restore();
      };
      const Y = A.h * .38;
      s.p.forEach((q, i) => {
        const x = spread(s.n, A, i, .74), base = Y - 118, cam = Math.max(0, q.hats.length - 4) * 24;
        bun(c, x, Y + cam, .84, i, { t: s.t, mood: q.hats.length > 4 ? 'glad' : 'smile' });
        q.hats.forEach((ht, k) => drawHat(x + ht.x + Math.sin(s.t * 3 + k * .5) * k * .7, base + cam - k * 24, ht.kind));
        if (q.drop) drawHat(x + q.drop.x, base + cam + q.drop.y, q.drop.kind);
        q.off.forEach((o) => drawHat(x + o.x, base + cam + o.y, o.kind, o.a));
        if (!q.drop && !s.done) {
          const sx = Math.sin(q.ph) * 58, sy = base + cam - q.hats.length * 24 - 110;
          line(c, '#ffffff88', 3, [x, sy - 60], [x + sx, sy - 16]);
          drawHat(x + sx, sy, (q.hats.length + i) % 4, Math.cos(q.ph) * .15);
        }
        text(c, String(q.hats.length), x, A.h * .44, 24, COL[i], '#fff');
      });
    }
  },

  // 38. Cardboard Rocket
  {
    id: 'rocket', n: 'Cardboard Rocket', cat: 'race', key: 'hold',
    how: 'Hold to fire your fizzy-pop booster! Let go before it overheats. First to the stars!',
    sky: ['#1a245a', '#4888d8'],
    make: (n) => ({
      n, k: 0,
      p: arr(n, () => ({ y: 0, vy: 0, heat: 0, cool: 0, end: 0 })),
      b: arr(n, () => ({ hi: R(.68, .92), lo: R(.2, .45), firing: true })), t: 0
    }),
    step(s, dt, P, fx) {
      s.t += dt;
      P.forEach((p, i) => {
        const q = s.p[i];
        if (q.end) return;
        if (q.cool > 0) {
          q.cool -= dt; q.heat = Math.max(0, q.heat - dt * .8);
          q.vy = Math.max(-.05, q.vy - dt * .28);
        } else if (p.down) {
          q.vy = Math.min(.22, q.vy + dt * .46);
          q.heat += dt * .62;
          if (Math.random() < dt * 8) fx.sfx('rocket', { vol: .18, rate: 1 + q.heat * .4 });
          if (q.heat >= 1) { q.cool = 1.1; q.vy = -.04; fx.sfx('explode-soft', { vol: .5 }); }
        } else {
          q.vy = Math.max(-.04, q.vy - dt * .24);
          q.heat = Math.max(0, q.heat - dt * .55);
        }
        q.y = cl(q.y + q.vy * dt, 0, 1);
        if (q.y >= 1) { q.end = ++s.k; fx.sfx('sparkle', { vol: .6 }); fx.sfx('applause', { vol: .45 }); }
      });
      const left = s.p.filter((q) => !q.end).length;
      if (!s.done && ((s.k && left <= (s.n > 1 ? 1 : 0)) || (s.k && (s.wait = (s.wait ?? 0) + dt) > 5) || s.t > 36)) {
        s.done = true; s.score = s.p.map((q) => (q.end ? 20 - q.end : q.y));
      }
    },
    brain(s, i) {
      const q = s.p[i], b = s.b[i];
      if (q.end || q.cool > 0) return false;
      const maxH = [.75, .88, .94][lv(s)];
      if (b.firing && q.heat > Math.min(maxH, b.hi)) b.firing = false;
      else if (!b.firing && q.heat < b.lo) { b.firing = true; b.hi = R(.62, .94); }
      return b.firing;
    },
    draw(c, s, A) {
      for (let i = 0; i < 24; i++) star(c, (i * 97 % 100 / 50 - 1) * A.w * .48, -A.h * .46 + (i * 53 % 80) / 100 * A.h, 4, '#ffffffaa');
      // Starry finish banner
      const topY = -A.h * .34, botY = A.h * .36;
      line(c, '#ffd23f', 5, [-A.w * .46, topY], [A.w * .46, topY]);
      for (let i = -3; i <= 3; i++) star(c, i * A.w * .12, topY, 13, '#ffd23f', s.t * 2);
      box(c, '#5aa86a', -A.w * .5, botY + 12, A.w, 60, 0);
      s.p.forEach((q, i) => {
        const x = spread(s.n, A, i, .72), ry = botY - q.y * (botY - topY);
        // Flame / smoke
        if (q.cool > 0) E(c, '#ccccccaa', x, ry + 36, 16 + Math.sin(s.t * 20) * 4);
        else if (q.vy > .04) {
          E(c, '#ff882a', x, ry + 34, 12, 22 + Math.sin(s.t * 40) * 6);
          E(c, '#ffe878', x, ry + 28, 7, 13);
        }
        // Cardboard rocket body
        c.fillStyle = COL[i];
        c.beginPath(); c.moveTo(x - 22, ry + 18); c.lineTo(x - 32, ry + 28); c.lineTo(x - 20, ry - 4); c.fill();
        c.beginPath(); c.moveTo(x + 22, ry + 18); c.lineTo(x + 32, ry + 28); c.lineTo(x + 20, ry - 4); c.fill();
        box(c, '#d8a46a', x - 22, ry - 26, 44, 48, 12);
        c.fillStyle = COL[i]; c.beginPath(); c.moveTo(x - 22, ry - 24); c.lineTo(x, ry - 52); c.lineTo(x + 22, ry - 24); c.fill();
        E(c, '#bfe8ff', x, ry - 8, 13);
        E(c, COL[i], x, ry - 5, 8, 7); // bunny peeking in porthole
        // Heat bar
        box(c, '#0004', x - 26, botY + 24, 52, 10, 5);
        box(c, q.cool > 0 || q.heat > .8 ? '#e8443c' : '#ffd23f', x - 26, botY + 24, 52 * q.heat, 10, 5);
      });
    }
  },

  // 39. Pinata Party
  {
    id: 'pinata', n: 'Pinata Party', cat: 'action', key: 'tap',
    how: 'Tap to swing your foam noodle when the swinging pinata passes! Crack it for candy!',
    sky: ['#ffe0f2', '#ffeab8'],
    make: (n, A) => ({
      n, A, ph: 0, hp: 16, wob: 0, burst: false, candy: [],
      p: arr(n, () => ({ sw: 0, cd: 0, pts: 0 })),
      b: arr(n, () => ({ e: R(-30, 30) })), t: 0
    }),
    step(s, dt, P, fx) {
      s.t += dt;
      s.ph += dt * (1.8 + (16 - s.hp) * .08);
      s.wob = Math.max(0, s.wob - dt * 4);
      const px = Math.sin(s.ph) * s.A.w * .36;
      s.candy.forEach((c2) => { c2.vy += 650 * dt; c2.x += c2.vx * dt; c2.y += c2.vy * dt; });
      s.candy = s.candy.filter((c2) => c2.y < s.A.h * .55);
      if (s.done) return;
      P.forEach((p, i) => {
        const q = s.p[i], x = spread(s.n, s.A, i, .72);
        q.sw = Math.max(0, q.sw - dt * 4.5);
        q.cd = Math.max(0, q.cd - dt);
        if (p.tap && q.cd <= 0 && !s.burst) {
          q.sw = 1; q.cd = .45;
          if (Math.abs(px - x) < 62) {
            q.pts += 2; s.hp--; s.wob = 1;
            fx.sfx('hit', { vol: .55, rate: .95 + (16 - s.hp) * .04 });
            fx.sfx('coin', { vol: .4 });
            for (let k = 0; k < 4; k++) s.candy.push({ x: px, y: -s.A.h * .04, vx: R(-150, 150), vy: R(-220, -60), col: COL[k % 4] });
            if (s.hp <= 0) {
              s.burst = true; q.pts += 4;
              fx.sfx('explode-soft', { vol: .7 }); fx.sfx('applause', { vol: .6 });
              for (let k = 0; k < 24; k++) s.candy.push({ x: px, y: -s.A.h * .04, vx: R(-280, 280), vy: R(-320, -40), col: COL[k % 4] });
            }
          } else fx.sfx('whoosh', { vol: .3 });
        }
      });
      if ((s.burst && (s.wait = (s.wait ?? 0) + dt) > 1.3) || s.t >= 25) {
        s.done = true; s.score = s.p.map((q) => q.pts);
      }
    },
    brain(s, i) {
      const q = s.p[i], x = spread(s.n, s.A, i, .72), px = Math.sin(s.ph) * s.A.w * .36;
      if (q.cd > 0 || s.burst) return false;
      if (Math.abs(px - x - s.b[i].e) < [46, 32, 22][lv(s)]) {
        s.b[i].e = R(-55, 55) * [1.3, .85, .35][lv(s)];
        return true;
      }
      return false;
    },
    draw(c, s, A) {
      floor(c, A, s.t, '#98cf7a', A.h * .22);
      const px = Math.sin(s.ph) * A.w * .36, py = -A.h * .06 + Math.abs(Math.cos(s.ph)) * 18;
      // Swinging pinata
      if (!s.burst) {
        line(c, '#fff', 4, [0, -A.h * .5], [px, py - 34]);
        c.save(); c.translate(px, py); c.rotate(Math.cos(s.ph) * .2 + Math.sin(s.t * 40) * s.wob * .2);
        box(c, '#ff6aa8', -36, -24, 72, 44, 14);
        box(c, '#ffd23f', -34, -10, 68, 12, 0);
        box(c, '#58c4f4', -34, 4, 68, 10, 0);
        // Donkey head & ears
        box(c, '#ff6aa8', 24, -44, 24, 28, 8);
        E(c, '#ffd23f', 30, -52, 6, 12, -.2); E(c, '#58c4f4', 40, -52, 6, 12, .2);
        E(c, '#2a1a30', 40, -34, 3);
        text(c, String(s.hp), 0, -48, 22, '#fff');
        c.restore();
      }
      // Flying candy
      for (const cd of s.candy) {
        E(c, cd.col, cd.x, cd.y, 9, 6, cd.x * .05);
        E(c, '#fff8', cd.x - 2, cd.y - 2, 3);
      }
      const Y = A.h * .38;
      s.p.forEach((q, i) => {
        const x = spread(s.n, A, i, .72), sw = Math.sin(q.sw * Math.PI);
        bun(c, x, Y, .88, i, { t: s.t, arms: .4 + sw * .6, look: cl((px - x) / 140, -1, 1), mood: s.burst ? 'glad' : sw > .2 ? 'wow' : 'smile' });
        // Foam noodle bat
        c.save(); c.translate(x + 22, Y - 64); c.rotate(-1.2 + sw * 2.1);
        line(c, COL[i], 13, [0, 0], [0, -78]);
        line(c, PALE[i], 5, [0, -10], [0, -68]);
        c.restore();
        text(c, String(q.pts), x, Y + 22, 26, COL[i], '#fff');
      });
    }
  }
];
