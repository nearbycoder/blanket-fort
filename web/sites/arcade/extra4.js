// Room 4 — The Workshop: clockwork cogs, loose rivets, magnets, wooden parcels, blueprints and a toy crane.
import { keys, rnd, pick, clamp } from '/shared/fort.js';
import { sfx, sound } from './hush.js';
import { svg, draw, dot, oval, box, line, words, sky, eyes, smile, hearts, shout } from './bits.js';

// Helper to draw a toothed workshop cogwheel at (x, y)
function drawCog(c, x, y, r, teeth, a, body, rim, hub, t, cute = false) {
  c.save();
  c.translate(x, y);
  c.rotate(a);
  c.fillStyle = rim;
  c.beginPath();
  for (let i = 0; i < teeth * 2; i++) {
    const ang = (i / (teeth * 2)) * Math.PI * 2;
    const rr = i % 2 ? r + 6 : r - 2;
    const px = Math.cos(ang) * rr, py = Math.sin(ang) * rr;
    if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
  }
  c.closePath();
  c.fill();
  dot(c, 0, 0, r - 3, body);
  // Spokes
  c.strokeStyle = rim;
  c.lineWidth = Math.max(4, r * 0.14);
  for (let i = 0; i < 4; i++) {
    const ang = i * Math.PI * 0.5;
    c.beginPath();
    c.moveTo(Math.cos(ang) * (r * 0.25), Math.sin(ang) * (r * 0.25));
    c.lineTo(Math.cos(ang) * (r * 0.78), Math.sin(ang) * (r * 0.78));
    c.stroke();
  }
  // Cutout holes between spokes
  for (let i = 0; i < 4; i++) {
    const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
    dot(c, Math.cos(ang) * r * 0.52, Math.sin(ang) * r * 0.52, r * 0.16, '#23162b');
  }
  dot(c, 0, 0, r * 0.34, rim);
  dot(c, 0, 0, r * 0.23, hub);
  c.restore();
  if (cute) {
    eyes(c, x, y - 2, r * 0.12, Math.max(2.6, r * 0.08), 0, -0.2, t + x);
    smile(c, x, y + r * 0.06, Math.max(3, r * 0.09), '#2b1b2e', 1.8);
  }
}

// ---------- 1. Clockwork Climb
const COG_PAL = [
  ['#e8a642', '#b97524', '#ffe19c'],
  ['#d97c4a', '#9e4c26', '#ffc299'],
  ['#a8b6cc', '#6d7b94', '#e3ecfa'],
  ['#e2b94c', '#a97e1c', '#fff0b0'],
];
export const gears = {
  id: 'gears', look: .5,
  name: 'Clockwork Climb',
  colour: '#f2b038',
  back: '#261830',
  blurb: 'Hop up the spinning cogs',
  tip: 'Wait until your arrow points up toward the next cog, then leap!',
  how: 'Ride the spinning cogs up the clock tower. Tap, click, or press Space to jump outward in the direction you face. Use Left and Right to steer gently in midair. Grab golden springs and dodge rusty bolts!',
  pad: [['left', 'right'], ['jump']],
  art: svg('<circle cx="30" cy="52" r="18" fill="#e8a642" stroke="#b97524" stroke-width="5" stroke-dasharray="7 5"/><circle cx="30" cy="52" r="7" fill="#ffe19c"/><circle cx="56" cy="26" r="14" fill="#d97c4a" stroke="#9e4c26" stroke-width="4" stroke-dasharray="6 4"/><circle cx="56" cy="26" r="5" fill="#ffc299"/><circle cx="30" cy="28" r="10" fill="#7af0ff"/><circle cx="27" cy="26" r="2.2" fill="#1d2350"/><circle cx="33" cy="26" r="2.2" fill="#1d2350"/><path d="M18 22l5 4M42 22l-5 4" stroke="#ffd84a" stroke-width="3" stroke-linecap="round"/>'),
  make({ W, H, fx, on, over }) {
    let cogs = [], springs = [], me, cam = 0, topTier = 0, maxY = 520, n = 0, lives = 3, safe = 0, airSteer = 0, aimX = null, nextId = 0;

    function addCog(tier, prevX) {
      const y = 520 - tier * 118;
      const r = tier === 0 ? 52 : clamp(rnd(38, 52) - tier * 0.25, 32, 50);
      let x = tier === 0 ? W / 2 : rnd(76 + r, W - 76 - r);
      if (tier > 0 && Math.abs(x - prevX) < 65) {
        x = prevX < W / 2 ? clamp(prevX + rnd(95, 165), 80, W - 80) : clamp(prevX - rnd(95, 165), 80, W - 80);
      }
      const dir = tier % 2 ? 1 : -1;
      const spd = dir * (1.25 + Math.min(1.6, tier * 0.055)) * rnd(0.9, 1.15);
      const pal = COG_PAL[tier % COG_PAL.length];
      const bolts = [];
      if (tier >= 2) {
        const count = tier > 10 ? 2 : 1;
        const baseA = rnd(0, Math.PI * 2);
        for (let i = 0; i < count; i++) bolts.push(baseA + i * Math.PI);
      }
      const cog = { id: nextId++, tier, x, y, r, teeth: Math.round(r / 4.2), a: rnd(0, 6.28), spd, pal, bolts, visited: tier === 0 };
      cogs.push(cog);
      if (tier > 0 && tier % 3 === 0) {
        springs.push({ x: (x + prevX) / 2 + rnd(-30, 30), y: y + 55, got: false, bob: rnd(0, 6) });
      }
      return cog;
    }

    function ensureCogs() {
      if (!cogs.length) addCog(0, W / 2);
      while (cogs.at(-1).y > cam - 360) {
        const last = cogs.at(-1);
        addCog(last.tier + 1, last.x);
      }
      cogs = cogs.filter((g) => g.y < cam + H + 200);
      springs = springs.filter((s) => !s.got && s.y < cam + H + 150);
    }

    ensureCogs();
    me = { cog: cogs[0], a: -Math.PI / 2, x: cogs[0].x, y: cogs[0].y - cogs[0].r - 14, vx: 0, vy: 0, free: false, lastCog: null, spin: 0, boost: 0 };
    on.note(hearts(lives));

    function latch(cog) {
      const ang = Math.atan2(me.y - cog.y, me.x - cog.x);
      me.cog = cog;
      me.a = ang;
      me.free = false;
      me.vx = 0;
      me.vy = 0;
      me.boost = 0;
      sfx('clock-tick', { vol: 0.7, rate: 1.1 });
      fx.burst(me.x, me.y, { n: 8, colours: ['#ffe27a', '#fff'], speed: 120, size: 4 });
      if (!cog.visited) {
        cog.visited = true;
        const jumpBonus = Math.max(1, cog.tier - topTier);
        if (cog.tier > topTier) {
          const pts = jumpBonus > 1 ? 10 * jumpBonus : 5;
          topTier = cog.tier;
          n += pts;
          on.score(n, jumpBonus > 1);
          sound.chime(topTier);
          if (jumpBonus > 1) shout(fx, W, cog.x, cog.y - cam - cog.r - 16, `Big Hop! +${pts}`, '#ffe27a', 14);
        }
      }
    }

    function leap() {
      if (!me.cog) return;
      const g = me.cog;
      const nx = Math.cos(me.a), ny = Math.sin(me.a);
      const tx = -ny * Math.sign(g.spd), ty = nx * Math.sign(g.spd);
      const spd = 460;
      me.vx = nx * spd + tx * 55;
      me.vy = ny * spd + ty * 55 - 95; // generous upward hop assist
      me.lastCog = g;
      me.cog = null;
      me.free = true;
      me.leaveT = 0.14;
      sfx('jump', { vol: 0.55, rate: 1.15 });
      fx.burst(me.x, me.y, { n: 7, shapes: ['dot'], colours: ['#ffe27a', '#7af0ff'], speed: 130 });
    }

    function hurt(msg) {
      if (safe > 0) return;
      lives--;
      on.note(hearts(lives));
      fx.shake(9);
      sfx('bump', { vol: 0.8 });
      fx.burst(me.x, me.y - cam, { n: 22, shapes: ['star'], colours: ['#ff7a5c', '#ffe27a'] });
      shout(fx, W, clamp(me.x, 80, W - 80), clamp(me.y - cam - 24, 50, H - 60), msg, '#fff', 14);
      if (lives < 1) {
        over(n, topTier > 12 ? 'All the way up to the belfry!' : 'Wound down for a little nap.');
        return;
      }
      sound.bad();
      safe = 1.9;
      // Rescue onto the safest visible cog
      const best = cogs.filter((g) => g.y - cam > 80 && g.y - cam < H - 70).sort((a, b) => b.y - a.y)[0] ?? cogs[0];
      if (best) {
        me.cog = best;
        me.a = -Math.PI / 2;
        me.free = false;
        me.vx = me.vy = 0;
        me.x = best.x;
        me.y = best.y - best.r - 14;
      }
    }

    return {
      get state() { return { topTier, lives, n }; },
      press(k) { if (k === 'jump' || k === 'up' || k === 'go') leap(); },
      down(x) { aimX = x; leap(); },
      move(x) { aimX = x; },
      up() { aimX = null; },
      auto() {
        if (!me.cog) {
          const target = cogs.find((g) => g.tier === topTier + 1) ?? cogs.at(-1);
          airSteer = target ? clamp((target.x - me.x) / 60, -1, 1) : 0;
          return;
        }
        airSteer = 0;
        const g = me.cog;
        const next = cogs.find((q) => q.tier === g.tier + 1) ?? cogs.find((q) => q.y < g.y - 20);
        if (!next) return;
        const want = Math.atan2(next.y - g.y, next.x - g.x);
        const diff = Math.atan2(Math.sin(me.a - want), Math.cos(me.a - want));
        // Avoid leaping right over a rusty bolt
        if (Math.abs(diff) < 0.24) leap();
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        safe = Math.max(0, safe - dt);
        for (const g of cogs) g.a += g.spd * dt;

        if (dt) {
          if (me.cog) {
            const g = me.cog;
            me.a += g.spd * dt;
            const rr = g.r + 14;
            me.x = g.x + Math.cos(me.a) * rr;
            me.y = g.y + Math.sin(me.a) * rr;
            // Check rusty bolts on current cog
            if (safe <= 0) {
              for (const b of g.bolts) {
                const ba = g.a + b;
                const d = Math.abs(Math.atan2(Math.sin(me.a - ba), Math.cos(me.a - ba)));
                if (d < 0.24) { hurt('Clang! Rusty bolt!'); break; }
              }
            }
          } else if (me.free) {
            me.leaveT = Math.max(0, me.leaveT - dt);
            me.boost = Math.max(0, me.boost - dt);
            const steer = (keys.has('right') ? 1 : 0) - (keys.has('left') ? 1 : 0) || airSteer || (aimX !== null ? clamp((aimX - me.x) / 80, -1, 1) : 0);
            me.vx += steer * 380 * dt;
            me.vx = clamp(me.vx, -360, 360);
            me.vy += (me.boost > 0 ? 480 : 760) * dt;
            me.x += me.vx * dt;
            me.y += me.vy * dt;
            me.spin += dt * 9;
            // Bounce off tower walls cleanly
            if (me.x < 18) { me.x = 18; me.vx = Math.abs(me.vx) * 0.85; sfx('bump', { vol: 0.25 }); }
            if (me.x > W - 18) { me.x = W - 18; me.vx = -Math.abs(me.vx) * 0.85; sfx('bump', { vol: 0.25 }); }
            // Check latching onto cogs
            for (const g of cogs) {
              if (g === me.lastCog && me.leaveT > 0) continue;
              const d = Math.hypot(me.x - g.x, me.y - g.y);
              if (d < g.r + 16) {
                // Check if we hit a rusty bolt directly
                const ang = Math.atan2(me.y - g.y, me.x - g.x);
                const hitBolt = safe <= 0 && g.bolts.some((b) => Math.abs(Math.atan2(Math.sin(ang - (g.a + b)), Math.cos(ang - (g.a + b)))) < 0.28);
                if (hitBolt) { hurt('Ouch! Rusty bolt!'); break; }
                latch(g);
                break;
              }
            }
            if (me.y > cam + H + 34) hurt('Whoops! Down the chute!');
          }

          // Check golden springs
          for (const s of springs) {
            if (!s.got && Math.hypot(me.x - s.x, me.y - (s.y + Math.sin(t * 4 + s.bob) * 5)) < 26) {
              s.got = true;
              n += 15;
              on.score(n, true);
              sfx('boing', { vol: 0.7 });
              sfx('star', { vol: 0.5 });
              fx.burst(s.x, s.y - cam, { n: 22, shapes: ['star'], colours: ['#ffe27a', '#fff'], speed: 240 });
              shout(fx, W, s.x, s.y - cam - 20, 'Golden Spring! +15', '#ffe27a', 14);
              me.cog = null;
              me.free = true;
              me.vy = -560;
              me.vx *= 0.4;
              me.boost = 0.55;
            }
          }

          maxY = Math.min(maxY, me.y);
          const wantCam = Math.min(0, me.y - H * 0.58);
          cam += (wantCam - cam) * Math.min(1, dt * 5);
          ensureCogs();
        }

        // Background: warm clock tower interior
        sky(c, W, H, '#1e1228', '#331e3f', '#442848');
        // Huge wooden planks & brass pipes on walls
        c.fillStyle = '#180d20';
        c.fillRect(0, 0, 14, H);
        c.fillRect(W - 14, 0, 14, H);
        c.fillStyle = '#6b4730';
        c.fillRect(10, 0, 5, H);
        c.fillRect(W - 15, 0, 5, H);
        // Giant slow pendulum silhouette in background
        const pa = Math.sin(t * 1.1) * 0.32;
        c.save();
        c.translate(W / 2, -40);
        c.rotate(pa);
        c.fillStyle = '#ffffff0c';
        c.fillRect(-5, 0, 10, 440);
        dot(c, 0, 440, 44, '#ffffff10');
        c.restore();
        // Faint decorative clock face rings scrolling slowly
        const bgOff = ((-cam * 0.25) % 320 + 320) % 320;
        c.strokeStyle = '#ffffff0d';
        c.lineWidth = 3;
        for (let gy = bgOff - 160; gy < H + 160; gy += 320) {
          c.beginPath(); c.arc(W / 2, gy, 140, 0, 7); c.stroke();
          for (let i = 0; i < 12; i++) {
            const ang = i * Math.PI / 6;
            line(c, [[W / 2 + Math.cos(ang) * 124, gy + Math.sin(ang) * 124], [W / 2 + Math.cos(ang) * 138, gy + Math.sin(ang) * 138]], '#ffffff12', 3);
          }
        }

        // Draw cogs & rusty bolts
        for (const g of cogs) {
          const sy = g.y - cam;
          if (sy < -90 || sy > H + 90) continue;
          drawCog(c, g.x, sy, g.r, g.teeth, g.a, g.pal[0], g.pal[1], g.pal[2], t, g.r > 40);
          for (const b of g.bolts) {
            const ba = g.a + b;
            const bx = g.x + Math.cos(ba) * (g.r + 7), by = sy + Math.sin(ba) * (g.r + 7);
            c.save();
            c.translate(bx, by);
            c.rotate(ba + Math.PI / 2);
            box(c, -8, -7, 16, 8, 3, '#9c3a28');
            box(c, -4, 0, 8, 10, 2, '#73261a');
            dot(c, -3, -3, 1.8, '#ff9d7a');
            c.restore();
          }
        }

        // Draw golden springs
        for (const s of springs) {
          if (s.got) continue;
          const sy = s.y - cam + Math.sin(t * 4 + s.bob) * 5;
          c.save();
          c.translate(s.x, sy);
          dot(c, 0, 0, 18, '#ffe27a30');
          c.strokeStyle = '#ffd23a';
          c.lineWidth = 4;
          c.lineCap = 'round';
          c.beginPath();
          for (let i = 0; i < 4; i++) {
            c.moveTo(-10, -10 + i * 7);
            c.lineTo(10, -6 + i * 7);
          }
          c.stroke();
          draw(c, 'star', 0, -16, 6, '#fff4b0', t * 3);
          c.restore();
        }

        // Aim arrow while perched on a cog
        if (me.cog) {
          const sy = me.y - cam;
          const nx = Math.cos(me.a), ny = Math.sin(me.a);
          const ax = me.x + nx * 24, ay = sy + ny * 24;
          c.strokeStyle = '#7af0ffaa';
          c.lineWidth = 3;
          c.setLineDash([4, 4]);
          line(c, [[me.x + nx * 12, sy + ny * 12], [ax + nx * 16, ay + ny * 16]], '#7af0ffcc', 3);
          c.setLineDash([]);
          dot(c, ax + nx * 18, ay + ny * 18, 4.5, '#7af0ff');
        }

        // Draw wind-up tin hero
        if (safe <= 0 || Math.sin(t * 28) > -0.3) {
          const sy = me.y - cam;
          c.save();
          c.translate(me.x, sy);
          c.rotate(me.cog ? me.a + Math.PI / 2 : me.spin);
          // Wind-up key on back
          c.save();
          c.translate(0, 13);
          c.scale(Math.cos(t * 10), 1);
          c.strokeStyle = '#ffd23a';
          c.lineWidth = 3;
          c.beginPath(); c.arc(-5, 4, 4, 0, 7); c.arc(5, 4, 4, 0, 7); c.stroke();
          c.restore();
          // Cute round tin body
          dot(c, 0, 0, 14, '#5ec8ff');
          oval(c, -4, -5, 5, 3, '#bff4ff', -0.4);
          // Little brass ears
          dot(c, -10, -10, 5, '#ffd23a');
          dot(c, 10, -10, 5, '#ffd23a');
          eyes(c, 0, -2, 4.5, 3.2, 0, -0.3, t);
          smile(c, 0, 4, 3.5, '#1d2350', 2);
          c.restore();
        }
      },
    };
  },
};

