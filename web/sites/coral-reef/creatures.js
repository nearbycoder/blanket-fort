// 36 real coral reef creatures across 3 distinct dive zones, with procedural canvas art.

export const ZONES = [
  {
    id: 'garden',
    name: 'Sunlit Coral Garden',
    short: 'Coral Garden',
    depth: '3 m – 10 m',
    top: '#24c4dc',
    mid: '#1089ab',
    bot: '#0b4e70',
    sand: '#e8d49c',
    dark: 0,
    blurb: 'Warm turquoise shallows filled with sunbeams, brain corals and brightly painted reef fish.',
  },
  {
    id: 'kelp',
    name: 'Kelp Wall & Drop-off',
    short: 'Kelp Wall',
    depth: '12 m – 24 m',
    top: '#117fa0',
    mid: '#0b5177',
    bot: '#062742',
    sand: '#627a82',
    dark: 0.18,
    blurb: 'Towering swaying kelp ribbons and a steep blue wall where manta rays and turtles glide.',
  },
  {
    id: 'cave',
    name: 'Twilight Reef Cave',
    short: 'Twilight Cave',
    depth: '22 m – 35 m',
    top: '#0c2344',
    mid: '#07142b',
    bot: '#040917',
    sand: '#2b3248',
    dark: 0.72,
    blurb: 'A quiet shadowed cavern where shy morays, nudibranchs and glowing jellies hide — switch on your torch!',
  },
];

