// Extra characters (40), props (30), comic scenes (10), and 12 punchy SFX stamps for Comic Maker.
import { CAST, PROPS, SCENES, art as baseArt } from '/shared/cast.js';
import { bunny } from '/shared/art.js';
import { asURL } from '/shared/scenery.js';

const svg = (s, b = '0 0 64 64') => `<svg viewBox="${b}" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
const place = (s) => svg(s, '0 0 320 220').replace('<svg ', '<svg preserveAspectRatio="xMidYMax slice" ');
const eyes = (a, b, y, r = 3) => `<circle cx="${a}" cy="${y}" r="${r}" fill="#1d2350"/><circle cx="${b}" cy="${y}" r="${r}" fill="#1d2350"/>`;
const grin = (x, y, w = 8) => `<path d="M${x - w / 2} ${y}q${w / 2} ${w * .7} ${w} 0" fill="none" stroke="#1d2350" stroke-width="2.5" stroke-linecap="round"/>`;
const blush = (a, b, y) => `<circle cx="${a}" cy="${y}" r="3.5" fill="#ff8fa8" opacity=".6"/><circle cx="${b}" cy="${y}" r="3.5" fill="#ff8fa8" opacity=".6"/>`;

export const EXTRA_CAST = {
  superhero: svg(`<path d="M10 60L18 30h28l8 30z" fill="#dc3f38"/><circle cx="32" cy="30" r="18" fill="#f7c9a0"/><path d="M15 24h34v10H15z" fill="#2f7fe0"/><circle cx="24" cy="29" r="3.2" fill="#fff"/><circle cx="40" cy="29" r="3.2" fill="#fff"/><path d="M16 18q16-14 32 0z" fill="#5a3420"/>${grin(32, 39, 10)}<path d="M32 45l3 6-3 5-3-5z" fill="#ffd23a"/>`),
  knight: svg(`<rect x="14" y="14" width="36" height="40" rx="14" fill="#b8c4dc" stroke="#6a7594" stroke-width="2.5"/><path d="M22 14q10-14 20 0z" fill="#dc3f38"/><rect x="18" y="26" width="28" height="10" rx="4" fill="#2b2b45"/><circle cx="26" cy="31" r="2.2" fill="#ffd23a"/><circle cx="38" cy="31" r="2.2" fill="#ffd23a"/><path d="M24 44h16" stroke="#6a7594" stroke-width="3" stroke-linecap="round"/>`),
  mermaid: svg(`<path d="M20 44q12 18 24 0l8 14-20-6-20 6z" fill="#35c2c9"/><circle cx="32" cy="28" r="16" fill="#f7c9a0"/><path d="M14 28q2-20 18-20t18 20q-4-8-18-8t-18 8z" fill="#ff6b9d"/>${eyes(26, 38, 28, 2.6)}${blush(21, 43, 32)}${grin(32, 34, 8)}<path d="M22 44q10-5 20 0" stroke="#9b6bff" stroke-width="4" fill="none"/>`),
  unicorn: svg(`<path d="M32 2l5 16H27z" fill="#ffd23a"/><circle cx="32" cy="36" r="18" fill="#fff" stroke="#d8ccf4" stroke-width="2"/><path d="M18 22l-6-10 12 4zM46 22l6-10-12 4z" fill="#ffb3d6"/><path d="M16 26q8-12 18-6" stroke="#ff6b9d" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M20 22q12-10 22-2" stroke="#7ad4ff" stroke-width="4" fill="none" stroke-linecap="round"/>${eyes(25, 39, 34, 2.8)}${blush(20, 44, 39)}${grin(32, 43, 9)}`),
  dino: svg(`<path d="M12 54V30q0-20 20-20t20 18q0 12-8 16v14H12z" fill="#5fae5a"/><path d="M20 10l4-6 4 6M30 8l4-6 4 6M40 12l5-5 3 7" fill="#ffd23a"/><ellipse cx="32" cy="46" rx="12" ry="9" fill="#c8f0a0"/>${eyes(26, 40, 26, 3)}${grin(34, 35, 11)}`),
  penguin: svg(`<ellipse cx="32" cy="36" rx="20" ry="24" fill="#2b3356"/><ellipse cx="32" cy="40" rx="13" ry="17" fill="#fff"/><circle cx="25" cy="24" r="5" fill="#fff"/><circle cx="39" cy="24" r="5" fill="#fff"/>${eyes(25, 39, 24, 2.5)}<path d="M27 30h10l-5 7z" fill="#ff9a2e"/><ellipse cx="22" cy="58" rx="6" ry="3" fill="#ff9a2e"/><ellipse cx="42" cy="58" rx="6" ry="3" fill="#ff9a2e"/>`),
  koala: svg(`<circle cx="14" cy="24" r="11" fill="#9aa4b8"/><circle cx="50" cy="24" r="11" fill="#9aa4b8"/><circle cx="14" cy="24" r="6" fill="#e6eaf4"/><circle cx="50" cy="24" r="6" fill="#e6eaf4"/><circle cx="32" cy="34" r="19" fill="#b4becf"/>${eyes(24, 40, 31, 2.8)}<ellipse cx="32" cy="37" rx="5" ry="7" fill="#3a3a52"/>${grin(32, 46, 8)}`),
  panda: svg(`<circle cx="16" cy="18" r="8" fill="#23253a"/><circle cx="48" cy="18" r="8" fill="#23253a"/><circle cx="32" cy="34" r="20" fill="#fff" stroke="#d0d6e8" stroke-width="2"/><ellipse cx="23" cy="32" rx="6" ry="7" fill="#23253a" transform="rotate(-14 23 32)"/><ellipse cx="41" cy="32" rx="6" ry="7" fill="#23253a" transform="rotate(14 41 32)"/><circle cx="24" cy="31" r="2.2" fill="#fff"/><circle cx="40" cy="31" r="2.2" fill="#fff"/><ellipse cx="32" cy="40" rx="4" ry="3" fill="#23253a"/>${grin(32, 44, 8)}`),
  tiger: svg(`<circle cx="16" cy="18" r="8" fill="#ff9a2e"/><circle cx="48" cy="18" r="8" fill="#ff9a2e"/><circle cx="32" cy="34" r="20" fill="#ff9a2e"/><path d="M26 14v8M32 14v10M38 14v8M12 32h8M44 32h8" stroke="#2b2236" stroke-width="3" stroke-linecap="round"/><ellipse cx="32" cy="42" rx="11" ry="8" fill="#fff4dc"/>${eyes(24, 40, 31, 2.8)}<path d="M29 38h6l-3 4z" fill="#e44260"/>${grin(32, 44, 8)}`),
  elephant: svg(`<ellipse cx="12" cy="34" rx="11" ry="16" fill="#90a2c4"/><ellipse cx="52" cy="34" rx="11" ry="16" fill="#90a2c4"/><circle cx="32" cy="32" r="18" fill="#a8b8d8"/><path d="M28 38q4 16 14 14" stroke="#a8b8d8" stroke-width="8" fill="none" stroke-linecap="round"/>${eyes(25, 39, 28, 2.8)}${blush(20, 44, 34)}`),
  flamingo: svg(`<path d="M32 58V38q0-14 8-22" stroke="#ff6b9d" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="26" cy="44" rx="14" ry="10" fill="#ff8fb8"/><circle cx="42" cy="18" r="9" fill="#ff6b9d"/><path d="M49 18q8 2 6 8l-6-2z" fill="#23253a"/><circle cx="43" cy="16" r="2.2" fill="#fff"/><circle cx="43" cy="16" r="1.2" fill="#1d2350"/>`),
  bee: svg(`<ellipse cx="24" cy="20" rx="10" ry="13" fill="#dff6ff" opacity=".85"/><ellipse cx="40" cy="20" rx="10" ry="13" fill="#dff6ff" opacity=".85"/><ellipse cx="32" cy="38" rx="19" ry="15" fill="#ffd23a"/><path d="M22 25v26M32 23v30M42 25v26" stroke="#23253a" stroke-width="4.5"/><circle cx="44" cy="36" r="2.5" fill="#1d2350"/>${grin(45, 42, 6)}`),
  ladybug: svg(`<circle cx="32" cy="20" r="10" fill="#23253a"/><ellipse cx="32" cy="39" rx="19" ry="18" fill="#e2332b"/><path d="M32 21v36" stroke="#23253a" stroke-width="3"/><g fill="#23253a"><circle cx="22" cy="33" r="3.5"/><circle cx="42" cy="33" r="3.5"/><circle cx="24" cy="46" r="3"/><circle cx="40" cy="46" r="3"/></g><circle cx="28" cy="18" r="2" fill="#fff"/><circle cx="36" cy="18" r="2" fill="#fff"/>`),
  snail: svg(`<path d="M10 52h44q6 0 6-6t-10-6H22q-12 0-12 12z" fill="#ffd68a"/><circle cx="28" cy="34" r="16" fill="#d97a4a"/><path d="M28 34m-10 0a10 10 0 1 1 20 0a7 7 0 1 1-14 0a4 4 0 1 1 8 0" fill="none" stroke="#8a3f1e" stroke-width="3"/><path d="M48 40l4-14M54 40l4-12" stroke="#d99a4a" stroke-width="3"/><circle cx="52" cy="24" r="3" fill="#1d2350"/><circle cx="58" cy="26" r="3" fill="#1d2350"/>`),
  hedgehog: svg(`<path d="M8 46q4-28 26-26t22 26z" fill="#7a5236"/><ellipse cx="42" cy="42" rx="15" ry="12" fill="#f0cfa8"/><circle cx="55" cy="42" r="3.5" fill="#1d2350"/><circle cx="44" cy="38" r="2.8" fill="#1d2350"/>${grin(46, 45, 7)}`),
  crab: svg(`<ellipse cx="32" cy="38" rx="18" ry="13" fill="#e84a3c"/><path d="M16 32L8 18q6-6 10 2zM48 32l8-14q-6-6-10 2z" fill="#e84a3c"/><path d="M18 46l-8 8M24 49l-4 9M46 46l8 8M40 49l4 9" stroke="#e84a3c" stroke-width="4" stroke-linecap="round"/><circle cx="26" cy="24" r="4" fill="#fff"/><circle cx="38" cy="24" r="4" fill="#fff"/>${eyes(26, 38, 24, 2)}${grin(32, 41, 10)}`),
  shark: svg(`<path d="M8 42q8-24 28-24t22 22q-14 14-30 14T8 42z" fill="#6b8eb8"/><path d="M28 18l8-12 6 12z" fill="#52749e"/><path d="M16 44q14 8 34 0-6 10-18 10t-16-10z" fill="#fff"/>${eyes(44, 44, 31, 3)}<path d="M34 44l4-4 4 4 4-4 4 4" stroke="#fff" stroke-width="2" fill="none"/>`),
  fairy: svg(`<ellipse cx="16" cy="36" rx="12" ry="9" fill="#c8f0ff" opacity=".8"/><ellipse cx="48" cy="36" rx="12" ry="9" fill="#c8f0ff" opacity=".8"/><circle cx="32" cy="30" r="15" fill="#f7c9a0"/><path d="M16 26q16-18 32 0z" fill="#ffd23a"/>${eyes(26, 38, 30, 2.5)}${blush(21, 43, 34)}${grin(32, 36, 7)}<path d="M22 45h20l5 14H17z" fill="#ff8fc4"/>`),
  ninja: svg(`<circle cx="32" cy="32" r="20" fill="#23253a"/><rect x="16" y="24" width="32" height="12" rx="6" fill="#f7c9a0"/><path d="M12 22h40" stroke="#e2332b" stroke-width="5"/><path d="M50 22l10-6M50 22l10 4" stroke="#e2332b" stroke-width="4" stroke-linecap="round"/>${eyes(25, 39, 30, 2.8)}`),
  chef: svg(`<path d="M18 22q-6-12 6-14 8-8 16 0 12 2 6 14z" fill="#fff" stroke="#d0d6e8" stroke-width="2"/><rect x="18" y="20" width="28" height="8" fill="#fff" stroke="#d0d6e8" stroke-width="2"/><circle cx="32" cy="40" r="16" fill="#f7c9a0"/>${eyes(26, 38, 38, 2.6)}<path d="M22 45q5-4 10 0 5-4 10 0" stroke="#5a3420" stroke-width="3.5" fill="none" stroke-linecap="round"/>${grin(32, 48, 8)}`),
  detective: svg(`<path d="M10 24h44l-6-12H16z" fill="#9a7248"/><ellipse cx="32" cy="24" rx="24" ry="5" fill="#7a5432"/><circle cx="32" cy="38" r="16" fill="#eab88f"/>${eyes(26, 38, 36, 2.6)}${grin(32, 44, 8)}<circle cx="48" cy="46" r="8" fill="#bfeaff" stroke="#4a4f66" stroke-width="3"/><path d="M54 52l6 6" stroke="#4a4f66" stroke-width="4" stroke-linecap="round"/>`),
  scientist: svg(`<circle cx="32" cy="36" r="17" fill="#d9a074"/><path d="M10 28q2-18 14-14 8-12 16 0 12-4 14 14z" fill="#eef1fa"/>${eyes(26, 38, 35, 2.6)}<circle cx="26" cy="35" r="7" fill="none" stroke="#2f7fe0" stroke-width="2.5"/><circle cx="38" cy="35" r="7" fill="none" stroke="#2f7fe0" stroke-width="2.5"/><path d="M33 35h-2" stroke="#2f7fe0" stroke-width="2.5"/>${grin(32, 45, 9)}`),
  cowboy: svg(`<ellipse cx="32" cy="22" rx="28" ry="7" fill="#b8743c"/><path d="M18 22l4-14q10 4 20 0l4 14z" fill="#9a5c2a"/><circle cx="32" cy="38" r="16" fill="#f0c098"/>${eyes(26, 38, 36, 2.6)}${grin(32, 44, 9)}<path d="M20 52l12 8 12-8z" fill="#dc3f38"/>`),
  explorer: svg(`<ellipse cx="32" cy="22" rx="25" ry="6" fill="#d8b878"/><path d="M16 22q16-20 32 0z" fill="#c8a462"/><circle cx="32" cy="38" r="16" fill="#c68a5c"/>${eyes(26, 38, 36, 2.6)}${grin(32, 44, 9)}<rect x="20" y="48" width="24" height="12" rx="4" fill="#5fae5a"/>`),
  yeti: svg(`<path d="M10 58V28q4-20 22-20t22 20v30z" fill="#e8f4ff" stroke="#b0cde8" stroke-width="2"/><path d="M16 14L8 6l6 14zM48 14l8-8-6 14z" fill="#90b8dc"/><ellipse cx="32" cy="34" rx="14" ry="12" fill="#9ad0f5"/>${eyes(26, 38, 32, 2.8)}${grin(32, 40, 10)}`),
  snowman: svg(`<circle cx="32" cy="46" r="15" fill="#fff" stroke="#c8dcf0" stroke-width="2"/><circle cx="32" cy="26" r="12" fill="#fff" stroke="#c8dcf0" stroke-width="2"/><rect x="22" y="10" width="20" height="8" fill="#23253a"/><rect x="18" y="16" width="28" height="3" fill="#23253a"/><path d="M32 27l12 3-12 3z" fill="#ff8a2a"/>${eyes(27, 37, 23, 2)}<rect x="21" y="34" width="22" height="5" rx="2" fill="#e2332b"/>`),
  pumpkin: svg(`<path d="M32 14v-8q4-4 8 0" stroke="#3f9b57" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="22" cy="38" rx="14" ry="18" fill="#f07a24"/><ellipse cx="42" cy="38" rx="14" ry="18" fill="#f07a24"/><ellipse cx="32" cy="38" rx="13" ry="20" fill="#ff9436"/><path d="M22 32l4-6 4 6zM34 32l4-6 4 6zM22 44q10 8 20 0" fill="#ffd23a"/>`),
  cactus: svg(`<rect x="23" y="14" width="18" height="44" rx="9" fill="#4fb36a"/><path d="M23 36H13V24q0-4 4-4t4 4v6M41 32h10V22q0-4-4-4t-4 4v4" fill="#4fb36a"/>${eyes(28, 36, 28, 2.4)}${blush(24, 40, 32)}${grin(32, 35, 6)}<circle cx="32" cy="12" r="5" fill="#ff6b9d"/>`),
  cloudpal: svg(`<g fill="#fff" stroke="#c8dcf0" stroke-width="2"><circle cx="20" cy="38" r="13"/><circle cx="34" cy="28" r="16"/><circle cx="46" cy="38" r="12"/></g><rect x="18" y="36" width="28" height="14" fill="#fff"/>${eyes(26, 38, 34, 2.6)}${blush(21, 43, 39)}${grin(32, 41, 8)}`),
  starpal: svg(`<path d="M32 4l8 17 19 3-14 13 4 19-17-10-17 10 4-19L5 24l19-3z" fill="#ffd23a" stroke="#e09a18" stroke-width="2"/>${eyes(26, 38, 31, 2.6)}${blush(21, 43, 36)}${grin(32, 38, 8)}`),
  mushroom: svg(`<rect x="23" y="34" width="18" height="24" rx="6" fill="#fff3dc"/><path d="M8 36q0-24 24-24t24 24z" fill="#e2332b"/><circle cx="22" cy="24" r="4.5" fill="#fff"/><circle cx="38" cy="20" r="5" fill="#fff"/><circle cx="46" cy="30" r="3.5" fill="#fff"/>${eyes(28, 36, 44, 2.2)}${grin(32, 49, 6)}`),
  toaster: svg(`<rect x="16" y="8" width="14" height="16" rx="4" fill="#e8b878"/><rect x="34" y="10" width="14" height="14" rx="4" fill="#e8b878"/><rect x="10" y="20" width="44" height="34" rx="10" fill="#7ad8f0" stroke="#3a7aa0" stroke-width="2.5"/>${eyes(24, 40, 35, 3)}${blush(18, 46, 40)}${grin(32, 42, 9)}`),
  rainbunny: bunny({ fluff: '#ffb3f0', ears: 'up', wears: 'star' }),
  sleepbunny: bunny({ fluff: '#c4d8ff', ears: 'flop', wears: 'scarf' }),
  hatbunny: bunny({ fluff: '#ffe6a0', ears: 'short', wears: 'hat' }),
  leafbunny: bunny({ fluff: '#b8f0b0', ears: 'one', wears: 'leaf' }),
  royalbear: svg(`<circle cx="16" cy="22" r="8" fill="#8a5a34"/><circle cx="48" cy="22" r="8" fill="#8a5a34"/><circle cx="32" cy="36" r="19" fill="#a86e42"/><path d="M22 18l3-10 7 6 7-6 3 10z" fill="#ffd23a"/><ellipse cx="32" cy="42" rx="9" ry="7" fill="#f0cfa8"/>${eyes(25, 39, 33, 2.8)}<ellipse cx="32" cy="39" rx="4" ry="3" fill="#23253a"/>${grin(32, 44, 7)}`),
  spacedog: svg(`<circle cx="32" cy="32" r="26" fill="#d8f2ff" opacity=".7" stroke="#90c0e0" stroke-width="3"/><ellipse cx="18" cy="36" rx="6" ry="12" fill="#8a5a34"/><ellipse cx="46" cy="36" rx="6" ry="12" fill="#8a5a34"/><circle cx="32" cy="34" r="15" fill="#d9a066"/>${eyes(26, 38, 32, 2.6)}<ellipse cx="32" cy="37" rx="3.5" ry="2.5" fill="#1d2350"/>${grin(32, 42, 7)}`),
  wizardowl: svg(`<path d="M18 20L32 2l14 18z" fill="#5a3fc0"/><ellipse cx="32" cy="40" rx="18" ry="18" fill="#8a6244"/><circle cx="25" cy="36" r="6" fill="#ffd23a"/><circle cx="39" cy="36" r="6" fill="#ffd23a"/>${eyes(25, 39, 36, 2.6)}<path d="M29 42h6l-3 5z" fill="#ff9a2e"/>`),
  piratecat: svg(`<path d="M14 26l4-14 10 8zM50 26l-4-14-10 8z" fill="#ff9a4a"/><circle cx="32" cy="36" r="18" fill="#ff9a4a"/><path d="M14 24h36" stroke="#23253a" stroke-width="4"/><circle cx="39" cy="34" r="5" fill="#23253a"/><circle cx="25" cy="34" r="2.8" fill="#1d2350"/><path d="M29 40h6l-3 3z" fill="#ff6b8b"/>${grin(32, 44, 8)}`),
};

