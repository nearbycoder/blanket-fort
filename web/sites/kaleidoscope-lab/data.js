// Kaleidoscope Studio data: 36 shimmering charms, 8 jewel-box presets & backlights.

export const CHARM_GROUPS = [
  { id: 'all', name: 'All (36)' },
  { id: 'gem', name: 'Gems' },
  { id: 'sequin', name: 'Sequins' },
  { id: 'seaglass', name: 'Sea Glass' },
  { id: 'petal', name: 'Petals' },
  { id: 'brass', name: 'Brass & Pearls' },
  { id: 'shell', name: 'Shells & Beads' },
];

export const CHARMS = [
  // 6 Gems
  { id: 'ruby-gem', name: 'Ruby Gem', group: 'gem', shape: 'gem', c: '#e62e59', hi: '#ff9eb5', r: 15, alpha: 0.9 },
  { id: 'sapphire-gem', name: 'Sapphire', group: 'gem', shape: 'diamond', c: '#2968e6', hi: '#99c4ff', r: 15, alpha: 0.9 },
  { id: 'emerald-gem', name: 'Emerald', group: 'gem', shape: 'hex', c: '#1eb874', hi: '#94f5c7', r: 15, alpha: 0.88 },
  { id: 'amethyst-gem', name: 'Amethyst', group: 'gem', shape: 'gem', c: '#9b4ee8', hi: '#e3baff', r: 15, alpha: 0.9 },
  { id: 'topaz-gem', name: 'Amber Topaz', group: 'gem', shape: 'diamond', c: '#f29f24', hi: '#ffe994', r: 15, alpha: 0.9 },
  { id: 'prism-gem', name: 'Crystal Prism', group: 'gem', shape: 'prism', c: '#78e6ff', hi: '#ffffff', r: 16, alpha: 0.82 },

  // 6 Star Sequins
  { id: 'gold-star', name: 'Gold Star', group: 'sequin', shape: 'star5', c: '#ffd23f', hi: '#fff7ba', r: 14, alpha: 0.95 },
  { id: 'pink-star', name: 'Rose Sequin', group: 'sequin', shape: 'star5', c: '#ff6ba9', hi: '#ffc9e2', r: 13, alpha: 0.95 },
  { id: 'cyan-burst', name: 'Sparkle Star', group: 'sequin', shape: 'star8', c: '#3ce0f0', hi: '#d6fcff', r: 14, alpha: 0.92 },
  { id: 'violet-moon', name: 'Crescent', group: 'sequin', shape: 'moon', c: '#c48cff', hi: '#f2e0ff', r: 14, alpha: 0.95 },
  { id: 'ruby-heart', name: 'Heart Sequin', group: 'sequin', shape: 'heart', c: '#ff426b', hi: '#ffb3c4', r: 13, alpha: 0.94 },
  { id: 'mint-spark', name: 'Mint Burst', group: 'sequin', shape: 'star8', c: '#54f0b4', hi: '#d4ffed', r: 13, alpha: 0.92 },

  // 6 Sea Glass
  { id: 'sea-aqua', name: 'Aqua Glass', group: 'seaglass', shape: 'seaglass', c: '#48c9d9', hi: '#c2f7ff', r: 17, alpha: 0.72 },
  { id: 'sea-teal', name: 'Lagoon Glass', group: 'seaglass', shape: 'seaglass', c: '#1c9c94', hi: '#9cf0ea', r: 16, alpha: 0.72 },
  { id: 'sea-cobalt', name: 'Cobalt Glass', group: 'seaglass', shape: 'seaglass', c: '#3362cc', hi: '#a3c2ff', r: 16, alpha: 0.72 },
  { id: 'sea-frost', name: 'Frost Glass', group: 'seaglass', shape: 'seaglass', c: '#dceeff', hi: '#ffffff', r: 15, alpha: 0.68 },
  { id: 'sea-lime', name: 'Seafoam Lime', group: 'seaglass', shape: 'seaglass', c: '#7ee089', hi: '#dbffde', r: 16, alpha: 0.72 },
  { id: 'sea-amber', name: 'Honey Glass', group: 'seaglass', shape: 'seaglass', c: '#f0b64a', hi: '#fff0bd', r: 16, alpha: 0.74 },

  // 6 Pressed Petals
  { id: 'rose-petal', name: 'Rose Petal', group: 'petal', shape: 'petal', c: '#f25786', hi: '#ffc2d4', r: 16, alpha: 0.86 },
  { id: 'sun-petal', name: 'Daisy Petal', group: 'petal', shape: 'petal', c: '#ffe052', hi: '#fff8c4', r: 15, alpha: 0.88 },
  { id: 'lav-petal', name: 'Lilac Petal', group: 'petal', shape: 'petal', c: '#b382f5', hi: '#ebd6ff', r: 15, alpha: 0.86 },
  { id: 'peach-petal', name: 'Peach Blossom', group: 'petal', shape: 'petal', c: '#ff966b', hi: '#ffdbcc', r: 16, alpha: 0.86 },
  { id: 'leaf-charm', name: 'Fern Leaf', group: 'petal', shape: 'leaf', c: '#3ebd6c', hi: '#a8f0c0', r: 16, alpha: 0.88 },
  { id: 'clover-charm', name: 'Four-Leaf', group: 'petal', shape: 'clover', c: '#2aa66a', hi: '#9ef2c8', r: 15, alpha: 0.9 },

  // 6 Brass Buttons & Pearls
  { id: 'brass-btn', name: 'Brass Button', group: 'brass', shape: 'button', c: '#d99e36', hi: '#ffe599', r: 14, alpha: 0.98 },
  { id: 'copper-btn', name: 'Copper Button', group: 'brass', shape: 'button', c: '#c96f44', hi: '#f7b999', r: 14, alpha: 0.98 },
  { id: 'ivory-pearl', name: 'Ivory Pearl', group: 'brass', shape: 'pearl', c: '#fff6e8', hi: '#ffffff', r: 11, alpha: 0.98 },
  { id: 'pink-pearl', name: 'Blush Pearl', group: 'brass', shape: 'pearl', c: '#ffd1e3', hi: '#ffffff', r: 11, alpha: 0.98 },
  { id: 'sky-pearl', name: 'Moon Pearl', group: 'brass', shape: 'pearl', c: '#cde8ff', hi: '#ffffff', r: 11, alpha: 0.98 },
  { id: 'brass-gear', name: 'Mini Gear', group: 'brass', shape: 'gear', c: '#e0ad42', hi: '#fff0ad', r: 15, alpha: 0.96 },

  // 6 Tiny Shells & Glowing Beads
  { id: 'coral-shell', name: 'Scallop Shell', group: 'shell', shape: 'shell', c: '#ff9c8a', hi: '#ffe2db', r: 15, alpha: 0.95 },
  { id: 'pearl-shell', name: 'Opal Shell', group: 'shell', shape: 'shell', c: '#e8e4ff', hi: '#ffffff', r: 15, alpha: 0.95 },
  { id: 'glow-cyan', name: 'Glow Bead', group: 'shell', shape: 'bead', c: '#36f0ff', hi: '#e0fdff', r: 11, alpha: 0.92 },
  { id: 'glow-gold', name: 'Sun Bead', group: 'shell', shape: 'bead', c: '#ffcb3d', hi: '#fff8cf', r: 11, alpha: 0.92 },
  { id: 'glow-berry', name: 'Berry Bead', group: 'shell', shape: 'bead', c: '#ff4fa8', hi: '#ffd4ea', r: 11, alpha: 0.92 },
  { id: 'glow-lime', name: 'Firefly Bead', group: 'shell', shape: 'bead', c: '#9eff4a', hi: '#ecffd6', r: 11, alpha: 0.92 },
];
export const CHARM_MAP = Object.fromEntries(CHARMS.map((c) => [c.id, c]));