// ---------- 2. Rivet Pop
export const rivet = {
  id: 'rivet', look: .5,
  name: 'Rivet Pop',
  colour: '#ff8a4c',
  back: '#1d4c68',
  blurb: 'Hammer loose ship rivets!',
  tip: 'Hit a rivet right when the brass ring shrinks to the cap for double points!',
  how: 'Loose rivets pop out of the steamship hull! Tap or click them to hammer them back in before they burst a leak. Avoid red-hot steam vents! Keyboard: arrow keys move the mallet, Space hammers.',
  pad: [['left', 'right', 'up', 'down'], ['jump']],
  art: svg('<rect x="8" y="14" width="64" height="52" rx="10" fill="#3a7a96" stroke="#1e4960" stroke-width="4"/><circle cx="24" cy="30" r="7" fill="#ffd23a"/><circle cx="56" cy="30" r="7" fill="#ffd23a"/><circle cx="24" cy="52" r="7" fill="#d99438"/><circle cx="56" cy="52" r="7" fill="#ff5f5f"/><g transform="translate(48 22) rotate(32)"><rect x="-12" y="-8" width="24" height="12" rx="4" fill="#d9534f"/><rect x="-3" y="4" width="6" height="24" rx="3" fill="#e8b878"/></g>'),
  make({ W, H, fx, on, over }) {
    const COLS = 4, ROWS = 4, OX = 68, OY = 132, DX = 114, DY = 108;
    const slots = Array.from({ length: 16 }, (_, i) => ({
      i, gx: i % COLS, gy: Math.floor(i / COLS),
      x: OX + (i % COLS) * DX, y: OY + Math.floor(i / COLS) * DY,
      state: 'in', // 'in', 'pop', 'gold', 'hot', 'leak'
      prog: 0, dur: 2.2, bonk: 0,
    }));
    let n = 0, lives = 5, combo = 0, wave = 1, fixed = 0, spawnT = 0.7, cur = 5, mallet = null, water = 0;
    on.note(hearts(lives));

    const popOne = () => {
      const idle = slots.filter((s) => s.state === 'in');
      if (!idle.length) return;
      const s = pick(idle);
      const roll = Math.random();
      s.state = roll < 0.14 ? 'gold' : roll < 0.30 && wave > 1 ? 'hot' : 'pop';
      s.prog = 0;
      s.dur = Math.max(1.15, (s.state === 'gold' ? 1.85 : 2.55) - wave * 0.11);
      sfx(s.state === 'hot' ? 'whoosh' : 'pop', { vol: 0.35, rate: s.state === 'gold' ? 1.4 : 0.95 });
    };

    function whack(idx) {
      const s = slots[idx];
      if (!s) return;
      cur = idx;
      mallet = { x: s.x, y: s.y, t: 0.22 };
      if (s.state === 'in' || s.state === 'leak') {
        sfx('knock', { vol: 0.3, rate: 0.8 });
        s.bonk = 0.4;
        return;
      }
      if (s.state === 'hot') {
        s.state = 'in';
        combo = 0;
        lives--;
        on.note(hearts(lives));
        sfx('bump', { vol: 0.8 });
        fx.shake(8);
        fx.burst(s.x, s.y, { n: 20, shapes: ['dot'], colours: ['#ff5f5f', '#fff'], speed: 220 });
        shout(fx, W, s.x, s.y - 26, 'Hot steam! Ouch!', '#ff9a7a', 14);
        if (lives < 1) over(n, 'The boiler blew its top! Time for dry socks.');
        else sound.bad();
        return;
      }
      // Sweet spot is when prog is between 0.48 and 0.85
      const perfect = s.prog >= 0.45 && s.prog <= 0.88;
      const gold = s.state === 'gold';
      s.state = 'in';
      s.bonk = 1;
      combo++;
      fixed++;
      const mult = Math.min(5, 1 + Math.floor(combo / 4));
      const pts = (gold ? 20 : perfect ? 10 : 5) * mult;
      n += pts;
      on.score(n, perfect || gold);
      if (gold && lives < 5) { lives++; on.note(hearts(lives)); }
      sfx(gold ? 'power-up' : perfect ? 'bumper' : 'hit', { vol: 0.65, rate: 1 + Math.min(combo, 14) * 0.03 });
      fx.burst(s.x, s.y, { n: perfect || gold ? 18 : 9, shapes: ['star', 'dot'], colours: gold ? ['#ffe27a', '#fff'] : ['#ffd23a', '#7af0ff'], speed: 210 });
      if (gold) shout(fx, W, s.x, s.y - 28, `Golden Bolt! +${pts}`, '#ffe27a', 14);
      else if (perfect) shout(fx, W, s.x, s.y - 24, combo > 3 ? `CLANG ×${mult}! +${pts}` : `CLANG! +${pts}`, '#ffe27a', 13);
      else shout(fx, W, s.x, s.y - 20, `+${pts}`, '#fff', 11);

      const nextWave = 1 + Math.floor(fixed / 10);
      if (nextWave > wave) {
        wave = nextWave;
        sfx('level-up');
        fx.words(W / 2, 74, `Full Steam! Wave ${wave}`, '#ffe27a', 20);
      }
    }

    return {
      get state() { return { n, lives, combo, wave, fixed }; },
      down(x, y) {
        let best = -1, bestD = 56;
        for (const s of slots) {
          const d = Math.hypot(x - s.x, y - s.y);
          if (d < bestD) { bestD = d; best = s.i; }
        }
        if (best >= 0) whack(best);
      },
      hover(x, y) {
        let best = -1, bestD = 62;
        for (const s of slots) {
          const d = Math.hypot(x - s.x, y - s.y);
          if (d < bestD) { bestD = d; best = s.i; }
        }
        if (best >= 0) cur = best;
      },
      press(k) {
        const gx = cur % COLS, gy = Math.floor(cur / COLS);
        if (k === 'left') cur = gy * COLS + ((gx + COLS - 1) % COLS);
        else if (k === 'right') cur = gy * COLS + ((gx + 1) % COLS);
        else if (k === 'up') cur = ((gy + ROWS - 1) % ROWS) * COLS + gx;
        else if (k === 'down') cur = ((gy + 1) % ROWS) * COLS + gx;
        else if (k === 'jump' || k === 'go') whack(cur);
      },
      auto(t) {
        if ((this.cd ?? 0) > t) return;
        const ready = slots.filter((s) => (s.state === 'pop' || s.state === 'gold') && s.prog > 0.56).sort((a, b) => b.prog - a.prog)[0];
        if (ready) {
          whack(ready.i);
          this.cd = t + 0.16;
        }
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        if (dt) {
          spawnT -= dt;
          const active = slots.filter((s) => s.state !== 'in').length;
          if (spawnT <= 0 && active < Math.min(7, 2 + Math.floor(wave * 0.7))) {
            popOne();
            spawnT = Math.max(0.38, 1.15 - wave * 0.08) * rnd(0.8, 1.15);
          }
          for (const s of slots) {
            s.bonk = Math.max(0, s.bonk - dt * 4);
            if (s.state === 'pop' || s.state === 'gold' || s.state === 'hot') {
              s.prog += dt / s.dur;
              if (s.prog >= 1) {
                if (s.state === 'hot') {
                  s.state = 'in';
                } else {
                  s.state = 'leak';
                  s.prog = 1.4;
                  combo = 0;
                  lives--;
                  on.note(hearts(lives));
                  sfx('splash', { vol: 0.55 });
                  fx.shake(7);
                  fx.burst(s.x, s.y, { n: 18, shapes: ['dot'], colours: ['#7af0ff', '#fff'], speed: 200 });
                  shout(fx, W, s.x, s.y - 24, 'Popped! A leak!', '#9ff0ff', 13);
                  if (lives < 1) {
                    over(n, fixed > 25 ? 'Chief Engineer of the Tub Fleet!' : 'Glug glug! Fetch the sponge!');
                    break;
                  } else sound.bad();
                }
              }
            } else if (s.state === 'leak') {
              s.prog -= dt;
              if (s.prog <= 0) s.state = 'in';
            }
          }
          if (mallet) { mallet.t -= dt; if (mallet.t <= 0) mallet = null; }
          water += ((5 - lives) * 26 - water) * Math.min(1, dt * 4);
        }

        // Steamship hull background
        sky(c, W, H, '#255a78', '#1b435c', '#143247');
        // Top brass deck railing & sky peek
        box(c, 0, 0, W, 62, 0, '#7ccff5');
        dot(c, 420, 26, 22, '#fff2a8');
        draw(c, 'cloud', (t * 14) % (W + 120) - 60, 24, 16, '#fff');
        box(c, 0, 56, W, 16, 0, '#b97524');
        box(c, 0, 62, W, 6, 0, '#e8a642');
        // Hull steel plates
        for (let r = 0; r < ROWS; r++) {
          for (let col = 0; col < COLS; col++) {
            const px = OX + col * DX - 51, py = OY + r * DY - 48;
            box(c, px, py, 102, 96, 12, (r + col) % 2 ? '#2f6f8e' : '#35799a');
            c.strokeStyle = '#183f56';
            c.lineWidth = 3;
            c.beginPath(); c.roundRect(px, py, 102, 96, 12); c.stroke();
            // Corner tiny decorative bolts
            for (const [bx, by] of [[px + 10, py + 10], [px + 92, py + 10], [px + 10, py + 86], [px + 92, py + 86]]) {
              dot(c, bx, by, 2.5, '#1d4b64');
            }
          }
        }

        // Draw slots / rivets
        for (const s of slots) {
          const sel = s.i === cur;
          if (sel) {
            c.strokeStyle = '#ffe27a88';
            c.lineWidth = 3;
            c.setLineDash([6, 4]);
            c.beginPath(); c.arc(s.x, s.y, 38, 0, 7); c.stroke();
            c.setLineDash([]);
          }
          // Recessed socket
          dot(c, s.x, s.y, 24, '#153447');
          dot(c, s.x, s.y, 19, '#1f4961');

          if (s.state === 'in') {
            const sq = 1 - s.bonk * 0.25;
            c.save(); c.translate(s.x, s.y); c.scale(sq, sq);
            dot(c, 0, 0, 14, '#7d9cb0');
            dot(c, -4, -4, 4.5, '#b6d0e0');
            c.restore();
          } else if (s.state === 'pop' || s.state === 'gold') {
            const lift = Math.sin(Math.min(1, s.prog * 1.4) * Math.PI * 0.5) * 16;
            const wob = Math.sin(t * 36 + s.i) * (s.prog > 0.65 ? 3 : 1);
            const gold = s.state === 'gold';
            // Timing ring shrinking toward rivet cap
            const ringR = 17 + (1 - s.prog) * 32;
            const inSweet = s.prog >= 0.45 && s.prog <= 0.88;
            c.strokeStyle = inSweet ? '#7dff9b' : gold ? '#ffe27a' : '#ffcf6e';
            c.lineWidth = inSweet ? 4.5 : 3;
            c.beginPath(); c.arc(s.x, s.y, ringR, 0, 7); c.stroke();
            // Rivet shaft & popping head
            box(c, s.x - 9 + wob, s.y - lift, 18, lift + 8, 4, gold ? '#c98816' : '#9c6222');
            dot(c, s.x + wob, s.y - lift, 17, gold ? '#ffe24a' : '#f2a83b');
            dot(c, s.x - 5 + wob, s.y - lift - 5, 5.5, '#fff4c8');
            if (gold) draw(c, 'star', s.x + wob, s.y - lift, 7, '#fff', t * 3);
            else {
              eyes(c, s.x + wob, s.y - lift - 1, 5, 2.8, 0, -0.3, t + s.i);
              oval(c, s.x + wob, s.y - lift + 6, 3, 3.5, '#2b1810');
            }
          } else if (s.state === 'hot') {
            const pulse = 1 + Math.sin(t * 20) * 0.1;
            dot(c, s.x, s.y, 21 * pulse, '#ff4d4d');
            dot(c, s.x, s.y, 13 * pulse, '#ffaa44');
            // Steam puffs
            for (let k = 0; k < 3; k++) {
              const py = s.y - 14 - ((t * 40 + k * 14) % 36);
              c.globalAlpha = 0.7;
              dot(c, s.x + Math.sin(t * 8 + k) * 9, py, 8 - k, '#fff');
              c.globalAlpha = 1;
            }
            words(c, 'HOT!', s.x, s.y + 2, 11, '#fff');
          } else if (s.state === 'leak') {
            dot(c, s.x, s.y, 14, '#0f2536');
            for (let k = 0; k < 4; k++) {
              const ang = -Math.PI / 2 + Math.sin(t * 12 + k) * 0.6;
              const d2 = ((t * 80 + k * 12) % 34);
              dot(c, s.x + Math.cos(ang) * d2, s.y + Math.sin(ang) * d2, 4.5, '#8ff4ff');
            }
          }
        }

        // Toy mallet whack animation
        if (mallet) {
          const p = mallet.t / 0.22;
          c.save();
          c.translate(mallet.x + 28, mallet.y + 22);
          c.rotate(-0.9 * (1 - Math.sin(p * Math.PI)));
          box(c, -6, -42, 12, 48, 5, '#e8b878');
          box(c, -22, -56, 44, 22, 8, '#e4566a');
          box(c, -22, -56, 10, 22, 5, '#ffe27a');
          box(c, 12, -56, 10, 22, 5, '#ffe27a');
          c.restore();
        }

        // Rising tub water at bottom
        const wy = H - 36 - water;
        c.fillStyle = '#3fb8f0cc';
        c.beginPath();
        c.moveTo(0, H);
        for (let x = 0; x <= W; x += 24) c.lineTo(x, wy + Math.sin(x * 0.04 + t * 4) * 6);
        c.lineTo(W, H);
        c.fill();
        if (combo > 1) words(c, `Combo ×${Math.min(5, 1 + Math.floor(combo / 4))}`, W / 2, H - 18, 16, '#fff');
      },
    };
  },
};

