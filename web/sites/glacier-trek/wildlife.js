export const ZONES = [
  {
    id: 'crevasse',
    name: 'Blue Ice Crevasses',
    short: 'Blue Crevasses',
    temp: '-8 °C',
    blurb: 'Ancient compressed ice absorbs red sunlight, glowing sapphire blue deep inside every fissure.',
    skyTop: '#164d80', skyMid: '#68b6e8', skyBot: '#daf4ff', ice: '#9de3ff', deep: '#0e588a',
  },
  {
    id: 'cave',
    name: 'Crystal Ice Cave',
    short: 'Ice Cave',
    temp: '-4 °C',
    blurb: 'Carved by summer meltwater streams, ice caves glow like stained-glass lanterns from above.',
    skyTop: '#081e3b', skyMid: '#0f4c7a', skyBot: '#3aa7d6', ice: '#69c9f0', deep: '#072a4a',
  },
  {
    id: 'river',
    name: 'Glacial Meltwater River',
    short: 'Glacial River',
    temp: '-1 °C',
    blurb: 'Finely ground "rock flour" turns glacial streams milky turquoise as they rush to the sea.',
    skyTop: '#24669c', skyMid: '#7dc3eb', skyBot: '#e3f7ff', ice: '#b4ecff', deep: '#17759c',
  },
  {
    id: 'calving',
    name: 'Calving Ice Wall',
    short: 'Calving Wall',
    temp: '-6 °C',
    blurb: 'Towering tidewater glaciers crack with thunder and launch floating icebergs into the Arctic Ocean.',
    skyTop: '#102e54', skyMid: '#4c88b8', skyBot: '#ccebff', ice: '#8ad8f7', deep: '#09345c',
  },
];

export const ICE_CORES = [
  {
    id: 'modern',
    depth: '2 m',
    age: '10 years ago',
    title: 'Fresh Polar Firn',
    color: '#eefaff',
    co2: '415 ppm CO₂',
    bubbles: 'Big airy snow crystals',
    fact: 'Near the top of a glacier, snowflakes are still loosely packed into granular ice called firn. Trapped air bubbles record modern winds and dust.',
  },
  {
    id: 'tambora',
    depth: '48 m',
    age: '210 years ago (1815)',
    title: 'Volcanic Ash Band',
    color: '#9db4c4',
    co2: '284 ppm CO₂',
    bubbles: 'Fine volcanic sulfur specks',
    fact: 'A faint grey stripe marks the 1815 eruption of Mount Tambora! Ash drifted all the way to the poles and caused the chilly "Year Without a Summer".',
  },
  {
    id: 'little-ice',
    depth: '115 m',
    age: '380 years ago',
    title: 'Little Ice Age Ring',
    color: '#bce6fa',
    co2: '278 ppm CO₂',
    bubbles: 'Dense winter snow bands',
    fact: 'Thick pale layers show centuries of extra-cold winters when mountain glaciers grew far down into valleys and European rivers froze solid.',
  },
  {
    id: 'medieval',
    depth: '230 m',
    age: '900 years ago',
    title: 'Warm Summer Melt Crust',
    color: '#8fd2f2',
    co2: '281 ppm CO₂',
    bubbles: 'Clear refrozen melt streaks',
    fact: 'Thin glassy lines form when warm Arctic summers briefly melt the surface snow before winter freezes it tight again.',
  },
  {
    id: 'pollen',
    depth: '540 m',
    age: '4,200 years ago',
    title: 'Ancient Pine Pollen Layer',
    color: '#6ec0ea',
    co2: '274 ppm CO₂',
    bubbles: 'Microscopic golden pollen',
    fact: 'Tiny grains of birch and spruce pollen blew north on summer gusts, letting scientists map where ancient forests once grew.',
  },
  {
    id: 'ice-age',
    depth: '1,200 m',
    age: '14,000 years ago',
    title: 'Mammoth-Era Blue Ice',
    color: '#3a9fd4',
    co2: '198 ppm CO₂',
    bubbles: 'Squeezed under giant pressure',
    fact: 'Deepest of all is crystal-clear sapphire ice from the last Ice Age—when woolly mammoths walked the tundra and air bubbles crackle like soda when thawed!',
  },
];

