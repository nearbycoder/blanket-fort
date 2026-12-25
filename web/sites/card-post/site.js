import { h, $, $$, ready, stage, button, modal, keep, open, save, api, sound, toast, oops, rnd, pick, clamp, calm, beforeSleep } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks, picture, stamp } from '/shared/scenery.js';
import { bunny, icon } from '/shared/art.js';
import { ART, SPINS, SKIES, OCC, OCC_CATS, ART_CATS, SKY_CATS, ART_CAT_OF, SKY_CAT_OF, HIDERS, GREETINGS, MESSAGES, SECRETS } from './art.js';

const me = await ready, mine = me?.bunny ?? { fluff: '#ffd0e4', ears: 'up' }, main = $('#main'), fx = sparks(), D = 230, DEEP = [34, 98, 158], INK = '#22324a';
const COVERS = [
  '#ffd84a', '#ff9ac0', '#c8f0b0', '#8fdcf7', '#ffb27a', '#d9282f', '#2f8f4e', '#2f5fc4', '#7a5bd0', '#0f5f66', '#26246b', '#fff6ea',
  '#ff6f61', '#ffe9b8', '#f5b8f0', '#5fc9b0', '#e0368a', '#ff8a2e', '#9a6234', '#5a2a8a', '#24a7d8', '#8ad04a', '#1d2350', '#d8e2f5',
];
const CONFETTI = {
  mix: ['Paper bits', ['dot', 'star', 'square'], null],
  hearts: ['Hearts', ['heart'], ['#ff4f78', '#ffb3d6', '#fff']],
  stars: ['Stars', ['star'], ['#ffd84a', '#fff3b0', '#fff']],
  snow: ['Snow', ['dot', 'ring'], ['#ffffff', '#dff4ff', '#bfeaff']],
  petals: ['Petals', ['dot', 'heart'], ['#ff9ac0', '#ff8a1e', '#ffe27a', '#8fd66a']],
  music: ['Music notes', ['note'], ['#ff4f78', '#ffd84a', '#4fb6e8', '#b98af0']],
  bubbles: ['Bubbles', ['ring', 'dot'], ['#8fdcf7', '#dff6ff', '#ffb3d6', '#fff']],
  clouds: ['Little clouds', ['cloud', 'dot'], ['#ffffff', '#e6f6ff', '#ffeef8']],
  autumn: ['Autumn', ['dot', 'square', 'heart'], ['#e2503a', '#ff8a2e', '#ffd23a', '#9a6234']],
  spring: ['Spring bloom', ['dot', 'star', 'heart'], ['#8fd66a', '#ff9ac0', '#ffe27a', '#b98af0']],
  fireworks: ['Fireworks', ['star', 'ring', 'dot'], ['#ff4f78', '#ffd84a', '#4fb6e8', '#fff']],
  buttons: ['Craft buttons', ['button', 'dot'], ['#ff6f61', '#ffd84a', '#5fc9b0', '#b98af0']],
  gold: ['Gold shimmer', ['star', 'dot', 'ring'], ['#ffd23a', '#ffe98a', '#fff6cc', '#ff9a2e']],
  ocean: ['Sea spray', ['ring', 'dot', 'star'], ['#24a7d8', '#8fdcf7', '#5fc9b0', '#fff']],
  rainbow: ['Rainbow', ['dot', 'star', 'heart', 'square'], ['#ff5c5c', '#ff9a2e', '#ffd84a', '#6fc05a', '#4fb6e8', '#b98af0']],
  school: ['Doodles', ['pencil', 'star', 'dot'], ['#ffd23a', '#4fb6e8', '#ff6f61', '#6fc05a']],
  berry: ['Berry pop', ['dot', 'heart', 'ring'], ['#e0368a', '#ff7ab0', '#ffd84a', '#fff']],
  none: ['None', [], null],
};
const COVER_STYLES = [
  ['ring', 'Spots'], ['rays', 'Sunbeams'], ['stripes', 'Stripes'], ['many', 'Lots of them'],
  ['checks', 'Gingham'], ['waves', 'Waves'], ['stars', 'Starlight'], ['hearts', 'Hearts'],
  ['scallops', 'Scallops'], ['zig', 'Zigzag'], ['diamond', 'Diamonds'], ['confetti', 'Confetti'],
  ['plaid', 'Tartan'], ['rings', 'Bubbles'], ['none', 'Plain'],
];

ART.me = ['You', bunny(mine)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const box = (s, b = '0 0 100 100') => (s.startsWith('<svg') ? s : `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${b}">${s}</svg>`);
const art = (k) => box(ART[k]?.[1] ?? ART.star[1]);
const at = (svg, x, y, w, hh = w) => svg.replace('<svg ', `<svg x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${hh.toFixed(1)}" `);
const cap = (row, s) => clamp(s, 34, D - DEEP[row] - 4);
const star5 = (cx, cy, r) => { let d = ''; for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, R = i % 2 ? r * .46 : r; d += `${i ? 'L' : 'M'}${(cx + Math.cos(a) * R).toFixed(1)} ${(cy + Math.sin(a) * R).toFixed(1)}`; } return d + 'z'; };

// a card is { occ, sky, turn, greet, to, msg, from, hide, secret, bits, cover: { pic, a, b, style }, things: [{ a, r, x, s, f }] }
const fromOcc = (k) => {
  const o = OCC[k] ?? OCC.birthday;
  const bits = o.bits ?? (k === 'christmas' ? 'snow' : ['sorry', 'because'].includes(k) ? 'hearts' : ['thanks', 'easter', 'diwali', 'dead', 'nowruz'].includes(k) ? 'petals' : ['eid', 'hanukkah', 'moon'].includes(k) ? 'stars' : 'mix');
  return { occ: k, sky: o.sky, turn: o.turn, greet: o.greet, to: '', msg: o.msg, from: '', hide: o.hide, secret: o.secret, bits, cover: { pic: o.cover, a: o.cols[0], b: o.cols[1], style: pick(['ring', 'many', 'rays', 'stripes', 'stars', 'waves', 'checks', 'scallops']) }, things: o.rows.flatMap((row, r) => row.map(([a, x, s]) => ({ a, r, x, s: cap(r, s), f: 0 }))) };
};
let C, made = { id: null, title: '', shared: false };
const old = await save.get('draft', null);
if (old?.C?.things && SKIES[old.C.sky]) ({ C, made } = old); else C = fromOcc('birthday');
let past = [], tab = 'occ', sel = -1, t = 0, W = 0, H = 0;
let occCat = 'all', thingCat = 'all', coverCat = 'all', skyCat = 'all', greetCat = 'Warm', msgCat = 'Warm';
const draft = () => { clearTimeout(draft.t); draft.t = setTimeout(putDraft, 900); }, putDraft = () => save.set('draft', { C, made }); beforeSleep(putDraft);
const mark = () => { past.push(JSON.stringify(C)); if (past.length > 80) past.shift(); };
const edit = (fn, noise = 'piece-place', wide = true) => { mark(); fn(); sfx(noise); if (wide) wantOpen(); build(); ui(); draft(); };

