import { sfx } from '/shared/sounds.js';
import { h, $, ready, save, keep, open, api, sound, beep, button, modal, sure, toast, drag, clamp, calm, oops, beforeSleep } from '/shared/fort.js';
import { ALL_CAST, ALL_PROPS, ALL_SCENES, SFX_STAMPS, art } from './extras.js';
await ready;
if (calm) document.body.classList.add('calm');

const LAYOUTS = {
  Two: [[3, .86], [3, .86]],
  'Two tall': [[6, 1.9], [6, 1.9]],
  Three: [[6, 2.1], [3, 1.2], [3, 1.2]],
  'Three strip': [[2, .78], [2, .78], [2, .78]],
  Four: [[3, 1.3], [3, 1.3], [3, 1.3], [3, 1.3]],
  'Four hero': [[6, 2.1], [2, .95], [2, .95], [2, .95]],
  Six: [[2, .9], [2, .9], [2, .9], [2, .9], [2, .9], [2, .9]],
  'One big': [[6, 1]],
  'Big finish': [[2, .9], [2, .9], [2, .9], [6, 1.5]],
};

const EXAMPLE = {
  layout: 'Four',
  panels: [
    { scene: 'meadow', things: [{ t: 'who', id: 'fox', x: .3, y: .7, s: .3 }, { t: 'words', style: 'tell', text: 'One quiet morning...', x: .38, y: .13, s: .5 }] },
    { scene: 'meadow', things: [{ t: 'who', id: 'fox', x: .25, y: .72, s: .28 }, { t: 'who', id: 'dragon', x: .73, y: .64, s: .42, f: -1 }, { t: 'words', style: 'big', text: 'WHOOSH!', col: '#2f9ae0', x: .5, y: .22, s: .6 }] },
    { scene: 'plain', things: [{ t: 'who', id: 'dragon', x: .55, y: .66, s: .52 }, { t: 'words', style: 'say', text: 'Have you seen my sock?', x: .48, y: .16, s: .52 }] },
    { scene: 'night', things: [{ t: 'who', id: 'fox', x: .3, y: .72, s: .26 }, { t: 'who', id: 'dragon', x: .66, y: .68, s: .4, f: -1 }, { t: 'prop', id: 'heart', x: .47, y: .36, s: .14 }, { t: 'words', style: 'tell', text: 'They looked all night.', x: .5, y: .1, s: .46 }] },
  ],
};

let book = structuredClone(EXAMPLE), made = { id: null, title: '' }, panel = 0, sel = null, tab = 'who';
const paper = h('div', { class: 'pagepaper edit' }), side = h('div', { class: 'side' });
$('#main').append(h('div', { class: 'lay' }, paper, side));
const draft = () => { clearTimeout(draft.t); draft.t = setTimeout(() => save.set('draft', book), 1200); };
beforeSleep(() => save.set('draft', book));

function thing(o, i, edit) {
  const colStyle = o.col ? `;--col:${o.col}` : '';
  const el = h('div', {
    class: `thing ${o.t === 'words' ? `words ${o.style}` : ''} ${edit && o === sel ? 'on' : ''}`,
    style: `--x:${o.x};--y:${o.y};--s:${o.s};--f:${o.f ?? 1};--a:${o.a ?? (o.style === 'big' ? -7 : 0)}deg;--i:${i}${colStyle}`,
  }, o.t === 'words' ? o.text : h('img', { src: art(o.t, o.id), alt: o.id, draggable: false }));
  if (!edit) return el;
  let was, off;
  drag(el, {
    down(x, y, e) {
      e.stopPropagation();
      const p = el.closest('.panel'), k = [...paper.children].indexOf(p);
      panel = k;
      was = [e.clientX, e.clientY];
      const r = p.getBoundingClientRect();
      off = [r, o.x - (e.clientX - r.left) / r.width, o.y - (e.clientY - r.top) / r.height];
      if (sel !== o) {
        sel = o;
        paper.querySelectorAll('.on').forEach((q) => q.classList.remove('on'));
        el.classList.add('on');
        mark();
        tools();
        sound.tick();
      }
    },
    move(x, y, e) {
      const [r, a, b] = off;
      o.x = clamp((e.clientX - r.left) / r.width + a, 0, 1);
      o.y = clamp((e.clientY - r.top) / r.height + b, 0, 1);
      el.style.setProperty('--x', o.x);
      el.style.setProperty('--y', o.y);
    },
    up(x, y, e) {
      if (o.t === 'words' && Math.hypot(e.clientX - was[0], e.clientY - was[1]) < 5) write(o);
      draft();
    },
  });
  el.addEventListener('wheel', (e) => { e.preventDefault(); size(o, e.deltaY < 0 ? 1.07 : .93); }, { passive: false });
  return el;
}

