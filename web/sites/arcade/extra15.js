// Room 15 — Candy Cloud: sizzling waffle flips, gummy trampolines, sprinkle rain, cotton candy spins, lollipop leaps, and macaron stacks.
import { keys, rnd, pick, clamp } from '/shared/fort.js';
import { sfx } from './hush.js';
import { svg, draw, dot, oval, box, line, words, sky, eyes, smile, hearts, shout } from './bits.js';

// Shared pastel Candy Cloud dreamy sky & drifting whipped-cream clouds
function candyBackdrop(c, W, H, t, top = '#ff9ed2', mid = '#ffc8e6', bot = '#fff0f8') {
  sky(c, W, H, top, mid, bot);
  // Subtle twinkling pastel sugar stars
  for (let i = 0; i < 12; i++) {
    const sx = (i * 89 + 31) % W;
    const sy = 50 + ((i * 113 + 17) % (H - 140));
    const a = 0.25 + 0.25 * Math.sin(t * 2.5 + i);
    c.save();
    c.globalAlpha = a;
    draw(c, 'star', sx, sy, 4 + (i % 3) * 1.5, '#fff', t * 0.6 + i);
    c.restore();
  }
  // Soft drifting cotton-candy clouds
  for (let i = 0; i < 4; i++) {
    const cx = ((i * 160 + t * (10 + (i % 2) * 5)) % (W + 140)) - 70;
    const cy = 96 + i * 115;
    draw(c, 'cloud', cx, cy, 28 + (i % 2) * 8, 'rgba(255,255,255,0.45)');
  }
}

// ---------- 1. Waffle Flip (waffle-flip)
export const waffleFlip = {
  id: 'waffle-flip', look: .55,
  name: 'Waffle Flip',
  colour: '#f5b041',
  back: '#7a3b5c',
  blurb: 'Flip golden waffles & catch syrupy toppings',
  tip: 'Tap Space or click right as a waffle lands in the skillet for a Golden Super-Flip into floating berries and butter!',
  how: 'Slide the sizzling skillet left and right with arrow keys or your mouse/finger. Bounce and flip golden waffles high into the pastel sky to collect strawberries, blueberries, butter pats, and maple syrup drops!',
  pad: [['left', 'right'], ['jump']],
  art: svg('<rect width="80" height="80" rx="14" fill="#ff9bc9"/><circle cx="40" cy="30" r="18" fill="#f5b041" stroke="#b86b14" stroke-width="3"/><path d="M28 24h24M26 30h28M28 36h24M34 18v24M40 16v28M46 18v24" stroke="#c97b18" stroke-width="2"/><rect x="35" y="25" width="10" height="10" rx="2.5" fill="#fff29e"/><rect x="14" y="56" width="44" height="10" rx="5" fill="#3a3347"/><rect x="54" y="58" width="18" height="6" rx="3" fill="#5e5370"/>'),
  make({ W, H, fx, on, over }) {
    const PAN_Y = H - 86;
    const PAN_W = 104;

    let panX = W / 2, panFlick = 0, flickCool = 0, aimX = null;
    let waffles = [], toppings = [], n = 0, combo = 0, lives = 4, topT = 0.2;

    function spawnWaffle(x = W / 2) {
      waffles.push({
        x: clamp(x, 60, W - 60),
        y: 220,
        vx: rnd(-75, 75),
        vy: -140,
        spin: 0,
        vspin: rnd(-5, 5),
        syrup: 0,
        r: 23,
      });
    }

    function spawnTopping() {
      const kind = pick(['berry', 'blue', 'butter', 'syrup']);
      toppings.push({
        kind,
        x: rnd(50, W - 50),
        y: rnd(84, 330),
        r: kind === 'syrup' ? 15 : 13,
        bob: rnd(0, 6.28),
        life: 13,
      });
    }

    function flickPan() {
      if (flickCool > 0) return;
      panFlick = 1;
      flickCool = 0.26;
      sfx('flipper', { vol: 0.55, rate: 1.1 });
    }

    spawnWaffle(W / 2);
    for (let i = 0; i < 6; i++) spawnTopping();
    on.note(hearts(lives));

    return {
      down(x) { aimX = clamp(x, PAN_W / 2 + 12, W - PAN_W / 2 - 12); flickPan(); },
      move(x) { aimX = clamp(x, PAN_W / 2 + 12, W - PAN_W / 2 - 12); },
      hover(x) { aimX = clamp(x, PAN_W / 2 + 12, W - PAN_W / 2 - 12); },
      up() { aimX = null; },
      press(k) {
        if (k === 'left' || k === 'right') aimX = null;
        if (k === 'jump' || k === 'up' || k === 'go') flickPan();
      },
      auto() {
        const w = [...waffles].sort((a, b) => b.y - a.y)[0];
        if (!w) return;
        // Aim slightly off-center to steer waffle toward nearest topping
        const top = toppings[0];
        const nudge = top ? clamp((w.x - top.x) * 0.08, -20, 20) : 0;
        aimX = clamp(w.x + nudge, PAN_W / 2 + 12, W - PAN_W / 2 - 12);
        if (w.vy > 0 && Math.abs(w.y - (PAN_Y - 16)) < 36 && Math.abs(w.x - panX) < PAN_W * 0.55) {
          flickPan();
        }
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        if (dt) {
          panFlick = Math.max(0, panFlick - dt * 5.2);
          flickCool = Math.max(0, flickCool - dt);

          let dir = 0;
          if (keys.has('left')) { aimX = null; dir -= 1; }
          if (keys.has('right')) { aimX = null; dir += 1; }
          if (dir !== 0) {
            panX += dir * 420 * dt;
          } else if (aimX !== null) {
            panX += clamp((aimX - panX) * 14 * dt, -460 * dt, 460 * dt);
          }
          panX = clamp(panX, PAN_W / 2 + 10, W - PAN_W / 2 - 10);

          // Spawn delicious toppings
          topT -= dt;
          if (topT <= 0 && toppings.length < 7) {
            topT = 1.25;
            spawnTopping();
          }

          // Extra bonus waffle when sizzling at combo >= 6!
          if (combo >= 6 && waffles.length < 2) {
            spawnWaffle(W / 2);
            shout(fx, W, W / 2, 170, 'DOUBLE WAFFLE!', '#ffe878', 15);
          }

          for (const w of waffles) {
            const prevY = w.y;
            w.vy += 760 * dt;
            w.x += w.vx * dt;
            w.y += w.vy * dt;
            w.spin += w.vspin * dt;

            // Gentle wall bounce
            if (w.x < w.r + 10) { w.x = w.r + 10; w.vx = Math.abs(w.vx) * 0.85; }
            if (w.x > W - w.r - 10) { w.x = W - w.r - 10; w.vx = -Math.abs(w.vx) * 0.85; }
            if (w.y < 38) { w.y = 38; w.vy = Math.abs(w.vy) * 0.4; }

            // Catch & flip on skillet
            const panTop = PAN_Y - panFlick * 14;
            if (w.vy > 0 && prevY <= panTop + 18 && w.y >= panTop - 16 && Math.abs(w.x - panX) < PAN_W / 2 + 16) {
              const superFlip = panFlick > 0.25;
              w.y = panTop - 16;
              w.vy = superFlip ? -625 : -545;
              w.vx = clamp((w.x - panX) * 5.2 + rnd(-25, 25), -260, 260);
              w.vspin = (w.vx >= 0 ? 1 : -1) * (superFlip ? 12 : 7);
              combo = Math.min(10, combo + 1);
              const pts = (superFlip ? 25 : 10) + w.syrup * 5;
              n += pts;
              on.score(n, true);
              sfx(superFlip ? 'boing' : 'land', { vol: 0.65, rate: 0.95 + combo * 0.05 });
              fx.burst(w.x, panTop, { n: superFlip ? 18 : 10, colours: ['#f5b041', '#ffe878', '#fff'], speed: 170, size: 4.5 });
              if (superFlip) shout(fx, W, w.x, panTop - 30, `SUPER FLIP! +${pts}`, '#ffe878', 13);
            }

            // Collect floating toppings
            for (const tp of toppings) {
              if (tp.got) continue;
              const ty = tp.y + Math.sin(tp.bob) * 6;
              if (Math.hypot(w.x - tp.x, w.y - ty) < w.r + tp.r + 4) {
                tp.got = true;
                if (tp.kind === 'syrup' || tp.kind === 'butter') w.syrup = Math.min(6, w.syrup + 1);
                const pts = (tp.kind === 'syrup' ? 35 : tp.kind === 'butter' ? 25 : 15) * Math.max(1, Math.min(3, Math.floor(combo / 3) + 1));
                n += pts;
                on.score(n, true);
                sfx(tp.kind === 'syrup' ? 'sparkle' : 'pop', { rate: 1.05 + w.syrup * 0.06 });
                const col = tp.kind === 'berry' ? '#ff5978' : tp.kind === 'blue' ? '#5ea6ff' : '#ffd447';
                fx.burst(tp.x, ty, { n: 14, colours: [col, '#fff', '#ffe878'], shapes: ['star', 'dot'] });
                shout(fx, W, tp.x, ty - 16, `+${pts}`, '#fff3c4', 12);
              }
            }

            // Dropped below skillet
            if (w.y > H + 34) {
              w.gone = true;
              lives--;
              combo = 0;
              on.note(hearts(lives));
              sfx('bump', { vol: 0.7 });
              fx.shake(7);
              shout(fx, W, clamp(w.x, 70, W - 70), H - 56, 'Whoops!', '#ff96b0', 14);
              if (lives <= 0) over(n, 'Breakfast is served — what a crispy stack!');
            }
          }

          for (const tp of toppings) { tp.bob += dt * 3.2; tp.life -= dt; }
          toppings = toppings.filter((tp) => !tp.got && tp.life > 0);
          waffles = waffles.filter((w) => !w.gone);
          if (waffles.length === 0 && lives > 0) spawnWaffle(panX);
        }

        candyBackdrop(c, W, H, t, '#ff99c8', '#ffd6e8', '#fff4e6');

        // Pastel gingham diner counter along bottom
        box(c, 0, H - 46, W, 46, 0, '#ff85b3');
        for (let x = 0; x < W; x += 36) box(c, x, H - 46, 18, 46, 0, '#ffa8cb');

        // Floating toppings
        for (const tp of toppings) {
          const ty = tp.y + Math.sin(tp.bob) * 6;
          if (tp.kind === 'berry') {
            dot(c, tp.x, ty, 12, '#ff4d6d');
            oval(c, tp.x, ty - 10, 7, 3.5, '#52cc7a');
            dot(c, tp.x - 3, ty, 1.5, '#ffe878'); dot(c, tp.x + 3, ty + 3, 1.5, '#ffe878');
          } else if (tp.kind === 'blue') {
            dot(c, tp.x, ty, 11, '#4d7cff');
            dot(c, tp.x - 3, ty - 3, 3.5, '#b8d4ff');
          } else if (tp.kind === 'butter') {
            dot(c, tp.x, ty, 15, '#fff39e55');
            box(c, tp.x - 10, ty - 10, 20, 20, 4, '#ffe866');
            box(c, tp.x - 6, ty - 6, 7, 7, 2, '#fff9cc');
          } else {
            // Golden maple syrup drop
            dot(c, tp.x, ty, 17, '#ffaa3344');
            c.fillStyle = '#d97316';
            c.beginPath(); c.moveTo(tp.x, ty - 14); c.quadraticCurveTo(tp.x + 13, ty + 4, tp.x, ty + 13); c.quadraticCurveTo(tp.x - 13, ty + 4, tp.x, ty - 14); c.fill();
            dot(c, tp.x - 3, ty + 2, 3, '#ffd478');
          }
        }

        // Golden spinning waffles
        for (const w of waffles) {
          c.save();
          c.translate(w.x, w.y);
          const flipScale = 0.45 + Math.abs(Math.cos(w.spin)) * 0.55;
          c.rotate(w.spin * 0.25);
          c.scale(1, flipScale);
          dot(c, 0, 0, w.r + 3, '#b86814');
          dot(c, 0, 0, w.r, '#f5b041');
          // Waffle grid pockets
          c.strokeStyle = '#c77a1c'; c.lineWidth = 2.4;
          for (const o of [-9, 0, 9]) {
            line(c, [[o, -17], [o, 17]], '#c77a1c', 2.2);
            line(c, [[-17, o], [17, o]], '#c77a1c', 2.2);
          }
          // Glossy syrup sheen + butter pat when glazed
          if (w.syrup > 0) {
            dot(c, 0, 0, 8 + w.syrup, '#d9731688');
            box(c, -6, -6, 12, 12, 3, '#fff08a');
          }
          c.restore();
        }

        // Cast-iron pancake/waffle skillet
        const py = PAN_Y - panFlick * 14;
        c.save();
        c.translate(panX, py);
        c.rotate(-panFlick * 0.14);
        box(c, PAN_W / 2 - 6, -4, 34, 9, 4, '#5a4f6e');
        box(c, -PAN_W / 2, -8, PAN_W, 18, 9, '#332c40');
        box(c, -PAN_W / 2 + 8, -5, PAN_W - 16, 6, 3, '#635978');
        c.restore();

        words(c, combo > 1 ? `SYRUPY FLIP ×${combo}` : 'SLIDE & FLICK TO FLIP WAFFLES!', W / 2, 26, 13, '#6e2348');
      },
    };
  },
};

