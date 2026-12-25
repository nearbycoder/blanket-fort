// Real fish, true things about them, and what the lake has been keeping. cm: [small, big]. deep: 0 top, 1 bottom.
// look: h = how tall for its length, p = pattern, tail, back = top fin, w = whiskers, s = body kind
export const FISH = [
  // ---- Dawn Lake (16 primary) ----
  { id: 'perch', name: 'Perch', in: 'dawn ice', deep: .45, cm: [12, 40], bait: 'worm shiny', tag: 'stripy spiky green', fact: 'It has stripes like a tiger, and a spiky fin it can put up like a sail.', look: { h: .38, c: ['#5c8a3a', '#a9c05a', '#f3efd0'], p: 'bars', pc: '#33521f', fin: '#ee6a2c', back: 'spiky' } },
  { id: 'roach', name: 'Roach', in: 'dawn pond', deep: .4, cm: [10, 35], bait: 'bread worm', tag: 'shiny school', fact: 'It has red eyes. It always looks as if it has been up all night.', look: { h: .36, c: ['#6f8fae', '#cfdde8', '#ffffff'], fin: '#e8683c', eye: '#d8382c', p: 'scales' } },
  { id: 'rudd', name: 'Rudd', in: 'dawn pond', deep: .15, cm: [10, 35], bait: 'bread fly', tag: 'shiny gold red', fact: 'Its mouth points upwards, for picking food off the top of the water.', look: { h: .4, c: ['#a08a2c', '#ecc85a', '#fff3cc'], fin: '#e2402a', p: 'scales', up: 1 } },
  { id: 'bream', name: 'Bream', in: 'dawn night', deep: .85, cm: [25, 65], bait: 'worm bread', tag: 'big school', fact: 'It feeds with its nose in the mud and its tail in the air.', look: { h: .52, c: ['#6a5a3c', '#b49a62', '#e8dcb4'], fin: '#5a4c38', p: 'scales' } },
  { id: 'tench', name: 'Tench', in: 'dawn pond', deep: .9, cm: [20, 55], bait: 'worm bread', tag: 'round green whiskers', fact: 'It is covered in thick slime. People once called it the doctor fish.', look: { h: .4, c: ['#3f5c28', '#7a8c3c', '#d8b85a'], fin: '#3c5226', tail: 'round', eye: '#e2562c', w: 1 } },
  { id: 'pike', name: 'Pike', in: 'dawn ice', deep: .5, cm: [45, 110], bait: 'shiny', tag: 'long big spotty green snout', rare: 1, fact: 'It hides in the weeds without moving at all. Then it shoots out.', look: { h: .22, c: ['#4c6a2e', '#8ba04a', '#f0ecc8'], p: 'dabs', pc: '#e8e6a4', fin: '#a8683a', back: 'far', snout: 1 } },
  { id: 'bleak', name: 'Bleak', in: 'dawn river', deep: .12, cm: [8, 18], bait: 'fly bread', tag: 'tiny shiny school', fact: 'Its scales are so shiny that people long ago used them to make pretend pearls.', look: { h: .23, c: ['#6c8ea0', '#dceaf2', '#ffffff'], fin: '#b8ccd4', p: 'line', pc: '#9cc4d8', up: 1, tail: 'fork' } },
  { id: 'ruffe', name: 'Ruffe', in: 'dawn ice', deep: .84, cm: [8, 20], bait: 'worm', tag: 'tiny spiky spotty', fact: 'It has tiny feeler pits on its head so it can sense wiggling food in murky water.', look: { h: .34, c: ['#6c623c', '#a89a64', '#ece4c4'], p: 'saddle', pc: '#443e26', fin: '#908458', back: 'spiky' } },
  { id: 'ide', name: 'Ide', in: 'dawn river', deep: .36, cm: [25, 55], bait: 'bread fly worm', tag: 'gold big school', fact: 'Its bright orange cousin, the golden orfe, is often kept in garden ponds.', look: { h: .34, c: ['#c87a30', '#f0b868', '#fff4d8'], fin: '#e26a48', p: 'scales' } },
  { id: 'bluegill', name: 'Bluegill', in: 'dawn pond', deep: .42, cm: [12, 28], bait: 'worm fly', tag: 'round blue stripy dad', fact: 'It wears a dark blue flap on its gill, and the dad fans the eggs in a sandy saucer nest.', look: { h: .52, c: ['#3c6874', '#6fa49a', '#f4a844'], p: 'cheeks', pc: '#243a6a', pc2: '#467a84', fin: '#4a7a7c', back: 'spiky' } },
  { id: 'pumpkinseed', name: 'Pumpkinseed', in: 'dawn pond', deep: .38, cm: [10, 22], bait: 'worm fly', tag: 'round gold blue red dad', fact: 'Its cheeks are painted with wiggly blue lines and a bright red dot on each gill.', look: { h: .5, c: ['#4c7a48', '#d4a644', '#ff9838'], p: 'cheeks', pc: '#e24034', pc2: '#52c4d4', fin: '#c48638', back: 'spiky' } },
  { id: 'largemouth', name: 'Largemouth Bass', in: 'dawn pond', deep: .46, cm: [25, 65], bait: 'shiny worm fly', tag: 'big green spiky jumper', fact: 'Its jaw reaches all the way back past its eye so it can gulp a big snack.', look: { h: .33, c: ['#3f6434', '#7e9e56', '#f2f0d4'], p: 'line', pc: '#2b4422', fin: '#6a8448', back: 'double' } },
  { id: 'yellowperch', name: 'Yellow Perch', in: 'dawn ice', deep: .56, cm: [14, 34], bait: 'worm shiny', tag: 'stripy spiky gold school', fact: 'A sunny golden cousin of the European perch, wearing seven neat dark bars.', look: { h: .36, c: ['#8c7a24', '#e8c448', '#fff4c4'], p: 'bars', pc: '#443c18', fin: '#e86e30', back: 'spiky' } },
  { id: 'silverbream', name: 'Silver Bream', in: 'dawn', deep: .8, cm: [15, 35], bait: 'bread worm', tag: 'shiny round school', fact: 'It has big silvery eyes and rosy fins, and glides in quiet shoals near the mud.', look: { h: .5, c: ['#788a9a', '#cfdce6', '#ffffff'], fin: '#e88878', p: 'scales' } },
  { id: 'asp', name: 'Asp', in: 'dawn river', deep: .2, cm: [40, 80], bait: 'shiny fly', tag: 'big shiny jumper', rare: 1, fact: 'Unlike most of its carp cousins, it chases small fish right at the surface with a loud splash.', look: { h: .25, c: ['#526878', '#bac8d2', '#ffffff'], fin: '#c0745c', p: 'scales', tail: 'fork', snout: .3 } },
  { id: 'vendace', name: 'Vendace', in: 'dawn ice', deep: .66, cm: [12, 24], bait: 'fly worm', tag: 'shiny school', rare: 1, fact: 'A shy silvery fish left behind by the Ice Age, living in only a handful of deep cool lakes.', look: { h: .24, c: ['#4c6c8a', '#d0e2ee', '#ffffff'], fin: '#9ab4c8', p: 'scales', back: 'mid', tail: 'fork' } },

  // ---- Reedy Pond (14 primary) ----
  { id: 'stickleback', name: 'Stickleback', in: 'pond', deep: .35, cm: [4, 8], bait: 'worm fly', tag: 'tiny spiky red dad', fact: 'The dad builds the nest, then looks after all the eggs by himself.', look: { h: .3, c: ['#4a7a8a', '#a8c8b8', '#f0503c'], fin: '#8ab0a8', back: 'three' } },
  { id: 'minnow', name: 'Minnow', in: 'pond river', deep: .25, cm: [4, 10], bait: 'worm bread', tag: 'tiny school', fact: 'Minnows go about in big crowds. One is about as long as your finger.', look: { h: .24, c: ['#6a7a3c', '#c8b86a', '#fff4d8'], p: 'line', pc: '#4a4a28', fin: '#d8c890' } },
  { id: 'carp', name: 'Common Carp', in: 'pond night', deep: .8, cm: [35, 90], bait: 'bread', tag: 'big whiskers gold', fact: 'There are no teeth in its mouth. They are all in its throat.', look: { h: .42, c: ['#8a5f24', '#d29a40', '#f4d896'], fin: '#a85c2a', p: 'scales', back: 'long', w: 2 } },
  { id: 'crucian', name: 'Crucian Carp', in: 'pond ice', deep: .7, cm: [12, 35], bait: 'bread worm', tag: 'round gold', fact: 'It can stay alive for months in a frozen pond with hardly any oxygen.', look: { h: .54, c: ['#9a6a20', '#e0a63e', '#ffe0a0'], fin: '#c0662c', p: 'scales', back: 'long', tail: 'square' } },
  { id: 'bitterling', name: 'Bitterling', in: 'pond', deep: .46, cm: [5, 9], bait: 'bread worm', tag: 'tiny pink blue shiny', fact: 'The mum tucks her eggs safely inside a living freshwater mussel until they hatch.', look: { h: .42, c: ['#7a8aa4', '#e8a4bc', '#fff0f4'], p: 'line', pc: '#4898c8', fin: '#e8788a' } },
  { id: 'weatherloach', name: 'Weather Loach', in: 'pond night', deep: .95, cm: [15, 30], bait: 'worm', tag: 'long whiskers stripy eel-like', fact: 'It gets fidgety and swims up and down when a rainstorm is on the way.', look: { h: .16, c: ['#5e4c2a', '#c29e52', '#f4dc94'], p: 'line', pc: '#3b2e18', fin: '#8a723c', tail: 'round', w: 4, s: 'bull' } },
  { id: 'spinedloach', name: 'Spined Loach', in: 'pond river', deep: .96, cm: [6, 12], bait: 'worm', tag: 'tiny spotty whiskers eel-like', fact: 'It keeps a tiny folding spike tucked neatly under each eye in case of trouble.', look: { h: .17, c: ['#7c6c42', '#d2c28c', '#f8f0d4'], p: 'spots', pc: '#4a3f24', fin: '#b8a872', tail: 'square', w: 2 } },
  { id: 'goldfish', name: 'Wild Goldfish', in: 'pond', deep: .5, cm: [10, 30], bait: 'bread worm', tag: 'round gold red', fact: 'Back in a quiet pond it often turns olive-bronze, though bright orange ones still pop up.', look: { h: .46, c: ['#d85820', '#ff9638', '#ffe498'], fin: '#ff7a38', p: 'scales', back: 'long', tail: 'fan' } },
  { id: 'sunbleak', name: 'Sunbleak', in: 'pond', deep: .16, cm: [5, 9], bait: 'fly bread', tag: 'tiny shiny school dad', fact: 'The dad wraps neat ribbons of eggs around reed stems and brushes them clean.', look: { h: .24, c: ['#668a7c', '#d8ece6', '#ffffff'], p: 'line', pc: '#78b4b8', fin: '#b4d4cc', up: 1 } },
  { id: 'ninespine', name: 'Nine-spined Stickleback', in: 'pond', deep: .36, cm: [4, 7], bait: 'worm fly', tag: 'tiny spiky dad', fact: 'It has nine tiny folding spikes along its back and weaves a cosy tunnel nest in the weeds.', look: { h: .24, c: ['#3f5c48', '#8ca484', '#e4e8d0'], p: 'bars', pc: '#2b3e30', fin: '#7a9274', back: 'spiky' } },
  { id: 'mudminnow', name: 'European Mudminnow', in: 'pond', deep: .86, cm: [6, 11], bait: 'worm', tag: 'tiny spotty', fact: 'When its boggy pond gets warm, it pops up to the top to gulp a little breath of air.', look: { h: .27, c: ['#5a482c', '#9c8252', '#dcd0a8'], p: 'blotch', pc: '#362a18', fin: '#846e46', back: 'far', tail: 'round' } },
  { id: 'koicarp', name: 'Koi Carp', in: 'pond', deep: .44, cm: [30, 80], bait: 'bread', tag: 'big whiskers spotty red gold', rare: 1, fact: 'A colourful tame cousin of the common carp. Some koi have lived for more than fifty years.', look: { h: .4, c: ['#f4f4f0', '#ffffff', '#f8f2e8'], p: 'koi', pc: '#e84c28', pc2: '#262a34', fin: '#f8e6d4', back: 'long', tail: 'fan', w: 2 } },
  { id: 'mosquitofish', name: 'Mosquitofish', in: 'pond', deep: .1, cm: [3, 6], bait: 'fly bread', tag: 'tiny school', fact: 'One tiny fish can gobble hundreds of mosquito wigglers in a single afternoon.', look: { h: .26, c: ['#7c8a6c', '#c8d2bc', '#f4f8ee'], p: 'dots', pc: '#4c5442', fin: '#b4c2a8', up: 1, tail: 'round' } },
  { id: 'bowfin', name: 'Bowfin', in: 'pond night', deep: .76, cm: [45, 85], bait: 'shiny worm', tag: 'long big green big-fin dad', rare: 1, fact: 'An ancient fish with a long rippling fin down its whole back. It can breathe air, too.', look: { h: .25, c: ['#3c5434', '#728852', '#dcd8b0'], p: 'tailspot', pc: '#242e1c', fin: '#526a3c', back: 'long', tail: 'round' } },

  // ---- Rainy River (22 primary) ----
  { id: 'browntrout', name: 'Brown Trout', in: 'river', deep: .3, cm: [15, 55], bait: 'fly worm', tag: 'spotty jumper', fact: 'Every one has its own pattern of spots.', look: { h: .28, c: ['#7a5a2a', '#cfa050', '#fff0c4'], p: 'spots', pc: '#5a2f1c', pc2: '#e2432c', fin: '#c08a44', back: 'mid', tail: 'square' } },
  { id: 'rainbowtrout', name: 'Rainbow Trout', in: 'river', deep: .3, cm: [20, 60], bait: 'fly shiny', tag: 'spotty pink jumper', fact: 'It has a pink stripe. Its family comes from rivers around the Pacific Ocean.', look: { h: .29, c: ['#4f7f86', '#b8d0c8', '#f6fbf4'], p: 'rainbow', pc: '#2f4a50', fin: '#90aca8', back: 'mid', tail: 'square' } },
  { id: 'salmon', name: 'Atlantic Salmon', in: 'river', deep: .5, cm: [55, 110], bait: 'fly shiny', tag: 'big shiny jumper', rare: 1, fact: 'It finds its way back from the sea to the river where it hatched, and jumps up waterfalls to get there.', look: { h: .27, c: ['#47607c', '#b4c4d4', '#ffffff'], p: 'spots', pc: '#26384c', fin: '#54687c', back: 'mid', snout: .4 } },
  { id: 'grayling', name: 'Grayling', in: 'river', deep: .6, cm: [20, 48], bait: 'fly', tag: 'big-fin shiny', fact: 'The fin on its back is enormous. It spreads out like a flag.', look: { h: .26, c: ['#6a7a92', '#c4cedc', '#ffffff'], p: 'dots', pc: '#3a4458', fin: '#a65c8a', back: 'sail' } },
  { id: 'barbel', name: 'Barbel', in: 'river', deep: .95, cm: [30, 80], bait: 'worm bread', tag: 'whiskers long big', fact: 'It has four whiskers for feeling about for food on the river bed.', look: { h: .23, c: ['#7c6630', '#c4a858', '#f8ecc4'], fin: '#e08a50', p: 'scales', w: 4, snout: .4 } },
  { id: 'chub', name: 'Chub', in: 'river', deep: .35, cm: [20, 55], bait: 'bread fly worm', tag: 'round', fact: 'It will eat nearly anything. Berries, beetles, bread, the lot.', look: { h: .29, c: ['#58684a', '#b8b880', '#fbf6da'], fin: '#d87a4a', p: 'scales' } },
  { id: 'gudgeon', name: 'Gudgeon', in: 'river dawn', deep: .95, cm: [8, 16], bait: 'worm', tag: 'tiny whiskers spotty', fact: 'It has one small whisker at each corner of its mouth.', look: { h: .24, c: ['#7a7048', '#b8aa78', '#f6eed4'], p: 'blotch', pc: '#4c4a5c', fin: '#c4b68c', w: 1 } },
  { id: 'bullhead', name: 'Bullhead', in: 'river', deep: 1, cm: [5, 14], bait: 'worm', tag: 'tiny dad', fact: 'It hides under stones all day. The dad guards the eggs.', look: { h: .3, c: ['#6a5638', '#a88c5c', '#e8dcb8'], p: 'blotch', pc: '#3e3222', fin: '#a08a5a', s: 'bull', back: 'long', tail: 'round' } },
  { id: 'dace', name: 'Dace', in: 'river', deep: .24, cm: [14, 28], bait: 'fly bread worm', tag: 'shiny school', fact: 'A quick silver swimmer that loves dancing in the bubbly, gravelly shallows.', look: { h: .25, c: ['#56728c', '#d0dce6', '#ffffff'], fin: '#c8b896', p: 'scales', tail: 'fork' } },
  { id: 'stoneloach', name: 'Stone Loach', in: 'river', deep: .98, cm: [7, 14], bait: 'worm', tag: 'tiny whiskers eel-like', fact: 'It naps beneath smooth river pebbles by day and feels for snacks with six whiskers at dusk.', look: { h: .18, c: ['#6a5838', '#ad9668', '#ece2c4'], p: 'saddle', pc: '#3c301c', fin: '#968054', tail: 'square', w: 3 } },
  { id: 'brooklamprey', name: 'Brook Lamprey', in: 'river', deep: .92, cm: [10, 16], bait: 'worm', tag: 'tiny long eel-like', rare: 1, fact: 'It has no jaw and no hard bones at all, just seven neat breathing holes along each side.', look: { h: .09, c: ['#545a46', '#949878', '#e6e2c4'], fin: '#6a7058', s: 'eel', gills: 7 } },
  { id: 'brooktrout', name: 'Brook Trout', in: 'river', deep: .34, cm: [15, 42], bait: 'fly worm', tag: 'spotty red jumper', fact: 'It has pale worm-like squiggles on its back and crisp white edges on its lower fins.', look: { h: .28, c: ['#2f5646', '#688c6c', '#f08c46'], p: 'marbled', pc: '#d8e6b8', pc2: '#e84838', fin: '#d86634', back: 'mid', tail: 'square', edge: '#fff' } },
  { id: 'cutthroat', name: 'Cutthroat Trout', in: 'river', deep: .32, cm: [20, 50], bait: 'fly shiny', tag: 'spotty red jumper', fact: 'It wears two bright orange-red slashes tucked neatly underneath its chin.', look: { h: .28, c: ['#5c6c46', '#baa868', '#f6ecc8'], p: 'slash', pc: '#e84228', pc2: '#2e2a1e', fin: '#a89458', back: 'mid', tail: 'square' } },
  { id: 'seatrout', name: 'Sea Trout', in: 'river sea', deep: .42, cm: [30, 75], bait: 'shiny fly', tag: 'shiny spotty big jumper', rare: 1, fact: 'The very same kind of fish as a brown trout, only this one put on a silver coat and went to sea.', look: { h: .28, c: ['#4e6880', '#cad8e4', '#ffffff'], p: 'dots', pc: '#283644', fin: '#7a90a2', back: 'mid', tail: 'square' } },
  { id: 'chinook', name: 'Chinook Salmon', in: 'river', deep: .56, cm: [65, 120], bait: 'shiny fly', tag: 'big giant spotty jumper', rare: 2, fact: 'The biggest of the Pacific salmon. Some swim more than a thousand miles upriver to lay their eggs.', look: { h: .29, c: ['#3c5a6c', '#8ea8b4', '#e8f0f2'], p: 'spots', pc: '#1e2e38', fin: '#526c7c', back: 'mid', snout: .5, tail: 'crescent' } },
  { id: 'sockeye', name: 'Sockeye Salmon', in: 'river', deep: .45, cm: [45, 75], bait: 'fly shiny', tag: 'red green big jumper', rare: 1, fact: 'When it swims home up the river, its body turns bright crimson while its head stays mossy green.', look: { h: .28, c: ['#c83228', '#e84838', '#f88878'], p: 'stripe2', pc: '#4c7444', pc2: '#a82620', fin: '#c43c32', back: 'mid', snout: .4 } },
  { id: 'nase', name: 'Common Nase', in: 'river', deep: .85, cm: [25, 48], bait: 'bread worm', tag: 'shiny school', fact: 'It uses its straight lower lip like a tiny chisel to scrape green algae off river rocks.', look: { h: .27, c: ['#586e74', '#c4d2d6', '#ffffff'], fin: '#e07a52', p: 'scales', snout: .3 } },
  { id: 'huchen', name: 'Danube Salmon', in: 'river', deep: .64, cm: [60, 130], bait: 'shiny', tag: 'big giant long spotty', rare: 2, fact: 'One of the largest salmon-kin on earth, lurking quietly in cold mountain rivers.', look: { h: .23, c: ['#6a5844', '#b49470', '#f4ead8'], p: 'dots', pc: '#3c2e22', fin: '#a47458', back: 'mid', snout: .5 } },
  { id: 'smallmouth', name: 'Smallmouth Bass', in: 'river', deep: .5, cm: [22, 52], bait: 'shiny worm fly', tag: 'stripy spiky jumper', fact: 'A bronze-sided river bass famous for leaping clean out of the water like an acrobat.', look: { h: .34, c: ['#5c5832', '#9c8c48', '#ece4bc'], p: 'bars', pc: '#3c381c', fin: '#88783c', back: 'double', eye: '#d84a30' } },
  { id: 'archerfish', name: 'Archerfish', in: 'river', deep: .12, cm: [10, 22], bait: 'fly', tag: 'stripy shiny big-fin', rare: 1, fact: 'It squirts a neat jet of water from its mouth to knock bugs straight off overhanging leaves.', look: { h: .44, c: ['#9ca68a', '#e8e8c8', '#ffffff'], p: 'saddle', pc: '#242a2c', fin: '#b4b89c', back: 'far', up: 1 } },
  { id: 'shad', name: 'Allis Shad', in: 'river sea', deep: .35, cm: [35, 65], bait: 'shiny fly', tag: 'shiny school big', fact: 'A silvery cousin of the herring that swims up rivers every spring in shimmering crowds.', look: { h: .32, c: ['#3c6a84', '#c8dce8', '#ffffff'], p: 'tailspot', pc: '#283848', fin: '#8ca8bc', tail: 'fork' } },
  { id: 'paddlefish', name: 'American Paddlefish', in: 'river', deep: .45, cm: [80, 150], bait: 'bread fly', tag: 'giant long snout', rare: 2, fact: 'Its huge flat paddle nose senses tiny clouds of floating plankton. It is a gentle filter feeder.', look: { h: .26, c: ['#4c5c6c', '#8c9ca8', '#e6ecf0'], fin: '#5a6a7a', s: 'paddle', tail: 'shark' } },

  // ---- Night Lake (14 primary) ----
  { id: 'eel', name: 'European Eel', in: 'night', deep: .95, cm: [40, 90], bait: 'worm', tag: 'long eel-like', fact: 'It hatches in the Sargasso Sea, far away across the Atlantic, and drifts all the way here.', look: { h: .09, c: ['#3c4028', '#6f6e3c', '#e4d890'], fin: '#4a4a2c', s: 'eel' } },
  { id: 'zander', name: 'Zander', in: 'night', deep: .6, cm: [35, 85], bait: 'shiny worm', tag: 'spiky big stripy', fact: 'Its big glassy eyes are good at seeing in murky water.', look: { h: .24, c: ['#5c6a48', '#a4ac80', '#f2f0dc'], p: 'bars', pc: '#3e4a34', fin: '#8a9470', back: 'spiky', eye: '#d8f0f0', snout: .5 } },
  { id: 'wels', name: 'Wels Catfish', in: 'night', deep: .95, cm: [90, 200], bait: 'worm', tag: 'whiskers long giant', rare: 2, fact: 'It is one of the biggest freshwater fish in Europe. It can grow longer than a grown-up is tall.', look: { h: .24, c: ['#38403a', '#6a7058', '#d8d4b4'], p: 'blotch', pc: '#23281f', fin: '#444a3c', s: 'cat', w: 4, tail: 'round' } },
  { id: 'sturgeon', name: 'Sturgeon', in: 'night', deep: .9, cm: [90, 200], bait: 'worm', tag: 'whiskers long giant snout', rare: 2, fact: 'Fish very like this one swam about in the time of the dinosaurs.', look: { h: .18, c: ['#4c5866', '#8c98a4', '#eef0ee'], p: 'plates', pc: '#dfe5e8', fin: '#5a6672', s: 'std', back: 'far', snout: 1, w: 4, tail: 'shark' } },
  { id: 'walleye', name: 'Walleye', in: 'night dawn', deep: .64, cm: [30, 75], bait: 'shiny worm', tag: 'spiky gold big', fact: 'Its eyes have a mirror-like layer inside that makes them shine softly in the dark.', look: { h: .26, c: ['#6a642c', '#bfa84c', '#f4ecc8'], p: 'saddle', pc: '#443e1c', fin: '#9c8a3c', back: 'spiky', eye: '#e0f8f8', snout: .4 } },
  { id: 'bullheadcat', name: 'Brown Bullhead', in: 'night pond', deep: .92, cm: [18, 42], bait: 'worm bread', tag: 'whiskers', fact: 'It has taste buds all over its whiskers, and even on its skin, for finding dinner in the dark.', look: { h: .3, c: ['#4a3c28', '#866c44', '#e4d4a8'], p: 'blotch', pc: '#302618', fin: '#5c4c34', s: 'cat', w: 4, back: 'mid', tail: 'square' } },
  { id: 'channelcat', name: 'Channel Catfish', in: 'night river', deep: .88, cm: [35, 90], bait: 'worm bread', tag: 'whiskers big spotty', fact: 'It carries more than a hundred thousand tiny taste buds from its nose right down to its tail.', look: { h: .26, c: ['#50606c', '#98aab4', '#eef2f4'], p: 'dots', pc: '#2c343c', fin: '#687884', s: 'cat', w: 4, back: 'mid', tail: 'fork' } },
  { id: 'sterlet', name: 'Sterlet', in: 'night river', deep: .92, cm: [35, 80], bait: 'worm', tag: 'whiskers long snout', rare: 1, fact: 'The smallest of the sturgeons, wearing a neat upturned nose and frilly little whiskers.', look: { h: .2, c: ['#564e44', '#9e907c', '#efe6d4'], p: 'plates', pc: '#f4eee0', fin: '#6c6254', back: 'far', snout: 1.1, w: 4, tail: 'shark', up: 1 } },
  { id: 'blackcrappie', name: 'Black Crappie', in: 'night dawn', deep: .45, cm: [16, 35], bait: 'worm shiny fly', tag: 'spotty round big-fin', fact: 'Splashed all over with dark ink-dots, it likes to come out and feed by moonlight.', look: { h: .52, c: ['#485c58', '#bccac4', '#f2f6f4'], p: 'spots', pc: '#222c2c', fin: '#586c68', back: 'tall' } },
  { id: 'muskellunge', name: 'Muskellunge', in: 'night', deep: .5, cm: [70, 135], bait: 'shiny', tag: 'long giant stripy snout', rare: 2, fact: 'A giant cousin of the pike, nicknamed the fish of ten thousand casts because it is so hard to tempt.', look: { h: .2, c: ['#546444', '#a8b080', '#f4f0d8'], p: 'bars', pc: '#3c482c', fin: '#a86442', back: 'far', snout: 1.1 } },
  { id: 'spottedgar', name: 'Spotted Gar', in: 'night pond', deep: .28, cm: [45, 95], bait: 'shiny worm', tag: 'long spotty snout big', rare: 1, fact: 'Its diamond-shaped scales are almost as hard as enamel armour.', look: { h: .15, c: ['#56643c', '#9ea668', '#efeac4'], p: 'spots', pc: '#2a301c', fin: '#8a8e58', back: 'far', snout: 1.6, tail: 'round' } },
  { id: 'knifefish', name: 'Clown Knifefish', in: 'night', deep: .56, cm: [35, 80], bait: 'worm shiny', tag: 'long spotty shiny', rare: 1, fact: 'A row of ringed spots runs down its side, and it can swim backwards just as easily as forwards.', look: { h: .34, c: ['#5c6878', '#b8c4d0', '#eef4f8'], p: 'rings', pc: '#242a34', fin: '#7a8898', back: 'mid', tail: 'point' } },
  { id: 'glasscatfish', name: 'Glass Catfish', in: 'night', deep: .4, cm: [8, 15], bait: 'worm fly', tag: 'tiny whiskers shiny', fact: 'It is so see-through that you can spot its tiny backbone right through its sides.', look: { h: .28, c: ['#a8d8e888', '#dff4fc90', '#ffffff70'], p: 'glass', pc: '#ffffffd0', fin: '#bce4f290', w: 2, tail: 'fork' } },
  { id: 'longnosegar', name: 'Longnose Gar', in: 'night', deep: .22, cm: [60, 125], bait: 'shiny', tag: 'long giant snout', rare: 1, fact: 'It has a narrow beak-like nose lined with tiny teeth, and can gulp air on warm nights.', look: { h: .13, c: ['#4e6040', '#96a674', '#eef0d0'], p: 'dabs', pc: '#364428', fin: '#7a8858', back: 'far', snout: 2.1, tail: 'round' } },

  // ---- The Ice Hole (12 primary) ----
  { id: 'char', name: 'Arctic Char', in: 'ice', deep: .55, cm: [20, 60], bait: 'shiny worm', tag: 'spotty red pink', fact: 'It lives further north than any other freshwater fish.', look: { h: .27, c: ['#3f6a5c', '#7aa08a', '#f4602c'], p: 'spots', pc: '#ffd8b8', fin: '#e4522c', back: 'mid', edge: '#fff' } },
  { id: 'burbot', name: 'Burbot', in: 'ice', deep: .95, cm: [30, 80], bait: 'worm', tag: 'whiskers long big', rare: 1, fact: 'It is a cousin of the cod that lives in fresh water. It lays its eggs in winter, under the ice.', look: { h: .19, c: ['#5a4a2c', '#a0854c', '#efe2b8'], p: 'blotch', pc: '#33291a', fin: '#6a5834', back: 'long', tail: 'round', w: 1 } },
  { id: 'smelt', name: 'Smelt', in: 'ice', deep: .3, cm: [10, 25], bait: 'worm shiny', tag: 'tiny shiny school', fact: 'It smells of cucumber. Nobody told it to.', look: { h: .2, c: ['#7a9a94', '#e0ecec', '#ffffff'], p: 'line', pc: '#b0e0ec', fin: '#c4d8d4' } },
  { id: 'laketrout', name: 'Lake Trout', in: 'ice', deep: .78, cm: [40, 95], bait: 'shiny worm', tag: 'big spotty', fact: 'It loves deep, icy water and can live for forty years or more.', look: { h: .27, c: ['#445854', '#869c94', '#e6eee8'], p: 'marbled', pc: '#eef4dc', fin: '#6c827a', back: 'mid', tail: 'fork' } },
  { id: 'whitefish', name: 'Lake Whitefish', in: 'ice', deep: .72, cm: [28, 55], bait: 'worm fly', tag: 'shiny round school', fact: 'A plump silvery cold-water fish that nibbles tiny snails and shrimps off the icy lake bed.', look: { h: .32, c: ['#5c7484', '#c8d8e2', '#ffffff'], fin: '#8ea4b4', p: 'scales', back: 'mid', tail: 'fork' } },
  { id: 'gwyniad', name: 'Gwyniad', in: 'ice', deep: .64, cm: [22, 40], bait: 'worm fly', tag: 'shiny school', rare: 1, fact: 'A rare silvery whitefish that has lived in one Welsh mountain lake ever since the last Ice Age.', look: { h: .28, c: ['#4a6884', '#bed2e4', '#ffffff'], fin: '#7a96b0', p: 'scales', back: 'mid', tail: 'fork' } },
  { id: 'cisco', name: 'Cisco', in: 'ice', deep: .34, cm: [20, 42], bait: 'shiny fly', tag: 'shiny blue school', fact: 'It travels in gleaming silver ribbons through cold northern lakes, even beneath thick ice.', look: { h: .24, c: ['#3c6a98', '#c0dcf0', '#ffffff'], fin: '#88b0d0', p: 'line', pc: '#6ca8dc', back: 'mid', tail: 'fork' } },
  { id: 'arcticgrayling', name: 'Arctic Grayling', in: 'ice river', deep: .44, cm: [24, 48], bait: 'fly', tag: 'big-fin blue pink spotty', rare: 1, fact: 'It carries a shimmering purple-and-turquoise sail fin dotted with bright rosy spots.', look: { h: .26, c: ['#546484', '#b4c2dc', '#f6f8fc'], p: 'dots', pc: '#34405c', fin: '#7c56a8', back: 'sail' } },
  { id: 'dollyvarden', name: 'Dolly Varden', in: 'ice', deep: .54, cm: [22, 55], bait: 'worm shiny fly', tag: 'spotty pink', fact: 'Speckled with bright pink and peach polka dots, it was named after a colourful storybook dress.', look: { h: .27, c: ['#4c6a5e', '#88a898', '#f2e8d8'], p: 'spots', pc: '#ff8a88', pc2: '#ffb878', fin: '#c47864', back: 'mid', edge: '#fff' } },
  { id: 'polarcod', name: 'Polar Cod', in: 'ice sea', deep: .4, cm: [15, 30], bait: 'worm shiny', tag: 'whiskers shiny school', fact: 'It makes its own natural antifreeze in its blood so it can swim happily beside sea ice.', look: { h: .24, c: ['#5c6c7c', '#bcc8d4', '#f8fafc'], p: 'dots', pc: '#44505c', fin: '#788898', back: 'double', w: 1, tail: 'fork' } },
  { id: 'inconnu', name: 'Inconnu', in: 'ice', deep: .5, cm: [55, 115], bait: 'shiny', tag: 'big giant shiny', rare: 2, fact: 'Its name means the unknown one in French, because explorers had never seen a whitefish so big.', look: { h: .26, c: ['#587488', '#cfdce6', '#ffffff'], fin: '#8ca2b4', p: 'scales', back: 'mid', tail: 'crescent', up: 1 } },
  { id: 'icefish', name: 'Crocodile Icefish', in: 'ice', deep: .86, cm: [30, 62], bait: 'worm shiny', tag: 'snout shiny spiky', rare: 2, fact: 'It lives in freezing Antarctic waters and has completely clear, colourless blood.', look: { h: .22, c: ['#a8c4d4', '#e4f0f6', '#ffffff'], p: 'glass', pc: '#8aa4b8', fin: '#bfd6e2', back: 'spiky', snout: 1 } },

  // ---- The Sea (33 primary) ----
  { id: 'mackerel', name: 'Mackerel', in: 'sea', deep: .2, cm: [22, 45], bait: 'shiny', tag: 'stripy shiny blue school', fact: 'It never stops swimming. If it did, it would sink.', look: { h: .23, c: ['#1f7f8c', '#b8dce0', '#ffffff'], p: 'waves', pc: '#123c50', fin: '#7aa4ac', tail: 'crescent', back: 'finlets' } },
  { id: 'bass', name: 'Sea Bass', in: 'sea', deep: .3, cm: [30, 80], bait: 'shiny worm', tag: 'spiky shiny big', fact: 'It is silver all over, and it will swim right up into the mouths of rivers.', look: { h: .28, c: ['#5c6e80', '#ccd6de', '#ffffff'], fin: '#7c8c9c', back: 'spiky', p: 'scales' } },
  { id: 'cod', name: 'Cod', in: 'sea', deep: .75, cm: [35, 110], bait: 'worm shiny', tag: 'whiskers big spotty', fact: 'It has one small beard, in the middle of its chin.', look: { h: .28, c: ['#7c6a38', '#c0ac6c', '#fbf6e4'], p: 'spots', pc: '#6a5428', fin: '#8c7c4c', back: 'long', w: 1 } },
  { id: 'plaice', name: 'Plaice', in: 'sea', deep: 1, cm: [20, 50], bait: 'worm', tag: 'flat spotty', fact: 'It starts out shaped like other fish. Then one eye moves round to join the other.', look: { h: .6, c: ['#7c5c34', '#a07c4a', '#c4a46c'], p: 'spots', pc: '#ff7a2c', fin: '#8a6a40', s: 'flat' } },
  { id: 'gurnard', name: 'Red Gurnard', in: 'sea', deep: .95, cm: [18, 40], bait: 'worm shiny', tag: 'red spiky', fact: 'It walks along the sea bed on its fins, and it grunts.', look: { h: .27, c: ['#d8402c', '#f07a54', '#ffe8dc'], fin: '#e8583c', s: 'gurnard', back: 'spiky', snout: .4 } },
  { id: 'garfish', name: 'Garfish', in: 'sea', deep: .1, cm: [35, 80], bait: 'shiny', tag: 'long shiny snout green', fact: 'Its bones are bright green.', look: { h: .09, c: ['#2f8f7a', '#c4e8dc', '#ffffff'], fin: '#7ab0a0', back: 'far', snout: 2.2, tail: 'fork' } },
  { id: 'lumpsucker', name: 'Lumpsucker', in: 'sea', deep: .9, cm: [15, 45], bait: 'worm', tag: 'round blue dad', rare: 1, fact: 'It has a sucker on its tummy, so it can hold on to a rock in a storm.', look: { h: .66, c: ['#5a7a9a', '#88a8c0', '#d4e4ec'], p: 'lumps', pc: '#466480', fin: '#6c90b0', tail: 'round', s: 'lump' } },
  { id: 'wrasse', name: 'Ballan Wrasse', in: 'sea', deep: .65, cm: [18, 50], bait: 'worm', tag: 'spotty green', fact: 'They all start out as girls. Some of them turn into boys when they are bigger.', look: { h: .36, c: ['#3f7a4c', '#c0703c', '#f8d8a0'], p: 'dots', pc: '#fff0c0', fin: '#4c9070', back: 'long', tail: 'round' } },
  { id: 'dory', name: 'John Dory', in: 'sea', deep: .55, cm: [20, 50], bait: 'shiny', tag: 'spiky round big-fin gold', rare: 1, fact: 'It has a big dark spot on each side, a bit like an extra eye.', look: { h: .66, c: ['#8a7c3c', '#c8b868', '#ece0a8'], p: 'eye', pc: '#2c2a24', fin: '#a89a58', back: 'plume' } },
  { id: 'ray', name: 'Thornback Ray', in: 'sea', deep: 1, cm: [40, 90], bait: 'worm', tag: 'flat spiky big spotty', fact: 'Its empty egg cases wash up on beaches. People call them mermaid\u2019s purses.', look: { h: .7, c: ['#8a744c', '#b09868', '#d8c698'], p: 'spots', pc: '#f0e4c0', fin: '#8a744c', s: 'ray' } },
  { id: 'conger', name: 'Conger Eel', in: 'sea', deep: .98, cm: [80, 180], bait: 'worm', tag: 'long giant eel-like', rare: 1, fact: 'It lives in holes in the rocks, and in old shipwrecks.', look: { h: .1, c: ['#3c4854', '#74828c', '#d4dce0'], fin: '#2c343c', s: 'eel' } },
  { id: 'sunfish', name: 'Ocean Sunfish', in: 'sea', deep: .12, cm: [100, 200], bait: 'bread shiny', tag: 'giant round', rare: 2, fact: 'It is one of the heaviest bony fish in the world. It likes to lie on its side at the top, in the sun.', look: { h: .8, c: ['#7c90a0', '#b4c4cc', '#e8eef0'], fin: '#6c8090', p: 'lumps', pc: '#94a6b2', s: 'sun' } },
  { id: 'herring', name: 'Atlantic Herring', in: 'sea', deep: .24, cm: [18, 35], bait: 'shiny fly', tag: 'shiny blue school', fact: 'It swims in huge shimmering shoals and lets out tiny bubble squeaks to chat with its neighbours.', look: { h: .24, c: ['#2d6496', '#c8e0ee', '#ffffff'], fin: '#8cb4cc', p: 'scales', tail: 'fork' } },
  { id: 'sardine', name: 'Sardine', in: 'sea', deep: .18, cm: [12, 24], bait: 'shiny bread', tag: 'tiny shiny blue school', fact: 'Sardines swirl together in glittering silver clouds just beneath the sunlit waves.', look: { h: .22, c: ['#28769c', '#d2e8f2', '#ffffff'], p: 'dots', pc: '#1c4460', fin: '#96c0d4', tail: 'fork' } },
  { id: 'pollack', name: 'Pollack', in: 'sea', deep: .6, cm: [30, 80], bait: 'shiny worm', tag: 'big gold', fact: 'A bronze-backed cousin of the cod that likes to weave in and out of swaying kelp forests.', look: { h: .28, c: ['#5a562c', '#b4a45c', '#f4f0dc'], fin: '#7a7240', back: 'double', p: 'line', pc: '#786e3c', up: 1 } },
  { id: 'whiting', name: 'Whiting', in: 'sea', deep: .72, cm: [20, 45], bait: 'worm shiny', tag: 'shiny school', fact: 'It wears one neat little dark smudge right at the base of its side fin.', look: { h: .25, c: ['#768894', '#d4dfe6', '#ffffff'], p: 'tailspot', pc: '#2c343c', fin: '#9aaab6', back: 'double' } },
  { id: 'haddock', name: 'Haddock', in: 'sea', deep: .8, cm: [30, 70], bait: 'worm', tag: 'shiny big whiskers', fact: 'It has a famous dark thumbprint spot on each side, right above its tummy.', look: { h: .28, c: ['#54606c', '#c8d2dc', '#ffffff'], p: 'eye', pc: '#222830', fin: '#72808e', back: 'double', w: 1 } },
  { id: 'flounder', name: 'European Flounder', in: 'sea river', deep: .98, cm: [18, 42], bait: 'worm', tag: 'flat', fact: 'A flatfish that does not mind fresh water at all, and often swims right up into rivers.', look: { h: .58, c: ['#665a42', '#948668', '#c4b898'], p: 'spots', pc: '#5a4e36', fin: '#7a6e54', s: 'flat' } },
  { id: 'turbot', name: 'Turbot', in: 'sea', deep: .98, cm: [35, 75], bait: 'worm shiny', tag: 'flat round big', rare: 1, fact: 'Almost as round as a dinner plate, and clever at changing its colours to match the sand.', look: { h: .72, c: ['#806e50', '#b29c76', '#dccca8'], p: 'spots', pc: '#5c4c34', fin: '#927e5c', s: 'flat' } },
  { id: 'sole', name: 'Dover Sole', in: 'sea', deep: 1, cm: [22, 50], bait: 'worm', tag: 'flat long', fact: 'It tucks itself under a blanket of sand all day, then glides out to hunt at dusk.', look: { h: .46, c: ['#6a5844', '#9a846a', '#c8b69c'], p: 'spots', pc: '#443828', fin: '#7c6a54', s: 'flat' } },
  { id: 'mullet', name: 'Thicklip Grey Mullet', in: 'sea', deep: .22, cm: [28, 60], bait: 'bread', tag: 'shiny big school jumper', fact: 'A regular visitor to sunny harbours, famous for nibbling crusts and leaping over ropes.', look: { h: .28, c: ['#546874', '#c6d2d8', '#ffffff'], p: 'line', pc: '#7c8e98', fin: '#889aa4', back: 'double', tail: 'fork' } },
  { id: 'redmullet', name: 'Red Mullet', in: 'sea', deep: .9, cm: [16, 35], bait: 'worm', tag: 'red pink whiskers stripy', fact: 'It uses two twitchy chin whiskers to poke through the sand for buried shrimps.', look: { h: .28, c: ['#d84c4c', '#f49080', '#ffe4dc'], p: 'stripe2', pc: '#f8d24c', pc2: '#e85858', fin: '#f4a458', back: 'double', w: 2 } },
  { id: 'cuckoowrasse', name: 'Cuckoo Wrasse', in: 'sea', deep: .62, cm: [18, 35], bait: 'worm', tag: 'blue gold pink stripy', fact: 'The boys glow electric blue and bright orange, while the girls are rosy coral pink.', look: { h: .3, c: ['#2468c8', '#f28c28', '#ffd268'], p: 'stripe2', pc: '#30a4f0', pc2: '#ff7030', fin: '#3296e8', back: 'long', tail: 'round' } },
  { id: 'twospotgoby', name: 'Two-spot Goby', in: 'sea', deep: .36, cm: [4, 7], bait: 'worm', tag: 'tiny spotty red dad', fact: 'A tiny sea fish wearing one neat dark dot on its side and another right by its tail.', look: { h: .26, c: ['#b4583c', '#e69c68', '#fbe6c8'], p: 'tailspot', pc: '#242228', fin: '#d88858', back: 'double', tail: 'fan' } },
  { id: 'blenny', name: 'Tompot Blenny', in: 'sea', deep: .88, cm: [14, 28], bait: 'worm', tag: 'stripy round dad', fact: 'It has two feathery little eyebrows perched right above its big curious eyes.', look: { h: .32, c: ['#9a5634', '#d88e58', '#f4d8b4'], p: 'bars', pc: '#6a381e', fin: '#c47444', back: 'long', tail: 'fan', brows: 1 } },
  { id: 'dragonet', name: 'Common Dragonet', in: 'sea', deep: .96, cm: [16, 30], bait: 'worm', tag: 'blue gold big-fin stripy', rare: 1, fact: 'Dressed in dazzling blue and yellow stripes with a tall ribbon-like fin on its back.', look: { h: .24, c: ['#c89a2c', '#f0ca48', '#fff0b8'], p: 'stripe2', pc: '#2c8ae0', pc2: '#50c4f0', fin: '#e8b638', back: 'sail', tail: 'fan' } },
  { id: 'pipefish', name: 'Greater Pipefish', in: 'sea', deep: .55, cm: [20, 45], bait: 'worm', tag: 'long snout green eel-like dad', fact: 'It looks just like a floating blade of seagrass, and the dad carries the babies in a tummy pouch.', look: { h: .09, c: ['#4c7a48', '#8eb46c', '#d8e8b8'], p: 'bars', pc: '#365832', fin: '#7ca25c', s: 'pipe' } },
  { id: 'seahorse', name: 'Spiny Seahorse', in: 'sea', deep: .6, cm: [8, 16], bait: 'worm', tag: 'tiny snout gold spiky dad', rare: 1, fact: 'It swims upright, holds on to seagrass with its curly tail, and the dad hatches the babies.', look: { h: .75, c: ['#c8862c', '#f0b84c', '#ffe8a8'], p: 'dots', pc: '#fff4d4', fin: '#e8a23c', s: 'seahorse' } },
  { id: 'flyingfish', name: 'Atlantic Flying Fish', in: 'sea', deep: .08, cm: [18, 34], bait: 'fly shiny', tag: 'blue shiny big-fin jumper', rare: 1, fact: 'It spreads its huge wing-like fins and glides right over the waves for dozens of metres.', look: { h: .22, c: ['#2464a8', '#98cce8', '#ffffff'], fin: '#5298d4', s: 'flying', tail: 'crescent' } },
  { id: 'catshark', name: 'Small-spotted Catshark', in: 'sea', deep: .92, cm: [45, 80], bait: 'worm', tag: 'spotty long big', fact: 'A shy, gentle little shark with sandy freckles and sleepy cat-like eyes.', look: { h: .2, c: ['#9a7c52', '#cfa874', '#f6e8cc'], p: 'dots', pc: '#5c4628', fin: '#b49262', s: 'shark' } },
  { id: 'monkfish', name: 'Anglerfish', in: 'sea', deep: .98, cm: [55, 130], bait: 'worm shiny', tag: 'big giant round', rare: 2, fact: 'It has its very own built-in fishing rod growing right out of its forehead.', look: { h: .52, c: ['#5c4c3c', '#8e7a62', '#d8ccb8'], p: 'blotch', pc: '#3a3026', fin: '#6c5c4a', s: 'angler' } },
  { id: 'puffer', name: 'Oceanic Puffer', in: 'sea', deep: .38, cm: [20, 48], bait: 'worm bread', tag: 'round blue spiky', rare: 1, fact: 'If a bigger fish bothers it, it gulps water and puffs itself up like a spiky balloon.', look: { h: .64, c: ['#3c729c', '#98c4dc', '#ffffff'], p: 'dots', pc: '#244868', fin: '#7caac4', s: 'puffer' } },
  { id: 'swordfish', name: 'Swordfish', in: 'sea', deep: .28, cm: [110, 220], bait: 'shiny', tag: 'giant long snout blue big-fin jumper', rare: 2, fact: 'It uses its flat sword to swat snacks, and can warm up its own eyes to see in chilly water.', look: { h: .24, c: ['#2c4a78', '#7ca0c8', '#eef6fc'], fin: '#3c5e8e', s: 'sword', tail: 'crescent' } },
];

