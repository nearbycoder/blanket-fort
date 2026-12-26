// 18 World Wonders: All 7 Ancient Wonders + 11 World Marvels with Then & Now canvas scenes & hotspots.

export const WONDERS = [
  // ---- THE 7 ANCIENT WONDERS ----
  {
    id: 'giza', name: 'Great Pyramid of Giza', group: 'Ancient 7', place: 'Egypt', built: 'c. 2560 BCE', status: 'Still standing!',
    art: 'pyramid', skyThen: ['#3b9ad9', '#fbe4a8'], skyNow: ['#6baad4', '#e8d7b7'], ground: '#d9b56c',
    thenFact: 'When newly built for Pharaoh Khufu, it gleamed pure white in polished limestone with a shining gold capstone.',
    nowFact: 'The oldest of the Seven Ancient Wonders — and the only one still standing! Most outer smooth stones wore away, revealing giant stepped blocks.',
    hotspots: [
      { x: 0.50, y: 0.23, title: 'Golden Pyramidion', note: 'Ancient accounts describe a shining cap of gold and silver alloy (electrum) crowning the 146-metre peak.' },
      { x: 0.38, y: 0.56, title: '2.3 Million Stone Blocks', note: 'Skilled Egyptian builders moved massive limestone blocks using sledges, wet sand and gentle earthen ramps.' },
      { x: 0.72, y: 0.74, title: 'Companion Pyramids', note: 'Beside Khufu’s Great Pyramid stand the pyramids of Khafre, Menkaure and the Great Sphinx guarding the desert plateau.' },
    ],
  },
  {
    id: 'babylon', name: 'Hanging Gardens of Babylon', group: 'Ancient 7', place: 'Mesopotamia (Iraq)', built: 'c. 600 BCE', status: 'Mystery of history',
    art: 'gardens', skyThen: ['#2b8ec9', '#ffd89c'], skyNow: ['#7a9ab8', '#dfc9a4'], ground: '#c79a5e',
    thenFact: 'Terraced brick arches overflowed with waterfalls, palms, pomegranates and fragrant flowers lifted by clever water screws!',
    nowFact: 'No ruins of the gardens have ever been confirmed in Babylon — some historians think they stood in nearby Nineveh instead.',
    hotspots: [
      { x: 0.50, y: 0.30, title: 'Rooftop Orchards', note: 'Deep layers of waterproof mudbrick and lead kept giant tree roots watered high above the desert plain.' },
      { x: 0.32, y: 0.55, title: 'Archimedes-Style Water Lifts', note: 'Bronze screw pumps and bucket chains lifted cool river water up to the topmost terraced pools.' },
      { x: 0.69, y: 0.68, title: 'Blue Glazed Bricks', note: 'Babylon’s famous Ishtar Gate sparkled with cobalt-blue glazed tiles showing golden lions and dragons.' },
    ],
  },
  {
    id: 'artemis', name: 'Temple of Artemis', group: 'Ancient 7', place: 'Ephesus (Turkey)', built: 'c. 550 BCE', status: 'One tall column remains',
    art: 'artemis', skyThen: ['#3399db', '#e8f5ff'], skyNow: ['#7ea9c9', '#dfe8ed'], ground: '#8fa868',
    thenFact: 'Built completely of gleaming white marble with 127 carved columns, it was twice as wide as the Parthenon!',
    nowFact: 'After floods and earthquakes destroyed the temple, archaeologists re-erected a single lone marble column where storks love to nest.',
    hotspots: [
      { x: 0.50, y: 0.30, title: 'Carved Marble Pediment', note: 'Sculptors painted the marble triangular roof gable in bright reds, blues and real gold leaf.' },
      { x: 0.34, y: 0.56, title: 'Forest of 127 Columns', note: 'Each towering 18-metre marble pillar stood on a carved drum showing scenes from ancient Greek myths.' },
      { x: 0.68, y: 0.72, title: 'Marshy Foundation', note: 'Builders packed charcoal and sheepskins under the temple so soft marsh soil would cushion it during earthquakes!' },
    ],
  },
  {
    id: 'zeus', name: 'Statue of Zeus at Olympia', group: 'Ancient 7', place: 'Olympia (Greece)', built: 'c. 435 BCE', status: 'Lost in ancient times',
    art: 'zeus', skyThen: ['#3b4d7a', '#c99352'], skyNow: ['#769fc4', '#dbe8c8'], ground: '#9e9278',
    thenFact: 'Sculptor Phidias crafted a 12-metre seated Zeus from ivory and gleaming gold inside Olympia’s grand temple.',
    nowFact: 'Today visitors walk among weathered limestone temple drums in sunny Olympia, where the very first Olympic Games began!',
    hotspots: [
      { x: 0.50, y: 0.28, title: 'Ivory & Gold Crown', note: 'Zeus wore an olive-branch wreath and sat so tall that writers joked he would bump the roof if he stood up!' },
      { x: 0.36, y: 0.58, title: 'Reflective Oil Pool', note: 'A shallow pool of glistening olive oil sat right in front of the statue to reflect warm torchlight upward.' },
      { x: 0.67, y: 0.66, title: 'Phidias’s Workshop', note: 'Archaeologists actually found the sculptor’s clay moulds and his personal drinking cup inscribed “I belong to Phidias”!' },
    ],
  },
  {
    id: 'mausoleum', name: 'Mausoleum at Halicarnassus', group: 'Ancient 7', place: 'Bodrum (Turkey)', built: 'c. 350 BCE', status: 'Ruined foundations',
    art: 'mausoleum', skyThen: ['#3693d4', '#f7dfb5'], skyNow: ['#75a3c4', '#e3dec8'], ground: '#b8a98a',
    thenFact: 'A grand marble tomb topped with a stepped pyramid and a bronze four-horse chariot — it gave us the word “mausoleum”!',
    nowFact: 'Earthquakes toppled the columns in the Middle Ages, leaving mossy stone foundations and carved marble blocks in museums.',
    hotspots: [
      { x: 0.50, y: 0.22, title: 'Four-Horse Chariot', note: 'At the very top of the 24-step marble pyramid stood a giant bronze chariot pulled by four prancing horses.' },
      { x: 0.36, y: 0.52, title: '36 Slim Columns', note: 'Famous Greek sculptors competed to carve lifelike statues standing between every pair of outer columns.' },
      { x: 0.66, y: 0.72, title: 'Reused Castle Stones', note: 'Hundreds of years later, medieval builders reused fallen green stones from the Mausoleum to construct Bodrum Castle nearby.' },
    ],
  },
  {
    id: 'colossus', name: 'Colossus of Rhodes', group: 'Ancient 7', place: 'Rhodes (Greece)', built: 'c. 280 BCE', status: 'Fell in an earthquake',
    art: 'colossus', skyThen: ['#2b8cc9', '#ffe199'], skyNow: ['#5fa1cc', '#d4ebf5'], ground: '#2a7da6',
    thenFact: 'A shimmering 33-metre bronze statue of the sun god Helios stood beside Rhodes harbour, nearly as tall as the Statue of Liberty!',
    nowFact: 'An earthquake snapped the statue at the knees after just 54 years; today peaceful sailboats glide past Rhodes harbour piers.',
    hotspots: [
      { x: 0.50, y: 0.23, title: 'Radiant Sun Crown', note: 'Sharp bronze sunbeams fanned out from Helios’s head, catching the Mediterranean morning sun for ships miles away.' },
      { x: 0.39, y: 0.52, title: 'Iron & Stone Skeleton', note: 'Engineers built an inner frame of iron rods and stone blocks, then hammered gleaming bronze plates onto the outside.' },
      { x: 0.68, y: 0.74, title: 'Harbour Myth', note: 'Old drawings showed ships sailing between his legs, though archaeologists know he actually stood solidly on a harbour pedestal!' },
    ],
  },
  {
    id: 'alexandria', name: 'Lighthouse of Alexandria', group: 'Ancient 7', place: 'Alexandria (Egypt)', built: 'c. 280 BCE', status: 'Blocks lie under the sea',
    art: 'lighthouse', skyThen: ['#1d3b6b', '#f29e52'], skyNow: ['#5494c4', '#cce6f4'], ground: '#1f709c',
    thenFact: 'Over 100 metres tall! A polished bronze mirror reflected sunshine by day and a roaring fire guided ships by night.',
    nowFact: 'Earthquakes toppled the tower into the harbour, where divers can still spot giant sunken granite blocks on the seabed.',
    hotspots: [
      { x: 0.50, y: 0.20, title: 'Mirror & Beacon Fire', note: 'Sailors reported seeing the lighthouse beam over 45 kilometres out across the dark Mediterranean Sea!' },
      { x: 0.42, y: 0.50, title: 'Three-Tier Design', note: 'Square at the bottom, eight-sided in the middle, and round at the lantern top — the blueprint for modern lighthouses.' },
      { x: 0.66, y: 0.75, title: 'Underwater Archaeology', note: 'In 1994, marine archaeologists mapped thousands of carved lighthouse blocks resting right under Alexandria’s waves.' },
    ],
  },

  // ---- 11 WORLD MARVELS ----
  {
    id: 'petra', name: 'Petra (Al-Khazneh)', group: 'World Marvel', place: 'Jordan', built: 'c. 300 BCE', status: 'Carved in rose rock!',
    art: 'petra', skyThen: ['#338ac4', '#f7cc99'], skyNow: ['#5c9ac4', '#e8c49e'], ground: '#c47b59',
    thenFact: 'Nabataean builders carved the entire rose-pink Treasury straight into desert sandstone cliffs, bustling with spice caravans.',
    nowFact: 'Walk through the narrow canyon called the Siq and the rose-red facade still glows warmly in the Jordanian desert sun!',
    hotspots: [
      { x: 0.50, y: 0.28, title: 'Top-Down Carving', note: 'Stone carvers began at the very top of the cliff and chiselled downward so falling dust never ruined finished details.' },
      { x: 0.34, y: 0.58, title: 'Hidden Water Channels', note: 'Clever clay pipes and rock cisterns caught rare desert flash floods to supply Petra with cool water all year round.' },
      { x: 0.68, y: 0.74, title: 'Rose-Red City', note: 'Iron and manganese minerals swirl pink, peach and gold stripes right through Petra’s natural sandstone cliffs.' },
    ],
  },
  {
    id: 'machu-picchu', name: 'Machu Picchu', group: 'World Marvel', place: 'Peru', built: 'c. 1450 CE', status: 'Cloud-forest citadel',
    art: 'machu', skyThen: ['#3899d4', '#d8f2e0'], skyNow: ['#6aa7c9', '#d2e6de'], ground: '#4a8a48',
    thenFact: 'High in the misty Andes, Inca builders grew maize on green stepped terraces and fitted granite stones without any mortar!',
    nowFact: 'Thatched wooden roofs vanished long ago, yet the precision-fitted stone walls still survive Andean earthquakes while llamas graze!',
    hotspots: [
      { x: 0.50, y: 0.24, title: 'Huayna Picchu Peak', note: 'The dramatic sugarloaf mountain behind the citadel hides a winding stone staircase built by Inca mountaineers.' },
      { x: 0.36, y: 0.58, title: 'Mortar-Free Stones', note: 'Inca masons shaped boulders so snugly that not even a blade of grass fits between them — they wiggle safely during quakes!' },
      { x: 0.68, y: 0.72, title: 'Farming Terraces', note: 'Hundreds of stair-stepped stone terraces prevented mountain landslides and created warm microclimates for potatoes and corn.' },
    ],
  },
  {
    id: 'angkor-wat', name: 'Angkor Wat', group: 'World Marvel', place: 'Cambodia', built: 'c. 1150 CE', status: 'Largest temple on Earth',
    art: 'angkor', skyThen: ['#358cc7', '#ffd68c'], skyNow: ['#5b95bd', '#f2cf9b'], ground: '#4d8754',
    thenFact: 'Five lotus-bud sandstone towers rose above a shining lotus moat at the heart of the vast Khmer capital city.',
    nowFact: 'Still a living temple today! At sunrise, all five mossy stone towers mirror perfectly in the calm water pools.',
    hotspots: [
      { x: 0.50, y: 0.26, title: 'Five Lotus Towers', note: 'The five pineapple-shaped towers represent the mythical peaks of Mount Meru rising above the surrounding moat.' },
      { x: 0.35, y: 0.56, title: 'Storybook Carvings', note: 'Over 800 metres of stone gallery walls are carved with dancers, elephants, ships and ancient Cambodian epics.' },
      { x: 0.66, y: 0.78, title: 'Giant Engineering Moat', note: 'The 190-metre-wide water moat did not just look peaceful — it kept sandy soil evenly damp so the heavy stone temple never tilted!' },
    ],
  },
  {
    id: 'chichen-itza', name: 'Chichen Itza (El Castillo)', group: 'World Marvel', place: 'Mexico', built: 'c. 800 CE', status: 'Maya calendar pyramid',
    art: 'chichen', skyThen: ['#2b92cc', '#d4f5dc'], skyNow: ['#5ca2cc', '#d9ebde'], ground: '#599449',
    thenFact: 'Painted bright stucco red and cream, the Maya step pyramid marked the seasons with dramatic shadows and echoing claps!',
    nowFact: 'Weathered to warm limestone surrounded by jungle, El Castillo still creates a slithering serpent shadow every spring and autumn equinox.',
    hotspots: [
      { x: 0.50, y: 0.28, title: '365 Calendar Steps', note: 'Four staircases have 91 steps each plus the top temple platform — 91 × 4 + 1 = 365 steps, one for every day of the solar year!' },
      { x: 0.36, y: 0.58, title: 'Equinox Shadow Serpent', note: 'Twice a year, triangles of sunlight crawl down the staircase side to join the carved stone feathered serpent head at the base.' },
      { x: 0.66, y: 0.72, title: 'Quetzal Bird Echo', note: 'If you clap your hands right in front of the stairs, the pyramid bounces back a musical chirp just like a tropical quetzal bird!' },
    ],
  },
  {
    id: 'stonehenge', name: 'Stonehenge', group: 'World Marvel', place: 'England', built: 'c. 2500 BCE', status: 'Prehistoric stone circle',
    art: 'stonehenge', skyThen: ['#3e7ab8', '#ffd994'], skyNow: ['#7694b0', '#dce6eb'], ground: '#64964c',
    thenFact: 'A complete ring of 30 standing sarsen stones capped with interlocking lintels aligned precisely with the summer solstice sunrise.',
    nowFact: 'About half the stones still stand proudly on Salisbury Plain, older than the pyramids’ completion and still welcoming solstice sunrises!',
    hotspots: [
      { x: 0.50, y: 0.34, title: 'Stone LEGO Joints', note: 'Neolithic builders carved bumps and sockets (mortise and tenon) into hard stone just like wooden carpentry so lintels locked tight.' },
      { x: 0.34, y: 0.60, title: 'Travelling Bluestones', note: 'The smaller inner bluestones came all the way from the Preseli Hills in Wales — over 220 kilometres away!' },
      { x: 0.70, y: 0.50, title: 'Solstice Alignment', note: 'On the longest day of the year, the rising sun shines straight past the Heel Stone right into the centre of the circle.' },
    ],
  },
  {
    id: 'great-wall', name: 'Great Wall of China', group: 'World Marvel', place: 'China', built: 'c. 220 BCE – 1644 CE', status: 'Over 21,000 km long!',
    art: 'wall', skyThen: ['#3d8dc9', '#f5e1b8'], skyNow: ['#6ba0c4', '#e0e8ed'], ground: '#628a52',
    thenFact: 'Watchtowers sent smoke signals by day and lantern beacons by night along stone battlements winding like a dragon over mountain ridges.',
    nowFact: 'Restored brick sections welcome hikers while wild mossy stretches weave quietly through pine hills and autumn maples.',
    hotspots: [
      { x: 0.48, y: 0.36, title: 'Sticky Rice Mortar', note: 'Ming dynasty masons mixed sticky rice flour into their lime mortar, making bricks bond so tightly weeds still struggle to grow between them!' },
      { x: 0.28, y: 0.54, title: 'Beacon Signal Towers', note: 'Using wolves-dung smoke puffs and fire signals, warnings could race hundreds of kilometres across mountains in just hours.' },
      { x: 0.72, y: 0.66, title: 'Many Linked Walls', note: 'Rather than one single wall, generations of builders linked walls, forts and mountain passes stretching over 21,000 kilometres.' },
    ],
  },
  {
    id: 'colosseum', name: 'The Colosseum', group: 'World Marvel', place: 'Rome (Italy)', built: '80 CE', status: 'Iconic Roman arena',
    art: 'colosseum', skyThen: ['#3390cf', '#ffe6ba'], skyNow: ['#6ba5cf', '#e8dfd1'], ground: '#bda984',
    thenFact: 'Covered in bright travertine marble with 80 numbered entrance arches, cloth sun-sails overhead, and seating for 50,000 Romans!',
    nowFact: 'Part of the outer ring collapsed in medieval earthquakes, revealing the fascinating maze of stone corridors beneath the arena floor.',
    hotspots: [
      { x: 0.50, y: 0.28, title: 'Giant Sun Awning', note: 'Roman sailors hoisted a huge canvas canopy called the velarium over the top rim to shade spectators on hot summer days!' },
      { x: 0.34, y: 0.56, title: '80 Speedy Exits', note: 'With numbered arches matching pottery ticket shards, 50,000 people could leave the stadium in under fifteen minutes.' },
      { x: 0.66, y: 0.72, title: 'Underground Trapdoors', note: 'Hidden wooden lifts and pulleys below the sandy floor raised scenery trees and stage props dramatically into the arena.' },
    ],
  },
  {
    id: 'taj-mahal', name: 'Taj Mahal', group: 'World Marvel', place: 'Agra (India)', built: '1653 CE', status: 'Shining marble jewel',
    art: 'taj', skyThen: ['#4b8ec9', '#ffd1b8'], skyNow: ['#6ba4cf', '#f7dbc8'], ground: '#5e9658',
    thenFact: 'Over 20,000 artisans inlaid glowing white Makrana marble with jasper, jade and turquoise flowers beside mirror reflecting pools.',
    nowFact: 'Almost unchanged nearly 400 years later! Its marble blushes soft pink at dawn, dazzling white at noon and golden under moonlight.',
    hotspots: [
      { x: 0.50, y: 0.24, title: 'Onion Marble Dome', note: 'The graceful central dome rises 73 metres high and is topped by a bronze finial shaped like a crescent and lotus.' },
      { x: 0.25, y: 0.46, title: 'Clever Leaning Minarets', note: 'The four slender corner towers lean outward by a tiny fraction so if an earthquake strikes they fall away from the main dome!' },
      { x: 0.50, y: 0.78, title: 'Symmetrical Mirror Garden', note: 'Charbagh Persian-style gardens and a long shimmering water channel frame the Taj Mahal in perfect left-right symmetry.' },
    ],
  },
  {
    id: 'acropolis', name: 'Acropolis & Parthenon', group: 'World Marvel', place: 'Athens (Greece)', built: '438 BCE', status: 'Crowning Athens hill',
    art: 'parthenon', skyThen: ['#2b8cd4', '#e6f5ff'], skyNow: ['#64a3d1', '#e8edf2'], ground: '#a6967a',
    thenFact: 'Perched atop rocky Acropolis hill, the Parthenon shone in white marble trimmed with vivid blue and red painted sculptures.',
    nowFact: 'Even without its roof, the Parthenon’s optical illusions remain: every column leans slightly inward so it looks perfectly straight!',
    hotspots: [
      { x: 0.50, y: 0.30, title: 'No Straight Lines!', note: 'Greek architects gently curved the floor upward in the middle and swelled each column slightly so our eyes see crisp perfection.' },
      { x: 0.35, y: 0.56, title: 'Pentelic Marble Glow', note: 'Quarried from nearby Mount Pentelicus, tiny traces of iron give the marble a warm honey-gold shimmer at sunset.' },
      { x: 0.68, y: 0.70, title: 'Sacred Olive Tree', note: 'Myth says Athena won the city’s name by gifting Athens an olive tree — and an olive tree still grows beside the Erechtheion!' },
    ],
  },
  {
    id: 'zimbabwe', name: 'Great Zimbabwe', group: 'World Marvel', place: 'Zimbabwe', built: 'c. 1100 – 1450 CE', status: 'Dry-stone royal city',
    art: 'zimbabwe', skyThen: ['#388ec7', '#ffe29e'], skyNow: ['#6aa2c4', '#e3d9b8'], ground: '#78964e',
    thenFact: 'A thriving southern African trading capital where master masons stacked curved 11-metre granite walls without a single drop of mortar!',
    nowFact: 'The Great Enclosure’s sweeping stone walls and tall conical tower still stand proudly among golden savanna grasses and granite hills.',
    hotspots: [
      { x: 0.52, y: 0.38, title: 'The Conical Tower', note: 'Standing 10 metres tall inside the Great Enclosure, this solid stone tower is shaped like a giant traditional grain store.' },
      { x: 0.34, y: 0.60, title: 'Chevron Granite Pattern', note: 'Builders arranged flat split granite blocks into zig-zag chevron patterns high along the sweeping curved walls — all mortar-free!' },
      { x: 0.69, y: 0.70, title: 'Soapstone Birds', note: 'Eight carved soapstone bird statues discovered here became the proud national emblem on Zimbabwe’s flag.' },
    ],
  },
  {
    id: 'easter-island', name: 'Easter Island Moai', group: 'World Marvel', place: 'Rapa Nui (Chile)', built: 'c. 1250 – 1500 CE', status: 'Nearly 900 volcanic statues',
    art: 'moai', skyThen: ['#2b8fd1', '#c9f0ff'], skyNow: ['#5b95bd', '#d4e8f0'], ground: '#6a964e',
    thenFact: 'Rapa Nui carvers sculpted giant volcanic stone ancestors, crowned them with red scoria topknots and set white coral eyes looking over villages!',
    nowFact: 'Today grassy hills surround the majestic weathered Moai gazing serenely inland across Rapa Nui while Pacific waves crash behind them.',
    hotspots: [
      { x: 0.50, y: 0.28, title: 'Red Stone Pukao', note: 'Many Moai wore cylindrical red volcanic stone topknots called pukao, quarried from a completely different volcano on the island.' },
      { x: 0.36, y: 0.52, title: 'White Coral Eyes', note: 'When placed on ceremonial platforms, white coral and dark obsidian eyes were fitted so the ancestors could “watch over” their people.' },
      { x: 0.68, y: 0.70, title: 'How They “Walked”', note: 'Island legends say the Moai walked! Modern experiments showed teams with three ropes can rock a 5-tonne statue gently side-to-side forward!' },
    ],
  },
];

