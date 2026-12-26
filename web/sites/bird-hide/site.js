import { h, $, ready, stage, button, save, sound, modal, sayButton, keep, toast, rnd, pick, calm, clamp } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { FOODS, GROUPS, BIRDS, drawBird } from './birds.js';

await ready;

const fx = sparks();
let spotted = new Set(await save.get('spotted', []));
let stocked = new Set(await save.get('stocked', ['seeds', 'berries']));

let W = 900, H = 600;
let t = 0;
let binos = false;
let pointer = [450, 300];
let flash = 0;
let cardOpen = false;
let visitors = [];
let S = null;

// Anchors for perch spots (normalized 0..1)
const SPOTS = {
  feeder: [[0.22, 0.42], [0.34, 0.45], [0.46, 0.41]],
  branch: [[0.14, 0.28], [0.28, 0.25], [0.72, 0.26], [0.85, 0.3]],
  ground: [[0.2, 0.72], [0.36, 0.74], [0.5, 0.72]],
  pond: [[0.65, 0.69], [0.78, 0.72], [0.87, 0.67]],
  hover: [[0.48, 0.3], [0.6, 0.34]],
};

function spawnBirds(keepExisting = true) {
  const activeFoods = stocked.size ? [...stocked] : ['seeds'];
  const matching = BIRDS.filter((b) => b.foods.some((f) => activeFoods.includes(f)));
  const pool = matching.length ? matching : BIRDS;

  if (!keepExisting) visitors = [];
  const targetCount = 6;
  let tries = 0;
  while (visitors.length < targetCount && tries < 40) {
    tries++;
    // Slightly favour unspotted birds so kids steadily discover all 36!
    const unspotted = pool.filter((b) => !spotted.has(b.id) && !visitors.some((v) => v.bird.id === b.id));
    const bird = unspotted.length && Math.random() < 0.75 ? pick(unspotted) : pick(pool);
    if (visitors.some((v) => v.bird.id === bird.id)) continue;
    const spots = SPOTS[bird.spot] ?? SPOTS.branch;
    const [sx, sy] = pick(spots);
    visitors.push({
      bird,
      xFrac: clamp(sx + rnd(-0.04, 0.04), 0.1, 0.9),
      yFrac: clamp(sy + rnd(-0.03, 0.03), 0.2, 0.76),
      dir: Math.random() < 0.5 ? 1 : -1,
      life: rnd(14, 28),
      callTimer: rnd(2, 8),
      phase: rnd(0, 6.28),
      scale: ['heron', 'swan', 'flamingo'].includes(bird.id) ? 1.25 : ['wren', 'goldcrest', 'hummingbird'].includes(bird.id) ? 0.8 : 1,
    });
  }
}

// ---------- UI
const view = h('div', { class: 'full' });
$('#main').append(view);

const countPill = h('div', { class: 'pill' });
const updateCount = () => {
  countPill.textContent = `Birds spotted: ${spotted.size}/${BIRDS.length}`;
};

const binoBtn = button('Binoculars: Off', () => {
  binos = !binos;
  binoBtn.textContent = `Binoculars: ${binos ? 'On' : 'Off'}`;
  binoBtn.setAttribute('aria-pressed', String(binos));
  sfx('click-switch');
  if (binos) toast('Move over the woodland to zoom in closely — tap any bird to snap a photo!');
}, { class: 'btn soft', 'aria-pressed': 'false' });

const snapCard = h('div', { class: 'snap-card', hidden: true });

function renderBirdPortrait(bird) {
  const cv = h('canvas', { width: 320, height: 240 });
  const c = cv.getContext('2d');
  const bg = bird.spot === 'pond' ? ['#8ad0f0', '#4f9ec8'] : bird.spot === 'branch' ? ['#7ac28a', '#3f7c4c'] : ['#9cd8f2', '#7cb868'];
  const g = c.createLinearGradient(0, 0, 0, 240);
  g.addColorStop(0, bg[0]);
  g.addColorStop(1, bg[1]);
  c.fillStyle = g;
  c.fillRect(0, 0, 320, 240);
  // Perch branch or water
  if (bird.spot === 'pond') {
    c.fillStyle = '#3688b888';
    c.fillRect(0, 156, 320, 84);
  } else if (bird.spot !== 'hover') {
    c.strokeStyle = '#6c4628';
    c.lineWidth = 10;
    c.lineCap = 'round';
    c.beginPath(); c.moveTo(40, 168); c.quadraticCurveTo(160, 158, 280, 172); c.stroke();
  }
  c.save();
  c.translate(160, 126);
  c.scale(2.25, 2.25);
  drawBird(c, bird, 1.2, { dir: 1, active: true });
  c.restore();
  return cv;
}

