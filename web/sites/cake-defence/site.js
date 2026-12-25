import { h, $, ready, stage, drag, button, save, sound, score, toast, rnd, pick, clamp, calm, sure } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { PICNICS, CHAPTERS, ALWAYS } from './picnics.js';
import { start, tick, call, coming, buy, better, pack, price, free, snap, please, WHO, TOOLS, W, H } from './sim.js';
import { visitor, helper, dog, cake, lawn } from './art.js';

await ready;
const fx = sparks();
const TINT = {
  garden: '#6cbb4a', beach: '#efb34e', woods: '#4a8f52', moon: '#5a62b0',
  orchard: '#87b848', river: '#47b07c', berry: '#4d9b58', autumn: '#c98838',
  lantern: '#47558c', feast: '#6ebf78',
};
let done = await save.get('done', {}), hard = await save.get('hard', 'gentle'), best = await save.get('best', 0), n = 0, g = start(PICNICS[0]), on = false, fast = false, S, t = 0, acc = 0, k = 1, ox = 0, oy = 0, turned = false, ground = null, key = '', holding = null, ghost = null, chosen = null, wob = 0, mx = 0, my = 0, told = {}, tab = null;
const COOKIE = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10.5" fill="#d9964a"/><circle cx="8" cy="9" r="2" fill="#6b3f1e"/><circle cx="15" cy="8" r="1.7" fill="#6b3f1e"/><circle cx="14" cy="15" r="2" fill="#6b3f1e"/><circle cx="8" cy="15.5" r="1.4" fill="#6b3f1e"/></svg>';
const SLICE = '<svg viewBox="0 0 24 24"><path d="M2 12L20 5l2 7v7L2 19z" fill="#f3bd72"/><path d="M2 14.5h20v2H2z" fill="#e0567c"/><path d="M2 12L20 5l2 7z" fill="#fff" stroke="#ffd3e2"/><circle cx="17" cy="6" r="3" fill="#e0303f"/></svg>';
const stars = (g) => (g.slices >= g.all * .9 ? 3 : g.slices >= g.all * .5 ? 2 : 1);
const top = () => Math.max(-1, ...Object.keys(done).map(Number));
const chapterOf = (i) => CHAPTERS.find((c) => i >= c.from && i <= c.to) ?? CHAPTERS[0];

const HINTS = {
  0: 'Pick the feather duster, then tap the grass next to the path.',
  1: 'New: a bubble blower. It reaches much further.',
  2: 'Wasps fly straight to the cake. They love bubbles.',
  3: 'New: jam! Put it right beside the path.',
  4: 'Somebody called Harold is coming. He is very determined.',
  5: 'New: a sprinkler. It slows everybody down.',
  7: 'New: Biscuit the dog. She is going to be such a help.',
  11: 'Snails are slow, but you cannot tickle a shell. They do love a shower.',
  15: 'New: a pinwheel! Its breeze nudges bumblebees and crowds backwards.',
  17: 'Squirrels are quick and carry off two slices. Biscuit loves chasing them.',
  20: 'Frogs hop right along the riverbend. They love catching bubbles.',
  21: 'Ducklings! They think a sprinkler is a paddling pool.',
  25: 'New: a music box! It charms visitors and cheers up nearby helpers.',
  26: 'Tortoises are sturdy, unhurried, and very fond of music and jam.',
  30: 'New: a warm teacup! Cosy steam clouds delight tortoises and badgers.',
  31: 'Pigeons swoop straight for the cake and take two slices. Pinwheels help!',
  34: 'Barnaby the badger is visiting. He is Harold\'s cousin, and very hungry.',
  41: 'Four paths from every corner. A music box near the cake helps everybody.',
  44: 'The grand finale! Everybody in the neighbourhood has heard about this cake.',
};

function begin(i) {
  n = i; g = start(i === 'always' ? ALWAYS : PICNICS[i], hard); on = true; fast = false; key = ''; holding = ghost = chosen = null; map.hidden = card.hidden = true; tip.hidden = true;
  if (i !== 'always') tab = chapterOf(i).id;
  bar(); tell();
  line(HINTS[i] ?? (i === 'always' ? 'They will keep coming. See how many waves you can keep a slice.' : ''), 9000);
  sound.good();
}
let lineAt = 0;
const line = (s, ms = 4000) => { say.textContent = s; const me = ++lineAt; setTimeout(() => { if (me === lineAt) say.textContent = ''; }, ms); };

