// A small round Moon. Places are given in degrees round it. 0 is right under the Earth, 180 is the far side.
export const R = 2400, LONG = 2 * Math.PI * R, G = 165, deg = (d) => ((d + 360) % 360) / 360 * LONG, wrap = (s) => ((s % LONG) + LONG) % LONG, gap = (a, b) => { const d = wrap(b - a); return d > LONG / 2 ? d - LONG : d; };
export const CRATERS = [
  [18, 95, 46], [42, 120, 62], [65, 80, 40], [92, 210, 120], [114, 90, 44], [136, 160, 90], [160, 110, 56],
  [186, 130, 70], [208, 230, 135], [232, 95, 48], [262, 150, 84], [290, 95, 46], [320, 125, 66], [346, 84, 40],
].map(([d, w, h]) => ({ s: deg(d), w, h, d }));
const raw = (s) => { const a = s / R; let y = Math.sin(a * 7) * 15 + Math.sin(a * 13 + 1) * 11 + Math.sin(a * 29 + 2) * 5; for (const c of CRATERS) { const x = Math.abs(gap(c.s, s)) / c.w; if (x < 1.9) y += x < 1 ? -c.h * (1 - x * x) + c.h * .24 : c.h * .24 * Math.exp(-((x - 1) ** 2) * 9); } return y; };
const STEP = 6, CELLS = Math.round(LONG / STEP), GROUND = Float32Array.from({ length: CELLS }, (_, i) => raw(i / CELLS * LONG));
export const ground = (s) => { const i = wrap(s) / LONG * CELLS, a = Math.floor(i) % CELLS, f = i - Math.floor(i); return GROUND[a] * (1 - f) + GROUND[(a + 1) % CELLS] * f; };
export const slope = (s) => (ground(s + 9) - ground(s - 9)) / 18;
export const HOME = deg(0), ROVER = deg(354);

