// 12 prehistoric dinosaur species, speckled egg patterns, and multi-stage Canvas 2D baby dinos.

export const FOODS = [
  { id: 'leaves', name: 'Fern Leaves', color: '#4cb563', blurb: 'Crunchy prehistoric greens' },
  { id: 'berries', name: 'Sweet Berries', color: '#d94c7a', blurb: 'Juicy woodland berries' },
  { id: 'fish', name: 'River Fish', color: '#4da3e0', blurb: 'Splashy silver minnows' },
];

export const STAGE_NAMES = ['Speckled Egg', 'Tiny Hatchling', 'Playful Sprout', 'Proud Young Dino'];

export const DINOS = [
  { id: 'tricera', name: 'Triceratops', fav: 'leaves', body: '#5eb870', accent: '#f5d469', egg: '#f7efd2', spot: '#5eb870', trait: 'frill', fact: 'Loves nibbling tender ferns and wiggling its three tiny horns.' },
  { id: 'stego', name: 'Stegosaurus', fav: 'berries', body: '#e08946', accent: '#62b587', egg: '#fcead4', spot: '#d97638', trait: 'plates', fact: 'Its little back plates warm up nicely in the morning sun.' },
  { id: 'brachio', name: 'Brachiosaurus', fav: 'leaves', body: '#63a8d9', accent: '#9ce0b5', egg: '#e2f2fc', spot: '#4b8fc2', trait: 'longneck', fact: 'Stretches its tall neck to peek at passing dragonflies.' },
  { id: 'ankylo', name: 'Ankylosaurus', fav: 'berries', body: '#9c73c9', accent: '#f5c769', egg: '#efe3fa', spot: '#8359b3', trait: 'club', fact: 'Has a bumpy armoured back and a gentle wagging club tail.' },
  { id: 'parasa', name: 'Parasaurolophus', fav: 'leaves', body: '#4eb5a8', accent: '#f2796b', egg: '#dff7f4', spot: '#38998d', trait: 'crest', fact: 'Toots soft musical honks through its curved head crest!' },
  { id: 'raptor', name: 'Velociraptor', fav: 'fish', body: '#d95c52', accent: '#ffd166', egg: '#fae0dc', spot: '#c4453b', trait: 'feathers', fact: 'Fluffy feathered tail helps it leap after bouncing pinecones.' },
  { id: 'plesio', name: 'Plesiosaur', fav: 'fish', body: '#4c88c9', accent: '#80e5f2', egg: '#dcebfa', spot: '#3b70ad', trait: 'flippers', fact: 'Adores extra-splashy bubble baths more than anything!' },
  { id: 'ptero', name: 'Pterosaur', fav: 'fish', body: '#e3a542', accent: '#d95c48', egg: '#fcf0d4', spot: '#c98828', trait: 'wings', fact: 'Practices tiny swoopy glides from the edge of the fern nest.' },
  { id: 'spino', name: 'Spinosaurus', fav: 'fish', body: '#4d9e8a', accent: '#f28b50', egg: '#dff5ee', spot: '#39806e', trait: 'sail', fact: 'Shows off a bright rainbow-striped sail along its back.' },
  { id: 'pachy', name: 'Pachycephalosaurus', fav: 'berries', body: '#c47952', accent: '#f5d47a', egg: '#f7e6dc', spot: '#a65e3a', trait: 'dome', fact: 'Wears a smooth shiny helmet dome and loves pinecone boops.' },
  { id: 'iguanodon', name: 'Iguanodon', fav: 'leaves', body: '#7ab858', accent: '#f2c96b', egg: '#e9f7df', spot: '#5d993d', trait: 'thumb', fact: 'Gives cheerful little thumbs-up whenever you toss a leaf!' },
  { id: 'trex', name: 'Baby T-Rex', fav: 'fish', body: '#5aa65e', accent: '#f07154', egg: '#e6f5de', spot: '#428546', trait: 'rex', fact: 'Tiny arms, giant smile, and a tiny squeaky rawr!' },
];

