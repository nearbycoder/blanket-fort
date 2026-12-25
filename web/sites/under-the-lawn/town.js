// The ground, the ways through it, and all the words. No drawing in here.
export const C = 20, COLS = 128, ROWS = 36, W = C * COLS, SKY = 210, DEEP = C * ROWS;
export const at = (c, r) => r * COLS + c, inside = (c, r) => c >= 0 && r >= 0 && c < COLS && r < ROWS;
export const NO = 65535, bfsQ = new Uint16Array(COLS * ROWS);
export const seeded = (s) => () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
// How far is every dug cell from the goals?
export function field(dug, goals, out = new Uint16Array(COLS * ROWS)) {
  out.fill(NO); let a = 0, b = 0; for (const g of goals) if (dug[g]) { out[g] = 0; bfsQ[b++] = g; }
  while (a < b) { const i = bfsQ[a++], c = i % COLS, d = out[i] + 1; if (c > 0 && dug[i - 1] && out[i - 1] === NO) { out[i - 1] = d; bfsQ[b++] = i - 1; } if (c < COLS - 1 && dug[i + 1] && out[i + 1] === NO) { out[i + 1] = d; bfsQ[b++] = i + 1; } if (i >= COLS && dug[i - COLS] && out[i - COLS] === NO) { out[i - COLS] = d; bfsQ[b++] = i - COLS; } if (i < COLS * (ROWS - 1) && dug[i + COLS] && out[i + COLS] === NO) { out[i + COLS] = d; bfsQ[b++] = i + COLS; } }
  return out;
}
export const pack = (dug) => { let s = ''; for (let i = 0; i < dug.length; i += 8) { let b = 0; for (let j = 0; j < 8; j++) b |= (dug[i + j] ? 1 : 0) << j; s += String.fromCharCode(b); } return btoa(s); };
export const unpack = (t) => {
  const s = atob(t), d = new Uint8Array(COLS * ROWS);
  if (s.length === 330) { // migrate legacy 80x33 town saves cleanly
    for (let r = 0; r < 33; r++) for (let c = 0; c < 80; c++) { const oi = r * 80 + c; d[r * COLS + c] = (s.charCodeAt(oi >> 3) >> (oi & 7)) & 1; }
    return d;
  }
  for (let i = 0; i < d.length; i++) d[i] = (s.charCodeAt(i >> 3) >> (i & 7)) & 1;
  return d;
};
// Rooms are long and round at the corners, this many cells each way from the middle
export const RX = 4, RY = 2; export const roomCells = (c, r) => { const l = []; for (let y = -RY; y <= RY; y++) for (let x = -RX; x <= RX; x++) if (Math.abs(x) < RX || Math.abs(y) < RY) l.push([c + x, r + y]); return l; };

