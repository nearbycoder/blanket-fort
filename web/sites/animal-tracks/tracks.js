// 36 Real Animals with accurate track shapes, habitats, gaits, sizes, and nature facts.
// Shape kinds: 'canine', 'feline', 'bear', 'hoof-split', 'hoof-round', 'webbed', 'bird3', 'owl', 'hand5', 'rabbit', 'squirrel', 'hopper', 'elephant', 'crab', 'turtle', 'frog', 'penguin', 'platypus'

export const GROUNDS = {
  mud: { name: 'Wet Mud', bg: '#8a6747', grain: '#6e4e32', print: '#402817', rim: '#a8835e' },
  snow: { name: 'Fresh Snow', bg: '#e8f3fa', grain: '#cfe4f2', print: '#7a9eb8', rim: '#ffffff' },
  sand: { name: 'Beach Sand', bg: '#e8cfa0', grain: '#d4b57d', print: '#9e7c48', rim: '#f7e5be' },
};

export const ANIMALS = [
  { id: 'fox', name: 'Red Fox', habitat: 'Forest', ground: 'snow', foot: 'Paw (4 toes + claws)', shape: 'canine', size: 6, stride: 35, gait: 'direct', sfx: 'dog', clue: 'Oval 4-toe print with claws that walks in a super-neat straight line!', fact: 'Red foxes step their hind feet directly into their front footprints—called direct registering—to save energy in deep snow.' },
  { id: 'deer', name: 'White-Tailed Deer', habitat: 'Forest', ground: 'mud', foot: 'Split Hoof', shape: 'hoof-split', size: 7, stride: 45, gait: 'walk', clue: 'Two pointed, heart-shaped hoof halves facing forward.', fact: 'Deer walk on the tips of two hardened toes! When leaping over logs, the two hoof halves spread apart like a V.' },
  { id: 'bear', name: 'Brown Bear', habitat: 'Forest', ground: 'mud', foot: 'Paw (5 toes + long claws)', shape: 'bear', size: 24, stride: 70, gait: 'waddle', clue: 'Huge broad pad with 5 toes in an arc and long claw marks out front.', fact: 'Brown bears walk flat-footed just like humans! Their hind track can be bigger than a grown-up’s hiking boot.' },
  { id: 'duck', name: 'Mallard Duck', habitat: 'Wetland', ground: 'mud', foot: 'Webbed (3 toes)', shape: 'webbed', size: 7, stride: 18, gait: 'waddle', sfx: 'duck', clue: 'Three forward toes joined by webbed skin, angled slightly inward.', fact: 'Ducks walk slightly pigeon-toed! Their wide webbed feet act like paddles in water and snowshoes on squishy mud.' },
  { id: 'otter', name: 'River Otter', habitat: 'Wetland', ground: 'mud', foot: 'Webbed (5 toes)', shape: 'platypus', size: 8, stride: 32, gait: 'bound', clue: 'Five rounded toes with partial webbing, often beside a smooth belly-slide!', fact: 'River otters love sliding down snowy or muddy riverbanks on their tummies, leaving long smooth troughs between paw prints!' },
  { id: 'badger', name: 'European Badger', habitat: 'Forest', ground: 'mud', foot: 'Paw (5 toes + digging claws)', shape: 'bear', size: 7, stride: 26, gait: 'waddle', clue: 'Wide kidney-shaped pad with 5 neat toes and sturdy digging claws.', fact: 'Badgers are master tunnel builders! Their front claws leave marks well ahead of their toes for scooping up soil.' },
  { id: 'rabbit', name: 'Cottontail Rabbit', habitat: 'Forest', ground: 'snow', foot: 'Hopper (long hind feet)', shape: 'rabbit', size: 9, stride: 55, gait: 'hop', clue: 'Two huge hind prints land AHEAD of two tiny round front prints in a Y-shape!', fact: 'When a rabbit hops, its long back feet swing past its little front paws and land in front—always pointing the way it went!' },
  { id: 'wolf', name: 'Grey Wolf', habitat: 'Snow & Ice', ground: 'snow', foot: 'Large Paw (4 toes + claws)', shape: 'canine', size: 11, stride: 75, gait: 'direct', sfx: 'dog', clue: 'Like a giant dog print—over 10 cm long with 4 symmetrical toes and claws.', fact: 'Wolf packs often travel single-file in winter, stepping into the leader’s prints so ten wolves can look like just one!' },
  { id: 'heron', name: 'Great Blue Heron', habitat: 'Wetland', ground: 'mud', foot: 'Bird (3 front, 1 long back)', shape: 'bird3', size: 16, stride: 48, gait: 'walk', sfx: 'bird', clue: 'Three long skinny toes forward and one long toe straight behind.', fact: 'Herons spread their extra-long toes wide so they never sink into deep marsh mud while stalking fish.' },
  { id: 'moose', name: 'Moose', habitat: 'Wetland', ground: 'mud', foot: 'Giant Split Hoof', shape: 'hoof-split', size: 16, stride: 95, gait: 'walk', clue: 'Enormous heart-shaped split hooves—more than twice the size of a deer’s!', fact: 'Moose hooves can splay wide in boggy mud and deep snow, and two little dewclaws often stamp behind the main hoof.' },
  { id: 'raccoon', name: 'Raccoon', habitat: 'Forest', ground: 'mud', foot: 'Hand-like (5 long fingers)', shape: 'hand5', size: 8, stride: 25, gait: 'waddle', clue: 'Looks remarkably like tiny human handprints right beside a creek!', fact: 'Raccoons have five nimble, sensitive fingers on each paw for feeling under river stones and opening tricky latches.' },
  { id: 'frog', name: 'Bullfrog', habitat: 'Wetland', ground: 'mud', foot: 'Webbed Hind / 4-Toe Front', shape: 'frog', size: 6, stride: 35, gait: 'hop', sfx: 'frog', clue: 'Long fanned webbed toes left in muddy leaps along the pond edge.', fact: 'Bullfrogs launch with springy webbed hind feet and can leap ten times their own body length in a single bound!' },
  { id: 'penguin', name: 'Emperor Penguin', habitat: 'Snow & Ice', ground: 'snow', foot: 'Webbed (3 sturdy claws)', shape: 'penguin', size: 11, stride: 20, gait: 'waddle', clue: 'Stout 3-toed webbed prints spaced close together in a swaying waddle.', fact: 'Emperor penguins rock side-to-side like a pendulum when walking on ice—saving up to 80% of their energy!' },
  { id: 'elephant', name: 'African Elephant', habitat: 'Savanna', ground: 'sand', foot: 'Giant Round Pad', shape: 'elephant', size: 46, stride: 140, gait: 'walk', sfx: 'elephant', clue: 'Massive round dinner-plate prints patterned with cracked skin lines!', fact: 'Elephants actually tiptoe on giant bouncy cushions of fatty tissue inside their feet, making them surprisingly quiet walkers!' },
  { id: 'tiger', name: 'Bengal Tiger', habitat: 'Forest', ground: 'mud', foot: 'Big Cat Paw (no claws!)', shape: 'feline', size: 14, stride: 90, gait: 'direct', sfx: 'lion-small', clue: 'Huge 4-toed round paw with a 3-lobed heel pad and NO claw marks.', fact: 'Cats keep their razor-sharp claws tucked safely inside their toes while walking, so their footprints almost never show claws!' },
  { id: 'kangaroo', name: 'Red Kangaroo', habitat: 'Coast & Desert', ground: 'sand', foot: 'Long Hopper + Tail', shape: 'hopper', size: 28, stride: 220, gait: 'hop', clue: 'Pair of long narrow twin footprints with a big central toe—plus a tail mark when resting!', fact: 'A red kangaroo’s springy tendons let it bound more than 8 metres in a single hop across the red Australian outback.' },
  { id: 'hedgehog', name: 'Hedgehog', habitat: 'Forest', ground: 'mud', foot: 'Tiny 5-Toe Star Print', shape: 'hand5', size: 3, stride: 10, gait: 'walk', clue: 'Tiny 3 cm 5-toed prints crisscrossing garden paths at night.', fact: 'Hedgehogs can wander over two kilometres every single night sniffing for beetles and snails in the garden.' },
  { id: 'squirrel', name: 'Red Squirrel', habitat: 'Forest', ground: 'snow', foot: '4 Front / 5 Hind Bounder', shape: 'squirrel', size: 5, stride: 38, gait: 'hop', clue: 'Grouped sets of 4 tiny prints leading straight to the base of a tree trunk!', fact: 'Tree squirrels always land with their bigger 5-toed back feet ahead of their 4-toed front feet—and their trails often vanish right up a tree!' },
  { id: 'owl', name: 'Barn Owl', habitat: 'Forest', ground: 'snow', foot: 'X-Shaped Bird Talons', shape: 'owl', size: 7, stride: 16, gait: 'walk', sfx: 'owl', clue: 'Two toes pointing forward and two pointing back in an X—sometimes with snow wing-prints!', fact: 'Owls have zygodactyl feet (2 toes front, 2 back) for gripping branches tightly, and occasionally leave snowy angel-wing marks when swooping!' },
  { id: 'beaver', name: 'North American Beaver', habitat: 'Wetland', ground: 'mud', foot: 'Huge Webbed + Tail Drag', shape: 'webbed', size: 15, stride: 26, gait: 'waddle', clue: 'Giant webbed hind print often partly erased by a wide flat tail dragging behind!', fact: 'A beaver’s huge webbed back feet are as big as an adult hand, while its flat scaly tail sweeps a wide path over its own tracks.' },
  { id: 'lynx', name: 'Eurasian Lynx', habitat: 'Snow & Ice', ground: 'snow', foot: 'Fluffy Snowshoe Cat Paw', shape: 'feline', size: 10, stride: 65, gait: 'direct', sfx: 'cat', clue: 'Extra-wide, fuzzy round cat print with 4 toes and hidden claws.', fact: 'A lynx grows thick fur right between its toes in winter, turning its paws into built-in snowshoes so it floats over powdery snow.' },
  { id: 'crab', name: 'Shore Crab', habitat: 'Coast & Desert', ground: 'sand', foot: 'Tiny Sideways Pinpricks', shape: 'crab', size: 4, stride: 8, gait: 'sideways', clue: 'Twin rows of tiny dotted pinpricks scuttling SIDEWAYS across wet beach sand!', fact: 'Because of how crab leg joints bend, most shore crabs run much faster sideways than forward—leaving zipper-like dotted tracks!' },
  { id: 'turtle', name: 'Green Sea Turtle', habitat: 'Coast & Desert', ground: 'sand', foot: 'Flipper Sweeps', shape: 'turtle', size: 36, stride: 45, gait: 'crawl', clue: 'Wide tractor-tread flipper sweeps with a smooth belly drag down the middle!', fact: 'Mother sea turtles haul themselves up sandy beaches at night using both front flippers together, leaving twin comma-shaped tracks.' },
  { id: 'boar', name: 'Wild Boar', habitat: 'Forest', ground: 'mud', foot: 'Blunt Split Hoof + Dewclaws', shape: 'hoof-split', size: 8, stride: 38, gait: 'walk', clue: 'Chunkier, rounder split hoof than a deer, with two splayed side dewclaws.', fact: 'Wild boars have sturdy outer dewclaws that almost always stamp behind their split hooves in muddy woodland soil.' },
  { id: 'snowleopard', name: 'Snow Leopard', habitat: 'Snow & Ice', ground: 'snow', foot: 'Wide Mountain Cat Paw', shape: 'feline', size: 11, stride: 75, gait: 'direct', sfx: 'cat', clue: 'Large round clawless cat print high on snowy rocky ridges.', fact: 'Snow leopards have extra-broad furry paws that muffle sound and act like mountaineering snowshoes on steep Himalayan slopes.' },
  { id: 'polarbear', name: 'Polar Bear', habitat: 'Snow & Ice', ground: 'snow', foot: 'Giant Grippy Bear Paw', shape: 'bear', size: 30, stride: 85, gait: 'waddle', clue: 'Enormous 30 cm wide 5-toed print stamped across Arctic sea ice!', fact: 'Polar bear paw pads are covered in tiny bumpy papillae that grip slippery sea ice like winter snow-tyres!' },
  { id: 'coyote', name: 'Coyote', habitat: 'Coast & Desert', ground: 'sand', foot: 'Narrow Dog Paw (4 toes)', shape: 'canine', size: 7, stride: 42, gait: 'direct', sfx: 'dog', clue: 'Slim, tidy oval paw with 4 toes, two middle claws close together.', fact: 'Coyotes trot efficiently for miles across deserts and meadows, leaving remarkably straight, narrow trails.' },
  { id: 'porcupine', name: 'Porcupine', habitat: 'Forest', ground: 'snow', foot: 'Pebbled Pad + Quill Sweep', shape: 'bear', size: 8, stride: 22, gait: 'waddle', clue: 'Pigeon-toed oblong prints with fine lines swept alongside by its bristly tail!', fact: 'Porcupines have bumpy, grippy soles on their feet to help them climb tall pine trees in search of tasty bark.' },
  { id: 'skunk', name: 'Striped Skunk', habitat: 'Forest', ground: 'mud', foot: '5 Toes + Digging Claws', shape: 'hand5', size: 4, stride: 18, gait: 'waddle', clue: 'Small 5-toed paws with long front claw dots—usually meandering slowly.', fact: 'Skunks are rarely in a hurry! Their trails wander casually from log to log while they dig for grubs.' },
  { id: 'turkey', name: 'Wild Turkey', habitat: 'Forest', ground: 'mud', foot: 'Large 3-Toe Bird', shape: 'bird3', size: 12, stride: 34, gait: 'walk', sfx: 'bird', clue: 'Big sturdy 3-toed bird print with a long middle toe and tiny rear stub.', fact: 'Wild turkey tracks look so much like miniature dinosaur footprints because birds really are living theropod dinosaurs!' },
  { id: 'goose', name: 'Canada Goose', habitat: 'Wetland', ground: 'mud', foot: 'Large Webbed Print', shape: 'webbed', size: 10, stride: 24, gait: 'waddle', sfx: 'duck', clue: 'Broad 10 cm webbed fan print with stout claw tips along grassy lake shores.', fact: 'Flocks of Canada geese often leave whole tapestries of overlapping webbed tracks where they graze near lakes.' },
  { id: 'goat', name: 'Mountain Goat', habitat: 'Snow & Ice', ground: 'snow', foot: 'Grippy Split Hoof', shape: 'hoof-split', size: 7, stride: 40, gait: 'walk', sfx: 'sheep', clue: 'Blocky, square-ended split hooves right along dizzying cliff ledges!', fact: 'Mountain goat hooves have hard outer rims for edging on rock and soft rubbery inner pads that grip like climbing shoes!' },
  { id: 'giraffe', name: 'Giraffe', habitat: 'Savanna', ground: 'sand', foot: 'Huge Elongated Split Hoof', shape: 'hoof-split', size: 28, stride: 160, gait: 'walk', clue: 'Long, massive 28 cm split hooves spaced super far apart!', fact: 'Giraffes walk in a "pacing" gait—moving both left legs together, then both right legs—so their towering legs never tangle.' },
  { id: 'hippo', name: 'Hippopotamus', habitat: 'Wetland', ground: 'mud', foot: '4-Toe Pillar Foot', shape: 'elephant', size: 26, stride: 75, gait: 'waddle', clue: 'Deep heavy round print with 4 stubby nail marks along the front rim.', fact: 'Hippos follow the exact same riverside paths every night, stamping deep twin ruts into the mud over years.' },
  { id: 'camel', name: 'Dromedary Camel', habitat: 'Coast & Desert', ground: 'sand', foot: 'Wide Cushion 2-Toe Pad', shape: 'hoof-round', size: 19, stride: 115, gait: 'walk', clue: 'Big heart-cushioned two-lobed pad that stays flat on top of soft desert dunes.', fact: 'A camel’s foot spreads wide like a built-in sandshoe the moment its weight presses down, keeping it from sinking in dunes!' },
  { id: 'platypus', name: 'Duck-Billed Platypus', habitat: 'Wetland', ground: 'mud', foot: 'Webbed + Folded Claws', shape: 'platypus', size: 6, stride: 18, gait: 'waddle', clue: 'Sprawled 5-toed webbed print along quiet Australian stream banks.', fact: 'When walking on land, a platypus folds the extra webbing of its front feet underneath so its sturdy digging claws can grip the mud!' },
];