const build = (edit) => (LAYOUTS[book.layout] ?? LAYOUTS.Four).map(([w, r], i) => {
  const p = book.panels[i] ??= { scene: 'plain', things: [] };
  return h('div', {
    class: `panel ${edit && i === panel ? 'sel' : ''}`,
    style: `--w:${w};--r:${r};background-image:url("${art('scene', p.scene)}")`,
    onpointerdown: edit ? (e) => { if (e.target === e.currentTarget) { panel = i; sel = null; draw(); } } : null,
  }, p.things.map((o, k) => thing(o, k, edit)));
});

const draw = () => { paper.replaceChildren(...build(true)); tools(); };
const mark = () => [...paper.children].forEach((p, i) => p.classList.toggle('sel', i === panel));
const size = (o, k) => { o.s = clamp(o.s * k, .08, 1.4); draw(); draft(); };

const add = (o, askText = true, soundName = null) => {
  const t = book.panels[panel].things;
  if (t.length > 24) return toast('This panel is stuffed full!');
  t.push({ x: .35 + Math.random() * .3, y: o.t === 'words' ? .22 : .66, s: o.t === 'words' ? .52 : o.t === 'who' ? .34 : .22, ...o });
  sel = t.at(-1);
  if (soundName) sfx(soundName, { vol: .65 });
  else sound.pop();
  draw();
  draft();
  if (o.t === 'words' && askText) write(sel, true);
};

const write = (o, fresh) => {
  const t = h('textarea', { maxlength: 90, rows: 3 }, '');
  t.value = fresh ? '' : o.text;
  const d = modal('What does it say?', t, h('div', { class: 'row', style: 'margin-top:12px' }, button('Done', () => {
    o.text = t.value.trim() || o.text;
    d.close();
    draw();
    draft();
  })));
  t.focus();
};

const pickers = {
  who: () => Object.keys(ALL_CAST).map((k) => h('button', { type: 'button', 'aria-label': k, title: k, onclick: () => add({ t: 'who', id: k }) }, h('img', { src: art('who', k), alt: '' }))),
  prop: () => Object.keys(ALL_PROPS).map((k) => h('button', { type: 'button', 'aria-label': k, title: k, onclick: () => add({ t: 'prop', id: k }) }, h('img', { src: art('prop', k), alt: '' }))),
  scene: () => Object.keys(ALL_SCENES).map((k) => h('button', { type: 'button', 'aria-label': k, title: k, onclick: () => { book.panels[panel].scene = k; sound.pop(); draw(); draft(); } }, h('img', { src: art('scene', k), alt: '', style: 'border-radius:9px;aspect-ratio:1.4;object-fit:cover' }))),
  words: () => [
    ['say', 'Speech', 'Hello!'],
    ['think', 'Thought', 'Hmm...'],
    ['whisper', 'Whisper', 'Psst...'],
    ['shout', 'Shout!', 'HEY!'],
    ['tell', 'Caption', 'Meanwhile...'],
    ['big', 'Custom SFX', 'KABOOM!'],
  ].map(([style, n, text]) => h('button', { type: 'button', onclick: () => add({ t: 'words', style, text }) }, n)),
  sfx: () => SFX_STAMPS.map((st) => h('button', {
    type: 'button',
    style: `color:${st.col}`,
    onclick: () => add({ t: 'words', style: 'big', text: st.text, col: st.col, s: .58, a: Math.round(-12 + Math.random() * 24) }, false, st.sfx),
  }, st.text)),
  layout: () => Object.keys(LAYOUTS).map((k) => h('button', { type: 'button', onclick: () => { book.layout = k; panel = 0; sel = null; sound.good(); draw(); draft(); } }, k)),
};