function tell() {
  slices.replaceChildren(h('span', { svg: SLICE, style: 'display:flex' }), `${g.slices}`);
  crumbs.replaceChildren(h('span', { svg: COOKIE, style: 'display:flex' }), `${g.crumbs}`);
  wave.textContent = g.picnic.endless ? `Wave ${g.wave}` : `${g.wave} of ${g.picnic.waves.length}`;
  for (const [q, b] of cards) b.classList.toggle('poor', g.crumbs < TOOLS[q].cost);
  if (chosen) panel();
}

let cards = [], goBtn, faces;
function bar() {
  const many = g.picnic.tools.length > 5;
  cards = g.picnic.tools.map((q) => {
    const cv = h('canvas', { width: 104, height: 104 }), c = cv.getContext('2d');
    c.translate(52, q === 'duster' ? 72 : q === 'pinwheel' ? 68 : 62);
    helper(c, { kind: q, lv: 1, busy: 0, jam: 1, aim: 0, id: 1, born: -1, boost: 1 }, 0, q === 'duster' ? 1.35 : q === 'pinwheel' ? 1.55 : 1.7);
    const b = h('button', { type: 'button', class: 'tool', title: TOOLS[q].say, 'aria-label': `${TOOLS[q].name}, ${TOOLS[q].cost} crumbs. ${TOOLS[q].say}` }, cv, h('em', TOOLS[q].name), h('b', String(TOOLS[q].cost)));
    let moved = false;
    drag(b, {
      down: () => { moved = false; take(holding === q ? null : q); },
      move: (x, y, e) => { const r = view.getBoundingClientRect(), X = e.clientX - r.left, Y = e.clientY - r.top; if (Y < r.height - low.offsetHeight) { moved = true; if (!holding) take(q); ghost = world(X, Y); } },
      up: () => { if (moved && ghost) place(); },
    });
    return [q, b];
  });
  faces = h('canvas', { width: 300, height: 60 });
  goBtn = h('button', {
    type: 'button', class: 'btn go',
    onclick: () => {
      if (!g.busy) {
        call(g); sfx('bell-bike');
        const wv = g.picnic.waves?.[g.wave - 1] ?? '';
        if (wv.includes('c')) setTimeout(() => { sfx('drum-roll', { vol: .5 }); line('Here comes Barnaby!'); }, 900);
        else if (wv.includes('h')) setTimeout(() => { sfx('drum-roll', { vol: .5 }); line('Here comes Harold.'); }, 900);
        wavebar(); tell();
      } else { fast = !fast; sfx('click-switch'); wavebar(); }
    },
  });
  low.replaceChildren(h('div', { class: `tools${many ? ' many' : ''}` }, cards.map((x) => x[1])), goBtn);
  wavebar();
}

function wavebar() {
  const c = faces.getContext('2d'); c.clearRect(0, 0, 300, 60); let x = 34;
  for (const [q, m] of coming(g).slice(0, 3)) {
    c.save();
    const big = q === 'h' || q === 'c', med = q === 't' || q === 'p' || q === 'q' || q === 'm';
    c.translate(x, big ? 26 : med ? 32 : 34);
    const s = big ? .68 : q === 't' ? .88 : med ? 1.02 : (q === 's' || q === 'f' || q === 'd' || q === 'g' || q === 'b') ? 1.18 : 1.45;
    c.scale(s, s); visitor(c, { k: q, id: 0, wob: 0 }, 0, false); c.restore();
    c.fillStyle = '#fff'; c.font = '400 28px "Bagel Fat One"'; c.fillText(m, x + 32, 42); x += 98;
  }
  faces.style.width = x / 2 + 'px'; faces.style.objectFit = 'cover'; faces.style.objectPosition = 'left';
  goBtn.replaceChildren(...(g.busy ? [fast ? 'Slow down' : 'Hurry up'] : ['Here they come', faces]));
  goBtn.style.background = g.busy ? '#6a5a9a' : ''; goBtn.style.animation = g.busy ? 'none' : '';
}

const take = (q) => { holding = q; chosen = null; tip.hidden = true; ghost = null; for (const [i, b] of cards) b.classList.toggle('on', i === q); if (q) line(TOOLS[q].say, 7000); sfx('pop', { vol: .5 }); };

function place() {
  const T = TOOLS[holding];
  if (g.crumbs < T.cost) { line(`${T.name} costs ${T.cost} crumbs. You have ${g.crumbs}.`); sfx('bump', { vol: .4 }); ghost = null; return; }
  const s = snap(g, ...ghost); ghost = null;
  if (!s) { line('Not there. Try the grass next to the path.'); sfx('bump', { vol: .4 }); return; }
  const b = buy(g, holding, ...s); if (!b) return;
  sfx('piece-place');
  sfx({ duster: 'brush', bubbles: 'bubble', jam: 'squish', sprinkler: 'splash', dog: 'dog', pinwheel: 'wind', musicbox: 'chime', teacup: 'sparkle' }[holding] ?? 'pop', { vol: .6 });
  fx.burst(b.x, b.y, { n: 14, colours: ['#fff', '#ffe27a', '#b8f08a'] });
  if (g.crumbs < T.cost) take(null);
  tell();
}

