// Volcano types and 18 real volcanic rocks & minerals for Volcano Lab.

export const VOLCANO_TYPES = [
  {
    id: 'shield',
    name: 'Shield Volcano',
    tagline: 'Wide, gentle slopes with glowing rivers of runny lava',
    match: { silica: 0, gas: 0, crust: 'hotspot' },
    shape: 'shield',
    style: 'Effusive Lava Fountains',
    example: 'Mauna Loa & Kīlauea (Hawaiʻi)',
    temp: '1,150 °C',
    why: 'Low-silica basalt magma is super runny, like warm honey. Gas bubbles escape easily without big explosions, so lava pours far and wide to build a giant, gentle shield shape.',
    rocks: ['basalt', 'peles-hair', 'olivine', 'columnar-basalt'],
  },
  {
    id: 'strato',
    name: 'Stratovolcano',
    tagline: 'Tall, snow-capped cone built from ash & sticky lava layers',
    match: { silica: 1, gas: 2, crust: 'ring' },
    shape: 'strato',
    style: 'Explosive Ash Plume & Pyroclastic Flow',
    example: 'Mount Fuji (Japan) & Mount St. Helens (USA)',
    temp: '900 °C',
    why: 'At the Ring of Fire, sinking ocean crust adds water and silica to magma. Sticky magma traps lots of gas until pressure blasts towering ash clouds and alternates ash with lava layers.',
    rocks: ['andesite', 'pumice', 'tuff', 'tephra', 'sulphur'],
  },
  {
    id: 'cinder',
    name: 'Cinder Cone',
    tagline: 'Steep little hill piled from frothy lava sparks & cinders',
    match: { silica: 0, gas: 2, crust: 'hotspot' },
    shape: 'cinder',
    style: 'Fire-Fountain Cinder Spray',
    example: 'Parícutin (Mexico) & Sunset Crater (USA)',
    temp: '1,050 °C',
    why: 'Gas-rich basalt magma blasts upward like a fizzy soda fountain! Glowing blobs cool mid-air into spongy cinders called scoria that rain down around the vent to stack a steep, neat cone.',
    rocks: ['scoria', 'basalt', 'tephra', 'olivine'],
  },
  {
    id: 'dome',
    name: 'Lava Dome',
    tagline: 'Slow, bulbous mound of super-thick toothpaste lava',
    match: { silica: 2, gas: 1, crust: 'ring' },
    shape: 'dome',
    style: 'Glowing Dome Growth & Gas Puffs',
    example: 'Lassen Peak (USA) & Soufrière Hills (Montserrat)',
    temp: '780 °C',
    why: 'High-silica rhyolite magma is so thick and sticky it can barely flow at all! Instead of pouring down the hill, it squeezes up like toothpaste from a tube and piles into a crusty glowing dome.',
    rocks: ['obsidian', 'rhyolite', 'dacite', 'pumice', 'quartz'],
  },
  {
    id: 'pillow',
    name: 'Underwater Pillow Ridge',
    tagline: 'Deep-sea crack oozing glowing lava pillows beneath the waves',
    match: { silica: 0, gas: 1, crust: 'ridge' },
    shape: 'pillow',
    style: 'Submarine Pillow-Lava Ooze',
    example: 'Mid-Atlantic Ridge & East Pacific Rise',
    temp: '1,180 °C',
    why: 'Where two ocean plates pull apart, hot magma wells up into icy deep-sea water. The outside instantly freezes into a dark glass skin while hot lava inside inflates round, squishy-looking pillows!',
    rocks: ['basalt', 'gabbro', 'peridotite', 'sulphur', 'columnar-basalt'],
  },
];

export function classifyVolcano(silica, gas, crust) {
  if (crust === 'ridge') return VOLCANO_TYPES[4]; // Underwater Pillow Ridge
  if (silica === 2) return gas === 2 && crust === 'ring' ? VOLCANO_TYPES[1] : VOLCANO_TYPES[3]; // Lava Dome or explosive Strato
  if (silica === 1) return gas >= 1 ? VOLCANO_TYPES[1] : VOLCANO_TYPES[3]; // Stratovolcano or Dome
  // silica === 0 (runny)
  if (gas === 2) return VOLCANO_TYPES[2]; // Cinder Cone
  if (crust === 'ring' && gas === 1) return VOLCANO_TYPES[1]; // Ring of Fire bubbly -> Strato
  return VOLCANO_TYPES[0]; // Shield Volcano
}

