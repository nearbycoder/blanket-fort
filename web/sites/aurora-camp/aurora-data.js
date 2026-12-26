// 18 real aurora & polar-night science facts + 4 Arctic wildlife visitors.

export const FACTS = [
  { id: 'f01', title: 'What Starts an Aurora?', body: 'Every aurora begins on the Sun! Streams of tiny electrified particles called the solar wind race across space for two or three days until they meet Earth.' },
  { id: 'f02', title: 'Earth’s Invisible Shield', body: 'Earth acts like a giant bar magnet. Its magnetic field guides solar-wind particles down into glowing rings around the North and South Poles!' },
  { id: 'f03', title: 'Why Emerald Green Shines Brightest', body: 'About 100 to 150 kilometres high, solar particles bump into oxygen atoms, making them glow vivid emerald green—the most common aurora colour!' },
  { id: 'f04', title: 'Rare Crimson Red at the Top', body: 'Way up above 220 kilometres, oxygen atoms are spread far apart. When bumped gently up there, they glow a rare, dreamy ruby-red!' },
  { id: 'f05', title: 'Violet & Pink Fringes', body: 'Down near 90 kilometres, fast energetic particles crash into nitrogen molecules, painting shimmering purple, blue and magenta ribbons along the bottom edge.' },
  { id: 'f06', title: 'Aurora Borealis & Australis', body: 'Near the North Pole the lights are called Aurora Borealis (Northern Dawn). Near Antarctica they shimmer at the exact same time as Aurora Australis!' },
  { id: 'f07', title: 'What Is the Kp Index?', body: 'Space-weather scientists measure geomagnetic storms from Kp 0 (calm) to Kp 9 (huge storm!). Above Kp 5, auroras dance much farther south.' },
  { id: 'f08', title: 'Sunspot Cycles', body: 'Every 11 years, the Sun grows extra dark magnetic sunspots and launches big solar storms—giving polar skywatchers extra dazzling shows!' },
  { id: 'f09', title: 'Giant Sky Curtains', body: 'Aurora curtains look close enough to touch, yet their bottom edge hangs ten times higher than passenger aeroplanes fly!' },
  { id: 'f10', title: 'Auroras on Other Planets', body: 'Earth is not alone! Jupiter, Saturn, Uranus and Neptune all wear shimmering auroras—Jupiter’s glowing ultraviolet rings are bigger than our whole planet!' },
  { id: 'f11', title: 'Polar Night', body: 'High above the Arctic Circle in midwinter, the Sun stays tucked below the horizon for weeks. Yet twilight blue glow, starlight, snow and auroras keep the sky bright!' },
  { id: 'f12', title: 'Midnight Sun', body: 'In Arctic summer, the opposite happens—the tilted Earth keeps the Sun circling above the horizon all night long without ever setting!' },
  { id: 'f13', title: 'Why Snow Lanterns Glow', body: 'Packed snow is full of tiny trapped air pockets, making it a warm insulating blanket—and allowing candlelight inside a snow lantern to shine softly through!' },
  { id: 'f14', title: 'Reindeer Eyes Change Colour!', body: 'In summer, Arctic reindeer eyes reflect golden light. In polar winter, they turn deep sapphire blue so they can see 1,000 times better in the dark—and even spot UV light!' },
  { id: 'f15', title: 'How Crisp Snow Squeaks', body: 'When snow is colder than minus 10 degrees Celsius, ice crystals snap rather than melt underfoot, making boots squeak and crunch!' },
  { id: 'f16', title: 'Arctic Fox Winter Coats', body: 'An Arctic fox’s fluffy white winter fur is one of the warmest coats on Earth—it can curl its bushy tail around its nose and nap happily at minus 40 degrees!' },
  { id: 'f17', title: 'Polar Bear Secret Skin', body: 'Polar bear hairs are actually clear, hollow tubes that bounce sunlight to look white—and underneath, their skin is charcoal black to soak up warmth!' },
  { id: 'f18', title: 'Stargazing From Space', body: 'Astronauts aboard the International Space Station sometimes fly right alongside the upper red glow of the aurora and watch emerald ribbons dancing below!' },
];

