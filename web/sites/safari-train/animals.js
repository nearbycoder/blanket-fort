export const ZONES = [
  {
    id: 'baobab', name: 'Baobab Plains', short: 'Baobab Plains',
    skyTop: '#3e84c4', skyMid: '#96c8e8', skyBot: '#fce3a7', ground: '#d6a456', hill: '#b8853e', stars: 0, sunY: 0.22, sunCol: '#fff5b8',
    blurb: 'Ancient bottle-trunk baobab trees tower over sun-warmed golden grasslands.',
  },
  {
    id: 'river', name: 'River Crossing', short: 'River Crossing',
    skyTop: '#2e7eb8', skyMid: '#82c5e0', skyBot: '#d9f2ee', ground: '#8c9e52', hill: '#6d8242', stars: 0, sunY: 0.20, sunCol: '#fff8cf',
    blurb: 'The wooden trestle bridge glides over a sparkling blue savanna river.',
  },
  {
    id: 'acacia', name: 'Acacia Woods', short: 'Acacia Woods',
    skyTop: '#4c8ac2', skyMid: '#b5d4d6', skyBot: '#f7d894', ground: '#b59246', hill: '#8c7238', stars: 0, sunY: 0.28, sunCol: '#ffe89e',
    blurb: 'Flat-topped umbrella acacias cast cool lace shadows across tall savanna grass.',
  },
  {
    id: 'sunset', name: 'Watering Hole at Sunset', short: 'Sunset Pool',
    skyTop: '#4a2459', skyMid: '#d4584e', skyBot: '#ffb45c', ground: '#9e5d33', hill: '#6e3726', stars: 0.25, sunY: 0.44, sunCol: '#ffd06b',
    blurb: 'Crimson-orange dusk mirrors in the watering hole as herds gather to drink.',
  },
  {
    id: 'kopjes', name: 'Starry Kopjes', short: 'Starry Kopjes',
    skyTop: '#0b1230', skyMid: '#1f2d5e', skyBot: '#474c7a', ground: '#3e3d57', hill: '#292942', stars: 1, sunY: 0.2, sunCol: '#f2f5ff',
    blurb: 'Smooth granite boulder islands glow under the Milky Way as night creatures emerge.',
  },
  {
    id: 'mist', name: 'Morning Mist', short: 'Morning Mist',
    skyTop: '#5c669e', skyMid: '#c49cb8', skyBot: '#ffe2c2', ground: '#a6935a', hill: '#807558', stars: 0.15, sunY: 0.36, sunCol: '#ffe9b8',
    blurb: 'Soft rose-gold dawn mist floats across the plains as early risers greet the sun.',
  },
];

