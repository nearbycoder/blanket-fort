// The true bits: how thick a soap skin is, what colour that makes it, what is in the mix, and the list of things to try.

// Light bounces off the front and the back of a soap skin, and the two bounces add up or cancel out.
// So the colour tells you how thick the skin is. This works it out properly, for 0 to 1300 millionths of a millimetre.
export const THICK = 1300, FILM = new Uint8Array(521 * 3);
const BANDS = [[600, 620, 640, 660], [515, 530, 545, 560], [440, 452, 464, 476]];
for (let i = 0; i <= 520; i++) BANDS.forEach((b, k) => { const d = i / 520 * THICK, s = b.reduce((a, l) => a + Math.sin(2 * Math.PI * 1.33 * d / l) ** 2, 0) / b.length; FILM[i * 3 + k] = Math.round(255 * Math.min(1, s * 1.08)); });
export const film = (nm) => { const i = Math.max(0, Math.min(520, Math.round(nm / THICK * 520))) * 3; return [FILM[i], FILM[i + 1], FILM[i + 2]]; };

// What goes in the bowl. Up to three squirts of each (10 real kitchen/lab ingredients).
export const STUFF = {
  soap: ['Soap', '#ffd23a'],
  sugar: ['Sugar', '#ffffff'],
  glycerine: ['Glycerine', '#a5f0c8'],
  gum: ['Guar gum', '#e8c79a'],
  salt: ['Salt', '#c9d6ff'],
  starch: ['Cornflour', '#f6f2dc'],
  honey: ['Honey', '#f5a828'],
  soda: ['Baking soda', '#e0f4ff'],
  vinegar: ['Vinegar', '#f7e6a8'],
  colour: ['Food dye', '#ff68a8'],
};

