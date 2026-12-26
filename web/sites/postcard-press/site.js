import { h, $, ready, button, save, keep, open as openMade, api, toast, oops, sure, sound, calm, pick, clamp, beforeSleep } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { BORDERS, GREETINGS, STARTER_NOTES, DESTINATIONS, DEST_MAP, drawDestination, STICKERS, STICKER_MAP, drawSticker, STAMPS, STAMP_MAP, drawPostageStamp } from './data.js';

await ready;
const main = $('#main');

const CW = 600, CH = 400;

// Restore saved draft
const saved = await save.get('draft', null);
let destId = saved?.destId && DEST_MAP[saved.destId] ? saved.destId : 'alpine-express';
let borderId = saved?.borderId ?? 'airmail';
let greeting = saved?.greeting ?? 'GREETINGS FROM';
let showBanner = saved?.showBanner ?? true;
let placed = Array.isArray(saved?.placed) ? saved.placed : [
  { id: 'stampbadge', x: 0.14, y: 0.2, scale: 1.05, rot: -0.15 },
];
let stampId = saved?.stampId && STAMP_MAP[saved.stampId] ? saved.stampId : 'red-biplane';
let postmarked = !!saved?.postmarked;
let postmarkAngle = saved?.postmarkAngle ?? -0.14;
let toName = saved?.toName ?? 'My Best Friend';
let toAddr = saved?.toAddr ?? 'Blanket Fort Lane\nPillow Castle';
let message = saved?.message ?? 'Wish you were here! The view is amazing!';

let flipped = false;
let sideTab = 'places'; // places | stickers | border | back
let selectedIdx = -1;
let past = [];
let currentId = null;
let currentTitle = '';

// Autosave
let saveTimer = null;
function store() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(flush, 700);
}
function flush() {
  clearTimeout(saveTimer);
  return save.set('draft', { destId, borderId, greeting, showBanner, placed, stampId, postmarked, postmarkAngle, toName, toAddr, message });
}
beforeSleep(flush);
addEventListener('pagehide', flush);

function remember() {
  past.push({
    destId, borderId, greeting, showBanner,
    placed: placed.map((p) => ({ ...p })),
    stampId, postmarked,
  });
  if (past.length > 30) past.shift();
}
function undo() {
  const p = past.pop();
  if (!p) return toast('Nothing to undo yet.');
  destId = p.destId;
  borderId = p.borderId;
  greeting = p.greeting;
  showBanner = p.showBanner;
  placed = p.placed;
  stampId = p.stampId;
  postmarked = p.postmarked;
  selectedIdx = -1;
  sfx('undo');
  redrawBoth();
  renderSide();
  renderStickerBar();
  store();
}

// Build DOM
const topBar = h('div', { class: 'top-bar' });
const frontCanvas = h('canvas', { width: CW, height: CH });
const backCanvas = h('canvas', { width: CW, height: CH });
const cardFlip = h('div', { class: 'card-flip' },
  h('div', { class: 'card-face front' }, frontCanvas),
  h('div', { class: 'card-face back' }, backCanvas)
);
const cardStage = h('div', { class: 'card-stage' }, cardFlip);
const stickerBar = h('div', { class: 'sticker-bar', hidden: true });
const hintPill = h('div', { class: 'hint-pill' }, 'Pick a destination, add travel stickers, then flip to stamp & mail!');
const view = h('div', { class: 'view' }, topBar, cardStage, stickerBar, hintPill);
const tabsEl = h('div', { class: 'tabs' });
const wellEl = h('div', { class: 'well' });
const footEl = h('div', { class: 'foot' });
const side = h('aside', { class: 'side' }, tabsEl, wellEl, footEl);
main.append(h('div', { class: 'studio' }, view, side));

const fCtx = frontCanvas.getContext('2d');
const bCtx = backCanvas.getContext('2d');

