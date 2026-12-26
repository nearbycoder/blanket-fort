// Alpine tracks, sled customisations, and canvas art for Bobsled Run.

export const PAINTS = [
  { id: 'crimson', name: 'Alpine Red', main: '#e64539', stripe: '#ffd23a', dark: '#8c1d18' },
  { id: 'cobalt', name: 'Glacier Blue', main: '#2575d6', stripe: '#9ff0ff', dark: '#103c78' },
  { id: 'mint', name: 'Peppermint', main: '#2ab889', stripe: '#ffffff', dark: '#11634a' },
  { id: 'gold', name: 'Sunburst', main: '#f3a722', stripe: '#ffffff', dark: '#945b05' },
  { id: 'berry', name: 'Frost Berry', main: '#d94d8c', stripe: '#ffe07a', dark: '#781c47' },
  { id: 'aurora', name: 'Aurora Violet', main: '#7a52d9', stripe: '#66f7d2', dark: '#3d2182' },
  { id: 'tangerine', name: 'Tangerine', main: '#f06b29', stripe: '#fff08a', dark: '#8c3309' },
  { id: 'polar', name: 'Polar Silver', main: '#dce7f5', stripe: '#e64539', dark: '#5e7391' },
];

export const CREW_ANIMALS = [
  { id: 'penguin', name: 'Penguin', fur: '#2b395c', belly: '#fff', cheek: '#ff9eb5', helm: '#e64539', bonus: 'speed' },
  { id: 'fox', name: 'Snow Fox', fur: '#ee7b2e', belly: '#fff7ea', cheek: '#ffb088', helm: '#2b7ec9', bonus: 'curve' },
  { id: 'bear', name: 'Polar Bear', fur: '#f4f8fc', belly: '#dce8f5', cheek: '#ffb5c5', helm: '#2ab889', bonus: 'boost' },
  { id: 'owl', name: 'Snowy Owl', fur: '#d9c8b4', belly: '#fff', cheek: '#ffd23a', helm: '#7a52d9', bonus: 'curve' },
  { id: 'husky', name: 'Husky', fur: '#7d8fa8', belly: '#f5f8fc', cheek: '#ff9eb5', helm: '#f3a722', bonus: 'speed' },
  { id: 'bunny', name: 'Alpine Bunny', fur: '#f5dce6', belly: '#fff', cheek: '#ff8fb8', helm: '#d94d8c', bonus: 'boost' },
];

export const STRIPES = [
  { id: 'bolt', name: 'Lightning Bolt' },
  { id: 'stars', name: 'Alpine Stars' },
  { id: 'chevron', name: 'Ice Chevrons' },
  { id: 'checker', name: 'Race Checkers' },
];

export function defaultTeam() {
  return { paint: 0, stripe: 0, pilot: 0, brakeman: 1, crewSize: 2 };
}

export function teamStats(team) {
  const p = CREW_ANIMALS[team.pilot] ?? CREW_ANIMALS[0];
  const b = CREW_ANIMALS[team.brakeman] ?? CREW_ANIMALS[1];
  let speed = 6.5 + (team.crewSize === 4 ? 1.2 : 0.4);
  let curve = 6.5 + (team.crewSize === 2 ? 1.2 : 0.3);
  let boost = 6.5;
  for (const m of [p, b]) {
    if (m.bonus === 'speed') speed += 1.1;
    if (m.bonus === 'curve') curve += 1.1;
    if (m.bonus === 'boost') boost += 1.1;
  }
  return {
    speed: Math.min(10, speed),
    curve: Math.min(10, curve),
    boost: Math.min(10, boost),
  };
}