// Draw a single crisp track centered at (0, 0) scaled to radius `s` (about half-height of print)
export function drawPrint(c, shape, s, fill, rim) {
  c.save();
  if (rim) {
    c.shadowColor = rim;
    c.shadowBlur = 3;
    c.shadowOffsetX = 1;
    c.shadowOffsetY = 1;
  }
  c.fillStyle = fill;
  c.strokeStyle = fill;

  const oval = (x, y, rx, ry, rot = 0) => {
    c.save();
    c.translate(x * s, y * s);
    c.rotate(rot);
    c.beginPath();
    c.ellipse(0, 0, rx * s, ry * s, 0, 0, Math.PI * 2);
    c.fill();
    c.restore();
  };

  if (shape === 'canine') {
    // Symmetrical 4 toes + triangular heel pad + claw dots
    c.beginPath();
    c.moveTo(0, 0.05 * s);
    c.quadraticCurveTo(0.42 * s, 0.25 * s, 0.34 * s, 0.62 * s);
    c.quadraticCurveTo(0, 0.52 * s, -0.34 * s, 0.62 * s);
    c.quadraticCurveTo(-0.42 * s, 0.25 * s, 0, 0.05 * s);
    c.fill();
    const toes = [[-0.42, -0.14, -0.25], [-0.16, -0.46, -0.08], [0.16, -0.46, 0.08], [0.42, -0.14, 0.25]];
    for (const [tx, ty, rot] of toes) {
      oval(tx, ty, 0.14, 0.22, rot);
      oval(tx * 1.08, ty - 0.28, 0.035, 0.08, rot); // claw!
    }
  } else if (shape === 'feline') {
    // Round 4 toes (slightly asymmetric), 3-lobed heel pad, NO claws!
    oval(0, 0.32, 0.36, 0.26);
    oval(-0.22, 0.44, 0.16, 0.14);
    oval(0.22, 0.44, 0.16, 0.14);
    oval(-0.46, -0.06, 0.15, 0.21, -0.32);
    oval(-0.17, -0.42, 0.16, 0.23, -0.1);
    oval(0.18, -0.38, 0.16, 0.23, 0.1);
    oval(0.46, 0.0, 0.15, 0.21, 0.34);
  } else if (shape === 'bear') {
    // Wide kidney pad + 5 toes in arc + 5 claws
    oval(0, 0.3, 0.54, 0.3);
    const toes = [[-0.52, -0.16], [-0.27, -0.34], [0, -0.42], [0.27, -0.34], [0.52, -0.16]];
    for (const [tx, ty] of toes) {
      oval(tx, ty, 0.12, 0.17);
      oval(tx, ty - 0.26, 0.04, 0.09);
    }
  } else if (shape === 'hoof-split') {
    // Two pointed heart-halves
    c.beginPath();
    c.moveTo(-0.08 * s, -0.66 * s);
    c.quadraticCurveTo(-0.56 * s, -0.1 * s, -0.42 * s, 0.52 * s);
    c.quadraticCurveTo(-0.18 * s, 0.68 * s, -0.06 * s, 0.48 * s);
    c.closePath();
    c.fill();
    c.beginPath();
    c.moveTo(0.08 * s, -0.66 * s);
    c.quadraticCurveTo(0.56 * s, -0.1 * s, 0.42 * s, 0.52 * s);
    c.quadraticCurveTo(0.18 * s, 0.68 * s, 0.06 * s, 0.48 * s);
    c.closePath();
    c.fill();
  } else if (shape === 'hoof-round') {
    // Broad 2-lobed camel cushion pad
    oval(-0.24, 0.02, 0.28, 0.58, -0.08);
    oval(0.24, 0.02, 0.28, 0.58, 0.08);
    oval(-0.18, -0.6, 0.08, 0.1, -0.1);
    oval(0.18, -0.6, 0.08, 0.1, 0.1);
  } else if (shape === 'webbed' || shape === 'penguin') {
    // 3 forward toes with concave webbed membrane
    c.beginPath();
    c.moveTo(0, 0.58 * s);
    c.lineTo(-0.62 * s, -0.32 * s);
    c.quadraticCurveTo(-0.3 * s, -0.24 * s, 0, -0.68 * s);
    c.quadraticCurveTo(0.3 * s, -0.24 * s, 0.62 * s, -0.32 * s);
    c.closePath();
    c.fill();
    if (shape === 'penguin') {
      oval(-0.62, -0.38, 0.06, 0.12, -0.5);
      oval(0, -0.74, 0.06, 0.13, 0);
      oval(0.62, -0.38, 0.06, 0.12, 0.5);
    }
  } else if (shape === 'bird3') {
    // 3 skinny front toes + 1 rear toe
    c.lineWidth = Math.max(2, s * 0.14);
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(0, 0.18 * s); c.lineTo(0, -0.72 * s);
    c.moveTo(0, 0.18 * s); c.lineTo(-0.56 * s, -0.44 * s);
    c.moveTo(0, 0.18 * s); c.lineTo(0.56 * s, -0.44 * s);
    c.moveTo(0, 0.18 * s); c.lineTo(0, 0.72 * s);
    c.stroke();
  } else if (shape === 'owl') {
    // Zygodactyl X: 2 front, 2 back
    c.lineWidth = Math.max(2, s * 0.15);
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(0, 0); c.lineTo(-0.48 * s, -0.56 * s);
    c.moveTo(0, 0); c.lineTo(0.48 * s, -0.56 * s);
    c.moveTo(0, 0); c.lineTo(-0.42 * s, 0.56 * s);
    c.moveTo(0, 0); c.lineTo(0.42 * s, 0.56 * s);
    c.stroke();
  } else if (shape === 'hand5') {
    // Raccoon / hedgehog / skunk 5-fingered mini hand
    oval(0, 0.34, 0.34, 0.28);
    const fingers = [[-0.48, -0.02, -0.55], [-0.28, -0.38, -0.25], [0, -0.48, 0], [0.28, -0.38, 0.25], [0.48, -0.02, 0.55]];
    for (const [fx, fy, rot] of fingers) {
      oval(fx, fy, 0.09, 0.26, rot);
    }
  } else if (shape === 'rabbit' || shape === 'hopper') {
    // Long narrow hind foot with toe pads
    oval(0, 0.18, 0.26, 0.52);
    oval(-0.18, -0.44, 0.11, 0.2, -0.15);
    oval(0, -0.54, 0.13, 0.24, 0);
    oval(0.18, -0.44, 0.11, 0.2, 0.15);
  } else if (shape === 'squirrel') {
    oval(0, 0.28, 0.24, 0.22);
    for (const [tx, ty] of [[-0.42, -0.08], [-0.18, -0.36], [0.06, -0.4], [0.3, -0.3], [0.46, 0.02]]) {
      oval(tx, ty, 0.08, 0.16);
    }
  } else if (shape === 'elephant') {
    // Huge round pad + 4 toenail scallops
    oval(0, 0.06, 0.62, 0.62);
    for (const [nx, ny] of [[-0.42, -0.52], [-0.15, -0.62], [0.15, -0.62], [0.42, -0.52]]) {
      oval(nx, ny, 0.13, 0.09);
    }
  } else if (shape === 'crab') {
    // 4 tiny leg pricks in a curved row
    for (const [px, py] of [[-0.46, -0.22], [-0.16, -0.34], [0.16, -0.34], [0.46, -0.22], [-0.36, 0.28], [0, 0.36], [0.36, 0.28]]) {
      oval(px, py, 0.09, 0.09);
    }
  } else if (shape === 'turtle') {
    // Twin curved flipper sweeps + centre plastron drag
    c.lineWidth = Math.max(2, s * 0.22);
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(-0.68 * s, 0.25 * s); c.quadraticCurveTo(-0.46 * s, -0.35 * s, -0.24 * s, -0.1 * s);
    c.moveTo(0.68 * s, 0.25 * s); c.quadraticCurveTo(0.46 * s, -0.35 * s, 0.24 * s, -0.1 * s);
    c.stroke();
    oval(0, 0.1, 0.14, 0.56);
  } else if (shape === 'frog' || shape === 'platypus') {
    // 5 fanned webbed toes
    c.beginPath();
    c.moveTo(0, 0.5 * s);
    c.lineTo(-0.6 * s, -0.05 * s);
    c.lineTo(-0.34 * s, -0.52 * s);
    c.lineTo(0, -0.64 * s);
    c.lineTo(0.34 * s, -0.52 * s);
    c.lineTo(0.6 * s, -0.05 * s);
    c.closePath();
    c.fill();
  } else {
    oval(0, 0, 0.45, 0.45);
  }
  c.restore();
}