// 30 real lunar landing sites & landmarks (10 original + 20 new = 3×)
export const SITES = [
  ['a15', 11, 'Hammer and feather', 'In 1971 an astronaut dropped a hammer and a feather here at the same time. With no air to float on, they landed together.'],
  ['l2', 23, 'First to touch the Moon', 'In 1959 the Soviet Luna 2 probe became the very first human-made spacecraft to reach the Moon\'s surface.'],
  ['a16', 35, 'The family photograph', 'An astronaut left a photo of his family on the ground in 1972. It has probably faded, but it is still there.'],
  ['s1', 47, 'The three-legged scout', 'Surveyor 1 landed softly in 1966 and snapped over 11,000 pictures to prove the dusty ground could hold astronauts.'],
  ['a11', 58, 'The very first footsteps', 'July 1969. Two people walked about here for the first time ever, for about two and a half hours. There is no wind, so the footprints are still there.'],
  ['r7', 70, 'The last-second camera', 'In 1964 Ranger 7 sent back more than 4,000 close-up Moon pictures right up until the instant it hit the Sea of Clouds.'],
  ['a17', 85, 'The last footsteps, so far', 'In 1972 they found orange soil here. It turned out to be tiny beads of glass from a very old volcano.'],
  ['l16', 96, 'The robot rock scoop', 'In 1970 Luna 16 drilled into the Sea of Fertility and flew 101 grams of Moon soil back to Earth with no astronauts aboard.'],
  ['c3', 108, 'The Jade Rabbit', 'In 2013 China\'s Chang\'e 3 lander carried a solar-powered rover named Yutu, after the rabbit in Chinese Moon legends.'],
  ['slim', 119, 'The pinpoint lander', 'In 2024 Japan\'s SLIM spacecraft landed within 55 metres of its target—and tipped onto its nose like a clumsy gymnast.'],
  ['ice', 129, 'The shady place', 'Some craters near the poles never get any sun at all. There is ice in them. India landed near the south pole in 2023, to have a look about.'],
  ['im1', 141, 'Odysseus at the pole', 'In 2024 Odysseus became the first privately built spacecraft to make a soft landing near the Moon\'s south pole.'],
  ['lcross', 153, 'The water splash', 'In 2009 NASA sent a rocket stage into a dark polar crater and spotted real water vapour in the dust plume it kicked up.'],
  ['tycho', 165, 'Tycho\'s bright rays', 'Tycho is a young, bright crater 85 kilometres wide whose pale splash rays stretch halfway across the Moon.'],
  ['c4', 179, 'The far side', 'The first machine to land on the far side came from China, in 2019. It carried a little box where a cotton seed sprouted.'],
  ['c6', 191, 'Far-side rock return', 'In 2024 Chang\'e 6 scooped up nearly two kilograms of rock from the Moon\'s far side and flew it safely home to Earth.'],
  ['spa', 203, 'The giant basin', 'On the far side lies the South Pole–Aitken Basin, 2,500 kilometres wide and over 8 kilometres deep—one of the largest craters in the solar system.'],
  ['l3', 215, 'First far-side photo', 'Before Luna 3 flew behind the Moon in 1959, nobody on Earth had ever seen what the far side looked like.'],
  ['c5', 227, 'Young volcanic plains', 'In 2020 Chang\'e 5 brought home basalt rocks that were only two billion years old—youngsters by Moon standards!'],
  ['l24', 237, 'The deep core drill', 'In 1976 Luna 24 drilled a slender core tube nearly two metres down into the Sea of Crises and flew it home.'],
  ['l9', 247, 'The first soft landing', 'In 1966 a machine the size of a beach ball bounced down, opened like a flower, and sent home the first pictures from the ground.'],
  ['s7', 257, 'Mountain-top scout', 'Surveyor 7 landed on rough rocky highlands near Tycho crater in 1968 and dug little trenches with its robotic claw.'],
  ['l21', 267, 'The marathon rover', 'In 1973 Lunokhod 2 drove about 39 kilometres across the Moon—holding the off-Earth driving distance record for over forty years!'],
  ['lk', 276, 'The bath on wheels', 'A robot from 1970, driven by people sitting on Earth. It trundled about for ten months.'],
  ['cop', 286, 'Copernicus Crater', 'This grand crater is 93 kilometres across, with stepped walls and central peaks as tall as mountains.'],
  ['bg', 295, 'Blue Ghost in the Sea', 'In March 2025 the Blue Ghost lander touched down upright in the Sea of Crises and photographed a glowing lunar sunset.'],
  ['a12', 304, 'The next door neighbour', 'In 1969 two astronauts landed a short walk from an older robot, and took bits of it home to see how it had been getting on.'],
  ['hadley', 314, 'Hadley Rille', 'A winding canyon over 100 kilometres long, carved billions of years ago by rivers of glowing molten lava.'],
  ['a14', 328, 'The golf course', 'In 1971 an astronaut hit two golf balls here, one handed, in a space suit. They are still in the rough.'],
  ['lrr', 342, 'The laser mirrors', 'Astronauts left special mirrors on the Moon. Scientists bounce laser beams off them to measure the Moon drifting 3.8 cm farther each year.'],
].map(([k, d, name, fact]) => ({ k, s: deg(d), name, fact }));