export const ROOMS = { // name, crumbs, how many ants before it turns up, what it is for
  queen: ['Throne room', 0, 0, 'The Queen lays all the eggs. She is Mum to everybody.'],
  larder: ['Larder', 4, 0, 'Crumbs come here first.'],
  nursery: ['Nursery', 6, 0, 'Eggs are tucked in here.'],
  bedroom: ['Bedroom', 8, 9, 'Ants really do nap. Lots of tiny naps, about a minute each.'],
  bakery: ['Bakery', 9, 10, 'Warm crumb loaves every morning. Mostly made of crumbs.'],
  mushrooms: ['Mushroom garden', 10, 12, 'Leafcutter ants grow their own fungus to eat. They were farming long before people.'],
  library: ['Library', 10, 13, 'Very quiet, except for the rustling of six-legged page turners.'],
  tea: ['Tea parlour', 11, 14, 'Dandelion tea, served in acorn cups with a biscuit on the side.'],
  post: ['Post office', 11, 15, 'Ants pass messages by tapping antennae. Faster than a postcard.'],
  dairy: ['Dairy', 12, 16, 'Some ants look after greenfly and stroke them for sweet honeydew.'],
  workshop: ['Workshop', 12, 17, 'Leaf-sewing, twig-mending, and tiny boot repairs.'],
  seedvault: ['Seed vault', 12, 18, 'Harvester ants store seeds in dry rooms and bite off the sprouts so they keep.'],
  honeycellar: ['Honeypot cellar', 13, 19, 'Honeypot ants hang from the ceiling like living jars of sweet nectar.'],
  kitchen: ['Kitchen', 12, 20, 'Soup of the day is crumb.'],
  compost: ['Compost loft', 13, 21, 'Leafcutter ants keep a tidy rubbish chamber far away from the nursery.'],
  greenhouse: ['Root greenhouse', 14, 22, 'Dandelion roots dangle through the ceiling and drip cool rainwater.'],
  artstudio: ['Art studio', 14, 23, 'Painted in mud, berry juice, and bright dandelion yellow.'],
  ballroom: ['Ballroom', 15, 24, 'Six feet each. It takes a while to learn a waltz.'],
  laundry: ['Washroom', 15, 25, 'Ants groom each other all day to keep the whole colony spotless.'],
  toyshop: ['Toy shop', 15, 26, 'Marbles, conkers, and miniature scooters built for six feet.'],
  gym: ['Gymnasium', 15, 27, 'Lifting crumbs twenty times your own weight builds mighty jaws.'],
  pool: ['Swimming pool', 15, 28, 'Fills up when it rains.'],
  musichall: ['Music hall', 16, 29, 'Some ants make tiny squeaks by rubbing ridges on their tummy.'],
  cinema: ['Cinema', 16, 30, 'Tonight showing: The Great Picnic, with extra crumb popcorn.'],
  guardpost: ['Guard post', 16, 31, 'Some soldier ants have flat heads and plug the doorway like a cork.'],
  museum: ['Museum', 15, 32, 'Everything you dig up is on show.'],
  weather: ['Weather station', 17, 33, 'Ants sense dropping air pressure and hurry indoors before a storm.'],
  clinic: ['First-aid room', 17, 34, 'Some ants carry injured sisters home and lick their wounds clean.'],
  tailor: ['Hat shop', 17, 35, 'Caps, bonnets, and shiny acorn helmets, all in size minuscule.'],
  theatre: ['Puppet theatre', 18, 36, 'Putting on a shadow play about a very tall lawnmower.'],
  bandstand: ['Bandstand', 18, 37, 'Brass buttons for cymbals and hollow grass stems for flutes.'],
  school: ['School', 18, 38, 'Older ants really do show younger ones the way to the food.'],
  observatory: ['Starlight den', 19, 40, 'Glow-worms and crystal pebbles make a tiny underground night sky.'],
  jamroom: ['Jam pantry', 19, 42, 'Rows of glowing berry jars, sealed tight with pine sap.'],
  trainroom: ['Tunnel depot', 20, 44, 'A tiny handcart for hauling extra-heavy strawberries down the hall.'],
  clockroom: ['Clock room', 22, 46, 'Ants have an inner body clock that tells them when dawn is coming.']
};

