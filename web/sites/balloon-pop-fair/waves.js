// 15 Fairground waves & 10 collectible plushie prizes for Fairground Balloon Pop.

export const W = 960;
export const H = 600;
export const SLING_X = 480;
export const SLING_Y = 515;

export const BALLOON_COLOURS = ['#ff5964', '#38a3f1', '#ffd23a', '#35c78a', '#b366f5', '#ff8c42', '#ff77b7'];

export const WAVES = [
  { id: 1, name: 'Opening Day', darts: 8, wind: 0, windVar: 0, pattern: 'row', count: 6, gold: 1, ducks: 1, tip: 'Pull back the sling and release to fire a dart!' },
  { id: 2, name: 'Bobbing Bunch', darts: 9, wind: 18, windVar: 8, pattern: 'bob', count: 8, gold: 1, ducks: 1, tip: 'Watch the waving wind-sock on the top right!' },
  { id: 3, name: 'Double Decker', darts: 9, wind: -22, windVar: 10, pattern: 'rows2', count: 10, gold: 1, ducks: 2, tip: 'Line up two balloons with one dart for a Combo Streak!' },
  { id: 4, name: 'Pinwheel Spin', darts: 9, wind: 15, windVar: 12, pattern: 'wheel', count: 8, gold: 2, ducks: 1, tip: 'Time your shot as the spinning pinwheel turns past!' },
  { id: 5, name: 'Duck Pond Parade', darts: 10, wind: -28, windVar: 14, pattern: 'zig', count: 9, gold: 2, ducks: 3, tip: 'Hit yellow rubber ducks in the water trough for bonus darts!' },
  { id: 6, name: 'Breezy Arch', darts: 10, wind: 42, windVar: 16, pattern: 'arch', count: 10, gold: 2, ducks: 2, tip: 'Strong breeze! Aim slightly into the wind.' },
  { id: 7, name: 'Starburst Cluster', darts: 10, wind: -35, windVar: 15, pattern: 'cluster', count: 12, gold: 2, ducks: 2, tip: 'Pop the glowing Star Balloon to chain-pop its neighbors!' },
  { id: 8, name: 'Twin Pinwheels', darts: 11, wind: 25, windVar: 18, pattern: 'wheels2', count: 12, gold: 2, ducks: 2, tip: 'Two spinning wheels turning in opposite directions!' },
  { id: 9, name: 'Gusty Canyon', darts: 11, wind: -58, windVar: 22, pattern: 'bob', count: 12, gold: 3, ducks: 2, tip: 'Gusty crosswinds shift the dart mid-flight!' },
  { id: 10, name: 'Carousel Ring', darts: 11, wind: 30, windVar: 20, pattern: 'oval', count: 13, gold: 3, ducks: 3, tip: 'Golden Prize Balloons are worth triple tickets!' },
  { id: 11, name: 'Striped Armour', darts: 12, wind: -40, windVar: 20, pattern: 'armour', count: 12, gold: 2, ducks: 3, tip: 'Striped Super-Balloons take two hits or a Star chain!' },
  { id: 12, name: 'Figure-Eight Flyer', darts: 12, wind: 48, windVar: 24, pattern: 'fig8', count: 13, gold: 3, ducks: 3, tip: 'Track the swooping figure-eight balloons!' },
  { id: 13, name: 'Golden Rush', darts: 12, wind: -55, windVar: 25, pattern: 'goldrush', count: 14, gold: 5, ducks: 3, tip: 'Five shimmering Golden Balloons on deck!' },
  { id: 14, name: 'Double Ferris', darts: 13, wind: 62, windVar: 26, pattern: 'ferris', count: 15, gold: 4, ducks: 3, tip: 'Big spinning fairground wheels in breezy air!' },
  { id: 15, name: 'Grand Finale Carnival', darts: 14, wind: -65, windVar: 30, pattern: 'finale', count: 18, gold: 5, ducks: 4, tip: 'Pop them all for the Grand Carnival Jackpot!' },
];

