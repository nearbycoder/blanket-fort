import { h, $, ready, stage, button, save, modal, sure, toast, sayButton, sound, clamp, calm, rnd, pick, beforeSleep } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { MARBLES, STARTERS, MISSION_CATS, MISSIONS } from './missions.js';

const me = await ready;
const main = $('#main');
const fx = sparks();
const myName = me?.me?.name || 'Fort Friend';

// Seed 3 cosy welcome marbles on first visit so the jar already shimmers!
const WELCOME = [
  { id: 'w1', text: 'Welcome to our family Kindness Jar! Tap any marble to read its note.', by: 'Glimmer', color: 'gold', date: 'First Sparkle' },
  { id: 'w2', text: "Today's happy thing: building a blanket fort together and sharing giggles.", by: 'Glimmer', color: 'ocean', date: 'First Sparkle' },
  { id: 'w3', text: 'Thank you for bringing warmth and kindness into our home every day.', by: 'Glimmer', color: 'rose', date: 'First Sparkle' },
];

const saved = await save.get('jar', null);
let notes = Array.isArray(saved?.notes) && saved.notes.length ? saved.notes : WELCOME.slice();
let doneMissions = new Set(Array.isArray(saved?.doneMissions) ? saved.doneMissions : []);

let sideTab = 'add'; // add | missions | read
let selectedColor = 'gold';
let missionCat = 'All';
let currentMission = pick(MISSIONS);

// Physics bodies for marbles in jar local space: jar interior X in [-96..96], Y in [-82..136]
let bodies = [];
let fireflies = [];
let jarShake = 0;
let shakeOffsetX = 0;
let shakeAngle = 0;
let t = 0;
let W = 400, H = 400;

function store() {
  return save.set('jar', { notes, doneMissions: [...doneMissions] });
}
beforeSleep(store);
addEventListener('pagehide', store);

