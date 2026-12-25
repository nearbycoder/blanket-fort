import { h, $, ready, stage, button, iconButton, modal, save, sound, rnd, pick, clamp, calm, keys, party } from '/shared/fort.js';
import { sfx, ambience } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { ink } from './ink.js';
import { DRAW, WHO, MOODS, beast } from './beasts.js';
import { SEASONS, ICON, heavens, plan, yard, patch, crop } from './scene.js';
import * as jobs from './jobs.js';
await ready;

const has = await save.get('farm', { day: 1, awake: false, done: [], n: 0, eggs: 0, milk: 0, wool: 0, veg: 0, made: [], field: { stage: 0, crop: 'carrot' }, shorn: -9 }), keepIt = () => save.set('farm', has), fx = sparks();
export const JOBS = {
  eggs: ['hens', 'Collect hen eggs'], milk: ['cow', 'Milk Duchess'], pig: ['pig', 'Wash Truffle'], sheep: ['sheep', 'Shear the sheep'],
  chicks: ['chicks', 'Find the chicks'], ducks: ['pond', 'Herd the ducks'], field: ['field', 'Drive the tractor'], feed: ['trough', 'Feed breakfast'],
  apples: ['barn', 'Shake the apples'], honey: ['hens', 'Gather meadow honey'], fence: ['trough', 'Mend the fence'], brush: ['trough', 'Groom Slow Coach'],
  butter: ['house', 'Churn the butter'], jam: ['house', 'Stir berry jam'], bake: ['house', 'Bake barn scones'], weed: ['field', 'Pull cheeky weeds'],
  alpaca: ['sheep', 'Trim Flossie'], donkey: ['pig', 'Wash Barnaby'], geese: ['pond', 'Herd the geese'], bunny: ['chicks', 'Find the bunnies'],
  goatmilk: ['cow', 'Milk the goats'], duckeggs: ['pond', 'Pondside eggs'], scarecrow_dress: ['field', 'Dress scarecrow'], lanterns: ['barn', 'Light lanterns'],
};
const JOB_SETS = [
  ['eggs', 'milk', 'pig', 'sheep', 'chicks', 'ducks', 'field', 'feed'],
  ['duckeggs', 'goatmilk', 'donkey', 'alpaca', 'bunny', 'geese', 'weed', 'apples'],
  ['bake', 'butter', 'jam', 'honey', 'fence', 'brush', 'scarecrow_dress', 'lanterns'],
];
const ENOUGH = 5, FLOCK = ['Barbara', 'Colin', 'Shirley'];
const DAYS = [
  'A bright one', 'A breezy one', 'A puddly one', 'A quiet one', 'A noisy one', 'A drippy one', 'A good one for hats',
  'A crispy one', 'A warm one', 'A woolly one', 'A muddy one', 'A sunny one', 'A chirpy one', 'A giggly one',
  'A golden one', 'A misty one', 'A bouncy one', 'A biscuit one', 'A sleepy one', 'A sparkly one', 'A fine one for wellies',
];
let S, L, back = null, mode = 'yard', t = 0, q = has.awake ? .2 : .03, job = null, herd = [], noise = {}, wake = 0, bits = [], cur = null, chosen = -1, note = 0;
const season = () => SEASONS[Math.floor((has.day - 1) / 2) % 4], wet = () => season().id !== 'winter' && has.day % 3 === 0, mood = (k) => MOODS[(k.length * 3 + k.charCodeAt(1) + has.day * 2) % 5];
const view = h('div', { class: 'full' }), bubble = h('div', { class: 'say', role: 'status', hidden: true }), corner = h('div', { class: 'corner', hidden: true }, iconButton('back', 'Back to the yard', () => leave())), shelf = h('div', { class: 'shelf' }); $('#main').append(view); view.append(bubble, corner, shelf);
const say = (big, small = '') => { bubble.hidden = false; bubble.replaceChildren(h('b', big), small); bubble.classList.remove('new'); void bubble.offsetWidth; bubble.classList.add('new'); note = 7; };
const hum = (n, gap, vol = .35, rate = 1) => { if (t - (noise[n] ?? -9) > gap) { noise[n] = t; sfx(n, { vol, rate }); } };
const mini = (fn, w, hh, k = 1, dx = 0, dy = 0) => { const cv = h('canvas', { width: w * 2, height: hh * 2 }), c = cv.getContext('2d'); c.scale(2, 2); c.translate(w / 2, hh / 2); c.scale(k, k); c.translate(-dx, -dy); fn(ink(c)); return cv; };
const GOODS = { eggs: ['eggs', ICON.eggs], milk: ['pints of milk', ICON.milk], wool: ['bags of wool', (p) => { p.ball(-6, 2, 11, 10, '#fffaf0'); p.ball(7, 3, 10, 9, '#fffaf0'); p.ball(0, -6, 11, 10, '#fffdf6'); }], veg: ['vegetables', (p) => p.at(0, 14, () => crop(p, 'carrot', 2), { sx: 1 })] };

