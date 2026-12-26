import { h, $, ready, stage, button, save, sound, modal, sayButton, keep, api, toast, rnd, pick, calm, clamp, keys, pad } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { ZONES, CREATURES, drawCreature } from './creatures.js';

await ready;

const fx = sparks();
let snapped = new Set(await save.get('snapped', []));
let zoneIdx = 0;
let torchOn = false;
let camMode = true;
let cardOpen = false;
let W = 900, H = 600, t = 0, flash = 0;
let pointer = [450, 300];
let diver = { x: 240, y: 240, vx: 0, vy: 0, dir: 1 };
let actors = [];
let bubbles = [];

function spawnZone(idx) {
  zoneIdx = idx;
  const z = ZONES[zoneIdx];
  const pool = CREATURES.filter((c) => c.zone === z.id);
  actors = pool.map((cr, i) => {
    const fixed = cr.speed === 0;
    const x = fixed ? (0.1 + ((i * 0.19) % 0.8)) : rnd(0.08, 0.92);
    const y = rnd(cr.yRange[0], cr.yRange[1]);
    return {
      cr,
      xFrac: x,
      yFrac: y,
      dir: Math.random() < 0.5 ? 1 : -1,
      phase: rnd(0, 6.28),
      bobAmp: fixed ? 0 : rnd(0.008, 0.02),
    };
  });
  if (z.id === 'cave' && !torchOn) {
    toast('It is dim inside the Twilight Cave — tap Underwater Torch to light the rocks!');
  }
}

// ---------- UI
const view = h('div', { class: 'full' });
$('#main').append(view);

const countPill = h('div', { class: 'pill' });
const updateCount = () => {
  countPill.textContent = `Reef Book: ${snapped.size}/${CREATURES.length}`;
};

const torchBtn = button('Torch: Off', () => {
  torchOn = !torchOn;
  torchBtn.textContent = `Torch: ${torchOn ? 'On' : 'Off'}`;
  torchBtn.setAttribute('aria-pressed', String(torchOn));
  sfx('click-switch');
}, { class: 'btn soft', 'aria-pressed': 'false' });

const camBtn = button('Viewfinder: On', () => {
  camMode = !camMode;
  camBtn.textContent = `Viewfinder: ${camMode ? 'On' : 'Off'}`;
  camBtn.setAttribute('aria-pressed', String(camMode));
  sfx('click-switch');
}, { class: 'btn soft', 'aria-pressed': 'true' });

const card = h('div', { class: 'reef-card', hidden: true });

function renderPortrait(cr) {
  const cv = h('canvas', { width: 320, height: 220 });
  const c = cv.getContext('2d');
  const z = ZONES.find((x) => x.id === cr.zone) ?? ZONES[0];
  const g = c.createLinearGradient(0, 0, 0, 220);
  g.addColorStop(0, z.top);
  g.addColorStop(1, z.bot);
  c.fillStyle = g;
  c.fillRect(0, 0, 320, 220);
  // Subtle light rays or torch glow
  if (z.id === 'cave') {
    const rg = c.createRadialGradient(160, 110, 10, 160, 110, 130);
    rg.addColorStop(0, '#ffe89c44');
    rg.addColorStop(1, 'transparent');
    c.fillStyle = rg;
    c.fillRect(0, 0, 320, 220);
  } else {
    c.fillStyle = '#ffffff18';
    for (let i = 0; i < 3; i++) {
      c.beginPath(); c.moveTo(50 + i * 90, 0); c.lineTo(100 + i * 90, 0); c.lineTo(60 + i * 90, 220); c.lineTo(10 + i * 90, 220); c.fill();
    }
  }
  c.fillStyle = z.sand + 'aa';
  c.fillRect(0, 178, 320, 42);
  c.save();
  c.translate(160, 114);
  c.scale(2.1, 2.1);
  drawCreature(c, cr, 1.4, { dir: 1, glow: 1 });
  c.restore();
  return cv;
}

function showCard(cr, isNew = false) {
  const z = ZONES.find((x) => x.id === cr.zone) ?? ZONES[0];
  const cv = renderPortrait(cr);
  const thumb = cv.toDataURL('image/webp', 0.84);
  cardOpen = true;
  card.hidden = false;
  card.replaceChildren(
    h('img', { src: thumb, alt: cr.name }),
    h('h3', isNew ? `New Discovery! ${cr.name}` : cr.name),
    h('div', { class: 'badges' },
      h('span', { class: 'badge' }, z.name),
      h('span', { class: 'badge' }, z.depth),
    ),
    h('p', cr.fact),
    h('div', { class: 'care-box' }, h('strong', 'Reef Care: '), cr.care),
    h('div', { class: 'row', style: 'justify-content:center' },
      sayButton(() => `${cr.name}. ${cr.fact} Reef care tip: ${cr.care}`),
      button('Keep Photo', async () => {
        await keep('reefsnap', {
          title: cr.name,
          thumb,
          data: { id: cr.id, name: cr.name, zone: cr.zone },
        });
      }),
      button('Back to Reef', () => { card.hidden = true; cardOpen = false; sfx('tap'); }, { class: 'btn soft' }),
    ),
  );
}

