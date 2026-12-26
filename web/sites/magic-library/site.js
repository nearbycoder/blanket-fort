import { h, $, ready, stage, button, save, keep, open as openMade, sound, score, toast, rnd, pick, clamp, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import {
  SHELVES, SHELF_MAP, FLYING_BOOKS,
  TEA_BASES, TEA_SWEETS, TEA_GARNISH, VISITORS,
  COVER_COLORS, FOIL_COLORS, EMBLEMS,
  drawVisitorAvatar, drawEmbossedCover,
} from './library.js';

await ready;

// Declare all state up front (zero TDZ)
let stars = await save.get('stars', 0);
let shelvedCount = await save.get('shelvedCount', 0);
let servedVisitors = await save.get('servedVisitors', []);
let tab = 'books'; // books | tea | cover
let caughtBook = null;
let streak = 0;
let visitorIdx = servedVisitors.length % VISITORS.length;
let teaBase = 'chamomile';
let teaSweet = 'honey';
let teaGarnish = 'cinnamon';
let teaSteam = 0;
let coverCfg = {
  title: 'Starlight Spells',
  coverHex: COVER_COLORS[0].hex,
  foilHex: FOIL_COLORS[0].hex,
  emblem: 'star',
  ribbon: '#e85d8a',
};
let t = 0;
let W = 640;
let H = 480;
let flying = [];
let swooping = [];
const candles = Array.from({ length: 9 }, (_, i) => ({
  x: 0.1 + i * 0.1,
  y: 0.12 + (i % 3) * 0.07,
  phase: i * 1.1,
}));
const fx = sparks();

function spawnFlier() {
  const book = pick(FLYING_BOOKS);
  const shelf = SHELF_MAP[book.shelf];
  flying.push({
    book,
    color: shelf.color,
    glow: shelf.glow,
    x: rnd(0.14, 0.86),
    y: rnd(0.36, 0.72),
    vx: rnd(-0.07, 0.07) || 0.04,
    vy: rnd(-0.04, 0.04),
    flap: rnd(0, 6),
  });
}
for (let i = 0; i < 6; i++) spawnFlier();

function shelfRects(w, hh) {
  const padX = Math.max(18, w * 0.04);
  const topY = Math.max(58, hh * 0.13);
  const gap = 8;
  const cols = 6;
  const sw = (w - padX * 2 - gap * (cols - 1)) / cols;
  const sh = Math.min(132, hh * 0.3);
  return SHELVES.map((s, i) => ({
    shelf: s,
    x: padX + i * (sw + gap),
    y: topY,
    w: sw,
    h: sh,
  }));
}

function catchFlier(idx) {
  const item = flying[idx];
  if (!item) return;
  caughtBook = item;
  flying.splice(idx, 1);
  if (flying.length < 5) spawnFlier();
  sfx('page');
  fx.burst(item.x * W, item.y * H, { n: 12, colours: [item.glow, '#ffe885'], shapes: ['star'] });
  renderTip();
  renderBody();
}

function shelveCaught(shelfId) {
  if (!caughtBook) {
    sfx('tap');
    toast('Tap a fluttering winged book first to catch it!');
    return;
  }
  const target = SHELF_MAP[shelfId];
  if (caughtBook.book.shelf === shelfId) {
    shelvedCount++;
    streak++;
    stars += streak >= 3 ? 3 : 2;
    save.set('shelvedCount', shelvedCount);
    save.set('stars', stars);
    score('magic-library', stars).catch(() => null);
    sfx('magic');
    const rects = shelfRects(W, H);
    const r = rects.find((x) => x.shelf.id === shelfId);
    if (r) {
      swooping.push({
        sx: W * 0.5, sy: H * 0.78,
        tx: r.x + r.w / 2, ty: r.y + r.h / 2,
        p: 0, color: target.color, glow: target.glow,
      });
      fx.burst(r.x + r.w / 2, r.y + r.h / 2, { n: 18, colours: [target.glow, '#ffd566', '#fff'], shapes: ['star'] });
    }
    toast(`Shelved “${caughtBook.book.title}” under ${target.name}! (${streak > 1 ? `${streak}x Streak!` : '+2 ★'})`);
    caughtBook = null;
    if (flying.length < 6) spawnFlier();
    renderTop();
    renderTip();
    renderBody();
  } else {
    streak = 0;
    sfx('bad');
    toast(`Hmm, check the clue — that book belongs on the ${SHELF_MAP[caughtBook.book.shelf].name} shelf!`);
  }
}

function serveTea() {
  const v = VISITORS[visitorIdx];
  const rightBase = teaBase === v.base;
  const rightSweet = teaSweet === v.sweet;
  const rightGarnish = teaGarnish === v.garnish;

  if (rightBase && rightSweet && rightGarnish) {
    if (!servedVisitors.includes(v.id)) {
      servedVisitors.push(v.id);
      save.set('servedVisitors', servedVisitors);
    }
    stars += 4;
    save.set('stars', stars);
    score('magic-library', stars).catch(() => null);
    teaSteam = 2.6;
    sfx('fill');
    setTimeout(() => sfx('chime'), 220);
    sound.win();
    fx.burst(W * 0.5, H * 0.65, { n: 24, colours: ['#ffd566', '#9d6bff', '#8ef5c4'], shapes: ['heart', 'star'] });
    toast(`${v.name} sips happily: “Pure liquid cosiness!” (+4 ★)`);
    visitorIdx = (visitorIdx + 1) % VISITORS.length;
    renderTop();
    renderBody();
  } else {
    sfx('bad');
    const hints = [];
    if (!rightBase) hints.push('tea leaf');
    if (!rightSweet) hints.push('sweetener');
    if (!rightGarnish) hints.push('garnish');
    toast(`${v.name} sniffs the steam — check the ${hints.join(' & ')}!`);
  }
}

async function keepBookCover() {
  sfx('stamp');
  const cv = h('canvas', { width: 320, height: 320 });
  const c = cv.getContext('2d');
  const bg = c.createRadialGradient(160, 140, 20, 160, 160, 200);
  bg.addColorStop(0, '#3a246b');
  bg.addColorStop(1, '#180f30');
  c.fillStyle = bg;
  c.fillRect(0, 0, 320, 320);
  drawEmbossedCover(c, coverCfg, 160, 152, 184, 240);
  const thumb = cv.toDataURL('image/png');
  await keep('magicbook', {
    title: coverCfg.title || 'Enchanted Volume',
    thumb,
    data: { ...coverCfg },
  });
}

async function openBookCover() {
  const m = await openMade('magicbook');
  if (!m?.data) return;
  coverCfg = { ...coverCfg, ...m.data };
  tab = 'cover';
  sfx('page');
  renderTabs();
  renderBody();
}

// ---------------- Layout ----------------
const topBar = h('div', { class: 'ml-top' });
const tipEl = h('div', { class: 'ml-tip' });
const stageEl = h('div', { class: 'ml-stage' }, topBar, tipEl);
const tabsEl = h('div', { class: 'ml-tabs' });
const bodyEl = h('div', { class: 'ml-body' });
const panelEl = h('aside', { class: 'ml-panel' }, tabsEl, bodyEl);
$('#main').append(h('div', { class: 'ml-shell' }, stageEl, panelEl));

function renderTop() {
  topBar.replaceChildren(
    h('span', { class: 'ml-pill' }, h('b', `★ ${stars}`), 'Library Stars'),
    h('span', { class: 'ml-pill' }, h('b', String(shelvedCount)), 'Books Shelved'),
    h('span', { class: 'ml-pill' }, h('b', `${servedVisitors.length}/12`), 'Teas Served'),
  );
}

function renderTip() {
  if (tab === 'books') {
    if (caughtBook) {
      tipEl.replaceChildren(
        h('span', `Caught “${caughtBook.book.title}” — tap its glowing shelf!`),
      );
    } else {
      tipEl.replaceChildren(
        h('span', 'Tap any flying book fluttering through the library!'),
        button('Catch a Book', () => { if (flying.length) catchFlier(0); }, { class: 'btn' }),
      );
    }
  } else if (tab === 'tea') {
    tipEl.replaceChildren(h('span', `${VISITORS[visitorIdx].name} is waiting at the cosy tea counter!`));
  } else {
    tipEl.replaceChildren(h('span', 'Live preview of your custom embossed enchanted book cover!'));
  }
}

function renderTabs() {
  tabsEl.replaceChildren(
    ...[
      ['books', 'Flying Books'],
      ['tea', 'Tea Counter'],
      ['cover', 'Emboss Cover'],
    ].map(([id, label]) =>
      button(label, () => { tab = id; sfx('page'); renderTabs(); renderTip(); renderBody(); }, { 'aria-pressed': String(tab === id) })
    ),
  );
}

function renderBody() {
  if (tab === 'books') {
    bodyEl.replaceChildren(
      caughtBook
        ? h('div', { class: 'ml-card', style: `border-color:${caughtBook.glow}` },
            h('h3', caughtBook.book.title),
            h('p', `“${caughtBook.book.clue}”`),
            h('small', { style: 'opacity:.78' }, 'Send this book to its matching glowing shelf:'),
          )
        : h('div', { class: 'ml-card' },
            h('h3', 'Winged Books Are Loose!'),
            h('p', 'Tap a fluttering book in the air (or press Catch a Book) to read its clue, then return it to the matching glowing shelf.'),
          ),
      h('div', { class: 'shelf-grid' },
        ...SHELVES.map((s) =>
          h('button', {
            type: 'button',
            class: 'shelf-btn',
            style: `background:${s.color}`,
            onclick: () => shelveCaught(s.id),
          }, s.name, h('small', s.hint))
        ),
      ),
    );
    return;
  }

  if (tab === 'tea') {
    const v = VISITORS[visitorIdx];
    const done = servedVisitors.includes(v.id);
    bodyEl.replaceChildren(
      h('div', { class: 'ml-card' },
        h('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:6px' },
          h('h3', `${v.name} · ${v.kind}${done ? ' ✓' : ''}`),
          button('Next Visitor', () => { visitorIdx = (visitorIdx + 1) % VISITORS.length; sfx('door'); renderTip(); renderBody(); }, { class: 'btn soft', style: 'min-height:32px;font-size:.76rem;padding:.15em .6em' }),
        ),
        h('p', `“${v.ask}”`),
      ),
      h('div', { class: 'ml-card' },
        h('strong', '1. Herbal Tea Leaf'),
        h('div', { class: 'tea-row' },
          ...TEA_BASES.map((b) => h('button', {
            type: 'button', class: 'tea-btn', 'aria-pressed': String(teaBase === b.id),
            onclick: () => { teaBase = b.id; sfx('tick'); renderBody(); },
          }, b.name)),
        ),
        h('strong', '2. Sweet Drizzle'),
        h('div', { class: 'tea-row' },
          ...TEA_SWEETS.map((s) => h('button', {
            type: 'button', class: 'tea-btn', 'aria-pressed': String(teaSweet === s.id),
            onclick: () => { teaSweet = s.id; sfx('pop'); renderBody(); },
          }, s.name)),
        ),
        h('strong', '3. Magic Garnish'),
        h('div', { class: 'tea-row' },
          ...TEA_GARNISH.map((g) => h('button', {
            type: 'button', class: 'tea-btn', 'aria-pressed': String(teaGarnish === g.id),
            onclick: () => { teaGarnish = g.id; sfx('sparkle'); renderBody(); },
          }, g.name)),
        ),
        button('Steep & Serve Steaming Cup', serveTea, { class: 'btn tea-serve' }),
      ),
    );
    return;
  }

  // Emboss Cover tab
  const titleInput = h('input', {
    class: 'title-in',
    value: coverCfg.title,
    maxlength: 22,
    placeholder: 'Title of your enchanted book...',
    oninput: (e) => { coverCfg.title = e.target.value; },
  });

  bodyEl.replaceChildren(
    h('div', { class: 'ml-card' },
      h('h3', 'Emboss Your Enchanted Volume'),
      titleInput,
      h('strong', 'Leather Cloth Colour'),
      h('div', { class: 'sw-grid' },
        ...COVER_COLORS.map((col) => h('button', {
          type: 'button', class: 'sw-dot', title: col.name,
          style: `background:${col.hex}`,
          'aria-pressed': String(coverCfg.coverHex === col.hex),
          onclick: () => { coverCfg.coverHex = col.hex; sfx('tap'); renderBody(); },
        })),
      ),
      h('strong', 'Embossed Foil'),
      h('div', { class: 'sw-grid' },
        ...FOIL_COLORS.map((col) => h('button', {
          type: 'button', class: 'sw-dot', title: col.name,
          style: `background:${col.hex}`,
          'aria-pressed': String(coverCfg.foilHex === col.hex),
          onclick: () => { coverCfg.foilHex = col.hex; sfx('twinkle'); renderBody(); },
        })),
      ),
      h('strong', 'Arcane Emblem'),
      h('div', { class: 'tea-row' },
        ...EMBLEMS.map((em) => h('button', {
          type: 'button', class: 'tea-btn', 'aria-pressed': String(coverCfg.emblem === em.id),
          onclick: () => { coverCfg.emblem = em.id; sfx('magic'); renderBody(); },
        }, em.name)),
      ),
      h('div', { class: 'cov-actions' },
        button('Keep Volume', keepBookCover, { class: 'btn keep' }),
        button('My Volumes', openBookCover, { class: 'btn soft' }),
      ),
    ),
  );
}