export const FINDS = [ // key, name, a true thing
  ['coin', 'An old coin', 'Coins hardly ever rot away, so the ground keeps them for a very long time.'],
  ['ammonite', 'An ammonite', 'It lived in the sea when there were dinosaurs. Find one, and that rock was once at the bottom of the sea.'],
  ['button', 'A brass button', 'Someone has been going about with one side flapping.'],
  ['key', 'A rusty key', 'Rust is what iron turns into when it gets wet and meets the air.'],
  ['spoon', 'A teaspoon', 'So that is where it went.'],
  ['dino', 'A toy dinosaur', 'Not a real one. A real one would not fit under the lawn.'],
  ['pot', 'A bit of blue plate', 'People dig up old plates all the time. Fired clay can last for thousands of years.'],
  ['acorn', 'An acorn', 'Squirrels and jays bury acorns and forget some. The forgotten ones can grow into oak trees.'],
  ['flint', 'A flint tool', 'People made knives out of flint long before they had metal.'],
  ['tooth', 'A milk tooth', 'The outside of a tooth is the hardest thing in your body.'],
  ['snail', 'A snail shell', 'A snail grows its shell as it grows itself. It never has to move house.'],
  ['crystal', 'A crystal', 'Crystals grow. Very slowly, and with very straight edges.'],
  ['teapot', 'A tiny teapot', 'Far too small for people. Exactly right for ants.'],
  ['sock', 'The other sock', 'Everyone has been looking for this.'],
  ['marble', 'A marble', 'The twist in the middle is coloured glass, put in while it was hot and soft.'],
  ['bell', 'A little bell', 'It still rings. An ant would feel it through her feet, because ants have no ears.'],
  ['trilobite', 'A trilobite fossil', 'Trilobites crawled along ancient sea floors more than 250 million years ago, long before dinosaurs.'],
  ['fern', 'A fern fossil', 'Ancient ferns pressed into mud and turned to stone. Some fern families are still growing today.'],
  ['amber', 'A piece of amber', 'Amber is tree resin that hardened over millions of years. Sometimes it traps tiny ancient insects inside.'],
  ['roman', 'A Roman coin', 'Roman coins still turn up in British gardens nearly two thousand years after someone dropped them.'],
  ['pipe', 'A clay pipe', 'Hundreds of years ago, clay pipes were cheap and snapped easily, so gardeners still find bits of white stem.'],
  ['compass', 'A brass compass', 'A compass needle is a tiny magnet that lines up with the Earth and always points north.'],
  ['thimble', 'A sewing thimble', 'People have worn thimbles on their fingers for thousands of years to push needles through tough cloth.'],
  ['bottle', 'A green glass bottle', 'Old glass bottles were blown by hand, so you can often spot tiny air bubbles trapped inside the glass.'],
  ['quartz', 'A quartz cluster', 'Quartz is one of the commonest minerals in Earth’s crust. Even beach sand is mostly tiny grains of quartz.'],
  ['shark', 'A fossil shark tooth', 'Sharks grow and shed thousands of teeth in a lifetime, which is why fossil shark teeth are found all over the world.'],
  ['arrowhead', 'A stone arrowhead', 'Long ago, skilled makers chipped flint with antler tools to shape razor-sharp arrowheads.'],
  ['watch', 'A pocket watch', 'Old pocket watches ran on a tightly coiled spring and tiny brass gears instead of a battery.'],
  ['domino', 'A bone domino', 'Dominoes first appeared in China over eight hundred years ago, and were often carved from bone or wood.'],
  ['ring', 'A bronze ring', 'Bronze is made by melting copper and tin together, making a metal much harder than either one alone.'],
  ['urchin', 'A sea urchin fossil', 'Fossil sea urchins are sometimes called fairy loaves because their five-sided chalk shells look like little buns.'],
  ['geode', 'A purple geode', 'Geodes start as hollow bubbles in rock, slowly lined with sparkling crystals by mineral-rich water.'],
  ['horseshoe', 'A lucky horseshoe', 'Horseshoes protect a horse’s hooves on hard roads. Nails go only into the tough outer rim, which has no feeling.'],
  ['belemnite', 'A belemnite fossil', 'This bullet-shaped stone is the inner skeleton of a squid-like creature that swam in Jurassic seas.'],
  ['shell', 'A scallop fossil', 'Scallops can actually swim by clapping their two ridged shells together to squirt out water.'],
  ['whistle', 'A tin whistle', 'Blowing across the edge inside a whistle makes the air vibrate, and shorter tubes play higher notes.'],
  ['dice', 'A spotted die', 'On a standard six-sided die, the dots on opposite faces always add up to seven.'],
  ['locket', 'A brass locket', 'Lockets are tiny hinged pendants made to keep a painted portrait or a lock of hair safe inside.'],
  ['spectacles', 'Tiny spectacles', 'Curved glass lenses bend light rays to help eyes focus. Spectacles were invented in Italy over 700 years ago.'],
  ['stamp', 'A wax seal stamp', 'Before envelopes had glue, people dripped melted wax on folded letters and pressed a brass stamp into it.'],
  ['peg', 'A wooden clothes peg', 'Old wooden dolly pegs were turned on a lathe from a single piece of beech or ash wood.'],
  ['conker', 'A shiny conker', 'Conkers are the seeds of horse chestnut trees, packed inside spiky green cases that split open in autumn.'],
  ['pinecone', 'A pine cone', 'Pine cones open their wooden scales in dry weather to release winged seeds, and close up when it rains.'],
  ['coral', 'A fossil coral', 'Fossil corals look like stony honeycombs. They show that warm shallow seas once covered the land.'],
  ['crinoid', 'A sea lily fossil', 'Crinoid stems look like stacked stone beads, but they belonged to ancient sea animals related to starfish.'],
  ['pyrite', 'Fool’s gold', 'Pyrite is an iron mineral that grows in neat shiny brass cubes. Prospectors called it fool’s gold because it tricked them.'],
  ['bead', 'A blue glass bead', 'Ancient travellers traded coloured glass beads across continents, colouring molten glass with copper and cobalt.'],
  ['whorl', 'A spindle whorl', 'This heavy stone bead helped spinners twist sheep’s wool into strong yarn, spinning like a tiny flywheel.'],
  ['keywind', 'A clockwork key', 'Clockwork toys and wind-up clocks stored energy inside a tightly wound strip of springy steel.'],
  ['leafprint', 'A leaf fossil', 'Fine mud can capture every delicate vein of a fallen leaf before slowly pressing into shale rock.']
];

