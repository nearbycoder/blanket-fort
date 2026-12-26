// 8 village stations, 14 fresh train treats, animal commuters, and Canvas 2D pastry art.

export const STATIONS = [
  { id: 'meadowbrook', name: 'Meadowbrook Halt', sky: '#8ecae6', hill: '#66b56d', accent: '#f4a261', landmark: 'windmill' },
  { id: 'clover', name: 'Clover Hill', sky: '#9cd8f0', hill: '#52a866', accent: '#e76f51', landmark: 'cottage' },
  { id: 'millpond', name: 'Millpond Bridge', sky: '#84c5e8', hill: '#4b9e78', accent: '#e9c46a', landmark: 'waterwheel' },
  { id: 'acorn', name: 'Acorn Crossing', sky: '#a5d8e8', hill: '#74a852', accent: '#c96f36', landmark: 'oak' },
  { id: 'orchard', name: 'Apple Orchard', sky: '#94d0ed', hill: '#65b359', accent: '#d94c4c', landmark: 'orchard' },
  { id: 'lantern', name: 'Lantern Bridge', sky: '#f2b880', hill: '#5d8a5e', accent: '#ffd166', landmark: 'bridge' },
  { id: 'pinehurst', name: 'Pinehurst Ridge', sky: '#7eb2d9', hill: '#3f7d5b', accent: '#d97a4a', landmark: 'pines' },
  { id: 'harbour', name: 'Harbour End', sky: '#7ab8e0', hill: '#4a8ea3', accent: '#e85d5d', landmark: 'lighthouse' },
];

export const TREATS = [
  { id: 'cinnamon', name: 'Cinnamon Roll', shape: 'swirl', base: '#d9934c', glaze: '#fff8ec', accent: '#8c4a1d' },
  { id: 'pretzel', name: 'Star Pretzel', shape: 'pretzel', base: '#b8682b', glaze: '#fff5e0', accent: '#f5d482' },
  { id: 'berrytart', name: 'Berry Tart', shape: 'tart', base: '#e0aa5c', glaze: '#c9385b', accent: '#5a328a' },
  { id: 'bunnybread', name: 'Sourdough Bunny', shape: 'bunny', base: '#d99f5e', glaze: '#fae2be', accent: '#6e3f19' },
  { id: 'croissant', name: 'Honey Croissant', shape: 'croissant', base: '#e6a045', glaze: '#ffd86b', accent: '#b06319' },
  { id: 'doughnut', name: 'Jam Doughnut', shape: 'ring', base: '#dea054', glaze: '#f06c92', accent: '#ffd166' },
  { id: 'scone', name: 'Lemon Scone', shape: 'scone', base: '#ebd08a', glaze: '#fff599', accent: '#f2c138' },
  { id: 'maple', name: 'Maple Twist', shape: 'twist', base: '#cc7c39', glaze: '#f2b96d', accent: '#7d3e14' },
  { id: 'turnover', name: 'Apple Turnover', shape: 'triangle', base: '#e3a552', glaze: '#fff3d6', accent: '#c94c38' },
  { id: 'bagel', name: 'Poppyseed Bagel', shape: 'ring', base: '#cc8943', glaze: '#e8b36b', accent: '#2b2b36' },
  { id: 'brioche', name: 'Chocolate Brioche', shape: 'swirl', base: '#d9954c', glaze: '#663822', accent: '#f7d89c' },
  { id: 'muffin', name: 'Pumpkin Muffin', shape: 'muffin', base: '#d97834', glaze: '#ffe8b8', accent: '#8c4215' },
  { id: 'gingertrain', name: 'Gingerbread Engine', shape: 'engine', base: '#b5652d', glaze: '#fff8ec', accent: '#e04f4f' },
  { id: 'danish', name: 'Blueberry Danish', shape: 'tart', base: '#e6b263', glaze: '#4c6cc4', accent: '#fff7e6' },
];

export const TREAT_MAP = Object.fromEntries(TREATS.map((t) => [t.id, t]));