function todayLabel() {
  return new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

function jarMetrics(w = W, hh = H) {
  const cx = w * 0.5;
  const cy = hh * 0.54;
  const s = Math.min((w - 36) / 300, (hh - 120) / 350, 1.24);
  return { cx, cy, s };
}

function marbleStyle(id) {
  return MARBLES.find((m) => m.id === id) ?? MARBLES[0];
}

// Create physics bodies for existing notes (packed gently at bottom of jar)
function initBodies() {
  bodies = notes.map((n, i) => ({
    noteId: n.id,
    color: n.color,
    x: ((i * 39) % 140) - 70 + rnd(-6, 6),
    y: 112 - Math.floor(i / 5) * 30 + rnd(-4, 4),
    vx: 0,
    vy: 0,
    r: 17.5,
    rot: rnd(0, 6.28),
  }));
}
initBodies();

// Spawn ambient fireflies
for (let i = 0; i < 16; i++) {
  fireflies.push({
    x: rnd(-140, 140),
    y: rnd(-140, 110),
    vx: rnd(-18, 18),
    vy: rnd(-18, 18),
    phase: rnd(0, 6.28),
    r: rnd(2.2, 4.2),
    boost: 0,
  });
}

function dropMarble(note) {
  notes.unshift(note);
  if (notes.length > 60) {
    const dropped = notes.pop();
    bodies = bodies.filter((b) => b.noteId !== dropped.id);
  }
  bodies.push({
    noteId: note.id,
    color: note.color,
    x: rnd(-34, 34),
    y: -148,
    vx: rnd(-38, 38),
    vy: 60,
    r: 17.5,
    rot: rnd(0, 6.28),
  });
  sfx('marble', { vol: 0.75 });
  setTimeout(() => sfx('sparkle', { vol: 0.5 }), 160);
  const { cx, cy, s } = jarMetrics();
  if (!calm) fx.burst(cx, cy - 110 * s, { shapes: ['star'], n: 16 });
  // Release a swirl of fireflies
  for (const f of fireflies) f.boost = 1;
  updateCount();
  renderSide();
  store();
}

function shakeJar() {
  jarShake = calm ? 0.25 : 1.0;
  sfx('marble', { vol: 0.65, rate: 0.95 });
  setTimeout(() => sfx('marble', { vol: 0.55, rate: 1.15 }), 110);
  setTimeout(() => sfx('twinkle', { vol: 0.5 }), 220);
  if (!calm) {
    for (const b of bodies) {
      b.vx += rnd(-290, 290);
      b.vy += rnd(-360, -140);
    }
    for (const f of fireflies) {
      f.boost = 1.4;
      f.vx = rnd(-95, 95);
      f.vy = rnd(-95, 95);
    }
    const { cx, cy } = jarMetrics();
    fx.burst(cx, cy, { shapes: ['star'], n: 18 });
  }
}

// ---------- Physics step inside the glass mason jar
function stepPhysics(dt) {
  const step = Math.min(dt, 0.033);
  if (jarShake > 0) {
    jarShake = Math.max(0, jarShake - step * 1.4);
    shakeOffsetX = calm ? 0 : Math.sin(t * 42) * 14 * jarShake;
    shakeAngle = calm ? 0 : Math.sin(t * 36) * 0.08 * jarShake;
  } else {
    shakeOffsetX = 0;
    shakeAngle = 0;
  }

  const grav = 680;
  for (const b of bodies) {
    b.vy += grav * step;
    b.x += b.vx * step;
    b.y += b.vy * step;
    b.vx *= 0.988;
    b.vy *= 0.988;
    b.rot += b.vx * step * 0.03;
  }

  // Soft marble-to-marble & jar wall collisions (3 passes for crisp stacking)
  for (let pass = 0; pass < 3; pass++) {
    for (let i = 0; i < bodies.length; i++) {
      const a = bodies[i];
      for (let j = i + 1; j < bodies.length; j++) {
        const b = bodies[j];
        const dx = b.x - a.x, dy = b.y - a.y;
        const dist = Math.hypot(dx, dy) || 0.001;
        const minD = a.r + b.r;
        if (dist < minD) {
          const ov = (minD - dist) * 0.5;
          const nx = dx / dist, ny = dy / dist;
          a.x -= nx * ov; a.y -= ny * ov;
          b.x += nx * ov; b.y += ny * ov;
          const rel = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
          if (rel < 0) {
            const imp = -rel * 0.62;
            a.vx -= imp * nx; a.vy -= imp * ny;
            b.vx += imp * nx; b.vy += imp * ny;
          }
        }
      }

      // Jar inner walls (narrower at neck y < -82, rounded bottom y > 105)
      const wallX = a.y < -88 ? 52 : a.y > 106 ? 96 - (a.y - 106) * 0.55 : 96;
      const maxX = Math.max(24, wallX - a.r);
      if (a.x < -maxX) { a.x = -maxX; a.vx = Math.abs(a.vx) * 0.48; }
      if (a.x > maxX) { a.x = maxX; a.vx = -Math.abs(a.vx) * 0.48; }
      if (a.y > 134 - a.r) {
        a.y = 134 - a.r;
        if (a.vy > 140) sfx('marble', { vol: 0.25, rate: 0.95 + rnd(0, 0.25) });
        a.vy = -Math.abs(a.vy) * 0.36;
        a.vx *= 0.9;
      }
      if (a.y < -155) { a.y = -155; a.vy = Math.abs(a.vy) * 0.3; }
    }
  }

  // Swirling fireflies!
  for (const f of fireflies) {
    f.boost = Math.max(0, f.boost - step * 0.6);
    if (!calm) {
      f.vx += Math.sin(t * 1.4 + f.phase) * 28 * step;
      f.vy += Math.cos(t * 1.2 + f.phase * 1.3) * 28 * step;
      f.vx *= 0.97; f.vy *= 0.97;
      f.x += f.vx * step;
      f.y += f.vy * step;
      if (f.x < -160) f.vx += 40 * step;
      if (f.x > 160) f.vx -= 40 * step;
      if (f.y < -150) f.vy += 40 * step;
      if (f.y > 120) f.vy -= 40 * step;
    }
  }
}

// ---------- Drawing the Luminous Family Kindness Jar
function drawMarble(ctx, x, y, r, colorId, rot) {
  const st = marbleStyle(colorId);
  ctx.save();
  ctx.translate(x, y);

  // Soft outer glow
  ctx.fillStyle = st.glow + '38';
  ctx.beginPath(); ctx.arc(0, 0, r * 1.38, 0, 7); ctx.fill();

  // Main glossy glass sphere
  const g = ctx.createRadialGradient(-r * 0.32, -r * 0.34, r * 0.12, 0, 0, r);
  g.addColorStop(0, '#ffffff');
  g.addColorStop(0.28, st.a);
  g.addColorStop(1, st.b);
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill();

  // Swirl ribbon inside the glass marble!
  ctx.save();
  ctx.beginPath(); ctx.arc(0, 0, r * 0.88, 0, 7); ctx.clip();
  ctx.rotate(rot);
  ctx.strokeStyle = st.multi ? '#78e6ffaa' : '#ffffff77';
  ctx.lineWidth = r * 0.36;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-r, -r * 0.2);
  ctx.bezierCurveTo(-r * 0.2, -r * 0.7, r * 0.2, r * 0.7, r, r * 0.2);
  ctx.stroke();
  if (st.multi) {
    ctx.strokeStyle = '#a0f5a8aa';
    ctx.lineWidth = r * 0.22;
    ctx.beginPath();
    ctx.moveTo(-r * 0.7, r * 0.6);
    ctx.quadraticCurveTo(0, -r * 0.3, r * 0.7, -r * 0.5);
    ctx.stroke();
  }
  ctx.restore();

  // Crisp glass specular dot
  ctx.fillStyle = 'rgba(255,255,255,0.88)';
  ctx.beginPath(); ctx.ellipse(-r * 0.34, -r * 0.36, r * 0.28, r * 0.18, -0.5, 0, 7); ctx.fill();
  ctx.restore();
}

