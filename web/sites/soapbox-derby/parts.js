// Soapbox Derby — 12 bodies, 12 wheels, 12 paints/stripes, 12 hoods/spoilers/flags + cart renderer.

export const BODIES = [
  { id: 'crate', name: 'Classic Crate', speed: 7, grip: 8, jump: 7, shape: 'crate' },
  { id: 'rocket', name: 'Rocket Nose', speed: 10, grip: 6, jump: 8, shape: 'rocket' },
  { id: 'bullet', name: 'Bullet Streamer', speed: 9, grip: 8, jump: 7, shape: 'bullet' },
  { id: 'tub', name: 'Bathtub Cruiser', speed: 6, grip: 9, jump: 9, shape: 'tub' },
  { id: 'roadster', name: 'Vintage Roadster', speed: 9, grip: 9, jump: 6, shape: 'roadster' },
  { id: 'wedge', name: 'Cheese Wedge', speed: 10, grip: 7, jump: 7, shape: 'wedge' },
  { id: 'churn', name: 'Milk Churn', speed: 7, grip: 8, jump: 9, shape: 'churn' },
  { id: 'teacup', name: 'Teacup Buggy', speed: 7, grip: 10, jump: 8, shape: 'teacup' },
  { id: 'acorn', name: 'Acorn Pod', speed: 8, grip: 9, jump: 8, shape: 'acorn' },
  { id: 'train', name: 'Steam Boiler', speed: 9, grip: 7, jump: 8, shape: 'train' },
  { id: 'boat', name: 'Rowboat Hull', speed: 8, grip: 8, jump: 9, shape: 'boat' },
  { id: 'shark', name: 'Shark Fin', speed: 10, grip: 8, jump: 7, shape: 'shark' },
];

export const WHEELS = [
  { id: 'spoked', name: 'Spoked Bike', rim: '#f0f4ff', tire: '#2c334a', hub: '#ffd23a', kind: 'spoked', speed: 8, grip: 8 },
  { id: 'pram', name: 'Pram Whitewall', rim: '#ffffff', tire: '#303647', hub: '#e85a4f', kind: 'whitewall', speed: 8, grip: 9 },
  { id: 'tractor', name: 'Tractor Chunky', rim: '#f3ae22', tire: '#242936', hub: '#fff', kind: 'chunky', speed: 7, grip: 10 },
  { id: 'barrel', name: 'Wooden Barrel', rim: '#c48341', tire: '#6e421b', hub: '#ffd23a', kind: 'wood', speed: 7, grip: 8 },
  { id: 'slick', name: 'Racing Slick', rim: '#ff5e4d', tire: '#1e2230', hub: '#ffe27a', kind: 'slick', speed: 10, grip: 7 },
  { id: 'trike', name: 'Tricycle Red', rim: '#e04238', tire: '#2b3040', hub: '#fff', kind: 'trike', speed: 8, grip: 8 },
  { id: 'skate', name: 'Roller Skate', rim: '#ff8cc6', tire: '#53c6f2', hub: '#fff', kind: 'skate', speed: 9, grip: 7 },
  { id: 'star', name: 'Star Hub', rim: '#ffd23a', tire: '#2b2d52', hub: '#ff6b9e', kind: 'star', speed: 9, grip: 8 },
  { id: 'wagon', name: 'Wagon Iron', rim: '#a86932', tire: '#4c5261', hub: '#d8dde8', kind: 'spoked', speed: 7, grip: 9 },
  { id: 'button', name: 'Giant Button', rim: '#58c996', tire: '#256b4d', hub: '#fff', kind: 'button', speed: 8, grip: 9 },
  { id: 'brass', name: 'Brass Gear', rim: '#e8b339', tire: '#6b4a13', hub: '#fff0b8', kind: 'gear', speed: 8, grip: 9 },
  { id: 'rainbow', name: 'Rainbow Rim', rim: '#9a6cf0', tire: '#222842', hub: '#7af0ff', kind: 'rainbow', speed: 9, grip: 9 },
];

