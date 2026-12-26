// Floating Bookshop shelves, 24 flying books, 12 whimsical tea visitors, and cover embossing art.

export const SHELVES = [
  { id: 'spells', name: 'Spells', glow: '#9d6bff', color: '#6b3ec9', hint: 'Charms, wands & sparkles' },
  { id: 'stars', name: 'Star Maps', glow: '#5ea8ff', color: '#2e5fa8', hint: 'Constellations, moons & comets' },
  { id: 'dragons', name: 'Dragon Recipes', glow: '#ff8a4c', color: '#c44d23', hint: 'Fire-cakes & toasted marshmallows' },
  { id: 'riddles', name: 'Fairy Riddles', glow: '#5ee39a', color: '#2b8a57', hint: 'Puzzles, clovers & secret doors' },
  { id: 'weather', name: 'Weather Lore', glow: '#4fdbe8', color: '#237e91', hint: 'Clouds, breezes & bottled rainbows' },
  { id: 'clockwork', name: 'Clockwork', glow: '#ffd166', color: '#b57c1f', hint: 'Gears, brass owls & wind-up keys' },
];

export const SHELF_MAP = Object.fromEntries(SHELVES.map((s) => [s.id, s]));

export const FLYING_BOOKS = [
  { id: 'b1', title: 'Gentle Glow-Lamp Charms', shelf: 'spells', clue: 'Lights up bedtime blankets with a whisper.' },
  { id: 'b2', title: 'How to Levitate a Teacup', shelf: 'spells', clue: 'Handy wand waves for floating cocoa.' },
  { id: 'b3', title: 'Pocket Sparkle Spells', shelf: 'spells', clue: 'Turns rainy afternoons golden.' },
  { id: 'b4', title: 'Singing Broomstick Manual', shelf: 'spells', clue: 'Hums while sweeping stardust.' },
  { id: 'b5', title: 'Atlas of Sleepy Moons', shelf: 'stars', clue: 'Charts seven silver craters and crescent trails.' },
  { id: 'b6', title: 'Comet Tail Navigation', shelf: 'stars', clue: 'Follow the bright blue streak past Orion.' },
  { id: 'b7', title: 'Secret Constellations of Owls', shelf: 'stars', clue: 'Connects midnight stars into feathered wings.' },
  { id: 'b8', title: 'Telescope Notes from Cloud Nine', shelf: 'stars', clue: 'Drawings of Saturn and ring-skipping moons.' },
  { id: 'b9', title: 'Ember-Toasted Scones', shelf: 'dragons', clue: 'Baked gently over a tiny dragon sneeze.' },
  { id: 'b10', title: 'Cinnamon Flame Soup', shelf: 'dragons', clue: 'Keeps scaly tummies warm all winter.' },
  { id: 'b11', title: '101 Marshmallow Roasts', shelf: 'dragons', clue: 'Crispy outside, gooey inside, zero singed whiskers.' },
  { id: 'b12', title: 'Volcano Berry Jam', shelf: 'dragons', clue: 'Bubbles cheerfully in a copper cauldron.' },
  { id: 'b13', title: 'The Acorn Door Riddle', shelf: 'riddles', clue: 'What opens without a key beneath an oak?' },
  { id: 'b14', title: 'Dewdrop Whispers', shelf: 'riddles', clue: 'Seven rhymes told by garden sprites.' },
  { id: 'b15', title: 'Map of Four-Leaf Clovers', shelf: 'riddles', clue: 'Clues hidden in mossy stone rings.' },
  { id: 'b16', title: 'The Laughing Mushroom Quiz', shelf: 'riddles', clue: 'Answer three riddles to cross the fern bridge.' },
  { id: 'b17', title: 'Bottling Summer Thunder', shelf: 'weather', clue: 'Notes on cumulus clouds and gentle drizzles.' },
  { id: 'b18', title: 'Why Rainbows Arch', shelf: 'weather', clue: 'Sunbeams playing leapfrog through mist.' },
  { id: 'b19', title: 'Whispering West Winds', shelf: 'weather', clue: 'Best breezes for flying paper kites.' },
  { id: 'b20', title: 'Snowflake Lace Patterns', shelf: 'weather', clue: 'Every six-sided crystal drawn in frost ink.' },
  { id: 'b21', title: 'Brass Gears & Tiny Springs', shelf: 'clockwork', clue: 'How to wind a pocket mechanical nightingale.' },
  { id: 'b22', title: 'The Tick-Tock Compass', shelf: 'clockwork', clue: 'Points to whichever pastry shop is open.' },
  { id: 'b23', title: 'Automaton Tea-Pourer', shelf: 'clockwork', clue: 'Cogwheel blueprints for polite brass hands.' },
  { id: 'b24', title: 'Pendulums & Chimes', shelf: 'clockwork', clue: 'Keeps every bell tower singing on the hour.' },
];

