// 6 Victorian Glass Domes × 6 real world plants = 36 botanical specimens with custom procedural art!

export const DOMES = [
  { id: 'jungle', name: 'Tropical Jungle', short: 'Jungle', temp: '29 °C · Humid', tint: ['#1f6e52', '#0d3629'], glass: '#8ff5cc22', bench: '#7c5534' },
  { id: 'desert', name: 'Desert Cacti', short: 'Desert', temp: '34 °C · Dry Sun', tint: ['#a8743c', '#573619'], glass: '#ffe29924', bench: '#a67b52' },
  { id: 'orchids', name: 'Cloud Orchids', short: 'Orchids', temp: '22 °C · Misty', tint: ['#2c5973', '#152d40'], glass: '#a8e6ff26', bench: '#6b5344' },
  { id: 'bog', name: 'Carnivorous Bog', short: 'Bog', temp: '24 °C · Wet Peat', tint: ['#3d5c33', '#1b2e19'], glass: '#c9f58f22', bench: '#594230' },
  { id: 'alpine', name: 'Alpine Moss', short: 'Alpine', temp: '9 °C · Cool Crisp', tint: ['#3e6c8a', '#1d374d'], glass: '#d9f2ff28', bench: '#6e757a' },
  { id: 'spice', name: 'Spice & Fruit', short: 'Spice & Fruit', temp: '27 °C · Warm', tint: ['#6e462c', '#331e12'], glass: '#ffd28a24', bench: '#7d4d2a' },
];