// ---------- flat drawings: the walls, the cover, and the whole card for paper and the backpack
const letters = (s, x, y, max, size, fill, line) => { const z = Math.min(size, max / (Math.max(1, s.length) * .57)); return `<text x="${x}" y="${y}" font-family="'Bagel Fat One',Andika,sans-serif" font-size="${z.toFixed(1)}" text-anchor="middle" dominant-baseline="central" fill="${fill}" ${line ? `stroke="${line}" stroke-width="${(z * .24).toFixed(1)}" stroke-linejoin="round" paint-order="stroke"` : ''}>${esc(s)}</text>`; };
const wall = (k, u) => { const [, a, b, , x] = SKIES[k] ?? SKIES.day; return `<defs><linearGradient id="${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="340" height="230" fill="url(#${u})"/>${x}`; };
const arc = (s) => { const z = Math.min(33, 300 / (Math.max(1, s.length) * .55)); return `<path id="arc" d="M14 62Q170 6 326 62" fill="none"/><text font-family="'Bagel Fat One',Andika,sans-serif" font-size="${z.toFixed(1)}" fill="#fff" stroke="${INK}" stroke-width="${(z * .24).toFixed(1)}" stroke-linejoin="round" paint-order="stroke" text-anchor="middle"><textPath href="#arc" startOffset="50%">${esc(s)}</textPath></text>`; };
const wrap = (s, n) => { const out = ['']; for (const w of String(s).split(/\s+/)) { if ((out.at(-1) + ' ' + w).length > n && out.at(-1)) out.push(w); else out[out.length - 1] = `${out.at(-1)} ${w}`.trim(); } return out; };
const note = (w, hh, big = 19) => { const ls = wrap(C.msg, Math.floor(w / (big * .52))).slice(0, 7), gap = big * 1.32, y0 = hh / 2 - (ls.length - 1) * gap / 2, T = (s, x, y, a = 'middle', z = big, f = "'Andika',sans-serif") => `<text x="${x}" y="${y}" font-family="${f}" font-size="${z}" text-anchor="${a}" fill="${INK}">${esc(s)}</text>`; return `${C.to ? T(`Dear ${C.to},`, 26, y0 - gap * 1.4, 'start', big * 1.15, "'Bagel Fat One',Andika") : ''}${ls.map((l, i) => T(l, w / 2, y0 + i * gap)).join('')}${C.from ? T(`Love from ${C.from}`, w - 26, y0 + ls.length * gap + 8, 'end', big * 1.1, "'Bagel Fat One',Andika") : ''}`; };
function floorArt() { const g = (SKIES[C.sky] ?? SKIES.day)[3]; return `<svg viewBox="0 0 340 230"><rect width="340" height="230" fill="#fffaf0"/><rect width="340" height="230" fill="${g}" opacity=".3"/><rect x="9" y="9" width="322" height="212" rx="9" fill="none" stroke="${g}" stroke-width="3" stroke-dasharray="1 9" stroke-linecap="round"/><g>${note(340, 230)}</g></svg>`; }
function coverArt(w = 340, hh = 230) {
  const { pic, a, b, style } = C.cover, m = Math.min(w, hh), cy = hh * .44; let g = '';
  if (style === 'rays') for (let i = 0; i < 12; i++) g += `<path d="M${w / 2} ${cy}L${(w / 2 + Math.cos(i * .5236) * 440).toFixed(1)} ${(cy + Math.sin(i * .5236) * 440).toFixed(1)}L${(w / 2 + Math.cos(i * .5236 + .26) * 440).toFixed(1)} ${(cy + Math.sin(i * .5236 + .26) * 440).toFixed(1)}z" fill="${b}" opacity=".55"/>`;
  if (style === 'stripes') for (let i = 0; i < w / 34; i++) g += `<path d="M${i * 34} 0h17v${hh}h-17z" fill="${b}" opacity=".45"/>`;
  if (style === 'many') for (let y = 0, j = 0; y < hh; y += 52, j++) for (let x = (j % 2) * 32 - 20; x < w; x += 64) g += `<g opacity=".6">${at(art(pic), x, y, 38)}</g>`;
  if (style === 'ring') for (let i = 0; i < 60; i++) g += `<circle cx="${(i * 83) % w}" cy="${(i * 59) % hh}" r="${4 + i % 3 * 3}" fill="${b}" opacity=".5"/>`;
  if (style === 'checks') { for (let x = 0; x < w; x += 36) g += `<rect x="${x}" y="0" width="18" height="${hh}" fill="${b}" opacity=".28"/>`; for (let y = 0; y < hh; y += 36) g += `<rect x="0" y="${y}" width="${w}" height="18" fill="${b}" opacity=".28"/>`; }
  if (style === 'waves') for (let y = 16; y < hh; y += 34) { let d = `M-10 ${y}`; for (let x = 0; x <= w + 40; x += 40) d += `q10 -12 20 0t20 0`; g += `<path d="${d}" fill="none" stroke="${b}" stroke-width="6" opacity=".48"/>`; }
  if (style === 'stars') for (let i = 0; i < 36; i++) g += `<path d="${star5((i * 79 + 17) % w, (i * 53 + 13) % hh, 7 + (i % 3) * 3)}" fill="${b}" opacity=".52"/>`;
  if (style === 'hearts') for (let i = 0; i < 32; i++) { const hx = (i * 83 + 22) % w, hy = (i * 61 + 18) % hh; g += `<path d="M${hx} ${hy + 7}C${hx - 14} ${hy - 3} ${hx - 6} ${hy - 13} ${hx} ${hy - 5} ${hx + 6} ${hy - 13} ${hx + 14} ${hy - 3} ${hx} ${hy + 7}z" fill="${b}" opacity=".48"/>`; }
  if (style === 'scallops') for (let y = 26, r = 0; y < hh + 26; y += 26, r++) for (let x = (r % 2) * 24 - 24; x < w + 24; x += 48) g += `<path d="M${x} ${y}a24 24 0 0 1 48 0" fill="none" stroke="${b}" stroke-width="5" opacity=".45"/>`;
  if (style === 'zig') for (let y = 14; y < hh + 20; y += 32) { let d = `M-20 ${y}`; for (let x = 0; x <= w + 40; x += 32) d += `l16 -12l16 12`; g += `<path d="${d}" fill="none" stroke="${b}" stroke-width="6" stroke-linejoin="round" opacity=".45"/>`; }
  if (style === 'diamond') for (let y = 0, r = 0; y < hh + 36; y += 36, r++) for (let x = (r % 2) * 24 - 12; x < w + 24; x += 48) g += `<path d="M${x} ${y - 14}l14 14-14 14-14-14z" fill="${b}" opacity=".42"/>`;
  if (style === 'confetti') for (let i = 0; i < 48; i++) { const cx = (i * 71 + 13) % w, cy = (i * 53 + 11) % hh; g += `<rect x="${cx}" y="${cy}" width="12" height="6" rx="2" fill="${b}" opacity=".55" transform="rotate(${(i * 37) % 180} ${cx} ${cy})"/>`; }
  if (style === 'plaid') { for (let x = 0; x < w; x += 56) g += `<rect x="${x}" y="0" width="22" height="${hh}" fill="${b}" opacity=".26"/><rect x="${x + 28}" y="0" width="5" height="${hh}" fill="${b}" opacity=".42"/>`; for (let y = 0; y < hh; y += 56) g += `<rect x="0" y="${y}" width="${w}" height="22" fill="${b}" opacity=".26"/><rect x="0" y="${y + 28}" width="${w}" height="5" fill="${b}" opacity=".42"/>`; }
  if (style === 'rings') for (let i = 0; i < 34; i++) g += `<circle cx="${(i * 89 + 19) % w}" cy="${(i * 61 + 15) % hh}" r="${8 + (i % 4) * 4}" fill="none" stroke="${b}" stroke-width="3.5" opacity=".48"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${hh}"><rect width="${w}" height="${hh}" fill="${a}"/>${g}<circle cx="${w / 2}" cy="${cy}" r="${m * .34}" fill="#fff"/><circle cx="${w / 2}" cy="${cy}" r="${m * .315}" fill="none" stroke="${b}" stroke-width="4" stroke-dasharray="1 8" stroke-linecap="round"/>${at(art(pic), w / 2 - m * .22, cy - m * .23, m * .44)}<rect x="8" y="8" width="${w - 16}" height="${hh - 16}" rx="10" fill="none" stroke="#fff" stroke-width="4"/>${letters(C.greet, w / 2, hh - (hh > w ? 62 : 34), w - 50, 32, '#fff', INK)}</svg>`;
}
const turfD = (r) => { let d = 'M0 24'; for (let i = 0; i <= 17; i++) d += `Q${i * 20 - 10} ${r % 2 ? -2 : 6} ${i * 20} ${(i + r) % 2 ? 10 : 5}`; return d + 'V24z'; }, shade = (r) => ['#0000002e', '#00000014', '#0000'][r], turf = (r) => `<svg class="turf" viewBox="0 0 340 24"><path d="${turfD(r)}" fill="${(SKIES[C.sky] ?? SKIES.day)[3]}"/><path d="${turfD(r)}" fill="${shade(r)}"/></svg>`;
function flat(w = 340, hh = 280) { const down = hh - 280, gcol = (SKIES[C.sky] ?? SKIES.day)[3]; let s = `<g transform="scale(1 ${(228 + down) / 228})">${wall(C.sky, 'flatsky')}</g><rect y="${228 + down}" width="340" height="60" fill="${gcol}"/>`; if (SPINS[C.turn]) s += at(box(SPINS[C.turn][1]), 118, 58 + down * .45, 104); for (let r = 0; r < 3; r++) { const y = 206 + down + r * 34; for (const q of C.things.filter((q) => q.r === r)) s += q.f ? `<g transform="translate(${2 * q.x} 0) scale(-1 1)">${at(art(q.a), q.x - q.s / 2, y - q.s, q.s)}</g>` : at(art(q.a), q.x - q.s / 2, y - q.s, q.s); s += `<g transform="translate(0 ${y - 20})"><path d="${turfD(r)}V44H0z" fill="${gcol}"/><path d="${turfD(r)}" fill="${shade(r)}"/></g>`; } return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${hh}">${s}<g transform="translate(0 ${down * .16})">${arc(C.greet)}</g></svg>`; }
let fonts; const b64 = async (f) => { const a = new Uint8Array(await (await fetch(`/shared/fonts/${f}`)).arrayBuffer()); let s = ''; for (let i = 0; i < a.length; i += 8192) s += String.fromCharCode(...a.subarray(i, i + 8192)); return btoa(s); };
async function thumb() { fonts ??= b64('bagel-fat-one-latin-400-normal.woff2'); const i = new Image(); i.src = 'data:image/svg+xml,' + encodeURIComponent(flat().replace('<svg ', '<svg width="340" height="280" ').replace('<defs>', `<style>@font-face{font-family:'Bagel Fat One';src:url(data:font/woff2;base64,${await fonts})}</style><defs>`)); await i.decode(); await new Promise((r) => setTimeout(r, 30)); const c = h('canvas', { width: 340, height: 280 }); c.getContext('2d').drawImage(i, 0, 0); return c.toDataURL('image/webp', .88); }

// ---------- the card in space: every layer leans exactly as much as the back does, which is how real pop-ups fold flat
const shop = h('div', { class: 'shop' }), view = h('div', { class: 'view' }), world = h('div', { class: 'world' }), over = h('canvas', { class: 'over' }), acts = h('div', { class: 'acts' }), picks = h('div', { class: 'pick', hidden: true }), tabs = h('div', { class: 'tabs' }), body = h('div', { class: 'body' }), panel = h('div', { class: 'panel' }, tabs, body), paper = h('div', { class: 'paper' }), sheet = h('style', '@page{size:A4 portrait;margin:0}'); view.append(world); shop.append(view, over, acts, picks, panel); main.append(shop); document.body.append(paper); document.head.append(sheet);
let ang = -90, angV = 0, goal = -90, reading = false, cam = { x: -62, y: 0, z: -190, ty: -110 }, look = { x: 0, y: 0 }, pull = 0, pullTo = 0, parts = {}, posted = 0, popped = false;
function build() {
  const hideS = 108, gcol = (SKIES[C.sky] ?? SKIES.day)[3], floor = h('div', { class: 'pan floor', svg: floorArt() }), wing = h('div', { class: 'wing' }, h('div', { class: 'pan inside', svg: `<svg viewBox="0 0 340 230">${wall(C.sky, 'sky')}${arc(C.greet)}</svg>` }), h('div', { class: 'pan cover', svg: coverArt() }), SPINS[C.turn] && h('div', { class: 'turner', style: 'top:-172px;transform:translateZ(5px)', svg: box(SPINS[C.turn][1]) })), rows = [0, 1, 2].map((r) => h('div', { class: 'layer' }, h('div', { style: 'position:absolute;left:0;bottom:0;width:340px;height:24px', svg: turf(r) }), C.things.map((q, i) => q.r === r && h('div', { class: `thing${i === sel ? ' on' : ''}`, 'data-i': i, style: `left:${q.x - q.s / 2}px;bottom:6px;width:${q.s}px;height:${q.s}px;${q.f ? 'transform:scaleX(-1)' : ''}` }, h('div', { style: `animation-delay:${-(i * .7)}s`, svg: art(q.a) }))))), struts = [0, 1, 2].map((r) => h('div', { class: 'strut', style: `left:${[-90, 70, -12][r]}px;height:${DEEP[r]}px;--g:${gcol}` }));
  const hider = h('div', { class: 'layer' }, h('div', { class: 'hide', style: `left:226px;bottom:0;width:${hideS}px;height:${hideS + 10}px` }, h('div', { svg: C.hide ? art(C.hide) : '' })), C.secret && h('div', { class: 'hush', style: `right:8px;bottom:${hideS + 10}px` }, C.secret)), handle = h('button', { type: 'button', class: 'tab', 'aria-label': 'Pull the tab', svg: icon.next }); world.replaceChildren(floor, ...struts, ...(C.hide ? [handle, hider] : []), ...rows, wing); parts = { floor, wing, rows, struts, hider, handle: C.hide ? handle : null, turner: $('.turner', wing) }; if (C.hide) grip(handle); pose(true);
}
let last = ''; function pose(force) {
  const key = `${ang.toFixed(2)},${pull.toFixed(3)}`; world.style.transform = `translateY(${cam.ty.toFixed(1)}px) translateZ(${cam.z.toFixed(1)}px) rotateX(${cam.x.toFixed(2)}deg) rotateY(${cam.y.toFixed(2)}deg)`; if (key === last && !force) return; last = key; const shut = ang < -88.5, T = (z) => `translateZ(${z}px) rotateX(${ang.toFixed(2)}deg)`; parts.wing.style.transform = `rotateX(${ang.toFixed(2)}deg)`; parts.rows.forEach((el, r) => { el.style.transform = T(DEEP[r]); el.style.visibility = shut ? 'hidden' : ''; }); parts.struts.forEach((el, r) => { const y = 13; el.style.transform = `rotateX(${ang.toFixed(2)}deg) translateY(${-y}px) rotateX(${(-ang).toFixed(2)}deg) rotateX(-90deg) scaleY(-1)`; el.style.transformOrigin = '50% 0'; el.style.visibility = shut ? 'hidden' : ''; });
  if (parts.turner) parts.turner.style.visibility = shut ? 'hidden' : ''; if (parts.handle) { parts.hider.style.transform = T(66); parts.hider.style.visibility = shut ? 'hidden' : ''; parts.handle.style.visibility = shut ? 'hidden' : ''; $('.hide div', parts.hider).style.transform = `translateY(${((1 - pull) * 88).toFixed(1)}%) rotate(${(Math.sin(pull * 9) * 5).toFixed(1)}deg)`; const s = $('.hush', parts.hider); if (s) { const v = clamp((pull - .75) * 4, 0, 1); s.style.transform = `scale(${v.toFixed(2)}) rotate(-4deg)`; } parts.handle.style.transform = `translate(${(160 + pull * 34).toFixed(1)}px,-1px) translateZ(62px) rotateX(-90deg) scaleY(-1)`; parts.handle.style.transformOrigin = '0 0'; }
}
const wantOpen = () => { if (goal !== 0) openIt(); }, openIt = () => { goal = 0; popped = false; reading = false; sfx('page'); setTimeout(() => sfx('boing', { vol: .6 }), 260); }, shutIt = () => { goal = -90; reading = false; pullTo = 0; sel = -1; sfx('page', { rate: .8 }); };
function centre() { const s = W < 760 ? 0 : 390, r = view.getBoundingClientRect(), q = shop.getBoundingClientRect(); return [r.left - q.left + r.width / 2, r.top - q.top + r.height / 2, s]; }
function burst() { const [, shapes, colours] = CONFETTI[C.bits] ?? CONFETTI.mix; if (!shapes.length) return; const [x, y] = centre(); for (let i = 0; i < 5; i++) setTimeout(() => fx.burst(x + rnd(-120, 120), y - 20, { n: 26, shapes, colours: colours ?? ['#ff6f61', '#ffd84a', '#4fb6e8', '#8fd66a', '#b98af0', '#fff'], speed: 460, size: 8, life: 1.7, gravity: 360 }), i * 90); }
function grip(el) { let x0 = 0, p0 = 0, moved = 0, on = false; el.addEventListener('pointerdown', (e) => { e.stopPropagation(); on = true; moved = 0; x0 = e.clientX; p0 = pullTo; el.setPointerCapture(e.pointerId); sfx('stitch'); }); el.addEventListener('pointermove', (e) => { if (!on) return; const d = e.clientX - x0; moved = Math.max(moved, Math.abs(d)); pullTo = clamp(p0 + d / 70, 0, 1); }); el.addEventListener('pointerup', () => { if (!on) return; on = false; if (moved < 6) pullTo = p0 > .5 ? 0 : 1; else pullTo = pullTo > .45 ? 1 : 0; sfx(pullTo ? 'boing' : 'whoosh'); if (pullTo) { const r = el.getBoundingClientRect(); fx.burst(r.left - 60, r.top - 58 - 90, { n: 18, shapes: ['star', 'heart'] }); setTimeout(() => sfx('giggle', { vol: .6 }), 200); } }); el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pullTo = pullTo > .5 ? 0 : 1; sfx('boing'); } }); }

