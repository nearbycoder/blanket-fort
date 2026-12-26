import { h, $, ready, save, button, toast, calm } from '/shared/fort.js';
import { SCALES, PRESETS, playDrum, playBass, playChord, playMelody } from './synth.js';

await ready;
const main = $('#main');

const saved = await save.get('family_band_v1', null);

const state = {
  scaleId: saved?.scaleId ?? SCALES[0].id,
  presetId: saved?.presetId ?? PRESETS[0].id,
  bpm: saved?.bpm ?? 102,
  beatOn: false,
  backingOn: true,
  tabletop: false,
  step: 0,
};

const persist = () => save.set('family_band_v1', {
  scaleId: state.scaleId,
  presetId: state.presetId,
  bpm: state.bpm,
});

const getScale = () => SCALES.find((s) => s.id === state.scaleId) || SCALES[0];
const getPreset = () => PRESETS.find((p) => p.id === state.presetId) || PRESETS[0];

const DRUM_PADS = [
  { id: 'kick', label: 'Kick', sub: 'Thump', kbd: '1', bg: '#dc4b3e' },
  { id: 'snare', label: 'Snare', sub: 'Snap', kbd: '2', bg: '#e86f42' },
  { id: 'hat', label: 'Hi-Hat', sub: 'Tss', kbd: '3', bg: '#f0944d' },
  { id: 'bongo', label: 'Bongo', sub: 'Boop', kbd: '4', bg: '#c94c5b' },
];

const BASS_KEYS = ['A', 'S', 'D', 'F', 'G'];
const CHORD_KEYS = ['Z', 'X', 'C', 'V'];
const MELODY_KEYS = ['Y', 'U', 'I', 'O', 'P', 'H', 'J', 'K'];
const MELODY_COLORS = ['#7c63e6', '#8d6ee8', '#9e79eb', '#ad83ee', '#7184ec', '#5ea1e8', '#52b8df', '#5cc8c8'];

let beatTimer = null;
let padRefs = new Map();

function flashPad(key) {
  const el = padRefs.get(key);
  if (!el) return;
  el.classList.add('hit');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('hit'), calm ? 70 : 140);
}

function triggerDrum(id, vol = 0.92) {
  playDrum(id, vol);
  flashPad(`drum:${id}`);
}

function triggerBass(idx, vol = 0.88) {
  const sc = getScale();
  const note = sc.bass[idx];
  if (!note) return;
  playBass(note.midi, vol);
  flashPad(`bass:${idx}`);
}

function triggerChord(idx, vol = 0.74) {
  const sc = getScale();
  const ch = sc.chords[idx];
  if (!ch) return;
  playChord(ch.notes, vol);
  flashPad(`chord:${idx}`);
}

function triggerMelody(idx, vol = 0.88) {
  const sc = getScale();
  const note = sc.melody[idx];
  if (!note) return;
  playMelody(note.midi, vol);
  flashPad(`mel:${idx}`);
}

function stopBeat() {
  if (beatTimer) {
    clearInterval(beatTimer);
    beatTimer = null;
  }
  state.beatOn = false;
  updateBeatLeds(-1);
}

function updateBeatLeds(stepIdx) {
  const leds = document.querySelectorAll('.b-led');
  const beatNum = stepIdx >= 0 ? Math.floor(stepIdx / 2) % 4 : -1;
  leds.forEach((l, i) => l.classList.toggle('on', i === beatNum));
}

function startBeat() {
  stopBeat();
  state.beatOn = true;
  state.step = 0;
  const tick = () => {
    const preset = getPreset();
    const s = state.step % 8;
    updateBeatLeds(s);
    for (const d of preset.drums[s]) triggerDrum(d, 0.52);
    if (state.backingOn && s % 4 === 0) {
      const barPart = Math.floor(state.step / 4) % preset.chordSeq.length;
      const chIdx = preset.chordSeq[barPart];
      const bIdx = preset.bassSeq[barPart];
      triggerChord(chIdx, 0.36);
      triggerBass(bIdx, 0.44);
    }
    state.step = (state.step + 1) % 32;
  };
  tick();
  beatTimer = setInterval(tick, (60000 / state.bpm) / 2);
}

