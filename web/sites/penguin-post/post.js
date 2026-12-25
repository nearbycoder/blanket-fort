// The round. Each letter: who, where it goes on the map, what the ride is like, what it says, and a true thing.
// Rides are bits of ground: s snow, f floes, c a crack in the ice with high walls, i inside the ice, b blizzard, d a big downhill
export const ROUNDS = [
  { name: 'First Post', sub: 'Coast to the Pole' },
  { name: 'Sea & Ice', sub: 'Penguins, seals and deep sea' },
  { name: 'Far South', sub: 'Glaciers, labs and sky' }
];
export const ROUND = [
  // Round 1: First Post (original 12, preserved intact)
  { k: 'pebble', to: 'Pebble', at: [.2, .3], ride: 's70 d50 s50', sky: 'day', says: 'Dear Pebble, please may I have my pebble back? Love, Pebble next door.', fact: 'Adelie penguins make their nests out of little stones. They do pinch them from each other.' },
  { k: 'seal', to: 'Bathtub the seal', at: [.13, .5], ride: 's50 f70 s60', sky: 'day', says: 'Dear Bathtub, your singing came up through my floor again. It was lovely. Do the low one.', fact: 'Weddell seals keep their breathing holes open by scraping the ice with their teeth. They really do sing down there.' },
  { k: 'midge', to: 'Tiny', at: [.24, .7], ride: 's50 c50 d50 s40', sky: 'gold', says: 'DEAR TINY. I HAVE WRITTEN THIS BIG SO YOU CAN STAND ON IT.', fact: 'The biggest animal that lives on land in Antarctica all year round is a midge. It is about as long as a grain of rice, and has no wings.' },
  { k: 'station', to: 'Doctor Mabel', at: [.4, .84], ride: 's40 b80 s60', sky: 'grey', says: 'Dear Doctor Mabel, have you eaten? It is minus thirty. Put your other hat on as well. Love, Mum.', fact: 'Nobody owns Antarctica. Lots of countries promised to keep it for peace and science.' },
  { k: 'petrel', to: 'Flurry', at: [.57, .8], ride: 'd60 c60 s30 d40', sky: 'day', says: 'Dear Flurry, I waved at you all of Tuesday. Then I found out it was snow.', fact: 'Snow petrels are pure white all over, with black eyes and a black beak.' },
  { k: 'whale', to: 'Marjorie', at: [.8, .78], ride: 's30 f120 s40', sky: 'pink', says: 'Dear Marjorie, we could not fit you in the photograph. We have taken nine. Please find enclosed your tail.', fact: 'Blue whales are the biggest animals that have ever lived. They come here in summer to eat krill, which are shrimpy things as long as your little finger.' },
  { k: 'icefish', to: 'Glass', at: [.9, .58], ride: 's30 i70 f50 s30', sky: 'gold', says: 'Dear Glass, I can see right through you. But in a nice way.', fact: 'Antarctic icefish have clear blood. It is the only sort of backboned animal without red blood.' },
  { k: 'volcano', to: 'Mount Erebus', at: [.72, .56], ride: 's40 d120 s40', sky: 'pink', says: 'Dear Mount Erebus, thank you for keeping the kettle on.', fact: 'Mount Erebus is a real volcano, covered in ice, with a lake of hot lava in the top.' },
  { k: 'falls', to: 'The Blood Falls', at: [.83, .34], ride: 'c70 s40 c40 d50', sky: 'gold', says: 'Dear Falls, you have a bit of jam on your chin.', fact: 'There really is a red waterfall here. It is salty water with iron in it, which goes rusty when it meets the air.' },
  { k: 'stone', to: 'A very old stone', at: [.62, .22], ride: 's50 i50 d40 s60', sky: 'night', says: 'Dear Stone, welcome. You have come such a long way. There is soup.', fact: 'Lots of meteorites are found in Antarctica. A dark stone from space is easy to spot on white ice.' },
  { k: 'emperor', to: 'Big Dad', at: [.42, .2], ride: 's30 b90 s30 d40', sky: 'aurora', says: 'Dear Dad, the fishing is good. Home soon. Do not drop the egg. All my love.', fact: 'Emperor penguin dads keep the egg on their feet for about two months, in the dark and the cold, with no dinner. They huddle up and take turns in the warm middle.' },
  { k: 'pole', to: 'The South Pole', at: [.5, .5], ride: 's40 f50 c40 b50 d60 s40', sky: 'aurora', says: 'Dear Bottom of the World, we think you are doing a grand job of holding everything up.', fact: 'At the South Pole the sun comes up once a year and goes down once a year. That is one very long day, and one very long night.' },

  // Round 2: Sea & Ice (12 new stops)
  { k: 'chinstrap', to: 'Pip the Chinstrap', at: [.18, .28], ride: 's45 d55 f50 s40', sky: 'iceblue', says: 'Dear Pip, your little black chin strap is done up very neatly. Have you got a bicycle?', fact: 'Chinstrap penguins have a thin black line of feathers right under their chin, like a hat strap. They live in huge, noisy colonies.' },
  { k: 'gentoo', to: 'Noodle the Gentoo', at: [.14, .49], ride: 's40 f90 d40 s35', sky: 'glacier', says: 'Dear Noodle, you zoomed past so fast my scarf blew off. Please post it back when you stop.', fact: 'Gentoo penguins are the fastest underwater swimmers of all penguins. They can zip along at about 36 kilometres an hour.' },
  { k: 'macaroni', to: 'Tuft the Macaroni', at: [.25, .69], ride: 'd50 c55 s45 d40', sky: 'peach', says: 'Dear Tuft, those golden eyebrows are magnificent. Do you comb them with a tiny fork?', fact: 'Macaroni penguins have bright yellow-orange feathers sticking out above their eyes. They were named after a fancy old-fashioned style of hair.' },
  { k: 'leopard', to: 'Spot the Leopard Seal', at: [.39, .83], ride: 's35 f100 s50', sky: 'coral', says: 'Dear Spot, thank you for not chasing the postie. Enclosed: one polite wave from a sensible distance.', fact: 'Leopard seals have spotted grey coats and wide grins. They are speedy swimmers and one of the top hunters in Antarctic waters.' },
  { k: 'crabeater', to: 'Crunch the Crabeater', at: [.58, .82], ride: 'f85 s45 f60 s35', sky: 'frost', says: 'Dear Crunch, I hear you do not actually eat crabs. Sorry about the crab cake in the parcel.', fact: 'Despite their name, crabeater seals eat almost nothing but krill. Their bumpy teeth work like a kitchen sieve to strain krill from the sea.' },
  { k: 'orca', to: 'The Orca Pod', at: [.79, .77], ride: 's30 f115 d45 s30', sky: 'emeraldAurora', says: 'Dear Pod, splendid splashing on Wednesday. Very tidy waves. Ten out of ten from the shore.', fact: 'Orcas travel in close family groups called pods. In Antarctica, some pods work together to make waves that wash seals off floating ice.' },
  { k: 'albatross', to: 'Captain Wings', at: [.88, .56], ride: 'd75 s40 d65 s35', sky: 'midnightSun', says: 'Dear Captain, you have been gliding since Tuesday week. Do your arms not get tired?', fact: 'Wandering albatrosses have the widest wingspan of any living bird, more than three metres across. They can glide on ocean winds for hours without flapping.' },
  { k: 'skua', to: 'Barnaby the Skua', at: [.73, .54], ride: 's45 b65 d50 s35', sky: 'storm', says: 'Dear Barnaby, please return Professor Jo\'s cheese sandwich. And her left woolly mitten.', fact: 'South polar skuas are bold, clever seabirds. They are famous for swooping down to pinch snacks from penguins and scientists alike.' },
  { k: 'krill', to: 'Ten Thousand Krill', at: [.82, .32], ride: 's30 f80 i55 s35', sky: 'sunset', says: 'Dear All of You, sorry there is only one letter. Please pass it round the swarm.', fact: 'Antarctic krill gather in swarms so enormous they can sometimes be spotted from space. Almost every whale, seal, and penguin here relies on them for dinner.' },
  { k: 'squid', to: 'Inky the Colossal Squid', at: [.63, .23], ride: 's30 i95 f45 s35', sky: 'starlight', says: 'Dear Inky, we tried to knit you a jumper, then remembered how many arms you have. Here is a sock.', fact: 'Colossal squid live in the deep, dark Southern Ocean. They have the largest eyes in the animal kingdom, each about the size of a dinner plate.' },
  { k: 'spider', to: 'Longlegs the Sea Spider', at: [.43, .21], ride: 's35 i75 c50 s35', sky: 'lavender', says: 'Dear Longlegs, four pairs of snow boots are on back order. We will pop them round on Thursday.', fact: 'Antarctic sea spiders can grow as wide as a dinner plate. Cold water holds lots of oxygen, which helps some polar sea creatures grow surprisingly big.' },
  { k: 'elephant', to: 'Honk the Elephant Seal', at: [.49, .51], ride: 's45 f75 b55 s40', sky: 'rose', says: 'Dear Honk, we heard your nose from three islands away. Bless you.', fact: 'Southern elephant seals are the largest seals in the world. They can dive more than a kilometre deep and hold their breath for over an hour.' },

  // Round 3: Far South (12 new stops)
  { k: 'ross', to: 'The Ross Ice Shelf', at: [.21, .31], ride: 's40 c70 d55 s35', sky: 'glacier', says: 'Dear Shelf, we tried to set a teapot on you, but you are taller than a ten-storey building.', fact: 'The Ross Ice Shelf is the largest floating sheet of ice on Earth, roughly the size of France. Its cliffs tower tens of metres above the sea.' },
  { k: 'vostok', to: 'Lake Vostok', at: [.15, .52], ride: 's35 i110 s45', sky: 'starlight', says: 'Dear Lake, it has been fifteen million years. How is the water? Still a bit nippy?', fact: 'Lake Vostok is a huge liquid lake buried nearly four kilometres beneath the Antarctic ice sheet. It has been sealed away from daylight for millions of years.' },
  { k: 'valleys', to: 'The Dry Valleys', at: [.26, .72], ride: 'c65 b55 c50 s35', sky: 'sunset', says: 'Dear Dry Valleys, I packed my umbrella for nothing. Not even a tiny drizzle.', fact: 'The McMurdo Dry Valleys are one of the driest places on Earth. Fierce downhill winds blow the snow away, leaving bare rock that scientists compare to Mars.' },
  { k: 'deception', to: 'Deception Island', at: [.41, .84], ride: 's35 f65 d70 s35', sky: 'coral', says: 'Dear Island, thank you for the warm puddles. Very nice on chilly webbed toes.', fact: 'Deception Island is a ring-shaped volcano you can sail right inside. Underground volcanic heat warms patches of its black sandy beaches until they steam.' },
  { k: 'berg15', to: 'Iceberg B-15', at: [.59, .81], ride: 'f70 c55 f65 s35', sky: 'iceblue', says: 'Dear B-15, you drifted off before I finished writing your postcode. Hope this catches up.', fact: 'In the year 2000, Iceberg B-15 broke off the Ross Ice Shelf. It was the biggest iceberg ever recorded, covering an area larger than Jamaica.' },
  { k: 'hut', to: 'The Old Explorer Hut', at: [.78, .76], ride: 's40 b75 s55', sky: 'peach', says: 'Dear Hut, somebody left a tin of cocoa on the shelf in 1909. It still looks alright.', fact: 'Wooden huts built by early explorers like Scott and Shackleton still stand in Antarctica. Because it is so cold and dry, old tins and boots are preserved like a museum.' },
  { k: 'corelab', to: 'The Ice Core Lab', at: [.89, .57], ride: 's35 i85 d45 s35', sky: 'frost', says: 'Dear Lab, please do not sneeze on the eight-hundred-thousand-year-old air bubbles.', fact: 'Scientists drill long tubes of ancient ice called ice cores. Tiny bubbles trapped inside let them study what Earth\'s air was like hundreds of thousands of years ago.' },
  { k: 'tardigrade', to: 'Mighty the Water Bear', at: [.71, .55], ride: 's45 c55 i55 s35', sky: 'lavender', says: 'Dear Mighty, you survived being frozen solid again. Honestly, what a show-off.', fact: 'Tardigrades, or water bears, are microscopic eight-legged creatures living in Antarctic moss. When it freezes, they curl into a dry little ball and wait for spring.' },
  { k: 'creche', to: 'The Chick Creche', at: [.84, .34], ride: 's40 b65 s40 d45', sky: 'rose', says: 'Dear Chicks, stay in the huddle and stop poking your neighbour with your beak. Love, Mum.', fact: 'When penguin chicks grow too big to sit on their parents\' feet, they huddle in fluffy groups called creches to keep warm while both parents go fishing.' },
  { k: 'auroraobs', to: 'The Aurora Observatory', at: [.61, .21], ride: 's35 d60 b60 s40', sky: 'emeraldAurora', says: 'Dear Observatory, the sky has turned bright green again. Is somebody painting up there?', fact: 'In the southern hemisphere, the glowing night curtains are called the aurora australis. They happen when tiny particles from the Sun bump into air high above the pole.' },
  { k: 'balloon', to: 'The Polar Balloon', at: [.41, .21], ride: 'd70 s45 d60 s35', sky: 'midnightSun', says: 'Dear Balloon, you are floating near the edge of space. Do not forget your woolly jumper.', fact: 'Scientists launch giant helium balloons in Antarctica that float higher than aeroplanes. Polar winds carry them in a huge circle around the continent for weeks.' },
  { k: 'giantpetrel', to: 'Gust the Giant Petrel', at: [.51, .5], ride: 's35 f55 c45 b55 d60 s35', sky: 'storm', says: 'Dear Gust, you landed in a gale without spilling a drop of tea. Most impressive.', fact: 'Southern giant petrels have a special tube on top of their beak that helps them smell food across the ocean and get rid of extra salt from sea water.' }
];

