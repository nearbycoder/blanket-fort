// Room 9: The Midnight Carnival — six glowing fairground arcade machines:
// Ring Toss, Tin Duck Gallery, Popcorn Catch, Bumper Bugs, Roll-a-Ball, and Juggle Jam.
import { keys, rnd, pick, clamp } from '/shared/fort.js';
import { sfx, sound } from './hush.js';
import { svg, draw, dot, oval, box, line, words, sky, eyes, smile, hearts, shout } from './bits.js';

// Shared carnival awning & warm fairy bulbs helper
function awning(c, W, t, y = 0) {
  const n = 10, sw = W / n;
  for (let i = 0; i < n; i++) {
    c.fillStyle = i % 2 ? '#fff4dc' : '#e03652';
    c.beginPath(); c.moveTo(i * sw, y); c.lineTo((i + 1) * sw, y); c.lineTo((i + 1) * sw, y + 32); c.arc((i + .5) * sw, y + 32, sw / 2, 0, Math.PI); c.closePath(); c.fill();
  }
  for (let i = 0; i <= n; i++) {
    const lit = Math.sin(t * 5 + i * .9) > -.2;
    dot(c, i * sw, y + 32, lit ? 7 : 4, lit ? '#ffe68055' : '#0000');
    dot(c, i * sw, y + 32, 4.2, lit ? '#fff2a0' : '#a88240');
  }
}

// ---------- 7. Ring Toss (rings)
const RCOL = ['#ff5f9e', '#5fe0ff', '#ffe04a', '#7af08a', '#c48bff'];
export const rings = {
  id: 'rings', look: .55, tip: 'Lead moving bottles a little — golden stars give bonus rings!',
  name: 'Ring Toss', colour: '#ff5f9e', back: '#1a1038', blurb: 'Toss glowing hoops on pegs',
  pad: [['left', 'right'], ['up', 'jump']],
  how: 'Aim your glowing carnival hoop and toss it onto moving bottles and spinning stars! Touch and drag to aim then let go to toss, or use arrow keys and Space.',
  art: svg('<rect x="30" y="28" width="20" height="44" rx="8" fill="#5fe0ff"/><rect x="35" y="14" width="10" height="16" rx="3" fill="#b4f2ff"/><ellipse cx="40" cy="36" rx="28" ry="11" fill="none" stroke="#ff5f9e" stroke-width="7"/><ellipse cx="40" cy="36" rx="28" ry="11" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="6 6"/><path d="M62 12l2.5 5 5.5.8-4 3.8 1 5.4-5-2.7-5 2.7 1-5.4-4-3.8 5.5-.8z" fill="#ffe04a"/>'),
  make({ W, H, fx, on, over }) {
    let round = 0, n = 0, left = 12, streak = 0, targets = [], tossed = [], starPeg = null;
    let aimX = W / 2, aimY = 300, dragging = false, botWait = 0, wind = 0, clearT = 0;
    const ROWS = [210, 315, 420];
    function build() {
      round++; targets = []; clearT = 0;
      wind = round > 1 ? rnd(-32, 32) * Math.min(1.6, round * .35) : 0;
      ROWS.forEach((y, r) => {
        const count = r === 0 ? 3 : r === 1 ? 4 : 4;
        const speed = (r === 2 ? 0 : (r === 0 ? 74 : 52) + round * 12) * (r % 2 ? -1 : 1);
        for (let i = 0; i < count; i++) {
          const gap = (W - 120) / count;
          const gold = r === 0 && i === 1 || (round > 1 && r === 1 && i === 0);
          targets.push({ x: 75 + i * gap + gap / 2, y, vx: speed, gold, col: gold ? '#ffd43b' : RCOL[(i + r * 2) % RCOL.length], ringed: 0, wob: 0 });
        }
      });
      starPeg = { x: W / 2, y: 138, vx: (88 + round * 16) * pick([-1, 1]), got: false };
      on.note(`Rings: ${left}`);
    }
    function toss(tx, ty) {
      if (left <= 0 || clearT > 0 || this.dead) return;
      left--; on.note(`Rings: ${left}`);
      const dur = .58 + (480 - ty) * .00045;
      tossed.push({
        sx: W / 2, sy: H - 56, tx: clamp(tx, 34, W - 34), ty: clamp(ty, 115, 460),
        t: 0, dur, col: RCOL[(left + round) % RCOL.length], done: false, hit: null, bounce: 0,
      });
      sfx('whoosh', { vol: .45, rate: 1.25 });
    }
    build();
    return {
      get state() { return { round, left, n, streak }; },
      down(x, y) { dragging = true; aimX = clamp(x, 38, W - 38); aimY = clamp(y, 115, 455); },
      move(x, y) { if (dragging) { aimX = clamp(x, 38, W - 38); aimY = clamp(y, 115, 455); } },
      up(x, y) { if (dragging) { dragging = false; aimX = clamp(x, 38, W - 38); aimY = clamp(y, 115, 455); toss.call(this, aimX, aimY); } },
      hover(x, y) { if (!dragging) { aimX = clamp(x, 38, W - 38); aimY = clamp(y, 115, 455); } },
      press(k) { if (k === 'jump' || k === 'go') toss.call(this, aimX, aimY); },
      auto(t) {
        if (left <= 0 || clearT > 0 || tossed.some((r) => !r.done)) return;
        const cand = (!starPeg.got ? [starPeg] : []).concat(targets.filter((b) => !b.ringed));
        const pickT = cand[0]; if (!pickT) return;
        const dur = .58 + (480 - pickT.y) * .00045;
        let px = pickT.x + (pickT.vx ?? 0) * dur - wind * dur * .5;
        px = clamp(px, 50, W - 50);
        aimX += (px - aimX) * .16; aimY += (pickT.y - aimY) * .16;
        if (Math.hypot(aimX - px, aimY - pickT.y) < 16 && t > botWait) { toss.call(this, aimX, aimY); botWait = t + .45; }
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        if (dt) {
          if (keys.has('left')) aimX -= 320 * dt;
          if (keys.has('right')) aimX += 320 * dt;
          if (keys.has('up')) aimY -= 260 * dt;
          if (keys.has('down')) aimY += 260 * dt;
          aimX = clamp(aimX, 38, W - 38); aimY = clamp(aimY, 115, 455);
          for (const b of targets) {
            b.wob = Math.max(0, b.wob - dt * 4);
            if (!b.vx) continue;
            b.x += b.vx * dt;
            if (b.x < 52) { b.x = 52; b.vx = Math.abs(b.vx); }
            if (b.x > W - 52) { b.x = W - 52; b.vx = -Math.abs(b.vx); }
          }
          if (starPeg && !starPeg.got) {
            starPeg.x += starPeg.vx * dt;
            if (starPeg.x < 56) { starPeg.x = 56; starPeg.vx = Math.abs(starPeg.vx); }
            if (starPeg.x > W - 56) { starPeg.x = W - 56; starPeg.vx = -Math.abs(starPeg.vx); }
          }
          for (const r of tossed) {
            if (r.done) { r.fade = (r.fade ?? 1) - dt * .9; continue; }
            r.t += dt;
            if (r.t >= r.dur) {
              r.done = true;
              const lx = r.tx + wind * r.dur * .5, ly = r.ty;
              if (starPeg && !starPeg.got && Math.hypot(lx - starPeg.x, ly - starPeg.y) < 30) {
                starPeg.got = true; streak++; left += 2; on.note(`Rings: ${left}`);
                const pts = 75 + streak * 10; n += pts; on.score(n, true);
                sfx('star', { vol: .75 }); fx.burst(starPeg.x, starPeg.y, { n: 28, colours: ['#ffe04a', '#fff', r.col], shapes: ['star'] });
                shout(fx, W, starPeg.x, starPeg.y - 24, `STAR PEG! +${pts} & +2 Rings!`, '#ffe04a', 14);
                r.hit = starPeg;
              } else {
                const hit = targets.find((b) => Math.hypot(lx - b.x, ly - (b.y - 12)) < 26);
                if (hit) {
                  hit.ringed++; hit.wob = 1; streak++; r.hit = hit;
                  const pts = (hit.gold ? 40 : 15) * (hit.ringed > 1 ? 2 : 1) + Math.min(30, streak * 5);
                  if (hit.gold && hit.ringed === 1) { left++; on.note(`Rings: ${left}`); }
                  n += pts; on.score(n, true);
                  sfx(hit.gold ? 'coin' : 'chime', { rate: 1 + Math.min(streak, 10) * .05 });
                  fx.burst(hit.x, hit.y - 16, { n: 18, colours: [r.col, '#ffe04a', '#fff'], shapes: ['star', 'ring'], speed: 180 });
                  shout(fx, W, hit.x, hit.y - 44, hit.gold ? `Golden! +${pts}` : streak > 2 ? `Ringer ×${streak}! +${pts}` : `Ringer! +${pts}`, '#ffe04a', 13);
                } else {
                  streak = 0; r.bounce = 1; r.lx = lx; r.ly = ly;
                  sfx('knock', { vol: .45, rate: 1.2 });
                }
              }
            }
          }
          tossed = tossed.filter((r) => !r.done || (r.fade ?? 1) > 0);
          if (clearT > 0) {
            clearT -= dt;
            if (clearT <= 0) build();
          } else if (targets.every((b) => b.ringed > 0)) {
            clearT = 1.4; left += 5; n += 100; on.score(n, true);
            sfx('level-up'); sound.good();
            fx.burst(W / 2, 260, { n: 60, colours: RCOL, speed: 340 });
            shout(fx, W, W / 2, 240, `BOOTH CLEARED! +100 & +5 Rings`, '#ffe04a', 17);
          } else if (left <= 0 && !tossed.some((r) => !r.done)) {
            over(n, n >= 300 ? 'Step right up — you won the giant plush bear!' : 'Great tossing! Try leading the moving bottles.');
          }
        }
        // Midnight Carnival booth backdrop
        sky(c, W, H, '#1b0f42', '#341964', '#220e3d');
        for (let i = 0; i < 26; i++) dot(c, (i * 73) % W, (i * 41) % 210 + 44, 1.4, `rgba(255,244,190,${.4 + .4 * Math.sin(t * 2 + i)})`);
        // Tiered wooden shelves
        for (const y of ROWS) {
          box(c, 22, y + 18, W - 44, 18, 6, '#7a3f28');
          box(c, 22, y + 15, W - 44, 8, 4, '#b8683a');
        }
        // Spinning Star Peg at top
        if (starPeg && !starPeg.got) {
          box(c, starPeg.x - 4, starPeg.y, 8, 22, 3, '#c9884a');
          dot(c, starPeg.x, starPeg.y, 20 + Math.sin(t * 6) * 2, '#ffe04a38');
          draw(c, 'star', starPeg.x, starPeg.y, 17, '#ffe04a', t * 2.4);
          draw(c, 'star', starPeg.x, starPeg.y, 9, '#fff', -t * 2.4);
        }
        // Bottles on shelves
        for (const b of targets) {
          c.save(); c.translate(b.x, b.y); c.rotate(Math.sin(t * 40) * b.wob * .2);
          oval(c, 0, 18, 16, 5, '#00000045');
          box(c, -13, -12, 26, 30, 8, b.col);
          box(c, -7, -28, 14, 18, 4, b.col);
          box(c, -9, -31, 18, 5, 2.5, '#fff4dc');
          box(c, -9, -6, 6, 18, 3, '#ffffff55');
          if (b.gold) draw(c, 'star', 0, 3, 7, '#fff', t * 2);
          // Rings already sitting around bottle neck
          for (let i = 0; i < Math.min(3, b.ringed); i++) {
            c.strokeStyle = RCOL[(i + 2) % RCOL.length]; c.lineWidth = 4.5;
            c.beginPath(); c.ellipse(0, 6 - i * 6, 17, 6, 0, 0, 7); c.stroke();
          }
          c.restore();
        }
        // Wooden counter foreground
        box(c, 0, H - 108, W, 108, 0, '#5a2638');
        box(c, 0, H - 112, W, 14, 4, '#c77c48');
        // Aim reticle & dotted throw arc
        if (left > 0 && clearT <= 0) {
          c.strokeStyle = '#ffe04a99'; c.lineWidth = 2.5; c.setLineDash([6, 6]);
          c.beginPath(); c.moveTo(W / 2, H - 56); c.quadraticCurveTo((W / 2 + aimX) / 2, Math.min(aimY, H - 180) - 90, aimX, aimY); c.stroke();
          c.setLineDash([]);
          c.strokeStyle = '#5fe0ff'; c.lineWidth = 3;
          c.beginPath(); c.ellipse(aimX, aimY, 22, 9, 0, 0, 7); c.stroke();
          // Ready ring in hand at bottom
          const rc = RCOL[(left + round) % RCOL.length];
          c.strokeStyle = rc; c.lineWidth = 8; c.beginPath(); c.ellipse(W / 2, H - 56, 34, 13, 0, 0, 7); c.stroke();
          c.strokeStyle = '#ffffffaa'; c.lineWidth = 2.5; c.beginPath(); c.ellipse(W / 2, H - 58, 34, 13, 0, 0, 7); c.stroke();
        }
        // Remaining ring stack icon
        for (let i = 0; i < Math.min(8, left); i++) {
          c.strokeStyle = RCOL[i % RCOL.length]; c.lineWidth = 4;
          c.beginPath(); c.ellipse(62, H - 24 - i * 7, 18, 6, 0, 0, 7); c.stroke();
        }
        words(c, `${left} left`, 62, H - 86, 15, '#ffe04a');
        if (Math.abs(wind) > 4) words(c, wind > 0 ? 'Breeze ▶' : '◀ Breeze', W - 78, H - 56, 15, '#9be8ff');
        // Flying rings in 3D parabolic arc
        for (const r of tossed) {
          if (!r.done) {
            const u = r.t / r.dur, z = Math.sin(u * Math.PI) * 145;
            const x = r.sx + (r.tx - r.sx) * u + wind * r.t * .5 * u;
            const y = r.sy + (r.ty - r.sy) * u;
            const sc = 1.15 - u * .42;
            oval(c, x, y, 28 * sc, 9 * sc, '#00000040');
            c.save(); c.translate(x, y - z); c.rotate(Math.sin(u * 9) * .22);
            c.strokeStyle = r.col; c.lineWidth = 7 * sc;
            c.beginPath(); c.ellipse(0, 0, 30 * sc, 11 * sc, 0, 0, 7); c.stroke();
            c.strokeStyle = '#ffffffaa'; c.lineWidth = 2 * sc;
            c.beginPath(); c.ellipse(0, -1, 30 * sc, 11 * sc, 0, 0, 7); c.stroke();
            c.restore();
          } else if (r.bounce) {
            c.save(); c.globalAlpha = clamp(r.fade ?? 1, 0, 1);
            c.strokeStyle = r.col; c.lineWidth = 5;
            c.beginPath(); c.ellipse(r.lx + (1 - (r.fade ?? 1)) * 24, r.ly + (1 - (r.fade ?? 1)) * 18, 20, 7, .4, 0, 7); c.stroke();
            c.restore();
          }
        }
        awning(c, W, t);
      },
    };
  },
};

