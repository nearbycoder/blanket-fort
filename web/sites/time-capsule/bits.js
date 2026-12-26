// The small pictures that go in a tin, and the questions worth asking someone you have not met yet: you, later.
import { FAVS } from '../family-forest/things.js';
import { face, bunny } from '/shared/art.js';
import { picture } from '/shared/scenery.js';

const S = (s) => `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
const K = '#2a2440', o = `stroke="${K}" stroke-width="2.500" stroke-linejoin="round" stroke-linecap="round"`;
const eyes = (x, y, d = 5) => `<circle cx="${x - d}" cy="${y}" r="2.200" fill="${K}"/><circle cx="${x + d}" cy="${y}" r="2.200" fill="${K}"/>`;
const mood = (f, e, m, x = '') => S(`<circle cx="24" cy="24" r="19" fill="${f}" ${o}/>${e}${m}${x}`);
const M = (d, fill = 'none') => `<path d="${d}" fill="${fill}" ${o}/>`;
const dots = `<circle cx="17" cy="21" r="2.800" fill="${K}"/><circle cx="31" cy="21" r="2.800" fill="${K}"/>`;

export const ART = {
  ...FAVS,
  // Original food, animals, places, moods, treasures preserved verbatim
  apple: S(`<path d="M24 15c-8-6-17-1-17 10 0 9 7 17 12 17 3 0 3-1 5-1s2 1 5 1c5 0 12-8 12-17 0-11-9-16-17-10z" fill="#e4422e" ${o}/><path d="M24 15q0-6 4-10" fill="none" ${o}/><path d="M27 9q6-5 11-2-4 6-11 2z" fill="#5fae5a" ${o}/><path d="M13 21q1-4 4-5" stroke="#fff9" stroke-width="3" fill="none" stroke-linecap="round"/>`),
  banana: S(`<path d="M9 9q1 22 27 26l6-3 1 5q-6 7-17 5Q6 37 5 11z" fill="#ffd23f" ${o}/><path d="M5 11l1-6 4 1-1 4" fill="#8a5a34" ${o}/>`),
  carrot: S(`<path d="M27 15L8 42 5 40l12-26q8-4 10 1z" fill="#ff8a2a" ${o} transform="rotate(8 20 26)"/><path d="M24 15q-1-9 5-11 3 5-1 11 6-7 12-5-1 7-11 8" fill="#5fae5a" ${o}/>`),
  icecream: S(`<path d="M14 24h20L24 45z" fill="#e0a45a" ${o}/><path d="M17 30l9 10M31 30l-9 10" ${o} opacity=".35"/><circle cx="17" cy="18" r="8" fill="#ffb3cf" ${o}/><circle cx="31" cy="18" r="8" fill="#fff3d0" ${o}/><circle cx="24" cy="12" r="8" fill="#b8e8d0" ${o}/>`),
  chips: S(`<g fill="#ffd25a" ${o}><path d="M13 7h5v22h-5zM20 4h5v24h-5zM27 6h5v22h-5zM33 11l5 1-3 18h-5z"/></g><path d="M8 22q16 6 32 0l-5 22H13z" fill="#4a86e0" ${o}/>`),
  toast: S(`<path d="M8 20q-5-11 8-12h16q13 1 8 12v20H8z" fill="#e8b06a" ${o}/><path d="M13 20q-3-7 5-7h12q8 0 5 7v15H13z" fill="#ffe3a0"/><rect x="19" y="19" width="11" height="9" rx="2" fill="#ffd23f" ${o} transform="rotate(-8 24 24)"/>`),
  cheese: S(`<path d="M4 26L36 9q8 5 8 15v2z" fill="#ffe07a" ${o}/><path d="M4 26h40v14H4z" fill="#ffc93f" ${o}/><circle cx="15" cy="33" r="3.500" fill="#e09a1a"/><circle cx="30" cy="35" r="2.500" fill="#e09a1a"/><circle cx="31" cy="19" r="3" fill="#e0b040"/>`),
  rice: S(`<path d="M9 24q2-14 15-14t15 14z" fill="#fff" ${o}/><path d="M17 17h1M24 14h1M30 18h1M22 20h1" ${o}/><path d="M4 24h40q-2 18-20 18T4 24z" fill="#7a62d0" ${o}/><path d="M33 12L44 3M36 15l10-8" ${o}/>`),
  watermelon: S(`<path d="M6 20a18 18 0 0 0 36 0z" fill="#4fae5a" ${o}/><path d="M10 20a14 14 0 0 0 28 0z" fill="#ff5a7a"/><circle cx="18" cy="26" r="1.5" fill="${K}"/><circle cx="24" cy="29" r="1.5" fill="${K}"/><circle cx="30" cy="26" r="1.5" fill="${K}"/>`),
  donut: S(`<circle cx="24" cy="24" r="17" fill="#e8b06a" ${o}/><circle cx="24" cy="24" r="14" fill="#ff9ad0"/><circle cx="24" cy="24" r="6" fill="#fffaf0" ${o}/>`),
  taco: S(`<path d="M6 34a18 16 0 0 1 36 0z" fill="#ffd25a" ${o}/><path d="M10 28q7-6 14 0t14 0" stroke="#4fae5a" stroke-width="4" fill="none"/>`),
  soup: S(`<path d="M6 24h36q-2 16-18 16T6 24z" fill="#ff8a4a" ${o}/><path d="M16 14q-2-4 0-7M24 13q-2-4 0-7M32 14q-2-4 0-7" fill="none" ${o}/>`),
  dog: S(`<path d="M11 14Q3 13 4 25q1 8 7 5M37 14q8-1 7 11-1 8-7 5" fill="#8a5a34" ${o}/><circle cx="24" cy="25" r="16" fill="#d9a066" ${o}/><ellipse cx="24" cy="32" rx="9" ry="7" fill="#fff3e0"/>${eyes(24, 22, 7)}<ellipse cx="24" cy="28" rx="3.500" ry="2.500" fill="${K}"/><path d="M24 31v3M20 35q4 3 8 0" fill="none" ${o}/>`),
  elephant: S(`<circle cx="9" cy="20" r="9" fill="#9aa8c4" ${o}/><circle cx="39" cy="20" r="9" fill="#9aa8c4" ${o}/><path d="M12 20q0-13 12-13t12 13q0 9-7 11v8q0 6-6 5t-4-6q2 2 2-1v-6q-9-2-9-11z" fill="#b4c0d8" ${o}/>${eyes(24, 20, 6)}`),
  penguin: S(`<ellipse cx="24" cy="26" rx="15" ry="19" fill="#2f3a5e" ${o}/><ellipse cx="24" cy="31" rx="10" ry="13" fill="#fff"/><circle cx="19" cy="19" r="5" fill="#fff"/><circle cx="29" cy="19" r="5" fill="#fff"/>${eyes(24, 19)}<path d="M20 24h8l-4 5z" fill="#ffa52e" ${o}/>`),
  tortoise: S(`<path d="M10 37v5M32 37v5" stroke="#8fb86a" stroke-width="7" stroke-linecap="round"/><circle cx="40" cy="26" r="6" fill="#8fb86a" ${o}/><circle cx="42" cy="25" r="1.800" fill="${K}"/><path d="M4 36q0-20 17-20t17 20z" fill="#5a8a4a" ${o}/><path d="M21 17l-6 9 6 9 6-9zM15 26H6M27 26h8" fill="#86b46a" ${o}/>`),
  panda: S(`<circle cx="12" cy="14" r="6" fill="${K}"/><circle cx="36" cy="14" r="6" fill="${K}"/><circle cx="24" cy="26" r="15" fill="#fff" ${o}/><circle cx="18" cy="24" r="4" fill="${K}"/><circle cx="30" cy="24" r="4" fill="${K}"/><circle cx="24" cy="30" r="2.5" fill="${K}"/>`),
  koala: S(`<circle cx="11" cy="18" r="8" fill="#9aa4b8" ${o}/><circle cx="37" cy="18" r="8" fill="#9aa4b8" ${o}/><circle cx="24" cy="26" r="14" fill="#b4becf" ${o}/>${eyes(24, 23, 6)}<ellipse cx="24" cy="28" rx="3.5" ry="5" fill="${K}"/>`),
  unicorn: S(`<path d="M24 3l4 12h-8z" fill="#ffd23f" ${o}/><circle cx="24" cy="28" r="14" fill="#fff" ${o}/><path d="M12 20q10-8 18-3" stroke="#ff6b9d" stroke-width="4" fill="none"/>${eyes(24, 27, 5)}`),
  dragon: S(`<circle cx="24" cy="27" r="15" fill="#4fb36a" ${o}/><path d="M14 14l-4-8 8 4M34 14l4-8-8 4" fill="#ffd23f" ${o}/>${eyes(24, 25, 6)}<path d="M17 34q7 5 14 0" fill="none" ${o}/>`),
  rabbit: bunny({ fluff: '#c9b0a0', ears: 'up' }),
  ...Object.fromEntries(['cat', 'fox', 'owl', 'bear', 'frog', 'whale'].map((f) => [f, face(f)])),

  // Places
  seaside: S(`<rect x="3" y="6" width="42" height="36" rx="8" fill="#bfeaff"/><circle cx="35" cy="14" r="5" fill="#ffd23f"/><path d="M3 24q7-5 14 0t14 0 14 0v18H3z" fill="#3f9ad8"/><path d="M3 34q20-8 42 2v6H3z" fill="#ffe0a0"/><path d="M12 40V24" ${o}/><path d="M3 27q9-13 18-1z" fill="#e4572e" ${o}/>`),
  woods: S(`<rect x="3" y="6" width="42" height="36" rx="8" fill="#d8f0d0"/><path d="M15 40v-9M33 40v-9" stroke="#8a5a34" stroke-width="4"/><path d="M15 8L5 32h20zM33 12l-9 20h19z" fill="#3f8a55" ${o}/>`),
  bed: S(`<path d="M5 12v30M5 36h38v6M43 36V26q0-4-5-4H18" fill="none" ${o}/><path d="M5 26h38v10H5z" fill="#7a62d0" ${o}/><rect x="8" y="18" width="14" height="9" rx="4" fill="#fff" ${o}/><path d="M34 4q-5 6 3 9-9 2-9-5 1-4 6-4z" fill="#ffd23f"/>`),
  den: S(`<path d="M4 41Q8 10 24 7q16 3 20 34z" fill="#e4572e" ${o}/><path d="M24 7v34M13 15q-3 12-3 26M35 15q3 12 3 26" stroke="#fff8" stroke-width="3" fill="none"/><path d="M24 20q-8 8-8 21h16q0-13-8-21z" fill="#3a2450" ${o}/><circle cx="24" cy="33" r="3" fill="#ffd23f"/>`),
  park: S(`<path d="M8 42L14 8h20l6 34" fill="none" ${o}/><path d="M19 8v23M29 8v23" ${o}/><rect x="16" y="30" width="16" height="5" rx="2" fill="#e4572e" ${o}/>`),
  hills: S(`<rect x="3" y="6" width="42" height="36" rx="8" fill="#cfe4ff"/><path d="M3 40l13-26 9 15 6-9 14 20z" fill="#7a8ac0" ${o}/><path d="M16 14l-5 9 5-2 5 1z" fill="#fff"/>`),
  kitchen: S(`<path d="M9 18h30v17q0 6-6 6H15q-6 0-6-6z" fill="#4a9ac8" ${o}/><path d="M6 18h36M9 24H4M39 24h5" ${o}/><path d="M16 12q-3-4 0-8M24 12q-3-4 0-8M32 12q-3-4 0-8" fill="none" ${o}/>`),
  space: S(`<circle cx="24" cy="24" r="21" fill="#2a2a5e"/><circle cx="24" cy="25" r="10" fill="#f0a05a" ${o}/><ellipse cx="24" cy="25" rx="19" ry="5" fill="none" stroke="#ffe0a0" stroke-width="3" transform="rotate(-18 24 25)"/><g fill="#fff"><circle cx="10" cy="14" r="1.500"/><circle cx="37" cy="10" r="1.500"/><circle cx="34" cy="39" r="1.500"/></g>`),
  library: S(`<rect x="6" y="8" width="36" height="32" rx="4" fill="#c98a5a" ${o}/><rect x="10" y="13" width="6" height="22" fill="#e4572e"/><rect x="18" y="13" width="6" height="22" fill="#4a86e0"/><rect x="26" y="13" width="6" height="22" fill="#5fae5a"/><rect x="34" y="13" width="4" height="22" fill="#ffd23f"/>`),
  treehouse: S(`<path d="M20 42V26h8v16z" fill="#8a5a34" ${o}/><rect x="10" y="14" width="28" height="16" rx="3" fill="#e8b878" ${o}/><path d="M6 16L24 4l18 12z" fill="#4fae5a" ${o}/>`),
  garden2: S(`<rect x="4" y="8" width="40" height="32" rx="6" fill="#a8e89a" ${o}/><circle cx="16" cy="24" r="6" fill="#ff7ab8"/><circle cx="32" cy="22" r="6" fill="#ffd23f"/>`),
  castle: S(`<path d="M8 40V14h8v6h6v-6h4v6h6v-6h8v26z" fill="#b8a8e8" ${o}/><path d="M19 40V28a5 5 0 0 1 10 0v12z" fill="#5a3a78"/>`),

  // Weather favs
  sunny: S(`<circle cx="24" cy="24" r="10" fill="#ffd23f" ${o}/><g ${o}><path d="M24 5v4M24 39v4M5 24h4M39 24h4M10 10l3 3M35 35l3 3M38 10l-3 3M13 35l-3 3"/></g>`),
  rainy: S(`<g fill="#b8d0e8" ${o}><circle cx="16" cy="20" r="8"/><circle cx="26" cy="16" r="10"/><circle cx="34" cy="21" r="7"/></g><path d="M14 33l-2 6M24 33l-2 6M34 33l-2 6" stroke="#3f9ad8" stroke-width="3" stroke-linecap="round"/>`),
  snowy: S(`<path d="M24 7v34M7 24h34M12 12l24 24M36 12L12 36" stroke="#6aaee8" stroke-width="3.5" stroke-linecap="round"/>`),
  windy: S(`<path d="M6 18h24q6 0 6-5t-6-5M6 26h30q5 0 5 5t-5 5M10 34h16" fill="none" stroke="#5ab4d8" stroke-width="3.5" stroke-linecap="round"/>`),
  stormy: S(`<g fill="#7a84a8" ${o}><circle cx="16" cy="18" r="8"/><circle cx="26" cy="14" r="10"/><circle cx="34" cy="19" r="7"/></g><path d="M25 24l-5 10h6l-4 9 10-12h-6z" fill="#ffd23f" ${o}/>`),
  starry: S(`<circle cx="24" cy="24" r="18" fill="#2a2a5e" ${o}/><path d="M24 12l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#ffd23f"/>`),

  // 16 Moods (original 8 + 8 new)
  happy: mood('#ffd84a', dots, M('M14 28q10 13 20 0z', '#a02a3a')),
  calm: mood('#a8e0c0', M('M13 21q4 4 8 0M27 21q4 4 8 0'), M('M17 31q7 4 14 0')),
  silly: mood('#ffb0d0', `<circle cx="17" cy="20" r="5" fill="#fff" ${o}/><circle cx="31" cy="20" r="3.500" fill="#fff" ${o}/><circle cx="18" cy="21" r="2" fill="${K}"/><circle cx="31" cy="20" r="1.500" fill="${K}"/>`, M('M15 30h18M24 30v5q0 4 4 4t4-4v-5', '#ff7a9a')),
  excited: mood('#ffb04a', M('M13 22l4-5 4 5M27 22l4-5 4 5'), M('M13 27h22q-2 12-11 12T13 27z', '#a02a3a')),
  sleepy: mood('#c8b8f0', M('M13 21h8M27 21h8'), '<ellipse cx="24" cy="32" rx="4" ry="5" fill="#5a3a6a"/>'),
  wobbly: mood('#b8d8f0', dots, M('M14 32q3-4 6 0t6 0 7 0')),
  cross: mood('#f08a6a', M('M12 16l9 4M36 16l-9 4') + `<circle cx="17" cy="23" r="2.500" fill="${K}"/><circle cx="31" cy="23" r="2.500" fill="${K}"/>`, M('M16 34q8-7 16 0')),
  sad: mood('#8ab4e8', dots, M('M16 35q8-7 16 0'), '<path d="M33 25q5 7 0 9-5-2 0-9z" fill="#dff2ff"/>'),
  proud: mood('#ffe27a', M('M13 19q4-3 8 0M27 19q4-3 8 0'), M('M15 29q9 8 18 0'), '<path d="M16 9l4-5 4 4 4-4 4 5z" fill="#ff9a2e"/>'),
  curious: mood('#98e4ff', `<circle cx="17" cy="21" r="4" fill="#fff" ${o}/><circle cx="31" cy="21" r="4" fill="#fff" ${o}/>` + dots, '<circle cx="24" cy="33" r="3.5" fill="#2a2440"/>'),
  cosy: mood('#ffc89a', M('M14 22q3 3 6 0M28 22q3 3 6 0'), M('M18 31q6 5 12 0'), '<circle cx="13" cy="27" r="3.5" fill="#ff7a8a" opacity=".5"/><circle cx="35" cy="27" r="3.5" fill="#ff7a8a" opacity=".5"/>'),
  brave: mood('#ff9a6a', M('M13 18l7 2M35 18l-7 2') + dots, M('M16 31q8 6 16 0')),
  giggly: mood('#ffc4e6', M('M13 21q4-4 8 0M27 21q4-4 8 0'), M('M15 28q9 11 18 0z', '#ff6b9d')),
  dreamy: mood('#d8c4ff', M('M14 21q3 4 6 0M28 21q3 4 6 0'), M('M19 31q5 4 10 0'), '<path d="M36 9l2 4 4 1-3 3 1 4-4-2-4 2 1-4-3-3 4-1z" fill="#ffd23f"/>'),
  hungry: mood('#ffe08a', dots, M('M15 30q9 7 18 0') + '<path d="M29 33q4 6 0 7t-4-5" fill="#ff6b8b"/>'),
  grateful: mood('#b8f0c8', M('M14 20q3-3 6 0M28 20q3-3 6 0'), M('M16 29q8 7 16 0'), '<path d="M24 14c-4-3-2-7 0-4 2-3 4 1 0 4z" fill="#ff5a7a"/>'),

  // 36 Treasures (original 12 + 24 new!)
  button: S(`<circle cx="24" cy="24" r="17" fill="#e4572e" ${o}/><circle cx="24" cy="24" r="12" fill="none" stroke="#fff6" stroke-width="2"/><g fill="${K}"><circle cx="20" cy="20" r="2.300"/><circle cx="28" cy="20" r="2.300"/><circle cx="20" cy="28" r="2.300"/><circle cx="28" cy="28" r="2.300"/></g>`),
  shell: S(`<path d="M24 42Q3 34 6 18q3-9 10-6 3-7 8-7t8 7q7-3 10 6 3 16-18 24z" fill="#ffc4b0" ${o}/><path d="M24 40V8M22 39L13 14M26 39l9-25" stroke="#e08a78" stroke-width="2.500" fill="none"/>`),
  feather: S(`<path d="M8 42Q10 12 38 5q5 22-22 29" fill="#5ab4d8" ${o}/><path d="M8 42Q18 22 35 10" fill="none" ${o}/>`),
  acorn: S(`<path d="M12 22h24q0 14-12 21Q12 36 12 22z" fill="#d9984a" ${o}/><path d="M8 22q0-11 16-11t16 11q-16 5-32 0z" fill="#8a5a34" ${o}/><path d="M24 11V5" ${o}/>`),
  marble: S(`<circle cx="24" cy="24" r="17" fill="#8ad8e8" ${o}/><path d="M12 20q12-10 14 4t11 6" stroke="#7a4ad0" stroke-width="6" fill="none"/><path d="M14 30q9-2 13 8" stroke="#ffd23f" stroke-width="4" fill="none"/><circle cx="17" cy="15" r="4" fill="#fffc"/>`),
  ticket: S(`<path d="M4 14h40v7q-5 3 0 6v7H4v-7q5-3 0-6z" fill="#ffd66b" ${o} transform="rotate(-10 24 24)"/><path d="M15 18v14M22 21h14M22 27h9" ${o} transform="rotate(-10 24 24)"/>`),
  key: S(`<circle cx="14" cy="17" r="10" fill="#e8b030" ${o}/><circle cx="14" cy="17" r="4" fill="#fff" ${o}/><path d="M21 24l19 17M33 35l5-5M38 40l4-4" ${o}/>`),
  pebble: S(`<path d="M7 31Q5 14 24 13t19 16q-2 11-19 11T7 31z" fill="#b8b4c8" ${o}/><path d="M12 25q12-6 28 2" stroke="#fff" stroke-width="4" fill="none"/>`),
  string: S(`<circle cx="22" cy="25" r="16" fill="#e8c890" ${o}/><path d="M9 20q14-10 27 2M7 28q14-12 30 2M11 36q12-14 26-4M20 9q12 8 8 31" fill="none" stroke="#a87a3a" stroke-width="2.500"/><path d="M36 33q8 0 8 9" fill="none" ${o}/>`),
  leaf: S(`<path d="M8 41Q2 14 40 6q4 34-26 32" fill="#f08a3a" ${o}/><path d="M8 41Q18 24 32 14M18 30l-3-9M22 25l12-1" fill="none" ${o}/>`),
  badge: S(`<circle cx="24" cy="24" r="17" fill="#6a5acd" ${o}/><path d="M24 12l3.600 8 8.400 1-6.300 5.700 1.800 8.300-7.500-4.300-7.500 4.300 1.800-8.300L12 21l8.400-1z" fill="#ffd23f" ${o}/>`),
  biscuit: S(`<circle cx="24" cy="24" r="17" fill="#d9a05a" ${o}/><g fill="#5a3420"><circle cx="17" cy="18" r="3"/><circle cx="29" cy="16" r="3"/><circle cx="32" cy="28" r="3"/><circle cx="20" cy="30" r="3"/></g><path d="M38 12q-6 1-5 6 5 2 8 0" fill="#fff" ${o}/>`),
  compass: S(`<circle cx="24" cy="24" r="17" fill="#ffd66b" ${o}/><circle cx="24" cy="24" r="12" fill="#fffaf0"/><path d="M24 13l4 11-4 11-4-11z" fill="#e4422e" ${o}/>`),
  coin: S(`<circle cx="24" cy="24" r="16" fill="#ffd23f" ${o}/><circle cx="24" cy="24" r="11" fill="none" stroke="#c98a10" stroke-width="2"/><path d="M24 16l2 5 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1z" fill="#c98a10"/>`),
  ring: S(`<circle cx="24" cy="28" r="12" fill="none" stroke="#ffd23f" stroke-width="5"/><path d="M18 14h12l-6 7z" fill="#7ae8ff" ${o}/>`),
  clover: S(`<g fill="#4fae5a" ${o}><circle cx="18" cy="18" r="7"/><circle cx="30" cy="18" r="7"/><circle cx="18" cy="29" r="7"/><circle cx="30" cy="29" r="7"/></g><path d="M24 30v13" ${o}/>`),
  pinecone: S(`<ellipse cx="24" cy="26" rx="12" ry="16" fill="#8a5a34" ${o}/><path d="M14 20l20 12M14 32l20-12M24 10v32" stroke="#5a3418" stroke-width="2"/>`),
  seaglass: S(`<path d="M12 20q10-12 24-4t2 22q-12 8-24-2t-2-16z" fill="#7ae8d8" ${o}/><path d="M17 19q6-4 12 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`),
  crayon: S(`<path d="M10 34l22-22 6 6-22 22-8 2z" fill="#ff5a7a" ${o}/><path d="M18 26l6 6M26 18l6 6" ${o}/>`),
  sticker: S(`<path d="M24 6l5 12 13 1-10 9 3 13-11-7-11 7 3-13-10-9 13-1z" fill="#ff9ad0" ${o}/>`),
  postcard: S(`<rect x="5" y="11" width="38" height="26" rx="4" fill="#fff6e0" ${o}/><rect x="31" y="15" width="8" height="8" fill="#4ac0e8" ${o}/><path d="M10 22h16M10 29h14" ${o}/>`),
  ribbon: S(`<path d="M24 24L8 14v20zM24 24l16-10v20z" fill="#ff6b9d" ${o}/><circle cx="24" cy="24" r="5" fill="#ffd23f" ${o}/>`),
  bell: S(`<path d="M24 9q12 0 13 18l4 6H7l4-6q1-18 13-18z" fill="#ffd23f" ${o}/><circle cx="24" cy="36" r="4" fill="#c98a10" ${o}/>`),
  snowglobe: S(`<circle cx="24" cy="21" r="15" fill="#d8f2ff" ${o}/><path d="M13 33h22l3 8H10z" fill="#8a5a34" ${o}/><path d="M24 13l-6 14h12z" fill="#3f9b57"/><circle cx="18" cy="16" r="1.5" fill="#fff"/><circle cx="30" cy="18" r="1.5" fill="#fff"/>`),
  bookmark: S(`<path d="M14 6h20v36l-10-8-10 8z" fill="#7a62d0" ${o}/><path d="M24 14l2 5 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1z" fill="#ffd23f"/>`),
  locket: S(`<path d="M24 40C8 27 14 11 24 19 34 11 40 27 24 40z" fill="#ffd23f" ${o}/><circle cx="24" cy="24" r="4" fill="#ff6b9d"/>`),
  magnet: S(`<path d="M12 10v16a12 12 0 0 0 24 0V10h-7v16a5 5 0 0 1-10 0V10z" fill="#e4422e" ${o}/><rect x="12" y="10" width="7" height="6" fill="#d0d8e8" ${o}/><rect x="29" y="10" width="7" height="6" fill="#d0d8e8" ${o}/>`),
  stamp: S(`<rect x="10" y="8" width="28" height="32" rx="3" fill="#ffe9a8" ${o} stroke-dasharray="3 2"/><circle cx="24" cy="24" r="8" fill="#e4572e"/>`),
  whistle: S(`<path d="M8 22h20a10 10 0 1 1-10 10H8z" fill="#4aa8ff" ${o}/><circle cx="28" cy="28" r="4" fill="#ffd23f"/>`),
  dice: S(`<rect x="9" y="9" width="30" height="30" rx="6" fill="#fff" ${o}/><g fill="${K}"><circle cx="17" cy="17" r="2.5"/><circle cx="31" cy="17" r="2.5"/><circle cx="24" cy="24" r="2.5"/><circle cx="17" cy="31" r="2.5"/><circle cx="31" cy="31" r="2.5"/></g>`),
  crystal: S(`<path d="M24 5l12 14-12 24-12-24z" fill="#b88aff" ${o}/><path d="M24 5v38M12 19h24" stroke="#fff8" stroke-width="2"/>`),
  crane: S(`<path d="M6 30l18-20 18 10-12 6 8 12-16-8z" fill="#7ae8ff" ${o}/>`),
  teabag: S(`<path d="M14 18h20l2 22H12z" fill="#f6e0b8" ${o}/><path d="M24 18V8h8" fill="none" ${o}/><rect x="30" y="8" width="7" height="7" fill="#e4572e" ${o}/>`),
  seed: S(`<path d="M24 8q14 14 0 32Q10 22 24 8z" fill="#c98a42" ${o}/><path d="M24 14v20" stroke="#7a4a20" stroke-width="2"/>`),
  watch: S(`<rect x="18" y="4" width="12" height="40" rx="3" fill="#4a86e0" ${o}/><circle cx="24" cy="24" r="11" fill="#fff" ${o}/><path d="M24 24v-6M24 24l5 3" ${o}/>`),
  photo: S(`<rect x="7" y="7" width="34" height="34" rx="3" fill="#fff" ${o}/><rect x="11" y="11" width="26" height="20" fill="#8ad8ff"/><circle cx="18" cy="18" r="3" fill="#ffd23f"/><path d="M11 31l8-9 6 6 5-5 7 8z" fill="#5fae5a"/>`),

  // UI icons
  note: S(`<path d="M5 12h38v26H5z" fill="#fff6e0" ${o}/><path d="M5 12l19 15 19-15" fill="#ffe3b0" ${o}/><path d="M24 33c-6-4-6-9-2.500-9 1.500 0 2.500 2 2.500 2s1-2 2.500-2c3.500 0 3.500 5-2.500 9z" fill="#e4422e"/>`),
  tall: S(`<rect x="15" y="4" width="18" height="40" rx="4" fill="#ffd66b" ${o}/><path d="M15 12h8M15 19h5M15 26h8M15 33h5M15 40h8" ${o}/>`),
  guess: S(`<path d="M12 38h24l3 6H9z" fill="#8a5a34" ${o}/><circle cx="24" cy="22" r="17" fill="#c8b8f8" ${o}/><path d="M14 18q3-7 9-8" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M24 15l2.200 5 5.300.6-4 3.700 1.100 5.200L24 27l-4.600 2.500 1.100-5.200-4-3.700 5.300-.6z" fill="#ffd23f"/>`),
  brush: S(`<path d="M28 21L41 5q4 1 2 5L31 25z" fill="#e8b06a" ${o}/><path d="M29 20q6 5 1 10-4 12-24 13 7-5 7-12 1-10 16-11z" fill="#6a5acd" ${o}/>`),
};