export const WILDLIFE = [
  {
    id: 'reindeer',
    name: 'Arctic Reindeer',
    sfx: 'felt-step',
    fact: 'Both male and female reindeer grow antlers, and their wide snowshoe hooves click as they walk through snowy forests!',
    yFrac: 0.77,
    draw(c, t, dir) {
      c.save(); c.scale(dir, 1);
      const step = Math.sin(t * 4) * 3;
      // Legs
      c.strokeStyle = '#5e4c3e'; c.lineWidth = 3.5; c.lineCap = 'round';
      c.beginPath();
      c.moveTo(-14, 10); c.lineTo(-15 + step, 28);
      c.moveTo(-6, 10); c.lineTo(-5 - step, 28);
      c.moveTo(10, 10); c.lineTo(12 - step, 28);
      c.moveTo(16, 10); c.lineTo(18 + step, 28);
      c.stroke();
      // Body & fluffy winter neck
      c.fillStyle = '#8a7462';
      c.beginPath(); c.ellipse(0, 4, 22, 12, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#e8dfd6';
      c.beginPath(); c.ellipse(16, -2, 10, 11, 0.3, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(-21, 1, 5, 0, Math.PI * 2); c.fill();
      // Head
      c.fillStyle = '#7c6656';
      c.beginPath(); c.ellipse(25, -13, 9, 6, 0.2, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#141824'; c.beginPath(); c.arc(28, -14, 1.8, 0, Math.PI * 2); c.fill();
      // Antlers
      c.strokeStyle = '#d4c2a8'; c.lineWidth = 2.6;
      c.beginPath();
      c.moveTo(21, -18); c.quadraticCurveTo(16, -34, 26, -38);
      c.moveTo(19, -27); c.lineTo(29, -29);
      c.moveTo(22, -18); c.quadraticCurveTo(10, -30, 14, -36);
      c.stroke();
      c.restore();
    },
  },
  {
    id: 'snowy-owl',
    name: 'Snowy Owl',
    sfx: 'owl',
    fact: 'Snowy Owls glide silently across the polar twilight on wide white wings, searching for lemmings under the snow!',
    yFrac: 0.44,
    draw(c, t, dir) {
      c.save(); c.scale(dir, 1);
      const wing = Math.sin(t * 5) * 10;
      // Gliding white wings
      c.fillStyle = '#f2f7fc';
      c.beginPath();
      c.moveTo(-4, 0); c.quadraticCurveTo(-24, -14 + wing, -36, -2 + wing); c.quadraticCurveTo(-18, 8, -4, 4); c.fill();
      c.beginPath();
      c.moveTo(4, 0); c.quadraticCurveTo(24, -14 + wing, 36, -2 + wing); c.quadraticCurveTo(18, 8, 4, 4); c.fill();
      // Body & round head
      c.fillStyle = '#ffffff';
      c.beginPath(); c.ellipse(0, 2, 11, 13, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(0, -10, 8.5, 0, Math.PI * 2); c.fill();
      // Golden eyes
      c.fillStyle = '#ffd648';
      c.beginPath(); c.arc(-3.2, -10, 2.5, 0, Math.PI * 2); c.arc(3.2, -10, 2.5, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#141824';
      c.beginPath(); c.arc(-3.2, -10, 1.2, 0, Math.PI * 2); c.arc(3.2, -10, 1.2, 0, Math.PI * 2); c.fill();
      c.restore();
    },
  },
  {
    id: 'arctic-fox',
    name: 'Arctic Fox',
    sfx: 'sparkle',
    fact: 'With furry paw pads and a snow-white coat, the Arctic Fox listens through deep snow and hops right through drifts!',
    yFrac: 0.81,
    draw(c, t, dir) {
      c.save(); c.scale(dir, 1);
      const hop = Math.abs(Math.sin(t * 4.5)) * 3;
      c.translate(0, -hop);
      // Bushy snow tail
      c.fillStyle = '#eef6ff';
      c.beginPath(); c.ellipse(-18, 3, 13, 6.5, -0.35, 0, Math.PI * 2); c.fill();
      // Body
      c.fillStyle = '#ffffff';
      c.beginPath(); c.ellipse(0, 4, 14, 8.5, 0, 0, Math.PI * 2); c.fill();
      // Legs
      c.strokeStyle = '#d4e2f0'; c.lineWidth = 3; c.lineCap = 'round';
      c.beginPath(); c.moveTo(-8, 10); c.lineTo(-9, 19); c.moveTo(8, 10); c.lineTo(10, 19); c.stroke();
      // Head & ears
      c.fillStyle = '#ffffff';
      c.beginPath(); c.arc(13, -3, 7.5, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.moveTo(9, -8); c.lineTo(11, -16); c.lineTo(15, -9); c.fill();
      c.beginPath(); c.moveTo(14, -9); c.lineTo(18, -16); c.lineTo(20, -7); c.fill();
      c.fillStyle = '#181e2c';
      c.beginPath(); c.arc(16, -4, 1.6, 0, Math.PI * 2); c.arc(21, -2, 1.8, 0, Math.PI * 2); c.fill();
      c.restore();
    },
  },
  {
    id: 'polar-bear',
    name: 'Polar Bear',
    sfx: 'felt-step',
    fact: 'Polar Bears are champion swimmers with giant paddle paws and can smell a tasty snack from kilometres across the ice!',
    yFrac: 0.78,
    draw(c, t, dir) {
      c.save(); c.scale(dir, 1);
      const step = Math.sin(t * 3) * 3;
      c.fillStyle = '#e8f0f8';
      c.beginPath(); c.roundRect(-22 + step, 6, 10, 18, 4); c.roundRect(-8 - step, 6, 10, 18, 4);
      c.roundRect(8 - step, 6, 10, 18, 4); c.roundRect(18 + step, 6, 10, 18, 4); c.fill();
      c.fillStyle = '#ffffff';
      c.beginPath(); c.ellipse(0, 0, 26, 15, 0, 0, Math.PI * 2); c.fill();
      // Neck & head
      c.beginPath(); c.ellipse(26, -6, 11, 8.5, 0.12, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(21, -14, 3.8, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#181e2c';
      c.beginPath(); c.arc(29, -8, 1.8, 0, Math.PI * 2); c.arc(36, -5, 2.2, 0, Math.PI * 2); c.fill();
      c.restore();
    },
  },
];