// ---------- 3. Magnet Dash
export const magnet = {
  id: 'magnet', look: .5,
  name: 'Magnet Dash',
  colour: '#ff5c6c',
  back: '#141e44',
  blurb: 'Flip N and S to slingshot!',
  tip: 'Opposites attract! Flip polarity to curve around magnets and grab brass screws.',
  how: 'Tap, click, or press Space to flip your marble between North (red) and South (blue). Opposite magnets pull you in, same magnets push you away! Pass through magnet gates, grab screws, and dodge purple zap coils.',
  pad: null,
  art: svg('<path d="M18 18v26a22 22 0 0 0 44 0V18h-12v26a10 10 0 0 1-20 0V18z" fill="#ff5c6c"/><path d="M40 66a22 22 0 0 0 22-22V18H50v26a10 10 0 0 1-10 10z" fill="#4fa8ff"/><rect x="18" y="14" width="12" height="9" rx="2" fill="#e6eefc"/><rect x="50" y="14" width="12" height="9" rx="2" fill="#e6eefc"/><circle cx="40" cy="36" r="9" fill="#ffd23a"/><circle cx="37" cy="34" r="3" fill="#fff"/>'),
  make({ W, H, fx, on, over }) {
    let pol = 1; // 1 = North (red), -1 = South (blue)
    let x = W / 2, y = 440, vx = 0, vy = -150, cam = 0, dist = 0, n = 0, lives = 3, safe = 1.5, combo = 0, flipAnim = 0;
    let mags = [], screws = [], zaps = [], nextY = 260, wave = 0, trail = [];
    on.note(hearts(lives));

    function spawnRow() {
      wave++;
      const yy = nextY;
      const side = wave % 2 ? -1 : 1;
      const p1 = pick([1, -1]);
      if (wave % 3 === 0) {
        // Twin magnet gate with brass screw & gold bolt between
        const gx = rnd(140, W - 140);
        mags.push({ x: gx - 88, y: yy, p: p1, r: 22 });
        mags.push({ x: gx + 88, y: yy, p: -p1, r: 22 });
        screws.push({ x: gx, y: yy, gold: true, got: false, bob: rnd(0, 6) });
        screws.push({ x: gx, y: yy - 42, gold: false, got: false, bob: rnd(0, 6) });
      } else {
        const mx = side < 0 ? rnd(95, 185) : rnd(W - 185, W - 95);
        mags.push({ x: mx, y: yy, p: p1, r: 24 });
        // Arc of screws around the magnet
        for (let i = -1; i <= 1; i++) {
          screws.push({ x: clamp(mx - side * 78, 56, W - 56), y: yy + i * 36, gold: false, got: false, bob: i });
        }
        // Zap coil on opposite side on wave > 2
        if (wave > 2 && Math.random() < 0.72) {
          zaps.push({ x: side < 0 ? rnd(W - 140, W - 62) : rnd(62, 140), y: yy - rnd(20, 75), r: 17, ph: rnd(0, 6) });
        }
      }
      nextY -= Math.max(155, 205 - wave * 1.4);
    }

    while (nextY > -400) spawnRow();

    function flip() {
      pol = -pol;
      flipAnim = 1;
      sfx('click-switch', { vol: 0.55, rate: pol > 0 ? 1.25 : 0.88 });
      fx.burst(x, y - cam, { n: 8, shapes: ['ring', 'dot'], colours: [pol > 0 ? '#ff6f7d' : '#5fc8ff', '#fff'], speed: 120, gravity: 0, life: 0.4 });
    }

    function forceAt(px, py, p) {
      let ax = 0, ay = 0;
      for (const m of mags) {
        const dx = m.x - px, dy = m.y - py;
        const d2 = dx * dx + dy * dy;
        if (d2 > 235 * 235 || d2 < 100) continue;
        const d = Math.sqrt(d2);
        // Opposite signs attract (+1), same signs repel (-1)
        const sign = p !== m.p ? 1 : -1;
        const strength = (1 - d / 235) * 760;
        ax += (dx / d) * strength * sign;
        ay += (dy / d) * strength * sign * 0.45;
      }
      return [ax, ay];
    }

    return {
      get state() { return { n, lives, pol, wave }; },
      down: flip,
      press(k) { if (k === 'jump' || k === 'up' || k === 'go') flip(); },
      auto(t) {
        if ((this.cd ?? 0) > t) return;
        // Compare 0.35s lookahead for current pol vs flipped pol
        const scorePol = (testP) => {
          let tx = x, ty = y, tvx = vx, tvy = vy, sc = 0;
          for (let i = 0; i < 6; i++) {
            const [ax, ay] = forceAt(tx, ty, testP);
            tvx = clamp(tvx + ax * 0.07, -280, 280);
            tvy = clamp(tvy + (ay - 220) * 0.07, -270, -110);
            tx += tvx * 0.07;
            ty += tvy * 0.07;
            if (tx < 42 || tx > W - 42) sc -= 80;
            for (const z of zaps) { const d = Math.hypot(tx - z.x, ty - z.y); if (d < 62) sc -= (62 - d) * 8; }
            for (const m of mags) { const d = Math.hypot(tx - m.x, ty - m.y); if (d < 34) sc -= 50; }
            for (const s of screws) if (!s.got) { const d = Math.hypot(tx - s.x, ty - s.y); if (d < 120) sc += (120 - d) * (s.gold ? 0.6 : 0.3); }
          }
          return sc;
        };
        if (scorePol(-pol) > scorePol(pol) + 18) {
          flip();
          this.cd = t + 0.25;
        }
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        safe = Math.max(0, safe - dt);
        flipAnim = Math.max(0, flipAnim - dt * 5);

        if (dt) {
          const [ax, ay] = forceAt(x, y, pol);
          const nudge = ((keys.has('right') ? 1 : 0) - (keys.has('left') ? 1 : 0)) * 220;
          const targetVy = -Math.min(250, 150 + dist * 0.008);
          vx += (ax + nudge - vx * 1.1) * dt;
          vy += (ay + (targetVy - vy) * 2.8) * dt;
          vx = clamp(vx, -300, 300);
          vy = clamp(vy, -300, -90);
          x += vx * dt;
          y += vy * dt;
          dist += -vy * dt;

          // Side rubber rails
          if (x < 24) { x = 24; vx = Math.abs(vx) * 0.8 + 40; sfx('bounce', { vol: 0.35 }); }
          if (x > W - 24) { x = W - 24; vx = -Math.abs(vx) * 0.8 - 40; sfx('bounce', { vol: 0.35 }); }

          // Gentle bounce off magnet orb bodies
          for (const m of mags) {
            const dx = x - m.x, dy = y - m.y, d = Math.hypot(dx, dy);
            if (d < m.r + 14 && d > 0.1) {
              const nx = dx / d, ny = dy / d;
              x = m.x + nx * (m.r + 15);
              y = m.y + ny * (m.r + 15);
              vx = nx * 190;
              vy = Math.min(-110, ny * 190);
              sfx('bumper', { vol: 0.45, rate: 1.1 });
            }
          }

          // Collect screws
          for (const s of screws) {
            if (!s.got && Math.hypot(x - s.x, y - s.y) < 28) {
              s.got = true;
              combo++;
              const pts = (s.gold ? 10 : 3) + Math.min(5, Math.floor(combo / 5));
              n += pts;
              on.score(n, s.gold);
              sfx(s.gold ? 'star' : 'coin', { vol: 0.5, rate: 1 + Math.min(combo, 15) * 0.03 });
              fx.burst(s.x, s.y - cam, { n: s.gold ? 18 : 9, shapes: ['star', 'dot'], colours: ['#ffe27a', '#fff'], speed: 180 });
              if (s.gold) shout(fx, W, s.x, s.y - cam - 20, `Magnet Gate! +${pts}`, '#ffe27a', 13);
            }
          }

          // Zap coils
          if (safe <= 0) {
            for (const z of zaps) {
              if (Math.hypot(x - z.x, y - z.y) < z.r + 12) {
                lives--;
                combo = 0;
                on.note(hearts(lives));
                safe = 1.9;
                fx.shake(10);
                sfx('bump', { vol: 0.8 });
                fx.burst(x, y - cam, { n: 24, shapes: ['star'], colours: ['#c87aff', '#fff'], speed: 260 });
                shout(fx, W, clamp(x, 80, W - 80), y - cam - 26, 'Bzzzt! Static shock!', '#e0b0ff', 14);
                vx = x < z.x ? -220 : 220;
                if (lives < 1) over(n, 'Your hair is standing straight up!');
                else sound.bad();
                break;
              }
            }
          }

          cam = y - H * 0.68;
          while (nextY > cam - 260) spawnRow();
          mags = mags.filter((m) => m.y < cam + H + 120);
          screws = screws.filter((s) => !s.got && s.y < cam + H + 80);
          zaps = zaps.filter((z) => z.y < cam + H + 80);
          trail.push({ x, y, pol });
          if (trail.length > 18) trail.shift();
        }

        // Background: dark workshop magnetic grid
        sky(c, W, H, '#0f1636', '#182552', '#1d2d63');
        const gOff = ((-cam) % 48 + 48) % 48;
        c.strokeStyle = '#ffffff0d';
        c.lineWidth = 1.5;
        for (let gx = 48; gx < W; gx += 48) line(c, [[gx, 0], [gx, H]], '#ffffff0a', 1.5);
        for (let gy = gOff; gy < H; gy += 48) line(c, [[0, gy], [W, gy]], '#ffffff0a', 1.5);
        // Side rails
        box(c, 0, 0, 12, H, 0, '#2e4178');
        box(c, W - 12, 0, 12, H, 0, '#2e4178');

        // Magnetic field lines between marble & nearby magnets
        for (const m of mags) {
          const sy = m.y - cam;
          if (sy < -80 || sy > H + 80) continue;
          const d = Math.hypot(x - m.x, y - m.y);
          if (d < 235) {
            const attract = pol !== m.p;
            c.strokeStyle = attract ? '#7dffb080' : '#ff9a7a70';
            c.lineWidth = 2 + (1 - d / 235) * 3;
            c.setLineDash(attract ? [8, 6] : [3, 6]);
            c.lineDashOffset = (attract ? -1 : 1) * t * 48;
            line(c, [[x, y - cam], [m.x, sy]], c.strokeStyle, c.lineWidth);
            c.setLineDash([]);
          }
          // Magnet orb
          const col = m.p > 0 ? '#ff5c6c' : '#4fa8ff';
          const ring = m.p > 0 ? '#ff9aa430' : '#8fd2ff30';
          dot(c, m.x, sy, m.r + 12 + Math.sin(t * 5 + m.y) * 3, ring);
          dot(c, m.x, sy, m.r, col);
          dot(c, m.x - 5, sy - 6, m.r * 0.3, '#ffffff55');
          words(c, m.p > 0 ? 'N' : 'S', m.x, sy + 1, 18, '#fff');
        }

        // Brass screws
        for (const s of screws) {
          const sy = s.y - cam + Math.sin(t * 5 + s.bob) * 3;
          if (sy < -30 || sy > H + 30) continue;
          c.save(); c.translate(s.x, sy);
          if (s.gold) dot(c, 0, 0, 17, '#ffe27a35');
          box(c, -4, -1, 8, 12, 2, s.gold ? '#e8a620' : '#b88642');
          dot(c, 0, -4, s.gold ? 10 : 8, s.gold ? '#ffe24a' : '#e8be6a');
          line(c, [[-5, -4], [5, -4]], '#7a5218', 2.4);
          c.restore();
        }

        // Zap coils
        for (const z of zaps) {
          const sy = z.y - cam;
          if (sy < -40 || sy > H + 40) continue;
          dot(c, z.x, sy, z.r + 7 + Math.sin(t * 18 + z.ph) * 3, '#c87aff40');
          dot(c, z.x, sy, z.r, '#7a3eb8');
          dot(c, z.x, sy, z.r * 0.55, '#e8c4ff');
          for (let i = 0; i < 4; i++) {
            const ang = t * 5 + i * 1.57 + z.ph;
            line(c, [[z.x + Math.cos(ang) * 10, sy + Math.sin(ang) * 10], [z.x + Math.cos(ang) * 24, sy + Math.sin(ang) * 24]], '#ffe27a', 2.5);
          }
        }

        // Marble trail
        for (let i = 0; i < trail.length; i++) {
          const tr = trail[i];
          c.globalAlpha = (i / trail.length) * 0.35;
          dot(c, tr.x, tr.y - cam, 4 + (i / trail.length) * 9, tr.pol > 0 ? '#ff6f7d' : '#5fc8ff');
        }
        c.globalAlpha = 1;

        // Player steel marble
        if (safe <= 0 || Math.sin(t * 26) > -0.3) {
          const sy = y - cam;
          const col = pol > 0 ? '#ff5c6c' : '#4fa8ff';
          dot(c, x, sy, 19 + flipAnim * 10, col + '44');
          dot(c, x, sy, 15, col);
          dot(c, x - 4, sy - 5, 5, '#ffffff80');
          words(c, pol > 0 ? 'N' : 'S', x, sy + 1, 14, '#fff');
        }

        // Polarity pill indicator at bottom
        box(c, W / 2 - 74, H - 40, 148, 28, 14, '#00000055');
        words(c, pol > 0 ? 'NORTH  (Tap to flip)' : 'SOUTH  (Tap to flip)', W / 2, H - 25, 12, pol > 0 ? '#ff9aa4' : '#9ed8ff');
      },
    };
  },
};

