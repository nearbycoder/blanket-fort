// Room 6: The Deep Sea — six underwater arcade machines.
import { keys, rnd, pick, clamp } from '/shared/fort.js';
import { sfx, sound } from './hush.js';
import { svg, draw, dot, oval, box, line, words, sky, eyes, smile, hearts, shout } from './bits.js';

// ---------- 1. Pearl Diver
export const pearl = {
  id: 'pearl', look: .5, tip: 'Bring pearls back to the surface for a haul bonus, and grab rising bubbles for air.', name: 'Pearl Diver', colour: '#3fd8d0', back: '#0b4478', blurb: 'Dive deep, beat the clams', pad: [['left', 'right'], ['up', 'down']],
  how: 'Swim down to grab glowing pearls before the clams snap shut! Surface or catch big bubbles for air. Use the arrow keys or drag where you want to swim.',
  art: svg('<rect width="80" height="80" rx="16" fill="#0d528a"/><path d="M0 16q20-6 40 0t40 0v64H0z" fill="#1b7fc0"/><path d="M14 58q26 16 52 0l-4-14q-22 10-44 0z" fill="#c070e8"/><path d="M14 48q26-26 52 0q-26 10-52 0z" fill="#dc98ff"/><circle cx="40" cy="48" r="10" fill="#fff7e6"/><circle cx="37" cy="45" r="3.5" fill="#fff"/><circle cx="24" cy="24" r="4" fill="none" stroke="#a6f4ff" stroke-width="2.5"/><circle cx="58" cy="20" r="3" fill="none" stroke="#a6f4ff" stroke-width="2"/>'),
  make({ W, H, fx, on, over }) {
    const SURF = 86;
    let x = W / 2, y = SURF + 10, vx = 0, vy = 0, faceDir = 1, aim = null;
    let air = 100, lives = 3, score = 0, bag = 0, banked = 0, safe = 1.4, round = 1;
    let clams = [], hazards = [], bubbles = [], ventT = 0, pearlStreak = 0;

    const ledges = [
      { x: 78, y: 310 }, { x: 402, y: 310 },
      { x: 165, y: 445 }, { x: 315, y: 445 },
      { x: 96, y: 576 }, { x: 240, y: 584 }, { x: 384, y: 576 },
    ];
    const resetClams = () => {
      clams = ledges.map((p, i) => ({
        x: p.x, y: p.y, phase: rnd(0, 6), state: i % 2 ? 'closed' : 'open',
        timer: rnd(1.5, 4.2), openAmt: i % 2 ? 0 : 1,
        gold: i === 5 && round > 1, col: pick(['#c46ae8', '#f078b4', '#60b8e8', '#e68c5c']),
        hasPearl: true, snapGlow: 0,
      }));
    };
    const spawnHazards = () => {
      hazards = [];
      const count = Math.min(6, 2 + round);
      for (let i = 0; i < count; i++) {
        const puff = i % 2 === 1;
        hazards.push({
          k: puff ? 'puff' : 'jelly',
          x: rnd(60, W - 60), y: rnd(170, 500),
          vx: (puff ? pick([-1, 1]) * rnd(54, 88 + round * 10) : rnd(-26, 26)),
          vy: puff ? 0 : rnd(18, 34),
          p: rnd(0, 6.28), r: puff ? 20 : 18, col: puff ? '#ffb84a' : pick(['#ff7ab8', '#9c82ff', '#62e8d8']),
        });
      }
    };
    resetClams();
    spawnHazards();
    on.note(hearts(lives));

    const hurt = (msg, pushUp = true) => {
      if (safe > 0) return;
      lives--;
      bag = 0;
      pearlStreak = 0;
      on.note(hearts(lives));
      safe = 2.0;
      fx.shake(8);
      sfx('bump');
      fx.burst(x, y, { n: 22, shapes: ['ring', 'dot'], colours: ['#a6f4ff', '#fff'] });
      shout(fx, W, x, y - 28, msg, '#fff', 14);
      if (pushUp) { vy = -210; }
      if (lives < 1) over(score, banked > 8 ? `What a treasure haul — ${banked} gleaming pearls!` : 'Time to dry off with a warm towel.');
      else sound.bad();
    };

    const drawDiver = (c, t) => {
      c.save();
      c.translate(x, y);
      c.rotate(clamp(vx / 700, -.25, .25));
      c.scale(faceDir, 1);
      const kick = Math.sin(t * 14) * 5;
      // Flippers
      oval(c, -22, 6 + kick * .4, 11, 5, '#ffd23a', -.25 + kick * .04);
      oval(c, -20, 12 - kick * .4, 11, 5, '#ffb02e', .25 - kick * .04);
      // Suit body
      oval(c, -3, 6, 15, 11, '#ff7a59');
      box(c, -12, -2, 14, 10, 4, '#ffd23a'); // air tank
      // Helmet
      dot(c, 10, -4, 15, '#f2b830');
      dot(c, 13, -4, 11, '#bff4ff');
      dot(c, 16, -8, 3.5, '#fff');
      // Bunny face inside helmet
      dot(c, 11, -2, 6.5, '#fff0e2');
      eyes(c, 14, -3, 2.8, 2.2, .7, clamp(vy / 250, -1, 1), t);
      smile(c, 14, 1, 2.5);
      // Carried pearls badge
      for (let i = 0; i < bag; i++) dot(c, -14 + i * 6, -15 - Math.sin(t * 6 + i) * 2, 4, '#fff7e6');
      c.restore();
    };

    return {
      get state() { return { score, lives, air: Math.round(air), bag, round }; },
      down(px, py) { aim = [px, py]; },
      move(px, py) { aim = [px, py]; },
      up() { aim = null; },
      press(k) { if (['left', 'right', 'up', 'down'].includes(k)) aim = null; },
      auto() {
        let tx = x, ty = SURF;
        if (air < 42 || bag >= 3) {
          tx = clamp(x, 80, W - 80); ty = SURF - 10;
        } else {
          const openC = clams.filter((cl) => cl.hasPearl && cl.state === 'open' && cl.timer > .65)
            .sort((a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y))[0];
          const nearBub = bubbles.filter((b) => b.y > SURF + 30 && Math.hypot(b.x - x, b.y - y) < 130)[0];
          if (air < 65 && nearBub) { tx = nearBub.x; ty = nearBub.y; }
          else if (openC) { tx = openC.x; ty = openC.y - 12; }
          else { tx = W / 2 + Math.sin(performance.now() * .001) * 140; ty = 220; }
        }
        for (const h of hazards) {
          const dx = x - h.x, dy = y - h.y, d = Math.hypot(dx, dy);
          if (d < 85 && d > 1) { tx += dx / d * 110; ty += dy / d * 110; }
        }
        aim = [clamp(tx, 34, W - 34), clamp(ty, SURF - 10, H - 50)];
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        safe = Math.max(0, safe - dt);

        // Movement
        let ax = (keys.has('right') ? 1 : 0) - (keys.has('left') ? 1 : 0);
        let ay = (keys.has('down') ? 1 : 0) - (keys.has('up') ? 1 : 0);
        if (ax || ay) aim = null;
        else if (aim) {
          const dx = aim[0] - x, dy = aim[1] - y;
          ax = clamp(dx / 45, -1, 1);
          ay = clamp(dy / 45, -1, 1);
        }
        if (dt) {
          vx += (ax * 230 - vx) * Math.min(1, dt * 6);
          vy += (ay * 215 - vy) * Math.min(1, dt * 6);
          const wasUnder = y > SURF + 8;
          x = clamp(x + vx * dt, 26, W - 26);
          y = clamp(y + vy * dt, SURF - 6, H - 44);
          if (Math.abs(vx) > 20) faceDir = Math.sign(vx);

          // Surface breath + haul deposit
          if (y <= SURF + 12) {
            if (wasUnder && bag > 0) {
              const bonus = bag * 10 + (bag >= 3 ? bag * 5 : 0);
              score += bonus;
              banked += bag;
              on.score(score, true);
              sfx('splash', { vol: .5 });
              sound.good();
              shout(fx, W, x, SURF - 24, `Haul banked! +${bonus}`, '#ffe27a', 15);
              fx.burst(x, SURF, { n: 24, shapes: ['star', 'ring'], colours: ['#fff7e6', '#ffe27a', '#7af0ff'] });
              bag = 0;
              if (banked >= round * 5) {
                round++;
                sfx('level-up');
                fx.words(W / 2, 160, `Reef Tide ${round}!`, '#a6f4ff', 22);
                spawnHazards();
              }
            } else if (wasUnder) {
              sfx('splash', { vol: .3 });
            }
            air = Math.min(100, air + 65 * dt);
          } else {
            const depthFactor = 1 + (y - SURF) / (H - SURF) * .65;
            air -= (6.2 + round * .45) * depthFactor * dt;
            if (air <= 0) {
              air = 100;
              hurt('Out of air! Up for a breath!', true);
              y = SURF + 4;
              vy = 0;
            }
          }

          // Air bubble vents
          ventT -= dt;
          if (ventT <= 0) {
            ventT = rnd(1.4, 2.6);
            bubbles.push({ x: rnd(48, W - 48), y: H - 36, r: rnd(11, 15), vy: rnd(52, 78), p: rnd(0, 6) });
          }
          for (const b of bubbles) {
            b.y -= b.vy * dt;
            b.x += Math.sin(t * 3 + b.p) * 18 * dt;
            if (!b.got && Math.hypot(b.x - x, b.y - y) < b.r + 20) {
              b.got = true;
              air = Math.min(100, air + 28);
              score += 2;
              on.score(score);
              sfx('bubble', { rate: 1.2 });
              fx.burst(b.x, b.y, { n: 8, shapes: ['ring'], colours: ['#a6f4ff', '#fff'], gravity: -60 });
              shout(fx, W, b.x, b.y - 16, 'Air!', '#a6f4ff', 12);
            }
          }
          bubbles = bubbles.filter((b) => !b.got && b.y > SURF);

          // Clams state machine
          for (const cl of clams) {
            cl.timer -= dt;
            cl.snapGlow = Math.max(0, cl.snapGlow - dt * 3);
            if (cl.state === 'closed') {
              cl.openAmt = Math.max(0, cl.openAmt - dt * 4);
              if (cl.timer <= 0) {
                cl.state = 'open';
                cl.hasPearl = true;
                cl.gold = Math.random() < .15 + round * .02;
                cl.timer = Math.max(2.0, rnd(3.2, 5.2) - round * .22);
              }
            } else if (cl.state === 'open') {
              cl.openAmt = Math.min(1, cl.openAmt + dt * 3.5);
              if (cl.timer < .85) cl.state = 'warn';
            } else if (cl.state === 'warn') {
              if (cl.timer <= 0) {
                cl.state = 'snap';
                cl.timer = .32;
                cl.snapGlow = 1;
                sfx('knock', { vol: .25, rate: .8 });
              }
            } else if (cl.state === 'snap') {
              cl.openAmt = Math.max(0, cl.openAmt - dt * 12);
              if (Math.hypot(cl.x - x, cl.y - 10 - y) < 34) hurt('Snap! Watch those shells!', true);
              if (cl.timer <= 0) {
                cl.state = 'closed';
                cl.timer = rnd(1.8, 3.6);
              }
            }
            if (cl.hasPearl && (cl.state === 'open' || cl.state === 'warn') && Math.hypot(cl.x - x, cl.y - 12 - y) < 34) {
              cl.hasPearl = false;
              pearlStreak++;
              const pts = (cl.gold ? 25 : 10) + Math.min(15, pearlStreak * 2);
              score += pts;
              bag = Math.min(5, bag + 1);
              on.score(score, true);
              sfx(cl.gold ? 'magic' : 'coin', { rate: 1 + Math.min(pearlStreak, 10) * .04 });
              fx.burst(cl.x, cl.y - 12, { n: 18, shapes: ['star'], colours: [cl.gold ? '#ffe27a' : '#fff7e6', '#a6f4ff'] });
              shout(fx, W, cl.x, cl.y - 34, cl.gold ? `Golden Pearl! +${pts}` : `Pearl! +${pts}`, cl.gold ? '#ffe27a' : '#fff', 13);
              cl.state = 'warn';
              cl.timer = Math.min(cl.timer, .65);
            }
          }

          // Hazards
          for (const h of hazards) {
            if (h.k === 'puff') {
              h.x += h.vx * dt;
              if (h.x < 34 || h.x > W - 34) h.vx *= -1;
              h.y += Math.sin(t * 2.5 + h.p) * 20 * dt;
            } else {
              h.y -= Math.sin(t * 1.6 + h.p) * 34 * dt;
              h.x += h.vx * dt;
              if (h.x < 34 || h.x > W - 34) h.vx *= -1;
              h.y = clamp(h.y, SURF + 54, H - 96);
            }
            if (Math.hypot(h.x - x, h.y - y) < h.r + 17) hurt(h.k === 'puff' ? 'Prickly puffer!' : 'Tingly jellyfish!', true);
          }
        }

        // Background: sky + water
        sky(c, W, SURF + 4, '#8de4ff', '#dff8ff');
        dot(c, 412, 34, 24, '#fff4a8');
        draw(c, 'cloud', (t * 10 + 90) % (W + 120) - 60, 32, 18, '#ffffffd0');
        const wg = c.createLinearGradient(0, SURF, 0, H);
        wg.addColorStop(0, '#22a2e0'); wg.addColorStop(.55, '#0d5494'); wg.addColorStop(1, '#07244f');
        c.fillStyle = wg;
        c.fillRect(0, SURF, W, H - SURF);
        // Sunbeams
        c.fillStyle = '#ffffff14';
        for (let i = 0; i < 4; i++) {
          const sx = 60 + i * 118 + Math.sin(t * .5 + i) * 18;
          c.beginPath(); c.moveTo(sx, SURF); c.lineTo(sx + 40, SURF); c.lineTo(sx - 20, H); c.lineTo(sx - 90, H); c.fill();
        }
        // Surface wave crest
        c.fillStyle = '#8ef0ff90';
        c.beginPath(); c.moveTo(0, SURF + 8);
        for (let i = 0; i <= W; i += 20) c.lineTo(i, SURF + Math.sin(i * .04 + t * 3.5) * 4);
        c.lineTo(W, SURF + 12); c.lineTo(0, SURF + 12); c.fill();

        // Sand floor + ledges
        c.fillStyle = '#e6ca86';
        c.beginPath(); c.moveTo(0, H);
        for (let i = 0; i <= W; i += 24) c.lineTo(i, H - 36 + Math.sin(i * .03) * 6);
        c.lineTo(W, H); c.fill();
        for (const p of ledges.slice(0, 4)) {
          oval(c, p.x, p.y + 12, 46, 15, '#19507a');
          oval(c, p.x, p.y + 9, 42, 11, '#2a759e');
        }
        // Swaying kelp
        c.lineCap = 'round';
        for (const kx of [26, 200, 340, 456]) {
          c.strokeStyle = '#2fa87688'; c.lineWidth = 8;
          c.beginPath(); c.moveTo(kx, H - 24);
          c.quadraticCurveTo(kx + Math.sin(t * 2 + kx) * 14, H - 90, kx + Math.sin(t * 2 + kx + 1) * 18, H - 150);
          c.stroke();
        }

        // Clams
        for (const cl of clams) {
          const wob = cl.state === 'warn' ? Math.sin(t * 42) * 3 : 0;
          c.save(); c.translate(cl.x + wob, cl.y);
          oval(c, 0, 10, 28, 8, '#0004');
          // Bottom shell
          c.fillStyle = cl.col;
          c.beginPath(); c.arc(0, 0, 25, 0, Math.PI); c.fill();
          // Pearl inside
          if (cl.hasPearl && cl.openAmt > .2) {
            const pr = 9 * cl.openAmt;
            if (cl.gold) { c.globalAlpha = .35; dot(c, 0, -6, pr + 7, '#ffe27a'); c.globalAlpha = 1; }
            dot(c, 0, -6, pr, cl.gold ? '#ffd84a' : '#fff7e6');
            dot(c, -3, -9, pr * .35, '#fff');
          }
          // Top shell lid
          c.save();
          c.translate(-22, 0);
          c.rotate(-cl.openAmt * 1.05);
          c.fillStyle = cl.snapGlow > 0 ? '#fff' : cl.col;
          c.beginPath(); c.arc(22, 0, 25, Math.PI, 0); c.fill();
          c.strokeStyle = '#ffffff50'; c.lineWidth = 2;
          for (const a of [-.7, 0, .7]) line(c, [[22, -4], [22 + Math.sin(a) * 20, -21]], '#ffffff44', 2);
          c.restore();
          if (cl.openAmt > .35) eyes(c, 0, -16, 6, 3.2, clamp((x - cl.x) / 90, -1, 1), clamp((y - cl.y) / 90, -1, 1), t + cl.x);
          c.restore();
        }

        // Bubbles
        for (const b of bubbles) {
          c.strokeStyle = '#ffffffcc'; c.fillStyle = '#a6f4ff38'; c.lineWidth = 2.2;
          c.beginPath(); c.arc(b.x, b.y, b.r, 0, 7); c.fill(); c.stroke();
          dot(c, b.x - b.r * .35, b.y - b.r * .35, b.r * .25, '#fff');
        }

        // Hazards
        for (const h of hazards) {
          c.save(); c.translate(h.x, h.y);
          if (h.k === 'jelly') {
            for (let i = -2; i <= 2; i++) {
              c.strokeStyle = h.col + 'aa'; c.lineWidth = 3;
              c.beginPath(); c.moveTo(i * 6, 4);
              c.quadraticCurveTo(i * 6 + Math.sin(t * 5 + i + h.p) * 7, 15, i * 6 + Math.sin(t * 5 + i + 1) * 6, 26);
              c.stroke();
            }
            c.fillStyle = h.col;
            c.beginPath(); c.ellipse(0, 4, 18, 17, 0, Math.PI, 0); c.fill();
            eyes(c, 0, -3, 5, 3, 0, 0, t + h.p);
          } else {
            c.scale(h.vx >= 0 ? 1 : -1, 1);
            for (let i = 0; i < 10; i++) {
              const a = i * .628;
              line(c, [[Math.cos(a) * 16, Math.sin(a) * 16], [Math.cos(a) * 24, Math.sin(a) * 24]], '#fff2b0', 3);
            }
            dot(c, 0, 0, 18, h.col);
            oval(c, 0, 6, 12, 7, '#fff2c8');
            eyes(c, 7, -3, 4.5, 3.2, 1, 0, t + h.p);
          }
          c.restore();
        }

        // Diver
        if (safe <= 0 || Math.sin(t * 24) > -.3) drawDiver(c, t);

        // Oxygen HUD bar
        box(c, 16, 16, 150, 20, 10, '#00000048');
        const airCol = air < 30 ? (Math.sin(t * 14) > 0 ? '#ff5f7a' : '#ff9a5c') : '#7af0ff';
        box(c, 19, 19, Math.max(8, 144 * clamp(air / 100, 0, 1)), 14, 7, airCol);
        words(c, 'AIR', 42, 26, 11, '#092448');
        if (bag > 0) {
          box(c, 176, 16, 112, 20, 10, '#00000048');
          words(c, `Bag: ${bag} (Up!)`, 232, 26, 11, '#ffe27a');
        }
      },
    };
  },
};