// ---------- 2. Gummy Trampoline (gummy-bounce)
export const gummyBounce = {
  id: 'gummy-bounce', look: .55,
  name: 'Gummy Trampoline',
  colour: '#ff70a6',
  back: '#3a1d5c',
  blurb: 'Bounce gummy bears into matching coloured jars',
  tip: 'Hit a gummy bear with the left, center, or right side of your jelly pad to steer it straight into its matching jar!',
  how: 'Slide your springy jelly trampoline left and right with arrow keys or your mouse/finger. Catch falling gummy bears and bounce them up into the Pink, Gold, or Mint candy jars! Rainbow bears match any jar!',
  pad: [['left', 'right'], ['jump']],
  art: svg('<rect width="80" height="80" rx="14" fill="#4f2978"/><rect x="10" y="10" width="18" height="22" rx="4" fill="#ff70a6aa" stroke="#fff" stroke-width="2"/><rect x="31" y="10" width="18" height="22" rx="4" fill="#ffd447aa" stroke="#fff" stroke-width="2"/><rect x="52" y="10" width="18" height="22" rx="4" fill="#52e6b8aa" stroke="#fff" stroke-width="2"/><circle cx="40" cy="44" r="9" fill="#ff70a6"/><circle cx="34" cy="36" r="4" fill="#ff70a6"/><circle cx="46" cy="36" r="4" fill="#ff70a6"/><rect x="18" y="62" width="44" height="10" rx="5" fill="#7cf0ff"/>'),
  make({ W, H, fx, on, over }) {
    const PAD_Y = H - 72;
    const PAD_W = 112;
    const JARS = [
      { idx: 0, x: 86, y: 102, w: 94, h: 66, col: '#ff6b9d', name: 'Berry', glow: 0 },
      { idx: 1, x: W / 2, y: 92, w: 94, h: 66, col: '#ffd43b', name: 'Lemon', glow: 0 },
      { idx: 2, x: W - 86, y: 102, w: 94, h: 66, col: '#4be3b5', name: 'Mint', glow: 0 },
    ];

    let padX = W / 2, padSquash = 0, aimX = null;
    let bears = [], n = 0, combo = 0, lives = 5, spawnT = 0.2;

    function spawnBear() {
      const rainbow = Math.random() < 0.14;
      const kind = rainbow ? -1 : Math.floor(rnd(0, 3));
      bears.push({
        x: rnd(86, W - 86),
        y: 168,
        vx: rnd(-55, 55),
        vy: 30,
        kind,
        r: 17,
        rot: 0,
        bounced: false,
      });
    }

    function snapPad() {
      padSquash = 1;
      sfx('boing', { vol: 0.45, rate: 1.25 });
    }

    spawnBear();
    on.note(hearts(lives));

    return {
      down(x) { aimX = clamp(x, PAD_W / 2 + 12, W - PAD_W / 2 - 12); snapPad(); },
      move(x) { aimX = clamp(x, PAD_W / 2 + 12, W - PAD_W / 2 - 12); },
      hover(x) { aimX = clamp(x, PAD_W / 2 + 12, W - PAD_W / 2 - 12); },
      up() { aimX = null; },
      press(k) {
        if (k === 'left' || k === 'right') aimX = null;
        if (k === 'jump' || k === 'up' || k === 'go') snapPad();
      },
      auto() {
        const falling = bears.filter((b) => b.vy > 0).sort((a, b) => b.y - a.y)[0] ?? bears[0];
        if (!falling) return;
        const jar = JARS[falling.kind >= 0 ? falling.kind : 1];
        // Time to reach jar height (~0.75s): compute desired vx -> paddle offset
        const wantVx = clamp((jar.x - falling.x) / 0.72, -310, 310);
        const offset = clamp(-(wantVx / 320) * (PAD_W / 2), -44, 44);
        aimX = clamp(falling.x + offset, PAD_W / 2 + 12, W - PAD_W / 2 - 12);
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        if (dt) {
          padSquash = Math.max(0, padSquash - dt * 5);
          for (const j of JARS) j.glow = Math.max(0, j.glow - dt * 2.5);

          let dir = 0;
          if (keys.has('left')) { aimX = null; dir -= 1; }
          if (keys.has('right')) { aimX = null; dir += 1; }
          if (dir !== 0) padX += dir * 440 * dt;
          else if (aimX !== null) padX += clamp((aimX - padX) * 14 * dt, -480 * dt, 480 * dt);
          padX = clamp(padX, PAD_W / 2 + 10, W - PAD_W / 2 - 10);

          spawnT -= dt;
          if (spawnT <= 0 && bears.length < 3) {
            spawnT = Math.max(1.35, 2.4 - Math.min(0.8, n * 0.0007));
            spawnBear();
          }

          for (const b of bears) {
            b.vy += 600 * dt;
            b.x += b.vx * dt;
            b.y += b.vy * dt;
            b.rot += b.vx * dt * 0.015;

            if (b.x < b.r + 8) { b.x = b.r + 8; b.vx = Math.abs(b.vx) * 0.85; }
            if (b.x > W - b.r - 8) { b.x = W - b.r - 8; b.vx = -Math.abs(b.vx) * 0.85; }
            if (b.y < 36) { b.y = 36; b.vy = Math.abs(b.vy) * 0.5; }

            // Bounce on jelly trampoline
            if (b.vy > 0 && b.y + b.r >= PAD_Y - 10 && b.y - b.r <= PAD_Y + 14 && Math.abs(b.x - padX) < PAD_W / 2 + 12) {
              b.y = PAD_Y - b.r - 8;
              b.vy = padSquash > 0.25 ? -825 : -785;
              // Angle nicely toward the 3 upper jars based on hit offset
              const rel = clamp((b.x - padX) / (PAD_W / 2), -1, 1);
              b.vx = rel * 340;
              b.bounced = true;
              padSquash = 1;
              sfx('bounce', { vol: 0.65, rate: 0.95 + Math.abs(rel) * 0.25 });
              fx.burst(b.x, PAD_Y, { n: 10, colours: ['#7cf0ff', '#fff', b.kind >= 0 ? JARS[b.kind].col : '#ffe066'], speed: 120, size: 4 });
            }

            // Check landing inside upper candy jars (only after being bounced!)
            if (b.bounced) {
              for (const j of JARS) {
                if (Math.abs(b.x - j.x) < j.w * 0.48 && Math.abs(b.y - j.y) < j.h * 0.5) {
                  if (b.kind === -1 || b.kind === j.idx) {
                    b.gone = true;
                    j.glow = 1;
                    combo = Math.min(8, combo + 1);
                    const pts = (b.kind === -1 ? 65 : 30) + combo * 5;
                    n += pts;
                    on.score(n, true);
                    sfx(b.kind === -1 ? 'sparkle' : 'match', { rate: 1 + combo * 0.05 });
                    fx.burst(j.x, j.y, { n: 22, colours: [j.col, '#fff', '#ffe066'], shapes: ['star', 'dot'] });
                    shout(fx, W, j.x, j.y + 44, b.kind === -1 ? `RAINBOW! +${pts}` : `MATCH ×${combo}! +${pts}`, j.col, 13);
                  } else {
                    // Wrong jar gently boings the gummy back into play!
                    b.vy = 180;
                    b.vx = (W / 2 - j.x) * 0.8 + rnd(-30, 30);
                    b.bounced = false;
                    combo = 0;
                    sfx('squish', { vol: 0.55 });
                    shout(fx, W, j.x, j.y + 44, 'Wrong Jar!', '#ffd6e8', 11);
                  }
                  break;
                }
              }
            }

            // Fell past bottom
            if (b.y > H + 28) {
              b.gone = true;
              lives--;
              combo = 0;
              on.note(hearts(lives));
              sfx('bad', { vol: 0.55 });
              fx.shake(7);
              if (lives <= 0) over(n, 'Those bouncy gummy bears are full of sugar!');
            }
          }

          bears = bears.filter((b) => !b.gone);
          if (bears.length === 0 && lives > 0) spawnBear();
        }

        candyBackdrop(c, W, H, t, '#4a2170', '#703596', '#a85cc2');

        // Colour-coded glass candy jars at top
        for (const j of JARS) {
          c.save();
          c.translate(j.x, j.y);
          if (j.glow > 0) dot(c, 0, 0, 56 + j.glow * 14, j.col + '55');
          // Jar body & coloured ribbon
          box(c, -j.w / 2, -j.h / 2, j.w, j.h, 16, j.col + '55');
          c.strokeStyle = j.glow > 0.1 ? '#fff' : j.col;
          c.lineWidth = 4;
          c.beginPath(); c.roundRect(-j.w / 2, -j.h / 2, j.w, j.h, 16); c.stroke();
          // Open mouth rim at bottom/front
          box(c, -j.w / 2 - 4, -j.h / 2 - 6, j.w + 8, 12, 6, j.col);
          words(c, j.name.toUpperCase(), 0, 4, 14, '#fff');
          c.restore();
        }

        // Bouncy gummy bears
        for (const b of bears) {
          const col = b.kind === -1 ? `hsl(${(t * 180) % 360}, 95%, 68%)` : JARS[b.kind].col;
          c.save();
          c.translate(b.x, b.y);
          c.rotate(b.rot);
          // Translucent jelly halo
          dot(c, 0, 0, b.r + 4, col + '44');
          // Bear ears & plump body
          dot(c, -10, -13, 6.5, col);
          dot(c, 10, -13, 6.5, col);
          oval(c, 0, 3, 15, 16, col);
          dot(c, 0, -5, 11, col);
          // Glossy gummy highlight
          oval(c, -5, -7, 3.5, 6, '#ffffff88', -0.3);
          eyes(c, 0, -5, 4, 2.2, 0, 0, t);
          dot(c, 0, -1, 2.2, '#ffffffcc');
          c.restore();
        }

        // Springy jelly trampoline paddle
        c.save();
        c.translate(padX, PAD_Y + padSquash * 6);
        c.scale(1 + padSquash * 0.14, 1 - padSquash * 0.24);
        // Colour zone hints on the trampoline
        box(c, -PAD_W / 2, -11, PAD_W / 3, 22, 10, '#ff6b9d');
        box(c, -PAD_W / 6, -11, PAD_W / 3, 22, 4, '#ffd43b');
        box(c, PAD_W / 6, -11, PAD_W / 3, 22, 10, '#4be3b5');
        box(c, -PAD_W / 2 + 8, -7, PAD_W - 16, 6, 3, '#ffffff88');
        c.restore();

        words(c, combo > 1 ? `GUMMY MATCH ×${combo}` : 'BOUNCE BEARS INTO MATCHING JARS!', W / 2, 26, 13, '#fff0fa');
      },
    };
  },
};

