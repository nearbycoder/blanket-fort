import { h, $, ready, stage, drag, button, save, sound, modal, sayButton, keep, toast, rnd, pick, calm, clamp } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks, picture, stamp } from '/shared/scenery.js';
import { bunny } from '/shared/art.js';
import { ERAS, FOSSILS, FOSSIL_BY_ID, VISITORS, drawFossil } from './fossils.js';

await ready;

// Persistent museum state
let unlocked = new Set(await save.get('unlocked', ['ammonite', 'fern', 'trex-tooth', 'mammoth-tusk']));
// exhibits: { [eraId]: Array(6) of { id, plaque } | null }
const defaultExhibits = () => ({
  seas: [{ id: 'ammonite', plaque: 'Spiral Sea Swimmer' }, null, null, null, null, null],
  forest: [{ id: 'fern', plaque: 'Ancient Swamp Leaf' }, null, null, null, null, null],
  reptiles: [{ id: 'trex-tooth', plaque: 'Careful — Very Pointy!' }, null, null, null, null, null],
  ice: [{ id: 'mammoth-tusk', plaque: 'Chilly Giant Tusk' }, null, null, null, null, null],
});
let exhibits = await save.get('exhibits', null) ?? defaultExhibits();
let viewMode = 'hall'; // 'hall' | 'prep'
let activeEra = 'seas';
let lightsOn = true;

const visitorSprites = VISITORS.map((v) => ({ ...v, img: picture(bunny(v), 120) }));
let guests = [];
const fx = sparks();

function saveExhibits() {
  save.set('exhibits', exhibits);
}

function makeComment(fossil, plaque, eraId) {
  const wrongEra = fossil.era !== eraId;
  if (wrongEra) {
    const jokes = [
      `Wait — a ${fossil.name} in ${ERAS.find((e) => e.id === eraId).name}?! Bold choice!`,
      `Did this ${fossil.name} take a time machine to get here?`,
      `Ooh, a surprise ${fossil.name}! I love a cheeky museum mix-up!`,
    ];
    return pick(jokes);
  }
  const lines = [
    `"${plaque}" — what a great plaque!`,
    `Ooh! Look at the ${fossil.name}! ${fossil.age}!`,
    `My ears are tingling — that ${fossil.name} is magnificent!`,
    `I wish I could keep a ${fossil.name} under my pillow!`,
    `Five carrots out of five for "${plaque}"!`,
  ];
  return pick(lines);
}

function spawnGuests(announce = false) {
  const slots = exhibits[activeEra] ?? [];
  const filled = slots.map((s, i) => (s ? i : -1)).filter((i) => i >= 0);
  guests = Array.from({ length: 3 }, (_, i) => {
    const v = pick(visitorSprites);
    const targetSlot = filled.length ? filled[i % filled.length] : i * 2;
    return {
      v,
      x: 0.14 + i * 0.34 + rnd(-0.04, 0.04),
      tx: (targetSlot + 0.5) / 6,
      wait: rnd(1.5, 4.5),
      bubble: '',
      bubbleT: 0,
      hop: rnd(0, 6.28),
      dir: 1,
    };
  });
  if (announce) {
    sfx('bell-bike');
    toast(filled.length ? 'Fresh museum bunnies just arrived to admire your hall!' : 'Place a fossil on a pedestal so the bunnies have something to see!');
  }
}

// ---------- UI layout
const wrap = h('div', { class: 'wrap' });
$('#main').append(wrap);

const countBadge = h('span', { style: 'font-weight:700;color:#ffe4ab' });
const updateCounts = () => {
  const placedCount = Object.values(exhibits).flat().filter(Boolean).length;
  countBadge.textContent = `${unlocked.size}/${FOSSILS.length} fossils · ${placedCount} on display`;
};

const hallBtn = button('Museum Hall', () => switchView('hall'), { class: 'btn', 'aria-pressed': 'true' });
const prepBtn = button('Prep Lab (Brush!)', () => switchView('prep'), { class: 'btn soft', 'aria-pressed': 'false' });
const catBtn = button('Catalogue', openCatalogue, { class: 'btn soft' });

