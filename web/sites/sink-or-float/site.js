import { h, $, ready, stage, drag, modal, save, sound } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks, picture } from '/shared/scenery.js';
import { bunny } from '/shared/art.js';
import { show } from './things.js';
import { bath } from './bath.js';
import { boats } from './boat.js';
import { sub } from './sub.js';
import { jar, JARGOALS } from './jar.js';
const me = await ready, fx = sparks(), done = new Set(await save.get('done', []));
const TRY = [
  ['Bath', 'right', 'Guess ten things right', 'It is not about big or small. It is about how heavy something is for its size.'], ['Bath', 'fooled', 'Be surprised', 'Good. Being surprised is how scientists find things out.'], ['Bath', 'push', 'Hold the beach ball under, then let go', 'It pushes a lot of water out of the way, and the water wants its place back.'], ['Bath', 'sponge', 'Give the sponge a drink', 'The holes were full of air. Now they are full of water.'], ['Bath', 'eureka', 'Make the bath overflow', 'Anything you put in shoves the water up. A man called Archimedes worked that out in his bath, about 2,200 years ago.'], ['Bath', 'all', 'Test everything on the shelf', 'You are now the person to ask.'],
  ['Boats', 'tip', 'Sink a boat', 'Once water gets in over the side, there is no air left to hold it up.'], ['Boats', 'scrunch', 'Drop the foil in as a ball', 'Exactly the same foil. A boat floats because its shape is full of air. That is how steel ships do it.'], ['Boats', 'd15', 'Carry 15 ducks', 'The boat goes down until it has pushed away its own weight in water, ducks and all.'], ['Boats', 'd20', 'Carry 20 ducks', 'The best shape is half as high as it is wide.'], ['Boats', 'jobs', 'Finish all eight ferry jobs', 'The ducks have clubbed together and bought you a hat.'],
  ['Submarine', 'hover', 'Hang perfectly still under the water', 'Just as heavy as the water around you, so you go neither up nor down.'], ['Submarine', 'sub1', 'Finish a dive', 'Real submarines have tanks just like these.'], ['Submarine', 'subs', 'Finish all eight dives', 'Captain. That is you now.'],
  ...JARGOALS.map((g) => ['Jar', ...g]),
];
const main = $('#main'), view = h('div', { class: 'full' }), rooms = h('nav', { class: 'rooms', 'aria-label': 'Things to do' }), foot = h('div', { class: 'foot' }), note = h('button', { class: 'note', type: 'button', role: 'status', hidden: true, onclick: () => { note.hidden = true; } }); let now = null, timer; main.append(view);
const app = {
  fx, save, who: picture(bunny(me?.bunny ?? { fluff: '#cfe8ff', ears: 'flop', wears: 'bow' }), 160), on: (r) => now === r,
  say(text) { clearTimeout(timer); note.hidden = !text; note.textContent = text; sit(); if (text) timer = setTimeout(() => { note.hidden = true; }, 7000); },
  low: () => foot.offsetHeight + 12, shake: (n) => fx.shake(n), pic(id) { const cv = h('canvas', { width: 96, height: 96 }); show(cv.getContext('2d'), id, 48, 48, 38); return cv; },
  did(id, soft) { if (done.has(id)) return; const g = TRY.find((x) => x[1] === id); if (!g) return; done.add(id); save.set('done', [...done]); sfx('star'); sound.chime(done.size); if (soft) setTimeout(() => { if (note.hidden) app.say(g[3]); }, 7600); else app.say(g[3]); fx.burst(S.w / 2, 110, { n: 26, colours: ['#ffd23a', '#fff', '#ff8fa8'] }); stars(); if (done.size === TRY.length) setTimeout(() => sound.win(), 700); },
  tray() { if (now) foot.replaceChildren(...now.tray().flat().filter(Boolean)); sit(); },
}, sit = () => { note.style.top = now?.high ? '76px' : 'auto'; note.style.bottom = now?.high ? 'auto' : `${foot.offsetHeight + 24}px`; };
const R = {
  bath: ['Bath', bath(app), '<path d="M4 28h56v8q0 18-18 18H22Q4 54 4 36z" fill="#fff" stroke="#3a8ac0" stroke-width="4"/><path d="M12 28V14q0-8 8-8t8 7" fill="none" stroke="#8b93ad" stroke-width="5" stroke-linecap="round"/><circle cx="40" cy="20" r="8" fill="#ffd23a"/><path d="M14 54l-3 6M50 54l3 6" stroke="#ffc53a" stroke-width="5" stroke-linecap="round"/>'],
  boats: ['Boats', boats(app), '<path d="M8 26v20h48V26" fill="none" stroke="#8b93ad" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="24" cy="34" r="9" fill="#ffd23a"/><circle cx="42" cy="34" r="9" fill="#ffd23a"/><path d="M2 54q8-6 15 0t15 0 15 0 15 0" fill="none" stroke="#3a9ad8" stroke-width="5" stroke-linecap="round"/>'],
  sub: ['Submarine', sub(app), '<ellipse cx="34" cy="38" rx="26" ry="15" fill="#ffc93a"/><path d="M28 24v-9h12v9M34 15V6h8" fill="none" stroke="#e8a010" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="42" cy="37" r="8" fill="#d8f3ff" stroke="#8a5a0a" stroke-width="3"/><path d="M8 38L2 28v20z" fill="#e0502a"/>'],
  jar: ['Jar', jar(app), '<path d="M16 6h32v46q0 6-6 6H22q-6 0-6-6z" fill="#fff"/><path d="M16 44h32v8q0 6-6 6H22q-6 0-6-6z" fill="#eaa21c"/><path d="M16 31h32v13H16z" fill="#46c46e"/><path d="M16 19h32v12H16z" fill="#4fb0f0"/><path d="M14 6h36M16 6v46q0 6 6 6h20q6 0 6-6V6" fill="none" stroke="#3a6a8a" stroke-width="4" stroke-linecap="round"/>'],
};
const S = stage(view, (c, w, hh, dt) => { if (!now) return; fx.before(c); now.draw(c, w, hh, dt); fx.draw(c, dt); fx.after(c); });
const star = (on) => `<svg viewBox="0 0 64 64"><path d="M32 5l8 18 19 2-14 13 4 19-17-10-17 10 4-19L5 25l19-2z" fill="${on ? '#ffcf4a' : '#e6e9f4'}" stroke="${on ? '#b97a05' : '#a9b3c9'}" stroke-width="3" stroke-linejoin="round"/></svg>`;
const tally = h('button', { class: 'room tally', type: 'button', onclick: () => modal('Things to try', h('ul', { class: 'list' }, TRY.map(([where, id, n, why]) => h('li', { class: done.has(id) ? 'yes' : '', svg: star(done.has(id)) }, h('span', h('i', where), n), h('small', why))))) });
const stars = () => { tally.innerHTML = star(true); tally.append(`${done.size} of ${TRY.length}`); };
function go(id) { now?.close?.(); now = R[id][1]; save.set('room', id); $('.on', rooms)?.classList.remove('on'); $(`[data-r=${id}]`, rooms).classList.add('on'); app.tray(); app.say(''); now.open?.(); }
rooms.append(...Object.entries(R).map(([id, [n, , d]]) => h('button', { class: 'room', type: 'button', 'data-r': id, onclick: () => { if (now !== R[id][1]) { sfx('swoosh-in', { vol: .5 }); go(id); } }, svg: `<svg viewBox="0 0 64 64">${d}</svg>` }, n)), tally); view.append(rooms, note, foot); stars(); const was = await save.get('room', 'bath'); go(R[was] ? was : 'bath');
drag(S.canvas, { down: (x, y) => now.down(x, y), move: (x, y) => now.move(x, y), up: () => now.up() });
addEventListener('keydown', (e) => { if (/^(BUTTON|INPUT|A)$/.test(e.target.tagName) && !e.key.startsWith('Arrow')) return; now.key?.(e); }); addEventListener('keyup', (e) => now.keyup?.(e));
if (!done.size && now === R.bath[1]) app.say('Pick something from the shelf. Will it sink, or will it float?');