// ---------- 3. Sprinkle Catch (sprinkle-rain)
export const sprinkleRain = {
  id: 'sprinkle-rain', look: .55,
  name: 'Sprinkle Catch',
  colour: '#ff85c0',
  back: '#42205c',
  blurb: 'Catch rainbow sprinkles & dodge spicy chillies',
  tip: 'Grab golden Sugar Stars to trigger Rainbow Rush — every spicy chilli turns into sweet golden stars!',
  how: 'Slide the frosted cupcake left and right with arrow keys or your mouse/finger. Catch rainbow sprinkles to decorate your frosting and earn Cherry-on-Top bonuses, while dodging wiggling spicy red chillies!',
  pad: [['left', 'right'], ['jump']],
  art: svg('<rect width="80" height="80" rx="14" fill="#ffaad4"/><path d="M22 48h36l-5 22H27z" fill="#ff70a6"/><path d="M18 48c0-14 10-22 22-22s22 8 22 22z" fill="#fff5fa"/><circle cx="40" cy="22" r="6" fill="#ff3b5c"/><rect x="28" y="34" width="8" height="3.5" rx="1.5" transform="rotate(-25 32 36)" fill="#52e6b8"/><rect x="44" y="36" width="8" height="3.5" rx="1.5" transform="rotate(20 48 38)" fill="#ffd43b"/><rect x="20" y="14" width="8" height="3.5" rx="1.5" transform="rotate(35 24 16)" fill="#5ec8ff"/><rect x="54" y="14" width="8" height="3.5" rx="1.5" transform="rotate(-30 58 16)" fill="#c594ff"/>'),
  make({ W, H, fx, on, over }) {
    const CUP_Y = H - 78;
    const SPRINKLE_COLS = ['#ff598f', '#ffd43b', '#52e6b8', '#5ec8ff', '#b482ff', '#ff944d'];
    const FROSTINGS = ['#fff5fa', '#ffd4eb', '#d6fff0', '#fff3b8', '#e3d6ff'];

    let cup = { x: W / 2, vx: 0, dash: 0, dashCool: 0, inv: 0, flavour: 0, count: 0, stuck: [] };
    let drops = [], aimX = null, n = 0, combo = 0, lives = 4, rush = 0, spawnT = 0.15;

    function spawnDrop() {
      const roll = Math.random();
      const isChilli = rush <= 0 && roll < Math.min(0.28, 0.16 + n * 0.00008);
      const isStar = rush > 0 || (!isChilli && roll < 0.12);
      drops.push({
        kind: isChilli ? 'chilli' : isStar ? 'star' : 'sprinkle',
        x: rnd(32, W - 32),
        y: -20,
        vy: rnd(155, 235) + Math.min(95, n * 0.04),
        vx: rnd(-18, 18),
        col: pick(SPRINKLE_COLS),
        rot: rnd(0, 6.28),
        vrot: rnd(-4, 4),
      });
    }

    function sugarDash() {
      if (cup.dashCool > 0) return;
      cup.dash = 0.22;
      cup.dashCool = 0.65;
      sfx('whoosh', { vol: 0.45, rate: 1.3 });
    }

    for (let i = 0; i < 4; i++) {
      spawnDrop();
      drops[i].y = rnd(60, 260);
    }
    on.note(hearts(lives));

    return {
      down(x) { aimX = clamp(x, 38, W - 38); sugarDash(); },
      move(x) { aimX = clamp(x, 38, W - 38); },
      hover(x) { aimX = clamp(x, 38, W - 38); },
      up() { aimX = null; },
      press(k) {
        if (k === 'left' || k === 'right') aimX = null;
        if (k === 'jump' || k === 'up' || k === 'go') sugarDash();
      },
      auto() {
        // Dodge closest low chilli first
        const chilli = drops
          .filter((d) => d.kind === 'chilli' && d.y > CUP_Y - 190 && Math.abs(d.x - cup.x) < 62)
          .sort((a, b) => b.y - a.y)[0];
        if (chilli) {
          aimX = clamp(cup.x + (cup.x >= chilli.x ? 95 : -95), 44, W - 44);
          return;
        }
        const sweet = drops
          .filter((d) => d.kind !== 'chilli')
          .sort((a, b) => (b.kind === 'star' ? b.y + 120 : b.y) - (a.kind === 'star' ? a.y + 120 : a.y))[0];
        if (sweet) aimX = sweet.x;
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        if (dt) {
          cup.dash = Math.max(0, cup.dash - dt);
          cup.dashCool = Math.max(0, cup.dashCool - dt);
          cup.inv = Math.max(0, cup.inv - dt);
          rush = Math.max(0, rush - dt);

          const maxSpd = cup.dash > 0 ? 580 : 390;
          let dir = 0;
          if (keys.has('left')) { aimX = null; dir -= 1; }
          if (keys.has('right')) { aimX = null; dir += 1; }
          if (dir !== 0) {
            cup.vx += (dir * maxSpd - cup.vx) * Math.min(1, dt * 13);
          } else if (aimX !== null) {
            const want = clamp((aimX - cup.x) * 10, -maxSpd, maxSpd);
            cup.vx += (want - cup.vx) * Math.min(1, dt * 14);
          } else {
            cup.vx *= Math.pow(0.05, dt);
          }
          cup.x = clamp(cup.x + cup.vx * dt, 38, W - 38);

          spawnT -= dt;
          if (spawnT <= 0) {
            spawnT = rush > 0 ? 0.18 : Math.max(0.24, 0.48 - Math.min(0.2, n * 0.0001));
            spawnDrop();
          }

          for (const d of drops) {
            d.x = clamp(d.x + d.vx * dt, 20, W - 20);
            d.y += d.vy * dt;
            d.rot += d.vrot * dt;

            if (Math.abs(d.x - cup.x) < 42 && Math.abs(d.y - (CUP_Y - 12)) < 28) {
              d.gone = true;
              if (d.kind === 'chilli') {
                if (cup.inv <= 0) {
                  lives--;
                  combo = 0;
                  cup.inv = 1.4;
                  on.note(hearts(lives));
                  sfx('bump', { vol: 0.75 });
                  fx.shake(8);
                  fx.burst(cup.x, CUP_Y - 16, { n: 18, colours: ['#ff3b3b', '#ff944d', '#fff'] });
                  shout(fx, W, cup.x, CUP_Y - 46, 'Too Spicy!', '#ff7070', 14);
                  if (lives <= 0) over(n, 'Time for a tall glass of cold milk!');
                }
              } else {
                combo = Math.min(10, combo + 1);
                const pts = (d.kind === 'star' ? 30 : 10) + Math.floor(combo / 2) * 3;
                n += pts;
                on.score(n, true);
                if (d.kind === 'star' && rush <= 0) {
                  rush = 4.2;
                  for (const other of drops) if (other.kind === 'chilli') other.kind = 'star';
                  sfx('power-up', { vol: 0.7 });
                  shout(fx, W, W / 2, 165, 'RAINBOW RUSH!', '#ffe04a', 16);
                } else {
                  sfx(d.kind === 'star' ? 'star' : 'pop', { vol: 0.55, rate: 0.95 + combo * 0.05 });
                }
                fx.burst(d.x, CUP_Y - 16, { n: 10, colours: [d.col, '#fff', '#ffe04a'], size: 4 });
                // Stick sprinkle onto cupcake frosting!
                cup.count++;
                cup.stuck.push({ ox: rnd(-24, 24), oy: rnd(-26, -6), col: d.col, a: rnd(-0.8, 0.8) });
                if (cup.stuck.length > 18) cup.stuck.shift();
                if (cup.count >= 15) {
                  cup.count = 0;
                  cup.stuck = [];
                  cup.flavour = (cup.flavour + 1) % FROSTINGS.length;
                  n += 100;
                  on.score(n, true);
                  sfx('level-up');
                  fx.burst(cup.x, CUP_Y - 24, { n: 26, colours: SPRINKLE_COLS, shapes: ['star', 'dot'] });
                  shout(fx, W, cup.x, CUP_Y - 52, 'CHERRY ON TOP! +100', '#ff598f', 14);
                }
              }
            }
          }
          drops = drops.filter((d) => !d.gone && d.y < H + 30);
        }

        candyBackdrop(c, W, H, t, rush > 0 ? '#ff7eb6' : '#8fd8ff', rush > 0 ? '#ffe08a' : '#ffd4eb', '#fff5fa');

        // Big rainbow sprinkle cloud at the top
        for (let i = 0; i < 6; i++) {
          dot(c, 42 + i * 80, 12 + Math.sin(t * 2 + i) * 4, 48, '#ffffffcc');
        }

        // Falling sprinkles, sugar stars, and spicy chillies
        for (const d of drops) {
          c.save();
          c.translate(d.x, d.y);
          c.rotate(d.rot);
          if (d.kind === 'sprinkle') {
            box(c, -10, -4, 20, 8, 4, d.col);
            box(c, -6, -2.5, 10, 2.5, 1.5, '#ffffff77');
          } else if (d.kind === 'star') {
            dot(c, 0, 0, 15, '#ffe04a44');
            draw(c, 'star', 0, 0, 12, '#ffd43b');
          } else {
            // Wiggling spicy red chilli pepper
            c.fillStyle = '#e62e3d';
            c.beginPath();
            c.moveTo(-10, -8);
            c.quadraticCurveTo(14, -4, 8, 14);
            c.quadraticCurveTo(-8, 10, -10, -8);
            c.fill();
            line(c, [[-8, -8], [-12, -16]], '#38a852', 3);
            dot(c, -1, -2, 2.5, '#ff944d');
          }
          c.restore();
        }

        // Frosted cupcake catcher
        if (cup.inv <= 0 || Math.sin(t * 26) > 0) {
          c.save();
          c.translate(cup.x, CUP_Y);
          c.rotate(clamp(cup.vx * 0.0005, -0.18, 0.18));
          // Fluted paper wrapper
          c.fillStyle = '#ff6b9d';
          c.beginPath();
          c.moveTo(-30, 0); c.lineTo(30, 0); c.lineTo(22, 34); c.lineTo(-22, 34); c.closePath(); c.fill();
          c.strokeStyle = '#ff9bc0'; c.lineWidth = 2.5;
          for (const x of [-14, 0, 14]) line(c, [[x * 1.1, 2], [x * 0.85, 32]], '#ff9bc0', 2.5);
          // Whipped frosting dome
          const frost = FROSTINGS[cup.flavour];
          oval(c, -16, -6, 18, 14, frost);
          oval(c, 16, -6, 18, 14, frost);
          oval(c, 0, -16, 26, 18, frost);
          oval(c, 0, -28, 14, 10, frost);
          // Caught sprinkles sticking to the frosting!
          for (const st of cup.stuck) {
            c.save(); c.translate(st.ox, st.oy); c.rotate(st.a);
            box(c, -5, -2, 10, 4, 2, st.col);
            c.restore();
          }
          // Cute cupcake eyes & smile on wrapper
          eyes(c, 0, 14, 8, 3.5, clamp(cup.vx * 0.002, -0.5, 0.5), -0.3, t);
          smile(c, 0, 20, 5.5, '#591836', 2);
          c.restore();
        }

        words(c, rush > 0 ? 'RAINBOW RUSH!' : `SPRINKLES ${cup.count}/15 · DODGE CHILLIES!`, W / 2, 26, 13, '#6e2348');
      },
    };
  },
};