export const CREATURES = [
  // Blue Ice Crevasses
  {
    id: 'arctic-fox', name: 'Arctic Fox', zone: 'crevasse', kind: 'fox', size: 1.0, speed: 34, yRange: [0.56, 0.74], call: 'pop',
    fact: 'In winter its thick fur turns pure snow-white for camouflage, and its furry paws act like built-in snowshoes.',
    care: 'Keep glacier camps tidy so Arctic foxes forage naturally instead of eating human scraps.',
  },
  {
    id: 'snowy-owl', name: 'Snowy Owl', zone: 'crevasse', kind: 'owl', size: 1.05, speed: 46, yRange: [0.18, 0.38], call: 'owl',
    fact: 'Unlike many owls, snowy owls hunt in bright Arctic daylight and have feathers covering even their toes!',
    care: 'Give perched snowy owls plenty of quiet space so they save energy in freezing winds.',
  },
  {
    id: 'arctic-hare', name: 'Arctic Hare', zone: 'crevasse', kind: 'hare', size: 0.9, speed: 42, yRange: [0.62, 0.78], call: 'jump',
    fact: 'Arctic hares can sprint up to 60 km/h across crusty snow and huddle together in fluffy white groups for warmth.',
    care: 'Stay on marked snow trails so wildlife burrows under snowdrifts stay safe.',
  },
  {
    id: 'caribou', name: 'Caribou', zone: 'crevasse', kind: 'caribou', size: 1.15, speed: 24, yRange: [0.54, 0.68], call: 'tap',
    fact: 'Both male and female caribou grow antlers, and their wide cloven hooves click loudly as they migrate over snow.',
    care: 'Protecting wide tundra corridors keeps the longest land migration on Earth thriving.',
  },
  // Crystal Ice Cave
  {
    id: 'ptarmigan', name: 'Rock Ptarmigan', zone: 'cave', kind: 'ptarmigan', size: 0.95, speed: 26, yRange: [0.58, 0.75], call: 'bird',
    fact: 'Rock ptarmigans change feathers three times a year and burrow into soft snowbanks like cosy igloos at night.',
    care: 'Quiet voices inside ice caves help sheltering birds rest undisturbed.',
  },
  {
    id: 'lemming', name: 'Collared Lemming', zone: 'cave', kind: 'lemming', size: 0.85, speed: 30, yRange: [0.68, 0.8], call: 'pop',
    fact: 'This tiny tundra rodent grows special two-pronged winter claws just for digging tunnels beneath the snow!',
    care: 'Clean snowpacks create warm subnivean tunnels where tiny polar animals survive winter.',
  },
  {
    id: 'ermine', name: 'Snow Ermine', zone: 'cave', kind: 'ermine', size: 0.95, speed: 48, yRange: [0.56, 0.74], call: 'giggle',
    fact: 'Ermines turn snowy white in winter except for one tiny jet-black tip on their tail that confuses predators.',
    care: 'Every small predator keeps Arctic meadows balanced and healthy.',
  },
  {
    id: 'arctic-wolf', name: 'Arctic Wolf', zone: 'cave', kind: 'wolf', size: 1.15, speed: 28, yRange: [0.58, 0.72], call: 'wind',
    fact: 'Arctic wolves have shorter ears and snouts than forest wolves to keep precious body heat close in -40 °C weather.',
    care: 'Wilderness reserves let polar wolf packs roam across intact ice and tundra.',
  },
  // Glacial Meltwater River
  {
    id: 'puffin', name: 'Atlantic Puffin', zone: 'river', kind: 'puffin', size: 0.95, speed: 38, yRange: [0.22, 0.44], call: 'bird',
    fact: 'Called the "sea parrot," a puffin can flap its wings 400 times a minute and carry a dozen silvery fish in its beak!',
    care: 'Healthy, cool ocean currents keep sand eels plentiful for puffin chicks.',
  },
  {
    id: 'arctic-tern', name: 'Arctic Tern', zone: 'river', kind: 'tern', size: 0.95, speed: 58, yRange: [0.16, 0.34], call: 'bird',
    fact: 'Arctic terns fly from the Arctic all the way to Antarctica and back every single year—seeing two summers!',
    care: 'Leave gravel riverbanks undisturbed where terns lay speckled camouflaged eggs.',
  },
  {
    id: 'ringed-seal', name: 'Ringed Seal', zone: 'river', kind: 'seal', size: 1.05, speed: 22, yRange: [0.66, 0.8], call: 'splash',
    fact: 'Ringed seals scratch breathing holes through sea ice using sturdy flipper claws and build snow lairs for pups.',
    care: 'Reducing plastic waste keeps Arctic meltwater rivers and coastal bays crystal clear.',
  },
  {
    id: 'musk-ox', name: 'Musk Ox', zone: 'river', kind: 'muskox', size: 1.18, speed: 16, yRange: [0.5, 0.62], call: 'cow',
    fact: 'Its wooly undercoat called qiviut is eight times warmer than sheep wool, letting it graze calmly in howling blizzards.',
    care: 'Watch musk oxen from afar—when startled they form a protective shoulder-to-shoulder circle.',
  },
  // Calving Ice Wall
  {
    id: 'narwhal', name: 'Narwhal', zone: 'calving', kind: 'narwhal', size: 1.2, speed: 32, yRange: [0.64, 0.82], call: 'sonar',
    fact: 'The narwhal\'s famous spiral "unicorn horn" is actually a sensitive upper tooth packed with millions of nerve endings!',
    care: 'Quiet shipping lanes let narwhals use echolocation clicks to navigate beneath sea ice.',
  },
  {
    id: 'beluga', name: 'Beluga Whale', zone: 'calving', kind: 'beluga', size: 1.15, speed: 28, yRange: [0.62, 0.8], call: 'chime',
    fact: 'Nicknamed the "canary of the sea," belugas chirp, whistle and sing—and can nod their heads thanks to flexible necks.',
    care: 'Glacier fjords are favourite summer nurseries where belugas shed old skin on smooth pebbles.',
  },
  {
    id: 'polar-bear', name: 'Polar Bear', zone: 'calving', kind: 'polarbear', size: 1.22, speed: 18, yRange: [0.52, 0.63], call: 'splash',
    fact: 'A polar bear\'s fur looks white, yet each hair is actually hollow and clear—over black skin that soaks up sunlight!',
    care: 'Saving energy at home helps protect the sea ice polar bears depend on every winter.',
  },
  {
    id: 'walrus', name: 'Arctic Walrus', zone: 'calving', kind: 'walrus', size: 1.15, speed: 12, yRange: [0.6, 0.72], call: 'bubbles',
    fact: 'Walruses use hundreds of super-sensitive whiskers to feel for clams along the dark seafloor and tusks to haul onto ice floes.',
    care: 'Floating ice floes give whole herds of walruses sunny resting platforms.',
  },
];