export const FOODS = [
  ['cake', 7], ['strawberry', 6], ['cheese', 6], ['leaf', 5], ['jelly', 7], ['toast', 6],
  ['watermelon', 8], ['biscuit', 6], ['apple', 6], ['blueberry', 5], ['pretzel', 6], ['croissant', 7],
  ['grape', 5], ['honeycomb', 8], ['pancake', 7], ['cherry', 5], ['carrot', 5], ['peanut', 5],
  ['pear', 6], ['muffin', 7]
];

// What the ants would like next. t is the town.
export const WISHES = [
  ['Something to eat, please. Drop it on the grass', 'food', (t) => t.dropped > 0, 'An ant can carry something many times heavier than herself. That would be you, carrying a car.'],
  ['A larder to put the crumbs in', 'larder', (t) => t.has('larder'), 'Ants leave a smelly trail, so their sisters can follow it to the food.'],
  ['A nursery for the eggs', 'nursery', (t) => t.has('nursery'), 'First an egg, then a grub, then a pupa, then an ant. No ant is ever a small ant. They come out full size.'],
  ['Dig until you find something', 'dig', (t) => t.found.length > 0, 'Ants move so much soil that they are nearly as good for a garden as worms.'],
  ['Ten ants', 'ant', (t) => t.ants >= 10, 'All these ants are sisters.'],
  ['Somewhere to nap', 'bedroom', (t) => t.has('bedroom'), 'Ants smell with their antennae, those two bendy bits on their heads.'],
  ['A mushroom garden', 'mushrooms', (t) => t.has('mushrooms'), 'Ants do have two stomachs. One for themselves, and one for sharing.'],
  ['Another front door. Dig up to the grass', 'door', (t) => t.doors >= 2, 'Real nests can have lots of doors. Good for air, and handy if one is shut.'],
  ['Sixteen ants', 'ant', (t) => t.ants >= 16, 'Queens can live a very long time. One lived for nearly 29 years.'],
  ['A dairy, with greenfly', 'dairy', (t) => t.has('dairy'), 'Ladybirds would like to eat the greenfly. The ants shoo them off.'],
  ['Say hello to a visitor. Give them a tap', 'visitor', (t) => t.tickled > 0, 'Worms make tunnels that let air and rain into the soil. Plants love them.'],
  ['Three treasures', 'dig', (t) => t.found.length >= 3, 'Ants have been about since the time of the dinosaurs.'],
  ['A kitchen', 'kitchen', (t) => t.has('kitchen'), 'Ants share food mouth to mouth. It is also how they pass on the news.'],
  ['A ballroom', 'ballroom', (t) => t.has('ballroom'), 'Ants have six legs. They walk with three down and three up, like a stool that keeps changing its mind.'],
  ['Twenty eight ants', 'ant', (t) => t.ants >= 28, 'Ants breathe through tiny holes along their sides.'],
  ['A swimming pool, for when it rains', 'pool', (t) => t.has('pool'), 'In a flood, some ants hold on to each other and make a raft.'],
  ['A museum for the treasures', 'museum', (t) => t.has('museum'), 'There are more than ten thousand kinds of ant.'],
  ['A school', 'school', (t) => t.has('school'), 'One ant is not very clever. Lots of ants together are.'],
  ['Eight treasures', 'dig', (t) => t.found.length >= 8, 'An ant town can go deeper than a grown up is tall.'],
  ['Fifty ants, and then a ball', 'ant', (t) => t.ants >= 50, 'It is the nicest town under any lawn.'],
  ['A bakery for warm crumb loaves', 'bakery', (t) => t.has('bakery'), 'Some ants chew seeds into tiny moist balls called ant bread before feeding them to larvae.'],
  ['A quiet library', 'library', (t) => t.has('library'), 'Ants have tiny brains with around 250,000 nerve cells, yet together they build whole cities.'],
  ['A cosy tea parlour', 'tea', (t) => t.has('tea'), 'Many garden plants give ants sweet nectar drops in exchange for chasing away hungry caterpillars.'],
  ['Drop five picnic treats on the lawn', 'food', (t) => t.dropped >= 5, 'Foraging ants remember landmarks like trees and grass blades to find their way straight home.'],
  ['A post office for messages', 'post', (t) => t.has('post'), 'Ants use dozens of different chemical scents called pheromones to say food, danger, or follow me.'],
  ['A workshop for mending things', 'workshop', (t) => t.has('workshop'), 'Weaver ants stitch living leaves into treetop tents using silk spun by their own larvae.'],
  ['Twelve buried treasures', 'dig', (t) => t.found.length >= 12, 'A single handful of healthy garden soil holds billions of microscopic helpers turning dead leaves into food for plants.'],
  ['A dry seed vault', 'seedvault', (t) => t.has('seedvault'), 'Harvester ants spread wildflower seeds across meadows by carrying them underground and forgetting a few.'],
  ['A honeypot cellar', 'honeycellar', (t) => t.has('honeycellar'), 'Desert honeypot ants store sweet nectar inside special sisters whose tummies swell up like golden grapes.'],
  ['Say hello to three visitors', 'visitor', (t) => t.tickled >= 3, 'Woodlice are not insects at all — they are land-living crustaceans, cousins of crabs and shrimps.'],
  ['A tidy compost loft', 'compost', (t) => t.has('compost'), 'Ants keep their rubbish far from the nursery so mould and germs cannot reach the eggs.'],
  ['A root greenhouse', 'greenhouse', (t) => t.has('greenhouse'), 'Underground fungi wrap gently around plant roots, trading minerals from the soil for sugars made in the leaves.'],
  ['Three front doors to the lawn', 'door', (t) => t.doors >= 3, 'Extra nest doors help warm stale air float out while cool fresh air sinks into the tunnels.'],
  ['An art studio', 'artstudio', (t) => t.has('artstudio'), 'Ants can see polarised patterns in the blue sky that human eyes cannot spot, using them like a compass.'],
  ['A bubbly washroom', 'laundry', (t) => t.has('laundry'), 'Ants have a tiny built-in comb on their front legs just for brushing dust off their antennae.'],
  ['Eighteen buried treasures', 'dig', (t) => t.found.length >= 18, 'Fossils form when mud or sand buries a shell or bone quickly and minerals slowly turn it to stone.'],
  ['A toy shop for six-footed fun', 'toyshop', (t) => t.has('toyshop'), 'Desert ants actually count their own steps to measure how far they have walked from their front door.'],
  ['A gymnasium for lifting crumbs', 'gym', (t) => t.has('gym'), 'Trap-jaw ants can snap their jaws shut faster than almost any other movement in the animal kingdom.'],
  ['Fifty-five busy ants', 'ant', (t) => t.ants >= 55, 'When a young queen starts a brand new nest, she sheds her wings and uses their muscles as food for her first babies.'],
  ['A music hall', 'musichall', (t) => t.has('musichall'), 'If an ant gets trapped under fallen soil, she squeaks by rubbing her tummy so her sisters dig her out.'],
  ['A tiny cinema', 'cinema', (t) => t.has('cinema'), 'Ants have compound eyes made of hundreds of tiny lenses, great for spotting movement on the lawn.'],
  ['Drop twelve snacks on the grass', 'food', (t) => t.dropped >= 12, 'Different ant species prefer different meals — some love sweet nectar, others seeds, and some even hunt tiny beetles.'],
  ['A guard post', 'guardpost', (t) => t.has('guardpost'), 'Turtle ants have flat, round armoured heads shaped to fit their nest entrance like a living door.'],
  ['Twenty-four buried treasures', 'dig', (t) => t.found.length >= 24, 'Earthworms breathe right through their damp skin, which is why they come up when heavy rain floods their burrows.'],
  ['A weather station', 'weather', (t) => t.has('weather'), 'Ants can feel tiny changes in moisture and warmth inside the soil, moving eggs up or down to the cosiest room.'],
  ['A first-aid room', 'clinic', (t) => t.has('clinic'), 'Matabele ants carry wounded sisters back to the nest and coat scrapes with germ-fighting saliva.'],
  ['Sixty-two ants in town', 'ant', (t) => t.ants >= 62, 'All the ants on Earth together weigh roughly as much as all the wild birds and wild mammals put together.'],
  ['A hat shop', 'tailor', (t) => t.has('tailor'), 'An ant’s skeleton is on the outside — a light, tough shell called an exoskeleton made of chitin.'],
  ['Say hello to six visitors', 'visitor', (t) => t.tickled >= 6, 'Hedgehogs are great garden friends because they snuffle through lawns at dusk munching slugs and beetles.'],
  ['A puppet theatre', 'theatre', (t) => t.has('theatre'), 'Ants live on every continent on Earth except Antarctica, where it is far too icy.'],
  ['A lively bandstand', 'bandstand', (t) => t.has('bandstand'), 'Crickets chirp by rubbing a scraper on one wing against a row of tiny teeth on the other.'],
  ['Four front doors to the lawn', 'door', (t) => t.doors >= 4, 'Some wood ant mounds reach taller than a child, thatched with pine needles to shed the rain.'],
  ['Thirty-two buried treasures', 'dig', (t) => t.found.length >= 32, 'Topsoil takes hundreds of years to build up, layer by patient layer, from powdered rock and fallen leaves.'],
  ['A starlight den', 'observatory', (t) => t.has('observatory'), 'Night-foraging bull ants can navigate home using dim moonlight and the shapes of trees against the sky.'],
  ['A jam pantry', 'jamroom', (t) => t.has('jamroom'), 'Bumblebees and ants both belong to the same big insect family, along with wasps and sawflies.'],
  ['Seventy ants bustling about', 'ant', (t) => t.ants >= 70, 'Army ants link legs together to build living bridges across gaps so their sisters can march straight over.'],
  ['A tunnel depot', 'trainroom', (t) => t.has('trainroom'), 'When two lines of ants meet on a narrow trail, returning ants carrying heavy food often get the middle lane.'],
  ['Forty buried treasures', 'dig', (t) => t.found.length >= 40, 'Even deep under a quiet lawn, ancient river pebbles and sea fossils tell stories millions of years old.'],
  ['Drop twenty picnics on the grass', 'food', (t) => t.dropped >= 20, 'When a scout finds a feast, she runs home laying a thicker scent trail so dozens of helpers hurry out.'],
  ['A grand clock room', 'clockroom', (t) => t.has('clockroom'), 'Nurses inside a dark nest work round the clock, while outdoor foragers follow the Sun’s daily rhythm.'],
  ['Say hello to ten visitors', 'visitor', (t) => t.tickled >= 10, 'A single square metre of meadow turf can be home to hundreds of tiny beetles, spiders, worms, and springtails.'],
  ['Eighty ants, and a grand carnival', 'ant', (t) => t.ants >= 80, 'From the first crumb to a bustling underground city — truly the grandest town under any lawn.']
];

