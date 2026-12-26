// 24 Progressive Mechanical Puzzles across 4 Simple-Machine Workbenches.

export const WEIGHTS = [
  { id: 'mouse', name: 'Mouse', mass: 1, color: '#a8b0bf', icon: 'M' },
  { id: 'cake', name: 'Cake', mass: 2, color: '#f28bb2', icon: 'C' },
  { id: 'brick', name: 'Brick', mass: 3, color: '#d65a45', icon: 'B' },
  { id: 'cat', name: 'Cat', mass: 4, color: '#f3a63b', icon: 'K' },
  { id: 'pig', name: 'Pig', mass: 6, color: '#ff9ebb', icon: 'P' },
  { id: 'elephant', name: 'Elephant', mass: 10, color: '#6b94c7', icon: 'E' },
];

export const GEAR_TEETH = [8, 12, 16, 24];
export const GEAR_COLORS = { 8: '#ff6b6b', 12: '#f3ae22', 16: '#3fb68b', 24: '#4e8ce6' };

export const PULLEY_RIGS = [
  { mult: 1, name: '1× Fixed', desc: '1 rope supports the load (changes pull direction only).' },
  { mult: 2, name: '2× Movable', desc: '2 ropes share the load (half the effort!).' },
  { mult: 3, name: '3× Block & Tackle', desc: '3 ropes share the load (one-third the effort!).' },
  { mult: 4, name: '4× Double Tackle', desc: '4 ropes share the load (one-quarter the effort!).' },
  { mult: 6, name: '6× Heavy Rig', desc: '6 ropes share the load (one-sixth the effort!).' },
];

export const RAMP_SURFACES = [
  { id: 'carpet', name: 'Fuzzy Carpet', friction: 1.35, color: '#b55b6d' },
  { id: 'wood', name: 'Smooth Wood', friction: 1.0, color: '#c48f56' },
  { id: 'ice', name: 'Slick Ice', friction: 0.75, color: '#84d8f5' },
];