export const ODD = [
  // ---- Original 12 ----
  { id: 'boot', name: 'A Boot', tag: 'odd-cosy', say: 'Somebody lives in it. They have put up curtains.' },
  { id: 'teapot', name: 'A Teapot', tag: 'odd-cosy', say: 'Still warm. How is it still warm?' },
  { id: 'plug', name: 'The Plug', tag: 'odd-cosy', say: 'Put it back. Quickly. Quickly.' },
  { id: 'bottle', name: 'A Message', tag: 'odd-cosy', say: 'It says: hello, whoever you are. I hope you are having a nice day.' },
  { id: 'crown', name: 'A Crown', tag: 'odd-shiny', say: 'Somewhere there is a very embarrassed king.' },
  { id: 'clock', name: 'An Alarm Clock', tag: 'odd-shiny odd-music', say: 'It is set for next Tuesday.' },
  { id: 'gnome', name: 'A Gnome', tag: 'odd-toy', say: 'He was fishing too. He has caught more than you.' },
  { id: 'sign', name: 'A Sign', tag: 'odd-cosy', say: 'It says: no signs.' },
  { id: 'sock', name: 'One Sock', tag: 'odd-cosy', say: 'So this is where they go.' },
  { id: 'trumpet', name: 'A Trumpet', tag: 'odd-music odd-shiny', say: 'Full of water. It goes blub.' },
  { id: 'key', name: 'A Very Big Key', tag: 'odd-shiny', say: 'Think how big the door must be.' },
  { id: 'moon', name: 'The Moon', tag: 'odd-night odd-shiny', say: 'It is only the reflection. Best put it back before anyone notices.', in: 'night' },
  // ---- 24 new cosy & silly catches ----
  { id: 'duck', name: 'A Rubber Duck', tag: 'odd-toy', say: 'He is very pleased with himself. He has been floating since Tuesday.' },
  { id: 'mitten', name: 'A Lost Mitten', tag: 'odd-cosy odd-ice', say: 'Warm woollen thumb and all. Somewhere a snowman has one cold hand.', in: 'ice' },
  { id: 'map', name: 'A Soggy Map', tag: 'odd-cosy', say: 'The X has washed away, so everywhere is treasure now.' },
  { id: 'paperboat', name: 'A Paper Boat', tag: 'odd-toy', say: 'Folded from yesterday\u2019s puzzle page. Somehow still completely dry inside.', in: 'dawn pond river' },
  { id: 'umbrella', name: 'A Tiny Umbrella', tag: 'odd-cosy', say: 'No use at all down here, but it was trying its very best.', in: 'dawn pond river' },
  { id: 'lantern', name: 'A Glow Lantern', tag: 'odd-night odd-cosy', say: 'A firefly is sitting inside, keeping the night-light on for the fish.', in: 'night' },
  { id: 'mug', name: 'A Cosy Mug', tag: 'odd-cosy', say: 'It says World\u2019s Quietest Fisher. A frog has been using it as a bath.' },
  { id: 'compass', name: 'A Pocket Compass', tag: 'odd-shiny', say: 'It does not point north. It points straight at the nearest biscuit.' },
  { id: 'watch', name: 'A Pocket Watch', tag: 'odd-shiny', say: 'It only has two times on it: tea time, and nearly tea time.' },
  { id: 'specs', name: 'A Pair of Glasses', tag: 'odd-cosy', say: 'No wonder that carp bumped into a lily pad earlier.' },
  { id: 'spoon', name: 'A Silver Spoon', tag: 'odd-shiny', say: 'Someone dropped it while stirring the lake.' },
  { id: 'marbles', name: 'A Jar of Marbles', tag: 'odd-toy odd-shiny', say: 'Thirty-two glass planets, rattling softly like rain.' },
  { id: 'kazoo', name: 'A Tin Kazoo', tag: 'odd-music odd-toy', say: 'A perch had been practising on it. It needs a little more work.' },
  { id: 'musicbox', name: 'A Music Box', tag: 'odd-music odd-cosy', say: 'When you wind it up, it plays a very slow, bubbly lullaby.' },
  { id: 'bell', name: 'A Bicycle Bell', tag: 'odd-music odd-shiny', say: 'Ring-ring! Please make way for an important minnow.' },
  { id: 'shipbottle', name: 'A Ship in a Bottle', tag: 'odd-sea odd-toy', say: 'A very tiny sailor waves politely at you from the deck.', in: 'sea' },
  { id: 'pearl', name: 'A Giant Clamshell', tag: 'odd-sea odd-shiny', say: 'Inside is a shiny pearl and a small note saying: please knock.', in: 'sea' },
  { id: 'anchor', name: 'A Tiny Anchor', tag: 'odd-sea odd-shiny', say: 'Far too small for a real ship. Just the right size for a toy boat.', in: 'sea' },
  { id: 'telescope', name: 'A Brass Spyglass', tag: 'odd-sea odd-shiny', say: 'Everything you look at through it looks slightly fish-shaped.', in: 'sea' },
  { id: 'carrot', name: 'A Snowman\u2019s Nose', tag: 'odd-ice odd-cosy', say: 'Someone must have sneezed right over the ice hole.', in: 'ice' },
  { id: 'iceskate', name: 'One Ice Skate', tag: 'odd-ice odd-cosy', say: 'Laced up neatly. A polar cod must have been practising its twirls.', in: 'ice' },
  { id: 'starjar', name: 'A Jar of Starlight', tag: 'odd-night odd-shiny', say: 'The lid is on nice and tight so the sparkles cannot get out.', in: 'night' },
  { id: 'pillow', name: 'A Cloud Pillow', tag: 'odd-night odd-cosy', say: 'Very soft. The eels have been taking turns having naps on it.', in: 'night dawn' },
  { id: 'trophy', name: 'A Tiny Trophy', tag: 'odd-shiny', say: 'First Prize for Sitting Very Still. Awarded to a pebble.' },
];