// ---------- 8. Tin Duck Gallery (duckshoot)
export const duckshoot = {
  id: 'duckshoot', look: .55, tip: 'Golden Swans add +5 seconds — watch out for grumpy crabs!',
  name: 'Tin Duck Gallery', colour: '#ffe04a', back: '#142048', blurb: 'Squirt gliding tin ducks!',
  pad: null,
  how: 'Squirt the gliding wooden ducks, bobbing geese, and bonus golden swans with your carnival water pistol! Don\'t squirt the grumpy red crabs. Tap targets directly, or aim with arrows and Space.',
  art: svg('<path d="M0 58q20-10 40 0t40 0v22H0z" fill="#3aa6e8"/><path d="M16 46q14 6 22-8a11 11 0 1 1 18 5q4 16-14 17-18 1-26-14z" fill="#ffe04a"/><path d="M56 32l10 3-10 4z" fill="#ff7a3b"/><circle cx="48" cy="32" r="2.6" fill="#1d2350"/><circle cx="38" cy="48" r="7" fill="#fff" stroke="#e03652" stroke-width="3"/><circle cx="38" cy="48" r="2.5" fill="#e03652"/><circle cx="66" cy="18" r="6" fill="#7af0ff" opacity=".85"/>'),
  make({ W, H, fx, on, over }) {
    const ROWS = [205, 330, 455];
    let left = 55, n = 0, combo = 0, hits = 0, targets = [], streams = [], aimX = W / 2, aimY = 320, spawnT = [0, .3, .6], cool = 0, pistolKick = 0;
    const spawnRow = (r) => {
      const dir = r % 2 ? -1 : 1;
      const roll = Math.random();
      const k = roll < .12 ? 'swan' : roll < .28 ? 'crab' : roll < .56 ? 'goose' : 'duck';
      const v = (k === 'swan' ? 168 : k === 'goose' ? 112 : 94) + r * 14;
      targets.push({
        k, r, x: dir > 0 ? -44 : W + 44, y: ROWS[r], dir, v,
        ph: rnd(0, 6.28), down: 0, flip: 0,
      });
      spawnT[r] = rnd(1.05, 1.85);
    };
    function squirt(tx, ty) {
      if (cool > 0 || this.dead) return;
      cool = .16; pistolKick = 1; aimX = tx; aimY = ty;
      streams.push({ x0: W / 2, y0: H - 46, x1: tx, y1: ty, l: .22 });
      sfx('shoot-bubble', { vol: .4, rate: 1.3 });
      fx.burst(tx, ty, { n: 10, colours: ['#7af0ff', '#fff'], shapes: ['dot', 'ring'], speed: 150 });
      // Find topmost live target hit
      const hit = targets.filter((g) => !g.down && Math.hypot(tx - g.x, ty - g.nowY) < (g.k === 'swan' ? 38 : 34)).sort((a, b) => b.r - a.r)[0];
      if (!hit) { combo = 0; return; }
      hit.down = .01;
      if (hit.k === 'crab') {
        combo = 0; n = Math.max(0, n - 15); on.score(n); fx.shake(8); sound.bad(); sfx('bump');
        shout(fx, W, hit.x, hit.nowY - 30, 'Snappy Crab! -15', '#ff7a98', 15);
      } else {
        combo++; hits++;
        const base = hit.k === 'swan' ? 50 : hit.k === 'goose' ? 20 : 10;
        const mult = combo >= 12 ? 3 : combo >= 5 ? 2 : 1;
        const pts = base * mult; n += pts; on.score(n, true);
        if (hit.k === 'swan') { left = Math.min(60, left + 5); sfx('coin', { rate: 1.2 }); shout(fx, W, hit.x, hit.nowY - 34, `Golden Swan! +${pts} & +5s!`, '#ffe04a', 15); }
        else { sfx(hit.k === 'goose' ? 'knock' : 'duck', { vol: .55, rate: 1.05 + Math.min(combo, 12) * .03 }); shout(fx, W, hit.x, hit.nowY - 26, mult > 1 ? `×${mult}! +${pts}` : `+${pts}`, '#fff', 13); }
        fx.burst(hit.x, hit.nowY, { n: hit.k === 'swan' ? 28 : 14, colours: hit.k === 'swan' ? ['#ffe04a', '#fff'] : ['#7af0ff', '#ffe04a', '#fff'], shapes: ['star', 'dot'] });
      }
    }
    // Seed initial gallery targets
    for (let r = 0; r < 3; r++) {
      for (let i = 0; i < 3; i++) targets.push({ k: i === 1 && r === 0 ? 'goose' : 'duck', r, x: 90 + i * 150, y: ROWS[r], nowY: ROWS[r], dir: r % 2 ? -1 : 1, v: 94 + r * 14, ph: i * 2, down: 0, flip: 0 });
    }
    return {
      get state() { return { left: Math.ceil(left), n, combo, hits }; },
      down(x, y) { squirt.call(this, x, y); },
      move(x, y) { aimX = x; aimY = y; },
      hover(x, y) { aimX = x; aimY = y; },
      press(k) { if (k === 'jump' || k === 'go') squirt.call(this, aimX, aimY); },
      auto() {
        const best = targets.filter((g) => !g.down && g.k !== 'crab' && g.x > 46 && g.x < W - 46).sort((a, b) => (b.k === 'swan' ? 99 : b.k === 'goose' ? 20 : 10) - (a.k === 'swan' ? 99 : a.k === 'goose' ? 20 : 10))[0];
        if (!best) return;
        aimX += (best.x - aimX) * .22; aimY += ((best.nowY ?? best.y) - aimY) * .22;
        if (Math.hypot(aimX - best.x, aimY - (best.nowY ?? best.y)) < 18) squirt.call(this, aimX, aimY);
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        cool = Math.max(0, cool - dt); pistolKick *= .82;
        if (dt) {
          left -= dt; on.note(`${Math.max(0, Math.ceil(left))}s${combo >= 5 ? ` · ×${combo >= 12 ? 3 : 2}` : ''}`);
          if (left <= 0) { over(n, hits >= 25 ? `Sharp squirt! ${hits} tin targets splashed!` : 'Time\'s up! The tin ducks take a bow.'); return; }
          if (keys.has('left')) aimX -= 360 * dt;
          if (keys.has('right')) aimX += 360 * dt;
          if (keys.has('up')) aimY -= 320 * dt;
          if (keys.has('down')) aimY += 320 * dt;
          aimX = clamp(aimX, 24, W - 24); aimY = clamp(aimY, 110, H - 100);
          for (let r = 0; r < 3; r++) { spawnT[r] -= dt; if (spawnT[r] <= 0) spawnRow(r); }
          for (const g of targets) {
            g.x += g.dir * g.v * dt;
            if (g.down) g.down = Math.min(1, g.down + dt * 5);
            const bob = g.k === 'goose' ? Math.sin(t * 4.2 + g.ph) * 24 : g.k === 'crab' ? Math.sin(t * 5 + g.ph) * 10 : Math.sin(t * 2.8 + g.ph) * 6;
            g.nowY = g.y - 16 + bob;
          }
          targets = targets.filter((g) => g.x > -70 && g.x < W + 70);
          streams = streams.filter((s) => (s.l -= dt) > 0);
        }
        // Midnight gallery interior
        sky(c, W, H, '#181442', '#262564', '#162854');
        // Carnival curtain edges
        for (const s of [0, 1]) {
          c.fillStyle = '#9c1f3c';
          c.beginPath(); c.moveTo(s ? W : 0, 0); c.lineTo(s ? W - 36 : 36, 0); c.quadraticCurveTo(s ? W - 18 : 18, H / 2, s ? W - 44 : 44, H); c.lineTo(s ? W : 0, H); c.closePath(); c.fill();
        }
        // 3 wave tracks + targets
        ROWS.forEach((ry, r) => {
          // Track slot bar
          box(c, 22, ry + 8, W - 44, 16, 4, '#0c1638');
          for (const g of targets) {
            if (g.r !== r) continue;
            c.save(); c.translate(g.x, g.nowY ?? ry - 16);
            c.scale(g.dir, Math.max(.08, 1 - g.down));
            // Metal stick
            box(c, -3, 10, 6, 36, 2, '#9aa8c4');
            if (g.k === 'crab') {
              oval(c, 0, 0, 22, 15, '#e63a52');
              for (const s of [-1, 1]) { dot(c, s * 22, -12, 8, '#e63a52'); dot(c, s * 8, -14, 5, '#fff'); dot(c, s * 8, -14, 2.5, '#1d2350'); }
              words(c, '✕', 0, 2, 14, '#fff');
            } else {
              const col = g.k === 'swan' ? '#ffd43b' : g.k === 'goose' ? '#fff4e0' : '#ffcf48';
              oval(c, -2, 2, 22, 14, col);
              dot(c, 16, -12, g.k === 'swan' ? 11 : 10, col);
              if (g.k === 'swan') { box(c, 10, -10, 8, 14, 4, col); draw(c, 'star', -4, -18, 7, '#fff', t * 4); }
              c.fillStyle = '#ff7a3b'; c.beginPath(); c.moveTo(24, -14); c.lineTo(35, -10); c.lineTo(24, -7); c.fill();
              dot(c, 19, -14, 2.4, '#1d2350');
              if (g.k === 'goose') { c.fillStyle = '#e03652'; c.beginPath(); c.moveTo(10, -2); c.lineTo(20, -6); c.lineTo(20, 2); c.closePath(); c.fill(); }
              // Bullseye badge on wing
              dot(c, -3, 2, 9, '#fff'); dot(c, -3, 2, 5.5, '#e03652'); dot(c, -3, 2, 2.5, '#fff');
            }
            c.restore();
          }
          // Painted wooden waves in front of track
          c.fillStyle = r === 0 ? '#2b78c4' : r === 1 ? '#328fd6' : '#3ca8e8';
          c.beginPath(); c.moveTo(0, ry + 56);
          const phase = t * (r % 2 ? -42 : 42);
          for (let x = 0; x <= W + 24; x += 24) c.lineTo(x, ry + 12 + Math.sin((x + phase) * .09) * 8);
          c.lineTo(W, ry + 56); c.closePath(); c.fill();
        });
        // Water squirt arcs
        for (const s of streams) {
          c.save(); c.globalAlpha = clamp(s.l / .22, 0, 1);
          c.strokeStyle = '#8ef4ff'; c.lineWidth = 7; c.lineCap = 'round';
          c.beginPath(); c.moveTo(s.x0, s.y0); c.quadraticCurveTo((s.x0 + s.x1) / 2, Math.min(s.y0, s.y1) - 50, s.x1, s.y1); c.stroke();
          c.strokeStyle = '#fff'; c.lineWidth = 2.5; c.stroke();
          c.restore();
        }
        // Brass crosshair
        c.strokeStyle = '#ffe04a'; c.lineWidth = 2.5;
        c.beginPath(); c.arc(aimX, aimY, 17, 0, 7); c.stroke();
        line(c, [[aimX - 24, aimY], [aimX - 10, aimY]], '#ffe04a', 2.5);
        line(c, [[aimX + 10, aimY], [aimX + 24, aimY]], '#ffe04a', 2.5);
        line(c, [[aimX, aimY - 24], [aimX, aimY - 10]], '#ffe04a', 2.5);
        line(c, [[aimX, aimY + 10], [aimX, aimY + 24]], '#ffe04a', 2.5);
        // Carnival counter & squirting water pistol
        box(c, 0, H - 72, W, 72, 0, '#6a283c'); box(c, 0, H - 76, W, 12, 4, '#d98a4a');
        const ang = Math.atan2(aimY - (H - 36), aimX - W / 2);
        c.save(); c.translate(W / 2, H - 28 + pistolKick * 8); c.rotate(ang + Math.PI / 2);
        box(c, -10, -42, 20, 44, 8, '#3cc8ff'); box(c, -6, -50, 12, 14, 4, '#ffe04a');
        dot(c, 0, -24, 9, '#ff5f9e');
        c.restore();
        awning(c, W, t);
      },
    };
  },
};