export const COMMUTER_ANIMALS = [
  { name: 'Hedgehog Postmaster', color: '#8c6244', ear: 'round' },
  { name: 'Fox Ticket-Taker', color: '#db6c32', ear: 'pointy' },
  { name: 'Badger Gardener', color: '#585b69', ear: 'round' },
  { name: 'Duck Violinist', color: '#f2c43d', ear: 'beak' },
  { name: 'Otter Painter', color: '#7a543e', ear: 'round' },
  { name: 'Rabbit Florist', color: '#e6c5c9', ear: 'long' },
  { name: 'Owl Schoolteacher', color: '#9c6e46', ear: 'tuft' },
  { name: 'Squirrel Clockmaker', color: '#c46b3b', ear: 'pointy' },
  { name: 'Bear Stationmaster', color: '#7d4f2d', ear: 'round' },
  { name: 'Mouse Violinist', color: '#a89fa8', ear: 'round' },
];

export const GLAZE_COLORS = [
  { id: 'vanilla', name: 'Vanilla Cream', hex: '#fff7e6' },
  { id: 'berry', name: 'Raspberry Pink', hex: '#f06c92' },
  { id: 'honey', name: 'Golden Honey', hex: '#ffd566' },
  { id: 'cocoa', name: 'Warm Cocoa', hex: '#6e3d24' },
  { id: 'blueberry', name: 'Blueberry', hex: '#6688e0' },
  { id: 'matcha', name: 'Meadow Mint', hex: '#77cf8e' },
];

export const TOPPINGS = [
  { id: 'stars', name: 'Sugar Stars' },
  { id: 'berries', name: 'Fresh Berries' },
  { id: 'cinnamon', name: 'Cinnamon Dust' },
  { id: 'sprinkles', name: 'Rainbow Sprinkles' },
];