export function drawCreature(c, cr, t, { dir = 1 } = {}) {
  c.save();
  c.scale(dir * cr.size, cr.size);
  const bob = Math.sin(t * 4) * 2.5;
  const flap = Math.sin(t * 9) * 11;

  switch (cr.kind) {
    case 'fox': {
      // Fluffy snow-white Arctic fox
      c.fillStyle = '#f5fbff';
      c.beginPath(); c.ellipse(-20, -2 + bob * 0.4, 15, 7, -0.35, 0, Math.PI * 2); c.fill(); // bushy tail
      c.beginPath(); c.ellipse(0, 2, 17, 10, 0, 0, Math.PI * 2); c.fill();
      c.fillRect(-11, 8, 4, 10); c.fillRect(6, 8, 4, 10);
      c.beginPath(); c.arc(16, -5, 9, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.moveTo(11, -12); c.lineTo(14, -21); c.lineTo(18, -12); c.fill();
      c.beginPath(); c.moveTo(16, -12); c.lineTo(20, -20); c.lineTo(23, -10); c.fill();
      c.fillStyle = '#1b2b44';
      c.beginPath(); c.arc(24, -4, 2.3, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(18, -7, 1.8, 0, Math.PI * 2); c.fill();
      break;
    }
    case 'owl': {
      // Gliding snowy owl
      c.fillStyle = '#ffffff';
      c.beginPath(); c.moveTo(0, -2); c.quadraticCurveTo(-18, -18 + flap, -30, -4 + flap); c.quadraticCurveTo(-14, 8, 0, 4); c.fill();
      c.beginPath(); c.moveTo(0, -2); c.quadraticCurveTo(18, -18 + flap, 30, -4 + flap); c.quadraticCurveTo(14, 8, 0, 4); c.fill();
      c.beginPath(); c.ellipse(0, 2, 11, 13, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#53677d';
      for (const sx of [-18, -10, 10, 18]) { c.beginPath(); c.arc(sx, -2 + flap * 0.45, 1.6, 0, Math.PI * 2); c.fill(); }
      c.fillStyle = '#ffd24d';
      c.beginPath(); c.arc(-4, -4, 3, 0, Math.PI * 2); c.arc(4, -4, 3, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#141e2e';
      c.beginPath(); c.arc(-4, -4, 1.4, 0, Math.PI * 2); c.arc(4, -4, 1.4, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.moveTo(-2, -1); c.lineTo(2, -1); c.lineTo(0, 3); c.fill();
      break;
    }
    case 'hare': {
      const hop = Math.abs(Math.sin(t * 5)) * 7;
      c.translate(0, -hop);
      c.fillStyle = '#f8fdff';
      c.beginPath(); c.arc(-14, 2, 5.5, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(0, 2, 14, 11, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(12, -6, 7.5, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(9, -18, 3.2, 10, -0.15, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(14, -18, 3.2, 10, 0.12, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#1c2b3d';
      c.beginPath(); c.arc(9, -25, 2.2, 0, Math.PI * 2); c.arc(15, -25, 2.2, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(15, -7, 1.8, 0, Math.PI * 2); c.fill();
      break;
    }
    case 'caribou': {
      c.fillStyle = '#8b6f5c';
      c.beginPath(); c.ellipse(0, 0, 20, 11, 0, 0, Math.PI * 2); c.fill();
      c.fillRect(-14, 7, 4, 14); c.fillRect(-6, 7, 4, 14); c.fillRect(6, 7, 4, 14); c.fillRect(13, 7, 4, 14);
      c.fillStyle = '#ebe6df';
      c.beginPath(); c.ellipse(14, -3, 8, 9, 0.4, 0, Math.PI * 2); c.fill(); // fluffy neck ruff
      c.fillStyle = '#7c6250';
      c.beginPath(); c.ellipse(22, -11, 8, 5, 0.1, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#d6c3a5'; c.lineWidth = 2.4; c.lineCap = 'round';
      c.beginPath(); c.moveTo(18, -15); c.quadraticCurveTo(10, -30, 22, -32); c.moveTo(15, -24); c.lineTo(24, -22); c.stroke();
      c.fillStyle = '#1d2430'; c.beginPath(); c.arc(24, -12, 1.7, 0, Math.PI * 2); c.fill();
      break;
    }
    case 'ptarmigan': {
      c.fillStyle = '#f5fafe';
      c.beginPath(); c.ellipse(0, 3, 15, 11, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(11, -7, 7, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#d93d32';
      c.beginPath(); c.ellipse(12, -13, 4, 2, 0, 0, Math.PI * 2); c.fill(); // red eyebrow comb
      c.fillStyle = '#1a2533';
      c.beginPath(); c.moveTo(17, -7); c.lineTo(23, -5); c.lineTo(17, -4); c.fill();
      c.beginPath(); c.arc(13, -8, 1.6, 0, Math.PI * 2); c.fill();
      break;
    }
    case 'lemming': {
      c.fillStyle = '#c9a37b';
      c.beginPath(); c.ellipse(0, 3, 13, 9, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#f2e8dc';
      c.beginPath(); c.ellipse(3, 6, 9, 5, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#634832';
      c.fillRect(-5, -5, 10, 3);
      c.fillStyle = '#1b1d24';
      c.beginPath(); c.arc(9, 0, 1.8, 0, Math.PI * 2); c.arc(13, 3, 1.8, 0, Math.PI * 2); c.fill();
      break;
    }
    case 'ermine': {
      c.fillStyle = '#ffffff';
      c.beginPath(); c.ellipse(0, 2, 18, 6.5, -0.06, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(-20, 2, 9, 3.2, 0.25, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#151b26';
      c.beginPath(); c.arc(-27, 4, 3.3, 0, Math.PI * 2); c.fill(); // black tail tip!
      c.fillStyle = '#ffffff';
      c.beginPath(); c.arc(16, -3, 6.5, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#151b26';
      c.beginPath(); c.arc(18, -4, 1.7, 0, Math.PI * 2); c.arc(22, -2, 1.7, 0, Math.PI * 2); c.fill();
      break;
    }
    case 'wolf': {
      c.fillStyle = '#e7f1f7';
      c.beginPath(); c.ellipse(-22, 0, 14, 5.5, 0.4, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(0, 1, 20, 11, 0, 0, Math.PI * 2); c.fill();
      c.fillRect(-13, 8, 4.5, 13); c.fillRect(-4, 8, 4.5, 13); c.fillRect(6, 8, 4.5, 13); c.fillRect(13, 8, 4.5, 13);
      c.beginPath(); c.arc(18, -8, 9.5, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.roundRect(22, -10, 10, 6, 3); c.fill();
      c.beginPath(); c.moveTo(13, -16); c.lineTo(16, -24); c.lineTo(20, -16); c.fill();
      c.fillStyle = '#f5c242'; c.beginPath(); c.arc(21, -10, 2, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#182433'; c.beginPath(); c.arc(31, -8, 2.2, 0, Math.PI * 2); c.fill();
      break;
    }
    case 'puffin': {
      c.fillStyle = '#172336';
      c.beginPath(); c.ellipse(0, 2, 14, 10, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.moveTo(-2, 0); c.quadraticCurveTo(-18, -14 + flap * 0.7, -24, 0 + flap * 0.5); c.quadraticCurveTo(-10, 8, -2, 4); c.fill();
      c.fillStyle = '#ffffff';
      c.beginPath(); c.ellipse(3, 5, 9, 6.5, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(11, -6, 7.5, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#172336';
      c.beginPath(); c.arc(11, -8, 7.2, Math.PI, 0); c.fill();
      // Colorful triangular beak
      c.fillStyle = '#ff6b2b';
      c.beginPath(); c.moveTo(17, -9); c.lineTo(28, -5); c.lineTo(17, -1); c.closePath(); c.fill();
      c.fillStyle = '#ffd24d';
      c.fillRect(17, -8, 3, 6);
      c.fillStyle = '#141c29'; c.beginPath(); c.arc(13, -6, 1.8, 0, Math.PI * 2); c.fill();
      break;
    }
    case 'tern': {
      c.fillStyle = '#e5f2fa';
      c.beginPath(); c.moveTo(-22, 2); c.lineTo(-8, 0); c.lineTo(-20, 8); c.closePath(); c.fill(); // forked tail
      c.beginPath(); c.ellipse(0, 0, 15, 5.5, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.moveTo(-2, -1); c.quadraticCurveTo(6, -20 + flap, 18, -8 + flap); c.lineTo(6, 2); c.fill();
      c.fillStyle = '#141d2b';
      c.beginPath(); c.arc(13, -3, 5, Math.PI, 0); c.fill(); // black cap
      c.fillStyle = '#e33b2e';
      c.beginPath(); c.moveTo(18, -2); c.lineTo(28, 0); c.lineTo(18, 2); c.fill();
      break;
    }
    case 'seal': {
      c.fillStyle = '#8fa4b5';
      c.beginPath(); c.ellipse(0, 2, 22, 10, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.moveTo(-20, 2); c.lineTo(-32, -5); c.lineTo(-30, 8); c.closePath(); c.fill();
      c.beginPath(); c.arc(20, -4, 8.5, 0, Math.PI * 2); c.fill();
      // Pale rings
      c.strokeStyle = '#d9e8f2'; c.lineWidth = 1.6;
      for (const [rx, ry] of [[-6, 0], [3, -2], [8, 4], [-10, 5]]) { c.beginPath(); c.arc(rx, ry, 3.2, 0, Math.PI * 2); c.stroke(); }
      c.fillStyle = '#15202e'; c.beginPath(); c.arc(23, -6, 2.2, 0, Math.PI * 2); c.arc(28, -3, 2, 0, Math.PI * 2); c.fill();
      break;
    }
    case 'muskox': {
      c.fillStyle = '#4a382c';
      c.beginPath(); c.roundRect(-22, -10, 42, 24, 12); c.fill();
      c.fillStyle = '#695140';
      c.beginPath(); c.ellipse(-2, -4, 16, 10, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#33251c';
      c.fillRect(-16, 12, 6, 8); c.fillRect(10, 12, 6, 8);
      // Curved cream boss horns
      c.strokeStyle = '#efe2c6'; c.lineWidth = 4; c.lineCap = 'round';
      c.beginPath(); c.moveTo(14, -9); c.quadraticCurveTo(26, -8, 26, 2); c.quadraticCurveTo(26, 7, 32, 4); c.stroke();
      c.fillStyle = '#12151c'; c.beginPath(); c.arc(20, -2, 2, 0, Math.PI * 2); c.fill();
      break;
    }
    case 'narwhal': {
      c.fillStyle = '#739cb5';
      c.beginPath(); c.ellipse(0, 0, 24, 11, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#dff2fc';
      c.beginPath(); c.ellipse(2, 5, 18, 6, 0, 0, Math.PI * 2); c.fill();
      // Fluke tail
      c.fillStyle = '#5c849e';
      c.beginPath(); c.moveTo(-22, 0); c.lineTo(-34, -9 + bob); c.lineTo(-30, 0); c.lineTo(-34, 9 + bob); c.closePath(); c.fill();
      // Famous spiral ivory tusk!
      c.strokeStyle = '#fff5d1'; c.lineWidth = 3.2; c.lineCap = 'round';
      c.beginPath(); c.moveTo(22, -2); c.lineTo(50, -6); c.stroke();
      c.strokeStyle = '#d4bd85'; c.lineWidth = 1.2;
      for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(26 + i * 4.5, -4); c.lineTo(28 + i * 4.5, -1 - i * 0.5); c.stroke(); }
      c.fillStyle = '#122236'; c.beginPath(); c.arc(17, -2, 2.2, 0, Math.PI * 2); c.fill();
      break;
    }
    case 'beluga': {
      c.fillStyle = '#f2fbff';
      c.beginPath(); c.ellipse(0, 0, 23, 11, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(18, -3, 10, 0, Math.PI * 2); c.fill(); // rounded melon forehead
      c.beginPath(); c.moveTo(-21, 0); c.lineTo(-33, -9 + bob); c.lineTo(-29, 0); c.lineTo(-33, 9 + bob); c.closePath(); c.fill();
      c.beginPath(); c.ellipse(5, 9, 8, 4, 0.4, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#182b42'; c.beginPath(); c.arc(21, -2, 2, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#5f87a6'; c.lineWidth = 1.5;
      c.beginPath(); c.arc(23, 1, 4, 0.1, 1.3); c.stroke();
      break;
    }
    case 'polarbear': {
      c.fillStyle = '#f7fcff';
      c.beginPath(); c.ellipse(-2, 0, 24, 14, 0, 0, Math.PI * 2); c.fill();
      c.fillRect(-18, 9, 7, 13); c.fillRect(-6, 9, 7, 13); c.fillRect(8, 9, 7, 13); c.fillRect(16, 9, 7, 13);
      c.beginPath(); c.arc(22, -7, 10, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(17, -15, 3.5, 0, Math.PI * 2); c.arc(24, -15, 3.5, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.roundRect(27, -8, 8, 6, 3); c.fill();
      c.fillStyle = '#121b26';
      c.beginPath(); c.arc(34, -6, 2.5, 0, Math.PI * 2); c.arc(25, -9, 1.9, 0, Math.PI * 2); c.fill();
      break;
    }
    case 'walrus': {
      c.fillStyle = '#8c6b58';
      c.beginPath(); c.ellipse(-2, 2, 24, 13, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(19, -5, 10, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#a8846d';
      c.beginPath(); c.ellipse(24, -1, 7, 5, 0, 0, Math.PI * 2); c.fill();
      // Long ivory tusks
      c.fillStyle = '#fff9e6';
      c.beginPath(); c.moveTo(21, 2); c.lineTo(19, 17); c.lineTo(24, 3); c.fill();
      c.beginPath(); c.moveTo(26, 2); c.lineTo(25, 17); c.lineTo(29, 3); c.fill();
      c.fillStyle = '#1c1816'; c.beginPath(); c.arc(22, -7, 2, 0, Math.PI * 2); c.fill();
      break;
    }
  }
  c.restore();
}