// ---------- 9. Popcorn Catch (popcorn)
export const popcorn = {
  id: 'popcorn', look: .55, tip: 'Rainbow kernels super-size your bucket for 5 seconds!',
  name: 'Popcorn Catch', colour: '#ffd43b', back: '#2c1242', blurb: 'Catch hot carnival corn!',
  pad: [['left'], ['right']],
  how: 'Slide your striped popcorn bucket to catch hot buttered popcorn popping out of the giant kettle — and dodge smoky burnt kernels! Slide/drag or use Left and Right arrows.',
  art: svg('<path d="M18 36h44l-6 36H24z" fill="#fff"/><path d="M26 36h8l-2 36h-6zM46 36h8l-4 36h-6z" fill="#e03652"/><circle cx="28" cy="30" r="10" fill="#fff2a0"/><circle cx="40" cy="24" r="11" fill="#ffd43b"/><circle cx="52" cy="30" r="10" fill="#fff2a0"/><circle cx="36" cy="34" r="9" fill="#ffe680"/><circle cx="46" cy="34" r="9" fill="#ffd43b"/><circle cx="35" cy="52" r="2.5" fill="#1d2350"/><circle cx="45" cy="52" r="2.5" fill="#1d2350"/><path d="M36 58q4 4 8 0" stroke="#1d2350" stroke-width="2.5" fill="none" stroke-linecap="round"/>'),
  make({ W, H, fx, on, over }) {
    const KY = 128, BY = H - 72;
    let bx = W / 2, aim = null, bw = 96, frenzy = 0, lives = 3, n = 0, caught = 0, combo = 0, fill = 0;
    let items = [], nextPop = .5, rattle = 0, level = 1, squelch = 0, kettleX = W / 2, safe = 0;
    const popOne = () => {
      const roll = Math.random();
      const k = roll < Math.min(.32, .18 + level * .02) ? 'burnt' : roll < .38 ? 'rainbow' : roll < .54 ? 'caramel' : 'butter';
      const vx = rnd(-175, 175), vy = rnd(-340, -210);
      items.push({ x: kettleX + rnd(-18, 18), y: KY + 8, vx, vy, k, a: rnd(0, 6), s: rnd(-5, 5), r: k === 'burnt' ? 14 : 16 });
      rattle = 1;
      sfx('pop', { vol: .32, rate: rnd(.85, 1.35) });
    };
    on.note(hearts(lives));
    return {
      get state() { return { n, lives, caught, combo, level }; },
      down(x) { aim = x; }, move(x) { aim = x; }, hover(x) { aim = x; }, up() { aim = null; },
      press(k) { if (k === 'left' || k === 'right') aim = null; },
      auto() {
        const threat = items.filter((q) => q.k === 'burnt' && q.vy > 0 && q.y > 260 && q.y < BY + 20);
        const good = items.filter((q) => q.k !== 'burnt' && q.vy > 0 && q.y > 160).sort((a, b) => b.y - a.y);
        let tx = good[0] ? good[0].x + good[0].vx * clamp((BY - good[0].y) / Math.max(120, good[0].vy), 0, .5) : W / 2;
        for (const b of threat) {
          const px = b.x + b.vx * clamp((BY - b.y) / Math.max(120, b.vy), 0, .4);
          if (Math.abs(px - tx) < bw * .65) tx = px < W / 2 ? px + bw * .95 : px - bw * .95;
        }
        aim = clamp(tx, 54, W - 54);
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        rattle = Math.max(0, rattle - dt * 5); squelch *= .86; frenzy = Math.max(0, frenzy - dt); safe = Math.max(0, safe - dt);
        bw += ((frenzy > 0 ? 148 : 96) - bw) * Math.min(1, dt * 8 || 1);
        if (dt) {
          const dir = (keys.has('right') ? 1 : 0) - (keys.has('left') ? 1 : 0);
          if (dir) { aim = null; bx += dir * 470 * dt; }
          else if (aim !== null) bx += clamp((aim - bx) * 14, -680, 680) * dt;
          bx = clamp(bx, bw / 2 + 8, W - bw / 2 - 8);
          kettleX = W / 2 + Math.sin(t * (.7 + level * .08)) * 78;
          nextPop -= dt;
          if (nextPop <= 0) {
            const volley = frenzy > 0 ? 2 : (level >= 3 && Math.random() < .35 ? 2 : 1);
            for (let i = 0; i < volley; i++) popOne();
            nextPop = frenzy > 0 ? .24 : Math.max(.34, .82 - level * .055) * rnd(.75, 1.2);
          }
          for (const q of [...items]) {
            q.vy += 520 * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.a += q.s * dt;
            if (q.x < 18) { q.x = 18; q.vx = Math.abs(q.vx) * .8; }
            if (q.x > W - 18) { q.x = W - 18; q.vx = -Math.abs(q.vx) * .8; }
            if (q.vy > 0 && q.y > BY - 24 && q.y < BY + 18 && Math.abs(q.x - bx) < bw / 2 + 8) {
              items.splice(items.indexOf(q), 1); squelch = 1;
              if (q.k === 'burnt') {
                if (safe <= 0) {
                  lives--; combo = 0; safe = 1.1; on.note(hearts(lives));
                  fx.shake(9); sfx('bump'); fx.burst(q.x, BY - 16, { n: 20, colours: ['#443a50', '#ff5d78', '#ffe27a'] });
                  shout(fx, W, bx, BY - 54, 'Yuck! Burnt kernel!', '#ff8fa8', 15);
                  if (lives < 1) { over(n, caught ? `You caught ${caught} buckets of warm buttery corn!` : 'Too many smoky kernels!'); return; }
                  sound.bad();
                }
              } else {
                caught++; combo++; fill++;
                const pts = (q.k === 'caramel' ? 30 : q.k === 'rainbow' ? 25 : 10) + Math.min(20, combo * 2);
                n += pts; on.score(n, q.k !== 'butter');
                if (q.k === 'rainbow') { frenzy = 5.5; sfx('power-up'); shout(fx, W, bx, BY - 56, 'BUTTER FRENZY!', '#ffe04a', 17); }
                else sfx(q.k === 'caramel' ? 'coin' : 'eat', { vol: .45, rate: 1 + Math.min(combo, 12) * .03 });
                fx.burst(q.x, BY - 18, { n: q.k === 'butter' ? 7 : 16, colours: q.k === 'rainbow' ? ['#ff5f9e', '#5fe0ff', '#ffe04a'] : ['#fff2a0', '#ffd43b', '#fff'], shapes: ['star', 'dot'], speed: 150 });
                if (fill >= 20) {
                  fill = 0; level++; n += 50; on.score(n, true); sfx('level-up');
                  shout(fx, W, W / 2, 260, `BUCKET FULL! +50`, '#ffe04a', 19);
                }
              }
            } else if (q.y > H + 26) {
              items.splice(items.indexOf(q), 1);
              if (q.k !== 'burnt') combo = 0;
            }
          }
        }
        // Midnight Carnival popcorn booth
        sky(c, W, H, '#321454', '#1b0c34');
        // Warm glow behind kettle
        dot(c, kettleX, KY, 110, '#ffb84a22');
        // Suspended brass popcorn kettle
        c.save(); c.translate(kettleX + Math.sin(t * 60) * rattle * 4, KY);
        box(c, -5, -130, 10, 110, 4, '#c9884a');
        oval(c, 0, 4, 48, 28, '#c93048');
        box(c, -52, -14, 104, 18, 8, '#ffd43b');
        oval(c, 0, -14, 44, 10, '#fff2a0');
        dot(c, -20, 6, 6, '#ffe04a'); dot(c, 20, 6, 6, '#ffe04a');
        c.restore();
        // Falling kernels
        for (const q of items) {
          c.save(); c.translate(q.x, q.y); c.rotate(q.a);
          if (q.k === 'burnt') {
            dot(c, 0, 0, 14, '#2b2438'); dot(c, -7, -6, 7, '#3f3552'); dot(c, 7, -5, 7, '#3f3552');
            dot(c, -4, -1, 2.2, '#ff5d78'); dot(c, 4, -1, 2.2, '#ff5d78');
          } else {
            const c1 = q.k === 'caramel' ? '#ff9c38' : q.k === 'rainbow' ? `hsl(${(t * 240 + q.x) % 360} 90% 68%)` : '#fff4b8';
            const c2 = q.k === 'caramel' ? '#ffd468' : q.k === 'rainbow' ? '#fff' : '#ffd43b';
            dot(c, -7, -4, 8, c1); dot(c, 7, -4, 8, c1); dot(c, 0, -9, 8.5, c1); dot(c, 0, 4, 9, c2);
          }
          c.restore();
        }
        // Carnival counter
        box(c, 0, H - 30, W, 30, 0, '#6a2642'); box(c, 0, H - 34, W, 8, 2, '#d48a4a');
        // Striped Popcorn Bucket
        if (safe <= 0 || Math.sin(t * 28) > -.2) {
          c.save(); c.translate(bx, BY); c.scale(1 + squelch * .12, 1 - squelch * .1);
          // Heap of caught popcorn peeking over rim
          const heap = Math.min(8, Math.floor(fill / 2.5));
          for (let i = 0; i < heap; i++) {
            const px = (i - (heap - 1) / 2) * (bw / 10);
            dot(c, px, -26 - (i % 2) * 5, 11, i % 2 ? '#fff4b8' : '#ffd43b');
          }
          const hw = bw / 2, bot = hw * .78;
          c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-hw, -22); c.lineTo(hw, -22); c.lineTo(bot, 38); c.lineTo(-bot, 38); c.closePath(); c.fill();
          c.save(); c.clip();
          c.fillStyle = frenzy > 0 ? '#ffd43b' : '#e03652';
          for (let i = -3; i <= 3; i += 2) c.fillRect(i * (bw / 6) - bw / 12, -26, bw / 6, 70);
          c.restore();
          box(c, -hw - 4, -26, bw + 8, 10, 5, '#ffe04a');
          eyes(c, 0, 6, 11, 5, 0, -.5, t); smile(c, 0, 15, 6.5, '#1d2350', 2.4);
          c.restore();
        }
        if (frenzy > 0) {
          box(c, W / 2 - 70, 56, 140, 10, 5, '#00000055');
          box(c, W / 2 - 68, 58, 136 * (frenzy / 5.5), 6, 3, '#ffe04a');
        }
        awning(c, W, t);
      },
    };
  },
};

