// Room 10 — The Attic: warm lantern moths, cuckoo chimes, rainy eaves, vintage trunks, sewing buttons, and a spinning vinyl disc.
import { keys, rnd, pick, clamp } from '/shared/fort.js';
import { sfx, sound } from './hush.js';
import { svg, draw, dot, oval, box, line, words, sky, eyes, smile, swipe, hearts, shout } from './bits.js';

// Shared warm attic wood-beam frame helper
function atticBeams(c, W, H) {
  box(c, 0, 0, W, 24, 0, '#3a2216');
  box(c, 0, 22, W, 5, 0, '#5a3724');
  // Diagonal rafter corners
  c.fillStyle = '#3a2216';
  c.beginPath(); c.moveTo(0, 24); c.lineTo(78, 24); c.lineTo(0, 96); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(W, 24); c.lineTo(W - 78, 24); c.lineTo(W, 96); c.closePath(); c.fill();
  c.strokeStyle = '#6b422a'; c.lineWidth = 3;
  c.beginPath(); c.moveTo(0, 96); c.lineTo(78, 24); c.moveTo(W, 96); c.lineTo(W - 78, 24); c.stroke();
  // Cozy floor molding
  box(c, 0, H - 16, W, 16, 0, '#331d13');
}

// ---------- 1. Lantern Moths (mothlamp)
export const mothlamp = {
  id: 'mothlamp', look: .55,
  name: 'Lantern Moths',
  colour: '#ffd066',
  back: '#1d1630',
  blurb: 'Guide sleepy moths to wool cushions',
  tip: 'Tap or press Space to pulse your lantern and shoo away dusty breezes!',
  how: 'Move your warm attic torch with the mouse, your finger, or arrow keys. Sleepy moths follow the glow — guide them to the cozy wool cushions (especially the glowing golden cushion!) and tap or press Space to shoo away dust-puff breezes.',
  pad: [['left', 'right', 'up', 'down'], ['jump']],
  art: svg('<circle cx="40" cy="36" r="24" fill="#ffd06633"/><rect x="33" y="42" width="14" height="22" rx="4" fill="#d98c36" stroke="#7a4515" stroke-width="2.5"/><rect x="35" y="46" width="10" height="12" rx="2" fill="#fff2a8"/><path d="M31 42h18l-4-6H35z" fill="#9c5b22"/><ellipse cx="22" cy="26" rx="10" ry="6" transform="rotate(-24 22 26)" fill="#ffb8d9"/><ellipse cx="30" cy="24" rx="8" ry="5" transform="rotate(24 30 24)" fill="#ffd8ea"/><circle cx="26" cy="27" r="3.5" fill="#4f2d45"/><ellipse cx="56" cy="24" rx="9" ry="5.5" transform="rotate(20 56 24)" fill="#ffe580"/><ellipse cx="63" cy="28" rx="7" ry="4.5" transform="rotate(-22 63 28)" fill="#fff5b8"/><circle cx="59" cy="26" r="3" fill="#593a1a"/>'),
  make({ W, H, fx, on, over }) {
    const cushions = [
      { x: 96, y: 150, col: '#d95b7a', trim: '#ffd6e2', cozy: 0 },
      { x: W - 96, y: 150, col: '#5c8fd9', trim: '#d6e8ff', cozy: 0 },
      { x: W / 2, y: H - 96, col: '#63b883', trim: '#d9ffea', cozy: 0 },
    ];
    let lamp = { x: W / 2, y: H / 2, flare: 0, cool: 0 };
    let targetIdx = 0, moths = [], puffs = [], n = 0, streak = 0, lives = 5;
    let spawnT = 0.25, puffT = 1.6, guided = 0, pointer = null;
    const MOTH_COLS = ['#ffb6d9', '#a6e4ff', '#d6b8ff', '#b8ffd6'];

    function spawnMoth(nearCenter = false) {
      const side = Math.floor(rnd(0, 4));
      let x = side === 0 ? 28 : side === 1 ? W - 28 : rnd(70, W - 70);
      let y = side === 2 ? 56 : side === 3 ? H - 56 : rnd(120, H - 120);
      if (nearCenter) { x = rnd(140, W - 140); y = rnd(230, 390); }
      const luna = Math.random() < 0.22;
      moths.push({
        x, y, vx: (W / 2 - x) * 0.28, vy: (H / 2 - y) * 0.28,
        luna, col: luna ? '#ffe478' : pick(MOTH_COLS),
        wing: rnd(0, 6.28), r: luna ? 15 : 13, calm: 0, blown: 0,
      });
    }

    function spawnPuff() {
      const fromLeft = Math.random() < 0.5;
      puffs.push({
        x: fromLeft ? -24 : W + 24,
        y: rnd(120, H - 130),
        vx: (fromLeft ? 1 : -1) * rnd(58, 92 + Math.min(55, guided * 2.5)),
        vy: rnd(-18, 18),
        r: rnd(22, 28),
        wob: rnd(0, 6.28),
      });
    }

    function pulse() {
      if (lamp.cool > 0) return;
      lamp.flare = 1;
      lamp.cool = 0.55;
      sfx('whoosh', { vol: 0.45, rate: 1.35 });
      let cleared = 0;
      for (const p of puffs) {
        if (Math.hypot(p.x - lamp.x, p.y - lamp.y) < 128) {
          p.gone = true;
          cleared++;
          n += 10;
          on.score(n, true);
          fx.burst(p.x, p.y, { n: 12, colours: ['#ffe799', '#d8d4f0', '#fff'], speed: 150, gravity: 0, size: 4 });
          shout(fx, W, p.x, p.y - 16, 'Shoo! +10', '#ffe799', 12);
        }
      }
      if (cleared) sfx('pop', { rate: 1.15 });
      puffs = puffs.filter((p) => !p.gone);
    }

    spawnMoth(true);
    spawnMoth(true);
    on.note(hearts(lives));

    return {
      down(x, y) { pointer = [clamp(x, 28, W - 28), clamp(y, 44, H - 36)]; lamp.x = pointer[0]; lamp.y = pointer[1]; pulse(); },
      move(x, y) { pointer = [clamp(x, 28, W - 28), clamp(y, 44, H - 36)]; },
      hover(x, y) { pointer = [clamp(x, 28, W - 28), clamp(y, 44, H - 36)]; },
      up() { pointer = null; },
      press(k) { if (k === 'jump' || k === 'go') pulse(); },
      auto(t) {
        const threat = puffs.find((p) => Math.hypot(p.x - lamp.x, p.y - lamp.y) < 110);
        if (threat && lamp.cool <= 0) pulse();
        if (!moths.length) { lamp.x += (W / 2 - lamp.x) * 0.08; lamp.y += (H / 2 - lamp.y) * 0.08; return; }
        const m = [...moths].sort((a, b) => Math.hypot(a.x - lamp.x, a.y - lamp.y) - Math.hypot(b.x - lamp.x, b.y - lamp.y))[0];
        const cu = cushions[targetIdx];
        const dx = cu.x - m.x, dy = cu.y - m.y, d = Math.hypot(dx, dy) || 1;
        const gx = clamp(m.x + (dx / d) * Math.min(72, d * 0.7), 44, W - 44);
        const gy = clamp(m.y + (dy / d) * Math.min(72, d * 0.7), 56, H - 48);
        lamp.x += (gx - lamp.x) * 0.14;
        lamp.y += (gy - lamp.y) * 0.14;
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        if (dt) {
          const sp = 340;
          if (keys.has('left')) { pointer = null; lamp.x -= sp * dt; }
          if (keys.has('right')) { pointer = null; lamp.x += sp * dt; }
          if (keys.has('up')) { pointer = null; lamp.y -= sp * dt; }
          if (keys.has('down')) { pointer = null; lamp.y += sp * dt; }
          if (pointer) {
            lamp.x += (pointer[0] - lamp.x) * Math.min(1, dt * 16);
            lamp.y += (pointer[1] - lamp.y) * Math.min(1, dt * 16);
          }
          lamp.x = clamp(lamp.x, 28, W - 28);
          lamp.y = clamp(lamp.y, 44, H - 36);
          lamp.flare = Math.max(0, lamp.flare - dt * 2.8);
          lamp.cool = Math.max(0, lamp.cool - dt);

          spawnT -= dt;
          if (spawnT <= 0 && moths.length < 5) {
            spawnMoth(false);
            spawnT = Math.max(1.15, 2.35 - guided * 0.04);
          }
          puffT -= dt;
          if (puffT <= 0 && puffs.length < 3) {
            spawnPuff();
            puffT = Math.max(1.8, 3.3 - guided * 0.05);
          }

          for (const cu of cushions) cu.cozy = Math.max(0, cu.cozy - dt * 2.2);

          for (const p of puffs) {
            p.x += p.vx * dt;
            p.y += (p.vy + Math.sin(t * 2.5 + p.wob) * 26) * dt;
          }
          puffs = puffs.filter((p) => p.x > -60 && p.x < W + 60 && p.y > 20 && p.y < H - 20);

          for (const m of moths) {
            m.wing += dt * (m.blown > 0 ? 22 : 12);
            m.blown = Math.max(0, m.blown - dt);
            const lx = lamp.x - m.x, ly = lamp.y - m.y, ld = Math.hypot(lx, ly) || 1;
            const pull = ld < 230 ? (1 - ld / 230) * 320 + 75 : 35;
            if (m.blown <= 0) {
              m.vx += (lx / ld) * pull * dt;
              m.vy += (ly / ld) * pull * dt;
            }
            // Gentle flutter
            m.vx += Math.cos(t * 3 + m.wing * 0.2) * 35 * dt;
            m.vy += Math.sin(t * 2.7 + m.wing * 0.2) * 35 * dt;
            // Dust puffs push moths
            for (const p of puffs) {
              const px = m.x - p.x, py = m.y - p.y, pd = Math.hypot(px, py) || 1;
              if (pd < p.r + m.r + 14) {
                m.vx += (px / pd) * 280 * dt + p.vx * 1.4 * dt;
                m.vy += (py / pd) * 220 * dt;
                if (m.blown <= 0) { m.blown = 0.45; sfx('bump', { vol: 0.35, rate: 1.3 }); }
              }
            }
            const spd = Math.hypot(m.vx, m.vy);
            const maxS = m.blown > 0 ? 260 : 175;
            if (spd > maxS) { m.vx = (m.vx / spd) * maxS; m.vy = (m.vy / spd) * maxS; }
            m.vx *= Math.pow(0.28, dt);
            m.vy *= Math.pow(0.28, dt);
            m.x += m.vx * dt;
            m.y += m.vy * dt;

            // Check cushion arrival
            for (let ci = 0; ci < cushions.length; ci++) {
              const cu = cushions[ci];
              if (Math.hypot(m.x - cu.x, m.y - cu.y) < 42) {
                m.saved = true;
                cu.cozy = 1;
                guided++;
                streak++;
                const isGold = ci === targetIdx;
                const pts = (m.luna ? 30 : 15) * (isGold ? 2 : 1) + Math.min(25, (streak - 1) * 5);
                n += pts;
                on.score(n, true);
                sfx(m.luna || isGold ? 'star' : 'chime', { rate: 1 + Math.min(streak, 10) * 0.04 });
                fx.burst(cu.x, cu.y - 8, { n: isGold ? 24 : 14, colours: [m.col, '#ffe478', '#fff'], shapes: ['star', 'dot'], gravity: 40 });
                shout(fx, W, cu.x, cu.y - 34, isGold ? `Cozy Gold! +${pts}` : `Cozy! +${pts}`, '#ffe478', 13);
                if (isGold) targetIdx = (targetIdx + 1 + Math.floor(rnd(0, 2))) % cushions.length;
                break;
              }
            }
            // Blown completely out of attic
            if (!m.saved && (m.x < -30 || m.x > W + 30 || m.y < 10 || m.y > H + 26)) {
              m.lost = true;
              streak = 0;
              lives--;
              on.note(hearts(lives));
              fx.shake(7);
              if (lives <= 0) {
                sfx('lose-gently');
                over(n, `You tucked in ${guided} sleepy moths!`);
              } else {
                sound.bad();
                shout(fx, W, clamp(m.x, 70, W - 70), clamp(m.y, 70, H - 70), 'Whooshed away!', '#ff9cb8', 13);
              }
            }
          }
          moths = moths.filter((m) => !m.saved && !m.lost);
          if (!moths.length && !this.dead) spawnMoth(false);
        }

        // Background: warm twilight attic
        sky(c, W, H, '#171128', '#251a3b', '#33223b');
        // Moonlit dormer window in back
        box(c, W / 2 - 58, 44, 116, 118, 58, '#2b3161');
        c.strokeStyle = '#4a3125'; c.lineWidth = 6;
        c.beginPath(); c.roundRect(W / 2 - 58, 44, 116, 118, [58, 58, 8, 8]); c.stroke();
        dot(c, W / 2 + 16, 84, 18, '#fff2ba');
        dot(c, W / 2 + 23, 79, 14, '#2b3161');
        line(c, [[W / 2, 46], [W / 2, 162]], '#4a3125', 4);
        line(c, [[W / 2 - 58, 108], [W / 2 + 58, 108]], '#4a3125', 4);
        // Subtle floating attic dust motes
        for (let i = 0; i < 18; i++) {
          const mx = (i * 97 + t * (8 + i % 5)) % W;
          const my = (i * 73 + Math.sin(t + i) * 18 + H) % H;
          dot(c, mx, my, 1.8, '#ffe6a844');
        }
        atticBeams(c, W, H);

        // Wool cushions
        cushions.forEach((cu, idx) => {
          const isGold = idx === targetIdx;
          const sc = 1 + cu.cozy * 0.14;
          c.save(); c.translate(cu.x, cu.y); c.scale(sc, sc);
          if (isGold) {
            const pulseR = 46 + Math.sin(t * 5) * 4;
            c.strokeStyle = '#ffe27899'; c.lineWidth = 3;
            c.beginPath(); c.arc(0, 0, pulseR, 0, 7); c.stroke();
            dot(c, 0, 0, 44, '#ffe27822');
          }
          oval(c, 0, 12, 42, 14, '#0005');
          box(c, -36, -20, 72, 40, 18, cu.col);
          c.strokeStyle = cu.trim; c.lineWidth = 2.5; c.setLineDash([5, 5]);
          c.beginPath(); c.roundRect(-29, -13, 58, 26, 12); c.stroke(); c.setLineDash([]);
          draw(c, 'button', 0, 0, 6.5, isGold ? '#ffe278' : cu.trim);
          if (isGold) words(c, '2×', 0, -32, 13, '#ffe278');
          c.restore();
        });

        // Warm lantern light cone glow
        const glowR = 138 + lamp.flare * 52 + Math.sin(t * 7) * 5;
        const lg = c.createRadialGradient(lamp.x, lamp.y, 10, lamp.x, lamp.y, glowR);
        lg.addColorStop(0, lamp.flare > 0.1 ? 'rgba(255,244,175,0.55)' : 'rgba(255,222,120,0.38)');
        lg.addColorStop(0.55, 'rgba(255,188,80,0.14)');
        lg.addColorStop(1, 'rgba(255,180,60,0)');
        c.fillStyle = lg;
        c.beginPath(); c.arc(lamp.x, lamp.y, glowR, 0, 7); c.fill();
        if (lamp.flare > 0.05) {
          c.strokeStyle = `rgba(255,240,165,${lamp.flare * 0.85})`;
          c.lineWidth = 4;
          c.beginPath(); c.arc(lamp.x, lamp.y, 40 + (1 - lamp.flare) * 98, 0, 7); c.stroke();
        }

        // Dust-puff breezes
        for (const p of puffs) {
          c.save(); c.translate(p.x, p.y);
          const dir = Math.sign(p.vx || 1);
          dot(c, -dir * 10, 4, p.r * 0.72, '#9fa6c988');
          dot(c, 0, 0, p.r * 0.88, '#c0c6e0bb');
          dot(c, dir * 10, -4, p.r * 0.65, '#d9ddf2aa');
          eyes(c, dir * 4, -2, 5, 3, dir * 0.5, 0, t + p.wob);
          c.strokeStyle = '#ffffff88'; c.lineWidth = 2; c.lineCap = 'round';
          c.beginPath(); c.moveTo(-dir * (p.r + 6), -5); c.lineTo(-dir * (p.r + 22), -5); c.moveTo(-dir * (p.r + 2), 6); c.lineTo(-dir * (p.r + 18), 6); c.stroke();
          c.restore();
        }

        // Moths
        for (const m of moths) {
          const flap = Math.sin(m.wing) * 0.45;
          const ang = Math.atan2(m.vy, m.vx) + Math.PI / 2;
          c.save(); c.translate(m.x, m.y); c.rotate(clamp(ang * 0.25, -0.5, 0.5));
          dot(c, 0, 0, m.r * 1.45, m.luna ? '#ffe47830' : '#ffffff18');
          // Wings
          oval(c, -m.r * 0.72, -2, m.r * (0.85 + flap * 0.25), m.r * 0.52, m.col, -0.35 + flap);
          oval(c, m.r * 0.72, -2, m.r * (0.85 + flap * 0.25), m.r * 0.52, m.col, 0.35 - flap);
          oval(c, -m.r * 0.5, 7, m.r * 0.52, m.r * 0.36, '#fff8', -0.2);
          oval(c, m.r * 0.5, 7, m.r * 0.52, m.r * 0.36, '#fff8', 0.2);
          // Fuzzy body
          oval(c, 0, 1, 5.5, 9, '#5e3c4c');
          eyes(c, 0, -4, 3.2, 2.3, 0, -0.2, t + m.x);
          c.restore();
        }

        // Brass Attic Lantern at cursor
        c.save(); c.translate(lamp.x, lamp.y);
        box(c, -11, -12, 22, 24, 5, '#b8732a');
        box(c, -7, -8, 14, 16, 3, '#fff6b8');
        dot(c, 0, 0, 4.5 + Math.sin(t * 14) * 0.8, '#ffae33');
        box(c, -14, -16, 28, 6, 3, '#7d4918');
        box(c, -13, 11, 26, 5, 3, '#7d4918');
        c.strokeStyle = '#d99a4a'; c.lineWidth = 2.5;
        c.beginPath(); c.arc(0, -16, 7, Math.PI, 0); c.stroke();
        c.restore();
      },
    };
  },
};

