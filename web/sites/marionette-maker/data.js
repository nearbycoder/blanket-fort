// Toy Robot Factory data: 12 heads, 12 bodies, 12 arms, 12 legs, 12 hats, 18 paints, 24 chest gauges, 8 dances.

export const HEADS = [
  { id: 'box-tv', name: 'Retro TV' },
  { id: 'dome', name: 'Dome Helmet' },
  { id: 'binoc', name: 'Twin Binoculars' },
  { id: 'cat-tin', name: 'Cat-Ear Tin' },
  { id: 'cyclops', name: 'Cyclops Lens' },
  { id: 'cardboard', name: 'Cardboard Box' },
  { id: 'knight', name: 'Tin Knight' },
  { id: 'toaster', name: 'Pop Toaster' },
  { id: 'radar', name: 'Radar Head' },
  { id: 'owl', name: 'Owl Goggles' },
  { id: 'monitor', name: 'Smiley Screen' },
  { id: 'visor', name: 'Space Visor' },
];

export const BODIES = [
  { id: 'tin-box', name: 'Riveted Tin' },
  { id: 'kettle', name: 'Round Kettle' },
  { id: 'parcel', name: 'Cardboard Parcel' },
  { id: 'ribs', name: 'Accordion Ribs' },
  { id: 'radio', name: 'Retro Radio' },
  { id: 'barrel', name: 'Honey Barrel' },
  { id: 'rocket', name: 'Rocket Hull' },
  { id: 'clock', name: 'Clock Case' },
  { id: 'chest', name: 'Treasure Chest' },
  { id: 'cassette', name: 'Cassette Deck' },
  { id: 'boiler', name: 'Steam Boiler' },
  { id: 'shield', name: 'Star Shield' },
];

export const ARMS = [
  { id: 'springs', name: 'Spring Coils' },
  { id: 'claws', name: 'Clacky Claws' },
  { id: 'tubes', name: 'Cardboard Tubes' },
  { id: 'accordion', name: 'Accordions' },
  { id: 'magnets', name: 'Magnet Hands' },
  { id: 'wrench', name: 'Wrench Arms' },
  { id: 'propeller', name: 'Propellers' },
  { id: 'brushes', name: 'Paintbrushes' },
  { id: 'plungers', name: 'Plungers' },
  { id: 'wands', name: 'Bubble Wands' },
  { id: 'drums', name: 'Drumsticks' },
  { id: 'clamps', name: 'Tin Clamps' },
];

export const LEGS = [
  { id: 'stompers', name: 'Tin Stompers' },
  { id: 'treads', name: 'Tank Treads' },
  { id: 'unicycle', name: 'Unicycle' },
  { id: 'skates', name: 'Roller Skates' },
  { id: 'springs', name: 'Bouncy Springs' },
  { id: 'spider', name: 'Spider Struts' },
  { id: 'thrusters', name: 'Rocket Jets' },
  { id: 'windup', name: 'Wind-Up Feet' },
  { id: 'flippers', name: 'Duck Flippers' },
  { id: 'skateboard', name: 'Skateboard' },
  { id: 'triwheels', name: 'Tri-Wheels' },
  { id: 'stilts', name: 'Tall Stilts' },
];

export const HATS = [
  { id: 'coil', name: 'Coil Antenna' },
  { id: 'prop-cap', name: 'Propeller Cap' },
  { id: 'lightning', name: 'Lightning Rod' },
  { id: 'dish', name: 'Satellite Dish' },
  { id: 'party', name: 'Party Hat' },
  { id: 'wizard', name: 'Star Cone' },
  { id: 'crown', name: 'Tin Crown' },
  { id: 'tophat', name: 'Top Hat' },
  { id: 'bunny', name: 'Bunny Ears' },
  { id: 'bulb', name: 'Idea Bulb' },
  { id: 'beacon', name: 'Spin Beacon' },
  { id: 'sprout', name: 'Leaf Sprout' },
];

