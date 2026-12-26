import { h, $, ready, save, keep, open, stage, button, toast, modal, sure, party, rnd, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { REALMS, BUILTIN_QUESTS, CELEBRATIONS, HERO_ICONS, HERO_COLORS } from './quests.js';

const me = await ready;
const main = $('#main');

const defaultName = me?.me?.name || 'Helper 1';
const saved = await save.get('chore_quest_v1', null);

// Declare all mutable variables before functions
let mapTime = 0;
let mapStage = null;
let celebratePulse = 0;
const fireflies = Array.from({ length: 24 }, (_, i) => ({
  seed: i * 1.7,
  x: (i * 0.173) % 1,
  y: 0.25 + ((i * 0.29) % 0.55),
}));

const state = {
  boardName: saved?.boardName || 'Our Family Quest Kingdom',
  heroes: saved?.heroes?.length ? saved.heroes : [
    { name: defaultName, icon: HERO_ICONS[0], color: HERO_COLORS[0] },
    { name: 'Helper 2', icon: HERO_ICONS[1], color: HERO_COLORS[1] },
  ],
  activeHeroIdx: 0,
  realm: 'all',
  goal: saved?.goal || 12,
  celebrationId: saved?.celebrationId || 'movie',
  customCelebration: saved?.customCelebration || '',
  customQuests: saved?.customQuests || [],
  log: saved?.log || [], // { id, questId, title, icon, lanterns, heroName, heroIcon, heroColor, at }
};

const persist = () => save.set('chore_quest_v1', {
  boardName: state.boardName,
  heroes: state.heroes,
  goal: state.goal,
  celebrationId: state.celebrationId,
  customCelebration: state.customCelebration,
  customQuests: state.customQuests,
  log: state.log.slice(-60),
});

const allQuests = () => [...state.customQuests, ...BUILTIN_QUESTS];
const litCount = () => state.log.reduce((sum, item) => sum + (item.lanterns || 1), 0);
const currentCelebration = () => {
  if (state.celebrationId === 'custom' && state.customCelebration.trim()) {
    return { id: 'custom', name: state.customCelebration.trim(), icon: '🎉', desc: 'Our special custom family celebration!' };
  }
  return CELEBRATIONS.find((c) => c.id === state.celebrationId) || CELEBRATIONS[0];
};

function lanternCoords(count, w, hgt) {
  const pts = [];
  for (let i = 0; i < count; i++) {
    const t = count === 1 ? 0.5 : i / (count - 1);
    const x = w * (0.14 + t * 0.72);
    const wave = Math.sin(t * Math.PI * 2.2) * (hgt * 0.14);
    const slope = (1 - t) * (hgt * 0.22);
    const y = hgt * 0.44 + slope + wave;
    pts.push({ x, y, t });
  }
  return pts;
}

function drawKingdomMap(ctx, w, hgt, dt) {
  mapTime += dt;
  celebratePulse = Math.max(0, celebratePulse - dt * 1.1);

  const lit = litCount();
  const goal = state.goal;
  const pct = Math.min(1, lit / Math.max(1, goal));
  const goalReached = lit >= goal;

  // Sky shifts warmer & brighter as lanterns light up
  const sky = ctx.createLinearGradient(0, 0, 0, hgt);
  sky.addColorStop(0, goalReached ? '#2b246b' : '#162544');
  sky.addColorStop(0.55, goalReached ? '#5c3c7a' : '#24475a');
  sky.addColorStop(1, '#366858');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, hgt);

  // Twinkling stars
  for (let i = 0; i < 28; i++) {
    const sx = ((i * 89) % 100) / 100 * w;
    const sy = ((i * 43) % 38) / 100 * hgt + 8;
    const alpha = calm ? 0.7 : 0.35 + 0.55 * Math.abs(Math.sin(mapTime * 1.4 + i));
    ctx.fillStyle = `rgba(255, 245, 195, ${alpha.toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(sx, sy, 1.3 + (i % 2), 0, Math.PI * 2);
    ctx.fill();
  }

  // Soft moon
  ctx.fillStyle = '#fff0b3';
  ctx.beginPath();
  ctx.arc(w * 0.12, hgt * 0.17, 17, 0, Math.PI * 2);
  ctx.fill();

  // Distant hills
  ctx.fillStyle = '#204e43';
  ctx.beginPath();
  ctx.moveTo(0, hgt);
  for (let x = 0; x <= w; x += 24) {
    ctx.lineTo(x, hgt * 0.52 + Math.sin(x * 0.008) * 18);
  }
  ctx.lineTo(w, hgt);
  ctx.fill();

  // Foreground meadow
  const meadow = ctx.createLinearGradient(0, hgt * 0.45, 0, hgt);
  meadow.addColorStop(0, '#2d7257');
  meadow.addColorStop(1, '#1d513e');
  ctx.fillStyle = meadow;
  ctx.beginPath();
  ctx.moveTo(0, hgt);
  for (let x = 0; x <= w; x += 24) {
    ctx.lineTo(x, hgt * 0.58 + Math.cos(x * 0.01 + 1) * 15);
  }
  ctx.lineTo(w, hgt);
  ctx.fill();

  // Sparkling brook curving across middle
  ctx.save();
  ctx.strokeStyle = '#5ec4d6';
  ctx.lineWidth = 14;
  ctx.lineCap = 'round';
  ctx.globalAlpha = 0.48;
  ctx.beginPath();
  ctx.moveTo(w * 0.52, hgt * 0.48);
  ctx.quadraticCurveTo(w * 0.46, hgt * 0.72, w * 0.56, hgt + 8);
  ctx.stroke();
  ctx.restore();

  // Pine trees
  const trees = [[0.06, 0.56], [0.24, 0.5], [0.39, 0.47], [0.64, 0.44], [0.76, 0.42], [0.94, 0.55]];
  for (const [tx, ty] of trees) {
    const px = tx * w;
    const py = ty * hgt;
    ctx.fillStyle = '#184234';
    ctx.beginPath();
    ctx.moveTo(px, py - 34);
    ctx.lineTo(px - 14, py);
    ctx.lineTo(px + 14, py);
    ctx.closePath();
    ctx.fill();
  }

  // Winding golden trail connecting all lanterns
  const pts = lanternCoords(goal, w, hgt);
  ctx.save();
  ctx.strokeStyle = '#d9b574';
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(w * 0.08, hgt * 0.72);
  for (const p of pts) ctx.lineTo(p.x, p.y + 12);
  ctx.lineTo(w * 0.91, hgt * 0.36);
  ctx.stroke();

  ctx.strokeStyle = '#f5dea6';
  ctx.lineWidth = 4;
  ctx.setLineDash([8, 8]);
  ctx.stroke();
  ctx.restore();

  // Cozy Start Cottage on left
  const cx = w * 0.08;
  const cy = hgt * 0.69;
  ctx.fillStyle = '#f5dfb8';
  ctx.fillRect(cx - 18, cy - 18, 36, 26);
  ctx.fillStyle = '#c8553d';
  ctx.beginPath();
  ctx.moveTo(cx - 24, cy - 16);
  ctx.lineTo(cx, cy - 36);
  ctx.lineTo(cx + 24, cy - 16);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffd24c';
  ctx.fillRect(cx - 5, cy - 11, 10, 10);

  // Celebration Pavilion on right hilltop
  const px = w * 0.90;
  const py = hgt * 0.34;
  if (goalReached) {
    const aura = ctx.createRadialGradient(px, py - 10, 8, px, py - 10, 74 + Math.sin(mapTime * 4) * 8);
    aura.addColorStop(0, 'rgba(255, 228, 120, 0.75)');
    aura.addColorStop(1, 'rgba(255, 228, 120, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(px, py - 10, 82, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#fff5d8';
  ctx.fillRect(px - 24, py - 16, 48, 28);
  ctx.fillStyle = goalReached ? '#f3ae22' : '#d94e34';
  ctx.beginPath();
  ctx.moveTo(px - 30, py - 15);
  ctx.lineTo(px, py - 42);
  ctx.lineTo(px + 30, py - 15);
  ctx.closePath();
  ctx.fill();
  ctx.font = '20px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(currentCelebration().icon, px, py - 1);

  // Stone Lanterns along path
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    const isLit = i < lit;
    const isNext = i === lit && !goalReached;

    // Lantern post
    ctx.fillStyle = '#5b4b3c';
    ctx.fillRect(p.x - 3, p.y - 2, 6, 16);

    if (isLit) {
      const glowR = (22 + (calm ? 0 : Math.sin(mapTime * 3.5 + i) * 3)) * (1 + celebratePulse * 0.3);
      const gl = ctx.createRadialGradient(p.x, p.y - 6, 2, p.x, p.y - 6, glowR);
      gl.addColorStop(0, 'rgba(255, 232, 130, 0.95)');
      gl.addColorStop(0.5, 'rgba(255, 180, 60, 0.38)');
      gl.addColorStop(1, 'rgba(255, 180, 60, 0)');
      ctx.fillStyle = gl;
      ctx.beginPath();
      ctx.arc(p.x, p.y - 6, glowR, 0, Math.PI * 2);
      ctx.fill();
    }

    // Lantern glass body
    ctx.fillStyle = isLit ? '#ffe67a' : (isNext ? '#7aa899' : '#3a554c');
    ctx.strokeStyle = isLit ? '#c97b14' : '#263832';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(p.x - 7, p.y - 14, 14, 15, 4);
    ctx.fill();
    ctx.stroke();

    // Lantern roof cap
    ctx.fillStyle = '#3d332a';
    ctx.beginPath();
    ctx.moveTo(p.x - 10, p.y - 13);
    ctx.lineTo(p.x, p.y - 21);
    ctx.lineTo(p.x + 10, p.y - 13);
    ctx.closePath();
    ctx.fill();

    // Number tag
    ctx.fillStyle = isLit ? '#fff9d6' : '#a8c9be';
    ctx.font = '700 10px Andika, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(String(i + 1), p.x, p.y + 24);
  }

  // Drifting golden fireflies near lit portion
  const flyCount = Math.floor(pct * fireflies.length);
  for (let i = 0; i < flyCount; i++) {
    const f = fireflies[i];
    const fx = ((f.x + (calm ? 0 : mapTime * 0.015)) % 1) * w;
    const fy = f.y * hgt + (calm ? 0 : Math.sin(mapTime * 2 + f.seed) * 10);
    const a = 0.4 + 0.55 * Math.abs(Math.sin(mapTime * 2.5 + f.seed));
    ctx.fillStyle = `rgba(255, 240, 140, ${a.toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(fx, fy, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
}

function completeQuest(quest) {
  const hero = state.heroes[state.activeHeroIdx % state.heroes.length];
  const prevLit = litCount();
  state.log.unshift({
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    questId: quest.id,
    title: quest.title,
    icon: quest.icon,
    lanterns: quest.lanterns || 1,
    heroName: hero.name,
    heroIcon: hero.icon,
    heroColor: hero.color,
    at: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
  });
  const nowLit = litCount();
  celebratePulse = 1;
  persist();

  if (prevLit < state.goal && nowLit >= state.goal) {
    sfx('win');
    if (!calm) party(innerWidth / 2, innerHeight * 0.3, 120);
    toast(`🎉 ALL ${state.goal} LANTERNS LIT! Time for ${currentCelebration().name}!`, 5500);
  } else {
    sfx('sparkle');
    sfx('chime', { rate: 0.95 + (nowLit % 6) * 0.08 });
    if (!calm) party(innerWidth / 2, innerHeight * 0.25, 36);
    toast(`${hero.icon} ${hero.name} completed "${quest.title}"! +${quest.lanterns} lantern${quest.lanterns > 1 ? 's' : ''} lit!`);
  }
  render();
}

function undoLogItem(id) {
  const idx = state.log.findIndex((item) => item.id === id);
  if (idx < 0) return;
  state.log.splice(idx, 1);
  persist();
  sfx('undo');
  toast('Quest entry removed.');
  render();
}

function openCustomQuestModal() {
  const icons = ['⭐', '🧼', '🎸', '🐕', '🌻', '📬', '🎨', '🚲', '🧺', '🧩'];
  let title = '';
  let icon = icons[0];
  let realm = 'room';
  let lanterns = 1;

  const iconRow = h('div', { class: 'row', style: 'margin-bottom:10px' });
  const drawIcons = () => {
    iconRow.replaceChildren(...icons.map((em) => h('button', {
      type: 'button',
      class: 'btn soft',
      style: 'min-height:42px;padding:0 11px;font-size:1.3rem',
      'aria-pressed': String(icon === em),
      onclick: () => { icon = em; sfx('pop'); drawIcons(); },
    }, em)));
  };
  drawIcons();

  const titleInput = h('input', {
    maxlength: 36,
    placeholder: 'e.g., Brush the dog or Water tomatoes',
    oninput: (e) => { title = e.target.value; },
  });

  const realmSelect = h('select', { onchange: (e) => { realm = e.target.value; } },
    REALMS.filter((r) => r.id !== 'all').map((r) => h('option', { value: r.id }, `${r.icon} ${r.name}`)),
  );

  const lanternSelect = h('select', { onchange: (e) => { lanterns = Number(e.target.value); } },
    h('option', { value: '1' }, '🏮 1 Lantern (Everyday Helper)'),
    h('option', { value: '2' }, '🏮🏮 2 Lanterns (Big Hero Quest)'),
  );

  const d = modal(
    'Add a Custom Family Quest',
    h('label', { class: 'field', style: 'margin-bottom:10px' }, 'Quest Name', titleInput),
    h('div', { style: 'font-weight:700;margin-bottom:6px' }, 'Pick an Icon'),
    iconRow,
    h('label', { class: 'field', style: 'margin-bottom:10px' }, 'Realm', realmSelect),
    h('label', { class: 'field', style: 'margin-bottom:14px' }, 'Lantern Reward', lanternSelect),
    h('div', { class: 'row' },
      button('Add to Quest Board', () => {
        if (!title.trim()) { toast('Give your quest a name first!'); return; }
        state.customQuests.unshift({
          id: `custom-${Date.now()}`,
          title: title.trim(),
          realm,
          icon,
          lanterns,
          tip: 'Custom family quest!',
          custom: true,
        });
        persist();
        sfx('good');
        d.close();
        render();
      }),
      button('Cancel', () => d.close(), { class: 'btn soft' }),
    ),
  );
  titleInput.focus();
}

function openHeroesModal() {
  const draft = state.heroes.map((x) => ({ ...x }));
  const box = h('div', { style: 'display:grid;gap:8px;margin-bottom:12px' });

  const redraw = () => {
    box.replaceChildren(...draft.map((hero, i) => h('div', {
      style: 'display:grid;grid-template-columns:46px minmax(0,1fr) auto;gap:8px;align-items:center',
    },
    h('button', {
      type: 'button',
      class: 'btn soft',
      style: 'min-height:44px;padding:0;font-size:1.35rem',
      onclick: () => {
        const next = (HERO_ICONS.indexOf(hero.icon) + 1) % HERO_ICONS.length;
        hero.icon = HERO_ICONS[next];
        sfx('pop');
        redraw();
      },
    }, hero.icon),
    h('input', {
      value: hero.name,
      maxlength: 20,
      oninput: (e) => { hero.name = e.target.value; },
    }),
    draft.length > 1 && button('✕', () => { draft.splice(i, 1); redraw(); }, {
      class: 'btn soft',
      style: 'min-height:42px;padding:0 12px',
    }),
    )));
  };
  redraw();

  const d = modal(
    'Family Helpers (1–6)',
    h('p', 'Everyone works together to light the kingdom lanterns toward the shared celebration!'),
    box,
    h('div', { class: 'row', style: 'margin-bottom:12px' },
      button('+ Add Helper', () => {
        if (draft.length >= 6) { toast('Up to 6 helpers can join!'); return; }
        const idx = draft.length;
        draft.push({
          name: `Helper ${idx + 1}`,
          icon: HERO_ICONS[idx % HERO_ICONS.length],
          color: HERO_COLORS[idx % HERO_COLORS.length],
        });
        sfx('pop');
        redraw();
      }, { class: 'btn soft' }),
    ),
    h('div', { class: 'row' },
      button('Save Helpers', () => {
        state.heroes = draft.map((x, i) => ({
          ...x,
          name: x.name.trim() || `Helper ${i + 1}`,
          color: HERO_COLORS[i % HERO_COLORS.length],
        }));
        state.activeHeroIdx = state.activeHeroIdx % state.heroes.length;
        persist();
        sfx('good');
        d.close();
        render();
      }),
      button('Cancel', () => d.close(), { class: 'btn soft' }),
    ),
  );
}

function renderQuestCertificateThumb() {
  const cv = document.createElement('canvas');
  cv.width = 680;
  cv.height = 440;
  const c = cv.getContext('2d');
  drawKingdomMap(c, 680, 310, 0);

  c.fillStyle = '#fff9ea';
  c.fillRect(0, 310, 680, 130);
  c.strokeStyle = '#cf9e51';
  c.lineWidth = 6;
  c.strokeRect(3, 3, 674, 434);

  const cel = currentCelebration();
  c.fillStyle = '#244735';
  c.font = '400 28px "Bagel Fat One", Andika, sans-serif';
  c.textAlign = 'center';
  c.fillText(state.boardName.slice(0, 34), 340, 352);

  c.fillStyle = '#6f4b1a';
  c.font = '700 18px Andika, sans-serif';
  c.fillText(`🏮 ${litCount()} / ${state.goal} Lanterns Lit  •  Reward: ${cel.icon} ${cel.name}`, 340, 386);

  c.fillStyle = '#2e8b6a';
  c.font = '700 15px Andika, sans-serif';
  c.fillText(`Team: ${state.heroes.map((x) => `${x.icon} ${x.name}`).join('  ')}`.slice(0, 66), 340, 416);

  return cv.toDataURL('image/png');
}

async function saveQuestBoard() {
  const thumb = renderQuestCertificateThumb();
  const res = await keep('chorechart', {
    title: state.boardName || 'Family Helper Quest Board',
    thumb,
    data: {
      boardName: state.boardName,
      heroes: state.heroes,
      goal: state.goal,
      celebrationId: state.celebrationId,
      customCelebration: state.customCelebration,
      customQuests: state.customQuests,
      log: state.log,
    },
  });
  if (res) {
    state.boardName = res.title;
    persist();
    render();
  }
}

async function openSavedBoard() {
  const item = await open('chorechart');
  if (!item?.data) return;
  const d = item.data;
  state.boardName = item.title || d.boardName || 'Saved Quest Board';
  if (d.heroes?.length) state.heroes = d.heroes;
  if (d.goal) state.goal = d.goal;
  if (d.celebrationId) state.celebrationId = d.celebrationId;
  state.customCelebration = d.customCelebration || '';
  state.customQuests = d.customQuests || [];
  state.log = d.log || [];
  persist();
  sfx('magic');
  render();
}

async function startFreshAdventure() {
  const ok = await sure('Start a brand-new kingdom trail?', 'This clears the lit lanterns so your family can quest toward a new celebration!', 'Start New Trail');
  if (!ok) return;
  state.log = [];
  persist();
  sfx('shuffle');
  toast('Fresh lantern trail ready! Let the helping begin!');
  render();
}

function render() {
  if (mapStage) {
    mapStage.running = false;
    mapStage = null;
  }

  const lit = litCount();
  const cel = currentCelebration();
  const goalReached = lit >= state.goal;
  const doneIds = new Set(state.log.map((l) => l.questId));
  const visibleQuests = allQuests().filter((q) => state.realm === 'all' || q.realm === state.realm);

  const topBar = h('div', { class: 'cq-top' },
    h('h1', 'Helper Quest Board'),
    h('div', { class: 'row' },
      button('👥 Helpers', openHeroesModal, { class: 'btn soft' }),
      button('🎒 Save Chart', saveQuestBoard, { class: 'btn soft' }),
      button('📂 Saved Charts', openSavedBoard, { class: 'btn soft' }),
      button('🖨️ Print', () => { sfx('sparkle'); window.print(); }, { class: 'btn soft' }),
    ),
  );

  const stageHost = h('div', { class: 'map-stage' });

  const mapCard = h('div', { class: 'map-card' },
    stageHost,
    h('div', { class: 'map-hud' },
      h('div', { class: 'lantern-meter' }, `🏮 ${lit} / ${state.goal} Lanterns Lit`),
      h('span', { class: 'reward-banner' }, `${cel.icon} Goal: ${cel.name}`),
      h('div', { class: 'row no-print' },
        [8, 12, 16, 20].map((n) => button(`${n} 🏮`, () => {
          state.goal = n;
          persist();
          sfx('pop');
          render();
        }, {
          class: 'btn soft',
          'aria-pressed': String(state.goal === n),
          style: 'min-height:38px;padding:.25em .75em;font-size:.9rem',
        })),
      ),
    ),
  );

  const leftCol = h('div', { class: 'parchment' },
    h('div', { class: 'row', style: 'justify-content:space-between' },
      h('h2', '⚔️ Who Completed a Quest?'),
      button('+ Custom Quest', openCustomQuestModal, {
        class: 'btn soft no-print',
        style: 'min-height:40px;font-size:.92rem',
      }),
    ),
    h('div', { class: 'hero-bar no-print' },
      state.heroes.map((hero, idx) => h('button', {
        type: 'button',
        class: 'hero-chip',
        'aria-pressed': String(state.activeHeroIdx === idx),
        onclick: () => { state.activeHeroIdx = idx; sfx('pop'); render(); },
      }, `${hero.icon} ${hero.name}`)),
    ),
    h('div', { class: 'realm-tabs no-print' },
      REALMS.map((r) => h('button', {
        type: 'button',
        class: 'realm-btn',
        'aria-pressed': String(state.realm === r.id),
        onclick: () => { state.realm = r.id; sfx('pop'); render(); },
      }, `${r.icon} ${r.name}`)),
    ),
    h('div', { class: 'quest-grid' },
      visibleQuests.map((q) => h('div', { class: `quest-card ${doneIds.has(q.id) ? 'done-today' : ''}` },
        h('div', { class: 'quest-top' },
          h('div', null,
            h('div', { class: 'quest-title' }, q.title),
            h('div', { class: 'quest-meta' }, `${'🏮'.repeat(q.lanterns)} +${q.lanterns} lantern${q.lanterns > 1 ? 's' : ''}`),
          ),
          h('span', { class: 'quest-ico' }, q.icon),
        ),
        h('p', { style: 'margin:0;font-size:.84rem;opacity:.82;line-height:1.3' }, q.tip),
        h('div', { class: 'row no-print', style: 'gap:6px' },
          h('button', {
            type: 'button',
            class: 'quest-btn',
            style: 'flex:1',
            onclick: () => completeQuest(q),
          }, `✨ Light Lantern!`),
          q.custom && h('button', {
            type: 'button',
            class: 'btn soft',
            style: 'min-height:34px;padding:0 10px;font-size:.82rem',
            title: 'Delete custom quest',
            onclick: () => {
              state.customQuests = state.customQuests.filter((c) => c.id !== q.id);
              persist();
              sfx('undo');
              render();
            },
          }, '✕'),
        ),
      )),
    ),
  );

  const rightCol = h('div', { style: 'display:grid;gap:14px' },
    goalReached && h('div', { class: 'celebrate-box' },
      h('div', { style: 'font-size:2.4rem;line-height:1' }, `🎊 ${cel.icon} 🎊`),
      h('h3', { style: 'margin:0;color:#4f2a06' }, `Celebration Unlocked: ${cel.name}!`),
      h('p', { style: 'margin:0;font-size:.94rem;font-weight:700' }, cel.desc),
      h('div', { class: 'row no-print', style: 'justify-content:center' },
        button('🎉 Cheer Again!', () => { sfx('applause'); if (!calm) party(innerWidth / 2, innerHeight * 0.3, 80); }, { style: 'background:#d97b16;color:#fff;min-height:42px' }),
        button('🗺️ Start Next Trail', startFreshAdventure, { class: 'btn soft', style: 'min-height:42px' }),
      ),
    ),
    h('div', { class: 'parchment' },
      h('h3', '🎉 Choose Shared Celebration'),
      h('div', { class: 'reward-grid no-print' },
        CELEBRATIONS.map((c) => h('button', {
          type: 'button',
          class: 'reward-opt',
          'aria-pressed': String(state.celebrationId === c.id),
          onclick: () => { state.celebrationId = c.id; persist(); sfx('pop'); render(); },
        }, h('span', { style: 'font-size:1.5rem' }, c.icon), h('span', c.name))),
      ),
      h('div', { class: 'row no-print' },
        h('input', {
          value: state.customCelebration,
          maxlength: 36,
          placeholder: 'Or type a custom family reward...',
          oninput: (e) => {
            state.customCelebration = e.target.value;
            if (state.customCelebration.trim()) state.celebrationId = 'custom';
            persist();
          },
          onblur: () => render(),
        }),
      ),
    ),
    h('div', { class: 'parchment' },
      h('div', { class: 'row', style: 'justify-content:space-between' },
        h('h3', `📜 Lantern Adventure Log (${state.log.length})`),
        state.log.length > 0 && button('Reset Trail', startFreshAdventure, {
          class: 'btn soft no-print',
          style: 'min-height:36px;padding:.2em .75em;font-size:.84rem',
        }),
      ),
      state.log.length
        ? h('div', { class: 'log-list' },
          state.log.map((item) => h('div', { class: 'log-item', style: `--hc:${item.heroColor}` },
            h('div', null,
              h('strong', `${item.icon} ${item.title}`),
              h('div', { style: 'font-size:.82rem;opacity:.8' }, `${item.heroIcon} ${item.heroName} • +${item.lanterns} 🏮 • ${item.at}`),
            ),
            h('button', {
              type: 'button',
              class: 'btn soft no-print',
              style: 'min-height:32px;padding:0 9px;font-size:.8rem',
              title: 'Undo',
              onclick: () => undoLogItem(item.id),
            }, '↩'),
          )),
        )
        : h('p', { style: 'margin:0;opacity:.75;font-size:.94rem' }, 'Tap any helper quest to light your family’s very first golden trail lantern!'),
    ),
  );

  main.replaceChildren(h('div', { class: 'cq-wrap' },
    topBar,
    mapCard,
    h('div', { class: 'cq-grid' }, leftCol, rightCol),
  ));

  mapStage = stage(stageHost, drawKingdomMap);
}

render();