export const EXTRA_PROPS = {
  crown: svg(`<path d="M8 48L12 18l12 12 8-16 8 16 12-12 4 30z" fill="#ffd23a" stroke="#d99a10" stroke-width="2.5"/><circle cx="32" cy="38" r="4" fill="#dc3f38"/><circle cx="19" cy="38" r="3" fill="#4aa8ff"/><circle cx="45" cy="38" r="3" fill="#4aa8ff"/>`),
  pizza: svg(`<path d="M10 14q22-10 44 0L32 56z" fill="#ffd25a" stroke="#c98a34" stroke-width="2.5"/><path d="M10 14q22-10 44 0l-3 7q-19-8-38 0z" fill="#d98a3c"/><circle cx="26" cy="28" r="4" fill="#e2332b"/><circle cx="38" cy="30" r="4" fill="#e2332b"/><circle cx="32" cy="42" r="4" fill="#e2332b"/>`),
  icecream: svg(`<path d="M20 32h24L32 60z" fill="#e0a45a"/><circle cx="24" cy="24" r="10" fill="#ff9ad0"/><circle cx="40" cy="24" r="10" fill="#fff3c4"/><circle cx="32" cy="16" r="10" fill="#8ee8c8"/>`),
  balloon: svg(`<ellipse cx="32" cy="26" rx="18" ry="21" fill="#ff5a7a"/><ellipse cx="26" cy="19" rx="4" ry="7" fill="#fff6" transform="rotate(-20 26 19)"/><path d="M32 47q-6 6 2 13" stroke="#5a4a7a" stroke-width="2.5" fill="none"/>`),
  rainbow: svg(`<path d="M8 46a24 24 0 0 1 48 0" fill="none" stroke="#e2332b" stroke-width="5"/><path d="M13 46a19 19 0 0 1 38 0" fill="none" stroke="#ffd23a" stroke-width="5"/><path d="M18 46a14 14 0 0 1 28 0" fill="none" stroke="#4fb36a" stroke-width="5"/><path d="M23 46a9 9 0 0 1 18 0" fill="none" stroke="#2f7fe0" stroke-width="5"/>`),
  umbrella: svg(`<path d="M8 34a24 22 0 0 1 48 0z" fill="#4aa8ff" stroke="#1d2350" stroke-width="2.5"/><path d="M32 34v20q0 5-5 5t-5-4" fill="none" stroke="#8a5a34" stroke-width="4" stroke-linecap="round"/>`),
  magnifier: svg(`<circle cx="26" cy="26" r="16" fill="#c8f0ff" stroke="#3a4468" stroke-width="5"/><path d="M38 38l16 16" stroke="#8a5a34" stroke-width="7" stroke-linecap="round"/>`),
  wand: svg(`<path d="M10 54l26-26" stroke="#8a5a34" stroke-width="6" stroke-linecap="round"/><path d="M42 8l4 10 10 2-8 7 2 10-8-5-9 5 2-10-8-7 10-2z" fill="#ffd23a"/>`),
  book: svg(`<path d="M8 14q12-4 24 4 12-8 24-4v36q-12-4-24 4-12-8-24-4z" fill="#fff6e0" stroke="#3b3fa8" stroke-width="3"/><path d="M32 18v36" stroke="#3b3fa8" stroke-width="3"/>`),
  skateboard: svg(`<rect x="6" y="28" width="52" height="12" rx="6" fill="#ff5a7a" stroke="#1d2350" stroke-width="2.5"/><circle cx="18" cy="44" r="6" fill="#ffd23a" stroke="#1d2350" stroke-width="2.5"/><circle cx="46" cy="44" r="6" fill="#ffd23a" stroke="#1d2350" stroke-width="2.5"/>`),
  trophy: svg(`<path d="M16 12h32v14q0 14-16 14T16 26z" fill="#ffd23a" stroke="#c98a10" stroke-width="2.5"/><path d="M16 16H8q0 12 8 12M48 16h8q0 12-8 12" fill="none" stroke="#ffd23a" stroke-width="4"/><rect x="27" y="40" width="10" height="10" fill="#e0a018"/><rect x="18" y="50" width="28" height="8" rx="3" fill="#8a5a34"/>`),
  present: svg(`<rect x="10" y="22" width="44" height="34" rx="5" fill="#4aa8ff"/><rect x="28" y="22" width="8" height="34" fill="#ff5a7a"/><rect x="10" y="34" width="44" height="8" fill="#ff5a7a"/><path d="M32 22q-14-14-16-4t16 4q14-14 16-4t-16 4" fill="#ff5a7a"/>`),
  diamond: svg(`<path d="M18 12h28l12 16-26 28L6 28z" fill="#7ae8ff" stroke="#2f7fe0" stroke-width="2.5"/><path d="M6 28h52M18 12l6 16 8 28 8-28 6-16" fill="none" stroke="#fff9" stroke-width="2"/>`),
  burger: svg(`<path d="M10 28q0-14 22-14t22 14z" fill="#f0b05a"/><rect x="8" y="28" width="48" height="6" rx="3" fill="#5fae5a"/><rect x="10" y="34" width="44" height="8" rx="4" fill="#8a4a24"/><rect x="10" y="42" width="44" height="10" rx="5" fill="#f0b05a"/>`),
  guitar: svg(`<path d="M38 26L52 10l4 4-14 16" fill="#8a5a34"/><circle cx="24" cy="40" r="15" fill="#ff8a2a"/><circle cx="34" cy="30" r="10" fill="#ff8a2a"/><circle cx="24" cy="40" r="5" fill="#3a2418"/>`),
  camera: svg(`<rect x="8" y="20" width="48" height="32" rx="7" fill="#3a3a52"/><rect x="22" y="12" width="18" height="10" rx="3" fill="#3a3a52"/><circle cx="32" cy="36" r="11" fill="#8ad8ff" stroke="#fff" stroke-width="3"/>`),
  telescope: svg(`<path d="M12 22l38-10 4 14-38 10z" fill="#4a86e0" stroke="#1d2350" stroke-width="2.5"/><path d="M30 30l-12 28M30 30l12 28M30 30v28" stroke="#8a5a34" stroke-width="4" stroke-linecap="round"/>`),
  map: svg(`<path d="M6 16l17-6 18 6 17-6v38l-17 6-18-6-17 6z" fill="#ffeec4" stroke="#b88a4a" stroke-width="2.5"/><path d="M16 30q12-10 20 6t12-4" fill="none" stroke="#dc3f38" stroke-width="3" stroke-dasharray="4 3"/><path d="M44 26l6 6M50 26l-6 6" stroke="#dc3f38" stroke-width="3"/>`),
  potion: svg(`<rect x="26" y="8" width="12" height="12" fill="#d8f0ff" stroke="#3a4a7a" stroke-width="2"/><circle cx="32" cy="38" r="18" fill="#a66be0" stroke="#3a4a7a" stroke-width="2.5"/><circle cx="26" cy="34" r="4" fill="#fff6"/><circle cx="38" cy="42" r="3" fill="#ffd23a"/>`),
  lollipop: svg(`<path d="M32 36v24" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="32" cy="22" r="16" fill="#ff6b9d"/><path d="M32 22m-10 0a10 10 0 1 1 20 0a6 6 0 1 1-12 0" fill="none" stroke="#fff" stroke-width="3"/>`),
  watermelon: svg(`<path d="M6 26a26 26 0 0 0 52 0z" fill="#3f9b57"/><path d="M11 26a21 21 0 0 0 42 0z" fill="#ff5a7a"/><g fill="#1d2350"><circle cx="24" cy="34" r="2.2"/><circle cx="32" cy="39" r="2.2"/><circle cx="40" cy="34" r="2.2"/></g>`),
  apple: svg(`<path d="M32 18c-10-8-22-1-22 14 0 12 9 22 16 22 4 0 4-2 6-2s2 2 6 2c7 0 16-10 16-22 0-15-12-22-22-14z" fill="#e2332b"/><path d="M34 14q8-8 14-4-6 8-14 4z" fill="#4fb36a"/>`),
  donut: svg(`<circle cx="32" cy="32" r="22" fill="#e8b06a"/><circle cx="32" cy="32" r="19" fill="#ff8fc4"/><circle cx="32" cy="32" r="8" fill="#fff"/><g stroke="#ffd23a" stroke-width="3" stroke-linecap="round"><path d="M22 20l4 2M40 22l4-2M20 40l4-2M40 42l4 2"/></g>`),
  backpack: svg(`<rect x="14" y="16" width="36" height="40" rx="12" fill="#e4572e"/><rect x="20" y="34" width="24" height="16" rx="5" fill="#ffd23a"/><path d="M24 16q8-10 16 0" fill="none" stroke="#8a3418" stroke-width="4"/>`),
  tent: svg(`<path d="M6 52L32 10l26 42z" fill="#ffb03a"/><path d="M22 52l10-22 10 22z" fill="#3a2a5a"/>`),
  campfire: svg(`<path d="M12 52l40-10M12 42l40 10" stroke="#8a5a34" stroke-width="7" stroke-linecap="round"/><path d="M32 10q16 18 10 32H22q-6-14 10-32z" fill="#ff6b2a"/><path d="M32 22q8 10 5 20H27q-3-10 5-20z" fill="#ffd23a"/>`),
  boat: svg(`<path d="M30 8v30H12z" fill="#fff"/><path d="M34 14l18 24H34z" fill="#ff6b8b"/><path d="M8 40h48l-8 14H16z" fill="#8a5a34"/>`),
  plane: svg(`<path d="M6 34l50-16-14 26-14-6-8 12-4-12z" fill="#4aa8ff" stroke="#1d2350" stroke-width="2"/>`),
  note: svg(`<path d="M24 46V14l26-6v32" fill="none" stroke="#8a4fd0" stroke-width="5"/><circle cx="18" cy="46" r="8" fill="#8a4fd0"/><circle cx="44" cy="40" r="8" fill="#8a4fd0"/>`),
  paw: svg(`<ellipse cx="32" cy="42" rx="13" ry="10" fill="#ff8fc4"/><circle cx="16" cy="28" r="6" fill="#ff8fc4"/><circle cx="26" cy="20" r="6" fill="#ff8fc4"/><circle cx="38" cy="20" r="6" fill="#ff8fc4"/><circle cx="48" cy="28" r="6" fill="#ff8fc4"/>`),
};

