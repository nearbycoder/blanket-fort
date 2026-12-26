// The machines. Each one draws into its own little world (480 by 640 unless it says so).
import { sfx } from './hush.js';
import { keys, rnd, pick, clamp, shuffle } from '/shared/fort.js';
import { bunny } from '/shared/art.js';
import { picture, stamp, shape } from '/shared/scenery.js';
import { pinball } from './pinball.js';
import { sound, beep, hush } from './hush.js';
import { toast, roofs, visitors } from './more.js';
import { crumbs, ducks, mole } from './extra1.js';
import { jelly, bumble, sub } from './extra2.js';
import { tennis, band, climb } from './extra3.js';
import { ROOM4 } from './extra4.js';
import { ROOM5 } from './extra5.js';
import { ROOM6 } from './extra6.js';
import { ROOM7 } from './extra7.js';
import { ROOM8 } from './extra8.js';
import { ROOM9 } from './extra9.js';
import { ROOM10 } from './extra10.js';
import { ROOM11 } from './extra11.js';
import { ROOM12 } from './extra12.js';
import { ROOM13 } from './extra13.js';
import { ROOM14 } from './extra14.js';
import { ROOM15 } from './extra15.js';
export { hush };
const face = (o) => picture(bunny(o)), svg = (s) => `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
const draw = (c, kind, x, y, r, colour, a = 0) => { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = colour; shape(c, kind, r); c.restore(); };

const snake = {
  id: 'snake', tip: 'Go round the edge when you get long.', name: 'Sock Snake', colour: '#2fb98a', back: '#14605a', blurb: 'Gobble the lost buttons', pad: [['left', 'right'], ['up', 'down']],
  how: 'Steer the sock with the arrow keys, or swipe. Eat buttons to grow. Do not bite yourself!',
  art: svg('<path d="M12 60h28V38H26V18h34" fill="none" stroke="#7dffb0" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 60h28V38H26V18h34" fill="none" stroke="#dc3f38" stroke-width="13" stroke-dasharray="6 10"/><circle cx="62" cy="15" r="2.500" fill="#1d2350"/><circle cx="66" cy="60" r="8" fill="#ffd66b"/><circle cx="63.500" cy="60" r="1.500" fill="#1d2350"/><circle cx="68.500" cy="60" r="1.500" fill="#1d2350"/>'),
  make({ fx, on, over }) {
    const C = 32, X = 15, Y = 20, D = { left: [-1, 0], right: [1, 0], up: [0, -1], down: [0, 1] }; let body = [[7, 12], [7, 13], [7, 14], [7, 15]], dir = 'up', want = [], food, acc = 0, n = 0, from = null, chew = 0;
    const put = () => { do food = [Math.floor(rnd(0, X)), Math.floor(rnd(1, Y)), pick(['#ffd66b', '#ff8fc4', '#7af0ff', '#b58bff'])]; while (body.some((b) => b[0] === food[0] && b[1] === food[1])); }; put();
    const turn = (d) => { const last = D[want.at(-1) ?? dir]; if (D[d] && last[0] + D[d][0] && want.length < 2 || D[d] && last[1] + D[d][1] && want.length < 2) want.push(d); };
    return {
      auto() { if (want.length) return; const [x, y] = body[0], free = (d) => { const a = x + D[d][0], b = y + D[d][1]; return a >= 0 && b >= 0 && a < X && b < Y && !body.some((q) => q[0] === a && q[1] === b); }, near = (d) => Math.abs(food[0] - x - D[d][0]) + Math.abs(food[1] - y - D[d][1]); const ok = Object.keys(D).filter(free).sort((a, b) => near(a) - near(b)); if (ok.length && ok[0] !== dir) turn(ok[0]); },
      press: turn, down(x, y) { from = [x, y]; }, move(x, y) { if (!from) return; const dx = x - from[0], dy = y - from[1]; if (Math.hypot(dx, dy) > 26) { turn(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up'); from = [x, y]; } },
      draw(c, dt, t) {
        const step = Math.max(.075, .17 - n * .003); if (!this.dead) acc += dt; chew = Math.max(0, chew - dt * 3);
        while (acc > step && !this.dead) {
          acc -= step; dir = want.shift() ?? dir; const [a, b] = body[0], q = [a + D[dir][0], b + D[dir][1]];
          if (q[0] < 0 || q[1] < 0 || q[0] >= X || q[1] >= Y || body.slice(0, -1).some((s) => s[0] === q[0] && s[1] === q[1])) { fx.burst(a * C + 16, b * C + 16, { n: 40 }); acc = 0; over(n, 'The sock is in a knot.'); break; }
          body.unshift(q); if (q[0] === food[0] && q[1] === food[1]) { n++; chew = 1; on.score(n, true); sfx('eat', { rate: 1 + Math.min(n, 30) * .012 }); fx.burst(q[0] * C + 16, q[1] * C + 16, { colours: [food[2], '#fff'] }); put(); } else body.pop();
        }
        for (let y = 0; y < Y; y++) for (let x = 0; x < X; x++) { c.fillStyle = (x + y) % 2 ? '#ffffff08' : '#ffffff12'; c.fillRect(x * C + 1, y * C + 1, C - 2, C - 2); }
        draw(c, 'button', food[0] * C + 16, food[1] * C + 16, 12 + Math.sin(t * 6) * 2, food[2], t * 2);
        const k = this.dead ? 1 : acc / step, P = body.map(([x, y], i) => { const p = body[i + 1] ?? [x, y]; return [(p[0] + (x - p[0]) * k) * C + 16, (p[1] + (y - p[1]) * k) * C + 16]; });
        c.lineCap = c.lineJoin = 'round'; for (const [col, wide, dash] of [['#0008', 30, []], ['#ff8a5c', 25, []], ['#fff', 25, [7, 14]]]) { c.strokeStyle = col; c.lineWidth = wide; c.setLineDash(dash); c.lineDashOffset = -acc * 20; c.lineCap = dash.length ? 'butt' : 'round'; c.beginPath(); P.forEach((p) => c.lineTo(...p)); c.stroke(); } c.setLineDash([]);
        const [hx, hy] = P[0], [dx, dy] = D[dir]; draw(c, 'dot', hx, hy, 16 + chew * 5, '#ff8a5c'); for (const s of [-1, 1]) { const ex = hx + dx * 5 + dy * s * 7, ey = hy + dy * 5 + dx * s * 7; draw(c, 'dot', ex, ey, 5.5, '#fff'); draw(c, 'dot', ex + dx * 2, ey + dy * 2, 2.8, '#1d2350'); }
      },
    };
  },
};

const pillows = {
  id: 'pillows', look: 1, tip: 'Hit it with the end of the mattress to bend the ball.', name: 'Pillow Breaker', colour: '#f3ae22', back: '#3a1d5c', blurb: 'Bounce, burst, feathers!', pad: [['left'], ['right']],
  how: 'Slide the mattress under the ball. Burst every pillow. Catch what falls out.',
  art: svg('<g stroke="#0003" stroke-width="2"><rect x="8" y="12" width="30" height="16" rx="7" fill="#ff8fc4"/><rect x="42" y="12" width="30" height="16" rx="7" fill="#7af0ff"/><rect x="8" y="32" width="30" height="16" rx="7" fill="#ffd66b"/></g><circle cx="54" cy="48" r="6" fill="#fff"/><rect x="26" y="64" width="38" height="10" rx="5" fill="#dc3f38"/>'),
  make({ W, H, fx, on, over }) {
    let px = W / 2, wide = 92, balls = [], bricks = [], drops = [], n = 0, level = 1, lives = 3, stuck = true, combo = 0, wideFor = 0; const COL = ['#ff8fc4', '#7af0ff', '#ffd66b', '#9dff9b', '#b58bff', '#ff9d6b'];
    const fresh = () => { balls = [{ x: px, y: H - 60, vx: 0, vy: 0 }]; stuck = true; combo = 0; }, lv = () => on.note('♥'.repeat(Math.max(0, lives)));
    const build = () => { bricks = []; const f = [() => true, (x, y) => (x + y) % 2 === 0, (x, y) => Math.abs(x - 3) + Math.abs(y - 2) < 4, (x, y) => x % 2 === 0 || y === 2, (x, y) => y !== 3 && x !== 3][(level - 1) % 5]; for (let y = 0; y < 6; y++) for (let x = 0; x < 7; x++) if (f(x, y)) bricks.push({ x: 14 + x * 65, y: 70 + y * 32, c: COL[(x * (level % 3) + y) % 6], hp: level > 2 && y === 0 ? 2 : 1, wob: 0 }); }; build(); fresh(); lv();
    const launch = () => { if (stuck) { stuck = false; const a = rnd(-.5, .5), v = 330 + level * 25; balls[0].vx = Math.sin(a) * v; balls[0].vy = -Math.cos(a) * v; sound.pop(); } };
    return {
      auto(t) { if (stuck) launch(); const b = balls.filter((q) => q.vy > 0).sort((p, q) => q.y - p.y)[0] ?? balls[0]; if (b) px += clamp(b.x + Math.sin(t * 3) * 26 - px, -11, 11); },
      down(x) { px = x; launch(); }, move(x) { px = x; }, hover(x) { px = x; }, press(k) { if (k === 'jump' || k === 'up' || stuck) launch(); },
      draw(c, dt, t) {
        if (this.dead) dt = 0; if (keys.has('left')) px -= 480 * dt; if (keys.has('right')) px += 480 * dt; wideFor -= dt; wide += ((wideFor > 0 ? 150 : 92) - wide) * Math.min(1, dt * 8); px = clamp(px, wide / 2, W - wide / 2);
        for (const b of balls) {
          if (stuck) { b.x = px; b.y = H - 58; continue; }
          for (let s = 0; s < 3; s++) {
            b.x += b.vx * dt / 3; b.y += b.vy * dt / 3; if (b.x < 9) { b.x = 9; b.vx = Math.abs(b.vx); } if (b.x > W - 9) { b.x = W - 9; b.vx = -Math.abs(b.vx); } if (b.y < 9) { b.y = 9; b.vy = Math.abs(b.vy); }
            if (b.vy > 0 && b.y > H - 58 && b.y < H - 36 && Math.abs(b.x - px) < wide / 2 + 9) { const v = Math.hypot(b.vx, b.vy) * 1.01, a = (b.x - px) / (wide / 2 + 9) * 1.05; b.vx = Math.sin(a) * v; b.vy = -Math.cos(a) * v; combo = 0; sfx('bounce'); }
            for (const q of bricks) { const nx = clamp(b.x, q.x, q.x + 60), ny = clamp(b.y, q.y, q.y + 26), dx = b.x - nx, dy = b.y - ny; if (dx * dx + dy * dy > 81) continue; if (Math.abs(dx) > Math.abs(dy)) b.vx = Math.abs(b.vx) * Math.sign(dx || 1); else b.vy = Math.abs(b.vy) * Math.sign(dy || 1); q.wob = 1; if (--q.hp < 1) { combo++; n += 10 * combo; on.score(n, true); sfx('match', { rate: 2 ** (combo / 24) }); fx.burst(q.x + 30, q.y + 13, { colours: [q.c, '#fff'], n: 18, gravity: 120, life: 1.2 }); if (combo > 2) fx.words(q.x + 30, q.y, `${combo} in a row!`, '#ffe27a', 9); if (Math.random() < .14) drops.push({ x: q.x + 30, y: q.y, k: pick(['wide', 'more', 'more', 'heart']) }); } break; }
            bricks = bricks.filter((q) => q.hp > 0);
          }
        }
        if (!bricks.length && dt) { level++; sound.good(); fx.words(W / 2, H / 2, `Level ${level}`, '#fff', 22); build(); fresh(); }
        balls = balls.filter((b) => b.y < H + 20); if (!balls.length && !this.dead) { lives--; lv(); fx.shake(8); if (lives < 0) over(n, `You reached level ${level}.`); else { sound.bad(); fresh(); } }
        for (const d of drops) { d.y += 130 * dt; if (d.y > H - 60 && Math.abs(d.x - px) < wide / 2 + 12 && !d.got) { d.got = true; sound.good(); fx.words(d.x, H - 80, { wide: 'Long mattress!', more: 'More balls!', heart: 'Extra go!' }[d.k], '#fff', 9); if (d.k === 'wide') wideFor = 12; else if (d.k === 'heart') { lives++; lv(); } else if (!stuck) balls.push(...[-.5, .5].map((a) => { const b = balls[0], v = Math.hypot(b.vx, b.vy); return { x: b.x, y: b.y, vx: Math.sin(a) * v, vy: -Math.cos(a) * v }; })); } } drops = drops.filter((d) => !d.got && d.y < H);
        for (const q of bricks) { q.wob *= .85; c.save(); c.translate(q.x + 30, q.y + 13 + Math.sin(t * 2 + q.x) * 1.5); c.scale(1 + q.wob * .2, 1 - q.wob * .3); c.fillStyle = '#0004'; c.beginPath(); c.roundRect(-29, -9, 60, 26, 11); c.fill(); c.fillStyle = q.c; c.beginPath(); c.roundRect(-30, -13, 60, 26, 11); c.fill(); c.strokeStyle = '#ffffff99'; c.lineWidth = 2; c.setLineDash([4, 4]); c.beginPath(); c.roundRect(-25, -9, 50, 18, 7); c.stroke(); c.setLineDash([]); if (q.hp > 1) draw(c, 'button', 0, 0, 7, '#1d2350'); c.restore(); }
        for (const d of drops) draw(c, { wide: 'square', more: 'dot', heart: 'heart' }[d.k], d.x, d.y, 11, { wide: '#7af0ff', more: '#fff', heart: '#ff5f7a' }[d.k], Math.sin(t * 5) * .4);
        for (const b of balls) { if (!stuck && dt) fx.burst(b.x, b.y, { n: 1, speed: 12, size: 4, gravity: 0, life: .35 }); draw(c, 'dot', b.x, b.y, 9, '#fff'); }
        c.fillStyle = '#dc3f38'; c.beginPath(); c.roundRect(px - wide / 2, H - 48, wide, 20, 10); c.fill(); c.strokeStyle = '#ffffffb0'; c.lineWidth = 2; c.setLineDash([6, 5]); c.beginPath(); c.roundRect(px - wide / 2 + 5, H - 43, wide - 10, 10, 5); c.stroke(); c.setLineDash([]);
      },
    };
  },
};

const clouds = {
  id: 'clouds', look: .6, tip: 'Go off one side and you come back on the other!', name: 'Cloud Hop', colour: '#4fa8ff', back: '#2f63c4', blurb: 'How high can you boing?', pad: [['left'], ['right']],
  how: 'You bounce all by yourself. Lean left and right, or slide your finger, to land on the clouds.',
  art: svg('<g fill="#fff"><circle cx="24" cy="64" r="8"/><circle cx="36" cy="60" r="11"/><circle cx="50" cy="64" r="8"/></g><circle cx="38" cy="32" r="15" fill="#ffb3d6"/><path d="M30 20c-4-14 4-16 5-2zM42 18c1-14 9-12 5 2z" fill="#ffb3d6"/><circle cx="33" cy="31" r="2.500" fill="#1d2350"/><circle cx="43" cy="31" r="2.500" fill="#1d2350"/><path d="M60 40v-14M55 31l5-5 5 5" stroke="#ffe27a" stroke-width="4" fill="none"/>'),
  make({ W, H, fx, on, over }) {
    const pal = face({ fluff: '#ffb3d6', ears: 'flop', wears: 'scarf' }); let x = W / 2, y = 0, vx = 0, vy = 720, cam = -120, top = 0, best = 0, plats = [{ x: W / 2, y: -30, k: 'cloud' }], stars = [], squash = 0, aim = null, flip = 1;
    const grow = () => { while (top < cam + H + 200) { const hard = Math.min(1, top / 14000); top += rnd(60, 95 + hard * 55); const r = Math.random(); const p = { x: rnd(50, W - 50), y: top, k: r < .09 ? 'spring' : r < .16 + hard * .25 ? 'thin' : r < .22 + hard * .45 ? 'drift' : 'cloud', d: pick([-1, 1]) }; plats.push(p); if (Math.random() < .25) stars.push({ x: rnd(30, W - 30), y: top + 50 }); } }; grow(); let bonus = 0;
    return {
      auto() { const p = plats.filter((q) => !q.gone && (vy > 0 ? q.y < y + vy * vy / 2300 : q.y < y)).sort((a, b) => b.y - a.y)[0]; if (p) aim = p.x; },
      down(px) { aim = px; }, move(px) { aim = px; }, up() { aim = null; }, hover(px) { aim = px; }, press(k) { if (k === 'left' || k === 'right') aim = null; },
      draw(c, dt, t) {
        const ax = keys.has('left') ? -1 : keys.has('right') ? 1 : aim !== null ? clamp((aim - x) / 60, -1, 1) : 0; vx += (ax * 380 - vx) * Math.min(1, dt * 8); x = (x + vx * dt + W) % W; if (Math.abs(vx) > 20) flip = Math.sign(vx); const old = y; vy -= 1150 * dt; y += vy * dt; squash *= .9;
        for (const p of plats) { if (p.k === 'drift') { p.x += p.d * 80 * dt; if (p.x < 45 || p.x > W - 45) p.d *= -1; } if (vy < 0 && !p.gone && old >= p.y && y <= p.y && Math.abs(x - p.x) < 52) { y = p.y; vy = p.k === 'spring' ? 1250 : 720; squash = 1; p.bob = 1; sfx(p.k === 'spring' ? 'boing' : 'jump', { vol: .7 }); fx.burst(x, H - (y - cam), { n: p.k === 'spring' ? 24 : 7, colours: ['#fff'], speed: 130, shapes: ['dot'] }); if (p.k === 'thin') p.gone = true; } p.bob = (p.bob ?? 0) * .92; }
        for (const s of stars) if (!s.got && Math.hypot(s.x - x, s.y - y - 24) < 36) { s.got = true; bonus += 25; sound.tick(); sfx('star'); fx.burst(s.x, H - (s.y - cam), { colours: ['#ffe27a'] }); }
        cam = Math.max(cam, y - H * .45); grow(); plats = plats.filter((p) => p.y > cam - 40); stars = stars.filter((s) => s.y > cam - 40); const n = Math.max(0, Math.round(y / 10)) + bonus; if (n > best) { if (Math.floor(n / 100) > Math.floor(best / 100)) fx.words(W / 2, 90, `${Math.floor(n / 100) * 100}!`, '#ffe27a', 20); best = n; on.score(best); } if (y < cam - 40 && !this.dead && dt) over(best, 'What a long way down.');
        const g = c.createLinearGradient(0, 0, 0, H), k = clamp(cam / 9000, 0, 1); g.addColorStop(0, `hsl(${215 + k * 40} ${70 - k * 20}% ${52 - k * 40}%)`); g.addColorStop(1, `hsl(${200 + k * 60} ${80 - k * 25}% ${76 - k * 50}%)`); c.fillStyle = g; c.fillRect(0, 0, W, H);
        for (let i = 0; i < 26; i++) { const sy = ((i * 137 + cam * .25) % (H + 60)) - 30, sx = i * 97 % W; if (k > .25) draw(c, 'star', sx, sy, 2 + i % 3, `rgba(255,255,255,${k * (.6 + .4 * Math.sin(t * 3 + i))})`); else if (i < 5) draw(c, 'cloud', sx, sy, 34, '#ffffff33'); }
        for (const p of plats) { if (p.gone) continue; const py = H - (p.y - cam) + p.bob * 12; draw(c, 'cloud', p.x, py + 14, 27, p.k === 'thin' ? '#ffffff77' : p.k === 'drift' ? '#ffd9ef' : '#fff'); if (p.k === 'spring') { c.strokeStyle = '#ff5f7a'; c.lineWidth = 5; c.beginPath(); for (let i = 0; i < 7; i++) c.lineTo(p.x + (i % 2 ? 11 : -11), py - i * 3 * (1 - p.bob * .7)); c.stroke(); } }
        for (const s of stars) if (!s.got) draw(c, 'star', s.x, H - (s.y - cam), 12, '#ffe27a', Math.sin(t * 3 + s.x) * .5);
        const st = clamp(Math.abs(vy) / 2600, 0, .25); stamp(c, pal, x, H - (y - cam) - 30, 76, { rot: vx * .0006, sx: flip * (1 + squash * .3 - st), sy: 1 - squash * .35 + st });
      },
    };
  },
};

const mop = {
  id: 'mop', tip: 'Short squirts of go. It is slippery in space.', name: 'Meteor Mop', colour: '#9a6cf0', back: '#0c0a2c', blurb: 'Zap the space dust', pad: [['left', 'right'], ['up', 'jump']],
  how: 'Left and right turn your ship. Up goes forward. Space squirts bubbles. Touch works too: drag to aim and fly.',
  art: svg('<path d="M40 14l14 40-14-8-14 8z" fill="#fff" stroke="#b58bff" stroke-width="4" stroke-linejoin="round"/><path d="M34 54l6 16 6-16z" fill="#ffb03a"/><circle cx="14" cy="22" r="8" fill="#a29bc9"/><circle cx="66" cy="26" r="6" fill="#a29bc9"/><circle cx="40" cy="6" r="3" fill="#7af0ff"/>'),
  make({ W, H, fx, on, over }) {
    let s = { x: W / 2, y: H / 2, vx: 0, vy: 0, a: 0, safe: 2 }, rocks = [], shots = [], n = 0, wave = 0, lives = 3, cool = 0, aim = null; const rock = (x, y, r) => { const a = rnd(0, 6.28), v = rnd(30, 75) + wave * 6 + (50 - r); return { x, y, r, vx: Math.cos(a) * v, vy: Math.sin(a) * v, a, s: rnd(-1.4, 1.4), h: rnd(230, 330), lump: Array.from({ length: 10 }, () => rnd(.78, 1.1)) }; };
    const next = () => { wave++; for (let i = 0; i < 2 + wave; i++) { const e = Math.random() < .5; rocks.push(rock(e ? rnd(0, W) : 0, e ? 0 : rnd(0, H), 46)); } if (wave > 1) { fx.words(W / 2, H / 2, `Wave ${wave}`, '#fff', 22); sound.good(); } }; next(); const lv = () => on.note('♥'.repeat(Math.max(0, lives))); lv();
    const fire = () => { if (cool > 0) return; cool = .2; shots.push({ x: s.x + Math.sin(s.a) * 20, y: s.y - Math.cos(s.a) * 20, vx: Math.sin(s.a) * 460 + s.vx, vy: -Math.cos(s.a) * 460 + s.vy, l: .95 }); sfx('shoot-bubble'); }, wrap = (o) => { o.x = (o.x + W) % W; o.y = (o.y + H) % H; };
    return {
      auto() { const r = [...rocks].sort((a, b) => Math.hypot(a.x - s.x, a.y - s.y) - Math.hypot(b.x - s.x, b.y - s.y))[0]; if (r) { const d = Math.hypot(r.x - s.x, r.y - s.y); aim = [s.x + (r.x - s.x) / d * 80, s.y + (r.y - s.y) / d * 80]; } },
      down(x, y) { aim = [x, y]; }, move(x, y) { aim = [x, y]; }, up() { aim = null; },
      draw(c, dt, t) {
        for (let i = 0; i < 60; i++) { c.fillStyle = `rgba(255,255,255,${.35 + .3 * Math.sin(t * 2 + i)})`; c.fillRect((i * 71.3 + t * (i % 3 + 1) * 4) % W, i * 113.7 % H, 1 + i % 3, 1 + i % 3); }
        cool -= dt; s.safe -= dt; let push = keys.has('up'); if (keys.has('left')) s.a -= 4.2 * dt; if (keys.has('right')) s.a += 4.2 * dt; if (aim) { const w = Math.atan2(aim[0] - s.x, s.y - aim[1]), d = Math.atan2(Math.sin(w - s.a), Math.cos(w - s.a)); s.a += clamp(d, -6 * dt, 6 * dt); push = Math.hypot(aim[0] - s.x, aim[1] - s.y) > 90; if (Math.abs(d) < .4) fire(); } if (keys.has('jump')) fire(); if (this.dead) push = false;
        if (push && dt) { s.vx += Math.sin(s.a) * 330 * dt; s.vy -= Math.cos(s.a) * 330 * dt; fx.burst(s.x - Math.sin(s.a) * 18, s.y + Math.cos(s.a) * 18, { n: 2, colours: ['#ffb03a', '#ff5f7a'], speed: 60, gravity: 0, life: .4 }); } s.vx *= .992; s.vy *= .992; s.x += s.vx * dt; s.y += s.vy * dt; wrap(s);
        for (const b of shots) { b.x += b.vx * dt; b.y += b.vy * dt; b.l -= dt; wrap(b); draw(c, 'ring', b.x, b.y, 5, '#7af0ff'); }
        for (const r of [...rocks]) {
          r.x += r.vx * dt; r.y += r.vy * dt; r.a += r.s * dt; wrap(r); const hit = shots.find((b) => b.l > 0 && Math.hypot(b.x - r.x, b.y - r.y) < r.r);
          if (hit) { hit.l = 0; rocks.splice(rocks.indexOf(r), 1); n += r.r > 40 ? 20 : r.r > 22 ? 50 : 100; on.score(n, true); sfx('explode-soft'); fx.burst(r.x, r.y, { n: r.r / 2, colours: ['#cfc6ff', '#fff', '#8f7be0'], gravity: 0 }); if (r.r > 20) rocks.push(rock(r.x, r.y, r.r * .58), rock(r.x, r.y, r.r * .58)); }
          else if (s.safe < 0 && !this.dead && dt && Math.hypot(s.x - r.x, s.y - r.y) < r.r + 9) { lives--; lv(); fx.burst(s.x, s.y, { n: 40, gravity: 0 }); fx.shake(14); if (lives < 0) over(n, `You mopped up ${wave - 1} waves.`); else { sound.bad(); s = { x: W / 2, y: H / 2, vx: 0, vy: 0, a: 0, safe: 2.5 }; } }
          c.save(); c.translate(r.x, r.y); c.rotate(r.a); c.fillStyle = `hsl(${r.h} 35% 58%)`; c.strokeStyle = '#ffffff88'; c.lineWidth = 3; c.beginPath(); r.lump.forEach((q, i) => c.lineTo(Math.cos(i * .628) * r.r * q, Math.sin(i * .628) * r.r * q)); c.closePath(); c.fill(); c.stroke(); draw(c, 'dot', -r.r * .3, -r.r * .1, r.r * .11, '#1d2350'); draw(c, 'dot', r.r * .2, -r.r * .1, r.r * .11, '#1d2350'); c.restore();
        } shots = shots.filter((b) => b.l > 0); if (!rocks.length && dt) next();
        if (!this.dead && (s.safe < 0 || Math.sin(t * 24) > 0)) { c.save(); c.translate(s.x, s.y); c.rotate(s.a); c.fillStyle = '#fff'; c.strokeStyle = '#b58bff'; c.lineWidth = 4; c.lineJoin = 'round'; c.beginPath(); c.moveTo(0, -20); c.lineTo(14, 16); c.lineTo(0, 8); c.lineTo(-14, 16); c.closePath(); c.fill(); c.stroke(); draw(c, 'dot', 0, -4, 4, '#4fd6ff'); c.restore(); }
      },
    };
  },
};

const tickle = {
  id: 'tickle', tip: 'The one with the crown is worth five.', name: 'Tickle Time', colour: '#ff7a59', back: '#7a3b9a', blurb: 'Quick! Before they hide', h: 560,
  how: 'Dust bunnies pop out of the blankets. Tap them to tickle them. Do not tap the cactus! You have 45 seconds. The number keys work too.',
  art: svg('<ellipse cx="40" cy="64" rx="30" ry="9" fill="#0005"/><circle cx="40" cy="44" r="18" fill="#9df0d0"/><path d="M30 32c-6-18 4-22 6-4zM44 28c2-18 12-14 6 4z" fill="#9df0d0"/><path d="M31 42q3-4 6 0M44 42q3-4 6 0M34 50q6 7 12 0" stroke="#1d2350" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M10 64q30 16 60 0v12H10z" fill="#ff7a59"/>'),
  make({ W, fx, on, over }) {
    const pals = [['#9df0d0', 'up', 'bow'], ['#ffb3d6', 'flop', ''], ['#bfc4ff', 'one', 'glasses'], ['#ffd98a', 'short', 'scarf'], ['#a8e2ff', 'up', 'hat']].map(([fluff, ears, wears]) => face({ fluff, ears, wears })), gold = face({ fluff: '#ffd23a', ears: 'up', wears: 'crown' }), cactus = picture(svg('<path d="M30 76V26a10 10 0 0 1 20 0v50z" fill="#3f9b57"/><path d="M30 52H20a6 6 0 0 1-6-6V36M50 46h10a6 6 0 0 0 6-6V30" stroke="#3f9b57" stroke-width="10" fill="none" stroke-linecap="round"/><g stroke="#d8ffd8" stroke-width="2"><path d="M36 30v6M44 34v6M36 46v6M44 52v6M38 62v6"/></g><circle cx="36" cy="24" r="2.500" fill="#1d2350"/><circle cx="44" cy="24" r="2.500" fill="#1d2350"/><circle cx="40" cy="14" r="5" fill="#ff8fc4"/>'));
    const holes = Array.from({ length: 9 }, (_, i) => ({ x: 90 + (i % 3) * 150, y: 190 + Math.floor(i / 3) * 145, up: 0, k: null })); let left = 45, wait = .6, n = 0, run = 0; const q = ['#dc3f38', '#f3ae22', '#3f9fdc', '#2fb98a', '#6a48b5', '#f28bb2'];
    const tap = (o) => { if (!o?.k || o.hit || o.up < .3) { run = 0; return; } o.hit = true; o.stay = .25; if (o.k === 'cactus') { n = Math.max(0, n - 3); run = 0; sound.bad(); fx.shake(9); fx.words(o.x, o.y - 80, 'Ouch! −3', '#fff', 13); } else { run++; const p = (o.k === 'gold' ? 5 : 1) + (run % 5 === 0 ? 2 : 0); n += p; sfx(o.k === 'gold' ? 'coin' : 'pop', { rate: 1 + Math.min(run, 14) * .04 }); fx.burst(o.x, o.y - 50, { n: o.k === 'gold' ? 40 : 16 }); fx.words(o.x, o.y - 90, run % 5 ? `+${p}` : `${run} in a row! +${p}`, '#ffe27a', 13); } on.score(n, true); };
    return {
      auto() { const o = holes.find((q) => q.k && q.k !== 'cactus' && !q.hit && q.up === 1 && q.stay < .5); if (o) tap(o); },
      down(x, y) { tap(holes.map((o) => [Math.hypot(o.x - x, o.y - 40 - y), o]).filter((a) => a[0] < 72).sort((a, b) => a[0] - b[0])[0]?.[1]); }, key(i) { tap(holes[i]); },
      draw(c, dt, t) {
        if (!hush.on) tickle.now = this; if (!this.dead) { left -= dt; wait -= dt; } on.note(`${Math.max(0, Math.ceil(left))}s`); if (left <= 0 && !this.dead) over(n, 'That was very tickly.');
        if (wait < 0 && dt) { const free = holes.filter((o) => !o.k); wait = rnd(.25, .3 + left / 60); if (free.length > 2) { const o = pick(free), r = Math.random(); o.k = r < .16 ? 'cactus' : r < .24 ? 'gold' : 'pal'; o.img = o.k === 'pal' ? pick(pals) : o.k === 'gold' ? gold : cactus; o.stay = o.k === 'gold' ? .75 : rnd(.8, 1.1 + left / 60); o.hit = false; } }
        for (let i = 0; i < 48; i++) { c.fillStyle = q[(i * 5 + (i >> 3)) % 6] + '55'; c.beginPath(); c.roundRect(i % 8 * 61, Math.floor(i / 8) * 96 - 6, 58, 92, 10); c.fill(); }
        holes.forEach((o, i) => { if (o.k) { if (o.stay > 0) { o.up = Math.min(1, o.up + dt * 6); if (o.up === 1) o.stay -= dt; } else { o.up -= dt * 5; if (o.up <= 0) { o.up = 0; o.k = null; } } } c.fillStyle = '#1a0b3daa'; c.beginPath(); c.ellipse(o.x, o.y, 62, 21, 0, 0, 7); c.fill(); if (o.k) { c.save(); c.beginPath(); c.rect(o.x - 80, o.y - 160, 160, 162); c.ellipse(o.x, o.y, 62, 21, 0, 0, 7); c.clip(); const e = 1 - (1 - o.up) ** 2; stamp(c, o.img, o.x + (o.hit ? Math.sin(t * 60) * 5 : 0), o.y + 58 - e * 100, 104, { rot: Math.sin(t * 5 + i) * .08, sy: o.hit ? .82 : 1 }); c.restore(); } c.fillStyle = q[i % 6]; c.beginPath(); c.moveTo(o.x - 66, o.y - 2); c.quadraticCurveTo(o.x, o.y + 42, o.x + 66, o.y - 2); c.quadraticCurveTo(o.x + 74, o.y + 52, o.x, o.y + 56); c.quadraticCurveTo(o.x - 74, o.y + 52, o.x - 66, o.y - 2); c.fill(); c.strokeStyle = '#ffffff99'; c.lineWidth = 2.5; c.setLineDash([6, 6]); c.beginPath(); c.moveTo(o.x - 58, o.y + 14); c.quadraticCurveTo(o.x, o.y + 54, o.x + 58, o.y + 14); c.stroke(); c.setLineDash([]); });
      },
    };
  },
};
addEventListener('keydown', (e) => { if (location.hash === '#tickle' && /^[1-9]$/.test(e.key)) tickle.now?.key(e.key - 1); });

// The hall has fifteen rooms of six. Walking off the end of one brings you into the next.
export const ROOMS = [
  { name: 'Kitchen', colour: '#ff9d5c', wall: [62, 20, 70], glow: [150, 52, 96], games: [snake, toast, crumbs, jelly, tennis, pillows] },
  { name: 'Moon Room', colour: '#7ab4ff', wall: [12, 10, 58], glow: [52, 44, 150], games: [pinball, visitors, band, mop, roofs, clouds] },
  { name: 'Garden', colour: '#7be07a', wall: [6, 40, 56], glow: [20, 108, 100], games: [ducks, mole, tickle, bumble, sub, climb] },
  { name: 'Workshop', colour: '#f3ae22', wall: [54, 30, 18], glow: [138, 84, 32], games: ROOM4 },
  { name: 'Treehouse', colour: '#66d98a', wall: [18, 44, 28], glow: [48, 114, 62], games: ROOM5 },
  { name: 'Deep Sea', colour: '#48c6e8', wall: [8, 28, 64], glow: [18, 92, 140], games: ROOM6 },
  { name: 'Cloud Deck', colour: '#a4b8ff', wall: [24, 24, 72], glow: [82, 86, 174], games: ROOM7 },
  { name: 'Toy Factory', colour: '#ff7096', wall: [58, 18, 52], glow: [142, 44, 108], games: ROOM8 },
  { name: 'Carnival', colour: '#d48cff', wall: [38, 14, 68], glow: [112, 40, 156], games: ROOM9 },
  { name: 'The Attic', colour: '#ffbe6b', wall: [46, 26, 20], glow: [122, 74, 42], games: ROOM10 },
  { name: 'Starport', colour: '#6cf0e8', wall: [8, 18, 58], glow: [28, 76, 142], games: ROOM11 },
  { name: 'Greenhouse', colour: '#88eb78', wall: [14, 48, 34], glow: [42, 128, 76], games: ROOM12 },
  { name: 'Clocktower', colour: '#ffd466', wall: [42, 30, 56], glow: [126, 92, 54], games: ROOM13 },
  { name: 'Submarine Bay', colour: '#42e0d2', wall: [8, 36, 58], glow: [20, 106, 134], games: ROOM14 },
  { name: 'Candy Cloud', colour: '#ff9ce6', wall: [64, 24, 58], glow: [158, 66, 136], games: ROOM15 },
];
export const GAMES = ROOMS.flatMap((r) => r.games);