// ---------- 2. Ink Dash
export const squid = {
  id: 'squid', look: .55, tip: 'Squirt colourful ink right onto chasing crabs to slow them down for bonus points!', name: 'Ink Dash', colour: '#d872ff', back: '#0d2e56', blurb: 'Jet up through kelp gates', pad: [['left', 'right'], ['jump']],
  how: 'Tap or press Space to jet upward! Steer left and right through the glowing kelp gates. Your ink clouds slow down chasing crabs for extra points.',
  art: svg('<rect width="80" height="80" rx="16" fill="#0f3360"/><path d="M22 44c0-18 8-30 18-30s18 12 18 30z" fill="#ff7ad9"/><path d="M16 40l10-14 4 14zM64 40l-10-14-4 14z" fill="#e056be"/><circle cx="33" cy="36" r="4" fill="#fff"/><circle cx="47" cy="36" r="4" fill="#fff"/><circle cx="34" cy="36" r="2" fill="#1d2350"/><circle cx="48" cy="36" r="2" fill="#1d2350"/><path d="M26 44q-4 14-8 22M35 45q-2 16 2 24M45 45q2 16-2 24M54 44q4 14 8 22" stroke="#ff7ad9" stroke-width="4.5" stroke-linecap="round" fill="none"/><circle cx="32" cy="68" r="6" fill="#9c62ff" opacity=".8"/><circle cx="48" cy="70" r="5" fill="#5ce8ff" opacity=".8"/>'),
  make({ W, H, fx, on, over }) {
    const INK_COL = ['#ff6ec7', '#8c6bff', '#4be8ff', '#ffd84a', '#5ef2a8'];
    let x = W / 2, y = 440, vx = 0, vy = 0, cam = 0, bestY = 440;
    let score = 0, lives = 3, safe = 1.5, stretch = 0, inkIdx = 0, streak = 0;
    let gates = [], crabs = [], inks = [], stars = [], nextGateY = 260, gateCount = 0;
    let started = false, aimX = null;

    const addGate = () => {
      gateCount++;
      const hard = Math.min(1, gateCount / 28);
      const gap = Math.max(122, 168 - hard * 42);
      const cx = rnd(gap / 2 + 34, W - gap / 2 - 34);
      const sway = gateCount > 3 ? rnd(12, 34 + hard * 22) : 0;
      gates.push({ y: nextGateY, cx, baseCx: cx, gap, sway, p: rnd(0, 6), s: rnd(.9, 1.5), passed: false });
      // Star midway above or inside gate
      stars.push({ x: cx + rnd(-26, 26), y: nextGateY - 76, got: false });
      if (gateCount >= 2 && gateCount % 2 === 0) {
        crabs.push({
          x: rnd(50, W - 50), y: nextGateY + 120,
          vx: pick([-1, 1]) * (58 + hard * 50), vy: -45 - hard * 28,
          slow: 0, inked: false, p: rnd(0, 6),
        });
      }
      nextGateY -= 168 - hard * 12;
    };
    while (nextGateY > -400) addGate();
    on.note(hearts(lives));

    const jet = (dirX = 0) => {
      started = true;
      vy = -345;
      if (dirX) vx = clamp(vx + dirX * 155, -270, 270);
      stretch = 1;
      const col = INK_COL[inkIdx++ % INK_COL.length];
      for (let i = 0; i < 3; i++) {
        inks.push({
          x: x + rnd(-12, 12), y: y + 20 + i * 7,
          vx: rnd(-28, 28) - vx * .15, vy: rnd(30, 85),
          r: rnd(14, 21), col, l: 2.3, maxL: 2.3,
        });
      }
      sfx('shoot-bubble', { vol: .45, rate: rnd(.9, 1.2) });
      fx.burst(x, y + 22 - cam, { n: 8, shapes: ['dot'], colours: [col, '#fff'], speed: 120, gravity: 40 });
    };

    const hurt = (msg) => {
      if (safe > 0) return;
      lives--;
      streak = 0;
      on.note(hearts(lives));
      safe = 1.8;
      vy = -280;
      fx.shake(8);
      sfx('bump');
      fx.burst(x, y - cam, { n: 20, shapes: ['star'], colours: ['#ff7ad9', '#fff'] });
      shout(fx, W, x, y - cam - 30, msg, '#fff', 14);
      if (lives < 1) over(score, gateCount > 14 ? 'Super speedy squid! That ink was dazzling.' : 'Tangled in the kelp! Give it another squirt.');
      else sound.bad();
    };

    return {
      get state() { return { score, lives, gateCount }; },
      down(px) {
        aimX = px;
        jet(px < x - 20 ? -1 : px > x + 20 ? 1 : 0);
      },
      move(px) { aimX = px; },
      up() { aimX = null; },
      press(k) {
        if (k === 'jump' || k === 'up' || k === 'go') jet(0);
        if (k === 'left' || k === 'right') aimX = null;
      },
      auto() {
        started = true;
        const g = gates.filter((q) => q.y < y + 20).sort((a, b) => b.y - a.y)[0];
        const tx = g ? g.cx : W / 2;
        aimX = tx;
        const needUp = vy > 65 || (g && y > g.y + 85 && vy > -80) || y - cam > H - 150;
        const crabClose = crabs.some((cr) => !cr.inked && Math.hypot(cr.x - x, cr.y - y) < 88 && cr.y > y - 10);
        if (needUp || (crabClose && vy > -150)) jet(clamp((tx - x) / 90, -1, 1));
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        safe = Math.max(0, safe - dt);
        stretch *= Math.max(0, 1 - dt * 6);

        if (dt) {
          if (started) {
            let ax = (keys.has('right') ? 1 : 0) - (keys.has('left') ? 1 : 0);
            if (!ax && aimX !== null) ax = clamp((aimX - x) / 70, -1, 1);
            vx += (ax * 255 - vx) * Math.min(1, dt * 7);
            vy = Math.min(340, vy + 640 * dt);
            x = clamp(x + vx * dt, 24, W - 24);
            y += vy * dt;
            if (y < bestY) { bestY = y; }
            cam += (Math.min(cam, y - H * .56) - cam) * Math.min(1, dt * 6);
            if (y - cam > H + 10) {
              y = cam + H - 80;
              hurt('Don\'t sink!');
            }
          } else {
            y = 440 + Math.sin(t * 3) * 10;
          }

          while (nextGateY > cam - 350) addGate();

          // Update ink clouds
          for (const p of inks) {
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.r += 7 * dt;
            p.l -= dt;
          }
          inks = inks.filter((p) => p.l > 0);

          // Update gates
          for (const g of gates) {
            g.cx = clamp(g.baseCx + Math.sin(t * g.s + g.p) * g.sway, g.gap / 2 + 24, W - g.gap / 2 - 24);
            if (!g.passed && y < g.y) {
              g.passed = true;
              streak++;
              const pts = 5 + Math.min(10, streak);
              score += pts;
              on.score(score, streak % 5 === 0);
              sound.chime(streak);
              if (streak % 5 === 0) shout(fx, W, x, y - cam - 36, `${streak} gates! +${pts}`, '#ffe27a', 14);
            }
            if (Math.abs(y - g.y) < 18) {
              if (x - 14 < g.cx - g.gap / 2 || x + 14 > g.cx + g.gap / 2) {
                hurt('Kelp bonk!');
                x += (g.cx - x) * .35;
              }
            }
          }
          gates = gates.filter((g) => g.y < cam + H + 120);

          // Stars
          for (const s of stars) {
            if (!s.got && Math.hypot(s.x - x, s.y - y) < 30) {
              s.got = true;
              score += 4;
              on.score(score);
              sfx('star', { vol: .45 });
              fx.burst(s.x, s.y - cam, { n: 10, shapes: ['star'], colours: ['#ffe27a', '#fff'] });
            }
          }
          stars = stars.filter((s) => !s.got && s.y < cam + H + 60);

          // Chasing crabs
          for (const cr of crabs) {
            if (cr.slow > 0) cr.slow -= dt;
            const mult = cr.slow > 0 ? .28 : 1;
            const chaseX = clamp((x - cr.x) * 1.4, -120, 120);
            cr.vx += (chaseX - cr.vx) * Math.min(1, dt * 2.2);
            cr.x = clamp(cr.x + cr.vx * mult * dt, 24, W - 24);
            cr.y += cr.vy * mult * dt;
            for (const p of inks) {
              if (Math.hypot(p.x - cr.x, p.y - cr.y) < p.r + 18) {
                cr.slow = 2.6;
                if (!cr.inked) {
                  cr.inked = true;
                  score += 8;
                  on.score(score, true);
                  sfx('giggle', { vol: .5, rate: 1.15 });
                  shout(fx, W, cr.x, cr.y - cam - 24, 'Inked! +8', p.col, 13);
                  fx.burst(cr.x, cr.y - cam, { n: 12, shapes: ['dot'], colours: [p.col, '#fff'] });
                }
              }
            }
            if (cr.slow <= 0 && Math.hypot(cr.x - x, cr.y - y) < 28) hurt('Pinchy crab!');
          }
          crabs = crabs.filter((cr) => cr.y > cam - 260 && cr.y < cam + H + 160);
        }

        // Background
        const depth = clamp(-cam / 5000, 0, 1);
        sky(c, W, H, `hsl(${205 + depth * 35} 72% ${24 - depth * 8}%)`, `hsl(${192 + depth * 28} 78% ${14 - depth * 4}%)`);
        for (let i = 0; i < 18; i++) {
          const bx = (i * 73) % W, by = ((i * 109 - cam * .35) % (H + 40) + H + 40) % (H + 40) - 20;
          c.strokeStyle = '#ffffff22'; c.lineWidth = 1.8;
          c.beginPath(); c.arc(bx, by, 3 + i % 4 * 2, 0, 7); c.stroke();
        }

        // Ink clouds
        for (const p of inks) {
          c.globalAlpha = clamp(p.l / p.maxL * .78, 0, .8);
          draw(c, 'cloud', p.x, p.y - cam, p.r, p.col);
        }
        c.globalAlpha = 1;

        // Kelp gates
        for (const g of gates) {
          const gy = g.y - cam;
          if (gy < -40 || gy > H + 40) continue;
          const L = g.cx - g.gap / 2, R = g.cx + g.gap / 2;
          box(c, -10, gy - 12, L + 10, 24, 12, '#1f8a62');
          box(c, -10, gy - 8, L + 6, 8, 4, '#47c78f');
          box(c, R, gy - 12, W - R + 10, 24, 12, '#1f8a62');
          box(c, R + 4, gy - 8, W - R + 6, 8, 4, '#47c78f');
          // Glowing pearl gateposts
          dot(c, L, gy, 9, '#a6f4ff'); dot(c, L, gy, 5, '#fff');
          dot(c, R, gy, 9, '#a6f4ff'); dot(c, R, gy, 5, '#fff');
        }

        // Stars
        for (const s of stars) {
          const sy = s.y - cam;
          if (sy < -30 || sy > H + 30) continue;
          draw(c, 'star', s.x, sy, 12 + Math.sin(t * 5 + s.x) * 2, '#ffe27a', t * 2);
        }

        // Crabs
        for (const cr of crabs) {
          const cy = cr.y - cam;
          if (cy < -40 || cy > H + 40) continue;
          c.save(); c.translate(cr.x, cy);
          const col = cr.slow > 0 ? '#9c62ff' : '#ff5a5f';
          // Claws
          for (const s of [-1, 1]) {
            line(c, [[s * 14, -4], [s * 22, -14 + Math.sin(t * 10 + cr.p) * 3]], col, 5);
            dot(c, s * 22, -16 + Math.sin(t * 10 + cr.p) * 3, 6, col);
          }
          oval(c, 0, 2, 18, 13, col);
          eyes(c, 0, -4, 6, 3.8, clamp((x - cr.x) / 80, -1, 1), -0.6, t + cr.p);
          if (cr.slow > 0) draw(c, 'star', Math.sin(t * 8) * 10, -22, 5, '#ffe27a', t * 4);
          c.restore();
        }

        // Squid
        const sy = y - cam;
        if (safe <= 0 || Math.sin(t * 26) > -.3) {
          c.save();
          c.translate(x, sy);
          c.rotate(clamp(vx / 600, -.32, .32));
          c.scale(1 - stretch * .22, 1 + stretch * .28);
          // Tentacles
          c.lineCap = 'round';
          for (let i = -2; i <= 2; i++) {
            const wag = Math.sin(t * 12 + i * 1.1) * (6 + stretch * 4);
            c.strokeStyle = i % 2 ? '#ff7ad9' : '#ff9ee4';
            c.lineWidth = 5;
            c.beginPath(); c.moveTo(i * 6, 10); c.quadraticCurveTo(i * 7 + wag, 24, i * 8 - wag * .5, 34); c.stroke();
          }
          // Fins
          c.fillStyle = '#e056be';
          c.beginPath(); c.moveTo(-14, -2); c.lineTo(-26, 6); c.lineTo(-14, 11); c.fill();
          c.beginPath(); c.moveTo(14, -2); c.lineTo(26, 6); c.lineTo(14, 11); c.fill();
          // Mantle
          c.fillStyle = '#ff7ad9';
          c.beginPath(); c.moveTo(-16, 12); c.quadraticCurveTo(-18, -22, 0, -28); c.quadraticCurveTo(18, -22, 16, 12); c.closePath(); c.fill();
          oval(c, -5, -10, 4, 9, '#ffffff45', -.2);
          eyes(c, 0, 1, 6.5, 4.4, clamp(vx / 180, -1, 1), clamp(vy / 250, -1, 1), t);
          smile(c, 0, 7, 4);
          c.restore();
        }

        if (!started && dt) words(c, 'Tap or Space to ink-jet!', W / 2, 310, 22, '#fff');
      },
    };
  },
};

