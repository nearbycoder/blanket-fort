// 6 Snowy Ski Jump hills, terrain geometry, bunny judge art, and trophy thumbnails.

export const SUITS = [
  { id: 'crimson', name: 'Alpine Red', jacket: '#e64539', scarf: '#ffd23a', skis: '#1d2350' },
  { id: 'glacier', name: 'Glacier Blue', jacket: '#2986e3', scarf: '#9ff5ff', skis: '#e64539' },
  { id: 'mint', name: 'Peppermint', jacket: '#26b385', scarf: '#ff85b3', skis: '#ffd23a' },
  { id: 'plum', name: 'Aurora Plum', jacket: '#7d52d9', scarf: '#66f7d2', skis: '#ffd23a' },
  { id: 'sunny', name: 'Sunburst', jacket: '#f29f22', scarf: '#ffffff', skis: '#2986e3' },
];

export const HILLS = [
  {
    id: 'bunny-slope', name: 'Bunny Slope', subtitle: 'Cozy Village Ramp',
    kPoint: 35, goldPts: 115, silverPts: 92, bronzePts: 72,
    rampLen: 420, rampDrop: 180, lipX: 460, lipY: 310,
    slopeAngle: 0.43, maxSpeed: 355, updrafts: 2,
    skyTop: '#67b6f5', skyBot: '#e3f5ff', aurora: false,
  },
  {
    id: 'pinecrest', name: 'Pinecrest Ramp', subtitle: 'Evergreen Ridge',
    kPoint: 60, goldPts: 145, silverPts: 118, bronzePts: 92,
    rampLen: 480, rampDrop: 215, lipX: 510, lipY: 335,
    slopeAngle: 0.46, maxSpeed: 405, updrafts: 3,
    skyTop: '#4c94e8', skyBot: '#d9f0ff', aurora: false,
  },
  {
    id: 'maple-valley', name: 'Maple Valley Jump', subtitle: 'Golden Afternoon',
    kPoint: 85, goldPts: 175, silverPts: 145, bronzePts: 112,
    rampLen: 530, rampDrop: 245, lipX: 560, lipY: 360,
    slopeAngle: 0.48, maxSpeed: 455, updrafts: 3,
    skyTop: '#4674cf', skyBot: '#ffd9b8', aurora: false,
  },
  {
    id: 'alpine-ridge', name: 'Alpine Ridge Tower', subtitle: 'High Mountain Steel',
    kPoint: 110, goldPts: 205, silverPts: 170, bronzePts: 135,
    rampLen: 580, rampDrop: 275, lipX: 610, lipY: 385,
    slopeAngle: 0.50, maxSpeed: 505, updrafts: 4,
    skyTop: '#2c5bb8', skyBot: '#b6e2ff', aurora: false,
  },
  {
    id: 'northern-lights', name: 'Northern Lights Peak', subtitle: 'Twilight Aurora',
    kPoint: 135, goldPts: 235, silverPts: 195, bronzePts: 155,
    rampLen: 630, rampDrop: 305, lipX: 660, lipY: 410,
    slopeAngle: 0.51, maxSpeed: 550, updrafts: 4,
    skyTop: '#162559', skyBot: '#39808a', aurora: true,
  },
  {
    id: 'olympic-cloud', name: 'Olympic Cloud Ramp', subtitle: 'Above the Clouds',
    kPoint: 165, goldPts: 270, silverPts: 225, bronzePts: 180,
    rampLen: 690, rampDrop: 340, lipX: 720, lipY: 440,
    slopeAngle: 0.52, maxSpeed: 605, updrafts: 5,
    skyTop: '#1c3b85', skyBot: '#ffe4a8', aurora: false, clouds: true,
  },
];

export const TRICK_NAMES = ['Snowflake Flip', 'Bunny Grab', 'Twister Spin', 'Cloud Somersault'];

// In-run ramp curve y(x) for x in [0 .. hill.lipX]
export function rampY(hill, x) {
  const startX = hill.lipX - hill.rampLen;
  if (x <= startX) return hill.lipY - hill.rampDrop;
  const u = Math.min(1, Math.max(0, (x - startX) / hill.rampLen));
  // Smooth steep descent flattening to slight upward lip curve
  const drop = (1 - Math.pow(1 - u, 1.85)) * hill.rampDrop;
  const lipLift = u > 0.86 ? Math.pow((u - 0.86) / 0.14, 2) * 16 : 0;
  return hill.lipY - hill.rampDrop + drop - lipLift;
}

export function rampSlope(hill, x) {
  const dx = 4;
  return Math.atan2(rampY(hill, x + dx) - rampY(hill, x - dx), dx * 2);
}