export const BACKLIGHTS = [
  { id: 'velvet', name: 'Midnight Velvet', bg: '#0c0821' },
  { id: 'navy', name: 'Deep Indigo', bg: '#0f1c42' },
  { id: 'plum', name: 'Twilight Plum', bg: '#260d38' },
  { id: 'emerald', name: 'Forest Velvet', bg: '#0b2621' },
  { id: 'ivory', name: 'Sunlit Opal', bg: '#f7eedd' },
];
export const BACKLIGHT_MAP = Object.fromEntries(BACKLIGHTS.map((b) => [b.id, b]));

// 8 Jewel-Box Presets
export const PRESETS = [
  {
    id: 'royal', name: 'Royal Crown', mirrors: 8, back: 'velvet',
    dots: ['#e62e59', '#2968e6', '#ffd23f', '#9b4ee8'],
    items: ['ruby-gem', 'ruby-gem', 'sapphire-gem', 'sapphire-gem', 'emerald-gem', 'amethyst-gem', 'topaz-gem', 'gold-star', 'gold-star', 'ivory-pearl', 'ivory-pearl', 'prism-gem', 'glow-gold'],
  },
  {
    id: 'cove', name: 'Sea Glass Cove', mirrors: 6, back: 'navy',
    dots: ['#48c9d9', '#1c9c94', '#ff9c8a', '#dceeff'],
    items: ['sea-aqua', 'sea-aqua', 'sea-teal', 'sea-teal', 'sea-cobalt', 'sea-frost', 'sea-lime', 'coral-shell', 'pearl-shell', 'sky-pearl', 'glow-cyan', 'cyan-burst', 'prism-gem'],
  },
  {
    id: 'meadow', name: 'Fairy Petals', mirrors: 8, back: 'emerald',
    dots: ['#f25786', '#ffe052', '#3ebd6c', '#b382f5'],
    items: ['rose-petal', 'rose-petal', 'sun-petal', 'sun-petal', 'lav-petal', 'peach-petal', 'leaf-charm', 'clover-charm', 'pink-pearl', 'glow-lime', 'gold-star', 'pink-star'],
  },
  {
    id: 'aurora', name: 'Midnight Aurora', mirrors: 12, back: 'velvet',
    dots: ['#3ce0f0', '#54f0b4', '#9b4ee8', '#c48cff'],
    items: ['cyan-burst', 'mint-spark', 'violet-moon', 'amethyst-gem', 'prism-gem', 'prism-gem', 'glow-cyan', 'glow-lime', 'sea-aqua', 'sapphire-gem', 'sky-pearl', 'gold-star'],
  },
  {
    id: 'autumn', name: 'Amber Treasure', mirrors: 6, back: 'plum',
    dots: ['#f29f24', '#c96f44', '#e62e59', '#ffd23f'],
    items: ['topaz-gem', 'topaz-gem', 'sea-amber', 'sea-amber', 'ruby-gem', 'peach-petal', 'brass-btn', 'copper-btn', 'brass-gear', 'gold-star', 'glow-gold', 'ivory-pearl'],
  },
  {
    id: 'candy', name: 'Candy Confetti', mirrors: 8, back: 'ivory',
    dots: ['#ff6ba9', '#3ce0f0', '#ffd23f', '#ff426b'],
    items: ['pink-star', 'ruby-heart', 'ruby-heart', 'cyan-burst', 'gold-star', 'mint-spark', 'glow-berry', 'glow-cyan', 'glow-gold', 'rose-petal', 'lav-petal', 'pink-pearl'],
  },
  {
    id: 'clockwork', name: 'Brass Clockwork', mirrors: 6, back: 'velvet',
    dots: ['#d99e36', '#c96f44', '#78e6ff', '#e0ad42'],
    items: ['brass-gear', 'brass-gear', 'brass-btn', 'brass-btn', 'copper-btn', 'topaz-gem', 'prism-gem', 'sapphire-gem', 'gold-star', 'ivory-pearl', 'glow-gold', 'ruby-gem'],
  },
  {
    id: 'starlight', name: 'Starlight Box', mirrors: 4, back: 'navy',
    dots: ['#ffd23f', '#c48cff', '#ff4fa8', '#36f0ff'],
    items: ['gold-star', 'gold-star', 'violet-moon', 'violet-moon', 'cyan-burst', 'pink-star', 'glow-gold', 'glow-cyan', 'glow-berry', 'prism-gem', 'amethyst-gem', 'sky-pearl'],
  },
];
export const PRESET_MAP = Object.fromEntries(PRESETS.map((p) => [p.id, p]));