export const NAMES = 'Dot,Pip,Bean,Olive,Crumb,Tilly,Moss,Fern,Biscuit,Nettle,Pearl,Pickle,Mabel,Wren,Poppy,Hattie,Twig,Bramble,Clover,Ivy,Nell,Button,Plum,Dilly,Figgy,Maud,Toffee,Juniper,Edie,Acorn,Peggy,Sorrel,Winnie,Barley,Hazel,Midge,Elsie,Conker,Tansy,Peach,Pebble,Thistle,Buttercup,Pippin,Betsy,Nutmeg,Sprout,Marigold,Fennel,Rosie,Dottie,Crumpet,Lottie,Pansy,Maple,Clove,Gertie,Beryl,Truffle,Minnie,Posy,Ginger,Saffron,Nora,Cress,Betty,Marmalade,Flora,Cinder,Tuppence,Polly,Bran,Daisy,Lark,Meadow,Scone,Parsley,Sybil,Cherry,Pudding,Milly,Waffles,Nibble,Bluebell,Hilda,Raisin,Oatmeal,Trixie,Mavis,Sloe,Pimpernel,Damson,Quince,Briar,Rowan,Puffin,Taffy,Brambley,Cinnamon,Floss,Gilly,Hettie,Kipper,Linnet,Myrtle,Nessie,Opal,Patsy,Queenie,Rhubarb,Sooty,Teasel,Una,Velvet,Willow,Yarrow,Zinnia,Amble,Bumble,Cobweb,Dewdrop,Ember,Fudge,Gorse'.split(',');