wrap.append(
  h('div', { class: 'top-row' },
    h('div', null, h('h1', 'The Fossil Museum'), countBadge),
    h('div', { class: 'tabs' }, hallBtn, prepBtn, catBtn),
  ),
);

const bodySlot = h('div');
wrap.append(bodySlot);

// ---------- HALL VIEW
const hallView = h('div');
const eraTabs = ERAS.map((era) => h('button', {
  type: 'button',
  'aria-pressed': String(era.id === activeEra),
  onclick: () => {
    activeEra = era.id;
    eraTabs.forEach((b, i) => b.setAttribute('aria-pressed', String(ERAS[i].id === activeEra)));
    eraDesc.textContent = era.desc;
    sfx('page');
    spawnGuests(false);
  },
}, era.name));

const eraDesc = h('p', { class: 'hint-note', style: 'margin-bottom:8px' }, ERAS[0].desc);
const stageBox = h('div', { class: 'stage-box' });

let hallStage = null;
let hallT = 0;

function drawHall(c, w, hh, dt) {
  hallT += calm ? dt * 0.25 : dt;
  const era = ERAS.find((e) => e.id === activeEra) ?? ERAS[0];

  // Museum wall gradient
  const wg = c.createLinearGradient(0, 0, 0, hh * 0.74);
  wg.addColorStop(0, era.wall2);
  wg.addColorStop(1, era.wall);
  c.fillStyle = wg;
  c.fillRect(0, 0, w, hh * 0.74);

  // Subtle decorative era mural silhouettes on back wall
  c.save();
  c.globalAlpha = 0.14;
  c.fillStyle = era.trim;
  if (era.id === 'seas') {
    for (let i = 0; i < 4; i++) {
      c.beginPath();
      c.moveTo(0, hh * (0.2 + i * 0.12));
      for (let x = 0; x <= w; x += 28) c.lineTo(x, hh * (0.2 + i * 0.12) + Math.sin(x * 0.015 + i * 2) * 14);
      c.lineTo(w, hh * 0.74); c.lineTo(0, hh * 0.74); c.closePath(); c.fill();
    }
  } else if (era.id === 'forest') {
    for (let i = 0; i < 7; i++) {
      const x = (i + 0.5) * (w / 7);
      c.fillRect(x - 6, hh * 0.12, 12, hh * 0.62);
      c.beginPath(); c.arc(x, hh * 0.16, 36, 0, Math.PI * 2); c.fill();
    }
  } else if (era.id === 'reptiles') {
    c.beginPath();
    c.moveTo(0, hh * 0.74); c.lineTo(w * 0.24, hh * 0.28); c.lineTo(w * 0.48, hh * 0.58);
    c.lineTo(w * 0.76, hh * 0.2); c.lineTo(w, hh * 0.74); c.closePath(); c.fill();
  } else {
    c.beginPath();
    c.moveTo(0, hh * 0.74); c.lineTo(w * 0.18, hh * 0.34); c.lineTo(w * 0.38, hh * 0.5);
    c.lineTo(w * 0.65, hh * 0.22); c.lineTo(w * 0.85, hh * 0.44); c.lineTo(w, hh * 0.32); c.lineTo(w, hh * 0.74); c.closePath(); c.fill();
  }
  c.restore();

  // Molding & banner
  c.fillStyle = '#5e4430';
  c.fillRect(0, hh * 0.71, w, 10);
  c.fillStyle = era.floor;
  c.fillRect(0, hh * 0.74, w, hh * 0.26);
  // Floor planks
  c.strokeStyle = '#0003';
  c.lineWidth = 2;
  for (let i = 1; i < 6; i++) {
    const x = (i / 6) * w;
    c.beginPath(); c.moveTo(x, hh * 0.74); c.lineTo(x + (x - w / 2) * 0.25, hh); c.stroke();
  }

  // Wing title plaque at top center
  c.save();
  c.fillStyle = '#241810d8';
  c.strokeStyle = '#f3c456';
  c.lineWidth = 2.5;
  const bw = Math.min(280, w * 0.62);
  c.beginPath(); c.roundRect(w / 2 - bw / 2, 10, bw, 34, 12); c.fill(); c.stroke();
  c.fillStyle = '#ffe7ad';
  c.font = '400 18px "Bagel Fat One", Andika, sans-serif';
  c.textAlign = 'center';
  c.fillText(`${era.name} Wing`, w / 2, 33);
  c.restore();

  // 6 pedestals across the hall
  const slots = exhibits[activeEra] ?? [];
  const colW = w / 6;
  const pedTop = hh * 0.56;
  const pedH = hh * 0.2;
  const caseH = hh * 0.28;

  for (let i = 0; i < 6; i++) {
    const cx = (i + 0.5) * colW;
    const item = slots[i];
    const pw = Math.min(colW * 0.82, 114);

    // Spotlight cone from ceiling
    if (lightsOn && item) {
      const sg = c.createLinearGradient(cx, 0, cx, pedTop + 20);
      sg.addColorStop(0, '#fff2b840');
      sg.addColorStop(1, '#fff2b800');
      c.fillStyle = sg;
      c.beginPath();
      c.moveTo(cx - 10, 44); c.lineTo(cx + 10, 44);
      c.lineTo(cx + pw * 0.65, pedTop + 20); c.lineTo(cx - pw * 0.65, pedTop + 20);
      c.closePath();
      c.fill();
    }

    // Wooden pedestal
    c.fillStyle = '#6c492e';
    c.beginPath(); c.roundRect(cx - pw / 2, pedTop, pw, pedH, 6); c.fill();
    c.fillStyle = '#8b603d';
    c.fillRect(cx - pw / 2 - 4, pedTop, pw + 8, 9);

    // Glass display case
    c.fillStyle = item ? '#dff4ff1e' : '#ffffff0c';
    c.strokeStyle = item ? '#ffeab0aa' : '#ffffff44';
    c.lineWidth = 2;
    c.beginPath();
    c.roundRect(cx - pw * 0.44, pedTop - caseH, pw * 0.88, caseH, [12, 12, 2, 2]);
    c.fill();
    c.stroke();

    if (item && FOSSIL_BY_ID[item.id]) {
      const f = FOSSIL_BY_ID[item.id];
      c.save();
      c.translate(cx, pedTop - caseH * 0.5);
      const floatY = calm ? 0 : Math.sin(hallT * 2 + i) * 2.5;
      c.translate(0, floatY);
      drawFossil(c, f, Math.min(pw * 0.84, caseH * 0.8));
      c.restore();

      // Brass plaque
      c.fillStyle = '#e7b84a';
      c.beginPath(); c.roundRect(cx - pw * 0.42, pedTop + 16, pw * 0.84, 24, 5); c.fill();
      c.fillStyle = '#2a1a0a';
      c.font = `700 ${w < 540 ? 9 : 11}px Andika, sans-serif`;
      c.textAlign = 'center';
      const txt = (item.plaque || f.name).slice(0, w < 540 ? 11 : 16);
      c.fillText(txt, cx, pedTop + 32);
    } else {
      c.fillStyle = '#ffffff66';
      c.font = `700 ${w < 540 ? 11 : 13}px Andika, sans-serif`;
      c.textAlign = 'center';
      c.fillText('+ Place', cx, pedTop - caseH * 0.46);
    }
  }

  // Visiting museum bunnies!
  const floorY = hh * 0.88;
  for (const g of guests) {
    g.wait -= dt;
    const dx = g.tx - g.x;
    if (Math.abs(dx) > 0.012) {
      const step = Math.sign(dx) * Math.min(Math.abs(dx), dt * (calm ? 0.04 : 0.11));
      g.x += step;
      g.dir = Math.sign(dx);
      g.hop += dt * 11;
    } else if (g.wait <= 0) {
      const slotIdx = clamp(Math.floor(g.x * 6), 0, 5);
      const ex = slots[slotIdx];
      if (ex && FOSSIL_BY_ID[ex.id] && !g.bubble) {
        g.bubble = makeComment(FOSSIL_BY_ID[ex.id], ex.plaque || FOSSIL_BY_ID[ex.id].name, activeEra);
        g.bubbleT = 5.2;
        g.wait = 5.5;
      } else {
        const filled = slots.map((s, idx) => (s ? idx : -1)).filter((idx) => idx >= 0);
        const pickSlot = filled.length ? pick(filled) : Math.floor(rnd(0, 6));
        g.tx = (pickSlot + 0.5) / 6 + rnd(-0.04, 0.04);
        g.wait = rnd(2.2, 4.5);
      }
    }
    if (g.bubbleT > 0) {
      g.bubbleT -= dt;
      if (g.bubbleT <= 0) g.bubble = '';
    }

    const bx = g.x * w;
    const bounce = Math.abs(dx) > 0.012 && !calm ? Math.abs(Math.sin(g.hop)) * 8 : 0;
    const bSize = clamp(w * 0.075, 42, 66);
    c.fillStyle = '#0004';
    c.beginPath(); c.ellipse(bx, floorY + bSize * 0.34, bSize * 0.34, 6, 0, 0, Math.PI * 2); c.fill();
    stamp(c, g.v.img, bx, floorY - bounce, bSize, { sx: g.dir });

    if (g.bubble) {
      c.save();
      c.font = '700 12px Andika, sans-serif';
      const text = g.bubble;
      const tw = Math.min(240, c.measureText(text).width + 20);
      const rx = clamp(bx - tw / 2, 8, w - tw - 8);
      const ry = floorY - bSize * 0.72 - 34;
      c.fillStyle = '#fffdf6f4';
      c.strokeStyle = '#6c492e';
      c.lineWidth = 2;
      c.beginPath(); c.roundRect(rx, ry, tw, 28, 12); c.fill(); c.stroke();
      c.fillStyle = '#2a1b10';
      c.textAlign = 'center';
      c.fillText(text, rx + tw / 2, ry + 18, tw - 12);
      c.restore();
    }
  }

  fx.draw(c, dt);
}

