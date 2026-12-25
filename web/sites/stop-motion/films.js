// Fifteen short films to watch, and to take apart. Each one is posed by a little script, exactly the way a child would do it by hand.
import { fresh, STAND } from './props.js';
import { makeMoreFilms } from './films-more.js';
const copy = (o) => ({ ...o, ...(o.p && { p: [...o.p] }) });
function set(bg, l = 'day') { let i = 1; const s = { bg, l, o: [], shots: [], add(k, x, y, more) { const o = Object.assign(fresh(k, i++, x, y), more); s.o.push(o); return o; }, out(o) { s.o = s.o.filter((q) => q !== o); }, snap(z, n = 1) { for (let j = 0; j < n; j++) s.shots.push({ bg: s.bg, l: s.l, o: s.o.map(copy), ...(z && !j && { z }) }); } }; return s; }
const walk = (h) => { const a = Math.sin(h), b = Math.cos(h); return [Math.sin(h * 2) * .05, -26 - b * 12, 22 - Math.abs(b) * 5, 26 - b * 12, 22 - Math.abs(b) * 5, -8 + a * 17, 62 - Math.max(0, b) * 11, 8 - a * 17, 62 - Math.max(0, -b) * 11]; };

function boing() {
  const s = set('bedroom'), duck = s.add('duck', 520, 300, { f: -1 }), blocks = [0, 1, 2].map((i) => s.add('block', 392, 330 - i * 50, { c: [5, 1, 3][i], t: 'ABC'[i] })), b = s.add('clay', -40, 300, { c: 0, s: .8 });
  s.snap('', 3); let x = -30; [[150, 9], [110, 8], [70, 6]].forEach(([high, n], hop) => { for (let i = 0; i <= n; i++) { const u = i / n; b.x = x + u * 128; b.y = 330 - Math.sin(u * Math.PI) * high; b.w = i === 0 || i === n ? 1.4 : 1 - Math.abs(Math.cos(u * Math.PI)) * .2; b.e = i === 0 || i === n ? 1 : 3; duck.e = hop ? 3 : 5; s.snap(i === n ? 'boing' : ''); } x += 128; });
  b.e = 1; b.w = .8; s.snap('knock'); for (let i = 1; i <= 7; i++) { blocks.forEach((q, j) => { q.x += j * 6; q.a += j * .26; q.y = Math.min(330, q.y + j * (i * 3)); }); b.w = 1 + Math.sin(i) * .15; b.x = 344 - i * 2; b.e = i > 3 ? 3 : 1; duck.e = 3; duck.y = 300 - (i < 5 ? Math.sin(i / 5 * Math.PI) * 26 : 0); s.snap(i === 6 ? 'land' : ''); }
  b.e = 5; s.snap('', 3); b.e = 6; s.snap('', 3); b.e = 7; b.w = 1; s.snap('giggle', 3); duck.e = 2; duck.a = -.14; s.snap('duck', 2); duck.a = .1; s.snap('', 2); duck.a = 0; s.snap('', 5); return s.shots;
}
function hello() {
  const s = set('garden'), f = s.add('flower', 440, 306, { e: 1, s: .5 }), d = s.add('dough', -40, 282); s.snap('', 2);
  for (let i = 0; i < 16; i++) { d.x += 22; d.p = walk(i * .8); s.snap(i % 4 === 1 ? 'felt-step' : ''); }
  d.p = [...STAND]; d.e = 6; s.snap('', 3); d.e = 0; for (let i = 0; i < 8; i++) { d.p = [i % 2 ? .1 : -.1, -34, 18, 40 + (i % 2) * 14, -44, -14, 62, 14, 62]; d.e = 2; s.snap(i % 4 === 0 ? 'whoosh' : ''); }
  d.p = [.35, -30, 24, 44, 14, -14, 62, 14, 62]; d.e = 1; s.snap('', 2); for (let i = 0; i < 7; i++) { f.s += .16; f.y -= 5; f.e = i > 3 ? 3 : 1; d.e = 3; s.snap(i === 0 ? 'magic' : ''); }
  f.e = 2; for (let i = 0; i < 10; i++) { const u = i % 2; d.p = [u ? .2 : -.2, -44, u ? -34 : -8, 44, u ? -8 : -34, -16, u ? 62 : 52, 16, u ? 52 : 62]; d.y = 282 - (i % 2) * 12; d.e = 2; f.a = u ? .16 : -.16; s.snap(i % 2 ? '' : 'boing'); } d.p = [...STAND]; d.y = 282; f.a = 0; s.snap('', 4); return s.shots;
}
function paper() {
  const s = set('green'), go = (k, x, y, more, from, z = 'page') => { const o = s.add(k, from[0], from[1], more), a = o.a; for (let i = 1; i <= 5; i++) { const u = 1 - (1 - i / 5) ** 2; o.x = from[0] + (x - from[0]) * u; o.y = from[1] + (y - from[1]) * u; o.a = a + (1 - u) * 2.4; s.snap(i === 1 ? z : ''); } return o; };
  const ears = [go('tri', 262, 116, { c: 1, s: 1.3 }, [-40, 40]), go('tri', 378, 116, { c: 1, s: 1.3 }, [680, 40])], head = go('circle', 320, 200, { c: 1, s: 3.1 }, [320, 520]); const eyes = [go('circle', 280, 180, { c: 9, s: .7 }, [-40, 200]), go('circle', 360, 180, { c: 9, s: .7 }, [680, 200])], pup = [go('circle', 280, 182, { c: 10, s: .36 }, [280, -40], 'pop'), go('circle', 360, 182, { c: 10, s: .36 }, [360, -40], 'pop')], nose = go('heart', 320, 226, { c: 7, s: .5 }, [320, 440], 'pop'); const wh = [-1, 1].flatMap((q) => [0, 1].map((j) => go('strip', 320 + q * 100, 232 + j * 22, { c: 9, s: .7, w: 1.4, a: q * (j ? .2 : -.1) }, [q < 0 ? -60 : 700, 240], 'snip')));
  s.snap('sparkle', 3); for (const dx of [-7, -10, -10, 0, 7, 10, 10, 0]) { pup.forEach((p, i) => { p.x = (i ? 360 : 280) + dx; }); s.snap(); } for (const o of [eyes[1], pup[1]]) o.w = 2.6; s.snap('tick', 3); for (const o of [eyes[1], pup[1]]) o.w = 1; s.snap(); for (let i = 0; i < 8; i++) { wh.forEach((q, j) => { q.a += (i % 2 ? -.16 : .16) * (j < 2 ? 1 : -1); }); ears.forEach((e, j) => { e.a = i % 2 ? .1 * (j ? 1 : -1) : 0; }); nose.y = 226 - i % 2 * 5; s.snap(i === 1 ? 'cat' : ''); } void head; s.snap('', 4); return s.shots;
}
function moon() {
  const s = set('garden'), r = s.add('rocket', 330, 286, { s: 1.1, e: 1 }), d = s.add('duck', 90, 316); s.snap('', 2);
  for (let i = 0; i < 9; i++) { d.x += 22; d.y = 316 - i % 2 * 8; d.a = i % 2 ? .08 : -.08; s.snap(i % 3 === 0 ? 'duck' : ''); } d.a = 0; for (let i = 0; i < 4; i++) { d.x += 10; d.y -= 18 - i * 4; d.s -= .2; s.snap(i ? '' : 'jump'); } s.out(d); r.e = 0; s.snap('door', 2); for (let i = 0; i < 6; i++) { r.x = 330 + (i % 2 ? 4 : -4); r.e = 3; s.snap(i ? '' : 'rocket'); }
  s.l = 'gold'; const puffs = []; for (let i = 0; i < 9; i++) { r.y -= 6 + i * 7; const p = s.add('cloud', 330 + (i % 2 ? 22 : -22), 320, { s: .4, e: undefined, c: 9 }); puffs.push(p); puffs.forEach((q) => { q.s += .06; q.y += 3; }); s.snap(); }
  s.bg = 'moon'; s.l = 'day'; s.o = []; const m = s.add('moon', 520, 110, { e: 1, s: 1.2 }); r.a = 0; r.x = 250; r.e = 0; s.o.push(r); for (let i = 0; i < 9; i++) { r.y = -60 + i * 40 - i * i * .4; s.snap(i === 0 ? 'whoosh' : ''); } s.snap('land', 2); d.x = 280; d.y = 300; d.s = .3; s.o.push(d); for (let i = 0; i < 6; i++) { d.s += .1; d.x += 16; d.y = 326 - Math.sin((i + 1) / 6 * Math.PI) * 60; s.snap(i ? '' : 'boing'); } m.e = 0; s.snap('sparkle', 2); m.e = 5; s.snap('', 2); d.e = 2; s.snap('duck', 3); m.e = 2; for (let i = 0; i < 10; i++) { m.a = i % 2 ? .12 : -.12; d.y = 326 - Math.sin(i / 10 * Math.PI * 2) ** 2 * 70; r.a = i % 2 ? .05 : -.05; s.snap(i % 5 === 0 ? 'boing' : ''); } m.a = r.a = 0; s.snap('', 4); return s.shots;
}
function cake() {
  const s = set('kitchen'), c = s.add('cake', 330, 300, { s: 1.2 }), t = s.add('teddy', 170, 258), b = s.add('bug', 620, 330, { f: -1, s: .7 }); s.snap('', 2);
  t.e = 6; s.snap('', 3); t.e = 2; for (let i = 0; i < 6; i++) { t.p = [i % 2 ? .1 : -.1, -36, i % 2 ? -30 : 10, 36, i % 2 ? 10 : -30, -14, 62, 14, 62]; s.snap(i ? '' : 'giggle'); } t.p = [...STAND]; t.e = 5; s.snap('', 3); for (let i = 0; i < 7; i++) { b.x -= 32; b.a = i % 2 ? .06 : -.06; s.snap(i % 3 ? '' : 'tick'); } b.a = 0; b.e = 7; s.snap('', 2); s.out(c); b.s = 1.15; b.w = 1.15; b.e = 1; s.snap('eat', 3); b.e = 2; s.snap('', 2);
  t.e = 6; t.p[0] = .2; s.snap('', 3); t.e = 3; t.p = [0, -40, -40, 40, -40, -14, 62, 14, 62]; t.y -= 14; s.snap('boing'); t.y += 14; s.snap('', 4); b.e = 3; s.snap('', 2); for (let i = 0; i < 5; i++) { b.e = 1; b.y = 330 - i % 2 * 5; s.snap(i === 0 ? 'frog' : ''); } t.e = 0; t.p = [...STAND]; s.snap('', 2); const say = s.add('say', 170, 120, { t: 'Any left?' }); s.snap('pop', 6); b.f = 1; s.out(say); for (let i = 0; i < 9; i++) { b.x += 28; b.a = i % 2 ? .1 : -.1; t.e = 6; s.snap(i % 3 ? '' : 'tick'); } t.e = 2; s.snap('giggle', 5); return s.shots;
}
export const FILMS = [
  ['Boing', boing, 10, 'See how it goes flat when it lands and tall when it falls.'],
  ['Doughy Says Hello', hello, 9, 'Walking is just two feet taking turns.'],
  ['The Paper Cat', paper, 12, 'Every bit slides in from the edge, a little at a time.'],
  ['A Duck on the Moon', moon, 9, 'The set changes, and so does the light.'],
  ['Who Ate the Cake?', cake, 8, 'The cake is there. Click. The cake is not there. That is the oldest trick in films.'],
  ...makeMoreFilms({ set, walk, STAND }),
].map(([title, make, fps, tip]) => ({ title, by: 'the dust bunnies', fps, tip, get frames() { return make(); } }));