function snapActor(a) {
  sfx('camera');
  sfx(a.cr.call, { vol: 0.65 });
  flash = calm ? 0.2 : 0.72;
  const isNew = !snapped.has(a.cr.id);
  if (isNew) {
    snapped.add(a.cr.id);
    save.set('snapped', [...snapped]);
    sound.win();
  } else {
    sound.good();
  }
  fx.burst(a.xFrac * W, a.yFrac * H, { n: isNew ? 26 : 12, colours: ['#7af0ff', '#ffd66b', '#ff8a6b'] });
  updateCount();
  showCard(a.cr, isNew);
}

function openBook() {
  sfx('page');
  let filter = 'all';
  const grid = h('div', { class: 'book-grid' });
  const tabs = [['all', 'All (36)'], ...ZONES.map((z) => [z.id, z.short])];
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
            toast(`Dive into the ${z.name} to find this creature!`);
            return;
          }
          sfx('page');
          modal(cr.name,
            h('img', { src: cv.toDataURL('image/webp', 0.85), alt: cr.name, style: 'width:100%;border-radius:14px;margin-bottom:10px' }),
            h('p', h('strong', `${z.name} · ${z.depth}`)),
            h('p', cr.fact),
            h('div', { class: 'care-box' }, h('strong', 'Reef Care: '), cr.care),
            h('div', { class: 'row' }, sayButton(() => `${cr.name}. ${cr.fact} Reef care: ${cr.care}`)),
          );
        },
      }, cv, h('span', seen ? cr.name : '???'), h('small', z.short));
    }));
  };
  drawGrid();
  modal(`Reef Photo Book (${snapped.size}/${CREATURES.length})`,
    h('p', 'Explore all three dive zones and tap reef creatures to photograph them and learn how to protect coral reefs.'),
    h('div', { class: 'book-tabs' }, tabEls),
    grid,
  );
}

const hud = h('div', { class: 'reef-hud' },
  h('div', { class: 'hud-group' }, countPill, torchBtn, camBtn),
  h('div', { class: 'hud-group' }, button('Photo Book', openBook, { class: 'btn' })),
);

const zoneBtns = ZONES.map((z, i) => h('button', {
  type: 'button',
  class: 'zone-btn',
  'aria-pressed': String(i === 0),
  onclick: () => {
    zoneBtns.forEach((b, j) => b.setAttribute('aria-pressed', String(j === i)));
    sfx('dive');
    spawnZone(i);
    toast(`${z.name} (${z.depth}) — ${z.blurb}`);
  },
}, z.short));

const zoneDock = h('div', { class: 'zone-dock' }, zoneBtns);
view.append(hud, card, zoneDock);
pad(view, ['left', 'right'], ['up', 'down']);

// Support opening saved reef photos from Backpack (#open/<id>)
if (location.hash.startsWith('#open/')) {
  const id = location.hash.slice(6);
  api(`made/${id}`).then((m) => {
    const cr = CREATURES.find((c) => c.id === m?.data?.id);
    if (cr) showCard(cr, false);
  }).catch(() => {});
}

