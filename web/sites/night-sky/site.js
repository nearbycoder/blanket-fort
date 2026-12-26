import { h, $, ready, save, stage, drag, button, clamp, calm, pick, modal, toast, sayButton, sound } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import * as P from '/shared/planets.js';
import { LORE, HIGHLIGHTS, MILKY_WAY } from './lore.js';
await ready;

const sky = await fetch('/data/sky.json').then((r) => r.json()), R = Math.PI / 180;
const CITIES = [['Here (a guess)', null], ['London', 51.5, -.1], ['New York', 40.7, -74], ['Los Angeles', 34, -118.2], ['Mexico City', 19.4, -99.1], ['Quito', -.2, -78.5], ['Buenos Aires', -34.6, -58.4], ['Reykjavik', 64.1, -21.9], ['Cairo', 30, 31.2], ['Nairobi', -1.3, 36.8], ['Cape Town', -33.9, 18.4], ['Delhi', 28.6, 77.2], ['Tokyo', 35.7, 139.7], ['Sydney', -33.9, 151.2], ['Wellington', -41.3, 174.8], ['North Pole', 89.9, 0], ['South Pole', -89.9, 0]];
const FACT = {
  Sun: { myth: 'Our warm daytime star that lights up every planet in our Solar System.', science: 'Never look straight at the real Sun—not even with sunglasses! Its light takes 8 minutes to reach Earth.' },
  Moon: { myth: 'Earth’s loyal silver companion, changing shape from thin crescent to bright full circle every month.', science: 'The Moon makes no light of its own—it shines like a giant mirror reflecting sunlight!' },
  Mercury: { myth: 'Named after the speedy messenger with winged sandals because it zips around the Sun so fast.', science: 'The smallest planet, always hugging close to the Sun near sunrise or sunset.' },
  Venus: { myth: 'Named after the goddess of beauty because it gleams like a diamond in evening or morning twilight.', science: 'The brightest planet in Earth’s sky! Thick clouds bounce back tons of sunlight.' },
  Mars: { myth: 'The famous Red Planet, glowing warm rusty-orange among the stars.', science: 'It looks orange because its dusty ground is full of rusty iron, and it has the tallest volcano in the Solar System!' },
  Jupiter: { myth: 'King of the planets—a giant striped world shining steadily in the night.', science: 'So huge that more than 1,300 Earths could fit inside! Binoculars can spot four of its big moons.' },
  Saturn: { myth: 'The ringed jewel of the Solar System, gliding slowly along the zodiac.', science: 'You can see Saturn easily with just your eyes, and even a small telescope reveals its icy golden rings.' },
  Uranus: { myth: 'A pale blue-green ice giant rolling sideways around the Sun.', science: 'Just barely visible without a telescope on a pitch-dark night—it rolls on its side like a barrel!' },
  Neptune: { myth: 'The deep sapphire ocean-blue giant on the far edge of the planets.', science: 'Too faint for unaided eyes; astronomers actually found it using maths before anyone ever saw it!' },
};
const LOOK = { Mercury: ['#cfc6bb', 2.6], Venus: ['#fffbe0', 5], Mars: ['#ff9b6b', 3.4], Jupiter: ['#ffe7c4', 4.6], Saturn: ['#f6dfa0', 3.6], Uranus: ['#aef1f0', 1.8], Neptune: ['#8db3ff', 1.6] };

let where = await save.get('where', null) ?? { name: 'Here (a guess)', lat: 40, lon: -new Date().getTimezoneOffset() / 4 };
let quizBest = await save.get('quizBest', 0);
let shift = 0, lines = true, az = where.lat < 0 ? 0 : 180, alt = 35, fov = 85, target = null, objs = [], activeHighlight = null;
let quiz = null, meteors = [], t = 0;

const linked = /^#at\/(-?[\d.]+),(-?[\d.]+)\/(.*)$/.exec(location.hash);
if (linked) where = { name: decodeURIComponent(linked[3]), lat: +linked[1], lon: +linked[2] };