function traceMasonJar(ctx, s) {
  ctx.beginPath();
  ctx.moveTo(-62 * s, -124 * s);
  ctx.lineTo(62 * s, -124 * s);
  ctx.lineTo(62 * s, -94 * s);
  ctx.quadraticCurveTo(106 * s, -84 * s, 106 * s, -44 * s);
  ctx.lineTo(106 * s, 108 * s);
  ctx.quadraticCurveTo(106 * s, 144 * s, 72 * s, 144 * s);
  ctx.lineTo(-72 * s, 144 * s);
  ctx.quadraticCurveTo(-106 * s, 144 * s, -106 * s, 108 * s);
  ctx.lineTo(-106 * s, -44 * s);
  ctx.quadraticCurveTo(-106 * s, -84 * s, -62 * s, -94 * s);
  ctx.closePath();
}

function drawScene(ctx, w, hh, dt) {
  W = w; H = hh;
  t += dt;
  stepPhysics(dt);

  // Twilight starlit cosy room backdrop
  const bg = ctx.createRadialGradient(w * 0.5, hh * 0.45, 20, w * 0.5, hh * 0.5, Math.max(w, hh) * 0.72);
  bg.addColorStop(0, '#2a3d78');
  bg.addColorStop(0.6, '#1a2552');
  bg.addColorStop(1, '#101636');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, hh);

  // Warm fairy bokeh stars
  for (let i = 0; i < 24; i++) {
    const sx = (i * 89) % w, sy = (i * 61) % (hh * 0.72);
    const pulse = calm ? 0.5 : 0.3 + 0.45 * Math.sin(t * 2 + i * 1.3);
    ctx.fillStyle = `rgba(255, 232, 160, ${pulse * 0.6})`;
    ctx.beginPath(); ctx.arc(sx, sy, (i % 4 === 0) ? 3.2 : 1.7, 0, 7); ctx.fill();
  }

  // Wooden family shelf / tabletop
  const tableY = hh * 0.78;
  ctx.fillStyle = '#5a3826';
  ctx.fillRect(0, tableY, w, hh - tableY);
  ctx.fillStyle = '#7c4f36';
  ctx.fillRect(0, tableY, w, 10);

  const { cx, cy, s } = jarMetrics(w, hh);

  // Warm glow emanating from the marbles onto the tabletop!
  const glow = ctx.createRadialGradient(cx, cy + 40 * s, 10 * s, cx, cy + 40 * s, 185 * s);
  glow.addColorStop(0, 'rgba(255, 224, 130, 0.34)');
  glow.addColorStop(0.55, 'rgba(130, 204, 255, 0.14)');
  glow.addColorStop(1, 'rgba(255, 224, 130, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, hh);

  ctx.save();
  ctx.translate(cx + shakeOffsetX, cy);
  ctx.rotate(shakeAngle);

  // Soft shadow under jar
  ctx.fillStyle = 'rgba(8, 10, 26, 0.42)';
  ctx.beginPath(); ctx.ellipse(0, 148 * s, 96 * s, 16 * s, 0, 0, 7); ctx.fill();

  // Jar back glass wall
  traceMasonJar(ctx, s);
  ctx.fillStyle = 'rgba(214, 238, 255, 0.13)';
  ctx.fill();

  // Draw glowing marbles inside!
  for (const b of bodies) {
    drawMarble(ctx, b.x * s, b.y * s, b.r * s, b.color, b.rot);
  }

  // Swirling fireflies inside & around the jar!
  for (const f of fireflies) {
    const a = calm ? 0.65 : 0.4 + 0.55 * Math.sin(t * 4 + f.phase);
    const rr = f.r * (1 + f.boost * 0.6) * s;
    ctx.fillStyle = `rgba(255, 240, 140, ${a * 0.38})`;
    ctx.beginPath(); ctx.arc(f.x * s, f.y * s, rr * 2.8, 0, 7); ctx.fill();
    ctx.fillStyle = `rgba(255, 252, 204, ${Math.min(1, a + 0.2)})`;
    ctx.beginPath(); ctx.arc(f.x * s, f.y * s, rr, 0, 7); ctx.fill();
  }

  // Jar front glass rim & highlights
  traceMasonJar(ctx, s);
  ctx.strokeStyle = 'rgba(235, 246, 255, 0.85)';
  ctx.lineWidth = 3.6 * s;
  ctx.stroke();

  // Twine ribbon bow tied around jar neck!
  ctx.strokeStyle = '#ffd66b';
  ctx.lineWidth = 4.5 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-64 * s, -98 * s);
  ctx.quadraticCurveTo(0, -88 * s, 64 * s, -98 * s);
  ctx.stroke();
  // Cute bow loops
  ctx.beginPath();
  ctx.ellipse(-12 * s, -94 * s, 12 * s, 6 * s, -0.3, 0, 7);
  ctx.ellipse(12 * s, -94 * s, 12 * s, 6 * s, 0.3, 0, 7);
  ctx.stroke();

  // Open rim lip
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 5 * s;
  ctx.beginPath();
  ctx.ellipse(0, -124 * s, 62 * s, 8 * s, 0, 0, 7);
  ctx.stroke();

  // Glossy curved glass highlights
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.52)';
  ctx.lineWidth = 6 * s;
  ctx.beginPath();
  ctx.moveTo(-88 * s, -48 * s);
  ctx.quadraticCurveTo(-94 * s, 26 * s, -84 * s, 96 * s);
  ctx.stroke();
  ctx.lineWidth = 3 * s;
  ctx.beginPath();
  ctx.moveTo(88 * s, -36 * s);
  ctx.quadraticCurveTo(93 * s, 14 * s, 86 * s, 62 * s);
  ctx.stroke();

  ctx.restore();
  fx.draw(ctx, dt);
}

