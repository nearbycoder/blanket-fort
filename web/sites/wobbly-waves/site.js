import { h, $, ready, stage, drag, modal, save, sound, api } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks, picture } from '/shared/scenery.js';
import { bunny } from '/shared/art.js';
import { wave } from './wave.js';
import { strings } from './strings.js';
import { bottles } from './bottles.js';
import { sand } from './sand.js';
import { ooo } from './ooo.js';
import { bus } from './voice.js';
const me = await ready, fx = sparks(), done = new Set(await save.get('done', []));
const TRY = [
  ['Wave', 'bend', 'Bend the wave with a finger', 'A sound is air wobbling. The shape of the wobble is what makes a flute sound like a flute.'], ['Wave', 'flat', 'Flatten it until it is silent', 'No wobble, no sound. That is why there is no sound in space. There is no air to wobble.'], ['Wave', 'loud', 'Make it as loud as it goes', 'Tall waves are loud. Small waves are quiet.'], ['Wave', 'high', 'Make the highest note', 'Lots of quick wobbles make a high note. Bats squeak too high for us to hear at all.'], ['Wave', 'low', 'Make the lowest note', 'Slow wobbles make a low note. Elephants rumble too low for us to hear.'], ['Wave', 'twin', 'Cancel a sound with its twin', 'One pushes while the other pulls, so nothing moves. Quiet headphones do exactly this.'], ['Wave', 'beat', 'Hear two waves that nearly match', 'They drift in and out of step, so it goes wow, wow, wow.'],
  ['Strings', 'pluck', 'Pluck a string', 'The string shakes the box, and the box shakes the air.'], ['Strings', 'short', 'Make a string short, then pluck it', 'Short strings wobble faster, so they sound higher.'], ['Strings', 'half', 'Make one exactly half as long', 'Half the string makes the same note, only higher. That jump is called an octave.'], ['Strings', 'tight', 'Tighten one right up', 'Tighter is quicker, and quicker is higher.'], ['Strings', 'floppy', 'Make one really floppy', 'Boing.'], ['Strings', 'mary', 'Play the lamb song', 'In 1877 Thomas Edison said this rhyme into his new machine, and the machine said it back. It was one of the first recordings ever.'],
  ['Bottles', 'both', 'Tap a bottle, then blow the same one', 'Tapping shakes the glass and the water. Blowing shakes the air on top.'], ['Bottles', 'same', 'Make two bottles sound the same', 'The same amount of water makes the same note.'], ['Bottles', 'order', 'Muddle them, then put them in order', 'Tapping: more water is lower. Blowing: more water is higher.'], ['Bottles', 'twinkle', 'Play the star song', 'You could do this with real bottles. Ask first.'],
  ['Sand', 'sand1', 'Find a sand pattern', 'The sand is bounced off the wobbly bits and lands on the bits that keep still.'], ['Sand', 'sand8', 'Find eight patterns', 'Ernst Chladni toured Europe doing this with a violin bow, more than 200 years ago. Napoleon loved it.'], ['Sand', 'plates', 'Find every plate pattern', 'All twelve. Violin makers use patterns like these to check their wood.'], ['Sand', 'drums', 'Find every drum pattern', 'All ten. A drum plays lots of these at once when you hit it.'],
  ['Madame Ooo', 'swoop', 'Swoop from low to high', 'Madame Ooo works like a theremin, a real instrument you play without touching it.'], ['Madame Ooo', 'wobble', 'Wobble your finger quickly', 'Singers and violin players do this on purpose. It is called vibrato.'], ['Madame Ooo', 'star', 'Sing the star song', 'She has asked for flowers.'], ['Madame Ooo', 'joy', 'Sing the joyful song', 'Beethoven could not hear at all when he wrote this one.'],
];
const main = $('#main'), view = h('div', { class: 'full' }), rooms = h('nav', { class: 'rooms', 'aria-label': 'Things to do' }), foot = h('div', { class: 'foot' }), note = h('button', { class: 'note', type: 'button', role: 'status', hidden: true, onclick: () => { note.hidden = true; } }); let now = null, timer; main.append(view);
const app = {
  fx, save, who: picture(bunny(me?.bunny ?? { fluff: '#ffc0d8', ears: 'up', wears: 'star' }), 160), on: (r) => now === r,
  say(text) { clearTimeout(timer); note.hidden = !text; note.textContent = text; sit(); if (text) timer = setTimeout(() => { note.hidden = true; }, 7000); },
  low: () => foot.offsetHeight + 12, shake: (n) => fx.shake(n),
  did(id, soft) { if (done.has(id)) return; const g = TRY.find((x) => x[1] === id); if (!g) return; done.add(id); save.set('done', [...done]); sfx('star'); sound.chime(done.size); if (soft) setTimeout(() => { if (note.hidden) app.say(g[3]); }, 7600); else app.say(g[3]); fx.burst(S.w / 2, 110, { n: 26, colours: ['#ffd23a', '#fff', '#ff8fa8'] }); stars(); if (done.size === TRY.length) setTimeout(() => sound.win(), 700); },
  tray() { if (now) foot.replaceChildren(...now.tray().flat().filter(Boolean)); sit(); },
}, sit = () => { note.style.top = '76px'; };
const R = {
  wave: ['Wave', wave(app), '<path d="M4 32q7-34 14 0t14 0 14 0 14 0" fill="none" stroke="#e8406a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>'],
  strings: ['Strings', strings(app), '<rect x="4" y="12" width="56" height="40" rx="16" fill="#e8a050"/><circle cx="38" cy="32" r="11" fill="#5a2a14"/><path d="M8 22h48M8 32h48M8 42h48" stroke="#fff" stroke-width="3"/><path d="M50 16v32" stroke="#ffd23a" stroke-width="5" stroke-linecap="round"/>'],
  bottles: ['Bottles', bottles(app), '<path d="M9 58V34q0-6 4-9V8h8v17q4 3 4 9v24z" fill="#cfeefa"/><path d="M9 58V44h16v14z" fill="#ff7a6a"/><path d="M38 58V34q0-6 4-9V8h8v17q4 3 4 9v24z" fill="#cfeefa"/><path d="M38 58V32h16v26z" fill="#4fb8f0"/><path d="M9 58V34q0-6 4-9V8h8v17q4 3 4 9v24zM38 58V34q0-6 4-9V8h8v17q4 3 4 9v24z" fill="none" stroke="#4a3a5a" stroke-width="3.500" stroke-linejoin="round"/>'],
  sand: ['Sand', sand(app), '<rect x="6" y="6" width="52" height="52" rx="8" fill="#5a2a5a"/><path d="M12 12l40 40M52 12L12 52M32 10q-14 22 0 44M10 32q22-14 44 0" fill="none" stroke="#ffd98a" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 6"/>'],
  ooo: ['Ooo', ooo(app), '<path d="M12 60Q8 6 32 6t20 54l-7-5-6 5-7-5-7 5-6-5z" fill="#b9b0f0"/><circle cx="25" cy="25" r="3.500" fill="#2a1a4a"/><circle cx="39" cy="25" r="3.500" fill="#2a1a4a"/><ellipse cx="32" cy="38" rx="6" ry="8" fill="#8a1a3a"/>'],
};
addEventListener('pointerdown', bus, { once: true });
const S = stage(view, (c, w, hh, dt) => { if (!now) return; fx.before(c); now.draw(c, w, hh, dt); fx.draw(c, dt); fx.after(c); });
const star = (on) => `<svg viewBox="0 0 64 64"><path d="M32 5l8 18 19 2-14 13 4 19-17-10-17 10 4-19L5 25l19-2z" fill="${on ? '#ffcf4a' : '#e6e9f4'}" stroke="${on ? '#b97a05' : '#a9b3c9'}" stroke-width="3" stroke-linejoin="round"/></svg>`;
const tally = h('button', { class: 'room tally', type: 'button', onclick: () => modal('Things to try', h('ul', { class: 'list' }, TRY.map(([where, id, n, why]) => h('li', { class: done.has(id) ? 'yes' : '', svg: star(done.has(id)) }, h('span', h('i', where), n), h('small', why))))) });
const stars = () => { tally.innerHTML = star(true); tally.append(`${done.size} of ${TRY.length}`); };
function go(id) { now?.close?.(); now = R[id][1]; save.set('room', id); $('.on', rooms)?.classList.remove('on'); $(`[data-r=${id}]`, rooms).classList.add('on'); app.tray(); app.say(''); now.open?.(); }
rooms.append(...Object.entries(R).map(([id, [n, , d]]) => h('button', { class: 'room', type: 'button', 'data-r': id, onclick: () => { if (now !== R[id][1]) { sfx('swoosh-in', { vol: .5 }); go(id); } }, svg: `<svg viewBox="0 0 64 64">${d}</svg>` }, n)), tally); view.append(rooms, note, foot); stars(); const was = await save.get('room', 'wave'); go(R[was] ? was : 'wave');
drag(S.canvas, { down: (x, y) => now.down(x, y), move: (x, y) => now.move(x, y), up: () => now.up() });
addEventListener('keydown', (e) => { if (/^(BUTTON|INPUT|A)$/.test(e.target.tagName) && !e.key.startsWith('Arrow')) return; now.key?.(e); }); addEventListener('keyup', (e) => now.keyup?.(e));
if (!done.size && now === R.wave[1]) app.say('Put a finger on the wave and bend it. Turn your sound up a bit first.');
const link = /^#open\/(\d+)/.exec(location.hash), kept = link && await api(`made/${link[1]}`).catch(() => null); if (kept?.data?.t) { go('wave'); R.wave[1].load(kept.data); app.say('Press Sing to hear it.'); }