export const TRACKS = [
  {
    id: 'pine-chute', name: 'Pine Chute', zone: 'Lower Woods',
    length: 2200, skyTop: '#56a8e8', skyBot: '#d9f2ff', iceTint: '#d8f1ff',
    gold: 23.5, silver: 27.0, bronze: 31.5,
    curves: [[0.14, 0.30, 0.7], [0.42, 0.60, -0.8], [0.72, 0.88, 0.75]],
    seed: 101, hazards: 6, boosts: 9,
  },
  {
    id: 'frosty-meadow', name: 'Frosty Meadow', zone: 'Sunny Valley',
    length: 2500, skyTop: '#4c9ce6', skyBot: '#fff3d6', iceTint: '#e2f5ff',
    gold: 25.5, silver: 29.2, bronze: 34.0,
    curves: [[0.10, 0.26, -0.95], [0.34, 0.50, 1.05], [0.58, 0.74, -0.9], [0.80, 0.92, 0.85]],
    seed: 202, hazards: 8, boosts: 11,
  },
  {
    id: 'icicle-bend', name: 'Icicle Bend', zone: 'Crystal Gorge',
    length: 2750, skyTop: '#3378c8', skyBot: '#b6e6ff', iceTint: '#cef0ff',
    gold: 27.5, silver: 31.5, bronze: 36.5,
    curves: [[0.12, 0.28, 1.25], [0.32, 0.48, -1.25], [0.56, 0.72, 1.15], [0.76, 0.90, -1.1]],
    seed: 303, hazards: 10, boosts: 12,
  },
  {
    id: 'chalet-sprint', name: 'Chalet Sprint', zone: 'Alpine Village',
    length: 2900, skyTop: '#4580d6', skyBot: '#ffd6c2', iceTint: '#dff2ff',
    gold: 28.5, silver: 32.5, bronze: 37.5,
    curves: [[0.08, 0.22, -1.1], [0.26, 0.42, 1.35], [0.48, 0.62, -1.3], [0.68, 0.80, 1.2], [0.84, 0.94, -0.9]],
    seed: 404, hazards: 11, boosts: 13,
  },
  {
    id: 'glacier-hairpin', name: 'Glacier Hairpin', zone: 'Blue Ice Wall',
    length: 3150, skyTop: '#245aa8', skyBot: '#9ad8fa', iceTint: '#c4ecff',
    gold: 30.8, silver: 35.0, bronze: 40.5,
    curves: [[0.10, 0.25, 1.45], [0.28, 0.44, -1.5], [0.50, 0.68, 1.45], [0.72, 0.88, -1.4]],
    seed: 505, hazards: 13, boosts: 14,
  },
  {
    id: 'snowflake-serpent', name: 'Snowflake Serpent', zone: 'High Ridge',
    length: 3350, skyTop: '#2f5099', skyBot: '#c9d9ff', iceTint: '#d6ecff',
    gold: 32.5, silver: 37.0, bronze: 42.5,
    curves: [[0.08, 0.20, -1.35], [0.22, 0.36, 1.45], [0.38, 0.52, -1.55], [0.56, 0.70, 1.5], [0.74, 0.90, -1.4]],
    seed: 606, hazards: 14, boosts: 15,
  },
  {
    id: 'aurora-tube', name: 'Aurora Ice Tube', zone: 'Starry Summit',
    length: 3550, skyTop: '#162559', skyBot: '#39808a', iceTint: '#c8f5ff',
    gold: 34.0, silver: 38.8, bronze: 44.5,
    curves: [[0.10, 0.24, 1.55], [0.28, 0.42, -1.55], [0.46, 0.62, 1.6], [0.66, 0.80, -1.6], [0.84, 0.94, 1.25]],
    seed: 707, hazards: 15, boosts: 16, aurora: true,
  },
  {
    id: 'summit-lightning', name: 'Summit Lightning', zone: 'Olympic Peak',
    length: 3850, skyTop: '#1c3b7a', skyBot: '#ffc987', iceTint: '#dcf4ff',
    gold: 36.2, silver: 41.2, bronze: 47.0,
    curves: [[0.07, 0.19, -1.5], [0.21, 0.34, 1.65], [0.36, 0.50, -1.65], [0.53, 0.67, 1.7], [0.70, 0.83, -1.65], [0.85, 0.95, 1.4]],
    seed: 808, hazards: 17, boosts: 18,
  },
];