// ---------- Open Note Modal when tapping a marble or list item
function showNote(note) {
  const st = marbleStyle(note.color);
  sfx('chime', { vol: 0.55 });
  const orb = h('div', {
    class: 'm-orb',
    style: `width:56px;height:56px;background:radial-gradient(circle at 32% 32%,#fff,${st.a} 34%,${st.b});--g:${st.glow}`,
  });
  const d = modal('A Kindness Marble',
    h('div', { class: 'note-modal' },
      orb,
      h('p', note.text),
      h('small', { style: 'opacity:.75;font-weight:700' }, `From ${note.by} · ${note.date}`),
      h('div', { class: 'row', style: 'justify-content:center;margin-top:6px' },
        sayButton(() => `${note.text} From ${note.by}.`),
        button('Lovely!', () => d.close()),
        notes.length > 1 && button('Remove', async () => {
          if (await sure('Take this marble out?', 'Remove this note from the jar?', 'Take it out')) {
            notes = notes.filter((n) => n.id !== note.id);
            bodies = bodies.filter((b) => b.noteId !== note.id);
            sfx('pop');
            d.close();
            updateCount();
            renderSide();
            store();
          }
        }, { class: 'btn soft' })
      )
    )
  );
}

// ---------- UI Layout
const countPill = h('div', { class: 'count-pill' });
const jarHud = h('div', { class: 'jar-hud' },
  countPill,
  h('span', { style: 'flex:1' }),
  button('Shake Jar!', shakeJar, { class: 'btn' }),
  button('Read Random', () => {
    if (!notes.length) return toast('Drop a kindness marble into the jar first!');
    showNote(pick(notes));
  }, { class: 'btn soft' })
);
const jarTip = h('div', { class: 'jar-tip' }, 'Tap any glowing marble inside the jar to read its note!');
const jarStageEl = h('div', { class: 'jar-stage' }, jarHud, jarTip);
const tabsEl = h('div', { class: 'tabs' });
const well = h('div', { class: 'well' });
const side = h('aside', { class: 'side' }, tabsEl, well);
main.append(h('div', { class: 'room' }, jarStageEl, side));

