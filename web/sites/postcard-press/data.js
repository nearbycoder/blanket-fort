// Postcard Printer data: 24 destinations, 36 stickers, 6 borders, 18 postage stamps.

export const BORDERS = [
  { id: 'cream', name: 'Classic Cream' },
  { id: 'airmail', name: 'Airmail Stripes' },
  { id: 'scallop', name: 'Vintage Scallop' },
  { id: 'gold', name: 'Golden Frame' },
  { id: 'stamp', name: 'Perforated Edge' },
  { id: 'polaroid', name: 'Caption Strip' },
];

export const GREETINGS = [
  'GREETINGS FROM',
  'WISH YOU WERE HERE',
  'HELLO FROM',
  'ADVENTURE IN',
  'POSTCARD FROM',
];

export const STARTER_NOTES = [
  'Wish you were here! The view is amazing!',
  'Built the cosiest blanket fort and thought of you!',
  'Sending sunshine, starlight, and warm biscuits!',
  'Look at the cool stamp I picked for you!',
  'Met a very friendly dust bunny along the way!',
  'See you back at the fort soon!',
];

// 24 Real & Blanket Fort Destinations
export const DESTINATIONS = [
  { id: 'moon-base', name: 'Moon Base', sky: ['#0d1236', '#25326b'], ground: '#b9bfd1', accent: '#ffe169', theme: 'moon' },
  { id: 'coral-reef', name: 'Coral Reef', sky: ['#127ba8', '#42d4db'], ground: '#f0cc8e', accent: '#ff6e7f', theme: 'reef' },
  { id: 'alpine-express', name: 'Alpine Express', sky: ['#3882d6', '#a8deff'], ground: '#eef5ff', accent: '#d9453b', theme: 'alpine' },
  { id: 'lighthouse-cove', name: 'Lighthouse Cove', sky: ['#2e5b9c', '#f5a676'], ground: '#2a6f97', accent: '#e63946', theme: 'lighthouse' },
  { id: 'whispering-woods', name: 'Whispering Woods', sky: ['#3d7a73', '#b8e0b6'], ground: '#2b593c', accent: '#f4c95d', theme: 'woods' },
  { id: 'desert-pyramids', name: 'Desert Pyramids', sky: ['#e86f38', '#ffd275'], ground: '#e3a857', accent: '#c97b32', theme: 'pyramids' },
  { id: 'cloud-city', name: 'Cloud City', sky: ['#639bf0', '#ffc7db'], ground: '#fff4fa', accent: '#ffd659', theme: 'clouds' },
  { id: 'penguin-post', name: 'Penguin Post', sky: ['#4073b8', '#bfe9ff'], ground: '#e6f7ff', accent: '#e64c4c', theme: 'penguin' },
  { id: 'aurora-camp', name: 'Aurora Camp', sky: ['#10183d', '#1c3b63'], ground: '#d5e6f5', accent: '#54f0b4', theme: 'aurora' },
  { id: 'dino-valley', name: 'Dino Valley', sky: ['#f2964b', '#ffe699'], ground: '#639c4b', accent: '#2e7d5e', theme: 'dino' },
  { id: 'blanket-fort', name: 'Blanket Fort HQ', sky: ['#432a6e', '#945ca6'], ground: '#d98c4a', accent: '#ffd659', theme: 'fort' },
  { id: 'sakura-hills', name: 'Sakura Hills', sky: ['#73a8eb', '#ffd9e8'], ground: '#78b867', accent: '#ff8fb8', theme: 'sakura' },
  { id: 'venetian-canals', name: 'Sunny Canals', sky: ['#4a90e2', '#ffd194'], ground: '#2b8fb3', accent: '#e86a52', theme: 'canal' },
  { id: 'volcano-island', name: 'Volcano Island', sky: ['#4c2f6e', '#ff8c52'], ground: '#2b7a78', accent: '#ff5233', theme: 'volcano' },
  { id: 'treehouse-village', name: 'Treehouse Village', sky: ['#52a6d4', '#d4f2b8'], ground: '#4a8542', accent: '#c97b42', theme: 'treehouse' },
  { id: 'tropical-lagoon', name: 'Tropical Lagoon', sky: ['#2fa8e0', '#9ef0f0'], ground: '#f7d994', accent: '#2fb873', theme: 'lagoon' },
  { id: 'starlight-obs', name: 'Star Observatory', sky: ['#131842', '#39468a'], ground: '#2d3b59', accent: '#ffd966', theme: 'observatory' },
  { id: 'windmill-meadow', name: 'Windmill Meadow', sky: ['#4d9be6', '#c9ecff'], ground: '#68b352', accent: '#e0534a', theme: 'windmill' },
  { id: 'storybook-castle', name: 'Storybook Castle', sky: ['#6d68c4', '#ffb8d0'], ground: '#5ca366', accent: '#f7c948', theme: 'castle' },
  { id: 'hot-air-valley', name: 'Hot Air Valley', sky: ['#e8786b', '#ffe3a3'], ground: '#c48358', accent: '#3f9fdc', theme: 'balloons' },
  { id: 'snowglobe-cabin', name: 'Snowglobe Cabin', sky: ['#253b6e', '#7498c9'], ground: '#edf6ff', accent: '#ffb347', theme: 'cabin' },
  { id: 'red-canyon', name: 'Red Canyon Train', sky: ['#d95f38', '#ffd285'], ground: '#ba5536', accent: '#f0b63a', theme: 'canyon' },
  { id: 'mushroom-grove', name: 'Mushroom Grove', sky: ['#325978', '#8ad4b8'], ground: '#387049', accent: '#e6495c', theme: 'mushrooms' },
  { id: 'harbour-bridge', name: 'Harbour Sail', sky: ['#2d78c4', '#ffd09c'], ground: '#1f6e99', accent: '#f5f7fa', theme: 'harbour' },
];
export const DEST_MAP = Object.fromEntries(DESTINATIONS.map((d) => [d.id, d]));

