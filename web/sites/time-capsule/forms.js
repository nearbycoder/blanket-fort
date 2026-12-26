// Every little sheet you fill in. Each one tells you about changes as they happen, and resolves when it closes.
import { h, modal, clamp, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { painter, COLOURS as INKS, BRUSHES } from '/shared/paint.js';
import { ART, HUES, name, FAVES, MOODS, BITS, GUESSES, STARTS } from './bits.js';
import { COLOURS, PATTERNS, STICKERS, GARDEN_THEMES, tin } from './garden.js';

const sheet = (title, body, done = 'Pop it in') => new Promise((ok) => {
  const d = modal(title, h('div', { class: 'wide' }, body), h('div', { class: 'row', style: 'justify-content:center;margin-top:16px' }, h('button', { class: 'big s', type: 'button', onclick: () => d.close() }, done)));
  d.addEventListener('close', () => { sfx('close', { vol: .4 }); ok(); });
});

export const art = (v) => (HUES[v] ? h('span', { class: 'hue', style: `background:${HUES[v]}` }) : ART[v] ? h('span', { svg: ART[v] }) : null);
const tile = (v, on, fn) => h('button', { class: 'pickb', type: 'button', 'aria-pressed': String(on), onclick: fn }, art(v), name(v));
const mark = (box, el) => box.querySelectorAll('[aria-pressed]').forEach((b) => b.setAttribute('aria-pressed', String(b === el)));

export function chooser(list, now, set, own = true) {
  const box = h('div', { class: 'picks', style: 'max-height:42vh;overflow:auto;padding:2px' });
  const other = h('input', { maxlength: 26, autocomplete: 'off', placeholder: 'Type it here', value: now && !list.includes(now) ? now : '' });
  for (const v of list) box.append(tile(v, now === v, (e) => { mark(box, e.currentTarget); other.value = ''; sfx('pop'); set(v); }));
  other.addEventListener('input', () => { mark(box, null); set(other.value.trim() || null); });
  return h('div', box, own && h('label', { class: 'own' }, 'Something else?', other));
}

export const one = (title, list, now, set, own = true, done = 'That is the one') => sheet(title, chooser(list, now, set, own), done);

export function note(text, set, title = 'A note to older you') {
  const area = h('textarea', { class: 'paper', maxlength: 900, 'aria-label': title });
  area.value = text ?? '';
  area.addEventListener('input', () => { set(area.value); if (Math.random() < .3) sfx('pencil', { vol: .25 }); });
  const add = (s) => { area.value += (area.value && !area.value.endsWith('\n') ? '\n' : '') + s + ' '; set(area.value); area.focus(); sfx('page', { vol: .5 }); };
  return sheet(title, h('div',
    h('div', { class: 'chips', style: 'max-height:132px;overflow:auto;padding:2px' }, STARTS.map((s) => h('button', { type: 'button', onclick: () => add(s) }, s))),
    area,
    h('p', { style: 'margin:10px 0 0;max-width:none' }, 'Only you can read this. Somebody can help you with the writing.')
  ));
}

export async function drawing(src, set, title = 'A drawing for later') {
  const p = painter({ width: 640, height: 430, paper: '#fffdf5', brush: 'crayon', colour: INKS[6], size: 12 });
  await p.load(src);
  let used = false;
  p.onchange = () => { used = true; };
  const inks = h('div', { class: 'inks' }, INKS.map((q) => h('button', { type: 'button', 'aria-label': 'Colour', 'aria-pressed': String(q === p.colour), style: `background:${q}`, onclick: (e) => { mark(inks, e.currentTarget); p.colour = q; if (p.brush === 'rub') p.brush = 'crayon'; sfx('tick'); } })));
  const kit = h('div', { class: 'chips', style: 'justify-content:center;margin:6px 0 0' }, ['crayon', 'pen', 'paint', 'rainbow', 'stars', 'fill', 'rub'].map((b) => h('button', { type: 'button', 'aria-pressed': String(b === p.brush), onclick: (e) => { mark(kit, e.currentTarget); p.brush = b; p.size = b === 'pen' ? 8 : b === 'crayon' ? 12 : 16; sfx('brush'); } }, BRUSHES[b])), h('button', { type: 'button', onclick: () => { p.undo(); sfx('undo'); } }, 'Undo'));
  await sheet(title, h('div', { class: 'easel' }, p.canvas, inks, kit));
  if (!used) return;
  let q = .85, out;
  const small = h('canvas', { width: 560, height: 376 });
  small.getContext('2d').drawImage(p.canvas, 0, 0, 560, 376);
  do { out = small.toDataURL('image/webp', q); q -= .15; } while (out.length > 88000 && q > .1);
  if (out.length > 95000) {
    const s = h('canvas', { width: 380, height: 255 });
    s.getContext('2d').drawImage(p.canvas, 0, 0, 380, 255);
    out = s.toDataURL('image/webp', .5);
  }
  set(out);
}

export function faves(all, set) {
  let at = 0;
  const tabs = h('div', { class: 'tabs' }), hold = h('div');
  const show = () => {
    const [k, q, list] = FAVES[at];
    tabs.replaceChildren(...FAVES.map(([kk, qq], i) => h('button', {
      type: 'button', class: all[kk] ? 'in' : '', 'aria-pressed': String(i === at),
      onclick: () => { at = i; sfx('page', { vol: .5 }); show(); },
    }, qq.replace('Best ', '').replace(/^thing to |^place to |^kind of /, '').replace(/^./, (s) => s.toUpperCase()))));
    hold.replaceChildren(h('h3', q), chooser(list, all[k], (v) => { v ? all[k] = v : delete all[k]; set(all); tabs.children[at].className = all[k] ? 'in' : ''; }));
  };
  show();
  return sheet('Favourite things, today', h('div', tabs, hold));
}

export const moods = (v, set, title = 'How do you feel today?') => one(title, MOODS, v, set, false);

export function bits(list, set) {
  const box = h('div', { class: 'picks', style: 'max-height:48vh;overflow:auto;padding:2px' }, BITS.map((k) => h('button', {
    class: 'pickb', type: 'button', 'aria-pressed': String(list.includes(k)),
    onclick: (e) => {
      const i = list.indexOf(k);
      i >= 0 ? list.splice(i, 1) : list.length < 6 && list.push(k);
      e.currentTarget.setAttribute('aria-pressed', String(list.includes(k)));
      sfx(i >= 0 ? 'pop' : { shell: 'squeak', marble: 'marble', key: 'coin', coin: 'coin', feather: 'whoosh', pebble: 'knock', bell: 'chime', dice: 'dice' }[k] ?? 'match', { vol: .6 });
      set(list);
    },
  }, art(k), name(k))));
  return sheet('Treasures (36). Pick up to six.', box);
}

export function guesses(all, set) {
  return sheet('What will it be like, that day? (15 prompts)', h('div', { style: 'max-height:52vh;overflow:auto;padding:2px 6px 2px 2px' },
    GUESSES.map(([k, q, list]) => {
      const row = h('div', { class: 'chips' }, list.map((v) => h('button', {
        type: 'button', 'aria-pressed': String(all[k] === v),
        onclick: (e) => {
          const off = all[k] === v;
          off ? delete all[k] : all[k] = v;
          mark(row, off ? null : e.currentTarget);
          sfx(off ? 'pop' : 'twinkle', { vol: .6 });
          set(all);
        },
      }, v)));
      return h('div', h('h3', { style: 'margin:6px 0 7px' }, q), row);
    }),
    h('label', { class: 'own' }, 'And one more guess of your own', h('input', { maxlength: 70, autocomplete: 'off', value: all.own ?? '', oninput: (e) => { e.target.value.trim() ? all.own = e.target.value.trim() : delete all.own; set(all); } }))
  ));
}

export function giraffe(cm, set, was = null, fixed = false) {
  const lo = 40, hi = 200, cv = h('canvas', { width: 540, height: 800 }), c = cv.getContext('2d'), out = h('output'), Y = (v) => 775 - (v - lo) / (hi - lo) * 720;
  let v = cm ?? was ?? 115, t = 0; c.lineCap = 'round';
  const paint = () => {
    t += .016; c.fillStyle = '#d8efff'; c.fillRect(0, 0, 540, 800); c.fillStyle = '#a4d878'; c.fillRect(0, 768, 540, 32);
    c.fillStyle = '#ffd05a'; c.beginPath(); c.roundRect(70, 90, 96, 690, 40); c.fill();
    c.fillStyle = '#d98a3a'; for (let i = 0; i < 15; i++) { c.beginPath(); c.ellipse(90 + i * 37 % 58, 150 + i * 42, 13, 17, i, 0, 7); c.fill(); }
    const n = Math.sin(t * 1.6) * 4;
    c.save(); c.translate(120, 66 + n); c.fillStyle = '#d98a3a'; c.fillRect(-28, -56, 8, 30); c.fillRect(18, -56, 8, 30); c.beginPath(); c.arc(-24, -56, 9, 0, 7); c.arc(22, -56, 9, 0, 7); c.fill(); c.fillStyle = '#ffd05a'; c.beginPath(); c.ellipse(-52, -14, 22, 10, -.3, 0, 7); c.ellipse(52, -14, 22, 10, .3, 0, 7); c.fill(); c.beginPath(); c.ellipse(0, 0, 44, 38, 0, 0, 7); c.fill(); c.fillStyle = '#fff0c0'; c.beginPath(); c.ellipse(0, 24, 34, 22, 0, 0, 7); c.fill(); c.fillStyle = '#2a2440'; for (const q of [-1, 1]) { c.beginPath(); c.ellipse(q * 18, -6, 5, t % 4 > 3.85 ? 1 : 7, 0, 0, 7); c.fill(); c.beginPath(); c.arc(q * 9, 18, 3, 0, 7); c.fill(); } c.strokeStyle = '#2a2440'; c.lineWidth = 4; c.beginPath(); c.moveTo(-12, 29); c.quadraticCurveTo(0, 39, 12, 29); c.stroke(); c.restore();
    c.textBaseline = 'middle'; c.textAlign = 'left';
    for (let q = lo; q <= hi; q += 5) { const big = q % 10 === 0; c.strokeStyle = '#4a3a9a'; c.lineWidth = big ? 5 : 3; c.beginPath(); c.moveTo(196, Y(q)); c.lineTo(big ? 236 : 218, Y(q)); c.stroke(); if (q % 20 === 0) { c.fillStyle = '#4a3a9a'; c.font = '700 30px Andika'; c.fillText(q, 246, Y(q)); } }
    if (was) { c.setLineDash([14, 12]); c.strokeStyle = '#8a7ad8'; c.lineWidth = 7; c.beginPath(); c.moveTo(176, Y(was)); c.lineTo(530, Y(was)); c.stroke(); c.setLineDash([]); }
    c.strokeStyle = '#e4572e'; c.lineWidth = 9; c.beginPath(); c.moveTo(176, Y(v)); c.lineTo(530, Y(v)); c.stroke();
    c.fillStyle = '#e4572e'; c.beginPath(); c.roundRect(390, Y(v) - 32, 140, 64, 30); c.fill();
    c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '34px "Bagel Fat One"'; c.fillText(v, 460, Y(v) + 1);
    out.textContent = v + ' cm';
    if (cv.isConnected && !calm) requestAnimationFrame(paint);
  };
  const put = (q, s = true) => { const n = clamp(Math.round(q), lo, hi); if (n !== v && s) sfx('tick', { rate: .8 + (n - lo) / 160, vol: .4 }); v = n; set(v); if (calm) paint(); };
  const at = (e) => { const r = cv.getBoundingClientRect(); put(lo + (775 - (e.clientY - r.top) / r.height * 800) / 720 * (hi - lo)); };
  let held = false;
  if (!fixed) {
    cv.addEventListener('pointerdown', (e) => { held = true; cv.setPointerCapture(e.pointerId); at(e); });
    cv.addEventListener('pointermove', (e) => held && at(e));
    for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, () => { held = false; });
  }
  setTimeout(paint, 30);
  if (fixed) return h('div', { class: 'tallq' }, cv);
  return h('div', { class: 'tallq' }, cv, h('div', { class: 'side' }, h('button', { class: 'big s', type: 'button', 'aria-label': 'One taller', onclick: () => put(v + 1) }, 'Up'), out, h('button', { class: 'big s', type: 'button', 'aria-label': 'One shorter', onclick: () => put(v - 1) }, 'Down'), h('p', 'Slide the red line. Somebody can measure you with a book flat on your head.')));
}
export const tall = (v, set) => sheet('How tall are you?', giraffe(v, set));