// 30 Moon rocks & collectibles (10 original + 20 new = 3×)
export const ROCKS = {
  // Original 10 preserved intact
  basalt: ['Basalt', '#5a5a72', 'Old lava. The dark patches you can see from Earth are made of it.'],
  white: ['Highland rock', '#f0eee6', 'Some of the pale rocks are more than four billion years old. Nearly as old as the Moon.'],
  breccia: ['Breccia', '#a89a9a', 'Lots of broken rocks squashed into one, by something large landing on them.'],
  dust: ['Moon dust', '#c8c8d4', 'Sharp and clingy. Astronauts said it smelled like fireworks.'],
  zap: ['A zapped rock', '#8a8aa4', 'Covered in tiny craters, made by specks of dust from space going very fast.'],
  kreep: ['KREEP', '#b88a7a', 'Really called that. It is made of bits left over when the Moon cooled down.'],
  orange: ['Orange glass', '#ff9a3a', 'Tiny glass beads from a fountain of fire, billions of years ago.', 85],
  green: ['Green glass', '#6fd88a', 'Beads from a different fountain. The Moon used to be a lot more exciting.', 11],
  ice: ['Ice', '#a8ecff', 'Water, hiding in the dark. One day somebody might make tea with it.', 129],
  meteor: ['A visitor', '#7a5a4a', 'A bit of something else entirely, that landed here and stayed.', 200],
  // 8 new common lunar rocks
  anorth: ['Anorthosite', '#eceae4', 'Pale highland crust formed when light crystals floated to the top of the Moon\'s ancient magma ocean.'],
  ilmenite: ['Ilmenite', '#424864', 'A dark shiny mineral rich in iron and titanium, common in lunar lava plains.'],
  olivine: ['Olivine', '#86c462', 'A bright olive-green crystal tossed up from deep beneath the Moon\'s crust by giant impacts.'],
  pyroxene: ['Pyroxene', '#6c7a5c', 'A greenish-brown mineral packed into dark lunar basalt, helping scientists read the Moon\'s volcanic history.'],
  plagio: ['Plagioclase', '#f6f4ee', 'Sparkling pale feldspar crystals that make the bright lunar highlands shine in Earth\'s night sky.'],
  agglut: ['Agglutinate', '#7c788a', 'Tiny crumbs of Moon dust welded into weird glassy shapes by micrometeorite hits.'],
  vesic: ['Bubbly basalt', '#585c74', 'Volcanic lava rock full of frozen gas bubbles, just like a heavy rocky sponge.'],
  norite: ['Norite', '#8e92a4', 'A speckled deep-crust rock tossed to the surface when huge ancient basins formed.'],
  // 12 new special site rocks
  genesis: ['Genesis Rock', '#faf8f2', 'A 4.1-billion-year-old pale anorthosite picked up by Apollo 15 near Hadley Rille.', 11],
  troct: ['Troctolite', '#b8ccb0', 'A rare, ancient highland rock made of pale plagioclase and green olivine.', 35],
  armal: ['Armalcolite', '#4a526e', 'A brand-new mineral first discovered on Apollo 11—named after Armstrong, Aldrin, and Collins!', 58],
  tranq: ['Tranquillityite', '#8a4c54', 'A reddish-brown mineral first spotted in Sea of Tranquillity Moon rocks before ever being found on Earth.', 58],
  pyroxfer: ['Pyroxferroite', '#d8b65a', 'A honey-yellow iron mineral discovered in Apollo 11 lunar basalt.', 70],
  blackg: ['Black glass', '#32364c', 'Tiny dark volcanic beads rich in titanium found right beside Apollo 17\'s famous orange soil.', 85],
  yellowg: ['Yellow glass', '#ffd24a', 'Golden microscopic glass droplets sprayed from an ancient lunar fire fountain.', 96],
  frost: ['Polar frost', '#d4f6ff', 'Delicate ice crystals hiding in shadowed polar craters where temperatures plunge below −200 °C.', 129],
  spinel: ['Pink spinel', '#ff88b8', 'Rare rosy-pink mineral patches spotted from orbit around giant lunar craters.', 165],
  farside: ['Far-side basalt', '#4a5068', 'Dark volcanic rock from the Moon\'s hidden far side, where lava plains are much rarer than on the near side.', 191],
  mantle: ['Mantle shard', '#649a6a', 'A rocky clue excavated from deep below the crust inside the giant South Pole–Aitken Basin.', 203],
  bigmuley: ['Big Muley', '#d0cec6', 'The 11.7-kilogram Apollo 16 boulder is the biggest single Moon rock astronauts carried home.', 328],
};

// 24 Moon mice (8 original + 16 new = 3×)
export const MICE = [
  16, 29, 44, 64, 77, 91, 103, 115, 134, 148, 161, 174,
  186, 198, 212, 223, 242, 253, 263, 281, 299, 310, 323, 336,
].map(deg);