function loadPreset(preset, autoPlay = true) {
  state.presetId = preset.id;
  state.scaleId = preset.scaleId;
  state.bpm = preset.bpm;
  persist();
  if (autoPlay) startBeat();
  else if (state.beatOn) startBeat();
  toast(`Jam loaded: ${preset.name}!`);
  render();
}

// ---- Keyboard multi-player jamming!
addEventListener('keydown', (e) => {
  if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
  if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target?.tagName)) return;
  const k = e.key.toUpperCase();
  if (k === ' ') {
    e.preventDefault();
    if (state.beatOn) stopBeat(); else startBeat();
    render();
    return;
  }
  const dIdx = DRUM_PADS.findIndex((d) => d.kbd === k || ['Q', 'W', 'E', 'R'][DRUM_PADS.indexOf(d)] === k);
  if (dIdx >= 0) { triggerDrum(DRUM_PADS[dIdx].id); return; }
  const bIdx = BASS_KEYS.indexOf(k);
  if (bIdx >= 0) { triggerBass(bIdx); return; }
  const cIdx = CHORD_KEYS.indexOf(k);
  if (cIdx >= 0) { triggerChord(cIdx); return; }
  const mIdx = MELODY_KEYS.indexOf(k);
  if (mIdx >= 0) { triggerMelody(mIdx); }
});

addEventListener('pagehide', stopBeat);

// ---- UI Shell
const wrap = h('div', { class: 'band-wrap' });
const barEl = h('div', { class: 'band-bar' });
const presetBar = h('div', { class: 'preset-row' });
const gridEl = h('div', { class: 'band-grid' });
main.append(wrap);
wrap.append(barEl, presetBar, gridEl);

function makePad(refKey, props, onHit, ...kids) {
  const btn = h('button', {
    type: 'button',
    class: 'inst-pad',
    ...props,
    onpointerdown: (e) => {
      e.preventDefault();
      onHit();
    },
  }, ...kids);
  padRefs.set(refKey, btn);
  return btn;
}