export const EXTRA_SCENES = {
  beach: place(`<path fill="#8ee0ff" d="M0 0h320v220H0z"/><circle cx="260" cy="48" r="26" fill="#ffd23a"/><path fill="#2f8fd8" d="M0 116h320v46H0z"/><path d="M0 150q80-16 160 0t160-6v76H0z" fill="#ffe29a"/><path d="M58 170V92" stroke="#8a5a34" stroke-width="5"/><path d="M20 96q38-36 76 0z" fill="#dc3f38"/>`),
  jungle: place(`<path fill="#7ad88a" d="M0 0h320v220H0z"/><path fill="#2a7a42" d="M0 0h50v220H0zM270 0h50v220h-50z"/><path d="M0 40q160 60 320 0" stroke="#1f5e32" stroke-width="10" fill="none"/><g fill="#3fa054"><circle cx="40" cy="30" r="45"/><circle cx="280" cy="34" r="48"/><circle cx="160" cy="18" r="36"/></g><path fill="#48a84a" d="M0 176h320v44H0z"/>`),
  city: place(`<path fill="#ffba8a" d="M0 0h320v220H0z"/><g fill="#4a4f8a"><rect x="16" y="70" width="48" height="120"/><rect x="74" y="40" width="56" height="150"/><rect x="142" y="84" width="46" height="106"/><rect x="198" y="54" width="60" height="136"/><rect x="266" y="96" width="44" height="94"/></g><g fill="#ffe27a"><rect x="86" y="56" width="12" height="14"/><rect x="108" y="56" width="12" height="14"/><rect x="86" y="84" width="12" height="14"/><rect x="212" y="74" width="12" height="14"/><rect x="234" y="74" width="12" height="14"/></g><path fill="#5a607a" d="M0 184h320v36H0z"/>`),
  volcano: place(`<path fill="#ff9660" d="M0 0h320v220H0z"/><path d="M40 200L136 60h48l96 140z" fill="#5a3a4a"/><path d="M136 60q24 14 48 0l10 38-18-16-16 20-16-20-18 16z" fill="#ff4a2a"/><circle cx="160" cy="34" r="22" fill="#ffe27a" opacity=".7"/><path fill="#3a2a38" d="M0 188h320v32H0z"/>`),
  candy: place(`<path fill="#ffcce6" d="M0 0h320v220H0z"/><path d="M0 160q80-40 160-8t160-12v80H0z" fill="#ff9ad0"/><path d="M0 184q100-22 200 4t120-8v40H0z" fill="#a8f0d8"/><g><path d="M64 170v-52" stroke="#fff" stroke-width="6"/><circle cx="64" cy="108" r="22" fill="#ff5a7a"/><path d="M254 166v-48" stroke="#fff" stroke-width="6"/><circle cx="254" cy="108" r="20" fill="#7ad8ff"/></g>`),
  farm: place(`<path fill="#a8e2ff" d="M0 0h320v220H0z"/><path d="M0 156q160-36 320 0v64H0z" fill="#7cc85a"/><rect x="180" y="96" width="96" height="74" fill="#dc3f38"/><path d="M170 98l58-42 58 42z" fill="#a82822"/><rect x="214" y="130" width="28" height="40" fill="#fff"/><path d="M20 168h140" stroke="#fff" stroke-width="6"/>`),
  forest: place(`<path fill="#bfe6c8" d="M0 0h320v220H0z"/><g fill="#2e7a48"><path d="M40 180L72 52l32 128z"/><path d="M120 180l36-140 36 140z"/><path d="M214 180l34-124 34 124z"/></g><path fill="#4a9a52" d="M0 176h320v44H0z"/>`),
  school: place(`<path fill="#fff3d8" d="M0 0h320v220H0z"/><rect x="40" y="28" width="240" height="114" rx="6" fill="#2a6848" stroke="#c98a4a" stroke-width="8"/><path d="M68 72h90M68 96h130" stroke="#ffffffaa" stroke-width="4" stroke-linecap="round"/><path fill="#d8a86a" d="M0 172h320v48H0z"/>`),
  fairground: place(`<path fill="#5a7ae0" d="M0 0h320v220H0z"/><circle cx="220" cy="104" r="62" fill="none" stroke="#ffd23a" stroke-width="5"/><path d="M220 104l-32 82M220 104l32 82" stroke="#ffd23a" stroke-width="5"/><path d="M20 184L76 96l56 88z" fill="#dc3f38"/><path d="M52 184l24-88 24 88z" fill="#fff"/><path fill="#5fae5a" d="M0 180h320v40H0z"/>`),
  rainbow: place(`<path fill="#a8e4ff" d="M0 0h320v220H0z"/><path d="M20 200a140 140 0 0 1 280 0" fill="none" stroke="#ff5a5a" stroke-width="14"/><path d="M34 200a126 126 0 0 1 252 0" fill="none" stroke="#ffad3a" stroke-width="14"/><path d="M48 200a112 112 0 0 1 224 0" fill="none" stroke="#ffe04a" stroke-width="14"/><path d="M62 200a98 98 0 0 1 196 0" fill="none" stroke="#5fd070" stroke-width="14"/><path d="M76 200a84 84 0 0 1 168 0" fill="none" stroke="#4aa8ff" stroke-width="14"/><g fill="#fff"><circle cx="48" cy="194" r="32"/><circle cx="272" cy="194" r="32"/></g>`),
};