// ---------- things to make, which then turn up in the yard (30!)
const propIcon = (col, fn) => (p) => { p.ball(0, 6, 24, 24, col + '33'); fn(p); };
export const MAKES = [
  ['scarf', 'A scarf for Barbara', { wool: 2 }, 'She says it brings out her eyes.', (p) => p.at(-8, 40, () => DRAW.sheep(p, 1, { scarf: 1, mood: 'happy' }), { sx: .95 })],
  ['cone', 'A cornet for Truffle', { milk: 2, eggs: 3 }, 'He is saving it. No he is not.', (p) => p.at(-4, 34, () => DRAW.pig(p, 1, { cone: 1, mood: 'giggly' }), { sx: .95 })],
  ['hat', 'A sun hat for Duchess', { veg: 6 }, 'Paid for in carrots. The milliner is a rabbit.', (p) => p.at(-6, 44, () => DRAW.cow(p, 1, { hat: 1, mood: 'grand' }), { sx: .68 })],
  ['bunting', 'Bunting for the barn', { wool: 2 }, 'There is no reason. That is the best reason.', (p) => bunting(p, -56, -20, 56, -20, 1)],
  ['cake', 'A cake for the garden table', { eggs: 7, milk: 2 }, 'Everybody may have a slice. Trouble has had three.', (p) => p.at(0, 26, () => cakes(p), { sx: 1.1 })],
  ['scare', 'A jumper for the scarecrow', { wool: 3 }, 'The crows have asked for one too.', (p) => p.at(0, 40, () => scarecrow(p, 1), { sx: .82 })],
  ['basket', 'A bed for Monday', { wool: 3, eggs: 2 }, 'He has already sat on it. That means yes.', (p) => p.at(-4, 22, () => catbed(p, 1), { sx: 1.3 })],
  ['cheese', 'A cheese as big as a wheel', { milk: 7 }, 'It rolled down the hill. It is back now.', (p) => p.at(0, 26, () => cheese(p), { sx: 1.1 })],
  ['soup', 'Soup for the whole lane', { veg: 14 }, 'People came from as far as the gate.', (p) => p.at(0, 28, () => soup(p, 1), { sx: 1.1 })],
  ['rosette', 'First prize at the show', { veg: 20, eggs: 5, wool: 1 }, 'Best Farm, Muddy Section. You were the only entry. Still counts.', (p) => rosette(p, 1)],
  ['jam', 'Strawberry jam', { veg: 6 }, 'Sticky lids and happy toast.', propIcon('#ff8fb8', ICON.jam)],
  ['butter', 'Farmhouse butter', { milk: 4 }, 'Churned until your arms went wobbly.', propIcon('#ffd23a', ICON.butter)],
  ['pie', 'Pumpkin pie', { veg: 8, eggs: 3 }, 'Smells of cinnamon all the way to the pond.', propIcon('#ff9234', (p) => { p.path('M-24 14L0 -18L24 14Z', '#ff9234'); p.box(-24, 10, 48, 8, 4, '#d89a5a'); p.ball(0, -2, 6, 6, '#fff'); })],
  ['mittens', 'Mittens for Colin', { wool: 2 }, 'Knitted in stripes so he never loses them.', propIcon('#5fc4f0', (p) => { p.ball(-10, 4, 11, 14, '#e8485a'); p.ball(10, 4, 11, 14, '#5fc4f0'); })],
  ['cushion', 'Patchwork cushion', { wool: 3 }, 'Button sits on it while pretending to work.', propIcon('#b98aff', (p) => { p.box(-22, -16, 44, 34, 10, '#b98aff'); p.box(-10, -8, 20, 18, 4, '#ffd23a'); })],
  ['bread', 'Crusty barn loaf', { veg: 5, milk: 2 }, 'Crunchy outside, steamy inside.', propIcon('#e8b870', (p) => { p.ball(0, 6, 26, 16, '#d89648'); for (const x of [-10, 0, 10]) p.line([[x - 3, -6], [x + 3, 2]], '#f8dc98', 3); })],
  ['honeyjar', 'Meadow honey jar', { veg: 5 }, 'Queen Buzzy signed the label.', propIcon('#ffd23a', ICON.honey)],
  ['blanket', 'Cosy barn quilt', { wool: 4 }, 'Every square is a different colour.', propIcon('#ff8fb8', (p) => { p.box(-22, -18, 22, 18, 3, '#e8604c'); p.box(0, -18, 22, 18, 3, '#ffd23a'); p.box(-22, 0, 22, 18, 3, '#4fb8f0'); p.box(0, 0, 22, 18, 3, '#7fdc6a'); })],
  ['wellies', 'Spotty wellies', { milk: 3, veg: 4 }, 'Made for the deepest puddles.', propIcon('#7fdc6a', (p) => { p.path('M-16 -20H0V4Q14 6 14 18H-16Z', '#5fae3f'); p.dot(-8, -8, 3.5, 3.5, '#ffd23a'); p.dot(-4, 6, 3.5, 3.5, '#ffd23a'); })],
  ['weathervane', 'Cockerel weathervane', { eggs: 5 }, 'Spins whenever Kevin crows.', propIcon('#ffd23a', (p) => { p.line([[0, 22], [0, -18]], '#5a4438', 4); p.line([[-18, -4], [18, -4]], '#ffd23a', 3); p.ball(0, -14, 10, 8, '#e8483a'); })],
  ['birdhouse', 'Robin birdhouse', { veg: 4, wool: 1 }, 'Pip moved in before the paint dried.', propIcon('#7fc4e8', (p) => { p.box(-14, -8, 28, 26, 4, '#7fc4e8'); p.path('M-20 -6L0 -24L20 -6Z', '#e8604c'); p.dot(0, 4, 6, 6, '#3a3048'); })],
  ['teapot', 'Spotty teapot', { milk: 4, eggs: 2 }, 'Pours four cups at once (nearly).', propIcon('#ff8fc4', (p) => { p.ball(0, 4, 18, 15, '#ff8fc4'); p.dot(-6, 2, 4, 4, '#fff'); p.dot(6, 6, 4, 4, '#fff'); p.ball(0, -12, 5, 4, '#ffd23a'); })],
  ['pancakes', 'Stack of pancakes', { eggs: 5, milk: 3 }, 'Seven high and still wobbling.', propIcon('#f0c860', (p) => { for (let i = 0; i < 4; i++) p.dot(0, 12 - i * 8, 22, 6, '#e8b054'); p.box(-6, -18, 12, 6, 2, '#fff4a8'); })],
  ['bell', 'Brass cowbell', { milk: 5 }, 'Clanks nicely at dinnertime.', propIcon('#ffd23a', (p) => { p.path('M-14 14L-10 -12H10L14 14Z', '#ffd23a'); p.dot(0, 16, 5, 5, '#b87810'); })],
  ['ribbon', 'Pony show ribbon', { wool: 2, veg: 4 }, 'Pippin wears it to breakfast.', propIcon('#5fc4f0', (p) => { p.ball(0, -2, 16, 16, '#5fc4f0'); p.path('M-8 10L-14 26L-2 20L10 26L8 10Z', '#3f9ad0'); })],
  ['lantern', 'Cosy barn lantern', { milk: 3, eggs: 2 }, 'Never flickers in a breeze.', propIcon('#ffe99a', ICON.lanterns)],
  ['swing', 'Tyre swing', { wool: 2, veg: 5 }, 'The hens take turns on Tuesdays.', propIcon('#6a6288', (p) => { p.line([[0, -24], [0, -8]], '#c98a4a', 4); p.dot(0, 6, 16, 16, '#3a3358'); p.dot(0, 6, 7, 7, '#fff8e8'); })],
  ['signpost', 'Farm signpost', { veg: 6 }, 'Points to Pond, Barn, and Biscuits.', propIcon('#c98a4a', (p) => { p.box(-3, -20, 6, 42, 2, '#8a5a36'); p.box(-20, -14, 40, 10, 3, '#ffd23a'); p.box(-16, 0, 36, 10, 3, '#7fdc6a'); })],
  ['picnic', 'Picnic hamper', { eggs: 4, milk: 2, veg: 6 }, 'Full of jam tarts and apple slices.', propIcon('#c98a4a', (p) => { p.box(-20, -6, 40, 24, 6, '#c98a4a'); p.box(-22, -12, 44, 9, 3, '#e0a45c'); p.path('M-12 -12Q0 -26 12 -12', null, '#8a5a36', 4); })],
  ['crown', 'Harvest crown', { veg: 16, wool: 2, eggs: 4 }, 'Woven from wheat and daisies.', propIcon('#ffd23a', (p) => { p.path('M-22 12L-26 -10L-10 0L0 -18L10 0L26 -10L22 12Z', '#ffd23a'); p.dot(0, 2, 4, 4, '#e8483a'); })],
];
function bunting(p, x, y, X, Y, tt) { const n = Math.round(Math.abs(X - x) / 17), at = (i) => [x + (X - x) * i / n, y + (Y - y) * i / n + Math.sin(i / n * 3.14) * 24 + Math.sin(tt * 3 + i) * 1.5]; p.line(Array.from({ length: n + 1 }, (_, i) => at(i)), '#fff', 2.5); for (let i = 0; i < n; i++) { const [a, b] = at(i), [c, d] = at(i + 1); p.c.fillStyle = ['#e8604c', '#ffd23a', '#4fb8f0', '#7fdc6a'][i % 4]; p.c.beginPath(); p.c.moveTo(a + 1, b); p.c.lineTo(c - 1, d); p.c.lineTo((a + c) / 2 + Math.sin(tt * 4 + i) * 2, (b + d) / 2 + 17); p.c.fill(); } }
const cakes = (p) => { p.path('M-28 0L-22 -26M28 0L22 -26', null, '#8a5a36', 5); p.box(-38, -32, 76, 9, 4, '#fff'); p.path('M-38 -26Q-30 -14 -22 -26Q-12 -14 0 -26Q12 -14 22 -26Q30 -14 38 -26Z', '#ff9ec4'); p.box(-19, -54, 38, 22, 5, '#e8b870'); p.box(-19, -46, 38, 5, 1, '#e8304a'); p.path('M-21 -52Q-20 -62 0 -62Q20 -62 21 -52Q14 -46 8 -52Q0 -45 -8 -52Q-14 -46 -21 -52Z', '#fff6ea'); p.ball(0, -65, 5, 5, '#e8304a'); };
const scarecrow = (p, tt) => p.at(0, 0, () => { p.path('M0 0V-50M-32 -52H32', null, '#8a5a36', 6); p.path('M-34 -60H34V-44H18V-18H-18V-44H-34Z', '#4fb8f0'); p.path('M-18 -34H18', null, '#ffd23a', 6); for (const s of [-1, 1]) p.path(`M${s * 34} -58l${s * 9} -4M${s * 34} -52h${s * 10}M${s * 34} -46l${s * 9} 4`, null, '#f0c860', 3); p.ball(0, -74, 16, 16, '#f0d8a0'); p.dot(-6, -76, 2.6, 2.6, '#2a1c3d'); p.dot(6, -76, 2.6, 2.6, '#2a1c3d'); p.path('M0 -73l9 3-9 2z', '#ff8a2e'); p.path('M-7 -66Q0 -61 7 -66', null, '#2a1c3d', 2.4); p.path('M-24 -84H24L12 -90L8 -104H-8L-12 -90Z', '#8a5a36'); }, { rot: Math.sin(tt * 1.6) * .05 });
const catbed = (p, tt) => { p.dot(0, 0, 38, 12, '#c98a4a'); DRAW.cat(p, tt, { curl: 1 }); p.path('M-38 -4Q0 18 38 -4L34 8Q0 22 -34 8Z', '#e0a45c'); };
const cheese = (p) => { p.ball(0, -22, 34, 24, '#ffd23a'); p.dot(0, -26, 31, 19, '#ffe27a'); p.path('M0 -26L31 -30L28 -14Z', '#e8b030'); for (const [x, y, r] of [[-14, -30, 5], [-4, -18, 4], [-20, -20, 3], [6, -36, 4]]) p.dot(x, y, r, r * .8, '#e0a82a'); };
const soup = (p, tt) => { p.path('M-20 2L-12 -12M20 2L12 -12', null, '#4a4458', 6); p.path('M-34 -40H34Q34 -4 0 -4Q-34 -4 -34 -40Z', '#4a4458'); p.dot(0, -40, 34, 9, '#ff9a3a'); for (const [x, y] of [[-14, -41], [4, -38], [18, -42]]) p.dot(x, y, 4, 2.6, '#7fc65a'); for (let i = 0; i < 3; i++) { const u = (tt * .4 + i / 3) % 1; p.ball(-14 + i * 14 + Math.sin(tt * 2 + i) * 5, -50 - u * 34, 5 + u * 6, 5 + u * 6, `rgba(255,255,255,${.7 * (1 - u)})`); } };
const rosette = (p, tt) => p.at(0, -6, () => { p.path('M-10 8L-18 40L-6 32L0 42L6 32L18 40L10 8Z', '#c8303a'); for (let i = 0; i < 12; i++) p.dot(Math.cos(i * .5236) * 19, Math.sin(i * .5236) * 19, 7, 7, '#e8404a'); p.dot(0, 0, 19, 19, '#fff4d4'); p.text('1', 0, 1, 26, '#d8a02a'); }, { rot: Math.sin(tt * 2) * .06 });
function kitchen() {
  const box = h('div', { class: 'makes' }), show = () => box.replaceChildren(...MAKES.map(([id, name, cost, line, pic]) => { const own = has.made.includes(id), ok = Object.entries(cost).every(([k, n]) => has[k] >= n); return h('button', { type: 'button', class: own ? 'have' : '', disabled: own || !ok, onclick: () => { for (const [k, n] of Object.entries(cost)) has[k] -= n; has.made.push(id); keepIt(); pantry(); sfx('level-up'); sound.good(); show(); say(name, line); } }, mini(pic, 110, 84, .9), name, h('small', own ? line : Object.entries(cost).map(([k, n]) => h('span', { class: has[k] >= n ? '' : 'short', 'aria-label': `${n} ${GOODS[k][0]}` }, String(n), mini(GOODS[k][1], 26, 26, .72))))); })); show();
  modal('The farm kitchen', h('p', 'Turn what you have gathered into something lovely.'), box).style.width = 'min(820px, 100vw - 24px)';
}
function choreBoard() {
  const d = modal('Farm chores', h('p', 'All 24 jobs on Muddy Farm. Tap any chore to lend a hand!'), h('div', { class: 'makes' }, Object.entries(JOBS).map(([k, [, label]]) => { const done = has.done.includes(k); return h('button', { type: 'button', class: done ? 'have' : '', onclick: () => { d.close(); start(k); } }, mini(ICON[k], 76, 60, 1.35), label, h('small', done ? 'Done today ✓' : 'Ready to help')); })));
  d.style.width = 'min(820px, 100vw - 24px)';
}
const pantry = () => shelf.replaceChildren(h('div', { class: 'pantry', role: 'img', 'aria-label': `${has.eggs} eggs, ${has.milk} pints of milk, ${has.wool} bags of wool, ${has.veg} vegetables` }, Object.entries(GOODS).map(([k, g]) => h('span', mini(g[1], 30, 30, .82), String(has[k])))), button('Chores', choreBoard, { class: 'btn' }), button('Kitchen', kitchen, { class: 'btn' }));

