// Soapbox Derby — 18 handcrafted downhill village hills across 3 cups!

export const CUPS = [
  { id: 'meadow', name: 'Meadow Lanes', desc: 'Gentle clover slopes, hay bales & sunny wooden ramps.', grass: '#54b257', grass2: '#469c49', road: '#7b8494', verge: '#f0e2c4' },
  { id: 'village', name: 'Cobble Village', desc: 'Winding bakery lanes, puddle splashes & stone bridges.', grass: '#4d9f62', grass2: '#3f8a52', road: '#8c837a', verge: '#e8d9bd' },
  { id: 'heights', name: 'Windmill Heights', desc: 'Fast switchbacks, double ramps & grand derby speed strips!', grass: '#3e9168', grass2: '#327b57', road: '#6f7887', verge: '#f2e6cc' },
];

function seeded(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const HILL_DEFS = [
  // Meadow Lanes (1–6)
  { id: 'h1', cup: 0, name: 'Clover Slope', length: 3400, roadW: 250, curveAmp: 75, curveFreq: 0.0018, parTime: 16, bales: 7, puddles: 4, ramps: 5, boosts: 5, stars: 10 },
  { id: 'h2', cup: 0, name: 'Daisy Bend', length: 3700, roadW: 245, curveAmp: 105, curveFreq: 0.0021, parTime: 17, bales: 9, puddles: 5, ramps: 5, boosts: 6, stars: 12 },
  { id: 'h3', cup: 0, name: 'Mill Pond Dip', length: 3900, roadW: 240, curveAmp: 95, curveFreq: 0.0023, parTime: 18, bales: 9, puddles: 8, ramps: 6, boosts: 6, stars: 12 },
  { id: 'h4', cup: 0, name: 'Apple Orchard Run', length: 4200, roadW: 235, curveAmp: 120, curveFreq: 0.0024, parTime: 19, bales: 12, puddles: 6, ramps: 7, boosts: 6, stars: 14 },
  { id: 'h5', cup: 0, name: 'Haystack Chicane', length: 4400, roadW: 230, curveAmp: 135, curveFreq: 0.0026, parTime: 20, bales: 15, puddles: 6, ramps: 7, boosts: 7, stars: 14 },
  { id: 'h6', cup: 0, name: 'Buttercup Ridge', length: 4700, roadW: 228, curveAmp: 140, curveFreq: 0.0025, parTime: 21, bales: 14, puddles: 7, ramps: 8, boosts: 8, stars: 16 },
  // Cobble Village (7–12)
  { id: 'h7', cup: 1, name: 'Bakery Hill', length: 4500, roadW: 226, curveAmp: 125, curveFreq: 0.0027, parTime: 20, bales: 13, puddles: 8, ramps: 7, boosts: 7, stars: 14 },
  { id: 'h8', cup: 1, name: 'Market Cobbles', length: 4700, roadW: 224, curveAmp: 145, curveFreq: 0.0028, parTime: 21, bales: 15, puddles: 9, ramps: 8, boosts: 8, stars: 15 },
  { id: 'h9', cup: 1, name: 'Clocktower Drop', length: 5000, roadW: 220, curveAmp: 150, curveFreq: 0.0030, parTime: 22, bales: 16, puddles: 9, ramps: 9, boosts: 9, stars: 16 },
  { id: 'h10', cup: 1, name: 'Duck Bridge Sprint', length: 5100, roadW: 218, curveAmp: 130, curveFreq: 0.0031, parTime: 22, bales: 15, puddles: 12, ramps: 9, boosts: 9, stars: 16 },
  { id: 'h11', cup: 1, name: 'Postbox S-Bend', length: 5300, roadW: 215, curveAmp: 165, curveFreq: 0.0032, parTime: 23, bales: 18, puddles: 10, ramps: 9, boosts: 10, stars: 18 },
  { id: 'h12', cup: 1, name: 'Lantern Alley', length: 5600, roadW: 215, curveAmp: 170, curveFreq: 0.0030, parTime: 24, bales: 19, puddles: 10, ramps: 10, boosts: 10, stars: 18 },
  // Windmill Heights (13–18)
  { id: 'h13', cup: 2, name: 'Gusty Crest', length: 5400, roadW: 214, curveAmp: 160, curveFreq: 0.0032, parTime: 23, bales: 18, puddles: 10, ramps: 10, boosts: 11, stars: 18 },
  { id: 'h14', cup: 2, name: 'Pine Switchback', length: 5700, roadW: 212, curveAmp: 180, curveFreq: 0.0034, parTime: 24, bales: 20, puddles: 11, ramps: 11, boosts: 11, stars: 20 },
  { id: 'h15', cup: 2, name: 'Quarry Leap', length: 5900, roadW: 210, curveAmp: 165, curveFreq: 0.0033, parTime: 25, bales: 20, puddles: 12, ramps: 13, boosts: 12, stars: 20 },
  { id: 'h16', cup: 2, name: 'Balloon Valley', length: 6100, roadW: 208, curveAmp: 185, curveFreq: 0.0035, parTime: 25, bales: 21, puddles: 12, ramps: 12, boosts: 13, stars: 20 },
  { id: 'h17', cup: 2, name: 'Rainbow Viaduct', length: 6300, roadW: 206, curveAmp: 175, curveFreq: 0.0036, parTime: 26, bales: 22, puddles: 13, ramps: 13, boosts: 14, stars: 22 },
  { id: 'h18', cup: 2, name: 'Grand Derby Summit', length: 6800, roadW: 206, curveAmp: 190, curveFreq: 0.0035, parTime: 28, bales: 24, puddles: 14, ramps: 15, boosts: 15, stars: 24 },
];

export const HILLS = HILL_DEFS.map((d, idx) => ({ ...d, index: idx, cupInfo: CUPS[d.cup] }));

export function roadCenterX(hill, z) {
  return Math.sin(z * hill.curveFreq + hill.index * 1.1) * hill.curveAmp
    + Math.sin(z * hill.curveFreq * 0.48 + hill.index * 2.3) * (hill.curveAmp * 0.42);
}

// Deterministic build of road features & roadside props for a hill
export function buildHillItems(hill) {
  const rng = seeded(1009 + hill.index * 7919);
  const items = [];
  const margin = 360;
  const span = hill.length - margin - 260;

  const place = (kind, count, minGap) => {
    for (let i = 0; i < count; i++) {
      const z = margin + ((i + 0.25 + rng() * 0.55) / count) * span;
      const lane = (rng() * 1.5 - 0.75); // -0.75..+0.75 of half road width
      if (items.some((o) => Math.abs(o.z - z) < minGap && Math.abs(o.lane - lane) < 0.45)) continue;
      items.push({ kind, z, lane, hit: false });
    }
  };

  place('boost', hill.boosts, 140);
  place('ramp', hill.ramps, 180);
  place('puddle', hill.puddles, 150);
  place('bale', hill.bales, 140);
  place('star', hill.stars, 90);

  // Roadside cottages, trees & flowers
  const props = [];
  for (let z = 140; z < hill.length + 300; z += 155) {
    const side = rng() < 0.5 ? -1 : 1;
    const r = rng();
    const kind = r < 0.22 ? 'cottage' : r < 0.72 ? 'tree' : 'flowers';
    props.push({ z, side, offset: 52 + rng() * 68, kind, color: rng() < 0.5 ? '#e86858' : '#ffd23a' });
  }

  return { items, props };
}