export const SAYS = [
  'Left, left, left. Which left?', 'Mind your backs', 'That tickles', 'Have you seen my other sister?',
  'I have six shoes to polish', 'Lovely tunnel, this', 'Is it crumb day?', 'I was carrying something',
  'Hello, giant', 'Mum says hello', 'Ooh, cold finger', 'I am on my break',
  'It is always up or down', 'You dig very neatly', 'I once met a pea', 'Do you live upstairs?',
  'I like your lawn', 'After you. No, after you', 'Smells like toast upstairs', 'Watch the newly swept bit',
  'Did someone say biscuits?', 'My antennae are tingling', 'What a splendid corner', 'Mind the damp root',
  'I counted forty-two steps', 'Two sugars in my dandelion tea', 'Have you seen Pip?', 'Lovely bit of clay here',
  'Who left a pebble in the hall?', 'My left shoe is untied. All three of them', 'Dig a little to the left, please',
  'I think a worm just waved', 'Is it Tuesday or crumb day?', 'Best neighbours on the street',
  'I am training for the crumb Olympics', 'Nothing beats a one-minute nap', 'We need more hats',
  'Somebody painted the kitchen!', 'That mushroom is taller than me', 'I found a grain of sugar!',
  'Coming past with a very important noodle', 'Do giants ever bump their heads on clouds?',
  'Three legs up, three legs down', 'My cousin lives under the shed', 'We heard a lawnmower once. Very loud',
  'Is that sunshine or a big torch?', 'I am off to the library', 'Save me a seat at the cinema',
  'What a cosy roof you gave us', 'Did a daisy just drop a petal?', 'Pardon my elbows',
  'I am definitely not lost', 'Ooh, a sparkling bit in the wall!', 'Wait till the Queen hears about this',
  'Anyone fancy a waltz later?', 'Just popping up for a sniff of clover'
];