function editSlot(index) {
  const slots = exhibits[activeEra];
  const cur = slots[index];
  sfx('tap');

  const plaqueInput = h('input', {
    value: cur?.plaque ?? '',
    maxlength: 36,
    placeholder: 'Write a museum plaque label...',
  });
  let chosenId = cur?.id ?? null;

  const picker = h('div', { class: 'cat-grid', style: 'max-height:240px;overflow:auto' });
  const renderChoices = () => {
    const list = FOSSILS.filter((f) => unlocked.has(f.id));
    picker.replaceChildren(...list.map((f) => {
      const cv = h('canvas', { width: 90, height: 90 });
      const ctx = cv.getContext('2d');
      ctx.translate(45, 45);
      drawFossil(ctx, f, 76);
      const active = chosenId === f.id;
      return h('button', {
        type: 'button',
        class: 'cat-card',
        style: active ? 'border-color:#d6933a;background:#fff0c8;box-shadow:0 0 0 2px #d6933a' : '',
        onclick: () => {
          chosenId = f.id;
          if (!plaqueInput.value || FOSSILS.some((x) => x.name === plaqueInput.value)) plaqueInput.value = f.name;
          sfx('pop');
          renderChoices();
        },
      }, cv, h('span', f.name), h('small', ERAS.find((e) => e.id === f.era)?.name ?? ''));
    }));
  };
  renderChoices();

  const d = modal(`Display Case #${index + 1}`,
    h('p', unlocked.size ? 'Pick a cleaned fossil from your vault and write its plaque!' : 'Visit the Prep Lab first to brush clean some fossils!'),
    picker,
    h('label', { class: 'field', style: 'margin-top:12px' }, 'Brass Plaque Label', plaqueInput),
    h('div', { class: 'row', style: 'margin-top:14px' },
      button('Place in Case', () => {
        if (!chosenId) { toast('Pick a fossil first!'); return; }
        slots[index] = { id: chosenId, plaque: plaqueInput.value.trim() || FOSSIL_BY_ID[chosenId].name };
        saveExhibits();
        updateCounts();
        sfx('piece-place');
        fx.burst(((index + 0.5) / 6) * hallStage.w, hallStage.h * 0.45, { n: 18 });
        d.close();
        spawnGuests(false);
      }),
      cur && button('Remove Fossil', () => {
        slots[index] = null;
        saveExhibits();
        updateCounts();
        sfx('close');
        d.close();
      }, { class: 'btn soft' }),
    ),
  );
}

