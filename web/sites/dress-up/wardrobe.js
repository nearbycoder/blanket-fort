// Everything in the trunk. Clothes are drawn on a doll standing in a 300 by 560 box.
// f is the fill for the chosen colour and pattern, d is a darker line colour.
import { MORE, VIEWS, FACE, PRINTS, FACES } from './more.js';
import { MORE2, VIEWS2, FACE2, PRINTS2, FACES2, OPEN_HATS } from './more2.js';
export const SKIN = ['#ffe0c7', '#f7c9a0', '#e6ab7c', '#c98a5a', '#a56a3f', '#7c4a2a', '#57321d', '#9fd8c4', '#b9a8f0'];
export const DYES = ['#dc3f38', '#ff8a3a', '#ffc53a', '#7dc24b', '#1f9e76', '#4fc3e8', '#3f74dc', '#7a55d0', '#e55fa8', '#ffb3d6', '#8a5a3c', '#2b2b45', '#8d94ad', '#ffffff'];
export const PATTERNS = { plain: () => '', stripes: (c) => `<rect width="24" height="24" fill="${c}"/><path d="M0 6h24" stroke="#fff" stroke-width="7" opacity=".75"/>`, dots: (c) => `<rect width="24" height="24" fill="${c}"/><circle cx="12" cy="12" r="5" fill="#fff" opacity=".85"/>`, gingham: (c) => `<rect width="24" height="24" fill="${c}"/><path d="M0 0h12v24H0zM0 0h24v12H0z" fill="#fff" fill-opacity=".38"/>`, stars: (c) => `<rect width="24" height="24" fill="${c}"/><path d="M12 3l2.600 6 6.400.5-5 4 1.700 6.500L12 16.500 6.300 20 8 13.500l-5-4 6.400-.5z" fill="#ffe88a"/>` };
const S = (d, f, k, x = '') => `<path d="${d}" fill="${f}" stroke="${k}" stroke-width="3" stroke-linejoin="round" ${x}/>`;
const shoes = (one) => (f, d) => `<g>${one(f, d)}</g><g transform="matrix(-1 0 0 1 300 0)">${one(f, d)}</g>`;
export const TRUNK = {
  hair: { name: 'Hair', none: 'No hair', items: {
    bob: (f, d) => [S('M88 150C70 40 230 40 212 150L196 176 190 96Q150 118 110 96L104 176z', f, d), ''],
    curls: (f, d) => [[[92, 90], [112, 62], [150, 50], [188, 62], [208, 90], [214, 124], [86, 124], [84, 154], [216, 154]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="27" fill="${f}" stroke="${d}" stroke-width="3"/>`).join('') + [[112, 74], [150, 64], [188, 74]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="25" fill="${f}"/>`).join(''), ''],
    long: (f, d) => [S('M94 100Q150 54 206 100L198 112Q150 78 102 112z', f, d), S('M84 130C70 30 230 30 216 130L228 270Q150 296 72 270z', f, d)],
    spiky: (f, d) => [S('M92 116L74 90l24-4-10-30 28 14 6-34 24 22 18-26 10 30 30-18-4 34 28-4-18 24-8 24-14-30Q150 82 108 92z', f, d), ''],
    puffs: (f, d) => [S('M96 108C98 62 202 62 204 108Q150 78 96 108z', f, d), `<circle cx="82" cy="72" r="36" fill="${f}" stroke="${d}" stroke-width="3"/><circle cx="218" cy="72" r="36" fill="${f}" stroke="${d}" stroke-width="3"/>`],
    plaits: (f, d) => [S('M92 120C90 50 210 50 208 120Q180 84 150 84T92 120z', f, d) + [82, 218].map((x) => [140, 166, 192, 216].map((y, i) => `<ellipse cx="${x + (i % 2 ? 3 : -3)}" cy="${y}" rx="${15 - i}" ry="16" fill="${f}" stroke="${d}" stroke-width="3"/>`).join('') + `<circle cx="${x}" cy="236" r="7" fill="#dc3f38"/>`).join(''), ''],
    locs: (f, d) => [S('M94 110C94 54 206 54 206 110Q150 80 94 110z', f, d) + [84, 96, 204, 216].map((x, i) => `<path d="M${x} 96q${i < 2 ? -8 : 8} 50 0 ${96 + i % 2 * 18}" stroke="${f}" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M${x - 5} 150h10M${x - 5} 172h10" stroke="#ffd66b" stroke-width="3"/>`).join(''), ''],
    short: (f, d) => [S('M92 116C86 48 214 48 208 116L200 100Q176 88 170 78 140 100 102 98z', f, d), ''],
    mohawk: (f, d) => [S('M132 84Q108 20 150 6q42 14 18 78-18-10-36 0z', f, d), ''],
    bun: (f, d) => [`<circle cx="150" cy="42" r="28" fill="${f}" stroke="${d}" stroke-width="3"/>` + S('M92 118C88 54 212 54 208 118Q196 84 150 82T92 118z', f, d), ''],
    headscarf: (f, d) => [`<path fill-rule="evenodd" d="M150 52C86 52 80 110 86 160q4 40 30 62 34 18 68 0 26-22 30-62c6-50 0-108-64-108zM150 78c36 0 46 26 44 56-2 32-22 50-44 50s-42-18-44-50c-2-30 8-56 44-56z" fill="${f}" stroke="${d}" stroke-width="3"/>`, ''],
  } },
  bottom: { name: 'Bottoms', items: {
    trousers: (f, d) => S('M112 316h76l8 176h-38l-8-120-8 120h-38z', f, d),
    shorts: (f, d) => S('M112 316h76l10 74h-42l-6-30-6 30h-42z', f, d),
    skirt: (f, d) => S('M112 314h76l34 100q-72 22-144 0z', f, d) + `<path d="M128 330l-14 84M150 330v92M172 330l14 84" stroke="${d}" stroke-width="2.500" opacity=".5"/>`,
    tutu: (f, d) => [0, 1, 2].map((i) => S(`M${108 - i * 4} ${314 + i * 6}Q${40 - i * 4} ${336 + i * 12} ${44 - i * 5} ${364 + i * 12}q18 14 30 0 14 16 28 2 14 16 28 2 14 16 28 0 14 14 28-2 14 14 28 0 14 14 28 0 4-28-${62 - i * 4}-${52 + i * 6}z`, f, d, `opacity="${.6 + i * .16}"`)).reverse().join(''),
    dungarees: (f, d) => S('M116 256h68v62l12 174h-38l-8-120-8 120h-38l12-174z', f, d) + `<path d="M120 260l-6-34M180 260l6-34" stroke="${f}" stroke-width="12"/><circle cx="122" cy="264" r="5" fill="#ffd66b"/><circle cx="178" cy="264" r="5" fill="#ffd66b"/>` + S('M132 280h36v26h-36z', f, d),
    mermaid: (f, d) => S('M112 314h76q14 84-24 146 22 16 50 14-14 28-64 14-50 14-64-14 28 2 50-14-38-62-24-146z', f, d) + [[134, 344], [164, 344], [149, 368], [134, 392], [164, 392], [149, 416]].map(([x, y]) => `<path d="M${x - 11} ${y}q11 14 22 0" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="3"/>`).join(''),
  } },
  shoes: { name: 'Shoes', items: {
    trainers: shoes((f, d) => S('M108 488h32v26H92q-2-14 16-16z', f, d) + '<path d="M91 510h50v8H91z" fill="#fff" stroke="#0004"/><path d="M112 496l10 5M110 502l9 4" stroke="#fff" stroke-width="3"/>'),
    boots: shoes((f, d) => S('M106 446h35v70H90q-2-18 16-20z', f, d) + `<path d="M104 446h39v11h-39z" fill="${d}"/>`),
    wellies: shoes((f, d) => S('M104 440h38v76H88q-4-20 16-22z', f, d) + '<path d="M112 450v36" stroke="#fff" stroke-opacity=".7" stroke-width="5" stroke-linecap="round"/>'),
    ballet: shoes((f, d) => S('M108 498h31v17h-41q-1-12 10-17z', f, d) + `<path d="M108 492l30-22M138 492l-30-22" stroke="${f}" stroke-width="4"/>`),
    moon: shoes((f, d) => S('M100 450h44v68H80q-4-26 20-28z', '#eef1fa', d) + `<path d="M98 462h48M98 478h48" stroke="${f}" stroke-width="7"/><path d="M80 508h65v11H80z" fill="${f}"/>`),
    skates: shoes((f, d) => S('M106 456h35v50H92q-2-14 14-18z', f, d) + '<circle cx="102" cy="514" r="8" fill="#ffd66b" stroke="#0005" stroke-width="2"/><circle cx="132" cy="514" r="8" fill="#ffd66b" stroke="#0005" stroke-width="2"/>'),
    monster: shoes((f, d) => S('M104 470h38v46H78q-6-26 26-30z', f, d) + '<path d="M80 516l7-13 7 13zM96 516l7-13 7 13zM112 516l7-13 7 13z" fill="#fff"/>'),
  } },
  top: { name: 'Tops', items: {
    tee: (f, d) => S('M116 212q34 20 68 0l38 24-16 36-20-8v62h-72v-62l-20 8-16-36z', f, d),
    jumper: (f, d) => S('M116 210q34 14 68 0l32 22 18 90-26 6-20-58v62h-76v-62l-20 58-26-6 18-90z', f, d) + `<path d="M112 322h76M212 322l22-5M88 322l-22-5" stroke="${d}" stroke-width="7" opacity=".55"/>`,
    dress: (f, d) => S('M118 212q32 22 64 0l22 18-12 30-8-2 40 158q-74 24-148 0l40-158-8 2-12-30z', f, d) + `<path d="M114 300q36 12 72 0" stroke="#fff" stroke-width="8" fill="none" opacity=".8"/>`,
    hoodie: (f, d) => S('M114 210q36 34 72 0l34 24 16 86-26 8-20-56v60h-80v-60l-20 56-26-8 16-86z', f, d) + S('M124 292h52l8 32h-68z', f, d) + '<path d="M140 226v28M160 226v28" stroke="#fff" stroke-width="4" stroke-linecap="round"/>',
    space: (f, d) => S('M114 208h72l36 24 16 92-28 6-22-58v62h-76v-62l-22 58-28-6 16-92z', '#eef1fa', '#8d94ad') + `<rect x="126" y="248" width="48" height="36" rx="8" fill="${f}" stroke="${d}" stroke-width="3"/><circle cx="138" cy="260" r="5" fill="#fff"/><circle cx="152" cy="260" r="5" fill="#ffd66b"/><path d="M134 274h32" stroke="#fff" stroke-width="4"/><path d="M116 210h68v12h-68z" fill="${f}"/>`,
    waistcoat: (f, d) => S('M116 212q34 20 68 0l34 22 14 88-24 6-20-58v54h-76v-54l-20 58-24-6 14-88z', '#fff', '#b9bfd4') + S('M112 216l34 60v52h-38v-66zM188 216l-34 60v52h38v-66z', f, d) + '<circle cx="146" cy="296" r="3.500" fill="#ffd66b"/><circle cx="146" cy="312" r="3.500" fill="#ffd66b"/><path d="M150 226l-14-8v16zM150 226l14-8v16z" fill="#dc3f38"/>',
    kurta: (f, d) => S('M118 210q32 16 64 0l34 24 14 84-24 6-18-50 10 134h-96l10-134-18 50-24-6 14-84z', f, d) + '<path d="M150 218v64" stroke="#ffd66b" stroke-width="7"/><path d="M104 398h92" stroke="#ffd66b" stroke-width="6"/>',
  } },
  hat: { name: 'Hats', items: {
    crown: (f, d) => S('M100 78l-8-50 28 22 30-36 30 36 28-22-8 50q-50 14-100 0z', f, d) + '<circle cx="150" cy="58" r="8" fill="#dc3f38"/><circle cx="118" cy="62" r="5" fill="#4fc3e8"/><circle cx="182" cy="62" r="5" fill="#4fc3e8"/>',
    wizard: (f, d) => S('M150-46q10 60 46 122-46 16-92 0 36-62 46-122z', f, d) + S('M74 82q76-34 152 0-76 28-152 0z', f, d) + '<path d="M150 14l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1z" fill="#ffe27a"/>',
    beanie: (f, d) => S('M94 92Q94 26 150 26t56 66z', f, d) + `<path d="M88 78h124v20H88z" rx="8" fill="${f}" stroke="${d}" stroke-width="3"/><circle cx="150" cy="22" r="15" fill="#fff" stroke="#c9cfe0" stroke-width="3"/>`,
    pirate: (f, d) => S('M76 90Q92 28 150 30t74 60q-30-18-74-18t-74 18z', f, d) + '<circle cx="150" cy="50" r="10" fill="#fff"/><path d="M134 66l32-12M166 66l-32-12" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="146" cy="49" r="2.500" fill="#1d2350"/><circle cx="154" cy="49" r="2.500" fill="#1d2350"/>',
    ears: (f, d) => S('M108 66C84-4 110-34 122-24s16 52 8 82zM192 66c24-70-2-100-14-90s-16 52-8 82z', f, d) + '<path d="M114 48c-10-36-2-56 4-52s8 30 4 50zM186 48c10-36 2-56-4-52s-8 30-4 50z" fill="#ffd3e6"/><path d="M96 84Q150 40 204 84" fill="none" stroke="#1d2350" stroke-width="7"/>',
    cap: (f, d) => S('M94 88Q94 34 150 34t56 54z', f, d) + S('M150 76q70-6 90 22-44 8-90-6z', f, d),
    helmet: (f, d) => `<circle cx="150" cy="120" r="80" fill="#cfefff" fill-opacity=".28" stroke="#eef1fa" stroke-width="10"/><path d="M102 90q14-26 40-32" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M102 188h96v18h-96z" fill="${f}" stroke="${d}" stroke-width="3"/>`,
    flowers: (f, d) => [[98, 86], [118, 66], [142, 56], [166, 57], [188, 68], [204, 88]].map(([x, y], i) => `<g transform="translate(${x} ${y})">${[0, 1, 2, 3, 4].map((k) => `<circle cx="${(Math.cos(k * 1.257) * 8).toFixed(1)}" cy="${(Math.sin(k * 1.257) * 8).toFixed(1)}" r="7" fill="${i % 2 ? '#fff' : f}" stroke="${d}" stroke-width="1"/>`).join('')}<circle r="5" fill="#ffd66b"/></g>`).join(''),
  } },
  extra: { name: 'Extras', many: true, items: {
    glasses: (f) => [`<g fill="#ffffff40" stroke="${f}" stroke-width="5"><circle cx="128" cy="122" r="17"/><circle cx="172" cy="122" r="17"/><path d="M145 120h10M111 118l-14-5M189 118l14-5" fill="none"/></g>`, ''],
    cape: (f, d) => [`<path d="M112 210q38 26 76 0" fill="none" stroke="${d}" stroke-width="8"/><circle cx="150" cy="222" r="7" fill="#ffd66b"/>`, `<g class="flut">${S('M112 208h76l62 250q-100 34-200 0z', f, d)}</g>`],
    wings: (f, d) => ['', `<g class="flut">${S('M146 250C90 150 10 150 22 214c6 34 60 44 124 40zM154 250c56-100 136-100 124-36-6 34-60 44-124 40zM146 258C80 262 40 300 58 332c20 28 70-10 88-70zM154 258c66 4 106 42 88 74-20 28-70-10-88-70z', f, d, 'fill-opacity=".85"')}<circle cx="70" cy="206" r="10" fill="#fff" fill-opacity=".7"/><circle cx="230" cy="206" r="10" fill="#fff" fill-opacity=".7"/></g>`],
    scarf: (f, d) => [S('M106 198q44 26 88 0l2 18q-46 26-92 0z', f, d) + S('M166 214l22 74-22 6-14-74z', f, d), ''],
    wand: (f) => ['<path d="M226 322l34-84" stroke="#8a5a3c" stroke-width="7" stroke-linecap="round"/><path d="M262 206l8 18 20 2-15 13 5 20-18-10-18 10 5-20-15-13 20-2z" fill="' + f + '" stroke="#fff" stroke-width="3" class="tw"/>', ''],
    freckles: () => ['<g fill="#b5653a" opacity=".6"><circle cx="118" cy="142" r="2.500"/><circle cx="126" cy="147" r="2.500"/><circle cx="112" cy="149" r="2.500"/><circle cx="182" cy="142" r="2.500"/><circle cx="174" cy="147" r="2.500"/><circle cx="188" cy="149" r="2.500"/></g>', ''],
    moustache: (f, d) => [S('M150 152q-14-12-26-2-8 6-16 2 8 16 26 12 12-2 16-8 4 6 16 8 18 4 26-12-8 4-16-2-12-10-26 2z', f, d), ''],
    hearing: (f, d) => [`<path d="M92 118q-12-2-11 12 0 12 9 14" fill="none" stroke="${f}" stroke-width="7" stroke-linecap="round"/><path d="M90 144q8 0 9-8" stroke="${d}" stroke-width="3" fill="none"/>`, ''],
    satchel: (f, d) => [`<path d="M184 216L106 330" stroke="${d}" stroke-width="7"/>` + S('M72 318h50v40q-25 8-50 0z', f, d) + '<circle cx="97" cy="340" r="5" fill="#ffd66b"/>', ''],
    wheels: (f, d) => [`<g fill="none" stroke="${d}" stroke-width="7"><circle cx="78" cy="452" r="62"/><circle cx="222" cy="452" r="62"/></g><g stroke="${f}" stroke-width="4"><path d="M78 390v124M16 452h124M34 408l88 88M122 408l-88 88M222 390v124M160 452h124M178 408l88 88M266 408l-88 88"/></g><circle cx="78" cy="452" r="9" fill="${f}"/><circle cx="222" cy="452" r="9" fill="${f}"/>`, `<rect x="92" y="250" width="116" height="180" rx="18" fill="${f}" stroke="${d}" stroke-width="4"/>`],
    stick: (f, d) => [`<path d="M236 326v188M236 326q0-18-22-14" fill="none" stroke="${f}" stroke-width="9" stroke-linecap="round"/><path d="M228 512h16" stroke="${d}" stroke-width="8"/>`, ''],
  } },
};
for (const k in MORE) Object.assign(TRUNK[k].items, MORE[k]);
for (const k in MORE2) Object.assign(TRUNK[k].items, MORE2[k]);
Object.assign(PATTERNS, PRINTS, PRINTS2);
export const MOODS = { happy: '<path d="M132 152q18 18 36 0" fill="none" stroke="#5a1f2a" stroke-width="4.500" stroke-linecap="round"/>', laugh: '<path d="M130 148h40q-4 24-20 24t-20-24z" fill="#8a2433"/><path d="M136 149h28v6h-28z" fill="#fff"/>', cool: '<path d="M136 156q18 6 32-6" fill="none" stroke="#5a1f2a" stroke-width="4.500" stroke-linecap="round"/>', wow: '<ellipse cx="150" cy="157" rx="8" ry="11" fill="#8a2433"/>', cheeky: '<path d="M132 150q18 16 36 0" fill="none" stroke="#5a1f2a" stroke-width="4.500" stroke-linecap="round"/><path d="M152 158q0 14 8 13 7-1 4-14z" fill="#ff7a93"/>', ...FACES, ...FACES2 };
const ON_FACE = ['freckles', 'glasses', 'moustache', 'hearing', ...FACE, ...FACE2];
const KEEP_HAIR = new Set(['ears', 'flowers', 'helmet', 'unicorn', 'antlers', ...OPEN_HATS]);
export const darker = (hex) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * .66).toString(16).padStart(2, '0')).join('');

