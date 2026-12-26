// 12 real river-geography stretches & 24 real river creatures from mountain spring to open sea.

export const STRETCHES = [
  { id: 'source', name: 'Mountain Spring', term: 'Source', width: 0.26, curve: 0.08, water: '#4cc4eb', bank: '#6c8069', landmark: 'spring', speed: 0.26,
    cardFact: 'Every mighty river starts at its source — often a bubbling mountain spring or melting snowfield high in the hills.' },
  { id: 'valley', name: 'Rocky Brook', term: 'V-Shaped Valley', width: 0.30, curve: 0.14, water: '#3db7e0', bank: '#5c8a57', landmark: 'rocks', speed: 0.30,
    cardFact: 'Fast mountain streams carve steep V-shaped valleys into solid rock over thousands of years.' },
  { id: 'waterfall', name: 'Tumbling Waterfall', term: 'Waterfall & Plunge Pool', width: 0.34, curve: 0.05, water: '#58cff2', bank: '#4e7d52', landmark: 'waterfall', speed: 0.34,
    cardFact: 'Where soft rock wears away beneath a ledge of hard rock, the river leaps into a waterfall and swirls out a deep plunge pool!' },
  { id: 'rapids', name: 'Whitewater Rapids', term: 'Rapids', width: 0.36, curve: 0.16, water: '#34a9d9', bank: '#4a854e', landmark: 'rapids', speed: 0.38,
    cardFact: 'When a river tumbles over bumpy river boulders, trapped air bubbles turn the rushing water frothy white!' },
  { id: 'tributary', name: 'Forest Tributary', term: 'Tributary & Confluence', width: 0.42, curve: 0.12, water: '#2f9bc7', bank: '#448c48', landmark: 'tributary', speed: 0.30,
    cardFact: 'A smaller stream that flows into a bigger river is called a tributary. The meeting point is called a confluence!' },
  { id: 'beaver-dam', name: 'Beaver Dam Pond', term: 'Wetland Pond', width: 0.46, curve: 0.10, water: '#2c8fb5', bank: '#4f8c46', landmark: 'beaver', speed: 0.24,
    cardFact: 'Beavers weave sticks and mud into dams, creating calm ponds that store water and give frogs, fish and dragonflies a cosy home.' },
  { id: 'watermill', name: 'Stone Watermill', term: 'River Current & Weir', width: 0.48, curve: 0.12, water: '#2c93bd', bank: '#5d9449', landmark: 'mill', speed: 0.28,
    cardFact: 'For centuries, people built wooden waterwheels beside rivers so the flowing current could grind grain into flour!' },
  { id: 'meander', name: 'Winding Meander', term: 'Meander', width: 0.52, curve: 0.24, water: '#2b8fb8', bank: '#679e4f', landmark: 'meander', speed: 0.26,
    cardFact: 'On flat valley floors, rivers bend into wide S-shaped loops called meanders, eroding the outer bank and dropping sand on the inner bend.' },
  { id: 'oxbow', name: 'Oxbow Lake', term: 'Oxbow Lake', width: 0.54, curve: 0.20, water: '#2a89b0', bank: '#6da154', landmark: 'oxbow', speed: 0.25,
    cardFact: 'When a meander loop curves so tightly that the river cuts straight across its neck, the cut-off crescent becomes an oxbow lake!' },
  { id: 'bridge', name: 'River Town Bridge', term: 'Floodplain & Crossing', width: 0.58, curve: 0.08, water: '#2c84a8', bank: '#769c5d', landmark: 'bridge', speed: 0.26,
    cardFact: 'Many historic towns grew up beside gentle river crossings where stone bridges linked both banks of the wide floodplain.' },
  { id: 'estuary', name: 'Muddy Estuary', term: 'Estuary', width: 0.72, curve: 0.06, water: '#2f7c99', bank: '#8f9468', landmark: 'estuary', speed: 0.24,
    cardFact: 'In an estuary, fresh river water mixes with salty ocean tides, creating rich mudflats full of food for wading birds and seals!' },
  { id: 'delta', name: 'River Delta & Sea', term: 'Delta & River Mouth', width: 0.88, curve: 0.04, water: '#1e78a8', bank: '#d4be85', landmark: 'delta', speed: 0.22,
    cardFact: 'At the river mouth, slow water drops fine silt to build fan-shaped islands called a delta — welcome to the open sea!' },
];