// Deterministic PRNG for track item layout
function mulberry(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Track curvature at progress p in [0..1]
export function trackCurveAt(track, p) {
  let c = 0;
  for (const [start, end, amp] of track.curves) {
    if (p >= start && p <= end) {
      const u = (p - start) / (end - start);
      c += Math.sin(u * Math.PI) * amp;
    }
  }
  return c;
}

export function buildTrackItems(track) {
  const rng = mulberry(track.seed);
  const items = [];
  // Golden speed-boost arrows placed along exciting banked racing lines
  for (let i = 0; i < track.boosts; i++) {
    const p = 0.08 + (i + 0.35 + rng() * 0.3) * (0.84 / track.boosts);
    const curve = trackCurveAt(track, p);
    // Ideal line leans into the banked wall slightly
    const lane = Math.max(-0.72, Math.min(0.72, curve * 0.36 + (rng() - 0.5) * 0.45));
    items.push({ kind: 'boost', z: p * track.length, lane, hit: false });
  }
  // Snowmen and ice bumps, placed away from boost arrows
  for (let i = 0; i < track.hazards; i++) {
    const p = 0.11 + (i + 0.45 + rng() * 0.3) * (0.80 / track.hazards);
    const z = p * track.length;
    let lane = (rng() - 0.5) * 1.35;
    // Keep clear of nearby boost arrows
    for (const b of items) {
      if (Math.abs(b.z - z) < 95 && Math.abs(b.lane - lane) < 0.42) {
        lane = lane > 0 ? -0.58 : 0.58;
      }
    }
    const sub = rng() < 0.52 ? 'snowman' : 'icebump';
    items.push({ kind: sub, z, lane, hit: false });
  }
  items.sort((a, b) => a.z - b.z);
  return items;
}

// Draw an animal crew head with helmet and goggles
function drawCrewHead(ctx, animal, x, y, r) {
  ctx.save();
  ctx.translate(x, y);
  // Ears
  ctx.fillStyle = animal.fur;
  if (animal.id === 'bunny') {
    ctx.beginPath();
    ctx.ellipse(-r * 0.45, -r * 1.15, r * 0.28, r * 0.65, -0.25, 0, Math.PI * 2);
    ctx.ellipse(r * 0.45, -r * 1.15, r * 0.28, r * 0.65, 0.25, 0, Math.PI * 2);
    ctx.fill();
  } else if (animal.id === 'fox' || animal.id === 'husky') {
    ctx.beginPath();
    ctx.moveTo(-r * 0.7, -r * 0.4); ctx.lineTo(-r * 0.45, -r * 1.25); ctx.lineTo(-r * 0.05, -r * 0.65);
    ctx.moveTo(r * 0.7, -r * 0.4); ctx.lineTo(r * 0.45, -r * 1.25); ctx.lineTo(r * 0.05, -r * 0.65);
    ctx.fill();
  } else if (animal.id === 'bear') {
    ctx.beginPath();
    ctx.arc(-r * 0.65, -r * 0.65, r * 0.35, 0, Math.PI * 2);
    ctx.arc(r * 0.65, -r * 0.65, r * 0.35, 0, Math.PI * 2);
    ctx.fill();
  }
  // Head
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  // Helmet dome
  ctx.fillStyle = animal.helm;
  ctx.beginPath();
  ctx.arc(0, -r * 0.1, r * 1.04, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = Math.max(1.2, r * 0.18);
  ctx.beginPath();
  ctx.arc(0, -r * 0.1, r * 0.92, Math.PI * 1.12, Math.PI * 1.88);
  ctx.stroke();
  // Goggles
  ctx.fillStyle = '#9fe8ff';
  ctx.strokeStyle = '#1d2350';
  ctx.lineWidth = Math.max(1.2, r * 0.16);
  ctx.beginPath();
  ctx.roundRect(-r * 0.72, -r * 0.25, r * 1.44, r * 0.56, r * 0.25);
  ctx.fill();
  ctx.stroke();
  // Glint
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.ellipse(-r * 0.28, -r * 0.04, r * 0.18, r * 0.1, -0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// Side-profile preview of the bobsled for Shed & Backpack thumbnail
export function drawSledSide(ctx, team, x, y, scale = 1, t = 0) {
  const paint = PAINTS[team.paint] ?? PAINTS[0];
  const pilot = CREW_ANIMALS[team.pilot] ?? CREW_ANIMALS[0];
  const brake = CREW_ANIMALS[team.brakeman] ?? CREW_ANIMALS[1];
  const stripe = STRIPES[team.stripe] ?? STRIPES[0];

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Steel runners
  ctx.strokeStyle = '#1d2350';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-64, 24);
  ctx.lineTo(56, 24);
  ctx.quadraticCurveTo(72, 24, 74, 12);
  ctx.stroke();
  ctx.strokeStyle = '#d4e9ff';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-60, 22);
  ctx.lineTo(56, 22);
  ctx.stroke();

  // Struts
  ctx.strokeStyle = '#33466b';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(-40, 12); ctx.lineTo(-42, 22);
  ctx.moveTo(32, 12); ctx.lineTo(35, 22);
  ctx.stroke();

  // Crew seated inside
  const crew = team.crewSize === 4
    ? [brake, pilot, brake, pilot]
    : [brake, pilot];
  const xs = team.crewSize === 4 ? [-38, -14, 10, 32] : [-24, 16];
  for (let i = 0; i < crew.length; i++) {
    const bob = Math.sin(t * 9 + i) * 1.2;
    drawCrewHead(ctx, crew[i], xs[i], -14 + bob, 11);
    // Scarf fluttering
    ctx.strokeStyle = paint.stripe;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(xs[i] - 6, -4 + bob);
    ctx.quadraticCurveTo(xs[i] - 18, -6 + Math.sin(t * 14 + i) * 3, xs[i] - 25, -2 + bob);
    ctx.stroke();
  }

  // Sleek bobsled shell
  ctx.fillStyle = paint.main;
  ctx.strokeStyle = paint.dark;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-58, 14);
  ctx.lineTo(-56, -8);
  ctx.quadraticCurveTo(-36, -12, -20, -6);
  ctx.lineTo(28, -8);
  ctx.quadraticCurveTo(60, -8, 70, 8);
  ctx.quadraticCurveTo(72, 14, 58, 14);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Stripe motif
  ctx.fillStyle = paint.stripe;
  ctx.strokeStyle = paint.stripe;
  if (stripe.id === 'bolt') {
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-48, 4); ctx.lineTo(-10, 4); ctx.lineTo(0, -1); ctx.lineTo(48, 4);
    ctx.stroke();
  } else if (stripe.id === 'stars') {
    for (const sx of [-36, -10, 16, 40]) {
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = (i * Math.PI) / 5;
        const rr = i % 2 ? 2.5 : 5.5;
        ctx.lineTo(sx + Math.sin(a) * rr, 3 - Math.cos(a) * rr);
      }
      ctx.closePath();
      ctx.fill();
    }
  } else if (stripe.id === 'chevron') {
    ctx.lineWidth = 3.5;
    for (const sx of [-34, -14, 6, 26]) {
      ctx.beginPath();
      ctx.moveTo(sx, -2); ctx.lineTo(sx + 8, 3); ctx.lineTo(sx, 8);
      ctx.stroke();
    }
  } else {
    for (let i = 0; i < 9; i++) {
      ctx.fillRect(-44 + i * 10, i % 2 ? 0 : 4, 8, 4);
    }
  }

  // Front glossy highlight
  ctx.fillStyle = '#ffffff66';
  ctx.beginPath();
  ctx.ellipse(42, -1, 16, 3.5, 0.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

// Rear chase view of the sled during the race
export function drawSledRear(ctx, team, x, y, tilt, boosting, ghost = false, t = 0) {
  const paint = PAINTS[team.paint] ?? PAINTS[0];
  const pilot = CREW_ANIMALS[team.pilot] ?? CREW_ANIMALS[0];
  const brake = CREW_ANIMALS[team.brakeman] ?? CREW_ANIMALS[1];

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tilt);
  if (ghost) ctx.globalAlpha = 0.45;

  // Shadow on ice
  ctx.fillStyle = ghost ? '#66f7ff44' : '#102c5255';
  ctx.beginPath();
  ctx.ellipse(0, 26, 34, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  // Boost jet aura
  if (boosting && !ghost) {
    const fl = 18 + Math.sin(t * 45) * 6;
    const g = ctx.createRadialGradient(0, 12, 4, 0, 18, fl + 16);
    g.addColorStop(0, '#fff7a8');
    g.addColorStop(0.5, '#ff9838cc');
    g.addColorStop(1, '#ff450000');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 16, fl + 16, 0, Math.PI * 2);
    ctx.fill();
  }

  // Runners
  ctx.fillStyle = ghost ? '#9ff6ff' : '#1d2350';
  ctx.fillRect(-24, 16, 6, 12);
  ctx.fillRect(18, 16, 6, 12);

  // Crew heads visible above cowl
  drawCrewHead(ctx, pilot, 0, -24, 11);
  drawCrewHead(ctx, brake, 0, -10, 13);

  // Rear cowl body
  ctx.fillStyle = ghost ? '#6beeff' : paint.main;
  ctx.strokeStyle = ghost ? '#ffffff' : paint.dark;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-29, 14);
  ctx.quadraticCurveTo(-32, -10, -14, -14);
  ctx.lineTo(14, -14);
  ctx.quadraticCurveTo(32, -10, 29, 14);
  ctx.quadraticCurveTo(0, 20, -29, 14);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Rear racing stripe & number badge
  ctx.fillStyle = ghost ? '#ffffffaa' : paint.stripe;
  ctx.fillRect(-5, -13, 10, 28);
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(0, 2, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1d2350';
  ctx.font = '700 11px "Andika", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(team.crewSize === 4 ? '4X' : '2X', 0, 3);

  ctx.restore();
}

export function makeTeamThumb(team) {
  const cv = document.createElement('canvas');
  cv.width = 320;
  cv.height = 200;
  const ctx = cv.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 200);
  g.addColorStop(0, '#3a8ee0');
  g.addColorStop(0.58, '#cbeeff');
  g.addColorStop(0.58, '#e8f7ff');
  g.addColorStop(1, '#9fd5f5');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 320, 200);
  // Snow peaks
  ctx.fillStyle = '#ffffffaa';
  ctx.beginPath();
  ctx.moveTo(0, 116); ctx.lineTo(65, 58); ctx.lineTo(130, 116);
  ctx.moveTo(110, 116); ctx.lineTo(205, 42); ctx.lineTo(300, 116);
  ctx.fill();
  drawSledSide(ctx, team, 160, 128, 1.65, 0);
  return cv.toDataURL('image/png');
}