const info = h('div', { class: 'info' }), quizBar = h('div', { class: 'quizbar', hidden: true }), view = h('div', { class: 'full' }, info, quizBar), time = h('span');
const slider = h('input', { type: 'range', min: -720, max: 720, value: 0, step: 5, 'aria-label': 'Move time forwards or backwards', oninput: () => { shift = +slider.value; } });
const city = h('select', {
  'aria-label': 'Where are you standing?',
  onchange: () => {
    const c = CITIES.find((x) => x[0] === city.value);
    where = c[1] === null ? { name: c[0], lat: 40, lon: -new Date().getTimezoneOffset() / 4 } : { name: c[0], lat: c[1], lon: c[2] };
    save.set('where', where);
    last = 0;
  },
}, CITIES.map((c) => h('option', { value: c[0], selected: c[0] === where.name }, c[0])), linked && h('option', { selected: true }, where.name));
const lb = button('Lines on', () => { lines = !lines; lb.textContent = lines ? 'Lines on' : 'Lines off'; });

view.append(h('div', { class: 'panel' },
  h('label', slider, time),
  button('Now', () => { shift = slider.value = 0; last = 0; }),
  city,
  lb,
  button('Find...', finder),
  button('Sky Wonders (14)', wondersModal),
  button('Star Quiz', startQuiz)
));
$('#main').append(view);

let S;
const project = (a, b) => {
  const A = (a - az) * R, l = b * R, l0 = alt * R;
  const cosc = Math.sin(l0) * Math.sin(l) + Math.cos(l0) * Math.cos(l) * Math.cos(A);
  if (cosc < -.3) return null;
  const k = 2 / (1 + cosc), f = S.w > S.h ? S.w : S.h, u = f / (4 * Math.tan(fov * R / 4));
  return [S.w / 2 + u * k * Math.cos(l) * Math.sin(A), S.h / 2 - u * k * (Math.cos(l0) * Math.sin(l) - Math.sin(l0) * Math.cos(l) * Math.cos(A))];
};
const hue = (bv) => (bv < 0 ? '#b9ccff' : bv < .3 ? '#dfe7ff' : bv < .7 ? '#fffaf0' : bv < 1.2 ? '#ffe3b0' : '#ffc48a');
let last = 0, cache = [], lineCache = [], mwCache = [], hlCache = [], sunAlt = -20;

function recompute(d) {
  const at = (p) => P.horizon(p, d, where.lat, where.lon);
  cache = sky.stars.map((s) => { const [a, b] = at(s); return [a, b, Math.max(.7, 4.6 - s[2] * .76), hue(s[3]), s[4], s[2]]; });
  lineCache = sky.constellations.map((c) => ({ ...c, mid: at(c.at), seg: c.lines.map((l) => l.map(at)) }));
  mwCache = MILKY_WAY.map(at);
  hlCache = HIGHLIGHTS.map((hl) => ({ ...hl, pos: hl.at ? at(hl.at) : null }));
  const m = P.moon(d);
  objs = [
    { name: 'Sun', pos: at(P.sun(d)), c: '#ffd76b', r: 15 },
    { name: 'Moon', pos: at(m.at), c: '#f4f1e4', r: 13, phase: m.phase },
    ...Object.entries(LOOK).map(([name, [c, r]]) => ({ name, pos: at(P.seen(name, d)), c, r })),
  ];
  sunAlt = objs[0].pos[1];
}

function spawnMeteor(radPos) {
  if (calm || meteors.length > 8) return;
  const ang = Math.random() * Math.PI * 2;
  const dist = 4 + Math.random() * 14;
  const a0 = radPos ? radPos[0] + Math.cos(ang) * dist : Math.random() * 360;
  const b0 = radPos ? clamp(radPos[1] + Math.sin(ang) * dist, 6, 85) : 20 + Math.random() * 60;
  const dir = radPos ? ang : Math.random() * Math.PI * 2;
  meteors.push({ a: a0, b: b0, da: Math.cos(dir) * 28, db: Math.sin(dir) * 18, l: 1 });
}