export const SFX_STAMPS = [
  { text: 'POW!', col: '#ff3a5a', sfx: 'hit' },
  { text: 'BOING!', col: '#ff9a2e', sfx: 'boing' },
  { text: 'WHOOSH!', col: '#2f9ae0', sfx: 'whoosh' },
  { text: 'ZAP!', col: '#ffd23a', sfx: 'laser-soft' },
  { text: 'SPLASH!', col: '#35c2c9', sfx: 'splash' },
  { text: 'YUM!', col: '#ff6ba8', sfx: 'eat' },
  { text: 'HONK!', col: '#ff8a2a', sfx: 'bell-bike' },
  { text: 'TA-DA!', col: '#9a5af0', sfx: 'win' },
  { text: 'KABOOM!', col: '#e4422e', sfx: 'explode-soft' },
  { text: 'SPLAT!', col: '#5fae5a', sfx: 'squish' },
  { text: 'ZOOM!', col: '#3a7ae0', sfx: 'rocket' },
  { text: 'BONK!', col: '#d97a2e', sfx: 'bump' },
];

export const ALL_CAST = { ...CAST, ...EXTRA_CAST };
export const ALL_PROPS = { ...PROPS, ...EXTRA_PROPS };
export const ALL_SCENES = { ...SCENES, ...EXTRA_SCENES };

const cache = {};
export function art(kind, id) {
  if (kind === 'who' && CAST[id]) return baseArt('who', id);
  if (kind === 'prop' && PROPS[id]) return baseArt('prop', id);
  if (kind === 'scene' && SCENES[id]) return baseArt('scene', id);
  const map = { who: ALL_CAST, prop: ALL_PROPS, scene: ALL_SCENES }[kind];
  const raw = map?.[id] ?? (kind === 'scene' ? SCENES.plain : PROPS.star);
  const k = kind + ':' + id;
  if (!cache[k]) {
    cache[k] = asURL(raw, kind === 'scene' ? 640 : 256).replace(
      kind === 'scene' ? 'height%3D%22640%22' : '\0',
      kind === 'scene' ? 'height%3D%22440%22' : '\0'
    );
  }
  return cache[k];
}