export const WORKBENCHES = [
  {
    id: 'lever',
    name: 'Seesaw Balance',
    rule: 'Torque = Weight × Distance from the centre fulcrum! A light weight sitting far out can balance a heavy elephant sitting close in.',
    puzzles: [
      { id: 'L1', title: '1. Twin Cakes', goal: 'Balance the 2 kg Cake sitting at -3 by placing one Cake on the right side!', fixed: [{ pos: -3, id: 'cake' }], tray: ['cake'] },
      { id: 'L2', title: '2. Double Distance', goal: 'A 4 kg Cat sits at -2 (torque 8). Balance it with a 2 kg Cake on the right!', fixed: [{ pos: -2, id: 'cat' }], tray: ['cake'] },
      { id: 'L3', title: '3. Tiny Mouse Power', goal: 'A 3 kg Brick sits at -1. Balance it using ONLY a 1 kg Mouse!', fixed: [{ pos: -1, id: 'brick' }], tray: ['mouse'] },
      { id: 'L4', title: '4. Balance the Elephant!', goal: 'A 10 kg Elephant sits at -1 (torque 10). Balance it with a 2 kg Cake!', fixed: [{ pos: -1, id: 'elephant' }], tray: ['cake'] },
      { id: 'L5', title: '5. Piggy Teamwork', goal: 'A 6 kg Pig sits at -3 (torque 18). Combine a Brick (3) and a Cat (4) on the right!', fixed: [{ pos: -3, id: 'pig' }], tray: ['brick', 'cat'] },
      { id: 'L6', title: '6. Jumbo Seesaw', goal: 'An Elephant (10) sits at -2 (torque 20). Balance it using a Cat (4) and a Cake (2)!', fixed: [{ pos: -2, id: 'elephant' }], tray: ['cat', 'cake', 'brick'] },
    ],
  },
  {
    id: 'gear',
    name: 'Gear Train',
    rule: 'Big gear driving a small gear speeds it UP! Small driving big slows it DOWN! Every extra meshing gear reverses spin direction (CW ↔ CCW).',
    puzzles: [
      { id: 'G1', title: '1. Reverse & Match', goal: 'Motor is 16 teeth @ 60 RPM CW. Make the last gear spin at 60 RPM CCW!', drive: 16, rpm: 60, targetRpm: 60, targetDir: -1, slots: 1 },
      { id: 'G2', title: '2. Double Speed!', goal: 'Motor is 16 teeth @ 60 RPM CW. Speed the output up to 120 RPM CCW!', drive: 16, rpm: 60, targetRpm: 120, targetDir: -1, slots: 1 },
      { id: 'G3', title: '3. Half Speed Power', goal: 'Motor is 12 teeth @ 60 RPM CW. Slow the output down to 30 RPM CCW!', drive: 12, rpm: 60, targetRpm: 30, targetDir: -1, slots: 1 },
      { id: 'G4', title: '4. Same-Way Idler', goal: 'Motor is 12 teeth @ 60 RPM CW. Use 2 gears so the output spins 60 RPM CW (same way)!', drive: 12, rpm: 60, targetRpm: 60, targetDir: 1, slots: 2 },
      { id: 'G5', title: '5. Triple Turbo!', goal: 'Motor is 24 teeth @ 40 RPM CW. Use 2 gears to hit 120 RPM CW!', drive: 24, rpm: 40, targetRpm: 120, targetDir: 1, slots: 2 },
      { id: 'G6', title: '6. Clockmaker Slow', goal: 'Motor is 8 teeth @ 90 RPM CW. Use 3 gears to hit 30 RPM CCW!', drive: 8, rpm: 90, targetRpm: 30, targetDir: -1, slots: 3 },
    ],
  },
  {
    id: 'pulley',
    name: 'Pulley Hoist',
    rule: 'Each rope strand holding up the load shares the weight! A 4× pulley rig lets a 20 kg pull lift an 80 kg piano!',
    puzzles: [
      { id: 'P1', title: '1. Hay Crate Lift', goal: 'Lift the 20 kg Crate using the 1× Fixed Pulley and a 20 kg pull weight!', loadName: 'Crate', load: 20, maxPull: 25, allowedRigs: [1, 2] },
      { id: 'P2', title: '2. Half-Effort Tub', goal: 'Lift the 40 kg Tub, but you only have up to 20 kg of pull weight!', loadName: 'Tub', load: 40, maxPull: 20, allowedRigs: [1, 2, 3] },
      { id: 'P3', title: '3. Brass Tuba Hoist', goal: 'Lift the 60 kg Tuba with at most 20 kg of pull weight!', loadName: 'Tuba', load: 60, maxPull: 20, allowedRigs: [1, 2, 3, 4] },
      { id: 'P4', title: '4. Grand Piano!', goal: 'Hoist the 80 kg Piano to the treehouse using at most 20 kg of pull weight!', loadName: 'Piano', load: 80, maxPull: 20, allowedRigs: [1, 2, 3, 4] },
      { id: 'P5', title: '5. Tiny Helper', goal: 'Lift the 60 kg Tuba using ONLY 10 kg of pull weight!', loadName: 'Tuba', load: 60, maxPull: 10, allowedRigs: [1, 2, 3, 4, 6] },
      { id: 'P6', title: '6. Happy Hippo Hoist', goal: 'Lift the 120 kg Hippo using at most 20 kg of pull weight!', loadName: 'Hippo', load: 120, maxPull: 20, allowedRigs: [1, 2, 3, 4, 6] },
    ],
  },
  {
    id: 'ramp',
    name: 'Ramp & Wedge',
    rule: 'A longer, gentler ramp spreads the climb over more distance, so you need WAY less push force to lift heavy cargo!',
    puzzles: [
      { id: 'R1', title: '1. Toy Chest Ramp', goal: 'Push the 40 kg Chest up a 2 m ledge on wood. Your max push is 20 kg!', load: 40, height: 2, maxPush: 20, lockSurface: 'wood' },
      { id: 'R2', title: '2. Castle Boulder', goal: 'Push the 60 kg Boulder up a 2 m wall on wood. Your max push is 20 kg!', load: 60, height: 2, maxPush: 20, lockSurface: 'wood' },
      { id: 'R3', title: '3. Carpet Drag', goal: 'Uh-oh, fuzzy carpet adds friction! Push the 40 kg Box up 2 m with max 20 kg push!', load: 40, height: 2, maxPush: 20, lockSurface: 'carpet' },
      { id: 'R4', title: '4. Tall Watchtower', goal: 'Climb a steep 3 m ledge with a 40 kg Cart on wood. Max push: 20 kg!', load: 40, height: 3, maxPush: 20, lockSurface: 'wood' },
      { id: 'R5', title: '5. Pick Your Surface', goal: 'Push an 80 kg Piano Crate up 2 m with max 20 kg push! Pick ramp length & surface!', load: 80, height: 2, maxPush: 20, lockSurface: null },
      { id: 'R6', title: '6. Master Builder', goal: 'Push a 100 kg Statue up 3 m with max 38 kg push! Combine a long ramp & slick ice!', load: 100, height: 3, maxPush: 38, lockSurface: null },
    ],
  },
];
