// Room 12 — The Greenhouse: sunlit pollen hops, turbo-shell snail dashes, mirror sunbeams, beanstalk climbs, copper can pours, and butterfly breezes.
import { keys, rnd, pick, clamp } from '/shared/fort.js';
import { sfx, sound } from './hush.js';
import { svg, draw, dot, oval, box, line, words, sky, eyes, smile, hearts, shout } from './bits.js';

// Shared sunlit glasshouse frame & mullions helper
function greenhouseFrame(c, W, H, t, tint = '#ffffff22') {
  // Subtle glass roof panes & arched ribs
  c.save();
  c.strokeStyle = tint;
  c.lineWidth = 3;
  for (let i = 1; i < 4; i++) {
    const x = (W / 4) * i;
    c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke();
  }
  c.beginPath(); c.moveTo(0, 74); c.lineTo(W, 74); c.stroke();
  // Diagonal warm sunshafts
  c.fillStyle = 'rgba(255, 248, 196, 0.09)';
  for (let i = 0; i < 3; i++) {
    const sx = 60 + i * 165 + Math.sin(t * 0.4 + i) * 14;
    c.beginPath();
    c.moveTo(sx, 0); c.lineTo(sx + 68, 0);
    c.lineTo(sx - 54, H); c.lineTo(sx - 122, H);
    c.closePath(); c.fill();
  }
  // Top wrought-iron greenhouse cornice
  box(c, 0, 0, W, 16, 0, '#2c5e43');
  box(c, 0, 14, W, 4, 0, '#4f8c66');
  c.restore();
}

// ---------- 1. Pollen Hop (pollen)
export const pollen = {
  id: 'pollen', look: .55,
  name: 'Pollen Hop',
  colour: '#ffd43b',
  back: '#5cc489',
  blurb: 'Bounce flower to flower collecting pollen',
  tip: 'Tap Space or click mid-air for a flutter-hop, and chain flower bounces for bigger combos!',
  how: 'Steer the fuzzy bumblebee left and right with arrow keys or your finger/mouse. Bounce across swaying flower trampolines to collect golden pollen orbs, and dodge gentle garden sprinkler splashes!',
  pad: [['left', 'right'], ['jump']],
  art: svg('<rect width="80" height="80" rx="14" fill="#9de3b0"/><path d="M40 76V50" stroke="#2f8f4e" stroke-width="5" stroke-linecap="round"/><circle cx="29" cy="48" r="8" fill="#ff7aa8"/><circle cx="51" cy="48" r="8" fill="#ff7aa8"/><circle cx="40" cy="42" r="9" fill="#ff9ac0"/><circle cx="40" cy="50" r="7" fill="#ffe04a"/><ellipse cx="40" cy="24" rx="14" ry="10" fill="#ffd43b" stroke="#2a241a" stroke-width="2.5"/><path d="M35 15v18M44 15v18" stroke="#2a241a" stroke-width="3.5"/><ellipse cx="34" cy="13" rx="6" ry="4" fill="#fff8"/><ellipse cx="45" cy="13" rx="6" ry="4" fill="#fff8"/><circle cx="49" cy="22" r="2" fill="#1d2350"/>'),
  make({ W, H, fx, on, over }) {
    const FLOWER_COLS = ['#ff7aa8', '#ff9b54', '#b482ff', '#ff6b81', '#5ec8ff'];
    const flowers = Array.from({ length: 5 }, (_, i) => ({
      baseX: 58 + i * 91,
      x: 58 + i * 91,
      y: 445 + (i % 2 ? -34 : 18) + (i === 2 ? -24 : 0),
      r: 36,
      phase: i * 1.3,
      swayAmp: 16 + (i % 2) * 8,
      col: FLOWER_COLS[i % FLOWER_COLS.length],
      squash: 0,
      bloom: 0,
      fresh: true,
    }));

    const sprinklers = [
      { x: 118, y: H - 24, dir: 1, timer: 1.4 },
      { x: W - 118, y: H - 24, dir: -1, timer: 2.8 },
    ];

    let bee = { x: W / 2, y: 240, vx: 0, vy: -120, facing: 1, wing: 0, inv: 0, flutters: 1 };
    let orbs = [], drops = [], n = 0, chain = 0, lives = 4, aimX = null, orbT = 0.2, lastFlower = -1;

    function spawnOrb(nearX = null) {
      const gold = Math.random() < 0.22;
      const fx0 = nearX != null ? clamp(nearX + rnd(-75, 75), 42, W - 42) : rnd(44, W - 44);
      orbs.push({
        x: fx0,
        y: rnd(108, 345),
        r: gold ? 14 : 11,
        gold,
        bob: rnd(0, 6.28),
        life: 14,
      });
    }

    function flutter() {
      if (bee.flutters <= 0) return;
      bee.flutters--;
      bee.vy = Math.min(bee.vy, -365);
      sfx('bee', { vol: 0.45, rate: 1.25 });
      fx.burst(bee.x, bee.y + 10, { n: 8, colours: ['#fff7b8', '#ffd43b', '#fff'], speed: 120, gravity: 40, size: 4 });
    }

    for (let i = 0; i < 6; i++) spawnOrb(flowers[i % flowers.length].baseX);
    on.note(hearts(lives));

    return {
      down(x) { aimX = clamp(x, 26, W - 26); flutter(); },
      move(x) { aimX = clamp(x, 26, W - 26); },
      hover(x) { aimX = clamp(x, 26, W - 26); },
      up() { aimX = null; },
      press(k) {
        if (k === 'left' || k === 'right') aimX = null;
        if (k === 'jump' || k === 'up' || k === 'go') flutter();
      },
      auto(t) {
        // Choose nearest safe target: if falling low, pick nearest flower; if rising, pick nearest pollen orb
        const danger = drops.find((d) => Math.hypot(d.x - bee.x, d.y - bee.y) < 62);
        if (danger) {
          aimX = clamp(bee.x + (bee.x >= danger.x ? 90 : -90), 40, W - 40);
          if (bee.y > 390 && bee.flutters > 0) flutter();
          return;
        }
        if (bee.vy > 80 && bee.y > 290) {
          const fl = [...flowers].sort((a, b) => Math.abs(a.x - bee.x) - Math.abs(b.x - bee.x))[0];
          if (fl) aimX = fl.x;
          if (bee.y > 495 && bee.flutters > 0) flutter();
        } else if (orbs.length) {
          const o = [...orbs].sort((a, b) => Math.hypot(a.x - bee.x, a.y - bee.y) - Math.hypot(b.x - bee.x, b.y - bee.y))[0];
          aimX = o.x;
        } else {
          aimX = W / 2 + Math.sin(t * 1.5) * 140;
        }
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        if (dt) {
          bee.wing += dt * 28;
          bee.inv = Math.max(0, bee.inv - dt);

          // Sway flowers gently on flexible stems
          for (const f of flowers) {
            f.x = f.baseX + Math.sin(t * 1.45 + f.phase) * f.swayAmp;
            f.squash = Math.max(0, f.squash - dt * 3.8);
            f.bloom = Math.max(0, f.bloom - dt * 1.6);
          }

          // Bee horizontal steer
          let dir = 0;
          if (keys.has('left')) { aimX = null; dir -= 1; }
          if (keys.has('right')) { aimX = null; dir += 1; }
          if (dir !== 0) {
            bee.vx += (dir * 340 - bee.vx) * Math.min(1, dt * 10);
          } else if (aimX !== null) {
            const want = clamp((aimX - bee.x) * 6.5, -340, 340);
            bee.vx += (want - bee.vx) * Math.min(1, dt * 11);
          } else {
            bee.vx *= Math.pow(0.08, dt);
          }
          if (Math.abs(bee.vx) > 18) bee.facing = Math.sign(bee.vx);

          // Gravity & motion
          const prevY = bee.y;
          bee.vy += 860 * dt;
          bee.vy = clamp(bee.vy, -660, 560);
          bee.x = clamp(bee.x + bee.vx * dt, 24, W - 24);
          bee.y += bee.vy * dt;

          // Ceiling soft bounce
          if (bee.y < 38) { bee.y = 38; bee.vy = Math.abs(bee.vy) * 0.4; }

          // Flower trampoline bounce
          if (bee.vy > 0) {
            flowers.forEach((f, idx) => {
              const topY = f.y - 12;
              if (prevY <= topY + 18 && bee.y >= topY - 12 && Math.abs(bee.x - f.x) < f.r + 14) {
                bee.y = topY - 12;
                bee.vy = -575;
                bee.flutters = 1;
                f.squash = 1;
                f.bloom = 1;
                if (idx !== lastFlower) {
                  chain = Math.min(8, chain + 1);
                  lastFlower = idx;
                }
                const pts = 10 + chain * 5;
                n += pts;
                on.score(n, true);
                sfx('boing', { vol: 0.7, rate: 0.95 + chain * 0.05 });
                fx.burst(f.x, f.y - 10, { n: 14, colours: [f.col, '#ffe04a', '#fff'], speed: 170, gravity: 180, size: 5 });
                if (chain >= 3) shout(fx, W, f.x, f.y - 38, `Chain ×${chain}! +${pts}`, '#ffe04a', 13);
                if (orbs.length < 8) spawnOrb(f.x);
              }
            });
          }

          // Soft grass floor (bounces you back up safely, resets chain)
          if (bee.y > H - 46) {
            bee.y = H - 46;
            bee.vy = -450;
            bee.flutters = 1;
            chain = 0;
            lastFlower = -1;
            sfx('land', { vol: 0.55 });
          }

          // Pollen orb collection
          orbT -= dt;
          if (orbT <= 0 && orbs.length < 7) {
            orbT = 1.4;
            spawnOrb();
          }
          for (const o of orbs) {
            o.bob += dt * 3.2;
            o.life -= dt;
            const oy = o.y + Math.sin(o.bob) * 8;
            if (Math.hypot(bee.x - o.x, bee.y - oy) < o.r + 20) {
              o.got = true;
              const mult = Math.max(1, Math.min(4, chain));
              const pts = (o.gold ? 35 : 15) * mult;
              n += pts;
              on.score(n, true);
              sfx(o.gold ? 'sparkle' : 'pop', { rate: 1 + mult * 0.08 });
              fx.burst(o.x, oy, { n: o.gold ? 20 : 12, colours: ['#ffd43b', '#fff5b8', '#ff9b54'], shapes: ['star', 'dot'] });
              shout(fx, W, o.x, oy - 16, o.gold ? `Golden Nectar +${pts}` : `+${pts}`, '#fff3a1', 12);
            }
          }
          orbs = orbs.filter((o) => !o.got && o.life > 0);

          // Gentle garden sprinklers arcing water droplets
          const rate = Math.max(1.2, 2.3 - Math.min(1.0, n / 1200));
          for (const sp of sprinklers) {
            sp.timer -= dt;
            if (sp.timer <= 0) {
              sp.timer = rate + rnd(0.2, 0.7);
              const sweep = Math.sin(t * 0.9 + sp.x) * 0.45;
              const ang = -Math.PI / 2 + sweep + sp.dir * 0.25;
              const spd = rnd(330, 410);
              for (let k = -1; k <= 1; k++) {
                drops.push({
                  x: sp.x, y: sp.y - 10,
                  vx: Math.cos(ang + k * 0.14) * spd,
                  vy: Math.sin(ang + k * 0.14) * spd,
                  r: 7,
                });
              }
            }
          }

          for (const d of drops) {
            d.vy += 430 * dt;
            d.x += d.vx * dt;
            d.y += d.vy * dt;
            if (bee.inv <= 0 && Math.hypot(bee.x - d.x, bee.y - d.y) < d.r + 14) {
              d.gone = true;
              lives--;
              chain = 0;
              bee.inv = 1.5;
              bee.vy = -340;
              on.note(hearts(lives));
              sfx('splash', { vol: 0.75 });
              fx.shake(8);
              fx.burst(bee.x, bee.y, { n: 18, colours: ['#74d4ff', '#d6f5ff', '#fff'], speed: 180 });
              shout(fx, W, bee.x, bee.y - 24, 'Splash!', '#9be6ff', 14);
              if (lives <= 0) over(n, 'Time to dry those fuzzy bee wings!');
            }
          }
          drops = drops.filter((d) => !d.gone && d.y < H + 20 && d.x > -20 && d.x < W + 20);
        }

        // Background: warm sunlit conservatory sky & glasshouse
        sky(c, W, H, '#87d8ff', '#c9f5d8', '#78cc7a');
        greenhouseFrame(c, W, H, t, '#ffffff44');

        // Soft distant garden bushes
        for (let i = 0; i < 6; i++) {
          dot(c, 40 + i * 86, H - 26, 48 + (i % 2) * 12, '#4ba85c');
        }
        box(c, 0, H - 30, W, 30, 0, '#36874a');

        // Draw swaying flower trampolines
        for (const f of flowers) {
          // Flexible curved stem
          c.strokeStyle = '#2d7d46';
          c.lineWidth = 7;
          c.lineCap = 'round';
          c.beginPath();
          c.moveTo(f.baseX, H - 22);
          c.quadraticCurveTo((f.baseX + f.x) / 2, (H + f.y) / 2, f.x, f.y + 8);
          c.stroke();
          // Pair of stem leaves
          oval(c, (f.baseX + f.x) / 2 - 14, (H + f.y) / 2 + 12, 14, 7, '#49ad63', -0.4);
          oval(c, (f.baseX + f.x) / 2 + 14, (H + f.y) / 2 - 4, 14, 7, '#49ad63', 0.4);

          // Blossom head with bounce squash
          c.save();
          c.translate(f.x, f.y + f.squash * 10);
          c.scale(1 + f.squash * 0.24, 1 - f.squash * 0.28);
          for (let p = 0; p < 6; p++) {
            const a = (p / 6) * Math.PI * 2 + Math.sin(t * 2 + f.phase) * 0.08;
            oval(c, Math.cos(a) * 20, Math.sin(a) * 10, 16, 11, f.col, a);
          }
          oval(c, 0, 0, 18, 10, '#ffe04a');
          if (f.bloom > 0) {
            c.strokeStyle = `rgba(255,244,170,${f.bloom.toFixed(2)})`;
            c.lineWidth = 3;
            c.beginPath(); c.ellipse(0, 0, 26 + (1 - f.bloom) * 18, 14 + (1 - f.bloom) * 8, 0, 0, 7); c.stroke();
          }
          c.restore();
        }

        // Brass garden sprinklers
        for (const sp of sprinklers) {
          box(c, sp.x - 14, sp.y - 8, 28, 14, 5, '#b87b2d');
          dot(c, sp.x, sp.y - 10, 7, '#e6b15c');
        }

        // Sprinkler droplets
        for (const d of drops) {
          dot(c, d.x, d.y, d.r + 2, '#5cc4ff55');
          dot(c, d.x, d.y, d.r, '#70dcff');
          dot(c, d.x - 2, d.y - 2, 2.5, '#fff');
        }

        // Golden pollen orbs
        for (const o of orbs) {
          const oy = o.y + Math.sin(o.bob) * 8;
          dot(c, o.x, oy, o.r + 6, o.gold ? '#ffe04a44' : '#fff28a33');
          if (o.gold) draw(c, 'star', o.x, oy, o.r + 1, '#ffd43b', t * 2);
          else dot(c, o.x, oy, o.r, '#ffe45e');
          dot(c, o.x - 3, oy - 3, 3.5, '#fff');
        }

        // Fuzzy bumblebee
        if (bee.inv <= 0 || Math.sin(t * 26) > 0) {
          c.save();
          c.translate(bee.x, bee.y);
          c.rotate(clamp(bee.vx * 0.0008, -0.35, 0.35));
          c.scale(bee.facing, 1);
          // Fluttering translucent wings
          const wf = Math.sin(bee.wing) * 0.45;
          c.save(); c.rotate(-0.3 + wf); oval(c, -6, -15, 11, 7, 'rgba(255,255,255,0.82)'); c.restore();
          c.save(); c.rotate(0.25 - wf); oval(c, 5, -14, 10, 6, 'rgba(255,255,255,0.75)'); c.restore();
          // Plump fuzzy bee body
          oval(c, 0, 0, 19, 14, '#ffd43b');
          // Stripes clipped nicely
          box(c, -9, -12, 5, 24, 2, '#2d241c');
          box(c, 0, -13, 5, 26, 2, '#2d241c');
          // Cute cheeks & eyes
          dot(c, 12, 4, 3.5, '#ff85a2');
          eyes(c, 11, -2, 3.5, 3.8, 0.3, 0, t);
          // Little antennae
          line(c, [[14, -10], [19, -18]], '#2d241c', 2);
          dot(c, 19, -18, 2.5, '#ffd43b');
          c.restore();
        }

        words(c, chain > 1 ? `POLLEN CHAIN ×${chain}` : 'BOUNCE ON FLOWERS!', W / 2, 36, 14, '#245234');
      },
    };
  },
};

