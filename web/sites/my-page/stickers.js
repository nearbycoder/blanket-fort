// 18 cosy retro-kid themes, 68+ extra stickers & badges, and widget options for My Home Page.
import { CAST, PROPS, art as baseArt } from '/shared/cast.js';
import { bunny } from '/shared/art.js';
import { asURL } from '/shared/scenery.js';

const svg = (s) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
const badge = (bg, border, text, sub = '', ink = '#fff') => svg(
  `<rect x="4" y="10" width="56" height="44" rx="14" fill="${bg}" stroke="${border}" stroke-width="4"/>` +
  `<text x="32" y="${sub ? 30 : 37}" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="${text.length > 7 ? 10 : 12}" fill="${ink}">${text}</text>` +
  (sub ? `<text x="32" y="44" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="8.5" fill="${ink}" opacity=".92">${sub}</text>` : '')
);

// [from, to, shapes, cardBg, ink, bigTitle, headFont, radius, border]
export const THEMES = {
  Candy: ['#ff8fc4', '#8f6bff', ['heart', 'star', 'dot'], '#fff', '#5a1f4a', '#fff', 'var(--puffy)', '26px', '0'],
  Space: ['#0d0a35', '#5a2a9a', ['star', 'ring', 'dot'], '#1d1a55', '#fff', '#ffe27a', 'var(--puffy)', '18px', '2px solid #8f7bff'],
  Pixel: ['#0a2a1a', '#1a6a3a', ['square'], '#062010', '#9dffb0', '#9dffb0', '"Pixelify Sans"', '0', '4px solid #4fd06a'],
  Jungle: ['#1f6b3a', '#a8d84a', ['cloud', 'dot', 'button'], '#fffbe6', '#23401f', '#fffbe6', 'var(--puffy)', '20px', '0'],
  Ocean: ['#5fd3ff', '#0b4f8c', ['ring', 'dot'], '#eafaff', '#0b2f55', '#fff', 'var(--puffy)', '30px', '0'],
  Storybook: ['#f6e6c4', '#d9a86a', ['note', 'star'], '#fffaf0', '#4a2f1a', '#7a2f1a', '"Young Serif"', '6px', '2px solid #c9a26a'],
  Party: ['#ffb03a', '#ff4f8a', ['star', 'heart', '!', 'note'], '#fff', '#1d2350', '#fff', 'var(--puffy)', '24px', '4px dashed #ffd23a'],
  Rainbow: ['#ff6b8b', '#4aa8ff', ['star', 'heart', 'cloud'], '#fffffffa', '#2a1d5a', '#fff', 'var(--puffy)', '28px', '4px solid #ffd23a'],
  Cloudy: ['#8fd4ff', '#e8f6ff', ['cloud', 'dot'], '#ffffff', '#1e4268', '#1e4268', 'var(--puffy)', '32px', '3px solid #bce4ff'],
  Sunset: ['#ff7a59', '#6a3fa0', ['star', 'cloud', 'dot'], '#fff5ea', '#4a2040', '#ffe8a0', 'var(--puffy)', '22px', '3px solid #ffb87a'],
  Midnight: ['#11153a', '#2e387a', ['star', 'dot'], '#1b2256', '#eef2ff', '#ffd66b', '"Young Serif"', '16px', '2px solid #6b7dff'],
  Berry: ['#a8286a', '#ff7ab8', ['heart', 'dot', 'button'], '#fff5fa', '#5a143a', '#fff', 'var(--puffy)', '26px', '3px solid #ffb3d6'],
  Minty: ['#35c2a8', '#a8f0c8', ['dot', 'ring', 'star'], '#f4fff9', '#144a3a', '#144a3a', 'var(--puffy)', '24px', '3px solid #5fd6a8'],
  Dino: ['#4a8a3a', '#c9a84a', ['square', 'dot', 'star'], '#fffbe8', '#2a3a18', '#ffe88a', 'var(--puffy)', '14px', '4px solid #6abf5a'],
  'Cosy Quilt': ['#d96a5a', '#8a4a6a', ['button', 'heart', 'square'], '#fff8ee', '#4a2626', '#fff3c4', '"Young Serif"', '18px', '4px dashed #ffd68a'],
  Checkerboard: ['#232856', '#e2332b', ['square', 'star'], '#fffdf6', '#1d2350', '#ffd23a', '"Pixelify Sans"', '6px', '4px solid #1d2350'],
  Starlight: ['#2c1a68', '#c85aa0', ['star', 'note', 'ring'], '#221552', '#fff6ff', '#ffe27a', 'var(--puffy)', '22px', '2px solid #ff9ad0'],
  Lemonade: ['#ffe24a', '#ff9a6b', ['dot', 'heart', 'cloud'], '#fffdf2', '#5a3210', '#5a3210', 'var(--puffy)', '26px', '4px solid #ff7a59'],
};