// ---------------- Live Floating Bookshop Canvas ----------------
function drawLibrary(c, w, hh, dt) {
  W = w; H = hh;
  t += dt;
  if (teaSteam > 0) teaSteam = Math.max(0, teaSteam - dt);

  // Starry twilight vault sky
  const bg = c.createLinearGradient(0, 0, 0, hh);
  bg.addColorStop(0, '#171030');
  bg.addColorStop(0.55, '#2b1c4f');
  bg.addColorStop(1, '#3b243e');
  c.fillStyle = bg;
  c.fillRect(0, 0, w, hh);

  // Twinkling stars in arched skylight
  for (let i = 0; i < 28; i++) {
    const sx = ((i * 137) % 100) / 100 * w;
    const sy = ((i * 71) % 34) / 100 * hh;
    const alpha = 0.4 + 0.5 * Math.sin(t * 2 + i);
    c.fillStyle = `rgba(255, 240, 185, ${alpha.toFixed(2)})`;
    c.beginPath(); c.arc(sx, sy, (i % 3) + 1.1, 0, 7); c.fill();
  }

  // If Emboss Cover mode, show large spotlighted cover crafting table!
  if (tab === 'cover') {
    const glow = c.createRadialGradient(w / 2, hh * 0.48, 24, w / 2, hh * 0.48, Math.min(w, hh) * 0.55);
    glow.addColorStop(0, 'rgba(255, 219, 130, 0.25)');
    glow.addColorStop(1, 'rgba(255, 219, 130, 0)');
    c.fillStyle = glow;
    c.fillRect(0, 0, w, hh);
    const sc = Math.min((w - 60) / 220, (hh - 130) / 290, 1.25);
    drawEmbossedCover(c, coverCfg, w / 2, hh * 0.48, 190 * sc, 248 * sc);
    fx.draw(c, dt);
    return;
  }

  // 6 glowing arched bookshelves along the back wall
  const rects = shelfRects(w, hh);
  for (const r of rects) {
    c.save();
    // Wooden arch shelf
    c.fillStyle = '#4a2b1c';
    c.strokeStyle = r.shelf.glow;
    c.lineWidth = caughtBook ? 2.6 : 1.5;
    c.beginPath();
    c.roundRect(r.x, r.y, r.w, r.h, [18, 18, 6, 6]);
    c.fill(); c.stroke();

    // Glowing inner aura
    const g = c.createLinearGradient(r.x, r.y, r.x, r.y + r.h);
    g.addColorStop(0, r.shelf.glow + '55');
    g.addColorStop(1, r.shelf.color + '22');
    c.fillStyle = g;
    c.beginPath();
    c.roundRect(r.x + 4, r.y + 4, r.w - 8, r.h - 8, [14, 14, 4, 4]);
    c.fill();

    // Tiny rows of books on each shelf
    for (let row = 0; row < 3; row++) {
      const sy = r.y + 28 + row * (r.h - 36) / 3;
      c.fillStyle = '#693c26';
      c.fillRect(r.x + 5, sy + 14, r.w - 10, 4);
      for (let b = 0; b < 4; b++) {
        const bx = r.x + 8 + b * ((r.w - 18) / 4);
        c.fillStyle = b % 2 === 0 ? r.shelf.color : r.shelf.glow;
        c.fillRect(bx, sy, Math.max(5, (r.w - 26) / 4), 14);
      }
    }

    // Shelf banner label
    c.fillStyle = '#fff8e8';
    c.font = `bold ${w < 500 ? 9 : 11}px sans-serif`;
    c.textAlign = 'center';
    c.fillText(r.shelf.name, r.x + r.w / 2, r.y + 15);
    c.restore();
  }

  // Floating candles bobbing softly
  for (const ca of candles) {
    const cx = ca.x * w;
    const cy = ca.y * hh + (calm ? 0 : Math.sin(t * 1.8 + ca.phase) * 5);
    c.fillStyle = '#fff5dc';
    c.fillRect(cx - 3, cy, 6, 16);
    c.fillStyle = '#ffd559';
    c.beginPath(); c.ellipse(cx, cy - 4, 3.5, 6, 0, 0, 7); c.fill();
    c.fillStyle = 'rgba(255, 220, 120, 0.25)';
    c.beginPath(); c.arc(cx, cy - 4, 14, 0, 7); c.fill();
  }

  // Warm library wooden floor
  c.fillStyle = '#472a1e';
  c.fillRect(0, hh * 0.72, w, hh * 0.28);

  // If Tea tab: draw cozy tea counter & current visitor front-and-centre!
  if (tab === 'tea') {
    const v = VISITORS[visitorIdx];
    const cx = w * 0.5;
    const cy = hh * 0.62;
    drawVisitorAvatar(c, v, cx, cy - 26, 46, t);

    // Oak tea counter
    c.fillStyle = '#874e2b';
    c.strokeStyle = '#3b1e0d';
    c.lineWidth = 3;
    c.beginPath();
    c.roundRect(cx - 130, cy + 16, 260, 56, 12);
    c.fill(); c.stroke();

    // Steaming porcelain teacup
    const baseObj = TEA_BASES.find((b) => b.id === teaBase) ?? TEA_BASES[0];
    c.fillStyle = '#fffaf2';
    c.beginPath(); c.arc(cx, cy + 14, 24, 0, Math.PI); c.fill(); c.stroke();
    c.fillStyle = baseObj.color;
    c.beginPath(); c.ellipse(cx, cy + 14, 22, 7, 0, 0, 7); c.fill();
    // Rising cosy steam wisps
    for (let i = 0; i < 3; i++) {
      const sy = cy - 4 - ((t * 24 + i * 16) % 36);
      c.strokeStyle = `rgba(255, 248, 232, ${teaSteam > 0 ? 0.85 : 0.45})`;
      c.lineWidth = 2.2;
      c.beginPath();
      c.moveTo(cx - 10 + i * 10, sy + 10);
      c.quadraticCurveTo(cx - 4 + i * 10, sy, cx - 10 + i * 10, sy - 8);
      c.stroke();
    }
  } else {
    // Update and draw winged flying books!
    for (const f of flying) {
      if (!calm) {
        f.x += f.vx * dt;
        f.y += f.vy * dt;
        if (f.x < 0.1 || f.x > 0.9) f.vx *= -1;
        if (f.y < 0.44 || f.y > 0.72) f.vy *= -1;
        f.flap += dt * 7;
      }
      const bx = f.x * w;
      const by = f.y * hh + Math.sin(f.flap * 0.5) * 4;
      const wingY = Math.sin(f.flap) * 11;

      c.save();
      c.translate(bx, by);
      // Soft halo
      c.fillStyle = f.glow + '44';
      c.beginPath(); c.arc(0, 0, 26, 0, 7); c.fill();
      // Flapping wings/pages
      c.fillStyle = '#fff9eb';
      c.strokeStyle = f.color;
      c.lineWidth = 2.4;
      c.beginPath();
      c.moveTo(0, 4); c.quadraticCurveTo(-18, -14 + wingY, -28, wingY); c.lineTo(-16, 10); c.closePath();
      c.moveTo(0, 4); c.quadraticCurveTo(18, -14 + wingY, 28, wingY); c.lineTo(16, 10); c.closePath();
      c.fill(); c.stroke();
      // Spine
      c.fillStyle = f.color;
      c.beginPath(); c.roundRect(-5, -4, 10, 14, 3); c.fill();
      c.restore();
    }

    // Swooping shelved books animation
    swooping = swooping.filter((sw) => (sw.p += dt * 2.2) < 1);
    for (const sw of swooping) {
      const px = sw.sx + (sw.tx - sw.sx) * sw.p;
      const py = sw.sy + (sw.ty - sw.sy) * sw.p - Math.sin(sw.p * Math.PI) * 55;
      c.fillStyle = sw.glow;
      c.beginPath(); c.arc(px, py, 10 * (1 - sw.p * 0.4), 0, 7); c.fill();
    }

    // Wooden reading lectern at bottom centre
    const lx = w * 0.5, ly = hh * 0.79;
    c.fillStyle = '#7a4524';
    c.beginPath(); c.roundRect(lx - 54, ly - 16, 108, 28, 8); c.fill();
    if (caughtBook) {
      c.fillStyle = caughtBook.glow + '55';
      c.beginPath(); c.ellipse(lx, ly - 20, 44, 18, 0, 0, 7); c.fill();
      c.fillStyle = '#fff8e8';
      c.strokeStyle = caughtBook.color;
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(lx, ly - 16); c.lineTo(lx - 32, ly - 26); c.lineTo(lx - 26, ly - 8); c.lineTo(lx, ly - 2);
      c.lineTo(lx + 26, ly - 8); c.lineTo(lx + 32, ly - 26); c.closePath();
      c.fill(); c.stroke();
    }
  }

  fx.draw(c, dt);
}

const S = stage(stageEl, drawLibrary);
S.canvas.addEventListener('pointerdown', (e) => {
  if (tab !== 'books') return;
  const r = S.canvas.getBoundingClientRect();
  const px = e.clientX - r.left;
  const py = e.clientY - r.top;

  // First check clicking a glowing shelf if a book is caught
  if (caughtBook) {
    const rects = shelfRects(W, H);
    for (const sr of rects) {
      if (px >= sr.x && px <= sr.x + sr.w && py >= sr.y && py <= sr.y + sr.h) {
        shelveCaught(sr.shelf.id);
        return;
      }
    }
  }

  // Otherwise check catching a fluttering book!
  let hit = -1;
  let best = 44;
  flying.forEach((f, i) => {
    const d = Math.hypot(px - f.x * W, py - f.y * H);
    if (d < best) { best = d; hit = i; }
  });
  if (hit >= 0) catchFlier(hit);
});

renderTop();
renderTabs();
renderTip();
renderBody();