// ---------- 2. Snail Dash (snailrace)
export const snailrace = {
  id: 'snailrace', look: .55,
  name: 'Snail Dash',
  colour: '#6ee07a',
  back: '#285936',
  blurb: 'Slingshot around the mossy garden track',
  tip: 'Pull back and release anywhere to slingshot your turbo-shell snail, or use arrows + Space!',
  how: 'Drag backward and let go (or steer with Left/Right and press Space) to slingshot your cheerful snail around the curving mossy track. Munch crisp lettuce boosts, dodge squishy mud puddles, and rack up laps before time runs out!',
  pad: [['left', 'right'], ['jump']],
  art: svg('<rect width="80" height="80" rx="14" fill="#3a7d4a"/><ellipse cx="40" cy="42" rx="28" ry="22" fill="none" stroke="#9be084" stroke-width="10"/><path d="M22 52q16 6 34 0c6-2 8-8 3-10q-10 4-37 2z" fill="#ffe194"/><circle cx="34" cy="39" r="14" fill="#ff8f4f" stroke="#a64b1d" stroke-width="2.5"/><path d="M34 39c0-5 6-5 6 0s-8 7-10 1" fill="none" stroke="#ffe194" stroke-width="2.5" stroke-linecap="round"/><circle cx="57" cy="35" r="2.5" fill="#1d2350"/><circle cx="62" cy="37" r="2.5" fill="#1d2350"/>'),
  make({ W, H, fx, on, over }) {
    const CX = W / 2, CY = H / 2 + 12;
    const RX = 166, RY = 228, TRACK_W = 56;

    // Parametric point on the softly undulating garden oval
    function trackPt(theta, rOffset = 0) {
      const wob = 1 + 0.06 * Math.sin(theta * 2) - 0.04 * Math.cos(theta * 3);
      return [
        CX + Math.cos(theta) * (RX * wob + rOffset),
        CY + Math.sin(theta) * (RY * wob + rOffset),
      ];
    }

    let snail = { x: CX + RX, y: CY, vx: 0, vy: -95, a: -Math.PI / 2, turbo: 0, mud: 0, shellSpin: 0 };
    let dragStart = null, dragNow = null;
    let items = [], puddles = [], nextGate = 0, laps = 0, n = 0, timeLeft = 58, dashCool = 0, trail = [];
    const GATES = [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5]; // clockwise in canvas coords (+angle = CW)

    function populateTrack() {
      items = [];
      puddles = [];
      for (let i = 0; i < 8; i++) {
        const th = (i / 8) * Math.PI * 2 + 0.35;
        const off = (i % 2 ? 1 : -1) * 16;
        const [x, y] = trackPt(th, off);
        items.push({ x, y, th, golden: i % 4 === 1, got: false, cool: 0 });
      }
      for (let i = 0; i < 5; i++) {
        const th = (i / 5) * Math.PI * 2 + 0.72;
        const off = (i % 2 ? -18 : 18);
        const [x, y] = trackPt(th, off);
        puddles.push({ x, y, r: 19 + (i % 2) * 4, wob: rnd(0, 6) });
      }
    }

    function slingshot(dx, dy) {
      const mag = Math.hypot(dx, dy);
      if (mag < 8) return;
      const pow = clamp(mag * 3.1, 180, 440);
      snail.vx = (dx / mag) * pow;
      snail.vy = (dy / mag) * pow;
      snail.a = Math.atan2(dy, dx);
      snail.turbo = Math.max(snail.turbo, 0.35);
      dashCool = 0.25;
      sfx('whoosh', { vol: 0.55, rate: 1.2 });
      fx.burst(snail.x, snail.y, { n: 10, colours: ['#b8ff9e', '#ffe078', '#fff'], speed: 120, gravity: 0, size: 4 });
    }

    function kbBoost() {
      if (dashCool > 0) return;
      slingshot(Math.cos(snail.a) * 120, Math.sin(snail.a) * 120);
    }

    // Start at theta = 0 moving clockwise (+angle -> +y)
    snail.x = trackPt(0, 0)[0];
    snail.y = trackPt(0, 0)[1];
    snail.a = Math.PI / 2;
    snail.vx = 0;
    snail.vy = 140;
    nextGate = 1;
    populateTrack();
    on.note(`${Math.ceil(timeLeft)}s`);

    return {
      down(x, y) { dragStart = [x, y]; dragNow = [x, y]; },
      move(x, y) { if (dragStart) dragNow = [x, y]; },
      up(x, y) {
        if (!dragStart) return;
        const dx = dragStart[0] - x, dy = dragStart[1] - y;
        if (Math.hypot(dx, dy) > 16) {
          slingshot(dx, dy);
        } else {
          // Tap ahead of snail to zip toward tap point
          slingshot(x - snail.x, y - snail.y);
        }
        dragStart = null; dragNow = null;
      },
      press(k) {
        if (k === 'jump' || k === 'up' || k === 'go') kbBoost();
      },
      auto(t) {
        const curTh = (Math.atan2((snail.y - CY) / RY, (snail.x - CX) / RX) + Math.PI * 2) % (Math.PI * 2);
        const lookTh = curTh + 0.42;
        // Prefer nearby lettuce ahead, otherwise track center
        let target = trackPt(lookTh, 0);
        const ahead = items.find((it) => {
          if (it.got) return false;
          const d = (it.th - curTh + Math.PI * 2) % (Math.PI * 2);
          return d > 0.08 && d < 0.75;
        });
        if (ahead) target = [ahead.x, ahead.y];
        // Steer around close mud puddles
        const mud = puddles.find((p) => Math.hypot(p.x - snail.x, p.y - snail.y) < 58);
        if (mud) {
          target = [target[0] + (snail.x - mud.x) * 1.4, target[1] + (snail.y - mud.y) * 1.4];
        }
        const wantA = Math.atan2(target[1] - snail.y, target[0] - snail.x);
        const diff = Math.atan2(Math.sin(wantA - snail.a), Math.cos(wantA - snail.a));
        snail.a += clamp(diff, -0.22, 0.22);
        const spd = Math.hypot(snail.vx, snail.vy);
        if (spd < 235 && dashCool <= 0) {
          slingshot(Math.cos(snail.a) * 115, Math.sin(snail.a) * 115);
        }
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        if (dt) {
          timeLeft -= dt;
          dashCool = Math.max(0, dashCool - dt);
          snail.turbo = Math.max(0, snail.turbo - dt);
          snail.mud = Math.max(0, snail.mud - dt);
          on.note(`${Math.max(0, Math.ceil(timeLeft))}s · L${laps + 1}`);
          if (timeLeft <= 0) over(n, `Zoomed ${laps} lap${laps === 1 ? '' : 's'} around the moss!`);

          if (keys.has('left')) snail.a -= 3.8 * dt;
          if (keys.has('right')) snail.a += 3.8 * dt;
          if (keys.has('up')) {
            snail.vx += Math.cos(snail.a) * 280 * dt;
            snail.vy += Math.sin(snail.a) * 280 * dt;
          }

          // Gentle forward crawl + smooth friction
          const dragMul = snail.mud > 0 ? 0.16 : 0.48;
          snail.vx *= Math.pow(dragMul, dt);
          snail.vy *= Math.pow(dragMul, dt);
          const crawl = snail.turbo > 0 ? 180 : snail.mud > 0 ? 45 : 95;
          snail.vx += Math.cos(snail.a) * crawl * dt;
          snail.vy += Math.sin(snail.a) * crawl * dt;

          snail.x += snail.vx * dt;
          snail.y += snail.vy * dt;

          const spd = Math.hypot(snail.vx, snail.vy);
          if (spd > 28 && !keys.has('left') && !keys.has('right')) {
            const velA = Math.atan2(snail.vy, snail.vx);
            const diff = Math.atan2(Math.sin(velA - snail.a), Math.cos(velA - snail.a));
            snail.a += diff * Math.min(1, dt * 6);
          }
          snail.shellSpin += spd * dt * 0.04;

          // Keep snail softly cushioned inside the curving mossy track walls
          const curTh = (Math.atan2((snail.y - CY) / RY, (snail.x - CX) / RX) + Math.PI * 2) % (Math.PI * 2);
          const [tx, ty] = trackPt(curTh, 0);
          const ox = snail.x - tx, oy = snail.y - ty;
          const dist = Math.hypot(ox, oy) || 1;
          if (dist > TRACK_W - 14) {
            const nx = ox / dist, ny = oy / dist;
            snail.x = tx + nx * (TRACK_W - 14);
            snail.y = ty + ny * (TRACK_W - 14);
            const dotV = snail.vx * nx + snail.vy * ny;
            if (dotV > 0) {
              snail.vx -= 1.55 * dotV * nx;
              snail.vy -= 1.55 * dotV * ny;
              sfx('bump', { vol: 0.35, rate: 1.2 });
            }
          }

          // Sparkling slime trail
          if (spd > 50) {
            trail.push({ x: snail.x, y: snail.y, l: 0.55, col: snail.turbo > 0 ? '#a8ff6b' : '#d6f5c9' });
            if (trail.length > 42) trail.shift();
          }
          for (const tr of trail) tr.l -= dt;
          trail = trail.filter((tr) => tr.l > 0);

          // Lettuce boost pickups
          for (const it of items) {
            if (it.got) {
              it.cool -= dt;
              if (it.cool <= 0) it.got = false;
              continue;
            }
            if (Math.hypot(snail.x - it.x, snail.y - it.y) < 28) {
              it.got = true;
              it.cool = 6.5;
              const pts = it.golden ? 50 : 25;
              n += pts;
              on.score(n, true);
              snail.turbo = 1.25;
              const boostA = Math.atan2(snail.vy, snail.vx);
              snail.vx += Math.cos(boostA) * 185;
              snail.vy += Math.sin(boostA) * 185;
              sfx(it.golden ? 'coin' : 'eat', { rate: 1.08 });
              fx.burst(it.x, it.y, { n: 16, colours: [it.golden ? '#ffe04a' : '#8aff70', '#fff'], speed: 160, gravity: 0 });
              shout(fx, W, it.x, it.y - 18, it.golden ? `Golden Leaf +${pts}` : `Turbo! +${pts}`, '#d8ff99', 12);
            }
          }

          // Salt-free mud puddles
          for (const p of puddles) {
            if (Math.hypot(snail.x - p.x, snail.y - p.y) < p.r + 10) {
              if (snail.mud <= 0.05) {
                sfx('squish', { vol: 0.55 });
                fx.burst(snail.x, snail.y, { n: 10, colours: ['#7d5836', '#a87b4f'], speed: 95, gravity: 0, size: 4 });
              }
              snail.mud = 0.65;
              snail.vx *= Math.pow(0.25, dt);
              snail.vy *= Math.pow(0.25, dt);
            }
          }

          // Gate & lap detection (clockwise around track)
          const gTh = GATES[nextGate];
          const gDiff = Math.abs(Math.atan2(Math.sin(curTh - gTh), Math.cos(curTh - gTh)));
          if (gDiff < 0.36) {
            nextGate = (nextGate + 1) % GATES.length;
            if (nextGate === 1) {
              laps++;
              n += 100;
              timeLeft = Math.min(70, timeLeft + 7);
              on.score(n, true);
              sfx('level-up', { rate: 1 + Math.min(laps, 6) * 0.05 });
              fx.burst(snail.x, snail.y, { n: 26, colours: ['#ffe04a', '#7dff8b', '#fff'], shapes: ['star'] });
              shout(fx, W, W / 2, 120, `LAP ${laps}! +100 & +7s`, '#ffe04a', 15);
            } else {
              n += 15;
              on.score(n);
              sfx('tick', { vol: 0.4, rate: 1.2 });
            }
          }
        }

        // Lush garden lawn backdrop
        sky(c, W, H, '#245232', '#2f6e3f', '#1f4a2b');
        // Decorative garden pebbles & clovers in grass
        for (let i = 0; i < 20; i++) {
          dot(c, (i * 97 + 23) % W, (i * 139 + 41) % H, 5 + (i % 3) * 2, '#3d854f55');
        }

        // Draw curving mossy track (outer border, rich moss road, inner clover island)
        c.lineJoin = 'round';
        const traceLoop = () => {
          c.beginPath();
          for (let i = 0; i <= 72; i++) {
            const [x, y] = trackPt((i / 72) * Math.PI * 2, 0);
            if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
          }
          c.closePath();
        };
        traceLoop(); c.strokeStyle = '#6c5840'; c.lineWidth = TRACK_W * 2 + 16; c.stroke();
        traceLoop(); c.strokeStyle = '#539e5a'; c.lineWidth = TRACK_W * 2; c.stroke();
        traceLoop(); c.strokeStyle = '#7acc74'; c.lineWidth = TRACK_W * 1.45; c.stroke();
        traceLoop(); c.strokeStyle = '#ffffff38'; c.lineWidth = 3; c.setLineDash([12, 14]); c.stroke(); c.setLineDash([]);

        // Center garden pond & stepping stone ornament
        oval(c, CX, CY, 52, 74, '#367546');
        oval(c, CX, CY, 34, 48, '#53b8d9');
        oval(c, CX - 8, CY - 14, 12, 18, '#8ce6ff55');
        words(c, `LAP ${laps + 1}`, CX, CY + 2, 16, '#fff');

        // Twig checkered finish line at theta = 0 (right side)
        const [fx0, fy0] = trackPt(0, -TRACK_W + 6);
        const [fx1, fy1] = trackPt(0, TRACK_W - 6);
        for (let i = 0; i < 6; i++) {
          const u = i / 6;
          box(c, fx0 + (fx1 - fx0) * u, fy0 - 6, (fx1 - fx0) / 6, 12, 2, i % 2 ? '#fff' : '#2d4a2f');
        }

        // Mud puddles
        for (const p of puddles) {
          oval(c, p.x, p.y, p.r * 1.15, p.r * 0.85, '#6e4b2c', Math.sin(p.wob) * 0.5);
          oval(c, p.x - 4, p.y - 3, p.r * 0.55, p.r * 0.35, '#8c643f');
        }

        // Slime trail
        for (const tr of trail) {
          dot(c, tr.x, tr.y, 7 * (tr.l / 0.55), tr.col + '88');
        }

        // Crisp lettuce boosts
        for (const it of items) {
          if (it.got) continue;
          const pulse = 1 + Math.sin(t * 5 + it.th) * 0.1;
          c.save(); c.translate(it.x, it.y); c.scale(pulse, pulse);
          dot(c, 0, 0, 14, it.golden ? '#ffe04a44' : '#9dff7044');
          for (let k = 0; k < 5; k++) {
            const a = (k / 5) * Math.PI * 2 + t;
            dot(c, Math.cos(a) * 6, Math.sin(a) * 6, 7, it.golden ? '#ffd43b' : '#5ed658');
          }
          dot(c, 0, 0, 6, it.golden ? '#fff5b8' : '#c6ff9e');
          c.restore();
        }

        // Slingshot aim preview line when dragging
        if (dragStart && dragNow) {
          const dx = dragStart[0] - dragNow[0], dy = dragStart[1] - dragNow[1];
          const mag = Math.min(130, Math.hypot(dx, dy));
          if (mag > 12) {
            const nx = dx / (Math.hypot(dx, dy) || 1), ny = dy / (Math.hypot(dx, dy) || 1);
            c.strokeStyle = '#fff59d';
            c.lineWidth = 4;
            c.setLineDash([7, 7]);
            c.beginPath();
            c.moveTo(snail.x, snail.y);
            c.lineTo(snail.x + nx * mag * 1.1, snail.y + ny * mag * 1.1);
            c.stroke();
            c.setLineDash([]);
            dot(c, snail.x + nx * mag * 1.1, snail.y + ny * mag * 1.1, 6, '#ffe04a');
          }
        }

        // Cheerful turbo-shell snail
        c.save();
        c.translate(snail.x, snail.y);
        c.rotate(snail.a);
        if (snail.turbo > 0) {
          dot(c, -18, 0, 11 + Math.sin(t * 25) * 3, '#a8ff6b88');
        }
        // Soft body
        oval(c, 4, 0, 20, 10, '#ffe39c');
        // Eye stalks
        line(c, [[16, -4], [24, -9]], '#e6be6c', 3);
        line(c, [[16, 4], [24, 9]], '#e6be6c', 3);
        dot(c, 25, -9, 4, '#fff'); dot(c, 26, -9, 2, '#1d2350');
        dot(c, 25, 9, 4, '#fff'); dot(c, 26, 9, 2, '#1d2350');
        // Swirled turbo shell
        dot(c, -4, 0, 14, snail.turbo > 0 ? '#ff6f3c' : '#e8823c');
        c.strokeStyle = '#fff2c2';
        c.lineWidth = 2.5;
        c.beginPath();
        for (let i = 0; i < 16; i++) {
          const a = i * 0.45 + snail.shellSpin;
          const r = i * 0.65;
          const px = -4 + Math.cos(a) * r, py = Math.sin(a) * r;
          if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
        }
        c.stroke();
        c.restore();

        words(c, 'DRAG BACK TO SLINGSHOT · ARROWS + SPACE', W / 2, 26, 12, '#d8ffbf');
      },
    };
  },
};

