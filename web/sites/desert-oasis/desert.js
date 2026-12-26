export const STOPS = [
  { id: 'dunes', name: 'Rolling Golden Dunes', short: 'Golden Dunes', blurb: 'Wind-rippled sand ridges shift gently like golden ocean waves.' },
  { id: 'arches', name: 'Red Sandstone Arches', short: 'Sandstone Arches', blurb: 'Millions of years of wind carved giant red stone bridges across the canyon.' },
  { id: 'oasis', name: 'Palm-Ringed Oasis', short: 'Palm Oasis', blurb: 'An underground aquifer bubbles up into a cool turquoise spring shaded by date palms.' },
  { id: 'camp', name: 'Star-Lit Caravan Camp', short: 'Caravan Camp', blurb: 'Woven wool tents and brass lanterns glow warmly along the ancient silk and spice trail.' },
];

export const CRYSTALS = [
  { id: 'sand-rose', name: 'Gypsum Desert Rose', stop: 'dunes', x: 0.72, y: 0.78, color: '#e6b88a', fact: 'Evaporating desert pools crystallize gypsum and sand grains into delicate flower-petal rosettes!' },
  { id: 'sunstone', name: 'Amber Sunstone', stop: 'dunes', x: 0.24, y: 0.74, color: '#f59e3d', fact: 'Tiny copper platelets inside sunstone glitter with warm golden sparkles in desert sunlight.' },
  { id: 'amethyst', name: 'Canyon Amethyst Geode', stop: 'arches', x: 0.66, y: 0.76, color: '#a86ee8', fact: 'Hollow volcanic bubbles fill slowly with purple quartz crystals over millions of years.' },
  { id: 'turquoise', name: 'Sky Turquoise Vein', stop: 'arches', x: 0.28, y: 0.72, color: '#38c7c4', fact: 'Desert rain trickling through copper-rich sandstone forms bright robin-egg blue turquoise!' },
  { id: 'chalcedony', name: 'Oasis Chalcedony', stop: 'oasis', x: 0.80, y: 0.77, color: '#8cd6f5', fact: 'Smooth translucent chalcedony forms cool blue-white bands around ancient desert springs.' },
  { id: 'star-quartz', name: 'Starlight Quartz Point', stop: 'camp', x: 0.32, y: 0.77, color: '#fff3c4', fact: 'Six-sided crystal quartz points catch starlight and were treasured by ancient desert travelers.' },
];