const cache = {};
export const pic = (k) => (ART[k] ? cache[k] ??= picture(ART[k], 144) : null);

export const HUES = {
  red: '#e4422e', orange: '#ff9a2e', yellow: '#ffd23f', green: '#4fae5a', turquoise: '#35c2c9', blue: '#2f7fe0',
  purple: '#8a4fd0', pink: '#f58ac0', brown: '#8a5a34', black: '#2a2440', grey: '#9a9ab0', white: '#ffffff',
  mint: '#8ee8c0', lavender: '#c4a8ff', coral: '#ff7a6b', gold: '#f2b824', navy: '#1d2d6a', peach: '#ffc49a',
};

export const NAME = {
  icecream: 'ice cream', stars: 'stargazing', gardens: 'gardening', bikes: 'riding bikes', books: 'reading',
  games: 'video games', trains: 'trains', mending: 'mending things', knitting: 'knitting', den: 'my den',
  bed: 'my bed', park: 'the park', kitchen: 'the kitchen', hills: 'the hills', seaside: 'the seaside',
  woods: 'the woods', space: 'space, one day', telly: 'watching telly', dinosaurs: 'dinosaurs', planes: 'planes',
  wobbly: 'worried', string: 'a ball of string', pebble: 'a stripy pebble', key: 'a mystery key', ticket: 'a ticket',
  button: 'a button', shell: 'a shell', feather: 'a feather', acorn: 'an acorn', marble: 'a marble', leaf: 'a leaf',
  badge: 'a badge', biscuit: 'half a biscuit', garden2: 'the garden', library: 'the library', treehouse: 'a treehouse',
  castle: 'a castle', seaglass: 'sea glass', snowglobe: 'a snow globe', crane: 'origami crane', teabag: 'a tea bag',
  seed: 'a magic seed', photo: 'a favourite photo', compass: 'a tiny compass', coin: 'a lucky coin', clover: 'four-leaf clover',
};
export const name = (k) => NAME[k] ?? k;

