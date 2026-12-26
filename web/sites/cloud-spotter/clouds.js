// Real cloud types and playful shape clouds with procedural canvas renderers.

export const SKIES = [
  { id: 'morning', label: 'Morning', top: '#4a88d8', mid: '#8fc8f2', bot: '#ffe2b8', sun: [0.8, 0.44, '#fff2b0', 34], hills: ['#6c96b8', '#4f866a'] },
  { id: 'day', label: 'Blue Day', top: '#2c82d8', mid: '#64b8f0', bot: '#cfefff', sun: [0.76, 0.24, '#fff6be', 32], hills: ['#5b94c0', '#489660'] },
  { id: 'sunset', label: 'Sunset', top: '#3c3e88', mid: '#c8687a', bot: '#ffbe78', sun: [0.72, 0.54, '#ffd480', 38], hills: ['#6a4e76', '#3c405c'] },
  { id: 'storm', label: 'Stormy', top: '#2b364c', mid: '#4e5d72', bot: '#7d8ca0', sun: null, hills: ['#3e4c5e', '#2c4048'] },
  { id: 'twilight', label: 'Twilight', top: '#0c1538', mid: '#213468', bot: '#566494', sun: [0.78, 0.28, '#f6f2d4', 24], moon: true, hills: ['#1d294a', '#15243c'] },
];

function puff(c, x, y, r, fill) {
  c.fillStyle = fill;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fill();
}