export const SKIES = {
  // Original 6
  day: ['#4fb0f0', '#d8f2ff', '#ffffff', '#d4ebfa', '#8fb8e0'],
  gold: ['#6fa8e8', '#ffe6b8', '#fffaf0', '#f0dcd0', '#a8a0d8'],
  grey: ['#8fa4c4', '#dfe8f2', '#f4f8ff', '#d0dcec', '#93a6c8'],
  pink: ['#7a7ad8', '#ffc4d4', '#fff4fa', '#e8d0ec', '#9a8ad0'],
  night: ['#101848', '#4a5ab0', '#c8d8ff', '#9fb4ec', '#38489a'],
  aurora: ['#0c1440', '#2f4a98', '#bcd4ff', '#93b0ea', '#2c3f8c'],
  // 12 new skies (18 total)
  midnightSun: ['#3a72c8', '#ffd998', '#fff8ec', '#e8dcce', '#7c82c0'],
  iceblue: ['#2288d8', '#bceeff', '#f6fcff', '#bfe4f8', '#68a4d4'],
  sunset: ['#58489c', '#ff9e74', '#fff0e6', '#e8c4c0', '#86689e'],
  emeraldAurora: ['#0a1c38', '#1f5a78', '#b8e8ea', '#82b4d0', '#1e4266'],
  peach: ['#6888d4', '#ffd0b8', '#fff8f2', '#eed6d0', '#9c92c8'],
  lavender: ['#665ec8', '#e2ccff', '#fbf6ff', '#dfd4f4', '#8e84c6'],
  glacier: ['#3282b8', '#c8f0f4', '#f2fdff', '#b8e4ec', '#6e9ec2'],
  rose: ['#905898', '#ffbdd0', '#fff4f8', '#ecd0dc', '#9c78a8'],
  storm: ['#4a5a78', '#aebcd0', '#e6eef8', '#b4c2d8', '#667698'],
  starlight: ['#0c1036', '#2e387c', '#c4d2f8', '#90a4dc', '#28326e'],
  frost: ['#66a8de', '#e6f6ff', '#ffffff', '#d0e8f8', '#8eb6dc'],
  coral: ['#6c62b8', '#ffb09c', '#fff4ee', '#ecc8c4', '#947ab4']
};