export const TEA_BASES = [
  { id: 'chamomile', name: 'Chamomile', color: '#f5d056' },
  { id: 'starmint', name: 'Star-Mint', color: '#69d9a4' },
  { id: 'lavender', name: 'Honey-Lavender', color: '#b48ce8' },
  { id: 'ginger', name: 'Spiced Ginger', color: '#e39049' },
];

export const TEA_SWEETS = [
  { id: 'honey', name: 'Clover Honey' },
  { id: 'moonsugar', name: 'Moon Sugar' },
  { id: 'maple', name: 'Maple Dew' },
];

export const TEA_GARNISH = [
  { id: 'cinnamon', name: 'Cinnamon Stick' },
  { id: 'anise', name: 'Star Anise' },
  { id: 'lemon', name: 'Lemon Curl' },
  { id: 'mallow', name: 'Cloud Mallow' },
];

export const VISITORS = [
  { id: 'owl', name: 'Professor Hoot', kind: 'Wizard Owl', color: '#8f6241', base: 'chamomile', sweet: 'honey', garnish: 'cinnamon', ask: 'A quiet Chamomile tea with Clover Honey and a Cinnamon Stick, please!' },
  { id: 'badger', name: 'Barnaby Badger', kind: 'Sleepy Badger', color: '#5c5e6e', base: 'lavender', sweet: 'honey', garnish: 'mallow', ask: 'Something drowsy: Honey-Lavender, Clover Honey, and a fluffy Cloud Mallow!' },
  { id: 'knight', name: 'Sir Lyra', kind: 'Star-Knight', color: '#4d77bd', base: 'starmint', sweet: 'moonsugar', garnish: 'anise', ask: 'Star-Mint tea sweetened with Moon Sugar and topped with Star Anise!' },
  { id: 'goblin', name: 'Pip the Goblin', kind: 'Tiny Goblin', color: '#5ea15c', base: 'ginger', sweet: 'maple', garnish: 'lemon', ask: 'Zippy Spiced Ginger with Maple Dew and a twist of Lemon Curl!' },
  { id: 'fox', name: 'Vesper', kind: 'Cloud Fox', color: '#db7a3d', base: 'chamomile', sweet: 'maple', garnish: 'mallow', ask: 'Warm Chamomile, a spoon of Maple Dew, and a Cloud Mallow to float on top!' },
  { id: 'mouse', name: 'Cogsworth', kind: 'Clockwork Mouse', color: '#b58d47', base: 'ginger', sweet: 'honey', garnish: 'cinnamon', ask: 'Spiced Ginger with Clover Honey and a Cinnamon Stick to keep my gears warm!' },
  { id: 'moth', name: 'Luna', kind: 'Moon Moth', color: '#9c7cd9', base: 'lavender', sweet: 'moonsugar', garnish: 'anise', ask: 'Honey-Lavender dusted with Moon Sugar and a Star Anise star!' },
  { id: 'troll', name: 'Bramble', kind: 'Moss Troll', color: '#4b8252', base: 'starmint', sweet: 'honey', garnish: 'lemon', ask: 'Refreshing Star-Mint with Clover Honey and a bright Lemon Curl!' },
  { id: 'dragon', name: 'Ember', kind: 'Pocket Dragon', color: '#d45342', base: 'ginger', sweet: 'moonsugar', garnish: 'mallow', ask: 'Toasty Spiced Ginger, Moon Sugar, and a Cloud Mallow I can lightly toast!' },
  { id: 'cat', name: 'Wick', kind: 'Lantern Cat', color: '#3e3d54', base: 'chamomile', sweet: 'moonsugar', garnish: 'anise', ask: 'Golden Chamomile with Moon Sugar and a fragrant Star Anise, purr-lease!' },
  { id: 'sprite', name: 'Blot', kind: 'Inkwell Sprite', color: '#3b649c', base: 'starmint', sweet: 'maple', garnish: 'cinnamon', ask: 'Cool Star-Mint, Maple Dew, and a Cinnamon Stick to stir my stories!' },
  { id: 'toad', name: 'Velvet', kind: 'Velvet Toad', color: '#6b9446', base: 'lavender', sweet: 'maple', garnish: 'lemon', ask: 'Honey-Lavender with Maple Dew and a cheerful Lemon Curl!' },
];