const lightBtn = button('Spotlights: On', () => {
  lightsOn = !lightsOn;
  lightBtn.textContent = `Spotlights: ${lightsOn ? 'On' : 'Off'}`;
  sfx('click-switch');
}, { class: 'btn soft' });

hallView.append(
  h('div', { class: 'hall-tabs' }, eraTabs),
  eraDesc,
  stageBox,
  h('div', { class: 'bar-row' },
    h('p', { class: 'hint-note' }, 'Tap any glass display case to place a fossil or edit its brass plaque!'),
    h('div', { class: 'row' },
      button('Invite Bunnies', () => spawnGuests(true), { class: 'btn soft' }),
      lightBtn,
      button('Keep Exhibit', async () => {
        sfx('camera');
        const thumb = hallStage.canvas.toDataURL('image/webp', 0.8);
        const era = ERAS.find((e) => e.id === activeEra);
        await keep('fossilhall', {
          title: `${era.name} Gallery`,
          thumb,
          data: { era: activeEra, slots: exhibits[activeEra] },
        });
      }),
    ),
  ),
);

// ---------- PREP LAB VIEW (Brush dust off fossils!)
const prepView = h('div', { class: 'prep-wrap' });
const slabBox = h('div', { class: 'slab-box' });
const slabCanvas = h('canvas', { width: 560, height: 420 });
const dustCanvas = h('canvas', { width: 560, height: 420 });
slabBox.append(slabCanvas);

