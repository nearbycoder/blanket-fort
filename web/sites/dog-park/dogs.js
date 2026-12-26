// The Dog Park — 24 unique quirky dog breeds with procedural Canvas art & fun dog facts.

export const DOGS = [
  { id: 'corgi', name: 'Waffles', breed: 'Corgi', coat: '#e39649', belly: '#fff7ea', ear: 'pointy', tail: 'stub', body: 'long', collar: '#ff5d6c', fav: 'frisbee', bio: 'Short legs, mighty zoomies, queen of the meadow.', fact: 'Corgis were bred to herd cows by nipping gently at their heels!' },
  { id: 'dachshund', name: 'Pretzel', breed: 'Dachshund', coat: '#8a4424', belly: '#c97b45', ear: 'flop', tail: 'whip', body: 'sausage', collar: '#4ecdc4', fav: 'ball', bio: 'Built like a warm loaf of bread with bouncy ears.', fact: 'Dachshund means "badger dog" in German because they could wiggle into burrows!' },
  { id: 'husky', name: 'Blizzard', breed: 'Siberian Husky', coat: '#7f8c9b', belly: '#ffffff', mask: 'husky', ear: 'pointy', tail: 'plume', body: 'athletic', collar: '#3fa9f5', fav: 'agility', bio: 'Howls politely whenever someone opens a biscuit tin.', fact: 'Huskies have a thick double coat that keeps them cosy in snowy winters!' },
  { id: 'poodle', name: 'Cloud', breed: 'Toy Poodle', coat: '#fff3e8', belly: '#fffaf5', fluffy: true, ear: 'flop', tail: 'pom', body: 'tiny', collar: '#ff8ec7', fav: 'agility', bio: 'Bounces like a marshmallow puff on springs.', fact: 'Poodles are super-smart swimmers whose curly fur stays water-resistant!' },
  { id: 'golden', name: 'Sunny', breed: 'Golden Retriever', coat: '#edb55a', belly: '#fce0a2', ear: 'flop', tail: 'plume', body: 'big', collar: '#e85d3f', fav: 'ball', bio: 'Brings back two tennis balls and a friendly stick.', fact: 'Golden Retrievers have a "soft mouth" so gentle they can carry an egg without cracking it!' },
  { id: 'pug', name: 'Mochi', breed: 'Pug', coat: '#e6caa1', belly: '#f5e4c8', mask: 'pug', ear: 'rose', tail: 'curl', body: 'round', collar: '#8a63d2', fav: 'ball', bio: 'Snorts with pure joy and naps in every clover patch.', fact: 'A group of pugs is officially called a "grumble"!' },
  { id: 'beagle', name: 'Sniffles', breed: 'Beagle', coat: '#c97c3e', belly: '#ffffff', patch: '#3d2c20', ear: 'hound', tail: 'whip', body: 'mid', collar: '#3ab77a', fav: 'frisbee', bio: 'Follows delicious scents in joyful zig-zags.', fact: 'Beagles have around 220 million scent receptors in their wet little noses!' },
  { id: 'dalmatian', name: 'Domino', breed: 'Dalmatian', coat: '#ffffff', belly: '#ffffff', spots: '#262930', ear: 'flop', tail: 'whip', body: 'athletic', collar: '#e63946', fav: 'frisbee', bio: 'Counted her own spots twice and got a new number.', fact: 'Dalmatian puppies are born completely white and grow their spots weeks later!' },
  { id: 'collie', name: 'Zippy', breed: 'Border Collie', coat: '#2d3138', belly: '#ffffff', mask: 'collie', ear: 'pointy', tail: 'plume', body: 'athletic', collar: '#ffd147', fav: 'agility', bio: 'Tries to herd frisbees, squirrels and loose pinecones.', fact: 'Border Collies can learn the names of hundreds of different toys!' },
  { id: 'shiba', name: 'Yuzu', breed: 'Shiba Inu', coat: '#de833c', belly: '#fff6e8', mask: 'shiba', ear: 'pointy', tail: 'curl', body: 'mid', collar: '#e04f5f', fav: 'frisbee', bio: 'Smiles like a toasted sesame bun on sunny mornings.', fact: 'Shiba Inus are famous for grooming themselves neatly, almost like cats!' },
  { id: 'basset', name: 'Puddles', breed: 'Basset Hound', coat: '#b8723d', belly: '#fff7ed', patch: '#422c1f', ear: 'long', tail: 'whip', body: 'sausage', collar: '#4c94e8', fav: 'ball', bio: 'Occasionally trips gently over his own velvet ears.', fact: 'A Basset Hound’s super-long ears sweep scents right up toward its nose!' },
  { id: 'greyhound', name: 'Comet', breed: 'Greyhound', coat: '#a6a8b2', belly: '#e9ebf0', ear: 'rose', tail: 'whip', body: 'tall', collar: '#ff6f59', fav: 'frisbee', bio: 'Fastest sprinter in the park, champion couch potato after.', fact: 'Greyhounds can run up to 45 miles per hour in short bursts!' },
  { id: 'stbernard', name: 'Barnaby', breed: 'Saint Bernard', coat: '#b55c31', belly: '#ffffff', mask: 'stbernard', ear: 'flop', tail: 'plume', body: 'giant', collar: '#2a9d8f', fav: 'ball', bio: 'Gentle giant who gives leans instead of hugs.', fact: 'Saint Bernards helped mountain rescuers find lost travellers in the snowy Alps!' },
  { id: 'chihuahua', name: 'Pip', breed: 'Chihuahua', coat: '#e3b276', belly: '#fff3de', ear: 'bat', tail: 'whip', body: 'tiny', collar: '#ff5ca8', fav: 'agility', bio: 'Small enough to ride in a backpack, brave as a lion.', fact: 'Chihuahuas are the tiniest dog breed in the whole world!' },
  { id: 'frenchie', name: 'Brioche', breed: 'French Bulldog', coat: '#545863', belly: '#d8dbe2', ear: 'bat', tail: 'stub', body: 'round', collar: '#ffb703', fav: 'ball', bio: 'Does cheerful little frog-hops over dandelion tufts.', fact: 'Frenchies are known for their big radar-shaped "bat ears"!' },
  { id: 'samoyed', name: 'Marshmallow', breed: 'Samoyed', coat: '#ffffff', belly: '#f4f8fc', fluffy: true, ear: 'pointy', tail: 'curl', body: 'big', collar: '#5cc8ff', fav: 'frisbee', bio: 'Looks like a walking snowdrift that loves belly rubs.', fact: 'The upturned corners of a Samoyed’s mouth create the famous "Sammy smile"!' },
  { id: 'aussie', name: 'Freckles', breed: 'Australian Shepherd', coat: '#9ea8b8', belly: '#ffffff', spots: '#4a5261', patch: '#c8773c', ear: 'flop', tail: 'stub', body: 'athletic', collar: '#ff7b54', fav: 'agility', bio: 'Somersaults cleanly through the agility hoop every time.', fact: 'Many Australian Shepherds have two differently coloured eyes!' },
  { id: 'bernese', name: 'Maple', breed: 'Bernese Mountain Dog', coat: '#2b2b30', belly: '#ffffff', patch: '#c96f32', ear: 'flop', tail: 'plume', body: 'giant', collar: '#e76f51', fav: 'ball', bio: 'Carries twigs carefully like precious library books.', fact: 'Bernese Mountain Dogs originally pulled little wooden milk carts in Switzerland!' },
  { id: 'jackrussell', name: 'Bounce', breed: 'Jack Russell Terrier', coat: '#ffffff', belly: '#ffffff', patch: '#c96c2e', ear: 'rose', tail: 'stub', body: 'tiny', collar: '#2ec4b6', fav: 'agility', bio: 'Can leap five times his own height for a flying disc.', fact: 'Jack Russells are legendary jumpers who love puzzle games and tunnels!' },
  { id: 'pom', name: 'Puff', breed: 'Pomeranian', coat: '#f29c46', belly: '#ffe3ba', fluffy: true, ear: 'pointy', tail: 'curl', body: 'tiny', collar: '#c77dff', fav: 'ball', bio: 'Basically a cheerful tangerine cloud on tiny paws.', fact: 'Pomeranians are tiny cousins of big sled dogs like Huskies and Samoyeds!' },
  { id: 'whippet', name: 'Breeze', breed: 'Whippet', coat: '#d6bc98', belly: '#fff7eb', ear: 'rose', tail: 'whip', body: 'tall', collar: '#52b788', fav: 'frisbee', bio: 'Glides across the clover like a silk kite.', fact: 'Whippets curl up so tightly when napping they look like cinnamon rolls!' },
  { id: 'boxer', name: 'Tumble', breed: 'Boxer', coat: '#c77c43', belly: '#ffffff', mask: 'pug', ear: 'flop', tail: 'stub', body: 'big', collar: '#f72585', fav: 'ball', bio: 'Wiggles his entire body whenever he meets a new friend.', fact: 'Boxers got their name because they love to stand up and bat playfully with their front paws!' },
  { id: 'greatdane', name: 'Moose', breed: 'Great Dane', coat: '#5e6472', belly: '#e4e7ed', ear: 'flop', tail: 'whip', body: 'giant', collar: '#ffb703', fav: 'frisbee', bio: 'Thinks he is a tiny lap puppy and naps on picnic blankets.', fact: 'Despite being one of the tallest breeds, Great Danes are nicknamed "gentle giants"!' },
  { id: 'spaniel', name: 'Honey', breed: 'Cocker Spaniel', coat: '#d89b48', belly: '#fae3b4', ear: 'long', tail: 'stub', body: 'mid', collar: '#ef476f', fav: 'agility', bio: 'Wags so fast her silky ears flutter like wings.', fact: 'Cocker Spaniels love splashing in puddles and have wavy water-loving fur!' },
];