export function paint(d, set) {
  const cv = h('canvas', { width: 480, height: 330, style: 'width:220px;margin:0 auto' }), c = cv.getContext('2d');
  const show = () => { c.clearRect(0, 0, 480, 330); tin(c, 240, 292, 2.1, d.look, { awake: true }); set(d); };
  const row = (label, key, list, face) => {
    const r = h('div', { class: 'chips', style: 'justify-content:center;max-height:112px;overflow:auto;padding:2px' }, list.map((v, i) => h('button', {
      type: 'button',
      'aria-label': key + ' ' + (typeof v === 'string' && v[0] !== '#' ? v : i + 1),
      'aria-pressed': String((d.look[key] ?? 0) === i),
      style: v[0] === '#' ? `background:${v};width:40px;height:40px;border-radius:50%;min-height:40px;padding:0` : 'min-height:38px;padding:4px 10px',
      onclick: (e) => { d.look[key] = i; mark(r, e.currentTarget); sfx(key === 'colour' ? 'brush' : 'stamp', { vol: .6 }); show(); },
    }, face ? face(v) : null)));
    return h('div', h('h3', { style: 'margin:8px 0 5px;text-align:center;font-size:1rem' }, label), r);
  };
  const cap = (s) => s[0].toUpperCase() + s.slice(1);
  setTimeout(show, 30);
  return sheet('Decorate your tin', h('div',
    cv,
    row('Colours (20)', 'colour', COLOURS),
    row('Patterns (18)', 'pattern', PATTERNS, cap),
    row('Stickers (18)', 'sticker', STICKERS, (s) => (s === 'none' ? 'No sticker' : cap(s))),
    h('label', { class: 'own' }, 'What is it called?', h('input', { maxlength: 24, autocomplete: 'off', value: d.name ?? '', placeholder: 'My tin', oninput: (e) => { d.name = e.target.value.trim(); set(d); } }))
  ), 'Lovely');
}