// ---------- the yard
const todayJobs = () => JOB_SETS[(has.day - 1) % JOB_SETS.length];
const open = () => { if (!has.awake) return []; const l = todayJobs().filter((k) => !has.done.includes(k) && !(k === 'sheep' && has.day - has.shorn < 2)); if (has.field.stage === 3 && !l.includes('field')) l.push('field'); if (has.n >= ENOUGH) l.push('bed'); return l; };
const spotOf = (k) => { const loc = k === 'bed' ? 'barn' : JOBS[k][0], [x, y] = L[loc], up = { barn: 150, house: 120, hens: 118, cow: 126, pig: 96, sheep: 92, chicks: 88, pond: 74, field: 72, trough: 96 }[loc] ?? 96; const bump = todayJobs().filter((j) => JOBS[j][0] === loc).indexOf(k); return [clamp(x + (bump > 0 ? bump * 52 : 0), 40, L.w - 40), y - up * L.k]; };
const EXTRA_ANIMALS = [
  ['goose', 'pond', { dx: -76, dy: 24, z: .58, rx: 38, ry: 12 }],
  ['donkey', 'trough', { dx: -120, dy: 16, z: .68, rx: 24, ry: 4 }],
  ['alpaca', 'sheep', { dx: -126, dy: 34, z: .64, rx: 30 }],
  ['rabbit', 'chicks', { dx: -76, dy: 28, z: .68, rx: 36 }],
  ['turkey', 'hens', { dx: -40, dy: 52, z: .62, rx: 34 }],
  ['llama', 'sheep', { dx: 128, dy: 28, z: .62, rx: 28 }],
  ['pony', 'trough', { dx: 112, dy: 18, z: .7, rx: 22, ry: 4 }],
  ['calf', 'cow', { dx: 64, dy: 34, z: .7, rx: 36 }],
  ['piglet', 'pig', { dx: -64, dy: 28, z: .78, rx: 40 }],
  ['lamb', 'sheep', { dx: 44, dy: 44, z: .64, rx: 36 }],
  ['owl', 'barn', { dx: 82, dy: -102, z: .56, rx: 4, ry: 2 }],
  ['hedgehog', 'field', { dx: 128, dy: -46, z: .66, rx: 28 }],
  ['frog', 'pond', { dx: 86, dy: 32, z: .62, rx: 26, ry: 8 }],
  ['bee', 'house', { dx: -110, dy: -22, z: .66, rx: 34, ry: 16 }],
  ['mouse', 'barn', { dx: -92, dy: 12, z: .66, rx: 26 }],
  ['ferret', 'chicks', { dx: 74, dy: 26, z: .66, rx: 36 }],
  ['robin', 'house', { dx: 84, dy: -26, z: .66, rx: 24 }],
  ['guinea', 'hens', { dx: 108, dy: 46, z: .66, rx: 28 }],
];
function populate() {
  const a = (k, at, o = {}) => { const [x, y] = L[at]; return { k, hx: x + (o.dx ?? 0) * L.k, hy: y + (o.dy ?? 0) * L.k, rx: (o.rx ?? 40) * L.k, ry: (o.ry ?? 14) * L.k, x: x + (o.dx ?? 0) * L.k, y: y + (o.dy ?? 0) * L.k, w: rnd(0, 4), z: o.z ?? .6, t: rnd(0, 9), o: o.o ?? {}, name: o.name, swim: o.swim }; };
  const guests = Array.from({ length: 6 }, (_, i) => EXTRA_ANIMALS[((has.day - 1) * 6 + i) % EXTRA_ANIMALS.length]).map(([k, at, o]) => a(k, at, o));
  herd = [
    a('cow', 'cow', { dy: 22, z: .74, rx: 46 }), a('pig', 'pig', { dy: 16, z: .82, rx: 56 }),
    ...FLOCK.map((name, i) => a('sheep', 'sheep', { name, dx: -88 + i * 88, dy: 26 + i % 2 * 18, z: .64, rx: 34 })),
    a('hen', 'hens', { dx: -84, dy: 40, z: .6 }), a('hen', 'hens', { dx: 74, dy: 34, z: .56, o: { col: '#f4ece0' }, name: 'Doris' }), a('hen', 'hens', { dx: 6, dy: 62, z: .58, o: { col: '#8a5a48' }, name: 'Henrietta' }),
    a('horse', 'trough', { dx: -72, dy: 2, z: .72, rx: 16, ry: 2 }), a('goat', 'trough', { dx: 60, dy: 0, z: .74, rx: 26, ry: 2 }),
    ...[0, 1, 2, 3].map((i) => a('duck', 'pond', { dx: -50 + i * 34, dy: -4 + i % 2 * 16, z: i ? .5 : .62, rx: 46, ry: 16, swim: 1, o: { swim: 1, hat: !i }, name: i ? 'A duckling' : 'the Admiral' })),
    a('dog', 'pig', { dx: 130, dy: 56, z: .62, rx: 90, ry: 22 }),
    ...(has.made.includes('basket') ? [] : [a('cat', 'house', { dx: -96, dy: 34, z: .6, rx: 4, ry: 1 })]),
    ...guests,
  ];
}
function newDay() { has.day++; Object.assign(has, { done: [], n: 0, awake: false }); keepIt(); q = .02; wake = 0; back = null; mode = 'yard'; shelf.hidden = true; populate(); morning(); }
function morning() { const s = season(); ambience(has.awake ? (wet() ? 'rain' : s.id === 'winter' ? 'wind' : null) : 'crickets'); if (has.awake) { say(`Day ${has.day}`, `${s.name}. Tap a bubble to help, or open Chores.`); shelf.hidden = false; } else { say(`Day ${has.day}, very early`, 'Somebody has overslept. Tap the cockerel.'); shelf.hidden = true; } }
function crowing() { wake++; if (wake === 1) { sfx('bird', { rate: .6 }); say('Mmf?', 'He was dreaming about corn. Again.'); } if (wake === 2) { sfx('bird', { rate: .8 }); say('Cock...', 'Nearly. One more.'); } if (wake === 3) { sfx('bird', { rate: .5 }); sfx('bird', { rate: .7, at: .3 }); sfx('bird', { rate: 1, at: .6 }); say('A doodle doo', 'Good morning, everybody.'); has.awake = true; keepIt(); fx.burst(...L.perch, { n: 24, shapes: ['note', 'star'], colours: ['#fff', '#ffd23a'], gravity: -40 }); setTimeout(() => { for (const [i, k] of ['cow', 'sheep', 'duck'].entries()) sfx(k, { vol: .4, at: i * .5 }); }, 900); setTimeout(() => { if (mode === 'yard') { const s = season(); say(`${s.name}. ${DAYS[(has.day - 1) % DAYS.length]}`, 'Tap a bubble to help.'); ambience(wet() ? 'rain' : s.id === 'winter' ? 'wind' : null); shelf.hidden = false; } }, 2600); } }
function start(k) {
  mode = k; cur = null; sfx('swoosh-in'); shelf.hidden = true; corner.hidden = k === 'bed'; const a = { say, fx, hum, S: season(), q, wet: wet(), farm: has, name: FLOCK[has.day % 3], dock: (el) => view.append(el), done: (got, big, small) => finish(k, got, big, small) }; job = jobs[k](a); job.k = k; if (k === 'milk') setTimeout(() => sfx('cow', { vol: .5 }), 400); if (k === 'sheep' || k === 'alpaca') sfx('sheep'); if (k === 'ducks' || k === 'geese') sfx('duck'); if (k === 'field') sfx('go');
}
function leave() { job?.leave?.(); job = null; mode = 'yard'; corner.hidden = true; shelf.hidden = false; back = null; populate(); say('Back in the yard', 'It will all still be there.'); keepIt(); }
function finish(k, got, big, small) {
  if (mode !== k) return; if (k === 'bed') return start2('stars'); if (k === 'stars') { job = null; return newDay(); }
  if (!has.done.includes(k)) has.done.push(k); has.n++; if (k === 'sheep') has.shorn = has.day; for (const [g, n] of Object.entries(got ?? {})) has[g] += n; keepIt(); job?.leave?.(); job = null; mode = 'yard'; corner.hidden = true; shelf.hidden = false; back = null; populate(); pantry(); say(big, small); if (has.n === ENOUGH) setTimeout(() => mode === 'yard' && say('The sun is getting low', 'Put everybody to bed when you like. There is no rush.'), 5000); if (!calm) party(innerWidth / 2, innerHeight * .4, 40);
}
const start2 = (k) => { start(k); corner.hidden = true; };