// ---------- 10. Bumper Bugs (bumper)
const BUG_COL = ['#ff5f9e', '#ffe04a', '#5fe0ff', '#b874ff'];
export const bumper = {
  id: 'bumper', look: .55, tip: 'Grab glowing Turbo Stars to send rival beetles flying!',
  name: 'Bumper Bugs', colour: '#5fe0ff', back: '#140c34', blurb: 'Ram beetles off the ring!',
  pad: [['left', 'right'], ['up', 'down']],
  how: 'Drive your glowing bumper beetle around the neon carnival ring and bump cheeky rival beetles out! Grab Turbo Stars for super ramming power. Steer with arrows or drag.',
  art: svg('<circle cx="40" cy="40" r="34" fill="#281a5c" stroke="#5fe0ff" stroke-width="5"/><ellipse cx="40" cy="42" rx="22" ry="18" fill="#57d678"/><path d="M40 24v36" stroke="#1d2350" stroke-width="3"/><circle cx="31" cy="37" r="4" fill="#1d2350"/><circle cx="49" cy="37" r="4" fill="#1d2350"/><circle cx="34" cy="24" r="4.5" fill="#fff"/><circle cx="46" cy="24" r="4.5" fill="#fff"/><circle cx="34" cy="23" r="2.2" fill="#1d2350"/><circle cx="46" cy="23" r="2.2" fill="#1d2350"/><path d="M16 40a24 18 0 0 0 48 0" fill="none" stroke="#ffe04a" stroke-width="5" stroke-linecap="round"/>'),
  make({ W, H, fx, on, over }) {
    const CX = W / 2, CY = H / 2 + 12, AR = 204;
    let wave = 0, n = 0, lives = 3, me, foes = [], star = null, aim = null, waveT = 0, dash = 0;
    function resetMe() { me = { x: CX, y: CY, vx: 0, vy: 0, a: -Math.PI / 2, r: 22, turbo: 0, safe: 1.4, out: 0 }; }
    function spawnWave() {
      wave++; foes = [];
      const count = Math.min(6, 2 + wave);
      for (let i = 0; i < count; i++) {
        const ang = (i / count) * 6.283 + rnd(-.2, .2), heavy = wave >= 3 && i === 0;
        foes.push({
          x: CX + Math.cos(ang) * 124, y: CY + Math.sin(ang) * 124, vx: 0, vy: 0, a: ang + Math.PI,
          r: heavy ? 28 : 20, mass: heavy ? 1.8 : 1, spd: (heavy ? 120 : 148) + wave * 10,
          col: heavy ? '#ff9442' : BUG_COL[i % BUG_COL.length], heavy, out: 0, hit: 0,
        });
      }
      star = { x: CX + rnd(-90, 90), y: CY + rnd(-90, 90), t: 0 };
      on.note(`${hearts(lives)} · W${wave}`);
    }
    const bounce = (a, b) => {
      const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
      if (d >= a.r + b.r || d < .01) return;
      const ux = dx / d, uy = dy / d, ov = a.r + b.r - d;
      a.x -= ux * ov * .5; a.y -= uy * ov * .5; b.x += ux * ov * .5; b.y += uy * ov * .5;
      const powerA = (a === me && (me.turbo > 0 || dash > 0) ? 430 : 250);
      const powerB = (b === me && (me.turbo > 0 || dash > 0) ? 430 : 250);
      b.vx += ux * powerA / (b.mass ?? 1); b.vy += uy * powerA / (b.mass ?? 1);
      a.vx -= ux * powerB / (a.mass ?? 1); a.vy -= uy * powerB / (a.mass ?? 1);
      if (a === me || b === me) {
        sfx('bumper', { vol: .65, rate: me.turbo > 0 ? 1.25 : 1 });
        fx.burst((a.x + b.x) / 2, (a.y + b.y) / 2, { n: me.turbo > 0 ? 18 : 10, colours: ['#ffe04a', '#5fe0ff', '#fff'], shapes: ['star'], speed: 220 });
        if (me.turbo > 0) fx.shake(5);
      } else sfx('bump', { vol: .3 });
    };
    resetMe(); spawnWave();
    return {
      get state() { return { wave, lives, n, left: foes.filter((f) => !f.out).length }; },
      down(x, y) { aim = [x, y]; if (me.turbo > 0 && dash <= 0) { dash = .35; sfx('whoosh', { vol: .4 }); } },
      move(x, y) { aim = [x, y]; }, up() { aim = null; },
      press(k) { if (k === 'jump' && dash <= 0) { dash = .28; sfx('whoosh', { vol: .35, rate: 1.3 }); } },
      auto() {
        if (me.out) return;
        const fromC = Math.hypot(me.x - CX, me.y - CY);
        if (fromC > AR - 54) { aim = [CX, CY]; return; }
        if (star && me.turbo <= 0) { aim = [star.x, star.y]; return; }
        const f = foes.filter((q) => !q.out).sort((a, b) => Math.hypot(a.x - me.x, a.y - me.y) - Math.hypot(b.x - me.x, b.y - me.y))[0];
        if (f) aim = [f.x, f.y];
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        if (dt) {
          me.safe = Math.max(0, me.safe - dt); me.turbo = Math.max(0, me.turbo - dt); dash = Math.max(0, dash - dt);
          let ix = (keys.has('right') ? 1 : 0) - (keys.has('left') ? 1 : 0);
          let iy = (keys.has('down') ? 1 : 0) - (keys.has('up') ? 1 : 0);
          if (ix || iy) aim = null;
          else if (aim) { const dx = aim[0] - me.x, dy = aim[1] - me.y, d = Math.hypot(dx, dy); if (d > 10) { ix = dx / d; iy = dy / d; } }
          const len = Math.hypot(ix, iy); if (len > 1) { ix /= len; iy /= len; }
          if (!me.out) {
            const acc = (me.turbo > 0 ? 780 : 580) * (dash > 0 ? 1.45 : 1);
            me.vx += ix * acc * dt; me.vy += iy * acc * dt;
            const drag = Math.pow(.18, dt); me.vx *= drag; me.vy *= drag;
            me.x += me.vx * dt; me.y += me.vy * dt;
            if (Math.hypot(me.vx, me.vy) > 20) me.a = Math.atan2(me.vy, me.vx);
            if (star && Math.hypot(me.x - star.x, me.y - star.y) < me.r + 18) {
              me.turbo = 4.8; star = null; n += 25; on.score(n, true); sfx('power-up');
              fx.burst(me.x, me.y, { n: 22, colours: ['#ffe04a', '#5fe0ff', '#fff'], shapes: ['star'] });
              shout(fx, W, me.x, me.y - 34, 'TURBO RAM!', '#ffe04a', 16);
            }
            if (Math.hypot(me.x - CX, me.y - CY) > AR + 8) {
              if (me.safe > 0) {
                const ang = Math.atan2(me.y - CY, me.x - CX);
                me.x = CX + Math.cos(ang) * (AR - 6); me.y = CY + Math.sin(ang) * (AR - 6);
                me.vx *= -.6; me.vy *= -.6;
              } else {
                me.out = .01; lives--; on.note(`${hearts(lives)} · W${wave}`);
                fx.shake(10); sfx('boing', { rate: .8 });
                shout(fx, W, CX, CY, 'Bumped off the ring!', '#ff8fa8', 16);
              }
            }
          } else {
            me.out += dt * 1.4; me.x += me.vx * dt * .5; me.y += me.vy * dt * .5;
            if (me.out >= 1) {
              if (lives < 1) { over(n, wave > 2 ? `Bumper champion through ${wave - 1} waves!` : 'Bumped right into the fairy lights!'); return; }
              sound.bad(); resetMe();
            }
          }
          for (const f of foes) {
            if (f.out) { f.out += dt * 1.6; f.x += f.vx * dt * .6; f.y += f.vy * dt * .6; continue; }
            const distC = Math.hypot(f.x - CX, f.y - CY);
            // Steer toward center if close to edge, otherwise nudge player
            const tx = distC > AR - 46 ? CX : me.x, ty = distC > AR - 46 ? CY : me.y;
            const dx = tx - f.x, dy = ty - f.y, d = Math.hypot(dx, dy) || 1;
            f.vx += (dx / d) * f.spd * 2.2 * dt; f.vy += (dy / d) * f.spd * 2.2 * dt;
            const drag = Math.pow(.22, dt); f.vx *= drag; f.vy *= drag;
            f.x += f.vx * dt; f.y += f.vy * dt;
            if (Math.hypot(f.vx, f.vy) > 15) f.a = Math.atan2(f.vy, f.vx);
            if (!me.out) bounce(me, f);
            if (Math.hypot(f.x - CX, f.y - CY) > AR + 8) {
              f.out = .01;
              const pts = f.heavy ? 100 : 50; n += pts; on.score(n, true);
              sfx('boing', { rate: 1.25 }); fx.burst(f.x, f.y, { n: 22, colours: [f.col, '#ffe04a', '#fff'], shapes: ['star'] });
              shout(fx, W, clamp(f.x, 70, W - 70), clamp(f.y, 80, H - 80), f.heavy ? `Big Boss Out! +${pts}` : `Ring Out! +${pts}`, '#ffe04a', 14);
            }
          }
          for (let i = 0; i < foes.length; i++) for (let j = i + 1; j < foes.length; j++) if (!foes[i].out && !foes[j].out) bounce(foes[i], foes[j]);
          foes = foes.filter((f) => f.out < 1);
          if (!star && Math.random() < dt * .22) star = { x: CX + rnd(-115, 115), y: CY + rnd(-115, 115), t: 0 };
          if (foes.length === 0) {
            if (!waveT) { waveT = 1.2; n += 50 * wave; on.score(n, true); sfx('level-up'); sound.good(); shout(fx, W, CX, CY - 20, `WAVE ${wave} CLEAR!`, '#ffe04a', 20); }
            else { waveT -= dt; if (waveT <= 0) { waveT = 0; spawnWave(); } }
          }
        }
        // Starlit carnival arena
        sky(c, W, H, '#12082e', '#1f1048', '#12082e');
        for (let i = 0; i < 36; i++) dot(c, (i * 83) % W, (i * 59) % H, 1.4, `rgba(255,244,200,${.35 + .35 * Math.sin(t * 2 + i)})`);
        // Circular bumper arena floor
        dot(c, CX, CY, AR + 16, '#5fe0ff28');
        dot(c, CX, CY, AR, '#241856');
        c.strokeStyle = '#ff5f9e'; c.lineWidth = 7; c.setLineDash([16, 12]); c.beginPath(); c.arc(CX, CY, AR - 6, 0, 7); c.stroke(); c.setLineDash([]);
        c.strokeStyle = '#5fe0ff'; c.lineWidth = 4; c.beginPath(); c.arc(CX, CY, AR, 0, 7); c.stroke();
        c.strokeStyle = '#ffffff18'; c.lineWidth = 2; c.beginPath(); c.arc(CX, CY, AR * .55, 0, 7); c.stroke();
        // Fairy lights ringing the arena
        for (let i = 0; i < 16; i++) {
          const a = i * (6.283 / 16) + t * .2;
          dot(c, CX + Math.cos(a) * (AR + 10), CY + Math.sin(a) * (AR + 10), 4.5, i % 2 ? '#ffe04a' : '#ff5f9e');
        }
        // Turbo Star
        if (star) {
          dot(c, star.x, star.y, 20 + Math.sin(t * 7) * 3, '#ffe04a44');
          draw(c, 'star', star.x, star.y, 15, '#ffe04a', t * 3);
          draw(c, 'star', star.x, star.y, 7, '#fff', -t * 3);
        }
        const drawBug = (b, isMe) => {
          const sc = b.out ? Math.max(.1, 1 - b.out) : 1;
          c.save(); c.translate(b.x, b.y); c.scale(sc, sc); c.rotate(b.a + Math.PI / 2 + b.out * 10);
          if (isMe && me.turbo > 0) { c.globalAlpha = .45 + .2 * Math.sin(t * 20); dot(c, 0, 0, b.r + 12, '#ffe04a'); c.globalAlpha = 1; }
          // Rubber bumper ring
          dot(c, 0, 0, b.r + 4, isMe && me.turbo > 0 ? '#ffe04a' : '#1b1438');
          c.strokeStyle = isMe ? '#ffe04a' : '#ffffff77'; c.lineWidth = 3.5; c.beginPath(); c.arc(0, 0, b.r + 2, 0, 7); c.stroke();
          // Beetle shell
          oval(c, 0, 2, b.r * .86, b.r * .94, isMe ? '#57d678' : b.col);
          line(c, [[0, -b.r * .3], [0, b.r * .9]], '#1d235088', 2.5);
          dot(c, -b.r * .38, b.r * .25, b.r * .18, '#1d235088'); dot(c, b.r * .38, b.r * .25, b.r * .18, '#1d235088');
          // Head & eyes
          oval(c, 0, -b.r * .58, b.r * .56, b.r * .36, '#23284a');
          dot(c, -b.r * .24, -b.r * .62, 4, '#fff'); dot(c, b.r * .24, -b.r * .62, 4, '#fff');
          dot(c, -b.r * .24, -b.r * .68, 2, '#1d2350'); dot(c, b.r * .24, -b.r * .68, 2, '#1d2350');
          if (b.heavy) draw(c, 'star', 0, 4, 8, '#ffe04a', t * 3);
          c.restore();
        };
        for (const f of foes) drawBug(f, false);
        if (me.safe <= 0 || Math.sin(t * 26) > -.2) drawBug(me, true);
        words(c, `WAVE ${wave}`, W / 2, 68, 20, '#ffe04a');
        awning(c, W, t);
      },
    };
  },
};

