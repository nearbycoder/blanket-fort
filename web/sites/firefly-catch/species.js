// 12 rare colour-coded firefly species with Morse-code flash rhythms & lantern thumbnail art.

// Pattern format: array of [onDurationSec, offDurationSec]
// Dot = 0.16s, Dash = 0.44s, inter-symbol = 0.16s, pause = 0.85s
export const SPECIES = [
  {
    id: 'golden-spark', name: 'Golden Spark', colour: '#ffd84a', core: '#fff9c4',
    morseText: '· · ·', letter: 'S', rarity: 'Common', minJar: 0, speed: 44, style: 'drift',
    pattern: [[0.16, 0.16], [0.16, 0.16], [0.16, 0.9]],
    note: 0, desc: 'Warm honey-gold sparks that blink three cheerful dots above the clover.',
  },
  {
    id: 'mint-flicker', name: 'Mint Flicker', colour: '#66f7c2', core: '#e3fff4',
    morseText: '· —', letter: 'A', rarity: 'Common', minJar: 0, speed: 58, style: 'hop',
    pattern: [[0.16, 0.16], [0.44, 0.88]],
    note: 1, desc: 'Crisp peppermint glow with a quick dot-dash wink.',
  },
  {
    id: 'peach-drift', name: 'Peach Drift', colour: '#ffab85', core: '#fff0e6',
    morseText: '— ·', letter: 'N', rarity: 'Common', minJar: 0, speed: 38, style: 'wave',
    pattern: [[0.44, 0.16], [0.16, 0.92]],
    note: 2, desc: 'Lazy summer-peach firefly that floats on warm evening breezes.',
  },
  {
    id: 'sky-wink', name: 'Sky Wink', colour: '#6be3ff', core: '#e6fbff',
    morseText: '· · —', letter: 'U', rarity: 'Common', minJar: 0, speed: 54, style: 'swoop',
    pattern: [[0.16, 0.16], [0.16, 0.16], [0.44, 0.85]],
    note: 3, desc: 'Robin-egg cyan dancer that swoops near the wooden fence.',
  },
  {
    id: 'twin-blink', name: 'Twin-Blink', colour: '#f2ff66', core: '#fdffe0',
    morseText: '· ·  · ·', letter: 'II', rarity: 'Uncommon', minJar: 1, speed: 62, style: 'hop',
    pattern: [[0.14, 0.12], [0.14, 0.36], [0.14, 0.12], [0.14, 0.9]],
    note: 4, desc: 'Blinks in rapid lemon-yellow pairs like tiny twin stars.',
  },
  {
    id: 'lavender-hush', name: 'Lavender Hush', colour: '#c49eff', core: '#f3ebff',
    morseText: '— —', letter: 'M', rarity: 'Uncommon', minJar: 2, speed: 40, style: 'high',
    pattern: [[0.44, 0.2], [0.44, 0.95]],
    note: 5, desc: 'Dreamy violet lantern that glides high under the crescent moon.',
  },
  {
    id: 'berry-pop', name: 'Berry Pop', colour: '#ff7ab8', core: '#ffe8f3',
    morseText: '· — ·', letter: 'R', rarity: 'Uncommon', minJar: 2, speed: 66, style: 'loop',
    pattern: [[0.16, 0.16], [0.44, 0.16], [0.16, 0.88]],
    note: 2, desc: 'Playful raspberry firefly that traces little loops over wildflowers.',
  },
  {
    id: 'clover-pulse', name: 'Clover Pulse', colour: '#5ce668', core: '#e6ffe8',
    morseText: '· · · —', letter: 'V', rarity: 'Uncommon', minJar: 3, speed: 48, style: 'low',
    pattern: [[0.14, 0.14], [0.14, 0.14], [0.14, 0.14], [0.44, 0.9]],
    note: 1, desc: 'Emerald meadow-keeper that hides low among the swaying grass.',
  },
  {
    id: 'comet-tail', name: 'Comet Tail', colour: '#ffbe38', core: '#fffbe0',
    morseText: '— · ·', letter: 'D', rarity: 'Rare', minJar: 4, speed: 92, style: 'comet',
    pattern: [[0.44, 0.15], [0.15, 0.15], [0.15, 0.8]],
    note: 4, desc: 'Zippy shooting-star firefly that trails golden stardust across the field!',
  },
  {
    id: 'moon-moth', name: 'Moon-Moth', colour: '#b8d4ff', core: '#ffffff',
    morseText: '— · —', letter: 'K', rarity: 'Rare', minJar: 5, speed: 52, style: 'moth',
    pattern: [[0.42, 0.16], [0.16, 0.16], [0.42, 0.95]],
    note: 5, desc: 'Silvery twilight moth with wide luminous wings that shimmer in moonlight.',
  },
  {
    id: 'starburst-glow', name: 'Starburst Glow', colour: '#ff96a8', core: '#fff5e0',
    morseText: '· — — ·', letter: 'P', rarity: 'Rare', minJar: 6, speed: 64, style: 'starburst',
    pattern: [[0.15, 0.15], [0.42, 0.15], [0.42, 0.15], [0.15, 0.95]],
    note: 3, desc: 'Rose-gold wonder that bursts into tiny sparkling cross-stars on every flash.',
  },
  {
    id: 'rainbow-lantern', name: 'Rainbow Lantern', colour: '#7af0ff', core: '#ffffff',
    morseText: '— — —', letter: 'O', rarity: 'Mythic', minJar: 7, speed: 74, style: 'rainbow',
    pattern: [[0.4, 0.18], [0.4, 0.18], [0.4, 0.9]],
    note: 5, desc: 'Legendary prismatic firefly drawn only when your lantern brightens the meadow!',
  },
];