// 18 Paint Finishes (solids, cardboard, metals & patterns!)
export const PAINTS = [
  { id: 'tin-red', name: 'Tin Red', c1: '#e65045', c2: '#b32820', hi: '#ff9c94', pat: 'solid' },
  { id: 'cobalt', name: 'Cobalt Toy', c1: '#3b7be0', c2: '#1d4799', hi: '#9cc4ff', pat: 'solid' },
  { id: 'mint', name: 'Mint Enamel', c1: '#42c49e', c2: '#1d7d63', hi: '#a8f5dc', pat: 'solid' },
  { id: 'sunny', name: 'Sunny Yellow', c1: '#f5c236', c2: '#bf870c', hi: '#fff1a6', pat: 'solid' },
  { id: 'tangerine', name: 'Tangerine', c1: '#f0783c', c2: '#ad4111', hi: '#ffc09e', pat: 'solid' },
  { id: 'kraft', name: 'Cardboard', c1: '#cfa16d', c2: '#9c7040', hi: '#ebd0ac', pat: 'cardboard' },
  { id: 'steel', name: 'Brushed Steel', c1: '#a8b8c9', c2: '#68798c', hi: '#e6f0fa', pat: 'metal' },
  { id: 'brass', name: 'Brass Steam', c1: '#d9a441', c2: '#8f6014', hi: '#ffe9a3', pat: 'metal' },
  { id: 'copper', name: 'Copper Penny', c1: '#cc7247', c2: '#80391b', hi: '#f7ba9c', pat: 'metal' },
  { id: 'pink', name: 'Bubblegum', c1: '#f272a8', c2: '#ad346a', hi: '#ffc7df', pat: 'solid' },
  { id: 'lavender', name: 'Lavender', c1: '#9c7ae6', c2: '#5c3c9e', hi: '#dfccff', pat: 'solid' },
  { id: 'forest', name: 'Forest Tin', c1: '#469e5c', c2: '#225e32', hi: '#a3e8b4', pat: 'solid' },
  { id: 'polka', name: 'Polka Tin', c1: '#3f9fdc', c2: '#1c5f94', hi: '#ffd659', pat: 'polka' },
  { id: 'hazard', name: 'Caution Stripes', c1: '#f5c236', c2: '#262b36', hi: '#fff2a6', pat: 'stripes' },
  { id: 'starry', name: 'Starry Space', c1: '#28336e', c2: '#141942', hi: '#ffe57f', pat: 'stars' },
  { id: 'checker', name: 'Checkerboard', c1: '#e64c4c', c2: '#fff6e6', hi: '#ffadad', pat: 'checker' },
  { id: 'rainbow', name: 'Rainbow Panel', c1: '#ff6b6b', c2: '#4cc9f0', hi: '#ffe169', pat: 'rainbow' },
  { id: 'slate', name: 'Chalkboard', c1: '#3b4554', c2: '#212730', hi: '#8ca1bd', pat: 'solid' },
];
export const PAINT_MAP = Object.fromEntries(PAINTS.map((p) => [p.id, p]));

// 24 Chest Gauges & Stickers
export const GAUGES = [
  { id: 'dial', name: 'Pressure Dial' },
  { id: 'heart', name: 'Heart Meter' },
  { id: 'eq', name: 'Music Bars' },
  { id: 'radar', name: 'Radar Ping' },
  { id: 'battery', name: 'Full Battery' },
  { id: 'gear', name: 'Spin Gear' },
  { id: 'rainbow', name: 'Rainbow Arc' },
  { id: 'bolt', name: 'Power Bolt' },
  { id: 'tape', name: 'Cassette' },
  { id: 'star', name: 'Gold Star' },
  { id: 'compass', name: 'Compass' },
  { id: 'clock', name: 'Clock Face' },
  { id: 'smile', name: 'Pixel Smile' },
  { id: 'note', name: 'Music Note' },
  { id: 'rocket', name: 'Rocket Decal' },
  { id: 'paw', name: 'Bunny Paw' },
  { id: 'crown', name: 'Crown Crest' },
  { id: 'anchor', name: 'Anchor' },
  { id: 'sun', name: 'Sunburst' },
  { id: 'moon', name: 'Moon Phase' },
  { id: 'thermo', name: 'Warmth Gauge' },
  { id: 'switches', name: '3 Switches' },
  { id: 'wave', name: 'Sound Wave' },
  { id: 'shield', name: 'Fort Shield' },
];
export const GAUGE_MAP = Object.fromEntries(GAUGES.map((g) => [g.id, g]));

// 8 Silly Dance Moves
export const DANCES = [
  { id: 'idle', name: 'Standing Ready' },
  { id: 'march', name: 'Robot March' },
  { id: 'boogie', name: 'Spring Boogie' },
  { id: 'spin', name: 'Spin Cycle' },
  { id: 'disco', name: 'Disco Point' },
  { id: 'wiggle', name: 'Tippy-Toe Wiggle' },
  { id: 'hover', name: 'Rocket Hover' },
  { id: 'flop', name: 'Silly Jazz Flop' },
  { id: 'moonwalk', name: 'Moonwalk Glide' },
];

