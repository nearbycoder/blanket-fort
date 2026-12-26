// Space Station Lab — Zero-G Props, Greenhouse Crops, EVA Missions & 24 Real ISS Space-Life Facts

export const CABIN_PROPS = [
  { id: 'water1', kind: 'water', label: 'Water Blob', r: 24, color: '#38bdf8' },
  { id: 'water2', kind: 'water', label: 'Juice Drop', r: 19, color: '#fb923c' },
  { id: 'bag', kind: 'bag', label: 'Sleeping Bag', r: 30, color: '#6366f1' },
  { id: 'snack', kind: 'snack', label: 'Space Tortilla', r: 24, color: '#fbbf24' },
  { id: 'bunny', kind: 'bunny', label: 'Astro Bunny', r: 25, color: '#f472b6' },
  { id: 'wrench', kind: 'wrench', label: 'Floating Wrench', r: 22, color: '#cbd5e1' },
  { id: 'camera', kind: 'camera', label: 'Cupola Camera', r: 23, color: '#334155' },
];

export const CROPS = [
  {
    id: 'lettuce',
    name: 'Red Romaine Lettuce',
    icon: '🥬',
    stages: ['Seed Pillow', 'Tiny Sprout', 'Rosette Leaves', 'Crisp Red Fronds', 'Space Harvest Ready!'],
    fact: 'In 2015, ISS astronauts ate the very first salad grown completely in space — Outredgeous Red Romaine lettuce!',
  },
  {
    id: 'zinnia',
    name: 'Orbit Zinnias',
    icon: '🌺',
    stages: ['Seed Pillow', 'Twin Cotyledons', 'Leafy Stem', 'Orange Flower Bud', 'Blooming Space Zinnia!'],
    fact: 'Zinnias bloomed aboard the space station in 2016! Bright orange flowers cheer up astronauts during 6-month missions.',
  },
];

export const EVA_MISSIONS = [
  {
    id: 'solar-wing',
    name: 'Solar Wing Alpha',
    desc: 'Drift out on your safety tether and tighten all 4 loose golden bolts on the giant solar array!',
    bolts: [
      { x: 0.72, y: 0.25 },
      { x: 0.84, y: 0.36 },
      { x: 0.76, y: 0.70 },
      { x: 0.88, y: 0.80 },
    ],
  },
  {
    id: 'radiator',
    name: 'Cooling Radiator',
    desc: 'Use tiny jetpack puffs to reach the 4 radiator clamps — remember, in space you keep gliding until you puff the opposite way!',
    bolts: [
      { x: 0.56, y: 0.22 },
      { x: 0.80, y: 0.24 },
      { x: 0.62, y: 0.78 },
      { x: 0.86, y: 0.72 },
    ],
  },
  {
    id: 'antenna',
    name: 'Earth Link Antenna',
    desc: 'Tighten the 5 bolts around the communications dish so Mission Control gets crystal-clear video from orbit!',
    bolts: [
      { x: 0.52, y: 0.30 },
      { x: 0.70, y: 0.20 },
      { x: 0.86, y: 0.42 },
      { x: 0.78, y: 0.74 },
      { x: 0.58, y: 0.80 },
    ],
  },
];

