// 36 real birds with distinct procedural artwork, valid SFX calls, foods & facts.

export const FOODS = [
  { id: 'seeds', label: 'Seeds', color: '#e6c478' },
  { id: 'berries', label: 'Berries', color: '#d84458' },
  { id: 'suet', label: 'Suet', color: '#f2e0b6' },
  { id: 'mealworms', label: 'Mealworms', color: '#c9883a' },
  { id: 'apples', label: 'Apples', color: '#78b848' },
  { id: 'nectar', label: 'Nectar', color: '#f282a8' },
];

export const GROUPS = ['All', 'Garden', 'Woodland', 'Pond & Coast', 'World Visitors'];

export const BIRDS = [
  // GARDEN (12)
  { id: 'robin', name: 'European Robin', group: 'Garden', foods: ['mealworms', 'seeds'], spot: 'ground', shape: 'plump', call: ['bird', 1.28], behave: 'bobs', col: ['#8c6446', '#e6582c', '#6e4d34', '#f2e6d4', '#382a20'], fact: 'Robins sing even in the middle of winter to tell other robins which cosy garden patch belongs to them!' },
  { id: 'blue-tit', name: 'Blue Tit', group: 'Garden', foods: ['suet', 'seeds'], spot: 'feeder', shape: 'plump', call: ['bird', 1.48], behave: 'pecks', col: ['#3c8cd8', '#f5dc48', '#529a54', '#ffffff', '#2c3244'], fact: 'Acrobatic Blue Tits love hanging upside down from twigs and feeders while hunting for tasty treats.' },
  { id: 'great-tit', name: 'Great Tit', group: 'Garden', foods: ['seeds', 'suet'], spot: 'feeder', shape: 'plump', call: ['bird', 1.15], behave: 'pecks', col: ['#262c38', '#f2d644', '#6c8c58', '#ffffff', '#262c38'], fact: 'Listen for a squeaky "teacher-teacher!" call — that is the Great Tit singing from the garden branches.' },
  { id: 'wren', name: 'Eurasian Wren', group: 'Garden', foods: ['mealworms', 'suet'], spot: 'ground', shape: 'wren', call: ['bird', 1.62], behave: 'bobs', col: ['#8c5c3a', '#b6865e', '#6c4228', '#d4b494', '#3a281c'], fact: 'Tiny as a ping-pong ball, the Wren has a voice ten times louder for its size than a cockerel!' },
  { id: 'goldfinch', name: 'European Goldfinch', group: 'Garden', foods: ['seeds'], spot: 'feeder', shape: 'slim', call: ['bird', 1.42], behave: 'sings', col: ['#d9382e', '#f4d43a', '#24262c', '#f6efe4', '#e0bfa0'], fact: 'A flock of bright-faced Goldfinches is called a "charm" — they love plucking thistle seeds.' },
  { id: 'blackbird', name: 'Eurasian Blackbird', group: 'Garden', foods: ['apples', 'berries', 'mealworms'], spot: 'ground', shape: 'slim', call: ['bird', 0.88], behave: 'bobs', col: ['#24262e', '#2c2f38', '#1c1e24', '#363a44', '#f2a824'], fact: 'Blackbirds tilt their heads to listen and look for earthworms wiggling under damp garden grass.' },
  { id: 'song-thrush', name: 'Song Thrush', group: 'Garden', foods: ['berries', 'mealworms', 'apples'], spot: 'ground', shape: 'slim', call: ['bird', 0.96], behave: 'bobs', col: ['#8c6c4a', '#efe2c8', '#6e5236', '#f4ead6', '#4a3824'], fact: 'Song Thrushes use a favourite flat stone as an "anvil" to tap open crunchy snail shells!' },
  { id: 'sparrow', name: 'House Sparrow', group: 'Garden', foods: ['seeds', 'mealworms'], spot: 'feeder', shape: 'plump', call: ['bird', 1.2], behave: 'pecks', col: ['#7a5a42', '#d2c2ae', '#9c6a42', '#e8dfd4', '#382c24'], fact: 'House Sparrows love taking dust baths in dry garden soil to keep their feathers tidy and clean.' },
  { id: 'chaffinch', name: 'Chaffinch', group: 'Garden', foods: ['seeds', 'berries'], spot: 'ground', shape: 'plump', call: ['bird', 1.12], behave: 'sings', col: ['#5e7898', '#d87a68', '#3c3a40', '#ffffff', '#5e6a7c'], fact: 'Chaffinches weave moss and spider silk around their nests so they blend right into tree bark.' },
  { id: 'bullfinch', name: 'Eurasian Bullfinch', group: 'Garden', foods: ['berries', 'seeds', 'apples'], spot: 'branch', shape: 'plump', call: ['bird', 0.92], behave: 'sings', col: ['#24262e', '#e4626e', '#7e8894', '#ffffff', '#22242a'], fact: 'Shy Bullfinches have plump coral-pink chests and whistle soft, gentle flute notes in hedgerows.' },
  { id: 'long-tailed-tit', name: 'Long-tailed Tit', group: 'Garden', foods: ['suet', 'seeds'], spot: 'feeder', shape: 'longtail', call: ['squeak', 1.35], behave: 'pecks', col: ['#f4e4e8', '#f2b8c4', '#3a343c', '#ffffff', '#242228'], fact: 'These fluffy pink-and-white lollipop birds huddle side-by-side in a row on chilly nights to stay warm!' },
  { id: 'dunnock', name: 'Dunnock', group: 'Garden', foods: ['seeds', 'mealworms'], spot: 'ground', shape: 'slim', call: ['bird', 1.32], behave: 'bobs', col: ['#6e7a86', '#8a6646', '#664a34', '#aeb8c2', '#2c2622'], fact: 'Quiet Dunnocks shuffle softly under garden hedges like tiny feathered mice looking for dropped seeds.' },

  // WOODLAND (10)
  { id: 'woodpecker', name: 'Great Spotted Woodpecker', group: 'Woodland', foods: ['suet', 'mealworms'], spot: 'branch', shape: 'woodpecker', call: ['tap', 1.15], behave: 'drums', col: ['#24262c', '#ffffff', '#24262c', '#e03e38', '#444a54'], fact: 'A woodpecker drums on hollow branches up to 20 times a second—its spongy skull cushions every tap!' },
  { id: 'jay', name: 'Eurasian Jay', group: 'Woodland', foods: ['seeds', 'apples', 'berries'], spot: 'branch', shape: 'crest', call: ['bird', 0.72], behave: 'bobs', col: ['#c8987c', '#e2bba4', '#4aa4e6', '#ffffff', '#2a2422'], fact: 'Jays bury thousands of acorns every autumn—and the forgotten ones sprout into brand-new oak trees!' },
  { id: 'barn-owl', name: 'Barn Owl', group: 'Woodland', foods: ['mealworms', 'suet'], spot: 'branch', shape: 'owl', call: ['owl', 1.05], behave: 'bobs', col: ['#e2b468', '#fff8ec', '#c9944c', '#ffffff', '#4a3a2c'], fact: 'A Barn Owl’s heart-shaped face funnels tiny sounds to its ears, and its velvety feathers make its flight silent.' },
  { id: 'tawny-owl', name: 'Tawny Owl', group: 'Woodland', foods: ['mealworms', 'suet'], spot: 'branch', shape: 'owl', call: ['owl', 0.84], behave: 'bobs', col: ['#8a5c3c', '#c8a682', '#6e462c', '#e6d2b8', '#3c2c20'], fact: 'That classic woodland "twit-twoo" is actually a duet—one owl calls "ke-wick" and another answers "hoo-hoo"!' },
  { id: 'nuthatch', name: 'Eurasian Nuthatch', group: 'Woodland', foods: ['seeds', 'suet'], spot: 'branch', shape: 'slim', call: ['bird', 1.18], behave: 'pecks', col: ['#5e8cb8', '#e8a268', '#4c749c', '#f4e6d2', '#2c3440'], fact: 'Nuthatches are the only woodland birds that can walk head-first straight down a tree trunk!' },
  { id: 'goldcrest', name: 'Goldcrest', group: 'Woodland', foods: ['suet', 'mealworms'], spot: 'branch', shape: 'plump', call: ['bird', 1.72], behave: 'pecks', col: ['#7c9652', '#f4d432', '#647c42', '#e4e8d2', '#2c3024'], fact: 'Europe’s smallest bird weighs no more than a single coin—yet it wears a bright golden stripe on its crown!' },
  { id: 'waxwing', name: 'Bohemian Waxwing', group: 'Woodland', foods: ['berries', 'apples'], spot: 'branch', shape: 'crest', call: ['chime', 1.35], behave: 'sings', col: ['#c49a7c', '#d8b498', '#3c3a44', '#f2d43a', '#26242a'], fact: 'Waxwings have silky punk crests and shiny red wing tips that look like drops of sealing wax!' },
  { id: 'magpie', name: 'Eurasian Magpie', group: 'Woodland', foods: ['apples', 'mealworms', 'berries'], spot: 'branch', shape: 'longtail', call: ['bird', 0.76], behave: 'bobs', col: ['#1c2434', '#ffffff', '#286478', '#ffffff', '#222630'], fact: 'Clever Magpies are among the very few animals on Earth that can recognise themselves in a mirror!' },
  { id: 'cardinal', name: 'Northern Cardinal', group: 'Woodland', foods: ['seeds', 'berries'], spot: 'branch', shape: 'crest', call: ['bird', 1.16], behave: 'sings', col: ['#d93232', '#e84444', '#b42428', '#222228', '#f2822e'], fact: 'Northern Cardinals get their dazzling crimson feathers from natural red pigments in berries and seeds.' },
  { id: 'blue-jay', name: 'Blue Jay', group: 'Woodland', foods: ['seeds', 'apples'], spot: 'branch', shape: 'crest', call: ['bird', 0.85], behave: 'bobs', col: ['#3478d4', '#eef4fa', '#285ca8', '#ffffff', '#262c38'], fact: 'Blue Jay feathers aren’t actually painted blue—tiny air pockets scatter sunlight to make blue glow!' },

  // POND & COAST (8)
  { id: 'kingfisher', name: 'Common Kingfisher', group: 'Pond & Coast', foods: ['mealworms', 'berries'], spot: 'pond', shape: 'kingfisher', call: ['bird', 1.55], behave: 'dives', col: ['#1c9ad8', '#f07828', '#1478b4', '#ffffff', '#282c34'], fact: 'A Kingfisher hovers over clear ponds like a jewel, then plunges straight underwater to catch minnows!' },
  { id: 'heron', name: 'Grey Heron', group: 'Pond & Coast', foods: ['mealworms'], spot: 'pond', shape: 'wader', call: ['duck', 0.68], behave: 'wades', col: ['#8c9aa8', '#dfe6ee', '#5e6c7c', '#2c3440', '#e6b84a'], fact: 'Grey Herons stand frozen like tall garden statues beside the reeds while waiting patiently for fish.' },
  { id: 'puffin', name: 'Atlantic Puffin', group: 'Pond & Coast', foods: ['mealworms', 'berries'], spot: 'pond', shape: 'puffin', call: ['duck', 0.92], behave: 'bobs', col: ['#22262e', '#ffffff', '#1c2028', '#f2642c', '#f4d23a'], fact: 'Known as "sea parrots", Puffins can carry over a dozen shiny little fish crosswise in their beak at once!' },
  { id: 'swallow', name: 'Barn Swallow', group: 'Pond & Coast', foods: ['mealworms', 'nectar'], spot: 'hover', shape: 'swallow', call: ['bird', 1.44], behave: 'glides', col: ['#244678', '#c84232', '#1c365e', '#f8efe0', '#24262e'], fact: 'Barn Swallows fly over 9,000 kilometres each year and even scoop sips of pond water while swooping!' },
  { id: 'mallard', name: 'Mallard Duck', group: 'Pond & Coast', foods: ['seeds', 'apples'], spot: 'pond', shape: 'duck', call: ['duck', 1.04], behave: 'wades', col: ['#1d7a4c', '#b49a80', '#6c5a4c', '#4a78c4', '#f2c834'], fact: 'Water rolls right off a Mallard’s back because it spreads a natural waterproof oil over its feathers.' },
  { id: 'swan', name: 'Mute Swan', group: 'Pond & Coast', foods: ['seeds', 'apples'], spot: 'pond', shape: 'swan', call: ['duck', 0.74], behave: 'wades', col: ['#ffffff', '#f6f8fc', '#e8eef6', '#1e2028', '#f08228'], fact: 'A Mute Swan has over 25,000 feathers—and baby cygnets sometimes hitch cosy rides right on their parents’ backs!' },
  { id: 'wagtail', name: 'Pied Wagtail', group: 'Pond & Coast', foods: ['mealworms', 'seeds'], spot: 'ground', shape: 'longtail', call: ['bird', 1.38], behave: 'bobs', col: ['#22262e', '#ffffff', '#363c46', '#ffffff', '#22262e'], fact: 'Pied Wagtails dart across puddles and bounce their long black-and-white tails up and down nonstop!' },
  { id: 'moorhen', name: 'Moorhen', group: 'Pond & Coast', foods: ['seeds', 'berries', 'apples'], spot: 'pond', shape: 'duck', call: ['duck', 1.24], behave: 'wades', col: ['#282c34', '#3a404c', '#4c463c', '#ffffff', '#e03a2e'], fact: 'Moorhens have extra-long green toes so they can stroll lightly right across floating lily pads!' },

  // WORLD VISITORS (6)
  { id: 'flamingo', name: 'Greater Flamingo', group: 'World Visitors', foods: ['nectar', 'berries'], spot: 'pond', shape: 'flamingo', call: ['duck', 0.82], behave: 'wades', col: ['#f47aa6', '#ff9ec2', '#e05888', '#ffffff', '#26242a'], fact: 'Flamingos are born grey! They turn bright pink from eating tiny algae and brine shrimp—and often nap on one leg.' },
  { id: 'hummingbird', name: 'Ruby-throated Hummingbird', group: 'World Visitors', foods: ['nectar'], spot: 'hover', shape: 'humming', call: ['squeak', 1.65], behave: 'hovers', col: ['#2aa858', '#e6364c', '#228448', '#f2f6f0', '#24262c'], fact: 'Hummingbirds flap their wings 50 times every second and are the only birds able to fly straight backwards!' },
  { id: 'toucan', name: 'Toco Toucan', group: 'World Visitors', foods: ['apples', 'berries', 'nectar'], spot: 'branch', shape: 'toucan', call: ['bird', 0.68], behave: 'bobs', col: ['#1e2026', '#fff6dc', '#242830', '#f6a828', '#ff6428'], fact: 'A Toucan’s huge rainbow bill is hollow like honeycomb—light as a feather and great for cooling down in the sun!' },
  { id: 'kiwi', name: 'Brown Kiwi', group: 'World Visitors', foods: ['mealworms', 'berries', 'apples'], spot: 'ground', shape: 'kiwi', call: ['squeak', 0.9], behave: 'bobs', col: ['#7c5838', '#9c724c', '#644428', '#b88e64', '#d8ba8c'], fact: 'Flightless Kiwis from New Zealand have hair-like feathers and nostrils right at the tip of their long sniffing beak!' },
  { id: 'snowy-owl', name: 'Snowy Owl', group: 'World Visitors', foods: ['suet', 'mealworms'], spot: 'branch', shape: 'owl', call: ['owl', 0.94], behave: 'bobs', col: ['#ffffff', '#f2f6fa', '#dce4ee', '#323844', '#f4c832'], fact: 'Unlike most owls, Snowy Owls hunt in bright Arctic daylight and have thick feathery boots right down to their toes!' },
  { id: 'quetzal', name: 'Resplendent Quetzal', group: 'World Visitors', foods: ['berries', 'apples', 'nectar'], spot: 'branch', shape: 'quetzal', call: ['chime', 1.1], behave: 'sings', col: ['#1eb874', '#e03648', '#14905c', '#54f0aa', '#f2c834'], fact: 'Living in misty mountain cloud forests, Quetzals grow shimmering emerald tail ribbons longer than their own bodies!' },
];