export const SPEECH_CHIPS = [
  'BEEP BOOP! HELLO FRIEND!',
  'TIME FOR BISCUITS!',
  'DANCING MODE: 100%!',
  'I AM MADE OF TIN AND JOY!',
  'WHIRR CLANK SPARKLE!',
  'BLANKET FORT INSPECTOR!',
];

// Procedural paint pattern helper
const paintCache = new Map();
export function paintPattern(ctx, paintId) {
  const p = PAINT_MAP[paintId] ?? PAINTS[0];
  let tile = paintCache.get(p.id);
  if (!tile) {
    tile = document.createElement('canvas');
    tile.width = 48; tile.height = 48;
    const g = tile.getContext('2d');
    const gr = g.createLinearGradient(0, 0, 48, 48);
    gr.addColorStop(0, p.hi);
    gr.addColorStop(0.35, p.c1);
    gr.addColorStop(1, p.c2);
    g.fillStyle = gr;
    g.fillRect(0, 0, 48, 48);

    if (p.pat === 'cardboard') {
      g.strokeStyle = 'rgba(110,70,25,0.22)';
      g.lineWidth = 2;
      for (let y = 3; y < 48; y += 6) {
        g.beginPath(); g.moveTo(0, y); g.lineTo(48, y); g.stroke();
      }
    } else if (p.pat === 'metal') {
      g.strokeStyle = 'rgba(255,255,255,0.2)';
      g.lineWidth = 1;
      for (let y = 2; y < 48; y += 4) {
        g.beginPath(); g.moveTo(0, y); g.lineTo(48, y); g.stroke();
      }
    } else if (p.pat === 'polka') {
      g.fillStyle = p.hi;
      for (const [x, y] of [[12, 12], [36, 12], [24, 24], [12, 36], [36, 36]]) {
        g.beginPath(); g.arc(x, y, 5, 0, Math.PI * 2); g.fill();
      }
    } else if (p.pat === 'stripes') {
      g.fillStyle = p.c1; g.fillRect(0, 0, 48, 48);
      g.fillStyle = p.c2;
      for (let i = -48; i < 96; i += 24) {
        g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 12, 0); g.lineTo(i - 36, 48); g.lineTo(i - 48, 48); g.fill();
      }
    } else if (p.pat === 'stars') {
      g.fillStyle = p.hi;
      for (const [x, y, r] of [[12, 14, 4.5], [36, 10, 3.5], [28, 34, 5], [10, 38, 3]]) {
        g.beginPath();
        for (let i = 0; i < 10; i++) {
          const a = i * Math.PI / 5 - Math.PI / 2;
          const rad = i % 2 === 0 ? r : r * 0.45;
          if (i === 0) g.moveTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad);
          else g.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad);
        }
        g.fill();
      }
    } else if (p.pat === 'checker') {
      g.fillStyle = p.c2; g.fillRect(0, 0, 48, 48);
      g.fillStyle = p.c1;
      for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) if ((r + c) % 2 === 0) g.fillRect(c * 12, r * 12, 12, 12);
    } else if (p.pat === 'rainbow') {
      const cols = ['#ff595e', '#ff924c', '#ffca3a', '#48bf84', '#4cc9f0', '#9b6bf2'];
      cols.forEach((col, i) => { g.fillStyle = col; g.fillRect(0, i * 8, 48, 8); });
    }
    paintCache.set(p.id, tile);
  }
  return ctx.createPattern(tile, 'repeat');
}