export const BADGES = {
  'b-creator': badge('#7a35c9', '#ffd23a', 'SUPER', 'CREATOR'),
  'b-bookworm': badge('#2f7fe0', '#bfeaff', 'BOOK', 'WORM'),
  'b-friend': badge('#ff5a7a', '#ffe6f0', 'BEST', 'FRIEND'),
  'b-space': badge('#1d2350', '#ffd23a', 'SPACE', 'EXPLORER'),
  'b-dino': badge('#3f9b57', '#c8f0a0', 'DINO', 'FAN'),
  'b-music': badge('#e0609a', '#ffd66b', 'MUSIC', 'MAKER'),
  'b-kind': badge('#ff8a2a', '#fff3c4', 'KINDNESS', 'CLUB'),
  'b-fort': badge('#5a45c4', '#a8f0ff', 'FORT', 'BUILDER'),
  'b-wip': badge('#ffd23a', '#1d2350', 'UNDER', 'CONST.', '#1d2350'),
  'b-star': badge('#f2a71b', '#fff3c4', 'GOLD', 'STAR!', '#1d2350'),
  'b-artist': badge('#35c2c9', '#fff', 'ARTIST', 'CLUB'),
  'b-gamer': badge('#23253a', '#7dff9a', 'GAME', 'PRO', '#7dff9a'),
  'b-chef': badge('#dc3f38', '#ffe9b8', 'SNACK', 'CHEF'),
  'b-reader': badge('#6a5acd', '#ffd6ea', 'STORY', 'LOVER'),
  'b-nature': badge('#4fae5a', '#ffe88a', 'NATURE', 'SCOUT'),
  'b-coder': badge('#10173f', '#9dffb0', '<HTML>', 'CODER', '#9dffb0'),
  'b-hello': badge('#ff6b9d', '#fff', 'SAY HI!', 'WELCOME'),
  'b-cool': badge('#2f9ae0', '#ffd23a', 'SO', 'COOL!'),
};

