// Scooter Post — 18 cosy village delivery routes across 3 districts!

export const W = 860;
export const H = 540;

export const DISTRICTS = [
  { id: 'morning', name: 'Morning Village', theme: 'morning', desc: 'Sunny flower lanes, warm bakeries & waddling ducks.', grass: '#64bf6d', road: '#d9ccb8', roof: ['#e86452', '#f3ae22', '#4a9ee8', '#9c6ce0'] },
  { id: 'harbour', name: 'Harbour & Mill', theme: 'harbour', desc: 'Riverside cobbles, wooden quays & sleepy dockside cats.', grass: '#52b098', road: '#c8c3b8', roof: ['#3b8de6', '#e8794f', '#2fb98a', '#e8a838'] },
  { id: 'evening', name: 'Starlight Park', theme: 'evening', desc: 'Glowing evening lanterns, twilight gardens & warm pies!', grass: '#376c6e', road: '#8c8a9e', roof: ['#e86e8e', '#f5b841', '#69a2f5', '#a67ff5'] },
];

// Helper to build clean village maps with cottages, lanes, puddles, ducks & sleepy cats.
// Every house has an exact doorstep coordinate right on the road so every delivery is super reachable.
const LAYOUTS = [
  // Grid loop + cross lanes (pattern 0)
  {
    roads: [
      { x: 60, y: 80, w: 740, h: 72 },
      { x: 60, y: 235, w: 740, h: 72 },
      { x: 60, y: 390, w: 740, h: 72 },
      { x: 60, y: 80, w: 76, h: 382 },
      { x: 390, y: 80, w: 76, h: 382 },
      { x: 724, y: 80, w: 76, h: 382 },
    ],
    shop: { x: 185, y: 25, w: 120, h: 52, door: [245, 92], label: 'Oven & Post' },
    houses: [
      { x: 520, y: 25, w: 110, h: 50, door: [575, 92], name: 'Maple Cottage' },
      { x: 175, y: 162, w: 120, h: 66, door: [235, 245], name: 'Clover House' },
      { x: 525, y: 162, w: 120, h: 66, door: [585, 245], name: 'Sunbeam Flat' },
      { x: 175, y: 318, w: 120, h: 66, door: [235, 400], name: 'Teapot Nook' },
      { x: 525, y: 318, w: 120, h: 66, door: [585, 400], name: 'Honey Porch' },
      { x: 345, y: 468, w: 150, h: 52, door: [420, 448], name: 'Garden Gate' },
    ],
    critterSpots: [
      { x: 330, y: 116, axis: 'y' }, { x: 660, y: 116, axis: 'y' },
      { x: 98, y: 210, axis: 'x' }, { x: 428, y: 270, axis: 'y' },
      { x: 762, y: 340, axis: 'x' }, { x: 320, y: 426, axis: 'y' },
      { x: 650, y: 426, axis: 'y' },
    ],
    puddleSpots: [
      [140, 116], [680, 116], [280, 271], [630, 271], [150, 426], [510, 426], [762, 200],
    ],
  },
  // Twin-square boulevard (pattern 1)
  {
    roads: [
      { x: 70, y: 75, w: 720, h: 74 },
      { x: 70, y: 390, w: 720, h: 74 },
      { x: 70, y: 75, w: 76, h: 389 },
      { x: 280, y: 75, w: 74, h: 389 },
      { x: 505, y: 75, w: 74, h: 389 },
      { x: 714, y: 75, w: 76, h: 389 },
      { x: 280, y: 230, w: 299, h: 72 },
    ],
    shop: { x: 148, y: 18, w: 120, h: 52, door: [208, 88], label: 'Quay Bakery' },
    houses: [
      { x: 585, y: 18, w: 115, h: 52, door: [642, 88], name: 'Harbour Loft' },
      { x: 162, y: 195, w: 106, h: 140, door: [130, 265], name: 'Willow Mill' },
      { x: 372, y: 158, w: 118, h: 64, door: [431, 240], name: 'Bell Square' },
      { x: 372, y: 312, w: 118, h: 68, door: [431, 402], name: 'Cobble Row' },
      { x: 592, y: 195, w: 108, h: 140, door: [726, 265], name: 'Anchor Villa' },
      { x: 165, y: 472, w: 120, h: 50, door: [225, 450], name: 'Pier Bench' },
    ],
    critterSpots: [
      { x: 430, y: 112, axis: 'y' }, { x: 317, y: 205, axis: 'x' },
      { x: 542, y: 340, axis: 'x' }, { x: 108, y: 345, axis: 'x' },
      { x: 640, y: 426, axis: 'y' }, { x: 430, y: 266, axis: 'y' },
      { x: 752, y: 185, axis: 'x' },
    ],
    puddleSpots: [
      [350, 112], [650, 112], [108, 190], [542, 185], [317, 345], [585, 426], [752, 355],
    ],
  },
  // Park roundabout & lanes (pattern 2)
  {
    roads: [
      { x: 60, y: 70, w: 740, h: 72 },
      { x: 60, y: 398, w: 740, h: 72 },
      { x: 60, y: 70, w: 76, h: 400 },
      { x: 724, y: 70, w: 76, h: 400 },
      { x: 225, y: 170, w: 410, h: 64 },
      { x: 225, y: 306, w: 410, h: 64 },
      { x: 225, y: 70, w: 72, h: 400 },
      { x: 563, y: 70, w: 72, h: 400 },
    ],
    shop: { x: 365, y: 14, w: 130, h: 52, door: [430, 84], label: 'Lantern Post' },
    houses: [
      { x: 144, y: 175, w: 74, h: 185, door: [122, 265], name: 'Rose Arch' },
      { x: 355, y: 242, w: 150, h: 56, door: [430, 224], name: 'Park Gazebo' },
      { x: 642, y: 175, w: 74, h: 185, door: [738, 265], name: 'Starlight Inn' },
      { x: 85, y: 476, w: 120, h: 48, door: [145, 456], name: 'Owl Corner' },
      { x: 370, y: 476, w: 120, h: 48, door: [430, 456], name: 'Clock Porch' },
      { x: 650, y: 476, w: 120, h: 48, door: [710, 456], name: 'Orchard Door' },
    ],
    critterSpots: [
      { x: 180, y: 106, axis: 'y' }, { x: 680, y: 106, axis: 'y' },
      { x: 261, y: 270, axis: 'x' }, { x: 599, y: 270, axis: 'x' },
      { x: 430, y: 338, axis: 'y' }, { x: 295, y: 434, axis: 'y' },
      { x: 560, y: 434, axis: 'y' },
    ],
    puddleSpots: [
      [295, 106], [565, 106], [98, 190], [762, 345], [430, 202], [180, 434], [650, 434],
    ],
  },
];