// ---------- 3. Bubble Pop
export const coral = {
  id: 'coral', look: .6, tip: 'Bounce bubbles off the coral walls to reach high clusters and drop everything underneath!', name: 'Bubble Pop', colour: '#ff7aa8', back: '#0e3c6b', blurb: 'Match three sea bubbles', pad: [['left', 'right'], ['jump']],
  how: 'Aim your reef cannon and pop 3 or more matching bubbles! Drop loose clusters for big bonuses. Drag or move to aim, tap or press Space to shoot. Down swaps bubbles.',
  art: svg('<rect width="80" height="80" rx="16" fill="#0f477a"/><circle cx="24" cy="24" r="11" fill="#ff6f96"/><circle cx="46" cy="24" r="11" fill="#ff6f96"/><circle cx="35" cy="42" r="11" fill="#5ce1ff"/><circle cx="57" cy="42" r="11" fill="#ffd84a"/><circle cx="21" cy="21" r="3" fill="#fff"/><circle cx="43" cy="21" r="3" fill="#fff"/><circle cx="32" cy="39" r="3" fill="#fff"/><circle cx="54" cy="39" r="3" fill="#fff"/><path d="M32 76l8-22 8 22z" fill="#ff9e4a"/><circle cx="40" cy="68" r="10" fill="#ffd23a"/>'),
  make({ W, H, fx, on, over }) {
    const R = 24, D = R * 2, ROWH = 42, TOP0 = 44, COLS = 9, WALL_L = 24, WALL_R = W - 24;
    const DANGER_Y = H - 126, CX = W / 2, CY = H - 56;
    const BCOL = ['#ff6690', '#4fd8ff', '#ffd63a', '#5ae082', '#b97aff'];
    const BSHP = ['heart', 'dot', 'star', 'cloud', 'square'];

    let grid = [], ceiling = 0, aim = 0, cur = 0, next = 1, shot = null, falling = [];
    let score = 0, wave = 1, shotsUntilDrop = 6, shotCount = 0, pointerDown = false;
    let botTarget = 0, botCool = .6;

    const colsIn = (r) => (r % 2 === 0 ? COLS : COLS - 1);
    const cellXY = (r, c) => [WALL_L + R + c * D + (r % 2 ? R : 0), TOP0 + (r + ceiling) * ROWH];
    const valid = (r, c) => r >= 0 && r < 14 && c >= 0 && c < colsIn(r);
    const neigh = (r, c) => {
      const o = r % 2;
      return [[r, c - 1], [r, c + 1], [r - 1, c - 1 + o], [r - 1, c + o], [r + 1, c - 1 + o], [r + 1, c + o]]
        .filter(([nr, nc]) => valid(nr, nc));
    };
    const paletteSize = () => (wave < 3 ? 4 : 5);
    const activeColours = () => {
      const s = new Set();
      for (const row of grid) for (const v of row) if (v >= 0 && v < 5) s.add(v);
      return s.size ? [...s] : [0, 1, 2, 3];
    };
    const pickBubble = () => {
      shotCount++;
      if (shotCount % 12 === 0) return 9; // wild pearl bubble
      return pick(activeColours());
    };

    const buildWave = () => {
      grid = Array.from({ length: 14 }, (_, r) => Array(colsIn(r)).fill(-1));
      ceiling = 0;
      const rows = Math.min(6, 4 + Math.floor(wave / 2));
      const pal = paletteSize();
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < colsIn(r); c++) {
          grid[r][c] = Math.floor(rnd(0, pal));
        }
      }
      cur = pickBubble();
      next = pickBubble();
      shotsUntilDrop = Math.max(4, 7 - Math.floor(wave / 2));
      on.note(`Reef ${wave}`);
    };
    buildWave();

    const checkDanger = () => {
      for (let r = 0; r < grid.length; r++) {
        for (let c = 0; c < colsIn(r); c++) {
          if (grid[r][c] >= 0 && cellXY(r, c)[1] + R > DANGER_Y) {
            over(score, wave > 2 ? `You popped your way to Reef ${wave}!` : 'The bubbles reached the cannon!');
            return true;
          }
        }
      }
      return false;
    };

    const lowerCeiling = () => {
      ceiling++;
      fx.shake(4);
      sfx('bump', { vol: .45, rate: .8 });
      shotsUntilDrop = Math.max(4, 7 - Math.floor(wave / 2));
      checkDanger();
    };

    const snapAndResolve = (sx, sy, col) => {
      // Find closest empty grid cell
      let bestR = 0, bestC = 0, bestD = 1e9;
      for (let r = 0; r < grid.length; r++) {
        for (let c = 0; c < colsIn(r); c++) {
          if (grid[r][c] >= 0) continue;
          const [gx, gy] = cellXY(r, c);
          const d = Math.hypot(gx - sx, gy - sy);
          if (d < bestD) { bestD = d; bestR = r; bestC = c; }
        }
      }
      grid[bestR][bestC] = col;
      const [px, py] = cellXY(bestR, bestC);

      // Find matches
      let matched = new Set();
      const tryMatch = (targetCol) => {
        const seen = new Set([`${bestR},${bestC}`]), q = [[bestR, bestC]], got = [[bestR, bestC]];
        while (q.length) {
          const [r, c] = q.pop();
          for (const [nr, nc] of neigh(r, c)) {
            const k = `${nr},${nc}`;
            if (seen.has(k)) continue;
            const v = grid[nr][nc];
            if (v === targetCol || v === 9) { seen.add(k); q.push([nr, nc]); got.push([nr, nc]); }
          }
        }
        return got;
      };

      if (col === 9) {
        for (let k = 0; k < 5; k++) {
          const g = tryMatch(k);
          if (g.length >= 2) g.forEach(([r, c]) => matched.add(`${r},${c}`));
        }
        if (matched.size < 2) {
          // Wild always pops its direct neighbors
          matched.add(`${bestR},${bestC}`);
          for (const [nr, nc] of neigh(bestR, bestC)) if (grid[nr][nc] >= 0) matched.add(`${nr},${nc}`);
        }
      } else {
        const g = tryMatch(col);
        if (g.length >= 3) g.forEach(([r, c]) => matched.add(`${r},${c}`));
      }

      if (matched.size >= 3 || (col === 9 && matched.size >= 2)) {
        let popped = 0;
        for (const key of matched) {
          const [r, c] = key.split(',').map(Number);
          const v = grid[r][c];
          if (v < 0) continue;
          const [bx, by] = cellXY(r, c);
          grid[r][c] = -1;
          popped++;
          fx.burst(bx, by, { n: 8, shapes: ['ring', 'dot'], colours: [v === 9 ? '#fff' : BCOL[v], '#fff'], speed: 150 });
        }
        // Drop floating clusters
        const anchored = new Set();
        const q = [];
        for (let c = 0; c < colsIn(0); c++) if (grid[0][c] >= 0) { anchored.add(`0,${c}`); q.push([0, c]); }
        while (q.length) {
          const [r, c] = q.pop();
          for (const [nr, nc] of neigh(r, c)) {
            const k = `${nr},${nc}`;
            if (!anchored.has(k) && grid[nr][nc] >= 0) { anchored.add(k); q.push([nr, nc]); }
          }
        }
        let dropped = 0;
        for (let r = 0; r < grid.length; r++) {
          for (let c = 0; c < colsIn(r); c++) {
            if (grid[r][c] >= 0 && !anchored.has(`${r},${c}`)) {
              const [bx, by] = cellXY(r, c);
              falling.push({ x: bx, y: by, vx: rnd(-50, 50), vy: rnd(-80, -20), c: grid[r][c] });
              grid[r][c] = -1;
              dropped++;
            }
          }
        }
        const pts = popped * 5 + dropped * 10;
        score += pts;
        on.score(score, popped + dropped >= 5);
        sfx('pop', { rate: 1 + Math.min(popped, 10) * .04 });
        if (dropped > 0) {
          sound.chime(dropped);
          shout(fx, W, px, py - 18, `Drop ×${dropped}! +${pts}`, '#ffe27a', 14);
        } else if (popped >= 4) {
          shout(fx, W, px, py - 18, `Pop! +${pts}`, '#fff', 13);
        }
        // Check clear
        const left = grid.some((row) => row.some((v) => v >= 0));
        if (!left) {
          wave++;
          score += 80;
          on.score(score, true);
          sfx('level-up');
          sound.good();
          fx.burst(W / 2, H / 2 - 40, { n: 50, speed: 340 });
          fx.words(W / 2, H / 2 - 40, `Reef ${wave}! +80`, '#ffe27a', 24);
          buildWave();
          return;
        }
      } else {
        sfx('piece-place', { vol: .5 });
        shotsUntilDrop--;
        if (shotsUntilDrop <= 0) lowerCeiling();
      }
      checkDanger();
    };

    const fire = () => {
      if (shot) return;
      const v = 640;
      shot = { x: CX + Math.sin(aim) * 28, y: CY - Math.cos(aim) * 28, vx: Math.sin(aim) * v, vy: -Math.cos(aim) * v, c: cur };
      cur = next;
      next = pickBubble();
      sfx('shoot-bubble', { vol: .55 });
    };

    const setAimAt = (px, py) => {
      if (py > CY - 12) py = CY - 12;
      aim = clamp(Math.atan2(px - CX, CY - py), -1.28, 1.28);
    };

    const drawBubble = (c, x, y, col, r = R - 1, t = 0) => {
      if (col === 9) {
        const g = c.createRadialGradient(x - 6, y - 6, 3, x, y, r);
        g.addColorStop(0, '#fff'); g.addColorStop(.5, '#ffe8ff'); g.addColorStop(1, '#7af0ff');
        c.fillStyle = g;
        c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
        draw(c, 'star', x, y, 9, '#ff8fc4', t * 2);
        return;
      }
      dot(c, x, y, r, BCOL[col]);
      c.strokeStyle = '#ffffff65'; c.lineWidth = 2;
      c.beginPath(); c.arc(x, y, r - 1.5, 0, 7); c.stroke();
      c.globalAlpha = .35;
      draw(c, BSHP[col], x, y + 1, r * .36, '#fff');
      c.globalAlpha = 1;
      oval(c, x - r * .32, y - r * .36, r * .28, r * .16, '#ffffffcc', -.6);
    };

    return {
      get state() { return { score, wave, shotsUntilDrop }; },
      hover(px, py) { setAimAt(px, py); },
      down(px, py) { pointerDown = true; setAimAt(px, py); },
      move(px, py) { if (pointerDown) setAimAt(px, py); },
      up(px, py) { if (pointerDown) { setAimAt(px, py); fire(); } pointerDown = false; },
      press(k) {
        if (k === 'jump' || k === 'up' || k === 'go') fire();
        if (k === 'down') { [cur, next] = [next, cur]; sfx('tick', { vol: .4 }); }
      },
      auto(t) {
        if (shot) return;
        botCool -= .016;
        if (botCool <= 0) {
          // Search angles for a matching hit
          let bestA = rnd(-.9, .9), bestScore = -1;
          for (let a = -1.15; a <= 1.15; a += .1) {
            let sx = CX, sy = CY, vx = Math.sin(a) * 14, vy = -Math.cos(a) * 14;
            for (let step = 0; step < 65; step++) {
              sx += vx; sy += vy;
              if (sx < WALL_L + R) { sx = WALL_L + R; vx = Math.abs(vx); }
              if (sx > WALL_R - R) { sx = WALL_R - R; vx = -Math.abs(vx); }
              let hit = sy <= TOP0 + ceiling * ROWH;
              if (!hit) {
                for (let r = 0; r < grid.length && !hit; r++) {
                  for (let c = 0; c < colsIn(r); c++) {
                    if (grid[r][c] < 0) continue;
                    const [gx, gy] = cellXY(r, c);
                    if (Math.hypot(gx - sx, gy - sy) < D - 4) { hit = true; break; }
                  }
                }
              }
              if (hit) {
                let s = 0;
                for (let r = 0; r < grid.length; r++) {
                  for (let c = 0; c < colsIn(r); c++) {
                    if (grid[r][c] < 0) continue;
                    const [gx, gy] = cellXY(r, c);
                    if (Math.hypot(gx - sx, gy - sy) < D * 1.35) {
                      if (grid[r][c] === cur || cur === 9) s += 4 + (14 - r) * .2;
                    }
                  }
                }
                if (s > bestScore) { bestScore = s; bestA = a; }
                break;
              }
            }
          }
          botTarget = bestA;
          botCool = .55;
        }
        aim += clamp(botTarget - aim, -.09, .09);
        if (Math.abs(botTarget - aim) < .05) { fire(); botCool = .45; }
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        if (dt) {
          if (keys.has('left')) aim = clamp(aim - 1.9 * dt, -1.28, 1.28);
          if (keys.has('right')) aim = clamp(aim + 1.9 * dt, -1.28, 1.28);
          if (shot) {
            const steps = 4;
            for (let i = 0; i < steps && shot; i++) {
              shot.x += shot.vx * dt / steps;
              shot.y += shot.vy * dt / steps;
              if (shot.x < WALL_L + R) { shot.x = WALL_L + R; shot.vx = Math.abs(shot.vx); sfx('tick', { vol: .3 }); }
              if (shot.x > WALL_R - R) { shot.x = WALL_R - R; shot.vx = -Math.abs(shot.vx); sfx('tick', { vol: .3 }); }
              let hit = shot.y <= TOP0 + ceiling * ROWH;
              if (!hit) {
                for (let r = 0; r < grid.length && !hit; r++) {
                  for (let cc = 0; cc < colsIn(r); cc++) {
                    if (grid[r][cc] < 0) continue;
                    const [gx, gy] = cellXY(r, cc);
                    if (Math.hypot(gx - shot.x, gy - shot.y) < D - 5) hit = true;
                  }
                }
              }
              if (hit) {
                const s = shot;
                shot = null;
                snapAndResolve(s.x, s.y, s.c);
              }
            }
          }
          for (const f of falling) {
            f.vy += 880 * dt;
            f.x += f.vx * dt;
            f.y += f.vy * dt;
          }
          falling = falling.filter((f) => f.y < H + 30);
        }

        // Reef background
        sky(c, W, H, '#1875b8', '#0d447c', '#082552');
        // Coral side walls
        box(c, 0, 0, WALL_L, H, 0, '#133763');
        box(c, WALL_R, 0, W - WALL_R, H, 0, '#133763');
        for (let y0 = 20; y0 < H; y0 += 54) {
          dot(c, 10, y0, 12, '#ff7a9830');
          dot(c, W - 10, y0 + 26, 12, '#62e8d830');
        }
        // Lowered ceiling bar
        if (ceiling > 0) {
          box(c, WALL_L, 0, WALL_R - WALL_L, TOP0 + ceiling * ROWH - R, 0, '#194980');
        }

        // Danger coral line
        c.setLineDash([7, 7]);
        line(c, [[WALL_L, DANGER_Y], [WALL_R, DANGER_Y]], shotsUntilDrop <= 1 ? '#ff5f7a' : '#ffffff44', 3);
        c.setLineDash([]);

        // Aiming guide with 1 bounce
        let gx = CX, gy = CY, gvx = Math.sin(aim) * 18, gvy = -Math.cos(aim) * 18;
        c.fillStyle = '#ffffff88';
        for (let i = 1; i <= 18; i++) {
          gx += gvx; gy += gvy;
          if (gx < WALL_L + R) { gx = WALL_L + R; gvx = Math.abs(gvx); }
          if (gx > WALL_R - R) { gx = WALL_R - R; gvx = -Math.abs(gvx); }
          if (gy < TOP0) break;
          dot(c, gx, gy, 3.5 - i * .1, '#ffffff99');
        }

        // Grid bubbles
        for (let r = 0; r < grid.length; r++) {
          for (let cc = 0; cc < colsIn(r); cc++) {
            const v = grid[r][cc];
            if (v < 0) continue;
            const [bx, by] = cellXY(r, cc);
            const wob = shotsUntilDrop <= 1 ? Math.sin(t * 28 + cc) * 1.5 : 0;
            drawBubble(c, bx + wob, by, v, R - 1, t);
          }
        }

        // Falling & active bubbles
        for (const f of falling) drawBubble(c, f.x, f.y, f.c, R - 2, t);
        if (shot) drawBubble(c, shot.x, shot.y, shot.c, R - 1, t);

        // Reef floor & cannon
        box(c, 0, H - 30, W, 34, 0, '#e0c078');
        // Next bubble clam basket
        oval(c, CX - 92, CY + 14, 26, 12, '#c070e8');
        drawBubble(c, CX - 92, CY + 4, next, 16, t);
        words(c, 'NEXT', CX - 92, CY + 34, 11, '#fff');

        // Shots until ceiling drop pips
        for (let i = 0; i < shotsUntilDrop; i++) {
          dot(c, CX + 64 + i * 16, CY + 12, 5.5, shotsUntilDrop <= 1 ? '#ff5f7a' : '#7af0ff');
        }

        // Cannon barrel
        c.save();
        c.translate(CX, CY);
        c.rotate(aim);
        box(c, -15, -42, 30, 44, 12, '#ff9e4a');
        box(c, -19, -46, 38, 12, 6, '#ffd23a');
        c.restore();
        dot(c, CX, CY + 4, 24, '#ffd23a');
        drawBubble(c, CX, CY, cur, 19, t);
      },
    };
  },
};

