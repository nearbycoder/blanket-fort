// Thirty-two more theatre backdrops (16 -> 48) and fifty-six more props (28 -> 84)
const svg = (s, b = '0 0 64 64') => `<svg viewBox="${b}" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
const place = (s) => svg(s, '0 0 320 220').replace('<svg ', '<svg preserveAspectRatio="xMidYMax slice" ');
const c = (x, y, r, f, m = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${m}/>`;
const e = (x, y, a, b, f, m = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${m}/>`;
const r = (x, y, w, h, f, m = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${m}/>`;
const p = (d, f, m = '') => `<path d="${d}" fill="${f}" ${m}/>`;
const l = (d, k, w = 3, m = '') => `<path d="${d}" fill="none" stroke="${k}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${m}/>`;
const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const spike = (n, cx, cy, a, b) => Array.from({ length: n * 2 }, (_, i) => {
  const t = i / n * 3.1416, q = i % 2 ? b : a;
  return `${i ? 'L' : 'M'}${(cx + Math.sin(t) * q).toFixed(1)} ${(cy - Math.cos(t) * q).toFixed(1)}`;
}).join('') + 'z';

export const SCENES3 = {
  stage: place(
    r(0, 0, 320, 220, '#3a1638') +
    p('M90 0L40 190h110L160 0zM230 0l50 190H170L160 0z', '#ffd66b', 'opacity=".18"') +
    p('M0 0h52q-6 90 12 180H0zM320 0h-52q6 90-12 180h64z', '#b82038') +
    p('M0 0h320v24q-20 16-40 0-20 16-40 0-20 16-40 0-20 16-40 0-20 16-40 0-20 16-40 0-20 16-40 0-20 16-40 0z', '#d8304a') +
    r(0, 174, 320, 46, '#b8763e') +
    many(9, (i) => l(`M${i * 40} 174L${i * 46 - 20} 220`, '#8a5224', 2)) +
    many(7, (i) => c(32 + i * 42, 210, 8, '#ffe27a') + c(32 + i * 42, 210, 4, '#fff'))
  ),
  jungle: place(
    r(0, 0, 320, 220, '#8fe0b8') +
    r(218, 20, 48, 170, '#78e0ff') +
    many(4, (i) => l(`M${226 + i * 10} 26v150`, '#ffffff90', 3)) +
    e(242, 186, 44, 14, '#d8f8ff') +
    many(5, (i) => p(`M${i * 75 - 10} 220V30h16v190z`, '#6e4a2a')) +
    many(8, (i) => c(20 + i * 42, 18 + (i % 2) * 14, 34, i % 2 ? '#2e884a' : '#3ea85c')) +
    l('M60 0q20 60 6 120M150 0q-16 70 10 130M290 0q-20 50-6 110', '#2e7a3a', 4) +
    p('M0 176q80-14 160 0t160-4v48H0z', '#42a84a') +
    many(4, (i) => c(34 + i * 82, 198, 7, ['#ff6888', '#ffd23a', '#ff8c38', '#e860c8'][i]))
  ),
  volcano: place(
    r(0, 0, 320, 220, '#ffb878') +
    p('M0 140q80-40 160-10t160-20v110H0z', '#a86858') +
    p('M96 170L148 56h36l58 114z', '#5a4452') +
    p('M148 56q18 14 36 0l6 28-14-10-10 18-12-16-12 8z', '#ff5a28') +
    c(156, 36, 16, '#8a7a88', 'opacity=".8"') + c(178, 22, 20, '#9c8c9a', 'opacity=".75"') + c(204, 14, 14, '#b0a2ae', 'opacity=".7"') +
    p('M0 174q90-18 180 0t140-6v52H0z', '#5a9442') +
    many(5, (i) => p(`M${22 + i * 68} 200q-12-20 0-32 12 12 0 32z`, '#387a38'))
  ),
  coral: place(
    r(0, 0, 320, 220, '#28b4e0') +
    p('M50 0l40 190h40L90 0zM190 0l30 190h46L220 0z', '#9ef0ff', 'opacity=".22"') +
    p('M0 182q80-18 160 0t160-6v44H0z', '#f8dfa4') +
    l('M44 190q-14-30-6-58M44 190q14-26 16-50M44 190v-64', '#ff6888', 9) +
    l('M264 192q-18-24-12-56M264 192q16-28 20-52M264 192v-60', '#ff9842', 9) +
    e(154, 184, 34, 18, '#b868e8') +
    many(6, (i) => c(78 + i * 32, 46 + (i * 29) % 80, 4 + (i % 3) * 2, '#ffffff70'))
  ),
  bakery: place(
    r(0, 0, 320, 220, '#fff0d8') +
    many(8, (i) => r(i * 40, 0, 20, 140, '#ffe2ee')) +
    many(8, (i) => p(`M${i * 40} 0h40v28q-20 14-40 0z`, i % 2 ? '#ff6f88' : '#fff')) +
    r(24, 58, 120, 8, '#c88a54') + r(176, 58, 120, 8, '#c88a54') +
    many(3, (i) => r(38 + i * 36, 40, 24, 18, ['#ff9ad0', '#ffd23a', '#7ae0ff'][i], 'rx="4"')) +
    many(3, (i) => c(198 + i * 36, 48, 10, '#e8a858')) +
    r(0, 134, 320, 14, '#f4b878') + r(0, 148, 320, 72, '#ff98b4') +
    many(5, (i) => r(12 + i * 62, 158, 48, 44, '#ffd8e6', 'rx="8"'))
  ),
  library: place(
    r(0, 0, 320, 220, '#5a3824') +
    r(120, 20, 80, 110, '#2a3878', 'rx="40"') + c(166, 46, 12, '#ffe898') +
    many(4, (i) => r(0, 36 + i * 38, 112, 8, '#8a5a32') + r(208, 36 + i * 38, 112, 8, '#8a5a32')) +
    many(8, (i) => r(6 + i * 13, 12 + (i % 3) * 38, 10, 24, ['#e84858', '#4a98e0', '#58b868', '#ffd23a'][i % 4])) +
    many(8, (i) => r(212 + i * 13, 12 + ((i + 1) % 3) * 38, 10, 24, ['#a868e8', '#ff9842', '#48c0b0', '#e84858'][i % 4])) +
    l('M94 12v170M114 12v170', '#d8a258', 3.5) +
    many(6, (i) => l(`M94 ${32 + i * 26}h20`, '#d8a258', 3)) +
    r(0, 178, 320, 42, '#a86e3e') + e(160, 204, 90, 14, '#c83850')
  ),
  treehouse: place(
    r(0, 0, 320, 220, '#9ee4ff') +
    c(48, 44, 20, '#ffe878') +
    many(6, (i) => c(i * 64, 30 + (i % 2) * 16, 46, i % 2 ? '#48a852' : '#58bc60')) +
    r(22, 70, 36, 150, '#8a5a32') + r(262, 70, 36, 150, '#8a5a32') +
    r(76, 86, 168, 96, '#c8884a', 'rx="6"') +
    p('M62 90l98-52 98 52z', '#9c5828') +
    r(132, 114, 56, 44, '#fff6c4', 'rx="6" stroke="#7a441a" stroke-width="4"') +
    r(0, 174, 320, 46, '#a86e38') +
    l('M60 70q100 32 200 0', '#5a3a1a', 2) +
    many(7, (i) => c(80 + i * 27, 86 - Math.abs(i - 3) * 3, 4.5, ['#ffd23a', '#ff78a8', '#78f0ff'][i % 3]))
  ),
  cloudland: place(
    r(0, 0, 320, 220, '#b8e8ff') +
    p('M30 180a130 130 0 0 1 260 0', 'none', 'stroke="#ff6f88" stroke-width="10"') +
    p('M40 180a120 120 0 0 1 240 0', 'none', 'stroke="#ffd84a" stroke-width="10"') +
    p('M50 180a110 110 0 0 1 220 0', 'none', 'stroke="#68e088" stroke-width="10"') +
    p('M60 180a100 100 0 0 1 200 0', 'none', 'stroke="#68b8ff" stroke-width="10"') +
    many(7, (i) => c(24 + i * 48, 190 + (i % 2) * 10, 34, '#fff')) +
    many(5, (i) => c(50 + i * 58, 206, 28, '#ffeef8')) +
    c(266, 44, 22, '#ffe878')
  ),
  moonbase: place(
    r(0, 0, 320, 220, '#121038') +
    c(248, 56, 30, '#4a98f0') + p('M232 46q14-8 24 4-8 14-20 10zM254 62q10-4 14 8-12 6-14-8z', '#58c868') +
    many(8, (i) => c(24 + i * 38, 22 + (i * 31) % 70, 1.8, '#fff')) +
    p('M60 176a70 64 0 0 1 140 0z', '#8ee8ff', 'opacity=".35" stroke="#c8d8f0" stroke-width="4"') +
    r(90, 146, 80, 30, '#d8e0f0', 'rx="6"') +
    l('M196 140l24-30', '#c8d2e8', 3) + c(220, 108, 6, '#ffd23a') +
    p('M0 176q160-24 320 0v44H0z', '#b8b4d0') +
    e(70, 198, 26, 7, '#9490b2') + e(240, 202, 32, 8, '#9490b2')
  ),
  mars: place(
    r(0, 0, 320, 220, '#f49068') +
    c(64, 48, 18, '#ffdca8') + c(260, 38, 10, '#ffe8c4') +
    p('M0 156L54 90l58 66 48-44 68 44 52-62 40 62v64H0z', '#c85838') +
    p('M204 170q28-64 56 0h-16q-12-30-24 0z', '#a84228') +
    p('M0 174q80-14 160 0t160-6v52H0z', '#e06c44') +
    e(90, 196, 28, 7, '#b84c2c') + e(230, 202, 22, 6, '#b84c2c')
  ),
  icepalace: place(
    r(0, 0, 320, 220, '#2a3878') +
    p('M0 44q80-36 160 0t160-12v36q-80 28-160 0T0 80z', '#68f0c8', 'opacity=".35"') +
    p('M0 68q90-26 170 6t150-8v28q-80 20-160-6T0 96z', '#98b8ff', 'opacity=".3"') +
    p('M76 184V86l24-38 24 38v98zM196 184V86l24-38 24 38v98zM124 184V64l36-46 36 46v120z', '#b8eeff', 'stroke="#fff" stroke-width="2"') +
    p('M140 184v-44a20 20 0 0 1 40 0v44z', '#58b8e8') +
    p('M0 180q160-14 320 0v40H0z', '#e4f8ff')
  ),
  desert: place(
    r(0, 0, 320, 220, '#ffd488') +
    c(244, 52, 26, '#fff0a8') +
    p('M34 156l48-68 48 68z', '#e8a84a') + p('M82 88l48 68H82z', '#d08e32') +
    p('M112 162l34-48 34 48z', '#f2b858') +
    p('M0 162q90-26 180 0t140-10v68H0z', '#f8ca68') +
    p('M0 184q100-22 200 0t120-6v42H0z', '#e8b452') +
    e(252, 198, 42, 12, '#4ab8e8') +
    p('M278 190q-4-34 12-56l6 2q-12 24-10 54z', '#8a5a32') +
    many(4, (i) => p('M292 136q18-16 32-4-16-2-30 8z', '#4fa84a', `transform="rotate(${i * 75 - 110} 292 136)"`))
  ),
  autumn: place(
    r(0, 0, 320, 220, '#ffe0b8') +
    many(4, (i) => r(28 + i * 82, 74, 16, 112, '#7a4a2a') + c(36 + i * 82, 64, 34, ['#e85838', '#ff9830', '#f2b838', '#d84838'][i])) +
    p('M0 172q80-16 160 0t160-6v54H0z', '#d88838') +
    r(110, 152, 100, 12, '#8a5228') + r(110, 168, 100, 8, '#8a5228') +
    l('M124 152v34M196 152v34', '#5a3418', 4) +
    many(9, (i) => e(20 + i * 35, 110 + (i * 27) % 90, 5, 3, ['#e84838', '#ffd23a', '#ff8828'][i % 3], `transform="rotate(${i * 35} ${20 + i * 35} ${110 + (i * 27) % 90})"`))
  ),
  spring: place(
    r(0, 0, 320, 220, '#d8f4ff') +
    p('M0 156q90-26 180 0t140-8v72H0z', '#88dc78') +
    r(22, 60, 16, 116, '#7a4a3a') + r(278, 60, 16, 116, '#7a4a3a') +
    c(36, 52, 36, '#ffb8d8') + c(72, 42, 26, '#ffd0e6') + c(280, 52, 36, '#ffb8d8') + c(246, 44, 24, '#ffd0e6') +
    e(160, 200, 110, 22, '#68c8f0') +
    p('M96 188q64-32 128 0v10q-64-32-128 0z', '#d84848') +
    many(10, (i) => c(30 + i * 30, 82 + (i * 23) % 90, 3.5, '#ff9ec8'))
  ),
  candyland: place(
    r(0, 0, 320, 220, '#ffe0f4') +
    p('M0 156q80-40 160 0t160-10v74H0z', '#ff9ed0') +
    p('M0 182q90-20 180 0t140-4v42H0z', '#fff4f8') +
    p('M120 220q20-34 40-50h22q-6 26 24 50z', '#7ae8ff') +
    many(3, (i) => l(`M${52 + i * 108} 174v-54`, '#fff', 5) + c(52 + i * 108, 112, 20, ['#ff5888', '#ffd23a', '#68d898'][i]) + c(52 + i * 108, 112, 11, '#fff', 'fill="none" stroke="#fff" stroke-width="3"')) +
    many(4, (i) => p(`M${20 + i * 86} 200q12-22 24 0z`, ['#ff7858', '#a868f0', '#58d8b8', '#ffd23a'][i]))
  ),
  fairground: place(
    r(0, 0, 320, 220, '#3a2b78') +
    c(160, 96, 62, 'none', 'stroke="#ffd23a" stroke-width="4"') +
    many(8, (i) => l(`M160 96L${160 + Math.cos(i * .785) * 62} ${96 + Math.sin(i * .785) * 62}`, '#ffd23a', 2) + c(160 + Math.cos(i * .785) * 62, 96 + Math.sin(i * .785) * 62, 7, ['#ff6888', '#78e8ff', '#58e078', '#ffa838'][i % 4])) +
    l('M130 180l30-84 30 84', '#c8d2e8', 4) +
    r(14, 134, 64, 52, '#fff') + p('M10 134l36-26 36 26z', '#e8384a') +
    r(242, 134, 64, 52, '#fff') + p('M238 134l36-26 36 26z', '#4a98f0') +
    r(0, 180, 320, 40, '#6a5898')
  ),
  trainstation: place(
    r(0, 0, 320, 220, '#b8e4f8') +
    p('M0 100q160-80 320 0v10H0z', '#5a6888') +
    c(160, 44, 18, '#fff', 'stroke="#5a6888" stroke-width="4"') + l('M160 44V34M160 44l8 4', '#2a3250', 2.5) +
    r(24, 114, 272, 58, '#d84848', 'rx="8"') +
    many(5, (i) => r(42 + i * 50, 124, 34, 24, '#ffe898', 'rx="4"')) +
    r(24, 154, 272, 8, '#ffd23a') +
    r(0, 174, 320, 46, '#c8c4d8') + r(0, 174, 320, 6, '#ffd23a')
  ),
  harbor: place(
    r(0, 0, 320, 220, '#9ce0ff') +
    r(0, 126, 320, 54, '#2a98d0') +
    p('M234 150l10-108h24l10 108z', '#fff') +
    r(242, 66, 28, 18, '#e8384a') + r(238, 102, 36, 18, '#e8384a') +
    r(244, 32, 24, 14, '#ffe878') + p('M240 32l16-14 16 14z', '#e8384a') +
    p('M66 134l18-42 16 42z', '#fff') + p('M58 136h48l-8 14H66z', '#d86838') +
    r(0, 172, 320, 48, '#b87a42') +
    many(7, (i) => r(18 + i * 48, 162, 10, 58, '#8a5628'))
  ),
  museum: place(
    r(0, 0, 320, 220, '#f4ebd8') +
    many(3, (i) => r(28 + i * 96, 18, 72, 74, '#b8e8ff', 'rx="36" stroke="#d8c8a8" stroke-width="6"')) +
    r(88, 150, 144, 34, '#d8c8a8', 'rx="4"') +
    l('M124 150q20-34 62-28M144 128v22M174 126v24M186 122l22-18', '#fff8e8', 5) +
    c(210, 102, 8, '#fff8e8') +
    r(0, 180, 320, 40, '#c8b89a') +
    many(8, (i) => l(`M${i * 44} 180L${i * 48 - 10} 220`, '#b09e80', 2))
  ),
  classroom: place(
    r(0, 0, 320, 220, '#fff4d4') +
    r(44, 34, 232, 106, '#2a684a', 'rx="6" stroke="#b87a3e" stroke-width="8"') +
    l('M72 72l14-20 14 20M76 66h20M126 54h24M126 68h20M184 52q24 0 24 20', '#ffffff90', 3) +
    many(8, (i) => p(`M${16 + i * 38} 0l14 22 14-22z`, ['#ff6888', '#ffd23a', '#58c8f0', '#68d878'][i % 4])) +
    r(0, 164, 320, 56, '#d8a268') +
    r(36, 174, 86, 12, '#b8763a') + r(198, 174, 86, 12, '#b8763a')
  ),
  laboratory: place(
    r(0, 0, 320, 220, '#2a3458') +
    r(24, 34, 96, 8, '#7a88a8') + r(200, 34, 96, 8, '#7a88a8') +
    c(160, 68, 28, 'none', 'stroke="#ffd23a" stroke-width="8" stroke-dasharray="10 6"') +
    p('M38 148l16-38h12l16 38z', '#68f098', 'stroke="#c8e8ff" stroke-width="3"') +
    p('M238 148l16-38h12l16 38z', '#ff68c8', 'stroke="#c8e8ff" stroke-width="3"') +
    c(60, 96, 5, '#68f098') + c(66, 82, 4, '#68f098') + c(260, 96, 5, '#ff68c8') +
    r(0, 148, 320, 72, '#4a5678') + r(0, 148, 320, 10, '#8a98b8')
  ),
  workshop: place(
    r(0, 0, 320, 220, '#e8be88') +
    many(8, (i) => l(`M${i * 42} 0v160`, '#cfa06a', 2)) +
    r(116, 26, 88, 72, '#3a4a88', 'rx="6" stroke="#fff" stroke-width="5"') +
    c(144, 52, 8, '#ffe878') + c(178, 44, 2.5, '#fff') + c(186, 70, 2.5, '#fff') +
    l('M38 36v40M64 36v32', '#6a7898', 5) + r(28, 32, 20, 10, '#e84848') +
    r(230, 114, 20, 26, '#e84858', 'rx="3"') + r(256, 114, 20, 26, '#4a98f0', 'rx="3"') + r(282, 114, 20, 26, '#ffd23a', 'rx="3"') +
    r(0, 140, 320, 80, '#a86e38') + r(0, 140, 320, 10, '#c88c4e')
  ),
  garden: place(
    r(0, 0, 320, 220, '#b8ecff') +
    r(0, 92, 320, 86, '#e8a888') +
    many(6, (i) => l(`M0 ${106 + i * 14}h320`, '#d49070', 2)) +
    p('M112 178v-74a48 48 0 0 1 96 0v74z', '#5a8a48', 'fill="none" stroke="#fff" stroke-width="6"') +
    p('M0 168q80-12 160 0t160-4v56H0z', '#64c458') +
    many(7, (i) => c(24 + i * 46, 178 + (i % 2) * 14, 8, ['#ff6898', '#ffd23a', '#a878f8', '#ff8c42'][i % 4]) + c(24 + i * 46, 178 + (i % 2) * 14, 3, '#fff'))
  ),
  campsite: place(
    r(0, 0, 320, 220, '#1e2458') +
    c(264, 42, 18, '#fff4c0') +
    many(9, (i) => c(20 + i * 32, 18 + (i * 23) % 56, 1.8, '#fff')) +
    p('M0 164L60 88l54 76 58-82 62 82 50-66 36 66z', '#2e3878') +
    p('M0 168q160-16 320 0v52H0z', '#346844') +
    p('M44 176l46-66 46 66z', '#ffd23a') + p('M76 176l14-36 14 36z', '#5a3a18') +
    p('M204 188q14-34 28 0z', '#ff6828') + p('M210 188q8-20 16 0z', '#ffd83a') +
    l('M196 190l44 6M196 196l44-6', '#7a4a24', 5)
  ),
  waterfall: place(
    r(0, 0, 320, 220, '#a8ecff') +
    p('M0 70h116v116H0zM204 70h116v116H204z', '#7a8a98') +
    p('M0 70q58-22 116 0v22H0zM204 70q58-22 116 0v22H204z', '#4fa852') +
    r(116, 68, 88, 120, '#58c8f8') +
    many(5, (i) => l(`M${128 + i * 16} 74v108`, '#ffffff80', 4)) +
    r(0, 178, 320, 42, '#34a8d8') +
    many(6, (i) => c(110 + i * 20, 184, 14, '#e6faff'))
  ),
  savanna: place(
    r(0, 0, 320, 220, '#ffa858') +
    c(160, 128, 44, '#ffe888') +
    p('M0 154q90-26 180-4t140-8v78H0z', '#d88c38') +
    p('M0 176q110-18 220 0t100-4v48H0z', '#c47428') +
    l('M58 176V96M58 118l-24-18M58 114l26-14', '#4a2c1e', 5) +
    e(58, 92, 46, 12, '#3e6a32') +
    l('M264 172v-54', '#4a2c1e', 4) + e(264, 114, 34, 10, '#3e6a32')
  ),
  arctic: place(
    r(0, 0, 320, 220, '#1e3068') +
    p('M0 40q80-24 160 12t160-18v32q-80 24-160-12T0 72z', '#68f8b8', 'opacity=".45"') +
    r(0, 130, 320, 56, '#2a78b8') +
    p('M26 154l34-54 36 22 24 32z', '#d8f4ff') +
    p('M204 150l42-62 46 62z', '#e8faff') +
    p('M0 174q80-16 160 0t160-6v52H0z', '#f4fcff')
  ),
  swamp: place(
    r(0, 0, 320, 220, '#344868') +
    c(256, 44, 20, '#fff2b0') +
    many(6, (i) => p(`M${i * 60 - 10} 0q10 56 0 112`, '#488858', 'fill="none" stroke="#488858" stroke-width="6"')) +
    r(0, 152, 320, 68, '#287878') +
    e(74, 194, 30, 10, '#58c058') + e(176, 182, 26, 9, '#58c058') + e(258, 198, 28, 10, '#58c058') +
    c(176, 178, 6, '#ff8fc4') +
    many(7, (i) => c(34 + i * 44, 72 + (i * 29) % 70, 3, '#ffe868'))
  ),
  rooftops: place(
    r(0, 0, 320, 220, '#222858') +
    c(64, 46, 22, '#fff0b8') + c(74, 42, 20, '#222858') +
    many(7, (i) => c(110 + i * 32, 22 + (i * 23) % 50, 1.8, '#fff')) +
    p('M0 220v-96l56-40 56 40v96z', '#5a4878') +
    p('M96 220v-76l64-44 64 44v76z', '#7a5278') +
    p('M208 220v-90l56-36 56 36v90z', '#4a5288') +
    r(42, 134, 24, 28, '#ffe278', 'rx="4"') + r(148, 148, 24, 28, '#ffe278', 'rx="4"') + r(252, 140, 24, 28, '#ffe278', 'rx="4"') +
    r(20, 74, 14, 36, '#3a2e52') + r(282, 78, 14, 34, '#3a2e52')
  ),
  attic: place(
    r(0, 0, 320, 220, '#6a4a78') +
    p('M0 0h320L270 160H50z', '#7e5a8c') +
    r(116, 28, 88, 68, '#283868', 'rx="6" stroke="#c89a68" stroke-width="6"') +
    l('M160 28v68M116 62h88', '#c89a68', 4) +
    many(4, (i) => l(`M${56 + i * 68} 0v${38 + (i % 2) * 18}`, '#ffd23a', 1.8) + p(spike(5, 56 + i * 68, 46 + (i % 2) * 18, 9, 4), '#ffd23a')) +
    r(0, 160, 320, 60, '#a87444') +
    r(22, 132, 66, 40, '#8a5228', 'rx="6"') + r(234, 136, 62, 36, '#d85868', 'rx="6"')
  ),
  stadium: place(
    r(0, 0, 320, 220, '#8ee0ff') +
    r(0, 96, 320, 62, '#c8d2e4') +
    many(4, (i) => l(`M0 ${110 + i * 12}h320`, '#9ca8c0', 3)) +
    r(108, 34, 104, 52, '#222b48', 'rx="8" stroke="#ffd23a" stroke-width="4"') +
    r(124, 48, 28, 24, '#ff6868', 'rx="4"') + r(168, 48, 28, 24, '#58d878', 'rx="4"') +
    many(6, (i) => p(`M${16 + i * 52} 96l14-24 14 24z`, ['#ff5878', '#ffd23a', '#4aa8f0'][i % 3])) +
    r(0, 154, 320, 66, '#4cb852') +
    l('M0 176h320M160 154v66', '#fff', 4)
  ),
  wizardtower: place(
    r(0, 0, 320, 220, '#362868') +
    r(116, 22, 88, 102, '#1a1848', 'rx="44" stroke="#8a78c8" stroke-width="6"') +
    c(160, 66, 16, '#ffe878') + many(5, (i) => c(132 + i * 14, 42 + (i % 2) * 44, 2.2, '#fff')) +
    r(16, 78, 80, 8, '#8a5a34') + r(224, 78, 80, 8, '#8a5a34') +
    c(36, 66, 10, '#ff68c8') + c(68, 66, 10, '#58f0c8') + c(252, 66, 10, '#ffd23a') + c(284, 66, 10, '#78b8ff') +
    r(0, 174, 320, 46, '#5a4a88') +
    c(160, 168, 18, '#a8e8ff', 'opacity=".85"') + r(146, 182, 28, 10, '#ffd23a', 'rx="3"')
  ),
};

export const PROPS3 = {
  // Magic & Fantasy (12)
  wand: svg(l('M10 54L46 18', '#8a5228', 6) + p(spike(5, 48, 16, 14, 6), '#ffd23a', 'stroke="#e89a10" stroke-width="1.8"')),
  potion: svg(p('M24 10h16v12l14 24q4 10-8 12H18q-12-2-8-12l14-24z', '#d8f4ff', 'stroke="#7a98c8" stroke-width="2.5"') + p('M15 44h34l-3 12H18z', '#ff58b8') + r(22, 6, 20, 6, '#c88a48', 'rx="2"') + c(28, 38, 3, '#fff')),
  cauldron: svg(p('M10 26h44v14q0 18-22 18T10 40z', '#34324e') + e(32, 26, 23, 6, '#58e878', 'stroke="#34324e" stroke-width="3"') + c(24, 16, 4.5, '#78f898') + c(38, 12, 3.5, '#78f898') + l('M18 54l-4 8M46 54l4 8', '#34324e', 4)),
  broom: svg(l('M10 10l30 30', '#9a6234', 5) + p('M34 38l22 10-12 12-10-22z', '#f2c858', 'stroke="#c89428" stroke-width="2"') + l('M36 40l8-8', '#e8384a', 4)),
  crystal: svg(p('M32 4l18 22-8 34H22L14 26z', '#78e8ff', 'stroke="#38a8d8" stroke-width="2"') + p('M32 4l18 22-18 8z', '#c4f8ff')),
  gem: svg(p('M16 14h32l12 16-28 28L4 30z', '#ff4f88', 'stroke="#c82860" stroke-width="2"') + p('M16 14l16 16-28 0zM48 14L32 30h28z', '#ff90b8')),
  shield: svg(p('M12 10h40v22q0 20-20 28Q12 52 12 32z', '#4a88e8', 'stroke="#ffd23a" stroke-width="4"') + p(spike(5, 32, 30, 10, 4.5), '#ffd23a')),
  tophat: svg(e(32, 50, 28, 8, '#262848') + r(16, 12, 32, 38, '#2e3258', 'rx="4"') + r(16, 40, 32, 8, '#e8384a')),
  book: svg(r(10, 10, 44, 46, '#6a48b8', 'rx="5"') + r(16, 10, 38, 46, '#8862d8', 'rx="4"') + r(22, 20, 24, 14, '#ffd23a', 'rx="3"') + l('M14 54h38', '#fff', 4)),
  trophy: svg(p('M16 10h32v14q0 16-16 16T16 24z', '#ffd23a', 'stroke="#d89a10" stroke-width="2"') + l('M16 16H8q0 12 10 12M48 16h8q0 12-10 12', '#d89a10', 3.5) + r(28, 40, 8, 12, '#e8a818') + r(18, 52, 28, 8, '#8a5228', 'rx="3"')),
  bell: svg(p('M14 46q0-32 18-32t18 32l6 6H8z', '#ffd23a', 'stroke="#d89a10" stroke-width="2"') + c(32, 54, 5, '#d89a10') + c(32, 12, 4, '#d89a10')),
  flag: svg(l('M16 8v52', '#8a5228', 4.5) + p('M18 10q18-6 36 4v22q-18-10-36-4z', '#ff5268') + p(spike(5, 35, 22, 6, 2.8), '#ffd23a')),

  // Food & Treats (12)
  icecream: svg(p('M20 32h24L32 60z', '#e8a858', 'stroke="#c88432" stroke-width="2"') + c(24, 26, 11, '#ff98c4') + c(40, 26, 11, '#98f0c8') + c(32, 16, 11, '#fff2b0') + c(32, 6, 4, '#e8384a')),
  lollipop: svg(l('M32 38v24', '#fff', 5) + c(32, 24, 19, '#ff5888') + c(32, 24, 12, 'none', 'stroke="#fff" stroke-width="4"') + c(32, 24, 5, 'none', 'stroke="#ffd23a" stroke-width="3.5"')),
  slice: svg(p('M10 12q22-8 44 0L32 58z', '#ffd44a', 'stroke="#e89a28" stroke-width="2"') + p('M8 10q24-8 48 0l-3 8q-21-7-42 0z', '#e09234') + c(26, 28, 4.5, '#e83838') + c(39, 26, 4.5, '#e83838') + c(32, 42, 4, '#e83838')),
  cookie: svg(c(32, 32, 24, '#e0a258', 'stroke="#b87a32" stroke-width="2"') + c(22, 22, 3.5, '#5a3218') + c(40, 20, 3, '#5a3218') + c(24, 42, 3.5, '#5a3218') + c(42, 38, 3.5, '#5a3218') + c(32, 31, 3, '#5a3218')),
  teacup: svg(l('M48 26q12 0 12 10t-12 10', '#ff88b8', 4.5) + p('M12 22h36v18q0 14-18 14T12 40z', '#ff9ec8') + e(30, 56, 22, 4, '#ffd2e4') + l('M24 14q-4-4 0-8M34 14q-4-4 0-8', '#ffffffc0', 2.5)),
  kettle: svg(l('M16 26q-12 0-8 14 2 6 10 4', '#58c8b8', 4.5) + p('M46 42q8-2 10-16l6-2q0 22-14 26z', '#58c8b8') + e(32, 40, 19, 17, '#68d8c8') + c(32, 18, 4, '#ffd23a')),
  bunch: svg(p('M16 44q22 14 36-18-8-14-12-6-6 20-24 24z', '#ffe24a', 'stroke="#d8b018" stroke-width="2"') + p('M12 36q20 12 34-18-6-12-10-4-6 16-24 22z', '#ffd428', 'stroke="#d8b018" stroke-width="2"') + r(40, 8, 6, 8, '#7a5228')),
  carrot: svg(p('M26 16l6-12 6 12-6-4zM20 14l10 4-6-10zM44 14l-10 4 6-10z', '#4fa84a') + p('M18 18h28L32 60z', '#ff8828') + l('M24 28h10M28 40h10', '#d86210', 2.5)),
  gourd: svg(l('M32 14q0-8 6-10', '#4fa84a', 4) + e(20, 38, 12, 18, '#e87820') + e(44, 38, 12, 18, '#e87820') + e(32, 38, 14, 19, '#ff9428')),
  bone: svg(c(14, 24, 8, '#fff6e4') + c(14, 40, 8, '#fff6e4') + c(50, 24, 8, '#fff6e4') + c(50, 40, 8, '#fff6e4') + r(14, 26, 36, 12, '#fff6e4')),
  fish: svg(p('M6 32l14-12v24z', '#4aa8f0') + e(36, 32, 20, 14, '#5ec0ff') + c(48, 29, 3, '#1d2350') + l('M30 22q6 10 0 20', '#3888c8', 2.5)),
  cheese: svg(p('M6 46L52 14l6 32z', '#ffd83a', 'stroke="#d8a210" stroke-width="2"') + r(6, 44, 52, 10, '#f2be22', 'rx="2"') + c(28, 38, 4.5, '#d89a10') + c(44, 34, 3.5, '#d89a10') + c(38, 48, 3, '#c88a10')),

  // Nature & Outdoors (10)
  sandwich: svg(p('M8 46L32 16l24 30z', '#f8d898', 'stroke="#c89248" stroke-width="2"') + l('M10 46h44', '#58c852', 5) + l('M12 50h40', '#e84848', 4) + r(8, 52, 48, 6, '#e8b868', 'rx="2"')),
  campfire: svg(l('M10 54l44-8M10 46l44 8', '#8a5228', 6) + p('M16 48q16-42 32 0z', '#ff6228') + p('M24 48q8-26 16 0z', '#ffd83a')),
  tent: svg(p('M6 54L32 10l26 44z', '#ff8842', 'stroke="#d86020" stroke-width="2"') + p('M24 54l8-22 8 22z', '#5a3220')),
  ladder: svg(l('M20 6v52M44 6v52', '#c88a48', 5) + l('M20 16h24M20 28h24M20 40h24M20 52h24', '#c88a48', 4)),
  arch: svg(p('M6 54q26-34 52 0v8H6z', '#c8884a') + p('M16 62q16-22 32 0z', '#68c8f0') + l('M6 46q26-34 52 0', '#8a5228', 4)),
  fence: svg(r(8, 16, 10, 42, '#fff', 'rx="2"') + r(27, 16, 10, 42, '#fff', 'rx="2"') + r(46, 16, 10, 42, '#fff', 'rx="2"') + r(4, 28, 56, 6, '#e8ecf4') + r(4, 44, 56, 6, '#e8ecf4')),
  signpost: svg(r(29, 10, 6, 48, '#8a5228') + p('M10 14h38l8 8-8 8H10z', '#e8b878', 'stroke="#8a5228" stroke-width="2"') + p('M54 34H16l-8 8 8 8h38z', '#d8a462', 'stroke="#8a5228" stroke-width="2"')),
  bench: svg(r(8, 22, 48, 12, '#b8743a', 'rx="3"') + r(8, 38, 48, 8, '#c88448', 'rx="3"') + l('M14 22v34M50 22v34', '#5a3418', 5)),
  can: svg(r(18, 26, 28, 28, '#4ac068', 'rx="4"') + l('M46 32q12 0 12 10t-12 10', '#4ac068', 4) + l('M18 42L6 26', '#4ac068', 5) + c(6, 26, 4, '#ffd23a')),
  shovel: svg(l('M32 10v30', '#b8783e', 5) + r(22, 6, 20, 6, '#e84848', 'rx="3"') + p('M20 38h24l-4 20q-8 4-16 0z', '#9aa8c4')),

  // Travel & Space (10)
  kite: svg(l('M32 46q-10 8 2 16', '#fff', 2.5) + p('M32 6l20 20-20 22-20-22z', '#ff5888') + p('M32 6l20 20H32z', '#ffd23a') + p('M32 48L12 26h20z', '#58c8f8')),
  board: svg(r(6, 28, 52, 12, '#ff6858', 'rx="6"') + l('M18 34h28', '#ffd23a', 4) + c(18, 44, 5.5, '#2a2e48') + c(46, 44, 5.5, '#2a2e48')),
  bike: svg(c(16, 44, 11, 'none', 'stroke="#2a2e48" stroke-width="4"') + c(48, 44, 11, 'none', 'stroke="#2a2e48" stroke-width="4"') + l('M16 44l14-18h14l4 18M30 26l-4-8M44 26l-4-10h8', '#e8384a', 3.5)),
  train: svg(r(10, 26, 44, 24, '#4a98e8', 'rx="5"') + r(32, 14, 22, 16, '#e8384a', 'rx="3"') + r(16, 14, 8, 12, '#2a3250') + c(20, 52, 6, '#ffd23a') + c(44, 52, 6, '#ffd23a')),
  plane: svg(p('M6 34l50-12-8 14 8 10-50-8z', '#fff', 'stroke="#8a98b8" stroke-width="2"') + p('M24 28l8-20 8 18zM24 36l8 20 8-18z', '#e8384a')),
  ufo: svg(p('M18 32q0-16 14-16t14 16z', '#9ef0ff') + e(32, 36, 26, 10, '#c4d0e4', 'stroke="#7a88a8" stroke-width="2"') + c(18, 36, 3, '#ffd23a') + c(32, 40, 3, '#ff6888') + c(46, 36, 3, '#58f088')),
  ringplanet: svg(c(32, 32, 16, '#a878f0') + e(32, 34, 28, 7, 'none', 'stroke="#ffd868" stroke-width="4.5" transform="rotate(-22 32 34)"')),
  telescope: svg(l('M32 34L18 58M32 34l14 24M32 34v24', '#8a5228', 3.5) + l('M12 18l42 18', '#ffd23a', 10) + c(12, 18, 6, '#7ae8ff')),
  compass: svg(c(32, 32, 24, '#ffd23a', 'stroke="#c88a10" stroke-width="3"') + c(32, 32, 18, '#fff') + p('M32 14l6 18-6-4-6 4z', '#e8384a') + p('M32 50l6-18-6 4-6-4z', '#3a4a88')),
  parasol: svg(p('M6 32Q8 8 32 8t26 24z', '#ffd23a') + p('M19 32Q20 8 32 8t13 24z', '#ff6888') + l('M32 32v28', '#c88a48', 3.5)),

  // Music, Art & Play (12)
  guitar: svg(l('M40 24L54 10', '#8a5228', 5) + c(24, 42, 15, '#e89838') + c(34, 30, 10, '#e89838') + c(25, 41, 5, '#5a3218') + l('M18 48L50 16', '#fff8d0', 1.6)),
  trumpet: svg(l('M8 34h32', '#ffd23a', 6) + p('M38 34l18-14v28z', '#ffd23a', 'stroke="#d89a10" stroke-width="2"') + l('M22 24v10M28 24v10M34 24v10', '#d89a10', 3)),
  mic: svg(c(32, 20, 11, '#c8d2e4', 'stroke="#6a7898" stroke-width="2"') + l('M22 20h20', '#6a7898', 2.5) + p('M26 30h12l-3 26h-6z', '#2a3250')),
  lens: svg(c(28, 28, 16, '#c8f4ff', 'stroke="#6a4830" stroke-width="5"') + l('M40 40l16 16', '#6a4830', 6)),
  shades: svg(r(6, 24, 22, 16, '#222848', 'rx="5"') + r(36, 24, 22, 16, '#222848', 'rx="5"') + l('M28 30h8', '#222848', 4) + l('M10 28l8 8M40 28l8 8', '#ffffff50', 3)),
  gift: svg(r(10, 24, 44, 34, '#ff5888', 'rx="4"') + r(28, 24, 8, 34, '#ffd23a') + r(10, 37, 44, 8, '#ffd23a') + c(24, 18, 7, '#ffd23a') + c(40, 18, 7, '#ffd23a')),
  lamp: svg(p('M14 34L22 10h20l8 24z', '#ffd868', 'stroke="#d89a10" stroke-width="2"') + r(29, 34, 6, 18, '#8a5228') + e(32, 54, 14, 5, '#8a5228')),
  alarm: svg(c(16, 14, 7, '#ffd23a') + c(48, 14, 7, '#ffd23a') + c(32, 36, 20, '#4a98e8') + c(32, 36, 15, '#fff') + l('M32 36V26M32 36l8 4', '#2a2e52', 3)),
  phone: svg(r(18, 8, 28, 48, '#2e3860', 'rx="6"') + r(22, 14, 20, 32, '#8ee8ff', 'rx="2"') + c(32, 51, 2.5, '#ffd23a')),
  camera: svg(r(8, 20, 48, 34, '#3a4468', 'rx="6"') + r(22, 12, 20, 10, '#3a4468', 'rx="3"') + c(32, 37, 11, '#8ee8ff', 'stroke="#fff" stroke-width="3"') + c(48, 27, 3, '#ffd23a')),
  brush: svg(l('M14 54l22-22', '#c88a48', 6) + r(32, 26, 8, 10, '#c8d2e4', 'transform="rotate(45 36 31)"') + p('M38 24q14-14 18-4-4 14-18 4z', '#ff5888')),
  bucket: svg(p('M14 22h36l-5 34H19z', '#4aa8f0', 'stroke="#2e78c0" stroke-width="2"') + p('M14 22q18-16 36 0', 'none', 'stroke="#ffd23a" stroke-width="3.5"') + e(32, 22, 18, 5, '#8ee0ff')),
};

// Category membership for all 48 backdrops (16 existing + 32 new)
export const SCENE_CATS = {
  nature: ['meadow', 'forest', 'farm', 'snow', 'jungle', 'volcano', 'desert', 'autumn', 'spring', 'garden', 'campsite', 'waterfall', 'savanna', 'arctic', 'swamp'],
  fantasy: ['castle', 'cave', 'circus', 'stage', 'treehouse', 'cloudland', 'icepalace', 'candyland', 'wizardtower'],
  water: ['sea', 'beach', 'ship', 'coral', 'harbor'],
  space: ['night', 'space', 'moonbase', 'mars'],
  town: ['town', 'fairground', 'trainstation', 'museum', 'rooftops', 'stadium', 'plain'],
  indoors: ['bedroom', 'kitchen', 'bakery', 'library', 'classroom', 'laboratory', 'workshop', 'attic'],
};

export const SCENE_CAT_LABELS = [
  ['all', 'All'],
  ['nature', 'Nature'],
  ['fantasy', 'Fantasy'],
  ['water', 'Water'],
  ['space', 'Space'],
  ['town', 'Town'],
  ['indoors', 'Indoors'],
];

// Category membership for all 84 props (28 existing + 56 new)
export const PROP_CATS = {
  magic: ['star', 'heart', 'boom', 'key', 'chest', 'zap', 'sword', 'crown', 'lantern', 'door', 'map', 'wand', 'potion', 'cauldron', 'broom', 'crystal', 'gem', 'shield', 'tophat', 'book', 'trophy', 'bell', 'flag'],
  food: ['cake', 'apple', 'pie', 'icecream', 'lollipop', 'slice', 'cookie', 'teacup', 'kettle', 'bunch', 'carrot', 'gourd', 'bone', 'fish', 'cheese', 'sandwich'],
  nature: ['tree', 'flower', 'cloud', 'mushroom', 'campfire', 'tent', 'ladder', 'arch', 'fence', 'signpost', 'bench', 'can', 'shovel'],
  travel: ['house', 'rocket', 'boat', 'car', 'brolly', 'kite', 'board', 'bike', 'train', 'plane', 'ufo', 'ringplanet', 'telescope', 'compass', 'parasol'],
  play: ['ball', 'balloon', 'drum', 'letter', 'sock', 'guitar', 'trumpet', 'mic', 'lens', 'shades', 'gift', 'lamp', 'alarm', 'phone', 'camera', 'brush', 'bucket'],
};

export const PROP_CAT_LABELS = [
  ['all', 'All'],
  ['magic', 'Magic'],
  ['food', 'Food'],
  ['nature', 'Outdoors'],
  ['travel', 'Travel'],
  ['play', 'Fun'],
];
