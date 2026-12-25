// Extra pantry goodies, quirky customers & special cake orders for The Bunny Bakery!
const c = (x, y, r, f, m = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${m}/>`;
const e = (x, y, a, b, f, m = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${m}/>`;
const p = (d, f, m = '') => `<path d="${d}" fill="${f}" ${m}/>`;
const l = (d, k, w = 3, m = '') => `<path d="${d}" fill="none" stroke="${k}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${m}/>`;
const r = (x, y, w, h, rx, f, m = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${m}/>`;
const star = (x, y, rad, f) => p(Array.from({ length: 10 }, (_, i) => `${i ? 'L' : 'M'}${(x + Math.sin(i * .628) * (i % 2 ? rad * .5 : rad)).toFixed(1)} ${(y - Math.cos(i * .628) * (i % 2 ? rad * .5 : rad)).toFixed(1)}`).join('') + 'z', f);
const heart = (x, y, s, f) => p(`M${x} ${y + s}q${-s * 1.7}-${s} ${-s}-${s * 1.7} ${s * .6}-${s * .6} ${s} ${s * .5} ${s * .4}-${s * 1.1} ${s}-${s * .5} ${s * .7} ${s * .7} ${-s} ${s * 1.7}z`, f);

// +24 new cake bases (total 36)
export const SPONGE3 = {
  redvelvet: ['#b8283e', '#fff5f7', 'Red velvet'],
  carrot: ['#e08238', '#fff0d8', 'Carrot'],
  banana: ['#ffe98a', '#d9a84a', 'Banana'],
  pistachio: ['#b2e088', '#6ea848', 'Pistachio'],
  raspberry: ['#e85888', '#ffd0e2', 'Raspberry'],
  mango: ['#ffb83a', '#ffe88a', 'Mango'],
  matcha: ['#7eb868', '#d8f0c0', 'Matcha'],
  coconut: ['#fcf8f0', '#e6dcc8', 'Coconut'],
  toffee: ['#c9823c', '#8a4c1c', 'Toffee'],
  ginger: ['#b86b32', '#f2d4a8', 'Gingerbread'],
  plum: ['#8a4a9a', '#d8b4ec', 'Plum'],
  honey: ['#f7c442', '#d98a18', 'Honeycomb'],
  peachsp: ['#ffc2a0', '#ff8f6a', 'Peach'],
  cotton: ['#a8e2ff', '#ffb8e0', 'Cotton candy'],
  polka: ['#ff9ec4', '#ffffff', 'Polka dot'],
  confetti: ['#fff5dc', '#ff6fae', 'Funfetti'],
  zebra: ['#fff8f0', '#3a2a24', 'Zebra'],
  marble: ['#f8e8c8', '#7a4828', 'Marble'],
  galaxy: ['#282468', '#a86cf0', 'Galaxy'],
  melon: ['#ff6b7d', '#58b84a', 'Watermelon'],
  tiger: ['#ff9a38', '#3a2418', 'Tiger'],
  hearts_sp: ['#ffd4e6', '#e8386a', 'Love heart'],
  clouds_sp: ['#8fd6ff', '#ffffff', 'Cloud'],
  neapolitan: ['#ffb0c4', '#7a4828', 'Neapolitan'],
};

export const FANCY3 = {
  polka: (x, y, w, h) => r(x, y, w, h, 7, '#ff9ec4') + Array.from({ length: Math.round(w / 18) }, (_, i) => c((x + 10 + i * 18).toFixed(1), (y + h * (i % 2 ? .32 : .68)).toFixed(1), 5, '#fff')).join(''),
  confetti: (x, y, w, h) => r(x, y, w, h, 7, '#fff6e0') + Array.from({ length: Math.round(w / 10) }, (_, i) => r((x + 6 + i * 10).toFixed(1), (y + 5 + (i * 11) % Math.max(8, h - 12)).toFixed(1), 5, 3, 1.5, ['#ff5f8f', '#4fc3e8', '#ffd23a', '#58c26a', '#b58bff'][i % 5])).join(''),
  zebra: (x, y, w, h) => r(x, y, w, h, 7, '#fff8f0') + Array.from({ length: Math.round(w / 20) }, (_, i) => p(`M${(x + 8 + i * 20).toFixed(1)} ${y}q6 ${h * .5} 0 ${h}h7q6 ${-h * .5} 0 ${-h}z`, '#3a2a24')).join(''),
  marble: (x, y, w, h) => r(x, y, w, h, 7, '#f8e6c4') + l(`M${x + 6} ${y + h * .3}q${w * .25} ${h * .4} ${w * .5} 0t${w * .42} ${h * .3}`, '#7a4828', 6) + l(`M${x + 12} ${y + h * .7}q${w * .3} ${-h * .4} ${w * .6} 0`, '#a86c3c', 4),
  galaxy: (x, y, w, h) => r(x, y, w, h, 7, '#262064') + e(x + w * .35, y + h * .5, w * .3, h * .34, '#7a48d0', 'opacity=".6"') + e(x + w * .7, y + h * .45, w * .24, h * .3, '#4aa8f0', 'opacity=".5"') + Array.from({ length: Math.round(w / 16) }, (_, i) => c((x + 8 + i * 16).toFixed(1), (y + 6 + (i * 13) % Math.max(8, h - 10)).toFixed(1), i % 2 ? 2.2 : 1.5, '#fff6c8')).join(''),
  melon: (x, y, w, h) => r(x, y, w, h, 7, '#ff647a') + r(x, y + h - 7, w, 7, 3, '#4fb856') + Array.from({ length: Math.round(w / 22) }, (_, i) => e((x + 12 + i * 22).toFixed(1), (y + h * (i % 2 ? .34 : .58)).toFixed(1), 2.5, 4, '#2a1c28')).join(''),
  tiger: (x, y, w, h) => r(x, y, w, h, 7, '#ff9836') + Array.from({ length: Math.round(w / 22) }, (_, i) => p(`M${(x + 10 + i * 22).toFixed(1)} ${y}l6 ${h * .6} 6 ${-h * .6}z`, '#3a2214')).join(''),
  hearts_sp: (x, y, w, h) => r(x, y, w, h, 7, '#ffd6e8') + Array.from({ length: Math.round(w / 20) }, (_, i) => heart(+(x + 12 + i * 20).toFixed(1), +(y + h * .55).toFixed(1), 5, '#e8386a')).join(''),
  clouds_sp: (x, y, w, h) => r(x, y, w, h, 7, '#8fd6ff') + Array.from({ length: Math.round(w / 28) }, (_, i) => c((x + 14 + i * 28).toFixed(1), (y + h * .58).toFixed(1), 7, '#fff') + c((x + 21 + i * 28).toFixed(1), (y + h * .5).toFixed(1), 8, '#fff') + c((x + 28 + i * 28).toFixed(1), (y + h * .58).toFixed(1), 6, '#fff')).join(''),
  neapolitan: (x, y, w, h) => r(x, y, w, h / 3 + .5, 2, '#ffb0c4') + r(x, y + h / 3, w, h / 3 + .5, 0, '#fff2c8') + r(x, y + h * 2 / 3, w, h / 3 + .5, 2, '#7a4828'),
};

// +24 new frostings (total 36)
export const ICE3 = {
  butter: ['#fff0a8', 'Butter'],
  rose: ['#ff7ca8', 'Rose'],
  berry: ['#7c4ad6', 'Blackberry'],
  sky2: ['#52b4f2', 'Ocean'],
  lime: ['#b4f05c', 'Lime'],
  mango_i: ['#ffae38', 'Mango'],
  coral: ['#ff7e6b', 'Coral'],
  mocha: ['#9c6848', 'Mocha'],
  cream: ['#f7ead6', 'Cream'],
  lilac: ['#d9b8ff', 'Lilac'],
  aqua: ['#62e6d4', 'Aqua'],
  crimson: ['#c42042', 'Ruby'],
  matcha_i: ['#8ed078', 'Matcha'],
  honey_i: ['#f5c23b', 'Honey'],
  bubblegum: ['#ff8ad8', 'Bubblegum'],
  slate: ['#8898c8', 'Bluebell'],
  toffee_i: ['#b86e30', 'Toffee'],
  pistachio_i: ['#c4f0a0', 'Pistachio'],
  swirl_berry: ['url(#swirl_berry)', 'Berry swirl'],
  swirl_sunset: ['url(#swirl_sunset)', 'Sunset'],
  swirl_ocean: ['url(#swirl_ocean)', 'Ocean wave'],
  swirl_cotton: ['url(#swirl_cotton)', 'Fairy floss'],
  swirl_galaxy: ['url(#swirl_galaxy)', 'Starlight'],
  swirl_gold: ['url(#swirl_gold)', 'Golden'],
};

export const DEFS3 = {
  swirl_berry: '<linearGradient id="swirl_berry"><stop offset="0" stop-color="#ff6b9e"/><stop offset=".5" stop-color="#b55cf0"/><stop offset="1" stop-color="#4a6cf0"/></linearGradient>',
  swirl_sunset: '<linearGradient id="swirl_sunset"><stop offset="0" stop-color="#ff5f6d"/><stop offset=".5" stop-color="#ffa94a"/><stop offset="1" stop-color="#ffe45c"/></linearGradient>',
  swirl_ocean: '<linearGradient id="swirl_ocean"><stop offset="0" stop-color="#48c6ef"/><stop offset=".5" stop-color="#6ee6c8"/><stop offset="1" stop-color="#5888f0"/></linearGradient>',
  swirl_cotton: '<linearGradient id="swirl_cotton"><stop offset="0" stop-color="#ffb0dc"/><stop offset=".5" stop-color="#fff4fc"/><stop offset="1" stop-color="#9fe0ff"/></linearGradient>',
  swirl_galaxy: '<linearGradient id="swirl_galaxy"><stop offset="0" stop-color="#2e2878"/><stop offset=".5" stop-color="#8a4be0"/><stop offset="1" stop-color="#ff7ad0"/></linearGradient>',
  swirl_gold: '<linearGradient id="swirl_gold"><stop offset="0" stop-color="#ffd23a"/><stop offset=".5" stop-color="#fff4a8"/><stop offset="1" stop-color="#e89a20"/></linearGradient>',
};

export const ICE_SWATCH = {
  swirl_berry: 'linear-gradient(90deg,#ff6b9e,#b55cf0,#4a6cf0)',
  swirl_sunset: 'linear-gradient(90deg,#ff5f6d,#ffa94a,#ffe45c)',
  swirl_ocean: 'linear-gradient(90deg,#48c6ef,#6ee6c8,#5888f0)',
  swirl_cotton: 'linear-gradient(90deg,#ffb0dc,#fff4fc,#9fe0ff)',
  swirl_galaxy: 'linear-gradient(90deg,#2e2878,#8a4be0,#ff7ad0)',
  swirl_gold: 'linear-gradient(90deg,#ffd23a,#fff4a8,#e89a20)',
};

// +12 new side decorations (total 18)
export const SIDE3 = {
  stars_s: ['Gold stars', (x, y, w) => Array.from({ length: Math.round(w / 18) }, (_, i, n = Math.round(w / 18)) => star(+(x + w * (i + .5) / n).toFixed(1), y - 8, 6.5, '#ffd23a')).join('')],
  bows: ['Little bows', (x, y, w) => Array.from({ length: Math.round(w / 28) }, (_, i, n = Math.round(w / 28)) => { const X = +(x + w * (i + .5) / n).toFixed(1); return p(`M${X} ${y - 8}l-9-5v10zM${X} ${y - 8}l9-5v10z`, '#ff7ab0') + c(X, y - 8, 3, '#e03a7a'); }).join('')],
  lace: ['Sugar lace', (x, y, w) => Array.from({ length: Math.round(w / 12) }, (_, i, n = Math.round(w / 12)) => p(`M${(x + w * i / n).toFixed(1)} ${y - 10}q${(w / n / 2).toFixed(1)} 14 ${(w / n).toFixed(1)} 0`, 'none', 'stroke="#fff" stroke-width="3"')).join('')],
  stripes_s: ['Candy stripes', (x, y, w) => Array.from({ length: Math.round(w / 12) }, (_, i, n = Math.round(w / 12)) => l(`M${(x + w * i / n + 4).toFixed(1)} ${y - 16}l-4 15`, i % 2 ? '#ff5f8f' : '#fff', 4)).join('')],
  wafers: ['Wafer sticks', (x, y, w) => Array.from({ length: Math.round(w / 11) }, (_, i, n = Math.round(w / 11)) => r((x + w * i / n + 2).toFixed(1), y - 20, 7, 20, 2, i % 2 ? '#e8b068' : '#d69848', 'stroke="#9a6024" stroke-width="1"')).join('')],
  berries_s: ['Berry border', (x, y, w) => Array.from({ length: Math.round(w / 13) }, (_, i, n = Math.round(w / 13)) => c((x + w * (i + .5) / n).toFixed(1), y - 5, 5, i % 2 ? '#e8384a' : '#4a60d8')).join('')],
  flowers_s: ['Daisy chain', (x, y, w) => Array.from({ length: Math.round(w / 22) }, (_, i, n = Math.round(w / 22)) => { const X = +(x + w * (i + .5) / n).toFixed(1); return [0, 1, 2, 3, 4].map((k) => c((X + Math.cos(k * 1.257) * 5).toFixed(1), (y - 9 + Math.sin(k * 1.257) * 5).toFixed(1), 3.6, '#fff')).join('') + c(X, y - 9, 3, '#ffd23a'); }).join('')],
  gems: ['Sugar gems', (x, y, w) => Array.from({ length: Math.round(w / 18) }, (_, i, n = Math.round(w / 18)) => { const X = +(x + w * (i + .5) / n).toFixed(1); return p(`M${X} ${y - 15}l6 7-6 7-6-7z`, ['#5fb0ff', '#ff7ab0', '#6bd47a', '#ffd23a'][i % 4]); }).join('')],
  bunting: ['Party bunting', (x, y, w) => Array.from({ length: Math.round(w / 16) }, (_, i, n = Math.round(w / 16)) => { const X = +(x + w * i / n).toFixed(1), W = w / n; return p(`M${X} ${y - 14}h${W.toFixed(1)}l${(-W / 2).toFixed(1)} 13z`, ['#ff6b6b', '#ffd23a', '#6bd47a', '#5fb0ff'][i % 4]); }).join('')],
  buttons_s: ['Choc buttons', (x, y, w) => Array.from({ length: Math.round(w / 15) }, (_, i, n = Math.round(w / 15)) => c((x + w * (i + .5) / n).toFixed(1), y - 6, 5.5, ['#ff6b8f', '#ffd23a', '#5fb0ff', '#6bd47a', '#ff9a38'][i % 5], 'stroke="#fff" stroke-width="1"')).join('')],
  clouds_s: ['Cream puffs', (x, y, w) => Array.from({ length: Math.round(w / 13) }, (_, i, n = Math.round(w / 13)) => c((x + w * (i + .5) / n).toFixed(1), y - 4, 6.5, '#fffdf6', 'stroke="#e8dcc8" stroke-width="1"')).join('')],
  zig_s: ['Icing zigzag', (x, y, w) => { const n = Math.max(6, Math.round(w / 10)); let d = `M${x} ${y - 6}`; for (let i = 1; i <= n; i++) d += `L${(x + w * i / n).toFixed(1)} ${y - (i % 2 ? 15 : 4)}`; return l(d, '#fff', 3.5); }],
};

// +32 new toppings (total 48)
export const TOP3 = {
  crown_t: ['Crowns', (x, y) => p(`M${x - 13} ${y}l-3-16 8 7 8-12 8 12 8-7-3 16z`, '#ffd23a', 'stroke="#c98a10" stroke-width="1.5"') + c(x, y - 5, 2.5, '#e8384a')],
  heart_t: ['Candy hearts', (x, y) => heart(x, y - 10, 10, '#ff5f8f') + c(x - 4, y - 13, 2, '#ffc4dc')],
  donut: ['Mini donuts', (x, y) => c(x, y - 10, 11, '#d99a4a') + c(x, y - 10, 9, '#ff8fc4') + c(x, y - 10, 4, '#fff3f7')],
  macaron: ['Macarons', (x, y) => e(x, y - 13, 12, 5, '#b58bff') + r(x - 11, y - 10, 22, 4, 2, '#fff') + e(x, y - 4, 12, 5, '#b58bff')],
  pretzel: ['Pretzels', (x, y) => l(`M${x - 9} ${y - 2}q-8-14 4-16 10 0 6 12-4 10-12 2M${x + 9} ${y - 2}q8-14-4-16-10 0-6 12 4 10 12 2`, '#c97834', 3.5)],
  cupcake_t: ['Mini cakes', (x, y) => p(`M${x - 9} ${y - 10}h18l-3 11h-12z`, '#ff9ec4') + e(x, y - 12, 11, 7, '#fffdf6', 'stroke="#e8dcc8" stroke-width="1"') + c(x, y - 20, 3.5, '#e8384a')],
  butterfly_t: ['Butterflies', (x, y) => e(x - 8, y - 14, 8, 6, '#7ac8f4') + e(x + 8, y - 14, 8, 6, '#7ac8f4') + e(x - 6, y - 7, 6, 4.5, '#ff8fc4') + e(x + 6, y - 7, 6, 4.5, '#ff8fc4') + r(x - 1.5, y - 18, 3, 14, 1.5, '#3a2a5a')],
  bee_t: ['Sugar bees', (x, y) => e(x - 5, y - 18, 6, 4, '#ffffffcc') + e(x + 5, y - 18, 6, 4, '#ffffffcc') + e(x, y - 10, 11, 8, '#ffd23a') + l(`M${x - 3} ${y - 17}v14M${x + 3} ${y - 17}v14`, '#2b2440', 3)],
  ladybug: ['Ladybirds', (x, y) => c(x, y - 9, 10, '#e8384a') + c(x, y - 18, 5, '#2b2440') + l(`M${x} ${y - 18}v18`, '#2b2440', 2) + c(x - 4, y - 10, 2, '#2b2440') + c(x + 4, y - 8, 2, '#2b2440')],
  mushroom_t: ['Toadstools', (x, y) => r(x - 4, y - 12, 8, 13, 3, '#fff3dc') + p(`M${x - 13} ${y - 11}q13-18 26 0z`, '#e8384a') + c(x - 5, y - 15, 2.2, '#fff') + c(x + 4, y - 16, 2.5, '#fff')],
  lemon_s: ['Lemon slices', (x, y) => c(x, y - 11, 11, '#ffe45c', 'stroke="#fff" stroke-width="2"') + l(`M${x} ${y - 21}v20M${x - 10} ${y - 11}h20`, '#fff', 1.5)],
  orange_s: ['Orange slices', (x, y) => c(x, y - 11, 11, '#ff9a38', 'stroke="#fff" stroke-width="2"') + l(`M${x} ${y - 21}v20M${x - 10} ${y - 11}h20`, '#fff', 1.5)],
  kiwi: ['Kiwi slices', (x, y) => c(x, y - 11, 11, '#7cd458', 'stroke="#5a8a32" stroke-width="2"') + c(x, y - 11, 4, '#eef8c8') + c(x - 5, y - 13, 1.3, '#2b2440') + c(x + 5, y - 9, 1.3, '#2b2440') + c(x, y - 5, 1.3, '#2b2440')],
  banana_t: ['Banana coins', (x, y) => c(x - 6, y - 7, 7, '#fff29c', 'stroke="#e8c858" stroke-width="1.5"') + c(x + 6, y - 10, 7, '#fff29c', 'stroke="#e8c858" stroke-width="1.5"')],
  melon_t: ['Melon wedges', (x, y) => p(`M${x - 14} ${y - 4}a14 14 0 0 1 28 0z`, '#4fb856') + p(`M${x - 11} ${y - 4}a11 11 0 0 1 22 0z`, '#ff5f7a') + c(x - 4, y - 8, 1.4, '#2b2440') + c(x + 4, y - 8, 1.4, '#2b2440')],
  grape_t: ['Grapes', (x, y) => c(x - 5, y - 14, 5, '#8a4be0') + c(x + 5, y - 14, 5, '#8a4be0') + c(x, y - 14, 5, '#a06cf5') + c(x - 3, y - 7, 5, '#8a4be0') + c(x + 3, y - 7, 5, '#a06cf5') + c(x, y - 2, 4.5, '#7a3cc8')],
  mintleaf: ['Mint leaves', (x, y) => p(`M${x} ${y}q-16-8-10-20 12 2 10 20z`, '#4fb856') + p(`M${x} ${y}q16-8 10-20-12 2-10 20z`, '#6cd46a')],
  candycane: ['Candy canes', (x, y) => l(`M${x} ${y}v-18q0-10 10-10t8 8`, '#fff', 6) + l(`M${x} ${y}v-18q0-10 10-10t8 8`, '#e8384a', 6, 'stroke-dasharray="4 5"')],
  waferroll: ['Choc sticks', (x, y) => l(`M${x - 8} ${y}l14-26M${x + 2} ${y}l10-22`, '#6b3f28', 5) + l(`M${x - 8} ${y}l14-26`, '#d99a4a', 2, 'stroke-dasharray="3 4"')],
  marshmallow: ['Marshmallows', (x, y) => r(x - 12, y - 14, 12, 14, 4, '#fff', 'stroke="#e8c8d8" stroke-width="1.5"') + r(x + 1, y - 16, 12, 14, 4, '#ffd0e4', 'stroke="#e89cb8" stroke-width="1.5"')],
  gummybear: ['Gummy bears', (x, y) => c(x - 5, y - 20, 3.5, '#ff5f8f') + c(x + 5, y - 20, 3.5, '#ff5f8f') + c(x, y - 15, 6.5, '#ff5f8f') + e(x, y - 5, 7.5, 8, '#ff5f8f')],
  sparkler: ['Sparklers', (x, y) => l(`M${x} ${y}v-22`, '#8d94ad', 3) + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => l(`M${x} ${y - 24}l${(Math.cos(i * .785) * 11).toFixed(1)} ${(Math.sin(i * .785) * 11).toFixed(1)}`, i % 2 ? '#ffd23a' : '#ff8fc4', 2)).join('')],
  flag_t: ['Little flags', (x, y) => l(`M${x - 6} ${y}v-26`, '#8a5a30', 3) + p(`M${x - 6} ${y - 26}l20 7-20 7z`, '#5fb0ff')],
  cloud_t: ['Sugar clouds', (x, y) => c(x - 8, y - 8, 7, '#fff', 'stroke="#cfe0f0" stroke-width="1"') + c(x + 8, y - 8, 7, '#fff', 'stroke="#cfe0f0" stroke-width="1"') + c(x, y - 13, 9, '#fff', 'stroke="#cfe0f0" stroke-width="1"')],
  sun_t: ['Sunshines', (x, y) => [0, 1, 2, 3, 4, 5, 6, 7].map((i) => l(`M${(x + Math.cos(i * .785) * 9).toFixed(1)} ${(y - 14 + Math.sin(i * .785) * 9).toFixed(1)}l${(Math.cos(i * .785) * 4).toFixed(1)} ${(Math.sin(i * .785) * 4).toFixed(1)}`, '#ff9a2e', 2.5)).join('') + c(x, y - 14, 8, '#ffd23a')],
  rocket_t: ['Rockets', (x, y) => p(`M${x} ${y - 28}q9 10 7 24h-14q-2-14 7-24z`, '#eef1fa', 'stroke="#7a8ab0" stroke-width="1.5"') + p(`M${x - 7} ${y - 10}l-6 8h6zM${x + 7} ${y - 10}l6 8h-6z`, '#e8384a') + c(x, y - 15, 3.5, '#5fb0ff')],
  dino_t: ['Sugar dinos', (x, y) => e(x - 2, y - 7, 10, 7, '#6cc24a') + c(x + 7, y - 16, 6, '#6cc24a') + r(x + 4, y - 14, 4, 8, 2, '#6cc24a') + c(x + 9, y - 17, 1.5, '#1d2350')],
  cat_t: ['Sugar cats', (x, y) => p(`M${x - 9} ${y - 14}l2-9 7 6zM${x + 9} ${y - 14}l-2-9-7 6z`, '#ffa94a') + c(x, y - 9, 10, '#ffa94a') + c(x - 3.5, y - 10, 1.6, '#1d2350') + c(x + 3.5, y - 10, 1.6, '#1d2350') + c(x, y - 7, 1.8, '#ff7aa8')],
  frog_t: ['Sugar frogs', (x, y) => c(x - 6, y - 16, 5, '#6cc24a') + c(x + 6, y - 16, 5, '#6cc24a') + e(x, y - 8, 12, 8, '#6cc24a') + c(x - 6, y - 16, 2.5, '#fff') + c(x + 6, y - 16, 2.5, '#fff') + c(x - 6, y - 16, 1.4, '#1d2350') + c(x + 6, y - 16, 1.4, '#1d2350')],
  acorn: ['Choc acorns', (x, y) => e(x, y - 8, 9, 10, '#c98242') + p(`M${x - 11} ${y - 12}q11-10 22 0z`, '#6b3f28') + l(`M${x} ${y - 18}v-5`, '#6b3f28', 2.5)],
  shell_t: ['Seashells', (x, y) => p(`M${x - 13} ${y - 2}q13-22 26 0z`, '#ffc4dc', 'stroke="#e87aa8" stroke-width="1.5"') + l(`M${x} ${y - 2}v-13M${x} ${y - 2}l-8-10M${x} ${y - 2}l8-10`, '#e87aa8', 1.5)],
  bow_t: ['Icing bows', (x, y) => p(`M${x} ${y - 10}l-13-8v16zM${x} ${y - 10}l13-8v16z`, '#ff5f8f', 'stroke="#c9305f" stroke-width="1.5"') + c(x, y - 10, 4, '#ff8fc4')],
};

// +36 new bunny customer looks (total 54)
export const LOOKS3 = [
  ['#ffd6e8', 'up', 'bow'], ['#bce8ff', 'flop', 'hat'], ['#ffe8a8', 'one', 'glasses'], ['#d8f5c0', 'short', 'leaf'],
  ['#e4c8ff', 'up', 'crown'], ['#ffc8a8', 'flop', 'scarf'], ['#a8f0e4', 'one', 'star'], ['#f5e0c8', 'short', 'goggles'],
  ['#ffc0d4', 'up', 'glasses'], ['#c8d8ff', 'flop', 'bow'], ['#fff0b8', 'one', 'crown'], ['#b8f0c8', 'short', 'hat'],
  ['#f0c0ff', 'up', 'scarf'], ['#ffd0b8', 'flop', 'star'], ['#b0ecff', 'one', 'leaf'], ['#e8d8c0', 'short', 'bow'],
  ['#ffaad0', 'up', 'goggles'], ['#a8d0ff', 'flop', 'crown'], ['#ffe090', 'one', 'hat'], ['#c0ec98', 'short', 'glasses'],
  ['#d8b8ff', 'up', 'leaf'], ['#ffb898', 'flop', ''], ['#98e8d8', 'one', 'scarf'], ['#f0e4d8', 'short', 'star'],
  ['#ffe4f0', 'up', 'hat'], ['#d0f0ff', 'flop', 'glasses'], ['#fff4c8', 'one', 'bow'], ['#d0f8d8', 'short', 'crown'],
  ['#ecd8ff', 'up', ''], ['#ffe0c8', 'flop', 'goggles'], ['#c0f4ec', 'one', 'hat'], ['#e4cbb8', 'short', 'scarf'],
  ['#ff9ec8', 'up', 'star'], ['#9ec8ff', 'flop', 'leaf'], ['#ffd878', 'one', 'goggles'], ['#a8e4a8', 'short', ''],
];

// +48 new bunny customer names (total 72)
export const NAMES3 = [
  'Scone', 'Brioche', 'Treacle', 'Cinnamon', 'Nutmeg', 'Pippin', 'Clover', 'Peaches', 'Buttercup', 'Sprinkle',
  'Meringue', 'Caramel', 'Shortbread', 'Pancake', 'Pretzel', 'Marmalade', 'Ginger', 'Pebble', 'Dandelion', 'Poppy',
  'Truffle', 'Bumble', 'Niblet', 'Pumpernickel', 'Mochi', 'Churro', 'Eclair', 'Pavlova', 'Saffron', 'Honeybun',
  'Tangerine', 'Brambleberry', 'Acorn', 'Thistle', 'Bluebell', 'Figgy', 'Chestnut', 'Maple', 'Clementine', 'Winky',
  'Mallow', 'Nougat', 'Sherbet', 'Bonbon', 'Cookie', 'Strudel', 'flapjack', 'Zest',
].map((n) => n[0].toUpperCase() + n.slice(1));

// +42 new quirky reasons for cake (total 63)
export const WHY3 = [
  'I learned how to whistle today. Well, nearly.',
  'My goldfish just turned four and loves sprinkles.',
  'I walked past the window and my tummy sang a song.',
  'We built a blanket fort and it needs a housewarming cake.',
  'I tied my own shoelaces on only the third try!',
  'It is my teddy bear\'s un-birthday.',
  'A cloud looked like a muffin, so here I am.',
  'I finished reading a whole chapter without peeking at the end.',
  'My umbrella survived a very gusty puddle.',
  'We are celebrating the invention of spoons.',
  'I taught a pigeon how to hop on one foot.',
  'My socks matched today by pure luck.',
  'I need fuel for a very important nap.',
  'The garden gnome said he fancies something sweet.',
  'I found a shiny pebble shaped like a frog.',
  'My little cousin just learned the word "biscuit".',
  'We are throwing a surprise party for a polite beetle.',
  'I counted to a hundred without skipping seventy-four.',
  'My kite came down from the tree all by itself!',
  'It is raining sideways, which is officially cake weather.',
  'I remembered where I left my favourite hat.',
  'We won third place in the staring contest. There were three of us.',
  'My shadow asked for a slice.',
  'I danced so hard my slippers fell off.',
  'It is the first Wednesday of my new jumper.',
  'I helped carry the shopping and only dropped one pea.',
  'My imaginary horse is very picky about icing.',
  'I saw a double rainbow and made a wish for sponge.',
  'My gran knitted me a teapot cosy and it deserves a party.',
  'I stayed awake all the way through the bedtime story.',
  'We are launching a paper boat in the paddling pool.',
  'I painted a picture of cake and made myself hungry.',
  'My hamster ran three miles on his wheel.',
  'I told a joke and everybody laughed, even the cat.',
  'It is National Be Kind to Your Whiskers Day. I just invented it.',
  'I jumped over a very small puddle without splashing.',
  'My pillow fort has a new flag and needs a banquet.',
  'I shared my last tangerine, so now I have room for cake.',
  'My boots are brand new and wanted to walk to the bakery.',
  'I caught a falling leaf before it touched the ground!',
  'We are having a midnight feast at half past three.',
  'My tummy rumbled so loud the neighbours thought it was thunder.',
];

// +20 new joyful reactions (total 30)
export const YUM3 = [
  'Oh! My ears just stood straight up with joy!',
  'This is the finest wobble in all the land.',
  'Ten out of ten! Eleven out of ten! A hundred!',
  'I shall frame a crumb to remember this day.',
  'Every bite tastes like a tiny brass band!',
  'Can I live in your oven? No, wait, too warm.',
  'My tail is wagging and I do not even have a big tail!',
  'I am floating two inches off the floor!',
  'Quick, someone write a song about this icing!',
  'It is too pretty to eat. Wait—chomp!—never mind.',
  'You have put magic in the mixing bowl!',
  'I would trade three shiny pebbles for another slice.',
  'Even the sprinkles are smiling at me!',
  'My whiskers are doing a little tap dance!',
  'Best cake since last Tuesday, and that one was yours too!',
  'Oh, bliss! Pure, spongy, squishy bliss!',
  'I am telling the birds, the bees, and the postman!',
  'Look at the layers! It is an architectural miracle!',
  'My tummy just clapped its hands!',
  'Worth every single hop to get here!',
];

const v = (x) => `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg">${x}</svg>`;
const eyes = (x, y, g, s = 6) => c(x - g, y, s, '#1d2350') + c(x + g, y, s, '#1d2350') + c(x - g + 2, y - 2, s * .35, '#fff') + c(x + g + 2, y - 2, s * .35, '#fff');

// +16 new non-bunny quirky bakery customers (total 24 PALS!)
export const PALS3 = {
  cat: ['Captain Whiskers', 'I only eat tuna cake. Actually, make it sweet—I will not tell the crew.', v(p('M44 82L34 26l42 30zM156 82l10-56-42 30z', '#ff9f4a') + e(100, 152, 56, 62, '#ff9f4a') + e(100, 168, 34, 42, '#fff0d8') + e(100, 96, 54, 48, '#ff9f4a') + eyes(100, 92, 22, 8) + p('M92 108h16l-8 10z', '#ff7aa8') + l('M88 120q12 8 24 0M54 106l-28-6M54 116l-28 6M146 106l28-6M146 116l28 6', '#8a4a20', 3.5))],
  bear: ['Barnaby Bear', 'I just woke up from a six-month nap. I am VERY ready for cake.', v(c(54, 54, 24, '#a86c3c') + c(146, 54, 24, '#a86c3c') + c(54, 54, 13, '#f2d4b0') + c(146, 54, 13, '#f2d4b0') + e(100, 160, 64, 58, '#a86c3c') + e(100, 170, 38, 42, '#f2d4b0') + e(100, 96, 56, 50, '#a86c3c') + e(100, 112, 26, 20, '#f2d4b0') + eyes(100, 86, 22, 7.5) + e(100, 104, 10, 7, '#2a1c3d') + l('M88 118q12 10 24 0', '#2a1c3d', 3.5))],
  fox: ['Pippa Fox', 'I promised not to sneak a lick before I get home. Probably.', v(p('M42 78L30 18l48 34zM158 78l12-60-48 34z', '#ee7a2e') + p('M44 68L38 30l28 22zM156 68l6-38-28 22z', '#2a1c3d') + e(100, 160, 56, 56, '#ee7a2e') + e(100, 172, 32, 40, '#fff') + e(100, 98, 56, 46, '#ee7a2e') + p('M46 104q30-14 54 14 24-28 54-14-10 38-54 40-44-2-54-40z', '#fff') + eyes(100, 90, 22, 7.5) + c(100, 114, 7, '#2a1c3d') + l('M88 126q12 8 24 0', '#8a4020', 3.5))],
  penguin: ['Waddles', 'I slid all the way from the freezer on my tummy.', v(e(100, 140, 64, 76, '#2f3d6e') + e(100, 152, 44, 60, '#fff') + c(100, 84, 46, '#2f3d6e') + c(80, 90, 22, '#fff') + c(120, 90, 22, '#fff') + eyes(100, 84, 20, 7.5) + p('M88 98h24l-12 16z', '#ff9a2e') + e(74, 212, 20, 8, '#ff9a2e') + e(126, 212, 20, 8, '#ff9a2e'))],
  unicorn: ['Sparklehoof', 'The sparkles must be visible from the next cloud over.', v(p('M100 6l12 52H88z', '#ffd23a', 'stroke="#c98a10" stroke-width="2"') + p('M54 74L44 36l32 24zM146 74l10-38-32 24z', '#fff', 'stroke="#d8c0f0" stroke-width="3"') + e(100, 158, 56, 58, '#fff', 'stroke="#d8c0f0" stroke-width="3"') + e(100, 98, 50, 46, '#fff', 'stroke="#d8c0f0" stroke-width="3"') + c(78, 56, 14, '#ff8fc4') + c(100, 52, 15, '#ffd23a') + c(122, 56, 14, '#7fd0ff') + eyes(100, 94, 20, 7.5) + e(100, 118, 28, 16, '#ffe0ec') + l('M88 122q12 8 24 0', '#b0487a', 3.5))],
  octopus: ['Sir Squiggles', 'One slice for each arm, please. So, the whole cake.', v(Array.from({ length: 6 }, (_, i) => l(`M${54 + i * 18} 166q${(i - 2.5) * 14} 36 ${(i - 2.5) * 20} 44`, '#b57af0', 18)).join('') + e(100, 108, 62, 58, '#b57af0') + eyes(100, 106, 24, 9) + l('M86 130q14 12 28 0', '#5a2a8a', 4) + c(62, 120, 8, '#ff9ec4') + c(138, 120, 8, '#ff9ec4'))],
  alien: ['Zorp from Mars', 'Your Earth sponges are famous across seven galaxies!', v(l('M78 60L64 24M122 60l14-36', '#6ce07a', 7) + c(64, 20, 10, '#ffd23a') + c(136, 20, 10, '#ffd23a') + e(100, 164, 52, 52, '#6ce07a') + e(100, 96, 58, 46, '#6ce07a') + c(72, 92, 13, '#fff') + c(100, 84, 14, '#fff') + c(128, 92, 13, '#fff') + c(72, 92, 6, '#1d2350') + c(100, 84, 6.5, '#1d2350') + c(128, 92, 6, '#1d2350') + l('M82 118q18 14 36 0', '#2a7838', 4))],
  duck: ['Lord Quackers', 'I brought my own napkin. It is a lily pad.', v(e(100, 160, 60, 54, '#ffd83a') + e(100, 94, 48, 44, '#ffd83a') + p('M90 50q10-20 18-6 8-12 12 6z', '#ffd83a') + eyes(100, 86, 18, 7.5) + e(100, 108, 28, 12, '#ff8a2e') + l('M78 110q22 10 44 0', '#c95a10', 3))],
  panda: ['Mochi Panda', 'I usually eat bamboo, so this is a very special Tuesday.', v(c(54, 56, 22, '#2b2b45') + c(146, 56, 22, '#2b2b45') + e(100, 160, 62, 56, '#fff', 'stroke="#d8d8e8" stroke-width="3"') + e(100, 96, 56, 48, '#fff', 'stroke="#d8d8e8" stroke-width="3"') + e(76, 94, 18, 20, '#2b2b45') + e(124, 94, 18, 20, '#2b2b45') + c(76, 92, 5, '#fff') + c(124, 92, 5, '#fff') + e(100, 110, 9, 6, '#2b2b45') + l('M88 122q12 9 24 0', '#2b2b45', 3.5))],
  koala: ['Kip Koala', 'I climbed down from the tallest eucalyptus just for icing.', v(c(42, 86, 30, '#9aa4b8') + c(158, 86, 30, '#9aa4b8') + c(42, 86, 18, '#fff') + c(158, 86, 18, '#fff') + e(100, 162, 54, 54, '#9aa4b8') + e(100, 170, 32, 38, '#eef0f6') + e(100, 98, 52, 48, '#9aa4b8') + eyes(100, 92, 22, 7) + e(100, 106, 12, 16, '#3a3f54') + l('M90 128q10 8 20 0', '#3a3f54', 3.5))],
  dino: ['Rexy', 'My arms are tiny, so please put it near the edge of the counter!', v(p('M58 58l14-24 14 18 14-24 14 24 14-18 14 24z', '#ffd23a') + e(100, 160, 60, 56, '#5fc690') + e(100, 172, 36, 40, '#dff8c4') + e(100, 96, 54, 46, '#5fc690') + eyes(100, 88, 22, 8) + l('M72 114q28 16 56 0', '#2a7a54', 4) + p('M84 116l5 9 5-9zM106 116l5 9 5-9z', '#fff'))],
  bee: ['Buzzy Bea', 'I brought the honey! Well, I ate it on the way, sorry.', v(e(56, 128, 30, 18, '#e8f8ff') + e(144, 128, 30, 18, '#e8f8ff') + e(100, 154, 58, 56, '#ffd23a') + r(46, 138, 108, 14, 6, '#2b2440') + r(48, 168, 104, 14, 6, '#2b2440') + c(100, 86, 44, '#ffd23a') + l('M84 48L72 20M116 48l12-28', '#2b2440', 5) + c(72, 18, 7, '#2b2440') + c(128, 18, 7, '#2b2440') + eyes(100, 84, 18, 7.5) + l('M88 102q12 10 24 0', '#2b2440', 3.5))],
  dog: ['Biscuit Hound', 'Good boy reporting for cake duty! Sit! Stay! Eat!', v(e(46, 114, 20, 42, '#9a6034') + e(154, 114, 20, 42, '#9a6034') + e(100, 162, 58, 54, '#e8c494') + e(100, 96, 52, 46, '#e8c494') + e(100, 112, 26, 18, '#fff') + eyes(100, 88, 20, 7.5) + e(100, 104, 10, 7, '#2b2440') + l('M88 118q12 10 24 0', '#2b2440', 3.5) + e(100, 127, 7, 10, '#ff7aa8'))],
  wizard: ['Merlin Mouse', 'I tried to conjure a cake, and turned my hat into a cabbage instead.', v(p('M50 74L100 4l50 70z', '#5b3fc8') + e(100, 74, 62, 12, '#5b3fc8') + star(100, 44, 10, '#ffd23a') + e(100, 162, 54, 54, '#7a55d0') + c(100, 108, 42, '#f7d8c0') + p('M66 122q34 62 68 0z', '#fff') + eyes(100, 102, 16, 6.5) + c(100, 114, 6, '#ff9ab0'))],
  mermaid: ['Coralie', 'Do not worry if the icing gets soggy, I live in a wave.', v(p('M48 100q-10-66 52-66t52 66l10 88q-62 18-124 0z', '#ff6fa8') + e(100, 164, 48, 50, '#4fc6c0') + c(100, 104, 44, '#f7cca8') + eyes(100, 100, 18, 7) + l('M88 122q12 10 24 0', '#a83258', 3.5) + p('M84 44l16-14 16 14z', '#ffd23a'))],
  sheep: ['Fluffy McWool', 'Everybody says I look like meringue. I take it as a compliment.', v(Array.from({ length: 10 }, (_, i) => c((100 + Math.cos(i * .628) * 58).toFixed(1), (144 + Math.sin(i * .628) * 54).toFixed(1), 24, '#fff', 'stroke="#d8d0e4" stroke-width="2"')).join('') + c(100, 144, 54, '#fff') + e(52, 92, 18, 10, '#4a4268') + e(148, 92, 18, 10, '#4a4268') + e(100, 104, 38, 42, '#4a4268') + c(100, 62, 24, '#fff') + c(86, 98, 7, '#fff') + c(114, 98, 7, '#fff') + c(86, 98, 3.5, '#1d2350') + c(114, 98, 3.5, '#1d2350') + l('M90 120q10 8 20 0', '#ffd0dc', 3.5))],
};

// 24 named special cake orders!
export const SPECIALS = [
  { title: 'The Starlight Castle', layers: ['midnight', 'galaxy', 'lavender'], ice: 'swirl_galaxy', side: 'stars_s', top: 'moon' },
  { title: 'The Bunny Meadow', layers: ['carrot', 'vanilla', 'mint'], ice: 'mint', side: 'leaves', top: 'carrot' },
  { title: 'The Rainbow Tower', layers: ['rainbow', 'cotton', 'clouds_sp'], ice: 'swirl', side: 'sprinkles', top: 'bow' },
  { title: 'Dragon\'s Volcano', layers: ['chocolate', 'orange', 'redvelvet'], ice: 'swirl_sunset', side: 'drops', top: 'candle' },
  { title: 'Royal Honeycomb', layers: ['honey', 'lemon', 'banana'], ice: 'swirl_gold', side: 'lace', top: 'crown_t' },
  { title: 'Summer Picnic', layers: ['melon', 'strawberry', 'lemon'], ice: 'pink', side: 'berries_s', top: 'strawb' },
  { title: 'Fairy Floss Dream', layers: ['cotton', 'polka', 'hearts_sp'], ice: 'swirl_cotton', side: 'bows', top: 'marsh' },
  { title: 'Woodland Tea Party', layers: ['ginger', 'toffee', 'pistachio'], ice: 'cream', side: 'flowers_s', top: 'mushroom_t' },
  { title: 'Ocean Splash', layers: ['blueberry', 'clouds_sp'], ice: 'swirl_ocean', side: 'pearls', top: 'shell_t' },
  { title: 'Jungle Safari', layers: ['zebra', 'tiger', 'banana'], ice: 'caramel', side: 'wafers', top: 'dino_t' },
  { title: 'Berry Jubilee', layers: ['raspberry', 'cherry', 'blueberry'], ice: 'swirl_berry', side: 'ribbon', top: 'berry' },
  { title: 'Midnight Party', layers: ['midnight', 'confetti', 'chocolate'], ice: 'night', side: 'bunting', top: 'sparkler' },
  { title: 'Beehive Bonanza', layers: ['honey', 'mango', 'vanilla'], ice: 'honey_i', side: 'zig_s', top: 'bee_t' },
  { title: 'Matcha Garden', layers: ['matcha', 'pistachio', 'coconut'], ice: 'matcha_i', side: 'leaves', top: 'flower' },
  { title: 'Chocoholic Mountain', layers: ['chocolate', 'marble', 'neapolitan'], ice: 'choc', side: 'drops', top: 'waferroll' },
  { title: 'Polka Dot Carnival', layers: ['polka', 'checks', 'confetti'], ice: 'bubblegum', side: 'stripes_s', top: 'lolly' },
  { title: 'Cloud Nine Crunch', layers: ['clouds_sp', 'coconut'], ice: 'white', side: 'clouds_s', top: 'cloud_t' },
  { title: 'Ruby Crown Gateau', layers: ['redvelvet', 'cherry', 'vanilla'], ice: 'crimson', side: 'gems', top: 'cherry' },
  { title: 'Sweet Shop Special', layers: ['strawberry', 'mint', 'lemon'], ice: 'rose', side: 'buttons_s', top: 'gummybear' },
  { title: 'Space Explorer', layers: ['galaxy', 'midnight'], ice: 'sky2', side: 'stars_s', top: 'rocket_t' },
  { title: 'Cosy Fireside', layers: ['ginger', 'toffee', 'chocolate'], ice: 'mocha', side: 'wafers', top: 'marshmallow' },
  { title: 'Sunny Citrus', layers: ['orange', 'lemon', 'mango'], ice: 'mango_i', side: 'lace', top: 'sun_t' },
  { title: 'Parisian Treat', layers: ['lavender', 'raspberry', 'vanilla'], ice: 'lilac', side: 'pearls', top: 'macaron' },
  { title: 'Cat Cafe Classic', layers: ['peachsp', 'vanilla', 'marble'], ice: 'peach', side: 'hearts', top: 'cat_t' },
];