/** The whole doll as SVG text. look = { skin, mood, on: { hair: [name, colour, pattern], ..., extra: { cape: [colour, pattern] } } } */
export function doll(look, only = null) {
  let defs = '', n = 0; const uid = Math.random().toString(36).slice(2, 7), fill = (c, p) => { const t = PATTERNS[p]?.(c); if (!t) return c; const id = `p${uid}${n++}`; defs += `<pattern id="${id}" width="24" height="24" patternUnits="userSpaceOnUse">${t}</pattern>`; return `url(#${id})`; };
  const put = (slot, name, c, p) => { const r = TRUNK[slot].items[name]?.(fill(c, p), darker(c)); return !r ? ['', ''] : Array.isArray(r) ? r : [r, '']; };
  if (only) { const [front, behind] = put(...only); return `<svg viewBox="${{ hair: '50 -10 200 210', hat: '50 -50 200 200', top: '50 190 200 200', bottom: '40 300 220 220', shoes: '70 430 160 100', extra: { glasses: '96 82 108 80', cape: '30 190 240 290', wings: '10 120 280 240', scarf: '86 180 130 130', wand: '206 200 90 130', freckles: '100 110 100 60', moustache: '96 120 108 66', hearing: '66 100 50 60', satchel: '50 200 150 180', wheels: '0 230 300 300', stick: '180 290 90 240', ...VIEWS, ...VIEWS2 }[only[1]] }[only[0]]}" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${behind}${front}</svg>`; }
  const s = look.skin, k = darker(s), o = look.on, hair = o.hair ? put('hair', ...o.hair) : ['', ''], ex = Object.entries(o.extra ?? {}).map(([e, [c, p]]) => put('extra', e, c, p)), one = (slot) => (o[slot] ? put(slot, ...o[slot])[0] : ''), P = (d) => `<path d="${d}" fill="${s}" stroke="${k}" stroke-width="3" stroke-linejoin="round"/>`;
  const body = P('M118 330h64l4 176h-30l-6-112-6 112h-30z') + `<g class="arm" style="--ax:112px">${P('M118 214q-20 4-28 26l-24 80q-2 14 10 14 9 0 12-12l26-66z')}</g><g class="arm r" style="--ax:188px">${P('M182 214q20 4 28 26l24 80q2 14-10 14-9 0-12-12l-26-66z')}</g>` + P('M136 184h28v24l24 10-4 116h-68l-4-116 24-10z') + '<path d="M114 252h72v70l-4 26h-26l-6-14-6 14h-26l-4-26z" fill="#fff" stroke="#c9cfe0" stroke-width="2"/>';
  const head = `<circle cx="90" cy="130" r="13" fill="${s}" stroke="${k}" stroke-width="3"/><circle cx="210" cy="130" r="13" fill="${s}" stroke="${k}" stroke-width="3"/><path d="M150 62c48 0 62 34 60 72-3 40-30 62-60 62s-57-22-60-62c-2-38 12-72 60-72z" fill="${s}" stroke="${k}" stroke-width="3"/><g class="blink"><ellipse cx="128" cy="122" rx="8" ry="10" fill="#1d2350"/><ellipse cx="172" cy="122" rx="8" ry="10" fill="#1d2350"/><circle cx="131" cy="118" r="3" fill="#fff"/><circle cx="175" cy="118" r="3" fill="#fff"/></g><circle cx="110" cy="146" r="9" fill="#ff6f7d" opacity=".35"/><circle cx="190" cy="146" r="9" fill="#ff6f7d" opacity=".35"/><path d="M147 138q3 4 6 0" stroke="${k}" stroke-width="3" fill="none" stroke-linecap="round"/>${MOODS[look.mood] ?? MOODS.happy}`;
  const frontHair = o.hat && ['spiky', 'mohawk', 'bun'].includes(o.hair?.[0]) && !KEEP_HAIR.has(o.hat[0]) ? '' : o.hat && hair[2] && !KEEP_HAIR.has(o.hat[0]) ? hair[2] : hair[0], face = ex.filter((_, i) => ON_FACE.includes(Object.keys(o.extra)[i])).map((e) => e[0]).join(''), rest = ex.filter((_, i) => !ON_FACE.includes(Object.keys(o.extra)[i])).map((e) => e[0]).join('');
  const tuck = o.bottom?.[0] === 'dungarees' || o.bottom?.[0] === 'overalls_short', all = `<ellipse cx="150" cy="514" rx="92" ry="12" fill="#0005"/>${ex.map((e) => e[1]).join('')}${hair[1]}${body}${one('shoes')}${tuck ? one('top') + one('bottom') : one('bottom') + one('top')}${head}${frontHair}${face}${one('hat')}${rest}`;
  return `<svg viewBox="0 -40 300 570" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${all}</svg>`; // the patterns are only known once everything is drawn
}
