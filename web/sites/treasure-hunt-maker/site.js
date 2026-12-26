import { h, $, ready, save, button, sayButton, sound, toast, modal, sure, party, shuffle, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { ZONES, CLUES, STARTER_HUNTS } from './clues.js';

await ready;
const main = $('#main');

const saved = await save.get('hunt_maker_v1', null);
const defaultTrail = STARTER_HUNTS[0].ids.map((id) => CLUES.find((c) => c.id === id)).filter(Boolean);

const state = {
  tab: 'build', // 'build' | 'deck' | 'print'
  zone: 'All',
  search: '',
  huntTitle: saved?.huntTitle ?? 'Our Family Treasure Hunt',
  prize: saved?.prize ?? 'A secret family treat & high-fives!',
  trail: saved?.trail?.length ? saved.trail : defaultTrail,
  savedHunts: saved?.savedHunts ?? [],
  deckIdx: 0,
  peekSpot: false,
  compassDeg: 25,
};

const persist = () => save.set('hunt_maker_v1', {
  huntTitle: state.huntTitle,
  prize: state.prize,
  trail: state.trail,
  savedHunts: state.savedHunts,
});

const wrap = h('div', { class: 'hm-wrap' });
const topBar = h('div', { class: 'hm-top no-print' });
const content = h('div');
main.append(wrap);
wrap.append(topBar, content);

function addClue(clue) {
  state.trail.push({ ...clue, uid: `${clue.id}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}` });
  sfx('piece-place');
  persist();
  toast(`Added "${clue.spot}" to your trail!`);
  render();
}

function openCustomClueModal() {
  let spot = '';
  let rhyme = '';
  let hideTip = '';
  const spotIn = h('input', { placeholder: 'e.g., Piano bench or Blue watering can', maxlength: 40, oninput: (e) => { spot = e.target.value; } });
  const rhymeIn = h('textarea', { rows: 4, placeholder: 'Write a fun 2–4 line rhyming clue…', oninput: (e) => { rhyme = e.target.value; } });
  const tipIn = h('input', { placeholder: 'Optional hiding tip for the hider', maxlength: 80, oninput: (e) => { hideTip = e.target.value; } });

  const d = modal(
    'Write a Custom Clue',
    h('p', 'Remember: only pick kid-safe everyday spots within easy reach!'),
    h('label', { class: 'field', style: 'margin-bottom:10px' }, 'Hiding Spot Name', spotIn),
    h('label', { class: 'field', style: 'margin-bottom:10px' }, 'Your Rhyming Clue', rhymeIn),
    h('label', { class: 'field', style: 'margin-bottom:14px' }, 'Hider’s Tip (optional)', tipIn),
    h('div', { class: 'row' },
      button('Add to Hunt Trail', () => {
        if (!spot.trim() || !rhyme.trim()) {
          toast('Give your clue both a spot name and a rhyme!');
          return;
        }
        addClue({
          id: `custom-${Date.now()}`,
          zone: 'Custom',
          spot: spot.trim(),
          icon: '⭐',
          rhyme: rhyme.trim(),
          hideTip: tipIn.value.trim() || `Hide safely by the ${spot.trim()}.`,
        });
        d.close();
      }),
      button('Cancel', () => d.close(), { class: 'btn soft' }),
    ),
  );
  spotIn.focus();
}

function compassSvg(deg) {
  return `<svg viewBox="0 0 100 100" aria-hidden="true">
    <circle cx="50" cy="50" r="46" fill="#fff6df" stroke="#d6942a" stroke-width="6"/>
    <circle cx="50" cy="50" r="37" fill="none" stroke="#1d5e6933" stroke-width="2" stroke-dasharray="4 4"/>
    <text x="50" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#b93b32">N</text>
    <text x="50" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#1d5e69">S</text>
    <text x="84" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#1d5e69">E</text>
    <text x="16" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#1d5e69">W</text>
    <g class="compass-needle" style="transform:rotate(${deg}deg)">
      <polygon points="50,18 57,50 50,45 43,50" fill="#c8372d"/>
      <polygon points="50,82 57,50 50,55 43,50" fill="#1d5e69"/>
      <circle cx="50" cy="50" r="5" fill="#d6942a" stroke="#fff" stroke-width="1.5"/>
    </g>
  </svg>`;
}

function renderBuilder() {
  const q = state.search.trim().toLowerCase();
  const filtered = CLUES.filter((c) => {
    const zoneOk = state.zone === 'All' || c.zone === state.zone;
    const textOk = !q || c.spot.toLowerCase().includes(q) || c.rhyme.toLowerCase().includes(q);
    return zoneOk && textOk;
  });
  const inTrailIds = new Set(state.trail.map((t) => t.id));

  const bankCard = h('div', { class: 'parch' },
    h('div', { class: 'row', style: 'justify-content:space-between' },
      h('h2', `60 Kid-Safe Clue Bank (${filtered.length})`),
      button('+ Write Custom Clue', openCustomClueModal, { style: 'min-height:42px;font-size:.92rem' }),
    ),
    h('input', {
      type: 'search',
      placeholder: 'Search spots (e.g., bookshelf, fridge, pillow, bench)…',
      value: state.search,
      oninput: (e) => { state.search = e.target.value; render(); },
    }),
    h('div', { class: 'zone-bar' },
      ...ZONES.map((z) => h('button', {
        type: 'button',
        class: 'z-btn',
        'aria-pressed': String(state.zone === z),
        onclick: () => { state.zone = z; sfx('tap'); render(); },
      }, z)),
    ),
    h('div', { class: 'clue-bank' },
      ...filtered.map((c) => {
        const added = inTrailIds.has(c.id);
        return h('div', { class: `clue-row ${added ? 'added' : ''}` },
          h('div',
            h('div', { class: 'clue-spot' }, h('span', c.icon), h('span', c.spot), h('small', { style: 'opacity:.65;font-weight:400' }, `· ${c.zone}`)),
            h('p', { class: 'clue-rhyme' }, c.rhyme),
          ),
          button(added ? '+ Add Again' : '+ Add', () => addClue(c), {
            class: added ? 'btn soft' : 'btn',
            style: 'min-height:42px;padding:.3em .8em;font-size:.9rem',
          }),
        );
      }),
    ),
  );

  const titleIn = h('input', {
    value: state.huntTitle,
    maxlength: 48,
    oninput: (e) => { state.huntTitle = e.target.value; persist(); },
  });
  const prizeIn = h('input', {
    value: state.prize,
    maxlength: 80,
    oninput: (e) => { state.prize = e.target.value; persist(); },
  });

  const trailCard = h('div', { class: 'parch' },
    h('div', { class: 'row', style: 'justify-content:space-between' },
      h('h2', `Your Hunt Trail (${state.trail.length} Clues)`),
      button('🎲 Surprise 6 Clues', () => {
        state.trail = shuffle(CLUES).slice(0, 6).map((c, i) => ({ ...c, uid: `${c.id}_rnd_${i}` }));
        sfx('shuffle');
        persist();
        toast('Fresh 6-clue surprise trail ready!');
        render();
      }, { class: 'btn soft', style: 'min-height:40px;font-size:.88rem' }),
    ),
    h('div', { class: 'starter-row' },
      ...STARTER_HUNTS.map((sh) => h('button', {
        type: 'button',
        class: 'z-btn',
        onclick: () => {
          state.huntTitle = sh.name;
          state.prize = sh.prize;
          state.trail = sh.ids.map((id, i) => {
            const found = CLUES.find((c) => c.id === id);
            return found ? { ...found, uid: `${id}_st_${i}` } : null;
          }).filter(Boolean);
          sfx('magic');
          persist();
          toast(`Loaded "${sh.name}"!`);
          render();
        },
      }, `🗺️ ${sh.name}`)),
    ),
    h('label', { class: 'field' }, 'Hunt Title', titleIn),
    h('label', { class: 'field' }, 'Final Treasure Prize', prizeIn),
    state.trail.length === 0
      ? h('p', 'Your map is blank! Tap "+ Add" on any clue or pick a starter hunt above.')
      : h('div', { class: 'trail-list' },
        ...state.trail.map((item, idx) => h('div', { class: 'trail-item' },
          h('div', { class: 'trail-head' },
            h('div', { class: 'row', style: 'gap:8px' },
              h('span', { class: 'step-num' }, `Clue ${idx + 1}`),
              h('strong', `${item.icon || '⭐'} ${item.spot}`),
            ),
            h('div', { class: 'mini-btns' },
              idx > 0 && h('button', { type: 'button', 'aria-label': 'Move up', onclick: () => {
                [state.trail[idx - 1], state.trail[idx]] = [state.trail[idx], state.trail[idx - 1]];
                sfx('tick'); persist(); render();
              } }, '↑'),
              idx < state.trail.length - 1 && h('button', { type: 'button', 'aria-label': 'Move down', onclick: () => {
                [state.trail[idx + 1], state.trail[idx]] = [state.trail[idx], state.trail[idx + 1]];
                sfx('tick'); persist(); render();
              } }, '↓'),
              h('button', { type: 'button', 'aria-label': 'Remove clue', onclick: () => {
                state.trail.splice(idx, 1);
                sfx('close'); persist(); render();
              } }, '✕'),
            ),
          ),
          h('p', { class: 'clue-rhyme' }, item.rhyme),
          h('small', { style: 'color:#6b4b24' }, `Hider’s tip: ${item.hideTip}`),
        )),
      ),
    h('div', { class: 'row' },
      button('🧭 Play Clue Card Deck →', () => {
        if (!state.trail.length) { toast('Add at least 1 clue first!'); return; }
        state.deckIdx = 0;
        state.peekSpot = false;
        state.tab = 'deck';
        sfx('open');
        render();
      }),
      button('🖨️ Printable Sheet', () => {
        if (!state.trail.length) { toast('Add at least 1 clue first!'); return; }
        state.tab = 'print';
        sfx('page');
        render();
      }, { class: 'btn soft' }),
      state.trail.length > 0 && button('Clear Trail', async () => {
        if (await sure('Clear all clues?', 'Start with an empty hunt trail?', 'Clear')) {
          state.trail = [];
          persist();
          render();
        }
      }, { class: 'btn soft' }),
    ),
  );

  return h('div', { class: 'hm-grid' }, bankCard, trailCard);
}

function renderDeck() {
  if (!state.trail.length) {
    return h('div', { class: 'parch' },
      h('h2', 'No Clues Yet!'),
      h('p', 'Build your treasure trail first so we can deal out your big clue cards.'),
      button('Go to Hunt Builder', () => { state.tab = 'build'; render(); }),
    );
  }

  const total = state.trail.length;
  const finished = state.deckIdx >= total;
  const dots = h('div', { class: 'trail-dots' },
    ...state.trail.map((_, i) => h('div', {
      class: `t-dot ${i < state.deckIdx ? 'done' : i === state.deckIdx ? 'now' : ''}`,
    }, i < state.deckIdx ? '✓' : String(i + 1))),
    h('div', { class: `t-dot ${finished ? 'now' : ''}` }, '💎'),
  );

  const compass = h('div', { class: 'compass-wrap', svg: compassSvg(state.compassDeg) });

  if (finished) {
    return h('div', { class: 'deck-stage' },
      compass,
      dots,
      h('div', { class: 'treasure-box' },
        h('div', { style: 'font-size:3rem;line-height:1' }, '🏴‍☠️💎🎉'),
        h('h2', 'X Marks the Spot — You Found the Treasure!'),
        h('p', { style: 'font-size:1.25rem;font-weight:700;margin:0;max-width:none' }, state.prize),
        h('div', { class: 'row', style: 'justify-content:center;margin-top:6px' },
          button('Celebrate Again! 🎉', () => { sound.win(); }),
          button('Play Hunt Again', () => {
            state.deckIdx = 0;
            state.peekSpot = false;
            state.compassDeg = calm ? 0 : state.compassDeg + 180;
            sfx('shuffle');
            render();
          }, { class: 'btn soft' }),
          button('Edit Clues', () => { state.tab = 'build'; render(); }, { class: 'btn soft' }),
        ),
      ),
    );
  }

  const clue = state.trail[state.deckIdx];
  return h('div', { class: 'deck-stage' },
    h('div', { class: 'row', style: 'justify-content:center;gap:14px' },
      compass,
      h('div', { style: 'text-align:left' },
        h('h2', { style: 'margin:0;color:#ffe494' }, state.huntTitle),
        h('div', { style: 'opacity:.9;font-weight:700' }, `Clue ${state.deckIdx + 1} of ${total}`),
      ),
    ),
    dots,
    h('div', { class: 'big-card' },
      h('div', { class: 'row', style: 'justify-content:space-between' },
        h('span', { class: 'step-num' }, `CLUE #${state.deckIdx + 1}`),
        sayButton(() => `Clue number ${state.deckIdx + 1}. ${clue.rhyme.replace(/\n/g, ' ')}`),
      ),
      h('p', { class: 'clue-big' }, clue.rhyme),
      state.peekSpot
        ? h('div', { class: 'peek-box' }, `Hider’s Spot: ${clue.icon || '⭐'} ${clue.spot} — ${clue.hideTip}`)
        : null,
      h('div', { class: 'row', style: 'justify-content:center' },
        state.deckIdx > 0 && button('← Back', () => {
          state.deckIdx--;
          state.peekSpot = false;
          state.compassDeg = calm ? 0 : state.compassDeg - 95;
          sfx('page');
          render();
        }, { class: 'btn soft' }),
        button(state.peekSpot ? 'Hide Answer' : 'Grown-Up Peek 👀', () => {
          state.peekSpot = !state.peekSpot;
          sfx('tap');
          render();
        }, { class: 'btn soft' }),
        button(state.deckIdx === total - 1 ? 'Found the Treasure! 💎' : 'Found It! Next Clue →', () => {
          state.deckIdx++;
          state.peekSpot = false;
          state.compassDeg = calm ? 0 : state.compassDeg + 135 + Math.floor(Math.random() * 140);
          if (state.deckIdx >= total) {
            sound.win();
            party();
          } else {
            sfx('coin');
            sfx('sparkle', { vol: 0.65 });
          }
          render();
        }, { class: 'btn big', style: 'font-size:1.25rem;min-height:58px;background:#c8372d' }),
      ),
    ),
  );
}

function renderPrintSheet() {
  return h('div', { style: 'display:grid;gap:14px' },
    h('div', { class: 'parch no-print' },
      h('div', { class: 'row', style: 'justify-content:space-between' },
        h('div',
          h('h2', 'Printable Hunt Sheet'),
          h('p', { style: 'margin:0' }, 'Includes a Hider’s Answer Key at the top and dotted cut-out clue cards ready for scissors!'),
        ),
        h('div', { class: 'row' },
          button('🖨️ Print Hunt Sheet', () => { sfx('camera'); window.print(); }),
          button('← Back to Builder', () => { state.tab = 'build'; render(); }, { class: 'btn soft' }),
        ),
      ),
    ),
    h('div', { class: 'print-sheet' },
      h('div', { style: 'text-align:center;border-bottom:3px double #444;padding-bottom:10px' },
        h('h2', { style: 'margin:0;color:#222' }, `🗺️ ${state.huntTitle}`),
        h('p', { style: 'margin:4px 0 0;max-width:none' }, `Final Treasure Prize: ${state.prize}`),
      ),
      h('div', { class: 'print-key' },
        h('strong', 'Hider’s Secret Answer Key (Keep this part!)'),
        h('ol',
          h('li', h('strong', 'Hand Clue #1 directly to the explorers to start the hunt!')),
          ...state.trail.map((c, i) => {
            const next = state.trail[i + 1];
            return h('li', next
              ? `Hide Clue #${i + 2} at: ${c.spot} (${c.hideTip})`
              : `Hide the FINAL TREASURE ("${state.prize}") at: ${c.spot} (${c.hideTip})`);
          }),
        ),
      ),
      h('div', { class: 'cut-grid' },
        ...state.trail.map((c, i) => h('div', { class: 'cut-card' },
          h('div', { style: 'display:flex;justify-content:space-between;font-size:.85rem;font-weight:700' },
            h('span', `✂️ CLUE #${i + 1} of ${state.trail.length}`),
            h('span', state.huntTitle),
          ),
          h('p', c.rhyme),
        )),
        h('div', { class: 'cut-card', style: 'text-align:center;align-content:center' },
          h('h3', '💎 OFFICIAL TREASURE FOUND! 💎'),
          h('p', `You solved all ${state.trail.length} clues!\nYour prize: ${state.prize}`),
        ),
      ),
    ),
  );
}

function render() {
  topBar.replaceChildren(
    h('h1', 'House Hunt Maker'),
    h('div', { class: 'hm-tabs' },
      button(`🗺️ Build Hunt (${state.trail.length})`, () => { state.tab = 'build'; render(); }, { 'aria-pressed': String(state.tab === 'build') }),
      button('🧭 Clue Card Deck', () => { state.tab = 'deck'; render(); }, { 'aria-pressed': String(state.tab === 'deck') }),
      button('🖨️ Printable Sheet', () => { state.tab = 'print'; render(); }, { 'aria-pressed': String(state.tab === 'print') }),
    ),
  );

  if (state.tab === 'build') content.replaceChildren(renderBuilder());
  else if (state.tab === 'deck') content.replaceChildren(renderDeck());
  else content.replaceChildren(renderPrintSheet());
}

render();