S = stage(view, (c, w, hh, dt) => {
  t += dt;
  const now = Date.now() + shift * 60_000;
  if (Math.abs(now - last) > 4000) {
    last = now;
    recompute(P.days(now));
    time.textContent = new Date(now).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  }
  if (target) {
    const da = ((target.pos[0] - az + 540) % 360) - 180;
    az += da * Math.min(1, dt * 4);
    alt += (clamp(target.pos[1], -5, 85) - alt) * Math.min(1, dt * 4);
    if (Math.abs(da) < .3 && Math.abs(clamp(target.pos[1], -5, 85) - alt) < .4) target = null;
  }

  const day = clamp((sunAlt + 12) / 14, 0, 1);
  const up = `rgb(${7 + 70 * day},${11 + 140 * day},${30 + 190 * day})`;
  const low = `rgb(${24 + 150 * day},${28 + 185 * day},${70 + 170 * day})`;
  const g = c.createLinearGradient(0, 0, 0, hh);
  g.addColorStop(0, up);
  g.addColorStop(1, low);
  c.fillStyle = g;
  c.fillRect(0, 0, w, hh);
  const dim = 1 - day * .85;

  // Soft Milky Way glow ribbon
  if (dim > .35 && mwCache.length) {
    c.save();
    c.lineCap = 'round';
    c.lineJoin = 'round';
    for (const [lw, al] of [[68, .05], [32, .08]]) {
      c.strokeStyle = `rgba(180,200,255,${al * dim})`;
      c.lineWidth = lw;
      c.beginPath();
      let pen = false;
      for (const q of mwCache) {
        const p = q[1] > -10 ? project(...q) : null;
        if (p) { pen ? c.lineTo(...p) : c.moveTo(...p); pen = true; } else pen = false;
      }
      c.stroke();
    }
    c.restore();
  }

  // Constellation lines & labels
  if (lines) {
    c.lineWidth = 1.2;
    c.strokeStyle = `rgba(150,170,255,${.55 * dim + .1})`;
    c.beginPath();
    for (const k of lineCache) {
      for (const s of k.seg) {
        let on = false;
        for (const q of s) {
          const p = project(...q);
          if (p) { on ? c.lineTo(...p) : c.moveTo(...p); on = true; } else on = false;
        }
      }
    }
    c.stroke();
    const showNames = !quiz || quiz.peek;
    if (showNames) {
      c.font = '15px Andika';
      c.textAlign = 'center';
      c.fillStyle = `rgba(175,190,255,${.9 * dim + .1})`;
      for (const k of lineCache) {
        const p = project(...k.mid);
        if (p && k.mid[1] > 0) c.fillText(k.en, ...p);
      }
    }
  }

  // Stars
  c.globalAlpha = dim;
  for (const [a, b, r, col, name, mag] of cache) {
    if (b < -1) continue;
    const p = project(a, b);
    if (!p || p[0] < -9 || p[0] > w + 9 || p[1] < -9 || p[1] > hh + 9) continue;
    c.fillStyle = col;
    c.beginPath();
    c.arc(p[0], p[1], r, 0, 7);
    c.fill();
    if (name && mag < (fov < 60 ? 3 : 1.4)) {
      c.fillStyle = '#eef1ffcc';
      c.font = '14px Andika';
      c.textAlign = 'left';
      c.fillText(name, p[0] + 8, p[1] + 5);
    }
  }
  c.globalAlpha = 1;

  // Highlight marker + meteor shower streaks
  if (activeHighlight) {
    const live = hlCache.find((q) => q.id === activeHighlight.id);
    if (live?.pos && live.pos[1] > -2) {
      const p = project(...live.pos);
      if (p) {
        const pulse = calm ? 1 : 1 + Math.sin(t * 3) * .12;
        c.strokeStyle = '#ffd66b';
        c.lineWidth = 2.5;
        c.setLineDash([6, 5]);
        c.beginPath();
        c.arc(p[0], p[1], 28 * pulse, 0, 7);
        c.stroke();
        c.setLineDash([]);
        c.fillStyle = '#ffd66b';
        c.font = '700 15px Andika';
        c.textAlign = 'center';
        c.fillText(live.name, p[0], p[1] - 34);
      }
      if (live.shower && dim > .3 && Math.random() < dt * 2.2) spawnMeteor(live.pos);
    }
  } else if (dim > .55 && Math.random() < dt * .22) {
    spawnMeteor(null);
  }

  if (!calm && meteors.length) {
    meteors = meteors.filter((m) => {
      const a1 = m.a, b1 = m.b;
      m.a += m.da * dt;
      m.b += m.db * dt;
      m.l -= dt * 1.4;
      const p0 = project(a1, b1), p1 = project(m.a, m.b);
      if (p0 && p1 && m.b > 0) {
        c.strokeStyle = `rgba(255,248,200,${clamp(m.l, 0, 1)})`;
        c.lineWidth = 2.4;
        c.beginPath();
        c.moveTo(p0[0], p0[1]);
        c.lineTo(p1[0], p1[1]);
        c.stroke();
      }
      return m.l > 0;
    });
  }

  // Sun, Moon & Planets
  for (const o of objs) {
    const p = project(...o.pos);
    if (!p || o.pos[1] < -2) continue;
    o.p = p;
    c.fillStyle = o.c;
    c.shadowColor = o.c;
    c.shadowBlur = o.name === 'Sun' ? 60 : 12;
    c.beginPath();
    c.arc(...p, o.r, 0, 7);
    c.fill();
    c.shadowBlur = 0;
    if (o.name === 'Moon') {
      const k = Math.cos(o.phase * R), wax = o.phase < 180;
      c.fillStyle = '#1a2040e8';
      c.beginPath();
      c.arc(...p, o.r + .5, Math.PI / 2, -Math.PI / 2, !wax);
      c.ellipse(...p, Math.abs(k) * (o.r + .5), o.r + .5, 0, -Math.PI / 2, Math.PI / 2, wax ? (k > 0 ? false : true) : (k > 0 ? true : false));
      c.fill();
    }
    c.fillStyle = '#fff';
    c.font = '700 16px Andika';
    c.textAlign = 'left';
    c.fillText(o.name, p[0] + o.r + 6, p[1] + 5);
  }

  // Horizon silhouette & compass labels
  c.fillStyle = day > .5 ? '#1d4a35' : '#050914';
  c.beginPath();
  let first = true;
  for (let a = -100; a <= 100; a += 2) {
    const A = az + a, p = project(A, 1.4 + Math.abs(Math.sin(A * .31)) * 1.6 + Math.abs(Math.sin(A * .07)) * 2.4);
    if (p) { first ? c.moveTo(p[0], p[1]) : c.lineTo(...p); first = false; }
  }
  c.lineTo(w + 900, hh + 900);
  c.lineTo(-900, hh + 900);
  c.fill();

  c.fillStyle = '#ffb63d';
  c.font = '400 22px "Bagel Fat One"';
  c.textAlign = 'center';
  for (const [a, n] of [[0, 'North'], [90, 'East'], [180, 'South'], [270, 'West']]) {
    const p = project(a, -4);
    if (p) c.fillText(n, ...p);
  }

  const m = objs[1];
  const msg = day > .7 ? 'It is daytime there. Slide the time to make it dark.' : `The Moon: ${P.phaseName(m.phase).toLowerCase()}, ${m.pos[1] > 0 ? 'up now' : 'not up yet'}.`;
  if (info.dataset.m !== where.name + msg) {
    info.dataset.m = where.name + msg;
    info.replaceChildren(h('h2', where.name), h('p', msg), h('p', 'Drag to look around. Tap any constellation, planet, or Sky Wonder.'));
  }
});