// ---------- SCENE DRAWING
function drawBackground(c, w, hh, z) {
  const g = c.createLinearGradient(0, 0, 0, hh);
  g.addColorStop(0, z.top);
  g.addColorStop(0.55, z.mid);
  g.addColorStop(1, z.bot);
  c.fillStyle = g;
  c.fillRect(0, 0, w, hh);

  // Sunbeams in shallow & kelp zones
  if (z.id !== 'cave') {
    c.save();
    for (let i = 0; i < 6; i++) {
      const rx = w * (0.08 + i * 0.18) + Math.sin(t * 0.4 + i) * 26;
      const rw = 42 + (i % 3) * 18;
      const rg = c.createLinearGradient(rx, 0, rx - 40, hh * 0.78);
      rg.addColorStop(0, z.id === 'garden' ? '#ffffff30' : '#9ce8ff1c');
      rg.addColorStop(1, 'transparent');
      c.fillStyle = rg;
      c.beginPath();
      c.moveTo(rx, 0); c.lineTo(rx + rw, 0); c.lineTo(rx + rw - 70, hh * 0.82); c.lineTo(rx - 70, hh * 0.82);
      c.closePath(); c.fill();
    }
    c.restore();
  }

  // Distant coral ridges / rock silhouettes
  c.fillStyle = z.id === 'garden' ? '#0e6685' : z.id === 'kelp' ? '#073554' : '#081124';
  c.beginPath();
  c.moveTo(0, hh);
  for (let x = 0; x <= w + 32; x += 32) {
    c.lineTo(x, hh * 0.74 - Math.sin(x * 0.012 + zoneIdx) * 24 - Math.cos(x * 0.025) * 14);
  }
  c.lineTo(w, hh); c.closePath(); c.fill();

  // Zone-specific scenery
  if (z.id === 'kelp') {
    // Tall swaying kelp ribbons
    for (let i = 0; i < 11; i++) {
      const kx = w * (0.04 + i * 0.095);
      c.strokeStyle = i % 2 ? '#1f7a56' : '#2c9466';
      c.lineWidth = 7; c.lineCap = 'round';
      c.beginPath();
      c.moveTo(kx, hh);
      for (let y = hh; y > hh * 0.16; y -= 34) {
        const sway = Math.sin(t * 1.4 + i + y * 0.015) * (calm ? 4 : 14);
        c.lineTo(kx + sway, y);
      }
      c.stroke();
    }
  } else if (z.id === 'cave') {
    // Cavern ceiling & rocky stalactites
    c.fillStyle = '#070b18';
    c.beginPath();
    c.moveTo(0, 0); c.lineTo(w, 0); c.lineTo(w, hh * 0.2);
    for (let x = w; x >= 0; x -= 44) {
      c.lineTo(x, hh * 0.14 + Math.sin(x * 0.03) * 24 + (x % 88 === 0 ? 32 : 0));
    }
    c.closePath(); c.fill();
  }

  // Sandy reef floor
  c.fillStyle = z.sand;
  c.beginPath();
  c.moveTo(0, hh * 0.85);
  for (let x = 0; x <= w + 40; x += 40) c.lineTo(x, hh * 0.84 + Math.sin(x * 0.015 + zoneIdx) * 10);
  c.lineTo(w, hh); c.lineTo(0, hh); c.closePath(); c.fill();

  // Decorative background coral mounds in garden
  if (z.id === 'garden') {
    const cols = ['#ff7d6b', '#f2a93b', '#c46ce8', '#38c793'];
    for (let i = 0; i < 8; i++) {
      c.fillStyle = cols[i % cols.length] + '99';
      c.beginPath();
      c.arc(w * (0.08 + i * 0.125), hh * 0.85, 22 + (i % 3) * 8, Math.PI, 0);
      c.fill();
    }
  }
}