export const ROCKS = [
  {
    id: 'pumice', name: 'Pumice', cat: 'Pyroclastic',
    colours: ['#e6dfd3', '#cfc5b4', '#b3a794'], kind: 'holey',
    floats: 'Yes — floats on water!', hardness: 'Medium (6)', where: 'Explosive ash eruptions',
    fact: 'Pumice is frozen lava foam! Thousands of tiny trapped gas bubbles make it so light that it is the only rock that floats on water.',
  },
  {
    id: 'obsidian', name: 'Obsidian', cat: 'Lava Rocks',
    colours: ['#1c1826', '#3d3454', '#09070f'], kind: 'glass',
    floats: 'Sinks', hardness: 'Hard (5.5)', where: 'Lava domes & silica flows',
    fact: 'Obsidian is real volcanic glass. It cooled so fast that minerals had no time to grow into crystals, giving it shiny, curved edges.',
  },
  {
    id: 'basalt', name: 'Basalt', cat: 'Lava Rocks',
    colours: ['#3b3d45', '#2a2c33', '#525661'], kind: 'chunk',
    floats: 'Sinks', hardness: 'Hard (6)', where: 'Shield volcanoes & ocean floor',
    fact: 'Basalt is the most common volcanic rock on Earth—and on the Moon and Mars too! Almost the whole ocean floor is made of dark basalt.',
  },
  {
    id: 'scoria', name: 'Scoria', cat: 'Pyroclastic',
    colours: ['#6e322b', '#4d1f1b', '#96473b'], kind: 'holey',
    floats: 'Sinks', hardness: 'Medium (5)', where: 'Cinder cone fountains',
    fact: 'Scoria looks like a reddish-brown sponge full of big bubble holes, but its walls are thicker and heavier than pumice so it sinks in water.',
  },
  {
    id: 'sulphur', name: 'Sulphur', cat: 'Crystals',
    colours: ['#f7e135', '#d9b516', '#fff58a'], kind: 'crystal',
    floats: 'Sinks', hardness: 'Soft (2)', where: 'Steaming volcanic vents',
    fact: 'Bright lemon-yellow sulphur crystals grow right around hot volcanic steam vents (fumaroles) and smell a bit like boiled eggs!',
  },
  {
    id: 'olivine', name: 'Olivine', cat: 'Crystals',
    colours: ['#6ab536', '#468222', '#a8e36b'], kind: 'crystal',
    floats: 'Sinks', hardness: 'Hard (6.5)', where: 'Hotspot basalt lava',
    fact: 'Olivine is a sparkling olive-green mineral carried up from Earth’s mantle. In Hawaiʻi, eroded olivine grains even make green sand beaches!',
  },
  {
    id: 'granite', name: 'Granite', cat: 'Deep Magma',
    colours: ['#d9c2b2', '#8a7a72', '#473e3c'], kind: 'speckled',
    floats: 'Sinks', hardness: 'Very Hard (6.5)', where: 'Deep magma chambers',
    fact: 'Granite forms when magma cools very slowly underground over millions of years, giving pink, white, and black crystals time to grow big.',
  },
  {
    id: 'tuff', name: 'Volcanic Tuff', cat: 'Pyroclastic',
    colours: ['#d6be9c', '#b59974', '#8f7454'], kind: 'layered',
    floats: 'Sinks', hardness: 'Soft (3.5)', where: 'Compacted ash blankets',
    fact: 'Tuff is made of fine volcanic ash packed and glued together into solid stone. Ancient builders carved cosy homes right into soft tuff cliffs!',
  },
  {
    id: 'rhyolite', name: 'Rhyolite', cat: 'Lava Rocks',
    colours: ['#d8a9a6', '#b88280', '#ebd0ce'], kind: 'banded',
    floats: 'Sinks', hardness: 'Hard (6)', where: 'Sticky lava domes',
    fact: 'Rhyolite is made from the exact same silica-rich magma as granite, except it erupted at the surface and cooled quickly with delicate wavy bands.',
  },
  {
    id: 'andesite', name: 'Andesite', cat: 'Lava Rocks',
    colours: ['#7a7e87', '#585c66', '#a4a9b3'], kind: 'speckled',
    floats: 'Sinks', hardness: 'Hard (6)', where: 'Ring of Fire stratovolcanoes',
    fact: 'Named after the Andes Mountains of South America, grey andesite has medium stickiness and often shows little white mineral specks inside.',
  },
  {
    id: 'peridotite', name: 'Peridotite', cat: 'Deep Magma',
    colours: ['#4f7832', '#2f4d1d', '#86b557'], kind: 'speckled',
    floats: 'Sinks', hardness: 'Very Hard (6.5)', where: 'Earth’s upper mantle',
    fact: 'Peridotite is a heavy, mossy-green rock from deep beneath the crust. Volcanoes occasionally blast chunks of it up like time capsules from the mantle!',
  },
  {
    id: 'quartz', name: 'Quartz Crystal', cat: 'Crystals',
    colours: ['#f4f7ff', '#c9d7f0', '#ffffff'], kind: 'crystal',
    floats: 'Sinks', hardness: 'Very Hard (7)', where: 'Silica-rich volcanic veins',
    fact: 'Quartz grows in neat six-sided pointed prisms wherever hot, silica-rich volcanic water slowly cools inside cracks in rock.',
  },
  {
    id: 'amethyst', name: 'Amethyst Geode', cat: 'Crystals',
    colours: ['#8f4be0', '#5a229e', '#d3a6ff'], kind: 'geode',
    floats: 'Sinks', hardness: 'Very Hard (7)', where: 'Gas pockets in old basalt',
    fact: 'When ancient lava bubbles stay hollow, mineral-rich water seeps in over eons and lines the inside with sparkling purple amethyst crystals!',
  },
  {
    id: 'peles-hair', name: 'Pele’s Hair', cat: 'Lava Rocks',
    colours: ['#d9a23b', '#9e6d1c', '#ffe08a'], kind: 'strands',
    floats: 'Light (fragile)', hardness: 'Brittle glass', where: 'Windy lava fountains',
    fact: 'When strong wind catches droplets bursting from a runny lava fountain, it stretches molten basalt into golden glass threads thinner than hair!',
  },
  {
    id: 'tephra', name: 'Tephra & Lapilli', cat: 'Pyroclastic',
    colours: ['#615955', '#423c3a', '#8c837e'], kind: 'pebbles',
    floats: 'Sinks', hardness: 'Medium (5)', where: 'Falling ash plumes',
    fact: 'Tephra means all the solid bits tossed into the sky by a volcano—from powder-fine ash up to pea-sized "little stones" called lapilli.',
  },
  {
    id: 'gabbro', name: 'Gabbro', cat: 'Deep Magma',
    colours: ['#2d3834', '#1a211f', '#52635c'], kind: 'speckled',
    floats: 'Sinks', hardness: 'Very Hard (6.5)', where: 'Beneath ocean ridges',
    fact: 'Gabbro is basalt’s deep-underground twin! Because it cools slowly beneath mid-ocean ridges, its dark green-black crystals grow big and interlocking.',
  },
  {
    id: 'dacite', name: 'Dacite', cat: 'Lava Rocks',
    colours: ['#9c8c96', '#73656e', '#c9bcc4'], kind: 'chunk',
    floats: 'Sinks', hardness: 'Hard (6)', where: 'Lava domes & spines',
    fact: 'Dacite is thick, pasty lava right between andesite and rhyolite. It famously built the steaming dome inside Mount St. Helens’ crater.',
  },
  {
    id: 'columnar-basalt', name: 'Columnar Basalt', cat: 'Lava Rocks',
    colours: ['#494e59', '#31353d', '#6d7482'], kind: 'columns',
    floats: 'Sinks', hardness: 'Hard (6)', where: 'Thick cooling lava pools',
    fact: 'As a thick pond of basalt lava cools and shrinks evenly, it cracks into amazing natural six-sided stepping stones, like the Giant’s Causeway!',
  },
];