// Draw vintage poster destination illustration inside rect (x, y, w, h)
export function drawDestination(ctx, dest, x, y, w, h) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.translate(x, y);

  // Sky gradient
  const sky = ctx.createLinearGradient(0, 0, 0, h * 0.72);
  sky.addColorStop(0, dest.sky[0]);
  sky.addColorStop(1, dest.sky[1]);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  // Soft retro poster sun or moon
  const darkSky = ['moon', 'aurora', 'fort', 'observatory', 'cabin'].includes(dest.theme);
  if (darkSky) {
    ctx.fillStyle = '#fff9d6';
    for (let i = 0; i < 28; i++) {
      ctx.beginPath();
      ctx.arc(((i * 73 + 19) % 100) / 100 * w, ((i * 41 + 7) % 58) / 100 * h, 1 + (i % 3) * 0.7, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.beginPath(); ctx.arc(w * 0.78, h * 0.22, h * 0.09, 0, Math.PI * 2); ctx.fill();
  } else if (dest.theme !== 'reef') {
    const sg = ctx.createRadialGradient(w * 0.76, h * 0.24, 2, w * 0.76, h * 0.24, h * 0.26);
    sg.addColorStop(0, '#fff7c2');
    sg.addColorStop(0.45, dest.accent + '88');
    sg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = sg;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#fff2a6';
    ctx.beginPath(); ctx.arc(w * 0.76, h * 0.24, h * 0.1, 0, Math.PI * 2); ctx.fill();
  }

  // Theme-specific layered scenery!
  switch (dest.theme) {
    case 'moon': {
      // Earth in sky + cratered lunar hills + cosy glass moon dome + rocket
      ctx.fillStyle = '#3f9fdc';
      ctx.beginPath(); ctx.arc(w * 0.22, h * 0.24, h * 0.12, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#48b878';
      ctx.beginPath(); ctx.arc(w * 0.19, h * 0.22, h * 0.055, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#9aa2ba';
      ctx.beginPath(); ctx.moveTo(0, h); ctx.quadraticCurveTo(w * 0.3, h * 0.56, w, h * 0.72); ctx.lineTo(w, h); ctx.fill();
      ctx.fillStyle = dest.ground;
      ctx.beginPath(); ctx.moveTo(0, h * 0.74); ctx.quadraticCurveTo(w * 0.5, h * 0.62, w, h * 0.78); ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.fill();
      // Craters
      ctx.fillStyle = '#8b93ab';
      for (const [cx, cy, rx] of [[0.2, 0.85, 0.08], [0.72, 0.86, 0.1], [0.5, 0.9, 0.06]]) {
        ctx.beginPath(); ctx.ellipse(w * cx, h * cy, w * rx, h * 0.03, 0, 0, Math.PI * 2); ctx.fill();
      }
      // Glass habitat dome
      ctx.fillStyle = '#7ee8fa99';
      ctx.beginPath(); ctx.arc(w * 0.5, h * 0.72, w * 0.15, Math.PI, 0); ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = '#ffe169';
      ctx.fillRect(w * 0.44, h * 0.64, w * 0.04, h * 0.06);
      ctx.fillRect(w * 0.52, h * 0.64, w * 0.04, h * 0.06);
      break;
    }
    case 'reef': {
      // Sunbeams underwater + coral fans + playful fishes
      ctx.fillStyle = 'rgba(255,255,255,0.14)';
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.moveTo(w * (0.15 + i * 0.22), 0); ctx.lineTo(w * (0.24 + i * 0.22), 0);
        ctx.lineTo(w * (0.1 + i * 0.24), h); ctx.lineTo(w * (0.0 + i * 0.24), h);
        ctx.fill();
      }
      ctx.fillStyle = dest.ground;
      ctx.beginPath(); ctx.moveTo(0, h * 0.78); ctx.quadraticCurveTo(w * 0.5, h * 0.68, w, h * 0.8); ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.fill();
      // Corals
      const corals = [[0.18, '#ff6e7f'], [0.35, '#ff9f43'], [0.74, '#b565f0'], [0.88, '#ff5478']];
      for (const [cx, col] of corals) {
        ctx.fillStyle = col;
        for (let b = -1; b <= 1; b++) {
          ctx.beginPath();
          ctx.ellipse(w * cx + b * 14, h * 0.72 - Math.abs(b) * 8, 12, 34, b * 0.35, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      // Fish school
      for (const [fx, fy, col] of [[0.3, 0.35, '#ffd23f'], [0.62, 0.28, '#ff7b54'], [0.52, 0.48, '#ffd23f']]) {
        ctx.fillStyle = col;
        ctx.beginPath(); ctx.ellipse(w * fx, h * fy, 18, 10, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.moveTo(w * fx - 14, h * fy); ctx.lineTo(w * fx - 27, h * fy - 9); ctx.lineTo(w * fx - 27, h * fy + 9); ctx.fill();
      }
      break;
    }
    case 'alpine': {
      // Snow peaks + arched viaduct + red Alpine Express train
      ctx.fillStyle = '#5a82b5';
      ctx.beginPath(); ctx.moveTo(0, h * 0.72); ctx.lineTo(w * 0.26, h * 0.24); ctx.lineTo(w * 0.54, h * 0.68); ctx.lineTo(w * 0.78, h * 0.20); ctx.lineTo(w, h * 0.65); ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.moveTo(w * 0.18, h * 0.39); ctx.lineTo(w * 0.26, h * 0.24); ctx.lineTo(w * 0.34, h * 0.37); ctx.fill();
      ctx.beginPath(); ctx.moveTo(w * 0.70, h * 0.35); ctx.lineTo(w * 0.78, h * 0.20); ctx.lineTo(w * 0.86, h * 0.36); ctx.fill();
      // Viaduct bridge
      ctx.fillStyle = '#d9cfc1';
      ctx.fillRect(0, h * 0.64, w, h * 0.36);
      ctx.fillStyle = '#3c6e5c';
      for (let i = 0; i < 5; i++) {
        ctx.beginPath(); ctx.arc(w * (0.1 + i * 0.2), h * 0.82, w * 0.065, Math.PI, 0); ctx.lineTo(w * (0.165 + i * 0.2), h); ctx.lineTo(w * (0.035 + i * 0.2), h); ctx.fill();
      }
      // Red train
      ctx.fillStyle = dest.accent;
      ctx.fillRect(w * 0.18, h * 0.55, w * 0.64, h * 0.09);
      ctx.fillStyle = '#ffe58f';
      for (let i = 0; i < 7; i++) ctx.fillRect(w * (0.22 + i * 0.085), h * 0.57, w * 0.05, h * 0.04);
      break;
    }
    case 'lighthouse': {
      ctx.fillStyle = dest.ground;
      ctx.fillRect(0, h * 0.62, w, h * 0.38);
      ctx.fillStyle = '#4a4752';
      ctx.beginPath(); ctx.moveTo(w * 0.34, h); ctx.lineTo(w * 0.45, h * 0.66); ctx.lineTo(w * 0.76, h * 0.66); ctx.lineTo(w * 0.9, h); ctx.fill();
      // Beam
      ctx.fillStyle = 'rgba(255,244,168,0.34)';
      ctx.beginPath(); ctx.moveTo(w * 0.58, h * 0.26); ctx.lineTo(0, h * 0.12); ctx.lineTo(0, h * 0.42); ctx.fill();
      // Tower
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.moveTo(w * 0.53, h * 0.68); ctx.lineTo(w * 0.56, h * 0.28); ctx.lineTo(w * 0.64, h * 0.28); ctx.lineTo(w * 0.67, h * 0.68); ctx.fill();
      ctx.fillStyle = dest.accent;
      ctx.fillRect(w * 0.555, h * 0.36, w * 0.09, h * 0.08);
      ctx.fillRect(w * 0.545, h * 0.52, w * 0.11, h * 0.08);
      ctx.beginPath(); ctx.moveTo(w * 0.54, h * 0.24); ctx.lineTo(w * 0.6, h * 0.17); ctx.lineTo(w * 0.66, h * 0.24); ctx.fill();
      ctx.fillStyle = '#ffe56b';
      ctx.fillRect(w * 0.565, h * 0.24, w * 0.07, h * 0.045);
      break;
    }
    case 'pyramids': {
      ctx.fillStyle = dest.ground;
      ctx.fillRect(0, h * 0.66, w, h * 0.34);
      // 3 golden pyramids
      const pyrs = [[0.28, 0.34, 0.24], [0.56, 0.26, 0.32], [0.80, 0.42, 0.20]];
      for (const [px, ty, half] of pyrs) {
        ctx.fillStyle = '#f2b85c';
        ctx.beginPath(); ctx.moveTo(w * px, h * ty); ctx.lineTo(w * (px - half), h * 0.72); ctx.lineTo(w * (px + half * 0.2), h * 0.72); ctx.fill();
        ctx.fillStyle = '#c47b2b';
        ctx.beginPath(); ctx.moveTo(w * px, h * ty); ctx.lineTo(w * (px + half * 0.2), h * 0.72); ctx.lineTo(w * (px + half), h * 0.72); ctx.fill();
      }
      // Sand dune foreground
      ctx.fillStyle = '#d99341';
      ctx.beginPath(); ctx.moveTo(0, h * 0.76); ctx.quadraticCurveTo(w * 0.38, h * 0.68, w, h * 0.82); ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.fill();
      break;
    }
    case 'aurora': {
      // Glowing emerald/violet aurora ribbons + snowy pines + glowing tent
      for (let i = 0; i < 3; i++) {
        ctx.strokeStyle = i === 1 ? 'rgba(140,120,255,0.45)' : 'rgba(84,240,180,0.45)';
        ctx.lineWidth = h * 0.11;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(0, h * (0.28 + i * 0.08));
        ctx.bezierCurveTo(w * 0.33, h * 0.12, w * 0.66, h * 0.42, w, h * (0.22 + i * 0.06));
        ctx.stroke();
      }
      ctx.fillStyle = dest.ground;
      ctx.beginPath(); ctx.moveTo(0, h * 0.72); ctx.quadraticCurveTo(w * 0.5, h * 0.64, w, h * 0.74); ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.fill();
      // Pine silhouettes
      ctx.fillStyle = '#1f4254';
      for (const px of [0.12, 0.22, 0.82, 0.90]) {
        ctx.beginPath(); ctx.moveTo(w * px, h * 0.45); ctx.lineTo(w * (px - 0.06), h * 0.74); ctx.lineTo(w * (px + 0.06), h * 0.74); ctx.fill();
      }
      // Glowing tent
      ctx.fillStyle = '#ff9f43';
      ctx.beginPath(); ctx.moveTo(w * 0.5, h * 0.56); ctx.lineTo(w * 0.37, h * 0.79); ctx.lineTo(w * 0.63, h * 0.79); ctx.fill();
      ctx.fillStyle = '#fff2a6';
      ctx.beginPath(); ctx.moveTo(w * 0.5, h * 0.61); ctx.lineTo(w * 0.45, h * 0.79); ctx.lineTo(w * 0.55, h * 0.79); ctx.fill();
      break;
    }
    case 'fort': {
      // Cosy Blanket Fort tent draped in fairy lights!
      ctx.fillStyle = '#5c3c2e';
      ctx.fillRect(0, h * 0.72, w, h * 0.28);
      // Draped quilt blankets
      ctx.fillStyle = '#e05a72';
      ctx.beginPath(); ctx.moveTo(w * 0.5, h * 0.22); ctx.lineTo(w * 0.12, h * 0.78); ctx.lineTo(w * 0.5, h * 0.78); ctx.fill();
      ctx.fillStyle = '#3f9fdc';
      ctx.beginPath(); ctx.moveTo(w * 0.5, h * 0.22); ctx.lineTo(w * 0.88, h * 0.78); ctx.lineTo(w * 0.5, h * 0.78); ctx.fill();
      // Cosy warm opening
      ctx.fillStyle = '#ffd275';
      ctx.beginPath(); ctx.moveTo(w * 0.5, h * 0.38); ctx.lineTo(w * 0.35, h * 0.78); ctx.lineTo(w * 0.65, h * 0.78); ctx.fill();
      // Fairy light string
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, h * 0.24); ctx.quadraticCurveTo(w * 0.5, h * 0.38, w, h * 0.24); ctx.stroke();
      const bulbs = ['#ffe169', '#ff85b3', '#7ee8fa', '#8ef5b5'];
      for (let i = 1; i < 10; i++) {
        const u = i / 10;
        const bx = w * u;
        const by = h * (0.24 + 4 * u * (1 - u) * 0.07);
        ctx.fillStyle = bulbs[i % 4];
        ctx.beginPath(); ctx.arc(bx, by + 5, 5, 0, Math.PI * 2); ctx.fill();
      }
      break;
    }
    case 'balloons': {
      // Canyon mesas + colorful hot air balloons floating in the sky
      ctx.fillStyle = '#d48d63';
      ctx.beginPath(); ctx.moveTo(0, h * 0.72); ctx.lineTo(w * 0.2, h * 0.58); ctx.lineTo(w * 0.45, h * 0.68); ctx.lineTo(w * 0.75, h * 0.56); ctx.lineTo(w, h * 0.66); ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.fill();
      const bs = [[0.24, 0.36, 26, '#e63956', '#ffd23f'], [0.54, 0.28, 34, '#3f9fdc', '#fff'], [0.78, 0.42, 22, '#9b59b6', '#ff9ec4']];
      for (const [bx, by, br, c1, c2] of bs) {
        ctx.fillStyle = c1;
        ctx.beginPath(); ctx.arc(w * bx, h * by, br, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = c2;
        ctx.beginPath(); ctx.ellipse(w * bx, h * by, br * 0.45, br, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#7a4b2a';
        ctx.fillRect(w * bx - br * 0.24, h * by + br + 6, br * 0.48, br * 0.32);
      }
      break;
    }
    case 'castle': {
      ctx.fillStyle = dest.ground;
      ctx.beginPath(); ctx.moveTo(0, h * 0.76); ctx.quadraticCurveTo(w * 0.5, h * 0.62, w, h * 0.76); ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.fill();
      // Castle silhouette + pastel turrets
      ctx.fillStyle = '#f5ede0';
      ctx.fillRect(w * 0.32, h * 0.42, w * 0.36, h * 0.34);
      ctx.fillRect(w * 0.22, h * 0.48, w * 0.12, h * 0.28);
      ctx.fillRect(w * 0.66, h * 0.48, w * 0.12, h * 0.28);
      ctx.fillRect(w * 0.45, h * 0.28, w * 0.10, h * 0.16);
      ctx.fillStyle = '#4c6ef5';
      for (const [tx, ty, tw] of [[0.28, 0.48, 0.08], [0.5, 0.28, 0.07], [0.72, 0.48, 0.08]]) {
        ctx.beginPath(); ctx.moveTo(w * tx, h * (ty - 0.14)); ctx.lineTo(w * (tx - tw), h * ty); ctx.lineTo(w * (tx + tw), h * ty); ctx.fill();
      }
      ctx.fillStyle = '#8c5a3c';
      ctx.beginPath(); ctx.arc(w * 0.5, h * 0.76, w * 0.055, Math.PI, 0); ctx.fill();
      break;
    }
    case 'penguin': {
      ctx.fillStyle = '#2d7ab8';
      ctx.fillRect(0, h * 0.64, w, h * 0.36);
      // Iceberg & snowy post office + penguin!
      ctx.fillStyle = '#edf8ff';
      ctx.beginPath(); ctx.moveTo(w * 0.08, h * 0.84); ctx.lineTo(w * 0.24, h * 0.58); ctx.lineTo(w * 0.82, h * 0.62); ctx.lineTo(w * 0.92, h * 0.86); ctx.closePath(); ctx.fill();
      // Little red mailbox
      ctx.fillStyle = dest.accent;
      ctx.fillRect(w * 0.62, h * 0.50, w * 0.08, h * 0.15);
      ctx.beginPath(); ctx.arc(w * 0.66, h * 0.50, w * 0.04, Math.PI, 0); ctx.fill();
      // Cute penguin
      ctx.fillStyle = '#222b3d';
      ctx.beginPath(); ctx.ellipse(w * 0.42, h * 0.58, 16, 22, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.ellipse(w * 0.42, h * 0.60, 10, 15, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ff9f43';
      ctx.beginPath(); ctx.moveTo(w * 0.45, h * 0.50); ctx.lineTo(w * 0.50, h * 0.52); ctx.lineTo(w * 0.45, h * 0.54); ctx.fill();
      break;
    }
    case 'mushrooms': {
      ctx.fillStyle = dest.ground;
      ctx.beginPath(); ctx.moveTo(0, h * 0.72); ctx.quadraticCurveTo(w * 0.5, h * 0.62, w, h * 0.74); ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.fill();
      const ms = [[0.28, 0.74, 48, '#e6495c'], [0.62, 0.76, 62, '#f28c38'], [0.80, 0.78, 36, '#9b59b6']];
      for (const [mx, my, sz, col] of ms) {
        ctx.fillStyle = '#fff4de';
        ctx.fillRect(w * mx - sz * 0.22, h * my - sz * 0.7, sz * 0.44, sz * 0.75);
        ctx.fillStyle = col;
        ctx.beginPath(); ctx.arc(w * mx, h * my - sz * 0.65, sz * 0.65, Math.PI, 0); ctx.fill();
        ctx.fillStyle = '#fff';
        for (const dx of [-0.32, 0, 0.3]) {
          ctx.beginPath(); ctx.arc(w * mx + sz * dx, h * my - sz * (0.85 + (dx === 0 ? 0.15 : 0)), sz * 0.1, 0, Math.PI * 2); ctx.fill();
        }
      }
      break;
    }
    default: {
      // Expressive layered landscape tailored to the remaining destinations
      // Distant hills
      ctx.fillStyle = dest.ground + 'bb';
      ctx.beginPath();
      ctx.moveTo(0, h * 0.70);
      ctx.quadraticCurveTo(w * 0.28, h * 0.42, w * 0.58, h * 0.64);
      ctx.quadraticCurveTo(w * 0.82, h * 0.48, w, h * 0.66);
      ctx.lineTo(w, h); ctx.lineTo(0, h);
      ctx.fill();

      // Foreground ground/water
      ctx.fillStyle = dest.ground;
      ctx.beginPath();
      ctx.moveTo(0, h * 0.74);
      ctx.quadraticCurveTo(w * 0.5, h * 0.64, w, h * 0.76);
      ctx.lineTo(w, h); ctx.lineTo(0, h);
      ctx.fill();

      // Signature motif per theme
      if (dest.theme === 'volcano') {
        ctx.fillStyle = '#4a3a42';
        ctx.beginPath(); ctx.moveTo(w * 0.22, h * 0.76); ctx.lineTo(w * 0.44, h * 0.34); ctx.lineTo(w * 0.56, h * 0.34); ctx.lineTo(w * 0.78, h * 0.76); ctx.fill();
        ctx.fillStyle = '#ff6b35';
        ctx.beginPath(); ctx.arc(w * 0.5, h * 0.32, 24, 0, Math.PI * 2); ctx.fill();
      } else if (dest.theme === 'windmill') {
        ctx.fillStyle = '#fff4e0';
        ctx.beginPath(); ctx.moveTo(w * 0.44, h * 0.74); ctx.lineTo(w * 0.47, h * 0.42); ctx.lineTo(w * 0.53, h * 0.42); ctx.lineTo(w * 0.56, h * 0.74); ctx.fill();
        ctx.strokeStyle = dest.accent; ctx.lineWidth = 6;
        for (let a = 0; a < 4; a++) {
          const ang = a * Math.PI / 2 + 0.5;
          ctx.beginPath(); ctx.moveTo(w * 0.5, h * 0.45); ctx.lineTo(w * 0.5 + Math.cos(ang) * 48, h * 0.45 + Math.sin(ang) * 48); ctx.stroke();
        }
      } else if (dest.theme === 'sakura') {
        ctx.fillStyle = '#6b4232';
        ctx.fillRect(w * 0.22, h * 0.48, 16, h * 0.32);
        ctx.fillStyle = dest.accent;
        for (const [cx, cy, r] of [[0.22, 0.42, 34], [0.30, 0.45, 28], [0.16, 0.47, 26]]) {
          ctx.beginPath(); ctx.arc(w * cx, h * cy, r, 0, Math.PI * 2); ctx.fill();
        }
      } else if (dest.theme === 'clouds') {
        ctx.fillStyle = '#fff';
        for (const [cx, cy, r] of [[0.2, 0.72, 48], [0.38, 0.68, 56], [0.6, 0.70, 52], [0.8, 0.74, 46]]) {
          ctx.beginPath(); ctx.arc(w * cx, h * cy, r, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = '#ffd659';
        ctx.fillRect(w * 0.42, h * 0.40, w * 0.16, h * 0.28);
        ctx.beginPath(); ctx.moveTo(w * 0.40, h * 0.40); ctx.lineTo(w * 0.5, h * 0.26); ctx.lineTo(w * 0.60, h * 0.40); ctx.fill();
      } else if (dest.theme === 'observatory') {
        ctx.fillStyle = '#e8eef7';
        ctx.beginPath(); ctx.arc(w * 0.5, h * 0.64, 54, Math.PI, 0); ctx.fill();
        ctx.fillRect(w * 0.5 - 54, h * 0.64, 108, h * 0.16);
        ctx.strokeStyle = '#38466e'; ctx.lineWidth = 10;
        ctx.beginPath(); ctx.moveTo(w * 0.52, h * 0.52); ctx.lineTo(w * 0.66, h * 0.36); ctx.stroke();
      } else if (dest.theme === 'cabin') {
        ctx.fillStyle = '#8c5332';
        ctx.fillRect(w * 0.38, h * 0.56, w * 0.24, h * 0.22);
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.moveTo(w * 0.34, h * 0.57); ctx.lineTo(w * 0.5, h * 0.42); ctx.lineTo(w * 0.66, h * 0.57); ctx.fill();
        ctx.fillStyle = '#ffd259';
        ctx.fillRect(w * 0.46, h * 0.62, w * 0.08, h * 0.09);
      } else if (dest.theme === 'harbour') {
        ctx.strokeStyle = '#d94c3d'; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.arc(w * 0.5, h * 0.68, w * 0.32, Math.PI, 0); ctx.stroke();
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.moveTo(w * 0.36, h * 0.72); ctx.lineTo(w * 0.36, h * 0.52); ctx.lineTo(w * 0.46, h * 0.72); ctx.fill();
      } else if (dest.theme === 'lagoon') {
        ctx.strokeStyle = '#7a4b2a'; ctx.lineWidth = 8;
        ctx.beginPath(); ctx.moveTo(w * 0.18, h * 0.8); ctx.quadraticCurveTo(w * 0.24, h * 0.54, w * 0.30, h * 0.38); ctx.stroke();
        ctx.fillStyle = dest.accent;
        for (let i = 0; i < 5; i++) {
          const a = -0.3 + i * 0.75;
          ctx.beginPath(); ctx.ellipse(w * 0.30 + Math.cos(a) * 24, h * 0.38 + Math.sin(a) * 14, 24, 8, a, 0, Math.PI * 2); ctx.fill();
        }
      } else if (dest.theme === 'treehouse') {
        ctx.fillStyle = '#6b4226';
        ctx.fillRect(w * 0.46, h * 0.44, w * 0.08, h * 0.42);
        ctx.fillStyle = '#388547';
        ctx.beginPath(); ctx.arc(w * 0.5, h * 0.40, 68, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#d98a4a';
        ctx.fillRect(w * 0.40, h * 0.36, w * 0.20, h * 0.16);
        ctx.fillStyle = '#ffe580';
        ctx.fillRect(w * 0.47, h * 0.41, w * 0.06, h * 0.07);
      } else if (dest.theme === 'dino') {
        ctx.fillStyle = dest.accent;
        ctx.beginPath(); ctx.ellipse(w * 0.44, h * 0.68, 38, 22, 0, 0, Math.PI * 2); ctx.fill();
        ctx.lineWidth = 12; ctx.strokeStyle = dest.accent; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(w * 0.52, h * 0.62); ctx.quadraticCurveTo(w * 0.60, h * 0.42, w * 0.66, h * 0.38); ctx.stroke();
        ctx.beginPath(); ctx.arc(w * 0.67, h * 0.38, 10, 0, Math.PI * 2); ctx.fill();
      } else if (dest.theme === 'canal') {
        const houses = ['#ff8c6b', '#ffd166', '#ef6c8c', '#6ec4db'];
        houses.forEach((col, i) => {
          ctx.fillStyle = col;
          ctx.fillRect(w * (0.1 + i * 0.2), h * (0.42 + (i % 2) * 0.06), w * 0.18, h * 0.32);
        });
        ctx.fillStyle = '#2b2421';
        ctx.beginPath(); ctx.arc(w * 0.5, h * 0.80, 34, 0, Math.PI); ctx.fill();
      } else {
        // Woods & Canyon silhouettes
        ctx.fillStyle = dest.accent;
        for (let i = 0; i < 6; i++) {
          const tx = w * (0.12 + i * 0.15);
          ctx.beginPath(); ctx.moveTo(tx, h * 0.44); ctx.lineTo(tx - 24, h * 0.76); ctx.lineTo(tx + 24, h * 0.76); ctx.fill();
        }
      }
      break;
    }
  }
  ctx.restore();
}

// 36 Travel Stickers & Stamps (rendered cleanly on canvas with crisp white sticker edges!)
export const STICKERS = [
  { id: 'suitcase', name: 'Suitcase', c: '#c96f38', hi: '#ffe0a3', kind: 'suitcase' },
  { id: 'compass', name: 'Compass', c: '#e0a526', hi: '#e63946', kind: 'compass' },
  { id: 'plane', name: 'Airplane', c: '#3f9fdc', hi: '#fff', kind: 'plane' },
  { id: 'train', name: 'Train', c: '#d9453b', hi: '#ffd23f', kind: 'train' },
  { id: 'boat', name: 'Sailboat', c: '#2e86c1', hi: '#fff', kind: 'boat' },
  { id: 'rocket', name: 'Rocket', c: '#e63956', hi: '#8ce6ff', kind: 'rocket' },
  { id: 'camera', name: 'Camera', c: '#3d485e', hi: '#7ed6df', kind: 'camera' },
  { id: 'sun', name: 'Sunshine', c: '#f7b731', hi: '#fff3a1', kind: 'sun' },
  { id: 'rainbow', name: 'Rainbow', c: '#ff5e78', hi: '#4cc9f0', kind: 'rainbow' },
  { id: 'pine', name: 'Pine Tree', c: '#2e8555', hi: '#7d4e2d', kind: 'pine' },
  { id: 'palm', name: 'Palm Tree', c: '#3bb273', hi: '#9e6238', kind: 'palm' },
  { id: 'cactus', name: 'Cactus', c: '#4ba65c', hi: '#ff7aa2', kind: 'cactus' },
  { id: 'snow', name: 'Snowflake', c: '#6ec4f0', hi: '#fff', kind: 'snow' },
  { id: 'wave', name: 'Ocean Wave', c: '#2980b9', hi: '#c7f2ff', kind: 'wave' },
  { id: 'anchor', name: 'Anchor', c: '#2d476e', hi: '#ffd259', kind: 'anchor' },
  { id: 'star', name: 'Gold Star', c: '#ffd23f', hi: '#fff7ba', kind: 'star' },
  { id: 'heart', name: 'Post Heart', c: '#ef476f', hi: '#ffc2d4', kind: 'heart' },
  { id: 'crown', name: 'Crown', c: '#f2b705', hi: '#e63956', kind: 'crown' },
  { id: 'mushroom', name: 'Toadstool', c: '#e63946', hi: '#fff', kind: 'mushroom' },
  { id: 'butterfly', name: 'Butterfly', c: '#9b59b6', hi: '#ff9ec4', kind: 'butterfly' },
  { id: 'whale', name: 'Blue Whale', c: '#3b82c4', hi: '#bfe8ff', kind: 'whale' },
  { id: 'penguin', name: 'Penguin', c: '#2c3e50', hi: '#ff9f43', kind: 'penguin' },
  { id: 'owl', name: 'Owl', c: '#9c6644', hi: '#ffd259', kind: 'owl' },
  { id: 'fox', name: 'Fox', c: '#e86f38', hi: '#fff', kind: 'fox' },
  { id: 'balloon', name: 'Air Balloon', c: '#e64980', hi: '#ffd43b', kind: 'balloon' },
  { id: 'tent', name: 'Camp Tent', c: '#f08c3a', hi: '#fff2a6', kind: 'tent' },
  { id: 'fire', name: 'Campfire', c: '#ff6b35', hi: '#ffe169', kind: 'fire' },
  { id: 'lighthouse', name: 'Lighthouse', c: '#e63946', hi: '#fff', kind: 'lighthouse' },
  { id: 'shell', name: 'Seashell', c: '#ff9c8a', hi: '#fff0eb', kind: 'shell' },
  { id: 'flower', name: 'Blossom', c: '#ff6ba9', hi: '#ffe052', kind: 'flower' },
  { id: 'icecream', name: 'Ice Cream', c: '#ff8fb8', hi: '#e3a857', kind: 'icecream' },
  { id: 'teacup', name: 'Cosy Mug', c: '#3fa796', hi: '#fff', kind: 'teacup' },
  { id: 'key', name: 'Brass Key', c: '#e0a526', hi: '#fff0ad', kind: 'key' },
  { id: 'pin', name: 'Map Pin', c: '#e63946', hi: '#fff', kind: 'pin' },
  { id: 'paperplane', name: 'Paper Plane', c: '#5dade2', hi: '#fff', kind: 'paperplane' },
  { id: 'stampbadge', name: 'Air Mail', c: '#2c5eb8', hi: '#e63946', kind: 'stampbadge' },
];
export const STICKER_MAP = Object.fromEntries(STICKERS.map((s) => [s.id, s]));

export function drawSticker(ctx, stk, r = 28) {
  ctx.save();
  // Crisp white sticker die-cut badge backing
  ctx.fillStyle = '#fffdf8';
  ctx.shadowColor = 'rgba(20,10,5,0.28)';
  ctx.shadowBlur = 5;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = stk.c;
  ctx.lineWidth = Math.max(2, r * 0.1);
  ctx.stroke();

  const s = r * 0.68;
  ctx.fillStyle = stk.c;
  ctx.strokeStyle = stk.c;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  switch (stk.kind) {
    case 'suitcase':
      ctx.fillRect(-s * 0.85, -s * 0.5, s * 1.7, s * 1.1);
      ctx.strokeStyle = stk.hi; ctx.lineWidth = 3;
      ctx.strokeRect(-s * 0.4, -s * 0.5, s * 0.8, s * 1.1);
      ctx.strokeStyle = stk.c; ctx.lineWidth = 3;
      ctx.strokeRect(-s * 0.35, -s * 0.82, s * 0.7, s * 0.35);
      break;
    case 'compass':
      ctx.beginPath(); ctx.arc(0, 0, s * 0.88, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, s * 0.65, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = stk.hi;
      ctx.beginPath(); ctx.moveTo(0, -s * 0.55); ctx.lineTo(s * 0.22, 0); ctx.lineTo(-s * 0.22, 0); ctx.fill();
      ctx.fillStyle = '#2d476e';
      ctx.beginPath(); ctx.moveTo(0, s * 0.55); ctx.lineTo(s * 0.22, 0); ctx.lineTo(-s * 0.22, 0); ctx.fill();
      break;
    case 'plane':
    case 'paperplane':
      ctx.beginPath();
      ctx.moveTo(s * 0.9, -s * 0.5); ctx.lineTo(-s * 0.85, 0); ctx.lineTo(-s * 0.15, s * 0.25); ctx.lineTo(s * 0.1, s * 0.85);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = stk.hi;
      ctx.beginPath(); ctx.moveTo(s * 0.9, -s * 0.5); ctx.lineTo(-s * 0.15, s * 0.25); ctx.lineTo(0, 0); ctx.fill();
      break;
    case 'sun':
      ctx.beginPath(); ctx.arc(0, 0, s * 0.52, 0, Math.PI * 2); ctx.fill();
      ctx.lineWidth = 3;
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4;
        ctx.beginPath(); ctx.moveTo(Math.cos(a) * s * 0.68, Math.sin(a) * s * 0.68); ctx.lineTo(Math.cos(a) * s * 0.95, Math.sin(a) * s * 0.95); ctx.stroke();
      }
      break;
    case 'rainbow':
      for (const [rad, col] of [[0.85, '#ff595e'], [0.66, '#ffca3a'], [0.47, '#4cc9f0']]) {
        ctx.strokeStyle = col; ctx.lineWidth = s * 0.2;
        ctx.beginPath(); ctx.arc(0, s * 0.35, s * rad, Math.PI, 0); ctx.stroke();
      }
      break;
    case 'star':
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = (i * Math.PI) / 5 - Math.PI / 2;
        const rad = i % 2 === 0 ? s * 0.95 : s * 0.42;
        if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad); else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
      }
      ctx.closePath(); ctx.fill();
      break;
    case 'heart':
      ctx.beginPath();
      ctx.moveTo(0, s * 0.78);
      ctx.bezierCurveTo(-s * 1.15, s * 0.08, -s * 0.95, -s * 0.85, 0, -s * 0.25);
      ctx.bezierCurveTo(s * 0.95, -s * 0.85, s * 1.15, s * 0.08, 0, s * 0.78);
      ctx.fill();
      break;
    case 'crown':
      ctx.beginPath();
      ctx.moveTo(-s * 0.8, s * 0.5); ctx.lineTo(-s * 0.9, -s * 0.45); ctx.lineTo(-s * 0.35, 0);
      ctx.lineTo(0, -s * 0.65); ctx.lineTo(s * 0.35, 0); ctx.lineTo(s * 0.9, -s * 0.45); ctx.lineTo(s * 0.8, s * 0.5);
      ctx.closePath(); ctx.fill();
      break;
    case 'mushroom':
      ctx.fillStyle = '#f2e0c4'; ctx.fillRect(-s * 0.25, 0, s * 0.5, s * 0.75);
      ctx.fillStyle = stk.c; ctx.beginPath(); ctx.arc(0, s * 0.08, s * 0.82, Math.PI, 0); ctx.fill();
      ctx.fillStyle = '#fff';
      for (const [dx, dy] of [[-0.36, -0.25], [0.1, -0.42], [0.4, -0.18]]) {
        ctx.beginPath(); ctx.arc(s * dx, s * dy, s * 0.14, 0, Math.PI * 2); ctx.fill();
      }
      break;
    case 'flower':
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        ctx.beginPath(); ctx.arc(Math.cos(a) * s * 0.45, Math.sin(a) * s * 0.45, s * 0.35, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = stk.hi; ctx.beginPath(); ctx.arc(0, 0, s * 0.3, 0, Math.PI * 2); ctx.fill();
      break;
    case 'rocket':
      ctx.beginPath(); ctx.moveTo(0, -s * 0.95); ctx.quadraticCurveTo(s * 0.55, -s * 0.2, s * 0.45, s * 0.55); ctx.lineTo(-s * 0.45, s * 0.55); ctx.quadraticCurveTo(-s * 0.55, -s * 0.2, 0, -s * 0.95); ctx.fill();
      ctx.fillStyle = stk.hi; ctx.beginPath(); ctx.arc(0, -s * 0.1, s * 0.24, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.moveTo(-s * 0.24, s * 0.55); ctx.lineTo(0, s * 0.98); ctx.lineTo(s * 0.24, s * 0.55); ctx.fill();
      break;
    case 'boat':
      ctx.beginPath(); ctx.moveTo(-s * 0.8, s * 0.3); ctx.lineTo(s * 0.8, s * 0.3); ctx.lineTo(s * 0.55, s * 0.72); ctx.lineTo(-s * 0.55, s * 0.72); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ff6b6b'; ctx.beginPath(); ctx.moveTo(0, -s * 0.82); ctx.lineTo(0, s * 0.22); ctx.lineTo(s * 0.65, s * 0.22); ctx.fill();
      break;
    case 'pine':
      ctx.fillStyle = stk.hi; ctx.fillRect(-s * 0.16, s * 0.35, s * 0.32, s * 0.45);
      ctx.fillStyle = stk.c;
      ctx.beginPath(); ctx.moveTo(0, -s * 0.88); ctx.lineTo(s * 0.72, s * 0.42); ctx.lineTo(-s * 0.72, s * 0.42); ctx.fill();
      break;
    case 'balloon':
      ctx.beginPath(); ctx.arc(0, -s * 0.18, s * 0.68, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = stk.hi; ctx.beginPath(); ctx.ellipse(0, -s * 0.18, s * 0.28, s * 0.68, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#8c5332'; ctx.fillRect(-s * 0.2, s * 0.58, s * 0.4, s * 0.28);
      break;
    case 'tent':
      ctx.beginPath(); ctx.moveTo(0, -s * 0.78); ctx.lineTo(s * 0.85, s * 0.65); ctx.lineTo(-s * 0.85, s * 0.65); ctx.closePath(); ctx.fill();
      ctx.fillStyle = stk.hi;
      ctx.beginPath(); ctx.moveTo(0, -s * 0.22); ctx.lineTo(s * 0.28, s * 0.65); ctx.lineTo(-s * 0.28, s * 0.65); ctx.fill();
      break;
    case 'camera':
      ctx.fillRect(-s * 0.8, -s * 0.45, s * 1.6, s * 1.0);
      ctx.fillRect(-s * 0.35, -s * 0.72, s * 0.7, s * 0.3);
      ctx.fillStyle = stk.hi; ctx.beginPath(); ctx.arc(0, s * 0.05, s * 0.36, 0, Math.PI * 2); ctx.fill();
      break;
    case 'pin':
      ctx.beginPath(); ctx.arc(0, -s * 0.22, s * 0.55, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-s * 0.48, -s * 0.02); ctx.lineTo(0, s * 0.88); ctx.lineTo(s * 0.48, -s * 0.02); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, -s * 0.22, s * 0.22, 0, Math.PI * 2); ctx.fill();
      break;
    case 'stampbadge':
      ctx.fillRect(-s * 0.85, -s * 0.45, s * 1.7, s * 0.9);
      ctx.fillStyle = '#fff';
      ctx.font = `bold ${Math.round(s * 0.55)}px sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('AIR', 0, 1);
      break;
    default: {
      // Friendly bold travel emblem for the remaining cute stickers (animal/nature/object silhouettes)
      if (['whale', 'penguin', 'owl', 'fox'].includes(stk.kind)) {
        ctx.beginPath(); ctx.arc(0, 0, s * 0.72, 0, Math.PI * 2); ctx.fill();
        if (stk.kind === 'fox' || stk.kind === 'owl') {
          ctx.beginPath(); ctx.moveTo(-s * 0.65, -s * 0.3); ctx.lineTo(-s * 0.55, -s * 0.9); ctx.lineTo(-s * 0.15, -s * 0.6); ctx.fill();
          ctx.beginPath(); ctx.moveTo(s * 0.65, -s * 0.3); ctx.lineTo(s * 0.55, -s * 0.9); ctx.lineTo(s * 0.15, -s * 0.6); ctx.fill();
        }
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(-s * 0.26, -s * 0.1, s * 0.18, 0, Math.PI * 2); ctx.arc(s * 0.26, -s * 0.1, s * 0.18, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#222';
        ctx.beginPath(); ctx.arc(-s * 0.26, -s * 0.1, s * 0.08, 0, Math.PI * 2); ctx.arc(s * 0.26, -s * 0.1, s * 0.08, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = stk.hi;
        ctx.beginPath(); ctx.moveTo(-s * 0.14, s * 0.14); ctx.lineTo(s * 0.14, s * 0.14); ctx.lineTo(0, s * 0.36); ctx.fill();
      } else if (stk.kind === 'butterfly') {
        ctx.beginPath(); ctx.ellipse(-s * 0.42, -s * 0.12, s * 0.46, s * 0.56, -0.3, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(s * 0.42, -s * 0.12, s * 0.46, s * 0.56, 0.3, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = stk.hi;
        ctx.beginPath(); ctx.arc(-s * 0.44, -s * 0.15, s * 0.18, 0, Math.PI * 2); ctx.arc(s * 0.44, -s * 0.15, s * 0.18, 0, Math.PI * 2); ctx.fill();
      } else if (stk.kind === 'snow') {
        ctx.lineWidth = 3;
        for (let i = 0; i < 6; i++) {
          const a = i * Math.PI / 3;
          ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * s * 0.85, Math.sin(a) * s * 0.85); ctx.stroke();
        }
      } else if (stk.kind === 'icecream') {
        ctx.fillStyle = stk.hi; ctx.beginPath(); ctx.moveTo(-s * 0.45, 0); ctx.lineTo(s * 0.45, 0); ctx.lineTo(0, s * 0.9); ctx.fill();
        ctx.fillStyle = stk.c; ctx.beginPath(); ctx.arc(0, -s * 0.2, s * 0.52, 0, Math.PI * 2); ctx.fill();
      } else if (stk.kind === 'teacup') {
        ctx.beginPath(); ctx.roundRect(-s * 0.65, -s * 0.3, s * 1.15, s * 0.95, 6); ctx.fill();
        ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(s * 0.55, s * 0.15, s * 0.28, -Math.PI / 2, Math.PI / 2); ctx.stroke();
      } else if (stk.kind === 'fire') {
        ctx.beginPath(); ctx.moveTo(0, -s * 0.9); ctx.quadraticCurveTo(s * 0.8, 0, s * 0.5, s * 0.72); ctx.lineTo(-s * 0.5, s * 0.72); ctx.quadraticCurveTo(-s * 0.8, 0, 0, -s * 0.9); ctx.fill();
        ctx.fillStyle = stk.hi; ctx.beginPath(); ctx.arc(0, s * 0.3, s * 0.32, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.beginPath(); ctx.arc(0, 0, s * 0.72, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = stk.hi;
        ctx.beginPath(); ctx.arc(0, 0, s * 0.32, 0, Math.PI * 2); ctx.fill();
      }
    }
  }
  ctx.restore();
}

// 18 Collectible Postage Stamps for the back of the postcard!
export const STAMPS = [
  { id: 'lunar-rabbit', name: 'Lunar Rabbit', val: '10¢', bg: '#202b6b', sticker: 'star' },
  { id: 'blue-whale', name: 'Blue Whale', val: '15¢', bg: '#1e6e9c', sticker: 'whale' },
  { id: 'red-biplane', name: 'Air Express', val: '25¢', bg: '#c93b42', sticker: 'plane' },
  { id: 'lighthouse-st', name: 'Harbour Light', val: '20¢', bg: '#2d5785', sticker: 'lighthouse' },
  { id: 'golden-sun', name: 'Sunny Day', val: '5¢', bg: '#e3872b', sticker: 'sun' },
  { id: 'alpine-peak', name: 'Pine Peak', val: '30¢', bg: '#2c7359', sticker: 'pine' },
  { id: 'cosy-fort', name: 'Blanket Fort', val: '50¢', bg: '#6c3e91', sticker: 'tent' },
  { id: 'paper-boat', name: 'Sea Mail', val: '12¢', bg: '#2482a8', sticker: 'boat' },
  { id: 'rocket-mail', name: 'Rocket Post', val: '99¢', bg: '#22224a', sticker: 'rocket' },
  { id: 'honey-blossom', name: 'Wildflower', val: '8¢', bg: '#d94c7a', sticker: 'flower' },
  { id: 'toadstool', name: 'Forest Post', val: '18¢', bg: '#3e734b', sticker: 'mushroom' },
  { id: 'monarch', name: 'Butterfly', val: '22¢', bg: '#733e99', sticker: 'butterfly' },
  { id: 'desert-bloom', name: 'Cactus Mail', val: '14¢', bg: '#d46c3b', sticker: 'cactus' },
  { id: 'penguin-exp', name: 'Penguin Post', val: '40¢', bg: '#3369a3', sticker: 'penguin' },
  { id: 'crown-royal', name: 'Fort Royal', val: '75¢', bg: '#a82848', sticker: 'crown' },
  { id: 'rainbow-arch', name: 'Rainbow Mail', val: '35¢', bg: '#357ec7', sticker: 'rainbow' },
  { id: 'compass-rose', name: 'Explorer', val: '60¢', bg: '#7a522e', sticker: 'compass' },
  { id: 'owl-post', name: 'Owl Post', val: '45¢', bg: '#3b3366', sticker: 'owl' },
];
export const STAMP_MAP = Object.fromEntries(STAMPS.map((s) => [s.id, s]));

export function drawPostageStamp(ctx, stamp, x, y, w, h) {
  ctx.save();
  ctx.translate(x, y);
  // Perforated scalloped postage stamp border
  ctx.fillStyle = '#fff9ec';
  ctx.shadowColor = 'rgba(0,0,0,0.18)';
  ctx.shadowBlur = 4;
  ctx.fillRect(0, 0, w, h);
  ctx.shadowBlur = 0;

  // Inner colored artwork box
  const pad = Math.max(4, w * 0.09);
  ctx.fillStyle = stamp.bg;
  ctx.fillRect(pad, pad, w - pad * 2, h - pad * 2);

  // Stamp emblem
  const stk = STICKER_MAP[stamp.sticker] ?? STICKERS[0];
  ctx.save();
  ctx.translate(w * 0.5, h * 0.44);
  drawSticker(ctx, stk, Math.min(w, h) * 0.25);
  ctx.restore();

  // Value & Fort Post caption
  ctx.fillStyle = '#fff8e0';
  ctx.font = `bold ${Math.max(8, Math.round(w * 0.16))}px sans-serif`;
  ctx.textAlign = 'center';
  ctx.fillText(stamp.val, w * 0.5, h - pad * 1.45);

  // Perforation dots around edge
  ctx.fillStyle = '#d9c9b2';
  const step = Math.max(6, w / 9);
  for (let px = step * 0.5; px < w; px += step) {
    ctx.beginPath(); ctx.arc(px, 0, 2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(px, h, 2, 0, Math.PI * 2); ctx.fill();
  }
  for (let py = step * 0.5; py < h; py += step) {
    ctx.beginPath(); ctx.arc(0, py, 2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(w, py, 2, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}