export const CREATURES = [
  // ---- SUNLIT CORAL GARDEN (12)
  { id: 'clownfish', name: 'Clownfish', zone: 'garden', shape: 'fish', c1: '#ff6e24', c2: '#ffffff', c3: '#1e1b18', stripe: 'bands', size: 0.9, speed: 34, yRange: [0.35, 0.78], call: 'bubbles',
    fact: 'Clownfish coat themselves in special mucus so the stinging tentacles of sea anemones never hurt them.',
    care: 'Keep sunscreen reef-safe! Certain chemicals in regular sunscreens can harm delicate baby corals.' },
  { id: 'blue-tang', name: 'Regal Blue Tang', zone: 'garden', shape: 'fish', c1: '#1d6ce0', c2: '#ffd426', c3: '#131d36', stripe: 'palette', size: 0.95, speed: 48, yRange: [0.22, 0.68], call: 'bubble',
    fact: 'Blue tangs graze on fuzzy algae all day long, keeping coral reefs clean so coral polyps can breathe.',
    care: 'Algae-eating fish are the reef’s gardeners — healthy fish populations help corals recover faster.' },
  { id: 'parrotfish', name: 'Rainbow Parrotfish', zone: 'garden', shape: 'fish', c1: '#28c7a4', c2: '#ff7db4', c3: '#ffe14d', stripe: 'beak', size: 1.15, speed: 42, yRange: [0.3, 0.75], call: 'eat',
    fact: 'Parrotfish nibble hard algae off coral rock with fused beak-like teeth and poop out fine white beach sand!',
    care: 'A single big parrotfish can make hundreds of kilograms of sparkling tropical sand every year.' },
  { id: 'green-turtle', name: 'Green Sea Turtle', zone: 'garden', shape: 'turtle', c1: '#4c8e58', c2: '#c9b372', c3: '#2a5634', size: 1.45, speed: 36, yRange: [0.2, 0.56], call: 'splash',
    fact: 'Green sea turtles can hold their breath for hours while napping tucked safely under a coral ledge.',
    care: 'Plastic bags floating in the sea look just like jellyfish to hungry turtles — reusable bags help save them!' },
  { id: 'brain-coral', name: 'Grooved Brain Coral', zone: 'garden', shape: 'coral-brain', c1: '#d9b54a', c2: '#8f6b24', c3: '#f7e594', size: 1.25, speed: 0, yRange: [0.78, 0.86], call: 'chime',
    fact: 'Brain coral is actually a colony of thousands of tiny living animals called polyps sharing a limestone dome.',
    care: 'Divers never touch coral — even a gentle brush can wipe away the thin living skin protecting the reef.' },
  { id: 'giant-clam', name: 'Giant Clam', zone: 'garden', shape: 'clam', c1: '#3566d6', c2: '#3bf0d8', c3: '#d9cbb2', size: 1.25, speed: 0, yRange: [0.8, 0.88], call: 'pop',
    fact: 'Giant clams host tiny sunlit algae inside their velvet-blue lips, which make food from sunlight!',
    care: 'Clams act like living water filters, keeping shallow reef water crystal clear for everyone else.' },
  { id: 'sea-anemone', name: 'Bubble-Tip Anemone', zone: 'garden', shape: 'anemone', c1: '#ff6ba6', c2: '#ffbe6b', c3: '#a6386c', size: 1.1, speed: 0, yRange: [0.76, 0.85], call: 'squish',
    fact: 'Though it looks like an underwater flower, a sea anemone is an animal related to jellyfish and corals.',
    care: 'Warming oceans can bleach anemones just like corals — saving energy at home helps cool the planet.' },
  { id: 'butterflyfish', name: 'Longnose Butterflyfish', zone: 'garden', shape: 'fish', c1: '#ffdc32', c2: '#1d1d26', c3: '#ffffff', stripe: 'eye', size: 0.9, speed: 40, yRange: [0.28, 0.7], call: 'bubble',
    fact: 'Its dark tail spot looks like an eye to confuse predators, while its long snout pokes into tiny coral cracks.',
    care: 'Many butterflyfish pair up for life and patrol the very same patch of coral garden together.' },
  { id: 'seahorse', name: 'Lined Seahorse', zone: 'garden', shape: 'seahorse', c1: '#f5b83d', c2: '#ffe794', c3: '#b56e1a', size: 0.9, speed: 16, yRange: [0.42, 0.78], call: 'twinkle',
    fact: 'Seahorse dads carry the babies in a cosy belly pouch, and their curly tails grip seagrass in strong currents.',
    care: 'Seagrass meadows beside reefs are baby seahorse nurseries and also lock away carbon from the air.' },
  { id: 'moorish-idol', name: 'Moorish Idol', zone: 'garden', shape: 'idol', c1: '#fffdf2', c2: '#1b1d28', c3: '#ffcf2e', size: 1.0, speed: 44, yRange: [0.24, 0.64], call: 'bubble',
    fact: 'With its tall ribbon-like dorsal fin streaming behind it, the Moorish idol glides gracefully around coral pillars.',
    care: 'Reef fish belong in the wild ocean — photographing them keeps their home vibrant and full.' },
  { id: 'staghorn-coral', name: 'Staghorn Coral', zone: 'garden', shape: 'coral-stag', c1: '#ff7d6b', c2: '#ffc9a8', c3: '#c4463d', size: 1.3, speed: 0, yRange: [0.75, 0.85], call: 'chime',
    fact: 'Staghorn coral grows antlers up to 15 centimetres a year, creating cosy branch-filled hideouts for baby fish.',
    care: 'Marine scientists grow staghorn fragments in underwater coral nurseries and replant them on damaged reefs!' },
  { id: 'blue-stingray', name: 'Blue-Spotted Ribbontail Ray', zone: 'garden', shape: 'ray', c1: '#bfa85c', c2: '#2bc4ff', c3: '#7d6b34', size: 1.35, speed: 34, yRange: [0.66, 0.84], call: 'whoosh',
    fact: 'Its glowing electric-blue spots warn predators to stay back while it sifts sandy floors for tiny clams.',
    care: 'Boats anchoring in sand patches instead of on coral heads protect both rays and fragile reefs.' },

  // ---- KELP WALL & DROP-OFF (12)
  { id: 'manta-ray', name: 'Giant Manta Ray', zone: 'kelp', shape: 'manta', c1: '#1d2d44', c2: '#dcecf7', c3: '#4a7099', size: 1.75, speed: 44, yRange: [0.18, 0.48], call: 'whale',
    fact: 'Manta rays flap wings up to 7 metres wide like underwater birds and scoop tiny plankton into wide mouths.',
    care: 'Manta rays visit “cleaning stations” on reefs where tiny wrasse fish gently nibble parasites off their wings.' },
  { id: 'hammerhead', name: 'Scalloped Hammerhead', zone: 'kelp', shape: 'shark', c1: '#6c8599', c2: '#d5e4ee', c3: '#3e5263', stripe: 'hammer', size: 1.6, speed: 56, yRange: [0.18, 0.45], call: 'sonar',
    fact: 'Eyes on the wide tips of its T-shaped head give the hammerhead almost full 360-degree vision!',
    care: 'Sharks keep ocean ecosystems balanced — marine parks give hammerheads safe highways to migrate.' },
  { id: 'lionfish', name: 'Red Lionfish', zone: 'kelp', shape: 'lionfish', c1: '#c73a2c', c2: '#fff1e6', c3: '#591a16', size: 1.15, speed: 24, yRange: [0.36, 0.72], call: 'bubbles',
    fact: 'Lionfish spread fan-like striped fins like feathery capes to corner tiny shrimp before gulping them whole.',
    care: 'Look with your eyes and camera — lionfish spines carry venom, so divers always give them polite space.' },
  { id: 'seadragon', name: 'Leafy Seadragon', zone: 'kelp', shape: 'seadragon', c1: '#d99a32', c2: '#7dc760', c3: '#945b18', size: 1.1, speed: 18, yRange: [0.34, 0.74], call: 'twinkle',
    fact: 'Its drifting leaf-shaped flaps look just like floating kelp fronds — even predators swim right past it!',
    care: 'Leafy seadragons live only along Australia’s cool southern coasts and depend on clean kelp forests.' },
  { id: 'garden-eel', name: 'Spotted Garden Eels', zone: 'kelp', shape: 'garden-eel', c1: '#e6dec8', c2: '#463f38', c3: '#b5ab92', size: 1.15, speed: 0, yRange: [0.76, 0.88], call: 'pop',
    fact: 'Garden eels live in sandy burrows in big groups, swaying like grass as they pluck passing plankton.',
    care: 'If a diver swims too close, a whole meadow of garden eels vanishes smoothly down into the sand!' },
  { id: 'barracuda', name: 'Great Barracuda', zone: 'kelp', shape: 'fish', c1: '#8fb4c9', c2: '#e8f5fa', c3: '#3f5d70', stripe: 'long', size: 1.45, speed: 62, yRange: [0.22, 0.52], call: 'whoosh',
    fact: 'Shaped like a silver torpedo, a barracuda can burst forward at over 50 kilometres per hour in a blink.',
    care: 'Barracudas are curious about shiny reflections, so divers keep bright metal tucked safely away.' },
  { id: 'sea-fan', name: 'Gorgonian Sea Fan', zone: 'kelp', shape: 'seafan', c1: '#e04f7a', c2: '#ff9ebb', c3: '#872245', size: 1.3, speed: 0, yRange: [0.64, 0.82], call: 'chime',
    fact: 'Sea fans grow flat across the ocean current like giant lacy nets to catch microscopic plankton snacks.',
    care: 'Some deep sea fans grow only a centimetre a year and can live for more than a hundred years.' },
  { id: 'eagle-ray', name: 'Spotted Eagle Ray', zone: 'kelp', shape: 'manta', c1: '#233b5d', c2: '#f2f9ff', c3: '#74a3cf', stripe: 'spots', size: 1.5, speed: 46, yRange: [0.24, 0.58], call: 'whoosh',
    fact: 'Covered in white rings and polka dots, eagle rays sometimes leap right out of the waves like flying kites.',
    care: 'Eagle rays crush hard shells with flat tooth plates, keeping shellfish populations healthy on reefs.' },
  { id: 'reef-squid', name: 'Caribbean Reef Squid', zone: 'kelp', shape: 'squid', c1: '#53b8d9', c2: '#f7a6d8', c3: '#1e506e', size: 1.0, speed: 40, yRange: [0.3, 0.65], call: 'bubbles',
    fact: 'Reef squid flash rippling rainbows and stripes across their skin to chat with other squid in their school!',
    care: 'Squid can even show one colour pattern to a friend on their left and a different warning on their right.' },
  { id: 'hawksbill', name: 'Hawksbill Sea Turtle', zone: 'kelp', shape: 'turtle', c1: '#9c5a2c', c2: '#f2c86b', c3: '#4f2912', size: 1.35, speed: 34, yRange: [0.26, 0.64], call: 'splash',
    fact: 'Its narrow hawk-like beak reaches deep into reef crevices to munch sponges that would otherwise smother coral.',
    care: 'Dimming beachfront lights during nesting season helps newly hatched baby turtles find the moonlit sea.' },
  { id: 'blue-octopus', name: 'Blue-Ringed Octopus', zone: 'kelp', shape: 'octopus', c1: '#d9b452', c2: '#1cd4ff', c3: '#634d1d', size: 0.95, speed: 26, yRange: [0.62, 0.84], call: 'squish',
    fact: 'Only as big as a golf ball, it flashes glowing neon-blue rings whenever startled to say “please keep back!”',
    care: 'Octopuses have three hearts, blue blood and extraordinary brains — true masters of reef camouflage.' },
  { id: 'spinner-dolphin', name: 'Spinner Dolphin', zone: 'kelp', shape: 'dolphin', c1: '#547a9c', c2: '#d9ebf7', c3: '#2c465e', size: 1.6, speed: 60, yRange: [0.16, 0.4], call: 'dolphin',
    fact: 'Spinner dolphins love resting in calm reef lagoons by day and spinning up to seven times in a single leap!',
    care: 'Quiet boats and gentle snorkeling let resting dolphin pods stay relaxed and safe.' },

  // ---- TWILIGHT REEF CAVE (12)
  { id: 'nudibranch', name: 'Spanish Dancer Nudibranch', zone: 'cave', shape: 'nudi', c1: '#ff385c', c2: '#ffe8f0', c3: '#ff8a47', size: 1.0, speed: 20, yRange: [0.46, 0.82], call: 'magic',
    fact: 'This bright sea slug ripples its frilly red cloak through dark water like a dancer twirling a ruffled skirt.',
    care: 'Scientists have discovered over 3,000 species of colourful nudibranchs — and keep finding new ones!' },
  { id: 'moray-eel', name: 'Green Moray Eel', zone: 'cave', shape: 'moray', c1: '#6ab84d', c2: '#c5eb73', c3: '#2e5c24', size: 1.3, speed: 12, yRange: [0.58, 0.84], call: 'bubble',
    fact: 'Morays open and close their mouths rhythmically just to pump fresh oxygen-rich water across their gills.',
    care: 'Moray eels sometimes team up with grouper fish to hunt together across coral caves — real teamwork!' },
  { id: 'mandarinfish', name: 'Mandarinfish', zone: 'cave', shape: 'fish', c1: '#26a0ff', c2: '#ff7b24', c3: '#34e89e', stripe: 'psyche', size: 0.88, speed: 24, yRange: [0.44, 0.78], call: 'twinkle',
    fact: 'One of the only animals on Earth that makes true blue skin pigment instead of tricking light with scales!',
    care: 'Mandarinfish come out at twilight to dance together above sheltered coral rubble.' },
  { id: 'nautilus', name: 'Chambered Nautilus', zone: 'cave', shape: 'nautilus', c1: '#f5e6cc', c2: '#b35732', c3: '#612a18', size: 1.15, speed: 22, yRange: [0.26, 0.62], call: 'sonar',
    fact: 'Inside its spiral shell are gas-filled rooms like a natural submarine, unchanged for 500 million years.',
    care: 'Leave sea shells on the shore and in the reef — living creatures depend on them for homes and minerals.' },
  { id: 'cleaner-shrimp', name: 'Scarlet Cleaner Shrimp', zone: 'cave', shape: 'shrimp', c1: '#ff4238', c2: '#ffffff', c3: '#ff966b', size: 0.9, speed: 16, yRange: [0.64, 0.85], call: 'tick',
    fact: 'It waves long white whiskers to invite big fish into its cave spa for a gentle tooth-and-scale cleaning!',
    care: 'Even hungry moray eels open wide and stay completely still while cleaner shrimp tidy their mouths.' },
  { id: 'flashlight-fish', name: 'Flashlight Fish', zone: 'cave', shape: 'fish', c1: '#2a3654', c2: '#73ffdf', c3: '#141c30', stripe: 'glow', size: 0.85, speed: 36, yRange: [0.24, 0.56], call: 'sparkle',
    fact: 'Pocket-sized glowing bacteria live under each eye, and the fish blinks a tiny lid to flash Morse-like signals!',
    care: 'Dark reef caves stay healthy when divers use soft torches and never disturb resting nocturnal fish.' },
  { id: 'basket-star', name: 'Giant Basket Star', zone: 'cave', shape: 'seafan', c1: '#f0b865', c2: '#ffe6b0', c3: '#9c6827', size: 1.25, speed: 0, yRange: [0.62, 0.84], call: 'chime',
    fact: 'Related to starfish, it curls into a tight ball by day and unrolls hundreds of lacy arms at night to catch plankton.',
    care: 'Basket stars can regrow an arm if a nibble happens — one of the ocean’s quiet superpowers.' },
  { id: 'ribbon-eel', name: 'Blue Ribbon Eel', zone: 'cave', shape: 'ribbon', c1: '#2b7cff', c2: '#ffe13b', c3: '#123e94', size: 1.25, speed: 28, yRange: [0.38, 0.76], call: 'whoosh',
    fact: 'With a bright yellow crest and leafy nostrils, this slender eel ripples like a silk streamer in the dark.',
    care: 'Ribbon eels change colour as they grow up — starting jet-black, turning electric blue, and finally sunshine yellow!' },
  { id: 'wobbegong', name: 'Tasselled Wobbegong', zone: 'cave', shape: 'wobbegong', c1: '#8f724d', c2: '#d9c496', c3: '#4a3822', size: 1.4, speed: 14, yRange: [0.74, 0.86], call: 'bump',
    fact: 'This gentle carpet shark wears a lacy beard of skin tassels so it blends right into mossy cave rocks.',
    care: 'Wobbegong comes from an Aboriginal Australian word meaning “shaggy beard”.' },
  { id: 'mantis-shrimp', name: 'Peacock Mantis Shrimp', zone: 'cave', shape: 'shrimp', c1: '#18b589', c2: '#ff526c', c3: '#3e6bff', size: 1.0, speed: 22, yRange: [0.68, 0.86], call: 'pop',
    fact: 'Its eyes have 12 colour receptors (humans have 3!) and it can see swirling polarised light.',
    care: 'Mantis shrimp dig neat burrows in coral rubble, aerating the sand like underwater earthworms.' },
  { id: 'comb-jelly', name: 'Rainbow Comb Jelly', zone: 'cave', shape: 'jelly', c1: '#82f5ff', c2: '#ff82e8', c3: '#a8ff82', size: 1.05, speed: 18, yRange: [0.22, 0.6], call: 'sparkle',
    fact: 'Eight rows of microscopic hair-like paddles beat in waves, scattering cave light into shimmering rainbows!',
    care: 'Unlike true jellyfish, comb jellies have no stingers at all — just twinkling light and delicate ribbons.' },
  { id: 'sea-apple', name: 'Sea Apple Cucumber', zone: 'cave', shape: 'anemone', c1: '#9c32a8', c2: '#ffcf33', c3: '#e84359', size: 1.05, speed: 0, yRange: [0.74, 0.86], call: 'squish',
    fact: 'This colourful sea cucumber unfolds feathery arms to catch floating food, then licks each arm clean one by one!',
    care: 'Sea cucumbers recycle reef sand and keep ocean floors rich and balanced.' },
];