export const HATS = [
  ['none', 'No hat', 0],
  ['post', 'Post cap', 0],
  ['beret', 'Beret', 60],
  ['bobble', 'Bobble hat', 100],
  ['earmuffs', 'Earmuffs', 150],
  ['ushanka', 'Fluffy hat', 200],
  ['party', 'Party hat', 250],
  ['chef', 'Chef hat', 320],
  ['sailor', 'Sailor cap', 390],
  ['top', 'Top hat', 450],
  ['beanie', 'Stripey beanie', 520],
  ['viking', 'Horned helmet', 620],
  ['flower', 'Flower crown', 700],
  ['explorer', 'Sun helmet', 820],
  ['wizard', 'Wizard hat', 920],
  ['pirate', 'Pirate hat', 1000],
  ['aviator', 'Pilot goggles', 1150],
  ['bow', 'Big bow', 1280],
  ['crown', 'Crown', 1400],
  ['tea', 'Teapot cosy', 1600],
  ['halo', 'Snowflake halo', 1850],
  ['astronaut', 'Space helmet', 2150],
  ['jester', 'Jester cap', 2500],
  ['king', 'Royal tiara', 2900]
];

export const RIDES = [
  ['belly', 'Tummy', 0],
  ['box', 'Cardboard box', 90],
  ['tray', 'Tea tray', 180],
  ['pillow', 'Feather pillow', 260],
  ['ring', 'Rubber ring', 350],
  ['skis', 'Wooden skis', 460],
  ['sledge', 'Sledge', 580],
  ['toboggan', 'Toboggan', 680],
  ['surf', 'Surfboard', 760],
  ['bath', 'Bath', 850],
  ['tin', 'Biscuit tin', 960],
  ['boat', 'Paper boat', 1080],
  ['cake', 'A cake', 1200],
  ['shell', 'Giant shell', 1350],
  ['canoe', 'Red canoe', 1550],
  ['teacup', 'Giant teacup', 1800],
  ['barrel', 'Oak barrel', 2100],
  ['carpet', 'Magic carpet', 2500]
];

export const CHEERS = [
  'Post!', 'Is it for me?', 'Nice hat', 'Mind the seal', 'Go on, my love', 'Any parcels?', 'Whee', 'Lean!',
  'First class!', 'Mind the ice!', 'Lovely sliding!', 'Keep your beak up!', 'Any postcards?', 'Hooray for post!',
  'Watch that snowdrift!', 'Cheerio!', 'Zoom zoom!', 'Look at that scarf!', 'Special delivery!', 'Save me a fish!',
  'Mind the gap!', 'Splendid form!', 'Waddle on!', 'Tea is on!'
];