function updateCount() {
  countPill.textContent = `${notes.length} ${notes.length === 1 ? 'Marble' : 'Marbles'} Glowing`;
}

function drawNewMission() {
  const pool = missionCat === 'All' ? MISSIONS : MISSIONS.filter((m) => m.cat === missionCat);
  const others = pool.filter((m) => m.id !== currentMission?.id);
  currentMission = pick(others.length ? others : pool);
  sfx('flip-card', { vol: 0.7 });
  renderSide();
}

function renderSide() {
  tabsEl.replaceChildren(
    ...[['add', 'Drop Note'], ['missions', '72 Missions'], ['read', `All Notes (${notes.length})`]].map(([id, label]) =>
      button(label, () => { sideTab = id; sfx('tick'); renderSide(); }, { 'aria-pressed': String(sideTab === id) })
    )
  );

  if (sideTab === 'add') {
    const noteInput = h('textarea', {
      rows: 3, maxlength: 180, placeholder: 'Write a kind thing, a thank-you, or a happy moment...',
      style: 'resize:none',
    });
    const byInput = h('input', { value: myName, maxlength: 28, placeholder: 'Your name', autocomplete: 'off' });

    const submitNote = () => {
      const txt = noteInput.value.trim();
      if (!txt) {
        sfx('pop');
        return toast('Write a little note first, or tap one of the starters!');
      }
      dropMarble({
        id: 'n' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
        text: txt,
        by: byInput.value.trim() || myName,
        color: selectedColor,
        date: todayLabel(),
      });
      toast('Dropped a glowing marble into the jar!');
    };

    well.replaceChildren(
      h('div', { class: 'card-box' },
        h('h3', 'Drop a Kindness Marble'),
        h('div', { class: 'starters' }, STARTERS.map((st) =>
          h('button', {
            type: 'button',
            onclick: () => {
              noteInput.value = st;
              noteInput.focus();
              sfx('tick');
            },
          }, st.trim())
        )),
        noteInput,
        h('label', { class: 'field', style: 'font-size:.9rem' }, 'From', byInput),
        h('div', { class: 'marbles' }, MARBLES.map((m) =>
          h('button', {
            class: 'm-pick', type: 'button', 'aria-pressed': String(selectedColor === m.id),
            onclick: () => { selectedColor = m.id; sfx('marble', { vol: 0.45 }); renderSide(); },
          },
          h('span', { class: 'm-orb', style: `background:radial-gradient(circle at 32% 32%,#fff,${m.a} 36%,${m.b});--g:${m.glow}` }),
          m.name)
        )),
        button('Drop in Jar!', submitNote, { class: 'btn', style: 'width:100%;min-height:52px;font-size:1.15rem' })
      )
    );
  } else if (sideTab === 'missions') {
    const m = currentMission;
    const already = doneMissions.has(m.id);
    well.replaceChildren(
      h('div', { class: 'mission-cats' }, MISSION_CATS.map((cat) =>
        h('button', {
          type: 'button', 'aria-pressed': String(missionCat === cat),
          onclick: () => {
            missionCat = cat;
            const pool = cat === 'All' ? MISSIONS : MISSIONS.filter((x) => x.cat === cat);
            currentMission = pick(pool);
            sfx('flip-card', { vol: 0.65 });
            renderSide();
          },
        }, cat)
      )),
      h('div', { class: 'mission-card' },
        h('div', { class: 'mission-top' },
          h('span', { class: 'mission-tag' }, `${m.cat}${already ? ' · Tried ✓' : ''}`),
          sayButton(() => `${m.title}. ${m.text}`)
        ),
        h('h3', m.title),
        h('p', m.text),
        button('We Did It! Drop a Marble', () => {
          doneMissions.add(m.id);
          sound.win();
          dropMarble({
            id: 'm' + Date.now().toString(36),
            text: `Kind mission done: ${m.title}!`,
            by: myName,
            color: pick(MARBLES).id,
            date: todayLabel(),
          });
          toast('Hooray! Your kind mission marble is glowing in the jar!');
          drawNewMission();
        }, { class: 'btn done' }),
        button('Draw Another Mission', drawNewMission, { class: 'btn soft', style: 'width:100%' })
      ),
      h('p', { style: 'margin:0 4px;font-size:.9rem;opacity:.88;text-align:center' },
        `${doneMissions.size} of ${MISSIONS.length} cheerful missions explored together`
      )
    );
  } else {
    well.replaceChildren(
      h('div', { class: 'notes-list' }, notes.map((note) => {
        const st = marbleStyle(note.color);
        return h('button', {
          class: 'note-item', type: 'button',
          onclick: () => showNote(note),
        },
        h('span', { class: 'm-orb', style: `width:32px;height:32px;background:radial-gradient(circle at 32% 32%,#fff,${st.a} 36%,${st.b});--g:${st.glow}` }),
        h('div', h('p', note.text), h('small', `From ${note.by} · ${note.date}`)),
        h('span', { style: 'font-weight:700;color:#3a64b8' }, 'Read'));
      }))
    );
  }
}