// Render Postcard Front
function renderFront(ctx = fCtx, w = CW, h = CH, showSel = true) {
  const dest = DEST_MAP[destId] ?? DESTINATIONS[0];
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#fff8ea';
  ctx.fillRect(0, 0, w, h);

  // Border framing geometry
  const pad = borderId === 'polaroid' ? 18 : 20;
  const botPad = borderId === 'polaroid' ? 58 : 20;

  // Decorative outer border styles
  if (borderId === 'airmail') {
    ctx.save();
    for (let i = -h; i < w + h; i += 28) {
      ctx.fillStyle = (Math.floor(i / 28) % 2 === 0) ? '#d9453b' : '#2d68b8';
      ctx.beginPath();
      ctx.moveTo(i, 0); ctx.lineTo(i + 14, 0); ctx.lineTo(i - h + 14, h); ctx.lineTo(i - h, h);
      ctx.fill();
    }
    ctx.fillStyle = '#fff8ea';
    ctx.fillRect(11, 11, w - 22, h - 22);
    ctx.restore();
  } else if (borderId === 'gold') {
    ctx.strokeStyle = '#d49a35';
    ctx.lineWidth = 6;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.strokeStyle = '#f2cc6b';
    ctx.lineWidth = 2;
    ctx.strokeRect(15, 15, w - 30, h - 30);
  } else if (borderId === 'scallop') {
    ctx.fillStyle = '#f2d9b8';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#fff8ea';
    for (let x = 10; x < w; x += 20) {
      ctx.beginPath(); ctx.arc(x, 12, 8, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(x, h - 12, 8, 0, Math.PI * 2); ctx.fill();
    }
    for (let y = 10; y < h; y += 20) {
      ctx.beginPath(); ctx.arc(12, y, 8, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(w - 12, y, 8, 0, Math.PI * 2); ctx.fill();
    }
  } else if (borderId === 'stamp') {
    ctx.fillStyle = '#d9c5a9';
    for (let x = 8; x < w; x += 16) {
      ctx.beginPath(); ctx.arc(x, 0, 5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(x, h, 5, 0, Math.PI * 2); ctx.fill();
    }
    for (let y = 8; y < h; y += 16) {
      ctx.beginPath(); ctx.arc(0, y, 5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(w, y, 5, 0, Math.PI * 2); ctx.fill();
    }
  }

  // Destination illustration inside frame
  const ix = pad, iy = pad, iw = w - pad * 2, ih = h - pad - botPad;
  drawDestination(ctx, dest, ix, iy, iw, ih);

  // Subtle vintage print paper grain + vignette
  ctx.save();
  ctx.strokeStyle = 'rgba(40,20,10,0.22)';
  ctx.lineWidth = 2;
  ctx.strokeRect(ix, iy, iw, ih);
  ctx.restore();

  // Vintage Travel Poster Banner
  if (showBanner) {
    ctx.save();
    if (borderId === 'polaroid') {
      ctx.fillStyle = '#382218';
      ctx.font = 'bold 26px "Bagel Fat One", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`${greeting} ${dest.name.toUpperCase()}`, w * 0.5, h - 22);
    } else {
      ctx.textAlign = 'center';
      // Small cursive-feel top tag
      ctx.fillStyle = '#fffdf5';
      ctx.shadowColor = 'rgba(15,8,4,0.65)';
      ctx.shadowBlur = 6;
      ctx.font = 'bold 16px sans-serif';
      ctx.fillText(greeting, w * 0.5, iy + ih - 54);

      // Big chunky vintage postcard destination letters!
      ctx.font = '900 38px "Bagel Fat One", sans-serif';
      ctx.lineWidth = 6;
      ctx.strokeStyle = '#2d1810';
      ctx.strokeText(dest.name.toUpperCase(), w * 0.5, iy + ih - 18);
      ctx.fillStyle = '#ffd96b';
      ctx.fillText(dest.name.toUpperCase(), w * 0.5, iy + ih - 18);
    }
    ctx.restore();
  }

  // Placed travel stickers
  placed.forEach((p, idx) => {
    const stk = STICKER_MAP[p.id];
    if (!stk) return;
    ctx.save();
    ctx.translate(p.x * w, p.y * h);
    ctx.rotate(p.rot ?? 0);
    const rad = 28 * (p.scale ?? 1) * (w / CW);
    drawSticker(ctx, stk, rad);
    if (showSel && idx === selectedIdx) {
      ctx.strokeStyle = '#ffd66b';
      ctx.lineWidth = 3;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.arc(0, 0, rad + 6, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  });
}

// Render Postcard Back (Message + Address + Postage Stamp + Circular Ink Postmark!)
function renderBack(ctx = bCtx, w = CW, h = CH) {
  const dest = DEST_MAP[destId] ?? DESTINATIONS[0];
  const stamp = STAMP_MAP[stampId] ?? STAMPS[0];
  ctx.clearRect(0, 0, w, h);

  // Warm vintage cream cardstock
  ctx.fillStyle = '#fcf4e3';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#d9c5a3';
  ctx.lineWidth = 3;
  ctx.strokeRect(12, 12, w - 24, h - 24);

  // Top "POST CARD" vintage header
  ctx.fillStyle = '#5c3c2e';
  ctx.font = '900 22px "Bagel Fat One", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('POST CARD', w * 0.5, 44);
  ctx.font = '700 10px sans-serif';
  ctx.fillStyle = '#8c6d58';
  ctx.fillText('BLANKET FORT AIR MAIL • CORRESPONDENCE & ADDRESS', w * 0.5, 60);

  // Center vertical divider line
  ctx.strokeStyle = '#c4ab89';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(w * 0.52, 74);
  ctx.lineTo(w * 0.52, h - 28);
  ctx.stroke();

  // Left side: Message lines & handwritten-feel message text
  ctx.strokeStyle = '#e3d3b8';
  ctx.lineWidth = 1.5;
  for (let row = 0; row < 7; row++) {
    const ly = 115 + row * 36;
    ctx.beginPath();
    ctx.moveTo(32, ly);
    ctx.lineTo(w * 0.49, ly);
    ctx.stroke();
  }
  ctx.fillStyle = '#2d3b66';
  ctx.font = '600 17px Andika, sans-serif';
  ctx.textAlign = 'left';
  wrapLines(ctx, message || 'Write your cosy postcard message…', 34, 108, w * 0.43, 36, 7);

  // Right side: To & Address lines
  ctx.strokeStyle = '#c4ab89';
  ctx.lineWidth = 1.8;
  for (let row = 0; row < 4; row++) {
    const ly = 225 + row * 40;
    ctx.beginPath();
    ctx.moveTo(w * 0.56, ly);
    ctx.lineTo(w - 30, ly);
    ctx.stroke();
  }
  ctx.fillStyle = '#382218';
  ctx.font = '700 18px Andika, sans-serif';
  ctx.fillText(toName || 'To: A Friend', w * 0.57, 218);
  ctx.font = '500 16px Andika, sans-serif';
  const addrLines = (toAddr || '').split('\n').slice(0, 3);
  addrLines.forEach((ln, idx) => ctx.fillText(ln, w * 0.57, 258 + idx * 40));

  // Top-right Perforated Postage Stamp Box
  const sx = w - 108, sy = 76, sw = 78, sh = 94;
  ctx.strokeStyle = '#bfa684';
  ctx.setLineDash([4, 3]);
  ctx.strokeRect(sx - 3, sy - 3, sw + 6, sh + 6);
  ctx.setLineDash([]);
  drawPostageStamp(ctx, stamp, sx, sy, sw, sh);

  // Circular Inked Postmark & Wavy Cancellation Lines!
  if (postmarked) {
    ctx.save();
    ctx.translate(sx - 18, sy + 42);
    ctx.rotate(postmarkAngle);
    ctx.strokeStyle = 'rgba(42,35,62,0.72)';
    ctx.fillStyle = 'rgba(42,35,62,0.78)';
    ctx.lineWidth = 2.4;

    // Outer & inner postmark rings
    ctx.beginPath(); ctx.arc(0, 0, 36, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, 26, 0, Math.PI * 2); ctx.stroke();

    // Destination & fort date inside postmark
    ctx.font = 'bold 8px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(dest.name.toUpperCase().slice(0, 13), 0, -11);
    ctx.font = 'bold 10px sans-serif';
    const d = new Date();
    const dateStr = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }).toUpperCase();
    ctx.fillText(dateStr, 0, 4);
    ctx.font = 'bold 7.5px sans-serif';
    ctx.fillText('FORT POST', 0, 16);

    // Wavy postal cancellation lines across the stamp
    ctx.lineWidth = 2;
    for (let row = -1; row <= 1; row++) {
      ctx.beginPath();
      for (let x = 36; x <= 106; x += 4) {
        const y = row * 11 + Math.sin(x * 0.35) * 3.5;
        if (x === 36) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    ctx.restore();
  } else {
    // Helpful subtle hint to tap for postmark
    ctx.fillStyle = 'rgba(120,90,70,0.45)';
    ctx.font = '700 11px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Tap to stamp postmark!', sx - 20, sy + 114);
  }
}

function wrapLines(ctx, text, x, y, maxW, lineH, maxLines) {
  const words = text.replace(/\n/g, ' \n ').split(' ');
  let line = '', row = 0;
  for (const word of words) {
    if (word === '\n') {
      ctx.fillText(line.trim(), x, y + row * lineH);
      line = ''; row++;
      if (row >= maxLines) return;
      continue;
    }
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxW && line) {
      ctx.fillText(line, x, y + row * lineH);
      line = word; row++;
      if (row >= maxLines) return;
    } else {
      line = test;
    }
  }
  if (line && row < maxLines) ctx.fillText(line, x, y + row * lineH);
}

function redrawBoth() {
  renderFront();
  renderBack();
}

function stampPostmark() {
  remember();
  postmarked = true;
  postmarkAngle = -0.24 + Math.random() * 0.32;
  sfx('piece-place');
  if (!flipped) flipCard(true);
  renderBack();
  renderSide();
  toast('Postmark stamped! Ready for the mailbag.');
  store();
}

function flipCard(toBack = !flipped) {
  flipped = toBack;
  cardFlip.classList.toggle('flipped', flipped);
  selectedIdx = -1;
  sfx('page');
  renderTop();
  renderStickerBar();
  hintPill.textContent = flipped
    ? 'Tap the stamp corner to press a circular Postmark!'
    : 'Drag stickers around the front of your postcard!';
}

// Thumbnail & Keep/Open
function makeThumb() {
  const c = h('canvas', { width: 220, height: 147 });
  const ctx = c.getContext('2d');
  renderFront(ctx, 220, 147, false);
  return c.toDataURL('image/webp', 0.86);
}

async function keepPostcard() {
  const dest = DEST_MAP[destId];
  const res = await keep('postcard', {
    id: currentId,
    title: currentTitle || `Postcard from ${dest?.name ?? 'Blanket Fort'}`,
    thumb: makeThumb(),
    data: { destId, borderId, greeting, showBanner, placed, stampId, postmarked, postmarkAngle, toName, toAddr, message },
  });
  if (res) {
    currentId = res.id;
    currentTitle = res.title;
  }
}

function loadPostcard(item) {
  if (!item?.data) return;
  const d = item.data;
  if (d.destId && DEST_MAP[d.destId]) destId = d.destId;
  borderId = d.borderId ?? 'airmail';
  greeting = d.greeting ?? 'GREETINGS FROM';
  showBanner = d.showBanner ?? true;
  placed = Array.isArray(d.placed) ? d.placed : [];
  if (d.stampId && STAMP_MAP[d.stampId]) stampId = d.stampId;
  postmarked = !!d.postmarked;
  postmarkAngle = d.postmarkAngle ?? -0.14;
  toName = d.toName ?? '';
  toAddr = d.toAddr ?? '';
  message = d.message ?? '';
  currentId = item.id ?? null;
  currentTitle = item.title ?? '';
  selectedIdx = -1;
  sfx('open');
  redrawBoth();
  renderTop();
  renderSide();
  renderStickerBar();
  store();
}

async function openSaved() {
  const picked = await openMade('postcard');
  if (picked) loadPostcard(picked);
}

// Mini preview helpers
function destThumb(dest) {
  const c = h('canvas', { width: 120, height: 80 });
  drawDestination(c.getContext('2d'), dest, 0, 0, 120, 80);
  return c;
}
function stickerThumb(stk) {
  const c = h('canvas', { width: 42, height: 42 });
  const g = c.getContext('2d');
  g.translate(21, 21);
  drawSticker(g, stk, 18);
  return c;
}
function stampThumb(st) {
  const c = h('canvas', { width: 54, height: 66 });
  drawPostageStamp(c.getContext('2d'), st, 2, 2, 50, 62);
  return c;
}

// UI Renderers
function renderTop() {
  topBar.replaceChildren(
    button(flipped ? 'Flip to Front' : 'Flip to Back', () => flipCard(!flipped), { class: 'btn soft' }),
    button('Stamp Postmark', stampPostmark, { class: 'btn soft', 'aria-pressed': String(postmarked) }),
    button(showBanner ? 'Banner: On' : 'Banner: Off', () => {
      remember();
      showBanner = !showBanner;
      sfx('tick');
      renderFront();
      renderTop();
      store();
    }, { class: 'btn soft', 'aria-pressed': String(showBanner) }),
  );
}

function renderStickerBar() {
  const active = !flipped && selectedIdx >= 0 && placed[selectedIdx];
  stickerBar.hidden = !active;
  hintPill.hidden = !!active;
  if (!active) return;
  const p = placed[selectedIdx];
  stickerBar.replaceChildren(
    button('Smaller', () => { p.scale = clamp((p.scale ?? 1) - 0.2, 0.5, 2.2); sfx('tick'); renderFront(); store(); }, { class: 'btn' }),
    button('Bigger', () => { p.scale = clamp((p.scale ?? 1) + 0.2, 0.5, 2.2); sfx('tick'); renderFront(); store(); }, { class: 'btn' }),
    button('Tilt ↻', () => { p.rot = (p.rot ?? 0) + 0.25; sfx('tick'); renderFront(); store(); }, { class: 'btn' }),
    button('Remove', () => { remember(); placed.splice(selectedIdx, 1); selectedIdx = -1; sfx('snip'); renderFront(); renderStickerBar(); store(); }, { class: 'btn' }),
  );
}

function renderTabs() {
  tabsEl.replaceChildren(
    ...[
      ['places', '24 Places'],
      ['stickers', '36 Stickers'],
      ['border', 'Borders'],
      ['back', 'Back & Stamp'],
    ].map(([id, label]) =>
      button(label, () => {
        sideTab = id;
        if (id === 'back' && !flipped) flipCard(true);
        else if (id !== 'back' && flipped) flipCard(false);
        else sfx('tap');
        renderTabs();
        renderSide();
      }, { class: 'btn', 'aria-pressed': String(sideTab === id) })
    )
  );
}

function renderSide() {
  if (sideTab === 'places') {
    wellEl.replaceChildren(
      h('div', { class: 'sec' },
        h('h3', '24 Travel Destinations'),
        h('div', { class: 'dest-grid' }, DESTINATIONS.map((d) =>
          h('button', {
            class: 'dest-btn', type: 'button', 'aria-pressed': String(destId === d.id),
            onclick: () => {
              remember();
              destId = d.id;
              if (flipped) flipCard(false);
              sfx('pop');
              redrawBoth();
              renderSide();
              store();
            },
          }, destThumb(d), h('span', d.name))
        ))
      )
    );
  } else if (sideTab === 'stickers') {
    wellEl.replaceChildren(
      h('div', { class: 'sec' },
        h('h3', '36 Travel Stamps & Stickers'),
        h('p', 'Tap a sticker to pop it onto the front of your postcard, then drag it anywhere!'),
        h('div', { class: 'stk-grid' }, STICKERS.map((stk) =>
          h('button', {
            class: 'stk-btn', type: 'button', title: stk.name, 'aria-label': `Add ${stk.name}`,
            onclick: () => {
              remember();
              if (flipped) flipCard(false);
              placed.push({
                id: stk.id,
                x: 0.25 + Math.random() * 0.5,
                y: 0.22 + Math.random() * 0.45,
                scale: 1,
                rot: (Math.random() - 0.5) * 0.26,
              });
              selectedIdx = placed.length - 1;
              sfx('stamp');
              renderFront();
              renderStickerBar();
              store();
            },
          }, stickerThumb(stk), h('span', stk.name))
        ))
      )
    );
  } else if (sideTab === 'border') {
    wellEl.replaceChildren(
      h('div', { class: 'sec' },
        h('h3', 'Decorative Borders'),
        h('div', { class: 'opt-row' }, BORDERS.map((b) =>
          button(b.name, () => { remember(); borderId = b.id; sfx('tick'); renderFront(); renderSide(); store(); }, { class: 'btn', 'aria-pressed': String(borderId === b.id) })
        ))
      ),
      h('div', { class: 'sec' },
        h('h3', 'Vintage Banner Greeting'),
        h('div', { class: 'opt-row' }, GREETINGS.map((g) =>
          button(g, () => { remember(); greeting = g; showBanner = true; sfx('type-key'); renderFront(); renderTop(); renderSide(); store(); }, { class: 'btn', 'aria-pressed': String(greeting === g) })
        ))
      )
    );
  } else {
    const msgInput = h('textarea', { rows: 3, maxlength: 220, value: message, placeholder: 'Write a cosy postcard note…' });
    msgInput.addEventListener('input', () => { message = msgInput.value; renderBack(); store(); });
    const toInput = h('input', { maxlength: 40, value: toName, placeholder: 'To: Name' });
    toInput.addEventListener('input', () => { toName = toInput.value; renderBack(); store(); });
    const addrInput = h('textarea', { rows: 2, maxlength: 80, value: toAddr, placeholder: 'Fort address…' });
    addrInput.addEventListener('input', () => { toAddr = addrInput.value; renderBack(); store(); });

    wellEl.replaceChildren(
      h('div', { class: 'sec' },
        h('h3', 'Write Your Cosy Message'),
        h('label', { class: 'fld' }, 'Note', msgInput),
        h('div', { class: 'chips' }, STARTER_NOTES.map((n) =>
          h('button', { type: 'button', onclick: () => { message = n; msgInput.value = n; sfx('type-key'); renderBack(); store(); } }, n)
        )),
        h('label', { class: 'fld' }, 'To', toInput),
        h('label', { class: 'fld' }, 'Address', addrInput),
      ),
      h('div', { class: 'sec' },
        h('h3', '18 Collectible Postage Stamps'),
        h('div', { class: 'opt-row' },
          button(postmarked ? 'Re-Stamp Postmark' : 'Stamp Circular Postmark!', stampPostmark, { class: 'btn', 'aria-pressed': String(postmarked) }),
        ),
        h('div', { class: 'stamp-grid' }, STAMPS.map((st) =>
          h('button', {
            class: 'stamp-btn', type: 'button', 'aria-pressed': String(stampId === st.id),
            onclick: () => { remember(); stampId = st.id; sfx('stamp'); renderBack(); renderSide(); store(); },
          }, stampThumb(st), h('span', st.name))
        ))
      )
    );
  }
}

function renderFoot() {
  footEl.replaceChildren(
    button('Keep Postcard', keepPostcard, { class: 'btn go' }),
    button('My Postcards', openSaved, { class: 'btn soft' }),
    button('Undo', undo, { class: 'btn soft' }),
    button('Surprise Trip', () => {
      remember();
      destId = pick(DESTINATIONS).id;
      borderId = pick(BORDERS).id;
      stampId = pick(STAMPS).id;
      placed = [
        { id: pick(STICKERS).id, x: 0.16, y: 0.22, scale: 1, rot: -0.15 },
        { id: pick(STICKERS).id, x: 0.84, y: 0.24, scale: 1, rot: 0.14 },
      ];
      sfx('shuffle');
      redrawBoth();
      renderSide();
      store();
    }, { class: 'btn soft' }),
    button('Clear Stickers', async () => {
      if (!placed.length) return toast('No stickers on this postcard yet.');
      if (await sure('Clear all stickers?', 'Take off all stickers from the front of the postcard?', 'Clear stickers')) {
        remember();
        placed = [];
        selectedIdx = -1;
        sfx('whoosh');
        renderFront();
        renderStickerBar();
        store();
      }
    }, { class: 'btn soft' }),
  );
}

// Drag stickers on the front canvas
let draggingSticker = false;
function frontCoords(e) {
  const r = frontCanvas.getBoundingClientRect();
  return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height];
}

frontCanvas.addEventListener('pointerdown', (e) => {
  if (flipped) return;
  const [nx, ny] = frontCoords(e);
  let hit = -1;
  for (let i = placed.length - 1; i >= 0; i--) {
    const p = placed[i];
    const dist = Math.hypot((nx - p.x) * CW, (ny - p.y) * CH);
    if (dist <= 32 * (p.scale ?? 1)) { hit = i; break; }
  }
  selectedIdx = hit;
  if (hit >= 0) {
    remember();
    draggingSticker = true;
    frontCanvas.setPointerCapture(e.pointerId);
    sfx('pop', { vol: 0.4 });
  }
  renderFront();
  renderStickerBar();
});

frontCanvas.addEventListener('pointermove', (e) => {
  if (!draggingSticker || selectedIdx < 0) return;
  const [nx, ny] = frontCoords(e);
  placed[selectedIdx].x = clamp(nx, 0.06, 0.94);
  placed[selectedIdx].y = clamp(ny, 0.08, 0.92);
  renderFront();
});

for (const ev of ['pointerup', 'pointercancel']) {
  frontCanvas.addEventListener(ev, () => {
    if (draggingSticker) {
      draggingSticker = false;
      store();
    }
  });
}

// Tap back canvas stamp corner to press postmark directly!
backCanvas.addEventListener('pointerdown', (e) => {
  if (!flipped) return;
  const r = backCanvas.getBoundingClientRect();
  const nx = (e.clientX - r.left) / r.width;
  const ny = (e.clientY - r.top) / r.height;
  if (nx > 0.68 && ny < 0.52) stampPostmark();
});

redrawBoth();
renderTop();
renderTabs();
renderSide();
renderFoot();

const link = /^#open\/(\d+)/.exec(location.hash);
if (link) api(`made/${link[1]}`).then(loadPostcard, oops);
