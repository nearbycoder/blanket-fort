// 74 additional wild animals across 12 habitats & times of day.
// Each stands on 0,0 and faces right. o: { t, walk 0-1, look 0-1, act 0-1 }
import { c, P, O, B, L, put, eye, smile } from './ink.js';
const S = Math.sin, bl = (o) => (o.t + (o.n ?? 0)) % 4.3 < .14;
const legs = (o, xs, y, w, col, dark, foot) => xs.forEach((x, i) => put(x, -y, () => { B(-w / 2, -6, w, y + 6, w * .4, i % 2 ? col : dark); if (foot) B(-w / 2 - .5, y - 7, w + 1, 7, 3, foot); }, { r: S(o.t * 7 + (i % 2 ? 0 : 3.1) + (i > 1 ? 1.2 : 0)) * .32 * o.walk }));
const tail = (o, x, y, len, col, tuft, w = 4) => put(x, y, () => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-len * .5, len * .1, -len * .35, len); c.stroke(); if (tuft) O(-len * .35, len, w * 1.3, w * 2, tuft); }, { r: S(o.t * 2.2) * .3 });
const mug = (o, { w, h, col, muz = null, mw = w * .62, mh = h * .42, my = h * .42, ear = 'round', es = 9, ec = col, ei = '#ffb7c6', ey = -h * .7, ex = w * .72, ew = w * .42, er = 3.6, nose = '#3a2f3f', nw = 5, over, under, open = 0 }) => {
  under?.(); for (const s of [-1, 1]) put(s * ex, ey, () => { const f = S(o.t * 3 + s) * .08; if (ear === 'round') { O(0, 0, es, es, ec); O(0, 1, es * .55, es * .55, ei); } else if (ear === 'leaf') put(0, 0, () => { O(es * .7, 0, es, es * .46, ec); O(es * .75, 0, es * .62, es * .24, ei); }, { r: -.25 + f, sx: s, sy: 1 }); else if (ear === 'tall') put(0, 0, () => { O(0, -es * .7, es * .42, es, ec); O(0, -es * .65, es * .22, es * .7, ei); }, { r: s * .22 + f }); else if (ear === 'point') P(`M${-es * .7} 4L${s * es * .2} ${-es * 1.3} ${es * .7} 4z`, ec); });
  O(0, 0, w, h, col); over?.(); if (muz) O(0, my, mw, mh, muz); const b = bl(o); eye(-ew, -h * .08, er, b || open > .5); eye(ew, -h * .08, er, b || open > .5); if (nose) O(0, my - mh * .45, nw, nw * .7, nose);
  if (open > .1) { O(0, my + mh * .45, mw * .62, mh * .75 * open, '#7a2238'); O(0, my + mh * .45 + mh * .3 * open, mw * .38, mh * .32 * open, '#ff8fa0'); } else smile(0, my + mh * .3, mw * .8);
};
const quad = (o, { L: l, T, D, w = 9, col, dark, belly, foot, back, pat, head, hx, hy, nod = .06, tl = 26, tc = dark, tuft, tw, neck }) => {
  const b = Math.abs(S(o.t * 7)) * 2 * o.walk + S(o.t * 1.6) * .6; if (tl > 2) tail(o, -l + 2, -T - D * .35, tl, tc, tuft, tw); legs(o, [-l * .72, -l * .46, l * .44, l * .7], T, w, col, dark, foot); put(0, -b, () => { neck?.(); const body = () => { c.beginPath(); c.ellipse(0, -T - D * .32, l, D * .62, 0, 0, 7); c.fill(); }; c.fillStyle = col; body(); c.save(); c.clip(); if (belly) O(0, -T + D * .28, l * .9, D * .34, belly); pat?.(); c.restore(); back?.(); put(hx, hy, () => head(o.look > .5), { r: S(o.t * 1.7) * nod * (1 - o.act) }); });
};
function branch(o, y, wide = 1) { const x = -58 * wide; P(`M${x - 13} 4q6-${y * .6} 2-${y + 34}l16-6q4 ${y * .6} 10 ${y + 40}z`, '#5f4636'); P(`M${x - 4}-${y - 12}q60-18 ${120 * wide} ${-8}l3 8q-60-2-${112 * wide} 16z`, '#6f5340'); put(x, -y - 34, () => { for (const [a, b, r, k] of [[-18, 2, 22, 0], [16, -4, 24, 0], [0, -18, 24, 1], [-8, -12, 14, 2]]) O(a, b + S(o.t + a) * 1.5, r, r * .85, ['#2f7a4a', '#3f9155', '#5fb06a'][k]); }); O(56 * wide, -y - 2 + S(o.t * 1.6) * 1.5, 13, 7, '#3f9155', -.3); }
function wet(o, r) { for (let i = 0; i < 2; i++) { c.strokeStyle = i ? '#ffffff60' : '#ffffffa8'; c.lineWidth = 3; c.beginPath(); c.ellipse(0, 2, r * (.86 + i * .22 + S(o.t * 2 + i) * .04), 9 + i * 4, 0, .15, 3); c.stroke(); } }
const notes = (o, x, y) => { for (let i = 0; i < 3; i++) { const u = (o.t * .9 + i / 3) % 1; c.globalAlpha = 1 - u; put(x + u * 26 + S(u * 9) * 5, y - u * 34, () => { O(0, 0, 5, 4, '#fff', -.4); L(4, -1, 4, -16, '#fff', 2.4); L(4, -16, 10, -12, '#fff', 2.4); }); } c.globalAlpha = 1; };
// Reusable bird helper (standing or perched)
const birdBody = (o, { col, wing, belly, beak, legs: lg = '#d98a3a', legH = 28, sz = 24, crest, cheek, tailC = wing, fly = 0, beakL = 18, beakC = 0, act = 'flap' }) => {
  const j = act === 'hop' ? Math.abs(S(o.t * 7)) * 16 * o.act : Math.abs(S(o.t * 7)) * 2 * o.walk;
  for (const x of [-6, 6]) { L(x, -legH, x, 0, lg, 4); L(x - 5, 0, x + 7, 0, lg, 3); }
  put(0, -j, () => {
    P(`M${-sz * .8} ${-legH - 12}l-26 ${-4 + S(o.t * 4) * 4 * o.act} 4 12 24-2z`, tailC);
    O(0, -legH - sz * .8, sz * 1.15, sz * .85, col);
    if (belly) O(4, -legH - sz * .65, sz * .75, sz * .62, belly);
    put(-4, -legH - sz * .9, () => O(0, 8, sz * .78, sz * .48, wing, -.2), { r: act === 'flap' ? -o.act * 1.2 + S(o.t * 16) * .45 * o.act : 0 });
    put(sz * .85, -legH - sz * 1.55, () => {
      crest?.(); O(0, 0, sz * .58, sz * .54, col);
      if (cheek) O(2, 2, sz * .3, sz * .26, cheek);
      if (o.look > .5) { eye(-6, -2, 3, bl(o)); eye(6, -2, 3, bl(o)); P(`M-5 3h10l-5 ${10 + beakC}z`, beak); }
      else { P(`M${sz * .42} -4q${beakL * .7} ${beakC - 3} ${beakL} ${beakC + 4}q${-beakL * .6} 4 ${-beakL} 3z`, beak); if (o.act > .3 && act === 'sing') P(`M${sz * .42} 3l${beakL * .7} 7-${beakL * .7}-2z`, beak); eye(4, -2, 3, bl(o)); }
    }, { r: S(o.t * 2) * .08 + (act === 'sing' ? -o.act * .25 : 0) });
    if (act === 'sing' && o.act > .3) notes(o, sz + 22, -legH - sz * 1.9);
  });
};
// Reusable quadruped presets for distinct families
const deer = (o, { col, dark, belly, spots, antlers, horns, neckH = 44, size = 1, tuft = dark, act = 'nod' }) => {
  put(0, 0, () => quad(o, { L: 44 * size, T: 46 * size, D: 42 * size, w: 8 * size, col, dark, belly, foot: '#3a2f2a', tl: 22, tuft, hx: 52 * size, hy: (-46 - 42 - neckH + 22) * size,
    neck: () => P(`M${16 * size} ${-64 * size}q8 ${-neckH * .6} ${26 * size} ${-neckH}l18 8q-14 ${neckH * .6} -22 ${neckH}z`, col),
    pat: () => { if (spots) for (let i = 0; i < 10; i++) O((-30 + i * 7) * size, (-64 - (i % 3) * 10) * size, 3.2, 2.8, spots); },
    head: (front) => {
      put(0, 0, () => {
        if (antlers) for (const s of front ? [-1, 1] : [-.4, .5]) put(s * 7, -14, () => { L(0, 0, s * 10, -24, antlers, 4); L(s * 5, -12, s * 18, -18, antlers, 3); L(s * 8, -18, s * 4, -32, antlers, 3); });
        if (horns) horns(front);
        if (front) mug(o, { w: 14, h: 20, col, muz: belly ?? '#f4e8d4', mw: 10, mh: 8, my: 13, ear: 'leaf', es: 14, ew: 9, er: 3.2, nw: 3.5 });
        else { O(-8, -12, 11, 5, dark, .5); P('M-13-10q12-8 22 2l22 10q3 10-7 11l-22-1q-16-4-15-22z', col); P('M20 1l11 2q3 8-7 9h-8z', belly ?? '#f4e8d4'); O(29, 3, 2.4, 2, '#3a2f2a'); eye(3, -4, 3.2, bl(o)); }
      }, { r: act === 'nod' ? o.act * .35 * S(o.t * 5) : o.act * -.2 });
    } }), { sx: 1, sy: 1 });
};
const catLike = (o, { col, dark, belly, spots, earTuft, tailL = 52, size = 1, act = 'pounce' }) => {
  const j = act === 'pounce' ? Math.abs(S(o.t * 6)) * 22 * o.act : 0;
  put(0, -j, () => quad(o, { L: 44 * size, T: 34 * size, D: 38 * size, w: 10 * size, col, dark, belly, tl: tailL, tw: 7, tuft: dark, hx: 46 * size, hy: -64 * size,
    pat: () => spots?.(),
    head: (front) => {
      if (front) mug(o, { w: 18 * size, h: 16 * size, col, muz: belly ?? '#fff3df', mw: 11 * size, mh: 7 * size, my: 8 * size, ear: earTuft ? 'point' : 'round', es: earTuft ? 11 : 7, ec: dark, ew: 8 * size, er: 3.4, nose: '#d8707a', nw: 3.5, open: act === 'yawn' ? o.act : 0,
        over: () => { if (earTuft) for (const s of [-1, 1]) L(s * 14, -22, s * 17, -32, '#2a222c', 3); } });
      else { O(-6, -13, 7, 7, dark); if (earTuft) L(-8, -19, -11, -29, '#2a222c', 3); O(0, 0, 17 * size, 15 * size, col); B(6, -1, 15 * size, 10 * size, 5, belly ?? '#fff3df'); O(20 * size, 2, 3, 2.5, '#d8707a'); eye(5, -4, 3.2, bl(o)); smile(14, 7, 6); }
    } }), { r: act === 'stretch' ? o.act * .14 : 0 });
};
const bearLike = (o, { col, dark, belly, mask, size = 1, act = 'wave' }) => {
  const stand = act === 'stand' ? o.act : 0;
  put(0, 0, () => {
    if (stand > .4) {
      legs(o, [-16 * size, 16 * size], 26 * size, 16 * size, col, dark);
      O(0, -64 * size, 36 * size, 44 * size, col);
      if (belly) O(0, -60 * size, 22 * size, 30 * size, belly);
      for (const s of [-1, 1]) put(s * 30 * size, -82 * size, () => B(-7, 0, 14, 32 * size, 7, dark), { r: s * (2.3 + S(o.t * 8 + s) * .3) });
      put(0, -114 * size, () => mug(o, { w: 22 * size, h: 20 * size, col, muz: belly ?? '#f0ddc4', ear: 'round', es: 8 * size, ec: dark, ew: 10 * size, er: 3.2, over: mask }));
    } else quad(o, { L: 50 * size, T: 34 * size, D: 56 * size, w: 17 * size, col, dark, belly, tl: 10, hx: 52 * size, hy: -72 * size,
      head: (front) => front ? mug(o, { w: 22 * size, h: 20 * size, col, muz: belly ?? '#f0ddc4', ear: 'round', es: 8 * size, ec: dark, ew: 10 * size, er: 3.2, over: mask })
        : (O(-9, -15, 7 * size, 7 * size, dark), O(0, 0, 21 * size, 19 * size, col), B(8, -2, 18 * size, 13 * size, 6, belly ?? '#f0ddc4'), O(25 * size, 1, 4, 3, '#2a222c'), mask?.(true), eye(6, -5, 3.2, bl(o)), smile(17, 8, 7)) });
  });
};
const whaleDraw = (o, { col, belly, horn, melon, size = 1, sndSpout = true }) => {
  const up = o.act * 18;
  put(0, -14 - up, () => {
    P(`M${-62 * size} 6l-22-18 8 18-8 14z`, col);
    O(0, 0, 56 * size, 24 * size, col);
    O(6, 9 * size, 42 * size, 12 * size, belly);
    if (melon) O(46 * size, -4, 18 * size, 16 * size, col);
    if (horn) { P(`M${56 * size} -8L${116 * size} -20L${56 * size} -2z`, '#f2e8c8', '#c8b890', 1.5); for (let i = 0; i < 6; i++) L(64 * size + i * 8, -10 - i * 1.5, 68 * size + i * 8, -5 - i * 1.5, '#c8b890', 1.4); }
    if (o.look > .5) { eye(34 * size, -2, 3, bl(o)); eye(48 * size, -2, 3, bl(o)); smile(41 * size, 7, 10); }
    else { eye(36 * size, -3, 3.2, bl(o)); smile(44 * size, 6, 12); }
    if (sndSpout && o.act > .25) for (let i = 0; i < 5; i++) { const u = (o.t * 1.5 + i / 5) % 1; c.globalAlpha = 1 - u; O(24 * size + (i - 2) * 14 * u, -24 * size - 56 * S(u * 2.8), 5, 6, '#bfeaff'); }
    c.globalAlpha = 1;
  }, { r: -o.act * .18 });
  wet(o, 64 * size);
};