// Landing hill ground height y(x) for x >= hill.lipX
export function landingY(hill, x) {
  const dx = Math.max(0, x - hill.lipX);
  const kPx = hill.kPoint * 9.5;
  const baseDrop = 46; // step drop right off the ramp table
  if (dx < kPx * 1.45) {
    // Smooth convex-then-concave landing slope
    const t = dx / (kPx * 1.45);
    const curve = Math.sin(t * Math.PI * 0.5);
    return hill.lipY + baseDrop + dx * Math.tan(hill.slopeAngle) * (0.72 + 0.28 * curve);
  }
  // Flat outrun bowl
  const endDx = kPx * 1.45;
  const endY = hill.lipY + baseDrop + endDx * Math.tan(hill.slopeAngle);
  const extra = dx - endDx;
  return endY + Math.min(45, extra * 0.14);
}

export function landingSlope(hill, x) {
  const dx = 8;
  return Math.atan2(landingY(hill, x + dx) - landingY(hill, x - dx), dx * 2);
}

export function buildUpdrafts(hill) {
  const list = [];
  const kPx = hill.kPoint * 9.5;
  for (let i = 0; i < hill.updrafts; i++) {
    const ux = hill.lipX + 145 + (i + 0.35) * ((kPx * 1.05) / hill.updrafts);
    const gy = landingY(hill, ux);
    list.push({
      x: ux,
      topY: gy - 260,
      botY: gy - 12,
      w: 66,
      strength: 265 + (i % 2) * 45,
      used: false,
    });
  }
  return list;
}

export function makeJudgeSvg(fluff, scarfCol) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="54" height="54">
    <ellipse cx="22" cy="14" rx="6" ry="13" fill="${fluff}" stroke="#1d2350" stroke-width="2.2"/>
    <ellipse cx="42" cy="14" rx="6" ry="13" fill="${fluff}" stroke="#1d2350" stroke-width="2.2"/>
    <circle cx="32" cy="36" r="19" fill="${fluff}" stroke="#1d2350" stroke-width="2.2"/>
    <circle cx="25" cy="33" r="3" fill="#1d2350"/><circle cx="39" cy="33" r="3" fill="#1d2350"/>
    <circle cx="26" cy="32" r="1" fill="#fff"/><circle cx="40" cy="32" r="1" fill="#fff"/>
    <polygon points="30,38 34,38 32,41" fill="#f28bb2"/>
    <path d="M16 49 Q32 56 48 49 L48 56 Q32 63 16 56 Z" fill="${scarfCol}" stroke="#1d2350" stroke-width="2"/>
  </svg>`;
}

export function makeTrophyThumb(hill, distMeters, totalPts, medal) {
  const cv = document.createElement('canvas');
  cv.width = 320;
  cv.height = 200;
  const ctx = cv.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 200);
  g.addColorStop(0, hill.skyTop);
  g.addColorStop(1, hill.skyBot);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 320, 200);

  // Snow slope silhouette
  ctx.fillStyle = '#ffffffcc';
  ctx.beginPath(); ctx.moveTo(0, 145); ctx.quadraticCurveTo(160, 125, 320, 165); ctx.lineTo(320, 200); ctx.lineTo(0, 200); ctx.closePath(); ctx.fill();

  // Golden/Silver/Bronze cup trophy
  const cupCol = medal === 3 ? '#ffd23a' : medal === 2 ? '#dce7f5' : '#e09555';
  const rimCol = medal === 3 ? '#c97a00' : medal === 2 ? '#7388a8' : '#8a4c1b';
  ctx.save();
  ctx.translate(160, 90);
  ctx.fillStyle = cupCol;
  ctx.strokeStyle = rimCol;
  ctx.lineWidth = 3;
  // Handles
  ctx.beginPath(); ctx.arc(-24, -8, 13, Math.PI * 0.5, Math.PI * 1.5); ctx.stroke();
  ctx.beginPath(); ctx.arc(24, -8, 13, -Math.PI * 0.5, Math.PI * 0.5); ctx.stroke();
  // Cup bowl
  ctx.beginPath(); ctx.moveTo(-24, -24); ctx.lineTo(24, -24); ctx.quadraticCurveTo(22, 16, 0, 18); ctx.quadraticCurveTo(-22, 16, -24, -24); ctx.closePath(); ctx.fill(); ctx.stroke();
  // Stem & base
  ctx.fillRect(-5, 18, 10, 16);
  ctx.fillStyle = '#1d2350';
  ctx.beginPath(); ctx.roundRect(-24, 34, 48, 14, 5); ctx.fill();
  ctx.restore();

  ctx.fillStyle = '#1d2350';
  ctx.font = '400 22px "Bagel Fat One", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`${distMeters.toFixed(1)}m · ${totalPts.toFixed(1)} pts`, 160, 174);
  ctx.font = '700 13px "Andika", sans-serif';
  ctx.fillStyle = '#fff';
  ctx.fillText(`Snowy Ski Jump — ${hill.name}`, 160, 24);
  return cv.toDataURL('image/png');
}