// life: how slowly the skin drains and dries. big: how far it stretches. bounce: how well it bounces off a glove.
// fizz: CO2 fizzing (bubbles sink faster because CO2 is denser than air!). tint: subtle dye shimmer.
export function mixIs(m) {
  const { soap = 0, sugar = 0, glycerine = 0, gum = 0, salt = 0, starch = 0, honey = 0, soda = 0, vinegar = 0, colour = 0 } = m;
  const r = (id, name, about, life, big, bounce = 1, extra = {}) => ({ id, name, about, life, big, bounce, fizz: 0, tint: null, ...extra });
  if (!soap) {
    if (soda && vinegar) return r('volcano', 'Fizzy Volcano', 'Baking soda plus vinegar makes carbon dioxide gas! Lots of fizz, but without soap the bubbles pop at once.', .04, .22, 0, { fizz: 1 });
    if (colour) return r('purecolour', 'Coloured Water', 'Pretty pink water, still zero bubbles. Plain water pulls too tightly on itself without soap.', .02, .22, 0, { tint: '#ff68a8' });
    return r('wet', 'Wet Water', 'No soap, no bubbles. Plain water pulls itself together too hard to stretch into a skin.', .02, .25, 0);
  }
  if (salt && soap > 2) return r('saltyfoam', 'Sea Spray', 'Lots of soap fighting salty water — makes clouds of tiny short-lived seafoam.', .38, .52, 0);
  if (salt && honey) return r('saltyhoney', 'Salted Caramel', 'Thick honey tries to rescue the bubble skin, though salt still makes it pop sooner than usual.', .65, .75, 1);
  if (salt) return r('sea', 'Grumpy Sea', 'Salt spoils it. Salt ions disrupt the soap sandwich so skins come out weak and pop early.', .3, .6, 0);
  if (gum > 2 && colour) return r('dyegloop', 'Paint Gloop', 'Thick dyed gloop! Too tangled to blow big, yet fun to squish.', 1.1, .45, 2, { tint: '#ff70b8' });
  if (gum > 2) return r('gloop', 'Gloop', 'So much gum that it hardly stretches. Lovely noise, though.', 1.2, .45, 2);
  if (soda && vinegar) {
    if (gum) return r('fizzgiant', 'Heavy Blimp', 'Stretchy giant bubbles filled with fizzy carbon dioxide gas! Because CO2 is heavier than air, they sink gently.', 1.9, 1.85, 3, { fizz: 1 });
    if (sugar) return r('fizzcandy', 'Sherbet Fizz', 'Sweet, shiny bubbles full of fizzy CO2 gas that drift steadily downwards.', 1.7, 1.15, 3, { fizz: 1 });
    return r('co2', 'Sinking Fizz', 'Baking soda plus vinegar makes carbon dioxide! CO2 is denser than air, so these fizzy bubbles sink like little submarines.', 1.3, 1.05, 2, { fizz: 1 });
  }
  if (vinegar) return r('acidpop', 'Sour Pop', 'Vinegar is an acid, which interferes with soap molecules and makes bubbles pop quickly.', .35, .62, 0);
  if (glycerine && gum && starch && honey) return r('grandlab', 'Master Alchemist', 'The museum-grade grand brew: starch, polymer gum, honey and glycerine working in perfect harmony!', 3.8, 2.2, 8);
  if (starch && soda && gum) return r('supergiant', 'World Record Mix', 'The real giant-bubble recipe! Baking soda softens the water, cornflour thickens it and guar gum stretches it huge!', 3.1, 2.25, 4);
  if (gum && sugar && glycerine) return r('soup', 'Everything Soup', 'A bit of the lot. Big, slow, shiny and rather proud of itself.', 3.2, 1.7, 5);
  if (colour && glycerine) return r('prismgold', 'Prism Syrup', 'Thick glycerine holds a tiny shimmer of dye, while real bubble colours still come mainly from light waves bouncing!', 2.7, 1.15, 4, { tint: '#ff8ad0' });
  if (colour) return r('rainbowdye', 'Rainbow Trick', 'Real science surprise: food dye barely tints a soap bubble because its skin is thinner than a wavelength of light — the dye just sinks into the drips!', 1.0, 1.0, 2, { tint: '#ffa4d8' });
  if (honey && glycerine) return r('goldbouncer', 'Golden Trampoline', 'Honey plus glycerine builds a syrupy, super-tough skin made for bouncing on wool!', 3.4, 1.25, 11);
  if (honey && gum) return r('toffee', 'Toffee Pull', 'Long stretchy gum molecules wrapped in slow-draining honey — pulls out giant amber-glowing globes.', 2.6, 1.9, 4);
  if (honey && sugar) return r('honeycomb', 'Hive Mix', 'Double sweetness slows drainage dramatically — brilliant for building big bubble clumps.', 2.4, 1.18, 4);
  if (starch && gum) return r('stickycloud', 'Sticky Swarm', 'Cornflour and guar gum tangle into a silky stretchy net that loves giant loops.', 2.2, 1.95, 3);
  if (starch && glycerine) return r('starchgiant', 'Cloud Stretcher', 'Cornflour smooths the film while glycerine locks in moisture for long-lived big bubbles.', 2.9, 1.65, 4);
  if (starch && sugar) return r('sweetstarch', 'Custard Skin', 'Creamy-thick water drains slowly down the sides, keeping rainbow swirls glowing longer.', 2.1, 1.25, 3);
  if (gum && glycerine) return r('giant', 'The Whopper', 'Gum helps the skin stretch. Glycerine keeps it wet. Together they make giants.', 2.6, 2, 3);
  if (glycerine && sugar) return r('bouncy', 'Bouncy Castle', 'A thick, tough, syrupy skin. Try it with the woolly glove.', 3, 1.15, 9);
  if (honey) return r('honeybee', 'Honey Glaze', 'Honey is a natural humectant — it grabs moisture from the air so bubbles dry out much more slowly.', 2.3, 1.15, 4);
  if (starch) return r('silky', 'Silky Starch', 'A pinch of cornflour thickens the water layer inside the soap sandwich so bubbles grow plumper.', 1.7, 1.35, 3);
  if (soda) return r('alkali', 'Smooth Buffer', 'Baking soda gently adjusts water chemistry so soap molecules line up neatly along the skin.', 1.5, 1.25, 3);
  if (gum) return r('stretch', 'Stretchy Pants', 'Gum is made of very long tangly polymer chains, so the skin can stretch and stretch.', 1.5, 1.7, 2);
  if (glycerine) return r('long', 'Long Laster', 'Glycerine holds on to water, so the skin is slow to dry out.', 2.8, 1.1, 3);
  if (sugar) return r('sweet', 'Sweet and Shiny', 'Sugar makes the water thicker, so it drains more slowly.', 1.9, 1.1, 3);
  if (soap > 2) return r('foam', 'Foam Party', 'Nothing but soap. Loads of froth, all of it small and short.', .6, .55, 1);
  return r('sink', 'Kitchen Sink Mix', 'Soap and water. The soap sits on both sides of the water like bread on a sandwich.', 1, 1, 2);
}