function panel() {
  const T = TOOLS[chosen.kind], c = price(chosen), [x, y] = screen(chosen.x, chosen.y);
  tip.hidden = false;
  tip.style.left = clamp(x - 105, 8, S.w - 218) + 'px';
  tip.style.top = clamp(y > S.h * .5 ? y - 210 : y + 44, 60, S.h - 330) + 'px';
  tip.replaceChildren(...[
    h('b', T.name),
    h('span', { style: 'color:#e08a00;letter-spacing:3px' }, '★'.repeat(chosen.lv)),
    chosen.lv < 3 ? button(`Better: ${c}`, () => {
      if (better(g, chosen)) { sfx('level-up'); fx.burst(chosen.x, chosen.y, { n: 24 }); chosen.born = g.t; if (chosen.lv > 2) panel(); tell(); }
      else { line(`That needs ${c} crumbs.`); sfx('bump', { vol: .4 }); }
    }) : h('span', 'As good as it gets'),
    button(`Pack away: ${chosen.spent} back`, () => { pack(g, chosen); chosen = null; tip.hidden = true; sfx('undo'); tell(); }, { class: 'btn', style: 'background:#fff3cf;color:#4a2f14' }),
  ].filter(Boolean));
}

function over() {
  on = false; const won = g.over === 'saved', s = stars(g), end = g.picnic.endless;
  if (won) { const o = done[n]?.[hard] ?? 0; (done[n] ??= {})[hard] = Math.max(o, s); save.set('done', done); }
  if (end) { best = Math.max(best, g.wave - 1); save.set('best', best); if (g.wave > 1) score('cake-defence', g.wave - 1); }
  setTimeout(() => {
    if (won || end) sound.win(); else sfx('lose-gently');
    card.hidden = false;
    card.firstChild.replaceChildren(...[
      won && h('div', { class: 'stars' }, '★'.repeat(s), h('s', '★'.repeat(3 - s))),
      h('h1', won ? pick(['Cake saved!', 'Tea is served', 'What a picnic']) : end ? `${g.wave - 1} waves!` : 'They ate the lot'),
      h('p', won ? `${g.slices} of ${g.all} slices left, and ${g.happy} very happy visitors.` : end ? `${g.happy} visitors went home full, tickled or licked.` : 'Every crumb. They have left a thank-you card, and it is lovely. Shall we bake another?'),
      h('div', { class: 'row', style: 'justify-content:center' },
        won && n + 1 < PICNICS.length ? button('Next picnic', () => begin(n + 1), { class: 'btn big' }) : button(won ? 'All the picnics' : 'Bake another', () => (won ? menu() : begin(n)), { class: 'btn big' }),
        won ? button('This one again', () => begin(n), { class: 'btn soft' }) : button('Other picnics', menu, { class: 'btn soft' })),
    ].filter(Boolean));
  }, 1300);
}

const BYE = {
  duster: ['Hee hee!', 'Stop it!', 'Ha ha ha'],
  bubbles: ['Ooh!', 'Wheee', 'Pop!'],
  jam: ['So full', 'Burp', 'Yum'],
  sprinkler: ['Splish!', 'Bath time'],
  dog: ['Good dog', 'Slobbery!'],
  pinwheel: ['Wheee!', 'Breezy!', 'Whoa!'],
  musicbox: ['Lovely tune', 'La la la', 'So cosy'],
  teacup: ['Lovely cuppa', 'Ooh, warm', 'Cheers!'],
  finger: ['Boop!', 'Tickly'],
};