const dirName = (a) => ['North', 'North-East', 'East', 'South-East', 'South', 'South-West', 'West', 'North-West'][Math.round((((a % 360) + 360) % 360) / 45) % 8];

function tellConstellation(k) {
  const lore = LORE[k.id] ?? { myth: `Its traditional Latin name is ${k.name}.`, science: 'One of the 88 official constellations covering Earth’s whole sky.', star: '' };
  const speech = `${k.en}. ${lore.myth} ${lore.science}`;
  modal(`${k.en} (${k.name})`, h('div', { class: 'story-card' },
    h('div', { class: 'story-box' }, h('b', 'Sky Story'), lore.myth),
    h('div', { class: 'story-box' }, h('b', 'Space Science'), lore.science),
    lore.star && h('div', { class: 'story-box' }, h('b', 'Star Spotlight'), `Brightest star: ${lore.star}`),
    h('div', { class: 'row' }, sayButton(speech))
  ));
}

function tellPlanet(name) {
  const f = FACT[name];
  const speech = `${name}. ${f.myth} ${f.science}`;
  modal(name, h('div', { class: 'story-card' },
    h('div', { class: 'story-box' }, h('b', 'Story'), f.myth),
    h('div', { class: 'story-box' }, h('b', 'Space Science'), f.science),
    h('div', { class: 'row' }, sayButton(speech), !['Sun', 'Moon'].includes(name) && h('a', { class: 'btn', href: `/sites/planet-parade/#${name}` }, `Visit ${name}`))
  ));
}