export const PLANTS = [
  // ---- 1. TROPICAL JUNGLE (6)
  { id: 'corpse-flower', name: 'Corpse Flower', latin: 'Amorphophallus titanum', dome: 'jungle', origin: 'Sumatra', need: 'mist', shape: 'corpse', c1: '#598c44', c2: '#7a1c36', c3: '#e8d478',
    fact: 'The tallest unbranched bloom on Earth! Once every few years it opens up to 3 metres tall and smells like stinky cheese to invite beetles.' },
  { id: 'waterlily', name: 'Giant Amazon Waterlily', latin: 'Victoria amazonica', dome: 'jungle', origin: 'Amazon River', need: 'water', shape: 'lily', c1: '#2f9654', c2: '#fff6fa', c3: '#ff96be',
    fact: 'Its floating saucer leaves grow up to 3 metres wide with sturdy underside ribs strong enough to hold up a small child!' },
  { id: 'monstera', name: 'Swiss Cheese Monstera', latin: 'Monstera deliciosa', dome: 'jungle', origin: 'Central America', need: 'mist', shape: 'monstera', c1: '#238248', c2: '#4cc472', c3: '#14542d',
    fact: 'Monstera leaves grow natural holes and splits so tropical rainstorms blow safely through without tearing the giant leaves!' },
  { id: 'bird-paradise', name: 'Bird of Paradise', latin: 'Strelitzia reginae', dome: 'jungle', origin: 'South Africa', need: 'pollinate', shape: 'paradise', c1: '#287a4a', c2: '#ff7d1c', c3: '#2666e0',
    fact: 'Its spiky orange-and-blue flower looks just like a bright tropical bird in mid-flight and invites sunbirds to perch on it!' },
  { id: 'strangler-fig', name: 'Strangler Fig', latin: 'Ficus aurea', dome: 'jungle', origin: 'Tropical Americas', need: 'water', shape: 'tree', c1: '#7d5b3b', c2: '#2d8242', c3: '#e8684a',
    fact: 'Starts life high on another tree’s branch from a seed dropped by a bird, sending dangling roots all the way down to the soil!' },
  { id: 'mimosa', name: 'Sensitive Mimosa', latin: 'Mimosa pudica', dome: 'jungle', origin: 'South America', need: 'mist', shape: 'mimosa', c1: '#3ba65c', c2: '#f598d4', c3: '#206b38',
    fact: 'Touch or mist its feathery leaves and they fold up shyly in seconds! A few minutes later, they slowly open right back up.' },

  // ---- 2. DESERT CACTI (6)
  { id: 'saguaro', name: 'Saguaro Cactus', latin: 'Carnegiea gigantea', dome: 'desert', origin: 'Sonoran Desert', need: 'pollinate', shape: 'saguaro', c1: '#3b8c52', c2: '#fff7d6', c3: '#245e35',
    fact: 'Pleated like an accordion, a giant saguaro swells up after rare desert rains to store thousands of litres of water inside!' },
  { id: 'baobab', name: 'Upside-Down Baobab', latin: 'Adansonia digitata', dome: 'desert', origin: 'Africa & Madagascar', need: 'water', shape: 'baobab', c1: '#8f694c', c2: '#569c48', c3: '#fff5c4',
    fact: 'Nicknamed the “Tree of Life”, a baobab’s huge bottle-shaped trunk stores water through dry seasons and can live over 1,500 years!' },
  { id: 'golden-barrel', name: 'Golden Barrel Cactus', latin: 'Echinocactus grusonii', dome: 'desert', origin: 'Mexico', need: 'pollinate', shape: 'barrel', c1: '#4a9650', c2: '#ffd942', c3: '#2d6332',
    fact: 'Covered in sunny golden spines that shade its round body like tiny umbrellas from scorching desert afternoons.' },
  { id: 'lithops', name: 'Living Stones', latin: 'Lithops optica', dome: 'desert', origin: 'Namibia', need: 'water', shape: 'lithops', c1: '#9c8f7d', c2: '#fff280', c3: '#6e6254',
    fact: 'Camouflaged to look exactly like smooth desert pebbles so thirsty animals walk right past — until a bright daisy pops out of the crack!' },
  { id: 'aloe', name: 'Aloe Vera', latin: 'Aloe barbadensis', dome: 'desert', origin: 'Arabian Peninsula', need: 'water', shape: 'aloe', c1: '#52a372', c2: '#ff9c38', c3: '#2e6b48',
    fact: 'Its plump sword-shaped leaves are filled with cool soothing gel that people have used on sunburns and scrapes for thousands of years.' },
  { id: 'welwitschia', name: 'Desert Welwitschia', latin: 'Welwitschia mirabilis', dome: 'desert', origin: 'Namib Desert', need: 'mist', shape: 'welwitschia', c1: '#6c8f46', c2: '#c98842', c3: '#455e2c',
    fact: 'Grows only TWO giant leaves in its whole life — yet it can live for over 1,000 years by drinking morning coastal fog!' },

  // ---- 3. CLOUD ORCHIDS (6)
  { id: 'vanilla', name: 'Vanilla Orchid', latin: 'Vanilla planifolia', dome: 'orchids', origin: 'Mexico', need: 'pollinate', shape: 'orchid', c1: '#358c52', c2: '#fff6c2', c3: '#d4a63b',
    fact: 'Every scoop of real vanilla ice cream comes from the long sweet seed pods of this climbing tropical orchid vine!' },
  { id: 'ghost-orchid', name: 'Ghost Orchid', latin: 'Dendrophylax lindenii', dome: 'orchids', origin: 'Florida & Cuba', need: 'mist', shape: 'orchid', c1: '#598c66', c2: '#ffffff', c3: '#d8f5e8',
    fact: 'Has no leaves at all! Its green roots soak up sunlight while its snow-white flower looks like a tiny frog leaping through misty air.' },
  { id: 'monkey-orchid', name: 'Monkey-Face Orchid', latin: 'Dracula simia', dome: 'orchids', origin: 'Ecuador & Peru', need: 'mist', shape: 'orchid', c1: '#2f7a48', c2: '#e8b588', c3: '#733824',
    fact: 'High in misty Andean cloud forests, this whimsical orchid grows petals that look uncannily like a smiling little monkey face — and smells like ripe oranges!' },
  { id: 'staghorn-fern', name: 'Staghorn Fern', latin: 'Platycerium bifurcatum', dome: 'orchids', origin: 'Australia', need: 'mist', shape: 'fern', c1: '#499e63', c2: '#8fd196', c3: '#2b633c',
    fact: 'Grows perched on rainforest tree trunks without soil, catching rainwater and fallen leaves in a cosy papery shield!' },
  { id: 'bromeliad', name: 'Scarlet Bromeliad', latin: 'Guzmania lingulata', dome: 'orchids', origin: 'South America', need: 'water', shape: 'bromeliad', c1: '#2e8a4a', c2: '#ff4242', c3: '#ffd238',
    fact: 'Its cupped leaves hold a tiny treetop rainwater swimming pool where colourful poison dart frogs raise their tadpoles!' },
  { id: 'spanish-moss', name: 'Silver Spanish Moss', latin: 'Tillandsia usneoides', dome: 'orchids', origin: 'Americas', need: 'mist', shape: 'moss-hang', c1: '#94b59c', c2: '#c5e0cc', c3: '#5a7862',
    fact: 'Not really moss at all — it is a curly air-plant cousin of the pineapple that drinks pure mist through microscopic silver scales!' },

  // ---- 4. CARNIVOROUS BOG (6)
  { id: 'flytrap', name: 'Venus Flytrap', latin: 'Dionaea muscipula', dome: 'bog', origin: 'North Carolina', need: 'mist', shape: 'flytrap', c1: '#54ab46', c2: '#e03e52', c3: '#2e6e24',
    fact: 'Inside each leafy jaw sit tiny trigger hairs — if a bug touches two hairs within 20 seconds, SNAP! It closes in a tenth of a second!' },
  { id: 'pitcher', name: 'Tropical Pitcher Plant', latin: 'Nepenthes rajah', dome: 'bog', origin: 'Borneo', need: 'water', shape: 'pitcher', c1: '#4b9c46', c2: '#c73a48', c3: '#f2c852',
    fact: 'Dangles hanging rain-lidded cups filled with sweet nectar along a slippery rim to catch extra nutrients missing from bog soil.' },
  { id: 'sundew', name: 'Sparkling Sundew', latin: 'Drosera capensis', dome: 'bog', origin: 'South Africa', need: 'mist', shape: 'sundew', c1: '#4f9c4a', c2: '#ff4d6d', c3: '#d8f7ff',
    fact: 'Its red tentacles glisten with sparkling sticky dew droplets in the sunlight, curling slowly around tiny gnats like gentle fingers.' },
  { id: 'cobra-lily', name: 'Cobra Lily', latin: 'Darlingtonia californica', dome: 'bog', origin: 'Oregon & California', need: 'water', shape: 'cobra', c1: '#65ad4b', c2: '#b83c32', c3: '#d9f285',
    fact: 'Shaped like a hooded green cobra with a forked tongue leaf and glowing translucent “windows” in its domed hood!' },
  { id: 'butterwort', name: 'Purple Butterwort', latin: 'Pinguicula moranensis', dome: 'bog', origin: 'Mexico', need: 'pollinate', shape: 'flower', c1: '#86c959', c2: '#b34be0', c3: '#ffe573',
    fact: 'Named because its pale green rosette leaves feel greasy like butter — catching tiny fruit flies while lifting pretty purple violets!' },
  { id: 'bladderwort', name: 'Golden Bladderwort', latin: 'Utricularia vulgaris', dome: 'bog', origin: 'Worldwide Wetlands', need: 'water', shape: 'flower', c1: '#3b8c59', c2: '#ffcf2e', c3: '#1f5936',
    fact: 'The fastest plant trap on Earth! Underwater vacuum bladders suck in microscopic water fleas in less than a millisecond.' },

  // ---- 5. ALPINE MOSS (6)
  { id: 'edelweiss', name: 'Alpine Edelweiss', latin: 'Leontopodium nivale', dome: 'alpine', origin: 'European Alps', need: 'pollinate', shape: 'edelweiss', c1: '#6d9c78', c2: '#ffffff', c3: '#ffd94a',
    fact: 'Wears a cosy white woolly coat of tiny microscopic hairs that acts like natural sunglasses and a winter scarf in high mountains!' },
  { id: 'arctic-poppy', name: 'Arctic Poppy', latin: 'Papaver radicatum', dome: 'alpine', origin: 'Arctic Tundra', need: 'pollinate', shape: 'flower', c1: '#5a8f63', c2: '#ffe142', c3: '#ff9c24',
    fact: 'Its cup-shaped sunny flower turns slowly all day to track the Arctic sun, creating a warm little solar dish for chilly bees!' },
  { id: 'cushion-moss', name: 'Velvet Cushion Moss', latin: 'Leucobryum glaucum', dome: 'alpine', origin: 'Cool Forests', need: 'mist', shape: 'cushion', c1: '#4aa368', c2: '#8ee09e', c3: '#2a6b40',
    fact: 'Forms bouncy emerald pillows that hold up to twenty times their own weight in cool rainwater like natural forest sponges.' },
  { id: 'reindeer-lichen', name: 'Reindeer Lichen', latin: 'Cladonia rangiferina', dome: 'alpine', origin: 'Subarctic North', need: 'mist', shape: 'lichen', c1: '#c8d9cc', c2: '#edf5ef', c3: '#8ba692',
    fact: 'Actually a best-friend partnership between a fungus and tiny green algae — and the favourite winter snack of caribou and reindeer!' },
  { id: 'gentian', name: 'Spring Alpine Gentian', latin: 'Gentiana verna', dome: 'alpine', origin: 'Alps & Himalayas', need: 'pollinate', shape: 'flower', c1: '#488754', c2: '#1f5ce6', c3: '#ffffff',
    fact: 'Blooms in the most dazzling electric sapphire-blue of any mountain flower, right beside melting spring snowdrifts!' },
  { id: 'bristlecone', name: 'Bristlecone Bonsai Pine', latin: 'Pinus longaeva', dome: 'alpine', origin: 'Great Basin Peaks', need: 'water', shape: 'tree', c1: '#8c694c', c2: '#2d6e4c', c3: '#c7a473',
    fact: 'The oldest living single trees on Earth! Some gnarled mountain bristlecone pines are nearly 5,000 years old.' },

  // ---- 6. SPICE & FRUIT (6)
  { id: 'cacao', name: 'Chocolate Cacao Tree', latin: 'Theobroma cacao', dome: 'spice', origin: 'Amazon Rainforest', need: 'pollinate', shape: 'cacao', c1: '#6e472b', c2: '#2e8746', c3: '#f2a638',
    fact: 'Cacao pods sprout straight out of the woody tree trunk! Inside each colourful pod sit sweet white-coated beans used to make chocolate.' },
  { id: 'cinnamon', name: 'Ceylon Cinnamon Laurel', latin: 'Cinnamomum verum', dome: 'spice', origin: 'Sri Lanka', need: 'water', shape: 'tree', c1: '#9c5c32', c2: '#328c4b', c3: '#d9884a',
    fact: 'Cinnamon sticks are actually the fragrant inner bark of this evergreen laurel tree, curled gently into cosy golden quills as it dries!' },
  { id: 'dragon-fruit', name: 'Dragon Fruit Cactus', latin: 'Selenicereus undatus', dome: 'spice', origin: 'Central America', need: 'pollinate', shape: 'dragon', c1: '#489c4c', c2: '#e83878', c3: '#fff7d4',
    fact: 'Its huge creamy flowers bloom for only ONE single night, pollinated by moths and bats before turning into bright pink dragon fruit!' },
  { id: 'star-anise', name: 'Star Anise Tree', latin: 'Illicium verum', dome: 'spice', origin: 'Southern China', need: 'pollinate', shape: 'star-anise', c1: '#35824a', c2: '#a85328', c3: '#ffd452',
    fact: 'Produces neat eight-pointed wooden star pods that smell warmly of sweet liquorice and spice up cosy winter cider and soups.' },
  { id: 'cardamom', name: 'Green Cardamom', latin: 'Elettaria cardamomum', dome: 'spice', origin: 'Southern India', need: 'mist', shape: 'fern', c1: '#3d9952', c2: '#c5eb73', c3: '#206332',
    fact: 'Called the “Queen of Spices”, its fragrant green seed pods grow close to the rainforest floor at the base of tall leafy shoots.' },
  { id: 'rainbow-gum', name: 'Rainbow Eucalyptus', latin: 'Eucalyptus deglupta', dome: 'spice', origin: 'Philippines & Papua', need: 'water', shape: 'rainbow', c1: '#2ea86f', c2: '#ff7d38', c3: '#7a52d4',
    fact: 'As strips of outer bark peel away naturally, the fresh trunk reveals stripes of neon green, orange, purple and turquoise like a painted pole!' },
];