export function gardenLook(G, onChange) {
  const spotsRow = h('div', { class: 'chips', style: 'justify-content:center' });
  const hemiRow = h('div', { class: 'chips', style: 'justify-content:center' });
  const paintUI = () => {
    spotsRow.replaceChildren(...Object.entries(GARDEN_THEMES).map(([k, label]) => h('button', {
      type: 'button', 'aria-pressed': String((G.theme ?? 'orchard') === k),
      onclick: () => { G.theme = k; sfx(k === 'beach' ? 'waves' : 'sparkle', { vol: .5 }); onChange(); paintUI(); },
    }, label)));
    hemiRow.replaceChildren(
      h('button', { type: 'button', 'aria-pressed': String(!G.south), onclick: () => { G.south = false; sfx('wind', { vol: .4 }); onChange(); paintUI(); } }, 'Northern Hemisphere'),
      h('button', { type: 'button', 'aria-pressed': String(!!G.south), onclick: () => { G.south = true; sfx('wind', { vol: .4 }); onChange(); paintUI(); } }, 'Southern Hemisphere (Dec = Summer!)')
    );
  };
  paintUI();
  return sheet('Magical Garden & Seasons', h('div',
    h('h3', { style: 'margin:0 0 8px;text-align:center' }, 'Choose your magical garden spot (6)'),
    spotsRow,
    h('h3', { style: 'margin:16px 0 8px;text-align:center' }, 'Which side of Earth are your seasons on?'),
    hemiRow
  ), 'Done');
}