export const ISS_FACTS = [
  { id: 1, title: '16 Sunrises Every Day', text: 'The International Space Station zooms around Earth once every 90 minutes, so astronauts see 16 sunrises and 16 sunsets every 24 hours!' },
  { id: 2, title: 'Blazing Orbital Speed', text: 'The station flies at 28,000 kilometres per hour (7.66 km every second) — fast enough to cross an entire ocean in just minutes!' },
  { id: 3, title: '400 Kilometres Up', text: 'The ISS orbits about 400 km above Earth — closer than many weekend road trips, yet completely above our breathable atmosphere!' },
  { id: 4, title: 'Sleeping Strapped to Walls', text: 'There is no "up" or "down" in microgravity! Astronauts zip into sleeping bags Velcroed to cabin walls so they do not float into air vents!' },
  { id: 5, title: 'Growing 5 cm Taller', text: 'Without gravity squishing your spine, the soft discs between vertebrae expand — astronauts temporarily grow up to 5 centimetres taller in space!' },
  { id: 6, title: 'Tortillas Beat Bread', text: 'Bread makes floating crumbs that can drift into eyes or electronics! Astronauts love soft tortillas with peanut butter or veggies instead.' },
  { id: 7, title: 'Liquid Salt & Pepper', text: 'Sprinkled salt crystals would float away like snow! On the station, salt is dissolved in water and pepper is suspended in oil in squeezy bottles.' },
  { id: 8, title: 'Purple LED Gardens', text: 'Plants mainly absorb red and blue light to photosynthesise, so the ISS Veggie greenhouse glows vibrant magenta-purple to save power!' },
  { id: 9, title: '98% Recycled Water', text: 'The station’s water system filters moisture from astronauts’ breath, sweat, and wash water — turning it into cleaner drinking water than most tap water!' },
  { id: 10, title: '2 Hours of Daily Exercise', text: 'Because muscles and bones do not have to fight gravity, crew members strap onto a treadmill, spin bike, and vacuum-piston weights for 2 hours every day!' },
  { id: 11, title: 'Why Everything Floats', text: 'Gravity is still ~90% as strong up at the ISS! Everything floats because the station and astronauts are continuously falling AROUND Earth together!' },
  { id: 12, title: 'Giant Solar Wings', text: 'Eight huge golden solar-array wings span as wide as a football pitch, soaking up sunlight to power computers, lights, and science labs!' },
  { id: 13, title: 'The 7-Window Cupola', text: 'The Cupola is an observation dome with seven thick fused-silica windows — astronauts’ favourite spot to photograph Earth’s storms, reefs, and cities!' },
  { id: 14, title: 'Dancing Aurora Ribbons', text: 'From orbit, astronauts sometimes fly right through glowing green and violet curtains of Northern and Southern Lights (auroras)!' },
  { id: 15, title: 'Spherical Space Flames', text: 'On Earth, hot air rises and stretches candle flames upward. In zero gravity, flames burn as calm, tiny glowing blue spheres!' },
  { id: 16, title: 'No-Rinse Space Shampoo', text: 'Instead of a shower, astronauts squirt a floating blob of water onto their hair, rub in no-rinse shampoo, and dry off with a towel!' },
  { id: 17, title: 'Zero-G Circulation Fans', text: 'Because warm air does not rise in orbit, gentle fans run constantly so astronauts do not accidentally breathe a bubble of their own exhaled CO₂!' },
  { id: 18, title: 'Tethered Spacewalks', text: 'During a 6-hour spacewalk (EVA), astronauts clip stainless-steel safety tethers to handrails AND wear a backup mini-jetpack called SAFER!' },
  { id: 19, title: 'Gold-Plated Helmet Visors', text: 'Spacewalk helmets have a super-thin layer of real gold on the outer visor to reflect blinding unfiltered sunlight and protect astronauts’ eyes!' },
  { id: 20, title: 'Robot Arm Canadarm2', text: 'A 17-metre robotic arm called Canadarm2 inches along the outside of the station like a caterpillar, catching visiting cargo spaceships!' },
  { id: 21, title: 'Built Piece by Piece', text: 'Over 40 spaceflights carried modules from 15 partner countries to assemble the station in orbit like giant LEGO bricks!' },
  { id: 22, title: 'Floating Water Surface Tension', text: 'Without gravity pulling water flat, surface tension pulls floating water blobs into wobbly shimmering spheres!' },
  { id: 23, title: 'Spotting the ISS at Dusk', text: 'Just after sunset or before dawn, sunlight catches the ISS’s giant solar wings — making it look like a bright steady star gliding across your backyard sky!' },
  { id: 24, title: 'Over 3,000 Science Experiments', text: 'Scientists use microgravity on the station to grow super-pure protein crystals, study plant roots, and test new materials for Moon and Mars trips!' },
];