export const EXTRA_STICKERS = {
  rainbow: svg(`<path d="M8 46a24 24 0 0 1 48 0" fill="none" stroke="#e2332b" stroke-width="5"/><path d="M13 46a19 19 0 0 1 38 0" fill="none" stroke="#ffd23a" stroke-width="5"/><path d="M18 46a14 14 0 0 1 28 0" fill="none" stroke="#4fb36a" stroke-width="5"/><path d="M23 46a9 9 0 0 1 18 0" fill="none" stroke="#2f7fe0" stroke-width="5"/>`),
  cupcake: svg(`<path d="M16 34h32l-5 22H21z" fill="#e8b06a"/><path d="M14 34q0-16 18-16t18 16z" fill="#ff8fc4"/><circle cx="32" cy="14" r="6" fill="#e2332b"/>`),
  pizza: svg(`<path d="M10 14q22-10 44 0L32 56z" fill="#ffd25a" stroke="#c98a34" stroke-width="2.5"/><circle cx="26" cy="28" r="4" fill="#e2332b"/><circle cx="38" cy="30" r="4" fill="#e2332b"/><circle cx="32" cy="42" r="4" fill="#e2332b"/>`),
  donut: svg(`<circle cx="32" cy="32" r="22" fill="#e8b06a"/><circle cx="32" cy="32" r="19" fill="#ff8fc4"/><circle cx="32" cy="32" r="8" fill="#fff"/>`),
  icecream: svg(`<path d="M20 32h24L32 60z" fill="#e0a45a"/><circle cx="24" cy="24" r="10" fill="#ff9ad0"/><circle cx="40" cy="24" r="10" fill="#fff3c4"/><circle cx="32" cy="16" r="10" fill="#8ee8c8"/>`),
  watermelon: svg(`<path d="M6 26a26 26 0 0 0 52 0z" fill="#3f9b57"/><path d="M11 26a21 21 0 0 0 42 0z" fill="#ff5a7a"/>`),
  strawberry: svg(`<path d="M32 18c14-7 22 3 16 16-4 10-10 17-16 21-6-4-12-11-16-21-6-13 2-23 16-16z" fill="#e8344e"/><path d="M22 16l10-6 10 6z" fill="#5fae5a"/>`),
  taco: svg(`<path d="M8 44a24 22 0 0 1 48 0z" fill="#ffd25a" stroke="#d99a24" stroke-width="2.5"/><path d="M12 36q10-8 20 0t20 0" stroke="#5fae5a" stroke-width="5" fill="none"/>`),
  butterfly: svg(`<ellipse cx="20" cy="26" rx="14" ry="11" fill="#ff8fc4" transform="rotate(-20 20 26)"/><ellipse cx="44" cy="26" rx="14" ry="11" fill="#ff8fc4" transform="rotate(20 44 26)"/><ellipse cx="22" cy="42" rx="10" ry="9" fill="#ffd23a"/><ellipse cx="42" cy="42" rx="10" ry="9" fill="#ffd23a"/><rect x="29" y="18" width="6" height="32" rx="3" fill="#2a2440"/>`),
  bee: svg(`<ellipse cx="24" cy="20" rx="9" ry="12" fill="#dff6ff"/><ellipse cx="40" cy="20" rx="9" ry="12" fill="#dff6ff"/><ellipse cx="32" cy="38" rx="18" ry="14" fill="#ffd23a"/><path d="M22 26v24M32 24v28M42 26v24" stroke="#23253a" stroke-width="4"/>`),
  ladybug: svg(`<circle cx="32" cy="20" r="9" fill="#23253a"/><ellipse cx="32" cy="39" rx="18" ry="17" fill="#e2332b"/><circle cx="23" cy="34" r="3.5" fill="#23253a"/><circle cx="41" cy="34" r="3.5" fill="#23253a"/><circle cx="32" cy="46" r="3.5" fill="#23253a"/>`),
  snail: svg(`<path d="M10 52h44q6 0 6-6t-10-6H22q-12 0-12 12z" fill="#ffd68a"/><circle cx="28" cy="34" r="15" fill="#d97a4a"/>`),
  penguin: svg(`<ellipse cx="32" cy="36" rx="19" ry="23" fill="#2b3356"/><ellipse cx="32" cy="40" rx="12" ry="16" fill="#fff"/><path d="M27 30h10l-5 7z" fill="#ff9a2e"/>`),
  koala: svg(`<circle cx="14" cy="24" r="10" fill="#9aa4b8"/><circle cx="50" cy="24" r="10" fill="#9aa4b8"/><circle cx="32" cy="34" r="18" fill="#b4becf"/><ellipse cx="32" cy="37" rx="5" ry="7" fill="#3a3a52"/>`),
  panda: svg(`<circle cx="16" cy="18" r="8" fill="#23253a"/><circle cx="48" cy="18" r="8" fill="#23253a"/><circle cx="32" cy="34" r="19" fill="#fff" stroke="#d0d6e8" stroke-width="2"/><circle cx="24" cy="32" r="5" fill="#23253a"/><circle cx="40" cy="32" r="5" fill="#23253a"/>`),
  unicorn: svg(`<path d="M32 2l5 16H27z" fill="#ffd23a"/><circle cx="32" cy="36" r="17" fill="#fff" stroke="#d8ccf4" stroke-width="2"/><path d="M16 26q12-12 24-4" stroke="#ff6b9d" stroke-width="5" fill="none"/>`),
  dino: svg(`<path d="M12 54V30q0-20 20-20t20 18q0 12-8 16v14H12z" fill="#5fae5a"/><circle cx="26" cy="26" r="3" fill="#1d2350"/><circle cx="40" cy="26" r="3" fill="#1d2350"/>`),
  flamingo: svg(`<path d="M32 58V38q0-14 8-22" stroke="#ff6b9d" stroke-width="7" fill="none"/><ellipse cx="26" cy="44" rx="14" ry="10" fill="#ff8fb8"/><circle cx="42" cy="18" r="9" fill="#ff6b9d"/>`),
  crab: svg(`<ellipse cx="32" cy="38" rx="18" ry="13" fill="#e84a3c"/><path d="M16 32L8 18q6-6 10 2zM48 32l8-14q-6-6-10 2z" fill="#e84a3c"/>`),
  turtle: svg(`<path d="M8 42q0-22 22-22t22 22z" fill="#4fb36a"/><circle cx="54" cy="34" r="7" fill="#8fd66a"/><circle cx="56" cy="32" r="2" fill="#1d2350"/>`),
  puppy: svg(`<ellipse cx="14" cy="34" rx="8" ry="15" fill="#8a5a34"/><ellipse cx="50" cy="34" rx="8" ry="15" fill="#8a5a34"/><circle cx="32" cy="34" r="18" fill="#d9a066"/><circle cx="25" cy="30" r="3" fill="#1d2350"/><circle cx="39" cy="30" r="3" fill="#1d2350"/>`),
  hedgehog: svg(`<path d="M8 46q4-28 26-26t22 26z" fill="#7a5236"/><ellipse cx="42" cy="42" rx="14" ry="11" fill="#f0cfa8"/><circle cx="54" cy="42" r="3.5" fill="#1d2350"/>`),
  sun: svg(`<circle cx="32" cy="32" r="16" fill="#ffd23a"/><g stroke="#ff9a2e" stroke-width="4" stroke-linecap="round"><path d="M32 6v6M32 52v6M6 32h6M52 32h6M14 14l4 4M46 46l4 4M50 14l-4 4M18 46l-4 4"/></g>`),
  crescent: svg(`<path d="M40 12a20 20 0 1 0 12 34A16 16 0 1 1 40 12z" fill="#ffe27a" stroke="#d9a020" stroke-width="2"/>`),
  planet: svg(`<circle cx="32" cy="32" r="15" fill="#ff9a6b"/><ellipse cx="32" cy="32" rx="27" ry="8" fill="none" stroke="#ffe27a" stroke-width="4" transform="rotate(-20 32 32)"/>`),
  ufo: svg(`<path d="M20 30a12 12 0 0 1 24 0z" fill="#8ee8ff"/><ellipse cx="32" cy="34" rx="24" ry="9" fill="#9aa4c0"/><circle cx="20" cy="35" r="3" fill="#ffd23a"/><circle cx="32" cy="37" r="3" fill="#ff5a7a"/><circle cx="44" cy="35" r="3" fill="#7dff9a"/>`),
  comet: svg(`<path d="M10 52l26-26" stroke="#7ae8ff" stroke-width="10" stroke-linecap="round" opacity=".6"/><circle cx="42" cy="22" r="12" fill="#ffd23a"/>`),
  trophy: svg(`<path d="M16 12h32v14q0 14-16 14T16 26z" fill="#ffd23a"/><rect x="27" y="40" width="10" height="10" fill="#e0a018"/><rect x="18" y="50" width="28" height="8" rx="3" fill="#8a5a34"/>`),
  crown: svg(`<path d="M8 48L12 18l12 12 8-16 8 16 12-12 4 30z" fill="#ffd23a" stroke="#d99a10" stroke-width="2.5"/>`),
  wand: svg(`<path d="M10 54l26-26" stroke="#8a5a34" stroke-width="6" stroke-linecap="round"/><path d="M42 8l4 10 10 2-8 7 2 10-8-5-9 5 2-10-8-7 10-2z" fill="#ffd23a"/>`),
  guitar: svg(`<path d="M38 26L52 10l4 4-14 16" fill="#8a5a34"/><circle cx="24" cy="40" r="15" fill="#ff8a2a"/><circle cx="34" cy="30" r="10" fill="#ff8a2a"/>`),
  headphones: svg(`<path d="M14 36a18 18 0 0 1 36 0" fill="none" stroke="#3b3fa8" stroke-width="6"/><rect x="8" y="34" width="10" height="18" rx="5" fill="#ff5a7a"/><rect x="46" y="34" width="10" height="18" rx="5" fill="#ff5a7a"/>`),
  paintbrush: svg(`<path d="M12 52l28-28 6 6-28 28z" fill="#e8b06a"/><path d="M40 18q10-10 16-4t-4 16q-8 2-12-12z" fill="#8a4fd0"/>`),
  skateboard: svg(`<rect x="6" y="28" width="52" height="12" rx="6" fill="#ff5a7a"/><circle cx="18" cy="44" r="6" fill="#ffd23a"/><circle cx="46" cy="44" r="6" fill="#ffd23a"/>`),
  kite: svg(`<path d="M32 6l18 20-18 24-18-24z" fill="#4aa8ff" stroke="#1d2350" stroke-width="2.5"/><path d="M32 50q8 6 2 12" stroke="#ff5a7a" stroke-width="3" fill="none"/>`),
  umbrella: svg(`<path d="M8 34a24 22 0 0 1 48 0z" fill="#4aa8ff"/><path d="M32 34v20q0 5-5 5t-5-4" fill="none" stroke="#8a5a34" stroke-width="4"/>`),
  camera: svg(`<rect x="8" y="20" width="48" height="32" rx="7" fill="#3a3a52"/><circle cx="32" cy="36" r="11" fill="#8ad8ff" stroke="#fff" stroke-width="3"/>`),
  balloon: svg(`<ellipse cx="32" cy="26" rx="18" ry="21" fill="#ff5a7a"/><path d="M32 47q-6 6 2 13" stroke="#5a4a7a" stroke-width="2.5" fill="none"/>`),
  gift: svg(`<rect x="10" y="22" width="44" height="34" rx="5" fill="#4aa8ff"/><rect x="28" y="22" width="8" height="34" fill="#ff5a7a"/><rect x="10" y="34" width="44" height="8" fill="#ff5a7a"/>`),
  diamond: svg(`<path d="M18 12h28l12 16-26 28L6 28z" fill="#7ae8ff" stroke="#2f7fe0" stroke-width="2.5"/>`),
  mushroom: svg(`<rect x="23" y="34" width="18" height="24" rx="6" fill="#fff3dc"/><path d="M8 36q0-24 24-24t24 24z" fill="#e2332b"/><circle cx="24" cy="24" r="4" fill="#fff"/><circle cx="40" cy="22" r="4.5" fill="#fff"/>`),
  cactus: svg(`<rect x="23" y="14" width="18" height="44" rx="9" fill="#4fb36a"/><circle cx="32" cy="12" r="5" fill="#ff6b9d"/>`),
  clover: svg(`<g fill="#4fb36a"><circle cx="24" cy="24" r="10"/><circle cx="40" cy="24" r="10"/><circle cx="24" cy="38" r="10"/><circle cx="40" cy="38" r="10"/></g><path d="M32 38v20" stroke="#2f8a48" stroke-width="4"/>`),
  campfire: svg(`<path d="M12 52l40-10M12 42l40 10" stroke="#8a5a34" stroke-width="7" stroke-linecap="round"/><path d="M32 10q16 18 10 32H22q-6-14 10-32z" fill="#ff6b2a"/><path d="M32 22q8 10 5 20H27q-3-10 5-20z" fill="#ffd23a"/>`),
  sailboat: svg(`<path d="M30 8v30H12z" fill="#fff"/><path d="M34 14l18 24H34z" fill="#ff6b8b"/><path d="M8 40h48l-8 14H16z" fill="#8a5a34"/>`),
  train: svg(`<rect x="10" y="24" width="44" height="24" rx="6" fill="#e2332b"/><rect x="12" y="14" width="18" height="14" rx="3" fill="#ffd23a"/><circle cx="20" cy="50" r="6" fill="#23253a"/><circle cx="44" cy="50" r="6" fill="#23253a"/>`),
  notes: svg(`<path d="M22 46V14l26-6v32" fill="none" stroke="#8a4fd0" stroke-width="5"/><circle cx="16" cy="46" r="8" fill="#8a4fd0"/><circle cx="42" cy="40" r="8" fill="#8a4fd0"/>`),
  paw: svg(`<ellipse cx="32" cy="42" rx="13" ry="10" fill="#ff8fc4"/><circle cx="16" cy="28" r="6" fill="#ff8fc4"/><circle cx="26" cy="20" r="6" fill="#ff8fc4"/><circle cx="38" cy="20" r="6" fill="#ff8fc4"/><circle cx="48" cy="28" r="6" fill="#ff8fc4"/>`),
  fort: svg(`<path d="M6 52L32 12l26 40z" fill="#7a35c9"/><path d="M20 52l12-22 12 22z" fill="#ffd23a"/>`),
  bunnyhi: bunny({ fluff: '#ffd0ec', ears: 'up', wears: 'star' }),
};