export function buildWaveBalloons(wave) {
  const list = [];
  const n = wave.count;
  const pushB = (x, y, opts = {}) => {
    const idx = list.length;
    list.push({
      id: idx,
      bx: x,
      by: y,
      x,
      y,
      r: opts.r ?? 24,
      colour: opts.colour ?? BALLOON_COLOURS[idx % BALLOON_COLOURS.length],
      kind: opts.kind ?? 'normal', // 'normal' | 'gold' | 'star' | 'armour'
      hp: opts.kind === 'armour' ? 2 : 1,
      move: opts.move ?? 'bob',
      phase: opts.phase ?? idx * 0.75,
      ampX: opts.ampX ?? 0,
      ampY: opts.ampY ?? 14,
      speed: opts.speed ?? 1.6,
      orbitCx: opts.orbitCx ?? x,
      orbitCy: opts.orbitCy ?? y,
      orbitRx: opts.orbitRx ?? 0,
      orbitRy: opts.orbitRy ?? 0,
      popped: false,
    });
  };

  const p = wave.pattern;
  if (p === 'row' || p === 'bob') {
    for (let i = 0; i < n; i++) {
      const x = 160 + (i / Math.max(1, n - 1)) * 640;
      const y = 175 + (i % 2) * 32;
      pushB(x, y, { ampY: p === 'bob' ? 28 : 10, ampX: p === 'bob' ? 18 : 0, speed: p === 'bob' ? 2.1 : 1.3 });
    }
  } else if (p === 'rows2' || p === 'armour') {
    for (let i = 0; i < n; i++) {
      const row = i % 2;
      const col = Math.floor(i / 2);
      const cols = Math.ceil(n / 2);
      const x = 155 + (col / Math.max(1, cols - 1)) * 650;
      const y = row === 0 ? 145 : 245;
      const kind = p === 'armour' && i % 3 === 0 ? 'armour' : 'normal';
      pushB(x, y, { kind, ampX: row === 0 ? 28 : -28, ampY: 14, speed: 1.7 });
    }
  } else if (p === 'wheel' || p === 'oval') {
    const cx = 480, cy = 225;
    const rx = p === 'oval' ? 250 : 125;
    const ry = p === 'oval' ? 95 : 105;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      pushB(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, {
        move: 'orbit', orbitCx: cx, orbitCy: cy, orbitRx: rx, orbitRy: ry, phase: a, speed: p === 'oval' ? 0.95 : 1.15,
      });
    }
  } else if (p === 'wheels2' || p === 'ferris') {
    const half = Math.floor(n / 2);
    for (let i = 0; i < n; i++) {
      const left = i < half;
      const cx = left ? 290 : 670;
      const cy = 220;
      const k = left ? i : i - half;
      const total = left ? half : n - half;
      const a = (k / total) * Math.PI * 2;
      const r = p === 'ferris' ? 115 : 95;
      pushB(cx, cy, {
        move: 'orbit', orbitCx: cx, orbitCy: cy, orbitRx: r, orbitRy: r * 0.88, phase: a, speed: left ? 1.1 : -1.15,
        kind: p === 'ferris' && i % 5 === 0 ? 'armour' : 'normal',
      });
    }
  } else if (p === 'zig' || p === 'goldrush') {
    for (let i = 0; i < n; i++) {
      const x = 140 + (i / Math.max(1, n - 1)) * 680;
      const y = 145 + (i % 3) * 62;
      pushB(x, y, { ampX: 34, ampY: 26, speed: 2.2 + (i % 3) * 0.35 });
    }
  } else if (p === 'arch') {
    for (let i = 0; i < n; i++) {
      const u = i / Math.max(1, n - 1);
      const x = 140 + u * 680;
      const y = 260 - Math.sin(u * Math.PI) * 135;
      pushB(x, y, { ampY: 22, ampX: 16, speed: 1.9 });
    }
  } else if (p === 'cluster') {
    const centers = [[260, 200], [480, 175], [700, 200]];
    for (let i = 0; i < n; i++) {
      const [cx, cy] = centers[i % 3];
      const slot = Math.floor(i / 3);
      const a = slot * (Math.PI * 2 / 4);
      const rad = slot === 0 ? 0 : 48;
      pushB(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad, {
        kind: slot === 0 ? 'star' : 'normal',
        ampX: 14, ampY: 18, speed: 1.6,
      });
    }
  } else if (p === 'fig8') {
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      pushB(480, 215, { move: 'fig8', orbitCx: 480, orbitCy: 215, orbitRx: 270, orbitRy: 88, phase: a, speed: 0.95 });
    }
  } else {
    // Finale: central wheel + flanking zig-zaggers
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      pushB(480, 215, { move: 'orbit', orbitCx: 480, orbitCy: 215, orbitRx: 115, orbitRy: 95, phase: a, speed: 1.25 });
    }
    for (let i = 0; i < n - 8; i++) {
      const side = i % 2 === 0 ? 185 : 775;
      const y = 135 + Math.floor(i / 2) * 44;
      pushB(side, y, { ampX: 40, ampY: 24, speed: 2.2, kind: i % 4 === 0 ? 'armour' : 'normal' });
    }
  }

  // Upgrade chosen balloons into Star & Golden Prize balloons
  if (list.length >= 4 && !list.some((b) => b.kind === 'star')) {
    list[Math.floor(list.length / 2)].kind = 'star';
    list[Math.floor(list.length / 2)].colour = '#ff6be6';
  }
  let gPlaced = 0;
  for (let i = 0; i < list.length && gPlaced < wave.gold; i++) {
    const idx = (i * 3 + 1) % list.length;
    if (list[idx].kind === 'normal') {
      list[idx].kind = 'gold';
      list[idx].colour = '#ffd23a';
      list[idx].r = 22;
      gPlaced++;
    }
  }
  return list;
}