function tellHighlight(hl) {
  if (hl.id === 'moon-planets') {
    const up = objs.filter((o) => o.pos[1] > 0 && o.name !== 'Sun');
    const m = objs[1];
    modal('Moon & Planets Tonight', h('div', { class: 'story-card' },
      h('div', { class: 'story-box' }, h('b', 'The Moon'), `Phase: ${P.phaseName(m.phase)} (${m.pos[1] > 0 ? `up in the ${dirName(m.pos[0])}` : 'below the horizon right now'}).`),
      h('div', { class: 'story-box' }, h('b', 'Visible Planets Right Now'), up.length ? up.map((o) => `${o.name} (${dirName(o.pos[0])})`).join(', ') : 'No planets are above the horizon right now—slide the time forward to see them rise!'),
      h('div', { class: 'row' }, ...up.map((o) => button(`Look at ${o.name}`, () => { document.querySelector('dialog[open]')?.close(); target = { pos: o.pos }; })))
    ));
    return;
  }
  const speech = `${hl.name}. ${hl.story} ${hl.science}`;
  modal(hl.name, h('div', { class: 'story-card' },
    h('p', { style: 'margin:0;font-weight:700;color:#4a3a9a' }, `${hl.kind} · ${hl.when}`),
    h('div', { class: 'story-box' }, h('b', 'What to Look For'), hl.story),
    h('div', { class: 'story-box' }, h('b', 'Science Fact'), hl.science),
    h('div', { class: 'row' }, sayButton(speech), hl.pos && button('Point sky here', () => { document.querySelector('dialog[open]')?.close(); activeHighlight = hl; target = { pos: hl.pos }; sfx('twinkle', { vol: .6 }); }))
  ));
}

function wondersModal() {
  const d = modal('Sky Wonders & Meteor Showers (14)',
    h('p', 'Blue cards are above your horizon right now! Tap any wonder to read about it and point the sky right to it.'),
    h('div', { class: 'wonders' }, hlCache.map((hl) => {
      const isUp = !hl.pos || hl.pos[1] > 0;
      return h('button', {
        class: `wonder ${isUp ? 'up' : ''}`, type: 'button',
        onclick: () => {
          d.close();
          if (hl.pos) { activeHighlight = hl; target = { pos: hl.pos }; }
          sfx('twinkle', { vol: .6 });
          tellHighlight(hl);
        },
      }, hl.name, h('small', `${hl.kind} · ${hl.when}${hl.pos ? (isUp ? ' · Up now!' : ' · Below horizon') : ''}`));
    }))
  );
}

// ---------- Interactive Constellation Finder / Star Quiz
function renderQuiz() {
  if (!quiz) { quizBar.hidden = true; return; }
  quizBar.hidden = false;
  const q = quiz.cur, lore = LORE[q.id];
  quizBar.replaceChildren(
    h('h3', `Star Quiz · Question ${quiz.asked + 1} of 5 (Score: ${quiz.score})`),
    h('p', lore.clue),
    quiz.hint && h('p', { style: 'color:#ffd66b;font-weight:700' }, quiz.hint),
    h('div', { class: 'row' },
      button('Compass Hint', () => {
        const live = lineCache.find((k) => k.id === q.id);
        if (!live) return;
        quiz.hint = `Look ${live.mid[1] > 50 ? 'high up' : live.mid[1] > 20 ? 'mid-sky' : 'low'} toward the ${dirName(live.mid[0])}!`;
        sfx('chime', { vol: .5 });
        renderQuiz();
      }, { class: 'btn soft' }),
      button(quiz.peek ? 'Hide names' : 'Peek names', () => { quiz.peek = !quiz.peek; renderQuiz(); }, { class: 'btn soft' }),
      button('Show me', () => {
        const live = lineCache.find((k) => k.id === q.id);
        if (live) target = { pos: live.mid };
        quiz.hint = `There it is: ${q.en}! Tap it or skip to the next star.`;
        sfx('whoosh', { vol: .4 });
        renderQuiz();
      }, { class: 'btn soft' }),
      button('Quit', () => { quiz = null; renderQuiz(); }, { class: 'btn soft' })
    )
  );
}

