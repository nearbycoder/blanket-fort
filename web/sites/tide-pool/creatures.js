// 20 real rocky-shore intertidal creatures with tide zones, cover slots, touch reactions & Canvas 2D artwork.
export const COVERS = [
  { id: 'rock1', kind: 'rock', label: 'Barnacle Boulder', x: 0.22, y: 0.62, rx: 58, ry: 34, col: '#5c666e' },
  { id: 'rock2', kind: 'rock', label: 'Smooth Cobble', x: 0.50, y: 0.71, rx: 54, ry: 32, col: '#69645e' },
  { id: 'rock3', kind: 'rock', label: 'Mussel Ledge', x: 0.78, y: 0.60, rx: 60, ry: 35, col: '#4f5a64' },
  { id: 'kelp1', kind: 'kelp', label: 'Bull Kelp Curtain', x: 0.34, y: 0.44, rx: 56, ry: 28, col: '#4a7a34' },
  { id: 'kelp2', kind: 'kelp', label: 'Sea Lettuce Mat', x: 0.65, y: 0.48, rx: 56, ry: 28, col: '#3e8c4b' },
  { id: 'rock4', kind: 'rock', label: 'Flat Slate Slab', x: 0.84, y: 0.76, rx: 50, ry: 28, col: '#5a6370' },
];

