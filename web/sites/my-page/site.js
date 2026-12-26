import { h, $, ready, api, open, sound, button, modal, toast, sure, oops, pick, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { backdrop } from '/shared/scenery.js';
import { bunny } from '/shared/art.js';
import { JOKES } from '/shared/bits.js';
import { THEMES, MOODS, ANIMALS, MOTTOS, ALL_STICKER_LIST, stickerArt } from './stickers.js';

const me = (await ready).me, main = $('#main');
if (calm) document.body.classList.add('calm');
let sky = null, p = null, id = null;

const wear = (n, el = document.body) => {
  const T = THEMES[n] ?? THEMES.Candy;
  sky?.stop();
  sky = backdrop({ from: T[0], to: T[1], shapes: T[2], colours: ['#fff', T[5]], alpha: .32, n: 34 });
  el.style.cssText += `;--card:${T[3]};--ink2:${T[4]};--big:${T[5]};--head:${T[6]};--rad:${T[7]};--bord:${T[8]}`;
};

const HOUSE = (a, b) => `<svg viewBox="0 0 176 150"><path d="M30 70h116v76H30z" fill="${a}"/><path d="M14 78L88 14l74 64z" fill="${b}"/><path d="M14 78L88 14l74 64" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="8 7"/><path d="M76 146v-38a12 12 0 0 1 24 0v38z" fill="#4a2f1a"/><g class="lit"><rect x="42" y="88" width="24" height="24" rx="5" fill="#ffe27a"/><rect x="110" y="88" width="24" height="24" rx="5" fill="#ffe27a"/></g><path d="M118 40V20h14v32z" fill="${b}"/><circle cx="96" cy="130" r="2.500" fill="#ffd66b"/></svg>`;

async function town() {
  history.replaceState(null, '', location.pathname);
  sky?.stop();
  sky = backdrop({ from: '#2b2a7a', to: '#e8807a', shapes: ['star', 'cloud'], colours: ['#fff', '#ffe27a'], alpha: .3, n: 30, hills: ['#4a3f9a', '#2f6b5a'] });
  const [{ made: all }, { made: own }] = await Promise.all([api('made?kind=page&from=everyone'), api('made?kind=page')]).catch((e) => { oops(e); return [{ made: [] }, { made: [] }]; });
  const C = [['#ffd98a', '#dc3f38'], ['#9fe0ff', '#3b3fa8'], ['#c9f0b0', '#1f7a5a'], ['#ffc2dc', '#8a3fb0'], ['#e6d6ff', '#d9762a']];
  const card = (m, i, mine) => h('button', {
    class: 'homelet', type: 'button', style: `--i:${i}`,
    onclick: () => { sound.good(); if (mine) edit(m.id); else location.hash = `view/${m.id}`; },
  }, h('div', { svg: HOUSE(...C[m.id % 5]) }), m.title, h('small', mine ? (m.shared ? 'Yours. Everyone can visit.' : 'Yours. Only you can see it.') : `by ${m.name}`));
  const others = all.filter((m) => !own.some((o) => o.id === m.id));
  main.replaceChildren(h('div', { class: 'town' },
    h('h1', 'Our street'),
    h('p', { style: 'margin:0 auto 1em' }, 'Every house is a website somebody made. Knock on a door, or build your own.'),
    h('div', { class: 'street' }, own.map((m, i) => card(m, i, true)), others.map((m, i) => card(m, i + own.length, false)), !own.length && !others.length && h('p', 'The street is empty. You could be the very first to move in!')),
    button('Build a page', () => edit(null), { class: 'btn big' })
  ));
}

const blocks = (list, live) => list.map((b, i) => {
  const s = { style: `--i:${i}` };
  if (b.k === 'title') return h('h1', { class: 'blk title', ...s }, h('span', [...(b.text ?? '')].map((c, n) => h('b', { style: `--n:${n}` }, c === ' ' ? '\u00a0' : c))));
  if (b.k === 'text') return h('div', { class: 'blk', ...s }, b.text);
  if (b.k === 'stickers') return h('div', { class: 'blk stickers', ...s }, (b.ids ?? []).map(([k, v], n) => h('img', { src: stickerArt(k, v), alt: v, style: `--n:${n}` })));
  if (b.k === 'pic') return h('div', { class: 'blk pic', ...s }, h('img', { src: b.src, alt: b.title ?? 'A drawing' }), b.title && h('div', { style: 'margin-top:8px' }, b.title));
  if (b.k === 'ticker') return h('div', { class: 'blk ticker', ...s }, h('span', b.text));
  if (b.k === 'joke') return h('div', { class: 'blk', ...s }, h('h3', b.q), h('button', { class: 'btn', type: 'button', onclick: (e) => { sound.good(); e.target.replaceWith(h('strong', b.a)); } }, 'Tell me!'));
  if (b.k === 'mood') {
    const m = MOODS.find((x) => x[0] === b.mood) ?? MOODS[0];
    return h('div', { class: 'blk mood', ...s },
      h('div', { class: 'mood-dot', style: `background:${m[1]}` }, '★'),
      h('div', h('strong', { style: 'font-size:1.15rem;display:block' }, `Today's Mood: ${m[0]}`), h('span', b.note || m[2]))
    );
  }
  if (b.k === 'animal') {
    const a = ANIMALS.find((x) => x[0] === b.animal) ?? ANIMALS[0];
    return h('div', { class: 'blk animal', ...s },
      h('img', { src: stickerArt(a[1], a[0]), alt: a[2] }),
      h('div', h('strong', { style: 'font-size:1.15rem;display:block' }, `Favourite Animal: ${b.name || a[2]}`), h('span', b.why || `I love ${a[2].toLowerCase()}s!`))
    );
  }
  if (b.k === 'motto') return h('div', { class: 'blk motto', ...s }, `★ ${b.text} ★`);
  if (b.k === 'stars') {
    let count = b.count ?? 1;
    const out = h('strong', { style: 'font:400 1.5rem var(--puffy)' }, `★ ${count}`);
    return h('div', { class: 'blk stars', ...s },
      h('div', h('strong', b.label || 'Visitor Stars'), ' ', out),
      h('button', {
        class: 'btn', type: 'button',
        onclick: () => {
          count++;
          if (!live) b.count = count;
          out.textContent = `★ ${count}`;
          sfx('star', { vol: .6 });
          toast('Sparkle! +1 star!');
        },
      }, 'Give a Star ★')
    );
  }
  if (b.k === 'bunny') {
    const art = bunny({ fluff: b.fluff ?? '#ffd0ec', ears: b.ears ?? 'up', wears: b.wears ?? 'star' });
    return h('div', { class: 'blk bunny', ...s },
      h('button', {
        class: 'guest-b', type: 'button', 'aria-label': 'Pat the guestbook bunny',
        svg: art,
        onclick: (e) => {
          sfx('bunny', { vol: .7 });
          if (!calm) e.currentTarget.animate([{ transform: 'none' }, { transform: 'translateY(-16px) rotate(-8deg)' }, { transform: 'none' }], 420);
          toast(b.say || 'Hello friend! Thanks for visiting my page!');
        },
      }),
      h('div', h('strong', { style: 'display:block;font-size:1.1rem' }, 'Guestbook Bunny'), h('span', b.say || 'Tap me to say hello!'))
    );
  }
  return h('div', { class: 'blk', ...s }, h('h3', b.q), h('div', { class: 'row' }, (b.o ?? []).map((o, n) => button(o, (e) => { if (n === b.r) { sound.win(); toast('Yes! That is right.'); } else { sound.bad(); e.target.disabled = true; } }))));
});

async function view(n) {
  try {
    const m = await api(`made/${n}`);
    wear(m.data.theme);
    main.replaceChildren(h('div', { class: 'page' },
      blocks(m.data.blocks, true),
      h('div', { class: 'row', style: 'justify-content:center' },
        h('span', { class: 'btn soft', style: 'background:#fff;color:#1d2350;pointer-events:none' }, `Made by ${m.name}`),
        button('Back to our street', town),
        m.mine && button('Change it', () => edit(m.id))
      )
    ));
    document.title = m.title;
  } catch (e) { oops(e); town(); }
}

const NEW = () => ({
  theme: 'Candy',
  blocks: [
    { k: 'title', text: `${me.name}'s page` },
    { k: 'ticker', text: 'Welcome to my page! Mind the wet paint!' },
    { k: 'mood', mood: 'Happy', note: 'Building my cosy corner of Blanket Fort!' },
    { k: 'text', text: `Hello! I am ${me.name}. This is my very own website.` },
    { k: 'stickers', ids: [['who', 'fox'], ['prop', 'star'], ['badge', 'b-creator'], ['who', 'pinkbunny']] },
  ],
});

async function edit(n) {
  location.hash = '';
  id = n;
  let title = '', shared = true;
  p = NEW();
  if (n) try { const m = await api(`made/${n}`); p = m.data; title = m.title; shared = !!m.shared; } catch (e) { oops(e); return town(); }
  edit.m = { title, shared };
  draw();
}

const ask = (head, fields, done) => {
  const els = fields.map(([label, v, max, long]) => {
    const i = long ? h('textarea', { rows: 5, maxlength: max }) : h('input', { maxlength: max });
    i.value = v ?? '';
    return h('label', { class: 'field', style: 'margin-bottom:10px' }, label, i);
  });
  const d = modal(head, els, button('Done', () => {
    const v = els.map((e) => e.lastChild.value.trim());
    if (!v[0]) return toast('Write something first.');
    done(v);
    d.close();
    sound.pop();
    draw();
  }));
  els[0].lastChild.focus();
};

const FORMS = {
  title: (b) => ask('A big title', [['Title', b.text, 40]], ([t]) => { b.text = t; }),
  text: (b) => ask('Some words', [['Words', b.text, 1200, true]], ([t]) => { b.text = t; }),
  ticker: (b) => ask('Words that slide past', [['Words', b.text, 120]], ([t]) => { b.text = t; }),
  joke: (b) => ask('A joke', [['The question', b.q, 120], ['The answer', b.a, 120]], ([q, a]) => { b.q = q; b.a = a || '...'; }),
  quiz: (b) => ask('A quiz question', [
    ['Question', b.q, 120],
    ['Right answer', b.o?.[b.r], 40],
    ['Wrong answer', b.o?.[(b.r + 1) % 3], 40],
    ['Another wrong one', b.o?.[(b.r + 2) % 3], 40],
  ], ([q, ...o]) => {
    const r = Math.floor(Math.random() * 3), [a, x, y] = o;
    b.q = q; b.o = []; b.o[r] = a || 'Yes'; b.o[(r + 1) % 3] = x || 'No'; b.o[(r + 2) % 3] = y || 'Maybe'; b.r = r;
  }),
  stickers: (b) => {
    const chosen = [...(b.ids ?? [])];
    const count = h('span');
    const tick = () => { count.textContent = `${chosen.length} of 12`; };
    const d = modal('Stickers & Badges (100+)',
      h('p', 'Tap to add up to 12. Tap a chosen one to take it away. ', count),
      h('div', { style: 'display:grid;grid-template-columns:repeat(5,1fr);gap:8px;max-height:48vh;overflow:auto' }, ALL_STICKER_LIST.map((s) => {
        const on = () => chosen.findIndex((c) => c[0] === s[0] && c[1] === s[1]);
        const el = h('button', {
          type: 'button', style: 'border:0;border-radius:14px;background:#eef0fb;padding:6px;cursor:pointer', 'aria-label': s[1],
          onclick: () => {
            const i = on();
            if (i >= 0) chosen.splice(i, 1);
            else if (chosen.length < 12) chosen.push(s);
            el.style.background = on() >= 0 ? '#ffd66b' : '#eef0fb';
            sound.tick();
            tick();
          },
        }, h('img', { src: stickerArt(...s), alt: '' }));
        if (on() >= 0) el.style.background = '#ffd66b';
        return el;
      })),
      button('Done', () => { b.ids = chosen; if (!chosen.length) return toast('Pick at least one.'); d.close(); draw(); }, { class: 'btn', style: 'margin-top:12px' })
    );
    tick();
  },
  pic: async (b) => { const m = await open('drawing'); if (m) { b.src = m.thumb; b.title = m.title; draw(); } },
  mood: (b) => {
    let cur = b.mood ?? 'Happy';
    const note = h('input', { maxlength: 70, value: b.note ?? '', placeholder: 'Optional little note...' });
    const btns = MOODS.map(([n, col]) => h('button', {
      type: 'button', class: 'btn soft', style: `background:${col};color:#1d2350`, 'aria-pressed': String(cur === n),
      onclick: (e) => { cur = n; btns.forEach((q) => q.setAttribute('aria-pressed', String(q === e.currentTarget))); sound.tick(); },
    }, n));
    const d = modal("Today's Mood badge",
      h('div', { class: 'row', style: 'margin-bottom:12px' }, btns),
      h('label', { class: 'field' }, 'A tiny note', note),
      button('Done', () => { b.mood = cur; b.note = note.value.trim(); d.close(); sound.pop(); draw(); }, { class: 'btn', style: 'margin-top:10px' })
    );
  },
  animal: (b) => {
    let cur = b.animal ?? 'fox';
    const nm = h('input', { maxlength: 30, value: b.name ?? '', placeholder: 'e.g. Red Fox' });
    const why = h('input', { maxlength: 90, value: b.why ?? '', placeholder: 'Because they are super fluffy!' });
    const grid = h('div', { style: 'display:grid;grid-template-columns:repeat(4,1fr);gap:8px;max-height:30vh;overflow:auto;margin-bottom:10px' });
    const btns = ANIMALS.map(([id2, kind, label]) => {
      const el = h('button', {
        type: 'button', style: `border:0;border-radius:14px;background:${cur === id2 ? '#ffd66b' : '#eef0fb'};padding:6px;cursor:pointer;font:700 .85rem var(--plain);color:#1d2350`,
        onclick: () => { cur = id2; btns.forEach((q, j) => { q.style.background = ANIMALS[j][0] === cur ? '#ffd66b' : '#eef0fb'; }); sound.tick(); },
      }, h('img', { src: stickerArt(kind, id2), alt: '', style: 'width:48px;display:block;margin:0 auto' }), label);
      return el;
    });
    grid.append(...btns);
    const d = modal('Favourite Animal card', grid,
      h('label', { class: 'field', style: 'margin-bottom:8px' }, 'Animal name', nm),
      h('label', { class: 'field', style: 'margin-bottom:10px' }, 'Why I love it', why),
      button('Done', () => { b.animal = cur; b.name = nm.value.trim(); b.why = why.value.trim(); d.close(); sound.pop(); draw(); })
    );
  },
  motto: (b) => {
    const inp = h('input', { maxlength: 80, value: b.text ?? MOTTOS[0] });
    const d = modal('Silly Motto banner',
      h('div', { class: 'row', style: 'margin-bottom:10px' }, MOTTOS.map((m) => button(m, () => { inp.value = m; sound.tick(); }, { class: 'btn soft', style: 'min-height:36px;font-size:.88rem' }))),
      h('label', { class: 'field', style: 'margin-bottom:10px' }, 'Your motto', inp),
      button('Done', () => { b.text = inp.value.trim() || MOTTOS[0]; d.close(); sound.pop(); draw(); })
    );
  },
  stars: (b) => ask('Star Counter', [['Label', b.label || 'Visitor Stars', 40]], ([t]) => { b.label = t; b.count = b.count ?? 1; }),
  bunny: (b) => {
    const fluffs = ['#ffd0ec', '#c2b8ff', '#a8f0d8', '#ffe6a0', '#b9d8ff', '#f0c8a8'];
    const earList = ['up', 'flop', 'one', 'short'];
    const wearsList = ['star', 'bow', 'glasses', 'crown', 'scarf', 'hat'];
    let fl = b.fluff ?? fluffs[0], ea = b.ears ?? 'up', we = b.wears ?? 'star';
    const say = h('input', { maxlength: 90, value: b.say ?? 'Hello! Tap me to hop!' });
    const preview = h('div', { style: 'width:96px;height:96px;margin:0 auto 8px' });
    const show = () => { preview.innerHTML = bunny({ fluff: fl, ears: ea, wears: we }); };
    show();
    const d = modal('Guestbook Bunny',
      preview,
      h('div', { class: 'row', style: 'justify-content:center;margin-bottom:8px' }, fluffs.map((c) => h('button', { type: 'button', style: `width:34px;height:34px;border-radius:50%;border:3px solid #fff;background:${c};cursor:pointer`, onclick: () => { fl = c; show(); sound.tick(); } }))),
      h('div', { class: 'row', style: 'justify-content:center;margin-bottom:8px' }, earList.map((e) => button(e, () => { ea = e; show(); sound.tick(); }, { class: 'btn soft', style: 'min-height:34px' }))),
      h('div', { class: 'row', style: 'justify-content:center;margin-bottom:10px' }, wearsList.map((w) => button(w, () => { we = w; show(); sound.tick(); }, { class: 'btn soft', style: 'min-height:34px' }))),
      h('label', { class: 'field', style: 'margin-bottom:10px' }, 'What does your bunny say?', say),
      button('Done', () => { b.fluff = fl; b.ears = ea; b.wears = we; b.say = say.value.trim() || 'Hello!'; d.close(); sfx('bunny', { vol: .6 }); draw(); })
    );
  },
};

const FRESH = {
  title: 'Title', text: 'Words', ticker: 'Sliding words', stickers: 'Stickers',
  mood: 'Mood badge', animal: 'Fav Animal', motto: 'Silly Motto', stars: 'Star Counter', bunny: 'Guest Bunny',
  pic: 'Drawing', joke: 'Joke', quiz: 'Quiz',
};

async function add(k) {
  if (p.blocks.length >= 30) return toast('That is a very full page!');
  const j = pick(JOKES);
  const b = { k, ...(k === 'joke' && { q: j[0], a: j[1] }) };
  const had = p.blocks.length;
  p.blocks.push(b);
  await FORMS[k](b);
  const ok = () => b.text || (b.q && b.o) || (k === 'joke' && b.q) || b.ids?.length || b.src || b.mood || b.animal || b.label || b.fluff;
  const tidy = () => {
    if (!ok()) { p.blocks = p.blocks.filter((x) => x !== b); draw(); }
    else setTimeout(() => main.querySelectorAll('.blk')[had]?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 60);
  };
  const d = document.querySelector('dialog[open]');
  if (d) d.addEventListener('close', tidy); else tidy();
}

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;');
const html = () => `<html>\n<body style="background: linear-gradient(${(THEMES[p.theme] ?? THEMES.Candy)[0]}, ${(THEMES[p.theme] ?? THEMES.Candy)[1]})">\n\n${p.blocks.map((b) => ({
  title: () => `  <h1>${esc(b.text)}</h1>`,
  text: () => `  <p>${esc(b.text)}</p>`,
  ticker: () => `  <marquee>${esc(b.text)}</marquee>`,
  stickers: () => (b.ids ?? []).map((s) => `  <img src="${esc(s[1])}.svg">`).join('\n'),
  pic: () => `  <img src="${esc(b.title ?? 'drawing')}.jpg">`,
  joke: () => `  <h3>${esc(b.q)}</h3>\n  <button>Tell me!</button>`,
  quiz: () => `  <h3>${esc(b.q)}</h3>\n${(b.o ?? []).map((o) => `  <button>${esc(o)}</button>`).join('\n')}`,
  mood: () => `  <aside class="mood">Mood: ${esc(b.mood)} — ${esc(b.note)}</aside>`,
  animal: () => `  <section class="animal">Favourite animal: ${esc(b.name || b.animal)} — ${esc(b.why)}</section>`,
  motto: () => `  <blockquote>★ ${esc(b.text)} ★</blockquote>`,
  stars: () => `  <button>${esc(b.label || 'Visitor Stars')}: ★ ${b.count ?? 1}</button>`,
  bunny: () => `  <figure class="guestbook-bunny">${esc(b.say || 'Hello!')}</figure>`,
})[b.k]?.() ?? '').join('\n\n')}\n\n</body>\n</html>`;

function draw() {
  const y = scrollY;
  wear(p.theme);
  const els = blocks(p.blocks.filter((b) => b.k), false);
  const move = (i, d) => { const j = i + d; if (j < 0 || j >= p.blocks.length) return; [p.blocks[i], p.blocks[j]] = [p.blocks[j], p.blocks[i]]; sound.tick(); draw(); };
  els.forEach((e, i) => e.append(h('div', { class: 'grip' },
    h('button', { type: 'button', 'aria-label': 'Move up', onclick: () => move(i, -1) }, '↑'),
    h('button', { type: 'button', 'aria-label': 'Move down', onclick: () => move(i, 1) }, '↓'),
    h('button', { type: 'button', 'aria-label': 'Change', onclick: () => FORMS[p.blocks[i].k](p.blocks[i]) }, '✎'),
    h('button', { type: 'button', 'aria-label': 'Remove', onclick: () => { p.blocks.splice(i, 1); sound.pop(); draw(); } }, '✕')
  )));
  main.replaceChildren(
    h('div', { class: 'page edit' }, els),
    h('div', { class: 'tray bench' },
      h('div', { class: 'row' }, h('b', 'Add:'), Object.entries(FRESH).map(([k, n]) => button(n, () => add(k), { class: 'btn soft' }))),
      h('div', { class: 'themes-row' }, h('b', { style: 'align-self:center;flex:none' }, 'Theme:'), Object.keys(THEMES).map((k) => h('button', {
        class: 'btn soft', type: 'button', 'aria-pressed': String(p.theme === k),
        style: `background:linear-gradient(${THEMES[k][0]},${THEMES[k][1]});color:#fff;text-shadow:0 1px 3px #000a`,
        onclick: () => { p.theme = k; sound.chime(3); draw(); },
      }, k))),
      h('div', { class: 'row' },
        button('Put it on our street', publish, { class: 'btn', style: 'background:#dc3f38' }),
        button('Peek at the code', () => modal('What is underneath', h('p', 'Real websites are made of words like these. A browser reads them and draws the page.'), h('div', { class: 'code' }, html())), { class: 'btn soft' }),
        id && button('Knock it down', async () => { if (await sure('Knock this house down?', 'The page will be gone for good.', 'Knock it down')) { await api(`made/${id}`, undefined, 'DELETE').catch(oops); town(); } }, { class: 'btn soft' }),
        button('Back', async () => { if (await sure('Leave without saving?', 'Changes since you last put it on the street will be lost.', 'Leave')) town(); }, { class: 'btn soft' })
      )
    )
  );
  scrollTo(0, y);
}

async function publish() {
  const title = p.blocks.find((b) => b.k === 'title')?.text ?? `${me.name}'s page`;
  const all = h('input', { type: 'checkbox', checked: edit.m.shared });
  const d = modal('Move in?',
    h('label', { class: 'check' }, all, 'Everyone in the fort can visit'),
    h('p', 'A grown-up can see your page too.'),
    button('Move in', async () => {
      try {
        const b = { kind: 'page', title: title.slice(0, 60), data: p, thumb: null, shared: all.checked };
        const r = id ? await api(`made/${id}`, b, 'PUT') : await api('made', b);
        id = r.id;
        d.close();
        sound.win();
        setTimeout(() => { location.hash = `view/${id}`; }, 700);
      } catch (e) { oops(e); }
    })
  );
}

const route = () => { const m = /^#(view|open)\/(\d+)$/.exec(location.hash); if (m) return m[1] === 'view' ? view(m[2]) : edit(+m[2]); };
addEventListener('hashchange', route);
if (!route()) town();