export const SPECIES = [
  // DAYTIME / ALWAYS SPECIES (8)
  { id: 'camel', name: 'Dromedary Camel', stop: 'dunes', active: 'day', x: 0.34, y: 0.59, call: 'cow', fact: 'A camel\'s hump stores energy-rich fat—not water—and three eyelids keep blowing sand out of its eyes!' },
  { id: 'dung-beetle', name: 'Scarab Dung Beetle', stop: 'dunes', active: 'day', x: 0.58, y: 0.74, call: 'tick', fact: 'Desert dung beetles roll neat sand-coated balls and navigate straight lines using the sun and even the Milky Way!' },
  { id: 'saguaro', name: 'Giant Saguaro Cactus', stop: 'arches', active: 'day', x: 0.20, y: 0.56, call: 'chime', fact: 'Pleated like an accordion, a saguaro expands after rain to store hundreds of litres of water and can live 150 years!' },
  { id: 'roadrunner', name: 'Greater Roadrunner', stop: 'arches', active: 'day', x: 0.60, y: 0.64, call: 'bird', fact: 'Rather than fly, roadrunners zip across canyons at 32 km/h and tilt their feathery crests to steer around boulders.' },
  { id: 'date-palm', name: 'Oasis Date Palm', stop: 'oasis', active: 'day', x: 0.26, y: 0.48, call: 'wind', fact: 'Date palms are called "feet in water, head in fire"—their roots drink deep oasis springs while fronds love desert sun!' },
  { id: 'oryx', name: 'Arabian Oryx', stop: 'oasis', active: 'day', x: 0.70, y: 0.60, call: 'tap', fact: 'Its pure bright-white coat reflects scorching desert heat, and its long twin horns can sense rainstorms miles away.' },
  { id: 'thorny-devil', name: 'Thorny Devil Lizard', stop: 'camp', active: 'day', x: 0.25, y: 0.68, call: 'pop', fact: 'Tiny grooves between its scales sip morning dew right off its back and channel every drop straight to its mouth!' },
  { id: 'tortoise', name: 'Desert Tortoise', stop: 'camp', active: 'day', x: 0.72, y: 0.68, call: 'knock', fact: 'Desert tortoises spend most of hot summer afternoons napping in cool underground burrows they dig with shovel-like claws.' },

  // NOCTURNAL SPECIES (8 — emerge when Night toggle is On!)
  { id: 'fennec-fox', name: 'Fennec Fox', stop: 'dunes', active: 'night', x: 0.44, y: 0.66, call: 'giggle', fact: 'The world\'s tiniest fox has gigantic ears that radiate away heat and hear beetles tiptoeing underground!' },
  { id: 'jerboa', name: 'Long-Eared Jerboa', stop: 'dunes', active: 'night', x: 0.68, y: 0.68, call: 'boing', fact: 'With kangaroo-like hind legs five times longer than its arms, a tiny jerboa bounds across moonlit dunes without touching hot sand.' },
  { id: 'sidewinder', name: 'Sidewinder Snake', stop: 'arches', active: 'night', x: 0.48, y: 0.72, call: 'whoosh', fact: 'Sidewinders loop sideways across loose sand leaving neat J-shaped tracks so only two spots of their body touch the ground!' },
  { id: 'elf-owl', name: 'Desert Elf Owl', stop: 'arches', active: 'night', x: 0.23, y: 0.42, call: 'owl', fact: 'Smaller than a teacup, the elf owl nests inside cool holes woodpeckers carved into giant saguaro cacti.' },
  { id: 'kangaroo-rat', name: 'Kangaroo Rat', stop: 'oasis', active: 'night', x: 0.40, y: 0.69, call: 'jump', fact: 'Kangaroo rats never need to take a single sip of water—their bodies make all the moisture they need right from dry seeds!' },
  { id: 'sand-cat', name: 'Desert Sand Cat', stop: 'oasis', active: 'night', x: 0.64, y: 0.65, call: 'cat', fact: 'Furry soles protect sand cats from freezing night sand and leave almost invisible footprints behind them.' },
  { id: 'hedgehog', name: 'Desert Hedgehog', stop: 'camp', active: 'night', x: 0.46, y: 0.70, call: 'pop', fact: 'Quiet night foragers with speckled spines, desert hedgehogs curl into a neat spiky ball if a coyote wanders past.' },
  { id: 'scorpion', name: 'Glowing Bark Scorpion', stop: 'camp', active: 'night', x: 0.68, y: 0.74, call: 'sparkle', fact: 'Under ultraviolet moonlight, a special compound in a scorpion\'s outer shell makes it glow bright electric cyan-green!' },
];