// ---------- hands
const at = (e) => { const r = view.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
function tapYard(x, y) {
  if (!has.awake) { if (Math.hypot(x - L.perch[0], y - L.perch[1]) < 90) return crowing(); say('Shh', 'Everybody is asleep. Tap the cockerel.'); return; }
  const k = open().map((j) => [j, Math.hypot(spotOf(j)[0] - x, spotOf(j)[1] - y)]).filter((j) => j[1] < 50).sort((a, b) => a[1] - b[1])[0]; if (k) return start(k[0]);
  const b = herd.map((o) => [o, Math.hypot(o.x - x, o.y - 26 * L.k - y)]).sort((m, n) => m[1] - n[1])[0]; if (b[1] < 64) { const w = WHO[b[0].k], m = mood(b[0].k); b[0].hop = .5; b[0].hi = 2; sfx(w.noise, { vol: .6, rate: rnd(.9, 1.15) }); fx.burst(b[0].x, b[0].y - 40, { n: 6, shapes: ['heart'], colours: ['#ff6f8f', '#fff'], gravity: -60, speed: 80, size: 6 }); say(b[0].name ?? w.name, pick(w.lines[m] ?? w.lines.happy)); return; }
  if (Math.hypot(x - L.perch[0], y - L.perch[1]) < 60) { sfx('bird', { rate: .6 }); say('Kevin the cockerel', 'Was that late? It felt late.'); wake = 3.6; return; } if (Math.abs(x - L.house[0]) < 80 * L.k && Math.abs(y - L.house[1] + 60 * L.k) < 80 * L.k) return kitchen(); sfx('squish', { vol: .3 }); fx.burst(x, y, { n: 7, colours: ['#8a5a36', '#7a4c2c'], shapes: ['dot'], size: 5, speed: 130 });
}
view.addEventListener('pointerdown', (e) => { if (e.target !== S.canvas) return; S.canvas.setPointerCapture(e.pointerId); cur = null; const [x, y] = at(e); if (job) job.down(x, y); else tapYard(x, y); });
view.addEventListener('pointermove', (e) => { if (e.target === S.canvas && job) job.move(...at(e)); });
for (const n of ['pointerup', 'pointercancel']) view.addEventListener(n, (e) => { if (e.target === S.canvas) job?.up(); });
addEventListener('press', (e) => { const d = e.detail; if (document.querySelector('dialog[open]')) return; if (job) { cur ??= { x: S.w / 2, y: S.h / 2, on: false }; if (d === 'jump' || d === 'go') { cur.on = true; job.down(cur.x, cur.y); } return; } if (!has.awake) { if (d === 'jump' || d === 'go') crowing(); return; } const l = open(); if (d === 'left' || d === 'up') chosen = (chosen + l.length - 1) % l.length; if (d === 'right' || d === 'down') chosen = (chosen + 1) % l.length; if (l[chosen]) { sound.tick(); if (d === 'jump' || d === 'go') { const k = l[chosen]; chosen = -1; start(k); } } });
function cursor(p, dt) { if (!cur) return; const v = 460 * dt, dx = (keys.has('right') - keys.has('left')) * v, dy = (keys.has('down') - keys.has('up')) * v; if (dx || dy) { cur.x = clamp(cur.x + dx, 10, S.w - 10); cur.y = clamp(cur.y + dy, 10, S.h - 10); job.move(cur.x, cur.y); } if (cur.on && !keys.has('jump') && !keys.has('go')) { cur.on = false; job.up(); } p.at(cur.x, cur.y, () => p.path('M-5 4L-5 -16Q0 -24 5 -16L5 0L22 6Q28 10 26 20L20 38H0L-14 18Q-16 8 -5 12Z', cur.on ? '#ffe27a' : '#fff', '#2a1c3d', 3)); }

// ---------- every frame
S = stage(view, draw, { resize: () => { back = null; } });
function drawYard(c, p, w, H, dt) {
  if (!back) { L = plan(w, H); const d = Math.min(2, devicePixelRatio || 1); back = h('canvas', { width: w * d, height: H * d }); const b = back.getContext('2d'); b.scale(d, d); yard(ink(b), L, season()); populate(); }
  const s = season(), k = L.k, want = has.awake ? .16 + Math.min(1, has.n / 6) * .72 : .03; q += (want - q) * Math.min(1, dt * (q < .15 ? .9 : .5)); heavens(p, w, L.y + 10, q, t, wet() && has.awake); c.drawImage(back, 0, 0, w, H); patch(p, L, has.field, t);
  for (let i = 0; i < 3; i++) { const u = (t * .22 + i / 3) % 1; p.ball(L.house[0] + 48 * k + Math.sin(t + i) * 5, L.house[1] - 172 * k - u * 46 * k, (6 + u * 11) * k, (6 + u * 11) * k, `rgba(255,255,255,${.75 * (1 - u)})`); }
  const M = (id) => has.made.includes(id), put = (at2, dx, dy, fn, z = 1) => p.at(L[at2][0] + dx * k, L[at2][1] + dy * k, fn, { sx: k * z }); if (M('bunting')) bunting(p, L.barn[0] + 100 * k, L.barn[1] - 110 * k, L.tall ? L.house[0] - 60 * k : L.hens[0] - 50 * k, L.tall ? L.house[1] - 90 * k : L.hens[1] - 100 * k, t); if (M('rosette')) put('barn', -74, -56, () => rosette(p, t), .8); if (M('cake')) put('house', -128, 30, () => cakes(p)); if (M('basket')) put('house', -40, 40, () => catbed(p, t)); if (M('soup')) put('house', 62, 46, () => soup(p, t)); if (M('cheese')) put('barn', 128, 26, () => cheese(p)); if (M('scare')) put('field', -118, -34, () => scarecrow(p, t), .95);
  for (const o of herd) { o.t += dt; o.hop = Math.max(0, (o.hop ?? 0) - dt); o.hi = Math.max(0, (o.hi ?? 0) - dt); if (!has.awake || q > .995) { o.go = 0; continue; } if ((o.w -= dt) < 0) { o.w = rnd(2, 7); o.tx = o.hx + rnd(-o.rx, o.rx); o.ty = o.hy + rnd(-o.ry, o.ry); } if (o.tx !== undefined) { const dx = o.tx - o.x, dy = o.ty - o.y, d = Math.hypot(dx, dy); o.go = d > 3 ? 1 : 0; if (o.go) { const v = (o.k === 'dog' ? 70 : 24) * k; o.x += dx / d * v * dt; o.y += dy / d * v * dt; if (Math.abs(dx) > 3) o.left = dx < 0; } } }
  for (const o of [...herd].sort((a, b) => a.y - b.y)) { const shut = !has.awake, wool = o.k === 'sheep' && has.day - has.shorn < 2 && FLOCK[has.shorn % 3] === o.name ? 0 : 1; if (o.swim) p.dot(o.x, o.y, 20 * o.z * k, 5 * k, '#ffffff50'); p.at(o.x, o.y - Math.abs(Math.sin(o.hop * 12)) * 16, () => { if (!o.swim) p.dot(0, 1, (o.k === 'cow' || o.k === 'horse' || o.k === 'donkey' ? 60 : o.k === 'hen' || o.k === 'cat' ? 22 : 34), 6, '#1a3a1a28'); DRAW[o.k](p, o.t, { ...o.o, walk: o.go, mood: o.hi ? 'giggly' : mood(o.k), talk: o.hi > 1.2, shut, wool, hat: o.o.hat || (o.k === 'cow' && M('hat')), scarf: o.name === 'Barbara' && M('scarf'), cone: o.k === 'pig' && M('cone') }); }, { sx: o.z * k * (o.left ? -1 : 1), sy: o.z * k }); if (shut && o.t % 4 < 2) p.text('z', o.x + 14 + (o.t % 2) * 6, o.y - 60 * o.z * k - (o.t % 2) * 14, 15, '#ffffffc0'); }
  if (wake > 3) wake = Math.max(3, wake - dt * .5); const crow = has.awake && q < .12 ? 1 : wake > 3 ? 1 : 0; p.at(L.perch[0], L.perch[1], () => DRAW.cock(p, t, { shut: !has.awake && !wake, crow: crow ? Math.abs(Math.sin(t * 5)) : 0 }), { sx: k * 1.05 }); if (!has.awake) { p.glow(L.perch[0], L.perch[1] - 26 * k, 80 * k, '#fff0a8', .5 + Math.sin(t * 4) * .2); p.at(L.perch[0] + 24 * k, L.perch[1] + 14 + Math.sin(t * 5) * 6, () => p.path('M-5 4L-5 -16Q0 -24 5 -16L5 0L22 6Q28 10 26 20L20 38H0L-14 18Q-16 8 -5 12Z', '#fff', '#2a1c3d', 3)); }
  const dark = q < .14 ? (1 - q / .14) * .55 : q > .8 ? (q - .8) * 1.5 : 0; if (dark > .01) { const g = c.createLinearGradient(0, L.y - 150 * k, 0, L.y + 40 * k), col = q > .5 ? '90,40,60' : '20,20,80'; g.addColorStop(0, `rgba(${col},0)`); g.addColorStop(1, `rgba(${col},${dark})`); c.fillStyle = g; c.fillRect(0, 0, w, H); }
  if (s.bits || wet()) { while (bits.length < (s.snow ? 60 : wet() ? 60 : 16)) bits.push({ x: Math.random(), y: Math.random(), v: rnd(.5, 1.2) }); const rain = wet(); c.strokeStyle = '#dff0ff90'; c.lineWidth = 2; for (const b of bits) { b.y += dt * b.v * (rain ? 1.3 : .07); if (b.y > 1) { b.y = 0; b.x = Math.random(); } const x = b.x * w + (rain ? 0 : Math.sin(t + b.v * 30) * 26), y = b.y * H; if (rain) { c.beginPath(); c.moveTo(x, y); c.lineTo(x - 3, y + 14); c.stroke(); } else p.dot(x, y, s.snow ? 3.4 * b.v : 6 * b.v, s.snow ? 3.4 * b.v : 3.6 * b.v, s.bits, t + b.v * 9); } } else bits.length = 0;
  open().forEach((j, i) => { const [x, y] = spotOf(j), B = Math.sin(t * 3 + i * 1.3) * 5, z = Math.max(.86, k) * (i === chosen ? 1.25 : 1); p.at(x, y + B, () => { p.path('M-9 22L0 38L9 22Z', j === 'bed' ? '#3a2a78' : '#fff'); p.dot(0, 0, 30, 28, j === 'bed' ? '#3a2a78' : i === chosen ? '#ffe27a' : '#fff'); ICON[j](p); }, { sx: z * (1 + Math.sin(t * 4 + i) * .03) }); });
}
function draw(c, w, H, dt) { t += dt; const p = S.p ??= ink(c), top = bubble.offsetHeight + 8; if (note > 0 && (note -= dt) <= 0 && !job && has.awake) bubble.hidden = true; if (job) { const j = job; j.draw(c, p, w, H, dt, Math.max(70, top), t); if (job && cur) cursor(p, dt); } else drawYard(c, p, w, H, dt); fx.draw(c, dt); }
pantry(); morning();