export const PAINTS = [
  { id: 'cherry', name: 'Cherry Stripe', base: '#de4538', accent: '#ffd23a', pattern: 'stripe' },
  { id: 'sky', name: 'Sky Checkers', base: '#3d9ae8', accent: '#ffffff', pattern: 'check' },
  { id: 'marigold', name: 'Marigold Sun', base: '#f3ae22', accent: '#fff4c2', pattern: 'stripe' },
  { id: 'pine', name: 'Pine Planks', base: '#2c8c5e', accent: '#b7f0c8', pattern: 'planks' },
  { id: 'berry', name: 'Berry Polka', base: '#c94c8e', accent: '#ffe0f0', pattern: 'dots' },
  { id: 'midnight', name: 'Midnight Stars', base: '#2c3575', accent: '#ffd66b', pattern: 'stars' },
  { id: 'mint', name: 'Mint Flames', base: '#34b89a', accent: '#ff8c42', pattern: 'flame' },
  { id: 'tangerine', name: 'Tangerine V', base: '#eb752f', accent: '#fff', pattern: 'chevron' },
  { id: 'lavender', name: 'Lavender Bolt', base: '#8c64e0', accent: '#7af0ff', pattern: 'stripe' },
  { id: 'coral', name: 'Coral Gingham', base: '#f06e6e', accent: '#ffd6d6', pattern: 'check' },
  { id: 'honey', name: 'Honey Bees', base: '#f5be36', accent: '#2b2520', pattern: 'bands' },
  { id: 'varnish', name: 'Oak Varnish', base: '#c48141', accent: '#8c5320', pattern: 'planks' },
];

export const EXTRAS = [
  { id: 'pennant', name: 'Checkered Flag', jump: 7 },
  { id: 'wing', name: 'Wooden Spoiler', jump: 9 },
  { id: 'funnel', name: 'Tin Funnel', jump: 7 },
  { id: 'pinwheel', name: 'Spin Pinwheel', jump: 8 },
  { id: 'horn', name: 'Brass Horn', jump: 7 },
  { id: 'teddy', name: 'Teddy Co-Pilot', jump: 8 },
  { id: 'plane', name: 'Paper Glider', jump: 10 },
  { id: 'bunting', name: 'Party Bunting', jump: 8 },
  { id: 'rocket', name: 'Twin Boosters', jump: 10 },
  { id: 'daisy', name: 'Daisy Bouquet', jump: 8 },
  { id: 'periscope', name: 'Periscope Tube', jump: 8 },
  { id: 'duck', name: 'Rubber Duck', jump: 9 },
];

export function defaultCart() {
  return { body: 0, wheel: 0, paint: 0, extra: 0 };
}

export function cartStats(cart) {
  const b = BODIES[cart.body] ?? BODIES[0];
  const w = WHEELS[cart.wheel] ?? WHEELS[0];
  const e = EXTRAS[cart.extra] ?? EXTRAS[0];
  return {
    speed: Math.round((b.speed * 0.65 + w.speed * 0.35) * 10) / 10,
    grip: Math.round((b.grip * 0.5 + w.grip * 0.5) * 10) / 10,
    jump: Math.round((b.jump * 0.6 + e.jump * 0.4) * 10) / 10,
  };
}

