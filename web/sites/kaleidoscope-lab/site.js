import { h, $, ready, stage, button, save, keep, open as openMade, api, toast, oops, sure, sound, calm, pick, clamp, beforeSleep } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { CHARM_GROUPS, CHARMS, CHARM_MAP, BACKLIGHTS, BACKLIGHT_MAP, PRESETS, PRESET_MAP, drawCharm } from './data.js';

await ready;
const main = $('#main');
const fx = sparks();

// Tumbling physics chamber (circle of radius CHAMBER_R centered at 0,0)
const CHAMBER_R = 112;
const chamberCanvas = document.createElement('canvas');
chamberCanvas.width = 260;
chamberCanvas.height = 260;
const chCtx = chamberCanvas.getContext('2d');

// Restore saved draft
const saved = await save.get('draft', null);
let mirrors = [4, 6, 8, 12].includes(saved?.mirrors) ? saved.mirrors : 8;
let backlightId = saved?.backlightId && BACKLIGHT_MAP[saved.backlightId] ? saved.backlightId : 'velvet';
let barrelAngle = typeof saved?.barrelAngle === 'number' ? saved.barrelAngle : 0.3;
let autoTurn = !calm && (saved?.autoTurn ?? false);
let peekChamber = false;
let sideTab = 'charms'; // charms | presets | scope
let charmGroup = 'all';
let activePreset = saved?.activePreset ?? 'royal';
let currentId = null;
let currentTitle = '';

// Live physics pieces: { id, x, y, vx, vy, rot, vr, scale }
let pieces = [];

function spawnPiece(charmId, jitter = true) {
  const ch = CHARM_MAP[charmId] ?? CHARMS[0];
  const ang = Math.random() * Math.PI * 2;
  const dist = Math.sqrt(Math.random()) * (CHAMBER_R - ch.r - 6);
  return {
    id: ch.id,
    x: Math.cos(ang) * dist,
    y: Math.sin(ang) * dist,
    vx: jitter ? (Math.random() - 0.5) * 90 : 0,
    vy: jitter ? (Math.random() - 0.5) * 90 : 0,
    rot: Math.random() * Math.PI * 2,
    vr: jitter ? (Math.random() - 0.5) * 4 : 0,
    scale: 0.88 + Math.random() * 0.28,
  };
}

function loadPreset(presetId, silent = false) {
  const pr = PRESET_MAP[presetId] ?? PRESETS[0];
  activePreset = pr.id;
  mirrors = pr.mirrors;
  backlightId = pr.back;
  pieces = pr.items.map((id) => spawnPiece(id, true));
  if (!silent) {
    sfx('sparkle');
    sfx('marble', { vol: 0.5 });
  }
  store();
}

// Autosave
let saveTimer = null;
function store() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(flush, 800);
}
function flush() {
  clearTimeout(saveTimer);
  return save.set('draft', {
    mirrors,
    backlightId,
    barrelAngle,
    autoTurn,
    activePreset,
    pieces: pieces.map((p) => ({ id: p.id, x: +p.x.toFixed(1), y: +p.y.toFixed(1), rot: +p.rot.toFixed(2), scale: +p.scale.toFixed(2) })),
  });
}
beforeSleep(flush);
addEventListener('pagehide', flush);

if (Array.isArray(saved?.pieces) && saved.pieces.length) {
  pieces = saved.pieces.filter((p) => CHARM_MAP[p.id]).map((p) => ({
    id: p.id,
    x: clamp(p.x ?? 0, -CHAMBER_R, CHAMBER_R),
    y: clamp(p.y ?? 0, -CHAMBER_R, CHAMBER_R),
    vx: 0, vy: 0,
    rot: p.rot ?? 0, vr: 0,
    scale: p.scale ?? 1,
  }));
} else {
  loadPreset('royal', true);
}

// Physics step for tumbling charms inside the rotating brass chamber
let lastClink = 0;
let flashAlpha = 0;