// ---------- 2. Cuckoo Chime (clockgear)
export const clockgear = {
  id: 'clockgear', look: .55,
  name: 'Cuckoo Chime',
  colour: '#f5b841',
  back: '#28191e',
  blurb: 'Chime the bells on the golden beat',
  tip: 'Watch the golden minute hand approach each glowing bell — golden cuckoo bells score double!',
  how: 'Press Space, any arrow key, or tap anywhere right as the sweeping golden minute hand crosses a glowing hour bell! Swing the brass pendulum in rhythm to pop open the cuckoo door and rack up chime streaks.',
  pad: null,
  art: svg('<path d="M16 32L40 10l24 22v36H16z" fill="#8f532c" stroke="#572f16" stroke-width="3"/><circle cx="40" cy="44" r="17" fill="#fff5d9" stroke="#d99a2b" stroke-width="4"/><path d="M40 44V31M40 44l9 6" stroke="#3b2316" stroke-width="3.5" stroke-linecap="round"/><circle cx="40" cy="22" r="5" fill="#ffd84a"/><path d="M40 61v12" stroke="#d99a2b" stroke-width="3"/><circle cx="40" cy="73" r="5" fill="#ffd84a"/>'),
  make({ W, H, fx, on, over }) {
    const CX = W / 2, CY = 285, R = 148;
    let hand = -Math.PI / 2, speed = 1.05, hour = 1;
    let bells = [], n = 0, streak = 0, lives = 4, cuckoo = 0, birdSay = '', pendKick = 0;

    function buildHour() {
      bells = [];
      const count = Math.min(6, 3 + Math.floor((hour - 1) / 2));
      const slots = [];
      for (let i = 0; i < 12; i++) slots.push(i);
      // Space bells nicely around the clock starting ahead of top
      const step = Math.floor(12 / count);
      const offset = (hour % 2) ? 1 : 0;
      for (let k = 0; k < count; k++) {
        const idx = (offset + k * step + (k === count - 1 ? 0 : 0)) % 12;
        const ang = -Math.PI / 2 + (idx / 12) * Math.PI * 2;
        bells.push({
          idx, ang, gold: k === count - 1,
          state: 'wait', glow: 0, ring: 0,
        });
      }
      bells.sort((a, b) => a.ang - b.ang);
    }

    function angDiff(a, b) {
      let d = (a - b) % (Math.PI * 2);
      if (d > Math.PI) d -= Math.PI * 2;
      if (d < -Math.PI) d += Math.PI * 2;
      return d;
    }

    function chime() {
      if (this.dead) return;
      pendKick = 1;
      const waiting = bells.filter((b) => b.state === 'wait');
      if (!waiting.length) return;
      let best = null, bestD = 99;
      for (const b of waiting) {
        const d = Math.abs(angDiff(hand, b.ang));
        if (d < bestD) { bestD = d; best = b; }
      }
      if (best && bestD < 0.34) {
        const perfect = bestD < 0.14;
        best.state = 'hit';
        best.ring = 1;
        streak++;
        const base = perfect ? 30 : 15;
        const pts = (best.gold ? base * 2 : base) + Math.min(30, (streak - 1) * 5);
        n += pts;
        on.score(n, true);
        const bx = CX + Math.cos(best.ang) * R, by = CY + Math.sin(best.ang) * R;
        if (best.gold) {
          cuckoo = 1.25;
          birdSay = 'Cuckoo!';
          sfx('bird', { rate: 1.05 });
          sfx('bell-bike', { vol: 0.6 });
          fx.burst(CX, 92, { n: 22, colours: ['#ffe26a', '#ff8ac0', '#fff'], shapes: ['star', 'note'] });
        } else {
          sfx(perfect ? 'chime' : 'clock-tick', { rate: 0.95 + Math.min(streak, 12) * 0.04 });
        }
        fx.burst(bx, by, { n: perfect ? 20 : 10, colours: [best.gold ? '#ffe26a' : '#7af0ff', '#fff'], shapes: ['star', 'dot'], speed: 170 });
        shout(fx, W, bx, by - 26, best.gold ? `CUCKOO! +${pts}` : perfect ? `Perfect! +${pts}` : `Chime! +${pts}`, best.gold ? '#ffe26a' : '#9dffb8', 13);
      } else {
        streak = 0;
        lives--;
        on.note(hearts(lives));
        sfx('bump', { rate: 0.85 });
        fx.shake(7);
        shout(fx, W, CX, CY - 40, 'Off-beat!', '#ff8fa8', 14);
        if (lives <= 0) { sfx('lose-gently'); over(n, `You chimed through Hour ${hour}!`); }
      }
    }

    buildHour();
    on.note(hearts(lives));

    return {
      down() { chime.call(this); },
      press(k) { if (k === 'jump' || k === 'up' || k === 'down' || k === 'left' || k === 'right' || k === 'go') chime.call(this); },
      auto() {
        const target = bells.find((b) => b.state === 'wait' && Math.abs(angDiff(hand, b.ang)) < 0.09);
        if (target) chime.call(this);
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        if (dt) {
          const prev = hand;
          hand += speed * dt;
          cuckoo = Math.max(0, cuckoo - dt);
          pendKick = Math.max(0, pendKick - dt * 4);
          // Check passed bells
          for (const b of bells) {
            b.ring = Math.max(0, b.ring - dt * 2.4);
            if (b.state !== 'wait') continue;
            const dNow = angDiff(hand, b.ang);
            const dPrev = angDiff(prev, b.ang);
            if (dPrev <= 0.34 && dNow > 0.34) {
              b.state = 'miss';
              streak = 0;
              lives--;
              on.note(hearts(lives));
              sfx('bump', { vol: 0.55, rate: 0.8 });
              fx.shake(6);
              const bx = CX + Math.cos(b.ang) * R, by = CY + Math.sin(b.ang) * R;
              shout(fx, W, bx, by - 22, 'Missed!', '#ff8fa8', 12);
              if (lives <= 0) { sfx('lose-gently'); over(n, `You kept time through Hour ${hour}!`); }
            }
          }
          // Complete a full revolution
          if (hand >= Math.PI * 1.5) {
            hand -= Math.PI * 2;
            hour++;
            speed = Math.min(2.35, 1.05 + (hour - 1) * 0.13);
            sfx('level-up', { vol: 0.65 });
            cuckoo = 1.1;
            birdSay = `Hour ${hour}!`;
            buildHour();
          }
        }

        // Cozy wallpaper backdrop
        sky(c, W, H, '#241522', '#351f2b', '#1f141e');
        for (let x = 24; x < W; x += 48) line(c, [[x, 0], [x, H]], '#ffffff08', 2);

        // Swinging brass pendulum below clock
        const swing = Math.sin(hand * 2) * 0.36;
        const px = CX + Math.sin(swing) * 165;
        const py = CY + 125 + Math.cos(swing) * 165;
        line(c, [[CX, CY + 115], [px, py]], '#d99a32', 6);
        dot(c, px, py, 24 + pendKick * 4, '#b8761c');
        dot(c, px, py, 19 + pendKick * 3, '#ffd85e');
        dot(c, px - 5, py - 5, 5, '#fff6cc');
        // Brass chains & pine-cone weights
        for (const sx of [-78, 78]) {
          const wy = 490 + Math.sin(hand + (sx > 0 ? 0 : Math.PI)) * 22;
          line(c, [[CX + sx, CY + 130], [CX + sx, wy]], '#a87832', 3);
          oval(c, CX + sx, wy + 18, 12, 22, '#7d4a26');
          oval(c, CX + sx, wy + 18, 8, 16, '#9c6238');
        }

        // Carved wooden cuckoo clock house
        c.fillStyle = '#6e3d21';
        c.beginPath();
        c.moveTo(CX - 186, 152);
        c.lineTo(CX, 24);
        c.lineTo(CX + 186, 152);
        c.lineTo(CX + 170, 444);
        c.lineTo(CX - 170, 444);
        c.closePath();
        c.fill();
        c.strokeStyle = '#a86438'; c.lineWidth = 6; c.stroke();
        // Roof eaves
        c.strokeStyle = '#472312'; c.lineWidth = 14; c.lineCap = 'round';
        c.beginPath(); c.moveTo(CX - 204, 158); c.lineTo(CX, 16); c.lineTo(CX + 204, 158); c.stroke();

        // Cuckoo balcony door above dial
        box(c, CX - 30, 62, 60, 52, 28, '#261414');
        c.strokeStyle = '#d99a32'; c.lineWidth = 3;
        c.beginPath(); c.roundRect(CX - 30, 62, 60, 52, [28, 28, 4, 4]); c.stroke();
        if (cuckoo > 0) {
          const pop = Math.sin(Math.min(1, cuckoo * 2) * Math.PI * 0.5);
          c.save(); c.translate(CX, 92 - pop * 6); c.scale(0.8 + pop * 0.35, 0.8 + pop * 0.35);
          dot(c, 0, 0, 17, '#ffcf4d');
          oval(c, -16, 2, 10, 6, '#f2a22e', -0.4 + Math.sin(t * 28) * 0.4);
          oval(c, 16, 2, 10, 6, '#f2a22e', 0.4 - Math.sin(t * 28) * 0.4);
          eyes(c, 0, -4, 5.5, 3.2, 0, 0, t);
          c.fillStyle = '#ff6b3d'; c.beginPath(); c.moveTo(-4, 2); c.lineTo(4, 2); c.lineTo(0, 9); c.fill();
          c.restore();
          if (birdSay) words(c, birdSay, CX, 48, 16, '#ffe26a');
        } else {
          // Closed little wooden shutters
          box(c, CX - 26, 68, 25, 42, 4, '#8f522d');
          box(c, CX + 1, 68, 25, 42, 4, '#8f522d');
        }

        // Cream clock face & brass rim
        dot(c, CX, CY, R + 16, '#b8761c');
        dot(c, CX, CY, R + 10, '#f0be59');
        dot(c, CX, CY, R + 3, '#fff6df');
        dot(c, CX, CY, R - 26, '#f7ead0');

        // 12 hour ticks
        for (let i = 0; i < 12; i++) {
          const a = -Math.PI / 2 + (i / 12) * Math.PI * 2;
          dot(c, CX + Math.cos(a) * (R - 14), CY + Math.sin(a) * (R - 14), i % 3 === 0 ? 5 : 3, '#8f6239');
        }

        // Hour bells around dial
        for (const b of bells) {
          const bx = CX + Math.cos(b.ang) * R, by = CY + Math.sin(b.ang) * R;
          const dist = Math.abs(angDiff(hand, b.ang));
          const near = b.state === 'wait' && dist < 0.36;
          if (b.state === 'wait') {
            const halo = near ? 26 + Math.sin(t * 18) * 3 : 20 + Math.sin(t * 6 + b.idx) * 2;
            dot(c, bx, by, halo, b.gold ? '#ffe04a44' : '#7af0ff38');
            if (near) {
              c.strokeStyle = b.gold ? '#ffe04a' : '#7af0ff'; c.lineWidth = 3;
              c.beginPath(); c.arc(bx, by, 22, 0, 7); c.stroke();
            }
          }
          const col = b.state === 'hit' ? '#7dff9e' : b.state === 'miss' ? '#c95f70' : b.gold ? '#ffd63b' : '#5ed4ff';
          dot(c, bx, by, 14 + b.ring * 5, '#472818');
          dot(c, bx, by, 11 + b.ring * 4, col);
          dot(c, bx - 3, by - 3, 3, '#fff9');
        }

        // Sweeping golden minute hand
        c.save(); c.translate(CX, CY); c.rotate(hand);
        c.strokeStyle = '#3d2214'; c.lineWidth = 11; c.lineCap = 'round';
        c.beginPath(); c.moveTo(-22, 0); c.lineTo(R - 12, 0); c.stroke();
        c.strokeStyle = '#ffd64a'; c.lineWidth = 6;
        c.beginPath(); c.moveTo(-18, 0); c.lineTo(R - 14, 0); c.stroke();
        // Arrowhead tip
        c.fillStyle = '#fff4b0';
        c.beginPath(); c.moveTo(R + 2, 0); c.lineTo(R - 18, -8); c.lineTo(R - 18, 8); c.closePath(); c.fill();
        c.restore();
        dot(c, CX, CY, 13, '#6e3d21');
        dot(c, CX, CY, 8, '#ffd64a');

        words(c, `HOUR ${hour}${streak > 1 ? `  •  ×${streak}` : ''}`, CX, H - 28, 16, '#ffe28a');
      },
    };
  },
};

