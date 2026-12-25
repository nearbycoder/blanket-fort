// Eighty more puppets across animals, fantasy, ocean, dinosaurs, space, people, silly food/objects, and weather
const svg = (s, b = '0 0 64 64') => `<svg viewBox="${b}" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
const c = (x, y, r, f, m = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${m}/>`;
const e = (x, y, a, b, f, m = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${m}/>`;
const p = (d, f, m = '') => `<path d="${d}" fill="${f}" ${m}/>`;
const l = (d, k, w = 3, m = '') => `<path d="${d}" fill="none" stroke="${k}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${m}/>`;
const eyes = (a, b, y, r = 2.8) => c(a, y, r, '#1d2350') + c(b, y, r, '#1d2350');
const shine = (a, b, y, r = 1) => c(a - .8, y - .9, r, '#fff') + c(b - .8, y - .9, r, '#fff');
const grin = (x, y, w = 8) => l(`M${x - w / 2} ${y}q${w / 2} ${w * .7} ${w} 0`, '#1d2350', 2.4);
const cheeks = (a, b, y, f = '#ff8f9e') => c(a, y, 3, f, 'opacity=".6"') + c(b, y, 3, f, 'opacity=".6"');
const spike = (n, cx, cy, a, b) => Array.from({ length: n * 2 }, (_, i) => {
  const t = i / n * 3.1416, r = i % 2 ? b : a;
  return `${i ? 'L' : 'M'}${(cx + Math.sin(t) * r).toFixed(1)} ${(cy - Math.cos(t) * r).toFixed(1)}`;
}).join('') + 'z';

export const CAST3 = {
  // --- ANIMALS (12) ---
  dog: svg(
    e(12, 34, 9, 17, '#b56e32', 'transform="rotate(14 12 34)"') +
    e(52, 34, 9, 17, '#b56e32', 'transform="rotate(-14 52 34)"') +
    c(32, 33, 21, '#e8a454') +
    e(32, 41, 13, 10, '#f8d9a8') +
    eyes(24, 40, 29, 3.2) + shine(24, 40, 29) +
    e(32, 37, 5, 3.6, '#1d2350') +
    p('M29 45q3 10 6 0z', '#ff6f8a') +
    l('M32 40v4M26 44q6 4 6-1 0 5 6 1', '#1d2350', 2) +
    p('M17 53q15 7 30 0v5q-15 7-30 0z', '#e8384a') + c(32, 59, 3.5, '#ffd23a')
  ),
  duck: svg(
    p('M28 12q4-10 8-2 6-8 6 4z', '#ffcf2a') +
    c(32, 36, 22, '#ffe04a') +
    p('M10 38q-6 6-2 15l10-5zM54 38q6 6 2 15l-10-5z', '#ffcf2a') +
    eyes(24, 40, 31, 3.2) + shine(24, 40, 31) +
    cheeks(17, 47, 37) +
    e(32, 40, 12, 6.5, '#ff8a2a') +
    l('M23 41q9 5 18 0', '#c85a10', 2)
  ),
  elephant: svg(
    e(10, 32, 11, 18, '#8fa8c8') + e(54, 32, 11, 18, '#8fa8c8') +
    e(11, 33, 7, 13, '#f2b8c8') + e(53, 33, 7, 13, '#f2b8c8') +
    c(32, 32, 20, '#9eb6d6') +
    eyes(23, 41, 29, 3) + shine(23, 41, 29) +
    cheeks(17, 47, 35) +
    p('M27 36h10q1 14 10 15 4 0 3-5h5q2 11-8 12-16 1-20-22z', '#8fa8c8') +
    l('M29 41h6M30 46h6', '#6e88aa', 1.8)
  ),
  giraffe: svg(
    l('M24 16l-3-10M40 16l3-10', '#d89a28', 3.5) +
    c(21, 5, 3.5, '#7a441a') + c(43, 5, 3.5, '#7a441a') +
    e(14, 22, 8, 4.5, '#f2c44a', 'transform="rotate(-20 14 22)"') +
    e(50, 22, 8, 4.5, '#f2c44a', 'transform="rotate(20 50 22)"') +
    e(32, 34, 18, 22, '#ffd052') +
    c(21, 22, 3.5, '#b86820') + c(44, 26, 4, '#b86820') + c(18, 36, 3, '#b86820') +
    e(32, 46, 14, 10, '#fff0c4') +
    eyes(24, 40, 31, 3) + shine(24, 40, 31) +
    c(27, 45, 1.8, '#7a441a') + c(37, 45, 1.8, '#7a441a') +
    grin(32, 50, 10)
  ),
  panda: svg(
    c(14, 15, 9, '#23273a') + c(50, 15, 9, '#23273a') +
    c(32, 36, 23, '#fff', 'stroke="#d8dce8" stroke-width="2"') +
    e(23, 34, 7, 9, '#23273a', 'transform="rotate(18 23 34)"') +
    e(41, 34, 7, 9, '#23273a', 'transform="rotate(-18 41 34)"') +
    c(24, 33, 3, '#fff') + c(40, 33, 3, '#fff') +
    eyes(24.5, 39.5, 33, 1.8) +
    e(32, 42, 4.5, 3, '#23273a') +
    cheeks(16, 48, 42) +
    l('M32 45v3M27 48q5 4 5-1 0 5 5 1', '#23273a', 2) +
    p('M44 50q8-4 14 2-6 6-14-2z', '#5fb84a')
  ),
  koala: svg(
    c(11, 27, 11, '#8c96a8') + c(53, 27, 11, '#8c96a8') +
    c(12, 28, 6.5, '#e8ecf2') + c(52, 28, 6.5, '#e8ecf2') +
    c(32, 36, 21, '#9ea8ba') +
    eyes(22, 42, 33, 3) + shine(22, 42, 33) +
    e(32, 39, 5.5, 8.5, '#2b3248') +
    cheeks(16, 48, 41) + grin(32, 50, 8)
  ),
  monkey: svg(
    c(10, 31, 9, '#9e5d32') + c(54, 31, 9, '#9e5d32') +
    c(11, 31, 5.5, '#f2c49b') + c(53, 31, 5.5, '#f2c49b') +
    p('M32 10q6-7 10 2-6 0-10 4-4-6-8-2 3-7 8-4z', '#9e5d32') +
    c(32, 34, 21, '#9e5d32') +
    c(24, 29, 10, '#f2c49b') + c(40, 29, 10, '#f2c49b') +
    e(32, 43, 17, 12, '#f2c49b') +
    eyes(24, 40, 30, 3) + shine(24, 40, 30) +
    c(29, 39, 1.5, '#6b3b1c') + c(35, 39, 1.5, '#6b3b1c') +
    grin(32, 45, 14) + cheeks(17, 47, 41)
  ),
  tiger: svg(
    c(14, 16, 8, '#ff9830') + c(50, 16, 8, '#ff9830') +
    c(14, 16, 4.5, '#ffe0b0') + c(50, 16, 4.5, '#ffe0b0') +
    c(32, 35, 22, '#ff9830') +
    p('M26 14l6 8 6-8zM11 29l9 3-9 4zM53 29l-9 3 9 4zM12 40l8 1-7 5zM52 40l-8 1 7 5z', '#2a2238') +
    e(32, 44, 14, 10, '#fff4e0') +
    eyes(23, 41, 31, 3) + shine(23, 41, 31) +
    p('M28 38h8l-4 5z', '#ff6a7a') +
    l('M32 43v4M26 47q6 4 6-1 0 5 6 1', '#2a2238', 2.2)
  ),
  sheep: svg(
    e(9, 32, 8, 5, '#ffb8c8', 'transform="rotate(-25 9 32)"') +
    e(55, 32, 8, 5, '#ffb8c8', 'transform="rotate(25 55 32)"') +
    c(18, 22, 11, '#fff') + c(32, 15, 12, '#fff') + c(46, 22, 11, '#fff') +
    c(14, 38, 10, '#fff') + c(50, 38, 10, '#fff') + c(22, 50, 10, '#fff') + c(42, 50, 10, '#fff') +
    e(32, 37, 16, 15, '#ffd9c8') +
    c(26, 20, 7, '#fff') + c(35, 19, 8, '#fff') + c(42, 22, 6, '#fff') +
    eyes(25, 39, 35, 2.8) + shine(25, 39, 35) +
    cheeks(20, 44, 41) + grin(32, 43, 8)
  ),
  cow: svg(
    p('M18 16q-6-10 4-11 2 6 4 10zM46 16q6-10-4-11-2 6-4 10z', '#f2d49b') +
    e(10, 24, 8, 4.5, '#fff', 'transform="rotate(-18 10 24)"') +
    e(54, 24, 8, 4.5, '#fff', 'transform="rotate(18 54 24)"') +
    c(32, 34, 21, '#fff', 'stroke="#d8dce8" stroke-width="1.8"') +
    p('M14 22q12-8 14 4-4 12-14 6zM42 16q10 2 9 14-8 2-11-6z', '#2b2d42') +
    e(32, 45, 18, 12, '#ffb8ca') +
    eyes(23, 41, 30, 3) + shine(23, 41, 30) +
    e(25, 43, 2.6, 1.8, '#a04a68') + e(39, 43, 2.6, 1.8, '#a04a68') +
    grin(32, 49, 10)
  ),
  bee: svg(
    e(15, 20, 11, 8, '#d4f4ff', 'transform="rotate(-25 15 20)" opacity=".9"') +
    e(49, 20, 11, 8, '#d4f4ff', 'transform="rotate(25 49 20)" opacity=".9"') +
    l('M25 18q-5-10-10-8M39 18q5-10 10-8', '#26243a', 2.4) +
    c(15, 10, 2.5, '#26243a') + c(49, 10, 2.5, '#26243a') +
    e(32, 37, 21, 19, '#ffd83a') +
    p('M13 31h38v6H13zM14 43h36v6H14z', '#26243a') +
    c(32, 28, 13, '#ffe252') +
    eyes(26, 38, 27, 2.8) + shine(26, 38, 27) +
    cheeks(21, 43, 31) + grin(32, 32, 8)
  ),
  butterfly: svg(
    e(15, 25, 14, 14, '#ff78b8') + e(49, 25, 14, 14, '#ff78b8') +
    e(18, 46, 11, 11, '#ffb84a') + e(46, 46, 11, 11, '#ffb84a') +
    c(14, 24, 6, '#ffe27a') + c(50, 24, 6, '#ffe27a') +
    c(18, 46, 4.5, '#7ae8ff') + c(46, 46, 4.5, '#7ae8ff') +
    l('M28 16q-5-10-11-7M36 16q5-10 11-7', '#3a2b60', 2.2) +
    c(17, 9, 2.5, '#ffd23a') + c(47, 9, 2.5, '#ffd23a') +
    e(32, 38, 8, 19, '#5e3fa8') +
    c(32, 24, 10, '#7a58c8') +
    eyes(28, 36, 23, 2.2) + grin(32, 27, 6)
  ),

  // --- FAIRY TALE & FANTASY (10) ---
  witch: svg(
    p('M32 2L14 26h36z', '#4a2882') +
    e(32, 26, 28, 6, '#391d68') +
    p('M20 20h24v5H20z', '#ff9830') + p('M29 19h6v7h-6z', '#ffd23a') +
    p('M12 36q0 20 8 24h24q8-4 8-24z', '#2a1a4a') +
    c(32, 40, 15, '#9ee07a') +
    eyes(26, 38, 38, 2.8) + shine(26, 38, 38) +
    cheeks(21, 43, 43, '#ff8fd0') + grin(32, 45, 9) +
    p('M20 62q12-10 24 0z', '#5e35a8')
  ),
  goblin: svg(
    p('M14 28L2 20l8 18zM50 28l12-8-8 18z', '#7ec848') +
    c(32, 36, 20, '#8ed856') +
    c(24, 32, 5.5, '#fff6a0') + c(40, 32, 5.5, '#fff6a0') +
    eyes(25, 39, 32, 2.6) +
    e(32, 38, 4, 2.8, '#5ea82e') +
    p('M20 44q12 9 24 0q-12 14-24 0z', '#2a1e40') +
    p('M25 45h4v4h-4z', '#ffd23a') + p('M35 45h4v4h-4z', '#fff') +
    p('M18 62q14-12 28 0z', '#8a5228')
  ),
  elf: svg(
    p('M14 34L3 27l9 15zM50 34l11-7-9 15z', '#f7c9a0') +
    c(32, 37, 16, '#f7c9a0') +
    p('M14 30Q18 6 46 6q-8 14-4 24z', '#38a85a') +
    p('M13 28q19-6 38 0v5q-19-6-38 0z', '#ffd23a') +
    eyes(26, 38, 36, 2.8) + shine(26, 38, 36) +
    cheeks(21, 43, 42) + grin(32, 44, 8) +
    p('M18 62q14-12 28 0z', '#2e884a')
  ),
  prince: svg(
    p('M16 28q0-18 16-18t16 18z', '#6b3e1e') +
    c(32, 37, 16, '#f2bc92') +
    p('M16 32q8-12 16-12t16 12q-8-5-16-5t-16 5z', '#6b3e1e') +
    p('M18 19l4-10 10 6 10-6 4 10z', '#ffd23a', 'stroke="#d99a10" stroke-width="1.5"') +
    c(32, 15, 2.8, '#3f9fdc') +
    eyes(26, 38, 37, 2.8) + shine(26, 38, 37) +
    cheeks(21, 43, 42) + grin(32, 44, 8) +
    p('M16 64q16-16 32 0z', '#3f7fe8') + c(32, 57, 3, '#ffd23a')
  ),
  princess: svg(
    p('M32 2l22 14q6 14 2 34-8-14-12-26z', '#ffb8e0', 'opacity=".8"') +
    p('M32 2L20 24h24z', '#ff68b4') +
    p('M12 40q0-20 20-20t20 20q4 16-6 18H18q-10-2-6-18z', '#f2b84a') +
    c(32, 39, 15, '#fce0c4') +
    p('M17 34q8-10 15-10t15 10q-8-4-15-4t-15 4z', '#f2b84a') +
    eyes(26, 38, 38, 2.8) + shine(26, 38, 38) +
    cheeks(21, 43, 43) + grin(32, 45, 8) +
    p('M18 64q14-13 28 0z', '#ff78c4')
  ),
  genie: svg(
    p('M18 64q4-16 14-16t14 16z', '#38d8c8') +
    c(32, 36, 16, '#4ae8d8') +
    p('M13 28q0-18 19-18t19 18q-19 6-38 0z', '#9a4ae8') +
    p('M15 24q17 6 34 0', '#ffd23a', 'fill="none" stroke="#ffd23a" stroke-width="2.5"') +
    c(32, 16, 4.5, '#ff4878') +
    eyes(26, 38, 36, 2.8) + shine(26, 38, 36) +
    grin(32, 43, 10) +
    p('M10 56q6-4 12 0M42 56q6-4 12 0', '#ffd23a', 'fill="none" stroke="#ffd23a" stroke-width="3" stroke-linecap="round"')
  ),
  phoenix: svg(
    p('M32 2q8 10 4 18 10-8 14 2-6 8-10 10H24q-4-2-10-10 4-10 14-2-4-8 4-18z', '#ff5238') +
    p('M6 42q10-16 20-8v22q-12 2-20-14zM58 42q-10-16-20-8v22q12 2 20-14z', '#ff8c28') +
    c(32, 36, 17, '#ffb830') +
    eyes(25, 39, 34, 3) + shine(25, 39, 34) +
    p('M26 39h12l-6 9z', '#ff5238') +
    p('M22 52q10 10 20 0z', '#ffe26a')
  ),
  griffin: svg(
    p('M10 16l8 12-10 2zM54 16l-8 12 10 2z', '#d88c28') +
    p('M8 44q6-14 16-8v20q-10 2-16-12zM56 44q-6-14-16-8v20q10 2 16-12z', '#f2b84a') +
    c(32, 34, 18, '#fff6e4') +
    eyes(24, 40, 31, 3) + shine(24, 40, 31) +
    p('M25 36q7-4 14 0l-7 11z', '#ffae28') +
    p('M18 52q14 12 28 0z', '#e8a238')
  ),
  troll: svg(
    p('M16 24L12 4l12 12 8-14 8 14 12-12-4 20z', '#42d8c8') +
    c(12, 36, 7, '#7ab87a') + c(52, 36, 7, '#7ab87a') +
    e(32, 38, 20, 19, '#88c888') +
    eyes(24, 39, 34, 3) + shine(24, 39, 34) +
    e(32, 41, 6, 4.5, '#68a468') +
    grin(32, 48, 12) + cheeks(19, 45, 43)
  ),
  pegasus: svg(
    p('M2 34q8-18 22-8l-6 18q-12 2-16-10zM62 34q-8-18-22-8l6 18q12 2 16-10z', '#fff', 'stroke="#d8c8f0" stroke-width="1.5"') +
    p('M18 20l2-12 8 9zM38 17l8-9 2 12z', '#e8d4ff') +
    e(32, 36, 16, 19, '#f4ecff', 'stroke="#d8c8f0" stroke-width="1.5"') +
    e(32, 47, 13, 9, '#ffd8ee') +
    eyes(25, 39, 33, 3) + shine(25, 39, 33) +
    c(28, 46, 1.6, '#b06898') + c(36, 46, 1.6, '#b06898') +
    grin(32, 50, 7) +
    p('M28 14q12-4 14 10-8-4-14-10z', '#ffd23a')
  ),

  // --- OCEAN (10) ---
  shark: svg(
    p('M28 14l8-12 6 16z', '#4a90c8') +
    p('M6 42l12-8v14zM58 42l-12-8v14z', '#4a90c8') +
    e(32, 36, 22, 20, '#5ea4dc') +
    p('M14 40q18 20 36 0q-18 16-36 0z', '#fff') +
    e(32, 48, 17, 9, '#fff') +
    eyes(22, 42, 30, 3) + shine(22, 42, 30) +
    p('M19 42h26l-3 5-4-5-3 5-3-5-3 5-4-5-3 5z', '#fff', 'stroke="#2b3d68" stroke-width="1.6"')
  ),
  dolphin: svg(
    p('M28 12q8-10 12 4z', '#54b8ec') +
    p('M6 40q8-8 14-2l-6 12zM58 40q-8-8-14-2l6 12z', '#54b8ec') +
    e(32, 36, 20, 21, '#68c8f8') +
    e(32, 44, 15, 13, '#e2f6ff') +
    e(32, 41, 10, 5, '#68c8f8') +
    eyes(22, 42, 31, 3) + shine(22, 42, 31) +
    grin(32, 44, 12) + cheeks(17, 47, 37)
  ),
  crab: svg(
    l('M16 32L8 16M48 32l8-16', '#e84048', 4) +
    p('M2 14a8 8 0 1 1 12 6l-5-6 6-4zM62 14a8 8 0 1 0-12 6l5-6-6-4z', '#e84048') +
    l('M24 26v-10M40 26v-10', '#e84048', 3.5) +
    c(24, 14, 5, '#fff') + c(40, 14, 5, '#fff') +
    eyes(24, 40, 14, 2.6) +
    l('M12 42L4 48M14 48L6 56M52 42l8 6M50 48l8 8', '#d43038', 3.5) +
    e(32, 41, 21, 15, '#ff5058') +
    cheeks(19, 45, 42, '#ffb8a0') + grin(32, 44, 14)
  ),
  jellyfish: svg(
    l('M16 40q-4 10 2 20M26 42q4 10-2 20M38 42q-4 10 2 20M48 40q4 10-2 20', '#c888ff', 4) +
    p('M8 38Q8 8 32 8t24 30q-6 6-12 0-6 6-12 0-6 6-12 0-6 6-12 0z', '#d89eff') +
    c(22, 18, 4, '#f0d8ff') + c(40, 16, 3, '#f0d8ff') +
    eyes(24, 40, 28, 3) + shine(24, 40, 28) +
    cheeks(18, 46, 33) + grin(32, 33, 9)
  ),
  seahorse: svg(
    p('M20 12l-6 4 6 4-6 5 6 4-6 5 6 4z', '#ff7060') +
    p('M32 10q16 0 16 14 0 10-8 14 8 6 4 16-4 8-12 6-6-2-4-8 2-4 6-2 2 2 0 4 4 2 4-4 0-6-8-10-10-4-10-16 0-18 12-18z', '#ffaa48') +
    p('M44 22l12 2-12 6z', '#ffaa48') +
    c(36, 20, 4.5, '#fff') + c(37, 20, 2.4, '#1d2350') +
    cheeks(30, 30, 26)
  ),
  turtle: svg(
    e(12, 42, 9, 5, '#58c068', 'transform="rotate(-25 12 42)"') +
    e(52, 42, 9, 5, '#58c068', 'transform="rotate(25 52 42)"') +
    e(32, 42, 22, 16, '#2e8854') +
    p('M18 38l14-8 14 8-6 12H24z', '#44a86c') +
    c(32, 24, 13, '#68d078') +
    eyes(26, 38, 22, 2.8) + shine(26, 38, 22) +
    cheeks(22, 42, 27) + grin(32, 28, 8)
  ),
  starfish: svg(
    p(spike(5, 32, 34, 29, 14), '#ff7f78', 'stroke="#e85a58" stroke-width="2" stroke-linejoin="round"') +
    c(32, 16, 2.5, '#ffd0c8') + c(17, 29, 2.5, '#ffd0c8') + c(47, 29, 2.5, '#ffd0c8') +
    c(22, 48, 2.5, '#ffd0c8') + c(42, 48, 2.5, '#ffd0c8') +
    eyes(26, 38, 32, 2.8) + shine(26, 38, 32) +
    cheeks(21, 43, 37, '#ffe08a') + grin(32, 38, 8)
  ),
  narwhal: svg(
    p('M29 20L32 1l3 19z', '#ffd858') +
    l('M30 14l4-2M30.5 9l3-1.5', '#d99a10', 1.4) +
    p('M6 42q8-6 14 2l-10 8zM58 42q-8-6-14 2l10 8z', '#6ec4e8') +
    e(32, 39, 22, 18, '#7ed2f4') +
    e(32, 47, 16, 10, '#e6f8ff') +
    eyes(22, 42, 35, 3) + shine(22, 42, 35) +
    cheeks(16, 48, 40) + grin(32, 42, 10)
  ),
  clownfish: svg(
    p('M4 34l14-12v24z', '#ff7828') +
    e(35, 34, 21, 17, '#ff7828') +
    p('M24 19q4 15 0 30h7q4-15 0-30zM41 18q4 16 0 32h6q4-16 0-32z', '#fff', 'stroke="#232238" stroke-width="2"') +
    c(49, 30, 4.5, '#fff') + c(50, 30, 2.4, '#1d2350') +
    l('M47 40q5 3 8-1', '#1d2350', 2.2)
  ),
  walrus: svg(
    e(32, 36, 22, 21, '#9c6e54') +
    p('M23 44l3 16 4-16zM34 44l3 16 4-16z', '#fff8e8') +
    e(24, 41, 10, 7, '#c89b7e') + e(40, 41, 10, 7, '#c89b7e') +
    c(20, 40, 1.3, '#6e4630') + c(24, 43, 1.3, '#6e4630') + c(44, 40, 1.3, '#6e4630') + c(40, 43, 1.3, '#6e4630') +
    e(32, 35, 5, 3.5, '#5a3626') +
    eyes(23, 41, 27, 3) + shine(23, 41, 27) + cheeks(15, 49, 34)
  ),

  // --- DINOSAURS (10) ---
  trex: svg(
    p('M14 64V34q0-24 22-24h14q10 0 10 12t-12 12H36v30z', '#e85840') +
    p('M22 64V44q7-6 14 0v20z', '#ffd4a0') +
    c(34, 19, 5, '#fff') + c(35.5, 19, 2.5, '#1d2350') +
    p('M39 28h17l-2 4-3-4-3 4-3-4-3 4z', '#fff') +
    l('M38 28h18', '#8a2418', 2) +
    l('M34 45l8 2', '#c8402c', 4.5)
  ),
  triceratops: svg(
    p('M6 34Q6 8 32 8t26 26q0 12-10 16H16Q6 46 6 34z', '#4a8ae0') +
    p('M14 20l-6-12 12 8zM50 20l6-12-12 8z', '#fff4d4') +
    e(32, 39, 19, 17, '#5ea0f4') +
    p('M29 36l3-10 3 10z', '#fff4d4') +
    eyes(22, 42, 35, 3) + shine(22, 42, 35) +
    cheeks(16, 48, 41) + grin(32, 47, 12)
  ),
  stego: svg(
    p('M14 26l4-14 8 10zM26 20l6-14 6 14zM38 22l8-10 4 14z', '#ffd23a') +
    e(32, 39, 23, 18, '#38b8a8') +
    e(32, 48, 16, 8, '#a8f0e4') +
    eyes(23, 41, 35, 3) + shine(23, 41, 35) +
    cheeks(17, 47, 41) + grin(32, 43, 10)
  ),
  bronto: svg(
    p('M22 64V26q0-18 14-18 14 0 14 14t-12 14h-4v28z', '#a87ce8') +
    c(36, 19, 4.5, '#fff') + c(37.5, 19, 2.3, '#1d2350') +
    l('M36 27q6 3 11-1', '#5a3a98', 2.2) +
    p('M46 26q8-6 14 0-6 6-14 0z', '#5fb84a') +
    c(26, 44, 3, '#c8a8f8') + c(30, 54, 2.5, '#c8a8f8')
  ),
  ptero: svg(
    p('M2 30q12-14 24 0l-6 16q-12 0-18-16zM62 30q-12-14-24 0l6 16q12 0 18-16z', '#ff7868') +
    p('M24 22L10 6l24 8z', '#e85848') +
    c(32, 32, 14, '#ff8e7e') +
    eyes(27, 37, 29, 2.6) + shine(27, 37, 29) +
    p('M24 35h16l-8 14z', '#ffd23a')
  ),
  ankylo: svg(
    p('M8 32l-6-4 8-4zM56 32l6-4-8-4zM14 20l-4-8 10 4zM50 20l4-8-10 4z', '#ffd23a') +
    e(32, 38, 22, 18, '#6ca848') +
    p('M14 34h36v6H14z', '#548c34') +
    eyes(23, 41, 32, 3) + shine(23, 41, 32) +
    cheeks(17, 47, 42) + grin(32, 46, 12)
  ),
  spino: svg(
    p('M16 32Q14 4 32 4t16 28z', '#ff5898') +
    l('M24 12v18M32 6v24M40 12v18', '#ffd23a', 2.4) +
    e(32, 42, 22, 17, '#4ca8d8') +
    eyes(23, 41, 37, 3) + shine(23, 41, 37) +
    grin(32, 47, 14) + cheeks(17, 47, 43)
  ),
  raptor: svg(
    p('M20 18l-8-12 14 6 4-10 6 10 10-6-4 12z', '#ff8c38') +
    p('M14 62V32q0-18 20-18h14q10 0 10 10t-10 10H36v28z', '#38b8c8') +
    c(34, 22, 4.5, '#fff') + c(35.5, 22, 2.3, '#1d2350') +
    l('M40 29q7 2 13-2', '#1d4a58', 2.2) +
    p('M43 30l2 3 2-3zM49 29l2 3 2-3z', '#fff')
  ),
  plesio: svg(
    p('M6 52q10-12 18 0l-6 8zM58 52q-10-12-18 0l6 8z', '#3a8ad8') +
    p('M24 62V26q0-16 12-16t12 14q0 12-10 12h-2v26z', '#52a4f0') +
    c(36, 20, 4.2, '#fff') + c(37.5, 20, 2.2, '#1d2350') +
    cheeks(31, 41, 25) + l('M35 28q5 3 9-1', '#1d3a68', 2)
  ),
  eggling: svg(
    c(32, 26, 15, '#ffe052') +
    p('M28 12l4-8 4 8z', '#ff9838') +
    eyes(26, 38, 25, 2.8) + shine(26, 38, 25) +
    cheeks(21, 43, 30) + grin(32, 31, 8) +
    p('M12 36l7 6 6-7 7 7 7-7 6 7 7-6q2 24-20 26Q10 60 12 36z', '#fff8e8', 'stroke="#d8ccb0" stroke-width="2"') +
    c(22, 49, 3, '#a8d8e8') + c(40, 47, 3.5, '#ffb8c8') + c(31, 55, 2.5, '#a8e0a0')
  ),

  // --- SPACE & SCI-FI (10) ---
  martian: svg(
    l('M22 18l-8-12M42 18l8-12', '#e848a8', 3.5) +
    c(14, 6, 4, '#ffd23a') + c(50, 6, 4, '#ffd23a') +
    e(32, 38, 21, 20, '#f262b8') +
    c(20, 34, 5, '#fff') + c(32, 28, 5.5, '#fff') + c(44, 34, 5, '#fff') +
    c(20, 34, 2.4, '#1d2350') + c(32, 28, 2.6, '#1d2350') + c(44, 34, 2.4, '#1d2350') +
    grin(32, 46, 14)
  ),
  saucer: svg(
    p('M16 32q0-20 16-20t16 20z', '#9ef0ff', 'stroke="#5ab8d8" stroke-width="2"') +
    c(32, 26, 8, '#8fe06a') + eyes(29, 35, 25, 1.8) + grin(32, 29, 5) +
    e(32, 38, 29, 12, '#c8d2e8', 'stroke="#8894b4" stroke-width="2"') +
    c(16, 39, 3.2, '#ffd23a') + c(27, 43, 3.2, '#ff6888') + c(38, 43, 3.2, '#58f088') + c(49, 39, 3.2, '#ffd23a') +
    p('M22 49h20l6 12H16z', '#ffd23a', 'opacity=".45"')
  ),
  astrocat: svg(
    c(32, 33, 25, '#eef2fc', 'stroke="#b4c0dc" stroke-width="3"') +
    c(32, 33, 19, '#2b3a7a') +
    p('M20 28l-2-10 9 5zM44 28l2-10-9 5z', '#ff9e44') +
    c(32, 35, 13, '#ff9e44') +
    eyes(27, 37, 34, 2.4) + shine(27, 37, 34, .8) +
    p('M30 38h4l-2 2.5z', '#ff6f8a') + grin(32, 42, 7) +
    l('M18 22q6-6 14-6', '#ffffffb0', 3)
  ),
  cyborg: svg(
    l('M32 14V4', '#8a98b8', 3.5) + c(32, 4, 3.5, '#4ae8ff') +
    p('M12 16h40v36H12z', '#c4d0e4', 'rx="10" stroke="#7c8aa8" stroke-width="2"') +
    p('M16 24h32v14H16z', '#222b48', 'rx="6"') +
    c(24, 31, 4, '#4ae8ff') + c(40, 31, 4, '#4ae8ff') +
    p('M26 44h12v4H26z', '#ffd23a') +
    c(8, 34, 4, '#ff6888') + c(56, 34, 4, '#ff6888')
  ),
  comet: svg(
    p('M34 38L58 8l-6 22 10-4-18 24z', '#7ae8ff') +
    p('M30 40L54 16l-8 22z', '#ffd858') +
    c(24, 38, 18, '#ffe26a', 'stroke="#ffb02a" stroke-width="2"') +
    c(18, 35, 5, '#42b8f0', 'stroke="#2b3a7a" stroke-width="2"') +
    c(30, 35, 5, '#42b8f0', 'stroke="#2b3a7a" stroke-width="2"') +
    eyes(18, 30, 35, 2) + grin(24, 45, 9)
  ),
  saturn: svg(
    c(32, 32, 18, '#ffb068') +
    p('M15 26q17 4 34 0M15 38q17 4 34 0', '#ff8c42', 'fill="none" stroke="#ff8c42" stroke-width="3"') +
    e(32, 34, 29, 8, 'none', 'stroke="#ffe08a" stroke-width="5" transform="rotate(-18 32 34)"') +
    eyes(26, 38, 30, 2.8) + shine(26, 38, 30) +
    cheeks(21, 43, 35) + grin(32, 36, 8)
  ),
  rocketbot: svg(
    p('M20 46L8 58l14-4zM44 46l12 12-14-4z', '#e8384a') +
    p('M26 52h12l-6 11z', '#ffa828') +
    p('M32 4q16 14 14 48H18Q16 18 32 4z', '#f4f6fc', 'stroke="#b4c0dc" stroke-width="2"') +
    p('M24 14q8-10 16 0z', '#e8384a') +
    c(32, 29, 9, '#4ac8f0', 'stroke="#8a98b8" stroke-width="2.5"') +
    eyes(28.5, 35.5, 29, 2.2) + grin(32, 33, 6) +
    c(26, 44, 2.5, '#ffd23a') + c(38, 44, 2.5, '#58d878')
  ),
  starboy: svg(
    p(spike(5, 32, 34, 29, 14), '#ffe052', 'stroke="#f2a818" stroke-width="2" stroke-linejoin="round"') +
    p('M24 18q8-14 22-8-6 10-12 10z', '#4a62d8') + c(46, 10, 3.5, '#fff') +
    eyes(26, 38, 33, 2.8) + shine(26, 38, 33) +
    cheeks(21, 43, 38) + grin(32, 39, 8)
  ),
  moonbug: svg(
    l('M24 18q-6-12-12-8M40 18q6-12 12-8', '#8a5ae0', 3) +
    c(12, 10, 3.5, '#78f8d8') + c(52, 10, 3.5, '#78f8d8') +
    e(32, 38, 21, 18, '#9868f0') +
    c(19, 32, 4, '#7848c8') + c(46, 44, 3.5, '#7848c8') +
    eyes(24, 40, 34, 3.2) + shine(24, 40, 34) +
    cheeks(18, 46, 40, '#78f8d8') + grin(32, 43, 10)
  ),
  nebula: svg(
    c(18, 34, 15, '#7a4ae8') + c(46, 34, 15, '#e858b8') + c(32, 24, 17, '#4a78f0') + c(32, 42, 16, '#9a58f0') +
    c(15, 22, 2, '#fff') + c(49, 20, 2.5, '#ffd23a') + c(48, 46, 2, '#fff') + c(16, 46, 2, '#78f8ff') +
    eyes(25, 39, 33, 3.2) + shine(25, 39, 33) + grin(32, 41, 10)
  ),

  // --- COMMUNITY & JOBS (10) ---
  firefighter: svg(
    c(32, 39, 16, '#e0a074') +
    p('M8 29q24-6 48 0l-4-6q-20-16-40 0z', '#e83838') +
    p('M14 25q18-22 36 0z', '#dc2828') +
    p('M26 15h12v10l-6 4-6-4z', '#ffd23a') +
    eyes(26, 38, 38, 2.8) + shine(26, 38, 38) +
    cheeks(21, 43, 44) + grin(32, 46, 9) +
    p('M16 64q16-12 32 0z', '#2a3250') + p('M22 57h20v4H22z', '#ffd23a')
  ),
  doctor: svg(
    p('M15 34q0-18 17-18t17 18z', '#3a2a24') +
    c(32, 37, 16, '#9e6844') +
    l('M16 24q16-5 32 0', '#b8c4dc', 3) +
    c(32, 20, 6.5, '#e2e8f8', 'stroke="#8a98b8" stroke-width="2"') +
    eyes(26, 38, 37, 2.8) + shine(26, 38, 37) +
    cheeks(21, 43, 42) + grin(32, 45, 9) +
    p('M15 64q17-14 34 0z', '#fff', 'stroke="#d0d8ec" stroke-width="1.5"') +
    l('M24 54q8 10 16 0', '#3f9fdc', 3)
  ),
  detective: svg(
    c(32, 38, 16, '#f4c69c') +
    p('M10 26q22-6 44 0l-6-10q-16-8-32 0z', '#8a6842') +
    p('M18 18q14-8 28 0', '#5a4024', 'fill="none" stroke="#5a4024" stroke-width="2.5"') +
    eyes(26, 38, 37, 2.8) + shine(26, 38, 37) +
    grin(32, 45, 8) +
    c(49, 46, 8, '#c8f0ff', 'stroke="#5a4024" stroke-width="3"') +
    l('M55 52l6 8', '#5a4024', 4)
  ),
  painter: svg(
    p('M14 24q18-18 38-6 4 6-4 10H14z', '#e84878') +
    l('M34 11l3-5', '#e84878', 3) +
    c(32, 38, 16, '#f6cca4') +
    eyes(26, 38, 37, 2.8) + shine(26, 38, 37) +
    c(42, 43, 3, '#4aa8f0') + cheeks(21, 21, 43) + grin(32, 45, 9) +
    p('M16 64q16-12 32 0z', '#fff') +
    l('M20 58h24', '#3f6ad8', 3)
  ),
  musician: svg(
    c(32, 38, 16, '#8a5434') +
    p('M10 26h44v4H10zM18 10h28v16H18z', '#2a2648') +
    p('M18 22h28v4H18z', '#ffd23a') +
    eyes(26, 38, 37, 2.8) + shine(26, 38, 37) +
    cheeks(21, 43, 43) + grin(32, 45, 10) +
    p('M46 46l12-6v12z', '#ffd23a') + l('M38 46h10', '#ffd23a', 3.5)
  ),
  gardener: svg(
    e(32, 23, 28, 7, '#f2cc68') +
    p('M17 23q2-15 15-15t15 15z', '#e8be52') +
    p('M17 21h30v4H17z', '#4fa858') +
    c(44, 18, 4, '#ff8fc4') + c(44, 18, 1.8, '#ffd23a') +
    c(32, 39, 16, '#e8b288') +
    eyes(26, 38, 38, 2.8) + shine(26, 38, 38) +
    cheeks(21, 43, 44) + grin(32, 46, 9) +
    p('M16 64q16-12 32 0z', '#4fa858')
  ),
  captain: svg(
    c(32, 37, 16, '#f2be94') +
    p('M14 40q2 22 18 22t18-22q-9 6-18 5-9 1-18-5z', '#e8ecf4') +
    p('M12 24h40v5H12z', '#222b52') +
    p('M14 14q18-8 36 0l-4 10H18z', '#fff') +
    c(32, 17, 3.5, '#ffd23a') +
    eyes(26, 38, 35, 2.8) + shine(26, 38, 35) +
    grin(32, 44, 8)
  ),
  pilot: svg(
    p('M12 36Q12 10 32 10t20 26v12l-6-4V36z', '#7a4a2a') +
    c(32, 37, 15, '#f4c69c') +
    c(24, 24, 6.5, '#9ee8ff', 'stroke="#4a2e18" stroke-width="2.5"') +
    c(40, 24, 6.5, '#9ee8ff', 'stroke="#4a2e18" stroke-width="2.5"') +
    eyes(26, 38, 37, 2.8) + shine(26, 38, 37) +
    cheeks(21, 43, 42) + grin(32, 45, 9) +
    p('M18 52q14 6 28 0l12 6-10 4-16-4-14 2z', '#fff')
  ),
  baker: svg(
    p('M14 24q-8-6-2-14 6-6 14-2 6-8 14 0 8-4 14 2 6 8-2 14v6H14z', '#fff6ec', 'stroke="#e8d4c0" stroke-width="2"') +
    c(32, 40, 16, '#c8845a') +
    eyes(26, 38, 38, 2.8) + shine(26, 38, 38) +
    cheeks(20, 44, 44, '#fff') + grin(32, 46, 10) +
    p('M16 64q16-12 32 0z', '#ff88a8')
  ),
  scientist: svg(
    c(14, 22, 9, '#e8e4f2') + c(50, 22, 9, '#e8e4f2') + c(24, 14, 9, '#e8e4f2') + c(40, 14, 9, '#e8e4f2') +
    c(32, 38, 16, '#f6cca4') +
    c(24, 36, 7.5, '#b8f8e8', 'stroke="#384468" stroke-width="2.8"') +
    c(40, 36, 7.5, '#b8f8e8', 'stroke="#384468" stroke-width="2.8"') +
    eyes(24, 40, 36, 2.6) + grin(32, 46, 10) +
    p('M16 64q16-12 32 0z', '#fff')
  ),

  // --- SILLY FOOD & OBJECTS (10) ---
  cupcake: svg(
    p('M14 38h36l-5 22H19z', '#ff88b8') +
    l('M22 38l2 22M32 38v22M42 38l-2 22', '#e86098', 2) +
    p('M10 38q0-14 14-14 2-12 12-12 10 0 12 12 10 0 10 14z', '#fff4f8', 'stroke="#f0c8d8" stroke-width="1.8"') +
    c(32, 10, 5.5, '#e83048') + l('M32 5q4-4 8-2', '#4fa84a', 2.2) +
    c(20, 24, 2, '#4ae8ff') + c(43, 24, 2, '#ffd23a') + c(32, 22, 2, '#58e878') +
    eyes(25, 39, 46, 2.8) + shine(25, 39, 46) + grin(32, 52, 9)
  ),
  pizza: svg(
    p('M8 14q24-10 48 0l-24 48z', '#ffd44a', 'stroke="#e89a28" stroke-width="2"') +
    p('M6 12q26-10 52 0l-3 7q-23-8-46 0z', '#e89a38') +
    c(22, 24, 4.5, '#e83838') + c(42, 24, 4.5, '#e83838') + c(32, 45, 4, '#e83838') +
    eyes(26, 38, 32, 2.8) + shine(26, 38, 32) + grin(32, 37, 8)
  ),
  donut: svg(
    c(32, 34, 24, '#e8a858') +
    p('M32 10a24 24 0 1 1-.1 0z', '#ff78b8') +
    c(32, 34, 8, '#fff4e4', 'stroke="#d89040" stroke-width="2"') +
    l('M18 22l4-3M44 20l4 3M16 42l4 3M44 44l4-3', '#ffd23a', 3) +
    l('M30 16l4 1M22 49l4-1', '#7ae8ff', 3) +
    eyes(22, 42, 32, 3) + shine(22, 42, 32) + grin(32, 46, 10)
  ),
  taco: svg(
    c(16, 26, 8, '#58c852') + c(32, 20, 9, '#e84040') + c(48, 26, 8, '#58c852') + c(24, 22, 7, '#ffd23a') + c(40, 22, 7, '#ffd23a') +
    p('M4 48Q4 20 32 20t28 28z', '#f8c84a', 'stroke="#d89820" stroke-width="2"') +
    c(16, 38, 1.5, '#c88018') + c(48, 36, 1.5, '#c88018') + c(26, 44, 1.5, '#c88018') +
    eyes(25, 39, 34, 3) + shine(25, 39, 34) + cheeks(19, 45, 40) + grin(32, 41, 10)
  ),
  banana: svg(
    p('M32 6q16 8 18 32 0 18-18 22-18-4-18-22Q16 14 32 6z', '#ffe24a', 'stroke="#e0b418" stroke-width="2"') +
    p('M14 36q-8 4-8 14 10-2 14-8zM50 36q8 4 8 14-10-2-14-8z', '#ffd028') +
    p('M29 4h6v5h-6z', '#7a5228') +
    eyes(26, 38, 28, 2.8) + shine(26, 38, 28) + cheeks(21, 43, 33) + grin(32, 35, 9)
  ),
  avocado: svg(
    p('M32 6q14 0 18 22 4 28-18 32Q10 56 14 28 18 6 32 6z', '#3e8c3a') +
    p('M32 10q11 0 14 20 3 23-14 26-17-3-14-26 3-20 14-20z', '#c8e868') +
    c(32, 42, 10, '#8a522a') +
    eyes(26, 38, 26, 2.8) + shine(26, 38, 26) + cheeks(21, 43, 31) + grin(32, 31, 8)
  ),
  bread: svg(
    p('M12 24q-6-14 20-14t20 14v32H12z', '#c88038') +
    p('M16 26q-4-11 16-11t16 11v26H16z', '#ffe8b8') +
    p('M26 20h12v10H26z', '#ffd83a', 'rx="2"') +
    eyes(24, 40, 36, 2.8) + shine(24, 40, 36) + cheeks(19, 45, 41) + grin(32, 43, 10)
  ),
  pencil: svg(
    p('M20 8h24v10H20z', '#ff88a8', 'rx="4"') +
    p('M20 16h24v5H20z', '#c8d2e4') +
    p('M20 21h24v27H20z', '#ffd23a') +
    p('M20 48l12 14 12-14z', '#f6cca4') +
    p('M28 57l4 5 4-5z', '#2a2a48') +
    eyes(26, 38, 32, 2.8) + shine(26, 38, 32) + cheeks(22, 42, 37) + grin(32, 39, 8)
  ),
  clock: svg(
    c(14, 14, 8, '#ffd23a') + c(50, 14, 8, '#ffd23a') +
    l('M16 54l-4 8M48 54l4 8', '#e8384a', 4) +
    c(32, 36, 22, '#e8384a') +
    c(32, 36, 17, '#fff') +
    l('M32 36V24M32 36l8 4', '#2a2e52', 3) +
    eyes(25, 39, 32, 2.4) + grin(32, 44, 8)
  ),
  sockpuppet: svg(
    l('M26 12l-6-8M32 10V2M38 12l6-8', '#ff6898', 3.5) +
    p('M14 64V26q0-16 18-16t18 16v38z', '#58c8b8') +
    p('M14 48h36v6H14z', '#ffd23a') +
    c(24, 24, 5.5, '#fff', 'stroke="#2a2e52" stroke-width="2"') +
    c(40, 24, 5.5, '#fff', 'stroke="#2a2e52" stroke-width="2"') +
    eyes(24, 40, 24, 2.2) +
    p('M18 36q14 10 28 0-14 16-28 0z', '#e83868')
  ),

  // --- SEASONAL & WEATHER (8) ---
  cloud: svg(
    c(18, 38, 13, '#fff', 'stroke="#c8e0f8" stroke-width="2"') +
    c(32, 28, 16, '#fff', 'stroke="#c8e0f8" stroke-width="2"') +
    c(46, 38, 13, '#fff', 'stroke="#c8e0f8" stroke-width="2"') +
    p('M16 34h32v17H16z', '#fff') +
    eyes(25, 39, 36, 2.8) + shine(25, 39, 36) +
    cheeks(19, 45, 41) + grin(32, 42, 9)
  ),
  rainbow: svg(
    p('M6 46a26 26 0 0 1 52 0', '#ff5268', 'fill="none" stroke="#ff5268" stroke-width="6"') +
    p('M12 46a20 20 0 0 1 40 0', '#ffd23a', 'fill="none" stroke="#ffd23a" stroke-width="6"') +
    p('M18 46a14 14 0 0 1 28 0', '#58d878', 'fill="none" stroke="#58d878" stroke-width="6"') +
    p('M24 46a8 8 0 0 1 16 0', '#4aa8f8', 'fill="none" stroke="#4aa8f8" stroke-width="6"') +
    c(12, 48, 8, '#fff') + c(52, 48, 8, '#fff') +
    eyes(26, 38, 36, 2.5) + grin(32, 41, 7)
  ),
  raindrop: svg(
    p('M32 6q20 22 20 36a20 20 0 0 1-40 0Q12 28 32 6z', '#58c4f8', 'stroke="#389ce0" stroke-width="2"') +
    p('M18 22q14-12 28 0H18z', '#ffd23a') +
    eyes(25, 39, 38, 2.8) + shine(25, 39, 38) +
    cheeks(20, 44, 43) + grin(32, 45, 9)
  ),
  lightning: svg(
    p('M38 4L12 36h16l-6 24 30-34H36z', '#ffe040', 'stroke="#e89a10" stroke-width="2" stroke-linejoin="round"') +
    eyes(26, 38, 32, 2.6) + shine(26, 38, 32) + grin(32, 38, 8)
  ),
  pumpkin: svg(
    p('M29 14q0-8 7-10', '#4fa84a', 'fill="none" stroke="#4fa84a" stroke-width="4" stroke-linecap="round"') +
    e(18, 38, 12, 19, '#e87820') + e(46, 38, 12, 19, '#e87820') +
    e(32, 38, 16, 20, '#ff9228') +
    eyes(24, 40, 34, 3.2) + shine(24, 40, 34) +
    cheeks(18, 46, 40, '#ffd23a') + grin(32, 43, 12)
  ),
  gingerbread: svg(
    c(32, 22, 14, '#c4783a') +
    p('M14 36h36v10H14zM20 36h24v24H20z', '#c4783a', 'rx="6"') +
    l('M16 41h6M42 41h6', '#fff', 2.5) +
    eyes(27, 37, 20, 2.4) + grin(32, 26, 8) +
    p('M26 35l6 3 6-3v6l-6-3-6 3z', '#e8384a') +
    c(32, 47, 3, '#58d878') + c(32, 55, 3, '#4aa8f8')
  ),
  acorn: svg(
    p('M14 28q0 28 18 32 18-4 18-32z', '#d89a52') +
    p('M10 28q2-18 22-18t22 18z', '#7a4a24') +
    l('M32 10V4', '#7a4a24', 4) +
    l('M18 18l8 8M30 14l10 12M42 18l-8 8M26 14l-10 12', '#5a3418', 1.6) +
    eyes(25, 39, 38, 2.8) + shine(25, 39, 38) +
    cheeks(20, 44, 43) + grin(32, 45, 9)
  ),
  flowerpot: svg(
    p(spike(10, 32, 24, 20, 13), '#ffd23a') +
    c(32, 24, 12, '#8a5228') +
    eyes(28, 36, 23, 2.2) + grin(32, 28, 6) +
    p('M16 42h32v6H16zM19 48h26l-3 14H22z', '#d86840', 'stroke="#b44c28" stroke-width="1.5"')
  ),
};

export const VOICE3 = {
  // Animals
  dog: 'dog', duck: 'duck', elephant: 'elephant', giraffe: 'horse', panda: 'bounce',
  koala: 'squeak', monkey: 'giggle', tiger: 'lion-small', sheep: 'sheep', cow: 'cow',
  bee: 'bee', butterfly: 'twinkle',
  // Fantasy
  witch: 'magic', goblin: 'giggle', elf: 'chime', prince: 'star', princess: 'sparkle',
  genie: 'whoosh', phoenix: 'fire', griffin: 'bird', troll: 'boing', pegasus: 'horse',
  // Ocean
  shark: 'splash', dolphin: 'dolphin', crab: 'snip', jellyfish: 'bubbles', seahorse: 'bubble',
  turtle: 'underwater', starfish: 'twinkle', narwhal: 'whale', clownfish: 'bubble', walrus: 'splash',
  // Dinosaurs
  trex: 'lion-small', triceratops: 'elephant', stego: 'bump', bronto: 'elephant', ptero: 'bird',
  ankylo: 'drum-roll', spino: 'lion-small', raptor: 'squeak', plesio: 'splash', eggling: 'pop',
  // Space
  martian: 'laser-soft', saucer: 'sonar', astrocat: 'cat', cyborg: 'gears', comet: 'whoosh',
  saturn: 'twinkle', rocketbot: 'rocket', starboy: 'star', moonbug: 'boing', nebula: 'magic',
  // Community & Jobs
  firefighter: 'bell-bike', doctor: 'chime', detective: 'tap', painter: 'brush', musician: 'train-toot',
  gardener: 'bird', captain: 'waves', pilot: 'whoosh', baker: 'toast', scientist: 'bubble',
  // Silly Food & Objects
  cupcake: 'pop', pizza: 'eat', donut: 'boing', taco: 'eat', banana: 'squish',
  avocado: 'pop', bread: 'toast', pencil: 'pencil', clock: 'clock', sockpuppet: 'giggle',
  // Seasonal & Weather
  cloud: 'wind', rainbow: 'sparkle', raindrop: 'rain', lightning: 'explode-soft',
  pumpkin: 'pop', gingerbread: 'giggle', acorn: 'tap', flowerpot: 'chime',
};

// Category membership for all 120 puppets (40 existing + 80 new)
export const PUPPET_CATS = {
  animals: [
    'fox', 'owl', 'bear', 'frog', 'cat', 'bunny', 'pinkbunny', 'coolbunny', 'hedgehog', 'mouse', 'snail', 'lion', 'pig', 'spider',
    'dog', 'duck', 'elephant', 'giraffe', 'panda', 'koala', 'monkey', 'tiger', 'sheep', 'cow', 'bee', 'butterfly',
  ],
  fantasy: [
    'king', 'queen', 'knight', 'fairy', 'wizard', 'dragon', 'unicorn', 'jester', 'ghost', 'monster',
    'witch', 'goblin', 'elf', 'prince', 'princess', 'genie', 'phoenix', 'griffin', 'troll', 'pegasus',
  ],
  ocean: [
    'whale', 'octopus', 'mermaid', 'penguin',
    'shark', 'dolphin', 'crab', 'jellyfish', 'seahorse', 'turtle', 'starfish', 'narwhal', 'clownfish', 'walrus',
  ],
  dinos: [
    'dino',
    'trex', 'triceratops', 'stego', 'bronto', 'ptero', 'ankylo', 'spino', 'raptor', 'plesio', 'eggling',
  ],
  space: [
    'robot', 'alien', 'astronaut',
    'martian', 'saucer', 'astrocat', 'cyborg', 'comet', 'saturn', 'rocketbot', 'starboy', 'moonbug', 'nebula',
  ],
  people: [
    'pirate', 'cook', 'granny',
    'firefighter', 'doctor', 'detective', 'painter', 'musician', 'gardener', 'captain', 'pilot', 'baker', 'scientist',
  ],
  silly: [
    'teapot',
    'cupcake', 'pizza', 'donut', 'taco', 'banana', 'avocado', 'bread', 'pencil', 'clock', 'sockpuppet',
  ],
  weather: [
    'moon', 'sun', 'snowman', 'tree',
    'cloud', 'rainbow', 'raindrop', 'lightning', 'pumpkin', 'gingerbread', 'acorn', 'flowerpot',
  ],
};

export const PUPPET_CAT_LABELS = [
  ['all', 'All'],
  ['animals', 'Animals'],
  ['fantasy', 'Fantasy'],
  ['ocean', 'Ocean'],
  ['dinos', 'Dinos'],
  ['space', 'Space'],
  ['people', 'People'],
  ['silly', 'Silly'],
  ['weather', 'Weather'],
];

export const NAMES3 = {
  pinkbunny: 'Pink Bunny', coolbunny: 'Cool Bunny', trex: 'T-Rex', stego: 'Stegosaurus',
  bronto: 'Brontosaurus', ptero: 'Pterodactyl', ankylo: 'Ankylosaurus', spino: 'Spinosaurus',
  plesio: 'Plesiosaur', eggling: 'Dino Eggling', astrocat: 'Astro-Cat', rocketbot: 'Rocket Bot',
  starboy: 'Star Sprite', moonbug: 'Moon Bug', sockpuppet: 'Sock Puppet', flowerpot: 'Flower Pot',
  icecream: 'Ice Cream', ringplanet: 'Ring Planet', signpost: 'Signpost', campfire: 'Campfire',
  icepalace: 'Ice Palace', cloudland: 'Cloud Land', moonbase: 'Moon Base', trainstation: 'Train Station',
  wizardtower: 'Wizard Tower', treehouse: 'Treehouse', candyland: 'Candy Land',
};