export function drawTreat(c, treat, x, y, r = 28, topping = null) {
  c.save();
  c.translate(x, y);
  c.strokeStyle = '#5c3114';
  c.lineWidth = Math.max(1.8, r * 0.08);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  const sh = treat.shape;
  if (sh === 'swirl') {
    c.fillStyle = treat.base;
    c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.stroke();
    c.strokeStyle = treat.accent; c.lineWidth = r * 0.16;
    c.beginPath();
    for (let a = 0; a < Math.PI * 3.4; a += 0.25) {
      const rr = a * r * 0.075;
      c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    c.stroke();
    c.strokeStyle = treat.glaze; c.lineWidth = r * 0.14;
    c.beginPath(); c.moveTo(-r * 0.65, -r * 0.2); c.quadraticCurveTo(0, r * 0.3, r * 0.65, -r * 0.25); c.stroke();
  } else if (sh === 'pretzel') {
    c.strokeStyle = treat.base; c.lineWidth = r * 0.32;
    c.beginPath();
    c.arc(-r * 0.35, -r * 0.1, r * 0.45, 0, 7);
    c.arc(r * 0.35, -r * 0.1, r * 0.45, 0, 7);
    c.stroke();
    c.fillStyle = treat.glaze;
    for (const [dx, dy] of [[-0.4, -0.3], [0.4, -0.2], [0, 0.2], [-0.2, 0.3], [0.25, 0.32]]) {
      c.fillRect(dx * r - 2, dy * r - 2, 4, 4);
    }
  } else if (sh === 'tart') {
    c.fillStyle = treat.base;
    c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.stroke();
    c.fillStyle = treat.glaze;
    c.beginPath(); c.arc(0, 0, r * 0.72, 0, 7); c.fill();
    c.fillStyle = treat.accent;
    for (let i = 0; i < 6; i++) {
      const a = i * 1.05;
      c.beginPath(); c.arc(Math.cos(a) * r * 0.34, Math.sin(a) * r * 0.34, r * 0.17, 0, 7); c.fill();
    }
  } else if (sh === 'bunny') {
    c.fillStyle = treat.base;
    c.beginPath(); c.ellipse(-r * 0.32, -r * 0.68, r * 0.22, r * 0.48, -0.18, 0, 7); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(r * 0.32, -r * 0.68, r * 0.22, r * 0.48, 0.18, 0, 7); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(0, r * 0.12, r * 0.85, r * 0.72, 0, 0, 7); c.fill(); c.stroke();
    c.fillStyle = treat.accent;
    c.beginPath(); c.arc(-r * 0.24, 0, r * 0.09, 0, 7); c.arc(r * 0.24, 0, r * 0.09, 0, 7); c.fill();
  } else if (sh === 'croissant') {
    c.fillStyle = treat.base;
    c.beginPath();
    c.arc(0, r * 0.22, r * 0.92, Math.PI * 1.08, Math.PI * 1.92);
    c.quadraticCurveTo(0, r * 0.18, -r * 0.88, -r * 0.02);
    c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = treat.glaze; c.lineWidth = r * 0.12;
    c.beginPath(); c.moveTo(-r * 0.35, -r * 0.52); c.lineTo(-r * 0.2, -r * 0.05);
    c.moveTo(r * 0.35, -r * 0.52); c.lineTo(r * 0.2, -r * 0.05); c.stroke();
  } else if (sh === 'ring') {
    c.fillStyle = treat.base;
    c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.stroke();
    c.fillStyle = treat.glaze;
    c.beginPath(); c.arc(0, 0, r * 0.86, 0, 7); c.fill();
    c.fillStyle = '#fff5e4';
    c.beginPath(); c.arc(0, 0, r * 0.32, 0, 7); c.fill(); c.stroke();
    c.fillStyle = treat.accent;
    for (let i = 0; i < 8; i++) {
      const a = i * 0.78;
      c.beginPath(); c.arc(Math.cos(a) * r * 0.6, Math.sin(a) * r * 0.6, r * 0.08, 0, 7); c.fill();
    }
  } else if (sh === 'muffin') {
    c.fillStyle = '#e8c499';
    c.beginPath(); c.moveTo(-r * 0.6, 0); c.lineTo(r * 0.6, 0); c.lineTo(r * 0.45, r * 0.85); c.lineTo(-r * 0.45, r * 0.85); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = treat.base;
    c.beginPath(); c.arc(0, -r * 0.05, r * 0.78, Math.PI, Math.PI * 2); c.quadraticCurveTo(r * 0.85, r * 0.2, 0, r * 0.12); c.quadraticCurveTo(-r * 0.85, r * 0.2, -r * 0.78, -r * 0.05); c.fill(); c.stroke();
    c.fillStyle = treat.glaze;
    c.beginPath(); c.arc(0, -r * 0.34, r * 0.3, 0, 7); c.fill();
  } else if (sh === 'engine') {
    c.fillStyle = treat.base;
    c.beginPath(); c.roundRect(-r * 0.9, -r * 0.3, r * 1.8, r * 0.9, r * 0.2); c.fill(); c.stroke();
    c.beginPath(); c.roundRect(r * 0.1, -r * 0.8, r * 0.75, r * 0.6, r * 0.14); c.fill(); c.stroke();
    c.fillStyle = treat.accent;
    c.beginPath(); c.arc(-r * 0.45, r * 0.62, r * 0.26, 0, 7); c.arc(r * 0.42, r * 0.62, r * 0.26, 0, 7); c.fill(); c.stroke();
    c.strokeStyle = treat.glaze; c.lineWidth = r * 0.1;
    c.strokeRect(r * 0.24, -r * 0.64, r * 0.45, r * 0.32);
  } else {
    // Scone / twist / triangle
    c.fillStyle = treat.base;
    c.beginPath();
    c.moveTo(0, -r * 0.9); c.lineTo(r * 0.92, r * 0.72); c.lineTo(-r * 0.92, r * 0.72); c.closePath();
    c.fill(); c.stroke();
    c.strokeStyle = treat.glaze; c.lineWidth = r * 0.16;
    c.beginPath(); c.moveTo(-r * 0.45, r * 0.1); c.lineTo(r * 0.45, r * 0.1); c.moveTo(-r * 0.25, -r * 0.28); c.lineTo(r * 0.25, -r * 0.28); c.stroke();
  }

  // Optional custom topping for Signature Pastry studio
  if (topping === 'stars') {
    c.fillStyle = '#ffe066';
    for (const [dx, dy] of [[-0.35, -0.25], [0.32, -0.2], [0, 0.28], [0.35, 0.22]]) {
      c.beginPath(); c.arc(dx * r, dy * r, r * 0.12, 0, 7); c.fill();
    }
  } else if (topping === 'berries') {
    for (const [dx, dy, col] of [[-0.3, -0.2, '#e04264'], [0.28, -0.24, '#4b6bd9'], [0.02, 0.24, '#e04264']]) {
      c.fillStyle = col; c.beginPath(); c.arc(dx * r, dy * r, r * 0.16, 0, 7); c.fill();
    }
  } else if (topping === 'sprinkles') {
    const cols = ['#ff6b8b', '#ffd166', '#5cc8ff', '#7ce6a8'];
    for (let i = 0; i < 8; i++) {
      const a = i * 0.8;
      c.strokeStyle = cols[i % 4]; c.lineWidth = Math.max(2, r * 0.08);
      c.beginPath();
      c.moveTo(Math.cos(a) * r * 0.42, Math.sin(a) * r * 0.42);
      c.lineTo(Math.cos(a) * r * 0.56 + 3, Math.sin(a) * r * 0.56 - 2);
      c.stroke();
    }
  } else if (topping === 'cinnamon') {
    c.fillStyle = 'rgba(130, 62, 18, 0.55)';
    for (let i = 0; i < 12; i++) {
      c.beginPath(); c.arc(Math.cos(i * 1.9) * r * 0.45, Math.sin(i * 2.3) * r * 0.4, r * 0.06, 0, 7); c.fill();
    }
  }

  c.restore();
}

export function drawCommuter(c, animal, x, y, r, served, t) {
  c.save();
  c.translate(x, y + (served ? -Math.abs(Math.sin(t * 7)) * 6 : Math.sin(t * 2 + x) * 1.5));
  c.fillStyle = animal.color;
  c.strokeStyle = '#331c0d';
  c.lineWidth = 2;
  // Coat
  c.beginPath(); c.roundRect(-r * 0.62, r * 0.2, r * 1.24, r * 1.1, 8); c.fill(); c.stroke();
  // Ears
  if (animal.ear === 'long') {
    c.beginPath(); c.ellipse(-r * 0.3, -r * 0.85, r * 0.18, r * 0.48, -0.15, 0, 7); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(r * 0.3, -r * 0.85, r * 0.18, r * 0.48, 0.15, 0, 7); c.fill(); c.stroke();
  } else if (animal.ear === 'pointy') {
    c.beginPath(); c.moveTo(-r * 0.55, -r * 0.25); c.lineTo(-r * 0.42, -r * 0.82); c.lineTo(-r * 0.1, -r * 0.4); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(r * 0.55, -r * 0.25); c.lineTo(r * 0.42, -r * 0.82); c.lineTo(r * 0.1, -r * 0.4); c.closePath(); c.fill(); c.stroke();
  } else {
    c.beginPath(); c.arc(-r * 0.42, -r * 0.42, r * 0.24, 0, 7); c.fill(); c.stroke();
    c.beginPath(); c.arc(r * 0.42, -r * 0.42, r * 0.24, 0, 7); c.fill(); c.stroke();
  }
  // Head
  c.beginPath(); c.arc(0, -r * 0.08, r * 0.58, 0, 7); c.fill(); c.stroke();
  // Eyes & smile
  c.fillStyle = '#1f1208';
  c.beginPath(); c.arc(-r * 0.18, -r * 0.12, 2.5, 0, 7); c.arc(r * 0.18, -r * 0.12, 2.5, 0, 7); c.fill();
  c.strokeStyle = '#1f1208'; c.lineWidth = 1.8;
  c.beginPath(); c.arc(0, r * 0.04, r * 0.16, 0.2, Math.PI - 0.2); c.stroke();
  c.restore();
}