// ---------- 3. Sunbeam Catch (sprout)
export const sprout = {
  id: 'sprout', look: .55,
  name: 'Sunbeam Catch',
  colour: '#ffe052',
  back: '#285e4c',
  blurb: 'Bounce sunbeams onto thirsty seedlings',
  tip: 'Slide your brass mirror left/right and tilt its angle to aim the golden beam onto glowing sprouts!',
  how: 'Move the mouse or drag your finger (or use Left/Right to slide and Up/Down to tilt) to bounce warm beams of sunlight from the greenhouse roof onto thirsty seedlings so they burst into bloom before sunset!',
  pad: [['left', 'right'], ['up', 'down']],
  art: svg('<rect width="80" height="80" rx="14" fill="#2e6b54"/><path d="M18 10L40 52L64 26" fill="none" stroke="#ffe46b" stroke-width="6" stroke-linecap="round" opacity="0.85"/><rect x="24" y="50" width="32" height="8" rx="4" transform="rotate(-14 40 54)" fill="#d49b38" stroke="#fff3b0" stroke-width="2"/><path d="M56 38h14l-2 14H58z" fill="#c9653c"/><circle cx="63" cy="24" r="9" fill="#ff8ac4"/><circle cx="63" cy="24" r="4" fill="#ffe04a"/>'),
  make({ W, H, fx, on, over }) {
    const RAIL_Y = H - 102;
    const SLOTS = [
      { x: 64, y: 170 }, { x: W - 64, y: 170 },
      { x: 62, y: 295 }, { x: W - 62, y: 295 },
      { x: 74, y: 410 }, { x: W - 74, y: 410 },
      { x: W / 2, y: 148 },
    ];
    const PETALS = ['#ff7eb6', '#ffd43b', '#8ce8ff', '#ff9b54', '#c594ff'];

    let mirror = { x: W / 2, tilt: -0.25 }; // tilt in radians (-1.05..1.05)
    let skylight = { x: W / 2, angle: Math.PI / 2, phase: 0 };
    let pots = [], n = 0, bloomed = 0, streak = 0, timeLeft = 55, ptr = null, sparkleT = 0;

    function spawnSprout() {
      const free = SLOTS.filter((s) => !pots.some((p) => p.slot === s));
      if (!free.length) return;
      const slot = pick(free);
      pots.push({
        slot, x: slot.x, y: slot.y,
        grow: 0,
        need: rnd(0.85, 1.15),
        col: pick(PETALS),
        rare: Math.random() < 0.22,
        lit: false,
        bloomAnim: 0,
      });
    }

    // Ray-circle intersection helper: ray from (ox,oy) with unit dir (dx,dy) to circle (cx,cy,r)
    function hitCircle(ox, oy, dx, dy, cx, cy, r) {
      const vx = cx - ox, vy = cy - oy;
      const proj = vx * dx + vy * dy;
      if (proj < 0) return null;
      const d2 = (vx * vx + vy * vy) - proj * proj;
      if (d2 > r * r) return null;
      return proj;
    }

    // Current incoming sunbeam vector & hit point on mirror rail
    function beamGeometry() {
      const sx = W / 2 + Math.sin(skylight.phase * 0.42) * 145;
      const sy = 16;
      const inDx = mirror.x - sx;
      const inDy = RAIL_Y - sy;
      const len = Math.hypot(inDx, inDy) || 1;
      const ix = inDx / len, iy = inDy / len;
      // Mirror surface normal points generally upward, rotated by mirror.tilt
      const nx = Math.sin(mirror.tilt), ny = -Math.cos(mirror.tilt);
      // Reflect incoming ray I across normal N: R = I - 2*(I·N)*N
      const d = ix * nx + iy * ny;
      let rx = ix - 2 * d * nx;
      let ry = iy - 2 * d * ny;
      // Keep reflected ray pointing into the greenhouse (up/sideways)
      const rLen = Math.hypot(rx, ry) || 1;
      rx /= rLen; ry /= rLen;
      return { sx, sy, ix, iy, rx, ry };
    }

    spawnSprout();
    spawnSprout();
    spawnSprout();
    on.note(`${Math.ceil(timeLeft)}s`);

    return {
      down(x, y) { ptr = [x, y]; },
      move(x, y) { ptr = [x, y]; },
      hover(x, y) { ptr = [x, y]; },
      up() { ptr = null; },
      press(k) {
        if (k === 'left' || k === 'right' || k === 'up' || k === 'down') ptr = null;
        if (k === 'jump' || k === 'go') mirror.tilt = -mirror.tilt;
      },
      auto() {
        const active = pots.filter((p) => p.bloomAnim <= 0);
        if (!active.length) return;
        const target = [...active].sort((a, b) => (b.grow / b.need) - (a.grow / a.need))[0];
        // Position mirror below/opposite the target so reflection is crisp
        const wantX = clamp(W / 2 + (W / 2 - target.x) * 0.35, 90, W - 90);
        mirror.x += (wantX - mirror.x) * 0.14;
        const sx = W / 2 + Math.sin(skylight.phase * 0.42) * 145;
        const inA = Math.atan2(RAIL_Y - 16, mirror.x - sx); // incoming ray angle
        const outA = Math.atan2(target.y - RAIL_Y, target.x - mirror.x); // desired outgoing angle
        // Normal bisects -in (pointing back to sun) and out (pointing to target)
        const bx = -Math.cos(inA) + Math.cos(outA);
        const by = -Math.sin(inA) + Math.sin(outA);
        const normA = Math.atan2(by, bx); // normal angle; upright is -PI/2
        const wantTilt = clamp(normA + Math.PI / 2, -1.05, 1.05);
        mirror.tilt += (wantTilt - mirror.tilt) * 0.22;
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        if (dt) {
          skylight.phase += dt;
          timeLeft -= dt;
          sparkleT -= dt;
          on.note(`${Math.max(0, Math.ceil(timeLeft))}s · ✿${bloomed}`);
          if (timeLeft <= 0) over(n, `You bloomed ${bloomed} sunlit flower${bloomed === 1 ? '' : 's'}!`);

          if (keys.has('left')) { ptr = null; mirror.x -= 290 * dt; }
          if (keys.has('right')) { ptr = null; mirror.x += 290 * dt; }
          if (keys.has('up')) { ptr = null; mirror.tilt -= 1.85 * dt; }
          if (keys.has('down')) { ptr = null; mirror.tilt += 1.85 * dt; }

          if (ptr) {
            const [px, py] = ptr;
            if (py > RAIL_Y - 45) {
              // Dragging near the rail slides the mirror smoothly
              mirror.x += (clamp(px, 64, W - 64) - mirror.x) * Math.min(1, dt * 14);
            } else {
              // Pointing up in the greenhouse aims the reflected beam right toward the pointer!
              const sx = W / 2 + Math.sin(skylight.phase * 0.42) * 145;
              const inA = Math.atan2(RAIL_Y - 16, mirror.x - sx);
              const outA = Math.atan2(py - RAIL_Y, px - mirror.x);
              const bx = -Math.cos(inA) + Math.cos(outA);
              const by = -Math.sin(inA) + Math.sin(outA);
              const wantTilt = clamp(Math.atan2(by, bx) + Math.PI / 2, -1.05, 1.05);
              mirror.tilt += (wantTilt - mirror.tilt) * Math.min(1, dt * 16);
              const gentleX = clamp(W / 2 + (W / 2 - px) * 0.28, 72, W - 72);
              mirror.x += (gentleX - mirror.x) * Math.min(1, dt * 3.5);
            }
          }
          mirror.x = clamp(mirror.x, 60, W - 60);
          mirror.tilt = clamp(mirror.tilt, -1.05, 1.05);

          const { rx, ry } = beamGeometry();
          for (const p of pots) {
            p.lit = false;
            if (p.bloomAnim > 0) {
              p.bloomAnim -= dt;
              continue;
            }
            const dist = hitCircle(mirror.x, RAIL_Y, rx, ry, p.x, p.y - 12, 42);
            if (dist !== null) {
              p.lit = true;
              p.grow += dt * 1.15;
              if (sparkleT <= 0) {
                sparkleT = 0.14;
                fx.burst(p.x, p.y - 18, { n: 3, colours: ['#fff29c', '#ffd43b'], speed: 60, gravity: -30, size: 3, life: 0.45 });
              }
              if (p.grow >= p.need) {
                p.bloomAnim = 0.85;
                bloomed++;
                streak++;
                const pts = (p.rare ? 80 : 45) + Math.min(40, streak * 5);
                n += pts;
                timeLeft = Math.min(60, timeLeft + 3.5);
                on.score(n, true);
                sfx(p.rare ? 'magic' : 'chime', { rate: 1 + Math.min(streak, 10) * 0.04 });
                fx.burst(p.x, p.y - 22, { n: 24, colours: [p.col, '#ffe04a', '#fff'], shapes: ['star', 'dot'] });
                shout(fx, W, p.x, p.y - 46, p.rare ? `Golden Bloom! +${pts}` : `Bloomed! +${pts}`, '#fff3a1', 13);
              }
            } else {
              p.grow = Math.max(0, p.grow - dt * 0.12);
            }
          }
          pots = pots.filter((p) => !(p.grow >= p.need && p.bloomAnim <= 0));
          while (pots.filter((p) => p.bloomAnim <= 0).length < 3) spawnSprout();
        }

        // Sky warms smoothly from morning teal to golden sunset
        const sunK = clamp(1 - timeLeft / 55, 0, 1);
        const topCol = sunK < 0.5 ? '#265c52' : '#4a304d';
        const midCol = sunK < 0.5 ? '#3e8c6e' : '#a85a52';
        const botCol = sunK < 0.5 ? '#244d3e' : '#45283a';
        sky(c, W, H, topCol, midCol, botCol);
        greenhouseFrame(c, W, H, t, '#fff2c433');

        const { sx, sy, rx, ry } = beamGeometry();

        // Draw incoming golden sunbeam & reflected beam
        c.save();
        c.lineCap = 'round';
        // Outer glow
        c.strokeStyle = 'rgba(255, 232, 110, 0.25)';
        c.lineWidth = 34;
        c.beginPath(); c.moveTo(sx, sy); c.lineTo(mirror.x, RAIL_Y); c.lineTo(mirror.x + rx * 680, RAIL_Y + ry * 680); c.stroke();
        // Core sunlit ray
        c.strokeStyle = 'rgba(255, 248, 185, 0.78)';
        c.lineWidth = 12;
        c.beginPath(); c.moveTo(sx, sy); c.lineTo(mirror.x, RAIL_Y); c.lineTo(mirror.x + rx * 680, RAIL_Y + ry * 680); c.stroke();
        c.restore();

        // Skylight sun glow
        dot(c, sx, sy + 4, 24, '#ffe47888');
        dot(c, sx, sy + 4, 13, '#fff9d6');

        // Potted seedlings on wooden greenhouse brackets
        for (const p of pots) {
          // Wooden shelf bracket
          box(c, p.x - 32, p.y + 18, 64, 9, 4, '#6e4528');
          // Terracotta pot
          c.fillStyle = p.rare ? '#e6a832' : '#c9653c';
          c.beginPath();
          c.moveTo(p.x - 20, p.y - 4); c.lineTo(p.x + 20, p.y - 4);
          c.lineTo(p.x + 14, p.y + 18); c.lineTo(p.x - 14, p.y + 18);
          c.closePath(); c.fill();
          box(c, p.x - 23, p.y - 10, 46, 8, 3, p.rare ? '#ffd452' : '#e07a50');

          const prog = clamp(p.grow / p.need, 0, 1);
          const stemH = 14 + prog * 28;
          line(c, [[p.x, p.y - 10], [p.x, p.y - 10 - stemH]], '#4ad468', 5);
          oval(c, p.x - 10, p.y - 14 - stemH * 0.4, 9, 5, '#66e87c', -0.4);
          oval(c, p.x + 10, p.y - 14 - stemH * 0.4, 9, 5, '#66e87c', 0.4);

          if (p.lit) {
            dot(c, p.x, p.y - 12 - stemH, 26, 'rgba(255, 240, 130, 0.35)');
          }

          if (p.bloomAnim > 0) {
            const s = 1 + (1 - p.bloomAnim) * 0.4;
            c.save(); c.translate(p.x, p.y - 12 - stemH); c.scale(s, s);
            for (let k = 0; k < 6; k++) {
              const a = (k / 6) * Math.PI * 2 + t * 2;
              dot(c, Math.cos(a) * 11, Math.sin(a) * 11, 8, p.col);
            }
            dot(c, 0, 0, 7, '#ffe04a');
            c.restore();
          } else {
            // Closed bud swelling as it drinks sunlight
            dot(c, p.x, p.y - 12 - stemH, 7 + prog * 7, p.col);
            // Circular sunlight growth ring
            c.strokeStyle = '#ffffff44'; c.lineWidth = 4;
            c.beginPath(); c.arc(p.x, p.y + 4, 11, 0, 7); c.stroke();
            c.strokeStyle = '#ffe04a';
            c.beginPath(); c.arc(p.x, p.y + 4, 11, -Math.PI / 2, -Math.PI / 2 + prog * Math.PI * 2); c.stroke();
          }
        }

        // Brass mirror rail & tilting greenhouse mirror
        box(c, 36, RAIL_Y + 14, W - 72, 10, 5, '#8c5e27');
        box(c, 36, RAIL_Y + 14, W - 72, 4, 2, '#d4a14c');
        c.save();
        c.translate(mirror.x, RAIL_Y);
        c.rotate(mirror.tilt);
        box(c, -46, -6, 92, 15, 7, '#b57b2a');
        box(c, -42, -9, 84, 8, 4, '#d6f8ff');
        box(c, -36, -7, 72, 3, 2, '#fff');
        c.restore();
        dot(c, mirror.x, RAIL_Y + 14, 9, '#f0be60');

        words(c, 'AIM REFLECTED SUNBEAM AT SPROUTS!', W / 2, H - 30, 13, '#fff3b8');
      },
    };
  },
};

