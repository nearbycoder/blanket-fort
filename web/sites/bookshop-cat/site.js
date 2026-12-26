import { h, $, ready, stage, button, save, sound, score, toast, rnd, pick, shuffle, clamp, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { TOPICS, BOOKS, BOOK_MAP, READERS, DECORATIONS } from './books.js';

await ready;

// Persistent Bookshop Progress
let stars = await save.get('stars', 0);
let helped = await save.get('helped', []); // reader IDs helped
let sortedCount = await save.get('sortedCount', 0);
let ownedDecos = await save.get('ownedDecos', ['lamp', 'teatray', 'rug']);
let placedDecos = await save.get('placedDecos', ['lamp', 'teatray', 'rug']);

let tab = 'recommend'; // recommend | cart | decor
let readerIdx = helped.length % READERS.length;
let shelfChoices = [];
let cartQueue = [];
let catHappy = 0;
let catPurrs = 0;
let t = 0;

// Raindrops on the leaded window panes
const raindrops = Array.from({ length: 38 }, () => ({
  x: rnd(205, 515),
  y: rnd(38, 225),
  vy: rnd(28, 65),
  len: rnd(7, 16),
}));

const fx = sparks();

function buildReaderChoices() {
  const r = READERS[readerIdx];
  const right = BOOK_MAP[r.answer];
  const others = shuffle(BOOKS.filter((b) => b.id !== right.id)).slice(0, 5);
  shelfChoices = shuffle([right, ...others]);
}
buildReaderChoices();

function refillCart() {
  cartQueue = shuffle([...BOOKS]).slice(0, 8);
}
refillCart();

function awardStars(n, msg) {
  stars += n;
  save.set('stars', stars);
  score('bookshop-cat', stars).catch(() => null);
  if (msg) toast(msg);
  renderTop();
}

// ---------------- Layout ----------------
const topBar = h('div', { class: 'bk-top' });
const tipBar = h('div', { class: 'bk-tip' }, 'Tap Marmalade the sleeping shop cat to pet her!');
const stageEl = h('div', { class: 'bk-stage' }, topBar, tipBar);
const tabsEl = h('div', { class: 'bk-tabs' });
const bodyEl = h('div', { class: 'bk-body' });
const panel = h('aside', { class: 'bk-panel' }, tabsEl, bodyEl);
$('#main').append(h('div', { class: 'bk-shell' }, stageEl, panel));

function renderTop() {
  topBar.replaceChildren(
    h('span', { class: 'bk-pill' }, h('b', `★ ${stars}`), 'Bookshop Stars'),
    h('span', { class: 'bk-pill' }, h('b', `${helped.length}/30`), 'Readers Helped'),
    h('span', { class: 'bk-pill' }, h('b', `${ownedDecos.length}/18`), 'Decor'),
  );
}

function renderTabs() {
  tabsEl.replaceChildren(
    ...[
      ['recommend', 'Recommend'],
      ['cart', 'Sort Cart'],
      ['decor', `Decor (${ownedDecos.length}/18)`],
    ].map(([id, label]) =>
      button(label, () => { tab = id; sfx('page'); renderTabs(); renderBody(); }, { 'aria-pressed': String(tab === id) })
    ),
  );
}

function renderBody() {
  if (tab === 'recommend') {
    const reader = READERS[readerIdx];
    const done = helped.includes(reader.id);
    bodyEl.replaceChildren(
      h('div', { class: 'reader-card' },
        h('div', { class: 'reader-head' },
          h('div', { class: 'reader-badge', style: `background:${reader.color}` }, reader.name[0]),
          h('div', { style: 'flex:1' },
            h('strong', `${reader.name} `),
            h('small', { style: 'opacity:.75' }, `Reader #${readerIdx + 1}/30${done ? ' ✓' : ''}`),
          ),
          button('Next Reader', () => {
            readerIdx = (readerIdx + 1) % READERS.length;
            buildReaderChoices();
            sfx('door');
            renderBody();
          }, { class: 'btn soft', style: 'min-height:34px;font-size:.78rem;padding:.2em .65em' }),
        ),
        h('p', { class: 'reader-quote' }, `“${reader.ask}”`),
        h('small', { style: 'opacity:.78' }, 'Pick the matching story from your shelves below:'),
      ),
      h('div', { class: 'shelf-grid' },
        ...shelfChoices.map((book) => {
          const top = TOPICS[book.topic];
          return h('button', {
            type: 'button', class: 'book-btn', style: `--spine:${top.color}`,
            onclick: () => pickRecommendation(book),
          },
            h('span', { class: 'topic-tag' }, top.name),
            h('strong', book.title),
            h('small', book.blurb),
          );
        }),
      ),
    );
    return;
  }

  if (tab === 'cart') {
    if (!cartQueue.length) refillCart();
    const current = cartQueue[0];
    const top = TOPICS[current.topic];
    bodyEl.replaceChildren(
      h('div', { class: 'cart-stack' },
        h('small', { style: 'font-weight:700;opacity:.78' }, `Returned Book Cart · ${cartQueue.length} left on cart · ${sortedCount} shelved total`),
        h('div', { class: 'cart-book', style: `background:${top.color}` },
          h('div', { style: 'font-size:.98rem' }, current.title),
          h('small', { style: 'opacity:.92;font-weight:400' }, current.blurb),
        ),
        h('small', 'Tap the matching colour & topic shelf bay to shelve this book!'),
      ),
      h('div', { class: 'bay-grid' },
        ...Object.entries(TOPICS).map(([topicId, info]) =>
          h('button', {
            type: 'button', class: 'bay-btn', style: `background:${info.color}`,
            onclick: () => shelveCartBook(topicId),
          }, `${info.name} Shelf`)
        ),
      ),
    );
    return;
  }

  // Decor tab (18 cosy bookshop decorations!)
  bodyEl.replaceChildren(
    h('div', { class: 'deco-grid' },
      ...DECORATIONS.map((d) => {
        const owned = ownedDecos.includes(d.id);
        const placed = placedDecos.includes(d.id);
        return h('div', { class: 'deco-item' + (owned ? ' owned' : '') },
          h('b', d.name),
          h('small', d.blurb),
          owned
            ? button(placed ? 'In Shop ✓' : 'Place in Shop', () => {
              if (placed) placedDecos = placedDecos.filter((x) => x !== d.id);
              else placedDecos.push(d.id);
              save.set('placedDecos', placedDecos);
              sfx('piece-place');
              renderBody();
            }, { class: placed ? 'btn soft' : 'btn', style: 'min-height:34px;font-size:.78rem' })
            : button(`Unlock ★ ${d.cost}`, () => {
              if (stars < d.cost) { sfx('bad'); toast(`Need ★ ${d.cost} Stars — recommend books, sort the cart or pet Marmalade!`); return; }
              stars -= d.cost;
              ownedDecos.push(d.id);
              placedDecos.push(d.id);
              save.set('stars', stars);
              save.set('ownedDecos', ownedDecos);
              save.set('placedDecos', placedDecos);
              sound.win();
              toast(`Unlocked ${d.name} for your Cosy Bookshop!`);
              renderTop(); renderTabs(); renderBody();
            }, { class: 'btn', style: 'min-height:34px;font-size:.78rem' }),
        );
      }),
    ),
  );
}

function pickRecommendation(book) {
  const reader = READERS[readerIdx];
  if (book.id === reader.answer) {
    if (!helped.includes(reader.id)) {
      helped.push(reader.id);
      save.set('helped', helped);
    }
    sfx('good');
    setTimeout(() => sfx('page'), 160);
    catHappy = 2.4;
    fx.burst(360, 290, { n: 18, shapes: ['star', 'heart'], colours: ['#ffd43b', '#ff8a8a', '#7ce6a8'] });
    awardStars(3, `${reader.name} beamed: “Just what I wanted!” (+3 ★)`);
    readerIdx = (readerIdx + 1) % READERS.length;
    buildReaderChoices();
    renderBody();
  } else {
    const wanted = BOOK_MAP[reader.answer];
    sfx('bad');
    toast(`Almost! ${reader.name} is looking for a ${TOPICS[wanted.topic].name} story.`);
  }
}

function shelveCartBook(topicId) {
  const current = cartQueue[0];
  if (!current) return;
  if (current.topic === topicId) {
    cartQueue.shift();
    sortedCount++;
    save.set('sortedCount', sortedCount);
    sfx('piece-place');
    fx.burst(360, 250, { n: 12, shapes: ['star'], colours: ['#ffd43b', '#ffe6a8'] });
    if (!cartQueue.length) {
      sound.win();
      awardStars(4, 'Whole book cart shelved neatly! (+4 ★ Bonus!)');
      refillCart();
    } else {
      awardStars(1, null);
    }
    renderBody();
  } else {
    sfx('bump');
    toast(`Check the book's colour — that one belongs on the ${TOPICS[current.topic].name} shelf!`);
  }
}

// ---------------- Live Rainy-Day Bookshop Canvas ----------------
const ROOM_W = 720;
const ROOM_H = 480;
let sc = 1, ox = 0, oy = 0;

function drawBookshop(c, w, hh, dt) {
  t += dt;
  if (catHappy > 0) catHappy = Math.max(0, catHappy - dt);

  sc = Math.min(w / ROOM_W, hh / ROOM_H);
  ox = (w - ROOM_W * sc) / 2;
  oy = (hh - ROOM_H * sc) / 2;

  c.fillStyle = '#2b1c14'; c.fillRect(0, 0, w, hh);

  c.save();
  c.translate(ox, oy);
  c.scale(sc, sc);

  const has = (id) => placedDecos.includes(id);

  // Warm wood-panelled interior walls & floor
  c.fillStyle = '#5c3b28'; c.fillRect(0, 0, ROOM_W, 340);
  c.fillStyle = '#734a31'; c.fillRect(0, 340, ROOM_W, 140);
  c.strokeStyle = '#593722'; c.lineWidth = 2;
  for (let y = 365; y < ROOM_H; y += 26) { c.beginPath(); c.moveTo(0, y); c.lineTo(ROOM_W, y); c.stroke(); }

  // Rainy blue twilight window!
  const wx = 200, wy = 36, ww = 320, wh = 192;
  const sky = c.createLinearGradient(0, wy, 0, wy + wh);
  sky.addColorStop(0, '#2a4166');
  sky.addColorStop(1, '#4d6f96');
  c.fillStyle = sky;
  c.beginPath(); c.roundRect(wx, wy, ww, wh, 12); c.fill();

  // Stained-glass arch decoration
  if (has('stainedglass')) {
    const segs = ['#e85d75', '#ffd166', '#4cc994', '#5ca4f5', '#c77dff'];
    segs.forEach((col, i) => {
      c.fillStyle = col + 'aa';
      c.fillRect(wx + i * (ww / 5), wy, ww / 5, 28);
    });
  }

  // Animated rain streaks gliding down glass panes!
  c.strokeStyle = 'rgba(205, 232, 255, 0.55)';
  c.lineWidth = 2;
  c.lineCap = 'round';
  for (const r of raindrops) {
    if (!calm) {
      r.y += r.vy * dt;
      r.x -= r.vy * 0.12 * dt;
      if (r.y > wy + wh - 6) { r.y = wy + 4; r.x = rnd(wx + 8, wx + ww - 8); }
    }
    c.beginPath(); c.moveTo(r.x, r.y); c.lineTo(r.x - 2, r.y + r.len); c.stroke();
  }

  // Window mullions & wooden frame
  c.strokeStyle = '#3b2417'; c.lineWidth = 7;
  c.beginPath(); c.roundRect(wx, wy, ww, wh, 12); c.stroke();
  c.lineWidth = 4;
  c.beginPath();
  c.moveTo(wx + ww / 2, wy); c.lineTo(wx + ww / 2, wy + wh);
  c.moveTo(wx, wy + wh / 2); c.lineTo(wx + ww, wy + wh / 2);
  c.stroke();

  // Warm ambient glow from fairy lights / lamps
  if (has('fairylights')) {
    c.strokeStyle = '#6b4a2b'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(wx - 10, wy + 12); c.quadraticCurveTo(wx + ww / 2, wy + 34, wx + ww + 10, wy + 12); c.stroke();
    for (let i = 0; i < 11; i++) {
      const lx = wx + 10 + i * 30;
      const ly = wy + 16 + Math.sin((i / 10) * Math.PI) * 14;
      const pulse = calm ? 1 : 0.75 + 0.25 * Math.sin(t * 3.5 + i);
      c.fillStyle = `rgba(255, 230, 128, ${pulse * 0.35})`;
      c.beginPath(); c.arc(lx, ly, 11, 0, 7); c.fill();
      c.fillStyle = '#fff0a6';
      c.beginPath(); c.arc(lx, ly, 3.6, 0, 7); c.fill();
    }
  }

  // Tall left & right wooden bookshelves packed with colourful books!
  const drawShelf = (sx) => {
    c.fillStyle = '#472c1c'; c.strokeStyle = '#2b1910'; c.lineWidth = 3;
    c.beginPath(); c.roundRect(sx, 32, 166, 308, 6); c.fill(); c.stroke();
    const cols = ['#d94e5a', '#3f5194', '#3d8c52', '#c97a2b', '#6b4ba8', '#2c8a8a', '#e09f3e'];
    for (let row = 0; row < 4; row++) {
      const sy = 96 + row * 68;
      c.fillStyle = '#6b4228'; c.fillRect(sx + 6, sy, 154, 8);
      for (let b = 0; b < 9; b++) {
        const bh = 38 + ((row * 5 + b * 7) % 16);
        c.fillStyle = cols[(row * 3 + b) % cols.length];
        c.fillRect(sx + 10 + b * 16, sy - bh, 13, bh);
        c.fillStyle = '#fff5e055';
        c.fillRect(sx + 12 + b * 16, sy - bh + 5, 9, 3);
      }
    }
  };
  drawShelf(16);
  drawShelf(538);

  // Optional 18 Bookshop Decorations!
  if (has('ivy')) {
    c.fillStyle = '#3f9152';
    for (let i = 0; i < 8; i++) {
      c.beginPath(); c.ellipse(38 + i * 16, 36 + (i % 3) * 10, 8, 5, 0.4, 0, 7); c.fill();
      c.beginPath(); c.ellipse(558 + i * 16, 36 + ((i + 1) % 3) * 10, 8, 5, -0.4, 0, 7); c.fill();
    }
  }
  if (has('ladder')) {
    c.strokeStyle = '#b57b42'; c.lineWidth = 5;
    c.beginPath(); c.moveTo(148, 44); c.lineTo(124, 344); c.moveTo(176, 44); c.lineTo(152, 344); c.stroke();
    c.lineWidth = 3;
    for (let i = 0; i < 6; i++) {
      const ly = 85 + i * 44;
      c.beginPath(); c.moveTo(146 - i * 3.5, ly); c.lineTo(174 - i * 3.5, ly); c.stroke();
    }
  }
  if (has('hearth')) {
    c.fillStyle = '#7a4532'; c.beginPath(); c.roundRect(216, 242, 92, 98, 8); c.fill();
    c.fillStyle = '#24140e'; c.beginPath(); c.roundRect(232, 268, 60, 72, 16); c.fill();
    const fl = calm ? 0 : Math.sin(t * 9) * 3;
    c.fillStyle = '#ff8c2b'; c.beginPath(); c.arc(262, 326, 18 + fl * 0.4, Math.PI, 0); c.fill();
    c.fillStyle = '#ffe066'; c.beginPath(); c.arc(262, 330, 10 - fl * 0.3, Math.PI, 0); c.fill();
  }
  if (has('clock')) {
    c.fillStyle = '#9e6234'; c.strokeStyle = '#3b2010'; c.lineWidth = 2;
    c.beginPath(); c.roundRect(500, 16, 36, 42, 6); c.fill(); c.stroke();
    c.fillStyle = '#fff5e0'; c.beginPath(); c.arc(518, 37, 11, 0, 7); c.fill();
    c.strokeStyle = '#3b2010'; c.beginPath(); c.moveTo(518, 37); c.lineTo(518, 29); c.moveTo(518, 37); c.lineTo(525, 37); c.stroke();
  }
  if (has('owlprint')) {
    c.fillStyle = '#d4a654'; c.fillRect(172, 16, 30, 36);
    c.fillStyle = '#fff5e0'; c.fillRect(176, 20, 22, 28);
    c.fillStyle = '#8d5b3e'; c.beginPath(); c.arc(187, 34, 7, 0, 7); c.fill();
  }
  if (has('telescope')) {
    c.strokeStyle = '#d4a654'; c.lineWidth = 6; c.lineCap = 'round';
    c.beginPath(); c.moveTo(452, 222); c.lineTo(488, 198); c.stroke();
    c.strokeStyle = '#6b4228'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(466, 212); c.lineTo(454, 244); c.moveTo(466, 212); c.lineTo(478, 244); c.stroke();
  }
  if (has('terrarium')) {
    c.fillStyle = '#c8f2e866'; c.strokeStyle = '#ffffffaa'; c.lineWidth = 2;
    c.beginPath(); c.arc(240, 220, 15, 0, 7); c.fill(); c.stroke();
    c.fillStyle = '#48a860'; c.beginPath(); c.arc(240, 225, 9, Math.PI, 0); c.fill();
  }
  if (has('ship')) {
    c.fillStyle = '#b8e8ff88'; c.strokeStyle = '#ffffffaa'; c.lineWidth = 2;
    c.beginPath(); c.roundRect(354, 218, 42, 18, 9); c.fill(); c.stroke();
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(375, 220); c.lineTo(375, 232); c.lineTo(384, 228); c.closePath(); c.fill();
  }
  if (has('rug')) {
    c.fillStyle = '#b5434c'; c.strokeStyle = '#f2c97d'; c.lineWidth = 4;
    c.beginPath(); c.ellipse(360, 425, 165, 38, 0, 0, 7); c.fill(); c.stroke();
    c.fillStyle = '#d96b52'; c.beginPath(); c.ellipse(360, 425, 110, 22, 0, 0, 7); c.fill();
  }
  if (has('armchair')) {
    c.fillStyle = '#2d7a5e'; c.strokeStyle = '#194534'; c.lineWidth = 2.5;
    c.beginPath(); c.roundRect(575, 295, 98, 86, 16); c.fill(); c.stroke();
    c.fillStyle = '#3b9976'; c.beginPath(); c.roundRect(588, 336, 72, 34, 10); c.fill();
  }
  if (has('maps')) {
    c.fillStyle = '#b57b42'; c.fillRect(525, 315, 26, 44);
    c.fillStyle = '#f7e6c4';
    c.fillRect(528, 292, 8, 28); c.fillRect(538, 296, 8, 24);
  }

  // Cosy Bookshop Wooden Counter (centre)
  c.fillStyle = '#8c5835'; c.strokeStyle = '#3b2112'; c.lineWidth = 3;
  c.beginPath(); c.roundRect(212, 288, 296, 92, 10); c.fill(); c.stroke();
  c.fillStyle = '#a86e44'; c.fillRect(204, 280, 312, 16); c.strokeRect(204, 280, 312, 16);

  // Countertop decorations
  if (has('lamp')) {
    const glow = c.createRadialGradient(252, 255, 6, 252, 260, 75);
    glow.addColorStop(0, 'rgba(255, 232, 140, 0.45)');
    glow.addColorStop(1, 'rgba(255, 232, 140, 0)');
    c.fillStyle = glow; c.beginPath(); c.arc(252, 260, 75, 0, 7); c.fill();
    c.fillStyle = '#d4a654'; c.fillRect(248, 254, 8, 26); c.beginPath(); c.ellipse(252, 280, 14, 4, 0, 0, 7); c.fill();
    c.fillStyle = '#3c8f62'; c.beginPath(); c.moveTo(234, 256); c.lineTo(270, 256); c.lineTo(262, 238); c.lineTo(242, 238); c.closePath(); c.fill();
  }
  if (has('teatray')) {
    c.fillStyle = '#e8d4b4'; c.beginPath(); c.ellipse(455, 280, 26, 6, 0, 0, 7); c.fill();
    c.fillStyle = '#ff8599'; c.beginPath(); c.arc(448, 270, 10, 0, 7); c.fill();
    c.fillStyle = '#fff5e6'; c.fillRect(462, 268, 12, 10);
    if (!calm) {
      c.strokeStyle = '#ffffff88'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(468, 264); c.quadraticCurveTo(464 + Math.sin(t * 3) * 4, 254, 469, 246); c.stroke();
    }
  }
  if (has('globe')) {
    c.fillStyle = '#4ea8d4'; c.beginPath(); c.arc(492, 260, 15, 0, 7); c.fill();
    c.fillStyle = '#6ec278'; c.beginPath(); c.arc(488, 256, 6, 0, 7); c.arc(497, 263, 5, 0, 7); c.fill();
    c.strokeStyle = '#d4a654'; c.lineWidth = 2.5;
    c.beginPath(); c.arc(492, 260, 18, -0.8, 2.2); c.stroke();
  }
  if (has('typewriter')) {
    c.fillStyle = '#47555e'; c.beginPath(); c.roundRect(280, 260, 38, 20, 4); c.fill();
    c.fillStyle = '#fff8ec'; c.fillRect(288, 246, 22, 16);
  }
  if (has('catbasket')) {
    c.fillStyle = '#d49a6a'; c.strokeStyle = '#5c381c'; c.lineWidth = 2;
    c.beginPath(); c.ellipse(360, 284, 44, 14, 0, 0, 7); c.fill(); c.stroke();
  }

  // Marmalade the Purring Shop Cat (curled up on the warm counter!)
  drawShopCat(c, 360, 270);

  fx.draw(c, dt);
  c.restore();
}

function drawShopCat(c, cx, cy) {
  c.save();
  c.translate(cx, cy);
  const breathe = calm ? 0 : Math.sin(t * 2.4) * 1.4;
  // Curled ginger tabby body
  c.fillStyle = '#f29544'; c.strokeStyle = '#4a2816'; c.lineWidth = 2.2;
  c.beginPath(); c.ellipse(4, 4, 28, 16 + breathe * 0.4, 0, 0, 7); c.fill(); c.stroke();
  // Soft tabby stripes
  c.strokeStyle = '#c96b22'; c.lineWidth = 3;
  c.beginPath(); c.moveTo(-4, -9); c.lineTo(-2, -1); c.moveTo(6, -10); c.lineTo(8, -1); c.moveTo(16, -8); c.lineTo(17, 0); c.stroke();
  // Tail flicking gently
  c.strokeStyle = '#f29544'; c.lineWidth = 7; c.lineCap = 'round';
  const tw = calm ? 0 : Math.sin(t * (catHappy > 0 ? 10 : 2.5)) * 7;
  c.beginPath(); c.moveTo(28, 6); c.quadraticCurveTo(42, 4 + tw, 38, -10 + tw); c.stroke();
  // Head
  c.fillStyle = '#f29544'; c.strokeStyle = '#4a2816'; c.lineWidth = 2;
  c.beginPath(); c.moveTo(-25, -8); c.lineTo(-22, -21); c.lineTo(-14, -12); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-5, -12); c.lineTo(0, -21); c.lineTo(3, -8); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.arc(-11, -3, 13, 0, 7); c.fill(); c.stroke();
  // Happy squinted or sleepy eyes
  c.strokeStyle = '#4a2816'; c.lineWidth = 2;
  if (catHappy > 0) {
    c.beginPath(); c.arc(-16, -4, 3, Math.PI, 0); c.stroke();
    c.beginPath(); c.arc(-6, -4, 3, Math.PI, 0); c.stroke();
  } else {
    c.beginPath(); c.arc(-16, -3, 3, 0, Math.PI); c.stroke();
    c.beginPath(); c.arc(-6, -3, 3, 0, Math.PI); c.stroke();
  }
  c.fillStyle = '#ff8a9b'; c.beginPath(); c.arc(-11, 1, 2.2, 0, 7); c.fill();

  if (catHappy > 0 && !calm) {
    c.fillStyle = '#ff758f'; c.font = '700 14px system-ui,sans-serif'; c.textAlign = 'center';
    c.fillText('purr~ ♥', 0, -24 - (2.4 - catHappy) * 5);
  }
  c.restore();
}

const S = stage(stageEl, drawBookshop);

S.canvas.addEventListener('pointerdown', (e) => {
  const r = S.canvas.getBoundingClientRect();
  const rx = (e.clientX - r.left - ox) / sc;
  const ry = (e.clientY - r.top - oy) / sc;
  if (Math.hypot(rx - 360, ry - 270) < 55) {
    catHappy = 2.6;
    catPurrs++;
    sfx('cat', { vol: 0.45, rate: rnd(0.92, 1.12) });
    fx.burst(360, 250, { n: 10, shapes: ['heart'], colours: ['#ff758f', '#ffd43b'] });
    if (catPurrs % 3 === 1) {
      awardStars(1, null);
      fx.words(360, 232, '+1 ★ Purr!', '#ffd43b', 16);
    }
  }
});

renderTop();
renderTabs();
renderBody();