export const FAVES = [
  ['eat', 'Best thing to eat', ['pizza', 'noodles', 'strawberries', 'cake', 'apple', 'banana', 'carrot', 'icecream', 'chips', 'toast', 'cheese', 'rice', 'pancakes', 'watermelon', 'donut', 'taco', 'soup', 'cocoa']],
  ['animal', 'Best animal', ['cat', 'dog', 'rabbit', 'fox', 'owl', 'bear', 'frog', 'whale', 'elephant', 'penguin', 'tortoise', 'dinosaurs', 'panda', 'koala', 'unicorn', 'dragon']],
  ['colour', 'Best colour', Object.keys(HUES)],
  ['do', 'Best thing to do', ['football', 'books', 'music', 'bikes', 'games', 'painting', 'swimming', 'running', 'dancing', 'telly', 'gardens', 'trains', 'cars', 'camping', 'stars', 'sleeping', 'baking', 'puzzles', 'skating', 'kites', 'robots', 'lego', 'comics', 'origami']],
  ['place', 'Best place to be', ['bed', 'den', 'seaside', 'woods', 'park', 'hills', 'kitchen', 'space', 'library', 'treehouse', 'garden2', 'castle']],
  ['weather', 'Best kind of sky', ['sunny', 'rainy', 'snowy', 'windy', 'stormy', 'starry']],
];