// ---------- 4. Parcel Panic
const CHUTES = [
  { id: 0, name: 'RED', col: '#ff5c77', dark: '#c4324e', x: 84, key: 'left' },
  { id: 1, name: 'GOLD', col: '#ffd23a', dark: '#c89212', x: 240, key: 'down' },
  { id: 2, name: 'BLUE', col: '#4fa8ff', dark: '#246ec4', x: 396, key: 'right' },
];
export const conveyor = {
  id: 'conveyor', look: .55,
  name: 'Parcel Panic',
  colour: '#ff6f61',
  back: '#3a2a42',
  blurb: 'Sort wooden toys before the jam!',
  tip: 'Tap a chute (or press Left, Down, Right) to sort the front toy fast!',
  how: 'Wooden toys trundle down the belt! Sort the front toy into its matching Red, Gold, or Blue chute before the conveyor jams. Tap a chute, swipe, or press Left, Down, and Right.',
  pad: [['left', 'down', 'right'], []],
  art: svg('<rect x="6" y="48" width="68" height="14" rx="7" fill="#4f566e"/><circle cx="16" cy="55" r="4" fill="#c9d2ea"/><circle cx="40" cy="55" r="4" fill="#c9d2ea"/><circle cx="64" cy="55" r="4" fill="#c9d2ea"/><rect x="14" y="22" width="22" height="24" rx="5" fill="#ff5c77"/><rect x="44" y="26" width="22" height="20" rx="5" fill="#ffd23a"/><circle cx="21" cy="31" r="2.2" fill="#fff"/><circle cx="29" cy="31" r="2.2" fill="#fff"/><circle cx="51" cy="34" r="2.2" fill="#1d2350"/><circle cx="59" cy="34" r="2.2" fill="#1d2350"/>'),
  make({ W, H, fx, on, over }) {
    const GATE_Y = 445, MAX_Q = 6;
    let toys = [], flying = [], n = 0, lives = 3, combo = 0, sorted = 0, spawnT = 0.4, beltPos = 0, arm = 1, armVis = 1, flash = [0, 0, 0], jamShake = 0;
    on.note(hearts(lives));

    const spawnToy = () => {
      const cIdx = Math.floor(rnd(0, 3));
      const goldExpress = sorted > 6 && Math.random() < 0.14;
      toys.push({ c: cIdx, y: 50, express: goldExpress, bob: rnd(0, 6), kind: cIdx });
    };
    spawnToy();

    function sortFront(chuteIdx) {
      arm = chuteIdx;
      flash[chuteIdx] = 1;
      if (!toys.length) { sfx('tick', { vol: 0.3 }); return; }
      const front = toys[0];
      // Can sort as soon as it's reasonably on the belt (y > 120)
      if (front.y < 105) { sfx('tick', { vol: 0.3 }); return; }
      toys.shift();
      const targetX = CHUTES[chuteIdx].x;
      if (front.c === chuteIdx) {
        combo++;
        sorted++;
        const speedBonus = front.y < 360 ? 2 : 0;
        const pts = (front.express ? 12 : 5) + speedBonus + Math.min(8, Math.floor(combo / 3));
        n += pts;
        on.score(n, front.express || combo % 5 === 0);
        flying.push({ x: W / 2, y: front.y, tx: targetX, ty: H + 30, c: front.c, express: front.express, ok: true, k: 0 });
        sfx('piece-slide', { vol: 0.45, rate: 1 + Math.min(combo, 15) * 0.03 });
        if (combo % 5 === 0) sound.chime(combo / 5);
        fx.burst(targetX, GATE_Y + 46, { n: front.express ? 18 : 9, shapes: ['star', 'dot'], colours: [CHUTES[chuteIdx].col, '#fff'], speed: 170 });
        if (front.express) shout(fx, W, targetX, GATE_Y + 20, `Express! +${pts}`, '#ffe27a', 13);
        else if (combo > 2 && combo % 5 === 0) shout(fx, W, W / 2, GATE_Y - 26, `${combo} sorted!`, '#ffe27a', 15);
      } else {
        combo = 0;
        lives--;
        on.note(hearts(lives));
        flying.push({ x: W / 2, y: front.y, tx: targetX, ty: GATE_Y + 55, c: front.c, express: front.express, ok: false, k: 0 });
        sfx('bump', { vol: 0.7 });
        fx.shake(8);
        shout(fx, W, targetX, GATE_Y + 12, 'Wrong chute!', '#ff9aa4', 14);
        if (lives < 1) over(n, sorted > 30 ? 'The toy shop is bursting with parcels!' : 'Socks in the train box! Let us tidy up.');
        else sound.bad();
      }
    }

    function drawToy(c, x, y, kind, express, t, scale = 1) {
      c.save();
      c.translate(x, y);
      c.scale(scale, scale);
      if (express) dot(c, 0, 0, 29, '#ffe27a44');
      if (kind === 0) {
        // Red Wooden Robot
        box(c, -20, -18, 40, 36, 9, '#ff5c77');
        box(c, -14, -12, 28, 14, 5, '#ffd4dc');
        line(c, [[0, -18], [0, -26]], '#ffd23a', 3);
        dot(c, 0, -27, 4, '#ffd23a');
        eyes(c, 0, -5, 6, 3.2, 0, 0, t);
        box(c, -8, 8, 16, 4, 2, '#9e2038');
      } else if (kind === 1) {
        // Gold Wooden Duck
        oval(c, -2, 4, 21, 15, '#ffd23a');
        dot(c, 10, -11, 11, '#ffd23a');
        c.fillStyle = '#ff7a3c';
        c.beginPath(); c.moveTo(19, -13); c.lineTo(29, -10); c.lineTo(19, -7); c.fill();
        oval(c, -5, 4, 10, 6, '#e8a818');
        dot(c, 12, -13, 2.6, '#1d2350');
      } else {
        // Blue Wooden Train
        box(c, -22, -6, 44, 24, 6, '#4fa8ff');
        box(c, -18, -20, 18, 16, 4, '#4fa8ff');
        box(c, -15, -17, 12, 10, 2, '#d6f2ff');
        box(c, 8, -17, 8, 12, 2, '#246ec4');
        dot(c, -12, 18, 6.5, '#1d2350');
        dot(c, 12, 18, 6.5, '#1d2350');
        dot(c, -12, 18, 2.5, '#ffd23a');
        dot(c, 12, 18, 2.5, '#ffd23a');
      }
      if (express) draw(c, 'star', -18, -18, 7, '#ffe27a', t * 4);
      c.restore();
    }

    let swipeStart = null;
    return {
      get state() { return { n, lives, sorted, combo, queue: toys.length }; },
      press(k) {
        if (k === 'left') sortFront(0);
        else if (k === 'down' || k === 'jump' || k === 'up') sortFront(1);
        else if (k === 'right') sortFront(2);
      },
      down(x, y) {
        swipeStart = [x, y];
        // Direct tap on one of the 3 horizontal thirds sorts immediately!
        if (y > 260) {
          sortFront(x < W / 3 ? 0 : x < (W * 2) / 3 ? 1 : 2);
          swipeStart = null;
        }
      },
      move(x, y) {
        if (!swipeStart) return;
        const dx = x - swipeStart[0], dy = y - swipeStart[1];
        if (Math.hypot(dx, dy) > 32) {
          if (Math.abs(dx) > Math.abs(dy)) sortFront(dx < 0 ? 0 : 2);
          else sortFront(1);
          swipeStart = null;
        }
      },
      up(x) {
        if (swipeStart) {
          sortFront(x < W / 3 ? 0 : x < (W * 2) / 3 ? 1 : 2);
          swipeStart = null;
        }
      },
      auto(t) {
        if ((this.cd ?? 0) > t) return;
        if (toys.length && toys[0].y > 260) {
          sortFront(toys[0].c);
          this.cd = t + 0.24;
        }
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        const speed = Math.min(250, 96 + sorted * 2.8);
        beltPos = (beltPos + speed * dt) % 28;
        armVis += (arm - armVis) * Math.min(1, dt * 18);
        for (let i = 0; i < 3; i++) flash[i] = Math.max(0, flash[i] - dt * 4);
        jamShake = Math.max(0, jamShake - dt * 3);

        if (dt) {
          spawnT -= dt;
          if (spawnT <= 0) {
            spawnToy();
            spawnT = Math.max(0.42, 1.38 - sorted * 0.018) * rnd(0.85, 1.12);
          }
          // Move toys down belt; stop behind previous toy so they queue up cleanly
          for (let i = 0; i < toys.length; i++) {
            const q = toys[i];
            const limitY = i === 0 ? GATE_Y - 26 : toys[i - 1].y - 58;
            q.y = Math.min(limitY, q.y + speed * dt);
          }
          // Check belt jam!
          if (toys.length >= MAX_Q && toys.at(-1).y <= 115) {
            lives--;
            combo = 0;
            on.note(hearts(lives));
            jamShake = 1;
            sfx('explode-soft', { vol: 0.7 });
            fx.shake(10);
            shout(fx, W, W / 2, 140, 'BELT JAM!', '#ff8a8a', 20);
            toys = toys.slice(0, 2);
            if (lives < 1) over(n, 'Too many toys! The conveyor took a tea break.');
            else sound.bad();
          }
          for (const f of flying) f.k += dt * 4.5;
          flying = flying.filter((f) => f.k < 1);
        }

        // Factory workshop backdrop
        sky(c, W, H, '#32233b', '#443050', '#2b1e36');
        // Wall pegboard dots
        c.fillStyle = '#ffffff0d';
        for (let gy = 30; gy < 420; gy += 34) for (let gx = 30; gx < W; gx += 34) dot(c, gx, gy, 2.5, '#ffffff0e');

        // Main vertical conveyor belt
        const bw = 128, bx = W / 2 - bw / 2;
        box(c, bx - 12, 0, bw + 24, GATE_Y + 12, 14, '#7d5b42');
        box(c, bx, 0, bw, GATE_Y, 6, '#3a4054');
        // Moving belt slats
        c.fillStyle = '#4e566e';
        for (let y = beltPos - 28; y < GATE_Y; y += 28) {
          c.fillRect(bx + 6, y, bw - 12, 8);
        }
        // Jam warning line near top
        const danger = toys.length >= MAX_Q - 1;
        c.strokeStyle = danger && Math.sin(t * 16) > 0 ? '#ff4a5a' : '#ff6f6166';
        c.lineWidth = 4;
        c.setLineDash([10, 6]);
        line(c, [[bx - 16, 118], [bx + bw + 16, 118]], c.strokeStyle, 4);
        c.setLineDash([]);
        if (danger) words(c, 'JAM WARNING!', W / 2, 92, 14, '#ff8a9a');

        // Three painted chutes at bottom
        for (const ch of CHUTES) {
          const glow = flash[ch.id];
          const sel = arm === ch.id;
          // Chute slide
          c.save();
          c.fillStyle = ch.dark;
          c.beginPath();
          c.moveTo(W / 2 + (ch.id - 1) * 44, GATE_Y + 6);
          c.lineTo(ch.x - 56, H);
          c.lineTo(ch.x + 56, H);
          c.lineTo(W / 2 + (ch.id - 1) * 44 + 28 * (ch.id === 1 ? 0 : Math.sign(ch.id - 1)), GATE_Y + 6);
          c.closePath();
          c.fill();
          box(c, ch.x - 62, GATE_Y + 62, 124, H - GATE_Y - 54, 16, ch.col);
          box(c, ch.x - 54, GATE_Y + 70, 108, H - GATE_Y - 70, 12, ch.dark);
          if (glow > 0 || sel) {
            c.strokeStyle = '#fff';
            c.lineWidth = 3 + glow * 3;
            c.beginPath(); c.roundRect(ch.x - 62, GATE_Y + 62, 124, H - GATE_Y - 54, 16); c.stroke();
          }
          drawToy(c, ch.x, GATE_Y + 114, ch.id, false, t, 0.72);
          words(c, ch.name, ch.x, H - 30, 15, '#fff');
          c.restore();
        }

        // Diverter gate arm
        c.save();
        c.translate(W / 2, GATE_Y + 14);
        c.rotate((armVis - 1) * -0.58);
        box(c, -8, -4, 16, 48, 8, '#e8a642');
        dot(c, 0, 0, 13, '#ffd23a');
        dot(c, 0, 0, 6, '#7d4a18');
        c.restore();

        // Toys on belt (front toy gets highlight ring)
        for (let i = toys.length - 1; i >= 0; i--) {
          const q = toys[i];
          const jx = jamShake * Math.sin(t * 45) * 4;
          if (i === 0) {
            c.strokeStyle = '#ffffffaa';
            c.lineWidth = 3;
            c.beginPath(); c.roundRect(W / 2 - 34 + jx, q.y - 30, 68, 58, 12); c.stroke();
          }
          drawToy(c, W / 2 + jx, q.y + Math.sin(t * 7 + q.bob) * 1.5, q.kind, q.express, t, i === 0 ? 1.08 : 0.94);
        }

        // Flying sorted toys
        for (const f of flying) {
          const e = f.k;
          const fx2 = f.x + (f.tx - f.x) * e;
          const fy2 = f.y + (f.ty - f.y) * e - Math.sin(e * Math.PI) * 34;
          c.save();
          c.globalAlpha = f.ok ? 1 : 1 - e;
          drawToy(c, fx2, fy2, f.c, f.express, t, 1 - e * 0.2);
          c.restore();
        }
      },
    };
  },
};

