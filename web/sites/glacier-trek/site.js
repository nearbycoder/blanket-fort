import { h, $, ready, stage, button, save, sound, modal, sayButton, keep, api, toast, rnd, calm, clamp, keys, pad } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { ZONES, CREATURES, ICE_CORES, drawCreature } from './wildlife.js';

await ready;

const fx = sparks();
let snapped = new Set(await save.get('snapped', []));
let coresRead = new Set(await save.get('cores', []));
let zoneIdx = 0;
let camMode = true;
let cardOpen = false;
let W = 900, H = 600, t = 0, flash = 0;
let pointer = [450, 300];
let hiker = { x: 200, y: 390, dir: 1 };
let actors = [];
let iceChunks = [];
let snowflakes = Array.from({ length: 65 }, () => ({ x: Math.random(), y: Math.random(), r: rnd(1.5, 4), vx: rnd(-18, -4), vy: rnd(22, 54) }));

function spawnZone(idx) {
  zoneIdx = idx;
  const z = ZONES[zoneIdx];
  const pool = CREATURES.filter((c) => c.zone === z.id);
  actors = pool.map((cr, i) => ({
    cr,
    xFrac: 0.16 + i * 0.22 + rnd(-0.04, 0.04),
    yFrac: rnd(cr.yRange[0], cr.yRange[1]),
    dir: Math.random() < 0.5 ? 1 : -1,
    phase: rnd(0, 6.28),
  }));
}

// ---------- UI
const view = h('div', { class: 'full' });
$('#main').append(view);

const countPill = h('div', { class: 'pill' });
const updateCount = () => {
  countPill.textContent = `Arctic Log: ${snapped.size}/${CREATURES.length} · Cores: ${coresRead.size}/${ICE_CORES.length}`;
};

const camBtn = button('Viewfinder: On', () => {
  camMode = !camMode;
  camBtn.textContent = `Viewfinder: ${camMode ? 'On' : 'Off'}`;
  camBtn.setAttribute('aria-pressed', String(camMode));
  sfx('click-switch');
}, { class: 'btn soft', 'aria-pressed': 'true' });

const card = h('div', { class: 'snap-card', hidden: true });

function renderPortrait(cr) {
  const cv = h('canvas', { width: 320, height: 220 });
  const c = cv.getContext('2d');
  const z = ZONES.find((x) => x.id === cr.zone) ?? ZONES[0];
  const g = c.createLinearGradient(0, 0, 0, 220);
  g.addColorStop(0, z.skyTop);
  g.addColorStop(0.55, z.skyMid);
  g.addColorStop(1, z.skyBot);
  c.fillStyle = g;
  c.fillRect(0, 0, 320, 220);
  // Stylized glacier peak & icy ground
  c.fillStyle = z.ice + 'bb';
  c.beginPath(); c.moveTo(0, 175); c.lineTo(70, 96); c.lineTo(145, 155); c.lineTo(235, 86); c.lineTo(320, 165); c.lineTo(320, 220); c.lineTo(0, 220); c.closePath(); c.fill();
  c.fillStyle = z.deep + 'cc';
  c.fillRect(0, 174, 320, 46);
  c.save();
  c.translate(160, 122);
  c.scale(2.15, 2.15);
  drawCreature(c, cr, 1.1, { dir: 1 });
  c.restore();
  return cv;
}

function showCard(cr, isNew = false) {
  const z = ZONES.find((x) => x.id === cr.zone) ?? ZONES[0];
  const cv = renderPortrait(cr);
  const thumb = cv.toDataURL('image/webp', 0.85);
  cardOpen = true;
  card.hidden = false;
  card.replaceChildren(
    h('img', { src: thumb, alt: cr.name }),
    h('h3', isNew ? `New Arctic Spot! ${cr.name}` : cr.name),
    h('div', { class: 'badges' },
      h('span', { class: 'badge' }, z.name),
      h('span', { class: 'badge' }, z.temp),
    ),
    h('p', cr.fact),
    h('div', { class: 'note-box' }, h('strong', 'Glacier Note: '), cr.care),
    h('div', { class: 'row', style: 'justify-content:center' },
      sayButton(() => `${cr.name}. ${cr.fact} Glacier note: ${cr.care}`),
      button('Keep Snap', async () => {
        await keep('glacierphoto', {
          title: cr.name,
          thumb,
          data: { id: cr.id, name: cr.name, zone: cr.zone },
        });
      }),
      button('Back to Ice', () => { card.hidden = true; cardOpen = false; sfx('tap'); }, { class: 'btn soft' }),
    ),
  );
}

