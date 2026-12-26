// The Cat Café — 24 unique quirky cats, 18 unlockable café decorations, treats & procedural cat art.

export const TREATS = [
  { id: 'milk', name: 'Warm Milk', color: '#fff8e8', rim: '#f2c879', blurb: 'Steamed milk with a drop of clover honey.' },
  { id: 'tea', name: 'Fish-Biscuit Tea', color: '#d99559', rim: '#82d4a5', blurb: 'Chamomile teacup with a crispy fish biscuit.' },
  { id: 'smoothie', name: 'Berry Smoothie', color: '#ff8cb4', rim: '#a66fe8', blurb: 'Swirled strawberry & blueberry cup.' },
];

export const SPOTS = {
  sunbeam: 'Golden Sunbeam',
  cushion: 'Plush Cushion',
  cattree: 'Cat Tree Perch',
  rug: 'Patchwork Rug',
};

// 24 unique quirky cats!
export const CATS = [
  { id: 'marmalade', name: 'Marmalade', coat: '#f29544', coat2: '#ffd9a8', pat: 'tabby', ears: 'pointy', eyes: '#3e8c4b', acc: 'bowtie', favTreat: 'milk', favSpot: 'sunbeam',
    bio: 'Loafs in every rectangle of sunlight like freshly baked toast.' },
  { id: 'mochi', name: 'Mochi', coat: '#fff7ee', coat2: '#ffd0dc', pat: 'bicolour', ears: 'folded', eyes: '#5c4b8a', acc: 'flower', favTreat: 'smoothie', favSpot: 'cushion',
    bio: 'Round, squishy, and bounces softly when berry smoothies whirr.' },
  { id: 'whiskers', name: 'Captain Whiskers', coat: '#6e7b94', coat2: '#ffffff', pat: 'tuxedo', ears: 'tufted', eyes: '#f0b429', acc: 'crown', favTreat: 'tea', favSpot: 'cattree',
    bio: 'Surveys the entire café from the highest perch like a ship deck.' },
  { id: 'noodle', name: 'Noodle', coat: '#f5d493', coat2: '#a86e42', pat: 'siamese', ears: 'pointy', eyes: '#4da6ff', acc: 'scarf', favTreat: 'milk', favSpot: 'rug',
    bio: 'Stretches twice as long as any cushion she naps upon.' },
  { id: 'biscuit', name: 'Biscuit', coat: '#d99c5f', coat2: '#fff2dc', pat: 'spotted', ears: 'pointy', eyes: '#5d9e54', acc: 'bell', favTreat: 'tea', favSpot: 'sunbeam',
    bio: 'Always hears the fish-biscuit tin open from three rooms away.' },
  { id: 'shadow', name: 'Shadow', coat: '#3c3f52', coat2: '#5a5f78', pat: 'solid', ears: 'pointy', eyes: '#ffd242', acc: 'none', favTreat: 'milk', favSpot: 'cushion',
    bio: 'Purrs like a tiny cosy motorboat whenever brushed behind the ears.' },
  { id: 'muffin', name: 'Muffin', coat: '#f7eee2', coat2: '#e88246', pat: 'calico', ears: 'folded', eyes: '#5a8f69', acc: 'bandana', favTreat: 'smoothie', favSpot: 'cushion',
    bio: 'Kneads every blanket for five full minutes before curling up.' },
  { id: 'pickles', name: 'Pickles', coat: '#9ca89e', coat2: '#dce6de', pat: 'tabby', ears: 'tufted', eyes: '#e6a82e', acc: 'glasses', favTreat: 'tea', favSpot: 'cattree',
    bio: 'Very scholarly; likes sitting on open storybooks.' },

  { id: 'dumpling', name: 'Dumpling', coat: '#fae6c8', coat2: '#d99962', pat: 'bicolour', ears: 'folded', eyes: '#426b4a', acc: 'bell', favTreat: 'milk', favSpot: 'rug',
    bio: 'Tucks all four paws neatly underneath until he looks like a bun.' },
  { id: 'clementine', name: 'Clementine', coat: '#ff8a3d', coat2: '#fff3d6', pat: 'bicolour', ears: 'pointy', eyes: '#449e7c', acc: 'flower', favTreat: 'smoothie', favSpot: 'sunbeam',
    bio: 'Chases sun-motes and sings tiny chirps at feather wands.' },
  { id: 'barnacle', name: 'Barnacle', coat: '#736878', coat2: '#e6dfeb', pat: 'tuxedo', ears: 'tufted', eyes: '#4cb5e6', acc: 'scarf', favTreat: 'tea', favSpot: 'cattree',
    bio: 'Pretends the yarn basket is a stormy sea of colourful waves.' },
  { id: 'cloud', name: 'Cloud', coat: '#ffffff', coat2: '#e6f0ff', pat: 'solid', ears: 'folded', eyes: '#62a8ff', acc: 'bowtie', favTreat: 'milk', favSpot: 'cushion',
    bio: 'So fluffy you can barely tell where the cushion ends and Cloud begins.' },
  { id: 'waffles', name: 'Waffles', coat: '#c98847', coat2: '#f7d8a8', pat: 'tabby', ears: 'pointy', eyes: '#d98a2b', acc: 'bandana', favTreat: 'milk', favSpot: 'sunbeam',
    bio: 'Loves warm milk with extra honey bubbles on her nose.' },
  { id: 'pip', name: 'Pip', coat: '#52495e', coat2: '#fff5e8', pat: 'spotted', ears: 'pointy', eyes: '#78d468', acc: 'bell', favTreat: 'smoothie', favSpot: 'rug',
    bio: 'Smallest pouncer in the café, biggest feather-wand leaps!' },
  { id: 'gingerbread', name: 'Gingerbread', coat: '#b86234', coat2: '#ffe4c4', pat: 'tabby', ears: 'tufted', eyes: '#f2b830', acc: 'bowtie', favTreat: 'tea', favSpot: 'cushion',
    bio: 'Smells faintly of cinnamon and loves afternoon tea time.' },
  { id: 'licorice', name: 'Licorice', coat: '#2b2d3b', coat2: '#ffffff', pat: 'tuxedo', ears: 'pointy', eyes: '#6cd98c', acc: 'glasses', favTreat: 'tea', favSpot: 'cattree',
    bio: 'Polite gentleman who taps his paw twice before sipping tea.' },

  { id: 'pudding', name: 'Pudding', coat: '#f2d3a8', coat2: '#8a5838', pat: 'siamese', ears: 'folded', eyes: '#4ca6ff', acc: 'crown', favTreat: 'smoothie', favSpot: 'cushion',
    bio: 'Believes every velvet pillow in the world belongs to her.' },
  { id: 'peaches', name: 'Peaches', coat: '#ffad7d', coat2: '#fff6eb', pat: 'calico', ears: 'pointy', eyes: '#4a9e62', acc: 'flower', favTreat: 'smoothie', favSpot: 'sunbeam',
    bio: 'Rolls onto her back for gentle tummy brushes.' },
  { id: 'sprout', name: 'Sprout', coat: '#8a917d', coat2: '#e8edd8', pat: 'spotted', ears: 'tufted', eyes: '#72c94b', acc: 'bandana', favTreat: 'tea', favSpot: 'rug',
    bio: 'Always sniffs the hanging ferns and potted monstera leaves.' },
  { id: 'domino', name: 'Domino', coat: '#ffffff', coat2: '#333647', pat: 'spotted', ears: 'pointy', eyes: '#f0b835', acc: 'bowtie', favTreat: 'milk', favSpot: 'rug',
    bio: 'Has neat black spots shaped just like tiny dice pips.' },
  { id: 'clover', name: 'Clover', coat: '#c4a68b', coat2: '#fff8ed', pat: 'bicolour', ears: 'folded', eyes: '#3eb874', acc: 'flower', favTreat: 'milk', favSpot: 'sunbeam',
    bio: 'Brings good luck and extra-loud purrs wherever she wanders.' },
  { id: 'cinnamon', name: 'Cinnamon', coat: '#c96f42', coat2: '#ffd9b8', pat: 'calico', ears: 'pointy', eyes: '#e69b2e', acc: 'scarf', favTreat: 'tea', favSpot: 'cattree',
    bio: 'Curled tail swishes like a little metronome while waiting for tea.' },
  { id: 'starlight', name: 'Starlight', coat: '#5f6794', coat2: '#d9e0ff', pat: 'siamese', ears: 'tufted', eyes: '#ffe066', acc: 'crown', favTreat: 'smoothie', favSpot: 'cattree',
    bio: 'Eyes shimmer like twilight lanterns when fairy lights glow.' },
  { id: 'turnip', name: 'Turnip', coat: '#e6b8c4', coat2: '#fff7fa', pat: 'bicolour', ears: 'folded', eyes: '#5b8f6e', acc: 'bell', favTreat: 'milk', favSpot: 'cushion',
    bio: 'Plump, rosy, and happiest when tucked beside a yarn basket.' },
];