export function drawEgg(c, dino, x, y, r, warmth, cracks, wobble) {
  c.save();
  c.translate(x, y);
  c.rotate(wobble);

  // Warm glow ring when heated
  if (warmth > 20) {
    const g = c.createRadialGradient(0, 0, r * 0.3, 0, 0, r * 1.6);
    g.addColorStop(0, `rgba(255, 210, 90, ${(warmth / 100 * 0.42).toFixed(2)})`);
    g.addColorStop(1, 'rgba(255, 210, 90, 0)');
    c.fillStyle = g;
    c.beginPath(); c.arc(0, 0, r * 1.6, 0, 7); c.fill();
  }

  // Egg shape
  c.fillStyle = dino.egg;
  c.strokeStyle = '#5c4328';
  c.lineWidth = 3;
  c.beginPath();
  c.moveTo(0, -r * 1.2);
  c.bezierCurveTo(r * 0.9, -r * 1.15, r * 1.05, r * 0.5, 0, r * 1.0);
  c.bezierCurveTo(-r * 1.05, r * 0.5, -r * 0.9, -r * 1.15, 0, -r * 1.2);
  c.closePath();
  c.fill(); c.stroke();

  // Speckles
  c.fillStyle = dino.spot;
  for (const [sx, sy, sr] of [[-0.36, -0.42, 0.14], [0.32, -0.25, 0.18], [-0.22, 0.28, 0.16], [0.35, 0.32, 0.12], [0.02, -0.68, 0.11]]) {
    c.beginPath(); c.arc(sx * r, sy * r, sr * r, 0, 7); c.fill();
  }

  // Hatching cracks
  if (cracks > 0) {
    c.strokeStyle = '#3b2410';
    c.lineWidth = 2.8;
    c.beginPath();
    c.moveTo(-r * 0.55, -r * 0.08);
    c.lineTo(-r * 0.25, r * 0.06);
    c.lineTo(0, -r * 0.14);
    if (cracks >= 2) {
      c.lineTo(r * 0.28, r * 0.08);
      c.lineTo(r * 0.55, -r * 0.05);
    }
    if (cracks >= 3) {
      c.moveTo(0, -r * 0.14);
      c.lineTo(-r * 0.06, -r * 0.52);
    }
    c.stroke();
  }

  c.restore();
}