function snapBird(vis) {
  const b = vis.bird;
  sfx('camera');
  sfx(b.call[0], { rate: b.call[1], vol: 0.7 });
  flash = calm ? 0.22 : 0.75;
  const cv = renderBirdPortrait(b);
  const imgUrl = cv.toDataURL('image/webp', 0.84);
  const isNew = !spotted.has(b.id);
  if (isNew) {
    spotted.add(b.id);
    save.set('spotted', [...spotted]);
    sound.win();
  } else {
    sound.good();
  }
  fx.burst(vis.xFrac * W, vis.yFrac * H, { n: isNew ? 24 : 12 });
  updateCount();

  cardOpen = true;
  snapCard.hidden = false;
  snapCard.replaceChildren(
    h('img', { src: imgUrl, alt: b.name }),
    h('h3', isNew ? `New Bird! ${b.name}` : b.name),
    h('div', { class: 'tags' },
      h('span', { class: 'tag' }, b.group),
      ...b.foods.map((fid) => h('span', { class: 'tag' }, `Loves ${FOODS.find((f) => f.id === fid)?.label}`)),
    ),
    h('p', b.fact),
    h('div', { class: 'row', style: 'justify-content:center' },
      sayButton(() => `${b.name}. ${b.fact}`),
      button('Hear call', () => sfx(b.call[0], { rate: b.call[1], vol: 0.8 }), { class: 'btn soft' }),
      button('Keep photo', async () => {
        await keep('birdsnap', {
          title: b.name,
          thumb: imgUrl,
          data: { id: b.id, name: b.name, group: b.group },
        });
      }),
      button('Back to hide', () => { snapCard.hidden = true; cardOpen = false; sfx('tap'); }, { class: 'btn soft' }),
    ),
  );
}

function openNotebook() {
  sfx('page');
  let filter = 'All';
  const grid = h('div', { class: 'book-grid' });
  const tabBtns = GROUPS.map((grp) => h('button', {
    type: 'button',
    'aria-pressed': String(grp === filter),
    onclick: () => {
      filter = grp;
      tabBtns.forEach((btn, i) => btn.setAttribute('aria-pressed', String(GROUPS[i] === filter)));
      sfx('tap');
      renderGrid();
    },
  }, grp));

  const renderGrid = () => {
    const list = filter === 'All' ? BIRDS : BIRDS.filter((b) => b.group === filter);
    grid.replaceChildren(...list.map((b) => {
      const seen = spotted.has(b.id);
      const cv = renderBirdPortrait(b);
      if (!seen) cv.style.filter = 'brightness(.22)';
      return h('button', {
        type: 'button',
        class: `bird-card ${seen ? 'seen' : ''}`,
        onclick: () => {
          if (!seen) {
            sfx('tap');
            const favs = b.foods.map((f) => FOODS.find((x) => x.id === f)?.label).join(' or ');
            toast(`Try stocking ${favs} to attract this ${b.group.toLowerCase()} bird!`);
            return;
          }
          sfx(b.call[0], { rate: b.call[1], vol: 0.7 });
          modal(b.name,
            h('img', { src: cv.toDataURL('image/webp', 0.85), alt: b.name, style: 'width:100%;border-radius:12px;margin-bottom:10px' }),
            h('p', h('strong', `${b.group} · Loves: ${b.foods.map((f) => FOODS.find((x) => x.id === f)?.label).join(', ')}`)),
            h('p', b.fact),
            h('div', { class: 'row' },
              sayButton(() => `${b.name}. ${b.fact}`),
              button('Hear call', () => sfx(b.call[0], { rate: b.call[1], vol: 0.8 }), { class: 'btn soft' }),
            ),
          );
        },
      }, cv, h('span', seen ? b.name : '???'), h('small', seen ? b.group : b.foods.map((f) => FOODS.find((x) => x.id === f)?.label).slice(0, 2).join(', ')));
    }));
  };
  renderGrid();

  modal(`Spotter’s Notebook (${spotted.size}/${BIRDS.length})`,
    h('p', 'Stock different foods on the feeder tray to welcome garden, woodland, pond and world birds!'),
    h('div', { class: 'book-tabs' }, tabBtns),
    grid,
  );
}