// ---------- 4. Whale Surf
export const whale = {
  id: 'whale', look: .5, tip: 'Hold to dive down slopes, let go going uphill to launch high, and hold in mid-air to flip!', name: 'Whale Surf', colour: '#46c6ff', back: '#1b6fc4', blurb: 'Dive waves, launch & flip!', pad: null,
  how: 'Hold Space, mouse, or your finger to dive down wave slopes and build speed! Let go before a crest to soar into the sky, and hold in mid-air for shell flips!',
  art: svg('<rect width="80" height="80" rx="16" fill="#46b8f5"/><path d="M0 54q20-16 40 0t40 0v26H0z" fill="#1870c2"/><path d="M0 62q20-12 40 0t40 0v18H0z" fill="#2c92e4"/><ellipse cx="40" cy="40" rx="18" ry="8" fill="#ff7a59" transform="rotate(-18 40 40)"/><circle cx="42" cy="30" r="11" fill="#4fd47a"/><circle cx="53" cy="27" r="6" fill="#6fe694"/><circle cx="55" cy="26" r="1.8" fill="#1d2350"/><circle cx="18" cy="18" r="9" fill="#ffe27a"/>'),
  make({ W, H, fx, on, over }) {
    let wx = 0, y = 300, vx = 200, vy = 0, ang = 0, onWave = true, held = false, started = false;
    let score = 0, daylight = 38, flipAcc = 0, flips = 0, airTime = 0, streak = 0;
    let rings = [], nextRing = 420, whaleX = 280, whaleJump = 0, bestSpeed = 0;

    const waveY = (x) => 432 + Math.sin(x * .0095) * 66 + Math.sin(x * .0043 + 1.2) * 34;
    const waveSlope = (x) => Math.cos(x * .0095) * 66 * .0095 + Math.cos(x * .0043 + 1.2) * 34 * .0043;

    const addRings = () => {
      while (nextRing < wx + W + 400) {
        // Place golden rings over wave crests
        const ry = waveY(nextRing) - rnd(95, 195);
        rings.push({ x: nextRing, y: clamp(ry, 110, 310), got: false });
        nextRing += rnd(240, 380);
      }
    };
    addRings();
    on.note('38s sun');

    return {
      get state() { return { score, daylight: Math.round(daylight), vx: Math.round(vx), streak }; },
      down() { held = true; started = true; },
      up() { held = false; },
      press(k) { if (k === 'jump' || k === 'down' || k === 'up' || k === 'go') started = true; },
      auto() {
        started = true;
        const slope = waveSlope(wx + 24);
        if (onWave) {
          // Hold going downhill (slope > 0 since +y is down), release going uphill (slope < 0)
          held = slope > .05;
        } else {
          const distToWave = waveY(wx + 20) - y;
          // Spin in high air, release to land smoothly on downslope
          held = distToWave > 95 && vy < 190;
        }
      },
      draw(c, dt, t) {
        if (this.dead) { dt = 0; held = false; }
        const dive = held || keys.has('jump') || keys.has('down');
        if (dive) started = true;

        if (dt && started) {
          daylight = Math.max(0, daylight - dt);
          on.note(`${Math.ceil(daylight)}s sun`);
          if (daylight <= 0 && onWave) {
            over(score, streak > 3 ? 'What a rad sunset surf session!' : 'The friendly whale gives you a cosy ride home.');
            return;
          }

          const g = dive ? 1320 : 540;
          vy += g * dt;
          wx += vx * dt;
          y += vy * dt;

          const wy = waveY(wx), slope = waveSlope(wx), sAng = Math.atan(slope);
          if (y >= wy - 12) {
            if (!onWave && airTime > .35) {
              // Landed from jump!
              const smooth = slope > .08;
              if (flips > 0) {
                const pts = flips * 25 + (smooth ? 15 : 0);
                score += pts;
                daylight = Math.min(45, daylight + flips * 3.5 + (smooth ? 2 : 0));
                on.score(score, true);
                sfx('magic', { vol: .6 });
                shout(fx, W, 150, y - 44, flips > 1 ? `${flips}× Flip! +${pts}` : `Shell Flip! +${pts}`, '#ffe27a', 17);
                fx.burst(130, wy, { n: 26, shapes: ['star'], colours: ['#ffe27a', '#7af0ff', '#fff'] });
              }
              if (smooth) {
                streak++;
                vx = Math.min(540, vx + 85);
                score += 10 + streak * 2;
                daylight = Math.min(45, daylight + 2.5);
                on.score(score, true);
                sfx('splash', { vol: .45, rate: 1.15 });
                if (!flips) shout(fx, W, 145, wy - 34, `Smooth! ×${streak}`, '#a6f4ff', 14);
              } else if (slope < -.18) {
                streak = 0;
                vx = Math.max(150, vx * .78);
                sfx('bump', { vol: .4 });
                fx.shake(4);
              } else {
                sfx('splash', { vol: .3 });
              }
            }
            onWave = true;
            airTime = 0;
            flipAcc = 0;
            flips = 0;
            y = wy - 12;
            // Slide along wave surface
            const accel = slope * (dive ? 560 : 210) - (dive && slope < 0 ? 150 : 0);
            vx = clamp(vx + accel * dt, 155, 550);
            bestSpeed = Math.max(bestSpeed, vx);
            vy = slope * vx;
            ang += (sAng - ang) * Math.min(1, dt * 16);
            score += Math.floor(vx * dt * .03);
            if (Math.random() < dt * 2) on.score(score);
          } else {
            onWave = false;
            airTime += dt;
            if (dive && airTime > .14) {
              const spin = 9.2 * dt;
              ang += spin;
              flipAcc += spin;
              if (flipAcc >= Math.PI * 1.85) {
                flipAcc -= Math.PI * 2;
                flips++;
                sfx('whoosh', { vol: .45, rate: 1 + flips * .15 });
              }
            } else {
              ang += (clamp(vy / 520, -.65, .65) - ang) * Math.min(1, dt * 6);
            }
          }

          // Collect rings
          addRings();
          for (const r of rings) {
            if (!r.got && Math.hypot(r.x - wx, r.y - y) < 38) {
              r.got = true;
              score += 15;
              daylight = Math.min(45, daylight + 3);
              on.score(score, true);
              sfx('star', { rate: 1.1 });
              fx.burst(130 + (r.x - wx), r.y, { n: 16, shapes: ['star'], colours: ['#ffe27a', '#fff'] });
              shout(fx, W, 150, r.y - 24, 'Ring! +15', '#ffe27a', 14);
            }
          }
          rings = rings.filter((r) => !r.got && r.x > wx - 160);

          // Friendly whale leaps in background
          whaleJump = (whaleJump + dt * .45) % 4;
          if (whaleJump < .02) whaleX = wx + 340;
        } else if (dt) {
          y = waveY(wx) - 12;
          ang = Math.atan(waveSlope(wx));
        }

        // Dynamic camera vertical offset when soaring high
        const camY = Math.min(0, y - 210);
        const sunK = clamp(1 - daylight / 38, 0, 1);

        // Sky
        sky(c, W, H,
          `rgb(${Math.round(64 + sunK * 155)},${Math.round(182 - sunK * 85)},${Math.round(246 - sunK * 120)})`,
          `rgb(${Math.round(185 + sunK * 65)},${Math.round(238 - sunK * 75)},${Math.round(252 - sunK * 140)})`);
        dot(c, 370, 96 + sunK * 180, 42, sunK > .55 ? '#ff9e5e' : '#fff6b0');
        for (let i = 0; i < 5; i++) {
          draw(c, 'cloud', ((i * 145 - wx * .08) % (W + 140) + W + 140) % (W + 140) - 70, 62 + i * 32 - camY * .2, 24 + i % 3 * 6, '#ffffffb0');
        }

        c.save();
        c.translate(0, -camY);

        // Friendly breaching blue whale in midground
        if (whaleJump < 1.3) {
          const p = whaleJump / 1.3;
          const bx = 130 + (whaleX - wx) * .55;
          const by = 460 - Math.sin(p * Math.PI) * 185;
          c.save();
          c.translate(bx, by);
          c.rotate((p - .5) * 1.4);
          oval(c, 0, 0, 56, 26, '#3f76c4');
          oval(c, 4, 10, 44, 12, '#a8d4ff');
          c.fillStyle = '#3f76c4';
          c.beginPath(); c.moveTo(-48, 0); c.lineTo(-74, -18); c.lineTo(-68, 16); c.fill();
          dot(c, 28, -4, 3.5, '#1d2350');
          smile(c, 34, 4, 7, '#1d2350', 2);
          c.restore();
        }

        // Back ocean layer
        c.fillStyle = '#1b82d4';
        c.beginPath(); c.moveTo(0, H + 120);
        for (let sx = 0; sx <= W + 16; sx += 16) c.lineTo(sx, waveY(wx + (sx - 130) * .7 + 90) - 18);
        c.lineTo(W + 16, H + 120); c.fill();

        // Golden hoops
        for (const r of rings) {
          const rx = 130 + (r.x - wx);
          if (rx < -40 || rx > W + 40) continue;
          c.strokeStyle = '#ffd84a'; c.lineWidth = 6;
          c.beginPath(); c.ellipse(rx, r.y, 13, 28, 0, 0, 7); c.stroke();
          c.strokeStyle = '#fff9c4'; c.lineWidth = 2;
          c.beginPath(); c.ellipse(rx, r.y, 13, 28, 0, 0, 7); c.stroke();
        }

        // Front surf wave
        const wg = c.createLinearGradient(0, 320, 0, H + 60);
        wg.addColorStop(0, '#2bb8f0'); wg.addColorStop(.5, '#156dc4'); wg.addColorStop(1, '#0b3c7d');
        c.fillStyle = wg;
        c.beginPath(); c.moveTo(0, H + 120);
        for (let sx = 0; sx <= W + 12; sx += 12) c.lineTo(sx, waveY(wx + sx - 130));
        c.lineTo(W + 12, H + 120); c.fill();
        // Foam crest
        c.strokeStyle = '#ffffffcc'; c.lineWidth = 6;
        c.beginPath();
        for (let sx = 0; sx <= W + 12; sx += 12) {
          const sy = waveY(wx + sx - 130);
          if (sx === 0) c.moveTo(sx, sy); else c.lineTo(sx, sy);
        }
        c.stroke();

        // Surf turtle
        c.save();
        c.translate(130, y);
        c.rotate(ang);
        // Surfboard
        oval(c, 0, 10, 26, 6, '#ff6f61');
        box(c, -18, 8, 36, 3.5, 2, '#ffe27a');
        // Turtle shell
        c.fillStyle = '#3ab568';
        c.beginPath(); c.arc(-2, 4, 15, Math.PI, 0); c.fill();
        c.strokeStyle = '#258249'; c.lineWidth = 2;
        c.beginPath(); c.arc(-2, 4, 10, Math.PI, 0); c.stroke();
        // Head & sunglasses
        dot(c, 15, -4, 8, '#72e38c');
        box(c, 13, -8, 10, 4.5, 2, '#1d2350');
        smile(c, 17, -1, 3);
        // Fluttering scarf
        c.strokeStyle = '#ff5f8f'; c.lineWidth = 4; c.lineCap = 'round';
        c.beginPath(); c.moveTo(6, -1); c.quadraticCurveTo(-10, -8 + Math.sin(t * 18) * 4, -22, -4 + Math.cos(t * 18) * 5); c.stroke();
        c.restore();

        c.restore();

        // Daylight progress bar
        box(c, 16, 16, 146, 16, 8, '#00000044');
        box(c, 18, 18, Math.max(6, 142 * clamp(daylight / 45, 0, 1)), 12, 6, '#ffe27a');
        if (!started && dt) words(c, 'Hold to dive down waves!', W / 2, 230, 23, '#fff');
      },
    };
  },
};

