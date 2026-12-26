// Flea Circus — 18 playful big-top acts across 6 disciplines & 6 Victorian velvet curtain themes.

export const CURTAINS = [
  { id: 'crimson', name: 'Royal Crimson', main: '#c92a3e', fold: '#8f1928', lining: '#2a0f22', gold: '#f2bd49' },
  { id: 'sapphire', name: 'Midnight Sapphire', main: '#254e8c', fold: '#16325e', lining: '#101830', gold: '#ffd86b' },
  { id: 'emerald', name: 'Emerald Velvet', main: '#217856', fold: '#134d37', lining: '#0e241d', gold: '#f5cb5c' },
  { id: 'marigold', name: 'Marigold Stripes', main: '#d97b29', fold: '#a15314', lining: '#291810', gold: '#ffe07d' },
  { id: 'rose', name: 'Rose Brocade', main: '#c44b7a', fold: '#8a2b50', lining: '#291020', gold: '#ffe0a3' },
  { id: 'plum', name: 'Starlight Plum', main: '#6f368c', fold: '#481d5e', lining: '#1c0f2b', gold: '#ffd466' },
];

export const ACTS = [
  // 1-3: Mini Trapeze
  { id: 'trap-1', kind: 'trapeze', num: 1, name: 'Velvet Swing', star: 'Pip the Flyer', speed: 2.0, goal: 3, zone: 0.34, suit: '#ff6b8b', tip: 'Tap LEAP when the swinging flea enters the golden hoop!' },
  { id: 'trap-2', kind: 'trapeze', num: 2, name: 'Double Star Catch', star: 'Lulu & Lou', speed: 2.5, goal: 4, zone: 0.28, suit: '#5cc8ff', tip: 'Catch four starry leaps in a row!' },
  { id: 'trap-3', kind: 'trapeze', num: 3, name: 'Midnight Flying Trio', star: 'The Sparkles', speed: 3.0, goal: 5, zone: 0.24, suit: '#ffd43b', tip: 'Fast swing—time your leap right in the golden glow!' },

  // 4-6: Tightrope Balance
  { id: 'rope-1', kind: 'tightrope', num: 4, name: 'Parasol Walk', star: 'Barnaby Hop', speed: 1.0, goal: 100, sway: 0.9, suit: '#7ce6a8', tip: 'Tap Lean Left / Lean Right to keep steady across the wire!' },
  { id: 'rope-2', kind: 'tightrope', num: 5, name: 'Breezy Highwire', star: 'Tilly Twirl', speed: 1.15, goal: 100, sway: 1.25, suit: '#ff9eb5', tip: 'Watch out for gentle big-top breezes as you walk!' },
  { id: 'rope-3', kind: 'tightrope', num: 6, name: 'Teacup Balancing', star: 'Professor Bounce', speed: 1.25, goal: 100, sway: 1.5, suit: '#c77dff', tip: 'Balance a tiny teacup all the way to the golden platform!' },

  // 7-9: Soft Cannonball Hoops
  { id: 'can-1', kind: 'cannon', num: 7, name: 'Plush Ring Shot', star: 'Captain Putt', speed: 1.8, goal: 3, zone: 0.26, suit: '#ff7b47', tip: 'Tap LAUNCH when the brass cannon points into the golden hoop!' },
  { id: 'can-2', kind: 'cannon', num: 8, name: 'Bouncing Cloud Ring', star: 'Mochi Zoom', speed: 2.3, goal: 4, zone: 0.22, suit: '#4ecdc4', tip: 'Aim carefully as the soft hoop floats up and down!' },
  { id: 'can-3', kind: 'cannon', num: 9, name: 'Golden Star Cannon', star: 'Comet Flea', speed: 2.8, goal: 5, zone: 0.19, suit: '#ffd43b', tip: 'Five dazzling plush-pillow landings for the grand ovation!' },

  // 10-12: Unicycle Juggle
  { id: 'jug-1', kind: 'juggle', num: 10, name: 'Three Berry Balls', star: 'Ziggy Wheel', speed: 1.0, goal: 5, zone: 44, suit: '#ff5d73', tip: 'Tap CATCH when each glowing juggling ball reaches the golden ring!' },
  { id: 'jug-2', kind: 'juggle', num: 11, name: 'Golden Bowling Pins', star: 'Peppermint', speed: 1.28, goal: 6, zone: 38, suit: '#ffd166', tip: 'Catch six tumbling golden pins without dropping!' },
  { id: 'jug-3', kind: 'juggle', num: 12, name: 'Sparkling Star Rings', star: 'Nova Spin', speed: 1.52, goal: 7, zone: 34, suit: '#7cc4ff', tip: 'Rapid circus rhythm—tap right as each star ring shines!' },

  // 13-15: Teeterboard Flip
  { id: 'teet-1', kind: 'teeter', num: 13, name: 'Springy Seesaw', star: 'Flip & Flop', speed: 2.1, goal: 3, zone: 0.26, suit: '#52c482', tip: 'Tap FLIP right as the jumper hits the glowing spring target!' },
  { id: 'teet-2', kind: 'teeter', num: 14, name: 'Double Somersault', star: 'The Tumbles', speed: 2.6, goal: 4, zone: 0.22, suit: '#ff8a5b', tip: 'Launch four high-flying flips onto the velvet cushion tower!' },
  { id: 'teet-3', kind: 'teeter', num: 15, name: 'Acrobat Pyramid', star: 'Trio Boing', speed: 3.1, goal: 5, zone: 0.19, suit: '#d48cff', tip: 'Hit the sweet spot five times to build a dazzling pyramid!' },

  // 16-18: Ribbon Dance
  { id: 'rib-1', kind: 'ribbon', num: 16, name: 'Silk Swirl', star: 'Rosie Ribbon', speed: 1.0, goal: 6, zone: 42, suit: '#ff78a8', tip: 'Tap each glowing golden star on the ring to twirl your silk ribbon!' },
  { id: 'rib-2', kind: 'ribbon', num: 17, name: 'Lantern Twirl', star: 'Saffron Silk', speed: 1.25, goal: 8, zone: 38, suit: '#ffd43b', tip: 'Trace eight golden lanterns in a shimmering dance!' },
  { id: 'rib-3', kind: 'ribbon', num: 18, name: 'Grand Finale Ribbon', star: 'Queen Starlight', speed: 1.45, goal: 10, zone: 35, suit: '#80d4ff', tip: 'Ten spotlight marks for the unforgettable suitcase finale!' },
];