export const COVER_COLORS = [
  { id: 'plum', name: 'Royal Plum', hex: '#522c7a' },
  { id: 'midnight', name: 'Midnight', hex: '#1f3668' },
  { id: 'emerald', name: 'Forest', hex: '#1e5c45' },
  { id: 'crimson', name: 'Dragon Red', hex: '#8a2538' },
  { id: 'teal', name: 'Sea Glass', hex: '#1d5e6e' },
  { id: 'amber', name: 'Oak Amber', hex: '#8c4e1c' },
];

export const FOIL_COLORS = [
  { id: 'gold', name: 'Starlight Gold', hex: '#ffd566' },
  { id: 'silver', name: 'Moon Silver', hex: '#e2ecff' },
  { id: 'rose', name: 'Rose Copper', hex: '#ffb0c4' },
  { id: 'mint', name: 'Fairy Glow', hex: '#8ef5c4' },
];

export const EMBLEMS = [
  { id: 'star', name: 'Star Compass' },
  { id: 'moon', name: 'Crescent Owl' },
  { id: 'flame', name: 'Dragon Flame' },
  { id: 'cloud', name: 'Storm Cloud' },
  { id: 'gear', name: 'Clockwork Gear' },
  { id: 'fern', name: 'Fairy Fern' },
];

export function drawVisitorAvatar(c, visitor, x, y, r, t) {
  c.save();
  c.translate(x, y);
  const bob = Math.sin(t * 2.2) * 2.5;
  c.translate(0, bob);

  // Cozy cloak & shoulders
  c.fillStyle = visitor.color;
  c.strokeStyle = '#1b1130';
  c.lineWidth = 2.4;
  c.beginPath();
  c.ellipse(0, r * 0.82, r * 0.85, r * 0.55, 0, Math.PI, Math.PI * 2);
  c.fill(); c.stroke();

  // Head
  c.beginPath();
  c.arc(0, 0, r * 0.72, 0, Math.PI * 2);
  c.fill(); c.stroke();

  // Ears/hat detail by visitor
  if (visitor.id === 'owl') {
    // Wizard hat
    c.fillStyle = '#4a2b87';
    c.beginPath();
    c.moveTo(-r * 0.8, -r * 0.42); c.lineTo(0, -r * 1.45); c.lineTo(r * 0.8, -r * 0.42); c.closePath();
    c.fill(); c.stroke();
    c.fillStyle = '#ffd566';
    c.beginPath(); c.arc(0, -r * 0.86, 4, 0, 7); c.fill();
  } else if (visitor.id === 'knight') {
    c.fillStyle = '#ffd566';
    c.beginPath(); c.moveTo(-r * 0.65, -r * 0.45); c.lineTo(0, -r * 1.05); c.lineTo(r * 0.65, -r * 0.45); c.closePath(); c.fill();
  } else {
    // Cute ears
    c.fillStyle = visitor.color;
    c.beginPath();
    c.arc(-r * 0.52, -r * 0.55, r * 0.25, 0, 7);
    c.arc(r * 0.52, -r * 0.55, r * 0.25, 0, 7);
    c.fill(); c.stroke();
  }

  // Face cream patch & eyes
  c.fillStyle = '#fff5e4';
  c.beginPath(); c.ellipse(0, r * 0.14, r * 0.46, r * 0.34, 0, 0, 7); c.fill();
  c.fillStyle = '#1c1233';
  c.beginPath();
  c.arc(-r * 0.22, -r * 0.04, 3.6, 0, 7);
  c.arc(r * 0.22, -r * 0.04, 3.6, 0, 7);
  c.fill();
  c.fillStyle = '#fff';
  c.beginPath();
  c.arc(-r * 0.2, -r * 0.07, 1.3, 0, 7);
  c.arc(r * 0.24, -r * 0.07, 1.3, 0, 7);
  c.fill();
  // Smile
  c.strokeStyle = '#3b2416'; c.lineWidth = 2;
  c.beginPath(); c.arc(0, r * 0.14, r * 0.16, 0.2, Math.PI - 0.2); c.stroke();
  c.restore();
}