// ---------- 4. Leaf Climb (ladybug)
export const ladybug = {
  id: 'ladybug', look: .55,
  name: 'Leaf Climb',
  colour: '#ff5263',
  back: '#2d7a47',
  blurb: 'Climb the giant beanstalk & snack on aphids',
  tip: 'Hop between left, center, and right leaves to dodge falling dewdrops — tap Space to wing-dash!',
  how: 'Use Left/Right arrows or tap left, middle, or right of the beanstalk to hop around rolling dewdrops and munch cheeky green aphids! Press Space or Up for a quick ladybug wing-dash upward.',
  pad: [['left', 'right'], ['jump']],
  art: svg('<rect width="80" height="80" rx="14" fill="#46a35e"/><path d="M40 76q-8-20 0-40t0-32" fill="none" stroke="#1e5e32" stroke-width="10" stroke-linecap="round"/><ellipse cx="22" cy="52" rx="14" ry="8" transform="rotate(-18 22 52)" fill="#7ce06e"/><ellipse cx="58" cy="34" rx="14" ry="8" transform="rotate(18 58 34)" fill="#7ce06e"/><circle cx="40" cy="40" r="14" fill="#ff4757"/><path d="M40 26v28" stroke="#1d2350" stroke-width="2.5"/><circle cx="34" cy="37" r="3" fill="#1d2350"/><circle cx="46" cy="37" r="3" fill="#1d2350"/><circle cx="35" cy="46" r="2.5" fill="#1d2350"/><circle cx="45" cy="46" r="2.5" fill="#1d2350"/><circle cx="40" cy="26" r="6" fill="#1d2350"/>'),
  make({ W, H, fx, on, over }) {
    const LANE_OFF = [-108, 0, 108];
    let lane = 1, bugX = W / 2, bugY = H - 155, hopAnim = 0, dashT = 0, inv = 0;
    let climbDist = 0, scrollY = 0, speed = 155, n = 0, combo = 0, lives = 4;
    let items = [], spawnT = 0.35, leaves = [];

    function stalkX(y, t) {
      return W / 2 + Math.sin(t * 1.3 + y * 0.008) * 18;
    }

    for (let y = -40; y < H + 80; y += 68) {
      leaves.push({ y, side: (Math.round(y / 68) % 2) ? 1 : -1 });
    }

    function spawnRow() {
      const dewLane = Math.floor(rnd(0, 3));
      const freeLanes = [0, 1, 2].filter((l) => l !== dewLane);
      items.push({ lane: dewLane, y: -36, kind: 'dew', r: 19, wob: rnd(0, 6) });
      // Occasionally add a second dewdrop on higher speed, always leaving at least 1 safe lane!
      if (speed > 210 && Math.random() < 0.38) {
        const dew2 = freeLanes.shift();
        items.push({ lane: dew2, y: -36, kind: 'dew', r: 19, wob: rnd(0, 6) });
      }
      const treatLane = pick(freeLanes);
      const gold = Math.random() < 0.2;
      items.push({ lane: treatLane, y: -36, kind: gold ? 'honey' : 'aphid', r: 16, wob: rnd(0, 6) });
    }

    function moveLane(delta) {
      const next = clamp(lane + delta, 0, 2);
      if (next !== lane) {
        lane = next;
        hopAnim = 1;
        sfx('jump', { vol: 0.45, rate: 1.3 });
      }
    }

    function dash() {
      if (dashT > 0) return;
      dashT = 0.55;
      sfx('whoosh', { vol: 0.55, rate: 1.4 });
      fx.burst(bugX, bugY + 14, { n: 10, colours: ['#ff7a8a', '#ffe078', '#fff'], speed: 120, gravity: 40, size: 4 });
    }

    // Seed an early friendly aphid so scoring starts promptly
    items.push({ lane: 1, y: 180, kind: 'aphid', r: 16, wob: 0 });
    items.push({ lane: 0, y: 60, kind: 'dew', r: 19, wob: 1 });
    items.push({ lane: 2, y: 60, kind: 'aphid', r: 16, wob: 2 });
    on.note(hearts(lives));

    return {
      down(x, y) {
        if (y < H * 0.28) { dash(); return; }
        const targetLane = x < W * 0.34 ? 0 : x > W * 0.66 ? 2 : 1;
        if (targetLane !== lane) { lane = targetLane; hopAnim = 1; sfx('jump', { vol: 0.45, rate: 1.3 }); }
        else dash();
      },
      press(k) {
        if (k === 'left') moveLane(-1);
        else if (k === 'right') moveLane(1);
        else if (k === 'jump' || k === 'up' || k === 'go') dash();
      },
      auto() {
        // Check upcoming threats in each lane between y=250 and y=bugY+25
        const safe = (l) => !items.some((it) => it.kind === 'dew' && it.lane === l && it.y > bugY - 195 && it.y < bugY + 24);
        const treat = items.find((it) => it.kind !== 'dew' && it.y > bugY - 220 && it.y < bugY - 10 && safe(it.lane));
        if (!safe(lane)) {
          const good = [0, 1, 2].filter(safe);
          if (good.length) {
            const pickL = good.sort((a, b) => Math.abs(a - lane) - Math.abs(b - lane))[0];
            moveLane(Math.sign(pickL - lane));
          } else {
            dash();
          }
        } else if (treat && treat.lane !== lane && safe(treat.lane)) {
          moveLane(Math.sign(treat.lane - lane));
        }
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        if (dt) {
          inv = Math.max(0, inv - dt);
          hopAnim = Math.max(0, hopAnim - dt * 5);
          dashT = Math.max(0, dashT - dt);

          const curSpd = (speed + Math.min(130, climbDist * 0.012)) * (dashT > 0 ? 1.8 : 1);
          scrollY += curSpd * dt;
          climbDist += curSpd * dt;
          if (Math.floor(climbDist / 75) > Math.floor((climbDist - curSpd * dt) / 75)) {
            n += 5;
            on.score(n);
          }

          for (const lf of leaves) {
            lf.y += curSpd * dt;
            if (lf.y > H + 60) lf.y -= (H + 140);
          }

          const targetX = stalkX(bugY, t) + LANE_OFF[lane];
          bugX += (targetX - bugX) * Math.min(1, dt * 16);

          spawnT -= dt;
          if (spawnT <= 0) {
            spawnT = Math.max(0.55, 1.05 - climbDist * 0.00004);
            spawnRow();
          }

          for (const it of items) {
            it.y += curSpd * (it.kind === 'dew' ? 1.18 : 1) * dt;
            it.wob += dt * 4;
            const ix = stalkX(it.y, t) + LANE_OFF[it.lane];
            if (Math.hypot(bugX - ix, bugY - it.y) < it.r + 18) {
              if (it.kind === 'dew') {
                if (dashT > 0) {
                  // Wing-dashing hops right over dewdrops!
                  it.gone = true;
                  n += 20; on.score(n, true);
                  sfx('pop', { rate: 1.3 });
                  shout(fx, W, ix, it.y - 16, 'Vault! +20', '#9be6ff', 12);
                } else if (inv <= 0) {
                  it.gone = true;
                  lives--;
                  combo = 0;
                  inv = 1.4;
                  on.note(hearts(lives));
                  sfx('splash', { vol: 0.7 });
                  fx.shake(8);
                  fx.burst(bugX, bugY, { n: 18, colours: ['#74d4ff', '#d6f5ff', '#fff'] });
                  shout(fx, W, bugX, bugY - 26, 'Dew Splash!', '#a6ecff', 13);
                  if (lives <= 0) over(n, `Climbed ${Math.round(climbDist / 20)} leaves high!`);
                }
              } else {
                it.gone = true;
                combo++;
                const pts = (it.kind === 'honey' ? 40 : 15) + Math.min(25, combo * 3);
                n += pts;
                on.score(n, true);
                sfx(it.kind === 'honey' ? 'sparkle' : 'eat', { rate: 1 + Math.min(combo, 10) * 0.04 });
                fx.burst(ix, it.y, { n: 14, colours: [it.kind === 'honey' ? '#ffe04a' : '#8eff7a', '#fff'], shapes: ['star', 'dot'] });
                shout(fx, W, ix, it.y - 18, it.kind === 'honey' ? `Honeydew +${pts}` : `Yum! +${pts}`, '#fff39e', 12);
              }
            }
          }
          items = items.filter((it) => !it.gone && it.y < H + 50);
        }

        // Sunlit glasshouse sky backdrop
        sky(c, W, H, '#73d4ff', '#b9f0c8', '#5ec47c');
        greenhouseFrame(c, W, H, t, '#ffffff38');

        // Giant swaying beanstalk stem & alternating big leaves
        for (const lf of leaves) {
          const sx = stalkX(lf.y, t);
          oval(c, sx + lf.side * 106, lf.y, 58, 22, '#49b85c', lf.side * 0.16);
          oval(c, sx + lf.side * 104, lf.y - 3, 46, 12, '#73e07c', lf.side * 0.16);
        }
        // Center stalk ribbon
        c.strokeStyle = '#246b38'; c.lineWidth = 44; c.lineCap = 'round';
        c.beginPath();
        for (let y = -20; y <= H + 20; y += 24) {
          const sx = stalkX(y, t);
          if (y === -20) c.moveTo(sx, y); else c.lineTo(sx, y);
        }
        c.stroke();
        c.strokeStyle = '#3da355'; c.lineWidth = 28; c.stroke();

        // Draw dewdrops, cheeky aphids, and golden honeydew
        for (const it of items) {
          const ix = stalkX(it.y, t) + LANE_OFF[it.lane];
          if (it.kind === 'dew') {
            c.fillStyle = '#5ec8ff';
            c.beginPath();
            c.moveTo(ix, it.y - 22);
            c.quadraticCurveTo(ix + 20, it.y + 4, ix, it.y + 18);
            c.quadraticCurveTo(ix - 20, it.y + 4, ix, it.y - 22);
            c.fill();
            dot(c, ix - 5, it.y + 2, 4.5, '#e8fbff');
          } else if (it.kind === 'honey') {
            draw(c, 'star', ix, it.y, 16 + Math.sin(it.wob) * 2, '#ffd43b', t * 2);
            dot(c, ix, it.y, 6, '#fff8c4');
          } else {
            // Cheeky green aphid
            oval(c, ix, it.y, 14, 11, '#a2ff6b');
            eyes(c, ix, it.y - 2, 5, 3.5, 0, 0.2, t + it.wob);
            smile(c, ix, it.y + 2, 4, '#24522a', 2);
          }
        }

        // Lucky ladybird
        if (inv <= 0 || Math.sin(t * 26) > 0) {
          c.save();
          c.translate(bugX, bugY);
          const sc = 1 + hopAnim * 0.18 + (dashT > 0 ? 0.14 : 0);
          c.scale(sc, sc);
          // Wing-dash spread wings
          if (dashT > 0) {
            oval(c, -18, 2, 16, 8, 'rgba(255,255,255,0.8)', -0.4);
            oval(c, 18, 2, 16, 8, 'rgba(255,255,255,0.8)', 0.4);
          }
          // Head
          dot(c, 0, -16, 9, '#222233');
          eyes(c, 0, -18, 4.5, 3, 0, -0.3, t);
          // Red spotted shell
          oval(c, 0, 2, 17, 19, '#ff4757');
          line(c, [[0, -14], [0, 20]], '#222233', 2.5);
          for (const [dx, dy] of [[-7, -3], [7, -3], [-8, 8], [8, 8], [-4, 14], [4, 14]]) {
            dot(c, dx, dy, 3.2, '#222233');
          }
          c.restore();
        }

        words(c, combo > 2 ? `APHID STREAK ×${combo}` : 'HOP AROUND DEWDROPS!', W / 2, 34, 14, '#1d4f2c');
      },
    };
  },
};