export const PRIZES = [
  { id: 'duck', name: 'Crown Duck', cost: 40, colour: '#ffd23a', accent: '#ff7a29', desc: 'Squeaks cheerfully on any shelf.' },
  { id: 'bee', name: 'Honey Bee', cost: 90, colour: '#ffcf38', accent: '#2c2238', desc: 'Fuzzy stripes and tiny felt wings.' },
  { id: 'whale', name: 'Pocket Whale', cost: 150, colour: '#47a8e8', accent: '#c9f1ff', desc: 'Stitched with a little water spout.' },
  { id: 'bunny', name: 'Cloud Bunny', cost: 220, colour: '#ffe3ef', accent: '#ff7eb3', desc: 'Floppy ears stuffed with fairground fluff.' },
  { id: 'fox', name: 'Starry Fox', cost: 300, colour: '#ee7b2e', accent: '#fff4de', desc: 'A lucky scarf and a bushy stitched tail.' },
  { id: 'bear', name: 'Patchwork Bear', cost: 400, colour: '#b87a4b', accent: '#e04868', desc: 'Button eyes and a red fairground bowtie.' },
  { id: 'owl', name: 'Velvet Owl', cost: 520, colour: '#7f57bd', accent: '#ffd23a', desc: 'Watches over all your bedtime books.' },
  { id: 'dino', name: 'Minty Dino', cost: 650, colour: '#32ba89', accent: '#ffd23a', desc: 'Soft felt spikes down its whole back.' },
  { id: 'narwhal', name: 'Rainbow Narwhal', cost: 800, colour: '#66c7ff', accent: '#ff85c0', desc: 'A sparkling golden horn full of wishes.' },
  { id: 'horse', name: 'Carousel Pony', cost: 1000, colour: '#fff7e8', accent: '#e04868', desc: 'The grand top-shelf village fair trophy!' },
];