function snapActor(a) {
  sfx('camera');
  sfx(a.cr.call, { vol: 0.65 });
  flash = calm ? 0.18 : 0.7;
  const isNew = !snapped.has(a.cr.id);
  if (isNew) {
    snapped.add(a.cr.id);
    save.set('snapped', [...snapped]);
    sound.win();
  } else {
    sound.good();
  }
  fx.burst(a.xFrac * W, a.yFrac * H, { n: isNew ? 24 : 12, colours: ['#9eeeff', '#ffffff', '#ffd66b'] });
  updateCount();
  showCard(a.cr, isNew);
}

function openCoreLab() {
  sfx('slide-ice');
  let selected = 0;
  const infoBox = h('div', { class: 'core-info' });
  const bandBtns = ICE_CORES.map((band, i) => h('button', {
    type: 'button',
    class: 'core-band',
    style: `background:${band.color}`,
    'aria-pressed': String(i === selected),
    onclick: () => {
      selected = i;
      bandBtns.forEach((b, j) => b.setAttribute('aria-pressed', String(j === selected)));
      if (!coresRead.has(band.id)) {
        coresRead.add(band.id);
        save.set('cores', [...coresRead]);
        updateCount();
        sfx('sparkle');
      } else {
        sfx('tick');
      }
      renderBand();
    },
  }, `${band.depth}\n${band.age.split(' ')[0]}y`));

  const renderBand = () => {
    const b = ICE_CORES[selected];
    if (!coresRead.has(b.id)) {
      coresRead.add(b.id);
      save.set('cores', [...coresRead]);
      updateCount();
    }
    infoBox.replaceChildren(
      h('h3', b.title),
      h('div',
        h('span', { class: 'core-stat' }, `Depth: ${b.depth}`),
        h('span', { class: 'core-stat' }, b.age),
        h('span', { class: 'core-stat' }, b.co2),
      ),
      h('p', h('strong', 'Under the Microscope: '), b.bubbles),
      h('p', b.fact),
      h('div', { class: 'row' }, sayButton(() => `${b.title}, depth ${b.depth}, ${b.age}. ${b.fact}`)),
    );
  };
  renderBand();

  modal(`Ice-Core Climate Lab (${coresRead.size}/${ICE_CORES.length})`,
    h('p', 'Glaciers trap tiny bubbles of ancient air as snow piles up over thousands of years. Tap each core ring from surface snow down to 1,200 metres deep!'),
    h('div', { class: 'core-wrap' },
      h('div', { class: 'core-tube' }, bandBtns),
      infoBox,
    ),
  );
}