// ---------- 4. Cotton Candy Spin (cotton-spin)
export const cottonSpin = {
  id: 'cotton-spin', look: .55,
  name: 'Cotton Candy Spin',
  colour: '#ff9ee8',
  back: '#3b245e',
  blurb: 'Swirl sugar clouds onto your cone & dodge bees',
  tip: 'Swirl around the glowing sugar ring to grow your fluff! Tap Space or click to puff nearby candy bees away!',
  how: 'Move your paper cone around the spinning cotton-candy bowl with your mouse/finger or arrow keys. Collect wispy pastel sugar ribbons and golden sugar crystals to grow giant cones, and dodge buzzing candy bees!',
  pad: [['left', 'right'], ['up', 'down', 'jump']],
  art: svg('<rect width="80" height="80" rx="14" fill="#6b3fa0"/><circle cx="40" cy="30" r="18" fill="#ff9ee8"/><circle cx="29" cy="33" r="12" fill="#ffb8f0"/><circle cx="51" cy="33" r="12" fill="#9be8ff"/><polygon points="33,44 47,44 40,72" fill="#fff5e6"/><circle cx="64" cy="20" r="6" fill="#ffd43b"/><path d="M62 15v10M66 15v10" stroke="#2d241c" stroke-width="2"/>'),
  make({ W, H, fx, on, over }) {
    const CX = W / 2, CY = H / 2 + 20;
    const BOWL_R = 192;
    const FLUFF_COLS = ['#ff9ee8', '#9be8ff', '#d4a8ff', '#ffe08a'];

    let cone = { x: CX + 115, y: CY, vx: 0, vy: 0, fluff: 10, colIdx: 0, inv: 0, puff: 0, puffCool: 0 };
    let wisps = [], bees = [], ptr = null, n = 0, conesMade = 0, lives = 4, wispT = 0.1, beeT = 1.6;

    function spawnWisp() {
      const ang = rnd(0, Math.PI * 2);
      const r = rnd(58, BOWL_R - 24);
      const crystal = Math.random() < 0.18;
      wisps.push({
        ang, r,
        vAng: rnd(0.55, 0.95),
        col: crystal ? '#ffe04a' : pick(FLUFF_COLS),
        crystal,
        size: crystal ? 12 : rnd(10, 15),
      });
    }

    function spawnBee() {
      const ang = rnd(0, Math.PI * 2);
      bees.push({
        x: CX + Math.cos(ang) * (BOWL_R + 40),
        y: CY + Math.sin(ang) * (BOWL_R + 40),
        vx: -Math.cos(ang) * rnd(75, 115) + rnd(-30, 30),
        vy: -Math.sin(ang) * rnd(75, 115) + rnd(-30, 30),
        wing: rnd(0, 6.28),
      });
    }

    function shooPuff() {
      if (cone.puffCool > 0) return;
      cone.puff = 1;
      cone.puffCool = 1.6;
      sfx('whoosh', { vol: 0.55, rate: 1.3 });
      for (const b of bees) {
        const dx = b.x - cone.x, dy = b.y - cone.y;
        const d = Math.hypot(dx, dy) || 1;
        if (d < 130) {
          b.vx = (dx / d) * 240;
          b.vy = (dy / d) * 240;
        }
      }
      fx.burst(cone.x, cone.y, { n: 12, colours: ['#fff', '#ffc8f0', '#aef6ff'], speed: 150, gravity: 0, size: 4 });
    }

    for (let i = 0; i < 10; i++) spawnWisp();
    on.note(hearts(lives));

    return {
      down(x, y) { ptr = [x, y]; shooPuff(); },
      move(x, y) { ptr = [x, y]; },
      hover(x, y) { ptr = [x, y]; },
      up() { ptr = null; },
      press(k) {
        if (k === 'left' || k === 'right' || k === 'up' || k === 'down') ptr = null;
        if (k === 'jump' || k === 'go') shooPuff();
      },
      auto(t) {
        // Dodge closest bee first
        const danger = bees.find((b) => Math.hypot(b.x - cone.x, b.y - cone.y) < 72);
        if (danger) {
          const dx = cone.x - danger.x, dy = cone.y - danger.y;
          const d = Math.hypot(dx, dy) || 1;
          ptr = [CX + clamp((cone.x - CX) + (dx / d) * 75, -165, 165), CY + clamp((cone.y - CY) + (dy / d) * 75, -165, 165)];
          if (d < 52 && cone.puffCool <= 0) shooPuff();
          return;
        }
        // Otherwise orbit smoothly toward nearest sugar wisp
        if (wisps.length) {
          const best = [...wisps].sort((a, b) => {
            const ax = CX + Math.cos(a.ang) * a.r, ay = CY + Math.sin(a.ang) * a.r;
            const bx = CX + Math.cos(b.ang) * b.r, by = CY + Math.sin(b.ang) * b.r;
            return Math.hypot(ax - cone.x, ay - cone.y) - Math.hypot(bx - cone.x, by - cone.y);
          })[0];
          ptr = [CX + Math.cos(best.ang + 0.12) * best.r, CY + Math.sin(best.ang + 0.12) * best.r];
        } else {
          ptr = [CX + Math.cos(t * 2) * 110, CY + Math.sin(t * 2) * 110];
        }
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        if (dt) {
          cone.inv = Math.max(0, cone.inv - dt);
          cone.puff = Math.max(0, cone.puff - dt * 3.5);
          cone.puffCool = Math.max(0, cone.puffCool - dt);

          // Move cone smoothly inside the cotton-candy vat
          let dx = 0, dy = 0;
          if (keys.has('left')) { ptr = null; dx -= 1; }
          if (keys.has('right')) { ptr = null; dx += 1; }
          if (keys.has('up')) { ptr = null; dy -= 1; }
          if (keys.has('down')) { ptr = null; dy += 1; }

          if (dx !== 0 || dy !== 0) {
            const m = Math.hypot(dx, dy) || 1;
            cone.vx += ((dx / m) * 290 - cone.vx) * Math.min(1, dt * 10);
            cone.vy += ((dy / m) * 290 - cone.vy) * Math.min(1, dt * 10);
          } else if (ptr) {
            const px = ptr[0] - cone.x, py = ptr[1] - cone.y;
            const d = Math.hypot(px, py);
            if (d > 5) {
              const spd = Math.min(310, d * 6.5);
              cone.vx += ((px / d) * spd - cone.vx) * Math.min(1, dt * 12);
              cone.vy += ((py / d) * spd - cone.vy) * Math.min(1, dt * 12);
            } else {
              cone.vx *= Math.pow(0.05, dt);
              cone.vy *= Math.pow(0.05, dt);
            }
          } else {
            cone.vx *= Math.pow(0.1, dt);
            cone.vy *= Math.pow(0.1, dt);
          }

          cone.x += cone.vx * dt;
          cone.y += cone.vy * dt;
          // Keep inside spinning sugar vat rim
          const ox = cone.x - CX, oy = cone.y - CY;
          const dist = Math.hypot(ox, oy) || 1;
          if (dist > BOWL_R - 18) {
            cone.x = CX + (ox / dist) * (BOWL_R - 18);
            cone.y = CY + (oy / dist) * (BOWL_R - 18);
          }

          // Swirl sugar wisps around the spinner head
          wispT -= dt;
          if (wispT <= 0 && wisps.length < 13) {
            wispT = 0.42;
            spawnWisp();
          }

          for (const w of wisps) {
            w.ang += w.vAng * dt;
            const wx = CX + Math.cos(w.ang) * w.r;
            const wy = CY + Math.sin(w.ang) * w.r;
            const grabR = Math.min(40, cone.fluff + 14) + w.size;
            if (Math.hypot(cone.x - wx, cone.y - wy) < grabR) {
              w.got = true;
              const grow = w.crystal ? 6.5 : 3.2;
              cone.fluff += grow;
              const pts = w.crystal ? 30 : 10;
              n += pts;
              on.score(n, true);
              sfx(w.crystal ? 'sparkle' : 'pop', { vol: 0.5, rate: 0.95 + (cone.fluff / 45) * 0.35 });
              fx.burst(wx, wy, { n: w.crystal ? 14 : 7, colours: [w.col, '#fff'], gravity: 0, size: 4 });

              // Giant cone completed -> Serve for big bonus & start fresh pastel flavour!
              if (cone.fluff >= 44) {
                conesMade++;
                n += 120;
                on.score(n, true);
                cone.fluff = 10;
                cone.colIdx = (cone.colIdx + 1) % FLUFF_COLS.length;
                sfx('level-up', { rate: 1 + Math.min(conesMade, 6) * 0.05 });
                fx.burst(cone.x, cone.y, { n: 28, colours: FLUFF_COLS, shapes: ['star', 'dot'] });
                shout(fx, W, cone.x, cone.y - 34, `GIANT CONE #${conesMade}! +120`, '#ffe878', 14);
              }
            }
          }
          wisps = wisps.filter((w) => !w.got);

          // Cheeky candy bees
          beeT -= dt;
          const maxBees = Math.min(5, 2 + Math.floor(conesMade / 2));
          if (beeT <= 0 && bees.length < maxBees) {
            beeT = rnd(1.8, 3.0);
            spawnBee();
          }
          for (const b of bees) {
            b.wing += dt * 30;
            b.x += b.vx * dt;
            b.y += b.vy * dt;
            if (cone.inv <= 0 && Math.hypot(b.x - cone.x, b.y - cone.y) < Math.min(34, cone.fluff + 6) + 12) {
              b.gone = true;
              lives--;
              cone.inv = 1.5;
              cone.fluff = Math.max(10, cone.fluff - 8);
              on.note(hearts(lives));
              sfx('bee', { vol: 0.7 });
              fx.shake(7);
              fx.burst(cone.x, cone.y, { n: 16, colours: ['#ffd43b', '#ff9ee8', '#fff'] });
              shout(fx, W, cone.x, cone.y - 28, 'Buzz Nibble!', '#ffd43b', 13);
              if (lives <= 0) over(n, `Spun ${conesMade} giant cotton-candy cloud${conesMade === 1 ? '' : 's'}!`);
            }
          }
          bees = bees.filter((b) => !b.gone && Math.hypot(b.x - CX, b.y - CY) < BOWL_R + 90);
        }

        candyBackdrop(c, W, H, t, '#62369c', '#9855c9', '#d48be8');

        // Spinning silver cotton-candy stainless bowl
        dot(c, CX, CY, BOWL_R + 12, '#ffffff44');
        dot(c, CX, CY, BOWL_R, '#3e2269');
        c.strokeStyle = '#ffffff88'; c.lineWidth = 6;
        c.beginPath(); c.arc(CX, CY, BOWL_R, 0, Math.PI * 2); c.stroke();

        // Swirling sugar rings inside vat
        c.strokeStyle = 'rgba(255, 190, 240, 0.18)'; c.lineWidth = 3;
        for (const r of [72, 118, 162]) {
          c.beginPath(); c.arc(CX, CY, r, t * 1.5, t * 1.5 + Math.PI * 1.4); c.stroke();
        }

        // Center spinning sugar head
        dot(c, CX, CY, 30, '#e8e8f5');
        dot(c, CX, CY, 22, '#ff8ad4');
        c.strokeStyle = '#fff'; c.lineWidth = 3;
        for (let k = 0; k < 4; k++) {
          const a = t * 6 + (k / 4) * Math.PI * 2;
          line(c, [[CX + Math.cos(a) * 6, CY + Math.sin(a) * 6], [CX + Math.cos(a) * 18, CY + Math.sin(a) * 18]], '#fff', 3);
        }

        // Floating pastel sugar wisps & golden crystals
        for (const w of wisps) {
          const wx = CX + Math.cos(w.ang) * w.r;
          const wy = CY + Math.sin(w.ang) * w.r;
          if (w.crystal) {
            dot(c, wx, wy, 15, '#ffe04a44');
            draw(c, 'star', wx, wy, 11, '#ffd43b', t * 3);
          } else {
            dot(c, wx, wy, w.size + 4, w.col + '33');
            draw(c, 'cloud', wx, wy, w.size * 0.72, w.col);
          }
        }

        // Shoo-puff ring
        if (cone.puff > 0) {
          c.strokeStyle = `rgba(255,255,255,${cone.puff.toFixed(2)})`;
          c.lineWidth = 4;
          c.beginPath(); c.arc(cone.x, cone.y, 26 + (1 - cone.puff) * 105, 0, Math.PI * 2); c.stroke();
        }

        // Paper cone & growing cotton-candy puff
        if (cone.inv <= 0 || Math.sin(t * 26) > 0) {
          c.save();
          c.translate(cone.x, cone.y);
          const col = FLUFF_COLS[cone.colIdx];
          // Fluffy billowing cloud puffs
          for (let k = 0; k < 6; k++) {
            const a = (k / 6) * Math.PI * 2 + t * 2.4;
            dot(c, Math.cos(a) * cone.fluff * 0.42, Math.sin(a) * cone.fluff * 0.42, cone.fluff * 0.65, col);
          }
          dot(c, 0, 0, cone.fluff * 0.8, col);
          dot(c, -cone.fluff * 0.2, -cone.fluff * 0.2, cone.fluff * 0.35, '#ffffff66');
          // Paper cone tip in center
          dot(c, 0, 0, 7, '#fff5e6');
          dot(c, 0, 0, 3.5, '#e6d0b3');
          c.restore();
        }

        // Buzzing candy bees
        for (const b of bees) {
          c.save();
          c.translate(b.x, b.y);
          c.scale(b.vx < 0 ? -1 : 1, 1);
          const wf = Math.sin(b.wing) * 4;
          oval(c, -3, -10 + wf * 0.4, 7, 4, '#ffffffcc');
          oval(c, 0, 0, 12, 9, '#ffd43b');
          box(c, -4, -8, 3.5, 16, 1, '#2d241c');
          box(c, 2, -8, 3.5, 16, 1, '#2d241c');
          dot(c, 7, -2, 2, '#1d2350');
          c.restore();
        }

        const pct = Math.min(100, Math.round(((cone.fluff - 10) / 34) * 100));
        words(c, `FLUFF ${pct}% · CONES SERVED: ${conesMade}`, W / 2, 26, 13, '#fff0fa');
      },
    };
  },
};