export const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const day = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
export const long = (s) => day(s).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
export const short = (s) => day(s).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
export const later = (from, { d = 0, m = 0, y = 0 }) => { const n = new Date(from.getFullYear() + y, from.getMonth() + m, 1), last = new Date(n.getFullYear(), n.getMonth() + 1, 0).getDate(); n.setDate(Math.min(from.getDate(), last)); n.setDate(n.getDate() + d); return iso(n); };
export const nextDay = ([m, d], from = new Date()) => { let y = from.getFullYear(), q = iso(new Date(y, m, d)); if (q <= iso(from)) q = iso(new Date(++y, m, d)); return q; };

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const LONG = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
export const pickDay = (title) => new Promise((ok) => {
  let out = null;
  const hold = h('div'), d = modal(title, h('div', { class: 'wide' }, hold));
  d.addEventListener('close', () => ok(out));
  hold.replaceChildren(h('div', { class: 'picks' }, MONTHS.map((m, i) => h('button', { class: 'pickb', type: 'button', onclick: () => { sfx('page'); hold.replaceChildren(h('h3', m), h('div', { class: 'days' }, Array.from({ length: LONG[i] }, (_, k) => h('button', { class: 'pickb', type: 'button', onclick: () => { out = [i, k + 1]; sfx('stamp'); d.close(); } }, String(k + 1))))); } }, m))));
});

export function when(bday, learn) {
  const n = new Date();
  return new Promise((ok) => {
    let out = null, going = false;
    const card = (t, s, fn) => h('button', { type: 'button', onclick: fn }, t, h('small', s));
    const choose = (q) => { out = q; sfx('stamp'); d.close(); };
    const set = [['Tomorrow', later(n, { d: 1 })], ['Next month', later(n, { m: 1 })], ['Next year', later(n, { y: 1 })], ['In five years', later(n, { y: 5 })]];
    const d = modal('When may it come up?', h('div', { class: 'wide' },
      h('div', { class: 'when' },
        set.slice(0, 2).map(([a, b]) => card(a, long(b), () => choose(b))),
        card('My next birthday', bday ? long(nextDay(bday)) : 'Tell me the day, just this once', async () => {
          if (bday) return choose(nextDay(bday));
          going = true; d.close();
          const q = await pickDay('When is your birthday?');
          if (q) { learn(q); sfx('stamp'); }
          ok(q ? nextDay(q) : null);
        }),
        set.slice(2).map(([a, b]) => card(a, long(b), () => choose(b))),
        card('Another day', 'You choose it', async () => { going = true; d.close(); const q = await pickDay('Which day?'); ok(q ? nextDay(q) : null); })
      ),
      h('p', { style: 'margin:14px 0 0;max-width:none' }, 'There is no rush. It will still be here if you come late. Tins are very patient.')
    ));
    d.addEventListener('close', () => { if (!going) ok(out); });
  });
}