// ---------- 5. Laser Bounce
export const blueprint = {
  id: 'blueprint', look: .5,
  name: 'Laser Bounce',
  colour: '#62d9ff',
  back: '#123363',
  blurb: 'Bounce sparks off mirrors!',
  tip: 'Light up every bulb in a single shot for a Trick Shot bonus and an extra spark!',
  how: 'Drag or use Left and Right to aim the spark cannon, then release or press Space to fire! Bounce the beam off brass mirrors to light every workshop bulb.',
  pad: [['left', 'right'], ['jump']],
  art: svg('<rect x="4" y="4" width="72" height="72" rx="12" fill="#18437f"/><path d="M16 66L60 36 24 18" stroke="#ffe26a" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><line x1="56" y1="26" x2="66" y2="46" stroke="#c8ecff" stroke-width="5" stroke-linecap="round"/><circle cx="24" cy="18" r="9" fill="#ffe26a"/><circle cx="24" cy="18" r="4" fill="#fff"/><circle cx="16" cy="66" r="7" fill="#e8a642"/>'),
  make({ W, H, fx, on, over }) {
    const CX = W / 2, CY = H - 56;
    let stage = 0, n = 0, sparksLeft = 5, aim = -Math.PI / 2, dragging = false, mirrors = [], bulbs = [], beam = null, solutionA = -Math.PI / 2, clearWait = 0;

    // Exact ray-segment intersection helper
    function castRay(ox, oy, dx, dy, ignoreMirror = null) {
      let bestT = 1e9, hit = null;
      // Walls (left, right, top)
      if (dx < -1e-6) { const t = (18 - ox) / dx; if (t > 1 && t < bestT) { bestT = t; hit = { t, nx: 1, ny: 0, wall: true }; } }
      if (dx > 1e-6) { const t = (W - 18 - ox) / dx; if (t > 1 && t < bestT) { bestT = t; hit = { t, nx: -1, ny: 0, wall: true }; } }
      if (dy < -1e-6) { const t = (52 - oy) / dy; if (t > 1 && t < bestT) { bestT = t; hit = { t, nx: 0, ny: 1, wall: true }; } }
      if (dy > 1e-6) { const t = (H - 18 - oy) / dy; if (t > 1 && t < bestT) { bestT = t; hit = { t, nx: 0, ny: -1, wall: true }; } }
      // Mirrors
      for (const m of mirrors) {
        if (m === ignoreMirror) continue;
        const hx = Math.cos(m.a) * m.len, hy = Math.sin(m.a) * m.len;
        const x1 = m.x - hx, y1 = m.y - hy, x2 = m.x + hx, y2 = m.y + hy;
        const sx = x2 - x1, sy = y2 - y1;
        const denom = dx * sy - dy * sx;
        if (Math.abs(denom) < 1e-6) continue;
        const qx = x1 - ox, qy = y1 - oy;
        const t = (qx * sy - qy * sx) / denom;
        const u = (qx * dy - qy * dx) / denom;
        if (t > 2 && u >= 0 && u <= 1 && t < bestT) {
          let nx = -sy, ny = sx;
          const nl = Math.hypot(nx, ny) || 1;
          nx /= nl; ny /= nl;
          if (dx * nx + dy * ny > 0) { nx = -nx; ny = -ny; }
          bestT = t;
          hit = { t, nx, ny, mirror: m };
        }
      }
      return hit ? { x: ox + dx * hit.t, y: oy + dy * hit.t, ...hit } : null;
    }

    function tracePath(angle, maxBounces = 7) {
      let ox = CX, oy = CY, dx = Math.cos(angle), dy = Math.sin(angle);
      const pts = [[ox, oy]];
      let ignore = null;
      for (let b = 0; b <= maxBounces; b++) {
        const h = castRay(ox, oy, dx, dy, ignore);
        if (!h) break;
        pts.push([h.x, h.y]);
        if (h.wall) break;
        const dotP = dx * h.nx + dy * h.ny;
        dx = dx - 2 * dotP * h.nx;
        dy = dy - 2 * dotP * h.ny;
        ox = h.x; oy = h.y; ignore = h.mirror;
      }
      return pts;
    }

    // Build a guaranteed 1-shot solvable blueprint stage by placing mirrors, tracing a real multi-bounce ray, and placing bulbs along it!
    function buildStage() {
      stage++;
      for (let attempt = 0; attempt < 40; attempt++) {
        mirrors = [];
        const mCount = Math.min(6, 2 + Math.floor(stage * 0.7));
        for (let i = 0; i < mCount; i++) {
          const mx = rnd(84, W - 84);
          const my = rnd(115, H - 175);
          if (mirrors.some((q) => Math.hypot(q.x - mx, q.y - my) < 92)) continue;
          mirrors.push({ x: mx, y: my, a: rnd(-1.2, 1.2), len: 46, hit: 0 });
        }
        // Try angles to find one with at least 2 bounces and good total length
        let bestPts = null, bestA = -Math.PI / 2, bestScore = 0;
        for (let i = 0; i < 48; i++) {
          const a = -Math.PI + 0.35 + (i / 47) * (Math.PI - 0.7);
          const pts = tracePath(a, 5);
          if (pts.length < (stage === 1 ? 3 : 4)) continue;
          let len = 0;
          for (let j = 1; j < pts.length; j++) len += Math.hypot(pts[j][0] - pts[j - 1][0], pts[j][1] - pts[j - 1][1]);
          const sc = pts.length * 140 + Math.min(600, len);
          if (sc > bestScore) { bestScore = sc; bestPts = pts; bestA = a; }
        }
        if (bestPts) {
          solutionA = bestA;
          bulbs = [];
          const wantBulbs = Math.min(5, 2 + Math.floor(stage / 2));
          for (let j = 1; j < bestPts.length && bulbs.length < wantBulbs; j++) {
            const [x1, y1] = bestPts[j - 1], [x2, y2] = bestPts[j];
            const segLen = Math.hypot(x2 - x1, y2 - y1);
            if (segLen < 75) continue;
            const k = rnd(0.32, 0.72);
            const bx = x1 + (x2 - x1) * k, by = y1 + (y2 - y1) * k;
            if (bulbs.every((b) => Math.hypot(b.x - bx, b.y - by) > 54) && Math.hypot(bx - CX, by - CY) > 85) {
              bulbs.push({ x: bx, y: by, lit: false, pop: 0 });
            }
          }
          if (bulbs.length >= 2) break;
        }
      }
      // Fallback safety if RNG ever missed
      if (bulbs.length < 2) {
        mirrors = [{ x: 110, y: 260, a: 0.7, len: 52, hit: 0 }, { x: 370, y: 180, a: -0.65, len: 52, hit: 0 }];
        solutionA = Math.atan2(260 - CY, 110 - CX);
        const pts = tracePath(solutionA, 4);
        bulbs = [
          { x: (CX + pts[1][0]) / 2, y: (CY + pts[1][1]) / 2, lit: false, pop: 0 },
          { x: (pts[1][0] + (pts[2]?.[0] ?? 370)) / 2, y: (pts[1][1] + (pts[2]?.[1] ?? 180)) / 2, lit: false, pop: 0 },
        ];
      }
      beam = null;
      clearWait = 0;
      on.note(`⚡×${sparksLeft}`);
    }

    buildStage();

    function fire() {
      if (beam || clearWait > 0 || sparksLeft <= 0) return;
      sparksLeft--;
      on.note(`⚡×${sparksLeft}`);
      const pts = tracePath(aim, 8);
      const segs = [];
      let total = 0;
      for (let i = 1; i < pts.length; i++) {
        const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
        segs.push({ x1: pts[i - 1][0], y1: pts[i - 1][1], x2: pts[i][0], y2: pts[i][1], d, start: total });
        total += d;
      }
      beam = { pts, segs, total, dist: 0, hits: 0, prevLit: bulbs.filter((b) => b.lit).length, bounces: 0, fade: 0 };
      sfx('laser-soft', { vol: 0.65, rate: 1.05 });
    }

    const pointToAim = (x, y) => {
      aim = clamp(Math.atan2(Math.min(CY - 22, y) - CY, x - CX), -Math.PI + 0.2, -0.2);
    };

    return {
      get state() { return { stage, n, sparksLeft, unlit: bulbs.filter((b) => !b.lit).length }; },
      down(x, y) { dragging = true; pointToAim(x, y); },
      move(x, y) { if (dragging) pointToAim(x, y); },
      hover(x, y) { if (!beam) pointToAim(x, y); },
      up(x, y) { if (dragging) { pointToAim(x, y); dragging = false; fire(); } },
      press(k) { if (k === 'jump' || k === 'up' || k === 'go') fire(); },
      auto(t) {
        if (beam || clearWait > 0) return;
        const targetA = bulbs.every((b) => !b.lit) ? solutionA : (() => {
          const u = bulbs.find((b) => !b.lit);
          return u ? clamp(Math.atan2(u.y - CY, u.x - CX), -Math.PI + 0.2, -0.2) : solutionA;
        })();
        aim += (targetA - aim) * 0.12;
        if (Math.abs(aim - targetA) < 0.008 && (this.wait ?? 0) < t) {
          aim = targetA;
          fire();
          this.wait = t + 0.85;
        }
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        if (dt && !beam && clearWait <= 0) {
          if (keys.has('left')) aim = clamp(aim - 1.35 * dt, -Math.PI + 0.2, -0.2);
          if (keys.has('right')) aim = clamp(aim + 1.35 * dt, -Math.PI + 0.2, -0.2);
        }
        for (const m of mirrors) m.hit = Math.max(0, m.hit - dt * 4);
        for (const b of bulbs) b.pop = Math.max(0, b.pop - dt * 4);

        if (dt && clearWait > 0) {
          clearWait -= dt;
          if (clearWait <= 0) buildStage();
        }

        if (dt && beam) {
          const prevDist = beam.dist;
          if (beam.fade === 0) {
            beam.dist += 980 * dt;
            // Check bounce sounds
            for (let i = 1; i < beam.segs.length; i++) {
              const s = beam.segs[i];
              if (prevDist < s.start && beam.dist >= s.start) {
                beam.bounces++;
                sound.chime(beam.bounces);
                fx.burst(s.x1, s.y1, { n: 8, shapes: ['star'], colours: ['#7af0ff', '#fff'], speed: 140 });
                const m = mirrors.find((q) => Math.hypot(q.x - s.x1, q.y - s.y1) < q.len + 12);
                if (m) m.hit = 1;
              }
            }
            // Check bulb intersections along newly covered distance
            for (const s of beam.segs) {
              if (beam.dist < s.start || prevDist > s.start + s.d) continue;
              const k0 = clamp((prevDist - s.start) / (s.d || 1), 0, 1);
              const k1 = clamp((beam.dist - s.start) / (s.d || 1), 0, 1);
              for (const b of bulbs) {
                if (b.lit) continue;
                const dx = s.x2 - s.x1, dy = s.y2 - s.y1;
                const proj = clamp(((b.x - s.x1) * dx + (b.y - s.y1) * dy) / (dx * dx + dy * dy || 1), k0, k1);
                const px = s.x1 + dx * proj, py = s.y1 + dy * proj;
                if (Math.hypot(b.x - px, b.y - py) < 25) {
                  b.lit = true;
                  b.pop = 1;
                  beam.hits++;
                  const pts = 10 * beam.hits;
                  n += pts;
                  on.score(n, beam.hits > 1);
                  sfx('sparkle', { vol: 0.6, rate: 1 + beam.hits * 0.1 });
                  fx.burst(b.x, b.y, { n: 18, shapes: ['star'], colours: ['#ffe26a', '#fff'], speed: 200 });
                  shout(fx, W, b.x, b.y - 24, beam.hits > 1 ? `×${beam.hits} Bright! +${pts}` : `+${pts}`, '#ffe26a', 13);
                }
              }
            }
            if (beam.dist >= beam.total) beam.fade = 0.01;
          } else {
            beam.fade += dt * 2.2;
            if (beam.fade >= 1) {
              const allLit = bulbs.every((b) => b.lit);
              const oneShot = allLit && beam.prevLit === 0;
              beam = null;
              if (allLit) {
                const bonus = oneShot ? 40 : 15;
                n += bonus;
                on.score(n, true);
                sparksLeft = Math.min(6, sparksLeft + (oneShot ? 3 : 2));
                on.note(`⚡×${sparksLeft}`);
                sfx('level-up');
                sound.good();
                fx.words(W / 2, H / 2 - 40, oneShot ? `TRICK SHOT! +${bonus}` : `Blueprint ${stage} Lit!`, '#ffe27a', 22);
                fx.burst(W / 2, H / 2, { n: 50, shapes: ['star'], colours: ['#ffe26a', '#7af0ff', '#fff'], speed: 320 });
                clearWait = 1.0;
              } else if (sparksLeft <= 0) {
                over(n, stage > 4 ? 'A dazzling workshop inventor!' : 'Out of sparks! Fetch a fresh battery.');
              }
            }
          }
        }

        // Blueprint drafting paper background
        sky(c, W, H, '#123363', '#16417c', '#102d58');
        c.strokeStyle = '#62d9ff18';
        c.lineWidth = 1;
        for (let gx = 20; gx < W; gx += 28) line(c, [[gx, 0], [gx, H]], '#62d9ff16', 1);
        for (let gy = 20; gy < H; gy += 28) line(c, [[0, gy], [W, gy]], '#62d9ff16', 1);
        c.strokeStyle = '#62d9ff55';
        c.lineWidth = 3;
        c.strokeRect(16, 48, W - 32, H - 64);
        words(c, `BLUEPRINT #${stage}`, W / 2, 28, 15, '#9ee8ff');

        // Aim guide (shows first segment + short reflection hint!)
        if (!beam && clearWait <= 0) {
          const preview = tracePath(aim, 1);
          c.strokeStyle = '#ffe26a66';
          c.lineWidth = 2.5;
          c.setLineDash([7, 7]);
          c.beginPath();
          c.moveTo(preview[0][0], preview[0][1]);
          if (preview[1]) c.lineTo(preview[1][0], preview[1][1]);
          if (preview[2]) {
            const dx = preview[2][0] - preview[1][0], dy = preview[2][1] - preview[1][1];
            const d = Math.hypot(dx, dy) || 1;
            const hint = Math.min(110, d);
            c.lineTo(preview[1][0] + (dx / d) * hint, preview[1][1] + (dy / d) * hint);
          }
          c.stroke();
          c.setLineDash([]);
        }

        // Draw mirrors
        for (const m of mirrors) {
          c.save();
          c.translate(m.x, m.y);
          c.rotate(m.a);
          box(c, -m.len - 4, -6, m.len * 2 + 8, 12, 6, '#b97524');
          box(c, -m.len, -3.5, m.len * 2, 7, 3, m.hit > 0 ? '#fff' : '#b8f2ff');
          dot(c, -m.len, 0, 5, '#ffd23a');
          dot(c, m.len, 0, 5, '#ffd23a');
          c.restore();
        }

        // Draw workshop bulbs
        for (const b of bulbs) {
          c.save();
          c.translate(b.x, b.y);
          const sc = 1 + b.pop * 0.25;
          c.scale(sc, sc);
          if (b.lit) dot(c, 0, 0, 34 + Math.sin(t * 8 + b.x) * 3, '#ffe26a44');
          box(c, -7, 13, 14, 10, 3, '#b8c4d8');
          dot(c, 0, 0, 17, b.lit ? '#ffe26a' : '#2a568f');
          c.strokeStyle = b.lit ? '#fff' : '#80c8ff';
          c.lineWidth = 2.5;
          c.beginPath(); c.arc(0, 0, 17, 0, 7); c.stroke();
          if (b.lit) {
            dot(c, -5, -6, 4.5, '#ffffffc0');
            eyes(c, 0, -1, 5, 2.8, 0, 0, t + b.x);
            smile(c, 0, 5, 4, '#5a3a10', 2);
          } else {
            line(c, [[-5, 6], [-2, -2], [2, 2], [5, -6]], '#80c8ff80', 2);
          }
          c.restore();
        }

        // Active spark beam
        if (beam) {
          c.save();
          c.globalAlpha = Math.max(0, 1 - beam.fade);
          c.lineCap = 'round';
          c.lineJoin = 'round';
          let rem = beam.dist;
          const drawn = [[beam.pts[0][0], beam.pts[0][1]]];
          for (const s of beam.segs) {
            if (rem <= 0) break;
            if (rem >= s.d) { drawn.push([s.x2, s.y2]); rem -= s.d; }
            else { const k = rem / (s.d || 1); drawn.push([s.x1 + (s.x2 - s.x1) * k, s.y1 + (s.y2 - s.y1) * k]); rem = 0; }
          }
          line(c, drawn, '#ffe26a55', 14);
          line(c, drawn, '#ffe26a', 6);
          line(c, drawn, '#ffffff', 2.5);
          const tip = drawn.at(-1);
          if (beam.fade === 0 && tip) dot(c, tip[0], tip[1], 8, '#fff');
          c.restore();
        }

        // Brass spark cannon
        c.save();
        c.translate(CX, CY);
        dot(c, 0, 10, 26, '#8f5920');
        c.save();
        c.rotate(aim);
        box(c, -8, -11, 38, 22, 8, '#e8a642');
        box(c, 22, -13, 10, 26, 4, '#ffd23a');
        dot(c, 32, 0, 5, '#7af0ff');
        c.restore();
        dot(c, 0, 0, 16, '#ffd23a');
        dot(c, 0, 0, 8, '#7af0ff');
        c.restore();
      },
    };
  },
};