export function rockSvg(r) {
  const [c1, c2, c3] = r.colours;
  let body = '';
  if (r.kind === 'holey') {
    body = `<path d="M18 68 Q10 48 22 30 Q36 14 58 18 Q84 22 86 44 Q90 66 72 72 Q42 78 18 68Z" fill="${c1}" stroke="${c2}" stroke-width="3"/>
      <ellipse cx="34" cy="40" rx="5" ry="3.5" fill="${c2}"/><ellipse cx="52" cy="30" rx="4" ry="3" fill="${c2}"/><ellipse cx="66" cy="44" rx="6" ry="4" fill="${c2}"/>
      <circle cx="44" cy="54" r="4" fill="${c2}"/><circle cx="28" cy="56" r="3" fill="${c2}"/><circle cx="62" cy="60" r="3.5" fill="${c2}"/><circle cx="75" cy="36" r="2.5" fill="${c2}"/>`;
  } else if (r.kind === 'glass') {
    body = `<polygon points="22,68 14,42 36,16 66,18 86,38 76,68 48,74" fill="${c1}" stroke="${c3}" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="36,16 66,18 52,44 26,38" fill="${c2}" opacity=".75"/>
      <path d="M34 26 Q46 32 42 50" stroke="#ffffffaa" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M58 26 L68 38" stroke="#ffffff70" stroke-width="2.5" stroke-linecap="round"/>`;
  } else if (r.kind === 'crystal') {
    body = `<polygon points="34,72 24,38 38,12 52,38 46,72" fill="${c1}" stroke="${c2}" stroke-width="2.5" stroke-linejoin="round"/>
      <polygon points="52,72 48,44 64,20 76,42 68,72" fill="${c3}" stroke="${c2}" stroke-width="2.5" stroke-linejoin="round"/>
      <polygon points="18,72 16,52 28,36 36,52 32,72" fill="${c2}" stroke="${c2}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M38 16 L38 66 M64 24 L62 66" stroke="#ffffff99" stroke-width="2"/>`;
  } else if (r.kind === 'geode') {
    body = `<ellipse cx="50" cy="46" rx="37" ry="29" fill="#6b5c58" stroke="#453a37" stroke-width="3"/>
      <ellipse cx="50" cy="46" rx="28" ry="21" fill="#e6dce8" stroke="#b39db8" stroke-width="2.5"/>
      <ellipse cx="50" cy="46" rx="21" ry="15" fill="${c2}"/>
      <polygon points="36,44 42,34 48,44" fill="${c3}"/><polygon points="46,42 52,32 58,42" fill="${c1}"/><polygon points="56,46 62,37 67,48" fill="${c3}"/>
      <polygon points="38,54 45,45 52,55" fill="${c1}"/><polygon points="50,55 57,46 63,55" fill="${c3}"/>`;
  } else if (r.kind === 'columns') {
    body = `<g stroke="${c2}" stroke-width="2.2" stroke-linejoin="round">
      <polygon points="18,32 30,26 42,32 42,72 18,72" fill="${c1}"/><polygon points="18,32 30,26 42,32 30,38" fill="${c3}"/>
      <polygon points="40,22 52,16 64,22 64,72 40,72" fill="${c2}"/><polygon points="40,22 52,16 64,22 52,28" fill="${c3}"/>
      <polygon points="62,36 74,30 86,36 86,72 62,72" fill="${c1}"/><polygon points="62,36 74,30 86,36 74,42" fill="${c3}"/>
    </g>`;
  } else if (r.kind === 'strands') {
    body = `<path d="M16 58 Q38 18 84 26 M14 66 Q44 30 86 38 M20 72 Q52 40 82 52 M24 44 Q52 24 78 20 M18 52 Q46 48 80 62" stroke="${c1}" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M22 62 Q48 26 84 32 M18 48 Q50 34 80 46" stroke="${c3}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  } else if (r.kind === 'pebbles') {
    body = `<ellipse cx="32" cy="56" rx="16" ry="12" fill="${c1}" stroke="${c2}" stroke-width="2.5"/>
      <ellipse cx="62" cy="54" rx="19" ry="14" fill="${c2}" stroke="#2b2625" stroke-width="2.5"/>
      <ellipse cx="48" cy="36" rx="14" ry="11" fill="${c3}" stroke="${c2}" stroke-width="2.5"/>
      <circle cx="26" cy="34" r="6" fill="${c2}"/><circle cx="76" cy="34" r="5" fill="${c3}"/>`;
  } else if (r.kind === 'layered' || r.kind === 'banded') {
    body = `<path d="M16 64 L22 26 Q50 16 78 26 L84 64 Q50 74 16 64Z" fill="${c1}" stroke="${c2}" stroke-width="3"/>
      <path d="M20 38 Q50 30 80 38" stroke="${c2}" stroke-width="4" fill="none"/>
      <path d="M18 50 Q50 44 82 50" stroke="${c3}" stroke-width="4" fill="none"/>
      <path d="M17 60 Q50 56 83 60" stroke="${c2}" stroke-width="3" fill="none"/>`;
  } else if (r.kind === 'speckled') {
    body = `<path d="M16 64 Q12 40 28 24 Q52 14 74 26 Q90 42 82 64 Q52 76 16 64Z" fill="${c1}" stroke="${c2}" stroke-width="3"/>
      <g fill="${c3}"><circle cx="34" cy="36" r="3.5"/><circle cx="54" cy="30" r="4"/><circle cx="68" cy="44" r="3.5"/><circle cx="44" cy="54" r="4"/><circle cx="60" cy="58" r="3"/></g>
      <g fill="${c2}"><circle cx="44" cy="40" r="3"/><circle cx="28" cy="52" r="3.5"/><circle cx="60" cy="40" r="3"/><circle cx="72" cy="54" r="3"/></g>`;
  } else {
    body = `<path d="M16 64 L22 30 L44 18 L74 24 L86 48 L74 70 L38 72 Z" fill="${c1}" stroke="${c2}" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="44,18 74,24 62,48 36,42" fill="${c3}" opacity=".45"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 84">${body}</svg>`;
}