// ---------- 11. Roll-a-Ball (skee)
export const skee = {
  id: 'skee', look: .55, tip: 'Aim for the glowing 100-point top corners or build a 50-point streak!',
  name: 'Roll-a-Ball', colour: '#ff9442', back: '#24143c', blurb: 'Flick wooden skee-balls!',
  pad: [['left', 'right'], ['jump']],
  how: 'Roll 9 wooden balls up the carnival alley into the glowing 10, 20, 50 and 100-point rings! Drag and flick upward, or move with Left/Right and hold & release Space.',
  art: svg('<path d="M18 76L26 10h28l8 66z" fill="#d99a58"/><circle cx="40" cy="28" r="14" fill="#24143c" stroke="#ffe04a" stroke-width="3"/><circle cx="40" cy="28" r="6" fill="#ff5f9e"/><circle cx="29" cy="15" r="5" fill="#5fe0ff"/><circle cx="51" cy="15" r="5" fill="#5fe0ff"/><circle cx="40" cy="60" r="11" fill="#e8b878" stroke="#8a5a30" stroke-width="3"/><circle cx="37" cy="56" r="3" fill="#fff4dc"/>'),
  make({ W, H, fx, on, over }) {
    const POCKETS = [
      { x: 146, y: 128, r: 22, pts: 100, col: '#5fe0ff' },
      { x: 334, y: 128, r: 22, pts: 100, col: '#5fe0ff' },
      { x: 240, y: 168, r: 24, pts: 50, col: '#ff5f9e' },
      { x: 240, y: 218, r: 28, pts: 30, col: '#ffe04a' },
      { x: 240, y: 274, r: 34, pts: 20, col: '#57d678' },
      { x: 240, y: 334, r: 44, pts: 10, col: '#b874ff' },
    ];
    let left = 9, n = 0, streak = 0, nextBonus = 250, ball = null, bx = W / 2, charging = false, pow = 0, powDir = 1, dragFrom = null, dragCur = null, flash = null, flashT = 0, botPhase = 0;
    const roll = (x, vx, power) => {
      if (ball || left <= 0 || this.dead) return;
      left--; on.note(`Balls: ${left}`);
      const p = clamp(power, .22, 1);
      // Target landing Y maps smoothly across rings (10 -> 100)
      const landY = 342 - p * 236;
      ball = { x, y: H - 64, vx: clamp(vx, -240, 240), vy: -(470 + p * 300), landY, air: false, z: 0, vz: 0, spin: 0 };
      sfx('marble', { vol: .6, rate: .85 });
    };
    const scoreBall = (x, y) => {
      let best = null;
      for (const pk of POCKETS) if (Math.hypot(x - pk.x, y - pk.y) < pk.r + 11) { if (!best || pk.pts > best.pts) best = pk; }
      const pts = best ? best.pts : 10;
      if (pts >= 50) streak++; else streak = 0;
      const mult = streak >= 3 ? 2 : 1, total = pts * mult;
      n += total; on.score(n, pts >= 30);
      flash = best ?? POCKETS[5]; flashT = .65;
      if (n >= nextBonus) {
        left += 2; nextBonus += 300; on.note(`Balls: ${left}`);
        sfx('level-up'); shout(fx, W, W / 2, 92, 'BONUS +2 BALLS!', '#ffe04a', 18);
      } else if (pts >= 100) sfx('bell-bike', { vol: .75, rate: 1.15 });
      else if (pts >= 50) sfx('coin', { vol: .65 });
      else sfx('chime', { vol: .55, rate: .85 + pts * .01 });
      fx.burst(flash.x, flash.y, { n: pts >= 50 ? 32 : 14, colours: [flash.col, '#ffe04a', '#fff'], shapes: ['star', 'dot'], speed: pts >= 50 ? 280 : 170 });
      shout(fx, W, flash.x, flash.y - 24, mult > 1 ? `HOT STREAK! +${total}` : `+${total}!`, flash.col, pts >= 50 ? 18 : 14);
      ball = null;
      if (left <= 0) {
        setTimeout(() => { if (!this.dead) over(n, n >= 450 ? 'Tickets pouring out of the machine!' : 'Nice rolling! Aim for the glowing 100-point corners.'); }, 450);
      }
    };
    on.note(`Balls: ${left}`);
    return {
      get state() { return { left, n, streak }; },
      down(x, y) { if (!ball && left > 0) { dragFrom = [x, y]; dragCur = [x, y]; bx = clamp(x, 120, W - 120); } },
      move(x, y) { if (dragFrom) dragCur = [x, y]; },
      up(x, y) {
        if (!dragFrom) return;
        const dx = x - dragFrom[0], dy = dragFrom[1] - y;
        dragFrom = null; dragCur = null;
        if (dy > 20) roll.call(this, bx, dx * 1.45, clamp(dy / 220, .24, 1));
      },
      press(k) { if (k === 'jump' || k === 'up') { if (!ball && left > 0 && !charging) { charging = true; pow = .15; powDir = 1; } } },
      auto(t) {
        if (ball || left <= 0) return;
        const wantX = botPhase % 2 ? 240 : (botPhase % 4 === 0 ? 156 : 324);
        const wantPow = botPhase % 2 ? .74 : .92;
        bx += (wantX - bx) * .12;
        if (Math.abs(bx - wantX) < 6) { botPhase++; roll.call(this, bx, (wantX - bx) * 2, wantPow + rnd(-.04, .04)); }
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        flashT = Math.max(0, flashT - dt);
        if (dt && !ball && left > 0) {
          if (keys.has('left')) bx -= 280 * dt;
          if (keys.has('right')) bx += 280 * dt;
          bx = clamp(bx, 114, W - 114);
          if (charging) {
            pow += powDir * dt * 1.35;
            if (pow >= 1) { pow = 1; powDir = -1; }
            if (pow <= .12) { pow = .12; powDir = 1; }
            if (!keys.has('jump') && !keys.has('up')) { charging = false; roll.call(this, bx, (W / 2 - bx) * -.2, pow); }
          }
        }
        if (dt && ball) {
          ball.x += ball.vx * dt; ball.y += ball.vy * dt; ball.spin += dt * 18;
          // Tapered lane rails
          const k = clamp((ball.y - 100) / (H - 160), 0, 1);
          const halfW = 128 + k * 42;
          if (ball.x < W / 2 - halfW) { ball.x = W / 2 - halfW; ball.vx = Math.abs(ball.vx) * .75; sfx('bump', { vol: .35 }); }
          if (ball.x > W / 2 + halfW) { ball.x = W / 2 + halfW; ball.vx = -Math.abs(ball.vx) * .75; sfx('bump', { vol: .35 }); }
          // Launch ramp at y = 395
          if (!ball.air && ball.y < 395) { ball.air = true; ball.vz = 340; sfx('whoosh', { vol: .3, rate: 1.4 }); }
          if (ball.air) {
            const prog = clamp((395 - ball.y) / Math.max(40, 395 - ball.landY), 0, 1);
            ball.z = Math.sin(prog * Math.PI) * 56;
            if (ball.y <= ball.landY) scoreBall.call(this, ball.x, ball.y);
          }
        }
        // Midnight Carnival Skee-Ball Cabinet
        sky(c, W, H, '#241046', '#14082c');
        // Alley outer frame
        c.fillStyle = '#7a3444'; c.beginPath(); c.moveTo(96, 70); c.lineTo(W - 96, 70); c.lineTo(W - 50, H); c.lineTo(50, H); c.closePath(); c.fill();
        // Warm wooden alley surface
        c.fillStyle = '#dfa05e'; c.beginPath(); c.moveTo(110, 86); c.lineTo(W - 110, 86); c.lineTo(W - 68, H); c.lineTo(68, H); c.closePath(); c.fill();
        // Plank lines
        c.strokeStyle = '#b8763855'; c.lineWidth = 2;
        for (let i = -2; i <= 2; i++) line(c, [[W / 2 + i * 42, 86], [W / 2 + i * 58, H]], '#b8763855', 2);
        // Neon side rails
        line(c, [[106, 86], [64, H]], '#5fe0ff', 5); line(c, [[W - 106, 86], [W - 64, H]], '#5fe0ff', 5);
        // Target headboard area
        box(c, 112, 88, W - 224, 294, 24, '#24143e');
        // Glowing score rings
        for (const pk of [...POCKETS].reverse()) {
          const lit = flash === pk && flashT > 0;
          dot(c, pk.x, pk.y, pk.r + (lit ? 6 : 0), lit ? '#fff' : pk.col);
          dot(c, pk.x, pk.y, pk.r - 5, '#120826');
          words(c, String(pk.pts), pk.x, pk.y + 1, pk.pts >= 100 ? 12 : 14, lit ? '#ffe04a' : '#fff');
        }
        // Curved ramp strip
        box(c, 92, 388, W - 184, 16, 6, '#e03652');
        box(c, 96, 391, W - 192, 5, 2, '#ffe04a');
        // Drag/aim preview or keyboard power bar
        if (!ball && left > 0) {
          if (dragFrom && dragCur) {
            const dx = dragCur[0] - dragFrom[0], dy = clamp(dragFrom[1] - dragCur[1], 0, 220);
            const p = dy / 220;
            line(c, [[bx, H - 64], [bx + dx * .5, H - 64 - dy * .9]], '#ffe04a', 4);
            dot(c, bx + dx * .5, H - 64 - dy * .9, 7, '#5fe0ff');
            box(c, W - 36, 410, 16, 170, 8, '#00000066');
            box(c, W - 34, 578 - 166 * p, 12, Math.max(6, 166 * p), 6, p > .82 ? '#5fe0ff' : '#ffe04a');
          } else if (charging) {
            box(c, W - 36, 410, 16, 170, 8, '#00000066');
            box(c, W - 34, 578 - 166 * pow, 12, Math.max(6, 166 * pow), 6, pow > .82 ? '#5fe0ff' : '#ffe04a');
          } else {
            words(c, 'FLICK UP OR HOLD SPACE', W / 2, H - 122, 14, '#fff4dca0');
          }
          // Ready wooden ball
          oval(c, bx, H - 52, 16, 6, '#00000040');
          dot(c, bx, H - 64, 16, '#c77c42'); dot(c, bx - 4, H - 69, 5, '#ffe6be');
        }
        // Rolling / airborne wooden ball
        if (ball) {
          const sc = 1 - clamp((H - 64 - ball.y) / 520, 0, .35) + ball.z * .005;
          oval(c, ball.x, ball.y + 8, 15 * sc, 6 * sc, '#00000044');
          dot(c, ball.x, ball.y - ball.z, 16 * sc, '#c77c42');
          dot(c, ball.x - 4 * sc, ball.y - ball.z - 4 * sc, 5 * sc, '#ffe6be');
        }
        // Remaining ball rack
        for (let i = 0; i < Math.min(9, left); i++) dot(c, 26, H - 24 - i * 22, 8, '#c77c42');
        awning(c, W, t);
      },
    };
  },
};