function stepPhysics(dt) {
  if (autoTurn && !draggingBarrel) {
    barrelAngle += dt * (calm ? 0.14 : 0.42);
  }
  // Gravity rotates in chamber coordinates opposite the brass barrel angle!
  const grav = 195;
  const gx = Math.sin(barrelAngle) * grav;
  const gy = Math.cos(barrelAngle) * grav;

  const damp = Math.pow(0.28, dt);
  const rotDamp = Math.pow(0.22, dt);
  let impactEnergy = 0;

  for (const p of pieces) {
    const ch = CHARM_MAP[p.id] ?? CHARMS[0];
    const r = ch.r * p.scale;
    p.vx = (p.vx + gx * dt) * damp;
    p.vy = (p.vy + gy * dt) * damp;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.rot += p.vr * dt;
    p.vr *= rotDamp;

    // Circular chamber wall bounce
    const dist = Math.hypot(p.x, p.y);
    const maxD = CHAMBER_R - r;
    if (dist > maxD && dist > 0.001) {
      const nx = p.x / dist, ny = p.y / dist;
      p.x = nx * maxD;
      p.y = ny * maxD;
      const vn = p.vx * nx + p.vy * ny;
      if (vn > 0) {
        p.vx -= 1.48 * vn * nx;
        p.vy -= 1.48 * vn * ny;
        p.vr += (p.vx * ny - p.vy * nx) * 0.025;
        impactEnergy = Math.max(impactEnergy, vn);
      }
    }
  }

  // Pairwise soft charm collisions
  for (let i = 0; i < pieces.length; i++) {
    const a = pieces[i];
    const ra = (CHARM_MAP[a.id]?.r ?? 14) * a.scale * 0.84;
    for (let j = i + 1; j < pieces.length; j++) {
      const b = pieces[j];
      const rb = (CHARM_MAP[b.id]?.r ?? 14) * b.scale * 0.84;
      const dx = b.x - a.x, dy = b.y - a.y;
      const minD = ra + rb;
      const d2 = dx * dx + dy * dy;
      if (d2 < minD * minD && d2 > 0.001) {
        const d = Math.sqrt(d2);
        const nx = dx / d, ny = dy / d;
        const overlap = (minD - d) * 0.5;
        a.x -= nx * overlap; a.y -= ny * overlap;
        b.x += nx * overlap; b.y += ny * overlap;
        const rvx = b.vx - a.vx, rvy = b.vy - a.vy;
        const vn = rvx * nx + rvy * ny;
        if (vn < 0) {
          const imp = -0.68 * vn;
          a.vx -= imp * nx; a.vy -= imp * ny;
          b.vx += imp * nx; b.vy += imp * ny;
          a.vr += (Math.random() - 0.5) * 0.9;
          b.vr += (Math.random() - 0.5) * 0.9;
          impactEnergy = Math.max(impactEnergy, -vn);
        }
      }
    }
  }

  // Gentle jewel clinking when charms tumble briskly
  const now = performance.now();
  if (impactEnergy > 75 && now - lastClink > 190) {
    lastClink = now;
    sfx('marble', { vol: clamp((impactEnergy - 60) / 380, 0.12, 0.42), rate: 0.88 + Math.random() * 0.34 });
  }
}

function shakeChamber() {
  for (const p of pieces) {
    const a = Math.random() * Math.PI * 2;
    const spd = 160 + Math.random() * 230;
    p.vx += Math.cos(a) * spd;
    p.vy += Math.sin(a) * spd;
    p.vr += (Math.random() - 0.5) * 11;
  }
  barrelAngle += (Math.random() - 0.5) * 0.65;
  sfx('shuffle', { vol: 0.55 });
  sfx('marble', { vol: 0.45 });
  if (!calm) fx.burst(W * 0.5, H * 0.5, { shapes: ['star'], n: 14 });
  store();
}

// Render live tumbling chamber to offscreen buffer
function renderChamberBuffer() {
  const bg = BACKLIGHT_MAP[backlightId]?.bg ?? '#0c0821';
  chCtx.clearRect(0, 0, 260, 260);
  chCtx.fillStyle = bg;
  chCtx.fillRect(0, 0, 260, 260);

  chCtx.save();
  chCtx.translate(130, 130);
  // Subtle stained shimmer halo in chamber center
  const glow = chCtx.createRadialGradient(0, 0, 10, 0, 0, CHAMBER_R);
  glow.addColorStop(0, backlightId === 'ivory' ? 'rgba(255,255,255,0.45)' : 'rgba(130,110,255,0.16)');
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  chCtx.fillStyle = glow;
  chCtx.beginPath();
  chCtx.arc(0, 0, CHAMBER_R, 0, Math.PI * 2);
  chCtx.fill();

  for (const p of pieces) {
    const ch = CHARM_MAP[p.id];
    if (!ch) continue;
    chCtx.save();
    chCtx.translate(p.x, p.y);
    chCtx.rotate(p.rot);
    drawCharm(chCtx, ch, ch.r * p.scale);
    chCtx.restore();
  }
  chCtx.restore();
}