export const MICE_INFO = [
  ['Crumb', 'Lives here for the quiet.'],
  ['Edam', 'Checked the whole Moon. Not cheese.'],
  ['Biscuit', 'Has a very small flag.'],
  ['Neil', 'Took one small step. For a mouse, a big one.'],
  ['Wensley', 'Can jump over the lander, but is modest about it.'],
  ['Dot', 'Is on the far side, thinking.'],
  ['Colby', 'Collects shoelaces. Has one.'],
  ['Brie', 'Waves at the Earth every night.'],
  ['Gouda', 'Likes the view of Tycho Crater.'],
  ['Cheddar', 'Keeps spare crackers in a crater.'],
  ['Stilton', 'Has measured every single bounce.'],
  ['Buzz', 'Loves testing springy boots.'],
  ['Sally', 'Charts the stars with a pocket telescope.'],
  ['Pip', 'Polishes tiny glass beads on Sundays.'],
  ['Pebble', 'Has a favourite basalt rock named Bob.'],
  ['Gruyère', 'Counts shooting stars without blinking.'],
  ['Feta', 'Wears tiny sunglasses in lunar noon.'],
  ['Roquefort', 'Built a miniature sandcastle out of Moon dust.'],
  ['Nibbles', 'Swears Earth looks like a blue blueberry.'],
  ['Sprout', 'Cheered when the cotton seed sprouted on the far side.'],
  ['Orbit', 'Once chased a golf ball halfway round the Moon.'],
  ['Crater', 'Naps in the shade of a giant boulder.'],
  ['Moondust', 'Leaves teeny-tiny pawprints that never blow away.'],
  ['Havarti', 'Keeps the laser mirror dusted with its tail.'],
];

// 24 Feats & challenges (8 original + 16 new = 3×)
export const FEATS = {
  // Original 8 preserved intact
  high: ['Jump higher than a house', 'Things weigh six times less here. You could jump over a car, if there was a car.'],
  crater: ['Fly over a crater in the rover', 'Real rovers went about as fast as a bicycle. This one has been fiddled with.'],
  drop: ['Drop a hammer and a feather', 'Same time. Every time.'],
  lap: ['Go all the way round the Moon', 'The real one is about 11,000 kilometres round. Take sandwiches.'],
  hide: ['Stand where you cannot see the Earth', 'From the far side you never see it. Not ever. The far side does get sunshine, though.'],
  golf: ['Hit a ball right round the Moon', 'Hit something fast enough and it keeps missing the ground. That is what an orbit is.'],
  hole: ['Get a ball in the hole', 'The hole is a crater. A real crater. Nobody has a smaller one.'],
  photo: ['Take a photo with the Earth in it', 'From up here the Earth hardly moves. It hangs in the same bit of sky, and turns.'],
  // 16 new challenges
  fiveSites: ['Visit five real Moon sites', 'Six Apollo missions landed humans on the Moon between 1969 and 1972, plus dozens of robot explorers.'],
  fifteenSites: ['Visit fifteen real Moon sites', 'Spacecraft from five nations have already touched down softly on the Moon.'],
  allSites: ['Visit all thirty Moon sites', 'You have toured historic landing spots from the Sea of Tranquillity to the far side!'],
  tenRocks: ['Collect ten sorts of Moon rock', 'Apollo astronauts brought 382 kilograms of lunar rocks and soil back to Earth for scientists to study.'],
  twentyRocks: ['Collect twenty sorts of Moon rock', 'With no rain or rivers to wear them down, Moon rocks stay crisp and sharp for billions of years.'],
  allRocks: ['Collect all thirty Moon rocks', 'A complete lunar museum! Even the rare minerals named after Apollo astronauts are in your lander.'],
  fiveMice: ['Say hello to five Moon mice', 'Real mice have never lived on the Moon, though old fairy tales joked about green cheese.'],
  twelveMice: ['Say hello to twelve Moon mice', 'Standing still in one-sixth gravity takes patience—your dusty tracks can last millions of years.'],
  allMice: ['Say hello to all twenty-four mice', 'Every single Moon mouse knows your bounce by heart!'],
  longGolf: ['Hit a golf shot 25 bunny hops', 'Modern photo checks put Alan Shepard\'s famous Apollo 14 golf shot at about 36 metres.'],
  megaGolf: ['Hit a golf shot 60 bunny hops', 'With zero air on the Moon, a golf ball never slows down from wind drag.'],
  threeHoles: ['Sink three crater golf shots', 'Lunar craters form when space rocks slam into the Moon at over 70,000 kilometres per hour.'],
  starString: ['Catch a whole string of seven stars', 'With no bright blue sky on the Moon, stars shine even in daytime if you shade your visor!'],
  speedRover: ['Boost the rover with rockets', 'The real Apollo Lunar Roving Vehicle folded up like a suitcase on the side of the lander.'],
  meteorFind: ['Pick up a freshly fallen meteorite', 'Thousands of tiny meteorites strike the Moon every year because there is no atmosphere to burn them up.'],
  doubleLap: ['Go round the Moon twice', 'One lunar day from sunrise to sunrise lasts about 29.5 Earth days—two weeks of daylight and two weeks of night!'],
};

