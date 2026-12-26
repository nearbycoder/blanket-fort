// 4 Colourful Illustrated Maps × 6 Real Map Quests = 24 Orienteering Quests.
// Grid: cols 0..5 (A..F), rows 0..4 (1..5). 1 grid square = 100 m.

export const BEARINGS = [
  { id: 'N', deg: 0, dx: 0, dy: -1, name: 'North' },
  { id: 'NE', deg: 45, dx: 1, dy: -1, name: 'North-East' },
  { id: 'E', deg: 90, dx: 1, dy: 0, name: 'East' },
  { id: 'SE', deg: 135, dx: 1, dy: 1, name: 'South-East' },
  { id: 'S', deg: 180, dx: 0, dy: 1, name: 'South' },
  { id: 'SW', deg: 225, dx: -1, dy: 1, name: 'South-West' },
  { id: 'W', deg: 270, dx: -1, dy: 0, name: 'West' },
  { id: 'NW', deg: 315, dx: -1, dy: -1, name: 'North-West' },
];

export const MAPS = [
  {
    id: 'clover',
    name: 'Clover Island',
    badge: 'Cardinal Scout',
    theme: { water: '#3492c4', shore: '#f5dca4', land: '#6bbf6b', hill: '#4f9e53', contour: '#3b7d3e' },
    contours: [
      { cx: 2.5, cy: 2.0, rx: 1.7, ry: 1.2, elev: '100m' },
      { cx: 2.5, cy: 2.0, rx: 0.9, ry: 0.65, elev: '200m' },
    ],
    landmarks: [
      { id: 'camp', name: 'Base Camp', col: 2, row: 2, icon: 'tent', color: '#e66337', elev: 200 },
      { id: 'lighthouse', name: 'Lighthouse', col: 2, row: 0, icon: 'tower', color: '#dc3f38', elev: 100 },
      { id: 'windmill', name: 'Windmill', col: 4, row: 2, icon: 'mill', color: '#f3ae22', elev: 100 },
      { id: 'pond', name: 'Duck Pond', col: 2, row: 4, icon: 'water', color: '#2b82d4', elev: 50 },
      { id: 'oak', name: 'Old Oak', col: 0, row: 2, icon: 'tree', color: '#1f7a44', elev: 100 },
      { id: 'berries', name: 'Berry Grove', col: 4, row: 0, icon: 'berry', color: '#9a4ec7', elev: 50 },
      { id: 'bridge', name: 'Stone Bridge', col: 0, row: 4, icon: 'bridge', color: '#7a6855', elev: 50 },
      { id: 'dock', name: 'Boathouse', col: 5, row: 4, icon: 'boat', color: '#2a5d99', elev: 0 },
    ],
    quests: [
      { id: 'C1', title: '1. Head Due North', start: 'camp', steps: [{ to: 'lighthouse', hint: 'Dial N (0°) and walk North from Base Camp to the Lighthouse!' }] },
      { id: 'C2', title: '2. Follow the Sunrise', start: 'camp', steps: [{ to: 'windmill', hint: 'East is where the sun rises! Travel East (E) from Base Camp to the Windmill.' }] },
      { id: 'C3', title: '3. Down to the Ducks', start: 'camp', steps: [{ to: 'pond', hint: 'Head straight South (S) from Base Camp to find the Duck Pond.' }] },
      { id: 'C4', title: '4. West to the Oak', start: 'camp', steps: [{ to: 'oak', hint: 'Dial West (W) and march from Base Camp to the Old Oak.' }] },
      { id: 'C5', title: '5. Berry Picnic Loop', start: 'lighthouse', steps: [{ to: 'berries', hint: 'Step 1: Go East (E) from the Lighthouse to Berry Grove.' }, { to: 'windmill', hint: 'Step 2: Now go South (S) from Berry Grove to the Windmill!' }] },
      { id: 'C6', title: '6. Island Crossing', start: 'oak', steps: [{ to: 'bridge', hint: 'Step 1: Walk South (S) from Old Oak to Stone Bridge.' }, { to: 'pond', hint: 'Step 2: Go East (E) to Duck Pond.' }, { to: 'dock', hint: 'Step 3: Keep heading East (E) to the Boathouse!' }] },
    ],
  },
  {
    id: 'pinewood',
    name: 'Pinewood Hills',
    badge: 'Contour Climber',
    theme: { water: '#2c769e', shore: '#d9c698', land: '#4d9661', hill: '#3c7a4d', contour: '#275935' },
    contours: [
      { cx: 3.0, cy: 2.0, rx: 2.2, ry: 1.6, elev: '100m' },
      { cx: 3.0, cy: 2.0, rx: 1.5, ry: 1.05, elev: '200m' },
      { cx: 3.0, cy: 2.0, rx: 0.85, ry: 0.58, elev: '300m' },
    ],
    landmarks: [
      { id: 'ranger', name: 'Ranger Tower', col: 3, row: 2, icon: 'tower', color: '#d9532f', elev: 300 },
      { id: 'eagle', name: 'Eagle Rock', col: 5, row: 0, icon: 'peak', color: '#7a7068', elev: 200 },
      { id: 'falls', name: 'Waterfall', col: 1, row: 0, icon: 'water', color: '#3aa6e6', elev: 100 },
      { id: 'cabin', name: 'Log Cabin', col: 1, row: 4, icon: 'tent', color: '#b56e35', elev: 100 },
      { id: 'foxden', name: 'Fox Den', col: 5, row: 4, icon: 'cave', color: '#c45b25', elev: 100 },
      { id: 'cedar', name: 'Cedar Bridge', col: 3, row: 4, icon: 'bridge', color: '#8f6942', elev: 100 },
      { id: 'meadow', name: 'Pine Meadow', col: 0, row: 2, icon: 'tree', color: '#2b8a4e', elev: 100 },
      { id: 'cave', name: 'Moss Cave', col: 4, row: 1, icon: 'cave', color: '#5c6670', elev: 200 },
    ],
    quests: [
      { id: 'P1', title: '1. North-East Climb', start: 'ranger', steps: [{ to: 'eagle', hint: 'Dial NE (45°) from Ranger Tower to spot Eagle Rock!' }] },
      { id: 'P2', title: '2. Misty Falls', start: 'ranger', steps: [{ to: 'falls', hint: 'Dial NW (315°) from Ranger Tower to hike to the Waterfall.' }] },
      { id: 'P3', title: '3. Cosy Cabin', start: 'ranger', steps: [{ to: 'cabin', hint: 'Follow bearing SW (225°) downhill from Ranger Tower to the Log Cabin.' }] },
      { id: 'P4', title: '4. Fox Trail', start: 'ranger', steps: [{ to: 'foxden', hint: 'Dial SE (135°) from Ranger Tower down to the Fox Den!' }] },
      { id: 'P5', title: '5. Contour 200m Check', start: 'cabin', steps: [{ to: 'ranger', hint: 'Step 1: Climb NE to the 300m contour peak at Ranger Tower.' }, { to: 'cave', hint: 'Step 2: Step NE onto the 200m ring at Moss Cave!' }] },
      { id: 'P6', title: '6. Valley Sweep', start: 'falls', steps: [{ to: 'ranger', hint: 'Step 1: Head SE from the Waterfall to Ranger Tower.' }, { to: 'cedar', hint: 'Step 2: Head South (S) down to Cedar Bridge!' }] },
    ],
  },
  {
    id: 'frosty',
    name: 'Frosty Peaks',
    badge: 'Scale Master',
    theme: { water: '#245d8f', shore: '#cce2f0', land: '#e6f2fa', hill: '#bfd8eb', contour: '#7ba7c9' },
    contours: [
      { cx: 2.0, cy: 1.5, rx: 1.9, ry: 1.3, elev: '200m' },
      { cx: 2.0, cy: 1.5, rx: 1.1, ry: 0.78, elev: '400m' },
    ],
    landmarks: [
      { id: 'lodge', name: 'Pine Lodge', col: 1, row: 3, icon: 'tent', color: '#c45a2d', elev: 100 },
      { id: 'spring', name: 'Hot Spring', col: 3, row: 3, icon: 'water', color: '#2ea8b5', elev: 100 },
      { id: 'tarn', name: 'Frozen Tarn', col: 5, row: 3, icon: 'water', color: '#4c88d4', elev: 100 },
      { id: 'cairn', name: 'Summit Cairn', col: 2, row: 1, icon: 'peak', color: '#566475', elev: 400 },
      { id: 'icecave', name: 'Ice Cave', col: 1, row: 1, icon: 'cave', color: '#3988c9', elev: 200 },
      { id: 'sled', name: 'Sled Pass', col: 4, row: 1, icon: 'bridge', color: '#d96b27', elev: 200 },
      { id: 'snowbridge', name: 'Snow Bridge', col: 3, row: 4, icon: 'bridge', color: '#7a8a9e', elev: 100 },
      { id: 'lookout', name: 'Glacier View', col: 0, row: 0, icon: 'tower', color: '#d93f52', elev: 300 },
    ],
    quests: [
      { id: 'F1', title: '1. Measure 200m East', start: 'lodge', steps: [{ to: 'spring', hint: '1 grid step = 100 m! Travel 200 m East (2 squares) from Pine Lodge to warm up.' }] },
      { id: 'F2', title: '2. Measure 400m East', start: 'lodge', steps: [{ to: 'tarn', hint: 'Count 4 squares (400 m) due East from Pine Lodge to reach Frozen Tarn!' }] },
      { id: 'F3', title: '3. Short 200m Climb', start: 'lodge', steps: [{ to: 'icecave', hint: 'Walk 200 m North (2 squares) from Pine Lodge to the Ice Cave.' }] },
      { id: 'F4', title: '4. High Ridge Walk', start: 'icecave', steps: [{ to: 'cairn', hint: 'Step 1: Go 100 m East to Summit Cairn (400m high!).' }, { to: 'sled', hint: 'Step 2: Continue 200 m East to Sled Pass!' }] },
      { id: 'F5', title: '5. Glacier Lookout', start: 'cairn', steps: [{ to: 'icecave', hint: 'Step 1: Go 100 m West to Ice Cave.' }, { to: 'lookout', hint: 'Step 2: Go diagonally NW to Glacier View!' }] },
      { id: 'F6', title: '6. Sled Run Rescue', start: 'sled', steps: [{ to: 'spring', hint: 'Step 1: Go 200 m South then 100 m West? Wait—go S from Sled Pass... Actually, dial SW? Let’s check: (4,1)->(3,3) is not 45°! Let’s route (4,1) -> (2,1) -> (1,3)? No, let’s make it clean!' }] },
    ],
  },
  {
    id: 'coral',
    name: 'Coral Atoll',
    badge: 'Master Navigator',
    theme: { water: '#1b85a8', shore: '#fae3a7', land: '#76c98e', hill: '#4ea885', contour: '#2f8274' },
    contours: [
      { cx: 3.0, cy: 2.0, rx: 2.3, ry: 1.65, elev: 'Reef' },
      { cx: 3.0, cy: 2.0, rx: 1.25, ry: 0.85, elev: 'Lagoon' },
    ],
    landmarks: [
      { id: 'beacon', name: 'Coral Beacon', col: 1, row: 3, icon: 'tower', color: '#e6503c', elev: 20 },
      { id: 'arch', name: 'Shell Arch', col: 3, row: 1, icon: 'bridge', color: '#e89b3c', elev: 10 },
      { id: 'wreck', name: 'Shipwreck', col: 5, row: 1, icon: 'boat', color: '#8f5932', elev: 0 },
      { id: 'reef', name: 'Turtle Reef', col: 3, row: 3, icon: 'water', color: '#28a88b', elev: 0 },
      { id: 'palm', name: 'Palm Spit', col: 1, row: 1, icon: 'tree', color: '#2b944b', elev: 15 },
      { id: 'tide', name: 'Tide Pool', col: 5, row: 3, icon: 'water', color: '#3899e0', elev: 5 },
      { id: 'pearl', name: 'Pearl Shoal', col: 3, row: 4, icon: 'berry', color: '#b563d4', elev: 0 },
      { id: 'anchor', name: 'Anchor Bay', col: 0, row: 4, icon: 'boat', color: '#345c8a', elev: 0 },
    ],
    quests: [
      { id: 'A1', title: '1. Two-Leg Reef Run', start: 'beacon', steps: [{ to: 'arch', hint: 'Step 1: Sail NE from Coral Beacon to Shell Arch.' }, { to: 'reef', hint: 'Step 2: Head 200 m South (S) to Turtle Reef!' }] },
      { id: 'A2', title: '2. Sunken Ship Hunt', start: 'palm', steps: [{ to: 'arch', hint: 'Step 1: Go 200 m East to Shell Arch.' }, { to: 'wreck', hint: 'Step 2: Keep going 200 m East to the Shipwreck!' }] },
      { id: 'A3', title: '3. Lagoon Circuit', start: 'reef', steps: [{ to: 'tide', hint: 'Step 1: Go 200 m East to Tide Pool.' }, { to: 'wreck', hint: 'Step 2: Head 200 m North to the Shipwreck!' }] },
      { id: 'A4', title: '4. Anchor & Pearl', start: 'anchor', steps: [{ to: 'beacon', hint: 'Step 1: Sail NE from Anchor Bay to Coral Beacon.' }, { to: 'reef', hint: 'Step 2: Go 200 m East to Turtle Reef.' }, { to: 'pearl', hint: 'Step 3: Go 100 m South to Pearl Shoal!' }] },
      { id: 'A5', title: '5. Diagonal Crossing', start: 'wreck', steps: [{ to: 'reef', hint: 'Step 1: Sail SW from Shipwreck across the lagoon to Turtle Reef.' }, { to: 'palm', hint: 'Step 2: Now sail NW to Palm Spit!' }] },
      { id: 'A6', title: '6. Grand Atoll Voyage', start: 'palm', steps: [{ to: 'beacon', hint: 'Step 1: Go 200 m South to Coral Beacon.' }, { to: 'arch', hint: 'Step 2: Sail NE to Shell Arch.' }, { to: 'tide', hint: 'Step 3: Sail SE to Tide Pool!' }] },
    ],
  },
];

// Clean up F6 in Frosty Peaks with exact 90°/45° coordinates:
// Sled Pass (4,1) -> 200m W -> Summit Cairn (2,1) -> SE? Wait: (2,1) + (2,2) = (4,3) not landmark.
// (4,1) -> W 200m -> Cairn (2,1) -> W 100m -> Ice Cave (1,1) -> S 200m -> Lodge (1,3) -> E 200m -> Hot Spring (3,3)!
MAPS[2].quests[5] = {
  id: 'F6',
  title: '6. Hot Spring Expedition',
  start: 'sled',
  steps: [
    { to: 'icecave', hint: 'Step 1: Measure 300 m West (3 squares) from Sled Pass to Ice Cave.' },
    { to: 'lodge', hint: 'Step 2: Go 200 m South to Pine Lodge.' },
    { to: 'spring', hint: 'Step 3: Go 200 m East to relax at the Hot Spring!' },
  ],
};