// ---------- 5. Can Pour (watering)
export const watering = {
  id: 'watering', look: .55,
  name: 'Can Pour',
  colour: '#f08b49',
  back: '#2b5446',
  blurb: 'Pour arcing water into passing clay pots',
  tip: 'Lead moving flowerpots slightly so your arcing water stream lands right in the dry soil!',
  how: 'Slide the copper watering can left and right with arrows or your mouse/finger. Hold Space, Down, or press and hold to pour an arcing stream of sparkling water into passing clay flowerpots before they roll off dry!',
  pad: [['left', 'right'], ['jump']],
  art: svg('<rect width="80" height="80" rx="14" fill="#326653"/><rect x="14" y="18" width="26" height="18" rx="6" fill="#e07c3e" stroke="#8a3f15" stroke-width="2.5"/><path d="M40 24l14-6 3 6-14 6z" fill="#e07c3e"/><path d="M55 26q12 10 10 26" fill="none" stroke="#75e0ff" stroke-width="4" stroke-dasharray="4 4" stroke-linecap="round"/><path d="M46 56h24l-4 16H50z" fill="#c9653c"/><circle cx="58" cy="48" r="7" fill="#ffd43b"/>'),
  make({ W, H, fx, on, over }) {
    const CAN_Y = 122, SHELF_Y = H - 102;
    const FLOWERS = ['#ff7aa8', '#ffd43b', '#9b7dff', '#ff8f4f', '#72e3ff'];

    let can = { x: W / 2 - 40, tilt: 0, water: 100 };
    let pots = [], drops = [], n = 0, bloomed = 0, streak = 0, lives = 5;
    let spawnT = 0.25, pourT = 0, ptr = null, ptrHold = false, autoPour = false;

    function spawnPot(startX = null) {
      const rare = Math.random() < 0.18;
      const spd = rnd(46, 72) + Math.min(48, bloomed * 2.2);
      pots.push({
        x: startX ?? -36,
        y: SHELF_Y,
        vx: spd,
        fill: 0,
        need: rare ? 14 : 10,
        col: pick(FLOWERS),
        rare,
        done: false,
        bloomPop: 0,
      });
    }

    spawnPot(130);
    spawnPot(-10);
    on.note(hearts(lives));

    return {
      down(x) { ptr = clamp(x, 38, W - 70); ptrHold = true; },
      move(x) { ptr = clamp(x, 38, W - 70); },
      hover(x) { ptr = clamp(x, 38, W - 70); },
      up() { ptrHold = false; },
      press(k) { if (k === 'left' || k === 'right') ptr = null; },
      auto() {
        const dry = pots.filter((p) => !p.done).sort((a, b) => b.x - a.x)[0];
        if (!dry) { autoPour = false; return; }
        // Water spout is at can.x + 42 and arcs forward ~58px while falling ~400px (flight time ~0.78s)
        // So lead the moving pot nicely!
        const lead = dry.vx * 0.62 - 64;
        const wantX = clamp(dry.x + lead - 40, 36, W - 82);
        can.x += (wantX - can.x) * 0.16;
        autoPour = Math.abs(can.x - wantX) < 34 && can.water > 8;
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        if (dt) {
          if (keys.has('left')) { ptr = null; can.x -= 320 * dt; }
          if (keys.has('right')) { ptr = null; can.x += 320 * dt; }
          if (ptr !== null) can.x += (ptr - can.x) * Math.min(1, dt * 14);
          can.x = clamp(can.x, 36, W - 82);

          const pouring = (ptrHold || keys.has('jump') || keys.has('down') || autoPour) && can.water > 2;
          can.tilt += ((pouring ? 0.55 : 0) - can.tilt) * Math.min(1, dt * 12);

          if (pouring) {
            can.water = Math.max(0, can.water - dt * 16);
            pourT -= dt;
            if (pourT <= 0) {
              pourT = 0.042;
              const spoutX = can.x + 44, spoutY = CAN_Y + 8;
              drops.push({
                x: spoutX, y: spoutY,
                vx: 95 + rnd(-12, 12),
                vy: 55 + rnd(-10, 10),
                r: rnd(4.2, 5.6),
              });
              if (Math.random() < 0.25) sfx('bubble', { vol: 0.22, rate: rnd(1.1, 1.45) });
            }
          } else {
            // Fast refill when upright
            can.water = Math.min(100, can.water + dt * 36);
          }

          spawnT -= dt;
          if (spawnT <= 0) {
            spawnT = Math.max(1.5, 2.75 - Math.min(1.1, bloomed * 0.05));
            if (pots.length < 5) spawnPot();
          }

          // Update water drops & check hits on clay pots
          for (const d of drops) {
            d.vy += 680 * dt;
            d.x += d.vx * dt;
            d.y += d.vy * dt;
            for (const p of pots) {
              if (!p.done && d.y > p.y - 24 && d.y < p.y + 12 && Math.abs(d.x - p.x) < 34) {
                d.gone = true;
                p.fill++;
                fx.burst(d.x, p.y - 16, { n: 3, colours: ['#7ce8ff', '#fff'], speed: 65, gravity: 140, size: 3, life: 0.35 });
                if (p.fill >= p.need) {
                  p.done = true;
                  p.bloomPop = 1;
                  bloomed++;
                  streak++;
                  can.water = Math.min(100, can.water + 18);
                  const pts = (p.rare ? 60 : 30) + Math.min(35, streak * 5);
                  n += pts;
                  on.score(n, true);
                  sfx(p.rare ? 'sparkle' : 'chime', { rate: 1 + Math.min(streak, 10) * 0.04 });
                  fx.burst(p.x, p.y - 36, { n: 22, colours: [p.col, '#ffe04a', '#7ce8ff'], shapes: ['star', 'dot'] });
                  shout(fx, W, p.x, p.y - 58, p.rare ? `Orchid! +${pts}` : `Bloomed! +${pts}`, '#fff3a1', 13);
                }
                break;
              }
            }
          }
          drops = drops.filter((d) => !d.gone && d.y < SHELF_Y + 34 && d.x < W + 20);

          // Update conveyor pots
          for (const p of pots) {
            p.x += p.vx * dt;
            p.bloomPop = Math.max(0, p.bloomPop - dt * 2.4);
            if (p.x > W + 38) {
              p.gone = true;
              if (!p.done) {
                lives--;
                streak = 0;
                on.note(hearts(lives));
                sfx('bad', { vol: 0.65 });
                fx.shake(7);
                shout(fx, W, W - 70, SHELF_Y - 56, 'Dry Pot!', '#ff96a6', 13);
                if (lives <= 0) over(n, `Watered ${bloomed} happy greenhouse pot${bloomed === 1 ? '' : 's'}!`);
              }
            }
          }
          pots = pots.filter((p) => !p.gone);
        }

        // Warm greenhouse interior
        sky(c, W, H, '#326e5c', '#539c7d', '#284a3d');
        greenhouseFrame(c, W, H, t, '#ffffff2e');

        // Overhead brass rail
        box(c, 0, CAN_Y - 46, W, 10, 0, '#8a5d29');
        box(c, 0, CAN_Y - 46, W, 4, 0, '#e0b05e');

        // Wooden greenhouse potting shelf
        box(c, 0, SHELF_Y + 26, W, 22, 0, '#7a4b2a');
        box(c, 0, SHELF_Y + 26, W, 6, 0, '#a66b3f');
        box(c, 0, SHELF_Y + 48, W, H - (SHELF_Y + 48), 0, '#3a2417');

        // Clay flowerpots on shelf
        for (const p of pots) {
          const prog = clamp(p.fill / p.need, 0, 1);
          // Pot shadow
          oval(c, p.x, p.y + 26, 26, 6, '#0004');
          // Stem & flower
          const hStem = 12 + prog * 34;
          line(c, [[p.x, p.y - 12], [p.x, p.y - 12 - hStem]], p.done ? '#56e870' : '#7ec46b', 5);
          if (p.done) {
            const sc = 1 + p.bloomPop * 0.35;
            c.save(); c.translate(p.x, p.y - 14 - hStem); c.scale(sc, sc);
            for (let k = 0; k < 6; k++) {
              const a = (k / 6) * Math.PI * 2 + t * 1.5;
              dot(c, Math.cos(a) * 12, Math.sin(a) * 12, 8, p.col);
            }
            dot(c, 0, 0, 7, '#ffe04a');
            c.restore();
          } else {
            dot(c, p.x, p.y - 14 - hStem, 6 + prog * 5, p.col);
          }

          // Clay pot body
          c.fillStyle = p.rare ? '#e6a832' : '#cc663d';
          c.beginPath();
          c.moveTo(p.x - 27, p.y - 12); c.lineTo(p.x + 27, p.y - 12);
          c.lineTo(p.x + 19, p.y + 26); c.lineTo(p.x - 19, p.y + 26);
          c.closePath(); c.fill();
          box(c, p.x - 31, p.y - 20, 62, 10, 4, p.rare ? '#ffd452' : '#e37c52');
          // Soil dampness bar on pot
          box(c, p.x - 16, p.y + 4, 32, 7, 3, '#4a2916');
          if (prog > 0) box(c, p.x - 16, p.y + 4, 32 * prog, 7, 3, p.done ? '#7dff8b' : '#6be0ff');
        }

        // Arcing sparkling water droplets
        for (const d of drops) {
          dot(c, d.x, d.y, d.r + 2, '#6be0ff44');
          dot(c, d.x, d.y, d.r, '#80ebff');
          dot(c, d.x - 1.5, d.y - 1.5, 1.8, '#fff');
        }

        // Copper watering can hanging from rail trolley
        line(c, [[can.x, CAN_Y - 40], [can.x, CAN_Y - 12]], '#d4a14c', 4);
        dot(c, can.x, CAN_Y - 41, 7, '#f0be60');
        c.save();
        c.translate(can.x, CAN_Y);
        c.rotate(can.tilt);
        // Handle
        c.strokeStyle = '#b85c28'; c.lineWidth = 5;
        c.beginPath(); c.arc(-22, 0, 14, Math.PI * 0.5, Math.PI * 1.6); c.stroke();
        // Long copper spout
        line(c, [[16, 6], [42, -12]], '#d9763b', 9);
        oval(c, 45, -14, 7, 10, '#f29e5e', -0.5);
        // Can body
        box(c, -22, -16, 44, 34, 9, '#e07a3d');
        box(c, -16, -12, 14, 24, 5, '#f7a56866');
        // Water level indicator on can
        box(c, -14, 20, 28, 6, 3, '#4a2a18');
        box(c, -14, 20, 28 * (can.water / 100), 6, 3, '#72e3ff');
        c.restore();

        words(c, streak > 1 ? `BLOOM STREAK ×${streak}` : 'HOLD TO POUR INTO POTS!', W / 2, H - 24, 13, '#ffe7b8');
      },
    };
  },
};