export const SAY = {
  up: [
    'Is that a cloud or a cow?', 'So much sky', 'Grass is just very tall, is it not?',
    'A daisy looks huge from down here', 'Look at the size of that wellington boot', 'Fresh air smells like clover',
    'The sun is doing a grand job today', 'Mind the giant shoes', 'You can see all the way to the fence!'
  ],
  carry: [
    'Heavy? This? No', 'Coming through', 'Dinner',
    'Make way for a giant crumb', 'Only ten times my weight', 'Straight to the larder!',
    'Do not trip, do not trip', 'Smells delicious from here', 'Best picnic all week'
  ],
  egg: [
    'Shh. Egg', 'It wriggled',
    'Careful, precious parcel', 'Off to the warm nursery', 'Nearly ready to hatch', 'Not a bump, little sister'
  ],
  rain: [
    'Umbrella up', 'Nice weather for worms',
    'Mind the puddles!', 'Good news for the swimming pool', 'Splashy sort of afternoon', 'Every leaf makes a fine roof'
  ],
  queen: [
    'We are not amused. We are delighted', 'Another egg. Goodness', 'Lovely to see you, dear', 'Have you eaten?',
    'How tidy the tunnels look today', 'Bring me the crumb report', 'Is my crown on straight?', 'So many clever daughters',
    'A most royal afternoon for digging', 'Tell the bakery I would love a scone', 'Do stop by for tea later', 'Every room is a triumph'
  ],
  stone: [
    'Zzz. No', 'I was here first', 'Come back in a thousand years', 'Mmf',
    'Kindly dig round me', 'I have been napping since the Ice Age', 'Too cosy to move', 'Not even a budge',
    'Try next door, dear', 'Solid granite, thank you', 'Wake me next century', 'Hmph. Ticklish trowel'
  ]
};