export const BIRD_BY_ID = Object.fromEntries(BIRDS.map((b) => [b.id, b]));

export function drawBird(c, b, t = 0, { dir = 1, active = false } = {}) {
  const [head, belly, wing, mark, beak] = b.col;
  const bob = b.behave === 'bobs' || b.behave === 'pecks' ? Math.sin(t * 5) * 2.5 : 0;
  const flap = Math.sin(t * (b.shape === 'humming' ? 38 : 12));

  c.save();
  c.scale(dir, 1);

  if (b.shape === 'owl') {
    // Perched owl with big round face disc
    c.fillStyle = head;
    c.beginPath(); c.ellipse(0, 4, 18, 22, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = belly;
    c.beginPath(); c.ellipse(0, 8, 12, 15, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = wing;
    c.beginPath(); c.ellipse(-13, 6, 7, 15, 0.2, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(13, 6, 7, 15, -0.2, 0, Math.PI * 2); c.fill();
    c.fillStyle = head;
    c.beginPath(); c.arc(0, -14, 14, 0, Math.PI * 2); c.fill();
    c.fillStyle = mark;
    c.beginPath(); c.arc(-5, -14, 6.5, 0, Math.PI * 2); c.arc(5, -14, 6.5, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#181c28';
    c.beginPath(); c.arc(-5, -14, 2.7, 0, Math.PI * 2); c.arc(5, -14, 2.7, 0, Math.PI * 2); c.fill();
    c.fillStyle = beak;
    c.beginPath(); c.moveTo(-3, -10); c.lineTo(3, -10); c.lineTo(0, -4); c.closePath(); c.fill();
  } else if (b.shape === 'flamingo' || b.shape === 'wader') {
    const isFlam = b.shape === 'flamingo';
    // Long stilt legs
    c.strokeStyle = isFlam ? '#e86a94' : '#586270';
    c.lineWidth = 2.6;
    c.beginPath();
    c.moveTo(-2, 10); c.lineTo(-2, 34);
    c.moveTo(4, 10); c.lineTo(isFlam ? -4 : 8, isFlam ? 23 : 34);
    c.stroke();
    // Body
    c.fillStyle = head;
    c.beginPath(); c.ellipse(0, 4, 18, 11, -0.1, 0, Math.PI * 2); c.fill();
    c.fillStyle = wing;
    c.beginPath(); c.ellipse(-4, 5, 13, 7, -0.15, 0, Math.PI * 2); c.fill();
    // S-curved neck
    c.strokeStyle = head;
    c.lineWidth = 5;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(12, 0);
    c.bezierCurveTo(22, -10, 8, -22, 18, -28 + bob * 0.4);
    c.stroke();
    c.fillStyle = head;
    c.beginPath(); c.arc(19, -28 + bob * 0.4, 6, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#181c28';
    c.beginPath(); c.arc(21, -29 + bob * 0.4, 1.5, 0, Math.PI * 2); c.fill();
    c.fillStyle = beak;
    c.beginPath();
    if (isFlam) {
      c.moveTo(24, -29 + bob * 0.4); c.quadraticCurveTo(32, -26 + bob * 0.4, 28, -19 + bob * 0.4); c.lineTo(23, -24 + bob * 0.4);
    } else {
      c.moveTo(24, -30 + bob * 0.4); c.lineTo(39, -27 + bob * 0.4); c.lineTo(24, -25 + bob * 0.4);
    }
    c.closePath(); c.fill();
  } else if (b.shape === 'duck' || b.shape === 'swan') {
    const isSwan = b.shape === 'swan';
    c.fillStyle = belly;
    c.beginPath(); c.ellipse(0, 6, isSwan ? 22 : 18, isSwan ? 12 : 10, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = wing;
    c.beginPath(); c.ellipse(-4, 5, 13, 7, -0.1, 0, Math.PI * 2); c.fill();
    if (isSwan) {
      c.strokeStyle = head; c.lineWidth = 6; c.lineCap = 'round';
      c.beginPath(); c.moveTo(14, 3); c.bezierCurveTo(22, -8, 12, -20, 20, -24); c.stroke();
      c.fillStyle = head; c.beginPath(); c.arc(21, -24, 6, 0, Math.PI * 2); c.fill();
      c.fillStyle = beak; c.beginPath(); c.moveTo(26, -26); c.lineTo(35, -22); c.lineTo(26, -21); c.closePath(); c.fill();
      c.fillStyle = '#181c28'; c.beginPath(); c.arc(23, -25, 1.6, 0, Math.PI * 2); c.fill();
    } else {
      c.fillStyle = head;
      c.beginPath(); c.arc(14, -6 + bob * 0.4, 8.5, 0, Math.PI * 2); c.fill();
      c.fillStyle = beak;
      c.beginPath(); c.ellipse(24, -5 + bob * 0.4, 6, 2.8, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#181c28';
      c.beginPath(); c.arc(16, -8 + bob * 0.4, 1.8, 0, Math.PI * 2); c.fill();
    }
  } else if (b.shape === 'humming') {
    const hv = Math.sin(t * 7) * 5;
    c.translate(0, hv);
    // Whirring translucent wings
    c.fillStyle = '#d8f4ff99';
    c.beginPath(); c.ellipse(-4, -8 + flap * 4, 15, 5, -0.6 + flap * 0.4, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(-2, -6 - flap * 4, 13, 4.5, -0.2 - flap * 0.4, 0, Math.PI * 2); c.fill();
    c.fillStyle = head;
    c.beginPath(); c.ellipse(0, 2, 11, 7, -0.25, 0, Math.PI * 2); c.fill();
    c.fillStyle = belly;
    c.beginPath(); c.ellipse(7, 1, 5, 4, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = head;
    c.beginPath(); c.arc(9, -5, 6, 0, Math.PI * 2); c.fill();
    c.strokeStyle = beak; c.lineWidth = 2.2;
    c.beginPath(); c.moveTo(14, -5); c.lineTo(31, -4); c.stroke();
    c.fillStyle = '#181c28'; c.beginPath(); c.arc(11, -6, 1.5, 0, Math.PI * 2); c.fill();
  } else if (b.shape === 'kiwi') {
    c.strokeStyle = '#6c5038'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(-4, 12); c.lineTo(-4, 22); c.moveTo(4, 12); c.lineTo(5, 22); c.stroke();
    c.fillStyle = head;
    c.beginPath(); c.ellipse(-2, 2, 17, 14, -0.15, 0, Math.PI * 2); c.fill();
    c.fillStyle = belly;
    c.beginPath(); c.ellipse(2, 4, 11, 9, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = head;
    c.beginPath(); c.arc(13, -3 + bob * 0.4, 7.5, 0, Math.PI * 2); c.fill();
    c.strokeStyle = beak; c.lineWidth = 3; c.lineCap = 'round';
    c.beginPath(); c.moveTo(19, -2 + bob * 0.4); c.quadraticCurveTo(28, 2 + bob * 0.4, 34, 10 + bob * 0.4); c.stroke();
    c.fillStyle = '#181c28'; c.beginPath(); c.arc(15, -5 + bob * 0.4, 1.7, 0, Math.PI * 2); c.fill();
  } else if (b.shape === 'puffin') {
    c.fillStyle = '#f06428';
    c.fillRect(-6, 16, 5, 5); c.fillRect(3, 16, 5, 5);
    c.fillStyle = head;
    c.beginPath(); c.ellipse(0, 3, 14, 16, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = belly;
    c.beginPath(); c.ellipse(4, 5, 9, 13, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = head;
    c.beginPath(); c.arc(3, -12, 9.5, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#f2f4f8';
    c.beginPath(); c.ellipse(6, -11, 6.5, 6.5, 0, 0, Math.PI * 2); c.fill();
    // Bright striped puffin bill
    c.fillStyle = mark;
    c.beginPath(); c.moveTo(11, -15); c.quadraticCurveTo(25, -13, 24, -6); c.lineTo(11, -7); c.closePath(); c.fill();
    c.fillStyle = beak;
    c.fillRect(13, -14, 3, 7);
    c.fillStyle = '#181c28'; c.beginPath(); c.arc(8, -13, 2, 0, Math.PI * 2); c.fill();
  } else if (b.shape === 'toucan') {
    c.fillStyle = head;
    c.beginPath(); c.ellipse(-2, 4, 15, 16, 0.1, 0, Math.PI * 2); c.fill();
    c.fillStyle = belly;
    c.beginPath(); c.ellipse(5, -2, 8, 10, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = head;
    c.beginPath(); c.arc(4, -12, 9, 0, Math.PI * 2); c.fill();
    // Huge orange-yellow toucan bill!
    c.fillStyle = mark;
    c.beginPath(); c.moveTo(11, -18); c.quadraticCurveTo(36, -18, 36, -6); c.lineTo(11, -7); c.closePath(); c.fill();
    c.fillStyle = '#22242a';
    c.beginPath(); c.arc(34, -10, 3.5, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#3cb4e8'; c.beginPath(); c.arc(8, -13, 3.2, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#181c28'; c.beginPath(); c.arc(8, -13, 1.6, 0, Math.PI * 2); c.fill();
  } else {
    // Songbirds, woodpeckers, kingfishers, swallows, quetzals, wrens
    // Legs (unless hovering swallow)
    if (b.shape !== 'swallow') {
      c.strokeStyle = '#4c3a2c'; c.lineWidth = 2.2;
      c.beginPath(); c.moveTo(-2, 11); c.lineTo(-3, 20); c.moveTo(4, 11); c.lineTo(5, 20); c.stroke();
    }
    // Tail
    c.fillStyle = wing;
    if (b.shape === 'quetzal') {
      c.strokeStyle = mark; c.lineWidth = 4; c.lineCap = 'round';
      c.beginPath(); c.moveTo(-12, 8); c.quadraticCurveTo(-30, 26, -42, 42 + Math.sin(t * 2) * 3); c.stroke();
    } else if (b.shape === 'longtail') {
      c.beginPath(); c.moveTo(-10, 5); c.lineTo(-34, 10); c.lineTo(-32, 14); c.lineTo(-10, 9); c.closePath(); c.fill();
    } else if (b.shape === 'wren') {
      c.beginPath(); c.moveTo(-10, 2); c.lineTo(-22, -14); c.lineTo(-16, -15); c.lineTo(-8, 4); c.closePath(); c.fill();
    } else if (b.shape === 'swallow') {
      c.beginPath(); c.moveTo(-10, 4); c.lineTo(-28, -4); c.lineTo(-20, 5); c.lineTo(-28, 14); c.closePath(); c.fill();
    } else {
      c.beginPath(); c.moveTo(-10, 4); c.lineTo(-24, 10); c.lineTo(-21, 15); c.lineTo(-8, 9); c.closePath(); c.fill();
    }
    // Body
    c.fillStyle = belly;
    c.beginPath(); c.ellipse(0, 4, b.shape === 'plump' ? 14 : 15, b.shape === 'plump' ? 11 : 9.5, -0.1, 0, Math.PI * 2); c.fill();
    // Wing (flaps if gliding/diving)
    c.fillStyle = wing;
    c.save();
    if (b.shape === 'swallow' || active) c.rotate(flap * 0.25);
    c.beginPath(); c.ellipse(-3, 3, 11, 6.5, -0.2, 0, Math.PI * 2); c.fill();
    c.restore();
    // Head
    c.fillStyle = head;
    c.beginPath(); c.arc(9, -6 + bob * 0.5, 8.5, 0, Math.PI * 2); c.fill();
    // Crest
    if (b.shape === 'crest' || b.shape === 'quetzal') {
      c.beginPath(); c.moveTo(4, -12 + bob * 0.5); c.lineTo(-2, -23 + bob * 0.5); c.lineTo(11, -14 + bob * 0.5); c.closePath(); c.fill();
    }
    // Red crown mark on woodpecker
    if (b.shape === 'woodpecker') {
      c.fillStyle = mark;
      c.beginPath(); c.arc(5, -13 + bob * 0.5, 4, 0, Math.PI * 2); c.fill();
    }
    // Beak
    c.fillStyle = beak;
    const beakLen = b.shape === 'kingfisher' ? 16 : b.shape === 'woodpecker' ? 11 : 7;
    c.beginPath();
    c.moveTo(16, -8 + bob * 0.5);
    c.lineTo(16 + beakLen, -5 + bob * 0.5);
    c.lineTo(16, -3 + bob * 0.5);
    c.closePath();
    c.fill();
    // Eye
    c.fillStyle = '#181c28';
    c.beginPath(); c.arc(12, -8 + bob * 0.5, 2, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#fff';
    c.beginPath(); c.arc(12.7, -8.7 + bob * 0.5, 0.7, 0, Math.PI * 2); c.fill();
  }
  c.restore();
}