export function drawCreature(c, cr, t, { dir = 1, glow = 0 } = {}) {
  c.save();
  c.scale(dir * cr.size, cr.size);
  const w = Math.sin(t * 5.2) * 4;
  const flap = Math.sin(t * 3.8);

  if (cr.shape === 'fish') {
    const long = cr.stripe === 'long';
    const rx = long ? 36 : 22;
    const ry = long ? 9 : 14;
    // Tail
    c.fillStyle = cr.stripe === 'palette' ? cr.c2 : cr.c1;
    c.beginPath();
    c.moveTo(-rx + 4, 0);
    c.lineTo(-rx - 12, -ry * 0.85 + w * 0.5);
    c.lineTo(-rx - 8, w * 0.2);
    c.lineTo(-rx - 12, ry * 0.85 + w * 0.5);
    c.closePath();
    c.fill();
    // Dorsal & pectoral fins
    c.fillStyle = cr.c2;
    c.beginPath();
    c.moveTo(-8, -ry + 2);
    c.quadraticCurveTo(4, -ry - 9, 12, -ry + 4);
    c.closePath();
    c.fill();
    // Body
    c.fillStyle = cr.c1;
    c.beginPath();
    c.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    c.fill();
    // Markings
    if (cr.stripe === 'bands') {
      c.fillStyle = cr.c2;
      for (const sx of [-9, 4]) {
        c.beginPath(); c.roundRect(sx - 3, -ry + 1, 6, ry * 2 - 2, 3); c.fill();
        c.strokeStyle = cr.c3; c.lineWidth = 1.6; c.stroke();
      }
    } else if (cr.stripe === 'palette') {
      c.fillStyle = cr.c3;
      c.beginPath(); c.ellipse(-2, -3, 12, 6, -0.2, 0, Math.PI * 2); c.fill();
    } else if (cr.stripe === 'beak') {
      c.fillStyle = cr.c2;
      c.beginPath(); c.ellipse(-2, -2, 13, 7, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = cr.c3;
      c.beginPath(); c.moveTo(rx - 4, -4); c.lineTo(rx + 6, 0); c.lineTo(rx - 4, 5); c.closePath(); c.fill();
    } else if (cr.stripe === 'eye') {
      // Long snout + black eye band + false tail eye
      c.fillStyle = cr.c1;
      c.beginPath(); c.moveTo(rx - 3, -3); c.lineTo(rx + 12, 0); c.lineTo(rx - 3, 3); c.closePath(); c.fill();
      c.fillStyle = cr.c2;
      c.fillRect(6, -ry + 2, 5, ry * 2 - 4);
      c.beginPath(); c.arc(-11, -3, 4.5, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#fff'; c.lineWidth = 1.5; c.stroke();
    } else if (cr.stripe === 'psyche') {
      c.strokeStyle = cr.c2; c.lineWidth = 3;
      c.beginPath(); c.moveTo(-12, -5); c.bezierCurveTo(-4, 8, 4, -8, 12, 4); c.stroke();
      c.strokeStyle = cr.c3; c.lineWidth = 2;
      c.beginPath(); c.moveTo(-10, 5); c.quadraticCurveTo(0, -6, 10, -2); c.stroke();
    } else if (cr.stripe === 'glow') {
      c.save();
      c.fillStyle = cr.c2;
      c.shadowColor = cr.c2;
      c.shadowBlur = 12 + glow * 8;
      c.beginPath(); c.ellipse(10, 3, 5, 2.5, 0, 0, Math.PI * 2); c.fill();
      c.restore();
    } else if (long) {
      c.fillStyle = cr.c2;
      c.beginPath(); c.ellipse(0, 3, rx - 4, 3.5, 0, 0, Math.PI * 2); c.fill();
      c.strokeStyle = cr.c3; c.lineWidth = 1.5;
      for (let x = -22; x <= 14; x += 7) { c.beginPath(); c.moveTo(x, -7); c.lineTo(x - 2, 0); c.stroke(); }
    }
    // Eye
    c.fillStyle = '#fff';
    c.beginPath(); c.arc(rx * 0.55, -3, 3.4, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#111';
    c.beginPath(); c.arc(rx * 0.55 + 1, -3, 1.8, 0, Math.PI * 2); c.fill();
  } else if (cr.shape === 'idol') {
    c.fillStyle = cr.c1;
    c.beginPath(); c.ellipse(0, 0, 18, 17, 0, 0, Math.PI * 2); c.fill();
    // Long streaming pennant fin
    c.strokeStyle = cr.c1; c.lineWidth = 3.5; c.lineCap = 'round';
    c.beginPath(); c.moveTo(2, -16); c.bezierCurveTo(-6, -34, -22, -26 + w, -34, -18 + w); c.stroke();
    // Black bands + yellow saddle
    c.fillStyle = cr.c2;
    c.fillRect(-13, -15, 7, 30);
    c.fillRect(3, -16, 7, 32);
    c.fillStyle = cr.c3;
    c.beginPath(); c.arc(-4, 0, 5, 0, Math.PI * 2); c.fill();
    // Pointy nose
    c.fillStyle = cr.c1;
    c.beginPath(); c.moveTo(15, -4); c.lineTo(25, 1); c.lineTo(15, 5); c.closePath(); c.fill();
    c.fillStyle = cr.c3; c.fillRect(18, -1, 4, 3);
    c.fillStyle = '#fff'; c.beginPath(); c.arc(8, -4, 2.5, 0, Math.PI * 2); c.fill();
  } else if (cr.shape === 'turtle') {
    // Flippers
    c.fillStyle = cr.c1;
    c.save(); c.translate(6, 7); c.rotate(0.4 + flap * 0.35);
    c.beginPath(); c.ellipse(0, 8, 5.5, 13, 0.3, 0, Math.PI * 2); c.fill(); c.restore();
    c.save(); c.translate(-14, 6); c.rotate(-0.3 - flap * 0.2);
    c.beginPath(); c.ellipse(0, 6, 4.5, 9, -0.3, 0, Math.PI * 2); c.fill(); c.restore();
    // Head
    c.beginPath(); c.ellipse(24, -2, 8.5, 6.5, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#111'; c.beginPath(); c.arc(27, -4, 1.8, 0, Math.PI * 2); c.fill();
    // Domed shell
    c.fillStyle = cr.c3;
    c.beginPath(); c.ellipse(0, -1, 21, 14, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = cr.c2;
    for (const [px, py, rx, ry] of [[-8, -3, 6, 5], [2, -5, 7, 5], [10, 0, 5, 4], [-2, 5, 6, 4]]) {
      c.beginPath(); c.ellipse(px, py, rx, ry, 0, 0, Math.PI * 2); c.fill();
    }
  } else if (cr.shape === 'manta' || cr.shape === 'ray') {
    const isManta = cr.shape === 'manta';
    // Tail whip
    c.strokeStyle = cr.c3; c.lineWidth = 2.5;
    c.beginPath(); c.moveTo(-18, 0); c.quadraticCurveTo(-30, w * 0.6, -42, w); c.stroke();
    // Wing diamond
    c.fillStyle = cr.c1;
    c.beginPath();
    c.moveTo(22, 0);
    c.quadraticCurveTo(2, -26 - flap * (isManta ? 9 : 4), -14, -8);
    c.lineTo(-20, 0);
    c.lineTo(-14, 8);
    c.quadraticCurveTo(2, 26 + flap * (isManta ? 9 : 4), 22, 0);
    c.closePath();
    c.fill();
    if (isManta && cr.stripe !== 'spots') {
      // Cephalic lobes + pale belly shoulders
      c.fillStyle = cr.c2;
      c.beginPath(); c.ellipse(6, -7, 7, 3.5, -0.3, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(6, 7, 7, 3.5, 0.3, 0, Math.PI * 2); c.fill();
      c.strokeStyle = cr.c1; c.lineWidth = 3;
      c.beginPath(); c.moveTo(19, -5); c.lineTo(27, -7); c.moveTo(19, 5); c.lineTo(27, 7); c.stroke();
    } else {
      // Spots
      c.fillStyle = cr.c2;
      for (const [sx, sy] of [[-6, -7], [4, -10], [8, -2], [2, 6], [-7, 5], [-1, -1]]) {
        c.beginPath(); c.arc(sx, sy, 2.4, 0, Math.PI * 2); c.fill();
      }
    }
    c.fillStyle = '#fff'; c.beginPath(); c.arc(14, -3, 2, 0, Math.PI * 2); c.fill();
  } else if (cr.shape === 'shark' || cr.shape === 'dolphin') {
    const isDolphin = cr.shape === 'dolphin';
    // Tail
    c.fillStyle = cr.c1;
    c.beginPath();
    c.moveTo(-26, 0);
    c.lineTo(-39, -12 + w * 0.4);
    c.lineTo(-34, 0);
    c.lineTo(-38, 10 + w * 0.4);
    c.closePath(); c.fill();
    // Dorsal fin
    c.beginPath(); c.moveTo(-4, -9); c.quadraticCurveTo(-1, -24, 9, -8); c.closePath(); c.fill();
    // Body
    c.beginPath(); c.ellipse(0, 0, 29, 10, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = cr.c2;
    c.beginPath(); c.ellipse(3, 4, 22, 5, 0, 0, Math.PI * 2); c.fill();
    if (cr.stripe === 'hammer') {
      c.fillStyle = cr.c1;
      c.beginPath(); c.roundRect(22, -13, 8, 26, 4); c.fill();
      c.fillStyle = '#111'; c.beginPath(); c.arc(26, -11, 2, 0, Math.PI * 2); c.arc(26, 11, 2, 0, Math.PI * 2); c.fill();
    } else if (isDolphin) {
      c.fillStyle = cr.c1;
      c.beginPath(); c.ellipse(31, 1, 9, 3.2, 0.08, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#111'; c.beginPath(); c.arc(19, -3, 2.1, 0, Math.PI * 2); c.fill();
    }
  } else if (cr.shape === 'seahorse' || cr.shape === 'seadragon') {
    const isDragon = cr.shape === 'seadragon';
    c.strokeStyle = cr.c1; c.lineWidth = isDragon ? 5.5 : 7; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(4, -18);
    c.bezierCurveTo(10, -8, -4, 4, 2, 16);
    c.bezierCurveTo(6, 24, -8, 26, -6, 18);
    c.stroke();
    // Snout
    c.fillStyle = cr.c1;
    c.beginPath(); c.arc(4, -18, 6.5, 0, Math.PI * 2); c.fill();
    c.fillRect(8, -20, 11, 4);
    // Belly/leaf flaps
    c.fillStyle = cr.c2;
    if (isDragon) {
      for (const [lx, ly, a] of [[-6, -12, -0.8], [-8, 2, -0.4], [10, 0, 0.5], [-2, 14, 0.9], [6, -10, 0.4]]) {
        c.save(); c.translate(lx, ly); c.rotate(a + flap * 0.25);
        c.beginPath(); c.ellipse(0, 0, 9, 3.2, 0, 0, Math.PI * 2); c.fill(); c.restore();
      }
    } else {
      c.beginPath(); c.ellipse(6, -2, 5, 9, 0.2, 0, Math.PI * 2); c.fill();
    }
    c.fillStyle = '#111'; c.beginPath(); c.arc(5, -19, 1.8, 0, Math.PI * 2); c.fill();
  } else if (cr.shape === 'coral-brain') {
    c.fillStyle = cr.c1;
    c.beginPath(); c.arc(0, 6, 24, Math.PI, 0); c.closePath(); c.fill();
    c.strokeStyle = cr.c2; c.lineWidth = 3;
    for (let i = -14; i <= 14; i += 7) {
      c.beginPath();
      c.moveTo(i, 4);
      c.bezierCurveTo(i - 4, -4, i + 4, -10, i * 0.7, -15 + Math.abs(i) * 0.35);
      c.stroke();
    }
  } else if (cr.shape === 'coral-stag') {
    c.strokeStyle = cr.c1; c.lineCap = 'round';
    for (const [ax, ay, bx, by, lw] of [[0, 14, -14, -14, 7], [0, 14, 0, -22, 8], [0, 14, 16, -12, 7], [-9, -4, -22, -16, 5], [10, -2, 23, -16, 5], [0, -8, 10, -24, 5]]) {
      c.lineWidth = lw;
      c.beginPath(); c.moveTo(ax, ay); c.lineTo(bx, by); c.stroke();
      c.fillStyle = cr.c2; c.beginPath(); c.arc(bx, by, lw * 0.48, 0, Math.PI * 2); c.fill();
    }
  } else if (cr.shape === 'clam') {
    c.fillStyle = cr.c3;
    c.beginPath(); c.ellipse(0, 4, 24, 13, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = cr.c1;
    c.beginPath();
    c.moveTo(-21, 2);
    for (let x = -18; x <= 18; x += 6) c.quadraticCurveTo(x, -9 + Math.sin(x) * 3, x + 3, 2);
    c.quadraticCurveTo(0, 11, -21, 2);
    c.fill();
    c.fillStyle = cr.c2;
    for (const sx of [-12, -4, 5, 13]) { c.beginPath(); c.arc(sx, 1, 2.2, 0, Math.PI * 2); c.fill(); }
  } else if (cr.shape === 'anemone') {
    c.fillStyle = cr.c3;
    c.beginPath(); c.ellipse(0, 10, 16, 8, 0, 0, Math.PI * 2); c.fill();
    for (let i = -5; i <= 5; i++) {
      const sway = Math.sin(t * 2.5 + i * 0.8) * 4;
      c.strokeStyle = cr.c1; c.lineWidth = 5; c.lineCap = 'round';
      c.beginPath(); c.moveTo(i * 2.6, 8); c.quadraticCurveTo(i * 3.5 + sway, -5, i * 4.2 + sway, -14 + Math.abs(i)); c.stroke();
      c.fillStyle = cr.c2; c.beginPath(); c.arc(i * 4.2 + sway, -14 + Math.abs(i), 3.4, 0, Math.PI * 2); c.fill();
    }
  } else if (cr.shape === 'seafan') {
    c.strokeStyle = cr.c1; c.lineCap = 'round';
    const drawBranch = (x, y, ang, len, dep) => {
      if (dep <= 0) return;
      const nx = x + Math.cos(ang) * len;
      const ny = y + Math.sin(ang) * len;
      c.lineWidth = dep * 1.3;
      c.beginPath(); c.moveTo(x, y); c.lineTo(nx, ny); c.stroke();
      drawBranch(nx, ny, ang - 0.36 + Math.sin(t + dep) * 0.04, len * 0.72, dep - 1);
      drawBranch(nx, ny, ang + 0.36 + Math.sin(t + dep) * 0.04, len * 0.72, dep - 1);
    };
    drawBranch(0, 18, -Math.PI / 2, 13, 4);
  } else if (cr.shape === 'lionfish') {
    // Fan spines
    for (let i = 0; i < 11; i++) {
      const a = -2.5 + i * 0.45 + Math.sin(t * 3 + i) * 0.06;
      c.strokeStyle = i % 2 ? cr.c1 : cr.c2; c.lineWidth = 3;
      c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * 28, Math.sin(a) * 26); c.stroke();
    }
    c.fillStyle = cr.c1;
    c.beginPath(); c.ellipse(2, 1, 16, 11, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = cr.c2;
    for (const sx of [-6, 1, 8]) c.fillRect(sx, -9, 3, 18);
    c.fillStyle = '#fff'; c.beginPath(); c.arc(11, -3, 2.8, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#111'; c.beginPath(); c.arc(11.5, -3, 1.4, 0, Math.PI * 2); c.fill();
  } else if (cr.shape === 'garden-eel') {
    for (let i = -1; i <= 1; i++) {
      const ox = i * 16;
      const sway = Math.sin(t * 2 + i * 1.3) * 5;
      c.strokeStyle = cr.c1; c.lineWidth = 6.5; c.lineCap = 'round';
      c.beginPath(); c.moveTo(ox, 16); c.quadraticCurveTo(ox + sway, -2, ox + sway + 6, -16 + Math.abs(i) * 4); c.stroke();
      c.fillStyle = cr.c2;
      c.beginPath(); c.arc(ox + sway + 7, -17 + Math.abs(i) * 4, 1.5, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(ox + sway * 0.6, 2, 1.4, 0, Math.PI * 2); c.fill();
    }
  } else if (cr.shape === 'squid') {
    c.fillStyle = cr.c1;
    c.beginPath(); c.moveTo(-24, 0); c.lineTo(10, -10); c.lineTo(14, 0); c.lineTo(10, 10); c.closePath(); c.fill();
    c.fillStyle = cr.c2;
    c.beginPath(); c.moveTo(-22, 0); c.lineTo(-10, -14); c.lineTo(-4, 0); c.lineTo(-10, 14); c.closePath(); c.fill();
    c.strokeStyle = cr.c1; c.lineWidth = 2.4;
    for (let i = -2; i <= 2; i++) {
      c.beginPath(); c.moveTo(12, i * 2.5); c.quadraticCurveTo(22, i * 3 + w * 0.5, 29, i * 3.5 - w * 0.4); c.stroke();
    }
    c.fillStyle = '#fff'; c.beginPath(); c.arc(9, -3, 3, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#111'; c.beginPath(); c.arc(9.5, -3, 1.5, 0, Math.PI * 2); c.fill();
  } else if (cr.shape === 'octopus') {
    for (let i = -3; i <= 3; i++) {
      c.strokeStyle = cr.c1; c.lineWidth = 4.5; c.lineCap = 'round';
      c.beginPath(); c.moveTo(i * 3, 4); c.quadraticCurveTo(i * 7, 14 + Math.sin(t * 4 + i) * 3, i * 9, 20); c.stroke();
    }
    c.fillStyle = cr.c1;
    c.beginPath(); c.ellipse(0, -4, 15, 13, 0, 0, Math.PI * 2); c.fill();
    // Glowing blue rings!
    c.strokeStyle = cr.c2; c.lineWidth = 2.2;
    for (const [rx, ry] of [[-6, -7], [5, -6], [0, 1], [-8, 3], [8, 2]]) {
      c.beginPath(); c.arc(rx, ry, 2.8, 0, Math.PI * 2); c.stroke();
    }
    c.fillStyle = '#fff'; c.beginPath(); c.arc(7, -3, 2.5, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#111'; c.beginPath(); c.arc(7.5, -3, 1.3, 0, Math.PI * 2); c.fill();
  } else if (cr.shape === 'nudi') {
    c.fillStyle = cr.c1;
    c.beginPath();
    c.moveTo(-20, 0);
    for (let i = -16; i <= 16; i += 8) c.quadraticCurveTo(i, -14 + Math.sin(t * 4 + i) * 4, i + 4, -8);
    c.lineTo(22, 0);
    for (let i = 16; i >= -16; i -= 8) c.quadraticCurveTo(i, 14 - Math.sin(t * 4 + i) * 4, i - 4, 8);
    c.closePath(); c.fill();
    c.strokeStyle = cr.c2; c.lineWidth = 2.5; c.stroke();
    // Antennae
    c.strokeStyle = cr.c3; c.lineWidth = 2.5;
    c.beginPath(); c.moveTo(14, -4); c.lineTo(21, -11); c.moveTo(14, 4); c.lineTo(21, 11); c.stroke();
  } else if (cr.shape === 'moray' || cr.shape === 'ribbon') {
    const isRibbon = cr.shape === 'ribbon';
    c.strokeStyle = cr.c1; c.lineWidth = isRibbon ? 7 : 13; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(-28, 6);
    c.bezierCurveTo(-14, -10 + w, 4, 14 - w, 20, -2);
    c.stroke();
    if (isRibbon) {
      c.strokeStyle = cr.c2; c.lineWidth = 3;
      c.beginPath(); c.moveTo(-26, 2); c.bezierCurveTo(-12, -14 + w, 6, 10 - w, 20, -6); c.stroke();
    }
    c.fillStyle = cr.c1;
    c.beginPath(); c.ellipse(22, -2, 10, 7, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.arc(24, -4, 2.4, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#111'; c.beginPath(); c.arc(24.5, -4, 1.3, 0, Math.PI * 2); c.fill();
  } else if (cr.shape === 'nautilus') {
    // Tentacles
    c.strokeStyle = cr.c2; c.lineWidth = 2;
    for (let i = -3; i <= 3; i++) {
      c.beginPath(); c.moveTo(12, i * 2); c.quadraticCurveTo(22, i * 3 + w * 0.3, 28, i * 3.5); c.stroke();
    }
    // Spiral shell
    c.fillStyle = cr.c1;
    c.beginPath(); c.arc(0, 0, 17, 0, Math.PI * 2); c.fill();
    c.strokeStyle = cr.c2; c.lineWidth = 3;
    for (let a = 0.2; a < 4.5; a += 0.65) {
      c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * 16, Math.sin(a) * 16); c.stroke();
    }
    c.fillStyle = cr.c3; c.beginPath(); c.arc(0, 0, 5, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.arc(11, -3, 3.2, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#111'; c.beginPath(); c.arc(11.5, -3, 1.6, 0, Math.PI * 2); c.fill();
  } else if (cr.shape === 'shrimp') {
    // Long white feelers
    c.strokeStyle = '#fff'; c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(12, -3); c.quadraticCurveTo(24, -18 + w, 34, -12); c.moveTo(12, -1); c.quadraticCurveTo(26, -6 - w, 36, 2); c.stroke();
    // Segmented curved body
    c.fillStyle = cr.c1;
    for (let i = 0; i < 4; i++) {
      c.beginPath(); c.ellipse(-10 + i * 7, Math.sin(i * 0.7) * 3, 6.5, 5.2, 0.2, 0, Math.PI * 2); c.fill();
    }
    c.fillStyle = cr.c2;
    c.fillRect(-10, -2, 22, 3);
    c.fillStyle = cr.c3;
    for (let i = -1; i <= 2; i++) {
      c.beginPath(); c.moveTo(i * 5, 4); c.lineTo(i * 5 + 3, 13); c.strokeStyle = cr.c3; c.lineWidth = 2; c.stroke();
    }
    c.fillStyle = '#111'; c.beginPath(); c.arc(14, -2, 2, 0, Math.PI * 2); c.fill();
  } else if (cr.shape === 'wobbegong') {
    c.fillStyle = cr.c1;
    c.beginPath(); c.ellipse(0, 2, 26, 10, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = cr.c2;
    for (const [sx, sy] of [[-12, 0], [0, -2], [10, 2], [-4, 5]]) {
      c.beginPath(); c.ellipse(sx, sy, 5, 3, 0, 0, Math.PI * 2); c.fill();
    }
    // Tasselled beard
    c.strokeStyle = cr.c2; c.lineWidth = 2;
    for (let i = -3; i <= 3; i++) {
      c.beginPath(); c.moveTo(22, i * 2.5); c.lineTo(28, i * 3.5); c.stroke();
    }
    c.fillStyle = '#111'; c.beginPath(); c.arc(16, -3, 2, 0, Math.PI * 2); c.fill();
  } else if (cr.shape === 'jelly') {
    c.save();
    c.globalAlpha = 0.85;
    c.fillStyle = cr.c1;
    c.beginPath(); c.ellipse(0, 0, 15, 20, 0, 0, Math.PI * 2); c.fill();
    // Rainbow comb rows
    const cols = [cr.c1, cr.c2, cr.c3];
    for (let i = -2; i <= 2; i++) {
      c.strokeStyle = cols[Math.abs(i + Math.floor(t * 4)) % 3];
      c.lineWidth = 2.4;
      c.setLineDash([3, 3]);
      c.beginPath(); c.moveTo(i * 4.5, -15); c.quadraticCurveTo(i * 7, 0, i * 4.5, 15); c.stroke();
    }
    c.setLineDash([]);
    c.restore();
  }

  c.restore();
}