export const MIXES = [
  'sink', 'sweet', 'long', 'stretch', 'giant', 'bouncy', 'foam', 'sea', 'gloop', 'soup', 'wet',
  'volcano', 'purecolour', 'saltyfoam', 'saltyhoney', 'dyegloop', 'fizzgiant', 'fizzcandy', 'co2', 'acidpop',
  'grandlab', 'supergiant', 'prismgold', 'rainbowdye', 'goldbouncer', 'toffee', 'honeycomb',
  'stickycloud', 'starchgiant', 'sweetstarch', 'honeybee', 'silky', 'alkali',
];

export const EX = {
  sink: { soap: 1 }, sweet: { soap: 1, sugar: 1 }, long: { soap: 1, glycerine: 1 }, stretch: { soap: 1, gum: 1 },
  giant: { soap: 1, gum: 1, glycerine: 1 }, bouncy: { soap: 1, sugar: 1, glycerine: 1 }, foam: { soap: 3 },
  sea: { soap: 1, salt: 1 }, gloop: { soap: 1, gum: 3 }, soup: { soap: 1, gum: 1, sugar: 1, glycerine: 1 }, wet: {},
  volcano: { soda: 1, vinegar: 1 }, purecolour: { colour: 1 }, saltyfoam: { soap: 3, salt: 1 }, saltyhoney: { soap: 1, salt: 1, honey: 1 },
  dyegloop: { soap: 1, gum: 3, colour: 1 }, fizzgiant: { soap: 1, soda: 1, vinegar: 1, gum: 1 }, fizzcandy: { soap: 1, soda: 1, vinegar: 1, sugar: 1 },
  co2: { soap: 1, soda: 1, vinegar: 1 }, acidpop: { soap: 1, vinegar: 1 },
  grandlab: { soap: 1, glycerine: 1, gum: 1, starch: 1, honey: 1 }, supergiant: { soap: 1, starch: 1, soda: 1, gum: 1 },
  prismgold: { soap: 1, colour: 1, glycerine: 1 }, rainbowdye: { soap: 1, colour: 1 }, goldbouncer: { soap: 1, honey: 1, glycerine: 1 },
  toffee: { soap: 1, honey: 1, gum: 1 }, honeycomb: { soap: 1, honey: 1, sugar: 1 }, stickycloud: { soap: 1, starch: 1, gum: 1 },
  starchgiant: { soap: 1, starch: 1, glycerine: 1 }, sweetstarch: { soap: 1, starch: 1, sugar: 1 },
  honeybee: { soap: 1, honey: 1 }, silky: { soap: 1, starch: 1 }, alkali: { soap: 1, soda: 1 },
};

export const HINT = {
  sink: 'Just soap and water.', sweet: 'Soap plus something from the biscuit tin.', long: 'Soap plus something slippery from the chemist.',
  stretch: 'Soap plus a little tangly plant gum.', giant: 'Soap, slippery glycerine and stretchy gum.', bouncy: 'Soap, slippery glycerine and sweet sugar.',
  foam: 'Maximum soap and nothing else.', sea: 'Soap plus a pinch of the seaside.', gloop: 'Soap plus way too much guar gum.',
  soup: 'Soap with gum, sugar and glycerine together.', wet: 'Leave out everything, even soap!',
  volcano: 'Fizzing kitchen science — baking soda and vinegar, NO soap.', purecolour: 'Just food dye in plain water.',
  saltyfoam: 'Maximum soap meets salty seawater.', saltyhoney: 'Soap, honey and salt fighting it out.',
  dyegloop: 'Too much guar gum with a splash of food dye.', fizzgiant: 'Soap, fizzy soda + vinegar, AND stretchy gum.',
  fizzcandy: 'Soap, fizzy soda + vinegar, AND sweet sugar.', co2: 'Soap plus baking soda and vinegar for heavy gas!',
  acidpop: 'Soap plus sour vinegar (no baking soda).', grandlab: 'Soap, glycerine, gum, cornflour AND honey together!',
  supergiant: 'The real world-record brew: soap, cornflour, baking soda and guar gum.', prismgold: 'Soap, food dye and slippery glycerine.',
  rainbowdye: 'Soap with a drop of food dye.', goldbouncer: 'Soap, golden honey and glycerine.',
  toffee: 'Soap, honey and stretchy guar gum.', honeycomb: 'Soap, honey and sugar together.',
  stickycloud: 'Soap, cornflour and guar gum.', starchgiant: 'Soap, cornflour and glycerine.',
  sweetstarch: 'Soap, cornflour and sugar.', honeybee: 'Soap plus a spoon of honey.',
  silky: 'Soap plus a pinch of cornflour.', alkali: 'Soap plus baking soda to soften the water.',
};