// ---------- 3. Rainy Gutter (paperboat)
export const paperboat = {
  id: 'paperboat', look: .55,
  name: 'Rainy Gutter',
  colour: '#66ccff',
  back: '#20364f',
  blurb: 'Steer your paper boat down the eaves',
  tip: 'Tap or press Space to hop right over floating twigs for a Splash Hop bonus!',
  how: 'Steer your folded paper boat down the curving rainwater gutter with Left and Right (or slide your finger/mouse). Tap, click, or press Space to hop over twigs and pine cones while grabbing origami stars and shiny pennies!',
  pad: [['left', 'right'], ['jump']],
  art: svg('<path d="M10 46h60l-12 18H22z" fill="#fff" stroke="#a6c8e8" stroke-width="3" stroke-linejoin="round"/><path d="M26 46l14-26 14 26z" fill="#eef6ff" stroke="#a6c8e8" stroke-width="3" stroke-linejoin="round"/><path d="M40 20v26" stroke="#ff7a8a" stroke-width="2.5"/><path d="M8 68q16-6 32 0t32 0" fill="none" stroke="#66ccff" stroke-width="4" stroke-linecap="round"/><path d="M18 14l-3 8M58 10l-3 8M68 22l-3 8" stroke="#9ee0ff" stroke-width="3" stroke-linecap="round"/>'),
  make({ W, H, fx, on, over }) {
    const BOAT_Y = H - 148;
    let dist = 0, spd = 210, bx = W / 2, vx = 0, bz = 0, bvz = 0, safe = 0;
    let items = [], drops = [], n = 0, lives = 3, aimX = null, nextSpawn = 160, distPts = 0;
    for (let i = 0; i < 36; i++) drops.push({ x: rnd(0, W), y: rnd(0, H), l: rnd(10, 18) });

    function gutterCenter(d) {
      return W / 2 + Math.sin(d * 0.0036) * 86 + Math.sin(d * 0.0017 + 1.2) * 34;
    }
    function gutterHalf() { return 118; }

    function hop() {
      if (bz > 1 || this.dead) return;
      bvz = 365;
      sfx('splash', { vol: 0.6, rate: 1.2 });
      fx.burst(bx, BOAT_Y + 12, { n: 10, colours: ['#9ee8ff', '#fff'], speed: 120, size: 4, gravity: 220 });
    }

    function spawnRow(d) {
      const cx = gutterCenter(d);
      const roll = Math.random();
      if (roll < 0.48) {
        const off = rnd(-76, 76);
        items.push({ d, off, k: Math.random() < 0.6 ? 'twig' : 'cone', r: 22, hopped: false });
        // Place a star near the opposite side or right above the twig
        items.push({ d: d + 10, off: Math.random() < 0.45 ? off : clamp(off + (off > 0 ? -78 : 78), -82, 82), k: 'star', r: 15, got: false });
      } else if (roll < 0.78) {
        const off = rnd(-70, 70);
        for (let k = 0; k < 3; k++) items.push({ d: d + k * 42, off: clamp(off + k * 12 * (off > 0 ? -1 : 1), -82, 82), k: 'penny', r: 13, got: false });
      } else {
        items.push({ d, off: rnd(-65, 65), k: 'boost', r: 26, got: false });
      }
    }

    for (let d = 240; d < 920; d += 155) { spawnRow(d); nextSpawn = d + 155; }
    on.note(hearts(lives));

    return {
      down(x) { aimX = clamp(x, 40, W - 40); hop.call(this); },
      move(x) { aimX = clamp(x, 40, W - 40); },
      hover(x) { aimX = clamp(x, 40, W - 40); },
      up() { aimX = null; },
      press(k) { if (k === 'jump' || k === 'up' || k === 'go') hop.call(this); if (k === 'left' || k === 'right') aimX = null; },
      auto() {
        const cx = gutterCenter(dist + 40);
        const ahead = items.filter((it) => !it.got && it.d > dist - 10 && it.d < dist + 200);
        const hazard = ahead.find((it) => (it.k === 'twig' || it.k === 'cone') && Math.abs((gutterCenter(it.d) + it.off) - bx) < 34 && it.d - dist < 76);
        if (hazard && bz < 1) hop.call(this);
        const good = ahead.find((it) => (it.k === 'star' || it.k === 'penny' || it.k === 'boost'));
        let wantX = cx;
        if (good) wantX = gutterCenter(good.d) + good.off;
        const block = ahead.find((it) => (it.k === 'twig' || it.k === 'cone') && it.d - dist < 130 && Math.abs((gutterCenter(it.d) + it.off) - wantX) < 38);
        if (block) {
          const hx = gutterCenter(block.d) + block.off;
          wantX = hx > gutterCenter(block.d) ? hx - 58 : hx + 58;
        }
        aimX = clamp(wantX, cx - gutterHalf() + 26, cx + gutterHalf() - 26);
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        if (dt) {
          spd = Math.min(360, 215 + dist * 0.012);
          dist += spd * dt;
          safe = Math.max(0, safe - dt);
          const newDistPts = Math.floor(dist / 95);
          if (newDistPts > distPts) { n += (newDistPts - distPts); distPts = newDistPts; on.score(n); }

          const ax = keys.has('left') ? -1 : keys.has('right') ? 1 : aimX !== null ? clamp((aimX - bx) / 48, -1, 1) : 0;
          vx += (ax * 360 - vx) * Math.min(1, dt * 10);
          bx += vx * dt;
          const cx = gutterCenter(dist), hw = gutterHalf() - 20;
          if (bx < cx - hw) { bx = cx - hw; vx = Math.max(0, vx); }
          if (bx > cx + hw) { bx = cx + hw; vx = Math.min(0, vx); }

          if (bz > 0 || bvz > 0) {
            bvz -= 940 * dt;
            bz += bvz * dt;
            if (bz <= 0) { bz = 0; bvz = 0; sfx('splash', { vol: 0.35, rate: 0.95 }); }
          }

          while (nextSpawn < dist + 720) {
            spawnRow(nextSpawn);
            nextSpawn += rnd(132, 168);
          }

          for (const it of items) {
            if (it.got) continue;
            const iy = BOAT_Y - (it.d - dist);
            const ix = gutterCenter(it.d) + it.off;
            const dHit = Math.hypot(ix - bx, iy - BOAT_Y);
            if (it.k === 'star' || it.k === 'penny') {
              if (dHit < it.r + 22) {
                it.got = true;
                const pts = it.k === 'star' ? 20 : 10;
                n += pts; on.score(n, true);
                sfx(it.k === 'star' ? 'star' : 'coin', { rate: it.k === 'star' ? 1.05 : 1.15 });
                fx.burst(ix, iy, { n: 12, colours: [it.k === 'star' ? '#ffe478' : '#ffb870', '#fff'], speed: 150 });
                shout(fx, W, ix, iy - 22, `+${pts}`, '#ffe478', 12);
              }
            } else if (it.k === 'boost') {
              if (dHit < 34 && bz < 18) {
                it.got = true;
                n += 25; on.score(n, true);
                sfx('whoosh', { vol: 0.55, rate: 1.4 });
                fx.burst(ix, iy, { n: 16, colours: ['#7af0ff', '#fff'], speed: 200 });
                shout(fx, W, bx, BOAT_Y - 34, 'Water Rush! +25', '#7af0ff', 13);
              }
            } else {
              // Twig or pinecone
              if (dHit < it.r + 14) {
                if (bz > 16) {
                  if (!it.hopped) {
                    it.hopped = true;
                    n += 15; on.score(n, true);
                    sfx('pop', { rate: 1.25 });
                    shout(fx, W, bx, BOAT_Y - 46, 'Splash Hop! +15', '#9dffb8', 13);
                  }
                } else if (safe <= 0) {
                  it.got = true;
                  safe = 1.6;
                  lives--;
                  on.note(hearts(lives));
                  fx.shake(9);
                  fx.burst(bx, BOAT_Y, { n: 18, colours: ['#9ee8ff', '#c99363', '#fff'], speed: 180 });
                  if (lives <= 0) { sfx('lose-gently'); over(n, 'The paper boat got a little soggy!'); }
                  else { sfx('bump'); shout(fx, W, bx, BOAT_Y - 30, 'Snagged!', '#ff9cb8', 13); }
                }
              }
            }
          }
          items = items.filter((it) => !it.got && it.d > dist - 140);
          for (const dr of drops) { dr.x -= 48 * dt; dr.y += 420 * dt; if (dr.y > H + 20) { dr.y = -20; dr.x = rnd(0, W + 80); } }
        }

        // Roof shingle backdrop
        sky(c, W, H, '#222b44', '#2e3854', '#1d263d');
        for (let row = 0; row < 15; row++) {
          const sy = ((row * 52 + dist * 0.6) % (H + 52)) - 26;
          for (let col = 0; col < 10; col++) {
            const sx = col * 54 + (row % 2 ? -24 : 0);
            box(c, sx, sy, 50, 44, 8, (row + col) % 2 ? '#343f5e' : '#2d3754');
          }
        }

        // Draw curving tin gutter and rushing water
        const leftPts = [], rightPts = [], waterL = [], waterR = [];
        for (let y = -20; y <= H + 20; y += 24) {
          const dAt = dist + (BOAT_Y - y);
          const cx = gutterCenter(dAt), hw = gutterHalf();
          leftPts.push([cx - hw - 14, y]);
          rightPts.push([cx + hw + 14, y]);
          waterL.push([cx - hw, y]);
          waterR.push([cx + hw, y]);
        }
        // Tin shell
        c.fillStyle = '#6f8199';
        c.beginPath();
        leftPts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]));
        rightPts.slice().reverse().forEach((p) => c.lineTo(p[0], p[1]));
        c.closePath(); c.fill();
        // Water channel
        c.fillStyle = '#2c7fc4';
        c.beginPath();
        waterL.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]));
        waterR.slice().reverse().forEach((p) => c.lineTo(p[0], p[1]));
        c.closePath(); c.fill();
        // Flowing water streaks
        c.strokeStyle = '#7ad4ff44'; c.lineWidth = 3; c.lineCap = 'round';
        for (let lane = -2; lane <= 2; lane++) {
          const off = lane * 40;
          const phase = ((dist * 1.15 + lane * 95) % 160);
          for (let s = -1; s < 5; s++) {
            const y0 = s * 160 + phase;
            const d0 = dist + (BOAT_Y - y0);
            const x0 = gutterCenter(d0) + off;
            const d1 = dist + (BOAT_Y - (y0 + 38));
            const x1 = gutterCenter(d1) + off;
            c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y0 + 38); c.stroke();
          }
        }
        // Bright tin rim edges
        line(c, waterL, '#b5c8de', 4);
        line(c, waterR, '#b5c8de', 4);

        // Items
        for (const it of items) {
          const iy = BOAT_Y - (it.d - dist);
          if (iy < -40 || iy > H + 40) continue;
          const ix = gutterCenter(it.d) + it.off;
          if (it.k === 'twig') {
            c.save(); c.translate(ix, iy); c.rotate(Math.sin(it.d) * 0.35);
            box(c, -26, -5, 52, 10, 5, '#6e4526');
            line(c, [[6, -2], [18, -12]], '#6e4526', 5);
            dot(c, 20, -14, 5, '#59b86c');
            c.restore();
          } else if (it.k === 'cone') {
            oval(c, ix, iy, 16, 20, '#784829', 0.2);
            oval(c, ix, iy, 11, 14, '#9c6038', 0.2);
            dot(c, ix - 4, iy - 4, 3, '#c48352');
          } else if (it.k === 'star') {
            draw(c, 'star', ix, iy, 14 + Math.sin(t * 7 + it.d) * 2, '#ffe478', t * 2);
          } else if (it.k === 'penny') {
            dot(c, ix, iy, 11, '#d98043');
            dot(c, ix, iy, 7, '#ffbc7a');
          } else if (it.k === 'boost') {
            c.strokeStyle = '#9ef4ff'; c.lineWidth = 4; c.lineCap = 'round';
            for (let k = -1; k <= 1; k++) {
              const yy = iy + k * 10 - ((t * 40) % 10);
              c.beginPath(); c.moveTo(ix - 14, yy + 6); c.lineTo(ix, yy - 6); c.lineTo(ix + 14, yy + 6); c.stroke();
            }
          }
        }

        // Paper Boat (shadow + elevated hull)
        const tilt = clamp(vx * 0.0011, -0.32, 0.32);
        const sc = 1 + bz * 0.0045;
        oval(c, bx, BOAT_Y + 12, 18 * (1 - bz * 0.002), 8, '#0c2c4d66');
        if (safe <= 0 || Math.sin(t * 28) > 0) {
          c.save(); c.translate(bx, BOAT_Y - bz); c.rotate(tilt); c.scale(sc, sc);
          // Boat wake ripples
          if (bz < 3) {
            c.strokeStyle = '#ffffff88'; c.lineWidth = 2.5;
            c.beginPath(); c.moveTo(-12, 18); c.lineTo(-24, 34); c.moveTo(12, 18); c.lineTo(24, 34); c.stroke();
          }
          // Folded paper hull
          c.fillStyle = '#ffffff'; c.strokeStyle = '#a8c8e6'; c.lineWidth = 2.5; c.lineJoin = 'round';
          c.beginPath(); c.moveTo(0, -28); c.lineTo(19, 10); c.lineTo(12, 22); c.lineTo(-12, 22); c.lineTo(-19, 10); c.closePath(); c.fill(); c.stroke();
          // Folded central sail crest
          c.fillStyle = '#e8f4ff';
          c.beginPath(); c.moveTo(0, -24); c.lineTo(8, 12); c.lineTo(0, 18); c.lineTo(-8, 12); c.closePath(); c.fill(); c.stroke();
          // Cute red stripe & eyes
          line(c, [[-11, 14], [11, 14]], '#ff6b7d', 3);
          eyes(c, 0, -3, 4.5, 2.5, clamp(vx / 300, -1, 1), -0.3, t);
          c.restore();
        }

        // Raindrops overlay
        c.strokeStyle = '#c4ecff44'; c.lineWidth = 1.8;
        c.beginPath();
        for (const dr of drops) { c.moveTo(dr.x, dr.y); c.lineTo(dr.x - 3, dr.y + dr.l); }
        c.stroke();
      },
    };
  },
};