export const CLOUDS = [
  {
    id: 'cumulus',
    name: 'Cumulus',
    latin: 'Cumulus humilis',
    altitude: 'Low (0.5–2 km)',
    weather: 'Sunny & fair',
    skies: ['day', 'morning', 'sunset'],
    yRange: [0.24, 0.56],
    speed: 18,
    w: 155,
    h: 88,
    clue: 'Fluffy like cauliflower on top with a neat flat bottom — the classic sunny-day cloud!',
    fact: 'Cumulus clouds grow where warm air rises like invisible bubbles. When the rising air cools, water vapour turns into millions of tiny droplets.',
    draw(c, w, h, t, sky) {
      const top = sky === 'sunset' ? '#ffe8d0' : sky === 'storm' ? '#c8d2de' : '#ffffff';
      const bot = sky === 'sunset' ? '#d898a8' : sky === 'storm' ? '#8c98a8' : '#cfe2f4';
      c.save();
      c.fillStyle = bot;
      c.beginPath();
      c.roundRect(-w * 0.42, h * 0.05, w * 0.84, h * 0.28, 16);
      c.fill();
      const bumps = [[-0.32, 0.1, 0.22], [-0.15, -0.06, 0.27], [0.06, -0.14, 0.3], [0.24, -0.02, 0.24], [0.35, 0.12, 0.18]];
      for (const [bx, by, br] of bumps) puff(c, bx * w, by * h + 6, br * w * 0.5, bot);
      for (const [bx, by, br] of bumps) puff(c, bx * w, by * h, br * w * 0.48, top);
      c.fillStyle = top;
      c.beginPath();
      c.roundRect(-w * 0.4, h * 0.04, w * 0.8, h * 0.22, 12);
      c.fill();
      c.restore();
    },
  },
  {
    id: 'cirrus',
    name: 'Cirrus',
    latin: 'Cirrus uncinus',
    altitude: 'High (7–13 km)',
    weather: 'Weather changing soon',
    skies: ['day', 'morning', 'sunset', 'twilight'],
    yRange: [0.1, 0.26],
    speed: 12,
    w: 190,
    h: 52,
    clue: 'High, feathery wisps made of ice crystals, curled at the tips like horse tails.',
    fact: 'Cirrus clouds float so high up that they are made entirely of frozen ice crystals swept into long curls by fast jet-stream winds.',
    draw(c, w, h, t, sky) {
      c.save();
      c.strokeStyle = sky === 'sunset' ? '#ffdcc8' : sky === 'twilight' ? '#c8dcff' : '#ffffffd8';
      c.lineCap = 'round';
      for (let i = -2; i <= 2; i++) {
        c.lineWidth = 5 - Math.abs(i) * 0.8;
        c.globalAlpha = 0.78 - Math.abs(i) * 0.12;
        c.beginPath();
        const y0 = i * 7;
        c.moveTo(-w * 0.48 + i * 8, y0 + 8);
        c.bezierCurveTo(-w * 0.12, y0 - 10, w * 0.2, y0 + 10, w * 0.42 + i * 6, y0 - 10);
        c.quadraticCurveTo(w * 0.52, y0 - 16, w * 0.44, y0 - 22);
        c.stroke();
      }
      c.restore();
    },
  },
  {
    id: 'cumulonimbus',
    name: 'Cumulonimbus',
    latin: 'Cumulonimbus incus',
    altitude: 'Low to High (1–14 km)',
    weather: 'Thunder, rain & gusts!',
    skies: ['storm', 'sunset', 'day'],
    yRange: [0.22, 0.44],
    speed: 14,
    w: 190,
    h: 155,
    clue: 'A giant towering thundercloud with a flat anvil-shaped top and rain falling below.',
    fact: 'Cumulonimbus is the king of clouds! It can tower 14 kilometres tall until it hits the top of the troposphere and flattens into an anvil.',
    draw(c, w, h, t, sky) {
      c.save();
      // Rain curtain
      c.strokeStyle = '#9ec4e8aa';
      c.lineWidth = 2;
      for (let i = -4; i <= 4; i++) {
        const off = ((t * 48 + i * 19) % 24);
        c.beginPath();
        c.moveTo(i * 11, h * 0.24 + off * 0.3);
        c.lineTo(i * 11 - 5, h * 0.46 + off * 0.3);
        c.stroke();
      }
      // Occasional soft lightning glow
      if (Math.sin(t * 2.7) > 0.92) {
        c.strokeStyle = '#fff59a';
        c.lineWidth = 3;
        c.beginPath();
        c.moveTo(0, h * 0.2);
        c.lineTo(-9, h * 0.33);
        c.lineTo(3, h * 0.34);
        c.lineTo(-6, h * 0.48);
        c.stroke();
      }
      const hi = sky === 'sunset' ? '#ffd6be' : '#eaf0f8';
      const mid = '#9aa8bc';
      const dark = '#556478';
      // Anvil top
      c.fillStyle = hi;
      c.beginPath();
      c.moveTo(-w * 0.46, -h * 0.36);
      c.quadraticCurveTo(0, -h * 0.48, w * 0.5, -h * 0.34);
      c.quadraticCurveTo(w * 0.44, -h * 0.2, w * 0.22, -h * 0.16);
      c.lineTo(-w * 0.24, -h * 0.18);
      c.closePath();
      c.fill();
      // Towering puffs
      for (const [x, y, r, col] of [
        [-0.18, -0.1, 0.2, hi], [0.14, -0.12, 0.22, hi], [0, -0.22, 0.23, hi],
        [-0.24, 0.04, 0.22, mid], [0.22, 0.04, 0.22, mid], [0, 0.0, 0.24, mid],
        [-0.3, 0.16, 0.2, dark], [0, 0.18, 0.22, dark], [0.28, 0.16, 0.2, dark],
      ]) puff(c, x * w, y * h, r * w * 0.6, col);
      c.fillStyle = dark;
      c.beginPath();
      c.roundRect(-w * 0.38, h * 0.14, w * 0.76, h * 0.14, 10);
      c.fill();
      c.restore();
    },
  },
  {
    id: 'stratus',
    name: 'Stratus',
    latin: 'Stratus nebulosus',
    altitude: 'Low (0–2 km)',
    weather: 'Overcast & drizzly',
    skies: ['storm', 'morning', 'day'],
    yRange: [0.32, 0.54],
    speed: 13,
    w: 220,
    h: 56,
    clue: 'A smooth, flat grey sheet stretched across the sky like a cosy blanket.',
    fact: 'Stratus means "layer" in Latin. These flat clouds hang close to the ground and can bring soft mist or light drizzle.',
    draw(c, w, h, t, sky) {
      c.save();
      const c1 = sky === 'sunset' ? '#c8a6b4' : '#ccd6e2';
      const c2 = sky === 'sunset' ? '#9e7c90' : '#9aa8b8';
      c.fillStyle = c2;
      c.beginPath();
      c.roundRect(-w * 0.48, -h * 0.08, w * 0.96, h * 0.42, 22);
      c.fill();
      c.fillStyle = c1;
      c.beginPath();
      c.roundRect(-w * 0.44, -h * 0.26, w * 0.88, h * 0.42, 22);
      c.fill();
      c.fillStyle = '#ffffff66';
      c.beginPath();
      c.roundRect(-w * 0.36, -h * 0.22, w * 0.72, h * 0.16, 12);
      c.fill();
      c.restore();
    },
  },
  {
    id: 'nimbostratus',
    name: 'Nimbostratus',
    latin: 'Nimbostratus',
    altitude: 'Low–Mid (0.5–3 km)',
    weather: 'Steady rain or snow',
    skies: ['storm', 'morning'],
    yRange: [0.28, 0.48],
    speed: 15,
    w: 215,
    h: 96,
    clue: 'Thick, dark slate-grey layers that bring long, steady rain without thunder.',
    fact: 'Whenever you see "nimbo" in a cloud name, grab your raincoat! Nimbostratus clouds are so thick they hide the sun completely.',
    draw(c, w, h, t) {
      c.save();
      c.strokeStyle = '#b6d6f2aa';
      c.lineWidth = 2;
      for (let i = -7; i <= 7; i++) {
        const off = (t * 60 + i * 13) % 28;
        c.beginPath();
        c.moveTo(i * 11, h * 0.12 + off * 0.4);
        c.lineTo(i * 11 - 3, h * 0.34 + off * 0.4);
        c.stroke();
      }
      c.fillStyle = '#5f6f84';
      c.beginPath();
      c.roundRect(-w * 0.48, -h * 0.2, w * 0.96, h * 0.38, 22);
      c.fill();
      for (const [x, y, r] of [[-0.32, -0.18, 0.18], [-0.08, -0.24, 0.21], [0.16, -0.22, 0.2], [0.34, -0.16, 0.16]]) {
        puff(c, x * w, y * h, r * w * 0.55, '#78889e');
      }
      c.fillStyle = '#4c5b6e';
      c.beginPath();
      c.roundRect(-w * 0.44, -h * 0.04, w * 0.88, h * 0.22, 14);
      c.fill();
      c.restore();
    },
  },
  {
    id: 'altocumulus',
    name: 'Altocumulus',
    latin: 'Altocumulus stratiformis',
    altitude: 'Middle (2–6 km)',
    weather: 'Warm & changeable',
    skies: ['day', 'morning', 'sunset'],
    yRange: [0.22, 0.4],
    speed: 16,
    w: 195,
    h: 72,
    clue: 'Rows of little mid-sky cotton puffs lined up like a flock of sheep!',
    fact: 'People call a sky full of Altocumulus a "sheepback sky". Seeing them on a warm humid morning can hint at afternoon showers.',
    draw(c, w, h, t, sky) {
      c.save();
      const hi = sky === 'sunset' ? '#ffe0c4' : '#ffffff';
      const sh = sky === 'sunset' ? '#c88da2' : '#c0d4ea';
      const pts = [
        [-0.38, -0.1, 18], [-0.18, -0.16, 20], [0.04, -0.14, 19], [0.26, -0.12, 18], [0.42, -0.04, 14],
        [-0.3, 0.14, 17], [-0.08, 0.12, 21], [0.16, 0.14, 19], [0.36, 0.16, 15],
      ];
      for (const [x, y, r] of pts) {
        puff(c, x * w, y * h + 5, r * 0.92, sh);
        puff(c, x * w, y * h, r * 0.88, hi);
      }
      c.restore();
    },
  },
  {
    id: 'altostratus',
    name: 'Altostratus',
    latin: 'Altostratus translucidus',
    altitude: 'Middle (2–6 km)',
    weather: 'Rain arriving later',
    skies: ['day', 'morning', 'storm'],
    yRange: [0.2, 0.38],
    speed: 14,
    w: 220,
    h: 64,
    clue: 'A misty silver-blue veil so thin the sun glows softly through it like frosted glass.',
    fact: 'Altostratus clouds act like a giant piece of tracing paper in the sky—you can spot the sun as a fuzzy bright circle, yet nothing casts a sharp shadow!',
    draw(c, w, h) {
      c.save();
      const g = c.createRadialGradient(0, 0, 4, 0, 0, w * 0.48);
      g.addColorStop(0, '#fff9d8ee');
      g.addColorStop(0.28, '#dce6f2dd');
      g.addColorStop(0.75, '#aebed2bb');
      g.addColorStop(1, '#aebed200');
      c.fillStyle = g;
      c.beginPath();
      c.ellipse(0, 0, w * 0.48, h * 0.46, 0, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#fffce8cc';
      c.beginPath();
      c.arc(0, -2, 14, 0, Math.PI * 2);
      c.fill();
      c.restore();
    },
  },
  {
    id: 'cirrocumulus',
    name: 'Cirrocumulus',
    latin: 'Cirrocumulus',
    altitude: 'High (6–12 km)',
    weather: 'Cool & crisp',
    skies: ['day', 'morning', 'sunset', 'twilight'],
    yRange: [0.11, 0.26],
    speed: 13,
    w: 200,
    h: 58,
    clue: 'Tiny high-up ripples of icy cloudlets that look just like shiny fish scales.',
    fact: 'Sailors call this a "mackerel sky" because its rows of tiny white ripples look like the pattern on a mackerel fish!',
    draw(c, w, h, t, sky) {
      c.save();
      c.fillStyle = sky === 'sunset' ? '#ffe4d4dd' : '#ffffffd8';
      for (let row = -1; row <= 1; row++) {
        for (let col = -4; col <= 4; col++) {
          const x = col * 20 + (row % 2 ? 9 : 0);
          const y = row * 14 + Math.sin(col * 0.9) * 3;
          c.beginPath();
          c.ellipse(x, y, 8.5, 4.5, -0.1, 0, Math.PI * 2);
          c.fill();
        }
      }
      c.restore();
    },
  },
  {
    id: 'lenticular',
    name: 'Lenticular',
    latin: 'Altocumulus lenticularis',
    altitude: 'Middle (2–7 km)',
    weather: 'Windy mountain waves',
    skies: ['morning', 'day', 'sunset'],
    yRange: [0.22, 0.42],
    speed: 5,
    w: 175,
    h: 72,
    clue: 'A super-smooth stacked saucer that stays parked in one spot like a flying UFO!',
    fact: 'Lenticular clouds form when wind ripples up and over mountains. Even though air races through them, the cloud itself hovers still!',
    draw(c, w, h, t, sky) {
      c.save();
      const top = sky === 'sunset' ? '#ffdfb8' : '#ffffff';
      const bot = sky === 'sunset' ? '#c87e9a' : '#b8cee6';
      for (const [y, rx, ry] of [[14, 0.46, 0.18], [0, 0.37, 0.16], [-13, 0.25, 0.13]]) {
        c.fillStyle = bot;
        c.beginPath();
        c.ellipse(0, y + 3, w * rx, h * ry, 0, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = top;
        c.beginPath();
        c.ellipse(0, y, w * rx * 0.95, h * ry * 0.82, 0, 0, Math.PI * 2);
        c.fill();
      }
      c.restore();
    },
  },
  {
    id: 'mammatus',
    name: 'Mammatus',
    latin: 'Mammatus',
    altitude: 'Middle (3–6 km)',
    weather: 'After a big storm',
    skies: ['storm', 'sunset'],
    yRange: [0.2, 0.4],
    speed: 11,
    w: 195,
    h: 82,
    clue: 'Strange, pillowy pouches hanging upside down from the belly of a storm cloud!',
    fact: 'Unlike most clouds that bubble upward, Mammatus pouches sink downward as cool, heavy air drops underneath a thunderhead.',
    draw(c, w, h, t, sky) {
      c.save();
      const hi = sky === 'sunset' ? '#f6b888' : '#b6c4d8';
      const dark = sky === 'sunset' ? '#7a526e' : '#5e6d84';
      c.fillStyle = dark;
      c.beginPath();
      c.roundRect(-w * 0.46, -h * 0.34, w * 0.92, h * 0.4, 18);
      c.fill();
      for (let i = -3; i <= 3; i++) {
        const bx = i * 24;
        const by = 4 + (Math.abs(i) % 2) * 7;
        puff(c, bx, by, 18, dark);
        puff(c, bx, by + 3, 14, hi);
      }
      c.restore();
    },
  },
  {
    id: 'fog',
    name: 'Fog',
    latin: 'Radiation Fog',
    altitude: 'Ground level (0 km!)',
    weather: 'Hushed, cool & misty',
    skies: ['morning', 'twilight', 'storm'],
    yRange: [0.64, 0.72],
    speed: 9,
    w: 240,
    h: 58,
    clue: 'A cloud that came all the way down to hug the meadow and tickle your boots!',
    fact: 'Fog is simply a stratus cloud touching the ground. When night cools damp grass, the air right above it turns into a soft white mist.',
    draw(c, w, h) {
      c.save();
      for (let i = 0; i < 4; i++) {
        c.fillStyle = i % 2 ? '#ffffff88' : '#e6f2fa99';
        c.beginPath();
        c.ellipse((i - 1.5) * 34, (i % 2) * 8, w * 0.34, h * 0.28, 0, 0, Math.PI * 2);
        c.fill();
      }
      c.restore();
    },
  },
  {
    id: 'contrail',
    name: 'Contrail',
    latin: 'Condensation Trail',
    altitude: 'High (8–12 km)',
    weather: 'Tells how humid the high air is',
    skies: ['day', 'morning', 'sunset'],
    yRange: [0.12, 0.3],
    speed: 28,
    w: 230,
    h: 36,
    clue: 'A long straight white ribbon painted across the high blue sky by a passing aeroplane.',
    fact: 'Hot aeroplane exhaust mixes with freezing air high up and makes an artificial ice cloud! If the trail stays for hours, the high air is humid.',
    draw(c, w, h, t, sky) {
      c.save();
      const g = c.createLinearGradient(-w * 0.5, 0, w * 0.45, 0);
      g.addColorStop(0, '#ffffff00');
      g.addColorStop(0.4, sky === 'sunset' ? '#ffe0d099' : '#ffffffaa');
      g.addColorStop(1, '#fffffff0');
      c.strokeStyle = g;
      c.lineCap = 'round';
      c.lineWidth = 7;
      c.beginPath();
      c.moveTo(-w * 0.48, 3);
      c.lineTo(w * 0.42, -5);
      c.stroke();
      c.lineWidth = 4;
      c.beginPath();
      c.moveTo(-w * 0.48, -2);
      c.lineTo(w * 0.42, -10);
      c.stroke();
      // Tiny silver plane
      c.fillStyle = '#e8f0fa';
      c.beginPath();
      c.moveTo(w * 0.48, -8);
      c.lineTo(w * 0.4, -12);
      c.lineTo(w * 0.41, -4);
      c.closePath();
      c.fill();
      c.restore();
    },
  },
  {
    id: 'shelf',
    name: 'Shelf Cloud',
    latin: 'Cumulonimbus arcus',
    altitude: 'Low (0.3–1.5 km)',
    weather: 'Sudden cool breeze ahead!',
    skies: ['storm', 'sunset'],
    yRange: [0.34, 0.52],
    speed: 20,
    w: 225,
    h: 74,
    clue: 'A dramatic layered wedge of cloud sweeping low across the sky ahead of a gusty breeze.',
    fact: 'Shelf clouds look like giant stair-steps in the sky! Cool air rushing out from a storm lifts warm air smoothly over its curved nose.',
    draw(c, w, h) {
      c.save();
      c.fillStyle = '#48596e';
      c.beginPath();
      c.moveTo(-w * 0.48, -h * 0.34);
      c.quadraticCurveTo(w * 0.1, -h * 0.38, w * 0.48, -h * 0.08);
      c.quadraticCurveTo(w * 0.36, h * 0.24, -w * 0.48, h * 0.28);
      c.closePath();
      c.fill();
      c.fillStyle = '#7c90a8';
      c.beginPath();
      c.moveTo(-w * 0.44, -h * 0.26);
      c.quadraticCurveTo(w * 0.14, -h * 0.32, w * 0.45, -h * 0.08);
      c.quadraticCurveTo(w * 0.2, 0, -w * 0.44, -h * 0.02);
      c.closePath();
      c.fill();
      c.fillStyle = '#a8bcd0';
      c.beginPath();
      c.moveTo(-w * 0.38, -h * 0.14);
      c.quadraticCurveTo(w * 0.1, -h * 0.18, w * 0.38, -h * 0.04);
      c.quadraticCurveTo(w * 0.12, h * 0.06, -w * 0.38, h * 0.04);
      c.closePath();
      c.fill();
      c.restore();
    },
  },
  {
    id: 'morning-glory',
    name: 'Morning Glory',
    latin: 'Volutus Roll Cloud',
    altitude: 'Low (0.5–2 km)',
    weather: 'Rare dawn sea breeze!',
    skies: ['morning', 'day'],
    yRange: [0.34, 0.54],
    speed: 22,
    w: 225,
    h: 52,
    clue: 'A rare giant rolling tube of cloud stretching across the morning sky like a marshmallow log.',
    fact: 'Morning Glory roll clouds can be 1,000 kilometres long! Glider pilots in Australia love surfing the rising air right in front of them.',
    draw(c, w, h, t, sky) {
      c.save();
      const grad = c.createLinearGradient(0, -h * 0.36, 0, h * 0.36);
      grad.addColorStop(0, sky === 'morning' ? '#fff7e6' : '#ffffff');
      grad.addColorStop(0.55, '#dce8f6');
      grad.addColorStop(1, '#8fa6c2');
      c.fillStyle = grad;
      c.beginPath();
      c.roundRect(-w * 0.46, -h * 0.32, w * 0.92, h * 0.64, 24);
      c.fill();
      // Rolling bands
      c.strokeStyle = '#ffffff88';
      c.lineWidth = 3;
      for (let i = -3; i <= 3; i++) {
        c.beginPath();
        c.arc(i * 26 + Math.sin(t * 2) * 3, 0, 14, -1.1, 1.1);
        c.stroke();
      }
      c.restore();
    },
  },
  {
    id: 'noctilucent',
    name: 'Noctilucent',
    latin: 'Polar Mesospheric',
    altitude: 'Space edge (80 km!)',
    weather: 'Summer twilight wonder',
    skies: ['twilight', 'sunset'],
    yRange: [0.1, 0.28],
    speed: 10,
    w: 220,
    h: 56,
    clue: 'Electric-blue glowing ripples shining high at the edge of space after the sun has set!',
    fact: 'Noctilucent means "night-shining". These are the highest clouds on Earth—tiny ice crystals frozen around microscopic meteor dust 80 km up!',
    draw(c, w, h, t) {
      c.save();
      c.strokeStyle = '#70e4ff';
      c.shadowColor = '#46c8ff';
      c.shadowBlur = 14;
      c.lineCap = 'round';
      for (let i = -2; i <= 2; i++) {
        c.lineWidth = 4.5 - Math.abs(i) * 0.6;
        c.globalAlpha = 0.85 - Math.abs(i) * 0.14;
        c.beginPath();
        for (let x = -w * 0.46; x <= w * 0.46; x += 14) {
          const y = i * 9 + Math.sin(x * 0.05 + t * 1.1 + i) * 5;
          if (x === -w * 0.46) c.moveTo(x, y); else c.lineTo(x, y);
        }
        c.stroke();
      }
      c.restore();
    },
  },
  {
    id: 'cirrostratus',
    name: 'Cirrostratus Halo',
    latin: 'Cirrostratus',
    altitude: 'High (7–12 km)',
    weather: 'Rain or snow within a day',
    skies: ['day', 'morning', 'twilight'],
    yRange: [0.14, 0.3],
    speed: 11,
    w: 165,
    h: 115,
    clue: 'A gossamer veil of ice crystals that bends sunlight into a glowing ring around the sun or moon!',
    fact: 'Six-sided ice crystals in Cirrostratus clouds act like millions of tiny glass prisms, bending light at a 22-degree angle to make a luminous halo.',
    draw(c, w, h, t, sky) {
      c.save();
      c.fillStyle = '#ffffff44';
      c.beginPath();
      c.ellipse(0, 0, w * 0.46, h * 0.42, 0, 0, Math.PI * 2);
      c.fill();
      c.strokeStyle = sky === 'twilight' ? '#c8e4ffbb' : '#fff4c8cc';
      c.lineWidth = 5;
      c.beginPath();
      c.arc(0, 0, 38, 0, Math.PI * 2);
      c.stroke();
      c.strokeStyle = '#8ad8ff66';
      c.lineWidth = 2;
      c.beginPath();
      c.arc(0, 0, 42, 0, Math.PI * 2);
      c.stroke();
      c.fillStyle = '#fff9d6';
      c.beginPath();
      c.arc(0, 0, 12, 0, Math.PI * 2);
      c.fill();
      c.restore();
    },
  },
];

export const SHAPES = [
  {
    id: 'bunny',
    name: 'Fluffy Bunny',
    hint: 'Look for two tall floppy cloud ears and a cotton-puff tail!',
    puffs: [[-26, 8, 22], [0, 4, 26], [24, 10, 18], [-44, 16, 11], [20, -14, 15], [14, -34, 10], [28, -32, 9]],
  },
  {
    id: 'whale',
    name: 'Sky Whale',
    hint: 'A plump friendly whale with a curved cloud tail fin and tiny spout!',
    puffs: [[-26, 2, 26], [4, 4, 24], [30, 8, 17], [48, -2, 12], [52, 14, 11], [-22, -26, 7], [-14, -34, 6]],
  },
  {
    id: 'dragon',
    name: 'Cloud Dragon',
    hint: 'A swooping dragon with a bumpy back, big wings, and a puff of cloud breath!',
    puffs: [[-34, 12, 18], [-12, 6, 22], [12, 8, 20], [34, 12, 14], [-6, -16, 16], [10, -18, 14], [-42, -8, 15], [-56, -10, 9]],
  },
  {
    id: 'castle',
    name: 'Sky Castle',
    hint: 'Three puffy cloud towers standing side by side above a wide wall!',
    puffs: [[-34, 10, 18], [-12, 12, 18], [12, 12, 18], [34, 10, 18], [-34, -12, 14], [0, -20, 16], [34, -12, 14], [0, -34, 9]],
  },
  {
    id: 'teapot',
    name: 'Cosy Teapot',
    hint: 'A round kettle belly with a little lid knob, handle, and curling steam!',
    puffs: [[0, 6, 28], [0, -20, 11], [28, 2, 11], [38, -8, 9], [-28, 4, 12], [-28, -8, 9], [46, -22, 7]],
  },
  {
    id: 'dino',
    name: 'Long-Neck Dino',
    hint: 'A gentle brontosaurus stretching its tall cloudy neck to nibble the sky!',
    puffs: [[-26, 12, 22], [0, 10, 24], [-48, 16, 12], [22, 0, 15], [30, -16, 13], [38, -28, 12], [48, -28, 9]],
  },
  {
    id: 'ship',
    name: 'Sailing Ship',
    hint: 'A puffed hull gliding along with a tall billowy cloud sail!',
    puffs: [[-34, 16, 15], [-12, 18, 18], [12, 18, 18], [34, 16, 15], [0, -4, 20], [4, -22, 16], [-18, -6, 13]],
  },
  {
    id: 'cat',
    name: 'Sleeping Cat',
    hint: 'Curled up in a warm ball with two pointy cloud ears and a tucked tail!',
    puffs: [[-18, 10, 22], [8, 12, 24], [32, 14, 14], [-34, 2, 17], [-42, -14, 9], [-26, -14, 9], [42, 4, 10]],
  },
];

export function drawShapeCloud(c, shape, sky) {
  const top = sky === 'sunset' ? '#ffe8d4' : sky === 'storm' ? '#cfd8e4' : '#ffffff';
  const bot = sky === 'sunset' ? '#d89ab0' : sky === 'storm' ? '#8c99ac' : '#cfe2f6';
  c.save();
  for (const [x, y, r] of shape.puffs) puff(c, x, y + 5, r, bot);
  for (const [x, y, r] of shape.puffs) puff(c, x, y, r * 0.96, top);
  c.restore();
}