// ---------- 12. Juggle Jam (juggle)
const PROPS = [
  { k: 'ball', col: '#ff5f9e', hi: '#ffb8d4', pts: 10 },
  { k: 'ball', col: '#5fe0ff', hi: '#c0f4ff', pts: 10 },
  { k: 'ball', col: '#ffe04a', hi: '#fff4a8', pts: 10 },
  { k: 'pin', col: '#fff', hi: '#e03652', pts: 15 },
  { k: 'chicken', col: '#ffd43b', hi: '#ff6a3b', pts: 25 },
];
export const juggle = {
  id: 'juggle', look: .55, tip: 'Tap right when a prop enters the glowing hand ring for a Perfect chime!',
  name: 'Juggle Jam', colour: '#b874ff', back: '#1a0c38', blurb: 'Keep the circus props flying!',
  pad: [['left'], ['right']],
  how: 'Keep glowing balls, bowling pins, and squeaky rubber chickens in the air! Tap the Left or Right side (or press Left / Right arrows) right as a prop drops into that hand\'s glowing ring.',
  art: svg('<circle cx="22" cy="24" r="10" fill="#ff5f9e"/><circle cx="58" cy="20" r="10" fill="#5fe0ff"/><path d="M40 6q6 0 6 10l4 18q0 8-10 8t-10-8l4-18q0-10 6-10z" fill="#fff"/><rect x="35" y="18" width="10" height="4" fill="#e03652"/><ellipse cx="22" cy="64" rx="14" ry="9" fill="#fff"/><ellipse cx="58" cy="64" rx="14" ry="9" fill="#fff"/><path d="M12 64h20M48 64h20" stroke="#ffe04a" stroke-width="3" stroke-linecap="round"/>'),
  make({ W, H, fx, on, over }) {
    const HX = [118, 362], HY = 516, G = 640;
    let lives = 3, n = 0, combo = 0, catches = 0, props = [], handPop = [0, 0], handMiss = [0, 0], stage = 2, nextAdd = 6, coolDrop = 0;
    const launchProp = (idx, fromHand) => {
      const toHand = 1 - fromHand;
      const airT = clamp(1.52 - Math.min(.32, catches * .005) + rnd(-.06, .08), 1.12, 1.65);
      const sx = HX[fromHand], tx = HX[toHand];
      const vx = (tx - sx) / airT, vy = -0.5 * G * airT;
      return { ...PROPS[idx % PROPS.length], idx, x: sx, y: HY - 12, vx, vy, to: toHand, a: 0, s: (fromHand ? -1 : 1) * rnd(3.5, 5.5), done: false };
    };
    const addProp = (idx, delay = 0) => {
      const side = idx % 2;
      const p = launchProp(idx, side);
      if (delay) { p.wait = delay; p.y = HY - 12; }
      props.push(p);
    };
    // Start with 2 balls staggered nicely, then escalate to 3, 4 (pin), 5 (rubber chicken!)
    addProp(0, 0); addProp(1, .75);
    function swat(side) {
      if (this.dead) return;
      handPop[side] = 1;
      const cand = props.filter((p) => !(p.wait > 0) && p.vy > 0 && p.to === side && Math.abs(p.y - HY) < 76).sort((a, b) => Math.abs(a.y - HY) - Math.abs(b.y - HY))[0];
      if (!cand) { handMiss[side] = .6; sfx('whoosh', { vol: .25, rate: 1.5 }); return; }
      const err = Math.abs(cand.y - HY), perf = err < 26;
      const nextHand = 1 - side;
      const airT = clamp(1.48 - Math.min(.28, catches * .0045) + rnd(-.05, .07), 1.12, 1.58);
      cand.x = HX[side]; cand.y = HY - 8;
      cand.vx = (HX[nextHand] - HX[side]) / airT; cand.vy = -0.5 * G * airT;
      cand.to = nextHand; cand.s = (side ? -1 : 1) * rnd(4, 6);
      catches++; combo++;
      const pts = (cand.pts + (perf ? 10 : 0)) * (combo >= 15 ? 3 : combo >= 7 ? 2 : 1);
      n += pts; on.score(n, perf || cand.k === 'chicken');
      if (cand.k === 'chicken') sfx('squeak', { vol: .7, rate: rnd(.9, 1.2) });
      else if (perf) sound.chime(combo % 6);
      else sfx('pop', { vol: .5, rate: 1 + (combo % 8) * .05 });
      fx.burst(HX[side], HY - 14, { n: perf ? 18 : 9, colours: [cand.col, '#ffe04a', '#fff'], shapes: perf ? ['star', 'note'] : ['dot'], speed: 190 });
      if (perf) shout(fx, W, HX[side], HY - 52, combo > 4 ? `Perfect ×${combo}!` : 'Perfect!', '#ffe04a', 13);
      if (catches >= nextAdd && stage < 5) {
        addProp(stage, .2);
        const label = stage === 2 ? '3rd Ball!' : stage === 3 ? 'Bowling Pin!' : 'RUBBER CHICKEN!';
        stage++; nextAdd += 9;
        sfx('level-up', { vol: .65 });
        shout(fx, W, W / 2, 180, `+ ${label}`, '#ffe04a', 19);
      }
    }
    on.note(hearts(lives));
    return {
      get state() { return { lives, n, catches, combo, stage }; },
      touch(id, x, y, kind) { if (kind === 'down') swat.call(this, x < W / 2 ? 0 : 1); },
      press(k) { if (k === 'left') swat.call(this, 0); else if (k === 'right') swat.call(this, 1); },
      auto() {
        for (let side = 0; side < 2; side++) {
          const hit = props.find((p) => !(p.wait > 0) && p.vy > 0 && p.to === side && Math.abs(p.y - HY) < 20);
          if (hit) swat.call(this, side);
        }
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        for (let i = 0; i < 2; i++) { handPop[i] = Math.max(0, handPop[i] - dt * 5); handMiss[i] = Math.max(0, handMiss[i] - dt * 4); }
        coolDrop = Math.max(0, coolDrop - dt);
        if (dt) {
          for (const p of props) {
            if (p.wait > 0) { p.wait = Math.max(0, p.wait - dt); continue; }
            p.vy += G * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.s * dt;
            if (p.y > H + 24) {
              combo = 0;
              if (coolDrop <= 0) {
                lives--; coolDrop = .6; on.note(hearts(lives));
                fx.shake(8); sfx(p.k === 'chicken' ? 'duck' : 'boing', { rate: .9 });
                shout(fx, W, p.x, HY - 20, p.k === 'chicken' ? 'SQUAWK! Dropped!' : 'Oops! Dropped!', '#ff8fa8', 15);
                if (lives < 1) { over(n, catches >= 20 ? `Encore! ${catches} dazzling circus tosses!` : 'The rubber chicken took a bow!'); return; }
                sound.bad();
              }
              // Gently re-toss dropped prop after a breather
              const side = p.to;
              Object.assign(p, launchProp(p.idx, side));
              p.wait = .65;
            }
          }
        }
        // Midnight Carnival spotlight stage
        sky(c, W, H, '#180c3c', '#2e1664', '#160a34');
        // Sweeping stage spotlights
        for (let i = 0; i < 2; i++) {
          const sx = i ? W - 40 : 40;
          const lg = c.createLinearGradient(sx, 20, W / 2, H);
          lg.addColorStop(0, i ? '#5fe0ff24' : '#ff5f9e24'); lg.addColorStop(1, '#ffffff00');
          c.fillStyle = lg; c.beginPath(); c.moveTo(sx, 20); c.lineTo(HX[i] - 80, H); c.lineTo(HX[i] + 100, H); c.closePath(); c.fill();
        }
        // Cheerful carnival juggler character in center
        const jx = W / 2, jy = 468 + Math.sin(t * 4) * 3;
        box(c, jx - 42, jy + 18, 84, 96, 26, '#e03652');
        dot(c, jx, jy + 44, 7, '#ffe04a'); dot(c, jx, jy + 68, 7, '#ffe04a');
        // Bowtie
        c.fillStyle = '#5fe0ff'; c.beginPath(); c.moveTo(jx, jy + 20); c.lineTo(jx - 20, jy + 10); c.lineTo(jx - 20, jy + 30); c.lineTo(jx, jy + 20); c.lineTo(jx + 20, jy + 10); c.lineTo(jx + 20, jy + 30); c.closePath(); c.fill();
        dot(c, jx, jy - 12, 34, '#fff0d8');
        // Cute clown/carnival hat
        c.fillStyle = '#b874ff'; c.beginPath(); c.moveTo(jx - 26, jy - 36); c.lineTo(jx, jy - 78); c.lineTo(jx + 26, jy - 36); c.closePath(); c.fill();
        dot(c, jx, jy - 80, 8, '#ffe04a');
        const lookP = props.find((p) => !(p.wait > 0)) ?? { x: jx, y: 200 };
        eyes(c, jx, jy - 18, 11, 5.5, clamp((lookP.x - jx) / 140, -1, 1), clamp((lookP.y - jy) / 180, -1, .5), t);
        dot(c, jx, jy - 7, 5, '#ff5f9e');
        smile(c, jx, jy - 2, 9, '#1d2350', 2.8);
        // Catch zones & gloved hands
        for (let side = 0; side < 2; side++) {
          const hx = HX[side], hy = HY - handPop[side] * 24;
          const near = props.some((p) => !(p.wait > 0) && p.vy > 0 && p.to === side && Math.abs(p.y - HY) < 62);
          c.strokeStyle = near ? '#ffe04a' : '#ffffff55'; c.lineWidth = near ? 5 : 3;
          c.beginPath(); c.arc(hx, HY, near ? 38 + Math.sin(t * 24) * 3 : 34, 0, 7); c.stroke();
          // White juggler glove
          c.save(); c.translate(hx, hy + 14); c.scale(1 + handPop[side] * .16, 1 - handPop[side] * .12);
          oval(c, 0, 0, 30, 17, handMiss[side] > .1 ? '#ffb0c4' : '#fff');
          box(c, -16, 12, 32, 12, 5, '#ffe04a');
          words(c, side ? '▶' : '◀', 0, 44, 18, '#ffffffb0');
          c.restore();
        }
        // Juggled Props
        for (const p of props) {
          if (p.wait > 0) continue;
          c.save(); c.translate(p.x, p.y); c.rotate(p.a);
          if (p.k === 'ball') {
            dot(c, 0, 0, 21, p.col + '44');
            dot(c, 0, 0, 17, p.col);
            oval(c, -5, -5, 6, 4, p.hi, -.5);
            draw(c, 'star', 2, 3, 6, '#fff');
          } else if (p.k === 'pin') {
            oval(c, 0, 8, 12, 18, '#fff');
            box(c, -5, -24, 10, 24, 4, '#fff');
            dot(c, 0, -24, 6.5, '#fff');
            box(c, -11, -4, 22, 6, 2, '#e03652');
            box(c, -11, 6, 22, 5, 2, '#5fe0ff');
          } else {
            // Goofy squeaky rubber chicken!
            oval(c, 0, 10, 13, 16, '#ffd43b');
            box(c, -5, -18, 10, 24, 5, '#ffd43b');
            dot(c, 0, -20, 10, '#ffd43b');
            c.fillStyle = '#ff5d78'; c.beginPath(); c.moveTo(-4, -30); c.lineTo(0, -37); c.lineTo(4, -30); c.closePath(); c.fill();
            c.fillStyle = '#ff6a3b'; c.beginPath(); c.moveTo(8, -22); c.lineTo(18, -19); c.lineTo(8, -16); c.closePath(); c.fill();
            dot(c, 3, -22, 2.5, '#1d2350');
          }
          c.restore();
        }
        if (combo > 2) words(c, `${combo} in a row!`, W / 2, 76, 18, '#ffe04a');
        awning(c, W, t);
      },
    };
  },
};

export const ROOM9 = [rings, duckshoot, popcorn, bumper, skee, juggle];