// ---------- 5. Lollipop Leap (lollipop-leap)
export const lollipopLeap = {
  id: 'lollipop-leap', look: .55,
  name: 'Lollipop Leap',
  colour: '#ff6b8a',
  back: '#3b1e63',
  blurb: 'Hop across rotating candy-cane platforms',
  tip: 'Wait until your rotating candy-cane swings under the next platform, then tap Space or click to leap!',
  how: 'One-button timing jump! Tap anywhere or press Space/Up right when your swaying peppermint lollipop lines up with the rotating candy-cane platform above. Nudge Left/Right mid-air if needed and grab twinkling sugar stars!',
  pad: [['left', 'right'], ['jump']],
  art: svg('<rect width="80" height="80" rx="14" fill="#6d3bb5"/><rect x="16" y="54" width="48" height="10" rx="5" fill="#fff"/><path d="M22 54l8 10M36 54l8 10M50 54l8 10" stroke="#ff5c7c" stroke-width="5"/><circle cx="40" cy="30" r="14" fill="#fff5fa"/><circle cx="35" cy="28" r="2.2" fill="#1d2350"/><circle cx="45" cy="28" r="2.2" fill="#1d2350"/><circle cx="32" cy="32" r="2.5" fill="#ff8ec4"/><circle cx="48" cy="32" r="2.5" fill="#ff8ec4"/><polygon points="62,16 64,21 70,21 65,24 67,30 62,26 57,30 59,24 54,21 60,21" fill="#ffe04a"/>'),
  make({ W, H, fx, on, over }) {
    const STEP_Y = 128;
    const CANDY_COLS = ['#ff5c7c', '#4be3b5', '#5ec8ff', '#ffa63b', '#c58cff'];

    let plats = [], stars = [], cam = 0, topIdx = 0, n = 0, lives = 4, streak = 0, simT = 0;
    let mallow = { x: W / 2, y: 490, vx: 0, vy: 0, ride: null, lastRide: null, squash: 0, cool: 0 };

    function platX(p, time) {
      return p.cx + Math.sin(time * p.speed + p.phase) * p.amp;
    }

    function addPlat(idx) {
      const y = 510 - idx * STEP_Y;
      const w = idx === 0 ? 128 : Math.max(76, 108 - Math.min(28, idx * 1.1));
      const amp = idx === 0 ? 0 : Math.min(140, 72 + idx * 3.5);
      const cx = idx === 0 ? W / 2 : clamp(W / 2 + rnd(-45, 45), amp + 54, W - amp - 54);
      const speed = idx === 0 ? 0 : rnd(1.3, 2.0 + Math.min(0.8, idx * 0.03));
      const p = { idx, y, cx, w, amp, speed, phase: idx * 1.45, col: CANDY_COLS[idx % CANDY_COLS.length], visited: idx === 0 };
      plats.push(p);
      if (idx > 0) {
        stars.push({ x: clamp(cx + rnd(-55, 55), 54, W - 54), y: y + STEP_Y * 0.5, got: false, bob: rnd(0, 6.28) });
      }
      return p;
    }

    function ensurePlats() {
      if (!plats.length) addPlat(0);
      while (plats.at(-1).y > cam - 340) addPlat(plats.at(-1).idx + 1);
      plats = plats.filter((p) => p.y < cam + H + 200);
      stars = stars.filter((s) => !s.got && s.y < cam + H + 120);
    }

    function leap() {
      if (!mallow.ride) return;
      mallow.x = platX(mallow.ride, simT);
      mallow.y = mallow.ride.y - 20;
      mallow.vx = 0;
      mallow.vy = -595;
      mallow.lastRide = mallow.ride;
      mallow.ride = null;
      mallow.cool = 0.16;
      mallow.squash = 1;
      sfx('jump', { vol: 0.65, rate: 1.1 });
      fx.burst(mallow.x, mallow.y - cam + 14, { n: 10, colours: ['#fff', '#ff8ec4', '#ffe066'], speed: 120, size: 4 });
    }

    ensurePlats();
    mallow.ride = plats[0];
    mallow.x = platX(plats[0], 0);
    mallow.y = plats[0].y - 20;
    on.note(hearts(lives));

    return {
      down() { leap(); },
      press(k) { if (k === 'jump' || k === 'up' || k === 'go') leap(); },
      auto() {
        if (mallow.ride) {
          const next = plats.find((p) => p.idx === mallow.ride.idx + 1);
          if (!next) return;
          const curX = platX(mallow.ride, simT);
          // Full parabolic arc to land on next platform takes ~0.92s
          const futX = platX(next, simT + 0.92);
          if (Math.abs(curX - futX) < 30) leap();
        } else {
          const next = plats.find((p) => p.idx === (mallow.lastRide?.idx ?? 0) + 1);
          if (next) {
            const nx = platX(next, simT + 0.12);
            mallow.vx += clamp((nx - mallow.x) * 6, -200, 200) * 0.05;
          }
        }
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        if (dt) {
          simT += dt;
          mallow.cool = Math.max(0, mallow.cool - dt);
          mallow.squash = Math.max(0, mallow.squash - dt * 4);

          if (mallow.ride) {
            mallow.x = platX(mallow.ride, simT);
            mallow.y = mallow.ride.y - 20;
          } else {
            if (keys.has('left')) mallow.vx = clamp(mallow.vx - 420 * dt, -220, 220);
            if (keys.has('right')) mallow.vx = clamp(mallow.vx + 420 * dt, -220, 220);
            const prevY = mallow.y;
            mallow.vy += 980 * dt;
            mallow.x = clamp(mallow.x + mallow.vx * dt, 24, W - 24);
            mallow.y += mallow.vy * dt;

            // Land on candy-cane platform while falling
            if (mallow.vy > 0) {
              for (const p of plats) {
                if (mallow.cool > 0 && p === mallow.lastRide) continue;
                const px = platX(p, simT);
                if (prevY <= p.y - 4 && mallow.y >= p.y - 24 && Math.abs(mallow.x - px) < p.w / 2 + 16) {
                  const bullsEye = Math.abs(mallow.x - px) < 16;
                  mallow.ride = p;
                  mallow.x = px;
                  mallow.y = p.y - 20;
                  mallow.vx = 0;
                  mallow.vy = 0;
                  mallow.squash = 1;
                  if (!p.visited) {
                    p.visited = true;
                    if (p.idx > topIdx) {
                      topIdx = p.idx;
                      streak = bullsEye ? streak + 1 : 0;
                      const pts = bullsEye ? 45 + streak * 10 : 25;
                      n += pts;
                      on.score(n, true);
                      sfx(bullsEye ? 'sparkle' : 'land', { rate: 1 + Math.min(topIdx, 10) * 0.04 });
                      fx.burst(px, p.y - cam, { n: bullsEye ? 20 : 10, colours: [p.col, '#fff', '#ffe04a'], shapes: ['star', 'dot'] });
                      shout(fx, W, px, p.y - cam - 34, bullsEye ? `SWEET! +${pts}` : `+${pts}`, '#ffe878', 13);
                    }
                  } else {
                    sfx('land', { vol: 0.45 });
                  }
                  break;
                }
              }
            }

            // Collect stars
            for (const s of stars) {
              if (!s.got && Math.hypot(mallow.x - s.x, mallow.y - s.y) < 30) {
                s.got = true;
                n += 30;
                on.score(n, true);
                sfx('star', { rate: 1.15 });
                fx.burst(s.x, s.y - cam, { n: 12, colours: ['#ffe04a', '#fff'], shapes: ['star'] });
                shout(fx, W, s.x, s.y - cam - 18, '+30 Star!', '#ffe878', 12);
              }
            }

            // Fell below camera -> marshmallow safety cushion
            if (mallow.y > cam + H + 30) {
              lives--;
              streak = 0;
              on.note(hearts(lives));
              fx.shake(7);
              if (lives <= 0) {
                over(n, `Hopped ${topIdx} candy-cane platform${topIdx === 1 ? '' : 's'} into the clouds!`);
              } else {
                sfx('boing', { vol: 0.7 });
                const safe = mallow.lastRide ?? plats[0];
                mallow.ride = safe;
                mallow.vx = 0; mallow.vy = 0;
                mallow.x = platX(safe, simT);
                mallow.y = safe.y - 20;
                shout(fx, W, W / 2, H - 90, 'Marshmallow Bounce!', '#ffc8e6', 14);
              }
            }
          }

          const targetCam = Math.min(cam, mallow.y - H * 0.62);
          cam += (targetCam - cam) * Math.min(1, dt * 6);
          ensurePlats();
        }

        candyBackdrop(c, W, H, t, '#6938b0', '#b86be6', '#ffb8e0');

        // Rotating candy-cane & peppermint platforms
        for (const p of plats) {
          const px = platX(p, simT);
          const py = p.y - cam;
          if (py < -40 || py > H + 40) continue;
          // Subtle orbit track rail
          if (p.amp > 0) {
            line(c, [[p.cx - p.amp, py], [p.cx + p.amp, py]], '#ffffff28', 3);
          }
          // Candy-cane striped bar
          box(c, px - p.w / 2, py - 9, p.w, 18, 9, '#fff');
          c.save();
          c.beginPath(); c.roundRect(px - p.w / 2, py - 9, p.w, 18, 9); c.clip();
          c.strokeStyle = p.col; c.lineWidth = 8;
          for (let sx = -p.w / 2 - 10; sx < p.w / 2 + 24; sx += 20) {
            line(c, [[px + sx, py - 12], [px + sx + 10, py + 12]], p.col, 8);
          }
          c.restore();
          // Spinning peppermint end-caps
          for (const side of [-1, 1]) {
            const ex = px + side * (p.w / 2 - 2);
            c.save(); c.translate(ex, py); c.rotate(simT * 3 * side);
            dot(c, 0, 0, 10, '#fff');
            for (let k = 0; k < 3; k++) {
              const a = (k / 3) * Math.PI * 2;
              c.fillStyle = p.col;
              c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 9, a, a + 0.9); c.closePath(); c.fill();
            }
            c.restore();
          }
          // Sweet center bullseye dot
          dot(c, px, py, 4, '#ffe04a');
        }

        // Floating stars
        for (const s of stars) {
          if (s.got) continue;
          const sy = s.y - cam + Math.sin(t * 4 + s.bob) * 6;
          if (sy < -30 || sy > H + 30) continue;
          dot(c, s.x, sy, 15, '#ffe04a33');
          draw(c, 'star', s.x, sy, 11, '#ffd43b', t * 2);
        }

        // Cheerful marshmallow jumper
        const my = mallow.y - cam;
        c.save();
        c.translate(mallow.x, my);
        const sx = 1 + mallow.squash * 0.22;
        const sy = 1 - mallow.squash * 0.22;
        c.scale(sx, sy);
        box(c, -15, -16, 30, 32, 11, '#fff5fa');
        box(c, -12, -13, 10, 8, 4, '#ffffff');
        dot(c, -9, 3, 3.5, '#ff9ec4');
        dot(c, 9, 3, 3.5, '#ff9ec4');
        eyes(c, 0, -2, 6, 3, 0, mallow.vy < 0 ? -0.4 : 0.2, t);
        smile(c, 0, 4, 5, '#4a2159', 2);
        c.restore();

        words(c, `HEIGHT ${topIdx} · TAP OR SPACE TO LEAP!`, W / 2, 26, 13, '#fff5fa');
      },
    };
  },
};