export const CREATURES = [
  // Stretch 0 — Mountain Spring
  { id: 'dipper', name: 'White-Throated Dipper', stretch: 0, where: 'bank', shape: 'bird', c1: '#4d3a2c', c2: '#ffffff', c3: '#261d17', call: 'bird',
    fact: 'Dippers are amazing songbirds that actually walk right underwater along stony stream beds looking for tiny insects!' },
  { id: 'newt', name: 'Alpine Newt', stretch: 0, where: 'water', shape: 'lizard', c1: '#3b6b7a', c2: '#ff8a36', c3: '#203b45', call: 'splash',
    fact: 'This bright orange-bellied amphibian loves icy clear mountain springs and breathes partly through its smooth skin.' },
  // Stretch 1 — Rocky Brook
  { id: 'trout', name: 'Brook Trout', stretch: 1, where: 'water', shape: 'fish', c1: '#4d7a5e', c2: '#f2875e', c3: '#e8dc9e', call: 'bubbles',
    fact: 'Brook trout face upstream into cold, bubbly currents and dart out from behind stones to snap passing snacks.' },
  { id: 'caddisfly', name: 'Caddisfly Builder', stretch: 1, where: 'bank', shape: 'bug', c1: '#9c7848', c2: '#d9c296', c3: '#4a3822', call: 'tick',
    fact: 'Caddisfly larvae spin sticky silk underwater to glue tiny pebbles and twigs into portable pebble-armour houses!' },
  // Stretch 2 — Waterfall
  { id: 'salmon', name: 'Leaping Salmon', stretch: 2, where: 'water', shape: 'fish', c1: '#7da8bd', c2: '#f27979', c3: '#345263', call: 'splash',
    fact: 'Atlantic salmon swim thousands of kilometres from the ocean and leap straight up foaming waterfalls to return to their home stream!' },
  { id: 'shrew', name: 'Water Shrew', stretch: 2, where: 'bank', shape: 'mammal', c1: '#3a3b42', c2: '#d9dfe6', c3: '#1f2026', call: 'squeak',
    fact: 'Water shrews trap tiny air bubbles in their velvety fur so they look like shining silver torpedoes when diving.' },
  // Stretch 3 — Rapids
  { id: 'otter', name: 'River Otter', stretch: 3, where: 'water', shape: 'otter', c1: '#6e492e', c2: '#c9a682', c3: '#382213', call: 'splash',
    fact: 'Playful river otters have webbed paws, waterproof fur and love sliding down muddy riverbanks on their bellies!' },
  { id: 'wagtail', name: 'Grey Wagtail', stretch: 3, where: 'bank', shape: 'bird', c1: '#7d8c99', c2: '#ffe14d', c3: '#38414a', call: 'bird',
    fact: 'With a sunny yellow tummy and extra-long tail, the grey wagtail bobs up and down on wet boulders beside rushing rapids.' },
  // Stretch 4 — Forest Tributary
  { id: 'kingfisher', name: 'Common Kingfisher', stretch: 4, where: 'air', shape: 'kingfisher', c1: '#15a8d4', c2: '#ff7d26', c3: '#0c5c82', call: 'bird',
    fact: 'Flashing like a turquoise jewel, a kingfisher hovers above calm river bends and dives headfirst like an arrow to catch minnows.' },
  { id: 'dragonfly', name: 'Emperor Dragonfly', stretch: 4, where: 'air', shape: 'dragonfly', c1: '#24b5d9', c2: '#80e864', c3: '#c8f5ff', call: 'whoosh',
    fact: 'Dragonflies can fly forward, backward, hover like helicopters and turn in mid-air with four shimmering wings!' },
  // Stretch 5 — Beaver Dam
  { id: 'beaver', name: 'River Beaver', stretch: 5, where: 'water', shape: 'beaver', c1: '#6b4226', c2: '#a6764e', c3: '#3b2414', call: 'splash',
    fact: 'Beavers slap their wide flat tails on the water with a loud SMACK to warn their family whenever someone approaches.' },
  { id: 'frog', name: 'Green Pond Frog', stretch: 5, where: 'bank', shape: 'frog', c1: '#52b548', c2: '#c5eb73', c3: '#2a6624', call: 'frog',
    fact: 'Beaver ponds create warm, sunlit shallows that are paradise for tadpoles and singing green frogs.' },
  // Stretch 6 — Stone Watermill
  { id: 'crayfish', name: 'Freshwater Crayfish', stretch: 6, where: 'water', shape: 'crab', c1: '#b84b36', c2: '#e88b6b', c3: '#692418', call: 'tick',
    fact: 'Like tiny river lobsters, crayfish hide under millstones by day and stroll out at night waving long feelers.' },
  { id: 'vole', name: 'Water Vole', stretch: 6, where: 'bank', shape: 'mammal', c1: '#7a5234', c2: '#b88f6c', c3: '#3d2716', call: 'squeak',
    fact: 'Round-nosed water voles nibble juicy riverside reeds and dive into the stream with a soft cheerful “plop!”' },
  // Stretch 7 — Winding Meander
  { id: 'heron', name: 'Grey Heron', stretch: 7, where: 'bank', shape: 'heron', c1: '#9aa8b5', c2: '#ffffff', c3: '#303842', call: 'bird',
    fact: 'A grey heron can stand completely frozen like a tall statue for twenty minutes waiting for a fish to drift within reach.' },
  { id: 'snake', name: 'Grass Snake', stretch: 7, where: 'water', shape: 'snake', c1: '#598c4a', c2: '#ffe159', c3: '#2f4d28', call: 'whoosh',
    fact: 'Harmless grass snakes are strong swimmers that ripple gracefully across wide meanders with just their yellow-collared heads above water.' },
  // Stretch 8 — Oxbow Lake
  { id: 'swan', name: 'Mute Swan', stretch: 8, where: 'water', shape: 'swan', c1: '#ffffff', c2: '#ff8a26', c3: '#222222', call: 'splash',
    fact: 'Graceful swans love quiet crescent-shaped oxbow lakes, where they build big reed nests and carry cygnets on their backs.' },
  { id: 'skater', name: 'Pond Skater', stretch: 8, where: 'water', shape: 'bug', c1: '#2f3842', c2: '#9ce6ff', c3: '#181e24', call: 'pop',
    fact: 'Tiny waterproof hairs on a pond skater’s feet let it skate right across the stretchy surface film of calm water without sinking!' },
  // Stretch 9 — River Town Bridge
  { id: 'mallard', name: 'Mallard Duck', stretch: 9, where: 'water', shape: 'duck', c1: '#1d7a4f', c2: '#9c6e46', c3: '#ffd238', call: 'duck',
    fact: 'Mallards dabble tails-up in town rivers to nibble tasty water weeds, snails and pond seeds below the surface.' },
  { id: 'mussel', name: 'River Pearl Mussel', stretch: 9, where: 'water', shape: 'mussel', c1: '#3b4254', c2: '#b6d8e8', c3: '#222630', call: 'bubble',
    fact: 'One healthy freshwater mussel can filter up to 50 litres of river water every single day — nature’s water purifier!' },
  // Stretch 10 — Muddy Estuary
  { id: 'avocet', name: 'Pied Avocet', stretch: 10, where: 'bank', shape: 'heron', c1: '#ffffff', c2: '#1d2330', c3: '#5a829c', call: 'bird',
    fact: 'Avocets sweep their funny upturned curved beaks sideways through soft estuary mud to scoop tiny shrimp.' },
  { id: 'seal', name: 'Harbour Seal', stretch: 10, where: 'water', shape: 'seal', c1: '#8f99a3', c2: '#d5dde6', c3: '#4a525c', call: 'splash',
    fact: 'Curiously whiskered harbour seals swim up tidal estuaries at high tide to follow fish and nap on sandy banks at low tide!' },
  // Stretch 11 — River Delta & Sea
  { id: 'crab', name: 'Fiddler Crab', stretch: 11, where: 'bank', shape: 'crab', c1: '#e06238', c2: '#ffd452', c3: '#87331a', call: 'tick',
    fact: 'Male fiddler crabs wave one giant bright claw in the air on sandy delta flats like a tiny conductor leading an orchestra!' },
  { id: 'dolphin', name: 'Bottlenose Dolphin', stretch: 11, where: 'water', shape: 'dolphin', c1: '#5c85a6', c2: '#d6eaf7', c3: '#2e4a63', call: 'dolphin',
    fact: 'Where rivers pour rich nutrients into the open sea, playful bottlenose dolphins leap through the waves to greet paddlers!' },
];