// ---------- 5. Sandcastle Guard
export const crab = {
  id: 'crab', look: .55, tip: 'Aim slightly ahead of hopping crabs, and pop swooping seagulls for a giant water-bomb!', name: 'Sandcastle Guard', colour: '#ff9642', back: '#48b8f0', blurb: 'Lob balloons at beach crabs', pad: [['left', 'right'], ['up', 'down', 'jump']],
  how: 'Defend your prized sandcastle! Point and tap or click to lob water balloons at marching crabs. Or use the arrow keys to aim and Space to throw.',
  art: svg('<rect width="80" height="80" rx="16" fill="#7cd8ff"/><rect y="54" width="80" height="26" fill="#f5d58e"/><rect x="10" y="34" width="28" height="28" fill="#e6b868"/><rect x="10" y="28" width="8" height="8" fill="#e6b868"/><rect x="20" y="28" width="8" height="8" fill="#e6b868"/><rect x="30" y="28" width="8" height="8" fill="#e6b868"/><path d="M24 28V14l11 5-11 4z" fill="#ff5f7a"/><ellipse cx="60" cy="60" rx="12" ry="8" fill="#ff4f5a"/><circle cx="56" cy="57" r="2" fill="#1d2350"/><circle cx="64" cy="57" r="2" fill="#1d2350"/><circle cx="50" cy="24" r="8" fill="#4fe2ff"/><circle cx="47" cy="21" r="2.5" fill="#fff"/>'),
  make({ W, H, fx, on, over }) {
    const GROUND = H - 84, SX = 76, SY = GROUND - 78, GRAV = 760;
    const BCOL = ['#46d4ff', '#ff6fa8', '#ffe04a', '#70e888', '#b584ff'];
    let aimX = 290, aimY = GROUND - 40, balloons = [], crabs = [], gulls = [], splashes = [];
    let score = 0, hp = 5, wave = 1, spawnLeft = 8, spawnT = 1.0, cool = 0, combo = 0, nextCol = 0;

    const note = () => on.note(`${hearts(hp)}  W${wave}`);
    note();

    const solveLaunch = (tx, ty) => {
      const dx = clamp(tx - SX, 55, W - SX - 10);
      const dy = ty - SY;
      const flight = clamp(dx / 330, .42, 1.18);
      return [dx / flight, (dy - .5 * GRAV * flight * flight) / flight];
    };

    const throwBalloon = (tx = aimX, ty = aimY) => {
      if (cool > 0) return;
      cool = .28;
      const [vx, vy] = solveLaunch(tx, ty);
      balloons.push({ x: SX, y: SY, vx, vy, c: BCOL[nextCol++ % BCOL.length], mega: false });
      sfx('whoosh', { vol: .4, rate: rnd(1.0, 1.25) });
    };

    const spawnCrab = () => {
      const hard = Math.min(1, wave / 10);
      const r = Math.random();
      const k = wave > 1 && r < .25 ? 'bucket' : wave > 2 && r < .48 ? 'hop' : 'scuttle';
      crabs.push({
        k, x: W + 24, y: GROUND,
        vx: -(44 + hard * 44 + (k === 'hop' ? 18 : k === 'bucket' ? -8 : 0)),
        vy: 0, hp: k === 'bucket' ? 2 : 1,
        hopT: rnd(.6, 1.4), soaked: 0, p: rnd(0, 6),
      });
    };

    const splashAt = (bx, by, rad, col) => {
      splashes.push({ x: bx, y: by, r: 10, maxR: rad, l: .32, col });
      sfx('splash', { vol: .45, rate: rnd(.95, 1.2) });
      fx.burst(bx, by, { n: 18, shapes: ['dot', 'ring'], colours: [col, '#a6f4ff', '#fff'], speed: 210 });
      let hits = 0;
      for (const cr of crabs) {
        if (cr.soaked > 0) continue;
        if (Math.hypot(cr.x - bx, cr.y - 12 - by) < rad + 18) {
          cr.hp--;
          if (cr.hp <= 0) {
            cr.soaked = .01;
            hits++;
          } else {
            cr.x += 26;
            sfx('bump', { vol: .5 });
            shout(fx, W, cr.x, cr.y - 34, 'Bucket off!', '#ffe27a', 12);
          }
        }
      }
      if (hits > 0) {
        combo += hits;
        const pts = hits * 10 + (hits > 1 ? hits * 8 : 0);
        score += pts;
        on.score(score, hits > 1);
        sound.chime(combo);
        shout(fx, W, bx, by - 28, hits > 1 ? `Multi-Splash ×${hits}! +${pts}` : `Splash! +${pts}`, '#fff', 14);
      } else {
        combo = 0;
      }
    };

    return {
      get state() { return { score, hp, wave, crabs: crabs.length }; },
      hover(px, py) { aimX = clamp(px, SX + 50, W - 16); aimY = clamp(py, 150, GROUND); },
      down(px, py) { aimX = clamp(px, SX + 50, W - 16); aimY = clamp(py, 150, GROUND); throwBalloon(); },
      move(px, py) { aimX = clamp(px, SX + 50, W - 16); aimY = clamp(py, 150, GROUND); },
      press(k) { if (k === 'jump' || k === 'go') throwBalloon(); },
      auto() {
        const g = gulls.find((q) => q.x > 160 && q.x < W - 40);
        const cr = crabs.filter((q) => q.soaked <= 0 && q.x < W - 10).sort((a, b) => a.x - b.x)[0];
        if (g) {
          aimX = g.x - 45; aimY = g.y;
          if (cool <= 0) throwBalloon(aimX, aimY);
        } else if (cr) {
          const lead = clamp((cr.x - SX) / 330, .4, 1.1) * cr.vx;
          aimX = clamp(cr.x + lead, SX + 55, W - 20);
          aimY = GROUND;
          if (cool <= 0) throwBalloon(aimX, aimY);
        }
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        cool = Math.max(0, cool - dt);

        if (dt) {
          if (keys.has('left')) aimX = clamp(aimX - 310 * dt, SX + 50, W - 16);
          if (keys.has('right')) aimX = clamp(aimX + 310 * dt, SX + 50, W - 16);
          if (keys.has('up')) aimY = clamp(aimY - 260 * dt, 150, GROUND);
          if (keys.has('down')) aimY = clamp(aimY + 260 * dt, 150, GROUND);

          // Spawn crabs & occasional seagull
          if (spawnLeft > 0) {
            spawnT -= dt;
            if (spawnT <= 0) {
              spawnLeft--;
              spawnCrab();
              spawnT = Math.max(.85, 2.2 - wave * .14) * rnd(.75, 1.25);
              if (Math.random() < .18 && gulls.length < 1) {
                gulls.push({ x: W + 30, y: rnd(175, 290), vx: -rnd(88, 125), p: rnd(0, 6) });
              }
            }
          } else if (crabs.every((q) => q.soaked > 0)) {
            wave++;
            score += 30;
            if (hp < 5 && wave % 2 === 1) hp++;
            on.score(score, true);
            note();
            sfx('level-up');
            sound.good();
            fx.words(W / 2, 220, `Wave ${wave}! +30`, '#ffe27a', 24);
            spawnLeft = 7 + wave * 2;
            spawnT = 1.6;
          }

          // Balloons
          for (const b of balloons) {
            b.vy += GRAV * dt;
            b.x += b.vx * dt;
            b.y += b.vy * dt;
            // Seagull hit
            for (const g of gulls) {
              if (!g.hit && Math.hypot(g.x - b.x, g.y - b.y) < 34) {
                g.hit = true;
                b.done = true;
                score += 25;
                on.score(score, true);
                sfx('bird', { vol: .5 });
                shout(fx, W, g.x, g.y - 24, 'Mega Splash! +25', '#ffe27a', 15);
                balloons.push({ x: g.x, y: g.y + 10, vx: 0, vy: 90, c: '#ffe04a', mega: true });
                break;
              }
            }
            // Direct crab hit
            if (!b.done) {
              for (const cr of crabs) {
                if (cr.soaked <= 0 && Math.hypot(cr.x - b.x, cr.y - 12 - b.y) < 26) {
                  b.done = true;
                  splashAt(b.x, b.y, b.mega ? 115 : 52, b.c);
                  break;
                }
              }
            }
            if (!b.done && b.y >= GROUND) {
              b.done = true;
              splashAt(b.x, GROUND, b.mega ? 115 : 46, b.c);
            }
          }
          balloons = balloons.filter((b) => !b.done && b.x < W + 40);

          // Crabs
          for (const cr of crabs) {
            if (cr.soaked > 0) {
              cr.soaked += dt;
              cr.x += 240 * dt;
              cr.y = GROUND - Math.abs(Math.sin(t * 22)) * 12;
              continue;
            }
            cr.x += cr.vx * dt;
            if (cr.k === 'hop') {
              cr.hopT -= dt;
              if (cr.hopT <= 0 && cr.y >= GROUND - 1) {
                cr.vy = -310;
                cr.hopT = rnd(1.0, 1.6);
              }
              cr.vy += 860 * dt;
              cr.y = Math.min(GROUND, cr.y + cr.vy * dt);
            }
            if (cr.x < 108) {
              cr.soaked = .01;
              hp--;
              combo = 0;
              note();
              fx.shake(9);
              sfx('hit');
              fx.burst(102, GROUND - 18, { n: 20, shapes: ['dot'], colours: ['#e8c070', '#fff'] });
              shout(fx, W, 118, GROUND - 54, 'Pinched the castle!', '#ff8fa8', 14);
              if (hp <= 0) {
                over(score, wave > 3 ? `Your sandcastle held through ${wave} beach tides!` : 'Time to fetch the spade and rebuild!');
                break;
              } else sound.bad();
            }
          }
          crabs = crabs.filter((cr) => cr.soaked < 1.2);

          for (const g of gulls) { g.x += g.vx * dt; g.y += Math.sin(t * 4 + g.p) * 24 * dt; }
          gulls = gulls.filter((g) => !g.hit && g.x > -40);
          for (const s of splashes) { s.l -= dt; s.r += (s.maxR - s.r) * Math.min(1, dt * 14); }
          splashes = splashes.filter((s) => s.l > 0);
        }

        // Sunny beach sky
        sky(c, W, GROUND, '#5cc8ff', '#d6f4ff');
        dot(c, 396, 78, 36, '#fff3a0');
        for (let i = 0; i < 4; i++) draw(c, 'cloud', (i * 155 + t * 9) % (W + 120) - 60, 68 + i * 28, 22, '#ffffffd0');
        // Ocean horizon strip
        c.fillStyle = '#2a9ce6'; c.fillRect(0, GROUND - 38, W, 42);
        c.fillStyle = '#ffffff80';
        for (let i = 0; i < 6; i++) box(c, (i * 96 + Math.sin(t * 2 + i) * 14) % W, GROUND - 26 + i % 2 * 10, 44, 4, 2, '#ffffff80');
        // Warm sandy beach
        box(c, 0, GROUND - 6, W, H - GROUND + 10, 0, '#f5d68e');
        box(c, 0, GROUND + 14, W, H - GROUND, 0, '#e8c172');

        // Sandcastle on left
        const dmg = 5 - hp;
        box(c, 12, GROUND - 72 + dmg * 4, 88, 76 - dmg * 4, 6, '#e0b05e');
        box(c, 22, GROUND - 102 + dmg * 5, 30, 34, 4, '#ebbf6e');
        box(c, 58, GROUND - 96 + dmg * 5, 32, 30, 4, '#ebbf6e');
        // Battlements
        for (let i = 0; i < 4; i++) box(c, 14 + i * 22, GROUND - 82 + dmg * 4, 14, 12, 2, '#f0c97e');
        // Castle arched door
        c.fillStyle = '#9a6830';
        c.beginPath(); c.arc(54, GROUND - 12, 14, Math.PI, 0); c.lineTo(68, GROUND + 2); c.lineTo(40, GROUND + 2); c.fill();
        // Flag
        line(c, [[37, GROUND - 102 + dmg * 5], [37, GROUND - 134 + dmg * 5]], '#8a5a30', 3);
        c.fillStyle = '#ff5f7a';
        c.beginPath(); c.moveTo(37, GROUND - 134 + dmg * 5); c.lineTo(58 + Math.sin(t * 7) * 3, GROUND - 126 + dmg * 5); c.lineTo(37, GROUND - 118 + dmg * 5); c.fill();
        // Bunny defender on turret
        dot(c, SX, SY - 2, 11, '#fff');
        oval(c, SX - 4, SY - 16, 3.5, 8, '#fff', -.15);
        oval(c, SX + 4, SY - 16, 3.5, 8, '#fff', .15);
        eyes(c, SX + 2, SY - 3, 3.5, 2.2, 1, 0, t);

        // Aim arc preview
        const [pvx, pvy] = solveLaunch(aimX, aimY);
        for (let i = 1; i <= 10; i++) {
          const dt0 = i * .065;
          const px = SX + pvx * dt0, py = SY + pvy * dt0 + .5 * GRAV * dt0 * dt0;
          if (py > GROUND) break;
          dot(c, px, py, 3.8 - i * .22, '#ffffffcc');
        }
        // Target ring
        c.strokeStyle = '#ff5f7a99'; c.lineWidth = 2.5;
        c.beginPath(); c.arc(aimX, aimY, 12 + Math.sin(t * 7) * 2, 0, 7); c.stroke();

        // Seagulls
        for (const g of gulls) {
          c.save(); c.translate(g.x, g.y);
          const flap = Math.sin(t * 14 + g.p) * 10;
          c.strokeStyle = '#fff'; c.lineWidth = 5; c.lineCap = 'round';
          c.beginPath(); c.moveTo(-18, flap); c.quadraticCurveTo(-8, -8, 0, 0); c.quadraticCurveTo(8, -8, 18, flap); c.stroke();
          oval(c, 0, 2, 12, 7, '#fff');
          dot(c, -11, 2, 3, '#ff9a2e');
          // Carrying mega water-bomb
          dot(c, 0, 16, 9, '#ffe04a');
          c.restore();
        }

        // Crabs
        for (const cr of crabs) {
          c.save(); c.translate(cr.x, cr.y - 10);
          const col = cr.soaked > 0 ? '#78c8ff' : cr.k === 'hop' ? '#ffae2e' : '#ff4f5a';
          const scuttle = Math.sin(t * 18 + cr.p) * 4;
          for (const s of [-1, 1]) {
            line(c, [[s * 12, -4], [s * 19, -14 + scuttle * .6]], col, 4.5);
            dot(c, s * 20, -15 + scuttle * .6, 5.5, col);
            line(c, [[s * 10, 6], [s * 15, 13 + scuttle * s * .5]], col, 3);
          }
          oval(c, 0, 0, 17, 11, col);
          if (cr.hp > 1) {
            box(c, -13, -20, 26, 15, 4, '#4fa8ff');
            box(c, -16, -8, 32, 4, 2, '#ffd23a');
          }
          eyes(c, -2, -3, 5.5, 3.2, -1, 0, t + cr.p);
          c.restore();
        }

        // Balloons & splashes
        for (const b of balloons) {
          dot(c, b.x, b.y, b.mega ? 14 : 10, b.c);
          dot(c, b.x - 3, b.y - 3, 3.5, '#ffffffcc');
        }
        for (const s of splashes) {
          c.globalAlpha = s.l / .32;
          c.strokeStyle = s.col; c.lineWidth = 5;
          c.beginPath(); c.arc(s.x, s.y, s.r, 0, 7); c.stroke();
        }
        c.globalAlpha = 1;
      },
    };
  },
};

