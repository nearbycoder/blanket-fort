import { h, $, ready, save, keep, open, stage, button, toast, party, rnd, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { BLANKETS, BACKDROPS, FOODS, FOOD_CATS, GAMES, ESSENTIALS } from './items.js';

await ready;
const main = $('#main');

const saved = await save.get('picnic_planner_v1', null);

// Declare all mutable variables before functions
let sceneStage = null;
let sceneTime = 0;
let dragItem = null;
let dragStart = null;
let movedDrag = false;
let antX = 0.08;
let antDir = 1;
let antShooTimer = 0;
let crumbs = [];

const state = {
  tab: 'pack', // 'pack' | 'games' | 'checklist'
  picnicName: saved?.picnicName || 'Our Sunny Family Picnic',
  blanketId: saved?.blanketId || 'strawberry',
  backdropId: saved?.backdropId || 'meadow',
  foodCat: 'all',
  filters: { nf: false, df: false, gf: false },
  packed: saved?.packed?.length ? saved.packed : ['cucumber-sand', 'strawberries', 'watermelon', 'popcorn', 'lemonade', 'water-jug'],
  positions: saved?.positions || {}, // foodId -> { x, y } normalized inside blanket (0..1)
  pickedGames: saved?.pickedGames?.length ? saved.pickedGames : ['cloud-spot', 'nature-bingo', 'parachute'],
  checked: saved?.checked || {},
};

const persist = () => save.set('picnic_planner_v1', {
  picnicName: state.picnicName,
  blanketId: state.blanketId,
  backdropId: state.backdropId,
  packed: state.packed,
  positions: state.positions,
  pickedGames: state.pickedGames,
  checked: state.checked,
});

const getBlanket = () => BLANKETS.find((b) => b.id === state.blanketId) || BLANKETS[0];
const getBackdrop = () => BACKDROPS.find((b) => b.id === state.backdropId) || BACKDROPS[0];

function ensureFoodPos(id, index) {
  if (!state.positions[id]) {
    const cols = 4;
    const col = index % cols;
    const row = Math.floor(index / cols) % 3;
    state.positions[id] = {
      x: 0.22 + col * 0.19 + ((index % 2) * 0.04 - 0.02),
      y: 0.25 + row * 0.28,
    };
  }
  return state.positions[id];
}

function getBlanketRect(w, hgt) {
  const bw = Math.min(w * 0.72, 540);
  const bh = Math.min(hgt * 0.46, 155);
  return { x: (w - bw) / 2, y: hgt * 0.48, w: bw, h: bh };
}

function drawPicnicScene(ctx, w, hgt, dt) {
  sceneTime += dt;
  antShooTimer = Math.max(0, antShooTimer - dt);

  const bd = getBackdrop();
  const bl = getBlanket();

  // Sky / wall gradient
  const sky = ctx.createLinearGradient(0, 0, 0, hgt * 0.6);
  sky.addColorStop(0, bd.sky1);
  sky.addColorStop(1, bd.sky2);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, hgt);

  // Backdrop-specific scenery
  if (bd.id === 'livingroom') {
    // Cozy wallpaper stripes & hanging fairy lights
    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.lineWidth = 14;
    for (let x = 20; x < w; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, hgt * 0.52);
      ctx.stroke();
    }
    // Window with sunshine
    ctx.fillStyle = '#bfe8ff';
    ctx.fillRect(w * 0.73, 24, 92, 74);
    ctx.strokeStyle = '#fffdf8';
    ctx.lineWidth = 6;
    ctx.strokeRect(w * 0.73, 24, 92, 74);
    ctx.beginPath();
    ctx.moveTo(w * 0.73 + 46, 24);
    ctx.lineTo(w * 0.73 + 46, 98);
    ctx.moveTo(w * 0.73, 61);
    ctx.lineTo(w * 0.73 + 92, 61);
    ctx.stroke();
    // Fairy lights garland
    ctx.strokeStyle = '#6c4f3d';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 20);
    ctx.quadraticCurveTo(w * 0.5, 62, w, 18);
    ctx.stroke();
    for (let i = 1; i <= 11; i++) {
      const t = i / 12;
      const lx = t * w;
      const ly = (1 - t) * (1 - t) * 20 + 2 * (1 - t) * t * 62 + t * t * 18;
      ctx.fillStyle = i % 2 ? '#ffe074' : '#ff99c8';
      ctx.beginPath();
      ctx.arc(lx, ly + 4, 5, 0, Math.PI * 2);
      ctx.fill();
    }
    // Carpet floor
    const floor = ctx.createLinearGradient(0, hgt * 0.44, 0, hgt);
    floor.addColorStop(0, bd.ground1);
    floor.addColorStop(1, bd.ground2);
    ctx.fillStyle = floor;
    ctx.fillRect(0, hgt * 0.44, w, hgt * 0.56);
  } else {
    // Sun
    ctx.fillStyle = '#fff08a';
    ctx.beginPath();
    ctx.arc(w * 0.85, hgt * 0.17, 26, 0, Math.PI * 2);
    ctx.fill();

    // Fluffy drifting clouds
    ctx.fillStyle = 'rgba(255,255,255,0.88)';
    for (let i = 0; i < 3; i++) {
      const cx = ((i * 0.36 + (calm ? 0 : sceneTime * 0.014)) % 1.18 - 0.08) * w;
      const cy = hgt * (0.14 + (i % 2) * 0.08);
      ctx.beginPath();
      ctx.arc(cx, cy, 18, 0, Math.PI * 2);
      ctx.arc(cx + 18, cy - 5, 22, 0, Math.PI * 2);
      ctx.arc(cx + 38, cy, 17, 0, Math.PI * 2);
      ctx.fill();
    }

    if (bd.id === 'beach') {
      // Ocean strip with gentle wave crests
      ctx.fillStyle = '#38a3d1';
      ctx.fillRect(0, hgt * 0.32, w, hgt * 0.22);
      ctx.strokeStyle = 'rgba(255,255,255,0.65)';
      ctx.lineWidth = 3;
      for (let i = 0; i < 4; i++) {
        const wy = hgt * (0.37 + i * 0.036);
        const shift = calm ? 0 : Math.sin(sceneTime * 1.8 + i) * 14;
        ctx.beginPath();
        ctx.moveTo(w * 0.1 + shift, wy);
        ctx.quadraticCurveTo(w * 0.3 + shift, wy - 5, w * 0.5 + shift, wy);
        ctx.stroke();
      }
      // Sandy beach
      const sand = ctx.createLinearGradient(0, hgt * 0.46, 0, hgt);
      sand.addColorStop(0, bd.ground1);
      sand.addColorStop(1, bd.ground2);
      ctx.fillStyle = sand;
      ctx.fillRect(0, hgt * 0.46, w, hgt * 0.54);
    } else {
      // Rolling meadow/park hills
      ctx.fillStyle = bd.ground1;
      ctx.beginPath();
      ctx.moveTo(0, hgt);
      for (let x = 0; x <= w; x += 24) {
        ctx.lineTo(x, hgt * 0.42 + Math.sin(x * 0.009) * 14);
      }
      ctx.lineTo(w, hgt);
      ctx.fill();

      const grass = ctx.createLinearGradient(0, hgt * 0.45, 0, hgt);
      grass.addColorStop(0, bd.ground1);
      grass.addColorStop(1, bd.ground2);
      ctx.fillStyle = grass;
      ctx.fillRect(0, hgt * 0.45, w, hgt * 0.55);

      if (bd.id === 'park') {
        // Big shady oak tree on left
        ctx.fillStyle = '#7c4e2b';
        ctx.fillRect(w * 0.07, hgt * 0.2, 26, hgt * 0.34);
        ctx.fillStyle = '#2f7a44';
        ctx.beginPath();
        ctx.arc(w * 0.09, hgt * 0.18, 48, 0, Math.PI * 2);
        ctx.arc(w * 0.15, hgt * 0.22, 36, 0, Math.PI * 2);
        ctx.arc(w * 0.03, hgt * 0.22, 34, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Meadow daisies
        const daisyPts = [[0.08, 0.62], [0.14, 0.78], [0.87, 0.64], [0.92, 0.8], [0.22, 0.92], [0.78, 0.91]];
        for (const [dx, dy] of daisyPts) {
          ctx.fillStyle = '#fff';
          ctx.beginPath();
          ctx.arc(dx * w, dy * hgt, 5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ffd24c';
          ctx.beginPath();
          ctx.arc(dx * w, dy * hgt, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
  }

  // Checkered picnic blanket
  const br = getBlanketRect(w, hgt);
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.14)';
  ctx.beginPath();
  ctx.roundRect(br.x + 5, br.y + 8, br.w, br.h, 16);
  ctx.fill();

  ctx.beginPath();
  ctx.roundRect(br.x, br.y, br.w, br.h, 14);
  ctx.clip();
  ctx.fillStyle = bl.c1;
  ctx.fillRect(br.x, br.y, br.w, br.h);

  const cell = 24;
  for (let y = 0; y < br.h + cell; y += cell) {
    for (let x = 0; x < br.w + cell; x += cell) {
      const ix = Math.floor(x / cell);
      const iy = Math.floor(y / cell);
      if ((ix + iy) % 2 === 0) {
        ctx.fillStyle = bl.c2;
        ctx.globalAlpha = 0.62;
        ctx.fillRect(br.x + x, br.y + y, cell, cell);
      } else if (ix % 2 === 0) {
        ctx.fillStyle = bl.c2;
        ctx.globalAlpha = 0.22;
        ctx.fillRect(br.x + x, br.y + y, cell, cell);
      }
    }
  }
  ctx.restore();

  // Blanket trim border
  ctx.strokeStyle = bl.trim;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(br.x, br.y, br.w, br.h, 14);
  ctx.stroke();

  // Woven picnic basket sitting at corner of blanket
  const bkx = br.x + br.w - 34;
  const bky = br.y + 12;
  ctx.save();
  ctx.strokeStyle = '#7a4618';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(bkx, bky - 6, 17, Math.PI, 0);
  ctx.stroke();
  ctx.fillStyle = '#d99b43';
  ctx.strokeStyle = '#7a4618';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(bkx - 24, bky - 8, 48, 30, 7);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = '#9e6224';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(bkx - 22, bky + 2);
  ctx.lineTo(bkx + 22, bky + 2);
  ctx.moveTo(bkx - 22, bky + 11);
  ctx.lineTo(bkx + 22, bky + 11);
  ctx.stroke();
  ctx.restore();

  // Packed foods on the blanket!
  state.packed.forEach((id, idx) => {
    const f = FOODS.find((x) => x.id === id);
    if (!f) return;
    const pos = ensureFoodPos(id, idx);
    const fx = br.x + 26 + pos.x * (br.w - 76);
    const fy = br.y + 24 + pos.y * (br.h - 46);
    const isDragged = dragItem === id;

    // Cute paper plate
    ctx.fillStyle = '#ffffffeb';
    ctx.beginPath();
    ctx.ellipse(fx, fy + 6, 19, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#e6d0b3';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Food emoji
    ctx.font = isDragged ? '34px sans-serif' : '28px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(f.emoji, fx, fy - (isDragged ? 6 : 1));
  });

  // Cheeky friendly picnic ant patrolling bottom edge (tap to shoo & giggle!)
  if (!calm) {
    antX += antDir * dt * (antShooTimer > 0 ? 0.25 : 0.035);
    if (antX > 0.92) antDir = -1;
    if (antX < 0.08) antDir = 1;
  }
  const ax = antX * w;
  const ay = hgt - 20;
  ctx.font = '20px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('🐜', ax, ay);

  // Floating Yum! sparkles & crumbs
  crumbs = crumbs.filter((p) => {
    p.life -= dt;
    p.y += p.vy * dt;
    p.x += p.vx * dt;
    if (p.life <= 0) return false;
    ctx.save();
    ctx.globalAlpha = Math.min(1, p.life * 2);
    if (p.word) {
      ctx.fillStyle = '#b8382c';
      ctx.font = '700 15px Andika, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(p.word, p.x, p.y);
    } else {
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    return true;
  });
}

function attachSceneInteractions(canvas) {
  const getXY = (e) => {
    const r = canvas.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top, r.width, r.height];
  };

  canvas.addEventListener('pointerdown', (e) => {
    const [x, y, w, hgt] = getXY(e);
    // Check cheeky ant first
    if (Math.hypot(x - antX * w, y - (hgt - 20)) < 26) {
      antDir *= -1;
      antShooTimer = 1.2;
      sfx('giggle');
      crumbs.push({ x, y: y - 10, vx: 0, vy: -45, life: 0.9, word: 'Heehee!' });
      return;
    }

    const br = getBlanketRect(w, hgt);
    for (let i = state.packed.length - 1; i >= 0; i--) {
      const id = state.packed[i];
      const pos = ensureFoodPos(id, i);
      const fx = br.x + 26 + pos.x * (br.w - 76);
      const fy = br.y + 24 + pos.y * (br.h - 46);
      if (Math.hypot(x - fx, y - fy) < 26) {
        dragItem = id;
        dragStart = [x, y];
        movedDrag = false;
        canvas.setPointerCapture(e.pointerId);
        e.preventDefault();
        return;
      }
    }
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!dragItem) return;
    const [x, y, w, hgt] = getXY(e);
    if (dragStart && Math.hypot(x - dragStart[0], y - dragStart[1]) > 7) {
      movedDrag = true;
    }
    const br = getBlanketRect(w, hgt);
    const nx = Math.max(0, Math.min(1, (x - (br.x + 26)) / Math.max(1, br.w - 76)));
    const ny = Math.max(0, Math.min(1, (y - (br.y + 24)) / Math.max(1, br.h - 46)));
    state.positions[dragItem] = { x: nx, y: ny };
  });

  const finish = (e) => {
    if (!dragItem) return;
    const id = dragItem;
    dragItem = null;
    if (!movedDrag) {
      const [x, y] = getXY(e);
      const food = FOODS.find((f) => f.id === id);
      sfx('eat');
      crumbs.push({ x, y: y - 16, vx: 0, vy: -50, life: 0.95, word: 'Yum!' });
      for (let i = 0; i < 7; i++) {
        crumbs.push({ x, y, vx: rnd(-65, 65), vy: rnd(-70, -15), r: rnd(2.5, 4.5), color: '#f3ae22', life: 0.7 });
      }
      if (food) toast(`Munch! ${food.emoji} ${food.name} tastes delicious!`);
    } else {
      sfx('pop');
      persist();
    }
  };
  canvas.addEventListener('pointerup', finish);
  canvas.addEventListener('pointercancel', finish);
}

function toggleFood(id) {
  const idx = state.packed.indexOf(id);
  if (idx >= 0) {
    state.packed.splice(idx, 1);
    sfx('undo');
  } else {
    if (state.packed.length >= 16) {
      toast('Your woven basket is brimming! (16 items max)');
      sfx('pop');
      return;
    }
    state.packed.push(id);
    ensureFoodPos(id, state.packed.length - 1);
    sfx('pop');
  }
  persist();
  render();
}

function toggleGame(id) {
  const idx = state.pickedGames.indexOf(id);
  if (idx >= 0) {
    state.pickedGames.splice(idx, 1);
    sfx('undo');
  } else {
    if (state.pickedGames.length >= 3) {
      toast('Pick your top 3 picnic games! Tap one to swap it out.');
      sfx('pop');
      return;
    }
    state.pickedGames.push(id);
    sfx('good');
  }
  persist();
  render();
}

function makePicnicThumb() {
  const cv = document.createElement('canvas');
  cv.width = 640;
  cv.height = 400;
  const c = cv.getContext('2d');
  drawPicnicScene(c, 640, 320, 0);
  c.fillStyle = '#fff9ee';
  c.fillRect(0, 320, 640, 80);
  c.fillStyle = '#b8382c';
  c.font = '400 24px "Bagel Fat One", Andika, sans-serif';
  c.textAlign = 'center';
  c.fillText(state.picnicName.slice(0, 34), 320, 354);
  c.fillStyle = '#2e4a35';
  c.font = '700 15px Andika, sans-serif';
  c.fillText(`${getBackdrop().icon} ${getBackdrop().name} • 🧺 ${state.packed.length} Foods • 🎲 ${state.pickedGames.length} Games`, 320, 382);
  return cv.toDataURL('image/png');
}

async function savePicnic() {
  const thumb = makePicnicThumb();
  const res = await keep('picnicbox', {
    title: state.picnicName || 'Our Family Picnic Basket',
    thumb,
    data: {
      picnicName: state.picnicName,
      blanketId: state.blanketId,
      backdropId: state.backdropId,
      packed: state.packed,
      positions: state.positions,
      pickedGames: state.pickedGames,
    },
  });
  if (res) {
    state.picnicName = res.title;
    persist();
    render();
  }
}

async function openSavedPicnic() {
  const item = await open('picnicbox');
  if (!item?.data) return;
  const d = item.data;
  state.picnicName = item.title || d.picnicName || 'Saved Picnic';
  if (d.blanketId) state.blanketId = d.blanketId;
  if (d.backdropId) state.backdropId = d.backdropId;
  if (Array.isArray(d.packed)) state.packed = d.packed;
  if (d.positions) state.positions = d.positions;
  if (Array.isArray(d.pickedGames)) state.pickedGames = d.pickedGames;
  persist();
  sfx('magic');
  render();
}

function renderPackTab() {
  const visibleFoods = FOODS.filter((f) => {
    if (state.foodCat !== 'all' && f.cat !== state.foodCat) return false;
    if (state.filters.nf && !f.nf) return false;
    if (state.filters.df && !f.df) return false;
    if (state.filters.gf && !f.gf) return false;
    return true;
  });

  return h('div', { style: 'display:grid;gap:14px' },
    h('div', { class: 'card' },
      h('h2', '1. Pick Your Blanket & Backdrop'),
      h('div', { class: 'pill-row' },
        BLANKETS.map((b) => h('button', {
          type: 'button',
          class: 'opt-btn',
          'aria-pressed': String(state.blanketId === b.id),
          onclick: () => { state.blanketId = b.id; persist(); sfx('pop'); render(); },
        },
        h('span', { style: `width:16px;height:16px;border-radius:4px;background:${b.c2};border:2px solid ${b.trim}` }),
        b.name,
        )),
      ),
      h('div', { class: 'pill-row' },
        BACKDROPS.map((b) => h('button', {
          type: 'button',
          class: 'opt-btn',
          'aria-pressed': String(state.backdropId === b.id),
          onclick: () => { state.backdropId = b.id; persist(); sfx('sparkle'); render(); },
        }, `${b.icon} ${b.name}`)),
      ),
    ),
    h('div', { class: 'card' },
      h('div', { class: 'row', style: 'justify-content:space-between' },
        h('h2', `2. Pack the Woven Basket (${state.packed.length}/16 packed)`),
        button('Clear Basket', () => { state.packed = []; persist(); sfx('undo'); render(); }, {
          class: 'btn soft',
          style: 'min-height:38px;font-size:.88rem',
        }),
      ),
      h('div', { class: 'pill-row' },
        FOOD_CATS.map((c) => h('button', {
          type: 'button',
          class: 'opt-btn',
          style: 'min-height:38px;font-size:.86rem',
          'aria-pressed': String(state.foodCat === c.id),
          onclick: () => { state.foodCat = c.id; sfx('pop'); render(); },
        }, `${c.icon} ${c.name}`)),
      ),
      h('div', { class: 'pill-row' },
        h('strong', { style: 'font-size:.86rem;align-self:center;color:#1b593c' }, 'Allergy-Safe Filters:'),
        [['nf', '🥜 Nut-Free'], ['df', '🥛 Dairy-Free'], ['gf', '🌾 Gluten-Free']].map(([k, label]) => h('button', {
          type: 'button',
          class: 'filter-chip',
          'aria-pressed': String(state.filters[k]),
          onclick: () => { state.filters[k] = !state.filters[k]; sfx('pop'); render(); },
        }, label)),
      ),
      h('div', { class: 'food-grid' },
        visibleFoods.map((f) => {
          const isPacked = state.packed.includes(f.id);
          return h('button', {
            type: 'button',
            class: `food-card ${isPacked ? 'packed' : ''}`,
            onclick: () => toggleFood(f.id),
          },
          h('div', { class: 'food-head' },
            h('span', { class: 'food-em' }, f.emoji),
            h('span', { style: 'font-weight:700;font-size:.82rem;color:#b8382c' }, isPacked ? '✓ Packed' : '+ Pack'),
          ),
          h('div', { class: 'food-name' }, f.name),
          h('div', { class: 'tag-row' },
            f.nf ? h('span', { class: 'atag' }, 'Nut-Free') : h('span', { class: 'atag warn' }, 'Contains Nuts'),
            f.df ? h('span', { class: 'atag' }, 'Dairy-Free') : h('span', { class: 'atag warn' }, 'Dairy'),
            f.gf && h('span', { class: 'atag' }, 'GF'),
          ),
          );
        }),
      ),
    ),
  );
}

function renderGamesTab() {
  return h('div', { class: 'card' },
    h('div', { class: 'row', style: 'justify-content:space-between' },
      h('h2', `3. Pick 3 Outdoor Picnic Games (${state.pickedGames.length}/3 chosen)`),
      h('span', { style: 'font-weight:700;color:#238b5d' }, 'Your 3 games will appear on the printable checklist!'),
    ),
    h('div', { class: 'game-grid' },
      GAMES.map((g) => {
        const picked = state.pickedGames.includes(g.id);
        return h('button', {
          type: 'button',
          class: `game-card ${picked ? 'picked' : ''}`,
          onclick: () => toggleGame(g.id),
        },
        h('div', { class: 'row', style: 'justify-content:space-between' },
          h('strong', { style: 'font-size:1.02rem;color:#233e2b' }, `${g.icon} ${g.name}`),
          h('span', { style: 'font-weight:700;font-size:.82rem;color:#238b5d' }, picked ? '✓ Picked' : '+ Pick'),
        ),
        h('p', { style: 'margin:0;font-size:.88rem;line-height:1.34;color:#2d263f' }, g.how),
        h('small', { style: 'font-weight:700;color:#7a5a26' }, `Bring: ${g.supplies}`),
        );
      }),
    ),
  );
}

function renderChecklistTab() {
  const bl = getBlanket();
  const bd = getBackdrop();
  const packedFoods = state.packed.map((id) => FOODS.find((f) => f.id === id)).filter(Boolean);
  const chosenGames = state.pickedGames.map((id) => GAMES.find((g) => g.id === id)).filter(Boolean);

  const checkRow = (key, label) => {
    const done = !!state.checked[key];
    return h('label', { class: `cl-item ${done ? 'checked' : ''}` },
      h('input', {
        type: 'checkbox',
        checked: done,
        onchange: () => {
          state.checked[key] = !done;
          persist();
          sfx(state.checked[key] ? 'good' : 'undo');
          render();
        },
      }),
      h('span', label),
    );
  };

  const activeAllergyNotes = [
    state.filters.nf && 'Nut-Free',
    state.filters.df && 'Dairy-Free',
    state.filters.gf && 'Gluten-Free',
  ].filter(Boolean);

  return h('div', { class: 'checklist-sheet' },
    h('div', { class: 'row', style: 'justify-content:space-between' },
      h('div', { style: 'display:grid;gap:4px' },
        h('input', {
          value: state.picnicName,
          maxlength: 44,
          style: 'font-family:var(--puffy);font-size:clamp(1.3rem,3vw,1.85rem);max-width:460px;background:#fff',
          'aria-label': 'Picnic title',
          oninput: (e) => { state.picnicName = e.target.value; persist(); },
        }),
        h('div', { style: 'font-weight:700;color:#5a4326' }, `${bd.icon} Spot: ${bd.name}  •  Blanket: ${bl.name}${activeAllergyNotes.length ? `  •  Allergy Note: ${activeAllergyNotes.join(', ')}` : ''}`),
      ),
      h('div', { class: 'row no-print' },
        button('🖨️ Print Checklist', () => { sfx('camera'); window.print(); }, { style: 'background:#238b5d;color:#fff' }),
        button('🎒 Save Picnic', savePicnic),
      ),
    ),
    h('div', { class: 'cl-cols' },
      h('div', { class: 'cl-box' },
        h('h3', `🧺 Packed Foods & Drinks (${packedFoods.length})`),
        packedFoods.length
          ? packedFoods.map((f) => checkRow(`food-${f.id}`, `${f.emoji} ${f.name} (${[f.nf ? 'NF' : 'Nuts', f.df ? 'DF' : 'Dairy', f.gf ? 'GF' : ''].filter(Boolean).join('/')})`))
          : h('p', { style: 'margin:0' }, 'No foods packed yet! Visit Blanket & Basket to pick yummy treats.'),
      ),
      h('div', { class: 'cl-box' },
        h('h3', '🎒 Picnic Essentials'),
        ESSENTIALS.map((item, i) => checkRow(`ess-${i}`, item)),
      ),
      h('div', { class: 'cl-box' },
        h('h3', `🎲 Picnic Games (${chosenGames.length})`),
        chosenGames.length
          ? chosenGames.map((g) => h('div', { style: 'display:grid;gap:2px;padding-bottom:6px;border-bottom:1px dashed #e2c28b' },
            checkRow(`game-${g.id}`, `${g.icon} ${g.name}`),
            h('small', { style: 'padding-left:34px;color:#5e4a2b' }, `${g.how} (Bring: ${g.supplies})`),
          ))
          : h('p', { style: 'margin:0' }, 'Pick up to 3 outdoor games in the Picnic Games tab!'),
      ),
    ),
  );
}

function render() {
  if (sceneStage) {
    sceneStage.running = false;
    sceneStage = null;
  }

  const topBar = h('div', { class: 'pp-top' },
    h('h1', 'Blanket Picnic Planner'),
    h('div', { class: 'row' },
      button('🎒 Save Basket', savePicnic, { class: 'btn soft' }),
      button('📂 Saved Picnics', openSavedPicnic, { class: 'btn soft' }),
    ),
  );

  const tabs = h('div', { class: 'pp-tabs' },
    button(`🧺 Blanket & Basket (${state.packed.length})`, () => { state.tab = 'pack'; sfx('pop'); render(); }, {
      class: 'btn soft',
      'aria-pressed': String(state.tab === 'pack'),
    }),
    button(`🎲 Picnic Games (${state.pickedGames.length}/3)`, () => { state.tab = 'games'; sfx('pop'); render(); }, {
      class: 'btn soft',
      'aria-pressed': String(state.tab === 'games'),
    }),
    button('📋 Printable Checklist', () => { state.tab = 'checklist'; sfx('pop'); render(); }, {
      class: 'btn soft',
      'aria-pressed': String(state.tab === 'checklist'),
    }),
  );

  const stageHost = h('div', { class: 'scene-stage' });
  const sceneCard = state.tab !== 'checklist' ? h('div', { class: 'scene-shell no-print' },
    stageHost,
    h('div', { class: 'scene-bar' },
      h('span', { style: 'font-weight:700;font-size:.92rem;color:#5e3516' }, '✨ Drag foods around your blanket, tap any snack for a nibble, or tickle the little ant!'),
      button('🔔 Ring Picnic Bell!', () => {
        sfx('bell-bike');
        sfx('applause', { vol: 0.7 });
        if (!calm) party(innerWidth / 2, innerHeight * 0.3, 60);
        toast(`Picnic time at ${getBackdrop().name}! Everybody gather on the blanket!`);
      }, { style: 'min-height:40px;padding:.3em .95em;font-size:.92rem' }),
    ),
  ) : null;

  let tabBody;
  if (state.tab === 'pack') tabBody = renderPackTab();
  else if (state.tab === 'games') tabBody = renderGamesTab();
  else tabBody = renderChecklistTab();

  main.replaceChildren(h('div', { class: 'pp-wrap' }, topBar, tabs, sceneCard, tabBody));

  if (sceneCard) {
    sceneStage = stage(stageHost, drawPicnicScene);
    attachSceneInteractions(sceneStage.canvas);
  }
}

render();