function render() {
  padRefs = new Map();
  const sc = getScale();

  const scaleSelect = h('select', {
    'aria-label': 'Musical Key and Scale',
    onchange: (e) => {
      state.scaleId = e.target.value;
      persist();
      toast(`Switched key to ${getScale().name}!`);
      render();
    },
  }, ...SCALES.map((s) => h('option', { value: s.id, selected: s.id === state.scaleId }, `🎵 ${s.name}`)));

  const bpmSlider = h('input', {
    type: 'range',
    min: 70,
    max: 130,
    value: state.bpm,
    'aria-label': 'Tempo BPM',
    oninput: (e) => {
      state.bpm = Number(e.target.value);
      const lbl = $('#bpm-val');
      if (lbl) lbl.textContent = `${state.bpm} BPM`;
      if (state.beatOn) startBeat();
      persist();
    },
  });

  barEl.replaceChildren(
    h('h1', 'Living Room Band'),
    h('div', { class: 'controls' },
      scaleSelect,
      button(state.beatOn ? '⏹ Stop Auto-Beat' : '▶ Auto-Beat', () => {
        if (state.beatOn) stopBeat(); else startBeat();
        render();
      }, { 'aria-pressed': String(state.beatOn) }),
      h('div', { class: 'beat-strip', 'aria-hidden': 'true' },
        h('span', { class: 'b-led down' }),
        h('span', { class: 'b-led' }),
        h('span', { class: 'b-led' }),
        h('span', { class: 'b-led' }),
      ),
      h('div', { class: 'bpm-box' }, bpmSlider, h('span', { id: 'bpm-val' }, `${state.bpm} BPM`)),
      button(state.backingOn ? 'Band Backing: ON' : 'Drums Only', () => {
        state.backingOn = !state.backingOn;
        render();
      }, { class: 'btn soft', 'aria-pressed': String(state.backingOn) }),
      button(state.tabletop ? 'Tabletop Flip: ON' : 'Tabletop Flip', () => {
        state.tabletop = !state.tabletop;
        render();
      }, { class: 'btn soft', 'aria-pressed': String(state.tabletop), title: 'Flip top two zones upside-down for sitting face-to-face' }),
    ),
  );

  presetBar.replaceChildren(
    h('strong', { style: 'color:#ffe28a;font-size:.9rem' }, '6 Preset Jams:'),
    ...PRESETS.map((p) => h('button', {
      type: 'button',
      class: 'p-chip',
      'aria-pressed': String(state.presetId === p.id && state.beatOn),
      onclick: () => loadPreset(p, true),
    }, `✨ ${p.name}`)),
  );

  gridEl.className = `band-grid ${state.tabletop ? 'tabletop' : ''}`;

  const drumsZone = h('section', { class: 'zone', style: '--zc:#e05a47;--zl:#ffb6a8' },
    h('div', { class: 'zone-head' },
      h('span', { class: 'zone-title' }, '🥁 Drums'),
      h('span', { class: 'zone-sub' }, 'Keys 1-4 / Q-R'),
    ),
    h('div', { class: 'pad-grid drums' },
      ...DRUM_PADS.map((d) => makePad(`drum:${d.id}`, { style: `--pb:${d.bg};--pt:#fff` }, () => triggerDrum(d.id),
        h('span', { class: 'kbd' }, d.kbd),
        h('span', d.label),
        h('small', d.sub),
      )),
    ),
  );

  const bassZone = h('section', { class: 'zone', style: '--zc:#f0a528;--zl:#ffe18c' },
    h('div', { class: 'zone-head' },
      h('span', { class: 'zone-title' }, '🎸 Warm Bass'),
      h('span', { class: 'zone-sub' }, 'Keys A-G'),
    ),
    h('div', { class: 'pad-grid bass' },
      ...sc.bass.map((b, i) => makePad(`bass:${i}`, { style: `--pb:${i % 2 ? '#e59a24' : '#f2b83a'};--pt:#261805` }, () => triggerBass(i),
        h('span', { class: 'kbd' }, BASS_KEYS[i]),
        h('span', b.label),
        h('small', 'Pluck'),
      )),
    ),
  );

  const chordsZone = h('section', { class: 'zone', style: '--zc:#27a88a;--zl:#90f0d6' },
    h('div', { class: 'zone-head' },
      h('span', { class: 'zone-title' }, '🎹 Cosy Chords'),
      h('span', { class: 'zone-sub' }, 'Keys Z-V'),
    ),
    h('div', { class: 'pad-grid chords' },
      ...sc.chords.map((c, i) => makePad(`chord:${i}`, { style: `--pb:${i % 2 ? '#20947a' : '#2db596'};--pt:#fff` }, () => triggerChord(i),
        h('span', { class: 'kbd' }, CHORD_KEYS[i]),
        h('span', c.label),
        h('small', c.sub),
      )),
    ),
  );

  const melodyZone = h('section', { class: 'zone', style: '--zc:#8a72ee;--zl:#d5c9ff' },
    h('div', { class: 'zone-head' },
      h('span', { class: 'zone-title' }, '✨ Marimba Melody'),
      h('span', { class: 'zone-sub' }, 'Keys Y-P, H-K'),
    ),
    h('div', { class: 'pad-grid melody' },
      ...sc.melody.map((m, i) => makePad(`mel:${i}`, { style: `--pb:${MELODY_COLORS[i]};--pt:#fff` }, () => triggerMelody(i),
        h('span', { class: 'kbd' }, MELODY_KEYS[i]),
        h('span', m.label),
      )),
    ),
  );

  gridEl.replaceChildren(drumsZone, bassZone, chordsZone, melodyZone);
}

render();