// 18 unlockable café decorations!
export const DECORATIONS = [
  { id: 'cattree', name: 'Tall Cat Tree', cost: 0, blurb: 'Cosy climbing tower with a soft top perch.' },
  { id: 'cushion', name: 'Velvet Cushion', cost: 0, blurb: 'Plush berry-red floor pillow for afternoon naps.' },
  { id: 'rug', name: 'Patchwork Rug', cost: 0, blurb: 'Warm quilted rug right in the sunbeam.' },
  { id: 'bookshelf', name: 'Sunny Bookshelf', cost: 4, blurb: 'Full of cat picture books and tiny teacups.' },
  { id: 'fern', name: 'Hanging Fern', cost: 6, blurb: 'Trailing green leaves swaying by the window.' },
  { id: 'yarn', name: 'Yarn Basket', cost: 8, blurb: 'Woven basket brimming with colourful wool balls.' },
  { id: 'fishbowl', name: 'Bubbling Fishbowl', cost: 10, blurb: 'A friendly goldfish doing lazy loops for cat TV!' },
  { id: 'perch', name: 'Window Perch', cost: 12, blurb: 'Sunny sill pad for watching clouds drift past.' },
  { id: 'lamp', name: 'Teacup Lamp', cost: 15, blurb: 'Warm glowing table lamp shaped like a teapot.' },
  { id: 'bunting', name: 'Paper Bunting', cost: 18, blurb: 'Festive pastel flags strung across the ceiling.' },
  { id: 'monstera', name: 'Potted Monstera', cost: 20, blurb: 'Big leafy plant in a terracotta pot.' },
  { id: 'scratcher', name: 'Scratching Post', cost: 24, blurb: 'Sisal-wrapped post with a dangling pom-pom.' },
  { id: 'catwalk', name: 'Wall Catwalk', cost: 28, blurb: 'High wooden wall shelves for daring climbers.' },
  { id: 'fairylights', name: 'Starry Fairy Lights', cost: 32, blurb: 'Twinkling warm string lights above the window.' },
  { id: 'clock', name: 'Cat Cuckoo Clock', cost: 36, blurb: 'Smiling wooden clock with a swinging tail pendulum.' },
  { id: 'donutbed', name: 'Fluffy Donut Bed', cost: 40, blurb: 'Extra-squishy cloud bed for deep purr naps.' },
  { id: 'trolley', name: 'Tea Trolley', cost: 45, blurb: 'Rolling wooden cart stacked with fish biscuits.' },
  { id: 'mirror', name: 'Sunburst Mirror', cost: 50, blurb: 'Golden mirror that bounces extra cheer around the café.' },
];

