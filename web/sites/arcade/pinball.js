// Pinball. The table is a list of walls (lines) and bumpers (circles); the ball is
// moved in small steps so it never slips through a flipper.
import { sfx } from '/shared/sounds.js';
import { keys, rnd, clamp } from '/shared/fort.js';
import { sound, beep } from './hush.js';
import { shape } from '/shared/scenery.js';
const W = 480, H = 720, R = 10;
const WALLS = [[14, 130, 14, 560], [14, 560, 150, 640], [466, 130, 466, 700], [430, 190, 430, 560], [430, 560, 298, 640], [14, 130, 60, 50], [60, 50, 150, 14], [150, 14, 330, 14], [330, 14, 420, 50], [420, 50, 466, 130], [430, 700, 466, 700], [430, 560, 430, 700], [70, 440, 70, 530], [70, 530, 118, 560], [374, 440, 374, 530], [374, 530, 326, 560]];
const SLINGS = [[95, 440, 138, 520], [349, 440, 306, 520]];
export const pinball = {
  id: 'pinball', look: .3, tip: 'Wait until the ball is near the tip of the flipper.', name: 'Moon Pinball', colour: '#4fd6ff', back: '#141a52', w: W, h: H, blurb: 'Flip! Flip! Ding ding!', pad: [['left'], ['right']],
  how: 'Hold down (or press the plunger) and let go to launch. Left and right arrows flip the flippers, or tap each side of the table. Light all four stars for a big bonus.',
  art: '<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><circle cx="26" cy="24" r="11" fill="#ff5fa8" stroke="#fff" stroke-width="3"/><circle cx="54" cy="20" r="11" fill="#ffd66b" stroke="#fff" stroke-width="3"/><circle cx="42" cy="44" r="7" fill="#e6ecff"/><path d="M14 58l22 10M66 58L44 68" stroke="#7af0ff" stroke-width="9" stroke-linecap="round"/></svg>',
  make({ fx, on, over }) {
    let n = 0, balls = 3, ball, pull = 0, t = 0, tilt = [0, 0], held = [false, false]; const bumps = [[150, 200, 34, '#ff5fa8'], [290, 180, 34, '#ffd66b'], [220, 290, 34, '#7dff9b'], [90, 330, 18, '#b58bff'], [352, 330, 18, '#ff9d6b'], [44, 236, 15, '#4fd6ff'], [222, 96, 13, '#ff9ad0']].map(([x, y, r, c]) => ({ x, y, r, c, hit: 0 })), stars = [[84, 78], [168, 50], [312, 50], [396, 78]].map(([x, y]) => ({ x, y, on: false }));
    const flips = [{ x: 150, y: 640, d: 1, a: .5, was: .5 }, { x: 298, y: 640, d: -1, a: .5, was: .5 }], LEN = 60;
    const fresh = () => { ball = { x: 448, y: 680, vx: 0, vy: 0, home: true }; pull = 0; on.note(`Balls: ${balls}`); }, add = (p, x, y, big) => { n += p; on.score(n, true); fx.words(x, y, `+${p}`, '#fff', big ? 16 : 10); }; fresh();
    const wall = (x1, y1, x2, y2, rad, bounce, kick = 0, vel = null) => {
      const dx = x2 - x1, dy = y2 - y1, k = clamp(((ball.x - x1) * dx + (ball.y - y1) * dy) / (dx * dx + dy * dy), 0, 1), nx = ball.x - x1 - dx * k, ny = ball.y - y1 - dy * k, d = Math.hypot(nx, ny); if (d > rad + R || !d) return false; const ux = nx / d, uy = ny / d; ball.x += ux * (rad + R - d); ball.y += uy * (rad + R - d); const [wx, wy] = vel ? vel(k) : [0, 0], v = (ball.vx - wx) * ux + (ball.vy - wy) * uy; if (v < 0) { ball.vx -= (1 + bounce) * v * ux; ball.vy -= (1 + bounce) * v * uy; } ball.vx += ux * kick; ball.vy += uy * kick; return v < -40;
    };
    const step = (dt) => {
      ball.vy += 620 * dt; ball.vx *= .9997; ball.x += ball.vx * dt; ball.y += ball.vy * dt;
      for (const w of WALLS) wall(...w, 3, .42); if (!ball.home && ball.y > 100 && ball.x < 430) ball.in = true; if (ball.in) wall(424, 190, 466, 125, 4, .5); // a gate stops the ball rolling back down the lane
      SLINGS.forEach((s, i) => { if (wall(...s, 6, .6, 150)) { tilt[i] = 1; add(5, ball.x, ball.y); sfx('flipper', { vol: .7 }); } });
      for (const b of bumps) { const dx = ball.x - b.x, dy = ball.y - b.y, d = Math.hypot(dx, dy); if (d < b.r + R && d) { ball.x = b.x + dx / d * (b.r + R); ball.y = b.y + dy / d * (b.r + R); const v = Math.max(360, Math.hypot(ball.vx, ball.vy) * .9), a = Math.atan2(dy, dx) + rnd(-.1, .1); ball.vx = Math.cos(a) * v; ball.vy = Math.sin(a) * v; b.hit = 1; add(b.r > 20 ? 10 : 25, b.x, b.y - b.r); sfx('bumper', { rate: b.r > 20 ? .85 : 1.15 }); fx.burst(ball.x, ball.y, { colours: [b.c, '#fff'], n: 12 }); fx.shake(3); } }
      for (const s of stars) if (!s.on && Math.hypot(ball.x - s.x, ball.y - s.y) < 32) { s.on = true; add(50, s.x, s.y); sfx('star'); fx.burst(s.x, s.y); if (stars.every((q) => q.on)) { add(1000, W / 2, 380, true); sound.good(); fx.burst(W / 2, 300, { n: 80, speed: 500, life: 1.4 }); setTimeout(() => stars.forEach((q) => { q.on = false; }), 900); } }
      flips.forEach((f) => { const x2 = f.x + Math.cos(f.a) * LEN * f.d, y2 = f.y + Math.sin(f.a) * LEN; wall(f.x, f.y, x2, y2, 8, .3, 0, (k) => [-Math.sin(f.a) * LEN * k * (f.a - f.was) / dt * f.d, Math.cos(f.a) * LEN * k * (f.a - f.was) / dt]); });
      const v = Math.hypot(ball.vx, ball.vy); if (v > 1150) { ball.vx *= 1150 / v; ball.vy *= 1150 / v; }
    };
    const launch = () => { if (ball.home && pull > .05) { ball.vy = -(560 + pull * 620); ball.home = false; sfx('boing', { rate: .8 + pull * .5 }); fx.burst(448, 690, { n: 14 }); } pull = 0; };
    return {
      auto() { if (ball.home) this.pulling = pull < .8; else { this.pulling = false; const near = ball.y > 590 && ball.y < 668 && ball.vy > 0; held = [near && ball.x < 224 && ball.x > 150, near && ball.x >= 224 && ball.x < 300]; } },
      down(x) { if (ball.home) this.pulling = true; else held[x < W / 2 ? 0 : 1] = true; }, up() { if (this.pulling) launch(); this.pulling = false; held = [false, false]; },
      draw(c, dt) {
        t += dt; const L = keys.has('left') || held[0], Rr = keys.has('right') || held[1], hold = this.pulling || keys.has('jump') || keys.has('down') || (ball.home && (keys.has('left') || keys.has('right')));
        if (ball.home) { if (hold && dt) pull = Math.min(1, pull + dt * 1.1); else if (pull) launch(); if (ball.home) { ball.y = 688 + pull * 8; ball.x = 448; } }
        [L, Rr].forEach((o, i) => { if (o && !this[i] && dt) beep(240, .05, { type: 'square', vol: .04 }); this[i] = o; });
        const N = 10; if (dt && !this.dead) for (let i = 0; i < N; i++) { flips.forEach((f, j) => { f.was = f.a; f.a = clamp(f.a + ((j ? Rr : L) ? -17 : 11) * dt / N, -.55, .5); }); if (!ball.home) step(dt / N); }
        if (!ball.home && ball.x > 432 && ball.y > 686 && Math.abs(ball.vy) < 90 && !ball.in) { ball.home = true; pull = 0; }
        if (ball.y > H + 20 && !this.dead) { balls--; sound.bad(); if (balls <= 0) over(n, n > 2000 ? 'The moon is impressed.' : 'Ding! Have another go.'); else fresh(); }
        const g = c.createRadialGradient(220, 260, 40, 220, 300, 460); g.addColorStop(0, '#3a48b8'); g.addColorStop(1, '#10144a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
        c.fillStyle = '#fff3c4'; c.globalAlpha = .13 + .04 * Math.sin(t * 2); c.beginPath(); c.arc(222, 400, 110, 0, 7); c.arc(262, 370, 92, 0, 7, true); c.fill('evenodd'); c.globalAlpha = 1; for (let i = 0; i < 22; i++) { const on2 = Math.floor(t * 6) % 22 === i; c.fillStyle = on2 ? '#fff' : ['#ff5fa8', '#ffd66b', '#7dff9b'][i % 3] + '99'; c.beginPath(); c.arc(222 + Math.cos(i * .2856) * 62, 600 + Math.sin(i * .2856) * 14 - 110, on2 ? 5 : 3, 0, 7); c.fill(); }
        c.lineCap = 'round'; c.lineWidth = 9; c.strokeStyle = '#7af0ff'; c.shadowColor = '#4fd6ff'; c.shadowBlur = 12; for (const [a, b, d, e] of WALLS) { c.beginPath(); c.moveTo(a, b); c.lineTo(d, e); c.stroke(); } c.shadowBlur = 0; if (ball.in) { c.strokeStyle = '#ffd66b'; c.lineWidth = 6; c.beginPath(); c.moveTo(428, 190); c.lineTo(464, 130); c.stroke(); }
        SLINGS.forEach(([a, b, d, e], i) => { tilt[i] *= .85; c.strokeStyle = tilt[i] > .2 ? '#fff' : '#ff5fa8'; c.lineWidth = 12 + tilt[i] * 8; c.beginPath(); c.moveTo(a, b); c.lineTo(d, e); c.stroke(); });
        for (const s of stars) { c.save(); c.translate(s.x, s.y); c.rotate(s.on ? t * 2 : 0); c.fillStyle = s.on ? '#ffe27a' : '#ffffff40'; if (s.on) { c.shadowColor = '#ffe27a'; c.shadowBlur = 20; } shape(c, 'star', 15); c.restore(); }
        for (const b of bumps) { b.hit *= .88; const r = b.r * (1 + b.hit * .22); c.shadowColor = b.c; c.shadowBlur = 10 + b.hit * 30; c.fillStyle = b.hit > .3 ? '#fff' : b.c; c.beginPath(); c.arc(b.x, b.y, r, 0, 7); c.fill(); c.shadowBlur = 0; c.strokeStyle = '#ffffffcc'; c.lineWidth = 4; c.beginPath(); c.arc(b.x, b.y, r * .68, 0, 7); c.stroke(); if (b.r > 20) { c.fillStyle = '#1d2350'; for (const q of [-1, 1]) { c.beginPath(); c.ellipse(b.x + q * 8, b.y - 3, 3.4, b.hit > .3 ? 1.2 : 4.4, 0, 0, 7); c.fill(); } c.strokeStyle = '#1d2350'; c.lineWidth = 3; c.beginPath(); c.arc(b.x, b.y + 3, 7, .3, 2.84); c.stroke(); } }
        flips.forEach((f) => { c.strokeStyle = '#1a0b3d'; c.lineWidth = 22; c.beginPath(); c.moveTo(f.x, f.y); c.lineTo(f.x + Math.cos(f.a) * LEN * f.d, f.y + Math.sin(f.a) * LEN); c.stroke(); c.strokeStyle = '#ffd66b'; c.lineWidth = 16; c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.arc(f.x, f.y, 5, 0, 7); c.fill(); });
        c.strokeStyle = '#ff9d6b'; c.lineWidth = 7; c.beginPath(); for (let i = 0; i < 6; i++) c.lineTo(448 + (i % 2 ? 9 : -9), 702 + pull * 8 + i * 4 * (1 - pull * .5)); c.stroke(); if (ball.home && dt) { c.fillStyle = '#fff'; c.font = '700 15px Andika'; c.textAlign = 'right'; c.fillText(pull ? 'Let go!' : 'Hold to launch', 424, 684); }
        const b = c.createRadialGradient(ball.x - 4, ball.y - 4, 1, ball.x, ball.y, R); b.addColorStop(0, '#fff'); b.addColorStop(1, '#8d99cf'); c.fillStyle = b; c.beginPath(); c.arc(ball.x, ball.y, R, 0, 7); c.fill();
      },
    };
  },
};
