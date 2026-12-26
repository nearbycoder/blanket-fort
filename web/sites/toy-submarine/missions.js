// Bath Submarine Rescue — 24 underwater bathtub toy-rescue missions across 4 zones!

export const W = 880;
export const H = 540;
export const WATER_Y = 82;
export const DISH_X = 128;
export const DISH_Y = 88;

export const ZONES = [
  { id: 'suds', name: 'Shallow Suds', desc: 'Warm bubbly water, rubber ducks & soft sponges.', waterTop: '#4ecce6', waterBot: '#1b7da6', sponge: '#ffd166' },
  { id: 'reef', name: 'Sponge Reefs', desc: 'Tall loofah arches, rising bubble jets & soap bobbers.', waterTop: '#3cc2d9', waterBot: '#15668c', sponge: '#ff9ebb' },
  { id: 'castle', name: 'Sunken Castle', desc: 'Bright plastic turrets, moat currents & royal bath toys!', waterTop: '#33b0d4', waterBot: '#13537a', sponge: '#a78bfa' },
  { id: 'trench', name: 'Deep Bubble Trench', desc: 'Swirling suds, giant ducks & golden bubble caverns!', waterTop: '#269bc7', waterBot: '#0d3b66', sponge: '#6ee7b7' },
];

export const TOY_KINDS = [
  { id: 'frog', name: 'Bath Frog', color: '#4fd68c', accent: '#fff' },
  { id: 'boat', name: 'Toy Boat', color: '#e85a4f', accent: '#fff' },
  { id: 'starfish', name: 'Starfish', color: '#ff8c42', accent: '#ffd23a' },
  { id: 'whale', name: 'Squirty Whale', color: '#45b7ff', accent: '#d8f6ff' },
  { id: 'robot', name: 'Tin Diver', color: '#b4c2d6', accent: '#ffd23a' },
  { id: 'knight', name: 'Castle Knight', color: '#9a6cf0', accent: '#ffe27a' },
  { id: 'octo', name: 'Squid Toy', color: '#f272a8', accent: '#ffe0f0' },
  { id: 'bear', name: 'Snorkel Bear', color: '#c48341', accent: '#7af0ff' },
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

const MISSION_DEFS = [
  // Zone 0: Shallow Suds (1-6)
  { id: 'b1', z: 0, name: 'Duckling Cove', toys: 2, bubbles: 5, currents: 1, bobbers: 0, reefs: 1, castle: false },
  { id: 'b2', z: 0, name: 'Sponge Shelf', toys: 2, bubbles: 6, currents: 1, bobbers: 1, reefs: 2, castle: false },
  { id: 'b3', z: 0, name: 'Bubble Stream', toys: 3, bubbles: 6, currents: 2, bobbers: 1, reefs: 2, castle: false },
  { id: 'b4', z: 0, name: 'Loofah Arch', toys: 3, bubbles: 7, currents: 2, bobbers: 1, reefs: 3, castle: false },
  { id: 'b5', z: 0, name: 'Twin Ducks', toys: 3, bubbles: 7, currents: 2, bobbers: 2, reefs: 2, castle: false },
  { id: 'b6', z: 0, name: 'Soap-Dish Reef', toys: 4, bubbles: 8, currents: 2, bobbers: 2, reefs: 3, castle: false },
  // Zone 1: Sponge Reefs (7-12)
  { id: 'b7', z: 1, name: 'Coral Sponge Maze', toys: 3, bubbles: 7, currents: 2, bobbers: 2, reefs: 4, castle: false },
  { id: 'b8', z: 1, name: 'Rising Jet Alley', toys: 3, bubbles: 8, currents: 3, bobbers: 2, reefs: 3, castle: false },
  { id: 'b9', z: 1, name: 'Bobber Bounce', toys: 4, bubbles: 8, currents: 2, bobbers: 3, reefs: 3, castle: false },
  { id: 'b10', z: 1, name: 'Starfish Grotto', toys: 4, bubbles: 9, currents: 3, bobbers: 2, reefs: 4, castle: false },
  { id: 'b11', z: 1, name: 'Floating Armada', toys: 4, bubbles: 9, currents: 3, bobbers: 3, reefs: 4, castle: false },
  { id: 'b12', z: 1, name: 'Deep Sponge Tunnel', toys: 5, bubbles: 10, currents: 3, bobbers: 3, reefs: 4, castle: false },
  // Zone 2: Sunken Toy Castle (13-18)
  { id: 'b13', z: 2, name: 'Castle Courtyard', toys: 4, bubbles: 8, currents: 2, bobbers: 2, reefs: 2, castle: true },
  { id: 'b14', z: 2, name: 'Moat Current', toys: 4, bubbles: 9, currents: 3, bobbers: 2, reefs: 2, castle: true },
  { id: 'b15', z: 2, name: 'Knight’s Keep', toys: 4, bubbles: 9, currents: 3, bobbers: 3, reefs: 3, castle: true },
  { id: 'b16', z: 2, name: 'Turret Slalom', toys: 5, bubbles: 10, currents: 3, bobbers: 3, reefs: 3, castle: true },
  { id: 'b17', z: 2, name: 'Drawbridge Dive', toys: 5, bubbles: 10, currents: 4, bobbers: 3, reefs: 3, castle: true },
  { id: 'b18', z: 2, name: 'Royal Bathtub Vault', toys: 5, bubbles: 11, currents: 4, bobbers: 3, reefs: 4, castle: true },
  // Zone 3: Deep Bubble Trench (19-24)
  { id: 'b19', z: 3, name: 'Swirling Suds', toys: 5, bubbles: 10, currents: 4, bobbers: 3, reefs: 4, castle: true },
  { id: 'b20', z: 3, name: 'Giant Duck Parade', toys: 5, bubbles: 11, currents: 4, bobbers: 4, reefs: 3, castle: false },
  { id: 'b21', z: 3, name: 'Soap-Bar Canyon', toys: 5, bubbles: 11, currents: 4, bobbers: 4, reefs: 4, castle: true },
  { id: 'b22', z: 3, name: 'Golden Bubble Cave', toys: 6, bubbles: 12, currents: 4, bobbers: 4, reefs: 4, castle: true },
  { id: 'b23', z: 3, name: 'Plughole Current', toys: 6, bubbles: 12, currents: 5, bobbers: 4, reefs: 4, castle: true },
  { id: 'b24', z: 3, name: 'Grand Bath Rescue', toys: 6, bubbles: 14, currents: 5, bobbers: 4, reefs: 4, castle: true },
];

export const MISSIONS = MISSION_DEFS.map((m, idx) => ({ ...m, index: idx, zone: ZONES[m.z] }));

function rectOverlap(x, y, pad, r) {
  return x + pad > r.x && x - pad < r.x + r.w && y + pad > r.y && y - pad < r.y + r.h;
}

export function buildMissionState(mission) {
  const rng = seeded(2029 + mission.index * 4999);
  const reefs = [];

  // Optional sunken plastic castle on tub floor
  const castles = [];
  if (mission.castle) {
    const cx = 420 + Math.round((rng() - 0.5) * 160);
    castles.push({ x: cx - 75, y: H - 150, w: 150, h: 112 });
    // Two solid turret pillars (with a wide swim-through arch or shelf around it)
    reefs.push({ x: cx - 72, y: H - 148, w: 36, h: 110, kind: 'castle' });
    reefs.push({ x: cx + 36, y: H - 148, w: 36, h: 110, kind: 'castle' });
  }

  // Sponge reef formations (always leaving plenty of swim lanes!)
  for (let i = 0; i < mission.reefs; i++) {
    const x = 230 + ((i + 0.35 + rng() * 0.35) / Math.max(1, mission.reefs)) * 560;
    const fromBottom = i % 2 === 0;
    const w = 66 + Math.round(rng() * 34);
    const h = 85 + Math.round(rng() * 70);
    const y = fromBottom ? H - 36 - h : WATER_Y + 65 + Math.round(rng() * 40);
    if (reefs.some((r) => Math.abs((r.x + r.w / 2) - (x + w / 2)) < 95 && Math.abs((r.y + r.h / 2) - (y + h / 2)) < 95)) continue;
    reefs.push({ x: Math.round(x), y: Math.round(y), w, h, kind: 'sponge' });
  }

  // Rising soap-bubble currents
  const currents = [];
  for (let i = 0; i < mission.currents; i++) {
    const x = 250 + ((i + 0.5) / Math.max(1, mission.currents)) * 540 + (rng() - 0.5) * 40;
    currents.push({ x: Math.round(x), w: 54, strength: 195 + rng() * 55, phase: rng() * 6 });
  }

  // Bobbing giant soap bars
  const bobbers = [];
  for (let i = 0; i < mission.bobbers; i++) {
    const x = 270 + ((i + 0.4) / Math.max(1, mission.bobbers)) * 520;
    const baseY = 195 + rng() * 190;
    bobbers.push({
      x: Math.round(x),
      baseY: Math.round(baseY),
      y: baseY,
      amp: 48 + rng() * 44,
      speed: 1.1 + rng() * 0.7,
      phase: rng() * 6.28,
      w: 66,
      h: 34,
      color: i % 2 === 0 ? '#ffb3d9' : '#a8f2d8',
    });
  }

  // Giant floating rubber ducks along the surface
  const ducks = [];
  const duckCount = 2 + (mission.index % 3);
  for (let i = 0; i < duckCount; i++) {
    ducks.push({
      x: 310 + i * 195 + (rng() - 0.5) * 40,
      y: WATER_Y - 12,
      phase: rng() * 6.28,
      dir: i % 2 === 0 ? 1 : -1,
      size: 1 + (i === 1 ? 0.2 : 0),
    });
  }

  // Lost bath toys resting safely on open tub floor / ledges (verified clear of reefs!)
  const toys = [];
  for (let i = 0; i < mission.toys; i++) {
    let tx = 260 + ((i + 0.5) / mission.toys) * 560;
    let ty = H - 62;
    for (let tries = 0; tries < 25; tries++) {
      const cx = 240 + rng() * 585;
      const cy = 220 + rng() * 255;
      if (!reefs.some((r) => rectOverlap(cx, cy, 30, r))) {
        tx = cx; ty = cy; break;
      }
    }
    const kind = TOY_KINDS[(mission.index + i) % TOY_KINDS.length];
    toys.push({ id: i, x: Math.round(tx), y: Math.round(ty), kind, rescued: false, carried: false });
  }

  // Golden collectible bubbles
  const bubbles = [];
  for (let i = 0; i < mission.bubbles; i++) {
    let bx = 220 + rng() * 600, by = 145 + rng() * 320;
    for (let tries = 0; tries < 18; tries++) {
      const cx = 210 + rng() * 615;
      const cy = 140 + rng() * 325;
      if (!reefs.some((r) => rectOverlap(cx, cy, 22, r))) {
        bx = cx; by = cy; break;
      }
    }
    bubbles.push({ x: Math.round(bx), y: Math.round(by), got: false, phase: rng() * 6.28 });
  }

  return {
    sub: { x: 145, y: 165, vx: 0, vy: 0, dir: 1, tilt: 0 },
    claw: { state: 'idle', len: 0, maxLen: 92, carrying: null },
    reefs,
    castles,
    currents,
    bobbers,
    ducks,
    toys,
    bubbles,
    sonarRings: [],
    sonarCd: 0,
    rescuedCount: 0,
    bubblesGot: 0,
    elapsed: 0,
    done: false,
  };
}