// ---------- 4. Suitcase Stack (trunkstack)
export const trunkstack = {
  id: 'trunkstack', look: .55,
  name: 'Suitcase Stack',
  colour: '#e68c4c',
  back: '#2b1c26',
  blurb: 'Drop vintage trunks on a swaying pile',
  tip: 'Drop suitcases dead-center to calm the sway and build a Neat Stack streak!',
  how: 'Tap, click, or press Space to drop the swinging vintage suitcase from the attic rope pulley onto your pile. Use Left and Right to gently steady the balance as your tower climbs toward the rafters!',
  pad: [['left', 'right'], ['jump']],
  art: svg('<path d="M40 4v14" stroke="#d9b27c" stroke-width="3"/><rect x="20" y="18" width="40" height="22" rx="5" fill="#d95b5b" stroke="#7a2626" stroke-width="2.5"/><path d="M33 18v-4h14v4" fill="none" stroke="#ffd27d" stroke-width="3"/><rect x="14" y="44" width="52" height="26" rx="5" fill="#4f95c9" stroke="#234d70" stroke-width="2.5"/><rect x="24" y="44" width="6" height="26" fill="#ffd27d"/><rect x="50" y="44" width="6" height="26" fill="#ffd27d"/>'),
  make({ W, H, fx, on, over }) {
    const FLOOR_Y = H - 64;
    const STYLES = [
      { col: '#d95b62', strap: '#ffd27a', dark: '#8c2c34', sticker: '#7af0ff' },
      { col: '#4f96cc', strap: '#ffe28a', dark: '#27547a', sticker: '#ff9cc4' },
      { col: '#58b37b', strap: '#f2c977', dark: '#2d6b45', sticker: '#ffe26a' },
      { col: '#b86fd9', strap: '#ffe0a3', dark: '#6a3385', sticker: '#8effb3' },
      { col: '#e09143', strap: '#63381c', dark: '#8c4e18', sticker: '#fff2a6' },
    ];
    let stack = [{ x: W / 2, y: FLOOR_Y - 22, w: 156, h: 44, style: STYLES[4], off: 0 }];
    let lean = 0, leanV = 0, cam = 0, n = 0, streak = 0, lives = 3;
    let phase = 0, drop = null, fallen = [];
    let nextW = 132, nextH = 42, nextStyle = STYLES[0];

    function pickNext() {
      const count = stack.length;
      nextW = count % 5 === 0 ? 142 : clamp(rnd(94, 132) - Math.min(24, count * 1.1), 76, 134);
      nextH = rnd(36, 46);
      nextStyle = STYLES[count % STYLES.length];
    }

    function topPos() {
      const top = stack.at(-1);
      const height = FLOOR_Y - top.y;
      return {
        x: top.x + Math.sin(lean) * height * 0.42,
        y: top.y,
        w: top.w,
      };
    }

    function pulleyPos() {
      const swayAmp = Math.min(148, 102 + stack.length * 3.5);
      const px = W / 2 + Math.sin(phase) * swayAmp;
      const py = cam + 112 + Math.abs(Math.cos(phase)) * 12;
      return { x: px, y: py };
    }

    function release() {
      if (drop || this.dead) return;
      const p = pulleyPos();
      drop = { x: p.x, y: p.y + nextH * 0.5, vx: Math.cos(phase) * 28, vy: 40, w: nextW, h: nextH, style: nextStyle, rot: 0 };
      sfx('whoosh', { vol: 0.5, rate: 1.15 });
    }

    pickNext();
    on.note(hearts(lives));

    return {
      down() { release.call(this); },
      press(k) { if (k === 'jump' || k === 'down' || k === 'go') release.call(this); },
      auto() {
        if (drop) return;
        const p = pulleyPos(), tp = topPos();
        if (Math.abs(p.x - tp.x) < 11) release.call(this);
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        if (dt) {
          phase += dt * (1.75 + Math.min(1.5, stack.length * 0.065));
          // Gentle player counter-balance + physics sway
          if (keys.has('left')) leanV -= 0.75 * dt;
          if (keys.has('right')) leanV += 0.75 * dt;
          let torque = 0;
          for (let i = 1; i < stack.length; i++) torque += stack[i].off * 0.0022;
          leanV += (torque - lean * 2.1) * dt;
          leanV *= Math.pow(0.28, dt);
          lean += leanV * dt;

          // Check tower topple
          if (Math.abs(lean) > 0.34) {
            lives--;
            on.note(hearts(lives));
            fx.shake(12);
            sfx('knock', { rate: 0.85 });
            if (lives <= 0) {
              sfx('lose-gently');
              over(n, `Your suitcase stack reached ${stack.length - 1} trunks high!`);
            } else {
              // Shed top 2 trunks and steady
              for (let k = 0; k < 2 && stack.length > 1; k++) {
                const popped = stack.pop();
                fallen.push({ ...popped, vx: Math.sign(lean) * rnd(90, 160), vy: -120, vr: Math.sign(lean) * 3, rot: lean });
              }
              lean *= 0.25; leanV = 0; streak = 0;
              shout(fx, W, W / 2, cam + 220, 'Whoa! Steadied!', '#ff9cb8', 15);
            }
          }

          if (drop) {
            drop.vy += 980 * dt;
            drop.x += drop.vx * dt;
            drop.y += drop.vy * dt;
            const tp = topPos();
            const landY = tp.y - stack.at(-1).h / 2 - drop.h / 2;
            if (drop.y >= landY && drop.y <= landY + 34) {
              const dx = drop.x - tp.x;
              if (Math.abs(dx) < (tp.w + drop.w) * 0.44) {
                const neat = Math.abs(dx) < 13;
                const prevTop = stack.at(-1);
                stack.push({
                  x: prevTop.x + dx * 0.72,
                  y: landY,
                  w: drop.w,
                  h: drop.h,
                  style: drop.style,
                  off: dx,
                });
                if (neat) {
                  streak++;
                  lean *= 0.55; leanV *= 0.4;
                  const pts = 30 + streak * 5;
                  n += pts; on.score(n, true);
                  sfx('chime', { rate: 1 + Math.min(streak, 10) * 0.05 });
                  fx.burst(tp.x, landY, { n: 20, colours: ['#ffe478', '#fff', drop.style.col], shapes: ['star', 'dot'] });
                  shout(fx, W, tp.x, landY - 34, `NEAT STACK! +${pts}`, '#ffe478', 14);
                } else {
                  streak = 0;
                  leanV += dx * 0.0042;
                  n += 15; on.score(n, true);
                  sfx('piece-place', { rate: 0.95 });
                  fx.burst(drop.x, landY + drop.h / 2, { n: 8, colours: ['#ffe2a8', '#fff'], speed: 110, size: 4 });
                  shout(fx, W, drop.x, landY - 26, '+15', '#fff', 12);
                }
                drop = null;
                pickNext();
              } else {
                // Missed the top suitcase!
                fallen.push({ ...drop, vx: Math.sign(dx || 1) * 90, vr: Math.sign(dx || 1) * 2.5 });
                drop = null;
                streak = 0;
                lives--;
                on.note(hearts(lives));
                fx.shake(8);
                sfx('bump');
                if (lives <= 0) {
                  sfx('lose-gently');
                  over(n, `You stacked ${stack.length - 1} vintage suitcases!`);
                } else {
                  shout(fx, W, W / 2, cam + 230, 'Slipped off!', '#ff9cb8', 14);
                  pickNext();
                }
              }
            } else if (drop.y > cam + H + 80) {
              drop = null;
              pickNext();
            }
          }

          for (const f of fallen) { f.vy += 880 * dt; f.x += f.vx * dt; f.y += f.vy * dt; f.rot += f.vr * dt; }
          fallen = fallen.filter((f) => f.y < cam + H + 120);

          const wantCam = Math.min(0, stack.at(-1).y - 360);
          cam += (wantCam - cam) * Math.min(1, dt * 5);
        }

        // Attic backdrop
        sky(c, W, H, '#24172a', '#382436', '#4a2f34');
        // Attic wallpaper stripes & rafters scrolling with camera
        for (let y = Math.floor(cam / 160) * 160; y < cam + H + 160; y += 160) {
          const sy = y - cam;
          box(c, 0, sy, W, 14, 0, '#3a221655');
        }
        // Floorboards
        const floorScreenY = FLOOR_Y - cam;
        if (floorScreenY < H + 40) {
          box(c, 0, floorScreenY, W, H - floorScreenY + 40, 0, '#593724');
          line(c, [[0, floorScreenY], [W, floorScreenY]], '#8f5d3c', 4);
        }

        // Helper to draw a vintage suitcase
        function drawTrunk(x, y, w, h, st, rot = 0) {
          c.save(); c.translate(x, y); c.rotate(rot);
          box(c, -w / 2, -h / 2, w, h, 8, st.dark);
          box(c, -w / 2 + 2, -h / 2 + 2, w - 4, h - 5, 7, st.col);
          // Straps
          box(c, -w * 0.28, -h / 2 + 1, 9, h - 2, 2, st.strap);
          box(c, w * 0.28 - 9, -h / 2 + 1, 9, h - 2, 2, st.strap);
          // Brass corners
          for (const sx of [-1, 1]) for (const sy of [-1, 1]) dot(c, sx * (w / 2 - 5), sy * (h / 2 - 5), 4, '#ffd97d');
          // Cute travel sticker
          draw(c, 'star', 0, 0, 7, st.sticker, 0.3);
          c.restore();
        }

        // Swaying stack
        c.save();
        c.translate(W / 2, FLOOR_Y - cam);
        c.rotate(lean);
        c.translate(-W / 2, -(FLOOR_Y - cam));
        for (const s of stack) drawTrunk(s.x, s.y - cam, s.w, s.h, s.style, 0);
        c.restore();

        // Falling/dropped suitcases
        if (drop) drawTrunk(drop.x, drop.y - cam, drop.w, drop.h, drop.style, drop.rot);
        for (const f of fallen) drawTrunk(f.x, f.y - cam, f.w, f.h, f.style, f.rot);

        // Hanging rope pulley
        const p = pulleyPos();
        line(c, [[W / 2, 0], [p.x, p.y - cam]], '#d9b584', 4);
        dot(c, p.x, p.y - cam, 9, '#b87a2a');
        dot(c, p.x, p.y - cam, 4, '#ffe28a');
        if (!drop) {
          drawTrunk(p.x, p.y - cam + nextH * 0.5 + 4, nextW, nextH, nextStyle, Math.cos(phase) * 0.08);
        }

        // Balance gauge at top
        const gx = W / 2, gy = 30;
        box(c, gx - 64, gy - 6, 128, 12, 6, '#1a1019aa');
        box(c, gx - 14, gy - 6, 28, 12, 4, '#66e08a66');
        dot(c, gx + clamp(lean / 0.34, -1, 1) * 56, gy, 7, Math.abs(lean) > 0.22 ? '#ff6b7d' : '#ffe278');
        words(c, `${stack.length - 1} TRUNKS`, W / 2, 54, 14, '#ffe2a8');
      },
    };
  },
};