const hud = h('div', { class: 'hud' },
  h('div', { class: 'group' }, countPill, binoBtn),
  h('div', { class: 'group' },
    button('Refresh Flock', () => { sfx('whoosh'); spawnBirds(false); toast('New birds fluttered into the clearing!'); }, { class: 'btn soft' }),
    button('Notebook', openNotebook, { class: 'btn' }),
  ),
);

const foodBtns = FOODS.map((f) => {
  const btn = h('button', {
    type: 'button',
    class: 'food-btn',
    'aria-pressed': String(stocked.has(f.id)),
    onclick: () => {
      if (stocked.has(f.id)) {
        if (stocked.size > 1) stocked.delete(f.id);
      } else {
        stocked.add(f.id);
      }
      save.set('stocked', [...stocked]);
      btn.setAttribute('aria-pressed', String(stocked.has(f.id)));
      sfx('piece-place');
      if (stocked.has(f.id)) {
        toast(`Stocked fresh ${f.label.toLowerCase()}!`);
        spawnBirds(false);
      }
    },
  }, h('i', { class: 'food-dot', style: `background:${f.color}` }), f.label);
  return btn;
});

const foodDock = h('div', { class: 'tray-dock' }, foodBtns);
view.append(hud, snapCard, foodDock);

// ---------- SCENE RENDERING
function drawScene(c, w, hh) {
  // Soft morning woodland sky
  const sg = c.createLinearGradient(0, 0, 0, hh * 0.56);
  sg.addColorStop(0, '#6bb8e8');
  sg.addColorStop(0.65, '#b6e2f8');
  sg.addColorStop(1, '#e8f6dc');
  c.fillStyle = sg;
  c.fillRect(0, 0, w, hh);

  // Soft sunbeams through trees
  c.fillStyle = '#fff9d055';
  c.beginPath(); c.arc(w * 0.82, hh * 0.16, 48, 0, Math.PI * 2); c.fill();

  // Distant woodland hills
  c.fillStyle = '#6da66e';
  c.beginPath();
  c.moveTo(0, hh * 0.62);
  for (let x = 0; x <= w + 24; x += 24) c.lineTo(x, hh * 0.52 - Math.sin(x * 0.006) * 22);
  c.lineTo(w, hh); c.lineTo(0, hh); c.closePath(); c.fill();

  // Meadow ground
  const mg = c.createLinearGradient(0, hh * 0.56, 0, hh);
  mg.addColorStop(0, '#72b058');
  mg.addColorStop(1, '#467a3e');
  c.fillStyle = mg;
  c.fillRect(0, hh * 0.58, w, hh * 0.42);

  // Shimmering pond on right
  const pg = c.createRadialGradient(w * 0.76, hh * 0.72, 20, w * 0.76, hh * 0.72, w * 0.28);
  pg.addColorStop(0, '#8ad8f4');
  pg.addColorStop(1, '#3b8eb8');
  c.fillStyle = pg;
  c.beginPath(); c.ellipse(w * 0.78, hh * 0.73, w * 0.24, hh * 0.13, 0, 0, Math.PI * 2); c.fill();
  // Pond ripples & lily pads
  c.strokeStyle = '#ffffff66'; c.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    c.beginPath();
    c.ellipse(w * (0.68 + i * 0.06), hh * (0.7 + (i % 2) * 0.04), 18 + Math.sin(t + i) * 4, 4, 0, 0, Math.PI * 2);
    c.stroke();
  }
  c.fillStyle = '#3f8c4c';
  for (const [lx, ly] of [[0.64, 0.73], [0.85, 0.74]]) {
    c.beginPath(); c.ellipse(w * lx, hh * ly, 16, 6, 0, 0, Math.PI * 2); c.fill();
  }
  // Cattail reeds around pond edge
  for (let i = 0; i < 6; i++) {
    const rx = w * (0.56 + i * 0.025);
    const sway = calm ? 0 : Math.sin(t * 1.4 + i) * 3;
    c.strokeStyle = '#3d7438'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(rx, hh * 0.76); c.lineTo(rx + sway, hh * 0.62); c.stroke();
    c.fillStyle = '#6e4228';
    c.beginPath(); c.ellipse(rx + sway, hh * 0.64, 3.5, 9, 0, 0, Math.PI * 2); c.fill();
  }

  // Left & Right Woodland tree trunks + overhanging branches
  c.fillStyle = '#5e3c24';
  c.fillRect(w * 0.03, 0, 26, hh * 0.78);
  c.fillRect(w * 0.92, 0, 28, hh * 0.74);
  c.strokeStyle = '#6c462a'; c.lineWidth = 10; c.lineCap = 'round';
  c.beginPath(); c.moveTo(w * 0.05, hh * 0.28); c.quadraticCurveTo(w * 0.22, hh * 0.24, w * 0.36, hh * 0.3); c.stroke();
  c.beginPath(); c.moveTo(w * 0.93, hh * 0.28); c.quadraticCurveTo(w * 0.78, hh * 0.24, w * 0.64, hh * 0.3); c.stroke();

  // Leafy canopy clusters
  c.fillStyle = '#387a42';
  for (const [cx, cy, r] of [[0.08, 0.14, 52], [0.22, 0.12, 46], [0.88, 0.14, 54], [0.74, 0.12, 44]]) {
    c.beginPath(); c.arc(w * cx, hh * cy, r, 0, Math.PI * 2); c.fill();
  }

  // Hanging bird feeders along the branch & garden pole
  const feeders = [
    { x: w * 0.22, y: hh * 0.44, kind: 'seeds', col: '#e6c478' },
    { x: w * 0.34, y: hh * 0.47, kind: 'suet', col: '#f2e0b6' },
    { x: w * 0.46, y: hh * 0.43, kind: 'nectar', col: '#f282a8' },
  ];
  for (const f of feeders) {
    c.strokeStyle = '#4a3220'; c.lineWidth = 2.5;
    c.beginPath(); c.moveTo(f.x, hh * 0.27); c.lineTo(f.x, f.y - 16); c.stroke();
    c.fillStyle = '#8b5832';
    c.beginPath(); c.moveTo(f.x - 18, f.y - 12); c.lineTo(f.x, f.y - 24); c.lineTo(f.x + 18, f.y - 12); c.closePath(); c.fill();
    c.fillStyle = stocked.has(f.kind) ? f.col : '#ffffff66';
    c.fillRect(f.x - 10, f.y - 12, 20, 24);
    c.strokeStyle = '#5a3a22'; c.lineWidth = 2; c.strokeRect(f.x - 10, f.y - 12, 20, 24);
    c.fillStyle = '#7a4a28';
    c.fillRect(f.x - 16, f.y + 12, 32, 5);
  }

  // Ground wooden feeding table with apples, berries & mealworms
  const tx = w * 0.36, ty = hh * 0.77;
  c.fillStyle = '#7c4e2c';
  c.fillRect(tx - 44, ty, 88, 8);
  c.fillRect(tx - 5, ty + 8, 10, 24);
  if (stocked.has('apples')) {
    c.fillStyle = '#82c848'; c.beginPath(); c.arc(tx - 24, ty - 4, 6, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#e04a38'; c.beginPath(); c.arc(tx - 13, ty - 4, 5.5, 0, Math.PI * 2); c.fill();
  }
  if (stocked.has('berries')) {
    c.fillStyle = '#d83a54';
    for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(tx + 2 + i * 5, ty - 3 - (i % 2) * 3, 3.2, 0, Math.PI * 2); c.fill(); }
  }
  if (stocked.has('mealworms')) {
    c.fillStyle = '#d6983e';
    c.beginPath(); c.ellipse(tx + 28, ty - 3, 9, 4, 0, 0, Math.PI * 2); c.fill();
  }

  // Draw visiting birds!
  for (const v of visitors) {
    const bx = v.xFrac * w;
    const by = v.yFrac * hh;
    c.save();
    c.translate(bx, by);
    c.scale(v.scale, v.scale);
    drawBird(c, v.bird, t + v.phase, { dir: v.dir, active: v.bird.spot === 'hover' });
    c.restore();
  }
}