function nextQuizQuestion() {
  if (!quiz) return;
  if (quiz.asked >= 5) {
    const score = quiz.score;
    if (score > quizBest) { quizBest = score; save.set('quizBest', quizBest); }
    quiz = null;
    renderQuiz();
    sfx('win');
    modal('Star Quiz Complete!', h('div', { class: 'story-card' },
      h('p', { style: 'font:400 1.6rem var(--puffy);margin:0;color:#3b3fa8' }, `You spotted ${score} out of 5 constellations!`),
      h('p', `Personal best: ${quizBest} / 5`),
      h('div', { class: 'row' }, button('Play again', () => { document.querySelector('dialog[open]')?.close(); startQuiz(); }))
    ));
    return;
  }
  const visible = lineCache.filter((k) => k.mid[1] > 12 && LORE[k.id] && !quiz.used.has(k.id));
  const pool = visible.length ? visible : lineCache.filter((k) => LORE[k.id] && !quiz.used.has(k.id));
  const chosen = pick(pool);
  quiz.used.add(chosen.id);
  quiz.cur = chosen;
  quiz.hint = '';
  renderQuiz();
}

function startQuiz() {
  activeHighlight = null;
  if (sunAlt > -6) {
    // Gently shift time forward to night so stars shine brightly for the quiz!
    for (let s = 60; s <= 720; s += 60) {
      const testSun = P.horizon(P.sun(P.days(Date.now() + s * 60_000)), P.days(Date.now() + s * 60_000), where.lat, where.lon)[1];
      if (testSun < -10) { shift = slider.value = s; last = 0; recompute(P.days(Date.now() + s * 60_000)); break; }
    }
    toast('Fast-forwarded to tonight so you can see the stars!');
  }
  lines = true;
  lb.textContent = 'Lines on';
  quiz = { asked: 0, score: 0, used: new Set(), cur: null, hint: '', peek: false };
  sfx('open', { vol: .6 });
  nextQuizQuestion();
}

let from;
drag(S.canvas, {
  down(x, y) { from = [x, y, az, alt, 0]; target = null; },
  move(x, y) {
    const k = fov / Math.max(S.w, S.h);
    from[4] = Math.max(from[4], Math.hypot(x - from[0], y - from[1]));
    az = from[2] - (x - from[0]) * k;
    alt = clamp(from[3] + (y - from[1]) * k, -10, 90);
  },
  up(x, y) {
    if (from[4] > 8) return;
    const k = lineCache
      .map((q) => [project(...q.mid), q])
      .filter(([p]) => p && Math.hypot(p[0] - x, p[1] - y) < 64)
      .sort((a, b) => Math.hypot(a[0][0] - x, a[0][1] - y) - Math.hypot(b[0][0] - x, b[0][1] - y))[0];
    if (quiz) {
      if (!k) return toast('Tap near a constellation shape to guess!');
      if (k[1].id === quiz.cur.id) {
        quiz.score++;
        quiz.asked++;
        sfx('star');
        toast(`Yes! You found ${k[1].en}!`);
        nextQuizQuestion();
      } else {
        sfx('boing', { vol: .5 });
        toast(`That one is ${k[1].en} — keep looking!`);
      }
      return;
    }
    const o = objs.filter((q) => q.p && q.pos[1] > -2 && Math.hypot(q.p[0] - x, q.p[1] - y) < 34)[0];
    if (o) return tellPlanet(o.name);
    if (k) return tellConstellation(k[1]);
  },
});

S.canvas.addEventListener('wheel', (e) => { e.preventDefault(); fov = clamp(fov * (e.deltaY > 0 ? 1.1 : .9), 25, 120); }, { passive: false });

function finder() {
  const unique = [];
  const seen = new Set();
  for (const k of lineCache) { if (!seen.has(k.id)) { seen.add(k.id); unique.push(k); } }
  unique.sort((a, b) => (b.mid[1] > 0) - (a.mid[1] > 0) || a.en.localeCompare(b.en));
  const d = modal('What shall we find?',
    h('div', { class: 'row', style: 'max-height:54vh;overflow:auto' }, [
      ...objs.map((o) => [o.name, o.pos]),
      ...unique.map((k) => [k.en, k.mid]),
    ].map(([n, pos]) => button(n, () => { d.close(); activeHighlight = null; target = { pos }; sound.tick(); }, { class: pos[1] > 0 ? 'btn' : 'btn soft', title: pos[1] > 0 ? 'Up now' : 'Below the horizon' }))),
    h('p', { style: 'margin-top:14px' }, 'The bright buttons are up in the sky right now. The pale ones are hiding below the horizon.')
  );
}