function drawWheelSide(ctx, x, y, r, w, spin) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(spin);
  ctx.fillStyle = w.tire;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = w.rim;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.68, 0, Math.PI * 2);
  ctx.fill();

  if (w.kind === 'spoked' || w.kind === 'gear') {
    ctx.strokeStyle = w.tire;
    ctx.lineWidth = 2;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * r * 0.68, Math.sin(a) * r * 0.68);
      ctx.stroke();
    }
  } else if (w.kind === 'star') {
    ctx.fillStyle = w.hub;
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = i * Math.PI / 5;
      const rr = i % 2 ? r * 0.28 : r * 0.62;
      ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    ctx.closePath();
    ctx.fill();
  } else if (w.kind === 'button') {
    ctx.fillStyle = w.tire;
    for (const [bx, by] of [[-3, -3], [3, -3], [-3, 3], [3, 3]]) {
      ctx.beginPath();
      ctx.arc(bx, by, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (w.kind === 'rainbow') {
    const cols = ['#ff5e5b', '#ffd23a', '#4fd68c', '#45b7ff', '#a772ff'];
    cols.forEach((col, i) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, r * 0.66, (i / 5) * Math.PI * 2, ((i + 1) / 5) * Math.PI * 2);
      ctx.closePath();
      ctx.fill();
    });
  }
  ctx.fillStyle = w.hub;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function bodyPathSide(ctx, shape) {
  ctx.beginPath();
  if (shape === 'rocket') {
    ctx.moveTo(-46, 12); ctx.lineTo(-42, -16); ctx.lineTo(18, -16); ctx.quadraticCurveTo(54, -8, 56, 4); ctx.quadraticCurveTo(48, 14, 22, 14); ctx.lineTo(-46, 12);
  } else if (shape === 'bullet') {
    ctx.moveTo(-46, 12); ctx.quadraticCurveTo(-48, -16, -12, -18); ctx.lineTo(28, -14); ctx.quadraticCurveTo(52, -6, 52, 12);
  } else if (shape === 'tub') {
    ctx.moveTo(-44, -14); ctx.lineTo(44, -14); ctx.quadraticCurveTo(42, 16, 22, 16); ctx.lineTo(-24, 16); ctx.quadraticCurveTo(-46, 16, -44, -14);
  } else if (shape === 'wedge') {
    ctx.moveTo(-46, 14); ctx.lineTo(-42, -20); ctx.lineTo(52, 6); ctx.lineTo(50, 14);
  } else if (shape === 'roadster') {
    ctx.moveTo(-46, 12); ctx.lineTo(-44, -14); ctx.lineTo(-8, -14); ctx.lineTo(0, -6); ctx.lineTo(48, -6); ctx.lineTo(50, 12);
  } else if (shape === 'boat') {
    ctx.moveTo(-44, -10); ctx.lineTo(50, -12); ctx.quadraticCurveTo(42, 14, 18, 15); ctx.lineTo(-34, 15); ctx.lineTo(-44, -10);
  } else if (shape === 'teacup') {
    ctx.moveTo(-36, -14); ctx.lineTo(36, -14); ctx.quadraticCurveTo(36, 16, 0, 16); ctx.quadraticCurveTo(-36, 16, -36, -14);
  } else if (shape === 'acorn') {
    ctx.ellipse(0, 0, 44, 18, 0, 0, Math.PI * 2);
  } else if (shape === 'shark') {
    ctx.moveTo(-46, 12); ctx.lineTo(-40, -12); ctx.lineTo(-6, -14); ctx.lineTo(8, -28); ctx.lineTo(20, -12); ctx.lineTo(54, 4); ctx.lineTo(46, 14);
  } else if (shape === 'train') {
    ctx.roundRect(-46, -18, 86, 32, 10);
  } else if (shape === 'churn') {
    ctx.moveTo(-44, 14); ctx.lineTo(-40, -16); ctx.lineTo(24, -16); ctx.lineTo(38, -8); ctx.lineTo(46, -8); ctx.lineTo(46, 14);
  } else {
    // classic crate
    ctx.roundRect(-46, -16, 92, 30, 8);
  }
  ctx.closePath();
}

// Draw side-view cart for garage preview & backpack thumbnail
export function drawCartSide(ctx, cart, cx, cy, scale = 1, time = 0) {
  const b = BODIES[cart.body] ?? BODIES[0];
  const w = WHEELS[cart.wheel] ?? WHEELS[0];
  const p = PAINTS[cart.paint] ?? PAINTS[0];
  const e = EXTRAS[cart.extra] ?? EXTRAS[0];

  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  // Ground shadow
  ctx.fillStyle = '#00000028';
  ctx.beginPath();
  ctx.ellipse(0, 28, 56, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  // Driver bunny silhouette peeking out!
  ctx.fillStyle = '#f5d3a6';
  ctx.beginPath();
  ctx.ellipse(-6, -24, 12, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  // Ears waving in wind
  ctx.beginPath();
  ctx.ellipse(-18, -32, 10, 4.5, -0.35, 0, Math.PI * 2);
  ctx.ellipse(-14, -36, 9, 4, -0.15, 0, Math.PI * 2);
  ctx.fill();
  // Goggles
  ctx.fillStyle = '#3f9fdc';
  ctx.strokeStyle = '#1d2350';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, -25, 5, 0, Math.PI * 2);
  ctx.fill(); ctx.stroke();

  // Steering wheel
  ctx.strokeStyle = '#5c3919';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(12, -12); ctx.lineTo(6, -24);
  ctx.stroke();

  // Extra behind/on body
  if (e.id === 'pennant') {
    ctx.strokeStyle = '#6e421b'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-36, -14); ctx.lineTo(-40, -48); ctx.stroke();
    ctx.fillStyle = '#ffd23a';
    ctx.beginPath(); ctx.moveTo(-40, -48); ctx.lineTo(-16, -42 + Math.sin(time * 6) * 2); ctx.lineTo(-40, -34); ctx.closePath(); ctx.fill();
  } else if (e.id === 'wing') {
    ctx.fillStyle = p.accent; ctx.strokeStyle = '#1d2350'; ctx.lineWidth = 2;
    ctx.fillRect(-44, -26, 6, 14);
    ctx.beginPath(); ctx.roundRect(-54, -32, 26, 8, 4); ctx.fill(); ctx.stroke();
  } else if (e.id === 'funnel') {
    ctx.fillStyle = '#d6dde8'; ctx.strokeStyle = '#3c455c'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(22, -14); ctx.lineTo(18, -32); ctx.lineTo(34, -32); ctx.lineTo(30, -14); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (e.id === 'pinwheel') {
    ctx.strokeStyle = '#6e421b'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(-36, -14); ctx.lineTo(-36, -40); ctx.stroke();
    ctx.save(); ctx.translate(-36, -40); ctx.rotate(time * 5);
    ['#ff5e5b', '#ffd23a', '#4fd68c', '#45b7ff'].forEach((col, i) => {
      ctx.rotate(Math.PI / 2); ctx.fillStyle = col;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(11, -4); ctx.lineTo(8, 5); ctx.closePath(); ctx.fill();
    });
    ctx.restore();
  } else if (e.id === 'horn') {
    ctx.fillStyle = '#f3ae22';
    ctx.beginPath(); ctx.moveTo(24, -14); ctx.lineTo(42, -24); ctx.lineTo(42, -10); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#de4538'; ctx.beginPath(); ctx.arc(22, -17, 5, 0, Math.PI * 2); ctx.fill();
  } else if (e.id === 'teddy') {
    ctx.fillStyle = '#b06d38';
    ctx.beginPath(); ctx.arc(-26, -24, 9, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(-32, -31, 4, 0, Math.PI * 2); ctx.arc(-20, -31, 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1d2350'; ctx.beginPath(); ctx.arc(-23, -25, 1.5, 0, Math.PI * 2); ctx.fill();
  } else if (e.id === 'plane') {
    ctx.fillStyle = '#fff'; ctx.strokeStyle = '#3f9fdc'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(42, -24); ctx.lineTo(12, -30); ctx.lineTo(18, -16); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (e.id === 'bunting') {
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-40, -32); ctx.quadraticCurveTo(0, -24, 38, -26); ctx.stroke();
    ['#ff5e5b', '#ffd23a', '#4fd68c', '#45b7ff'].forEach((c, i) => {
      const bx = -28 + i * 18; ctx.fillStyle = c;
      ctx.beginPath(); ctx.moveTo(bx, -29); ctx.lineTo(bx + 10, -28); ctx.lineTo(bx + 5, -18); ctx.closePath(); ctx.fill();
    });
  } else if (e.id === 'rocket') {
    ctx.fillStyle = '#d6dde8'; ctx.strokeStyle = '#1d2350'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(-56, -12, 18, 12, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ff9c38'; ctx.beginPath(); ctx.moveTo(-56, -9); ctx.lineTo(-68 - Math.sin(time * 20) * 4, -6); ctx.lineTo(-56, -3); ctx.fill();
  } else if (e.id === 'daisy') {
    for (let i = 0; i < 3; i++) {
      const dx = -34 + i * 7, dy = -26 - (i === 1 ? 6 : 0);
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(dx, dy, 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffd23a'; ctx.beginPath(); ctx.arc(dx, dy, 3, 0, Math.PI * 2); ctx.fill();
    }
  } else if (e.id === 'periscope') {
    ctx.strokeStyle = '#f3ae22'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-24, -14); ctx.lineTo(-24, -38); ctx.lineTo(-12, -38); ctx.stroke();
    ctx.fillStyle = '#7af0ff'; ctx.fillRect(-14, -41, 4, 6);
  } else if (e.id === 'duck') {
    ctx.fillStyle = '#ffd633';
    ctx.beginPath(); ctx.ellipse(30, -18, 9, 6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(36, -24, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ff7a29'; ctx.beginPath(); ctx.moveTo(40, -24); ctx.lineTo(46, -22); ctx.lineTo(40, -20); ctx.fill();
  }

  // Body fill & pattern clipped inside body
  ctx.save();
  bodyPathSide(ctx, b.shape);
  ctx.fillStyle = p.base;
  ctx.fill();
  ctx.clip();

  ctx.fillStyle = p.accent;
  ctx.strokeStyle = p.accent;
  if (p.pattern === 'stripe') {
    ctx.fillRect(-60, -4, 130, 8);
  } else if (p.pattern === 'check') {
    for (let x = -50; x < 60; x += 12) {
      ctx.fillRect(x, -6, 6, 6);
      ctx.fillRect(x + 6, 0, 6, 6);
    }
  } else if (p.pattern === 'dots') {
    for (let x = -40; x <= 44; x += 16) {
      ctx.beginPath(); ctx.arc(x, -4, 4, 0, Math.PI * 2); ctx.arc(x + 8, 6, 4, 0, Math.PI * 2); ctx.fill();
    }
  } else if (p.pattern === 'stars') {
    for (let x = -34; x <= 38; x += 24) {
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = i * Math.PI / 5, rr = i % 2 ? 3 : 7;
        ctx.lineTo(x + Math.cos(a) * rr, Math.sin(a) * rr);
      }
      ctx.closePath(); ctx.fill();
    }
  } else if (p.pattern === 'planks') {
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-60, -5); ctx.lineTo(60, -5); ctx.moveTo(-60, 5); ctx.lineTo(60, 5); ctx.stroke();
  } else if (p.pattern === 'flame') {
    ctx.beginPath(); ctx.moveTo(56, -6); ctx.quadraticCurveTo(20, -10, 4, -2); ctx.quadraticCurveTo(22, 4, 0, 10); ctx.lineTo(56, 12); ctx.closePath(); ctx.fill();
  } else if (p.pattern === 'chevron') {
    ctx.lineWidth = 4;
    for (let x = -30; x <= 30; x += 18) {
      ctx.beginPath(); ctx.moveTo(x - 6, -12); ctx.lineTo(x + 4, 0); ctx.lineTo(x - 6, 12); ctx.stroke();
    }
  } else if (p.pattern === 'bands') {
    for (let x = -36; x <= 40; x += 20) ctx.fillRect(x, -26, 8, 52);
  }
  ctx.restore();

  // Body outline
  bodyPathSide(ctx, b.shape);
  ctx.strokeStyle = '#1d2350';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Number badge
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(0, 1, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1d2350';
  ctx.font = '700 11px Andika, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String((cart.body + 1) * 7 % 99 || 7), 0, 1);

  // Wheels
  const spin = time * 4;
  drawWheelSide(ctx, -28, 16, 14, w, spin);
  drawWheelSide(ctx, 28, 16, 14, w, spin);

  ctx.restore();
}

// Draw top-down racing view of the player's soapbox cart on the hill
export function drawCartTop(ctx, cart, x, y, angle, airH, time) {
  const b = BODIES[cart.body] ?? BODIES[0];
  const w = WHEELS[cart.wheel] ?? WHEELS[0];
  const p = PAINTS[cart.paint] ?? PAINTS[0];
  const e = EXTRAS[cart.extra] ?? EXTRAS[0];

  // Ground shadow
  ctx.save();
  ctx.translate(x + airH * 0.25, y + airH * 0.35 + 6);
  ctx.rotate(angle);
  ctx.fillStyle = 'rgba(15,24,42,0.32)';
  ctx.beginPath();
  ctx.ellipse(0, 0, 18, 28, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  const liftScale = 1 + airH * 0.008;
  ctx.save();
  ctx.translate(x, y - airH * 0.65);
  ctx.rotate(angle);
  ctx.scale(liftScale, liftScale);

  // 4 wheels sticking out sides
  ctx.fillStyle = w.tire;
  for (const [wx, wy] of [[-18, -14], [18, -14], [-18, 15], [18, 15]]) {
    ctx.beginPath();
    ctx.roundRect(wx - 4, wy - 7, 8, 14, 3);
    ctx.fill();
    ctx.fillStyle = w.rim;
    ctx.fillRect(wx - 1.5, wy - 4, 3, 8);
    ctx.fillStyle = w.tire;
  }

  // Wooden chassis shape pointing UP (forward = -y)
  ctx.fillStyle = p.base;
  ctx.strokeStyle = '#1d2350';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  if (b.shape === 'rocket' || b.shape === 'wedge' || b.shape === 'shark') {
    ctx.moveTo(0, -30); ctx.lineTo(16, -6); ctx.lineTo(15, 25); ctx.lineTo(-15, 25); ctx.lineTo(-16, -6); ctx.closePath();
  } else if (b.shape === 'teacup' || b.shape === 'acorn') {
    ctx.ellipse(0, 0, 16, 26, 0, 0, Math.PI * 2);
  } else {
    ctx.roundRect(-15, -26, 30, 52, 10);
  }
  ctx.fill();
  ctx.stroke();

  // Center accent stripe
  ctx.fillStyle = p.accent;
  ctx.fillRect(-4, -22, 8, 44);

  // Driver bunny head & ears
  ctx.fillStyle = '#f5d3a6';
  ctx.beginPath();
  ctx.arc(0, 4, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(-5, 11, 3.2, 7, 0.25, 0, Math.PI * 2);
  ctx.ellipse(5, 11, 3.2, 7, -0.25, 0, Math.PI * 2);
  ctx.fill();

  // Extra detail
  if (e.id === 'wing') {
    ctx.fillStyle = p.accent; ctx.strokeStyle = '#1d2350'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(-18, 18, 36, 7, 3); ctx.fill(); ctx.stroke();
  } else if (e.id === 'pennant') {
    ctx.fillStyle = '#ffd23a';
    ctx.beginPath(); ctx.moveTo(-10, 20); ctx.lineTo(-10 + Math.sin(time * 12) * 3, 35); ctx.lineTo(-2, 24); ctx.closePath(); ctx.fill();
  } else if (e.id === 'duck') {
    ctx.fillStyle = '#ffd633'; ctx.beginPath(); ctx.arc(0, -18, 5, 0, Math.PI * 2); ctx.fill();
  } else if (e.id === 'rocket') {
    ctx.fillStyle = '#ff9c38';
    ctx.beginPath(); ctx.moveTo(-8, 25); ctx.lineTo(-5, 34 + Math.sin(time * 24) * 3); ctx.lineTo(-2, 25); ctx.fill();
    ctx.beginPath(); ctx.moveTo(2, 25); ctx.lineTo(5, 34 + Math.cos(time * 24) * 3); ctx.lineTo(8, 25); ctx.fill();
  }

  ctx.restore();
}

export function makeCartThumb(cart) {
  const cv = document.createElement('canvas');
  cv.width = 220;
  cv.height = 150;
  const ctx = cv.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 150);
  g.addColorStop(0, '#c8ecff');
  g.addColorStop(0.62, '#e8f7ff');
  g.addColorStop(0.62, '#6cc25b');
  g.addColorStop(1, '#4ea345');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 220, 150);
  drawCartSide(ctx, cart, 110, 92, 1.35, 0);
  const url = cv.toDataURL('image/webp', 0.85);
  return url.startsWith('data:image/webp') ? url : cv.toDataURL('image/png');
}