// ---------- 6. Lantern Trail
export const angler = {
  id: 'angler', look: .45, tip: 'Tap Space for a sonar ping to peek into the dark, and collect shy fish friends to keep your lantern bright!', name: 'Lantern Trail', colour: '#ffd452', back: '#05091a', blurb: 'Light up the deep abyss', pad: [['left', 'right'], ['up', 'down']],
  how: 'Swim through the pitch-black abyss! Find shy glowing fish friends to brighten your angler lantern and grow a sparkling trail. Dodge spiky urchins! Arrow keys or drag; Space sends a sonar ping.',
  art: svg('<rect width="80" height="80" rx="16" fill="#070e28"/><circle cx="60" cy="24" r="18" fill="#ffe27a" opacity=".25"/><circle cx="60" cy="24" r="7" fill="#ffe88a"/><path d="M36 28q8-22 24-4" stroke="#7ab8ff" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="34" cy="48" rx="20" ry="15" fill="#2b4f9c"/><path d="M14 48L4 38v20z" fill="#2b4f9c"/><circle cx="43" cy="44" r="4" fill="#fff"/><circle cx="44" cy="44" r="2" fill="#1d2350"/><path d="M38 54q5 4 10 0" stroke="#a6f4ff" stroke-width="2.5" fill="none" stroke-linecap="round"/>'),
  make({ W, H, fx, on, over }) {
    const FRIEND_COL = ['#7af0ff', '#ff8fc4', '#8dff9b', '#ffd84a', '#c996ff'];
    let x = W / 2, y = H / 2, vx = 0, vy = 0, facing = 1, aim = null;
    let light = 100, bloom = 0, lives = 3, score = 0, safe = 1.6, combo = 0;
    let friends = [], trail = [], urchins = [], starfish = null, sonar = null, sonarCool = 0;
    let hist = [];

    const spawnFriend = () => {
      let fx0, fy0;
      for (let i = 0; i < 30; i++) {
        fx0 = rnd(44, W - 44); fy0 = rnd(54, H - 54);
        if (Math.hypot(fx0 - x, fy0 - y) > 120 && urchins.every((u) => Math.hypot(u.x - fx0, u.y - fy0) > 65)) break;
      }
      friends.push({ x: fx0, y: fy0, col: pick(FRIEND_COL), p: rnd(0, 6) });
    };
    const spawnUrchins = (count) => {
      for (let i = 0; i < count; i++) {
        let ux, uy;
        for (let k = 0; k < 30; k++) {
          ux = rnd(40, W - 40); uy = rnd(50, H - 50);
          if (Math.hypot(ux - x, uy - y) > 130) break;
        }
        const a = rnd(0, 6.28), v = rnd(26, 52);
        urchins.push({ x: ux, y: uy, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: 17, p: rnd(0, 6), glow: 0 });
      }
    };
    spawnUrchins(5);
    for (let i = 0; i < 3; i++) spawnFriend();
    on.note(hearts(lives));

    const ping = () => {
      if (sonarCool > 0) return;
      sonarCool = 2.4;
      sonar = { x, y, r: 16 };
      sfx('sonar', { vol: .5 });
    };

    const hurt = () => {
      if (safe > 0) return;
      lives--;
      combo = 0;
      on.note(hearts(lives));
      safe = 2.0;
      bloom = Math.max(bloom, .9);
      fx.shake(8);
      sfx('bump');
      fx.burst(x, y, { n: 22, shapes: ['star'], colours: ['#c996ff', '#ffe27a', '#fff'] });
      shout(fx, W, x, y - 32, 'Prickly urchin!', '#fff', 14);
      if (lives < 1) over(score, trail.length > 5 ? `You guided ${trail.length} glowing friends through the abyss!` : 'The deep sea is sleepy. Try another swim!');
      else sound.bad();
    };

    return {
      get state() { return { score, lives, light: Math.round(light), friends: trail.length }; },
      down(px, py) { aim = [px, py]; if (Math.hypot(px - x, py - y) < 42) ping(); },
      move(px, py) { aim = [px, py]; },
      up() { aim = null; },
      press(k) {
        if (k === 'jump' || k === 'go') ping();
        if (['left', 'right', 'up', 'down'].includes(k)) aim = null;
      },
      auto(t) {
        const target = starfish ?? [...friends].sort((a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y))[0];
        let tx = target ? target.x : W / 2, ty = target ? target.y : H / 2;
        for (const u of urchins) {
          const dx = x - u.x, dy = y - u.y, d = Math.hypot(dx, dy);
          if (d < 92 && d > 1) { tx += dx / d * 150; ty += dy / d * 150; }
        }
        aim = [clamp(tx, 34, W - 34), clamp(ty, 44, H - 44)];
        if (sonarCool <= 0 && Math.sin(t) > .8) ping();
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        safe = Math.max(0, safe - dt);
        sonarCool = Math.max(0, sonarCool - dt);
        bloom = Math.max(0, bloom - dt);

        if (dt) {
          let ax = (keys.has('right') ? 1 : 0) - (keys.has('left') ? 1 : 0);
          let ay = (keys.has('down') ? 1 : 0) - (keys.has('up') ? 1 : 0);
          if (ax || ay) aim = null;
          else if (aim) { ax = clamp((aim[0] - x) / 48, -1, 1); ay = clamp((aim[1] - y) / 48, -1, 1); }
          vx += (ax * 235 - vx) * Math.min(1, dt * 6.5);
          vy += (ay * 235 - vy) * Math.min(1, dt * 6.5);
          x = clamp(x + vx * dt, 26, W - 26);
          y = clamp(y + vy * dt, 34, H - 34);
          if (Math.abs(vx) > 18) facing = Math.sign(vx);

          // History for glowing fish parade
          if (!hist.length || Math.hypot(hist[0][0] - x, hist[0][1] - y) > 8) {
            hist.unshift([x, y]);
            if (hist.length > 70) hist.pop();
          }

          light = Math.max(22, light - 4.2 * dt);

          // Sonar ring
          if (sonar) {
            sonar.r += 340 * dt;
            for (const u of urchins) if (Math.abs(Math.hypot(u.x - sonar.x, u.y - sonar.y) - sonar.r) < 22) u.glow = 1.8;
            if (sonar.r > 420) sonar = null;
          }

          // Collect friends
          for (const f of [...friends]) {
            if (Math.hypot(f.x - x, f.y - y) < 32) {
              friends.splice(friends.indexOf(f), 1);
              combo++;
              light = Math.min(100, light + 32);
              const pts = 10 + Math.min(20, combo * 2);
              score += pts;
              on.score(score, true);
              if (trail.length < 12) trail.push(f.col);
              sfx('twinkle', { rate: 1 + Math.min(combo, 12) * .04 });
              fx.burst(f.x, f.y, { n: 16, shapes: ['star'], colours: [f.col, '#ffe27a', '#fff'] });
              shout(fx, W, f.x, f.y - 24, `Friend! +${pts}`, f.col, 13);
              spawnFriend();
              if (combo % 5 === 0 && urchins.length < 10) spawnUrchins(1);
              if (combo % 6 === 0 && !starfish) starfish = { x: rnd(60, W - 60), y: rnd(70, H - 70), l: 11 };
            }
          }

          // Starfish Lantern Bloom
          if (starfish) {
            starfish.l -= dt;
            if (Math.hypot(starfish.x - x, starfish.y - y) < 34) {
              bloom = 4.2;
              light = 100;
              score += 30;
              on.score(score, true);
              sfx('magic');
              fx.burst(starfish.x, starfish.y, { n: 32, shapes: ['star'], colours: ['#ffe27a', '#7af0ff', '#fff'] });
              shout(fx, W, starfish.x, starfish.y - 24, 'Lantern Bloom! +30', '#ffe27a', 15);
              starfish = null;
            } else if (starfish.l <= 0) starfish = null;
          }

          // Urchins
          for (const u of urchins) {
            u.glow = Math.max(0, u.glow - dt);
            u.x += u.vx * dt;
            u.y += u.vy * dt;
            if (u.x < 28 || u.x > W - 28) u.vx *= -1;
            if (u.y < 38 || u.y > H - 38) u.vy *= -1;
            if (Math.hypot(u.x - x, u.y - y) < u.r + 16) hurt();
          }
        }

        // Abyssal ocean floor
        sky(c, W, H, '#081538', '#050b24');
        // Subtle marine snow
        for (let i = 0; i < 24; i++) {
          dot(c, (i * 89 + Math.sin(t + i) * 14) % W, (i * 127 + t * 10) % H, 1.8, '#8ec6ff28');
        }

        // Urchins
        for (const u of urchins) {
          c.save(); c.translate(u.x, u.y);
          for (let i = 0; i < 12; i++) {
            const a = i * .5236 + t * .4;
            line(c, [[0, 0], [Math.cos(a) * 23, Math.sin(a) * 23]], '#6a389e', 3);
            dot(c, Math.cos(a) * 23, Math.sin(a) * 23, 2.2, '#d58cff');
          }
          dot(c, 0, 0, 15, '#3b1e68');
          eyes(c, 0, -2, 4.5, 3, clamp((x - u.x) / 90, -1, 1), clamp((y - u.y) / 90, -1, 1), t + u.p);
          c.restore();
        }

        // Friends waiting
        for (const f of friends) {
          const fy = f.y + Math.sin(t * 4 + f.p) * 5;
          c.globalAlpha = .25; dot(c, f.x, fy, 22, f.col); c.globalAlpha = 1;
          oval(c, f.x, fy, 11, 7, f.col);
          c.fillStyle = f.col;
          c.beginPath(); c.moveTo(f.x - 9, fy); c.lineTo(f.x - 17, fy - 6); c.lineTo(f.x - 17, fy + 6); c.fill();
          dot(c, f.x + 4, fy - 1, 2, '#1d2350');
        }

        // Golden starfish
        if (starfish) {
          draw(c, 'star', starfish.x, starfish.y, 16 + Math.sin(t * 6) * 2, '#ffe27a', t * 1.4);
          dot(c, starfish.x, starfish.y, 5, '#fff');
        }

        // Trailing rescued fish parade
        trail.forEach((col, i) => {
          const pt = hist[Math.min(hist.length - 1, (i + 1) * 4)];
          if (!pt) return;
          c.globalAlpha = .25; dot(c, pt[0], pt[1], 14, col); c.globalAlpha = 1;
          oval(c, pt[0], pt[1], 8, 5, col);
          dot(c, pt[0] + 2, pt[1] - 1, 1.5, '#1d2350');
        });

        // Anglerfish hero
        const lampX = x + facing * 28, lampY = y - 16 + Math.sin(t * 5) * 3;
        if (safe <= 0 || Math.sin(t * 26) > -.3) {
          c.save();
          c.translate(x, y);
          c.scale(facing, 1);
          // Tail
          c.fillStyle = '#3362b8';
          c.beginPath(); c.moveTo(-16, 0); c.lineTo(-29, -11 + Math.sin(t * 14) * 3); c.lineTo(-29, 11 + Math.sin(t * 14) * 3); c.fill();
          // Body
          oval(c, 0, 2, 20, 15, '#3b6fd0');
          oval(c, 2, 8, 14, 7, '#6ea2f5');
          // Lantern stalk
          c.strokeStyle = '#9ecbff'; c.lineWidth = 3;
          c.beginPath(); c.moveTo(6, -10); c.quadraticCurveTo(18, -28, 28, -16 + Math.sin(t * 5) * 3); c.stroke();
          eyes(c, 9, -2, 4.5, 3.6, .8, clamp(vy / 250, -1, 1), t);
          smile(c, 10, 6, 4.5, '#fff', 2.2);
          c.restore();
        }

        // Pitch-black abyss mask with warm radial lantern light
        const rad = bloom > 0 ? 520 : 88 + light * 1.15;
        const g = c.createRadialGradient(lampX, lampY, rad * .22, lampX, lampY, rad);
        g.addColorStop(0, 'rgba(255,232,140,0.06)');
        g.addColorStop(.55, 'rgba(5,10,28,0.45)');
        g.addColorStop(1, 'rgba(3,6,18,0.95)');
        c.fillStyle = g;
        c.fillRect(0, 0, W, H);

        // Bioluminescent glints that show faintly even through the dark!
        for (const f of friends) {
          const fy = f.y + Math.sin(t * 4 + f.p) * 5;
          c.globalAlpha = .55 + .35 * Math.sin(t * 5 + f.p);
          dot(c, f.x, fy, 4.5, f.col);
        }
        if (starfish) {
          c.globalAlpha = .85;
          draw(c, 'star', starfish.x, starfish.y, 9, '#ffe27a', t * 2);
        }
        for (const u of urchins) {
          if (u.glow > 0) {
            c.globalAlpha = clamp(u.glow, 0, .9);
            c.strokeStyle = '#d58cff'; c.lineWidth = 2.5;
            c.beginPath(); c.arc(u.x, u.y, 21, 0, 7); c.stroke();
          }
        }
        c.globalAlpha = 1;

        // Glowing lantern bulb on top of darkness
        c.globalAlpha = .35; dot(c, lampX, lampY, 18 + Math.sin(t * 8) * 2, '#ffe27a'); c.globalAlpha = 1;
        dot(c, lampX, lampY, 6.5, '#fff7c4');

        // Sonar ring
        if (sonar) {
          c.strokeStyle = '#7af0ffaa'; c.lineWidth = 3.5;
          c.beginPath(); c.arc(sonar.x, sonar.y, sonar.r, 0, 7); c.stroke();
        }

        // Lantern glow meter
        box(c, 16, 16, 134, 16, 8, '#ffffff22');
        box(c, 18, 18, Math.max(6, 130 * clamp(light / 100, 0, 1)), 12, 6, '#ffe27a');
        words(c, 'GLOW', 44, 24, 10, '#091430');
      },
    };
  },
};

export const ROOM6 = [pearl, squid, coral, whale, crab, angler];