function drawDiver(c) {
  c.save();
  c.translate(diver.x, diver.y);
  c.scale(diver.dir, 1);
  const kick = Math.sin(t * 7) * 6;
  // Flippers
  c.fillStyle = '#ffb63d';
  c.beginPath(); c.ellipse(-28, 6 + kick * 0.5, 11, 4, 0.2, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.ellipse(-26, 12 - kick * 0.5, 11, 4, -0.2, 0, Math.PI * 2); c.fill();
  // Wetsuit body
  c.fillStyle = '#1b2c4a';
  c.beginPath(); c.roundRect(-18, -4, 30, 14, 7); c.fill();
  // Yellow scuba tank
  c.fillStyle = '#ffcf33';
  c.beginPath(); c.roundRect(-12, -11, 18, 8, 4); c.fill();
  // Head & dive mask
  c.fillStyle = '#f5c29b';
  c.beginPath(); c.arc(16, 1, 9, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#7ef2ff';
  c.beginPath(); c.roundRect(17, -4, 8, 7, 3); c.fill();
  c.strokeStyle = '#ff5a36'; c.lineWidth = 2; c.stroke();
  // Snorkel tube
  c.strokeStyle = '#ff8c42'; c.lineWidth = 2.6;
  c.beginPath(); c.moveTo(20, 4); c.lineTo(14, -14); c.stroke();
  c.restore();
}

function actorAt(x, y) {
  let best = null, bestD = 54;
  for (const a of actors) {
    const ax = a.xFrac * W;
    const ay = a.yFrac * H + Math.sin(t * 2 + a.phase) * a.bobAmp * H;
    const d = Math.hypot(x - ax, y - ay);
    if (d < bestD) { best = a; bestD = d; }
  }
  return best;
}

function draw(c, w, hh, dt) {
  W = w; H = hh;
  t += calm ? dt * 0.35 : dt;
  const z = ZONES[zoneIdx];

  // Diver movement via keys or gentle follow
  const sp = 210;
  let kx = (keys.has('right') ? 1 : 0) - (keys.has('left') ? 1 : 0);
  let ky = (keys.has('down') ? 1 : 0) - (keys.has('up') ? 1 : 0);
  if (kx || ky) {
    diver.x = clamp(diver.x + kx * sp * dt, 40, w - 40);
    diver.y = clamp(diver.y + ky * sp * dt, 70, hh - 90);
    if (kx) diver.dir = kx > 0 ? 1 : -1;
    pointer = [diver.x + diver.dir * 60, diver.y];
  } else {
    diver.x += (clamp(pointer[0] - diver.dir * 54, 44, w - 44) - diver.x) * Math.min(1, dt * 1.4);
    diver.y += (clamp(pointer[1], 74, hh - 94) - diver.y) * Math.min(1, dt * 1.4);
    if (Math.abs(pointer[0] - diver.x) > 18) diver.dir = pointer[0] >= diver.x ? 1 : -1;
  }

  // Gentle rising bubbles
  if (!calm && Math.random() < dt * 7) {
    bubbles.push({ x: diver.x + diver.dir * 18, y: diver.y - 6, r: rnd(2, 5.5), vy: rnd(26, 58) });
  }
  for (let i = bubbles.length - 1; i >= 0; i--) {
    const b = bubbles[i];
    b.y -= b.vy * dt;
    b.x += Math.sin(t * 4 + i) * 10 * dt;
    if (b.y < 0) bubbles.splice(i, 1);
  }

  // Move swimming creatures
  for (const a of actors) {
    if (a.cr.speed > 0) {
      a.xFrac += (a.dir * a.cr.speed * (calm ? 0.35 : 1) * dt) / Math.max(400, w);
      if (a.xFrac < 0.05) { a.xFrac = 0.05; a.dir = 1; }
      if (a.xFrac > 0.95) { a.xFrac = 0.95; a.dir = -1; }
    }
  }

  drawBackground(c, w, hh, z);

  // Draw creatures
  for (const a of actors) {
    const ax = a.xFrac * w;
    const ay = a.yFrac * hh + Math.sin(t * 2 + a.phase) * a.bobAmp * hh;
    const distTorch = Math.hypot(ax - pointer[0], ay - pointer[1]);
    const lit = torchOn && distTorch < 170 ? 1 : 0;
    c.save();
    c.translate(ax, ay);
    drawCreature(c, a.cr, t + a.phase, { dir: a.dir, glow: lit });
    // Tiny sparkle checkmark if already in Reef Photo Book
    if (snapped.has(a.cr.id)) {
      c.fillStyle = '#ffe86b';
      c.beginPath(); c.arc(0, -24 * a.cr.size, 3.5, 0, Math.PI * 2); c.fill();
    }
    c.restore();
  }

  drawDiver(c);

  // Draw rising bubbles
  c.strokeStyle = '#dffaffaa'; c.lineWidth = 1.6;
  for (const b of bubbles) {
    c.beginPath(); c.arc(b.x, b.y, b.r, 0, Math.PI * 2); c.stroke();
  }

  // Cave twilight shadow & underwater torch beam!
  if (z.dark > 0 || torchOn) {
    const [px, py] = pointer;
    const rad = torchOn ? clamp(Math.min(w, hh) * 0.3, 120, 210) : 70;
    if (z.dark > 0) {
      const darkOverlay = c.createRadialGradient(px, py, rad * 0.2, px, py, torchOn ? rad * 1.35 : rad);
      darkOverlay.addColorStop(0, torchOn ? 'rgba(255,244,196,0.12)' : `rgba(4,9,24,${z.dark * 0.55})`);
      darkOverlay.addColorStop(0.65, torchOn ? `rgba(4,9,24,${z.dark * 0.45})` : `rgba(4,9,24,${z.dark})`);
      darkOverlay.addColorStop(1, `rgba(4,9,24,${Math.min(0.92, z.dark + 0.14)})`);
      c.fillStyle = darkOverlay;
      c.fillRect(0, 0, w, hh);
    } else if (torchOn) {
      const beam = c.createRadialGradient(px, py, 12, px, py, rad);
      beam.addColorStop(0, 'rgba(255,248,200,0.22)');
      beam.addColorStop(1, 'transparent');
      c.fillStyle = beam;
      c.fillRect(0, 0, w, hh);
    }
  }

  // Camera viewfinder reticle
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
      c.fillStyle = '#032234eb';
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
  } else {
    sfx('bubbles');
    fx.burst(x, y, { n: 8, colours: ['#b6f6ff', '#ffffff'], shapes: ['ring', 'dot'], gravity: -140, speed: 90 });
  }
});