export function drawDog(c, dog, x, y, opts = {}) {
  const {
    scale = 1,
    facing = 1,
    wag = 0,
    run = 0,
    happy = false,
    muddy = 0,
    carrying = null, // 'frisbee' | 'ball' | null
  } = opts;

  // Body geometry by breed shape
  const dims = {
    sausage: { bw: 32, bh: 12, leg: 7, hr: 11, hy: -9, hx: 22 },
    long:    { bw: 27, bh: 13, leg: 8, hr: 12, hy: -11, hx: 19 },
    tiny:    { bw: 16, bh: 10, leg: 9, hr: 10, hy: -10, hx: 12 },
    round:   { bw: 20, bh: 14, leg: 9, hr: 12, hy: -11, hx: 14 },
    mid:     { bw: 23, bh: 13, leg: 13, hr: 12, hy: -13, hx: 17 },
    athletic:{ bw: 26, bh: 13, leg: 16, hr: 12, hy: -16, hx: 20 },
    tall:    { bw: 25, bh: 11, leg: 20, hr: 11, hy: -18, hx: 20 },
    big:     { bw: 28, bh: 15, leg: 16, hr: 14, hy: -16, hx: 22 },
    giant:   { bw: 32, bh: 17, leg: 20, hr: 15, hy: -19, hx: 25 },
  }[dog.body] || { bw: 23, bh: 13, leg: 13, hr: 12, hy: -13, hx: 17 };

  const stride = Math.sin(run) * 6;
  const tailSwing = Math.sin(wag) * (happy ? 0.55 : 0.3);

  c.save();
  c.translate(x, y);
  c.scale(facing * scale, scale);

  // Soft grass shadow
  c.fillStyle = 'rgba(26, 62, 22, 0.22)';
  c.beginPath();
  c.ellipse(0, dims.leg + 4, dims.bw * 0.9, 7, 0, 0, 7);
  c.fill();

  const outline = '#3a2416';
  c.lineJoin = 'round';
  c.lineCap = 'round';

  // Tail
  c.save();
  c.translate(-dims.bw + 3, -3);
  c.rotate(-0.4 + tailSwing);
  c.strokeStyle = outline;
  c.lineWidth = 2;
  c.fillStyle = dog.coat;
  if (dog.tail === 'curl') {
    c.beginPath(); c.arc(-5, -8, 7, 0.3, Math.PI * 1.9); c.lineWidth = 5; c.strokeStyle = dog.coat; c.stroke();
    c.lineWidth = 1.6; c.strokeStyle = outline; c.stroke();
  } else if (dog.tail === 'stub') {
    c.beginPath(); c.ellipse(-4, -3, 5, 3.5, -0.4, 0, 7); c.fill(); c.stroke();
  } else if (dog.tail === 'pom') {
    c.beginPath(); c.arc(-6, -5, 6, 0, 7); c.fill(); c.stroke();
  } else if (dog.tail === 'plume') {
    c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-14, -6, -15, -18); c.quadraticCurveTo(-6, -16, -2, -3); c.closePath(); c.fill(); c.stroke();
  } else {
    c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-11, -5, -14, -14); c.lineWidth = 4.5; c.strokeStyle = dog.coat; c.stroke();
    c.lineWidth = 1.6; c.strokeStyle = outline; c.stroke();
  }
  c.restore();

  // Back legs
  const drawLeg = (lx, swing, shade) => {
    c.save();
    c.translate(lx, dims.bh * 0.3);
    c.rotate(swing * 0.06);
    c.fillStyle = shade;
    c.strokeStyle = outline;
    c.lineWidth = 1.8;
    c.beginPath(); c.roundRect(-4, 0, 8, dims.leg + 2, 4); c.fill(); c.stroke();
    c.fillStyle = dog.belly;
    c.beginPath(); c.ellipse(1, dims.leg + 2, 4.5, 2.8, 0, 0, 7); c.fill();
    c.restore();
  };
  drawLeg(-dims.bw * 0.55, -stride, dog.coat);
  drawLeg(dims.bw * 0.45, stride, dog.coat);

  // Main Body
  c.fillStyle = dog.coat;
  c.strokeStyle = outline;
  c.lineWidth = 2;
  c.beginPath();
  c.ellipse(0, 0, dims.bw, dims.bh, 0, 0, 7);
  c.fill();
  c.stroke();

  // Fluffy tufts for Poodle / Samoyed / Pomeranian
  if (dog.fluffy) {
    c.fillStyle = dog.coat;
    for (let i = -2; i <= 2; i++) {
      c.beginPath();
      c.arc(i * (dims.bw * 0.34), -dims.bh * 0.65, 6.5, 0, 7);
      c.fill();
    }
  }

  // Belly patch
  c.fillStyle = dog.belly;
  c.beginPath();
  c.ellipse(3, dims.bh * 0.42, dims.bw * 0.62, dims.bh * 0.5, 0, 0, 7);
  c.fill();

  // Coat patches or Dalmatian/Merle spots
  if (dog.patch) {
    c.fillStyle = dog.patch;
    c.beginPath(); c.ellipse(-dims.bw * 0.2, -dims.bh * 0.2, dims.bw * 0.45, dims.bh * 0.55, -0.2, 0, 7); c.fill();
  }
  if (dog.spots) {
    c.fillStyle = dog.spots;
    for (const [sx, sy, sr] of [[-12, -3, 3.2], [-3, 2, 2.6], [6, -4, 3.5], [11, 3, 2.2], [-7, 5, 2.3]]) {
      c.beginPath(); c.arc(sx * (dims.bw / 24), sy, sr, 0, 7); c.fill();
    }
  }

  // Front legs
  drawLeg(-dims.bw * 0.35, stride, dog.coat);
  drawLeg(dims.bw * 0.6, -stride, dog.coat);

  // Mud splatters if dog splashed in puddle!
  if (muddy > 0) {
    c.fillStyle = '#6e4a2b';
    c.globalAlpha = Math.min(1, muddy);
    for (const [mx, my, mr] of [[-8, 5, 5], [2, 6, 4], [11, 3, 4.5], [-14, 1, 3.5]]) {
      c.beginPath(); c.ellipse(mx, my, mr, mr * 0.7, 0.3, 0, 7); c.fill();
    }
    c.globalAlpha = 1;
  }

  // Collar + shiny brass tag
  c.strokeStyle = dog.collar;
  c.lineWidth = 4.5;
  c.beginPath();
  c.moveTo(dims.hx - 8, dims.hy + 9);
  c.lineTo(dims.hx + 1, dims.hy + 14);
  c.stroke();
  c.fillStyle = '#ffd94a';
  c.beginPath(); c.arc(dims.hx - 1, dims.hy + 15, 3, 0, 7); c.fill();

  // Head
  c.save();
  c.translate(dims.hx, dims.hy);
  const hr = dims.hr;

  // Back ear
  drawEar(c, dog, -hr * 0.25, -hr * 0.65, true);

  // Skull
  c.fillStyle = dog.coat;
  c.strokeStyle = outline;
  c.lineWidth = 2;
  c.beginPath();
  c.arc(0, 0, hr, 0, 7);
  c.fill();
  c.stroke();

  if (dog.fluffy) {
    c.fillStyle = dog.coat;
    c.beginPath(); c.arc(-2, -hr * 0.72, hr * 0.45, 0, 7); c.arc(4, -hr * 0.65, hr * 0.4, 0, 7); c.fill();
  }

  // Snout / Face mask
  if (dog.mask === 'husky' || dog.mask === 'shiba' || dog.mask === 'collie' || dog.mask === 'stbernard') {
    c.fillStyle = '#ffffff';
    c.beginPath(); c.ellipse(hr * 0.35, hr * 0.25, hr * 0.68, hr * 0.56, 0, 0, 7); c.fill();
  }
  c.fillStyle = dog.mask === 'pug' ? '#3a2b24' : dog.belly;
  c.strokeStyle = outline;
  c.lineWidth = 1.6;
  const snoutW = dog.mask === 'pug' ? hr * 0.48 : hr * 0.62;
  c.beginPath();
  c.ellipse(hr * 0.72, hr * 0.18, snoutW, hr * 0.42, 0, 0, 7);
  c.fill();
  c.stroke();

  // Cute wet nose
  c.fillStyle = '#2b1b14';
  c.beginPath();
  c.ellipse(hr * 1.15, hr * 0.04, 3.2, 2.3, 0, 0, 7);
  c.fill();

  // Happy panting tongue or smile
  if (happy) {
    c.fillStyle = '#ff728c';
    c.beginPath(); c.ellipse(hr * 0.92, hr * 0.58, 2.8, 4.2, 0.2, 0, 7); c.fill();
  }
  c.strokeStyle = outline;
  c.lineWidth = 1.5;
  c.beginPath();
  c.moveTo(hr * 0.65, hr * 0.38);
  c.quadraticCurveTo(hr * 0.9, hr * 0.52, hr * 1.05, hr * 0.34);
  c.stroke();

  // Eye (happy squint or bright dark eye)
  if (happy) {
    c.strokeStyle = outline; c.lineWidth = 2.2;
    c.beginPath(); c.arc(hr * 0.34, -hr * 0.14, 3.2, Math.PI * 1.1, Math.PI * 1.9); c.stroke();
  } else {
    c.fillStyle = '#251710';
    c.beginPath(); c.arc(hr * 0.35, -hr * 0.16, 2.7, 0, 7); c.fill();
    c.fillStyle = '#ffffff';
    c.beginPath(); c.arc(hr * 0.41, -hr * 0.22, 1.0, 0, 7); c.fill();
  }

  // Front ear
  drawEar(c, dog, -hr * 0.32, -hr * 0.48, false);

  // Toy carried in mouth!
  if (carrying === 'ball') {
    c.fillStyle = '#c9ff3b'; c.strokeStyle = '#4c7814'; c.lineWidth = 1.5;
    c.beginPath(); c.arc(hr * 1.25, hr * 0.36, 5.5, 0, 7); c.fill(); c.stroke();
  } else if (carrying === 'frisbee') {
    c.fillStyle = '#ff5978'; c.strokeStyle = '#8f1d35'; c.lineWidth = 1.5;
    c.beginPath(); c.ellipse(hr * 1.35, hr * 0.38, 10, 4, 0.15, 0, 7); c.fill(); c.stroke();
  }

  c.restore();
  c.restore();
}