export const MORE_ANIMALS = {
  // ---------- Zone 1 bonus (Green Forest)
  bongo: { zone: 1, name: 'Bongo', size: 130, act: 'tucking its horns back', fact: 'Forest bongos have bright stripes to blend into shady trees, and both males and females grow spiralled horns.', draw(o) {
    deer(o, { col: '#c45a28', dark: '#963f1c', belly: '#f4dcc8', neckH: 40, act: 'nod',
      horns: (f) => { for (const s of f ? [-1, 1] : [-.5, .4]) P(`M${s * 6}-14q${s * 12}-20 ${s * 4}-40`, null, '#4a3830', 5); },
      spots: null });
    // signature vertical white stripes overlay
    for (let i = 0; i < 6; i++) L(-28 + i * 11, -86, -26 + i * 11, -54, '#fff8ee', 2.6);
  } },
  // ---------- Zone 2 bonus (Lazy River)
  spoonbill: { zone: 2, name: 'Spoonbill', size: 125, water: true, act: 'sweeping for lunch', fact: 'A spoonbill sweeps its flat, spoon-shaped beak side to side in shallow water to feel for tiny fish.', snd: 'splash', draw(o) {
    const sw = S(o.t * 7) * 14 * o.act;
    L(-6, 0, -6, -54, '#e0485a', 4); L(6, 0, 6, -54, '#e0485a', 4);
    O(0, -66, 30, 20, '#fff8f4'); O(-6, -64, 20, 12, '#eef0f6');
    c.strokeStyle = '#fff8f4'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(16, -74); c.quadraticCurveTo(32, -96, 26 + sw * .4, -108 + o.act * 50); c.stroke();
    put(26 + sw * .4, -108 + o.act * 50, () => { O(0, 0, 11, 10, '#fff8f4'); O(4, 0, 6, 5, '#ff7a8a'); P('M8-2l30 8q6 4 0 8l-30-6z', '#9aa6be'); O(38, 10, 8, 5, '#8a96ae'); eye(4, -2, 2.6, bl(o)); }, { r: o.act * .7 });
    wet(o, 36);
  } },

  // ---------- Zone 4: The Red Desert (9 animals)
  camel: { zone: 4, name: 'Dromedary camel', size: 168, act: 'having a proud chew', fact: 'A camel\'s hump stores fat, not water. It also has three eyelids to keep desert sand out of its eyes.', snd: 'cow', draw(o) {
    quad(o, { L: 54, T: 62, D: 48, w: 12, col: '#dfa868', dark: '#c48d4e', foot: '#a6743c', tl: 36, tuft: '#7a5028', hx: 76, hy: -136,
      back: () => O(-2, -108, 30, 28, '#dfa868'),
      neck: () => P('M24-82q18 14 44-52l18 8q-20 68-52 62z', '#dfa868'),
      head: (front) => { const ch = S(o.t * 8) * 3 * o.act;
        if (front) mug(o, { w: 16, h: 20, col: '#e6b478', muz: '#f4d4a4', mw: 14, mh: 10, my: 12 + ch * .4, ear: 'round', es: 6, ew: 11, er: 3.4 });
        else { O(-10, -10, 6, 6, '#c48d4e'); P('M-14-10q14-8 26 2l22 6q4 12-6 14l-26-2q-18-4-16-20z', '#e6b478'); O(30, 5 + ch * .4, 7, 6, '#f4d4a4'); eye(4, -4, 3.4, bl(o)); L(16, 8 + ch * .4, 28, 7, '#7a5028', 2); }
      } });
  } },
  fennec: { zone: 4, name: 'Fennec fox', size: 78, act: 'cooling off with its ears', fact: 'A fennec fox\'s huge ears work like radiators, letting extra heat escape in the hot desert.', snd: 'squeak', draw(o) {
    P('M-24-22q-28-6-36 16 20 8 40-2z', '#ecd0a4'); O(-56, -6, 8, 6, '#5a4438');
    quad(o, { L: 26, T: 20, D: 24, w: 6, col: '#f2d9b0', dark: '#d8bc8e', belly: '#fff5e2', tl: 1, hx: 30, hy: -42,
      head: (front) => { const fl = S(o.t * 9) * .16 * o.act;
        for (const s of front ? [-1, 1] : [-.6, .3]) put(s * 10, -8, () => { O(s * 4, -20, 12, 24, '#e6c696', s * .3); O(s * 4, -18, 8, 17, '#ffb8c4', s * .3); }, { r: fl * (s < 0 ? -1 : 1) });
        if (front) mug(o, { w: 14, h: 12, col: '#f7e4c0', muz: '#fff8ec', mw: 8, mh: 6, my: 6, ear: null, ew: 6, er: 3, nw: 2.5 });
        else { O(0, 0, 14, 12, '#f7e4c0'); P('M8-4l16 6-1 4-16 2z', '#fff8ec'); O(24, 3, 2.5, 2, '#3a2a24'); eye(5, -2, 3, bl(o)); }
      } });
  } },
  gemsbok: { zone: 4, name: 'Gemsbok', size: 138, act: 'showing off its spears', fact: 'Gemsbok antelopes can live for months without drinking, getting water from desert melons and roots.', draw(o) {
    deer(o, { col: '#cfc2ad', dark: '#a89b86', belly: '#fff8ee', neckH: 42,
      horns: (f) => { for (const s of f ? [-1, 1] : [-.3, .3]) L(s * 5, -14, s * (f ? 14 : -10), -66 - o.act * 8, '#2f2b36', 4.5); } });
    L(-30, -56, 30, -56, '#2f2b36', 5);
  } },
  caracal: { zone: 4, name: 'Caracal', size: 96, act: 'leaping sky high', fact: 'A caracal can leap three metres straight into the air to catch birds in flight.', snd: 'cat', draw(o) {
    catLike(o, { col: '#d98f56', dark: '#b56e3a', belly: '#f7dec0', earTuft: true, tailL: 34, size: .95, act: 'pounce' });
  } },
  roadrunner: { zone: 4, name: 'Roadrunner', size: 92, act: 'zooming past', fact: 'Roadrunners prefer sprinting to flying, and can dash at over thirty kilometres an hour.', snd: 'bird', draw(o) {
    const dash = o.act * 18 * S(o.t * 14);
    put(dash * .2, 0, () => birdBody(o, { col: '#a89278', wing: '#6e5c4a', belly: '#efe4d0', beak: '#5a4e46', legs: '#c9a67a', legH: 30, sz: 22, beakL: 22, act: 'hop',
      crest: () => { for (let i = 0; i < 4; i++) L(-4 + i * 3, -10, -12 + i * 2, -22, '#4a3c34', 3); } }));
  } },
  tortoise: { zone: 4, name: 'Desert tortoise', size: 62, act: 'peeking from its shell', fact: 'Desert tortoises spend most of their lives in cool underground burrows to escape the midday heat.', draw(o) {
    legs(o, [-20, -8, 10, 22], 12, 9, '#9a8466', '#7d6a50');
    P('M-34-10q0-34 34-34t34 34z', '#8a6c44');
    for (let i = -2; i <= 2; i++) O(i * 12, -24 + Math.abs(i) * 3, 6, 7, '#b08c5a');
    P('M-36-10h72v6h-72z', '#c4a674');
    put(30 - o.act * 18, -14, () => { O(0, 0, 12, 9, '#a89270'); if (o.look > .5) { eye(-4, -2, 2.4, bl(o)); eye(4, -2, 2.4, bl(o)); } else eye(4, -2, 2.6, bl(o)); smile(4, 3, 6); });
  } },
  jerboa: { zone: 4, name: 'Jerboa', size: 70, act: 'boinging across the dunes', fact: 'A tiny jerboa hops like a kangaroo on long back legs and never needs to drink water.', snd: 'boing', draw(o) {
    const j = Math.abs(S(o.t * 6)) * (34 * o.act + 10 * o.walk);
    put(0, -j, () => {
      P(`M-10-16q-34 10-58-12`, null, '#c9a47a', 3); O(-68, -28, 7, 5, '#fff'); O(-64, -27, 4, 4, '#2f2834');
      L(-4, -14, -10, 0, '#d9b48a', 4); L(4, -14, 12, 0, '#d9b48a', 4);
      O(0, -24, 18, 15, '#e6c69c'); O(4, -20, 12, 10, '#fff4e0');
      for (const s of [-1, 1]) O(s * 6, -42, 6, 13, '#d9b48a', s * .2);
      if (o.look > .5) { eye(-6, -26, 3.2, bl(o)); eye(6, -26, 3.2, bl(o)); O(0, -21, 2.5, 2, '#ff8fa0'); }
      else { eye(8, -26, 3.4, bl(o)); O(17, -23, 2.5, 2, '#ff8fa0'); L(14, -21, 26, -24, '#8a705a', 1.2); L(14, -19, 26, -18, '#8a705a', 1.2); }
    });
  } },
  thornydevil: { zone: 4, name: 'Thorny devil', size: 58, act: 'puffing up its spikes', fact: 'Tiny grooves between a thorny devil\'s spikes channel morning dew straight to its mouth.', draw(o) {
    const sp = 1 + o.act * .45;
    legs(o, [-18, -6, 10, 22], 10, 6, '#c86a32', '#9e4c20');
    P('M-34-10q-16 0-24-8l16 14z', '#d87a3c');
    O(0, -14, 28, 12, '#df8240'); O(-4, -16, 18, 8, '#f0a65a');
    for (let i = -3; i <= 3; i++) P(`M${i * 7 - 3}-22l3-${9 * sp} 3 ${9 * sp}z`, i % 2 ? '#a84e22' : '#e6a04a');
    put(28, -16, () => { O(0, 0, 12, 9, '#df8240'); P('M-4-7l-4-8 6 6zM2-7l4-8 2 7z', '#a84e22'); eye(4, -2, 2.4, bl(o)); smile(5, 4, 6); });
  } },
  sandcat: { zone: 4, name: 'Sand cat', size: 78, act: 'tiptoeing on furry paws', fact: 'Sand cats have thick fur growing between their toes so hot desert sand does not burn their paws.', snd: 'cat', draw(o) {
    catLike(o, { col: '#e8cba0', dark: '#c9a674', belly: '#fff7e6', tailL: 38, size: .78, act: 'stretch',
      spots: () => { for (let i = 0; i < 4; i++) L(-22 + i * 13, -52, -20 + i * 13, -34, '#c9a674', 3); } });
  } },

  // ---------- Zone 5: The Bamboo Mist (9 animals)
  giantpanda: { zone: 5, name: 'Giant panda', size: 122, act: 'munching bamboo', fact: 'Giant pandas have an extra wrist bone that works like a thumb for gripping slippery bamboo stalks.', draw(o) {
    bearLike(o, { col: '#fff', dark: '#24222c', belly: '#fff', size: 1.05, act: 'stand',
      mask: (side) => {
        if (side) { O(5, -5, 7, 5, '#24222c', -.3); }
        else { O(-10, -2, 7, 8, '#24222c', -.2); O(10, -2, 7, 8, '#24222c', .2); }
        if (o.act > .3) { L(12, 12, 30, -20, '#4fae5a', 5); O(28, -16, 9, 4, '#6fd86a', .4); }
      } });
    // black shoulder band
    if (o.act <= .4) B(10, -96, 26, 54, 10, '#24222c');
  } },
  redpanda: { zone: 5, name: 'Red panda', size: 96, perch: true, act: 'hugging its fluffy tail', fact: 'Red pandas wrap their long bushy tails around their faces like blankets when the mountain air turns chilly.', snd: 'squeak', draw(o) {
    branch(o, 76);
    put(0, -84, () => {
      put(-34, -8, () => { O(-20, 8, 28, 11, '#c84a22', .2); for (let i = 0; i < 4; i++) L(-6 - i * 10, 0, -10 - i * 10, 16, '#f4c08a', 4); }, { r: o.act * .7 });
      O(0, -12, 34, 18, '#c84a22'); O(0, -4, 24, 10, '#2a222c');
      L(-16, -2, -18, 16, '#2a222c', 9); L(16, -2, 18, 16, '#2a222c', 9);
      put(34, -22, () => mug(o, { w: 18, h: 16, col: '#d85a2a', muz: '#fff8ee', mw: 11, mh: 7, my: 7, ear: 'point', es: 9, ec: '#fff8ee', ew: 8, er: 3, over: () => { O(-10, 4, 6, 4, '#fff8ee'); O(10, 4, 6, 4, '#fff8ee'); } }));
    });
  } },
  crane: { zone: 5, name: 'Red-crowned crane', size: 162, act: 'doing a snowy dance', fact: 'Red-crowned cranes leap and bow in snowy dances together, and can live for decades.', snd: 'bird', draw(o) {
    const hop = Math.abs(S(o.t * 6)) * 28 * o.act;
    put(0, -hop, () => {
      L(-6, 0, -6, -64, '#2a2834', 4); L(6, 0, 6, -64, '#2a2834', 4);
      P('M-42-72q10-22 38-20 26 2 28 18-10 22-36 20z', '#fff');
      P('M-44-70q16 14 34 8l-10 12-26-8z', '#2a2834');
      if (o.act > .2) for (const s of [-1, 1]) put(0, -82, () => O(s * 34, -12, 32, 14, '#fff', s * -.4), { r: S(o.t * 14) * .3 * s });
      c.strokeStyle = '#2a2834'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(16, -80); c.quadraticCurveTo(32, -110, 22, -138); c.stroke();
      put(22, -142, () => { O(0, 0, 12, 10, '#fff'); O(0, -7, 7, 4, '#e03842'); P('M10-2l24 3-24 4z', '#d8b85a'); eye(4, -2, 2.6, bl(o)); });
    });
  } },
  macaque: { zone: 5, name: 'Snow monkey', size: 96, act: 'soaking in warm steam', fact: 'Japanese macaques warm up in natural hot springs during winter while snow falls on their heads.', snd: 'giggle', draw(o) {
    if (o.act > .3) for (let i = 0; i < 4; i++) { const u = (o.t * .8 + i / 4) % 1; c.globalAlpha = (1 - u) * .7; O(-22 + i * 14, -70 - u * 34, 8, 10, '#fff'); }
    c.globalAlpha = 1;
    O(0, -34, 30, 32, '#c8b8a8'); O(0, -28, 18, 22, '#e8dcd0');
    O(-22, -8, 12, 7, '#a89888'); O(22, -8, 12, 7, '#a89888');
    put(0, -72, () => { O(0, 0, 22, 20, '#d8c8b8'); O(0, 2, 15, 13, '#f06878'); eye(-6, 0, 2.8, bl(o) || o.act > .4); eye(6, 0, 2.8, bl(o) || o.act > .4); smile(0, 8, 8); });
  } },
  mandarinduck: { zone: 5, name: 'Mandarin duck', size: 78, water: true, act: 'bobbing for ripples', fact: 'Mandarin ducks often nest high up in tree hollows, and newly hatched ducklings bounce safely to the ground.', snd: 'duck', draw(o) {
    put(0, S(o.t * 4) * 3 * (1 + o.act * 2), () => {
      O(-4, -20, 34, 18, '#e89638'); P('M-18-32q20-26 32 0z', '#ff9f3a'); O(-22, -26, 16, 12, '#3a4a8a');
      put(24, -36, () => { O(0, 0, 14, 13, '#3a8a64'); O(-4, -3, 12, 6, '#fff'); P('M-16 0q10 12 20 8l-6-12z', '#e87a28'); P('M12-2l12 3-12 4z', '#e84848'); eye(4, -2, 2.6, bl(o)); });
    });
    wet(o, 44);
  } },
  sika: { zone: 5, name: 'Sika deer', size: 128, act: 'pricking its ears', fact: 'Unlike most deer, sika deer keep their white spots even when they are all grown up.', draw(o) {
    deer(o, { col: '#c4864a', dark: '#9e6834', belly: '#fff6e4', spots: '#fff8ee', antlers: '#8a6c4e', neckH: 40 });
  } },
  tanuki: { zone: 5, name: 'Tanuki', size: 84, act: 'fluffing its round belly', fact: 'The tanuki is a raccoon dog from East Asia. It is the only member of the dog family that hibernates.', snd: 'dog', draw(o) {
    const puff = 1 + o.act * .22;
    put(0, 0, () => quad(o, { L: 36, T: 22, D: 36 * puff, w: 9, col: '#9e8468', dark: '#4a3c34', belly: '#d8c4a4', tl: 26, tw: 10, tuft: '#3a2e28', hx: 38, hy: -48,
      head: (front) => mug(o, { w: 18, h: 16, col: '#b89e80', muz: '#e8d8c0', ear: 'round', es: 7, ec: '#4a3c34', ew: 8, er: 3, over: () => { O(-8, -1, 7, 5, '#3a2e28'); O(8, -1, 7, 5, '#3a2e28'); } }) }));
  } },
  cloudedleopard: { zone: 5, name: 'Clouded leopard', size: 126, perch: true, act: 'dangling from a branch', fact: 'Clouded leopards have flexible ankles that let them climb straight down tree trunks headfirst.', snd: 'cat', draw(o) {
    branch(o, 76, 1.5);
    put(0, -82, () => {
      c.strokeStyle = '#d4aa62'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(-42, 0); c.quadraticCurveTo(-56, 36, -48 + S(o.t * 4) * 18 * o.act, 68); c.stroke();
      O(0, -10, 48, 18, '#deb66e');
      for (const [x, y] of [[-26, -12], [-8, -16], [10, -10], [24, -14]]) { O(x, y, 10, 7, '#6b5034'); O(x - 2, y, 7, 5, '#b88c48'); }
      L(-20, 0, -24, 24, '#deb66e', 10); L(20, 0, 24, 24, '#deb66e', 10);
      put(46, -20, () => mug(o, { w: 19, h: 17, col: '#e6c078', muz: '#fff3dc', es: 7, ec: '#6b5034', ew: 8, er: 3.4, nose: '#d8707a' }));
    }, { r: o.act * .22 });
  } },
  tapir: { zone: 5, name: 'Malayan tapir', size: 108, act: 'wiggling its snoot', fact: 'A baby tapir is dark brown with white spots and stripes, like a walking watermelon, to hide in leaves.', draw(o) {
    quad(o, { L: 48, T: 32, D: 50, w: 13, col: '#2a2834', dark: '#1e1c28', tl: 8, hx: 50, hy: -62,
      pat: () => B(-30, -90, 56, 62, 16, '#f4f2ec'),
      head: (front) => {
        if (front) mug(o, { w: 18, h: 18, col: '#2a2834', ear: 'round', es: 7, ec: '#2a2834', ei: '#fff', ew: 10, er: 3, nose: '#1e1c28', over: () => O(0, 10 + S(o.t * 9) * 4 * o.act, 7, 11, '#3a3846') });
        else { O(-8, -12, 6, 7, '#2a2834'); O(-8, -14, 4, 3, '#fff'); O(0, 0, 18, 16, '#2a2834'); put(18, 2, () => P('M0-6q18-4 22 10-8 8-22 2z', '#3a3846'), { r: S(o.t * 9) * .35 * o.act }); eye(5, -4, 3, bl(o)); }
      } });
  } },

  // ---------- Zone 6: The Gumtree Bush (9 animals)
  kangaroo: { zone: 6, name: 'Red kangaroo', size: 138, act: 'boinging with a joey', fact: 'Red kangaroos cannot walk backwards. Their stretchy tendons act like springs so hopping saves energy.', snd: 'boing', draw(o) {
    const j = Math.abs(S(o.t * 5)) * (36 * o.act + 14 * o.walk);
    put(0, -j, () => {
      P('M-18-24q-40 16-66 18 28 12 66 2z', '#c46234');
      B(-16, -6, 36, 9, 4, '#a84e26'); O(-10, -28, 18, 20, '#c46234');
      O(0, -50, 24, 34, '#d8703c'); O(8, -46, 14, 24, '#f4d2b4');
      if (o.act > .2) { O(10, -48, 8, 8, '#e89060'); eye(13, -49, 1.8, bl(o)); }
      put(16, -92, () => { for (const s of [-1, 1]) O(s * 6 - 2, -20, 5, 16, '#c46234', s * .2); O(0, 0, 15, 13, '#d8703c'); P('M8-4l16 4-1 7-16 2z', '#e89060'); O(23, 2, 2.5, 2, '#3a2a24'); eye(4, -3, 3, bl(o)); });
    });
  } },
  koala: { zone: 6, name: 'Koala', size: 120, perch: true, act: 'having a cosy snooze', fact: 'Koalas have fingerprints almost identical to human ones, and sleep up to twenty hours a day in gum trees.', draw(o) {
    branch(o, 76);
    put(0, -86, () => {
      O(-4, -14, 22, 26, '#8f96a2'); O(4, -12, 13, 18, '#e4e8ee');
      L(10, -22, 26, -6, '#7a808c', 10); L(8, 2, 24, 12, '#7a808c', 10);
      put(4, -46, () => mug(o, { w: 19, h: 17, col: '#9aa2ae', ear: 'round', es: 12, ec: '#8f96a2', ei: '#fff', ex: 18, ey: -6, ew: 8, er: 3, nose: '#2a2834', nw: 6, over: () => { if (o.act > .3) { L(-12, -2, -4, -2, '#2a2834', 3); L(4, -2, 12, -2, '#2a2834', 3); } } }));
    });
  } },
  platypus: { zone: 6, name: 'Platypus', size: 70, water: true, act: 'paddling with closed eyes', fact: 'A platypus closes its eyes and ears underwater and hunts by sensing tiny electrical signals from its prey.', snd: 'splash', draw(o) {
    put(0, S(o.t * 3) * 2, () => {
      O(-46, -12, 22, 9, '#5a4438'); O(-4, -14, 36, 15, '#6e503e'); O(0, -10, 24, 8, '#8a6850');
      put(30, -16, () => { O(0, 0, 14, 12, '#6e503e'); P('M10-4q18-4 24 4-4 8-24 6z', '#54586a'); eye(4, -3, 2.6, bl(o) || o.act > .3); });
    });
    wet(o, 62);
  } },
  wombat: { zone: 6, name: 'Wombat', size: 80, act: 'digging a cosy burrow', fact: 'Wombats are the only animals in the world that make cube-shaped poo, which keeps it from rolling away.', snd: 'dig', draw(o) {
    quad(o, { L: 38, T: 18, D: 38, w: 12, col: '#8e7a68', dark: '#705e4e', tl: 4, hx: 38, hy: -36,
      head: (front) => mug(o, { w: 19, h: 17, col: '#9c8874', ear: 'round', es: 6, ec: '#705e4e', ew: 8, er: 2.8, nose: '#3a2e28', nw: 6 }) });
    if (o.act > .2) for (let i = 0; i < 4; i++) O(42 + i * 7, -4 - Math.abs(S(o.t * 10 + i)) * 14, 4, 3, '#b89468');
  } },
  echidna: { zone: 6, name: 'Echidna', size: 68, act: 'curling into spines', fact: 'Along with the platypus, the spiny echidna is one of the only mammals on Earth that lays eggs.', draw(o) {
    legs(o, [-14, -4, 10, 20], 10, 7, '#6b5244', '#523e34');
    O(0, -20, 30, 18, '#6b5244');
    for (let i = 0; i < 18; i++) { const a = -3.1 + i * .16; L(Math.cos(a) * 18, -20 + S(a) * 12, Math.cos(a) * (34 + o.act * 8), -20 + S(a) * (26 + o.act * 8), i % 2 ? '#f0dec0' : '#4a3830', 3.5); }
    put(28, -14, () => { O(0, 0, 12, 10, '#7a5e4e'); P('M8-2l20 4-20 4z', '#4a3830'); eye(4, -2, 2.4, bl(o)); });
  } },
  kookaburra: { zone: 6, name: 'Kookaburra', size: 124, perch: true, act: 'having a good laugh', fact: 'The laughing kookaburra is a giant kingfisher whose dawn chorus sounds just like a crowd laughing.', snd: 'giggle', draw(o) {
    branch(o, 74);
    put(0, -82, () => birdBody(o, { col: '#f4eee4', wing: '#6a5040', belly: '#fffaf2', beak: '#4a3e38', legH: 14, sz: 22, beakL: 26, act: 'sing' }));
  } },
  emu: { zone: 6, name: 'Emu', size: 160, act: 'fluffing its shaggy coat', fact: 'After a mother emu lays dark green eggs, the father sits on them for eight weeks without eating.', draw(o) {
    for (const x of [-6, 8]) { L(x, -64, x + 2, 0, '#6a5e56', 5); L(x - 4, 0, x + 10, 0, '#6a5e56', 4); }
    O(0, -82, 36, 26, '#7a685c');
    for (let i = -3; i <= 3; i++) L(i * 9, -76, i * 10 - 6, -54 + S(o.t * 8 + i) * 5 * o.act, '#5c4e44', 4);
    P('M18-92q10-30 6-56l9 0q6 28-3 58z', '#6a5e56');
    put(26, -150, () => { O(0, 0, 12, 11, '#5c4e44'); O(0, 2, 8, 6, '#7aa4c8'); P('M10-2l14 4-14 4z', '#3a3438'); eye(4, -2, 3.2, bl(o)); });
  } },
  quokka: { zone: 6, name: 'Quokka', size: 78, act: 'beaming a big smile', fact: 'Quokkas are small Australian marsupials related to kangaroos, famous for their cheerful-looking grins.', snd: 'squeak', draw(o) {
    const j = Math.abs(S(o.t * 6)) * 12 * o.act;
    put(0, -j, () => {
      P('M-14-12q-24 6-34-2', null, '#8a7058', 5);
      O(-8, -4, 10, 5, '#7a604a'); O(8, -4, 10, 5, '#7a604a');
      O(0, -24, 22, 22, '#9e8268'); O(0, -20, 14, 15, '#c8b094');
      put(0, -50, () => mug(o, { w: 18, h: 16, col: '#aa8e74', muz: '#d8c2a6', ear: 'round', es: 7, ec: '#8a7058', ew: 7, er: 3.2, over: () => smile(0, 7, 14 + o.act * 5) }));
    });
  } },
  sugarglider: { zone: 6, name: 'Sugar glider', size: 122, perch: true, act: 'spreading its glider cape', fact: 'A sugar glider stretches stretchy skin between its wrists and ankles to glide up to fifty metres between trees.', snd: 'squeak', draw(o) {
    branch(o, 88);
    put(0, -96 - o.act * 18, () => {
      if (o.act > .2) P('M-34-12h68l-8 34h-52z', '#c4cad4');
      P('M-6 14q-24 16-22 40', null, '#949ca8', 8);
      O(0, 0, 16, 20, '#b8c0cc'); O(0, 2, 10, 14, '#fff8f0'); L(0, -18, 0, 16, '#3a3e4c', 3.5);
      put(0, -24, () => mug(o, { w: 15, h: 13, col: '#c4cad6', ear: 'round', es: 7, ec: '#949ca8', ew: 7, er: 4, nw: 2.5, over: () => L(0, -13, 0, 0, '#3a3e4c', 3) }));
    });
  } },

  // ---------- Zone 7: The Cloud Canopy (9 animals)
  sloth: { zone: 7, name: 'Three-toed sloth', size: 132, perch: true, act: 'giving a very slow wave', fact: 'Sloths move so slowly that tiny green algae grow in their fur, helping them blend into the treetops.', draw(o) {
    branch(o, 118);
    put(0, -110, () => {
      L(-24, 0, -20, 26, '#8a7866', 11); L(20, 0, 16, 26, '#8a7866', 11);
      O(0, 32, 30, 19, '#9a8874'); O(-6, 36, 14, 7, '#6f9a5a'); // green algae tint
      if (o.act > .2) put(24, 24, () => L(0, 0, 18, 16, '#8a7866', 9), { r: S(o.t * 2) * .4 });
      put(30, 26, () => mug(o, { w: 17, h: 15, col: '#f0e2cc', ear: null, ew: 7, er: 2.8, over: () => { O(-8, -1, 6, 4, '#5a4a3c', .3); O(8, -1, 6, 4, '#5a4a3c', -.3); } }));
    });
  } },
  toucan: { zone: 7, name: 'Toco toucan', size: 126, perch: true, act: 'showing off its bright beak', fact: 'A toucan\'s giant beak is hollow like a honeycomb, so it is very light and helps cool the bird down.', snd: 'bird', draw(o) {
    branch(o, 80);
    put(0, -88, () => {
      O(0, -16, 22, 28, '#24222e'); O(8, -22, 13, 18, '#fff8ee');
      put(8, -42, () => {
        O(0, 0, 15, 14, '#24222e'); O(4, 0, 10, 10, '#fff8ee');
        P('M10-8q34-4 44 10q-16 12-44 8z', '#ff9a22'); P('M46-2q6 2 8 6-6 2-8 1z', '#24222e');
        O(4, -2, 5, 5, '#4aa8f0'); eye(4, -2, 2.8, bl(o));
      }, { r: S(o.t * 5) * .22 * o.act });
    });
  } },
  jaguar: { zone: 7, name: 'Jaguar', size: 110, act: 'padding quietly', fact: 'Unlike most big cats, jaguars love swimming and often dive into rainforest rivers.', snd: 'cat', draw(o) {
    catLike(o, { col: '#e8a842', dark: '#c48426', belly: '#fff0d0', tailL: 46, size: 1.05, act: 'yawn',
      spots: () => { for (const [x, y] of [[-28, -56], [-12, -62], [4, -52], [18, -60], [-20, -44], [10, -44]]) { O(x, y, 5.5, 4.5, '#3a2418'); O(x, y, 2.4, 2, '#d49030'); } } });
  } },
  capybara: { zone: 7, name: 'Capybara', size: 88, water: true, act: 'chilling with a friend', fact: 'Capybaras are the largest rodents on Earth, and have webbed feet for swimming away from danger.', snd: 'squeak', draw(o) {
    quad(o, { L: 44, T: 22, D: 42, w: 12, col: '#9a6e4a', dark: '#7a5436', tl: 2, hx: 46, hy: -48,
      head: (front) => front ? mug(o, { w: 18, h: 19, col: '#a87c54', ear: 'round', es: 5, ew: 10, er: 2.8, nose: '#4a3224', nw: 5 })
        : (O(-8, -14, 5, 5, '#7a5436'), B(-16, -15, 42, 28, 9, '#a87c54'), eye(4, -6, 2.8, bl(o)), L(14, 6, 24, 5, '#4a3224', 2)) });
    if (o.act > .2) put(4, -74, () => { O(0, 0, 9, 7, '#ffd23a'); O(7, -5, 5, 5, '#ffd23a'); P('M11-6l6 2-6 2z', '#e86a2a'); eye(8, -6, 1.4); });
    wet(o, 56);
  } },
  anteater: { zone: 7, name: 'Giant anteater', size: 108, act: 'flicking its sticky tongue', fact: 'A giant anteater has no teeth at all, and flicks its sticky tongue up to one hundred and fifty times a minute.', draw(o) {
    P('M-34-36q-42-16-66 10 26 24 68 12z', '#4a4240');
    quad(o, { L: 44, T: 28, D: 40, w: 13, col: '#6a5e5a', dark: '#4a4240', foot: '#fff8ee', tl: 1, hx: 46, hy: -52,
      pat: () => P('M-10-44l46-24v12l-46 24z', '#242024', '#fff', 3),
      head: () => { P('M-14-8l58 14-2 8-56-4z', '#6a5e5a'); O(-8, -10, 5, 5, '#4a4240'); eye(6, -2, 2.4, bl(o)); if (o.act > .2) L(44, 10, 68 + S(o.t * 22) * 10, 22, '#ff8fa8', 3); } });
  } },
  macaw: { zone: 7, name: 'Scarlet macaw', size: 145, perch: true, act: 'flashing rainbow feathers', fact: 'Scarlet macaws sometimes nibble river clay, which helps calm their tummies after eating bitter seeds.', snd: 'bird', draw(o) {
    branch(o, 94);
    put(0, -100, () => {
      P('M-10 8l-24 58 12 0 22-50z', '#2f6ee0'); O(0, -10, 20, 28, '#e83838');
      put(-6, -16, () => { O(-4, 14, 11, 24, '#ffd23a', .3); O(-6, 24, 9, 14, '#2f6ee0', .3); }, { r: o.act * .9 + S(o.t * 14) * .2 * o.act });
      put(8, -40, () => { O(0, 0, 16, 15, '#e83838'); O(5, -1, 9, 8, '#fff'); P('M12-6q14 2 10 18-10-4-12-10z', '#fff6dc'); eye(6, -1, 3, bl(o)); });
    });
  } },
  poisonfrog: { zone: 7, name: 'Blue dart frog', size: 60, act: 'hopping on a leaf', fact: 'A blue dart frog\'s bright colour is a warning sign telling hungry predators to stay well away.', snd: 'frog', draw(o) {
    O(0, -2, 42, 10, '#3f9a4a');
    const j = Math.abs(S(o.t * 7)) * 24 * o.act;
    put(0, -6 - j, () => {
      P('M-22 0q-4-26 22-26t22 26z', '#2878ff');
      for (const [x, y] of [[-10, -14], [4, -18], [12, -10], [-2, -8]]) O(x, y, 3.2, 3, '#1a2040');
      O(-10, -24, 6, 6, '#2878ff'); O(10, -24, 6, 6, '#2878ff'); eye(-10, -24, 3, bl(o)); eye(10, -24, 3, bl(o)); smile(0, -10, 12);
    });
  } },
  morpho: { zone: 7, name: 'Blue morpho', size: 108, fly: true, act: 'flashing electric blue', fact: 'A blue morpho butterfly\'s wings have no blue paint at all—microscopic scales bounce blue light to your eyes.', draw(o) {
    const f = o.act > .1 ? .85 + S(o.t * 3) * .15 : Math.abs(S(o.t * 5)) * .7 + .2;
    put(0, -78 + S(o.t * 2) * 8, () => {
      for (const s of [-1, 1]) put(0, 0, () => {
        P('M0 0q16-42 52-32 4 24-20 34zM0 0q30 2 38 22-8 16-24 14-14-10-14-36z', '#1d2438');
        P('M4-2q14-34 42-26 2 18-16 26zM4 2q24 2 28 16-6 12-18 10-10-8-10-26z', '#28b8ff');
      }, { sx: s * f, sy: 1 });
      O(0, 4, 4, 16, '#242034'); L(-1, -14, -8, -26, '#242034', 1.6); L(1, -14, 8, -26, '#242034', 1.6);
    });
  } },
  armadillo: { zone: 7, name: 'Three-banded armadillo', size: 70, act: 'tucking into an armour ball', fact: 'The three-banded armadillo is the only kind of armadillo that can tuck completely into a round armoured ball.', draw(o) {
    if (o.act > .5) { O(0, -24, 24, 24, '#9a8474'); for (let i = -1; i <= 1; i++) L(-22, -24 + i * 8, 22, -24 + i * 8, '#6e5a4c', 3); }
    else {
      legs(o, [-16, -6, 8, 18], 10, 7, '#8a7262', '#6e5a4c');
      P('M-34-10q0-28 32-28t32 28z', '#9a8474');
      for (const x of [-8, 0, 8]) L(x, -37, x, -10, '#6e5a4c', 3.5);
      put(30, -14, () => { O(-4, -10, 5, 9, '#8a7262', -.2); P('M-10-6l22 6-2 7-20 1z', '#b09886'); eye(2, -2, 2.4, bl(o)); });
    }
  } },

  // ---------- Zone 8: The Coral Lagoon (9 animals)
  seaturtle: { zone: 8, name: 'Green sea turtle', size: 84, water: true, act: 'gliding through the lagoon', fact: 'Green sea turtles can hold their breath for hours while sleeping underwater, and return to the beach where they hatched.', snd: 'bubbles', draw(o) {
    const fl = S(o.t * 4) * .4 * (1 + o.act);
    put(0, -16 - o.act * 8, () => {
      put(12, -2, () => P('M0 0q20 10 26 24-16-2-28-14z', '#5a9464'), { r: fl });
      put(-24, 2, () => P('M0 0q-18 6-22 14 14 0 24-8z', '#4a7f54'), { r: -fl * .5 });
      O(0, -10, 36, 20, '#4a7a50'); for (let i = -1; i <= 1; i++) O(i * 14, -12, 8, 9, '#6ea468');
      put(36, -12, () => { O(0, 0, 14, 11, '#6ea468'); eye(4, -2, 2.8, bl(o)); smile(5, 4, 7); });
    });
    wet(o, 54);
  } },
  dolphin: { zone: 8, name: 'Bottlenose dolphin', size: 112, water: true, act: 'leaping over a wave', fact: 'Every bottlenose dolphin invents its own special whistle, almost like a name that its friends recognise.', snd: 'dolphin', draw(o) {
    const j = Math.abs(S(o.t * 4)) * 46 * o.act;
    put(0, -18 - j, () => {
      P('M-46 6l-18-14 6 14-8 12z', '#6898c8');
      P('M-4-16q8-22 18-14-4 12-4 16z', '#5886b8');
      O(0, 0, 44, 18, '#78a8d8'); O(4, 8, 32, 9, '#d8ecfc');
      P('M38-4q18 2 20 8-8 4-20 3z', '#78a8d8');
      eye(30, -3, 3, bl(o)); smile(38, 4, 10);
    }, { r: o.act > .2 ? -Math.cos(o.t * 4) * .45 : 0 });
    wet(o, 58);
  } },
  manatee: { zone: 8, name: 'Manatee', size: 96, water: true, act: 'munching sea grass', fact: 'Gentle manatees munch sea grass all day, and their closest living land relatives are elephants.', snd: 'bubbles', draw(o) {
    put(0, S(o.t * 2) * 3, () => {
      O(-52, -12, 18, 13, '#7a8a9a'); O(-4, -16, 44, 22, '#8a9aaa'); O(14, -4, 14, 8, '#7a8a9a', .5);
      put(40, -14, () => { O(0, 0, 18, 16, '#96a6b6'); O(10, 5, 11, 9, '#a8b6c4'); eye(4, -4, 2.6, bl(o)); smile(10, 7, 8); if (o.act > .2) L(18, 8, 30, 16 + S(o.t * 8) * 4, '#4fae5a', 4); });
    });
    wet(o, 66);
  } },
  mantaray: { zone: 8, name: 'Manta ray', size: 98, water: true, act: 'soaring like a sea kite', fact: 'Giant manta rays have the biggest brains of any fish, and sometimes leap completely out of the ocean.', snd: 'splash', draw(o) {
    const fl = S(o.t * 4) * 10 * (1 + o.act);
    put(0, -14 - o.act * 24, () => {
      L(-24, 0, -68, 4, '#2a3852', 3);
      P(`M-28 0L4 ${-34 + fl}L36 0L4 ${28 - fl}z`, '#344868');
      O(6, 0, 16, 10, '#eef6ff');
      P('M32-8l14-6-6 10zM32 8l14 6-6-10z', '#344868');
      eye(24, -6, 2.4, bl(o)); eye(24, 6, 2.4, bl(o));
    });
    wet(o, 56);
  } },
  booby: { zone: 8, name: 'Blue-footed booby', size: 112, act: 'doing the blue-foot dance', fact: 'Blue-footed boobies lift their bright blue feet in a proud high-stepping dance to impress a partner.', snd: 'bird', draw(o) {
    const step = S(o.t * 7) * 14 * o.act;
    for (const [x, lift] of [[-8, Math.max(0, step)], [8, Math.max(0, -step)]]) {
      L(x, -26, x, -lift, '#20b8ff', 5); P(`M${x - 10} ${-lift}h20l-4-8h-12z`, '#20b8ff');
    }
    O(0, -48, 22, 26, '#fff'); O(-10, -46, 14, 22, '#6a584c', .2);
    put(6, -78, () => { O(0, 0, 14, 13, '#e8e0d8'); P('M10-4l24 4-24 6z', '#7a8a9e'); eye(4, -2, 3.2, bl(o)); });
  } },
  iguana: { zone: 8, name: 'Marine iguana', size: 78, act: 'sneezing out sea salt', fact: 'Marine iguanas dive into the ocean to graze on seaweed, then sneeze out the extra sea salt.', draw(o) {
    P('M-26-14q-32 4-54-6', null, '#3e4650', 7);
    legs(o, [-18, -6, 10, 22], 12, 7, '#3e4650', '#2b323a');
    O(0, -18, 30, 14, '#48525c');
    for (let i = -3; i <= 3; i++) L(i * 8, -28, i * 8, -36, '#8ea4a8', 3);
    put(30, -22, () => {
      O(0, 0, 14, 11, '#58626c'); O(2, -4, 9, 5, '#d8e4e8'); eye(4, -2, 2.6, bl(o));
      if (o.act > .3) for (let i = 0; i < 4; i++) { const u = (o.t * 2 + i / 4) % 1; c.globalAlpha = 1 - u; O(16 + u * 26, -2 + (i - 1.5) * 8 * u, 3, 3, '#fff'); }
      c.globalAlpha = 1;
    });
  } },
  hermitcrab: { zone: 8, name: 'Hermit crab', size: 64, act: 'waving its big claw', fact: 'When a hermit crab grows too big for its borrowed seashell, crabs sometimes line up by size to swap homes.', draw(o) {
    P('M-34-12q0-34 26-34 22 0 26 24-18 14-52 10z', '#f2b880');
    O(-14, -24, 12, 10, '#d88850'); O(-22, -20, 6, 5, '#b86a38');
    for (let i = 0; i < 3; i++) L(4 + i * 7, -10, 10 + i * 9, 0, '#e85a3a', 4);
    put(16, -16, () => { O(0, 0, 11, 9, '#e85a3a'); L(4, -8, 6, -18, '#e85a3a', 2.5); L(10, -8, 12, -18, '#e85a3a', 2.5); eye(6, -19, 2.5, bl(o)); eye(12, -19, 2.5, bl(o)); put(12, 2, () => O(8, -4, 11, 7, '#ff6a42'), { r: -o.act * .7 + S(o.t * 8) * .2 * o.act }); });
  } },
  galapagospenguin: { zone: 8, name: 'Galápagos penguin', size: 96, act: 'waddling to the water', fact: 'The Galápagos penguin is the only wild penguin that lives near the warm Equator, cooled by ocean currents.', snd: 'bird', draw(o) {
    const wad = S(o.t * 7) * .16 * (o.walk + o.act);
    put(0, 0, () => {
      O(-8, -3, 10, 4, '#2a2c38'); O(8, -3, 10, 4, '#2a2c38');
      O(0, -34, 22, 32, '#2a2c38'); O(2, -32, 14, 24, '#fff'); P('M-13-40q13 6 26 0', null, '#2a2c38', 4);
      for (const s of [-1, 1]) put(s * 18, -44, () => O(s * 4, 10, 6, 16, '#2a2c38', s * -.2), { r: s * -o.act * .7 });
      put(0, -68, () => { O(0, 0, 15, 14, '#2a2c38'); P('M-11 2q11-10 22 0', null, '#fff', 3); P('M10-2l14 4-14 4z', '#3a3c48'); eye(4, -2, 2.8, bl(o)); });
    }, { r: wad });
  } },
  mudskipper: { zone: 8, name: 'Mudskipper', size: 62, act: 'hopping on its fins', fact: 'Mudskippers are amphibious fish that carry water in their cheeks so they can hop across muddy shores.', snd: 'frog', draw(o) {
    const j = Math.abs(S(o.t * 7)) * 18 * o.act;
    put(0, -j, () => {
      P('M-34-8l-16-10 4 16z', '#7a8a78'); O(-2, -12, 32, 12, '#8a9a86');
      P('M-16-22q12-22 24-4z', '#5a8a94'); // dorsal fin
      L(14, -6, 20, 0, '#6e7e6c', 6);
      O(22, -24, 6, 6, '#e8f0d8'); O(30, -24, 6, 6, '#e8f0d8'); eye(22, -24, 2.8, bl(o)); eye(30, -24, 2.8, bl(o)); smile(24, -10, 10);
    });
  } },

  // ---------- Zone 9: The Pine Woods (9 animals)
  moose: { zone: 9, name: 'Moose', size: 172, act: 'shaking its wide antlers', fact: 'Moose are the biggest members of the deer family, and they can dive underwater to nibble pond plants.', snd: 'cow', draw(o) {
    quad(o, { L: 56, T: 62, D: 56, w: 13, col: '#5c4234', dark: '#443026', foot: '#2a1e18', tl: 10, hx: 64, hy: -116,
      back: () => O(22, -114, 24, 20, '#5c4234'),
      head: (front) => put(0, 0, () => {
        for (const s of front ? [-1, 1] : [-.5, .5]) put(s * 10, -16, () => { P(`M0 0q${s * 24}-6 ${s * 34}-26q-10-4-18 6-6-8-14 4z`, '#d8c8a8'); });
        if (front) mug(o, { w: 18, h: 24, col: '#684c3c', muz: '#7a5c4a', mw: 16, mh: 12, my: 14, ear: 'leaf', es: 14, ew: 11, er: 3 });
        else { O(-10, -12, 12, 5, '#443026', .4); P('M-14-12q14-8 26 2l26 8q6 14-8 16l-28-2q-18-4-16-24z', '#684c3c'); O(8, 16, 5, 9, '#443026'); eye(4, -5, 3.2, bl(o)); }
      }, { r: S(o.t * 8) * .2 * o.act }) });
  } },
  grizzly: { zone: 9, name: 'Brown bear', size: 138, act: 'waving on two paws', fact: 'Before winter hibernation, a brown bear eats huge amounts of berries and salmon to build up warm fat.', draw(o) {
    bearLike(o, { col: '#7a4e32', dark: '#5c3a24', belly: '#a87a56', size: 1.12, act: 'stand' });
  } },
  beaver: { zone: 9, name: 'Beaver', size: 78, water: true, act: 'slapping its flat tail', fact: 'Beavers have orange front teeth packed with iron that never stop growing, perfect for chewing wood.', snd: 'splash', draw(o) {
    put(-36, -14, () => O(-18, 4, 22, 8, '#3a3438'), { r: S(o.t * 14) * .5 * o.act });
    O(0, -20, 32, 20, '#7a4e30'); O(4, -16, 20, 12, '#946442');
    put(28, -28, () => { O(0, 0, 15, 14, '#845638'); O(-8, -10, 5, 5, '#5c3a24'); B(4, 7, 4, 8, 1, '#ff9a2e'); B(9, 7, 4, 8, 1, '#ff9a2e'); eye(5, -3, 2.8, bl(o)); });
    wet(o, 54);
  } },
  redfox: { zone: 9, name: 'Red fox', size: 92, act: 'pouncing in the leaves', fact: 'Red foxes can hear a mouse rustling under deep snow, and use Earth\'s magnetic field to aim their pounce.', snd: 'dog', draw(o) {
    const j = Math.abs(S(o.t * 6)) * 20 * o.act;
    put(0, -j, () => {
      P('M-28-30q-36-8-46 16 24 12 48-2z', '#e06224'); O(-68, -14, 11, 8, '#fff');
      quad(o, { L: 34, T: 28, D: 30, w: 7, col: '#e86c2c', dark: '#2a2428', foot: '#2a2428', belly: '#fff6e8', tl: 1, hx: 38, hy: -56,
        head: (front) => mug(o, { w: 16, h: 14, col: '#e86c2c', muz: '#fff', mw: 12, mh: 7, my: 7, ear: 'point', es: 11, ec: '#2a2428', ew: 7, er: 3 }) });
    });
  } },
  raccoon: { zone: 9, name: 'Raccoon', size: 84, act: 'washing its paws', fact: 'Raccoons have super-sensitive front paws that feel things even better when they dip them in water.', snd: 'squeak', draw(o) {
    put(-28, -24, () => { O(-18, 4, 24, 9, '#9a9ea8'); for (let i = 0; i < 4; i++) L(-6 - i * 9, -4, -8 - i * 9, 12, '#2a2c38', 4); });
    quad(o, { L: 34, T: 22, D: 34, w: 8, col: '#8e929e', dark: '#5a5e6a', tl: 1, hx: 36, hy: -44,
      head: () => mug(o, { w: 17, h: 15, col: '#a8acb8', muz: '#fff', mw: 10, mh: 6, my: 7, ear: 'point', es: 8, ec: '#5a5e6a', ew: 7, er: 2.8,
        over: () => { O(-7, -1, 7, 5, '#2a2c38'); O(7, -1, 7, 5, '#2a2c38'); } }) });
    if (o.act > .2) { L(24, -22, 34, -14 + S(o.t * 14) * 5, '#4a4e5a', 6); }
  } },
  lynx: { zone: 9, name: 'Canada lynx', size: 100, act: 'showing its snowshoe paws', fact: 'A lynx\'s wide furry paws work like built-in snowshoes so it does not sink into deep winter drifts.', snd: 'cat', draw(o) {
    catLike(o, { col: '#b8a89a', dark: '#8a7a6e', belly: '#f0e8e0', earTuft: true, tailL: 14, size: 1, act: 'pounce' });
  } },
  skunk: { zone: 9, name: 'Striped skunk', size: 74, act: 'fluffing its stripy tail', fact: 'Before spraying, a striped skunk warns predators by stamping its feet and sometimes doing a handstand.', draw(o) {
    put(-26, -24, () => { P('M0 0q-24-30-6-48 22 4 20 44z', '#24222c'); P('M-4-4q-14-24-4-38 8 4 8 34z', '#fff'); }, { r: S(o.t * 8) * .2 * o.act });
    quad(o, { L: 28, T: 16, D: 28, w: 8, col: '#24222c', dark: '#181620', tl: 1, hx: 30, hy: -34,
      pat: () => P('M-26-38q26-10 52 0', null, '#fff', 7),
      head: () => mug(o, { w: 14, h: 12, col: '#24222c', ear: 'round', es: 5, ew: 6, er: 2.6, over: () => L(0, -10, 0, 2, '#fff', 3.5) }) });
  } },
  woodpecker: { zone: 9, name: 'Pileated woodpecker', size: 120, perch: true, act: 'drumming on the trunk', fact: 'A woodpecker\'s tongue wraps right around the inside of its skull like a safety belt while it drums on trees.', snd: 'knock', draw(o) {
    branch(o, 88);
    const tap = o.act > .2 ? S(o.t * 36) * .28 : 0;
    put(-36, -66, () => {
      O(0, 0, 14, 24, '#24222e'); L(-2, -16, 4, 16, '#fff', 4);
      put(0, -28, () => { O(0, 0, 12, 11, '#24222e'); P('M-6-8l-8-14 16 6z', '#e83838'); P('M-10 0l-18 3 18 3z', '#6a6e7a'); eye(-3, -2, 2.6, bl(o)); }, { r: tap });
    });
  } },
  wolf: { zone: 9, name: 'Grey wolf', size: 110, act: 'howling at the twilight', fact: 'Wolves howl to keep their pack together across miles of forest, and every wolf has its own voice.', snd: 'dog', draw(o) {
    quad(o, { L: 46, T: 38, D: 40, w: 10, col: '#8e929c', dark: '#6a6e78', belly: '#e4e6ec', tl: 36, tw: 9, tuft: '#4a4e58', hx: 48, hy: -72,
      head: (front) => put(0, 0, () => {
        if (front) mug(o, { w: 17, h: 16, col: '#9ca0aa', muz: '#eceef4', ear: 'point', es: 10, ec: '#6a6e78', ew: 8, er: 3.2, open: o.act });
        else { P('M-10-12l-2-12 10 8z', '#6a6e78'); O(0, 0, 16, 15, '#9ca0aa'); P('M10-4l18 4-1 8-18 2z', '#eceef4'); O(28, 1, 3, 2.5, '#24222c'); eye(5, -4, 3, bl(o)); }
      }, { r: -o.act * .65 }) });
    if (o.act > .3) notes(o, 64, -98);
  } },

  // ---------- Zone 10: The High Peaks (9 animals)
  snowleopard: { zone: 10, name: 'Snow leopard', size: 112, rare: true, act: 'balancing with its huge tail', fact: 'Snow leopards are called ghosts of the mountains. They use their huge fluffy tails for balance on steep cliffs.', snd: 'cat', draw(o) {
    catLike(o, { col: '#dfe2e8', dark: '#a8aeb8', belly: '#fff', tailL: 72, size: 1.05, act: 'stretch',
      spots: () => { for (const [x, y] of [[-28, -54], [-10, -60], [8, -52], [22, -58], [-18, -44], [12, -42]]) { O(x, y, 5.5, 4.5, '#5a606e'); O(x, y, 2.6, 2, '#c8ccd6'); } } });
  } },
  yak: { zone: 10, name: 'Yak', size: 136, act: 'tossing its shaggy fringe', fact: 'Yaks have extra-large lungs and hearts so they can breathe easily in thin, chilly mountain air.', snd: 'cow', draw(o) {
    quad(o, { L: 54, T: 34, D: 56, w: 14, col: '#3a3238', dark: '#262026', tl: 40, tw: 10, tuft: '#262026', hx: 56, hy: -72,
      back: () => { for (let i = -4; i <= 4; i++) O(i * 11, -34, 8, 14, '#3a3238'); },
      head: (front) => put(0, 0, () => {
        for (const s of front ? [-1, 1] : [-.5, .5]) P(`M${s * 10}-12q${s * 24}-6 ${s * 20}-26`, null, '#e6dcc8', 5);
        mug(o, { w: 20, h: 20, col: '#443a40', muz: '#6a5e64', ear: 'leaf', es: 10, ew: 10, er: 3 });
      }, { r: S(o.t * 8) * .18 * o.act }) });
  } },
  llama: { zone: 10, name: 'Llama', size: 148, act: 'humming to its herd', fact: 'Llamas hum softly to chat with their herd, and tuck their banana-shaped ears back when they are grumpy.', snd: 'sheep', draw(o) {
    quad(o, { L: 42, T: 48, D: 42, w: 10, col: '#f4ebe0', dark: '#d8cab8', tl: 18, hx: 48, hy: -124,
      neck: () => B(26, -122, 22, 60, 10, '#f4ebe0'),
      head: (front) => {
        for (const s of front ? [-1, 1] : [-.3, .3]) put(s * 6, -14, () => P('M0 0q-6-14 4-22 6 8 2 22z', '#e8d8c8'), { r: o.act * -.4 });
        if (front) mug(o, { w: 14, h: 17, col: '#fff8ee', muz: '#e8d8c8', ear: null, ew: 8, er: 3.2 });
        else { O(0, 0, 14, 14, '#fff8ee'); P('M8-3l16 4-1 7-16 2z', '#e8d8c8'); eye(4, -3, 3.2, bl(o)); }
      } });
    if (o.act > .3) notes(o, 64, -142);
  } },
  condor: { zone: 10, name: 'Andean condor', size: 140, perch: true, act: 'stretching its giant wings', fact: 'With wings over three metres wide, an Andean condor can soar for hours on warm rising air without flapping once.', snd: 'whoosh', draw(o) {
    branch(o, 80, 1.3);
    put(0, -88, () => {
      if (o.act > .2) for (const s of [-1, 1]) P(`M0-24L${s * 76}-38L${s * 68}-10L0-8z`, '#24222e');
      O(0, -22, 24, 30, '#24222e'); O(0, -44, 18, 9, '#fff');
      put(4, -58, () => { O(0, 0, 13, 12, '#d8888a'); P('M10-4q12 2 10 12-8-2-10-6z', '#e8dcc0'); eye(4, -2, 2.8, bl(o)); });
    });
  } },
  ibex: { zone: 10, name: 'Alpine ibex', size: 124, act: 'showing its curved horns', fact: 'Alpine ibex have rubbery split hooves that grip tiny ledges on almost vertical mountain cliffs.', draw(o) {
    deer(o, { col: '#a89278', dark: '#84705a', belly: '#e8dcc8', neckH: 34, size: .92,
      horns: (f) => { for (const s of f ? [-1, 1] : [-.3, .3]) P(`M${s * 5}-12q${f ? s * 16 : -26}-26 ${f ? s * 8 : -44}-8`, null, '#5a4a3c', 6); } });
  } },
  marmot: { zone: 10, name: 'Marmot', size: 78, act: 'whistling a mountain alert', fact: 'Marmots let out sharp whistles to warn neighbours about eagles, then snooze underground for over half the year.', snd: 'squeak', draw(o) {
    O(0, -24, 22, 24, '#9a7a5c'); O(0, -20, 14, 17, '#d8be9e');
    O(-14, -4, 9, 5, '#6e5640'); O(14, -4, 9, 5, '#6e5640');
    put(0, -52, () => mug(o, { w: 16, h: 14, col: '#a8886a', muz: '#e8d4b8', ear: 'round', es: 5, ew: 7, er: 2.8, open: o.act }));
    if (o.act > .3) notes(o, 22, -68);
  } },
  pika: { zone: 10, name: 'Pika', size: 60, act: 'carrying a flower bouquet', fact: 'Tiny pikas do not hibernate; all summer long they gather wildflowers into neat haystacks for winter snacks.', snd: 'squeak', draw(o) {
    O(0, -16, 22, 16, '#b8a088'); O(0, -12, 14, 10, '#e8dcd0');
    put(14, -22, () => {
      mug(o, { w: 14, h: 13, col: '#c4ac94', ear: 'round', es: 7, ec: '#9e8872', ew: 6, er: 2.8 });
      if (o.act > .2) { L(6, 6, 24, 2, '#4fae5a', 3); O(24, 0, 5, 5, '#ffd23a'); O(20, 6, 4, 4, '#ff8fc4'); }
    });
  } },
  goldeneagle: { zone: 10, name: 'Golden eagle', size: 132, perch: true, act: 'scanning the valley', fact: 'Golden eagles have eyesight several times sharper than ours and can spot a rabbit from over a kilometre away.', snd: 'bird', draw(o) {
    branch(o, 80);
    put(0, -88, () => birdBody(o, { col: '#6a482c', wing: '#4a321e', belly: '#7a5636', beak: '#ffd23a', legs: '#ffd23a', legH: 14, sz: 24, beakL: 16, beakC: 5,
      crest: () => O(-2, -6, 12, 7, '#d8a642') }));
  } },
  mountaingoat: { zone: 10, name: 'Mountain goat', size: 118, act: 'hopping up a crag', fact: 'Mountain goats are not true goats—they are close cousins of antelopes, dressed in a double coat of snowy wool.', snd: 'sheep', draw(o) {
    const j = Math.abs(S(o.t * 6)) * 16 * o.act;
    put(0, -j, () => deer(o, { col: '#f6f8fc', dark: '#d4dce6', belly: '#fff', neckH: 30, size: .9,
      horns: (f) => { for (const s of f ? [-1, 1] : [-.3, .3]) L(s * 5, -14, s * (f ? 8 : -4), -32, '#2a2c38', 4); } }));
  } },

  // ---------- Zone 11: The Arctic Aurora (9 animals)
  polarbear: { zone: 11, name: 'Polar bear', size: 142, act: 'standing tall on the ice', fact: 'A polar bear\'s fur is actually clear and hollow, and the skin underneath is black to soak up the sun\'s warmth.', draw(o) {
    bearLike(o, { col: '#f4f8fc', dark: '#d4e0ec', belly: '#fff', size: 1.15, act: 'stand' });
  } },
  arcticfox: { zone: 11, name: 'Arctic fox', size: 84, act: 'curling in its snowy tail', fact: 'An Arctic fox changes outfits with the seasons: snowy white in winter, and rocky brown in summer.', snd: 'squeak', draw(o) {
    P('M-24-26q-34-6-42 16 22 10 44-2z', '#fff');
    quad(o, { L: 30, T: 22, D: 28, w: 7, col: '#f4f8ff', dark: '#d8e4f2', tl: 1, hx: 34, hy: -48,
      head: () => mug(o, { w: 15, h: 14, col: '#fff', ear: 'round', es: 6, ec: '#e4eef8', ew: 7, er: 3 }) });
  } },
  walrus: { zone: 11, name: 'Walrus', size: 108, water: true, act: 'showing off its tusks', fact: 'A walrus uses its big tusks like ice picks to haul its heavy body out of freezing water onto sea ice.', snd: 'cow', draw(o) {
    O(-12, -24, 52, 26, '#8e6c64'); O(-48, -14, 18, 12, '#785850');
    put(36, -34, () => {
      O(0, 0, 20, 18, '#9a7870'); O(0, 10, 18, 11, '#b8948a');
      L(-7, 16, -8, 42 + o.act * 6, '#fff8e8', 6); L(7, 16, 8, 42 + o.act * 6, '#fff8e8', 6);
      eye(-8, -4, 2.8, bl(o)); eye(8, -4, 2.8, bl(o));
      for (let i = -2; i <= 2; i++) L(i * 4, 10, i * 7, 16, '#e8dcd0', 1.4);
    }, { r: S(o.t * 4) * .12 * o.act });
    wet(o, 66);
  } },
  narwhal: { zone: 11, name: 'Narwhal', size: 112, rare: true, water: true, act: 'raising its spiral tusk', fact: 'A narwhal\'s unicorn horn is really a giant spiral tooth filled with millions of nerve endings to sense the sea.', snd: 'whale', draw(o) {
    whaleDraw(o, { col: '#6c88a8', belly: '#e4eef6', horn: true, size: 1 });
  } },
  beluga: { zone: 11, name: 'Beluga whale', size: 108, water: true, act: 'singing like a sea canary', fact: 'Beluga whales are called sea canaries because they chirp, whistle, and click—and they can nod their flexible necks.', snd: 'whale', draw(o) {
    whaleDraw(o, { col: '#f2f7fc', belly: '#fff', melon: true, size: .98 });
    if (o.act > .3) notes(o, 44, -46);
  } },
  snowyowl: { zone: 11, name: 'Snowy owl', size: 130, perch: true, act: 'spreading snowy wings', fact: 'Snowy owls have thick feathers right down to their toes, like built-in winter slippers.', snd: 'owl', draw(o) {
    branch(o, 72);
    put(0, -82, () => {
      if (o.act > .2) for (const s of [-1, 1]) O(s * 34, -14, 26, 13, '#f6f8fc', s * -.3);
      O(0, -10, 24, 32, '#fff');
      for (let i = 0; i < 6; i++) L(-10 + (i % 3) * 10, -18 + (i / 3 | 0) * 12, -6 + (i % 3) * 10, -18 + (i / 3 | 0) * 12, '#9aa2b2', 2.4);
      put(0, -44, () => { O(0, 0, 21, 19, '#fff'); for (const s of [-1, 1]) { O(s * 8, -1, 6.5, 6.5, '#ffd23a'); eye(s * 8, -1, 3.2, bl(o)); } P('M-3 3h6l-3 8z', '#2a2c38'); });
    });
  } },
  puffin: { zone: 11, name: 'Atlantic puffin', size: 88, act: 'holding a row of fish', fact: 'Puffins flap their wings up to four hundred times a minute and can hold a whole row of fish in their beaks.', snd: 'bird', draw(o) {
    L(-6, 0, -6, -16, '#ff7a28', 4); L(6, 0, 6, -16, '#ff7a28', 4);
    O(0, -34, 20, 22, '#242634'); O(4, -32, 13, 18, '#fff');
    put(6, -58, () => {
      O(0, 0, 14, 13, '#242634'); O(4, 0, 9, 9, '#f0f2f8');
      P('M10-6q16 0 18 8-8 6-18 4z', '#ff6a28'); L(16, -5, 16, 6, '#ffd23a', 3);
      if (o.act > .2) for (let i = 0; i < 3; i++) L(14 + i * 4, 4, 18 + i * 4, 14, '#a8d8f0', 3);
      eye(4, -2, 2.8, bl(o));
    });
  } },
  muskox: { zone: 11, name: 'Muskox', size: 132, act: 'braving the polar wind', fact: 'When danger approaches, a herd of muskoxen forms a tight circle with their curved horns facing outward to protect calves.', snd: 'cow', draw(o) {
    quad(o, { L: 52, T: 28, D: 56, w: 14, col: '#5a4438', dark: '#3e2e26', tl: 8, hx: 52, hy: -68,
      back: () => { for (let i = -4; i <= 4; i++) O(i * 11, -30, 8, 15, '#5a4438'); O(0, -84, 24, 12, '#d8c4a4'); },
      head: (front) => {
        for (const s of front ? [-1, 1] : [-.5, .5]) P(`M${s * 4}-16q${s * 24} 6 ${s * 18} 20q${s * 10}-4 ${s * 12}-14`, null, '#e8dcc0', 6);
        mug(o, { w: 20, h: 19, col: '#685042', muz: '#8a7262', ear: null, ew: 10, er: 3 });
      } });
  } },
  harpseal: { zone: 11, name: 'Harp seal', size: 78, act: 'wiggling on the snow', fact: 'Baby harp seals are born with fluffy white coats that camouflage them against the Arctic snow.', snd: 'squeak', draw(o) {
    const w = S(o.t * 7) * 6 * o.act;
    put(0, -4, () => {
      P('M-34-10l-18-8 6 14-6 10z', '#e8f0f8');
      O(0, -14, 34, 16, '#fff'); O(10, -4, 12, 6, '#e8f0f8', .4);
      put(30, -22 + w * .3, () => { O(0, 0, 15, 14, '#fff'); eye(-4, -2, 3.8, bl(o)); eye(7, -2, 3.8, bl(o)); O(2, 4, 3.5, 2.5, '#242634'); smile(2, 9, 7); });
    }, { r: w * .015 });
  } },
};