export const KIND_NAMES = {
  trapeze: 'Mini Trapeze',
  tightrope: 'Tightrope Balance',
  cannon: 'Soft Cannonball',
  juggle: 'Unicycle Juggle',
  teeter: 'Teeterboard Flip',
  ribbon: 'Ribbon Dance',
};

export function drawFleaAcrobat(c, x, y, suit, opts = {}) {
  const { rot = 0, scale = 1, parasol = false, unicycle = false, cheer = false } = opts;
  c.save();
  c.translate(x, y);
  c.rotate(rot);
  c.scale(scale, scale);

  if (unicycle) {
    c.strokeStyle = '#ffd86b'; c.lineWidth = 3;
    c.beginPath(); c.arc(0, 22, 11, 0, 7); c.stroke();
    c.beginPath(); c.moveTo(0, 11); c.lineTo(0, 22); c.stroke();
  }

  // Costumed tutu / tunic body
  c.fillStyle = suit; c.strokeStyle = '#2b101c'; c.lineWidth = 2;
  c.beginPath(); c.ellipse(0, 4, 10, 12, 0, 0, 7); c.fill(); c.stroke();
  // Sparkly ruffled collar
  c.fillStyle = '#fff5d6';
  c.beginPath(); c.ellipse(0, -6, 11, 4, 0, 0, 7); c.fill();

  // Cheerful tiny arms
  c.strokeStyle = '#2b101c'; c.lineWidth = 2.5; c.lineCap = 'round';
  const armY = cheer ? -12 : -1;
  c.beginPath();
  c.moveTo(-8, -2); c.lineTo(-16, armY);
  c.moveTo(8, -2); c.lineTo(16, armY);
  c.stroke();

  // Head & antennae
  c.fillStyle = '#ffe5c4'; c.strokeStyle = '#2b101c'; c.lineWidth = 1.8;
  c.beginPath(); c.arc(0, -14, 8, 0, 7); c.fill(); c.stroke();
  c.fillStyle = '#2b101c';
  c.beginPath(); c.arc(-2.8, -15, 1.5, 0, 7); c.arc(2.8, -15, 1.5, 0, 7); c.fill();
  c.strokeStyle = '#2b101c'; c.lineWidth = 1.4;
  c.beginPath(); c.arc(0, -13, 3, 0.2, Math.PI - 0.2); c.stroke();

  // Tiny gold plumed circus hat
  c.fillStyle = suit;
  c.beginPath(); c.moveTo(-6, -20); c.lineTo(0, -30); c.lineTo(6, -20); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#ffd86b'; c.beginPath(); c.arc(0, -31, 2.8, 0, 7); c.fill();

  if (parasol) {
    c.strokeStyle = '#ffd86b'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(15, -2); c.lineTo(24, -28); c.stroke();
    c.fillStyle = '#ff7597'; c.strokeStyle = '#fff0c2'; c.lineWidth = 1.6;
    c.beginPath(); c.arc(24, -26, 14, Math.PI * 1.05, Math.PI * 1.95); c.closePath(); c.fill(); c.stroke();
  }

  c.restore();
}