// 57 challenges & science facts (3x original 19!)
export const TRY = [
  // Original 19
  ['one', 'Blow a bubble', 'Press and hold, then let go. A bubble is a very thin skin of soapy water with air inside.'],
  ['star', 'Blow one with the star wand', 'It comes out round! Surface tension pulls the skin as small as possible, and a sphere wraps up air with the smallest skin.'],
  ['two', 'Stick two bubbles together', 'They share one wall, because one wall uses less soap skin than two separate ones.'],
  ['many', 'Make a clump of six', 'Three soap walls always meet at 120 degrees — the exact same angle bees use in honeycomb!'],
  ['in', 'Put a bubble inside a bubble', 'Use the straw. A wet straw slides smoothly through the soap skin without breaking it, and the skin seals shut behind it.'],
  ['inin', 'A bubble in a bubble in a bubble', 'Three nested skins, one inside the other! Each outer bubble shields the inner ones from drying air.'],
  ['cube', 'Blow a square bubble', 'Use the wire cube. Flat soap films pull on the middle bubble from all six sides, squashing it into a curvy cube!'],
  ['mix', 'Mix a new recipe', 'Press Mix. Soap is only the start — kitchen polymers and humectants completely change how bubbles behave.'],
  ['long', 'Keep a bubble for 25 seconds', 'Bubbles pop when gravity drains their skin thin or air dries them out. Glycerine and honey slow both down.'],
  ['black', 'See a bubble go clear at the top', 'When a soap film thins below 50 nanometres, reflected light waves cancel out! That clear spot is a thousand times thinner than a hair.'],
  ['big', 'Blow a whopper', 'Try the big loop and a stretchy mix with guar gum.'],
  ['twenty', 'Have twenty-five bubbles at once', 'Wave a wand fast or use the trumpet or mega net!'],
  ['bounce', 'Bounce one five times on the glove', 'Fuzzy wool only touches the soap skin with tiny soft tips. A bare dry finger steals water from the film and pops it!'],
  ['swoop', 'Pop eight in one swoop', 'Use the Pop finger, hold down and zip across a cloud of bubbles.'],
  ['ice', 'Freeze a bubble', 'Press Winter! Below freezing, hexagonal ice crystals grow like tiny ferns right across the swirling soap skin.'],
  ['tinkle', 'Tap a frozen bubble', 'A frozen bubble does not pop into droplets — it shatters like the thinnest glass ornament on Earth!'],
  ['away', 'Let the wind take one', 'Switch on Wind and watch air currents carry bubbles off across the garden.'],
  ['dog', 'Let Biscuit pop one', 'Biscuit has never once caught a bubble and kept it — soap tastes yucky!'],
  ['book', 'Find all 11 classic mixes', 'You have mastered the classic kitchen bubble recipes!'],

  // 38 NEW challenges & science facts!
  ['triangle', 'Blow through the triangle wand', 'Three sharp corners on the wand — still a perfectly round sphere! Air pressure pushes equally in every direction.'],
  ['square', 'Blow through the flat square wand', 'Even a flat square hoop makes a round bubble, because corners have extra stretch that snaps smooth instantly.'],
  ['diamond', 'Blow through the diamond wand', 'Watch the bubble wobble back and forth as it settles into a sphere — that jiggle is called capillary oscillation!'],
  ['heart', 'Blow through the heart wand', 'A heart-shaped hoop starts a two-lobed wobble before surface tension smooths it into a ball.'],
  ['three', 'Use the triple wand', 'Three rings close together blow a pre-joined triplet that automatically snaps into 120-degree walls!'],
  ['hex', 'Build a honeycomb raft', 'The Honeycomb wand launches six linked bubbles around a centre — instant minimal-surface geometry!'],
  ['daisy', 'Bloom a daisy bubble', 'The Flower wand rings a central bubble with five petals sharing shiny curved walls.'],
  ['twin', 'Blow twins side by side', 'When two equal bubbles meet, the shared wall between them is dead flat!'],
  ['caterpillar', 'Launch a bubble caterpillar', 'The Chain wand builds a wriggling linked train of five bubbles drifting together!'],
  ['trumpet', 'Blast the bubble trumpet', 'Hold and sweep the Trumpet wand for a rapid stream of graduated bubbles — small ones jiggle faster than big ones!'],
  ['micro', 'Blow tiny micro-bubbles', 'Small bubbles actually have HIGHER air pressure inside them than giant bubbles, because their skin curves more tightly!'],
  ['mega', 'Wave the mega net', 'Sweep the Mega net quickly across the garden to launch a sparkling cloud!'],
  ['spiral', 'Spin the spiral wand', 'Swirling air around the Spiral wand launches bubbles with a twist!'],
  ['crown', 'Blow with the crown wand', 'A zigzag crown rim starts high-order ripples that vanish in half a second.'],
  ['tetra', 'Make a pyramid bubble', 'Use the wire Pyramid! Four soap walls pull towards the middle to trap a curvy triangular pyramid bubble!'],
  ['prism', 'Make a prism bubble', 'Use the wire Prism! Five faces pull from every side to sculpt a glowing triangular-prism bubble!'],
  ['fan', 'Steer bubbles with the mini fan', 'Use the Pocket Fan to push bubbles uphill, round corners or right towards Biscuit!'],
  ['frost', 'Spot-freeze with the frost wand', 'Touch any floating bubble with the Frost wand to crystallise it on the spot, even in warm sunshine!'],
  ['prismbeam', 'Measure a bubble skin', 'Aim the Light Beam at a bubble to read its exact soap-skin thickness in nanometres (millionths of a millimetre)!'],
  ['comb', 'Bend a bubble with static!', 'Drag the Static Comb near a bubble without touching it! Polar water molecules in the soap film feel the electric charge and drift right towards the comb!'],
  ['updraft', 'Ride a warm updraft', 'Tap Wind until you hit Updraft! Warm rising air lifts bubbles straight into the sky, just like hawks riding thermals.'],
  ['deepfreeze', 'Try Deep Freeze mode', 'Tap Winter twice for Deep Freeze — bubbles freeze in seconds while still floating in mid-air!'],
  ['nightsky', 'Blow bubbles at night', 'Tap Sky to switch to Night! Against dark skies, thin-film interference rainbows shine extra bright.'],
  ['sunnyday', 'Blow bubbles in sunshine', 'Tap Sky for Sunny Meadow! Bubbles act like tiny mirrors showing the sky upside down on their back wall.'],
  ['clump10', 'Make a giant foam of ten', 'Stick ten bubbles into one single linked cluster — you have just built a real liquid foam!'],
  ['bounce10', 'Bounce one ten times!', 'Mix Golden Trampoline or Bouncy Castle and bounce a single bubble ten times on the wool glove!'],
  ['fifty', 'Fill the sky with 45 bubbles', 'Use the Mega net or Trumpet to pack 45 bubbles in the air at once!'],
  ['long60', 'Keep a bubble alive for 45 seconds', 'Use Master Alchemist or Everything Soup so evaporation slows to a crawl!'],
  ['supergiant_m', 'Brew the World Record Mix', 'Combine soap, cornflour, baking soda and guar gum — real world-record soap bubbles have been bigger than a bus!'],
  ['co2_m', 'Make sinking CO2 bubbles', 'Mix soap, baking soda and vinegar! Carbon dioxide is about 1.5 times heavier than air, so these bubbles sink straight down!'],
  ['dye_m', 'Test the food dye trick', 'Add food dye to soap! Real bubbles stay mostly clear because the skin is far too thin for dye to absorb much light.'],
  ['honey_m', 'Brew a honey bubble mix', 'Honey holds onto water molecules and slows gravity drainage, keeping interference colours swirling longer.'],
  ['volcano_m', 'Make a soapless volcano', 'Mix baking soda and vinegar with NO soap — pure fizzing chemistry!'],
  ['alchemist_m', 'Brew the Master Alchemist', 'Combine soap, glycerine, guar gum, cornflour and honey for the ultimate laboratory brew!'],
  ['mix20', 'Discover 20 bubble mixes', 'Over halfway through the Lab Recipe Book — real scientists test every combination!'],
  ['allmixes', 'Discover all 33 mixes!', 'Grand Professor of Froth! You have uncovered every single formula in the Bubble Lab!'],
  ['unequal', 'Join a big and tiny bubble', 'Notice the shared wall bulges INTO the bigger bubble! That proves the tiny bubble has higher air pressure inside it!'],
  ['frozen3', 'Freeze three bubbles at once', 'Watch ice crystals bloom across three floating soap spheres at the same time.'],
];