// Render the complete mirrored kaleidoscope mandala into any (ctx, cx, cy, R)
function drawKaleidoscopeDisk(ctx, cx, cy, R, showPeek = false) {
  renderChamberBuffer();
  const bg = BACKLIGHT_MAP[backlightId]?.bg ?? '#0c0821';

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = bg;
  ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

  if (showPeek) {
    // Direct view of the tumbling charm tray rotated by barrelAngle
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(barrelAngle);
    const sc = R / CHAMBER_R;
    ctx.drawImage(chamberCanvas, -130 * sc, -130 * sc, 260 * sc, 260 * sc);
    ctx.restore();
  } else {
    // True dihedral N-mirror kaleidoscope reflections!
    const wedges = mirrors * 2;
    const alpha = Math.PI / mirrors;
    const sc = (R * 1.05) / CHAMBER_R;

    ctx.save();
    ctx.translate(cx, cy);
    for (let k = 0; k < wedges; k++) {
      ctx.save();
      ctx.rotate(k * alpha);
      if (k % 2 === 1) {
        ctx.rotate(alpha);
        ctx.scale(1, -1);
      }
      // Wedge clip with tiny 0.015 rad overlap to eliminate anti-alias seams
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, R + 2, -0.015, alpha + 0.015);
      ctx.closePath();
      ctx.clip();

      // Sample offset slightly from chamber center so charms sweep across the mirror apex!
      ctx.rotate(barrelAngle * 0.5);
      ctx.drawImage(chamberCanvas, -130 * sc * 0.72, -130 * sc * 0.72, 260 * sc, 260 * sc);
      ctx.restore();
    }
    ctx.restore();

    // Subtle glass optical sheen & inner mirror vignette
    const vig = ctx.createRadialGradient(cx, cy, R * 0.62, cx, cy, R);
    vig.addColorStop(0, 'rgba(255,255,255,0)');
    vig.addColorStop(1, 'rgba(8,4,22,0.38)');
    ctx.fillStyle = vig;
    ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
  }
  ctx.restore();
}

// Stage geometry
function scopeGeom(w, h) {
  const outerR = Math.min(w * 0.44, (h - 96) * 0.46, 240);
  const innerR = outerR * 0.84;
  return { cx: w * 0.5, cy: h * 0.52, outerR, innerR };
}

let V = null;
let W = 400, H = 400;
let draggingBarrel = false;
let prevDragAngle = 0;