export const ANIMALS = [
  // 0: Baobab Plains
  { id: 'giraffe', name: 'Reticulated Giraffe', zone: 0, pos: 0.22, y: 0.49, call: 'tap', fact: 'Giraffes have the same number of neck bones as humans—just seven—each one longer than a ruler!' },
  { id: 'zebra', name: 'Plains Zebra', zone: 0, pos: 0.52, y: 0.57, call: 'jump', fact: 'Every zebra\'s stripe pattern is one-of-a-kind like a fingerprint, and dazzles biting flies too!' },
  { id: 'ostrich', name: 'Savanna Ostrich', zone: 0, pos: 0.80, y: 0.55, call: 'bird', fact: 'The world\'s fastest two-legged runner can sprint at 70 km/h and has eyes bigger than billiard balls!' },
  // 1: River Crossing
  { id: 'hippo', name: 'River Hippopotamus', zone: 1, pos: 1.24, y: 0.62, call: 'splash', fact: 'Hippos don\'t really swim—they walk and bounce gracefully along the riverbed and make their own pink sunblock!' },
  { id: 'crocodile', name: 'Nile Crocodile', zone: 1, pos: 1.54, y: 0.63, call: 'bubbles', fact: 'Crocodiles bask with open jaws to stay cool and carry their freshly hatched babies gently in their mouths.' },
  { id: 'flamingo', name: 'Lesser Flamingo', zone: 1, pos: 1.82, y: 0.59, call: 'bird', fact: 'Flamingos hatch fluffy grey and turn bright coral-pink from the beta-carotene in tiny river algae they filter!' },
  // 2: Acacia Woods
  { id: 'elephant', name: 'African Elephant', zone: 2, pos: 2.24, y: 0.52, call: 'elephant', fact: 'An elephant\'s trunk holds over 40,000 muscles—strong enough to lift a log yet gentle enough to pick up a single berry.' },
  { id: 'secretary', name: 'Secretary Bird', zone: 2, pos: 2.54, y: 0.56, call: 'bird', fact: 'Sporting long crest feathers like old-fashioned quill pens behind its ears, this tall eagle prefers striding across grasslands.' },
  { id: 'monkey', name: 'Vervet Monkey', zone: 2, pos: 2.82, y: 0.44, call: 'giggle', fact: 'Vervet monkeys have distinct alarm calls—one call means eagle in the sky, another means leopard in the grass!' },
  // 3: Watering Hole at Sunset
  { id: 'lion', name: 'Savanna Lion', zone: 3, pos: 3.24, y: 0.55, call: 'lion-small', fact: 'A lion\'s booming evening roar can travel up to 8 kilometres across open plains to say hello to its pride.' },
  { id: 'rhino', name: 'Black Rhinoceros', zone: 3, pos: 3.54, y: 0.56, call: 'bump', fact: 'A rhino\'s horn isn\'t bone—it is tightly packed keratin, the exact same protein as your fingernails!' },
  { id: 'warthog', name: 'Savanna Warthog', zone: 3, pos: 3.82, y: 0.58, call: 'pop', fact: 'When warthogs trot off, their tufted tails stand straight up like little radio antennas so piglets can follow!' },
  // 4: Starry Kopjes
  { id: 'leopard', name: 'Kopje Leopard', zone: 4, pos: 4.24, y: 0.50, call: 'cat', fact: 'Master tree-climbers covered in dark rosette spots, leopards rest peacefully on warm granite kopjes at twilight.' },
  { id: 'pangolin', name: 'Ground Pangolin', zone: 4, pos: 4.54, y: 0.60, call: 'tick', fact: 'The only mammal dressed in overlapping scales! Pangolins curl into an armored pinecone ball and flick long sticky tongues for ants.' },
  { id: 'bushbaby', name: 'Lesser Bushbaby', zone: 4, pos: 4.82, y: 0.45, call: 'owl', fact: 'With giant night-vision eyes and foldable bat-like ears, bushbabies leap over 2 metres from acacia branch to branch!' },
  // 5: Morning Mist
  { id: 'cheetah', name: 'Spotted Cheetah', zone: 5, pos: 5.24, y: 0.56, call: 'cat', fact: 'Cheetahs cannot roar—instead they chirp like birds and purr like house cats, and dark tear-stripes block morning sun glare.' },
  { id: 'meerkat', name: 'Sentry Meerkat', zone: 5, pos: 5.54, y: 0.58, call: 'giggle', fact: 'Every morning one meerkat stands straight up on a mound as lookout while the rest of the mob warms up in the sun!' },
  { id: 'crane', name: 'Grey Crowned Crane', zone: 5, pos: 5.82, y: 0.54, call: 'bird', fact: 'Wearing a starburst crown of golden feathers, crowned cranes perform joyful leaping dances together in morning mist.' },
];