function openJournal() {
  sfx('page');
  let filter = 'all';
  const grid = h('div', { class: 'book-grid' });
  const tabs = [['all', `All (${CREATURES.length})`], ...ZONES.map((z) => [z.id, z.short])];
  const tabEls = tabs.map(([id, label]) => h('button', {
    type: 'button',
    'aria-pressed': String(id === filter),
    onclick: () => {
      filter = id;
      tabEls.forEach((b, i) => b.setAttribute('aria-pressed', String(tabs[i][0] === filter)));
      sfx('tap');
      drawGrid();
    },
  }, label));

  const drawGrid = () => {
    const list = filter === 'all' ? CREATURES : CREATURES.filter((c) => c.zone === filter);
    grid.replaceChildren(...list.map((cr) => {
      const seen = snapped.has(cr.id);
      const cv = renderPortrait(cr);
      if (!seen) cv.style.filter = 'brightness(0.18) contrast(1.1)';
      const z = ZONES.find((x) => x.id === cr.zone);
      return h('button', {
        type: 'button',
        class: `snap-tile ${seen ? 'seen' : ''}`,
        onclick: () => {
          if (!seen) {
            sfx('tap');
            toast(`Explore ${z.name} to photograph this Arctic creature!`);
            return;
          }
          sfx('page');
          modal(cr.name,
            h('img', { src: cv.toDataURL('image/webp', 0.85), alt: cr.name, style: 'width:100%;border-radius:14px;margin-bottom:10px' }),
            h('p', h('strong', `${z.name} · ${z.temp}`)),
            h('p', cr.fact),
            h('div', { class: 'note-box' }, h('strong', 'Glacier Note: '), cr.care),
            h('div', { class: 'row' }, sayButton(() => `${cr.name}. ${cr.fact}`)),
          );
        },
      }, cv, h('span', seen ? cr.name : '???'), h('small', z.short));
    }));
  };
  drawGrid();
  modal(`Arctic Field Log (${snapped.size}/${CREATURES.length})`,
    h('p', 'Spot all 16 Arctic animals across four glacial landscapes and drill into the Ice-Core Lab to read ancient climates.'),
    h('div', { class: 'book-tabs' }, tabEls),
    grid,
  );
}

const hud = h('div', { class: 'glacier-hud' },
  h('div', { class: 'hud-group' }, countPill, camBtn),
  h('div', { class: 'hud-group' },
    button('Ice-Core Lab', openCoreLab, { class: 'btn soft' }),
    button('Field Log', openJournal, { class: 'btn' }),
  ),
);

const zoneBtns = ZONES.map((z, i) => h('button', {
  type: 'button',
  class: 'zone-btn',
  'aria-pressed': String(i === 0),
  onclick: () => {
    zoneBtns.forEach((b, j) => b.setAttribute('aria-pressed', String(j === i)));
    sfx('slide-ice');
    spawnZone(i);
    toast(`${z.name} (${z.temp}) — ${z.blurb}`);
  },
}, z.short));

const zoneDock = h('div', { class: 'zone-dock' }, zoneBtns);
view.append(hud, card, zoneDock);
pad(view, ['left', 'right'], ['up', 'down']);

if (location.hash.startsWith('#open/')) {
  const id = location.hash.slice(6);
  api(`made/${id}`).then((m) => {
    const cr = CREATURES.find((c) => c.id === m?.data?.id);
    if (cr) showCard(cr, false);
  }).catch(() => {});
}