function drawHideFrame(c, w, hh) {
  // Warm wooden birdwatching hide cutout border
  const side = clamp(w * 0.032, 10, 26);
  const topH = clamp(hh * 0.075, 42, 62);
  const botH = clamp(hh * 0.12, 68, 86);
  c.fillStyle = '#5a3a22';
  c.fillRect(0, 0, w, topH);
  c.fillRect(0, 0, side, hh);
  c.fillRect(w - side, 0, side, hh);
  c.fillStyle = '#6c472b';
  c.fillRect(0, hh - botH, w, botH);
  c.fillStyle = '#8b603d';
  c.fillRect(0, hh - botH, w, 7);
  // Subtle wood plank seams
  c.strokeStyle = '#3a2414';
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(0, topH); c.lineTo(w, topH);
  c.moveTo(0, hh - botH); c.lineTo(w, hh - botH);
  c.stroke();
}

function birdAt(x, y) {
  let best = null, bestD = 48;
  for (const v of visitors) {
    const d = Math.hypot(x - v.xFrac * W, y - v.yFrac * H);
    if (d < bestD) { best = v; bestD = d; }
  }
  return best;
}

function draw(c, w, hh, dt) {
  W = w; H = hh;
  t += calm ? dt * 0.3 : dt;

  // Update birds & gentle calls
  for (let i = visitors.length - 1; i >= 0; i--) {
    const v = visitors[i];
    v.life -= dt;
    v.callTimer -= dt;
    if (v.bird.spot === 'hover') {
      v.xFrac = clamp(v.xFrac + Math.sin(t * 0.8 + v.phase) * dt * 0.04, 0.14, 0.86);
    }
    if (v.callTimer <= 0) {
      v.callTimer = rnd(9, 18);
      if (!cardOpen && Math.random() < 0.4) {
        sfx(v.bird.call[0], { rate: v.bird.call[1], vol: 0.25, pan: clamp((v.xFrac - 0.5) * 1.4, -1, 1) });
      }
    }
    if (v.life <= 0) visitors.splice(i, 1);
  }
  if (visitors.length < 5) spawnBirds(true);

  drawScene(c, w, hh);

  // Interactive 2x Binoculars optical overlay!
  if (binos && !cardOpen) {
    const [px, py] = pointer;
    const rad = clamp(Math.min(w, hh) * 0.23, 86, 150);
    const sep = rad * 0.72;
    c.save();
    // Dark vignette outside binocular lenses
    c.fillStyle = '#0e0a08d8';
    c.beginPath();
    c.rect(0, 0, w, hh);
    c.arc(px - sep, py, rad, 0, Math.PI * 2, true);
    c.arc(px + sep, py, rad, 0, Math.PI * 2, true);
    c.fill('evenodd');

    // Clip to twin lenses and draw 2x zoomed scene!
    c.save();
    c.beginPath();
    c.arc(px - sep, py, rad - 3, 0, Math.PI * 2);
    c.arc(px + sep, py, rad - 3, 0, Math.PI * 2);
    c.clip();
    c.translate(px, py);
    c.scale(1.9, 1.9);
    c.translate(-px, -py);
    drawScene(c, w, hh);
    c.restore();

    // Rim highlight + soft crosshair
    c.strokeStyle = '#362b24';
    c.lineWidth = 8;
    c.beginPath(); c.arc(px - sep, py, rad, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.arc(px + sep, py, rad, 0, Math.PI * 2); c.stroke();

    // Live species tag when aiming at a bird
    const focused = birdAt(px, py);
    if (focused) {
      const label = `${focused.bird.name} — tap to snap!`;
      c.font = '700 14px Andika, sans-serif';
      const tw = c.measureText(label).width + 20;
      c.fillStyle = '#24180ee8';
      c.beginPath(); c.roundRect(px - tw / 2, py + rad + 10, tw, 28, 12); c.fill();
      c.fillStyle = '#ffe68a';
      c.textAlign = 'center';
      c.fillText(label, px, py + rad + 29);
    }
    c.restore();
  } else {
    drawHideFrame(c, w, hh);
  }

  fx.draw(c, dt);

  if (flash > 0) {
    c.fillStyle = `rgba(255,255,255,${flash})`;
    c.fillRect(0, 0, w, hh);
    flash -= dt * 3.8;
  }
}

S = stage(view, draw);
spawnBirds(false);
updateCount();

S.canvas.addEventListener('pointermove', (e) => {
  const r = S.canvas.getBoundingClientRect();
  pointer = [e.clientX - r.left, e.clientY - r.top];
});

S.canvas.addEventListener('pointerdown', (e) => {
  if (cardOpen) return;
  const r = S.canvas.getBoundingClientRect();
  const x = e.clientX - r.left, y = e.clientY - r.top;
  pointer = [x, y];
  const hit = birdAt(x, y);
  if (hit) {
    snapBird(hit);
  } else {
    sfx('camera');
    flash = calm ? 0.14 : 0.35;
    toast('Rustling leaves! Tap a perched or swimming bird to snap its photo.');
  }
});