function tools() {
  const act = (n, f) => button(n, f, { class: 'btn soft', style: 'min-height:42px;padding:.3em .8em' });
  const T = () => book.panels[panel].things;
  side.replaceChildren(
    h('div', { class: 'tray' },
      h('div', { class: 'tabs' }, [
        ['who', 'Characters'],
        ['words', 'Bubbles'],
        ['sfx', 'SFX!'],
        ['prop', 'Things'],
        ['scene', 'Places'],
        ['layout', 'Panels'],
      ].map(([k, n]) => h('button', { class: 'btn soft', type: 'button', 'aria-pressed': String(k === tab), onclick: () => { tab = k; sound.tick(); tools(); } }, n))),
      h('div', { class: `pickers ${tab === 'sfx' ? 'sfxpick' : ''}`, style: 'margin-top:10px' }, pickers[tab]())
    ),
    sel ? h('div', { class: 'tray' }, h('div', { class: 'row' },
      act('Bigger', () => size(sel, 1.15)),
      act('Smaller', () => size(sel, .87)),
      sel.t !== 'words' && act('Flip', () => { sel.f = -(sel.f ?? 1); draw(); draft(); }),
      act('Tilt', () => { sel.a = ((sel.a ?? 0) + 15) % 360; draw(); draft(); }),
      sel.t === 'words' && act('Change words', () => write(sel)),
      act('To the front', () => { const t = T(); t.push(...t.splice(t.indexOf(sel), 1)); draw(); draft(); }),
      act('Remove', () => { const t = T(); t.splice(t.indexOf(sel), 1); sel = null; sfx('snip'); draw(); draft(); })
    )) : h('p', { class: 'tray', style: 'margin:0' }, 'Tap a panel, then add characters, bubbles, SFX stamps, props, or places. Drag them where you want!'),
    h('div', { class: 'row' },
      button('Read it!', read, { class: 'btn', style: 'background:#dc3f38;font:400 1.3rem var(--puffy)' }),
      button('Keep', async () => { sel = null; draw(); const r = await keep('comic', { data: book, thumb: await thumb(), ...made }); if (r) made = r; }),
      button('Open', async () => { const m = await open('comic'); if (m) use(m); }, { class: 'btn soft' }),
      button('New comic', async () => { if (await sure('Start a new comic?', 'This one will be gone unless you kept it.', 'New comic')) { book = { layout: 'Four', panels: [] }; made = { id: null, title: '' }; sel = null; panel = 0; draw(); draft(); } }, { class: 'btn soft' })
    )
  );
}

function read() {
  const page = h('div', { class: 'pagepaper' }, build(false));
  const view = h('div', { class: 'read', role: 'dialog', 'aria-label': 'Reading', tabindex: -1 }, page);
  let i = 0;
  const next = () => {
    const p = page.children[i++];
    if (!p) { sound.win(); setTimeout(() => view.remove(), calm ? 0 : 900); return; }
    p.classList.add('in');
    sfx('page');
    beep(300 + i * 60, .15, { at: .08 });
  };
  view.addEventListener('click', next);
  view.addEventListener('keydown', (e) => { if (e.key === 'Escape') view.remove(); else if (e.key !== 'Tab') next(); });
  document.body.append(view);
  view.focus();
  next();
  toast('Tap for the next panel.');
}

async function thumb() {
  const c = h('canvas', { width: 320, height: 224 }), x = c.getContext('2d');
  const p = book.panels.find((q) => q.things.length) ?? book.panels[0];
  const im = async (s) => { const i = new Image(); i.src = s; await i.decode().catch(() => {}); return i; };
  x.drawImage(await im(art('scene', p.scene)), 0, 0, 320, 224);
  for (const o of p.things) {
    const w = o.s * 320;
    x.save();
    x.translate(o.x * 320, o.y * 224);
    if (o.t === 'words') {
      x.font = `700 ${Math.max(11, o.s * 34)}px Andika`;
      x.textAlign = 'center';
      const s = o.text.slice(0, 24), W = x.measureText(s).width + 14;
      if (o.style === 'big') {
        x.rotate((o.a ?? -7) * Math.PI / 180);
        x.strokeStyle = '#1d2350'; x.lineWidth = 4; x.strokeText(s, 0, 5);
        x.fillStyle = o.col ?? '#ff3a5a'; x.fillText(s, 0, 5);
      } else {
        x.fillStyle = o.style === 'shout' ? '#ffe27a' : '#fff';
        x.beginPath(); x.roundRect(-W / 2, -14, W, 26, 10); x.fill();
        x.fillStyle = '#1d2350'; x.fillText(s, 0, 5);
      }
    } else {
      x.rotate((o.a ?? 0) * Math.PI / 180);
      x.scale(o.f ?? 1, 1);
      x.drawImage(await im(art(o.t, o.id)), -w / 2, -w / 2, w, w);
    }
    x.restore();
  }
  return c.toDataURL('image/jpeg', .8);
}

const use = (m, go) => { book = m.data; made = { id: m.mine ? m.id : null, title: m.title ?? '' }; panel = 0; sel = null; draw(); if (go) read(); };
draw();
addEventListener('keydown', (e) => {
  if (sel && (e.key === 'Delete' || e.key === 'Backspace') && !/INPUT|TEXTAREA/.test(e.target.tagName)) {
    const t = book.panels[panel].things;
    t.splice(t.indexOf(sel), 1);
    sel = null;
    draw();
    draft();
  }
});
const q = /^#open\/(\d+)$/.exec(location.hash);
if (q) api(`made/${q[1]}`).then((m) => use(m, !m.mine), oops);
else save.get('draft').then((d) => { if (d?.panels) use({ data: d }); }, () => {});