function drawStage(ctx, w, h, dt) {
  W = w; H = h;
  stepPhysics(dt);

  ctx.clearRect(0, 0, w, h);
  const g = scopeGeom(w, h);

  // Velvet jeweller's mat aura behind brass tube
  const halo = ctx.createRadialGradient(g.cx, g.cy, g.innerR * 0.6, g.cx, g.cy, g.outerR * 1.4);
  halo.addColorStop(0, 'rgba(170,120,255,0.22)');
  halo.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, w, h);

  // Engraved Brass Barrel outer bezel!
  ctx.save();
  ctx.translate(g.cx, g.cy);
  ctx.rotate(barrelAngle);

  // Drop shadow
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.55)';
  ctx.shadowBlur = 24;
  ctx.beginPath();
  ctx.arc(0, 0, g.outerR, 0, Math.PI * 2);
  ctx.fillStyle = '#9e6b1d';
  ctx.fill();
  ctx.restore();

  // Metallic brass gradient ring
  const brass = ctx.createLinearGradient(-g.outerR, -g.outerR, g.outerR, g.outerR);
  brass.addColorStop(0, '#ffe394');
  brass.addColorStop(0.28, '#d49a35');
  brass.addColorStop(0.55, '#8c5a14');
  brass.addColorStop(0.8, '#e8b954');
  brass.addColorStop(1, '#7a4b0d');
  ctx.beginPath();
  ctx.arc(0, 0, g.outerR, 0, Math.PI * 2);
  ctx.fillStyle = brass;
  ctx.fill();

  // Knurled grip notches & decorative brass rivets around barrel
  const notches = 24;
  for (let i = 0; i < notches; i++) {
    const a = (i / notches) * Math.PI * 2;
    const x1 = Math.cos(a) * (g.innerR + 5);
    const y1 = Math.sin(a) * (g.innerR + 5);
    const x2 = Math.cos(a) * (g.outerR - 4);
    const y2 = Math.sin(a) * (g.outerR - 4);
    ctx.strokeStyle = i % 3 === 0 ? 'rgba(255,245,205,0.65)' : 'rgba(65,36,5,0.45)';
    ctx.lineWidth = i % 3 === 0 ? 2.5 : 1.6;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  }
  // Brass turn knob indicator
  ctx.fillStyle = '#fff3c4';
  ctx.strokeStyle = '#6b3f08';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, -(g.innerR + g.outerR) * 0.5, Math.max(5, (g.outerR - g.innerR) * 0.25), 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Inner dark brass lip
  ctx.beginPath();
  ctx.arc(g.cx, g.cy, g.innerR + 3, 0, Math.PI * 2);
  ctx.fillStyle = '#241608';
  ctx.fill();

  // Draw the live kaleidoscope image!
  drawKaleidoscopeDisk(ctx, g.cx, g.cy, g.innerR, peekChamber);

  // Subtle curved lens reflection arc
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(g.cx, g.cy, g.innerR - 9, -Math.PI * 0.78, -Math.PI * 0.42);
  ctx.stroke();
  ctx.restore();

  // Camera snapshot flash
  if (flashAlpha > 0.01) {
    ctx.fillStyle = `rgba(255,250,235,${flashAlpha.toFixed(2)})`;
    ctx.fillRect(0, 0, w, h);
    flashAlpha = Math.max(0, flashAlpha - dt * 2.8);
  }

  fx.draw(ctx, dt);
}

// Thumbnail & Keep/Open
function makeThumb() {
  const c = h('canvas', { width: 220, height: 220 });
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#181130';
  ctx.fillRect(0, 0, 220, 220);
  // Brass border ring
  ctx.beginPath();
  ctx.arc(110, 110, 102, 0, Math.PI * 2);
  ctx.fillStyle = '#d49a35';
  ctx.fill();
  drawKaleidoscopeDisk(ctx, 110, 110, 92, false);
  return c.toDataURL('image/webp', 0.86);
}

async function takeSnapshot() {
  sfx('camera');
  flashAlpha = calm ? 0 : 0.75;
  const pr = PRESET_MAP[activePreset];
  const res = await keep('kalscope', {
    id: currentId,
    title: currentTitle || `${mirrors}-Mirror ${pr?.name ?? 'Kaleidoscope'}`,
    thumb: makeThumb(),
    data: {
      mirrors,
      backlightId,
      barrelAngle,
      activePreset,
      pieces: pieces.map((p) => ({ id: p.id, x: +p.x.toFixed(1), y: +p.y.toFixed(1), rot: +p.rot.toFixed(2), scale: +p.scale.toFixed(2) })),
    },
  });
  if (res) {
    currentId = res.id;
    currentTitle = res.title;
  }
}

function loadSnapshot(item) {
  if (!item?.data) return;
  const d = item.data;
  if ([4, 6, 8, 12].includes(d.mirrors)) mirrors = d.mirrors;
  if (d.backlightId && BACKLIGHT_MAP[d.backlightId]) backlightId = d.backlightId;
  if (typeof d.barrelAngle === 'number') barrelAngle = d.barrelAngle;
  activePreset = d.activePreset ?? 'royal';
  if (Array.isArray(d.pieces)) {
    pieces = d.pieces.filter((p) => CHARM_MAP[p.id]).map((p) => ({
      id: p.id, x: p.x, y: p.y, vx: 0, vy: 0, rot: p.rot ?? 0, vr: 0, scale: p.scale ?? 1,
    }));
  }
  currentId = item.id ?? null;
  currentTitle = item.title ?? '';
  autoTurn = false;
  sfx('open');
  renderTop();
  renderSide();
  store();
}