export function drawPlant(c, p, t, { bloom = 0.5, react = 0 } = {}) {
  c.save();
  const sway = Math.sin(t * 1.9 + p.name.length) * 3.5;
  const open = 0.72 + bloom * 0.45;

  if (p.shape === 'corpse') {
    // Tall pleated maroon spathe + golden spadix tower!
    c.fillStyle = p.c1; c.fillRect(-10, -18, 20, 22);
    c.fillStyle = p.c2;
    c.beginPath(); c.moveTo(-26 * open, -38); c.quadraticCurveTo(0, -4, 26 * open, -38); c.quadraticCurveTo(18, -58, 0, -46); c.quadraticCurveTo(-18, -58, -26 * open, -38); c.fill();
    c.fillStyle = p.c3;
    c.beginPath(); c.roundRect(-8, -88 * open, 16, 56 * open, 8); c.fill();
  } else if (p.shape === 'lily') {
    // Huge floating Amazon waterlily pad + lotus flower!
    c.fillStyle = '#3896bd'; c.beginPath(); c.ellipse(0, -4, 46, 14, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = p.c1; c.beginPath(); c.ellipse(0, -7, 38, 13, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#6fe092'; c.lineWidth = 2.2; c.stroke();
    // Lotus bloom
    for (let i = -3; i <= 3; i++) {
      c.fillStyle = Math.abs(i) < 2 ? p.c3 : p.c2;
      c.save(); c.translate(0, -14); c.rotate(i * 0.25 * open);
      c.beginPath(); c.ellipse(0, -10, 5, 11, 0, 0, Math.PI * 2); c.fill(); c.restore();
    }
  } else if (p.shape === 'monstera' || p.shape === 'fern') {
    for (let i = -2; i <= 2; i++) {
      c.save(); c.rotate(i * 0.36 + sway * 0.015);
      c.strokeStyle = p.c3; c.lineWidth = 3;
      c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -46); c.stroke();
      c.fillStyle = i % 2 ? p.c2 : p.c1;
      c.beginPath(); c.ellipse(0, -48, p.shape === 'monstera' ? 15 : 10, 22, 0, 0, Math.PI * 2); c.fill();
      if (p.shape === 'monstera') {
        c.fillStyle = '#184735';
        c.beginPath(); c.ellipse(-6, -48, 3.5, 2, 0.3, 0, Math.PI * 2); c.ellipse(6, -42, 3.5, 2, -0.3, 0, Math.PI * 2); c.fill();
      }
      c.restore();
    }
  } else if (p.shape === 'mimosa') {
    // Folds its feather leaflets shyly when react > 0!
    const curl = Math.min(1, react);
    for (let s = -1; s <= 1; s += 2) {
      c.strokeStyle = p.c3; c.lineWidth = 3;
      c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(s * 16, -24, s * 28, -44 + curl * 18); c.stroke();
      for (let i = 1; i <= 5; i++) {
        const lx = s * i * 5.2, ly = -i * 8.2 + curl * i * 3;
        c.fillStyle = p.c1;
        c.beginPath(); c.ellipse(lx, ly, 8 * (1 - curl * 0.72), 3, s * 0.4, 0, Math.PI * 2); c.fill();
      }
    }
    // Fluffy pink pom-pom blooms!
    c.fillStyle = p.c2;
    c.beginPath(); c.arc(-10 + sway * 0.5, -52, 8 * open, 0, Math.PI * 2); c.arc(12 + sway * 0.5, -46, 7 * open, 0, Math.PI * 2); c.fill();
  } else if (p.shape === 'paradise') {
    for (let i = -2; i <= 2; i++) {
      c.fillStyle = p.c1;
      c.save(); c.rotate(i * 0.32); c.beginPath(); c.ellipse(0, -34, 8, 28, 0, 0, Math.PI * 2); c.fill(); c.restore();
    }
    // Bird-head flower beak + bright orange crest + blue tongue!
    c.fillStyle = '#24663c'; c.beginPath(); c.moveTo(-4, -56); c.lineTo(24, -64); c.lineTo(-4, -46); c.closePath(); c.fill();
    c.fillStyle = p.c2;
    for (let i = 0; i < 3; i++) {
      c.beginPath(); c.moveTo(0 + i * 5, -56); c.lineTo(6 + i * 6, -78 * open); c.lineTo(12 + i * 5, -58); c.closePath(); c.fill();
    }
    c.fillStyle = p.c3; c.beginPath(); c.moveTo(8, -58); c.lineTo(24, -72); c.lineTo(14, -54); c.closePath(); c.fill();
  } else if (p.shape === 'saguaro' || p.shape === 'barrel' || p.shape === 'aloe' || p.shape === 'dragon') {
    if (p.shape === 'barrel') {
      c.fillStyle = p.c1; c.beginPath(); c.arc(0, -24, 26, 0, Math.PI * 2); c.fill();
      c.strokeStyle = p.c2; c.lineWidth = 2.5;
      for (let i = -2; i <= 2; i++) { c.beginPath(); c.ellipse(0, -24, Math.abs(i) * 8 + 4, 25, 0, 0, Math.PI * 2); c.stroke(); }
      c.fillStyle = p.c2; c.beginPath(); c.arc(0, -49, 7 * open, 0, Math.PI * 2); c.fill();
    } else if (p.shape === 'aloe') {
      for (let i = -3; i <= 3; i++) {
        c.fillStyle = p.c1; c.save(); c.rotate(i * 0.25);
        c.beginPath(); c.moveTo(-7, 0); c.lineTo(0, -56); c.lineTo(7, 0); c.closePath(); c.fill(); c.restore();
      }
      c.strokeStyle = p.c3; c.lineWidth = 2.5; c.beginPath(); c.moveTo(0, -10); c.lineTo(0, -72); c.stroke();
      c.fillStyle = p.c2; c.beginPath(); c.ellipse(0, -72, 6, 12 * open, 0, 0, Math.PI * 2); c.fill();
    } else {
      // Classic tall Saguaro or Dragon Fruit cactus with arms!
      c.fillStyle = p.c1; c.beginPath(); c.roundRect(-11, -78, 22, 78, 11); c.fill();
      c.beginPath(); c.roundRect(-30, -56, 22, 12, 6); c.roundRect(-30, -72, 12, 24, 6); c.fill();
      c.beginPath(); c.roundRect(8, -46, 22, 12, 6); c.roundRect(18, -66, 12, 28, 6); c.fill();
      c.fillStyle = p.c2;
      c.beginPath(); c.arc(0, -80, 7 * open, 0, Math.PI * 2); c.arc(-24, -74, 5.5 * open, 0, Math.PI * 2); c.arc(24, -68, 5.5 * open, 0, Math.PI * 2); c.fill();
    }
  } else if (p.shape === 'baobab' || p.shape === 'tree' || p.shape === 'cacao' || p.shape === 'rainbow' || p.shape === 'star-anise') {
    const isBaobab = p.shape === 'baobab';
    // Trunk
    c.fillStyle = p.c1;
    c.beginPath();
    c.moveTo(isBaobab ? -20 : -11, 0);
    c.quadraticCurveTo(isBaobab ? -24 : -9, -30, isBaobab ? -14 : -7, -52);
    c.lineTo(isBaobab ? 14 : 7, -52);
    c.quadraticCurveTo(isBaobab ? 24 : 9, -30, isBaobab ? 20 : 11, 0);
    c.closePath(); c.fill();
    if (p.shape === 'rainbow') {
      // Painted rainbow eucalyptus bark stripes!
      for (const [ox, col] of [[-6, '#ff7d38'], [-1, '#7a52d4'], [4, '#32d9b8']]) {
        c.fillStyle = col; c.fillRect(ox, -48, 4, 46);
      }
    }
    // Canopy
    c.fillStyle = p.c2;
    for (const [cx, cy, r] of [[-18, -58, 18], [0, -68, 22], [18, -58, 18]]) {
      c.beginPath(); c.arc(cx + sway * 0.4, cy, r, 0, Math.PI * 2); c.fill();
    }
    // Cacao pods on trunk OR star-anise/blossoms!
    if (p.shape === 'cacao') {
      c.fillStyle = p.c3;
      c.beginPath(); c.ellipse(-9, -24, 6, 10, -0.3, 0, Math.PI * 2); c.ellipse(10, -34, 6, 10, 0.3, 0, Math.PI * 2); c.fill();
    } else if (p.shape === 'star-anise') {
      c.fillStyle = p.c3;
      for (const [sx, sy] of [[-14, -60], [12, -64], [0, -74]]) {
        c.beginPath(); c.arc(sx, sy, 5 * open, 0, Math.PI * 2); c.fill();
      }
    }
  } else if (p.shape === 'lithops' || p.shape === 'cushion' || p.shape === 'lichen') {
    for (const [lx, rx, ry] of [[-16, 13, 14], [0, 16, 18], [17, 13, 13]]) {
      c.fillStyle = p.c1; c.beginPath(); c.ellipse(lx, -ry * 0.65, rx, ry, 0, 0, Math.PI * 2); c.fill();
      if (p.shape === 'lithops') {
        c.strokeStyle = p.c3; c.lineWidth = 2; c.beginPath(); c.moveTo(lx - rx * 0.7, -ry * 0.8); c.lineTo(lx + rx * 0.7, -ry * 0.8); c.stroke();
      } else {
        c.fillStyle = p.c2; c.beginPath(); c.arc(lx - 2, -ry * 0.85, rx * 0.45, 0, Math.PI * 2); c.fill();
      }
    }
    if (p.shape === 'lithops') {
      c.fillStyle = p.c2; c.beginPath(); c.arc(0, -24, 9 * open, 0, Math.PI * 2); c.fill();
    }
  } else if (p.shape === 'welwitschia') {
    c.fillStyle = p.c2; c.beginPath(); c.ellipse(0, -8, 16, 10, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = p.c1; c.lineWidth = 9; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-6, -12); c.bezierCurveTo(-24, -26, -34, -2, -44, -8); c.stroke();
    c.beginPath(); c.moveTo(6, -12); c.bezierCurveTo(24, -26, 34, -2, 44, -8); c.stroke();
  } else if (p.shape === 'orchid') {
    c.strokeStyle = p.c1; c.lineWidth = 4;
    c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-8, -32, 6 + sway, -64); c.stroke();
    c.fillStyle = p.c1; c.beginPath(); c.ellipse(-14, -10, 14, 6, -0.3, 0, Math.PI * 2); c.ellipse(14, -10, 14, 6, 0.3, 0, Math.PI * 2); c.fill();
    for (const [fx, fy] of [[4 + sway, -64], [-6 + sway * 0.7, -44]]) {
      c.save(); c.translate(fx, fy);
      c.fillStyle = p.c2;
      for (let i = 0; i < 5; i++) {
        const a = i * (Math.PI * 2 / 5);
        c.beginPath(); c.ellipse(Math.cos(a) * 9 * open, Math.sin(a) * 9 * open, 7 * open, 4.5 * open, a, 0, Math.PI * 2); c.fill();
      }
      c.fillStyle = p.c3; c.beginPath(); c.arc(0, 2, 5, 0, Math.PI * 2); c.fill();
      c.restore();
    }
  } else if (p.shape === 'bromeliad') {
    for (let i = -3; i <= 3; i++) {
      c.fillStyle = p.c1; c.save(); c.rotate(i * 0.34);
      c.beginPath(); c.ellipse(0, -24, 7, 24, 0, 0, Math.PI * 2); c.fill(); c.restore();
    }
    for (let i = -2; i <= 2; i++) {
      c.fillStyle = i === 0 ? p.c3 : p.c2; c.save(); c.rotate(i * 0.25);
      c.beginPath(); c.ellipse(0, -42, 6, 18 * open, 0, 0, Math.PI * 2); c.fill(); c.restore();
    }
  } else if (p.shape === 'moss-hang') {
    c.strokeStyle = '#6b482c'; c.lineWidth = 6; c.beginPath(); c.moveTo(-26, -64); c.lineTo(26, -64); c.stroke();
    for (let i = -2; i <= 2; i++) {
      c.strokeStyle = i % 2 ? p.c2 : p.c1; c.lineWidth = 4.5; c.lineCap = 'round';
      c.beginPath(); c.moveTo(i * 10, -62); c.bezierCurveTo(i * 10 - 6 + sway, -42, i * 10 + 6 - sway, -24, i * 10 + sway, -6); c.stroke();
    }
  } else if (p.shape === 'flytrap') {
    // Venus flytrap jaws — snap shut playfully when react > 0!
    const snap = Math.min(1, react);
    for (const [ax, ang] of [[-16, -0.45], [0, 0], [16, 0.45]]) {
      c.save(); c.translate(ax, 0); c.rotate(ang);
      c.strokeStyle = p.c1; c.lineWidth = 5; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -34); c.stroke();
      const jaw = 0.55 * (1 - snap * 0.85);
      for (const s of [-1, 1]) {
        c.save(); c.translate(0, -38); c.rotate(s * jaw);
        c.fillStyle = p.c1; c.beginPath(); c.ellipse(s * 5, -6, 7, 13, 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = p.c2; c.beginPath(); c.ellipse(s * 3, -6, 4, 9, 0, 0, Math.PI * 2); c.fill();
        c.restore();
      }
      c.restore();
    }
  } else if (p.shape === 'pitcher' || p.shape === 'cobra') {
    c.strokeStyle = p.c1; c.lineWidth = 4;
    c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-18, -32, -8, -62); c.quadraticCurveTo(10, -70, 14, -46); c.stroke();
    // Hanging pitcher cup!
    c.fillStyle = p.c2; c.beginPath(); c.ellipse(14, -26, 12, 19, 0.1, 0, Math.PI * 2); c.fill();
    c.fillStyle = p.c3; c.beginPath(); c.ellipse(14, -44, 12, 4.5, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = p.c1; c.beginPath(); c.ellipse(16, -54, 10, 5, -0.3, 0, Math.PI * 2); c.fill();
  } else if (p.shape === 'sundew') {
    for (let i = -3; i <= 3; i++) {
      c.save(); c.rotate(i * 0.34);
      c.strokeStyle = p.c1; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -44); c.stroke();
      for (let d = 14; d <= 44; d += 8) {
        c.fillStyle = p.c2; c.beginPath(); c.arc(-5, -d, 2.2, 0, Math.PI * 2); c.arc(5, -d, 2.2, 0, Math.PI * 2); c.fill();
        c.fillStyle = p.c3; c.beginPath(); c.arc(-5, -d, 1.2, 0, Math.PI * 2); c.arc(5, -d, 1.2, 0, Math.PI * 2); c.fill();
      }
      c.restore();
    }
  } else {
    // Edelweiss / Arctic Poppy / Gentian / Butterwort / Bladderwort flowering specimen!
    c.fillStyle = p.c1;
    c.beginPath(); c.ellipse(-14, -8, 14, 6, -0.3, 0, Math.PI * 2); c.ellipse(14, -8, 14, 6, 0.3, 0, Math.PI * 2); c.fill();
    c.strokeStyle = p.c1; c.lineWidth = 4;
    c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(sway * 0.5, -28, sway, -54); c.stroke();
    c.save(); c.translate(sway, -56);
    const petals = p.shape === 'edelweiss' ? 8 : 5;
    c.fillStyle = p.c2;
    for (let i = 0; i < petals; i++) {
      const a = i * (Math.PI * 2 / petals);
      c.beginPath(); c.ellipse(Math.cos(a) * 11 * open, Math.sin(a) * 11 * open, p.shape === 'edelweiss' ? 9 : 8, 5, a, 0, Math.PI * 2); c.fill();
    }
    c.fillStyle = p.c3; c.beginPath(); c.arc(0, 0, 6.5, 0, Math.PI * 2); c.fill();
    c.restore();
  }

  c.restore();
}
