// 32 real fossils across 4 museum wings with procedural canvas illustrations.

export const ERAS = [
  { id: 'seas', name: 'Ancient Seas', wall: '#1b384a', wall2: '#102534', trim: '#54a4b8', floor: '#3d3028', desc: 'Before fish walked on land, oceans teemed with spiral shells and armoured trilobites!' },
  { id: 'forest', name: 'Coal Forest', wall: '#1f3b2c', wall2: '#12261b', trim: '#70b86e', floor: '#423125', desc: 'Steamy swamps of giant ferns, dog-sized dragonflies, and golden tree-sap amber.' },
  { id: 'reptiles', name: 'Age of Reptiles', wall: '#4a2824', wall2: '#2d1614', trim: '#e08e45', floor: '#473428', desc: 'Dinosaurs on land, sea-reptiles in the waves, and the very first feathered birds!' },
  { id: 'ice', name: 'Ice Age', wall: '#283652', wall2: '#192236', trim: '#92c8f2', floor: '#3c3430', desc: 'Woolly mammoths, saber-toothed cats, and giant sloths roaming frosty meadows.' },
];

function drawByShape(c, s, shape, col, acc) {
  c.save();
  c.lineCap = 'round';
  c.lineJoin = 'round';
  const r = s * 0.42;

  if (shape === 'spiral') {
    c.strokeStyle = col;
    c.lineWidth = r * 0.24;
    c.beginPath();
    for (let a = 0; a < 15; a += 0.14) {
      const rad = a * r * 0.068;
      const x = Math.cos(a) * rad, y = Math.sin(a) * rad;
      if (a === 0) c.moveTo(x, y); else c.lineTo(x, y);
    }
    c.stroke();
    c.strokeStyle = acc;
    c.lineWidth = 2;
    for (let a = 2; a < 14.5; a += 0.65) {
      const r1 = a * r * 0.055, r2 = a * r * 0.08;
      c.beginPath();
      c.moveTo(Math.cos(a) * r1, Math.sin(a) * r1);
      c.lineTo(Math.cos(a) * r2, Math.sin(a) * r2);
      c.stroke();
    }
  } else if (shape === 'trilobite') {
    c.fillStyle = col;
    c.beginPath();
    c.ellipse(0, 0, r * 0.68, r * 0.92, 0, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = acc;
    c.beginPath();
    c.arc(0, -r * 0.45, r * 0.56, Math.PI, 0);
    c.fill();
    c.strokeStyle = '#3c2e22';
    c.lineWidth = 2.5;
    for (let i = -3; i <= 4; i++) {
      c.beginPath();
      c.moveTo(-r * 0.6, i * r * 0.17);
      c.quadraticCurveTo(0, i * r * 0.17 - 4, r * 0.6, i * r * 0.17);
      c.stroke();
    }
    c.beginPath();
    c.moveTo(-r * 0.2, -r * 0.45); c.lineTo(-r * 0.18, r * 0.85);
    c.moveTo(r * 0.2, -r * 0.45); c.lineTo(r * 0.18, r * 0.85);
    c.stroke();
  } else if (shape === 'crinoid') {
    c.strokeStyle = col;
    c.lineWidth = 5;
    c.beginPath();
    c.moveTo(0, r * 0.92);
    c.quadraticCurveTo(-r * 0.18, r * 0.3, 0, -r * 0.1);
    c.stroke();
    for (let i = -3; i <= 3; i++) {
      c.lineWidth = 3.2;
      c.strokeStyle = i % 2 ? col : acc;
      c.beginPath();
      c.moveTo(0, -r * 0.1);
      c.quadraticCurveTo(i * r * 0.2, -r * 0.52, i * r * 0.28, -r * 0.88 + Math.abs(i) * 4);
      c.stroke();
    }
  } else if (shape === 'cone') {
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(-r * 0.88, -r * 0.25);
    c.lineTo(r * 0.9, 0);
    c.lineTo(-r * 0.88, r * 0.25);
    c.closePath();
    c.fill();
    c.strokeStyle = acc;
    c.lineWidth = 2.5;
    for (let x = -r * 0.65; x < r * 0.65; x += r * 0.22) {
      const h = (1 - (x + r * 0.88) / (r * 1.78)) * r * 0.25;
      c.beginPath(); c.moveTo(x, -h); c.lineTo(x, h); c.stroke();
    }
  } else if (shape === 'scorpion') {
    c.fillStyle = col;
    c.beginPath(); c.ellipse(0, -r * 0.2, r * 0.4, r * 0.48, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = col; c.lineWidth = 5;
    c.beginPath(); c.moveTo(0, r * 0.22); c.quadraticCurveTo(0, r * 0.65, 0, r * 0.95); c.stroke();
    c.strokeStyle = acc; c.lineWidth = 3.5;
    for (const dir of [-1, 1]) {
      c.beginPath(); c.moveTo(dir * r * 0.25, -r * 0.48); c.quadraticCurveTo(dir * r * 0.72, -r * 0.78, dir * r * 0.54, -r * 0.96); c.stroke();
      for (let i = 0; i < 3; i++) {
        c.beginPath(); c.moveTo(dir * r * 0.3, -r * 0.2 + i * 10); c.lineTo(dir * r * 0.78, -r * 0.08 + i * 13); c.stroke();
      }
    }
  } else if (shape === 'tooth') {
    c.fillStyle = acc;
    c.beginPath();
    c.moveTo(-r * 0.62, -r * 0.72);
    c.quadraticCurveTo(0, -r * 0.96, r * 0.62, -r * 0.72);
    c.lineTo(r * 0.5, -r * 0.36);
    c.lineTo(-r * 0.5, -r * 0.36);
    c.closePath();
    c.fill();
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(-r * 0.52, -r * 0.38);
    c.quadraticCurveTo(-r * 0.32, r * 0.34, 0, r * 0.92);
    c.quadraticCurveTo(r * 0.32, r * 0.34, r * 0.52, -r * 0.38);
    c.closePath();
    c.fill();
  } else if (shape === 'jaw') {
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(-r * 0.85, -r * 0.2);
    c.quadraticCurveTo(0, -r * 0.68, r * 0.85, -r * 0.1);
    c.lineTo(r * 0.68, r * 0.45);
    c.lineTo(r * 0.35, r * 0.12);
    c.lineTo(0, r * 0.48);
    c.lineTo(-r * 0.35, r * 0.12);
    c.lineTo(-r * 0.75, r * 0.38);
    c.closePath();
    c.fill();
    c.strokeStyle = acc; c.lineWidth = 2.5; c.stroke();
  } else if (shape === 'horseshoe') {
    c.fillStyle = col;
    c.beginPath();
    c.arc(0, -r * 0.1, r * 0.68, Math.PI, 0);
    c.lineTo(r * 0.48, r * 0.32);
    c.lineTo(-r * 0.48, r * 0.32);
    c.closePath();
    c.fill();
    c.strokeStyle = acc; c.lineWidth = 4;
    c.beginPath(); c.moveTo(0, r * 0.3); c.lineTo(0, r * 0.95); c.stroke();
  } else if (shape === 'fern') {
    c.strokeStyle = col; c.lineWidth = 3.5;
    c.beginPath(); c.moveTo(0, r * 0.92); c.quadraticCurveTo(-r * 0.08, 0, r * 0.05, -r * 0.92); c.stroke();
    c.fillStyle = acc;
    for (let i = -5; i <= 5; i++) {
      const y = i * r * 0.15;
      const len = (1 - Math.abs(i) / 7) * r * 0.55;
      c.beginPath(); c.ellipse(-len * 0.55, y, len * 0.55, 4.5, -0.22, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(len * 0.55, y, len * 0.55, 4.5, 0.22, 0, Math.PI * 2); c.fill();
    }
  } else if (shape === 'amber') {
    const g = c.createRadialGradient(-r * 0.2, -r * 0.25, 4, 0, 0, r * 0.95);
    g.addColorStop(0, '#ffe37a');
    g.addColorStop(0.55, '#e89020');
    g.addColorStop(1, '#9a4208');
    c.fillStyle = g;
    c.beginPath(); c.ellipse(0, 0, r * 0.72, r * 0.88, 0.15, 0, Math.PI * 2); c.fill();
    // Tiny trapped insect
    c.strokeStyle = '#381a06'; c.lineWidth = 2;
    c.beginPath();
    c.ellipse(0, 0, 4, 10, 0.3, 0, Math.PI * 2); c.stroke();
    c.beginPath();
    c.moveTo(0, -4); c.lineTo(-14, -14); c.moveTo(0, -4); c.lineTo(14, -10);
    c.moveTo(0, 2); c.lineTo(-12, 12); c.moveTo(0, 2); c.lineTo(12, 14);
    c.stroke();
  } else if (shape === 'dragonfly') {
    c.strokeStyle = col; c.lineWidth = 4;
    c.beginPath(); c.moveTo(0, -r * 0.65); c.lineTo(0, r * 0.88); c.stroke();
    c.fillStyle = acc + 'bb';
    c.strokeStyle = col; c.lineWidth = 2;
    for (const [dx, dy, ang] of [[-0.5, -0.25, -0.22], [0.5, -0.25, 0.22], [-0.46, 0.05, 0.15], [0.46, 0.05, -0.15]]) {
      c.beginPath(); c.ellipse(dx * r, dy * r, r * 0.48, r * 0.14, ang, 0, Math.PI * 2); c.fill(); c.stroke();
    }
  } else if (shape === 'feather') {
    c.strokeStyle = col; c.lineWidth = 3.5;
    c.beginPath(); c.moveTo(-r * 0.65, r * 0.82); c.quadraticCurveTo(0, 0, r * 0.65, -r * 0.82); c.stroke();
    c.strokeStyle = acc; c.lineWidth = 2;
    for (let i = -5; i <= 5; i++) {
      const u = i / 6;
      const cx = u * r * 0.56, cy = -u * r * 0.7;
      const w = (1 - Math.abs(u) * 0.75) * r * 0.36;
      c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx - w, cy - w * 0.4); c.stroke();
      c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + w * 0.7, cy + w * 0.6); c.stroke();
    }
  } else if (shape === 'flipper') {
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(-r * 0.78, -r * 0.32);
    c.quadraticCurveTo(0, -r * 0.55, r * 0.86, r * 0.2);
    c.quadraticCurveTo(r * 0.1, r * 0.58, -r * 0.78, r * 0.15);
    c.closePath();
    c.fill();
    c.strokeStyle = '#3a2c22'; c.lineWidth = 2;
    for (let i = 0; i < 4; i++) {
      c.beginPath();
      c.moveTo(-r * 0.45, -r * 0.15 + i * 7);
      c.lineTo(r * 0.6 - i * 8, r * 0.12 + i * 5);
      c.stroke();
    }
  } else if (shape === 'skull') {
    c.fillStyle = col;
    c.beginPath();
    c.ellipse(-r * 0.08, -r * 0.16, r * 0.68, r * 0.48, -0.1, 0, Math.PI * 2);
    c.fill();
    // Eye socket
    c.fillStyle = '#2d211a';
    c.beginPath(); c.ellipse(r * 0.1, -r * 0.22, r * 0.2, r * 0.16, 0, 0, Math.PI * 2); c.fill();
    // Long saber fangs or teeth
    c.fillStyle = acc;
    c.beginPath();
    c.moveTo(r * 0.34, r * 0.12); c.lineTo(r * 0.24, r * 0.88); c.lineTo(r * 0.52, r * 0.14); c.closePath(); c.fill();
    c.beginPath();
    c.moveTo(r * 0.06, r * 0.14); c.lineTo(0, r * 0.68); c.lineTo(r * 0.22, r * 0.16); c.closePath(); c.fill();
  } else if (shape === 'tusk') {
    c.strokeStyle = col; c.lineWidth = r * 0.26;
    c.beginPath();
    c.moveTo(-r * 0.72, -r * 0.26);
    c.bezierCurveTo(-r * 0.45, r * 0.75, r * 0.58, r * 0.75, r * 0.76, -r * 0.48);
    c.stroke();
    c.strokeStyle = acc; c.lineWidth = 3;
    c.beginPath();
    c.moveTo(-r * 0.66, -r * 0.18);
    c.bezierCurveTo(-r * 0.38, r * 0.6, r * 0.48, r * 0.6, r * 0.68, -r * 0.36);
    c.stroke();
  } else if (shape === 'antler') {
    c.strokeStyle = col; c.lineWidth = 5;
    for (const dir of [-1, 1]) {
      c.beginPath();
      c.moveTo(0, r * 0.6);
      c.quadraticCurveTo(dir * r * 0.45, r * 0.3, dir * r * 0.78, -r * 0.52);
      c.stroke();
      for (const [bx, by, tx, ty] of [[0.35, 0.2, 0.55, -0.32], [0.55, -0.05, 0.85, -0.2], [0.68, -0.28, 0.46, -0.78]]) {
        c.lineWidth = 3.5;
        c.beginPath(); c.moveTo(dir * bx * r, by * r); c.lineTo(dir * tx * r, ty * r); c.stroke();
      }
    }
  } else if (shape === 'claw') {
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(-r * 0.66, -r * 0.36);
    c.quadraticCurveTo(r * 0.3, -r * 0.8, r * 0.78, r * 0.62);
    c.quadraticCurveTo(r * 0.14, r * 0.02, -r * 0.56, r * 0.22);
    c.closePath();
    c.fill();
    c.strokeStyle = acc; c.lineWidth = 2.5; c.stroke();
  } else if (shape === 'egg') {
    c.fillStyle = col;
    c.beginPath(); c.ellipse(0, 0, r * 0.58, r * 0.78, 0.12, 0, Math.PI * 2); c.fill();
    c.strokeStyle = acc; c.lineWidth = 2.5;
    c.beginPath(); c.moveTo(-r * 0.38, -r * 0.08); c.lineTo(-r * 0.1, r * 0.08); c.lineTo(r * 0.16, -r * 0.12); c.lineTo(r * 0.4, r * 0.04); c.stroke();
  } else if (shape === 'plate') {
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(0, -r * 0.9);
    c.lineTo(r * 0.66, r * 0.05);
    c.lineTo(r * 0.36, r * 0.84);
    c.lineTo(-r * 0.36, r * 0.84);
    c.lineTo(-r * 0.66, r * 0.05);
    c.closePath();
    c.fill();
    c.strokeStyle = acc; c.lineWidth = 2;
    for (let i = -2; i <= 2; i++) {
      c.beginPath(); c.moveTo(i * r * 0.12, r * 0.7); c.lineTo(i * r * 0.22, -r * 0.35); c.stroke();
    }
  } else if (shape === 'ring') {
    c.strokeStyle = col; c.lineWidth = r * 0.24;
    c.beginPath(); c.arc(0, 0, r * 0.64, 0, Math.PI * 2); c.stroke();
    c.strokeStyle = acc; c.lineWidth = 2;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      c.beginPath();
      c.moveTo(Math.cos(a) * r * 0.5, Math.sin(a) * r * 0.5);
      c.lineTo(Math.cos(a) * r * 0.78, Math.sin(a) * r * 0.78);
      c.stroke();
    }
  } else if (shape === 'tracks') {
    c.strokeStyle = col; c.lineWidth = 3;
    for (let i = -4; i <= 4; i++) {
      const y = i * r * 0.2;
      c.beginPath(); c.moveTo(-r * 0.42, y); c.lineTo(-r * 0.16, y - 5); c.stroke();
      c.beginPath(); c.moveTo(r * 0.42, y); c.lineTo(r * 0.16, y - 5); c.stroke();
    }
  } else if (shape === 'paw') {
    c.fillStyle = col;
    c.beginPath(); c.ellipse(0, r * 0.28, r * 0.48, r * 0.36, 0, 0, Math.PI * 2); c.fill();
    for (const [tx, ty] of [[-0.5, -0.2], [-0.24, -0.45], [0.06, -0.48], [0.34, -0.35], [0.54, -0.1]]) {
      c.beginPath(); c.ellipse(tx * r, ty * r, r * 0.14, r * 0.2, 0, 0, Math.PI * 2); c.fill();
    }
  } else if (shape === 'cone-pine') {
    c.fillStyle = col;
    c.beginPath(); c.ellipse(0, 0, r * 0.52, r * 0.76, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = acc; c.lineWidth = 2;
    for (let y = -3; y <= 3; y++) {
      c.beginPath(); c.moveTo(-r * 0.4, y * r * 0.2); c.quadraticCurveTo(0, y * r * 0.2 + 8, r * 0.4, y * r * 0.2); c.stroke();
    }
  } else {
    // Wing / frill / stem default
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(-r * 0.8, r * 0.35);
    c.quadraticCurveTo(-r * 0.2, -r * 0.85, r * 0.82, -r * 0.25);
    c.quadraticCurveTo(r * 0.2, r * 0.55, -r * 0.8, r * 0.35);
    c.closePath();
    c.fill();
    c.strokeStyle = acc; c.lineWidth = 3; c.stroke();
  }
  c.restore();
}

export const FOSSILS = [
  // ANCIENT SEAS (8)
  { id: 'trilobite', name: 'Trilobite', era: 'seas', age: '500 million years ago', shape: 'trilobite', col: '#d8c39e', acc: '#a88c64', fact: 'Trilobites were armoured sea bugs with crystal eyes made of calcite rock!' },
  { id: 'ammonite', name: 'Ammonite', era: 'seas', age: '180 million years ago', shape: 'spiral', col: '#e8c778', acc: '#9e7432', fact: 'Ammonites were squid-like sea creatures that floated using gas-filled spiral chambers.' },
  { id: 'crinoid', name: 'Sea Lily (Crinoid)', era: 'seas', age: '350 million years ago', shape: 'crinoid', col: '#d2dcc8', acc: '#98ae88', fact: 'Even though they look like underwater flowers, sea lilies are actually animals related to starfish!' },
  { id: 'orthoceras', name: 'Orthoceras Shell', era: 'seas', age: '450 million years ago', shape: 'cone', col: '#dce0e6', acc: '#6a7482', fact: 'Orthoceras lived inside long, straight cone shells and jetted backwards through ancient seas.' },
  { id: 'eurypterid', name: 'Sea Scorpion', era: 'seas', age: '420 million years ago', shape: 'scorpion', col: '#c9a67a', acc: '#8c6842', fact: 'Giant sea scorpions had paddle-shaped back legs for swimming and could grow longer than a bed!' },
  { id: 'dunkleosteus', name: 'Dunkleosteus Jaw', era: 'seas', age: '360 million years ago', shape: 'jaw', col: '#d8ccb8', acc: '#8c7a64', fact: 'Instead of teeth, this armoured prehistoric fish had self-sharpening bony blades!' },
  { id: 'megalodon', name: 'Megalodon Tooth', era: 'seas', age: '15 million years ago', shape: 'tooth', col: '#d2cfc8', acc: '#5e5a54', fact: 'A single Megalodon shark tooth can be as big as a grown-up hand!' },
  { id: 'horseshoe', name: 'Horseshoe Crab', era: 'seas', age: '445 million years ago', shape: 'horseshoe', col: '#cbb28a', acc: '#8a704a', fact: 'Horseshoe crabs are living fossils—they look almost the same today as they did before dinosaurs!' },

  // COAL FOREST (8)
  { id: 'fern', name: 'Giant Fern Frond', era: 'forest', age: '310 million years ago', shape: 'fern', col: '#a8b896', acc: '#6c8258', fact: 'Ancient coal-swamp ferns grew as tall as houses and left crisp leaf prints in dark shale.' },
  { id: 'amber-bug', name: 'Amber Mosquito', era: 'forest', age: '45 million years ago', shape: 'amber', col: '#f2a424', acc: '#ffe078', fact: 'Sticky prehistoric tree resin hardened into golden amber, keeping tiny insects safe for millions of years.' },
  { id: 'meganeura', name: 'Giant Dragonfly', era: 'forest', age: '300 million years ago', shape: 'dragonfly', col: '#c8d6c0', acc: '#8aa884', fact: 'Meganeura had wings as wide as a hawk because ancient Earth had extra oxygen in the air!' },
  { id: 'horsetail', name: 'Calamites Stem', era: 'forest', age: '305 million years ago', shape: 'cone', col: '#b8aa88', acc: '#7e7052', fact: 'Ancient horsetail plants grew into bamboo-like trees thirty metres tall in muddy swamps.' },
  { id: 'arthropleura', name: 'Giant Millipede Tracks', era: 'forest', age: '315 million years ago', shape: 'tracks', col: '#d0ba98', acc: '#947e5c', fact: 'Arthropleura was a peaceful plant-eating millipede as long as a small car!' },
  { id: 'seed-fern', name: 'Seed Fern Leaf', era: 'forest', age: '290 million years ago', shape: 'fern', col: '#d6c69c', acc: '#94865e', fact: 'Unlike modern ferns that make spores, these extinct forest plants grew real seeds on their leaves.' },
  { id: 'cockroach', name: 'Ancient Forest Roach', era: 'forest', age: '310 million years ago', shape: 'trilobite', col: '#b89474', acc: '#785a42', fact: 'Fossil cockroaches scurried across fallen swamp logs 80 million years before the first dinosaur!' },
  { id: 'pine-cone', name: 'Petrified Pine Cone', era: 'forest', age: '150 million years ago', shape: 'cone-pine', col: '#c49a6c', acc: '#7c5634', fact: 'Minerals slowly replaced every woody scale of this pine cone until it turned into solid stone.' },

  // AGE OF REPTILES (8)
  { id: 'archaeopteryx', name: 'Archaeopteryx Feather', era: 'reptiles', age: '150 million years ago', shape: 'feather', col: '#ece0c8', acc: '#b6a488', fact: 'Archaeopteryx had fluffy feathers and wings like a bird, plus tiny sharp teeth and a bony tail like a dino!' },
  { id: 'plesiosaur', name: 'Plesiosaur Flipper', era: 'reptiles', age: '170 million years ago', shape: 'flipper', col: '#dcd2be', acc: '#9e9078', fact: 'Plesiosaurs flew underwater by flapping all four huge paddle-shaped flippers!' },
  { id: 'trex-tooth', name: 'T. rex Tooth', era: 'reptiles', age: '67 million years ago', shape: 'tooth', col: '#efe2c8', acc: '#a89270', fact: 'T. rex teeth were curved like bananas with serrated edges and grew back whenever one fell out.' },
  { id: 'triceratops', name: 'Triceratops Frill', era: 'reptiles', age: '68 million years ago', shape: 'wing', col: '#e2cfb0', acc: '#a68e6a', fact: 'A Triceratops neck frill acted like a shield—and may have flushed bright colours to show off!' },
  { id: 'pterosaur', name: 'Pterosaur Wing Bone', era: 'reptiles', age: '120 million years ago', shape: 'wing', col: '#dfd6c2', acc: '#968c78', fact: 'Pterosaur wings were supported by one super-long fourth finger stretched out along the edge!' },
  { id: 'ichthyosaur', name: 'Ichthyosaur Eye Ring', era: 'reptiles', age: '190 million years ago', shape: 'ring', col: '#e6dcc8', acc: '#988e7a', fact: 'Bony rings protected Ichthyosaur eyes—some as wide as dinner plates—for spotting squid in deep water.' },
  { id: 'stegosaurus', name: 'Stegosaurus Plate', era: 'reptiles', age: '152 million years ago', shape: 'plate', col: '#d8c4a0', acc: '#9c845e', fact: 'Stegosaurus back plates had tiny blood vessels that may have helped warm it up in morning sunshine.' },
  { id: 'dino-egg', name: 'Fossilized Dino Egg', era: 'reptiles', age: '75 million years ago', shape: 'egg', col: '#d8c8b0', acc: '#948268', fact: 'Some dinosaurs built neat volcano-shaped mud nests and sat over their eggs just like birds!' },

  // ICE AGE (8)
  { id: 'mammoth-tusk', name: 'Woolly Mammoth Tusk', era: 'ice', age: '20,000 years ago', shape: 'tusk', col: '#f2e6cc', acc: '#c2ae8a', fact: 'Mammoth tusks grew in rings like trees! Scientists can read them to tell what winter was like.' },
  { id: 'saber-skull', name: 'Saber-Tooth Skull', era: 'ice', age: '14,000 years ago', shape: 'skull', col: '#ece2cf', acc: '#fff6e4', fact: 'Smilodon could open its jaws nearly twice as wide as a modern lion to clear its huge canine teeth.' },
  { id: 'sloth-claw', name: 'Giant Sloth Claw', era: 'ice', age: '18,000 years ago', shape: 'claw', col: '#d4c0a0', acc: '#8c7658', fact: 'Giant ground sloths were as tall as elephants and used curved claws to pull down tasty tree branches.' },
  { id: 'irish-elk', name: 'Irish Elk Antler', era: 'ice', age: '11,000 years ago', shape: 'antler', col: '#dfcfb2', acc: '#9a8668', fact: 'Irish Elk antlers stretched over three metres from tip to tip—and they regrew a fresh pair every year!' },
  { id: 'cave-bear', name: 'Cave Bear Paw', era: 'ice', age: '30,000 years ago', shape: 'paw', col: '#d2be9e', acc: '#8c7454', fact: 'Despite their huge size, Ice Age cave bears were mostly gentle plant-eaters who snoozed in caves.' },
  { id: 'rhino-horn', name: 'Woolly Rhino Horn', era: 'ice', age: '25,000 years ago', shape: 'claw', col: '#cbb898', acc: '#7e6c52', fact: 'Woolly rhinos had thick shaggy coats and used their flat front horn like a snow shovel to find grass!' },
  { id: 'dire-wolf', name: 'Dire Wolf Tooth', era: 'ice', age: '15,000 years ago', shape: 'tooth', col: '#e8e0d2', acc: '#9a9080', fact: 'Thousands of dire wolf fossils were preserved together in the sticky La Brea tar pits.' },
  { id: 'ice-pine', name: 'Frozen Pine Cone', era: 'ice', age: '32,000 years ago', shape: 'cone-pine', col: '#b8a082', acc: '#6e583e', fact: 'Scientists once sprouted a living Ice Age flower from a seed buried in a frozen squirrel burrow!' },
];

export const FOSSIL_BY_ID = Object.fromEntries(FOSSILS.map((f) => [f.id, f]));

export function drawFossil(c, fossil, size = 80) {
  drawByShape(c, size, fossil.shape, fossil.col, fossil.acc);
}

export const VISITORS = [
  { name: 'Professor Fluff', fluff: '#e8dff5', ears: 'up', wears: 'glasses' },
  { name: 'Captain Whiskers', fluff: '#f5d8b2', ears: 'one', wears: 'hat' },
  { name: 'Daisy', fluff: '#ffd6e6', ears: 'flop', wears: 'bow' },
  { name: 'Sprout', fluff: '#cde8c4', ears: 'short', wears: 'leaf' },
  { name: 'Pip', fluff: '#cde4ff', ears: 'up', wears: 'scarf' },
  { name: 'Twigs', fluff: '#e2cba8', ears: 'flop', wears: 'goggles' },
];