async function openSaved() {
  const picked = await openMade('kalscope');
  if (picked) loadSnapshot(picked);
}

// Charm icon helper
function charmCanvas(ch, sz = 40) {
  const c = h('canvas', { width: sz, height: sz });
  const ctx = c.getContext('2d');
  ctx.translate(sz / 2, sz / 2);
  drawCharm(ctx, ch, sz * 0.36);
  return c;
}

// Build DOM
const topBar = h('div', { class: 'top-bar' });
const hintPill = h('div', { class: 'hint-pill' }, 'Drag the brass barrel to tumble charms, or press Shake!');
const view = h('div', { class: 'view' }, topBar, hintPill);
const tabsEl = h('div', { class: 'tabs' });
const wellEl = h('div', { class: 'well' });
const footEl = h('div', { class: 'foot' });
const side = h('aside', { class: 'side' }, tabsEl, wellEl, footEl);
main.append(h('div', { class: 'studio' }, view, side));

function renderTop() {
  topBar.replaceChildren(
    ...[4, 6, 8, 12].map((m) =>
      button(`${m} Mirrors`, () => {
        mirrors = m;
        sfx('chime', { rate: 0.8 + m * 0.04 });
        renderTop();
        store();
      }, { class: 'btn soft', 'aria-pressed': String(mirrors === m) })
    ),
    button(autoTurn ? 'Auto-Turn: On' : 'Auto-Turn', () => {
      autoTurn = !autoTurn;
      sfx('tick');
      renderTop();
      store();
    }, { class: 'btn soft', 'aria-pressed': String(autoTurn) }),
    button(peekChamber ? 'Back to Eyepiece' : 'Peek Chamber', () => {
      peekChamber = !peekChamber;
      sfx('whoosh', { vol: 0.45 });
      renderTop();
    }, { class: 'btn soft', 'aria-pressed': String(peekChamber) }),
  );
}

function renderTabs() {
  tabsEl.replaceChildren(
    ...[
      ['charms', '36 Charms'],
      ['presets', '8 Jewel Boxes'],
      ['scope', 'Scope & Light'],
    ].map(([id, label]) =>
      button(label, () => { sideTab = id; sfx('tap'); renderTabs(); renderSide(); }, { class: 'btn', 'aria-pressed': String(sideTab === id) })
    )
  );
}

function countById(id) {
  let n = 0;
  for (const p of pieces) if (p.id === id) n++;
  return n;
}