export const MOODS = [
  ['Happy', '#ffd84a', 'Big sunny grin today!'],
  ['Silly', '#ff9ad0', 'Ready for goofy jokes!'],
  ['Cosy', '#ffb88a', 'Blanket-fort snug!'],
  ['Curious', '#7ad8ff', 'Wondering about everything!'],
  ['Creative', '#b88aff', 'Making cool stuff!'],
  ['Bouncy', '#8fd66a', 'Full of springy energy!'],
  ['Calm', '#8ee8c8', 'Peaceful like clouds.'],
  ['Brave', '#ff7a59', 'Ready for an adventure!'],
  ['Sleepy', '#b8c4ff', 'Yawn... maybe a nap later.'],
  ['Hungry', '#ffc86a', 'Thinking about snacks!'],
  ['Magical', '#d89aff', 'Sparkles everywhere!'],
  ['Proud', '#ffe066', 'Did something awesome!'],
];

export const ANIMALS = [
  ['fox', 'who', 'Fox'], ['owl', 'who', 'Owl'], ['bear', 'who', 'Bear'], ['frog', 'who', 'Frog'],
  ['cat', 'who', 'Cat'], ['whale', 'who', 'Whale'], ['bunny', 'who', 'Bunny'], ['dragon', 'who', 'Dragon'],
  ['penguin', 'extra', 'Penguin'], ['koala', 'extra', 'Koala'], ['panda', 'extra', 'Panda'], ['unicorn', 'extra', 'Unicorn'],
  ['dino', 'extra', 'Dinosaur'], ['turtle', 'extra', 'Turtle'], ['puppy', 'extra', 'Puppy'], ['hedgehog', 'extra', 'Hedgehog'],
];

export const MOTTOS = [
  'Stay cosy, stay curious!',
  'Always leave room for pancakes!',
  'Be kind to every dust-bunny!',
  'Adventure is just one blanket away!',
  'Keep drawing outside the lines!',
  'Silly hats make every day better!',
  'Read a book, hug a frog!',
  'Stars shine brightest in the dark!',
  'Build big forts, dream big dreams!',
  'Two snacks are better than one!',
];

const cache = {};
export function stickerArt(kind, id) {
  if (kind === 'who' && CAST[id]) return baseArt('who', id);
  if (kind === 'prop' && PROPS[id]) return baseArt('prop', id);
  const raw = kind === 'badge' ? BADGES[id] : EXTRA_STICKERS[id];
  if (!raw) return baseArt('prop', 'star');
  const k = kind + ':' + id;
  return (cache[k] ??= asURL(raw, 256));
}

export const ALL_STICKER_LIST = [
  ...Object.keys(CAST).map((k) => ['who', k]),
  ...Object.keys(PROPS).map((k) => ['prop', k]),
  ...Object.keys(BADGES).map((k) => ['badge', k]),
  ...Object.keys(EXTRA_STICKERS).map((k) => ['extra', k]),
];