// ---------- 6. Flutter Maze (butterfly)
export const butterfly = {
  id: 'butterfly', look: .55,
  name: 'Flutter Maze',
  colour: '#c482ff',
  back: '#284a70',
  blurb: 'Weave through soap-bubble rings in the breeze',
  tip: 'Tap Space or click for a wing-gust to blow prickly thistles away and zip through bubble rings!',
  how: 'Guide the twin-wing butterfly with arrow keys or your mouse/finger through drifting iridescent soap-bubble rings and blooming arches. Feel the swirling greenhouse breeze, and tap Space or click to gust prickly thistles aside!',
  pad: [['left', 'right', 'up', 'down'], ['jump']],
  art: svg('<rect width="80" height="80" rx="14" fill="#3a6b94"/><circle cx="52" cy="44" r="20" fill="none" stroke="#a6f2ff" stroke-width="4" opacity="0.8"/><ellipse cx="26" cy="30" rx="13" ry="10" transform="rotate(-24 26 30)" fill="#ff8ad4"/><ellipse cx="42" cy="30" rx="13" ry="10" transform="rotate(24 42 30)" fill="#ffb36b"/><ellipse cx="28" cy="44" rx="9" ry="7" transform="rotate(18 28 44)" fill="#c78eff"/><ellipse cx="40" cy="44" rx="9" ry="7" transform="rotate(-18 40 44)" fill="#ff8ad4"/><rect x="32" y="24" width="4" height="24" rx="2" fill="#2b2142"/>'),
  make({ W, H, fx, on, over }) {
    const RING_COLS = ['#94f2ff', '#ffb8f0', '#ffe885', '#a8ffbe'];
    let bf = { x: W / 2, y: H * 0.62, vx: 0, vy: 0, wing: 0, gust: 0, cool: 0, inv: 0 };
    let rings = [], thistles = [], ptr = null, n = 0, streak = 0, lives = 4, ringT = 0.3, thistleT = 1.9, cleared = 0;

    function spawnRing(nearCenter = false) {
      const x = nearCenter ? rnd(120, W - 120) : rnd(78, W - 78);
      const y = nearCenter ? rnd(170, 340) : -32;
      const arch = cleared > 0 && cleared % 4 === 3;
      rings.push({
        x, y,
        r: arch ? 40 : 34,
        arch,
        vy: rnd(56, 86) + Math.min(48, cleared * 2),
        wob: rnd(0, 6.28),
        col: pick(RING_COLS),
      });
    }

    function spawnThistle() {
      const fromLeft = Math.random() < 0.5;
      thistles.push({
        x: fromLeft ? -24 : W + 24,
        y: rnd(100, H - 140),
        vx: (fromLeft ? 1 : -1) * rnd(65, 105 + Math.min(45, cleared * 2)),
        vy: rnd(-24, 24),
        r: 17,
        rot: rnd(0, 6.28),
      });
    }

    function wingGust() {
      if (bf.cool > 0) return;
      bf.gust = 1;
      bf.cool = 0.6;
      sfx('whoosh', { vol: 0.5, rate: 1.45 });
      let blown = 0;
      for (const th of thistles) {
        if (Math.hypot(th.x - bf.x, th.y - bf.y) < 122) {
          th.gone = true;
          blown++;
          n += 15;
          on.score(n, true);
          fx.burst(th.x, th.y, { n: 12, colours: ['#fff', '#d4b8ff', '#a6f2ff'], speed: 150, gravity: 0, size: 4 });
        }
      }
      if (blown) {
        sfx('pop', { rate: 1.25 });
        shout(fx, W, bf.x, bf.y - 26, `Flutter Gust! +${blown * 15}`, '#d9f8ff', 12);
      }
      thistles = thistles.filter((th) => !th.gone);
    }

    spawnRing(true);
    spawnRing(true);
    on.note(hearts(lives));

    return {
      down(x, y) { ptr = [clamp(x, 30, W - 30), clamp(y, 44, H - 44)]; wingGust(); },
      move(x, y) { ptr = [clamp(x, 30, W - 30), clamp(y, 44, H - 44)]; },
      hover(x, y) { ptr = [clamp(x, 30, W - 30), clamp(y, 44, H - 44)]; },
      up() { ptr = null; },
      press(k) {
        if (k === 'left' || k === 'right' || k === 'up' || k === 'down') ptr = null;
        if (k === 'jump' || k === 'go') wingGust();
      },
      auto(t) {
        const threat = thistles.find((th) => Math.hypot(th.x - bf.x, th.y - bf.y) < 105);
        if (threat && bf.cool <= 0) wingGust();
        const target = [...rings].sort((a, b) => Math.hypot(a.x - bf.x, a.y - bf.y) - Math.hypot(b.x - bf.x, b.y - bf.y))[0];
        if (target) {
          ptr = [clamp(target.x, 42, W - 42), clamp(target.y, 64, H - 64)];
        } else {
          ptr = [W / 2 + Math.sin(t * 1.4) * 100, H * 0.55 + Math.cos(t * 1.1) * 70];
        }
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        const breezeX = Math.sin(t * 0.85) * 46;
        const breezeY = Math.cos(t * 0.65) * 20;

        if (dt) {
          bf.wing += dt * 16;
          bf.gust = Math.max(0, bf.gust - dt * 3);
          bf.cool = Math.max(0, bf.cool - dt);
          bf.inv = Math.max(0, bf.inv - dt);

          let ax = 0, ay = 0;
          if (keys.has('left')) { ptr = null; ax -= 1; }
          if (keys.has('right')) { ptr = null; ax += 1; }
          if (keys.has('up')) { ptr = null; ay -= 1; }
          if (keys.has('down')) { ptr = null; ay += 1; }
          if (ax || ay) {
            const len = Math.hypot(ax, ay) || 1;
            bf.vx += ((ax / len) * 320 + breezeX - bf.vx) * Math.min(1, dt * 8);
            bf.vy += ((ay / len) * 320 + breezeY - bf.vy) * Math.min(1, dt * 8);
          } else if (ptr) {
            const wantVx = clamp((ptr[0] - bf.x) * 5.8, -330, 330) + breezeX * 0.5;
            const wantVy = clamp((ptr[1] - bf.y) * 5.8, -330, 330) + breezeY * 0.5;
            bf.vx += (wantVx - bf.vx) * Math.min(1, dt * 9);
            bf.vy += (wantVy - bf.vy) * Math.min(1, dt * 9);
          } else {
            bf.vx += (breezeX - bf.vx) * Math.min(1, dt * 3);
            bf.vy += (breezeY - bf.vy) * Math.min(1, dt * 3);
          }

          bf.x = clamp(bf.x + bf.vx * dt, 26, W - 26);
          bf.y = clamp(bf.y + bf.vy * dt, 42, H - 42);

          ringT -= dt;
          if (ringT <= 0 && rings.length < 4) {
            ringT = Math.max(0.85, 1.45 - Math.min(0.5, cleared * 0.02));
            spawnRing();
          }

          thistleT -= dt;
          if (thistleT <= 0 && thistles.length < 4) {
            thistleT = Math.max(1.3, 2.5 - Math.min(1.0, cleared * 0.04));
            spawnThistle();
          }

          for (const r of rings) {
            r.wob += dt * 2.2;
            r.x = clamp(r.x + (Math.sin(r.wob) * 28 + breezeX * 0.35) * dt, 54, W - 54);
            r.y += r.vy * dt;
            if (Math.hypot(bf.x - r.x, bf.y - r.y) < r.r + 12) {
              r.gone = true;
              cleared++;
              streak++;
              const pts = (r.arch ? 50 : 25) + Math.min(40, streak * 5);
              n += pts;
              on.score(n, true);
              sfx(r.arch ? 'sparkle' : 'pop', { rate: 0.95 + Math.min(streak, 12) * 0.04 });
              fx.burst(r.x, r.y, { n: r.arch ? 24 : 16, colours: [r.col, '#fff', '#ffe078'], shapes: ['ring', 'star'] });
              shout(fx, W, r.x, r.y - 24, r.arch ? `Bloom Arch! +${pts}` : `Ring ×${streak} +${pts}`, '#fff3b8', 13);
            } else if (r.y > H + 46) {
              r.gone = true;
              streak = 0;
            }
          }
          rings = rings.filter((r) => !r.gone);

          for (const th of thistles) {
            th.x += (th.vx + breezeX * 0.4) * dt;
            th.y += (th.vy + breezeY * 0.3) * dt;
            th.rot += dt * 2.5;
            if (bf.inv <= 0 && Math.hypot(bf.x - th.x, bf.y - th.y) < th.r + 15) {
              th.gone = true;
              lives--;
              streak = 0;
              bf.inv = 1.5;
              on.note(hearts(lives));
              sfx('bump', { vol: 0.7 });
              fx.shake(8);
              fx.burst(bf.x, bf.y, { n: 16, colours: ['#d4b8ff', '#fff', '#ff8ad4'] });
              shout(fx, W, bf.x, bf.y - 24, 'Prickly!', '#ffb8d9', 13);
              if (lives <= 0) over(n, `Fluttered through ${cleared} soap-bubble ring${cleared === 1 ? '' : 's'}!`);
            }
          }
          thistles = thistles.filter((th) => !th.gone && th.x > -50 && th.x < W + 50 && th.y > -50 && th.y < H + 50);
        }

        // Breezy lavender-to-sky glasshouse atrium
        sky(c, W, H, '#325a8c', '#4e8cb8', '#3e8a7d');
        greenhouseFrame(c, W, H, t, '#ffffff28');

        // Swirling translucent wind ribbons
        c.strokeStyle = 'rgba(255,255,255,0.22)';
        c.lineWidth = 3;
        for (let i = 0; i < 4; i++) {
          const wy = 110 + i * 135;
          c.beginPath();
          for (let x = 0; x <= W; x += 24) {
            const yy = wy + Math.sin(x * 0.018 + t * 2.1 + i) * 18;
            if (x === 0) c.moveTo(x, yy); else c.lineTo(x, yy);
          }
          c.stroke();
        }

        // Soap-bubble rings & blooming arches
        for (const r of rings) {
          c.save(); c.translate(r.x, r.y);
          if (r.arch) {
            // Blooming vine arch
            c.strokeStyle = '#5ee886'; c.lineWidth = 7;
            c.beginPath(); c.arc(0, 0, r.r, 0, Math.PI * 2); c.stroke();
            for (let k = 0; k < 6; k++) {
              const a = (k / 6) * Math.PI * 2 + t * 0.8;
              dot(c, Math.cos(a) * r.r, Math.sin(a) * r.r, 7, k % 2 ? '#ff8ad4' : '#ffe052');
            }
          } else {
            // Iridescent soap bubble ring
            c.strokeStyle = r.col; c.lineWidth = 6;
            c.beginPath(); c.arc(0, 0, r.r, 0, Math.PI * 2); c.stroke();
            c.strokeStyle = '#ffffffaa'; c.lineWidth = 2.5;
            c.beginPath(); c.arc(0, 0, r.r - 4, -2.4, -0.8); c.stroke();
          }
          c.restore();
        }

        // Drifting prickly thistle puffs
        for (const th of thistles) {
          c.save(); c.translate(th.x, th.y); c.rotate(th.rot);
          c.strokeStyle = '#f2e8ff'; c.lineWidth = 2;
          for (let k = 0; k < 10; k++) {
            const a = (k / 10) * Math.PI * 2;
            c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * (th.r + 4), Math.sin(a) * (th.r + 4)); c.stroke();
          }
          dot(c, 0, 0, th.r * 0.65, '#8a5ca8');
          eyes(c, 0, 0, 4, 2.5, 0, 0, t);
          c.restore();
        }

        // Wing-gust shimmer ring
        if (bf.gust > 0) {
          c.strokeStyle = `rgba(214,248,255,${bf.gust.toFixed(2)})`;
          c.lineWidth = 4;
          c.beginPath(); c.arc(bf.x, bf.y, 26 + (1 - bf.gust) * 96, 0, Math.PI * 2); c.stroke();
        }

        // Twin-wing swallowtail butterfly
        if (bf.inv <= 0 || Math.sin(t * 26) > 0) {
          c.save();
          c.translate(bf.x, bf.y);
          c.rotate(clamp(bf.vx * 0.0012, -0.4, 0.4));
          const flap = 0.45 + Math.abs(Math.sin(bf.wing)) * 0.55;
          // Left & right upper/lower wings
          c.save(); c.scale(flap, 1);
          oval(c, -16, -8, 16, 12, '#ff8ad4', -0.35);
          oval(c, 16, -8, 16, 12, '#ff8ad4', 0.35);
          oval(c, -14, -8, 9, 6, '#ffe06b', -0.35);
          oval(c, 14, -8, 9, 6, '#ffe06b', 0.35);
          oval(c, -12, 9, 11, 8, '#c78eff', 0.35);
          oval(c, 12, 9, 11, 8, '#c78eff', -0.35);
          c.restore();
          // Body & curled antennae
          oval(c, 0, 0, 4, 15, '#2b2142');
          line(c, [[-2, -13], [-9, -22]], '#2b2142', 2);
          line(c, [[2, -13], [9, -22]], '#2b2142', 2);
          dot(c, -9, -22, 2.5, '#ffe06b');
          dot(c, 9, -22, 2.5, '#ffe06b');
          c.restore();
        }

        words(c, streak > 1 ? `BREEZE STREAK ×${streak}` : 'FLY THROUGH BUBBLE RINGS!', W / 2, 34, 13, '#e8fbff');
      },
    };
  },
};

export const ROOM12 = [pollen, snailrace, sprout, ladybug, watering, butterfly];