// ---------- picking things up inside the card
let held = null; view.addEventListener('pointerdown', (e) => { const el = e.target.closest('.thing'); e.preventDefault(); if (goal !== 0) return openIt(); if (reading) { reading = false; sfx('whoosh'); return ui(); } if (el) { sel = +el.dataset.i; mark(); held = { x: e.clientX, x0: C.things[sel].x, el, moved: false }; view.setPointerCapture(e.pointerId); sfx('pop'); $$('.thing', world).forEach((q) => q.classList.toggle('on', q === el)); ui(); } else if (e.target.closest('.floor')) { reading = true; sel = -1; sfx('page'); ui(); } else { if (sel >= 0) { sel = -1; build(); } ui(); spinY = { x: e.clientX, y0: look.y }; view.setPointerCapture(e.pointerId); } }); let spinY = null;
view.addEventListener('pointermove', (e) => { if (held) { const d = (e.clientX - held.x) / scale(); if (Math.abs(d) > 2) held.moved = true; const q = C.things[sel]; q.x = Math.round(clamp(held.x0 + d, q.s * .2, 340 - q.s * .2)); held.el.style.left = `${q.x - q.s / 2}px`; } else if (spinY) look.y = clamp(spinY.y0 + (e.clientX - spinY.x) * .3, -46, 46); else { const r = shop.getBoundingClientRect(); look.y = clamp(((e.clientX - r.left - (W + (W < 760 ? 0 : 390)) / 2) / W) * 34, -18, 18); } }); for (const n of ['pointerup', 'pointercancel']) view.addEventListener(n, () => { if (held) { if (held.moved) { sfx('piece-place'); draft(); } else past.pop(); held = null; } if (spinY) { spinY = null; look.y = 0; } });
const scale = () => (W < 760 ? Math.min(W / 468, H * .5 / 340) : Math.min((W - 430) / 490, (H - 110) / 420, 1.75)) * .98;
const nudge = (fn, noise) => edit(() => { const q = C.things[sel]; if (q) fn(q); }, noise);
function pickBar() { picks.hidden = reading || sel < 0 || !C.things[sel] || goal !== 0; if (picks.hidden) return; const svg = (d) => `<svg viewBox="0 0 28 28">${d}</svg>`, A = (d) => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`; picks.replaceChildren(...[['Further back', svg(A('M6 16l8-9 8 9M14 8v14')), () => nudge((q) => { q.r = Math.max(0, q.r - 1); }, 'whoosh')], ['Nearer', svg(A('M6 12l8 9 8-9M14 20V6')), () => nudge((q) => { q.r = Math.min(2, q.r + 1); q.s = cap(q.r, q.s); }, 'whoosh')], ['Smaller', svg('<circle cx="14" cy="14" r="5" fill="currentColor"/>'), () => nudge((q) => { q.s = cap(q.r, Math.round(q.s * .85)); }, 'pop')], ['Bigger', svg('<circle cx="14" cy="14" r="12" fill="currentColor"/>'), () => { const q = C.things[sel]; if (cap(q.r, q.s * 1.18) <= q.s) return toast('Any taller and the card would not shut. Move it further back.'); nudge((v) => { v.s = cap(v.r, Math.round(v.s * 1.18)); }, 'pop'); }], ['Turn it round', svg(A('M12 7L5 14l7 7M16 7l7 7-7 7')), () => nudge((q) => { q.f = q.f ? 0 : 1; }, 'swoosh-in')], ['Take it out', icon.bin, () => { edit(() => { C.things.splice(sel, 1); sel = -1; }, 'snip'); }]].map(([l, s, f]) => h('button', { type: 'button', title: l, 'aria-label': l, svg: s, onclick: f }))); }

// ---------- the shelves of choices
const TABS = { occ: ['Card', '<rect x="8" y="10" width="32" height="28" rx="4" fill="#ffd84a"/><path d="M24 31c-14-9-7-20 0-12 7-8 14 3 0 12z" fill="#ff4f78"/>'], things: ['Pop-ups', '<path d="M4 40l7-10h26l7 10z" fill="#8fd66a"/><path d="M14 36V18l10-9 10 9v18z" fill="#ff6f61"/><path d="M20 36V26h8v10z" fill="#fff"/>'], back: ['Back', '<rect x="6" y="8" width="36" height="32" rx="4" fill="#4fb6e8"/><circle cx="32" cy="18" r="5" fill="#ffd84a"/><path d="M6 40q10-14 18-6t18-4v6q0 4-4 4z" fill="#5fb553"/>'], magic: ['Magic', '<path d="M8 42L30 20" stroke="#b98af0" stroke-width="6" stroke-linecap="round"/><path d="M33 5l3 8 8 1-6 5 2 9-7-5-7 5 2-9-6-5 8-1z" fill="#ffd84a"/>'], cover: ['Cover', '<path d="M10 6h24q6 0 6 6v30H10z" fill="#ff9ac0"/><path d="M10 6h6v36h-6z" fill="#d9608c"/><path d="M28 16l3 6 6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1z" fill="#fff"/>'], words: ['Words', '<rect x="5" y="9" width="38" height="30" rx="4" fill="#fff"/><path d="M11 18h26M11 25h26M11 32h15" stroke="#22324a" stroke-width="3.5" stroke-linecap="round"/>'] };
const opts = (list, on, pic_, go, cls = '', cell = '') => h('div', { class: `grid ${cls}` }, list.map(([k, l]) => h('button', { type: 'button', class: cell, title: l, 'aria-label': l, 'aria-pressed': String(k === on), svg: pic_?.(k), onclick: () => go(k) }, cell ? h('span', l) : null)));
const tray = (node, cls = '') => h('div', { class: `tray ${cls}` }, node);
const catBar = (cats, on, go) => h('div', { class: 'catbar' }, cats.map(([k, l]) => h('button', { type: 'button', 'aria-pressed': String(k === on), onclick: () => { sfx('tap', { vol: .45 }); go(k); ui(); } }, l)));
const sw = (on, go) => h('div', { class: 'sw' }, COVERS.map((c) => h('button', { type: 'button', style: `--c:${c}`, 'aria-label': `Colour ${c}`, 'aria-pressed': String(c === on), onclick: () => go(c) })));
const H3 = (s) => h('h3', s), all = (o) => Object.entries(o).map(([k, v]) => [k, v[0] ?? v.name]);
const noneArt = box('<circle cx="50" cy="50" r="34" fill="none" stroke="#7aa8a0" stroke-width="9"/><path d="M26 74L74 26" stroke="#7aa8a0" stroke-width="9"/>');
const artList = (cat) => all(ART).filter(([k]) => cat === 'all' || (ART_CAT_OF[k] ?? 'craft') === cat).sort((a, b) => fits(b[0]) - fits(a[0]));
const skyList = (cat) => all(SKIES).filter(([k]) => cat === 'all' || (SKY_CAT_OF[k] ?? 'nature') === cat);
const occList = (cat) => all(OCC).filter(([k]) => cat === 'all' || (OCC[k].cat ?? (OCC[k].fest ? 'festivals' : 'daily')) === cat);

function choose(k) { mark(); const words = { to: C.to, from: C.from }; C = { ...fromOcc(k), ...words }; made = { id: null, title: '', shared: false }; sel = -1; pull = pullTo = 0; ang = -90; angV = 0; build(); openIt(); sfx('magic'); ui(); draft(); }
function ui() {
  const top = body.scrollTop, isOpen = goal === 0;
  acts.replaceChildren(...[button(isOpen ? 'Shut it' : 'Open it', () => { if (isOpen) shutIt(); else openIt(); ui(); }), isOpen && button(reading ? 'Look up' : 'Read it', () => { reading = !reading; sfx('page'); ui(); }, { class: 'btn dim' }), button('Surprise me', surprise, { class: 'btn dim' }), button('Undo', undo, { class: 'btn dim' }), button('Post it', post, { class: 'btn dim' }), button('Keep', () => keepIt(false), { class: 'btn dim' }), button('Print', printing, { class: 'btn dim' }), button('Open', async () => { const r = await open('popcard'); if (r) load(r); }, { class: 'btn dim', 'aria-label': 'Open a card you kept' })].filter(Boolean));
  acts.lastChild.textContent = 'My cards';
  tabs.replaceChildren(...Object.entries(TABS).map(([k, [l, i]]) => h('button', { type: 'button', 'aria-label': l, 'aria-pressed': String(k === tab), svg: `<svg viewBox="0 0 48 48">${i}</svg>`, onclick: () => { tab = k; sfx('flip-card', { vol: .5 }); body.scrollTop = 0; if (k === 'cover' && goal === 0) shutIt(); if (k !== 'cover' && k !== 'occ') wantOpen(); if (k === 'words') reading = true; else reading = false; ui(); } }, h('span', l))));
  body.replaceChildren(...{
    occ: () => {
      const items = occList(occCat);
      return [
        H3('What is it for?'),
        catBar(OCC_CATS, occCat, (k) => { occCat = k; body.scrollTop = 0; }),
        OCC[C.occ]?.fact && h('p', { class: 'fact' }, OCC[C.occ].fact),
        ...(occCat === 'all'
          ? [opts(items.filter(([k]) => !OCC[k].fest), C.occ, (k) => art(OCC[k].cover), choose, '', 'occ'), H3('World Festivals'), opts(items.filter(([k]) => OCC[k].fest), C.occ, (k) => art(OCC[k].cover), choose, '', 'occ')]
          : [opts(items, C.occ, (k) => art(OCC[k].cover), choose, '', 'occ')]),
      ];
    },
    things: () => [
      H3('Tap to stand it up'),
      h('p', 'Then drag it along inside the card.'),
      catBar(ART_CATS, thingCat, (k) => { thingCat = k; body.scrollTop = 0; }),
      opts(artList(thingCat), null, art, (k) => { if (C.things.length >= 16) return toast('Sixteen things is a very full card. Take one out first.'); edit(() => { const n = [0, 1, 2].map((r) => C.things.filter((q) => q.r === r).length), r = n.indexOf(Math.min(...n)); C.things.push({ a: k, r, x: Math.round(rnd(50, 290)), s: cap(r, [120, 92, 60][r]), f: 0 }); sel = C.things.length - 1; }, 'boing'); }, 'four'),
    ],
    back: () => [
      H3('Behind it all'),
      catBar(SKY_CATS, skyCat, (k) => { skyCat = k; body.scrollTop = 0; }),
      opts(skyList(skyCat), C.sky, (k) => `<svg viewBox="0 0 340 230">${wall(k, 'w' + k)}</svg>`, (k) => edit(() => { C.sky = k; }, 'page'), '', 'sky'),
    ],
    magic: () => [
      H3('Something that spins'),
      tray(opts([...all(SPINS), ['none', 'Nothing']], C.turn, (k) => (k === 'none' ? noneArt : box(SPINS[k][1])), (k) => edit(() => { C.turn = k; }, 'gears'), 'four')),
      H3('Who hides behind the tab?'),
      tray(opts([...HIDERS.filter((k) => ART[k]).map((k) => [k, ART[k][0]]), ['', 'Nobody']], C.hide, (k) => (k ? art(k) : noneArt), (k) => { edit(() => { C.hide = k; }, 'pop'); pull = 0; pullTo = 1; }, 'four')),
      field('secret', 'What do they say?', 22),
      tray(h('div', { class: 'chips' }, SECRETS.map((w) => h('button', { type: 'button', 'aria-pressed': String(w === C.secret), onclick: () => { edit(() => { C.secret = w; }, 'stamp'); pullTo = 1; } }, w))), 'sm'),
      H3('When it opens, throw'),
      h('div', { class: 'chips' }, Object.entries(CONFETTI).map(([k, [l]]) => h('button', { type: 'button', 'aria-pressed': String(k === C.bits), onclick: () => { edit(() => { C.bits = k; }, 'tick'); burst(); } }, l))),
    ],
    cover: () => [
      H3('On the front'),
      catBar(ART_CATS, coverCat, (k) => { coverCat = k; }),
      tray(opts(artList(coverCat), C.cover.pic, art, (k) => edit(() => { C.cover = { ...C.cover, pic: k }; }, 'stamp', false), 'four')),
      H3('Paper'), sw(C.cover.a, (c) => edit(() => { C.cover = { ...C.cover, a: c }; }, 'fill', false)),
      H3('Pattern'), sw(C.cover.b, (c) => edit(() => { C.cover = { ...C.cover, b: c }; }, 'fill', false)),
      H3('Style'),
      h('div', { class: 'chips' }, COVER_STYLES.map(([k, l]) => h('button', { type: 'button', 'aria-pressed': String(k === C.cover.style), onclick: () => edit(() => { C.cover = { ...C.cover, style: k }; }, 'tick', false) }, l))),
    ],
    words: () => [
      field('greet', 'Big words', 26),
      catBar(Object.keys(GREETINGS).map((k) => [k, k]), greetCat, (k) => { greetCat = k; }),
      h('div', { class: 'chips' }, (GREETINGS[greetCat] ?? GREETINGS.Warm).map((w) => h('button', { type: 'button', 'aria-pressed': String(w === C.greet), onclick: () => edit(() => { C.greet = w; }, 'stamp') }, w))),
      field('to', 'Who is it to?', 22),
      field('msg', 'Your message', 150, true),
      catBar(Object.keys(MESSAGES).map((k) => [k, k]), msgCat, (k) => { msgCat = k; }),
      h('div', { class: 'chips' }, (MESSAGES[msgCat] ?? MESSAGES.Warm).map((w) => h('button', { type: 'button', 'aria-pressed': String(w === C.msg), onclick: () => edit(() => { C.msg = w; }, 'stamp') }, w))),
      field('from', 'Who is it from?', 26),
    ],
  }[tab]().filter(Boolean));
  body.scrollTop = top;
  pickBar();
}
const fits = (k) => { const o = OCC[C.occ]; return o?.cover === k ? 3 : o?.rows.flat().some((q) => q[0] === k) ? 2 : 0; };
function field(k, l, max, tall) { const i = h(tall ? 'textarea' : 'input', { maxlength: max, 'aria-label': l, rows: tall ? 3 : null, type: tall ? null : 'text', autocomplete: 'off', onfocus: mark, oninput: () => { C[k] = i.value; clearTimeout(field.t); field.t = setTimeout(build, 90); draft(); sfx('type-key', { vol: .35 }); if (k === 'secret') pullTo = 1; } }); i.value = C[k] ?? ''; return h('label', l, i); }
function undo() { if (!past.length) return toast('Nothing to undo yet.'); C = JSON.parse(past.pop()); sel = -1; sfx('undo'); build(); ui(); draft(); }
function surprise() {
  const k = pick(Object.keys(OCC).filter((q) => !OCC[q].fest));
  const pool = Object.keys(ART).filter((a) => (ART_CAT_OF[a] ?? 'craft') !== 'festivals');
  const skies = Object.keys(SKIES).filter((s) => SKY_CAT_OF[s] !== 'festive');
  choose(k);
  const twist = pick([0, 1, 2]);
  if (twist) {
    C.sky = pick(skies);
    C.turn = pick(Object.keys(SPINS));
    C.hide = pick(HIDERS);
    C.secret = pick(SECRETS);
    C.things = C.things.map((q) => (Math.random() < .35 ? { ...q, a: pick(pool) } : q));
    C.cover = { ...C.cover, a: pick(COVERS), b: pick(COVERS), style: pick(COVER_STYLES.map(([s]) => s).filter((s) => s !== 'none')) };
    build(); ui();
  }
}
async function keepIt(shared) { const r = await keep('popcard', { data: C, thumb: await thumb(), ...made, ...(shared ? { shared: true } : {}) }); if (r) { made = r; draft(); } return r; }
function load(r) { mark(); C = structuredClone(r.data); if (!SKIES[C.sky]) C.sky = 'day'; made = { id: r.mine === false ? null : r.id, title: r.title, shared: !!r.shared }; sel = -1; pull = pullTo = 0; ang = -90; angV = 0; goal = -90; reading = false; tab = 'occ'; build(); ui(); draft(); setTimeout(() => { openIt(); ui(); }, 900); }
async function post() { shutIt(); ui(); const r = await keepIt(true); if (!r) return; posted = .001; sfx('whoosh'); setTimeout(() => { sfx('knock'); sound.win(); const x = boxAt(); fx.burst(x[0], x[1], { n: 40, shapes: ['heart', 'star'], speed: 380 }); }, 1500); setTimeout(() => { toast(r.shared ? 'Posted. Everyone in the fort can open it now.' : 'It is safe in your backpack.', 3400); posted = 0; ui(); }, 2600); }

// ---------- a real one, on paper
function printing() {
  const go = (bits) => { d.close(); const inn = (n) => `<svg viewBox="0 0 340 480"><rect width="340" height="480" fill="#fffaf0"/>${n}</svg>`; paper.replaceChildren(h('div', { class: 'quad' }, h('div', { class: 'a', svg: inn(note(340, 480, 22)) }), h('div', { class: 'b', svg: flat(340, 480) }), h('div', { class: 'c', svg: inn(`${at(art(C.cover.pic), 135, 190, 70)}<text x="170" y="292" font-family="Andika" font-size="13" text-anchor="middle" fill="${INK}">Made by hand${C.from ? ` by ${esc(C.from)}` : ''} at The Card Shop</text>`) }), h('div', { class: 'd', svg: coverArt(340, 480) })), ...(bits ? [h('div', { class: 'bits' }, h('div', { class: 'big' }, 'Things to pop up'), h('p', 'Cut round each one. Fold the tab at the bottom back, put glue under it, and stick it inside your card so that it stands up. Make sure the card still shuts.'), h('div', [...C.things, ...(C.hide ? [{ a: C.hide, s: 80 }] : [])].map((q) => h('figure', { style: `width:${(q.s * .3 + 4).toFixed(0)}mm` }, h('span', { svg: art(q.a) }), h('figcaption', 'glue'))))) ] : [])); sfx('camera'); setTimeout(() => window.print(), 60); }, d = modal('On paper', h('p', 'Print it on one side. Fold the top half behind, then fold it like a book, and the cover ends up at the front.'), h('div', { class: 'row' }, button('Just the card', () => go(false)), button('With pop-up pieces', () => go(true), { class: 'btn soft' })));
}

// ---------- the shop
const keeper = picture(bunny({ fluff: '#ffd9c2', ears: 'short', wears: 'glasses' }), 220), guest = picture(bunny(mine), 220), postie = picture(bunny({ fluff: '#bfe6ff', ears: 'up', wears: 'hat' }), 220), boxAt = () => (W < 760 ? [W - 40, H * .5 - 34] : [W - 92, H - 168]); let bg = null;
function room(w, hh) { const cv = h('canvas', { width: w, height: hh }), c = cv.getContext('2d'), small = w < 760, by = small ? hh * .56 : hh - 104, g = c.createLinearGradient(0, 0, 0, by); g.addColorStop(0, '#2aa39d'); g.addColorStop(1, '#7fd0bf'); c.fillStyle = g; c.fillRect(0, 0, w, hh); c.fillStyle = '#ffffff14'; for (let x = 0; x < w; x += 44) c.fillRect(x, 0, 22, by); const x0 = small ? 0 : 390; for (const [y, n] of small ? [[hh * .24, 6]] : [[hh * .3, 9], [hh * .56, 9]]) { c.fillStyle = '#0d3b3a33'; c.fillRect(x0, y + 12, w - x0, 9); c.fillStyle = '#e9b98a'; c.fillRect(x0, y, w - x0, 13); for (let i = 0; i < n; i++) { const x = x0 + (i + .5) * (w - x0) / n, q = small ? .62 : 1; c.save(); c.translate(x, y); c.rotate((i % 3 - 1) * .04); c.fillStyle = COVERS[(i * 5 + Math.round(y)) % 11]; c.fillRect(-25 * q, -66 * q, 50 * q, 66 * q); c.fillStyle = '#fff'; c.beginPath(); c.arc(0, -36 * q, 15 * q, 0, 7); c.fill(); c.fillStyle = COVERS[(i * 3 + 4) % 11]; c.beginPath(); c.arc(0, -36 * q, 9 * q, 0, 7); c.fill(); c.restore(); } } c.fillStyle = '#c9814a'; c.fillRect(0, by, w, hh - by); c.fillStyle = '#e9b98a'; c.fillRect(0, by, w, 22); c.fillStyle = '#fff3'; c.fillRect(0, by, w, 4); c.fillStyle = '#8a4f2822'; for (let i = 0; i < w / 90; i++) c.fillRect(i * 90, by + 22, 4, hh); return cv; }
const octx = over.getContext('2d'); let dpr = 1, baseS = 1; build();
const S = stage(shop, (c, w, hh, dt) => {
  t += dt; c.drawImage(bg, 0, 0); const small = w < 760, by = small ? hh * .56 : hh - 104, s = small ? 54 : 96, joy = Math.max(0, 1 - Math.abs(ang) / 40) * (goal === 0 ? 1 : 0), hop = (k) => Math.abs(Math.sin(t * 4 + k)) * 9 * joy; stamp(c, keeper, small ? 32 : 446, by - s * .3 - hop(0), s, { rot: Math.sin(t * 1.7) * .04 }); stamp(c, guest, small ? 82 : 540, by - s * .28 - hop(1.4), s * .92, { rot: Math.sin(t * 2.1) * .05 }); const [px, py] = boxAt(), k = small ? .46 : 1; c.save(); c.translate(px, py); c.scale(k, k); c.fillStyle = '#0002'; c.beginPath(); c.ellipse(0, 92, 66, 12, 0, 0, 7); c.fill(); c.fillStyle = '#d9282f'; c.beginPath(); c.roundRect(-48, -62, 96, 150, 12); c.fill(); c.fillStyle = '#ffffff22'; c.fillRect(-40, -50, 12, 134); c.fillStyle = '#b51c26'; c.beginPath(); c.roundRect(-58, -80, 116, 26, 13); c.fill(); c.beginPath(); c.roundRect(-55, 74, 110, 20, 6); c.fill(); c.fillStyle = '#1d0c12'; c.beginPath(); c.roundRect(-34, -38, 68, 10, 5); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.roundRect(-22, -12, 44, 34, 4); c.fill(); c.fillStyle = '#d9282f'; c.beginPath(); c.moveTo(0, 14); c.bezierCurveTo(-20, 0, -8, -12, 0, -2); c.bezierCurveTo(8, -12, 20, 0, 0, 14); c.fill(); c.restore(); stamp(c, postie, px, py - 104 * k + Math.sin(t * 2.6) * 2 - (posted > .6 ? Math.abs(Math.sin(posted * 20)) * 18 : 0), 78 * k * (small ? 1.3 : 1));
  const want = goal, f = 130 * (want - ang) - 13 * angV; angV += f * dt; ang += angV * dt; if (ang < -90) { ang = -90; angV *= -.2; } if (ang > 7) { ang = 7; angV *= -.3; } if (!popped && goal === 0 && ang > -12) { popped = true; burst(); fx.shake(3); sound.chime(6); } pull += (pullTo - pull) * (1 - .0006 ** dt); const open_ = clamp(1 + ang / 90, 0, 1), cx = reading ? -66 : -62 + open_ * 37; const q = 1 - .006 ** dt, far = reading ? 1 : 1 - open_; cam.x += (cx - cam.x) * q; cam.z += (-190 * far - cam.z) * q; cam.ty += ((reading ? -70 : -110 * far) - cam.ty) * q; world.classList.toggle('read', reading); cam.y += ((goal === 0 && !reading ? look.y + Math.sin(t * .7) * (calm ? 1 : 4) : Math.sin(t * .8) * 3) - cam.y) * q; pose();
  if (posted) { posted = Math.min(1, posted + dt / 1.5); const [x, y] = centre(), e = posted * posted * (3 - 2 * posted); view.style.transform = `translate(${((px - x) * e).toFixed(1)}px,${((py - 30 * k - y) * e - Math.sin(e * Math.PI) * 150).toFixed(1)}px) scale(${(baseS * (1 - e * .9)).toFixed(3)}) rotate(${(e * 14).toFixed(1)}deg)`; view.style.opacity = posted > .97 ? 0 : 1; } else { view.style.transform = `scale(${baseS})`; view.style.opacity = 1; }
  octx.setTransform(dpr, 0, 0, dpr, 0, 0); octx.clearRect(0, 0, w, hh); fx.draw(octx, dt);
}, { resize(w, hh) { W = w; H = hh; bg = room(w, hh); dpr = Math.min(2, devicePixelRatio || 1); over.width = w * dpr; over.height = hh * dpr; baseS = scale(); const small = w < 760, side = small ? 0 : 390, cx = side + (w - side) / 2 - (small ? 14 : 20), cy = small ? hh * .4 : hh * .6; view.style.cssText = `left:${cx - 230}px;top:${cy - 210}px;width:460px;height:420px`; } });
addEventListener('keydown', (e) => { if (/INPUT|TEXTAREA/.test(e.target.tagName) || $('dialog[open]')) return; if ((e.ctrlKey || e.metaKey) && e.key === 'z') { e.preventDefault(); return undo(); } if (e.ctrlKey || e.metaKey) return; if (e.key === ' ' && e.target === document.body) { e.preventDefault(); if (goal === 0) shutIt(); else openIt(); ui(); } const q = C.things[sel]; if (q && ['ArrowLeft', 'ArrowRight'].includes(e.key)) { e.preventDefault(); nudge((v) => { v.x = clamp(v.x + (e.key === 'ArrowLeft' ? -8 : 8), 20, 320); }, 'tick'); } if (q && (e.key === 'Delete' || e.key === 'Backspace')) edit(() => { C.things.splice(sel, 1); sel = -1; }, 'snip'); });
const fromHash = async () => { const id = /^#open\/(\d+)/.exec(location.hash)?.[1]; if (id) try { load(await api(`made/${id}`)); } catch (e) { oops(e); } }; addEventListener('hashchange', fromHash);
ui(); setTimeout(() => { if (goal !== 0) { openIt(); ui(); } }, 900); fromHash();