// ---------- SCENE RENDERING
function drawScene(c, w, hh, z) {
  const sg = c.createLinearGradient(0, 0, 0, hh);
  sg.addColorStop(0, z.skyTop);
  sg.addColorStop(0.5, z.skyMid);
  sg.addColorStop(1, z.skyBot);
  c.fillStyle = sg;
  c.fillRect(0, 0, w, hh);

  // Low Arctic sun & subtle halo
  if (z.id !== 'cave') {
    const sx = w * 0.76, sy = hh * 0.2;
    const halo = c.createRadialGradient(sx, sy, 12, sx, sy, 120);
    halo.addColorStop(0, '#fff9dbcc');
    halo.addColorStop(0.5, '#ffffff30');
    halo.addColorStop(1, 'transparent');
    c.fillStyle = halo;
    c.fillRect(sx - 130, sy - 130, 260, 260);
    c.fillStyle = '#fffbe6';
    c.beginPath(); c.arc(sx, sy, 26, 0, Math.PI * 2); c.fill();
  }

  // Distant serrated glacier mountains
  c.fillStyle = z.id === 'cave' ? '#0d3f6b' : '#b7e8ff';
  c.beginPath();
  c.moveTo(0, hh * 0.56);
  for (let i = 0; i <= 6; i++) {
    const mx = (i / 6) * w;
    const peak = hh * (0.24 + ((i * 5 + zoneIdx) % 3) * 0.06);
    c.lineTo(mx, peak);
    c.lineTo(mx + w / 12, hh * 0.48);
  }
  c.lineTo(w, hh); c.lineTo(0, hh); c.closePath(); c.fill();

  if (z.id === 'crevasse') {
    // Sweeping blue ice field with dramatic deep crevasses
    c.fillStyle = '#e8f9ff';
    c.fillRect(0, hh * 0.5, w, hh * 0.5);
    for (let i = 0; i < 4; i++) {
      const cx = w * (0.14 + i * 0.25);
      const g = c.createLinearGradient(cx, hh * 0.52, cx, hh);
      g.addColorStop(0, '#3bbef0');
      g.addColorStop(1, '#083a66');
      c.fillStyle = g;
      c.beginPath();
      c.moveTo(cx - 46, hh * 0.52);
      c.lineTo(cx + 40, hh * 0.52);
      c.lineTo(cx + 12, hh);
      c.lineTo(cx - 22, hh);
      c.closePath(); c.fill();
    }
  } else if (z.id === 'cave') {
    // Translucent sapphire cave arch + sparkling icicles
    const glow = c.createRadialGradient(w * 0.5, hh * 0.34, 24, w * 0.5, hh * 0.44, w * 0.65);
    glow.addColorStop(0, '#7ce6ff88');
    glow.addColorStop(0.6, '#1a7eb088');
    glow.addColorStop(1, '#06203d');
    c.fillStyle = glow;
    c.fillRect(0, 0, w, hh);

    // Sculpted cave ceiling & hanging icicles
    c.fillStyle = '#09345c';
    c.beginPath(); c.moveTo(0, 0); c.lineTo(w, 0); c.lineTo(w, hh * 0.25);
    c.quadraticCurveTo(w * 0.5, hh * 0.12, 0, hh * 0.25); c.closePath(); c.fill();
    c.fillStyle = '#a8ecffdd';
    for (let i = 0; i < 16; i++) {
      const ix = w * (0.04 + i * 0.062);
      const len = 26 + ((i * 29) % 44);
      c.beginPath(); c.moveTo(ix - 7, hh * 0.16); c.lineTo(ix + 7, hh * 0.16); c.lineTo(ix, hh * 0.16 + len); c.closePath(); c.fill();
    }
    // Smooth frozen cavern floor
    c.fillStyle = '#53b7e3';
    c.beginPath(); c.moveTo(0, hh * 0.6); c.quadraticCurveTo(w * 0.5, hh * 0.55, w, hh * 0.6); c.lineTo(w, hh); c.lineTo(0, hh); c.closePath(); c.fill();
  } else if (z.id === 'river') {
    // Snowy glacial banks + winding turquoise meltwater river
    c.fillStyle = '#ebf9ff';
    c.fillRect(0, hh * 0.48, w, hh * 0.52);
    c.fillStyle = '#29b4d6';
    c.beginPath();
    c.moveTo(0, hh * 0.62);
    c.bezierCurveTo(w * 0.3, hh * 0.54, w * 0.65, hh * 0.72, w, hh * 0.6);
    c.lineTo(w, hh * 0.88);
    c.bezierCurveTo(w * 0.62, hh * 0.94, w * 0.32, hh * 0.74, 0, hh * 0.84);
    c.closePath(); c.fill();
    // Shimmering meltwater ripples
    c.strokeStyle = '#d4f8ff99'; c.lineWidth = 2.5;
    for (let i = 0; i < 8; i++) {
      const rx = ((i * 140 + t * 44) % (w + 120)) - 60;
      const ry = hh * (0.68 + (i % 3) * 0.05);
      c.beginPath(); c.moveTo(rx, ry); c.lineTo(rx + 42, ry); c.stroke();
    }
  } else if (z.id === 'calving') {
    // Towering turquoise calving glacier wall on left + Arctic sea on right
    const wg = c.createLinearGradient(0, hh * 0.25, 0, hh * 0.68);
    wg.addColorStop(0, '#eefaff');
    wg.addColorStop(0.45, '#7de0ff');
    wg.addColorStop(1, '#1a85ba');
    c.fillStyle = wg;
    c.beginPath();
    c.moveTo(0, hh * 0.32); c.lineTo(w * 0.36, hh * 0.3); c.lineTo(w * 0.42, hh * 0.62); c.lineTo(0, hh * 0.62); c.closePath(); c.fill();
    // Deep Arctic ocean
    const og = c.createLinearGradient(0, hh * 0.56, 0, hh);
    og.addColorStop(0, '#105785');
    og.addColorStop(1, '#062642');
    c.fillStyle = og;
    c.fillRect(0, hh * 0.58, w, hh * 0.42);
    // Floating icebergs
    for (const [bx, by, bw, bh] of [[0.58, 0.6, 86, 26], [0.82, 0.63, 74, 22]]) {
      const bob = Math.sin(t * 1.6 + bx * 8) * 3;
      c.fillStyle = '#ddf6ff';
      c.beginPath();
      c.moveTo(w * bx - bw * 0.5, hh * by + bob);
      c.lineTo(w * bx - bw * 0.2, hh * by - bh + bob);
      c.lineTo(w * bx + bw * 0.25, hh * by - bh * 0.7 + bob);
      c.lineTo(w * bx + bw * 0.5, hh * by + bob);
      c.closePath(); c.fill();
    }
    // Falling calving chunks
    for (let i = iceChunks.length - 1; i >= 0; i--) {
      const ch = iceChunks[i];
      ch.vy += 320 * (1 / 60);
      ch.x += ch.vx * (1 / 60);
      ch.y += ch.vy * (1 / 60);
      c.fillStyle = '#c8f4ff';
      c.fillRect(ch.x - ch.r, ch.y - ch.r, ch.r * 2, ch.r * 1.6);
      if (ch.y > hh * 0.62) {
        fx.burst(ch.x, hh * 0.62, { n: 12, colours: ['#ffffff', '#94e8ff'], speed: 150, gravity: 240 });
        iceChunks.splice(i, 1);
      }
    }
  }
}