export const AWAY = [
  'A snail came to tea and stayed for two days.',
  'Somebody swept the stairs.',
  'There was a singing competition. Everyone won.',
  'A worm popped in to ask the way.',
  'The Queen learned to whistle.',
  'Two ants had a race. It was a draw.',
  'A ladybird left a card.',
  'They named a tunnel after you.',
  'A bumblebee hummed a lullaby outside the front door.',
  'Three ants knitted a very tiny welcome mat.',
  'A hedgehog sneezed near the daisies and made everybody jump.',
  'The bakery invented a double-decker crumb sandwich.',
  'Somebody organised the museum by shininess.',
  'A woodlouse rolled through the ballroom and got ten out of ten.',
  'The greenfly learned to harmonise.',
  'A daisy petal floated down and became a spare blanket.',
  'They held a hat parade down the main corridor.',
  'A robin peered down the chimney and said good morning.',
  'Four ants carried a whole raisin round in a victory lap.',
  'The mushrooms grew half a millimetre and everyone applauded.',
  'A toad sang bass outside during a light drizzle.',
  'The Queen knitted six tiny socks and still had yarn left.',
  'Two beetles got stuck in the doorway until someone brought butter.',
  'Somebody painted a tiny sign reading Mind The Pebble.',
  'A firefly lit up the library for late-night reading.',
  'They had a picnic indoors because a cloud looked suspicious.'
];