export function drawAnimal(c, a, t, react = 0) {
  c.save();
  const hop = react > 0 ? Math.abs(Math.sin(t * 14)) * 10 * react : 0;
  c.translate(0, -hop);
  const sway = Math.sin(t * 3 + a.pos * 5) * 2.2;

  switch (a.id) {
    case 'giraffe': {
      c.fillStyle = '#f2b84b';
      c.fillRect(-10, 4, 4, 24); c.fillRect(-2, 4, 4, 24); c.fillRect(6, 4, 4, 24); c.fillRect(12, 4, 4, 24);
      c.beginPath(); c.ellipse(2, 0, 16, 10, -0.15, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.moveTo(8, -5); c.lineTo(18 + sway * 0.4, -44); c.lineTo(25 + sway * 0.4, -44); c.lineTo(17, 0); c.fill();
      c.beginPath(); c.ellipse(24 + sway * 0.4, -45, 8, 5, 0.1, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#8c4e1f';
      for (const [sx, sy] of [[-4, -2], [4, 2], [11, -12], [15, -24], [19, -34]]) { c.beginPath(); c.arc(sx, sy, 2.8, 0, Math.PI * 2); c.fill(); }
      c.fillRect(19 + sway * 0.4, -54, 2, 7); c.fillRect(23 + sway * 0.4, -54, 2, 7);
      break;
    }
    case 'zebra': {
      c.fillStyle = '#f7f7f5';
      c.fillRect(-13, 6, 4, 17); c.fillRect(-6, 6, 4, 17); c.fillRect(6, 6, 4, 17); c.fillRect(12, 6, 4, 17);
      c.beginPath(); c.ellipse(0, 0, 18, 10, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(17, -11, 8, 5.5, 0.25, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.moveTo(10, -4); c.lineTo(15, -14); c.lineTo(21, -8); c.lineTo(16, 2); c.fill();
      c.strokeStyle = '#1b1d24'; c.lineWidth = 2.4;
      for (let x = -11; x <= 11; x += 5) { c.beginPath(); c.moveTo(x, -9); c.lineTo(x + 2, 8); c.stroke(); }
      break;
    }
    case 'ostrich': {
      c.strokeStyle = '#d99e82'; c.lineWidth = 3;
      c.beginPath(); c.moveTo(-4, 6); c.lineTo(-6, 24); c.moveTo(4, 6); c.lineTo(7, 24); c.stroke();
      c.fillStyle = '#1f2229';
      c.beginPath(); c.ellipse(0, 0, 14, 10, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#fff'; c.beginPath(); c.arc(-13, 0, 5, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#e8b49b'; c.lineWidth = 4;
      c.beginPath(); c.moveTo(10, -2); c.quadraticCurveTo(16, -16, 13 + sway * 0.5, -28); c.stroke();
      c.fillStyle = '#e8b49b'; c.beginPath(); c.arc(14 + sway * 0.5, -30, 4.5, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#f28c38'; c.beginPath(); c.moveTo(18 + sway * 0.5, -31); c.lineTo(25 + sway * 0.5, -29); c.lineTo(18 + sway * 0.5, -27); c.fill();
      break;
    }
    case 'hippo': {
      c.fillStyle = '#7c6e80';
      c.beginPath(); c.ellipse(-2, 4, 24, 13, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.roundRect(14, -6, 17, 15, 7); c.fill();
      c.fillStyle = '#b08f99';
      c.beginPath(); c.arc(17, -7, 3, 0, Math.PI * 2); c.arc(23, -7, 3, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#1a1820'; c.beginPath(); c.arc(20, -2, 1.8, 0, Math.PI * 2); c.arc(28, 0, 1.8, 0, Math.PI * 2); c.fill();
      break;
    }
    case 'crocodile': {
      c.fillStyle = '#4e7346';
      c.beginPath(); c.ellipse(-4, 4, 28, 6.5, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.roundRect(16, -1, 18, 8, 3); c.fill();
      c.fillStyle = '#33522d';
      for (let x = -22; x <= 10; x += 6) { c.beginPath(); c.moveTo(x, -2); c.lineTo(x + 3, -6); c.lineTo(x + 6, -2); c.fill(); }
      c.fillStyle = '#ffe56b'; c.beginPath(); c.arc(18, -2, 2.2, 0, Math.PI * 2); c.fill();
      break;
    }
    case 'flamingo': {
      c.strokeStyle = '#ff85a8'; c.lineWidth = 2.2;
      c.beginPath(); c.moveTo(0, 4); c.lineTo(0, 24); c.moveTo(0, 14); c.lineTo(7, 16); c.lineTo(2, 21); c.stroke();
      c.fillStyle = '#ff6e9c';
      c.beginPath(); c.ellipse(0, 0, 12, 7.5, -0.1, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#ff6e9c'; c.lineWidth = 3.5;
      c.beginPath(); c.moveTo(9, -2); c.bezierCurveTo(18, -10, 6, -22, 16 + sway * 0.4, -26); c.stroke();
      c.fillStyle = '#1c1d24'; c.beginPath(); c.moveTo(16 + sway * 0.4, -26); c.lineTo(22 + sway * 0.4, -22); c.lineTo(17 + sway * 0.4, -23); c.fill();
      break;
    }
    case 'elephant': {
      c.fillStyle = '#808891';
      c.fillRect(-18, 6, 7, 19); c.fillRect(-6, 6, 7, 19); c.fillRect(6, 6, 7, 19); c.fillRect(15, 6, 7, 19);
      c.beginPath(); c.ellipse(0, -2, 24, 16, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(22, -7, 12, 0, Math.PI * 2); c.fill();
      // Big African ear
      c.fillStyle = '#6c747d';
      c.beginPath(); c.ellipse(12, -8, 10, 13, -0.2, 0, Math.PI * 2); c.fill();
      // Swinging trunk & ivory tusks
      c.strokeStyle = '#808891'; c.lineWidth = 6.5; c.lineCap = 'round';
      c.beginPath(); c.moveTo(31, -4); c.quadraticCurveTo(38 + sway, 8, 30 + sway, 16 - react * 14); c.stroke();
      c.strokeStyle = '#fff9e3'; c.lineWidth = 3;
      c.beginPath(); c.moveTo(27, -1); c.quadraticCurveTo(34, 4, 39, 0); c.stroke();
      c.fillStyle = '#171c24'; c.beginPath(); c.arc(25, -10, 2, 0, Math.PI * 2); c.fill();
      break;
    }
    case 'secretary': {
      c.strokeStyle = '#d98952'; c.lineWidth = 2.4;
      c.beginPath(); c.moveTo(-3, 5); c.lineTo(-4, 24); c.moveTo(3, 5); c.lineTo(5, 24); c.stroke();
      c.fillStyle = '#dce2e8';
      c.beginPath(); c.ellipse(0, -1, 13, 8, -0.2, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#1d222b'; c.fillRect(-10, 2, 12, 6);
      c.fillStyle = '#dce2e8'; c.beginPath(); c.arc(12, -14, 5.5, 0, Math.PI * 2); c.fill();
      // Quill crest feathers!
      c.strokeStyle = '#1d222b'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(9, -16); c.lineTo(0, -24); c.moveTo(9, -14); c.lineTo(-1, -19); c.stroke();
      c.fillStyle = '#ff6b35'; c.beginPath(); c.arc(15, -14, 2.5, 0, Math.PI * 2); c.fill();
      break;
    }
    case 'monkey': {
      c.strokeStyle = '#9e8c6c'; c.lineWidth = 3; c.lineCap = 'round';
      c.beginPath(); c.moveTo(-10, 2); c.bezierCurveTo(-24, -4, -22, -20, -12, -16); c.stroke();
      c.fillStyle = '#a89674';
      c.beginPath(); c.ellipse(0, 2, 11, 9, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(10, -8, 7, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#242226'; c.beginPath(); c.arc(12, -8, 4.5, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#fff'; c.beginPath(); c.arc(11, -9, 1.3, 0, Math.PI * 2); c.arc(14, -9, 1.3, 0, Math.PI * 2); c.fill();
      break;
    }
    case 'lion': {
      c.fillStyle = '#e0a24a';
      c.fillRect(-14, 6, 4.5, 16); c.fillRect(-6, 6, 4.5, 16); c.fillRect(6, 6, 4.5, 16); c.fillRect(13, 6, 4.5, 16);
      c.beginPath(); c.ellipse(-1, 1, 19, 11, 0, 0, Math.PI * 2); c.fill();
      // Golden brown mane
      c.fillStyle = '#87451b';
      c.beginPath(); c.arc(17, -4, 13.5, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#e0a24a';
      c.beginPath(); c.arc(19, -4, 8.5, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#241811'; c.beginPath(); c.arc(21, -6, 1.8, 0, Math.PI * 2); c.arc(25, -3, 2.2, 0, Math.PI * 2); c.fill();
      break;
    }
    case 'rhino': {
      c.fillStyle = '#73767d';
      c.fillRect(-16, 6, 6, 15); c.fillRect(-4, 6, 6, 15); c.fillRect(8, 6, 6, 15);
      c.beginPath(); c.ellipse(0, 0, 22, 13, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(21, -2, 11, 8, 0.2, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#d9cfbe';
      c.beginPath(); c.moveTo(28, -5); c.lineTo(35, -17); c.lineTo(32, -2); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(24, -7); c.lineTo(27, -14); c.lineTo(28, -5); c.closePath(); c.fill();
      c.fillStyle = '#181c24'; c.beginPath(); c.arc(23, -4, 1.8, 0, Math.PI * 2); c.fill();
      break;
    }
    case 'warthog': {
      c.fillStyle = '#7d6252';
      c.fillRect(-11, 5, 3.5, 13); c.fillRect(6, 5, 3.5, 13);
      c.beginPath(); c.ellipse(0, 1, 15, 9, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(15, -2, 8, 6.5, 0.2, 0, Math.PI * 2); c.fill();
      // Upright antenna tail!
      c.strokeStyle = '#523e33'; c.lineWidth = 2.2;
      c.beginPath(); c.moveTo(-14, 0); c.lineTo(-16, -15); c.stroke();
      c.strokeStyle = '#fff5db'; c.lineWidth = 2.4;
      c.beginPath(); c.arc(20, -2, 5, 0.2, 2.2); c.stroke();
      break;
    }
    case 'leopard': {
      c.fillStyle = '#f0b84f';
      c.strokeStyle = '#f0b84f'; c.lineWidth = 4; c.lineCap = 'round';
      c.beginPath(); c.moveTo(-16, 2); c.quadraticCurveTo(-28, 10, -24, -4); c.stroke();
      c.fillRect(-12, 5, 4, 15); c.fillRect(8, 5, 4, 15);
      c.beginPath(); c.ellipse(0, 1, 18, 9, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(17, -6, 7.5, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#332214';
      for (const [sx, sy] of [[-8, 0], [-2, -3], [4, 2], [9, -2], [-4, 4]]) { c.beginPath(); c.arc(sx, sy, 2.1, 0, Math.PI * 2); c.fill(); }
      c.fillStyle = '#ffe56b'; c.beginPath(); c.arc(19, -7, 1.8, 0, Math.PI * 2); c.fill();
      break;
    }
    case 'pangolin': {
      c.fillStyle = '#9c7853';
      c.beginPath(); c.ellipse(-2, 4, 18, 9, -0.1, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.moveTo(-16, 4); c.lineTo(-32, 10); c.lineTo(-14, 11); c.closePath(); c.fill();
      c.beginPath(); c.ellipse(16, 6, 7, 4, 0.2, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#5c4128'; c.lineWidth = 1.4;
      for (let x = -14; x <= 10; x += 5) { c.beginPath(); c.arc(x, 4, 4, -1.2, 1.2); c.stroke(); }
      break;
    }
    case 'bushbaby': {
      c.fillStyle = '#b5aebf';
      c.beginPath(); c.ellipse(-10, 4, 12, 4, -0.4, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(0, 2, 8, 10, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(2, -10, 7.5, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(-4, -18, 4, 6, -0.3, 0, Math.PI * 2); c.ellipse(8, -18, 4, 6, 0.3, 0, Math.PI * 2); c.fill();
      // Giant glowing night-vision eyes
      c.fillStyle = '#ffe87a'; c.beginPath(); c.arc(-1, -10, 3.2, 0, Math.PI * 2); c.arc(5, -10, 3.2, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#181424'; c.beginPath(); c.arc(-1, -10, 1.7, 0, Math.PI * 2); c.arc(5, -10, 1.7, 0, Math.PI * 2); c.fill();
      break;
    }
    case 'cheetah': {
      c.fillStyle = '#f5c764';
      c.fillRect(-13, 5, 3.5, 17); c.fillRect(-6, 5, 3.5, 17); c.fillRect(6, 5, 3.5, 17); c.fillRect(12, 5, 3.5, 17);
      c.beginPath(); c.ellipse(0, 0, 18, 7.5, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(17, -7, 6.5, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#1c1814';
      for (const [sx, sy] of [[-10, 0], [-4, -2], [2, 1], [8, -2], [-1, 3]]) { c.beginPath(); c.arc(sx, sy, 1.6, 0, Math.PI * 2); c.fill(); }
      c.fillRect(19, -7, 1.6, 5); // tear stripe
      break;
    }
    case 'meerkat': {
      c.fillStyle = '#d4aa78';
      c.beginPath(); c.ellipse(0, 2, 6.5, 14, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(1, -13, 5.5, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#5e442c';
      c.fillRect(-5, -2, 10, 2); c.fillRect(-5, 3, 10, 2); c.fillRect(-5, 8, 10, 2);
      c.beginPath(); c.arc(-1, -13, 2, 0, Math.PI * 2); c.arc(3.5, -13, 2, 0, Math.PI * 2); c.fill();
      break;
    }
    case 'crane': {
      c.strokeStyle = '#333'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(-2, 4); c.lineTo(-3, 22); c.moveTo(2, 4); c.lineTo(4, 22); c.stroke();
      c.fillStyle = '#8b99a6';
      c.beginPath(); c.ellipse(0, -1, 13, 8, -0.15, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#8b99a6'; c.lineWidth = 3.5;
      c.beginPath(); c.moveTo(9, -3); c.lineTo(13, -18); c.stroke();
      c.fillStyle = '#20242c'; c.beginPath(); c.arc(13, -20, 4.5, 0, Math.PI * 2); c.fill();
      // Golden starburst crown!
      c.strokeStyle = '#ffd24d'; c.lineWidth = 1.6;
      for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(12, -23); c.lineTo(12 + i * 2.4, -30); c.stroke(); }
      break;
    }
  }
  c.restore();
}