// 30 robot chatter & Moon facts (10 original + 20 new = 3×)
export const SAYS = [
  'Beep. I like it here', 'My wheels are full of Moon', 'It is very quiet. No air, no noise', 'I counted the stars. Lots', 'You bounce well',
  'Is that our house?', 'I have found a rock. Another one', 'Careful, it is a long way down. Slowly', 'Beep means I love you', 'No wind today. Or ever',
  'Moon gravity is one-sixth of Earth\'s', 'Look! Shadows are super sharp here', 'The Moon is about 4.5 billion years old', 'Your footprints could last millions of years', 'Every year the Moon drifts 3.8 cm farther away',
  'Sunlight here gets hotter than boiling water', 'Shady craters get colder than a freezer', 'One Moon day takes nearly a whole Earth month', 'There is no rain to wash my wheels', 'The dark patches are ancient frozen lava',
  'Earth looks four times wider from up here', 'We always see the same face from Earth', 'Beep! Did you try the golf course?', 'No air means feathers fall like hammers', 'Tiny space rocks hit the Moon every day',
  'Water ice hides at the shady poles', 'Apollo 11 landed with barely 30 seconds of fuel left', 'Twelve people have walked on this dust so far', 'Beep-boop. Excellent bouncing form', 'Earthrise is my favourite show',
];

// 15 rewards / presents (5 original + 10 new = 3×)
export const THANKS = [
  [4, 'boots', 'Springy boots', 'You can jump much higher now'],
  [8, 'bag', 'A bigger bag', 'Room for nine rocks'],
  [13, 'puff', 'A puff pack', 'Jump again while you are up there'],
  [18, 'rockets', 'Rockets for the rover', 'Press jump in the rover. Hold on to your ears'],
  [25, 'disco', 'The Moon disco', 'Go and stand by the lander'],
  [32, 'megaBag', 'Explorer satchel', 'Room for twelve rocks at once'],
  [40, 'turboBoots', 'Super lunar springs', 'Even higher moon-bounces!'],
  [48, 'doublePuff', 'Twin puff pack', 'Two mid-air puffs per jump'],
  [56, 'goldRover', 'Golden rover trim', 'Your rover shines in sunlight'],
  [65, 'starHelmet', 'Starry visor', 'Sparkles follow your every hop'],
  [75, 'radar', 'Rock radar glow', 'Rocks shimmer extra bright'],
  [85, 'golfPro', 'Titanium club', 'Extra zip on your golf swings'],
  [95, 'laser', 'Laser beacon', 'A rainbow beam shines from the lander'],
  [108, 'crownBot', 'Robot crown', 'Your little robot wears a shiny crown'],
  [120, 'master', 'Moon Master medal', 'The finest lunar explorer in the galaxy!'],
];