const meterFill = h('i');
const prepTitle = h('h2', 'Dusty Fossil Crate');
const prepSub = h('p', { style: 'margin:0;color:#ebd8b8' }, 'Rub your brush over the dusty rock slab to uncover what is hiding inside!');
const factBox = h('div', { style: 'display:grid;gap:8px' });
let prepFossil = null;
let dustGrid = null;
const GRID_W = 28, GRID_H = 21;
let revealed = false;
let lastBrushSfx = 0;

function loadCrate(specificEra = null) {
  const locked = FOSSILS.filter((f) => !unlocked.has(f.id) && (!specificEra || f.era === specificEra));
  const pool = locked.length ? locked : FOSSILS.filter((f) => !specificEra || f.era === specificEra);
  prepFossil = pick(pool);
  revealed = false;
  dustGrid = new Uint8Array(GRID_W * GRID_H).fill(1);

  // Paint sandstone dust layer onto offscreen dustCanvas
  const dc = dustCanvas.getContext('2d');
  dc.globalCompositeOperation = 'source-over';
  const g = dc.createLinearGradient(0, 0, 560, 420);
  g.addColorStop(0, '#c29c6d');
  g.addColorStop(1, '#8c6842');
  dc.fillStyle = g;
  dc.fillRect(0, 0, 560, 420);
  // Pebbles & sandy speckles
  for (let i = 0; i < 360; i++) {
    dc.fillStyle = i % 2 ? '#e4c79a66' : '#5e422655';
    dc.beginPath();
    dc.arc(rnd(0, 560), rnd(0, 420), rnd(1.5, 6), 0, Math.PI * 2);
    dc.fill();
  }
  prepTitle.textContent = `Crate from: ${ERAS.find((e) => e.id === prepFossil.era)?.name}`;
  prepSub.textContent = 'Rub with your finger or mouse to gently brush away the dust!';
  factBox.replaceChildren();
  meterFill.style.width = '0%';
  renderSlab();
}