// ---------- 6. Toy Crane
const PLUSH = [
  { name: 'Bear', col: '#d98a4a', belly: '#ffe0b8', w: 54, h: 42 },
  { name: 'Bunny', col: '#ff9ec4', belly: '#ffe6f0', w: 50, h: 42 },
  { name: 'Owl', col: '#8f7bff', belly: '#dcd4ff', w: 52, h: 40 },
  { name: 'Frog', col: '#5fd67a', belly: '#cff8c8', w: 56, h: 38 },
];
export const crane = {
  id: 'crane', look: .55,
  name: 'Toy Crane',
  colour: '#ffb04a',
  back: '#42284a',
  blurb: 'Grab plushies and stack the wagon!',
  tip: 'Drop each plushie right over the middle of the stack so the wagon will not topple.',
  how: 'First tap or press Space to drop the swinging claw and grab a plushie from the shelf. Then time your release to stack it cleanly on the moving wagon! Stack 5 plushies to deliver a wagon.',
  pad: [['left', 'right'], ['jump']],
  art: svg('<line x1="40" y1="6" x2="40" y2="28" stroke="#c9d2ea" stroke-width="4"/><path d="M24 44q0-16 16-16t16 16" fill="none" stroke="#ffd23a" stroke-width="5" stroke-linecap="round"/><circle cx="40" cy="48" r="15" fill="#d98a4a"/><circle cx="29" cy="37" r="6" fill="#d98a4a"/><circle cx="51" cy="37" r="6" fill="#d98a4a"/><circle cx="35" cy="46" r="2.2" fill="#1d2350"/><circle cx="45" cy="46" r="2.2" fill="#1d2350"/><rect x="14" y="64" width="52" height="10" rx="4" fill="#e4566a"/>'),
  make({ W, H, fx, on, over }) {
    const RAIL_Y = 58, SHELF_Y = 250, WAGON_Y = 578;
    let phase = 'grab'; // 'grab', 'plunge', 'hoist', 'carry', 'drop', 'deliver'
    let trolleyX = W / 2, trolleyV = 95, sway = 0, swayV = 0, ropeLen = 58;
    let shelfItems = [], held = null, falling = null, stack = [], wagonX = W / 2, wagonV = 0, wagonDir = 1, wagons = 0, n = 0, lives = 3, combo = 0, deliverT = 0, towerWob = 0;
    on.note(hearts(lives));

    function fillShelf() {
      shelfItems = [];
      for (let i = 0; i < 4; i++) {
        const p = pick(PLUSH);
        shelfItems.push({ ...p, x: 75 + i * 110, gold: i === 2 && Math.random() < 0.35 });
      }
    }
    fillShelf();

    const clawPos = () => [trolleyX + Math.sin(sway) * ropeLen, RAIL_Y + Math.cos(sway) * ropeLen];

    function action() {
      if (phase === 'grab') {
        phase = 'plunge';
        sfx('whoosh', { vol: 0.45, rate: 0.9 });
      } else if (phase === 'carry' && held) {
        const [cx, cy] = clawPos();
        falling = { ...held, x: cx, y: cy + 20, vx: (trolleyV * 0.25) + Math.cos(sway) * swayV * ropeLen * 0.35, vy: 20, rot: sway * 0.5 };
        held = null;
        phase = 'drop';
        sfx('pop', { vol: 0.5 });
      }
    }

    function drawPlush(c, x, y, p, rot, t) {
      c.save();
      c.translate(x, y);
      c.rotate(rot);
      const col = p.gold ? '#ffd23a' : p.col;
      const belly = p.gold ? '#fff4b8' : p.belly;
      // Ears
      if (p.name === 'Bunny') {
        oval(c, -12, -p.h / 2 - 7, 5, 11, col, -0.2);
        oval(c, 12, -p.h / 2 - 7, 5, 11, col, 0.2);
      } else {
        dot(c, -p.w * 0.34, -p.h * 0.38, 8, col);
        dot(c, p.w * 0.34, -p.h * 0.38, 8, col);
      }
      box(c, -p.w / 2, -p.h / 2, p.w, p.h, 16, col);
      oval(c, 0, 5, p.w * 0.28, p.h * 0.26, belly);
      eyes(c, 0, -5, 8, 3.6, 0, 0, t + x);
      smile(c, 0, 3, 4.5, '#2b1824', 2);
      if (p.gold) draw(c, 'star', 0, -p.h / 2 - 4, 7, '#fff', t * 3);
      c.restore();
    }

    return {
      get state() { return { n, lives, stacked: stack.length, wagons, phase }; },
      press(k) { if (k === 'jump' || k === 'down' || k === 'go') action(); },
      down() { action(); },
      auto(t) {
        if ((this.cd ?? 0) > t) return;
        const [cx] = clawPos();
        if (phase === 'grab') {
          const target = shelfItems.find((s) => Math.abs(s.x - cx) < 18);
          if (target) { action(); this.cd = t + 0.4; }
        } else if (phase === 'carry') {
          const topX = wagonX + (stack.at(-1)?.off ?? 0);
          if (Math.abs(cx - topX) < 18) { action(); this.cd = t + 0.5; }
        }
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;

        if (dt) {
          // Move trolley left-right (player can steer gently with left/right)
          const steer = (keys.has('right') ? 1 : 0) - (keys.has('left') ? 1 : 0);
          const baseSpd = 105 + wagons * 18;
          if (phase === 'grab' || phase === 'carry') {
            if (steer) {
              trolleyV = steer * (baseSpd + 60);
            } else {
              trolleyV = Math.sign(trolleyV || 1) * baseSpd;
            }
            const oldX = trolleyX;
            trolleyX += trolleyV * dt;
            if (trolleyX < 62) { trolleyX = 62; trolleyV = Math.abs(trolleyV); }
            if (trolleyX > W - 62) { trolleyX = W - 62; trolleyV = -Math.abs(trolleyV); }
            const accel = (trolleyX - oldX) / Math.max(0.001, dt);
            swayV += (-9.5 * Math.sin(sway) - swayV * 1.4 - (accel - trolleyV) * 0.002 + Math.sin(t * 2.2) * 0.6) * dt;
            sway = clamp(sway + swayV * dt, -0.55, 0.55);
          }

          // Move shelf gently during grab
          if (phase === 'grab' || phase === 'plunge') {
            for (const s of shelfItems) {
              s.x += (44 + wagons * 10) * dt;
              if (s.x > W + 40) s.x = -40;
            }
          }

          // Move wagon smoothly
          const wSpd = wagons === 0 && stack.length < 2 ? 0 : Math.min(130, 38 + wagons * 20 + stack.length * 6);
          if (phase === 'deliver') {
            deliverT += dt;
            wagonX += 340 * dt;
            if (deliverT > 1.35) {
              stack = [];
              wagonX = -80;
              phase = 'grab';
              fillShelf();
            }
          } else {
            if (wagonX < 105) { wagonX += 240 * dt; }
            else {
              wagonX += wagonDir * wSpd * dt;
              if (wagonX < 110) { wagonX = 110; wagonDir = 1; }
              if (wagonX > W - 110) { wagonX = W - 110; wagonDir = -1; }
            }
          }
          towerWob *= Math.pow(0.25, dt);

          // Plunge & hoist claw
          if (phase === 'plunge') {
            ropeLen += 420 * dt;
            const [cx, cy] = clawPos();
            if (cy >= SHELF_Y - 12) {
              const hit = shelfItems.find((s) => Math.abs(s.x - cx) < 38);
              if (hit) {
                held = { ...hit };
                shelfItems.splice(shelfItems.indexOf(hit), 1);
                if (shelfItems.length < 3) fillShelf();
                sfx('squish', { vol: 0.6, rate: 1.2 });
                fx.burst(cx, cy, { n: 10, shapes: ['heart', 'dot'], colours: [held.col, '#fff'], speed: 130 });
              } else {
                sfx('bump', { vol: 0.35 });
              }
              phase = 'hoist';
            }
          } else if (phase === 'hoist') {
            ropeLen -= 360 * dt;
            if (ropeLen <= 58) {
              ropeLen = 58;
              phase = held ? 'carry' : 'grab';
            }
          } else if (phase === 'drop' && falling) {
            falling.vy += 760 * dt;
            falling.x += falling.vx * dt;
            falling.y += falling.vy * dt;
            const stackTopY = WAGON_Y - 22 - stack.reduce((a, b) => a + b.h * 0.84, 0);
            const targetX = wagonX + (stack.at(-1)?.off ?? 0);
            if (falling.y + falling.h / 2 >= stackTopY && falling.vy > 0) {
              const off = falling.x - wagonX;
              const diffFromTop = Math.abs(falling.x - targetX);
              const maxSpan = stack.length === 0 ? 58 : 38;
              if (diffFromTop <= maxSpan) {
                const neat = diffFromTop < 14;
                stack.push({ ...falling, off: clamp(off, -44, 44) });
                towerWob = clamp((falling.x - targetX) * 0.015, -0.25, 0.25);
                falling = null;
                combo = neat ? combo + 1 : 1;
                const pts = (neat ? 15 : 8) + (stack.at(-1).gold ? 15 : 0) + combo * 2;
                n += pts;
                on.score(n, neat);
                sfx('squish', { vol: 0.65, rate: neat ? 1.25 : 0.95 });
                fx.burst(wagonX + stack.at(-1).off, stackTopY, { n: neat ? 16 : 8, shapes: ['star', 'dot'], colours: ['#ffe27a', '#fff'], speed: 150 });
                if (neat) shout(fx, W, wagonX, stackTopY - 28, `Neat stack! +${pts}`, '#ffe27a', 13);
                if (stack.length >= 5) {
                  wagons++;
                  const bonus = 40;
                  n += bonus;
                  on.score(n, true);
                  sfx('train-toot', { vol: 0.55 });
                  sound.good();
                  fx.words(W / 2, 220, `Wagon ${wagons} Full! +${bonus}`, '#ffe27a', 22);
                  fx.burst(wagonX, stackTopY - 20, { n: 45, speed: 300 });
                  phase = 'deliver';
                  deliverT = 0;
                } else {
                  phase = 'grab';
                }
              } else {
                // Missed the stack!
                falling = null;
                combo = 0;
                lives--;
                on.note(hearts(lives));
                sfx('boing', { vol: 0.6, rate: 0.85 });
                fx.shake(8);
                shout(fx, W, clamp(wagonX, 90, W - 90), stackTopY - 26, 'Tumbled onto the rug!', '#ff9aa4', 14);
                if (lives < 1) over(n, wagons > 0 ? `${wagons} wagon${wagons > 1 ? 's' : ''} delivered! Cozy work.` : 'Plushies everywhere! Soft landing.');
                else { sound.bad(); phase = 'grab'; }
              }
            }
          }
        }

        // Cozy toy workshop backdrop
        sky(c, W, H, '#3a2244', '#50305a', '#351f3e');
        // Workshop shelf shadows & bunting
        for (let i = 0; i < 8; i++) {
          const bx = i * 68;
          c.fillStyle = ['#ff6f91', '#ffd23a', '#62d9ff', '#7dff9b'][i % 4];
          c.beginPath(); c.moveTo(bx, 18); c.lineTo(bx + 34, 42); c.lineTo(bx + 68, 18); c.fill();
        }
        // Wooden floor
        box(c, 0, WAGON_Y + 26, W, H - WAGON_Y, 0, '#784e34');
        box(c, 0, WAGON_Y + 26, W, 6, 0, '#9c6a48');

        // Top gantry rail
        box(c, 16, RAIL_Y - 12, W - 32, 16, 6, '#9c6a38');
        box(c, 20, RAIL_Y - 8, W - 40, 6, 3, '#e8b660');

        // Plushie shelf (visible during grab/plunge/hoist without held)
        if (phase === 'grab' || phase === 'plunge' || (phase === 'hoist' && !held)) {
          box(c, 0, SHELF_Y + 18, W, 14, 0, '#8f5b3a');
          box(c, 0, SHELF_Y + 18, W, 5, 0, '#c98f5c');
          for (const s of shelfItems) drawPlush(c, s.x, SHELF_Y, s, Math.sin(t * 3 + s.x * 0.05) * 0.06, t);
          words(c, 'GRAB A PLUSHIE!', W / 2, SHELF_Y + 54, 15, '#ffe27a');
        } else if (phase === 'carry') {
          words(c, 'DROP ON THE WAGON!', W / 2, 190, 15, '#9ff0ff');
        }

        // Crane trolley, cable & claw
        const [cx, cy] = clawPos();
        box(c, trolleyX - 24, RAIL_Y - 16, 48, 24, 7, '#e4566a');
        dot(c, trolleyX - 14, RAIL_Y - 14, 6, '#ffd23a');
        dot(c, trolleyX + 14, RAIL_Y - 14, 6, '#ffd23a');
        line(c, [[trolleyX, RAIL_Y + 8], [cx, cy]], '#d8e2f4', 3.5);
        // Claw prongs
        c.save();
        c.translate(cx, cy);
        c.rotate(sway);
        const spread = held ? 0.32 : 0.58;
        c.strokeStyle = '#ffd23a';
        c.lineWidth = 5;
        c.lineCap = 'round';
        for (const s of [-1, 1]) {
          c.beginPath();
          c.moveTo(0, 0);
          c.quadraticCurveTo(s * 24 * spread * 2, 10, s * 18 * spread * 1.8, 28);
          c.stroke();
        }
        dot(c, 0, 0, 8, '#e8a642');
        c.restore();

        if (held) drawPlush(c, cx, cy + 24, held, sway, t);
        if (falling) drawPlush(c, falling.x, falling.y, falling, falling.rot, t);

        // Moving wooden wagon & stacked plushies
        c.save();
        c.translate(wagonX, WAGON_Y);
        // Stacked plushies
        let sy = -22;
        stack.forEach((p, idx) => {
          const wob = Math.sin(t * 6 + idx) * towerWob * (idx + 1) * 14;
          drawPlush(c, p.off + wob, sy - p.h / 2, p, towerWob * (idx + 1) * 0.2, t);
          sy -= p.h * 0.84;
        });
        // Wagon body
        box(c, -66, -24, 132, 34, 8, '#e4566a');
        box(c, -60, -18, 120, 12, 4, '#ff8093');
        words(c, `${stack.length}/5`, 0, -4, 14, '#fff');
        // Wheels
        for (const wx of [-44, 44]) {
          dot(c, wx, 16, 14, '#2a2234');
          dot(c, wx, 16, 6, '#ffd23a');
        }
        c.restore();
      },
    };
  },
};

export const ROOM4 = [gears, rivet, magnet, conveyor, blueprint, crane];