const ROUTE_DEFS = [
  // Morning Village (1–6)
  { id: 'p1', d: 0, layout: 0, name: 'Sunny Lane', deliveries: 3, ducks: 2, cats: 1, puddles: 2, item: 'Warm Pie', par: 28 },
  { id: 'p2', d: 0, layout: 0, name: 'Bakery Corner', deliveries: 4, ducks: 2, cats: 2, puddles: 3, item: 'Berry Tart', par: 34 },
  { id: 'p3', d: 0, layout: 1, name: 'Duck Pond Walk', deliveries: 4, ducks: 4, cats: 1, puddles: 3, item: 'Post Parcel', par: 36 },
  { id: 'p4', d: 0, layout: 1, name: 'Clover Green', deliveries: 4, ducks: 3, cats: 2, puddles: 4, item: 'Cheese Pizza', par: 38 },
  { id: 'p5', d: 0, layout: 2, name: 'Teapot Terrace', deliveries: 5, ducks: 3, cats: 3, puddles: 4, item: 'Hot Scones', par: 42 },
  { id: 'p6', d: 0, layout: 2, name: 'Market Square', deliveries: 5, ducks: 4, cats: 3, puddles: 5, item: 'Market Box', par: 44 },
  // Harbour & Mill (7–12)
  { id: 'p7', d: 1, layout: 1, name: 'Willow Bridge', deliveries: 4, ducks: 3, cats: 2, puddles: 4, item: 'Apple Pie', par: 36 },
  { id: 'p8', d: 1, layout: 0, name: 'Millrace Way', deliveries: 4, ducks: 4, cats: 2, puddles: 4, item: 'Flour Sack', par: 38 },
  { id: 'p9', d: 1, layout: 1, name: 'Cobble Steps', deliveries: 5, ducks: 3, cats: 3, puddles: 5, item: 'Pepperoni Pie', par: 42 },
  { id: 'p10', d: 1, layout: 2, name: 'Harbour Quay', deliveries: 5, ducks: 4, cats: 3, puddles: 5, item: 'Fish & Chips', par: 44 },
  { id: 'p11', d: 1, layout: 0, name: 'Lighthouse Pier', deliveries: 5, ducks: 4, cats: 3, puddles: 6, item: 'Sea Parcel', par: 46 },
  { id: 'p12', d: 1, layout: 1, name: 'Boatyard Bend', deliveries: 6, ducks: 4, cats: 3, puddles: 6, item: 'Sailor Pizza', par: 50 },
  // Starlight Park (13–18)
  { id: 'p13', d: 2, layout: 2, name: 'Rose Garden', deliveries: 5, ducks: 3, cats: 3, puddles: 5, item: 'Rose Letter', par: 42 },
  { id: 'p14', d: 2, layout: 0, name: 'Clocktower Plaza', deliveries: 5, ducks: 4, cats: 3, puddles: 5, item: 'Honey Pizza', par: 44 },
  { id: 'p15', d: 2, layout: 1, name: 'Bookshop Mews', deliveries: 5, ducks: 3, cats: 4, puddles: 6, item: 'Story Parcel', par: 46 },
  { id: 'p16', d: 2, layout: 2, name: 'Orchard Hill', deliveries: 6, ducks: 4, cats: 3, puddles: 6, item: 'Cider & Pie', par: 50 },
  { id: 'p17', d: 2, layout: 1, name: 'Starlight Park', deliveries: 6, ducks: 4, cats: 3, puddles: 6, item: 'Night Pizza', par: 52 },
  { id: 'p18', d: 2, layout: 2, name: 'Grand Village Loop', deliveries: 6, ducks: 4, cats: 3, puddles: 7, item: 'Feast Parcel', par: 54 },
];