// Mount stage & tap-to-read or flick-to-shake on the jar!
const V = stage(jarStageEl, drawScene);
const cv = V.canvas;
let ptrDown = null;

cv.addEventListener('pointerdown', (e) => {
  const r = cv.getBoundingClientRect();
  ptrDown = { x: e.clientX - r.left, y: e.clientY - r.top, moved: false };
});
cv.addEventListener('pointermove', (e) => {
  if (!ptrDown) return;
  const r = cv.getBoundingClientRect();
  const x = e.clientX - r.left, y = e.clientY - r.top;
  if (Math.hypot(x - ptrDown.x, y - ptrDown.y) > 26) {
    ptrDown.moved = true;
    shakeJar();
    ptrDown = null;
  }
});
cv.addEventListener('pointerup', (e) => {
  if (!ptrDown || ptrDown.moved) { ptrDown = null; return; }
  const r = cv.getBoundingClientRect();
  const sx = e.clientX - r.left, sy = e.clientY - r.top;
  ptrDown = null;
  const { cx, cy, s } = jarMetrics();
  const lx = (sx - cx) / s, ly = (sy - cy) / s;

  // Check if a marble was tapped!
  let hit = null, best = 24;
  for (const b of bodies) {
    const d = Math.hypot(lx - b.x, ly - b.y);
    if (d < best) { best = d; hit = b; }
  }
  if (hit) {
    const note = notes.find((n) => n.id === hit.noteId);
    if (note) showNote(note);
  } else if (Math.abs(lx) < 115 && Math.abs(ly) < 150) {
    shakeJar();
  }
});

updateCount();
renderSide();