export function drawBabyDino(c, dino, x, y, stageNum, muddy, hop, facing, t) {
  // stageNum: 1 = Hatchling, 2 = Playful Sprout, 3 = Proud Young Dino
  const s = stageNum === 1 ? 0.78 : stageNum === 2 ? 0.96 : 1.15;
  const wag = Math.sin(t * 5) * 6;
  const blink = Math.sin(t * 1.3) > 0.96;

  c.save();
  c.translate(x, y - hop);
  c.scale(s * facing, s);

  // Ground shadow
  c.fillStyle = 'rgba(18, 42, 24, 0.22)';
  c.beginPath(); c.ellipse(0, 56 + hop * 0.4, 46, 11, 0, 0, 7); c.fill();

  c.strokeStyle = '#1d3622';
  c.lineWidth = 3;
  c.lineJoin = 'round';
  c.lineCap = 'round';

  // Tail (with club for ankylo)
  c.fillStyle = dino.body;
  c.beginPath();
  c.moveTo(-26, 20);
  c.quadraticCurveTo(-72, 16 + wag, -86, -4 + wag);
  c.quadraticCurveTo(-68, 36 + wag * 0.5, -24, 38);
  c.closePath();
  c.fill(); c.stroke();
  if (dino.trait === 'club') {
    c.fillStyle = dino.accent;
    c.beginPath(); c.arc(-86, -2 + wag, 11, 0, 7); c.fill(); c.stroke();
  }

  // Back features: plates, sail, or wings
  if (dino.trait === 'plates') {
    c.fillStyle = dino.accent;
    for (const [px, py] of [[-46, 4], [-26, -12], [-4, -18], [16, -10]]) {
      c.beginPath(); c.moveTo(px - 10, py + 12); c.lineTo(px, py - 14); c.lineTo(px + 10, py + 12); c.closePath(); c.fill(); c.stroke();
    }
  } else if (dino.trait === 'sail') {
    c.fillStyle = dino.accent;
    c.beginPath(); c.arc(-8, 6, 38, Math.PI, Math.PI * 2); c.closePath(); c.fill(); c.stroke();
  } else if (dino.trait === 'wings') {
    c.fillStyle = dino.accent;
    const flap = Math.sin(t * 7) * 10;
    c.beginPath(); c.moveTo(-12, 4); c.lineTo(-62, -38 + flap); c.lineTo(-34, 18); c.closePath(); c.fill(); c.stroke();
  }

  // Feet / flippers
  c.fillStyle = dino.body;
  if (dino.trait === 'flippers') {
    c.beginPath(); c.ellipse(-22, 44, 18, 9, -0.25, 0, 7); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(22, 44, 18, 9, 0.25, 0, 7); c.fill(); c.stroke();
  } else {
    c.beginPath(); c.roundRect(-30, 32, 20, 24, 8); c.fill(); c.stroke();
    c.beginPath(); c.roundRect(12, 32, 20, 24, 8); c.fill(); c.stroke();
  }

  // Plump dino body
  c.fillStyle = dino.body;
  c.beginPath(); c.ellipse(-4, 18, 42, 30, 0, 0, 7); c.fill(); c.stroke();
  // Soft belly patch
  c.fillStyle = '#fff5db';
  c.beginPath(); c.ellipse(4, 24, 24, 17, 0, 0, 7); c.fill();

  // Neck & head
  const neckH = (dino.trait === 'longneck' || dino.trait === 'flippers') ? -54 : -28;
  c.fillStyle = dino.body;
  c.beginPath(); c.roundRect(14, neckH + 8, 24, Math.abs(neckH) + 14, 10); c.fill(); c.stroke();

  // Triceratops frill behind head
  if (dino.trait === 'frill') {
    c.fillStyle = dino.accent;
    c.beginPath(); c.arc(22, neckH - 6, 26, Math.PI * 0.75, Math.PI * 1.95); c.closePath(); c.fill(); c.stroke();
  }
  // Parasaurolophus crest
  if (dino.trait === 'crest') {
    c.fillStyle = dino.accent;
    c.beginPath(); c.ellipse(10, neckH - 18, 22, 8, -0.45, 0, 7); c.fill(); c.stroke();
  }

  // Cute round head
  c.fillStyle = dino.body;
  c.beginPath(); c.ellipse(34, neckH, 27, 22, 0, 0, 7); c.fill(); c.stroke();

  // Horns / dome / feathers
  if (dino.trait === 'frill') {
    c.fillStyle = '#fff8e3';
    c.beginPath(); c.moveTo(48, neckH - 8); c.lineTo(64, neckH - 18); c.lineTo(54, neckH - 2); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(34, neckH - 18); c.lineTo(46, neckH - 32); c.lineTo(42, neckH - 14); c.closePath(); c.fill(); c.stroke();
  } else if (dino.trait === 'dome') {
    c.fillStyle = dino.accent;
    c.beginPath(); c.arc(32, neckH - 12, 16, Math.PI, Math.PI * 2); c.fill(); c.stroke();
  } else if (dino.trait === 'feathers') {
    c.fillStyle = dino.accent;
    c.beginPath(); c.moveTo(20, neckH - 18); c.lineTo(6, neckH - 32); c.lineTo(28, neckH - 22); c.closePath(); c.fill();
  }

  // Eye & happy blush
  if (blink) {
    c.strokeStyle = '#182b1d'; c.lineWidth = 2.6;
    c.beginPath(); c.moveTo(34, neckH - 4); c.lineTo(44, neckH - 4); c.stroke();
  } else {
    c.fillStyle = '#182b1d';
    c.beginPath(); c.arc(40, neckH - 5, 5.2, 0, 7); c.fill();
    c.fillStyle = '#fff';
    c.beginPath(); c.arc(42, neckH - 7, 2, 0, 7); c.fill();
  }
  c.fillStyle = 'rgba(255, 130, 150, 0.55)';
  c.beginPath(); c.ellipse(32, neckH + 4, 5.5, 3.2, 0, 0, 7); c.fill();
  c.strokeStyle = '#182b1d'; c.lineWidth = 2.2;
  c.beginPath(); c.arc(45, neckH + 4, 7, 0.25, Math.PI * 0.85); c.stroke();

  // Muddy spots when needing a bubble bath!
  if (muddy > 0) {
    c.fillStyle = 'rgba(110, 72, 36, 0.72)';
    const spots = [[-16, 14, 9], [10, 26, 7], [-4, 4, 8], [26, neckH + 6, 6]];
    for (let i = 0; i < Math.min(spots.length, Math.ceil(muddy / 25)); i++) {
      const [mx, my, mr] = spots[i];
      c.beginPath(); c.arc(mx, my, mr, 0, 7); c.fill();
    }
  }

  c.restore();
}