export function drawPlushie(ctx, prize, cx, cy, s = 1) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(s, s);
  const c = prize.colour, a = prize.accent;

  // Soft shadow
  ctx.fillStyle = '#1d235018';
  ctx.beginPath(); ctx.ellipse(0, 26, 22, 6, 0, 0, Math.PI * 2); ctx.fill();

  ctx.lineWidth = 2.4;
  ctx.strokeStyle = '#1d2350';
  ctx.lineJoin = 'round';

  if (prize.id === 'duck') {
    ctx.fillStyle = c;
    ctx.beginPath(); ctx.ellipse(0, 8, 20, 14, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(4, -9, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = a;
    ctx.beginPath(); ctx.ellipse(16, -7, 7, 4, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Little crown
    ctx.fillStyle = '#ff5964';
    ctx.beginPath(); ctx.moveTo(-4, -20); ctx.lineTo(-2, -29); ctx.lineTo(4, -24); ctx.lineTo(10, -29); ctx.lineTo(12, -20); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (prize.id === 'bee') {
    ctx.fillStyle = '#d9f6ff';
    ctx.beginPath(); ctx.ellipse(-7, -14, 9, 12, -0.4, 0, Math.PI * 2); ctx.ellipse(7, -14, 9, 12, 0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = c;
    ctx.beginPath(); ctx.ellipse(0, 4, 21, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = a;
    ctx.fillRect(-10, -10, 6, 28);
    ctx.fillRect(2, -10, 6, 28);
  } else if (prize.id === 'whale' || prize.id === 'narwhal') {
    ctx.fillStyle = c;
    ctx.beginPath(); ctx.ellipse(-2, 5, 22, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(16, 4); ctx.lineTo(28, -6); ctx.lineTo(25, 14); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = a;
    ctx.beginPath(); ctx.ellipse(-4, 13, 15, 7, 0, 0, Math.PI * 2); ctx.fill();
    if (prize.id === 'narwhal') {
      ctx.fillStyle = '#ffd23a';
      ctx.beginPath(); ctx.moveTo(-20, -2); ctx.lineTo(-34, -14); ctx.lineTo(-17, 5); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
  } else if (prize.id === 'bunny') {
    ctx.fillStyle = c;
    ctx.beginPath(); ctx.ellipse(-9, -18, 6, 15, -0.2, 0, Math.PI * 2); ctx.ellipse(9, -18, 6, 15, 0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 3, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = a;
    ctx.beginPath(); ctx.ellipse(0, 12, 8, 5, 0, 0, Math.PI * 2); ctx.fill();
  } else if (prize.id === 'fox' || prize.id === 'owl') {
    ctx.fillStyle = c;
    ctx.beginPath(); ctx.moveTo(-17, -6); ctx.lineTo(-14, -24); ctx.lineTo(-3, -14); ctx.moveTo(17, -6); ctx.lineTo(14, -24); ctx.lineTo(3, -14); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 3, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = a;
    ctx.beginPath(); ctx.ellipse(0, 11, 13, 9, 0, 0, Math.PI * 2); ctx.fill();
  } else if (prize.id === 'dino') {
    ctx.fillStyle = a;
    for (const sx of [-12, -3, 6]) {
      ctx.beginPath(); ctx.moveTo(sx, -14); ctx.lineTo(sx + 4, -23); ctx.lineTo(sx + 9, -14); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    ctx.fillStyle = c;
    ctx.beginPath(); ctx.ellipse(0, 4, 21, 17, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (prize.id === 'horse') {
    ctx.fillStyle = a;
    ctx.beginPath(); ctx.arc(-4, -12, 12, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = c;
    ctx.beginPath(); ctx.ellipse(0, 7, 20, 14, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(10, -8, 11, 9, 0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffd23a';
    ctx.fillRect(-5, -1, 10, 16);
  } else {
    // Patchwork bear
    ctx.fillStyle = c;
    ctx.beginPath(); ctx.arc(-14, -14, 8, 0, Math.PI * 2); ctx.arc(14, -14, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 3, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f5dec2';
    ctx.beginPath(); ctx.ellipse(0, 10, 10, 8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = a;
    ctx.beginPath(); ctx.moveTo(0, 21); ctx.lineTo(-9, 16); ctx.lineTo(-9, 26); ctx.moveTo(0, 21); ctx.lineTo(9, 16); ctx.lineTo(9, 26); ctx.closePath(); ctx.fill();
  }

  // Cute button eyes
  ctx.fillStyle = '#1d2350';
  const ex = prize.id === 'duck' ? 7 : prize.id === 'whale' || prize.id === 'narwhal' ? -9 : 7;
  const ey = prize.id === 'duck' ? -11 : 0;
  if (prize.id === 'duck' || prize.id === 'whale' || prize.id === 'narwhal' || prize.id === 'horse') {
    ctx.beginPath(); ctx.arc(ex, ey, 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(ex + 1, ey - 1, 1, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.beginPath(); ctx.arc(-7, 0, 3, 0, Math.PI * 2); ctx.arc(7, 0, 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(-6, -1, 1, 0, Math.PI * 2); ctx.arc(8, -1, 1, 0, Math.PI * 2); ctx.fill();
  }

  ctx.restore();
}

export function makePrizeThumb(prize, tickets) {
  const cv = document.createElement('canvas');
  cv.width = 300;
  cv.height = 200;
  const ctx = cv.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 200);
  g.addColorStop(0, '#fff3db');
  g.addColorStop(1, '#ffd9a8');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 300, 200);
  // Awning top stripes
  for (let i = 0; i < 10; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#e04868' : '#fff7e6';
    ctx.fillRect(i * 30, 0, 30, 24);
  }
  drawPlushie(ctx, prize, 150, 108, 2.0);
  ctx.fillStyle = '#1d2350';
  ctx.font = '400 20px "Bagel Fat One", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(prize.name, 150, 184);
  ctx.font = '700 12px "Andika", sans-serif';
  ctx.fillStyle = '#8c233c';
  ctx.fillText(`Fairground Prize · ${tickets} Tickets`, 150, 44);
  return cv.toDataURL('image/png');
}