export const ROUTES = ROUTE_DEFS.map((r, i) => ({
  ...r,
  index: i,
  district: DISTRICTS[r.d],
  map: LAYOUTS[r.layout],
}));

export function buildRouteState(route) {
  const m = route.map;
  // Pick delivery targets deterministically rotated by route index
  const houses = m.houses;
  const targets = [];
  for (let i = 0; i < route.deliveries; i++) {
    const hIdx = (i + route.index) % houses.length;
    targets.push({ ...houses[hIdx], done: false, orderNum: i + 1 });
  }

  // Place ducks & sleepy cats along critter spots
  const critters = [];
  const totalCritters = Math.min(m.critterSpots.length, route.ducks + route.cats);
  for (let i = 0; i < totalCritters; i++) {
    const sp = m.critterSpots[(i + route.index) % m.critterSpots.length];
    const kind = i < route.ducks ? 'duck' : 'cat';
    critters.push({
      kind,
      baseX: sp.x,
      baseY: sp.y,
      x: sp.x,
      y: sp.y,
      axis: sp.axis,
      phase: i * 1.4,
      aside: 0, // > 0 when politely stepped aside after bell!
      asideDir: i % 2 === 0 ? 1 : -1,
      thanked: false,
    });
  }

  // Puddles
  const puddles = [];
  for (let i = 0; i < Math.min(m.puddleSpots.length, route.puddles); i++) {
    const [px, py] = m.puddleSpots[(i + route.index) % m.puddleSpots.length];
    puddles.push({ x: px, y: py, r: 24, cd: 0 });
  }

  return {
    scooter: { x: m.shop.door[0], y: m.shop.door[1] + 24, vx: 0, vy: 0, angle: 0, speed: 0 },
    carrying: false,
    currentTarget: 0,
    targets,
    critters,
    puddles,
    bellRings: [],
    bellCd: 0,
    politeCount: 0,
    splashCount: 0,
    elapsed: 0,
    done: false,
  };
}