// Draw a single charm centered at (0,0) with radius r
export function drawCharm(ctx, charm, r = charm.r) {
  ctx.save();
  ctx.globalAlpha = charm.alpha ?? 0.92;
  const g = ctx.createRadialGradient(-r * 0.28, -r * 0.28, r * 0.1, 0, 0, r * 1.15);
  g.addColorStop(0, charm.hi);
  g.addColorStop(0.55, charm.c);
  g.addColorStop(1, charm.c);
  ctx.fillStyle = g;

  switch (charm.shape) {
    case 'gem': {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const px = Math.cos(a) * r, py = Math.sin(a) * r * 0.85;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.65)';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.34)';
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const px = Math.cos(a) * r * 0.52, py = Math.sin(a) * r * 0.44;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'diamond': {
      ctx.beginPath();
      ctx.moveTo(0, -r * 1.15); ctx.lineTo(r * 0.82, 0); ctx.lineTo(0, r * 1.15); ctx.lineTo(-r * 0.82, 0);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.65)';
      ctx.lineWidth = 1.3;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -r * 1.15); ctx.lineTo(0, r * 1.15);
      ctx.moveTo(-r * 0.82, 0); ctx.lineTo(r * 0.82, 0);
      ctx.strokeStyle = 'rgba(255,255,255,0.35)';
      ctx.stroke();
      break;
    }
    case 'hex': {
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const px = Math.cos(a) * r, py = Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.6)';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      break;
    }
    case 'prism': {
      ctx.beginPath();
      ctx.moveTo(0, -r); ctx.lineTo(r * 0.95, r * 0.78); ctx.lineTo(-r * 0.95, r * 0.78);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.45); ctx.lineTo(r * 0.4, r * 0.45); ctx.lineTo(-r * 0.4, r * 0.45);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'star5':
    case 'star8': {
      const pts = charm.shape === 'star8' ? 8 : 5;
      ctx.beginPath();
      for (let i = 0; i < pts * 2; i++) {
        const a = (i * Math.PI) / pts - Math.PI / 2;
        const rad = i % 2 === 0 ? r * 1.12 : r * 0.46;
        if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
        else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
      }
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.75)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      break;
    }
    case 'moon': {
      ctx.beginPath();
      ctx.arc(0, 0, r, 0.35, Math.PI * 1.75);
      ctx.arc(r * 0.42, -r * 0.1, r * 0.78, Math.PI * 1.6, 0.5, true);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'heart': {
      ctx.beginPath();
      ctx.moveTo(0, r * 0.85);
      ctx.bezierCurveTo(-r * 1.2, r * 0.1, -r * 1.1, -r * 0.95, 0, -r * 0.3);
      ctx.bezierCurveTo(r * 1.1, -r * 0.95, r * 1.2, r * 0.1, 0, r * 0.85);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'seaglass': {
      ctx.beginPath();
      ctx.moveTo(-r * 0.85, -r * 0.25);
      ctx.quadraticCurveTo(-r * 0.3, -r * 0.95, r * 0.65, -r * 0.55);
      ctx.quadraticCurveTo(r * 1.1, 0.1 * r, r * 0.45, r * 0.78);
      ctx.quadraticCurveTo(-r * 0.45, r * 0.9, -r * 0.85, -r * 0.25);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.45)';
      ctx.lineWidth = 2;
      ctx.stroke();
      break;
    }
    case 'petal': {
      ctx.beginPath();
      ctx.moveTo(0, r * 0.9);
      ctx.bezierCurveTo(-r * 0.9, r * 0.2, -r * 0.75, -r * 0.95, 0, -r * 0.95);
      ctx.bezierCurveTo(r * 0.75, -r * 0.95, r * 0.9, r * 0.2, 0, r * 0.9);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'leaf': {
      ctx.beginPath();
      ctx.moveTo(0, -r * 1.05);
      ctx.quadraticCurveTo(r * 0.9, 0, 0, r * 1.05);
      ctx.quadraticCurveTo(-r * 0.9, 0, 0, -r * 1.05);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.5)';
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(0, -r * 0.8); ctx.lineTo(0, r * 0.8); ctx.stroke();
      break;
    }
    case 'clover': {
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2 + Math.PI / 4;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * r * 0.44, Math.sin(a) * r * 0.44, r * 0.46, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case 'button': {
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(80,45,10,0.45)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(0, 0, r * 0.76, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#3b2409';
      for (const [hx, hy] of [[-0.26, -0.26], [0.26, -0.26], [-0.26, 0.26], [0.26, 0.26]]) {
        ctx.beginPath(); ctx.arc(hx * r, hy * r, r * 0.12, 0, Math.PI * 2); ctx.fill();
      }
      break;
    }
    case 'gear': {
      ctx.beginPath();
      const teeth = 8;
      for (let i = 0; i < teeth * 2; i++) {
        const a = (i * Math.PI) / teeth;
        const rad = i % 2 === 0 ? r * 1.05 : r * 0.75;
        if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
        else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
      }
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(20,12,38,0.7)';
      ctx.beginPath(); ctx.arc(0, 0, r * 0.34, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case 'pearl': {
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      ctx.beginPath(); ctx.arc(-r * 0.3, -r * 0.32, r * 0.26, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case 'shell': {
      ctx.beginPath();
      ctx.moveTo(0, r * 0.85);
      ctx.arc(0, r * 0.15, r * 0.92, Math.PI * 1.12, -Math.PI * 0.12);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.55)';
      ctx.lineWidth = 1.2;
      for (const ang of [-0.6, -0.2, 0.2, 0.6]) {
        ctx.beginPath();
        ctx.moveTo(0, r * 0.8);
        ctx.lineTo(Math.sin(ang) * r * 0.85, -Math.cos(ang) * r * 0.65);
        ctx.stroke();
      }
      break;
    }
    case 'bead':
    default: {
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.8)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(-r * 0.28, -r * 0.28, r * 0.24, 0, Math.PI * 2); ctx.fill();
      break;
    }
  }
  ctx.restore();
}
