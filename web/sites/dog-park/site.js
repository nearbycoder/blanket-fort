import { h, $, ready, stage, button, save, sound, score, toast, rnd, pick, clamp, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { DOGS, drawDog } from './dogs.js';

await ready;

// Persistent Dog Park progress
let stars = await save.get('stars', 0);
let album = await save.get('album', {}); // { [dogId]: hearts }
let ribbons = await save.get('ribbons', 0);

let tool = 'frisbee'; // frisbee | ball | agility | brush | biscuit | pet
let openModal = null; // null | 'album'
let t = 0;
let scale = 1, offX = 0, offY = 0;
const PARK_W = 960;
const PARK_H = 560;

// Active toy physics (frisbee or tennis ball)
let toy = null; // { kind, x, y, z, vx, vy, vz, rot, chaser, returned }
let bubbles = []; // brush soap bubbles
let biscuits = []; // tossed biscuits on grass

// Mini Agility Course state (3 obstacles: Hoop -> Tunnel -> Weave Cones)
const AGILITY = [
  { id: 'hoop', label: '1. Jump Hoop', x: 280, y: 315 },
  { id: 'tunnel', label: '2. Run Tunnel', x: 505, y: 290 },
  { id: 'cones', label: '3. Weave Cones', x: 730, y: 325 },
];
let agilityRunner = null; // { dogState, step: 0..2 }

// Muddy puddle zone
const PUDDLE = { x: 175, y: 445, rx: 72, ry: 30 };

// Active dogs in the park (6 at a time)
let pack = [];

function spawnDog(dogObj, x, y) {
  if (!album[dogObj.id]) {
    album[dogObj.id] = 1;
    save.set('album', album);
  }
  return {
    dog: dogObj,
    x: x ?? rnd(150, PARK_W - 150),
    y: y ?? rnd(245, PARK_H - 95),
    tx: rnd(140, PARK_W - 140),
    ty: rnd(245, PARK_H - 95),
    facing: Math.random() < 0.5 ? 1 : -1,
    state: 'roam', // roam | sit | chase | return | agility
    timer: rnd(2, 5),
    happy: 0,
    muddy: Math.random() < 0.25 ? 0.85 : 0,
    carrying: null,
    runPhase: rnd(0, 10),
    jumpZ: 0,
  };
}

function seedPack() {
  pack = DOGS.slice(0, 6).map((d, i) => spawnDog(d, 175 + i * 122, 315 + (i % 2) * 85));
}
seedPack();

function inviteNewPack() {
  const unmet = DOGS.filter((d) => !album[d.id]);
  const chosen = [];
  for (const u of unmet) {
    if (chosen.length < 3) chosen.push(u);
  }
  while (chosen.length < 6) {
    const cand = pick(DOGS);
    if (!chosen.includes(cand)) chosen.push(cand);
  }
  pack = chosen.map((d, i) => spawnDog(d, 165 + i * 124, 305 + (i % 2) * 90));
  toy = null;
  agilityRunner = null;
  sfx('door');
  setTimeout(() => sfx('dog', { vol: 0.45 }), 180);
  toast('Fresh pawprints! New dogs bounded into the park!');
  renderChrome();
}

function awardGoodDog(dState, amount, msg) {
  stars += amount;
  album[dState.dog.id] = (album[dState.dog.id] ?? 0) + amount;
  dState.happy = 2.6;
  save.set('stars', stars);
  save.set('album', album);
  score('dog-park', stars).catch(() => null);
  fx.burst(dState.x, dState.y - 30, { n: 8 + amount * 3, shapes: ['star', 'heart'], colours: ['#ffd43b', '#ff758f', '#6ce5b1'] });
  fx.words(dState.x, dState.y - 48, msg ?? `+${amount} Good Dog!`, '#d95e26', 18);
  renderChrome();
}

const fx = sparks();
const root = h('div', { class: 'dp-root' });
$('#main').append(root);

const topBar = h('div', { class: 'dp-top' });
const banner = h('div', { class: 'dp-banner' });
const dockBar = h('div', { class: 'dp-dock' });
const modalHost = h('div', { class: 'dp-modal', hidden: true });
root.append(topBar, banner, dockBar, modalHost);

function toPark(sx, sy) {
  return [(sx - offX) / scale, (sy - offY) / scale];
}

const TOOL_TIPS = {
  frisbee: 'Tap anywhere on the grass to fling a spinning frisbee!',
  ball: 'Tap the meadow to bounce a tennis ball for the pack to fetch!',
  agility: 'Tap a dog, then tap 1. Hoop → 2. Tunnel → 3. Weave Cones to win a ribbon!',
  brush: 'Tap or rub muddy dogs to scrub them sparkly clean!',
  biscuit: 'Tap a dog or the grass to hand out crunchy biscuits!',
  pet: 'Tap any dog to say hello and hear a real fun dog fact!',
};

function renderChrome() {
  const metCount = Object.keys(album).length;
  topBar.replaceChildren(
    h('div', { class: 'dp-pills' },
      h('span', { class: 'dp-pill' }, h('b', `★ ${stars}`), 'Wag Stars'),
      h('span', { class: 'dp-pill' }, h('b', `${metCount}/24`), 'Good Dog Album'),
      h('span', { class: 'dp-pill' }, h('b', `${ribbons}`), 'Agility Ribbons'),
    ),
    h('div', { class: 'row', style: 'gap:6px' },
      button('New Dogs', inviteNewPack, { class: 'btn' }),
      button(`Good Dog Album (${metCount}/24)`, () => { openModal = 'album'; sfx('page'); renderModal(); }, { class: 'btn soft' }),
    ),
  );

  banner.textContent = tool === 'agility' && agilityRunner
    ? `${agilityRunner.dogState.dog.name} is up! Tap ${AGILITY[agilityRunner.step].label}!`
    : TOOL_TIPS[tool];

  const tBtn = (id, label) => h('button', {
    type: 'button', class: 'dp-tool', 'aria-pressed': String(tool === id),
    onclick: () => {
      tool = id;
      if (id === 'agility' && !agilityRunner && pack.length) {
        agilityRunner = { dogState: pack[0], step: 0 };
      }
      if (id !== 'agility') agilityRunner = null;
      sfx('tap');
      renderChrome();
    },
  }, label);

  dockBar.replaceChildren(
    h('div', { class: 'dock-tray' },
      tBtn('frisbee', 'Fling Frisbee'),
      tBtn('ball', 'Tennis Ball'),
      tBtn('agility', 'Agility Course'),
      tBtn('brush', 'Brush Mud'),
      tBtn('biscuit', 'Biscuits'),
      tBtn('pet', 'Pet & Facts'),
    ),
  );
}

function dogThumb(dog) {
  const cv = Object.assign(document.createElement('canvas'), { width: 130, height: 104 });
  drawDog(cv.getContext('2d'), dog, 60, 62, { scale: 1.05, happy: Boolean(album[dog.id]) });
  return cv;
}

function renderModal() {
  if (!openModal) { modalHost.hidden = true; return; }
  modalHost.hidden = false;
  const metCount = Object.keys(album).length;

  modalHost.replaceChildren(
    h('div', { class: 'dp-sheet' },
      h('div', { class: 'dp-sheet-head' },
        h('h2', `Good Dog Album (${metCount}/24 Breeds Met)`),
        button('Back to Park', () => { openModal = null; sfx('close'); renderModal(); }, { class: 'btn' }),
      ),
      h('div', { class: 'album-grid' },
        ...DOGS.map((dog) => {
          const pts = album[dog.id] ?? 0;
          const met = pts > 0;
          const hearts = pts >= 10 ? '★★★' : pts >= 5 ? '★★☆' : met ? '★☆☆' : '☆☆☆';
          return h('div', { class: 'dog-card' + (met ? '' : ' unmet') },
            dogThumb(dog),
            h('strong', `${dog.name}`),
            h('small', { style: 'font-weight:700;color:#3d7a36' }, dog.breed),
            h('span', { style: 'color:#f59f00;font-size:.95rem;letter-spacing:2px' }, hearts),
            h('small', met ? dog.bio : 'Tap New Dogs to invite this pup!'),
            met && h('div', { class: 'dog-fact' }, dog.fact),
            button(pack.some((p) => p.dog.id === dog.id) ? 'In Park Now' : 'Call to Park', () => {
              if (!pack.some((p) => p.dog.id === dog.id)) {
                pack.shift();
                pack.push(spawnDog(dog, 480, 360));
                sfx('dog');
                toast(`${dog.name} the ${dog.breed} bounded into the park!`);
              }
              openModal = null; renderModal(); renderChrome();
            }, { class: 'btn soft', style: 'min-height:34px;font-size:.78rem;padding:.25em .7em' }),
          );
        }),
      ),
    ),
  );
}

// ---------------- Park Background & Agility Art ----------------
function drawPark(c) {
  // Sunny blue sky & fluffy clouds
  const sky = c.createLinearGradient(0, 0, 0, 175);
  sky.addColorStop(0, '#78c9ff');
  sky.addColorStop(1, '#d7f3ff');
  c.fillStyle = sky;
  c.fillRect(0, 0, PARK_W, 175);

  // Sun
  c.fillStyle = '#ffe566';
  c.beginPath(); c.arc(845, 68, 34, 0, 7); c.fill();
  c.fillStyle = '#fff5b066';
  c.beginPath(); c.arc(845, 68, 48 + (calm ? 0 : Math.sin(t * 2) * 3), 0, 7); c.fill();

  // Drifting clouds
  c.fillStyle = '#ffffffdd';
  const shift = calm ? 0 : (t * 8) % (PARK_W + 180);
  for (const [cx, cy, r] of [[140, 62, 22], [470, 52, 26], [710, 78, 19]]) {
    const x = ((cx + shift) % (PARK_W + 140)) - 70;
    c.beginPath(); c.arc(x, cy, r, 0, 7); c.arc(x + r * 0.9, cy - 6, r * 0.85, 0, 7); c.arc(x + r * 1.7, cy, r * 0.78, 0, 7); c.fill();
  }

  // Rolling meadow hills
  c.fillStyle = '#73cc65';
  c.beginPath(); c.moveTo(0, 175); c.quadraticCurveTo(260, 128, 520, 165); c.quadraticCurveTo(760, 192, PARK_W, 150); c.lineTo(PARK_W, 240); c.lineTo(0, 240); c.closePath(); c.fill();

  // Main sunlit park lawn
  const grass = c.createLinearGradient(0, 195, 0, PARK_H);
  grass.addColorStop(0, '#85d970');
  grass.addColorStop(1, '#64bd58');
  c.fillStyle = grass;
  c.fillRect(0, 190, PARK_W, PARK_H - 190);

  // Winding sandy park path
  c.strokeStyle = '#ead7a7';
  c.lineWidth = 46;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(-20, 245);
  c.quadraticCurveTo(320, 215, 540, 248);
  c.quadraticCurveTo(750, 275, PARK_W + 20, 232);
  c.stroke();

  // White wooden picket fence along top edge of lawn
  c.fillStyle = '#fff9ec';
  c.strokeStyle = '#d2c3a3';
  c.lineWidth = 1.5;
  c.fillRect(0, 173, PARK_W, 6);
  c.fillRect(0, 190, PARK_W, 6);
  for (let x = 14; x < PARK_W; x += 28) {
    c.beginPath();
    c.moveTo(x, 163); c.lineTo(x + 7, 156); c.lineTo(x + 14, 163);
    c.lineTo(x + 14, 202); c.lineTo(x, 202); c.closePath();
    c.fill(); c.stroke();
  }

  // Park shade trees & cosy wooden bench
  for (const [tx, ty] of [[84, 170], [888, 168]]) {
    c.fillStyle = '#8b5a34'; c.fillRect(tx - 11, ty, 22, 48);
    c.fillStyle = '#3ea14a';
    c.beginPath(); c.arc(tx, ty - 16, 42, 0, 7); c.arc(tx - 26, ty - 4, 28, 0, 7); c.arc(tx + 26, ty - 4, 28, 0, 7); c.fill();
  }
  // Wooden park bench
  c.fillStyle = '#a86939'; c.strokeStyle = '#4a2b16'; c.lineWidth = 2;
  c.fillRect(422, 185, 116, 12); c.strokeRect(422, 185, 116, 12);
  c.fillRect(422, 201, 116, 10); c.strokeRect(422, 201, 116, 10);
  c.fillStyle = '#3f494f';
  c.fillRect(434, 184, 6, 36); c.fillRect(520, 184, 6, 36);

  // Cute fire hydrant on the right
  c.fillStyle = '#e64949'; c.strokeStyle = '#631b1b'; c.lineWidth = 2;
  c.beginPath(); c.roundRect(854, 412, 20, 32, 5); c.fill(); c.stroke();
  c.beginPath(); c.arc(864, 412, 10, Math.PI, 0); c.fill(); c.stroke();
  c.fillRect(848, 419, 32, 6);

  // Muddy Splash Puddle (dogs can get muddy here for brushing!)
  c.fillStyle = '#7e5633';
  c.beginPath(); c.ellipse(PUDDLE.x, PUDDLE.y, PUDDLE.rx, PUDDLE.ry, 0, 0, 7); c.fill();
  c.fillStyle = '#996b42';
  c.beginPath(); c.ellipse(PUDDLE.x - 10, PUDDLE.y - 4, PUDDLE.rx * 0.65, PUDDLE.ry * 0.55, 0, 0, 7); c.fill();
  c.fillStyle = '#fff5e0cc';
  c.font = '700 11px system-ui,sans-serif'; c.textAlign = 'center';
  c.fillText('Mud Puddle', PUDDLE.x, PUDDLE.y + PUDDLE.ry + 14);

  // Tiny daisies scattered on lawn
  for (const [fx, fy] of [[95, 310], [315, 480], [610, 470], [790, 290], [420, 385], [680, 430]]) {
    c.fillStyle = '#ffffff';
    c.beginPath(); c.arc(fx, fy, 4, 0, 7); c.fill();
    c.fillStyle = '#ffd43b';
    c.beginPath(); c.arc(fx, fy, 1.8, 0, 7); c.fill();
  }

  // Mini Agility Course obstacles (always gently visible, highlighted in Agility mode!)
  const activeStep = tool === 'agility' && agilityRunner ? agilityRunner.step : -1;

  // 1. Jump Hoop
  const hPos = AGILITY[0];
  c.save(); c.translate(hPos.x, hPos.y);
  c.fillStyle = '#4a6178'; c.fillRect(-30, 8, 60, 8);
  c.strokeStyle = activeStep === 0 ? '#ffd43b' : '#ff5964';
  c.lineWidth = activeStep === 0 ? 8 : 6;
  c.beginPath(); c.ellipse(0, -18, 22, 26, 0, 0, 7); c.stroke();
  if (tool === 'agility') drawCourseTag(c, '1. Hoop', 0, 28, activeStep === 0);
  c.restore();

  // 2. Striped Agility Tunnel
  const tPos = AGILITY[1];
  c.save(); c.translate(tPos.x, tPos.y);
  c.fillStyle = '#3b9ae1'; c.strokeStyle = '#1f5380'; c.lineWidth = 2.5;
  c.beginPath(); c.roundRect(-42, -26, 84, 38, 18); c.fill(); c.stroke();
  c.fillStyle = '#ffd43b';
  c.fillRect(-20, -25, 14, 36); c.fillRect(8, -25, 14, 36);
  c.fillStyle = '#183754';
  c.beginPath(); c.ellipse(38, -7, 10, 17, 0, 0, 7); c.fill();
  if (tool === 'agility') drawCourseTag(c, '2. Tunnel', 0, 26, activeStep === 1);
  c.restore();

  // 3. Weave Cones
  const wPos = AGILITY[2];
  c.save(); c.translate(wPos.x, wPos.y);
  for (let i = 0; i < 4; i++) {
    const cx = -39 + i * 26;
    const cy = (i % 2) * 10 - 5;
    c.fillStyle = activeStep === 2 ? '#ffd43b' : '#ff7b29';
    c.strokeStyle = '#73320d'; c.lineWidth = 1.8;
    c.beginPath(); c.moveTo(cx - 8, cy + 12); c.lineTo(cx, cy - 12); c.lineTo(cx + 8, cy + 12); c.closePath(); c.fill(); c.stroke();
  }
  if (tool === 'agility') drawCourseTag(c, '3. Weave Cones', 0, 32, activeStep === 2);
  c.restore();
}

function drawCourseTag(c, label, x, y, lit) {
  c.font = '700 12px system-ui,sans-serif'; c.textAlign = 'center';
  const w = c.measureText(label).width + 16;
  c.fillStyle = lit ? '#ff7f3f' : '#fffef5dd';
  c.beginPath(); c.roundRect(x - w / 2, y - 12, w, 20, 10); c.fill();
  c.fillStyle = lit ? '#fff' : '#25331d';
  c.fillText(label, x, y + 2);
}

// ---------------- Physics & Dog AI ----------------
function stepWorld(dt) {
  // Toy physics (frisbee glide / tennis ball bounce)
  if (toy && !toy.carriedBy) {
    toy.x += toy.vx * dt;
    toy.y += toy.vy * dt;
    toy.z += toy.vz * dt;
    toy.rot += dt * 11;
    if (toy.kind === 'frisbee') {
      toy.vz -= 95 * dt; // floaty frisbee arc!
      toy.vx *= 0.992;
      toy.vy *= 0.992;
      if (toy.z <= 0) {
        toy.z = 0; toy.vz = 0; toy.vx *= 0.84; toy.vy *= 0.84;
      }
    } else {
      toy.vz -= 460 * dt; // bouncy tennis ball!
      if (toy.z <= 0) {
        toy.z = 0;
        if (Math.abs(toy.vz) > 45) {
          toy.vz = -toy.vz * 0.62;
          toy.vx *= 0.84; toy.vy *= 0.84;
          sfx('bounce', { vol: 0.35, rate: rnd(0.95, 1.15) });
        } else {
          toy.vz = 0; toy.vx *= 0.88; toy.vy *= 0.88;
        }
      }
    }
    toy.x = clamp(toy.x, 55, PARK_W - 55);
    toy.y = clamp(toy.y, 225, PARK_H - 65);
  }

  // Update dogs
  for (const d of pack) {
    if (d.happy > 0) d.happy = Math.max(0, d.happy - dt);
    if (d.jumpZ > 0) d.jumpZ = Math.max(0, d.jumpZ - 140 * dt);

    // Chasing a thrown toy!
    if (toy && !toy.carriedBy && toy.chaser === d) {
      const dx = toy.x - d.x, dy = toy.y - d.y, dist = Math.hypot(dx, dy);
      d.facing = dx >= 0 ? 1 : -1;
      d.runPhase += dt * 16;
      if (dist > 22) {
        const speed = d.dog.body === 'tall' ? 235 : 185;
        d.x += (dx / dist) * speed * dt;
        d.y += (dy / dist) * (speed * 0.78) * dt;
      } else if (toy.z < 55) {
        // Caught!
        d.jumpZ = Math.min(34, toy.z + 14);
        toy.carriedBy = d;
        d.carrying = toy.kind;
        d.state = 'return';
        sfx('dog', { vol: 0.5, rate: rnd(0.95, 1.2) });
        const favBonus = d.dog.fav === toy.kind ? 3 : 2;
        awardGoodDog(d, favBonus, toy.z > 14 ? 'Mid-Air Catch!' : 'Good Fetch!');
      }
      continue;
    }

    // Returning toy to centre meadow
    if (d.state === 'return') {
      const rx = 480, ry = 435;
      const dx = rx - d.x, dy = ry - d.y, dist = Math.hypot(dx, dy);
      d.facing = dx >= 0 ? 1 : -1;
      d.runPhase += dt * 13;
      if (dist > 26) {
        d.x += (dx / dist) * 145 * dt;
        d.y += (dy / dist) * 115 * dt;
      } else {
        d.carrying = null;
        if (toy && toy.carriedBy === d) toy = null;
        d.state = 'sit';
        d.timer = 2.2;
        sfx('pop', { vol: 0.4 });
      }
      continue;
    }

    // Walking toward a tossed biscuit
    if (biscuits.length && d.state !== 'agility') {
      const b = biscuits[0];
      const dx = b.x - d.x, dy = b.y - d.y, dist = Math.hypot(dx, dy);
      if (dist < 190) {
        d.facing = dx >= 0 ? 1 : -1;
        d.runPhase += dt * 12;
        if (dist > 18) {
          d.x += (dx / dist) * 120 * dt;
          d.y += (dy / dist) * 95 * dt;
        } else {
          biscuits.shift();
          sfx('eat');
          awardGoodDog(d, 2, 'Cronch!');
        }
        continue;
      }
    }

    // Agility dash to obstacle
    if (d.state === 'agility') {
      const dx = d.tx - d.x, dy = d.ty - d.y, dist = Math.hypot(dx, dy);
      d.facing = dx >= 0 ? 1 : -1;
      d.runPhase += dt * 16;
      if (dist > 16) {
        d.x += (dx / dist) * 200 * dt;
        d.y += (dy / dist) * 155 * dt;
      } else {
        d.state = 'sit';
        d.timer = 2;
      }
      continue;
    }

    // Peaceful roaming
    d.timer -= dt;
    if (d.state === 'roam') {
      const dx = d.tx - d.x, dy = d.ty - d.y, dist = Math.hypot(dx, dy);
      if (dist < 14 || d.timer <= 0) {
        d.state = 'sit';
        d.timer = rnd(2.2, 5.0);
      } else {
        d.facing = dx >= 0 ? 1 : -1;
        d.runPhase += dt * 9;
        d.x += (dx / dist) * 58 * dt;
        d.y += (dy / dist) * 42 * dt;
        // Splashing into mud puddle makes dog muddy!
        if (Math.hypot((d.x - PUDDLE.x) / PUDDLE.rx, (d.y - PUDDLE.y) / PUDDLE.ry) < 0.85 && d.muddy < 0.8) {
          d.muddy = 1;
          sfx('splash', { vol: 0.35 });
          fx.words(d.x, d.y - 34, 'Muddy Paws!', '#7e5633', 14);
        }
      }
    } else if (d.timer <= 0) {
      d.state = 'roam';
      d.tx = rnd(110, PARK_W - 110);
      d.ty = rnd(235, PARK_H - 75);
      d.timer = rnd(3, 6);
    }
  }

  // Update soap bubbles
  for (let i = bubbles.length - 1; i >= 0; i--) {
    const b = bubbles[i];
    b.life -= dt;
    b.y -= 36 * dt;
    b.x += Math.sin(t * 5 + i) * 14 * dt;
    if (b.life <= 0) bubbles.splice(i, 1);
  }
}

function drawScene(c, w, hh, dt) {
  t += dt;
  if (!openModal) stepWorld(dt);

  const padTop = 54, padBot = 72;
  const availH = Math.max(200, hh - padTop - padBot);
  scale = Math.min((w - 8) / PARK_W, availH / PARK_H);
  offX = (w - PARK_W * scale) / 2;
  offY = padTop + (availH - PARK_H * scale) / 2;

  c.fillStyle = '#75ca65'; c.fillRect(0, 0, w, hh);

  c.save();
  c.translate(offX, offY);
  c.scale(scale, scale);

  drawPark(c);

  // Tossed crunchy biscuits
  for (const b of biscuits) {
    c.save(); c.translate(b.x, b.y);
    c.fillStyle = '#d9994a'; c.strokeStyle = '#6e431a'; c.lineWidth = 1.6;
    c.beginPath(); c.roundRect(-8, -3, 16, 6, 3); c.fill(); c.stroke();
    c.beginPath(); c.arc(-8, -3, 3, 0, 7); c.arc(-8, 3, 3, 0, 7); c.arc(8, -3, 3, 0, 7); c.arc(8, 3, 3, 0, 7); c.fill();
    c.restore();
  }

  // Draw dogs depth-sorted
  const sorted = [...pack].sort((a, b) => a.y - b.y);
  for (const d of sorted) {
    const isRunner = tool === 'agility' && agilityRunner?.dogState === d;
    if (isRunner) {
      c.strokeStyle = '#ffd43b'; c.lineWidth = 3;
      c.beginPath(); c.ellipse(d.x, d.y + 18, 34, 12, 0, 0, 7); c.stroke();
    }
    drawDog(c, d.dog, d.x, d.y - d.jumpZ, {
      facing: d.facing,
      wag: calm ? 0 : t * (d.happy > 0 ? 14 : 6) + d.x * 0.02,
      run: d.state === 'sit' || calm ? 0 : d.runPhase,
      happy: d.happy > 0,
      muddy: d.muddy,
      carrying: d.carrying,
    });

    // Name pill
    c.font = '700 12px system-ui,sans-serif'; c.textAlign = 'center';
    const label = d.muddy > 0.2 ? `${d.dog.name} (Muddy!)` : d.dog.name;
    const nw = c.measureText(label).width + 14;
    c.fillStyle = d.muddy > 0.2 ? '#fff0d6ee' : '#fffef8dd';
    c.beginPath(); c.roundRect(d.x - nw / 2, d.y + 24, nw, 18, 9); c.fill();
    c.fillStyle = '#25331d'; c.fillText(label, d.x, d.y + 37);
  }

  // Draw flying frisbee or bouncy tennis ball
  if (toy && !toy.carriedBy) {
    c.fillStyle = 'rgba(20, 52, 18, 0.22)';
    c.beginPath(); c.ellipse(toy.x, toy.y + 4, 14, 5, 0, 0, 7); c.fill();
    if (toy.kind === 'frisbee') {
      c.save(); c.translate(toy.x, toy.y - toy.z);
      c.fillStyle = '#ff5978'; c.strokeStyle = '#8f1d35'; c.lineWidth = 2;
      c.beginPath(); c.ellipse(0, 0, 17, 7, 0, 0, 7); c.fill(); c.stroke();
      c.strokeStyle = '#fff5f7'; c.lineWidth = 2;
      c.beginPath(); c.ellipse(0, -1, 10, 3.5, 0, 0, 7); c.stroke();
      c.restore();
    } else {
      c.save(); c.translate(toy.x, toy.y - toy.z); c.rotate(toy.rot);
      c.fillStyle = '#d4ff3b'; c.strokeStyle = '#4f7a12'; c.lineWidth = 2;
      c.beginPath(); c.arc(0, 0, 9, 0, 7); c.fill(); c.stroke();
      c.strokeStyle = '#ffffff'; c.lineWidth = 1.6;
      c.beginPath(); c.arc(-5, 0, 6, -0.8, 0.8); c.stroke();
      c.restore();
    }
  }

  // Grooming bubbles
  for (const b of bubbles) {
    c.fillStyle = 'rgba(215, 246, 255, 0.72)';
    c.strokeStyle = '#ffffff'; c.lineWidth = 1.4;
    c.beginPath(); c.arc(b.x, b.y, b.r, 0, 7); c.fill(); c.stroke();
  }

  fx.draw(c, dt);
  c.restore();
}

const S = stage(root, drawScene);

function dogAt(px, py) {
  for (let i = pack.length - 1; i >= 0; i--) {
    const d = pack[i];
    if (Math.hypot(px - d.x, py - d.y) < 42) return d;
  }
  return null;
}

function throwToy(kind, targetX, targetY) {
  const startX = PARK_W * 0.5, startY = PARK_H - 42;
  const tx = clamp(targetX, 75, PARK_W - 75);
  const ty = clamp(targetY, 225, PARK_H - 70);
  const chaser = pack.reduce((best, d) => {
    const scoreD = (d.dog.fav === kind ? -90 : 0) + Math.hypot(d.x - tx, d.y - ty);
    const scoreB = (best.dog.fav === kind ? -90 : 0) + Math.hypot(best.x - tx, best.y - ty);
    return scoreD < scoreB ? d : best;
  }, pack[0]);
  const dur = kind === 'frisbee' ? 1.15 : 0.9;
  toy = {
    kind,
    x: startX, y: startY, z: 36,
    vx: (tx - startX) / dur,
    vy: (ty - startY) / dur,
    vz: kind === 'frisbee' ? 68 : 220,
    rot: 0,
    chaser,
    carriedBy: null,
  };
  sfx(kind === 'frisbee' ? 'whoosh' : 'boing', { vol: 0.55 });
}

S.canvas.addEventListener('pointerdown', (e) => {
  if (openModal) return;
  const r = S.canvas.getBoundingClientRect();
  const [px, py] = toPark(e.clientX - r.left, e.clientY - r.top);
  const hit = dogAt(px, py);

  if (tool === 'frisbee' || tool === 'ball') {
    throwToy(tool, px, py);
    return;
  }

  if (tool === 'agility') {
    if (hit) {
      agilityRunner = { dogState: hit, step: 0 };
      sfx('dog', { vol: 0.45 });
      toast(`${hit.dog.name} is ready! Tap 1. Jump Hoop!`);
      renderChrome();
      return;
    }
    if (!agilityRunner) agilityRunner = { dogState: pack[0], step: 0 };
    const obs = AGILITY[agilityRunner.step];
    if (Math.hypot(px - obs.x, py - obs.y) < 76) {
      const runner = agilityRunner.dogState;
      runner.state = 'agility';
      runner.tx = obs.x + 28;
      runner.ty = obs.y + 12;
      runner.jumpZ = agilityRunner.step === 0 ? 38 : 16;
      sfx(agilityRunner.step === 0 ? 'jump' : agilityRunner.step === 1 ? 'whoosh' : 'sparkle');
      fx.burst(obs.x, obs.y - 12, { n: 10, shapes: ['star'], colours: ['#ffd43b', '#ff7f3f', '#6ce5b1'] });
      agilityRunner.step++;
      if (agilityRunner.step >= AGILITY.length) {
        ribbons++;
        save.set('ribbons', ribbons);
        sound.win();
        awardGoodDog(runner, runner.dog.fav === 'agility' ? 5 : 4, 'Agility Champion!');
        toast(`${runner.dog.name} cleared the whole Agility Course! Ribbon #${ribbons}!`);
        agilityRunner.step = 0;
      }
      renderChrome();
    } else {
      toast(`Tap ${obs.label} (glowing yellow) to guide ${agilityRunner.dogState.dog.name}!`);
    }
    return;
  }

  if (tool === 'brush') {
    if (!hit) { toast('Tap a dog to brush their coat sparkly clean!'); return; }
    sfx('brush');
    for (let i = 0; i < 7; i++) {
      bubbles.push({ x: hit.x + rnd(-22, 22), y: hit.y + rnd(-16, 8), r: rnd(4, 8), life: rnd(0.5, 1.1) });
    }
    if (hit.muddy > 0) {
      hit.muddy = Math.max(0, hit.muddy - 0.55);
      if (hit.muddy === 0) {
        sfx('sparkle');
        awardGoodDog(hit, 3, 'Sparkly Clean!');
      } else {
        fx.words(hit.x, hit.y - 36, 'Scrub-scrub!', '#3fa9f5', 15);
      }
    } else {
      awardGoodDog(hit, 1, 'So Fluffy!');
    }
    return;
  }

  if (tool === 'biscuit') {
    if (hit) {
      sfx('eat');
      awardGoodDog(hit, 2, 'Yummy Biscuit!');
    } else {
      biscuits.push({ x: clamp(px, 70, PARK_W - 70), y: clamp(py, 230, PARK_H - 70) });
      sfx('pop');
    }
    return;
  }

  if (tool === 'pet') {
    if (hit) {
      sfx('dog', { vol: 0.5, rate: rnd(0.9, 1.2) });
      awardGoodDog(hit, 1, `${hit.dog.name}!`);
      toast(`${hit.dog.name} (${hit.dog.breed}): ${hit.dog.fact}`);
    }
  }
});

renderChrome();