export const MOODS = [
  'happy', 'calm', 'silly', 'excited', 'sleepy', 'wobbly', 'cross', 'sad',
  'proud', 'curious', 'cosy', 'brave', 'giggly', 'dreamy', 'hungry', 'grateful',
];

export const BITS = [
  'button', 'shell', 'feather', 'acorn', 'marble', 'ticket', 'key', 'pebble', 'string', 'leaf', 'badge', 'biscuit',
  'compass', 'coin', 'ring', 'clover', 'pinecone', 'seaglass', 'crayon', 'sticker', 'postcard', 'ribbon', 'bell', 'snowglobe',
  'bookmark', 'locket', 'magnet', 'stamp', 'whistle', 'dice', 'crystal', 'crane', 'teabag', 'seed', 'watch', 'photo',
];

export const GUESSES = [
  // Original 5 keys preserved verbatim
  ['learn', 'I will have learned to', ['whistle', 'do a cartwheel', 'swim further', 'tie any knot', 'cook something', 'ride faster']],
  ['grow', 'I will be taller by', ['a pea', 'a finger', 'a whole hand', 'a head']],
  ['hair', 'My hair will be', ['longer', 'shorter', 'just the same', 'a surprise']],
  ['sky', 'On that day the weather will be', ['sunny', 'rainy', 'windy', 'snowy', 'foggy']],
  ['laugh', 'I will still laugh at', ['burps', 'silly walks', 'my own jokes', 'everything']],
  // 10 new future-self question prompts!
  ['read', 'I will be reading books about', ['dragons', 'space', 'mysteries', 'animals', 'funny comics', 'real history']],
  ['food', 'My favourite snack will be', ['still the same', 'something spicy', 'fancy cakes', 'giant sandwiches']],
  ['shoe', 'My shoes will be', ['huge!', 'muddy from adventures', 'sparkly', 'still mismatched']],
  ['room', 'My bedroom will be', ['super tidy', 'full of forts', 'covered in drawings', 'exactly the same']],
  ['brave', 'Something scary that will feel easy:', ['the dark', 'jumping in the pool', 'riding without help', 'talking on stage']],
  ['make', 'I will have built or made', ['a huge blanket fort', 'a cool comic book', 'a real robot', 'a delicious cake']],
  ['pet', 'I will have met or hugged', ['a puppy', 'a fluffy cat', 'a horse', 'a cheeky frog', 'a penguin']],
  ['song', 'I will still know all the words to', ['a silly song', 'a lullaby', 'my own made-up tune', 'every song on earth']],
  ['travel', 'I will have visited', ['the seaside', 'a tall mountain', 'a new city', 'a secret woodland']],
  ['smile', 'The first thing I will do after opening this tin:', ['laugh out loud', 'show my family', 'eat a biscuit', 'bury another tin!']],
];

export const STARTS = [
  'Dear older me,', 'Today I', 'I am really good at', 'I am worried about', 'My best friend is', 'Please remember', 'A joke to cheer you up:',
  'Right now I am sitting in', 'My funniest memory this week is', 'The best thing I ate today was', 'I just learned how to',
  'My secret superpower is', 'Something I hope never changes:', 'A question for future me:', 'My favourite song right now is',
  'What made me laugh today:', 'My favourite toy or book is', 'If I could invent anything, it would be', 'A wish I am tucking inside:',
  'Don’t forget to be kind to', 'P.S. Look how neat my writing is!',
];