function renderSide() {
  if (sideTab === 'charms') {
    const shown = charmGroup === 'all' ? CHARMS : CHARMS.filter((c) => c.group === charmGroup);
    wellEl.replaceChildren(
      h('div', { class: 'sec' },
        h('h3', `Chamber Charms (${pieces.length}/32)`),
        h('p', 'Tap a charm to drop it into the tumbling chamber! Tap Remove Last or Clear to tidy up.'),
        h('div', { class: 'opt-row' },
          button('Remove Last', () => {
            if (!pieces.length) return toast('The chamber is empty!');
            pieces.pop();
            sfx('pop', { rate: 0.8 });
            renderSide();
            store();
          }, { class: 'btn' }),
          button('Empty Chamber', () => {
            pieces = [];
            sfx('whoosh');
            renderSide();
            store();
          }, { class: 'btn' }),
        )
      ),
      h('div', { class: 'sec' },
        h('div', { class: 'cat-row' }, CHARM_GROUPS.map((g) =>
          h('button', {
            class: 'cat-btn', type: 'button', 'aria-pressed': String(charmGroup === g.id),
            onclick: () => { charmGroup = g.id; sfx('tick'); renderSide(); },
          }, g.name)
        )),
        h('div', { class: 'charm-grid' }, shown.map((ch) => {
          const cnt = countById(ch.id);
          return h('button', {
            class: 'charm-btn', type: 'button', title: `Add ${ch.name}`, 'aria-label': `Add ${ch.name}`,
            onclick: () => {
              if (pieces.length >= 32) {
                pieces.shift();
              }
              pieces.push(spawnPiece(ch.id, true));
              sfx('marble', { vol: 0.45, rate: 0.9 + Math.random() * 0.35 });
              renderSide();
              store();
            },
          },
          charmCanvas(ch, 40),
          h('span', ch.name),
          cnt > 0 && h('i', { class: 'charm-count' }, String(cnt)));
        }))
      )
    );
  } else if (sideTab === 'presets') {
    wellEl.replaceChildren(
      h('div', { class: 'sec' },
        h('h3', '8 Curated Jewel Boxes'),
        h('p', 'Load a matching handful of gems, sequins, sea glass or petals!'),
        h('div', { class: 'preset-grid' }, PRESETS.map((pr) =>
          h('button', {
            class: 'preset-btn', type: 'button', 'aria-pressed': String(activePreset === pr.id),
            onclick: () => { loadPreset(pr.id); renderTop(); renderSide(); },
          },
          h('div', pr.name),
          h('div', { class: 'preset-dots' }, pr.dots.map((c) => h('i', { style: `background:${c}` }))))
        ))
      )
    );
  } else {
    wellEl.replaceChildren(
      h('div', { class: 'sec' },
        h('h3', 'Mirror Symmetry'),
        h('div', { class: 'opt-row' }, [4, 6, 8, 12].map((m) =>
          button(`${m}-Mirror`, () => { mirrors = m; sfx('chime'); renderTop(); renderSide(); store(); }, { class: 'btn', 'aria-pressed': String(mirrors === m) })
        ))
      ),
      h('div', { class: 'sec' },
        h('h3', 'Chamber Velvet Backdrop'),
        h('div', { class: 'opt-row' }, BACKLIGHTS.map((b) =>
          button(b.name, () => { backlightId = b.id; sfx('tap'); renderSide(); store(); }, {
            class: 'btn',
            'aria-pressed': String(backlightId === b.id),
          })
        ))
      ),
      h('div', { class: 'sec' },
        h('h3', 'Turn the Brass Barrel'),
        h('div', { class: 'opt-row' },
          button('↺ Turn Left', () => { barrelAngle -= 0.45; sfx('tick'); store(); }, { class: 'btn' }),
          button('↻ Turn Right', () => { barrelAngle += 0.45; sfx('tick'); store(); }, { class: 'btn' }),
          button('Shake!', shakeChamber, { class: 'btn' }),
        )
      )
    );
  }
}

function renderFoot() {
  footEl.replaceChildren(
    button('Snap Picture', takeSnapshot, { class: 'btn go' }),
    button('Shake!', shakeChamber, { class: 'btn soft' }),
    button('My Pictures', openSaved, { class: 'btn soft' }),
    button('Random Mix', () => {
      pieces = Array.from({ length: 14 }, () => spawnPiece(pick(CHARMS).id, true));
      activePreset = null;
      sfx('sparkle');
      renderSide();
      store();
    }, { class: 'btn soft' }),
  );
}

// Mount canvas & brass-barrel drag interaction
V = stage(view, drawStage);
const cv = V.canvas;
const pt = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };

cv.addEventListener('pointerdown', (e) => {
  const [x, y] = pt(e);
  const g = scopeGeom(W, H);
  draggingBarrel = true;
  prevDragAngle = Math.atan2(y - g.cy, x - g.cx);
  cv.setPointerCapture(e.pointerId);
});

cv.addEventListener('pointermove', (e) => {
  if (!draggingBarrel) return;
  const [x, y] = pt(e);
  const g = scopeGeom(W, H);
  const ang = Math.atan2(y - g.cy, x - g.cx);
  let delta = ang - prevDragAngle;
  if (delta > Math.PI) delta -= Math.PI * 2;
  if (delta < -Math.PI) delta += Math.PI * 2;
  prevDragAngle = ang;
  barrelAngle += delta;
  // Give charms a subtle swirl from turning the barrel
  for (const p of pieces) {
    p.vx += -p.y * delta * 2.4;
    p.vy += p.x * delta * 2.4;
  }
});

for (const ev of ['pointerup', 'pointercancel']) {
  cv.addEventListener(ev, () => {
    if (draggingBarrel) {
      draggingBarrel = false;
      store();
    }
  });
}

renderTop();
renderTabs();
renderSide();
renderFoot();

const link = /^#open\/(\d+)/.exec(location.hash);
if (link) api(`made/${link[1]}`).then(loadSnapshot, oops);