function drawExplorer(c) {
  c.save();
  c.translate(hiker.x, hiker.y);
  c.scale(hiker.dir, 1);
  // Parka & boots
  c.fillStyle = '#20314a';
  c.fillRect(-7, 6, 5, 11); c.fillRect(2, 6, 5, 11);
  c.fillStyle = '#ff6b35';
  c.beginPath(); c.roundRect(-11, -12, 22, 20, 8); c.fill();
  // Fur hood trim + face + goggles
  c.fillStyle = '#fff5e6';
  c.beginPath(); c.arc(0, -18, 10, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#f2c29b';
  c.beginPath(); c.arc(2, -18, 7, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#79e6ff';
  c.beginPath(); c.roundRect(0, -21, 9, 5, 2.5); c.fill();
  c.strokeStyle = '#142236'; c.lineWidth = 1.6; c.stroke();
  // Hiking pole
  c.strokeStyle = '#ffd24d'; c.lineWidth = 2.5;
  c.beginPath(); c.moveTo(11, -4); c.lineTo(15, 17); c.stroke();
  c.restore();
}

function actorAt(x, y) {
  let best = null, bestD = 56;
  for (const a of actors) {
    const ax = a.xFrac * W;
    const ay = a.yFrac * H + Math.sin(t * 2 + a.phase) * 7;
    const d = Math.hypot(x - ax, y - ay);
    if (d < bestD) { best = a; bestD = d; }
  }
  return best;
}

function draw(c, w, hh, dt) {
  W = w; H = hh;
  t += calm ? dt * 0.35 : dt;
  const z = ZONES[zoneIdx];

  // Move explorer with keys or gentle follow
  const sp = 180;
  const kx = (keys.has('right') ? 1 : 0) - (keys.has('left') ? 1 : 0);
  const ky = (keys.has('down') ? 1 : 0) - (keys.has('up') ? 1 : 0);
  if (kx || ky) {
    hiker.x = clamp(hiker.x + kx * sp * dt, 36, w - 36);
    hiker.y = clamp(hiker.y + ky * sp * dt, hh * 0.5, hh - 88);
    if (kx) hiker.dir = kx > 0 ? 1 : -1;
    pointer = [hiker.x + hiker.dir * 58, hiker.y - 24];
  }

  // Move wildlife
  for (const a of actors) {
    a.xFrac += (a.dir * a.cr.speed * (calm ? 0.35 : 1) * dt) / Math.max(420, w);
    if (a.xFrac < 0.08) { a.xFrac = 0.08; a.dir = 1; }
    if (a.xFrac > 0.92) { a.xFrac = 0.92; a.dir = -1; }
  }

  drawScene(c, w, hh, z);

  // Draw wildlife
  for (const a of actors) {
    const ax = a.xFrac * w;
    const ay = a.yFrac * hh + Math.sin(t * 2 + a.phase) * 7;
    c.save();
    c.translate(ax, ay);
    drawCreature(c, a.cr, t + a.phase, { dir: a.dir });
    if (snapped.has(a.cr.id)) {
      c.fillStyle = '#ffe56b';
      c.beginPath(); c.arc(0, -28 * a.cr.size, 3.8, 0, Math.PI * 2); c.fill();
    }
    c.restore();
  }

  drawExplorer(c);

  // Gentle falling snow outside ice cave
  if (z.id !== 'cave') {
    c.fillStyle = '#ffffffcc';
    for (const f of snowflakes) {
      if (!calm) {
        f.x = (f.x + (f.vx * dt) / w + 1) % 1;
        f.y = (f.y + (f.vy * dt) / hh) % 1;
      }
      c.beginPath(); c.arc(f.x * w, f.y * hh, f.r, 0, Math.PI * 2); c.fill();
    }
  }

  // Viewfinder reticle
  if (camMode && !cardOpen) {
    const [px, py] = pointer;
    const hit = actorAt(px, py);
    const r = 46;
    c.save();
    c.strokeStyle = hit ? '#ffe14d' : '#ffffffaa';
    c.lineWidth = hit ? 3.5 : 2;
    for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      c.beginPath();
      c.moveTo(px + sx * r, py + sy * (r - 14));
      c.lineTo(px + sx * r, py + sy * r);
      c.lineTo(px + sx * (r - 14), py + sy * r);
      c.stroke();
    }
    if (hit) {
      const label = `${hit.cr.name} — tap to snap!`;
      c.font = '700 14px Andika, sans-serif';
      const tw = c.measureText(label).width + 20;
      c.fillStyle = '#07223aeb';
      c.beginPath(); c.roundRect(px - tw / 2, py + r + 10, tw, 28, 12); c.fill();
      c.fillStyle = '#ffe57a';
      c.textAlign = 'center';
      c.fillText(label, px, py + r + 29);
    }
    c.restore();
  }

  fx.draw(c, dt);

  if (flash > 0) {
    c.fillStyle = `rgba(255,255,255,${flash})`;
    c.fillRect(0, 0, w, hh);
    flash -= dt * 3.6;
  }
}

const S = stage(view, draw);
spawnZone(0);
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
  const hit = actorAt(x, y);
  if (hit) {
    snapActor(hit);
    return;
  }
  // Tapping the calving glacier wall cracks an ice chunk into the sea!
  if (ZONES[zoneIdx].id === 'calving' && x < W * 0.44 && y > H * 0.28 && y < H * 0.62) {
    sfx('splash');
    for (let i = 0; i < 4; i++) {
      iceChunks.push({ x: x + rnd(-10, 14), y, vx: rnd(25, 75), vy: rnd(-20, 20), r: rnd(6, 12) });
    }
    toast('Crack! A fresh iceberg calved into the Arctic fjord!');
    return;
  }
  hiker.dir = x >= hiker.x ? 1 : -1;
  hiker.x = clamp(x, 36, W - 36);
  hiker.y = clamp(y, H * 0.52, H - 88);
  sfx('slide-ice', { vol: 0.4 });
  fx.burst(x, y, { n: 8, colours: ['#b6f2ff', '#ffffff'], shapes: ['star', 'dot'], speed: 95 });
});