function hear() {
  for (const [e, v] of g.news) {
    if (e === 'happy') {
      const snd = v.by === 'jam' ? 'eat' : v.by === 'dog' ? 'dog' : v.by === 'bubbles' ? 'bubble' : v.by === 'pinwheel' ? 'whoosh' : v.by === 'musicbox' ? 'twinkle' : v.by === 'teacup' ? 'sparkle' : v.k === 'f' ? 'frog' : v.k === 'd' ? 'duck' : v.k === 'g' ? 'bee' : v.k === 'p' ? 'bird' : 'giggle';
      sfx(snd, { vol: .4, rate: v.k === 'h' || v.k === 'c' ? .7 : rnd(1.05, 1.55), pan: v.x / W - .5 });
      fx.burst(v.x, v.y, { n: v.k === 'h' || v.k === 'c' ? 40 : 9, shapes: ['heart', 'star'], speed: 150, size: 4 });
      if (Math.random() < .4 || v.k === 'h' || v.k === 'c') fx.words(v.x, v.y - 26, v.k === 'h' ? 'Harold is happy' : v.k === 'c' ? 'Barnaby is happy' : pick(BYE[v.by] ?? BYE.finger), '#fff', 13);
      if (v.k === 'h' || v.k === 'c') sfx('applause', { vol: .4 });
      tell();
    } else if (e === 'cake') {
      wob = 1; sfx('eat'); sfx('squish', { vol: .5 }); fx.shake(5);
      fx.burst(v.x, v.y, { n: 16, colours: ['#f3bd72', '#fff', '#e0567c'], shapes: ['dot'] });
      fx.words(v.x, v.y - 46, 'Thank you!', '#fff', 14); tell();
    } else if (e === 'blow') sfx('bubble', { vol: .16, rate: rnd(1, 1.5), pan: v.x / W - .5 });
    else if (e === 'gust') sfx('whoosh', { vol: .2, rate: rnd(.95, 1.3), pan: v.x / W - .5 });
    else if (e === 'chime') { sfx('twinkle', { vol: .2, rate: rnd(.95, 1.25), pan: v.x / W - .5 }); fx.burst(v.x, v.y - 12, { n: 6, colours: ['#fff2a6', '#ffd0f0', '#b8f0ff'], shapes: ['star'], speed: 70, size: 3.5, gravity: -20, life: .6 }); }
    else if (e === 'steam') sfx('magic', { vol: .16, rate: rnd(.9, 1.2), pan: v.x / W - .5 });
    else if (e === 'pop') fx.burst(v.x, v.y, { n: 5, colours: ['#fff', '#bfefff'], shapes: ['ring'], speed: 90, size: 3, gravity: 0, life: .4 });
    else if (e === 'lick') sfx('stamp', { vol: .15, rate: 1.5 });
    else if (e === 'here' && !told[v.k]) {
      told[v.k] = 1;
      const s = {
        r: 'Those ones are in a hurry.',
        w: 'Wasps! They fly right over everything.',
        b: 'Ladybirds need a good long tickle.',
        m: 'Mice. Quick, and very fond of icing.',
        s: 'Snails. No rush.',
        f: 'Frogs! Bouncy, and always chasing bubbles.',
        g: 'Bumblebees! Plump flyers who adore jam and gentle breezes.',
        q: 'Squirrels! Fast paws, and they grab two slices.',
        d: 'Ducklings! They love a good splash in the sprinkler.',
        t: 'Tortoises. Steady shells, soft spot for music and tea.',
        p: 'Pigeons! Swooping right for two slices of cake.',
        c: 'Barnaby the badger! Warm tea, music and Biscuit will win him over.',
      }[v.k];
      if (s) line(s);
    } else if (e === 'rest' && !g.over) {
      sound.good(); fast = false; wavebar(); tell();
      line(pick(['Lovely. A little sit down.', 'That is all of them, for now.', 'More crumbs! Time for another helper?']));
    }
  }
  if (g.over && on) over();
}

// ---------- drawing
const world = (x, y) => { const a = (x - ox) / k, b = (y - oy) / k; return turned ? [b, a] : [a, b]; };
const screen = (x, y) => (turned ? [ox + y * k, oy + x * k] : [ox + x * k, oy + y * k]);