export function drawSpecies(c, sp, t, night = false) {
  c.save();
  const bob = Math.sin(t * 3.5 + sp.x * 10) * 2.5;

  switch (sp.id) {
    case 'camel': {
      c.fillStyle = '#d9a15b';
      c.fillRect(-15, 6, 4.5, 20); c.fillRect(-6, 6, 4.5, 20); c.fillRect(6, 6, 4.5, 20); c.fillRect(14, 6, 4.5, 20);
      c.beginPath(); c.ellipse(0, 0, 20, 12, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(-2, -10, 11, Math.PI, 0); c.fill(); // hump
      c.strokeStyle = '#d9a15b'; c.lineWidth = 7; c.lineCap = 'round';
      c.beginPath(); c.moveTo(15, -2); c.quadraticCurveTo(22, 4, 27, -14); c.stroke();
      c.beginPath(); c.ellipse(31, -16, 8, 5, 0.1, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#c9493b'; c.fillRect(-10, -10, 16, 8); // colorful caravan blanket
      c.fillStyle = '#1f1914'; c.beginPath(); c.arc(32, -17, 1.7, 0, Math.PI * 2); c.fill();
      break;
    }
    case 'dung-beetle': {
      c.fillStyle = '#b58348';
      c.beginPath(); c.arc(14, 2, 10, 0, Math.PI * 2); c.fill(); // rolled ball
      c.fillStyle = '#253c4a';
      c.beginPath(); c.ellipse(-4, 4, 10, 7.5, -0.2, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#38c7c4';
      c.beginPath(); c.ellipse(-5, 2, 6, 3.5, -0.2, 0, Math.PI * 2); c.fill();
      break;
    }
    case 'saguaro': {
      c.fillStyle = '#3c8549';
      c.beginPath(); c.roundRect(-9, -42, 18, 66, 9); c.fill();
      c.beginPath(); c.roundRect(-24, -22, 18, 9, 4); c.roundRect(-24, -36, 9, 20, 4); c.fill();
      c.beginPath(); c.roundRect(6, -14, 18, 9, 4); c.roundRect(15, -30, 9, 22, 4); c.fill();
      c.fillStyle = '#fff5b8'; c.beginPath(); c.arc(0, -44, 4, 0, Math.PI * 2); c.fill(); // cactus blossom
      break;
    }
    case 'roadrunner': {
      c.strokeStyle = '#9e7d5e'; c.lineWidth = 2.4;
      c.beginPath(); c.moveTo(-2, 4); c.lineTo(-5, 20); c.moveTo(3, 4); c.lineTo(7, 20); c.stroke();
      c.fillStyle = '#6e5846';
      c.beginPath(); c.moveTo(-12, 2); c.lineTo(-30, -4 + bob); c.lineTo(-28, 3 + bob); c.closePath(); c.fill();
      c.beginPath(); c.ellipse(0, 0, 14, 7.5, -0.1, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(13, -9, 5.5, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#382a20'; c.beginPath(); c.moveTo(9, -13); c.lineTo(5, -20); c.lineTo(13, -15); c.fill(); // crest
      c.fillStyle = '#c9493b'; c.fillRect(15, -10, 8, 2.5);
      break;
    }
    case 'date-palm': {
      c.strokeStyle = '#7d5432'; c.lineWidth = 9; c.lineCap = 'round';
      c.beginPath(); c.moveTo(0, 32); c.quadraticCurveTo(-8, 0, 4, -32); c.stroke();
      c.strokeStyle = '#358c4b'; c.lineWidth = 4.5;
      for (const [dx, dy] of [[-28, -26], [-24, -42], [28, -26], [26, -42], [2, -52]]) {
        c.beginPath(); c.moveTo(4, -32); c.quadraticCurveTo(4 + dx * 0.5, -42, 4 + dx, dy + bob * 0.4); c.stroke();
      }
      c.fillStyle = '#c46c29';
      for (const [ox, oy] of [[-2, -24], [8, -24], [3, -20]]) { c.beginPath(); c.arc(ox, oy, 3, 0, Math.PI * 2); c.fill(); }
      break;
    }
    case 'oryx': {
      c.fillStyle = '#f5f2eb';
      c.fillRect(-13, 6, 4, 17); c.fillRect(-5, 6, 4, 17); c.fillRect(6, 6, 4, 17); c.fillRect(13, 6, 4, 17);
      c.beginPath(); c.ellipse(0, 0, 19, 10, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(18, -10, 7.5, 5, 0.2, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#262426'; c.lineWidth = 2.4;
      c.beginPath(); c.moveTo(17, -14); c.lineTo(5, -36); c.moveTo(20, -14); c.lineTo(10, -35); c.stroke();
      break;
    }
    case 'thorny-devil': {
      c.fillStyle = '#d97a38';
      c.beginPath(); c.ellipse(0, 3, 16, 8, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#9c4b1e';
      for (let x = -12; x <= 12; x += 5) { c.beginPath(); c.moveTo(x - 2, -4); c.lineTo(x, -10); c.lineTo(x + 2, -4); c.fill(); }
      c.fillStyle = '#1b1612'; c.beginPath(); c.arc(11, 1, 1.8, 0, Math.PI * 2); c.fill();
      break;
    }
    case 'tortoise': {
      c.fillStyle = '#7a6345';
      c.beginPath(); c.arc(0, 6, 17, Math.PI, 0); c.closePath(); c.fill();
      c.strokeStyle = '#d4b37f'; c.lineWidth = 1.6;
      c.beginPath(); c.arc(0, 6, 10, Math.PI, 0); c.stroke();
      c.fillStyle = '#9c8663';
      c.beginPath(); c.arc(18, 2, 5.5, 0, Math.PI * 2); c.fill();
      c.fillRect(-13, 6, 6, 7); c.fillRect(6, 6, 6, 7);
      c.fillStyle = '#1c1814'; c.beginPath(); c.arc(20, 1, 1.5, 0, Math.PI * 2); c.fill();
      break;
    }
    case 'fennec-fox': {
      c.fillStyle = '#f5dbb3';
      c.beginPath(); c.ellipse(-18, 0 + bob * 0.4, 14, 5.5, -0.25, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(0, 3, 14, 8.5, 0, 0, Math.PI * 2); c.fill();
      c.fillRect(-9, 8, 3.5, 10); c.fillRect(6, 8, 3.5, 10);
      c.beginPath(); c.arc(13, -4, 7.5, 0, Math.PI * 2); c.fill();
      // Giant adorable fennec ears!
      c.beginPath(); c.moveTo(8, -9); c.lineTo(4, -28); c.lineTo(14, -12); c.fill();
      c.beginPath(); c.moveTo(13, -10); c.lineTo(19, -29); c.lineTo(20, -9); c.fill();
      c.fillStyle = '#f2b8a2';
      c.beginPath(); c.moveTo(9, -11); c.lineTo(7, -23); c.lineTo(13, -13); c.fill();
      c.beginPath(); c.moveTo(14, -11); c.lineTo(18, -24); c.lineTo(18, -11); c.fill();
      c.fillStyle = '#1a1a24'; c.beginPath(); c.arc(16, -5, 1.9, 0, Math.PI * 2); c.arc(21, -3, 1.8, 0, Math.PI * 2); c.fill();
      break;
    }
    case 'jerboa': {
      const hop = Math.abs(Math.sin(t * 6)) * 10;
      c.translate(0, -hop);
      c.strokeStyle = '#d4b48a'; c.lineWidth = 2.4;
      c.beginPath(); c.moveTo(-6, 4); c.quadraticCurveTo(-24, 10, -32, -2); c.stroke();
      c.beginPath(); c.moveTo(-2, 6); c.lineTo(-4, 20); c.lineTo(4, 20); c.stroke();
      c.fillStyle = '#e8cba0';
      c.beginPath(); c.ellipse(0, 2, 10, 8, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(4, -12, 3, 9, -0.2, 0, Math.PI * 2); c.ellipse(9, -12, 3, 9, 0.2, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#1a1820'; c.beginPath(); c.arc(7, 0, 2, 0, Math.PI * 2); c.fill();
      break;
    }
    case 'sidewinder': {
      c.strokeStyle = '#cfa778'; c.lineWidth = 6; c.lineCap = 'round';
      c.beginPath();
      for (let x = -22; x <= 20; x += 6) {
        const sy = Math.sin(x * 0.25 + t * 5) * 6;
        if (x === -22) c.moveTo(x, sy); else c.lineTo(x, sy);
      }
      c.stroke();
      c.fillStyle = '#b08658'; c.beginPath(); c.ellipse(22, 0, 6, 4.5, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#ffe56b'; c.beginPath(); c.arc(23, -1.5, 1.5, 0, Math.PI * 2); c.fill();
      break;
    }
    case 'elf-owl': {
      c.fillStyle = '#9c7d5c';
      c.beginPath(); c.ellipse(0, 2, 10, 12, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#ffe56b'; c.beginPath(); c.arc(-4, -3, 3.2, 0, Math.PI * 2); c.arc(4, -3, 3.2, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#181822'; c.beginPath(); c.arc(-4, -3, 1.6, 0, Math.PI * 2); c.arc(4, -3, 1.6, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#e8a238'; c.beginPath(); c.moveTo(-2, 0); c.lineTo(2, 0); c.lineTo(0, 4); c.fill();
      break;
    }
    case 'kangaroo-rat': {
      c.strokeStyle = '#c49e6e'; c.lineWidth = 2.4;
      c.beginPath(); c.moveTo(-10, 4); c.quadraticCurveTo(-24, 2, -28, -8); c.stroke();
      c.fillStyle = '#d9b584';
      c.beginPath(); c.ellipse(0, 2, 12, 9, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#fff5e6'; c.beginPath(); c.ellipse(2, 5, 8, 5, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#1a1820'; c.beginPath(); c.arc(8, -1, 2.2, 0, Math.PI * 2); c.fill();
      break;
    }
    case 'sand-cat': {
      c.fillStyle = '#dfc399';
      c.beginPath(); c.ellipse(-18, 2, 11, 3.8, -0.2, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(0, 3, 15, 8.5, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(14, -4, 8, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.moveTo(8, -10); c.lineTo(5, -18); c.lineTo(14, -12); c.fill();
      c.beginPath(); c.moveTo(15, -12); c.lineTo(22, -18); c.lineTo(21, -9); c.fill();
      c.fillStyle = '#a4f596'; c.beginPath(); c.arc(13, -5, 2, 0, Math.PI * 2); c.arc(18, -5, 2, 0, Math.PI * 2); c.fill();
      break;
    }
    case 'hedgehog': {
      c.fillStyle = '#5e4938';
      c.beginPath(); c.arc(-2, 4, 14, Math.PI, 0); c.closePath(); c.fill();
      c.strokeStyle = '#e8d7be'; c.lineWidth = 1.6;
      for (let i = 0; i < 9; i++) {
        const a = Math.PI + (i / 8) * Math.PI;
        c.beginPath(); c.moveTo(-2 + Math.cos(a) * 10, 4 + Math.sin(a) * 10); c.lineTo(-2 + Math.cos(a) * 16, 4 + Math.sin(a) * 16); c.stroke();
      }
      c.fillStyle = '#e0c6a4';
      c.beginPath(); c.ellipse(12, 3, 7, 5, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#181820'; c.beginPath(); c.arc(15, 2, 1.6, 0, Math.PI * 2); c.arc(19, 4, 1.8, 0, Math.PI * 2); c.fill();
      break;
    }
    case 'scorpion': {
      const col = night ? '#59ffe6' : '#c99757';
      if (night) {
        const g = c.createRadialGradient(0, 0, 4, 0, 0, 26);
        g.addColorStop(0, 'rgba(89,255,230,0.45)'); g.addColorStop(1, 'transparent');
        c.fillStyle = g; c.beginPath(); c.arc(0, 0, 26, 0, Math.PI * 2); c.fill();
      }
      c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 3.5; c.lineCap = 'round';
      c.beginPath(); c.ellipse(0, 4, 12, 5.5, 0, 0, Math.PI * 2); c.fill();
      // Curled tail
      c.beginPath(); c.moveTo(-10, 4); c.bezierCurveTo(-24, 0, -22, -16, -8, -14); c.stroke();
      // Front pincers
      c.beginPath(); c.moveTo(10, 2); c.lineTo(20, -4); c.moveTo(10, 6); c.lineTo(20, 10); c.stroke();
      break;
    }
  }
  c.restore();
}