// Crisp SVG preview of any animal's track for Atlas cards & modals
export function trackSvg(animal) {
  const g = GROUNDS[animal.ground] || GROUNDS.mud;
  const fill = g.print;
  const s = 34;
  // Render onto an offscreen-style SVG by mirroring the clean primitives
  const el = [];
  const ov = (x, y, rx, ry, rot = 0) => `<ellipse cx="${(50 + x * s).toFixed(1)}" cy="${(52 + y * s).toFixed(1)}" rx="${(rx * s).toFixed(1)}" ry="${(ry * s).toFixed(1)}" transform="rotate(${Math.round(rot * 57.3)} ${(50 + x * s).toFixed(1)} ${(52 + y * s).toFixed(1)})"/>`;
  const sh = animal.shape;
  if (sh === 'canine') {
    el.push(`<path d="M50 53 Q64 60 61 73 Q50 70 39 73 Q36 60 50 53Z"/>`);
    for (const [tx, ty, rot] of [[-0.42, -0.14, -0.25], [-0.16, -0.46, -0.08], [0.16, -0.46, 0.08], [0.42, -0.14, 0.25]]) {
      el.push(ov(tx, ty, 0.14, 0.22, rot), ov(tx * 1.08, ty - 0.28, 0.04, 0.08, rot));
    }
  } else if (sh === 'feline') {
    el.push(ov(0, 0.32, 0.36, 0.26), ov(-0.22, 0.44, 0.16, 0.14), ov(0.22, 0.44, 0.16, 0.14), ov(-0.46, -0.06, 0.15, 0.21, -0.32), ov(-0.17, -0.42, 0.16, 0.23, -0.1), ov(0.18, -0.38, 0.16, 0.23, 0.1), ov(0.46, 0, 0.15, 0.21, 0.34));
  } else if (sh === 'bear') {
    el.push(ov(0, 0.3, 0.54, 0.3));
    for (const [tx, ty] of [[-0.52, -0.16], [-0.27, -0.34], [0, -0.42], [0.27, -0.34], [0.52, -0.16]]) {
      el.push(ov(tx, ty, 0.12, 0.17), ov(tx, ty - 0.26, 0.04, 0.09));
    }
  } else if (sh === 'hoof-split') {
    el.push(`<path d="M47 28 Q31 48 36 70 Q44 75 48 68Z M53 28 Q69 48 64 70 Q56 75 52 68Z"/>`);
  } else if (sh === 'hoof-round') {
    el.push(ov(-0.24, 0.02, 0.28, 0.58, -0.08), ov(0.24, 0.02, 0.28, 0.58, 0.08), ov(-0.18, -0.6, 0.08, 0.1), ov(0.18, -0.6, 0.08, 0.1));
  } else if (sh === 'webbed' || sh === 'penguin') {
    el.push(`<path d="M50 72 L28 40 Q40 44 50 28 Q60 44 72 40Z"/>`);
  } else if (sh === 'bird3') {
    el.push(`<path d="M50 58 V26 M50 58 L30 36 M50 58 L70 36 M50 58 V76" fill="none" stroke="${fill}" stroke-width="5.5" stroke-linecap="round"/>`);
  } else if (sh === 'owl') {
    el.push(`<path d="M50 52 L32 32 M50 52 L68 32 M50 52 L35 72 M50 52 L65 72" fill="none" stroke="${fill}" stroke-width="5.5" stroke-linecap="round"/>`);
  } else if (sh === 'hand5') {
    el.push(ov(0, 0.34, 0.34, 0.28));
    for (const [fx, fy, rot] of [[-0.48, -0.02, -0.55], [-0.28, -0.38, -0.25], [0, -0.48, 0], [0.28, -0.38, 0.25], [0.48, -0.02, 0.55]]) el.push(ov(fx, fy, 0.09, 0.26, rot));
  } else if (sh === 'rabbit' || sh === 'hopper') {
    el.push(ov(0, 0.18, 0.26, 0.52), ov(-0.18, -0.44, 0.11, 0.2, -0.15), ov(0, -0.54, 0.13, 0.24), ov(0.18, -0.44, 0.11, 0.2, 0.15));
  } else if (sh === 'squirrel') {
    el.push(ov(0, 0.28, 0.24, 0.22));
    for (const [tx, ty] of [[-0.42, -0.08], [-0.18, -0.36], [0.06, -0.4], [0.3, -0.3], [0.46, 0.02]]) el.push(ov(tx, ty, 0.08, 0.16));
  } else if (sh === 'elephant') {
    el.push(ov(0, 0.06, 0.62, 0.62), ov(-0.42, -0.52, 0.13, 0.09), ov(-0.15, -0.62, 0.13, 0.09), ov(0.15, -0.62, 0.13, 0.09), ov(0.42, -0.52, 0.13, 0.09));
  } else if (sh === 'crab') {
    for (const [px, py] of [[-0.46, -0.22], [-0.16, -0.34], [0.16, -0.34], [0.46, -0.22], [-0.36, 0.28], [0, 0.36], [0.36, 0.28]]) el.push(ov(px, py, 0.1, 0.1));
  } else if (sh === 'turtle') {
    el.push(`<path d="M26 60 Q34 38 42 48 M74 60 Q66 38 58 48" fill="none" stroke="${fill}" stroke-width="7" stroke-linecap="round"/>`, ov(0, 0.1, 0.14, 0.56));
  } else {
    el.push(`<path d="M50 70 L28 50 L38 33 L50 28 L62 33 L72 50Z"/>`);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect x="4" y="4" width="92" height="92" rx="22" fill="${g.bg}" stroke="${g.grain}" stroke-width="3"/><g fill="${fill}">${el.join('')}</g></svg>`;
}