// ---------- 5. Button Frogs (buttonhop)
export const buttonhop = {
  id: 'buttonhop', look: .55,
  name: 'Button Frogs',
  colour: '#ff70a6',
  back: '#281d3d',
  blurb: 'Flick buttons across ribbons & spools',
  tip: 'Ride the sliding satin ribbons across the silver scissors gap to reach the pincushions!',
  how: 'Use arrow keys, swipe, or tap near your button to flick it across the attic sewing box. Dodge rolling thread spools, ride the sliding satin ribbons across the shiny tray, and land safely on all four plush pincushions!',
  pad: [['left', 'right'], ['up', 'down']],
  art: svg('<rect x="8" y="34" width="64" height="14" rx="4" fill="#ff70a6"/><rect x="16" y="54" width="48" height="14" rx="4" fill="#66d4ff"/><circle cx="40" cy="24" r="15" fill="#7dff9e" stroke="#2c8a4b" stroke-width="3"/><circle cx="35" cy="20" r="2.2" fill="#1d2350"/><circle cx="45" cy="20" r="2.2" fill="#1d2350"/><circle cx="35" cy="28" r="2.2" fill="#1d2350"/><circle cx="45" cy="28" r="2.2" fill="#1d2350"/>'),
  make({ W, H, fx, on, over }) {
    const ROWS = 11, ROW_H = 52, TOP_Y = 66;
    const rowY = (r) => TOP_Y + r * ROW_H;
    // Row 0: 4 plush pincushion goals
    // Rows 1..4: Satin ribbon river (must ride ribbons!)
    // Row 5: Safe quilted middle strip
    // Rows 6..9: Rolling thread spools (dodge spools!)
    // Row 10: Start felt strip
    const PADS = [74, 184, 296, 406];
    let round = 1, filled = [false, false, false, false], lives = 3, n = 0;
    let me = { x: W / 2, r: 10, hop: 0, fx: W / 2, fy: rowY(10), tx: W / 2, ty: rowY(10), col: '#7dff9e' };
    let lanes = [], pins = [], botCool = 0;

    function buildLanes() {
      lanes = [];
      const spdScale = 1 + (round - 1) * 0.16;
      const defs = [
        { r: 1, kind: 'ribbon', dir: 1, spd: 66 * spdScale, w: 122, count: 3, col: '#ff70a6' },
        { r: 2, kind: 'ribbon', dir: -1, spd: 82 * spdScale, w: 108, count: 3, col: '#ffd24d' },
        { r: 3, kind: 'ribbon', dir: 1, spd: 58 * spdScale, w: 126, count: 3, col: '#6bd8ff' },
        { r: 4, kind: 'ribbon', dir: -1, spd: 74 * spdScale, w: 112, count: 3, col: '#b88cff' },
        { r: 6, kind: 'spool', dir: 1, spd: 88 * spdScale, w: 54, count: 2, col: '#ff8a5c' },
        { r: 7, kind: 'spool', dir: -1, spd: 106 * spdScale, w: 50, count: 2, col: '#5ee0b8' },
        { r: 8, kind: 'spool', dir: 1, spd: 76 * spdScale, w: 56, count: 2, col: '#ffd24d' },
        { r: 9, kind: 'spool', dir: -1, spd: 92 * spdScale, w: 52, count: 2, col: '#ff6e9c' },
      ];
      for (const d of defs) {
        const items = [];
        const gap = (W + 140) / d.count;
        for (let i = 0; i < d.count; i++) items.push({ x: i * gap + rnd(-16, 16), w: d.w });
        lanes.push({ ...d, items });
      }
      pins = [];
      for (const r of [2, 3, 5, 7, 8]) pins.push({ x: rnd(60, W - 60), r, got: false });
    }

    function resetMe() {
      me = { x: W / 2, r: 10, hop: 0, fx: W / 2, fy: rowY(10), tx: W / 2, ty: rowY(10), col: pick(['#7dff9e', '#ffe066', '#ff85c0', '#7ae8ff']) };
    }

    function fail(msg) {
      lives--;
      on.note(hearts(lives));
      fx.shake(9);
      fx.burst(me.x, rowY(me.r), { n: 18, colours: [me.col, '#fff', '#ff85a8'], speed: 170 });
      if (lives <= 0) {
        sfx('lose-gently');
        over(n, `You filled ${filled.filter(Boolean).length + (round - 1) * 4} pincushions!`);
      } else {
        sfx('bump');
        shout(fx, W, me.x, rowY(me.r) - 24, msg, '#ff9cb8', 13);
        resetMe();
      }
    }

    function moveDir(d) {
      if (me.hop > 0 || this.dead) return;
      let nr = me.r, nx = me.x;
      if (d === 'up') nr = Math.max(0, me.r - 1);
      else if (d === 'down') nr = Math.min(10, me.r + 1);
      else if (d === 'left') nx = clamp(me.x - 54, 28, W - 28);
      else if (d === 'right') nx = clamp(me.x + 54, 28, W - 28);
      else return;
      if (nr === me.r && nx === me.x) return;
      me.fx = me.x; me.fy = rowY(me.r);
      me.tx = nx; me.ty = rowY(nr);
      me.r = nr; me.hop = 1;
      sfx('boing', { vol: 0.45, rate: 1.25 });
      if (d === 'up') { n += 5; on.score(n); }
    }

    const sw = swipe((d) => moveDir.call(api, d), (x, y) => {
      const dx = x - me.x, dy = y - rowY(me.r);
      if (Math.abs(dy) >= Math.abs(dx) * 0.7) moveDir.call(api, dy <= 24 ? 'up' : 'down');
      else moveDir.call(api, dx > 0 ? 'right' : 'left');
    }, 24);

    buildLanes();
    on.note(hearts(lives));

    const api = {
      down(x, y) { sw.down(x, y); },
      move(x, y) { sw.move(x, y); },
      up(x, y) { sw.up(x, y); },
      press(k) { if (k === 'jump') moveDir.call(this, 'up'); else moveDir.call(this, k); },
      auto(t) {
        if (me.hop > 0 || t < botCool) return;
        const targetPad = PADS.find((_, i) => !filled[i]) ?? W / 2;
        const nextR = me.r - 1;
        if (nextR === 0) {
          if (Math.abs(me.x - targetPad) < 34) { moveDir.call(this, 'up'); botCool = t + 0.22; }
          else { moveDir.call(this, me.x < targetPad ? 'right' : 'left'); botCool = t + 0.16; }
          return;
        }
        const ln = lanes.find((l) => l.r === nextR);
        if (!ln) { moveDir.call(this, 'up'); botCool = t + 0.18; return; }
        if (ln.kind === 'spool') {
          const danger = ln.items.some((it) => Math.abs((it.x + ln.dir * ln.spd * 0.18) - me.x) < it.w * 0.6 + 26);
          if (!danger) { moveDir.call(this, 'up'); botCool = t + 0.2; }
          else if (me.r === 10 && Math.abs(me.x - targetPad) > 40) { moveDir.call(this, me.x < targetPad ? 'right' : 'left'); botCool = t + 0.2; }
        } else {
          const safeRib = ln.items.find((it) => Math.abs((it.x + ln.dir * ln.spd * 0.15) - me.x) < it.w * 0.42);
          if (safeRib) { moveDir.call(this, 'up'); botCool = t + 0.2; }
          else if (me.r === 5) {
            const best = ln.items[0];
            if (best && Math.abs(best.x - me.x) > 40) { moveDir.call(this, me.x < best.x ? 'right' : 'left'); botCool = t + 0.16; }
          }
        }
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        if (dt) {
          for (const ln of lanes) {
            for (const it of ln.items) {
              it.x += ln.dir * ln.spd * dt;
              if (ln.dir > 0 && it.x - it.w / 2 > W + 50) it.x = -50 - it.w / 2;
              if (ln.dir < 0 && it.x + it.w / 2 < -50) it.x = W + 50 + it.w / 2;
            }
          }
          if (me.hop > 0) {
            me.hop = Math.max(0, me.hop - dt * 7.5);
            const k = 1 - me.hop;
            me.x = me.fx + (me.tx - me.fx) * k;
            if (me.hop === 0) {
              // Just landed on row me.r
              if (me.r === 0) {
                const idx = PADS.findIndex((px, i) => !filled[i] && Math.abs(me.x - px) < 40);
                if (idx >= 0) {
                  filled[idx] = true;
                  n += 50; on.score(n, true);
                  sfx('stitch', { rate: 1.1 }); sfx('chime', { vol: 0.7 });
                  fx.burst(PADS[idx], rowY(0), { n: 24, colours: [me.col, '#ffe478', '#fff'], shapes: ['star', 'dot'] });
                  shout(fx, W, PADS[idx], rowY(0) + 28, 'Cozy Cushion! +50', '#ffe478', 13);
                  if (filled.every(Boolean)) {
                    round++;
                    n += 120; on.score(n, true);
                    sfx('level-up');
                    shout(fx, W, W / 2, H / 2, `Quilt Round ${round}! +120`, '#ffe478', 18);
                    filled = [false, false, false, false];
                    buildLanes();
                  }
                  resetMe();
                } else {
                  fail('Missed the pincushion!');
                }
              }
            }
          }

          if (me.hop === 0 && !this.dead) {
            // Collect golden pins
            for (const p of pins) {
              if (!p.got && p.r === me.r && Math.abs(p.x - me.x) < 28) {
                p.got = true;
                n += 20; on.score(n, true);
                sfx('coin', { rate: 1.2 });
                fx.burst(p.x, rowY(p.r), { n: 10, colours: ['#ffe478', '#fff'] });
                shout(fx, W, p.x, rowY(p.r) - 20, '+20', '#ffe478', 12);
              }
            }
            const ln = lanes.find((l) => l.r === me.r);
            if (ln) {
              if (ln.kind === 'spool') {
                if (ln.items.some((it) => Math.abs(it.x - me.x) < it.w * 0.5 + 11)) fail('Rolled by a spool!');
              } else {
                const onRib = ln.items.find((it) => Math.abs(it.x - me.x) < it.w * 0.5 + 10);
                if (onRib) {
                  me.x += ln.dir * ln.spd * dt;
                  if (me.x < 10 || me.x > W - 10) fail('Drifted off the ribbon!');
                } else {
                  fail('Fell into the tray!');
                }
              }
            }
          }
        }

        // Quilted sewing-box background
        sky(c, W, H, '#241838', '#302048');
        // Top pincushion shelf
        box(c, 0, 28, W, 64, 0, '#442b5c');
        // Silver shiny tray under ribbons (rows 1..4)
        box(c, 0, rowY(1) - 26, W, ROW_H * 4, 0, '#1e2c4a');
        for (let r = 1; r <= 4; r++) line(c, [[0, rowY(r)], [W, rowY(r)]], '#ffffff12', 1.5);
        // Middle quilted strip (row 5)
        box(c, 0, rowY(5) - 26, W, ROW_H, 0, '#4a3566');
        c.strokeStyle = '#ffffff44'; c.lineWidth = 2; c.setLineDash([7, 7]);
        line(c, [[10, rowY(5)], [W - 10, rowY(5)]], '#ffffff44', 2); c.setLineDash([]);
        // Felt spool lanes (rows 6..9)
        box(c, 0, rowY(6) - 26, W, ROW_H * 4, 0, '#36234d');
        for (let r = 6; r <= 9; r++) {
          c.strokeStyle = '#ffffff18'; c.lineWidth = 2; c.setLineDash([10, 10]);
          line(c, [[0, rowY(r)], [W, rowY(r)]], '#ffffff18', 2);
        }
        c.setLineDash([]);
        // Start felt hem (row 10)
        box(c, 0, rowY(10) - 26, W, H - (rowY(10) - 26), 0, '#4a3566');

        // Pincushion goals
        PADS.forEach((px, i) => {
          const py = rowY(0);
          oval(c, px, py + 4, 34, 22, '#b82c4e');
          oval(c, px, py, 32, 20, '#ff4f7b');
          dot(c, px, py - 2, 5, '#ffe28a');
          if (filled[i]) draw(c, 'button', px, py - 2, 16, '#7dff9e', 0.3);
        });

        // Sliding satin ribbons & rolling thread spools
        for (const ln of lanes) {
          const y = rowY(ln.r);
          for (const it of ln.items) {
            if (ln.kind === 'ribbon') {
              box(c, it.x - it.w / 2, y - 18, it.w, 36, 10, ln.col);
              box(c, it.x - it.w / 2 + 4, y - 12, it.w - 8, 8, 4, '#ffffff44');
              c.strokeStyle = '#ffffff88'; c.lineWidth = 2; c.setLineDash([5, 5]);
              line(c, [[it.x - it.w / 2 + 8, y + 6], [it.x + it.w / 2 - 8, y + 6]], '#ffffff88', 2);
              c.setLineDash([]);
            } else {
              // Wooden thread spool
              box(c, it.x - it.w / 2, y - 16, it.w, 32, 6, ln.col);
              for (let s = -12; s <= 12; s += 8) line(c, [[it.x + s, y - 15], [it.x + s, y + 15]], '#ffffff44', 2);
              box(c, it.x - it.w / 2 - 4, y - 20, 9, 40, 4, '#c78c52');
              box(c, it.x + it.w / 2 - 5, y - 20, 9, 40, 4, '#c78c52');
            }
          }
        }

        // Golden sewing pins
        for (const p of pins) {
          if (p.got) continue;
          const py = rowY(p.r) + Math.sin(t * 5 + p.x) * 3;
          line(c, [[p.x, py - 8], [p.x, py + 12]], '#dfe8ff', 2.5);
          dot(c, p.x, py - 9, 6.5, '#ffe478');
          dot(c, p.x - 2, py - 11, 2, '#fff');
        }

        // Button frog player
        const hopArc = Math.sin(me.hop * Math.PI);
        const py = me.hop > 0 ? me.fy + (me.ty - me.fy) * (1 - me.hop) : rowY(me.r);
        oval(c, me.x, py + 12, 16, 7, '#0005');
        const sc = 1 + hopArc * 0.35;
        c.save(); c.translate(me.x, py - hopArc * 22); c.scale(sc, sc);
        dot(c, 0, 0, 18, '#1d2350');
        draw(c, 'button', 0, 0, 16, me.col, hopArc * 0.6);
        eyes(c, 0, -10, 5.5, 3.2, 0, -0.3, t);
        c.restore();
        words(c, `QUILT ${round}`, W / 2, 18, 14, '#ffd9ec');
      },
    };
    return api;
  },
};