// Draw any of the 24 chest gauges/stickers centered at (0,0) with half-size s
export function drawGauge(ctx, gaugeId, s = 22, t = 0) {
  ctx.save();
  // Enamel gauge backing plate
  ctx.fillStyle = '#182433';
  ctx.strokeStyle = '#d9e6f5';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.roundRect(-s, -s * 0.82, s * 2, s * 1.64, 7);
  ctx.fill();
  ctx.stroke();

  switch (gaugeId) {
    case 'dial': {
      ctx.fillStyle = '#fff9e6';
      ctx.beginPath(); ctx.arc(0, 0, s * 0.66, 0, Math.PI * 2); ctx.fill();
      const ang = -Math.PI * 0.75 + (Math.sin(t * 2.4) * 0.5 + 0.5) * Math.PI * 1.2;
      ctx.strokeStyle = '#e63946'; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(ang) * s * 0.52, Math.sin(ang) * s * 0.52); ctx.stroke();
      ctx.fillStyle = '#222'; ctx.beginPath(); ctx.arc(0, 0, 3, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case 'heart': {
      const pulse = 1 + Math.sin(t * 5) * 0.08;
      ctx.scale(pulse, pulse);
      ctx.fillStyle = '#ff4d79';
      ctx.beginPath();
      ctx.moveTo(0, s * 0.52);
      ctx.bezierCurveTo(-s * 0.85, 0, -s * 0.7, -s * 0.65, 0, -s * 0.18);
      ctx.bezierCurveTo(s * 0.7, -s * 0.65, s * 0.85, 0, 0, s * 0.52);
      ctx.fill();
      break;
    }
    case 'eq': {
      const cols = ['#54f0b4', '#ffd23f', '#ff6b6b', '#4cc9f0'];
      for (let i = 0; i < 4; i++) {
        const h = (0.35 + 0.55 * Math.abs(Math.sin(t * 4 + i * 1.1))) * s * 1.1;
        ctx.fillStyle = cols[i];
        ctx.fillRect(-s * 0.72 + i * s * 0.38, s * 0.55 - h, s * 0.28, h);
      }
      break;
    }
    case 'radar': {
      ctx.strokeStyle = '#48e898'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(0, 0, s * 0.6, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(t * 2.5) * s * 0.6, Math.sin(t * 2.5) * s * 0.6); ctx.stroke();
      ctx.fillStyle = '#9effc8';
      ctx.beginPath(); ctx.arc(s * 0.25, -s * 0.22, 2.5, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case 'battery': {
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 2;
      ctx.strokeRect(-s * 0.65, -s * 0.38, s * 1.2, s * 0.76);
      ctx.fillStyle = '#fff'; ctx.fillRect(s * 0.56, -s * 0.16, s * 0.14, s * 0.32);
      ctx.fillStyle = '#54f08a';
      ctx.fillRect(-s * 0.55, -s * 0.28, s * 0.98, s * 0.56);
      break;
    }
    case 'gear': {
      ctx.rotate(t * 1.8);
      ctx.fillStyle = '#ffd259';
      ctx.beginPath();
      for (let i = 0; i < 16; i++) {
        const a = i * Math.PI / 8;
        const r = i % 2 === 0 ? s * 0.66 : s * 0.46;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r); else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#182433'; ctx.beginPath(); ctx.arc(0, 0, s * 0.22, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case 'rainbow': {
      for (const [r, c] of [[0.65, '#ff595e'], [0.48, '#ffca3a'], [0.31, '#4cc9f0']]) {
        ctx.strokeStyle = c; ctx.lineWidth = s * 0.17;
        ctx.beginPath(); ctx.arc(0, s * 0.32, s * r, Math.PI, 0); ctx.stroke();
      }
      break;
    }
    case 'bolt': {
      ctx.fillStyle = '#ffe159';
      ctx.beginPath();
      ctx.moveTo(s * 0.15, -s * 0.65); ctx.lineTo(-s * 0.38, s * 0.08); ctx.lineTo(s * 0.02, s * 0.08);
      ctx.lineTo(-s * 0.15, s * 0.65); ctx.lineTo(s * 0.38, -s * 0.08); ctx.lineTo(-s * 0.02, -s * 0.08);
      ctx.closePath(); ctx.fill();
      break;
    }
    case 'star': {
      ctx.fillStyle = '#ffd23f';
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = i * Math.PI / 5 - Math.PI / 2;
        const r = i % 2 === 0 ? s * 0.66 : s * 0.3;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r); else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath(); ctx.fill();
      break;
    }
    case 'smile': {
      ctx.fillStyle = '#54f0b4';
      ctx.fillRect(-s * 0.42, -s * 0.32, s * 0.22, s * 0.22);
      ctx.fillRect(s * 0.2, -s * 0.32, s * 0.22, s * 0.22);
      ctx.strokeStyle = '#54f0b4'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(0, 0, s * 0.4, 0.2, Math.PI - 0.2); ctx.stroke();
      break;
    }
    case 'switches': {
      const cols = ['#ff595e', '#ffd23f', '#4cc9f0'];
      for (let i = -1; i <= 1; i++) {
        ctx.fillStyle = cols[i + 1];
        ctx.beginPath(); ctx.roundRect(i * s * 0.52 - 5, -s * 0.42, 10, s * 0.84, 4); ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(i * s * 0.52, (i === 0 ? 1 : -1) * s * 0.18, 4, 0, Math.PI * 2); ctx.fill();
      }
      break;
    }
    case 'wave': {
      ctx.strokeStyle = '#69e8ff'; ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let x = -s * 0.72; x <= s * 0.72; x += 3) {
        const y = Math.sin(x * 0.28 + t * 5) * s * 0.36;
        if (x === -s * 0.72) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      break;
    }
    default: {
      // Crisp custom icon for the remaining 12 decals/stickers
      const colors = {
        tape: '#ff9f43', compass: '#4cc9f0', clock: '#fff2cc', note: '#ff85b3',
        rocket: '#ff595e', paw: '#ffd1dc', crown: '#ffd23f', anchor: '#8ce6ff',
        sun: '#ffd23f', moon: '#c4b5ff', thermo: '#ff6b6b', shield: '#48bf84',
      };
      ctx.fillStyle = colors[gaugeId] ?? '#ffd259';
      if (gaugeId === 'crown') {
        ctx.beginPath(); ctx.moveTo(-s * 0.55, s * 0.35); ctx.lineTo(-s * 0.6, -s * 0.3); ctx.lineTo(-s * 0.2, 0); ctx.lineTo(0, -s * 0.45); ctx.lineTo(s * 0.2, 0); ctx.lineTo(s * 0.6, -s * 0.3); ctx.lineTo(s * 0.55, s * 0.35); ctx.fill();
      } else if (gaugeId === 'moon') {
        ctx.beginPath(); ctx.arc(0, 0, s * 0.52, 0.3, Math.PI * 1.75); ctx.arc(s * 0.24, -s * 0.08, s * 0.4, Math.PI * 1.6, 0.4, true); ctx.fill();
      } else if (gaugeId === 'shield') {
        ctx.beginPath(); ctx.moveTo(-s * 0.5, -s * 0.48); ctx.lineTo(s * 0.5, -s * 0.48); ctx.lineTo(s * 0.45, s * 0.12); ctx.lineTo(0, s * 0.58); ctx.lineTo(-s * 0.45, s * 0.12); ctx.closePath(); ctx.fill();
      } else if (gaugeId === 'tape') {
        ctx.fillRect(-s * 0.65, -s * 0.4, s * 1.3, s * 0.8);
        ctx.fillStyle = '#182433'; ctx.beginPath(); ctx.arc(-s * 0.26, 0, s * 0.18, 0, Math.PI * 2); ctx.arc(s * 0.26, 0, s * 0.18, 0, Math.PI * 2); ctx.fill();
      } else if (gaugeId === 'paw') {
        ctx.beginPath(); ctx.arc(0, s * 0.16, s * 0.3, 0, Math.PI * 2); ctx.fill();
        for (const [px, py] of [[-0.36, -0.18], [-0.12, -0.35], [0.12, -0.35], [0.36, -0.18]]) {
          ctx.beginPath(); ctx.arc(px * s, py * s, s * 0.14, 0, Math.PI * 2); ctx.fill();
        }
      } else if (gaugeId === 'note') {
        ctx.beginPath(); ctx.arc(-s * 0.2, s * 0.3, s * 0.22, 0, Math.PI * 2); ctx.fill();
        ctx.fillRect(-s * 0.04, -s * 0.48, s * 0.14, s * 0.78);
        ctx.fillRect(-s * 0.04, -s * 0.48, s * 0.45, s * 0.18);
      } else if (gaugeId === 'rocket') {
        ctx.beginPath(); ctx.moveTo(0, -s * 0.58); ctx.quadraticCurveTo(s * 0.4, 0, s * 0.3, s * 0.45); ctx.lineTo(-s * 0.3, s * 0.45); ctx.quadraticCurveTo(-s * 0.4, 0, 0, -s * 0.58); ctx.fill();
      } else if (gaugeId === 'clock' || gaugeId === 'compass') {
        ctx.beginPath(); ctx.arc(0, 0, s * 0.56, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#182433'; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -s * 0.36); ctx.moveTo(0, 0); ctx.lineTo(s * 0.3, 0); ctx.stroke();
      } else {
        ctx.beginPath(); ctx.arc(0, 0, s * 0.48, 0, Math.PI * 2); ctx.fill();
      }
      break;
    }
  }
  ctx.restore();
}