export const BAITS = { worm: 'Worm', bread: 'Bread', fly: 'Fluffy fly', shiny: 'Shiny thing' };

export const PLACES = [
  { id: 'dawn', name: 'Dawn Lake', need: 0, say: 'Early. Everything is pink and nobody is up.' },
  { id: 'pond', name: 'Reedy Pond', need: 2, say: 'Warm, green and full of tiny things.' },
  { id: 'river', name: 'Rainy River', need: 5, say: 'Fish do not mind the rain. They are already wet.' },
  { id: 'sea', name: 'The Sea', need: 9, say: 'Salty. Everybody here is a different sort of fish.' },
  { id: 'night', name: 'Night Lake', need: 14, say: 'The big old ones come out after dark.' },
  { id: 'ice', name: 'The Ice Hole', need: 19, say: 'Cold on top. Quite cosy underneath.' },
];

// 36 heron requests: [key, phrasing, minimum met kinds required so the right water is open]
export const WISHES = [
  ['stripy', 'something stripy', 0],
  ['tiny', 'somebody tiny', 0],
  ['whiskers', 'somebody with whiskers', 0],
  ['spotty', 'something spotty', 0],
  ['round', 'somebody round', 0],
  ['spiky', 'somebody spiky', 0],
  ['long', 'somebody long', 2],
  ['big', 'somebody big', 0],
  ['shiny', 'something silvery', 0],
  ['flat', 'somebody flat', 9],
  ['odd', 'something that is not a fish', 0],
  ['giant', 'somebody enormous', 14],
  ['gold', 'something golden', 0],
  ['green', 'somebody green', 0],
  ['top', 'a swimmer near the top', 0],
  ['bottom', 'a neighbour from the muddy bottom', 0],
  ['school', 'somebody who likes a big crowd', 0],
  ['snout', 'somebody with a long nose', 9],
  ['odd-cosy', 'a cosy bit of lost-and-found', 0],
  ['odd-shiny', 'a shiny piece of lake treasure', 0],
  ['red', 'somebody red or rosy', 2],
  ['dad', 'a fish dad who guards the nest', 2],
  ['pond-folk', 'a reedy pond neighbour', 2],
  ['odd-toy', 'a runaway toy from the bottom', 2],
  ['blue', 'somebody with a splash of blue', 2],
  ['big-fin', 'somebody with a grand fin', 5],
  ['jumper', 'a famous river jumper', 5],
  ['river-folk', 'a fast-water river swimmer', 5],
  ['odd-music', 'something musical from the deep', 5],
  ['pink', 'somebody with a touch of pink', 5],
  ['eel-like', 'somebody wiggly like a ribbon', 5],
  ['salty', 'a salty sea creature', 9],
  ['odd-sea', 'a washed-up sea curio', 9],
  ['glow', 'a creature of the moonlit lake', 14],
  ['odd-night', 'a nighttime mystery from the deep', 14],
  ['frost', 'a chilly ice-hole swimmer', 19],
];

export function matchWish(key, item) {
  if (!key || !item) return false;
  if (item.look) {
    if (key === 'top') return item.deep <= .25;
    if (key === 'bottom') return item.deep >= .8;
    if (key === 'pond-folk') return item.in.split(' ').includes('pond');
    if (key === 'river-folk') return item.in.split(' ').includes('river');
    if (key === 'salty') return item.in.split(' ').includes('sea');
    if (key === 'glow') return item.in.split(' ').includes('night');
    if (key === 'frost') return item.in.split(' ').includes('ice');
    return item.tag.split(' ').includes(key);
  }
  if (key === 'odd') return true;
  return (item.tag ?? '').split(' ').includes(key);
}

export const BOATS = [['Old Red', 0, '#d8483c', '#fff'], ['Peppermint', 4, '#5fc8a8', '#fff'], ['Bluebottle', 9, '#3f7fd0', '#ffd23a'], ['Plum', 15, '#8a4fb8', '#ffb8e0'], ['Bumble', 22, '#ffc93a', '#3a3048'], ['Midnight', 30, '#26306a', '#ffe9a0'], ['Goldie', 40, '#e8b030', '#fff6c8']];