export const RIBBONS = [
  { id: 'gold', name: 'Honey Gold', colour: '#f3ae22' },
  { id: 'berry', name: 'Berry Rose', colour: '#e04868' },
  { id: 'mint', name: 'Meadow Mint', colour: '#32c48d' },
  { id: 'sky', name: 'Twilight Sky', colour: '#52b8f5' },
  { id: 'plum', name: 'Starry Plum', colour: '#9a6cf0' },
];

export function speciesById(id) {
  return SPECIES.find((s) => s.id === id) ?? SPECIES[0];
}

// Compute brightness 0..1 at time t for a species' Morse-code flash rhythm
export function morseGlow(sp, t) {
  let total = 0;
  for (const [on, off] of sp.pattern) total += on + off;
  let u = ((t % total) + total) % total;
  for (const [on, off] of sp.pattern) {
    if (u < on) {
      // Smooth lantern pulse envelope
      const p = u / on;
      return 0.25 + 0.75 * Math.sin(p * Math.PI);
    }
    u -= on;
    if (u < off) return 0.14;
    u -= off;
  }
  return 0.14;
}

export function speciesColour(sp, t) {
  if (sp.style === 'rainbow') {
    const hue = Math.round((t * 110) % 360);
    return `hsl(${hue}, 95%, 72%)`;
  }
  return sp.colour;
}

export function makeJarThumb(jarSpeciesIds, ribbonIdx) {
  const cv = document.createElement('canvas');
  cv.width = 300;
  cv.height = 220;
  const ctx = cv.getContext('2d');

  // Twilight backdrop
  const g = ctx.createLinearGradient(0, 0, 0, 220);
  g.addColorStop(0, '#131b42');
  g.addColorStop(1, '#263a6e');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 300, 220);

  // Warm lantern glow halo
  const halo = ctx.createRadialGradient(150, 118, 12, 150, 118, 115);
  halo.addColorStop(0, '#ffe68055');
  halo.addColorStop(1, '#ffe68000');
  ctx.fillStyle = halo;
  ctx.beginPath(); ctx.arc(150, 118, 115, 0, Math.PI * 2); ctx.fill();

  // Glass jar outline
  ctx.fillStyle = '#9fdcff28';
  ctx.strokeStyle = '#d9f2ffbb';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.roundRect(102, 54, 96, 122, 24);
  ctx.fill();
  ctx.stroke();

  // Jar lid & ribbon
  ctx.fillStyle = '#c98b44';
  ctx.beginPath(); ctx.roundRect(112, 38, 76, 18, 6); ctx.fill();
  const rib = RIBBONS[ribbonIdx] ?? RIBBONS[0];
  ctx.fillStyle = rib.colour;
  ctx.fillRect(108, 54, 84, 8);
  ctx.beginPath();
  ctx.moveTo(150, 58); ctx.lineTo(136, 68); ctx.lineTo(144, 58);
  ctx.moveTo(150, 58); ctx.lineTo(164, 68); ctx.lineTo(156, 58);
  ctx.fill();

  // Glowing fireflies inside jar
  const list = jarSpeciesIds.length ? jarSpeciesIds : ['golden-spark', 'mint-flicker', 'sky-wink'];
  list.slice(0, 16).forEach((id, i) => {
    const sp = speciesById(id);
    const col = sp.style === 'rainbow' ? '#ff9ee8' : sp.colour;
    const fx = 122 + ((i * 29 + 17) % 56);
    const fy = 78 + ((i * 37 + 13) % 78);
    const lg = ctx.createRadialGradient(fx, fy, 1, fx, fy, 14);
    lg.addColorStop(0, '#fff');
    lg.addColorStop(0.4, col);
    lg.addColorStop(1, '#ffffff00');
    ctx.fillStyle = lg;
    ctx.beginPath(); ctx.arc(fx, fy, 14, 0, Math.PI * 2); ctx.fill();
  });

  ctx.fillStyle = '#ffe999';
  ctx.font = '400 18px "Bagel Fat One", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`Firefly Lantern (${jarSpeciesIds.length})`, 150, 202);
  return cv.toDataURL('image/png');
}