// ---------- 6. Macaron Stack (macaron-match)
export const macaronMatch = {
  id: 'macaron-match', look: .55,
  name: 'Macaron Stack',
  colour: '#a8f0c6',
  back: '#5c2b59',
  blurb: 'Stack matching pastel macarons in triples',
  tip: 'Drop matching shells onto the gliding patisserie plates — 3 of a colour in a row ties a ribbon for +100 points!',
  how: 'Move the pastry dropper left and right with arrow keys or your mouse/finger, then press Space/Down or click to drop pastel macaron shells onto the moving patisserie conveyor plates. Match 3 identical colours in a stack to pack them up!',
  pad: [['left', 'right'], ['jump']],
  art: svg('<rect width="80" height="80" rx="14" fill="#7c3e78"/><ellipse cx="40" cy="64" rx="28" ry="6" fill="#fff5fa"/><ellipse cx="40" cy="54" rx="18" ry="7" fill="#ff94c2"/><rect x="24" y="52" width="32" height="4" rx="2" fill="#fff"/><ellipse cx="40" cy="40" rx="18" ry="7" fill="#98f0c8"/><rect x="24" y="38" width="32" height="4" rx="2" fill="#fff"/><ellipse cx="40" cy="26" rx="18" ry="7" fill="#ffe078"/><rect x="24" y="24" width="32" height="4" rx="2" fill="#fff"/>'),
  make({ W, H, fx, on, over }) {
    const BELT_Y = H - 72;
    const DROP_Y = 104;
    const MAC_H = 22;
    const PLATE_SPACING = 112;
    const TRACK_W = PLATE_SPACING * 5;
    const MACS = [
      { col: '#ff85b8', fill: '#ffd6e8', name: 'Rose' },
      { col: '#7ce8b8', fill: '#e0fff2', name: 'Mint' },
      { col: '#ffe066', fill: '#fff8cc', name: 'Lemon' },
      { col: '#c29eff', fill: '#f0e6ff', name: 'Berry' },
    ];

    let clawX = W / 2, aimX = null;
    let held = Math.floor(rnd(0, 4)), nextCol = Math.floor(rnd(0, 4));
    let falling = null, dropCool = 0, n = 0, combo = 0, lives = 4, packed = 0, beltOff = 0;

    // 5 porcelain patisserie plates gliding smoothly along the conveyor
    let plates = Array.from({ length: 5 }, (_, i) => ({
      id: i,
      x: i * PLATE_SPACING,
      stack: [i % 4], // start with 1 colourful macaron on each plate for instant match goals
      flash: 0,
    }));

    function drawMacaron(c, x, y, kind, scale = 1) {
      c.save();
      c.translate(x, y);
      c.scale(scale, scale);
      const isWild = kind === -1;
      const col = isWild ? '#ffd43b' : MACS[kind].col;
      const cream = isWild ? '#fff' : MACS[kind].fill;
      // Bottom shell
      oval(c, 0, 5, 24, 7, col);
      // Whipped cream filling
      box(c, -22, -2, 44, 6, 3, cream);
      // Top dome shell
      oval(c, 0, -5, 24, 8, col);
      oval(c, -6, -8, 10, 3, '#ffffff77');
      if (isWild) draw(c, 'star', 0, -4, 6, '#fff');
      c.restore();
    }

    function dropShell() {
      if (falling || dropCool > 0) return;
      falling = { x: clawX, y: DROP_Y + 18, vy: 120, kind: held };
      held = nextCol;
      nextCol = Math.random() < 0.12 ? -1 : Math.floor(rnd(0, 4));
      dropCool = 0.2;
      sfx('whoosh', { vol: 0.4, rate: 1.3 });
    }

    on.note(hearts(lives));

    return {
      down(x) { aimX = clamp(x, 42, W - 42); clawX = aimX; dropShell(); },
      move(x) { aimX = clamp(x, 42, W - 42); },
      hover(x) { aimX = clamp(x, 42, W - 42); },
      up() { aimX = null; },
      press(k) {
        if (k === 'left' || k === 'right') aimX = null;
        if (k === 'jump' || k === 'down' || k === 'go') dropShell();
      },
      auto() {
        if (falling) return;
        // Pick the best visible plate matching held macaron (prefer 2-in-a-row!)
        const visible = plates.filter((p) => p.x > 64 && p.x < W - 64);
        if (!visible.length) return;
        const scorePlate = (p) => {
          const top = p.stack.at(-1);
          const prev = p.stack.at(-2);
          if (held === -1) return p.stack.length >= 2 && top === prev ? 100 : p.stack.length * 10;
          if (top === held && prev === held) return 100;
          if (top === held) return 60;
          if (p.stack.length === 0) return 30;
          return 10 - p.stack.length * 4;
        };
        const best = [...visible].sort((a, b) => scorePlate(b) - scorePlate(a))[0];
        // Lead conveyor motion slightly (~0.35s fall time)
        const beltSpd = 38 + Math.min(40, packed * 2.5);
        const leadX = clamp(best.x + beltSpd * 0.34, 48, W - 48);
        aimX = leadX;
        if (Math.abs(clawX - leadX) < 12 && dropCool <= 0) dropShell();
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        if (dt) {
          dropCool = Math.max(0, dropCool - dt);
          const beltSpd = 38 + Math.min(42, packed * 2.4);
          beltOff = (beltOff + beltSpd * dt) % 28;

          // Move pastry dropper
          let dir = 0;
          if (keys.has('left')) { aimX = null; dir -= 1; }
          if (keys.has('right')) { aimX = null; dir += 1; }
          if (dir !== 0) clawX += dir * 380 * dt;
          else if (aimX !== null) clawX += clamp((aimX - clawX) * 14 * dt, -420 * dt, 420 * dt);
          clawX = clamp(clawX, 40, W - 40);

          // Glide plates along conveyor & wrap smoothly
          for (const p of plates) {
            p.x += beltSpd * dt;
            if (p.x > W + 56) p.x -= TRACK_W;
            p.flash = Math.max(0, p.flash - dt * 3);
          }

          // Update falling macaron shell
          if (falling) {
            falling.vy += 960 * dt;
            falling.y += falling.vy * dt;

            // Check landing onto any plate
            let landed = false;
            for (const p of plates) {
              const topY = BELT_Y - 12 - p.stack.length * MAC_H;
              if (Math.abs(falling.x - p.x) < 38 && falling.y >= topY - 8 && falling.y <= topY + 26) {
                landed = true;
                p.stack.push(falling.kind);
                sfx('piece-place', { rate: 1 + p.stack.length * 0.06 });

                // Check for 3 matching macarons on top of this plate!
                if (p.stack.length >= 3) {
                  const a = p.stack.at(-1), b = p.stack.at(-2), d = p.stack.at(-3);
                  const nonWild = [a, b, d].filter((v) => v !== -1);
                  const matched = nonWild.length === 0 || nonWild.every((v) => v === nonWild[0]);
                  if (matched) {
                    p.stack.splice(-3, 3);
                    p.flash = 1;
                    packed++;
                    combo = Math.min(8, combo + 1);
                    const pts = 100 + combo * 25;
                    n += pts;
                    on.score(n, true);
                    const col = nonWild.length ? MACS[nonWild[0]].col : '#ffe066';
                    sfx('match', { rate: 1 + combo * 0.06 });
                    fx.burst(p.x, topY, { n: 24, colours: [col, '#fff', '#ffe066'], shapes: ['star', 'dot'] });
                    shout(fx, W, p.x, topY - 26, `TRIPLE STACK! +${pts}`, '#ffe878', 14);
                  } else {
                    combo = 0;
                  }
                }

                // Overflow check (more than 5 high tips the plate!)
                if (p.stack.length > 5) {
                  p.stack = [];
                  lives--;
                  combo = 0;
                  on.note(hearts(lives));
                  sfx('bump', { vol: 0.75 });
                  fx.shake(8);
                  fx.burst(p.x, BELT_Y - 70, { n: 18, colours: ['#ff85b8', '#ffe066', '#fff'] });
                  shout(fx, W, p.x, BELT_Y - 110, 'Tower Tipped!', '#ff96b0', 14);
                  if (lives <= 0) over(n, `Packed ${packed} delicious triple macaron box${packed === 1 ? '' : 'es'}!`);
                }
                falling = null;
                break;
              }
            }

            // Missed all plates and dropped onto conveyor floor
            if (!landed && falling && falling.y > BELT_Y + 6) {
              fx.burst(falling.x, BELT_Y, { n: 8, colours: ['#fff', '#ffc8e6'], size: 4 });
              sfx('squish', { vol: 0.5 });
              combo = 0;
              falling = null;
            }
          }
        }

        candyBackdrop(c, W, H, t, '#6e3470', '#a65ca6', '#f2b8e6');

        // Patisserie striped awning top bar
        for (let i = 0; i < 12; i++) {
          box(c, i * 40, 0, 40, 44, 0, i % 2 ? '#ff85b8' : '#fff5fa');
        }
        box(c, 0, 40, W, 6, 0, '#d95b91');

        // Next macaron preview badge
        box(c, W - 82, 54, 70, 56, 12, '#4a1f4d99');
        words(c, 'NEXT', W - 47, 68, 10, '#ffd6e8');
        drawMacaron(c, W - 47, 90, nextCol, 0.75);

        // Pastry dropper claw & held macaron
        box(c, 20, 62, W - 110, 6, 3, '#fff5fa55');
        line(c, [[clawX, 65], [clawX, DROP_Y - 12]], '#fff5fa', 4);
        box(c, clawX - 18, DROP_Y - 16, 36, 12, 5, '#ffe078');
        if (!falling) {
          drawMacaron(c, clawX, DROP_Y + 8, held, 1);
          // Subtle drop guide line
          c.strokeStyle = 'rgba(255, 245, 250, 0.25)';
          c.lineWidth = 2;
          c.setLineDash([6, 8]);
          line(c, [[clawX, DROP_Y + 24], [clawX, BELT_Y - 16]], 'rgba(255,245,250,0.25)', 2);
          c.setLineDash([]);
        }

        // Gliding patisserie conveyor belt
        box(c, 0, BELT_Y, W, 42, 0, '#4a2852');
        box(c, 0, BELT_Y + 4, W, 34, 0, '#63376e');
        for (let x = -28; x < W + 28; x += 28) {
          box(c, x + beltOff, BELT_Y + 8, 12, 26, 4, '#7d498a');
        }

        // Porcelain plates & stacked macarons
        for (const p of plates) {
          if (p.x < -50 || p.x > W + 50) continue;
          if (p.flash > 0) dot(c, p.x, BELT_Y - 30, 44, `rgba(255,232,120,${(p.flash * 0.6).toFixed(2)})`);
          // Porcelain plate
          oval(c, p.x, BELT_Y - 2, 38, 10, '#fff5fa');
          oval(c, p.x, BELT_Y - 3, 28, 6, '#f2d9ea');
          // Stacked macarons
          p.stack.forEach((colIdx, idx) => {
            drawMacaron(c, p.x, BELT_Y - 16 - idx * MAC_H, colIdx, 1);
          });
          // Danger wobble indicator at 5 high
          if (p.stack.length >= 5) {
            words(c, '!', p.x, BELT_Y - 24 - p.stack.length * MAC_H, 16, '#ff5978');
          }
        }

        // Falling macaron
        if (falling) drawMacaron(c, falling.x, falling.y, falling.kind, 1);

        words(c, combo > 1 ? `PATISSERIE STREAK ×${combo}` : 'MATCH 3 PASTEL MACARONS!', W / 2 - 26, 22, 13, '#5c1f4a');
      },
    };
  },
};

export const ROOM15 = [waffleFlip, gummyBounce, sprinkleRain, cottonSpin, lollipopLeap, macaronMatch];