export function drawRiverCreature(c, cr, t) {
  c.save();
  const w = Math.sin(t * 5) * 3.5;

  if (cr.shape === 'fish') {
    c.fillStyle = cr.c1;
    c.beginPath(); c.ellipse(0, 0, 18, 8, 0, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.moveTo(-15, 0); c.lineTo(-24, -7 + w * 0.4); c.lineTo(-24, 7 + w * 0.4); c.closePath(); c.fill();
    c.fillStyle = cr.c2;
    c.beginPath(); c.ellipse(0, 2, 12, 3, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.arc(10, -2, 2.2, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#111'; c.beginPath(); c.arc(10.5, -2, 1.1, 0, Math.PI * 2); c.fill();
  } else if (cr.shape === 'otter' || cr.shape === 'beaver' || cr.shape === 'seal') {
    c.fillStyle = cr.c1;
    c.beginPath(); c.ellipse(0, 0, 19, 10, 0, 0, Math.PI * 2); c.fill();
    if (cr.shape === 'beaver') {
      c.fillStyle = cr.c3; c.beginPath(); c.ellipse(-22, 1, 11, 5.5, 0, 0, Math.PI * 2); c.fill();
    } else {
      c.beginPath(); c.moveTo(-16, 0); c.lineTo(-28, -4 + w * 0.4); c.lineTo(-28, 5 + w * 0.4); c.closePath(); c.fill();
    }
    c.fillStyle = cr.c1; c.beginPath(); c.arc(16, -2, 8, 0, Math.PI * 2); c.fill();
    c.fillStyle = cr.c2; c.beginPath(); c.ellipse(19, 1, 4.5, 3, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#111'; c.beginPath(); c.arc(18, -4, 1.6, 0, Math.PI * 2); c.fill();
  } else if (cr.shape === 'bird' || cr.shape === 'kingfisher') {
    c.fillStyle = cr.c1;
    c.beginPath(); c.ellipse(0, 0, 13, 9, -0.1, 0, Math.PI * 2); c.fill();
    c.fillStyle = cr.c2;
    c.beginPath(); c.ellipse(2, 4, 9, 5, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = cr.c1; c.beginPath(); c.arc(10, -6, 6.5, 0, Math.PI * 2); c.fill();
    // Sharp beak
    c.fillStyle = cr.shape === 'kingfisher' ? '#1d2350' : '#ffaa33';
    c.beginPath(); c.moveTo(15, -7); c.lineTo(cr.shape === 'kingfisher' ? 27 : 22, -5); c.lineTo(15, -3); c.closePath(); c.fill();
    c.fillStyle = '#111'; c.beginPath(); c.arc(12, -7, 1.5, 0, Math.PI * 2); c.fill();
  } else if (cr.shape === 'dragonfly') {
    const fl = Math.sin(t * 22) * 0.25;
    c.fillStyle = cr.c3 + 'cc';
    for (const [ang, dy] of [[-0.4 + fl, -4], [0.4 - fl, 4], [-0.15 + fl, -2], [0.15 - fl, 2]]) {
      c.save(); c.rotate(ang);
      c.beginPath(); c.ellipse(0, dy * 3.5, 4.5, 14, 0, 0, Math.PI * 2); c.fill();
      c.restore();
    }
    c.strokeStyle = cr.c1; c.lineWidth = 4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-20, 0); c.lineTo(14, 0); c.stroke();
    c.fillStyle = cr.c2; c.beginPath(); c.arc(14, 0, 4, 0, Math.PI * 2); c.fill();
  } else if (cr.shape === 'heron') {
    c.strokeStyle = cr.c3; c.lineWidth = 2;
    c.beginPath(); c.moveTo(-3, 6); c.lineTo(-3, 20); c.moveTo(4, 6); c.lineTo(4, 20); c.stroke();
    c.fillStyle = cr.c1;
    c.beginPath(); c.ellipse(0, 0, 14, 9, -0.2, 0, Math.PI * 2); c.fill();
    c.strokeStyle = cr.c2; c.lineWidth = 5; c.lineCap = 'round';
    c.beginPath(); c.moveTo(8, -4); c.quadraticCurveTo(14, -14, 11, -20); c.stroke();
    c.fillStyle = '#ffaa33';
    c.beginPath(); c.moveTo(13, -21); c.lineTo(25, -19); c.lineTo(13, -17); c.closePath(); c.fill();
    c.fillStyle = '#111'; c.beginPath(); c.arc(12, -20, 1.5, 0, Math.PI * 2); c.fill();
  } else if (cr.shape === 'swan' || cr.shape === 'duck') {
    const isSwan = cr.shape === 'swan';
    c.fillStyle = isSwan ? cr.c1 : cr.c2;
    c.beginPath(); c.ellipse(0, 3, isSwan ? 18 : 14, isSwan ? 10 : 8, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = cr.c1; c.lineWidth = isSwan ? 5 : 6; c.lineCap = 'round';
    c.beginPath(); c.moveTo(10, 0); c.quadraticCurveTo(16, isSwan ? -16 : -8, 12, isSwan ? -18 : -10); c.stroke();
    c.fillStyle = isSwan ? cr.c2 : cr.c3;
    c.beginPath(); c.ellipse(17, isSwan ? -17 : -9, 5, 2.5, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#111'; c.beginPath(); c.arc(13, isSwan ? -18 : -10, 1.4, 0, Math.PI * 2); c.fill();
  } else if (cr.shape === 'frog') {
    c.fillStyle = cr.c1;
    c.beginPath(); c.ellipse(0, 2, 13, 10, 0, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(-5, -7, 4.5, 0, Math.PI * 2); c.arc(5, -7, 4.5, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.arc(-5, -7, 2.4, 0, Math.PI * 2); c.arc(5, -7, 2.4, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#111'; c.beginPath(); c.arc(-5, -7, 1.2, 0, Math.PI * 2); c.arc(5, -7, 1.2, 0, Math.PI * 2); c.fill();
  } else if (cr.shape === 'crab') {
    c.strokeStyle = cr.c3; c.lineWidth = 2;
    for (let i = -2; i <= 2; i++) {
      c.beginPath(); c.moveTo(i * 4, 2); c.lineTo(i * 6, 12); c.stroke();
    }
    c.fillStyle = cr.c1;
    c.beginPath(); c.ellipse(0, 0, 13, 9, 0, 0, Math.PI * 2); c.fill();
    // Big claw!
    c.fillStyle = cr.c2;
    c.beginPath(); c.arc(15, -7 + w * 0.4, 6.5, 0.4, Math.PI * 1.8); c.lineTo(15, -7 + w * 0.4); c.closePath(); c.fill();
    c.fillStyle = '#111'; c.beginPath(); c.arc(-4, -5, 1.5, 0, Math.PI * 2); c.arc(4, -5, 1.5, 0, Math.PI * 2); c.fill();
  } else if (cr.shape === 'snake' || cr.shape === 'lizard') {
    c.strokeStyle = cr.c1; c.lineWidth = 6.5; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-20, w); c.bezierCurveTo(-8, -10 + w, 6, 10 - w, 16, 0); c.stroke();
    c.fillStyle = cr.c2; c.beginPath(); c.arc(13, 0, 3.8, 0, Math.PI * 2); c.fill();
    c.fillStyle = cr.c1; c.beginPath(); c.ellipse(18, 0, 5.5, 4, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#111'; c.beginPath(); c.arc(20, -1.5, 1.2, 0, Math.PI * 2); c.fill();
  } else if (cr.shape === 'dolphin') {
    c.fillStyle = cr.c1;
    c.beginPath(); c.ellipse(0, 0, 22, 9, -0.1, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.moveTo(-2, -8); c.quadraticCurveTo(1, -18, 8, -7); c.closePath(); c.fill();
    c.beginPath(); c.ellipse(24, 1, 7, 2.8, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = cr.c2; c.beginPath(); c.ellipse(2, 4, 15, 4, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#111'; c.beginPath(); c.arc(15, -2, 1.6, 0, Math.PI * 2); c.fill();
  } else if (cr.shape === 'mussel') {
    c.fillStyle = cr.c1;
    c.beginPath(); c.ellipse(0, 0, 15, 9, 0.25, 0, Math.PI * 2); c.fill();
    c.strokeStyle = cr.c2; c.lineWidth = 2;
    c.beginPath(); c.arc(0, 0, 9, 0, Math.PI); c.stroke();
  } else {
    // Mammal / bug fallback
    c.fillStyle = cr.c1;
    c.beginPath(); c.ellipse(0, 0, 12, 8, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = cr.c2;
    c.beginPath(); c.ellipse(2, 3, 7, 4, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#111'; c.beginPath(); c.arc(8, -2, 1.5, 0, Math.PI * 2); c.fill();
  }

  c.restore();
}