// Procedural quirky cat drawing (body + tail + head + ears + pattern + eyes + accessory!)
export function drawCat(c, cat, x, y, { scale = 1, sleeping = false, happy = false, wag = 0, facing = 1 } = {}) {
  c.save();
  c.translate(x, y);
  c.scale(scale * facing, scale);
  const ink = '#3b271c';

  // Swishing fluffy tail
  c.strokeStyle = cat.coat; c.lineWidth = 9; c.lineCap = 'round';
  c.beginPath();
  c.moveTo(-18, 8);
  c.quadraticCurveTo(-36, -2 + Math.sin(wag) * 10, -28 + Math.cos(wag) * 5, -18);
  c.stroke();
  c.strokeStyle = ink; c.lineWidth = 2;
  c.beginPath();
  c.moveTo(-18, 8);
  c.quadraticCurveTo(-36, -2 + Math.sin(wag) * 10, -28 + Math.cos(wag) * 5, -18);
  c.stroke();

  // Body (curled loaf if sleeping, seated plump oval if awake)
  c.fillStyle = cat.coat; c.strokeStyle = ink; c.lineWidth = 2.2;
  c.beginPath();
  if (sleeping) c.ellipse(0, 8, 25, 16, 0, 0, 7);
  else c.ellipse(-2, 8, 22, 18, 0, 0, 7);
  c.fill(); c.stroke();

  // Body markings
  if (cat.pat === 'tuxedo' || cat.pat === 'bicolour') {
    c.fillStyle = cat.coat2;
    c.beginPath(); c.ellipse(4, 12, 12, 11, 0, 0, 7); c.fill();
  } else if (cat.pat === 'calico') {
    c.fillStyle = cat.coat2; c.beginPath(); c.arc(-10, 6, 8, 0, 7); c.fill();
    c.fillStyle = '#3c394a'; c.beginPath(); c.arc(4, 10, 7, 0, 7); c.fill();
  } else if (cat.pat === 'spotted') {
    c.fillStyle = cat.coat2;
    c.beginPath(); c.arc(-10, 5, 4.5, 0, 7); c.arc(-2, 14, 4, 0, 7); c.arc(6, 7, 4.5, 0, 7); c.fill();
  } else if (cat.pat === 'tabby') {
    c.strokeStyle = '#3b271c44'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(-12, -2); c.lineTo(-9, 10); c.moveTo(-4, -3); c.lineTo(-2, 10); c.stroke();
  }

  // Little front paws
  c.fillStyle = cat.pat === 'siamese' ? cat.coat2 : (cat.pat === 'tuxedo' ? '#fff' : cat.coat);
  c.strokeStyle = ink; c.lineWidth = 2;
  c.beginPath(); c.ellipse(-6, 22, 6, 4.5, 0, 0, 7); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(9, 22, 6, 4.5, 0, 0, 7); c.fill(); c.stroke();

  // Head
  const hx = sleeping ? 10 : 8, hy = sleeping ? 1 : -10;
  c.save(); c.translate(hx, hy);

  // Ears
  c.fillStyle = cat.pat === 'siamese' ? cat.coat2 : cat.coat;
  c.strokeStyle = ink; c.lineWidth = 2.2;
  if (cat.ears === 'folded') {
    for (const d of [-1, 1]) {
      c.beginPath(); c.ellipse(d * 13, -11, 7, 5, d * 0.5, 0, 7); c.fill(); c.stroke();
    }
  } else {
    for (const d of [-1, 1]) {
      c.beginPath(); c.moveTo(d * 5, -13); c.lineTo(d * 15, -26); c.lineTo(d * 16, -7); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#ffb8c4';
      c.beginPath(); c.moveTo(d * 8, -13); c.lineTo(d * 14, -21); c.lineTo(d * 14, -10); c.closePath(); c.fill();
      c.fillStyle = cat.pat === 'siamese' ? cat.coat2 : cat.coat;
      if (cat.ears === 'tufted') {
        c.beginPath(); c.moveTo(d * 15, -26); c.lineTo(d * 18, -30); c.stroke();
      }
    }
  }

  // Head oval
  c.fillStyle = cat.coat;
  c.beginPath(); c.ellipse(0, 0, 17, 15, 0, 0, 7); c.fill(); c.stroke();

  // Face pattern
  if (cat.pat === 'siamese') {
    c.fillStyle = cat.coat2;
    c.beginPath(); c.ellipse(0, 3, 9, 7, 0, 0, 7); c.fill();
  } else if (cat.pat === 'bicolour' || cat.pat === 'tuxedo') {
    c.fillStyle = cat.coat2;
    c.beginPath(); c.ellipse(0, 5, 10, 7, 0, 0, 7); c.fill();
  } else if (cat.pat === 'tabby') {
    c.strokeStyle = '#3b271c55'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(-4, -13); c.lineTo(-4, -8); c.moveTo(0, -14); c.lineTo(0, -8); c.moveTo(4, -13); c.lineTo(4, -8); c.stroke();
  }

  // Eyes
  if (sleeping || happy) {
    c.strokeStyle = ink; c.lineWidth = 2.2;
    for (const d of [-1, 1]) {
      c.beginPath();
      if (sleeping) c.arc(d * 6, -1, 3.5, 0.2, Math.PI - 0.2);
      else c.arc(d * 6, -1, 3.5, Math.PI + 0.3, -0.3);
      c.stroke();
    }
  } else {
    for (const d of [-1, 1]) {
      c.fillStyle = cat.eyes; c.beginPath(); c.arc(d * 6, -1, 3.4, 0, 7); c.fill();
      c.fillStyle = ink; c.beginPath(); c.arc(d * 6, -1, 1.8, 0, 7); c.fill();
      c.fillStyle = '#fff'; c.beginPath(); c.arc(d * 6 - 1, -2.2, 0.9, 0, 7); c.fill();
    }
  }

  // Pink nose & whiskers
  c.fillStyle = '#ff8ca0';
  c.beginPath(); c.moveTo(-2.5, 3); c.lineTo(2.5, 3); c.lineTo(0, 5.5); c.closePath(); c.fill();
  c.strokeStyle = ink; c.lineWidth = 1.4;
  c.beginPath();
  c.moveTo(-12, 3); c.lineTo(-22, 1); c.moveTo(-12, 6); c.lineTo(-22, 7);
  c.moveTo(12, 3); c.lineTo(22, 1); c.moveTo(12, 6); c.lineTo(22, 7);
  c.stroke();

  // Accessory!
  if (cat.acc === 'bowtie') {
    c.fillStyle = '#ff5a6e';
    c.beginPath(); c.moveTo(0, 14); c.lineTo(-7, 10); c.lineTo(-7, 18); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(0, 14); c.lineTo(7, 10); c.lineTo(7, 18); c.closePath(); c.fill();
  } else if (cat.acc === 'scarf') {
    c.fillStyle = '#4fb2e8';
    c.beginPath(); c.roundRect(-12, 11, 24, 6, 3); c.fill();
  } else if (cat.acc === 'crown') {
    c.fillStyle = '#ffd242'; c.strokeStyle = '#996400'; c.lineWidth = 1.4;
    c.beginPath(); c.moveTo(-7, -14); c.lineTo(-8, -22); c.lineTo(-3, -18); c.lineTo(0, -24); c.lineTo(3, -18); c.lineTo(8, -22); c.lineTo(7, -14); c.closePath(); c.fill(); c.stroke();
  } else if (cat.acc === 'bell') {
    c.strokeStyle = '#e85d4a'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(-10, 13); c.lineTo(10, 13); c.stroke();
    c.fillStyle = '#ffd242'; c.beginPath(); c.arc(0, 16, 3.8, 0, 7); c.fill();
  } else if (cat.acc === 'bandana') {
    c.fillStyle = '#52c482';
    c.beginPath(); c.moveTo(-11, 12); c.lineTo(11, 12); c.lineTo(0, 21); c.closePath(); c.fill();
  } else if (cat.acc === 'flower') {
    c.fillStyle = '#ff85b3';
    for (let i = 0; i < 5; i++) {
      const a = i * Math.PI * 2 / 5;
      c.beginPath(); c.arc(-11 + Math.cos(a) * 4, -14 + Math.sin(a) * 4, 3, 0, 7); c.fill();
    }
    c.fillStyle = '#ffe259'; c.beginPath(); c.arc(-11, -14, 2.5, 0, 7); c.fill();
  } else if (cat.acc === 'glasses') {
    c.strokeStyle = '#573b26'; c.lineWidth = 1.8;
    c.beginPath(); c.arc(-6, -1, 5.2, 0, 7); c.stroke();
    c.beginPath(); c.arc(6, -1, 5.2, 0, 7); c.stroke();
    c.beginPath(); c.moveTo(-1, -1); c.lineTo(1, -1); c.stroke();
  }

  c.restore();
  c.restore();
}