function drawEar(c, dog, ex, ey, back) {
  c.save();
  c.translate(ex, ey);
  c.fillStyle = dog.patch && !back ? dog.patch : dog.coat;
  c.strokeStyle = '#3a2416';
  c.lineWidth = 1.8;
  if (dog.ear === 'pointy') {
    c.beginPath(); c.moveTo(-4, 3); c.lineTo(1, -12); c.lineTo(6, 2); c.closePath(); c.fill(); c.stroke();
  } else if (dog.ear === 'bat') {
    c.beginPath(); c.ellipse(1, -8, 5, 10, back ? 0.2 : -0.2, 0, 7); c.fill(); c.stroke();
    c.fillStyle = '#f5b8b8'; c.beginPath(); c.ellipse(1, -7, 2.5, 5.5, 0, 0, 7); c.fill();
  } else if (dog.ear === 'long') {
    c.beginPath(); c.ellipse(-3, 12, 5.5, 13, 0.15, 0, 7); c.fill(); c.stroke();
  } else if (dog.ear === 'hound') {
    c.beginPath(); c.ellipse(-2, 9, 5.5, 10, 0.2, 0, 7); c.fill(); c.stroke();
  } else if (dog.ear === 'rose') {
    c.beginPath(); c.ellipse(-3, 3, 5, 4, -0.4, 0, 7); c.fill(); c.stroke();
  } else {
    c.beginPath(); c.ellipse(-3, 6, 5, 8.5, 0.22, 0, 7); c.fill(); c.stroke();
  }
  c.restore();
}