export const CREATURES = [
  // LOW TIDE / UNDER ROCKS & KELP (0..0.48)
  {
    id: 'octopus', name: 'Two-Spot Octopus', tide: 'low', cover: 'rock2', x: 0.50, y: 0.72, speed: 0, react: 'ink', call: 'splash', color: '#c45c52',
    fact: 'Octopuses can squeeze through holes as tiny as their beak and change skin color and bumpiness in a blink!',
    care: 'If you lift a rock and spot a shy octopus, gently lower the rock back so its den stays shady.',
  },
  {
    id: 'nudibranch', name: 'Opalescent Nudibranch', tide: 'low', cover: 'kelp1', x: 0.34, y: 0.45, speed: 6, react: 'curl', call: 'sparkle', color: '#ff8a3d',
    fact: 'This neon sea slug steals tiny stinging cells from anemones it eats and displays them on its bright glowing fringes!',
    care: 'Never pick up nudibranchs—their soft bodies need cool seawater to hold their shape.',
  },
  {
    id: 'chiton', name: 'Lined Chiton', tide: 'low', cover: 'rock1', x: 0.21, y: 0.63, speed: 0, react: 'clamp', call: 'tap', color: '#d46a8c',
    fact: 'A chiton wears eight overlapping armor plates like a tiny sea armadillo and scrapes algae with magnetic iron teeth!',
    care: 'Chitons clamp tightly to rocks—leave them stuck fast so their suction foot never tears.',
  },
  {
    id: 'brittle-star', name: 'Spiny Brittle Star', tide: 'low', cover: 'rock4', x: 0.84, y: 0.76, speed: 14, react: 'scuttle', call: 'tick', color: '#b5563c',
    fact: 'Unlike slow sea stars, brittle stars row rapidly across rocks with five slender, whip-like arms to hide from sunlight.',
    care: 'Watch brittle stars glide without poking—they can drop an arm if startled.',
  },
  {
    id: 'porcelain-crab', name: 'Porcelain Crab', tide: 'low', cover: 'rock3', x: 0.78, y: 0.61, speed: 20, react: 'scuttle', call: 'tap', color: '#7896b8',
    fact: 'Porcelain crabs flatten like coins under rocks and wave tiny feathery fans on their mouths to catch ocean plankton.',
    care: 'Always set rocks back slowly right beside crabs rather than dropping them down.',
  },
  {
    id: 'sea-urchin', name: 'Purple Sea Urchin', tide: 'low', cover: null, x: 0.14, y: 0.74, speed: 0, react: 'wiggle', call: 'pop', color: '#7a3eb8',
    fact: 'Purple sea urchins chew cosy round pockets right into solid coastal sandstone and wear bits of shell as sun hats!',
    care: 'Look closely with eyes—sea urchin spines are sharp protection against crashing waves.',
  },
  {
    id: 'abalone', name: 'Red Abalone', tide: 'low', cover: 'kelp2', x: 0.66, y: 0.49, speed: 0, react: 'clamp', call: 'chime', color: '#8a5248',
    fact: 'Inside its rough shell, an abalone shines with rainbow mother-of-pearl and breathes through a neat row of tiny shell holes.',
    care: 'Abalone grow very slowly over decades—protecting kelp forests feeds them.',
  },
  // MID TIDE (always visible, thrive 0.2..0.85)
  {
    id: 'anemone', name: 'Giant Green Anemone', tide: 'mid', cover: null, x: 0.30, y: 0.73, speed: 0, react: 'tuck', call: 'squish', color: '#2eb872',
    fact: 'Its emerald color comes from friendly microscopic algae living inside its tentacles, making food from sunshine!',
    care: 'Notice how gently an anemone tucks its crown inward to hold seawater when low tide dries the air.',
  },
  {
    id: 'pink-anemone', name: 'Sunburst Anemone', tide: 'mid', cover: null, x: 0.64, y: 0.68, speed: 0, react: 'tuck', call: 'squish', color: '#ff6f9c',
    fact: 'Related to jellyfish and corals, sea anemones can clone themselves by gently splitting right down the middle!',
    care: 'Wet fingers keep tide-pool animals comfortable, though watching with eyes only is kindest of all.',
  },
  {
    id: 'sea-star', name: 'Ochre Sea Star', tide: 'mid', cover: null, x: 0.16, y: 0.50, speed: 0, react: 'grip', call: 'pop', color: '#f26a2e',
    fact: 'Sea stars walk on hundreds of tiny water-powered tube feet and can gently regrow a lost ray over several months.',
    care: 'Sea stars are keystone helpers—they keep mussel beds balanced so many creatures have space.',
  },
  {
    id: 'hermit-crab', name: 'Grainyhand Hermit Crab', tide: 'mid', cover: null, x: 0.43, y: 0.58, speed: 24, react: 'duck', call: 'tap', color: '#d97a43',
    fact: 'Hermit crabs borrow empty snail shells as mobile homes and line up in size order to trade up when they grow!',
    care: 'Leave empty spiral shells on the beach—they are future apartments for growing hermit crabs.',
  },
  {
    id: 'barnacle', name: 'Acorn Barnacle Cluster', tide: 'mid', cover: null, x: 0.87, y: 0.46, speed: 0, react: 'tuck', call: 'tick', color: '#d6dce0',
    fact: 'Barnacles are cousins of crabs that glue their heads to rock and kick feathery legs out the door to catch snacks!',
    care: 'Step on bare patches of rock so barnacle homes stay unbroken.',
  },
  {
    id: 'limpet', name: 'Keyhole Limpet', tide: 'mid', cover: null, x: 0.12, y: 0.39, speed: 0, react: 'clamp', call: 'tap', color: '#9c8a72',
    fact: 'Limpets roam out to graze algae at high tide, then follow their own mucus trail straight back to their exact home spot!',
    care: 'Every limpet fits its home rock like a custom puzzle piece.',
  },
  {
    id: 'mussel', name: 'Blue Bay Mussels', tide: 'mid', cover: null, x: 0.90, y: 0.62, speed: 0, react: 'clamp', call: 'close', color: '#2b426b',
    fact: 'Mussels spin silky golden threads stronger than nylon to anchor tight against pounding ocean surf.',
    care: 'Mussel clusters filter gallons of seawater clean every single day!',
  },
  // HIGH TIDE VISITORS (swim in when tide > 0.52)
  {
    id: 'blenny', name: 'Shanny Blenny', tide: 'high', cover: null, x: 0.48, y: 0.40, speed: 46, react: 'dart', call: 'bubbles', color: '#789c54',
    fact: 'This cheeky little tide-pool fish has no scales, perches on its pectoral fins like elbows, and can even breathe damp air!',
    care: 'Watch quietly at the water edge—curious blennies will peek right back at you.',
  },
  {
    id: 'sculpin', name: 'Tidepool Sculpin', tide: 'high', cover: null, x: 0.72, y: 0.36, speed: 52, react: 'dart', call: 'bubble', color: '#5c7c8a',
    fact: 'Sculpins memorize the exact map of their favourite tide pool and return home even if big waves wash them away!',
    care: 'Keep sunscreen and litter out of tide pools so tiny sculpins swim in clean water.',
  },
  {
    id: 'shore-shrimp', name: 'Ghost Tide Shrimp', tide: 'high', cover: null, x: 0.26, y: 0.37, speed: 38, react: 'dart', call: 'bubbles', color: '#f5b8c8',
    fact: 'Nearly see-through in sunlight, ghost shrimp click backward in a flash and clean tiny bits of algae off rocks.',
    care: 'Look for twitching transparent whiskers near floating bits of seaweed.',
  },
  {
    id: 'pipefish', name: 'Bay Pipefish', tide: 'high', cover: null, x: 0.58, y: 0.33, speed: 28, react: 'dart', call: 'chime', color: '#54ab7a',
    fact: 'A slender cousin of the seahorse! Pipefish drift upright beside kelp blades, and pipefish dads carry the eggs in a pouch.',
    care: 'Seagrass and kelp fronds give pipefish the perfect green hideout.',
  },
  {
    id: 'moon-jelly', name: 'Baby Moon Jelly', tide: 'high', cover: null, x: 0.38, y: 0.30, speed: 18, react: 'pulse', call: 'magic', color: '#b5d6ff',
    fact: 'Translucent as a soap bubble, moon jellies pulse gently with the high tide and show four pale clover rings inside.',
    care: 'Admire drifting jellies from above—their delicate bells can tear easily out of water.',
  },
  {
    id: 'shore-crab', name: 'Striped Shore Crab', tide: 'high', cover: null, x: 0.76, y: 0.72, speed: 34, react: 'scuttle', call: 'tap', color: '#476e4b',
    fact: 'Fast sideways sprinters! Striped shore crabs wave tiny claws when saying "that\'s my pebble!" and tidy up the whole shore.',
    care: 'Shore crabs are the cleanup crew of rocky beaches.',
  },
];