export function drawEmbossedCover(c, cfg, cx, cy, w, h) {
  c.save();
  c.translate(cx, cy);

  // Soft shadow
  c.fillStyle = 'rgba(12, 6, 28, 0.42)';
  c.beginPath();
  c.roundRect(-w / 2 + 8, -h / 2 + 10, w, h, 14);
  c.fill();

  // Pages edge on right
  c.fillStyle = '#f5e8cc';
  c.beginPath();
  c.roundRect(-w / 2 + 8, -h / 2 + 4, w - 4, h - 8, 10);
  c.fill();

  // Ribbon bookmark hanging at bottom
  c.fillStyle = cfg.ribbon || '#e85d8a';
  c.beginPath();
  c.moveTo(w * 0.18, h / 2 - 4);
  c.lineTo(w * 0.18 + 16, h / 2 - 4);
  c.lineTo(w * 0.18 + 16, h / 2 + 30);
  c.lineTo(w * 0.18 + 8, h / 2 + 20);
  c.lineTo(w * 0.18, h / 2 + 30);
  c.closePath();
  c.fill();

  // Main book cover leather
  c.fillStyle = cfg.coverHex;
  c.strokeStyle = '#180d30';
  c.lineWidth = 3;
  c.beginPath();
  c.roundRect(-w / 2, -h / 2, w - 6, h, 12);
  c.fill(); c.stroke();

  // Spine ridges on left
  c.fillStyle = 'rgba(0, 0, 0, 0.22)';
  c.fillRect(-w / 2 + 2, -h / 2 + 2, 22, h - 4);
  c.strokeStyle = cfg.foilHex;
  c.lineWidth = 2;
  for (let y = -h / 2 + 28; y <= h / 2 - 28; y += 36) {
    c.beginPath(); c.moveTo(-w / 2 + 4, y); c.lineTo(-w / 2 + 22, y); c.stroke();
  }

  // Ornate foil border
  c.strokeStyle = cfg.foilHex;
  c.lineWidth = 2.6;
  c.beginPath();
  c.roundRect(-w / 2 + 30, -h / 2 + 16, w - 48, h - 32, 8);
  c.stroke();

  // Corner flourishes
  const bx1 = -w / 2 + 30, bx2 = w / 2 - 18, by1 = -h / 2 + 16, by2 = h / 2 - 16;
  c.fillStyle = cfg.foilHex;
  for (const [x, y] of [[bx1, by1], [bx2, by1], [bx1, by2], [bx2, by2]]) {
    c.beginPath(); c.arc(x, y, 5, 0, 7); c.fill();
  }

  // Central arcane emblem
  const ex = 8, ey = -10;
  c.save();
  c.translate(ex, ey);
  c.strokeStyle = cfg.foilHex;
  c.fillStyle = cfg.foilHex;
  c.lineWidth = 2.6;
  c.beginPath(); c.arc(0, 0, 42, 0, 7); c.stroke();

  if (cfg.emblem === 'star') {
    c.beginPath();
    for (let i = 0; i < 16; i++) {
      const a = i * Math.PI / 8 - Math.PI / 2;
      const r = i % 2 === 0 ? 32 : 12;
      c.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    c.closePath(); c.fill();
  } else if (cfg.emblem === 'moon') {
    c.beginPath(); c.arc(-4, 0, 26, 0.4, Math.PI * 2 - 0.4);
    c.arc(8, -2, 20, Math.PI * 2 - 0.5, 0.5, true); c.fill();
    c.beginPath(); c.arc(16, -12, 4, 0, 7); c.fill();
  } else if (cfg.emblem === 'flame') {
    c.beginPath();
    c.moveTo(0, -32);
    c.quadraticCurveTo(26, -4, 16, 22);
    c.quadraticCurveTo(0, 32, -16, 22);
    c.quadraticCurveTo(-26, -4, 0, -32);
    c.fill();
  } else if (cfg.emblem === 'cloud') {
    for (const [dx, dy, r] of [[-14, 6, 13], [0, -4, 17], [15, 6, 12]]) {
      c.beginPath(); c.arc(dx, dy, r, 0, 7); c.fill();
    }
    c.beginPath(); c.moveTo(-4, 16); c.lineTo(6, 16); c.lineTo(-2, 30); c.stroke();
  } else if (cfg.emblem === 'gear') {
    c.beginPath(); c.arc(0, 0, 20, 0, 7); c.stroke();
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4;
      c.save(); c.rotate(a); c.fillRect(-4, -29, 8, 10); c.restore();
    }
    c.beginPath(); c.arc(0, 0, 8, 0, 7); c.fill();
  } else {
    // Fairy fern
    c.beginPath(); c.moveTo(0, 28); c.quadraticCurveTo(-4, 0, 0, -28); c.stroke();
    for (let y = -16; y <= 18; y += 11) {
      c.beginPath(); c.ellipse(-12, y, 10, 4, -0.4, 0, 7); c.fill();
      c.beginPath(); c.ellipse(12, y, 10, 4, 0.4, 0, 7); c.fill();
    }
  }
  c.restore();

  // Title text
  c.fillStyle = cfg.foilHex;
  c.font = 'bold 16px sans-serif';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  const label = (cfg.title || 'Book of Wonders').slice(0, 22);
  c.fillText(label, 8, h / 2 - 42);

  c.restore();
}
