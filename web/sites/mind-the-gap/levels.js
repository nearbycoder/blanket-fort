import { spots, pieces } from './truss.js';
// name, what to say, gap, far side height, holds, parade, what is in the box, one way to do it, why it works, extras
const L = [
  ['A small gap', 'Drag a plank from this side to that side. Then let the mouse go.', 2, 0, '', 'm', 'p2', 'p0d2d', 'A plank over a stream is the oldest sort of bridge there is.'],
  ['A bit further', 'One plank is not long enough. Join two.', 4, 0, '', 'mmd', 'p3', 'p0d2d p2d4d', 'Every join is a hinge, so it sags. Mice do not weigh enough to mind.'],
  ['Moo', 'A cow is a lot more than a mouse. Prop the middle up from the ledges.', 4, 0, '0b 4b', 'c', 'p3 b3', 'p0d2d p2d4d b4b2d', 'The beams get squashed, and push back. They pass the cow down into the rock.'],
  ['A handy rock', 'Something to stand on in the middle.', 6, 0, '3c', 'ssc', 'p4 b3', 'p0d2d p2d4d p4d6d b3c2d b3c4d', 'A leg in the middle turns one big gap into two small ones.'],
  ['Hanging about', 'No ledges, but there are two tall trees. Ropes can hang from them.', 4, 0, '0g 4g', 'sc', 'p3 r3', 'p0d2d p2d4d r4g2d', 'Rope is no good at pushing. It is brilliant at pulling.'],
  ['Short is strong', 'An elephant. On a scooter. A long plank will bend and snap.', 2, 0, '0c 2c', 'e', 'p3 b2', 'p0d1d p1d2d b2c1d', 'A short plank bends much less than a long one.'],
  ['Three corners', 'Nothing to lean on. Build triangles on top of the path.', 4, 0, '', 'cc', 'p3 b6', 'p0d2d p2d4d b0d1e b1e2d b2d3e b3e4d b1e3e', 'Push a square and it leans over. A triangle cannot change shape without something snapping.'],
  ['Up we go', 'The far side is higher.', 4, 1, '0b 4c', 'sdc', 'p3 b3', 'p0d2d p2d4e b4c2d', 'It is still triangles, only a bit wonky.'],
  ['Mind the boat', 'A boat needs to get past, so nothing can go under the path.', 6, 0, '', 'sc', 'p4 b10', 'p0d2d p2d4d p4d6d b0d1e b1e2d b2d3e b3e4d b4d5e b5e6d b1e3e b3e5e', 'Lots of railway bridges have their triangles on top, for this very reason.', { boat: true }],
  ['Penguin day out', 'Eight penguins, and none of them will wait.', 6, 0, '0g 6g', 'nnnnnnnn', 'p4 r4', 'p0d2d p2d4d p4d6d r0g2d r6g4d', 'Eight penguins at once are heavier than a cow.'],
  ['Scooter season', 'The same elephant, a bigger gap.', 4, 0, '0b 4b', 'e', 'p5 b7', 'p0d1d p1d2d p2d3d p3d4d b0b1d b4b2d b4b3d', 'Props that lean in from both sides make a sort of arch.'],
  ['Only one tree', 'All the ropes have to come from the same place.', 4, 0, '0g 4c', 'cs', 'p4 r3 b1', 'p0d2d p2d4d b4c2d', 'Bridges that hang from one tall tower are called cable stayed.'],
  ['The helpful whale', 'She says you may stand things on her. She does breathe, though.', 6, 0, '', 'ssc', 'p4 b5', 'p0d2d p2d4d p4d6d b3c2d b3c4d', 'Hinges let a bridge wriggle, so it can go up and down without breaking.', { bob: [3, -1] }],
  ['Down we go', 'The far side is lower, and the elephant has no brakes.', 4, -1, '0b 4b', 'de', 'p5 b7', 'p0d1d p1d2d p2d3c p3c4c b0b1d b4b2d b4b3c', 'The load still goes the same way in the end. Down, into the rock.'],
  ['No beams today', 'The beams are all on holiday. Rope will have to do.', 4, 0, '0g 4g', 'ce', 'p5 r8', 'p0d1d p1d2d p2d3d p3d4d r0g1d r4g2d r4g3d', 'Suspension bridges do this with steel ropes as thick as a door.'],
  ['The long one', 'Eight steps across, with a rock that is a bit low.', 8, 0, '0b 4b 8b', 'scsc', 'p5 b8', 'p0d2d p2d4d p4d6d p6d8d b4b2d b4b4d b8b6d', 'Most long bridges are really lots of short bridges, holding hands.'],
  ['Traffic jam', 'Four cows. They always go together.', 6, 0, '0b 6b', 'cccc', 'p7 b11', 'p0d1d p1d2d p2d3d p3d4d p4d5d p5d6d b0b2d b6b4d b6b5d b2d3e b3e4d b3d3e', 'When the weight is spread out, every piece does a little bit of the work.'],
  ['The grand parade', 'Everybody is coming. Everybody.', 8, 0, '0b 0g 8b 8g', 'mdnscsce', 'p9 b8 r8', 'p0d1d p1d2d p2d3d p3d4d p4d5d p5d6d p6d7d p7d8d b0b1d b0b2d b8b6d b8b7d r0g3d r0g4d r8g4d r8g5d', 'You have built a proper bridge. People do this for a job.'],
];
export const LEVELS = L.map(([name, say, gap, up, hold, parade, box, sol, why, more = {}]) => ({ name, say, land: { gap, up, hold: spots(hold), bob: null, ...more }, parade: [...parade], box: Object.fromEntries(box.split(' ').map((q) => [q[0], +q.slice(1)])), sol: pieces(sol), why }));