export function drawCreature(c, cr, t, { dir = 1, react = 0, water = 0.5 } = {}) {
  c.save();
  const r = react; // 0..1 animation intensity after touch!

  switch (cr.id) {
    case 'anemone':
    case 'pink-anemone': {
      // Anemones bloom wide in water and tuck inward when touched or dry!
      const open = Math.max(0.18, (water > 0.25 ? 1 : 0.45) * (1 - r * 0.78));
      const petals = 14;
      c.fillStyle = cr.id === 'anemone' ? '#1c7a4d' : '#b83e6a';
      c.beginPath(); c.arc(0, 0, 12 + open * 6, 0, Math.PI * 2); c.fill();
      for (let i = 0; i < petals; i++) {
        const a = (i / petals) * Math.PI * 2 + Math.sin(t * 2 + i) * 0.1 * open;
        const len = 10 + open * 15;
        c.strokeStyle = cr.color; c.lineWidth = 4.2; c.lineCap = 'round';
        c.beginPath(); c.moveTo(Math.cos(a) * 5, Math.sin(a) * 5); c.lineTo(Math.cos(a) * len, Math.sin(a) * len); c.stroke();
        c.fillStyle = cr.id === 'anemone' ? '#a6ffcf' : '#ffd6e6';
        c.beginPath(); c.arc(Math.cos(a) * len, Math.sin(a) * len, 2.2, 0, Math.PI * 2); c.fill();
      }
      c.fillStyle = cr.id === 'anemone' ? '#0f4f32' : '#802348';
      c.beginPath(); c.arc(0, 0, 5.5, 0, Math.PI * 2); c.fill();
      break;
    }
    case 'sea-star': {
      const sc = 1 - r * 0.14;
      c.scale(sc, sc);
      c.rotate(Math.sin(t * 0.7) * 0.06);
      c.fillStyle = cr.color;
      c.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = (i * Math.PI) / 5 - Math.PI / 2;
        const rad = i % 2 === 0 ? 22 : 9;
        c.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
      }
      c.closePath(); c.fill();
      c.fillStyle = '#ffe5c4';
      for (let i = 0; i < 5; i++) {
        const a = (i * 2 * Math.PI) / 5 - Math.PI / 2;
        for (const d of [6, 12, 17]) { c.beginPath(); c.arc(Math.cos(a) * d, Math.sin(a) * d, 1.3, 0, Math.PI * 2); c.fill(); }
      }
      break;
    }
    case 'hermit-crab': {
      c.scale(dir, 1);
      // Spiral borrowed snail shell
      c.fillStyle = '#b57b52';
      c.beginPath(); c.ellipse(-5, -2, 14, 11, -0.25, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#6e4226'; c.lineWidth = 2;
      c.beginPath(); c.arc(-7, -2, 7, 0.3, 5.3); c.stroke();
      // Crab legs & claws duck into shell when poked!
      const out = 1 - r * 0.85;
      if (out > 0.25) {
        c.fillStyle = '#e85d35';
        c.beginPath(); c.arc(8 * out, 2, 5.5 * out, 0, Math.PI * 2); c.fill();
        c.beginPath(); c.ellipse(15 * out, 6, 5.5 * out, 3.5 * out, 0.3, 0, Math.PI * 2); c.fill();
        c.strokeStyle = '#e85d35'; c.lineWidth = 2.4;
        const walk = Math.sin(t * 10) * 3;
        c.beginPath(); c.moveTo(6 * out, 5); c.lineTo(10 * out, 12 + walk); c.moveTo(2 * out, 6); c.lineTo(5 * out, 13 - walk); c.stroke();
        c.fillStyle = '#121c29';
        c.beginPath(); c.arc(10 * out, -4 * out, 1.8, 0, Math.PI * 2); c.arc(14 * out, -3 * out, 1.8, 0, Math.PI * 2); c.fill();
      }
      break;
    }
    case 'octopus': {
      // Flashes bright berry red and puffs a tiny ink cloud when surprised!
      if (r > 0.1) {
        c.fillStyle = `rgba(24, 18, 42, ${r * 0.55})`;
        c.beginPath(); c.arc(-18, 6, 14 * r + 4, 0, Math.PI * 2); c.fill();
      }
      c.fillStyle = r > 0.2 ? '#e8526a' : cr.color;
      c.strokeStyle = r > 0.2 ? '#e8526a' : cr.color;
      c.lineWidth = 4; c.lineCap = 'round';
      for (let i = -3; i <= 3; i++) {
        const w = Math.sin(t * 4 + i) * 5;
        c.beginPath(); c.moveTo(i * 3, 4); c.quadraticCurveTo(i * 6 + w, 14, i * 7 - w * 0.6, 20); c.stroke();
      }
      c.beginPath(); c.ellipse(0, -4, 14, 12, 0, 0, Math.PI * 2); c.fill();
      // Blue false-eye ocellus spots!
      c.strokeStyle = '#6ce6ff'; c.lineWidth = 2;
      c.beginPath(); c.arc(-7, 2, 3, 0, Math.PI * 2); c.arc(7, 2, 3, 0, Math.PI * 2); c.stroke();
      c.fillStyle = '#fff'; c.beginPath(); c.arc(-5, -4, 3.2, 0, Math.PI * 2); c.arc(5, -4, 3.2, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#141c24'; c.fillRect(-6.5, -5, 3, 1.6); c.fillRect(3.5, -5, 3, 1.6);
      break;
    }
    case 'nudibranch': {
      c.scale(dir, 1);
      const wave = Math.sin(t * 4) * 2;
      c.fillStyle = '#d9f5ff';
      c.beginPath(); c.ellipse(0, 4, 19, 7, 0, 0, Math.PI * 2); c.fill();
      // Bright orange & electric-blue feathery cerata
      for (let i = -12; i <= 8; i += 4) {
        c.strokeStyle = '#ff7b24'; c.lineWidth = 3.2; c.lineCap = 'round';
        c.beginPath(); c.moveTo(i, 1); c.lineTo(i - 3, -9 + wave * (i % 8 === 0 ? 1 : -1)); c.stroke();
        c.fillStyle = '#5ee8ff'; c.beginPath(); c.arc(i - 3, -10, 1.6, 0, Math.PI * 2); c.fill();
      }
      // Rhinophores
      c.strokeStyle = '#ff5424'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(13, 0); c.lineTo(18, -8); c.moveTo(15, 2); c.lineTo(22, -4); c.stroke();
      break;
    }
    case 'chiton': {
      c.fillStyle = '#b54c72';
      c.beginPath(); c.ellipse(0, 0, 18, 11, 0, 0, Math.PI * 2); c.fill();
      for (let i = -12; i <= 12; i += 4) {
        c.fillStyle = i % 8 === 0 ? '#ffd285' : '#63d2d6';
        c.beginPath(); c.ellipse(i, 0, 2.2, 7.5, 0, 0, Math.PI * 2); c.fill();
      }
      break;
    }
    case 'brittle-star': {
      c.strokeStyle = cr.color; c.lineWidth = 2.8; c.lineCap = 'round';
      for (let i = 0; i < 5; i++) {
        const a = (i * Math.PI * 2) / 5 + t * (0.4 + r * 3);
        const bend = Math.sin(t * 7 + i) * 0.35;
        c.beginPath();
        c.moveTo(0, 0);
        c.quadraticCurveTo(Math.cos(a + bend) * 14, Math.sin(a + bend) * 14, Math.cos(a) * 26, Math.sin(a) * 26);
        c.stroke();
      }
      c.fillStyle = '#753322';
      c.beginPath(); c.arc(0, 0, 6.5, 0, Math.PI * 2); c.fill();
      break;
    }
    case 'porcelain-crab':
    case 'shore-crab': {
      const scuttle = Math.sin(t * (6 + r * 18)) * 3;
      c.fillStyle = cr.color;
      c.strokeStyle = cr.color; c.lineWidth = 2.5;
      for (const s of [-1, 1]) {
        for (const dy of [-5, 0, 5]) {
          c.beginPath(); c.moveTo(s * 10, dy); c.lineTo(s * 18, dy + 4 + scuttle * s); c.stroke();
        }
        // Front pincers
        c.beginPath(); c.arc(s * 13, -10 - r * 3, 4.5, 0, Math.PI * 2); c.fill();
      }
      c.beginPath(); c.ellipse(0, 0, 12, 9.5, 0, 0, Math.PI * 2); c.fill();
      if (cr.id === 'shore-crab') {
        c.strokeStyle = '#d4e8b5'; c.lineWidth = 1.6;
        c.beginPath(); c.moveTo(-7, -2); c.lineTo(7, -2); c.moveTo(-6, 3); c.lineTo(6, 3); c.stroke();
      }
      c.fillStyle = '#141e29';
      c.beginPath(); c.arc(-4, -8, 1.8, 0, Math.PI * 2); c.arc(4, -8, 1.8, 0, Math.PI * 2); c.fill();
      break;
    }
    case 'sea-urchin': {
      c.strokeStyle = '#6a2ca8'; c.lineWidth = 2.2;
      for (let i = 0; i < 18; i++) {
        const a = (i / 18) * Math.PI * 2 + Math.sin(t * (3 + r * 12) + i) * 0.08;
        c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * 19, Math.sin(a) * 19); c.stroke();
      }
      c.fillStyle = '#471a75';
      c.beginPath(); c.arc(0, 0, 9.5, 0, Math.PI * 2); c.fill();
      break;
    }
    case 'abalone': {
      c.fillStyle = '#854c43';
      c.beginPath(); c.ellipse(0, 0, 19, 13, -0.15, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#c49aa8';
      c.beginPath(); c.ellipse(-3, -1, 13, 8, -0.15, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#1b2c36';
      for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(-6 + i * 5, 5 - i * 1.1, 1.5, 0, Math.PI * 2); c.fill(); }
      break;
    }
    case 'barnacle': {
      for (const [bx, by, br] of [[-10, 3, 7], [2, -4, 8.5], [11, 5, 6.5]]) {
        c.fillStyle = '#dfe6ea';
        c.beginPath(); c.arc(bx, by, br, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#5d6b75';
        c.beginPath(); c.arc(bx, by, br * 0.45, 0, Math.PI * 2); c.fill();
        if (water > 0.35 && r < 0.3) {
          c.strokeStyle = '#ffd27a'; c.lineWidth = 1.4;
          const sw = Math.sin(t * 6 + bx) * 4;
          c.beginPath(); c.moveTo(bx, by); c.lineTo(bx + sw, by - 9); c.moveTo(bx, by); c.lineTo(bx + sw + 3, by - 7); c.stroke();
        }
      }
      break;
    }
    case 'limpet': {
      c.fillStyle = '#a8967c';
      c.beginPath(); c.ellipse(0, 0, 14, 10.5, 0, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#6e5e49'; c.lineWidth = 1.4;
      for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * 13, Math.sin(a) * 9.5); c.stroke(); }
      c.fillStyle = '#332b22'; c.beginPath(); c.arc(0, 0, 2.3, 0, Math.PI * 2); c.fill();
      break;
    }
    case 'mussel': {
      for (const [mx, my, ang] of [[-8, 3, -0.4], [2, -3, 0.2], [9, 5, 0.6]]) {
        c.save(); c.translate(mx, my); c.rotate(ang);
        c.fillStyle = '#243c66';
        c.beginPath(); c.ellipse(0, 0, 12, 6, 0, 0, Math.PI * 2); c.fill();
        c.strokeStyle = '#6f92cc'; c.lineWidth = 1.2;
        c.beginPath(); c.arc(-2, 0, 6, -0.9, 0.9); c.stroke();
        c.restore();
      }
      break;
    }
    case 'blenny':
    case 'sculpin': {
      c.scale(dir, 1);
      const wag = Math.sin(t * (9 + r * 14)) * 5;
      c.fillStyle = cr.color;
      c.beginPath(); c.moveTo(-14, 0); c.lineTo(-24, -7 + wag); c.lineTo(-24, 7 + wag); c.closePath(); c.fill();
      c.beginPath(); c.ellipse(0, 0, 16, 7.5, 0, 0, Math.PI * 2); c.fill();
      // Frilly dorsal fin
      c.fillStyle = cr.id === 'blenny' ? '#a6cc72' : '#8cb8c4';
      c.beginPath(); c.ellipse(-2, -8, 12, 3.5, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#fff'; c.beginPath(); c.arc(10, -2, 3, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#141e29'; c.beginPath(); c.arc(11, -2, 1.6, 0, Math.PI * 2); c.fill();
      break;
    }
    case 'shore-shrimp': {
      c.scale(dir, 1);
      c.fillStyle = 'rgba(248, 196, 212, 0.85)';
      c.beginPath(); c.ellipse(0, 0, 15, 5, -0.1, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#fff0f5'; c.lineWidth = 1.3;
      c.beginPath(); c.moveTo(13, -1); c.quadraticCurveTo(22, -8, 28, -4); c.moveTo(13, 1); c.quadraticCurveTo(22, 6, 27, 4); c.stroke();
      c.fillStyle = '#16202e'; c.beginPath(); c.arc(12, -2, 1.7, 0, Math.PI * 2); c.fill();
      break;
    }
    case 'pipefish': {
      c.scale(dir, 1);
      c.strokeStyle = '#4fb37c'; c.lineWidth = 5; c.lineCap = 'round';
      c.beginPath();
      c.moveTo(-24, Math.sin(t * 5) * 4);
      c.quadraticCurveTo(0, Math.sin(t * 5 + 1.5) * 3, 22, 0);
      c.stroke();
      c.fillStyle = '#b4f5cf'; c.fillRect(16, -2, 10, 3);
      c.fillStyle = '#142029'; c.beginPath(); c.arc(15, -1, 1.6, 0, Math.PI * 2); c.fill();
      break;
    }
    case 'moon-jelly': {
      const pulse = Math.sin(t * (3.5 + r * 6)) * 3;
      c.fillStyle = 'rgba(195, 228, 255, 0.72)';
      c.beginPath(); c.arc(0, -2, 15 + pulse * 0.5, Math.PI, 0); c.closePath(); c.fill();
      c.strokeStyle = '#ffd9f0'; c.lineWidth = 1.6;
      for (const ox of [-4, 4]) { c.beginPath(); c.arc(ox, -6, 2.5, 0, Math.PI * 2); c.stroke(); }
      c.strokeStyle = 'rgba(210, 236, 255, 0.75)'; c.lineWidth = 1.5;
      for (let i = -8; i <= 8; i += 4) { c.beginPath(); c.moveTo(i, -2); c.quadraticCurveTo(i + pulse, 8, i - pulse * 0.5, 16); c.stroke(); }
      break;
    }
  }
  c.restore();
}