function draw(c, w, hh, dt) {
  t += dt;
  if (on) { acc += dt * (fast ? 2.5 : 1); let i = 0; while (acc >= 1 / 60 && i++ < 9) { acc -= 1 / 60; tick(g, 1 / 60); hear(); if (g.over) break; } if (i > 8) acc = 0; }
  wob = Math.max(0, wob - dt * 2);
  turned = hh > w; const [A, B] = turned ? [H, W] : [W, H], lowH = low.offsetHeight || 120;
  k = Math.min((w - 4) / A, (hh - 58 - lowH) / B); ox = (w - A * k) / 2; oy = 58 + (hh - 58 - lowH - B * k) / 2;
  const id = `${g.picnic.name}${w}${hh}${k.toFixed(3)}`, d = Math.min(2, S.canvas.width / w) * k;
  if (id !== key) { key = id; mx = Math.max(20, Math.ceil(ox / k) + 14); my = Math.ceil(Math.max(oy, hh - oy - B * k) / k) + 14; ground = lawn(g, turned, d, mx, my); }
  c.fillStyle = TINT[g.picnic.look] ?? TINT.garden; c.fillRect(0, 0, w, hh); fx.before(c);
  c.drawImage(ground, ox - mx * k, oy - my * k, ground.width / d * k, ground.height / d * k);
  c.save(); c.translate(ox, oy); c.scale(k, k);
  const at = (x, y) => (turned ? [y, x] : [x, y]), Z = turned ? 1.35 : 1.08;
  const ring = (x, y, r, ok) => { const [X, Y] = at(x, y); c.fillStyle = ok ? '#ffffff38' : '#ff6a5a40'; c.strokeStyle = ok ? '#fff' : '#ff8a7a'; c.lineWidth = 3; c.setLineDash([10, 8]); c.lineDashOffset = -t * 20; c.beginPath(); c.arc(X, Y, r, 0, 7); c.fill(); c.stroke(); c.setLineDash([]); };
  if (chosen) ring(chosen.x, chosen.y, TOOLS[chosen.kind].range * (1 + (chosen.lv - 1) * .12), true);
  const spot = holding && ghost && (free(g, ...ghost) ? ghost : snap(g, ...ghost));
  if (spot) ring(...spot, TOOLS[holding].range, g.crumbs >= TOOLS[holding].cost);
  else if (holding && !ghost) { c.fillStyle = '#ffffff50'; for (let x = 45; x < W; x += 38) for (let y = 45; y < H; y += 38) if (((x + y) / 38 + t * 2 | 0) % 3 === 0 && free(g, x, y)) { const q = at(x, y); c.beginPath(); c.arc(...q, 4.5, 0, 7); c.fill(); } }

  // Sprinkler spray & musicbox tune aura
  for (const s of g.tools) {
    if (s.kind === 'sprinkler') {
      const [x, y] = at(s.x, s.y), R = TOOLS.sprinkler.range * (1 + (s.lv - 1) * .12);
      c.fillStyle = s.busy > 0 ? '#aee8ff' : '#ffffff70';
      for (let i = 0; i < (s.busy > 0 ? 42 : 14); i++) { const u = (i * .618 + t * 1.3) % 1, a = i * 2.4 + t * 2.5; c.globalAlpha = 1 - u * .8; c.beginPath(); c.arc(x + Math.cos(a) * R * u, y - 8 + Math.sin(a) * R * u - Math.sin(u * Math.PI) * 16, 2.8, 0, 7); c.fill(); }
      c.globalAlpha = 1;
    } else if (s.kind === 'musicbox') {
      const [x, y] = at(s.x, s.y), R = TOOLS.musicbox.range * (1 + (s.lv - 1) * .12), u = (t * .9 + s.id * .3) % 1;
      c.strokeStyle = s.busy > 0 ? '#ffe994a0' : '#ffffff40'; c.lineWidth = 3; c.globalAlpha = (1 - u) * (s.busy > 0 ? .85 : .35);
      c.beginPath(); c.arc(x, y, R * (.2 + u * .8), 0, 7); c.stroke(); c.globalAlpha = 1;
    }
  }

  // Warm tea steam clouds
  for (const cl of g.clouds) {
    const [x, y] = at(cl.x, cl.y), p = cl.age / cl.life, a = Math.min(1, p * 5) * (1 - p);
    c.save(); c.globalAlpha = a * .55; c.fillStyle = '#fff3dc';
    for (let i = 0; i < 6; i++) { const ang = i * 1.05 + t * 1.6, dist = cl.r * .45; c.beginPath(); c.arc(x + Math.cos(ang) * dist, y + Math.sin(ang) * dist * .75 - p * 10, cl.r * .46, 0, 7); c.fill(); }
    c.strokeStyle = '#ffcf96'; c.lineWidth = 2; c.beginPath(); c.arc(x, y, cl.r * .9, 0, 7); c.stroke(); c.restore();
  }

  const all = [
    ...g.tools.map((o) => [at(o.x, o.y)[1], 0, o]),
    ...g.guests.map((o) => [at(o.x, o.y)[1], 1, o]),
    ...g.tools.filter((o) => o.kind === 'dog').map((o) => [at(o.dx, o.dy)[1] + 1, 2, o]),
    [at(...g.cake)[1], 3],
  ];
  all.sort((a, b) => a[0] - b[0]);

  for (const [, what, o] of all) {
    if (what === 3) {
      const q = at(...g.cake); c.save(); c.translate(...q); c.scale(Z, Z);
      cake(c, 0, 0, g.slices, g.all, t, wob * Math.sin(t * 30), g.picnic.cakeKind, g.picnic.look); c.restore();
    } else if (what === 2) {
      const [x, y] = at(o.dx, o.dy); c.save(); c.translate(x - o.dx, y - o.dy); dog(c, o, t); c.restore();
    } else if (what === 0) {
      const [x, y] = at(o.x, o.y); c.save(); c.translate(x, y); c.fillStyle = '#0002'; c.beginPath(); c.ellipse(2, 18 * Z, 24, 8, 0, 0, 7); c.fill();
      if (turned && o.kind === 'duster') helper(c, { ...o, aim: Math.atan2(Math.cos(o.aim), Math.sin(o.aim)) }, g.t, Z); else helper(c, o, g.t, Z);
      if (o.lv > 1) { c.fillStyle = '#ffd23a'; c.strokeStyle = '#8a4f00'; c.lineWidth = 3; c.font = '400 15px "Bagel Fat One"'; c.textAlign = 'center'; c.strokeText('★'.repeat(o.lv - 1), 0, 36 * Z); c.fillText('★'.repeat(o.lv - 1), 0, 36 * Z); }
      c.restore();
    } else guest(c, o, at, Z);
  }

  // Pinwheel wind gusts
  for (const gu of g.gusts) {
    const u = gu.age / gu.life, [x1, y1] = at(gu.x, gu.y), [x2, y2] = at(gu.tx, gu.ty), mx2 = x1 + (x2 - x1) * u, my2 = y1 + (y2 - y1) * u;
    c.save(); c.globalAlpha = (1 - u) * .85; c.strokeStyle = '#e8fff6'; c.lineWidth = 4 * (1 - u * .4); c.lineCap = 'round';
    c.beginPath(); c.arc(mx2, my2, gu.r * (.3 + u * .7), 0, 4.4); c.stroke();
    c.strokeStyle = '#a4f0d8'; c.lineWidth = 2.5; c.beginPath(); c.arc(mx2, my2, gu.r * (.18 + u * .5), 2.2, 6); c.stroke();
    c.restore();
  }

  for (const s of g.shots) { const [x, y] = at(s.x, s.y); c.strokeStyle = '#ffffffd0'; c.fillStyle = '#bfefff60'; c.lineWidth = 2; c.beginPath(); c.arc(x, y, 7 + s.n, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.arc(x - 3, y - 3, 2, 0, 7); c.fill(); }
  if (spot) { const [x, y] = at(...spot); c.save(); c.translate(x, y); c.globalAlpha = .8; helper(c, { kind: holding, lv: 1, busy: 0, jam: 1, aim: 0, id: 1, born: -1, boost: 1 }, t, Z); c.restore(); }
  fx.draw(c, dt); c.restore(); fx.after(c);
  if (g.picnic.look === 'moon' || g.picnic.look === 'lantern') night(c, w, hh, g.picnic.look === 'lantern');
}

for (const f of ['burst', 'words']) { const old = fx[f]; fx[f] = (x, y, ...a) => (turned ? old(y, x, ...a) : old(x, y, ...a)); }

function night(c, w, hh, warm = false) {
  c.fillStyle = warm ? '#261a4a38' : '#141c5a40'; c.fillRect(0, 0, w, hh);
  for (let i = 0; i < (warm ? 20 : 16); i++) {
    const x = (Math.sin(t * .13 + i * 2.3) * .5 + .5) * w, y = (Math.cos(t * .11 + i * 1.7) * .5 + .5) * hh, a = .5 + .5 * Math.sin(t * 2 + i);
    c.fillStyle = warm ? `rgba(255,212,120,${a * .3})` : `rgba(255,240,150,${a * .25})`;
    c.beginPath(); c.arc(x, y, warm ? 11 : 9, 0, 7); c.fill();
    c.fillStyle = warm ? `rgba(255,240,180,${a})` : `rgba(255,250,200,${a})`;
    c.beginPath(); c.arc(x, y, 2.2, 0, 7); c.fill();
  }
}

function guest(c, v, at, Z) {
  let [x, y] = at(v.x, v.y), a = 1, s = Z, lift = 0;
  const p = v.gone, A = turned ? Math.atan2(Math.cos(v.a), Math.sin(v.a)) : v.a, flies = WHO[v.k].flies;
  let f = Math.cos(A) < -.05 ? -1 : 1;
  if (p) { a = clamp((1.6 - p) * 1.5, 0, 1); if (v.by === 'bubbles' && !v.fed) lift = -p * 70; else { f = -f; x += f * p * 60; lift = -Math.abs(Math.sin(p * 11)) * 14; } }
  if (v.d < 46) a *= clamp((v.d - 14) / 26, 0, 1);
  c.save(); c.globalAlpha = a;
  if (!flies) { c.fillStyle = '#0002'; c.beginPath(); c.ellipse(x, y + v.r * .75 * s, v.r * s, v.r * .32 * s, 0, 0, 7); c.fill(); }
  else { c.fillStyle = '#0002'; c.beginPath(); c.ellipse(x, y + 34, 12, 4.5, 0, 0, 7); c.fill(); lift += Math.sin(t * 9 + v.id) * 4; }
  c.translate(x, y + lift);
  if ((v.slow > 0 && !p) || (p && v.by === 'bubbles' && !v.fed)) { c.fillStyle = '#bfefff55'; c.strokeStyle = '#ffffffb0'; c.lineWidth = 2; c.beginPath(); c.arc(0, -3, v.r * 1.55 * s, 0, 7); c.fill(); c.stroke(); }
  const w = v.wob * Math.sin(t * 40) * .16;
  c.save(); c.rotate(w * .6 + (p && !v.fed && v.by !== 'bubbles' ? Math.sin(p * 20) * .12 : 0)); c.scale(f * s * (1 + w * .4), s * (1 - w * .4));
  visitor(c, v, v.eat > 0 ? 0 : t, !!p || v.wob > .5 || v.eat > 0);
  if (v.fed) { c.fillStyle = '#f3bd72'; c.beginPath(); c.moveTo(4, -v.r - 6); c.lineTo(26, -v.r - 12); c.lineTo(26, -v.r); c.lineTo(4, -v.r + 2); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(4, -v.r - 6); c.lineTo(26, -v.r - 12); c.lineTo(24, -v.r - 16); c.fill(); }
  c.restore();
  if (!p && v.fun > 0) {
    const q = v.fun / v.need, W2 = Math.max(24, v.r * 1.8) * s, Y = -v.r * s - 17 - (v.k === 'h' || v.k === 'c' ? 16 : v.k === 's' || v.k === 't' ? 12 : 0);
    c.fillStyle = '#fff'; c.beginPath(); c.roundRect(-W2 / 2 - 2, Y - 2, W2 + 4, 10, 5); c.fill();
    c.fillStyle = q > .66 ? '#ff5f8a' : q > .33 ? '#ffa03a' : '#ffce3a'; c.beginPath(); c.roundRect(-W2 / 2, Y, Math.max(6, W2 * q), 6, 3); c.fill();
  }
  c.restore();
}

// ---------- fingers
const main = $('#main'), view = h('div', { class: 'full' }), slices = h('div', { class: 'chip', title: 'Slices of cake' }), crumbs = h('div', { class: 'chip', title: 'Crumbs to spend' }), wave = h('small'), low = h('div', { class: 'low' }), say = h('div', { class: 'say3', role: 'status' }), tip = h('div', { class: 'tip', hidden: true }), card = h('div', { class: 'titlecard', hidden: true }, h('div', { class: 'in' })), map = h('div', { class: 'map' });
main.append(view); S = stage(view, draw);
view.append(h('div', { class: 'hud' }, h('div', { class: 'r' }, slices, crumbs, h('div', { class: 'chip' }, wave)), button('Picnics', async () => { if (on && g.wave && !(await sure('Pack up this picnic?', 'The cake will be fine. Probably.', 'Pack up'))) return; menu(); })), say, low, tip, card, map);

drag(S.canvas, {
  down(x, y) {
    if (!on) return false; const [a, b] = world(x, y); if (holding) { ghost = [a, b]; return; }
    const v = g.guests.filter((q) => !q.gone).map((q) => [Math.hypot(q.x - a, q.y - b) - q.r, q]).sort((p, q) => p[0] - q[0])[0];
    if (v && v[0] < 20 / k * .7) { please(g, v[1], .7, 'finger'); if (v[1].gone) { g.news.push(['happy', v[1]]); const l = g.news; g.news = [['happy', v[1]]]; hear(); g.news = l; l.length = 0; } sfx('squeak', { vol: .25, rate: rnd(1, 1.5) }); fx.burst(v[1].x, v[1].y - 10, { n: 5, shapes: ['heart'], colours: ['#ff8fb8'], speed: 120, size: 4 }); return false; }
    const q = g.tools.map((o) => [Math.hypot(o.x - a, o.y - b), o]).sort((p, r) => p[0] - r[0])[0];
    chosen = q && q[0] < 40 ? q[1] : null; tip.hidden = !chosen; if (chosen) { panel(); sfx('pop', { vol: .5 }); } return false;
  },
  move(x, y) { if (holding) ghost = world(x, y); },
  up() { if (holding && ghost) place(); },
});
S.canvas.addEventListener('pointermove', (e) => { if (holding && e.pointerType === 'mouse') { const r = S.canvas.getBoundingClientRect(); ghost = world(e.clientX - r.left, e.clientY - r.top); } });
addEventListener('keydown', (e) => { if (!on || !card.hidden) return; if (e.key === 'Escape') take(null); else if (+e.key && cards[e.key - 1]) take(cards[e.key - 1][0]); else if (e.key === ' ' && document.activeElement !== goBtn) goBtn.click(); });

// ---------- the picnic blanket
function unlocked(i, far) {
  const ch = chapterOf(i), loc = i - ch.from;
  if (loc === 0 || i <= far + 2) return true;
  let chFar = -1;
  for (let j = ch.from; j <= ch.to; j++) if (done[j] && Object.values(done[j]).some((v) => v > 0)) chFar = j - ch.from;
  return loc <= chFar + 1;
}

function menu() {
  on = false; map.hidden = false; card.hidden = tip.hidden = true; chosen = holding = null;
  const far = top();
  const nextIdx = PICNICS.findIndex((_, i) => !(done[i]?.[hard] > 0));
  if (!tab) tab = nextIdx >= 0 ? chapterOf(nextIdx).id : 'all';

  let totalStars = 0;
  for (let i = 0; i < PICNICS.length; i++) totalStars += done[i]?.[hard] ?? 0;

  const seg = h('div', { class: 'seg' }, [['gentle', 'Gentle'], ['middling', 'Middling'], ['tricky', 'Tricky']].map(([id, name]) => h('button', { type: 'button', 'aria-pressed': String(hard === id), onclick: () => { hard = id; save.set('hard', id); menu(); } }, name)));

  const tabs = h('nav', { class: 'chapters', 'aria-label': 'Picnic chapters' },
    h('button', { type: 'button', class: `ch ${tab === 'all' ? 'on' : ''}`, onclick: () => { tab = 'all'; sfx('tap', { vol: .4 }); menu(); } }, h('b', 'All'), h('small', `${PICNICS.length}`)),
    ...CHAPTERS.map((ch) => {
      let cleared = 0;
      for (let j = ch.from; j <= ch.to; j++) if ((done[j]?.[hard] ?? 0) > 0) cleared++;
      const total = ch.to - ch.from + 1;
      return h('button', { type: 'button', style: `--c:${TINT[ch.id]}`, class: `ch ${tab === ch.id ? 'on' : ''}`, onclick: () => { tab = ch.id; sfx('tap', { vol: .4 }); menu(); } }, h('i'), h('b', ch.name), h('small', `${cleared}/${total}`));
    }),
  );

  const curCh = CHAPTERS.find((c) => c.id === tab);
  const shown = curCh ? PICNICS.map((p, i) => [p, i]).slice(curCh.from, curCh.to + 1) : PICNICS.map((p, i) => [p, i]);
  const endlessOpen = !!(done[4] || Object.keys(done).length >= 4);

  const endlessCard = h('button', {
    type: 'button', style: `--i:${shown.length};--c:#e24755`,
    class: `plate ${endlessOpen ? '' : 'shut'}`,
    onclick: () => (endlessOpen ? begin('always') : toast('Save 4 cakes or meet Harold first.')),
  }, h('i', '∞', best > 0 && h('u', `best ${best}`)), h('span', 'All Afternoon'));

  map.replaceChildren(h('div',
    h('header',
      h('div',
        h('h1', 'Save the Cake'),
        h('p', `${PICNICS.length} picnics · ★ ${totalStars} / ${PICNICS.length * 3} · Nobody leaves hungry.`),
      ),
      seg,
    ),
    tabs,
    curCh ? h('div', { class: 'chhead' }, h('strong', curCh.title), h('span', `Picnics ${curCh.from + 1}–${curCh.to + 1}`)) : null,
    h('div', { class: 'plates pop-in' },
      ...shown.map(([p, i], idx) => {
        const s = done[i]?.[hard] ?? 0, open = unlocked(i, far);
        return h('button', {
          type: 'button', style: `--i:${Math.min(idx, 14)};--c:${TINT[p.look]}`,
          class: `plate ${open ? '' : 'shut'} ${i === nextIdx ? 'next' : ''}`,
          onclick: () => (open ? begin(i) : toast('Save the cakes before this one first.')),
        }, h('i', String(i + 1), s > 0 && h('u', '★'.repeat(s))), h('span', p.name));
      }),
      endlessCard,
    ),
  ));
}
menu();