// Draw one half (either Then=0 or Now=1) of any of the 18 wonders with recognizable, joyful procedural art!
export function drawWonderHalf(c, w, h, wonder, isNow, t) {
  const [skyTop, skyBot] = isNow ? wonder.skyNow : wonder.skyThen;
  const sg = c.createLinearGradient(0, 0, 0, h * 0.74);
  sg.addColorStop(0, skyTop);
  sg.addColorStop(1, skyBot);
  c.fillStyle = sg;
  c.fillRect(0, 0, w, h);

  // Sun / clouds
  c.fillStyle = isNow ? '#fff8debb' : '#ffe682ee';
  c.beginPath(); c.arc(w * (isNow ? 0.82 : 0.2), h * 0.2, 26, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#ffffff88';
  for (let i = 0; i < 3; i++) {
    const cx = ((w * (0.18 + i * 0.32) + t * (isNow ? 4 : 2)) % (w + 100)) - 50;
    const cy = h * (0.14 + (i % 2) * 0.08);
    c.beginPath(); c.arc(cx, cy, 18, 0, Math.PI * 2); c.arc(cx + 16, cy - 5, 14, 0, Math.PI * 2); c.arc(cx + 30, cy + 2, 13, 0, Math.PI * 2); c.fill();
  }

  // Ground plane
  c.fillStyle = wonder.ground;
  c.fillRect(0, h * 0.72, w, h * 0.28);

  const cx = w * 0.5, gy = h * 0.74;
  const sc = Math.min(w / 620, h / 350);

  c.save();
  c.translate(cx, gy);
  c.scale(sc, sc);

  switch (wonder.art) {
    case 'pyramid': {
      // Distant companion pyramid
      c.fillStyle = isNow ? '#c29958' : '#e8dec5';
      c.beginPath(); c.moveTo(70, 0); c.lineTo(165, -110); c.lineTo(245, 0); c.closePath(); c.fill();
      // Main Great Pyramid
      c.fillStyle = isNow ? '#c99c52' : '#f7f1df';
      c.beginPath(); c.moveTo(-195, 0); c.lineTo(0, -185); c.lineTo(195, 0); c.closePath(); c.fill();
      c.fillStyle = isNow ? '#a67b38' : '#dcd2b8';
      c.beginPath(); c.moveTo(0, -185); c.lineTo(195, 0); c.lineTo(0, 0); c.closePath(); c.fill();
      if (!isNow) {
        // Shining golden pyramidion!
        c.fillStyle = '#ffd43b';
        c.beginPath(); c.moveTo(-26, -160); c.lineTo(0, -185); c.lineTo(26, -160); c.closePath(); c.fill();
      } else {
        // Stepped weathered limestone lines
        c.strokeStyle = '#8c652b55'; c.lineWidth = 2;
        for (let y = -16; y > -170; y -= 14) {
          const hw = 195 * (1 + y / 185);
          c.beginPath(); c.moveTo(-hw, y); c.lineTo(hw, y); c.stroke();
        }
      }
      break;
    }
    case 'gardens': {
      if (!isNow) {
        // Lush tiered arches + waterfalls + palms!
        for (let tier = 0; tier < 4; tier++) {
          const tw = 260 - tier * 52, ty = -tier * 40 - 40;
          c.fillStyle = tier % 2 ? '#d9a468' : '#c79054';
          c.fillRect(-tw / 2, ty, tw, 40);
          c.fillStyle = '#3b2412';
          for (let x = -tw / 2 + 16; x < tw / 2 - 14; x += 34) {
            c.beginPath(); c.arc(x + 8, ty + 24, 9, Math.PI, 0); c.lineTo(x + 17, ty + 40); c.lineTo(x - 1, ty + 40); c.closePath(); c.fill();
          }
          // Hanging vines & green trees
          c.fillStyle = '#338c46';
          for (let x = -tw / 2 + 6; x <= tw / 2 - 6; x += 24) {
            c.beginPath(); c.arc(x, ty - 4, 13, 0, Math.PI * 2); c.fill();
            c.fillRect(x - 2, ty, 4, 18);
          }
        }
        // Shimmering waterfall ribbons
        c.fillStyle = '#6be2ffbb';
        c.fillRect(-38, -160, 12, 160);
        c.fillRect(28, -120, 10, 120);
      } else {
        // Sun-baked Mesopotamian mudbrick mound ruins
        c.fillStyle = '#b58d5e';
        c.beginPath(); c.moveTo(-180, 0); c.lineTo(-90, -56); c.lineTo(40, -68); c.lineTo(170, 0); c.closePath(); c.fill();
        c.fillStyle = '#997246';
        c.fillRect(-80, -34, 48, 34); c.fillRect(24, -44, 58, 44);
      }
      break;
    }
    case 'artemis':
    case 'parthenon': {
      const isParthenon = wonder.art === 'parthenon';
      c.fillStyle = '#d9d4c7';
      c.fillRect(-190, -14, 380, 16);
      if (!isNow) {
        // Full classical marble temple with columns & painted pediment!
        const cols = isParthenon ? 8 : 9;
        for (let i = 0; i < cols; i++) {
          const x = -165 + i * (330 / (cols - 1));
          c.fillStyle = '#faf7f0';
          c.fillRect(x - 8, -126, 16, 112);
          c.fillStyle = '#e0d9c8';
          c.fillRect(x - 12, -132, 24, 7);
        }
        c.fillStyle = '#f2ede0'; c.fillRect(-182, -144, 364, 14);
        c.fillStyle = '#c43e33';
        c.beginPath(); c.moveTo(-190, -144); c.lineTo(0, -196); c.lineTo(190, -144); c.closePath(); c.fill();
        c.strokeStyle = '#f7f2e6'; c.lineWidth = 7; c.stroke();
      } else if (isParthenon) {
        // Parthenon ruins: weathered honey-marble colonnade without roof
        for (let i = 0; i < 8; i++) {
          const x = -165 + i * (330 / 7);
          const ch = i === 4 ? 76 : 110;
          c.fillStyle = '#d9c8a9';
          c.fillRect(x - 8, -14 - ch, 16, ch);
        }
        c.fillStyle = '#ccb895'; c.fillRect(-174, -134, 180, 12);
        c.beginPath(); c.moveTo(-176, -134); c.lineTo(-40, -168); c.lineTo(-40, -134); c.closePath(); c.fill();
      } else {
        // Temple of Artemis today: one famous reconstructed marble column + scattered drums!
        c.fillStyle = '#ded6c5';
        c.fillRect(-10, -136, 18, 122);
        c.fillRect(-14, -142, 26, 7);
        c.fillStyle = '#c7beaa';
        c.fillRect(-90, -20, 26, 18); c.fillRect(58, -18, 32, 16);
      }
      break;
    }
    case 'zeus': {
      if (!isNow) {
        // Cosy temple interior + giant golden-ivory seated Zeus!
        c.fillStyle = '#473026'; c.fillRect(-190, -196, 380, 196);
        c.fillStyle = '#b58d52'; c.fillRect(-90, -146, 180, 146); // Throne
        c.fillStyle = '#ffdf78'; c.beginPath(); c.roundRect(-54, -108, 108, 92, 14); c.fill(); // Golden robe
        c.fillStyle = '#fff3db'; c.beginPath(); c.arc(0, -138, 24, 0, Math.PI * 2); c.fill(); // Ivory head
        c.fillStyle = '#f5cb42'; c.fillRect(-20, -164, 40, 8); // Crown
        // Staff
        c.strokeStyle = '#ffd24d'; c.lineWidth = 5;
        c.beginPath(); c.moveTo(64, -172); c.lineTo(64, -8); c.stroke();
        // Reflective oil pool
        c.fillStyle = '#29486688'; c.fillRect(-110, -6, 220, 14);
      } else {
        // Olympia grassy temple ruins & fallen column drums
        c.fillStyle = '#bfb39b'; c.fillRect(-165, -18, 330, 18);
        for (const [rx, ry] of [[-110, -34], [-40, -28], [46, -34], [120, -28]]) {
          c.fillStyle = '#d1c6b0'; c.beginPath(); c.ellipse(rx, ry, 18, 13, 0.2, 0, Math.PI * 2); c.fill();
        }
        c.fillStyle = '#c7bba3'; c.fillRect(-12, -88, 22, 70);
      }
      break;
    }
    case 'mausoleum': {
      if (!isNow) {
        c.fillStyle = '#efe7d8'; c.fillRect(-140, -76, 280, 76); // Base podium
        for (let i = 0; i < 9; i++) c.fillRect(-130 + i * 31, -138, 12, 62); // Colonnade
        // Stepped pyramid roof
        for (let s = 0; s < 5; s++) {
          const sw = 280 - s * 46;
          c.fillStyle = s % 2 ? '#e3d9c5' : '#f5efe2';
          c.fillRect(-sw / 2, -148 - s * 10, sw, 10);
        }
        // Golden chariot on top!
        c.fillStyle = '#d9a032'; c.fillRect(-28, -206, 56, 16);
      } else {
        // Low stone foundations & grass
        c.fillStyle = '#b0a694'; c.fillRect(-145, -24, 290, 24);
        c.fillStyle = '#998f7d'; c.fillRect(-60, -42, 44, 18); c.fillRect(32, -36, 62, 12);
      }
      break;
    }
    case 'colossus': {
      // Harbour water & stone pier
      c.fillStyle = '#c7b899'; c.fillRect(-90, -26, 180, 28);
      if (!isNow) {
        // Towering bronze Helios statue!
        c.fillStyle = '#c97e38';
        c.fillRect(-26, -98, 18, 72); c.fillRect(8, -98, 18, 72);
        c.beginPath(); c.roundRect(-34, -158, 68, 66, 12); c.fill();
        // Raised torch arm!
        c.save(); c.translate(28, -146); c.rotate(-0.45);
        c.fillRect(0, -48, 14, 52);
        c.fillStyle = '#ffe159'; c.beginPath(); c.arc(7, -56, 11 + Math.sin(t * 5) * 2, 0, Math.PI * 2); c.fill();
        c.restore();
        c.fillStyle = '#d98f45'; c.beginPath(); c.arc(0, -174, 18, 0, Math.PI * 2); c.fill();
        // Sun rays crown
        c.strokeStyle = '#ffd24d'; c.lineWidth = 3;
        for (let i = -3; i <= 3; i++) {
          const a = -Math.PI / 2 + i * 0.35;
          c.beginPath(); c.moveTo(Math.cos(a) * 18, -174 + Math.sin(a) * 18); c.lineTo(Math.cos(a) * 32, -174 + Math.sin(a) * 32); c.stroke();
        }
      } else {
        // Peaceful Rhodes harbour pier & tiny sailboat today
        c.fillStyle = '#fff';
        c.beginPath(); c.moveTo(80, -18); c.lineTo(80, -64); c.lineTo(116, -24); c.closePath(); c.fill();
        c.fillStyle = '#c9493b'; c.fillRect(68, -18, 52, 10);
      }
      break;
    }
    case 'lighthouse': {
      // Rocky Pharos island
      c.fillStyle = '#b59d78'; c.beginPath(); c.ellipse(0, 0, 140, 22, 0, 0, Math.PI * 2); c.fill();
      if (!isNow) {
        c.fillStyle = '#f2ead8'; c.fillRect(-52, -96, 104, 96);
        c.fillStyle = '#e6dcc5'; c.fillRect(-38, -150, 76, 54);
        c.fillStyle = '#f2ead8'; c.fillRect(-24, -186, 48, 36);
        // Blazing beacon fire & light beams!
        c.fillStyle = '#ffe56b55';
        c.beginPath(); c.moveTo(0, -174); c.lineTo(-280, -210); c.lineTo(-280, -136); c.closePath(); c.fill();
        c.beginPath(); c.moveTo(0, -174); c.lineTo(280, -210); c.lineTo(280, -136); c.closePath(); c.fill();
        c.fillStyle = '#ff9826'; c.beginPath(); c.arc(0, -172, 13 + Math.sin(t * 6) * 2, 0, Math.PI * 2); c.fill();
      } else {
        // Medieval Qaitbay fort + submerged blocks under waves!
        c.fillStyle = '#ccb693'; c.fillRect(-72, -62, 144, 62);
        c.fillStyle = '#b8a27f'; c.fillRect(-24, -84, 48, 22);
        c.fillStyle = '#1d567899';
        c.fillRect(-130, 14, 34, 14); c.fillRect(54, 18, 42, 16);
      }
      break;
    }
    case 'petra': {
      // Rose-red sandstone cliffs flanking Treasury!
      c.fillStyle = isNow ? '#a65c42' : '#bd6749';
      c.fillRect(-320, -220, 175, 220);
      c.fillRect(145, -220, 175, 220);
      // Carved Treasury facade
      c.fillStyle = isNow ? '#d98a6c' : '#f2a183';
      c.fillRect(-125, -176, 250, 176);
      c.fillStyle = '#5e2c1c';
      c.fillRect(-20, -68, 40, 68);
      for (let i = 0; i < 6; i++) {
        c.fillStyle = isNow ? '#c77a5c' : '#ffc2a8';
        c.fillRect(-112 + i * 42, -92, 14, 92);
      }
      // Broken pediment + central urn tholos
      c.fillStyle = isNow ? '#c47254' : '#f7b296';
      c.beginPath(); c.moveTo(-125, -96); c.lineTo(0, -124); c.lineTo(125, -96); c.closePath(); c.fill();
      c.beginPath(); c.roundRect(-26, -166, 52, 62, 12); c.fill();
      break;
    }
    case 'machu': {
      // Dramatic Huayna Picchu peak behind
      c.fillStyle = '#3b7546';
      c.beginPath(); c.moveTo(-40, 0); c.lineTo(80, -196); c.lineTo(220, 0); c.closePath(); c.fill();
      // Green stone terraces
      for (let i = 0; i < 5; i++) {
        c.fillStyle = '#559648'; c.fillRect(-220 + i * 16, -24 - i * 18, 220, 18);
        c.fillStyle = '#9aa0a6'; c.fillRect(-220 + i * 16, -12 - i * 18, 220, 6);
      }
      // Stone Inca houses (with thatched roofs in THEN, open stone walls in NOW!)
      for (const hx of [-130, -40, 48]) {
        c.fillStyle = '#b5b8bd'; c.fillRect(hx, -96, 56, 36);
        c.fillStyle = '#474c52'; c.fillRect(hx + 20, -82, 16, 22);
        if (!isNow) {
          c.fillStyle = '#d9b566';
          c.beginPath(); c.moveTo(hx - 8, -96); c.lineTo(hx + 28, -128); c.lineTo(hx + 64, -96); c.closePath(); c.fill();
        }
      }
      break;
    }
    case 'angkor': {
      // Reflecting lotus pool in foreground
      c.fillStyle = '#4fa6cf88'; c.fillRect(-260, 4, 520, 56);
      c.fillStyle = isNow ? '#8c897d' : '#c9b58e';
      c.fillRect(-190, -56, 380, 56);
      // Five iconic lotus towers!
      for (const [tx, th, tw] of [[-128, 108, 34], [-64, 134, 42], [0, 168, 52], [64, 134, 42], [128, 108, 34]]) {
        c.fillStyle = isNow ? '#7d7a6e' : '#d6c198';
        c.beginPath();
        c.moveTo(tx - tw / 2, -52);
        c.quadraticCurveTo(tx - tw * 0.4, -th, tx, -th - 18);
        c.quadraticCurveTo(tx + tw * 0.4, -th, tx + tw / 2, -52);
        c.closePath(); c.fill();
      }
      break;
    }
    case 'chichen': {
      // 9-tiered Maya El Castillo pyramid
      for (let i = 0; i < 9; i++) {
        const sw = 280 - i * 24;
        c.fillStyle = isNow ? (i % 2 ? '#b8b09c' : '#a8a08d') : (i % 2 ? '#e06348' : '#f2e8d5');
        c.fillRect(-sw / 2, -16 - i * 16, sw, 16);
      }
      // Top temple box
      c.fillStyle = isNow ? '#b5ad98' : '#f5ecd8';
      c.fillRect(-34, -184, 68, 28);
      c.fillStyle = '#2e2620'; c.fillRect(-12, -174, 24, 18);
      // Central staircase!
      c.fillStyle = isNow ? '#cfc7b4' : '#fff8eb';
      c.beginPath(); c.moveTo(-36, 0); c.lineTo(-18, -158); c.lineTo(18, -158); c.lineTo(36, 0); c.closePath(); c.fill();
      break;
    }
    case 'stonehenge': {
      // Ring of standing sarsen trilithons!
      const pillars = isNow ? [-140, -86, -24, 26, 90] : [-156, -110, -64, -18, 28, 74, 120, 156];
      c.fillStyle = isNow ? '#7d827e' : '#9aa19c';
      for (const px of pillars) {
        c.beginPath(); c.roundRect(px - 14, -108, 28, 108, 4); c.fill();
      }
      // Top lintel stones!
      if (!isNow) {
        c.fillStyle = '#8b918d';
        c.beginPath(); c.roundRect(-168, -128, 336, 22, 6); c.fill();
      } else {
        c.fillStyle = '#6f7570';
        c.fillRect(-152, -126, 80, 20);
        c.fillRect(-36, -126, 76, 20);
        // One fallen stone
        c.save(); c.translate(142, -10); c.rotate(0.2); c.fillRect(-34, -12, 68, 20); c.restore();
      }
      break;
    }
    case 'wall': {
      // Mountain ridge + snaking stone Great Wall & watchtowers
      c.fillStyle = '#4c7a48';
      c.beginPath(); c.moveTo(-320, 0); c.quadraticCurveTo(-80, -140, 120, -40); c.quadraticCurveTo(220, -110, 320, 0); c.closePath(); c.fill();
      c.strokeStyle = isNow ? '#a69e8e' : '#d9cfb8'; c.lineWidth = 28;
      c.beginPath(); c.moveTo(-260, -18); c.bezierCurveTo(-110, -128, 40, -30, 240, -96); c.stroke();
      // Watchtowers!
      for (const [wx, wy] of [[-120, -104], [44, -68], [186, -106]]) {
        c.fillStyle = isNow ? '#968e7e' : '#cfc4ab';
        c.fillRect(wx - 22, wy - 44, 44, 44);
        if (!isNow) {
          c.fillStyle = '#ff9c3b'; c.beginPath(); c.arc(wx, wy - 54, 9 + Math.sin(t * 6) * 2, 0, Math.PI * 2); c.fill();
        }
      }
      break;
    }
    case 'colosseum': {
      // Elliptical multi-tiered arched Roman stadium
      c.fillStyle = isNow ? '#ccb593' : '#f5ecda';
      c.beginPath(); c.roundRect(-190, -148, 380, 148, [18, 18, 0, 0]); c.fill();
      if (isNow) {
        // Famous broken right side revealing inner steps!
        c.fillStyle = skyBot;
        c.beginPath(); c.moveTo(40, -152); c.lineTo(196, -152); c.lineTo(196, -74); c.lineTo(90, -74); c.closePath(); c.fill();
      }
      // Three rows of dark Roman arches
      c.fillStyle = '#473626';
      for (let row = 0; row < 3; row++) {
        for (let i = 0; i < 9; i++) {
          const ax = -168 + i * 40;
          if (isNow && row === 2 && ax > 28) continue;
          const ay = -18 - row * 44;
          c.beginPath(); c.arc(ax + 11, ay - 14, 11, Math.PI, 0); c.lineTo(ax + 22, ay); c.lineTo(ax, ay); c.closePath(); c.fill();
        }
      }
      break;
    }
    case 'taj': {
      // Reflecting pool
      c.fillStyle = '#6ec2e6aa'; c.fillRect(-34, 4, 68, 60);
      // Four slender corner minarets
      c.fillStyle = isNow ? '#f2ece1' : '#ffffff';
      for (const mx of [-174, -124, 124, 174]) {
        c.fillRect(mx - 6, -128, 12, 128);
        c.beginPath(); c.arc(mx, -132, 8, Math.PI, 0); c.fill();
      }
      // Central marble mausoleum + onion dome!
      c.fillRect(-96, -96, 192, 96);
      c.beginPath(); c.arc(0, -118, 52, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.moveTo(-18, -162); c.lineTo(0, -196); c.lineTo(18, -162); c.closePath(); c.fill();
      // Pointed Mughal arches
      c.fillStyle = '#6e7b8c';
      c.beginPath(); c.arc(0, -48, 26, Math.PI, 0); c.lineTo(26, 0); c.lineTo(-26, 0); c.closePath(); c.fill();
      c.beginPath(); c.arc(-62, -46, 14, Math.PI, 0); c.lineTo(-48, 0); c.lineTo(-76, 0); c.closePath(); c.fill();
      c.beginPath(); c.arc(62, -46, 14, Math.PI, 0); c.lineTo(76, 0); c.lineTo(48, 0); c.closePath(); c.fill();
      break;
    }
    case 'zimbabwe': {
      // Sweeping curved granite Great Enclosure wall + Conical Tower!
      c.fillStyle = isNow ? '#8c8a82' : '#a8a498';
      c.beginPath(); c.roundRect(-186, -86, 372, 86, [12, 12, 0, 0]); c.fill();
      // Chevron stone pattern along top!
      c.strokeStyle = '#5c5a52'; c.lineWidth = 3;
      c.beginPath();
      for (let x = -170; x <= 170; x += 20) { c.lineTo(x, -72 + (x % 40 === 0 ? -8 : 0)); }
      c.stroke();
      // Tall Conical Tower rising inside
      c.fillStyle = isNow ? '#7a7870' : '#b8b3a6';
      c.beginPath(); c.moveTo(-24, -86); c.lineTo(-10, -172); c.lineTo(16, -172); c.lineTo(30, -86); c.closePath(); c.fill();
      // Rounded royal entrance
      c.fillStyle = '#3d3a33'; c.beginPath(); c.roundRect(-24, -44, 48, 44, [18, 18, 0, 0]); c.fill();
      break;
    }
    case 'moai': {
      // Ceremonial stone platform (Ahu) + 3 monumental Moai statues!
      c.fillStyle = '#8c887e'; c.fillRect(-195, -22, 390, 22);
      for (const [mx, scM] of [[-110, 0.85], [0, 1.05], [112, 0.9]]) {
        c.save(); c.translate(mx, -22); c.scale(scM, scM);
        c.fillStyle = isNow ? '#7d7a72' : '#969184';
        // Sculpted stone head & torso
        c.beginPath();
        c.moveTo(-32, 0); c.lineTo(-26, -128); c.lineTo(24, -128); c.lineTo(34, 0); c.closePath(); c.fill();
        // Prominent brow & nose ridge
        c.fillStyle = isNow ? '#636058' : '#7a756a';
        c.fillRect(-20, -108, 40, 12);
        c.fillRect(-7, -98, 14, 38);
        c.fillRect(-14, -46, 28, 6);
        if (!isNow) {
          // Red scoria topknot (Pukao) & shining white coral eyes!
          c.fillStyle = '#b54534';
          c.beginPath(); c.roundRect(-22, -156, 44, 28, 8); c.fill();
          c.fillStyle = '#fff'; c.beginPath(); c.arc(-11, -90, 5, 0, Math.PI * 2); c.arc(11, -90, 5, 0, Math.PI * 2); c.fill();
          c.fillStyle = '#111'; c.beginPath(); c.arc(-11, -90, 2.5, 0, Math.PI * 2); c.arc(11, -90, 2.5, 0, Math.PI * 2); c.fill();
        }
        c.restore();
      }
      break;
    }
  }
  c.restore();
}
