// 13 brand-new Sofa Olympics micro-games (#14-#26).
import { COL, PALE, DEEP, E, box, line, text, star, bun, duck } from './bunnies.js';
import { R, I, cl, arr, blip, brains, lv, clampS, spread, floor } from './helpers.js';

export const GAMES_MORE = [
  // 14. Pop-Up Toast
  {
    id: 'toast', n: 'Pop-Up Toast', cat: 'timing', key: 'tap',
    how: 'Wait for the toaster to wiggle and POP. Tap first to catch the golden toast!',
    sky: ['#ffecc4', '#ffc49a'],
    make: (n) => ({
      n, round: 0, st: 0, wait: R(1.4, 3.2), popped: 0, toastY: 0, toastVy: 0,
      winner: -1, hold: 0, pts: arr(n, () => 0),
      bonk: arr(n, () => 0), jump: arr(n, () => 0),
      b: arr(n, () => ({ d: R(.26, .62) })), t: 0
    }),
    step(s, dt, P, fx) {
      s.t += dt;
      s.bonk = s.bonk.map((q) => Math.max(0, q - dt));
      s.jump = s.jump.map((q) => Math.max(0, q - dt * 2.4));
      if (s.done) return;
      if (s.st === 0) {
        s.wait -= dt;
        P.forEach((p, i) => {
          if (p.tap && !s.bonk[i]) {
            s.bonk[i] = 1.1; s.jump[i] = 1;
            fx.sfx('boing', { vol: .45, rate: .8 });
          }
        });
        if (s.wait <= 0) {
          s.st = 1; s.popped = 0; s.toastY = 0; s.toastVy = -520; s.winner = -1;
          fx.sfx('toast', { vol: .8 }); fx.sfx('pop', { vol: .5 });
          s.b.forEach((b) => { b.d = R(.22, .56) + [.28, .06, -.08][lv(s)]; });
        }
      } else if (s.st === 1) {
        s.popped += dt;
        s.toastVy += 920 * dt;
        s.toastY = Math.min(0, s.toastY + s.toastVy * dt);
        const takers = P.map((p, i) => (p.tap && !s.bonk[i] ? i : -1)).filter((i) => i >= 0);
        if (takers.length) {
          const i = takers[I(takers.length)];
          s.winner = i; s.pts[i]++; s.jump[i] = 1; s.st = 2; s.hold = 1.25;
          fx.sfx('eat', { vol: .7 }); fx.sfx('coin', { vol: .6 });
        } else if (s.popped > 1.35) {
          s.st = 2; s.hold = 1.0; s.winner = -1; fx.sfx('land', { vol: .4 });
        }
      } else {
        s.hold -= dt;
        if (s.hold <= 0) {
          s.round++;
          if (s.round >= 5 || s.t > 38) { s.done = true; s.score = s.pts.slice(); return; }
          s.st = 0; s.wait = R(1.2, 3.1); s.toastY = 0; s.winner = -1;
        }
      }
    },
    brain: (s, i) => s.st === 1 && !s.bonk[i] && s.popped >= s.b[i].d && s.popped < s.b[i].d + .08,
    draw(c, s, A) {
      floor(c, A, s.t, '#d9a474', A.h * .08);
      text(c, `Toast ${Math.min(5, s.round + 1)} of 5`, 0, -A.h * .36, 26);
      const ty = A.h * .04;
      const wig = s.st === 0 && s.wait < .75 ? Math.sin(s.t * 58) * (1 - s.wait / .75) * 6 : 0;
      // Flying or popping toast
      const showToast = s.st === 1 || (s.st === 2 && s.winner >= 0);
      if (showToast) {
        const tx = s.winner >= 0 ? spread(s.n, A, s.winner, .72) * (1 - cl(s.hold / 1.25, 0, 1)) : 0;
        const y2 = s.winner >= 0 ? ty - 70 - Math.sin(cl(s.hold / 1.25, 0, 1) * Math.PI) * 110 + (1 - cl(s.hold / 1.25, 0, 1)) * 90 : ty - 62 + s.toastY;
        c.save(); c.translate(tx, y2); c.rotate(Math.sin(s.t * 14) * .12);
        box(c, '#b87228', -36, -34, 72, 64, 14);
        box(c, '#f2c268', -29, -27, 58, 50, 10);
        box(c, '#ffe88a', -11, -11, 22, 22, 4); // butter pat
        c.restore();
      }
      // Chrome toaster
      c.save(); c.translate(wig, ty);
      E(c, '#0003', 0, 26, 76, 14);
      box(c, '#c4ccd8', -68, -60, 136, 82, 24);
      box(c, '#e8eef6', -56, -52, 48, 60, 14);
      box(c, s.st === 0 ? '#ff6a2a' : '#4a3030', -44, -64, 88, 10, 5);
      box(c, '#7a342a', 64, s.st === 0 ? -12 : -44, 16, 12, 5);
      E(c, '#2a1a30', -20, -18, 5); E(c, '#2a1a30', 20, -18, 5);
      line(c, '#2a1a30', 4, [-10, -4], [0, s.st === 1 ? 8 : 2, 10, -4]);
      c.restore();
      for (let i = 0; i < s.n; i++) {
        const x = spread(s.n, A, i, .74), Y = A.h * .38, up = Math.sin(s.jump[i] * Math.PI) * 62;
        bun(c, x, Y - up, .88, i, {
          t: s.t, arms: s.winner === i ? 1 : up > 10 ? .8 : .3,
          mood: s.bonk[i] > 0 ? 'dizzy' : s.winner === i ? 'glad' : s.st === 1 ? 'wow' : 'smile',
          sq: up > 10 ? -.12 : 0
        });
        for (let k = 0; k < s.pts[i]; k++) box(c, '#e8a842', x - (s.pts[i] - 1) * 11 + k * 22 - 8, Y + 12, 16, 14, 4);
      }
    }
  },

  // 15. Broom Limbo
  {
    id: 'limbo', n: 'Broom Limbo', cat: 'action', key: 'hold',
    how: 'Hold to duck under the sweeping broom. Stand tall between passes to earn points!',
    sky: ['#ffd8e8', '#fff2c8'],
    make: (n, A) => ({
      n, A, bx: -A.w * .6, dir: 1, spd: 320, pass: 0,
      p: arr(n, () => ({ duck: false, bonk: 0, pts: 0 })),
      b: arr(n, () => ({ pad: R(65, 115) })), t: 0
    }),
    step(s, dt, P, fx) {
      s.t += dt;
      if (s.done) return;
      s.bx += s.dir * s.spd * dt;
      if (Math.abs(s.bx) > s.A.w * .62) {
        s.dir *= -1; s.pass++;
        s.spd = Math.min(720, 310 + s.pass * 32 + R(-30, 55));
        fx.sfx('whoosh', { vol: .45, rate: .85 + s.pass * .05 });
        s.b.forEach((b) => { b.pad = R(65, 125) * [1.3, 1, .75][lv(s)]; b.miss = Math.random() < [.28, .1, .03][lv(s)]; });
      }
      P.forEach((p, i) => {
        const q = s.p[i], x = spread(s.n, s.A, i, .66);
        if (q.bonk > 0) { q.bonk -= dt; q.duck = false; return; }
        q.duck = p.down;
        if (!q.duck) q.pts += dt * 10;
        if (Math.abs(s.bx - x) < 42 && !q.duck) {
          q.bonk = 1.25; q.pts = Math.max(0, q.pts - 12);
          fx.sfx('bump', { vol: .6 }); fx.sfx('squeak', { vol: .4 });
        }
      });
      if (s.t >= 23) { s.done = true; s.score = s.p.map((q) => Math.round(q.pts)); }
    },
    brain(s, i) {
      const x = spread(s.n, s.A, i, .66), b = s.b[i];
      if (b.miss) return false;
      const dx = x - s.bx;
      return Math.sign(dx) === s.dir && Math.abs(dx) < b.pad + s.spd * .12 || Math.abs(dx) < 54;
    },
    draw(c, s, A) {
      floor(c, A, s.t, '#d486a8', A.h * .12);
      const left = Math.max(0, Math.ceil(23 - s.t));
      text(c, `${left}s`, 0, -A.h * .36, 30);
      const y = A.h * .34;
      E(c, '#fff3d0aa', 0, y + 6, A.w * .45, 30);
      for (let i = 0; i < s.n; i++) {
        const q = s.p[i], x = spread(s.n, A, i, .66);
        bun(c, x, y + (q.duck ? 10 : 0), .92, i, {
          t: s.t, sq: q.duck ? .62 : 0, arms: q.duck ? 0 : .75,
          tilt: q.bonk > 0 ? Math.sin(s.t * 24) * .45 : 0,
          mood: q.bonk > 0 ? 'dizzy' : q.duck ? 'wow' : 'glad'
        });
        text(c, String(Math.round(q.pts)), x, y + 32, 24, COL[i], '#fff');
      }
      // Sweeping broomstick at head height
      const by = y - 62;
      c.save(); c.translate(s.bx, by); c.scale(s.dir, 1);
      line(c, '#a86a34', 11, [-120, -48], [26, 4]);
      box(c, '#e8443c', 14, -10, 18, 28, 6);
      c.fillStyle = '#f2c85a';
      c.beginPath(); c.moveTo(28, -14); c.lineTo(68, -24); c.lineTo(64, 24); c.lineTo(28, 16); c.fill();
      for (let k = -12; k <= 12; k += 6) line(c, '#c89a2a', 2.5, [32, k * .8], [64, k * 1.4]);
      c.restore();
    }
  },

  // 16. Teacup Pour
  {
    id: 'tea', n: 'Teacup Pour', cat: 'silly', key: 'hold',
    how: 'Hold to pour tea. Stop right at the golden line—overflow and you spill!',
    sky: ['#d8f4e8', '#ffe8d6'],
    make: (n) => ({
      n, round: 0, wait: .6, end: false, spd: .46, idle: 0,
      p: arr(n, () => ({ fill: 0, st: 0, pts: 0, last: 0 })),
      b: arr(n, () => ({ g: R(.72, .98) })), t: 0
    }),
    step(s, dt, P, fx) {
      s.t += dt;
      if (s.done) return;
      if (s.wait > 0) {
        s.wait -= dt;
        if (s.wait <= 0 && s.end) {
          s.end = false; s.round++;
          if (s.round >= 3) { s.done = true; s.score = s.p.map((q) => Math.round(q.pts * 10) / 10); return; }
          s.spd = R(.38, .66); s.idle = 0;
          s.p.forEach((q) => { q.fill = 0; q.st = 0; q.last = 0; });
          s.b.forEach((b) => { b.g = R(.68, .99) + (Math.random() < [.28, .12, .05][lv(s)] ? .14 : 0); });
          s.wait = .4;
        }
        return;
      }
      s.idle += dt;
      P.forEach((p, i) => {
        const q = s.p[i];
        if (q.st > 1) return;
        if (p.down) {
          if (q.st === 0) fx.sfx('fill', { vol: .35 });
          q.st = 1; q.fill += dt * s.spd;
          if (q.fill > 1.04) { q.st = 3; q.fill = 1.08; fx.sfx('splash', { vol: .6 }); }
        } else if (q.st === 1) {
          q.st = 2; fx.sfx('tick', { vol: .5 });
        } else if (s.idle > 6.5) q.st = 2;
      });
      if (s.p.every((q) => q.st > 1)) {
        s.p.forEach((q) => {
          const pts = q.st === 3 ? 0 : Math.round(q.fill * 100);
          q.last = pts; q.pts += pts;
        });
        s.end = true; s.wait = 1.6;
        fx.sfx('coin', { vol: .6 });
      }
    },
    brain: (s, i) => s.wait <= 0 && s.p[i].st < 2 && s.p[i].fill < s.b[i].g,
    draw(c, s, A) {
      floor(c, A, s.t, '#e8a8c4', A.h * .14);
      text(c, `Cup ${Math.min(3, s.round + 1)} of 3`, 0, -A.h * .36, 26);
      for (let i = 0; i < s.n; i++) {
        const q = s.p[i], x = spread(s.n, A, i, .74), Y = A.h * .38;
        bun(c, x, Y, .82, i, {
          t: s.t, mood: q.st === 3 ? 'dizzy' : q.st === 2 && q.fill > .82 ? 'glad' : q.st === 1 ? 'wow' : 'smile',
          arms: q.st === 1 ? .5 : .15
        });
        // Teapot pouring above
        const py = -A.h * .14, tilt = q.st === 1 ? .45 : 0;
        c.save(); c.translate(x + 26, py); c.rotate(-tilt);
        E(c, COL[i], 0, 0, 26, 20);
        line(c, COL[i], 7, [-20, 0], [-38, -10]);
        line(c, COL[i], 6, [22, -8], [34, 0, 22, 10]);
        E(c, PALE[i], 0, -20, 12, 6);
        c.restore();
        const cy = Y - 132, ch = 76, cw = 64;
        if (q.st === 1) line(c, '#c87228', 6, [x - 8, py + 8], [x - 8, cy + ch - cl(q.fill, 0, 1) * ch]);
        // Teacup
        E(c, '#fff', x, cy + ch + 4, 46, 10);
        if (q.st === 3) E(c, '#c8722888', x, cy + ch + 8, 56, 12);
        line(c, '#fff', 7, [x + cw / 2 - 2, cy + 16], [x + cw / 2 + 22, cy + 36, x + cw / 2 - 2, cy + 58]);
        box(c, '#fff', x - cw / 2, cy, cw, ch, 14);
        const h = cl(q.fill, 0, 1) * (ch - 8);
        if (h > 1) box(c, q.st === 3 ? '#9a481a' : '#d8822a', x - cw / 2 + 5, cy + ch - 4 - h, cw - 10, h, 8);
        // Golden target line
        line(c, '#ffd23f', 4, [x - cw / 2 + 4, cy + 9], [x + cw / 2 - 4, cy + 9]);
        if (s.end) text(c, q.st === 3 ? 'Spill!' : `${q.last}%`, x, cy - 18, 22, q.st === 3 ? '#e8443c' : '#3fae58', '#fff');
        text(c, String(Math.round(q.pts)), x, Y + 22, 22, COL[i], '#fff');
      }
    }
  },

  // 17. Cushion Hop
  {
    id: 'hop', n: 'Cushion Hop', cat: 'race', key: 'tap',
    how: 'Tap to hop forward across the drifting cushions over the lava! Reach the sofa!',
    sky: ['#ff8844', '#ff5430'],
    make: (n, A) => ({
      n, A, rows: 5, k: 0,
      pads: arr(5, (r) => ({
        dir: r % 2 ? 1 : -1, spd: 110 + r * 24,
        xs: arr(3, (j) => -A.w * .45 + j * A.w * .36 + R(-25, 25))
      })),
      p: arr(n, (i) => ({ row: -1, x: spread(n, A, i, .55), hop: 0, fromY: 0, toY: 0, ouch: 0, end: 0 })),
      b: arr(n, () => ({ w: R(.1, .4) })), t: 0
    }),
    step(s, dt, P, fx) {
      s.t += dt;
      const W = s.A.w * .58;
      s.pads.forEach((row) => {
        row.xs = row.xs.map((x) => {
          let nx = x + row.dir * row.spd * dt;
          if (nx > W) nx -= W * 2;
          if (nx < -W) nx += W * 2;
          return nx;
        });
      });
      P.forEach((p, i) => {
        const q = s.p[i];
        if (q.end) return;
        if (q.ouch > 0) q.ouch -= dt;
        if (q.hop > 0) q.hop = Math.max(0, q.hop - dt * 4.5);
        if (q.row >= 0 && q.row < s.rows) {
          const row = s.pads[q.row];
          q.x = cl(q.x + row.dir * row.spd * dt, -s.A.w * .45, s.A.w * .45);
        }
        if (p.tap && q.hop <= 0 && q.ouch <= 0 && !s.done) {
          const next = q.row + 1;
          q.hop = 1;
          if (next >= s.rows) {
            q.row = s.rows; q.end = ++s.k;
            fx.sfx('applause', { vol: .45 }); fx.sfx('coin', { vol: .6 });
          } else {
            const hit = s.pads[next].xs.find((cx) => Math.abs(cx - q.x) < 62);
            if (hit != null) {
              q.row = next; q.x = hit;
              fx.sfx('jump', { vol: .45, rate: .95 + next * .1 });
            } else {
              q.ouch = .75; q.row = Math.max(-1, q.row - 1);
              fx.sfx('boing', { vol: .5, rate: .75 });
            }
          }
        }
      });
      const left = s.p.filter((q) => !q.end).length;
      if (!s.done && ((s.k && left <= (s.n > 1 ? 1 : 0)) || (s.k && (s.wait = (s.wait ?? 0) + dt) > 5) || s.t > 40)) {
        s.done = true; s.score = s.p.map((q) => (q.end ? 20 - q.end : q.row + 1));
      }
    },
    brain(s, i, dt) {
      const q = s.p[i], b = s.b[i];
      if (q.end || q.hop > 0 || q.ouch > 0) return false;
      b.w -= dt; if (b.w > 0) return false;
      const next = q.row + 1;
      if (next >= s.rows) return true;
      const tol = [54, 48, 42][lv(s)];
      const good = s.pads[next].xs.some((cx) => Math.abs(cx - q.x) < tol);
      if (good || Math.random() < [.012, .003, 0][lv(s)]) {
        b.w = R(.18, .48) * [1.6, 1, .6][lv(s)];
        return true;
      }
      return false;
    },
    draw(c, s, A) {
      const topY = -A.h * .34, botY = A.h * .38, step = (botY - topY) / (s.rows + 1);
      // Lava bubbles
      for (let i = 0; i < 12; i++) {
        const bx = ((i * 157 + s.t * 18) % A.w) - A.w * .5, by = topY + 25 + (i * 73) % (botY - topY - 40);
        E(c, '#ffaa3355', bx, by, 18 + Math.sin(s.t * 3 + i) * 6, 8);
      }
      // Safe sofa goal at top and rug start at bottom
      box(c, '#3f8ae4', -A.w * .48, topY - 46, A.w * .96, 52, 20);
      box(c, '#5aa2f4', -A.w * .44, topY - 36, A.w * .88, 28, 12);
      box(c, '#8a5ad0', -A.w * .48, botY - 12, A.w * .96, 58, 16);
      // Drifting cushions
      s.pads.forEach((row, r) => {
        const ry = botY - (r + 1) * step;
        const col = ['#f2b01e', '#3fae58', '#2f86e8', '#e8608a', '#9a68e0'][r % 5];
        row.xs.forEach((cx) => {
          box(c, '#0003', cx - 50, ry - 12, 100, 32, 14);
          box(c, col, cx - 48, ry - 18, 96, 30, 14);
          box(c, '#ffffff38', cx - 36, ry - 14, 72, 8, 4);
        });
      });
      // Bunnies
      s.p.forEach((q, i) => {
        const ry = q.row < 0 ? botY + 14 : q.row >= s.rows ? topY - 6 : botY - (q.row + 1) * step + 4;
        const up = Math.sin(q.hop * Math.PI) * 34;
        bun(c, q.x, ry - up, .68, i, {
          t: s.t, sq: q.hop > 0 ? -.15 : 0, arms: q.end ? 1 : .3,
          mood: q.ouch > 0 ? 'dizzy' : q.end ? 'glad' : 'smile'
        });
      });
    }
  },

  // 18. Hold That Sneeze!
  {
    id: 'sneeze', n: 'Hold That Sneeze!', cat: 'silly', key: 'hold',
    how: 'Hold to pinch your nose when a tickle feather drifts over you. Let go to breathe!',
    sky: ['#e6dcff', '#ffd6e6'],
    make: (n, A) => ({
      n, A, f: [], w: .9,
      p: arr(n, () => ({ air: 1, tickle: 0, sneeze: 0, pts: 0, hearts: 3 })),
      b: arr(n, () => ({ err: R(.05, .2) })), t: 0
    }),
    step(s, dt, P, fx) {
      s.t += dt;
      if (s.done) return;
      s.w -= dt;
      if (s.w <= 0) {
        s.w = R(1.1, 2.2);
        const dir = I(2) ? 1 : -1;
        s.f.push({ x: -dir * (s.A.w * .56), vx: dir * R(140, 230), ph: R(0, 6), col: ['#42d4a8', '#ff8fb4', '#ffd23f', '#6cb4ff'][I(4)] });
      }
      s.f.forEach((fe) => { fe.x += fe.vx * dt; });
      s.f = s.f.filter((fe) => Math.abs(fe.x) < s.A.w * .65);
      P.forEach((p, i) => {
        const q = s.p[i], x = spread(s.n, s.A, i, .72);
        if (q.sneeze > 0) { q.sneeze -= dt; return; }
        const over = s.f.some((fe) => Math.abs(fe.x - x) < 48);
        if (p.down) {
          q.air = Math.max(0, q.air - dt * .48);
          if (over) q.pts += dt * 12;
          if (q.air <= 0) {
            q.sneeze = 1.4; q.air = 1; q.hearts = Math.max(0, q.hearts - 1);
            fx.sfx('explode-soft', { vol: .55 }); fx.sfx('squeak', { vol: .45 });
          }
        } else {
          q.air = Math.min(1, q.air + dt * .65);
          if (over) {
            q.tickle += dt * 2.3;
            if (q.tickle >= 1) {
              q.sneeze = 1.4; q.tickle = 0; q.hearts = Math.max(0, q.hearts - 1);
              fx.sfx('explode-soft', { vol: .55 }); fx.sfx('giggle', { vol: .45 });
            }
          } else q.tickle = Math.max(0, q.tickle - dt * 1.6);
        }
        if (q.hearts > 0) q.pts += dt * 4;
      });
      const alive = s.p.filter((q) => q.hearts > 0).length;
      if (s.t >= 23 || (s.n > 1 && alive <= 1) || alive === 0) {
        s.done = true; s.score = s.p.map((q) => q.hearts * 40 + Math.round(q.pts));
      }
    },
    brain(s, i) {
      const q = s.p[i], x = spread(s.n, s.A, i, .72);
      if (q.sneeze > 0 || q.air < .18) return false;
      const tol = [34, 48, 56][lv(s)];
      return s.f.some((fe) => Math.abs(fe.x - x) < tol);
    },
    draw(c, s, A) {
      floor(c, A, s.t, '#a890d8', A.h * .16);
      text(c, `${Math.max(0, Math.ceil(23 - s.t))}s`, 0, -A.h * .36, 30);
      const Y = A.h * .36;
      for (let i = 0; i < s.n; i++) {
        const q = s.p[i], x = spread(s.n, A, i, .72);
        const hold = q.air < .99 && q.sneeze <= 0;
        bun(c, x, Y + (q.sneeze > 0 ? 8 : 0), .92, i, {
          t: s.t, sq: q.sneeze > 0 ? .24 : hold ? -.08 : 0,
          arms: hold ? .7 : q.sneeze > 0 ? 1 : .2,
          mood: q.sneeze > 0 ? 'dizzy' : hold || q.tickle > .2 ? 'wow' : 'smile'
        });
        if (q.sneeze > 0) text(c, 'ACHOO!', x, Y - 142, 26, '#ffd23f');
        // Breath bar
        box(c, '#0003', x - 34, Y + 14, 68, 10, 5);
        box(c, q.air < .3 ? '#e8443c' : '#58d4a4', x - 34, Y + 14, 68 * q.air, 10, 5);
        for (let k = 0; k < q.hearts; k++) star(c, x - 20 + k * 20, Y + 36, 9, '#ff6a8a');
      }
      // Drifting tickle feathers
      for (const fe of s.f) {
        const fy = Y - 92 + Math.sin(s.t * 4 + fe.ph) * 18;
        c.save(); c.translate(fe.x, fy); c.rotate(Math.sin(s.t * 5 + fe.ph) * .25);
        E(c, fe.col, 0, 0, 34, 13);
        E(c, '#ffffffaa', 10, 0, 11, 6);
        line(c, '#fff', 3, [-38, 0], [30, 0]);
        c.restore();
      }
    }
  },

  // 19. Lilypad Leap
  {
    id: 'frog', n: 'Lilypad Leap', cat: 'race', key: 'hold',
    how: 'Hold to stretch your jump aim. Let go to leap onto the next lilypad!',
    sky: ['#78d0f8', '#42a6d8'],
    make: (n, A) => ({
      n, A, k: 0,
      pads: [0, .2, .42, .62, .82, 1],
      p: arr(n, () => ({ pad: 0, charge: 0, air: 0, from: 0, to: 0, miss: false, splash: 0, end: 0 })),
      b: arr(n, () => ({ err: R(-.05, .05) })), t: 0
    }),
    step(s, dt, P, fx) {
      s.t += dt;
      P.forEach((p, i) => {
        const q = s.p[i];
        if (q.end) return;
        if (q.splash > 0) { q.splash -= dt; return; }
        if (q.air > 0) {
          q.air = Math.max(0, q.air - dt / .42);
          if (q.air === 0) {
            if (q.miss) {
              q.splash = .75; fx.sfx('splash', { vol: .55 });
            } else {
              q.pad = q.nextPad;
              fx.sfx('frog', { vol: .45, rate: .95 + q.pad * .08 });
              if (q.pad >= s.pads.length - 1) { q.end = ++s.k; fx.sfx('coin', { vol: .6 }); }
            }
          }
          return;
        }
        if (p.down) {
          q.charge = Math.min(.46, q.charge + dt * .38);
        } else if (q.charge > .04) {
          const cur = s.pads[q.pad], land = cur + q.charge;
          let hit = -1;
          for (let j = q.pad + 1; j < s.pads.length; j++) {
            if (Math.abs(s.pads[j] - land) < .075) { hit = j; break; }
          }
          q.from = cur; q.to = hit >= 0 ? s.pads[hit] : land; q.nextPad = hit; q.miss = hit < 0;
          q.air = 1; q.charge = 0;
          fx.sfx('jump', { vol: .5, rate: 1 + i * .08 });
        } else q.charge = 0;
      });
      const left = s.p.filter((q) => !q.end).length;
      if (!s.done && ((s.k && left <= (s.n > 1 ? 1 : 0)) || (s.k && (s.wait = (s.wait ?? 0) + dt) > 5) || s.t > 42)) {
        s.done = true; s.score = s.p.map((q) => (q.end ? 20 - q.end : q.pad));
      }
    },
    brain(s, i) {
      const q = s.p[i], b = s.b[i];
      if (q.end || q.air > 0 || q.splash > 0) {
        b.err = R(-.08, .08) * [1.3, .8, .4][lv(s)];
        return false;
      }
      const need = s.pads[Math.min(s.pads.length - 1, q.pad + 1)] - s.pads[q.pad];
      return q.charge < need + b.err;
    },
    draw(c, s, A) {
      const L = A.w * .8, x0 = -L / 2;
      const h = Math.min(130, A.h * .78 / s.n), y0 = -A.h * .32 + h * .55;
      // Pond ripples
      for (let i = 0; i < 10; i++) E(c, '#ffffff1e', ((i * 193 + s.t * 14) % A.w) - A.w * .5, -A.h * .35 + (i * 89) % (A.h * .72), 36, 9);
      for (let i = 0; i < s.n; i++) {
        const q = s.p[i], y = y0 + i * h;
        s.pads.forEach((u, k) => {
          const px = x0 + u * L;
          E(c, k === s.pads.length - 1 ? '#ffd23f' : '#42b862', px, y + 18, 34, 16);
          E(c, k === s.pads.length - 1 ? '#fff2a0' : '#64d880', px - 4, y + 15, 22, 10);
        });
        const curU = q.air > 0 ? q.to + (q.from - q.to) * q.air : s.pads[q.pad];
        const bx = x0 + curU * L, arc = Math.sin(q.air * Math.PI) * 68;
        if (q.charge > .02) {
          const aimX = x0 + (s.pads[q.pad] + q.charge) * L;
          c.setLineDash([6, 6]);
          line(c, '#fff', 3, [bx, y], [(bx + aimX) / 2, y - 54, aimX, y + 16]);
          c.setLineDash([]);
          E(c, '#ffd23f', aimX, y + 16, 8, 5);
        }
        if (q.splash > 0) {
          E(c, '#ffffffaa', x0 + q.to * L, y + 16, 32 * (1 - q.splash), 14 * (1 - q.splash));
        }
        bun(c, bx, y + 14 - arc, clampS(h / 128), i, {
          t: s.t, sq: q.charge > 0 ? .25 : q.air > 0 ? -.15 : 0,
          arms: q.end ? 1 : q.air > 0 ? .7 : .2,
          mood: q.splash > 0 ? 'dizzy' : q.end ? 'glad' : 'smile'
        });
      }
    }
  },

  // 20. Kitchen Band
  {
    id: 'drum', n: 'Kitchen Band', cat: 'timing', key: 'tap',
    how: 'Pots and spoons slide into the golden ring. Tap right on the beat to bang along!',
    sky: ['#ffe4b0', '#f4a88a'],
    make: (n) => {
      const notes = [];
      let at = 1.4;
      for (let k = 0; k < 16; k++) {
        notes.push({ at, kind: k % 3, hit: arr(n, () => false) });
        at += k % 4 === 3 ? 1.15 : .78;
      }
      return { n, notes, pts: arr(n, () => 0), bang: arr(n, () => 0), msg: arr(n, () => ''), mt: arr(n, () => 0), b: arr(n, () => ({ e: R(-.08, .08) })), t: 0 };
    },
    step(s, dt, P, fx) {
      s.t += dt;
      for (let i = 0; i < s.n; i++) {
        s.bang[i] = Math.max(0, s.bang[i] - dt * 5);
        s.mt[i] = Math.max(0, s.mt[i] - dt);
      }
      if (s.done) return;
      P.forEach((p, i) => {
        if (!p.tap) return;
        s.bang[i] = 1;
        let best = null, bd = 9;
        for (const nt of s.notes) {
          if (nt.hit[i]) continue;
          const d = Math.abs(nt.at - s.t);
          if (d < bd) { bd = d; best = nt; }
        }
        if (best && bd < .22) {
          best.hit[i] = true;
          const perf = bd < .09;
          s.pts[i] += perf ? 3 : 1;
          s.msg[i] = perf ? 'Nice!' : 'Good'; s.mt[i] = .55;
          fx.chime(perf ? 6 + i : 3 + i, .55);
          fx.sfx(best.kind === 0 ? 'knock' : best.kind === 1 ? 'bell-bike' : 'tap', { vol: .45 });
        } else {
          s.msg[i] = 'Oops'; s.mt[i] = .4;
          fx.sfx('felt-step', { vol: .35 });
        }
      });
      if (s.t > s.notes.at(-1).at + 1.1) { s.done = true; s.score = s.pts.slice(); }
    },
    brain(s, i) {
      const b = s.b[i];
      for (const nt of s.notes) {
        if (nt.hit[i]) continue;
        if (Math.abs(nt.at - s.t - b.e) < .03) {
          b.e = R(-.15, .15) * [1.5, .9, .4][lv(s)];
          return true;
        }
      }
      return false;
    },
    draw(c, s, A) {
      floor(c, A, s.t, '#c8785a', A.h * .14);
      // Beat conveyor track across top
      const ty = -A.h * .24, tx = -A.w * .24;
      box(c, '#3a2444cc', -A.w * .48, ty - 34, A.w * .96, 68, 22);
      E(c, '#ffd23f55', tx, ty, 34);
      c.strokeStyle = '#ffd23f'; c.lineWidth = 5; c.beginPath(); c.arc(tx, ty, 30, 0, 7); c.stroke();
      for (const nt of s.notes) {
        const nx = tx + (nt.at - s.t) * 260;
        if (nx < -A.w * .52 || nx > A.w * .52) continue;
        if (nt.kind === 0) { box(c, '#e8443c', nx - 20, ty - 16, 40, 32, 8); box(c, '#fff6', nx - 12, ty - 10, 24, 6, 3); }
        else if (nt.kind === 1) { E(c, '#f2b01e', nx, ty, 20); E(c, '#fff8c0', nx, ty, 10); }
        else { E(c, '#58c4f4', nx - 8, ty, 15, 11); line(c, '#c88a4a', 6, [nx + 4, ty], [nx + 24, ty]); }
      }
      for (let i = 0; i < s.n; i++) {
        const x = spread(s.n, A, i, .74), Y = A.h * .38, b = s.bang[i];
        bun(c, x, Y, .88, i, { t: s.t, arms: .4 + b * .6, sq: b * .12, mood: s.mt[i] > 0 && s.msg[i] === 'Nice!' ? 'glad' : 'smile' });
        // Upside-down saucepan drum
        box(c, '#5a6278', x - 34, Y - 20 - b * 4, 68, 28, 6);
        box(c, '#9aa2b8', x - 36, Y - 24 - b * 4, 72, 8, 4);
        if (s.mt[i] > 0) text(c, s.msg[i], x, Y - 144, 24, s.msg[i] === 'Nice!' ? '#ffd23f' : '#fff');
        text(c, String(s.pts[i]), x, Y + 26, 26, COL[i], '#fff');
      }
    }
  },

  // 21. Slippery Curl
  {
    id: 'ice', n: 'Slippery Curl', cat: 'timing', key: 'hold',
    how: 'Hold to charge your fuzzy slipper, let go to slide it into the bullseye!',
    sky: ['#d8ecff', '#f0f8ff'],
    make: (n, A) => ({
      n, A, round: 0, st: 0, wait: .6,
      p: arr(n, (i) => ({ x: -A.w * .38, y: spread(n, { w: 280 }, i, .9), vx: 0, pow: 0, sent: false, pts: 0 })),
      b: arr(n, () => ({ g: R(.5, .85) })), t: 0
    }),
    step(s, dt, P, fx) {
      s.t += dt;
      if (s.done) return;
      const startX = -s.A.w * .38, bullX = s.A.w * .28;
      if (s.wait > 0) {
        s.wait -= dt;
        if (s.wait <= 0 && s.st === 2) {
          s.round++;
          if (s.round >= 3) { s.done = true; s.score = s.p.map((q) => q.pts); return; }
          s.st = 0;
          s.p.forEach((q) => { q.x = startX; q.vx = 0; q.pow = 0; q.sent = false; });
          s.b.forEach((b) => { b.g = .64 + R(-.18, .18) * [1.6, 1, .5][lv(s)]; });
        }
        return;
      }
      P.forEach((p, i) => {
        const q = s.p[i];
        if (!q.sent) {
          if (p.down) q.pow = Math.min(1, q.pow + dt * .85);
          else if (q.pow > .05) {
            q.sent = true; q.vx = (q.pow * 1.15 + .15) * (bullX - startX) * 2.15;
            fx.sfx('slide-ice', { vol: .55, rate: .85 + q.pow * .4 });
          }
          if (s.t > (s.round + 1) * 9) { q.sent = true; q.vx = 200; }
        } else {
          q.x += q.vx * dt;
          q.vx *= Math.exp(-dt * 2.1);
          if (Math.abs(q.vx) < 6) q.vx = 0;
        }
      });
      if (s.st === 0 && s.p.every((q) => q.sent && q.vx === 0)) {
        s.st = 2; s.wait = 1.5;
        s.p.forEach((q) => {
          const d = Math.abs(q.x - bullX);
          q.last = d < 32 ? 3 : d < 76 ? 2 : d < 130 ? 1 : 0;
          q.pts += q.last;
        });
        fx.sfx('coin', { vol: .6 });
      }
    },
    brain: (s, i) => s.wait <= 0 && !s.p[i].sent && s.p[i].pow < s.b[i].g,
    draw(c, s, A) {
      floor(c, A, s.t, '#d8a878', -A.h * .32);
      text(c, `Slide ${Math.min(3, s.round + 1)} of 3`, 0, -A.h * .38, 26);
      const bullX = A.w * .28, cy = A.h * .08;
      // Target rings on polished wood
      for (const [r, col] of [[128, '#2f86e8'], [82, '#fff'], [36, '#e8443c']]) E(c, col, bullX, cy, r, r * .88);
      line(c, '#ffffff66', 4, [-A.w * .38, -A.h * .24], [-A.w * .38, A.h * .38]);
      s.p.forEach((q, i) => {
        const y = cy + (i - (s.n - 1) / 2) * Math.min(72, A.h * .48 / Math.max(1, s.n));
        // Power meter near start
        if (!q.sent) {
          box(c, '#0003', -A.w * .45, y + 18, 66, 9, 4);
          box(c, COL[i], -A.w * .45, y + 18, 66 * q.pow, 9, 4);
        }
        // Fuzzy bunny slipper
        c.save(); c.translate(q.x, y);
        E(c, '#0002', 0, 12, 28, 9);
        E(c, COL[i], 0, 0, 28, 16);
        E(c, PALE[i], -6, -3, 15, 9);
        E(c, COL[i], 14, -14, 5, 11, .3); E(c, COL[i], 20, -12, 5, 11, .5);
        E(c, '#2a1a30', 22, -2, 2.6);
        c.restore();
        if (s.st === 2 && q.last > 0) {
          for (let k = 0; k < q.last; k++) star(c, q.x + (k - (q.last - 1) / 2) * 18, y - 28, 9);
        }
        text(c, String(q.pts), -A.w * .45, y - 6, 22, COL[i], '#fff');
      });
    }
  },

  // 22. Kite Flight
  {
    id: 'kite', n: 'Kite Flight', cat: 'action', key: 'hold',
    how: 'Hold to float higher, let go to swoop down. Catch stars and dodge grumpy geese!',
    sky: ['#78c8ff', '#d8f4ff'],
    make: (n, A) => ({
      n, A, stars: [], geese: [], sw: .5, gw: 1.5,
      p: arr(n, (i) => ({ y: (i - (n - 1) / 2) * 55, vy: 0, bonk: 0, pts: 0 })),
      b: arr(n, () => ({ t: 0 })), t: 0
    }),
    step(s, dt, P, fx) {
      s.t += dt;
      if (s.done) return;
      s.sw -= dt; s.gw -= dt;
      if (s.sw <= 0) { s.sw = .75; s.stars.push({ x: s.A.w * .55, y: R(-s.A.h * .32, s.A.h * .28), on: true }); }
      if (s.gw <= 0) { s.gw = R(1.3, 2.2); s.geese.push({ x: s.A.w * .56, y: R(-s.A.h * .3, s.A.h * .28), vx: R(210, 290) }); }
      s.stars.forEach((q) => { q.x -= 210 * dt; });
      s.geese.forEach((q) => { q.x -= q.vx * dt; });
      s.stars = s.stars.filter((q) => q.on && q.x > -s.A.w * .6);
      s.geese = s.geese.filter((q) => q.x > -s.A.w * .6);
      P.forEach((p, i) => {
        const q = s.p[i], px = -s.A.w * .28 + i * 44;
        if (q.bonk > 0) q.bonk -= dt;
        q.vy += (p.down ? -540 : 480) * dt;
        q.vy = cl(q.vy, -260, 260);
        q.y = cl(q.y + q.vy * dt, -s.A.h * .38, s.A.h * .34);
        for (const st of s.stars) {
          if (st.on && Math.hypot(st.x - px, st.y - q.y) < 38) {
            st.on = false; q.pts++; fx.chime(q.pts, .45); fx.burst(st.x, st.y);
          }
        }
        if (q.bonk <= 0) {
          for (const g of s.geese) {
            if (Math.hypot(g.x - px, g.y - q.y) < 40) {
              q.bonk = 1.0; q.pts = Math.max(0, q.pts - 1);
              fx.sfx('bird', { vol: .55 }); fx.sfx('bump', { vol: .4 });
            }
          }
        }
      });
      if (s.t >= 23) { s.done = true; s.score = s.p.map((q) => q.pts); }
    },
    brain(s, i) {
      const q = s.p[i], px = -s.A.w * .28 + i * 44;
      const danger = s.geese.find((g) => g.x > px - 25 && g.x < px + 150 && Math.abs(g.y - q.y) < 62);
      if (danger) return danger.y > q.y;
      const near = s.stars.filter((st) => st.on && st.x > px - 10).sort((a, b) => a.x - b.x)[0];
      const aim = near ? near.y : 0;
      const slack = [48, 22, 8][lv(s)];
      return q.y > aim + slack;
    },
    draw(c, s, A) {
      text(c, `${Math.max(0, Math.ceil(23 - s.t))}s`, 0, -A.h * .4, 28);
      for (const st of s.stars) star(c, st.x, st.y, 20, '#ffd23f', s.t * 3);
      for (const g of s.geese) {
        c.save(); c.translate(g.x, g.y);
        E(c, '#fff', 0, 0, 26, 15);
        E(c, '#e8eef6', 4, -8 + Math.sin(s.t * 16 + g.y) * 8, 18, 9, -.3);
        E(c, '#fff', -24, -8, 12, 10);
        c.fillStyle = '#f2852a'; c.beginPath(); c.moveTo(-34, -8); c.lineTo(-48, -5); c.lineTo(-34, -2); c.fill();
        E(c, '#2a1a30', -27, -10, 2.5);
        c.restore();
      }
      s.p.forEach((q, i) => {
        const px = -A.w * .28 + i * 44;
        line(c, '#ffffffaa', 2.5, [px - 10, q.y + 8], [px - 50, q.y + 18 + Math.sin(s.t * 8 + i) * 10, px - 92, q.y + 24]);
        c.save(); c.translate(px, q.y); c.rotate(cl(q.vy / 800, -.35, .35) + (q.bonk > 0 ? Math.sin(s.t * 30) * .3 : 0));
        c.fillStyle = COL[i]; c.beginPath(); c.moveTo(28, 0); c.lineTo(0, -20); c.lineTo(-28, 0); c.lineTo(0, 20); c.fill();
        c.fillStyle = PALE[i]; c.beginPath(); c.moveTo(28, 0); c.lineTo(0, -20); c.lineTo(0, 0); c.fill();
        c.restore();
        bun(c, px - 6, q.y + 46, .52, i, { t: s.t, arms: .95, mood: q.bonk > 0 ? 'dizzy' : 'glad', shade: false });
        text(c, String(q.pts), -A.w * .36 + i * 76, A.h * .42, 24, COL[i], '#fff');
      });
    }
  },

  // 23. Wobble Cake (Co-op!)
  {
    id: 'cake', n: 'Wobble Cake', cat: 'team', key: 'tap', together: true,
    how: 'All together! Tap when it is your turn to drop the cake tier onto the plate. Stack 8!',
    sky: ['#ffe0f0', '#fff4cc'],
    make: (n) => ({
      n, who: 0, st: [], drop: null, off: [], ph: 0, cam: 0,
      b: arr(n, () => ({ e: R(-22, 22), w: R(.4, 1.1) })), t: 0
    }),
    step(s, dt, P, fx) {
      s.t += dt;
      s.ph += dt * (1.7 + s.st.length * .12);
      const x = Math.sin(s.ph) * 190, top = s.st.length ? s.st.at(-1).x : 0;
      s.b[s.who].w -= dt;
      s.off.forEach((q) => { q.vy += 900 * dt; q.y += q.vy * dt; q.x += q.vx * dt; q.a += dt * 4 * Math.sign(q.vx); });
      s.off = s.off.filter((q) => q.y < 600);
      s.cam += (Math.max(0, s.st.length - 3) * 38 - s.cam) * Math.min(1, dt * 3);
      if (s.drop) {
        const d = s.drop;
        d.vy += 1350 * dt; d.y += d.vy * dt;
        const Y = -s.st.length * 38;
        if (d.y >= Y) {
          const o = d.x - top, w = Math.max(54, 130 - s.st.length * 8);
          if (Math.abs(o) < w * .75) {
            s.st.push({ x: d.x, i: d.i, w });
            fx.sfx('squish', { vol: .55 }); fx.chime(s.st.length);
            if (s.st.length >= 8) { s.done = true; s.all = true; s.score = arr(s.n, () => 1); fx.sfx('sparkle'); }
          } else {
            s.off.push({ ...d, vx: Math.sign(o) * 140, vy: -110, a: 0 });
            fx.sfx('squeak', { vol: .5 });
          }
          s.drop = null; s.who = (s.who + 1) % s.n;
          s.b[s.who] = { e: R(-36, 36) * [1.3, 1, .5][lv(s)], w: R(.4, 1.0) };
        }
      } else if (P[s.who].tap && !s.done) {
        const w = Math.max(54, 130 - s.st.length * 8);
        s.drop = { x, y: -(Math.max(s.st.length, 3) * 38) - 220, vy: 0, i: s.who, w };
        fx.sfx('whoosh', { vol: .4 });
      }
      if (!s.done && s.t > 55) { s.done = true; s.score = arr(s.n, () => 1); }
    },
    brain(s, i) {
      if (s.who !== i || s.drop || s.b[i].w > 0) return false;
      const x = Math.sin(s.ph) * 190, top = s.st.length ? s.st.at(-1).x : 0;
      return Math.abs(x - top - s.b[i].e) < 16;
    },
    draw(c, s, A) {
      floor(c, A, s.t, '#f298b8', A.h * .28);
      const tier = (x, y, w, i, a = 0) => {
        c.save(); c.translate(x, y); c.rotate(a);
        box(c, '#f8d29c', -w / 2, -19, w, 38, 10);
        box(c, COL[i], -w / 2 - 2, -21, w + 4, 16, 8);
        for (let k = -2; k <= 2; k++) E(c, '#fff', k * w * .17, -14, 4);
        c.restore();
      };
      c.save(); c.translate(0, A.h * .32 + s.cam);
      E(c, '#fff', 0, 6, 118, 18); box(c, '#e8e0d8', -20, 12, 40, 26, 8);
      s.st.forEach((q, k) => tier(q.x + Math.sin(s.t * 3 + k * .4) * k * .9, -k * 38 - 18, q.w, q.i));
      if (s.all) {
        const top = s.st.at(-1);
        for (const q of [-16, 0, 16]) {
          box(c, '#fff', top.x + q - 4, -s.st.length * 38 - 36, 8, 28, 3);
          E(c, '#ffd23f', top.x + q, -s.st.length * 38 - 44, 6, 10);
        }
      }
      if (s.drop) tier(s.drop.x, s.drop.y - 18, s.drop.w, s.drop.i);
      s.off.forEach((q) => tier(q.x, q.y - 18, q.w, q.i, q.a));
      if (!s.drop && !s.done) {
        const x = Math.sin(s.ph) * 190, Y = -(Math.max(s.st.length, 3) * 38) - 220, w = Math.max(54, 130 - s.st.length * 8);
        tier(x, Y, w, s.who, Math.cos(s.ph) * .1);
      }
      c.restore();
      for (let i = 0; i < s.n; i++) {
        bun(c, (i % 2 ? 1 : -1) * (A.w * .31 + (i > 1 ? A.w * .1 : 0)), A.h * .42, .72, i, {
          t: s.t, arms: s.who === i && !s.done ? .95 : .2, mood: s.done ? 'glad' : s.who === i ? 'wow' : 'smile'
        });
      }
      text(c, `${s.st.length} of 8`, 0, -A.h * .38, 28);
    }
  },

  // 24. Popcorn Pop
  {
    id: 'mole', n: 'Popcorn Pop', cat: 'action', key: 'tap',
    how: 'You dash across the floor. Tap to turn around and catch popcorn—dodge burnt kernels!',
    sky: ['#ffe8a8', '#ff9e74'],
    make: (n, A) => ({
      n, A, k: [], w: .35,
      p: arr(n, (i) => ({ x: spread(n, A, i, .55), dir: i % 2 ? 1 : -1, pts: 0, yuck: 0 })),
      b: arr(n, () => ({ cd: 0 })), t: 0
    }),
    step(s, dt, P, fx) {
      s.t += dt;
      if (s.done) return;
      s.w -= dt;
      if (s.w <= 0) {
        s.w = R(.24, .48);
        const r = Math.random();
        const kind = r < .18 ? 'gold' : r < .32 ? 'burnt' : 'pop';
        s.k.push({ x: R(-25, 25), y: -s.A.h * .12, vx: R(-260, 260), vy: R(-380, -240), kind, on: true });
        fx.sfx('pop', { vol: .25, rate: R(.9, 1.4) });
      }
      const floorY = s.A.h * .28;
      s.k.forEach((q) => {
        q.vy += 680 * dt; q.x += q.vx * dt; q.y += q.vy * dt;
        if (Math.abs(q.x) > s.A.w * .45) { q.x = Math.sign(q.x) * s.A.w * .45; q.vx *= -.7; }
      });
      P.forEach((p, i) => {
        const q = s.p[i];
        if (q.yuck > 0) q.yuck -= dt;
        if (p.tap) { q.dir *= -1; fx.sfx('felt-step', { vol: .3, rate: 1.2 }); }
        q.x += q.dir * 255 * dt;
        if (Math.abs(q.x) > s.A.w * .43) { q.x = Math.sign(q.x) * s.A.w * .43; q.dir *= -1; }
        for (const k of s.k) {
          if (k.on && k.vy > 0 && Math.abs(k.y - (floorY - 36)) < 30 && Math.abs(k.x - q.x) < 42) {
            k.on = false;
            if (k.kind === 'burnt') { q.pts = Math.max(0, q.pts - 2); q.yuck = .8; fx.sfx('bad', { vol: .4 }); }
            else { q.pts += k.kind === 'gold' ? 3 : 1; fx.sfx(k.kind === 'gold' ? 'coin' : 'eat', { vol: .45 }); }
          }
        }
      });
      s.k = s.k.filter((q) => q.on && q.y < s.A.h * .48);
      if (s.t >= 23) { s.done = true; s.score = s.p.map((q) => q.pts); }
    },
    brain(s, i, dt) {
      const q = s.p[i], b = s.b[i];
      b.cd = Math.max(0, b.cd - dt);
      if (b.cd > 0) return false;
      const good = s.k.filter((k) => k.on && k.kind !== 'burnt' && k.y < s.A.h * .26).sort((a, b2) => Math.abs(a.x - q.x) - Math.abs(b2.x - q.x))[0];
      if (!good) return false;
      const want = Math.sign(good.x - q.x);
      if (want && want !== q.dir && Math.abs(good.x - q.x) > [65, 36, 18][lv(s)]) {
        b.cd = [.45, .24, .12][lv(s)];
        return true;
      }
      return false;
    },
    draw(c, s, A) {
      floor(c, A, s.t, '#c8685a', A.h * .22);
      text(c, `${Math.max(0, Math.ceil(23 - s.t))}s`, 0, -A.h * .38, 28);
      // Center popcorn popper
      const py = -A.h * .12;
      box(c, '#e8443c', -46, py, 92, 74, 14);
      for (let i = -1; i <= 1; i++) box(c, '#fff', i * 26 - 8, py + 4, 16, 66, 4);
      box(c, '#ffd23f', -54, py - 10, 108, 16, 8);
      // Kernels
      for (const k of s.k) {
        const col = k.kind === 'gold' ? '#ffd23f' : k.kind === 'burnt' ? '#3a2a28' : '#fff8e2';
        E(c, col, k.x, k.y, 11); E(c, col, k.x - 7, k.y - 5, 7); E(c, col, k.x + 7, k.y - 4, 7);
      }
      const Y = A.h * .36;
      s.p.forEach((q, i) => {
        bun(c, q.x, Y, .78, i, { t: s.t, run: s.t * 14, look: q.dir, arms: .85, mood: q.yuck > 0 ? 'dizzy' : 'glad' });
        // Catching bowl over head
        c.fillStyle = COL[i];
        c.beginPath(); c.arc(q.x, Y - 92, 28, 0, Math.PI); c.fill();
        box(c, '#fff', q.x - 30, Y - 96, 60, 7, 3);
        text(c, String(q.pts), spread(s.n, A, i, .7), A.h * .44, 24, COL[i], '#fff');
      });
    }
  },

  // 25. Cat Shadow
  {
    id: 'shadow', n: 'Cat Shadow', cat: 'action', key: 'hold',
    how: 'You sneak automatically to the cookie jar. Hold to hide in your box when the cat looks!',
    sky: ['#f8e0b8', '#ffd29a'],
    make: (n) => ({
      n, st: 0, w: R(1.3, 2.4), on: 0, k: 0,
      p: arr(n, () => ({ x: 0, hide: false, back: 0, end: 0 })),
      b: arr(n, () => ({ d: R(.05, .3) })), t: 0
    }),
    step(s, dt, P, fx) {
      s.t += dt; s.w -= dt; s.on += dt;
      if (s.w <= 0) {
        s.st = (s.st + 1) % 3; s.on = 0;
        s.w = s.st === 0 ? R(1.3, 2.6) : s.st === 1 ? R(.45, .75) : R(.9, 1.6);
        if (s.st === 1) fx.sfx('cat', { vol: .35, rate: 1.2 });
        if (s.st === 2) fx.sfx('cat', { vol: .6, rate: .95 });
        if (s.st === 0) s.b.forEach((b) => { b.d = R(.05, .35) + (Math.random() < [.35, .14, .04][lv(s)] ? .5 : 0); });
      }
      P.forEach((p, i) => {
        const q = s.p[i];
        if (q.end) return;
        if (q.back > 0) { q.back -= dt; q.x = Math.max(0, q.x - dt * .32); q.hide = false; return; }
        q.hide = p.down;
        if (!q.hide) {
          if (s.st === 2 && s.on > .2) {
            q.back = .85; fx.sfx('giggle', { vol: .55 });
          } else {
            q.x += dt * .135;
            if (q.x >= 1) { q.x = 1; q.end = ++s.k; fx.sfx('eat', { vol: .6 }); fx.sfx('coin', { vol: .5 }); }
          }
        }
      });
      const left = s.p.filter((q) => !q.end).length;
      if (!s.done && ((s.k && left <= (s.n > 1 ? 1 : 0)) || (s.k && (s.wait = (s.wait ?? 0) + dt) > 5) || s.t > 48)) {
        s.done = true; s.score = s.p.map((q) => (q.end ? 20 - q.end : q.x));
      }
    },
    brain: (s, i) => (s.st === 1 && s.on > s.b[i].d) || (s.st === 2 && s.on > s.b[i].d - .4),
    draw(c, s, A) {
      floor(c, A, s.t, '#d9a47a', -A.h * .28);
      // Giant ginger house cat peeking from top right
      const cx = A.w * .36, cy = -A.h * .26, look = s.st === 2;
      if (look) {
        c.fillStyle = '#ffe87a38';
        c.beginPath(); c.moveTo(cx, cy + 16); c.lineTo(-A.w * .5, A.h * .45); c.lineTo(A.w * .4, A.h * .45); c.fill();
      }
      // Cat ears & head
      c.fillStyle = '#e88a3a';
      c.beginPath(); c.moveTo(cx - 46, cy - 10); c.lineTo(cx - 56, cy - 66); c.lineTo(cx - 12, cy - 36); c.fill();
      c.beginPath(); c.moveTo(cx + 46, cy - 10); c.lineTo(cx + 56, cy - 66); c.lineTo(cx + 12, cy - 36); c.fill();
      E(c, '#e88a3a', cx, cy, 56, 44);
      if (look) {
        for (const q of [-1, 1]) { E(c, '#ffe84a', cx + q * 20, cy - 4, 13, 12); E(c, '#2a1a30', cx + q * 20, cy - 4, 4, 10); }
        text(c, 'MEOW!', cx - 95, cy - 10, 28, '#ffd23f');
      } else {
        for (const q of [-1, 1]) line(c, '#3a2420', 4, [cx + q * 20 - 10, cy - 4], [cx + q * 20, cy + (s.st === 1 ? -10 : 4), cx + q * 20 + 10, cy - 4]);
        if (s.st === 1) text(c, '?', cx - 72, cy - 12, 34, '#fff');
      }
      E(c, '#f08a9a', cx, cy + 12, 7, 5);
      // Cookie jar at right
      box(c, '#b8e8ffaa', A.w * .42 - 24, A.h * .02, 48, 62, 14);
      box(c, '#e8443c', A.w * .42 - 26, A.h * .02 - 8, 52, 12, 5);
      // Bunnies & cardboard boxes
      const sp = Math.min(115, A.h * .58 / s.n);
      s.p.forEach((q, i) => {
        const y = -A.h * .12 + (i + .65) * sp, L = A.w * .74, x = -A.w * .42 + q.x * L;
        if (q.hide) {
          box(c, '#c89258', x - 32, y - 48, 64, 52, 6);
          line(c, '#8a5a2a', 3, [x - 32, y - 36], [x + 32, y - 36]);
          box(c, COL[i], x - 12, y - 24, 24, 10, 3);
        } else {
          bun(c, x, y + 6, clampS(sp / 118), i, {
            t: s.t, run: q.back > 0 ? s.t * 24 : s.t * 10, look: q.back > 0 ? -1 : 1,
            mood: q.end ? 'glad' : q.back > 0 ? 'wow' : 'smile', arms: q.end ? 1 : .25
          });
        }
      });
    }
  },

  // 26. Bathtub Boat (Co-op!)
  {
    id: 'canoe', n: 'Bathtub Boat', cat: 'team', key: 'tap', together: true,
    how: 'All together! Tap when the bubble ring shrinks onto the paddles to row to the ducky!',
    sky: ['#90e0f8', '#52b8e8'],
    make: (n) => ({
      n, x: 0, vx: 0, beat: .9, cycle: .9,
      hit: arr(n, () => false), row: arr(n, () => 0),
      b: arr(n, () => ({ e: R(-.08, .08) })), t: 0
    }),
    step(s, dt, P, fx) {
      s.t += dt;
      s.row = s.row.map((q) => Math.max(0, q - dt * 4));
      if (s.done) return;
      s.beat -= dt;
      if (s.beat <= -.2) { s.beat = s.cycle; s.hit.fill(false); s.b.forEach((b) => { b.e = R(-.09, .09) * [1.5, 1, .5][lv(s)]; }); }
      P.forEach((p, i) => {
        if (!p.tap || s.hit[i]) return;
        s.row[i] = 1;
        if (Math.abs(s.beat) < .24) {
          s.hit[i] = true; s.vx += 72 / s.n;
          fx.sfx('splash', { vol: .35, rate: 1 + i * .08 });
        } else {
          fx.sfx('bubbles', { vol: .25 });
        }
      });
      if (s.hit.every(Boolean)) { s.vx += 32; s.hit.fill(false); fx.chime(5, .45); }
      s.vx *= Math.exp(-dt * 2.2);
      s.x = Math.min(1, s.x + s.vx * dt * .0016);
      if (s.x >= 1) { s.done = true; s.all = true; s.score = arr(s.n, () => 1); fx.sfx('duck'); fx.sfx('applause', { vol: .5 }); }
      else if (s.t >= 32) { s.done = true; s.all = false; s.score = arr(s.n, () => 1); }
    },
    brain: (s, i) => !s.hit[i] && Math.abs(s.beat - s.b[i].e) < .04,
    draw(c, s, A) {
      // Waves & bubbles
      for (let i = 0; i < 8; i++) E(c, '#ffffff38', ((i * 150 - s.t * 40) % (A.w + 100)) - A.w * .5, -A.h * .2 + (i % 4) * A.h * .18, 22 + i % 3 * 10);
      text(c, `${Math.max(0, Math.ceil(32 - s.t))}s`, 0, -A.h * .38, 28);
      // Giant finish rubber ducky
      const goalX = A.w * .38, y = A.h * .12;
      duck(c, goalX, y + 18 + Math.sin(s.t * 3) * 6, 1.35, 2, s.t);
      // Boat with bunnies
      const bx = -A.w * .32 + s.x * (goalX - (-A.w * .32) - 110);
      const bob = Math.sin(s.t * 4) * 5;
      for (let i = 0; i < s.n; i++) {
        const px = bx + (i - (s.n - 1) / 2) * 34;
        bun(c, px, y - 6 + bob, .64, i, { t: s.t, sit: true, arms: .4 + s.row[i] * .4, mood: s.all ? 'glad' : 'smile', shade: false });
        line(c, '#c88a4a', 5, [px, y - 16 + bob], [px - 18 + s.row[i] * 28, y + 32 + bob]);
      }
      box(c, '#ff785a', bx - 88, y - 14 + bob, 176, 36, 18);
      box(c, '#ffd23f', bx - 80, y - 6 + bob, 160, 10, 5);
      // Shrinking rhythm bubble ring above boat
      const u = cl(s.beat / s.cycle, 0, 1);
      c.strokeStyle = Math.abs(s.beat) < .24 ? '#ffd23f' : '#ffffffaa';
      c.lineWidth = 5;
      c.beginPath(); c.arc(bx, -A.h * .18, 18 + u * 44, 0, 7); c.stroke();
      E(c, '#ffffff66', bx, -A.h * .18, 18);
      text(c, 'ROW!', bx, -A.h * .18, 18, '#2a1a40', '#fff');
    }
  }
];