// ---------- 6. Vinyl Hop (musicroll)
export const musicroll = {
  id: 'musicroll', look: .55,
  name: 'Vinyl Hop',
  colour: '#ff6e9c',
  back: '#1c152e',
  blurb: 'Leap dust bunnies on a spinning record',
  tip: 'You can double-jump in midair to clear tall dust stacks and snag high treble notes!',
  how: 'Run along the spinning attic vinyl disc! Tap, click, or press Space/Up to jump (tap twice to double-jump!), Left and Right to lean forward or back along the rim, and grab floating musical notes while dodging dust bunnies and vinyl scratches.',
  pad: [['left', 'right'], ['jump']],
  art: svg('<circle cx="40" cy="54" r="30" fill="#252336" stroke="#5c5678" stroke-width="3"/><circle cx="40" cy="54" r="22" fill="none" stroke="#ffffff22" stroke-width="2"/><circle cx="40" cy="54" r="11" fill="#ff6e9c"/><circle cx="40" cy="54" r="3.5" fill="#fff"/><path d="M52 14v18" stroke="#ffe478" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="47" cy="33" rx="6" ry="4.5" fill="#ffe478"/><path d="M52 14l10 4v6l-10-4z" fill="#ffe478"/><circle cx="28" cy="22" r="8" fill="#7af0ff"/><circle cx="25" cy="21" r="1.8" fill="#1d2350"/><circle cx="31" cy="21" r="1.8" fill="#1d2350"/>'),
  make({ W, H, fx, on, over }) {
    const CX = W / 2, CY = H + 110, DISC_R = 318;
    let spin = 0, rpm = 0.78, rpmLevel = 1, rpmTimer = 15;
    let pa = -Math.PI / 2 - 0.16, h = 0, vh = 0, jumps = 0, safe = 0;
    let haz = [], notes = [], n = 0, streak = 0, lives = 3, nextHaz = 0.7, nextNote = 0.3;

    function jump() {
      if (this.dead || jumps >= 2) return;
      vh = jumps === 0 ? 415 : 355;
      jumps++;
      sfx(jumps === 1 ? 'jump' : 'boing', { vol: 0.65, rate: jumps === 1 ? 1.05 : 1.3 });
      const pos = polar(pa, DISC_R + h + 16);
      fx.burst(pos.x, pos.y, { n: 8, colours: ['#7af0ff', '#ffe478', '#fff'], speed: 120, size: 4 });
    }

    function polar(a, r) { return { x: CX + Math.cos(a) * r, y: CY + Math.sin(a) * r }; }

    function spawnHazard() {
      const k = Math.random() < 0.65 ? 'dust' : 'scratch';
      haz.push({ a: -Math.PI / 2 + 0.88, k, r: k === 'dust' ? 19 : 15, wob: rnd(0, 6.28), hit: false, cleared: false });
    }

    function spawnNotes() {
      const baseH = pick([34, 88, 128]);
      const count = pick([2, 3, 4]);
      const col = pick(['#ffe478', '#7af0ff', '#ff85c0', '#8effb3']);
      for (let i = 0; i < count; i++) {
        notes.push({ a: -Math.PI / 2 + 0.85 + i * 0.11, h: baseH + Math.sin((i / (count - 1 || 1)) * Math.PI) * 28, col, got: false });
      }
    }

    spawnNotes();
    on.note(`${hearts(lives)}  33 RPM`);

    return {
      down() { jump.call(this); },
      press(k) { if (k === 'jump' || k === 'up' || k === 'go') jump.call(this); },
      auto() {
        const threat = haz.find((z) => !z.hit && z.a > pa + 0.02 && z.a < pa + 0.24);
        if (threat && h < 12) jump.call(this);
        else if (threat && h > 20 && h < 54 && vh < 40 && jumps < 2) jump.call(this);
        const hiNote = notes.find((nt) => !nt.got && nt.a > pa - 0.02 && nt.a < pa + 0.16 && nt.h > 75);
        if (hiNote && jumps === 0) jump.call(this);
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        if (dt) {
          spin -= rpm * dt;
          safe = Math.max(0, safe - dt);
          rpmTimer -= dt;
          if (rpmTimer <= 0 && rpmLevel < 3) {
            rpmLevel++;
            rpm = rpmLevel === 2 ? 1.02 : 1.24;
            rpmTimer = 18;
            sfx('level-up', { vol: 0.7 });
            const label = rpmLevel === 2 ? '45 RPM!' : '78 RPM!';
            on.note(`${hearts(lives)}  ${label.replace('!', '')}`);
            shout(fx, W, W / 2, 160, `Speed Up: ${label}`, '#ffe478', 18);
          }

          if (keys.has('left')) pa -= 0.7 * dt;
          if (keys.has('right')) pa += 0.7 * dt;
          pa = clamp(pa, -Math.PI / 2 - 0.42, -Math.PI / 2 + 0.16);
          if (keys.has('down') && h > 0) vh -= 900 * dt;

          if (h > 0 || vh > 0) {
            vh -= 1080 * dt;
            h += vh * dt;
            if (h <= 0) { h = 0; vh = 0; jumps = 0; }
          }

          nextHaz -= dt;
          if (nextHaz <= 0) { spawnHazard(); nextHaz = rnd(1.05, 1.75) / (rpm / 0.78); }
          nextNote -= dt;
          if (nextNote <= 0) { spawnNotes(); nextNote = rnd(1.2, 2.0); }

          const pPos = polar(pa, DISC_R + h + 18);

          for (const z of haz) {
            z.a -= rpm * dt;
            if (!z.cleared && z.a < pa - 0.12 && !z.hit) {
              z.cleared = true;
              n += 10; on.score(n);
            }
            if (!z.hit && safe <= 0) {
              const zPos = polar(z.a, DISC_R + (z.k === 'dust' ? 16 : 8));
              if (Math.hypot(pPos.x - zPos.x, pPos.y - zPos.y) < z.r + 14) {
                z.hit = true;
                safe = 1.5;
                streak = 0;
                lives--;
                const rpmTxt = rpmLevel === 1 ? '33 RPM' : rpmLevel === 2 ? '45 RPM' : '78 RPM';
                on.note(`${hearts(lives)}  ${rpmTxt}`);
                fx.shake(10);
                fx.burst(pPos.x, pPos.y, { n: 18, colours: ['#ff6e9c', '#d4d0e8', '#fff'], speed: 180 });
                if (lives <= 0) { sfx('lose-gently'); over(n, 'The needle skipped right off the groove!'); }
                else { sfx('bump'); shout(fx, W, pPos.x, pPos.y - 30, 'Scratch!', '#ff8fa8', 14); }
              }
            }
          }
          haz = haz.filter((z) => z.a > -Math.PI / 2 - 0.95);

          for (const nt of notes) {
            nt.a -= rpm * dt;
            if (nt.got) continue;
            const nPos = polar(nt.a, DISC_R + nt.h);
            if (Math.hypot(pPos.x - nPos.x, pPos.y - nPos.y) < 30) {
              nt.got = true;
              streak++;
              const pts = 15 + Math.min(20, (streak - 1) * 3);
              n += pts; on.score(n, true);
              sfx('chime', { rate: 0.92 + (streak % 8) * 0.08 });
              fx.burst(nPos.x, nPos.y, { n: 12, colours: [nt.col, '#fff'], shapes: ['note', 'star'], speed: 140 });
              shout(fx, W, nPos.x, nPos.y - 22, `+${pts}`, nt.col, 12);
            }
          }
          notes = notes.filter((nt) => !nt.got && nt.a > -Math.PI / 2 - 0.95);
        }

        // Cozy attic record-player backdrop
        sky(c, W, H, '#17112a', '#2b1e44', '#3d2444');
        // Warm brass turntable tonearm in top right
        dot(c, W - 44, 96, 26, '#9c6c2d');
        dot(c, W - 44, 96, 16, '#ffd27a');
        line(c, [[W - 44, 96], [W - 76, 290], [W - 102, 338]], '#e6c27a', 7);
        box(c, W - 116, 330, 26, 16, 4, '#ff6e9c');
        // Floating background music staves
        c.strokeStyle = '#ffffff14'; c.lineWidth = 2;
        for (let i = 0; i < 4; i++) line(c, [[0, 74 + i * 16], [W, 74 + i * 16]], '#ffffff14', 1.5);

        // Giant spinning vinyl disc
        c.save(); c.translate(CX, CY); c.rotate(spin);
        dot(c, 0, 0, DISC_R, '#1f1d2e');
        c.strokeStyle = '#383452'; c.lineWidth = 4;
        c.beginPath(); c.arc(0, 0, DISC_R - 2, 0, 7); c.stroke();
        // Shiny vinyl grooves
        c.strokeStyle = '#ffffff18'; c.lineWidth = 2;
        for (let r = 138; r < DISC_R - 14; r += 22) {
          c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke();
        }
        // Specular sheen wedges
        c.fillStyle = '#ffffff0d';
        c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, DISC_R - 4, -0.35, 0.2); c.closePath(); c.fill();
        c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, DISC_R - 4, Math.PI - 0.35, Math.PI + 0.2); c.closePath(); c.fill();
        // Warm red center label
        dot(c, 0, 0, 122, '#e84a77');
        dot(c, 0, 0, 108, '#ff7096');
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2;
          dot(c, Math.cos(a) * 86, Math.sin(a) * 86, 6, '#ffe478');
        }
        dot(c, 0, 0, 18, '#fff4dc');
        c.restore();

        // Musical notes above grooves
        for (const nt of notes) {
          const pos = polar(nt.a, DISC_R + nt.h + Math.sin(t * 6 + nt.a * 5) * 4);
          draw(c, 'note', pos.x, pos.y, 14, nt.col, Math.sin(t * 4 + nt.a) * 0.2);
        }

        // Hazards riding the vinyl rim
        for (const z of haz) {
          const pos = polar(z.a, DISC_R + (z.k === 'dust' ? 16 : 6));
          c.save(); c.translate(pos.x, pos.y); c.rotate(z.a + Math.PI / 2);
          if (z.k === 'dust') {
            dot(c, -8, 2, 12, '#aba6c4');
            dot(c, 8, 2, 11, '#aba6c4');
            dot(c, 0, -4, 14, '#cfcbe6');
            eyes(c, 0, -4, 4.5, 2.6, -0.5, 0, t + z.wob);
          } else {
            // Crackling red vinyl scratch spark
            c.strokeStyle = '#ff5778'; c.lineWidth = 4; c.lineCap = 'round';
            c.beginPath(); c.moveTo(-12, 4); c.lineTo(-4, -14); c.lineTo(4, -4); c.lineTo(12, -18); c.stroke();
            dot(c, 0, -6, 6 + Math.sin(t * 22) * 2, '#ffe478');
          }
          c.restore();
        }

        // Musical runner on the spinning disc
        const pPos = polar(pa, DISC_R + h + 18);
        if (safe <= 0 || Math.sin(t * 26) > 0) {
          c.save(); c.translate(pPos.x, pPos.y); c.rotate(pa + Math.PI / 2);
          const stride = h > 2 ? 0.5 : Math.sin(t * 22) * 0.5;
          // Little running legs
          line(c, [[-5, 10], [-7 + stride * 12, 20]], '#ffe478', 4);
          line(c, [[5, 10], [7 - stride * 12, 20]], '#ffe478', 4);
          // Round glowing runner body with headphones
          dot(c, 0, -2, 16, '#7af0ff');
          c.strokeStyle = '#ff6e9c'; c.lineWidth = 4;
          c.beginPath(); c.arc(0, -4, 17, Math.PI, 0); c.stroke();
          oval(c, -17, -2, 4.5, 7, '#ffe478');
          oval(c, 17, -2, 4.5, 7, '#ffe478');
          eyes(c, 3, -4, 4.5, 2.7, 0.5, 0, t);
          smile(c, 3, 2, 4.5, '#1d2350', 2);
          c.restore();
        }
      },
    };
  },
};

export const ROOM10 = [mothlamp, clockgear, paperboat, trunkstack, buttonhop, musicroll];