function renderSlab() {
  const c = slabCanvas.getContext('2d');
  // Rock slab underneath
  const rg = c.createRadialGradient(280, 210, 30, 280, 210, 300);
  rg.addColorStop(0, '#4f3e32');
  rg.addColorStop(1, '#2b2019');
  c.fillStyle = rg;
  c.fillRect(0, 0, 560, 420);
  c.strokeStyle = '#6c5644';
  c.lineWidth = 4;
  c.strokeRect(18, 18, 524, 384);

  if (prepFossil) {
    c.save();
    c.translate(280, 210);
    drawFossil(c, prepFossil, 280);
    c.restore();
  }
  if (!revealed) c.drawImage(dustCanvas, 0, 0);
}

function brushAt(x, y) {
  if (!prepFossil || revealed) return;
  const r = slabCanvas.getBoundingClientRect();
  const sx = (x / r.width) * 560;
  const sy = (y / r.height) * 420;
  const dc = dustCanvas.getContext('2d');
  dc.save();
  dc.globalCompositeOperation = 'destination-out';
  const rad = 38;
  const g = dc.createRadialGradient(sx, sy, 6, sx, sy, rad);
  g.addColorStop(0, 'rgba(0,0,0,1)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  dc.fillStyle = g;
  dc.beginPath(); dc.arc(sx, sy, rad, 0, Math.PI * 2); dc.fill();
  dc.restore();

  // Update cleaned cells in central fossil area
  const gx = Math.floor((sx / 560) * GRID_W);
  const gy = Math.floor((sy / 420) * GRID_H);
  for (let dy = -2; dy <= 2; dy++) {
    for (let dx = -2; dx <= 2; dx++) {
      const cx = gx + dx, cy = gy + dy;
      if (cx >= 0 && cx < GRID_W && cy >= 0 && cy < GRID_H && dx * dx + dy * dy <= 5) {
        dustGrid[cy * GRID_W + cx] = 0;
      }
    }
  }

  // Count percentage inside the fossil box (middle 65%)
  let total = 0, clean = 0;
  for (let j = 3; j < GRID_H - 3; j++) {
    for (let i = 5; i < GRID_W - 5; i++) {
      total++;
      if (!dustGrid[j * GRID_W + i]) clean++;
    }
  }
  const pct = clamp(Math.round((clean / total) * 100), 0, 100);
  meterFill.style.width = `${pct}%`;

  const now = performance.now();
  if (now - lastBrushSfx > 240) {
    sfx('brush-dust', { vol: 0.65 });
    lastBrushSfx = now;
  }

  if (pct >= 72) {
    revealed = true;
    meterFill.style.width = '100%';
    const isNew = !unlocked.has(prepFossil.id);
    if (isNew) {
      unlocked.add(prepFossil.id);
      save.set('unlocked', [...unlocked]);
      updateCounts();
    }
    sfx('bone-found');
    if (isNew) sound.win();
    prepTitle.textContent = isNew ? `New Fossil! ${prepFossil.name}` : prepFossil.name;
    prepSub.textContent = `${prepFossil.age} · ${ERAS.find((e) => e.id === prepFossil.era)?.name}`;
    factBox.replaceChildren(
      h('p', { style: 'margin:0;color:#fff2dc' }, prepFossil.fact),
      h('div', { class: 'row' },
        sayButton(() => `${prepFossil.name}. ${prepFossil.age}. ${prepFossil.fact}`),
        button('Display in Hall', () => {
          activeEra = prepFossil.era;
          eraTabs.forEach((b, i) => b.setAttribute('aria-pressed', String(ERAS[i].id === activeEra)));
          eraDesc.textContent = ERAS.find((e) => e.id === activeEra)?.desc ?? '';
          const slots = exhibits[activeEra];
          const emptyIdx = slots.findIndex((s) => !s);
          if (emptyIdx >= 0) {
            slots[emptyIdx] = { id: prepFossil.id, plaque: prepFossil.name };
            saveExhibits();
            updateCounts();
            sfx('piece-place');
            toast(`Placed ${prepFossil.name} in ${ERAS.find((e) => e.id === activeEra)?.name}!`);
          }
          switchView('hall');
        }),
        button('Next Crate', () => { sfx('dig'); loadCrate(); }, { class: 'btn soft' }),
      ),
    );
  }
  renderSlab();
}

drag(slabCanvas, {
  down: (x, y) => { brushAt(x, y); },
  move: (x, y) => { brushAt(x, y); },
});

const crateBtns = ERAS.map((era) => button(era.name, () => { sfx('dig'); loadCrate(era.id); }, { class: 'btn soft', style: 'min-height:40px;font-size:.86rem;padding:.3em .75em' }));
prepView.append(
  slabBox,
  h('div', { class: 'panel' },
    prepTitle,
    prepSub,
    h('div', { class: 'meter' }, meterFill),
    factBox,
    h('h3', { style: 'margin-top:8px;font-size:1.05rem' }, 'Open a Crate From:'),
    h('div', { class: 'row' }, crateBtns),
  ),
);

// ---------- CATALOGUE MODAL
function openCatalogue() {
  sfx('page');
  const sections = ERAS.map((era) => {
    const items = FOSSILS.filter((f) => f.era === era.id).map((f) => {
      const has = unlocked.has(f.id);
      const cv = h('canvas', { width: 100, height: 100 });
      const ctx = cv.getContext('2d');
      ctx.translate(50, 50);
      drawFossil(ctx, f, 84);
      if (!has) cv.style.filter = 'brightness(0.18)';
      return h('button', {
        type: 'button',
        class: `cat-card ${has ? '' : 'locked'}`,
        onclick: () => {
          if (!has) {
            sfx('tap');
            toast(`Brush a crate from ${era.name} in the Prep Lab to uncover this fossil!`);
            return;
          }
          sfx('pop');
          modal(f.name,
            h('p', h('strong', `${era.name} · ${f.age}`)),
            h('p', f.fact),
            h('div', { class: 'row' }, sayButton(() => `${f.name}. ${f.age}. ${f.fact}`)),
          );
        },
      }, cv, h('span', has ? f.name : '???'), h('small', has ? f.age : era.name));
    });
    return h('div', { style: 'margin-top:12px' }, h('h3', era.name), h('div', { class: 'cat-grid' }, items));
  });

  modal(`Fossil Catalogue (${unlocked.size}/${FOSSILS.length})`,
    h('p', 'Brush crates in the Prep Lab to uncover all 32 real fossils, then arrange them in your Museum Hall!'),
    ...sections,
  );
}

// ---------- VIEW SWITCHER
function switchView(next) {
  viewMode = next;
  hallBtn.setAttribute('aria-pressed', String(next === 'hall'));
  prepBtn.setAttribute('aria-pressed', String(next === 'prep'));
  hallBtn.className = next === 'hall' ? 'btn' : 'btn soft';
  prepBtn.className = next === 'prep' ? 'btn' : 'btn soft';
  sfx('tap');
  if (next === 'hall') {
    bodySlot.replaceChildren(hallView);
    if (!hallStage) {
      hallStage = stage(stageBox, drawHall);
      hallStage.canvas.addEventListener('pointerdown', (e) => {
        const r = hallStage.canvas.getBoundingClientRect();
        const x = e.clientX - r.left, y = e.clientY - r.top;
        if (y > r.height * 0.16 && y < r.height * 0.8) {
          const idx = clamp(Math.floor((x / r.width) * 6), 0, 5);
          editSlot(idx);
        }
      });
    }
    hallStage.running = true;
    spawnGuests(false);
  } else {
    if (hallStage) hallStage.running = false;
    bodySlot.replaceChildren(prepView);
    if (!prepFossil) loadCrate();
  }
}

updateCounts();
switchView('hall');
